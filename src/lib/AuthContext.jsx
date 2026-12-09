import React,{createContext,useContext,useEffect,useState,useCallback} from 'react';
import {useDispatch} from 'react-redux';
import {authApi} from '@/store/api/authApi';
import {baseApi} from '@/store/api/baseApi';
import {queryClientInstance} from '@/lib/query-client';
const AuthContext=createContext(null);
let pending;
async function call(dispatch,name,arg){
 const request=dispatch(authApi.endpoints[name].initiate(arg,{track:false}));
 try{return await request.unwrap();}finally{request.reset();}
}
async function restore(dispatch){
 if(!pending){pending=(async()=>{
  try{return (await call(dispatch,'session')).data;}catch(e){if(e.status!==401)throw e;}
  return (await call(dispatch,'refresh')).data;
 })().finally(()=>{pending=undefined;});}
 return pending;
}
function requestedPortal(){const p=new URLSearchParams(window.location.search).get('portal');return ['office','employee','customer'].includes(p)?p:'office';}
function office(result){return result?.portal==='office' && result.allowedPortals.includes('office') && result.memberships.length>0;}
function redirect(result){if(result?.redirectUrl)window.location.assign(result.redirectUrl);}
export function AuthProvider({children}){
 const dispatch=useDispatch(); const [session,setSession]=useState(null); const [loading,setLoading]=useState(true); const [error,setError]=useState(null);
 const checkUserAuth=useCallback(async()=>{
  try{const result=await restore(dispatch); if(!office(result)){setSession(null);redirect(result);return null;}setSession(result);setError(null);return result.user;}
  catch(e){setSession(null);setError(e.status===401||e.status===403?null:'Unable to reach the authentication service. Retry or sign in again.');return null;}
  finally{setLoading(false);}
 },[dispatch]);
 useEffect(()=>{checkUserAuth();},[checkUserAuth]);
 useEffect(()=>{if(!session)return;const timer=setInterval(checkUserAuth,60000);window.addEventListener('focus',checkUserAuth);return()=>{clearInterval(timer);window.removeEventListener('focus',checkUserAuth);};},[!!session,checkUserAuth]);
 const login=async(email,password)=>{try{const result=(await call(dispatch,'login',{email,password,portal:requestedPortal()})).data;queryClientInstance.clear();dispatch(baseApi.util.resetApiState());if(!office(result)){redirect(result);return;}window.location.assign('/');}catch(e){throw new Error(e.data?.error?.message||e.data?.message||'Unable to sign in. Check your credentials and connection.');}};
 const logout=async()=>{try{await restore(dispatch);await call(dispatch,'logout');}catch(e){if(e.status!==401){window.alert('Sign out failed. Please retry.');return;}}setSession(null);queryClientInstance.clear();dispatch(baseApi.util.resetApiState());window.location.assign('/login');};
 const account=async(path,body)=>{try{return await call(dispatch,'account',{path,body});}catch(e){throw new Error(e.data?.error?.message||e.data?.message||'Request failed. Please try again.');}};
 const user=session?{...session.user,full_name:[session.user.firstName,session.user.lastName].join(' ')}:null;
 return <AuthContext.Provider value={{user,memberships:session?.memberships||[],isAuthenticated:!!session,isLoadingAuth:loading,isLoadingPublicSettings:false,authError:null,connectionError:error,authChecked:!loading,appPublicSettings:null,login,logout,account,navigateToLogin:()=>window.location.assign('/login'),checkUserAuth,checkAppState:checkUserAuth}}>{children}</AuthContext.Provider>;
}
export const useAuth=()=>useContext(AuthContext);
