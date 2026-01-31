import { Link } from "react-router";
import { Button } from "@/app/components/Button";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function LandingPage() {
  const features = [
    "Create unlimited workspaces",
    "Collaborate with your team in real-time",
    "Track projects and tasks efficiently",
    "Manage team members and permissions",
  ];

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      {/* Header */}
      <header className="bg-white border-b border-[#e9ecef]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl text-[#212529]">FLOW</h1>
          <div className="flex gap-4">
            <Link to="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link to="/signup">
              <Button variant="primary">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-6xl text-[#212529] mb-6">FLOW</h2>
            <p className="text-2xl text-[#495057] mb-8">
              Organize. Collaborate. Achieve more.
            </p>
            <p className="text-lg text-[#6c757d] mb-8">
              The modern team workspace platform that helps you manage projects,
              collaborate with teammates, and achieve your goals together.
            </p>

            <div className="flex gap-4 mb-12">
              <Link to="/signup">
                <Button variant="primary" className="flex items-center gap-2">
                  Get Started
                  <ArrowRight size={18} />
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="secondary">Login</Button>
              </Link>
            </div>

            <div className="space-y-3">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 size={20} className="text-[#212529]" />
                  <span className="text-[#495057]">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1739298061740-5ed03045b280?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbiUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3Njk4MzAzNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Team collaboration"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
