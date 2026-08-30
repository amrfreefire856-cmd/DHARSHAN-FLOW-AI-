import React, { useState } from 'react';
import { useSimulation } from '../context/SimulationContext';
import { Brain, Cpu, Sparkles, AlertCircle, CheckCircle2, TrendingUp, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

export const AiFlowEnginePanel: React.FC = () => {
  const { metrics, aiEngine, isAiActive, toggleAiControl, projectionData } = useSimulation();
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);

  // SVG Chart Dimensions
  const chartWidth = 300;
  const chartHeight = 110;
  const maxQueueVal = 4200;

  const getSvgCoordinates = (minute: number, queue: number) => {
    const x = (minute / 60) * (chartWidth - 40) + 30;
    const y = chartHeight - (queue / maxQueueVal) * (chartHeight - 30) - 15;
    return { x, y };
  };

  // Build SVG polyline paths
  const withoutAiPoints = projectionData.map(p => {
    const { x, y } = getSvgCoordinates(p.minute, p.withoutAi);
    return `${x},${y}`;
  }).join(' ');

  const withAiPoints = projectionData.map(p => {
    const { x, y } = getSvgCoordinates(p.minute, p.withAi);
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="w-full lg:w-80 xl:w-96 flex flex-col gap-3 bg-[#050b18]/90 backdrop-blur-md rounded-2xl border border-amber-500/25 p-4 shadow-[0_8px_30px_rgba(0,0,0,0.6)]">
      
      {/* Header with Title & Neural Brain Graphic */}
      <div className="flex items-center justify-between border-b border-amber-500/20 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-400/30">
            <Brain className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-cinzel text-base font-bold text-amber-200 tracking-wider">
              AI FLOW ENGINE
            </h2>
            <div className="text-[10px] text-amber-400/80 font-mono-numbers flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>{aiEngine.aiModeTitle}</span>
            </div>
          </div>
        </div>

        {/* Glowing Neural Network Hologram Icon */}
        <div className="relative w-12 h-10 flex items-center justify-center text-sky-400">
          <svg viewBox="0 0 60 40" className="w-full h-full stroke-current fill-none">
            <path d="M10 20 Q 30 5, 50 20 Q 30 35, 10 20 Z" strokeWidth="1.2" stroke="rgba(56,189,248,0.7)" />
            <circle cx="15" cy="18" r="2.5" fill="#38bdf8" />
            <circle cx="30" cy="12" r="2.5" fill="#f59e0b" />
            <circle cx="45" cy="18" r="2.5" fill="#38bdf8" />
            <circle cx="24" cy="26" r="2" fill="#34d399" />
            <circle cx="36" cy="26" r="2" fill="#38bdf8" />
            <line x1="15" y1="18" x2="30" y2="12" stroke="rgba(56,189,248,0.4)" strokeWidth="1" />
            <line x1="30" y1="12" x2="45" y2="18" stroke="rgba(56,189,248,0.4)" strokeWidth="1" />
            <line x1="15" y1="18" x2="24" y2="26" stroke="rgba(56,189,248,0.4)" strokeWidth="1" />
            <line x1="30" y1="12" x2="36" y2="26" stroke="rgba(56,189,248,0.4)" strokeWidth="1" />
            <line x1="24" y1="26" x2="36" y2="26" stroke="rgba(56,189,248,0.4)" strokeWidth="1" />
          </svg>
          <div className="absolute inset-0 bg-sky-400/10 rounded-full blur-md" />
        </div>
      </div>

      {/* Current State Indicator */}
      <div className="bg-[#091329]/80 rounded-xl p-2.5 border border-amber-500/20 flex flex-col gap-1">
        <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 font-outfit">
          CURRENT STATE
        </span>
        <div className="flex items-center gap-2">
          {metrics.status === 'critical' ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-red-400">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
              🔴 Severe Flow Congestion
            </span>
          ) : isAiActive || metrics.status === 'stable' ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              🟢 Capacity Balanced & Stable
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              🟠 Congestion Building (Demand &gt; Capacity)
            </span>
          )}
        </div>
      </div>

      {/* Prediction Box */}
      <div id="ai-prediction-card" className="bg-[#0a162e] rounded-xl p-3 border border-sky-500/30 flex flex-col gap-1.5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-sky-500/5 rounded-full blur-xl pointer-events-none" />
        <div className="flex items-center gap-1.5 text-sky-400">
          <Sparkles className="w-3.5 h-3.5" />
          <span className="text-[10px] uppercase font-bold tracking-wider font-outfit">
            AI PREDICTION
          </span>
        </div>
        <p className="text-xs text-slate-200 font-outfit leading-relaxed">
          {aiEngine.predictionText}
        </p>
      </div>

      {/* Tri-Metrics Box: ARRIVAL / PROCESSING / GAP */}
      <div className="grid grid-cols-3 gap-2 bg-[#081224] p-2.5 rounded-xl border border-amber-500/20">
        
        {/* Arrival */}
        <div className="flex flex-col text-center">
          <span className="text-[9px] uppercase font-bold text-slate-400 font-outfit">Arrival</span>
          <div className="font-mono-numbers text-sm font-bold text-emerald-400 mt-0.5">
            {metrics.arrivalRate}
          </div>
          <span className="text-[9px] text-slate-400">/ min</span>
        </div>

        {/* Processing */}
        <div className="flex flex-col text-center border-x border-slate-700/60">
          <span className="text-[9px] uppercase font-bold text-slate-400 font-outfit">Processing</span>
          <div className="font-mono-numbers text-sm font-bold text-sky-400 mt-0.5">
            {metrics.processingRate}
          </div>
          <span className="text-[9px] text-slate-400">/ min</span>
        </div>

        {/* Gap */}
        <div className="flex flex-col text-center">
          <span className="text-[9px] uppercase font-bold text-slate-400 font-outfit">Flow Gap</span>
          <div className={`font-mono-numbers text-sm font-bold mt-0.5 ${metrics.queueGrowth > 0 ? 'text-red-400' : 'text-emerald-400'}`}>
            {metrics.queueGrowth > 0 ? `+${metrics.queueGrowth}` : metrics.queueGrowth}
          </div>
          <span className="text-[9px] text-slate-400">/ min</span>
        </div>

      </div>

      {/* AI Recommendation Box */}
      <div id="ai-recommendation-card" className="bg-[#0f172a]/90 rounded-xl p-3 border border-amber-400/30 flex flex-col gap-1.5">
        <span className="text-[10px] uppercase font-bold tracking-wider text-amber-300 font-outfit flex items-center gap-1.5">
          <Cpu className="w-3.5 h-3.5 text-amber-400" />
          AI RECOMMENDATION
        </span>
        <p className="text-xs text-slate-200 font-outfit leading-relaxed">
          &ldquo;{aiEngine.recommendationText}&rdquo;
        </p>
      </div>

      {/* Primary Action Button: APPLY AI CONTROL */}
      <button
        id="btn-apply-ai-control"
        onClick={toggleAiControl}
        className={`w-full py-2.5 px-4 rounded-xl font-cinzel text-xs font-bold tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
          isAiActive
            ? 'bg-gradient-to-r from-emerald-700 via-teal-600 to-emerald-700 text-emerald-100 border border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.35)] hover:from-emerald-600 hover:to-teal-500'
            : 'bg-gradient-to-r from-amber-700 via-amber-600 to-yellow-600 hover:from-amber-600 hover:to-yellow-500 text-amber-950 border border-amber-300 shadow-[0_0_20px_rgba(212,175,55,0.3)]'
        }`}
      >
        {isAiActive ? (
          <>
            <CheckCircle2 className="w-4 h-4 text-emerald-200" />
            <span>AI GOVERNOR ENGAGED</span>
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4 text-amber-950" />
            <span>APPLY AI CONTROL</span>
          </>
        )}
      </button>

      {/* Queue Growth (Next 60 Min) Chart */}
      <div id="chart-queue-growth-60m" className="bg-[#091329]/90 rounded-xl p-3 border border-amber-500/20 flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 font-outfit">
            QUEUE GROWTH (NEXT 60 MIN)
          </span>
          <div className="flex items-center gap-2.5 text-[9px] font-mono-numbers">
            <span className="flex items-center gap-1 text-red-400">
              <span className="w-2 h-0.5 bg-red-500 rounded" />
              Without AI
            </span>
            <span className="flex items-center gap-1 text-emerald-400">
              <span className="w-2 h-0.5 bg-emerald-500 rounded" />
              With AI
            </span>
          </div>
        </div>

        {/* SVG Projection Graph */}
        <div className="relative w-full h-[115px] bg-[#050b18] rounded-lg border border-slate-800 p-1">
          <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-full overflow-visible">
            {/* Grid lines */}
            <line x1="30" y1="20" x2={chartWidth - 10} y2="20" stroke="#1e293b" strokeDasharray="2,2" />
            <line x1="30" y1="50" x2={chartWidth - 10} y2="50" stroke="#1e293b" strokeDasharray="2,2" />
            <line x1="30" y1="80" x2={chartWidth - 10} y2="80" stroke="#1e293b" strokeDasharray="2,2" />
            
            {/* Y Axis Labels */}
            <text x="24" y="23" fill="#64748b" fontSize="8" textAnchor="end" fontFamily="JetBrains Mono">4K</text>
            <text x="24" y="53" fill="#64748b" fontSize="8" textAnchor="end" fontFamily="JetBrains Mono">2K</text>
            <text x="24" y="83" fill="#64748b" fontSize="8" textAnchor="end" fontFamily="JetBrains Mono">1K</text>
            <text x="24" y="98" fill="#64748b" fontSize="8" textAnchor="end" fontFamily="JetBrains Mono">0</text>

            {/* X Axis Labels */}
            <text x="30" y="105" fill="#64748b" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono">0</text>
            <text x={chartWidth * 0.3} y="105" fill="#64748b" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono">20</text>
            <text x={chartWidth * 0.6} y="105" fill="#64748b" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono">40</text>
            <text x={chartWidth - 15} y="105" fill="#64748b" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono">60m</text>

            {/* Without AI Line (Red) */}
            <polyline
              points={withoutAiPoints}
              fill="none"
              stroke="#ef4444"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {projectionData.map((p) => {
              const { x, y } = getSvgCoordinates(p.minute, p.withoutAi);
              return (
                <circle
                  key={`red-${p.minute}`}
                  cx={x}
                  cy={y}
                  r="3"
                  fill="#ef4444"
                  className="hover:r-4 transition"
                  onMouseEnter={() => setHoveredPoint(p.minute)}
                  onMouseLeave={() => setHoveredPoint(null)}
                />
              );
            })}

            {/* With AI Line (Green) */}
            <polyline
              points={withAiPoints}
              fill="none"
              stroke="#10b981"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {projectionData.map((p) => {
              const { x, y } = getSvgCoordinates(p.minute, p.withAi);
              return (
                <circle
                  key={`green-${p.minute}`}
                  cx={x}
                  cy={y}
                  r="3"
                  fill="#10b981"
                  className="hover:r-4 transition"
                  onMouseEnter={() => setHoveredPoint(p.minute)}
                  onMouseLeave={() => setHoveredPoint(null)}
                />
              );
            })}
          </svg>
        </div>
      </div>

    </div>
  );
};
