const volumePercentToGain = (value: number) => {
  const normalized = value / 100;

  if (normalized <= 0) return 0;

  return Math.pow(normalized, 2);
};

export const playNotif = (
  audio: HTMLAudioElement | null,
  volume: number,
) => {
  if (!audio) return;

  audio.currentTime = 0;
  audio.volume = volumePercentToGain(volume);
  audio.play().catch(() => {});
};
