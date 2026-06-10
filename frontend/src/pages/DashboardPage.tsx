import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FileText, BrainCircuit, FolderKanban, Map,
  ArrowRight, TrendingUp, Target, Zap, Upload
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useDashboard } from '@/hooks/useApi';
import { useAuth } from '@/store/auth.context';
import { formatDate, getScoreColor, getDifficultyColor } from '@/lib/utils';

export default function DashboardPage() {
  const { user } = useAuth();
  const { data, isLoading } = useDashboard();

  const stats = data?.stats;
  const latestAnalysis = data?.latestAnalysis;
  const roadmap = data?.roadmap;

  const statCards = [
    {
      label: 'Career Score', value: stats?.latestScore ? `${stats.latestScore}%` : '—',
      icon: TrendingUp, color: 'text-indigo-600', bg: 'bg-indigo-50',
      sub: stats?.latestScore ? 'Employability score' : 'Analyze resume to get score',
    },
    {
      label: 'Target Role', value: stats?.targetRole || 'Not set',
      icon: Target, color: 'text-purple-600', bg: 'bg-purple-50',
      sub: 'Current goal',
    },
    {
      label: 'Saved Projects', value: stats?.savedProjectsCount || 0,
      icon: FolderKanban, color: 'text-emerald-600', bg: 'bg-emerald-50',
      sub: 'In your portfolio',
    },
    {
      label: 'Resume', value: stats?.resumeCount ? 'Active' : 'Not uploaded',
      icon: FileText, color: 'text-blue-600', bg: 'bg-blue-50',
      sub: stats?.resumeCount ? 'Ready for analysis' : 'Upload to get started',
    },
  ];

  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 bg-muted rounded w-1/3" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => <div key={i} className="h-28 bg-muted rounded-xl" />)}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold">
          Good {new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 17 ? 'afternoon' : 'evening'},{' '}
          <span className="text-gradient">{user?.name?.split(' ')[0]}</span> 👋
        </h1>
        <p className="text-muted-foreground mt-1 text-sm">
          {latestAnalysis
            ? `You're targeting ${latestAnalysis.targetRole}. Keep building!`
            : 'Upload your resume to start your AI-powered career journey.'}
        </p>
      </motion.div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <motion.div key={card.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`${card.bg} p-2 rounded-lg`}>
                      <Icon className={`w-4 h-4 ${card.color}`} />
                    </div>
                  </div>
                  <p className="text-xl font-bold mb-0.5">{card.value}</p>
                  <p className="text-xs text-muted-foreground">{card.sub}</p>
                  <p className="text-xs font-medium text-foreground/70 mt-1">{card.label}</p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Zap className="w-4 h-4 text-yellow-500" /> Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {[
                { label: 'Upload Resume', href: '/resume', icon: Upload, desc: 'Add your latest resume' },
                { label: 'Run AI Analysis', href: '/analysis', icon: BrainCircuit, desc: 'Analyze skills & gaps' },
                { label: 'Browse Projects', href: '/projects', icon: FolderKanban, desc: 'View recommendations' },
                { label: 'View Roadmap', href: '/roadmap', icon: Map, desc: 'Your career path' },
              ].map((action) => {
                const Icon = action.icon;
                return (
                  <Link key={action.href} to={action.href}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition-colors group">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{action.label}</p>
                      <p className="text-xs text-muted-foreground">{action.desc}</p>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground transition-colors" />
                  </Link>
                );
              })}
            </CardContent>
          </Card>
        </div>

        {/* Latest Analysis */}
        <div className="lg:col-span-2">
          {latestAnalysis ? (
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base flex items-center gap-2">
                    <BrainCircuit className="w-4 h-4 text-primary" /> Latest Analysis
                  </CardTitle>
                  <Link to="/analysis">
                    <Button variant="ghost" size="sm" className="text-xs h-7">View all <ArrowRight className="w-3 h-3" /></Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent className="space-y-5">
                {/* Score */}
                <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-xl">
                  <div className="text-center">
                    <p className={`text-3xl font-bold ${getScoreColor(latestAnalysis.overallScore)}`}>
                      {latestAnalysis.overallScore}
                    </p>
                    <p className="text-xs text-muted-foreground">/ 100</p>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1.5">
                      <p className="text-sm font-medium">Employability Score</p>
                      <Badge variant="info">{latestAnalysis.targetRole}</Badge>
                    </div>
                    <Progress value={latestAnalysis.overallScore} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-1">{formatDate(latestAnalysis.createdAt)}</p>
                  </div>
                </div>

                {/* Top Skills Missing */}
                {latestAnalysis.skillGaps && (latestAnalysis.skillGaps as string[]).length > 0 && (
                  <div>
                    <p className="text-sm font-medium mb-2">Skills to Build</p>
                    <div className="flex flex-wrap gap-1.5">
                      {(latestAnalysis.skillGaps as string[]).slice(0, 6).map((skill) => (
                        <Badge key={skill} variant="warning" className="text-xs">{skill}</Badge>
                      ))}
                    </div>
                  </div>
                )}

                {/* Top Projects */}
                {latestAnalysis.projects && latestAnalysis.projects.length > 0 && (
                  <div>
                    <p className="text-sm font-medium mb-2">Recommended Projects</p>
                    <div className="space-y-2">
                      {latestAnalysis.projects.slice(0, 3).map((p) => (
                        <div key={p.id} className="flex items-center gap-3 p-2.5 border rounded-lg">
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{p.title}</p>
                            <p className="text-xs text-muted-foreground">{p.duration}</p>
                          </div>
                          <Badge className={getDifficultyColor(p.difficulty)} variant="outline">
                            {p.difficulty}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ) : (
            <Card className="h-full flex flex-col items-center justify-center p-12 text-center border-dashed">
              <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mb-4">
                <BrainCircuit className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">No analysis yet</h3>
              <p className="text-muted-foreground text-sm mb-6 max-w-xs">
                Upload your resume and run an AI analysis to get personalized project recommendations.
              </p>
              <Link to="/resume">
                <Button variant="gradient">Get Started <ArrowRight className="w-4 h-4" /></Button>
              </Link>
            </Card>
          )}
        </div>
      </div>

      {/* Roadmap Preview */}
      {roadmap && (
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2">
                <Map className="w-4 h-4 text-emerald-600" /> Career Roadmap — {roadmap.targetRole}
              </CardTitle>
              <Link to="/roadmap">
                <Button variant="ghost" size="sm" className="text-xs h-7">Full roadmap <ArrowRight className="w-3 h-3" /></Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {(roadmap.phases as { phase: number; title: string; duration: string; goals: string[] }[]).slice(0, 4).map((phase, idx) => (
                <div key={phase.phase} className="relative">
                  <div className="p-3 border rounded-xl hover:border-primary/50 transition-colors">
                    <div className="flex items-center gap-2 mb-2">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold
                        ${idx === 0 ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'}`}>
                        {phase.phase}
                      </div>
                      <span className="text-xs text-muted-foreground">{phase.duration}</span>
                    </div>
                    <p className="text-sm font-semibold mb-1">{phase.title}</p>
                    <p className="text-xs text-muted-foreground line-clamp-2">{phase.goals?.[0]}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
