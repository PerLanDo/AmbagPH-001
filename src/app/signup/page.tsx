'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useAuth, useFirestore, useUser, setDocumentNonBlocking } from '@/firebase';
import { initiateEmailSignUpAndVerify } from '@/firebase/non-blocking-login';
import { doc } from 'firebase/firestore';
import { FormEvent, useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

export default function SignupPage() {
  const auth = useAuth();
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);


  useEffect(() => {
    if (!isUserLoading && user) {
      router.push('/dashboard');
    }
  }, [user, isUserLoading, router]);

  const handleSignup = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    const formData = new FormData(event.currentTarget);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const fullName = formData.get('full-name') as string;
    const userType = formData.get('userType') as string;

    const [firstName, ...lastNameParts] = fullName.split(' ');
    const lastName = lastNameParts.join(' ');

    initiateEmailSignUpAndVerify(auth, email, password);

    const unsubscribe = auth.onAuthStateChanged((newUser) => {
      if (newUser) {
        unsubscribe(); // Stop listening to auth state changes
        const userProfile = {
          id: newUser.uid,
          userType,
          firstName,
          lastName,
          email: newUser.email,
          phone: '',
          profilePicture: '',
          isVerified: userType === 'donor', // Donors are auto-verified
        };
        const userDocRef = doc(firestore, 'userProfiles', newUser.uid);
        
        setDocumentNonBlocking(userDocRef, userProfile, { merge: true });

        toast({
          title: 'Account Created!',
          description: "A verification link has been sent to your email. Please verify to log in.",
        });

        // Sign the user out so they have to verify before logging in.
        auth.signOut();
        setIsLoading(false);
        router.push('/login');
      }
    });

     // Handle signup errors that might occur before onAuthStateChanged fires
     setTimeout(() => {
        if (isLoading) {
            setIsLoading(false);
            toast({
                variant: 'destructive',
                title: 'Signup Failed',
                description: 'Something went wrong. Please try again.',
            });
        }
    }, 10000); // 10-second timeout
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-200px)] py-12">
      <Card className="mx-auto max-w-sm w-full">
        <CardHeader>
          <CardTitle className="text-xl font-headline">Sign Up</CardTitle>
          <CardDescription>Enter your information to create an account</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSignup} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="full-name">Full name</Label>
              <Input id="full-name" name="full-name" placeholder="Juan Dela Cruz" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" placeholder="m@example.com" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" name="password" type="password" required />
            </div>

            <div className="grid gap-2">
              <Label>I want to sign up as a</Label>
              <RadioGroup defaultValue="donor" name="userType" className="flex gap-4">
                <div>
                  <RadioGroupItem value="donor" id="donor" />
                  <Label htmlFor="donor" className="ml-2">
                    Donor
                  </Label>
                </div>
                <div>
                  <RadioGroupItem value="recipient" id="recipient" />
                  <Label htmlFor="recipient" className="ml-2">
                    Recipient
                  </Label>
                </div>
              </RadioGroup>
              <p className="text-xs text-muted-foreground">
                Recipients will need to complete a verification process to create campaigns.
              </p>
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
               {isLoading ? <Loader2 className="animate-spin" /> : 'Create an account'}
            </Button>
            <Button variant="outline" className="w-full" disabled>
              Sign up with Google
            </Button>
          </form>
          <div className="mt-4 text-center text-sm">
            Already have an account?{' '}
            <Link href="/login" className="underline">
              Sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
