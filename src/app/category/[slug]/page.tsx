
import { staticArticles } from '@/lib/static-news-data';
import ArticleCard from '@/components/article-card';
import { notFound } from 'next/navigation';
import { Article } from '@/types';
import { categories, categoryDisplay } from '@/lib/categories';
import { Newspaper } from 'lucide-react';
import SiteLayout from '@/components/site-layout';

type CategoryPageProps = {
  params: {
    slug: string;
  };
};

const categoryDetails: { [key: string]: { name: string, color: string } } = {};

categories.forEach(cat => {
    categoryDetails[cat.slug] = { name: cat.name, color: cat.color };
});


export async function generateMetadata({ params }: CategoryPageProps) {
  const category = categories.find(c => c.slug === params.slug);
  if (!category) {
    return { title: 'Η ΚΑΤΗΓΟΡΙΑ ΔΕΝ ΒΡΕΘΗΚΕ' };
  }
  const displayTitle = category.name;
  return {
    title: `${displayTitle} | The Newsroom`,
    description: `ΟΛΑ ΤΑ ΑΡΘΡΑ ΓΙΑ ΤΗΝ ΚΑΤΗΓΟΡΙΑ ${displayTitle}`,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const category = categories.find(c => c.slug === params.slug);

  if (!category) {
    notFound();
  }
  
  const allArticles = staticArticles;

  let articles: Article[] = allArticles
    .filter(article => article.category === category.name)
    .sort((a, b) => new Date(b.publicationDate).getTime() - new Date(a.publicationDate).getTime())
    .slice(0, 10);

  const displayCategoryName = category.name;

  return (
    <SiteLayout>
      <div>
          <div className="flex items-center mb-8">
              <Newspaper className="h-8 w-8 mr-3 text-primary" />
              <h1 className="text-4xl font-bold font-headline">{categoryDisplay[displayCategoryName] || displayCategoryName}</h1>
          </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </SiteLayout>
  );
}

export async function generateStaticParams() {
    return categories.map(category => ({
        slug: category.slug,
    }));
}
