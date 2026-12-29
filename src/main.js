import { VIRTUAL_WIDTH, VIRTUAL_HEIGHT } from './constants.js';
import { Game } from './game.js';

const container = document.getElementById('game');
const canvas = document.createElement('canvas');
canvas.width = VIRTUAL_WIDTH;
canvas.height = VIRTUAL_HEIGHT;
canvas.setAttribute('aria-label', 'Hydra Rheostat G0553');
container.appendChild(canvas);

const game = new Game(canvas);
game.start();
