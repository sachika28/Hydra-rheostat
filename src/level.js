export function createLevel() {
  return {
    name: 'Sector 01 — Intake Conduit',
    width: 2400,
    height: 620,
    spawn: { x: 80, y: 380 },
    platforms: [
      // Starting deck
      { x: 0, y: 460, w: 420, h: 160 },
      // First stepping ledges
      { x: 480, y: 410, w: 180, h: 32 },
      { x: 720, y: 350, w: 160, h: 32 },
      // Mid conduit bridge
      { x: 940, y: 400, w: 320, h: 220 },
      // Upper bonus catwalk
      { x: 1020, y: 260, w: 180, h: 26 },
      // Hazard trench platforms
      { x: 1330, y: 350, w: 130, h: 28 },
      { x: 1520, y: 295, w: 150, h: 28 },
      { x: 1730, y: 360, w: 140, h: 28 },
      // Final turbine deck
      { x: 1930, y: 420, w: 470, h: 200 },
      // Upper ledge near exit
      { x: 2060, y: 310, w: 120, h: 24 },
      // Left boundary wall
      { x: -40, y: 0, w: 40, h: 620 },
      // Right boundary wall
      { x: 2400, y: 0, w: 40, h: 620 },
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
      { x: 1800, y: 318, r: 10, collected: false },
      { x: 2120, y: 268, r: 10, collected: false },
    ],
    goal: { x: 2260, y: 332, w: 54, h: 88 },
  };
}
