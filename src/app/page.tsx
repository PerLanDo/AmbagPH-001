'use client';
import Image from 'next/image';
import { HandHeart, Target, GraduationCap, Loader2 } from 'lucide-react';
import { Campaign } from '@/lib/definitions';
import { CampaignCard } from '@/components/campaign-card';
import { SearchAndFilter } from '@/components/search-and-filter';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query } from 'firebase/firestore';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-1');
  const firestore = useFirestore();

  const campaignsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    // Query the new top-level 'campaigns' collection
    return query(collection(firestore, 'campaigns'));
  }, [firestore]);

  const { data: campaigns, isLoading: areCampaignsLoading } = useCollection<Campaign>(campaignsQuery);

  return (
    <div className="flex flex-col">
      <section className="relative w-full h-[60vh] md:h-[70vh]">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative container mx-auto h-full flex flex-col items-center justify-center text-center text-primary-foreground px-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline font-bold mb-4 animate-fade-in-down">
            Your Contribution Matters
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mb-8 animate-fade-in-up">
            Join a community of changemakers. Support causes you care about and make a tangible difference in the Philippines.
          </p>
          <div className="animate-fade-in-up animation-delay-300">
            <Button size="lg" className="font-bold">
              Find a Campaign
            </Button>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24 bg-accent">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <HandHeart className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-bold font-headline mb-2">Transparent Giving</h3>
              <p className="text-muted-foreground">
                Track your donation and see the real-world impact of your generosity through direct updates from recipients.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <Target className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-bold font-headline mb-2">Direct Support</h3>
              <p className="text-muted-foreground">
                Your funds go directly to verified individuals and communities, ensuring your help reaches those who need it most.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <GraduationCap className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-bold font-headline mb-2">Empower Futures</h3>
              <p className="text-muted-foreground">
                From education to health, contribute to campaigns that build stronger communities and create lasting change.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="campaigns" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-headline font-bold">
              Featured Campaigns
            </h2>
            <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
              Discover stories of hope and resilience. Your support can turn aspirations into reality.
            </p>
          </div>
          
          <SearchAndFilter />

          {areCampaignsLoading ? (
             <div className="text-center py-12">
                <Loader2 className="mx-auto h-8 w-8 animate-spin" />
                <p className="mt-2 text-muted-foreground">Loading campaigns...</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
                {campaigns?.slice(0,6).map((campaign) => (
                  <CampaignCard key={campaign.id} campaign={campaign} />
                ))}
              </div>
               {(!campaigns || campaigns.length === 0) && (
                <p className="text-center text-muted-foreground py-12">No campaigns found. Be the first to create one!</p>
              )}
              {campaigns && campaigns.length > 6 && (
                 <div className="text-center mt-12">
                    <Button variant="outline">View All Campaigns</Button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}
