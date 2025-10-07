export interface EventLike {
  id: string;
  machineId: string;
  timestamp: number;
  data: any;
}

export interface MetricsSummary {
  count: number;
  latency_mean: number;
  latency_p95: number;
  correctness_rate: number;
  note?: string;
}

export abstract class BaseStrategy {
  processEvent(event: EventLike): void {
    // Default no-op implementation
  }
  
  abstract finalizeRun(durationSec: number): MetricsSummary;
}