import React from 'react';
import { useSimulation } from '../context/SimulationContext';
import { Zap, Sparkles, Info, X } from 'lucide-react';

export const NotificationToast: React.FC = () => {
  const { activeNotification, dismissNotification } = useSimulation();

  if (!activeNotification) return null;

  const isSurge = activeNotification.type === 'surge';
  const isAi = activeNotification.type === 'ai';

  return (
    <div className="fixed bottom-20 right-6 z-50 max-w-md animate-bounce-short">
      <div className={`p-4 rounded-2xl border backdrop-blur-xl shadow-2xl flex items-start gap-3 ${
        isSurge 
          ? 'bg-red-950/95 border-red-500/80 text-red-100 shadow-[0_0_30px_rgba(239,68,68,0.4)]'
          : isAi
          ? 'bg-emerald-950/95 border-emerald-500/80 text-emerald-100 shadow-[0_0_30px_rgba(16,185,129,0.4)]'
          : 'bg-[#091329]/95 border-amber-500/60 text-slate-100 shadow-[0_0_30px_rgba(212,175,55,0.3)]'
      }`}>
        <div className={`p-2 rounded-xl shrink-0 ${
          isSurge ? 'bg-red-800/60 text-red-200' : isAi ? 'bg-emerald-800/60 text-emerald-200' : 'bg-amber-800/60 text-amber-200'
        }`}>
          {isSurge && <Zap className="w-5 h-5 animate-pulse" />}
          {isAi && <Sparkles className="w-5 h-5 animate-spin" />}
          {!isSurge && !isAi && <Info className="w-5 h-5" />}
        </div>

        <div className="flex-1 pr-2">
          <h4 className="font-cinzel text-sm font-bold tracking-wider mb-1">
            {activeNotification.title}
          </h4>
          <p className="font-outfit text-xs text-slate-200 leading-relaxed">
            {activeNotification.message}
          </p>
        </div>

        <button
          onClick={dismissNotification}
          className="text-slate-400 hover:text-slate-100 p-1 rounded-lg hover:bg-white/10 transition cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
