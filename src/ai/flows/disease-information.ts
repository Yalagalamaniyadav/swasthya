'use server';
/**
 * @fileOverview Fetches comprehensive disease information including symptoms, causes, and precautions.
 *
 * - getDiseaseInformation - A function that retrieves and structures disease information.
 * - DiseaseInformationInput - The input type for the getDiseaseInformation function.
 * - DiseaseInformationOutput - The return type for the getDiseaseInformation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DiseaseInformationInputSchema = z.object({
  diseaseName: z.string().describe('The name of the disease to search for.'),
});
export type DiseaseInformationInput = z.infer<typeof DiseaseInformationInputSchema>;

const DiseaseInformationOutputSchema = z.object({
  diseaseInfo: z.string().describe('Comprehensive information about the disease, including symptoms, causes, and precautions.'),
});
export type DiseaseInformationOutput = z.infer<typeof DiseaseInformationOutputSchema>;

export async function getDiseaseInformation(input: DiseaseInformationInput): Promise<DiseaseInformationOutput> {
  return diseaseInformationFlow(input);
}

const diseaseInformationPrompt = ai.definePrompt({
  name: 'diseaseInformationPrompt',
  input: {schema: DiseaseInformationInputSchema},
  output: {schema: DiseaseInformationOutputSchema},
  prompt: `You are a medical expert providing information about diseases. Provide comprehensive information about the following disease, including symptoms, causes, and precautions. Format the information for easy understanding.\n\nDisease: {{{diseaseName}}}`,
});

const diseaseInformationFlow = ai.defineFlow(
  {
    name: 'diseaseInformationFlow',
    inputSchema: DiseaseInformationInputSchema,
    outputSchema: DiseaseInformationOutputSchema,
  },
  async input => {
    const {output} = await diseaseInformationPrompt(input);
    return output!;
  }
);
