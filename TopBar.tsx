"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bell } from "lucide-react";

export function TopBar() {
  return (
    <header className="h-16 border-b border-zinc-800 bg-zinc-950/50 backdrop-blur-sm px-6 flex items-center justify-between">
      <div className="flex-1" />

      <div className="flex items-center gap-4">
        <button className="p-2 rounded-xl hover:bg-zinc-900 transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        <div className="flex items-center gap-3">
          <Avatar className="w-9 h-9">
            <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500">
              U
            </AvatarFallback>
          </Avatar>
          <div className="hidden md:block">
            <p className="text-sm font-medium">User</p>
            <p className="text-xs text-zinc-400">Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
}
