import { Card } from "@/app/components/Card";
import { Button } from "@/app/components/Button";
import { Link } from "react-router";
import { 
  FolderKanban, 
  CheckCircle2, 
  Clock, 
  Users,
  TrendingUp,
  Plus
} from "lucide-react";

export function WorkspaceDashboard() {
  const projects = [
    { id: 1, name: "Website Redesign", tasks: 12, completed: 8, members: 4 },
    { id: 2, name: "Mobile App", tasks: 24, completed: 10, members: 6 },
    { id: 3, name: "Marketing Campaign", tasks: 8, completed: 6, members: 3 },
  ];

  const activities = [
    { user: "Sarah Chen", action: "completed task 'Design Homepage'", time: "2 hours ago" },
    { user: "John Smith", action: "created project 'Mobile App'", time: "5 hours ago" },
    { user: "Emma Wilson", action: "invited new member", time: "1 day ago" },
    { user: "Mike Johnson", action: "commented on 'Marketing Strategy'", time: "2 days ago" },
  ];

  const stats = [
    { label: "Active Projects", value: "3", icon: FolderKanban, color: "#212529" },
    { label: "Tasks Completed", value: "24", icon: CheckCircle2, color: "#495057" },
    { label: "In Progress", value: "28", icon: Clock, color: "#6c757d" },
    { label: "Team Members", value: "12", icon: Users, color: "#343a40" },
  ];

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl text-[#212529] mb-2">Dashboard</h1>
        <p className="text-[#6c757d]">Welcome back! Here's what's happening with your workspace.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-[#6c757d] mb-1">{stat.label}</p>
                  <p className="text-3xl text-[#212529]">{stat.value}</p>
                </div>
                <div 
                  className="p-3 rounded-lg" 
                  style={{ backgroundColor: `${stat.color}15` }}
                >
                  <Icon size={24} style={{ color: stat.color }} />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Projects Overview */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl text-[#212529]">Active Projects</h2>
            <Link to="/workspace/projects">
              <Button variant="ghost" className="flex items-center gap-2">
                <Plus size={18} />
                New Project
              </Button>
            </Link>
          </div>

          <div className="space-y-4">
            {projects.map((project) => (
              <Card key={project.id}>
                <Link to={`/workspace/projects/${project.id}/tasks`}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-[#f8f9fa] rounded-lg">
                        <FolderKanban size={20} className="text-[#212529]" />
                      </div>
                      <h3 className="text-lg text-[#212529]">{project.name}</h3>
                    </div>
                    <TrendingUp size={18} className="text-[#6c757d]" />
                  </div>

                  <div className="flex items-center gap-6 text-sm text-[#6c757d]">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={16} />
                      <span>{project.completed}/{project.tasks} tasks</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users size={16} />
                      <span>{project.members} members</span>
                    </div>
                  </div>

                  <div className="mt-3">
                    <div className="h-2 bg-[#e9ecef] rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-[#212529] rounded-full"
                        style={{ width: `${(project.completed / project.tasks) * 100}%` }}
                      />
                    </div>
                  </div>
                </Link>
              </Card>
            ))}
          </div>
        </div>

        {/* Activity Feed */}
        <div>
          <h2 className="text-xl text-[#212529] mb-4">Recent Activity</h2>
          <Card>
            <div className="space-y-4">
              {activities.map((activity, index) => (
                <div key={index} className="pb-4 border-b border-[#e9ecef] last:border-0 last:pb-0">
                  <p className="text-sm text-[#212529] mb-1">
                    <span className="font-medium">{activity.user}</span>{" "}
                    {activity.action}
                  </p>
                  <p className="text-xs text-[#6c757d]">{activity.time}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
