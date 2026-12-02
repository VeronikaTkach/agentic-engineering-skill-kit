export interface ISkillMetadata {
  id: string;
  name: string;
  description: string;
  tags: string[];
}

export interface ISkillDetail extends ISkillMetadata {
  content: string;
  files: string[];
}

export interface ISkillRecommendation {
  id: string;
  name: string;
  score: number;
  reason: string;
}
