import React from 'react';
import { Button } from '@/components/ui/button';
import { NavLink } from 'react-router-dom';

export const SignupPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-16rem)] p-6">
                        <div className="bg-emerald-950/10 border-emerald-900/20 backdrop-blur-lg p-10 rounded-3xl max-w-md mx-auto text-center space-y-6 tracking-tight font-semibold">
                                <h1 className="text-4xl font-bold text-emerald-500 mb-4">Join Us!</h1>
                <p className="text-lg text-zinc-300 leading-relaxed">Create an account to manage your orders and profile.</p>
        <form className="space-y-4 text-left">
          <div>
                        <label htmlFor="username" className="block text-zinc-400 text-sm font-bold mb-2">Username</label>
            <input
              type="text"
              id="username"
                                                        className="w-full p-3 rounded-xl bg-emerald-900/20 border-emerald-800/20 text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="yourusername"
            />
          </div>
          <div>
                        <label htmlFor="email" className="block text-zinc-400 text-sm font-bold mb-2">Email</label>
            <input
              type="email"
              id="email"
                                                        className="w-full p-3 rounded-xl bg-emerald-900/20 border-emerald-800/20 text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="your.email@example.com"
            />
          </div>
          <div>
                        <label htmlFor="password" className="block text-zinc-400 text-sm font-bold mb-2">Password</label>
            <input
              type="password"
              id="password"
                                                        className="w-full p-3 rounded-xl bg-emerald-900/20 border-emerald-800/20 text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="••••••••"
            />
          </div>
          <div>
                        <label htmlFor="confirmPassword" className="block text-zinc-400 text-sm font-bold mb-2">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
                                                        className="w-full p-3 rounded-xl bg-emerald-900/20 border-emerald-800/20 text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="••••••••"
            />
          </div>
          <Button type="submit" className="w-full mt-6" variant="primary">Sign Up</Button>
        </form>
                                <p className="text-zinc-400 text-sm mt-4">Already have an account? <NavLink to="/login" className="text-emerald-500 hover:underline">Log In</NavLink></p>
      </div>
    </div>
  );
};