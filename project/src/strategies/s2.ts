import { BaseStrategy, MetricsSummary } from './baseStrategy.js';

export class S2Strategy extends BaseStrategy {
  finalizeRun(durationSec: number): MetricsSummary {
    return {
      count: 0,
      latency_mean: 0,
      latency_p95: 0,
      correctness_rate: 0,
      note: "S2 (timeout) - Not implemented yet"
    };
  }
}