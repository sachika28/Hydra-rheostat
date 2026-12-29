# Hydra Rheostat — G0553

A 2D hydro-electric puzzle platformer built with **HTML5 Canvas** and **vanilla JavaScript ES modules** — no frameworks, build step, or external assets. Works directly on GitHub Pages.

## Controls

| Action | Keys / Input |
| --- | --- |
| Move | `A` / `D` or `Left` / `Right` Arrow |
| Jump | `W`, `Up` Arrow, or `Space` |
| Aim Pulse | Mouse cursor or `Q` / `E` |
| Fire Pulse | Left-click or `F` (or `Shift`) |
| Pause / Resume | `P` or `Esc` |
| Mute Audio | `M` |
| Instant Restart | `R` |

On phones and tablets, on-screen touch buttons (`◀`, `▶`, `F`, `▲`) appear automatically.

## Core Mechanics

- **Indirect Rebound Pulses**: Pulses only toggle a conveyor coil node after rebounding off at least one angled brass bumper wall. Direct hits fade out harmlessly.
- **Rheostat Coil Nodes**: Each conveyor route has a coil node with 3 resistance settings (`1` = LOW/FAST, `2` = MED, `3` = SLOW) displayed via coil bands, a number, and moving arrows.
- **Collision Warnings**: Forward lookahead predicts upcoming cargo pod collisions at confluences and flashes a warning with a countdown before impact.
- **Silted Floodgates & Silt Patches**: Cycling floodgates flash and rumble before moving, and silt deposits slow the engineer down.
- **Difficulty & Themes**: Easy, Normal, and Hard adjust only pod speed, warning time, floodgate speed, and time limit. Four high-contrast themes are available in Settings: **DELTA**, **SUNSET**, **STORM**, and **NIGHT**.

## Levels

1. **Sector 01 — Calm Channel**: Guided intro stage with two conveyors, one confluence, one coil node, one angled bumper, and in-world hints.
2. **Sector 02 — Twin Confluence**: Three conveyors, two confluences, two nodes, and a cycling silted floodgate lock.
3. **Sector 03 — Bumper Gallery**: Nodes shielded behind baffle walls requiring 1–2 bumper rebounds, plus short moving platforms over water.
4. **Sector 04 — Silt Surge**: Slowing silt patches, rapid cycling floodgates, four conveyors, and multiple safe solutions.
5. **Sector 05 — Grand Delta**: Multi-node finale combining four conveyors, three confluences, bumpers, silt, moving platforms, and floodgates.

## Running Locally

Start a local static server from the project root and open the URL in your browser:


```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.
