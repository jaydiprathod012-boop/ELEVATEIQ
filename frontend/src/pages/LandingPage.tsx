import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles, ArrowRight, BrainCircuit, Target, Map,
  FolderKanban, CheckCircle2, Zap, Shield, Users
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const features = [
  {
    icon: BrainCircuit,
    title: 'AI-Powered Analysis',
    desc: 'Gemini AI analyzes your resume to identify skill gaps and growth opportunities instantly.',
    color: 'bg-indigo-100 text-indigo-600',
  },
  {
    icon: Target,
    title: 'Skill Gap Analysis',
    desc: 'See exactly what skills you\'re missing for your target role with a readiness score.',
    color: 'bg-purple-100 text-purple-600',
  },
  {
    icon: FolderKanban,
    title: 'Project Generator',
    desc: 'Get 6 personalized project ideas — Beginner to Advanced — tailored to your profile.',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    icon: Map,
    title: 'Career Roadmap',
    desc: 'A phase-by-phase learning plan with milestones, timelines, and skill checkpoints.',
    color: 'bg-emerald-100 text-emerald-600',
  },
];

const roles = [
  'GenAI Engineer', 'AI Engineer', 'Full Stack Developer',
  'Data Scientist', 'ML Engineer', 'Software Engineer',
  'Data Analyst', 'DevOps Engineer', 'Cloud Engineer',
];

const stats = [
  { value: '6+', label: 'Projects Generated per Analysis' },
  { value: '4', label: 'Career Roadmap Phases' },
  { value: '50+', label: 'Skills Tracked' },
  { value: '11', label: 'Target Roles Supported' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight">ElevateIQ</span>
          </div>
          <div className="flex items-center gap-3">
            <Button asChild variant="ghost" size="sm">
              <Link to="/login">Sign In</Link>
            </Button>
            <Button asChild variant="gradient" size="sm">
              <Link to="/register">Get Started Free</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-b from-indigo-50/50 via-white to-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-200 text-indigo-700 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              <Zap className="w-3.5 h-3.5" />
              Powered by Gemini AI
            </span>

            <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight leading-tight mb-6">
              Build Smarter.{' '}
              <span className="text-gradient">Grow Faster.</span>
            </h1>

            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
              Upload your resume, select your target role — ElevateIQ's AI generates personalized
              projects, skill gap analysis, and career roadmaps to make you job-ready.
            </p>

            <div className="flex items-center justify-center gap-4 flex-wrap">
              <Button asChild variant="gradient" size="xl">
                <Link to="/register">
                  Start for Free
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="xl">
                <Link to="/login">Sign In</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-6 border-y bg-secondary/30">
        <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="text-3xl font-extrabold text-gradient">{s.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold mb-4">Everything you need to land your dream role</h2>
            <p className="text-muted-foreground text-lg">AI-powered tools built for students and career switchers</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl border bg-white hover:shadow-md transition-shadow"
              >
                <div className={`w-10 h-10 ${f.color} rounded-xl flex items-center justify-center mb-4`}>
                  <f.icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Roles */}
      <section className="py-16 px-6 bg-gradient-to-br from-indigo-50 to-purple-50/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-3">Supports 11+ Career Paths</h2>
          <p className="text-muted-foreground mb-8">Pick your target role and let AI do the rest</p>
          <div className="flex flex-wrap justify-center gap-3">
            {roles.map(r => (
              <span
                key={r}
                className="px-4 py-2 bg-white border border-indigo-200 text-indigo-700 rounded-full text-sm font-medium shadow-sm"
              >
                {r}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="py-16 px-6 border-t">
        <div className="max-w-4xl mx-auto grid sm:grid-cols-3 gap-8 text-center">
          {[
            { icon: Shield, title: 'Secure & Private', desc: 'Your resume data is encrypted and never shared.' },
            { icon: Zap, title: 'Instant Analysis', desc: 'Get full AI analysis in under 30 seconds.' },
            { icon: Users, title: 'Built for Students', desc: 'Designed for freshers, students & career switchers.' },
          ].map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center gap-3"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
                <t.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold">{t.title}</h3>
              <p className="text-sm text-muted-foreground">{t.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-2xl mx-auto text-center">
          <CheckCircle2 className="w-12 h-12 mx-auto mb-6 opacity-80" />
          <h2 className="text-3xl font-bold mb-4">Ready to elevate your career?</h2>
          <p className="text-indigo-200 mb-8 text-lg">
            Join thousands of students using ElevateIQ to build job-ready portfolios.
          </p>
          <Button asChild size="xl" className="bg-white text-indigo-600 hover:bg-white/90">
            <Link to="/register">
              Get Started — It's Free
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t text-center text-sm text-muted-foreground">
        <p>© 2025 ElevateIQ. Build Smarter. Grow Faster.</p>
      </footer>
    </div>
  );
}
