import React, { useState } from 'react';
import { UserProfile } from '../types';
import { HandCoins, TrendingUp, ShieldCheck, User, Search, Filter, Plus } from 'lucide-react';
import { cn } from '../lib/utils';

export default function LendingPlatform({ user, language }: { user: UserProfile, language: string }) {
  const [activeView, setActiveView] = useState<'borrow' | 'lend'>('borrow');

  const LOAN_OFFERS = [
    { id: '1', user: 'Alice', amount: 500, currency: 'PI', rate: 5, term: '30 days', rating: 4.8 },
    { id: '2', user: 'Bob', amount: 1200, currency: 'USD', rate: 8, term: '60 days', rating: 4.5 },
    { id: '3', user: 'Charlie', amount: 250, currency: 'EUR', rate: 4, term: '15 days', rating: 4.9 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-2xl font-bold">P2P Lending</h3>
          <p className="text-gray-400 text-sm">Borrow or lend assets directly with other users</p>
        </div>
        <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
          <button 
            onClick={() => setActiveView('borrow')}
            className={cn(
              "px-6 py-2 rounded-lg text-sm font-bold transition-all",
              activeView === 'borrow' ? "bg-[#9c27b0] text-white shadow-lg" : "text-gray-400 hover:text-white"
            )}
          >
            Borrow
          </button>
          <button 
            onClick={() => setActiveView('lend')}
            className={cn(
              "px-6 py-2 rounded-lg text-sm font-bold transition-all",
              activeView === 'lend' ? "bg-[#9c27b0] text-white shadow-lg" : "text-gray-400 hover:text-white"
            )}
          >
            Lend
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="space-y-6">
          <div className="bg-[#120a1f] rounded-2xl p-6 border border-white/5">
            <h4 className="font-bold mb-4 flex items-center gap-2">
              <Filter className="w-4 h-4 text-[#ffb300]" />
              Filters
            </h4>
            <div className="space-y-4">
              <div>
                <label className="text-[10px] text-gray-500 uppercase font-bold mb-2 block">Currency</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none">
                  <option>All Currencies</option>
                  <option>Pi Network</option>
                  <option>US Dollar</option>
                </select>
              </div>
              <button className="w-full py-2 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold transition-colors">
                Apply Filters
              </button>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#9c27b0]/20 to-transparent rounded-2xl p-6 border border-[#9c27b0]/20">
            <TrendingUp className="w-6 h-6 text-[#9c27b0] mb-3" />
            <h4 className="font-bold text-sm mb-1">Credit Score</h4>
            <p className="text-2xl font-bold text-[#ffb300]">742</p>
            <p className="text-[10px] text-gray-400 mt-1">Your credit rating is Excellent</p>
          </div>
        </div>

        <div className="lg:col-span-3 space-y-4">
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input 
                type="text" 
                placeholder="Search offers..."
                className="w-full bg-[#120a1f] border border-white/5 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-[#9c27b0]/50 transition-colors"
              />
            </div>
            <button className="p-3 bg-[#9c27b0] rounded-xl hover:opacity-90 transition-all">
              <Plus className="w-6 h-6" />
            </button>
          </div>

          <div className="space-y-4">
            {LOAN_OFFERS.map((offer) => (
              <div key={offer.id} className="bg-[#120a1f] border border-white/5 p-6 rounded-2xl hover:border-[#9c27b0]/30 transition-all group">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                      <User className="w-6 h-6 text-gray-400" />
                    </div>
                    <div>
                      <h5 className="font-bold flex items-center gap-2">
                        {offer.user}
                        <ShieldCheck className="w-4 h-4 text-blue-400" />
                      </h5>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <span>Rating: {offer.rating}</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-8 flex-1 md:px-8">
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase font-bold mb-1">Amount</p>
                      <p className="font-bold text-lg">{offer.amount} {offer.currency}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase font-bold mb-1">Interest</p>
                      <p className="font-bold text-lg text-green-400">{offer.rate}%</p>
                    </div>
                    <div className="hidden md:block">
                      <p className="text-[10px] text-gray-500 uppercase font-bold mb-1">Term</p>
                      <p className="font-bold text-lg">{offer.term}</p>
                    </div>
                  </div>

                  <button className="px-8 py-3 bg-white/5 border border-white/10 rounded-xl font-bold hover:bg-[#9c27b0] hover:border-[#9c27b0] transition-all">
                    {activeView === 'borrow' ? 'Accept' : 'Invest'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
