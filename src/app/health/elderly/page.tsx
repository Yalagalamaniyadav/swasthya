import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Activity, Pill, Users, Weight, Glasses } from "lucide-react";
import Image from "next/image";

export default function ElderlyHealthPage() {
  const pageImage = PlaceHolderImages.find(p => p.id === 'elderly-health');

  const tips = [
    {
      icon: <Activity className="w-8 h-8 text-primary" />,
      title: "Stay Active",
      description: "Engage in regular, low-impact activities like walking or swimming to maintain mobility."
    },
    {
      icon: <Pill className="w-8 h-8 text-primary" />,
      title: "Manage Medications",
      description: "Keep a schedule for medications and review it regularly with a doctor."
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: "Social Engagement",
      description: "Stay connected with family, friends, and community groups to support mental health."
    },
    {
      icon: <Weight className="w-8 h-8 text-primary" />,
      title: "Fall Prevention",
      description: "Make your home safer by removing hazards and doing exercises to improve balance."
    },
    {
      icon: <Glasses className="w-8 h-8 text-primary" />,
      title: "Regular Check-ups",
      description: "Schedule regular visits for vision, hearing, and dental health, along with general check-ups."
    }
  ];

  return (
    <div className="space-y-12">
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">Senior Wellness Guide</h1>
        <p className="text-lg text-muted-foreground mt-2">Advice for a healthy and fulfilling life in your golden years.</p>
      </div>

      {pageImage && (
        <div className="relative w-full h-64 md:h-96 rounded-lg overflow-hidden shadow-xl">
          <Image
            src={pageImage.imageUrl}
            alt={pageImage.description}
            fill
            className="object-cover"
            data-ai-hint={pageImage.imageHint}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {tips.map((tip, index) => (
          <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="bg-primary/10 p-3 rounded-full">{tip.icon}</div>
              <CardTitle className="font-headline">{tip.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{tip.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
