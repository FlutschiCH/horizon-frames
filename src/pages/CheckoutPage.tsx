import React from 'react';
import { Button } from '@/components/ui/button';

export const CheckoutPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-16rem)] p-6">
                        <div className="bg-emerald-950/10 border-emerald-900/20 backdrop-blur-lg p-10 rounded-3xl max-w-3xl mx-auto text-center space-y-6 tracking-tight font-semibold">
                                <h1 className="text-4xl font-bold text-emerald-500 mb-4">Checkout</h1>
                <p className="text-lg text-zinc-300 leading-relaxed">Enter your shipping and payment details to complete your order.</p>
        
        <form className="space-y-6 mt-8 text-left">
          <div>
                                                <h2 className="text-2xl font-bold text-emerald-500 mb-4">Shipping Information</h2>
            <div className="space-y-3">
                                                        <input type="text" placeholder="Full Name" className="w-full p-3 rounded-xl bg-emerald-900/20 border-emerald-800/20 text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                                                        <input type="text" placeholder="Address Line 1" className="w-full p-3 rounded-xl bg-emerald-900/20 border-emerald-800/20 text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                                                        <input type="text" placeholder="City" className="w-full p-3 rounded-xl bg-emerald-900/20 border-emerald-800/20 text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
              <div className="grid grid-cols-2 gap-3">
                                                                <input type="text" placeholder="State/Province" className="w-full p-3 rounded-xl bg-emerald-900/20 border-emerald-800/20 text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                                                                <input type="text" placeholder="Zip/Postal Code" className="w-full p-3 rounded-xl bg-emerald-900/20 border-emerald-800/20 text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
              </div>
            </div>
          </div>

          <div>
                                                <h2 className="text-2xl font-bold text-emerald-500 mb-4">Payment Information</h2>
            <div className="space-y-3">
                                                        <input type="text" placeholder="Card Number" className="w-full p-3 rounded-xl bg-emerald-900/20 border-emerald-800/20 text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
              <div className="grid grid-cols-3 gap-3">
                                                                <input type="text" placeholder="MM/YY" className="w-full p-3 rounded-xl bg-emerald-900/20 border-emerald-800/20 text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                                                                <input type="text" placeholder="CVC" className="w-full p-3 rounded-xl bg-emerald-900/20 border-emerald-800/20 text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                                                                <input type="text" placeholder="ZIP" className="w-full p-3 rounded-xl bg-emerald-900/20 border-emerald-800/20 text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
              </div>
            </div>
          </div>
          
          <Button type="submit" variant="primary" className="w-full mt-6">Place Order</Button>
        </form>
      </div>
    </div>
  );
};
