import { BaseStrategy, MetricsSummary } from './baseStrategy.js';

export class S0Strategy extends BaseStrategy {
  finalizeRun(durationSec: number): MetricsSummary {
    return {
      count: 0,
      latency_mean: 0,
      latency_p95: 0,
      correctness_rate: 0,
      note: "S0 (immediate) - Not implemented yet"
    };
  }
}