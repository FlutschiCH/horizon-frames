import React from 'react';

export const AboutPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-16rem)] p-6">
            <div className="bg-white/5 border-white/10 backdrop-blur-md p-10 rounded-3xl max-w-4xl mx-auto text-center space-y-6 tracking-tighter font-bold">
                <h1 className="text-4xl font-bold text-zinc-100 mb-4">About Us</h1>
                <p className="text-lg text-zinc-300 leading-relaxed">We are a modern clothing brand dedicated to minimalist design and sustainable practices. Our mission is to provide high-quality, timeless apparel that empowers you to express your unique style with simplicity and elegance.</p>
                <p className="text-lg text-zinc-300 leading-relaxed">Founded in 2023, AuraBoutique strives for ethical production and a positive impact on both our customers and the planet. Join us on our journey towards a more conscious and stylish future.</p>
      </div>
    </div>
  );
};
