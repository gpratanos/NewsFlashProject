
import { getArticles } from '@/lib/news-data';
import ArticleCard from '@/components/article-card';
import { Rss } from 'lucide-react';
import SiteLayout from '@/components/site-layout';

export default async function FeedPage() {
  const allArticles = await getArticles();
  const sortedArticles = [...allArticles].sort((a, b) => 
    new Date(b.publicationDate).getTime() - new Date(a.publicationDate).getTime()
  ).slice(0, 18);

  return (
    <SiteLayout>
      <div>
        <div className="flex items-center mb-8">
          <Rss className="h-8 w-8 mr-3 text-primary" />
          <h1 className="text-4xl font-bold font-headline">Ροή Ειδήσεων</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {sortedArticles.map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </SiteLayout>
  );
}
