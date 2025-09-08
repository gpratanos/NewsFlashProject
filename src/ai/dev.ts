import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-article.ts';
import '@/ai/flows/send-notification.ts';
import '@/ai/flows/keyword-notify-flow.ts';
