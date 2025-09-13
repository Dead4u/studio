'use server';

/**
 * @fileOverview A skill suggestion engine for students not pursuing graduation.
 *
 * - suggestSkills - A function that suggests relevant government skill courses, online certifications, and apprenticeships.
 * - SkillSuggestionInput - The input type for the suggestSkills function.
 * - SkillSuggestionOutput - The return type for the suggestSkills function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SkillSuggestionInputSchema = z.object({
  studentProfile: z
    .string()
    .describe(
      'A description of the student profile, including interests, skills, and any prior experience.'
    ),
});
export type SkillSuggestionInput = z.infer<typeof SkillSuggestionInputSchema>;

const SkillSuggestionOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe(
      'A list of suggested government skill courses, online certifications, and apprenticeships.'
    ),
  links: z
    .object({
      skillIndia: z.string().optional(),
      nsdcCourses: z.string().optional(),
      coursera: z.string().optional(),
    })
    .describe('Useful links to Skill India, NSDC courses, and Coursera.'),
});
export type SkillSuggestionOutput = z.infer<typeof SkillSuggestionOutputSchema>;

export async function suggestSkills(input: SkillSuggestionInput): Promise<SkillSuggestionOutput> {
  return skillSuggestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'skillSuggestionPrompt',
  input: {schema: SkillSuggestionInputSchema},
  output: {schema: SkillSuggestionOutputSchema},
  prompt: `You are an AI career advisor specializing in suggesting skill development opportunities for students who are not pursuing graduation.

  Based on the student's profile, suggest relevant government skill courses, online certifications, and apprenticeships.
  Provide links to Skill India, NSDC courses, and Coursera where applicable.

  Student Profile: {{{studentProfile}}}
  
  Output the suggestions as a list of strings and also output the links to Skill India, NSDC Courses and Coursera.`,
});

const skillSuggestionFlow = ai.defineFlow(
  {
    name: 'skillSuggestionFlow',
    inputSchema: SkillSuggestionInputSchema,
    outputSchema: SkillSuggestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
