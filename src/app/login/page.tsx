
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

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { signIn } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await signIn(email, password);
      router.push('/profile');
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Σφάλμα Σύνδεσης',
        description: error.message || 'Υπήρξε ένα πρόβλημα κατά τη σύνδεση. Παρακαλώ δοκιμάστε ξανά.',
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
            <CardTitle className="text-2xl font-headline">Σύνδεση</CardTitle>
            <CardDescription>Εισαγάγετε τα στοιχεία σας για να συνδεθείτε στον λογαριασμό σας.</CardDescription>
          </CardHeader>
          <form onSubmit={handleSignIn}>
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
                {isLoading ? 'Σύνδεση...' : 'Σύνδεση'}
              </Button>
              <p className="text-sm text-muted-foreground text-center">
                Δεν έχετε λογαριασμό;{' '}
                <Link href="/signup" className="underline hover:text-primary">
                  Εγγραφή
                </Link>
              </p>
            </CardFooter>
          </form>
        </Card>
      </div>
    </SiteLayout>
  );
}
