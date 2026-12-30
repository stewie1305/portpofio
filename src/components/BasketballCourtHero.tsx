import React, { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw, Volume2, VolumeX, Flame } from 'lucide-react';

interface BasketballCourtHeroProps {
  isDark: boolean;
}

interface BallState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  omega: number;
  radius: number;
  inFlight: boolean;
  shotStartX: number;
  shotApexY: number;
  touchedRim: boolean;
  touchedBackboard: boolean;
  scoredThisShot: boolean;
  squash: number;
  squashVel: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

interface FloatingCallout {
  x: number;
  y: number;
  vy: number;
  text: string;
  subtext?: string;
  color: string;
  life: number;
  maxLife: number;
}

interface TrailPoint {
  x: number;
  y: number;
  alpha: number;
  radius: number;
}

interface NetNode {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

interface CourtMetrics {
  width: number;
  height: number;
  isMobile: boolean;
  floorY: number;
  horizonY: number;
  boardX: number;
  boardTopY: number;
  boardBottomY: number;
  rimY: number;
  rimLeftX: number;
  rimRightX: number;
  rimCenterX: number;
  rimWidth: number;
  threePointX: number;
  ballRadius: number;
  defaultBallX: number;
}

const GRAVITY = 1360;
const MAX_PULL = 175;
const LAUNCH_POWER = 7.45;
const STORAGE_BEST_KEY = 'mhoang_court_best_score';

function computeMetrics(width: number, height: number): CourtMetrics {
  const isMobile = width < 1024;
  const ballRadius = isMobile ? 21 : 25;
  const rimWidth = isMobile ? 76 : 90;

  const floorY = isMobile ? height - 52 : height - Math.max(76, height * 0.13);
  const horizonY = isMobile
    ? floorY - 82
    : floorY - Math.max(115, height * 0.16);

  const boardRightPad = isMobile
    ? Math.max(28, width * 0.08)
    : Math.max(74, Math.min(138, width * 0.095));
  const boardX = width - boardRightPad;

  const rimY = isMobile
    ? Math.max(floorY - 255, height * 0.62)
    : Math.max(210, Math.min(height * 0.41, floorY - 300));

  const boardTopY = rimY - (isMobile ? 78 : 96);
  const boardBottomY = rimY + (isMobile ? 26 : 34);

  const rimRightX = boardX - 11;
  const rimLeftX = rimRightX - rimWidth;
  const rimCenterX = (rimLeftX + rimRightX) * 0.5;

  const threePointX = isMobile
    ? Math.max(width * 0.42, rimCenterX - 190)
    : Math.max(width * 0.52, rimCenterX - Math.min(370, width * 0.27));

  const defaultBallX = isMobile
    ? Math.max(54, width * 0.28)
    : Math.max(width * 0.56, rimCenterX - 310);

  return {
    width,
    height,
    isMobile,
    floorY,
    horizonY,
    boardX,
    boardTopY,
    boardBottomY,
    rimY,
    rimLeftX,
    rimRightX,
    rimCenterX,
    rimWidth,
    threePointX,
    ballRadius,
    defaultBallX,
  };
}

class CourtAudio {
  private ctx: AudioContext | null = null;
  public muted = false;

  private ensureCtx(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playBounce(intensity: number) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const vol = Math.min(0.28, Math.max(0.03, intensity * 0.24));
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(145 + intensity * 40, now);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.11);

    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  playRim(intensity: number) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const vol = Math.min(0.22, Math.max(0.04, intensity * 0.18));
    const now = ctx.currentTime;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc1.type = 'triangle';
    osc2.type = 'sine';
    osc1.frequency.setValueAtTime(520, now);
    osc1.frequency.exponentialRampToValueAtTime(240, now + 0.12);
    osc2.frequency.setValueAtTime(860, now);
    osc2.frequency.exponentialRampToValueAtTime(380, now + 0.1);

    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);
    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.15);
    osc2.stop(now + 0.15);
  }

  playBackboard(intensity: number) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const vol = Math.min(0.22, Math.max(0.04, intensity * 0.18));
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(210, now);
    osc.frequency.exponentialRampToValueAtTime(82, now + 0.09);

    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  playSwish(isThree: boolean) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Nylon brush noise burst
    const bufferSize = Math.floor(ctx.sampleRate * 0.24);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(2200, now);
    filter.frequency.exponentialRampToValueAtTime(900, now + 0.22);
    filter.Q.value = 1.6;

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.2, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(ctx.destination);
    noise.start(now);

    // Subtle crisp chime for bucket
    const notes = isThree ? [587.33, 880, 1174.66] : [523.25, 783.99];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = now + idx * 0.055;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.075, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.23);
    });
  }
}

