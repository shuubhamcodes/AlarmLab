import { BaseStrategy } from './baseStrategy.js';
import { S0Strategy } from './s0.js';
import { S1Strategy } from './s1.js';
import { S2Strategy } from './s2.js';
import { SStarStrategy } from './sStar.js';

export function createStrategy(name: string): BaseStrategy {
  switch (name) {
    case 'S0':
      return new S0Strategy();
    case 'S1':
      return new S1Strategy();
    case 'S2':
      return new S2Strategy();
    case 'SStar':
      return new SStarStrategy();
    default:
      throw new Error(`Unknown strategy: ${name}`);
  }
}

export { BaseStrategy };