// Confetti
for(let i=0;i<100;i++){
  const c = document.createElement('div');
  c.className='confetti';
  c.style.left=Math.random()*100+'vw';
  c.style.width=c.style.height=Math.random()*8+5+'px';
  c.style.background=`hsl(${Math.random()*360},90%,60%)`;
  c.style.animationDuration=3+Math.random()*4+'s';
  document.body.appendChild(c);
}

// Particles
for(let i=0;i<50;i++){
  const p = document.createElement('div');
  p.className='particle';
  p.style.left=Math.random()*100+'vw';
  p.style.width=p.style.height=Math.random()*5+3+'px';
  p.style.animationDuration=4+Math.random()*4+'s';
  document.body.appendChild(p);
}

// Small hearts orbiting
const container = document.querySelector('.container');
for(let i=0;i<12;i++){
  const sh = document.createElement('div');
  sh.className='smallHeart';
  sh.textContent='💖';
  const angle = (i/12)*360;
  sh.style.transform=`rotate(${angle}deg) translateX(120px) rotate(-${angle}deg)`;
  container.appendChild(sh);
}

// Sparkle on mouse
document.body.addEventListener('mousemove', e=>{
  const sparkle = document.createElement('div');
  sparkle.className='particle';
  sparkle.style.left = e.clientX+'px';
  sparkle.style.top = e.clientY+'px';
  sparkle.style.width = sparkle.style.height = '6px';
  sparkle.style.background='gold';
  sparkle.style.animationDuration='1s';
  document.body.appendChild(sparkle);
  setTimeout(()=>{sparkle.remove()},1000);
});
