import { useEffect, useRef } from 'react';
import {
  type PhaseType,
  Phase,
  TimerStatus,
  usePomodoroContext,
} from '../pomodoro';

const GREYS = ['#5f6368', '#6b7280', '#7a8088', '#8a919b'];

const PHASE_COLORS = {
  [Phase.Focus]: '#00c853',
  [Phase.ShortBreak]: '#00b0ff',
  [Phase.LongBreak]: '#aa00ff',
} as const;

const randomBetween = (min: number, max: number) =>
  Math.random() * (max - min) + min;

const randomInt = (min: number, max: number) =>
  Math.floor(randomBetween(min, max + 1));

const randomItem = <T,>(items: T[]): T =>
  items[Math.floor(Math.random() * items.length)];

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const lerp = (from: number, to: number, amount: number) =>
  from + (to - from) * amount;

type ClusterCell = {
  x: number;
  y: number;
};

type Particle = {
  x: number;
  y: number;
  vy: number;
  baseVy: number;
  pixelSize: number;
  alpha: number;
  baseAlpha: number;
  cells: ClusterCell[];
  baseColor: string;
  overlayColor: string | null;
  overlayOffsetX: number;
};

const createRandomClusterCells = (): ClusterCell[] => {
  const cellCount = randomInt(3, 8);
  const cells: ClusterCell[] = [{ x: 0, y: 0 }];
  const used = new Set(['0,0']);

  while (cells.length < cellCount) {
    const anchor = randomItem(cells);

    const directions = [
      { x: 1, y: 0 },
      { x: -1, y: 0 },
      { x: 0, y: 1 },
      { x: 0, y: -1 },
      { x: 1, y: 1 },
      { x: -1, y: 1 },
      { x: 1, y: -1 },
      { x: -1, y: -1 },
    ];

    const next = randomItem(directions);

    const candidate = {
      x: clamp(anchor.x + next.x, -2, 2),
      y: clamp(anchor.y + next.y, -2, 2),
    };

    const key = `${candidate.x},${candidate.y}`;

    if (!used.has(key)) {
      used.add(key);
      cells.push(candidate);
    }
  }

  const minX = Math.min(...cells.map(cell => cell.x));
  const minY = Math.min(...cells.map(cell => cell.y));

  return cells.map(cell => ({
    x: cell.x - minX,
    y: cell.y - minY,
  }));
};

const getPhaseColor = (phaseType: PhaseType): string => PHASE_COLORS[phaseType];

const createParticle = (
  width: number,
  height: number,
  basePixelSize: number,
  phaseColor: string,
): Particle => {
  const isDualLayer = Math.random() < 1 / 3;
  const baseVy = randomBetween(-0.22, -0.08);
  const baseAlpha = randomBetween(0.18, 0.42);

  return {
    x: randomBetween(0, width),
    y: height + randomBetween(8, 120),
    vy: baseVy,
    baseVy,
    pixelSize: randomInt(
      Math.max(2, basePixelSize - 2),
      Math.max(3, basePixelSize + 2),
    ),
    alpha: 0,
    baseAlpha,
    cells: createRandomClusterCells(),
    baseColor: randomItem(GREYS),
    overlayColor: isDualLayer ? phaseColor : null,
    overlayOffsetX: isDualLayer ? 1 : 0,
  };
};

const resetParticle = (
  particle: Particle,
  width: number,
  height: number,
  basePixelSize: number,
  phaseColor: string,
) => {
  const next = createParticle(width, height, basePixelSize, phaseColor);

  particle.x = next.x;
  particle.y = next.y;
  particle.vy = next.vy;
  particle.baseVy = next.baseVy;
  particle.pixelSize = next.pixelSize;
  particle.alpha = next.alpha;
  particle.baseAlpha = next.baseAlpha;
  particle.cells = next.cells;
  particle.baseColor = next.baseColor;
  particle.overlayColor = next.overlayColor;
  particle.overlayOffsetX = next.overlayOffsetX;
};

interface BgCanvasProps {
  density?: number;
  pixelSize?: number;
}

