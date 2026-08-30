import React from 'react';
import { useSimulation } from '../context/SimulationContext';
import { 
  BarChart3, 
  TrendingUp, 
  Clock, 
  AlertTriangle, 
  Users, 
  Activity, 
  ArrowUpRight, 
  ArrowDownRight,
  ShieldCheck
} from 'lucide-react';

export const InsightsView: React.FC = () => {
  const { metrics, projectionData, isAiActive } = useSimulation();

  return (
    <div className="w-full max-w-[1720px] mx-auto py-4 px-4 space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between bg-[#050b18]/90 backdrop-blur-md rounded-2xl border border-amber-500/25 p-5 shadow-xl">
        <div>
          <h2 className="font-cinzel text-xl font-bold text-amber-200 tracking-wider">
            FLOW ANALYTICS &amp; HISTORICAL INSIGHTS
          </h2>
          <p className="text-xs text-slate-400 font-outfit">
            Sanctum Throughput Efficiency, Bottleneck Frequency, and Predictive Arrival Distribution
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 font-mono-numbers">Shift Window: 06:00 - 18:00</span>
          <span className="text-[10px] uppercase font-bold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-500/40">
            Live Stream
          </span>
        </div>
      </div>

      {/* Top 6 KPI Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
        
        {/* KPI 1 */}
        <div className="bg-[#050b18]/90 rounded-2xl border border-amber-500/20 p-4 shadow-sm flex flex-col justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-outfit">Avg Arrival Rate</span>
          <div className="font-mono-numbers text-xl font-bold text-emerald-400 my-1">
            174 <span className="text-xs font-normal text-slate-400">/ min</span>
          </div>
          <span className="text-[10px] text-slate-500 font-outfit">Maha Dwaram Gate</span>
        </div>

        {/* KPI 2 */}
        <div className="bg-[#050b18]/90 rounded-2xl border border-amber-500/20 p-4 shadow-sm flex flex-col justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-outfit">Avg Processing Rate</span>
          <div className="font-mono-numbers text-xl font-bold text-sky-400 my-1">
            121 <span className="text-xs font-normal text-slate-400">/ min</span>
          </div>
          <span className="text-[10px] text-slate-500 font-outfit">Sanctum Constant</span>
        </div>

        {/* KPI 3 */}
        <div className="bg-[#050b18]/90 rounded-2xl border border-amber-500/20 p-4 shadow-sm flex flex-col justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-outfit">Peak Queue Size</span>
          <div className="font-mono-numbers text-xl font-bold text-amber-300 my-1">
            {metrics.currentQueue > 1800 ? metrics.currentQueue.toLocaleString() : '1,840'}
          </div>
          <span className="text-[10px] text-slate-500 font-outfit">Pilgrims in System</span>
        </div>

        {/* KPI 4 */}
        <div className="bg-[#050b18]/90 rounded-2xl border border-amber-500/20 p-4 shadow-sm flex flex-col justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-outfit">Average Wait</span>
          <div className="font-mono-numbers text-xl font-bold text-slate-200 my-1">
            {metrics.estWaitTime} <span className="text-xs font-normal text-amber-400">min</span>
          </div>
          <span className="text-[10px] text-slate-500 font-outfit">Entry to Darshan</span>
        </div>

        {/* KPI 5 */}
        <div className="bg-[#050b18]/90 rounded-2xl border border-amber-500/20 p-4 shadow-sm flex flex-col justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-outfit">Max Surge Period</span>
          <div className="font-mono-numbers text-xl font-bold text-red-400 my-1">
            24 <span className="text-xs font-normal text-slate-400">min</span>
          </div>
          <span className="text-[10px] text-slate-500 font-outfit">Continuous Imbalance</span>
        </div>

        {/* KPI 6 */}
        <div className="bg-[#050b18]/90 rounded-2xl border border-amber-500/20 p-4 shadow-sm flex flex-col justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-outfit">Top Bottleneck</span>
          <div className="font-cinzel text-xs font-bold text-amber-300 my-1 truncate">
            Darshan Sanctum
          </div>
          <span className="text-[10px] text-slate-500 font-outfit">84% of hold time</span>
        </div>

      </div>

      {/* 4 Analytics Visualizers Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Chart 1: Queue Over Time (24-Hour Horizon) */}
        <div className="bg-[#050b18]/90 rounded-2xl border border-amber-500/20 p-5 shadow-lg space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <h3 className="font-cinzel text-sm font-bold text-amber-200">
              QUEUE OVER TIME (SHIFT TIMELINE)
            </h3>
            <div className="flex items-center gap-3 text-[10px] font-mono-numbers">
              <span className="text-red-400 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-red-500" />
                Unmanaged Surge
              </span>
              <span className="text-emerald-400 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                AI Governed
              </span>
            </div>
          </div>

          <div className="h-48 w-full relative bg-[#091329] rounded-xl p-3 border border-slate-800 flex items-end justify-between gap-1">
            {/* Timeline bars / line simulation */}
            {[
              { hour: '06:00', unmanaged: 40, ai: 30 },
              { hour: '08:00', unmanaged: 75, ai: 45 },
              { hour: '10:00', unmanaged: 95, ai: 50 },
              { hour: '12:00', unmanaged: 60, ai: 40 },
              { hour: '14:00', unmanaged: 88, ai: 48 },
              { hour: '16:00', unmanaged: 98, ai: 52 },
              { hour: '18:00', unmanaged: 55, ai: 38 },
            ].map((d) => (
              <div key={d.hour} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                <div className="w-full flex items-end justify-center gap-1 h-36">
                  {/* Unmanaged Bar */}
                  <div
                    style={{ height: `${d.unmanaged}%` }}
                    className="w-3 rounded-t bg-gradient-to-t from-red-900 to-red-500 opacity-80"
                    title={`Unmanaged: ${d.unmanaged * 30} pilgrims`}
                  />
                  {/* AI Managed Bar */}
                  <div
                    style={{ height: `${d.ai}%` }}
                    className="w-3 rounded-t bg-gradient-to-t from-emerald-900 to-emerald-400 opacity-90 shadow-sm"
                    title={`AI Managed: ${d.ai * 30} pilgrims`}
                  />
                </div>
                <span className="text-[9px] font-mono-numbers text-slate-400">{d.hour}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Chart 2: Arrival vs Processing Rate Timeline */}
        <div className="bg-[#050b18]/90 rounded-2xl border border-amber-500/20 p-5 shadow-lg space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <h3 className="font-cinzel text-sm font-bold text-amber-200">
              ARRIVAL VS PROCESSING RATE
            </h3>
            <div className="flex items-center gap-3 text-[10px] font-mono-numbers">
              <span className="text-emerald-400">Inflow (/min)</span>
              <span className="text-sky-400">Sanctum Throughput (/min)</span>
            </div>
          </div>

          <div className="h-48 w-full bg-[#091329] rounded-xl p-3 border border-slate-800 flex flex-col justify-between">
            <div className="space-y-3 text-xs font-outfit">
              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Current Outer Inflow Demand:</span>
                  <span className="font-mono-numbers font-bold text-emerald-400">{metrics.arrivalRate} / min</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div style={{ width: `${Math.min(100, (metrics.arrivalRate / 300) * 100)}%` }} className="h-full bg-emerald-500" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Sanctum Physical Processing Limit:</span>
                  <span className="font-mono-numbers font-bold text-sky-400">{metrics.processingRate} / min</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div style={{ width: `${Math.min(100, (metrics.processingRate / 300) * 100)}%` }} className="h-full bg-sky-500" />
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-[#050b18] border border-amber-500/20 flex justify-between items-center text-xs">
                <span className="text-slate-400">Current Flow Imbalance:</span>
                <span className={`font-mono-numbers font-bold ${metrics.queueGrowth > 0 ? 'text-red-400' : 'text-emerald-400'}`}>
                  {metrics.queueGrowth > 0 ? `+${metrics.queueGrowth}/min Backlog` : '0 Backlog (Balanced)'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Chart 3: Normal vs AI Wait Distribution */}
        <div className="bg-[#050b18]/90 rounded-2xl border border-amber-500/20 p-5 shadow-lg space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <h3 className="font-cinzel text-sm font-bold text-amber-200">
              WAIT TIME PROFILE: UNMANAGED VS AI
            </h3>
            <span className="text-xs font-mono-numbers text-slate-400">Distribution %</span>
          </div>

          <div className="space-y-3 bg-[#091329] p-4 rounded-xl border border-slate-800 font-outfit text-xs">
            <div className="space-y-1">
              <div className="flex justify-between text-slate-300">
                <span>&lt; 30 Minutes:</span>
                <span className="font-mono-numbers font-bold text-emerald-400">68% with AI (vs 14% Unmanaged)</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="w-[68%] h-full bg-emerald-500" />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-slate-300">
                <span>30 - 60 Minutes:</span>
                <span className="font-mono-numbers font-bold text-amber-300">28% with AI (vs 32% Unmanaged)</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="w-[28%] h-full bg-amber-500" />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-slate-300">
                <span>&gt; 60 Minutes:</span>
                <span className="font-mono-numbers font-bold text-red-400">4% with AI (vs 54% Unmanaged)</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="w-[4%] h-full bg-red-500" />
              </div>
            </div>
          </div>
        </div>

        {/* Chart 4: 15 / 30 / 60 Min Predictive Forecast */}
        <div className="bg-[#050b18]/90 rounded-2xl border border-amber-500/20 p-5 shadow-lg space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <h3 className="font-cinzel text-sm font-bold text-amber-200">
              LIGHTWEIGHT PREDICTIVE QUEUE FORECAST
            </h3>
            <span className="text-[10px] uppercase font-bold text-sky-400 bg-sky-950/80 px-2 py-0.5 rounded border border-sky-500/30">
              Projected Queue
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3 bg-[#091329] p-4 rounded-xl border border-slate-800 text-center">
            
            {/* 15 min */}
            <div className="p-3 rounded-lg bg-[#050b18] border border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-bold">15 MIN HORIZON</span>
              <div className="font-mono-numbers text-base font-bold text-amber-200">
                {isAiActive ? '1,120' : (metrics.currentQueue + Math.round(metrics.queueGrowth * 8)).toLocaleString()}
              </div>
              <span className="text-[9px] text-slate-500">Pilgrims</span>
            </div>

            {/* 30 min */}
            <div className="p-3 rounded-lg bg-[#050b18] border border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-bold">30 MIN HORIZON</span>
              <div className="font-mono-numbers text-base font-bold text-amber-300">
                {isAiActive ? '1,050' : (metrics.currentQueue + Math.round(metrics.queueGrowth * 18)).toLocaleString()}
              </div>
              <span className="text-[9px] text-slate-500">Pilgrims</span>
            </div>

            {/* 60 min */}
            <div className="p-3 rounded-lg bg-[#050b18] border border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-bold">60 MIN HORIZON</span>
              <div className={`font-mono-numbers text-base font-bold ${isAiActive ? 'text-emerald-400' : 'text-red-400'}`}>
                {isAiActive ? '980' : (metrics.currentQueue + Math.round(metrics.queueGrowth * 32)).toLocaleString()}
              </div>
              <span className="text-[9px] text-slate-500">Pilgrims</span>
            </div>

          </div>

          <p className="text-[10px] text-slate-400 italic text-center">
            &ldquo;Projected queue based on short-term arrival velocity. Not guaranteed queue.&rdquo;
          </p>
        </div>

      </div>

    </div>
  );
};
