import React from 'react';
import { Button } from '@/components/ui/button';
import { NavLink } from 'react-router-dom';

export const CartPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-16rem)] p-6">
            <div className="bg-white/5 border-white/10 backdrop-blur-md p-10 rounded-3xl max-w-3xl mx-auto text-center space-y-6 tracking-tighter font-bold">
                <h1 className="text-4xl font-bold text-zinc-100 mb-4">Your Shopping Cart</h1>
                <p className="text-lg text-zinc-300 leading-relaxed">Review your selected items before proceeding to checkout.</p>
        
        <div className="space-y-4 mt-8">
          {/* Placeholder Cart Item */}
                    <div className="flex items-center justify-between bg-white/5 border-white/10 rounded-xl p-4">
            <div className="flex items-center gap-4">
                            <div className="w-16 h-16 bg-white/10 rounded-lg flex items-center justify-center text-zinc-400">IMG</div>
              <div>
                                <p className="font-semibold text-zinc-100">Minimal Tee</p>
                                <p className="text-sm text-zinc-400">Size: M, Color: Black</p>
              </div>
            </div>
            <div className="text-right">
                            <p className="font-semibold text-zinc-100">$29.99</p>
                            <p className="text-sm text-zinc-400">Qty: 1</p>
            </div>
          </div>
          {/* End Placeholder Cart Item */}

                    <div className="flex justify-between items-center text-xl font-bold text-zinc-100 pt-4 border-t border-white/10">
            <span>Total:</span>
            <span>$29.99</span>
          </div>
        </div>
        <NavLink to="/checkout">
          <Button variant="primary" className="w-full mt-6">Proceed to Checkout</Button>
        </NavLink>
      </div>
    </div>
  );
};
