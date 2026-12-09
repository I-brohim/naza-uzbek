import { readFile } from 'node:fs/promises';
import { parseSrt } from '../assets/srt.mjs';

async function readCues(path) {
  const bytes = await readFile(path);
  return parseSrt(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
}

function timeRange({ start, end }) {
  const format = milliseconds => new Date(milliseconds).toISOString().slice(11, 23);
  return `${format(start)} --> ${format(end)}`;
}

async function checkTrack(file, reference) {
  const cues = new Map((await readCues(file)).map(cue => [cue.number, cue]));
  const referenceNumbers = new Set(reference.map(cue => cue.number));
  const issues = [];

  for (const expected of reference) {
    const actual = cues.get(expected.number);
    if (!actual) issues.push(`Missing cue ${expected.number} (${timeRange(expected)})`);
    else if (expected.start !== actual.start || expected.end !== actual.end) {
      issues.push(`Cue ${expected.number}: expected ${timeRange(expected)}, found ${timeRange(actual)}`);
    }
  }

  for (const actual of cues.values()) {
    if (!referenceNumbers.has(actual.number)) {
      issues.push(`Unexpected cue ${actual.number} (${timeRange(actual)})`);
    }
  }

  const expectedOrder = reference.filter(cue => cues.has(cue.number));
  const actualOrder = [...cues.keys()].filter(number => referenceNumbers.has(number));
  for (const [index, number] of actualOrder.entries()) {
    if (number !== expectedOrder[index].number) {
      issues.push(`Common cue at position ${index + 1}: expected ${expectedOrder[index].number}, found ${number}`);
    }
  }

  console.log(`${file}: ${cues.size} cues, ${issues.length} differences`);
  for (const issue of issues) console.log(`  ${issue}`);
  if (issues.length) process.exitCode = 1;
}

// Compares the translations with the Guardian's English captions
// (subtitles/english-reference.srt by default, or a path given as an argument).
const subtitles = new URL('../subtitles/', import.meta.url);
const englishFile = process.argv[2] ?? new URL('english-reference.srt', subtitles).pathname;

try {
  const reference = await readCues(englishFile);
  console.log(`${englishFile}: ${reference.length} reference cues`);
  for (const file of ['uzbek.srt', 'russian.srt'].map(name => new URL(name, subtitles).pathname)) {
    try {
      await checkTrack(file, reference);
    } catch (error) {
      console.error(`${file}: ${error.code === 'ENOENT' ? 'missing' : error.message}`);
      process.exitCode = 1;
    }
  }
} catch (error) {
  console.error(`${englishFile}: ${error.message}`);
  process.exitCode = 1;
}
