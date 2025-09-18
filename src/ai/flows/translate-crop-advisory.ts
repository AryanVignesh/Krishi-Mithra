// src/ai/flows/translate-crop-advisory.ts
'use server';

/**
 * @fileOverview Translates a crop advisory from English to Malayalam.
 *
 * - translateCropAdvisory - A function that translates the crop advisory.
 * - TranslateCropAdvisoryInput - The input type for the translateCropAdvisory function.
 * - TranslateCropAdvisoryOutput - The return type for the translateCropAdvisory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TranslateCropAdvisoryInputSchema = z.object({
  englishAdvisory: z.string().describe('The crop advisory text in English.'),
});
export type TranslateCropAdvisoryInput = z.infer<typeof TranslateCropAdvisoryInputSchema>;

const TranslateCropAdvisoryOutputSchema = z.object({
  malayalamAdvisory: z.string().describe('The translated crop advisory text in Malayalam.'),
});
export type TranslateCropAdvisoryOutput = z.infer<typeof TranslateCropAdvisoryOutputSchema>;

export async function translateCropAdvisory(input: TranslateCropAdvisoryInput): Promise<TranslateCropAdvisoryOutput> {
  return translateCropAdvisoryFlow(input);
}

const translateCropAdvisoryPrompt = ai.definePrompt({
  name: 'translateCropAdvisoryPrompt',
  input: {schema: TranslateCropAdvisoryInputSchema},
  output: {schema: TranslateCropAdvisoryOutputSchema},
  prompt: `Translate the following English crop advisory to Malayalam:\n\n{{englishAdvisory}}`,
});

const translateCropAdvisoryFlow = ai.defineFlow(
  {
    name: 'translateCropAdvisoryFlow',
    inputSchema: TranslateCropAdvisoryInputSchema,
    outputSchema: TranslateCropAdvisoryOutputSchema,
  },
  async input => {
    const {output} = await translateCropAdvisoryPrompt(input);
    return output!;
  }
);
