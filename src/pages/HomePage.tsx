import React from 'react';
import { Button } from '@/components/ui/button';

export const HomePage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-16rem)] p-6">
                        <div className="bg-emerald-950/10 border-emerald-900/20 backdrop-blur-lg p-10 rounded-3xl max-w-4xl mx-auto text-center space-y-8 tracking-tight font-semibold">
                                <h1 className="text-5xl font-bold text-emerald-500 mb-4">sovielmehr: You Are So Much More</h1>
                                <p className="text-lg text-zinc-300 leading-relaxed">Discover handmade, customizable jewelry and exquisite diamonds – both cut and raw. Each piece tells a story, reminding you that you are 'so much more'.</p>
        
                                <div className="space-y-6 mt-8">
          <h2 className="text-3xl font-bold text-emerald-500">Explore Our Unique Collections</h2>
          <p className="text-zinc-300">Browse our handcrafted jewelry and stunning diamonds.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-6">
            <Button className="w-full sm:w-auto" variant="primary">Handmade Jewelry</Button>
            <Button className="w-full sm:w-auto" variant="secondary">Diamond Collection</Button>
          </div>
        </div>

                <div className="space-y-6 mt-12">
          <h2 className="text-3xl font-bold text-emerald-500">Crafted With Meaning</h2>
          <p className="text-zinc-300">Every piece is designed to convey a powerful message: 'You are so much more.'</p>
          <Button className="mt-6" variant="secondary">Start Customizing</Button>
        </div>
      </div>
    </div>
  );
};
