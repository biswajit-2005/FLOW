import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Sidebar } from '@/app/components/Sidebar';
import { Navbar } from '@/app/components/Navbar';
import { Card } from '@/app/components/Card';
import { Button } from '@/app/components/Button';
import { Input } from '@/app/components/Input';
import { Modal } from '@/app/components/Modal';
import { useApp } from '@/app/context/AppContext';
import { Plus, FolderKanban } from 'lucide-react';

export const Projects: React.FC = () => {
  const navigate = useNavigate();
  const { workspace, addProject } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [projectName, setProjectName] = useState('');
  const [projectDescription, setProjectDescription] = useState('');

  if (!workspace) {
    navigate('/create-workspace');
    return null;
  }

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (projectName.trim()) {
      addProject({ name: projectName, description: projectDescription });
      setProjectName('');
      setProjectDescription('');
      setIsModalOpen(false);
    }
  };

  return (
    <div className="flex h-screen bg-[#f8f9fa]">
      <Sidebar workspaceName={workspace.name} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        
        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl text-[#212529] mb-2">Projects</h1>
                <p className="text-[#6c757d]">Manage your projects and tasks</p>
              </div>
              <Button onClick={() => setIsModalOpen(true)}>
                <Plus size={20} className="mr-2" />
                New Project
              </Button>
            </div>

            {workspace.projects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {workspace.projects.map(project => (
                  <Card
                    key={project.id}
                    onClick={() => navigate('/task-board')}
                    className="hover:border-[#343a40]"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 bg-[#343a40] rounded-lg flex items-center justify-center">
                        <FolderKanban size={24} className="text-white" />
                      </div>
                      <span className="text-sm px-3 py-1 bg-[#e9ecef] text-[#495057] rounded-full">
                        {project.tasks.length} tasks
                      </span>
                    </div>
                    
                    <h3 className="text-xl text-[#212529] mb-2">{project.name}</h3>
                    <p className="text-[#6c757d] mb-4">{project.description}</p>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-[#6c757d]">Progress</span>
                        <span className="text-[#495057]">
                          {project.tasks.length > 0
                            ? Math.round(
                                (project.tasks.filter(t => t.status === 'Done').length /
                                  project.tasks.length) *
                                  100
                              )
                            : 0}
                          %
                        </span>
                      </div>
                      <div className="w-full bg-[#dee2e6] rounded-full h-2">
                        <div
                          className="bg-[#343a40] h-2 rounded-full transition-all"
                          style={{
                            width: `${
                              project.tasks.length > 0
                                ? (project.tasks.filter(t => t.status === 'Done').length /
                                    project.tasks.length) *
                                  100
                                : 0
                            }%`,
                          }}
                        />
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-[#dee2e6]">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-[#6c757d]">
                          {project.tasks.filter(t => t.status === 'To Do').length} To Do
                        </span>
                        <span className="text-[#6c757d]">
                          {project.tasks.filter(t => t.status === 'In Progress').length} In Progress
                        </span>
                        <span className="text-green-600">
                          {project.tasks.filter(t => t.status === 'Done').length} Done
                        </span>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <FolderKanban size={64} className="text-[#adb5bd] mx-auto mb-4" />
                <h3 className="text-xl text-[#212529] mb-2">No projects yet</h3>
                <p className="text-[#6c757d] mb-6">
                  Create your first project to get started
                </p>
                <Button onClick={() => setIsModalOpen(true)}>
                  <Plus size={20} className="mr-2" />
                  Create Project
                </Button>
              </div>
            )}
          </div>
        </main>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create New Project"
      >
        <form onSubmit={handleCreateProject} className="space-y-6">
          <Input
            label="Project Name"
            type="text"
            placeholder="e.g., Website Redesign"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            required
          />

          <div>
            <label className="block text-[#495057] mb-2">Description</label>
            <textarea
              className="w-full px-4 py-2 bg-white border border-[#dee2e6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#495057] focus:border-transparent transition-all"
              rows={4}
              placeholder="Brief description of the project..."
              value={projectDescription}
              onChange={(e) => setProjectDescription(e.target.value)}
            />
          </div>

          <div className="flex gap-3">
            <Button type="submit" className="flex-1">
              Create Project
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
