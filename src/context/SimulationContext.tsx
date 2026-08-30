import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { 
  LiveMetrics, 
  AiEngineState, 
  ObservationLogEntry, 
  TimePointProjection, 
  WhatIfScenarioInput, 
  WhatIfScenarioResult,
  StageData,
  ActiveTab,
  FlowStatusLevel
} from '../types';
import confetti from 'canvas-confetti';

interface SimulationContextType {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  metrics: LiveMetrics;
  aiEngine: AiEngineState;
  stages: StageData[];
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  simSpeed: number;
  setSimSpeed: (speed: number) => void;
  projectionData: TimePointProjection[];
  observations: ObservationLogEntry[];
  addObservation: (obs: Omit<ObservationLogEntry, 'id'>) => void;
  whatIfInput: WhatIfScenarioInput;
  setWhatIfInput: React.Dispatch<React.SetStateAction<WhatIfScenarioInput>>;
  whatIfResult: WhatIfScenarioResult;
  runWhatIfSimulation: () => void;
  runWhatIfWithAi: () => void;
  isAiActive: boolean;
  toggleAiControl: () => void;
  triggerCrowdSurge: () => void;
  resetSimulation: () => void;
  normalVsAiMode: 'NORMAL' | 'AI_OPTIMIZED';
  setNormalVsAiMode: (mode: 'NORMAL' | 'AI_OPTIMIZED') => void;
  activeNotification: { title: string; message: string; type: 'surge' | 'ai' | 'info' } | null;
  dismissNotification: () => void;
  systemTime: string;
  viewMode3D: boolean;
  setViewMode3D: (mode: boolean) => void;
}

const INITIAL_STAGES: StageData[] = [
  {
    id: 'DARSHAN',
    name: 'DARSHAN SANCTUM',
    shortName: 'DARSHAN',
    metricLabel: 'Processing',
    metricValue: '121 / min',
    densityStatus: 'High Density',
    statusColor: 'red',
    capacity: 125,
    currentCount: 320,
    flowRate: 121,
    isBottleneck: true,
  },
  {
    id: 'HOLDING_AREA',
    name: 'HOLDING AREA (MANDAPAM)',
    shortName: 'HOLDING AREA',
    metricLabel: 'Holding',
    metricValue: '856 People',
    densityStatus: 'High Density',
    statusColor: 'red',
    capacity: 1000,
    currentCount: 856,
    flowRate: 135,
    isBottleneck: false,
  },
  {
    id: 'QUEUE_ZONE',
    name: 'QUEUE ZONE (Q-COMPLEX)',
    shortName: 'QUEUE ZONE',
    metricLabel: 'Queued',
    metricValue: '1,284 People',
    densityStatus: 'High Density',
    statusColor: 'red',
    capacity: 1500,
    currentCount: 1284,
    flowRate: 140,
    isBottleneck: false,
  },
  {
    id: 'SECURITY',
    name: 'SECURITY CHECKPOINT',
    shortName: 'SECURITY CHECK',
    metricLabel: 'Scanning',
    metricValue: '145 / min',
    densityStatus: 'Moderate',
    statusColor: 'amber',
    capacity: 200,
    currentCount: 165,
    flowRate: 145,
    isBottleneck: false,
  },
  {
    id: 'ENTRY_GATE',
    name: 'MAHA DWARAM ENTRY',
    shortName: 'ENTRY GATE',
    metricLabel: 'Inflow',
    metricValue: '178 / min',
    densityStatus: 'Moderate',
    statusColor: 'amber',
    capacity: 250,
    currentCount: 210,
    flowRate: 178,
    isBottleneck: false,
  },
  {
    id: 'OUTER_ENTRY',
    name: 'OUTER CIRCULAR PLAZA',
    shortName: 'OUTER ENTRY',
    metricLabel: 'Queue Plaza',
    metricValue: '210 / min',
    densityStatus: 'Low Density',
    statusColor: 'green',
    capacity: 300,
    currentCount: 95,
    flowRate: 210,
    isBottleneck: false,
  }
];

const SimulationContext = createContext<SimulationContextType | undefined>(undefined);

