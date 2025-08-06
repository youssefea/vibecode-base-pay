'use client';

import { useState } from 'react';
import { BasePayButton } from '@base-org/account-ui/react';
import { pay } from '@base-org/account';
import { ThemeToggle } from '@/components/theme-toggle';

export default function Home() {
  const [farcasterId, setFarcasterId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [, setFeedData] = useState(null);
  const [generatedContent, setGeneratedContent] = useState('');
  const [hasAccess, setHasAccess] = useState(false);
  const [error, setError] = useState('');
  const [paymentError, setPaymentError] = useState('');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  const handlePayment = async () => {
    setPaymentError('');
    setIsProcessingPayment(true);

    try {
      const paymentResult = await pay({
        amount: '0.20',
        to: '0x2211d1D0020DAEA8039E46Cf1367962070d77DA9',
        testnet: process.env.NEXT_PUBLIC_BASE_TESTNET === 'true'
      });

      console.log('Payment initiated:', paymentResult);

      // For now, assume payment is successful immediately after the pay function resolves
      // In a real implementation, you'd want to wait for blockchain confirmation
      setHasAccess(true);
      setIsProcessingPayment(false);

    } catch (err) {
      console.error('Payment failed:', err);
      setPaymentError('Payment failed. Please try again.');
      setIsProcessingPayment(false);
    }
  };

  const fetchFeedAndGenerate = async () => {
    if (!farcasterId.trim()) {
      setError('Please enter a Farcaster ID');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const feedResponse = await fetch(`/api/feed?userId=${encodeURIComponent(farcasterId)}`);
      const feedResult = await feedResponse.json();

      if (!feedResponse.ok) {
        throw new Error(feedResult.error || 'Failed to fetch feed');
      }

      setFeedData(feedResult.feed);

      const contentResponse = await fetch('/api/generate-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ feedData: feedResult.feed })
      });

      const contentResult = await contentResponse.json();

      if (!contentResponse.ok) {
        throw new Error(contentResult.error || 'Failed to generate content');
      }

      setGeneratedContent(contentResult.content);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <div className="min-h-screen bg-pixel-grid">
      <header className="flex justify-between items-center p-6">
        <h1 className="text-3xl font-bold text-neon-cyan neon-glow font-pixel">
          VibeCode Base Pay
        </h1>
        <ThemeToggle />
      </header>

      <main className="container mx-auto px-6 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="pixel-border bg-gray-900/50 dark:bg-gray-800/50 p-8 mb-8">
            <h2 className="text-2xl font-bold mb-6 text-center text-neon-pink">
              Generate AI Tweets from Farcaster Feeds
            </h2>
            
            <div className="space-y-6">
              <div>
                <label htmlFor="farcaster-id" className="block text-sm font-bold mb-2 text-neon-green">
                  Farcaster User ID
                </label>
                <input
                  id="farcaster-id"
                  type="text"
                  value={farcasterId}
                  onChange={(e) => setFarcasterId(e.target.value)}
                  placeholder="Enter Farcaster user ID..."
                  className="w-full px-4 py-2 pixel-border bg-black/50 text-white placeholder-gray-400 font-mono"
                />
              </div>

              <button
                onClick={fetchFeedAndGenerate}
                disabled={isLoading}
                className="pixel-button bg-neon-cyan hover:bg-cyan-400 text-black w-full py-3 disabled:opacity-50"
              >
                {isLoading ? 'Processing...' : 'Generate Content'}
              </button>

              {error && (
                <div className="pixel-border bg-red-900/20 p-4 text-red-400">
                  {error}
                </div>
              )}
            </div>
          </div>

          {generatedContent && (
            <div className="pixel-border bg-gray-900/50 dark:bg-gray-800/50 p-8">
              <h3 className="text-xl font-bold mb-4 text-neon-pink">
                Generated Tweet
              </h3>
              
              {hasAccess ? (
                <div className="prose prose-invert max-w-none">
                  <div className="pixel-border bg-green-900/20 p-6 text-green-100 font-mono text-lg leading-relaxed">
                    📱 {generatedContent}
                  </div>
                  <p className="text-xs text-gray-400 mt-2 text-center">
                    AI-generated tweet in the style of the Farcaster feed
                  </p>
                </div>
              ) : (
                <div>
                  <div className="mt-6 text-center">
                    <div className="pixel-border bg-yellow-900/20 p-4 mb-6">
                      <h4 className="text-lg font-bold text-yellow-400 mb-2">
                        🔒 Premium Tweet Generated
                      </h4>
                      <p className="text-yellow-200 text-sm">
                        We&apos;ve generated an AI tweet in the style of this Farcaster user&apos;s feed.
                      </p>
                      <p className="text-yellow-200 text-sm mt-2">
                        Pay $0.20 USDC to unlock and see the generated content.
                      </p>
                    </div>
                    
                    <div className="flex flex-col items-center gap-4">
                      <BasePayButton
                        colorScheme="dark"
                        onClick={!isProcessingPayment ? handlePayment : undefined}
                      />
                      
                      {isProcessingPayment && (
                        <div className="pixel-border bg-blue-900/20 p-4 text-blue-400 flex items-center gap-2">
                          <div className="animate-spin w-4 h-4 border-2 border-blue-400 border-t-transparent rounded-full"></div>
                          Processing payment...
                        </div>
                      )}
                      
                      {paymentError && (
                        <p className="text-red-500 text-sm pixel-border bg-red-900/20 px-4 py-2">
                          {paymentError}
                        </p>
                      )}
                      
                      <p className="text-xs text-gray-400 text-center max-w-xs">
                        Secure payment powered by Base Pay. Amount: $0.20 USDC
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      <footer className="text-center py-8 text-gray-400 text-sm">
        <p>Powered by Embed AI, OpenAI, and Base Pay</p>
      </footer>
    </div>
  );
}
