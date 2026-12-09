"use client";

import dynamic from "next/dynamic";
import type { AuthScreen } from "../auth-route.types";

const AuthRouteContent = dynamic(() => import("./AuthRouteContent"), { ssr: false });

export default function AuthRoute({ screen }: { screen: AuthScreen }) {
  return <AuthRouteContent screen={screen} />;
}
