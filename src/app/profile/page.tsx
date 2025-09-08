
'use client';

import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import SiteLayout from '@/components/site-layout';
import { Skeleton } from '@/components/ui/skeleton';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useKeywordSubscriptions } from '@/hooks/use-keyword-subscriptions';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';

function KeywordSubscriptionManager() {
    const { user } = useAuth();
    const { keywords, addKeyword, removeKeyword, loading } = useKeywordSubscriptions();
    const [newKeyword, setNewKeyword] = useState('');
    const { toast } = useToast();

    if (!user) return null;

    const handleAddKeyword = async () => {
        if (!newKeyword.trim()) return;
        const success = await addKeyword(newKeyword.trim().toLowerCase());
        if (success) {
            toast({ title: 'Επιτυχία', description: `Η λέξη-κλειδί "${newKeyword}" προστέθηκε.` });
            setNewKeyword('');
        } else {
            toast({ variant: 'destructive', title: 'Σφάλμα', description: 'Δεν ήταν δυνατή η προσθήκη της λέξης-κλειδιού.' });
        }
    };
    
    const handleRemoveKeyword = async (keyword: string) => {
        const success = await removeKeyword(keyword);
        if (success) {
            toast({ title: 'Επιτυχία', description: `Η λέξη-κλειδί "${keyword}" αφαιρέθηκε.` });
        } else {
            toast({ variant: 'destructive', title: 'Σφάλμα', description: 'Δεν ήταν δυνατή η αφαίρεση της λέξης-κλειδιού.' });
        }
    }

    return (
        <Card className="mt-8">
            <CardHeader>
                <CardTitle className="font-headline">Ειδοποιήσεις για Λέξεις-Κλειδιά</CardTitle>
                <CardDescription>Γράψε τη λέξη - κλειδί που σε ενδιαφέρει για να μην χάνεις καμία είδηση.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex w-full max-w-sm items-center space-x-2">
                    <Input 
                        type="text" 
                        placeholder="π.χ. τεχνητή νοημοσύνη" 
                        value={newKeyword}
                        onChange={(e) => setNewKeyword(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAddKeyword()}
                    />
                    <Button onClick={handleAddKeyword}>Προσθήκη</Button>
                </div>
                <div className="mt-4">
                    <h4 className="text-sm font-medium mb-2">Οι λέξεις-κλειδιά μου:</h4>
                    {loading ? (
                        <div className="space-y-2">
                            <Skeleton className="h-6 w-24" />
                            <Skeleton className="h-6 w-32" />
                        </div>
                    ) : keywords.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                            {keywords.map(kw => (
                                <Badge key={kw} variant="secondary" className="pl-3 pr-1 py-1 text-sm">
                                    {kw}
                                    <button onClick={() => handleRemoveKeyword(kw)} className="ml-1 rounded-full hover:bg-black/20 p-0.5">
                                        <X className="h-3 w-3" />
                                        <span className="sr-only">Remove {kw}</span>
                                    </button>
                                </Badge>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-muted-foreground">Δεν έχετε προσθέσει λέξεις-κλειδιά ακόμα.</p>
                    )}
                </div>
            </CardContent>
        </Card>
    )
}


export default function ProfilePage() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <SiteLayout>
        <div className="max-w-xl mx-auto">
          <Card>
            <CardHeader className="text-center">
              <Skeleton className="h-8 w-48 mx-auto" />
              <Skeleton className="h-4 w-64 mx-auto mt-2" />
            </CardHeader>
            <CardContent className="flex flex-col items-center space-y-4">
              <Skeleton className="h-24 w-24 rounded-full" />
              <Skeleton className="h-6 w-40" />
              <Skeleton className="h-10 w-24" />
            </CardContent>
          </Card>
        </div>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <div className="max-w-xl mx-auto">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-headline">Το Προφίλ μου</CardTitle>
            <CardDescription>Δείτε τα στοιχεία του λογαριασμού σας.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center space-y-4">
            <Avatar className="h-24 w-24">
              <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${user.email}`} alt={user.email || 'User'} />
              <AvatarFallback>{user.email ? user.email.charAt(0).toUpperCase() : 'U'}</AvatarFallback>
            </Avatar>
            <p className="text-lg font-medium">{user.email}</p>
            <Button onClick={logout} variant="destructive">Αποσύνδεση</Button>
          </CardContent>
        </Card>
        
        <KeywordSubscriptionManager />

      </div>
    </SiteLayout>
  );
}
