export type ToolCategory = 'all' | 'coding-agent' | 'ide' | 'reasoning-llm' | 'research' | 'cli';

export interface AITool {
  id: string;
  name: string;
  category: 'coding-agent' | 'ide' | 'reasoning-llm' | 'research' | 'cli';
  creator: string;
  tagline: string;
  description: string;
  iconName: string;
  accentColor: string;
  badge: string;
  strengths: string[];
  bestUseCases: string[];
  promptTip: string;
  samplePrompt: string;
  features: string[];
  integrationType: string;
  websiteUrl: string;
}

export interface PromptFramework {
  id: string;
  name: string;
  category: string;
  difficulty: 'Principiante' | 'Intermedio' | 'Avanzado';
  description: string;
  structure: string;
  exampleTemplate: string;
  recommendedTools: string[];
  bestFor: string;
}

export interface DeploymentStep {
  id: string;
  title: string;
  category: 'cuenta' | 'compilacion' | 'ficha' | 'politicas' | 'testing' | 'lanzamiento';
  description: string;
  details: string[];
  requirements: string[];
  toolsHelpful: string[];
  status?: 'pending' | 'in_progress' | 'completed';
}

export interface ProjectShowcase {
  id: string;
  title: string;
  category: string;
  description: string;
  toolsUsed: string[];
  outcome: string;
  metrics: string[];
}
