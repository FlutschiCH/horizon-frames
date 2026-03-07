import React from 'react';
import { Button } from '@/components/ui/button';

export const HomePage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-16rem)] p-6">
                        <div className="bg-emerald-950/10 border-emerald-900/20 backdrop-blur-lg p-10 rounded-3xl max-w-4xl mx-auto text-center space-y-8 tracking-tight font-semibold">
                                <h1 className="text-5xl font-bold text-emerald-500 mb-4">my-trade-tempo: Manage Your Trading Pace</h1>
                                <p className="text-lg text-zinc-300 leading-relaxed">An interactive TradingView tool to manage your trading pace via user prompts. Get real-time insights and tailored suggestions.</p>
        
                                <div className="space-y-6 mt-8">
          <h2 className="text-3xl font-bold text-emerald-500">Interactive Trading Pace Management</h2>
          <p className="text-zinc-300">Utilize TradingView charts and AI-driven prompts to optimize your trading decisions.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-6">
            <Button className="w-full sm:w-auto" variant="primary">Launch Trading Tempo</Button>
            <Button className="w-full sm:w-auto" variant="secondary">Learn More</Button>
          </div>
        </div>

                <div className="space-y-6 mt-12">
          <h2 className="text-3xl font-bold text-emerald-500">Personalized Trading Insights</h2>
          <p className="text-zinc-300">Receive tailored recommendations based on your input and market conditions.</p>
          <Button className="mt-6" variant="secondary">Get Started</Button>
        </div>
      </div>
    </div>
  );
};
