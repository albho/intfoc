import notifUrl from '../assets/notification_sounds/ElevenLabs_Timer_alert_beep,_marking_end_of_countdown.mp3';

let audioContext: AudioContext | null = null;
let audioBuffer: AudioBuffer | null = null;
let rawBuffer: ArrayBuffer | null = null;
let fetchPromise: Promise<void> | null = null;

const getOrCreateContext = async (): Promise<AudioContext> => {
  if (!audioContext || audioContext.state === 'closed') {
    audioContext = new AudioContext();
  }
  if (audioContext.state === 'suspended') {
    await audioContext.resume();
  }
  return audioContext;
};

const volumePercentToGain = (value: number): number => {
  const normalized = value / 100;
  if (normalized <= 0) return 0;
  return Math.pow(normalized, 2);
};

// 1. NotifAudioAutoPlayer mounted in App.tsx fetches audio
export const initAudio = (): void => {
  fetchPromise = fetch(notifUrl)
    .then(r => r.arrayBuffer())
    .then(buf => {
      rawBuffer = buf;
    })
    .catch(err => console.error('[audio] fetch failed', err));
};

// 2. Create AudioContext on user gesture (`start` pomodoro)
export const unlockAudio = async (): Promise<void> => {
  const ctx = await getOrCreateContext();

  // Play a moment of silence to fully unlock on iOS
  const buf = ctx.createBuffer(1, 1, ctx.sampleRate);
  const src = ctx.createBufferSource();
  src.buffer = buf;
  src.connect(ctx.destination);
  src.start(0);
};

// 3. Handle any subsequent manual plays (`test` in settings)
export const playNotif = async (volume: number): Promise<void> => {
  if (fetchPromise) await fetchPromise;
  if (!rawBuffer) return;

  const ctx = await getOrCreateContext();

  if (!audioBuffer) {
    audioBuffer = await ctx.decodeAudioData(rawBuffer.slice(0));
  }

  const gain = ctx.createGain();
  gain.gain.value = volumePercentToGain(volume);
  gain.connect(ctx.destination);

  const source = ctx.createBufferSource();
  source.buffer = audioBuffer;
  source.connect(gain);
  source.start(0);
};

// 4. Cleanup
export const disposeAudio = (): void => {
  audioContext?.close();
  audioContext = null;
  audioBuffer = null;
  rawBuffer = null;
  fetchPromise = null;
};
