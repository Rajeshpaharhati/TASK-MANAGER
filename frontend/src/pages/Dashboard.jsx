import { useEffect, useState } from "react";
import api from "../services/api";

export default function Dashboard() {
  const [tasks, setTasks] =
    useState([]);

  const [title, setTitle] =
    useState("");

  const loadTasks = async () => {
    const res =
      await api.get("/tasks");

    setTasks(res.data);
  };

  const createTask = async () => {
    await api.post("/tasks", {
      title
    });

    loadTasks();
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <>
      <input
        placeholder="Task Title"
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      <button onClick={createTask}>
        Add
      </button>

      {tasks.map((task) => (
        <div key={task._id}>
          {task.title}
        </div>
      ))}
    </>
  );
}