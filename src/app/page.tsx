import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { HandPlatter, HeartPulse, ShieldCheck, Syringe, User, Users, Baby } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image');

  const precautions = [
    {
      icon: <HandPlatter className="h-8 w-8 text-primary" />,
      title: "Wash Hands",
      description: "Keep hands clean by washing with soap and water or using sanitizer.",
    },
    {
      icon: <Syringe className="h-8 w-8 text-primary" />,
      title: "Get Vaccinated",
      description: "Stay up-to-date with recommended vaccines to prevent illnesses.",
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-primary" />,
      title: "Stay Home When Sick",
      description: "Avoid spreading germs by staying home when you feel unwell.",
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Healthy Diet",
      description: "Eat a balanced diet to boost your immune system and overall health.",
    },
  ];

  const ageGroups = [
    {
      icon: <Baby className="h-10 w-10 text-primary" />,
      title: "Children",
      description: "Health tips and precautions for the youngest members of your family.",
      link: "/health/children",
    },
    {
      icon: <User className="h-10 w-10 text-primary" />,
      title: "Teens",
      description: "Information for teenagers to maintain a healthy lifestyle.",
      link: "/health/teens",
    },
    {
      icon: <Users className="h-10 w-10 text-primary" />,
      title: "Elderly",
      description: "Guidance for seniors to stay healthy, active, and safe.",
      link: "/health/elderly",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative w-full h-[60vh] flex items-center justify-center text-center text-white">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 p-4 max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-headline font-bold mb-4 tracking-tight shadow-md">
              Welcome to Swasthya Sahayak
            </h1>
            <p className="text-lg md:text-2xl font-body mb-8 max-w-2xl mx-auto">
              Your trusted partner for health information and guidance.
            </p>
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/search">Search for a Disease</Link>
            </Button>
          </div>
        </section>

        {/* Basic Precautions Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-center mb-12">
              Basic Health &amp; Hygiene
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {precautions.map((precaution, index) => (
                <Card key={index} className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardHeader className="items-center">
                    <div className="bg-primary/10 p-4 rounded-full">
                      {precaution.icon}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <h3 className="text-xl font-bold font-headline mb-2">{precaution.title}</h3>
                    <p className="text-muted-foreground">{precaution.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Age-Specific Info Section */}
        <section className="py-16 md:py-24 bg-card">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-center mb-12">
              Health Info for Every Age
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {ageGroups.map((group) => (
                <Link href={group.link} key={group.title} className="block group">
                  <Card className="h-full text-center flex flex-col justify-between shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                    <CardHeader className="items-center">
                       <div className="bg-primary/10 p-4 rounded-full">
                        {group.icon}
                      </div>
                      <CardTitle className="font-headline">{group.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{group.description}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
