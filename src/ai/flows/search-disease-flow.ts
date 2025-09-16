'use server';
/**
 * @fileOverview A Genkit flow for searching disease information.
 *
 * - searchDisease - A function that returns information about a given disease.
 * - SearchDiseaseInput - The input type for the searchDisease function.
 * - SearchDiseaseOutput - The return type for the searchDisease function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const SearchDiseaseInputSchema = z.object({
  disease: z.string().describe('The name of the disease to search for.'),
});
export type SearchDiseaseInput = z.infer<typeof SearchDiseaseInputSchema>;

export const SearchDiseaseOutputSchema = z.object({
  isDisease: z.boolean().describe("Whether the input is a recognized disease or not."),
  name: z.string().describe('The common name of the disease.'),
  description: z.string().describe('A brief description of the disease.'),
  causes: z.string().describe('The common causes of the disease.'),
  symptoms: z.array(z.string()).describe('A list of common symptoms.'),
  precautions: z.array(z.string()).describe('A list of common precautions or preventive measures.'),
});
export type SearchDiseaseOutput = z.infer<typeof SearchDiseaseOutputSchema>;

const searchPrompt = ai.definePrompt({
  name: 'searchDiseasePrompt',
  input: {schema: SearchDiseaseInputSchema},
  output: {schema: SearchDiseaseOutputSchema},
  prompt: `You are a medical information assistant. The user will provide you with the name of a disease.
  
  Your task is to provide structured information about that disease.
  
  If the input doesn't seem to be a valid disease, set isDisease to false and do not fill out the other fields.
  
  Disease to search for: {{{disease}}}
  `,
});

export const searchDiseaseFlow = ai.defineFlow(
  {
    name: 'searchDiseaseFlow',
    inputSchema: SearchDiseaseInputSchema,
    outputSchema: SearchDiseaseOutputSchema,
  },
  async (input) => {
    const {output} = await searchPrompt(input);
    return output!;
  }
);

export async function searchDisease(input: SearchDiseaseInput): Promise<SearchDiseaseOutput> {
  return searchDiseaseFlow(input);
}
