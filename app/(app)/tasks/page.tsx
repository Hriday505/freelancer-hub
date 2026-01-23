"use client";
import { useState, useEffect } from "react";
import { signOut } from "next-auth/react";

import api from "@/lib/axios";
import {
  Search,
  CalendarArrowUp,
  CalendarArrowDown,
  Plus,
  CalendarDays,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import debounce from "lodash.debounce";
type Statuses = "new" | "pending" | "progress" | "done";

type Task = {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  createdAt: string;
  status: "new" | "progress" | "pending" | "done";
  isEditing?: boolean;
};

export default function Taskpage() {
  /*for add task formm*/
  const [addtask, setAddTask] = useState<boolean>(false);

  /*for edit task formm*/
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Statuses | "all">("all");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState<Statuses>("new");
  const [dueDate, setDueDate] = useState("");
  const [sortBy, setSortBy] = useState<
    "dueDateAsc" | "dueDateDesc" | "createdAtAsc" | "createdAtDesc"
  >("dueDateAsc");
  const sortedTasks = [...tasks].sort((a, b) => {
    if (sortBy === "dueDateAsc")
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
    if (sortBy === "dueDateDesc")
      return new Date(b.dueDate).getTime() - new Date(a.dueDate).getTime();
    if (sortBy === "createdAtAsc")
      return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    if (sortBy === "createdAtDesc")
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    return 0;
  });
  /* this useeffect function will fetch task from route file*/

  async function fetchTask() {
    try {
      const query = new URLSearchParams();
      if (search) query.append("search", search.trim());
      if (filter !== "all") query.append("status", filter);
      if (sortBy) query.append("sortBy", sortBy); // ✅ send sortBy

      const response = await fetch(`/api/test?${query.toString()}`);
      const data = await response.json();
      setTasks(data.tasks || []);
      console.log(response);
    } catch (err) {
      console.error(err, "failed to load data");
    } finally {
      setLoading(false);
    }
  }
  // ✅ Initial load
  useEffect(() => {
    fetchTask();
  }, []);

  const debounceFetch = debounce(() => {
    fetchTask();
  }, 500);

  useEffect(() => {
    debounceFetch();
    return () => debounceFetch.cancel();
  }, [search, filter, sortBy]);

  //add task//
  async function HandleAdd() {
    setAddTask(false);
    if (!title.trim()) return alert("Title is required");
    if (!description.trim()) return alert(" description is required");
    if (!status || status === undefined) return alert("staus is not valid");
    setLoading(true); // START loading
    console.log(dueDate);
    try {
      const { data } = await api.post("/test", {
        userId: "TEMP_USER_ID",
        title,
        description,
        status,
        dueDate,
      });

      if (data.success) {
        setTasks((prev) => [data.task, ...prev]);
        setTitle("");
        setDescription("");
        setDueDate("");
      } else {
        alert(data.message || "Failed to add task");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    } finally {
      setLoading(false); // END loading
    }
  }

  async function DeleteTask(id: string) {
    try {
      const { data } = await api.delete("/test", { data: { id } });

      if (data.success) {
        setTasks((prev) => prev.filter((t) => t.id !== id));
      }
    } catch (err) {
      console.error(err, "could not delete the task");
    }
  }

  // ✅ Enable edit mode
  function handleEdit(id: string) {
    setTasks((prev) =>
      prev.map((t) => (t.id == id ? { ...t, isEditing: true } : t))
    );
  }

  // ✅ Handle input changes
  function handleChange(id: string, field: string, value: string) {
    setTasks((prev) =>
      prev.map((t) => (t.id == id ? { ...t, [field]: value } : t))
    );
  }

  async function HandleUpdate(id: string) {
    const taskToUpdate = tasks.find((t) => t.id === id);
    if (!taskToUpdate) {
      alert("Task not found!");
      return;
    }
    console.log(taskToUpdate);
    const { data } = await api.patch("/test", {
      id: taskToUpdate.id,
      title: taskToUpdate.title,
      description: taskToUpdate.description,
      status: taskToUpdate.status,
    });
    // const res = await fetch("/api/test", {
    //   method: "PATCH",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({
    //     id: taskToUpdate.id,
    //     title: taskToUpdate.title,
    //     description: taskToUpdate.description,
    //     status: taskToUpdate.status, // <-- fix here
    //   }),
    // });

    // const data = await res.json();

    if (data.success) {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === id ? { ...t, ...data.task, isEditing: false } : t
        )
      );
      console.log(data);
      alert("Task updated successfully!");
    } else {
      alert("Update failed: " + data.message);
    }
  }

  return (
    <div className="w-full relative ">
      {/* top filter and search features*/}
      <div className="flex p-4  justify-between relative ">
        {/*searh option start*/}
        <div className="w-96 h-11 bg-[#DBDBDB] rounded-3xl flex justify-between">
          <input
            type="text"
            placeholder="Search Your Task"
            className="p-2 outline-none border-none w-64 ml-2 hover:text-[14px] hover:p-2"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Search className="m-2.5  " />
        </div>
        {/*searh option end*/}

        {/*filter options start*/}
        <div className="flex gap-9">
          <button
            className="flex gap-2 p-2  w-28 border-dotted border-2 rounded-2xl mx-auto"
            onClick={() => setAddTask(!addtask)}
          >
            <Plus />
            <span className="text-[14px]">Add Task</span>
          </button>

          <Select
            value={filter}
            onValueChange={(value: Statuses | "all") => setFilter(value)}
          >
            <SelectTrigger className="w-28 h-11 bg-[#DBDBDB] rounded-3xl border-0">
              <SelectValue placeholder="All" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="new">New</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="progress">progress</SelectItem>
              <SelectItem value="done">Done</SelectItem>
            </SelectContent>
          </Select>

          {/* as per date sorting*/}

          <Select
            value={sortBy}
            onValueChange={(value: "dueDateAsc") => setSortBy(value)}
          >
            <SelectTrigger className="w-28 h-11 bg-[#DBDBDB] rounded-3xl border-0">
              <SelectValue placeholder="Due Date" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="dueDateAsc" className="flex">
                Due Date <CalendarArrowUp />
              </SelectItem>
              <SelectItem value="dueDateDesc" className="flex">
                Due Date <CalendarArrowDown />
              </SelectItem>
              <SelectItem value="createdAtAsc" className="flex">
                Created At <CalendarArrowUp />
              </SelectItem>
              <SelectItem value="createdAtDesc" className="flex">
                Created At <CalendarArrowDown />
              </SelectItem>
            </SelectContent>
          </Select>

          {/* <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}>
            <option value="dueDateAsc">Due Date ⬆️</option>
            <option value="dueDateDesc">Due Date ⬇️</option>
            <option value="createdAtAsc">Created At ⬆️</option>
            <option value="createdAtDesc">Created At ⬇️</option>
          </select> */}
        </div>
        {/*filter options end*/}
      </div>

      {/* <h1>Task Manager</h1> */}

      {addtask && (
        <div className="">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              HandleAdd();
            }}
            className="space-y-4 max-w-md h-[60vh] mt-26 bg-[#F3F3F3] p-4 rounded-2xl mx-auto  fixed inset-0 z-50  "
          >
            {/* Title */}
            <div className="space-y-1">
              <Label>Title</Label>
              <Input
                type="text"
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter new task..."
                className="rounded-3xl mt-2"
              />
            </div>

            {/* Description */}
            <div className="space-y-1">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Write description..."
                rows={3}
                className="rounded-3xl mt-2"
              />
            </div>

            {/* Due Date */}
            <div className="space-y-1">
              <Label htmlFor="dueDate">Due date</Label>
              <Input
                id="dueDate"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="rounded-3xl mt-2"
              />
            </div>
            {/* Status (shadcn Select) */}
            <div className="space-y-1">
              <Label>Status</Label>
              <Select
                value={status}
                onValueChange={(value: Statuses) => setStatus(value)}
              >
                <SelectTrigger className="w-40 bg-[#DBDBDB] rounded-3xl border-0">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="new">New</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="progress">progress</SelectItem>
                  <SelectItem value="done">Done</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Submit button */}
            <Button type="submit" className="rounded-3xl w-full">
              Add
            </Button>
          </form>
        </div>
      )}

      <ul className=" w-full grid grid-cols-3 m-2 overflow-y-scroll h-[70vh] ">
        {sortedTasks.map((task) => (
          <li
            key={task.id}
            className="bg-[#f2f2f2] m-2 p-4 rounded-2xl w-96 h-54 "
          >
            {task.isEditing ? (
              <div>
                <input
                  type="text"
                  value={task.title}
                  onChange={(e) =>
                    handleChange(task.id, "title", e.target.value)
                  }
                  className="w-full border rounded p-2"
                  placeholder="Title"
                />

                {/* Description Input */}
                <textarea
                  value={task.description || ""}
                  onChange={(e) =>
                    handleChange(task.id, "description", e.target.value)
                  }
                  className="w-full border rounded p-2"
                  placeholder="Description"
                />
                {/* Status Select */}
                <select
                  value={task.status}
                  onChange={(e) =>
                    handleChange(task.id, "status", e.target.value)
                  }
                  className="border rounded p-2 w-full"
                >
                  <option value="pending">Pending</option>
                  <option value="progress">Progress</option>
                  <option value="done">Done</option>
                </select>

                <button
                  onClick={() => HandleUpdate(task.id)}
                  className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                >
                  Save
                </button>
              </div>
            ) : (
              <div className="flex flex-col ">
                <div className="flex justify-between">
                  <span className="text-[18px]">{task.title}</span>
                  <Button className="rounded-3xl">Details</Button>
                </div>

                <span className="text-[14px] mb-2">{task.description}</span>
                <span
                  className={`${
                    task.status === "new"
                      ? "bg-[#89CFF0]"
                      : task.status === "pending"
                      ? "bg-red-400 w-25"
                      : task.status === "done"
                      ? "bg-green-300 "
                      : task.status === "progress"
                      ? "bg-amber-200  w-25"
                      : "bg-amber-200 w-40"
                  } w-18 rounded-2xl p-1 text-center `}
                >
                  {task.status}
                </span>
                <span className="text-[12px] font-semibold mt-3 mb-3 flex gap-3 ">
                  <CalendarDays />{" "}
                  <span className="leading-6">
                    {new Date(task.dueDate).toLocaleDateString()}
                  </span>
                </span>
              </div>
            )}
            <div className="flex gap-8">
              <Button
                onClick={() => handleEdit(task.id)}
                className="rounded-2xl"
              >
                Update
              </Button>
              <Button
                onClick={() => DeleteTask(task.id)}
                className="rounded-2xl"
              >
                Delete
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
