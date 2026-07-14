'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { createClient } from '@/supabase/client';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function EmailVerificationPage() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token');
  const [isVerifying, setIsVerifying] = useState(true);
  const [isVerified, setIsVerified] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const verifyEmail = async () => {
      try {
        if (token) {
          // Supabase handles email verification through the confirmation token
          // The user should be automatically confirmed when they click the link
          const supabase = createClient();
          const { error } = await supabase.auth.verifyOtp({
            token_hash: token,
            type: 'signup',
          });

          if (error) {
            setError(error.message);
            toast.error('Email verification failed');
          } else {
            setIsVerified(true);
            toast.success('Email verified successfully!');
          }
        } else {
          setIsVerified(false);
          setError('No verification token provided');
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Verification failed';
        setError(message);
        toast.error(message);
      } finally {
        setIsVerifying(false);
      }
    };

    verifyEmail();
  }, [token]);

  if (isVerifying) {
    return (
      <div className="space-y-6">
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold">Verifying Email</h1>
          <p className="text-muted-foreground">Please wait while we verify your email...</p>
        </div>

        <div className="flex justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
        </div>
      </div>
    );
  }

  if (isVerified) {
    return (
      <div className="space-y-6">
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold">Email Verified!</h1>
          <p className="text-muted-foreground">Your email has been successfully verified</p>
        </div>

        <div className="bg-muted/50 border border-border rounded-lg p-4 text-center">
          <p className="text-sm text-foreground">
            You can now sign in to your account.
          </p>
        </div>

        <Link href="/auth/login">
          <Button className="w-full">Continue to Sign In</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-bold">Verify Your Email</h1>
        <p className="text-muted-foreground">
          {error ? 'Email verification failed' : 'Check your email for a verification link'}
        </p>
      </div>

      {error && (
        <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 text-center">
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      <div className="bg-muted/50 border border-border rounded-lg p-4 text-center space-y-2">
        <p className="text-sm text-foreground">
          We have sent a verification link to your email address.
        </p>
        <p className="text-sm text-muted-foreground">
          Click the link in the email to verify your account.
        </p>
      </div>

      <div className="space-y-3">
        <Link href="/auth/login">
          <Button className="w-full">Back to Sign In</Button>
        </Link>
        <Link href="/auth/register">
          <Button variant="outline" className="w-full">
            Create Another Account
          </Button>
        </Link>
      </div>
    </div>
  );
}
