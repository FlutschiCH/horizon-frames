import React from 'react';
import { Button } from '@/components/ui/button';

export const ProfilePage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-16rem)] p-6">
            <div className="bg-emerald-950/10 border-emerald-900/20 backdrop-blur-lg p-10 rounded-3xl max-w-3xl mx-auto text-center space-y-6 tracking-tight font-semibold">
                <h1 className="text-4xl font-bold text-emerald-500 mb-4">Your Profile</h1>
        <p className="text-lg text-zinc-300 leading-relaxed">Manage your account details, addresses, and preferences.</p>
        
        <div className="space-y-4 mt-8 text-left">
                    <div className="bg-emerald-900/20 border-emerald-800/20 rounded-xl p-4">
                        <p className="font-semibold text-emerald-500">Username: <span className="font-normal text-zinc-300">sovielmehr_user</span></p>
                        <p className="font-semibold text-emerald-500">Email: <span className="font-normal text-zinc-300">user@sovielmehr.com</span></p>
          </div>
          <Button variant="primary" className="w-full mt-4">Edit Profile</Button>
          <Button variant="secondary" className="w-full">Change Password</Button>
        </div>

        <div className="space-y-4 mt-8 text-left">
                    <h2 className="text-2xl font-bold text-emerald-500 mb-4">Shipping Addresses</h2>
                    <div className="bg-emerald-900/20 border-emerald-800/20 rounded-xl p-4">
            <p className="font-semibold text-zinc-100">Address 1:</p>
            <p className="text-zinc-300">123 Minimalist Lane, Style City, SC 12345</p>
          </div>
          <Button variant="outline" className="w-full mt-4">Add New Address</Button>
        </div>
      </div>
    </div>
  );
};