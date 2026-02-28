'use server';
/**
 * @fileOverview This file defines a Genkit flow for triggering a manual security check.
 *
 * - triggerManualCheck - A function that initiates the manual check process.
 * - TriggerManualCheckInput - The input type for the triggerManualCheck function.
 * - TriggerManualCheckOutput - The return type for the triggerManualCheck function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TriggerManualCheckInputSchema = z.object({
  confidenceScore: z
    .number()
    .min(0)
    .max(1)
    .describe('The confidence score that was below the required threshold (e.g., < 0.92).'),
  entryPointId: z.string().describe('The identifier of the entry point where the manual check is required.'),
  timestamp: z.string().describe('The ISO 8601 formatted timestamp when the manual check was triggered.'),
  reason: z.string().optional().describe('Optional: A brief reason for the low confidence (e.g., "glasses", "poor lighting").'),
});
export type TriggerManualCheckInput = z.infer<typeof TriggerManualCheckInputSchema>;

const TriggerManualCheckOutputSchema = z.object({
  alertMessage: z.string().describe('A clear and concise alert message for the security desk.'),
  requiresHumanIntervention: z
    .boolean()
    .describe('Always true, indicating that human intervention is required for this event.'),
});
export type TriggerManualCheckOutput = z.infer<typeof TriggerManualCheckOutputSchema>;

export async function triggerManualCheck(
  input: TriggerManualCheckInput
): Promise<TriggerManualCheckOutput> {
  return triggerManualCheckFlow(input);
}

const prompt = ai.definePrompt({
  name: 'triggerManualCheckPrompt',
  input: {schema: TriggerManualCheckInputSchema},
  output: {schema: TriggerManualCheckOutputSchema},
  prompt: `You are an automated security system. Your task is to generate a concise alert message for a human security desk.

The system has failed to verify an employee's identity with sufficient confidence.

Generate an alert message using the following details:
- Entry Point ID: {{{entryPointId}}}
- Timestamp: {{{timestamp}}}
- Confidence Score: {{{confidenceScore}}}
{{#if reason}}- Reason for low confidence: {{{reason}}}{{/if}}

The alert message should clearly state that a manual check is required at the specified entry point and time due to a low confidence score. Do not make up additional details. The 'requiresHumanIntervention' field should always be true.`,
});

const triggerManualCheckFlow = ai.defineFlow(
  {
    name: 'triggerManualCheckFlow',
    inputSchema: TriggerManualCheckInputSchema,
    outputSchema: TriggerManualCheckOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
