import Link from 'next/link';
import Image from 'next/image';
import { Campaign, User } from '@/lib/definitions';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { users } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface CampaignCardProps {
  campaign: Campaign;
}

export function CampaignCard({ campaign }: CampaignCardProps) {
  const creator = users.find((user) => user.id === campaign.creatorId);
  const campaignImage = PlaceHolderImages.find((img) => img.id === campaign.imageUrl);
  const creatorAvatar = PlaceHolderImages.find((img) => img.id === creator?.avatarUrl);

  const progress = (campaign.currentAmount / campaign.targetAmount) * 100;
  const raisedAmount = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(campaign.currentAmount);

  return (
    <Link href={`/campaigns/${campaign.id}`}>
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
                {creatorAvatar && <AvatarImage src={creatorAvatar.imageUrl} alt={creator.name} />}
                <AvatarFallback>{creator.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <span className="text-sm font-medium">{creator.name}</span>
            </div>
          )}
        </CardFooter>
      </Card>
    </Link>
  );
}
