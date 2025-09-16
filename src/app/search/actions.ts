"use server";

import { z } from "zod";
import axios from "axios";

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
  // Capitalize the first letter of the disease name
  const diseaseName = diseaseNameInput.charAt(0).toUpperCase() + diseaseNameInput.slice(1).toLowerCase();


  try {
    const response = await axios.get(`https://disease-info-api.vercel.app/diseases/${diseaseName}`);
    
    if (response.status !== 200 || !response.data) {
       return {
        error: `Could not find information for "${diseaseName}". Please check the spelling or try another disease.`,
        diseaseInfo: null,
      };
    }
    
    const diseaseData: DiseaseInfo = response.data;

    return {
      diseaseInfo: diseaseData,
      error: null,
    };

  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
       return {
        error: `Could not find information for "${diseaseName}". Please check the spelling or try another disease.`,
        diseaseInfo: null,
      };
    }
    console.error("Error fetching disease information:", error);
    return {
      error: "An unexpected error occurred. Please try again later.",
      diseaseInfo: null,
    };
  }
}
