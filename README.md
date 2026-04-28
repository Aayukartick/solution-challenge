# SmartSupplyChain: Resilient Logistics & Dynamic Optimization

SmartSupplyChain is a modern Next.js 14 web application designed to monitor global logistics networks in real-time. It preemptively detects transit disruptions (weather, port congestion, breakdowns) and recommends optimized route adjustments using a live simulation engine.

## 🚀 Key Features

- **Command Dashboard:** Live SVG-based world map with animated shipment paths and real-time KPIs.
- **Shipment Registry:** Filterable and searchable registry of all active and completed shipments.
- **Disruption Monitor:** Real-time feed of detected risks with severity levels and historical impact heatmaps.
- **Route Optimization Center:** Preemptive rerouting queue with AI-confidence scores and an "Auto-Optimize" toggle.
- **Performance Analytics:** Comprehensive dashboards tracking on-time rates, delay avoidance, and bottleneck trends.
- **Simulation Engine:** In-memory event generator that injects disruptions and calculates impacts every 8-12 seconds.

## 🛠 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **State Management:** React Context API + Hooks
- **Data Visualization:** Recharts
- **Icons:** Lucide React
- **Maps:** Custom Animated SVG

## 📂 Project Structure

```text
/app
  /page.jsx                # Command Dashboard
  /shipments/page.jsx      # Shipment Registry
  /disruptions/page.jsx    # Disruption Monitor
  /rerouting/page.jsx      # Route Optimization
  /analytics/page.jsx      # Performance Analytics
  layout.jsx               # Global layout & Context Provider
/components
  ShipmentMap.jsx          # SVG-based world map
  StatCard.jsx             # KPI display cards
  Sidebar.jsx              # Main navigation
  AlertBanner.jsx          # Real-time warning system
/context
  SupplyChainContext.jsx   # Global application state
  SimulationEngine.jsx     # Live event simulator
/data
  mockShipments.json       # Seed shipment data
  mockDisruptions.json     # Initial disruption data
  mockAnalytics.json       # Historical performance data
```

## 🏁 Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open the application:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📡 Simulation Details

The application features a built-in `SimulationEngine` that runs in the background. It randomly selects routes and injects disruption events (e.g., Storms in Shanghai → LA). 

- **Manual Mode:** Alerts appear in the dashboard and rerouting center, requiring user approval.
- **Auto-Optimize Mode:** The system automatically selects and applies the best alternative route when a disruption is detected.

---
*Built with ❤️ for resilient supply chains.*
