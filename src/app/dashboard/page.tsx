'use client';

import { Campaign, Donation, User } from '@/lib/definitions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Progress } from '@/components/ui/progress';
import { ThankYouGenerator } from '@/components/thank-you-generator';
import { Badge } from '@/components/ui/badge';
import { Verified, Loader2 } from 'lucide-react';
import { useUser, useFirestore, useDoc, useCollection, useMemoFirebase } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { collection, doc, query, where } from 'firebase/firestore';

export default function DashboardPage() {
  const { user: loggedInUser, isUserLoading } = useUser();
  const router = useRouter();
  const firestore = useFirestore();

  const userProfileRef = useMemoFirebase(() => {
    if (!loggedInUser) return null;
    return doc(firestore, 'userProfiles', loggedInUser.uid);
  }, [firestore, loggedInUser]);
  const { data: userProfile, isLoading: isProfileLoading } = useDoc<User>(userProfileRef);

  const userCampaignsQuery = useMemoFirebase(() => {
    if (!loggedInUser) return null;
    // Correctly query the subcollection within the user's profile
    return collection(firestore, 'userProfiles', loggedInUser.uid, 'donationCampaigns');
  }, [firestore, loggedInUser]);
  const { data: userCampaigns, isLoading: areCampaignsLoading } = useCollection<Campaign>(userCampaignsQuery);
  
  useEffect(() => {
    if (!isUserLoading && !loggedInUser) {
      router.push('/login');
    }
  }, [isUserLoading, loggedInUser, router]);

  const isLoading = isUserLoading || isProfileLoading || areCampaignsLoading;

  if (isLoading) {
    return (
      <div className="container mx-auto max-w-4xl px-4 py-12 text-center flex items-center justify-center">
        <Loader2 className="mr-2 h-8 w-8 animate-spin" />
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  if (!loggedInUser) {
    return null; // Redirect is handled by useEffect
  }
  
  if (userProfile && userProfile.userType === 'recipient' && !userProfile.isVerified) {
    return (
      <div className="container mx-auto max-w-4xl px-4 py-12 text-center">
        <h1 className="text-2xl font-headline font-bold mb-4">Verification Required</h1>
        <p className="text-muted-foreground">
          Your account is pending verification. Please check back later. You need to be a verified recipient to create and manage campaigns.
        </p>
      </div>
    );
  }

  if (userProfile && userProfile.userType === 'donor') {
    return (
      <div className="container mx-auto max-w-4xl px-4 py-12 text-center">
        <h1 className="text-2xl font-headline font-bold mb-4">Donor Account</h1>
        <p className="text-muted-foreground">
          This dashboard is for recipients. Thank you for your support! You can browse campaigns on the homepage.
        </p>
      </div>
    );
  }

  const userAvatar = PlaceHolderImages.find((p) => p.id === 'user-avatar-1'); // Placeholder for now

  return (
    <div className="container mx-auto max-w-7xl px-4 py-12">
       {userProfile && (
        <div className="flex items-center gap-4 mb-8">
            <Avatar className="h-20 w-20">
            {userProfile.profilePicture && userAvatar && <AvatarImage src={userAvatar.imageUrl} />}
            <AvatarFallback>{userProfile.firstName?.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
            <h1 className="text-3xl font-headline font-bold">{userProfile.firstName} {userProfile.lastName}</h1>
            {userProfile.isVerified && (
                <div className="flex items-center gap-2 text-blue-500">
                    <Verified className="h-5 w-5" />
                    <p className="font-semibold">Verified Recipient</p>
                </div>
            )}
            </div>
        </div>
      )}
      
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">My Campaigns</CardTitle>
          <CardDescription>Manage your active campaigns and thank your donors.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          {userCampaigns && userCampaigns.length > 0 ? (
            userCampaigns.map(campaign => (
              <CampaignManager key={campaign.id} campaign={campaign} recipient={userProfile!} />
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
  const firestore = useFirestore();
  const campaignDonationsQuery = useMemoFirebase(() => {
    if (!campaign || !recipient) return null;
    // Query donations subcollection within the specific campaign
    return collection(firestore, 'userProfiles', recipient.id, 'donationCampaigns', campaign.id, 'donations');
  }, [firestore, campaign, recipient]);
  
  const { data: campaignDonations, isLoading: areDonationsLoading } = useCollection<Donation>(campaignDonationsQuery);

  const donorIds = useMemoFirebase(() => {
    if(!campaignDonations) return [];
    return campaignDonations.map(d => d.donorId).filter((id, index, self) => self.indexOf(id) === index && id);
  },[campaignDonations]);

  const donorsQuery = useMemoFirebase(() => {
    if (!firestore || donorIds.length === 0) return null;
    return query(collection(firestore, 'userProfiles'), where('__name__', 'in', donorIds));
  }, [firestore, donorIds]);
  const { data: donors, isLoading: areDonorsLoading } = useCollection<User>(donorsQuery);

  const getDonorName = (donorId: string, isAnonymous: boolean) => {
    if (isAnonymous) return 'Anonymous';
    const donor = donors?.find(d => d.id === donorId);
    return donor ? `${donor.firstName} ${donor.lastName}` : 'Unknown Donor';
  };

  const getDonorAvatar = (donorId: string, isAnonymous: boolean) => {
    if(isAnonymous) return null;
    const donor = donors?.find(d => d.id === donorId);
    // This could be made dynamic in the future
    const userAvatar = PlaceHolderImages.find(p => p.id === 'user-avatar-3');
    return userAvatar;
  }

  const progress = (campaign.currentAmount / campaign.targetAmount) * 100;
  const raisedAmount = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(campaign.currentAmount);
  const targetAmount = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(campaign.targetAmount);

  return (
    <Card className="overflow-hidden">
      <CardHeader className="bg-accent/50">
        <h3 className="text-xl font-headline">{campaign.title}</h3>
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span><span className="font-bold text-foreground">{raisedAmount}</span> raised of {targetAmount}</span>
          <span>{campaignDonations?.length || 0} donations</span>
        </div>
        <Progress value={progress} className="mt-2" />
      </CardHeader>
      <CardContent className="p-0">
        <h4 className="p-4 pb-0 font-semibold">Donation History</h4>
        {(areDonationsLoading || areDonorsLoading) ? (
          <div className="text-center py-6">
            <Loader2 className="mx-auto h-6 w-6 animate-spin" />
          </div>
        ) : (
          <>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Donor</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {campaignDonations?.map(donation => {
                  const donorName = getDonorName(donation.donorId, donation.isAnonymous);
                  const donorAvatar = getDonorAvatar(donation.donorId, donation.isAnonymous);

                  return (
                    <TableRow key={donation.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-9 w-9">
                            {donorAvatar && <AvatarImage src={donorAvatar.imageUrl} />}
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
                          recipientName={`${recipient.firstName} ${recipient.lastName}`}
                        />
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
            {(!campaignDonations || campaignDonations.length === 0) && (
              <p className="text-center text-muted-foreground py-6">No donations yet for this campaign.</p>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
