"use client";
import React from 'react';
import { useSupplyChain } from '@/context/SupplyChainContext';
import { 
  Zap, 
  ArrowRight, 
  MapPin, 
  ChevronRight, 
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export default function ReroutingPage() {
  const { 
    shipments, 
    routes, 
    rerouteShipment, 
    autoOptimize, 
    toggleAutoOptimize 
  } = useSupplyChain();

  const pendingReroutes = shipments.filter(s => s.status === 'At Risk' || s.status === 'Delayed');

  const handleReroute = (shipmentId, from, alt) => {
    const newPath = [from, ...alt.via, shipments.find(s => s.id === shipmentId).destination];
    rerouteShipment(shipmentId, newPath);
  };

  return (
    <div className="max-w-7xl mx-auto">
      <header className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Route Optimization</h1>
          <p className="text-gray-400">Preemptive rerouting to bypass logistics bottlenecks</p>
        </div>
        
        <div className="flex items-center gap-4 bg-gray-900 border border-gray-800 p-4 rounded-2xl">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${autoOptimize ? 'bg-blue-500 text-white animate-pulse' : 'bg-gray-800 text-gray-500'}`}>
              <Zap size={18} />
            </div>
            <div>
              <p className="text-xs font-bold text-white uppercase tracking-wider">Auto-Optimize</p>
              <p className="text-[10px] text-gray-500 font-medium">{autoOptimize ? 'SYSTEM ACTIVE' : 'MANUAL MODE'}</p>
            </div>
          </div>
          <button 
            onClick={toggleAutoOptimize}
            className={`w-12 h-6 rounded-full transition-all relative ${autoOptimize ? 'bg-blue-600' : 'bg-gray-700'}`}
          >
            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${autoOptimize ? 'left-7' : 'left-1'}`}></div>
          </button>
        </div>
      </header>

      {autoOptimize && (
        <div className="mb-8 p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center gap-4 animate-in fade-in zoom-in-95 duration-300">
          <div className="bg-blue-500 p-2 rounded-lg text-white">
            <Zap size={16} />
          </div>
          <div>
            <p className="text-sm font-bold text-blue-400">Auto-Optimization is Active</p>
            <p className="text-xs text-blue-400/80">The system is automatically approving the highest confidence routes for all detected disruptions.</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            Pending Recommendations <span className="bg-gray-800 text-gray-400 px-2 py-0.5 rounded-lg text-xs">{pendingReroutes.length}</span>
          </h2>
          
          <div className="space-y-4">
            {pendingReroutes.map((s) => {
              const routeData = routes.find(r => r.from === s.origin && r.to === s.destination);
              return (
                <div key={s.id} className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-blue-500/50 transition-all shadow-xl">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm text-blue-400 font-bold">{s.id}</span>
                      <span className="text-xs text-gray-500">•</span>
                      <span className="text-xs text-gray-400 font-medium">{s.cargo}</span>
                    </div>
                    <span className={`px-2 py-0.5 rounded-lg text-[10px] font-bold border ${
                      s.status === 'Delayed' ? 'bg-red-500/10 text-red-500 border-red-500/20' : 'bg-amber-500/10 text-amber-500 border-amber-500/20'
                    }`}>
                      {s.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 p-3 bg-gray-800/50 rounded-xl mb-6 border border-gray-700/50">
                    <div className="flex-1">
                      <p className="text-[10px] text-gray-500 font-bold uppercase mb-1">Current Path</p>
                      <p className="text-sm text-white font-medium flex items-center gap-2">
                        {s.origin} <ArrowRight size={14} /> {s.destination}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-gray-500 font-bold uppercase mb-1">Delay Impact</p>
                      <p className="text-sm text-red-400 font-bold">+18.5 hrs</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Optimized Alternatives</p>
                    {routeData?.alternatives.map((alt, idx) => (
                      <div key={idx} className="p-4 rounded-xl bg-gray-800 hover:bg-gray-700/50 transition-all border border-transparent hover:border-blue-500/30 group">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-white uppercase">Route {String.fromCharCode(65 + idx)}</span>
                            <span className="bg-green-500/10 text-green-500 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase">87% Optimal</span>
                          </div>
                          <span className="text-xs text-green-400 font-bold">Save {336 - alt.durationHrs} hrs</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-400 mb-4">
                          <MapPin size={12} /> {s.origin} <ChevronRight size={12} /> {alt.via.join(' • ')} <ChevronRight size={12} /> {s.destination}
                        </div>
                        <button 
                          onClick={() => handleReroute(s.id, s.origin, alt)}
                          className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-all shadow-lg shadow-blue-600/10 flex items-center justify-center gap-2"
                        >
                          Approve Route {String.fromCharCode(65 + idx)}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
            {pendingReroutes.length === 0 && (
              <div className="py-20 text-center bg-gray-900/50 border border-dashed border-gray-800 rounded-2xl">
                <CheckCircle2 size={48} className="mx-auto text-green-500/20 mb-4" />
                <p className="text-gray-400 font-medium">All shipments are on track.<br/><span className="text-xs text-gray-500">No pending reroute recommendations.</span></p>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-lg font-bold text-white">Rerouting History</h2>
          <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-800/30 text-gray-400 text-[10px] uppercase tracking-widest font-bold">
                  <th className="px-6 py-4">Shipment</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Resolved</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {shipments.filter(s => s.status === 'Rerouted').map((s) => (
                  <tr key={s.id} className="hover:bg-gray-800/30 transition-colors">
                    <td className="px-6 py-4 font-mono text-sm text-blue-400 font-bold">{s.id}</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-blue-500/10 text-blue-500 border border-blue-500/20 uppercase tracking-tighter">
                        Rerouted
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right text-xs text-gray-500">
                      {new Date().toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {shipments.filter(s => s.status === 'Rerouted').length === 0 && (
              <div className="py-20 text-center">
                <p className="text-gray-500 text-sm italic">No recent rerouting history.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
