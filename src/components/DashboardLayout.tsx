import { useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useUser } from "@/context/UserContext";
import { Navbar } from "./Navbar";
import { Sidebar } from "./Sidebar";
import { ChatWidget } from "./ChatWidget";

export function DashboardLayout() {
  const { user } = useUser();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar onMenuClick={() => setSidebarOpen(true)} />
      <div className="flex w-full">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
      <ChatWidget />
    </div>
  );
}
