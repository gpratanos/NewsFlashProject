
import { sendNotification } from '@/ai/flows/send-notification';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const result = await sendNotification({
      title: 'The Newsroom',
      body: 'Καλημέρα, αυτές είναι οι κύριες ειδήσεις για να αρχίσεις την ημέρα σου',
      link: '/',
    });
    return NextResponse.json({
      message: 'Daily briefing notifications sent successfully.',
      successCount: result.successCount,
      failureCount: result.failureCount,
    });
  } catch (error: any) {
    console.error('Failed to send daily briefing:', error);
    return NextResponse.json(
      { error: 'Failed to send daily briefing', details: error.message },
      { status: 500 }
    );
  }
}
