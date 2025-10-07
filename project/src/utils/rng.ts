import seedrandom from 'seedrandom';

export function createRNG(seed: number): () => number {
  return seedrandom(seed.toString());
}