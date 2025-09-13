'use server';

import { suggestCareerPaths, type CareerPathOutput } from '@/ai/flows/ai-powered-career-suggestions';
import { suggestSkills, type SkillSuggestionOutput } from '@/ai/flows/skill-suggestion-engine';
import { generateQna, type QnaOutput } from '@/ai/flows/qna-flow';

type ActionResult<T> = {
  success: true;
  data: T;
} | {
  success: false;
  error: string;
};

export async function getCareerSuggestion(query: string): Promise<ActionResult<CareerPathOutput>> {
  try {
    const result = await suggestCareerPaths({ query });
    return { success: true, data: result };
  } catch (error) {
    console.error('Error in getCareerSuggestion:', error);
    return { success: false, error: 'Failed to get career suggestions. Please try again.' };
  }
}

export async function getSkillSuggestion(studentProfile: string): Promise<ActionResult<SkillSuggestionOutput>> {
  try {
    const result = await suggestSkills({ studentProfile });
    return { success: true, data: result };
  } catch (error) {
    console.error('Error in getSkillSuggestion:', error);
    return { success: false, error: 'Failed to get skill suggestions. Please try again.' };
  }
}

export async function getQna(topic: string): Promise<ActionResult<QnaOutput>> {
  try {
    const result = await generateQna({ topic });
    return { success: true, data: result };
  } catch (error) {
    console.error('Error in getQna:', error);
    return { success: false, error: 'Failed to get Q&A. Please try again.' };
  }
}
