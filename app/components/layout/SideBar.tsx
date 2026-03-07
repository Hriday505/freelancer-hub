"use client";
import { useEffect, useState, type ReactNode } from "react";
import {
  LayoutDashboard,
  BookOpenCheck,
  NotebookPen,
  CalendarDays,
  Wrench,
} from "lucide-react";

type SideItems = {
  id: number;
  Title: string;
  icons: ReactNode;
  link: string;
};
import Link from "next/link";

const SideBarMenues: SideItems[] = [
  {
    id: 1,
    Title: "Dashboard",
    icons: <LayoutDashboard />,
    link: "/dashboard",
  },
  { id: 2, Title: "Task", icons: <BookOpenCheck />, link: "/tasks" },
  {
    id: 3,
    Title: "Notes",
    icons: <NotebookPen />,
    link: "/notes",
  },
  { id: 4, Title: "Events", icons: <CalendarDays />, link: "./events" },
  { id: 5, Title: "Settings", icons: <Wrench />, link: "./settings" },
];

export default function SideBar() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="w-64 h-[calc(100vh-1.4rem)]  bg-[#DBDBDB] p-3 rounded-4xl m-2 ">
      <h1 className="text-center text-xl p-3 font-semibold">
        {/* Freelancer <span className="bg-amber-600 p-1 rounded-[5px]">Hub</span> */}
        Dashboard
      </h1>
      <ul className="text-center flex flex-col gap-8 mt-8">
        {SideBarMenues.map((item) => (
          <li
            key={item.id}
            onMouseEnter={() => setActiveTab(item.id)}
            className={`text-[0.9rem] p-3  font-semibold flex gap-5 hover:bg-[#daf279] hover:rounded-2xl ${
              activeTab === item.id ? "bg-[#daf279] rounded-2xl " : ""
            }`}
          >
            <Link href={item.link} className="flex gap-5 items-center w-full">
              <span>{item.icons}</span>
              {item.Title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
