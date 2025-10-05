"use client";

import { useState } from "react";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { TopBar } from "@/components/dashboard/TopBar";
import { DashboardHome } from "@/components/dashboard/DashboardHome";
import { TasksPanel } from "@/components/dashboard/TasksPanel";
import { AIChatPanel } from "@/components/dashboard/AIChatPanel";
import { ContentIdeasPanel } from "@/components/dashboard/ContentIdeasPanel";
import { AdsManagerPanel } from "@/components/dashboard/AdsManagerPanel";
import { EmailSchedulerPanel } from "@/components/dashboard/EmailSchedulerPanel";
import { SettingsPanel } from "@/components/dashboard/SettingsPanel";

export default function Home() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardHome />;
      case "tasks":
        return <TasksPanel />;
      case "ai-chat":
        return <AIChatPanel />;
      case "content-ideas":
        return <ContentIdeasPanel />;
      case "ads-manager":
        return <AdsManagerPanel />;
      case "email-scheduler":
        return <EmailSchedulerPanel />;
      case "settings":
        return <SettingsPanel />;
      default:
        return <DashboardHome />;
    }
  };

  return (
    <div className="flex h-screen bg-zinc-950 text-white overflow-hidden">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar />

        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
