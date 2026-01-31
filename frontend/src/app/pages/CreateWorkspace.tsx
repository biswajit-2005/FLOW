import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '@/app/components/Button';
import { Input } from '@/app/components/Input';
import { Card } from '@/app/components/Card';
import { useApp } from '@/app/context/AppContext';
import { Sparkles } from 'lucide-react';

export const CreateWorkspace: React.FC = () => {
  const navigate = useNavigate();
  const { createWorkspace } = useApp();
  const [workspaceName, setWorkspaceName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (workspaceName.trim()) {
      createWorkspace(workspaceName);
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#343a40] text-white rounded-full mb-4">
            <Sparkles size={32} />
          </div>
          <h1 className="text-3xl text-[#212529] mb-2">Create Your Workspace</h1>
          <p className="text-[#6c757d]">
            Let's get started by creating your first workspace
          </p>
        </div>

        <Card>
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Workspace Name"
              type="text"
              placeholder="e.g., My Team Workspace"
              value={workspaceName}
              onChange={(e) => setWorkspaceName(e.target.value)}
              required
            />

            <div className="bg-[#f8f9fa] p-4 rounded-lg border border-[#dee2e6]">
              <p className="text-sm text-[#6c757d]">
                💡 Tip: Choose a name that represents your team or organization
              </p>
            </div>

            <Button type="submit" className="w-full" size="lg">
              Create Workspace
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};
