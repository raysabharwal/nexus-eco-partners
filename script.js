document.documentElement.className='js';

(function(){
var d=document;
// Version Three service selector
const choices = d.querySelectorAll('#engagements .choices button');
const scope = d.getElementById('scope');
const panels = scope.querySelectorAll('article');
choices.forEach((choice, index) => {
  choice.addEventListener('click', () => {
    choices.forEach((button, i) => {
      button.setAttribute('aria-pressed', String(index === i));
      panels[i].hidden = index !== i;
    });
    if (window.matchMedia('(max-width:740px)').matches && scope.getBoundingClientRect().top > innerHeight * .62) {
      scope.scrollIntoView({block:'center'});
    }
  });
});
// mobile menu
d.querySelectorAll('.mobile-menu a').forEach(function(l){l.addEventListener('click',function(){d.querySelector('.mobile-menu').open=false})});
d.addEventListener('keydown',function(e){if(e.key==='Escape')d.querySelector('.mobile-menu').open=false});
// Prepare a draft locally. The visitor sends it from their mail app.
const inquiry = d.getElementById('inquiry-form');
if (inquiry) {
  const feedback = d.getElementById('form-feedback');
  inquiry.addEventListener('input', () => { feedback.hidden = true; });
  inquiry.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(inquiry);
    const field = key => data.get(key).trim();
    const recipient = 'colin@nexusecopartners.com';
    const subject = 'Nexus inquiry from ' + field('company');
    const body = [
      'Hi Colin,',
      'I’m ' + field('name') + ' from ' + field('company') + '.',
      field('interest'),
      field('message'),
      'Could we set up a time to talk?',
      'Thanks,\n' + field('name') + '\n' + field('email')
    ].filter(Boolean).join('\n\n').replace(/\n/g, '\r\n');
    const url = 'mailto:' + recipient + '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
    const longDraft = url.length > 2000;
    feedback.querySelector('textarea').value = 'To: ' + recipient + '\nSubject: ' + subject + '\n\n' + body;
    feedback.querySelector('details').open = longDraft;
    d.getElementById('draft-status').textContent = longDraft
      ? 'Your draft is ready. Copy it into your email app to send it to Colin.'
      : 'Review and send the draft in your email app. If it didn’t open, copy the draft below.';
    feedback.hidden = false;
    feedback.focus();
    if (!longDraft) window.location.href = url;
  });
}
// nav glass on scroll
var nav=d.querySelector('.site-nav');
function onScroll(){nav.classList.toggle('scrolled',window.scrollY>24)}
onScroll();window.addEventListener('scroll',onScroll,{passive:true});
// reveals
var els=[].slice.call(d.querySelectorAll('.reveal,.month-track'));
if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
els.forEach(function(e){io.observe(e)});
})();;

/* Subtle animated backdrop: drifting dots that link up when close, plus slow ice-blue wave lines. */
(function(){
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (document.documentElement.dataset.theme === 'alternating') {
  document.querySelector('#contact .bg-fx').remove();
  document.querySelectorAll('#example, #approach, #footer').forEach(function(section) {
    const backdrop = document.createElement('canvas');
    backdrop.className = 'bg-fx';
    backdrop.dataset.waves = 'off';
    backdrop.setAttribute('aria-hidden', 'true');
    section.style.position = 'relative';
    section.style.isolation = 'isolate';
    backdrop.style.opacity = section.id === 'footer' ? '.6' : '.72';
    section.prepend(backdrop);
  });
}
var canvases=[].slice.call(document.querySelectorAll('canvas.bg-fx'));
canvases.forEach(function(cv){
  var g=cv.getContext('2d'),W=0,H=0,dpr=1,pts=[],vis=true,raf=0,t0=performance.now(),waves=cv.dataset.waves!=='off';
  function seed(){var n=Math.round(W*H/(dpr*dpr)/(W/dpr<700?17000:13000));pts=[];for(var i=0;i<n;i++)pts.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.12*dpr,vy:(-.05-Math.random()*.16)*dpr,r:(.6+Math.random()*1.5)*dpr,p:Math.random()*6.28,tw:.4+Math.random()*1.2})}
  function size(){var r=cv.getBoundingClientRect();dpr=Math.min(window.devicePixelRatio||1,2);W=cv.width=Math.max(1,Math.round(r.width*dpr));H=cv.height=Math.max(1,Math.round(r.height*dpr));seed()}
  function draw(now){
    var t=reduce?0:(now-t0)/1000;g.clearRect(0,0,W,H);
    // waves
    if(waves){for(var w=0;w<4;w++){g.beginPath();var base=H*(.62+w*.085),amp=H*(.035+w*.008),f=.0016/dpr*(1+w*.18),sp=.25+w*.07;
      for(var x=0;x<=W;x+=14*dpr){var y=base+Math.sin(x*f+t*sp+w*1.7)*amp+Math.sin(x*f*2.1-t*sp*.7+w)*amp*.35;x?g.lineTo(x,y):g.moveTo(x,y)}
      var gr=g.createLinearGradient(0,0,W,0);gr.addColorStop(0,'rgba(112,194,236,0)');gr.addColorStop(.35,'rgba(112,194,236,'+(.11-w*.018)+')');gr.addColorStop(1,'rgba(127,224,208,'+(.05)+')');
      g.strokeStyle=gr;g.lineWidth=dpr*(1.3-w*.15);g.stroke()}}
    // dots + links
    var L=120*dpr,L2=L*L;
    for(var i=0;i<pts.length;i++){var p=pts[i];if(!reduce){p.x+=p.vx;p.y+=p.vy;if(p.y<-10)p.y=H+10;if(p.x<-10)p.x=W+10;if(p.x>W+10)p.x=-10}
      for(var j=i+1;j<pts.length;j++){var q=pts[j],dx=p.x-q.x,dy=p.y-q.y,d=dx*dx+dy*dy;if(d<L2){g.strokeStyle='rgba(112,194,236,'+(.13*(1-d/L2))+')';g.lineWidth=dpr*.7;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(q.x,q.y);g.stroke()}}}
    for(var k=0;k<pts.length;k++){var s=pts[k],a=.25+.45*(.5+.5*Math.sin(t*s.tw+s.p));g.fillStyle='rgba(160,215,245,'+a+')';g.beginPath();g.arc(s.x,s.y,s.r,0,7);g.fill()}
  }
  function loop(now){if(!vis||document.hidden){raf=0;return}draw(now);raf=requestAnimationFrame(loop)}
  size();draw(performance.now());
  window.addEventListener('resize',function(){size();draw(performance.now())});
  if(reduce)return;
  function kick(){if(!raf&&vis&&!document.hidden)raf=requestAnimationFrame(loop)}
  if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;kick()}).observe(cv);
  document.addEventListener('visibilitychange',kick);kick();
});
})();;

