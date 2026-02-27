import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { AuthOptions } from "@/lib/auth";
import { getDashboardDate } from "@/lib/dashboard/getDashboardData";
import DashboardShell from "@/app/components/dashboard/DahboardShell";

export default async function DashboardPage() {
  const session = await getServerSession(AuthOptions);

  if (!session || !session.user) {
    redirect("/login");
  }

  const userId = session.user.id;
  const data = await getDashboardDate(userId);

  //* taks mini data**/

  const { overdue, dueToday, upcoming, recentTask } = data.tasks;
  const { pinned, recentNotes } = data.notes;

  return (
    <>
      <div className="w-full h-screen mx-auto">
        <DashboardShell data={data}></DashboardShell>

        <div>
          <h2>OverDue Tasks</h2>
          {overdue.map((task) => (
            <div key={task.id}>
              <p>{task.title}</p>
              <p>{task.dueDate}</p>
              <p>{task.status}</p>
            </div>
          ))}
        </div>

        <div>
          <h2>Due Tasks</h2>
          {dueToday.map((due) => (
            <div key={due.id}>
              <p>{due.title}</p>
              <p>{due.dueDate}</p>
              <p>{due.status}</p>
            </div>
          ))}
        </div>

        <div>
          <h2>Upcoming Tasks</h2>
          {upcoming.map((up) => (
            <div key={up.id}>
              <p>{up.title}</p>
              <p>{up.dueDate}</p>
              <p>{up.status}</p>
            </div>
          ))}
        </div>
        <div>
          <h2>Recent Tasks</h2>
          {recentTask.map((rec) => (
            <div key={rec.id}>
              <p>{rec.title}</p>
              <p>{rec.dueDate}</p>
              <p>{rec.status}</p>
            </div>
          ))}
        </div>

        <div>
          <h2>Pinned Notes</h2>
          {pinned.map((pin) => (
            <div key={pin.id}>
              <p>{pin.title}</p>
              <p>{pin.isPinned}</p>
            </div>
          ))}
        </div>

        <div>
          <h2>Recent Notes</h2>
          {recentNotes.map((rec) => (
            <div key={rec.id}>
              <p>{rec.title}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
