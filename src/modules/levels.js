export const LEVEL_COUNT = 2;

export function createLevel(index = 0) {
  if (index === 1) {
    return {
      index: 1,
      name: 'Sector 02 — Turbine Conveyor',
      width: 2560,
      height: 620,
      spawn: { x: 80, y: 380 },
      platforms: [
        { x: 0, y: 460, w: 360, h: 160 },
        { x: 740, y: 380, w: 220, h: 240 },
        { x: 1320, y: 340, w: 180, h: 28 },
        { x: 1920, y: 400, w: 640, h: 220 },
        { x: -40, y: 0, w: 40, h: 620 },
        { x: 2560, y: 0, w: 40, h: 620 },
      ],
      conveyors: [
        { x: 420, y: 430, w: 260, h: 22, speed: 95 },
        { x: 1020, y: 360, w: 240, h: 22, speed: -85 },
        { x: 1560, y: 360, w: 300, h: 22, speed: 120 },
      ],
      hazards: [
        { x: 360, y: 500, w: 380, h: 120 },
        { x: 960, y: 500, w: 960, h: 120 },
        { x: 2080, y: 386, w: 80, h: 14 },
      ],
      cells: [
        { x: 250, y: 416, r: 10, collected: false },
        { x: 550, y: 386, r: 10, collected: false },
        { x: 850, y: 336, r: 10, collected: false },
        { x: 1140, y: 316, r: 10, collected: false },
        { x: 1410, y: 296, r: 10, collected: false },
        { x: 1710, y: 316, r: 10, collected: false },
        { x: 2120, y: 318, r: 10, collected: false },
        { x: 2280, y: 356, r: 10, collected: false },
      ],
      goal: { x: 2410, y: 312, w: 54, h: 88 },
    };
  }

  return {
    index: 0,
    name: 'Sector 01 — Delta Aqueduct',
    width: 960,
    height: 540,
    spawn: { x: 46, y: 360 },
    canals: [
      { y1: 185, y2: 145, y3: 215, width: 32, speed: 44 },
      { y1: 295, y2: 335, y3: 265, width: 42, speed: 58 },
      { y1: 425, y2: 390, y3: 445, width: 36, speed: 36 },
    ],
    platforms: [
      // Start deck (left, below HUD)
      { x: 16, y: 416, w: 150, h: 96 },
      // Upper-left landing
      { x: 200, y: 292, w: 120, h: 24 },
      // Upper-mid node deck
      { x: 400, y: 208, w: 150, h: 24 },
      // Lower-mid landing
      { x: 410, y: 396, w: 140, h: 24 },
      // Merge deck (right-mid)
      { x: 640, y: 312, w: 110, h: 24 },
      // Exit deck (far right)
      { x: 786, y: 416, w: 158, h: 96 },
      // Side walls
      { x: -32, y: 0, w: 32, h: 540 },
      { x: 960, y: 0, w: 32, h: 540 },
    ],
    conveyors: [
      // Branching lower conveyor from start toward mid
      { x: 196, y: 432, w: 184, h: 20, speed: 85 },
      // Merging conveyor from mid toward exit
      { x: 580, y: 432, w: 176, h: 20, speed: 95 },
    ],
    channels: [
      // Branch A: Start node -> Upper node -> Merge node
      {
        points: [
          { x: 166, y: 360 },
          { x: 260, y: 274 },
          { x: 475, y: 190 },
          { x: 695, y: 294 },
        ],
        podCount: 2,
        speed: 0.22,
      },
      // Branch B: Start node -> Lower node -> Merge node -> Exit node
      {
        points: [
          { x: 166, y: 422 },
          { x: 288, y: 422 },
          { x: 480, y: 378 },
          { x: 668, y: 422 },
          { x: 786, y: 372 },
        ],
        podCount: 2,
        speed: 0.24,
      },
    ],
    nodes: [
      { x: 166, y: 392, label: 'SPLIT' },
      { x: 475, y: 190, label: 'A' },
      { x: 480, y: 378, label: 'B' },
      { x: 695, y: 294, label: 'MERGE' },
    ],
    bumpers: [
      // Angled brass reflector walls for indirect pulse shots
      { x1: 310, y1: 112, x2: 404, y2: 146 },
      { x1: 590, y1: 132, x2: 660, y2: 192 },
      { x1: 245, y1: 344, x2: 332, y2: 378 },
      { x1: 608, y1: 376, x2: 690, y2: 342 },
    ],
    hazards: [
      // Water basin across bottom gaps
      { x: 166, y: 500, w: 620, h: 40 },
    ],
    cells: [
      { x: 260, y: 256, r: 9, collected: false },
      { x: 475, y: 168, r: 9, collected: false },
      { x: 480, y: 356, r: 9, collected: false },
      { x: 695, y: 272, r: 9, collected: false },
    ],
    goal: { x: 842, y: 332, w: 52, h: 84 },
  };
}
