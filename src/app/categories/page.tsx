
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Newspaper } from 'lucide-react';
import { categories as allCategories } from '@/lib/categories';
import SiteLayout from '@/components/site-layout';


export default function CategoriesPage() {
  const categories = allCategories;

  return (
    <SiteLayout>
      <div className="max-w-4xl mx-auto">
          <div className="flex items-center mb-8">
              <Newspaper className="h-8 w-8 mr-3 text-primary" />
              <h1 className="text-4xl font-bold font-headline">ΚΑΤΗΓΟΡΙΕΣ</h1>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map(({name, slug, color}) => {
                   const href = slug.startsWith('/') ? slug : `/category/${slug}`;
                   return (
                      <Link key={slug} href={href}>
                          <Card 
                              className="p-6 flex justify-between items-center hover:shadow-lg transition-all duration-200"
                              style={{ backgroundColor: color, border: 'none' }}
                          >
                              <span className="text-xl font-semibold text-black/80">{name}</span>
                          </Card>
                      </Link>
                   )
              })}
          </div>
      </div>
    </SiteLayout>
  );
}
