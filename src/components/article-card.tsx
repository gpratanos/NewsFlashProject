
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import SaveArticleButton from './save-article-button';
import type { Article } from '@/types';
import { format, parseISO } from 'date-fns';
import { el } from 'date-fns/locale';
import { categoryDisplay } from '@/lib/categories';

interface ArticleCardProps {
  article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  const displayCategory = categoryDisplay[article.category] || article.category;
  const articlePath = `/article/${article.id}`;
  
  const publicationDate = parseISO(article.publicationDate);
  const formattedDate = format(publicationDate, 'd MMMM yyyy', { locale: el });

  return (
    <Card className="flex flex-col overflow-hidden h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border-0 shadow-none bg-white">
      <Link href={articlePath} className="flex-grow flex flex-col group">
        <CardHeader className="p-0">
          <div className="relative h-48 w-full">
            <Image
              src={article.imageUrl}
              alt={article.title}
              fill
              className="object-cover rounded-lg"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              data-ai-hint={article.dataAiHint}
            />
          </div>
        </CardHeader>
        <CardContent className="p-4 flex-grow">
          <Badge variant="destructive" className="mb-2 bg-red-500 text-white">{displayCategory}</Badge>
          <CardTitle className="text-lg leading-tight font-headline group-hover:underline">{article.title}</CardTitle>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex justify-between items-center mt-auto">
            <div className="text-xs text-muted-foreground">
                <p>{article.author}</p>
                <p>{formattedDate}</p>
            </div>
            {/* The div wrapper with stopPropagation is needed to prevent the Link click event */}
            <div onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
              <SaveArticleButton articleId={article.id} />
            </div>
        </CardFooter>
      </Link>
    </Card>
  );
}
