import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrainCircuit, Loader2, ChevronDown, CheckCircle2, XCircle, AlertCircle, Lightbulb } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useResumes, useAnalyses, useAnalyzeResume } from '@/hooks/useApi';
import { TARGET_ROLES } from '@/types';
import { formatDate, getScoreColor, getScoreBg } from '@/lib/utils';
import { Analysis } from '@/types';

export default function AnalysisPage() {
  const { data: resumeData } = useResumes();
  const { data: analysisData, isLoading: loadingAnalyses } = useAnalyses();
  const analyzeMutation = useAnalyzeResume();

  const [selectedRole, setSelectedRole] = useState('');
  const [selectedAnalysis, setSelectedAnalysis] = useState<Analysis | null>(null);

  const activeResume = resumeData?.resumes?.find(r => r.isActive);
  const analyses = analysisData?.analyses || [];

  const handleAnalyze = async () => {
    if (!activeResume || !selectedRole) return;
    try {
      const result = await analyzeMutation.mutateAsync({
        resumeId: activeResume.id,
        targetRole: selectedRole,
      });
      setSelectedAnalysis(result.analysis);
    } catch {
      // error shown via mutation state
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">AI Career Analysis</h1>
        <p className="text-muted-foreground text-sm mt-1">Get a personalized skill gap analysis and project recommendations</p>
      </div>

      {/* Analyze Form */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <BrainCircuit className="w-4 h-4 text-primary" /> Start New Analysis
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {!activeResume ? (
            <div className="flex items-center gap-3 p-4 bg-yellow-50 border border-yellow-200 rounded-xl text-sm text-yellow-800">
              <AlertCircle className="w-5 h-5 shrink-0" />
              Please upload a resume first before running analysis.
            </div>
          ) : (
            <div className="flex items-center gap-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-sm text-emerald-800">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              Resume ready: <span className="font-medium">{activeResume.fileName}</span>
            </div>
          )}

          <div>
            <p className="text-sm font-medium mb-2">Select Target Role</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
              {TARGET_ROLES.map((role) => (
                <button
                  key={role}
                  onClick={() => setSelectedRole(role)}
                  className={`text-left px-3 py-2.5 rounded-lg border text-sm font-medium transition-all
                    ${selectedRole === role
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-border hover:border-primary/50 hover:bg-muted/50 text-foreground'}`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>

          <Button
            onClick={handleAnalyze}
            disabled={!activeResume || !selectedRole || analyzeMutation.isPending}
            variant="gradient"
            size="lg"
            className="w-full sm:w-auto"
          >
            {analyzeMutation.isPending ? (
              <><Loader2 className="w-4 h-4 animate-spin" /> Analyzing with AI... (30-60s)</>
            ) : (
              <><BrainCircuit className="w-4 h-4" /> Run AI Analysis</>
            )}
          </Button>

          {analyzeMutation.isPending && (
            <div className="p-4 bg-muted/50 rounded-xl text-sm text-muted-foreground space-y-1">
              <p>🔍 Analyzing your skills and experience...</p>
              <p>📊 Identifying skill gaps for {selectedRole}...</p>
              <p>💡 Generating personalized project ideas...</p>
              <p>🗺️ Building your career roadmap...</p>
            </div>
          )}

          {analyzeMutation.isError && (
            <div className="flex items-center gap-2 text-destructive text-sm p-3 bg-destructive/10 rounded-lg">
              <XCircle className="w-4 h-4 shrink-0" />
              AI analysis failed. Please check your API key and try again.
            </div>
          )}
        </CardContent>
      </Card>

      {/* Selected / Latest Analysis Result */}
      <AnimatePresence>
        {selectedAnalysis && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <AnalysisResult analysis={selectedAnalysis} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Analysis History */}
      {!loadingAnalyses && analyses.length > 0 && !selectedAnalysis && (
        <div>
          <h2 className="text-lg font-semibold mb-4">Analysis History</h2>
          <div className="space-y-3">
            {analyses.map((analysis) => (
              <Card key={analysis.id}
                className="cursor-pointer hover:border-primary/40 transition-colors"
                onClick={() => setSelectedAnalysis(analysis)}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <div className="text-center min-w-[52px]">
                      <p className={`text-2xl font-bold ${getScoreColor(analysis.overallScore)}`}>
                        {analysis.overallScore}
                      </p>
                      <p className="text-xs text-muted-foreground">score</p>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-sm font-semibold">{analysis.targetRole}</p>
                        <Badge variant="info" className="text-xs">{analysis.resume?.fileName}</Badge>
                      </div>
                      <Progress value={analysis.overallScore} className={`h-1.5 [&>div]:${getScoreBg(analysis.overallScore)}`} />
                      <p className="text-xs text-muted-foreground mt-1">{formatDate(analysis.createdAt)}</p>
                    </div>
                    <ChevronDown className="w-4 h-4 text-muted-foreground rotate-[-90deg]" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function AnalysisResult({ analysis }: { analysis: Analysis }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Analysis Results — {analysis.targetRole}</h2>
        <Badge variant="info">{formatDate(analysis.createdAt || new Date().toISOString())}</Badge>
      </div>

      {/* Score Card */}
      <Card className="border-primary/30 bg-gradient-to-br from-indigo-50/50 to-purple-50/50">
        <CardContent className="p-6">
          <div className="flex items-center gap-6">
            <div className="text-center">
              <p className={`text-5xl font-bold ${getScoreColor(analysis.overallScore)}`}>
                {analysis.overallScore}
              </p>
              <p className="text-sm text-muted-foreground font-medium">Employability Score</p>
            </div>
            <div className="flex-1">
              <Progress value={analysis.overallScore} className="h-3 mb-2" />
              <p className="text-xs text-muted-foreground">
                {analysis.overallScore >= 75 ? 'Great match! Build a few more projects to shine.' :
                  analysis.overallScore >= 50 ? 'Good foundation. Focus on bridging key skill gaps.' :
                    'Early stage. Follow the roadmap to level up quickly.'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Current Skills */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Present Skills ({(analysis.skills as string[]).length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-1.5">
              {(analysis.skills as string[]).map((skill) => (
                <Badge key={skill} variant="success" className="text-xs">{skill}</Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Missing Skills */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <XCircle className="w-4 h-4 text-red-500" /> Skills to Build ({(analysis.skillGaps as string[]).length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-1.5">
              {(analysis.skillGaps as string[]).map((skill) => (
                <Badge key={skill} variant="warning" className="text-xs">{skill}</Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Suggestions */}
      {analysis.suggestions && (analysis.suggestions as string[]).length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-yellow-500" /> Resume Improvement Tips
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {(analysis.suggestions as string[]).map((tip, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <span className="w-5 h-5 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center shrink-0 mt-0.5 font-semibold">
                    {i + 1}
                  </span>
                  {tip}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Projects */}
      {analysis.projects && analysis.projects.length > 0 && (
        <div>
          <h3 className="text-base font-semibold mb-3">Generated Projects ({analysis.projects.length})</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {analysis.projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project }: { project: Analysis['projects'] extends (infer T)[] | undefined ? NonNullable<T> : never }) {
  const { useSaveProject } = require('@/hooks/useApi');
  const saveMutation = useSaveProject();
  const [saved, setSaved] = useState(false);

  const difficultyColors: Record<string, string> = {
    BEGINNER: 'bg-emerald-100 text-emerald-700',
    INTERMEDIATE: 'bg-blue-100 text-blue-700',
    ADVANCED: 'bg-purple-100 text-purple-700',
  };

  const handleSave = async () => {
    try {
      await saveMutation.mutateAsync(project.id);
      setSaved(true);
    } catch {
      // already saved
      setSaved(true);
    }
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <h4 className="text-sm font-semibold leading-snug">{project.title}</h4>
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium shrink-0 ${difficultyColors[project.difficulty]}`}>
            {project.difficulty}
          </span>
        </div>
        <p className="text-xs text-muted-foreground line-clamp-3">{project.description}</p>
        <div className="flex flex-wrap gap-1">
          {(project.techStack as string[]).slice(0, 4).map((tech) => (
            <span key={tech} className="text-xs bg-muted px-1.5 py-0.5 rounded font-mono">{tech}</span>
          ))}
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">⏱ {project.duration}</span>
          <Button
            size="sm"
            variant={saved ? 'secondary' : 'outline'}
            className="h-7 text-xs"
            onClick={handleSave}
            disabled={saved || saveMutation.isPending}
          >
            {saved ? '✓ Saved' : 'Save Project'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
