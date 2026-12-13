import manifest from './manifest.js';
const cat=document.querySelector('#cat'), status=document.querySelector('#status');
let timer, current, hovering=false, last=0;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
for(const s of Object.values(manifest)) for(const src of s.frames) {const img=new Image();img.src=src;}
export function play(name){const s=manifest[name];if(!s)return;clearTimeout(timer);current=name;let i=0;status.textContent=name;function tick(){cat.src=s.frames[i];if(reduced.matches)return;i++;if(i===s.frames.length){if(s.loop)i=0;else{timer=setTimeout(()=>play(hovering?'tail':'idle'),1000/s.fps);return;}}timer=setTimeout(tick,1000/s.fps);}tick();}
cat.addEventListener('pointerenter',()=>{hovering=true;play('tail')});cat.addEventListener('pointerleave',()=>{hovering=false;if(current==='tail')play('idle')});cat.addEventListener('click',()=>play('jump'));cat.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();play('jump')}});window.addEventListener('cat:motion',e=>play(e.detail));for(const name of Object.keys(manifest)){const b=document.createElement('button');b.textContent=name;b.onclick=()=>play(name);document.querySelector('#controls').append(b);}setInterval(()=>{if(current==='idle'&&!reduced.matches)play('blink')},6500);play('idle');
