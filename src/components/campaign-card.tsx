'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Campaign, User } from '@/lib/definitions';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';

interface CampaignCardProps {
  campaign: Campaign;
}

export function CampaignCard({ campaign }: CampaignCardProps) {
  const firestore = useFirestore();
  // Find a placeholder for the campaign image. This can be made dynamic later.
  const campaignImage = PlaceHolderImages.find((img) => img.id === 'campaign-health-1');

  const creatorRef = useMemoFirebase(() => {
    if (!firestore || !campaign.recipientId) return null;
    return doc(firestore, 'userProfiles', campaign.recipientId);
  }, [firestore, campaign.recipientId]);
  const { data: creator } = useDoc<User>(creatorRef);

  // Find a placeholder for the creator avatar. This can be made dynamic later.
  const creatorAvatar = PlaceHolderImages.find((img) => img.id === 'user-avatar-1');

  const progress = (campaign.currentAmount / campaign.targetAmount) * 100;
  const raisedAmount = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(campaign.currentAmount);

  // The link needs both campaign and user ID to fetch data on the details page
  const campaignLink = `/campaigns/${campaign.id}?userId=${campaign.recipientId}`;

  return (
    <Link href={campaignLink}>
      <Card className="h-full flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="relative aspect-video">
            {campaignImage && (
              <Image
                src={campaignImage.imageUrl}
                alt={campaign.title}
                data-ai-hint={campaignImage.imageHint}
                fill
                className="object-cover"
              />
            )}
          </div>
        </CardHeader>
        <CardContent className="pt-6 flex-grow flex flex-col">
          <CardTitle className="font-headline text-xl leading-snug mb-2">{campaign.title}</CardTitle>
          <p className="text-sm text-muted-foreground line-clamp-3">
            {campaign.story}
          </p>
          <div className="mt-4 flex-grow" />
           <div className="mt-4 space-y-2">
            <Progress value={progress} aria-label={`${progress.toFixed(0)}% funded`} />
            <p className="text-sm">
              <span className="font-bold">{raisedAmount}</span> raised
            </p>
          </div>
        </CardContent>
        <CardFooter>
          {creator && (
            <div className="flex items-center space-x-2">
              <Avatar className="h-8 w-8">
                {creatorAvatar && <AvatarImage src={creatorAvatar.imageUrl} alt={`${creator.firstName} ${creator.lastName}`} />}
                <AvatarFallback>{creator.firstName?.charAt(0)}</AvatarFallback>
              </Avatar>
              <span className="text-sm font-medium">{`${creator.firstName} ${creator.lastName}`}</span>
            </div>
          )}
        </CardFooter>
      </Card>
    </Link>
  );
}
