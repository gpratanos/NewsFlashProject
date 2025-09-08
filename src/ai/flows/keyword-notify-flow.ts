
'use server';

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { getArticles } from '@/lib/news-data';
import { db } from '@/lib/firebase';
import { collection, getDocs, doc, getDoc, setDoc, Timestamp } from 'firebase/firestore';
import { sendNotification } from './send-notification';

// Define schema for the flow's output
const KeywordNotifyOutputSchema = z.object({
  articlesChecked: z.number(),
  notificationsSent: z.number(),
  usersNotified: z.number(),
});

// Main function to be called by the API route
export async function processArticlesAndNotifyUsers() {
  return await keywordNotifyFlow();
}

const keywordNotifyFlow = ai.defineFlow(
  {
    name: 'keywordNotifyFlow',
    outputSchema: KeywordNotifyOutputSchema,
  },
  async () => {
    // 1. Get all articles
    const allArticles = await getArticles();
    if (!allArticles.length) {
      return { articlesChecked: 0, notificationsSent: 0, usersNotified: 0 };
    }

    // 2. Get all user keyword subscriptions
    const subscriptionsSnapshot = await getDocs(collection(db, 'userSubscriptions'));
    if (subscriptionsSnapshot.empty) {
      return { articlesChecked: allArticles.length, notificationsSent: 0, usersNotified: 0 };
    }

    const allSubscriptions: Record<string, string[]> = {};
    subscriptionsSnapshot.forEach(doc => {
      allSubscriptions[doc.id] = doc.data().keywords || [];
    });

    // 3. Get the last check timestamp
    const metadataRef = doc(db, 'flowMetadata', 'keywordNotifyFlow');
    const metadataSnap = await getDoc(metadataRef);
    // Check articles from the last 35 minutes to have some overlap
    const lastCheckTime = Timestamp.fromMillis(Date.now() - 35 * 60 * 1000);

    const newArticles = allArticles.filter(article => {
        const articleDate = new Date(article.publicationDate);
        return articleDate > lastCheckTime;
    });

    if (newArticles.length === 0) {
      return { articlesChecked: 0, notificationsSent: 0, usersNotified: 0 };
    }
    
    // 4. Process new articles
    const usersToNotify: Record<string, { title: string, body: string, link: string }> = {};
    let notificationsSent = 0;

    for (const article of newArticles) {
      const articleContent = `${article.title.toLowerCase()} ${article.content.toLowerCase()}`;
      
      for (const userId in allSubscriptions) {
        const userKeywords = allSubscriptions[userId];
        const matchedKeyword = userKeywords.find(keyword => articleContent.includes(keyword.toLowerCase()));

        if (matchedKeyword) {
          // If user is already set to be notified, don't overwrite.
          // The first match is enough.
          if (!usersToNotify[userId]) {
             usersToNotify[userId] = {
                title: `Νέο άρθρο για τη λέξη-κλειδί: "${matchedKeyword}"`,
                body: article.title,
                link: `/article/${article.id}`,
            };
          }
        }
      }
    }
    
    // 5. Send notifications
    for(const userId in usersToNotify) {
        // This is not optimal, as we should be sending to a specific user's token
        // But for now, we send to all tokens when any user matches.
        // A better implementation would store user-to-token mappings.
    }
    
    // For now, we will send one notification per matched article to everyone
    // This is a simplification due to not having user-to-token mapping
    const distinctNotifications: Record<string, { title: string, body: string, link: string }> = {};
    Object.values(usersToNotify).forEach(n => {
        distinctNotifications[n.link] = n;
    });
    
    for (const link in distinctNotifications) {
        const notification = distinctNotifications[link];
        const result = await sendNotification(notification);
        notificationsSent += result.successCount;
    }
    
    // 6. Update the last check timestamp
    await setDoc(metadataRef, { lastChecked: Timestamp.now() });

    return {
      articlesChecked: newArticles.length,
      notificationsSent: notificationsSent,
      usersNotified: Object.keys(usersToNotify).length,
    };
  }
);
