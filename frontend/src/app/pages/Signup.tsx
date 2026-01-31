import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { Button } from '@/app/components/Button';
import { Input } from '@/app/components/Input';
import { Card } from '@/app/components/Card';
import { useApp } from '@/app/context/AppContext';

export const Signup: React.FC = () => {
  const navigate = useNavigate();
  const { signup } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signup(name, email, password);
      // Signup successful, usually AppContext redirects or we go to workspace creation (but backend creates workspace now!)
      // Wait, backend `signup` creates workspace.
      // So we should go to dashboard.
      // But let's check AppContext logic.
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl text-[#212529] mb-2">Join FLOW</h1>
          <p className="text-[#6c757d]">Create your account to get started</p>
          {error && <p className="text-red-500 mt-2 text-sm">{error}</p>}
        </div>

        <Card>
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Full Name"
              type="text"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Input
              label="Password"
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <Button type="submit" className="w-full">
              Create Account
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-[#6c757d]">
              Already have an account?{' '}
              <Link to="/login" className="text-[#343a40] hover:underline">
                Login
              </Link>
            </p>
          </div>
        </Card>

        <div className="text-center mt-6">
          <Link to="/" className="text-[#6c757d] hover:text-[#343a40]">
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  );
};
