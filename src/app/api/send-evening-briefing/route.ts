
import { sendNotification } from '@/ai/flows/send-notification';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const result = await sendNotification({
      title: 'The Newsroom',
      body: 'Καλησπέρα, αυτά είναι όσα έχουν συμβεί μέχρι τώρα, σήμερα',
      link: '/',
    });
    return NextResponse.json({
      message: 'Evening briefing notifications sent successfully.',
      successCount: result.successCount,
      failureCount: result.failureCount,
    });
  } catch (error: any) {
    console.error('Failed to send evening briefing:', error);
    return NextResponse.json(
      { error: 'Failed to send evening briefing', details: error.message },
      { status: 500 }
    );
  }
}
