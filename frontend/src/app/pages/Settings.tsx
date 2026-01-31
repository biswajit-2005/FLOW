import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Sidebar } from '@/app/components/Sidebar';
import { Navbar } from '@/app/components/Navbar';
import { Card } from '@/app/components/Card';
import { Button } from '@/app/components/Button';
import { Input } from '@/app/components/Input';
import { useApp } from '@/app/context/AppContext';
import { Trash2, Save } from 'lucide-react';

export const Settings: React.FC = () => {
  const navigate = useNavigate();
  const { workspace, removeMember } = useApp();
  const [workspaceName, setWorkspaceName] = useState(workspace?.name || '');

  if (!workspace) {
    navigate('/create-workspace');
    return null;
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    // Save settings logic
    alert('Settings saved successfully!');
  };

  return (
    <div className="flex h-screen bg-[#f8f9fa]">
      <Sidebar workspaceName={workspace.name} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        
        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl text-[#212529] mb-2">Settings</h1>
              <p className="text-[#6c757d]">Manage your workspace settings and preferences</p>
            </div>

            <div className="space-y-6">
              {/* Workspace Settings */}
              <Card>
                <h3 className="text-xl text-[#212529] mb-6">Workspace Settings</h3>
                <form onSubmit={handleSave} className="space-y-6">
                  <Input
                    label="Workspace Name"
                    type="text"
                    value={workspaceName}
                    onChange={(e) => setWorkspaceName(e.target.value)}
                  />

                  <div>
                    <label className="block text-[#495057] mb-2">Workspace ID</label>
                    <div className="px-4 py-2 bg-[#f8f9fa] border border-[#dee2e6] rounded-lg">
                      <code className="text-sm text-[#6c757d]">{workspace.id}</code>
                    </div>
                  </div>

                  <Button type="submit">
                    <Save size={20} className="mr-2" />
                    Save Changes
                  </Button>
                </form>
              </Card>

              {/* Members & Roles */}
              <Card>
                <h3 className="text-xl text-[#212529] mb-6">Members & Roles</h3>
                <div className="space-y-4">
                  {workspace.members.map(member => (
                    <div
                      key={member.id}
                      className="flex items-center justify-between p-4 bg-[#f8f9fa] rounded-lg border border-[#dee2e6]"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-[#343a40] text-white rounded-full flex items-center justify-center">
                          {member.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-[#212529]">{member.name}</p>
                          <p className="text-sm text-[#6c757d]">{member.email}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <span
                          className={`px-3 py-1 rounded-full text-sm ${
                            member.role === 'Admin'
                              ? 'bg-[#343a40] text-white'
                              : 'bg-[#e9ecef] text-[#495057]'
                          }`}
                        >
                          {member.role}
                        </span>
                        {member.role !== 'Admin' && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              if (confirm(`Remove ${member.name} from workspace?`)) {
                                removeMember(member.id);
                              }
                            }}
                          >
                            <Trash2 size={16} className="text-red-500" />
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Danger Zone */}
              <Card className="border-red-200">
                <h3 className="text-xl text-red-600 mb-6">Danger Zone</h3>
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[#212529] mb-1">Delete Workspace</p>
                      <p className="text-sm text-[#6c757d]">
                        Once you delete a workspace, there is no going back. Please be certain.
                      </p>
                    </div>
                    <Button
                      variant="danger"
                      onClick={() => {
                        if (confirm('Are you sure you want to delete this workspace?')) {
                          alert('Workspace deletion functionality would be implemented here');
                        }
                      }}
                    >
                      Delete Workspace
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
