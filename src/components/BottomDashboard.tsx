import React, { useState } from 'react';
import { useSimulation } from '../context/SimulationContext';
import { 
  Play, 
  Sparkles, 
  PlusCircle, 
  Clock, 
  Users, 
  CheckCircle, 
  AlertCircle, 
  ArrowRight,
  TrendingDown,
  Layers,
  ChevronRight
} from 'lucide-react';

export const BottomDashboard: React.FC = () => {
  const { 
    normalVsAiMode, 
    setNormalVsAiMode, 
    whatIfInput, 
    setWhatIfInput, 
    whatIfResult, 
    runWhatIfSimulation, 
    runWhatIfWithAi,
    observations,
    addObservation,
    systemTime
  } = useSimulation();

  // Local form state for Live Observation Input
  const [obsTimestamp, setObsTimestamp] = useState<string>('10:25 AM');
  const [obsEntering, setObsEntering] = useState<number>(178);
  const [obsProcessed, setObsProcessed] = useState<number>(121);
  const [obsQueue, setObsQueue] = useState<number>(1284);
  const [obsWait, setObsWait] = useState<number>(42);

  const handleAddObservation = (e: React.FormEvent) => {
    e.preventDefault();
    addObservation({
      time: obsTimestamp || systemTime,
      entering: Number(obsEntering),
      processed: Number(obsProcessed),
      queue: Number(obsQueue),
      wait: Number(obsWait),
    });
  };

  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3.5 pt-2">
      
      {/* 1. NORMAL FLOW vs AI OPTIMIZED FLOW CARD */}
      <div id="card-normal-vs-ai" className="bg-[#050b18]/90 backdrop-blur-md rounded-2xl border border-amber-500/25 p-4 flex flex-col justify-between shadow-[0_8px_25px_rgba(0,0,0,0.5)]">
        <div>
          <div className="text-[11px] font-cinzel font-bold text-amber-200 tracking-wider mb-2.5 text-center uppercase">
            NORMAL FLOW vs AI OPTIMIZED FLOW
          </div>

          {/* Toggle Buttons */}
          <div className="flex items-center gap-1.5 p-1 bg-[#091329] rounded-xl border border-amber-500/20 mb-3">
            <button
              id="btn-mode-normal"
              onClick={() => setNormalVsAiMode('NORMAL')}
              className={`flex-1 py-1 text-[10px] font-bold tracking-wider rounded-lg transition cursor-pointer ${
                normalVsAiMode === 'NORMAL'
                  ? 'bg-red-950/80 text-red-300 border border-red-500/50 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              NORMAL FLOW
            </button>
            <button
              id="btn-mode-ai"
              onClick={() => setNormalVsAiMode('AI_OPTIMIZED')}
              className={`flex-1 py-1 text-[10px] font-bold tracking-wider rounded-lg transition cursor-pointer ${
                normalVsAiMode === 'AI_OPTIMIZED'
                  ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/50 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              AI OPTIMIZED
            </button>
          </div>

          {/* Metric Comparison Values */}
          <div className="space-y-2.5">
            <div className="flex justify-between items-center bg-[#091329]/70 p-2 rounded-xl border border-slate-800">
              <div>
                <span className="text-[10px] text-slate-400 font-outfit uppercase">Average Wait Time</span>
                <div className="font-mono-numbers text-base font-bold text-slate-200">
                  {normalVsAiMode === 'NORMAL' ? '58 min' : '39 min'}
                </div>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-400 font-outfit uppercase">Peak Queue</span>
                <div className="font-mono-numbers text-base font-bold text-amber-300">
                  {normalVsAiMode === 'NORMAL' ? '3,420' : '2,100'}
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center bg-[#091329]/70 p-2 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 font-outfit uppercase">Flow Stability</span>
              <div className="flex items-center gap-1.5 font-bold text-xs">
                {normalVsAiMode === 'NORMAL' ? (
                  <>
                    <span className="w-2 h-2 rounded-full bg-red-500" />
                    <span className="text-red-400">Poor (Unmanaged)</span>
                  </>
                ) : (
                  <>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-emerald-300">Stable (Governor)</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-2 text-center border-t border-slate-800/80 mt-2">
          <p className="text-[9px] text-slate-500 italic">
            * Results are from simulation based on prototype parameters.
          </p>
          {/* Temple Silhouette */}
          <div className="mt-1.5 opacity-40 flex justify-center text-amber-400">
            <svg viewBox="0 0 100 24" className="w-20 h-5 fill-current">
              <path d="M50 2 L53 8 L47 8 Z" />
              <path d="M44 8 H56 L59 15 H41 Z" />
              <path d="M35 15 H65 L68 22 H32 Z" />
            </svg>
          </div>
        </div>
      </div>

      {/* 2. WHAT-IF SIMULATOR CARD */}
      <div id="card-what-if-simulator" className="bg-[#050b18]/90 backdrop-blur-md rounded-2xl border border-amber-500/25 p-4 flex flex-col justify-between shadow-[0_8px_25px_rgba(0,0,0,0.5)]">
        <div>
          <div className="text-[11px] font-cinzel font-bold text-amber-200 tracking-wider mb-2.5 text-center uppercase">
            WHAT-IF SIMULATOR
          </div>

          <div className="space-y-1.5">
            {/* Input 1 */}
            <div className="flex items-center justify-between bg-[#091329] px-2.5 py-1.5 rounded-xl border border-amber-500/20">
              <label className="text-[10px] text-slate-300 font-outfit">Expected Additional Pilgrims</label>
              <input
                id="input-additional-pilgrims"
                type="number"
                value={whatIfInput.additionalPilgrims}
                onChange={(e) => setWhatIfInput(prev => ({ ...prev, additionalPilgrims: Number(e.target.value) }))}
                className="w-16 bg-[#040814] text-amber-200 text-xs font-mono-numbers font-bold text-right px-1.5 py-0.5 rounded border border-amber-500/30 focus:outline-none focus:border-amber-400"
              />
            </div>

            {/* Input 2 */}
            <div className="flex items-center justify-between bg-[#091329] px-2.5 py-1.5 rounded-xl border border-amber-500/20">
              <label className="text-[10px] text-slate-300 font-outfit">Current Queue</label>
              <input
                id="input-current-queue"
                type="number"
                value={whatIfInput.currentQueue}
                onChange={(e) => setWhatIfInput(prev => ({ ...prev, currentQueue: Number(e.target.value) }))}
                className="w-16 bg-[#040814] text-amber-200 text-xs font-mono-numbers font-bold text-right px-1.5 py-0.5 rounded border border-amber-500/30 focus:outline-none focus:border-amber-400"
              />
            </div>

            {/* Input 3 */}
            <div className="flex items-center justify-between bg-[#091329] px-2.5 py-1.5 rounded-xl border border-amber-500/20">
              <label className="text-[10px] text-slate-300 font-outfit">Processing Capacity</label>
              <div className="flex items-center gap-1">
                <input
                  id="input-processing-capacity"
                  type="number"
                  value={whatIfInput.processingCapacity}
                  onChange={(e) => setWhatIfInput(prev => ({ ...prev, processingCapacity: Number(e.target.value) }))}
                  className="w-12 bg-[#040814] text-amber-200 text-xs font-mono-numbers font-bold text-right px-1.5 py-0.5 rounded border border-amber-500/30 focus:outline-none focus:border-amber-400"
                />
                <span className="text-[9px] text-slate-400">/min</span>
              </div>
            </div>

            {/* Input 4 */}
            <div className="flex items-center justify-between bg-[#091329] px-2.5 py-1.5 rounded-xl border border-amber-500/20">
              <label className="text-[10px] text-slate-300 font-outfit">Simulation Duration</label>
              <div className="flex items-center gap-1">
                <input
                  id="input-duration-minutes"
                  type="number"
                  value={whatIfInput.durationMinutes}
                  onChange={(e) => setWhatIfInput(prev => ({ ...prev, durationMinutes: Number(e.target.value) }))}
                  className="w-12 bg-[#040814] text-amber-200 text-xs font-mono-numbers font-bold text-right px-1.5 py-0.5 rounded border border-amber-500/30 focus:outline-none focus:border-amber-400"
                />
                <span className="text-[9px] text-slate-400">min</span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-1.5 pt-2">
          <button
            id="btn-run-whatif-sim"
            onClick={runWhatIfSimulation}
            className="w-full py-1.5 px-3 rounded-xl bg-gradient-to-r from-sky-900 to-indigo-900 hover:from-sky-800 hover:to-indigo-800 border border-sky-500/40 text-sky-200 text-xs font-bold tracking-wider transition cursor-pointer"
          >
            RUN SIMULATION
          </button>
          <button
            id="btn-run-whatif-ai"
            onClick={runWhatIfWithAi}
            className="w-full py-1.5 px-3 rounded-xl bg-gradient-to-r from-emerald-900 via-teal-800 to-emerald-900 hover:from-emerald-800 hover:to-teal-700 border border-emerald-400/50 text-emerald-200 text-xs font-bold tracking-wider flex items-center justify-center gap-1 shadow-[0_0_12px_rgba(16,185,129,0.25)] transition cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>LET AI OPTIMIZE →</span>
          </button>
        </div>
      </div>

      {/* 3. SIMULATION PREVIEW (SIDE-BY-SIDE CARD) */}
      <div id="card-simulation-preview" className="bg-[#050b18]/90 backdrop-blur-md rounded-2xl border border-amber-500/25 p-4 flex flex-col justify-between shadow-[0_8px_25px_rgba(0,0,0,0.5)]">
        <div>
          <div className="text-[11px] font-cinzel font-bold text-amber-200 tracking-wider mb-2.5 text-center uppercase">
            SIMULATION PREVIEW
          </div>

          {/* Side by side Headers */}
          <div className="grid grid-cols-2 gap-2 text-center text-[10px] font-bold tracking-wider mb-2">
            <div className="py-1 rounded bg-red-950/60 border border-red-500/40 text-red-300">
              WITHOUT AI
            </div>
            <div className="py-1 rounded bg-emerald-950/60 border border-emerald-500/40 text-emerald-300">
              WITH AI
            </div>
          </div>

          {/* Side by side visuals / metrics */}
          <div className="relative bg-[#091329] rounded-xl p-2.5 border border-amber-500/20">
            {/* Center VS Badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-amber-500 text-amber-950 font-bold text-[10px] flex items-center justify-center shadow-lg border border-amber-200 z-10 font-cinzel">
              VS
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Without AI Column */}
              <div className="text-center space-y-2 border-r border-slate-800 pr-2">
                <div>
                  <span className="text-[9px] text-slate-400 font-outfit uppercase">Projected Peak</span>
                  <div className="font-mono-numbers text-sm font-bold text-red-400">
                    {whatIfResult.withoutAi.peakQueue.toLocaleString()}
                  </div>
                  <span className="text-[8px] text-slate-500">People</span>
                </div>
                <div>
                  <span className="text-[9px] text-slate-400 font-outfit uppercase">Projected Wait</span>
                  <div className="font-mono-numbers text-sm font-bold text-red-300">
                    {whatIfResult.withoutAi.avgWaitMin} min
                  </div>
                </div>
              </div>

              {/* With AI Column */}
              <div className="text-center space-y-2 pl-2">
                <div>
                  <span className="text-[9px] text-slate-400 font-outfit uppercase">Projected Peak</span>
                  <div className="font-mono-numbers text-sm font-bold text-emerald-400">
                    {whatIfResult.withAi.peakQueue.toLocaleString()}
                  </div>
                  <span className="text-[8px] text-slate-500">People</span>
                </div>
                <div>
                  <span className="text-[9px] text-slate-400 font-outfit uppercase">Projected Wait</span>
                  <div className="font-mono-numbers text-sm font-bold text-emerald-300">
                    {whatIfResult.withAi.avgWaitMin} min
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-2 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-center mt-2">
          <div className="text-[10px] text-emerald-300 font-bold flex items-center justify-center gap-1">
            <TrendingDown className="w-3.5 h-3.5" />
            <span>AI Saves ~{whatIfResult.withAi.savedWaitTimeMin} min/pilgrim</span>
          </div>
        </div>
      </div>

      {/* 4. LIVE DATA INPUT & OBSERVATION LOG CARD */}
      <div id="card-live-data-input" className="bg-[#050b18]/90 backdrop-blur-md rounded-2xl border border-amber-500/25 p-3 flex flex-col justify-between shadow-[0_8px_25px_rgba(0,0,0,0.5)]">
        <div>
          <div className="text-[11px] font-cinzel font-bold text-amber-200 tracking-wider mb-2 text-center uppercase">
            LIVE DATA INPUT
          </div>

          {/* Compact Input Form */}
          <form onSubmit={handleAddObservation} className="space-y-1 mb-2">
            <div className="grid grid-cols-2 gap-1 text-[9px]">
              <div className="flex items-center justify-between bg-[#091329] px-1.5 py-1 rounded border border-slate-800">
                <span className="text-slate-400">Time</span>
                <input
                  type="text"
                  value={obsTimestamp}
                  onChange={(e) => setObsTimestamp(e.target.value)}
                  className="w-14 bg-transparent text-amber-200 text-right font-mono-numbers focus:outline-none"
                />
              </div>
              <div className="flex items-center justify-between bg-[#091329] px-1.5 py-1 rounded border border-slate-800">
                <span className="text-slate-400">Entering</span>
                <input
                  type="number"
                  value={obsEntering}
                  onChange={(e) => setObsEntering(Number(e.target.value))}
                  className="w-10 bg-transparent text-emerald-300 text-right font-mono-numbers focus:outline-none"
                />
              </div>
              <div className="flex items-center justify-between bg-[#091329] px-1.5 py-1 rounded border border-slate-800">
                <span className="text-slate-400">Processed</span>
                <input
                  type="number"
                  value={obsProcessed}
                  onChange={(e) => setObsProcessed(Number(e.target.value))}
                  className="w-10 bg-transparent text-sky-300 text-right font-mono-numbers focus:outline-none"
                />
              </div>
              <div className="flex items-center justify-between bg-[#091329] px-1.5 py-1 rounded border border-slate-800">
                <span className="text-slate-400">Queue</span>
                <input
                  type="number"
                  value={obsQueue}
                  onChange={(e) => setObsQueue(Number(e.target.value))}
                  className="w-12 bg-transparent text-amber-300 text-right font-mono-numbers focus:outline-none"
                />
              </div>
            </div>

            <button
              id="btn-add-observation"
              type="submit"
              className="w-full py-1 rounded-lg bg-amber-950/70 hover:bg-amber-900/80 border border-amber-500/40 text-amber-200 text-[10px] font-bold tracking-wider transition cursor-pointer"
            >
              ADD OBSERVATION
            </button>
          </form>

          {/* Observation Log Table */}
          <div className="text-[10px] font-bold text-slate-300 font-cinzel text-center border-t border-slate-800 pt-1 mb-1">
            LIVE OBSERVATION LOG
          </div>

          <div className="max-h-[75px] overflow-y-auto pr-1 text-[9px] font-mono-numbers space-y-1">
            <div className="grid grid-cols-5 text-slate-500 font-bold border-b border-slate-800 pb-0.5">
              <span>TIME</span>
              <span>ENTR</span>
              <span>PROC</span>
              <span>QUEUE</span>
              <span>WAIT</span>
            </div>
            {observations.map((obs) => (
              <div key={obs.id} className="grid grid-cols-5 text-slate-300 hover:bg-slate-800/40 py-0.5 rounded">
                <span className="text-slate-400">{obs.time}</span>
                <span className="text-emerald-400">{obs.entering}</span>
                <span className="text-sky-400">{obs.processed}</span>
                <span className="text-amber-200">{obs.queue}</span>
                <span className="text-slate-300">{obs.wait}m</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 5. HOW DARSHAN FLOW AI THINKS CARD */}
      <div id="card-ai-thinking" className="bg-[#050b18]/90 backdrop-blur-md rounded-2xl border border-amber-500/25 p-3.5 flex flex-col justify-between shadow-[0_8px_25px_rgba(0,0,0,0.5)]">
        <div>
          <div className="text-[11px] font-cinzel font-bold text-amber-200 tracking-wider mb-2 text-center uppercase flex items-center justify-center gap-1.5">
            <span>HOW DARSHAN FLOW AI THINKS</span>
          </div>

          <div className="space-y-1.5 text-[10px] font-outfit">
            
            {/* Step 01 */}
            <div className="flex items-start gap-2 bg-[#091329]/60 p-1.5 rounded-lg border border-slate-800">
              <div className="w-5 h-5 rounded-full bg-emerald-950 border border-emerald-500/60 text-emerald-400 font-mono-numbers text-[9px] font-bold flex items-center justify-center shrink-0">
                01
              </div>
              <div>
                <span className="font-bold text-emerald-300 tracking-wider">SENSE:</span>{' '}
                <span className="text-slate-300 text-[9px]">Collect real-time flow data from all stages.</span>
              </div>
            </div>

            {/* Step 02 */}
            <div className="flex items-start gap-2 bg-[#091329]/60 p-1.5 rounded-lg border border-slate-800">
              <div className="w-5 h-5 rounded-full bg-amber-950 border border-amber-500/60 text-amber-400 font-mono-numbers text-[9px] font-bold flex items-center justify-center shrink-0">
                02
              </div>
              <div>
                <span className="font-bold text-amber-300 tracking-wider">UNDERSTAND:</span>{' '}
                <span className="text-slate-300 text-[9px]">Calculate arrival, processing & queue status.</span>
              </div>
            </div>

            {/* Step 03 */}
            <div className="flex items-start gap-2 bg-[#091329]/60 p-1.5 rounded-lg border border-slate-800">
              <div className="w-5 h-5 rounded-full bg-orange-950 border border-orange-500/60 text-orange-400 font-mono-numbers text-[9px] font-bold flex items-center justify-center shrink-0">
                03
              </div>
              <div>
                <span className="font-bold text-orange-300 tracking-wider">PREDICT:</span>{' '}
                <span className="text-slate-300 text-[9px]">Forecast future queue growth & risk.</span>
              </div>
            </div>

            {/* Step 04 */}
            <div className="flex items-start gap-2 bg-[#091329]/60 p-1.5 rounded-lg border border-slate-800">
              <div className="w-5 h-5 rounded-full bg-red-950 border border-red-500/60 text-red-400 font-mono-numbers text-[9px] font-bold flex items-center justify-center shrink-0">
                04
              </div>
              <div>
                <span className="font-bold text-red-300 tracking-wider">IDENTIFY:</span>{' '}
                <span className="text-slate-300 text-[9px]">Detect bottleneck causing imbalance.</span>
              </div>
            </div>

            {/* Step 05 */}
            <div className="flex items-start gap-2 bg-[#091329]/60 p-1.5 rounded-lg border border-slate-800">
              <div className="w-5 h-5 rounded-full bg-purple-950 border border-purple-500/60 text-purple-300 font-mono-numbers text-[9px] font-bold flex items-center justify-center shrink-0">
                05
              </div>
              <div>
                <span className="font-bold text-purple-300 tracking-wider">OPTIMIZE:</span>{' '}
                <span className="text-slate-300 text-[9px]">Recommend controlled inflow pacing.</span>
              </div>
            </div>

            {/* Step 06 */}
            <div className="flex items-start gap-2 bg-[#091329]/60 p-1.5 rounded-lg border border-slate-800">
              <div className="w-5 h-5 rounded-full bg-sky-950 border border-sky-500/60 text-sky-400 font-mono-numbers text-[9px] font-bold flex items-center justify-center shrink-0">
                06
              </div>
              <div>
                <span className="font-bold text-sky-300 tracking-wider">REBALANCE:</span>{' '}
                <span className="text-slate-300 text-[9px]">Continuously monitor & adjust in real-time.</span>
              </div>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
};
