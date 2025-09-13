'use server';

/**
 * @fileOverview A Q&A generation agent.
 *
 * - generateQna - A function that generates a question and answer for a given topic.
 * - QnaInput - The input type for the generateQna function.
 * - QnaOutput - The return type for the generateQna function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const QnaInputSchema = z.object({
  topic: z.string().describe('The topic to generate a question and answer for.'),
});
export type QnaInput = z.infer<typeof QnaInputSchema>;

const QnaOutputSchema = z.object({
  question: z.string().describe('The generated question.'),
  answer: z.string().describe('The generated answer.'),
});
export type QnaOutput = z.infer<typeof QnaOutputSchema>;

export async function generateQna(input: QnaInput): Promise<QnaOutput> {
  return generateQnaFlow(input);
}

const prompt = ai.definePrompt({
  name: 'qnaPrompt',
  input: {schema: QnaInputSchema},
  output: {schema: QnaOutputSchema},
  prompt: `You are a helpful assistant that generates a single question and a corresponding answer for a given topic.

Topic: {{{topic}}}

Generate a relevant question and a detailed answer for this topic.
`,
});

const generateQnaFlow = ai.defineFlow(
  {
    name: 'generateQnaFlow',
    inputSchema: QnaInputSchema,
    outputSchema: QnaOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
