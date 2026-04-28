import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import { SupplyChainProvider } from "@/context/SupplyChainContext";
import SimulationEngine from "@/context/SimulationEngine";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Smart Supply Chain | Resilient Logistics",
  description: "Dynamic Supply Chain Optimization Platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-[#0a0f1e] text-gray-200 min-h-screen`}>
        <SupplyChainProvider>
          <SimulationEngine />
          <div className="flex">
            <Sidebar />
            <main className="flex-1 ml-64 p-8 min-h-screen">
              {children}
            </main>
          </div>
        </SupplyChainProvider>
      </body>
    </html>
  );
}
