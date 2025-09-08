

import { notFound } from 'next/navigation';
import Image from 'next/image';
import { getArticleById, getArticles } from '@/lib/news-data';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import SaveArticleButton from '@/components/save-article-button';
import SummarizeArticle from '@/components/summarize-article';
import { format, parseISO } from 'date-fns';
import { el } from 'date-fns/locale';
import Link from 'next/link';
import { categoryDisplay, categories as allCategories } from '@/lib/categories';
import SiteLayout from '@/components/site-layout';
import ArticleCard from '@/components/article-card';
import { Card } from '@/components/ui/card';


type ArticlePageProps = {
  params: {
    id: string;
  };
};


export async function generateMetadata({ params }: ArticlePageProps) {
  const article = await getArticleById(params.id);
  if (!article) {
    return { title: 'Το άρθρο δεν βρέθηκε' };
  }
  return {
    title: `${article.title} | The Newsroom`,
    description: article.content.substring(0, 150),
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const article = await getArticleById(params.id);

  if (!article) {
    notFound();
  }
  
  const allArticles = await getArticles();
  const relatedArticles = allArticles
    .filter(a => a.category === article.category && a.id !== article.id)
    .sort((a, b) => new Date(b.publicationDate).getTime() - new Date(a.publicationDate).getTime())
    .slice(0, 4);

  const translatedCategory = categoryDisplay[article.category] || article.category;
  const publicationDate = parseISO(article.publicationDate);
  const formattedDate = format(publicationDate, 'd MMMM yyyy', { locale: el });
  
  // Reverted to show only the first paragraph or a snippet
  const summary = article.content.split('\n')[0];

  return (
    <SiteLayout>
      <div className="max-w-4xl mx-auto">
        <article>
          <div className="relative h-[300px] md:h-[500px] w-full mb-8">
            <Image
              src={article.imageUrl}
              alt={article.title}
              fill
              className="object-cover rounded-lg"
              priority
              data-ai-hint={article.dataAiHint}
            />
          </div>

          <div className="mb-6">
            <Badge variant="destructive" className="bg-red-500 text-white">{translatedCategory}</Badge>
            <h1 className="mt-2 text-4xl md:text-5xl font-bold tracking-tight font-headline">{article.title}</h1>
            <div className="mt-4 flex items-center space-x-4 text-sm text-muted-foreground">
              <span>Από {article.author}</span>
              <Separator orientation="vertical" className="h-4 bg-muted" />
              <span>{formattedDate}</span>
            </div>
          </div>
          
          <div className="flex justify-end gap-2 mb-8">
            <SummarizeArticle articleContent={article.content} />
            <SaveArticleButton articleId={article.id} />
          </div>
          
          <Separator />

          <div className="prose prose-lg dark:prose-invert max-w-none mt-8">
            <p>{summary}</p>
            <p className="mt-8 pt-4 border-t">
              <Link href={article.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline not-prose">
                Διαβάστε το πρωτότυπο άρθρο στο {article.sourceName}
              </Link>
            </p>
          </div>
        </article>

        {relatedArticles.length > 0 && (
          <section className="mt-16">
            <Separator />
            <h2 className="text-3xl font-bold font-headline tracking-tight text-center my-8">Σχετικά Άρθρα</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {relatedArticles.map((relatedArticle) => (
                <ArticleCard key={relatedArticle.id} article={relatedArticle} />
              ))}
            </div>
          </section>
        )}
        
        <section className="mt-16">
           <Separator />
           <h2 className="text-3xl font-bold font-headline tracking-tight text-center my-8">Ολες οι Κατηγορίες</h2>
           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {allCategories.map(({ name, slug, color }) => {
              const href = slug.startsWith('/') ? slug : `/category/${slug}`;
              return (
              <Link key={slug} href={href} className="block group">
                <Card 
                  className="p-4 flex flex-col items-center justify-center text-center h-full transition-all duration-200 hover:shadow-lg hover:-translate-y-1"
                  style={{ backgroundColor: color, border: 'none' }}
                >
                    <span className="text-sm font-semibold text-black/80">{name}</span>
                </Card>
              </Link>
            )})}
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}
