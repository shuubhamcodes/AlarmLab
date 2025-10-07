import { nanoid } from 'nanoid';
import { generateEvents } from '../simulator/generator.js';
import { createStrategy } from '../strategies/index.js';
import { writeJSON, appendCSV, ensureDir } from '../utils/fs.js';
import { createRNG } from '../utils/rng.js';

export interface RunConfig {
  strategy: string;
  placement: string;
  machineCount: number;
  duration: number;
  seed: number;
  driftAtSec?: number;
  driftTo?: string;
}

export async function runSingle(config: RunConfig): Promise<string> {
  const runId = nanoid();
  const rng = createRNG(config.seed);
  
  // Ensure results directory exists
  await ensureDir('results');
  
  // Create strategy instance
  const strategy = createStrategy(config.strategy);
  
  // Generate and process events
  const eventGenerator = generateEvents({
    placement: config.placement,
    machineCount: config.machineCount,
    duration: config.duration,
    rng,
    driftAtSec: config.driftAtSec,
    driftTo: config.driftTo
  });
  
  for await (const event of eventGenerator) {
    strategy.processEvent(event);
  }
  
  // Finalize and collect metrics
  const metrics = strategy.finalizeRun(config.duration);
  
  // Prepare results
  const results = {
    runId,
    config,
    metrics,
    timestamp: new Date().toISOString()
  };
  
  // Write detailed results
  await writeJSON(`results/${runId}.json`, results);
  
  // Append summary to CSV
  const summaryRow = {
    runId,
    strategy: config.strategy,
    placement: config.placement,
    machineCount: config.machineCount,
    duration: config.duration,
    count: metrics.count || 0,
    latency_mean: metrics.latency_mean || 0,
    latency_p95: metrics.latency_p95 || 0,
    correctness_rate: metrics.correctness_rate || 0,
    timestamp: results.timestamp
  };
  
  const headers = [
    'runId', 'strategy', 'placement', 'machineCount', 'duration',
    'count', 'latency_mean', 'latency_p95', 'correctness_rate', 'timestamp'
  ];
  
  await appendCSV('results/summary.csv', headers, summaryRow);
  
  return runId;
}