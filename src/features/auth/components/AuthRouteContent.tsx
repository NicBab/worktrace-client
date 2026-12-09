"use client";

import StoreProvider from "@/app/StoreProvider";
import { ThemeProvider } from "@/lib/theme/ThemeContext";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "./AuthProvider";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import ForgotPasswordForm from "./ForgotPasswordForm";
import ResetPasswordForm from "./ResetPasswordForm";
import type { AuthScreen } from "../auth-route.types";

const screens = { login: LoginForm, register: RegisterForm, "forgot-password": ForgotPasswordForm, "reset-password": ResetPasswordForm };

export default function AuthRouteContent({ screen }: { screen: AuthScreen }) {
  const Screen = screens[screen];
  return <StoreProvider><ThemeProvider><AuthProvider><Screen /><Toaster /></AuthProvider></ThemeProvider></StoreProvider>;
}
