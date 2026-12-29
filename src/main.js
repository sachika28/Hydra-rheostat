import { Engine } from './modules/engine.js';

const container = document.getElementById('game');
const canvas = document.createElement('canvas');
canvas.setAttribute('aria-label', 'Hydra Rheostat G0553');
container.appendChild(canvas);

// Touch controls for phones and tablets (shown only on coarse-pointer touch screens)
const touchBar = document.createElement('div');
touchBar.className = 'touch-controls';
touchBar.innerHTML = `
  <div class="touch-group">
    <button type="button" class="touch-btn" data-key="ArrowLeft" aria-label="Move Left">◀</button>
    <button type="button" class="touch-btn" data-key="ArrowRight" aria-label="Move Right">▶</button>
  </div>
  <div class="touch-group">
    <button type="button" class="touch-btn" data-key="KeyF" aria-label="Fire Pulse">F</button>
    <button type="button" class="touch-btn" data-key="Space" aria-label="Jump">▲</button>
  </div>
`;
container.appendChild(touchBar);

const engine = new Engine(canvas, container);
engine.start();

touchBar.querySelectorAll('.touch-btn').forEach((btn) => {
  const code = btn.dataset.key;
  const press = (e) => {
    e.preventDefault();
    engine.audio.unlock();
    if (!engine.input.keys.has(code)) engine.input.justPressed.add(code);
    engine.input.keys.add(code);
  };
  const release = (e) => {
    e.preventDefault();
    engine.input.keys.delete(code);
  };
  btn.addEventListener('pointerdown', press);
  btn.addEventListener('pointerup', release);
  btn.addEventListener('pointercancel', release);
});
