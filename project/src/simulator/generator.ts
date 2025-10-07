import { EventLike } from '../strategies/baseStrategy.js';

export interface GeneratorOptions {
  placement: string;
  machineCount: number;
  duration: number;
  rng: () => number;
  driftAtSec?: number;
  driftTo?: string;
}

export async function* generateEvents(opts: GeneratorOptions): AsyncGenerator<EventLike> {
  // Stub implementation - yields nothing for now
  // This will be implemented later with actual disorder simulation
  return;
}