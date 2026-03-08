import React from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { NavLink } from 'react-router-dom';

export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6">
      // Applying GLASS, RADIUS, and TYPOGRAPHY tokens to the Navbar container.
                        <div className="bg-white/5 border-white/10 backdrop-blur-md w-full max-w-7xl px-6 py-3 rounded-3xl flex items-center justify-between tracking-tighter font-bold">
        {/* Logo / Brand */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 bg-black rotate-45" />
          </div>
                                        <span className="text-zinc-100 font-bold tracking-tighter text-xl">
            horizon-frames
          </span>
        </div>

        {/* Navigation Links - AI will likely add more here */}
                        {/* Navigation Links - Updated for webshop routes */}
        <div className="flex items-center gap-8">
            {/* Breadcrumbs Placeholder */}
            <span className="text-zinc-400 text-sm">Home / Blog</span>

            {/* Global Search Placeholder */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="bg-white/10 border border-white/20 rounded-md py-1 px-3 text-sm text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-1 focus:ring-zinc-100"
              />
            </div>

            {/* Workspace Switcher Placeholder */}
            <select className="bg-white/10 border border-white/20 rounded-md py-1 px-3 text-sm text-zinc-100 focus:outline-none focus:ring-1 focus:ring-zinc-100">
              <option>Photography</option>
              <option>Travel Guides</option>
            </select>
          </div>

        {/* CTA Button */}
        <div className="flex items-center gap-4">
          <NavLink to="/auth">
                        <Button
              variant="glass"
              className="text-zinc-100 hover:bg-white/10 tracking-tighter font-bold"
            >
              Sign In
            </Button>
          </NavLink>
          <NavLink to="/admin/dashboard">
            <Button
              className="bg-zinc-100 text-zinc-950 hover:bg-zinc-200 tracking-tighter font-bold rounded-full"
            >
              Dashboard
            </Button>
          </NavLink>
        </div>
      </div>
    </nav>
  );
};
