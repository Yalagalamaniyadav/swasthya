"use server";

import { getDiseaseInformation } from "@/ai/flows/disease-information";
import { z } from "zod";

const searchSchema = z.object({
  diseaseName: z.string().min(2, "Disease name must be at least 2 characters long."),
});

type SearchState = {
  diseaseInfo?: string;
  error?: string | null;
};

export async function handleSearch(prevState: SearchState, formData: FormData): Promise<SearchState> {
  const validatedFields = searchSchema.safeParse({
    diseaseName: formData.get("diseaseName"),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.diseaseName?.[0],
      diseaseInfo: "",
    };
  }

  try {
    const result = await getDiseaseInformation({
      diseaseName: validatedFields.data.diseaseName,
    });

    if (!result || !result.diseaseInfo) {
      return {
        error: "Could not retrieve information for this disease. Please try another search.",
        diseaseInfo: "",
      };
    }
    
    return {
      diseaseInfo: result.diseaseInfo,
      error: null,
    };
  } catch (error) {
    console.error("Error fetching disease information:", error);
    return {
      error: "An unexpected error occurred. Please try again later.",
      diseaseInfo: "",
    };
  }
}
