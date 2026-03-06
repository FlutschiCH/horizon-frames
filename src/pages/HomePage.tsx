import React from 'react';
import { Button } from '@/components/ui/button';

export const HomePage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-16rem)] p-6">
            <div className="bg-white/5 border-white/10 backdrop-blur-md p-10 rounded-3xl max-w-4xl mx-auto text-center space-y-8 tracking-tighter font-bold">
                <h1 className="text-5xl font-bold text-zinc-100 mb-4">Experience Effortless Style with AuraBoutique</h1>
                <p className="text-lg text-zinc-300 leading-relaxed">Discover our curated collection of modern, minimalist apparel designed for the discerning individual. Shop with ease and elevate your wardrobe.</p>
        
                <div className="space-y-6 mt-8">
          <h2 className="text-3xl font-bold text-zinc-100">Shop Our Latest Collection</h2>
          <p className="text-zinc-300">Browse our new arrivals and timeless essentials.</p>
          <Button className="mt-6" variant="primary">Explore Products</Button>
        </div>

        <div className="space-y-6 mt-12">
          <h2 className="text-3xl font-bold text-zinc-100">Why Choose AuraBoutique?</h2>
          <p className="text-zinc-300">We focus on quality, sustainability, and design that lasts.</p>
          <Button className="mt-6" variant="secondary">Learn More About Us</Button>
        </div>
      </div>
    </div>
  );
};
