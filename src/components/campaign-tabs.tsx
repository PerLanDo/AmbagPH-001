import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { updates as allUpdates, comments as allComments, users } from "@/lib/data";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";

interface CampaignTabsProps {
  campaignId: string;
  story: string;
}

export function CampaignTabs({ campaignId, story }: CampaignTabsProps) {
  const updates = allUpdates.filter(u => u.campaignId === campaignId);
  const comments = allComments.filter(c => c.campaignId === campaignId);

  return (
    <Tabs defaultValue="story" className="w-full">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="story">Story</TabsTrigger>
        <TabsTrigger value="updates">Updates</TabsTrigger>
        <TabsTrigger value="comments">Comments</TabsTrigger>
      </TabsList>
      <TabsContent value="story" className="prose dark:prose-invert max-w-none mt-6 text-foreground">
        <p>{story}</p>
      </TabsContent>
      <TabsContent value="updates" className="mt-6">
        <div className="space-y-8">
          {updates.length > 0 ? updates.map(update => {
            const updateImage = PlaceHolderImages.find(p => p.id === update.imageUrl);
            return (
              <Card key={update.id}>
                <CardHeader>
                  <CardTitle className="font-headline">{update.title}</CardTitle>
                  <p className="text-sm text-muted-foreground">{new Date(update.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">{update.content}</p>
                  {updateImage && (
                    <div className="aspect-video relative rounded-md overflow-hidden">
                      <Image src={updateImage.imageUrl} alt={update.title} data-ai-hint={updateImage.imageHint} fill className="object-cover" />
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          }) : <p className="text-muted-foreground text-center py-8">No updates have been posted for this campaign yet.</p>}
        </div>
      </TabsContent>
      <TabsContent value="comments" className="mt-6">
        <div className="space-y-6">
           <div>
              <h4 className="font-semibold mb-2">Leave a message</h4>
              <div className="grid w-full gap-2">
                <Textarea placeholder="Type your message of support here." />
                <Button>Post Comment</Button>
              </div>
            </div>
            <div className="space-y-6">
                {comments.map(comment => {
                    const user = users.find(u => u.id === comment.userId);
                    const userImage = PlaceHolderImages.find(p => p.id === user?.avatarUrl);
                    const donation = allComments.find(d => d.userId === comment.userId && d.campaignId === campaignId);
                    const isAnonymous = false; // logic for anonymity not fully implemented in mock

                    return (
                        <div key={comment.id} className="flex space-x-4">
                            <Avatar>
                                {userImage && !isAnonymous && <AvatarImage src={userImage.imageUrl} />}
                                <AvatarFallback>{isAnonymous ? 'A' : user?.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                                <div className="flex justify-between items-center">
                                    <p className="font-semibold">{isAnonymous ? 'Anonymous' : user?.name}</p>
                                    <p className="text-xs text-muted-foreground">{new Date(comment.date).toLocaleDateString()}</p>
                                </div>
                                <p className="text-sm text-muted-foreground">{comment.content}</p>
                            </div>
                        </div>
                    );
                })}
                 {comments.length === 0 && <p className="text-muted-foreground text-center py-8">Be the first to leave a comment!</p>}
            </div>
        </div>
      </TabsContent>
    </Tabs>
  );
}
