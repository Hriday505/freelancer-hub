import type { ReactNode } from "react";
import AppHeader from "./AppHeader";
import SideBar from "./SideBar";

export default function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen p-3">
      <SideBar></SideBar>
      <div className="flex-1  mr-3 mt-2">
        <AppHeader></AppHeader>
        {children}
      </div>
    </div>
  );
}
