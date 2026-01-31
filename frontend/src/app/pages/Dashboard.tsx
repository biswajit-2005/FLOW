import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Sidebar } from '@/app/components/Sidebar';
import { Navbar } from '@/app/components/Navbar';
import { Card } from '@/app/components/Card';
import { Button } from '@/app/components/Button';
import { useApp } from '@/app/context/AppContext';
import { Plus, FolderKanban, CheckCircle, Clock, Users } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { workspace, isLoading } = useApp();

  if (isLoading) {
    return <div className="flex items-center justify-center h-screen bg-[#f8f9fa]">Loading...</div>;
  }

  if (!workspace) {
    navigate('/create-workspace');
    return null;
  }

  const allTasks = workspace.projects.flatMap(p => p.tasks);
  const todoTasks = allTasks.filter(t => t.status === 'To Do');
  const inProgressTasks = allTasks.filter(t => t.status === 'In Progress');
  const doneTasks = allTasks.filter(t => t.status === 'Done');

  const stats = [
    { label: 'Total Projects', value: workspace.projects.length, icon: FolderKanban, color: 'bg-blue-500' },
    { label: 'Tasks To Do', value: todoTasks.length, icon: Clock, color: 'bg-yellow-500' },
    { label: 'In Progress', value: inProgressTasks.length, icon: CheckCircle, color: 'bg-purple-500' },
    { label: 'Completed', value: doneTasks.length, icon: CheckCircle, color: 'bg-green-500' },
  ];

  const recentActivity = [
    { user: 'John Doe', action: 'created task "Design Homepage"', time: '2 hours ago' },
    { user: 'Jane Smith', action: 'completed task "Setup API"', time: '4 hours ago' },
    { user: 'Mike Johnson', action: 'added new project "Mobile App"', time: '1 day ago' },
  ];

  return (
    <div className="flex h-screen bg-[#f8f9fa]">
      <Sidebar workspaceName={workspace.name} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />

        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl text-[#212529] mb-2">Dashboard</h1>
                <p className="text-[#6c757d]">Welcome back! Here's what's happening.</p>
              </div>
              <Button onClick={() => navigate('/projects')}>
                <Plus size={20} className="mr-2" />
                New Project
              </Button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, index) => (
                <Card key={index}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[#6c757d] text-sm mb-1">{stat.label}</p>
                      <p className="text-3xl text-[#212529]">{stat.value}</p>
                    </div>
                    <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center text-white`}>
                      <stat.icon size={24} />
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Projects Overview */}
              <div className="lg:col-span-2">
                <Card>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl text-[#212529]">Recent Projects</h3>
                    <Button variant="ghost" size="sm" onClick={() => navigate('/projects')}>
                      View All
                    </Button>
                  </div>

                  {workspace.projects.length > 0 ? (
                    <div className="space-y-4">
                      {workspace.projects.slice(0, 3).map(project => (
                        <div
                          key={project.id}
                          className="p-4 bg-[#f8f9fa] rounded-lg border border-[#dee2e6] hover:border-[#343a40] transition-all cursor-pointer"
                          onClick={() => navigate('/task-board')}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="text-[#212529]">{project.name}</h4>
                            <span className="text-sm text-[#6c757d]">
                              {project.tasks.length} tasks
                            </span>
                          </div>
                          <p className="text-sm text-[#6c757d] mb-3">{project.description}</p>

                          <div className="flex items-center gap-2">
                            <div className="flex-1 bg-[#dee2e6] rounded-full h-2">
                              <div
                                className="bg-[#343a40] h-2 rounded-full"
                                style={{
                                  width: `${project.tasks.length > 0
                                      ? (project.tasks.filter(t => t.status === 'Done').length /
                                        project.tasks.length) *
                                      100
                                      : 0
                                    }%`,
                                }}
                              />
                            </div>
                            <span className="text-xs text-[#6c757d]">
                              {project.tasks.filter(t => t.status === 'Done').length}/
                              {project.tasks.length}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <FolderKanban size={48} className="text-[#adb5bd] mx-auto mb-4" />
                      <p className="text-[#6c757d] mb-4">No projects yet</p>
                      <Button onClick={() => navigate('/projects')}>
                        Create Your First Project
                      </Button>
                    </div>
                  )}
                </Card>
              </div>

              {/* Activity Feed */}
              <div>
                <Card>
                  <h3 className="text-xl text-[#212529] mb-6">Recent Activity</h3>
                  <div className="space-y-4">
                    {recentActivity.map((activity, index) => (
                      <div key={index} className="flex gap-3">
                        <div className="w-8 h-8 bg-[#343a40] text-white rounded-full flex items-center justify-center flex-shrink-0">
                          {activity.user.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm text-[#212529]">
                            <span className="font-medium">{activity.user}</span> {activity.action}
                          </p>
                          <p className="text-xs text-[#6c757d]">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card className="mt-6">
                  <h3 className="text-xl text-[#212529] mb-4">Team</h3>
                  <div className="space-y-3">
                    {workspace.members.slice(0, 5).map(member => (
                      <div key={member.id} className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-[#343a40] text-white rounded-full flex items-center justify-center">
                          {member.name.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-[#212529]">{member.name}</p>
                          <p className="text-xs text-[#6c757d]">{member.role}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full mt-4"
                    onClick={() => navigate('/invite-members')}
                  >
                    <Users size={16} className="mr-2" />
                    Invite Members
                  </Button>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
