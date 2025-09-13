'use server';

/**
 * @fileOverview An AI-powered career suggestion agent.
 *
 * - suggestCareerPaths - A function that suggests career paths based on user input.
 * - CareerPathInput - The input type for the suggestCareerPaths function.
 * - CareerPathOutput - The return type for the suggestCareerPaths function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CareerPathInputSchema = z.object({
  query: z
    .string()
    .describe('The query from the student asking for career path suggestions.'),
});
export type CareerPathInput = z.infer<typeof CareerPathInputSchema>;

const CareerPathOutputSchema = z.object({
  careerPaths: z
    .array(z.string())
    .describe('An array of career paths suggested for the student.'),
  colleges: z
    .array(z.string())
    .describe('An array of college names that are relevant to the suggested career paths.'),
  courses: z
    .array(z.string())
    .describe('An array of course names that are relevant to the suggested career paths.'),
});
export type CareerPathOutput = z.infer<typeof CareerPathOutputSchema>;

export async function suggestCareerPaths(input: CareerPathInput): Promise<CareerPathOutput> {
  return suggestCareerPathsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'careerPathPrompt',
  input: {schema: CareerPathInputSchema},
  output: {schema: CareerPathOutputSchema},
  prompt: `You are an AI career advisor. A student will ask you a question, and you will respond with career path suggestions, colleges to attend, and courses to take.

Student question: {{{query}}}

Respond in JSON format.
`,
});

const suggestCareerPathsFlow = ai.defineFlow(
  {
    name: 'suggestCareerPathsFlow',
    inputSchema: CareerPathInputSchema,
    outputSchema: CareerPathOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
