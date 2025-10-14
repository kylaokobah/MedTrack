'use server';

/**
 * @fileOverview Analyzes the timeframe between order placement and expected delivery using GenAI to identify potentially delayed orders.
 *
 * - analyzeAlertTimeframe - A function that takes order placement and expected delivery dates and returns an indicator of potential delays.
 * - AlertTimeframeAnalysisInput - The input type for the analyzeAlertTimeframe function.
 * - AlertTimeframeAnalysisOutput - The return type for the analyzeAlertTimeframe function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AlertTimeframeAnalysisInputSchema = z.object({
  orderPlacementDate: z.string().describe('The date the order was placed (YYYY-MM-DD).'),
  expectedDeliveryDate: z.string().describe('The expected delivery date (YYYY-MM-DD).'),
  vendor: z.string().describe('The vendor the order was placed with.'),
  items: z.string().describe('A comma separated list of the items ordered')
});
export type AlertTimeframeAnalysisInput = z.infer<typeof AlertTimeframeAnalysisInputSchema>;

const AlertTimeframeAnalysisOutputSchema = z.object({
  isDelayed: z.boolean().describe('Indicates whether the order is likely delayed based on typical delivery times.'),
  delayExplanation: z.string().describe('Explanation of why the order is considered delayed, if applicable.'),
});
export type AlertTimeframeAnalysisOutput = z.infer<typeof AlertTimeframeAnalysisOutputSchema>;

export async function analyzeAlertTimeframe(input: AlertTimeframeAnalysisInput): Promise<AlertTimeframeAnalysisOutput> {
  return analyzeAlertTimeframeFlow(input);
}

const analyzeAlertTimeframePrompt = ai.definePrompt({
  name: 'analyzeAlertTimeframePrompt',
  input: {schema: AlertTimeframeAnalysisInputSchema},
  output: {schema: AlertTimeframeAnalysisOutputSchema},
  prompt: `You are an expert logistics analyst who determines if an order is delayed.

  Given the order placement date, expected delivery date, vendor, and items, analyze whether the order is likely delayed compared to typical delivery times for that vendor and those items.

  Order Placement Date: {{{orderPlacementDate}}}
  Expected Delivery Date: {{{expectedDeliveryDate}}}
  Vendor: {{{vendor}}}
  Items: {{{items}}}

  Consider factors such as vendor reliability, item availability, and shipping distances.

  Return a boolean indicating if the order is delayed and an explanation.
  `,
});

const analyzeAlertTimeframeFlow = ai.defineFlow(
  {
    name: 'analyzeAlertTimeframeFlow',
    inputSchema: AlertTimeframeAnalysisInputSchema,
    outputSchema: AlertTimeframeAnalysisOutputSchema,
  },
  async input => {
    const {output} = await analyzeAlertTimeframePrompt(input);
    return output!;
  }
);
