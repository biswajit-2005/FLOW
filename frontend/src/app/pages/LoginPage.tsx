import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Button } from "@/app/components/Button";
import { Input } from "@/app/components/Input";
import { Card } from "@/app/components/Card";

export function LoginPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login - in real app would authenticate
    navigate("/workspace");
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/">
            <h1 className="text-4xl text-[#212529] mb-2">FLOW</h1>
          </Link>
          <p className="text-[#6c757d]">Welcome back</p>
        </div>

        <Card>
          <h2 className="text-2xl text-[#212529] mb-6">Login to your account</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />

            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />

            <Button type="submit" variant="primary" className="w-full mt-6">
              Login
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-[#6c757d]">
              Don't have an account?{" "}
              <Link to="/signup" className="text-[#212529] hover:underline">
                Sign up
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
