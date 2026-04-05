import React from 'react';
import { UserProfile } from '../types';
import { CURRENCIES } from '../constants';
import { formatCurrency } from '../lib/utils';
import { 
  TrendingUp, 
  TrendingDown, 
  ArrowUpRight, 
  ArrowDownLeft, 
  CreditCard,
  PieChart as PieChartIcon
} from 'lucide-react';
import { cn } from '../lib/utils';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const data = [
  { name: 'Mon', value: 4000 },
  { name: 'Tue', value: 3000 },
  { name: 'Wed', value: 5000 },
  { name: 'Thu', value: 2780 },
  { name: 'Fri', value: 1890 },
  { name: 'Sat', value: 2390 },
  { name: 'Sun', value: 3490 },
];

export default function WalletDashboard({ user, language }: { user: UserProfile, language: string }) {
  const totalBalanceUSD = Object.entries(user.balances).reduce((acc, [code, amount]) => {
    const currency = CURRENCIES.find(c => c.code === code);
    return acc + (amount * (currency?.rate || 1));
  }, 0);

  const pieData = Object.entries(user.balances)
    .filter(([_, amount]) => amount > 0)
    .map(([code, amount]) => {
      const currency = CURRENCIES.find(c => c.code === code);
      return {
        name: code,
        value: amount * (currency?.rate || 1)
      };
    });

  const COLORS = ['#9c27b0', '#ffb300', '#00bcd4', '#4caf50'];

  return (
    <div className="space-y-6">
      {/* Balance Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-gradient-to-br from-[#9c27b0] to-[#6a1b9a] rounded-3xl p-8 shadow-2xl shadow-purple-500/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
          <div className="relative z-10">
            <p className="text-purple-200 text-sm font-medium mb-1 uppercase tracking-wider">Total Balance</p>
            <h3 className="text-5xl font-bold mb-8">{formatCurrency(totalBalanceUSD, 'USD', language)}</h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(user.balances).map(([code, amount]) => (
                <div key={code} className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">
                  <p className="text-purple-200 text-xs mb-1">{code}</p>
                  <p className="text-xl font-bold">{amount.toLocaleString()}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-[#120a1f] rounded-3xl p-6 border border-white/5 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h4 className="font-bold">Asset Allocation</h4>
            <PieChartIcon className="w-5 h-5 text-[#ffb300]" />
          </div>
          <div className="flex-1 min-h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#120a1f', border: 'none', borderRadius: '12px', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {pieData.map((entry, index) => (
              <div key={entry.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                <span className="text-xs text-gray-400">{entry.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Market Chart */}
      <div className="bg-[#120a1f] rounded-3xl p-8 border border-white/5">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h4 className="text-xl font-bold mb-1">Market Performance</h4>
            <p className="text-sm text-gray-400">Portfolio growth over the last 7 days</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-green-400 text-sm font-bold">
              <TrendingUp className="w-4 h-4" />
              +12.5%
            </div>
          </div>
        </div>
        
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#9c27b0" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#9c27b0" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
              <XAxis dataKey="name" stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis hide />
              <Tooltip 
                contentStyle={{ backgroundColor: '#120a1f', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                itemStyle={{ color: '#9c27b0' }}
              />
              <Area type="monotone" dataKey="value" stroke="#9c27b0" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Send', icon: ArrowUpRight, color: 'bg-blue-500/10 text-blue-400' },
          { label: 'Receive', icon: ArrowDownLeft, color: 'bg-green-500/10 text-green-400' },
          { label: 'Cards', icon: CreditCard, color: 'bg-purple-500/10 text-purple-400' },
          { label: 'Swap', icon: TrendingUp, color: 'bg-amber-500/10 text-amber-400' },
        ].map((action) => (
          <button key={action.label} className="bg-[#120a1f] border border-white/5 p-6 rounded-2xl flex flex-col items-center gap-3 hover:bg-white/5 transition-all group">
            <div className={cn("p-3 rounded-xl transition-transform group-hover:scale-110", action.color)}>
              <action.icon className="w-6 h-6" />
            </div>
            <span className="font-bold text-sm">{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
