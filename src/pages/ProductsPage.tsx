import React from 'react';
import { Button } from '@/components/ui/button';

export const ProductsPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-16rem)] p-6">
                        <div className="bg-emerald-950/10 border-emerald-900/20 backdrop-blur-lg p-10 rounded-3xl max-w-5xl mx-auto text-center space-y-6 tracking-tight font-semibold">
                                <h1 className="text-4xl font-bold text-emerald-500 mb-4">Our Jewelry Collection</h1>
                                <p className="text-lg text-zinc-300 leading-relaxed">Discover our handcrafted and customizable jewelry pieces, designed to inspire.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {/* Placeholder Product Cards */}
                                        <div className="bg-emerald-900/20 border-emerald-800/20 rounded-3xl p-6 text-emerald-400 h-64 flex flex-col items-center justify-center space-y-2">
                                                <p className="font-semibold text-emerald-500">Customizable Ring</p>
                        <p className="text-sm text-zinc-300">$899.99</p>
            <Button variant="primary" className="mt-4">View Details</Button>
          </div>
                                        <div className="bg-emerald-900/20 border-emerald-800/20 rounded-3xl p-6 text-emerald-400 h-64 flex flex-col items-center justify-center space-y-2">
                                                <p className="font-semibold text-emerald-500">Raw Diamond Pendant</p>
                        <p className="text-sm text-zinc-300">$1200.00</p>
            <Button variant="primary" className="mt-4">View Details</Button>
          </div>
                                        <div className="bg-emerald-900/20 border-emerald-800/20 rounded-3xl p-6 text-emerald-400 h-64 flex flex-col items-center justify-center space-y-2">
                                                <p className="font-semibold text-emerald-500">Engraved Bracelet</p>
                        <p className="text-sm text-zinc-300">$450.00</p>
            <Button variant="primary" className="mt-4">View Details</Button>
          </div>
        </div>
      </div>
    </div>
  );
};