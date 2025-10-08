'use server';
/**
 * @fileOverview Flow for generating personalized thank-you notes or videos using generative AI.
 *
 * - generatePersonalizedThankYou - A function that generates personalized thank-you messages.
 * - PersonalizedThankYouInput - The input type for the generatePersonalizedThankYou function.
 * - PersonalizedThankYouOutput - The return type for the generatePersonalizedThankYou function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedThankYouInputSchema = z.object({
  donorName: z.string().describe('The name of the donor.'),
  donationAmount: z.number().describe('The amount donated by the donor.'),
  campaignName: z.string().describe('The name of the campaign the donor contributed to.'),
  recipientName: z.string().describe('The name of the recipient.'),
  additionalContext: z
    .string()
    .optional()
    .describe('Any additional context about the donor or donation.'),
});
export type PersonalizedThankYouInput = z.infer<typeof PersonalizedThankYouInputSchema>;

const PersonalizedThankYouOutputSchema = z.object({
  thankYouMessage: z.string().describe('The personalized thank-you message.'),
});
export type PersonalizedThankYouOutput = z.infer<typeof PersonalizedThankYouOutputSchema>;

export async function generatePersonalizedThankYou(
  input: PersonalizedThankYouInput
): Promise<PersonalizedThankYouOutput> {
  return personalizedThankYouFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedThankYouPrompt',
  input: {schema: PersonalizedThankYouInputSchema},
  output: {schema: PersonalizedThankYouOutputSchema},
  prompt: `You are a helpful assistant helping a recipient write a personalized thank-you note to a donor.

  The donor's name is: {{{donorName}}}
  They donated {{{donationAmount}}} to the campaign "{{{campaignName}}}".
  The recipient's name is {{{recipientName}}}.

  Additional context: {{{additionalContext}}}

  Write a personalized thank-you note that expresses gratitude for the donation and mentions the donor's name and the campaign they supported.  The tone should be warm and appreciative.
`,
});

const personalizedThankYouFlow = ai.defineFlow(
  {
    name: 'personalizedThankYouFlow',
    inputSchema: PersonalizedThankYouInputSchema,
    outputSchema: PersonalizedThankYouOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
