'use server';

/**
 * @fileOverview Summarizes active alerts into a concise daily digest for admin review.
 *
 * - summarizeAlertsForDigest - A function that summarizes active alerts for a daily digest.
 * - SummarizeAlertsForDigestInput - The input type for the summarizeAlertsForDigest function.
 * - SummarizeAlertsForDigestOutput - The return type for the summarizeAlertsForDigest function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeAlertsForDigestInputSchema = z.object({
  alerts: z.array(
    z.object({
      id: z.string().describe('The unique identifier of the alert.'),
      message: z.string().describe('The alert message.'),
      createdAt: z.string().describe('The timestamp when the alert was created.'),
    })
  ).describe('A list of active alert objects to summarize.'),
});
export type SummarizeAlertsForDigestInput = z.infer<typeof SummarizeAlertsForDigestInputSchema>;

const SummarizeAlertsForDigestOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the active alerts.'),
});
export type SummarizeAlertsForDigestOutput = z.infer<typeof SummarizeAlertsForDigestOutputSchema>;

export async function summarizeAlertsForDigest(input: SummarizeAlertsForDigestInput): Promise<SummarizeAlertsForDigestOutput> {
  return summarizeAlertsForDigestFlow(input);
}

const summarizeAlertsForDigestPrompt = ai.definePrompt({
  name: 'summarizeAlertsForDigestPrompt',
  input: {schema: SummarizeAlertsForDigestInputSchema},
  output: {schema: SummarizeAlertsForDigestOutputSchema},
  prompt: `You are an AI assistant that specializes in summarizing alerts for system administrators.

  Your goal is to provide a concise and easily understandable summary of the active alerts so that the administrator can quickly grasp the key issues without reading every individual alert.

  The current time is {{moment format="MMMM Do YYYY, h:mm:ss a"}}.

  Here are the active alerts:
  {{#each alerts}}
  - ID: {{id}}, Message: {{message}}, CreatedAt: {{createdAt}}
  {{/each}}

  Please provide a summary of these alerts, highlighting any recurring issues or critical problems.`, 
});

const summarizeAlertsForDigestFlow = ai.defineFlow(
  {
    name: 'summarizeAlertsForDigestFlow',
    inputSchema: SummarizeAlertsForDigestInputSchema,
    outputSchema: SummarizeAlertsForDigestOutputSchema,
  },
  async input => {
    const {output} = await summarizeAlertsForDigestPrompt(input);
    return output!;
  }
);
