"use client";
import React from 'react';
import { useSupplyChain } from '@/context/SupplyChainContext';
import StatCard from '@/components/StatCard';
import ShipmentMap from '@/components/ShipmentMap';
import AlertBanner from '@/components/AlertBanner';
import { 
  Truck, 
  AlertTriangle, 
  CheckCircle2, 
  Clock,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
  const { shipments, disruptions, alerts } = useSupplyChain();

  const totalActive = shipments.filter(s => s.status !== 'Delivered').length;
  const activeDisruptions = disruptions.length;
  const onTimeRate = "92.4%"; // Mock value for display
  const avgDelay = "14.5 hrs"; // Mock value for display

  return (
    <div className="max-w-7xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Network Overview</h1>
        <p className="text-gray-400">Real-time monitoring and disruption management</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard 
          title="Active Shipments" 
          value={totalActive} 
          icon={Truck} 
          trend="+4.2%" 
          color="blue" 
        />
        <StatCard 
          title="Live Disruptions" 
          value={activeDisruptions} 
          icon={AlertTriangle} 
          trend="+2" 
          color="red" 
        />
        <StatCard 
          title="On-Time Rate" 
          value={onTimeRate} 
          icon={CheckCircle2} 
          trend="+0.8%" 
          color="green" 
        />
        <StatCard 
          title="Avg. Delay" 
          value={avgDelay} 
          icon={Clock} 
          trend="-1.2hr" 
          color="amber" 
        />
      </div>

      <AlertBanner alerts={alerts} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <ShipmentMap shipments={shipments} />
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 h-fit">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-white">Recent Alerts</h2>
            <Link href="/disruptions" className="text-xs text-blue-500 hover:text-blue-400 font-semibold flex items-center gap-1">
              View All <ArrowRight size={14} />
            </Link>
          </div>
          
          <div className="space-y-4">
            {disruptions.slice(0, 5).map((d) => (
              <div key={d.id} className="p-4 rounded-xl bg-gray-800/50 border border-gray-700/50 hover:border-gray-600 transition-colors">
                <div className="flex items-center gap-3 mb-2">
                  <div className={`w-2 h-2 rounded-full ${
                    d.severity === 'Critical' ? 'bg-red-500' : 
                    d.severity === 'High' ? 'bg-orange-500' : 'bg-amber-500'
                  }`}></div>
                  <span className="text-xs font-bold text-gray-300 uppercase tracking-wider">{d.type}</span>
                  <span className="text-[10px] text-gray-500 ml-auto">{new Date(d.detectedAt).toLocaleTimeString()}</span>
                </div>
                <p className="text-sm font-medium text-white mb-1">{d.affectedRoute}</p>
                <p className="text-xs text-gray-400">Estimated delay: +{d.estimatedDelayHrs}hrs</p>
              </div>
            ))}
            {disruptions.length === 0 && (
              <div className="text-center py-8">
                <p className="text-gray-500 text-sm">No active disruptions detected.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
