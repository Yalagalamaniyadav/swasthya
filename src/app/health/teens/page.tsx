import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Brain, Dumbbell, MessageSquare, ScreenShare, Watch } from "lucide-react";
import Image from "next/image";

export default function TeensHealthPage() {
  const pageImage = PlaceHolderImages.find(p => p.id === 'teens-health');

  const tips = [
    {
      icon: <Brain className="w-8 h-8 text-primary" />,
      title: "Mental Wellness",
      description: "Encourage open conversations about feelings. Prioritize mental health and seek help if needed."
    },
    {
      icon: <Dumbbell className="w-8 h-8 text-primary" />,
      title: "Stay Active",
      description: "Aim for at least 60 minutes of moderate to vigorous exercise daily. Find activities you enjoy."
    },
    {
      icon: <MessageSquare className="w-8 h-8 text-primary" />,
      title: "Healthy Relationships",
      description: "Build positive social connections and learn to navigate peer pressure."
    },
    {
      icon: <ScreenShare className="w-8 h-8 text-primary" />,
      title: "Limit Screen Time",
      description: "Balance screen time with other activities like reading, hobbies, and face-to-face interaction."
    },
    {
      icon: <Watch className="w-8 h-8 text-primary" />,
      title: "Sufficient Sleep",
      description: "Teens need 8-10 hours of sleep per night. Establish a consistent sleep schedule."
    }
  ];

  return (
    <div className="space-y-12">
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">Teen Health Hub</h1>
        <p className="text-lg text-muted-foreground mt-2">Guidance for navigating the teen years with health and confidence.</p>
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
