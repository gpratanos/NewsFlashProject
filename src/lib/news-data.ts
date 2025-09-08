
import type { Article } from '@/types';
import { db } from './firebase';
import { collection, getDocs, doc, setDoc, getDoc } from 'firebase/firestore';
import { staticArticles as allArticles } from './static-news-data';


export async function getArticles(): Promise<Article[]> {
    // Return the static list directly to avoid Firestore calls during server startup/build.
    // The isFeatured status will be based on the static data.
    // The toggleFeaturedStatus function will still update Firestore, but the changes
    // will be reflected on the next build/server restart, which is a common pattern for static sites.
    return allArticles;
}


export async function getArticleById(id: string): Promise<Article | undefined> {
    const articles = await getArticles();
    return articles.find((a) => a.id === id);
}
