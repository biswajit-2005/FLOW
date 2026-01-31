import React from 'react';
import { Link, useLocation } from 'react-router';
import { LayoutDashboard, FolderKanban, Users, Activity, Settings, LogOut } from 'lucide-react';
import { useApp } from '@/app/context/AppContext';

interface SidebarProps {
  workspaceName: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ workspaceName }) => {
  const location = useLocation();
  const { logout } = useApp();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: FolderKanban, label: 'Projects', path: '/projects' },
    { icon: Users, label: 'Members', path: '/invite-members' },
    { icon: Activity, label: 'Activity', path: '/activity' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="w-64 h-screen bg-[#343a40] text-white flex flex-col">
      <div className="p-6 border-b border-[#495057]">
        <h2 className="text-xl text-white mb-1">FLOW</h2>
        <p className="text-[#adb5bd] text-sm">{workspaceName}</p>
      </div>

      <nav className="flex-1 p-4">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all ${
              isActive(item.path)
                ? 'bg-[#495057] text-white'
                : 'text-[#adb5bd] hover:bg-[#495057] hover:text-white'
            }`}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-[#495057]">
        <button
          onClick={logout}
          className="flex items-center gap-3 px-4 py-3 rounded-lg w-full text-[#adb5bd] hover:bg-[#495057] hover:text-white transition-all"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};
