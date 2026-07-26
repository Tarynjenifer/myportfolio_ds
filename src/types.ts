export interface Project {
  id: string;
  title: string;
  subtitle: string;
  oneLiner: string;
  techStack: string[];
  image: string;
  category: string;
  problem: string;
  solution: string;
  technologies: { name: string; role: string }[];
  keyFeatures: string[];
  impact: string[];
  githubUrl: string;
  demoUrl: string;
  architectureNotes?: string;
}

export interface JourneyStep {
  id: number;
  title: string;
  subtitle: string;
  iconName: string;
  description: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  badge: string;
  tools: string[];
  keyOutcome: string;
  highlights: string[];
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: { name: string; icon?: string; tag?: string }[];
}

export interface ProblemStep {
  step: number;
  title: string;
  action: string;
  details: string;
  iconName: string;
}
