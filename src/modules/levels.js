export const LEVELS = [
  {
    index: 0,
    name: 'Sector 01 — Calm Channel',
    width: 960,
    height: 540,
    timeLimit: 120,
    requiredPods: 4,
    spawn: { x: 46, y: 360 },
    canals: [
      { y1: 195, y2: 160, y3: 225, width: 32, speed: 42 },
      { y1: 350, y2: 380, y3: 320, width: 38, speed: 52 },
    ],
    platforms: [
      { x: 16, y: 416, w: 160, h: 96 },
      { x: 240, y: 318, w: 140, h: 24 },
      { x: 440, y: 248, w: 140, h: 24 },
      { x: 640, y: 332, w: 120, h: 24 },
      { x: 786, y: 416, w: 158, h: 96 },
      { x: -32, y: 0, w: 32, h: 540 },
      { x: 960, y: 0, w: 32, h: 540 },
    ],
    conveyors: [
      { x: 204, y: 432, w: 260, h: 20, speed: 80 },
      { x: 496, y: 432, w: 260, h: 20, speed: 85 },
    ],
    channels: [
      { points: [{ x: 176, y: 360 }, { x: 510, y: 230 }, { x: 700, y: 314 }, { x: 786, y: 372 }], podCount: 2, speed: 0.20 },
      { points: [{ x: 176, y: 422 }, { x: 510, y: 422 }, { x: 700, y: 314 }, { x: 786, y: 404 }], podCount: 1, speed: 0.22 },
    ],
    nodes: [
      { x: 700, y: 314, label: 'MERGE' },
    ],
    bumpers: [
      { x1: 350, y1: 118, x2: 468, y2: 152 },
    ],
    hints: [
      { x: 96, y: 326, text: 'A / D: Move' },
      { x: 310, y: 288, text: 'W / Space: Jump' },
      { x: 409, y: 102, text: 'Aim & Click/F: Bounce off bumper' },
      { x: 550, y: 196, text: 'Hit coil node to change speed' },
    ],
    floodgates: [
      { x: 774, y: 332, w: 10, h: 84, requiredPods: 4 },
    ],
    hazards: [{ x: 176, y: 500, w: 610, h: 40 }],
    cells: [
      { x: 310, y: 296, r: 9, collected: false },
      { x: 510, y: 210, r: 9, collected: false },
      { x: 700, y: 290, r: 9, collected: false },
    ],
    goal: { x: 842, y: 332, w: 52, h: 84 },
  },
  {
    index: 1,
    name: 'Sector 02 — Twin Confluence',
    width: 960,
    height: 540,
    timeLimit: 115,
    requiredPods: 5,
    spawn: { x: 46, y: 360 },
    canals: [
      { y1: 168, y2: 204, y3: 148, width: 32, speed: 52 },
      { y1: 300, y2: 270, y3: 332, width: 36, speed: 60 },
      { y1: 420, y2: 390, y3: 445, width: 34, speed: 46 },
    ],
    platforms: [
      { x: 16, y: 416, w: 140, h: 96 },
      { x: 190, y: 316, w: 130, h: 24 },
      { x: 380, y: 226, w: 140, h: 24 },
      { x: 400, y: 392, w: 130, h: 24 },
      { x: 580, y: 316, w: 130, h: 24 },
      { x: 786, y: 416, w: 158, h: 96 },
      { x: -32, y: 0, w: 32, h: 540 },
      { x: 960, y: 0, w: 32, h: 540 },
    ],
    conveyors: [
      { x: 176, y: 432, w: 184, h: 20, speed: 88 },
      { x: 390, y: 432, w: 180, h: 20, speed: 92 },
      { x: 600, y: 432, w: 164, h: 20, speed: 96 },
    ],
    channels: [
      { points: [{ x: 156, y: 360 }, { x: 310, y: 298 }, { x: 450, y: 208 }, { x: 645, y: 298 }, { x: 786, y: 360 }], podCount: 2, speed: 0.23 },
      { points: [{ x: 156, y: 402 }, { x: 310, y: 298 }, { x: 645, y: 298 }, { x: 786, y: 392 }], podCount: 1, speed: 0.20 },
      { points: [{ x: 156, y: 430 }, { x: 465, y: 374 }, { x: 645, y: 298 }, { x: 786, y: 416 }], podCount: 1, speed: 0.24 },
    ],
    nodes: [
      { x: 310, y: 298, label: 'MERGE 1' },
      { x: 645, y: 298, label: 'MERGE 2' },
    ],
    bumpers: [
      { x1: 260, y1: 120, x2: 350, y2: 152 },
      { x1: 520, y1: 132, x2: 610, y2: 178 },
      { x1: 340, y1: 344, x2: 420, y2: 374 },
    ],
    floodgates: [
      { x: 540, y: 226, w: 14, h: 166, cycle: 7.0, openTime: 3.5, warnTime: 1.5, phaseOffset: 0 },
      { x: 774, y: 332, w: 10, h: 84, requiredPods: 5 },
    ],
    hazards: [{ x: 156, y: 500, w: 630, h: 40 }],
    cells: [
      { x: 255, y: 280, r: 9, collected: false },
      { x: 450, y: 190, r: 9, collected: false },
      { x: 645, y: 276, r: 9, collected: false },
    ],
    goal: { x: 842, y: 332, w: 52, h: 84 },
  },
  {
    index: 2,
    name: 'Sector 03 — Bumper Gallery',
    width: 960,
    height: 540,
    timeLimit: 130,
    requiredPods: 4,
    spawn: { x: 46, y: 360 },
    canals: [
      { y1: 185, y2: 145, y3: 225, width: 34, speed: 44 },
      { y1: 360, y2: 395, y3: 325, width: 40, speed: 38 },
    ],
    platforms: [
      { x: 16, y: 416, w: 140, h: 96 },
      // Baffle wall shielding left-upper node from direct fire
      { x: 420, y: 160, w: 18, h: 118 },
      { x: 410, y: 278, w: 140, h: 24 },
      // Baffle wall shielding right node from direct fire
      { x: 615, y: 250, w: 18, h: 100 },
      { x: 600, y: 350, w: 120, h: 24 },
      { x: 786, y: 416, w: 158, h: 96 },
      { x: -32, y: 0, w: 32, h: 540 },
      { x: 960, y: 0, w: 32, h: 540 },
    ],
    movingPlatforms: [
      { x: 200, y: 360, w: 86, h: 20, rangeX: 70, speed: 1.1, phase: 0 },
      { x: 470, y: 404, w: 86, h: 20, rangeX: 64, speed: 1.0, phase: 1.6 },
    ],
    conveyors: [
      { x: 196, y: 432, w: 220, h: 20, speed: 70 },
      { x: 520, y: 432, w: 220, h: 20, speed: 72 },
    ],
    channels: [
      { points: [{ x: 156, y: 360 }, { x: 480, y: 258 }, { x: 660, y: 332 }, { x: 786, y: 366 }], podCount: 1, speed: 0.17 },
      { points: [{ x: 156, y: 422 }, { x: 480, y: 422 }, { x: 660, y: 332 }, { x: 786, y: 404 }], podCount: 1, speed: 0.16 },
    ],
    nodes: [
      { x: 480, y: 258, label: 'NODE 1' },
      { x: 660, y: 332, label: 'NODE 2' },
    ],
    bumpers: [
      { x1: 270, y1: 108, x2: 380, y2: 140 },
      { x1: 520, y1: 112, x2: 618, y2: 150 },
      { x1: 685, y1: 162, x2: 750, y2: 226 },
      { x1: 295, y1: 310, x2: 375, y2: 342 },
    ],
    floodgates: [
      { x: 774, y: 332, w: 10, h: 84, requiredPods: 4 },
    ],
    hazards: [{ x: 156, y: 500, w: 630, h: 40 }],
    cells: [
      { x: 260, y: 320, r: 9, collected: false },
      { x: 480, y: 236, r: 9, collected: false },
      { x: 660, y: 308, r: 9, collected: false },
    ],
    goal: { x: 842, y: 332, w: 52, h: 84 },
  },
  {
    index: 3,
    name: 'Sector 04 — Silt Surge',
    width: 960,
    height: 540,
    timeLimit: 110,
    requiredPods: 6,
    spawn: { x: 46, y: 360 },
    canals: [
      { y1: 175, y2: 135, y3: 210, width: 32, speed: 68 },
      { y1: 315, y2: 355, y3: 285, width: 42, speed: 56 },
      { y1: 425, y2: 395, y3: 448, width: 36, speed: 62 },
    ],
    platforms: [
      { x: 16, y: 416, w: 140, h: 96 },
      { x: 196, y: 280, w: 120, h: 24 },
      { x: 376, y: 200, w: 164, h: 24 },
      { x: 400, y: 380, w: 150, h: 24 },
      { x: 616, y: 290, w: 126, h: 24 },
      { x: 786, y: 416, w: 158, h: 96 },
      { x: -32, y: 0, w: 32, h: 540 },
      { x: 960, y: 0, w: 32, h: 540 },
    ],
    siltPatches: [
      { x: 204, y: 274, w: 96, h: 8 },
      { x: 412, y: 194, w: 96, h: 8 },
      { x: 422, y: 374, w: 98, h: 8 },
      { x: 626, y: 284, w: 96, h: 8 },
    ],
    conveyors: [
      { x: 172, y: 432, w: 140, h: 20, speed: 95 },
      { x: 328, y: 432, w: 140, h: 20, speed: -85 },
      { x: 484, y: 432, w: 140, h: 20, speed: 100 },
      { x: 640, y: 432, w: 132, h: 20, speed: 105 },
    ],
    channels: [
      { points: [{ x: 156, y: 360 }, { x: 256, y: 262 }, { x: 458, y: 182 }, { x: 678, y: 272 }], podCount: 1, speed: 0.24 },
      { points: [{ x: 156, y: 392 }, { x: 475, y: 362 }, { x: 678, y: 272 }, { x: 786, y: 366 }], podCount: 1, speed: 0.22 },
      { points: [{ x: 156, y: 414 }, { x: 398, y: 422 }, { x: 678, y: 272 }, { x: 786, y: 396 }], podCount: 1, speed: 0.21 },
      { points: [{ x: 156, y: 432 }, { x: 678, y: 422 }, { x: 786, y: 416 }], podCount: 1, speed: 0.25 },
    ],
    nodes: [
      { x: 156, y: 390, label: 'SPLIT' },
      { x: 458, y: 182, label: 'N1' },
      { x: 475, y: 362, label: 'N2' },
      { x: 678, y: 272, label: 'MERGE' },
    ],
    bumpers: [
      { x1: 295, y1: 110, x2: 385, y2: 142 },
      { x1: 580, y1: 125, x2: 650, y2: 178 },
      { x1: 265, y1: 344, x2: 350, y2: 376 },
      { x1: 590, y1: 354, x2: 676, y2: 326 },
    ],
    floodgates: [
      { x: 340, y: 200, w: 12, h: 124, cycle: 4.8, openTime: 2.4, warnTime: 1.5, phaseOffset: 0 },
      { x: 564, y: 224, w: 12, h: 156, cycle: 4.8, openTime: 2.4, warnTime: 1.5, phaseOffset: 2.2 },
      { x: 774, y: 332, w: 10, h: 84, requiredPods: 6 },
    ],
    hazards: [{ x: 156, y: 500, w: 630, h: 40 }],
    cells: [
      { x: 256, y: 242, r: 9, collected: false },
      { x: 458, y: 162, r: 9, collected: false },
      { x: 475, y: 342, r: 9, collected: false },
      { x: 678, y: 252, r: 9, collected: false },
    ],
    goal: { x: 842, y: 332, w: 52, h: 84 },
  },
  {
    index: 4,
    name: 'Sector 05 — Grand Delta',
    width: 960,
    height: 540,
    timeLimit: 150,
    requiredPods: 6,
    spawn: { x: 46, y: 360 },
    canals: [
      { y1: 180, y2: 140, y3: 220, width: 34, speed: 68 },
      { y1: 300, y2: 345, y3: 265, width: 44, speed: 58 },
      { y1: 420, y2: 385, y3: 445, width: 38, speed: 48 },
    ],
    platforms: [
      // Safe start planning platform
      { x: 16, y: 416, w: 148, h: 96 },
      // Safe upper-left planning ledge
      { x: 196, y: 288, w: 120, h: 24 },
      // Safe central-top planning deck
      { x: 388, y: 204, w: 156, h: 24 },
      // Lower-mid safe deck
      { x: 400, y: 392, w: 150, h: 24 },
      // Merge-right deck
      { x: 632, y: 300, w: 118, h: 24 },
      // Exit deck
      { x: 786, y: 416, w: 158, h: 96 },
      { x: -32, y: 0, w: 32, h: 540 },
      { x: 960, y: 0, w: 32, h: 540 },
    ],
    movingPlatforms: [
      { x: 240, y: 372, w: 80, h: 18, rangeX: 52, speed: 1.0, phase: 0 },
    ],
    siltPatches: [
      { x: 416, y: 198, w: 84, h: 8 },
      { x: 424, y: 386, w: 88, h: 8 },
    ],
    conveyors: [
      { x: 174, y: 432, w: 138, h: 20, speed: 98 },
      { x: 330, y: 432, w: 138, h: 20, speed: 92 },
      { x: 486, y: 432, w: 138, h: 20, speed: 102 },
      { x: 642, y: 432, w: 130, h: 20, speed: 108 },
    ],
    channels: [
      { points: [{ x: 164, y: 360 }, { x: 256, y: 270 }, { x: 466, y: 186 }, { x: 690, y: 282 }], podCount: 1, speed: 0.23 },
      { points: [{ x: 164, y: 392 }, { x: 475, y: 374 }, { x: 690, y: 282 }, { x: 786, y: 366 }], podCount: 1, speed: 0.22 },
      { points: [{ x: 164, y: 414 }, { x: 398, y: 422 }, { x: 690, y: 282 }, { x: 786, y: 394 }], podCount: 1, speed: 0.21 },
      { points: [{ x: 164, y: 432 }, { x: 475, y: 374 }, { x: 690, y: 422 }, { x: 786, y: 414 }], podCount: 1, speed: 0.24 },
    ],
    nodes: [
      { x: 256, y: 270, label: 'MERGE 1' },
      { x: 475, y: 374, label: 'MERGE 2' },
      { x: 690, y: 282, label: 'MERGE 3' },
    ],
    bumpers: [
      { x1: 300, y1: 110, x2: 396, y2: 144 },
      { x1: 585, y1: 126, x2: 658, y2: 184 },
      { x1: 245, y1: 344, x2: 332, y2: 378 },
      { x1: 608, y1: 376, x2: 690, y2: 342 },
    ],
    floodgates: [
      { x: 560, y: 204, w: 12, h: 148, cycle: 5.8, openTime: 3.0, warnTime: 1.5, phaseOffset: 0 },
      { x: 774, y: 332, w: 10, h: 84, requiredPods: 6 },
    ],
    hazards: [{ x: 164, y: 500, w: 622, h: 40 }],
    cells: [
      { x: 256, y: 250, r: 9, collected: false },
      { x: 466, y: 164, r: 9, collected: false },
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
