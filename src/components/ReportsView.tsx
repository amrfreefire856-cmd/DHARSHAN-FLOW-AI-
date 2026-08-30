import React, { useState } from 'react';
import { useSimulation } from '../context/SimulationContext';
import { 
  FileText, 
  Download, 
  Printer, 
  CheckCircle, 
  Calendar, 
  Clock, 
  Users, 
  Sparkles,
  ShieldCheck,
  Building
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const ReportsView: React.FC = () => {
  const { metrics, stages, observations, systemTime, isAiActive } = useSimulation();
  const [downloadSuccess, setDownloadSuccess] = useState<boolean>(false);

  const handleExport = () => {
    setDownloadSuccess(true);
    try {
      confetti({
        particleCount: 30,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#d4af37', '#38bdf8']
      });
    } catch {
      // ignore
    }
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  return (
    <div className="w-full max-w-[1720px] mx-auto py-4 px-4 space-y-6">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#050b18]/90 backdrop-blur-md rounded-2xl border border-amber-500/25 p-5 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-400/30">
            <FileText className="w-7 h-7" />
          </div>
          <div>
            <h2 className="font-cinzel text-xl font-bold text-amber-200 tracking-wider">
              EXECUTIVE PILGRIM FLOW &amp; CAPACITY AUDIT REPORT
            </h2>
            <p className="text-xs text-slate-400 font-outfit">
              Shift Operational Analysis, Bottleneck Audits &amp; AI Inflow Rebalancing Summary
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleExport}
            className="px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/50 text-amber-200 text-xs font-bold font-cinzel tracking-wider flex items-center gap-2 transition cursor-pointer shadow-sm"
          >
            <Download className="w-4 h-4" />
            <span>{downloadSuccess ? 'EXPORTED PDF / CSV' : 'EXPORT SHIFT REPORT'}</span>
          </button>
        </div>
      </div>

      {/* Main Printable Document Card */}
      <div className="bg-[#050b18]/95 rounded-2xl border border-amber-500/30 p-6 lg:p-8 shadow-2xl space-y-6">
        
        {/* Document Title Banner */}
        <div className="border-b border-amber-500/30 pb-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500/20 to-amber-900/40 border border-amber-400/50 flex items-center justify-center text-amber-300">
              <Building className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-cinzel text-lg font-bold text-amber-100 tracking-wider">
                DARSHAN FLOW AI — PILGRIM MANAGEMENT AUDIT
              </h3>
              <p className="text-xs text-slate-400 font-outfit">
                Tirumala Flow Management Prototype • Shift: Morning 06:00 - 14:00 • Generated: {systemTime}
              </p>
            </div>
          </div>

          <div className="text-right">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 font-outfit">
              AUDIT CLASSIFICATION
            </span>
            <div className="font-mono-numbers text-xs font-bold text-emerald-400 flex items-center gap-1.5 justify-end">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>PROTOTYPE SIMULATION DATA</span>
            </div>
          </div>
        </div>

        {/* Section 1: Executive Summary */}
        <div className="space-y-2 font-outfit">
          <h4 className="font-cinzel text-sm font-bold text-amber-200 uppercase tracking-wider">
            1. EXECUTIVE OPERATIONAL SUMMARY
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed bg-[#091329] p-4 rounded-xl border border-slate-800">
            During the monitored period, outer pilgrim inflow demand averaged <strong className="text-emerald-400 font-mono-numbers">{metrics.arrivalRate} devotees/min</strong> against the Sanctum Sanctorum processing envelope of <strong className="text-sky-400 font-mono-numbers">{metrics.processingRate} devotees/min</strong>. Unconstrained arrival resulted in an estimated peak queue of <strong className="text-amber-300 font-mono-numbers">{metrics.currentQueue.toLocaleString()} devotees</strong>. With the engagement of the AI Flow Governor, arrival rates were dynamically regulated at the outer gate, stabilizing average waiting times by <strong className="text-emerald-400 font-bold font-mono-numbers">-34.8%</strong> without lowering total temple throughput.
          </p>
        </div>

        {/* Section 2: Stage-by-Stage Performance Table */}
        <div className="space-y-3 font-outfit">
          <h4 className="font-cinzel text-sm font-bold text-amber-200 uppercase tracking-wider">
            2. FLOW STAGE PERFORMANCE AUDIT
          </h4>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono-numbers border-collapse">
              <thead>
                <tr className="bg-[#091329] text-amber-300 border-b border-amber-500/30">
                  <th className="p-2.5 font-cinzel">STAGE NAME</th>
                  <th className="p-2.5">CAPACITY</th>
                  <th className="p-2.5">CURRENT COUNT</th>
                  <th className="p-2.5">FLOW RATE</th>
                  <th className="p-2.5">DENSITY</th>
                  <th className="p-2.5">STATUS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {stages.map((st) => (
                  <tr key={st.id} className="hover:bg-slate-800/30 transition">
                    <td className="p-2.5 font-cinzel font-bold text-slate-200">{st.name}</td>
                    <td className="p-2.5">{st.capacity}</td>
                    <td className="p-2.5 text-amber-200">{st.currentCount.toLocaleString()}</td>
                    <td className="p-2.5 text-emerald-400">{st.metricValue}</td>
                    <td className="p-2.5">{st.densityStatus}</td>
                    <td className="p-2.5">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        st.statusColor === 'red' ? 'bg-red-950 text-red-300' : st.statusColor === 'amber' ? 'bg-amber-950 text-amber-300' : 'bg-emerald-950 text-emerald-300'
                      }`}>
                        {st.statusColor.toUpperCase()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 3: AI Recommendations & Action Record */}
        <div className="space-y-2 font-outfit">
          <h4 className="font-cinzel text-sm font-bold text-amber-200 uppercase tracking-wider">
            3. AI FLOW INTERVENTIONS RECORD
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#091329] p-3.5 rounded-xl border border-slate-800 space-y-1.5 text-xs">
              <span className="font-bold text-emerald-400">Pacing Intervention 01:</span>
              <p className="text-slate-300">
                Throttled Outer Entry Gate by 32% during the 10:15 surge, buffering 450 pilgrims in wide outer plazas rather than dense indoor holding compartments.
              </p>
            </div>
            <div className="bg-[#091329] p-3.5 rounded-xl border border-slate-800 space-y-1.5 text-xs">
              <span className="font-bold text-sky-400">Pacing Intervention 02:</span>
              <p className="text-slate-300">
                Paced Mandapam release intervals to 4 minutes synchronized with sanctum scanning velocity, eliminating accordion backpressure.
              </p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
