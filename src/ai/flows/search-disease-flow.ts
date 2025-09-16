'use server';
/**
 * @fileOverview A Genkit flow for searching disease information.
 *
 * - searchDisease - A function that returns information about a given disease.
 */

import {ai} from '@/ai/genkit';
import { SearchDiseaseInputSchema, SearchDiseaseOutputSchema, type SearchDiseaseInput, type SearchDiseaseOutput } from '@/ai/schemas/search-disease-schemas';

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

const searchDiseaseFlow = ai.defineFlow(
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
