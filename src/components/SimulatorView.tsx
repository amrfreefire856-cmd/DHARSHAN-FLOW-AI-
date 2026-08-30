import React, { useState } from 'react';
import { useSimulation } from '../context/SimulationContext';
import { 
  Play, 
  Sparkles, 
  RotateCcw, 
  TrendingUp, 
  TrendingDown, 
  Calendar, 
  Sliders, 
  ShieldCheck, 
  Zap,
  Clock,
  Users
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const SimulatorView: React.FC = () => {
  const { 
    whatIfInput, 
    setWhatIfInput, 
    whatIfResult, 
    runWhatIfSimulation, 
    runWhatIfWithAi 
  } = useSimulation();

  const [selectedPreset, setSelectedPreset] = useState<string>('Weekend Surge');

  const presets = [
    { name: 'Standard Day', pilgrims: 300, queue: 600, capacity: 125, duration: 60, desc: 'Nominal weekday pilgrim volume' },
    { name: 'Weekend Surge', pilgrims: 500, queue: 800, capacity: 120, duration: 60, desc: 'Heavy Saturday & Sunday inflow wave' },
    { name: 'Brahmotsavam', pilgrims: 1200, queue: 1800, capacity: 130, duration: 90, desc: 'Annual 9-day grand temple festival surge' },
    { name: 'Vaikunta Ekadasi', pilgrims: 2000, queue: 2400, capacity: 135, duration: 120, desc: 'Peak holy day with round-the-clock queue' },
  ];

  const applyPreset = (preset: typeof presets[0]) => {
    setSelectedPreset(preset.name);
    setWhatIfInput({
      additionalPilgrims: preset.pilgrims,
      currentQueue: preset.queue,
      processingCapacity: preset.capacity,
      durationMinutes: preset.duration,
    });
  };

  return (
    <div className="w-full max-w-[1720px] mx-auto py-4 px-4 space-y-6">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#050b18]/90 backdrop-blur-md rounded-2xl border border-amber-500/25 p-5 shadow-xl">
        <div>
          <h2 className="font-cinzel text-xl font-bold text-amber-200 tracking-wider">
            TEMPLE FLOW WHAT-IF &amp; SCENARIO SIMULATOR
          </h2>
          <p className="text-xs text-slate-400 font-outfit">
            Stress Test Temple Inflow Curves &amp; Quantify AI Flow Governor Stabilization Impact
          </p>
        </div>

        {/* Preset Badges */}
        <div className="flex flex-wrap items-center gap-2">
          {presets.map((p) => (
            <button
              key={p.name}
              id={`btn-preset-${p.name.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => applyPreset(p)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold font-cinzel transition cursor-pointer ${
                selectedPreset === p.name
                  ? 'bg-amber-500/30 text-amber-200 border border-amber-400/50 shadow-sm'
                  : 'bg-[#091329] text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Input Parameters (5 Cols) */}
        <div className="lg:col-span-5 bg-[#050b18]/90 rounded-2xl border border-amber-500/20 p-5 shadow-lg space-y-5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="font-cinzel text-sm font-bold text-amber-200 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-amber-400" />
              <span>SCENARIO PARAMETERS</span>
            </h3>
            <span className="text-xs text-slate-400 font-mono-numbers">{selectedPreset}</span>
          </div>

          <div className="space-y-4 font-outfit">
            {/* Input 1: Additional Pilgrims */}
            <div className="space-y-1.5 bg-[#091329] p-3.5 rounded-xl border border-slate-800">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300">Expected Additional Pilgrims (Wave):</span>
                <span className="font-mono-numbers font-bold text-amber-300">
                  {whatIfInput.additionalPilgrims.toLocaleString()} Devotees
                </span>
              </div>
              <input
                type="range"
                min="100"
                max="2500"
                step="50"
                value={whatIfInput.additionalPilgrims}
                onChange={(e) => setWhatIfInput(prev => ({ ...prev, additionalPilgrims: Number(e.target.value) }))}
                className="w-full accent-amber-400 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono-numbers">
                <span>100</span>
                <span>2,500 Pilgrims</span>
              </div>
            </div>

            {/* Input 2: Current Queue */}
            <div className="space-y-1.5 bg-[#091329] p-3.5 rounded-xl border border-slate-800">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300">Current Queue in Q-Complex:</span>
                <span className="font-mono-numbers font-bold text-amber-300">
                  {whatIfInput.currentQueue.toLocaleString()} Devotees
                </span>
              </div>
              <input
                type="range"
                min="200"
                max="3000"
                step="50"
                value={whatIfInput.currentQueue}
                onChange={(e) => setWhatIfInput(prev => ({ ...prev, currentQueue: Number(e.target.value) }))}
                className="w-full accent-amber-400 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono-numbers">
                <span>200</span>
                <span>3,000</span>
              </div>
            </div>

            {/* Input 3: Sanctum Processing Capacity */}
            <div className="space-y-1.5 bg-[#091329] p-3.5 rounded-xl border border-slate-800">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300">Sanctum Processing Capacity:</span>
                <span className="font-mono-numbers font-bold text-sky-300">
                  {whatIfInput.processingCapacity} Pilgrims / min
                </span>
              </div>
              <input
                type="range"
                min="90"
                max="160"
                step="5"
                value={whatIfInput.processingCapacity}
                onChange={(e) => setWhatIfInput(prev => ({ ...prev, processingCapacity: Number(e.target.value) }))}
                className="w-full accent-sky-400 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono-numbers">
                <span>90/min (Crowded)</span>
                <span>160/min (Rapid Darshan)</span>
              </div>
            </div>

            {/* Input 4: Simulation Duration */}
            <div className="space-y-1.5 bg-[#091329] p-3.5 rounded-xl border border-slate-800">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300">Scenario Horizon:</span>
                <span className="font-mono-numbers font-bold text-purple-300">
                  {whatIfInput.durationMinutes} Minutes
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2 pt-1">
                {[30, 60, 90, 120].map((mins) => (
                  <button
                    key={mins}
                    onClick={() => setWhatIfInput(prev => ({ ...prev, durationMinutes: mins }))}
                    className={`py-1 rounded-lg text-xs font-mono-numbers font-bold transition cursor-pointer ${
                      whatIfInput.durationMinutes === mins
                        ? 'bg-purple-950 border border-purple-400 text-purple-200'
                        : 'bg-[#040814] text-slate-400 border border-slate-800 hover:text-slate-200'
                    }`}
                  >
                    {mins}m
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              id="btn-simulator-run-unmanaged"
              onClick={runWhatIfSimulation}
              className="py-2.5 px-4 rounded-xl bg-gradient-to-r from-slate-800 to-slate-700 hover:from-slate-700 hover:to-slate-600 border border-slate-600 text-slate-200 text-xs font-bold font-cinzel tracking-wider transition cursor-pointer"
            >
              RUN UNMANAGED
            </button>
            <button
              id="btn-simulator-run-ai"
              onClick={runWhatIfWithAi}
              className="py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-700 via-teal-600 to-emerald-700 hover:from-emerald-600 hover:to-teal-500 border border-emerald-400 text-white text-xs font-bold font-cinzel tracking-wider flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(16,185,129,0.3)] transition cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>LET AI OPTIMIZE</span>
            </button>
          </div>
        </div>

        {/* Right: Detailed Simulation Outcome Comparison (7 Cols) */}
        <div className="lg:col-span-7 space-y-5">
          
          {/* Side-by-side Big Metric Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Unmanaged Outcome */}
            <div className="bg-[#050b18]/90 rounded-2xl border border-red-500/40 p-5 shadow-lg space-y-4">
              <div className="flex items-center justify-between border-b border-red-500/30 pb-2.5">
                <span className="font-cinzel text-sm font-bold text-red-300">
                  WITHOUT AI FLOW GOVERNOR
                </span>
                <span className="text-[10px] uppercase font-bold text-red-400 bg-red-950/80 px-2 py-0.5 rounded border border-red-500/40">
                  Unmanaged
                </span>
              </div>

              <div className="space-y-3 font-outfit">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-400">Peak Queue Length:</span>
                  <span className="font-mono-numbers text-xl font-bold text-red-400">
                    {whatIfResult.withoutAi.peakQueue.toLocaleString()} Pilgrims
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-400">Average Devotee Wait:</span>
                  <span className="font-mono-numbers text-xl font-bold text-red-300">
                    {whatIfResult.withoutAi.avgWaitMin} min
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-400">Congestion Severity:</span>
                  <span className="text-xs font-bold text-red-400 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                    {whatIfResult.withoutAi.congestionRisk} Risk
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-400">Flow Stability:</span>
                  <span className="text-xs font-bold text-red-400">
                    {whatIfResult.withoutAi.flowStability} (Gridlock Backpressure)
                  </span>
                </div>
              </div>
            </div>

            {/* AI Managed Outcome */}
            <div className="bg-[#050b18]/90 rounded-2xl border border-emerald-500/50 p-5 shadow-lg space-y-4 bg-gradient-to-b from-emerald-950/20 to-transparent">
              <div className="flex items-center justify-between border-b border-emerald-500/30 pb-2.5">
                <span className="font-cinzel text-sm font-bold text-emerald-300">
                  WITH DARSHAN FLOW AI
                </span>
                <span className="text-[10px] uppercase font-bold text-emerald-300 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-500/50">
                  Optimized
                </span>
              </div>

              <div className="space-y-3 font-outfit">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-400">Peak Queue Length:</span>
                  <span className="font-mono-numbers text-xl font-bold text-emerald-400">
                    {whatIfResult.withAi.peakQueue.toLocaleString()} Pilgrims
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-400">Average Devotee Wait:</span>
                  <span className="font-mono-numbers text-xl font-bold text-emerald-300">
                    {whatIfResult.withAi.avgWaitMin} min
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-400">Congestion Severity:</span>
                  <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    {whatIfResult.withAi.congestionRisk} Envelope
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-400">Flow Stability:</span>
                  <span className="text-xs font-bold text-emerald-300">
                    {whatIfResult.withAi.flowStability} (Continuous Smooth Flow)
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* AI Advantage Summary Banner */}
          <div className="bg-[#091329] rounded-2xl border border-amber-400/30 p-4 flex items-center justify-between shadow-md">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-400/40">
                <TrendingDown className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h4 className="font-cinzel text-sm font-bold text-amber-200">
                  TOTAL DEVOTEE TIME SAVED IN SCENARIO
                </h4>
                <p className="text-xs text-slate-300 font-outfit">
                  AI pacing saves <span className="text-emerald-400 font-bold font-mono-numbers">~{whatIfResult.withAi.savedWaitTimeMin} minutes</span> per devotee while preserving maximum sanctum throughput of 100%.
                </p>
              </div>
            </div>
            <div className="text-right font-mono-numbers">
              <span className="text-2xl font-bold text-emerald-300">
                -34.8%
              </span>
              <span className="block text-[10px] text-slate-400 font-outfit">Queue Reduction</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
