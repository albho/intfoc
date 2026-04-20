const formatHHMMSS = (totalSec: number): string => {
  const safe = Math.max(0, Math.ceil(totalSec));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  const mm = String(minutes).padStart(2, '0');
  const ss = String(seconds).padStart(2, '0');
  return hours > 0 ? `${hours}:${mm}:${ss}` : `${mm}:${ss}`;
};

const secToMin = (sec: number) => sec / 60;

const minToSec = (min: number) => min * 60;

const strToNum = (value: string) => {
  const num = Number(value);
  return Number.isNaN(num) ? 0 : num;
};

export { formatHHMMSS, minToSec, secToMin, strToNum };
