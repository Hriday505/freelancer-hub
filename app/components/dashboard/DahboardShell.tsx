import { DashboardData } from "@/lib/dashboard/types";
import StatCards from "./StatCards";

export default function DashboardShell({ data }: { data: DashboardData }) {
  return (
    <>
      <StatCards data={data}></StatCards>
    </>
  );
}
