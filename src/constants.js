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
