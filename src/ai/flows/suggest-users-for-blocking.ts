'use server';

/**
 * @fileOverview This file defines a Genkit flow to suggest users for blocking based on their past reports,
 * post history, and overall activity level.
 *
 * - suggestUsersForBlocking - An async function that takes admin preferences and user data and suggests users for blocking.
 * - SuggestUsersForBlockingInput - The input type for the suggestUsersForBlocking function.
 * - SuggestUsersForBlockingOutput - The output type for the suggestUsersForBlocking function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestUsersForBlockingInputSchema = z.object({
  pastReports: z.string().describe('A summary of past reports about the users.'),
  postHistory: z.string().describe('A summary of the users post history.'),
  overallActivityLevel: z.string().describe('A summary of the overall activity level of the users.'),
  adminPreferences: z.string().describe('Any admin preferences for blocking users.'),
});
export type SuggestUsersForBlockingInput = z.infer<typeof SuggestUsersForBlockingInputSchema>;

const SuggestedUserSchema = z.object({
  userId: z.string().describe('The ID of the user suggested for blocking.'),
  reason: z.string().describe('The reason for suggesting the user for blocking.'),
});

const SuggestUsersForBlockingOutputSchema = z.array(SuggestedUserSchema).describe('An array of users suggested for blocking.');
export type SuggestUsersForBlockingOutput = z.infer<typeof SuggestUsersForBlockingOutputSchema>;

export async function suggestUsersForBlocking(input: SuggestUsersForBlockingInput): Promise<SuggestUsersForBlockingOutput> {
  return suggestUsersForBlockingFlow(input);
}

const suggestUsersForBlockingPrompt = ai.definePrompt({
  name: 'suggestUsersForBlockingPrompt',
  input: {schema: SuggestUsersForBlockingInputSchema},
  output: {schema: SuggestUsersForBlockingOutputSchema},
  prompt: `You are an AI assistant helping an admin to identify potentially problematic accounts.

  Based on the following information, suggest a list of users to block and the reasons for blocking them.

  Past Reports: {{{pastReports}}}
  Post History: {{{postHistory}}}
  Overall Activity Level: {{{overallActivityLevel}}}
  Admin Preferences: {{{adminPreferences}}}

  Format your response as a JSON array of objects, each containing the userId and reason for blocking.
  Example:
  [
    {
      "userId": "user123",
      "reason": "Multiple reports of harassment and policy violations."
    },
    {
      "userId": "user456",
      "reason": "Spamming and posting inappropriate content."
    }
  ]
  `,
});

const suggestUsersForBlockingFlow = ai.defineFlow(
  {
    name: 'suggestUsersForBlockingFlow',
    inputSchema: SuggestUsersForBlockingInputSchema,
    outputSchema: SuggestUsersForBlockingOutputSchema,
  },
  async input => {
    const {output} = await suggestUsersForBlockingPrompt(input);
    return output!;
  }
);
