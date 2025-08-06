# VibeCode Base Pay

A futuristic Next.js application that fetches Farcaster feeds, generates AI tweets in the user's style, and monetizes access through Base Pay.

## Features

- 🚀 **Futuristic Pixelated UI** with dark/light mode
- 🔗 **Farcaster Integration** using Embed AI SDK
- 🤖 **AI Tweet Generation** with OpenAI GPT-4o-mini
- 💰 **Base Pay Integration** for content monetization
- ⚡ **Next.js Edge Functions** for server-side processing

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Copy `.env.example` to `.env.local` and fill in your API keys:

```bash
cp .env.example .env.local
```

Required environment variables:
- `OPENAI_API_KEY`: Your OpenAI API key from https://platform.openai.com/
- `EMBED_API_KEY`: Your Embed AI API key from https://getembed.ai/
- `NEXT_PUBLIC_BASE_TESTNET`: Set to `true` for testnet, `false` for mainnet

### 3. Run the Application

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## How It Works

1. **Input Farcaster ID**: Enter a Farcaster user ID to fetch their feed
2. **AI Processing**: The app fetches the feed using Embed AI and generates a tweet in the user's style with OpenAI
3. **Payment Gate**: Generated tweet is hidden behind a paywall
4. **Base Pay**: Users pay $0.20 USDC through Base Pay to access the content
5. **Content Unlock**: After successful payment, the AI-generated tweet is revealed

## Architecture

- **Frontend**: Next.js with TypeScript and Tailwind CSS
- **Styling**: Custom pixel art theme with neon colors and animations
- **APIs**: 
  - `/api/feed` - Fetches Farcaster feed using Embed AI
  - `/api/generate-content` - Generates AI content using OpenAI
- **Payment**: Base Pay integration for secure cryptocurrency payments
- **Theme**: Dark/light mode support with next-themes

## Key Components

- `BasePayButton`: Official Base Pay UI component for USDC payments
- `ThemeToggle`: Dark/light mode switcher
- `ThemeProvider`: Theme management wrapper

## Technologies

- [Next.js](https://nextjs.org/) - React framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Embed AI SDK](https://docs.getembed.ai/) - Farcaster feed integration
- [OpenAI API](https://platform.openai.com/) - AI content generation
- [Base Pay](https://docs.base.org/base-account/) - Cryptocurrency payments
- [next-themes](https://github.com/pacocoursey/next-themes) - Theme management

## Development

Build for production:
```bash
npm run build
```

Start production server:
```bash
npm start
```

## Payment Configuration

The app is configured to use Base testnet by default. To use mainnet:
1. Set `NEXT_PUBLIC_BASE_TESTNET=false` in your environment variables
2. Update the recipient address in `src/app/page.tsx` to your mainnet address
3. Test thoroughly before deploying to production

## Customization

- **Payment Amount**: Modify the `amount` in the `handlePayment` function (amount is in USD)
- **Recipient Address**: Update the `recipientAddress` in the main page
- **AI Model**: Currently using `gpt-4o-mini` - change in `/api/generate-content/route.ts`
- **Feed Template**: Uses `feed_390` template - modify in `/api/feed/route.ts`
- **Theme Colors**: Customize colors in `tailwind.config.js` and `globals.css`
