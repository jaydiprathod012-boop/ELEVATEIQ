import { GoogleGenerativeAI } from '@google/generative-ai';
import { ParsedResume, SkillAnalysis, GeneratedProjectData, RoadmapPhase } from '../types';

class GeminiService {
  private genAI: GoogleGenerativeAI;
  private flashModel: string = 'gemini-2.0-flash';
  private proModel: string = 'gemini-1.5-pro';

  constructor() {
    this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
  }

  private async generateContent(prompt: string, useProModel = false): Promise<string> {
    const modelName = useProModel ? this.proModel : this.flashModel;
    const model = this.genAI.getGenerativeModel({ model: modelName });
    const result = await model.generateContent(prompt);
    return result.response.text();
  }

  private cleanJSON(text: string): string {
    return text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
  }

  async analyzeSkillGaps(resume: ParsedResume, targetRole: string): Promise<SkillAnalysis> {
    const prompt = `You are an expert career coach and technical recruiter. Analyze this resume for a ${targetRole} position.

Resume Skills: ${resume.skills.join(', ')}
Experience: ${JSON.stringify(resume.experience?.slice(0, 3))}
Projects: ${JSON.stringify(resume.projects?.slice(0, 3))}
Education: ${JSON.stringify(resume.education?.slice(0, 2))}

Return ONLY a JSON object (no markdown, no explanation):
{
  "presentSkills": ["skill1", "skill2"],
  "missingSkills": ["skill1", "skill2"],
  "partialSkills": ["skill1", "skill2"],
  "overallScore": 72,
  "strengthAreas": ["area1", "area2"],
  "improvementAreas": ["area1", "area2"],
  "summary": "Brief 2-sentence assessment"
}

Be specific to ${targetRole} requirements. Score should be 0-100.`;

    const response = await this.generateContent(prompt);
    const clean = this.cleanJSON(response);
    return JSON.parse(clean);
  }

  async generateProjects(
    resume: ParsedResume,
    targetRole: string,
    skillGaps: SkillAnalysis
  ): Promise<GeneratedProjectData[]> {
    const prompt = `You are a senior ${targetRole} mentor. Generate 6 personalized project ideas for a student targeting ${targetRole}.

Their current skills: ${resume.skills.join(', ')}
Missing skills to build: ${skillGaps.missingSkills.slice(0, 5).join(', ')}
Strength areas: ${skillGaps.strengthAreas.join(', ')}

Generate 2 BEGINNER, 2 INTERMEDIATE, 2 ADVANCED projects.

Return ONLY a JSON array (no markdown):
[
  {
    "title": "Project Title",
    "description": "Detailed 3-4 sentence description",
    "techStack": ["tech1", "tech2", "tech3"],
    "difficulty": "BEGINNER",
    "duration": "2-3 weeks",
    "outcomes": ["outcome1", "outcome2", "outcome3"],
    "resources": [
      {"title": "Resource name", "url": "https://...", "type": "video"}
    ],
    "category": "Web Development"
  }
]

Make projects HIGHLY relevant to ${targetRole}. Use real, credible resource URLs.`;

    const response = await this.generateContent(prompt, true);
    const clean = this.cleanJSON(response);
    return JSON.parse(clean);
  }

  async generateRoadmap(targetRole: string, currentSkills: string[]): Promise<{ phases: RoadmapPhase[]; timeline: string }> {
    const prompt = `Create a detailed career roadmap for becoming a ${targetRole}.

Current skills: ${currentSkills.join(', ')}

Return ONLY a JSON object (no markdown):
{
  "timeline": "6-9 months",
  "phases": [
    {
      "phase": 1,
      "title": "Foundation",
      "duration": "4-6 weeks",
      "goals": ["goal1", "goal2"],
      "skills": ["skill1", "skill2"],
      "milestones": ["milestone1", "milestone2"]
    }
  ]
}

Create 4 phases. Be specific and actionable for ${targetRole}.`;

    const response = await this.generateContent(prompt);
    const clean = this.cleanJSON(response);
    return JSON.parse(clean);
  }

  async generateResumeImprovements(resume: ParsedResume, targetRole: string): Promise<string[]> {
    const prompt = `Review this resume for a ${targetRole} position and provide specific improvement suggestions.

Current skills: ${resume.skills.join(', ')}
Raw text preview: ${resume.rawText.substring(0, 1000)}

Return ONLY a JSON array of 8-10 specific, actionable suggestions (no markdown):
["suggestion1", "suggestion2", ...]`;

    const response = await this.generateContent(prompt);
    const clean = this.cleanJSON(response);
    return JSON.parse(clean);
  }
}

export const geminiService = new GeminiService();
