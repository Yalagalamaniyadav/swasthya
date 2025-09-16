import { HeartPulse } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto py-6 px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <HeartPulse className="h-5 w-5 text-primary" />
            <span className="font-bold font-headline">Swasthya Sahayak</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Swasthya Sahayak. All rights reserved.
          </p>
          <div className="flex gap-4 mt-4 md:mt-0">
             <Link href="/contact" className="text-sm text-muted-foreground hover:text-primary">Contact</Link>
             <Link href="/search" className="text-sm text-muted-foreground hover:text-primary">Search</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
