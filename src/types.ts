export type FlowStatusLevel = 'stable' | 'building' | 'critical' | 'stabilizing';

export type FlowStageId = 
  | 'OUTER_ENTRY'
  | 'ENTRY_GATE'
  | 'SECURITY'
  | 'QUEUE_ZONE'
  | 'HOLDING_AREA'
  | 'DARSHAN'
  | 'EXIT';

export interface StageData {
  id: FlowStageId;
  name: string;
  shortName: string;
  metricLabel: string;
  metricValue: string;
  densityStatus: 'Low Density' | 'Moderate' | 'High Density' | 'Critical Bottleneck';
  statusColor: 'green' | 'amber' | 'red';
  capacity: number;
  currentCount: number;
  flowRate: number; // per min
  isBottleneck?: boolean;
}

export interface LiveMetrics {
  currentQueue: number;
  estWaitTime: number; // in minutes
  arrivalRate: number; // per minute
  processingRate: number; // per minute
  queueGrowth: number; // per minute
  bottleneck: string;
  flowStability: number; // percentage 0 - 100
  status: FlowStatusLevel;
  statusText: string;
}

export interface AiEngineState {
  isActive: boolean;
  targetInflow: number;
  predictionText: string;
  congestionRiskMinutes: number;
  recommendationText: string;
  reasoningStep: string;
  aiModeTitle: string;
  confidenceScore: number;
}

export interface ObservationLogEntry {
  id: string;
  time: string;
  entering: number;
  processed: number;
  queue: number;
  wait: number;
  note?: string;
}

export interface TimePointProjection {
  minute: number;
  withoutAi: number;
  withAi: number;
  actual?: number;
}

export interface WhatIfScenarioInput {
  additionalPilgrims: number;
  currentQueue: number;
  processingCapacity: number;
  durationMinutes: number;
}

export interface WhatIfScenarioResult {
  withoutAi: {
    peakQueue: number;
    avgWaitMin: number;
    congestionRisk: 'High' | 'Severe' | 'Moderate';
    flowStability: 'Poor' | 'Unstable';
  };
  withAi: {
    peakQueue: number;
    avgWaitMin: number;
    congestionRisk: 'Controlled' | 'Low';
    flowStability: 'Stable' | 'Optimal';
    savedWaitTimeMin: number;
  };
}

export interface PilgrimParticle {
  id: number;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  stageIndex: number;
  groupSize: 1 | 2 | 3 | 4;
  speed: number;
  progress: number; // 0 to 1 along current segment
  color: string;
  stalled: boolean;
  lane: number;
}

export type ActiveTab = 'LIVE_FLOW' | 'AI_CONTROL' | 'SIMULATOR' | 'INSIGHTS' | 'REPORTS';
