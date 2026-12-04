#!/usr/bin/env node
// Select the mutation jobs before GitHub allocates a runner for each target.
import { defaultRoot, isMain } from './lib.mjs';
import { loadTargets } from './mutation.mjs';

export function selectTargets(targets, selected = '') {
  if (selected && !Object.hasOwn(targets, selected)) throw new Error(`Unknown mutation target: ${selected}`);
  return selected ? [selected] : Object.keys(targets);
}

if (isMain(import.meta.url)) {
  try {
    console.log(JSON.stringify(selectTargets(loadTargets(defaultRoot(import.meta.url)), process.env.MUTATION_TARGET ?? '')));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 2;
  }
}
