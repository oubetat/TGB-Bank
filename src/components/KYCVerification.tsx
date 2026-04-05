import React, { useState } from 'react';
import { UserProfile } from '../types';
import { ShieldCheck, Upload, CheckCircle2, AlertCircle, FileText, User, MapPin } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { doc, updateDoc } from 'firebase/firestore';

export default function KYCVerification({ user, language }: { user: UserProfile, language: string }) {
  const [step, setStep] = useState(user.kycStatus === 'verified' ? 3 : 1);
  const [loading, setLoading] = useState(false);

  const startVerification = async () => {
    setLoading(true);
    const path = `users/${user.uid}`;
    try {
      const userRef = doc(db, path);
      await updateDoc(userRef, { kycStatus: 'pending' });
      setStep(2);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-[#120a1f] rounded-3xl p-10 border border-white/5 text-center">
        {step === 1 && (
          <div className="space-y-8">
            <div className="w-20 h-20 bg-amber-500/10 rounded-3xl flex items-center justify-center mx-auto">
              <ShieldCheck className="w-10 h-10 text-[#ffb300]" />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-4">Identity Verification (KYC)</h2>
              <p className="text-gray-400">
                To comply with global financial regulations and unlock all banking features, please complete your identity verification.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              {[
                { title: 'Personal Info', desc: 'Full name and date of birth', icon: User },
                { title: 'ID Document', desc: 'Passport or National ID', icon: FileText },
                { title: 'Selfie Check', desc: 'Live facial recognition', icon: ShieldCheck },
                { title: 'Address Proof', desc: 'Utility bill or bank statement', icon: MapPin },
              ].map((item) => (
                <div key={item.title} className="p-4 bg-white/5 rounded-2xl border border-white/5 flex gap-4">
                  <div className="p-2 bg-white/5 rounded-lg h-fit">
                    <item.icon className="w-5 h-5 text-[#9c27b0]" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">{item.title}</p>
                    <p className="text-xs text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <button 
              onClick={startVerification}
              disabled={loading}
              className="w-full py-4 bg-[#9c27b0] rounded-2xl font-bold text-lg shadow-xl shadow-purple-500/20 hover:opacity-90 transition-all"
            >
              {loading ? "Initializing..." : "Start Verification"}
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8 py-10">
            <div className="w-20 h-20 bg-amber-500/10 rounded-3xl flex items-center justify-center mx-auto animate-pulse">
              <AlertCircle className="w-10 h-10 text-[#ffb300]" />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-4">Verification Pending</h2>
              <p className="text-gray-400 max-w-md mx-auto">
                Your documents are currently being reviewed by our compliance team. This process usually takes 24-48 hours.
              </p>
            </div>
            <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-2xl text-amber-400 text-sm">
              You will receive a notification once the process is complete.
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-8 py-10">
            <div className="w-20 h-20 bg-green-500/10 rounded-3xl flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10 text-green-400" />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-4">Account Verified</h2>
              <p className="text-gray-400">
                Congratulations! Your identity has been successfully verified. You now have full access to all TGB services.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-green-500/5 border border-green-500/10 rounded-2xl">
                <p className="text-xs text-gray-500 uppercase font-bold mb-1">Daily Limit</p>
                <p className="text-xl font-bold">$50,000</p>
              </div>
              <div className="p-4 bg-green-500/5 border border-green-500/10 rounded-2xl">
                <p className="text-xs text-gray-500 uppercase font-bold mb-1">Account Type</p>
                <p className="text-xl font-bold">Premium</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
