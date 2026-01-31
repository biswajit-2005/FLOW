import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { Button } from '@/app/components/Button';
import { Input } from '@/app/components/Input';
import { Card } from '@/app/components/Card';
import { useApp } from '@/app/context/AppContext';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      // Login successful, navigation happens or user is redirected
      // But explicit navigation is safer.
      // Usually, if login succeeds, we want to go to dashboard.
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Login failed. Please checks your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl text-[#212529] mb-2">Welcome back to FLOW</h1>
          <p className="text-[#6c757d]">Login to your account</p>
          {error && <p className="text-red-500 mt-2 text-sm">{error}</p>}
        </div>

        <Card>
          <form onSubmit={handleSubmit} className="space-y-6">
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
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <Button type="submit" className="w-full">
              Login
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-[#6c757d]">
              Don't have an account?{' '}
              <Link to="/signup" className="text-[#343a40] hover:underline">
                Sign up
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
