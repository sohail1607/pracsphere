"use client";

import { useState, useEffect } from "react";

export default function DashboardPage() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [filter, setFilter] = useState("All");

  // Fetch tasks on load
  useEffect(() => {
    fetchTasks();
  }, []);

  async function fetchTasks() {
    const res = await fetch("/api/tasks");
    const data = await res.json();
    setTasks(data);
  }

  async function addTask(e) {
    e.preventDefault();
    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, dueDate }),
    });
    if (res.ok) {
      setTitle("");
      setDescription("");
      setDueDate("");
      fetchTasks();
    }
  }

  async function deleteTask(id) {
    await fetch(`/api/tasks/${id}`, { method: "DELETE" });
    fetchTasks();
  }

  async function toggleStatus(id, current) {
    const newStatus = current === "pending" ? "completed" : "pending";
    await fetch(`/api/tasks/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    fetchTasks();
  }

  const filteredTasks =
    filter === "All" ? tasks : tasks.filter((t) => t.status === filter.toLowerCase());

  return (
    <div className="min-h-screen bg-blue-50 p-8">
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
        🧭 Dashboard — Task Manager
      </h1>

      {/* Add Task Form */}
      <form
        onSubmit={addTask}
        className="bg-white p-6 rounded-lg shadow-md max-w-lg mx-auto mb-8"
      >
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Add New Task</h2>
        <input
          className="border p-2 w-full mb-3 rounded"
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          className="border p-2 w-full mb-3 rounded"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <input
          type="date"
          className="border p-2 w-full mb-3 rounded"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          required
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full"
        >
          ➕ Add Task
        </button>
      </form>

      {/* Filter Buttons */}
      <div className="flex justify-center gap-4 mb-6">
        {["All", "Completed", "Pending"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded ${
              filter === f ? "bg-blue-600 text-white" : "bg-gray-300"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Task List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTasks.map((task) => (
          <div
            key={task._id}
            className={`p-4 rounded shadow-md ${
              task.status === "completed" ? "bg-green-100" : "bg-white"
            }`}
          >
            <h3 className="text-lg font-bold text-gray-800">{task.title}</h3>
            <p className="text-gray-600">{task.description}</p>
            <p className="text-sm text-gray-500">Due: {task.dueDate}</p>
            <div className="flex justify-between mt-3">
              <button
                onClick={() => toggleStatus(task._id, task.status)}
                className={`px-3 py-1 rounded text-white ${
                  task.status === "completed" ? "bg-yellow-500" : "bg-green-500"
                }`}
              >
                {task.status === "completed" ? "Mark Pending" : "Mark Complete"}
              </button>
              <button
                onClick={() => deleteTask(task._id)}
                className="px-3 py-1 bg-red-500 text-white rounded"
              >
                Delete ❌
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
