import { Engine } from './modules/engine.js';

const container = document.getElementById('game');
const canvas = document.createElement('canvas');
canvas.setAttribute('aria-label', 'Hydra Rheostat G0553');
container.appendChild(canvas);

const engine = new Engine(canvas, container);
engine.start();
