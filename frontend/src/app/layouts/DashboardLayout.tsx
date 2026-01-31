import { Outlet } from "react-router";
import { Sidebar } from "@/app/components/Sidebar";
import { Navbar } from "@/app/components/Navbar";

export function DashboardLayout() {
  // In a real app, this would come from a context/state management
  const workspaceName = "My Workspace";

  return (
    <div className="flex h-screen bg-[#f8f9fa]">
      <Sidebar workspaceName={workspaceName} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
