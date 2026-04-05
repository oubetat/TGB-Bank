import React, { useState, useEffect } from 'react';
import { 
  Wallet, 
  ArrowLeftRight, 
  HandCoins, 
  Lock, 
  CreditCard, 
  Users, 
  Settings, 
  LogOut, 
  Menu, 
  X, 
  Bell,
  Globe,
  ShieldCheck,
  ShieldAlert,
  ShieldQuestion
} from 'lucide-react';
import { auth, db } from '../firebase';
import { onAuthStateChanged, signOut, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { doc, onSnapshot, setDoc, getDoc } from 'firebase/firestore';
import { UserProfile } from '../types';
import { LANGUAGES, TRANSLATIONS } from '../constants';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---
import WalletDashboard from './WalletDashboard';
import ExchangeMarket from './ExchangeMarket';
import LendingPlatform from './LendingPlatform';
import StakingVault from './StakingVault';
import VirtualCards from './VirtualCards';
import PartnershipProgram from './PartnershipProgram';
import KYCVerification from './KYCVerification';

export default function MainLayout() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('wallet');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [language, setLanguage] = useState('en');

  const t = TRANSLATIONS[language] || TRANSLATIONS['en'];

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userRef = doc(db, 'users', firebaseUser.uid);
        
        // Listen for real-time updates
        const unsubUser = onSnapshot(userRef, (docSnap) => {
          if (docSnap.exists()) {
            const userData = docSnap.data() as UserProfile;
            setUser(userData);
            setLanguage(userData.language || 'en');
          } else {
            // Initialize new user
            const newUser: UserProfile = {
              uid: firebaseUser.uid,
              email: firebaseUser.email!,
              displayName: firebaseUser.displayName,
              photoURL: firebaseUser.photoURL,
              language: 'en',
              kycStatus: 'none',
              balances: {
                PI: 0,
                USD: 1000, // Welcome bonus for demo
                EUR: 0,
                DZD: 0
              },
              createdAt: new Date().toISOString()
            };
            setDoc(userRef, newUser);
          }
          setLoading(false);
        });

        return () => unsubUser();
      } else {
        setUser(null);
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  const handleLogout = () => signOut(auth);

  const changeLanguage = async (code: string) => {
    if (user) {
      const userRef = doc(db, 'users', user.uid);
      await setDoc(userRef, { language: code }, { merge: true });
    } else {
      setLanguage(code);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0514] flex items-center justify-center">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="w-12 h-12 border-4 border-[#9c27b0] border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#0a0514] flex flex-col items-center justify-center p-4 text-white">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full text-center space-y-8"
        >
          <div className="relative inline-block">
            <div className="w-24 h-24 bg-gradient-to-br from-[#9c27b0] to-[#ffb300] rounded-3xl flex items-center justify-center shadow-2xl shadow-purple-500/20">
              <ShieldCheck className="w-12 h-12 text-white" />
            </div>
          </div>
          
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight text-white">TGB</h1>
            <p className="text-[#ffb300] font-medium">Trust Global Bank</p>
            <p className="text-gray-400 text-sm">{t.tagline}</p>
          </div>

          <button 
            onClick={handleLogin}
            className="w-full py-4 px-6 bg-white text-black font-bold rounded-xl flex items-center justify-center gap-3 hover:bg-gray-100 transition-all active:scale-95"
          >
            <img src="https://www.google.com/favicon.ico" className="w-5 h-5" alt="Google" />
            {t.loginWithGoogle}
          </button>

          <div className="flex flex-wrap justify-center gap-2 pt-8">
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                className={cn(
                  "px-3 py-1 rounded-full text-xs font-medium transition-colors",
                  language === lang.code ? "bg-[#9c27b0] text-white" : "bg-white/5 text-gray-400 hover:bg-white/10"
                )}
              >
                {lang.name}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    );
  }

  const menuItems = [
    { id: 'wallet', label: t.wallet, icon: Wallet },
    { id: 'exchange', label: t.exchange, icon: ArrowLeftRight },
    { id: 'lending', label: t.lending, icon: HandCoins },
    { id: 'staking', label: t.staking, icon: Lock },
    { id: 'cards', label: t.cards, icon: CreditCard },
    { id: 'partners', label: t.partners, icon: Users },
    { id: 'kyc', label: t.kyc, icon: ShieldCheck },
  ];

  return (
    <div className="min-h-screen bg-[#0a0514] text-white flex overflow-hidden" dir={LANGUAGES.find(l => l.code === language)?.dir || 'ltr'}>
      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-72 bg-[#120a1f] border-r border-white/5 transition-transform duration-300 lg:relative lg:translate-x-0",
        !isSidebarOpen && "-translate-x-full"
      )}>
        <div className="h-full flex flex-col p-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-gradient-to-br from-[#9c27b0] to-[#ffb300] rounded-xl flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">TGB Bank</span>
          </div>

          <nav className="flex-1 space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => { setActiveTab(item.id); setIsSidebarOpen(false); }}
                className={cn(
                  "w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all group",
                  activeTab === item.id 
                    ? "bg-[#9c27b0] text-white shadow-lg shadow-purple-500/20" 
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                )}
              >
                <item.icon className={cn("w-5 h-5", activeTab === item.id ? "text-white" : "text-[#9c27b0] group-hover:text-white")} />
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t border-white/5 space-y-4">
            <div className="flex items-center gap-3 px-2">
              <img src={user.photoURL || `https://ui-avatars.com/api/?name=${user.displayName}`} className="w-10 h-10 rounded-full border border-white/10" alt="Profile" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold truncate">{user.displayName}</p>
                <div className="flex items-center gap-1">
                  {user.kycStatus === 'verified' ? (
                    <span className="text-[10px] text-green-400 flex items-center gap-0.5"><ShieldCheck className="w-3 h-3" /> {t.verified}</span>
                  ) : user.kycStatus === 'pending' ? (
                    <span className="text-[10px] text-amber-400 flex items-center gap-0.5"><ShieldAlert className="w-3 h-3" /> {t.pending}</span>
                  ) : (
                    <span className="text-[10px] text-red-400 flex items-center gap-0.5"><ShieldQuestion className="w-3 h-3" /> {t.notVerified}</span>
                  )}
                </div>
              </div>
            </div>
            <button 
              onClick={handleLogout}
              className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-all"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">{t.logout}</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 relative">
        {/* Topbar */}
        <header className="h-20 flex items-center justify-between px-6 border-b border-white/5 bg-[#0a0514]/80 backdrop-blur-xl sticky top-0 z-40">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="lg:hidden p-2 text-gray-400 hover:text-white"
          >
            <Menu className="w-6 h-6" />
          </button>

          <div className="flex-1 lg:flex-none">
            <h2 className="text-xl font-bold capitalize">{activeTab.replace('-', ' ')}</h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 bg-white/5 rounded-full px-4 py-1.5 border border-white/5">
              <Globe className="w-4 h-4 text-[#ffb300]" />
              <select 
                value={language}
                onChange={(e) => changeLanguage(e.target.value)}
                className="bg-transparent text-xs font-medium focus:outline-none cursor-pointer"
              >
                {LANGUAGES.map(lang => (
                  <option key={lang.code} value={lang.code} className="bg-[#120a1f]">{lang.name}</option>
                ))}
              </select>
            </div>
            <button className="p-2.5 bg-white/5 rounded-full text-gray-400 hover:text-white transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-[#ffb300] rounded-full border-2 border-[#0a0514]"></span>
            </button>
          </div>
        </header>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="max-w-7xl mx-auto"
            >
              {activeTab === 'wallet' && <WalletDashboard user={user} language={language} />}
              {activeTab === 'exchange' && <ExchangeMarket user={user} language={language} />}
              {activeTab === 'lending' && <LendingPlatform user={user} language={language} />}
              {activeTab === 'staking' && <StakingVault user={user} language={language} />}
              {activeTab === 'cards' && <VirtualCards user={user} language={language} />}
              {activeTab === 'partners' && <PartnershipProgram user={user} language={language} />}
              {activeTab === 'kyc' && <KYCVerification user={user} language={language} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>
    </div>
  );
}
