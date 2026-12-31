/* mountCD(element, {base:'assets/', fps:8}) */
(function(){
const CSS=`
:host{display:block;font:11px "Pixelated MS Sans Serif",Arial,sans-serif;-webkit-font-smoothing:none;color:#000}
.stage{position:relative;aspect-ratio:300/180;overflow:hidden;container-type:inline-size;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}
.u,.read{touch-action:pan-y}
.u{position:absolute;inset:0;--u:calc(100cqw/300);--d:calc(var(--u)*10);perspective:calc(var(--u)*650)}
.case,.lid,.f,.side,.art,.disc,.tray,.hub,.ring,.plate,.clip{position:absolute}
.case{width:calc(var(--u)*142);height:calc(var(--u)*125);left:calc(var(--u)*79);top:calc(var(--u)*27);transform-style:preserve-3d;transition:transform var(--t) steps(var(--n))}
.f{inset:0;-webkit-backface-visibility:hidden;backface-visibility:hidden;overflow:hidden;box-sizing:border-box;border:1px solid #ffffffb0}
.f{background-color:#ffffff2b}
.f:before{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;box-shadow:inset 0 0 0 calc(var(--u)*1.2) #ffffff38,inset 0 0 0 calc(var(--u)*1.6) #ffffffa0,inset 0 0 calc(var(--u)*5) #ffffff55}
.tray:after,.in:after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(120deg,#fff0 20%,#fff2 33%,#fff0 45%,#fff0 70%,#fff1 78%,#fff0 86%)}
.tray{inset:0;transform:translateZ(calc(var(--d)/-2 + 1px))}
.rear{transform:translateZ(calc(var(--d)/-2)) rotateY(180deg);background:#222}
.rear img{position:absolute;top:calc(var(--u)*1);height:calc(var(--u)*123);width:110.1%;left:-5.05%}
img{display:block;-webkit-user-drag:none}
.full{width:100%;height:100%}
.card{position:absolute;top:calc(var(--u)*1);height:calc(var(--u)*123);background-size:calc(var(--u)*151) 100%;background-repeat:no-repeat}
.mid{left:calc(var(--u)*2);width:calc(var(--u)*138);background-position:calc(var(--u)*-6.5) 0}
.il,.ir{top:calc(var(--u)*1);height:calc(var(--u)*123)}
.side.sl,.side.sr{top:calc(var(--u)*1);height:calc(var(--u)*123)}
.side.sl{left:calc(var(--u)*2 - var(--d)/2)}.side.sr{right:calc(var(--u)*2 - var(--d)/2)}
.il,.ir{position:absolute;width:var(--d);background-size:2323% 100%;-webkit-backface-visibility:hidden;backface-visibility:hidden}
.il{left:calc(var(--u)*2 - var(--d)/2);transform:rotateY(90deg);background-position:0 0}
.ir{right:calc(var(--u)*2 - var(--d)/2);transform:rotateY(-90deg);background-position:100% 0;visibility:hidden}
.open .ir{visibility:visible}
.edge{position:absolute;top:0;height:100%;width:var(--d);box-sizing:border-box;background:#ffffff1c;border:1px solid #fff9}
.el{left:calc(var(--d)/-2);transform:rotateY(90deg)}.er{right:calc(var(--d)/-2);transform:rotateY(90deg)}
.ring{width:calc(var(--u)*122);height:calc(var(--u)*122);left:calc(var(--u)*14.6);top:calc(var(--u)*1.5);border-radius:50%;box-sizing:border-box;border:2px solid #fffa;box-shadow:0 0 0 2px #0003,inset 0 0 0 3px #fff3}
.hub{width:calc(var(--u)*30);height:calc(var(--u)*30);left:calc(var(--u)*60.6);top:calc(var(--u)*47.5);border-radius:50%;border:2px solid #fffc;box-sizing:border-box;background:#fff2}
.hub:after{content:"";position:absolute;inset:22%;border-radius:50%;background:repeating-conic-gradient(#fffc 0 12deg,#fff2 12deg 36deg);box-shadow:inset 0 0 0 4px #fff6}
.plate{width:calc(var(--u)*15);height:calc(var(--u)*11);border:1px solid #fff9;background:#fff2;box-shadow:inset 1px 1px 3px #0005}
.strip{position:absolute;left:0;top:0;bottom:0;width:calc(var(--u)*14);background:repeating-linear-gradient(90deg,#fff0 0 30%,#fff5 34%,#0002 38%,#fff0 45%);border-right:2px solid #fff8}
.disc{width:calc(var(--u)*117);left:calc(var(--u)*17.1);top:calc(var(--u)*4);cursor:pointer;transform:translateZ(calc(var(--d)/-2 + 3px));transition:transform var(--t) steps(var(--n))}
.out-d .disc{transform:translate3d(0,calc(var(--u)*-230),calc(var(--u)*20)) rotate(540deg)}
.side{-webkit-backface-visibility:hidden;backface-visibility:hidden;background-color:#ffffff30;border:1px solid #fffb;box-sizing:border-box}
.sl,.sr{width:var(--d);background-size:2170% 100%}
.sl{left:calc(var(--d)/-2);transform:rotateY(-90deg);background-position:100% 0}
.sr{right:calc(var(--d)/-2);transform:rotateY(90deg);background-position:0 0}
.st,.sb{backface-visibility:visible!important;left:0;width:100%;height:var(--d);background:repeating-linear-gradient(90deg,#fffd 0 2px,#fffa 2px 4px)}
.front,.rear{background-color:#ffffffaa}
.hinge{position:absolute;box-sizing:border-box;left:calc(var(--u)*-14);top:0;width:calc(var(--u)*14);height:100%;background:#ffffff39;border:1px solid #fff6;-webkit-backface-visibility:hidden;backface-visibility:hidden}
.st{top:calc(var(--d)/-2);transform:rotateX(90deg)}.sb{bottom:calc(var(--d)/-2);transform:rotateX(-90deg)}
.lid{top:0;bottom:0;left:calc(var(--u)*14);width:calc(var(--u)*128);transform-style:preserve-3d;transform-origin:calc(var(--u)*-7) 50%;transform:rotateY(0) translateZ(calc(var(--d)/2));transition:transform var(--t) steps(var(--n))}
.open .lid{transform:rotateY(-180deg) translateZ(calc(var(--d)/2))}
.front{cursor:pointer}
.front:after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,#fff0 28%,#fff4 37%,#fff0 45%,#fff0 68%,#fff2 73%,#fff0 80%)}
.in{transform:rotateY(180deg)}
.art{width:calc(var(--u)*120);height:calc(var(--u)*120);top:calc(var(--u)*2.5)}
.front .art{left:0;top:calc(var(--u)*1);width:calc(var(--u)*127);height:calc(var(--u)*123);object-fit:cover}.in .art{left:calc(var(--u)*4)}
.bk{cursor:pointer;box-shadow:1px 2px 6px #000a}
.clip{width:calc(var(--u)*13);height:calc(var(--u)*6);background:#fff5;border:1px solid #fffc;border-radius:0 0 99px 99px;top:0;pointer-events:none}
.clip.b{top:auto;bottom:0;border-radius:99px 99px 0 0}
.float{position:absolute;transform:translate(-50%,-50%);white-space:nowrap;z-index:6}
button{font:inherit;background:#c0c0c0;padding:4px 10px;border:2px solid;border-color:#fff #404040 #404040 #fff;cursor:pointer;color:#000;box-shadow:2px 2px 0 #0007}
button:active{border-color:#404040 #fff #fff #404040}
button:disabled{color:#808080}
button:focus-visible{outline:1px dotted #000;outline-offset:-5px}
.read{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;visibility:hidden;z-index:2}
.live .case{transition:none!important}
.reading .read{visibility:visible}
.spread{position:relative;display:flex;width:88%;aspect-ratio:2/1;perspective:1400px}
.pg{width:50%;height:100%;cursor:zoom-in}.pg:not([src]){visibility:hidden}
.leaf{position:absolute;top:0;width:50%;height:100%;transition:transform .34s steps(3)}
.foc{--t:.5s;--n:4;position:absolute;inset:0;z-index:4;visibility:hidden;background:#0000;transition:visibility 0s var(--t),background var(--t) steps(var(--n))}
.focus .foc{visibility:visible;transition:background var(--t) steps(var(--n))}
.big{position:absolute;left:50%;top:47%;height:82%;transform:translate(-50%,-190%);transition:transform var(--t) steps(var(--n))}
.focus .big{transform:translate(-50%,-50%)}
.float,a.float{text-transform:uppercase;touch-action:manipulation}
@media (pointer:coarse){button.float,a.float{min-height:40px;display:flex;align-items:center}}
.narrow .stage{aspect-ratio:1}.narrow .case{top:calc(var(--u)*87)}
.narrow .read{align-items:flex-start;padding-top:2%;box-sizing:border-box}.narrow .spread{width:84%;aspect-ratio:1}.narrow .pg.l{display:none}.narrow .pg{width:100%}
.narrow .big{height:64%;top:40%}
.narrow .foc .back{top:93%!important}
.narrow .foc a:nth-of-type(1){left:19%!important;top:81%!important}
.narrow .foc a:nth-of-type(2){left:50%!important;top:81%!important}
.narrow .foc a:nth-of-type(3){left:81%!important;top:81%!important}
a.float{text-decoration:none;background:#c0c0c0;color:#000;padding:4px 10px;border:2px solid;border-color:#fff #404040 #404040 #fff;box-shadow:2px 2px 0 #0007}
.fly{position:absolute;z-index:4;pointer-events:none}
.zoom{position:absolute;inset:0;overflow:auto;background:#0000FF;display:none;cursor:zoom-out;z-index:8}
.zoom img{width:100%;min-width:600px;margin:auto}

.disc{transition-duration:.83s}
.big{transition-duration:.5s}
.foc{--t:.5s}
.foc .float{visibility:hidden}
.locked .foc .float{visibility:visible}
`;
window.mountCD=function(el,o={}){
const base=o.base||'assets/',fps=o.fps||8,R=el.shadowRoot||el.attachShadow({mode:'open'});
const src=n=>base+n+'.webp',pg=n=>src('p'+String(n).padStart(2,'0'));
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const img=(n,c,alt)=>`<img class="${c}" src="${src(n)}" alt="${alt}">`;
const clips=[['14',''],['96',''],['14','b'],['96','b']].map(c=>`<i class="clip ${c[1]}" style="left:calc(var(--u)*${c[0]})"></i>`).join('');
const spine=`style="background-image:url('${src('back')}')"`;
R.innerHTML=`<style>${CSS}.card,.il,.ir{background-image:url('${src('tray')}')}${still?'*{transition:none!important;animation:none!important}':''}</style>
<div class="w" style="--t:.83s;--n:${Math.max(2,Math.round(.83*fps))}">
<div class="stage"><div class="u"><div class="case">
<div class="f tray"><i class="card mid"></i><i class="ring"></i><i class="strip"></i><i class="hub"></i>
<i class="plate" style="right:1%;top:3%"></i><i class="plate" style="left:13%;bottom:3%"></i></div>
${img('disc','disc','CD')}
<div class="f rear">${img('back','','Back cover')}</div>
<i class="side sl" ${spine}></i><i class="side sr" ${spine}></i><i class="il"></i><i class="ir"></i><i class="edge el"></i><i class="edge er"></i><i class="side st"></i><i class="side sb"></i>
<div class="lid"><i class="hinge"></i><div class="f front">${img('front','art','Front cover')}</div>
<div class="f in">${img('inside','art','Back of front cover')}<img class="art bk" src="${pg(1)}" alt="Booklet">${clips}</div></div>
</div></div>
<div class="read"><div class="spread"><img class="pg l" alt=""><img class="pg r" alt=""></div></div>
<div class="foc">${img('disc','big','CD')}<a class="float" style="left:12%;top:32%" href="https://open.spotify.com/album/59w9vKzetv3ntz1UGOeWDn" target="_blank" rel="noopener">SPOTIFY</a><a class="float" style="left:88%;top:32%" href="https://music.apple.com/ro/album/capeesh/6822263254" target="_blank" rel="noopener">APPLE</a><a class="float" style="left:88%;top:68%" href="https://music.youtube.com/playlist?list=OLAK5uy_lVVKe2bY_EBzarhXGAYn4YzCFuzkqvzL4" target="_blank" rel="noopener">YOUTUBE</a><button class="float back" style="left:50%;top:95%">Put CD back</button></div><div class="acts"></div><div class="zoom"><img alt="Zoomed page"></div></div>
</div>`;
const $=s=>R.querySelector(s),w=$('.w'),stage=$('.stage'),box=$('.case'),acts=$('.acts'),L=$('.l'),Rt=$('.r'),bk=$('.bk'),zoom=$('.zoom');
const has=c=>w.classList.contains(c),wait=ms=>new Promise(r=>setTimeout(r,still?0:ms));
let ry=-20,v=0,busy=false,dragged=false,narrow=false,held=false,last=0;
let V;
function views(){v=0;if(narrow)V=Array.from({length:24},(_,i)=>[0,i+1]);
 else{V=[[0,1]];for(let i=2;i<24;i+=2)V.push([i,i+1]);V.push([24,0])}}
views();
function pose(){box.style.transform=has('open')?`translateX(calc(var(--u)*64)) rotateX(10deg)`:`${narrow?'scale3d(1.4,1.4,1.4) ':''}rotateX(-8deg) rotateY(${ry}deg)`}
const set=(e,n)=>n?e.src=pg(n):e.removeAttribute('src');
const show=()=>{set(L,V[v][0]);set(Rt,V[v][1])};
function rect(e){const a=e.getBoundingClientRect(),s=stage.getBoundingClientRect();
 return{left:a.left-s.left+'px',top:a.top-s.top+'px',width:a.width+'px',height:a.height+'px'}}
/* booklet slides from under the clips, then comes up to the viewer */
async function fly(back){
 const a=rect(bk),b=rect(Rt),mid={...a,left:parseFloat(a.left)+parseFloat(a.width)*.55+'px'};
 const f=document.createElement('img');f.className='fly';f.src=pg(1);stage.append(f);
 const keys=back?[b,mid,a]:[a,mid,b],ms=still?0:1200;
 const an=f.animate(keys.map((k,i)=>({...k,easing:`steps(${Math.max(2,Math.round(.6*fps))})`,offset:i/2})),{duration:ms,fill:'forwards'});
 await an.finished;return f;
}
async function openBook(){
 v=0;show();bk.style.visibility='hidden';const f=await fly(false);w.classList.add('reading');await wait(170);f.remove();
}
async function closeBook(){
 zoom.style.display='';v=0;show();await wait(170);w.classList.remove('reading');
 const f=await fly(true);f.remove();bk.style.visibility='';
}
async function flip(d){
 if(!V[v+d])return;if(narrow){v+=d;show();return}
 const next=V[v+d],fwd=d>0,leaf=document.createElement('img'),a=fwd?90:-90;
 const half=(left,origin)=>{leaf.style.left=left;leaf.style.transformOrigin=origin};
 leaf.className='leaf';leaf.src=pg(V[v][fwd?1:0]);half(fwd?'50%':'0',fwd?'0 50%':'100% 50%');
 $('.spread').append(leaf);set(fwd?Rt:L,next[fwd?1:0]);
 leaf.offsetWidth;leaf.style.transform=`rotateY(${-a}deg)`;await wait(340);
 leaf.style.transition='none';leaf.src=pg(next[fwd?0:1]);half(fwd?'0':'50%',fwd?'100% 50%':'0 50%');
 leaf.style.transform=`rotateY(${a}deg)`;leaf.offsetWidth;leaf.style.transition='';leaf.style.transform='none';
 await wait(340);v+=d;leaf.remove();show();
}
const act={
 open:async()=>{ry=((ry+180)%360+360)%360-180;w.classList.add('live');pose();box.offsetWidth;w.classList.remove('live');w.classList.add('open');pose();await wait(830)},
 close:async()=>{w.classList.remove('out-d');await wait(400);w.classList.remove('open');ry=-20;pose();await wait(830)},
 take:async()=>{w.classList.add('out-d');el.dispatchEvent(new CustomEvent('cd:disc',{bubbles:true}));await wait(830);await wait(500);w.classList.add('focus');await wait(500);w.classList.add('locked')},
 put:async()=>{w.classList.remove('locked');w.classList.remove('focus');await wait(500);w.classList.remove('out-d');await wait(830)},
 book:openBook,shut:closeBook,prev:()=>flip(-1),next:()=>flip(1)
};
async function run(k){
 if(busy)return;busy=true;w.classList.remove('live');last=Date.now();acts.replaceChildren();
 try{await act[k]()}finally{busy=false;ui()}
}
function btn(to,t,k,x,y,off){const b=document.createElement('button');b.textContent=t;b.disabled=!!off;b.onclick=()=>run(k);
 if(x!=null){b.className='float';b.style.left=x+'%';b.style.top=y+'%'}to.append(b)}
function ui(){
 acts.replaceChildren();const n=narrow;
 if(has('reading')){btn(acts,'◀\uFE0E','prev',n?14:4,n?93:50,v===0);btn(acts,'▶\uFE0E','next',n?86:96,n?93:50,v===V.length-1);btn(acts,'Put booklet back','shut',50,93)}
 else if(has('out-d'));
 else if(has('open')){btn(acts,'Read booklet','book',n?50:26,n?84:90);btn(acts,'Close case','close',n?25:50,n?16:7);btn(acts,'TAKE OUT CD','take',n?72:84,n?16:12)}
 else{btn(acts,'Open case','open',n?50:83,n?92:35)}
}
new ResizeObserver(()=>{const c=stage.clientWidth,n=c<520;if(!c||n===narrow)return;narrow=n;w.classList.toggle('narrow',n);
 views();if(has('reading'))show();pose();if(!busy)ui()}).observe(stage);
/* swipe to turn pages */
let sx=null;const rd=$('.read');
rd.onpointerdown=e=>{sx=e.clientX};
rd.onpointerup=e=>{if(sx===null)return;const dx=e.clientX-sx;sx=null;if(Math.abs(dx)>40){dragged=true;run(dx<0?'next':'prev')}};
const tap=(s,k,ok)=>$(s).onclick=()=>{if(!dragged&&ok())run(k)};
$('.back').onclick=()=>run('put');
tap('.front','open',()=>!has('open'));tap('.bk','book',()=>has('open'));
tap('.disc','take',()=>has('open')&&!has('out-d'));
/* drag the closed case to look at the spines */
stage.onpointerdown=e=>{dragged=false;if(has('open')||busy||e.target.closest('button'))return;
 const x=e.clientX;let start=ry;
 const move=m=>{const dx=m.clientX-x;if(Math.abs(dx)>6)dragged=true;if(dragged){if(!held){held=true;start=ry}w.classList.add('live');ry=start+dx*.6;pose()}};
 const up=()=>{if(held)last=Date.now();held=false;removeEventListener('pointermove',move);removeEventListener('pointerup',up);removeEventListener('pointercancel',up)};
 addEventListener('pointermove',move);addEventListener('pointerup',up);addEventListener('pointercancel',up)};
[L,Rt].forEach(p=>p.onclick=()=>{if(busy||dragged||!p.src)return;zoom.firstElementChild.src=p.src;zoom.style.display='flex';zoom.scrollTo(0,0)});
zoom.onclick=()=>zoom.style.display='';
pose();ui();
if(!still){const spin=setInterval(()=>{
 if(!el.isConnected){clearInterval(spin);return} /* fereastra inchisa */
 if(has('open')||busy||held||Date.now()-last<500)return;
 w.classList.add('live');ry=(ry+2)%360;pose();
},Math.round(1000/fps))}
};
})();
