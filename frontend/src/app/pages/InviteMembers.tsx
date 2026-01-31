import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Sidebar } from '@/app/components/Sidebar';
import { Navbar } from '@/app/components/Navbar';
import { Card } from '@/app/components/Card';
import { Button } from '@/app/components/Button';
import { Input } from '@/app/components/Input';
import { useApp } from '@/app/context/AppContext';
import { Mail, UserPlus, Shield, User } from 'lucide-react';

export const InviteMembers: React.FC = () => {
  const navigate = useNavigate();
  const { workspace, inviteMember } = useApp();
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'Admin' | 'Member'>('Member');

  if (!workspace) {
    navigate('/create-workspace');
    return null;
  }

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      inviteMember(email, role);
      setEmail('');
      setRole('Member');
    }
  };

  return (
    <div className="flex h-screen bg-[#f8f9fa]">
      <Sidebar workspaceName={workspace.name} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        
        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl text-[#212529] mb-2">Invite Team Members</h1>
              <p className="text-[#6c757d]">
                Collaborate with your team by inviting new members
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card>
                  <h3 className="text-xl text-[#212529] mb-6">Send Invitation</h3>
                  <form onSubmit={handleInvite} className="space-y-6">
                    <Input
                      label="Email Address"
                      type="email"
                      placeholder="colleague@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />

                    <div>
                      <label className="block text-[#495057] mb-3">Role</label>
                      <div className="space-y-3">
                        <div
                          className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                            role === 'Admin'
                              ? 'border-[#343a40] bg-[#f8f9fa]'
                              : 'border-[#dee2e6] hover:border-[#adb5bd]'
                          }`}
                          onClick={() => setRole('Admin')}
                        >
                          <div className="flex items-center gap-3">
                            <Shield size={20} className="text-[#343a40]" />
                            <div>
                              <p className="text-[#212529]">Admin</p>
                              <p className="text-sm text-[#6c757d]">
                                Can manage projects, tasks, and members
                              </p>
                            </div>
                          </div>
                        </div>

                        <div
                          className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                            role === 'Member'
                              ? 'border-[#343a40] bg-[#f8f9fa]'
                              : 'border-[#dee2e6] hover:border-[#adb5bd]'
                          }`}
                          onClick={() => setRole('Member')}
                        >
                          <div className="flex items-center gap-3">
                            <User size={20} className="text-[#343a40]" />
                            <div>
                              <p className="text-[#212529]">Member</p>
                              <p className="text-sm text-[#6c757d]">
                                Can view and work on assigned tasks
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <Button type="submit" className="w-full">
                      <Mail size={20} className="mr-2" />
                      Send Invitation
                    </Button>
                  </form>
                </Card>
              </div>

              <div>
                <Card>
                  <h3 className="text-xl text-[#212529] mb-6">Team Members</h3>
                  <div className="space-y-4">
                    {workspace.members.map(member => (
                      <div key={member.id} className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#343a40] text-white rounded-full flex items-center justify-center">
                          {member.name.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-[#212529]">{member.name}</p>
                          <p className="text-xs text-[#6c757d]">{member.email}</p>
                        </div>
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${
                            member.role === 'Admin'
                              ? 'bg-[#343a40] text-white'
                              : 'bg-[#e9ecef] text-[#495057]'
                          }`}
                        >
                          {member.role}
                        </span>
                      </div>
                    ))}
                  </div>
                </Card>

                <div className="mt-6 bg-[#e9ecef] rounded-xl p-4 border border-[#dee2e6]">
                  <div className="flex items-start gap-3">
                    <UserPlus size={20} className="text-[#495057] mt-0.5" />
                    <div>
                      <p className="text-sm text-[#495057] mb-2">
                        <strong>Tip:</strong> Invited members will receive an email with
                        instructions to join your workspace.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
