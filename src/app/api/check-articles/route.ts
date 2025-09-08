
import { NextResponse } from 'next/server';
import { processArticlesAndNotifyUsers } from '@/ai/flows/keyword-notify-flow';

export const dynamic = 'force-dynamic'; // force dynamic runtime

export async function GET() {
  try {
    console.log('Checking articles for keywords...');
    const result = await processArticlesAndNotifyUsers();
    console.log('Article check complete.', result);
    
    return NextResponse.json({
      message: 'Keyword check completed successfully.',
      ...result,
    });
  } catch (error: any) {
    console.error('Failed to process articles for keywords:', error);
    return NextResponse.json(
      { error: 'Failed to process articles for keywords', details: error.message },
      { status: 500 }
    );
  }
}
