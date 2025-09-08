'use client';

import { Bookmark, BookmarkCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSavedArticles } from '@/hooks/use-saved-articles';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface SaveArticleButtonProps {
  articleId: string;
}

export default function SaveArticleButton({ articleId }: SaveArticleButtonProps) {
  const { isLoaded, isArticleSaved, toggleSaveArticle } = useSavedArticles();

  if (!isLoaded) {
    return (
      <Button variant="ghost" size="icon" disabled className="rounded-full">
        <Bookmark className="h-5 w-5" />
      </Button>
    );
  }
  
  const saved = isArticleSaved(articleId);

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => toggleSaveArticle(articleId)}
            className="rounded-full"
            aria-label={saved ? 'Κατάργηση αποθήκευσης άρθρου' : 'Αποθήκευση άρθρου'}
          >
            {saved ? (
              <BookmarkCheck className="h-5 w-5 text-secondary" />
            ) : (
              <Bookmark className="h-5 w-5" />
            )}
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>{saved ? 'Αποθηκεύτηκε για αργότερα' : 'Αποθήκευση για αργότερα'}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
