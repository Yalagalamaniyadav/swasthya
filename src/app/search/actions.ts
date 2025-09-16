"use server";

import { z } from "zod";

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

// This is a placeholder for your actual database.
// In a real application, you would query your database here.
const MOCK_DB: { [key: string]: DiseaseInfo } = {
  "malaria": {
    name: "Malaria",
    description: "Malaria is a life-threatening disease caused by parasites transmitted through the bites of infected mosquitoes.",
    causes: "Parasites of the genus Plasmodium",
    symptoms: ["Fever", "Chills", "Headache", "Sweats", "Nausea"],
    precautions: [
      "Use mosquito nets",
      "Take preventive medicines",
      "Avoid stagnant water"
    ]
  },
  "diabetes": {
    name: "Diabetes",
    description: "Diabetes is a chronic disease that occurs when the pancreas does not produce enough insulin or when the body cannot effectively use the insulin it produces.",
    causes: "A combination of genetic and lifestyle factors.",
    symptoms: ["Frequent urination", "Increased thirst", "Unexplained weight loss", "Fatigue"],
    precautions: ["Maintain a healthy diet", "Regular exercise", "Monitor blood sugar levels"]
  }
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

  const diseaseNameInput = validatedFields.data.diseaseName.toLowerCase();

  try {
    // TODO: Replace this mock logic with your actual database query.
    // Example:
    // const db = await connectToYourDatabase();
    // const diseaseInfo = await db.query('SELECT * FROM diseases WHERE name = ?', [diseaseNameInput]);
    const diseaseInfo = MOCK_DB[diseaseNameInput];
    
    if (!diseaseInfo) {
       return {
        error: `Could not find information for "${validatedFields.data.diseaseName}". Please check the spelling or try another disease.`,
        diseaseInfo: null,
      };
    }

    return {
      diseaseInfo: diseaseInfo,
      error: null,
    };

  } catch (error) {
    console.error("Error fetching disease information:", error);
    return {
      error: "An unexpected error occurred while searching. Please try again later.",
      diseaseInfo: null,
    };
  }
}