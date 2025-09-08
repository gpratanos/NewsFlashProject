
'use client';

import { useSearchParams } from 'next/navigation';
import { staticArticles } from '@/lib/static-news-data';
import ArticleCard from '@/components/article-card';
import { Suspense } from 'react';
import { Search } from 'lucide-react';
import SiteLayout from '@/components/site-layout';

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q');

  const filteredArticles = query
    ? staticArticles.filter(
        article =>
          article.title.toLowerCase().includes(query.toLowerCase()) ||
          article.content.toLowerCase().includes(query.toLowerCase())
      )
    : [];
  
  return (
    <div>
      <div className="flex items-center mb-8">
        <Search className="h-8 w-8 mr-3 text-primary" />
        <h1 className="text-4xl font-bold font-headline">
          Αποτελέσματα Αναζήτησης {query && <span className="text-muted-foreground/80">για &quot;{query}&quot;</span>}
        </h1>
      </div>

      {filteredArticles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredArticles.map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
           <Search className="mx-auto h-12 w-12 text-muted-foreground" />
          <h2 className="mt-4 text-xl font-semibold">Δεν βρέθηκαν αποτελέσματα</h2>
          <p className="mt-2 text-muted-foreground">
            Δεν μπορέσαμε να βρούμε άρθρα που να ταιριάζουν με την αναζήτησή σας. Δοκιμάστε μια άλλη λέξη-κλειδί.
          </p>
        </div>
      )}
    </div>
  );
}


export default function SearchPage() {
    return (
      <SiteLayout>
        <Suspense fallback={<div>Φόρτωση...</div>}>
            <SearchResults />
        </Suspense>
      </SiteLayout>
    )
}
