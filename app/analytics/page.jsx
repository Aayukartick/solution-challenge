"use client";
import React from 'react';
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from 'recharts';
import { 
  Trophy, 
  AlertCircle, 
  Zap, 
  Clock 
} from 'lucide-react';
import mockAnalytics from '@/data/mockAnalytics.json';
import StatCard from '@/components/StatCard';

const COLORS = ['#22c55e', '#3b82f6', '#eab308', '#ef4444'];

export default function AnalyticsPage() {
  const { kpis, onTimeTrends, disruptionsByType, delayAvoided, statusBreakdown, bottlenecks } = mockAnalytics;

  return (
    <div className="max-w-7xl mx-auto pb-12">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Performance Analytics</h1>
        <p className="text-gray-400">Historical data and optimization impact analysis</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Shipments" value={kpis.totalShipments} icon={Trophy} trend="+12%" color="blue" />
        <StatCard title="Disruptions Avoided" value={kpis.disruptionsCaught} icon={AlertCircle} trend="+18%" color="green" />
        <StatCard title="Avg. Time Saved" value={`${kpis.avgTimeSaved} hrs`} icon={Zap} trend="+2.4" color="amber" />
        <StatCard title="On-Time Rate" value={`${kpis.onTimeRate}%`} icon={Clock} trend="+0.5%" color="green" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-white mb-6">On-Time Delivery Trend</h2>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={onTimeTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                <XAxis dataKey="date" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} domain={[80, 100]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Line type="monotone" dataKey="rate" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, fill: '#3b82f6' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-white mb-6">Shipment Status Breakdown</h2>
          <div className="h-[300px] flex items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-3 pr-8">
              {statusBreakdown.map((entry, index) => (
                <div key={entry.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                  <span className="text-xs text-gray-400">{entry.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 overflow-hidden">
        <h2 className="text-lg font-bold text-white mb-6">Top Bottleneck Hubs</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-800/30 text-gray-400 text-[10px] uppercase tracking-widest font-bold">
                <th className="px-6 py-4">Hub Name</th>
                <th className="px-6 py-4">Disruptions This Month</th>
                <th className="px-6 py-4">Avg. Delay Added</th>
                <th className="px-6 py-4">Severity Level</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {bottlenecks.map((hub) => (
                <tr key={hub.hub} className="hover:bg-gray-800/30 transition-colors">
                  <td className="px-6 py-4 text-sm text-white font-medium">{hub.hub}</td>
                  <td className="px-6 py-4 text-sm text-gray-300">{hub.disruptions}</td>
                  <td className="px-6 py-4 text-sm text-red-400 font-bold">+{hub.avgDelay} hrs</td>
                  <td className="px-6 py-4">
                    <div className="w-full max-w-[100px] h-1.5 bg-gray-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${hub.avgDelay > 15 ? 'bg-red-500' : 'bg-amber-500'}`}
                        style={{ width: `${(hub.avgDelay / 20) * 100}%` }}
                      ></div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
