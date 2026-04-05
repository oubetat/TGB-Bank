import React from 'react';
import { UserProfile } from '../types';
import { ShieldCheck, Globe, ExternalLink } from 'lucide-react';

const PARTNERS = [
  { name: 'HSBC', logo: 'https://logo.clearbit.com/hsbc.com', url: 'https://www.hsbc.com' },
  { name: 'J.P. Morgan', logo: 'https://logo.clearbit.com/jpmorgan.com', url: 'https://www.jpmorgan.com' },
  { name: 'QNB', logo: 'https://logo.clearbit.com/qnb.com', url: 'https://www.qnb.com' },
  { name: 'Binance', logo: 'https://logo.clearbit.com/binance.com', url: 'https://www.binance.com' },
  { name: 'Coinbase', logo: 'https://logo.clearbit.com/coinbase.com', url: 'https://www.coinbase.com' },
  { name: 'Pi Network', logo: 'https://minepi.com/wp-content/uploads/2021/10/pi-logo-1.png', url: 'https://minepi.com' },
];

export default function PartnershipProgram({ user, language }: { user: UserProfile, language: string }) {
  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-br from-[#120a1f] to-[#1a1129] rounded-3xl p-10 border border-white/5 text-center max-w-4xl mx-auto">
        <div className="w-20 h-20 bg-[#9c27b0]/20 rounded-3xl flex items-center justify-center mx-auto mb-6">
          <Globe className="w-10 h-10 text-[#9c27b0]" />
        </div>
        <h2 className="text-3xl font-bold mb-4">Global Banking Network</h2>
        <p className="text-gray-400 max-w-2xl mx-auto mb-8">
          TGB partners with leading financial institutions and blockchain projects to provide a seamless bridge between traditional finance and the Pi ecosystem.
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {PARTNERS.map((partner) => (
            <a 
              key={partner.name}
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/5 border border-white/5 rounded-2xl p-6 hover:bg-white/10 transition-all group"
            >
              <img src={partner.logo} alt={partner.name} className="h-12 mx-auto mb-4 grayscale group-hover:grayscale-0 transition-all" />
              <div className="flex items-center justify-center gap-2">
                <span className="font-bold text-sm">{partner.name}</span>
                <ExternalLink className="w-3 h-3 text-gray-500" />
              </div>
            </a>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#120a1f] rounded-3xl p-8 border border-white/5">
          <ShieldCheck className="w-8 h-8 text-[#ffb300] mb-4" />
          <h4 className="text-xl font-bold mb-2">Institutional Security</h4>
          <p className="text-gray-400 text-sm">
            Our partnership with major banks ensures that your fiat assets are held in highly regulated, insured accounts.
          </p>
        </div>
        <div className="bg-[#120a1f] rounded-3xl p-8 border border-white/5">
          <Globe className="w-8 h-8 text-[#00bcd4] mb-4" />
          <h4 className="text-xl font-bold mb-2">Cross-Border Liquidity</h4>
          <p className="text-gray-400 text-sm">
            Instant liquidity across 150+ countries through our global exchange network and partner gateways.
          </p>
        </div>
      </div>
    </div>
  );
}
