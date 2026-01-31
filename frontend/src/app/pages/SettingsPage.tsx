import { useState } from "react";
import { Card } from "@/app/components/Card";
import { Button } from "@/app/components/Button";
import { Input } from "@/app/components/Input";
import { Settings, Users, Trash2, Shield } from "lucide-react";

interface Member {
  id: number;
  name: string;
  email: string;
  role: "Admin" | "Member";
  joinedDate: string;
}

export function SettingsPage() {
  const [workspaceName, setWorkspaceName] = useState("My Workspace");
  const [members, setMembers] = useState<Member[]>([
    {
      id: 1,
      name: "Sarah Chen",
      email: "sarah@example.com",
      role: "Admin",
      joinedDate: "Jan 2026",
    },
    {
      id: 2,
      name: "John Smith",
      email: "john@example.com",
      role: "Member",
      joinedDate: "Jan 2026",
    },
    {
      id: 3,
      name: "Emma Wilson",
      email: "emma@example.com",
      role: "Member",
      joinedDate: "Jan 2026",
    },
    {
      id: 4,
      name: "Mike Johnson",
      email: "mike@example.com",
      role: "Member",
      joinedDate: "Jan 2026",
    },
  ]);

  const handleSaveWorkspace = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock save
    alert("Workspace settings saved!");
  };

  const handleRemoveMember = (id: number) => {
    if (confirm("Are you sure you want to remove this member?")) {
      setMembers(members.filter(member => member.id !== id));
    }
  };

  const handleChangeRole = (id: number, newRole: "Admin" | "Member") => {
    setMembers(members.map(member =>
      member.id === id ? { ...member, role: newRole } : member
    ));
  };

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl text-[#212529] mb-2">Settings</h1>
          <p className="text-[#6c757d]">
            Manage your workspace settings and team members.
          </p>
        </div>

        {/* Workspace Settings */}
        <Card className="mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-[#f8f9fa] rounded-lg">
              <Settings className="text-[#212529]" size={24} />
            </div>
            <h2 className="text-xl text-[#212529]">Workspace Settings</h2>
          </div>

          <form onSubmit={handleSaveWorkspace} className="space-y-4">
            <Input
              label="Workspace Name"
              type="text"
              value={workspaceName}
              onChange={(e) => setWorkspaceName(e.target.value)}
              required
            />

            <div>
              <label className="block text-sm text-[#495057] mb-2">
                Workspace Description
              </label>
              <textarea
                className="w-full px-4 py-2.5 bg-white border border-[#dee2e6] rounded-lg focus:outline-none focus:border-[#495057] transition-colors"
                rows={3}
                placeholder="Describe your workspace..."
              />
            </div>

            <Button type="submit" variant="primary">
              Save Changes
            </Button>
          </form>
        </Card>

        {/* Members & Roles */}
        <Card>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-[#f8f9fa] rounded-lg">
              <Users className="text-[#212529]" size={24} />
            </div>
            <h2 className="text-xl text-[#212529]">Members & Roles</h2>
          </div>

          <div className="space-y-3">
            {members.map((member) => (
              <div
                key={member.id}
                className="flex items-center justify-between p-4 bg-[#f8f9fa] rounded-lg"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-12 h-12 bg-[#212529] rounded-full flex items-center justify-center text-white">
                    {member.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div className="flex-1">
                    <p className="text-[#212529]">{member.name}</p>
                    <p className="text-sm text-[#6c757d]">{member.email}</p>
                  </div>
                  <div className="text-sm text-[#6c757d]">
                    Joined {member.joinedDate}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <select
                    value={member.role}
                    onChange={(e) =>
                      handleChangeRole(member.id, e.target.value as "Admin" | "Member")
                    }
                    className="px-3 py-1.5 bg-white border border-[#dee2e6] rounded-lg focus:outline-none focus:border-[#495057] text-sm"
                  >
                    <option value="Admin">Admin</option>
                    <option value="Member">Member</option>
                  </select>

                  <button
                    onClick={() => handleRemoveMember(member.id)}
                    className="p-2 hover:bg-[#e9ecef] rounded-lg transition-colors"
                    disabled={member.role === "Admin" && members.filter(m => m.role === "Admin").length === 1}
                  >
                    <Trash2
                      size={18}
                      className={
                        member.role === "Admin" && members.filter(m => m.role === "Admin").length === 1
                          ? "text-[#ced4da]"
                          : "text-[#6c757d]"
                      }
                    />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-[#fff3cd] rounded-lg flex items-start gap-3">
            <Shield className="text-[#856404] mt-0.5" size={20} />
            <div>
              <p className="text-sm text-[#856404]">
                <strong>Note:</strong> You must have at least one Admin in the workspace. 
                Remove user functionality is available for all members except the last Admin.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
