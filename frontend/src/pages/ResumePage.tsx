import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, CheckCircle2, Loader2, Trash2, AlertCircle, Code2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useResumes, useUploadResume } from '@/hooks/useApi';
import { formatDate } from '@/lib/utils';
import api from '@/lib/api';

export default function ResumePage() {
  const { data, isLoading } = useResumes();
  const uploadMutation = useUploadResume();
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const onDrop = useCallback(async (files: File[]) => {
    if (!files[0]) return;
    try {
      setUploadSuccess(false);
      await uploadMutation.mutateAsync(files[0]);
      setUploadSuccess(true);
      setTimeout(() => setUploadSuccess(false), 3000);
    } catch {
      // error handled via mutation state
    }
  }, [uploadMutation]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024,
  });

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this resume?')) return;
    try {
      await api.delete(`/resumes/${id}`);
      window.location.reload();
    } catch {
      alert('Failed to delete resume');
    }
  };

  const resumes = data?.resumes || [];
  const activeResume = resumes.find(r => r.isActive);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Resume Manager</h1>
        <p className="text-muted-foreground text-sm mt-1">Upload your resume to unlock AI-powered career analysis</p>
      </div>

      {/* Upload Zone */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Upload className="w-4 h-4 text-primary" /> Upload Resume
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all
              ${isDragActive ? 'border-primary bg-primary/5 scale-[1.01]' : 'border-border hover:border-primary/50 hover:bg-muted/50'}
              ${uploadMutation.isPending ? 'pointer-events-none opacity-70' : ''}`}
          >
            <input {...getInputProps()} />

            <AnimatePresence mode="wait">
              {uploadMutation.isPending ? (
                <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="flex flex-col items-center gap-3">
                  <Loader2 className="w-10 h-10 text-primary animate-spin" />
                  <p className="font-medium text-sm">Parsing your resume with AI...</p>
                  <p className="text-xs text-muted-foreground">This may take a few seconds</p>
                </motion.div>
              ) : uploadSuccess ? (
                <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                  className="flex flex-col items-center gap-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                  <p className="font-medium text-sm text-emerald-700">Resume uploaded successfully!</p>
                  <p className="text-xs text-muted-foreground">Ready for AI analysis</p>
                </motion.div>
              ) : (
                <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="flex flex-col items-center gap-3">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors
                    ${isDragActive ? 'gradient-primary' : 'bg-muted'}`}>
                    <Upload className={`w-6 h-6 ${isDragActive ? 'text-white' : 'text-muted-foreground'}`} />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">
                      {isDragActive ? 'Drop your resume here' : 'Drag & drop your resume'}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">or click to browse files</p>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Badge variant="outline">PDF</Badge>
                    <Badge variant="outline">DOCX</Badge>
                    <span>· Max 10MB</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {uploadMutation.isError && (
            <div className="mt-3 flex items-center gap-2 text-destructive text-sm p-3 bg-destructive/10 rounded-lg">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {(uploadMutation.error as { response?: { data?: { error?: string } } })?.response?.data?.error || 'Upload failed. Please try again.'}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Resume List */}
      {isLoading ? (
        <div className="space-y-3">
          {[...Array(2)].map((_, i) => <div key={i} className="h-20 bg-muted rounded-xl animate-pulse" />)}
        </div>
      ) : resumes.length > 0 ? (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <FileText className="w-4 h-4 text-primary" /> Your Resumes
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {resumes.map((resume) => {
              const skills = resume.parsedData?.skills || [];
              return (
                <div key={resume.id}
                  className={`flex items-center gap-4 p-4 border rounded-xl transition-colors
                    ${resume.isActive ? 'border-primary/40 bg-primary/5' : 'hover:bg-muted/50'}`}>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0
                    ${resume.isActive ? 'gradient-primary' : 'bg-muted'}`}>
                    <FileText className={`w-5 h-5 ${resume.isActive ? 'text-white' : 'text-muted-foreground'}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className="text-sm font-semibold truncate">{resume.fileName}</p>
                      {resume.isActive && <Badge variant="success" className="text-xs">Active</Badge>}
                    </div>
                    <p className="text-xs text-muted-foreground">Uploaded {formatDate(resume.uploadedAt)}</p>
                    {skills.length > 0 && (
                      <div className="flex items-center gap-1 mt-1.5 flex-wrap">
                        <Code2 className="w-3 h-3 text-muted-foreground" />
                        {skills.slice(0, 5).map((skill) => (
                          <span key={skill} className="text-xs bg-muted px-1.5 py-0.5 rounded">{skill}</span>
                        ))}
                        {skills.length > 5 && <span className="text-xs text-muted-foreground">+{skills.length - 5} more</span>}
                      </div>
                    )}
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => handleDelete(resume.id)}
                    className="text-muted-foreground hover:text-destructive shrink-0">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              );
            })}
          </CardContent>
        </Card>
      ) : (
        <div className="text-center py-12 text-muted-foreground">
          <FileText className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="text-sm">No resumes uploaded yet</p>
        </div>
      )}

      {/* Tips */}
      {activeResume && (
        <Card className="border-emerald-200 bg-emerald-50/50">
          <CardContent className="p-5">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-emerald-800 mb-1">Resume is ready for analysis!</p>
                <p className="text-xs text-emerald-700">
                  Head to <strong>AI Analysis</strong> to get your skill gap analysis, project recommendations, and career roadmap.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
