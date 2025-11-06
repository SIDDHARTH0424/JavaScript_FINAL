import { start, highlight } from './timer.js';
import { onResize, bind, initAdd } from './ui.js';

const cd = document.getElementById('countdown');
start(120, cd);

highlight();
setInterval(highlight, 60000);

window.addEventListener('resize', onResize);
onResize();

bind();
initAdd();


