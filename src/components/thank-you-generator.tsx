'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Sparkles, Loader2, Send } from 'lucide-react';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Input } from './ui/input';
import { handleGenerateThankYou, State } from '@/lib/actions';
import { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';

interface ThankYouGeneratorProps {
  donorName: string;
  donationAmount: number;
  campaignName: string;
  recipientName: string;
}

export function ThankYouGenerator({
  donorName,
  donationAmount,
  campaignName,
  recipientName,
}: ThankYouGeneratorProps) {
  const initialState: State = { message: null, errors: {}, thankYouMessage: null };
  const [state, dispatch] = useActionState(handleGenerateThankYou, initialState);
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message?.startsWith('Successfully')) {
      toast({
        title: "Note Generated!",
        description: "Your personalized thank-you note is ready.",
      });
    } else if (state.message?.startsWith('Failed')) {
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: state.message,
      });
    }
  }, [state, toast]);

  const handleSend = () => {
    toast({
        title: "Message Sent!",
        description: `Your thank-you note has been sent to ${donorName}.`
    });
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline">
          <Sparkles className="mr-2 h-4 w-4" />
          Thank Donor
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[480px]">
        <form action={dispatch}>
          <DialogHeader>
            <DialogTitle className="font-headline">Generate Thank You Note</DialogTitle>
            <DialogDescription>
              Create a personalized thank you note for {donorName} with AI.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <input type="hidden" name="donorName" value={donorName} />
            <input type="hidden" name="donationAmount" value={donationAmount} />
            <input type="hidden" name="campaignName" value={campaignName} />
            <input type="hidden" name="recipientName" value={recipientName} />
            
            <div className="grid gap-2">
              <Label htmlFor="additionalContext">Additional Context (Optional)</Label>
              <Input
                id="additionalContext"
                name="additionalContext"
                placeholder="e.g., 'First-time donor', 'Shared on FB'"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="generatedMessage">Generated Message</Label>
              <Textarea
                id="generatedMessage"
                name="generatedMessage"
                rows={8}
                placeholder="AI-generated message will appear here..."
                defaultValue={state.thankYouMessage || ''}
              />
            </div>

          </div>
          <DialogFooter>
            <SubmitButton />
            <Button type="button" onClick={handleSend} disabled={!state.thankYouMessage}>
              <Send className="mr-2 h-4 w-4" />
              Send Note
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <Sparkles className="mr-2 h-4 w-4" />
      )}
      {pending ? 'Generating...' : 'Generate Note'}
    </Button>
  );
}
