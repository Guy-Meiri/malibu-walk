window.art={"birds":"assets/birds-2c32b721105b69dd.webp","bunny":"assets/bunny-176765556a134b53.webp","coast":"assets/coast-78b2fe84cd1d0e3c.webp","companions":"assets/companions-10087b0927834e47.webp","cottages":"assets/cottages-286c3b259b501e68.webp","cove":"assets/cove-717f6266f286d737.webp","details":"assets/details-f44e5e825e3fad0d.webp","extras":"assets/extras-0d6fd439d1f77c22.webp","friends":"assets/friends-f50a07c83542253e.webp","garden":"assets/garden-b0a68903adb03711.webp","horizon":"assets/horizon-2aa2ad82ac8ea73f.webp","house":"assets/house-085de1c4bffe31af.webp","kittens":"assets/kittens-15724105b9c6b474.webp","palms":"assets/palms-51d3fc2022072255.webp","pond":"assets/pond-823f4bc12d0445fc.webp","swan":"assets/swan-8119470539105740.webp","trail":"assets/trail-ac8db3e72433a927.webp","vans":"assets/vans-b611e6f36358c16c.webp","wild":"assets/wild-656fdd89567f6bdc.webp"};window.ambience=["assets/surf-99f1597835185f85.mp3","assets/chirps-fb35b99b30a06e17.mp3"];
(()=>{var pd=Object.defineProperty;var md=(i,t,e)=>t in i?pd(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var pe=(i,t)=>()=>(i&&(t=i(i=0)),t);var Ti=(i,t,e)=>md(i,typeof t!="symbol"?t+"":t,e);var _r,Fo=pe(()=>{_r=class{constructor(){Ti(this,"setting",10);Ti(this,"rate",1);Ti(this,"elapsed",0);Ti(this,"travel",0);Ti(this,"strides",0);Ti(this,"cues",new WeakMap)}change(t){this.setting=Math.max(4,Math.min(30,this.setting+t))}get kmh(){return 1.3*3.6*this.setting/10}cue(t,e,n,s=!1){let r=this.cues.get(t);if(r!==void 0)return e+(this.elapsed-r);let o=this.travel-e;if(s&&o<-n)return this.travel;let a=s?(o+n)/this.rate-n:o/this.rate;return a>=-n&&this.cues.set(t,this.elapsed-a),e+a}advance(t){let e=this.setting/10,n=this.rate,s=.25;this.rate=e+(n-e)*Math.exp(-t/s),this.travel+=e*t+(n-this.rate)*s,this.strides+=t*Math.pow(.5*(n+this.rate),.4),this.elapsed+=t}}});function xd(i,t,[e,n]){let s=i.createBufferSource();s.buffer=e,s.loop=!0,s.connect(t),s.start();let r=[],o;function a(c){if(i.state==="closed")return;r.length||(r=[...gd]);let l=Math.floor(Math.random()*r.length);r[l]===o&&(l=(l+1)%r.length),[o]=r.splice(l,1);let[h,u]=o,f=i.currentTime+c,p=f+u-h,g=i.createBufferSource(),y=i.createGain();g.buffer=n;let m=1.1+Math.random()*.35;y.gain.setValueAtTime(0,f),y.gain.linearRampToValueAtTime(m,f+.13),y.gain.setValueAtTime(m,p-.26),y.gain.linearRampToValueAtTime(0,p),g.connect(y).connect(t),g.onended=()=>a(3+Math.random()*6),g.start(f,h,u-h)}a(.75)}async function vd(i,t){let e=await fetch(t);if(!e.ok)throw Error("Could not load beach audio");return i.decodeAudioData(await e.arrayBuffer())}function vl(i,t){let e,n,s=!1,r=!1,o=!1,a;function c(){clearTimeout(a),e?.close(),e=n=null,s=r=!1,i.removeAttribute("aria-busy"),i.setAttribute("aria-pressed","false"),t.textContent="Sound unavailable. Tap the speaker to retry."}function l(){if(clearTimeout(a),!e)return;let u=e.currentTime,f=n.gain;if(f.cancelScheduledValues(u),r&&!o&&!document.hidden){let p=e;p.resume().catch(()=>{p===e&&c()}),s&&f.setTargetAtTime(1,u,.14)}else document.hidden||!s?(f.setValueAtTime(0,u),e.suspend()):(f.setTargetAtTime(0,u,.025),a=setTimeout(()=>e.suspend(),160))}function h(){if(r=!r,t.textContent="",i.setAttribute("aria-pressed",String(r)),!e){try{let f=window.AudioContext||window.webkitAudioContext;e=new f,n=e.createGain(),n.gain.value=0,n.connect(e.destination)}catch{return c()}i.setAttribute("aria-busy","true");let u=e;Promise.all(window.ambience.map(f=>vd(u,f))).then(f=>{u===e&&(xd(e,n,f),s=!0,i.removeAttribute("aria-busy"),l())}).catch(()=>{u===e&&c()})}l()}return document.addEventListener("visibilitychange",l),{toggle:h,setPaused(u){o=u,l()}}}var gd,_l=pe(()=>{gd=[[.22,3.25],[4.1,7.6],[7.85,10.3],[10.5,14.95],[15.6,18.9],[19.3,23.85]]});var Ml,yl=pe(()=>{Ml=`/* The whole corner is a touch target, including the space around the dial. */
#pace {
  --inset-top: calc(18px + env(safe-area-inset-top, 0px));
  --inset-right: max(14px, env(safe-area-inset-right, 0px));
  position: fixed;
  z-index: 2;
  top: 0;
  right: 0;
  color: #264862;
  font: 600 15px/1.1 ui-rounded, "SF Pro Rounded", system-ui, sans-serif;
  font-variant-numeric: tabular-nums;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
}
#pace button {
  appearance: none;
  border: 0;
  padding: 0;
  color: inherit;
  cursor: pointer;
  display: grid;
  place-items: center;
  touch-action: manipulation;
  background: transparent;
}
#pace svg {display: block; pointer-events: none}
#pace button:focus-visible {outline: 3px solid #28688d; outline-offset: 2px}
#pace #pace-toggle {
  padding: var(--inset-top) var(--inset-right) 12px 12px;
  border-radius: 0;
}
#pace-toggle span, #pace-steps {
  border: 1px solid #ffffffdc;
  border-radius: 999px;
  background: rgba(255,253,250,.93);
  box-shadow: 0 4px 18px #24446a22, 0 1px 3px #24446a21;
}
#pace-toggle span {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  transition: opacity .28s, transform .18s;
}
#pace-toggle[aria-expanded="false"]:not(:focus-visible) span {opacity: 0}
#pace-toggle[aria-expanded="false"] .close,
#pace[data-preview] .close,
#pace:not([data-preview]) #pace-toggle[aria-expanded="true"] .dial {display:none}
#pace-toggle:active span {transform: scale(.94)}
#pace-steps:not([hidden]) {
  display: flex;
  align-items: center;
  position: absolute;
  top: calc(var(--inset-top) + 23px);
  right: calc(var(--inset-right) + 55px);
  padding: 5px;
  transform: translateY(-50%);
  animation: show-pace .17s ease-out;
}
#pace-steps button {
  border-radius: 50%;
  width: 48px;
  height: 48px;
  background: #d6f2f2;
  color: #245669;
  transition: transform .12s, opacity .12s;
}
#pace-steps #pace-up {background: #ffdae7; color: #8c3959}
#pace-steps #pace-audio {
  margin-left: 6px;
  background: #eee6fa;
  color: #654d85;
}
#pace-steps #pace-audio[aria-pressed="true"] {background: #795b9b; color: #fff}
#pace-audio[aria-pressed="false"] .audible,
#pace-audio[aria-pressed="true"] .muted {display: none}
#pace-audio[aria-busy="true"] {opacity: .7}
#pace-message:not(:empty) {
  position: absolute;
  top: 100%;
  right: var(--inset-right);
  width: max-content;
  max-width: 70vw;
  padding: 10px 16px;
  border-radius: 16px;
  background: #fffdfaf5;
  font-size: 13px;
}
#pace-steps[hidden] + #pace-message {display: none}
#pace-steps button:active {transform: scale(.92)}
#pace-steps button[aria-disabled="true"] {opacity: .42; cursor: default}
#pace-steps output {width: 98px; text-align: center; cursor: default; white-space: nowrap}
#pace-steps strong {font-weight: 700; font-size: 19px}
#pace-steps small {font-size: 12px; font-weight: 600}
#pace-mph {display: block; font-size: 12px; color: #54697b; margin-top: 2px}
@keyframes show-pace {
  from {opacity: 0; transform: translate(6px,-50%)}
}
@media (max-width: 350px) {
  #pace-steps output {width: 80px}
  #pace-steps button {width: 44px; height: 44px}
}
@media (prefers-reduced-motion: reduce) {
  #pace-steps:not([hidden]) {animation: none}
  #pace button, #pace-toggle span {transition: none}
}
`});function Vs(i){return`<svg class="${i}" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" stroke-width="${i==="dial"||i==="speaker"?1.8:2.4}"
    stroke-linecap="round" stroke-linejoin="round">${bd[i]}</svg>`}function bl(i,t,e){let n=document.createElement("style");n.textContent=Ml,document.head.append(n);let s=document.createElement("div");s.id="pace",s.innerHTML=`
    <button id="pace-toggle" aria-label="Speed and sound controls" aria-controls="pace-steps" aria-expanded="false">
      <span>${Vs("dial")}${Vs("close")}</span>
    </button>
    <div id="pace-steps" role="group" aria-label="Walking speed and sound" hidden>
      <button id="pace-down" aria-label="Decrease speed">${Vs("minus")}</button>
      <output aria-live="polite" aria-atomic="true">
        <strong id="pace-kmh"></strong> <small>km/h</small>
        <span id="pace-mph"></span>
      </output>
      <button id="pace-up" aria-label="Increase speed">${Vs("plus")}</button>
      <button id="pace-audio" aria-label="Waves and birdsong" aria-pressed="false" aria-keyshortcuts="M">${Vs("speaker")}</button>
    </div>
    <div id="pace-message" role="status"></div>`,document.body.append(s);let r=_=>document.getElementById("pace-"+_),o=r("toggle"),a=r("steps"),c=r("down"),l=r("up"),h=r("audio"),u=vl(h,r("message")),f=()=>u.setPaused(e()),p,g,y,m,d=!1;function b(){r("kmh").textContent=t.kmh.toFixed(1),r("mph").textContent=(t.kmh/1.609344).toFixed(1)+" mph",c.setAttribute("aria-disabled",String(t.setting===4)),l.setAttribute("aria-disabled",String(t.setting===30))}function M(){clearTimeout(y),y=null}function v(){clearTimeout(m),clearTimeout(p),d=!1,s.removeAttribute("data-preview"),M(),a.hidden=!0,o.setAttribute("aria-expanded","false"),o.setAttribute("aria-label","Speed and sound controls")}function T(){a.hidden=!1,o.setAttribute("aria-expanded","true"),s.toggleAttribute("data-preview",d),o.setAttribute("aria-label",d?"Keep controls open":"Close controls"),S()}function S(){clearTimeout(p),p=setTimeout(()=>{!s.querySelector(":focus-visible")&&!y&&v()},5e3)}function A(_){t.change(_),b(),T()}b(),o.addEventListener("pointerenter",_=>{_.pointerType==="mouse"&&a.hidden&&(d=!0,T())}),s.addEventListener("pointerenter",()=>clearTimeout(m)),s.addEventListener("pointerleave",()=>{d&&(m=setTimeout(()=>{d&&!y&&!s.querySelector(":focus-visible")&&v()},320))}),s.addEventListener("pointermove",()=>{a.hidden||S()}),o.addEventListener("click",_=>{_.detail&&o.blur(),a.hidden||d?(d=!1,T()):v()}),h.addEventListener("click",_=>{_.detail&&h.blur(),u.toggle(),T()});for(let[_,x]of[[c,-1],[l,1]]){let P=!1;_.addEventListener("pointerdown",w=>{if(!w.isPrimary||w.button!==0)return;P=!1,M(),_.setPointerCapture(w.pointerId),T();function C(){P=!0,A(x),_.getAttribute("aria-disabled")!=="true"&&(y=setTimeout(C,145))}y=setTimeout(C,420)});for(let w of["pointerup","pointercancel","lostpointercapture"])_.addEventListener(w,M);_.addEventListener("click",w=>{w.detail&&_.blur(),(!P||!w.detail)&&A(x),P=!1}),_.addEventListener("contextmenu",w=>w.preventDefault())}window.addEventListener("blur",M),s.addEventListener("focusout",()=>{a.hidden||S()}),i.addEventListener("click",()=>a.hidden?f():v()),document.addEventListener("keydown",_=>{_.ctrlKey||_.altKey||_.metaKey||(_.key==="ArrowUp"||_.key==="ArrowDown"?(_.preventDefault(),A(_.key==="ArrowUp"?1:-1)):_.key==="Escape"&&!a.hidden?(s.contains(document.activeElement)&&o.focus({preventScroll:!0}),v()):_.key===" "&&!s.contains(document.activeElement)?(_.preventDefault(),_.repeat||f()):_.key.toLowerCase()==="m"&&!_.repeat?(u.toggle(),T()):_.key.toLowerCase()==="f"&&!_.repeat&&(document.fullscreenElement?document.exitFullscreen?.():document.body.requestFullscreen?.()))});function R(){document.body.classList.remove("hide"),clearTimeout(g),g=setTimeout(()=>document.body.classList.add("hide"),2e3)}document.addEventListener("pointermove",R),document.addEventListener("pointerdown",R),R()}var bd,Sl=pe(()=>{Fo();_l();yl();bd={dial:'<path d="M4 19a10 10 0 1 1 16 0H4Z M5.2 12.1l1.3.4M8 7.5l.8 1.2M13 6l-.2 1.5M19 12l-1.3.4"/><path d="M12 15.2l4.3-6.1" stroke="#ce567b" stroke-width="2.2"/><circle cx="12" cy="15.2" r="1.5" fill="currentColor" stroke="none"/>',close:'<path d="M6.5 6.5l11 11m0-11-11 11"/>',speaker:'<path d="M3 9h4l5-4v14l-5-4H3z"/><path class="audible" d="M16 8.5a5.4 5.4 0 0 1 0 7M19 5.5a9.5 9.5 0 0 1 0 13"/><path class="muted" d="m16.5 9.5 5 5m0-5-5 5"/>',minus:'<path d="M5 12h14"/>',plus:'<path d="M5 12h14M12 5v14"/>'}});function Sd(i){let t=i|0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function wl(i){return t=>Sd((i^Math.imul(t,2654435761))>>>0)}var Tl=pe(()=>{});var yr,El,Oo,zn,Ei=pe(()=>{yr=192.48000000000002,El=42,Oo=72,zn=Oo+9});function st(i,t,e){let n=Le((e-i)/(t-i));return n*n*(3-2*n)}function Al(i,t,e,n,s,r,o){let a=fn[i],c=Math.sign(n),l=s?-1:1,h=t*a.stride,u=M=>M/a.period+.027*br(M*2.45+e)+.013*br(M*4.81),f=o?o.brake+.76:1/0,p=o?f+.69+o.hold:1/0,g=o?u(o.brake):1/0,y=Number.isFinite(p)?u(p+1.32):1/0,m=M=>M<=-.4?0:M>=.4?M:(M+.4)**2/1.6,d=M=>M<=g-.4?M:g-m(g-M)+m(M-y);function b(M){let v=d(M)*h,T=v-e,S=1-st(.3,.87,wd(n)),A=a.back[0]>0?.162:.111,R=h*4.24/a.period-v,_=c*ue(.17*(Math.tanh(1.33*R)-1),.112+A*Math.tanh(1.18*R),S);return{x:r(-T)+n+_,z:T}}return function(v){let T=u(v),S=b(T),A=Mr*(T+a.phase),R=o?Le(d(T+.5)-d(T-.5)):1,_=o?st(0,.69,v-f)-st(0,.58,v-p):0,x=-R*Gs(A-1.77),P=-R*Gs(A+a.lag*Mr-1.84),w=-R*.009*Gs(A*2-.99)+.018*_,C=-R*.007*Gs((A+a.lag*Mr)*2-1.11)-.276*_,I=[];for(let N=0;N<2;N++){let[F,z,U]=N?a.back:a.front;for(let O=0;O<2;O++){let q=O?1:-1,Y=T+a.phase+.5*O+N*a.lag,J=Y-Math.floor(Y),nt=a.stance+.012*N,B=Le((J-nt)/(1-nt)),X=B*B*B*(10+B*(-15+B*6)),$=T-J+nt*.5,tt=b($),at=b($+1),ct=N&&o?st(.14*O,.14*O+.29,v-f+.07)-st(.25-.14*O,.54-.14*O,v-p):0,pt=o?Le((at.z-tt.z)/h):1,Tt=16*B*B*(1-B)*(1-B)*pt,ut=4*ct*(1-ct)*.68,Rt=Tt+ut,V=t*a.clearance*(1-.15*N)*(Tt*(1.18-.36*B)+ut),Xt=l*(ue(tt.x,at.x,X)-S.x)+t*(F+q*(z+.004*Rt+.048*ct)),Et=ue(tt.z,at.z,X)-S.z+t*(U+.21*ct),Nt=N?P:x,Mt=t*(F+q*(z+N*.047*_)+.012*Nt+(N?0:Math.sign(a.back[0])*.035*_)),kt=t*((N?.431:.449)+(N?C:w)-q*Nt*.006),Ct=t*(U-.024+.022*R*Gs(Mr*(J-.032))+(N?.068:-.053)*_);I.push({x:Xt,y:V,z:Et,jointX:Mt,jointY:kt,jointZ:Ct,hind:N,lateral:q,f:J,q:B,arc:Rt,sit:_,planted:Rt===0})}}return{...S,feet:I,angle:A,roll:x,pelvis:P,lift:w,hipLift:C,motion:R,sit:_}}}function Cl(i,t,e=!1){let n=e?[[-1.62,.365,.255],[-.91,.46,.293]]:[[-1.71,.435,.282],[-.94,.538,.303]],s=0,r=0,o=0,a=0,c=0,l=0,h=0,u=0,f=0,p=0,g=0;for(let[y,m,d]of n){let b=i-y,M=.132,v=.163,T=Le(b/d),S=b-d,A=m/(d+.5*(M+v)),R=b<=0?.5*A*M*Le(1+b/M)**2:b<d?A*(.5*M+b):m-.5*A*v*(1-Le(S/v))**2,_=4*T*(1-T);s+=R,r+=m*st(-.141,d,b),o+=m*st(d*.19,d+.084,b);let x=Le((b+.141)/(d+.141)),P=Le(b/(d+.105));a+=.205*t*br(Bo*x)**1.27*(1.23-.46*x),c+=.209*t*br(Bo*P)**1.23,l+=.5*9.81*d*d*T*(1-T);let w=st(-.32,-.147,b)*(1-st(-.147,.024,b)),C=st(-.01,.075,S)*(1-st(.075,.284,S));h+=w*.88+C,u+=st(-.127,.121,b)*(1-st(-.072,.175,S)),f+=.165*st(-.15,.01,b)-.372*st(.01,d,b)+.207*st(0,.197,S),p+=1.06*st(-.154,.128,b)*(1-st(.008,.255,S))-.072*Math.sin(25*zo(0,S))*Math.exp(-7*zo(0,S)),g+=st(-.075,.007,b)*(1-st(-.008,.1,S))}return{distance:s,fore:r-s,hind:o-s,foreLift:a,hindLift:c,up:l,crouch:h,reach:u,pitch:f,ears:p,load:g}}var br,Gs,Bo,wd,Td,zo,Le,ue,Mr,fn,on=pe(()=>{({sin:br,cos:Gs,PI:Bo,abs:wd,min:Td,max:zo}=Math),Le=i=>Td(1,zo(0,i)),ue=(i,t,e)=>i+(t-i)*e;Mr=2*Bo,fn={birman:{period:.666,stride:.39,stance:.651,lag:.198,clearance:.051,front:[-.036,.096,.055],back:[.08,.094,-.372],phase:.23},marmalade:{period:.577,stride:.401,stance:.642,lag:.182,clearance:.059,front:[-.039,.092,.056],back:[.083,.091,-.373],phase:.44},tuxedo:{period:.617,stride:.39,stance:.644,lag:.183,clearance:.057,front:[-.036,.094,.054],back:[.086,.09,-.375],phase:.68},daisy:{period:.636,stride:.394,stance:.65,lag:.19,clearance:.056,front:[-.031,.095,.054],back:[.079,.089,-.376],phase:.39},beagle:{period:.682,stride:.401,stance:.637,lag:.196,clearance:.058,front:[.047,.099,.06],back:[-.127,.101,-.392],phase:.34},ragdoll:{period:.65,stride:.396,stance:.659,lag:.184,clearance:.055,front:[-.038,.093,.052],back:[.092,.09,-.37],phase:.38},calico:{period:.587,stride:.398,stance:.642,lag:.192,clearance:.064,front:[-.034,.089,.054],back:[.093,.089,-.371],phase:.21},honey:{period:.718,stride:.401,stance:.653,lag:.207,clearance:.054,front:[.044,.102,.058],back:[-.106,.1,-.385],phase:.42},silver:{period:.624,stride:.395,stance:.646,lag:.191,clearance:.061,front:[-.034,.091,.054],back:[.089,.088,-.371],phase:.17},dog:{period:.736,stride:.405,stance:.649,lag:.204,clearance:.052,front:[.045,.099,.057],back:[-.108,.098,-.386],phase:.13},tabby:{period:.602,stride:.408,stance:.651,lag:.186,clearance:.058,front:[-.033,.085,.055],back:[.081,.087,-.364],phase:.53},apricot:{period:.677,stride:.399,stance:.646,lag:.218,clearance:.054,front:[.044,.096,.057],back:[-.104,.096,-.39],phase:.31}}});function si(i,t,e){let n=[],s;return()=>{if(!n.length){n.push(...t);for(let o=n.length-1;o>0;o--){let a=Math.floor(i()*(o+1));[n[o],n[a]]=[n[a],n[o]]}let r=n.length-1;if(n[r]===s&&([n[0],n[r]]=[n[r],n[0]]),e)for(let o=r;o>=0;o--){let a=o===r?s:n[o+1];if(!a||e[n[o]]!==a)continue;let c=n.findIndex((l,h)=>h!==r&&!e[l]&&n[h-1]!==a&&n[h+1]!==a);[n[o],n[c]]=[n[c],n[o]]}}return s=n.pop()}}function*Ad(i,t){let e=i(582016),n=si(e,Object.keys(fn),{honey:"dog",dog:"honey",silver:"tabby",tabby:"silver"}),s=si(e,["corgi","snow","sleep","cream","ginger"]),r=i(131377),o=1+Math.floor(6*r()),a=si(i(438109),["double","patient","quick"]),c=si(e,["bluebird","macaw","gull"]),l=i(65071),h=i(52149),u=i(41577),f=i(34629),p=si(h,["pass","pass","sit","resume","pass","resume","pass"]),g=si(u,["cross","leave","cross","stay","leave","cross","cross"]),y=f()<.42,m=-1/0,d=-1/0,b="";function M(x){return x&&x!==b?x:b!=="gull"&&l()<.81?"gull":b==="macaw"?"bluebird":b==="bluebird"?"macaw":l()<.56?"bluebird":"macaw"}let v=2.65+4.25*e(),T=e()<.5?1:-1,S=0,A=1+Math.floor(3*e()),R=e()<.57?1:2,_=1+Math.floor(3*e());for(;;){let x=S===A?s():n();fn[x]?S++:(S=0,A=e()<.52?2:3);let P=fn[x]?.39+.49*e():x==="cream"?1.25:x==="ginger"?.61:1.08+.2*e();!fn[x]&&--o===0&&(x="playmates",o=6+Math.floor(5*r()));let w=T*(x==="playmates"?.67:P),C=Ed[x]*(.935+.113*e()),I=fn[x],N=I?4.38+4.24*C*I.stride/I.period:x==="cream"?3.65:4.5,F=v*t+N,z=x==="cream"||I?.back[0]>0?w<0:w>0,U=--_===0,O=U?18.4+2.1*e():13.6+3.65*e(),q=U?(v+O*.5)*t+5.15:null;U&&(_=5+Math.floor(3*e()));let Y=!U&&--R===0?c():null,J=Y?{kind:M(Y),when:v+O*(.43+.12*e()),mirror:e()<.5,seed:e()}:null;if(Y)R=e()<.8?2:3;else if(!U&&v-m>32&&(l()<.61||m===-1/0||v-d>31)){let B=M();J={kind:B,when:v+O*(.39+.063*l()),mirror:B==="gull"||l()<.5,seed:l(),shore:!0},m=v}if(J){b=J.kind,d=J.when;let B=g();B!=="cross"&&(J.post=Math.round((J.when*t+7.55)/2.16)*2.16,J.depart=B==="leave"?1.45+u()*1.66:1/0)}let nt={flip:z,when:v,shorter:e()<.48};if(x==="ginger"&&(nt.play=a()),x==="playmates"&&(nt.leftFirst=r()<.5,nt.silverLeft=r()<.5),I){let B=p();B!=="pass"&&(nt.rest={brake:1.21+h()*.49,hold:B==="sit"?1/0:.78+h()*.78})}yield{key:x,H:C,s0:F,x0:w,options:nt,flight:J,pond:q,swan:U&&y},U&&(y=!y),e()<.71&&(T=-T),v+=O}}function Rl(i,t){let e=Ad(i,t),n=i(123116),s=i(7219),r=si(n,["peach","lilac","lemon","rose"]),o=si(i(162853),["shell","dolphin","sunset","hibiscus","wave"]),a=["ice","surf","surfboards","skateboard","bike","fountain","frog","arbor","sign","sign"],c=[],l=[],h=_=>_==="ice"||_==="surf",u=Math.floor(5*n());function f(){if(!u)return u=4+Math.floor(n()*3),"house";u--;let _=C=>!l.includes(C)&&!(h(C)&&h(l.at(-1)));c.length||c.push(...a);let x=c.filter(_);x.length||(x=a.filter(_));let P=x[Math.floor(n()*x.length)],w=c.indexOf(P);return w>=0&&c.splice(w,1),P}let p=[],g=[],y=[],m=i(52762),d=92+m()*275,b=9.5+9.6*n(),M=e.next().value,v=1+Math.floor(n()*2),T=i(77191),S=0;function A(_){for(;S+96<_;)R(S+=96);R(_),S=_}function R(_){for(;M.s0<_+yr+32;)M.pond===null&&--v===0&&(M.breach=M.flight?.post?M.flight.when-3.12:M.options.when+(M.flight?10.8:6.15+2.3*T()),v=3+Math.floor(2*T())),M.s0>_-46&&p.push(M),M=e.next().value;for(;p.length&&p[0].s0<_-46;)p.shift();for(;b<_+yr;){let x=p.find(C=>C.pond!==null&&Math.abs(C.pond-b)<16);if(x){b=x.pond+16+5*n();continue}let P=f(),w={s:b,type:P};P==="house"&&(w.style=r()),P==="sign"&&(w.sign=o()),["surfboards","skateboard","frog"].includes(P)&&(w.byRail=s()<.46&&!p.some(C=>C.flight?.post&&Math.abs(C.flight.post-b)<2.1)),g.push(w),l.push(P),l.length>4&&l.shift(),b+=29+14*n()}for(;g.length&&g[0].s<_-32;)g.shift();for(;d<_+yr-16;)!g.some(x=>Math.abs(x.s-d)<13)&&!p.some(x=>x.pond!==null&&Math.abs(x.pond-d)<14||x.breach!=null&&Math.abs(x.breach*t+10-d)<11)?(y.push({s:d,style:Math.floor(m()*3)}),d+=405+m()*245):d+=2.5;for(;y.length&&y[0].s<_-32;)y.shift()}return A(0),{events:p,places:g,towers:y,advance:A}}var Ed,Pl=pe(()=>{Ei();on();Ed={honey:.896,silver:.666,dog:.912,tabby:.655,apricot:.757,ragdoll:.685,calico:.65,beagle:.86,corgi:.78,ginger:.654,cream:.548,snow:.545,sleep:.437,birman:.667,marmalade:.644,tuxedo:.675,daisy:.655,playmates:.61}});function ar(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pe[i&255]+Pe[i>>8&255]+Pe[i>>16&255]+Pe[i>>24&255]+"-"+Pe[t&255]+Pe[t>>8&255]+"-"+Pe[t>>16&15|64]+Pe[t>>24&255]+"-"+Pe[e&63|128]+Pe[e>>8&255]+"-"+Pe[e>>16&255]+Pe[e>>24&255]+Pe[n&255]+Pe[n>>8&255]+Pe[n>>16&255]+Pe[n>>24&255]).toLowerCase()}function Ae(i,t,e){return Math.max(t,Math.min(e,i))}function xf(i,t){return(i%t+t)%t}function Ho(i,t,e){return(1-e)*i+e*t}function Hs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ze(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function Yh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function to(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vf(){let i=to("canvas");return i.style.display="block",i}function Js(i){i in Vl||(Vl[i]=!0,console.warn(i))}function _f(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function yf(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Mf(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}function Zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Xo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Yo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ci.fromArray(i,r);let a=s.x*Math.abs(Ci.x)+s.y*Math.abs(Ci.y)+s.z*Math.abs(Ci.z),c=t.dot(Ci),l=e.dot(Ci),h=n.dot(Ci);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}function oa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Df(i,t,e,n,s,r,o,a){let c;if(t.side===Ve?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===cn,a),c===null)return null;Br.copy(a),Br.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Br);return l<e.near||l>e.far?null:{distance:l,point:Br.clone(),object:i}}function zr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Ur),i.getVertexPosition(c,Nr),i.getVertexPosition(l,Fr);let h=Df(i,t,e,n,Ur,Nr,Fr,sh);if(h){let u=new k;Ni.getBarycoord(sh,Ur,Nr,Fr,u),s&&(h.uv=Ni.getInterpolatedAttribute(s,a,c,l,u,new Lt)),r&&(h.uv1=Ni.getInterpolatedAttribute(r,a,c,l,u,new Lt)),o&&(h.normal=Ni.getInterpolatedAttribute(o,a,c,l,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new k,materialIndex:0};Ni.getNormal(Ur,Nr,Fr,f.normal),h.face=f,h.barycoord=u}return h}function Ss(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function De(i){let t={};for(let e=0;e<i.length;e++){let n=Ss(i[e]);for(let s in n)t[s]=n[s]}return t}function Uf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function $h(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}function Jh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function kf(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],y=u[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,u[f]=y)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let y=u[p];i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}function M0(i,t,e,n,s,r,o){let a=new ne(0),c=r===!0?0:1,l,h,u=null,f=0,p=null;function g(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function y(b){let M=!1,v=g(b);v===null?d(a,c):v&&v.isColor&&(d(v,1),M=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,M){let v=g(M);v&&(v.isCubeTexture||v.mapping===Mo)?(h===void 0&&(h=new xe(new yn(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:Ss(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ii.copy(M.backgroundRotation),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(y0.makeRotationFromEuler(Ii)),h.material.toneMapped=Kt.getTransfer(v.colorSpace)!==ie,(u!==v||f!==v.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,p=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new xe(new Jt(2,2),new He({name:"BackgroundMaterial",uniforms:Ss(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(v.colorSpace)!==ie,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,p=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function d(b,M){b.getRGB(Vr,$h(i)),n.buffers.color.setClear(Vr.r,Vr.g,Vr.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),c=M,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,d(a,c)},render:y,addToRenderList:m}}function b0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(x,P,w,C,I){let N=!1,F=u(C,w,P);r!==F&&(r=F,l(r.object)),N=p(x,C,w,I),N&&g(x,C,w,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,v(x,P,w,C),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function u(x,P,w){let C=w.wireframe===!0,I=n[x.id];I===void 0&&(I={},n[x.id]=I);let N=I[P.id];N===void 0&&(N={},I[P.id]=N);let F=N[C];return F===void 0&&(F=f(c()),N[C]=F),F}function f(x){let P=[],w=[],C=[];for(let I=0;I<e;I++)P[I]=0,w[I]=0,C[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:w,attributeDivisors:C,object:x,attributes:{},index:null}}function p(x,P,w,C){let I=r.attributes,N=P.attributes,F=0,z=w.getAttributes();for(let U in z)if(z[U].location>=0){let q=I[U],Y=N[U];if(Y===void 0&&(U==="instanceMatrix"&&x.instanceMatrix&&(Y=x.instanceMatrix),U==="instanceColor"&&x.instanceColor&&(Y=x.instanceColor)),q===void 0||q.attribute!==Y||Y&&q.data!==Y.data)return!0;F++}return r.attributesNum!==F||r.index!==C}function g(x,P,w,C){let I={},N=P.attributes,F=0,z=w.getAttributes();for(let U in z)if(z[U].location>=0){let q=N[U];q===void 0&&(U==="instanceMatrix"&&x.instanceMatrix&&(q=x.instanceMatrix),U==="instanceColor"&&x.instanceColor&&(q=x.instanceColor));let Y={};Y.attribute=q,q&&q.data&&(Y.data=q.data),I[U]=Y,F++}r.attributes=I,r.attributesNum=F,r.index=C}function y(){let x=r.newAttributes;for(let P=0,w=x.length;P<w;P++)x[P]=0}function m(x){d(x,0)}function d(x,P){let w=r.newAttributes,C=r.enabledAttributes,I=r.attributeDivisors;w[x]=1,C[x]===0&&(i.enableVertexAttribArray(x),C[x]=1),I[x]!==P&&(i.vertexAttribDivisor(x,P),I[x]=P)}function b(){let x=r.newAttributes,P=r.enabledAttributes;for(let w=0,C=P.length;w<C;w++)P[w]!==x[w]&&(i.disableVertexAttribArray(w),P[w]=0)}function M(x,P,w,C,I,N,F){F===!0?i.vertexAttribIPointer(x,P,w,I,N):i.vertexAttribPointer(x,P,w,C,I,N)}function v(x,P,w,C){y();let I=C.attributes,N=w.getAttributes(),F=P.defaultAttributeValues;for(let z in N){let U=N[z];if(U.location>=0){let O=I[z];if(O===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(O=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(O=x.instanceColor)),O!==void 0){let q=O.normalized,Y=O.itemSize,J=t.get(O);if(J===void 0)continue;let nt=J.buffer,B=J.type,X=J.bytesPerElement,$=B===i.INT||B===i.UNSIGNED_INT||O.gpuType===kc;if(O.isInterleavedBufferAttribute){let tt=O.data,at=tt.stride,ct=O.offset;if(tt.isInstancedInterleavedBuffer){for(let pt=0;pt<U.locationSize;pt++)d(U.location+pt,tt.meshPerAttribute);x.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let pt=0;pt<U.locationSize;pt++)m(U.location+pt);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let pt=0;pt<U.locationSize;pt++)M(U.location+pt,Y/U.locationSize,B,q,at*X,(ct+Y/U.locationSize*pt)*X,$)}else{if(O.isInstancedBufferAttribute){for(let tt=0;tt<U.locationSize;tt++)d(U.location+tt,O.meshPerAttribute);x.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let tt=0;tt<U.locationSize;tt++)m(U.location+tt);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let tt=0;tt<U.locationSize;tt++)M(U.location+tt,Y/U.locationSize,B,q,Y*X,Y/U.locationSize*tt*X,$)}}else if(F!==void 0){let q=F[z];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(U.location,q);break;case 3:i.vertexAttrib3fv(U.location,q);break;case 4:i.vertexAttrib4fv(U.location,q);break;default:i.vertexAttrib1fv(U.location,q)}}}}b()}function T(){R();for(let x in n){let P=n[x];for(let w in P){let C=P[w];for(let I in C)h(C[I].object),delete C[I];delete P[w]}delete n[x]}}function S(x){if(n[x.id]===void 0)return;let P=n[x.id];for(let w in P){let C=P[w];for(let I in C)h(C[I].object),delete C[I];delete P[w]}delete n[x.id]}function A(x){for(let P in n){let w=n[P];if(w[x.id]===void 0)continue;let C=w[x.id];for(let I in C)h(C[I].object),delete C[I];delete w[x.id]}}function R(){_(),o=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:_,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function S0(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function c(l,h,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let y=0;y<u;y++)g+=h[y]*f[y];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function w0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==vn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let R=A===or&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==$n&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Rn&&!R)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:T,maxSamples:S}}function T0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new qn,a=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let b=r?0:n,M=b*4,v=d.clippingState||null;c.value=v,v=h(g,f,M,p);for(let T=0;T!==M;++T)v[T]=e[T];d.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let d=p+y*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<d)&&(m=new Float32Array(d));for(let M=0,v=p;M!==y;++M,v+=4)o.copy(u[M]).applyMatrix4(b,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function E0(i){let t=new WeakMap;function e(o,a){return a===Aa?o.mapping=vs:a===Ca&&(o.mapping=_s),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Aa||a===Ca)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new lc(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}function A0(i){let t=[],e=[],n=[],s=i,r=i-ds+1+ah.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ds?c=ah[o-i+ds-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,y=3,m=2,d=1,b=new Float32Array(y*g*p),M=new Float32Array(m*g*p),v=new Float32Array(d*g*p);for(let S=0;S<p;S++){let A=S%3*2/3-1,R=S>2?0:-1,_=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];b.set(_,y*g*S),M.set(f,m*g*S);let x=[S,S,S,S,S,S];v.set(x,d*g*S)}let T=new Ce;T.setAttribute("position",new Ke(b,y)),T.setAttribute("uv",new Ke(M,m)),T.setAttribute("faceIndex",new Ke(v,d)),t.push(T),s>ds&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function hh(i,t,e){let n=new _n(i,t,e);return n.texture.mapping=Mo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Gr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function C0(i,t,e){let n=new Float32Array(Fi),s=new k(0,1,0);return new He({name:"SphericalGaussianBlur",defines:{n:Fi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function uh(){return new He({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function dh(){return new He({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function Yc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function R0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Aa||c===Ca,h=c===vs||c===_s;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new lo(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new lo(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function P0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Js("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function I0(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let y=f.morphAttributes[g];for(let m=0,d=y.length;m<d;m++)t.remove(y[m])}f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let y=p[g];for(let m=0,d=y.length;m<d;m++)t.update(y[m],i.ARRAY_BUFFER)}}function l(u){let f=[],p=u.index,g=u.attributes.position,y=0;if(p!==null){let b=p.array;y=p.version;for(let M=0,v=b.length;M<v;M+=3){let T=b[M+0],S=b[M+1],A=b[M+2];f.push(T,S,S,A,A,T)}}else if(g!==void 0){let b=g.array;y=g.version;for(let M=0,v=b.length/3-1;M<v;M+=3){let T=M+0,S=M+1,A=M+2;f.push(T,S,S,A,A,T)}}else return;let m=new(Yh(f)?ro:so)(f,1);m.version=y;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function L0(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*o,g),e.update(p,n,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,n,1)}function u(f,p,g,y){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/o,p[d],y[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,y,0,g);let d=0;for(let b=0;b<g;b++)d+=p[b]*y[b];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function D0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function U0(i,t,e){let n=new WeakMap,s=new ge;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let _=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;p===!0&&(M=1),g===!0&&(M=2),y===!0&&(M=3);let v=a.attributes.position.count*M,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*T*4*u),A=new no(S,v,T,u);A.type=Rn,A.needsUpdate=!0;let R=M*4;for(let x=0;x<u;x++){let P=m[x],w=d[x],C=b[x],I=v*T*4*x;for(let N=0;N<P.count;N++){let F=N*R;p===!0&&(s.fromBufferAttribute(P,N),S[I+F+0]=s.x,S[I+F+1]=s.y,S[I+F+2]=s.z,S[I+F+3]=0),g===!0&&(s.fromBufferAttribute(w,N),S[I+F+4]=s.x,S[I+F+5]=s.y,S[I+F+6]=s.z,S[I+F+7]=0),y===!0&&(s.fromBufferAttribute(C,N),S[I+F+8]=s.x,S[I+F+9]=s.y,S[I+F+10]=s.z,S[I+F+11]=C.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new Lt(v,T)},n.set(a,f),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let y=0;y<l.length;y++)p+=l[y];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function N0(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}function Rs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ph[s];if(r===void 0&&(r=new Float32Array(s),ph[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Me(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function So(i,t){let e=mh[t];e===void 0&&(e=new Int32Array(t),mh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function F0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function O0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2fv(this.addr,t),be(e,t)}}function B0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;i.uniform3fv(this.addr,t),be(e,t)}}function z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4fv(this.addr,t),be(e,t)}}function k0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),be(e,t)}else{if(Me(e,n))return;vh.set(n),i.uniformMatrix2fv(this.addr,!1,vh),be(e,n)}}function V0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),be(e,t)}else{if(Me(e,n))return;xh.set(n),i.uniformMatrix3fv(this.addr,!1,xh),be(e,n)}}function G0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),be(e,t)}else{if(Me(e,n))return;gh.set(n),i.uniformMatrix4fv(this.addr,!1,gh),be(e,n)}}function H0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function W0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2iv(this.addr,t),be(e,t)}}function X0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3iv(this.addr,t),be(e,t)}}function q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4iv(this.addr,t),be(e,t)}}function Y0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2uiv(this.addr,t),be(e,t)}}function $0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3uiv(this.addr,t),be(e,t)}}function J0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4uiv(this.addr,t),be(e,t)}}function K0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(fh.compareFunction=qh,r=fh):r=Kh,e.setTexture2D(t||r,s)}function j0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Qh,s)}function Q0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||tu,s)}function tg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||jh,s)}function eg(i){switch(i){case 5126:return F0;case 35664:return O0;case 35665:return B0;case 35666:return z0;case 35674:return k0;case 35675:return V0;case 35676:return G0;case 5124:case 35670:return H0;case 35667:case 35671:return W0;case 35668:case 35672:return X0;case 35669:case 35673:return q0;case 5125:return Y0;case 36294:return Z0;case 36295:return $0;case 36296:return J0;case 35678:case 36198:case 36298:case 36306:case 35682:return K0;case 35679:case 36299:case 36307:return j0;case 35680:case 36300:case 36308:case 36293:return Q0;case 36289:case 36303:case 36311:case 36292:return tg}}function ng(i,t){i.uniform1fv(this.addr,t)}function ig(i,t){let e=Rs(t,this.size,2);i.uniform2fv(this.addr,e)}function sg(i,t){let e=Rs(t,this.size,3);i.uniform3fv(this.addr,e)}function rg(i,t){let e=Rs(t,this.size,4);i.uniform4fv(this.addr,e)}function og(i,t){let e=Rs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ag(i,t){let e=Rs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function cg(i,t){let e=Rs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function lg(i,t){i.uniform1iv(this.addr,t)}function hg(i,t){i.uniform2iv(this.addr,t)}function ug(i,t){i.uniform3iv(this.addr,t)}function dg(i,t){i.uniform4iv(this.addr,t)}function fg(i,t){i.uniform1uiv(this.addr,t)}function pg(i,t){i.uniform2uiv(this.addr,t)}function mg(i,t){i.uniform3uiv(this.addr,t)}function gg(i,t){i.uniform4uiv(this.addr,t)}function xg(i,t,e){let n=this.cache,s=t.length,r=So(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Kh,r[o])}function vg(i,t,e){let n=this.cache,s=t.length,r=So(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Qh,r[o])}function _g(i,t,e){let n=this.cache,s=t.length,r=So(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||tu,r[o])}function yg(i,t,e){let n=this.cache,s=t.length,r=So(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||jh,r[o])}function Mg(i){switch(i){case 5126:return ng;case 35664:return ig;case 35665:return sg;case 35666:return rg;case 35674:return og;case 35675:return ag;case 35676:return cg;case 5124:case 35670:return lg;case 35667:case 35671:return hg;case 35668:case 35672:return ug;case 35669:case 35673:return dg;case 5125:return fg;case 36294:return pg;case 36295:return mg;case 36296:return gg;case 35678:case 36198:case 36298:case 36306:case 35682:return xg;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return yg}}function _h(i,t){i.seq.push(t),i.map[t.id]=t}function bg(i,t,e){let n=i.name,s=n.length;for(ma.lastIndex=0;;){let r=ma.exec(n),o=ma.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){_h(e,l===void 0?new uc(a,i,t):new dc(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new fc(a),_h(e,u)),e=u}}}function yh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function Tg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Eg(i){Kt._getMatrix(Mh,Kt.workingColorSpace,i);let t=`mat3( ${Mh.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case bo:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function bh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Tg(i.getShaderSource(t),o)}else return s}function Ag(i,t){let e=Eg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Cg(i,t){let e;switch(t){case Kd:e="Linear";break;case jd:e="Reinhard";break;case Qd:e="Cineon";break;case tf:e="ACESFilmic";break;case nf:e="AgX";break;case sf:e="Neutral";break;case ef:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Rg(){Kt.getLuminanceCoefficients(Hr);let i=Hr.x.toFixed(4),t=Hr.y.toFixed(4),e=Hr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ks).join(`
`)}function Ig(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Lg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ks(i){return i!==""}function Sh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function pc(i){return i.replace(Dg,Ng)}function Ng(i,t){let e=qt[t];if(e===void 0){let n=Ug.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return pc(e)}function Th(i){return i.replace(Fg,Og)}function Og(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Eh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Bg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Uh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Pd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xn&&(t="SHADOWMAP_TYPE_VSM"),t}function zg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case vs:case _s:t="ENVMAP_TYPE_CUBE";break;case Mo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function kg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===_s&&(t="ENVMAP_MODE_REFRACTION"),t}function Vg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Nh:t="ENVMAP_BLENDING_MULTIPLY";break;case $d:t="ENVMAP_BLENDING_MIX";break;case Jd:t="ENVMAP_BLENDING_ADD";break}return t}function Gg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Hg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Bg(e),l=zg(e),h=kg(e),u=Vg(e),f=Gg(e),p=Pg(e),g=Ig(r),y=s.createProgram(),m,d,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ks).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ks).join(`
`),d.length>0&&(d+=`
`)):(m=[Eh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ks).join(`
`),d=[Eh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?qt.tonemapping_pars_fragment:"",e.toneMapping!==fi?Cg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,Ag("linearToOutputTexel",e.outputColorSpace),Rg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ks).join(`
`)),o=pc(o),o=Sh(o,e),o=wh(o,e),a=pc(a),a=Sh(a,e),a=wh(a,e),o=Th(o),a=Th(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=b+m+o,v=b+d+a,T=yh(s,s.VERTEX_SHADER,M),S=yh(s,s.FRAGMENT_SHADER,v);s.attachShader(y,T),s.attachShader(y,S),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function A(P){if(i.debug.checkShaderErrors){let w=s.getProgramInfoLog(y).trim(),C=s.getShaderInfoLog(T).trim(),I=s.getShaderInfoLog(S).trim(),N=!0,F=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,T,S);else{let z=bh(s,T,"vertex"),U=bh(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+w+`
`+z+`
`+U)}else w!==""?console.warn("THREE.WebGLProgram: Program Info Log:",w):(C===""||I==="")&&(F=!1);F&&(P.diagnostics={runnable:N,programLog:w,vertexShader:{log:C,prefix:m},fragmentShader:{log:I,prefix:d}})}s.deleteShader(T),s.deleteShader(S),R=new gs(s,y),_=Lg(s,y)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let _;this.getAttributes=function(){return _===void 0&&A(this),_};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(y,Sg)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wg++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=T,this.fragmentShader=S,this}function Xg(i,t,e,n,s,r,o){let a=new io,c=new mc,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,x,P,w,C){let I=w.fog,N=C.geometry,F=_.isMeshStandardMaterial?w.environment:null,z=(_.isMeshStandardMaterial?e:t).get(_.envMap||F),U=z&&z.mapping===Mo?z.image.height:null,O=g[_.type];_.precision!==null&&(p=s.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));let q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Y=q!==void 0?q.length:0,J=0;N.morphAttributes.position!==void 0&&(J=1),N.morphAttributes.normal!==void 0&&(J=2),N.morphAttributes.color!==void 0&&(J=3);let nt,B,X,$;if(O){let jt=An[O];nt=jt.vertexShader,B=jt.fragmentShader}else nt=_.vertexShader,B=_.fragmentShader,c.update(_),X=c.getVertexShaderID(_),$=c.getFragmentShaderID(_);let tt=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),ct=C.isInstancedMesh===!0,pt=C.isBatchedMesh===!0,Tt=!!_.map,ut=!!_.matcap,Rt=!!z,V=!!_.aoMap,Xt=!!_.lightMap,Et=!!_.bumpMap,Nt=!!_.normalMap,Mt=!!_.displacementMap,kt=!!_.emissiveMap,Ct=!!_.metalnessMap,D=!!_.roughnessMap,E=_.anisotropy>0,Z=_.clearcoat>0,rt=_.dispersion>0,it=_.iridescence>0,Q=_.sheen>0,ft=_.transmission>0,xt=E&&!!_.anisotropyMap,gt=Z&&!!_.clearcoatMap,Bt=Z&&!!_.clearcoatNormalMap,lt=Z&&!!_.clearcoatRoughnessMap,vt=it&&!!_.iridescenceMap,Pt=it&&!!_.iridescenceThicknessMap,Ut=Q&&!!_.sheenColorMap,bt=Q&&!!_.sheenRoughnessMap,Vt=!!_.specularMap,It=!!_.specularColorMap,zt=!!_.specularIntensityMap,G=ft&&!!_.transmissionMap,dt=ft&&!!_.thicknessMap,et=!!_.gradientMap,ot=!!_.alphaMap,St=_.alphaTest>0,wt=!!_.alphaHash,Gt=!!_.extensions,he=fi;_.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(he=i.toneMapping);let we={shaderID:O,shaderType:_.type,shaderName:_.name,vertexShader:nt,fragmentShader:B,defines:_.defines,customVertexShaderID:X,customFragmentShaderID:$,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:pt,batchingColor:pt&&C._colorsTexture!==null,instancing:ct,instancingColor:ct&&C.instanceColor!==null,instancingMorph:ct&&C.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Cs,alphaToCoverage:!!_.alphaToCoverage,map:Tt,matcap:ut,envMap:Rt,envMapMode:Rt&&z.mapping,envMapCubeUVHeight:U,aoMap:V,lightMap:Xt,bumpMap:Et,normalMap:Nt,displacementMap:f&&Mt,emissiveMap:kt,normalMapObjectSpace:Nt&&_.normalMapType===lf,normalMapTangentSpace:Nt&&_.normalMapType===cf,metalnessMap:Ct,roughnessMap:D,anisotropy:E,anisotropyMap:xt,clearcoat:Z,clearcoatMap:gt,clearcoatNormalMap:Bt,clearcoatRoughnessMap:lt,dispersion:rt,iridescence:it,iridescenceMap:vt,iridescenceThicknessMap:Pt,sheen:Q,sheenColorMap:Ut,sheenRoughnessMap:bt,specularMap:Vt,specularColorMap:It,specularIntensityMap:zt,transmission:ft,transmissionMap:G,thicknessMap:dt,gradientMap:et,opaque:_.transparent===!1&&_.blending===fs&&_.alphaToCoverage===!1,alphaMap:ot,alphaTest:St,alphaHash:wt,combine:_.combine,mapUv:Tt&&y(_.map.channel),aoMapUv:V&&y(_.aoMap.channel),lightMapUv:Xt&&y(_.lightMap.channel),bumpMapUv:Et&&y(_.bumpMap.channel),normalMapUv:Nt&&y(_.normalMap.channel),displacementMapUv:Mt&&y(_.displacementMap.channel),emissiveMapUv:kt&&y(_.emissiveMap.channel),metalnessMapUv:Ct&&y(_.metalnessMap.channel),roughnessMapUv:D&&y(_.roughnessMap.channel),anisotropyMapUv:xt&&y(_.anisotropyMap.channel),clearcoatMapUv:gt&&y(_.clearcoatMap.channel),clearcoatNormalMapUv:Bt&&y(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&y(_.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&y(_.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&y(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&y(_.sheenColorMap.channel),sheenRoughnessMapUv:bt&&y(_.sheenRoughnessMap.channel),specularMapUv:Vt&&y(_.specularMap.channel),specularColorMapUv:It&&y(_.specularColorMap.channel),specularIntensityMapUv:zt&&y(_.specularIntensityMap.channel),transmissionMapUv:G&&y(_.transmissionMap.channel),thicknessMapUv:dt&&y(_.thicknessMap.channel),alphaMapUv:ot&&y(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Nt||E),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&(Tt||ot),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:at,skinning:C.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:J,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:Tt&&_.map.isVideoTexture===!0&&Kt.getTransfer(_.map.colorSpace)===ie,decodeVideoTextureEmissive:kt&&_.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(_.emissiveMap.colorSpace)===ie,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===xn,flipSided:_.side===Ve,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Gt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&_.extensions.multiDraw===!0||pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return we.vertexUv1s=l.has(1),we.vertexUv2s=l.has(2),we.vertexUv3s=l.has(3),l.clear(),we}function d(_){let x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)x.push(P),x.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(b(x,_),M(x,_),x.push(i.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function b(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function M(_,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),_.push(a.mask)}function v(_){let x=g[_.type],P;if(x){let w=An[x];P=Nf.clone(w.uniforms)}else P=_.uniforms;return P}function T(_,x){let P;for(let w=0,C=h.length;w<C;w++){let I=h[w];if(I.cacheKey===x){P=I,++P.usedTimes;break}}return P===void 0&&(P=new Hg(i,x,_,r),h.push(P)),P}function S(_){if(--_.usedTimes===0){let x=h.indexOf(_);h[x]=h[h.length-1],h.pop(),_.destroy()}}function A(_){c.remove(_)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:T,releaseProgram:S,releaseShaderCache:A,programs:h,dispose:R}}function qg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Yg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ah(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ch(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,p,g,y,m){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:y,group:m},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=y,d.group=m),t++,d}function a(u,f,p,g,y,m){let d=o(u,f,p,g,y,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function c(u,f,p,g,y,m){let d=o(u,f,p,g,y,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function l(u,f){e.length>1&&e.sort(u||Yg),n.length>1&&n.sort(f||Ah),s.length>1&&s.sort(f||Ah)}function h(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Zg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ch,i.set(n,[o])):s>=r.length?(o=new Ch,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function $g(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new ne};break;case"SpotLight":e={position:new k,direction:new k,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function Jg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function jg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Qg(i){let t=new $g,e=Jg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);let s=new k,r=new me,o=new me;function a(l){let h=0,u=0,f=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let p=0,g=0,y=0,m=0,d=0,b=0,M=0,v=0,T=0,S=0,A=0;l.sort(jg);for(let _=0,x=l.length;_<x;_++){let P=l[_],w=P.color,C=P.intensity,I=P.distance,N=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=w.r*C,u+=w.g*C,f+=w.b*C;else if(P.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(P.sh.coefficients[F],C);A++}else if(P.isDirectionalLight){let F=t.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,U=e.get(P);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,n.directionalShadow[p]=U,n.directionalShadowMap[p]=N,n.directionalShadowMatrix[p]=P.shadow.matrix,b++}n.directional[p]=F,p++}else if(P.isSpotLight){let F=t.get(P);F.position.setFromMatrixPosition(P.matrixWorld),F.color.copy(w).multiplyScalar(C),F.distance=I,F.coneCos=Math.cos(P.angle),F.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),F.decay=P.decay,n.spot[y]=F;let z=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,z.updateMatrices(P),P.castShadow&&S++),n.spotLightMatrix[y]=z.matrix,P.castShadow){let U=e.get(P);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,n.spotShadow[y]=U,n.spotShadowMap[y]=N,v++}y++}else if(P.isRectAreaLight){let F=t.get(P);F.color.copy(w).multiplyScalar(C),F.halfWidth.set(P.width*.5,0,0),F.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=F,m++}else if(P.isPointLight){let F=t.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),F.distance=P.distance,F.decay=P.decay,P.castShadow){let z=P.shadow,U=e.get(P);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,U.shadowCameraNear=z.camera.near,U.shadowCameraFar=z.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=P.shadow.matrix,M++}n.point[g]=F,g++}else if(P.isHemisphereLight){let F=t.get(P);F.skyColor.copy(P.color).multiplyScalar(C),F.groundColor.copy(P.groundColor).multiplyScalar(C),n.hemi[d]=F,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==p||R.pointLength!==g||R.spotLength!==y||R.rectAreaLength!==m||R.hemiLength!==d||R.numDirectionalShadows!==b||R.numPointShadows!==M||R.numSpotShadows!==v||R.numSpotMaps!==T||R.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+T-S,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,R.directionalLength=p,R.pointLength=g,R.spotLength=y,R.rectAreaLength=m,R.hemiLength=d,R.numDirectionalShadows=b,R.numPointShadows=M,R.numSpotShadows=v,R.numSpotMaps=T,R.numLightProbes=A,n.version=Kg++)}function c(l,h){let u=0,f=0,p=0,g=0,y=0,m=h.matrixWorldInverse;for(let d=0,b=l.length;d<b;d++){let M=l[d];if(M.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(M.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let v=n.hemi[y];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),y++}}}return{setup:a,setupView:c,state:n}}function Rh(i){let t=new Qg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function t1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Rh(i),t.set(s,[a])):r>=o.length?(a=new Rh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function i1(i,t,e){let n=new co,s=new Lt,r=new Lt,o=new ge,a=new xc({depthPacking:af}),c=new vc,l={},h=e.maxTextureSize,u={[cn]:Ve,[Ve]:cn,[xn]:xn},f=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:e1,fragmentShader:n1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ce;g.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new xe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uh;let d=this.type;this.render=function(S,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let _=i.getRenderTarget(),x=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),w=i.state;w.setBlending(di),w.buffers.color.setClear(1,1,1,1),w.buffers.depth.setTest(!0),w.setScissorTest(!1);let C=d!==Xn&&this.type===Xn,I=d===Xn&&this.type!==Xn;for(let N=0,F=S.length;N<F;N++){let z=S[N],U=z.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let O=U.getFrameExtents();if(s.multiply(O),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,U.mapSize.y=r.y)),U.map===null||C===!0||I===!0){let Y=this.type!==Xn?{minFilter:Je,magFilter:Je}:{};U.map!==null&&U.map.dispose(),U.map=new _n(s.x,s.y,Y),U.map.texture.name=z.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let q=U.getViewportCount();for(let Y=0;Y<q;Y++){let J=U.getViewport(Y);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),w.viewport(o),U.updateMatrices(z,Y),n=U.getFrustum(),v(A,R,U.camera,z,this.type)}U.isPointLightShadow!==!0&&this.type===Xn&&b(U,R),U.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(_,x,P)};function b(S,A){let R=t.update(y);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new _n(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,R,f,y,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,R,p,y,null)}function M(S,A,R,_){let x=null,P=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)x=P;else if(x=R.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let w=x.uuid,C=A.uuid,I=l[w];I===void 0&&(I={},l[w]=I);let N=I[C];N===void 0&&(N=x.clone(),I[C]=N,A.addEventListener("dispose",T)),x=N}if(x.visible=A.visible,x.wireframe=A.wireframe,_===Xn?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:u[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,R.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let w=i.properties.get(x);w.light=R}return x}function v(S,A,R,_,x){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&x===Xn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let C=t.update(S),I=S.material;if(Array.isArray(I)){let N=C.groups;for(let F=0,z=N.length;F<z;F++){let U=N[F],O=I[U.materialIndex];if(O&&O.visible){let q=M(S,O,_,x);S.onBeforeShadow(i,S,A,R,C,q,U),i.renderBufferDirect(R,null,C,q,S,U),S.onAfterShadow(i,S,A,R,C,q,U)}}}else if(I.visible){let N=M(S,I,_,x);S.onBeforeShadow(i,S,A,R,C,N,null),i.renderBufferDirect(R,null,C,N,S,null),S.onAfterShadow(i,S,A,R,C,N,null)}}let w=S.children;for(let C=0,I=w.length;C<I;C++)v(w[C],A,R,_,x)}function T(S){S.target.removeEventListener("dispose",T);for(let R in l){let _=l[R],x=S.target.uuid;x in _&&(_[x].dispose(),delete _[x])}}}function r1(i,t){function e(){let G=!1,dt=new ge,et=null,ot=new ge(0,0,0,0);return{setMask:function(St){et!==St&&!G&&(i.colorMask(St,St,St,St),et=St)},setLocked:function(St){G=St},setClear:function(St,wt,Gt,he,we){we===!0&&(St*=he,wt*=he,Gt*=he),dt.set(St,wt,Gt,he),ot.equals(dt)===!1&&(i.clearColor(St,wt,Gt,he),ot.copy(dt))},reset:function(){G=!1,et=null,ot.set(-1,0,0,0)}}}function n(){let G=!1,dt=!1,et=null,ot=null,St=null;return{setReversed:function(wt){if(dt!==wt){let Gt=t.get("EXT_clip_control");dt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);let he=St;St=null,this.setClear(he)}dt=wt},getReversed:function(){return dt},setTest:function(wt){wt?tt(i.DEPTH_TEST):at(i.DEPTH_TEST)},setMask:function(wt){et!==wt&&!G&&(i.depthMask(wt),et=wt)},setFunc:function(wt){if(dt&&(wt=s1[wt]),ot!==wt){switch(wt){case Ma:i.depthFunc(i.NEVER);break;case ba:i.depthFunc(i.ALWAYS);break;case er:i.depthFunc(i.LESS);break;case xs:i.depthFunc(i.LEQUAL);break;case Sa:i.depthFunc(i.EQUAL);break;case wa:i.depthFunc(i.GEQUAL);break;case Ta:i.depthFunc(i.GREATER);break;case Ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=wt}},setLocked:function(wt){G=wt},setClear:function(wt){St!==wt&&(dt&&(wt=1-wt),i.clearDepth(wt),St=wt)},reset:function(){G=!1,et=null,ot=null,St=null,dt=!1}}}function s(){let G=!1,dt=null,et=null,ot=null,St=null,wt=null,Gt=null,he=null,we=null;return{setTest:function(jt){G||(jt?tt(i.STENCIL_TEST):at(i.STENCIL_TEST))},setMask:function(jt){dt!==jt&&!G&&(i.stencilMask(jt),dt=jt)},setFunc:function(jt,Fe,en){(et!==jt||ot!==Fe||St!==en)&&(i.stencilFunc(jt,Fe,en),et=jt,ot=Fe,St=en)},setOp:function(jt,Fe,en){(wt!==jt||Gt!==Fe||he!==en)&&(i.stencilOp(jt,Fe,en),wt=jt,Gt=Fe,he=en)},setLocked:function(jt){G=jt},setClear:function(jt){we!==jt&&(i.clearStencil(jt),we=jt)},reset:function(){G=!1,dt=null,et=null,ot=null,St=null,wt=null,Gt=null,he=null,we=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,y=!1,m=null,d=null,b=null,M=null,v=null,T=null,S=null,A=new ne(0,0,0),R=0,_=!1,x=null,P=null,w=null,C=null,I=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,z=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(U)[1]),F=z>=1):U.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),F=z>=2);let O=null,q={},Y=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),nt=new ge().fromArray(Y),B=new ge().fromArray(J);function X(G,dt,et,ot){let St=new Uint8Array(4),wt=i.createTexture();i.bindTexture(G,wt),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<et;Gt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(dt+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return wt}let $={};$[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(i.DEPTH_TEST),o.setFunc(xs),Et(!1),Nt(Il),tt(i.CULL_FACE),V(di);function tt(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function at(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function ct(G,dt){return u[G]!==dt?(i.bindFramebuffer(G,dt),u[G]=dt,G===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=dt),G===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function pt(G,dt){let et=p,ot=!1;if(G){et=f.get(dt),et===void 0&&(et=[],f.set(dt,et));let St=G.textures;if(et.length!==St.length||et[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,Gt=St.length;wt<Gt;wt++)et[wt]=i.COLOR_ATTACHMENT0+wt;et.length=St.length,ot=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,ot=!0);ot&&i.drawBuffers(et)}function Tt(G){return g!==G?(i.useProgram(G),g=G,!0):!1}let ut={[Ui]:i.FUNC_ADD,[Ld]:i.FUNC_SUBTRACT,[Dd]:i.FUNC_REVERSE_SUBTRACT};ut[Ud]=i.MIN,ut[Nd]=i.MAX;let Rt={[Fd]:i.ZERO,[Od]:i.ONE,[Bd]:i.SRC_COLOR,[_a]:i.SRC_ALPHA,[Wd]:i.SRC_ALPHA_SATURATE,[Gd]:i.DST_COLOR,[kd]:i.DST_ALPHA,[zd]:i.ONE_MINUS_SRC_COLOR,[ya]:i.ONE_MINUS_SRC_ALPHA,[Hd]:i.ONE_MINUS_DST_COLOR,[Vd]:i.ONE_MINUS_DST_ALPHA,[Xd]:i.CONSTANT_COLOR,[qd]:i.ONE_MINUS_CONSTANT_COLOR,[Yd]:i.CONSTANT_ALPHA,[Zd]:i.ONE_MINUS_CONSTANT_ALPHA};function V(G,dt,et,ot,St,wt,Gt,he,we,jt){if(G===di){y===!0&&(at(i.BLEND),y=!1);return}if(y===!1&&(tt(i.BLEND),y=!0),G!==Id){if(G!==m||jt!==_){if((d!==Ui||v!==Ui)&&(i.blendEquation(i.FUNC_ADD),d=Ui,v=Ui),jt)switch(G){case fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ll:i.blendFunc(i.ONE,i.ONE);break;case Dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ul:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ll:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ul:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}b=null,M=null,T=null,S=null,A.set(0,0,0),R=0,m=G,_=jt}return}St=St||dt,wt=wt||et,Gt=Gt||ot,(dt!==d||St!==v)&&(i.blendEquationSeparate(ut[dt],ut[St]),d=dt,v=St),(et!==b||ot!==M||wt!==T||Gt!==S)&&(i.blendFuncSeparate(Rt[et],Rt[ot],Rt[wt],Rt[Gt]),b=et,M=ot,T=wt,S=Gt),(he.equals(A)===!1||we!==R)&&(i.blendColor(he.r,he.g,he.b,we),A.copy(he),R=we),m=G,_=!1}function Xt(G,dt){G.side===xn?at(i.CULL_FACE):tt(i.CULL_FACE);let et=G.side===Ve;dt&&(et=!et),Et(et),G.blending===fs&&G.transparent===!1?V(di):V(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let ot=G.stencilWrite;a.setTest(ot),ot&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),kt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):at(i.SAMPLE_ALPHA_TO_COVERAGE)}function Et(G){x!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),x=G)}function Nt(G){G!==Cd?(tt(i.CULL_FACE),G!==P&&(G===Il?i.cullFace(i.BACK):G===Rd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):at(i.CULL_FACE),P=G}function Mt(G){G!==w&&(F&&i.lineWidth(G),w=G)}function kt(G,dt,et){G?(tt(i.POLYGON_OFFSET_FILL),(C!==dt||I!==et)&&(i.polygonOffset(dt,et),C=dt,I=et)):at(i.POLYGON_OFFSET_FILL)}function Ct(G){G?tt(i.SCISSOR_TEST):at(i.SCISSOR_TEST)}function D(G){G===void 0&&(G=i.TEXTURE0+N-1),O!==G&&(i.activeTexture(G),O=G)}function E(G,dt,et){et===void 0&&(O===null?et=i.TEXTURE0+N-1:et=O);let ot=q[et];ot===void 0&&(ot={type:void 0,texture:void 0},q[et]=ot),(ot.type!==G||ot.texture!==dt)&&(O!==et&&(i.activeTexture(et),O=et),i.bindTexture(G,dt||$[G]),ot.type=G,ot.texture=dt)}function Z(){let G=q[O];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function rt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ft(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function xt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function gt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Bt(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function lt(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function vt(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Pt(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ut(G){nt.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),nt.copy(G))}function bt(G){B.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),B.copy(G))}function Vt(G,dt){let et=l.get(dt);et===void 0&&(et=new WeakMap,l.set(dt,et));let ot=et.get(G);ot===void 0&&(ot=i.getUniformBlockIndex(dt,G.name),et.set(G,ot))}function It(G,dt){let ot=l.get(dt).get(G);c.get(dt)!==ot&&(i.uniformBlockBinding(dt,ot,G.__bindingPointIndex),c.set(dt,ot))}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},O=null,q={},u={},f=new WeakMap,p=[],g=null,y=!1,m=null,d=null,b=null,M=null,v=null,T=null,S=null,A=new ne(0,0,0),R=0,_=!1,x=null,P=null,w=null,C=null,I=null,nt.set(0,0,i.canvas.width,i.canvas.height),B.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:at,bindFramebuffer:ct,drawBuffers:pt,useProgram:Tt,setBlending:V,setMaterial:Xt,setFlipSided:Et,setCullFace:Nt,setLineWidth:Mt,setPolygonOffset:kt,setScissorTest:Ct,activeTexture:D,bindTexture:E,unbindTexture:Z,compressedTexImage2D:rt,compressedTexImage3D:it,texImage2D:vt,texImage3D:Pt,updateUBOMapping:Vt,uniformBlockBinding:It,texStorage2D:Bt,texStorage3D:lt,texSubImage2D:Q,texSubImage3D:ft,compressedTexSubImage2D:xt,compressedTexSubImage3D:gt,scissor:Ut,viewport:bt,reset:zt}}function Ph(i,t,e,n){let s=o1(n);switch(e){case kh:return i*t;case Gh:return i*t;case Hh:return i*t*2;case Hc:return i*t/s.components*s.byteLength;case Wc:return i*t/s.components*s.byteLength;case Wh:return i*t*2/s.components*s.byteLength;case Xc:return i*t*2/s.components*s.byteLength;case Vh:return i*t*3/s.components*s.byteLength;case vn:return i*t*4/s.components*s.byteLength;case qc:return i*t*4/s.components*s.byteLength;case Yr:case Zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $r:case Jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ia:case Da:return Math.max(i,16)*Math.max(t,8)/4;case Pa:case La:return Math.max(i,8)*Math.max(t,8)/2;case Ua:case Na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ba:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ka:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Va:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case qa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Za:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case $a:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ja:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Kr:case Ka:case ja:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xh:case Qa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case tc:case ec:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function o1(i){switch(i){case $n:case Oh:return{byteLength:1,components:1};case ir:case Bh:case or:return{byteLength:2,components:1};case Vc:case Gc:return{byteLength:2,components:4};case zi:case kc:case Rn:return{byteLength:4,components:1};case zh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function a1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Lt,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,E){return p?new OffscreenCanvas(D,E):to("canvas")}function y(D,E,Z){let rt=1,it=Ct(D);if((it.width>Z||it.height>Z)&&(rt=Z/Math.max(it.width,it.height)),rt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Q=Math.floor(rt*it.width),ft=Math.floor(rt*it.height);u===void 0&&(u=g(Q,ft));let xt=E?g(Q,ft):u;return xt.width=Q,xt.height=ft,xt.getContext("2d").drawImage(D,0,0,Q,ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Q+"x"+ft+")."),xt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),D;return D}function m(D){return D.generateMipmaps}function d(D){i.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(D,E,Z,rt,it=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Q=E;if(E===i.RED&&(Z===i.FLOAT&&(Q=i.R32F),Z===i.HALF_FLOAT&&(Q=i.R16F),Z===i.UNSIGNED_BYTE&&(Q=i.R8)),E===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(Q=i.R8UI),Z===i.UNSIGNED_SHORT&&(Q=i.R16UI),Z===i.UNSIGNED_INT&&(Q=i.R32UI),Z===i.BYTE&&(Q=i.R8I),Z===i.SHORT&&(Q=i.R16I),Z===i.INT&&(Q=i.R32I)),E===i.RG&&(Z===i.FLOAT&&(Q=i.RG32F),Z===i.HALF_FLOAT&&(Q=i.RG16F),Z===i.UNSIGNED_BYTE&&(Q=i.RG8)),E===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(Q=i.RG8UI),Z===i.UNSIGNED_SHORT&&(Q=i.RG16UI),Z===i.UNSIGNED_INT&&(Q=i.RG32UI),Z===i.BYTE&&(Q=i.RG8I),Z===i.SHORT&&(Q=i.RG16I),Z===i.INT&&(Q=i.RG32I)),E===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),Z===i.UNSIGNED_INT&&(Q=i.RGB32UI),Z===i.BYTE&&(Q=i.RGB8I),Z===i.SHORT&&(Q=i.RGB16I),Z===i.INT&&(Q=i.RGB32I)),E===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),Z===i.UNSIGNED_INT&&(Q=i.RGBA32UI),Z===i.BYTE&&(Q=i.RGBA8I),Z===i.SHORT&&(Q=i.RGBA16I),Z===i.INT&&(Q=i.RGBA32I)),E===i.RGB&&Z===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),E===i.RGBA){let ft=it?bo:Kt.getTransfer(rt);Z===i.FLOAT&&(Q=i.RGBA32F),Z===i.HALF_FLOAT&&(Q=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(Q=ft===ie?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function v(D,E){let Z;return D?E===null||E===zi||E===ys?Z=i.DEPTH24_STENCIL8:E===Rn?Z=i.DEPTH32F_STENCIL8:E===ir&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===zi||E===ys?Z=i.DEPTH_COMPONENT24:E===Rn?Z=i.DEPTH_COMPONENT32F:E===ir&&(Z=i.DEPTH_COMPONENT16),Z}function T(D,E){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==Je&&D.minFilter!==Cn?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function S(D){let E=D.target;E.removeEventListener("dispose",S),R(E),E.isVideoTexture&&h.delete(E)}function A(D){let E=D.target;E.removeEventListener("dispose",A),x(E)}function R(D){let E=n.get(D);if(E.__webglInit===void 0)return;let Z=D.source,rt=f.get(Z);if(rt){let it=rt[E.__cacheKey];it.usedTimes--,it.usedTimes===0&&_(D),Object.keys(rt).length===0&&f.delete(Z)}n.remove(D)}function _(D){let E=n.get(D);i.deleteTexture(E.__webglTexture);let Z=D.source,rt=f.get(Z);delete rt[E.__cacheKey],o.memory.textures--}function x(D){let E=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(E.__webglFramebuffer[rt]))for(let it=0;it<E.__webglFramebuffer[rt].length;it++)i.deleteFramebuffer(E.__webglFramebuffer[rt][it]);else i.deleteFramebuffer(E.__webglFramebuffer[rt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[rt])}else{if(Array.isArray(E.__webglFramebuffer))for(let rt=0;rt<E.__webglFramebuffer.length;rt++)i.deleteFramebuffer(E.__webglFramebuffer[rt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let rt=0;rt<E.__webglColorRenderbuffer.length;rt++)E.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[rt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let Z=D.textures;for(let rt=0,it=Z.length;rt<it;rt++){let Q=n.get(Z[rt]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(Z[rt])}n.remove(D)}let P=0;function w(){P=0}function C(){let D=P;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),P+=1,D}function I(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function N(D,E){let Z=n.get(D);if(D.isVideoTexture&&Mt(D),D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){let rt=D.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(Z,D,E);return}}e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+E)}function F(D,E){let Z=n.get(D);if(D.version>0&&Z.__version!==D.version){B(Z,D,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+E)}function z(D,E){let Z=n.get(D);if(D.version>0&&Z.__version!==D.version){B(Z,D,E);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+E)}function U(D,E){let Z=n.get(D);if(D.version>0&&Z.__version!==D.version){X(Z,D,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+E)}let O={[nr]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[Ra]:i.MIRRORED_REPEAT},q={[Je]:i.NEAREST,[rf]:i.NEAREST_MIPMAP_NEAREST,[Sr]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[ko]:i.LINEAR_MIPMAP_NEAREST,[Bi]:i.LINEAR_MIPMAP_LINEAR},Y={[hf]:i.NEVER,[gf]:i.ALWAYS,[uf]:i.LESS,[qh]:i.LEQUAL,[df]:i.EQUAL,[mf]:i.GEQUAL,[ff]:i.GREATER,[pf]:i.NOTEQUAL};function J(D,E){if(E.type===Rn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Cn||E.magFilter===ko||E.magFilter===Sr||E.magFilter===Bi||E.minFilter===Cn||E.minFilter===ko||E.minFilter===Sr||E.minFilter===Bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,O[E.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,O[E.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,O[E.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,q[E.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,q[E.minFilter]),E.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Y[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Je||E.minFilter!==Sr&&E.minFilter!==Bi||E.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function nt(D,E){let Z=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",S));let rt=E.source,it=f.get(rt);it===void 0&&(it={},f.set(rt,it));let Q=I(E);if(Q!==D.__cacheKey){it[Q]===void 0&&(it[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),it[Q].usedTimes++;let ft=it[D.__cacheKey];ft!==void 0&&(it[D.__cacheKey].usedTimes--,ft.usedTimes===0&&_(E)),D.__cacheKey=Q,D.__webglTexture=it[Q].texture}return Z}function B(D,E,Z){let rt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(rt=i.TEXTURE_3D);let it=nt(D,E),Q=E.source;e.bindTexture(rt,D.__webglTexture,i.TEXTURE0+Z);let ft=n.get(Q);if(Q.version!==ft.__version||it===!0){e.activeTexture(i.TEXTURE0+Z);let xt=Kt.getPrimaries(Kt.workingColorSpace),gt=E.colorSpace===ui?null:Kt.getPrimaries(E.colorSpace),Bt=E.colorSpace===ui||xt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let lt=y(E.image,!1,s.maxTextureSize);lt=kt(E,lt);let vt=r.convert(E.format,E.colorSpace),Pt=r.convert(E.type),Ut=M(E.internalFormat,vt,Pt,E.colorSpace,E.isVideoTexture);J(rt,E);let bt,Vt=E.mipmaps,It=E.isVideoTexture!==!0,zt=ft.__version===void 0||it===!0,G=Q.dataReady,dt=T(E,lt);if(E.isDepthTexture)Ut=v(E.format===Ms,E.type),zt&&(It?e.texStorage2D(i.TEXTURE_2D,1,Ut,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Ut,lt.width,lt.height,0,vt,Pt,null));else if(E.isDataTexture)if(Vt.length>0){It&&zt&&e.texStorage2D(i.TEXTURE_2D,dt,Ut,Vt[0].width,Vt[0].height);for(let et=0,ot=Vt.length;et<ot;et++)bt=Vt[et],It?G&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,bt.width,bt.height,vt,Pt,bt.data):e.texImage2D(i.TEXTURE_2D,et,Ut,bt.width,bt.height,0,vt,Pt,bt.data);E.generateMipmaps=!1}else It?(zt&&e.texStorage2D(i.TEXTURE_2D,dt,Ut,lt.width,lt.height),G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,vt,Pt,lt.data)):e.texImage2D(i.TEXTURE_2D,0,Ut,lt.width,lt.height,0,vt,Pt,lt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){It&&zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Ut,Vt[0].width,Vt[0].height,lt.depth);for(let et=0,ot=Vt.length;et<ot;et++)if(bt=Vt[et],E.format!==vn)if(vt!==null)if(It){if(G)if(E.layerUpdates.size>0){let St=Ph(bt.width,bt.height,E.format,E.type);for(let wt of E.layerUpdates){let Gt=bt.data.subarray(wt*St/bt.data.BYTES_PER_ELEMENT,(wt+1)*St/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,wt,bt.width,bt.height,1,vt,Gt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,bt.width,bt.height,lt.depth,vt,bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,Ut,bt.width,bt.height,lt.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?G&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,bt.width,bt.height,lt.depth,vt,Pt,bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,Ut,bt.width,bt.height,lt.depth,0,vt,Pt,bt.data)}else{It&&zt&&e.texStorage2D(i.TEXTURE_2D,dt,Ut,Vt[0].width,Vt[0].height);for(let et=0,ot=Vt.length;et<ot;et++)bt=Vt[et],E.format!==vn?vt!==null?It?G&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,bt.width,bt.height,vt,bt.data):e.compressedTexImage2D(i.TEXTURE_2D,et,Ut,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?G&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,bt.width,bt.height,vt,Pt,bt.data):e.texImage2D(i.TEXTURE_2D,et,Ut,bt.width,bt.height,0,vt,Pt,bt.data)}else if(E.isDataArrayTexture)if(It){if(zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Ut,lt.width,lt.height,lt.depth),G)if(E.layerUpdates.size>0){let et=Ph(lt.width,lt.height,E.format,E.type);for(let ot of E.layerUpdates){let St=lt.data.subarray(ot*et/lt.data.BYTES_PER_ELEMENT,(ot+1)*et/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,lt.width,lt.height,1,vt,Pt,St)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,vt,Pt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,lt.width,lt.height,lt.depth,0,vt,Pt,lt.data);else if(E.isData3DTexture)It?(zt&&e.texStorage3D(i.TEXTURE_3D,dt,Ut,lt.width,lt.height,lt.depth),G&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,vt,Pt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,lt.width,lt.height,lt.depth,0,vt,Pt,lt.data);else if(E.isFramebufferTexture){if(zt)if(It)e.texStorage2D(i.TEXTURE_2D,dt,Ut,lt.width,lt.height);else{let et=lt.width,ot=lt.height;for(let St=0;St<dt;St++)e.texImage2D(i.TEXTURE_2D,St,Ut,et,ot,0,vt,Pt,null),et>>=1,ot>>=1}}else if(Vt.length>0){if(It&&zt){let et=Ct(Vt[0]);e.texStorage2D(i.TEXTURE_2D,dt,Ut,et.width,et.height)}for(let et=0,ot=Vt.length;et<ot;et++)bt=Vt[et],It?G&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,vt,Pt,bt):e.texImage2D(i.TEXTURE_2D,et,Ut,vt,Pt,bt);E.generateMipmaps=!1}else if(It){if(zt){let et=Ct(lt);e.texStorage2D(i.TEXTURE_2D,dt,Ut,et.width,et.height)}G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Pt,lt)}else e.texImage2D(i.TEXTURE_2D,0,Ut,vt,Pt,lt);m(E)&&d(rt),ft.__version=Q.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function X(D,E,Z){if(E.image.length!==6)return;let rt=nt(D,E),it=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+Z);let Q=n.get(it);if(it.version!==Q.__version||rt===!0){e.activeTexture(i.TEXTURE0+Z);let ft=Kt.getPrimaries(Kt.workingColorSpace),xt=E.colorSpace===ui?null:Kt.getPrimaries(E.colorSpace),gt=E.colorSpace===ui||ft===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Bt=E.isCompressedTexture||E.image[0].isCompressedTexture,lt=E.image[0]&&E.image[0].isDataTexture,vt=[];for(let ot=0;ot<6;ot++)!Bt&&!lt?vt[ot]=y(E.image[ot],!0,s.maxCubemapSize):vt[ot]=lt?E.image[ot].image:E.image[ot],vt[ot]=kt(E,vt[ot]);let Pt=vt[0],Ut=r.convert(E.format,E.colorSpace),bt=r.convert(E.type),Vt=M(E.internalFormat,Ut,bt,E.colorSpace),It=E.isVideoTexture!==!0,zt=Q.__version===void 0||rt===!0,G=it.dataReady,dt=T(E,Pt);J(i.TEXTURE_CUBE_MAP,E);let et;if(Bt){It&&zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Vt,Pt.width,Pt.height);for(let ot=0;ot<6;ot++){et=vt[ot].mipmaps;for(let St=0;St<et.length;St++){let wt=et[St];E.format!==vn?Ut!==null?It?G&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,St,0,0,wt.width,wt.height,Ut,wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,St,Vt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,St,0,0,wt.width,wt.height,Ut,bt,wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,St,Vt,wt.width,wt.height,0,Ut,bt,wt.data)}}}else{if(et=E.mipmaps,It&&zt){et.length>0&&dt++;let ot=Ct(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Vt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(lt){It?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,vt[ot].width,vt[ot].height,Ut,bt,vt[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Vt,vt[ot].width,vt[ot].height,0,Ut,bt,vt[ot].data);for(let St=0;St<et.length;St++){let Gt=et[St].image[ot].image;It?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,St+1,0,0,Gt.width,Gt.height,Ut,bt,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,St+1,Vt,Gt.width,Gt.height,0,Ut,bt,Gt.data)}}else{It?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Ut,bt,vt[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Vt,Ut,bt,vt[ot]);for(let St=0;St<et.length;St++){let wt=et[St];It?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,St+1,0,0,Ut,bt,wt.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,St+1,Vt,Ut,bt,wt.image[ot])}}}m(E)&&d(i.TEXTURE_CUBE_MAP),Q.__version=it.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function $(D,E,Z,rt,it,Q){let ft=r.convert(Z.format,Z.colorSpace),xt=r.convert(Z.type),gt=M(Z.internalFormat,ft,xt,Z.colorSpace),Bt=n.get(E),lt=n.get(Z);if(lt.__renderTarget=E,!Bt.__hasExternalTextures){let vt=Math.max(1,E.width>>Q),Pt=Math.max(1,E.height>>Q);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,Q,gt,vt,Pt,E.depth,0,ft,xt,null):e.texImage2D(it,Q,gt,vt,Pt,0,ft,xt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Nt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,it,lt.__webglTexture,0,Et(E)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,it,lt.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(D,E,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,D),E.depthBuffer){let rt=E.depthTexture,it=rt&&rt.isDepthTexture?rt.type:null,Q=v(E.stencilBuffer,it),ft=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=Et(E);Nt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,Q,E.width,E.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,Q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Q,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,D)}else{let rt=E.textures;for(let it=0;it<rt.length;it++){let Q=rt[it],ft=r.convert(Q.format,Q.colorSpace),xt=r.convert(Q.type),gt=M(Q.internalFormat,ft,xt,Q.colorSpace),Bt=Et(E);Z&&Nt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,gt,E.width,E.height):Nt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt,gt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,gt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function at(D,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let rt=n.get(E.depthTexture);rt.__renderTarget=E,(!rt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),N(E.depthTexture,0);let it=rt.__webglTexture,Q=Et(E);if(E.depthTexture.format===ps)Nt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(E.depthTexture.format===Ms)Nt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function ct(D){let E=n.get(D),Z=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let rt=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),rt){let it=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,rt.removeEventListener("dispose",it)};rt.addEventListener("dispose",it),E.__depthDisposeCallback=it}E.__boundDepthTexture=rt}if(D.depthTexture&&!E.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");at(E.__webglFramebuffer,D)}else if(Z){E.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[rt]),E.__webglDepthbuffer[rt]===void 0)E.__webglDepthbuffer[rt]=i.createRenderbuffer(),tt(E.__webglDepthbuffer[rt],D,!1);else{let it=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),tt(E.__webglDepthbuffer,D,!1);else{let rt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(D,E,Z){let rt=n.get(D);E!==void 0&&$(rt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&ct(D)}function Tt(D){let E=D.texture,Z=n.get(D),rt=n.get(E);D.addEventListener("dispose",A);let it=D.textures,Q=D.isWebGLCubeRenderTarget===!0,ft=it.length>1;if(ft||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=E.version,o.memory.textures++),Q){Z.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(E.mipmaps&&E.mipmaps.length>0){Z.__webglFramebuffer[xt]=[];for(let gt=0;gt<E.mipmaps.length;gt++)Z.__webglFramebuffer[xt][gt]=i.createFramebuffer()}else Z.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){Z.__webglFramebuffer=[];for(let xt=0;xt<E.mipmaps.length;xt++)Z.__webglFramebuffer[xt]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(ft)for(let xt=0,gt=it.length;xt<gt;xt++){let Bt=n.get(it[xt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&Nt(D)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let xt=0;xt<it.length;xt++){let gt=it[xt];Z.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[xt]);let Bt=r.convert(gt.format,gt.colorSpace),lt=r.convert(gt.type),vt=M(gt.internalFormat,Bt,lt,gt.colorSpace,D.isXRRenderTarget===!0),Pt=Et(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,vt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,Z.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),tt(Z.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),J(i.TEXTURE_CUBE_MAP,E);for(let xt=0;xt<6;xt++)if(E.mipmaps&&E.mipmaps.length>0)for(let gt=0;gt<E.mipmaps.length;gt++)$(Z.__webglFramebuffer[xt][gt],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,gt);else $(Z.__webglFramebuffer[xt],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(E)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ft){for(let xt=0,gt=it.length;xt<gt;xt++){let Bt=it[xt],lt=n.get(Bt);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture),J(i.TEXTURE_2D,Bt),$(Z.__webglFramebuffer,D,Bt,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,0),m(Bt)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let xt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(xt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,rt.__webglTexture),J(xt,E),E.mipmaps&&E.mipmaps.length>0)for(let gt=0;gt<E.mipmaps.length;gt++)$(Z.__webglFramebuffer[gt],D,E,i.COLOR_ATTACHMENT0,xt,gt);else $(Z.__webglFramebuffer,D,E,i.COLOR_ATTACHMENT0,xt,0);m(E)&&d(xt),e.unbindTexture()}D.depthBuffer&&ct(D)}function ut(D){let E=D.textures;for(let Z=0,rt=E.length;Z<rt;Z++){let it=E[Z];if(m(it)){let Q=b(D),ft=n.get(it).__webglTexture;e.bindTexture(Q,ft),d(Q),e.unbindTexture()}}}let Rt=[],V=[];function Xt(D){if(D.samples>0){if(Nt(D)===!1){let E=D.textures,Z=D.width,rt=D.height,it=i.COLOR_BUFFER_BIT,Q=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(D),xt=E.length>1;if(xt)for(let gt=0;gt<E.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let gt=0;gt<E.length;gt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),xt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[gt]);let Bt=n.get(E[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Bt,0)}i.blitFramebuffer(0,0,Z,rt,0,0,Z,rt,it,i.NEAREST),c===!0&&(Rt.length=0,V.length=0,Rt.push(i.COLOR_ATTACHMENT0+gt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Rt.push(Q),V.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,V)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Rt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let gt=0;gt<E.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,ft.__webglColorRenderbuffer[gt]);let Bt=n.get(E[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){let E=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Et(D){return Math.min(s.maxSamples,D.samples)}function Nt(D){let E=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Mt(D){let E=o.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function kt(D,E){let Z=D.colorSpace,rt=D.format,it=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Z!==Cs&&Z!==ui&&(Kt.getTransfer(Z)===ie?(rt!==vn||it!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),E}function Ct(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=w,this.setTexture2D=N,this.setTexture2DArray=F,this.setTexture3D=z,this.setTextureCube=U,this.rebindTextures=pt,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=$,this.useMultisampledRTT=Nt}function c1(i,t){function e(n,s=ui){let r,o=Kt.getTransfer(s);if(n===$n)return i.UNSIGNED_BYTE;if(n===Vc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Gc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Oh)return i.BYTE;if(n===Bh)return i.SHORT;if(n===ir)return i.UNSIGNED_SHORT;if(n===kc)return i.INT;if(n===zi)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===or)return i.HALF_FLOAT;if(n===kh)return i.ALPHA;if(n===Vh)return i.RGB;if(n===vn)return i.RGBA;if(n===Gh)return i.LUMINANCE;if(n===Hh)return i.LUMINANCE_ALPHA;if(n===ps)return i.DEPTH_COMPONENT;if(n===Ms)return i.DEPTH_STENCIL;if(n===Hc)return i.RED;if(n===Wc)return i.RED_INTEGER;if(n===Wh)return i.RG;if(n===Xc)return i.RG_INTEGER;if(n===qc)return i.RGBA_INTEGER;if(n===Yr||n===Zr||n===$r||n===Jr)if(o===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pa||n===Ia||n===La||n===Da)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===La)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ua||n===Na||n===Fa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ua||n===Na)return o===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fa)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Oa||n===Ba||n===za||n===ka||n===Va||n===Ga||n===Ha||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===$a||n===Ja)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oa)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ba)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===za)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ka)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Va)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ga)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ha)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wa)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xa)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qa)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ya)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Za)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$a)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ja)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kr||n===Ka||n===ja)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Kr)return o===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ka)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ja)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xh||n===Qa||n===tc||n===ec)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Kr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function f1(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,$h(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,b,M,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),y(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,b,M):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ve&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ve&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let b=t.get(d),M=b.envMap,v=b.envMapRotation;M&&(m.envMap.value=M,Li.copy(v),Li.x*=-1,Li.y*=-1,Li.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),m.envMapRotation.value.setFromMatrix4(d1.makeRotationFromEuler(Li)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,b,M){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*b,m.scale.value=M*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,b){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ve&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function y(m,d){let b=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function p1(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,M){let v=M.program;n.uniformBlockBinding(b,v)}function l(b,M){let v=s[b.id];v===void 0&&(g(b),v=h(b),s[b.id]=v,b.addEventListener("dispose",m));let T=M.program;n.updateUBOMapping(b,T);let S=t.render.frame;r[b.id]!==S&&(f(b),r[b.id]=S)}function h(b){let M=u();b.__bindingPointIndex=M;let v=i.createBuffer(),T=b.__size,S=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,T,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let M=s[b.id],v=b.uniforms,T=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,A=v.length;S<A;S++){let R=Array.isArray(v[S])?v[S]:[v[S]];for(let _=0,x=R.length;_<x;_++){let P=R[_];if(p(P,S,_,T)===!0){let w=P.__offset,C=Array.isArray(P.value)?P.value:[P.value],I=0;for(let N=0;N<C.length;N++){let F=C[N],z=y(F);typeof F=="number"||typeof F=="boolean"?(P.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,w+I,P.__data)):F.isMatrix3?(P.__data[0]=F.elements[0],P.__data[1]=F.elements[1],P.__data[2]=F.elements[2],P.__data[3]=0,P.__data[4]=F.elements[3],P.__data[5]=F.elements[4],P.__data[6]=F.elements[5],P.__data[7]=0,P.__data[8]=F.elements[6],P.__data[9]=F.elements[7],P.__data[10]=F.elements[8],P.__data[11]=0):(F.toArray(P.__data,I),I+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,w,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,M,v,T){let S=b.value,A=M+"_"+v;if(T[A]===void 0)return typeof S=="number"||typeof S=="boolean"?T[A]=S:T[A]=S.clone(),!0;{let R=T[A];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return T[A]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function g(b){let M=b.uniforms,v=0,T=16;for(let A=0,R=M.length;A<R;A++){let _=Array.isArray(M[A])?M[A]:[M[A]];for(let x=0,P=_.length;x<P;x++){let w=_[x],C=Array.isArray(w.value)?w.value:[w.value];for(let I=0,N=C.length;I<N;I++){let F=C[I],z=y(F),U=v%T,O=U%z.boundary,q=U+O;v+=O,q!==0&&T-q<z.storage&&(v+=T-q),w.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),w.__offset=v,v+=z.storage}}}let S=v%T;return S>0&&(v+=T-S),b.__size=v,b.__cache={},this}function y(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function m(b){let M=b.target;M.removeEventListener("dispose",m);let v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function d(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}function Zc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}function Dh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function g1(i,t){let e=1-i;return e*e*t}function x1(i,t){return 2*(1-i)*i*t}function v1(i,t){return i*i*t}function Qs(i,t,e,n){return g1(i,t)+x1(i,e)+v1(i,n)}function _1(i,t){let e=1-i;return e*e*e*t}function y1(i,t){let e=1-i;return 3*e*e*i*t}function M1(i,t){return 3*(1-i)*i*i*t}function b1(i,t){return i*i*i*t}function tr(i,t,e,n,s){return _1(i,t)+y1(i,e)+M1(i,n)+b1(i,s)}function qr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function w1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Cd,Il,Rd,Uh,Pd,Xn,cn,Ve,xn,di,fs,Ll,Dl,Ul,Id,Ui,Ld,Dd,Ud,Nd,Fd,Od,Bd,zd,_a,ya,kd,Vd,Gd,Hd,Wd,Xd,qd,Yd,Zd,Ma,ba,er,xs,Sa,wa,Ta,Ea,Nh,$d,Jd,fi,Kd,jd,Qd,tf,ef,nf,sf,Fh,vs,_s,Aa,Ca,Mo,nr,Oi,Ra,Je,rf,Sr,Cn,ko,Bi,$n,Oh,Bh,ir,kc,zi,Rn,or,Vc,Gc,ys,zh,kh,Vh,vn,Gh,Hh,ps,Ms,Hc,Wc,Wh,Xc,qc,Yr,Zr,$r,Jr,Pa,Ia,La,Da,Ua,Na,Fa,Oa,Ba,za,ka,Va,Ga,Ha,Wa,Xa,qa,Ya,Za,$a,Ja,Kr,Ka,ja,Xh,Qa,tc,ec,jr,nc,Vo,Nl,Fl,Ol,of,af,cf,lf,ui,ke,Cs,bo,ie,Ki,Bl,hf,uf,df,qh,ff,pf,mf,gf,zl,kl,Yn,Qr,pi,Pe,Go,ic,Lt,Wt,Wo,Vl,Kt,Gl,Hl,Wl,Xl,ql,ji,sc,bf,eo,Sf,Ge,ge,rc,_n,no,oc,mi,k,qo,Yl,Jn,kn,pn,wr,Qi,ts,es,ri,oi,Ai,Ws,Tr,Er,Ci,wf,Xs,Zo,ki,Vn,$o,Ar,ai,Jo,Cr,Ko,ac,me,ns,mn,Tf,Ef,ci,Rr,Ze,Zl,$l,Kn,io,Af,Jl,is,Gn,Pr,qs,Cf,Rf,Kl,jl,Ql,th,Pf,ss,jo,je,gn,Hn,Qo,Wn,rs,os,eh,ta,ea,na,ia,sa,ra,Ni,Zh,li,Ir,ne,Ie,If,bs,Pn,ye,Lr,Ke,so,ro,$t,Lf,an,aa,as,$e,Ys,Te,Ce,nh,Ri,Dr,ih,Ur,Nr,Fr,ca,Or,sh,Br,xe,yn,Nf,Ff,Of,He,oo,hi,rh,oh,Ue,cs,ls,cc,ao,lc,la,Bf,zf,qn,Pi,kr,co,Jt,Vf,Gf,Hf,Wf,Xf,qf,Yf,Zf,$f,Jf,Kf,jf,Qf,tp,ep,np,ip,sp,rp,op,ap,cp,lp,hp,up,dp,fp,pp,mp,gp,xp,vp,_p,yp,Mp,bp,Sp,wp,Tp,Ep,Ap,Cp,Rp,Pp,Ip,Lp,Dp,Up,Np,Fp,Op,Bp,zp,kp,Vp,Gp,Hp,Wp,Xp,qp,Yp,Zp,$p,Jp,Kp,jp,Qp,tm,em,nm,im,sm,rm,om,am,cm,lm,hm,um,dm,fm,pm,mm,gm,xm,vm,_m,ym,Mm,bm,Sm,wm,Tm,Em,Am,Cm,Rm,Pm,Im,Lm,Dm,Um,Nm,Fm,Om,Bm,zm,km,Vm,Gm,Hm,Wm,Xm,qm,Ym,Zm,$m,Jm,Km,jm,Qm,t0,e0,n0,i0,s0,r0,o0,a0,c0,l0,h0,u0,d0,f0,p0,m0,g0,x0,v0,_0,qt,yt,An,Vr,Ii,y0,hc,ds,ah,Fi,ha,ch,ua,da,fa,pa,Di,hs,lh,lo,ho,Kh,fh,jh,Qh,tu,ph,mh,gh,xh,vh,uc,dc,fc,ma,gs,Sg,wg,Mh,Hr,Dg,Ug,Fg,Wg,mc,gc,Kg,xc,vc,e1,n1,s1,_c,oe,l1,js,h1,u1,yc,Mc,Li,d1,uo,sr,bc,ws,us,Ih,Wr,Lh,m1,Zs,$s,fo,Ts,Mn,po,Sc,Xr,ga,xa,va,Vi,wc,Tc,Ec,Ac,Cc,mo,Rc,S1,go,rr,xo,vo,Qe,jn,Es,As,Pc,Ic,Lc,bn,Gi,Dc,Uc,Nc,_o,Hi,Fc,Oc,T1,Bc,yo,$c,E1,Jc,A1,C1,R1,P1,I1,L1,D1,zc,de,mv,We=pe(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */Cd=0,Il=1,Rd=2,Uh=1,Pd=2,Xn=3,cn=0,Ve=1,xn=2,di=0,fs=1,Ll=2,Dl=3,Ul=4,Id=5,Ui=100,Ld=101,Dd=102,Ud=103,Nd=104,Fd=200,Od=201,Bd=202,zd=203,_a=204,ya=205,kd=206,Vd=207,Gd=208,Hd=209,Wd=210,Xd=211,qd=212,Yd=213,Zd=214,Ma=0,ba=1,er=2,xs=3,Sa=4,wa=5,Ta=6,Ea=7,Nh=0,$d=1,Jd=2,fi=0,Kd=1,jd=2,Qd=3,tf=4,ef=5,nf=6,sf=7,Fh=300,vs=301,_s=302,Aa=303,Ca=304,Mo=306,nr=1e3,Oi=1001,Ra=1002,Je=1003,rf=1004,Sr=1005,Cn=1006,ko=1007,Bi=1008,$n=1009,Oh=1010,Bh=1011,ir=1012,kc=1013,zi=1014,Rn=1015,or=1016,Vc=1017,Gc=1018,ys=1020,zh=35902,kh=1021,Vh=1022,vn=1023,Gh=1024,Hh=1025,ps=1026,Ms=1027,Hc=1028,Wc=1029,Wh=1030,Xc=1031,qc=1033,Yr=33776,Zr=33777,$r=33778,Jr=33779,Pa=35840,Ia=35841,La=35842,Da=35843,Ua=36196,Na=37492,Fa=37496,Oa=37808,Ba=37809,za=37810,ka=37811,Va=37812,Ga=37813,Ha=37814,Wa=37815,Xa=37816,qa=37817,Ya=37818,Za=37819,$a=37820,Ja=37821,Kr=36492,Ka=36494,ja=36495,Xh=36283,Qa=36284,tc=36285,ec=36286,jr=2300,nc=2301,Vo=2302,Nl=2400,Fl=2401,Ol=2402,of=3200,af=3201,cf=0,lf=1,ui="",ke="srgb",Cs="srgb-linear",bo="linear",ie="srgb",Ki=7680,Bl=519,hf=512,uf=513,df=514,qh=515,ff=516,pf=517,mf=518,gf=519,zl=35044,kl="300 es",Yn=2e3,Qr=2001,pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Go=Math.PI/180,ic=180/Math.PI;Lt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],y=s[0],m=s[3],d=s[6],b=s[1],M=s[4],v=s[7],T=s[2],S=s[5],A=s[8];return r[0]=o*y+a*b+c*T,r[3]=o*m+a*M+c*S,r[6]=o*d+a*v+c*A,r[1]=l*y+h*b+u*T,r[4]=l*m+h*M+u*S,r[7]=l*d+h*v+u*A,r[2]=f*y+p*b+g*T,r[5]=f*m+p*M+g*S,r[8]=f*d+p*v+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,p=l*r-o*c,g=e*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(s*l-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=f*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-a*e)*y,t[6]=p*y,t[7]=(n*c-l*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Wo.makeScale(t,e)),this}rotate(t){return this.premultiply(Wo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Wo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wo=new Wt;Vl={};Kt={enabled:!0,workingColorSpace:Cs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ie&&(i.r=Zn(i.r),i.g=Zn(i.g),i.b=Zn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ie&&(i.r=ms(i.r),i.g=ms(i.g),i.b=ms(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ui?bo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};Gl=[.64,.33,.3,.6,.15,.06],Hl=[.2126,.7152,.0722],Wl=[.3127,.329],Xl=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ql=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Kt.define({[Cs]:{primaries:Gl,whitePoint:Wl,transfer:bo,toXYZ:Xl,fromXYZ:ql,luminanceCoefficients:Hl,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:Gl,whitePoint:Wl,transfer:ie,toXYZ:Xl,fromXYZ:ql,luminanceCoefficients:Hl,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}});sc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ji===void 0&&(ji=to("canvas")),ji.width=t.width,ji.height=t.height;let n=ji.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ji}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=to("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zn(e[n]/255)*255):e[n]=Zn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bf=0,eo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=ar(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Xo(s[o].image)):r.push(Xo(s[o]))}else r=Xo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};Sf=0,Ge=class i extends pi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Oi,s=Oi,r=Cn,o=Bi,a=vn,c=$n,l=i.DEFAULT_ANISOTROPY,h=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=ar(),this.name="",this.source=new eo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nr:t.x=t.x-Math.floor(t.x);break;case Oi:t.x=t.x<0?0:1;break;case Ra:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nr:t.y=t.y-Math.floor(t.y);break;case Oi:t.y=t.y<0?0:1;break;case Ra:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=Fh;Ge.DEFAULT_ANISOTROPY=1;ge=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],g=c[9],y=c[2],m=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,v=(p+1)/2,T=(d+1)/2,S=(h+f)/4,A=(u+y)/4,R=(g+m)/4;return M>v&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=A/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=R/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=A/r,s=R/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-y)/b,this.z=(f-h)/b,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rc=class extends pi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ge(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new eo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends rc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},no=class extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},oc=class extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],y=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=y;return}if(u!==y||c!==f||l!==p||h!==g){let m=1-a,d=c*f+l*p+h*g+u*y,b=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){let T=Math.sqrt(M),S=Math.atan2(T,d*b);m=Math.sin(m*S)/T,a=Math.sin(a*S)/T}let v=a*b;if(c=c*m+f*v,l=l*m+p*v,h=h*m+g*v,u=u*m+y*v,m===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*p-l*f,t[e+1]=c*g+h*f+l*u-a*p,t[e+2]=l*g+h*p+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"YZX":this._x=f*h*u+l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u-f*p*g;break;case"XZY":this._x=f*h*u-l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qo.copy(this).projectOnVector(t),this.sub(qo)}reflect(t){return this.sub(qo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qo=new k,Yl=new mi,Jn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,pn):pn.fromBufferAttribute(r,o),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wr.copy(n.boundingBox)),wr.applyMatrix4(t.matrixWorld),this.union(wr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ws),Tr.subVectors(this.max,Ws),Qi.subVectors(t.a,Ws),ts.subVectors(t.b,Ws),es.subVectors(t.c,Ws),ri.subVectors(ts,Qi),oi.subVectors(es,ts),Ai.subVectors(Qi,es);let e=[0,-ri.z,ri.y,0,-oi.z,oi.y,0,-Ai.z,Ai.y,ri.z,0,-ri.x,oi.z,0,-oi.x,Ai.z,0,-Ai.x,-ri.y,ri.x,0,-oi.y,oi.x,0,-Ai.y,Ai.x,0];return!Yo(e,Qi,ts,es,Tr)||(e=[1,0,0,0,1,0,0,0,1],!Yo(e,Qi,ts,es,Tr))?!1:(Er.crossVectors(ri,oi),e=[Er.x,Er.y,Er.z],Yo(e,Qi,ts,es,Tr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},kn=[new k,new k,new k,new k,new k,new k,new k,new k],pn=new k,wr=new Jn,Qi=new k,ts=new k,es=new k,ri=new k,oi=new k,Ai=new k,Ws=new k,Tr=new k,Er=new k,Ci=new k;wf=new Jn,Xs=new k,Zo=new k,ki=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xs.subVectors(t,this.center);let e=Xs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xs.copy(t.center).add(Zo)),this.expandByPoint(Xs.copy(t.center).sub(Zo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Vn=new k,$o=new k,Ar=new k,ai=new k,Jo=new k,Cr=new k,Ko=new k,ac=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vn.copy(this.origin).addScaledVector(this.direction,e),Vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$o.copy(t).add(e).multiplyScalar(.5),Ar.copy(e).sub(t).normalize(),ai.copy(this.origin).sub($o);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ar),a=ai.dot(this.direction),c=-ai.dot(Ar),l=ai.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let y=1/h;u*=y,f*=y,p=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy($o).addScaledVector(Ar,f),p}intersectSphere(t,e){Vn.subVectors(t.center,this.origin);let n=Vn.dot(this.direction),s=Vn.dot(Vn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Vn)!==null}intersectTriangle(t,e,n,s,r){Jo.subVectors(e,t),Cr.subVectors(n,t),Ko.crossVectors(Jo,Cr);let o=this.direction.dot(Ko),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ai.subVectors(this.origin,t);let c=a*this.direction.dot(Cr.crossVectors(ai,Cr));if(c<0)return null;let l=a*this.direction.dot(Jo.cross(ai));if(l<0||c+l>o)return null;let h=-a*ai.dot(Ko);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},me=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,f,p,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,p,g,y,m)}set(t,e,n,s,r,o,a,c,l,h,u,f,p,g,y,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=y,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ns.setFromMatrixColumn(t,0).length(),r=1/ns.setFromMatrixColumn(t,1).length(),o=1/ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,g=a*h,y=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=f-y*l,e[9]=-a*c,e[2]=y-f*l,e[6]=g+p*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,p=c*u,g=l*h,y=l*u;e[0]=f+y*a,e[4]=g*a-p,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=y+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,p=c*u,g=l*h,y=l*u;e[0]=f-y*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=y-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,p=o*u,g=a*h,y=a*u;e[0]=c*h,e[4]=g*l-p,e[8]=f*l+y,e[1]=c*u,e[5]=y*l+f,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,p=o*l,g=a*c,y=a*l;e[0]=c*h,e[4]=y-f*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*u+g,e[10]=f-y*u}else if(t.order==="XZY"){let f=o*c,p=o*l,g=a*c,y=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+y,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tf,t,Ef)}lookAt(t,e,n){let s=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),ci.crossVectors(n,Ze),ci.lengthSq()===0&&(Math.abs(n.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),ci.crossVectors(n,Ze)),ci.normalize(),Rr.crossVectors(Ze,ci),s[0]=ci.x,s[4]=Rr.x,s[8]=Ze.x,s[1]=ci.y,s[5]=Rr.y,s[9]=Ze.y,s[2]=ci.z,s[6]=Rr.z,s[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],y=n[6],m=n[10],d=n[14],b=n[3],M=n[7],v=n[11],T=n[15],S=s[0],A=s[4],R=s[8],_=s[12],x=s[1],P=s[5],w=s[9],C=s[13],I=s[2],N=s[6],F=s[10],z=s[14],U=s[3],O=s[7],q=s[11],Y=s[15];return r[0]=o*S+a*x+c*I+l*U,r[4]=o*A+a*P+c*N+l*O,r[8]=o*R+a*w+c*F+l*q,r[12]=o*_+a*C+c*z+l*Y,r[1]=h*S+u*x+f*I+p*U,r[5]=h*A+u*P+f*N+p*O,r[9]=h*R+u*w+f*F+p*q,r[13]=h*_+u*C+f*z+p*Y,r[2]=g*S+y*x+m*I+d*U,r[6]=g*A+y*P+m*N+d*O,r[10]=g*R+y*w+m*F+d*q,r[14]=g*_+y*C+m*z+d*Y,r[3]=b*S+M*x+v*I+T*U,r[7]=b*A+M*P+v*N+T*O,r[11]=b*R+M*w+v*F+T*q,r[15]=b*_+M*C+v*z+T*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],y=t[7],m=t[11],d=t[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*p-n*c*p)+y*(+e*c*p-e*l*f+r*o*f-s*o*p+s*l*h-r*c*h)+m*(+e*l*u-e*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+d*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],y=t[13],m=t[14],d=t[15],b=u*m*l-y*f*l+y*c*p-a*m*p-u*c*d+a*f*d,M=g*f*l-h*m*l-g*c*p+o*m*p+h*c*d-o*f*d,v=h*y*l-g*u*l+g*a*p-o*y*p-h*a*d+o*u*d,T=g*u*c-h*y*c-g*a*f+o*y*f+h*a*m-o*u*m,S=e*b+n*M+s*v+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return t[0]=b*A,t[1]=(y*f*r-u*m*r-y*s*p+n*m*p+u*s*d-n*f*d)*A,t[2]=(a*m*r-y*c*r+y*s*l-n*m*l-a*s*d+n*c*d)*A,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*p-n*c*p)*A,t[4]=M*A,t[5]=(h*m*r-g*f*r+g*s*p-e*m*p-h*s*d+e*f*d)*A,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*d-e*c*d)*A,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*p+e*c*p)*A,t[8]=v*A,t[9]=(g*u*r-h*y*r-g*n*p+e*y*p+h*n*d-e*u*d)*A,t[10]=(o*y*r-g*a*r+g*n*l-e*y*l-o*n*d+e*a*d)*A,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*p-e*a*p)*A,t[12]=T*A,t[13]=(h*y*s-g*u*s+g*n*f-e*y*f-h*n*m+e*u*m)*A,t[14]=(g*a*s-o*y*s-g*n*c+e*y*c+o*n*m-e*a*m)*A,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,p=r*h,g=r*u,y=o*h,m=o*u,d=a*u,b=c*l,M=c*h,v=c*u,T=n.x,S=n.y,A=n.z;return s[0]=(1-(y+d))*T,s[1]=(p+v)*T,s[2]=(g-M)*T,s[3]=0,s[4]=(p-v)*S,s[5]=(1-(f+d))*S,s[6]=(m+b)*S,s[7]=0,s[8]=(g+M)*A,s[9]=(m-b)*A,s[10]=(1-(f+y))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ns.set(s[0],s[1],s[2]).length(),o=ns.set(s[4],s[5],s[6]).length(),a=ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],mn.copy(this);let l=1/r,h=1/o,u=1/a;return mn.elements[0]*=l,mn.elements[1]*=l,mn.elements[2]*=l,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=u,mn.elements[9]*=u,mn.elements[10]*=u,e.setFromRotationMatrix(mn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Yn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,g;if(a===Yn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Qr)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Yn){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*l,p=(n+s)*h,g,y;if(a===Yn)g=(o+r)*u,y=-2*u;else if(a===Qr)g=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=y,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ns=new k,mn=new me,Tf=new k(0,0,0),Ef=new k(1,1,1),ci=new k,Rr=new k,Ze=new k,Zl=new me,$l=new mi,Kn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $l.setFromEuler(this),this.setFromQuaternion($l,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";io=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Af=0,Jl=new k,is=new mi,Gn=new me,Pr=new k,qs=new k,Cf=new k,Rf=new mi,Kl=new k(1,0,0),jl=new k(0,1,0),Ql=new k(0,0,1),th={type:"added"},Pf={type:"removed"},ss={type:"childadded",child:null},jo={type:"childremoved",child:null},je=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new Kn,n=new mi,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new Wt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.multiply(is),this}rotateOnWorldAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.premultiply(is),this}rotateX(t){return this.rotateOnAxis(Kl,t)}rotateY(t){return this.rotateOnAxis(jl,t)}rotateZ(t){return this.rotateOnAxis(Ql,t)}translateOnAxis(t,e){return Jl.copy(t).applyQuaternion(this.quaternion),this.position.add(Jl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kl,t)}translateY(t){return this.translateOnAxis(jl,t)}translateZ(t){return this.translateOnAxis(Ql,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Pr.copy(t):Pr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(qs,Pr,this.up):Gn.lookAt(Pr,qs,this.up),this.quaternion.setFromRotationMatrix(Gn),s&&(Gn.extractRotation(s.matrixWorld),is.setFromRotationMatrix(Gn),this.quaternion.premultiply(is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(th),ss.child=t,this.dispatchEvent(ss),ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pf),jo.child=t,this.dispatchEvent(jo),jo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(th),ss.child=t,this.dispatchEvent(ss),ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,t,Cf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,Rf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};je.DEFAULT_UP=new k(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;gn=new k,Hn=new k,Qo=new k,Wn=new k,rs=new k,os=new k,eh=new k,ta=new k,ea=new k,na=new k,ia=new ge,sa=new ge,ra=new ge,Ni=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gn.subVectors(t,e),s.cross(gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){gn.subVectors(s,e),Hn.subVectors(n,e),Qo.subVectors(t,e);let o=gn.dot(gn),a=gn.dot(Hn),c=gn.dot(Qo),l=Hn.dot(Hn),h=Hn.dot(Qo),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Wn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Wn.x),c.addScaledVector(o,Wn.y),c.addScaledVector(a,Wn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return ia.setScalar(0),sa.setScalar(0),ra.setScalar(0),ia.fromBufferAttribute(t,e),sa.fromBufferAttribute(t,n),ra.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ia,r.x),o.addScaledVector(sa,r.y),o.addScaledVector(ra,r.z),o}static isFrontFacing(t,e,n,s){return gn.subVectors(n,e),Hn.subVectors(t,e),gn.cross(Hn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),gn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;rs.subVectors(s,n),os.subVectors(r,n),ta.subVectors(t,n);let c=rs.dot(ta),l=os.dot(ta);if(c<=0&&l<=0)return e.copy(n);ea.subVectors(t,s);let h=rs.dot(ea),u=os.dot(ea);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(rs,o);na.subVectors(t,r);let p=rs.dot(na),g=os.dot(na);if(g>=0&&p<=g)return e.copy(r);let y=p*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(os,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return eh.subVectors(r,s),a=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(eh,a);let d=1/(m+y+f);return o=y*d,a=f*d,e.copy(n).addScaledVector(rs,o).addScaledVector(os,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Ir={h:0,s:0,l:0};ne=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=xf(t,1),e=Ae(e,0,1),n=Ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=oa(o,r,t+1/3),this.g=oa(o,r,t),this.b=oa(o,r,t-1/3)}return Kt.toWorkingColorSpace(this,s),this}setStyle(t,e=ke){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let n=Zh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return Kt.fromWorkingColorSpace(Ie.copy(this),t),Math.round(Ae(Ie.r*255,0,255))*65536+Math.round(Ae(Ie.g*255,0,255))*256+Math.round(Ae(Ie.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(Ie.copy(this),e);let n=Ie.r,s=Ie.g,r=Ie.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t=ke){Kt.fromWorkingColorSpace(Ie.copy(this),t);let e=Ie.r,n=Ie.g,s=Ie.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(Ir);let n=Ho(li.h,Ir.h,e),s=Ho(li.s,Ir.s,e),r=Ho(li.l,Ir.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ie=new ne;ne.NAMES=Zh;If=0,bs=class extends pi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=ar(),this.name="",this.blending=fs,this.side=cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_a,this.blendDst=ya,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fs&&(n.blending=this.blending),this.side!==cn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_a&&(n.blendSrc=this.blendSrc),this.blendDst!==ya&&(n.blendDst=this.blendDst),this.blendEquation!==Ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Pn=class extends bs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ye=new k,Lr=new Lt,Ke=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zl,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Lr.fromBufferAttribute(this,e),Lr.applyMatrix3(t),this.setXY(e,Lr.x,Lr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix3(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Hs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hs(e,this.array)),e}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hs(e,this.array)),e}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hs(e,this.array)),e}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array),r=ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==zl&&(t.usage=this.usage),t}},so=class extends Ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}},ro=class extends Ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}},$t=class extends Ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},Lf=0,an=new me,aa=new je,as=new k,$e=new Jn,Ys=new Jn,Te=new k,Ce=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yh(t)?ro:so)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,n){return an.makeTranslation(t,e,n),this.applyMatrix4(an),this}scale(t,e,n){return an.makeScale(t,e,n),this.applyMatrix4(an),this}lookAt(t){return aa.lookAt(t),aa.updateMatrix(),this.applyMatrix4(aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];$e.setFromBufferAttribute(r),this.morphTargetsRelative?(Te.addVectors(this.boundingBox.min,$e.min),this.boundingBox.expandByPoint(Te),Te.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(Te)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ys.setFromBufferAttribute(a),this.morphTargetsRelative?(Te.addVectors($e.min,Ys.min),$e.expandByPoint(Te),Te.addVectors($e.max,Ys.max),$e.expandByPoint(Te)):($e.expandByPoint(Ys.min),$e.expandByPoint(Ys.max))}$e.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Te.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Te));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Te.fromBufferAttribute(a,l),c&&(as.fromBufferAttribute(t,l),Te.add(as)),s=Math.max(s,n.distanceToSquared(Te))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ke(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new k,c[R]=new k;let l=new k,h=new k,u=new k,f=new Lt,p=new Lt,g=new Lt,y=new k,m=new k;function d(R,_,x){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,x),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,_),g.fromBufferAttribute(r,x),h.sub(l),u.sub(l),p.sub(f),g.sub(f);let P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),a[R].add(y),a[_].add(y),a[x].add(y),c[R].add(m),c[_].add(m),c[x].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let R=0,_=b.length;R<_;++R){let x=b[R],P=x.start,w=x.count;for(let C=P,I=P+w;C<I;C+=3)d(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let M=new k,v=new k,T=new k,S=new k;function A(R){T.fromBufferAttribute(s,R),S.copy(T);let _=a[R];M.copy(_),M.sub(T.multiplyScalar(T.dot(_))).normalize(),v.crossVectors(S,_);let P=v.dot(c[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,P)}for(let R=0,_=b.length;R<_;++R){let x=b[R],P=x.start,w=x.count;for(let C=P,I=P+w;C<I;C+=3)A(t.getX(C+0)),A(t.getX(C+1)),A(t.getX(C+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new k,r=new k,o=new k,a=new k,c=new k,l=new k,h=new k,u=new k;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),y=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Te.fromBufferAttribute(t,e),Te.normalize(),t.setXYZ(e,Te.x,Te.y,Te.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),p=0,g=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?p=c[y]*a.data.stride+a.offset:p=c[y]*h;for(let d=0;d<h;d++)f[g++]=l[p++]}return new Ke(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],p=t(f,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nh=new me,Ri=new ac,Dr=new ki,ih=new k,Ur=new k,Nr=new k,Fr=new k,ca=new k,Or=new k,sh=new k,Br=new k,xe=class extends je{constructor(t=new Ce,e=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Or.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(ca.fromBufferAttribute(u,t),o?Or.addScaledVector(ca,h):Or.addScaledVector(ca.sub(e),h))}e.add(Or)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere),Dr.applyMatrix4(r),Ri.copy(t.ray).recast(t.near),!(Dr.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(Dr,ih)===null||Ri.origin.distanceToSquared(ih)>(t.far-t.near)**2))&&(nh.copy(r).invert(),Ri.copy(t.ray).applyMatrix4(nh),!(n.boundingBox!==null&&Ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ri)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],d=o[m.materialIndex],b=Math.max(m.start,p.start),M=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,T=M;v<T;v+=3){let S=a.getX(v),A=a.getX(v+1),R=a.getX(v+2);s=zr(this,d,t,n,l,h,u,S,A,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=g,d=y;m<d;m+=3){let b=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);s=zr(this,o,t,n,l,h,u,b,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],d=o[m.materialIndex],b=Math.max(m.start,p.start),M=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,T=M;v<T;v+=3){let S=v,A=v+1,R=v+2;s=zr(this,d,t,n,l,h,u,S,A,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let m=g,d=y;m<d;m+=3){let b=m,M=m+1,v=m+2;s=zr(this,o,t,n,l,h,u,b,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};yn=class i extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function g(y,m,d,b,M,v,T,S,A,R,_){let x=v/A,P=T/R,w=v/2,C=T/2,I=S/2,N=A+1,F=R+1,z=0,U=0,O=new k;for(let q=0;q<F;q++){let Y=q*P-C;for(let J=0;J<N;J++){let nt=J*x-w;O[y]=nt*b,O[m]=Y*M,O[d]=I,l.push(O.x,O.y,O.z),O[y]=0,O[m]=0,O[d]=S>0?1:-1,h.push(O.x,O.y,O.z),u.push(J/A),u.push(1-q/R),z+=1}}for(let q=0;q<R;q++)for(let Y=0;Y<A;Y++){let J=f+Y+N*q,nt=f+Y+N*(q+1),B=f+(Y+1)+N*(q+1),X=f+(Y+1)+N*q;c.push(J,nt,X),c.push(nt,B,X),U+=6}a.addGroup(p,U,_),p+=U,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};Nf={clone:Ss,merge:De},Ff=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Of=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,He=class extends bs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ff,this.fragmentShader=Of,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ss(t.uniforms),this.uniformsGroups=Uf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},oo=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Yn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hi=new k,rh=new Lt,oh=new Lt,Ue=class extends oo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ic*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Go*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ic*2*Math.atan(Math.tan(Go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hi.x,hi.y).multiplyScalar(-t/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-t/hi.z)}getViewSize(t,e){return this.getViewBounds(t,rh,oh),e.subVectors(oh,rh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Go*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},cs=-90,ls=1,cc=class extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ue(cs,ls,t,e);s.layers=this.layers,this.add(s);let r=new Ue(cs,ls,t,e);r.layers=this.layers,this.add(r);let o=new Ue(cs,ls,t,e);o.layers=this.layers,this.add(o);let a=new Ue(cs,ls,t,e);a.layers=this.layers,this.add(a);let c=new Ue(cs,ls,t,e);c.layers=this.layers,this.add(c);let l=new Ue(cs,ls,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ao=class extends Ge{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:vs,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},lc=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ao(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new yn(5,5,5),r=new He({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:di});r.uniforms.tEquirect.value=e;let o=new xe(s,r),a=e.minFilter;return e.minFilter===Bi&&(e.minFilter=Cn),new cc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},la=new k,Bf=new k,zf=new Wt,qn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=la.subVectors(n,e).cross(Bf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(la),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||zf.getNormalMatrix(t),s=this.coplanarPoint(la).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Pi=new ki,kr=new k,co=class{constructor(t=new qn,e=new qn,n=new qn,s=new qn,r=new qn,o=new qn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],p=s[8],g=s[9],y=s[10],m=s[11],d=s[12],b=s[13],M=s[14],v=s[15];if(n[0].setComponents(c-r,f-l,m-p,v-d).normalize(),n[1].setComponents(c+r,f+l,m+p,v+d).normalize(),n[2].setComponents(c+o,f+h,m+g,v+b).normalize(),n[3].setComponents(c-o,f-h,m-g,v-b).normalize(),n[4].setComponents(c-a,f-u,m-y,v-M).normalize(),e===Yn)n[5].setComponents(c+a,f+u,m+y,v+M).normalize();else if(e===Qr)n[5].setComponents(a,u,y,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(t){return Pi.center.set(0,0,0),Pi.radius=.7071067811865476,Pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(kr.x=s.normal.x>0?t.max.x:t.min.x,kr.y=s.normal.y>0?t.max.y:t.min.y,kr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(kr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};Jt=class i extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,p=[],g=[],y=[],m=[];for(let d=0;d<h;d++){let b=d*f-o;for(let M=0;M<l;M++){let v=M*u-r;g.push(v,-b,0),y.push(0,0,1),m.push(M/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let b=0;b<a;b++){let M=b+l*d,v=b+l*(d+1),T=b+1+l*(d+1),S=b+1+l*d;p.push(M,v,S),p.push(v,T,S)}this.setIndex(p),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(y,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Vf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Hf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Zf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$f=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Jf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,tp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ep=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,op=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,hp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,up=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,dp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,fp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",vp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_p=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,bp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,wp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ep=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ap=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Rp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Dp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Up=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Np=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,zp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,kp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Gp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$p=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Jp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,em=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,im=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,rm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,um=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,gm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_m=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ym=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Sm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,wm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Tm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Em=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Am=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Cm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Pm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Um=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Nm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,zm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,km=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ym=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Zm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,$m=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Km=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Qm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,t0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,e0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,n0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,i0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,s0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,r0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,o0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,a0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,c0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,l0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,h0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,u0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,d0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,f0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,p0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,m0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,g0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,x0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,v0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qt={alphahash_fragment:Vf,alphahash_pars_fragment:Gf,alphamap_fragment:Hf,alphamap_pars_fragment:Wf,alphatest_fragment:Xf,alphatest_pars_fragment:qf,aomap_fragment:Yf,aomap_pars_fragment:Zf,batching_pars_vertex:$f,batching_vertex:Jf,begin_vertex:Kf,beginnormal_vertex:jf,bsdfs:Qf,iridescence_fragment:tp,bumpmap_pars_fragment:ep,clipping_planes_fragment:np,clipping_planes_pars_fragment:ip,clipping_planes_pars_vertex:sp,clipping_planes_vertex:rp,color_fragment:op,color_pars_fragment:ap,color_pars_vertex:cp,color_vertex:lp,common:hp,cube_uv_reflection_fragment:up,defaultnormal_vertex:dp,displacementmap_pars_vertex:fp,displacementmap_vertex:pp,emissivemap_fragment:mp,emissivemap_pars_fragment:gp,colorspace_fragment:xp,colorspace_pars_fragment:vp,envmap_fragment:_p,envmap_common_pars_fragment:yp,envmap_pars_fragment:Mp,envmap_pars_vertex:bp,envmap_physical_pars_fragment:Dp,envmap_vertex:Sp,fog_vertex:wp,fog_pars_vertex:Tp,fog_fragment:Ep,fog_pars_fragment:Ap,gradientmap_pars_fragment:Cp,lightmap_pars_fragment:Rp,lights_lambert_fragment:Pp,lights_lambert_pars_fragment:Ip,lights_pars_begin:Lp,lights_toon_fragment:Up,lights_toon_pars_fragment:Np,lights_phong_fragment:Fp,lights_phong_pars_fragment:Op,lights_physical_fragment:Bp,lights_physical_pars_fragment:zp,lights_fragment_begin:kp,lights_fragment_maps:Vp,lights_fragment_end:Gp,logdepthbuf_fragment:Hp,logdepthbuf_pars_fragment:Wp,logdepthbuf_pars_vertex:Xp,logdepthbuf_vertex:qp,map_fragment:Yp,map_pars_fragment:Zp,map_particle_fragment:$p,map_particle_pars_fragment:Jp,metalnessmap_fragment:Kp,metalnessmap_pars_fragment:jp,morphinstance_vertex:Qp,morphcolor_vertex:tm,morphnormal_vertex:em,morphtarget_pars_vertex:nm,morphtarget_vertex:im,normal_fragment_begin:sm,normal_fragment_maps:rm,normal_pars_fragment:om,normal_pars_vertex:am,normal_vertex:cm,normalmap_pars_fragment:lm,clearcoat_normal_fragment_begin:hm,clearcoat_normal_fragment_maps:um,clearcoat_pars_fragment:dm,iridescence_pars_fragment:fm,opaque_fragment:pm,packing:mm,premultiplied_alpha_fragment:gm,project_vertex:xm,dithering_fragment:vm,dithering_pars_fragment:_m,roughnessmap_fragment:ym,roughnessmap_pars_fragment:Mm,shadowmap_pars_fragment:bm,shadowmap_pars_vertex:Sm,shadowmap_vertex:wm,shadowmask_pars_fragment:Tm,skinbase_vertex:Em,skinning_pars_vertex:Am,skinning_vertex:Cm,skinnormal_vertex:Rm,specularmap_fragment:Pm,specularmap_pars_fragment:Im,tonemapping_fragment:Lm,tonemapping_pars_fragment:Dm,transmission_fragment:Um,transmission_pars_fragment:Nm,uv_pars_fragment:Fm,uv_pars_vertex:Om,uv_vertex:Bm,worldpos_vertex:zm,background_vert:km,background_frag:Vm,backgroundCube_vert:Gm,backgroundCube_frag:Hm,cube_vert:Wm,cube_frag:Xm,depth_vert:qm,depth_frag:Ym,distanceRGBA_vert:Zm,distanceRGBA_frag:$m,equirect_vert:Jm,equirect_frag:Km,linedashed_vert:jm,linedashed_frag:Qm,meshbasic_vert:t0,meshbasic_frag:e0,meshlambert_vert:n0,meshlambert_frag:i0,meshmatcap_vert:s0,meshmatcap_frag:r0,meshnormal_vert:o0,meshnormal_frag:a0,meshphong_vert:c0,meshphong_frag:l0,meshphysical_vert:h0,meshphysical_frag:u0,meshtoon_vert:d0,meshtoon_frag:f0,points_vert:p0,points_frag:m0,shadow_vert:g0,shadow_frag:x0,sprite_vert:v0,sprite_frag:_0},yt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},An={basic:{uniforms:De([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:De([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new ne(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:De([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:De([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:De([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new ne(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:De([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:De([yt.points,yt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:De([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:De([yt.common,yt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:De([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:De([yt.sprite,yt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:De([yt.common,yt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:De([yt.lights,yt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};An.physical={uniforms:De([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};Vr={r:0,b:0,g:0},Ii=new Kn,y0=new me;hc=class extends oo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ds=4,ah=[.125,.215,.35,.446,.526,.582],Fi=20,ha=new hc,ch=new ne,ua=null,da=0,fa=0,pa=!1,Di=(1+Math.sqrt(5))/2,hs=1/Di,lh=[new k(-Di,hs,0),new k(Di,hs,0),new k(-hs,0,Di),new k(hs,0,Di),new k(0,Di,-hs),new k(0,Di,hs),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],lo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ua=this._renderer.getRenderTarget(),da=this._renderer.getActiveCubeFace(),fa=this._renderer.getActiveMipmapLevel(),pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ua,da,fa),this._renderer.xr.enabled=pa,t.scissorTest=!1,Gr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vs||t.mapping===_s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ua=this._renderer.getRenderTarget(),da=this._renderer.getActiveCubeFace(),fa=this._renderer.getActiveMipmapLevel(),pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:or,format:vn,colorSpace:Cs,depthBuffer:!1},s=hh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=A0(r)),this._blurMaterial=C0(r,t,e)}return s}_compileMaterial(t){let e=new xe(this._lodPlanes[0],t);this._renderer.compile(e,ha)}_sceneToCubeUV(t,e,n,s){let a=new Ue(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(ch),h.toneMapping=fi,h.autoClear=!1;let p=new Pn({name:"PMREM.Background",side:Ve,depthWrite:!1,depthTest:!1}),g=new xe(new yn,p),y=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,y=!0):(p.color.copy(ch),y=!0);for(let d=0;d<6;d++){let b=d%3;b===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):b===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let M=this._cubeSize;Gr(s,b*M,d>2?M:0,M,M),h.setRenderTarget(s),y&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===vs||t.mapping===_s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=dh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new xe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Gr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ha)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=lh[(s-r-1)%lh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new xe(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Fi-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):Fi;m>Fi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Fi}`);let d=[],b=0;for(let A=0;A<Fi;++A){let R=A/y,_=Math.exp(-R*R/2);d.push(_),A===0?b+=_:A<m&&(b+=2*_)}for(let A=0;A<d.length;A++)d[A]=d[A]/b;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;let v=this._sizeLods[s],T=3*v*(s>M-ds?s-M+ds:0),S=4*(this._cubeSize-v);Gr(e,T,S,3*v,2*v),c.setRenderTarget(e),c.render(u,ha)}};ho=class extends Ge{constructor(t,e,n,s,r,o,a,c,l,h=ps){if(h!==ps&&h!==Ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ps&&(n=zi),n===void 0&&h===Ms&&(n=ys),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Je,this.minFilter=c!==void 0?c:Je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Kh=new Ge,fh=new ho(1,1),jh=new no,Qh=new oc,tu=new ao,ph=[],mh=[],gh=new Float32Array(16),xh=new Float32Array(9),vh=new Float32Array(4);uc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=eg(e.type)}},dc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Mg(e.type)}},fc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},ma=/(\w+)(\])?(\[|\.)?/g;gs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);bg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};Sg=37297,wg=0;Mh=new Wt;Hr=new k;Dg=/^[ \t]*#include +<([\w\d./]+)>/gm;Ug=new Map;Fg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Wg=0,mc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new gc(t),e.set(t,n)),n}},gc=class{constructor(t){this.id=Wg++,this.code=t,this.usedTimes=0}};Kg=0;xc=class extends bs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=of,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},vc=class extends bs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},e1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;s1={[Ma]:ba,[er]:Ta,[Sa]:Ea,[xs]:wa,[ba]:Ma,[Ta]:er,[Ea]:Sa,[wa]:xs};_c=class extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},oe=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},l1={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),d=this._getHandJoint(l,y);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(l1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},h1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,yc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ge,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new He({vertexShader:h1,fragmentShader:u1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xe(new Jt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mc=class extends pi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,g=null,y=new yc,m=e.getContextAttributes(),d=null,b=null,M=[],v=[],T=new Lt,S=null,A=new Ue;A.viewport=new ge;let R=new Ue;R.viewport=new ge;let _=[A,R],x=new _c,P=null,w=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let X=M[B];return X===void 0&&(X=new js,M[B]=X),X.getTargetRaySpace()},this.getControllerGrip=function(B){let X=M[B];return X===void 0&&(X=new js,M[B]=X),X.getGripSpace()},this.getHand=function(B){let X=M[B];return X===void 0&&(X=new js,M[B]=X),X.getHandSpace()};function C(B){let X=v.indexOf(B.inputSource);if(X===-1)return;let $=M[X];$!==void 0&&($.update(B.inputSource,B.frame,l||o),$.dispatchEvent({type:B.type,data:B.inputSource}))}function I(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",N);for(let B=0;B<M.length;B++){let X=v[B];X!==null&&(v[B]=null,M[B].disconnect(X))}P=null,w=null,y.reset(),t.setRenderTarget(d),p=null,f=null,u=null,s=null,b=null,nt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",I),s.addEventListener("inputsourceschange",N),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){let X={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,X),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new _n(p.framebufferWidth,p.framebufferHeight,{format:vn,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let X=null,$=null,tt=null;m.depth&&(tt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,X=m.stencil?Ms:ps,$=m.stencil?ys:zi);let at={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(at),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new _n(f.textureWidth,f.textureHeight,{format:vn,type:$n,depthTexture:new ho(f.textureWidth,f.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function N(B){for(let X=0;X<B.removed.length;X++){let $=B.removed[X],tt=v.indexOf($);tt>=0&&(v[tt]=null,M[tt].disconnect($))}for(let X=0;X<B.added.length;X++){let $=B.added[X],tt=v.indexOf($);if(tt===-1){for(let ct=0;ct<M.length;ct++)if(ct>=v.length){v.push($),tt=ct;break}else if(v[ct]===null){v[ct]=$,tt=ct;break}if(tt===-1)break}let at=M[tt];at&&at.connect($)}}let F=new k,z=new k;function U(B,X,$){F.setFromMatrixPosition(X.matrixWorld),z.setFromMatrixPosition($.matrixWorld);let tt=F.distanceTo(z),at=X.projectionMatrix.elements,ct=$.projectionMatrix.elements,pt=at[14]/(at[10]-1),Tt=at[14]/(at[10]+1),ut=(at[9]+1)/at[5],Rt=(at[9]-1)/at[5],V=(at[8]-1)/at[0],Xt=(ct[8]+1)/ct[0],Et=pt*V,Nt=pt*Xt,Mt=tt/(-V+Xt),kt=Mt*-V;if(X.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(kt),B.translateZ(Mt),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),at[10]===-1)B.projectionMatrix.copy(X.projectionMatrix),B.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let Ct=pt+Mt,D=Tt+Mt,E=Et-kt,Z=Nt+(tt-kt),rt=ut*Tt/D*Ct,it=Rt*Tt/D*Ct;B.projectionMatrix.makePerspective(E,Z,rt,it,Ct,D),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function O(B,X){X===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(X.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let X=B.near,$=B.far;y.texture!==null&&(y.depthNear>0&&(X=y.depthNear),y.depthFar>0&&($=y.depthFar)),x.near=R.near=A.near=X,x.far=R.far=A.far=$,(P!==x.near||w!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),P=x.near,w=x.far),A.layers.mask=B.layers.mask|2,R.layers.mask=B.layers.mask|4,x.layers.mask=A.layers.mask|R.layers.mask;let tt=B.parent,at=x.cameras;O(x,tt);for(let ct=0;ct<at.length;ct++)O(at[ct],tt);at.length===2?U(x,A,R):x.projectionMatrix.copy(A.projectionMatrix),q(B,x,tt)};function q(B,X,$){$===null?B.matrix.copy(X.matrixWorld):(B.matrix.copy($.matrixWorld),B.matrix.invert(),B.matrix.multiply(X.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(X.projectionMatrix),B.projectionMatrixInverse.copy(X.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=ic*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(B){c=B,f!==null&&(f.fixedFoveation=B),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=B)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(x)};let Y=null;function J(B,X){if(h=X.getViewerPose(l||o),g=X,h!==null){let $=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let tt=!1;$.length!==x.cameras.length&&(x.cameras.length=0,tt=!0);for(let ct=0;ct<$.length;ct++){let pt=$[ct],Tt=null;if(p!==null)Tt=p.getViewport(pt);else{let Rt=u.getViewSubImage(f,pt);Tt=Rt.viewport,ct===0&&(t.setRenderTargetTextures(b,Rt.colorTexture,f.ignoreDepthValues?void 0:Rt.depthStencilTexture),t.setRenderTarget(b))}let ut=_[ct];ut===void 0&&(ut=new Ue,ut.layers.enable(ct),ut.viewport=new ge,_[ct]=ut),ut.matrix.fromArray(pt.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(pt.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),ct===0&&(x.matrix.copy(ut.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),tt===!0&&x.cameras.push(ut)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")){let ct=u.getDepthInformation($[0]);ct&&ct.isValid&&ct.texture&&y.init(t,ct,s.renderState)}}for(let $=0;$<M.length;$++){let tt=v[$],at=M[$];tt!==null&&at!==void 0&&at.update(tt,X,l||o)}Y&&Y(B,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),g=null}let nt=new Jh;nt.setAnimationLoop(J),this.setAnimationLoop=function(B){Y=B},this.dispose=function(){}}},Li=new Kn,d1=new me;uo=class{constructor(t={}){let{canvas:e=vf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,d=null,b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ke,this.toneMapping=fi,this.toneMappingExposure=1;let v=this,T=!1,S=0,A=0,R=null,_=-1,x=null,P=new ge,w=new ge,C=null,I=new ne(0),N=0,F=e.width,z=e.height,U=1,O=null,q=null,Y=new ge(0,0,F,z),J=new ge(0,0,F,z),nt=!1,B=new co,X=!1,$=!1,tt=new me,at=new me,ct=new k,pt=new ge,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function Rt(){return R===null?U:1}let V=n;function Xt(L,W){return e.getContext(L,W)}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",wt,!1),V===null){let W="webgl2";if(V=Xt(W,L),V===null)throw Xt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Et,Nt,Mt,kt,Ct,D,E,Z,rt,it,Q,ft,xt,gt,Bt,lt,vt,Pt,Ut,bt,Vt,It,zt,G;function dt(){Et=new P0(V),Et.init(),It=new c1(V,Et),Nt=new w0(V,Et,t,It),Mt=new r1(V,Et),Nt.reverseDepthBuffer&&f&&Mt.buffers.depth.setReversed(!0),kt=new D0(V),Ct=new qg,D=new a1(V,Et,Mt,Ct,Nt,It,kt),E=new E0(v),Z=new R0(v),rt=new kf(V),zt=new b0(V,rt),it=new I0(V,rt,kt,zt),Q=new N0(V,it,rt,kt),Ut=new U0(V,Nt,D),lt=new T0(Ct),ft=new Xg(v,E,Z,Et,Nt,zt,lt),xt=new f1(v,Ct),gt=new Zg,Bt=new t1(Et),Pt=new M0(v,E,Z,Mt,Q,p,c),vt=new i1(v,Q,Nt),G=new p1(V,kt,Nt,Mt),bt=new S0(V,Et,kt),Vt=new L0(V,Et,kt),kt.programs=ft.programs,v.capabilities=Nt,v.extensions=Et,v.properties=Ct,v.renderLists=gt,v.shadowMap=vt,v.state=Mt,v.info=kt}dt();let et=new Mc(v,V);this.xr=et,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let L=Et.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Et.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(L){L!==void 0&&(U=L,this.setSize(F,z,!1))},this.getSize=function(L){return L.set(F,z)},this.setSize=function(L,W,K=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=L,z=W,e.width=Math.floor(L*U),e.height=Math.floor(W*U),K===!0&&(e.style.width=L+"px",e.style.height=W+"px"),this.setViewport(0,0,L,W)},this.getDrawingBufferSize=function(L){return L.set(F*U,z*U).floor()},this.setDrawingBufferSize=function(L,W,K){F=L,z=W,U=K,e.width=Math.floor(L*K),e.height=Math.floor(W*K),this.setViewport(0,0,L,W)},this.getCurrentViewport=function(L){return L.copy(P)},this.getViewport=function(L){return L.copy(Y)},this.setViewport=function(L,W,K,j){L.isVector4?Y.set(L.x,L.y,L.z,L.w):Y.set(L,W,K,j),Mt.viewport(P.copy(Y).multiplyScalar(U).round())},this.getScissor=function(L){return L.copy(J)},this.setScissor=function(L,W,K,j){L.isVector4?J.set(L.x,L.y,L.z,L.w):J.set(L,W,K,j),Mt.scissor(w.copy(J).multiplyScalar(U).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(L){Mt.setScissorTest(nt=L)},this.setOpaqueSort=function(L){O=L},this.setTransparentSort=function(L){q=L},this.getClearColor=function(L){return L.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(L=!0,W=!0,K=!0){let j=0;if(L){let H=!1;if(R!==null){let ht=R.texture.format;H=ht===qc||ht===Xc||ht===Wc}if(H){let ht=R.texture.type,mt=ht===$n||ht===zi||ht===ir||ht===ys||ht===Vc||ht===Gc,_t=Pt.getClearColor(),At=Pt.getClearAlpha(),Ot=_t.r,Ht=_t.g,Dt=_t.b;mt?(g[0]=Ot,g[1]=Ht,g[2]=Dt,g[3]=At,V.clearBufferuiv(V.COLOR,0,g)):(y[0]=Ot,y[1]=Ht,y[2]=Dt,y[3]=At,V.clearBufferiv(V.COLOR,0,y))}else j|=V.COLOR_BUFFER_BIT}W&&(j|=V.DEPTH_BUFFER_BIT),K&&(j|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),gt.dispose(),Bt.dispose(),Ct.dispose(),E.dispose(),Z.dispose(),Q.dispose(),zt.dispose(),G.dispose(),ft.dispose(),et.dispose(),et.removeEventListener("sessionstart",Os),et.removeEventListener("sessionend",Bs),Tn.stop()};function ot(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let L=kt.autoReset,W=vt.enabled,K=vt.autoUpdate,j=vt.needsUpdate,H=vt.type;dt(),kt.autoReset=L,vt.enabled=W,vt.autoUpdate=K,vt.needsUpdate=j,vt.type=H}function wt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Gt(L){let W=L.target;W.removeEventListener("dispose",Gt),he(W)}function he(L){we(L),Ct.remove(L)}function we(L){let W=Ct.get(L).programs;W!==void 0&&(W.forEach(function(K){ft.releaseProgram(K)}),L.isShaderMaterial&&ft.releaseShaderCache(L))}this.renderBufferDirect=function(L,W,K,j,H,ht){W===null&&(W=Tt);let mt=H.isMesh&&H.matrixWorld.determinant()<0,_t=No(L,W,K,j,H);Mt.setMaterial(j,mt);let At=K.index,Ot=1;if(j.wireframe===!0){if(At=it.getWireframeAttribute(K),At===void 0)return;Ot=2}let Ht=K.drawRange,Dt=K.attributes.position,Qt=Ht.start*Ot,re=(Ht.start+Ht.count)*Ot;ht!==null&&(Qt=Math.max(Qt,ht.start*Ot),re=Math.min(re,(ht.start+ht.count)*Ot)),At!==null?(Qt=Math.max(Qt,0),re=Math.min(re,At.count)):Dt!=null&&(Qt=Math.max(Qt,0),re=Math.min(re,Dt.count));let ce=re-Qt;if(ce<0||ce===1/0)return;zt.setup(H,j,_t,K,At);let Be,te=bt;if(At!==null&&(Be=rt.get(At),te=Vt,te.setIndex(Be)),H.isMesh)j.wireframe===!0?(Mt.setLineWidth(j.wireframeLinewidth*Rt()),te.setMode(V.LINES)):te.setMode(V.TRIANGLES);else if(H.isLine){let Ft=j.linewidth;Ft===void 0&&(Ft=1),Mt.setLineWidth(Ft*Rt()),H.isLineSegments?te.setMode(V.LINES):H.isLineLoop?te.setMode(V.LINE_LOOP):te.setMode(V.LINE_STRIP)}else H.isPoints?te.setMode(V.POINTS):H.isSprite&&te.setMode(V.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)te.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Et.get("WEBGL_multi_draw"))te.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ft=H._multiDrawStarts,Bn=H._multiDrawCounts,ee=H._multiDrawCount,dn=At?rt.get(At).bytesPerElement:1,Ji=Ct.get(j).currentProgram.getUniforms();for(let Ye=0;Ye<ee;Ye++)Ji.setValue(V,"_gl_DrawID",Ye),te.render(Ft[Ye]/dn,Bn[Ye])}else if(H.isInstancedMesh)te.renderInstances(Qt,ce,H.count);else if(K.isInstancedBufferGeometry){let Ft=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Bn=Math.min(K.instanceCount,Ft);te.renderInstances(Qt,ce,Bn)}else te.render(Qt,ce)};function jt(L,W,K){L.transparent===!0&&L.side===xn&&L.forceSinglePass===!1?(L.side=Ve,L.needsUpdate=!0,sn(L,W,K),L.side=cn,L.needsUpdate=!0,sn(L,W,K),L.side=xn):sn(L,W,K)}this.compile=function(L,W,K=null){K===null&&(K=L),d=Bt.get(K),d.init(W),M.push(d),K.traverseVisible(function(H){H.isLight&&H.layers.test(W.layers)&&(d.pushLight(H),H.castShadow&&d.pushShadow(H))}),L!==K&&L.traverseVisible(function(H){H.isLight&&H.layers.test(W.layers)&&(d.pushLight(H),H.castShadow&&d.pushShadow(H))}),d.setupLights();let j=new Set;return L.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ht=H.material;if(ht)if(Array.isArray(ht))for(let mt=0;mt<ht.length;mt++){let _t=ht[mt];jt(_t,K,H),j.add(_t)}else jt(ht,K,H),j.add(ht)}),M.pop(),d=null,j},this.compileAsync=function(L,W,K=null){let j=this.compile(L,W,K);return new Promise(H=>{function ht(){if(j.forEach(function(mt){Ct.get(mt).currentProgram.isReady()&&j.delete(mt)}),j.size===0){H(L);return}setTimeout(ht,10)}Et.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Fe=null;function en(L){Fe&&Fe(L)}function Os(){Tn.stop()}function Bs(){Tn.start()}let Tn=new Jh;Tn.setAnimationLoop(en),typeof self<"u"&&Tn.setContext(self),this.setAnimationLoop=function(L){Fe=L,et.setAnimationLoop(L),L===null?Tn.stop():Tn.start()},et.addEventListener("sessionstart",Os),et.addEventListener("sessionend",Bs),this.render=function(L,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(W),W=et.getCamera()),L.isScene===!0&&L.onBeforeRender(v,L,W,R),d=Bt.get(L,M.length),d.init(W),M.push(d),at.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),B.setFromProjectionMatrix(at),$=this.localClippingEnabled,X=lt.init(this.clippingPlanes,$),m=gt.get(L,b.length),m.init(),b.push(m),et.enabled===!0&&et.isPresenting===!0){let ht=v.xr.getDepthSensingMesh();ht!==null&&ei(ht,W,-1/0,v.sortObjects)}ei(L,W,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(O,q),ut=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,ut&&Pt.addToRenderList(m,L),this.info.render.frame++,X===!0&&lt.beginShadows();let K=d.state.shadowsArray;vt.render(K,L,W),X===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=m.opaque,H=m.transmissive;if(d.setupLights(),W.isArrayCamera){let ht=W.cameras;if(H.length>0)for(let mt=0,_t=ht.length;mt<_t;mt++){let At=ht[mt];Re(j,H,L,At)}ut&&Pt.render(L);for(let mt=0,_t=ht.length;mt<_t;mt++){let At=ht[mt];nn(m,L,At,At.viewport)}}else H.length>0&&Re(j,H,L,W),ut&&Pt.render(L),nn(m,L,W);R!==null&&(D.updateMultisampleRenderTarget(R),D.updateRenderTargetMipmap(R)),L.isScene===!0&&L.onAfterRender(v,L,W),zt.resetDefaultState(),_=-1,x=null,M.pop(),M.length>0?(d=M[M.length-1],X===!0&&lt.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function ei(L,W,K,j){if(L.visible===!1)return;if(L.layers.test(W.layers)){if(L.isGroup)K=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(W);else if(L.isLight)d.pushLight(L),L.castShadow&&d.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||B.intersectsSprite(L)){j&&pt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(at);let mt=Q.update(L),_t=L.material;_t.visible&&m.push(L,mt,_t,K,pt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||B.intersectsObject(L))){let mt=Q.update(L),_t=L.material;if(j&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),pt.copy(L.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),pt.copy(mt.boundingSphere.center)),pt.applyMatrix4(L.matrixWorld).applyMatrix4(at)),Array.isArray(_t)){let At=mt.groups;for(let Ot=0,Ht=At.length;Ot<Ht;Ot++){let Dt=At[Ot],Qt=_t[Dt.materialIndex];Qt&&Qt.visible&&m.push(L,mt,Qt,K,pt.z,Dt)}}else _t.visible&&m.push(L,mt,_t,K,pt.z,null)}}let ht=L.children;for(let mt=0,_t=ht.length;mt<_t;mt++)ei(ht[mt],W,K,j)}function nn(L,W,K,j){let H=L.opaque,ht=L.transmissive,mt=L.transparent;d.setupLightsView(K),X===!0&&lt.setGlobalState(v.clippingPlanes,K),j&&Mt.viewport(P.copy(j)),H.length>0&&un(H,W,K),ht.length>0&&un(ht,W,K),mt.length>0&&un(mt,W,K),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Re(L,W,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[j.id]===void 0&&(d.state.transmissionRenderTarget[j.id]=new _n(1,1,{generateMipmaps:!0,type:Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float")?or:$n,minFilter:Bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));let ht=d.state.transmissionRenderTarget[j.id],mt=j.viewport||P;ht.setSize(mt.z,mt.w);let _t=v.getRenderTarget();v.setRenderTarget(ht),v.getClearColor(I),N=v.getClearAlpha(),N<1&&v.setClearColor(16777215,.5),v.clear(),ut&&Pt.render(K);let At=v.toneMapping;v.toneMapping=fi;let Ot=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),d.setupLightsView(j),X===!0&&lt.setGlobalState(v.clippingPlanes,j),un(L,K,j),D.updateMultisampleRenderTarget(ht),D.updateRenderTargetMipmap(ht),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let Dt=0,Qt=W.length;Dt<Qt;Dt++){let re=W[Dt],ce=re.object,Be=re.geometry,te=re.material,Ft=re.group;if(te.side===xn&&ce.layers.test(j.layers)){let Bn=te.side;te.side=Ve,te.needsUpdate=!0,Oe(ce,K,j,Be,te,Ft),te.side=Bn,te.needsUpdate=!0,Ht=!0}}Ht===!0&&(D.updateMultisampleRenderTarget(ht),D.updateRenderTargetMipmap(ht))}v.setRenderTarget(_t),v.setClearColor(I,N),Ot!==void 0&&(j.viewport=Ot),v.toneMapping=At}function un(L,W,K){let j=W.isScene===!0?W.overrideMaterial:null;for(let H=0,ht=L.length;H<ht;H++){let mt=L[H],_t=mt.object,At=mt.geometry,Ot=j===null?mt.material:j,Ht=mt.group;_t.layers.test(K.layers)&&Oe(_t,W,K,At,Ot,Ht)}}function Oe(L,W,K,j,H,ht){L.onBeforeRender(v,W,K,j,H,ht),L.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),H.onBeforeRender(v,W,K,j,L,ht),H.transparent===!0&&H.side===xn&&H.forceSinglePass===!1?(H.side=Ve,H.needsUpdate=!0,v.renderBufferDirect(K,W,j,H,L,ht),H.side=cn,H.needsUpdate=!0,v.renderBufferDirect(K,W,j,H,L,ht),H.side=xn):v.renderBufferDirect(K,W,j,H,L,ht),L.onAfterRender(v,W,K,j,H,ht)}function sn(L,W,K){W.isScene!==!0&&(W=Tt);let j=Ct.get(L),H=d.state.lights,ht=d.state.shadowsArray,mt=H.state.version,_t=ft.getParameters(L,H.state,ht,W,K),At=ft.getProgramCacheKey(_t),Ot=j.programs;j.environment=L.isMeshStandardMaterial?W.environment:null,j.fog=W.fog,j.envMap=(L.isMeshStandardMaterial?Z:E).get(L.envMap||j.environment),j.envMapRotation=j.environment!==null&&L.envMap===null?W.environmentRotation:L.envMapRotation,Ot===void 0&&(L.addEventListener("dispose",Gt),Ot=new Map,j.programs=Ot);let Ht=Ot.get(At);if(Ht!==void 0){if(j.currentProgram===Ht&&j.lightsStateVersion===mt)return gr(L,_t),Ht}else _t.uniforms=ft.getUniforms(L),L.onBeforeCompile(_t,v),Ht=ft.acquireProgram(_t,At),Ot.set(At,Ht),j.uniforms=_t.uniforms;let Dt=j.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Dt.clippingPlanes=lt.uniform),gr(L,_t),j.needsLights=vr(L),j.lightsStateVersion=mt,j.needsLights&&(Dt.ambientLightColor.value=H.state.ambient,Dt.lightProbe.value=H.state.probe,Dt.directionalLights.value=H.state.directional,Dt.directionalLightShadows.value=H.state.directionalShadow,Dt.spotLights.value=H.state.spot,Dt.spotLightShadows.value=H.state.spotShadow,Dt.rectAreaLights.value=H.state.rectArea,Dt.ltc_1.value=H.state.rectAreaLTC1,Dt.ltc_2.value=H.state.rectAreaLTC2,Dt.pointLights.value=H.state.point,Dt.pointLightShadows.value=H.state.pointShadow,Dt.hemisphereLights.value=H.state.hemi,Dt.directionalShadowMap.value=H.state.directionalShadowMap,Dt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Dt.spotShadowMap.value=H.state.spotShadowMap,Dt.spotLightMatrix.value=H.state.spotLightMatrix,Dt.spotLightMap.value=H.state.spotLightMap,Dt.pointShadowMap.value=H.state.pointShadowMap,Dt.pointShadowMatrix.value=H.state.pointShadowMatrix),j.currentProgram=Ht,j.uniformsList=null,Ht}function wi(L){if(L.uniformsList===null){let W=L.currentProgram.getUniforms();L.uniformsList=gs.seqWithValue(W.seq,L.uniforms)}return L.uniformsList}function gr(L,W){let K=Ct.get(L);K.outputColorSpace=W.outputColorSpace,K.batching=W.batching,K.batchingColor=W.batchingColor,K.instancing=W.instancing,K.instancingColor=W.instancingColor,K.instancingMorph=W.instancingMorph,K.skinning=W.skinning,K.morphTargets=W.morphTargets,K.morphNormals=W.morphNormals,K.morphColors=W.morphColors,K.morphTargetsCount=W.morphTargetsCount,K.numClippingPlanes=W.numClippingPlanes,K.numIntersection=W.numClipIntersection,K.vertexAlphas=W.vertexAlphas,K.vertexTangents=W.vertexTangents,K.toneMapping=W.toneMapping}function No(L,W,K,j,H){W.isScene!==!0&&(W=Tt),D.resetTextureUnits();let ht=W.fog,mt=j.isMeshStandardMaterial?W.environment:null,_t=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Cs,At=(j.isMeshStandardMaterial?Z:E).get(j.envMap||mt),Ot=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ht=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Dt=!!K.morphAttributes.position,Qt=!!K.morphAttributes.normal,re=!!K.morphAttributes.color,ce=fi;j.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ce=v.toneMapping);let Be=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,te=Be!==void 0?Be.length:0,Ft=Ct.get(j),Bn=d.state.lights;if(X===!0&&($===!0||L!==x)){let rn=L===x&&j.id===_;lt.setState(j,L,rn)}let ee=!1;j.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Bn.state.version||Ft.outputColorSpace!==_t||H.isBatchedMesh&&Ft.batching===!1||!H.isBatchedMesh&&Ft.batching===!0||H.isBatchedMesh&&Ft.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ft.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ft.instancing===!1||!H.isInstancedMesh&&Ft.instancing===!0||H.isSkinnedMesh&&Ft.skinning===!1||!H.isSkinnedMesh&&Ft.skinning===!0||H.isInstancedMesh&&Ft.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ft.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ft.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ft.instancingMorph===!1&&H.morphTexture!==null||Ft.envMap!==At||j.fog===!0&&Ft.fog!==ht||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==lt.numPlanes||Ft.numIntersection!==lt.numIntersection)||Ft.vertexAlphas!==Ot||Ft.vertexTangents!==Ht||Ft.morphTargets!==Dt||Ft.morphNormals!==Qt||Ft.morphColors!==re||Ft.toneMapping!==ce||Ft.morphTargetsCount!==te)&&(ee=!0):(ee=!0,Ft.__version=j.version);let dn=Ft.currentProgram;ee===!0&&(dn=sn(j,W,H));let Ji=!1,Ye=!1,zs=!1,le=dn.getUniforms(),En=Ft.uniforms;if(Mt.useProgram(dn.program)&&(Ji=!0,Ye=!0,zs=!0),j.id!==_&&(_=j.id,Ye=!0),Ji||x!==L){Mt.buffers.depth.getReversed()?(tt.copy(L.projectionMatrix),yf(tt),Mf(tt),le.setValue(V,"projectionMatrix",tt)):le.setValue(V,"projectionMatrix",L.projectionMatrix),le.setValue(V,"viewMatrix",L.matrixWorldInverse);let ni=le.map.cameraPosition;ni!==void 0&&ni.setValue(V,ct.setFromMatrixPosition(L.matrixWorld)),Nt.logarithmicDepthBuffer&&le.setValue(V,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&le.setValue(V,"isOrthographic",L.isOrthographicCamera===!0),x!==L&&(x=L,Ye=!0,zs=!0)}if(H.isSkinnedMesh){le.setOptional(V,H,"bindMatrix"),le.setOptional(V,H,"bindMatrixInverse");let rn=H.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),le.setValue(V,"boneTexture",rn.boneTexture,D))}H.isBatchedMesh&&(le.setOptional(V,H,"batchingTexture"),le.setValue(V,"batchingTexture",H._matricesTexture,D),le.setOptional(V,H,"batchingIdTexture"),le.setValue(V,"batchingIdTexture",H._indirectTexture,D),le.setOptional(V,H,"batchingColorTexture"),H._colorsTexture!==null&&le.setValue(V,"batchingColorTexture",H._colorsTexture,D));let ks=K.morphAttributes;if((ks.position!==void 0||ks.normal!==void 0||ks.color!==void 0)&&Ut.update(H,K,dn),(Ye||Ft.receiveShadow!==H.receiveShadow)&&(Ft.receiveShadow=H.receiveShadow,le.setValue(V,"receiveShadow",H.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(En.envMap.value=At,En.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&W.environment!==null&&(En.envMapIntensity.value=W.environmentIntensity),Ye&&(le.setValue(V,"toneMappingExposure",v.toneMappingExposure),Ft.needsLights&&xr(En,zs),ht&&j.fog===!0&&xt.refreshFogUniforms(En,ht),xt.refreshMaterialUniforms(En,j,U,z,d.state.transmissionRenderTarget[L.id]),gs.upload(V,wi(Ft),En,D)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(gs.upload(V,wi(Ft),En,D),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&le.setValue(V,"center",H.center),le.setValue(V,"modelViewMatrix",H.modelViewMatrix),le.setValue(V,"normalMatrix",H.normalMatrix),le.setValue(V,"modelMatrix",H.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let rn=j.uniformsGroups;for(let ni=0,ii=rn.length;ni<ii;ni++){let xl=rn[ni];G.update(xl,dn),G.bind(xl,dn)}}return dn}function xr(L,W){L.ambientLightColor.needsUpdate=W,L.lightProbe.needsUpdate=W,L.directionalLights.needsUpdate=W,L.directionalLightShadows.needsUpdate=W,L.pointLights.needsUpdate=W,L.pointLightShadows.needsUpdate=W,L.spotLights.needsUpdate=W,L.spotLightShadows.needsUpdate=W,L.rectAreaLights.needsUpdate=W,L.hemisphereLights.needsUpdate=W}function vr(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(L,W,K){Ct.get(L.texture).__webglTexture=W,Ct.get(L.depthTexture).__webglTexture=K;let j=Ct.get(L);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=K===void 0,j.__autoAllocateDepthBuffer||Et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,W){let K=Ct.get(L);K.__webglFramebuffer=W,K.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(L,W=0,K=0){R=L,S=W,A=K;let j=!0,H=null,ht=!1,mt=!1;if(L){let At=Ct.get(L);if(At.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(V.FRAMEBUFFER,null),j=!1;else if(At.__webglFramebuffer===void 0)D.setupRenderTarget(L);else if(At.__hasExternalTextures)D.rebindTextures(L,Ct.get(L.texture).__webglTexture,Ct.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Dt=L.depthTexture;if(At.__boundDepthTexture!==Dt){if(Dt!==null&&Ct.has(Dt)&&(L.width!==Dt.image.width||L.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(L)}}let Ot=L.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(mt=!0);let Ht=Ct.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Ht[W])?H=Ht[W][K]:H=Ht[W],ht=!0):L.samples>0&&D.useMultisampledRTT(L)===!1?H=Ct.get(L).__webglMultisampledFramebuffer:Array.isArray(Ht)?H=Ht[K]:H=Ht,P.copy(L.viewport),w.copy(L.scissor),C=L.scissorTest}else P.copy(Y).multiplyScalar(U).floor(),w.copy(J).multiplyScalar(U).floor(),C=nt;if(Mt.bindFramebuffer(V.FRAMEBUFFER,H)&&j&&Mt.drawBuffers(L,H),Mt.viewport(P),Mt.scissor(w),Mt.setScissorTest(C),ht){let At=Ct.get(L.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+W,At.__webglTexture,K)}else if(mt){let At=Ct.get(L.texture),Ot=W||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,At.__webglTexture,K||0,Ot)}_=-1},this.readRenderTargetPixels=function(L,W,K,j,H,ht,mt){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Ct.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&mt!==void 0&&(_t=_t[mt]),_t){Mt.bindFramebuffer(V.FRAMEBUFFER,_t);try{let At=L.texture,Ot=At.format,Ht=At.type;if(!Nt.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Nt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=L.width-j&&K>=0&&K<=L.height-H&&V.readPixels(W,K,j,H,It.convert(Ot),It.convert(Ht),ht)}finally{let At=R!==null?Ct.get(R).__webglFramebuffer:null;Mt.bindFramebuffer(V.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(L,W,K,j,H,ht,mt){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Ct.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&mt!==void 0&&(_t=_t[mt]),_t){let At=L.texture,Ot=At.format,Ht=At.type;if(!Nt.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Nt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=L.width-j&&K>=0&&K<=L.height-H){Mt.bindFramebuffer(V.FRAMEBUFFER,_t);let Dt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Dt),V.bufferData(V.PIXEL_PACK_BUFFER,ht.byteLength,V.STREAM_READ),V.readPixels(W,K,j,H,It.convert(Ot),It.convert(Ht),0);let Qt=R!==null?Ct.get(R).__webglFramebuffer:null;Mt.bindFramebuffer(V.FRAMEBUFFER,Qt);let re=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await _f(V,re,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Dt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,ht),V.deleteBuffer(Dt),V.deleteSync(re),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,W=null,K=0){L.isTexture!==!0&&(Js("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,L=arguments[1]);let j=Math.pow(2,-K),H=Math.floor(L.image.width*j),ht=Math.floor(L.image.height*j),mt=W!==null?W.x:0,_t=W!==null?W.y:0;D.setTexture2D(L,0),V.copyTexSubImage2D(V.TEXTURE_2D,K,0,0,mt,_t,H,ht),Mt.unbindTexture()},this.copyTextureToTexture=function(L,W,K=null,j=null,H=0){L.isTexture!==!0&&(Js("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,L=arguments[1],W=arguments[2],H=arguments[3]||0,K=null);let ht,mt,_t,At,Ot,Ht,Dt,Qt,re,ce=L.isCompressedTexture?L.mipmaps[H]:L.image;K!==null?(ht=K.max.x-K.min.x,mt=K.max.y-K.min.y,_t=K.isBox3?K.max.z-K.min.z:1,At=K.min.x,Ot=K.min.y,Ht=K.isBox3?K.min.z:0):(ht=ce.width,mt=ce.height,_t=ce.depth||1,At=0,Ot=0,Ht=0),j!==null?(Dt=j.x,Qt=j.y,re=j.z):(Dt=0,Qt=0,re=0);let Be=It.convert(W.format),te=It.convert(W.type),Ft;W.isData3DTexture?(D.setTexture3D(W,0),Ft=V.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(D.setTexture2DArray(W,0),Ft=V.TEXTURE_2D_ARRAY):(D.setTexture2D(W,0),Ft=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,W.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,W.unpackAlignment);let Bn=V.getParameter(V.UNPACK_ROW_LENGTH),ee=V.getParameter(V.UNPACK_IMAGE_HEIGHT),dn=V.getParameter(V.UNPACK_SKIP_PIXELS),Ji=V.getParameter(V.UNPACK_SKIP_ROWS),Ye=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,ce.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ce.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,At),V.pixelStorei(V.UNPACK_SKIP_ROWS,Ot),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Ht);let zs=L.isDataArrayTexture||L.isData3DTexture,le=W.isDataArrayTexture||W.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){let En=Ct.get(L),ks=Ct.get(W),rn=Ct.get(En.__renderTarget),ni=Ct.get(ks.__renderTarget);Mt.bindFramebuffer(V.READ_FRAMEBUFFER,rn.__webglFramebuffer),Mt.bindFramebuffer(V.DRAW_FRAMEBUFFER,ni.__webglFramebuffer);for(let ii=0;ii<_t;ii++)zs&&V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ct.get(L).__webglTexture,H,Ht+ii),L.isDepthTexture?(le&&V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ct.get(W).__webglTexture,H,re+ii),V.blitFramebuffer(At,Ot,ht,mt,Dt,Qt,ht,mt,V.DEPTH_BUFFER_BIT,V.NEAREST)):le?V.copyTexSubImage3D(Ft,H,Dt,Qt,re+ii,At,Ot,ht,mt):V.copyTexSubImage2D(Ft,H,Dt,Qt,re+ii,At,Ot,ht,mt);Mt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else le?L.isDataTexture||L.isData3DTexture?V.texSubImage3D(Ft,H,Dt,Qt,re,ht,mt,_t,Be,te,ce.data):W.isCompressedArrayTexture?V.compressedTexSubImage3D(Ft,H,Dt,Qt,re,ht,mt,_t,Be,ce.data):V.texSubImage3D(Ft,H,Dt,Qt,re,ht,mt,_t,Be,te,ce):L.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,H,Dt,Qt,ht,mt,Be,te,ce.data):L.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,H,Dt,Qt,ce.width,ce.height,Be,ce.data):V.texSubImage2D(V.TEXTURE_2D,H,Dt,Qt,ht,mt,Be,te,ce);V.pixelStorei(V.UNPACK_ROW_LENGTH,Bn),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ee),V.pixelStorei(V.UNPACK_SKIP_PIXELS,dn),V.pixelStorei(V.UNPACK_SKIP_ROWS,Ji),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Ye),H===0&&W.generateMipmaps&&V.generateMipmap(Ft),Mt.unbindTexture()},this.copyTextureToTexture3D=function(L,W,K=null,j=null,H=0){return L.isTexture!==!0&&(Js("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,j=arguments[1]||null,L=arguments[2],W=arguments[3],H=arguments[4]||0),Js('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,W,K,j,H)},this.initRenderTarget=function(L){Ct.get(L).__webglFramebuffer===void 0&&D.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?D.setTextureCube(L,0):L.isData3DTexture?D.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?D.setTexture2DArray(L,0):D.setTexture2D(L,0),Mt.unbindTexture()},this.resetState=function(){S=0,A=0,R=null,Mt.reset(),zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}},sr=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},bc=class extends Ge{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Je,h=Je,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ws=class extends Ke{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},us=new me,Ih=new me,Wr=[],Lh=new Jn,m1=new me,Zs=new xe,$s=new ki,fo=class extends xe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ws(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,m1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,us),Lh.copy(t.boundingBox).applyMatrix4(us),this.boundingBox.union(Lh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,us),$s.copy(t.boundingSphere).applyMatrix4(us),this.boundingSphere.union($s)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Zs.geometry=this.geometry,Zs.material=this.material,Zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$s.copy(this.boundingSphere),$s.applyMatrix4(n),t.ray.intersectsSphere($s)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,us),Ih.multiplyMatrices(n,us),Zs.matrixWorld=Ih,Zs.raycast(t,Wr);for(let o=0,a=Wr.length;o<a;o++){let c=Wr[o];c.instanceId=r,c.object=this,e.push(c)}Wr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new bc(new Float32Array(s*this.count),s,this.count,Hc,Rn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Ts=class extends Ge{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Lt:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new k,s=[],r=[],o=[],a=new k,c=new me;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new k)}r[0]=new k,o[0]=new k;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ae(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ae(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},po=class extends Mn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Lt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*h-p*u+this.aX,l=f*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Sc=class extends po{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};Xr=new k,ga=new Zc,xa=new Zc,va=new Zc,Vi=class extends Mn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Xr.subVectors(s[0],s[1]).add(s[0]),l=Xr);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Xr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),p),y=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),ga.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,y,m),xa.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,y,m),va.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(ga.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),xa.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),va.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(ga.calc(c),xa.calc(c),va.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};wc=class extends Mn{constructor(t=new Lt,e=new Lt,n=new Lt,s=new Lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Lt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(tr(t,s.x,r.x,o.x,a.x),tr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Tc=class extends Mn{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(tr(t,s.x,r.x,o.x,a.x),tr(t,s.y,r.y,o.y,a.y),tr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ec=class extends Mn{constructor(t=new Lt,e=new Lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ac=class extends Mn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cc=class extends Mn{constructor(t=new Lt,e=new Lt,n=new Lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Lt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Qs(t,s.x,r.x,o.x),Qs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mo=class extends Mn{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Qs(t,s.x,r.x,o.x),Qs(t,s.y,r.y,o.y),Qs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rc=class extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Lt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Dh(a,c.x,l.x,h.x,u.x),Dh(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Lt().fromArray(s))}return this}},S1=Object.freeze({__proto__:null,ArcCurve:Sc,CatmullRomCurve3:Vi,CubicBezierCurve:wc,CubicBezierCurve3:Tc,EllipseCurve:po,LineCurve:Ec,LineCurve3:Ac,QuadraticBezierCurve:Cc,QuadraticBezierCurve3:mo,SplineCurve:Rc}),go=class i extends Ce{constructor(t=[new Lt(0,-.5),new Lt(.5,0),new Lt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ae(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new k,f=new Lt,p=new k,g=new k,y=new k,m=0,d=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,d=t[b+1].y-t[b].y,p.x=d*1,p.y=-m,p.z=d*0,y.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(y.x,y.y,y.z);break;default:m=t[b+1].x-t[b].x,d=t[b+1].y-t[b].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),c.push(p.x,p.y,p.z),y.copy(g)}for(let b=0;b<=e;b++){let M=n+b*h*s,v=Math.sin(M),T=Math.cos(M);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*v,u.y=t[S].y,u.z=t[S].x*T,o.push(u.x,u.y,u.z),f.x=b/e,f.y=S/(t.length-1),a.push(f.x,f.y);let A=c[3*S+0]*v,R=c[3*S+1],_=c[3*S+0]*T;l.push(A,R,_)}}for(let b=0;b<e;b++)for(let M=0;M<t.length-1;M++){let v=M+b*t.length,T=v,S=v+t.length,A=v+t.length+1,R=v+1;r.push(T,S,R),r.push(A,R,S)}this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("uv",new $t(a,2)),this.setAttribute("normal",new $t(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},rr=class i extends Ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new k,h=new Lt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=n+u/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xo=class i extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,y=[],m=n/2,d=0;b(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(p,2));function b(){let v=new k,T=new k,S=0,A=(e-t)/n;for(let R=0;R<=r;R++){let _=[],x=R/r,P=x*(e-t)+t;for(let w=0;w<=s;w++){let C=w/s,I=C*c+a,N=Math.sin(I),F=Math.cos(I);T.x=P*N,T.y=-x*n+m,T.z=P*F,u.push(T.x,T.y,T.z),v.set(N,A,F).normalize(),f.push(v.x,v.y,v.z),p.push(C,1-x),_.push(g++)}y.push(_)}for(let R=0;R<s;R++)for(let _=0;_<r;_++){let x=y[_][R],P=y[_+1][R],w=y[_+1][R+1],C=y[_][R+1];(t>0||_!==0)&&(h.push(x,P,C),S+=3),(e>0||_!==r-1)&&(h.push(P,w,C),S+=3)}l.addGroup(d,S,0),d+=S}function M(v){let T=g,S=new Lt,A=new k,R=0,_=v===!0?t:e,x=v===!0?1:-1;for(let w=1;w<=s;w++)u.push(0,m*x,0),f.push(0,x,0),p.push(.5,.5),g++;let P=g;for(let w=0;w<=s;w++){let I=w/s*c+a,N=Math.cos(I),F=Math.sin(I);A.x=_*F,A.y=m*x,A.z=_*N,u.push(A.x,A.y,A.z),f.push(0,x,0),S.x=N*.5+.5,S.y=F*.5*x+.5,p.push(S.x,S.y),g++}for(let w=0;w<s;w++){let C=T+w,I=P+w;v===!0?h.push(I,I+1,C):h.push(I+1,I,C),R+=3}l.addGroup(d,R,v===!0?1:2),d+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vo=class i extends Ce{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,f=(e-t)/s,p=new k,g=new Lt;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let d=r+m/n*o;p.x=u*Math.cos(d),p.y=u*Math.sin(d),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let y=0;y<s;y++){let m=y*(n+1);for(let d=0;d<n;d++){let b=d+m,M=b,v=b+n+1,T=b+n+2,S=b+1;a.push(M,v,S),a.push(v,T,S)}}this.setIndex(a),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Qe=class i extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new k,f=new k,p=[],g=[],y=[],m=[];for(let d=0;d<=n;d++){let b=[],M=d/n,v=0;d===0&&o===0?v=.5/e:d===n&&c===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){let S=T/e;u.x=-t*Math.cos(s+S*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(s+S*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),m.push(S+v,1-M),b.push(l++)}h.push(b)}for(let d=0;d<n;d++)for(let b=0;b<e;b++){let M=h[d][b+1],v=h[d][b],T=h[d+1][b],S=h[d+1][b+1];(d!==0||o>0)&&p.push(M,v,S),(d!==n-1||c<Math.PI)&&p.push(v,T,S)}this.setIndex(p),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(y,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},jn=class i extends Ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new k,u=new k,f=new k;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let y=g/s*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(y),u.y=(t+e*Math.cos(m))*Math.sin(y),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let y=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,b=(s+1)*p+g;o.push(y,m,b),o.push(m,d,b)}this.setIndex(o),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Es=class i extends Ce{constructor(t=new mo(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,c=new k,l=new Lt,h=new k,u=[],f=[],p=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(p,2));function y(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),b(),d()}function m(M){h=t.getPointAt(M/e,h);let v=o.normals[M],T=o.binormals[M];for(let S=0;S<=s;S++){let A=S/s*Math.PI*2,R=Math.sin(A),_=-Math.cos(A);c.x=_*v.x+R*T.x,c.y=_*v.y+R*T.y,c.z=_*v.z+R*T.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function d(){for(let M=1;M<=e;M++)for(let v=1;v<=s;v++){let T=(s+1)*(M-1)+(v-1),S=(s+1)*M+(v-1),A=(s+1)*M+v,R=(s+1)*(M-1)+v;g.push(T,S,R),g.push(S,A,R)}}function b(){for(let M=0;M<=e;M++)for(let v=0;v<=s;v++)l.x=M/e,l.y=v/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new S1[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};As=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Pc=class extends As{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nl,endingEnd:Nl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fl:r=t,a=2*e-n;break;case Ol:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Fl:o=t,c=2*n-e;break;case Ol:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),y=g*g,m=y*g,d=-f*m+2*f*y-f*g,b=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,M=(-1-p)*m+(1.5+p)*y+.5*g,v=p*m-p*y;for(let T=0;T!==a;++T)r[T]=d*o[h+T]+b*o[l+T]+M*o[c+T]+v*o[u+T];return r}},Ic=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Lc=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},bn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qr(e,this.TimeBufferType),this.values=qr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qr(t.times,Array),values:qr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case jr:e=this.InterpolantFactoryMethodDiscrete;break;case nc:e=this.InterpolantFactoryMethodLinear;break;case Vo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return nc;case this.InterpolantFactoryMethodSmooth:return Vo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&w1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vo,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let y=e[u+g];if(y!==e[f+g]||y!==e[p+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=nc;Gi=class extends bn{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=jr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;Dc=class extends bn{};Dc.prototype.ValueTypeName="color";Uc=class extends bn{};Uc.prototype.ValueTypeName="number";Nc=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)mi.slerpFlat(r,0,o,l-a,o,l,c);return r}},_o=class extends bn{InterpolantFactoryMethodLinear(t){return new Nc(this.times,this.values,this.getValueSize(),t)}};_o.prototype.ValueTypeName="quaternion";_o.prototype.InterpolantFactoryMethodSmooth=void 0;Hi=class extends bn{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=jr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;Fc=class extends bn{};Fc.prototype.ValueTypeName="vector";Oc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},T1=new Oc,Bc=class{constructor(t){this.manager=t!==void 0?t:T1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Bc.DEFAULT_MATERIAL_NAME="__DEFAULT";yo=class extends Ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},$c="\\[\\]\\.:\\/",E1=new RegExp("["+$c+"]","g"),Jc="[^"+$c+"]",A1="[^"+$c.replace("\\.","")+"]",C1=/((?:WC+[\/:])*)/.source.replace("WC",Jc),R1=/(WCOD+)?/.source.replace("WCOD",A1),P1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jc),I1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jc),L1=new RegExp("^"+C1+R1+P1+I1+"$"),D1=["material","materials","bones","map"],zc=class{constructor(t,e,n){let s=n||de.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},de=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(E1,"")}static parseTrackName(t){let e=L1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);D1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};de.Composite=zc;de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray];de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];mv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")});function O1(i,t){let e=9.2+Kc(.081*i)*.99+.38*U1(.169*i);return Math.max(t(i)+3.86,Math.min(e-2.38,5.16+.48*t(i)))}function nu({s:i,stop:t,path:e,box:n,spr:s,add:r,group:o,enamel:a,shade:c,motions:l}){let[h,u]=F1[t.style],f=O1(i,e);o.position.x=f;function p(v,T,S,A,R,_,x=Is,P=0,w=0){n(f+v-e(i-S),T,i-S,A,R,_,x,w,P,!1)}function g(v,T,S,A,R,_=0){s("cottages6",f+v-e(i-S),T,i-S,A,R,_,0,0,[.9,.986,1])}c(-.46,.29,2.23,2.46).position.y=-.684,c(.74,2.47,.805,1.94).position.y=-.685;for(let v of[-1,1]){for(let T of[-1.03,1.03])p(T,.195,v*1.03,.155,1.79,.16),c(T,v*1.03,.31,.33).position.y=-.68;p(0,.12,v*1.047,2.46,.102,.095,u,v*.587),p(1.035*v,.12,0,2.46,.102,.095,Is,-v*.587,Ps/2),p(0,.926,v*1.03,2.87,.184,.159)}p(0,1.051,0,3,.155,3.2,u),p(0,1.154,0,3.07,.071,3.26),p(0,2.156,-.29,2.28,1.94,2.02,h);for(let v=0;v<6;v++)p(0,1.246+v*.132,-.29,2.32,.125,2.05,h);g(0,1.946,.748,2.155,.964);for(let v of[-1,1]){g(1.168*v,1.946,-.29,1.943,.964,v*Ps/2);for(let T of[-1.284,.716])p(1.134*v,2.13,T,.11,1.91,.111);p(1.176*v,2.434,-.29,.069,1.026,.058),p(v*.36,2.434,.761,.046,1.026,.067);for(let T of[1.934,2.932])p(0,T,-.29,2.449,.084,2.167)}p(0,3.019,-.29,2.59,.108,2.384,u),p(0,3.121,-.29,2.873,.137,2.668);for(let v of[-1,1]){p(.695*v,3.294,-.29,1.502,.166,2.74,u,-v*.218),p(.695*v,3.283,1.1,1.527,.134,.095,Is,-v*.218);for(let T=-6;T<=6;T++)p(.695*v,3.38,T*.21-.29,1.464,.021,.023,u,-v*.218)}p(0,3.484,-.29,.105,.092,2.851);for(let v of[-1,1]){for(let T=0;T<5;T++)p(v*1.445,1.568,-1.481+.75*T,.074,.851,.08);for(let T of[1.474,1.955])p(v*1.445,T,0,.086,.077,3.137),p(-.614,T,1.527,1.748,.078,.082)}for(let v of[-.85,-.3,.22,1.254])p(v,1.568,1.52,.072,.851,.076);for(let v=0;v<10;v++)p(.736,1.083-.185*v,1.69+.283*v,1.071,.086,.296,v%2?Is:u);for(let v of[.18,1.292]){for(let T of[0,3,6,9])p(v,1.475-.185*T,1.69+.283*T,.07,.949,.07);for(let T of[.268,1.082])p(v,T,2.962,3.473,.097,.096,Is,-.579,-Ps/2)}let y=a(Is,.48),m=a(N1,.54);for(let v of[0,-Ps/2]){let T=v?-1.538:-.614,S=v?.836:1.622,A=r(new jn(.305,.079,12,56),m,T,1.601,S);A.rotation.y=v;for(let R=0;R<4;R++)r(new jn(.305,.081,12,8,.37),y,T,1.601,S).rotation.set(0,v,Ps/4-.185+R*Ps/2,"YXZ")}p(-.802,3.912,-.44,.044,1.467,.044),r(new Qe(.054,12,8),y,-.802,4.646,-.44);let d=new Jt(1,1,18,4);r(d,a([1,.579,.725],.06),-.802,4.56,-.44).frustumCulled=!1;let{position:b,uv:M}=d.attributes;l.push(v=>{for(let T=0;T<M.count;T++){let S=M.getX(T),A=M.getY(T),R=Kc(7*S-4.2*v)+.22*Kc(12*S-6.8*v+A);b.setXYZ(T,-S*.916,-.275+(A-.5)*.54*(1-S)+S*(.046*R-.057),.123*R*S)}b.needsUpdate=!0,d.computeVertexNormals()})}var Ps,U1,Kc,Is,N1,eu,F1,iu=pe(()=>{We();({PI:Ps,cos:U1,sin:Kc}=Math),Is=[1.02,.993,.967],N1=[1,.499,.574],eu=[.58,.93,.889],F1=[[[1,.763,.844],eu],[[.648,.904,.996],[1,.753,.811]],[eu,[1,.75,.832]]]});function du(i,t){return i.replace(/void\s+main\s*\(\s*\)/,"void paintSurface()")+`
 void main(){
   paintSurface();
   float depthMetres=1./gl_FragCoord.w;
   ${t}
 }`}function fu(i){return`uniform sampler2D horizon;
`+du(i,`
   if(depthMetres>${68}.){
     vec3 farColor=texelFetch(horizon,ivec2(gl_FragCoord.xy),0).rgb;
     gl_FragColor.rgb=mix(gl_FragColor.rgb,farColor,smoothstep(${68}.,${122}.,depthMetres));
   }`)}function wo(i){return du(i,`
   gl_FragColor.a*=1.-smoothstep(${El}.,${Oo}.,depthMetres);
   if(gl_FragColor.a<.001)discard;`)}var tn,ae,jc,ru,ou,au,cu,lu,hu,Qc,Ee,uu,In=pe(()=>{Ei();tn=`
uniform float time,mist;
uniform sampler2D noiseTex;
varying vec3 wp;
varying vec2 st;
float wave(float x){return .5+.5*sin(x);}
float n(vec2 uv){return texture2D(noiseTex,uv).g;}
float clouds(vec2 p){return texture2D(noiseTex,p).r;}
float h(float a,float b,float c){return smoothstep(a,b,c);}
vec3 haze(vec3 c, float z){
 float fog=1.-exp(-.00054*z*z);
 // The light from a passing cloud stays cool and diffuse.
 vec3 lit=c*(1.-mist*vec3(.084,.054,.005));
 float softness=.61*fog+mist*.143*(1.-exp(-z*.061));
 return mix(lit,mix(vec3(1.,.921,.925),vec3(.835,.897,.993),mist),softness);
}
`,ae=`
varying vec3 wp;
varying vec2 st;
void main(){
 vec4 v=modelMatrix*vec4(position,1.);
 wp=v.xyz;st=uv;gl_Position=projectionMatrix*viewMatrix*v;
}`,jc=`
varying vec3 ray;
varying vec2 screen,skyHalf;
void main(){
 skyHalf=1./vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
 vec4 eye=inverse(projectionMatrix)*vec4(position.xy,1.,1.);
 ray=mat3(inverse(viewMatrix))*eye.xyz;
 screen=position.xy;gl_Position=vec4(screen,.999999,1.);
}`,ru=tn+`
varying vec3 ray;varying vec2 screen,skyHalf;
uniform sampler2D plate;
uniform vec2 bow;

// Use the same viewing rays as the painted horizon. The apparent arc
// stays in the distance as the path bends, behind every foreground mesh.
vec3 sunshower(vec3 sky,vec2 view){
 float wide=h(.34,.78,skyHalf.x);
 float radius=mix(.302,.478,wide)+.018*bow.y;
 vec2 centre=vec2(mix(.047,.148,wide)+.04*bow.y,.256-radius+.013*bow.y);
 float d=length(view-centre)-radius;
 float band=d/mix(.034,.041,wide);
 float air=h(.004,.094,view.y)*(1.-h(.64,.985,min(sky.r,sky.g))*.48);
 float softness=.82*bow.x*air*(.92+.12*clouds(view*1.7));
 // Violet on the inside, then lilac, pearl pink and cherry blossom.
 vec3 ink=mix(vec3(.691,.586,1.),vec3(.853,.702,1.),h(-.85,-.22,band));
 ink=mix(ink,vec3(1.,.822,.969),h(-.31,.13,band));
 ink=mix(ink,vec3(1.,.624,.861),h(.07,.64,band));
 float core=1.-h(.51,1.16,abs(band));
 float halo=exp(-.61*band*band);
 vec3 tint=mix(sky,ink,.77*softness*core);
 tint+=softness*halo*vec3(.124,.056,.077);
 return tint;
}
void main(){
 vec3 dir=normalize(ray);
 vec2 view=ray.xy/(-ray.z);
 vec2 tex=vec2(.407+view.x*.57,.3166+view.y*.97);
 tex.x+=.029*sin(.00131*cameraPosition.z) + .0015*sin(time*.047)*h(.35,.52,tex.y);
 vec3 c=texture2D(plate,tex).rgb;
 // Keep the sun high beside the arc, including in a phone's narrow sky.
 vec2 sunp=view-vec2(min(.607,skyHalf.x*.766),min(.46,skyHalf.y*.87-.066));
 float rad=length(sunp);
 float sunangle=atan(sunp.x,sunp.y);
 float shaft=pow(.3+.28*wave(17.*sunangle+cos(8.*sunangle))+.21*wave(sunangle*43.)+.21*wave(79.*sunangle),3.);
 float glare=1.06*exp(-rad*rad*311.)+exp(-rad*9.2)*.55+exp(-rad*6.12)*shaft*.49;
 glare*=1.-.8*mist;
 c=mix(c,vec3(1.,.803,.88),clamp(glare*.74,0.,.86));
 c+=min(.72,glare*.47)*vec3(1.,.84,.72);
 if(view.y < -.0001) {
   float l=-(cameraPosition.y+.69)/dir.y;
   vec2 p=cameraPosition.xz+dir.xz*l;
   float z=-p.y;
   float shore=9.2+sin(.081*z)*.99+.38*cos(.169*z);
   float d=p.x-shore;
   vec2 surfUV=vec2(p.x+time*1.14,z);
   float curl=(clouds(surfUV*vec2(.074,.047))-.5);
   float splash=(clouds(surfUV*vec2(.31,.145))-.5);
   float run=(clouds(surfUV*vec2(.85,.46)+vec2(0.,time*.24))-.5);
   float far=1.-h(25.,111.,l);
   vec2 uv=p*vec2(.036,.009);
   float a=clouds(uv+time*vec2(.012,.003))-.5;
   float b=clouds(p*vec2(.13,.055)+vec2(time*.04,-.007*time))-.5;
   float k=n(p*.022);
   float sand=clouds(p*.021);
   float foam=clouds(p*vec2(.32,.09)+vec2(time*.096,.013*time));
   float tide=d+.39*sin(time*.94+.4*z)+.14*sin(1.65*z+.6*time)+.65*a+.28*b;
   vec3 cream=mix(vec3(1.,.814,.756),vec3(1.,.942,.818),sand)+.085*(k-.5);
   vec3 wet=mix(vec3(.932,.756,.82),vec3(1.,.895,.842),sand);
   cream=mix(cream,wet,h(-1.5,-.28,tide+.08*sin(.6*z)));
   float swell=(p.x+.25*sin(z*.76)+.376*cos(z*.38)+time*1.14+.17*sin(.47*time)+a*.95+b*.41)*1.18;
   swell+=curl*.93+splash*.42+run*.116;
   float crest=.5+.5*cos(swell);
   float chop=.52+1.5*a+1.35*b+.42*(foam-.5);
   float white=h(.871,1.023,crest+.195*(chop-.5)+.198*splash+.188*run)*(.63+.37*h(.13,.58,chop));
   white=max(white,h(.978,1.002,crest)*(.62+.36*chop));
   float nearshore=h(-.07,2.8,tide);
   vec3 blue=mix(vec3(.002,.847,.866),vec3(.012,.571,.975),h(9.,50.,d));
   vec3 aqua=mix(vec3(.862,.928,1.),blue,nearshore*.81+.19);
   aqua+=vec3(.26,.16,.08)*(b+a*.72) + vec3(.04,.052,.035)*sin(swell-1.);
   aqua+=vec3(.17,.087,.054)*pow(crest,4.);
   float whitewash=h(.035,.18,foam*.6+.3*chop+.21-.86*h(-.16,1.58,tide));
   float rim=(1.-h(.02,.19,abs(tide)))*.94;
   float breaker=max(white*h(.2,1.6,tide), max(whitewash*.73,rim));
   aqua-=vec3(.11,.108,.081)*h(.2,1.,sin(swell))*(.86+splash);
   vec3 ocean=mix(aqua,vec3(1.,.998,1.05),breaker);
   ocean+=.17*run+.142*splash+.133*curl+.13*h(.79,.92,crest+.3*splash+.2*run);
   ocean+=.27*h(.69,.94,foam+.23*chop+.14*crest-.17);
   float sparkle=h(.68,.88,n(p*vec2(.009,.035)+vec2(.0,.011*time))+.68*b+.18*a);
   float spec=exp(-pow(abs(view.x-.714)*5.8,2.));
   ocean+=vec3(1.,.96,.88)*sparkle*(.28+spec*1.46);
   ocean+=.096*spec;
   ocean=mix(ocean,vec3(.792,.903,1.),.083);
   vec3 surf=mix(cream,ocean,h(-.12,.0,tide));
   c=mix(c,surf,far);
 }
 float cloudVeil=.28+.32*h(-.06,.31,view.y)+.105*clouds(view*1.6+vec2(time*.011,0.));
 c=mix(c,vec3(.776,.83,.959),mist*cloudVeil);
 if(bow.x>0.&&view.y>0.)c=sunshower(c,view);
 gl_FragColor=vec4(c,1.);
}`,ou=ae.replace("void main()","attribute float beach; varying float sandDistance; void main()").replace("wp=v.xyz;","wp=v.xyz; sandDistance=beach;"),au=tn+`
uniform sampler2D dapple;
uniform float wet;
varying float sandDistance;
void main(){
 float z=-wp.z;float x=st.x;
 float edge=abs(x);
 vec2 p=vec2(x,z);
 vec2 samplepos=vec2(x/4.5+.5,z/32.);
 float shade=texture2D(dapple,samplepos+vec2(.002*sin(.8*time+.5*z),.0001*cos(time*1.09+2.*x))).r;
 float grain=n(p*.33)-.5;
 float dust=clouds(p*.21)-.5;
 float tint=clouds(p*.046)-.5;
 float smudge=clouds(p*.55)-.5;
 float dist=distance(cameraPosition,wp);
 vec3 c=mix(vec3(1.,.777,.844),vec3(1.,.885,.895),.34+.45*tint+.17*x);
 c+=.045*dust+.038*smudge+.087*grain+.048*tint;
 float seam=abs(fract(z/1.62+.004*dust+.00084*grain+.5)-.5)*1.62;
 float blur=max(fwidth(z)*.6,.002);
 c-=vec3(.133,.177,.14)*(1.-h(0.,.006+blur,seam))*.006/(.005+blur);
 c+=vec3(.074,.082,.064)*(1.-h(.003,.014+blur,abs(seam-.009)))*.01/(.009+blur);
 // Low wind ripples and small patches of loose, warm sand scattered over
 // the paving where the dunes meet the trail. Everything is world anchored.
 float margin=sandDistance+3.5*dust+.73*smudge-1.05*edge*edge+.34*grain;
 float mixSand=1.-h(6.1,10.4,margin);
 if(mixSand>0.){
   float ripple=sin(32.*(p.y+.144*p.x+.12*sin(1.84*p.x+.73*p.y)+.037*dust));
   float grit=n(p*.081)-.5;
   float shell=h(.925,1.,n(p*.136))*(1.-h(4.,13.,dist));
   vec3 peach=mix(vec3(.983,.779,.643),vec3(1.,.926,.77),.52+.34*tint+.31*dust);
   peach+=.078*grain+.071*grit+.064*smudge+.022*ripple*(.68+dust);
   peach-=vec3(.13,.18,.18)*shell;
   peach+=.036*sin(.93*z+1.19*x+smudge*.42);
   c=mix(c,peach,mixSand);
 }
 float ao=h(1.42,1.72,edge);
 c-=vec3(.11,.134,.108)*ao;
 float f=abs(x-1.104+.14*sin(z*.13));
 float penumbra=.035;
 float rail=(1.-h(.026,.026+penumbra,f))*.34+(1.-h(.03,.03+penumbra,abs(f-.46)))*h(1.3,1.36,x)*.34;
 float post=abs(fract((z+.41*(2.04-x))/2.16+.5)-.5)*2.16;
 rail+=.41*(1.-h(.037,.107,post))*h(.86,.94,x);
 c=mix(c,c*vec3(.738,.681,.854)+vec3(.023,.009,.056),clamp(1.-shade+rail,0.,1.)*(1.-.54*mist));
 // Patches of damp paving catch the sky. Their sheen outlasts the drops.
 float sheen=h(.05,.39,.17+tint+.56*dust+.09*grain)*h(1.5,6.2,dist);
 c=mix(c,c*vec3(.907,.888,.957)+sheen*vec3(.073,.108,.092),wet*(1.-.72*mixSand));
 if(edge>1.76)c=mix(vec3(.472,.533,.206),vec3(.68,.69,.338),.45+dust+grain*.42);
 gl_FragColor=vec4(haze(c,dist),1.);
}`,cu=`
varying vec3 wp;varying vec2 st;
varying vec3 norm;
varying vec3 paint;
attribute vec3 color;
void main(){wp=position;st=uv;norm=normal;paint=color;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}
`,lu=tn+`
varying vec3 norm;
varying vec3 paint;
void main(){
 vec3 N=normalize(norm);
 vec2 p=vec2(wp.x+wp.z,wp.y);
 float light=dot(normalize(vec3(.73,.91,-.26)),N);
 float wood=clouds(vec2(p.x*.71,p.y*.051))-.5;
 float knots=n(vec2(p.x*.127,p.y*.006))-.5;
 float grain=n(p*.31)-.5;
 vec3 c=paint;
 c+=vec3(.117,.152,.097)*(light-.036)+.072*wood+.058*knots+.031*grain;
 c+=vec3(-.02,-.047,.017)*(1.-N.y);
 c-=vec3(.131,.155,.11)*(1.-h(.0,.28,wp.y));
 if(wp.y>.24&&wp.y<1.22)c-=vec3(.089,.081,.037)*(1.-h(.045,.132,abs(fract(wp.z/2.16+.5)-.5)*2.16))*max(0.,-N.x);
 gl_FragColor=vec4(haze(c,length(wp-cameraPosition)),1.);
}`,hu=`
varying vec2 st;varying vec3 wp;varying vec3 paint;
attribute vec3 color;
attribute vec2 wind;
uniform float time;
void main(){
 wp=position;paint=color;st=uv;
 wp.x+=wind.x*(sin(1.66*time+wind.y)+.4*sin(time*.52+wind.y*2.3));
 wp.y+=wind.x*.47*cos(1.23*time+wind.y);
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`,Qc=tn+`
varying vec3 paint;
uniform sampler2D map;
void main(){
 vec4 tex=texture2D(map,st);
 if(tex.a<.11)discard;
 vec3 c=tex.rgb/max(.08,tex.a)*vec3(paint.rg,min(1.,paint.b));
 if(paint.b>1.7)c=mix(c,vec3(c.g,c.r*.99,c.r),h(.045,.209,c.r-c.g));
 c=mix(c,vec3(1.,.84,.905),.058);
 c*=.887+.113*h(-.03,.44,wp.y);
 c+=.023;
 gl_FragColor=vec4(haze(c,length(wp-cameraPosition)),h(.11,.77,tex.a));
}`,Ee=tn+`
uniform sampler2D map;uniform vec3 hue;
void main(){
 vec4 tex=texture2D(map,st);
 if(tex.a<.06)discard;
 vec3 c=tex.rgb/max(.06,tex.a)*hue;
 gl_FragColor=vec4(haze(c,length(wp-cameraPosition)),tex.a);
}
`,uu=`
uniform sampler2D horizon;
void main(){
 gl_FragColor=texelFetch(horizon,ivec2(gl_FragCoord.xy),0);
}`});function pu({stop:i,box:t,path:e,spr:n,plant:s}){let{s:r,style:o}=i,{wall:a,roof:c,face:l,end:h,door:u,base:f,height:p,pitch:g,width:y}=V1[o],m=-3.915,d=f+p,b=y/2,M=o==="lemon"?3.53:4.1,v=(R,_)=>R+e(r)-e(r+_);function T(R,_,x,P,w,C,I=Wi,N=0){t(v(R,x),_,r+x,P,w,C,I,0,N,!1)}T(m-M/2,d*.5,0,M,d,y,a),n(l,m+.013,f,r,y,p,Xe*.5,0,0),n(h,v(m-M*.5,-b-.016),f,r-b-.016,M,p,0,0,0,[.95,.951,.997]),T(m+.43,f*.5,0,1.21,f,y+.12);let S=o==="rose"?3:o==="lilac"?2:1;for(let R=0;R<S;R++){let _=(S-R)*f/(S+1);T(m+1.17+.28*R,_/2,u,.3,_,1.59)}for(let R of[-1,1]){let _=R*(b-.1),x=u+R*.875;if(T(m+.05,d*.5,_,.125,d,.11),o!=="peach"){for(let P of[_,x])T(m+.96,(d+f)/2,P,.129,p,.132);if(o!=="lemon"){for(let w of[.14,.788])T(m+.96,f+w,(_+x)*.5,.103,.094,To(_-x));let P=Math.ceil(To(_-x)/.235);for(let w=1;w<P;w++)T(m+.96,f+.45,x+(_-x)*w/P,.047,.69,.05)}}}if(o==="peach"){T(m-M/2,d+.144,0,M+.07,.32,y+.07),T(m-M/2,d+.31,0,M+.26,.095,y+.27,c),T(m-M/2,d+.47,0,2.27,.297,y-.94,a),T(m-M/2,d+.633,0,2.47,.087,y-.79,c);let R=(259/1022-.5)*y,_=f+p*(1-230/509),x=f+p*(1-475/509),P=.565,w=.252,C=[1,.964,.892];for(let I of[-1,1])T(m+.031,(_+x)*.5,R+I*P,.033,_-x,w,C);for(let I=0;I<44;I++){let N=Xe*(I+.5)/44,F=R+P*cr(N);t(v(m+.031,F),_+P*gi(N),r+F,.051,w,.033,C,Xe/2,N-Xe/2,!1)}for(let I of[-1,1])T(m+.42,d-.56,u+I*.93,.72,.124,.09,c);for(let I=-6;I<=6;I++)T(m+.43,d-.436,u+I*.16,1.244,.117,.16,I%2?c:Wi);n("wild3",m+.286,1.72,r+1.5,2.039,1.79,.88,.06,.012)}else{let R=d+M*.5*Math.tan(g),_=M*.5+.304;for(let P of[-1,1]){T(m-M/2+P*_*.5,R-Math.tan(g)*_*.5,0,_/cr(g),.177,y+.57,c,-P*g);for(let w of[-1,1])T(m-M/2+P*_*.5,R-Math.tan(g)*_*.5,w*(b+.292),_/cr(g),.17,.105,Wi,-P*g)}let x=Math.ceil((R-d)/.064);for(let P=0;P<x;P++)T(m-M/2,d+(P+.5)*.064,0,M*(1-P/x),.065,y-.024,a);if(T(m+.565,d-.096,0,1.37,.146,y+.34),o==="lemon"){for(let P=-17;P<=17;P++)T(m+.63,d+.052,.17*P,1.58,.142,.171,P%2?Eo:Wi,-.177);T(m+1.387,d-.14,0,.11,.165,y+.14,Eo)}o==="lilac"&&(T(m-3.04,d+.63,1.57,.55,1.95,.58,Wi),T(m-3.04,d+1.59,1.57,.669,.143,.699,c),n("details1",m+1.103,d-.881,r+u,.326,.68,.672,.07,.002))}for(let R of[-1,1])s("garden0",-2.61,.01,r+R*(b+.21),1.41,1.16,.57),s("garden3",-2.293,.023,r+R*(b-.31),.92,.477,.71);let A=u<0?1:-1;if(o!=="rose")for(let R=-1;R<=1;R++)s(R===0?"garden2":"garden3",-2.64,.037,r+A*(1.59+R*.477),.907,.441+R*.061,.79);s("cove5",-2.234,.004,r+A*1.58,1.618,.216,.984)}function el(i){let{root:t,stop:{s:e,type:n},path:s,mesh:r,material:o,random:a}=i,c=new oe,l=a(Math.round(e*2931)),h=new Set,u=[];c.position.set(s(e),0,-e),t.add(c);function f(d,b,M=0,v=0,T=0,S=c){return h.add(b),r(d,b,S,M,v,T)}function p(d,b=.4){return o(H1,G1,{color:{value:new k(...d)},gloss:{value:b}})}function g(d,b,M,v,T,S=.013){let A=f(new rr(1,64),T,d,S,b);return A.rotation.x=-Xe/2,A.scale.set(M,v,1),A}function y(d,b,M,v){let T=o(ae,`varying vec2 st;void main(){
      gl_FragColor=vec4(.254,.155,.345,.43*(1.-smoothstep(.22,.5,length(st-.5))));
    }`,{},{transparent:!0,depthWrite:!1});return g(d,b,M,v,T,.026)}let m={...i,group:c,s:e,r:l,add:f,enamel:p,disk:g,shade:y,motions:u};return n==="lookout"?nu(m):i.stop.byRail?W1(m):["bike","surfboards","skateboard","frog"].includes(n)?X1(m):q1(m),{update(d,b=d){for(let M of u)M(d,b)},dispose(){c.userData.dispose?.(),h.forEach(d=>d.dispose())}}}function W1(i){let{stop:{type:t},s:e,slope:n,plant:s,spr:r,shade:o}=i,a=-Xe/2-Math.atan(n(e))+.32;for(let c of[-1,1])s("cove5",1.926,.023,e+c*.64,1.13,.167,-1.05);t==="surfboards"?(r("details3",1.69,.074,e,-1.094,2.113,a,.027,0,[1,1,1],-.16),o(1.71,0,.32,.81).rotation.z=a+Xe/2,s("cove5",1.833,.057,e,.992,.21,-1.24)):t==="skateboard"?(r("cove3",1.677,.237,e,-1.008,.856,a,.006,0,[1,1,1],-.238,-.659),o(1.724,-.16,.25,.433),s("cove5",1.847,.028,e+.196,.99,.147,-1.16)):mu(i)}function X1(i){let{stop:{type:t},s:e,r:n,plant:s,spr:r,shade:o,box:a}=i;for(let c=-2;c<=2;c++)s(c%2?"garden2":"wild2",-3.85-.46*n(),-.05,e+c*.83,2.18,1.53+1.25*n(),.6+n()*.24),s(c%3?"cove5":"garden1",-2.21,.017,e+c*.72,.938,.11+.083*n(),.76);for(let c of[-1,1])s(c===1?"garden3":"garden0",-2.63,.014,e+c*1.43,1.17,.38+.33*n(),.87);if(t==="bike")r("cove2",-2.41,-.009,e,1.894,1.38,.91,.022,0),o(-2.41,0,.263,1.15).rotation.z=-.66;else if(t==="skateboard")a(-2.599,.352,e+.16,.116,.692,.125,Wi),a(-2.599,.675,e+.16,.153,.097,.155,Wi),r("cove3",-2.297,.174,e,1.008,.856,.799,.006,0,[1,1,1],-.221,.659),o(-2.561,.069,.401,.62);else if(t==="surfboards"){let c=[.89,.737,.55];for(let l of[-1,1])a(-2.765+l*.3,.565,e+l*.32,.103,1.13,.103,c);a(-2.765,.99,e,1.26,.115,.103,c,.817),r("details3",-2.49,.019,e,1.1,2.112,.817,.032,0,[1,1,1],-.106),o(-2.63,.1,.51,.874).rotation.z=-.73}else mu(i)}function q1(i){let{stop:{type:t},disk:e,shade:n,enamel:s,plant:r,s:o,r:a}=i,c=t==="fountain",l=c?-3.57:-3.94;e(l,0,c?1.64:1.99,3.93,s([.988,.872,.764],0)),n(l-.18,.14,1.677,c?1.57:3.66);for(let h=-6;h<=6;h++)r(h%2?"garden2":"wild2",-5.9-a()*.69,-.04,o+h*.728,1.893,1.26+1.22*a(),.684),To(h)>4&&r(h%2?"garden0":"garden3",-2.671,.019,o+h*.722,1.35,.78+a()*.38,.667);c||(r("wild2",-3.61,.008,o-4.39,2.33,2.04+.23*a(),.31),r("garden0",-2.962,.015,o-4.38,1.72,1.33+.21*a(),.42));for(let h=-8;h<=8;h++){let u=a();r(h%3?"cove5":"garden1",-2.05,.008,o+h*.45,.722,.139+.119*u,.927)}c?Z1(i):Y1(i)}function Y1({stop:i,group:t,s:e,slope:n,sheets:s,material:r,add:o,enamel:a,shade:c,plant:l}){let h=i.type==="ice",u=h?509:1018,f=h?.00566:.00517,p=h?904:926,g=h?522:519,y=h?.892:.911,m=new oe;t.add(m),m.position.set(-3.936,.015,0),m.rotation.y=-.094-Math.atan(n(e));let d=r(ae,Ee.replace("tex.a<.06","tex.a<.37"),{map:{value:s.vans0.map},hue:{value:new k(1,1,1)}},{transparent:!0});d.forceSinglePass=!0;let b=a([.363,.304,.367],.135),M=a([.898,.842,.899],1),v=a([1,.931,.827],.69),T=a(h?[1,.608,.711]:[.416,.835,.811],.6),S=I=>(g-I)*f,A=I=>(u-I)*f,R=(I,N,F,z,U)=>o(I,N,F,z,U,m),_=(I,N,F,z,U,O,q)=>R(new yn(z,U,O),q,I,N,F);function x(I,N,F,z,U,O,q){let Y=R(new Qe(1,32,16),q,I,N,F);return Y.scale.set(z,U,O),Y}let P=h?[[111,310,1100],[144,293,1092],[270,235,1091],[289,175,1088],[318,143,1080],[356,140,1080],[421,139,1080],[449,124,1073],[460,157,1085]]:[[627,250,1115],[653,207,1083],[751,148,1062],[773,132,1057],[853,112,1053],[914,110,1053],[944,107,1048],[960,119,1057]],w=h?156:174;function C(I){let F=new Jt(1,1,32,P.length-1),{position:z,uv:U}=F.attributes;P.forEach(([q,Y,J],nt)=>{for(let B=0;B<=32;B++){let X=B/32,$=nt*33+B,tt=y*(1230-J)/w,at=I===0?(2*X-1)*tt:I*(tt+(.897-tt)*st(0,.278,X)),ct=I===0?Y:Y+X*(p-Y),pt=I===0?.047*(1-(2*X-1)**2):0;z.setXYZ($,at,A(q),S(ct)+pt),U.setXY($,(I===0?J+2*X*(1230-J):ct)/1536,1-q/1024)}});let O=R(F,d,0,0,0);O.renderOrder=2}C(1),C(-1),C(0),_(0,.738,.042,1.615,.727,3.754,T),_(0,1.38,-.352,1.386,.81,3.107,v),x(0,h?2.18:1.92,-.232,.841,.112,1.649,v);for(let I of[-1,1]){let N=h?268:730,F=_(I*.869,A(N)-.118,S(h?241:160),.033,.342,.035,M);F.rotation.z=-I*.454,x(I*.947,A(N),S(h?241:160),.094,.102,.041,M);for(let z of h?[251,752]:[289,776]){let U=(h?65:71)*f,O=R(new xo(U,U,.202,48),b,I*(y-.106),U,S(z));O.rotation.z=Xe*.5;let q=R(new jn(U*.863,U*.126,12,44),b,I*(y+.003),U,S(z));q.rotation.y=Xe*.5;let Y=new rr(U*.951,52),{uv:J}=Y.attributes;for(let B=0;B<J.count;B++)J.setXY(B,(z+(J.getX(B)-.5)*(h?124:136))/1536,1-((h?444:948)-(J.getY(B)-.5)*(h?124:136))/1024);R(Y,d,I*(y+.032),U,S(z)).rotation.y=I*Xe/2;let nt=c(0,0,.405,.495);m.add(nt),nt.position.set(I*(y-.074),.019,S(z))}}if(h){_(.947,A(141),S(663),.155,.044,2.21,v),_(1.019,A(331),S(662),.297,.067,2.309,a(Eo));let I=r(ae,Ee.replace("tex.a<.06","tex.a<.42"),{map:{value:s.vans1.map},hue:{value:new k(1,1,1)}},{transparent:!0}),N=R(new Jt(.697,.717),I,0,2.582,S(611));N.rotation.y=.508,l("garden2",-2.845,.021,e+2.83,1.357,.856,.581),l("garden1",-2.38,.024,e+2.425,1.042,.477,.684)}else{let I=a([.82,.544,.312],.4);for(let N of[-.83,.83]){for(let F of[-.61,.61])_(F,1.978,N,.059,.13,.09,M);_(0,2.046,N,1.39,.069,.11,I)}}}function Z1({s:i,group:t,material:e,add:n,enamel:s,disk:r,plant:o,motions:a,r:c}){let l=s([1,.897,.811],.34),h=s([1,.971,.925],.49);function u(M,v){let T=new go(M.map(([S,A])=>new Lt(S,A)),76);return n(T,v,-3.55,0,0)}function f(M,v,T,S){let A=n(new jn(M,T,10,72),S,-3.55,v,0);A.rotation.x=Xe*.5}u([[0,.026],[1.174,.026],[1.21,.089],[1.182,.152],[1.129,.178],[1.119,.426],[1.182,.464],[1.098,.504],[1.055,.431],[.994,.289],[0,.269]],l),f(1.167,.472,.055,h),f(1.167,.155,.022,h),u([[.38,.307],[.385,.517],[.268,.588],[.175,.65],[.136,.887],[.186,1.069],[.299,1.12],[.432,1.223],[.663,1.303],[.649,1.351],[.589,1.367],[.5,1.284],[0,1.258]],h),f(.635,1.33,.043,h),f(.325,.553,.024,l),f(.171,1.046,.02,l),u([[.162,1.289],[.15,1.41],[.072,1.53],[.108,1.734],[.275,1.819],[.364,1.876],[.303,1.916],[.21,1.88],[0,1.864]],l),f(.349,1.89,.028,h);let p=e(ae,tn+`
    void main(){
      float flash=sin(st.y*26.-time*9.+wp.x*7.)*.5+.5;
      float glow=.41+.35*flash+.23*sin(st.x*12.566);
      gl_FragColor=vec4(mix(vec3(.407,.916,.999),vec3(1.,1.,.981),glow),.49+.38*glow);
    }`,{},{transparent:!0,depthWrite:!1}),g=e(ae,tn+`
    void main(){
      float d=length(st-.5);
      float r=sin(d*82.-time*5.+clouds(wp.xz)*3.);
      float a=clouds(wp.xz*.66+time*.081);
      vec3 c=mix(vec3(.153,.765,.824),vec3(.879,1.,1.),.55*a+.21*r+.19);
      gl_FragColor=vec4(c,1.);
    }`);r(-3.55,0,1.072,1.072,g,.44),r(-3.55,0,.619,.619,g,1.34),r(-3.55,0,.332,.332,g,1.903);let y=[];for(let[M,v,T,S,A,R,_]of[[7,1.91,.012,.24,1.91,.47,.014],[10,1.905,.337,.54,1.35,.016,.019],[15,1.35,.64,.91,.45,.042,.023]])for(let x=0;x<M;x++){let C=function(U){let O=T+(S-T)*U;return new k(-3.55+O*cr(P),v-(v-A)*U*U+4*U*(1-U)*w,O*gi(P))},P=x*2*Xe/M+.214,w=R*(.82+c()*.32),I=Array.from({length:14},(U,O)=>C(O/13)),N=n(new Es(new Vi(I),18,_,6,!1),p);N.renderOrder=2;let F=C(1),z=n(new jn(.058,.009,6,24),h,F.x,A+.012,F.z);z.rotation.x=Xe/2;for(let U=0;U<3;U++)y.push({jet:C,phase:c(),rate:1.32+c()*.36,a:P})}let m=e(ae.replace("modelMatrix*vec4(position,1.)","modelMatrix*instanceMatrix*vec4(position,1.)"),"void main(){gl_FragColor=vec4(.931,1.,1.,.8);}",{},{transparent:!0,depthWrite:!1}),d=new fo(new Qe(1,6,5),m,y.length);t.add(d),d.frustumCulled=!1,d.renderOrder=2.1;let b=new je;a.push(M=>{y.forEach(({jet:v,phase:T,rate:S,a:A},R)=>{let _=(M*S+T)%1;b.position.copy(v(_)),b.position.x+=.036*cr(A+T*15),b.position.z+=.036*gi(A+T*15),b.position.y+=.104*gi(Xe*_)*T,b.scale.set(.014,.019+_*.023,.014),b.updateMatrix(),d.setMatrixAt(R,b.matrix)}),d.instanceMatrix.needsUpdate=!0}),t.userData.dispose=()=>{d.dispose(),m.dispose()};for(let M of[-1,1])o("garden1",-3.816,.01,i+M*1.83,1.64,.873,.863),o("garden2",-4.173,.015,i+M*1.54,1.239,1.133,.853)}function mu({s:i,stop:t,sheets:e,material:n,add:s,shade:r,spr:o,motions:a,speed:c}){let l=t.byRail?-1:1;o("cove5",-2.21*l,.02,i+.146,1.29,.598,.783*l,.071,.005);let h=n(ae,Ee.replace("tex.a<.06","tex.a<.32"),{map:{value:e.cove4.map},hue:{value:new k(1,.986,.998)}},{transparent:!0}),u=new Jt(1,1,34,26),{uv:f,position:p}=u.attributes,g=t.byRail?1.887:-1.986,y=s(u,h,g,t.byRail?.098:.067,0);y.scale.x=l,y.frustumCulled=!1,y.renderOrder=3,r(g,0,.39,.246),a.push((m,d)=>{let b=d-(i-3.97)/c,M=1-st(.018,.099,To(b-.18)),v=.013*gi(5.1*m)+.043*Math.max(0,gi(m*3.21))**5;y.rotation.set(0,l*(.329+.054*gi(2.43*m)),.031*gi(1.97*m));for(let T=0;T<p.count;T++){let S=f.getX(T)-.5,A=f.getY(T),R=Math.exp(-27*((S-.202)**2+(A-.364)**2)),_=Math.exp(-63*((S-.064)**2+(A-.776)**2));p.setXYZ(T,.367*(S+v*R),.34*(A-.03-v*R+(.776-A)*_*M),.075*R)}p.needsUpdate=!0})}var Xe,gi,cr,To,Wi,Eo,z1,k1,V1,G1,H1,gu=pe(()=>{We();iu();In();on();({PI:Xe,sin:gi,cos:cr,abs:To}=Math),Wi=[1,.975,.949],Eo=[.61,.898,.898],z1=[.814,.726,.925],k1=[1,.76,.812],V1={peach:{wall:[1,.83,.699],roof:[.95,.627,.478],face:"cottages0",end:"cottages3",door:-1.25,base:.16,height:2.95,pitch:0,width:5.58},lilac:{wall:z1,roof:[.623,.686,.91],face:"cottages1",end:"cottages4",door:1.04,base:.35,height:2.75,pitch:.534,width:5.33},lemon:{wall:[1,.904,.602],roof:Eo,face:"cottages2",end:"cottages5",door:0,base:.21,height:2.77,pitch:.192,width:5.78},rose:{wall:k1,roof:[1,.868,.898],face:"house0",end:"house0",door:0,base:.48,height:2.84,pitch:.314,width:5.25}};G1=tn+`
  varying vec3 worldNormal;
  uniform vec3 color;
  uniform float gloss;
  void main(){
    vec3 N=normalize(worldNormal);
    vec3 V=normalize(cameraPosition-wp);
    vec3 L=normalize(vec3(.68,1.,.46));
    float sun=dot(L,N);
    float spec=pow(max(0.,dot(normalize(L+V),N)),28.);
    float rim=1.-max(0.,dot(V,N));
    vec3 c=color*(.874+.14*sun)+vec3(.052,.014,.075)*(1.-sun);
    c+=gloss*(spec*.54+rim*rim*.095);
    c+=.044*(clouds(wp.xy*.75)-.5);
    gl_FragColor=vec4(haze(c,length(cameraPosition-wp)),1.);
  }`,H1=ae.replace("void main()","varying vec3 worldNormal;void main()").replace("wp=v.xyz;","worldNormal=mat3(modelMatrix)*normal;wp=v.xyz;")});function K1(i){return{y:il+2.935-4.905*i*i,travel:3.78*i,pitch:Math.atan2(-9.81*i,3.78)-.212,kick:.315*Xi(5.04*i+.81)+.136*Xi(9.1*i)}}function xu({scene:i,sheets:t,mesh:e,material:n,coast:s,path:r,speed:o}){let a=new oe;i.add(a);let c=Ee.replace("if(tex.a<.06)discard;",`
    if(tex.a<.245||wp.y<-.699)discard;
    tex*=vec4(.995,.99,1.,1.);
  `).replace("gl_FragColor=vec4(haze(c,length(wp-cameraPosition)),tex.a);",`
    gl_FragColor=vec4(mix(c,vec3(.77,.939,1.),.051),smoothstep(.25,.76,tex.a)*intensity);
  `);function l(m){let d=n(ae,`uniform float intensity;
`+c,{map:{value:t[m].map},hue:{value:new k(1,1,1)},intensity:{value:1}},{transparent:!0,depthWrite:!1});return d.forceSinglePass=!0,d}let h=new Jt(1,1,64,30),{position:u,uv:f}=h.attributes,p=e(h,l("cove0"),a);p.frustumCulled=!1,p.renderOrder=2;let g=[];for(let m=0;m<f.count;m++){let d=(f.getX(m)-.55)*3.14,b=(f.getY(m)-.59)*1.698,M=.081+.157*d-.129*d*d,v=Math.sqrt(Math.max(0,1-(d/1.46)**2-((b-M)/.357)**2)),T=st(.056,.335,M-b)*st(-.35,.21,d)*(1-st(.51,.82,d));g.push({x:d,y:b,z:v*.264+.21*T,tail:1-st(-1.052,-.293,d)})}let y=[-1,1].map(m=>{let d=e(new Jt(1,1),l("cove1"),a);d.renderOrder=m<0?1.85:2.2;let b=e(new vo(.805,1,44),new Pn({color:16449535,transparent:!0,depthWrite:!1}),a);return b.renderOrder=1.76,b.rotation.x=-J1/2,{spray:d,foam:b,side:m}});return(m,d,b)=>{let M=I=>b?.cue(I,I.breach,1.85)??m,v=s.events.find(I=>I.breach!==void 0&&$1(M(I)-I.breach)<1.85);if(a.visible=!!v,!v)return;let T=v.breach,S=M(v)-T,A=T*o,R=Math.atan((r(A+6.44)-r(A-1.14))/7.58+.039),_=Math.max(.39,.481+R),x=Math.max(19.58,(13.92-r(A))/Xi(_)),P=r(A)+x*Xi(_),w=-A-x*nl(_);a.position.set(P,il,w),a.rotation.y=-_;let C=K1(S);p.position.set(C.travel,C.y-il,0),p.rotation.z=C.pitch,p.scale.setScalar(1.139);for(let I=0;I<g.length;I++){let{x:N,y:F,z,tail:U}=g[I],O=U*C.kick;u.setXYZ(I,(N+.648)*nl(O)-(F+.031)*Xi(O)-.648,(N+.648)*Xi(O)+(F+.031)*nl(O)-.031,z+.054*U*Xi(9*S))}u.needsUpdate=!0;for(let{side:I,spray:N,foam:F}of y){let z=S-(I<0?-.944:.568),U=st(0,.09,z)*(1-st(.32,1.14,z));if(F.visible=N.visible=U>0,!N.visible)continue;let O=.55+.79*Math.sqrt(z),q=.065+1.32*Math.max(0,1-((z-.32)/.56)**2);N.scale.set(2.89*O,q,1),N.position.set(I*3.022,q*.46,.173),N.material.uniforms.intensity.value=U*.938,F.position.set(I*3.02,.028,0),F.scale.set(O*1.62,O*1.26,1),F.material.opacity=U*.85}}}var Xi,nl,$1,J1,il,vu=pe(()=>{We();In();on();({sin:Xi,cos:nl,abs:$1,PI:J1}=Math),il=-.69});function ex(i,t){let e=i-t*.94;return{x:1.14+.31*Math.tanh((e+.8)/3.55)+.032*ve(1.52*e)-.628*t,z:.06+.87*Math.tanh(e/4.6)+.037*ve(.84*e)+.69*t}}function Mu({root:i,path:t,station:e,speed:n,material:s,mesh:r,sheets:o,spr:a,plant:c,random:l,swan:h=!1}){let u=l(26781+Math.floor(e*100)),f={lead:{value:new Lt},follow:{value:new Lt},swan:{value:h},ducks:{value:[h?o.swan0.map:o.pond0.map,o.pond1.map]}},p=new Jt(1,1,8,64),{position:g,uv:y}=p.attributes;for(let v=0;v<g.count;v++){let T=e+yu*(y.getY(v)*2-1);g.setXYZ(v,t(T)+lr+_u*(y.getX(v)*2-1),Ao,-T)}let m=r(p,s(ae,tx,f),i),d=[m.material];for(let v=0;v<63;v++){let T=v*j1*2/63,S=Qn(T),A=ve(T),R=lr+_u*S,_=e+yu*A,x=S>.2,P=x?.42+.15*u():.52+.38*u();if(a("pond5",R,.004,_,(u()<.5?-1:1)*P,P*(x?.39:.51),.32+Q1(S)*.77,.1,0,[.99,.998,1]),x)c("wild1",R+.08,.031,_,.411,.117+u()*.052,.94),u()<.34&&c("garden1",R+.16,.03,_-.1,.43,.18,.74);else{let w=.65+.72*u();u()<.62&&a("pond4",R+.13*S,.02,_+.21*A,w*.84,w*.61,.42+.45*u(),.09,.017),c(u()<.53?"garden0":"garden2",R+.69*S,.016,_+.56*A,1.45,1.09+u()*.72,.67),c("wild2",R+1.7*S,-.09,_+1.2*A,2.91,2.63+u(),.71)}}for(let v of[-1,1])for(let T=0;T<5;T++){let S=-2.11-T*.61,A=e+v*(4.63+.56*u());c(T%2?"garden3":"garden1",S,.024,A,1.34,.41+T*.18,.79)}let b=[[-.3,-3.5],[-.56,-3.17],[.21,-2.82],[-1.2,-1.45],[-1.4,-.84],[-.74,.76],[-1.02,.32],[-.11,2.73],[.37,3.29],[-.41,3.58],[.87,-1.84]];for(let[v,T]of b){let S=.429+u()*.33;h&&Math.abs(T)<1.65||a(u()<.59?"pond2":"pond3",lr+v,Ao+.015,e+T,S,S*.458,.51,.062,.003,[1,1,1],-.15)}let M=[0,1].map(v=>{if(h)return ix({root:i,path:t,station:e,material:s,mesh:r,sheets:o,paints:d,uniforms:f},v);let T=new Jt(1,1,42,32),{position:S,uv:A}=T.attributes,R=[],_=o["pond"+v].map,x=s(ae,Ee,{map:{value:_},hue:{value:new k(1,.998,.984)}},{transparent:!0});x.forceSinglePass=!0;let P=r(T,x,i);d.push(x),P.renderOrder=2.3;let w=v?.397:.452;for(let C=0;C<A.count;C++){let I=A.getX(C)-.5,N=A.getY(C)*.793-.074,F=st(.23,.48,N)*st(-.13,.041,I),z=Math.sqrt(Math.max(0,1-(I/.44)**2-((N-.178)/.221)**2))*.127;R.push({x:I,y:N,head:F,depth:z})}return C=>{let{x:I,z:N}=ex(C,v);(v?f.follow:f.lead).value.set(I,N);let F=e+N,z=C-v*1.38,U=ve(6.12*z+.21*ve(1.74*z)),O=.46+.086*ve(.94*z),q=.081*ve(2.17*z)+.145*Math.pow(Math.max(0,Qn(z*1.4-.56)),9);P.position.set(t(F)+lr+I,Ao+.005*U,-F),P.rotation.set(-.065,O,.029*Qn(6.12*z),"YXZ");for(let Y=0;Y<R.length;Y++){let{x:J,y:nt,head:B,depth:X}=R[Y],$=B*q,tt=J-.148,at=nt-.284;S.setXYZ(Y,w*(.148+tt*Qn($)+at*ve($)),w*(.284+at*Qn($)-tt*ve($)+B*.009*U),w*X)}S.needsUpdate=!0}});return{update(v,T,S){let A=(e-5.15)/n,R=(S?.cue(m,A,4)??v)-A;M.forEach(_=>_(R))},dispose(){d.forEach(v=>v.dispose())}}}function nx(i,t=0){let e=t?-1:1,n=st(-7,-.85,i)*(1-st(.72,6.3,i)),s=i-t*1.13,r=.9-.355*n-.105*st(.72,6.3,i);return{x:.1+.12*Math.tanh((i+1.6)/5)-e*r,z:-e*.284+.1*Math.tanh((i+1)/3)+.024*ve(.65*s),yaw:.393+.049*n+.059*ve(.77*s),dip:.154*st(-4.5,-3.4,s)*(1-st(-3.15,-1.98,s))+.031*ve(1.75*s),bob:.007*ve(s*2.23+.31*ve(s))}}function ix({root:i,path:t,station:e,material:n,mesh:s,sheets:r,paints:o,uniforms:a},c){let l=sl[c],h=new Jt(1,1,94,48),{position:u,uv:f}=h.attributes,p=[],g=Ee.replace("if(tex.a<.06)discard;","if(tex.a<.18||wp.y<.047)discard;"),y=n(ae,g,{map:{value:r.swan0.map},hue:{value:new k(1,1,1)}},{transparent:!0});y.forceSinglePass=!0;let m=s(h,y,i);m.scale.set(c?-l:l,l,l),m.frustumCulled=!1,m.renderOrder=2.3,o.push(y);for(let d=0;d<f.count;d++){let b=f.getX(d)-.5,M=(f.getY(d)-.065)*.5,v=st(.32-.47*M,.355-.47*M,b)*st(.072,.221,M),T=v*st(.282,.371,M),S=(1-v)*st(.088,.315,M),A=(_,x)=>Math.sqrt(Math.max(0,1-_*_-x*x)),R=.142*A((b+.023)/.458,(M-.048)/.321)*(1-v)+v*(.019+.023*A((b-.333)/.091,(M-.38)/.084));p.push({x:b,y:M,neck:v,skull:T,wing:S,depth:R})}return d=>{let{x:b,z:M,yaw:v,dip:T,bob:S}=nx(d,c),A=e+M,R=d-1.13*c,_=t(e)+b;(c?a.follow:a.lead).value.set(_-t(A),M),m.position.set(_+lr,Ao+S,-A),m.rotation.set(-.048,v,.009*ve(R*1.66),"YXZ");for(let x=0;x<p.length;x++){let{x:P,y:w,neck:C,skull:I,wing:N,depth:F}=p[x],z=T*I,U=.87*T*C,O=P-.306,q=w-.374,Y=.306+O*Qn(z)+q*ve(z)-.376,J=.374+q*Qn(z)-O*ve(z)-.101,nt=N*(.018+.013*ve(1.52*R));u.setXYZ(x,.376+Y*Qn(U)+J*ve(U),.101+J*Qn(U)-Y*ve(U)+nt*.36,F+nt+I*.018*ve(1.87*R))}u.needsUpdate=!0}}var Qn,ve,j1,Q1,lr,_u,yu,Ao,sl,tx,bu=pe(()=>{We();In();on();({cos:Qn,sin:ve,PI:j1,abs:Q1}=Math),lr=-3.84,_u=1.93,yu=4.58,Ao=.047,sl=[1.32,1.245],tx=tn+`
uniform vec2 lead,follow;
uniform float rain;
uniform bool swan;
float rainRings(vec2 p){
  vec2 cell=floor(p);
  float hash=fract(sin(dot(cell,vec2(87.36,418.17)))*6578.37);
  float life=fract(time*(.79+.48*hash)+hash);
  vec2 centre=.29+.42*fract(vec2(hash*14.7,hash*35.3));
  float d=length(fract(p)-centre);
  float line=abs(d-.284*sqrt(life));
  float rim=1.-smoothstep(.012,.027+fwidth(d),line);
  float alpha=(1.-smoothstep(.03,.66,life))*smoothstep(.0,.06,life);
  return alpha*rim*rain;
}
uniform sampler2D ducks[2];
vec3 wake(vec2 p, vec2 centre, float phase, sampler2D duck, vec3 waterColor){
  vec2 q=p-centre;
  float a=length(q*vec2(.83,1.16));
  float r=length((q+vec2(.057,.09))*vec2(.86,1.0));
  float rings=cos(37.*r-5.3*time+phase+1.2*clouds(p*.42));
  float ripple=pow(.5+.5*rings,9.)*(1.-h(.17,.67,r))*h(.072,.15,r);
  vec2 local=vec2(q.x+.57*q.y,q.y);
  vec2 uv=vec2(.5+local.x*1.94,-q.y*1.67);
  uv+=vec2(.037*cos(91.*p.y+time*3.)+.017*rings,.043*sin(time*3.+p.x*41.));
  vec4 down=texture2D(duck,clamp(uv,.001,.999));
  float mask=h(-.025,.047,uv.y)*(1.-h(.28,1.,uv.y))*(1.-h(.38,.49,abs(uv.x-.5)));
  waterColor=mix(waterColor,down.rgb/max(.08,down.a),down.a*mask*.52);
  waterColor*=1.-.46*(1.-h(.01,.21,a));
  float rim=1.-h(.004,.014,abs(a-.156-.008*rings));
  return waterColor+vec3(.49,.37,.265)*(ripple+.73*rim);
}
vec3 swanWake(vec2 p,vec2 centre,float direction,float span,float phase,float rip,vec3 c){
  // A broad displacement under the breast and a rippling white reflection.
  vec2 q=(p-centre)*(1.49/span);
  float r=length((q+vec2(direction*.058,-.027))*vec2(.56,1.25));
  float wavelet=cos(35.*r-4.67*time+2.7*rip+phase);
  vec2 mirror=vec2(.5+direction*(q.x+.58*q.y)/1.48,-q.y*.78);
  mirror+=vec2(.013*wavelet+.023*cos(q.y*102.+time*2.4),.035*sin(q.x*23.-time*2.1));
  vec4 sw=texture2D(ducks[0],clamp(mirror,.001,.999));
  float fade=h(-.05,.03,mirror.y)*(1.-h(.38,1.,mirror.y));
  c=mix(c,sw.rgb/max(.1,sw.a),sw.a*fade*.53);
  c*=.68+.32*h(.05,.37,r);
  float crest=pow(.5+.5*wavelet,8.)*h(.27,.39,r)*(1.-h(.39,.91,r));
  c+=vec3(.42,.36,.27)*(crest+1.-h(.004,.022,abs(r-.315-.012*wavelet)));
  return c;
}
void main(){
  vec2 uv=st*2.-1.;
  vec2 p=uv*vec2(1.93,4.58);
  float shape=length(uv)+.023*sin(uv.y*8.+.3)+.026*sin(uv.x*7.+uv.y*5.);
  if(shape>1.)discard;
  float depth=1.-h(.61,1.,shape);
  float rip=clouds(p*vec2(.38,1.16)+vec2(.043,.088)*time);
  float bend=clouds(p*vec2(.73,2.5)-vec2(time*.036,.048*time));
  float tremor=rip*.63+.37*bend;
  float shade=1.-h(-1.73,-.24,p.x+.41*sin(p.y*2.)+.67*tremor);
  vec3 c=mix(vec3(.644,.927,.795),vec3(.166,.775,.812),depth);
  c=mix(c,vec3(.125,.5,.562),shade*(.53+.3*bend));
  c+=vec3(.147,.087,.067)*sin(1.57*p.y-1.3*p.x+2.*tremor);
  c+=vec3(.27,.149,.1)*(rip+bend-1.);
  vec2 lightUV=p*vec2(.13,.31)+vec2(.018*tremor,.013*rip);
  float shimmer=clouds(lightUV+vec2(.014*time,.01*time));
  float glint=h(.61,.8,shimmer+.45*(tremor-.5));
  float fleck=h(.64,.92,n(p*.026+vec2(0.,time*.006))+.63*(bend-.52));
  c+=vec3(.67,.42,.36)*(glint*.76+fleck*.65);
  c=mix(c,vec3(.984,.85,.654),.64*h(.89,1.,shape+.051*(tremor-.45)));
  c=mix(c,vec3(.891,.965,1.),.62*rainRings(p*2.12));
  if(swan){
    c=swanWake(p,lead,1.,${sl[0]},0.,rip,c);
    c=swanWake(p,follow,-1.,${sl[1]},2.3,rip,c);
  }else{
    c=wake(p,lead,0.,ducks[0],c);
    c=wake(p,follow,2.6,ducks[1],c);
  }
  gl_FragColor=vec4(haze(c,length(cameraPosition-wp)),1.);
}`});function*sx(i){let t=i(904133),e=i(47143),n=e()<.5?0:1,s=18+18*t();for(;;){let r=s+5+3*t(),o=r+8+7*t(),a=o+8+4*t(),c=.77+.21*t(),l=.069+.084*t(),h=n===0,u=h?e()*2-1:0;h?n=e()<.5?1:2:n--,yield{start:s,peak:r,ease:o,end:a,strength:c,wind:l,sunny:h,arc:u},s=a+74+58*t()}}function rx(i){let t,e,n=1/0;return s=>{for(s<n&&(t=sx(i),e=t.next().value),n=s;s>e.end+16;)e=t.next().value;let{start:r,peak:o,ease:a,end:c,strength:l,wind:h,sunny:u,arc:f}=e,p=st(r-4,o,s)*(1-st(a,c+5,s)),g=u?.19*p:p,y=u?st(r+1.25,o+3.5,s)*(1-st(a+1,c+3.5,s)):0,m=st(r,o+4,s)*(1-st(a+4,c+16,s)),d=l*st(r,o,s)*(1-st(a,c,s));return{mist:g,wet:m,amount:d,wind:h,rainbow:y,arc:f}}}function Su({scene:i,random:t,uniforms:e,shift:n,speed:s}){let r=rx(t),o=t(371019),a=new yo,c=[-1,-1,0,1,-1,0,1,1,0,-1,1,0,-1,-1,1,1,-1,1,1,1,1,-1,1,1];a.setAttribute("position",new $t(c,3)),a.setIndex([0,1,2,0,2,3,4,6,5,4,7,6]),a.instanceCount=4200;for(let[u,f]of[["seed",4],["sizeAndDensity",2]]){let p=Float32Array.from({length:a.instanceCount*f},o);a.setAttribute(u,new ws(p,f))}let l=new He({vertexShader:ox,fragmentShader:ax,transparent:!0,depthWrite:!1,uniforms:{time:e.time,rain:e.rain,breeze:{value:0},pathShift:{value:n},walkSpeed:{value:s},focal:{value:1}}}),h=new xe(a,l);return h.frustumCulled=!1,h.renderOrder=9,i.add(h),(u,f,p,g=1)=>{let{amount:y,mist:m,wet:d,wind:b,rainbow:M,arc:v}=r(u);e.bow.value.set(M,v),e.rain.value=y,e.mist.value=m,e.wet.value=d,l.uniforms.walkSpeed.value=s*g,l.uniforms.breeze.value=b,l.uniforms.focal.value=p*.5*f.projectionMatrix.elements[5],h.visible=y>0}}var ox,ax,wu=pe(()=>{We();on();ox=`
uniform float time, rain, breeze, pathShift, walkSpeed, focal;
attribute vec4 seed;
attribute vec2 sizeAndDensity;
varying vec2 local;
varying float opacity,impact,age;

void main(){
  impact=position.z;
  local=position.xy;
  float size=sizeAndDensity.x;
  float velocity=3.04+1.37*size+.37*seed.x;
  float cycle=time*(velocity/10.)+seed.z;
  float phase=fract(cycle);
  age=phase*10./velocity;
  float stepIndex=floor(cycle)-impact;
  vec2 loc=fract(seed.xy+stepIndex*vec2(.618034,.414214));
  // World-space x and z stay put while the viewer walks. The back edge
  // wraps to beyond the distance where each droplet has faded completely.
  float ahead=mod(20.*loc.y+cameraPosition.z+2.,20.)-2.;
  float station=ahead-cameraPosition.z;
  float x=(loc.x-.5)*30.;
  float rate=1.-smoothstep(rain-.115,rain+.11,sizeAndDensity.y);
  opacity=rate*smoothstep(.0,.24,rain)*smoothstep(1.1,2.9,ahead)
            *(1.-smoothstep(8.,16.5,ahead));
  if(opacity<.001 || (impact>.5 && age>.41)){
    gl_Position=vec4(2.,2.,2.,1.);
    return;
  }
  vec3 hit=vec3(x,0.,-station);
  if(impact>.5){
    float a=station+pathShift;
    float centre=.94*sin(.115*a+1.14)+.69*sin(.074*a-.93)+.26*sin(.204*a+1.07);
    float width=.018+.079*sqrt(age/.41);
    opacity*=(1.-smoothstep(1.49,1.65,abs(x-centre)))*(1.-smoothstep(.0,.41,age));
    opacity*=smoothstep(.07,.43,size)*(1.-smoothstep(5.,11.,ahead));
    hit.xz+=local*width;
    hit.y=.007;
    gl_Position=projectionMatrix*viewMatrix*vec4(hit,1.);
  }else{
    float height=(1.-phase)*10.;
    float drift=breeze+.023*sin(time*.94+seed.w*6.28);
    vec3 fallAxis=vec3(drift,1.,.025);
    // Finite shutter length, including the forward velocity of the eye.
    vec3 tail=fallAxis-vec3(0.,0.,walkSpeed/velocity);
    vec3 p=hit+height*fallAxis+(.5+.5*local.y)*tail*velocity*(.012+.008*size);
    vec4 view=viewMatrix*vec4(p,1.);
    float radius=.0043+.0047*size;
    float pixel=max(.0001,-view.z/focal);
    view.x+=local.x*max(radius,1.32*pixel);
    opacity*=(.55+.45*seed.w)*min(1.,radius/(1.06*pixel));
    gl_Position=projectionMatrix*view;
  }
}`,ax=`
varying vec2 local;
varying float opacity,impact,age;
void main(){
  if(opacity<.001)discard;
  if(impact>.5){
    float d=length(local);
    float width=clamp(fwidth(d),.055,.55);
    float rim=1.-smoothstep(.042,.112+width,abs(d-.74));
    float glint=exp(-d*d*14.)*(1.-smoothstep(.025,.14,age));
    vec3 ink=mix(vec3(.51,.59,.81),vec3(1.),smoothstep(-.72,.23,local.y));
    gl_FragColor=vec4(mix(ink,vec3(1.),glint),opacity*(.43*rim+.57*glint));
  }else{
    float u=local.x,v=local.y;
    float edge=1.-smoothstep(.04,1.,abs(u));
    float body=edge*(1.-smoothstep(.21,1.,abs(v)));
    float highlight=exp(-13.*(u-.06)*(u-.06)-8.*(v+.38)*(v+.38));
    vec3 glass=mix(vec3(.335,.501,.762),vec3(.988,.998,1.),smoothstep(-.71,-.08,u));
    float alpha=.64*body+.33*highlight;
    gl_FragColor=vec4(mix(glass,vec3(1.),highlight),alpha*opacity);
  }
}`});function hn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;hr.copy(t),hr[n]=0,hr.normalize();let l=.5*o/(o+a),h=1-hr.angleTo(i)/c;return Math.sign(hr[e])===1?h*l:a/(o+a)+l+l*(1-h)}var hr,Co,Tu=pe(()=>{We();hr=new k;Co=class extends yn{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new k,c=new k,l=new k(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,g=new k,y=.5/s;for(let m=0,d=0;m<h.length;m+=3,d+=2)switch(a.fromArray(h,m),c.copy(a),c.x-=Math.sign(c.x)*y,c.y-=Math.sign(c.y)*y,c.z-=Math.sign(c.z)*y,c.normalize(),h[m+0]=l.x*Math.sign(a.x)+c.x*r,h[m+1]=l.y*Math.sign(a.y)+c.y*r,h[m+2]=l.z*Math.sign(a.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/p)){case 0:g.set(1,0,0),f[d+0]=hn(g,c,"z","y",r,n),f[d+1]=1-hn(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),f[d+0]=1-hn(g,c,"z","y",r,n),f[d+1]=1-hn(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),f[d+0]=1-hn(g,c,"x","z",r,t),f[d+1]=hn(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),f[d+0]=1-hn(g,c,"x","z",r,t),f[d+1]=1-hn(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),f[d+0]=1-hn(g,c,"x","y",r,t),f[d+1]=1-hn(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),f[d+0]=hn(g,c,"x","y",r,t),f[d+1]=1-hn(g,c,"y","x",r,e);break}}}});function lx({kind:i,when:t,seed:e,mirror:n,shore:s},r){let o=r-t,a=dr[i],c=(n?1:-1)*(i==="gull"?-1:1),l=i==="gull",h=i==="bluebird",u=2*ur*(a.hz*(.94+.12*e)*o+.093*fe(2.8*o+e)+e),f=l?1-st(-1.46,-.73,o)+st(.81,1.42,o):h?.99-.82*st(.06,.25,o)*(1-st(.34,.49,o)):.94-.51*st(-.93,-.52,o)*(1-st(-.31,-.04,o)),p=a.bank*Ne(1.91*o+e*3.8)+.17,g=(l?.13:h?.28:.27)*(.76+.48*e),y=(h?.14:.086)*Ne(o*(h?4.54:2.08)+e),m=a.depth+.82*(e-.5)-.79*o-.19*o*o+(s&&l?1.25:0);return{x:c*(o*a.speed+.16*fe(1.55*o))+(l?1.85:.49),height:a.height+(s&&l?.23:0)+.28*(e-.5)+g*fe(o*(h?4.54:2.08)+e)+.074*o*o-.036*f*fe(u-.56)*(h?.37:1),d:m,dir:c,bank:p,pitch:y+.035*o-.035*f*fe(u+.15),yaw:-Math.atan2(.79+.38*o,a.speed),angle:.151+a.amplitude*f*fe(u),wrist:.144+(a.amplitude-.043)*f*fe(u-.74)-a.flex*f*xi(0,Ne(u)),fold:f*xi(0,Ne(u-.12)),phase:u}}function ux({kind:i,when:t,seed:e,depart:n},s){let r=dr[i],o=s-t,a=o-n,c=r.speed*(.91+.16*e),l=N=>N<0?0:N<1.24?N*N/2.48:N-.62,h=l(-o),u=l(a),f=c*(u-h),p=2*ur*(r.hz*(1.11-.1*e)*o+.081*fe(o*4.3)+e),g=st(-.92,-.24,o)-st(0,.47,o),y=st(.012,.54,o)-st(-.43,-.016,a),m=st(-.69,-.19,o)-st(.04,.51,a),d=st(-.03,.102,o)-st(.102,.42,o),b=st(-.43,-.126,a)-st(-.126,.016,a),M=st(-2,-1.67,o)*(1-st(-1.31,-.97,o)),v=st(.06,1.5,-o)+st(.04,.81,a),T=(1-.44*g-.68*M)*(1-y),S=y*(.6*fe(o*3.2+e)+.4*fe(o*5+e*6)),A=y*(st(.61,.96,o)-st(1.48,1.89,o)),R=xi(0,a),_=.52*h+1.9*st(.58,2.22,-o)+.89*R+.44*st(.01,1.1,a)+v*(.097*fe(4*o+e)-.027*fe(p)),x=r.perch*(1-.172*d-.18*b+.027*S),P=1-st(.034,.45,_),w=.34+.72*st(-.43,-.03,a),C=hx+_,I=ue(-.193+.07*Ne(3*o),r.tilt,st(-1.33,-.42,o));return{x:f,d:.23*Math.abs(f),height:C+x,ground:C,feet:m,dir:1,folded:y,pitch:I+.28*g-.148*d+.043*S-.19*b+.26*st(0,.47,a)-.38*st(.52,1.37,a),yaw:-.231+.51*st(-.12,1.2,a)-.17*A,bank:.37*v*fe(2.48*o+e*3.1),neck:y*(.081*fe(o*2.66+e*7)+.14*A-.18*Math.pow(xi(0,Ne(o*3.48+e*6.3)),12)),angle:ue(.21+.28*g+r.amplitude*T*fe(p),w+.23*g,P),wrist:ue(.174+.27*g+(r.amplitude-.074)*T*fe(p-.74)-r.flex*T*xi(0,Ne(p)),w-.11,P),fold:T*xi(0,Ne(p-.12))}}function dx(i,t,e){let n=dr[i],s=new oe,r=new Pn({color:i==="gull"?15111251:9200462,transparent:!0});t.add(s);let o=n.perch;for(let a of[-1,1]){let h=function(u,f){let p=new Vi(u.map(([g,y,m])=>new k(c+o*g,o*y,l+o*m)));e(new Es(p,10,o*f,7),r,s).renderOrder=4.8},c=a*.126*o,l=a*.178*o;h([[0,.028,0],[-.09,.29,0],[-.008,.46,0],[0,.71,0]],.042);for(let u of[-1,1])h([[0,.022,0],[.087,.058,u*.05],[.188,.016,u*.097]],.022);h([[0,.022,0],[-.083,.044,0],[-.156,.013,0]],.021)}return s}function Eu({scene:i,mesh:t,creatureMat:e,sheets:n,path:s,speed:r,shadow:o}){function a(h){let u=dr[h],f=new oe,p=new oe;i.add(f),f.add(p),f.visible=!1;let g=n["birds"+u.index],y=n["birds"+(u.index+1)],m=u.length/g.c.width,[d,b]=u.shoulder,M=new Jt(1,1,38,22),v=M.attributes.position,T=M.attributes.uv,S=[],A=dx(h,i,t);A.visible=!1;for(let U=0;U<v.count;U++){let O=T.getX(U)*g.c.width-d,q=T.getY(U)*g.c.height+b-g.c.height,Y=Math.sqrt(xi(0,1-((O-28)/211)**2-((q+18)/93)**2));v.setXYZ(U,O*m,q*m,Y*m*42),S.push({x:O*m,y:q*m,weight:st(-.05,-.178,O/g.c.width)})}let R={value:0};function _(U,O){let q=e(U,O);return h==="macaw"&&(q.uniforms.palette=R,q.fragmentShader=`uniform float palette;
`+q.fragmentShader.replace("gl_FragColor=vec4(haze(c,",`
          vec3 src=c/hue;
          float chroma=max(max(src.r,src.g),src.b)-min(min(src.r,src.g),src.b);
          float feather=smoothstep(.075,.32,chroma);
          float light=dot(src,vec3(.27,.58,.15));
          float warm=smoothstep(.015,.37,src.r-src.b);
          float aqua=smoothstep(-.38,-.025,src.g-src.b);
          vec3 tips=mix(vec3(.712,.655,.948),vec3(.568,.744,.952),palette);
          vec3 coverts=mix(vec3(.551,.877,.837),vec3(.854,.728,.959),palette);
          vec3 breast=mix(vec3(1.,.717,.733),vec3(1.,.804,.645),palette);
          vec3 pastel=mix(mix(tips,coverts,aqua),breast,warm);
          float middle=mix(mix(.354,.517,aqua),.716,warm);
          vec3 lit=pastel+.73*(light-middle)+.07*(src-light);
          c=mix(c,clamp(lit,.0,1.)*hue,feather);
          gl_FragColor=vec4(haze(c,`)),q}let x=t(M,_(g.map),f);x.renderOrder=5,x.material.depthWrite=!1;let[P,w]=u.base,C=u.tip[0]-P,I=w-u.tip[1],N=Math.hypot(C,I),F=[-1,1].map(U=>{let O=new Jt(1,1,36,26),{uv:q,position:Y}=O.attributes,J=[];for(let X=0;X<Y.count;X++){let $=y.c.width*q.getX(X)-P,tt=w-y.c.height*(1-q.getY(X)),at=($*C+tt*I)/(N*N),ct=u.chord*($*I-tt*C)/(N*N),pt=cx(.51,at),Tt=xi(0,at-.51),ut=[(h==="macaw"?.448:.554)*at+.175*ct-.047,.037-.068*at-.34*ct-.042*fe(ur*at),.034+.065*fe(ur*at)];J.push({a:pt,w:Tt,chord:ct,tucked:ut,camber:.046*fe(ur*at)-.21*ct*ct})}let nt=_(y.map,U===1?[1,1,1]:[.817,.853,.914]),B=t(O,nt,p);return B.frustumCulled=!1,nt.depthWrite=!1,nt.forceSinglePass=!0,B.renderOrder=U===1?5.1:4.9,X=>{let $=fe(X.angle),tt=Ne(X.angle),at=fe(X.wrist),ct=Ne(X.wrist),pt=.31+.57*X.fold;for(let Tt=0;Tt<J.length;Tt++){let{a:ut,w:Rt,chord:V,camber:Xt,tucked:Et}=J[Tt],Nt=ut*tt+Rt*ct*Ne(pt),Mt=ut*$+Rt*at*Ne(pt)+Xt,kt=V+.11*ut+Rt*fe(pt),Ct=X.folded??0;Y.setXYZ(Tt,ue(u.span*kt,Et[0]*u.length,Ct),ue(u.span*Mt,Et[1]*u.length,Ct),U*ue(u.span*(.034+Nt),Et[2]*u.length,Ct))}Y.needsUpdate=!0}}),z=o(i,0,0,u.length*1.39,u.span*1.64,.18);return z.visible=!1,{root:f,shade:z,feet:A,show(U,O,q){f.visible=!0,R.value=st(.31,.7,U.seed);let Y=U.post!==void 0,J=Y?ux(U,O):lx(U,O),nt=Y?U.post:(U.when+(q-O))*r,B=nt+J.d,X=s(nt)+J.x+(Y?2.075:0);A.visible=Y&&J.feet>.001,A.visible&&(A.position.set(X,J.ground+(1-J.feet)*u.perch,-B),A.scale.setScalar(J.feet));for(let at=0;at<S.length;at++){let{x:ct,y:pt,weight:Tt}=S[at],ut=(J.neck??0)*Tt,Rt=u.length*.086;v.setXY(at,(ct+Rt)*Ne(ut)+pt*fe(ut)-Rt,pt*Ne(ut)-(ct+Rt)*fe(ut))}v.needsUpdate=!0,f.position.set(X,J.height,-B),f.scale.x=-J.dir,f.rotation.set(0,J.dir*J.yaw,J.dir*J.pitch,"YXZ"),p.rotation.x=J.bank,F.forEach(at=>at(J));let $=B-.275*J.height,tt=X-.68*J.height;z.visible=!(J.folded>.1)&&Math.abs(tt-s($))<1.9,z.position.set(tt,.005,-$),z.material.opacity=(.14+.034*Ne(J.angle))*(1-st(1.2,1.9,Math.abs(tt-s($))))}}}let c=Object.fromEntries(Object.keys(dr).map(h=>[h,a(h)])),l;return(h,u)=>{l&&(l.root.visible=l.shade.visible=l.feet.visible=!1);for(let{flight:f,flightTime:p=h}of u){if(!f)continue;let g=p-f.when;if(f.post!==void 0){if(g<-4.45||g>f.depart+3.74||f.post<h*r-.85)continue}else if(Math.abs(g)>3.55)continue;l=c[f.kind],l.show(f,p,h);break}}}var fe,Ne,ur,xi,cx,dr,hx,Au=pe(()=>{We();on();({sin:fe,cos:Ne,PI:ur,max:xi,min:cx}=Math),dr={gull:{perch:.209,tilt:.104,index:0,length:.67,span:.787,chord:1.08,shoulder:[259,131],base:[56,381],tip:[577,14],hz:2.56,depth:7.58,height:2.81,speed:4.22,bank:.37,flex:.32,amplitude:.84},macaw:{perch:.182,tilt:.352,index:2,length:.934,span:.626,chord:1.08,shoulder:[221,136],base:[63,407],tip:[546,33],hz:3.75,depth:5.19,height:2.38,speed:4.47,bank:.27,flex:.56,amplitude:1.02},bluebird:{perch:.116,tilt:.247,index:4,length:.316,span:.209,chord:1.08,shoulder:[229,138],base:[62,354],tip:[503,19],hz:6.81,depth:3.97,height:1.94,speed:3.38,bank:.32,flex:.51,amplitude:1.11}};hx=1.1235});function ol(i,t="double"){let e=fx[t],n=0;for(let[a,c,l,h,u]of e)n+=u*(st(a-c,a,i)-st(a+l,a+l+h,i));let s=se(qi*n),r=st(e.at(-1)[0]+.09,e.at(-1)[0]+1.57,i),o=st(-2.84,-1.71,i)-st(.87,1.92,i);return{reach:n,depart:r,lean:.032*st(0,.52,n),upper:Iu+2.18*n-.57*s,lower:Lu+2.27*n+.45*s,pitch:qi/2-1.49*st(.08,.89,n),turn:.34+.11*s-.21*n,roll:-.43*n-1.16*s,tilt:-.123+.173*o+.104*r-.084*n+.036*se(2.38*i),yaw:-.055+.092*se(2.47*i-.32)+.12*r,nod:.068*Ln(i*2.91)-.056*n,lift:6*n+1.68*se(i*3.51),tail:.163*se(i*2.81+.33*se(i*1.34))-.213*n}}function Uu(i,t=49.56,e=!1,n="double"){let{reach:s,depart:r}=ol(i,n);return{x:(e?-1:1)*(-.305+.057*se(i*4.26+.31)+r*1.34),y:.659-.089*s+.042*se(3.33*i+.84)+.014*se(11*i)+.713*r,s:t-.065+.067*Ln(i*4.26)}}function px(i){let{upper:t,lower:e,lift:n,reach:s,lean:r}=i,o=Cu-(Ro-Pu)*se(r),a=Pu-(Cu-910)*se(r)-.77*n*st(0,.19,s),c=o+96*Ln(t),l=a-96*se(t);return{shoulderX:o,shoulderY:a,elbowX:c,elbowY:l,x:c+111*Ln(e),y:l-111*se(e)}}function mx(i,t,e,n,s,r,o){let a=o.replace("void main(){","varying float shade;void main(){").replace("haze(c,","haze(c*shade,"),c=ae.replace("void main(){","varying float shade;void main(){").replace("wp=v.xyz;",`wp=v.xyz;
       vec3 n=normalize(mat3(modelMatrix)*normal);
       shade=.935+.06*n.z+.028*n.y+.023*n.x;`),l=n(c,a,{map:{value:t.map},hue:{value:new k(1,.994,.988)}},{transparent:!0});l.forceSinglePass=!0;let h=24,u=32,f=new Jt(1,1,h,u),{position:p,uv:g,normal:y}=f.attributes,m=Array.from({length:h+1},(x,P)=>[Ln(2*qi*P/h),se(2*qi*P/h)]);for(let x=0;x<=u;x++){let P=x/u;m.forEach(([w],C)=>{let I=971+92*P+4*se(qi*P)-21*w,N=355-113*P-14*w;g.setXY(x*(h+1)+C,(I-656)/490,1-(N-80)/519)})}let d=new xe(f,l);d.frustumCulled=!1,d.renderOrder=2.6,i.add(d),r.push(d);let b;function M(x){if(x===b)return;b=x;let P=Ln(x),w=se(x);for(let C=0;C<=u;C++){let I=C/u,N=207*I-96,F=Le((N+48)/96),z=N>48?N:48*F*F,U=96+N-z+P*z,O=w*z,q=Math.atan2(F*w,1-F+F*P),Y=(38-10*I+1.5*se(qi*I))*Math.sqrt(Le(I*5))*(1-.65*st(.86,1,I));m.forEach(([J,nt],B)=>{let X=C*(h+1)+B,$=-se(q)*J,tt=Ln(q)*J;p.setXYZ(X,(U+Y*$)*e,(O+Y*tt)*e,Y*nt*e),y.setXYZ(X,$,tt,nt)})}p.needsUpdate=y.needsUpdate=!0}let v=c.replace("void main(){",`varying vec3 local;varying float soleFacing;void main(){
     local=normal;
     soleFacing=dot(normalize(modelMatrix[2].xyz),normalize(cameraPosition-modelMatrix[3].xyz));`),T=a.replace("void main(){","varying vec3 local;varying float soleFacing;void main(){").replace("vec4 tex=texture2D(map,st);",`
     vec3 p=normalize(local);
     vec2 pads=vec2(1087.+29.*p.x+15.*p.y,204.+15.*p.x-30.*p.y);
     vec2 coat=vec2(934.-33.*p.x,544.+16.*p.y+21.*p.z);
     vec2 origin=vec2(656.,599.),size=vec2(490.,-519.);
     vec4 tex=mix(texture2D(map,(coat-origin)/size),texture2D(map,(pads-origin)/size),
                  smoothstep(.28,.57,p.z)*smoothstep(.0,.54,soleFacing));
     tex.rgb*=1.+.024*smoothstep(.1,.55,p.z);`),S=n(v,T,l.uniforms,{transparent:!0,side:cn}),A=new xe(new Qe(1,52,32),S),R=A.geometry.attributes.position;for(let x=0;x<R.count;x++){let P=R.getX(x),w=R.getY(x),C=.5+.5*Ln(qi*4.3*P);R.setY(x,w-.067*st(.53,.83,w)*C**3)}A.scale.set(36*e,36*e,Du*e),A.renderOrder=2.62,i.add(A),r.push(A);let _=s(i,0,0,e*109,e*80,.62);return x=>{let{shoulderX:P,shoulderY:w,x:C,y:I}=px(x);M(x.lower-x.upper),d.position.set((P-910)*e,(Ro-w)*e,Ru*e),d.rotation.z=x.upper,A.position.set((C-910)*e,(Ro-I)*e,Ru*e),A.rotation.set(x.pitch,x.turn,x.roll,"YZX"),_&&(_.position.x=A.position.x,_.position.z=A.position.z,_.material.opacity=.62*st(rl-74,rl,I))}}function _x(i,t){let e=ol(i,t?"invite":"reply"),n=i+(t?.27:-.31),s=st(-3.16,-2.29,n)-st(.49,1.48,n);return e.tilt=-.397+.339*s+.096*e.reach+.047*se(n*3.58),e.nod+=.063*Ln(n*4.81),e.yaw+=.103*se(n*3.08),e.tail=.2*se(n*3.16)-.169*e.reach,e}function Nu(i,{s0:t,x0:e,options:n}){let s=st(-.51,1.04,i),r=n.leftFirst?-1:1,o=1-2*st(-2.11,-1.23,i)+st(-1.14,-.18,i);return{x:e+r*(.102*o+.018*se(5.65*i))-Math.sign(e)*.83*s,y:.569-.045*Ln(6.5*i+.9)+.012*se(i*12.28)+.78*s,s:t-.08+.055*se(4.82*i)-.24*s}}function Fu(i,t,e,n,s){let r=.4865125240847784,o=[!0,!1].map(a=>{let c=a===s.leftFirst,l=t*(c?1:.957);return al(i,l,e,n+(a?-1:1)*l*r,{when:s.when,flip:!a,silver:a===s.silverLeft,first:c})});return{s0:e,update(a,c){for(let l of o)l.update(a,c)},remove(){for(let a of o)a.remove()}}}function al({scene:i,material:t,sheets:e,path:n,shadow:s,speed:r},o,a,c,l){let h=new oe,u=e.extras1,f=o/519,p=l.silver?vx:Ee,g=l.when??(a-4.5)/r,y=l.flip?-1:1;h.position.set(n(a)+c,.002,-a),h.scale.x=y,i.add(h),s(h,-.255*o,.087*o,1.48*o,.66*o,.455,.246*y),s(h,.011*o,0,o*.948,o*.36,.73);let m=[];function d(S,A,R,_,x){let P=new Jt(1,1,56,62),{uv:w,position:C}=P.attributes;for(let z=0;z<w.count;z++){let U=656+490*w.getX(z),O=80+519*(1-w.getY(z)),q=(J,nt,B,X)=>Math.sqrt(Le(1-((U-J)/B)**2-((O-nt)/X)**2)),Y=S==="head"?14*q(895,230,135,127):S==="torso"?25*q(898,440,148,139):0;C.setXYZ(z,(U-A)*f,(R-O)*f,Y*f)}let I=p.replace("if(tex.a<.06)discard;",gx+"tex*=("+xx[S]+"); if(tex.a<.045)discard;"),N=t(ae,I,{map:{value:u.map},hue:{value:new k(1,1,1)}},{transparent:!0});N.forceSinglePass=!0;let F=new xe(P,N);return F.position.set((A-910)*f,(579-R)*f,_*f),F.renderOrder=x,h.add(F),m.push(F),F}let b=d("tail",756,484,-19,2.1),M=d("torso",910,579,0,2.3),v=mx(h,u,f,t,s,m,p),T=d("head",908,302,48,3);return{s0:a,update(S,A){if(h.visible=a-A>-.87&&a-A<zn,!h.visible)return;let R=l.first===void 0?ol(S-g,l.play):_x(S-g,l.first);M.scale.y=1+R.lift/312,M.rotation.z=R.lean,T.position.x=(-2-277*se(R.lean))*f,T.position.y=(277+R.lift)*f,T.rotation.set(R.nod,R.yaw,R.tilt,"ZXY"),v(R),b.rotation.z=R.tail},remove(){h.removeFromParent();let S=new Set;h.traverse(A=>{A.material&&S.add(A.material)}),S.forEach(A=>A.dispose()),m.forEach(A=>A.geometry.dispose())}}}var se,Ln,qi,Iu,Lu,Cu,Ru,Du,Ro,rl,Pu,fx,gx,xx,vx,Ou=pe(()=>{Ei();We();on();In();({sin:se,cos:Ln,PI:qi}=Math),Iu=-1.64,Lu=-1.17,Cu=975,Ru=-17,Du=26,Ro=579,rl=Ro-Du,Pu=rl+96*se(Iu)+111*se(Lu),fx={double:[[-1.23,.46,.065,.5,.95],[.31,.51,.07,.59,1]],patient:[[-1.46,.43,.09,.48,.28],[-.12,.61,.125,.65,1]],quick:[[-.89,.39,.05,.47,1],[-.22,.54,.045,.58,.91]],invite:[[-2.06,.44,.06,.54,.94],[.02,.52,.16,.5,.77]],reply:[[-1.16,.45,.075,.46,.99],[.06,.47,.13,.63,.8]]};gx=`
 vec2 p=vec2(656.+490.*st.x,80.+519.*(1.-st.y));
 float split=1012.-.48*clamp(p.y-234.,0.,67.);
 float raised=smoothstep(split-2.,split+2.,p.x)*(1.-smoothstep(371.,411.,p.y));
 float chestEdge=970.+49.*smoothstep(288.,391.,p.y);
 float chest=1.-smoothstep(chestEdge-9.,chestEdge+3.,p.x)*(1.-smoothstep(383.,420.,p.y));
 // In this three-quarter view the far rear toes sit directly beneath the
 // moving paw in the painting. Tuck them behind the planted leg at all times.
 float flank=1018.-61.*smoothstep(389.,497.,p.y)+18.*smoothstep(507.,553.,p.y);
 chest*=1.-smoothstep(flank-9.,flank+2.,p.x);
 float skull=(1.-smoothstep(308.,350.,p.y))*(1.-raised)*smoothstep(770.,802.,p.x);
 float tip=(1.-smoothstep(754.,797.,p.x))*smoothstep(304.,336.,p.y)*(1.-smoothstep(459.,523.,p.y));
`,xx={torso:"chest*smoothstep(291.,326.,p.y)*(1.-tip*(1.-smoothstep(439.,498.,p.y)))",head:"skull",tail:"tip"},vx=Ee.replace("vec3 c=tex.rgb/max(.06,tex.a)*hue;",`
 vec3 c=tex.rgb/max(.06,tex.a)*hue;
 float warm=smoothstep(.016,.12,c.r-c.b)*smoothstep(-.018,.048,c.g-c.b);
 float grey=dot(c,vec3(.3,.55,.15));
 vec3 silver=mix(vec3(.13,.14,.19),vec3(1.,.982,1.),smoothstep(.36,.96,grey));
 c=mix(c,silver,warm);`)});function Mx(i,t,e){let n=i.feet[2],s=i.feet[3],r=i.sit,o=(n.jointX+s.jointX)*.5+.061*t,a=(n.jointY+s.jointY)*.5+.019*t,c=(n.jointZ+s.jointZ)*.5,l=[],h=t*yx/_i;for(let u=0;u<=_i;u++){let f=u/_i,p=st(0,.65,f),g=st(.49,1,f),y=ue(.92-.9*p-1.66*g,1.89-.34*p-1.67*g,r)+(.124-.071*r)*Dn(2.76*e-1.29*f)+.111*g*Dn(3.59*e-2*f),m=-.06+.138*Dn(2.17*e-.95*f);l.push({x:o,y:a,z:c,angle:y,depth:m}),o+=h*Dn(y)*Ls(m),a+=h*Ls(y)*Ls(m),c+=h*Dn(m)}return l}function ku({body:i,form:t,projection:e,H:n,material:s,mesh:r,sheet:o}){let a=new Jt(1,1,vi,_i),{uv:c,position:l,normal:h}=a.attributes,u=s(ae.replace("void main(){","varying float light,edge;void main(){").replace("wp=v.xyz;",`wp=v.xyz;
        vec3 n=normalize(mat3(modelMatrix)*normal);
        light=.991+.081*n.z+.116*n.y+.051*n.x;
        float view=max(0.,dot(n,normalize(cameraPosition-wp)));
        edge=pow(1.-view,1.34)*(.58+.24*n.x+.18*n.y);`),Ee.replace("void main(){","varying float light,edge;void main(){").replace("haze(c,","haze(c*light+edge*vec3(.61,.45,.36),").replace("tex.a);","tex.a*(1.-smoothstep(.46,.96,edge)*.68));"),{map:{value:o.map},hue:{value:new k(1,1,1)}},{transparent:!0,side:cn}),f=r(a,u,i);f.renderOrder=2.2,f.frustumCulled=!1;let p=r(a,e.clone(),i);p.material.uniforms=e.uniforms,p.renderOrder=2,p.frustumCulled=!1,t.material.fragmentShader=zu+t.material.fragmentShader.replace("texture2D(map,st);","texture2D(map,st)*bodyMask(st);"),e.fragmentShader=zu+e.fragmentShader.replace("if(a<.025)discard;","a*=bodyMask(coord);if(a<.025)discard;");let g=[],y=Array.from({length:vi+1},(m,d)=>[Ls(d*2*Po/vi),Dn(d*2*Po/vi)]);for(let m=0;m<=_i;m++){let d=m/_i,b=Math.max(0,(d-.836)/.164),M=(.072+.026*Dn(Po*d)-.006*d)*Bu(Math.max(0,1-b*b));g.push(n*M);let v=st(.66,1,d),T=489+26*Dn(Po*d)-31*v;for(let S=0;S<=vi;S++){let A=y[S][0],R=T+A*(47-26*v),_=853-207*d+22*v-20*v*A;c.setXY(m*(vi+1)+S,(R-113)/493,(1254-_)/632)}}return(m,d)=>{let b=Mx(m,n,d);for(let M=0;M<=_i;M++){let{x:v,y:T,z:S,angle:A,depth:R}=b[M],_=g[M],x=Dn(A),P=Ls(A),w=Dn(R),C=Ls(R),I=Math.max(0,(M/_i-.836)/.164),N=Bu(Math.max(0,1-I*I));for(let F=0;F<=vi;F++){let[z,U]=y[F],O=M*(vi+1)+F,q=P*z-x*w*U,Y=-x*z-P*w*U,J=C*U;l.setXYZ(O,v+_*q,T+_*Y,S+_*J),h.setXYZ(O,N*q+I*x*C,N*Y+I*P*C,N*J+I*w)}}l.needsUpdate=h.needsUpdate=!0}}var Dn,Ls,Po,Bu,_i,vi,yx,zu,Vu=pe(()=>{We();on();In();({sin:Dn,cos:Ls,PI:Po,sqrt:Bu}=Math),_i=38,vi=28,yx=.582,zu=`
float bodyMask(vec2 uv){
  vec2 p=vec2(113.+493.*uv.x,1254.-632.*uv.y);
  float edge=394.+49.*smoothstep(681.,700.,p.y)
             -10.*smoothstep(751.,806.,p.y)
             +87.*smoothstep(795.,916.,p.y);
  return 1.-smoothstep(edge-3.,edge+3.,p.x)*(1.-smoothstep(893.,923.,p.y));
}
`});function Xu({scene:i,mesh:t,material:e,sheets:n,path:s,shadow:r,speed:o},a,c,l,h){let u=new oe,f=new oe,p=new oe,g=h.flip?-1:1,y=h.when??(c-4.5)/o;u.scale.set(a*g,a,a),u.add(f),f.add(p),i.add(u);function m(O,q,Y="",J=!1){let nt=J?ae.replace("void main()","varying vec3 local;void main()").replace("vec4 v=","local=normal;vec4 v="):ae,B=Ee.replace("if(tex.a<.06)discard;",Y+`
 if(tex.a<.075)discard;`);J&&(B=`varying vec3 local;
`+B.replace("gl_FragColor=vec4(haze(c,",`
      c*=.962+.056*local.y+.037*local.x+.035*local.z;
      gl_FragColor=vec4(haze(c,`));let X=e(nt,B,{map:{value:n["bunny"+O].map},hue:{value:new k(...q)}},{transparent:!0});return X.forceSinglePass=!0,X}let d=[.87,.829,.875],b=[1.014,1.016,1.023],M=[1,1,1];function v(O,q,Y,J,nt){let B=n["bunny"+q].c;O.attributes.uv.setXY(Y,(J-Wu[q][0])/B.width,1-(nt-Wu[q][1])/B.height)}function T(O,q,Y,J,nt,B,X){let $=new Qe(1,28,18),tt=$.attributes.position;for(let ct=0;ct<tt.count;ct++)v($,O,ct,q+J*tt.getX(ct),Y-nt*tt.getY(ct));let at=t($,m(O,B,"",!0),f);return at.renderOrder=X,at}function S(O,q,Y,J,nt,B,X,$=0){O.position.set(q,Y,J),O.scale.set(nt,B,X),O.rotation.z=$}function A(O,q,Y,J,nt,B,X){let $=Io(J-q,nt-Y);S(O,(q+J)/2,(Y+nt)/2,B,X,$*.5+X*.69,X*.96,Math.atan2(q-J,nt-Y))}let R=T(0,239,394,70,71,b,3.4),_=T(1,931,358,139,73,M,3.2),x=T(0,371,430,87,89,M,3.3),P=T(0,476,507,39,41,b,3.1);function w(O){let q=O?240:87,Y=O?456:363,J=O?44:139,nt=O?252:364,B=new Jt(1,1,46,49),{uv:X,position:$}=B.attributes,tt=[];for(let Tt=0;Tt<$.count;Tt++){let ut=ue(q,Y,X.getX(Tt)),Rt=ue(nt,J,X.getY(Tt));v(B,0,Tt,ut,Rt);let V=(ut-243)/534,Xt=(260-Rt)/534,Et=Math.sqrt(Hu(0,1-(V/.196)**2-(Xt/.177)**2))*.094;if(O)$.setXYZ(Tt,(ut-292)/534,(206-Rt)/534,.039*Gu(Xt*12));else{let Nt=st(33,13,Io(ut-239,Rt-244)),Mt=st(49,3,Io(ut-161,Rt-260));tt.push({srcX:V,srcY:Xt,depth:Et,lid:Nt,whisker:Mt,y:Rt}),$.setXYZ(Tt,V,Xt,Et)}}let ct=`
     vec2 p=vec2(84.+st.x*458.,43.+(1.-st.y)*534.);
     float root=197.+.39*(p.x-277.);
     float ear=(1.-smoothstep(root-6.,root+9.,p.y))*smoothstep(249.,269.,p.x);
   `+(O?"tex*=ear;":`
      tex*=1.-ear;
      float border=length((p-vec2(242.,258.))/vec2(103.,92.));
      tex*=1.-smoothstep(.86,1.09,border)*smoothstep(282.,324.,p.y);
      tex*=1.-smoothstep(336.,355.,p.x);
   `),pt=t(B,m(0,M,ct),p);return pt.renderOrder=O?3.9:4,pt.frustumCulled=!1,O&&pt.position.set(49/534,54/534,.007),{shape:pt,points:tt,position:$}}let C=w(!1),I=w(!0).shape,N=[];for(let O of[-1,1]){let q=O>0,Y=q?M:d;N.push({side:O,shoulder:T(0,242,403,47,64,Y,q?3.51:2.6),wrist:T(0,248,496,25,32,Y,q?3.53:2.6),front:T(0,248,538,33,21,Y,q?3.55:2.6),thigh:T(0,387,475,69,61,Y,q?3.68:2.6),hock:T(1,1141,418,36,29,Y,q?3.61:2.6),rear:T(0,348,537,62,20,Y,q?3.7:2.6),frontPad:r(u,0,0,.231,.207,.71),rearPad:r(u,0,0,.337,.206,.7)})}let F=r(u,0,0,.904,.414,.68),z=r(u,0,0,1.442,.543,.426,.212*g);function U(O,q,Y=O){if(u.visible=c-q>-.52&&c-q<zn,!u.visible)return;let J=O-y,nt=Cl(J,a,h.shorter);u.position.set(s(c)+l-g*nt.distance,4e-4,-c);let B=nt.up/a,X=.008*yi(3.72*Y+c),$=nt.reach,tt=.125+.047*$,at=.188+B+.048*$-.036*nt.crouch-.12*nt.pitch,ct=-.136-.088*$,pt=.305+B-.047*$-.083*nt.crouch+.149*nt.pitch+X,Tt=Math.atan2(at-pt,tt-ct);S(_,(tt+ct)/2,(at+pt)/2,-.012,Io(tt-ct,at-pt)*.5+.095,.179-.03*$,.142,Tt),S(R,ct,pt,.001,.158,.189-.022*$,.145,Tt*.55),S(x,tt,at,.003,.168,.177-.018*$,.135),S(P,tt+.169,at-.048+.115*$+.009*yi(Y*4.34),-.039,.074,.087,.068,-.3);let ut=.223-.097*$-.047*nt.crouch;p.position.set(ct-.013-.071*$-.044*nt.crouch,pt+ut+.028,.041),p.rotation.z=.06*yi(1.87*J)+.029*yi(3.42*Y)+.156*nt.crouch+.029*$-nt.pitch*.63;let Rt=.09*yi(15*J)*Hu(0,Gu(3.04*J+.1))**9;I.rotation.z=-.968*nt.ears-.097*nt.crouch+Rt+.019*yi(Y*4.21);let V=1-st(.01,.09,bx(J-.31)),Xt=(yi(23.4*Y)+.37*yi(31.1*Y))*(1-$);for(let Et=0;Et<C.points.length;Et++){let{srcX:Nt,srcY:Mt,depth:kt,lid:Ct,whisker:D,y:E}=C.points[Et];C.position.setXYZ(Et,Nt-.0027*Xt*D,Mt+(E-244)*Ct*V*.84/534+.0033*Xt*D,kt)}C.position.needsUpdate=!0;for(let{side:Et,shoulder:Nt,wrist:Mt,front:kt,thigh:Ct,hock:D,rear:E,frontPad:Z,rearPad:rt}of N){let it=Et*.078,Q=-.165+.031*Et-nt.fore/a,ft=nt.foreLift/a,xt=.077+.015*Et-nt.hind/a,gt=nt.hindLift/a,Bt=(Q+ct)*.5+.042-.02*$,lt=(pt+ft)*.5+.008,vt=xt+.054+.008*$,Pt=gt+.058,Ut=tt-.036-.05*$,bt=at-.018;A(Nt,ct,pt,Bt,lt,it,.069),A(Mt,Bt,lt,Q+.022,ft+.051,it,.055),S(kt,Q,ft+.04,it,.07,.04,.047,.202*$-.062*nt.pitch),S(Ct,tt-.012,at-.026,it*.985,.143,.143-.038*$,.082,-.222-.34*$),A(D,Ut,bt,vt,Pt,it,.06),S(E,xt,gt+.044,it+.012,.121,.044,.05,-.305*$);for(let[Vt,It,zt]of[[Z,Q,ft],[rt,xt,gt]])Vt.position.set(It,.005,it),Vt.material.opacity=.66*(1-st(0,.099,zt))}F.position.x=.032*$,F.material.opacity=.59-.43*nt.load,z.position.set(-.279*g,.006,.106),z.material.opacity=.402-.116*nt.load}return{s0:c,update:U,remove(){u.removeFromParent(),u.traverse(O=>{O.isMesh&&(O.renderOrder!==1&&O.geometry.dispose(),O.material.dispose())})}}}var yi,Gu,bx,Io,Hu,Wu,qu=pe(()=>{Ei();We();In();on();({sin:yi,cos:Gu,abs:bx,hypot:Io,max:Hu}=Math),Wu=[[84,43],[590,93]]});function $u(i,t){let e=1;for(;t>i[e][0]&&e<i.length-1;)e++;let n=i[e-1],s=i[e],r=Le((t-n[0])/(s[0]-n[0]));return[ue(n[1],s[1],r),ue(n[2],s[2],r),ue(n[3],s[3],r)]}function Ku(i,t,e){let[n,s,r]=Ju[i].belly;t.uniforms.coatHeight={value:e},t.vertexShader=`uniform float coatHeight;
`+t.vertexShader.replace("gl_Position=projectionMatrix*viewMatrix*v;","vec4 eye=viewMatrix*v; eye.xyz*=1.-min(.55,coatHeight*.222/max(.1,-eye.z)); gl_Position=projectionMatrix*eye;"),t.fragmentShader=t.fragmentShader.replace("if(tex.a<.06)discard;",`
     float d=(st.x-${n})/${r};
     float trim=smoothstep(-.058,.024,st.y-${s}-.112*d*d);
     tex*=trim;
     if(tex.a<.045)discard;
 `),t.customProgramCacheKey=()=>i}function Rx(i,t){let{x:e,y:n,z:s,jointX:r,jointY:o,jointZ:a,hind:c,arc:l,lateral:h}=i,u=s-t*(c?.056+.014*l:.024+.042*l),f=n+t*(c?.126:.096),p=e+.002*h*t,g=r-p,y=o-f,m=a-u,d=Math.hypot(g,y),b=Math.hypot(d,m),M=t*(c?.195:.184),v=t*(c?.186:.217),T=(v*v-M*M+b*b)/(2*b),S=(c?1:-1)*wx(Tx(0,v*v-T*T));return{wristX:p,wristZ:u,wristY:f,kneeX:p+g*(T-S*m/d)/b,kneeZ:u+(T*m+S*d)/b,kneeY:f+y*(T-S*m/d)/b}}function Ix(i,t,e,n,s,r,o){let a=new Qe(1,32,24),[c,l]=Px[i],{uv:h,position:u}=a.attributes,f=[];for(let g=0;g<u.count;g++){let y=u.getX(g),m=u.getY(g),d=u.getZ(g);h.setXY(g,(c+y*53-n[0])/e.c.width,1-(l-m*64-n[1])/e.c.height),f.push(.9+.085*m+.05*d+.046*y-.065*st(.68,1,-m))}a.setAttribute("illumination",new $t(f,1));let p=r(a,o,s);return p.renderOrder=2.5,g=>{let y=g.sit;p.visible=y>0,p.position.set(g.jointX-.012*t*g.lateral,g.jointY+.051*t,g.jointZ+.061*t),p.scale.set(t*.141*y,t*.182*y,t*.169*y),p.rotation.z=.21*g.lateral}}function ju({key:i,body:t,H:e,sheet:n,origin:s,material:r,mesh:o,shadow:a}){let{rows:c,width:l}=Ju[i],h=24,u=38,f=Array.from({length:4},(p,g)=>{let y=g>=2,m=new Jt(1,1,h,u),{uv:d,position:b}=m.attributes,M=[],v=[];for(let _=0;_<=u;_++){let x=_/u,[P,w,C]=$u(c,x),[I]=$u(Cx,x),N=l*e*I*(y?.86+.22*st(.38,.73,x):1),F=[];for(let z=0;z<=h;z++){let U=2*Sx*z/h,O=Yu(U),q=Zu(U),Y=P+C*O*(g%2?-.97:.97);d.setXY(_*(h+1)+z,(Y-s[0])/n.c.width,1-(w-s[1])/n.c.height),v.push((y?.896:.997)+.048*O+.024*q-.089*(1-st(0,.074,x))-.053*st(.33,.77,x)),F.push([O*N,q*N*(.843+.326*(1-st(.1,.28,x)))])}M.push(F)}m.setAttribute("illumination",new $t(v,1));let T=o(m,r(Ex,Ax,{fur:{value:n.map}},{transparent:!0}),t);T.material.forceSinglePass=!0,T.frustumCulled=!1,T.renderOrder=y?2.4:2.8;let S=y&&Ix(i,e,n,s,t,o,T.material),A=a(t,0,0,e*l*3,e*l*3.63,.74),R=a(t,0,0,e*l*1.99,e*l*2.21,.87);return function(x){let{x:P,y:w,z:C,jointX:I,jointY:N,jointZ:F,hind:z,arc:U,lateral:O}=x;y&&S(x);let q=1-st(0,.068*e,w);for(let pt of[A,R])pt.position.x=P,pt.position.z=C;A.material.opacity=.19+.46*q,R.material.opacity=.79*q;let{wristX:Y,wristZ:J,wristY:nt,kneeX:B,kneeY:X,kneeZ:$}=Rx(x,e),tt=z?.65:.632,at=z?.269:.213;function ct(pt,Tt,ut,Rt,V){if(pt<at)return ue(Tt,ut,pt/at);let Xt=ue(ut,Rt,(pt-at)/(tt-at)),Et=ue(Rt,V,(pt-tt)/(1-tt));return ue(Xt,Et,st(tt-.149,tt+.149,pt))}for(let pt=0;pt<=u;pt++){let Tt=pt/u,ut=ct(Tt,P,Y,B,I),Rt=ct(Tt,w,nt,X,N),V=Tt<at?ue(C,J,st(.059,at,Tt)):ct(Tt,C,J,$,F),Xt=.3*U*(1-st(.061,.256,Tt));for(let Et=0;Et<=h;Et++){let[Nt,Mt]=M[pt][Et],kt=z*x.sit*st(.21,.58,Tt),Ct=1-.51*kt;b.setXYZ(pt*(h+1)+Et,ut+Nt*Ct,Rt-Mt*Yu(Xt)+Math.abs(Mt)*.043*(1-st(0,.07,Tt))+.28*kt*Mt,V+Mt*Zu(Xt)*Ct)}}b.needsUpdate=!0}});return p=>f.forEach((g,y)=>g(p.feet[y]))}var Yu,Zu,Sx,wx,Tx,Ju,Ex,Ax,Cx,Px,Qu=pe(()=>{We();on();In();({sin:Yu,cos:Zu,PI:Sx,sqrt:wx,max:Tx}=Math),Ju={birman:{rows:[[0,292,611,22],[.055,292,604,40],[.139,291,582,45],[.222,286,554,44],[.39,277,514,39],[.6,263,464,45],[.82,251,431,47],[1,247,390,47]],width:.071,belly:[.476,.278,.429]},marmalade:{rows:[[0,841,611,21],[.055,842,603,41],[.139,842,580,45],[.222,834,553,46],[.39,824,516,40],[.6,810,476,42],[.82,800,434,41],[1,789,408,39]],width:.069,belly:[.467,.265,.419]},tuxedo:{rows:[[0,296,1236,22],[.055,295,1226,42],[.139,294,1206,44],[.222,287,1176,44],[.39,277,1137,42],[.6,263,1090,44],[.82,252,1049,44],[1,249,1007,46]],width:.068,belly:[.48,.27,.448]},daisy:{rows:[[0,858,1236,21],[.055,858,1225,42],[.139,856,1207,46],[.222,849,1177,45],[.39,837,1131,42],[.6,823,1090,41],[.82,810,1050,41],[1,804,1005,42]],width:.072,belly:[.468,.27,.427]},beagle:{rows:[[0,350,617,27],[.055,350,607,43],[.139,349,593,48],[.222,343,567,49],[.39,332,527,43],[.6,311,455,42],[.82,296,408,39],[1,294,377,36]],width:.071,belly:[.492,.279,.455]},ragdoll:{rows:[[0,840,623,23],[.055,839,617,42],[.139,840,599,45],[.222,838,576,45],[.39,829,540,39],[.6,816,507,43],[.82,798,469,46],[1,799,428,44]],width:.069,belly:[.466,.264,.417]},calico:{rows:[[0,847,1232,24],[.055,847,1222,42],[.139,844,1206,44],[.222,840,1182,46],[.39,831,1146,41],[.6,820,1104,42],[.82,814,1070,44],[1,812,1021,41]],width:.067,belly:[.451,.277,.422]},honey:{rows:[[0,386,987,35],[.055,386,976,66],[.139,386,944,80],[.222,381,905,76],[.39,359,844,70],[.6,339,770,73],[.82,316,682,76],[1,312,606,73]],width:.074,belly:[.535,.268,.433]},silver:{rows:[[0,1114,981,30],[.055,1113,974,53],[.139,1112,942,67],[.222,1108,907,61],[.39,1091,857,56],[.6,1077,793,61],[.82,1058,729,62],[1,1048,658,59]],width:.067,belly:[.51,.255,.418]},dog:{rows:[[0,351,652,23],[.055,351,645,43],[.139,351,621,51],[.222,347,596,50],[.39,333,556,44],[.6,314,505,47],[.82,302,454,49],[1,302,400,44]],width:.073,belly:[.52,.274,.43]},tabby:{rows:[[0,840,644,18],[.055,840,640,31],[.139,840,619,39],[.222,837,601,37],[.39,830,570,36],[.6,817,525,35],[.82,809,484,37],[1,811,438,33]],width:.061,belly:[.516,.266,.405]},apricot:{rows:[[0,898,1219,22],[.055,898,1211,40],[.139,894,1188,47],[.222,891,1168,49],[.39,880,1123,49],[.6,871,1073,45],[.82,863,1021,44],[1,857,971,47]],width:.075,belly:[.479,.276,.43]}};Ex=`
varying vec3 wp;
varying vec2 st;
attribute float illumination;
varying float light;
void main(){
 light=illumination;st=uv;
 vec4 v=modelMatrix*vec4(position,1.);
 wp=v.xyz;gl_Position=projectionMatrix*viewMatrix*v;
}`,Ax=tn+`
uniform sampler2D fur;varying float light;
void main(){
 vec4 c=texture2D(fur,st);
 if(c.a<.15)discard;
 vec3 rgb=c.rgb/c.a;
 rgb=rgb*light+vec3(.01,.002,.021)*(1.-light);
 gl_FragColor=vec4(haze(rgb,length(cameraPosition-wp)),1.);
}`,Cx=[[0,.46,0,0],[.026,.86,0,0],[.082,1.023,0,0],[.137,.987,0,0],[.198,.826,0,0],[.301,.812,0,0],[.47,.92,0,0],[.59,1.082,0,0],[.71,1.26,0,0],[.83,1.34,0,0],[.92,1.1,0,0],[.99,.39,0,0],[1,.011,0,0]];Px={birman:[431,329],marmalade:[986,336],tuxedo:[433,958],daisy:[983,951],honey:[205,502],silver:[1317,578],dog:[238,333],beagle:[200,334],apricot:[789,1004],ragdoll:[970,357],tabby:[960,406],calico:[968,945]}});function fr(i){return Lo(0,ll(1,i))}function Yt(i,t,e){return e=fr((e-i)/(t-i)),e*e*(3-2*e)}function ed({scene:i,mesh:t,material:e,sheets:n,texture:s,canvas:r,random:o,path:a,speed:c,coast:l}){let h=(_,x=[1,1,1])=>e(ae,Ee,{map:{value:_},hue:{value:new k(...x)}},{transparent:!0,depthWrite:!0}),u=r(128,128),f=u.getContext("2d"),p=f.createRadialGradient(64,64,0,64,64,64);p.addColorStop(0,"rgba(94,42,119,.81)"),p.addColorStop(.51,"rgba(125,63,142,.52)"),p.addColorStop(1,"rgba(126,68,154,0)"),f.fillStyle=p,f.fillRect(0,0,128,128);let g=new Ts(u);g.colorSpace=ke;let y=new Jt(1,1);function m(_,x,P,w,C,I,N=0){let F=new Pn({map:g,transparent:!0,depthWrite:!1,opacity:I});F.onBeforeCompile=U=>{U.fragmentShader=wo(U.fragmentShader)};let z=t(y,F,_,x,.004,P);return z.rotation.set(-cl/2,0,N),z.scale.set(w,C,1),z.renderOrder=1,z}function d(_,x,P,w,C={}){if(_==="playmates")return Fu({scene:i,material:e,sheets:n,path:a,shadow:m,speed:c},x,P,w,C);if(_==="ginger")return al({scene:i,material:e,sheets:n,path:a,shadow:m,speed:c},x,P,w,C);if(_==="cream")return Xu({scene:i,mesh:t,material:e,sheets:n,path:a,shadow:m,speed:c},x,P,w,C);let I=Nx[_],N=n[I.art],F=N.c.width,z=N.c.height,[U,O]=td[I.art],q=x/z,Y=!!fn[_],J=new Jt(1,1,88,100),nt=J.attributes.uv,B=J.attributes.position,X=new oe,$=t(J,h(N.map,C.tint||[1,1,1]),X);$.frustumCulled=!1,$.renderOrder=3;let tt=m(X,-.346*x,.118*x,1.99*x,.943*x,.56,.283),at=e(`
    varying vec2 coord;
    uniform float alt;
    void main(){
     coord=uv;
     vec4 wp=modelMatrix*vec4(position,1.);
     float y=wp.y+alt;
     wp.x-=.69*y;wp.z=wp.z*.24+modelMatrix[3].z*.76+.29*y;wp.y=.006+.001*y;
     gl_Position=projectionMatrix*viewMatrix*wp;
    }`,`
    varying vec2 coord;uniform sampler2D tex;uniform float alt;
    void main(){
      float a=textureLod(tex,coord,5.01+alt*7.).a;
      if(a<.025)discard;
      gl_FragColor=vec4(.534,.284,.555,a*(.225-alt*.636));
    }`,{tex:{value:N.map},alt:{value:0}},{transparent:!0,depthWrite:!0,depthFunc:er}),ct=t(J,at,X);ct.renderOrder=2,ct.frustumCulled=!1,at.forceSinglePass=!0;let pt=m(X,0,.013,1.08*x,.478*x,.79),Tt=Y&&Al(_,x,P,w,C.flip,a,C.rest),ut=Y&&ju({key:_,H:x,body:X,sheet:N,origin:td[I.art],material:e,mesh:t,shadow:m});Y&&Ku(_,$.material,x);let Rt=_==="tuxedo"&&ku({body:X,form:$,projection:at,H:x,material:e,mesh:t,sheet:N}),V=Y?Math.sign(fn[_].back[0]):0;i.add(X);let[Xt,Et,Nt,Mt]=I.head,[kt,Ct]=I.neck||[Xt,Et],D=[];for(let Z=0;Z<B.count;Z++){let rt=nt.getX(Z),it=nt.getY(Z),Q=U+F*rt,ft=O+(1-it)*z,xt=Yt(Ct+Mt*.46,Ct-Mt*.18,ft)*Yt(1.48,.96,Mi((Q-Xt)/Nt)),gt=(It,zt,G,dt)=>Dx(Lo(0,1-((Q-It)/G)**2-((ft-zt)/dt)**2)),Bt=.135*z*gt(I.center,O+.658*z,.42*F,.338*z)-.073*z;Bt=Ds(Bt,z*(.056+.126*gt(Xt,Et,Nt*1.14,Mt*1.18)),xt);let lt=0,vt=0,Pt=0,Ut=0,bt=0,Vt=0;if(I.tail){let[,,It,zt,G]=I.tail;{let dt=Yt(-G*.68,G*.62,(Q-zt)*It);_==="honey"&&(dt=1-Yt(302,344,Q+107*Yt(76,239,ft))),_==="silver"&&(dt=Yt(1224,1262,Q-95*Yt(138,254,ft))),_==="tabby"&&(dt=Yt(907+ll(1,ft/230)*52,957+ll(1,ft/230)*51,Q)),_==="dog"&&(dt=1-Yt(303-72*fr(ft/153),344-72*fr(ft/153),Q)),_==="beagle"&&(dt=1-Yt(293-77*fr(ft/146),334-77*fr(ft/146),Q)),_==="ragdoll"&&(dt=Yt(936,959,Q-35*Yt(49,96,ft))),_==="calico"&&(dt=Yt(957,989,Q-41*Yt(646,706,ft))),_==="birman"&&(dt=Yt(380,402,Q-52*Yt(41,91,ft-O))),(_==="marmalade"||_==="daisy")&&(dt=Yt(933,957,Q-55*Yt(46,97,ft-O))),lt=dt*Yt(I.tail[1]+62,I.tail[1]-59,ft)}xt*=1-lt,Bt=Ds(Bt,-.185*z,lt)}if(Y){let It=(Q-I.center)*V/z,zt=Yt(.052,.226,It)*(1-xt);Bt-=.18*z*zt*(1-.37*lt)}if(I.ears){let[,It,,zt]=I.ears,G=_==="snow"?zt+(ft-690)*.364:zt;vt=Yt(It+14,It-29,ft)*(2*Yt(G-19,G+19,Q)-1),vt*=1-lt,I.sleep&&(vt*=Yt(367,429,Q)),Bt-=Mi(vt)*z*.064}if(I.eyes)for(let[It,zt,G]of I.eyes){let dt=Yt(2.12,.81,Math.hypot((Q-It)/(G*1.16),(ft-zt)/G));dt>Pt&&(Pt=dt,Ut=zt)}if(I.jaw){let[It,zt,G]=I.jaw;bt=Yt(1.84,.78,Math.hypot((Q-It)/(G*1.39),(ft-zt)/G))*Yt(zt-G,zt+G*.61,ft)}I.nose&&(Vt=Yt(48,6,Math.hypot(Q-I.nose[0],ft-I.nose[1]))),D.push({x:Q,y:ft,z:Bt,headZone:xt,tail:lt,ear:vt,blink:Pt,ey:Ut,jaw:bt,sniff:Vt})}function E(Z,rt,it=Z){let Q=C.when??(P-4.5)/c,ft=Z-Q,xt=ft+4.24,gt=Y?Tt(xt):null,Bt=Y?-gt.z:P;if(X.visible=Bt-rt>-.9&&Bt-rt<zn,!X.visible)return;let lt=C.flip?-1:1,vt=w;Y&&(vt=gt.x-a(Bt),ut(gt)),Rt&&Rt(gt,it+.17*P),X.position.set(a(Bt)+vt,.001,-Bt),X.scale.x=lt,$.rotation.y=-lt*(Y?.052:.11)*vt,tt.material.opacity=.26,pt.material.opacity=.696,ct.rotation.y=$.rotation.y,tt.scale.x=1.84*x;let Pt=gt?.angle||0,Ut=gt?.sit??0,bt=gt?.motion??0,Vt=Zt(it*1.32+P)*Ut,It=Zt(it*3.26+P),zt=Y?z*gt.lift:(I.sleep?.023:.009)*z*It,G=Yt(-2.28,-1.48,ft)-Yt(-.53,.53,ft),dt=Yt(.27,.67,ft)-Yt(1.47,2.06,ft),et=Y?.023*bt*Zt(Pt+.43)+.033*Zt(1.924*it)+.092*Vt:I.sleep?.007*It:.079*G-.09*dt+.019*Zt(2.71*it),ot=Y?.052*Zt(it*1.73)+.121*Vt:I.sleep?0:.107*G-.139*dt,St=Y?.026*bt*Zt(Pt*2-.38)-.055-.096*Ut:I.sleep?0:.062*G-.097*dt-.022,wt=Mi((ft+98.68)%3.28-1.64),Gt=1-Yt(.023,.119,wt),he=I.tail?(Y?I.tail[2]>0?.154:.244:.117)*Zt((I.tail[2]>0?4.58:9.88)*it+P+.48*Zt(2.32*it)):0,we=(I.sleep?.064:.128)*Zt(13*it)*Lx(Lo(0,qe(it*2.63+P)),6)+.032*Zt(it*3+P),jt=qe(et),Fe=Zt(et),en=qe(ot),Os=Zt(ot),Bs=qe(St),Tn=Zt(St);for(let ei=0;ei<D.length;ei++){let{x:nn,y:Re,z:un,headZone:Oe,tail:sn,ear:wi,blink:gr,ey:No,jaw:xr,sniff:vr}=D[ei],L=(I.base-Re)/z,W=sn+(1-sn)*Yt(-.02*z,-.13*z,un),K=Y?Ds(zt,z*gt.hipLift,W)*(1-.57*Oe):zt*Yt(.018,.51,L),j=Y?.012*z*Ds(gt.roll,gt.pelvis,W)*(1-.47*Oe):0;if(Y&&!I.ears&&V<0){let H=Oe*Yt(.5,1,Mi(nn-Xt)/Nt)*Yt(Et-39,Et+69,Re);K+=bt*H*.022*z*Zt(2*Pt-1.52),j+=bt*H*.013*z*Zt(Pt-.83)}if(Ut){let H=V,ht=Ut*z,mt=Yt(-.046,.204,H*(nn-I.center)/z),_t=Lo(mt*(1-Oe),sn),At=.145+.132*Yt(.35,.79,L);K+=ht*(.294*W*(1-.57*Oe)-.018*.57*Oe+.011*It*(1-_t)-At*_t),j+=ht*H*(.043*Oe+.033*(1-_t)),un+=ht*(.068*_t-.053*(1-_t))}if(Re+=(No-Re)*gr*.921*Gt,xr&&(Re+=xr*z*.016*Zt(14.3*it)),vr&&(Re+=vr*1.86*Zt(it*24)),wi){let[H,ht]=I.ears,mt=we*(wi>0?1:-.64),_t=nn-H,At=Re-ht;nn+=Mi(wi)*(qe(mt)*_t-Zt(mt)*At-_t),Re+=Mi(wi)*(Zt(mt)*_t+qe(mt)*At-At)}if(Oe>.001){let H=nn-kt,ht=Ct-Re,mt=un-.052*z,_t=H*jt-ht*Fe,At=H*Fe+ht*jt,Ot=mt*Bs+At*Tn;nn+=Oe*(_t*en+Ot*Os-H),Re-=Oe*(At*Bs-mt*Tn-ht),un+=Oe*(Ot*en-_t*Os-mt)}if(sn){let[H,ht]=I.tail,mt=nn-H,_t=Re-ht,At=I.tail[2]>0?1.48:1.06,Ot=he*(1-.56*Ut)+I.tail[2]*Ut*At;nn+=sn*(mt*qe(Ot)-_t*Zt(Ot)-mt),Re+=sn*(mt*Zt(Ot)+_t*qe(Ot)-_t),un+=sn*z*.092*Zt(6*it+P)}B.setXYZ(ei,(nn-I.center+j)*q,(I.base-Re+K)*q,un*q)}B.needsUpdate=!0}return{s0:P,update:E,remove(){X.removeFromParent();let Z=new Set;X.traverse(rt=>{rt.geometry&&rt.geometry!==y&&Z.add(rt.geometry),rt.material?.dispose()}),Z.forEach(rt=>rt.dispose())}}}let b=[],M=-1/0,v=7.2+o(410)()*1.35,T=Math.ceil((zn+8)/v);function S(_){let x=new oe,P=[],w=h(n.bunny3.map,[[1,1,1],[.886,.977,1.13],[1.08,.927,.96],[1,.93,1.093]][_%4]);w.depthWrite=!1;for(let q of[-1,1]){let Y=new Jt(.5,1,10,5),J=Y.attributes.position,nt=Y.attributes.uv;for(let X=0;X<J.count;X++){let $=nt.getX(X);nt.setX(X,q<0?$*.5:.5+.5*$),J.setX(X,(J.getX(X)+q*.25)*1.36),J.setZ(X,.064*Zt($*cl))}let B=t(Y,w,x);B.renderOrder=4,P.push(B)}i.add(x);let C=m(i,0,0,.279,.139,.166),I=-1,N=0,F=0,z=1,U=1,O=1;return(q,Y)=>{let J=_+T*Math.ceil((Y-3.8-_*v)/(T*v));if(J!==I){I=J;let ut=o(J*579+431);N=ut()*Ux,F=J*v+.92+ut()*2.23,z=ut()<.5?1:-1,U=ut()*.69+.65,O=.69+ut()*.37}let nt=q-F/c+3.44,B=q*O+N,X=z*(1.36+.842*Zt(1.253*B)+.357*qe(2.36*B+.3)),$=1.59+.61*Zt(B*1.76+.74)+.153*Zt(B*3.251)+.037*qe(B*13.6),tt=F+.715*qe(B*.918)+.416*Zt(1.734*B);J%5===1&&(X=z*(1.51*Zt(.79*nt+.52)+.18*Zt(B*3.7)));for(let ut of b)ut.key!=="ginger"&&ut.key!=="playmates"||J===Math.ceil((ut.s0-3.3)/v)&&(ut.key==="playmates"?{x:X,y:$,s:tt}=Nu(ut.cue-ut.options.when,ut):{x:X,y:$,s:tt}=Uu(ut.cue-ut.options.when,ut.s0,ut.options.flip,ut.options.play));J===0&&(X=-1.2+.49*qe(B*1.76),$=1.9+.45*Zt(B*1.73),tt=3.76+.43*Zt(1.65*B));for(let{flight:ut,flightTime:Rt}of b){if(!ut)continue;let V=1-Yt(.95,2.98,Mi(Rt-ut.when));X=Ds(X,z*(2.38+.31*Zt(B)),V),$=Ds($,.97+.28*Zt(B*1.8),V)}let at=tt-Y,ct=1-Yt(.68,3.04,at);if(J%2===0?$+=1.64*ct:X+=1.62*z*ct,x.visible=at>-.5&&at<zn,C.visible=x.visible,!x.visible)return;let pt=Zt(31.9*B+1.7*Zt(B*2.37)),Tt=.694+.73*pt;P[0].rotation.y=Tt,P[1].rotation.y=-Tt,x.position.set(a(tt)+X,$,-tt),x.rotation.set(-.51+.424*Zt(2.345*B),.396*qe(1.753*B),.54*Zt(2.45*B)+.19*qe(1.1*B),"ZXY"),x.scale.setScalar(.183*U),C.position.x=x.position.x-.9*$,C.position.z=.39*$-tt,C.material.opacity=Mi(C.position.x)<1.59?.129*(1.13-.263*$):0}}let A=Eu({scene:i,mesh:t,creatureMat:h,sheets:n,path:a,speed:c,shadow:m}),R=Array.from({length:T},(_,x)=>S(x));return(_,x,P)=>{for(let C of l.events){let{key:I,H:N,s0:F,x0:z,options:U}=C;F<=M||F<=x-17||F>=x+zn+4||(b.push({...C,...d(I,N,F,z,U)}),M=F)}for(;b.length&&b[0].s0<x-17;)b.shift().remove();let w=P?.elapsed??_;for(let C of b){let I=!!fn[C.key];C.cue=P?.cue(C.options,C.options.when,I?4.24:C.key==="playmates"?3.22:2.4,I)??_,C.update(C.cue,x,w),C.flight&&(C.flightTime=P?.cue(C.flight,C.flight.when,C.flight.post?4.45:3.55)??_)}A(_,b);for(let C of R)C(w,x)}}var Zt,qe,cl,Lo,ll,Mi,Lx,Dx,Ux,Ds,Nx,td,nd=pe(()=>{Ei();Au();Ou();Vu();qu();on();Qu();We();In();({sin:Zt,cos:qe,PI:cl,max:Lo,min:ll,abs:Mi,pow:Lx,sqrt:Dx}=Math),Ux=cl*2;Ds=(i,t,e)=>i+(t-i)*e,Nx={birman:{art:"kittens0",base:616,neck:[304,305],center:354,head:[298,177,157,138],eyes:[[269,192,18],[349,202,18]],ears:[308,118,1,316],tail:[497,213,1,449,31]},marmalade:{art:"kittens1",base:617,neck:[853,305],center:897,head:[850,186,148,146],eyes:[[821,193,17],[900,206,17]],ears:[868,119,1,864],tail:[1040,222,1,1004,33]},tuxedo:{art:"kittens2",base:1243,neck:[303,922],center:354,head:[301,802,147,135],eyes:[[267,818,18],[352,831,18]],ears:[316,738,1,321]},daisy:{art:"kittens3",base:1243,neck:[858,922],center:897,head:[859,801,151,141],eyes:[[830,813,18],[910,827,18]],ears:[866,741,1,865],tail:[1054,847,1,1007,32]},beagle:{art:"coast0",base:624,neck:[396,302],center:351,head:[404,179,178,153],eyes:[[347,141,16],[457,135,16]],jaw:[416,251,38],tail:[194,182,-1,253,44]},ragdoll:{art:"coast1",base:630,neck:[847,319],center:891,head:[846,201,156,143],eyes:[[809,203,18],[889,215,18]],ears:[842,133,1,849],tail:[1032,241,1,995,37]},calico:{art:"coast2",base:1240,neck:[852,925],center:893,head:[859,812,139,149],eyes:[[815,806,18],[901,821,18]],ears:[878,729,1,871],tail:[1042,799,1,1011,32]},honey:{art:"companions0",base:994,neck:[473,460],center:406,head:[476,287,253,222],eyes:[[409,241,23],[559,235,23]],jaw:[497,390,54],tail:[174,322,-1,245,76]},silver:{art:"companions1",base:989,neck:[1113,526],center:1171,head:[1126,391,196,168],eyes:[[995,360,20],[1097,385,26]],ears:[1142,269,1,1146],tail:[1356,492,1,1326,60]},dog:{art:"friends0",base:657,neck:[414,303],center:367,head:[427,183,166,151],eyes:[[376,153,14],[472,149,13]],jaw:[430,251,38],tail:[216,218,-1,303,65]},tabby:{art:"friends1",base:649,neck:[850,366],center:884,head:[846,280,122,117],eyes:[[770,259,13],[836,273,17]],tail:[961,332,1,962,39]},sleep:{art:"bunny2",base:1075,center:336,head:[455,911,126,96],ears:[491,877,1,516],nose:[445,963],sleep:!0},corgi:{art:"extras0",base:583,neck:[362,317],center:328,head:[373,211,139,135],eyes:[[386,188,17],[452,158,10]],ears:[337,161,1,339],jaw:[457,257,35]},snow:{art:"extras2",base:1200,neck:[375,931],center:323,head:[388,850,108,97],eyes:[[393,837,15]],ears:[322,800,-1,288],nose:[472,841]},apricot:{art:"extras3",base:1224,neck:[956,919],center:912,head:[958,797,196,142],eyes:[[907,799,16],[1007,780,16]],jaw:[974,869,35],tail:[749,812,-1,786,62]}},td={companions0:[8,5],companions1:[805,94],kittens0:[113,0],kittens1:[663,0],kittens2:[113,622],kittens3:[663,622],coast0:[110,0],coast1:[651,4],coast2:[682,614],friends0:[100,0],friends1:[661,64],bunny0:[84,43],bunny2:[27,701],extras0:[91,4],extras1:[656,80],extras2:[82,621],extras3:[670,634]}});var jx={};function Bx(){let i;try{i=sessionStorage.getItem("malibu.first")}catch{}for(let t=0;;t++){let e=window.filming?window.walkSeed:crypto.getRandomValues(new Uint32Array(1))[0],n=wl(e),s=Rl(n,1.3),r=s.events[0].key;if(!(!window.filming&&r===i&&t<12)){if(!window.filming)try{sessionStorage.setItem("malibu.first",r)}catch{}return{random:n,coast:s}}}}function Uo(i,t=!1){let e=new Ts(i);return e.premultiplyAlpha=!0,e.anisotropy=4,t&&(e.wrapS=e.wrapT=nr),e}function zx(){let i=Fn(100),t=mr(512,512),e=t.getContext("2d"),n=e.createImageData(512,512);for(let s=8;s<=512;s*=2){let r=Float32Array.from({length:s*s},()=>i()-.5),o=(c,l)=>r[c%s+l%s*s],a=138*(8/s)**.46;for(let c=0;c<512;c++)for(let l=0;l<512;l++){let h=(l+c*512)*4,u=l*s/512,f=c*s/512,p=u|0,g=f|0,y=u-p,m=f-g;y*=y*(3-2*y),m*=m*(3-2*m);let d=((1-y)*o(p,g)+y*o(p+1,g))*(1-m)+((1-y)*o(p,g+1)+y*o(p+1,g+1))*m;n.data[h]=(s===8?128:n.data[h])+d*a,n.data[h+1]=i()*255,n.data[h+3]=255}}return e.putImageData(n,0,0),Uo(t,!0)}function kx(){let i=mr(576,4096),t=i.getContext("2d"),e=Fn(459);t.fillStyle="white",t.fillRect(0,0,i.width,i.height),t.scale(128,128),t.translate(2.25,0);for(let r=0;r<35;r++){let o=r%3===0?2.1:-2.13,a=e()*32;for(let c=-1;c<=1;c++){t.save(),t.translate(o,a+32*c),t.scale(o<0?1:-1,1),t.fillStyle="rgba(0,0,0,.49)";for(let l=0;l<41;l++)t.beginPath(),t.ellipse(e()*.67,e()*1.66,.073+e()*.134,.04+e()*.076,e()*Fs,0,2*Fs),t.fill();t.restore()}}for(let r=0;r<8;r++){let o=r*4+.6+e()*2.2,a=r%3===0?-1:1;t.save(),t.translate(-a*2.1,o),t.scale(a*(.61+.37*e()),1),t.rotate(e()-.52),t.fillStyle="rgba(0,0,0,.64)";for(let c=0;c<6;c++){t.save(),t.rotate((c-2.5)*.63);let l=1.55+e()*2.2;for(let h=0;h<19;h++){let u=h/19,f=l*u,p=.27*u*u,g=(.23+e()*.29)*(1.1-u*.73);for(let y of[-1,1])t.beginPath(),t.moveTo(f,p),t.quadraticCurveTo(f+.24,p+y*.14,f+.32+.24*u,p+y*g),t.quadraticCurveTo(f+.17,p+y*.28,f-.055,p+.02),t.fill()}t.restore()}t.restore()}let n=mr(576,4096),s=n.getContext("2d");s.fillStyle="white",s.fillRect(0,0,576,4096),s.filter="blur(4px)",s.globalAlpha=.77;for(let r of[-1,0,1])s.drawImage(i,0,r*4096);return Uo(n,!0)}function od(){let i=window.filming?1:Math.min(devicePixelRatio,2304/Math.max(innerWidth,innerHeight));On.setSize(Math.round(innerWidth*i),Math.round(innerHeight*i),!1),pl.setSize(On.domElement.width,On.domElement.height),Nn.aspect=innerWidth/innerHeight,Nn.fov=Math.max(46,Math.min(71,48*1.77778/Nn.aspect)),Nn.updateProjectionMatrix()}function Si(i,t,e,n=0,s=0,r=0){let o=new xe(i,t);return o.position.set(n,s,r),e.add(o),o}function Xx(){for(let s of Object.keys(fl)){let r=fl[s];(Wx[s]??[[0,0,r.width,r.height]]).forEach(([a,c,l,h],u)=>{let f=s+u,p=mr(l,h),g=p.getContext("2d");g.drawImage(r,a,c,l,h,0,0,l,h),f==="coast1"&&g.clearRect(298,588,227,45),f==="coast2"&&g.clearRect(0,0,266,25),f==="birds2"&&g.clearRect(633,208,105,33),f==="birds3"&&(g.clearRect(0,0,337,18),g.clearRect(0,211,83,123),g.clearRect(409,427,185,16)),f==="birds5"&&g.clearRect(0,0,309,32),f==="extras1"&&g.clearRect(407,0,83,78);let y=Uo(p);bi[f]={c:p,map:y,aspect:l/h};let m=s==="cove"?Qc.replace("h(.11,.77,tex.a)","h(.31,.74,tex.a)").replace("tex.a<.11","tex.a<.31"):Qc;cd[f]=Zi(hu,m,{map:{value:y}},{alphaToCoverage:!0})})}let i=new Jt(2,2),t={depthWrite:!1,depthTest:!1},e=Si(i,Do(jc,ru,{plate:{value:bi.horizon0.map}},t),rd),n=Si(i,Do(jc,uu,{horizon:ad},t),$i);e.frustumCulled=n.frustumCulled=!1,n.renderOrder=-1e4}function hl(){return{pos:[],uv:[],idx:[],color:[],wind:[],normal:[]}}function ul(i,t,e){let n=new Ce,s=(r,o,a)=>{o.length&&n.setAttribute(r,new $t(o,a))};return i.beach&&s("beach",i.beach,1),s("position",i.pos,3),s("uv",i.uv,2),s("color",i.color,3),s("normal",i.normal,3),s("wind",i.wind,2),n.setIndex(i.idx),n.computeBoundingSphere(),Si(n,t,e)}function $x(i){let t=new oe;$i.add(t);let e=i*12.96,n=e+12.96,s=Fn(16531+i*7423),r=w=>w[Math.floor(s()*w.length)],o={},a=hl(),c=hl(),l=w=>Un.places.filter(C=>C.type===w).map(C=>C.s),h=l("house"),u=l("arbor"),f=Un.places.filter(w=>!["house","sign","arbor"].includes(w.type)),p=f.filter(w=>w.byRail),g=w=>p.some(C=>Sn(C.s-w)<1.1),y=l("surf");c.beach=[];let m=Un.places.filter(w=>w.type==="sign"),d=[...m.map(w=>w.s),...u],b=Un.events.map(w=>w.pond).filter(w=>w!==null&&w>=e-8&&w<n+8),M=w=>b.some(C=>Sn(C-w)<5.65),v=w=>u.some(C=>Sn(C-w)<1.7),T=w=>f.some(C=>!C.byRail&&Sn(C.s-w)<(["ice","surf","fountain"].includes(C.type)?4.56:1.91)),S=w=>h.some(C=>Sn(C-w)<3.85)||v(w)||M(w)||T(w);function A(w,C,I,N,F,z,U=Us,O=0,q=0,Y=!0){let J=Y?Yx:Zx,nt=J.attributes,B=wn(O),X=Se(O),$=wn(q),tt=Se(q),at=a.pos.length/3;for(let ct=0;ct<nt.position.count;ct++){let pt=nt.position.getX(ct)*N,Tt=nt.position.getY(ct)*F,ut=nt.position.getZ(ct)*z,Rt=pt*$-Tt*tt,V=pt*tt+Tt*$;a.pos.push(_e(I)+w+Rt*B+ut*X,C+V,-I+ut*B-Rt*X);let Xt=nt.normal.getX(ct),Et=nt.normal.getY(ct),Nt=nt.normal.getZ(ct),Mt=Xt*$-Et*tt;a.normal.push(Mt*B+Nt*X,Xt*tt+Et*$,Nt*B-Mt*X),a.uv.push(nt.uv.getX(ct),nt.uv.getY(ct)),a.color.push(...U),a.idx.push(at+ct)}}function R(w,C,I,N,F,z,U=0,O=.12,q=.009,Y=[1,1,1],J=0,nt=0){let B=o[w]??=hl(),X=B.pos.length/3,$=O?6:1,tt=O?4:1,at=wn(U),ct=Se(U),pt=.79*N+C;for(let Tt=0;Tt<=tt;Tt++)for(let ut=0;ut<=$;ut++){let Rt=ut/$,V=Tt/tt,Xt=(Rt-.5)*Sn(F),Et=Xt*wn(nt)-z*V*Se(nt),Nt=Xt*Se(nt)+z*V*wn(nt),Mt=O*Sn(F)*(1-4*(Rt-.5)**2)*(.52+.48*Se(Fs*V))+V*J;if(B.pos.push(_e(N)+C+at*Et+ct*Mt,I+Nt,-N+at*Mt-ct*Et),B.uv.push(F<0?1-Rt:Rt,V),B.color.push(...Y),B.wind.push(q*V*(.9+.1*Rt),pt+Rt*.7),ut<$&&Tt<tt){let kt=X+Tt*($+1)+ut;B.idx.push(kt,kt+1,kt+$+1,kt+1,kt+$+2,kt+$+1)}}}for(let w=0;w<=80;w++){let C=e+12.96*w/80;for(let I of[-25,2.42])c.pos.push(_e(C)+I,0,-C),c.uv.push(I,C),c.beach.push(Math.min(16,...y.map(N=>Sn(N-C))));if(w){let I=w*2;c.idx.push(I-2,I-1,I,I,I-1,I+1)}}for(let w=0;w<24;w++){let C=e+(w+.5)*.54,I=-Math.atan(sd(C));for(let N of[-1,1]){let F=.93+s()*.068;A(N*1.743,.038,C,.16,.101,.538/Math.cos(I),[F+.035,F-.047,F-.051],I)}}for(let w=0;w<6;w++){let C=e+w*2.16,I=C+1.08,N=-Math.atan((_e(C+2.16)-_e(C))/2.16),F=.5*(_e(C)+_e(C+2.16))-_e(I);A(2.075,.555,C,.146,1.116,.156,Us,N),A(2.075,1.11,C,.15,.027,.157,Us,N);for(let z of[.424,.899])A(2.075+F,z,I,.077,.122,2.162/wn(N),qx,N);s()<.32&&!g(C)&&R("wild3",1.941,.22+s()*.23,C-.09,.49+s()*.23,.72,-.72,.12,.005)}let _=w=>.52+.4*Se((w+Ns)*.221+.5)+.13*Se(.533*(w+Ns));function x(w,C,I,N,F,z,U,O=1){w==="wild0"&&z>.68&&m.some(q=>q.sign!=="wave"&&Sn(q.s-N)<2)&&(F*=.68/z,z=.68),R(w,C,I,N,s()<.45?F:-F,z,U,.09+s()*.11,.014*z,[O*(.953+.065*s()),O*(.966+.05*s()),O*(.942+.092*s())],.015,s()*.17-.085)}for(let w=e;w<n;w+=.23+s()*.165){let C=_(w),I=.23+.29*s()**2;if(g(w)||x(s()<.47?"wild1":r(["garden1","garden0","garden3"]),1.988+s()*.085,.016,w,.44+s()*.28,I,-.29-s()*.48),!M(w)&&!T(w)&&!h.some(N=>Sn(w-N)<3.38)){let N=.199+s()*.31;x(s()<.56?"wild1":r(["garden3","garden1","garden0"]),-1.996-.08*s(),.028,w,.45+s()*.36,N,.48+s()*.5)}}for(let w=e;w<n;w+=.64+s()*.47){if(S(w))continue;let C=_(w),I=.43+s()*.61+.34*C,N=r(["wild0","garden0","garden1","garden2","garden3",C>.63?"garden0":"wild1"]);d.some(F=>Sn(w-F)<.84)&&(I*=.57),x(N,-2.328-s()*.2,-.019,w,1.13+s()*.46,I,.49+.49*s()),s()<.59&&x(r(["garden0","garden3","garden2","wild0"]),-2.08,.038,w-.37,.63+s()*.31,.36+s()*.31,.31+s()*.6)}for(let w=e;w<n;w+=1.02+s()*.42){if(!S(w)){let C=_(w),I=1.43+1.51*C+s()*.75;x(s()<.68?"wild2":r(["garden1","garden0"]),-3.38-s()*.44,-.17,w,2.44+s()*.91,I,.54+s()*.48,.89+s()*.09)}s()<.48&&!S(w)&&x("wild0",-2.58,.012,w-.28,1.79,1.16,.55),x("wild2",(M(w)?-8.6:-6.7)-s()*2,-.25,w,5.3,2.83+2.96*s(),.59+s()*.4,.84+s()*.123)}for(let w=0;w<3;w++){let C=e+(w+.28+s()*.52)*12.96/3;if(!S(C)){let I=5.76+s()*3.46,N=s()*.174,F=s()<.39;R(F?"palms1":"palms0",F?-3.14-s()*1.11:-2.04-s()*.7,-.08,C,I*(F?.53:.637),I,.25+s()*.37,.064,.044,[1,.976,1],0,-N)}R("palms1",(M(C)?-8.3:-6.2)-s()*7,-.24,C+1.45,4.4+s()*1.49,7.9+s()*4.9,.5,.05,.052,[.94,.94,.95],0,s()*.5-.3)}for(let w=0;w<4;w++){let C=e+s()*12.96;!S(C)&&_(C)>.58&&R("wild3",-2.397,.72+s()*.84,C,.86+s()*.85,1.31,.49,.13,.012)}for(let w of d)if(w>=e&&w<n){if(v(w)){let U=(O,q,Y,J,nt,B,X=Us,$=0)=>A(O+_e(w)-_e(w+Y),q,w+Y,J,nt,B,X,0,$,!1);for(let O of[-1,1]){for(let q of[-2.084,-3.21])U(q,1.282,1.28*O,.112,2.56,.112),U(q,2.482,0,.13,.162,3.044),U(q,.204,1.28*O,.157,.432,.15);for(let q of[-2.24,-2.794])U(q,.241,O*.814,.086,.469,.093);U(-2.478,.67,O*.893,.717,.079,.083),U(-2.242,.494,O*.89,.071,.356,.077),U(-2.812,.588,O*.89,.099,1.128,.069,Us,.093),R("wild3",-2.042,1.49,w+O*1.272,.734,1.082,.721,.12,.016),x("garden2",-2.346,.012,w+O*1.36,1.06,.819,.48),R("details1",-1.924,1.642,w+O*1.12,.284,.606,.466,.069,.006)}for(let O=-4;O<=4;O++)U(-2.624,2.613,O*.32,1.872,.098,.119),O%2===0&&R("garden0",-2.08,2.318,w+.29*O,1.139,.757,1.18,.096,.011);for(let O=0;O<5;O++)U(-2.248-O*.119,.461,0,.109,.061,1.875),U(-2.771-O*.012,.612+O*.119,0,.069,.109,1.875,O%2===0?[.739,.943,.963]:Us);x("garden1",-3.491,-.014,w,2.848,1.948,.65);continue}let C=m.find(U=>U.s===w).sign,[I,N,F]={wave:["details2",1.91,.5],shell:["trail0",1.73,.54],dolphin:["trail1",1.88,.43],sunset:["trail2",1.79,.58],hibiscus:["trail3",1.67,.48]}[C],z=C==="wave"?N:N*.8;R(I,-2.092,.005,w,bi[I].aspect*z,z,F,.012,0),(C==="wave"||C==="sunset")&&(R("details0",-2.056,2.496,w+.01,3.62,2.66,.19,.07,.015),R("details1",-1.211,2.13,w-.26,.418,.81,.25,.08,.006))}for(let w of Un.places){if(w.s<e||w.s>=n||d.includes(w.s))continue;let C={root:t,stop:w,path:_e,slope:sd,box:A,spr:R,plant:x,mesh:Si,sheets:bi,material:Zi,random:Fn,speed:1.3};w.type==="house"?pu(C):t.userData.stop=el(C)}for(let w of Un.towers)w.s>=e&&w.s<n&&(t.userData.tower=el({root:t,stop:{...w,type:"lookout"},path:_e,box:A,spr:R,mesh:Si,sheets:bi,material:Zi,random:Fn,speed:1.3}));for(let w of b)if(w>=e&&w<n){let{swan:C}=Un.events.find(I=>I.pond===w);t.userData.pond=Mu({root:t,path:_e,station:w,speed:1.3,material:Zi,mesh:Si,sheets:bi,spr:R,plant:x,random:Fn,swan:C})}let P=Fn(83744+i*7783);for(let w=0;w<46;w++){let C=P()>.364?-1:1,I=(1.61-1.496*P()**3)*C,N=e+12.96*P(),F=Ox*P(),z=(.013+P()*.034)*(P()<.186?1.48:1),U=.025+P()*.047;for(let O=0;O<=1;O++){let q=a.pos.length/3;for(let Y=-1;Y<=10;Y++){let J=Y*Fs/5,nt=Y<0?0:z*Se(J)*(.82+.265*wn(J)),B=Y<0?0:U*wn(J),X=O?.002:.005+(Y<0?0:.36*z*(1+Se(J)));a.pos.push(_e(N)+I+nt*wn(F)-B*Se(F)-(O?.016:0),X,-N+B*wn(F)+nt*Se(F)+(O?.006:0)),a.normal.push(.3,1,.4),a.uv.push(.5,.5);let $=Y<0?.04:.11*Se(J);a.color.push(...O?[.91,.692,.771]:[1.077,.579+$,.734+$]),Y>0&&a.idx.push(q,q+Y,q+Y+1)}}}ul(c,Gx,t),ul(a,Hx,t);for(let[w,C]of Object.entries(o))ul(C,cd[w],t);return t}function dl(i,t=Math.floor(i*1.3/12.96),e){let n=e?.elapsed??i,s=i*1.3;Un.advance(s);for(let[l,h]of pr)(l<t-1||l>t+12)&&(h.userData.pond?.dispose(),h.userData.stop?.dispose(),h.userData.tower?.dispose(),$i.remove(h),h.traverse(u=>u.geometry?.dispose()),pr.delete(l));for(let l=t-1;l<=t+12;l++)pr.has(l)||pr.set(l,$x(l));for(let l of pr.values())l.userData.pond?.update(i,s,e),l.userData.stop?.update(n,i),l.userData.tower?.update(n,i);let r=2*Fs*(e?.strides??i)*.913,o=_e(s)+.0125*Se(r),a=1.502+.0085*Se(2*r-.31)+.002*Se(r);Nn.position.set(o,a,-s);let c=(_e(s+6.44)-_e(s-1.14))/7.58+.039;Nn.rotation.order="YXZ",Nn.rotation.set(-.066+62e-5*wn(r*2),-Math.atan(c),0,"YXZ"),ml.time.value=n,Jx(n,Nn,On.domElement.height,e?.rate),ld(i,s,e),hd(i,s,e),On.setRenderTarget(pl),On.render(rd,Nn),On.setRenderTarget(null),On.render($i,Nn)}async function Kx(){if(await Promise.all(Object.entries(window.art).map(async([r,o])=>{let a=new Image;a.src=o,await a.decode(),fl[r]=a})),Xx(),ld=ed({scene:$i,mesh:Si,material:Vx,sheets:bi,texture:Uo,canvas:mr,random:Fn,path:_e,speed:1.3,coast:Un}),hd=xu({scene:$i,mesh:Si,sheets:bi,material:Zi,coast:Un,path:_e,speed:1.3}),window.drawFrame=dl,window.filming)return;let i=new _r,t,e=!1,n=!1;bl(On.domElement,i,()=>(e=!e,t=void 0,e)),window.addEventListener("resize",()=>{e&&dl(i.travel,void 0,i)});function s(r){e||(i.advance(t===void 0?0:Fx((r-t)/1e3,.08)),dl(i.travel,void 0,i),n||(n=!0,window.dispatchEvent(new Event("malibu-ready")))),t=r,requestAnimationFrame(s)}requestAnimationFrame(s)}var Se,wn,Fs,Sn,Fx,u_,Ox,Fn,Un,Ns,_e,sd,mr,$i,Nn,On,rd,pl,ml,ad,Do,Zi,Vx,Gx,Hx,cd,fl,bi,Wx,Us,qx,Yx,Zx,pr,Jx,ld,hd,ud=pe(()=>{Fo();Sl();Tl();Pl();gu();vu();bu();wu();We();Tu();In();nd();Ei();({sin:Se,cos:wn,PI:Fs,abs:Sn,min:Fx,max:u_}=Math),Ox=Fs*2;({random:Fn,coast:Un}=Bx()),Ns=Fn(581)()*203,_e=i=>.94*Se(.115*(i+Ns)+1.14)+.69*Se(.074*(i+Ns)-.93)+.26*Se(.204*(i+Ns)+1.07),sd=i=>(_e(i+.1)-_e(i-.1))*5,mr=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,e};$i=new sr,Nn=new Ue(48,16/9,.09,160),On=new uo({antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!window.filming}),rd=new sr,pl=new _n(1,1,{depthBuffer:!1});document.body.appendChild(On.domElement);od();window.addEventListener("resize",od);ml={time:{value:0},bow:{value:new Lt},rain:{value:0},mist:{value:0},wet:{value:0},noiseTex:{value:zx()},dapple:{value:kx()}},ad={value:pl.texture},Do=(i,t,e={},n={})=>new He({vertexShader:i,fragmentShader:t,uniforms:{...ml,...e},side:xn,...n}),Zi=(i,t,e,n)=>Do(i,fu(t),{...e,horizon:ad},n),Vx=(i,t,e,n)=>Do(i,wo(t),e,n),Gx=Zi(ou,au),Hx=Zi(cu,lu),cd={},fl={},bi={},Wx={vans:[[0,0,1536,1024],[553,2,118,119]],cove:[[2,31,658,355],[667,14,565,366],[16,390,612,444],[679,391,533,460],[128,855,367,347],[547,854,692,350]],cottages:[[1,1,1022,509],[1,514,1022,506],[1,1026,1022,508],[396,1,621,509],[6,514,529,506],[4,1026,344,508],[155,642,223,175]],garden:[[1,1,620,624],[632,1,621,624],[0,636,628,616],[637,640,615,611]],wild:[[0,0,643,510],[654,0,638,510],[0,520,649,680],[653,519,640,689]],palms:[[0,0,694,1253],[697,0,557,1253]],trail:[[86,1,505,625],[743,1,387,625],[104,631,426,623],[667,631,555,623]],details:[[0,0,664,550],[791,0,324,554],[137,560,433,693],[746,567,387,687]],kittens:[[113,0,493,622],[663,0,520,622],[113,622,493,632],[663,622,520,632]],pond:[[64,0,520,411],[649,0,517,411],[26,420,585,389],[637,420,584,389],[49,811,531,443],[629,883,598,371]],coast:[[110,0,498,631],[651,4,525,633],[682,614,465,639]],birds:[[6,144,627,266],[660,0,594,418],[6,539,738,241],[660,410,594,443],[14,921,654,310],[672,850,581,404]],companions:[[8,5,744,1005],[805,94,712,910]],friends:[[100,0,514,665],[661,64,442,598]],extras:[[91,4,474,595],[656,80,490,519],[82,621,480,596],[670,634,524,599]],bunny:[[84,43,458,534],[590,93,626,412],[27,701,611,411],[657,711,540,391]]};Us=[1,.976,.953],qx=[.982,.95,.92],Yx=new Co(1,1,1,1,.073),Zx=new yn(1,1,1).toNonIndexed();pr=new Map,Jx=Su({scene:$i,random:Fn,uniforms:ml,shift:Ns,speed:1.3});Kx().catch(i=>{console.error(i),window.dispatchEvent(new CustomEvent("malibu-error",{detail:i}))})});var gl=document.getElementById("arrival"),Qx=gl.querySelector("span"),dd=gl.querySelector("button");function fd(i){console.error(i),Qx.textContent=document.querySelector("canvas")?"The trail could not finish loading. Check your connection and try again.":"Open the walk in a browser with WebGL 2 and graphics acceleration enabled.",dd.hidden=!1,dd.onclick=()=>location.reload()}window.addEventListener("malibu-ready",()=>gl.remove(),{once:!0});window.addEventListener("malibu-error",i=>fd(i.detail),{once:!0});Promise.resolve().then(()=>(ud(),jx)).catch(fd);})();
