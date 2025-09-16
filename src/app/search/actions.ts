"use server";

import { z } from "zod";
import { searchDisease } from "@/ai/flows/search-disease-flow";
import type { SearchDiseaseInput } from "@/ai/schemas/search-disease-schemas";

const searchSchema = z.object({
  diseaseName: z.string().min(2, "Disease name must be at least 2 characters long."),
});

type DiseaseInfo = {
  name: string;
  description: string;
  causes: string;
  symptoms: string[];
  precautions: string[];
};

type SearchState = {
  diseaseInfo?: DiseaseInfo | null;
  error?: string | null;
};

export async function handleSearch(prevState: SearchState, formData: FormData): Promise<SearchState> {
  const validatedFields = searchSchema.safeParse({
    diseaseName: formData.get("diseaseName"),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.diseaseName?.[0],
      diseaseInfo: null,
    };
  }

  const diseaseNameInput = validatedFields.data.diseaseName;

  try {
    const diseaseInfo = await searchDisease({ disease: diseaseNameInput } as SearchDiseaseInput);
    
    if (!diseaseInfo.isDisease) {
       return {
        error: `Could not find information for "${diseaseNameInput}". Please check the spelling or try another disease.`,
        diseaseInfo: null,
      };
    }

    return {
      diseaseInfo: {
        name: diseaseInfo.name,
        description: diseaseInfo.description,
        causes: diseaseInfo.causes,
        symptoms: diseaseInfo.symptoms,
        precautions: diseaseInfo.precautions,
      },
      error: null,
    };

  } catch (error) {
    console.error("Error fetching disease information from Genkit flow:", error);
    return {
      error: "An unexpected error occurred while searching. Please try again later.",
      diseaseInfo: null,
    };
  }
}