/* Nexus globe: dotted land globe, intro spin, then arcs ("streams") fly out of Seal Beach.
   Canvas 2D, no libraries. Technique: lat/lon -> unit sphere, great-circle slerp arcs lifted off the surface. */
(function(){
var canvas=document.getElementById('globe');if(!canvas)return;
var g=canvas.getContext('2d');
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var MASK_W=540,MASK_H=270,MASK='AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////gAAAA/////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////9/4Pf/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////P/////////5/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////g/////////////AAAAAAAAAAAAAAD/AAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////9/////////////AAAAAAAR///AAAAf+AAAAAAAAAD/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////wH///////////wAAAAAAH///4AAAAAAAAAAAAAAAAf/kAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwH+OH////gH////////////gAAAAAAD//4AAAAAAAAAAAAAAAAAD/f4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8D/Pj+///j/////////////gAAAAAAAf+eAAAAAAAAAAAAAAAAAAA/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfH8AAj8B//8Af////////////gAAAAAAAP8fwAAAAAAAAAAAAAAAAABA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AHAAL/n//8A/////////////4AAAAAAABwAAAAAAAAAAAHgAAAAAAAf++AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//PQP8/3//AAH////////////gAAAAAAAAAAAAAAAAAAAf/wAAAAAfD///wAAAAAD4AAAAAAAAAAAAAAAAAAAAAAAED//8P9z///AAAAAP/////////gAAAAAAAAAAAAAAAAAAP/gAAAAAH/////8AAAAAP/3gAAAAAAAAAAAAAAAAAAAAAAH//4D79///gAAAAP/////////gAAAAAAAAAAAAAAAAAB/4AAAAAD//////4AAAAAf/n+AAAAAAAAAAAAAAAAAAAAD/8HAAAA/H//AAAAAB/////////gAAAAAAAAAAAAAAAAAB8AAAAAAH/////8AAAAAACAAAAAAAAAAAAAAAAAAAAAAAA//gAfH//5/74AAAAB/////////AAAAAAAAAAAAAAAAAAP4AAAAA/////////+D+AAB/AAAAAAAAAAAAAAAAAAAAAAD//5F8P5/H7//AAAAAf///////4AAAAAAAAAAAAAAAAAA/wAAfmA////////////gAA/AAAAAAAAAAAAAAAAAAAAAAH///+8P/4P///gAAAAf///////4AAAAAAAAAAAAAAAAAB/AAAfzP////////////wAD//4AAAAAAAwAAAABAAAAAAAH////+B+cH///5AAAA////////4AAAAAAAAAAAAAAAAAB/AAA/f/////////////g////8AAAAAAA8AAAAf/AAAAAAAQP///AJ+H////wAAAP///////4AAAAAAAAAAA/gAAAAAP4AD/v////////////////////+AAAADAAAAH///8gAAFhAH///+J/j/////gAAf///////8AAAAAAAAAAP/+AAAAAAQAD/3/////////////////////AAEAAAAAAf/////wP///n///+/f4H/v//gAAf///////gAAAAAAAAAD///gAAAAAA/D/v///////////////////////H/8gAAP///////////////4Pv6H+D//wAAE//////+AAAAAAAAAAP////gAAAMCfw/v//////////////////////////8AAf/////////////j/wP//H+D//4AAD//////gAAAAAAAAAA/////8B8A/////////////////////////////////AAB///////////////////P+Dz/+AAD////+AAAAAAAAAAAD//////x+//////z////////////////////////////gA////////////////////8Dh//8AH////4AAAAAAAAAAAH//////w///////P////////////////////////////wf////////////////////gAH//4AH////gAA4R4AAAAAAf////wHn////////////////////////////////////9////////////////////3AAP/DwAD////AAB//wAAAAAA//8f/+B///////////////////////////////////g/Af////////////////////wH//wgAB//+AAAA//8AAAAAB//wf/+w///////////////////////////////////APAD///////////////////P+P3/+AAB//+AAAAH/wAAAAAH//5//////////////////////////////////////+AA8AP/////////////////wfPAB/+AAA//+AAAAf8AAAAAA///H//////////////////////////////////////8gAuB//////////////////wEcAAfuAAAP/wAAAAAAAAAAAD//4P///////////////////////////////////////gAAH/////////////////+AAx/+D4AAAH/wAAAAAAAAAAAP//wf///////////////////////////////////////AAAP/////////////////8AABn/gIAAAD/4AAAAAAAAAAAf//wP//////////////////////////////////8//8AAAAH/////////////////4AAAH/8AAAAB/wAAAAAAAAAAAf//wf/////////////////////////////////hx//gAAAA/////H////////////4AAAH/8BAAAADgAAAAAAAAAAAf//+H////////////////////////////////+Av/+AAAAAc//4/AD///////////wAAAH/8DgAAAAAAAAAAAAAAAAf//8C////////////////////////////////8Af0EAAAAAAP/+gAAP//////////+AAAP//PwAAAAAAAAAAAAAAAAPz/4B/////////////////////////////8Aj+A+AAAAAAAAA/4AAAH//////////+AAAD///4AAAAAAAAAAAAADwAPh/wB/////////////////////////////wAAAH8AAAAAAAAAH/AAAAH/////////+AAAB///4AAAAAAAAAAAAAH8AAN/gM/////////////////////////////gAAAf+AAAAAAAAAfOAAAAH//////////+AAB///8AAAAAAAAAAAAAP4AA8/gf////////////////////////////+AAAB/+AAAAAAAAB4AAAAAB///////////AAB///8AAAAAAAAAAAAAHwAA+/Af////////////////////////////4AAAB/+AAAAAAAAf4AAAAAA///////////4AD////AAAAAAAAAAAAAH4AA78Af////////////////////////////gAAAB/4AAAAAAAA4AAAAAAAf///////////4/////8AAAAAAAAAAAA38AA4gN////////////////////////////+AAAAB/8AAAAAAACAAAAAAADv///////////4f////+AAAAAAAAAAAB8/AA/7//////////////////////////////zEAAB/gAAAAAAAAAAAAAAADD///////////4f/////AAAAAAAAAAAH5/AH/////////////////////////////////mAAB/gAAAAAAAAAAAAAAABD///////////4P/////gAAAAAAAAAAD7/4f/////////////////////////////////+AAB/gAAAAAAAAAAAAAAABw///////////8P/////gAAAAAAAAAADx/4//////////////////////////////////+AAA8AAAAAAAAAAAAAAAAAA///////////+f/////gAAAAAAAAAAHD/z//////////////////////////////////+AAA8AAAAAAAAAAAAAAAAAB/////////////////3gAAAAAAAAAAAB////////////////////////////////////nAAAQAAAAAAAAAAAAAAAAAB/////////////////HAAAAAAAAAAAAHoP//////////////////////////////////nAAAAAAAAAAAAAAAAAAAAAB///////////////xwPoAAAAAAAAAAACH///////////////////////////////////ngAAAAAAAAAAAAAAAAAAAAAH//////////////PMP+AAAAAAAAAAAB3///////////////////////////////////vgAAAAAAAAAAAAAAAAAAAAAD//////////////+Af+AAAAAAAAAAAB////////////////////////////////////kAAAAAAAAAAAAAAAAAAAAAAB//////////////+A//AAAAAAAAAAAB///////////////////////////////////+EAAAAAAAAAAAAAAAAAAAAAAB///////////////BAuAAAAAAAAAAAAP////////////8P////////////////////8PAAAAAAAAAAAAAAAAAAAAAAA///////////////7AGAAAAAAAAAAAAD/////////P//gP////////////////////8FAAAAAAAAAAAAAAAAAAAAAAA////////////////gAAAAAAAAAAAAAD///////4/v/+AP////////////////////4MAAAAAAAAAAAAAAAAAAAAAAA///////////////+AAAAAAAAAAAAAAH///v///4///+Bv////////////////////wMAAAAAAAAAAAAAAAAAAAAAAB//////////////PAAAAAAAAAAAAAAAH///j///gYP/8B/////////////////////gPQAAAAAAAAAAAAAAAAAAAAAB/////////////+MAAAAAAAAAAAAAA////H4///gAB/+B/////////////////////A/wAAAAAAAAAAAAAAAAAAAAAB/////////////wAAAAAAAAAAAAAAH//+EP8f//gAA/+Af///////////////////4A/4AAAAAAAAAAAAAAAAAAAAAB/////////////4AAAAAAAAAAAAAAD//+A78H//AOAP/AH//////////////////+AB3AAAAAAAAAAAAAAAAAAAAAAB/////////////8AAAAAAAAAAAAAAD//+AQ/j//g/wP/AD//////////////////4AB6AAAAAAAAAAAAAAAAAAAAAAB/////////////gAAAAAAAAAAAAAAD//8Awf7///////gB//////////////////4AA4AAAAAAAAAAAAAAAAAAAAAAB////////////8AAAAAAAAAAAAAAAD//gA4D9/n/////wH////////////////3/wAB4AAAAAAAAAAAAAAAAAAAAAAA////////////4AAAAAAAAAAAAAAAH//AA4B1/H/////wH////////////////P/AAA4AAAAAAAAAAAAAAAAAAAAAAA////////////wAAAAAAAAAAAAAAAH//gA4BwfD/////gH///////////////+cfAAA4AAAAAAAAAAAAAAAAAAAAAAAf///////////wAAAAAAAAAAAAAAAD//AAA/gfn/////gH///////////////8AfgABwAAAAAAAAAAAAAAAAAAAAAAAP///////////gAAAAAAAAAAAAAAAD/+AAI/gfj/////gH///////////////+cfwADwAAAAAAAAAAAAAAAAAAAAAAAH///////////gAAAAAAAAAAAAAAAD/4D/+OAOB/////8H////////////////8H4AfwAAAAAAAAAAAAAAAAAAAAAAAH///////////gAAAAAAAAAAAAAAAAOg//8CAGBN9/////////////////////wH4A/gAAAAAAAAAAAAAAAAAAAAAAAD///////////gAAAAAAAAAAAAAAAAGj//+AAB4Ad/////////////////////AH4//wAAAAAAAAAAAAAAAAAAAAAAAD///////////AAAAAAAAAAAAAAAAAP///+AAB8A9////////////////////+AHx//gAAAAAAAAAAAAAAAAAAAAAAAB//////////8AAAAAAAAAAAAAAAAAf///8AAAAAR/////////////////////gHD/wAAAAAAAAAAAAAAAAAAAAAAAAAP/////////4AAAAAAAAAAAAAAAAA////+AAAAAB/////////////////////gAH/AAAAAAAAAAAAAAAAAAAAAAAAAAD/////////wAAAAAAAAAAAAAAAAB/////4AYAAD/////////////////////gAP0AAAAAAAAAAAAAAAAAAAAAAAAAAD/////////AAAAAAAAAAAAAAAAAH/////+A/AAD/////////////////////wAPAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////8AAAAAAAAAAAAAAAAAH//////B/8HH/////////////////////4AGAAAAAAAAAAAAAAAAAAAAAAAAAAABz///////8AAAAAAAAAAAAAAAAAH//////8/////////////////////////4ACAAAAAAAAAAAAAAAAAAAAAAAAAAAAz///////+AAAAAAAAAAAAAAAAAH////////////////////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA5/////8C+AAAAAAAAAAAAAAAAAH//////////////r/////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////geAeAAAAAAAAAAAAAAAAAf//////////////j/////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAO////AAAPAAAAAAAAAAAAAAAAB///////////////h/////////////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAff//+AAAfAAAAAAAAAAAAAAAAD///////////9///x/////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPP//8AAAPcAAAAAAAAAAAAAAAD///////////4///8P////////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHj//+AAAHeAAAAAAAAAAAAAAAP///////////8///+Cv///////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB3//+AAAHCAAAAAAAAAAAAAAAf///////////8////Bv///////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABx//8AAADMAAAAAAAAAAAAAAAf///////////+f///DgPj////////////+IAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4//8AAAAMAAAAAAAAAAAAAAA////////////+P////wAD////////////8YAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMf/8AAAAEAAAAAAAAAAAAAAA/////////////H////+AB////////////wwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMP/8AAA/gAAAAAAAAAAAAAAB/////////////D////+AAP///////////AwAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAH/8AABv8AAAAAAAAAAAAAAB/////////////z/////AAf////9/////8AQAAAAAAAAAAAAAAAAAAAsAAAAAAAAAAAAH/8ABzB+AAAAAAAAAAAAAAD/////////////z/////AAP////8/////AAQAAAAAAAAAAAAAAAAAAAPgAAAAAAAAAAAH/8APwAPwAAAAAAAAAAAAAD/////////////z////+AAGf//+A///+MAAAAAAAAAAAAAAAAAAAAAABgAAAAAAAAAAAH/+APgAD4AAAAAAAAAAAAAB/////////////x////8AAAf//8Af//8OAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAH//APgAH38AAAAAAAAAAAAB/////////////wf///4AAAf//wAf//4+AAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAD//h/gAAD+AAAAAAAAAAAAB/////////////wf///4AAAf//gAH//48AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////gAPP/cAAAAAAAAAAAB/////////////4P///gAAAf//AAH//84AAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///AAHAgcAAAAAAAAAAAB/////////////8P///gAAAf/+AAH//+AAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///AAAAAAAAAAAAAAAAAB/////////////+H//+AAAAf/8AAH///AAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//IAAAAAAAAAAAAAAAAB/////////////+D//wAAAAP/8AAHv//gAB8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADH//gAAAAAAAAAAAAAAAD//////////////D//gAAAAP/wAADP//gAB4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wAAAAAAAAAAAAAAAH//////////////n/+AAAAAH/gAAAP//wAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//wAAAAAAAAAAAAAAAD//////////////z/wAAAAAH/gAAAH//wAA+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/gAAAAAAAAAAAAAAAD////////////////gAAAAAH/gAAAH//4AA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/gAAAAAAAAAAAAAAAD///////////////4AAAAAAD/gAAAH//4AAbgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfgAA0AAAAAAAAAAAAD///////////////gCAAAAAB/AAAAH//wAAQ4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPgAB+AAAAAAAAAAAAB//////////////+A+AAAAAB/AAAADD/wABO4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAf/AeAAAAAAAAAAAf//////////////P+AAAAAB/AAAAHD/gABP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgA///2AAAAAAAAAAAf///////////////+AAAAAA/AAAAGB+AADHQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH45/f/+AAAAAAAAAAAP///////////////8AAAAAA+gAAAGAcAAEHIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/9///+AAAAAAAAAAAD///////////////8AAAAAA+wAAAHAYAAMDcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/v////gAAAAAAAAAAD///////////////8AAAAAAZwAAAHgQAAQH8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHP////4AAAAAAAAAAD///////////////4AAAAAAJ4AAAHgAAAAH8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADH////4AAAAAAAAAAB///////////////4AAAAAAB4AAAB4AAAQN8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////8QAAAAAAAAAAf//////////////wAAAAAAA4AAAA8AAA4A8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////+AAAAAAAAAAH//wf//////////gAAAAAAAgAADA+AAB+AIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////AAAAAAAAAAD/+AP//////////AAAAAAAAAAAB4/AAH+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////wAAAAAAAAAAgAAP//////////AAAAAAAAAAAA8fAAH8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////wAAAAAAAAAAAAAAf////////+AAAAAAAAAAAA+fAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//////wAAAAAAAAAAAAAAP////////8AAAAAAAAAAAAffAB/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////4AAAAAAAAAAAAAAP////////4AAAAAAAAAAAAP/AJ/8ABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////8AAAAAAAAAAAAAAP////////wAAAAAAAAAAAAH/gf/4ARgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////8AAAAAAAAAAAAAAf////////gAAAAAAAAAAAAD9gf/+fhwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///////wAAAAAAAAAAAAAAf///////+AAAAAAAAAAAAAD/Af/5/hgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB////////gAAAAAAAAAAAAAf///////8AAAAAAAAAAAAAA/Af/5hBAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////4AAAAAAAAAAAAAf///////8AAAAAAAAAAAAAA/gP/7uAn8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD////////+AAAAAAAAAAAAAP///////4AAAAAAAAAAAAAAfgH/j8AD8MAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////gAAAAAAAAAAAAP///////wAAAAAAAAAAAAAAf4H/j4AA8/wACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////gAAAAAAAAAAAH///////gAAAAAAAAAAAAAAP8H/j8O98/+AHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//////////4AAAAAAAAAAAD///////AAAAAAAAAAAAAAAH4Avj8H+f//gBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////8AAAAAAAAAAAB///////AAAAAAAAAAAAAAAH4AChuAAb//wBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH///////////gAAAAAAAAAAB//////+AAAAAAAAAAAAAAAB4AABuAAAf/4P0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////wAAAAAAAAAAA//////+AAAAAAAAAAAAAAAAeAABmAAGP/4/CAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////wAAAAAAAAAAA//////+AAAAAAAAAAAAAAAAHiAAAAAGH//eDgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////wAAAAAAAAAAAf//////AAAAAAAAAAAAAAAAP/gAAAAED/+AB0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///////////wAAAAAAAAAAAf/////+AAAAAAAAAAAAAAAAH/8AAAAAH/+AAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////wAAAAAAAAAAAf/////+AAAAAAAAAAAAAAAAAH/f+fAAP+HgADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf//////////wAAAAAAAAAAAf//////AAAAAAAAAAAAAAAAAAEfx+AAAfHwABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////gAAAAAAAAAAAf//////AAAAAAAAAAAAAAAAAAADxwAAAAD8AB4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////AAAAAAAAAAAAP//////gAAAAAAAAAAAAAAAAAAAxgAAAAB+AAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////+AAAAAAAAAAAAP//////gAAAAAAAAAAAAAAAAAAAAABgAGAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH/////////8AAAAAAAAAAAAP//////gAAAAAAAAAAAAAAAAAAAAAA7gOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////8AAAAAAAAAAAAf//////gAYAAAAAAAAAAAAAAAAAAAH/wOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////4AAAAAAAAAAAAf//////gAYAAAAAAAAAAAAAAAAAAAH/wPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////wAAAAAAAAAAAA///////gB8AAAAAAAAAAAAAAAAAAGP/gPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////wAAAAAAAAAAAA///////gB8AAAAAAAAAAAAAAAAAAPP/APwAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf////////wAAAAAAAAAAAA///////wD8AAAAAAAAAAAAAAAAAAf//AP4AAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////wAAAAAAAAAAAB///////gP8AAAAAAAAAAAAAAAAAA///wPwAAAAGAAAgAAAAAAAAAAAAAAAAAAAAAAAAAH////////wAAAAAAAAAAAB///////g/8AAAAAAAAAAAAAAAAAD///4f4AAAADAAHgAAAAAAAAAAAAAAAAAAAAAAAAAB////////wAAAAAAAAAAAB///////A/4AAAAAAAAAAAAAAAAAH///+f4AAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAA////////wAAAAAAAAAAAB//////4B/4AAAAAAAAAAAAAAAAAH/////8AAAAAAAeAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////gAAAAAAAAAAAB//////gA/wAAAAAAAAAAAAAAAAAH/////8AAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////gAAAAAAAAAAAA//////AA/wAAAAAAAAAAAAAAAAAP/////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////gAAAAAAAAAAAAf////+AA/gAAAAAAAAAAAAAAAAD///////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////AAAAAAAAAAAAAP////+AA/gAAAAAAAAAAAAAAAAX///////wAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////+AAAAAAAAAAAAAP////+AB/gAAAAAAAAAAAAAAAB////////wAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////+AAAAAAAAAAAAAP/////AB/AAAAAAAAAAAAAAAAH////////wAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////8AAAAAAAAAAAAAH/////AD/AAAAAAAAAAAAAAAAP////////+AAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////8AAAAAAAAAAAAAH/////AB/AAAAAAAAAAAAAAAAP////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////AAAAAAAAAAAAAAH/////AB/AAAAAAAAAAAAAAAAP////////+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////4AAAAAAAAAAAAAAH/////AB+AAAAAAAAAAAAAAAAP/////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////gAAAAAAAAAAAAAAD////8AA+AAAAAAAAAAAAAAAAP/////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////AAAAAAAAAAAAAAAD////wAAYAAAAAAAAAAAAAAAAP/////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////AAAAAAAAAAAAAAAD////wAAAAAAAAAAAAAAAAAAAP/////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////AAAAAAAAAAAAAAAD////wAAAAAAAAAAAAAAAAAAAH/////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////AAAAAAAAAAAAAAAB////gAAAAAAAAAAAAAAAAAAAH/////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/////AAAAAAAAAAAAAAAA////gAAAAAAAAAAAAAAAAAAAH/////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////+AAAAAAAAAAAAAAAAf///gAAAAAAAAAAAAAAAAAAAH/////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////4AAAAAAAAAAAAAAAAf//+AAAAAAAAAAAAAAAAAAAAD/////////4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////4AAAAAAAAAAAAAAAAP//8AAAAAAAAAAAAAAAAAAAAD/////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////wAAAAAAAAAAAAAAAAP//8AAAAAAAAAAAAAAAAAAAAB/////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////gAAAAAAAAAAAAAAAAH//4AAAAAAAAAAAAAAAAAAAAB/////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////AAAAAAAAAAAAAAAAAP//wAAAAAAAAAAAAAAAAAAAAB//+Af////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////+AAAAAAAAAAAAAAAAAH//gAAAAAAAAAAAAAAAAAAAAB//wAH////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////8AAAAAAAAAAAAAAAAAH/8AAAAAAAAAAAAAAAAAAAAAD//gAD////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////8AAAAAAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAD+EAADv//+AAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAB////wAAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAAAAAAA8AAABf//+AAAAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAB///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//8AAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAB///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//8AAAAANAAAAAAAAAAAAAAAAAAAAAAAAAAAH///+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//4AAAAAHAAAAAAAAAAAAAAAAAAAAAAAAAAAH///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//4AAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAH///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//AAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAD///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABEAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAH//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAH//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAATwAAAAAAAAAAAAAAAAAAAAAAAAAAP//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfgAAAAA/gAAAAAAAAAAAAAAAAAAAAAAAAAAP/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfgAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAP//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfgAAAAD4AAAAAAAAAAAAAAAAAAAAAAAAAAAP//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAAAAAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAH/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAAAAAfwAAAAAAAAAAAAAAAAAAAAAAAAAAAP/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAP/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+AAAAAAAAAAAAAAAAAAAAAAAAAAAAf/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH8AAAAAAAAAAAAAAAAAAAAAAAAAAAA//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4AAAAAAAAAAAAAAAAAAAAAAAAAAAAP/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf+AAoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf+AD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/ACgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA';
var bin=atob(MASK),mask=new Uint8Array(MASK_W*MASK_H);
for(var i=0;i<mask.length;i++){mask[i]=(bin.charCodeAt(i>>3)>>(7-(i&7)))&1}
var D2R=Math.PI/180;
function xyz(lat,lon){var p=lat*D2R,l=lon*D2R;return [Math.cos(p)*Math.sin(l),Math.sin(p),Math.cos(p)*Math.cos(l)]}
function landAt(lat,lon){var x=Math.floor((lon+180)/360*MASK_W)%MASK_W,y=Math.min(MASK_H-1,Math.max(0,Math.floor((90-lat)/180*MASK_H)));if(x<0)x+=MASK_W;return mask[y*MASK_W+x]}

var small=window.innerWidth<700;
var N=small?9000:15500,dots=[];
(function(){var ga=Math.PI*(3-Math.sqrt(5));for(var i=0;i<N;i++){var y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),th=ga*i;var lat=Math.asin(y)/D2R,lon=((Math.atan2(Math.sin(th)*r,Math.cos(th)*r)/D2R)+540)%360-180;if(landAt(lat,lon))dots.push(Math.cos(lat*D2R)*Math.sin(lon*D2R),y,Math.cos(lat*D2R)*Math.cos(lon*D2R))}})();
var ND=dots.length/3;

var HUB={name:'Seal Beach',lat:33.74,lon:-118.1};
var DEST=[[40.7,-74.0],[43.7,-79.4],[-23.5,-46.6],[19.4,-99.1],[51.5,-0.1],[50.1,8.7],[25.2,55.3],[1.35,103.8],[35.7,139.7],[-33.9,151.2]];
var hub=xyz(HUB.lat,HUB.lon);
function arcPts(a,b,steps){var d=Math.acos(Math.max(-1,Math.min(1,a[0]*b[0]+a[1]*b[1]+a[2]*b[2]))),lift=.05+.34*d/Math.PI,out=[];for(var i=0;i<=steps;i++){var t=i/steps,k=(1+lift*Math.sin(Math.PI*t))/Math.sin(d),s1=Math.sin((1-t)*d)*k,s2=Math.sin(t*d)*k;out.push([s1*a[0]+s2*b[0],s1*a[1]+s2*b[1],s1*a[2]+s2*b[2]])}return out}
var STEPS=64;
var arcs=DEST.map(function(c,i){
  var end=xyz(c[0],c[1]),start=2.35+i*.2,duration=.85;
  return {end:end,pts:arcPts(hub,end,STEPS),start:start,dur:duration,idleStart:start+duration+.3+(i%3)*.3};
});

// The path uses fixed samples, but the traveling light can sit anywhere between them.
function routePoint(points,progress){
  var position=progress*STEPS;
  var index=Math.min(STEPS-1,Math.floor(position)),fraction=position-index;
  var from=points[index],to=points[index+1];
  return [
    from[0]+(to[0]-from[0])*fraction,
    from[1]+(to[1]-from[1])*fraction,
    from[2]+(to[2]-from[2])*fraction
  ];
}

var gridLines=[];
for(var lon=-180;lon<180;lon+=20){
  var meridian=[];
  for(var lat=-80;lat<=80;lat+=5)meridian.push(xyz(lat,lon));
  gridLines.push(meridian);
}
for(var lat=-60;lat<=60;lat+=20){
  var parallel=[];
  for(var lon=-180;lon<=180;lon+=5)parallel.push(xyz(lat,lon));
  gridLines.push(parallel);
}

var W=0,H=0,dpr=1,cx=0,cy=0,R=0;
function resize(){var r=canvas.getBoundingClientRect();dpr=Math.min(window.devicePixelRatio||1,2);W=Math.max(1,Math.round(r.width*dpr));canvas.width=W;canvas.height=Math.round(r.height*dpr);H=Math.round(canvas.parentElement.getBoundingClientRect().height*dpr);cx=W*.5;cy=H*.53;R=Math.min(W*.355,H*.40)}
resize();window.addEventListener('resize',function(){small=window.innerWidth<700;resize();if(!running)draw(performance.now())});

var REST_LON=-86,TILT0=.62,TILT=.40;
function ease(t){t=Math.max(0,Math.min(1,t));return 1-Math.pow(1-t,3)}
function easeIO(t){t=Math.max(0,Math.min(1,t));return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
var cs=1,sn=0,ct=1,st=0,sc=1;
function rot(p){var x=p[0]*cs-p[2]*sn,z=p[2]*cs+p[0]*sn;return [x,p[1]*ct-z*st,p[1]*st+z*ct]}
// screen point for lon centred at spin
function proj(q){return [cx+q[0]*R*sc,cy-q[1]*R*sc]}
function behind(q){return q[2]<0&&q[0]*q[0]+q[1]*q[1]<1}

var start=0,running=false,raf=0,visible=true;
function frameState(t){
  var intro=reduce?1:t/2.6;
  var e=ease(intro);
  var lon=REST_LON+(1-e)*560;  // spins ~1.5 turns and decelerates onto the Americas
  var sway=reduce?0:Math.sin(Math.max(0,t-5)*.22)*12*ease((t-5)/3);
  var spin=(lon+sway)*D2R;
  var tilt=TILT+(1-e)*(TILT0-TILT);
  cs=Math.cos(spin);sn=Math.sin(spin);
  ct=Math.cos(tilt);st=Math.sin(tilt);
  sc=reduce?1:(.86+.14*ease(t/1.2));
}
function draw(now){
  var t=reduce?99:(now-start)/1000;
  frameState(t);
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,canvas.height);
  var alphaIn=reduce?1:ease(t/.9);
  g.globalAlpha=alphaIn;
  var Rs=R*sc;
  // atmosphere
  var gr=g.createRadialGradient(cx,cy,Rs*.92,cx,cy,Rs*1.38);gr.addColorStop(0,'rgba(112,194,236,.30)');gr.addColorStop(.35,'rgba(60,130,210,.10)');gr.addColorStop(1,'rgba(60,130,210,0)');
  g.fillStyle=gr;g.beginPath();g.arc(cx,cy,Rs*1.38,0,7);g.fill();
  // body
  var bg=g.createRadialGradient(cx-Rs*.32,cy-Rs*.38,Rs*.1,cx,cy,Rs);bg.addColorStop(0,'#16346e');bg.addColorStop(.55,'#0d2250');bg.addColorStop(1,'#071435');
  g.fillStyle=bg;g.beginPath();g.arc(cx,cy,Rs,0,7);g.fill();
  // graticule
  g.lineWidth=Math.max(1,dpr*.6);g.strokeStyle='rgba(120,190,240,.10)';
  g.beginPath();
  for(var line of gridLines){
    var on=false;
    for(var point of line){
      var q=rot(point);
      if(q[2]<0){on=false;continue}
      var x=cx+q[0]*Rs,y=cy-q[1]*Rs;
      if(on)g.lineTo(x,y);
      else g.moveTo(x,y);
      on=true;
    }
  }
  g.stroke();
  // land dots in 4 depth buckets
  var ds=Math.max(1.2,R*.0075)*(small?1.15:1),B=[[],[],[],[]];
  for(var i=0;i<ND;i++){var px=dots[i*3],py=dots[i*3+1],pz=dots[i*3+2];var x=px*cs-pz*sn,z=pz*cs+px*sn;var y2=py*ct-z*st,z2=py*st+z*ct;if(z2<.02)continue;var b=z2<.25?0:z2<.5?1:z2<.75?2:3;B[b].push(cx+x*Rs,cy-y2*Rs)}
  var cols=['rgba(112,194,236,.28)','rgba(112,194,236,.5)','rgba(134,208,245,.75)','rgba(186,234,253,.95)'];
  for(var k=0;k<4;k++){g.fillStyle=cols[k];g.beginPath();var A=B[k];for(var j=0;j<A.length;j+=2){g.rect(A[j]-ds*.5,A[j+1]-ds*.5,ds,ds)}g.fill()}
  // limb light
  var lg=g.createRadialGradient(cx,cy,Rs*.86,cx,cy,Rs*1.004);lg.addColorStop(0,'rgba(112,194,236,0)');lg.addColorStop(1,'rgba(150,215,250,.28)');
  g.fillStyle=lg;g.beginPath();g.arc(cx,cy,Rs*1.004,0,7);g.fill();
  g.strokeStyle='rgba(170,225,252,.32)';g.lineWidth=dpr*1;g.beginPath();g.arc(cx,cy,Rs,0,7);g.stroke();

  // hub marker
  var hq=rot(hub);
  // arcs
  g.lineCap='round';g.lineJoin='round';
  for(var a=0;a<arcs.length;a++){
    var ar=arcs[a],p=reduce?1:ease((t-ar.start)/ar.dur);if(p<=0)continue;
    var n=Math.floor(p*STEPS),pts=ar.pts,done=p>=1;
    var tip=done?null:rot(routePoint(pts,p));
    var trailStart=n-Math.round(STEPS*.32);
    // Trace to the exact moving tip, keeping both strokes continuous where visible.
    var dim=new Path2D(),bri=done?null:new Path2D();
    var previous=null,brightOpen=false;
    for(var s=0;s<=n+(done?0:1);s++){
      var q3=s<=n?rot(pts[s]):tip;
      if(behind(q3)){previous=null;brightOpen=false;continue}
      var sp=proj(q3);
      if(previous){
        dim.lineTo(sp[0],sp[1]);
        if(bri&&s>=trailStart){
          if(!brightOpen)bri.moveTo(previous[0],previous[1]);
          bri.lineTo(sp[0],sp[1]);
          brightOpen=true;
        }
      }else dim.moveTo(sp[0],sp[1]);
      previous=sp;
    }
    g.lineWidth=dpr*3.4;g.strokeStyle='rgba(112,194,236,.15)';g.stroke(dim);
    g.lineWidth=dpr*1.25;g.strokeStyle='rgba(125,205,245,.82)';g.stroke(dim);
    if(bri){
      var launchLight=easeIO(Math.min(p/.07,(1-p)/.12));
      g.globalAlpha=alphaIn*launchLight;
      g.lineWidth=dpr*4;g.strokeStyle='rgba(150,225,255,.22)';g.stroke(bri);
      g.lineWidth=dpr*1.9;g.strokeStyle='rgba(235,250,255,.98)';g.stroke(bri);
      if(!behind(tip)){
        var head=proj(tip);
        glow(head[0],head[1],dpr*9,'rgba(200,240,255,.9)');
      }
      g.globalAlpha=alphaIn;
    }
    if(done&&!reduce&&t>=ar.idleStart){
      var progress=((t-ar.idleStart)*.16)%1.6;
      if(progress<1){
        var comet=rot(routePoint(pts,progress));
        if(!behind(comet)){
          var cometScreen=proj(comet);
          var pulse=easeIO(Math.min(progress/.065,(1-progress)/.11));
          g.globalAlpha=alphaIn*pulse;
          glow(cometScreen[0],cometScreen[1],dpr*6.5,'rgba(190,236,255,.85)');
          g.globalAlpha=alphaIn;
        }
      }
    }
    // arrival ring
    if(p>=1){var e0=reduce?.9:(t-ar.start-ar.dur);var ep=rot(ar.end);
      if(!behind(ep)&&ep[2]>0){var es=proj(ep);
        g.fillStyle='rgba(200,240,255,.95)';g.beginPath();g.arc(es[0],es[1],dpr*2.2,0,7);g.fill();
        var per=reduce?0:((e0%3.4)+3.4)%3.4/3.4;var rr=ease(Math.min(1,per*1.6));
        if(per<.62||reduce){g.strokeStyle='rgba(150,225,255,'+(reduce?.5:(1-rr)*.8)+')';g.lineWidth=dpr*1.2;g.beginPath();g.arc(es[0],es[1],dpr*(3+rr*14),0,7);g.stroke()}}}
  }
  // hub marker on top
  if(hq[2]>0){var hs2=proj(hq);var pu=reduce?.5:(Math.sin(t*2.4)*.5+.5);
    glow(hs2[0],hs2[1],dpr*(13+pu*6),'rgba(160,230,255,.76)');
    g.fillStyle='#fff';g.beginPath();g.arc(hs2[0],hs2[1],dpr*3.4,0,7);g.fill();
    g.strokeStyle='rgba(180,235,255,'+(.83-pu*.38)+')';g.lineWidth=dpr*1.2;g.beginPath();g.arc(hs2[0],hs2[1],dpr*(7+pu*12),0,7);g.stroke()}
  g.globalAlpha=1;
}
var glowSprites=new Map();
function glow(x,y,r,color){
  var sprite=glowSprites.get(color);
  if(!sprite){
    sprite=document.createElement('canvas');
    sprite.width=sprite.height=64;
    var ctx=sprite.getContext('2d');
    var gradient=ctx.createRadialGradient(32,32,0,32,32,32);
    gradient.addColorStop(0,color);
    gradient.addColorStop(1,'rgba(112,194,236,0)');
    ctx.fillStyle=gradient;
    ctx.fillRect(0,0,64,64);
    glowSprites.set(color,sprite);
  }
  g.drawImage(sprite,x-r,y-r,r*2,r*2);
}
function loop(now){if(!running)return;draw(now);raf=requestAnimationFrame(loop)}
function play(){if(running||reduce)return;running=true;if(!start)start=performance.now();raf=requestAnimationFrame(loop)}
function stop(){running=false;cancelAnimationFrame(raf)}
if(reduce){draw(0)}else{
  start=performance.now();
  if('IntersectionObserver' in window){new IntersectionObserver(function(es){visible=es[0].isIntersecting;(visible&&!document.hidden)?resume():pause()}).observe(canvas)}
  document.addEventListener('visibilitychange',function(){(document.hidden||!visible)?pause():resume()});
  var pausedAt=0;
  function pause(){if(!running)return;pausedAt=performance.now();stop()}
  function resume(){if(running)return;if(pausedAt){start+=performance.now()-pausedAt;pausedAt=0}play()}
  play();
}
})();
