import {baseApi} from './baseApi';
export const authApi=baseApi.injectEndpoints({endpoints:b=>({
 session:b.mutation({query:()=>({url:'/auth/me?portal=office'})}),
 refresh:b.mutation({query:()=>({url:'/auth/refresh',method:'POST',body:{portal:'office'}})}),
 login:b.mutation({query:body=>({url:'/auth/login',method:'POST',body:{...body,portal:body.portal||'office'}})}),
 logout:b.mutation({query:()=>({url:'/auth/logout',method:'POST'})}),
 account:b.mutation({query:({path,body})=>({url:'/auth/'+path,method:'POST',body})})
})});
