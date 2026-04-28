"use client";
import React from 'react';

const hubs = {
  "Shanghai": { x: 820, y: 350 },
  "Rotterdam": { x: 480, y: 220 },
  "Dubai": { x: 600, y: 340 },
  "Los Angeles": { x: 150, y: 330 },
  "Mumbai": { x: 680, y: 400 },
  "Singapore": { x: 780, y: 480 },
  "New York": { x: 280, y: 280 },
  "Lagos": { x: 490, y: 480 }
};

const ShipmentMap = ({ shipments }) => {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden relative h-[500px]">
      <div className="absolute top-4 left-6 z-10">
        <h2 className="text-lg font-bold text-white">Global Network Traffic</h2>
        <p className="text-sm text-gray-400">Real-time transit simulation</p>
      </div>
      
      <svg viewBox="0 0 1000 600" className="w-full h-full bg-[#0d1117]">
        {/* World Map Background Placeholder */}
        <rect width="1000" height="600" fill="#0a0f1e" />
        
        {/* Routes */}
        {shipments.map((s, i) => {
          if (s.status === 'Delivered') return null;
          
          const points = s.route.map(hub => hubs[hub]).filter(Boolean);
          if (points.length < 2) return null;

          const pathD = `M ${points.map(p => `${p.x} ${p.y}`).join(' L ')}`;
          
          return (
            <path
              key={`route-${s.id}`}
              d={pathD}
              fill="none"
              stroke={s.status === 'Delayed' ? '#ef4444' : s.status === 'At Risk' ? '#eab308' : '#22c55e'}
              strokeWidth="2"
              strokeDasharray="6 4"
              className="opacity-20"
            />
          );
        })}

        {/* Hubs */}
        {Object.entries(hubs).map(([name, pos]) => (
          <g key={name} className="group cursor-pointer">
            <circle cx={pos.x} cy={pos.y} r="4" fill="#3b82f6" className="animate-pulse" />
            <circle cx={pos.x} cy={pos.y} r="12" fill="#3b82f6" fillOpacity="0.1" />
            <text x={pos.x} y={pos.y + 20} textAnchor="middle" fill="#9ca3af" fontSize="10" className="pointer-events-none uppercase tracking-wider font-semibold">
              {name}
            </text>
          </g>
        ))}

        {/* Active Shipments */}
        {shipments.map((s, i) => {
          if (s.status === 'Delivered') return null;
          
          const points = s.route.map(hub => hubs[hub]).filter(Boolean);
          if (points.length < 2) return null;

          const color = s.status === 'Delayed' ? '#ef4444' : s.status === 'At Risk' ? '#eab308' : '#22c55e';
          
          return (
            <g key={`shipment-${s.id}`}>
              <circle r="5" fill={color} className={s.status === 'At Risk' || s.status === 'Delayed' ? 'animate-pulse' : ''}>
                <animateMotion
                  dur={`${Math.random() * 5 + 10}s`}
                  repeatCount="indefinite"
                  path={`M ${points.map(p => `${p.x} ${p.y}`).join(' L ')}`}
                />
              </circle>
            </g>
          );
        })}
      </svg>

      <div className="absolute bottom-4 right-6 flex gap-4 text-xs">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
          <span className="text-gray-400">On Track</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
          <span className="text-gray-400">At Risk</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
          <span className="text-gray-400">Disrupted</span>
        </div>
      </div>
    </div>
  );
};

export default ShipmentMap;
