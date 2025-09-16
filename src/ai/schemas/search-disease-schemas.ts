import {z} from 'zod';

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
