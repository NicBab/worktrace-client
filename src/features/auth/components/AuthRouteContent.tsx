"use client";

import StoreProvider from "@/app/StoreProvider";
import { ThemeProvider } from "@/lib/theme/ThemeContext";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "@/features/auth/components/AuthProvider";
import LoginForm from "@/features/auth/components/LoginForm";
import RegisterForm from "@/features/auth/components/RegisterForm";
import ForgotPasswordForm from "@/features/auth/components/ForgotPasswordForm";
import ResetPasswordForm from "@/features/auth/components/ResetPasswordForm";
import type { AuthScreen } from "@/features/auth/auth-route.types";

const screens = { login: LoginForm, register: RegisterForm, "forgot-password": ForgotPasswordForm, "reset-password": ResetPasswordForm };

export default function AuthRouteContent({ screen }: { screen: AuthScreen }) {
  const Screen = screens[screen];
  return <StoreProvider><ThemeProvider><AuthProvider><Screen /><Toaster /></AuthProvider></ThemeProvider></StoreProvider>;
}
