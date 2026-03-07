import { DashboardData } from "@/lib/dashboard/types";
import {
  ClipboardList,
  ClipboardClock,
  ListTodo,
  ClockAlert,
  NotebookPen,
  Pin,
} from "lucide-react";
export default function StatCards({ data }: { data: DashboardData }) {
  const CardsData = [
    {
      id: 1,
      icon: <ClipboardList />,
      title: "Total Task",
      Value: data.stats.totalTasks,
    },
    {
      id: 2,
      icon: <ListTodo />,
      title: "Task Due Today",
      Value: data.stats.dueTodayTasks,
    },
    {
      id: 3,
      icon: <ClockAlert />,
      title: "Overdue Tasks",
      Value: data.stats.overdueTasks,
    },
    {
      id: 4,
      icon: <ClipboardClock />,
      title: "Pending Tasks",
      Value: data.stats.pendingTasks,
    },
    {
      id: 5,
      icon: <NotebookPen />,
      title: "Total Notes",
      Value: data.stats.notesCount,
    },
    {
      id: 6,
      icon: <Pin />,
      title: "Pinned Notes",
      Value: data.stats.pinnedNotesCount,
    },
  ];

  return (
    <div className="flex justify-between gap-1 p-2 m-2">
      {CardsData.map((card) => (
        <div
          key={card.id}
          className="bg-gray-300 text-md h-24 w-45 p-3 rounded-2xl shadow"
        >
          <div className="flex justify-between">
            <p className="text-3xl font-medium  m-1">{card.Value}</p>
            <h4 className="m-1  text-gray-700 pt-2"> {card.icon}</h4>
          </div>
          <h3 className="text-sm font-semibold m-1.5   text-gray-500">
            {card.title}
          </h3>
        </div>
      ))}
    </div>
  );
}
