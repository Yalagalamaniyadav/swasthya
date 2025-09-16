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
  // API expects lowercase disease name in URL
  const diseaseNameForApi = diseaseNameInput.toLowerCase();
  const displayDiseaseName = diseaseNameInput.charAt(0).toUpperCase() + diseaseNameInput.slice(1).toLowerCase();


  try {
    const response = await axios.get(`https://disease-info-api.vercel.app/diseases/${diseaseNameForApi}`);
    
    if (response.status !== 200 || !response.data) {
       return {
        error: `Could not find information for "${displayDiseaseName}". Please check the spelling or try another disease.`,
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
        error: `Could not find information for "${displayDiseaseName}". The API only supports a limited set of diseases. Please try: Malaria, Cholera, Typhoid, Diabetes, Influenza, Tuberculosis, Pneumonia, Bronchitis, Asthma, or Hypertension.`,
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
