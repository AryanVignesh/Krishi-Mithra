'use server';

/**
 * @fileOverview Summarizes recent activity logs for a farmer.
 *
 * - summarizeActivityLogs - A function that summarizes the activity logs.
 * - SummarizeActivityLogsInput - The input type for the summarizeActivityLogs function.
 * - SummarizeActivityLogsOutput - The return type for the summarizeActivityLogs function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeActivityLogsInputSchema = z.object({
  activityLogs: z
    .string()
    .describe('The activity logs of the farmer, in plain text.'),
});

export type SummarizeActivityLogsInput = z.infer<typeof SummarizeActivityLogsInputSchema>;

const SummarizeActivityLogsOutputSchema = z.object({
  summary: z.string().describe('A summary of the recent activity logs.'),
});

export type SummarizeActivityLogsOutput = z.infer<typeof SummarizeActivityLogsOutputSchema>;

export async function summarizeActivityLogs(input: SummarizeActivityLogsInput): Promise<SummarizeActivityLogsOutput> {
  return summarizeActivityLogsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeActivityLogsPrompt',
  input: {schema: SummarizeActivityLogsInputSchema},
  output: {schema: SummarizeActivityLogsOutputSchema},
  prompt: `You are an AI assistant that summarizes farming activity logs for farmers.

  Summarize the following activity logs to help the farmer understand their recent activities and trends.

  Activity Logs:
  {{activityLogs}}
  `,
});

const summarizeActivityLogsFlow = ai.defineFlow(
  {
    name: 'summarizeActivityLogsFlow',
    inputSchema: SummarizeActivityLogsInputSchema,
    outputSchema: SummarizeActivityLogsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
