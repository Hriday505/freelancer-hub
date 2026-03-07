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

  return (
    <>
      <div className="w-full h-screen mx-auto">
        <DashboardShell data={data}></DashboardShell>
      </div>
    </>
  );
}
