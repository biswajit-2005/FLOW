import React from 'react';
import { Bell, Search } from 'lucide-react';
import { useApp } from '@/app/context/AppContext';

export const Navbar: React.FC = () => {
  const { currentUser } = useApp();

  return (
    <div className="h-16 bg-white border-b border-[#dee2e6] px-6 flex items-center justify-between">
      <div className="flex items-center flex-1 max-w-xl">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6c757d]" size={20} />
          <input
            type="text"
            placeholder="Search..."
            className="w-full pl-10 pr-4 py-2 bg-[#f8f9fa] border border-[#dee2e6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#495057] focus:border-transparent"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-[#f8f9fa] rounded-lg transition-all relative">
          <Bell size={20} className="text-[#495057]" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#343a40] text-white rounded-full flex items-center justify-center">
            {currentUser?.name?.charAt(0) || 'U'}
          </div>
          <div>
            <p className="text-sm text-[#212529]">{currentUser?.name}</p>
            <p className="text-xs text-[#6c757d]">{currentUser?.role}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
