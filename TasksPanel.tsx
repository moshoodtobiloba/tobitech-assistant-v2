"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2, CreditCard as Edit2, Check, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: string;
}

export function TasksPanel() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState({ title: "", description: "" });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editData, setEditData] = useState({ title: "", description: "" });

  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) {
      setTasks(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!newTask.title.trim()) return;

    const task: Task = {
      id: Date.now().toString(),
      title: newTask.title,
      description: newTask.description,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setTasks([task, ...tasks]);
    setNewTask({ title: "", description: "" });
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const toggleComplete = (id: string) => {
    setTasks(
      tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const startEdit = (task: Task) => {
    setEditingId(task.id);
    setEditData({ title: task.title, description: task.description });
  };

  const saveEdit = () => {
    if (!editingId) return;
    setTasks(
      tasks.map((t) =>
        t.id === editingId
          ? { ...t, title: editData.title, description: editData.description }
          : t
      )
    );
    setEditingId(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Tasks</h2>
        <p className="text-zinc-400">Manage your daily tasks and todos.</p>
      </div>

      <Card className="p-6 bg-zinc-900 border-zinc-800">
        <h3 className="text-lg font-bold mb-4">Add New Task</h3>
        <div className="space-y-4">
          <Input
            placeholder="Task title..."
            value={newTask.title}
            onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
            className="bg-zinc-950 border-zinc-800"
          />
          <Textarea
            placeholder="Task description (optional)..."
            value={newTask.description}
            onChange={(e) =>
              setNewTask({ ...newTask, description: e.target.value })
            }
            className="bg-zinc-950 border-zinc-800 resize-none"
            rows={3}
          />
          <Button
            onClick={addTask}
            className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600"
          >
            <Plus size={20} className="mr-2" />
            Add Task
          </Button>
        </div>
      </Card>

      <div className="space-y-4">
        <AnimatePresence>
          {tasks.map((task) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.2 }}
            >
              <Card className="p-6 bg-zinc-900 border-zinc-800">
                {editingId === task.id ? (
                  <div className="space-y-4">
                    <Input
                      value={editData.title}
                      onChange={(e) =>
                        setEditData({ ...editData, title: e.target.value })
                      }
                      className="bg-zinc-950 border-zinc-800"
                    />
                    <Textarea
                      value={editData.description}
                      onChange={(e) =>
                        setEditData({ ...editData, description: e.target.value })
                      }
                      className="bg-zinc-950 border-zinc-800 resize-none"
                      rows={3}
                    />
                    <div className="flex gap-2">
                      <Button
                        onClick={saveEdit}
                        size="sm"
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <Check size={16} className="mr-1" />
                        Save
                      </Button>
                      <Button
                        onClick={cancelEdit}
                        size="sm"
                        variant="outline"
                        className="border-zinc-700"
                      >
                        <X size={16} className="mr-1" />
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start gap-4">
                    <button
                      onClick={() => toggleComplete(task.id)}
                      className={`mt-1 w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                        task.completed
                          ? "bg-green-500 border-green-500"
                          : "border-zinc-600 hover:border-zinc-500"
                      }`}
                    >
                      {task.completed && <Check size={14} />}
                    </button>

                    <div className="flex-1">
                      <h4
                        className={`font-medium mb-1 ${
                          task.completed ? "line-through text-zinc-500" : ""
                        }`}
                      >
                        {task.title}
                      </h4>
                      {task.description && (
                        <p
                          className={`text-sm ${
                            task.completed ? "text-zinc-600" : "text-zinc-400"
                          }`}
                        >
                          {task.description}
                        </p>
                      )}
                      <p className="text-xs text-zinc-600 mt-2">
                        {new Date(task.createdAt).toLocaleDateString()}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        onClick={() => startEdit(task)}
                        size="sm"
                        variant="ghost"
                        className="text-zinc-400 hover:text-white"
                      >
                        <Edit2 size={16} />
                      </Button>
                      <Button
                        onClick={() => deleteTask(task.id)}
                        size="sm"
                        variant="ghost"
                        className="text-zinc-400 hover:text-red-500"
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </div>
                )}
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>

        {tasks.length === 0 && (
          <Card className="p-12 bg-zinc-900 border-zinc-800 text-center">
            <p className="text-zinc-400">No tasks yet. Add your first task above!</p>
          </Card>
        )}
      </div>
    </div>
  );
}
