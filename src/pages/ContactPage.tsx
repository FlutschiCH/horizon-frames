import React from 'react';
import { Button } from '@/components/ui/button';

export const ContactPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-16rem)] p-6">
                        <div className="bg-emerald-950/10 border-emerald-900/20 backdrop-blur-lg p-10 rounded-3xl max-w-3xl mx-auto text-center space-y-6 tracking-tight font-semibold">
                                <h1 className="text-4xl font-bold text-emerald-500 mb-4">Contact Us</h1>
                <p className="text-lg text-zinc-300 leading-relaxed">Have questions or need assistance? Reach out to us!</p>
        
        <form className="space-y-4 mt-8 text-left">
          <div>
                        <label htmlFor="contactName" className="block text-zinc-400 text-sm font-bold mb-2">Your Name</label>
            <input
              type="text"
              id="contactName"
                                                        className="w-full p-3 rounded-xl bg-emerald-900/20 border-emerald-800/20 text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="John Doe"
            />
          </div>
          <div>
                        <label htmlFor="contactEmail" className="block text-zinc-400 text-sm font-bold mb-2">Your Email</label>
            <input
              type="email"
              id="contactEmail"
                                                        className="w-full p-3 rounded-xl bg-emerald-900/20 border-emerald-800/20 text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="your.email@example.com"
            />
          </div>
          <div>
                        <label htmlFor="contactMessage" className="block text-zinc-400 text-sm font-bold mb-2">Message</label>
            <textarea
              id="contactMessage"
              rows={5}
                                                        className="w-full p-3 rounded-xl bg-emerald-900/20 border-emerald-800/20 text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="How can we help you?"
            ></textarea>
          </div>
          <Button type="submit" className="w-full mt-6" variant="primary">Send Message</Button>
        </form>
      </div>
    </div>
  );
};