export const BasketballCourtHero: React.FC<BasketballCourtHeroProps> = ({
  isDark,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDarkRef = useRef(isDark);
  const audioRef = useRef<CourtAudio | null>(null);

  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestScore, setBestScore] = useState<number>(() => {
    if (typeof window === 'undefined') return 0;
    const saved = window.localStorage.getItem(STORAGE_BEST_KEY);
    return saved ? Math.max(0, parseInt(saved, 10) || 0) : 0;
  });
  const [muted, setMuted] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isDraggingBall, setIsDraggingBall] = useState(false);

  const scoreRef = useRef(0);
  const streakRef = useRef(0);
  const bestScoreRef = useRef(bestScore);

  const metricsRef = useRef<CourtMetrics>(computeMetrics(1280, 820));
  const ballRef = useRef<BallState>({
    x: 740,
    y: 660,
    vx: 0,
    vy: 0,
    angle: 0,
    omega: 0,
    radius: 25,
    inFlight: false,
    shotStartX: 740,
    shotApexY: 660,
    touchedRim: false,
    touchedBackboard: false,
    scoredThisShot: false,
    squash: 0,
    squashVel: 0,
  });

  const dragRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startY: number;
    currX: number;
    currY: number;
    moved: boolean;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    currX: 0,
    currY: 0,
    moved: false,
  });

  const hoverBallRef = useRef(false);
  const particlesRef = useRef<Particle[]>([]);
  const calloutsRef = useRef<FloatingCallout[]>([]);
  const trailRef = useRef<TrailPoint[]>([]);
  const netNodesRef = useRef<NetNode[][]>([]);
  const rimFlexRef = useRef({ val: 0, vel: 0 });
  const boardFlashRef = useRef(0);
  const pulseTimeRef = useRef(0);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new CourtAudio();
    }
    audioRef.current.muted = muted;
  }, [muted]);

  const buildNet = useCallback((m: CourtMetrics) => {
    const rows = 5;
    const cols = 7;
    const netHeight = m.isMobile ? 54 : 66;
    const grid: NetNode[][] = [];

    for (let r = 0; r < rows; r++) {
      const t = r / (rows - 1);
      const rowNodes: NetNode[] = [];
      const rowWidth = m.rimWidth * (1 - t * 0.34);
      const left = m.rimCenterX - rowWidth * 0.5;
      const y = m.rimY + 3 + t * netHeight;

      for (let c = 0; c < cols; c++) {
        const u = c / (cols - 1);
        const x = left + u * rowWidth;
        rowNodes.push({ baseX: x, baseY: y, x, y, vx: 0, vy: 0 });
      }
      grid.push(rowNodes);
    }
    netNodesRef.current = grid;
  }, []);

  const resetBall = useCallback((customX?: number) => {
    const m = metricsRef.current;
    const targetX =
      customX !== undefined
        ? Math.max(m.ballRadius + 24, Math.min(m.boardX - 95, customX))
        : m.defaultBallX;

    ballRef.current = {
      x: targetX,
      y: m.floorY - m.ballRadius - 24,
      vx: 0,
      vy: -180,
      angle: 0,
      omega: 0,
      radius: m.ballRadius,
      inFlight: false,
      shotStartX: targetX,
      shotApexY: m.floorY - m.ballRadius,
      touchedRim: false,
      touchedBackboard: false,
      scoredThisShot: false,
      squash: 0,
      squashVel: 0,
    };
    trailRef.current = [];
  }, []);

  const spawnScoreBurst = useCallback(
    (x: number, y: number, isSwish: boolean, isThree: boolean) => {
      const colors = isSwish
        ? ['#61dca3', '#fbbf24', '#f97316', '#ffffff']
        : isThree
          ? ['#89aacc', '#f97316', '#61dca3', '#ffffff']
          : ['#f97316', '#89aacc', '#ffffff'];

      const count = isSwish ? 32 : 20;
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        const speed = 90 + Math.random() * 240;
        particlesRef.current.push({
          x,
          y,
          vx: Math.cos(ang) * speed,
          vy: Math.sin(ang) * speed - 70,
          life: 0,
          maxLife: 0.55 + Math.random() * 0.45,
          size: 2.5 + Math.random() * 3.5,
          color: colors[i % colors.length],
        });
      }
    },
    []
  );

  // Main resize + physics + canvas render loop
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const handleResize = () => {
      const rect = container.getBoundingClientRect();
      const w = Math.max(320, Math.round(rect.width));
      const h = Math.max(520, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;

      const prevM = metricsRef.current;
      const nextM = computeMetrics(w, h);
      metricsRef.current = nextM;
      buildNet(nextM);

      const ball = ballRef.current;
      ball.radius = nextM.ballRadius;
      if (
        !ball.inFlight &&
        (prevM.width !== w || prevM.height !== h || ball.y > nextM.floorY)
      ) {
        ball.x = Math.min(
          nextM.boardX - 90,
          Math.max(nextM.ballRadius + 24, nextM.defaultBallX)
        );
        ball.y = nextM.floorY - nextM.ballRadius;
        ball.vx = 0;
        ball.vy = 0;
      }
    };

    handleResize();
    resetBall();

    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    let rafId = 0;
    let lastTime = performance.now();

    const resolveCirclePointCollision = (
      ball: BallState,
      px: number,
      py: number,
      pointRadius: number,
      restitution: number
    ): number => {
      const dx = ball.x - px;
      const dy = ball.y - py;
      const distSq = dx * dx + dy * dy;
      const minDist = ball.radius + pointRadius;
      if (distSq >= minDist * minDist || distSq === 0) return 0;

      const dist = Math.sqrt(distSq);
      const nx = dx / dist;
      const ny = dy / dist;

      // Separate overlap
      const overlap = minDist - dist;
      ball.x += nx * overlap;
      ball.y += ny * overlap;

      const vn = ball.vx * nx + ball.vy * ny;
      if (vn < 0) {
        const impulse = -(1 + restitution) * vn;
        ball.vx += impulse * nx;
        ball.vy += impulse * ny;

        // Add subtle tangent spin
        const tx = -ny;
        const ty = nx;
        const vt = ball.vx * tx + ball.vy * ty;
        ball.omega = vt / ball.radius;
        return Math.abs(vn);
      }
      return 0;
    };

    const stepPhysics = (dt: number) => {
      const m = metricsRef.current;
      const ball = ballRef.current;
      const drag = dragRef.current;

      pulseTimeRef.current += dt;
      if (boardFlashRef.current > 0) {
        boardFlashRef.current = Math.max(0, boardFlashRef.current - dt * 2.8);
      }

      // Rim flex spring
      rimFlexRef.current.vel += -rimFlexRef.current.val * 220 * dt;
      rimFlexRef.current.vel *= Math.pow(0.06, dt);
      rimFlexRef.current.val += rimFlexRef.current.vel * dt;

      // Ball squash spring
      ball.squashVel += -ball.squash * 260 * dt;
      ball.squashVel *= Math.pow(0.04, dt);
      ball.squash += ball.squashVel * dt;

      // Net physics
      const net = netNodesRef.current;
      for (let r = 1; r < net.length; r++) {
        for (let c = 0; c < net[r].length; c++) {
          const node = net[r][c];
          const fx = (node.baseX - node.x) * 115;
          const fy = (node.baseY - node.y) * 115;
          node.vx = (node.vx + fx * dt) * Math.pow(0.08, dt);
          node.vy = (node.vy + fy * dt) * Math.pow(0.08, dt);
          node.x += node.vx * dt;
          node.y += node.vy * dt;
        }
      }

      if (!drag.active) {
        const subSteps = 4;
        const subDt = dt / subSteps;

        for (let s = 0; s < subSteps; s++) {
          const prevY = ball.y;

          ball.vy += GRAVITY * subDt;
          ball.vx *= Math.pow(0.992, subDt * 60);
          ball.vy *= Math.pow(0.996, subDt * 60);

          ball.x += ball.vx * subDt;
          ball.y += ball.vy * subDt;
          ball.angle += ball.omega * subDt;

          if (ball.inFlight && ball.y < ball.shotApexY) {
            ball.shotApexY = ball.y;
          }

          // Backboard collision (front face + top/bottom edge)
          const boardHalfThick = 6;
          if (
            ball.y + ball.radius > m.boardTopY &&
            ball.y - ball.radius < m.boardBottomY
          ) {
            const distToFront = m.boardX - boardHalfThick - (ball.x + ball.radius);
            if (distToFront < 0 && ball.x < m.boardX + 10 && ball.vx > 0) {
              ball.x = m.boardX - boardHalfThick - ball.radius;
              const impact = Math.abs(ball.vx);
              ball.vx = -ball.vx * 0.68;
              ball.vy *= 0.92;
              ball.omega = -ball.vy / ball.radius * 0.45;
              ball.touchedBackboard = true;
              if (impact > 90) {
                boardFlashRef.current = Math.min(1, impact / 420);
                audioRef.current?.playBackboard(impact / 520);
              }
            }
          }

          // Backboard top edge cap collision
          const boardTopHit = resolveCirclePointCollision(
            ball,
            m.boardX - 2,
            m.boardTopY,
            6,
            0.62
          );
          if (boardTopHit > 80) {
            ball.touchedBackboard = true;
            audioRef.current?.playBackboard(boardTopHit / 520);
          }

          // Rim left & right lip circle collisions
          const leftHit = resolveCirclePointCollision(
            ball,
            m.rimLeftX,
            m.rimY,
            5.5,
            0.64
          );
          const rightHit = resolveCirclePointCollision(
            ball,
            m.rimRightX,
            m.rimY,
            5.5,
            0.64
          );
          const rimImpact = Math.max(leftHit, rightHit);
          if (rimImpact > 40) {
            ball.touchedRim = true;
            rimFlexRef.current.vel += Math.min(140, rimImpact * 0.25);
            if (rimImpact > 85) {
              audioRef.current?.playRim(rimImpact / 520);
            }
          }

          // Net interaction when passing beneath rim
          if (
            ball.x > m.rimLeftX - 10 &&
            ball.x < m.rimRightX + 10 &&
            ball.y > m.rimY - 5 &&
            ball.y < m.rimY + 75
          ) {
            // Slight realistic net drag when swishing
            ball.vx *= Math.pow(0.96, subDt * 60);
            for (let r = 1; r < net.length; r++) {
              for (let c = 0; c < net[r].length; c++) {
                const node = net[r][c];
                const dx = node.x - ball.x;
                const dy = node.y - ball.y;
                const d = Math.hypot(dx, dy);
                const influence = ball.radius + 26;
                if (d < influence && d > 0.1) {
                  const factor = (1 - d / influence) * 14;
                  node.vx += (dx / d) * factor * 18 + ball.vx * 0.12;
                  node.vy += (dy / d) * factor * 12 + ball.vy * 0.14;
                }
              }
            }
          }

          // Score detection: crossing downward through rim plane
          const scoreLineY = m.rimY + 8;
          if (
            !ball.scoredThisShot &&
            ball.vy > 0 &&
            prevY <= scoreLineY &&
            ball.y > scoreLineY &&
            ball.x > m.rimLeftX + 5 &&
            ball.x < m.rimRightX - 5
          ) {
            ball.scoredThisShot = true;
            const isThree = ball.shotStartX < m.threePointX;
            const pts = isThree ? 3 : 2;
            const isSwish = !ball.touchedRim && !ball.touchedBackboard;
            const isBank = ball.touchedBackboard && !ball.touchedRim;

            const nextScore = scoreRef.current + pts;
            const nextStreak = streakRef.current + 1;
            scoreRef.current = nextScore;
            streakRef.current = nextStreak;
            setScore(nextScore);
            setStreak(nextStreak);

            if (nextScore > bestScoreRef.current) {
              bestScoreRef.current = nextScore;
              setBestScore(nextScore);
              try {
                window.localStorage.setItem(STORAGE_BEST_KEY, String(nextScore));
              } catch {
                // ignore storage errors
              }
            }

            audioRef.current?.playSwish(isThree);
            rimFlexRef.current.vel += 65;
            spawnScoreBurst(m.rimCenterX, m.rimY + 14, isSwish, isThree);

            // Whip net outward
            for (let r = 1; r < net.length; r++) {
              for (let c = 0; c < net[r].length; c++) {
                const node = net[r][c];
                const dir = c < net[r].length / 2 ? -1 : 1;
                node.vx += dir * (80 + r * 28) + ball.vx * 0.35;
                node.vy += 120 + r * 35;
              }
            }

            let label = `+${pts}`;
            if (isSwish) label = isThree ? 'SWISH! +3' : 'SWISH! +2';
            else if (isBank) label = `BANK SHOT +${pts}`;
            else if (isThree) label = 'DOWNTOWN +3';

            calloutsRef.current.push({
              x: m.rimCenterX,
              y: m.rimY - 24,
              vy: -58,
              text: label,
              subtext:
                nextStreak >= 3
                  ? `ON FIRE · ${nextStreak} STREAK`
                  : nextStreak === 2
                    ? '2 IN A ROW!'
                    : undefined,
              color: isSwish ? '#61dca3' : isThree ? '#fbbf24' : '#89aacc',
              life: 0,
              maxLife: 1.35,
            });
          }

          // Floor collision
          if (ball.y + ball.radius > m.floorY) {
            ball.y = m.floorY - ball.radius;
            const impact = Math.abs(ball.vy);

            if (impact > 95) {
              ball.vy = -ball.vy * 0.72;
              ball.vx *= 0.88;
              ball.omega = ball.vx / ball.radius;
              ball.squash = Math.min(0.22, impact / 2200);
              audioRef.current?.playBounce(impact / 760);
            } else {
              ball.vy = 0;
              ball.vx *= Math.pow(0.84, subDt * 60);
              ball.omega = ball.vx / ball.radius;
              if (Math.abs(ball.vx) < 8) {
                ball.vx = 0;
                ball.omega = 0;
              }
            }

            // If a real shot attempt missed and returned to the floor, reset streak
            if (ball.inFlight) {
              const wasShotAttempt = ball.shotApexY < m.rimY + 110;
              if (wasShotAttempt && !ball.scoredThisShot && streakRef.current > 0) {
                streakRef.current = 0;
                setStreak(0);
              }
              ball.inFlight = false;
              ball.touchedRim = false;
              ball.touchedBackboard = false;
              ball.scoredThisShot = false;
            }
          }

          // Left / right boundary walls
          if (ball.x - ball.radius < 14) {
            ball.x = 14 + ball.radius;
            ball.vx = Math.abs(ball.vx) * 0.65;
          } else if (ball.x + ball.radius > m.width - 14) {
            ball.x = m.width - 14 - ball.radius;
            ball.vx = -Math.abs(ball.vx) * 0.65;
          }

          // Prevent ball getting stuck behind backboard post on the floor
          if (
            ball.y > m.floorY - ball.radius * 2.5 &&
            ball.x > m.boardX - 18
          ) {
            ball.vx -= 240 * subDt;
          }
        }

        // Motion trail when flying or on hot streak
        const speed = Math.hypot(ball.vx, ball.vy);
        if (speed > 260) {
          trailRef.current.push({
            x: ball.x,
            y: ball.y,
            alpha: streakRef.current >= 2 ? 0.55 : 0.24,
            radius: ball.radius * (streakRef.current >= 2 ? 0.85 : 0.62),
          });
          if (trailRef.current.length > 16) trailRef.current.shift();
        }
      }

      // Decay trail
      for (let i = trailRef.current.length - 1; i >= 0; i--) {
        trailRef.current[i].alpha -= dt * 2.4;
        trailRef.current[i].radius *= Math.pow(0.4, dt);
        if (trailRef.current[i].alpha <= 0.01) {
          trailRef.current.splice(i, 1);
        }
      }

      // Update particles
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          particlesRef.current.splice(i, 1);
          continue;
        }
        p.vy += 420 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
      }

      // Update floating callouts
      for (let i = calloutsRef.current.length - 1; i >= 0; i--) {
        const c = calloutsRef.current[i];
        c.life += dt;
        if (c.life >= c.maxLife) {
          calloutsRef.current.splice(i, 1);
          continue;
        }
        c.y += c.vy * dt;
        c.vy *= Math.pow(0.25, dt);
      }
    };

    const drawCourtEnvironment = (c: CanvasRenderingContext2D, m: CourtMetrics) => {
      const dark = isDarkRef.current;

      // 1. Arena backdrop gradient
      const bgGrad = c.createLinearGradient(0, 0, 0, m.horizonY);
      if (dark) {
        bgGrad.addColorStop(0, '#07090d');
        bgGrad.addColorStop(0.55, '#0b1018');
        bgGrad.addColorStop(1, '#111622');
      } else {
        bgGrad.addColorStop(0, '#f7f4ee');
        bgGrad.addColorStop(0.6, '#efeae0');
        bgGrad.addColorStop(1, '#e4ddd0');
      }
      c.fillStyle = bgGrad;
      c.fillRect(0, 0, m.width, m.height);

      // Subtle architectural arena ribs on back wall
      c.save();
      c.strokeStyle = dark
        ? 'rgba(137, 170, 204, 0.045)'
        : 'rgba(31, 86, 141, 0.06)';
      c.lineWidth = 1;
      const ribStep = m.isMobile ? 64 : 96;
      for (let x = ribStep * 0.5; x < m.width; x += ribStep) {
        c.beginPath();
        c.moveTo(x, 0);
        c.lineTo(x, m.horizonY);
        c.stroke();
      }
      c.restore();

      // Overhead arena spotlights shining onto court & hoop
      c.save();
      const spotPositions = m.isMobile
        ? [m.width * 0.3, m.rimCenterX]
        : [m.width * 0.25, m.width * 0.62, m.rimCenterX];
      spotPositions.forEach((sx, idx) => {
        const radius = idx === spotPositions.length - 1 ? m.height * 0.72 : m.height * 0.6;
        const spot = c.createRadialGradient(sx, 0, 10, sx, m.horizonY * 0.75, radius);
        if (dark) {
          spot.addColorStop(
            0,
            idx === spotPositions.length - 1
              ? 'rgba(249, 115, 22, 0.11)'
              : 'rgba(137, 170, 204, 0.09)'
          );
          spot.addColorStop(0.5, 'rgba(137, 170, 204, 0.03)');
          spot.addColorStop(1, 'rgba(0, 0, 0, 0)');
        } else {
          spot.addColorStop(
            0,
            idx === spotPositions.length - 1
              ? 'rgba(234, 88, 12, 0.09)'
              : 'rgba(255, 255, 255, 0.45)'
          );
          spot.addColorStop(1, 'rgba(255, 255, 255, 0)');
        }
        c.fillStyle = spot;
        c.fillRect(0, 0, m.width, m.height);
      });
      c.restore();

      // Horizon molding / court wall trim
      c.fillStyle = dark ? 'rgba(137, 170, 204, 0.14)' : 'rgba(31, 86, 141, 0.18)';
      c.fillRect(0, m.horizonY - 2, m.width, 2);

      // 2. Hardwood Court Floor (perspective band from horizonY to height)
      const floorGrad = c.createLinearGradient(0, m.horizonY, 0, m.height);
      if (dark) {
        floorGrad.addColorStop(0, '#17151b');
        floorGrad.addColorStop(0.45, '#1d181b');
        floorGrad.addColorStop(1, '#110f13');
      } else {
        floorGrad.addColorStop(0, '#cfa574');
        floorGrad.addColorStop(0.42, '#ddb789');
        floorGrad.addColorStop(1, '#c89c68');
      }
      c.fillStyle = floorGrad;
      c.fillRect(0, m.horizonY, m.width, m.height - m.horizonY);

      // Hardwood planks (perspective horizontal lines + staggered joints)
      c.save();
      c.beginPath();
      c.rect(0, m.horizonY, m.width, m.height - m.horizonY);
      c.clip();

      const plankRows = 9;
      for (let i = 0; i < plankRows; i++) {
        const t0 = Math.pow(i / plankRows, 1.35);
        const t1 = Math.pow((i + 1) / plankRows, 1.35);
        const y0 = m.horizonY + t0 * (m.height - m.horizonY);
        const y1 = m.horizonY + t1 * (m.height - m.horizonY);

        // Subtle alternating plank tone
        c.fillStyle = dark
          ? i % 2 === 0
            ? 'rgba(255, 210, 170, 0.018)'
            : 'rgba(0, 0, 0, 0.08)'
          : i % 2 === 0
            ? 'rgba(255, 245, 228, 0.14)'
            : 'rgba(130, 82, 34, 0.06)';
        c.fillRect(0, y0, m.width, y1 - y0);

        // Plank horizontal seam
        c.strokeStyle = dark
          ? 'rgba(255, 255, 255, 0.035)'
          : 'rgba(110, 68, 28, 0.14)';
        c.lineWidth = 1;
        c.beginPath();
        c.moveTo(0, y0);
        c.lineTo(m.width, y0);
        c.stroke();

        // Staggered vertical plank joints in perspective
        const segCount = 8;
        const offset = (i % 2) * 0.5;
        for (let j = 0; j < segCount; j++) {
          const norm = (j + offset) / segCount;
          const xTop = m.width * 0.5 + (norm - 0.5) * m.width * 0.92;
          const xBot = m.width * 0.5 + (norm - 0.5) * m.width * 1.18;
          const x0 = xTop + (xBot - xTop) * t0;
          const x1 = xTop + (xBot - xTop) * t1;
          c.beginPath();
          c.moveTo(x0, y0);
          c.lineTo(x1, y1);
          c.stroke();
        }
      }

      // 3. Painted Court Markings in Perspective
      const lineStroke = dark
        ? 'rgba(226, 232, 240, 0.24)'
        : 'rgba(255, 255, 255, 0.78)';
      const paintFill = dark
        ? 'rgba(137, 170, 204, 0.12)'
        : 'rgba(31, 86, 141, 0.16)';

      // Baseline near right
      const baseTopX = m.boardX - 18;
      const baseBotX = m.boardX + 42;

      // The Paint / Key trapezoid
      const keyLength = m.isMobile ? 120 : 210;
      const keyTopY = m.horizonY + (m.floorY - m.horizonY) * 0.22;
      const keyBotY = m.floorY + 26;
      const keyLeftTopX = baseTopX - keyLength * 0.78;
      const keyLeftBotX = baseBotX - keyLength * 1.12;

      c.fillStyle = paintFill;
      c.beginPath();
      c.moveTo(keyLeftTopX, keyTopY);
      c.lineTo(baseTopX, keyTopY);
      c.lineTo(baseBotX, keyBotY);
      c.lineTo(keyLeftBotX, keyBotY);
      c.closePath();
      c.fill();

      c.strokeStyle = lineStroke;
      c.lineWidth = 2;
      c.stroke();

      // Free-throw circle (perspective ellipse)
      const ftCenterX = (keyLeftTopX + keyLeftBotX) * 0.5;
      const ftCenterY = (keyTopY + keyBotY) * 0.52;
      c.beginPath();
      c.ellipse(ftCenterX, ftCenterY, 26, (keyBotY - keyTopY) * 0.45, 0, 0, Math.PI * 2);
      c.stroke();

      // Three-point arc sweeping across the court
      const threeRadiusX = Math.max(150, baseTopX - m.threePointX);
      const threeRadiusY = (m.height - m.horizonY) * 0.64;
      c.save();
      c.strokeStyle = dark
        ? 'rgba(249, 115, 22, 0.48)'
        : 'rgba(194, 65, 12, 0.52)';
      c.lineWidth = 2.4;
      c.beginPath();
      c.ellipse(
        m.rimCenterX + 20,
        m.floorY - 6,
        threeRadiusX,
        threeRadiusY,
        0,
        Math.PI * 0.85,
        Math.PI * 1.32
      );
      c.stroke();

      // 3PT floor marker tick + label
      c.fillStyle = dark
        ? 'rgba(249, 115, 22, 0.72)'
        : 'rgba(154, 52, 18, 0.82)';
      c.font = '600 10px "JetBrains Mono", monospace';
      c.textAlign = 'center';
      c.fillText('3PT ARC', m.threePointX - 6, m.floorY + 24);
      c.restore();

      // Subtle center-court monogram emblem on floor
      const emblemX = m.isMobile ? m.width * 0.22 : m.width * 0.36;
      const emblemY = m.horizonY + (m.height - m.horizonY) * 0.52;
      c.save();
      c.strokeStyle = dark
        ? 'rgba(137, 170, 204, 0.14)'
        : 'rgba(31, 86, 141, 0.16)';
      c.lineWidth = 1.6;
      c.beginPath();
      c.ellipse(emblemX, emblemY, 68, 22, 0, 0, Math.PI * 2);
      c.stroke();
      c.fillStyle = dark
        ? 'rgba(137, 170, 204, 0.14)'
        : 'rgba(31, 86, 141, 0.16)';
      c.font = '600 11px "JetBrains Mono", monospace';
      c.textAlign = 'center';
      c.fillText('MH · COURT 13', emblemX, emblemY + 4);
      c.restore();

      // Specular floor reflection glow
      const sheen = c.createRadialGradient(
        m.rimCenterX - 90,
        m.horizonY + 20,
        10,
        m.rimCenterX - 90,
        m.floorY,
        m.width * 0.42
      );
      sheen.addColorStop(
        0,
        dark ? 'rgba(137, 170, 204, 0.08)' : 'rgba(255, 255, 255, 0.28)'
      );
      sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
      c.fillStyle = sheen;
      c.fillRect(0, m.horizonY, m.width, m.height - m.horizonY);

      c.restore();
    };

    const drawHoopBackLayer = (c: CanvasRenderingContext2D, m: CourtMetrics) => {
      const dark = isDarkRef.current;
      const flex = rimFlexRef.current.val;

      // 1. Padded stanchion pole & angled neck behind backboard
      const postX = m.boardX + (m.isMobile ? 20 : 34);
      const poleWidth = m.isMobile ? 12 : 16;

      // Floor anchor base pad
      c.save();
      c.fillStyle = dark ? '#161b26' : '#263245';
      c.beginPath();
      c.roundRect(
        postX - poleWidth * 1.1,
        m.floorY - 34,
        poleWidth * 2.4,
        42,
        6
      );
      c.fill();
      c.strokeStyle = dark ? 'rgba(137,170,204,0.28)' : 'rgba(255,255,255,0.22)';
      c.lineWidth = 1;
      c.stroke();

      // Main vertical pole
      const poleGrad = c.createLinearGradient(
        postX - poleWidth / 2,
        0,
        postX + poleWidth / 2,
        0
      );
      poleGrad.addColorStop(0, dark ? '#202634' : '#334155');
      poleGrad.addColorStop(0.5, dark ? '#323c52' : '#475569');
      poleGrad.addColorStop(1, dark ? '#141822' : '#1e293b');
      c.fillStyle = poleGrad;
      c.fillRect(
        postX - poleWidth / 2,
        m.rimY - 26,
        poleWidth,
        m.floorY - (m.rimY - 26) - 24
      );

      // Horizontal gooseneck arm connecting pole to backboard
      c.strokeStyle = dark ? '#384359' : '#334155';
      c.lineWidth = m.isMobile ? 8 : 11;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(postX, m.rimY - 22);
      c.lineTo(m.boardX + 4, m.rimY - 6);
      c.stroke();

      // Diagonal brace strut
      c.lineWidth = 4;
      c.strokeStyle = dark ? '#283142' : '#475569';
      c.beginPath();
      c.moveTo(postX - 2, m.rimY + 46);
      c.lineTo(m.boardX + 2, m.rimY + 2);
      c.stroke();
      c.restore();

      // 2. Tempered Glass Backboard (sleek side-angle 2.5D profile)
      c.save();
      const boardH = m.boardBottomY - m.boardTopY;
      const boardW = m.isMobile ? 12 : 14;

      // Subtle glass face depth panel extending slightly forward-top
      const flash = boardFlashRef.current;
      c.fillStyle = dark
        ? `rgba(195, 222, 248, ${0.14 + flash * 0.24})`
        : `rgba(255, 255, 255, ${0.62 + flash * 0.25})`;
      c.strokeStyle = dark
        ? `rgba(220, 235, 250, ${0.62 + flash * 0.35})`
        : `rgba(30, 41, 59, ${0.65 + flash * 0.25})`;
      c.lineWidth = 2;

      c.beginPath();
      c.roundRect(m.boardX - boardW * 0.5, m.boardTopY, boardW, boardH, 4);
      c.fill();
      c.stroke();

      // Inner shooter's target highlight stripe on front edge of glass
      c.strokeStyle =
        flash > 0.05
          ? `rgba(97, 220, 163, ${0.6 + flash * 0.4})`
          : dark
            ? 'rgba(249, 115, 22, 0.85)'
            : 'rgba(234, 88, 12, 0.9)';
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(m.boardX - boardW * 0.5 + 1.5, m.rimY - 38);
      c.lineTo(m.boardX - boardW * 0.5 + 1.5, m.rimY + 2);
      c.stroke();

      // Orange rim mounting bracket
      c.fillStyle = '#ea580c';
      c.fillRect(m.rimRightX - 2, m.rimY - 4 + flex * 0.3, 14, 12);
      c.restore();

      // 3. Back half of rim (drawn BEHIND ball for 3D depth)
      c.save();
      c.strokeStyle = '#c2410c';
      c.lineWidth = 5;
      c.beginPath();
      c.ellipse(
        m.rimCenterX,
        m.rimY + flex * 0.4,
        m.rimWidth * 0.5,
        7.5,
        0,
        Math.PI,
        Math.PI * 2
      );
      c.stroke();
      c.restore();
    };

    const drawNetAndFrontRim = (c: CanvasRenderingContext2D, m: CourtMetrics) => {
      const dark = isDarkRef.current;
      const flex = rimFlexRef.current.val;
      const net = netNodesRef.current;

      // 1. Dynamic physics diamond net
      if (net.length > 1) {
        c.save();
        c.strokeStyle = dark
          ? 'rgba(241, 245, 249, 0.72)'
          : 'rgba(255, 255, 255, 0.92)';
        c.lineWidth = 1.65;
        c.lineCap = 'round';

        // Diagonal cross-weave strands
        for (let r = 0; r < net.length - 1; r++) {
          const rowA = net[r];
          const rowB = net[r + 1];
          for (let col = 0; col < rowA.length; col++) {
            const pA = rowA[col];
            const aY = r === 0 ? pA.y + flex * 0.4 : pA.y;

            if (col < rowB.length - 1) {
              const pBR = rowB[col + 1];
              c.beginPath();
              c.moveTo(pA.x, aY);
              c.lineTo(pBR.x, pBR.y);
              c.stroke();
            }
            if (col > 0) {
              const pBL = rowB[col - 1];
              c.beginPath();
              c.moveTo(pA.x, aY);
              c.lineTo(pBL.x, pBL.y);
              c.stroke();
            }
          }
        }

        // Bottom rimmed loops
        const lastRow = net[net.length - 1];
        c.beginPath();
        for (let col = 0; col < lastRow.length - 1; col++) {
          const p1 = lastRow[col];
          const p2 = lastRow[col + 1];
          c.moveTo(p1.x, p1.y);
          c.quadraticCurveTo(
            (p1.x + p2.x) * 0.5,
            (p1.y + p2.y) * 0.5 + 4,
            p2.x,
            p2.y
          );
        }
        c.stroke();
        c.restore();
      }

      // 2. Front half of rim (drawn IN FRONT of ball)
      c.save();
      const rimGrad = c.createLinearGradient(
        m.rimLeftX,
        m.rimY,
        m.rimRightX,
        m.rimY + 10
      );
      rimGrad.addColorStop(0, '#fb923c');
      rimGrad.addColorStop(0.5, '#f97316');
      rimGrad.addColorStop(1, '#c2410c');
      c.strokeStyle = rimGrad;
      c.lineWidth = 6;
      c.lineCap = 'round';
      c.beginPath();
      c.ellipse(
        m.rimCenterX,
        m.rimY + flex * 0.4,
        m.rimWidth * 0.5,
        7.5,
        0,
        0,
        Math.PI
      );
      c.stroke();

      // Subtle rim specular highlight
      c.strokeStyle = 'rgba(255, 237, 213, 0.55)';
      c.lineWidth = 1.5;
      c.beginPath();
      c.ellipse(
        m.rimCenterX,
        m.rimY - 1 + flex * 0.4,
        m.rimWidth * 0.45,
        5.5,
        0,
        0.15,
        Math.PI - 0.15
      );
      c.stroke();
      c.restore();
    };

    const drawAimTrajectory = (c: CanvasRenderingContext2D, m: CourtMetrics) => {
      const drag = dragRef.current;
      const ball = ballRef.current;
      if (!drag.active) return;

      const rawDx = ball.x - drag.currX;
      const rawDy = ball.y - drag.currY;
      const rawDist = Math.hypot(rawDx, rawDy);
      if (rawDist < 10) return;

      const clampedDist = Math.min(MAX_PULL, rawDist);
      const nx = rawDx / rawDist;
      const ny = rawDy / rawDist;
      const vx = nx * clampedDist * LAUNCH_POWER;
      const vy = ny * clampedDist * LAUNCH_POWER;
      const powerRatio = clampedDist / MAX_PULL;
      const isThree = ball.x < m.threePointX;

      c.save();

      // Elastic pull-back line from ball to pointer handle
      const pullEndX = ball.x - nx * clampedDist;
      const pullEndY = ball.y - ny * clampedDist;
      c.strokeStyle = isDarkRef.current
        ? 'rgba(249, 115, 22, 0.55)'
        : 'rgba(194, 65, 12, 0.6)';
      c.lineWidth = 2;
      c.setLineDash([4, 4]);
      c.beginPath();
      c.moveTo(ball.x, ball.y);
      c.lineTo(pullEndX, pullEndY);
      c.stroke();
      c.setLineDash([]);

      // Pull handle dot
      c.fillStyle = '#f97316';
      c.beginPath();
      c.arc(pullEndX, pullEndY, 5.5, 0, Math.PI * 2);
      c.fill();

      // Power ring around ball
      c.strokeStyle =
        powerRatio > 0.85
          ? '#61dca3'
          : isThree
            ? '#fbbf24'
            : '#f97316';
      c.lineWidth = 3;
      c.beginPath();
      c.arc(
        ball.x,
        ball.y,
        ball.radius + 9,
        -Math.PI / 2,
        -Math.PI / 2 + Math.PI * 2 * powerRatio
      );
      c.stroke();

      // Dotted parabolic trajectory preview (first ~0.78s of flight)
      const dots = 15;
      for (let i = 1; i <= dots; i++) {
        const t = i * 0.052;
        const px = ball.x + vx * t;
        const py = ball.y + vy * t + 0.5 * GRAVITY * t * t;
        if (py > m.floorY) break;

        const alpha = (1 - i / (dots + 2)) * 0.85;
        const dotR = Math.max(2.2, 5.2 - i * 0.22);
        c.fillStyle = isThree
          ? `rgba(251, 191, 36, ${alpha})`
          : isDarkRef.current
            ? `rgba(137, 170, 204, ${alpha})`
            : `rgba(31, 86, 141, ${alpha})`;
        c.beginPath();
        c.arc(px, py, dotR, 0, Math.PI * 2);
        c.fill();
      }

      // Shot zone badge above ball while aiming
      const badgeText = isThree ? '3PT RANGE' : '2PT RANGE';
      c.font = '600 10px "JetBrains Mono", monospace';
      const tw = c.measureText(badgeText).width + 16;
      const bx = ball.x - tw / 2;
      const by = ball.y - ball.radius - 34;

      c.fillStyle = isDarkRef.current
        ? 'rgba(13, 17, 25, 0.86)'
        : 'rgba(255, 255, 255, 0.92)';
      c.strokeStyle = isThree
        ? 'rgba(251, 191, 36, 0.7)'
        : 'rgba(137, 170, 204, 0.55)';
      c.lineWidth = 1;
      c.beginPath();
      c.roundRect(bx, by, tw, 20, 999);
      c.fill();
      c.stroke();

      c.fillStyle = isThree
        ? '#f59e0b'
        : isDarkRef.current
          ? '#89aacc'
          : '#1f568d';
      c.textAlign = 'center';
      c.fillText(badgeText, ball.x, by + 13.5);

      c.restore();
    };

    const drawBasketball = (c: CanvasRenderingContext2D, m: CourtMetrics) => {
      const ball = ballRef.current;
      const drag = dragRef.current;

      // 1. Dynamic contact shadow on court floor
      const heightAboveFloor = Math.max(0, m.floorY - (ball.y + ball.radius));
      const shadowScale = Math.max(0.28, 1 - heightAboveFloor / 480);
      c.save();
      c.fillStyle = isDarkRef.current
        ? `rgba(0, 0, 0, ${0.58 * shadowScale})`
        : `rgba(50, 30, 10, ${0.32 * shadowScale})`;
      c.beginPath();
      c.ellipse(
        ball.x,
        m.floorY + 2,
        ball.radius * 1.15 * shadowScale,
        ball.radius * 0.28 * shadowScale,
        0,
        0,
        Math.PI * 2
      );
      c.fill();
      c.restore();

      // 2. Subtle idle invitation pulse before first interaction
      if (!drag.active && !ball.inFlight && Math.abs(ball.vx) < 10) {
        const pulse = (Math.sin(pulseTimeRef.current * 3.1) + 1) * 0.5;
        c.save();
        c.strokeStyle = hoverBallRef.current
          ? 'rgba(249, 115, 22, 0.72)'
          : `rgba(249, 115, 22, ${0.18 + pulse * 0.3})`;
        c.lineWidth = hoverBallRef.current ? 2.5 : 1.5;
        c.beginPath();
        c.arc(
          ball.x,
          ball.y,
          ball.radius + 7 + pulse * 7,
          0,
          Math.PI * 2
        );
        c.stroke();
        c.restore();
      }

      // 3. Flight / hot streak trail
      if (trailRef.current.length > 0) {
        const onFire = streakRef.current >= 2;
        c.save();
        trailRef.current.forEach((pt) => {
          c.fillStyle = onFire
            ? `rgba(251, 146, 60, ${pt.alpha})`
            : `rgba(249, 115, 22, ${pt.alpha * 0.55})`;
          c.beginPath();
          c.arc(pt.x, pt.y, pt.radius, 0, Math.PI * 2);
          c.fill();
        });
        c.restore();
      }

      // 4. Basketball sphere with squash-and-stretch + rotating seams
      c.save();
      c.translate(ball.x, ball.y);
      const sx = 1 + ball.squash;
      const sy = 1 - ball.squash;
      c.scale(sx, sy);

      // Outer subtle glow if hot streak
      if (streakRef.current >= 2) {
        c.shadowColor = 'rgba(249, 115, 22, 0.6)';
        c.shadowBlur = 18;
      }

      // Base leather sphere radial gradient
      const grad = c.createRadialGradient(
        -ball.radius * 0.32,
        -ball.radius * 0.35,
        ball.radius * 0.12,
        0,
        0,
        ball.radius * 1.05
      );
      grad.addColorStop(0, '#fb923c');
      grad.addColorStop(0.42, '#ea580c');
      grad.addColorStop(0.82, '#b43d09');
      grad.addColorStop(1, '#6c1f06');

      c.fillStyle = grad;
      c.beginPath();
      c.arc(0, 0, ball.radius, 0, Math.PI * 2);
      c.fill();
      c.shadowBlur = 0;

      // Clip seams inside sphere
      c.save();
      c.beginPath();
      c.arc(0, 0, ball.radius - 0.5, 0, Math.PI * 2);
      c.clip();

      c.rotate(ball.angle);
      c.strokeStyle = 'rgba(34, 15, 6, 0.78)';
      c.lineWidth = Math.max(1.8, ball.radius * 0.085);

      // Vertical & horizontal main seams
      c.beginPath();
      c.moveTo(-ball.radius, 0);
      c.lineTo(ball.radius, 0);
      c.moveTo(0, -ball.radius);
      c.lineTo(0, ball.radius);
      c.stroke();

      // Left & right curved ribs
      c.beginPath();
      c.arc(-ball.radius * 0.92, 0, ball.radius * 0.84, -Math.PI * 0.42, Math.PI * 0.42);
      c.stroke();

      c.beginPath();
      c.arc(ball.radius * 0.92, 0, ball.radius * 0.84, Math.PI * 0.58, Math.PI * 1.42);
      c.stroke();
      c.restore();

      // Rim lighting & top specular shine
      c.strokeStyle = 'rgba(255, 224, 190, 0.25)';
      c.lineWidth = 1.2;
      c.beginPath();
      c.arc(0, 0, ball.radius - 0.6, 0, Math.PI * 2);
      c.stroke();

      c.fillStyle = 'rgba(255, 240, 220, 0.16)';
      c.beginPath();
      c.ellipse(
        -ball.radius * 0.3,
        -ball.radius * 0.32,
        ball.radius * 0.34,
        ball.radius * 0.2,
        -0.55,
        0,
        Math.PI * 2
      );
      c.fill();

      c.restore();
    };

    const drawEffects = (c: CanvasRenderingContext2D) => {
      // Particles
      particlesRef.current.forEach((p) => {
        const t = 1 - p.life / p.maxLife;
        c.save();
        c.globalAlpha = Math.max(0, t);
        c.fillStyle = p.color;
        c.beginPath();
        c.arc(p.x, p.y, p.size * t, 0, Math.PI * 2);
        c.fill();
        c.restore();
      });

      // Floating callouts
      calloutsRef.current.forEach((co) => {
        const t = 1 - co.life / co.maxLife;
        c.save();
        c.globalAlpha = Math.min(1, t * 1.5);
        c.textAlign = 'center';
        c.font = '700 18px "JetBrains Mono", monospace';
        c.fillStyle = co.color;
        c.shadowColor = 'rgba(0, 0, 0, 0.45)';
        c.shadowBlur = 10;
        c.fillText(co.text, co.x, co.y);
        if (co.subtext) {
          c.font = '600 10px "JetBrains Mono", monospace';
          c.fillStyle = '#fbbf24';
          c.fillText(co.subtext, co.x, co.y + 16);
        }
        c.restore();
      });
    };

    const render = (now: number) => {
      const dt = Math.min(0.035, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      stepPhysics(dt);

      const m = metricsRef.current;
      ctx.save();
      ctx.scale(dpr, dpr);

      drawCourtEnvironment(ctx, m);
      drawHoopBackLayer(ctx, m);
      drawAimTrajectory(ctx, m);
      drawBasketball(ctx, m);
      drawNetAndFrontRim(ctx, m);
      drawEffects(ctx);

      ctx.restore();

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [buildNet, resetBall, spawnScoreBurst]);

  // Pointer helpers
  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0) return;
    const pt = getCanvasPoint(e);
    const ball = ballRef.current;
    const m = metricsRef.current;
    const dist = Math.hypot(pt.x - ball.x, pt.y - ball.y);

    // Grab the basketball (generous hit radius for smooth UX)
    if (dist <= ball.radius * 2.5) {
      e.preventDefault();
      e.currentTarget.setPointerCapture(e.pointerId);
      dragRef.current = {
        active: true,
        pointerId: e.pointerId,
        startX: pt.x,
        startY: pt.y,
        currX: pt.x,
        currY: pt.y,
        moved: false,
      };
      ball.vx = 0;
      ball.vy = 0;
      ball.omega = 0;
      ball.inFlight = false;
      setIsDraggingBall(true);
      setHasInteracted(true);
      return;
    }

    // Click on the court floor area -> bounce-pass the ball to that spot!
    if (pt.y >= m.horizonY - 24 && pt.y <= m.height) {
      setHasInteracted(true);
      const targetX = Math.max(
        ball.radius + 24,
        Math.min(m.boardX - 88, pt.x)
      );
      const dx = targetX - ball.x;
      ball.vx = Math.max(-720, Math.min(720, dx * 2.2));
      ball.vy = -340 - Math.min(180, Math.abs(dx) * 0.35);
      ball.omega = ball.vx / ball.radius;
      ball.inFlight = false;
      ball.scoredThisShot = false;
      audioRef.current?.playBounce(0.5);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const pt = getCanvasPoint(e);
    const ball = ballRef.current;
    const drag = dragRef.current;

    if (drag.active && drag.pointerId === e.pointerId) {
      drag.currX = pt.x;
      drag.currY = pt.y;
      if (Math.hypot(pt.x - drag.startX, pt.y - drag.startY) > 10) {
        drag.moved = true;
      }
      return;
    }

    const dist = Math.hypot(pt.x - ball.x, pt.y - ball.y);
    hoverBallRef.current = dist <= ball.radius * 2.3;
    if (canvasRef.current) {
      const m = metricsRef.current;
      if (hoverBallRef.current) {
        canvasRef.current.style.cursor = 'grab';
      } else if (pt.y >= m.horizonY - 24) {
        canvasRef.current.style.cursor = 'pointer';
      } else {
        canvasRef.current.style.cursor = 'default';
      }
    }
  };

  const releaseBall = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    const ball = ballRef.current;
    const rawDx = ball.x - drag.currX;
    const rawDy = ball.y - drag.currY;
    const rawDist = Math.hypot(rawDx, rawDy);

    drag.active = false;
    drag.pointerId = null;
    setIsDraggingBall(false);

    if (rawDist >= 12) {
      const clampedDist = Math.min(MAX_PULL, rawDist);
      const nx = rawDx / rawDist;
      const ny = rawDy / rawDist;

      ball.vx = nx * clampedDist * LAUNCH_POWER;
      ball.vy = ny * clampedDist * LAUNCH_POWER;
      // Realistic backspin
      ball.omega = -(ball.vx / ball.radius) * 0.55;
      ball.inFlight = true;
      ball.shotStartX = ball.x;
      ball.shotApexY = ball.y;
      ball.touchedRim = false;
      ball.touchedBackboard = false;
      ball.scoredThisShot = false;
    } else {
      // Quick tap on ball -> playful dribble bounce!
      ball.vy = -520;
      ball.vx = (Math.random() - 0.5) * 60;
      ball.omega = ball.vx / ball.radius;
      ball.inFlight = false;
      audioRef.current?.playBounce(0.65);
    }
  };

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full select-none overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={releaseBall}
        onPointerCancel={releaseBall}
        onPointerLeave={() => {
          hoverBallRef.current = false;
        }}
        style={{ touchAction: isDraggingBall ? 'none' : 'pan-y' }}
        className={`block w-full h-full ${isDraggingBall ? 'cursor-grabbing' : ''}`}
        aria-label="Interactive basketball court. Drag the basketball back and release to shoot into the hoop, or click the court floor to move the ball."
      />

      {/* Arena Scoreboard HUD */}
      <div className="pointer-events-auto absolute bottom-[316px] lg:bottom-auto lg:top-24 right-4 sm:right-6 lg:right-8 z-20 flex items-center gap-2 rounded-2xl border border-stroke/90 bg-surface/85 backdrop-blur-md px-3 py-2 shadow-lg">
        <div className="flex items-center gap-3 pr-2 border-r border-stroke/70">
          <div className="flex flex-col">
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
              PTS
            </span>
            <span className="font-mono text-base sm:text-lg font-semibold leading-none tabular-nums text-text-primary">
              {String(score).padStart(2, '0')}
            </span>
          </div>

          <div className="flex flex-col">
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted flex items-center gap-0.5">
              STRK
              {streak >= 2 && (
                <Flame className="w-2.5 h-2.5 text-orange-500 fill-orange-500" />
              )}
            </span>
            <span
              className={`font-mono text-base sm:text-lg font-semibold leading-none tabular-nums ${
                streak >= 2
                  ? 'text-orange-500'
                  : streak === 1
                    ? 'text-emerald-500'
                    : 'text-text-primary'
              }`}
            >
              {streak}
            </span>
          </div>

          <div className="hidden sm:flex flex-col">
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
              BEST
            </span>
            <span className="font-mono text-base sm:text-lg font-semibold leading-none tabular-nums text-accent-ink">
              {String(bestScore).padStart(2, '0')}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => resetBall()}
          title="Reset basketball position"
          aria-label="Reset basketball position"
          className="w-7 h-7 rounded-full border border-stroke bg-bg/80 hover:border-[#89AACC]/70 flex items-center justify-center text-muted hover:text-text-primary transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={() => setMuted((prev) => !prev)}
          title={muted ? 'Unmute court sound' : 'Mute court sound'}
          aria-label={muted ? 'Unmute court sound' : 'Mute court sound'}
          className="w-7 h-7 rounded-full border border-stroke bg-bg/80 hover:border-[#89AACC]/70 flex items-center justify-center text-muted hover:text-text-primary transition-colors cursor-pointer"
        >
          {muted ? (
            <VolumeX className="w-3.5 h-3.5" />
          ) : (
            <Volume2 className="w-3.5 h-3.5 text-accent-ink" />
          )}
        </button>
      </div>

      {/* Subtle Interactive Hint Pill */}
      <div
        className={`pointer-events-none absolute bottom-16 lg:bottom-7 right-4 sm:right-6 lg:right-8 z-20 transition-opacity duration-500 ${
          hasInteracted ? 'opacity-65' : 'opacity-100'
        }`}
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-stroke/80 bg-surface/80 backdrop-blur-md px-3.5 py-1.5 text-[10px] sm:text-[11px] font-mono text-muted shadow-md">
          <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
          <span>Pull ball back to shoot · Click floor to move spot</span>
        </div>
      </div>
    </div>
  );
};

export default BasketballCourtHero;
