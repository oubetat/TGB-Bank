import React, { useState } from 'react';
import { UserProfile } from '../types';
import { CURRENCIES } from '../constants';
import { ArrowLeftRight, RefreshCw, History, Info } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { doc, updateDoc, collection, addDoc } from 'firebase/firestore';
import { motion } from 'motion/react';

export default function ExchangeMarket({ user, language }: { user: UserProfile, language: string }) {
  const [fromCurrency, setFromCurrency] = useState('PI');
  const [toCurrency, setToCurrency] = useState('USD');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);

  const fromRate = CURRENCIES.find(c => c.code === fromCurrency)?.rate || 1;
  const toRate = CURRENCIES.find(c => c.code === toCurrency)?.rate || 1;
  const exchangeRate = fromRate / toRate;
  const result = amount ? (parseFloat(amount) * exchangeRate).toFixed(2) : '0.00';

  const handleExchange = async () => {
    if (!amount || parseFloat(amount) <= 0) return;
    if (user.balances[fromCurrency] < parseFloat(amount)) {
      alert("Insufficient balance");
      return;
    }

    setLoading(true);
    const userPath = `users/${user.uid}`;
    const transPath = 'transactions';
    try {
      const userRef = doc(db, userPath);
      const newFromBalance = user.balances[fromCurrency] - parseFloat(amount);
      const newToBalance = (user.balances[toCurrency] || 0) + parseFloat(result);

      await updateDoc(userRef, {
        [`balances.${fromCurrency}`]: newFromBalance,
        [`balances.${toCurrency}`]: newToBalance
      });

      await addDoc(collection(db, transPath), {
        uid: user.uid,
        type: 'exchange',
        amount: parseFloat(amount),
        currency: fromCurrency,
        targetCurrency: toCurrency,
        status: 'completed',
        timestamp: new Date().toISOString(),
        description: `Exchanged ${amount} ${fromCurrency} to ${result} ${toCurrency}`
      });

      setAmount('');
      alert("Exchange successful!");
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, userPath);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-[#120a1f] rounded-3xl p-8 border border-white/5">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold">Global Exchange</h3>
            <RefreshCw className="w-5 h-5 text-[#ffb300] cursor-pointer hover:rotate-180 transition-transform duration-500" />
          </div>

          <div className="space-y-4">
            <div className="bg-white/5 rounded-2xl p-6 border border-white/5">
              <div className="flex justify-between mb-2">
                <label className="text-xs text-gray-400 uppercase font-bold">From</label>
                <span className="text-xs text-gray-400">Balance: {user.balances[fromCurrency]?.toLocaleString()} {fromCurrency}</span>
              </div>
              <div className="flex items-center gap-4">
                <input 
                  type="number" 
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="bg-transparent text-3xl font-bold w-full focus:outline-none"
                />
                <select 
                  value={fromCurrency}
                  onChange={(e) => setFromCurrency(e.target.value)}
                  className="bg-[#1a1129] border border-white/10 rounded-xl px-4 py-2 font-bold focus:outline-none"
                >
                  {CURRENCIES.map(c => (
                    <option key={c.code} value={c.code}>{c.code}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-center -my-4 relative z-10">
              <button 
                onClick={() => { setFromCurrency(toCurrency); setToCurrency(fromCurrency); }}
                className="p-3 bg-[#9c27b0] rounded-full shadow-lg shadow-purple-500/40 hover:scale-110 transition-transform"
              >
                <ArrowLeftRight className="w-6 h-6 rotate-90" />
              </button>
            </div>

            <div className="bg-white/5 rounded-2xl p-6 border border-white/5">
              <div className="flex justify-between mb-2">
                <label className="text-xs text-gray-400 uppercase font-bold">To (Estimated)</label>
                <span className="text-xs text-gray-400">Balance: {user.balances[toCurrency]?.toLocaleString()} {toCurrency}</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-3xl font-bold w-full text-gray-500">{result}</div>
                <select 
                  value={toCurrency}
                  onChange={(e) => setToCurrency(e.target.value)}
                  className="bg-[#1a1129] border border-white/10 rounded-xl px-4 py-2 font-bold focus:outline-none"
                >
                  {CURRENCIES.map(c => (
                    <option key={c.code} value={c.code}>{c.code}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="mt-8 p-4 bg-purple-500/5 rounded-xl border border-purple-500/10 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-purple-200">
              <Info className="w-4 h-4" />
              <span>1 {fromCurrency} = {exchangeRate.toFixed(4)} {toCurrency}</span>
            </div>
            <span className="text-xs text-gray-500">Fee: 0.1%</span>
          </div>

          <button 
            onClick={handleExchange}
            disabled={loading || !amount}
            className="w-full mt-8 py-4 bg-gradient-to-r from-[#9c27b0] to-[#6a1b9a] rounded-2xl font-bold text-lg shadow-xl shadow-purple-500/20 hover:opacity-90 transition-all active:scale-[0.98] disabled:opacity-50"
          >
            {loading ? "Processing..." : "Exchange Now"}
          </button>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-[#120a1f] rounded-3xl p-6 border border-white/5">
          <div className="flex items-center gap-2 mb-6">
            <History className="w-5 h-5 text-[#ffb300]" />
            <h4 className="font-bold">Market Rates</h4>
          </div>
          <div className="space-y-4">
            {CURRENCIES.filter(c => c.code !== 'USD').map(c => (
              <div key={c.code} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center font-bold text-xs text-[#ffb300]">
                    {c.symbol}
                  </div>
                  <div>
                    <p className="text-sm font-bold">{c.name}</p>
                    <p className="text-[10px] text-gray-500">{c.code}/USD</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">${c.rate.toLocaleString()}</p>
                  <p className="text-[10px] text-green-400">+0.45%</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
