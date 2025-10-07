export interface MetricsAccumulator {
  latencies: number[];
  correctCount: number;
  totalCount: number;
}

export interface MetricsRecord {
  latencyMs: number;
  correct: boolean;
}

export interface MetricsSummary {
  count: number;
  latency_mean: number;
  latency_p95: number;
  correctness_rate: number;
}

export function createAccumulator(): MetricsAccumulator {
  return {
    latencies: [],
    correctCount: 0,
    totalCount: 0
  };
}

export function record(acc: MetricsAccumulator, record: MetricsRecord): void {
  acc.latencies.push(record.latencyMs);
  acc.totalCount++;
  if (record.correct) {
    acc.correctCount++;
  }
}

export function finalize(acc: MetricsAccumulator): MetricsSummary {
  if (acc.totalCount === 0) {
    return {
      count: 0,
      latency_mean: 0,
      latency_p95: 0,
      correctness_rate: 0
    };
  }
  
  const sortedLatencies = acc.latencies.sort((a, b) => a - b);
  const mean = acc.latencies.reduce((sum, lat) => sum + lat, 0) / acc.latencies.length;
  const p95Index = Math.floor(acc.latencies.length * 0.95);
  const p95 = sortedLatencies[p95Index] || 0;
  
  return {
    count: acc.totalCount,
    latency_mean: mean,
    latency_p95: p95,
    correctness_rate: acc.correctCount / acc.totalCount
  };
}