import React from 'react';

export const OrdersPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-16rem)] p-6">
            <div className="bg-white/5 border-white/10 backdrop-blur-md p-10 rounded-3xl max-w-4xl mx-auto text-center space-y-6 tracking-tighter font-bold">
                <h1 className="text-4xl font-bold text-zinc-100 mb-4">Your Orders</h1>
                <p className="text-lg text-zinc-300 leading-relaxed">Track your past and current orders here.</p>
        
        <div className="space-y-4 mt-8">
          {/* Placeholder Order Item */}
                    <div className="flex items-center justify-between bg-white/5 border-white/10 rounded-xl p-4">
            <div className="text-left">
                            <p className="font-semibold text-zinc-100">Order #12345</p>
                            <p className="text-sm text-zinc-400">Date: 2023-10-26</p>
            </div>
            <div className="text-right">
                            <p className="font-semibold text-zinc-100">$59.98</p>
                            <p className="text-sm text-zinc-100">Delivered</p>
            </div>
          </div>
                    <div className="flex items-center justify-between bg-white/5 border-white/10 rounded-xl p-4">
            <div className="text-left">
                            <p className="font-semibold text-zinc-100">Order #12346</p>
                            <p className="text-sm text-zinc-400">Date: 2023-11-15</p>
            </div>
            <div className="text-right">
                            <p className="font-semibold text-zinc-100">$29.99</p>
                            <p className="text-sm text-zinc-100">Processing</p>
            </div>
          </div>
          {/* End Placeholder Order Item */}
        </div>
      </div>
    </div>
  );
};
