"use client";

import { useFormState, useFormStatus } from "react-dom";
import { handleSearch } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertTriangle, Search, Stethoscope } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full md:w-auto">
      {pending ? "Searching..." : "Search"}
      {!pending && <Search className="ml-2 h-4 w-4" />}
    </Button>
  );
}

export default function SearchPage() {
  const initialState = { diseaseInfo: "", error: null };
  const [state, formAction] = useFormState(handleSearch, initialState);
  const { pending } = useFormStatus();

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">Disease Information Center</h1>
          <p className="text-lg text-muted-foreground mt-2">
            Enter the name of a disease to get comprehensive information.
          </p>
        </div>

        <form action={formAction} className="mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <Input
              name="diseaseName"
              placeholder="e.g., Influenza, Diabetes"
              required
              className="flex-grow"
            />
            <SubmitButton />
          </div>
        </form>

        <div className="mt-8">
          {pending && (
             <Card className="w-full">
              <CardHeader>
                <Skeleton className="h-8 w-1/2" />
              </CardHeader>
              <CardContent className="space-y-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </CardContent>
            </Card>
          )}

          {state.error && !pending && (
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{state.error}</AlertDescription>
            </Alert>
          )}

          {!state.error && state.diseaseInfo && !pending && (
            <Card className="w-full animate-in fade-in-50">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Stethoscope className="h-6 w-6 text-primary"/>
                  <CardTitle className="font-headline text-2xl">Disease Information</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="prose prose-blue max-w-none text-foreground whitespace-pre-wrap font-body">
                  {state.diseaseInfo}
                </div>
              </CardContent>
            </Card>
          )}

          {!state.error && !state.diseaseInfo && !pending && (
            <div className="text-center py-10">
              <Stethoscope className="mx-auto h-12 w-12 text-muted-foreground" />
              <p className="mt-4 text-muted-foreground">
                Your search results will appear here.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
