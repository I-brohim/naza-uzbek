const timestamp = '(\\d{2,}):([0-5]\\d):([0-5]\\d)[,.](\\d{3})';
const timingLine = new RegExp(`^${timestamp}\\s+-->\\s+${timestamp}(?:\\s+.*)?$`);

function milliseconds([hours, minutes, seconds, fraction]) {
  return ((Number(hours) * 60 + Number(minutes)) * 60 + Number(seconds)) * 1000
    + Number(fraction);
}

export function parseSrt(source) {
  const normalized = source.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').trim();
  if (!normalized) throw new Error('The subtitle file is empty.');

  const seen = new Set();
  return normalized.split(/\n(?:[^\S\n]*\n)+/).map((block, index) => {
    const [numberLine, timeLine, ...lines] = block.split('\n');
    const number = Number(numberLine);
    const timing = timeLine?.trim().match(timingLine);
    if (!/^\d+$/.test(numberLine.trim()) || !Number.isSafeInteger(number)
        || seen.has(number) || !timing || !lines.some(line => line.trim())) {
      throw new Error(`Invalid SRT cue at position ${index + 1}.`);
    }

    const start = milliseconds(timing.slice(1, 5));
    const end = milliseconds(timing.slice(5, 9));
    if (!Number.isSafeInteger(end) || end <= start) {
      throw new Error(`Invalid time range for cue ${number}.`);
    }
    seen.add(number);
    return { number, start, end, text: lines.join('\n') };
  });
}
