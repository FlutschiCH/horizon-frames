import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';

interface TradingViewWidgetProps {
  symbol?: string;
  interval?: string;
  theme?: string;
  locale?: string;
  allow_symbol_change?: boolean;
  container_id?: string;
}

const TradingViewWidget: React.FC<TradingViewWidgetProps> = ({
  symbol = 'BINANCE:BTCUSDT',
  interval = 'D',
  theme = 'dark',
  locale = 'en',
  allow_symbol_change = true,
  container_id = 'tradingview_widget_container',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
    script.type = 'text/javascript';
    script.async = true;
    script.innerHTML = JSON.stringify({
      "autosize": true,
      "symbol": symbol,
      "interval": interval,
      "timezone": "Etc/UTC",
      "theme": theme,
      "style": "1",
      "locale": locale,
      "enable_publishing": false,
      "withdateranges": true,
      "range": "YTD",
      "hide_side_toolbar": false,
      "allow_symbol_change": allow_symbol_change,
      "details": true,
      "hotlist": true,
      "calendar": true,
      "studies": [
        "STD;RSI",
        "STD;MACD",
        "STD;Stochastic"
      ],
      "container_id": container_id
    });
    if (containerRef.current) {
      containerRef.current.appendChild(script);
    }

    return () => {
      if (containerRef.current && script.parentNode) {
        containerRef.current.removeChild(script);
      }
    };
  }, [symbol, interval, theme, locale, allow_symbol_change, container_id]);

  return (
    <div className="tradingview-widget-container" ref={containerRef}>
      <div id={container_id} className="w-full h-[600px]"></div>
      <div className="tradingview-widget-copyright">
        <a href="https://www.tradingview.com/" rel="noopener nofollow" target="_blank">
          <span className="blue-text">Track all markets on TradingView</span>
        </a>
      </div>
    </div>
  );
};

export const TradingTempoPage = () => {
  const [prompt, setPrompt] = useState('');
  const [paceSuggestion, setPaceSuggestion] = useState('Awaiting prompt...');

  const handlePromptSubmit = () => {
    // Placeholder for AI logic to determine trading pace
    let newPace = 'Moderate pace. Look for consolidation.';
    if (prompt.toLowerCase().includes('volatile')) {
      newPace = 'Slow down. High volatility detected. Focus on risk management.';
    } else if (prompt.toLowerCase().includes('bullish')) {
      newPace = 'Aggressive pace. Consider long positions with tight stops.';
    } else if (prompt.toLowerCase().includes('bearish')) {
      newPace = 'Defensive pace. Look for short opportunities or hold cash.';
    }
    setPaceSuggestion(newPace);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-16rem)] p-6">
      <div className="bg-emerald-950/10 border-emerald-900/20 backdrop-blur-lg p-10 rounded-3xl max-w-7xl mx-auto text-center space-y-6 tracking-tight font-semibold w-full">
        <h1 className="text-4xl font-bold text-emerald-500 mb-4">Trading Tempo Dashboard</h1>
        <p className="text-lg text-zinc-300 leading-relaxed">Analyze market trends and get personalized trading pace suggestions.</p>

        <div className="mt-8">
          <TradingViewWidget />
        </div>

        <div className="mt-12 space-y-4">
          <h2 className="text-2xl font-bold text-emerald-500">Your Trading Pace Prompt</h2>
          <textarea
            className="w-full p-4 rounded-xl bg-emerald-900/20 border-emerald-800/20 text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 min-h-[100px]"
            placeholder="Describe current market conditions or your trading sentiment (e.g., 'Market looks volatile', 'Feeling bullish on tech stocks', 'Need a defensive strategy')..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          ></textarea>
          <Button variant="primary" className="w-full" onClick={handlePromptSubmit}>
            Get Pace Suggestion
          </Button>
        </div>

        <div className="mt-8 p-6 bg-emerald-900/20 border-emerald-800/20 rounded-xl text-left">
          <h2 className="text-xl font-bold text-emerald-500">Suggested Trading Pace:</h2>
          <p className="text-lg text-zinc-100 mt-2">{paceSuggestion}</p>
        </div>
      </div>
    </div>
  );
};
