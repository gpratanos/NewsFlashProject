
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import SiteLayout from '@/components/site-layout';

export default function SignUpPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { signUp } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await signUp(email, password);
      router.push('/profile');
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Σφάλμα Εγγραφής',
        description: error.message || 'Υπήρξε ένα πρόβλημα κατά την εγγραφή. Παρακαλώ δοκιμάστε ξανά.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SiteLayout>
      <div className="flex justify-center items-center py-12">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-2xl font-headline">Δημιουργία Λογαριασμού</CardTitle>
            <CardDescription>Δημιουργήστε έναν νέο λογαριασμό για να αποθηκεύετε άρθρα και πολλά άλλα.</CardDescription>
          </CardHeader>
          <form onSubmit={handleSignUp}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Κωδικός</Label>
                <Input 
                  id="password" 
                  type="password" 
                  required 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? 'Δημιουργία...' : 'Δημιουργία Λογαριασμού'}
              </Button>
              <p className="text-sm text-muted-foreground text-center">
                Έχετε ήδη λογαριασμό;{' '}
                <Link href="/login" className="underline hover:text-primary">
                  Σύνδεση
                </Link>
              </p>
            </CardFooter>
          </form>
        </Card>
      </div>
    </SiteLayout>
  );
}
