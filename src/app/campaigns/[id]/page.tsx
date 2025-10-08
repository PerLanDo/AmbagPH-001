import Image from 'next/image';
import { notFound } from 'next/navigation';
import { campaigns, users } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Verified } from 'lucide-react';
import { DonationPanel } from '@/components/donation-panel';
import { CampaignTabs } from '@/components/campaign-tabs';

export default function CampaignPage({ params }: { params: { id: string } }) {
  const campaign = campaigns.find((c) => c.id === params.id);
  if (!campaign) {
    notFound();
  }

  const creator = users.find((u) => u.id === campaign.creatorId);
  const campaignImage = PlaceHolderImages.find((img) => img.id === campaign.imageUrl);
  const creatorAvatar = PlaceHolderImages.find((img) => img.id === creator?.avatarUrl);

  const progress = (campaign.currentAmount / campaign.targetAmount) * 100;
  const raisedAmount = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(campaign.currentAmount);
  const targetAmount = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(campaign.targetAmount);

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8 md:py-12">
      <div className="mb-8">
        <Badge variant="secondary" className="mb-2">{campaign.category}</Badge>
        <h1 className="text-3xl md:text-5xl font-headline font-bold text-gray-900 dark:text-gray-100">
          {campaign.title}
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-12">
        <div className="lg:col-span-2">
          <div className="w-full aspect-video rounded-lg overflow-hidden relative mb-8 shadow-lg">
            {campaignImage && (
              <Image
                src={campaignImage.imageUrl}
                alt={campaignImage.description}
                data-ai-hint={campaignImage.imageHint}
                fill
                className="object-cover"
              />
            )}
          </div>
          
          <div className="block lg:hidden mb-8">
            <DonationPanel campaign={campaign} />
          </div>

          <CampaignTabs campaignId={campaign.id} story={campaign.story} />

        </div>

        <div className="lg:col-span-1 space-y-8">
          <div className="hidden lg:block">
            <DonationPanel campaign={campaign} />
          </div>
          
          <div className="border rounded-lg p-6 bg-card">
             <h3 className="font-headline text-xl font-semibold mb-4">Organizer</h3>
             {creator && (
                 <div className="flex items-center space-x-4">
                 <Avatar className="h-16 w-16">
                   {creatorAvatar && <AvatarImage src={creatorAvatar.imageUrl} alt={creator.name} />}
                   <AvatarFallback>{creator.name.charAt(0)}</AvatarFallback>
                 </Avatar>
                 <div>
                   <div className="flex items-center gap-2">
                     <p className="font-semibold text-lg">{creator.name}</p>
                     {creator.isVerified && (
                        <span className="flex items-center text-blue-500" title="Verified Recipient">
                            <Verified className="h-5 w-5" />
                        </span>
                     )}
                   </div>
                   <p className="text-sm text-muted-foreground">{campaign.region}</p>
                 </div>
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
}
