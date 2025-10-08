import { Campaign } from "@/lib/definitions";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";
import { Separator } from "./ui/separator";

interface DonationPanelProps {
  campaign: Campaign;
}

export function DonationPanel({ campaign }: DonationPanelProps) {
  const progress = (campaign.currentAmount / campaign.targetAmount) * 100;
  const raisedAmount = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(campaign.currentAmount);
  const targetAmount = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(campaign.targetAmount);

  const suggestedAmounts = [100, 250, 500, 1000];

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl">
          <span className="font-bold text-primary">{raisedAmount}</span>
          <span className="text-base font-normal text-muted-foreground"> raised of {targetAmount}</span>
        </CardTitle>
        <Progress value={progress} className="h-3" />
      </CardHeader>
      <CardContent>
        <div className="grid gap-4">
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-4">
            {suggestedAmounts.map(amount => (
              <Button key={amount} variant="outline">
                ₱{amount}
              </Button>
            ))}
          </div>
          <div className="relative">
            <Label htmlFor="amount" className="absolute left-3 top-1/2 -translate-y-1/2 text-lg font-bold">₱</Label>
            <Input id="amount" type="number" placeholder="Enter amount" className="pl-8 text-lg h-12" />
          </div>
          <Button size="lg" className="w-full h-12 text-lg font-bold">Donate Now</Button>
          <div className="flex items-center space-x-2">
            <Checkbox id="anonymous" />
            <Label htmlFor="anonymous" className="text-sm font-normal">Make my donation anonymous</Label>
          </div>
          <Separator />
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-2">We accept</p>
            <div className="flex flex-wrap items-center justify-center gap-4">
                <span className="font-bold">GCash</span>
                <span className="font-bold">Maya</span>
                <span className="font-bold">PayPal</span>
                <span className="font-bold">Cards</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
