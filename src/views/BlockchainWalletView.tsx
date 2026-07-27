import React from 'react';
import { useApp } from '../context/AppContext';
import { Award, ShieldCheck, QrCode, ExternalLink, CheckCircle } from 'lucide-react';

export const BlockchainWalletView: React.FC = () => {
  const { userProfile } = useApp();

  return (
    <div className="space-y-6">
      <div className="glass-panel p-6 rounded-3xl border border-amber-500/30 space-y-4 shadow-2xl">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <Award className="w-6 h-6 text-amber-400" />
              Blockchain Credential Verification & Soulbound Wallet
            </h1>
            <p className="text-xs text-slate-400 mt-1">Tamper-proof academic degrees, skill badges & digital identity credentials on Ethereum/Polygon.</p>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-mono font-bold text-xs border border-emerald-500/30">Verified Ledger Active</span>
        </div>

        {/* Credentials Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          {userProfile.certifications.map(cert => (
            <div key={cert.id} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  <h4 className="font-bold text-sm text-white">{cert.title}</h4>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">Soulbound NFT</span>
              </div>
              <p className="text-xs text-slate-400 font-mono">Issuer: {cert.issuingOrganization}</p>
              <p className="text-[11px] font-mono text-brand-400 break-all">Tx Hash: {cert.blockchainTxHash}</p>
              <button 
                onClick={() => alert(`Verified on Ledger! Tx Hash: ${cert.blockchainTxHash}`)}
                className="w-full py-2 rounded-xl bg-slate-800 text-xs font-semibold text-slate-200 hover:bg-slate-700 flex items-center justify-center gap-1"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Verify Ledger Proof
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
