'use client';

import { useState, FormEvent }from 'react';
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { campaignCategories, campaignRegions } from "@/lib/data";
import { Upload, Loader2 } from "lucide-react";
import { useAuth, useFirestore, useUser, addDocumentNonBlocking } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';

export default function NewCampaignPage() {
  const { user } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  
  const [title, setTitle] = useState('');
  const [story, setStory] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [category, setCategory] = useState('');
  const [region, setRegion] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!user) {
      toast({
        variant: "destructive",
        title: "Not Authenticated",
        description: "You must be logged in to create a campaign.",
      });
      return;
    }
    setIsLoading(true);

    // Create a new document in the user's subcollection to get a unique ID
    const userCampaignsCollectionRef = collection(firestore, 'userProfiles', user.uid, 'donationCampaigns');
    const newCampaignRef = doc(userCampaignsCollectionRef);
    const newCampaignId = newCampaignRef.id;

    const newCampaignData = {
      id: newCampaignId,
      title,
      story,
      targetAmount: Number(targetAmount),
      category,
      region,
      recipientId: user.uid,
      currentAmount: 0,
      createdAt: new Date().toISOString(),
    };

    // 1. Save to the user's subcollection
    setDocumentNonBlocking(newCampaignRef, newCampaignData, {});

    // 2. Save a copy to the top-level 'campaigns' collection for public discovery
    const publicCampaignsCollectionRef = doc(firestore, 'campaigns', newCampaignId);
    setDocumentNonBlocking(publicCampaignsCollectionRef, newCampaignData, {});

    toast({
      title: "Campaign Created!",
      description: "Your campaign has been submitted and is now public.",
    });
    router.push('/dashboard');
    setIsLoading(false);
  };

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Create a New Campaign</CardTitle>
          <CardDescription>Tell your story and start raising funds for your cause.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-8" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <Label htmlFor="title" className="text-lg font-semibold">Campaign Title</Label>
              <Input 
                id="title" 
                placeholder="e.g., Help Rebuild Our Local School" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required 
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="story" className="text-lg font-semibold">Your Story</Label>
              <Textarea 
                id="story" 
                placeholder="Share the details of your campaign. Be specific and personal." 
                rows={10} 
                value={story}
                onChange={(e) => setStory(e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <Label htmlFor="target" className="text-lg font-semibold">Target Amount (PHP)</Label>
                <Input 
                  id="target" 
                  type="number" 
                  placeholder="e.g., 50000" 
                  value={targetAmount}
                  onChange={(e) => setTargetAmount(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category" className="text-lg font-semibold">Category</Label>
                 <Select onValueChange={setCategory} value={category} required>
                  <SelectTrigger id="category">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {campaignCategories.filter(c => c !== 'All').map(category => (
                      <SelectItem key={category} value={category}>{category}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="region" className="text-lg font-semibold">Region</Label>
                 <Select onValueChange={setRegion} value={region} required>
                  <SelectTrigger id="region">
                    <SelectValue placeholder="Select your region" />
                  </SelectTrigger>
                  <SelectContent>
                    {campaignRegions.filter(r => r !== 'All').map(region => (
                      <SelectItem key={region} value={region}>{region}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="multimedia" className="text-lg font-semibold">Upload Photos or Videos</Label>
              <div className="flex items-center justify-center w-full">
                  <Label
                      htmlFor="dropzone-file"
                      className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-accent hover:bg-accent/80"
                  >
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          <Upload className="w-8 h-8 mb-4 text-muted-foreground" />
                          <p className="mb-2 text-sm text-muted-foreground">
                              <span className="font-semibold">Click to upload</span> or drag and drop
                          </p>
                          <p className="text-xs text-muted-foreground">SVG, PNG, JPG or MP4 (MAX. 800x400px)</p>
                      </div>
                      <Input id="dropzone-file" type="file" className="hidden" />
                  </Label>
              </div> 
            </div>

            <div className="flex justify-end pt-4">
              <Button type="submit" size="lg" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  'Submit Campaign for Review'
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
