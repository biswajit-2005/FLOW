import { useState } from "react";
import { Card } from "@/app/components/Card";
import { Button } from "@/app/components/Button";
import { Input } from "@/app/components/Input";
import { Mail, UserPlus, Trash2 } from "lucide-react";

interface Member {
  id: number;
  email: string;
  role: string;
  status: string;
}

export function InviteMembersPage() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Member");
  const [members, setMembers] = useState<Member[]>([
    { id: 1, email: "sarah@example.com", role: "Admin", status: "Active" },
    { id: 2, email: "john@example.com", role: "Member", status: "Active" },
    { id: 3, email: "emma@example.com", role: "Member", status: "Pending" },
  ]);

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    const newMember: Member = {
      id: Date.now(),
      email,
      role,
      status: "Pending",
    };
    setMembers([...members, newMember]);
    setEmail("");
  };

  const handleRemove = (id: number) => {
    setMembers(members.filter(member => member.id !== id));
  };

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl text-[#212529] mb-2">Invite Members</h1>
          <p className="text-[#6c757d]">
            Invite your team members to collaborate in this workspace.
          </p>
        </div>

        {/* Invite Form */}
        <Card className="mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-[#f8f9fa] rounded-lg">
              <UserPlus className="text-[#212529]" size={24} />
            </div>
            <h2 className="text-xl text-[#212529]">Send Invitation</h2>
          </div>

          <form onSubmit={handleInvite} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <Input
                label="Email Address"
                type="email"
                placeholder="colleague@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <div>
                <label className="block text-sm text-[#495057] mb-2">
                  Role
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white border border-[#dee2e6] rounded-lg focus:outline-none focus:border-[#495057] transition-colors"
                >
                  <option value="Admin">Admin</option>
                  <option value="Member">Member</option>
                </select>
              </div>
            </div>

            <Button type="submit" variant="primary" className="flex items-center gap-2">
              <Mail size={18} />
              Send Invitation
            </Button>
          </form>
        </Card>

        {/* Members List */}
        <Card>
          <h2 className="text-xl text-[#212529] mb-6">Team Members ({members.length})</h2>

          <div className="space-y-3">
            {members.map((member) => (
              <div 
                key={member.id}
                className="flex items-center justify-between p-4 bg-[#f8f9fa] rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-[#212529] rounded-full flex items-center justify-center text-white">
                    {member.email[0].toUpperCase()}
                  </div>
                  <div>
                    <p className="text-[#212529]">{member.email}</p>
                    <p className="text-sm text-[#6c757d]">{member.role}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span 
                    className={`px-3 py-1 rounded-full text-sm ${
                      member.status === "Active" 
                        ? "bg-[#e9ecef] text-[#212529]" 
                        : "bg-[#fff3cd] text-[#856404]"
                    }`}
                  >
                    {member.status}
                  </span>
                  <button
                    onClick={() => handleRemove(member.id)}
                    className="p-2 hover:bg-[#e9ecef] rounded-lg transition-colors"
                  >
                    <Trash2 size={18} className="text-[#6c757d]" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
