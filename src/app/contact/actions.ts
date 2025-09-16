"use server";

import { z } from "zod";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

type ContactState = {
  success: boolean;
  error?: string | null;
};

export async function handleContactSubmit(values: z.infer<typeof formSchema>): Promise<ContactState> {
  const validatedFields = formSchema.safeParse(values);

  if (!validatedFields.success) {
    return {
      success: false,
      error: "Invalid data provided. Please check the form.",
    };
  }

  // In a real application, you would send an email, save to a database, etc.
  console.log("Contact form submitted:", validatedFields.data);
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  return { success: true };
}
