import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

// One test per run: the only file in the input dir, answer to the output dir.
// The three patterns name only ASCII, so the log is handled as latin1 bytes:
// one byte stays one character, the string stays one-byte even when the log
// holds multi-byte UTF-8, and every byte outside a match is written back as-is.
const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(inputDir)[0];
const text = readFileSync(inputDir + '/' + name, 'latin1');
const redacted = text
  .replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]')
  .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]')
  .replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');
writeFileSync(outputDir + '/' + name.slice(0, -3) + '.out', redacted, 'latin1');