export const SimulationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('LIVE_FLOW');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [simSpeed, setSimSpeed] = useState<number>(1.0);
  const [isAiActive, setIsAiActive] = useState<boolean>(false);
  const [viewMode3D, setViewMode3D] = useState<boolean>(true);
  const [normalVsAiMode, setNormalVsAiMode] = useState<'NORMAL' | 'AI_OPTIMIZED'>('NORMAL');
  
  const [activeNotification, setActiveNotification] = useState<{ 
    title: string; 
    message: string; 
    type: 'surge' | 'ai' | 'info' 
  } | null>(null);

  const [systemTime, setSystemTime] = useState<string>('10:24:36 AM');
  
  // Base simulation variables
  const [arrivalRate, setArrivalRate] = useState<number>(178);
  const [processingRate, setProcessingRate] = useState<number>(121);
  const [currentQueue, setCurrentQueue] = useState<number>(1284);
  const [stages, setStages] = useState<StageData[]>(INITIAL_STAGES);

  // Observation table
  const [observations, setObservations] = useState<ObservationLogEntry[]>([
    { id: '1', time: '10:24 AM', entering: 176, processed: 118, queue: 1276, wait: 44 },
    { id: '2', time: '10:23 AM', entering: 182, processed: 121, queue: 1240, wait: 42 },
    { id: '3', time: '10:22 AM', entering: 175, processed: 120, queue: 1210, wait: 41 },
    { id: '4', time: '10:21 AM', entering: 168, processed: 119, queue: 1170, wait: 40 },
    { id: '5', time: '10:20 AM', entering: 162, processed: 122, queue: 1120, wait: 38 },
  ]);

  // What-if simulator
  const [whatIfInput, setWhatIfInput] = useState<WhatIfScenarioInput>({
    additionalPilgrims: 500,
    currentQueue: 800,
    processingCapacity: 120,
    durationMinutes: 60,
  });

  const [whatIfResult, setWhatIfResult] = useState<WhatIfScenarioResult>({
    withoutAi: {
      peakQueue: 3420,
      avgWaitMin: 58,
      congestionRisk: 'High',
      flowStability: 'Poor',
    },
    withAi: {
      peakQueue: 2100,
      avgWaitMin: 39,
      congestionRisk: 'Controlled',
      flowStability: 'Stable',
      savedWaitTimeMin: 19,
    },
  });

  // Calculate live dynamic metrics
  const queueGrowth = arrivalRate - processingRate;
  const estWaitTime = Math.max(1, Math.round(currentQueue / Math.max(1, processingRate)));
  
  let status: FlowStatusLevel = 'building';
  let statusText = 'Congestion Building';
  let flowStability = 62;

  if (isAiActive) {
    if (arrivalRate <= processingRate + 5) {
      status = 'stable';
      statusText = 'Optimized & Stable';
      flowStability = 94;
    } else {
      status = 'stabilizing';
      statusText = 'Flow Stabilizing...';
      flowStability = 82;
    }
  } else {
    if (queueGrowth > 80) {
      status = 'critical';
      statusText = 'Severe Bottleneck (Critical)';
      flowStability = 34;
    } else if (queueGrowth > 20) {
      status = 'building';
      statusText = 'Congestion Building';
      flowStability = 62;
    } else if (queueGrowth > 0) {
      status = 'building';
      statusText = 'Moderate Inflow';
      flowStability = 74;
    } else {
      status = 'stable';
      statusText = 'Capacity Available';
      flowStability = 96;
    }
  }

  const metrics: LiveMetrics = {
    currentQueue,
    estWaitTime,
    arrivalRate,
    processingRate,
    queueGrowth,
    bottleneck: 'Darshan Processing',
    flowStability,
    status,
    statusText,
  };

  // Dynamic explainable AI state
  const riskMinutes = queueGrowth > 0 
    ? Math.max(8, Math.round((2800 - currentQueue) / Math.max(1, queueGrowth)))
    : 0;

  const aiEngine: AiEngineState = {
    isActive: isAiActive,
    targetInflow: isAiActive ? Math.min(arrivalRate, processingRate + 4) : 122,
    predictionText: isAiActive
      ? 'Active Inflow Governor engaged: Inflow safely balanced to temple throughput capacity. Queue growth is neutralized.'
      : queueGrowth > 0
        ? `Current arrival demand (${arrivalRate}/min) is exceeding processing capacity (${processingRate}/min). Congestion risk detected within ~${riskMinutes} minutes if the current rate continues.`
        : 'Inflow is currently within processing envelope. Temple capacity is running optimally without backpressure.',
    congestionRiskMinutes: riskMinutes,
    recommendationText: isAiActive
      ? 'Pacing holding chambers at 122/min and holding outer entry batches in 3-minute intervals. Flow stabilized.'
      : queueGrowth > 0
        ? 'Temporarily reduce incoming flow at Outer Entry & Security by 32% and redistribute upcoming arrivals across the next available time window.'
        : 'Maintain current inflow. Darshan sanctum throughput running at nominal efficiency.',
    reasoningStep: isAiActive ? '06 REBALANCE' : queueGrowth > 50 ? '04 IDENTIFY' : '03 PREDICT',
    aiModeTitle: isAiActive ? 'AI FLOW GOVERNOR ACTIVE' : 'AI MONITORING (STANDBY)',
    confidenceScore: 98.4,
  };

  // Generate 60-minute projection dataset based on current parameters
  const generateProjections = useCallback((): TimePointProjection[] => {
    const points: TimePointProjection[] = [];
    let qWithout = currentQueue;
    let qWith = currentQueue;
    
    // In without-AI: arrival remains high (or fluctuates high)
    const baseArrival = arrivalRate;
    const baseProc = processingRate;
    const aiTargetArrival = Math.min(baseArrival, baseProc + 4);

    for (let m = 0; m <= 60; m += 10) {
      if (m === 0) {
        points.push({ minute: 0, withoutAi: currentQueue, withAi: currentQueue, actual: currentQueue });
      } else {
        const deltaM = 10;
        // Natural unmanaged queue accumulates quickly
        qWithout = Math.min(4200, Math.round(qWithout + (baseArrival - baseProc) * (deltaM * 0.45)));
        // AI managed queue smoothly stabilizes
        const decayRate = 0.15;
        qWith = Math.max(900, Math.round(qWith + (aiTargetArrival - baseProc) * (deltaM * 0.25) - (qWith > 1500 ? 80 : 0)));
        points.push({
          minute: m,
          withoutAi: qWithout,
          withAi: qWith,
        });
      }
    }
    return points;
  }, [currentQueue, arrivalRate, processingRate]);

  const [projectionData, setProjectionData] = useState<TimePointProjection[]>(generateProjections());

  useEffect(() => {
    setProjectionData(generateProjections());
  }, [generateProjections]);

  // Real-time clock
  useEffect(() => {
    const clockInterval = setInterval(() => {
      const now = new Date();
      setSystemTime(now.toLocaleTimeString('en-US', { hour12: true }));
    }, 1000);
    return () => clearInterval(clockInterval);
  }, []);

  // Main simulation tick loop
  useEffect(() => {
    if (!isPlaying) return;

    const intervalMs = Math.round(1000 / simSpeed);
    const simInterval = setInterval(() => {
      // If AI is active, gradually throttle arrival rate towards processing rate + 2
      if (isAiActive) {
        setArrivalRate(prev => {
          const target = 124;
          if (prev > target) return Math.max(target, prev - 3);
          if (prev < target) return Math.min(target, prev + 2);
          return target + (Math.random() > 0.5 ? 1 : -1);
        });

        setCurrentQueue(prev => {
          // Slowly drain or stabilize the queue
          if (prev > 1050) return prev - 4;
          if (prev < 980) return prev + 2;
          return prev + (Math.random() > 0.5 ? 1 : -1);
        });
      } else {
        // Natural fluctuation with possible upward creep
        setArrivalRate(prev => {
          const jitter = Math.floor(Math.random() * 5) - 2;
          return Math.max(130, Math.min(310, prev + jitter));
        });

        setCurrentQueue(prev => {
          const delta = (arrivalRate - processingRate) * 0.08;
          const jitter = (Math.random() - 0.4) * 3;
          return Math.max(500, Math.min(4500, Math.round(prev + delta + jitter)));
        });
      }

      // Small jitter on processing rate
      setProcessingRate(prev => {
        const jitter = Math.random() > 0.7 ? (Math.random() > 0.5 ? 1 : -1) : 0;
        return Math.max(115, Math.min(128, prev + jitter));
      });

      // Update stage counts
      setStages(prevStages => {
        return prevStages.map(st => {
          if (st.id === 'DARSHAN') {
            return {
              ...st,
              flowRate: processingRate,
              metricValue: `${processingRate} / min`,
              densityStatus: isAiActive ? 'Moderate' : 'High Density',
              statusColor: isAiActive ? 'amber' : 'red',
            };
          }
          if (st.id === 'QUEUE_ZONE') {
            return {
              ...st,
              currentCount: currentQueue,
              metricValue: `${currentQueue.toLocaleString()} People`,
              densityStatus: currentQueue > 1400 ? 'High Density' : currentQueue > 1000 ? 'Moderate' : 'Low Density',
              statusColor: currentQueue > 1400 ? 'red' : currentQueue > 1000 ? 'amber' : 'green',
            };
          }
          if (st.id === 'HOLDING_AREA') {
            const hCount = Math.round(currentQueue * 0.66);
            return {
              ...st,
              currentCount: hCount,
              metricValue: `${hCount.toLocaleString()} People`,
              densityStatus: hCount > 800 ? 'High Density' : 'Moderate',
              statusColor: hCount > 800 ? 'red' : 'amber',
            };
          }
          if (st.id === 'ENTRY_GATE') {
            return {
              ...st,
              flowRate: arrivalRate,
              metricValue: `${arrivalRate} / min`,
              densityStatus: arrivalRate > 200 ? 'High Density' : arrivalRate > 150 ? 'Moderate' : 'Low Density',
              statusColor: arrivalRate > 200 ? 'red' : arrivalRate > 150 ? 'amber' : 'green',
            };
          }
          if (st.id === 'OUTER_ENTRY') {
            const outerRate = isAiActive ? Math.round(arrivalRate * 1.05) : Math.round(arrivalRate * 1.18);
            return {
              ...st,
              flowRate: outerRate,
              metricValue: `${outerRate} / min`,
              densityStatus: isAiActive ? 'Low Density' : 'Moderate',
              statusColor: isAiActive ? 'green' : 'amber',
            };
          }
          return st;
        });
      });

    }, intervalMs);

    return () => clearInterval(simInterval);
  }, [isPlaying, simSpeed, isAiActive, arrivalRate, processingRate, currentQueue]);

  // Periodic automatic observation log recording
  const observationTimerRef = useRef<number>(0);
  useEffect(() => {
    if (!isPlaying) return;
    const logInterval = setInterval(() => {
      observationTimerRef.current += 1;
      if (observationTimerRef.current % 12 === 0) { // every 12 seconds
        const now = new Date();
        const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        const newObs: ObservationLogEntry = {
          id: Date.now().toString(),
          time: timeStr,
          entering: arrivalRate,
          processed: processingRate,
          queue: currentQueue,
          wait: estWaitTime,
          note: isAiActive ? 'AI Governor Applied' : 'Unmanaged Inflow',
        };
        setObservations(prev => [newObs, ...prev.slice(0, 7)]);
      }
    }, 1000);
    return () => clearInterval(logInterval);
  }, [isPlaying, arrivalRate, processingRate, currentQueue, estWaitTime, isAiActive]);

  // Actions
  const toggleAiControl = useCallback(() => {
    setIsAiActive(prev => {
      const next = !prev;
      if (next) {
        setActiveNotification({
          title: 'AI Flow Governor Activated',
          message: 'Inflow is now dynamically throttled to match Sanctum Processing Capacity (121/min). Queue growth halted.',
          type: 'ai',
        });
        setNormalVsAiMode('AI_OPTIMIZED');
        try {
          confetti({
            particleCount: 40,
            spread: 60,
            origin: { y: 0.8 },
            colors: ['#d4af37', '#38bdf8', '#fbbf24']
          });
        } catch {
          // ignore
        }
      } else {
        setActiveNotification({
          title: 'AI Governor Deactivated',
          message: 'System reverted to natural unconstrained arrival demand.',
          type: 'info',
        });
        setNormalVsAiMode('NORMAL');
      }
      return next;
    });
  }, []);

  const triggerCrowdSurge = useCallback(() => {
    setIsAiActive(false);
    setNormalVsAiMode('NORMAL');
    setArrivalRate(285);
    setCurrentQueue(prev => prev + 450);
    setActiveNotification({
      title: '⚠️ CROWD SURGE SIMULATED',
      message: 'Sudden pilgrim arrival wave detected at Outer Entry (+285/min). Queue backlog rapidly building!',
      type: 'surge',
    });
  }, []);

  const resetSimulation = useCallback(() => {
    setIsAiActive(false);
    setNormalVsAiMode('NORMAL');
    setArrivalRate(178);
    setProcessingRate(121);
    setCurrentQueue(1284);
    setStages(INITIAL_STAGES);
    setActiveNotification({
      title: 'Simulation Reset',
      message: 'Simulation parameters restored to baseline nominal state.',
      type: 'info',
    });
  }, []);

  const addObservation = useCallback((obs: Omit<ObservationLogEntry, 'id'>) => {
    const newEntry: ObservationLogEntry = {
      id: Date.now().toString(),
      ...obs
    };
    setObservations(prev => [newEntry, ...prev.slice(0, 9)]);
    setArrivalRate(obs.entering);
    setProcessingRate(obs.processed);
    setCurrentQueue(obs.queue);
    setActiveNotification({
      title: 'Live Observation Logged',
      message: `Manual observation recorded at ${obs.time}. Dashboard recalibrated.`,
      type: 'info',
    });
  }, []);

  const runWhatIfSimulation = useCallback(() => {
    const { additionalPilgrims, currentQueue: q, processingCapacity, durationMinutes } = whatIfInput;
    const unmanagedArrival = processingCapacity + Math.round(additionalPilgrims / (durationMinutes / 10));
    const peakWithout = Math.round(q + (unmanagedArrival - processingCapacity) * (durationMinutes / 1.8));
    const avgWaitWithout = Math.round(peakWithout / processingCapacity * 1.8);

    setWhatIfResult(prev => ({
      ...prev,
      withoutAi: {
        peakQueue: peakWithout,
        avgWaitMin: avgWaitWithout,
        congestionRisk: peakWithout > 3000 ? 'Severe' : 'High',
        flowStability: 'Poor',
      }
    }));

    setActiveNotification({
      title: 'Scenario Evaluated',
      message: `Projected unmanaged queue will peak at ${peakWithout.toLocaleString()} pilgrims (Avg wait: ${avgWaitWithout} min).`,
      type: 'info',
    });
  }, [whatIfInput]);

  const runWhatIfWithAi = useCallback(() => {
    const { additionalPilgrims, currentQueue: q, processingCapacity, durationMinutes } = whatIfInput;
    const peakWithout = Math.round(q + (processingCapacity + Math.round(additionalPilgrims / (durationMinutes / 10)) - processingCapacity) * (durationMinutes / 1.8));
    const avgWaitWithout = Math.round(peakWithout / processingCapacity * 1.8);
    
    const peakWith = Math.round(q + additionalPilgrims * 0.42);
    const avgWaitWith = Math.round(peakWith / processingCapacity * 1.1);

    setWhatIfResult({
      withoutAi: {
        peakQueue: peakWithout,
        avgWaitMin: avgWaitWithout,
        congestionRisk: 'High',
        flowStability: 'Poor',
      },
      withAi: {
        peakQueue: peakWith,
        avgWaitMin: avgWaitWith,
        congestionRisk: 'Controlled',
        flowStability: 'Optimal',
        savedWaitTimeMin: Math.max(5, avgWaitWithout - avgWaitWith),
      }
    });

    try {
      confetti({
        particleCount: 50,
        spread: 70,
        origin: { y: 0.7 },
        colors: ['#d4af37', '#10b981', '#38bdf8']
      });
    } catch {
      // ignore
    }

    setActiveNotification({
      title: 'AI Inflow Optimization Calculated',
      message: `AI time-slot redistribution limits peak queue to ${peakWith.toLocaleString()} pilgrims, saving ${Math.max(5, avgWaitWithout - avgWaitWith)} minutes per devotee!`,
      type: 'ai',
    });
  }, [whatIfInput]);

  const dismissNotification = useCallback(() => {
    setActiveNotification(null);
  }, []);

  return (
    <SimulationContext.Provider
      value={{
        activeTab,
        setActiveTab,
        metrics,
        aiEngine,
        stages,
        isPlaying,
        setIsPlaying,
        simSpeed,
        setSimSpeed,
        projectionData,
        observations,
        addObservation,
        whatIfInput,
        setWhatIfInput,
        whatIfResult,
        runWhatIfSimulation,
        runWhatIfWithAi,
        isAiActive,
        toggleAiControl,
        triggerCrowdSurge,
        resetSimulation,
        normalVsAiMode,
        setNormalVsAiMode,
        activeNotification,
        dismissNotification,
        systemTime,
        viewMode3D,
        setViewMode3D,
      }}
    >
      {children}
    </SimulationContext.Provider>
  );
};

export const useSimulation = () => {
  const context = useContext(SimulationContext);
  if (!context) {
    throw new Error('useSimulation must be used within a SimulationProvider');
  }
  return context;
};
