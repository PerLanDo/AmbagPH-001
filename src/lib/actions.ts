'use server';

import { z } from 'zod';
import {
  generatePersonalizedThankYou,
  type PersonalizedThankYouInput,
} from '@/ai/flows/personalized-thank-you-notes';

const FormSchema = z.object({
  donorName: z.string(),
  donationAmount: z.coerce.number(),
  campaignName: z.string(),
  recipientName: z.string(),
  additionalContext: z.string().optional(),
});

export type State = {
  errors?: {
    donorName?: string[];
    donationAmount?: string[];
    campaignName?: string[];
    recipientName?: string[];
    additionalContext?: string[];
  };
  message?: string | null;
  thankYouMessage?: string | null;
};

export async function handleGenerateThankYou(
  prevState: State,
  formData: FormData
): Promise<State> {
  const validatedFields = FormSchema.safeParse({
    donorName: formData.get('donorName'),
    donationAmount: formData.get('donationAmount'),
    campaignName: formData.get('campaignName'),
    recipientName: formData.get('recipientName'),
    additionalContext: formData.get('additionalContext'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Missing Fields. Failed to Generate Thank You Note.',
    };
  }

  const { donorName, donationAmount, campaignName, recipientName, additionalContext } =
    validatedFields.data;

  try {
    const input: PersonalizedThankYouInput = {
      donorName,
      donationAmount,
      campaignName,
      recipientName,
      additionalContext,
    };
    const result = await generatePersonalizedThankYou(input);
    return {
      message: 'Successfully generated thank you note.',
      thankYouMessage: result.thankYouMessage,
    };
  } catch (e) {
    console.error(e);
    return { message: 'Failed to generate thank you note. Please try again.' };
  }
}
