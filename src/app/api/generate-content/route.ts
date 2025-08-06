import OpenAI from 'openai';
import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'edge';

export async function POST(request: NextRequest) {
  const { feedData } = await request.json();

  if (!feedData || !Array.isArray(feedData)) {
    return NextResponse.json({ error: 'Feed data is required' }, { status: 400 });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: 'OpenAI API key not configured' }, { status: 500 });
  }

  try {
    const openai = new OpenAI({
      apiKey: apiKey,
    });

    const feedContent = feedData.map(item => 
      typeof item === 'string' ? item : JSON.stringify(item)
    ).join('\n\n');

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are a creative tweet generator. Based on the provided Farcaster feed content, create an original tweet that captures the style, tone, and themes of the feed. The tweet should be engaging, authentic, and feel like it could have been written by the same person whose feed was analyzed. Keep it under 280 characters and make it worth paying for."
        },
        {
          role: "user",
          content: `Based on this Farcaster feed content, generate a tweet in the same style:\n\n${feedContent}`
        }
      ],
      max_tokens: 100,
      temperature: 0.8,
    });

    const generatedContent = response.choices[0]?.message?.content;

    if (!generatedContent) {
      return NextResponse.json({ error: 'Failed to generate content' }, { status: 500 });
    }

    return NextResponse.json({ content: generatedContent });
  } catch (error) {
    console.error('Error generating content:', error);
    return NextResponse.json(
      { error: 'Failed to generate content' },
      { status: 500 }
    );
  }
}