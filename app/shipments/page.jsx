"use client";
import React, { useState } from 'react';
import { useSupplyChain } from '@/context/SupplyChainContext';
import { Search, Filter, ArrowRight, Info } from 'lucide-react';

export default function ShipmentsPage() {
  const { shipments } = useSupplyChain();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredShipments = shipments.filter(s => {
    const matchesSearch = s.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         s.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         s.destination.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "All" || s.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'On Track': return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'At Risk': return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      case 'Delayed': return 'bg-red-500/10 text-red-500 border-red-500/20';
      case 'Rerouted': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'Delivered': return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
      default: return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Shipment Registry</h1>
        <p className="text-gray-400">Manage and track your global inventory in transit</p>
      </header>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-gray-800 flex flex-col md:flex-row gap-4 justify-between bg-gray-900/50">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input 
              type="text" 
              placeholder="Search by ID, Origin or Destination..." 
              className="w-full bg-gray-800 border border-gray-700 rounded-xl py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex gap-2">
            {['All', 'On Track', 'At Risk', 'Delayed', 'Rerouted', 'Delivered'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  statusFilter === status 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-gray-200'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-800/30 text-gray-400 text-xs uppercase tracking-widest font-bold">
                <th className="px-6 py-4">Shipment ID</th>
                <th className="px-6 py-4">Route</th>
                <th className="px-6 py-4">Cargo & Carrier</th>
                <th className="px-6 py-4">ETA</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Risk</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {filteredShipments.map((s) => (
                <tr key={s.id} className="hover:bg-gray-800/30 transition-colors group">
                  <td className="px-6 py-5 font-mono text-sm text-blue-400 font-bold">{s.id}</td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2 text-sm text-white font-medium">
                      {s.origin} <ArrowRight size={14} className="text-gray-600" /> {s.destination}
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="text-sm text-white font-medium">{s.cargo}</div>
                    <div className="text-xs text-gray-500">{s.carrier}</div>
                  </td>
                  <td className="px-6 py-5 text-sm text-gray-300">
                    {new Date(s.eta).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-5">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase border ${getStatusColor(s.status)}`}>
                      {s.status}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="w-16 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${
                          s.riskScore > 70 ? 'bg-red-500' : s.riskScore > 30 ? 'bg-amber-500' : 'bg-green-500'
                        }`}
                        style={{ width: `${s.riskScore}%` }}
                      ></div>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button className="p-2 text-gray-500 hover:text-blue-500 hover:bg-blue-500/10 rounded-lg transition-all">
                      <Info size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {filteredShipments.length === 0 && (
            <div className="py-20 text-center">
              <Package className="mx-auto text-gray-700 mb-4" size={48} />
              <p className="text-gray-500 font-medium">No shipments found matching your filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
