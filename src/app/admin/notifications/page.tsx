
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { sendNotification } from '@/ai/flows/send-notification';

export default function NotificationsPage() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !body) {
      toast({
        variant: "destructive",
        title: "Σφάλμα",
        description: "Παρακαλώ συμπληρώστε και τα δύο πεδία.",
      });
      return;
    }

    setIsLoading(true);
    try {
      const result = await sendNotification({ title, body });
      toast({
        title: "Επιτυχία",
        description: `Η ειδοποίηση στάλθηκε. ${result.successCount} επιτυχείς αποστολές, ${result.failureCount} αποτυχίες.`,
      });
      setTitle('');
      setBody('');
    } catch (error: any) {
      console.error('Failed to send notification', error);
      toast({
        variant: "destructive",
        title: "Σφάλμα Αποστολής",
        description: error.message || "Δεν ήταν δυνατή η αποστολή της ειδοποίησης.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Αποστολή Ειδοποίησης Push</CardTitle>
        <CardDescription>
          Στείλτε μια ειδοποίηση σε όλους τους εγγεγραμμένους χρήστες.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Τίτλος</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Εισαγάγετε τον τίτλο της ειδοποίησης"
              disabled={isLoading}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="body">Μήνυμα</Label>
            <Textarea
              id="body"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Εισαγάγετε το κυρίως κείμενο της ειδοποίησης"
              disabled={isLoading}
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" disabled={isLoading}>
            {isLoading ? 'Αποστολή...' : 'Αποστολή Ειδοποίησης'}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
