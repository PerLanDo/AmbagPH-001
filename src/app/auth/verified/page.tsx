'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';

export default function VerifiedPage() {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-200px)] py-12">
      <Card className="mx-auto max-w-sm w-full text-center">
        <CardHeader>
          <CardTitle className="text-2xl font-headline flex items-center justify-center gap-2">
            <CheckCircle2 className="h-8 w-8 text-green-500" />
            Email Verified!
          </CardTitle>
          <CardDescription>Your email address has been successfully verified.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="mb-4">You can now log in to your account.</p>
          <Button asChild className="w-full">
            <Link href="/login">Go to Login</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
