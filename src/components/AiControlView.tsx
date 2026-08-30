import React, { useState } from 'react';
import { useSimulation } from '../context/SimulationContext';
import { 
  Cpu, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  Sliders, 
  ShieldCheck, 
  Gauge, 
  ArrowRight,
  TrendingDown,
  RefreshCw,
  Layers,
  Zap
} from 'lucide-react';

export const AiControlView: React.FC = () => {
  const { metrics, aiEngine, isAiActive, toggleAiControl, stages, triggerCrowdSurge } = useSimulation();

  const [gateThrottling, setGateThrottling] = useState<number>(32);
  const [holdingChamberBatching, setHoldingChamberBatching] = useState<number>(4);
  const [slotRedistributionWindow, setSlotRedistributionWindow] = useState<number>(45);

  return (
    <div className="w-full max-w-[1720px] mx-auto py-4 px-4 space-y-6">
      
      {/* View Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#050b18]/90 backdrop-blur-md rounded-2xl border border-amber-500/25 p-5 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-400/30">
            <Cpu className="w-7 h-7" />
          </div>
          <div>
            <h2 className="font-cinzel text-xl font-bold text-amber-200 tracking-wider">
              AI FLOW GOVERNOR &amp; CONTROL CENTER
            </h2>
            <p className="text-xs text-slate-400 font-outfit">
              Dynamic Throttle Calibration, Holding Chamber Pacing &amp; Time-Slot Inflow Balancer
            </p>
          </div>
        </div>

        {/* Master AI Governor Switch */}
        <div className="flex items-center gap-4">
          <div className="text-right">
            <span className="text-xs text-slate-400 font-outfit uppercase">Governor Status</span>
            <div className="font-mono-numbers text-sm font-bold text-amber-300">
              {isAiActive ? 'ACTIVE (CLOSED-LOOP)' : 'STANDBY (MANUAL)'}
            </div>
          </div>
          <button
            id="btn-ai-control-toggle"
            onClick={toggleAiControl}
            className={`py-2.5 px-6 rounded-xl font-cinzel text-xs font-bold tracking-widest uppercase transition-all duration-300 flex items-center gap-2 cursor-pointer ${
              isAiActive
                ? 'bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.4)] border border-emerald-400'
                : 'bg-gradient-to-r from-amber-600 to-yellow-500 text-amber-950 shadow-[0_0_20px_rgba(212,175,55,0.3)] border border-amber-300'
            }`}
          >
            {isAiActive ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>AI GOVERNOR ACTIVE</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>ENGAGE AI CONTROL</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Grid: AI Algorithm Pacing & Live Gate Modulators */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        
        {/* Module 1: Inflow Gate Metering */}
        <div className="bg-[#050b18]/90 rounded-2xl border border-amber-500/20 p-5 shadow-lg space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="font-cinzel text-sm font-bold text-amber-200 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-amber-400" />
              <span>OUTER GATE METERING</span>
            </h3>
            <span className="text-[10px] font-mono-numbers px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Stage 1
            </span>
          </div>

          <p className="text-xs text-slate-300 font-outfit leading-relaxed">
            Smooths arrival spikes at the outer perimeter before pilgrims enter narrow queue barricades.
          </p>

          <div className="space-y-3 bg-[#091329] p-3.5 rounded-xl border border-slate-800">
            <div className="flex justify-between text-xs font-outfit">
              <span className="text-slate-400">Inflow Dampening Ratio:</span>
              <span className="font-mono-numbers font-bold text-emerald-400">-{gateThrottling}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="60"
              value={gateThrottling}
              onChange={(e) => setGateThrottling(Number(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono-numbers">
              <span>0% (Unrestricted)</span>
              <span>60% (Maximum Hold)</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#091329]/60 border border-slate-800 space-y-1.5 text-xs font-outfit">
            <div className="flex justify-between text-slate-300">
              <span>Current Inflow Setpoint:</span>
              <span className="font-mono-numbers text-amber-200 font-bold">{isAiActive ? '124 / min' : `${metrics.arrivalRate} / min`}</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Sanctum Capacity Limit:</span>
              <span className="font-mono-numbers text-sky-300 font-bold">121 / min</span>
            </div>
          </div>
        </div>

        {/* Module 2: Mandapam Holding Chamber Pacing */}
        <div className="bg-[#050b18]/90 rounded-2xl border border-amber-500/20 p-5 shadow-lg space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="font-cinzel text-sm font-bold text-amber-200 flex items-center gap-2">
              <Layers className="w-4 h-4 text-amber-400" />
              <span>HOLDING CHAMBER PACING</span>
            </h3>
            <span className="text-[10px] font-mono-numbers px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/30">
              Stage 4
            </span>
          </div>

          <p className="text-xs text-slate-300 font-outfit leading-relaxed">
            Releases seated pilgrims in timed micro-batches to prevent crush pressure at the sanctum entrance.
          </p>

          <div className="space-y-3 bg-[#091329] p-3.5 rounded-xl border border-slate-800">
            <div className="flex justify-between text-xs font-outfit">
              <span className="text-slate-400">Release Interval:</span>
              <span className="font-mono-numbers font-bold text-sky-400">{holdingChamberBatching} min</span>
            </div>
            <input
              type="range"
              min="2"
              max="10"
              value={holdingChamberBatching}
              onChange={(e) => setHoldingChamberBatching(Number(e.target.value))}
              className="w-full accent-sky-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono-numbers">
              <span>2 min (Rapid Pulse)</span>
              <span>10 min (Deep Buffer)</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#091329]/60 border border-slate-800 space-y-1.5 text-xs font-outfit">
            <div className="flex justify-between text-slate-300">
              <span>Seated Devotee Comfort:</span>
              <span className="font-bold text-emerald-400">96% (Air Conditioned)</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Surge Absorption Buffer:</span>
              <span className="font-mono-numbers text-amber-300 font-bold">850 Pilgrims</span>
            </div>
          </div>
        </div>

        {/* Module 3: Time-Slot Virtual Redistribution */}
        <div className="bg-[#050b18]/90 rounded-2xl border border-amber-500/20 p-5 shadow-lg space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="font-cinzel text-sm font-bold text-amber-200 flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-amber-400" />
              <span>TIME-SLOT REDISTRIBUTION</span>
            </h3>
            <span className="text-[10px] font-mono-numbers px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
              Predictive
            </span>
          </div>

          <p className="text-xs text-slate-300 font-outfit leading-relaxed">
            Redistributes upcoming advance tokens across lower-demand hour slots when congestion is forecast.
          </p>

          <div className="space-y-3 bg-[#091329] p-3.5 rounded-xl border border-slate-800">
            <div className="flex justify-between text-xs font-outfit">
              <span className="text-slate-400">Smoothing Horizon:</span>
              <span className="font-mono-numbers font-bold text-purple-400">{slotRedistributionWindow} min</span>
            </div>
            <input
              type="range"
              min="15"
              max="90"
              step="15"
              value={slotRedistributionWindow}
              onChange={(e) => setSlotRedistributionWindow(Number(e.target.value))}
              className="w-full accent-purple-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono-numbers">
              <span>15 min</span>
              <span>90 min</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#091329]/60 border border-slate-800 space-y-1.5 text-xs font-outfit">
            <div className="flex justify-between text-slate-300">
              <span>Predicted Wait Reduction:</span>
              <span className="font-bold text-emerald-400">-19 Minutes</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Sanctum Utilization:</span>
              <span className="font-mono-numbers text-sky-300 font-bold">98.2%</span>
            </div>
          </div>
        </div>

      </div>

      {/* Real-time Stage Flow Balance Matrix */}
      <div className="bg-[#050b18]/90 rounded-2xl border border-amber-500/20 p-5 shadow-lg space-y-4">
        <h3 className="font-cinzel text-base font-bold text-amber-200 flex items-center justify-between">
          <span>REAL-TIME STAGE THROUGHPUT BALANCE MATRIX</span>
          <span className="text-xs font-outfit font-normal text-slate-400">6 Monitored Checkpoints</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
          {stages.map((stage) => {
            const isBottleneck = stage.id === 'DARSHAN';
            return (
              <div
                key={stage.id}
                className={`p-3 rounded-xl border flex flex-col justify-between ${
                  isBottleneck && !isAiActive
                    ? 'bg-red-950/40 border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.2)]'
                    : 'bg-[#091329]/80 border-slate-800'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-cinzel text-xs font-bold text-slate-200">{stage.shortName}</span>
                    {isBottleneck && (
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-red-500/20 text-red-300 font-bold">
                        BOTTLENECK
                      </span>
                    )}
                  </div>
                  <div className="font-mono-numbers text-base font-bold text-amber-300">
                    {stage.metricValue}
                  </div>
                </div>

                <div className="pt-2 mt-2 border-t border-slate-800 text-[10px] text-slate-400 flex justify-between">
                  <span>Capacity: {stage.capacity}</span>
                  <span className={stage.statusColor === 'red' ? 'text-red-400' : 'text-emerald-400'}>
                    {stage.densityStatus}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
