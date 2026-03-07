import { DashboardData } from "@/lib/dashboard/types";
import StatCards from "./StatCards";
import DueTodayTaskList from "./DueTodayTaskList";
import TotalOverDueTaskList from "./TotalOverDueTaskList";
import RecentTaskList from "./RecentTaskList";
import PinnedNotes from "./PinnedNotes";
import UpcomingTaskList from "./UpcomingTaskList";
import RecentNotes from "./RecentNotes";

export default function DashboardShell({ data }: { data: DashboardData }) {
  return (
    <>
      <div className="w-[80vw]  h-[90vh] p-2  m-2 mx-auto">
        <StatCards data={data}></StatCards>
        <div className="grid grid-cols-12  w-[86%]">
          <div className="col-span-4">
            <DueTodayTaskList data={data}></DueTodayTaskList>
            <TotalOverDueTaskList data={data}></TotalOverDueTaskList>
          </div>
          <div className="col-span-4">
            <RecentTaskList data={data}></RecentTaskList>
            <UpcomingTaskList data={data}></UpcomingTaskList>
          </div>
          <div className="col-span-4">
            <RecentNotes data={data}></RecentNotes>
            <PinnedNotes data={data}></PinnedNotes>
          </div>
        </div>
      </div>
    </>
  );
}
