"use client";
import type { Notepinned, Notesort } from "@/lib/types/note";
import { SearchIcon } from "lucide-react";
import { Field } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";

export function NotesToolbar({
  search,
  setSearch,
  tags,
  setTag,
  pinned,
  setPinned,
  sort,
  setSort,
}: {
  search: string;
  setSearch: (v: string) => void;
  tags: string;
  setTag: (v: string) => void;
  pinned: Notepinned;
  setPinned: (v: Notepinned) => void;
  sort: Notesort;
  setSort: (v: Notesort) => void;
}) {
  return (
    <>
      {/*for seach specific notes*/}
      <div className="max-w-2xl">
        <div className="flex items-center ml-3   gap-2 p-4 w-80  h-8 rounded-2xl border border-gray-400 outline-1 ">
          <SearchIcon width={16} height={16} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notes"
            className=" outline-none border-none text-[13px] font-semibold"
          />
        </div>

        <div className="flex justify-between gap-2 pt-4 ml-2">
          {/*for sorting latest notes*/}
          <Field className="p-2 ">
            <Select
              defaultValue="updated_desc"
              value={sort}
              onValueChange={(v) => setSort(v as Notesort)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>

              <SelectContent>
                <SelectGroup>
                  <SelectItem value="updated_desc">Recently Edited</SelectItem>
                  <SelectItem value="created_desc">Recently Created</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>

          {/*for  filter pinned notes*/}

          <Field className="p-2">
            <Select
              defaultValue="all"
              value={pinned}
              onValueChange={(v) => setPinned(v as Notepinned)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Filter by pinned" />
              </SelectTrigger>

              <SelectContent>
                <SelectGroup>
                  <SelectItem value="all">All Notes</SelectItem>
                  <SelectItem value="true">Pinned</SelectItem>
                  <SelectItem value="false">Unpinned</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>

          {/*for filter by tag*/}

          <Input
            type={tags}
            onChange={(e) => setTag(e.target.value)}
            placeholder="filter by Tag"
            className="p-2 mt-2"
          />
        </div>
      </div>
    </>
  );
}
