'use client';

import {
  users,
  campaigns as allCampaigns,
  donations,
} from '@/lib/data';
import { Campaign, Donation, User } from '@/lib/definitions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Progress } from '@/components/ui/progress';
import { ThankYouGenerator } from '@/components/thank-you-generator';
import { Badge } from '@/components/ui/badge';
import { Verified } from 'lucide-react';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function DashboardPage() {
  const { user: loggedInUser, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !loggedInUser) {
      router.push('/login');
    }
  }, [isUserLoading, loggedInUser, router]);

  if (isUserLoading) {
    return (
      <div className="container mx-auto max-w-4xl px-4 py-12 text-center">
        <p>Loading...</p>
      </div>
    );
  }

  // NOTE: The user's profile from firestore might have more info
  // For now, we find the mock user to get avatar and name
  const mockUser = users.find((u) => u.id === 'user-1'); // This will need to be replaced with firestore data

  if (!loggedInUser) {
    return null; // or a loading indicator, or a redirect
  }
  
  // This check should use data from the user's Firestore profile in the future
  if (mockUser && !mockUser.isVerified) {
    return (
      <div className="container mx-auto max-w-4xl px-4 py-12 text-center">
        <h1 className="text-2xl font-headline font-bold mb-4">Access Denied</h1>
        <p className="text-muted-foreground">
          This dashboard is only available to verified recipients. Please complete your verification to create and manage campaigns.
        </p>
      </div>
    );
  }

  const userCampaigns = allCampaigns.filter((c) => c.creatorId === 'user-1'); // This needs to be dynamic

  return (
    <div className="container mx-auto max-w-7xl px-4 py-12">
      <div className="flex items-center gap-4 mb-8">
        <Avatar className="h-20 w-20">
          <AvatarImage src={PlaceHolderImages.find((p) => p.id === mockUser?.avatarUrl)?.imageUrl} />
          <AvatarFallback>{mockUser?.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-3xl font-headline font-bold">{mockUser?.name}</h1>
          <div className="flex items-center gap-2 text-blue-500">
            <Verified className="h-5 w-5" />
            <p className="font-semibold">Verified Recipient</p>
          </div>
        </div>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">My Campaigns</CardTitle>
          <CardDescription>Manage your active campaigns and thank your donors.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          {userCampaigns.length > 0 ? (
            userCampaigns.map(campaign => (
              <CampaignManager key={campaign.id} campaign={campaign} recipient={mockUser!} />
            ))
          ) : (
            <p className="text-muted-foreground text-center py-8">You have not created any campaigns yet.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function CampaignManager({ campaign, recipient }: { campaign: Campaign, recipient: User }) {
  const campaignDonations = donations.filter(d => d.campaignId === campaign.id);
  const progress = (campaign.currentAmount / campaign.targetAmount) * 100;
  const raisedAmount = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(campaign.currentAmount);
  const targetAmount = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(campaign.targetAmount);

  return (
    <Card className="overflow-hidden">
      <CardHeader className="bg-accent/50">
        <h3 className="text-xl font-headline">{campaign.title}</h3>
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span><span className="font-bold text-foreground">{raisedAmount}</span> raised of {targetAmount}</span>
          <span>{campaignDonations.length} donations</span>
        </div>
        <Progress value={progress} className="mt-2" />
      </CardHeader>
      <CardContent className="p-0">
        <h4 className="p-4 pb-0 font-semibold">Donation History</h4>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Donor</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {campaignDonations.map(donation => {
              const donor = users.find(u => u.id === donation.userId);
              const donorName = donation.isAnonymous ? 'Anonymous' : donor?.name || 'Unknown Donor';

              return (
                <TableRow key={donation.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                       <Avatar className="h-9 w-9">
                        {!donation.isAnonymous && donor && <AvatarImage src={PlaceHolderImages.find(p => p.id === donor.avatarUrl)?.imageUrl} />}
                        <AvatarFallback>{donorName.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span>{donorName}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    {new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(donation.amount)}
                  </TableCell>
                  <TableCell className="text-right">
                    <ThankYouGenerator
                      donorName={donorName}
                      donationAmount={donation.amount}
                      campaignName={campaign.title}
                      recipientName={recipient.name}
                    />
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
        {campaignDonations.length === 0 && (
          <p className="text-center text-muted-foreground py-6">No donations yet for this campaign.</p>
        )}
      </CardContent>
    </Card>
  );
}