const BgCanvas = ({ density = 0.25, pixelSize = 8 }: BgCanvasProps) => {
  const { state } = usePomodoroContext();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const particlesRef = useRef<Particle[]>([]);

  const widthRef = useRef(0);
  const heightRef = useRef(0);

  const phaseColorRef = useRef(getPhaseColor(state.currentPhase.phaseType));
  const isRunningRef = useRef(state.timerStatus === TimerStatus.Running);

  const hasStartedRef = useRef(
    state.focusPhasesInCycle > 0 || state.timerStatus === TimerStatus.Running,
  );

  useEffect(() => {
    const isRunning = state.timerStatus === TimerStatus.Running;
    const didJustStart = !hasStartedRef.current && isRunning;
    const nextPhaseColor = getPhaseColor(state.currentPhase.phaseType);

    phaseColorRef.current = nextPhaseColor;
    isRunningRef.current = isRunning;

    for (const particle of particlesRef.current) {
      if (particle.overlayColor !== null) {
        particle.overlayColor = nextPhaseColor;
      }
    }

    if (!didJustStart) return;

    hasStartedRef.current = true;

    const width = widthRef.current;
    const height = heightRef.current;

    if (width <= 0 || height <= 0) return;

    const area = width * height;
    const count = Math.max(1, Math.round((area / 18000) * density));

    particlesRef.current = Array.from({ length: count }, (_, index) => {
      const particle = createParticle(width, height, pixelSize, nextPhaseColor);

      particle.y = height + 8 + index * randomBetween(4, 14);

      return particle;
    });
  }, [
    state.currentPhase.phaseType,
    state.timerStatus,
    state.focusPhasesInCycle,
    density,
    pixelSize,
  ]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const createParticles = () => {
      const area = width * height;
      const count = Math.max(1, Math.round((area / 18000) * density));

      particlesRef.current = hasStartedRef.current
        ? Array.from({ length: count }, () =>
            createParticle(width, height, pixelSize, phaseColorRef.current),
          )
        : [];
    };

    const resize = () => {
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      widthRef.current = width;
      heightRef.current = height;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      context.setTransform(1, 0, 0, 1, 0, 0);
      context.scale(dpr, dpr);

      createParticles();
    };

    const drawLayer = (
      cells: ClusterCell[],
      originX: number,
      originY: number,
      size: number,
      color: string,
    ) => {
      context.fillStyle = color;

      for (const cell of cells) {
        context.fillRect(
          Math.round(originX + cell.x * size),
          Math.round(originY + cell.y * size),
          size,
          size,
        );
      }
    };

    const drawParticle = (particle: Particle) => {
      if (particle.alpha <= 0.01) return;

      context.globalAlpha = particle.alpha;

      drawLayer(
        particle.cells,
        particle.x,
        particle.y,
        particle.pixelSize,
        particle.baseColor,
      );

      if (particle.overlayColor) {
        drawLayer(
          particle.cells,
          particle.x + particle.overlayOffsetX,
          particle.y,
          particle.pixelSize,
          particle.overlayColor,
        );
      }
    };

    const tick = () => {
      context.clearRect(0, 0, width, height);

      const isRunning = isRunningRef.current;

      for (const particle of particlesRef.current) {
        const targetSpeed = isRunning ? particle.baseVy : 0;
        const targetAlpha = particle.baseAlpha;

        particle.vy = lerp(particle.vy, targetSpeed, 0.025);
        particle.alpha = lerp(particle.alpha, targetAlpha, 0.04);

        particle.y += particle.vy;

        if (particle.y < -80) {
          resetParticle(
            particle,
            width,
            height,
            pixelSize,
            phaseColorRef.current,
          );
        }

        drawParticle(particle);
      }

      context.globalAlpha = 1;
      animationFrameRef.current = window.requestAnimationFrame(tick);
    };

    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(parent);

    animationFrameRef.current = window.requestAnimationFrame(tick);

    return () => {
      resizeObserver.disconnect();

      if (animationFrameRef.current !== null) {
        window.cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [density, pixelSize]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
};

export default BgCanvas;
