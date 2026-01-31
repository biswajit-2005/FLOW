import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "@/app/components/Button";
import { Input } from "@/app/components/Input";
import { Card } from "@/app/components/Card";
import { Sparkles } from "lucide-react";

export function CreateWorkspacePage() {
  const navigate = useNavigate();
  const [workspaceName, setWorkspaceName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock workspace creation
    navigate("/workspace");
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        {/* Icon */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#212529] rounded-2xl mb-4">
            <Sparkles className="text-white" size={32} />
          </div>
          <h1 className="text-3xl text-[#212529] mb-2">Create your workspace</h1>
          <p className="text-[#6c757d]">
            Give your workspace a name to get started
          </p>
        </div>

        <Card>
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Workspace Name"
              type="text"
              placeholder="e.g. Acme Inc, Marketing Team"
              value={workspaceName}
              onChange={(e) => setWorkspaceName(e.target.value)}
              required
            />

            <Button type="submit" variant="primary" className="w-full">
              Create Workspace
            </Button>
          </form>

          <div className="mt-6 p-4 bg-[#f8f9fa] rounded-lg">
            <p className="text-sm text-[#6c757d]">
              💡 You can create multiple workspaces and switch between them anytime.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
