import React from 'react';

export const AboutPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-16rem)] p-6">
                        <div className="bg-emerald-950/10 border-emerald-900/20 backdrop-blur-lg p-10 rounded-3xl max-w-4xl mx-auto text-center space-y-6 tracking-tight font-semibold">
                                <h1 className="text-4xl font-bold text-emerald-500 mb-4">About my-trade-tempo</h1>
                                <p className="text-lg text-zinc-300 leading-relaxed">my-trade-tempo is an innovative platform designed to empower traders with intelligent pace management. By integrating real-time TradingView data with user prompts, we provide personalized insights to help you optimize your trading strategy and maintain a balanced approach.</p>
                                <p className="text-lg text-zinc-300 leading-relaxed">Our mission is to enhance trading discipline and efficiency, ensuring you stay 'in tempo' with the market. We believe in smart, informed trading, driven by cutting-edge tools and a deep understanding of individual trader needs.</p>
      </div>
    </div>
  );
};
