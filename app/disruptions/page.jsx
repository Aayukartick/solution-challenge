"use client";
import React from 'react';
import { useSupplyChain } from '@/context/SupplyChainContext';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { 
  CloudRain, 
  Anchor, 
  Truck, 
  ShieldAlert, 
  Clock,
  CheckCircle
} from 'lucide-react';
import mockAnalytics from '@/data/mockAnalytics.json';

const getIcon = (type) => {
  switch (type) {
    case 'Weather': return <CloudRain size={20} />;
    case 'Port Congestion': return <Anchor size={20} />;
    case 'Vehicle Breakdown': return <Truck size={20} />;
    case 'Customs Hold': return <ShieldAlert size={20} />;
    default: return <Clock size={20} />;
  }
};

const getSeverityStyles = (severity) => {
  switch (severity) {
    case 'Critical': return 'bg-red-500 text-white shadow-lg shadow-red-500/20';
    case 'High': return 'bg-orange-500 text-white';
    case 'Medium': return 'bg-amber-500 text-white';
    default: return 'bg-blue-500 text-white';
  }
};

export default function DisruptionsPage() {
  const { disruptions, resolveDisruption } = useSupplyChain();

  return (
    <div className="max-w-7xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Disruption Monitor</h1>
        <p className="text-gray-400">Live feed of global logistics bottleneck and transit risks</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-4">
          <h2 className="text-lg font-bold text-white mb-4">Active Events</h2>
          <div className="max-h-[800px] overflow-y-auto pr-2 space-y-4 custom-scrollbar">
            {disruptions.map((d) => (
              <div key={d.id} className="bg-gray-900 border border-gray-800 rounded-2xl p-5 hover:border-gray-700 transition-all group">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-2 rounded-xl bg-gray-800 text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-all`}>
                    {getIcon(d.type)}
                  </div>
                  <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${getSeverityStyles(d.severity)}`}>
                    {d.severity}
                  </span>
                </div>
                
                <h3 className="text-white font-bold mb-1">{d.type} Event</h3>
                <p className="text-sm text-gray-400 mb-4">{d.affectedRoute}</p>
                
                <div className="grid grid-cols-2 gap-4 mb-5">
                  <div className="bg-gray-800/50 rounded-xl p-3">
                    <p className="text-[10px] text-gray-500 uppercase font-bold mb-1">Estimated Delay</p>
                    <p className="text-sm text-white font-bold">+{d.estimatedDelayHrs} hrs</p>
                  </div>
                  <div className="bg-gray-800/50 rounded-xl p-3">
                    <p className="text-[10px] text-gray-500 uppercase font-bold mb-1">Time Detected</p>
                    <p className="text-sm text-white font-bold">{new Date(d.detectedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                  </div>
                </div>

                <button 
                  onClick={() => resolveDisruption(d.id)}
                  className="w-full py-2 bg-gray-800 hover:bg-green-600 text-gray-400 hover:text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 border border-gray-700/50"
                >
                  <CheckCircle size={14} /> Resolve & Clear
                </button>
              </div>
            ))}
            {disruptions.length === 0 && (
              <div className="text-center py-20 bg-gray-900/50 rounded-2xl border border-dashed border-gray-800">
                <p className="text-gray-500">No active disruptions detected.</p>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-lg font-bold text-white mb-6">Disruptions by Type (Last 30 Days)</h2>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={mockAnalytics.disruptionsByType}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                  <XAxis dataKey="type" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-lg font-bold text-white mb-6">Delay Impact Trends (Weekly)</h2>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockAnalytics.delayAvoided}>
                  <defs>
                    <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                  <XAxis dataKey="day" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="hours" stroke="#ef4444" fillOpacity={1} fill="url(#colorHours)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
