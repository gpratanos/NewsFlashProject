
'use server';

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import * as admin from 'firebase-admin';
import { getApps, initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getMessaging } from 'firebase-admin/messaging';

// Initialize Firebase Admin SDK
if (!getApps().length) {
    // Check if the service account key is available in environment variables
    const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT 
        ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)
        : undefined;

    if (!serviceAccount) {
        console.log('FIREBASE_SERVICE_ACCOUNT env var not set, using default application credentials');
    }

    initializeApp({
        credential: serviceAccount ? cert(serviceAccount) : undefined
    });
}

const db = getFirestore();
const messaging = getMessaging();

const SendNotificationInputSchema = z.object({
  title: z.string().describe('The title of the notification.'),
  body: z.string().describe('The body of the notification.'),
  link: z.string().optional().describe('The URL to open when the notification is clicked.'),
});

export type SendNotificationInput = z.infer<typeof SendNotificationInputSchema>;

const SendNotificationOutputSchema = z.object({
  successCount: z.number().describe('The number of messages that were sent successfully.'),
  failureCount: z.number().describe('The number of messages that could not be sent.'),
});

export type SendNotificationOutput = z.infer<typeof SendNotificationOutputSchema>;


export async function sendNotification(input: SendNotificationInput): Promise<SendNotificationOutput> {
  return sendNotificationFlow(input);
}


const sendNotificationFlow = ai.defineFlow(
  {
    name: 'sendNotificationFlow',
    inputSchema: SendNotificationInputSchema,
    outputSchema: SendNotificationOutputSchema,
  },
  async ({ title, body, link }) => {
    try {
        const tokensSnapshot = await db.collection('fcmTokens').get();
        const tokens = tokensSnapshot.docs.map(doc => doc.id);

        if (tokens.length === 0) {
            console.log('No FCM tokens found.');
            return { successCount: 0, failureCount: 0 };
        }

        const message = {
            notification: { title, body },
            webpush: {
                fcmOptions: {
                    link: link || process.env.NEXT_PUBLIC_FIREBASE_APP_URL || '/',
                },
            },
            tokens: tokens,
        };

        const response = await messaging.sendEachForMulticast(message as any);
        console.log(`${response.successCount} messages were sent successfully`);
        
        return {
            successCount: response.successCount,
            failureCount: response.failureCount,
        };
    } catch (error) {
        console.error('Error sending notification:', error);
        throw new Error('Failed to send notification.');
    }
  }
);
