'use client';

import { useState } from 'react';
import { summarizeArticle, SummarizeArticleOutput } from '@/ai/flows/summarize-article';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from './ui/skeleton';

interface SummarizeArticleProps {
  articleContent: string;
}

export default function SummarizeArticle({ articleContent }: SummarizeArticleProps) {
  const [summary, setSummary] = useState<SummarizeArticleOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const handleSummarize = async () => {
    if (summary) {
      setIsOpen(true);
      return;
    }
    
    setIsLoading(true);
    setIsOpen(true);

    try {
      const result = await summarizeArticle({ articleContent });
      setSummary(result);
    } catch (error) {
      console.error('Failed to summarize article:', error);
      toast({
        variant: 'destructive',
        title: 'Σφάλμα',
        description: 'Δεν ήταν δυνατή η δημιουργία περίληψης. Παρακαλώ δοκιμάστε ξανά αργότερα.',
      });
      setIsOpen(false);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button onClick={handleSummarize}>
          <Sparkles className="mr-2 h-4 w-4" />
          Σύνοψη με AI
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle className="flex items-center text-2xl font-headline">
            <Sparkles className="mr-3 h-6 w-6 text-secondary" />
            Περίληψη με Τεχνητή Νοημοσύνη
          </DialogTitle>
          <DialogDescription>
            Αυτή η σύνοψη δημιουργήθηκε από AI και ενδέχεται να μην είναι τέλεια.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          {isLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ) : (
            <p className="text-foreground/90 leading-relaxed">{summary?.summary}</p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
