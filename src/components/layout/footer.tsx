import Link from 'next/link';
import { Heart } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-accent">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-headline font-semibold flex items-center">
              <Heart className="h-5 w-5 mr-2 text-primary" />
              AmbagPH
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Your contribution matters. Making a difference, one donation at a time.
            </p>
          </div>
          <div>
            <h4 className="font-semibold">Quick Links</h4>
            <ul className="mt-2 space-y-1">
              <li><Link href="/#campaigns" className="text-sm text-muted-foreground hover:text-primary">Browse Campaigns</Link></li>
              <li><Link href="/campaigns/new" className="text-sm text-muted-foreground hover:text-primary">Start a Campaign</Link></li>
              <li><Link href="/login" className="text-sm text-muted-foreground hover:text-primary">Login</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">About Us</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold">Legal</h4>
            <ul className="mt-2 space-y-1">
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Terms of Service</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Privacy Policy</Link></li>
            </ul>
          </div>
           <div>
            <h4 className="font-semibold">Follow Us</h4>
            {/* Placeholder for social media icons */}
            <div className="flex mt-2 space-x-4">
               <p className="text-sm text-muted-foreground">Facebook</p>
               <p className="text-sm text-muted-foreground">Twitter</p>
               <p className="text-sm text-muted-foreground">Instagram</p>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-4 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} AmbagPH. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};
