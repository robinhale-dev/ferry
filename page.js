import { boats } from './boats.js';

document.querySelector('ol').innerHTML = boats
  .map((boat) => `<li><b>${boat.hour}.00</b> ${boat.note}</li>`)
  .join('');
