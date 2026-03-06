import React from 'react';
import { Button } from '@/components/ui/button';

export const ProductsPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-16rem)] p-6">
            <div className="bg-white/5 border-white/10 backdrop-blur-md p-10 rounded-3xl max-w-5xl mx-auto text-center space-y-6 tracking-tighter font-bold">
                <h1 className="text-4xl font-bold text-zinc-100 mb-4">Our Collection</h1>
                <p className="text-lg text-zinc-300 leading-relaxed">Explore our latest minimalist designs and find your perfect style.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {/* Placeholder Product Cards */}
                    <div className="bg-white/5 border-white/10 rounded-3xl p-6 text-zinc-400 h-64 flex flex-col items-center justify-center space-y-2">
                        <p className="font-semibold text-zinc-100">Minimal Tee</p>
                        <p className="text-sm text-zinc-300">$29.99</p>
            <Button variant="primary" className="mt-4">View Details</Button>
          </div>
                    <div className="bg-white/5 border-white/10 rounded-3xl p-6 text-zinc-400 h-64 flex flex-col items-center justify-center space-y-2">
                        <p className="font-semibold text-zinc-100">Ocean Hoodie</p>
                        <p className="text-sm text-zinc-300">$59.99</p>
            <Button variant="primary" className="mt-4">View Details</Button>
          </div>
                    <div className="bg-white/5 border-white/10 rounded-3xl p-6 text-zinc-400 h-64 flex flex-col items-center justify-center space-y-2">
                        <p className="font-semibold text-zinc-100">Deep Dive Jeans</p>
                        <p className="text-sm text-zinc-300">$79.99</p>
            <Button variant="primary" className="mt-4">View Details</Button>
          </div>
        </div>
      </div>
    </div>
  );
};