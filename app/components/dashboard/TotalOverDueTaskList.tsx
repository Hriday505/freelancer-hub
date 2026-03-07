import { DashboardData } from "@/lib/dashboard/types";
import { FormatDate } from "@/lib/utils/date";

export default function TotalOverDueTaskList({
  data,
}: {
  data: DashboardData;
}) {
  return (
    <div className="p-3 m-3 h-58 w-82 bg-gray-300 rounded-2xl">
      <h2 className="font-bold m-2">Total OverDue Tasks</h2>

      {data.tasks.overdue.map((due) => (
        <div
          key={due.id}
          className="flex bg-amber-50 rounded-2xl  w-74 h-14 p-2 justify-between "
        >
          <div>
            <p className="text-[15px] font-semibold text-gray-600">
              {" "}
              {due.title}
            </p>
            <p className="text-[12px]">
              {" "}
              {due.dueDate && FormatDate(due.dueDate)}
            </p>
          </div>
          <div
            className={`w-20 h-7 m-1.5 text-center rounded-2xl bg-black text-white `}
          >
            <p> {due.status}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
