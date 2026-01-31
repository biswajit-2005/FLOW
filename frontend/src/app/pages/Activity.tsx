import React from 'react';
import { useNavigate } from 'react-router';
import { Sidebar } from '@/app/components/Sidebar';
import { Navbar } from '@/app/components/Navbar';
import { Card } from '@/app/components/Card';
import { useApp } from '@/app/context/AppContext';
import {
  FileText,
  UserPlus,
  CheckCircle,
  FolderPlus,
  Clock,
} from 'lucide-react';

export const Activity: React.FC = () => {
  const navigate = useNavigate();
  const { workspace } = useApp();

  if (!workspace) {
    navigate('/create-workspace');
    return null;
  }

  const activities = [
    {
      id: 1,
      type: 'task_completed',
      user: 'Jane Smith',
      action: 'completed task',
      target: '"Setup Database"',
      time: '2 hours ago',
      icon: CheckCircle,
      color: 'text-green-600',
    },
    {
      id: 2,
      type: 'project_created',
      user: 'John Doe',
      action: 'created project',
      target: '"Mobile App Development"',
      time: '4 hours ago',
      icon: FolderPlus,
      color: 'text-blue-600',
    },
    {
      id: 3,
      type: 'member_invited',
      user: 'Sarah Johnson',
      action: 'invited',
      target: 'mike@example.com',
      time: '6 hours ago',
      icon: UserPlus,
      color: 'text-purple-600',
    },
    {
      id: 4,
      type: 'task_created',
      user: 'Mike Wilson',
      action: 'created task',
      target: '"Design Landing Page"',
      time: '1 day ago',
      icon: FileText,
      color: 'text-yellow-600',
    },
    {
      id: 5,
      type: 'task_started',
      user: 'Emma Davis',
      action: 'started working on',
      target: '"API Integration"',
      time: '1 day ago',
      icon: Clock,
      color: 'text-orange-600',
    },
    {
      id: 6,
      type: 'task_completed',
      user: 'John Doe',
      action: 'completed task',
      target: '"User Authentication"',
      time: '2 days ago',
      icon: CheckCircle,
      color: 'text-green-600',
    },
    {
      id: 7,
      type: 'member_invited',
      user: 'Jane Smith',
      action: 'invited',
      target: 'emma@example.com',
      time: '2 days ago',
      icon: UserPlus,
      color: 'text-purple-600',
    },
    {
      id: 8,
      type: 'project_created',
      user: 'Sarah Johnson',
      action: 'created project',
      target: '"Marketing Campaign"',
      time: '3 days ago',
      icon: FolderPlus,
      color: 'text-blue-600',
    },
  ];

  return (
    <div className="flex h-screen bg-[#f8f9fa]">
      <Sidebar workspaceName={workspace.name} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        
        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl text-[#212529] mb-2">Activity Feed</h1>
              <p className="text-[#6c757d]">
                Track all the changes and updates in your workspace
              </p>
            </div>

            <Card>
              <div className="space-y-6">
                {activities.map((activity, index) => (
                  <div key={activity.id}>
                    <div className="flex gap-4">
                      <div className={`w-10 h-10 ${activity.color} bg-opacity-10 rounded-full flex items-center justify-center flex-shrink-0`}>
                        <activity.icon size={20} className={activity.color} />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="text-[#212529]">
                              <span className="font-medium">{activity.user}</span>{' '}
                              {activity.action}{' '}
                              <span className="font-medium">{activity.target}</span>
                            </p>
                            <p className="text-sm text-[#6c757d] mt-1">
                              {activity.time}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {index < activities.length - 1 && (
                      <div className="ml-5 mt-4 mb-4 border-l-2 border-[#e9ecef] h-4"></div>
                    )}
                  </div>
                ))}
              </div>
            </Card>

            <div className="mt-6 text-center">
              <p className="text-[#6c757d]">
                That's all for now. Check back later for more updates!
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
