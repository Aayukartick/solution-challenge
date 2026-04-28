"use client";
import React, { createContext, useContext, useState, useEffect } from 'react';
import mockShipments from '../data/mockShipments.json';
import mockDisruptions from '../data/mockDisruptions.json';
import mockRoutes from '../data/mockRoutes.json';

const SupplyChainContext = createContext();

export const SupplyChainProvider = ({ children }) => {
  const [shipments, setShipments] = useState(mockShipments);
  const [disruptions, setDisruptions] = useState(mockDisruptions);
  const [autoOptimize, setAutoOptimize] = useState(false);
  const [alerts, setAlerts] = useState([]);

  // Derive alerts from shipments flagged as At Risk or Delayed
  useEffect(() => {
    const atRisk = shipments.filter(s => s.status === 'At Risk' || s.status === 'Delayed');
    setAlerts(atRisk);
  }, [shipments]);

  const addDisruption = (disruption) => {
    setDisruptions(prev => [disruption, ...prev]);
    
    // Update affected shipments
    setShipments(prev => prev.map(s => {
      const routeStr = s.route.join(' → ');
      if (routeStr.includes(disruption.affectedRoute.split(' → ')[0]) && 
          routeStr.includes(disruption.affectedRoute.split(' → ')[1])) {
        return { 
          ...s, 
          status: disruption.severity === 'Critical' || disruption.severity === 'High' ? 'Delayed' : 'At Risk',
          riskScore: Math.min(100, s.riskScore + (disruption.severity === 'High' ? 40 : 20))
        };
      }
      return s;
    }));
  };

  const resolveDisruption = (id) => {
    setDisruptions(prev => prev.filter(d => d.id !== id));
    // In a real app, we'd update shipment statuses back to 'On Track' if no other disruptions affect them
  };

  const rerouteShipment = (shipmentId, newRoute) => {
    setShipments(prev => prev.map(s => {
      if (s.id === shipmentId) {
        return {
          ...s,
          route: newRoute,
          status: 'Rerouted',
          riskScore: Math.max(0, s.riskScore - 30),
          activityLog: [
            ...s.activityLog,
            { time: new Date().toISOString(), note: `Rerouted to optimized path` }
          ]
        };
      }
      return s;
    }));
  };

  const toggleAutoOptimize = () => setAutoOptimize(prev => !prev);

  return (
    <SupplyChainContext.Provider value={{
      shipments,
      disruptions,
      alerts,
      autoOptimize,
      addDisruption,
      resolveDisruption,
      rerouteShipment,
      toggleAutoOptimize,
      routes: mockRoutes
    }}>
      {children}
    </SupplyChainContext.Provider>
  );
};

export const useSupplyChain = () => {
  const context = useContext(SupplyChainContext);
  if (!context) {
    throw new Error('useSupplyChain must be used within a SupplyChainProvider');
  }
  return context;
};
