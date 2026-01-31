import { ApplicationFormData, PriorityTag } from '@/types';

/**
 * AI Lead Scoring Engine (Simulation)
 * 
 * This module simulates AI-based lead prioritization used by internal teams at Iron Lady.
 * It analyzes applicant data to predict the likelihood of successful enrollment and 
 * program fit, assigning a lead score (0-100) and a priority tag.
 */

export interface LeadScoreResult {
  score: number;
  priority: PriorityTag;
}

export const calculateLeadScore = (data: ApplicationFormData): LeadScoreResult => {
  let score = 50; // Starting baseline

  // Logic for Experience Level
  switch (data.experienceLevel) {
    case 'Senior':
      score += 20;
      break;
    case 'Mid Career':
      score += 15;
      break;
    case 'Early Career':
      score += 5;
      break;
    case 'Student':
      score -= 5;
      break;
  }

  // Logic for Program Interest & Experience combo
  if (data.programInterest === 'Leadership' && (data.experienceLevel === 'Senior' || data.experienceLevel === 'Mid Career')) {
    score += 15;
  }

  if (data.programInterest === 'Entrepreneurship' && data.primaryGoal.toLowerCase().length > 30) {
    // Longer goal texts often indicate higher commitment
    score += 15;
  }

  // Goal Text analysis (heuristic)
  const keywords = ['launch', 'growth', 'impact', 'lead', 'career', 'scale', 'founder'];
  const goalLower = data.primaryGoal.toLowerCase();
  
  keywords.forEach(word => {
    if (goalLower.includes(word)) {
      score += 3;
    }
  });

  // Cap score between 0 and 100
  score = Math.min(100, Math.max(0, score));

  // Determine Priority Tag
  let priority: PriorityTag = 'Low';
  if (score >= 80) {
    priority = 'High Potential';
  } else if (score >= 50) {
    priority = 'Medium';
  }

  return { score, priority };
};
