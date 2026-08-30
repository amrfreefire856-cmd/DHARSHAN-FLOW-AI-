import React from 'react';
import { SimulationProvider, useSimulation } from './context/SimulationContext';
import { Header } from './components/Header';
import { LeftMetricsPanel } from './components/LeftMetricsPanel';
import { VirtualTempleSimulation } from './components/VirtualTempleSimulation';
import { AiFlowEnginePanel } from './components/AiFlowEnginePanel';
import { BottomDashboard } from './components/BottomDashboard';
import { AiControlView } from './components/AiControlView';
import { SimulatorView } from './components/SimulatorView';
import { InsightsView } from './components/InsightsView';
import { ReportsView } from './components/ReportsView';
import { Footer } from './components/Footer';
import { NotificationToast } from './components/NotificationToast';

const MainAppContent: React.FC = () => {
  const { activeTab } = useSimulation();

  return (
    <div className="min-h-screen bg-[#040812] temple-radial-bg text-slate-100 flex flex-col justify-between selection:bg-amber-500/30 selection:text-amber-200">
      
      {/* Header */}
      <Header />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-[1920px] mx-auto px-2 sm:px-4 lg:px-6 py-4 flex flex-col">
        {activeTab === 'LIVE_FLOW' && (
          <div className="flex flex-col gap-4">
            
            {/* Top Row: Left Panel + Center Virtual Temple + Right AI Flow Engine (16:9 Command Center Grid) */}
            <div className="flex flex-col lg:flex-row gap-4 items-stretch">
              
              {/* Left Information Panel */}
              <div className="w-full lg:w-72 xl:w-80 shrink-0 flex">
                <LeftMetricsPanel />
              </div>

              {/* Center Digital Twin Temple Simulation */}
              <div className="w-full flex-1 flex">
                <VirtualTempleSimulation />
              </div>

              {/* Right AI Flow Engine Panel */}
              <div className="w-full lg:w-80 xl:w-96 shrink-0 flex">
                <AiFlowEnginePanel />
              </div>

            </div>

            {/* Bottom Row: 5 Cards Grid */}
            <div className="w-full">
              <BottomDashboard />
            </div>

          </div>
        )}

        {activeTab === 'AI_CONTROL' && <AiControlView />}
        {activeTab === 'SIMULATOR' && <SimulatorView />}
        {activeTab === 'INSIGHTS' && <InsightsView />}
        {activeTab === 'REPORTS' && <ReportsView />}
      </main>

      {/* Footer */}
      <Footer />

      {/* Notification Toast */}
      <NotificationToast />

    </div>
  );
};

export default function App() {
  return (
    <SimulationProvider>
      <MainAppContent />
    </SimulationProvider>
  );
}
