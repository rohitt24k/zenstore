import { ITask } from "@/types";
import React from "react";
import { Input } from "../ui/input";
import { Trash } from "lucide-react";
import { Button } from "../ui/button";

interface ITaskListProps {
  tasks: ITask[];
  onToggle: (id: string, newStatus: boolean) => void;
  deleteTask: (id: string) => void;
}

const TaskList = (props: ITaskListProps) => {
  const { tasks, onToggle, deleteTask } = props;
  return (
    <div className=" space-y-2 ">
      {tasks.map((task) => (
        <div
          className=" flex gap-3 items-center bg-accent-dark p-3 rounded-md "
          key={task.id}
        >
          <Input
            type="checkbox"
            className=" w-fit size-5 "
            checked={task.completed}
            onChange={(e) => {
              onToggle(task.id, e.target.checked);
            }}
          />
          <p
            className={`text-lg flex-1 ${task.completed ? "line-through" : ""}`}
          >
            {task.title}
          </p>
          <Button
            variant={"secondary"}
            size={"icon"}
            className=" size-8 "
            onClick={() => deleteTask(task.id)}
          >
            <Trash size={16} />
          </Button>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
