import React from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { NavLink } from 'react-router-dom';

export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6">
      // Applying GLASS, RADIUS, and TYPOGRAPHY tokens to the Navbar container.
                        <div className="bg-emerald-950/10 border-emerald-900/20 backdrop-blur-lg w-full max-w-7xl px-6 py-3 rounded-3xl flex items-center justify-between tracking-tight font-semibold">
        {/* Logo / Brand */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 bg-black rotate-45" />
          </div>
                                        <span className="text-emerald-500 font-bold tracking-tight text-xl">
            my-trade-tempo
          </span>
        </div>

        {/* Navigation Links - AI will likely add more here */}
                        {/* Navigation Links - Updated for webshop routes */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink
            to="/"
                                    className="text-sm font-semibold text-zinc-300 hover:text-emerald-500 transition-colors"
          >
            Home
          </NavLink>
          <NavLink
                        to="/products"
                        className="text-sm font-semibold text-zinc-300 hover:text-emerald-500 transition-colors"
          >
            Products
          </NavLink>
          <NavLink
                        to="/cart"
                        className="text-sm font-semibold text-zinc-300 hover:text-emerald-500 transition-colors"
          >
            Cart
          </NavLink>
          <NavLink
                        to="/orders"
                        className="text-sm font-semibold text-zinc-300 hover:text-emerald-500 transition-colors"
          >
            Orders
          </NavLink>
          <NavLink
                        to="/about"
                        className="text-sm font-semibold text-zinc-300 hover:text-emerald-500 transition-colors"
          >
            About
          </NavLink>
          <NavLink
                        to="/contact"
                        className="text-sm font-semibold text-zinc-300 hover:text-emerald-500 transition-colors"
          >
            Contact
          </NavLink>
          <NavLink
            to="/profile"
                        className="text-sm font-semibold text-zinc-300 hover:text-emerald-500 transition-colors"
          >
            Profile
          </NavLink>
          <NavLink
            to="/trading-tempo"
            className="text-sm font-semibold text-zinc-300 hover:text-emerald-500 transition-colors"
          >
            Trading Tempo
          </NavLink>
        </div>

        {/* CTA Button */}
        <div className="flex items-center gap-4">
          <NavLink to="/login">
            <Button
              variant="glass"
              className="hidden sm:flex border-none hover:bg-transparent"
            >
              Log in
            </Button>
          </NavLink>
          <NavLink to="/signup">
            <Button variant="primary">Get Started</Button>
          </NavLink>
        </div>
      </div>
    </nav>
  );
};
