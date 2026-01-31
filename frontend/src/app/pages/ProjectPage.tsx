import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Card } from "@/app/components/Card";
import { Button } from "@/app/components/Button";
import { Input } from "@/app/components/Input";
import { FolderKanban, Plus, Users, Calendar, ArrowRight } from "lucide-react";
// Import from AppContext to get types if needed, but we use useApp
import { useApp } from "@/app/context/AppContext";

export function ProjectPage() {
  const { isLoading, workspace, addProject } = useApp();
  // ... state ...

  // (This needs to be inside the component, but the tool call replaces lines. I need to be careful with where I insert)
  // Let's replace the whole top part of the component to insert navigation and loading check.


  const projects = workspace.projects || [];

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
          {projects.length > 0 ? (
            projects.map((project) => (
              <Card
                key={project.id}
                className="cursor-pointer hover:scale-105 transition-transform"
              >
                <Link to={`/workspace/projects/${project.id}/tasks`}>
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className="p-3 rounded-lg"
                      style={{ backgroundColor: "#21252915" }}
                    >
                      <FolderKanban size={24} style={{ color: "#212529" }} />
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
                      <span>{project.tasks?.length || 0} tasks</span>
                    </div>
                    {/* Backend doesn't return member counts per project explicitly in the simplified model, using workspace members as proxy or omitting */}
                    {/*  <div className="flex items-center gap-2">
                      <Users size={16} />
                      <span>{workspace.members.length} members</span>
                    </div> */}
                  </div>
                </Link>
              </Card>
            ))
          ) : (
            <div className="col-span-full text-center py-12 text-gray-500">
              No projects found. Create one to get started!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
