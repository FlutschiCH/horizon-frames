import React from 'react';
import { Button } from '@/components/ui/button';

export const ProductDetailPage = () => {
  const productId = '123'; // Example product ID, would come from route params

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-16rem)] p-6">
                        <div className="bg-emerald-950/10 border-emerald-900/20 backdrop-blur-lg p-10 rounded-3xl max-w-4xl mx-auto text-center space-y-6 tracking-tight font-semibold">
                                <h1 className="text-4xl font-bold text-emerald-500 mb-4">Product: Customizable Ring</h1>
                                <p className="text-lg text-zinc-300 leading-relaxed">Design your unique ring with a choice of metals and diamond settings.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                                        <div className="bg-emerald-900/20 border-emerald-800/20 rounded-3xl p-6 text-emerald-400 h-80 flex items-center justify-center">
            Product Image Placeholder
          </div>
          <div className="text-left space-y-4">
                                                <p className="text-3xl font-bold text-emerald-500">$899.99</p>
                        <p className="text-zinc-400">Size: <span className="font-semibold">M</span></p>
                        <p className="text-zinc-400">Color: <span className="font-semibold">Black</span></p>
                        <p className="text-zinc-400">Material: 100% Organic Cotton</p>
            <Button variant="primary" className="w-full mt-6">Add to Cart</Button>
            <Button variant="secondary" className="w-full">Buy Now</Button>
          </div>
        </div>
      </div>
    </div>
  );
};
