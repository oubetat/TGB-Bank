import React, { useState } from 'react';
import { UserProfile } from '../types';
import { Lock, TrendingUp, Info, ShieldCheck, Clock } from 'lucide-react';
import { formatCurrency } from '../lib/utils';

export default function StakingVault({ user, language }: { user: UserProfile, language: string }) {
  const [amount, setAmount] = useState('');
  const [period, setPeriod] = useState('12');

  const APY_RATES: Record<string, number> = {
    '3': 5,
    '6': 8,
    '12': 15
  };

  const estimatedReward = amount ? (parseFloat(amount) * (APY_RATES[period] / 100) * (parseInt(period) / 12)).toFixed(2) : '0.00';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-[#120a1f] rounded-3xl p-8 border border-white/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#9c27b0]/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-[#9c27b0]/20 rounded-2xl">
                <Lock className="w-6 h-6 text-[#9c27b0]" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Pi Staking Vault</h3>
                <p className="text-sm text-gray-400">Lock your Pi and earn high yields</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white/5 rounded-2xl p-6 border border-white/5">
                <label className="text-xs text-gray-400 uppercase font-bold mb-2 block">Amount to Stake (Pi)</label>
                <div className="flex items-center gap-4">
                  <input 
                    type="number" 
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="bg-transparent text-3xl font-bold w-full focus:outline-none"
                  />
                  <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl border border-white/10">
                    <span className="font-bold text-[#ffb300]">π</span>
                    <span className="font-bold">PI</span>
                  </div>
                </div>
                <div className="mt-2 flex justify-between text-xs">
                  <span className="text-gray-500">Available: {user.balances.PI?.toLocaleString()} PI</span>
                  <button onClick={() => setAmount(user.balances.PI.toString())} className="text-[#9c27b0] font-bold hover:underline">Max</button>
                </div>
              </div>

              <div>
                <label className="text-xs text-gray-400 uppercase font-bold mb-3 block">Lock-up Period</label>
                <div className="grid grid-cols-3 gap-4">
                  {Object.entries(APY_RATES).map(([months, apy]) => (
                    <button
                      key={months}
                      onClick={() => setPeriod(months)}
                      className={cn(
                        "p-4 rounded-2xl border transition-all text-center",
                        period === months 
                          ? "bg-[#9c27b0] border-[#9c27b0] shadow-lg shadow-purple-500/20" 
                          : "bg-white/5 border-white/5 hover:border-white/10"
                      )}
                    >
                      <p className="text-xl font-bold">{months}M</p>
                      <p className={cn("text-xs font-medium", period === months ? "text-purple-100" : "text-green-400")}>{apy}% APY</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-white/5 rounded-2xl border border-white/5 space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Estimated Rewards</span>
                  <span className="font-bold text-green-400">+{estimatedReward} PI</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Unlock Date</span>
                  <span className="font-bold">{new Date(Date.now() + parseInt(period) * 30 * 24 * 60 * 60 * 1000).toLocaleDateString()}</span>
                </div>
                <div className="pt-4 border-t border-white/5 flex justify-between items-center">
                  <span className="text-lg font-bold">Total at Maturity</span>
                  <span className="text-lg font-bold text-[#ffb300]">{(parseFloat(amount || '0') + parseFloat(estimatedReward)).toLocaleString()} PI</span>
                </div>
              </div>

              <button className="w-full py-4 bg-gradient-to-r from-[#9c27b0] to-[#6a1b9a] rounded-2xl font-bold text-lg shadow-xl shadow-purple-500/20 hover:opacity-90 transition-all active:scale-[0.98]">
                Stake Pi Now
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-[#120a1f] rounded-3xl p-6 border border-white/5">
          <h4 className="font-bold mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-green-400" />
            Active Stakes
          </h4>
          <div className="space-y-4">
            <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
              <div className="flex justify-between mb-2">
                <span className="text-sm font-bold">1,250.00 PI</span>
                <span className="text-[10px] bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full">Active</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
                <Clock className="w-3 h-3" />
                <span>Expires in 142 days</span>
              </div>
              <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                <div className="bg-[#9c27b0] h-full w-[60%]"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#120a1f] rounded-3xl p-6 border border-white/5">
          <h4 className="font-bold mb-4 flex items-center gap-2">
            <Info className="w-5 h-5 text-[#ffb300]" />
            Staking Rules
          </h4>
          <ul className="space-y-3 text-xs text-gray-400">
            <li className="flex gap-2">
              <ShieldCheck className="w-4 h-4 text-green-400 shrink-0" />
              <span>Assets are locked for the selected duration and cannot be withdrawn early.</span>
            </li>
            <li className="flex gap-2">
              <ShieldCheck className="w-4 h-4 text-green-400 shrink-0" />
              <span>Rewards are calculated daily and distributed at the end of the term.</span>
            </li>
            <li className="flex gap-2">
              <ShieldCheck className="w-4 h-4 text-green-400 shrink-0" />
              <span>APY rates are subject to change based on network participation.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
