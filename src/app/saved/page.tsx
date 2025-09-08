
'use client';

import { useSavedArticles } from '@/hooks/use-saved-articles';
import { staticArticles } from '@/lib/static-news-data';
import ArticleCard from '@/components/article-card';
import { Skeleton } from '@/components/ui/skeleton';
import { Bookmark } from 'lucide-react';
import SiteLayout from '@/components/site-layout';
import { useAuth } from '@/context/auth-context';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function SavedArticlesPage() {
  const { user, loading: authLoading } = useAuth();
  const { savedArticleIds, isLoaded: articlesLoaded } = useSavedArticles();
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace('/login?redirect=/saved');
    }
  }, [user, authLoading, router]);
  
  const savedArticles = staticArticles.filter(article => savedArticleIds.includes(article.id));
  const isLoaded = articlesLoaded && !authLoading;

  if (!isLoaded && authLoading) {
     return (
      <SiteLayout>
        <div>
          <div className="flex items-center mb-8">
            <Bookmark className="h-8 w-8 mr-3 text-primary" />
            <h1 className="text-4xl font-bold font-headline">Αποθηκευμένα Άρθρα</h1>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="h-48 w-full" />
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
              </div>
            ))}
          </div>
        </div>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <div>
        <div className="flex items-center mb-8">
          <Bookmark className="h-8 w-8 mr-3 text-primary" />
          <h1 className="text-4xl font-bold font-headline">Αποθηκευμένα Άρθρα</h1>
        </div>

        {isLoaded && savedArticles.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {savedArticles.map(article => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        )}
        
        {isLoaded && savedArticles.length === 0 && (
          <div className="text-center py-16 border-2 border-dashed rounded-lg">
            <Bookmark className="mx-auto h-12 w-12 text-muted-foreground" />
            <h2 className="mt-4 text-xl font-semibold">Δεν υπάρχουν αποθηκευμένα άρθρα</h2>
            <p className="mt-2 text-muted-foreground">
              Δεν έχετε αποθηκεύσει κανένα άρθρο ακόμα. Κάντε κλικ στο εικονίδιο σελιδοδείκτη για να αποθηκεύσετε ένα για αργότερα.
            </p>
          </div>
        )}
      </div>
    </SiteLayout>
  );
}
