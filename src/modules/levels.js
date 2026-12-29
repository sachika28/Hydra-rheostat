export const LEVELS = [
  {
    index: 0,
    name: 'Sector 01 — Delta Aqueduct',
    width: 960,
    height: 540,
    timeLimit: 120,
    requiredPods: 4,
    spawn: { x: 46, y: 360 },
    canals: [
      { y1: 185, y2: 145, y3: 215, width: 32, speed: 44 },
      { y1: 295, y2: 335, y3: 265, width: 42, speed: 58 },
      { y1: 425, y2: 390, y3: 445, width: 36, speed: 36 },
    ],
    platforms: [
      { x: 16, y: 416, w: 150, h: 96 },
      { x: 200, y: 292, w: 120, h: 24 },
      { x: 400, y: 208, w: 150, h: 24 },
      { x: 410, y: 396, w: 140, h: 24 },
      { x: 640, y: 312, w: 110, h: 24 },
      { x: 786, y: 416, w: 158, h: 96 },
      { x: -32, y: 0, w: 32, h: 540 },
      { x: 960, y: 0, w: 32, h: 540 },
    ],
    conveyors: [
      { x: 196, y: 432, w: 184, h: 20, speed: 85 },
      { x: 580, y: 432, w: 176, h: 20, speed: 95 },
    ],
    channels: [
      { points: [{ x: 166, y: 360 }, { x: 260, y: 274 }, { x: 475, y: 190 }, { x: 695, y: 294 }], podCount: 2, speed: 0.22 },
      { points: [{ x: 166, y: 422 }, { x: 288, y: 422 }, { x: 480, y: 378 }, { x: 668, y: 422 }, { x: 786, y: 372 }], podCount: 2, speed: 0.24 },
    ],
    nodes: [
      { x: 166, y: 392, label: 'SPLIT' },
      { x: 475, y: 190, label: 'A' },
      { x: 480, y: 378, label: 'B' },
      { x: 695, y: 294, label: 'MERGE' },
    ],
    bumpers: [
      { x1: 310, y1: 112, x2: 404, y2: 146 },
      { x1: 590, y1: 132, x2: 660, y2: 192 },
      { x1: 245, y1: 344, x2: 332, y2: 378 },
      { x1: 608, y1: 376, x2: 690, y2: 342 },
    ],
    floodgates: [
      { x: 774, y: 332, w: 10, h: 84, requiredPods: 4 },
    ],
    hazards: [{ x: 166, y: 500, w: 620, h: 40 }],
    cells: [
      { x: 260, y: 256, r: 9, collected: false },
      { x: 475, y: 168, r: 9, collected: false },
      { x: 480, y: 356, r: 9, collected: false },
      { x: 695, y: 272, r: 9, collected: false },
    ],
    goal: { x: 842, y: 332, w: 52, h: 84 },
  },
  {
    index: 1,
    name: 'Sector 02 — Sluice Fork',
    width: 960,
    height: 540,
    timeLimit: 115,
    requiredPods: 5,
    spawn: { x: 46, y: 360 },
    canals: [
      { y1: 170, y2: 210, y3: 150, width: 34, speed: 52 },
      { y1: 340, y2: 300, y3: 370, width: 38, speed: 64 },
    ],
    platforms: [
      { x: 16, y: 416, w: 140, h: 96 },
      { x: 190, y: 330, w: 130, h: 24 },
      { x: 380, y: 248, w: 140, h: 24 },
      { x: 570, y: 330, w: 140, h: 24 },
      { x: 786, y: 416, w: 158, h: 96 },
      { x: -32, y: 0, w: 32, h: 540 },
      { x: 960, y: 0, w: 32, h: 540 },
    ],
    conveyors: [
      { x: 200, y: 432, w: 190, h: 20, speed: 95 },
      { x: 500, y: 432, w: 200, h: 20, speed: -85 },
    ],
    channels: [
      { points: [{ x: 156, y: 360 }, { x: 380, y: 230 }, { x: 640, y: 312 }, { x: 786, y: 360 }], podCount: 2, speed: 0.25 },
      { points: [{ x: 156, y: 422 }, { x: 450, y: 422 }, { x: 640, y: 312 }, { x: 786, y: 410 }], podCount: 2, speed: 0.21 },
    ],
    nodes: [
      { x: 156, y: 390, label: 'SPLIT' },
      { x: 640, y: 312, label: 'MERGE' },
    ],
    bumpers: [
      { x1: 280, y1: 120, x2: 370, y2: 155 },
      { x1: 520, y1: 150, x2: 610, y2: 195 },
      { x1: 360, y1: 350, x2: 440, y2: 385 },
    ],
    floodgates: [
      { x: 774, y: 332, w: 10, h: 84, requiredPods: 5 },
    ],
    hazards: [{ x: 156, y: 500, w: 630, h: 40 }],
    cells: [
      { x: 255, y: 292, r: 9, collected: false },
      { x: 450, y: 210, r: 9, collected: false },
      { x: 640, y: 290, r: 9, collected: false },
    ],
    goal: { x: 842, y: 332, w: 52, h: 84 },
  },
  {
    index: 2,
    name: 'Sector 03 — Brass Turbine',
    width: 960,
    height: 540,
    timeLimit: 110,
    requiredPods: 5,
    spawn: { x: 46, y: 360 },
    canals: [
      { y1: 190, y2: 145, y3: 225, width: 34, speed: 60 },
      { y1: 360, y2: 395, y3: 325, width: 40, speed: 50 },
    ],
    platforms: [
      { x: 16, y: 416, w: 140, h: 96 },
      { x: 220, y: 300, w: 120, h: 24 },
      { x: 410, y: 195, w: 140, h: 24 },
      { x: 600, y: 295, w: 120, h: 24 },
      { x: 786, y: 416, w: 158, h: 96 },
      { x: -32, y: 0, w: 32, h: 540 },
      { x: 960, y: 0, w: 32, h: 540 },
    ],
    conveyors: [
      { x: 200, y: 432, w: 180, h: 20, speed: 105 },
      { x: 450, y: 432, w: 260, h: 20, speed: 95 },
    ],
    channels: [
      { points: [{ x: 156, y: 360 }, { x: 280, y: 282 }, { x: 480, y: 178 }, { x: 660, y: 278 }, { x: 786, y: 360 }], podCount: 2, speed: 0.26 },
      { points: [{ x: 156, y: 422 }, { x: 480, y: 422 }, { x: 660, y: 278 }, { x: 786, y: 400 }], podCount: 2, speed: 0.23 },
    ],
    nodes: [
      { x: 156, y: 390, label: 'SPLIT' },
      { x: 480, y: 178, label: 'A' },
      { x: 660, y: 278, label: 'MERGE' },
    ],
    bumpers: [
      { x1: 300, y1: 110, x2: 390, y2: 145 },
      { x1: 570, y1: 120, x2: 650, y2: 170 },
      { x1: 360, y1: 350, x2: 450, y2: 378 },
    ],
    floodgates: [
      { x: 774, y: 332, w: 10, h: 84, requiredPods: 5 },
    ],
    hazards: [{ x: 156, y: 500, w: 630, h: 40 }],
    cells: [
      { x: 280, y: 262, r: 9, collected: false },
      { x: 480, y: 158, r: 9, collected: false },
      { x: 660, y: 256, r: 9, collected: false },
    ],
    goal: { x: 842, y: 332, w: 52, h: 84 },
  },
  {
    index: 3,
    name: 'Sector 04 — Pressure Weir',
    width: 960,
    height: 540,
    timeLimit: 105,
    requiredPods: 6,
    spawn: { x: 46, y: 360 },
    canals: [
      { y1: 175, y2: 135, y3: 210, width: 32, speed: 68 },
      { y1: 315, y2: 355, y3: 285, width: 42, speed: 56 },
    ],
    platforms: [
      { x: 16, y: 416, w: 140, h: 96 },
      { x: 196, y: 280, w: 110, h: 24 },
      { x: 380, y: 200, w: 160, h: 24 },
      { x: 410, y: 380, w: 140, h: 24 },
      { x: 620, y: 290, w: 120, h: 24 },
      { x: 786, y: 416, w: 158, h: 96 },
      { x: -32, y: 0, w: 32, h: 540 },
      { x: 960, y: 0, w: 32, h: 540 },
    ],
    conveyors: [
      { x: 190, y: 432, w: 185, h: 20, speed: 110 },
      { x: 580, y: 432, w: 176, h: 20, speed: -95 },
    ],
    channels: [
      { points: [{ x: 156, y: 360 }, { x: 250, y: 262 }, { x: 460, y: 182 }, { x: 680, y: 272 }], podCount: 2, speed: 0.27 },
      { points: [{ x: 156, y: 422 }, { x: 480, y: 362 }, { x: 680, y: 272 }, { x: 786, y: 372 }], podCount: 2, speed: 0.24 },
    ],
    nodes: [
      { x: 156, y: 390, label: 'SPLIT' },
      { x: 460, y: 182, label: 'A' },
      { x: 480, y: 362, label: 'B' },
      { x: 680, y: 272, label: 'MERGE' },
    ],
    bumpers: [
      { x1: 295, y1: 110, x2: 385, y2: 142 },
      { x1: 580, y1: 125, x2: 650, y2: 178 },
      { x1: 265, y1: 344, x2: 350, y2: 376 },
    ],
    floodgates: [
      { x: 774, y: 332, w: 10, h: 84, requiredPods: 6 },
    ],
    hazards: [{ x: 156, y: 500, w: 630, h: 40 }],
    cells: [
      { x: 250, y: 242, r: 9, collected: false },
      { x: 460, y: 162, r: 9, collected: false },
      { x: 480, y: 342, r: 9, collected: false },
      { x: 680, y: 252, r: 9, collected: false },
    ],
    goal: { x: 842, y: 332, w: 52, h: 84 },
  },
  {
    index: 4,
    name: 'Sector 05 — Hydra Core',
    width: 960,
    height: 540,
    timeLimit: 100,
    requiredPods: 6,
    spawn: { x: 46, y: 360 },
    canals: [
      { y1: 180, y2: 140, y3: 220, width: 34, speed: 74 },
      { y1: 300, y2: 345, y3: 265, width: 44, speed: 62 },
      { y1: 420, y2: 385, y3: 445, width: 38, speed: 48 },
    ],
    platforms: [
      { x: 16, y: 416, w: 140, h: 96 },
      { x: 196, y: 292, w: 112, h: 24 },
      { x: 384, y: 204, w: 156, h: 24 },
      { x: 400, y: 392, w: 150, h: 24 },
      { x: 632, y: 300, w: 116, h: 24 },
      { x: 786, y: 416, w: 158, h: 96 },
      { x: -32, y: 0, w: 32, h: 540 },
      { x: 960, y: 0, w: 32, h: 540 },
    ],
    conveyors: [
      { x: 190, y: 432, w: 184, h: 20, speed: 120 },
      { x: 580, y: 432, w: 176, h: 20, speed: 115 },
    ],
    channels: [
      { points: [{ x: 156, y: 360 }, { x: 252, y: 274 }, { x: 462, y: 186 }, { x: 690, y: 282 }], podCount: 2, speed: 0.28 },
      { points: [{ x: 156, y: 422 }, { x: 288, y: 422 }, { x: 475, y: 374 }, { x: 690, y: 282 }, { x: 786, y: 372 }], podCount: 2, speed: 0.26 },
    ],
    nodes: [
      { x: 156, y: 390, label: 'SPLIT' },
      { x: 462, y: 186, label: 'A' },
      { x: 475, y: 374, label: 'B' },
      { x: 690, y: 282, label: 'MERGE' },
    ],
    bumpers: [
      { x1: 300, y1: 110, x2: 396, y2: 144 },
      { x1: 585, y1: 126, x2: 658, y2: 184 },
      { x1: 245, y1: 344, x2: 332, y2: 378 },
      { x1: 608, y1: 376, x2: 690, y2: 342 },
    ],
    floodgates: [
      { x: 774, y: 332, w: 10, h: 84, requiredPods: 6 },
    ],
    hazards: [{ x: 156, y: 500, w: 630, h: 40 }],
    cells: [
      { x: 252, y: 254, r: 9, collected: false },
      { x: 462, y: 164, r: 9, collected: false },
      { x: 475, y: 352, r: 9, collected: false },
      { x: 690, y: 260, r: 9, collected: false },
    ],
    goal: { x: 842, y: 332, w: 52, h: 84 },
  },
];

export const LEVEL_COUNT = LEVELS.length;

export function createLevel(index = 0) {
  const safeIdx = ((index % LEVELS.length) + LEVELS.length) % LEVELS.length;
  return JSON.parse(JSON.stringify(LEVELS[safeIdx]));
}

export function validateLevels() {
  return LEVELS.map((lvl) => {
    const hasBumpers = Array.isArray(lvl.bumpers) && lvl.bumpers.length > 0;
    const hasNodes = Array.isArray(lvl.channels) && lvl.channels.length > 0;
    const hasGoal = Boolean(lvl.goal && lvl.goal.w > 0 && lvl.goal.h > 0);
    const hasSpawn = Boolean(lvl.spawn);
    const hasTime = typeof lvl.timeLimit === 'number' && lvl.timeLimit > 0;
    return {
      index: lvl.index,
      name: lvl.name,
      reboundReachable: hasBumpers && hasNodes,
      completable: hasGoal && hasSpawn && hasTime && lvl.platforms.length > 0,
    };
  });
}
