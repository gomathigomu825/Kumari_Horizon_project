import React from 'react';
import { Lock, ShieldCheck, CheckCircle, Database } from 'lucide-react';

const TrustBadges = () => {
    const badges = [
        { icon: <Lock size={16} />, text: '256-bit SSL Encryption' },
        { icon: <ShieldCheck size={16} />, text: 'PCI DSS Compliant' },
        { icon: <CheckCircle size={16} />, text: '100% Secure Payment' },
        { icon: <Database size={16} />, text: 'No Payment Data Stored' }
    ];

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            {badges.map((badge, idx) => (
                <div key={idx} className="flex items-center gap-2 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                    <div className="text-green-500">
                        {badge.icon}
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest leading-tight">
                        {badge.text}
                    </span>
                </div>
            ))}
        </div>
    );
};

export default TrustBadges;
