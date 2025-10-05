"use client";

import { Card } from "@/components/ui/card";
import { Settings, User, Bell, Lock, Globe } from "lucide-react";
import { motion } from "framer-motion";

export function SettingsPanel() {
  const settingsCategories = [
    {
      title: "Profile Settings",
      icon: User,
      color: "from-blue-500 to-cyan-500",
      description: "Manage your account details and preferences",
    },
    {
      title: "Notifications",
      icon: Bell,
      color: "from-purple-500 to-pink-500",
      description: "Configure notification preferences",
    },
    {
      title: "Security",
      icon: Lock,
      color: "from-green-500 to-emerald-500",
      description: "Update password and security settings",
    },
    {
      title: "Language & Region",
      icon: Globe,
      color: "from-orange-500 to-red-500",
      description: "Set your language and timezone preferences",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Settings</h2>
        <p className="text-zinc-400">Manage your application settings and preferences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {settingsCategories.map((category, index) => {
          const Icon = category.icon;
          return (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="p-6 bg-zinc-900 border-zinc-800 hover:border-zinc-700 transition-all cursor-pointer group">
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <Icon size={28} />
                </div>
                <h3 className="text-xl font-bold mb-2">{category.title}</h3>
                <p className="text-sm text-zinc-400">{category.description}</p>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <Card className="p-12 bg-zinc-900 border-zinc-800 text-center">
        <Settings size={48} className="mx-auto mb-4 text-zinc-700" />
        <h3 className="text-xl font-bold mb-2">Settings Coming Soon</h3>
        <p className="text-zinc-400">
          Advanced settings and configuration options will be available here.
        </p>
      </Card>
    </div>
  );
}
