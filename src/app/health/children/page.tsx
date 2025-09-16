import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Apple, Bed, Shield, ToyBrick, Utensils } from "lucide-react";
import Image from "next/image";

export default function ChildrenHealthPage() {
  const pageImage = PlaceHolderImages.find(p => p.id === 'children-health');

  const tips = [
    {
      icon: <Apple className="w-8 h-8 text-primary" />,
      title: "Balanced Nutrition",
      description: "Ensure a diet rich in fruits, vegetables, and whole grains for healthy growth."
    },
    {
      icon: <Shield className="w-8 h-8 text-primary" />,
      title: "Regular Immunizations",
      description: "Keep up with the vaccination schedule to protect against common childhood diseases."
    },
    {
      icon: <Bed className="w-8 h-8 text-primary" />,
      title: "Adequate Sleep",
      description: "Children need 9-12 hours of sleep per night for physical and mental development."
    },
    {
      icon: <ToyBrick className="w-8 h-8 text-primary" />,
      title: "Active Playtime",
      description: "Encourage at least 60 minutes of physical activity daily to build strong bones and muscles."
    },
    {
      icon: <Utensils className="w-8 h-8 text-primary" />,
      title: "Hygiene Habits",
      description: "Teach proper handwashing and dental care from an early age."
    }
  ];

  return (
    <div className="space-y-12">
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">Children's Health Corner</h1>
        <p className="text-lg text-muted-foreground mt-2">Tips for keeping your little ones healthy and happy.</p>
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
