"use client";

import TaskList from "@/components/ass-2/TaskList";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ITask } from "@/types";
import React, { useMemo, useState } from "react";

const Page = () => {
  const [tasks, setTasks] = useState<ITask[]>([
    {
      id: "1",
      title: "Title 1",
      completed: false,
    },
  ]);

  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  const [newTaskTitle, setNewTaskTitle] = useState("");

  const handleTaskToggle = (id: string, newState: boolean) => {
    setTasks((tasks) =>
      tasks.map((task) =>
        task.id !== id ? task : { ...task, completed: newState }
      )
    );
  };

  const handleAddTask = () => {
    if (newTaskTitle === "") return;
    setTasks((prev) => [
      ...prev,
      { id: new Date().toISOString(), title: newTaskTitle, completed: false },
    ]);
    setNewTaskTitle("");
  };

  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const filteredTasks = useMemo(
    () =>
      filter === "all"
        ? tasks
        : tasks.filter((task) =>
            (filter === "active" && !task.completed) ||
            (filter === "completed" && task.completed)
              ? true
              : false
          ),

    [tasks, filter]
  );

  return (
    <div>
      <header className=" mt-6">
        <h1 className=" text-3xl text-center ">Assignment 2</h1>
      </header>
      <main className=" w-[500px] mt-8 mx-auto ">
        <div className=" mb-4 space-y-2 ">
          <p className=" text-gray-400 text-sm">Filters</p>
          <div className=" flex gap-3 ">
            <Button
              size={"sm"}
              variant={filter === "all" ? "default" : "secondary-dark"}
              onClick={() => setFilter("all")}
            >
              All
            </Button>
            <Button
              size={"sm"}
              variant={filter === "active" ? "default" : "secondary-dark"}
              onClick={() => setFilter("active")}
            >
              Active
            </Button>
            <Button
              size={"sm"}
              variant={filter === "completed" ? "default" : "secondary-dark"}
              onClick={() => setFilter("completed")}
            >
              Completed
            </Button>
          </div>
        </div>
        <TaskList
          tasks={filteredTasks}
          onToggle={handleTaskToggle}
          deleteTask={handleDeleteTask}
        />
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleAddTask();
          }}
        >
          <div className=" mt-4 flex gap-2 ">
            <Input
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              className=" h-11 "
            />
            <Button>Add Task</Button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default Page;
