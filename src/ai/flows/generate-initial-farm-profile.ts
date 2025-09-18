'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating an initial farm profile from a farmer's description in Malayalam.
 *
 * It includes:
 * - `generateInitialFarmProfile`: An async function that takes a farm description as input and returns a structured farm profile.
 * - `GenerateInitialFarmProfileInput`: The input type for the `generateInitialFarmProfile` function, which is a description of the farm in Malayalam.
 * - `GenerateInitialFarmProfileOutput`: The output type for the `generateInitialFarmProfile` function, which is a structured representation of the farm profile.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateInitialFarmProfileInputSchema = z.object({
  farmDescriptionMalayalam: z
    .string()
    .describe('A description of the farm in Malayalam.'),
});
export type GenerateInitialFarmProfileInput = z.infer<
  typeof GenerateInitialFarmProfileInputSchema
>;

const GenerateInitialFarmProfileOutputSchema = z.object({
  location: z.string().describe('The approximate location of the farm.'),
  landSize: z.string().describe('The size of the land in acres or hectares.'),
  crop: z.string().describe('The primary crop being cultivated on the farm.'),
  soilType: z.string().describe('The type of soil present on the farm.'),
  irrigationMethod: z.string().describe('The method of irrigation used on the farm.'),
});
export type GenerateInitialFarmProfileOutput = z.infer<
  typeof GenerateInitialFarmProfileOutputSchema
>;

export async function generateInitialFarmProfile(
  input: GenerateInitialFarmProfileInput
): Promise<GenerateInitialFarmProfileOutput> {
  return generateInitialFarmProfileFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateInitialFarmProfilePrompt',
  input: {schema: GenerateInitialFarmProfileInputSchema},
  output: {schema: GenerateInitialFarmProfileOutputSchema},
  prompt: `You are an AI assistant specialized in creating initial farm profiles based on descriptions provided by farmers in Malayalam.

  Please extract the following information from the description:
  - location: The approximate location of the farm.
  - landSize: The size of the land in acres or hectares.
  - crop: The primary crop being cultivated on the farm.
  - soilType: The type of soil present on the farm.
  - irrigationMethod: The method of irrigation used on the farm.

  Farm Description (Malayalam): {{{farmDescriptionMalayalam}}}

  Provide the output in English.
  `,
});

const generateInitialFarmProfileFlow = ai.defineFlow(
  {
    name: 'generateInitialFarmProfileFlow',
    inputSchema: GenerateInitialFarmProfileInputSchema,
    outputSchema: GenerateInitialFarmProfileOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
