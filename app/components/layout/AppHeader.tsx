"use client";
import { User, LogOut, Bell } from "lucide-react";
import { signOut, useSession } from "next-auth/react";

const MenueTab = [
  { id: 1, name: "About" },
  { id: 2, name: "Contact" },
  { id: 3, name: "Instruction" },
  { id: 4, name: "Payment" },
];

export default function AppHeader() {
  const { data: session, status } = useSession();

  const UserName =
  session?.user?.name || (status === "loading" ? "Loading..." : "Guest");

  return (
    <div className="flex  m-2 flex-row  w-full bg-[#161a1c] h-11 p-8 justify-between rounded-4xl">
      <div className="base-64">
        <h1 className="text-white text-xl font-sans leading-1">
          Welcome Back {UserName} 👋
        </h1>
      </div>
      <div className="base-128 ">
        <ul className="leading-1 flex justify-between gap-14 w-25">
          {MenueTab.map((item) => (
            <li
              className={`text-white font-sans  menuetab text-sm leading-1 ${
                item.id === 1 ? "active" : ""
              }`}
              key={item.id}
            >
              {item.name}
            </li>
          ))}
        </ul>
      </div>
      <div className="base-64 flex gap-8">
        <div className="leading-1">
          <Bell className="text-white -mt-2 hover:text-8xl  hover:bg-amber-300 hover:rounded-4xl hover:text-black hover:p-1" />
        </div>
        <div>
          <User className="text-white -mt-2 hover:text-8xl  hover:bg-amber-300 hover:rounded-4xl hover:text-black hover:p-1" />
        </div>
        <div>
          <button onClick={() => signOut({ callbackUrl: "/login" })}>
            <LogOut className="text-white -mt-2 hover:text-8xl  hover:bg-amber-300 hover:rounded-4xl hover:text-black hover:p-1" />
          </button>
        </div>
      </div>
    </div>
  );
}
