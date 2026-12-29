export const VIRTUAL_WIDTH = 960;
export const VIRTUAL_HEIGHT = 540;

export const PHYSICS = {
  gravity: 1680,
  maxFallSpeed: 880,
  moveSpeed: 310,
  groundAccel: 2400,
  groundDecel: 2200,
  airAccel: 1700,
  airDecel: 600,
  jumpVelocity: -620,
  jumpCutMultiplier: 0.48,
  coyoteTime: 0.11,
  jumpBufferTime: 0.12,
};

export const PALETTE = {
  skyTop: '#06101a',
  skyBottom: '#0e293d',
  gridLine: 'rgba(56, 189, 248, 0.06)',
  platformFill: '#1a364a',
  platformTop: '#38bdf8',
  platformEdge: '#0f2331',
  brass: '#d4a14f',
  brassDark: '#7a5722',
  hazard: '#ff5252',
  hazardGlow: 'rgba(255, 82, 82, 0.35)',
  cell: '#22d3ee',
  cellCore: '#e0faff',
  goal: '#34d399',
  playerBody: '#f4c065',
  playerVisor: '#22d3ee',
  playerDark: '#3b2c12',
  text: '#e6f7ff',
  muted: '#8db4c9',
};

export const DIFFICULTY_PROFILES = {
  easy: { podSpeedMult: 0.78, warnTime: 2.2, floodgateSpeedMult: 0.8, timeLimitMult: 1.25 },
  normal: { podSpeedMult: 1.0, warnTime: 1.5, floodgateSpeedMult: 1.0, timeLimitMult: 1.0 },
  hard: { podSpeedMult: 1.28, warnTime: 1.1, floodgateSpeedMult: 1.25, timeLimitMult: 0.82 },
};

export const THEMES = [
  { name: 'DELTA', skyTop: '#06101a', skyBottom: '#0e293d', grid: 'rgba(56, 189, 248, 0.06)', canal: 'rgba(14, 116, 144, 0.28)' },
  { name: 'SUNSET', skyTop: '#1f1024', skyBottom: '#4a2029', grid: 'rgba(251, 191, 36, 0.07)', canal: 'rgba(217, 119, 6, 0.26)' },
  { name: 'STORM', skyTop: '#0b131c', skyBottom: '#1c2b3a', grid: 'rgba(148, 163, 184, 0.07)', canal: 'rgba(51, 65, 85, 0.36)' },
  { name: 'NIGHT', skyTop: '#03060c', skyBottom: '#081526', grid: 'rgba(34, 211, 238, 0.06)', canal: 'rgba(8, 145, 178, 0.24)' },
];
