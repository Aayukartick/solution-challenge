"use client";
import React from 'react';
import { AlertTriangle, X, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const AlertBanner = ({ alerts }) => {
  if (alerts.length === 0) return null;

  return (
    <div className="mb-8 space-y-3">
      {alerts.slice(0, 2).map((alert) => (
        <div 
          key={alert.id}
          className={`flex items-center justify-between p-4 rounded-xl border animate-in fade-in slide-in-from-top-4 duration-500 ${
            alert.status === 'Delayed' 
              ? 'bg-red-500/10 border-red-500/20 text-red-400' 
              : 'bg-amber-500/10 border-amber-500/20 text-amber-400'
          }`}
        >
          <div className="flex items-center gap-4">
            <div className={`p-2 rounded-lg ${alert.status === 'Delayed' ? 'bg-red-500/20' : 'bg-amber-500/20'}`}>
              <AlertTriangle size={18} />
            </div>
            <div>
              <p className="font-semibold text-sm">
                {alert.status === 'Delayed' ? 'Critical Delay Detected' : 'Potential Risk Detected'}
              </p>
              <p className="text-xs opacity-80">
                Shipment {alert.id} ({alert.origin} → {alert.destination}) is currently {alert.status.toLowerCase()}.
              </p>
            </div>
          </div>
          <Link 
            href="/rerouting"
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              alert.status === 'Delayed' 
                ? 'bg-red-500 text-white hover:bg-red-600' 
                : 'bg-amber-500 text-white hover:bg-amber-600'
            }`}
          >
            Resolve & Reroute <ArrowRight size={14} />
          </Link>
        </div>
      ))}
    </div>
  );
};

export default AlertBanner;
