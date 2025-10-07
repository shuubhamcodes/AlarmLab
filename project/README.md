# Alarm Processing Research Harness

A Node.js + TypeScript research harness to study alarm processing strategies under network disorder conditions.

## Installation

```bash
npm install
```

## Quick Start

### Smoke Test
```bash
npm run smoke
```

### Demo Run
```bash
npm run demo
```

### Custom Run
```bash
tsx src/index.ts run --strategy S0 --placement edge --machineCount 5 --duration 10 --seed 42
```

## Available Strategies
- `S0`: Immediate processing
- `S1`: Fixed reorder buffer
- `S2`: Fixed timeout
- `SStar`: Adaptive multi-armed bandit

## Network Placements
- `edge`: High jitter, packet loss
- `fog`: Moderate disorder
- `cloud`: Low latency, stable
- `drift`: Dynamic conditions over time

## Output
Results are saved to:
- `results/<runId>.json` - Detailed run summary
- `results/summary.csv` - Aggregated metrics across all runs