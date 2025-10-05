"use client";

import { Card } from "@/components/ui/card";
import { SquareCheck as CheckSquare, Mail, Calendar, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Stats {
  tasks: number;
  scheduledEmails: number;
  scheduledPosts: number;
  reminders: number;
}

export function DashboardHome() {
  const [stats, setStats] = useState<Stats>({
    tasks: 0,
    scheduledEmails: 0,
    scheduledPosts: 0,
    reminders: 0,
  });

  useEffect(() => {
    const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    const emails = JSON.parse(localStorage.getItem("scheduledEmails") || "[]");

    setStats({
      tasks: tasks.length,
      scheduledEmails: emails.length,
      scheduledPosts: 12,
      reminders: 5,
    });
  }, []);

  const statCards = [
    {
      title: "Active Tasks",
      value: stats.tasks,
      icon: CheckSquare,
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Scheduled Emails",
      value: stats.scheduledEmails,
      icon: Mail,
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Scheduled Posts",
      value: stats.scheduledPosts,
      icon: Calendar,
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "Active Reminders",
      value: stats.reminders,
      icon: TrendingUp,
      color: "from-orange-500 to-red-500",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Dashboard</h2>
        <p className="text-zinc-400">Welcome back! Here's your overview.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="p-6 bg-zinc-900 border-zinc-800 hover:border-zinc-700 transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}
                  >
                    <Icon size={24} />
                  </div>
                </div>
                <h3 className="text-sm text-zinc-400 mb-1">{stat.title}</h3>
                <p className="text-3xl font-bold">{stat.value}</p>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 bg-zinc-900 border-zinc-800">
          <h3 className="text-xl font-bold mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-zinc-950">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Task completed</p>
                  <p className="text-xs text-zinc-400">2 hours ago</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6 bg-zinc-900 border-zinc-800">
          <h3 className="text-xl font-bold mb-4">Upcoming Schedule</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-zinc-950">
                <div className="w-2 h-2 rounded-full bg-blue-500" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Email campaign scheduled</p>
                  <p className="text-xs text-zinc-400">Tomorrow at 10:00 AM</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
