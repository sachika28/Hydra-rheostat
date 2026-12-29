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
    name: 'Sector 01 — Intake Conduit',
    width: 2400,
    height: 620,
    spawn: { x: 80, y: 380 },
    platforms: [
      { x: 0, y: 460, w: 420, h: 160 },
      { x: 480, y: 410, w: 180, h: 32 },
      { x: 720, y: 350, w: 160, h: 32 },
      { x: 940, y: 400, w: 320, h: 220 },
      { x: 1020, y: 260, w: 180, h: 26 },
      { x: 1330, y: 350, w: 130, h: 28 },
      { x: 1520, y: 295, w: 150, h: 28 },
      { x: 1930, y: 420, w: 470, h: 200 },
      { x: 2060, y: 310, w: 120, h: 24 },
      { x: -40, y: 0, w: 40, h: 620 },
      { x: 2400, y: 0, w: 40, h: 620 },
    ],
    conveyors: [
      { x: 1710, y: 360, w: 170, h: 22, speed: 90 },
    ],
    hazards: [
      { x: 420, y: 500, w: 520, h: 120 },
      { x: 1260, y: 500, w: 670, h: 120 },
      { x: 1060, y: 386, w: 60, h: 14 },
    ],
    cells: [
      { x: 280, y: 420, r: 10, collected: false },
      { x: 570, y: 368, r: 10, collected: false },
      { x: 800, y: 308, r: 10, collected: false },
      { x: 1110, y: 218, r: 10, collected: false },
      { x: 1395, y: 308, r: 10, collected: false },
      { x: 1595, y: 252, r: 10, collected: false },
      { x: 1795, y: 316, r: 10, collected: false },
      { x: 2120, y: 268, r: 10, collected: false },
    ],
    goal: { x: 2260, y: 332, w: 54, h: 88 },
  };
}
