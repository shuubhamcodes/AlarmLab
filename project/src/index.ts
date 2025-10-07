#!/usr/bin/env node

import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';
import { runSingle } from './runner/runner.js';

const argv = await yargs(hideBin(process.argv))
  .command(
    'run',
    'Execute a single alarm processing run',
    (yargs) => {
      return yargs
        .option('strategy', {
          type: 'string',
          choices: ['S0', 'S1', 'S2', 'SStar'],
          default: 'S0',
          description: 'Processing strategy to use'
        })
        .option('placement', {
          type: 'string',
          choices: ['edge', 'fog', 'cloud', 'drift'],
          default: 'edge',
          description: 'Network placement scenario'
        })
        .option('machineCount', {
          type: 'number',
          default: 5,
          description: 'Number of machines to simulate'
        })
        .option('duration', {
          type: 'number',
          default: 10,
          description: 'Run duration in seconds'
        })
        .option('seed', {
          type: 'number',
          default: 42,
          description: 'Random seed for reproducibility'
        })
        .option('driftAtSec', {
          type: 'number',
          description: 'Time to start drift (for drift placement)'
        })
        .option('driftTo', {
          type: 'string',
          choices: ['edge', 'fog', 'cloud'],
          default: 'cloud',
          description: 'Target placement for drift'
        });
    },
    async (argv) => {
      try {
        const runId = await runSingle({
          strategy: argv.strategy,
          placement: argv.placement,
          machineCount: argv.machineCount,
          duration: argv.duration,
          seed: argv.seed,
          driftAtSec: argv.driftAtSec,
          driftTo: argv.driftTo
        });
        
        console.log(`✅ Run complete → results/${runId}.json (summary) + appended to results/summary.csv`);
      } catch (error) {
        console.error('❌ Run failed:', error);
        process.exit(1);
      }
    }
  )
  .demandCommand(1, 'You need to specify a command')
  .help()
  .argv;