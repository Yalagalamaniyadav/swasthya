"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { handleSearch } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertTriangle, Search, Stethoscope, Pill, ShieldCheck, ListChecks } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";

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
  const initialState = { diseaseInfo: null, error: null };
  const [state, formAction] = useActionState(handleSearch, initialState);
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
              autoComplete="off"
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
                <div className="pt-4 space-y-2">
                  <Skeleton className="h-6 w-1/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                </div>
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
                  <CardTitle className="font-headline text-3xl">{state.diseaseInfo.name}</CardTitle>
                </div>
                <CardDescription className="pt-2 text-lg">{state.diseaseInfo.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <Separator />
                <div>
                  <h3 className="font-headline text-xl font-semibold flex items-center gap-2 mb-3">
                    <Pill className="h-5 w-5 text-primary" />
                    Causes
                  </h3>
                  <p className="text-muted-foreground font-body">{state.diseaseInfo.causes}</p>
                </div>

                <div>
                  <h3 className="font-headline text-xl font-semibold flex items-center gap-2 mb-3">
                    <ListChecks className="h-5 w-5 text-primary" />
                    Symptoms
                  </h3>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground font-body">
                    {state.diseaseInfo.symptoms.map((symptom, i) => <li key={i}>{symptom}</li>)}
                  </ul>
                </div>

                <div>
                  <h3 className="font-headline text-xl font-semibold flex items-center gap-2 mb-3">
                    <ShieldCheck className="h-5 w-5 text-primary" />
                    Precautions
                  </h3>
                   <ul className="list-disc list-inside space-y-1 text-muted-foreground font-body">
                    {state.diseaseInfo.precautions.map((precaution, i) => <li key={i}>{precaution}</li>)}
                  </ul>
                </div>
              </CardContent>
            </Card>
          )}

          {!state.error && !state.diseaseInfo && !pending && (
            <div className="text-center py-10">
              <Stethoscope className="mx-auto h-12 w-12 text-muted-foreground" />
              <p className="mt-4 text-muted-foreground">
                Your search results will appear here. Try searching for "Malaria" or "Diabetes".
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
