import type { ReactNode } from "react";
import AppHeader from "./AppHeader";
import SideBar from "./SideBar";

export default function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <SideBar></SideBar>
      <div className="flex-1  mr-3 mt-2">
        <AppHeader></AppHeader>
        <main> {children}</main>
      </div>
    </div>
  );
}
