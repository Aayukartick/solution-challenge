"use client";
import { useEffect } from 'react';
import { useSupplyChain } from './SupplyChainContext';

const SimulationEngine = () => {
  const { routes, addDisruption, autoOptimize, shipments, rerouteShipment } = useSupplyChain();

  useEffect(() => {
    const interval = setInterval(() => {
      const randomRouteObj = routes[Math.floor(Math.random() * routes.length)];
      const from = randomRouteObj.from;
      const to = randomRouteObj.to;
      const routeStr = `${from} → ${to}`;
      
      const disruptionTypes = ["Weather", "Port Congestion", "Vehicle Breakdown", "Customs Hold"];
      const severities = ["Low", "Medium", "High", "Critical"];
      
      const type = disruptionTypes[Math.floor(Math.random() * disruptionTypes.length)];
      const severity = severities[Math.floor(Math.random() * severities.length)];
      const delay = Math.floor(Math.random() * 24) + 4;

      const newDisruption = {
        id: `DIS-${Math.floor(Math.random() * 10000)}`,
        type,
        affectedRoute: routeStr,
        severity,
        estimatedDelayHrs: delay,
        affectedShipments: [], // Simplified for simulation
        detectedAt: new Date().toISOString(),
        status: "Active"
      };

      addDisruption(newDisruption);

      if (autoOptimize) {
        // Auto-reroute shipments on this route
        shipments.forEach(s => {
          const sRouteStr = s.route.join(' → ');
          if (sRouteStr.includes(from) && sRouteStr.includes(to) && s.status !== 'Delivered') {
            const alt = randomRouteObj.alternatives[0];
            if (alt) {
              const newPath = [from, ...alt.via, to];
              rerouteShipment(s.id, newPath);
            }
          }
        });
      }
    }, Math.random() * 4000 + 8000); // 8-12 seconds

    return () => clearInterval(interval);
  }, [routes, addDisruption, autoOptimize, shipments, rerouteShipment]);

  return null; // This component doesn't render anything
};

export default SimulationEngine;
