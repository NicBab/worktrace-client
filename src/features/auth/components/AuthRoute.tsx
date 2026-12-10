"use client";

import dynamic from "next/dynamic";
import type { AuthScreen } from "@/features/auth/auth-route.types";

const AuthRouteContent = dynamic(() => import("@/features/auth/components/AuthRouteContent"), { ssr: false });

export default function AuthRoute({ screen }: { screen: AuthScreen }) {
  return <AuthRouteContent screen={screen} />;
}
