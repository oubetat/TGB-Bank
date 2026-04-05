import React, { useState } from 'react';
import { UserProfile } from '../types';
import { CreditCard, Plus, Shield, Eye, EyeOff, Snowflake, Trash2 } from 'lucide-react';
import { generateCardNumber, generateCVV, cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function VirtualCards({ user, language }: { user: UserProfile, language: string }) {
  const [cards, setCards] = useState([
    { id: '1', type: 'visa', number: '4532 8821 9012 4456', expiry: '12/28', cvv: '442', status: 'active', balance: 450.00 },
  ]);
  const [showDetails, setShowDetails] = useState(false);

  const addCard = (type: 'visa' | 'mastercard') => {
    const newCard = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      number: generateCardNumber(),
      expiry: '04/30',
      cvv: generateCVV(),
      status: 'active',
      balance: 0
    };
    setCards([...cards, newCard]);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold">Virtual Cards</h3>
          <p className="text-gray-400 text-sm">Manage your digital spending assets</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => addCard('visa')}
            className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span className="text-sm font-bold">New Visa</span>
          </button>
          <button 
            onClick={() => addCard('mastercard')}
            className="flex items-center gap-2 px-4 py-2 bg-[#9c27b0] rounded-xl hover:opacity-90 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span className="text-sm font-bold">New Mastercard</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {cards.map((card) => (
          <motion.div 
            layout
            key={card.id}
            className="relative group"
          >
            <div className={cn(
              "aspect-[1.586/1] rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl transition-transform group-hover:-translate-y-2",
              card.type === 'visa' 
                ? "bg-gradient-to-br from-[#1a237e] to-[#0d47a1]" 
                : "bg-gradient-to-br from-[#120a1f] to-[#1a1129] border border-white/10"
            )}>
              {/* Chip & Logo */}
              <div className="flex justify-between items-start mb-12">
                <div className="w-12 h-10 bg-gradient-to-br from-amber-200 to-amber-500 rounded-lg shadow-inner"></div>
                <div className="text-right">
                  <p className="text-xs font-bold italic uppercase opacity-60">{card.type}</p>
                  <Shield className="w-6 h-6 ml-auto mt-1 text-white/40" />
                </div>
              </div>

              {/* Card Number */}
              <div className="mb-8">
                <p className="text-xs text-white/60 mb-1 uppercase tracking-widest">Card Number</p>
                <p className="text-2xl font-mono tracking-wider">
                  {showDetails ? card.number : card.number.replace(/\d{4} \d{4} \d{4}/, '**** **** ****')}
                </p>
              </div>

              {/* Bottom Info */}
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-[10px] text-white/40 uppercase mb-1">Card Holder</p>
                  <p className="text-sm font-bold tracking-wide uppercase">{user.displayName}</p>
                </div>
                <div className="flex gap-6">
                  <div>
                    <p className="text-[10px] text-white/40 uppercase mb-1">Expires</p>
                    <p className="text-sm font-bold">{card.expiry}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-white/40 uppercase mb-1">CVV</p>
                    <p className="text-sm font-bold">{showDetails ? card.cvv : '***'}</p>
                  </div>
                </div>
              </div>

              {/* Glassmorphism Effect */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-2xl"></div>
            </div>

            {/* Card Controls */}
            <div className="mt-4 flex items-center justify-center gap-4">
              <button 
                onClick={() => setShowDetails(!showDetails)}
                className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors"
              >
                {showDetails ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
              <button className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors">
                <Snowflake className="w-4 h-4" />
              </button>
              <button className="p-2 bg-red-500/10 text-red-400 rounded-full hover:bg-red-500/20 transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-[#120a1f] rounded-3xl p-8 border border-white/5">
        <h4 className="font-bold mb-4">Security Features</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex gap-4">
            <div className="p-3 bg-green-500/10 rounded-xl h-fit">
              <Shield className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="font-bold text-sm">3D Secure</p>
              <p className="text-xs text-gray-500">Enhanced verification for online purchases.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="p-3 bg-blue-500/10 rounded-xl h-fit">
              <Snowflake className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="font-bold text-sm">Instant Freeze</p>
              <p className="text-xs text-gray-500">Lock your card instantly if lost or stolen.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="p-3 bg-purple-500/10 rounded-xl h-fit">
              <CreditCard className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <p className="font-bold text-sm">Dynamic CVV</p>
              <p className="text-xs text-gray-500">CVV code updates periodically for extra safety.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
