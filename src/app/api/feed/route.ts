import { getClient } from '@embed-ai/sdk';
import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'edge';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');

  if (!userId) {
    return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
  }

  const apiKey = process.env.EMBED_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: 'Embed API key not configured' }, { status: 500 });
  }

  try {
    const client = getClient(apiKey);
    
    const feed = await client.feed.byUserId(userId, "feed_390", { top_k: 10 });

    return NextResponse.json({ feed });
  } catch (error) {
    console.error('Error fetching feed:', error);
    return NextResponse.json(
      { error: 'Failed to fetch feed' },
      { status: 500 }
    );
  }
}