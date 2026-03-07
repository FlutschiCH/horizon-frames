import React from 'react';

export const Footer = () => {
  return (
    // Applying GLASS, RADIUS, and TYPOGRAPHY tokens to the Footer container.
    <footer className="flex justify-center p-6 mt-12">
                        <div className="bg-emerald-950/10 border-emerald-900/20 backdrop-blur-lg w-full max-w-7xl px-6 py-8 rounded-3xl flex flex-col md:flex-row items-center justify-between text-center md:text-left text-zinc-300 tracking-tight font-semibold text-sm">
                                <p>&copy; {new Date().getFullYear()} my-trade-tempo. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
                                        <a href="#" className="hover:text-emerald-500 transition-colors">Privacy Policy</a>
                                        <a href="#" className="hover:text-emerald-500 transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};
