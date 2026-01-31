import { useState } from "react";
import { Link } from "react-router";
import { Card } from "@/app/components/Card";
import { Button } from "@/app/components/Button";
import { Input } from "@/app/components/Input";
import { FolderKanban, Plus, Users, Calendar, ArrowRight } from "lucide-react";

interface Project {
  id: number;
  name: string;
  description: string;
  tasks: number;
  members: number;
  dueDate: string;
  color: string;
}

export function ProjectPage() {
  const [showNewProject, setShowNewProject] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  
  const [projects, setProjects] = useState<Project[]>([
    {
      id: 1,
      name: "Website Redesign",
      description: "Redesign company website with modern UI/UX",
      tasks: 12,
      members: 4,
      dueDate: "Feb 15, 2026",
      color: "#212529",
    },
    {
      id: 2,
      name: "Mobile App",
      description: "Develop iOS and Android mobile application",
      tasks: 24,
      members: 6,
      dueDate: "Mar 30, 2026",
      color: "#495057",
    },
    {
      id: 3,
      name: "Marketing Campaign",
      description: "Q1 marketing campaign planning and execution",
      tasks: 8,
      members: 3,
      dueDate: "Feb 28, 2026",
      color: "#6c757d",
    },
  ]);

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    const newProject: Project = {
      id: Date.now(),
      name: projectName,
      description: projectDescription,
      tasks: 0,
      members: 1,
      dueDate: "TBD",
      color: "#343a40",
    };
    setProjects([...projects, newProject]);
    setProjectName("");
    setProjectDescription("");
    setShowNewProject(false);
  };

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl text-[#212529] mb-2">Projects</h1>
            <p className="text-[#6c757d]">Manage and track all your projects in one place.</p>
          </div>
          <Button 
            variant="primary" 
            className="flex items-center gap-2"
            onClick={() => setShowNewProject(!showNewProject)}
          >
            <Plus size={18} />
            New Project
          </Button>
        </div>

        {/* Create Project Form */}
        {showNewProject && (
          <Card className="mb-8">
            <h2 className="text-xl text-[#212529] mb-6">Create New Project</h2>
            <form onSubmit={handleCreateProject} className="space-y-4">
              <Input
                label="Project Name"
                type="text"
                placeholder="e.g. Website Redesign"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                required
              />
              <div>
                <label className="block text-sm text-[#495057] mb-2">
                  Description
                </label>
                <textarea
                  className="w-full px-4 py-2.5 bg-white border border-[#dee2e6] rounded-lg focus:outline-none focus:border-[#495057] transition-colors"
                  rows={3}
                  placeholder="Brief description of the project..."
                  value={projectDescription}
                  onChange={(e) => setProjectDescription(e.target.value)}
                  required
                />
              </div>
              <div className="flex gap-3">
                <Button type="submit" variant="primary">Create Project</Button>
                <Button 
                  type="button" 
                  variant="ghost"
                  onClick={() => setShowNewProject(false)}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </Card>
        )}

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Card 
              key={project.id}
              className="cursor-pointer hover:scale-105 transition-transform"
            >
              <Link to={`/workspace/projects/${project.id}/tasks`}>
                <div className="flex items-start justify-between mb-4">
                  <div 
                    className="p-3 rounded-lg"
                    style={{ backgroundColor: `${project.color}15` }}
                  >
                    <FolderKanban size={24} style={{ color: project.color }} />
                  </div>
                  <ArrowRight size={20} className="text-[#6c757d]" />
                </div>

                <h3 className="text-lg text-[#212529] mb-2">{project.name}</h3>
                <p className="text-sm text-[#6c757d] mb-4 line-clamp-2">
                  {project.description}
                </p>

                <div className="space-y-2 text-sm text-[#6c757d]">
                  <div className="flex items-center gap-2">
                    <FolderKanban size={16} />
                    <span>{project.tasks} tasks</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users size={16} />
                    <span>{project.members} members</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    <span>{project.dueDate}</span>
                  </div>
                </div>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
