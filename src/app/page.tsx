

import Link from 'next/link';
import { getArticles } from '@/lib/news-data';
import ArticleCard from '@/components/article-card';
import { categories } from '@/lib/categories';
import { Card } from '@/components/ui/card';
import SiteLayout from '@/components/site-layout';
import { Button } from '@/components/ui/button';
import { Facebook, Twitter, Instagram } from 'lucide-react';


const TikTokIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" {...props}>
        <path d="M448 209.9a210.1 210.1 0 0 1 -122.8-39.3V349.4A162.6 162.6 0 1 1 185 188.3V278.2a74.6 74.6 0 1 0 52.2 71.2V0l88 0a121.2 121.2 0 0 0 122.8 122.8V209.9z" />
    </svg>
);

const ViberIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" {...props}>
        <path d="M12.743 13.455s.356.03.547-.206l.374-.47c.18-.232.614-.38 1.04-.144a11.005 11.005 0 0 1 .928.593c.282.207.86.69.862.69.276.233.34.574.152.934l-.002.008a3.896 3.896 0 0 1-.777.957l-.007.005q-.401.335-.789.381a.522.522 0 0 1-.115.008 1.05 1.05 0 0 1-.335-.052l-.009-.012c-.398-.113-1.062-.394-2.219-1.004a12.917 12.917 0 0 1-1.822-1.204 9.553 9.553 0 0 1-.82-.727l-.027-.027-.028-.028-.028-.027-.027-.028a9.553 9.553 0 0 1-.727-.82A12.93 12.93 0 0 1 7.76 10.46c-.61-1.107-.891-1.77-1.004-2.17l-.012-.008a1.05 1.05 0 0 1-.051-.335.506.506 0 0 1 .007-.115q.048-.387.382-.79l.005-.007a3.888 3.888 0 0 1 .957-.777l.007-.001c.36-.188.702-.124.934.15.002.001.484.58.69.862a11.005 11.005 0 0 1 .593.929c.237.425.089.86-.144 1.04l-.47.373c-.237.192-.206.548-.206.548s.696 2.633 3.295 3.296zm-.878-7.875a.253.253 0 0 0-.256.252.253.253 0 0 0 .252.254c1.353.01 2.454.447 3.356 1.326.894.872 1.351 2.057 1.363 3.611a.253.253 0 0 0 .254.252.253.253 0 0 0 .252-.255c-.013-1.654-.517-2.996-1.516-3.97-.99-.965-2.242-1.46-3.705-1.47Zm.463 1.313a.253.253 0 0 0-.271.234.253.253 0 0 0 .234.271c.966.071 1.682.387 2.205.957.524.573.773 1.27.754 2.141a.253.253 0 0 0 .248.258.253.253 0 0 0 .258-.246c.021-.978-.276-1.827-.887-2.494-.617-.674-1.48-1.044-2.54-1.121Zm.379 1.357a.253.253 0 0 0-.266.24.253.253 0 0 0 .239.266c.436.023.73.146.93.351.198.206.32.516.343.971a.253.253 0 0 0 .264.24.253.253 0 0 0 .24-.263c-.027-.537-.18-.984-.484-1.3-.305-.314-.743-.478-1.266-.505Zm6.636-4.3c-.497-.458-2.506-1.916-6.98-1.936 0 0-5.275-.318-7.847 2.041-1.431 1.432-1.935 3.527-1.988 6.125-.053 2.597-.122 7.465 4.57 8.785h.005L7.1 20.98s-.03.815.507.981c.65.202 1.03-.418 1.65-1.086.341-.367.811-.905 1.165-1.317 3.21.27 5.678-.347 5.958-.439.648-.21 4.315-.68 4.91-5.547.616-5.017-.297-8.19-1.947-9.621Zm.544 9.262c-.504 4.064-3.478 4.32-4.026 4.496-.233.075-2.401.614-5.127.436 0 0-2.031 2.45-2.666 3.088-.099.1-.215.14-.293.12-.11-.027-.14-.156-.138-.345l.017-3.347s-.002 0 0 0c-3.97-1.102-3.738-5.246-3.693-7.415.045-2.17.453-3.947 1.664-5.143C7.8 3.132 12.28 3.426 12.28 3.426c3.784.017 5.598 1.157 6.018 1.538 1.396 1.196 2.108 4.056 1.588 8.247z" style={{fill:"#000000", strokeWidth:".0300125"}} />
    </svg>
);

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M2 22L3.41152 16.8691C2.54422 15.3639 2.08876 13.6568 2.09099 11.9196C2.08095 6.44549 6.52644 2 11.99 2C14.6417 2 17.1315 3.02806 19.0062 4.9034C19.9303 5.82266 20.6627 6.91616 21.1611 8.12054C21.6595 9.32492 21.9139 10.6162 21.9096 11.9196C21.9096 17.3832 17.4641 21.8287 12 21.8287C10.3368 21.8287 8.71374 21.4151 7.26204 20.6192L2 22ZM7.49424 18.8349L7.79675 19.0162C9.06649 19.7676 10.5146 20.1644 11.99 20.1654C16.5264 20.1654 20.2263 16.4662 20.2263 11.9291C20.2263 9.73176 19.3696 7.65554 17.8168 6.1034C17.0533 5.33553 16.1453 4.72636 15.1453 4.31101C14.1452 3.89565 13.0728 3.68232 11.99 3.68331C7.44343 3.6839 3.74476 7.38316 3.74476 11.9202C3.74476 13.4724 4.17843 14.995 5.00502 16.3055L5.19645 16.618L4.35982 19.662L7.49483 18.8354L7.49424 18.8349Z" fill="currentColor"/>
        <path fillRule="evenodd" clipRule="evenodd" d="M9.52024 7.76662C9.33885 7.35303 9.13737 7.34298 8.96603 7.34298C8.81477 7.33294 8.65288 7.33294 8.48154 7.33294C8.32083 7.33294 8.04845 7.39321 7.81684 7.64549C7.58464 7.89719 6.95007 8.49217 6.95007 9.71167C6.95007 10.9318 7.83693 12.1111 7.95805 12.2724C8.07858 12.4337 9.67149 15.0139 12.192 16.0124C14.2883 16.839 14.712 16.6777 15.1657 16.6269C15.6189 16.5767 16.6275 16.0325 16.839 15.4476C17.0405 14.8733 17.0405 14.3693 16.9802 14.2682C16.9199 14.1678 16.748 14.1069 16.5064 13.9758C16.2541 13.8552 15.0446 13.2502 14.813 13.1693C14.5808 13.0889 14.4195 13.0487 14.2582 13.2904C14.0969 13.5427 13.623 14.0969 13.4724 14.2582C13.3306 14.4195 13.1799 14.4396 12.9377 14.3185C12.686 14.1979 11.8895 13.9356 10.9418 13.0889C10.2056 12.4331 9.71167 11.6171 9.56041 11.3755C9.41979 11.1232 9.54032 10.992 9.67149 10.8709C9.78257 10.7604 9.92378 10.579 10.0449 10.4378C10.1654 10.296 10.2056 10.1855 10.2966 10.0242C10.377 9.86292 10.3368 9.71167 10.2765 9.59114C10.2157 9.48006 9.74239 8.25997 9.52024 7.76603V7.76662Z" fill="currentColor"/>
    </svg>
);

const TelegramIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 496 512" {...props}>
        <path d="M248 8C111.1 8 0 119.1 0 256s111.1 248 248 248s248-111.1 248-248S384.9 8 248 8zm122.1 168.1l-43.5 204.1c-3.5 16.5-16.3 22.3-30.8 14.2l-64-46.8l-31.1 29.9c-3.4 3.4-6.3 6.3-12.1 6.3l4.3-65.5l113.2-101.4c4.8-4.3-1.4-6.8-7.7-2.5l-140.4 88.5l-65.2-20.3c-16.5-5.2-16.5-15.7 3.4-23.4l205.1-79.6c13.7-5.3 25.1 2.5 21.3 18.1z"/>
    </svg>
);

const MessengerIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" {...props}>
        <path d="M256.55 8C116.52 8 8 110.64 8 248.57c0 72.3 29.71 134.79 78.07 177.94 8.35 7.49 11.13 19.34 7.23 29.96L55.84 499.61c-3.9 10.62 2.12 22.47 12.74 26.37 10.62 3.9 22.47-2.12 26.37-12.74l37.43-100.06c5.3-14.12 18.3-23.42 32.74-23.42 2.13 0 4.28.28 6.4.85C201.6 426.68 228.34 432 256.55 432c140.03 0 248.55-102.64 248.55-240.43C505.1 110.64 396.58 8 256.55 8zM235.3 224l-40 40-40-40 80-80 40 40-40 40zm96 0l-40 40-40-40 80-80 40 40-40 40z"/>
    </svg>
);

export default async function Home() {
  const allArticles = await getArticles();
  const recentArticles = allArticles
    .sort((a, b) => new Date(b.publicationDate).getTime() - new Date(a.publicationDate).getTime())
    .slice(0, 12);
  
  return (
    <SiteLayout>
      <div className="space-y-12">
        <div className="text-center py-12 lg:py-24">
          <div className="mb-8 flex justify-center gap-4 flex-wrap">
              <Button asChild variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                  <Link href="#" aria-label="Facebook">
                      <Facebook className="h-6 w-6" />
                  </Link>
              </Button>
              <Button asChild variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                  <Link href="#" aria-label="Twitter">
                      <Twitter className="h-6 w-6" />
                  </Link>
              </Button>
              <Button asChild variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                  <Link href="#" aria-label="Instagram">
                      <Instagram className="h-6 w-6" />
                  </Link>
              </Button>
              <Button asChild variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                  <Link href="#" aria-label="TikTok">
                      <TikTokIcon className="h-6 w-6 fill-current" />
                  </Link>
              </Button>
              <Button asChild variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                  <Link href="#" aria-label="Viber">
                      <ViberIcon className="h-6 w-6" />
                  </Link>
              </Button>
               <Button asChild variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                  <Link href="#" aria-label="WhatsApp">
                      <WhatsAppIcon className="h-6 w-6" />
                  </Link>
              </Button>
               <Button asChild variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                  <Link href="#" aria-label="Telegram">
                      <TelegramIcon className="h-6 w-6 fill-current" />
                  </Link>
              </Button>
              <Button asChild variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                  <Link href="#" aria-label="Messenger">
                      <MessengerIcon className="h-6 w-6 fill-current" />
                  </Link>
              </Button>
          </div>
          <div 
            className="relative inline-block bg-red-500 text-white p-4 border-2 border-black rounded-lg font-gloock text-8xl" 
            title="The Newsroom"
            style={{ textShadow: '2px 2px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 2px 2px 0 #000' }}
            >
            The Newsroom
          </div>
        </div>

        <section>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recentArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold font-headline tracking-tight text-center my-12">ΚΑΤΗΓΟΡΙΕΣ</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map(({ name, slug, color }) => {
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
