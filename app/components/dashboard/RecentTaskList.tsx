import { DashboardData } from "@/lib/dashboard/types";
import { FormatDate } from "@/lib/utils/date";

export default function RecentTaskList({ data }: { data: DashboardData }) {
  return (
    <>
      <div className="p-3 m-3 h-58 w-82 bg-gray-300 rounded-2xl">
        <h2 className="font-bold m-2">Recent Tasks</h2>
        {data.tasks.recentTask.map((task) => (
          <div
            key={task.id}
            className="flex bg-amber-50 rounded-2xl mt-2  w-74 h-14 p-2 justify-between"
          >
            <div>
              <p className="text-[15px] font-semibold text-gray-600">
                {" "}
                {task.title}
              </p>
              <p className="text-[12px]">
                {" "}
                {task.dueDate && FormatDate(task.dueDate)}
              </p>
            </div>
            <div
              className={`w-20 h-7 m-1.5 text-center rounded-2xl bg-black text-white `}
            >
              <p> {task.status}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
