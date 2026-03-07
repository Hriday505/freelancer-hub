import { DashboardData } from "@/lib/dashboard/types";
import { FormatDate } from "@/lib/utils/date";
import { Pin } from "lucide-react";
export default function PinnedNotes({ data }: { data: DashboardData }) {
  return (
    <>
      <div className="p-3 m-3 h-58 w-82 bg-gray-300 rounded-2xl overflow-y-scroll  overflow-x-hidden">
        <h2 className="font-bold m-2">Pinned Notes</h2>
        {data.notes.pinned.map((note) => (
          <div
            key={note.id}
            className="flex  bg-amber-50 rounded-2xl m-2  w-74 h-14 p-2 justify-between "
          >
            <div>
              <p className="text-[15px] font-semibold text-gray-600">
                {note.title}
              </p>
              <p className="text-[12px]">
                {" "}
                {note.updatedAt && FormatDate(note.updatedAt)}
              </p>
            </div>

            <div className={`w-20 h-7 m-1.5  rounded-2xl `}>
              <p>
                {" "}
                {note.isPinned ? (
                  <Pin className="ml-12 mt-2" width={18} height={18}></Pin>
                ) : (
                  ""
                )}
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
