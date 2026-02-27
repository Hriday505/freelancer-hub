import { DashboardData } from "@/lib/dashboard/types";

export default function StatCards({ data }: { data: DashboardData }) {
  const CardsData = [
    { id: 1, title: "Total Task", Value: data.stats.totalTasks },
    { id: 2, title: "Task Due Today", Value: data.stats.dueTodayTasks },
    { id: 3, title: "Overdue Tasks", Value: data.stats.overdueTasks },
    { id: 4, title: "Pending Tasks", Value: data.stats.pendingTasks },
    { id: 5, title: "Total Notes", Value: data.stats.notesCount },
    { id: 6, title: "Pinned Notes", Value: data.stats.pinnedNotesCount },
  ];

  return (
    <div className="flex justify-between gap-12 p-6 m-6">
      {CardsData.map((card) => (
        <div key={card.id} className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-semibold">{card.title}</h3>
          <p className="text-3xl font-bold">{card.Value}</p>
        </div>
      ))}
    </div>
  );
}
