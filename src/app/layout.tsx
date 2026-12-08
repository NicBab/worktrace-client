import type { ReactNode } from "react";
import "../index.css";
export const metadata = {title:"Worktrace — client"};
export default function Layout({children}:{children:ReactNode}) {return <html lang="en"><body>{children}</body></html>}
