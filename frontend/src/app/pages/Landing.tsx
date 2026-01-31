import React from 'react';
import { useNavigate } from 'react-router';
import { Button } from '@/app/components/Button';
import { CheckCircle, Users, FolderKanban, Zap } from 'lucide-react';

export const Landing: React.FC = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: FolderKanban,
      title: 'Project Management',
      description: 'Organize your work with powerful project boards',
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Work together seamlessly with your team',
    },
    {
      icon: Zap,
      title: 'Fast & Efficient',
      description: 'Get more done with streamlined workflows',
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      {/* Header */}
      <header className="bg-white border-b border-[#dee2e6]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#343a40] rounded-lg"></div>
            <h1 className="text-xl text-[#212529]">FLOW</h1>
          </div>
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => navigate('/login')}>
              Login
            </Button>
            <Button onClick={() => navigate('/signup')}>
              Get Started
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl text-[#212529] mb-4">FLOW</h1>
            <p className="text-2xl text-[#495057] mb-8">
              Organize. Collaborate. Achieve more.
            </p>
            <p className="text-lg text-[#6c757d] mb-8">
              The modern workspace platform that helps teams organize projects, 
              collaborate effectively, and achieve their goals faster.
            </p>
            <div className="flex gap-4">
              <Button size="lg" onClick={() => navigate('/signup')}>
                Get Started Free
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate('/login')}>
                Login
              </Button>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1739298061740-5ed03045b280?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbiUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3Njk4MzAzNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Team collaboration"
              className="rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-3xl text-[#212529] text-center mb-12">
          Everything you need to succeed
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 border border-[#dee2e6] shadow-sm hover:shadow-md transition-all"
            >
              <div className="w-12 h-12 bg-[#343a40] text-white rounded-lg flex items-center justify-center mb-4">
                <feature.icon size={24} />
              </div>
              <h3 className="text-xl text-[#212529] mb-2">{feature.title}</h3>
              <p className="text-[#6c757d]">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#343a40] text-white py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl text-white mb-4">Ready to get started?</h2>
          <p className="text-lg text-[#adb5bd] mb-8">
            Join thousands of teams using FLOW to collaborate and achieve more.
          </p>
          <Button
            size="lg"
            variant="secondary"
            onClick={() => navigate('/signup')}
          >
            Start Free Today
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-[#dee2e6] py-8">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-[#6c757d]">
            © 2026 FLOW. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};
