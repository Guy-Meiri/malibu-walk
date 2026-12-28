window.art={"birds":"assets/birds-2c32b721105b69dd.webp","bunny":"assets/bunny-176765556a134b53.webp","coast":"assets/coast-78b2fe84cd1d0e3c.webp","companions":"assets/companions-10087b0927834e47.webp","cottages":"assets/cottages-286c3b259b501e68.webp","cove":"assets/cove-717f6266f286d737.webp","details":"assets/details-f44e5e825e3fad0d.webp","extras":"assets/extras-0d6fd439d1f77c22.webp","friends":"assets/friends-f50a07c83542253e.webp","garden":"assets/garden-b0a68903adb03711.webp","horizon":"assets/horizon-2aa2ad82ac8ea73f.webp","house":"assets/house-085de1c4bffe31af.webp","kittens":"assets/kittens-15724105b9c6b474.webp","palms":"assets/palms-51d3fc2022072255.webp","pearl":"assets/pearl-b5c6dc898f7ae486.webp","pond":"assets/pond-823f4bc12d0445fc.webp","puddles":"assets/puddles-9bb43a9c694203c7.webp","swan":"assets/swan-8119470539105740.webp","trail":"assets/trail-ac8db3e72433a927.webp","vans":"assets/vans-b611e6f36358c16c.webp","wild":"assets/wild-656fdd89567f6bdc.webp"};window.ambience=["assets/surf-99f1597835185f85.mp3","assets/chirps-fb35b99b30a06e17.mp3"];
(()=>{var Hd=Object.defineProperty;var Wd=(i,t,e)=>t in i?Hd(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var ce=(i,t)=>()=>(i&&(t=i(i=0)),t);var Pi=(i,t,e)=>Wd(i,typeof t!="symbol"?t+"":t,e);var wr,Zo=ce(()=>{wr=class{constructor(){Pi(this,"setting",10);Pi(this,"rate",1);Pi(this,"elapsed",0);Pi(this,"travel",0);Pi(this,"strides",0);Pi(this,"cues",new WeakMap)}change(t){this.setting=Math.max(4,Math.min(30,this.setting+t))}get kmh(){return 1.3*3.6*this.setting/10}cue(t,e,n,s=!1){let r=this.cues.get(t);if(r!==void 0)return e+(this.elapsed-r);let o=this.travel-e;if(s&&o<-n)return this.travel;let a=s?(o+n)/this.rate-n:o/this.rate;return a>=-n&&this.cues.set(t,this.elapsed-a),e+a}advance(t){let e=this.setting/10,n=this.rate,s=.25;this.rate=e+(n-e)*Math.exp(-t/s),this.travel+=e*t+(n-this.rate)*s,this.strides+=t*Math.pow(.5*(n+this.rate),.4),this.elapsed+=t}}});function qd(i,t,[e,n]){let s=i.createBufferSource();s.buffer=e,s.loop=!0,s.connect(t),s.start();let r=[],o;function a(c){if(i.state==="closed")return;r.length||(r=[...Xd]);let l=Math.floor(Math.random()*r.length);r[l]===o&&(l=(l+1)%r.length),[o]=r.splice(l,1);let[h,d]=o,f=i.currentTime+c,p=f+d-h,g=i.createBufferSource(),_=i.createGain();g.buffer=n;let m=1.1+Math.random()*.35;_.gain.setValueAtTime(0,f),_.gain.linearRampToValueAtTime(m,f+.13),_.gain.setValueAtTime(m,p-.26),_.gain.linearRampToValueAtTime(0,p),g.connect(_).connect(t),g.onended=()=>a(3+Math.random()*6),g.start(f,h,d-h)}a(.75)}async function Yd(i,t){let e=await fetch(t);if(!e.ok)throw Error("Could not load beach audio");return i.decodeAudioData(await e.arrayBuffer())}function Nl(i,t){let e,n,s=!1,r=!1,o=!1,a;function c(){clearTimeout(a),e?.close(),e=n=null,s=r=!1,i.removeAttribute("aria-busy"),i.setAttribute("aria-pressed","false"),t.textContent="Sound unavailable. Tap the speaker to retry."}function l(){if(clearTimeout(a),!e)return;let d=e.currentTime,f=n.gain;if(f.cancelScheduledValues(d),r&&!o&&!document.hidden){let p=e;p.resume().catch(()=>{p===e&&c()}),s&&f.setTargetAtTime(1,d,.14)}else document.hidden||!s?(f.setValueAtTime(0,d),e.suspend()):(f.setTargetAtTime(0,d,.025),a=setTimeout(()=>e.suspend(),160))}function h(){if(r=!r,t.textContent="",i.setAttribute("aria-pressed",String(r)),!e){try{let f=window.AudioContext||window.webkitAudioContext;e=new f,n=e.createGain(),n.gain.value=0,n.connect(e.destination)}catch{return c()}i.setAttribute("aria-busy","true");let d=e;Promise.all(window.ambience.map(f=>Yd(d,f))).then(f=>{d===e&&(qd(e,n,f),s=!0,i.removeAttribute("aria-busy"),l())}).catch(()=>{d===e&&c()})}l()}return document.addEventListener("visibilitychange",l),{toggle:h,setPaused(d){o=d,l()}}}var Xd,Fl=ce(()=>{Xd=[[.22,3.25],[4.1,7.6],[7.85,10.3],[10.5,14.95],[15.6,18.9],[19.3,23.85]]});var zl,Ol=ce(()=>{zl=`/* The whole corner is a touch target, including the space around the dial. */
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
`});function Xs(i){return`<svg class="${i}" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" stroke-width="${i==="dial"||i==="speaker"?1.8:2.4}"
    stroke-linecap="round" stroke-linejoin="round">${Kd[i]}</svg>`}function Bl(i,t,e){let n=document.createElement("style");n.textContent=zl,document.head.append(n);let s=document.createElement("div");s.id="pace",s.innerHTML=`
    <button id="pace-toggle" aria-label="Speed and sound controls" aria-controls="pace-steps" aria-expanded="false">
      <span>${Xs("dial")}${Xs("close")}</span>
    </button>
    <div id="pace-steps" role="group" aria-label="Walking speed and sound" hidden>
      <button id="pace-down" aria-label="Decrease speed">${Xs("minus")}</button>
      <output aria-live="polite" aria-atomic="true">
        <strong id="pace-kmh"></strong> <small>km/h</small>
        <span id="pace-mph"></span>
      </output>
      <button id="pace-up" aria-label="Increase speed">${Xs("plus")}</button>
      <button id="pace-audio" aria-label="Waves and birdsong" aria-pressed="false" aria-keyshortcuts="M">${Xs("speaker")}</button>
    </div>
    <div id="pace-message" role="status"></div>`,document.body.append(s);let r=v=>document.getElementById("pace-"+v),o=r("toggle"),a=r("steps"),c=r("down"),l=r("up"),h=r("audio"),d=Nl(h,r("message")),f=()=>d.setPaused(e()),p,g,_,m,u=!1;function b(){r("kmh").textContent=t.kmh.toFixed(1),r("mph").textContent=(t.kmh/1.609344).toFixed(1)+" mph",c.setAttribute("aria-disabled",String(t.setting===4)),l.setAttribute("aria-disabled",String(t.setting===30))}function M(){clearTimeout(_),_=null}function x(){clearTimeout(m),clearTimeout(p),u=!1,s.removeAttribute("data-preview"),M(),a.hidden=!0,o.setAttribute("aria-expanded","false"),o.setAttribute("aria-label","Speed and sound controls")}function E(){a.hidden=!1,o.setAttribute("aria-expanded","true"),s.toggleAttribute("data-preview",u),o.setAttribute("aria-label",u?"Keep controls open":"Close controls"),S()}function S(){clearTimeout(p),p=setTimeout(()=>{!s.querySelector(":focus-visible")&&!_&&x()},5e3)}function C(v){t.change(v),b(),E()}b(),o.addEventListener("pointerenter",v=>{v.pointerType==="mouse"&&a.hidden&&(u=!0,E())}),s.addEventListener("pointerenter",()=>clearTimeout(m)),s.addEventListener("pointerleave",()=>{u&&(m=setTimeout(()=>{u&&!_&&!s.querySelector(":focus-visible")&&x()},320))}),s.addEventListener("pointermove",()=>{a.hidden||S()}),o.addEventListener("click",v=>{v.detail&&o.blur(),a.hidden||u?(u=!1,E()):x()}),h.addEventListener("click",v=>{v.detail&&h.blur(),d.toggle(),E()});for(let[v,y]of[[c,-1],[l,1]]){let P=!1;v.addEventListener("pointerdown",T=>{if(!T.isPrimary||T.button!==0)return;P=!1,M(),v.setPointerCapture(T.pointerId),E();function R(){P=!0,C(y),v.getAttribute("aria-disabled")!=="true"&&(_=setTimeout(R,145))}_=setTimeout(R,420)});for(let T of["pointerup","pointercancel","lostpointercapture"])v.addEventListener(T,M);v.addEventListener("click",T=>{T.detail&&v.blur(),(!P||!T.detail)&&C(y),P=!1}),v.addEventListener("contextmenu",T=>T.preventDefault())}window.addEventListener("blur",M),s.addEventListener("focusout",()=>{a.hidden||S()}),i.addEventListener("click",()=>a.hidden?f():x()),document.addEventListener("keydown",v=>{v.ctrlKey||v.altKey||v.metaKey||(v.key==="ArrowUp"||v.key==="ArrowDown"?(v.preventDefault(),C(v.key==="ArrowUp"?1:-1)):v.key==="Escape"&&!a.hidden?(s.contains(document.activeElement)&&o.focus({preventScroll:!0}),x()):v.key===" "&&!s.contains(document.activeElement)?(v.preventDefault(),v.repeat||f()):v.key.toLowerCase()==="m"&&!v.repeat?(d.toggle(),E()):v.key.toLowerCase()==="f"&&!v.repeat&&(document.fullscreenElement?document.exitFullscreen?.():document.body.requestFullscreen?.()))});function A(){document.body.classList.remove("hide"),clearTimeout(g),g=setTimeout(()=>document.body.classList.add("hide"),2e3)}document.addEventListener("pointermove",A),document.addEventListener("pointerdown",A),A()}var Kd,kl=ce(()=>{Zo();Fl();Ol();Kd={dial:'<path d="M4 19a10 10 0 1 1 16 0H4Z M5.2 12.1l1.3.4M8 7.5l.8 1.2M13 6l-.2 1.5M19 12l-1.3.4"/><path d="M12 15.2l4.3-6.1" stroke="#ce567b" stroke-width="2.2"/><circle cx="12" cy="15.2" r="1.5" fill="currentColor" stroke="none"/>',close:'<path d="M6.5 6.5l11 11m0-11-11 11"/>',speaker:'<path d="M3 9h4l5-4v14l-5-4H3z"/><path class="audible" d="M16 8.5a5.4 5.4 0 0 1 0 7M19 5.5a9.5 9.5 0 0 1 0 13"/><path class="muted" d="m16.5 9.5 5 5m0-5-5 5"/>',minus:'<path d="M5 12h14"/>',plus:'<path d="M5 12h14M12 5v14"/>'}});function jd(i){let t=i|0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Vl(i){return t=>jd((i^Math.imul(t,2654435761))>>>0)}var Gl=ce(()=>{});var Tr,Hl,$o,mn,ai=ce(()=>{Tr=192.48000000000002,Hl=42,$o=72,mn=$o+9});function J(i,t,e){let n=Re((e-i)/(t-i));return n*n*(3-2*n)}function Wl(i,t,e,n,s,r,o){let a=gn[i],c=Math.sign(n),l=s?-1:1,h=t*a.stride,d=M=>M/a.period+.027*Ar(M*2.45+e)+.013*Ar(M*4.81),f=o?o.brake+.76:1/0,p=o?f+.69+o.hold:1/0,g=o?d(o.brake):1/0,_=Number.isFinite(p)?d(p+1.32):1/0,m=M=>M<=-.4?0:M>=.4?M:(M+.4)**2/1.6,u=M=>M<=g-.4?M:g-m(g-M)+m(M-_);function b(M){let x=u(M)*h,E=x-e,S=1-J(.3,.87,Qd(n)),C=a.back[0]>0?.162:.111,A=h*4.24/a.period-x,v=c*le(.17*(Math.tanh(1.33*A)-1),.112+C*Math.tanh(1.18*A),S);return{x:r(-E)+n+v,z:E}}return function(x){let E=d(x),S=b(E),C=Er*(E+a.phase),A=o?Re(u(E+.5)-u(E-.5)):1,v=o?J(0,.69,x-f)-J(0,.58,x-p):0,y=-A*qs(C-1.77),P=-A*qs(C+a.lag*Er-1.84),T=-A*.009*qs(C*2-.99)+.018*v,R=-A*.007*qs((C+a.lag*Er)*2-1.11)-.276*v,I=[];for(let O=0;O<2;O++){let[F,z,N]=O?a.back:a.front;for(let U=0;U<2;U++){let G=U?1:-1,X=E+a.phase+.5*U+O*a.lag,K=X-Math.floor(X),st=a.stance+.012*O,B=Re((K-st)/(1-st)),W=B*B*B*(10+B*(-15+B*6)),$=E-K+st*.5,et=b($),at=b($+1),ot=O&&o?J(.14*U,.14*U+.29,x-f+.07)-J(.25-.14*U,.54-.14*U,x-p):0,ht=o?Re((at.z-et.z)/h):1,_t=16*B*B*(1-B)*(1-B)*ht,lt=4*ot*(1-ot)*.68,vt=_t+lt,V=t*a.clearance*(1-.15*O)*(_t*(1.18-.36*B)+lt),kt=l*(le(et.x,at.x,W)-S.x)+t*(F+G*(z+.004*vt+.048*ot)),Mt=le(et.z,at.z,W)-S.z+t*(N+.21*ot),Pt=O?P:y,yt=t*(F+G*(z+O*.047*v)+.012*Pt+(O?0:Math.sign(a.back[0])*.035*v)),Ot=t*((O?.431:.449)+(O?R:T)-G*Pt*.006),Tt=t*(N-.024+.022*A*qs(Er*(K-.032))+(O?.068:-.053)*v);I.push({x:kt,y:V,z:Mt,jointX:yt,jointY:Ot,jointZ:Tt,hind:O,lateral:G,f:K,q:B,arc:vt,sit:v,planted:vt===0})}}return{...S,feet:I,angle:C,roll:y,pelvis:P,lift:T,hipLift:R,motion:A,sit:v}}}function Xl(i,t,e=!1){let n=e?[[-1.62,.365,.255],[-.91,.46,.293]]:[[-1.71,.435,.282],[-.94,.538,.303]],s=0,r=0,o=0,a=0,c=0,l=0,h=0,d=0,f=0,p=0,g=0;for(let[_,m,u]of n){let b=i-_,M=.132,x=.163,E=Re(b/u),S=b-u,C=m/(u+.5*(M+x)),A=b<=0?.5*C*M*Re(1+b/M)**2:b<u?C*(.5*M+b):m-.5*C*x*(1-Re(S/x))**2,v=4*E*(1-E);s+=A,r+=m*J(-.141,u,b),o+=m*J(u*.19,u+.084,b);let y=Re((b+.141)/(u+.141)),P=Re(b/(u+.105));a+=.205*t*Ar(Jo*y)**1.27*(1.23-.46*y),c+=.209*t*Ar(Jo*P)**1.23,l+=.5*9.81*u*u*E*(1-E);let T=J(-.32,-.147,b)*(1-J(-.147,.024,b)),R=J(-.01,.075,S)*(1-J(.075,.284,S));h+=T*.88+R,d+=J(-.127,.121,b)*(1-J(-.072,.175,S)),f+=.165*J(-.15,.01,b)-.372*J(.01,u,b)+.207*J(0,.197,S),p+=1.06*J(-.154,.128,b)*(1-J(.008,.255,S))-.072*Math.sin(25*Ko(0,S))*Math.exp(-7*Ko(0,S)),g+=J(-.075,.007,b)*(1-J(-.008,.1,S))}return{distance:s,fore:r-s,hind:o-s,foreLift:a,hindLift:c,up:l,crouch:h,reach:d,pitch:f,ears:p,load:g}}var Ar,qs,Jo,Qd,tf,Ko,Re,le,Er,gn,We=ce(()=>{({sin:Ar,cos:qs,PI:Jo,abs:Qd,min:tf,max:Ko}=Math),Re=i=>tf(1,Ko(0,i)),le=(i,t,e)=>i+(t-i)*e;Er=2*Jo,gn={pearl:{period:.652,stride:.381,stance:.651,lag:.189,clearance:.059,front:[-.051,.091,.054],back:[.087,.089,-.365],phase:.32},birman:{period:.666,stride:.39,stance:.651,lag:.198,clearance:.051,front:[-.036,.096,.055],back:[.08,.094,-.372],phase:.23},marmalade:{period:.577,stride:.401,stance:.642,lag:.182,clearance:.059,front:[-.039,.092,.056],back:[.083,.091,-.373],phase:.44},tuxedo:{period:.617,stride:.39,stance:.644,lag:.183,clearance:.057,front:[-.036,.094,.054],back:[.086,.09,-.375],phase:.68},daisy:{period:.636,stride:.394,stance:.65,lag:.19,clearance:.056,front:[-.031,.095,.054],back:[.079,.089,-.376],phase:.39},beagle:{period:.682,stride:.401,stance:.637,lag:.196,clearance:.058,front:[.047,.099,.06],back:[-.127,.101,-.392],phase:.34},ragdoll:{period:.65,stride:.396,stance:.659,lag:.184,clearance:.055,front:[-.038,.093,.052],back:[.092,.09,-.37],phase:.38},calico:{period:.587,stride:.398,stance:.642,lag:.192,clearance:.064,front:[-.034,.089,.054],back:[.093,.089,-.371],phase:.21},honey:{period:.718,stride:.401,stance:.653,lag:.207,clearance:.054,front:[.044,.102,.058],back:[-.106,.1,-.385],phase:.42},silver:{period:.624,stride:.395,stance:.646,lag:.191,clearance:.061,front:[-.034,.091,.054],back:[.089,.088,-.371],phase:.17},dog:{period:.736,stride:.405,stance:.649,lag:.204,clearance:.052,front:[.045,.099,.057],back:[-.108,.098,-.386],phase:.13},tabby:{period:.602,stride:.408,stance:.651,lag:.186,clearance:.058,front:[-.033,.085,.055],back:[.081,.087,-.364],phase:.53},apricot:{period:.677,stride:.399,stance:.646,lag:.218,clearance:.054,front:[.044,.096,.057],back:[-.104,.096,-.39],phase:.31}}});function xn(i,t,e){let n=[],s;return()=>{if(!n.length){n.push(...t);for(let o=n.length-1;o>0;o--){let a=Math.floor(i()*(o+1));[n[o],n[a]]=[n[a],n[o]]}let r=n.length-1;if(n[r]===s&&([n[0],n[r]]=[n[r],n[0]]),e)for(let o=r;o>=0;o--){let a=o===r?s:n[o+1];if(!a||e[n[o]]!==a)continue;let c=n.findIndex((l,h)=>h!==r&&!e[l]&&n[h-1]!==a&&n[h+1]!==a);[n[o],n[c]]=[n[c],n[o]]}}return s=n.pop()}}function*nf(i,t){let e=i(582016),n=xn(e,Object.keys(gn),{honey:"dog",dog:"honey",silver:"tabby",tabby:"silver",pearl:"daisy",daisy:"pearl"}),s=xn(e,["corgi","snow","sleep","cream","ginger"]),r=i(131377),o=i(269133),a=xn(o,["crescent","ribbon","round","split"]),c=xn(o,["lap","sip"]),l=xn(o,["pat","petal"]),h=o()<.5,d=1+Math.floor(8*o()),f=Math.floor(3*o()),p=1+Math.floor(6*r()),g=xn(i(438109),["double","patient","quick"]),_=xn(e,["bluebird","macaw","gull"]),m=i(65071),u=i(52149),b=i(41577),M=i(34629),x=xn(u,["pass","pass","sit","resume","pass","resume","pass"]),E=xn(b,["cross","leave","cross","stay","leave","cross","cross"]),S=M()<.42,C=-1/0,A=-1/0,v="";function y(z){return z&&z!==v?z:v!=="gull"&&m()<.81?"gull":v==="macaw"?"bluebird":v==="bluebird"?"macaw":m()<.56?"bluebird":"macaw"}let P=2.65+4.25*e(),T=e()<.5?1:-1,R=0,I=1+Math.floor(3*e()),O=e()<.57?1:2,F=1+Math.floor(3*e());for(;;){let z=R===I?s():n();gn[z]?R++:(R=0,I=e()<.52?2:3);let N=gn[z]?.39+.49*e():z==="cream"?1.25:z==="ginger"?.61:1.08+.2*e();!gn[z]&&--p===0&&(z="playmates",p=6+Math.floor(5*r()));let U=T*(z==="playmates"?.67:N),G=ef[z]*(.935+.113*e()),X=gn[z],K=X?4.38+4.24*G*X.stride/X.period:z==="cream"?3.65:4.5,st=P*t+K,B=z==="cream"||X?.back[0]>0?U<0:U>0,W=--F===0,$=W?18.4+2.1*e():13.6+3.65*e(),et=W?(P+$*.5)*t+5.15:null;W&&(F=5+Math.floor(3*e()));let at=!W&&--O===0?_():null,ot=at?{kind:y(at),when:P+$*(.43+.12*e()),mirror:e()<.5,seed:e()}:null;if(at)O=e()<.8?2:3;else if(!W&&P-C>32&&(m()<.61||C===-1/0||P-A>31)){let vt=y();ot={kind:vt,when:P+$*(.39+.063*m()),mirror:vt==="gull"||m()<.5,seed:m(),shore:!0},C=P}if(ot){v=ot.kind,A=ot.when;let vt=E();vt!=="cross"&&(ot.post=Math.round((ot.when*t+7.55)/2.16)*2.16,ot.depart=vt==="leave"?1.45+b()*1.66:1/0)}let ht={flip:B,when:P,shorter:e()<.48},_t,lt=f===0;if(--d<=0&&(lt?!X&&z!=="playmates":!W)){let vt=lt?h?c():l():null;lt?(z="puddleKitten",G=1.055+.108*o(),U=T*(.706+.102*o()),st=P*t+4.65,h=!h,f=1+Math.floor(3*o())):f--;let V=a(),kt=lt?.522+.126*o():.315+.363*o(),Mt=lt?st:(P+$*(.46+.08*o()))*t+4.65,Pt=lt?U:T*(.18+(.99-kt)*o());_t={action:vt,shape:V,station:Mt,x:Pt,radius:kt,seed:o(),tint:o(),petals:vt==="petal"?1:o()<.48?1+Math.floor(3*o()):0},lt&&(ht.puddle=_t),d=7+Math.floor(6*o())}if(z==="ginger"&&(ht.play=g()),z==="playmates"&&(ht.leftFirst=r()<.5,ht.silverLeft=r()<.5),X){let vt=x();vt!=="pass"&&(ht.rest={brake:1.21+u()*.49,hold:vt==="sit"?1/0:.78+u()*.78})}yield{key:z,H:G,s0:st,x0:U,options:ht,flight:ot,pond:et,puddle:_t,swan:W&&S},W&&(S=!S),e()<.71&&(T=-T),P+=$}}function ql(i,t){let e=nf(i,t),n=i(123116),s=i(7219),r=xn(n,["peach","lilac","lemon","rose"]),o=xn(i(162853),["shell","dolphin","sunset","hibiscus","wave"]),a=["ice","surf","surfboards","bike","fountain","frog","arbor","sign","sign"],c=[],l=[],h=v=>v==="ice"||v==="surf",d=Math.floor(5*n());function f(){if(!d)return d=4+Math.floor(n()*3),"house";d--;let v=R=>!l.includes(R)&&!(h(R)&&h(l.at(-1)));c.length||c.push(...a);let y=c.filter(v);y.length||(y=a.filter(v));let P=y[Math.floor(n()*y.length)],T=c.indexOf(P);return T>=0&&c.splice(T,1),P}let p=[],g=[],_=[],m=i(52762),u=92+m()*275,b=9.5+9.6*n(),M=e.next().value,x=1+Math.floor(n()*2),E=i(77191),S=0;function C(v){for(;S+96<v;)A(S+=96);A(v),S=v}function A(v){for(;M.s0<v+Tr+32;)M.pond===null&&--x===0&&(M.breach=M.flight?.post?M.flight.when-3.12:M.options.when+(M.flight?10.8:6.15+2.3*E()),x=3+Math.floor(2*E())),M.s0>v-46&&p.push(M),M=e.next().value;for(;p.length&&p[0].s0<v-46;)p.shift();for(;b<v+Tr;){let y=p.find(R=>R.pond!==null&&Math.abs(R.pond-b)<16);if(y){b=y.pond+16+5*n();continue}let P=f(),T={s:b,type:P};P==="house"&&(T.style=r()),P==="sign"&&(T.sign=o()),["surfboards","frog"].includes(P)&&(T.byRail=s()<.46&&!p.some(R=>R.flight?.post&&Math.abs(R.flight.post-b)<2.1)),g.push(T),l.push(P),l.length>4&&l.shift(),b+=29+14*n()}for(;g.length&&g[0].s<v-32;)g.shift();for(;u<v+Tr-16;)!g.some(y=>Math.abs(y.s-u)<13)&&!p.some(y=>y.pond!==null&&Math.abs(y.pond-u)<14||y.breach!=null&&Math.abs(y.breach*t+10-u)<11)?(_.push({s:u,style:Math.floor(m()*3)}),u+=405+m()*245):u+=2.5;for(;_.length&&_[0].s<v-32;)_.shift()}return C(0),{events:p,places:g,towers:_,advance:C}}var ef,Yl=ce(()=>{ai();We();ef={honey:.896,silver:.666,dog:.912,tabby:.655,apricot:.757,ragdoll:.685,calico:.65,beagle:.86,corgi:.78,ginger:.654,cream:.548,snow:.545,sleep:.437,birman:.667,marmalade:.644,tuxedo:.675,daisy:.655,pearl:.671,playmates:.61}});function ur(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function Pe(i,t,e){return Math.max(t,Math.min(e,i))}function qf(i,t){return(i%t+t)%t}function ea(i,t,e){return(1-e)*i+e*t}function Ys(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Xe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function hu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ro(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yf(){let i=ro("canvas");return i.style.display="block",i}function tr(i){i in sh||(sh[i]=!0,console.warn(i))}function Zf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function $f(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Jf(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}function Jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function ia(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?gc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function ra(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Li.fromArray(i,r);let a=s.x*Math.abs(Li.x)+s.y*Math.abs(Li.y)+s.z*Math.abs(Li.z),c=t.dot(Li),l=e.dot(Li),h=n.dot(Li);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}function va(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function cp(i,t,e,n,s,r,o,a){let c;if(t.side===Ye?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ie,a),c===null)return null;Hr.copy(a),Hr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Hr);return l<e.near||l>e.far?null:{distance:l,point:Hr.clone(),object:i}}function Wr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Br),i.getVertexPosition(c,kr),i.getVertexPosition(l,Vr);let h=cp(i,t,e,n,Br,kr,Vr,Mh);if(h){let d=new k;Bi.getBarycoord(Mh,Br,kr,Vr,d),s&&(h.uv=Bi.getInterpolatedAttribute(s,a,c,l,d,new It)),r&&(h.uv1=Bi.getInterpolatedAttribute(r,a,c,l,d,new It)),o&&(h.normal=Bi.getInterpolatedAttribute(o,a,c,l,d,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new k,materialIndex:0};Bi.getNormal(Br,kr,Vr,f.normal),h.face=f,h.barycoord=d}return h}function As(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Oe(i){let t={};for(let e=0;e<i.length;e++){let n=As(i[e]);for(let s in n)t[s]=n[s]}return t}function lp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function du(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}function fu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function mp(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){let g=d[f],_=d[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,d[f]=_)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){let _=d[p];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}function J0(i,t,e,n,s,r,o){let a=new ie(0),c=r===!0?0:1,l,h,d=null,f=0,p=null;function g(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function _(b){let M=!1,x=g(b);x===null?u(a,c):x&&x.isColor&&(u(x,1),M=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,M){let x=g(M);x&&(x.isCubeTexture||x.mapping===Eo)?(h===void 0&&(h=new ge(new wn(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:As(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,S,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ni.copy(M.backgroundRotation),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($0.makeRotationFromEuler(Ni)),h.material.toneMapped=jt.getTransfer(x.colorSpace)!==se,(d!==x||f!==x.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=x,f=x.version,p=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ge(new Yt(2,2),new $e({name:"BackgroundMaterial",uniforms:As(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:Ie,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=jt.getTransfer(x.colorSpace)!==se,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||f!==x.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=x,f=x.version,p=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function u(b,M){b.getRGB(qr,du(i)),n.buffers.color.setClear(qr.r,qr.g,qr.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),c=M,u(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,u(a,c)},render:_,addToRenderList:m}}function K0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(y,P,T,R,I){let O=!1,F=d(R,T,P);r!==F&&(r=F,l(r.object)),O=p(y,R,T,I),O&&g(y,R,T,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,x(y,P,T,R),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function d(y,P,T){let R=T.wireframe===!0,I=n[y.id];I===void 0&&(I={},n[y.id]=I);let O=I[P.id];O===void 0&&(O={},I[P.id]=O);let F=O[R];return F===void 0&&(F=f(c()),O[R]=F),F}function f(y){let P=[],T=[],R=[];for(let I=0;I<e;I++)P[I]=0,T[I]=0,R[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:T,attributeDivisors:R,object:y,attributes:{},index:null}}function p(y,P,T,R){let I=r.attributes,O=P.attributes,F=0,z=T.getAttributes();for(let N in z)if(z[N].location>=0){let G=I[N],X=O[N];if(X===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(X=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(X=y.instanceColor)),G===void 0||G.attribute!==X||X&&G.data!==X.data)return!0;F++}return r.attributesNum!==F||r.index!==R}function g(y,P,T,R){let I={},O=P.attributes,F=0,z=T.getAttributes();for(let N in z)if(z[N].location>=0){let G=O[N];G===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(G=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(G=y.instanceColor));let X={};X.attribute=G,G&&G.data&&(X.data=G.data),I[N]=X,F++}r.attributes=I,r.attributesNum=F,r.index=R}function _(){let y=r.newAttributes;for(let P=0,T=y.length;P<T;P++)y[P]=0}function m(y){u(y,0)}function u(y,P){let T=r.newAttributes,R=r.enabledAttributes,I=r.attributeDivisors;T[y]=1,R[y]===0&&(i.enableVertexAttribArray(y),R[y]=1),I[y]!==P&&(i.vertexAttribDivisor(y,P),I[y]=P)}function b(){let y=r.newAttributes,P=r.enabledAttributes;for(let T=0,R=P.length;T<R;T++)P[T]!==y[T]&&(i.disableVertexAttribArray(T),P[T]=0)}function M(y,P,T,R,I,O,F){F===!0?i.vertexAttribIPointer(y,P,T,I,O):i.vertexAttribPointer(y,P,T,R,I,O)}function x(y,P,T,R){_();let I=R.attributes,O=T.getAttributes(),F=P.defaultAttributeValues;for(let z in O){let N=O[z];if(N.location>=0){let U=I[z];if(U===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(U=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(U=y.instanceColor)),U!==void 0){let G=U.normalized,X=U.itemSize,K=t.get(U);if(K===void 0)continue;let st=K.buffer,B=K.type,W=K.bytesPerElement,$=B===i.INT||B===i.UNSIGNED_INT||U.gpuType===jc;if(U.isInterleavedBufferAttribute){let et=U.data,at=et.stride,ot=U.offset;if(et.isInstancedInterleavedBuffer){for(let ht=0;ht<N.locationSize;ht++)u(N.location+ht,et.meshPerAttribute);y.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let ht=0;ht<N.locationSize;ht++)m(N.location+ht);i.bindBuffer(i.ARRAY_BUFFER,st);for(let ht=0;ht<N.locationSize;ht++)M(N.location+ht,X/N.locationSize,B,G,at*W,(ot+X/N.locationSize*ht)*W,$)}else{if(U.isInstancedBufferAttribute){for(let et=0;et<N.locationSize;et++)u(N.location+et,U.meshPerAttribute);y.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let et=0;et<N.locationSize;et++)m(N.location+et);i.bindBuffer(i.ARRAY_BUFFER,st);for(let et=0;et<N.locationSize;et++)M(N.location+et,X/N.locationSize,B,G,X*W,X/N.locationSize*et*W,$)}}else if(F!==void 0){let G=F[z];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(N.location,G);break;case 3:i.vertexAttrib3fv(N.location,G);break;case 4:i.vertexAttrib4fv(N.location,G);break;default:i.vertexAttrib1fv(N.location,G)}}}}b()}function E(){A();for(let y in n){let P=n[y];for(let T in P){let R=P[T];for(let I in R)h(R[I].object),delete R[I];delete P[T]}delete n[y]}}function S(y){if(n[y.id]===void 0)return;let P=n[y.id];for(let T in P){let R=P[T];for(let I in R)h(R[I].object),delete R[I];delete P[T]}delete n[y.id]}function C(y){for(let P in n){let T=n[P];if(T[y.id]===void 0)continue;let R=T[y.id];for(let I in R)h(R[I].object),delete R[I];delete T[y.id]}}function A(){v(),o=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:v,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function j0(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];e.update(p,n,1)}function c(l,h,d,f){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*f[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Q0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==bn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let A=C===hr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Kn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Dn&&!A)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:E,maxSamples:S}}function tg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Zn,a=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,p){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,u=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let b=r?0:n,M=b*4,x=u.clippingState||null;c.value=x,x=h(g,f,M,p);for(let E=0;E!==M;++E)x[E]=e[E];u.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,p,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let u=p+_*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<u)&&(m=new Float32Array(u));for(let M=0,x=p;M!==_;++M,x+=4)o.copy(d[M]).applyMatrix4(b,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function eg(i){let t=new WeakMap;function e(o,a){return a===Ba?o.mapping=bs:a===ka&&(o.mapping=Ss),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ba||a===ka)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Mc(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}function ng(i){let t=[],e=[],n=[],s=i,r=i-gs+1+wh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-gs?c=wh[o-i+gs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,_=3,m=2,u=1,b=new Float32Array(_*g*p),M=new Float32Array(m*g*p),x=new Float32Array(u*g*p);for(let S=0;S<p;S++){let C=S%3*2/3-1,A=S>2?0:-1,v=[C,A,0,C+2/3,A,0,C+2/3,A+1,0,C,A,0,C+2/3,A+1,0,C,A+1,0];b.set(v,_*g*S),M.set(f,m*g*S);let y=[S,S,S,S,S,S];x.set(y,u*g*S)}let E=new Le;E.setAttribute("position",new sn(b,_)),E.setAttribute("uv",new sn(M,m)),E.setAttribute("faceIndex",new sn(x,u)),t.push(E),s>gs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ah(i,t,e){let n=new Sn(i,t,e);return n.texture.mapping=Eo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Yr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function ig(i,t,e){let n=new Float32Array(ki),s=new k(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:rl(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Ch(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rl(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Rh(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function rl(){return`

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
	`}function sg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ba||c===ka,h=c===bs||c===Ss;if(l||h){let d=t.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new mo(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new mo(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function rg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&tr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function og(i,t,e,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let m=0,u=_.length;m<u;m++)t.remove(_[m])}f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(d){let f=d.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let p=d.morphAttributes;for(let g in p){let _=p[g];for(let m=0,u=_.length;m<u;m++)t.update(_[m],i.ARRAY_BUFFER)}}function l(d){let f=[],p=d.index,g=d.attributes.position,_=0;if(p!==null){let b=p.array;_=p.version;for(let M=0,x=b.length;M<x;M+=3){let E=b[M+0],S=b[M+1],C=b[M+2];f.push(E,S,S,C,C,E)}}else if(g!==void 0){let b=g.array;_=g.version;for(let M=0,x=b.length/3-1;M<x;M+=3){let E=M+0,S=M+1,C=M+2;f.push(E,S,S,C,C,E)}}else return;let m=new(hu(f)?ho:lo)(f,1);m.version=_;let u=r.get(d);u&&t.remove(u),r.set(d,m)}function h(d){let f=r.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function ag(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*o,g),e.update(p,n,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];e.update(m,n,1)}function d(f,p,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)l(f[u]/o,p[u],_[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,_,0,g);let u=0;for(let b=0;b<g;b++)u+=p[b]*_[b];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function cg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function lg(i,t,e){let n=new WeakMap,s=new _e;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let v=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;p===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let x=a.attributes.position.count*M,E=1;x>t.maxTextureSize&&(E=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let S=new Float32Array(x*E*4*d),C=new ao(S,x,E,d);C.type=Dn,C.needsUpdate=!0;let A=M*4;for(let y=0;y<d;y++){let P=m[y],T=u[y],R=b[y],I=x*E*4*y;for(let O=0;O<P.count;O++){let F=O*A;p===!0&&(s.fromBufferAttribute(P,O),S[I+F+0]=s.x,S[I+F+1]=s.y,S[I+F+2]=s.z,S[I+F+3]=0),g===!0&&(s.fromBufferAttribute(T,O),S[I+F+4]=s.x,S[I+F+5]=s.y,S[I+F+6]=s.z,S[I+F+7]=0),_===!0&&(s.fromBufferAttribute(R,O),S[I+F+8]=s.x,S[I+F+9]=s.y,S[I+F+10]=s.z,S[I+F+11]=R.itemSize===4?s.w:1)}}f={count:d,texture:C,size:new It(x,E)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function hg(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}function Ds(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ih[s];if(r===void 0&&(r=new Float32Array(s),Ih[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Se(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function we(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Co(i,t){let e=Lh[t];e===void 0&&(e=new Int32Array(t),Lh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ug(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2fv(this.addr,t),we(e,t)}}function fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Se(e,t))return;i.uniform3fv(this.addr,t),we(e,t)}}function pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4fv(this.addr,t),we(e,t)}}function mg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),we(e,t)}else{if(Se(e,n))return;Nh.set(n),i.uniformMatrix2fv(this.addr,!1,Nh),we(e,n)}}function gg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),we(e,t)}else{if(Se(e,n))return;Uh.set(n),i.uniformMatrix3fv(this.addr,!1,Uh),we(e,n)}}function xg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),we(e,t)}else{if(Se(e,n))return;Dh.set(n),i.uniformMatrix4fv(this.addr,!1,Dh),we(e,n)}}function vg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function _g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2iv(this.addr,t),we(e,t)}}function yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3iv(this.addr,t),we(e,t)}}function Mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4iv(this.addr,t),we(e,t)}}function bg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2uiv(this.addr,t),we(e,t)}}function wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3uiv(this.addr,t),we(e,t)}}function Tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4uiv(this.addr,t),we(e,t)}}function Eg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ph.compareFunction=lu,r=Ph):r=pu,e.setTexture2D(t||r,s)}function Ag(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gu,s)}function Cg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||xu,s)}function Rg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||mu,s)}function Pg(i){switch(i){case 5126:return ug;case 35664:return dg;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return xg;case 5124:case 35670:return vg;case 35667:case 35671:return _g;case 35668:case 35672:return yg;case 35669:case 35673:return Mg;case 5125:return bg;case 36294:return Sg;case 36295:return wg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Rg}}function Ig(i,t){i.uniform1fv(this.addr,t)}function Lg(i,t){let e=Ds(t,this.size,2);i.uniform2fv(this.addr,e)}function Dg(i,t){let e=Ds(t,this.size,3);i.uniform3fv(this.addr,e)}function Ug(i,t){let e=Ds(t,this.size,4);i.uniform4fv(this.addr,e)}function Ng(i,t){let e=Ds(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Fg(i,t){let e=Ds(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Og(i,t){let e=Ds(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function zg(i,t){i.uniform1iv(this.addr,t)}function Bg(i,t){i.uniform2iv(this.addr,t)}function kg(i,t){i.uniform3iv(this.addr,t)}function Vg(i,t){i.uniform4iv(this.addr,t)}function Gg(i,t){i.uniform1uiv(this.addr,t)}function Hg(i,t){i.uniform2uiv(this.addr,t)}function Wg(i,t){i.uniform3uiv(this.addr,t)}function Xg(i,t){i.uniform4uiv(this.addr,t)}function qg(i,t,e){let n=this.cache,s=t.length,r=Co(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||pu,r[o])}function Yg(i,t,e){let n=this.cache,s=t.length,r=Co(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||gu,r[o])}function Zg(i,t,e){let n=this.cache,s=t.length,r=Co(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||xu,r[o])}function $g(i,t,e){let n=this.cache,s=t.length,r=Co(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||mu,r[o])}function Jg(i){switch(i){case 5126:return Ig;case 35664:return Lg;case 35665:return Dg;case 35666:return Ug;case 35674:return Ng;case 35675:return Fg;case 35676:return Og;case 5124:case 35670:return zg;case 35667:case 35671:return Bg;case 35668:case 35672:return kg;case 35669:case 35673:return Vg;case 5125:return Gg;case 36294:return Hg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return $g}}function Fh(i,t){i.seq.push(t),i.map[t.id]=t}function Kg(i,t,e){let n=i.name,s=n.length;for(Aa.lastIndex=0;;){let r=Aa.exec(n),o=Aa.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Fh(e,l===void 0?new Sc(a,i,t):new wc(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Tc(a),Fh(e,d)),e=d}}}function Oh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function t1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function e1(i){jt._getMatrix(zh,jt.workingColorSpace,i);let t=`mat3( ${zh.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(i)){case Ao:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Bh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+t1(i.getShaderSource(t),o)}else return s}function n1(i,t){let e=e1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function i1(i,t){let e;switch(t){case Af:e="Linear";break;case Cf:e="Reinhard";break;case Rf:e="Cineon";break;case Pf:e="ACESFilmic";break;case Lf:e="AgX";break;case Df:e="Neutral";break;case If:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function s1(){jt.getLuminanceCoefficients(Zr);let i=Zr.x.toFixed(4),t=Zr.y.toFixed(4),e=Zr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function r1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(er).join(`
`)}function o1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function a1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function er(i){return i!==""}function kh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Ec(i){return i.replace(c1,h1)}function h1(i,t){let e=Zt[t];if(e===void 0){let n=l1.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ec(e)}function Gh(i){return i.replace(u1,d1)}function d1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function f1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Kh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===of?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Yn&&(t="SHADOWMAP_TYPE_VSM"),t}function p1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case bs:case Ss:t="ENVMAP_TYPE_CUBE";break;case Eo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function m1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ss&&(t="ENVMAP_MODE_REFRACTION"),t}function g1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case jh:t="ENVMAP_BLENDING_MULTIPLY";break;case Tf:t="ENVMAP_BLENDING_MIX";break;case Ef:t="ENVMAP_BLENDING_ADD";break}return t}function x1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function v1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=f1(e),l=p1(e),h=m1(e),d=g1(e),f=x1(e),p=r1(e),g=o1(r),_=s.createProgram(),m,u,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(er).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(er).join(`
`),u.length>0&&(u+=`
`)):(m=[Hh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(er).join(`
`),u=[Hh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gi?"#define TONE_MAPPING":"",e.toneMapping!==gi?Zt.tonemapping_pars_fragment:"",e.toneMapping!==gi?i1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,n1("linearToOutputTexel",e.outputColorSpace),s1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(er).join(`
`)),o=Ec(o),o=kh(o,e),o=Vh(o,e),a=Ec(a),a=kh(a,e),a=Vh(a,e),o=Gh(o),a=Gh(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let M=b+m+o,x=b+u+a,E=Oh(s,s.VERTEX_SHADER,M),S=Oh(s,s.FRAGMENT_SHADER,x);s.attachShader(_,E),s.attachShader(_,S),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(P){if(i.debug.checkShaderErrors){let T=s.getProgramInfoLog(_).trim(),R=s.getShaderInfoLog(E).trim(),I=s.getShaderInfoLog(S).trim(),O=!0,F=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,S);else{let z=Bh(s,E,"vertex"),N=Bh(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+T+`
`+z+`
`+N)}else T!==""?console.warn("THREE.WebGLProgram: Program Info Log:",T):(R===""||I==="")&&(F=!1);F&&(P.diagnostics={runnable:O,programLog:T,vertexShader:{log:R,prefix:m},fragmentShader:{log:I,prefix:u}})}s.deleteShader(E),s.deleteShader(S),A=new ys(s,_),v=a1(s,_)}let A;this.getUniforms=function(){return A===void 0&&C(this),A};let v;this.getAttributes=function(){return v===void 0&&C(this),v};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,jg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=S,this}function y1(i,t,e,n,s,r,o){let a=new co,c=new Ac,l=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,y,P,T,R){let I=T.fog,O=R.geometry,F=v.isMeshStandardMaterial?T.environment:null,z=(v.isMeshStandardMaterial?e:t).get(v.envMap||F),N=z&&z.mapping===Eo?z.image.height:null,U=g[v.type];v.precision!==null&&(p=s.getMaxPrecision(v.precision),p!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));let G=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,X=G!==void 0?G.length:0,K=0;O.morphAttributes.position!==void 0&&(K=1),O.morphAttributes.normal!==void 0&&(K=2),O.morphAttributes.color!==void 0&&(K=3);let st,B,W,$;if(U){let Qt=In[U];st=Qt.vertexShader,B=Qt.fragmentShader}else st=v.vertexShader,B=v.fragmentShader,c.update(v),W=c.getVertexShaderID(v),$=c.getFragmentShaderID(v);let et=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),ot=R.isInstancedMesh===!0,ht=R.isBatchedMesh===!0,_t=!!v.map,lt=!!v.matcap,vt=!!z,V=!!v.aoMap,kt=!!v.lightMap,Mt=!!v.bumpMap,Pt=!!v.normalMap,yt=!!v.displacementMap,Ot=!!v.emissiveMap,Tt=!!v.metalnessMap,D=!!v.roughnessMap,w=v.anisotropy>0,Y=v.clearcoat>0,nt=v.dispersion>0,it=v.iridescence>0,j=v.sheen>0,ut=v.transmission>0,mt=w&&!!v.anisotropyMap,gt=Y&&!!v.clearcoatMap,Bt=Y&&!!v.clearcoatNormalMap,dt=Y&&!!v.clearcoatRoughnessMap,bt=it&&!!v.iridescenceMap,Lt=it&&!!v.iridescenceThicknessMap,Nt=j&&!!v.sheenColorMap,Et=j&&!!v.sheenRoughnessMap,Gt=!!v.specularMap,Dt=!!v.specularColorMap,Vt=!!v.specularIntensityMap,H=ut&&!!v.transmissionMap,pt=ut&&!!v.thicknessMap,rt=!!v.gradientMap,ct=!!v.alphaMap,At=v.alphaTest>0,Ct=!!v.alphaHash,Ht=!!v.extensions,de=gi;v.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(de=i.toneMapping);let Ee={shaderID:U,shaderType:v.type,shaderName:v.name,vertexShader:st,fragmentShader:B,defines:v.defines,customVertexShaderID:W,customFragmentShaderID:$,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:ht,batchingColor:ht&&R._colorsTexture!==null,instancing:ot,instancingColor:ot&&R.instanceColor!==null,instancingMorph:ot&&R.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Ls,alphaToCoverage:!!v.alphaToCoverage,map:_t,matcap:lt,envMap:vt,envMapMode:vt&&z.mapping,envMapCubeUVHeight:N,aoMap:V,lightMap:kt,bumpMap:Mt,normalMap:Pt,displacementMap:f&&yt,emissiveMap:Ot,normalMapObjectSpace:Pt&&v.normalMapType===zf,normalMapTangentSpace:Pt&&v.normalMapType===Of,metalnessMap:Tt,roughnessMap:D,anisotropy:w,anisotropyMap:mt,clearcoat:Y,clearcoatMap:gt,clearcoatNormalMap:Bt,clearcoatRoughnessMap:dt,dispersion:nt,iridescence:it,iridescenceMap:bt,iridescenceThicknessMap:Lt,sheen:j,sheenColorMap:Nt,sheenRoughnessMap:Et,specularMap:Gt,specularColorMap:Dt,specularIntensityMap:Vt,transmission:ut,transmissionMap:H,thicknessMap:pt,gradientMap:rt,opaque:v.transparent===!1&&v.blending===xs&&v.alphaToCoverage===!1,alphaMap:ct,alphaTest:At,alphaHash:Ct,combine:v.combine,mapUv:_t&&_(v.map.channel),aoMapUv:V&&_(v.aoMap.channel),lightMapUv:kt&&_(v.lightMap.channel),bumpMapUv:Mt&&_(v.bumpMap.channel),normalMapUv:Pt&&_(v.normalMap.channel),displacementMapUv:yt&&_(v.displacementMap.channel),emissiveMapUv:Ot&&_(v.emissiveMap.channel),metalnessMapUv:Tt&&_(v.metalnessMap.channel),roughnessMapUv:D&&_(v.roughnessMap.channel),anisotropyMapUv:mt&&_(v.anisotropyMap.channel),clearcoatMapUv:gt&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:Bt&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:Et&&_(v.sheenRoughnessMap.channel),specularMapUv:Gt&&_(v.specularMap.channel),specularColorMapUv:Dt&&_(v.specularColorMap.channel),specularIntensityMapUv:Vt&&_(v.specularIntensityMap.channel),transmissionMapUv:H&&_(v.transmissionMap.channel),thicknessMapUv:pt&&_(v.thicknessMap.channel),alphaMapUv:ct&&_(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Pt||w),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!O.attributes.uv&&(_t||ct),fog:!!I,useFog:v.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:at,skinning:R.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:K,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:_t&&v.map.isVideoTexture===!0&&jt.getTransfer(v.map.colorSpace)===se,decodeVideoTextureEmissive:Ot&&v.emissiveMap.isVideoTexture===!0&&jt.getTransfer(v.emissiveMap.colorSpace)===se,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Mn,flipSided:v.side===Ye,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ht&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&v.extensions.multiDraw===!0||ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ee.vertexUv1s=l.has(1),Ee.vertexUv2s=l.has(2),Ee.vertexUv3s=l.has(3),l.clear(),Ee}function u(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)y.push(P),y.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(b(y,v),M(y,v),y.push(i.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function b(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function M(v,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),v.push(a.mask)}function x(v){let y=g[v.type],P;if(y){let T=In[y];P=hp.clone(T.uniforms)}else P=v.uniforms;return P}function E(v,y){let P;for(let T=0,R=h.length;T<R;T++){let I=h[T];if(I.cacheKey===y){P=I,++P.usedTimes;break}}return P===void 0&&(P=new v1(i,y,v,r),h.push(P)),P}function S(v){if(--v.usedTimes===0){let y=h.indexOf(v);h[y]=h[h.length-1],h.pop(),v.destroy()}}function C(v){c.remove(v)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:x,acquireProgram:E,releaseProgram:S,releaseShaderCache:C,programs:h,dispose:A}}function M1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function b1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Wh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Xh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,f,p,g,_,m){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},i[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=p,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=_,u.group=m),t++,u}function a(d,f,p,g,_,m){let u=o(d,f,p,g,_,m);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):e.push(u)}function c(d,f,p,g,_,m){let u=o(d,f,p,g,_,m);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):e.unshift(u)}function l(d,f){e.length>1&&e.sort(d||b1),n.length>1&&n.sort(f||Wh),s.length>1&&s.sort(f||Wh)}function h(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function S1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Xh,i.set(n,[o])):s>=r.length?(o=new Xh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function w1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new ie};break;case"SpotLight":e={position:new k,direction:new k,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function T1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function A1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function C1(i){let t=new w1,e=T1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);let s=new k,r=new xe,o=new xe;function a(l){let h=0,d=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let p=0,g=0,_=0,m=0,u=0,b=0,M=0,x=0,E=0,S=0,C=0;l.sort(A1);for(let v=0,y=l.length;v<y;v++){let P=l[v],T=P.color,R=P.intensity,I=P.distance,O=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=T.r*R,d+=T.g*R,f+=T.b*R;else if(P.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(P.sh.coefficients[F],R);C++}else if(P.isDirectionalLight){let F=t.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,N=e.get(P);N.shadowIntensity=z.intensity,N.shadowBias=z.bias,N.shadowNormalBias=z.normalBias,N.shadowRadius=z.radius,N.shadowMapSize=z.mapSize,n.directionalShadow[p]=N,n.directionalShadowMap[p]=O,n.directionalShadowMatrix[p]=P.shadow.matrix,b++}n.directional[p]=F,p++}else if(P.isSpotLight){let F=t.get(P);F.position.setFromMatrixPosition(P.matrixWorld),F.color.copy(T).multiplyScalar(R),F.distance=I,F.coneCos=Math.cos(P.angle),F.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),F.decay=P.decay,n.spot[_]=F;let z=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,z.updateMatrices(P),P.castShadow&&S++),n.spotLightMatrix[_]=z.matrix,P.castShadow){let N=e.get(P);N.shadowIntensity=z.intensity,N.shadowBias=z.bias,N.shadowNormalBias=z.normalBias,N.shadowRadius=z.radius,N.shadowMapSize=z.mapSize,n.spotShadow[_]=N,n.spotShadowMap[_]=O,x++}_++}else if(P.isRectAreaLight){let F=t.get(P);F.color.copy(T).multiplyScalar(R),F.halfWidth.set(P.width*.5,0,0),F.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=F,m++}else if(P.isPointLight){let F=t.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),F.distance=P.distance,F.decay=P.decay,P.castShadow){let z=P.shadow,N=e.get(P);N.shadowIntensity=z.intensity,N.shadowBias=z.bias,N.shadowNormalBias=z.normalBias,N.shadowRadius=z.radius,N.shadowMapSize=z.mapSize,N.shadowCameraNear=z.camera.near,N.shadowCameraFar=z.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=P.shadow.matrix,M++}n.point[g]=F,g++}else if(P.isHemisphereLight){let F=t.get(P);F.skyColor.copy(P.color).multiplyScalar(R),F.groundColor.copy(P.groundColor).multiplyScalar(R),n.hemi[u]=F,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==p||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==m||A.hemiLength!==u||A.numDirectionalShadows!==b||A.numPointShadows!==M||A.numSpotShadows!==x||A.numSpotMaps!==E||A.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+E-S,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=C,A.directionalLength=p,A.pointLength=g,A.spotLength=_,A.rectAreaLength=m,A.hemiLength=u,A.numDirectionalShadows=b,A.numPointShadows=M,A.numSpotShadows=x,A.numSpotMaps=E,A.numLightProbes=C,n.version=E1++)}function c(l,h){let d=0,f=0,p=0,g=0,_=0,m=h.matrixWorldInverse;for(let u=0,b=l.length;u<b;u++){let M=l[u];if(M.isDirectionalLight){let x=n.directional[d];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(M.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function qh(i){let t=new C1(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function R1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new qh(i),t.set(s,[a])):r>=o.length?(a=new qh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function L1(i,t,e){let n=new po,s=new It,r=new It,o=new _e,a=new Rc({depthPacking:Ff}),c=new Pc,l={},h=e.maxTextureSize,d={[Ie]:Ye,[Ye]:Ie,[Mn]:Mn},f=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:P1,fragmentShader:I1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Le;g.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ge(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kh;let u=this.type;this.render=function(S,C,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let v=i.getRenderTarget(),y=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),T=i.state;T.setBlending(mi),T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);let R=u!==Yn&&this.type===Yn,I=u===Yn&&this.type!==Yn;for(let O=0,F=S.length;O<F;O++){let z=S[O],N=z.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let U=N.getFrameExtents();if(s.multiply(U),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/U.x),s.x=r.x*U.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/U.y),s.y=r.y*U.y,N.mapSize.y=r.y)),N.map===null||R===!0||I===!0){let X=this.type!==Yn?{minFilter:nn,magFilter:nn}:{};N.map!==null&&N.map.dispose(),N.map=new Sn(s.x,s.y,X),N.map.texture.name=z.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();let G=N.getViewportCount();for(let X=0;X<G;X++){let K=N.getViewport(X);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),T.viewport(o),N.updateMatrices(z,X),n=N.getFrustum(),x(C,A,N.camera,z,this.type)}N.isPointLightShadow!==!0&&this.type===Yn&&b(N,A),N.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(v,y,P)};function b(S,C){let A=t.update(_);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Sn(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(C,null,A,f,_,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(C,null,A,p,_,null)}function M(S,C,A,v){let y=null,P=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)y=P;else if(y=A.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let T=y.uuid,R=C.uuid,I=l[T];I===void 0&&(I={},l[T]=I);let O=I[R];O===void 0&&(O=y.clone(),I[R]=O,C.addEventListener("dispose",E)),y=O}if(y.visible=C.visible,y.wireframe=C.wireframe,v===Yn?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:d[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let T=i.properties.get(y);T.light=A}return y}function x(S,C,A,v,y){if(S.visible===!1)return;if(S.layers.test(C.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&y===Yn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let R=t.update(S),I=S.material;if(Array.isArray(I)){let O=R.groups;for(let F=0,z=O.length;F<z;F++){let N=O[F],U=I[N.materialIndex];if(U&&U.visible){let G=M(S,U,v,y);S.onBeforeShadow(i,S,C,A,R,G,N),i.renderBufferDirect(A,null,R,G,S,N),S.onAfterShadow(i,S,C,A,R,G,N)}}}else if(I.visible){let O=M(S,I,v,y);S.onBeforeShadow(i,S,C,A,R,O,null),i.renderBufferDirect(A,null,R,O,S,null),S.onAfterShadow(i,S,C,A,R,O,null)}}let T=S.children;for(let R=0,I=T.length;R<I;R++)x(T[R],C,A,v,y)}function E(S){S.target.removeEventListener("dispose",E);for(let A in l){let v=l[A],y=S.target.uuid;y in v&&(v[y].dispose(),delete v[y])}}}function U1(i,t){function e(){let H=!1,pt=new _e,rt=null,ct=new _e(0,0,0,0);return{setMask:function(At){rt!==At&&!H&&(i.colorMask(At,At,At,At),rt=At)},setLocked:function(At){H=At},setClear:function(At,Ct,Ht,de,Ee){Ee===!0&&(At*=de,Ct*=de,Ht*=de),pt.set(At,Ct,Ht,de),ct.equals(pt)===!1&&(i.clearColor(At,Ct,Ht,de),ct.copy(pt))},reset:function(){H=!1,rt=null,ct.set(-1,0,0,0)}}}function n(){let H=!1,pt=!1,rt=null,ct=null,At=null;return{setReversed:function(Ct){if(pt!==Ct){let Ht=t.get("EXT_clip_control");pt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);let de=At;At=null,this.setClear(de)}pt=Ct},getReversed:function(){return pt},setTest:function(Ct){Ct?et(i.DEPTH_TEST):at(i.DEPTH_TEST)},setMask:function(Ct){rt!==Ct&&!H&&(i.depthMask(Ct),rt=Ct)},setFunc:function(Ct){if(pt&&(Ct=D1[Ct]),ct!==Ct){switch(Ct){case Da:i.depthFunc(i.NEVER);break;case Ua:i.depthFunc(i.ALWAYS);break;case rr:i.depthFunc(i.LESS);break;case Ms:i.depthFunc(i.LEQUAL);break;case Na:i.depthFunc(i.EQUAL);break;case Fa:i.depthFunc(i.GEQUAL);break;case Oa:i.depthFunc(i.GREATER);break;case za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=Ct}},setLocked:function(Ct){H=Ct},setClear:function(Ct){At!==Ct&&(pt&&(Ct=1-Ct),i.clearDepth(Ct),At=Ct)},reset:function(){H=!1,rt=null,ct=null,At=null,pt=!1}}}function s(){let H=!1,pt=null,rt=null,ct=null,At=null,Ct=null,Ht=null,de=null,Ee=null;return{setTest:function(Qt){H||(Qt?et(i.STENCIL_TEST):at(i.STENCIL_TEST))},setMask:function(Qt){pt!==Qt&&!H&&(i.stencilMask(Qt),pt=Qt)},setFunc:function(Qt,Ve,on){(rt!==Qt||ct!==Ve||At!==on)&&(i.stencilFunc(Qt,Ve,on),rt=Qt,ct=Ve,At=on)},setOp:function(Qt,Ve,on){(Ct!==Qt||Ht!==Ve||de!==on)&&(i.stencilOp(Qt,Ve,on),Ct=Qt,Ht=Ve,de=on)},setLocked:function(Qt){H=Qt},setClear:function(Qt){Ee!==Qt&&(i.clearStencil(Qt),Ee=Qt)},reset:function(){H=!1,pt=null,rt=null,ct=null,At=null,Ct=null,Ht=null,de=null,Ee=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},d={},f=new WeakMap,p=[],g=null,_=!1,m=null,u=null,b=null,M=null,x=null,E=null,S=null,C=new ie(0,0,0),A=0,v=!1,y=null,P=null,T=null,R=null,I=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,z=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(N)[1]),F=z>=1):N.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),F=z>=2);let U=null,G={},X=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),st=new _e().fromArray(X),B=new _e().fromArray(K);function W(H,pt,rt,ct){let At=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(H,Ct),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<rt;Ht++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(pt+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return Ct}let $={};$[i.TEXTURE_2D]=W(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=W(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=W(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=W(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),et(i.DEPTH_TEST),o.setFunc(Ms),Mt(!1),Pt(Zl),et(i.CULL_FACE),V(mi);function et(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function at(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function ot(H,pt){return d[H]!==pt?(i.bindFramebuffer(H,pt),d[H]=pt,H===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=pt),H===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function ht(H,pt){let rt=p,ct=!1;if(H){rt=f.get(pt),rt===void 0&&(rt=[],f.set(pt,rt));let At=H.textures;if(rt.length!==At.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,Ht=At.length;Ct<Ht;Ct++)rt[Ct]=i.COLOR_ATTACHMENT0+Ct;rt.length=At.length,ct=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,ct=!0);ct&&i.drawBuffers(rt)}function _t(H){return g!==H?(i.useProgram(H),g=H,!0):!1}let lt={[zi]:i.FUNC_ADD,[cf]:i.FUNC_SUBTRACT,[lf]:i.FUNC_REVERSE_SUBTRACT};lt[hf]=i.MIN,lt[uf]=i.MAX;let vt={[df]:i.ZERO,[ff]:i.ONE,[pf]:i.SRC_COLOR,[Ia]:i.SRC_ALPHA,[yf]:i.SRC_ALPHA_SATURATE,[vf]:i.DST_COLOR,[gf]:i.DST_ALPHA,[mf]:i.ONE_MINUS_SRC_COLOR,[La]:i.ONE_MINUS_SRC_ALPHA,[_f]:i.ONE_MINUS_DST_COLOR,[xf]:i.ONE_MINUS_DST_ALPHA,[Mf]:i.CONSTANT_COLOR,[bf]:i.ONE_MINUS_CONSTANT_COLOR,[Sf]:i.CONSTANT_ALPHA,[wf]:i.ONE_MINUS_CONSTANT_ALPHA};function V(H,pt,rt,ct,At,Ct,Ht,de,Ee,Qt){if(H===mi){_===!0&&(at(i.BLEND),_=!1);return}if(_===!1&&(et(i.BLEND),_=!0),H!==af){if(H!==m||Qt!==v){if((u!==zi||x!==zi)&&(i.blendEquation(i.FUNC_ADD),u=zi,x=zi),Qt)switch(H){case xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $l:i.blendFunc(i.ONE,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $l:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}b=null,M=null,E=null,S=null,C.set(0,0,0),A=0,m=H,v=Qt}return}At=At||pt,Ct=Ct||rt,Ht=Ht||ct,(pt!==u||At!==x)&&(i.blendEquationSeparate(lt[pt],lt[At]),u=pt,x=At),(rt!==b||ct!==M||Ct!==E||Ht!==S)&&(i.blendFuncSeparate(vt[rt],vt[ct],vt[Ct],vt[Ht]),b=rt,M=ct,E=Ct,S=Ht),(de.equals(C)===!1||Ee!==A)&&(i.blendColor(de.r,de.g,de.b,Ee),C.copy(de),A=Ee),m=H,v=!1}function kt(H,pt){H.side===Mn?at(i.CULL_FACE):et(i.CULL_FACE);let rt=H.side===Ye;pt&&(rt=!rt),Mt(rt),H.blending===xs&&H.transparent===!1?V(mi):V(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let ct=H.stencilWrite;a.setTest(ct),ct&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ot(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):at(i.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(H){y!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),y=H)}function Pt(H){H!==sf?(et(i.CULL_FACE),H!==P&&(H===Zl?i.cullFace(i.BACK):H===rf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):at(i.CULL_FACE),P=H}function yt(H){H!==T&&(F&&i.lineWidth(H),T=H)}function Ot(H,pt,rt){H?(et(i.POLYGON_OFFSET_FILL),(R!==pt||I!==rt)&&(i.polygonOffset(pt,rt),R=pt,I=rt)):at(i.POLYGON_OFFSET_FILL)}function Tt(H){H?et(i.SCISSOR_TEST):at(i.SCISSOR_TEST)}function D(H){H===void 0&&(H=i.TEXTURE0+O-1),U!==H&&(i.activeTexture(H),U=H)}function w(H,pt,rt){rt===void 0&&(U===null?rt=i.TEXTURE0+O-1:rt=U);let ct=G[rt];ct===void 0&&(ct={type:void 0,texture:void 0},G[rt]=ct),(ct.type!==H||ct.texture!==pt)&&(U!==rt&&(i.activeTexture(rt),U=rt),i.bindTexture(H,pt||$[H]),ct.type=H,ct.texture=pt)}function Y(){let H=G[U];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function nt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function j(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ut(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function mt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function gt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Bt(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function dt(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function bt(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Lt(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Nt(H){st.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),st.copy(H))}function Et(H){B.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),B.copy(H))}function Gt(H,pt){let rt=l.get(pt);rt===void 0&&(rt=new WeakMap,l.set(pt,rt));let ct=rt.get(H);ct===void 0&&(ct=i.getUniformBlockIndex(pt,H.name),rt.set(H,ct))}function Dt(H,pt){let ct=l.get(pt).get(H);c.get(pt)!==ct&&(i.uniformBlockBinding(pt,ct,H.__bindingPointIndex),c.set(pt,ct))}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},U=null,G={},d={},f=new WeakMap,p=[],g=null,_=!1,m=null,u=null,b=null,M=null,x=null,E=null,S=null,C=new ie(0,0,0),A=0,v=!1,y=null,P=null,T=null,R=null,I=null,st.set(0,0,i.canvas.width,i.canvas.height),B.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:et,disable:at,bindFramebuffer:ot,drawBuffers:ht,useProgram:_t,setBlending:V,setMaterial:kt,setFlipSided:Mt,setCullFace:Pt,setLineWidth:yt,setPolygonOffset:Ot,setScissorTest:Tt,activeTexture:D,bindTexture:w,unbindTexture:Y,compressedTexImage2D:nt,compressedTexImage3D:it,texImage2D:bt,texImage3D:Lt,updateUBOMapping:Gt,uniformBlockBinding:Dt,texStorage2D:Bt,texStorage3D:dt,texSubImage2D:j,texSubImage3D:ut,compressedTexSubImage2D:mt,compressedTexSubImage3D:gt,scissor:Nt,viewport:Et,reset:Vt}}function Yh(i,t,e,n){let s=N1(n);switch(e){case iu:return i*t;case ru:return i*t;case ou:return i*t*2;case el:return i*t/s.components*s.byteLength;case nl:return i*t/s.components*s.byteLength;case au:return i*t*2/s.components*s.byteLength;case il:return i*t*2/s.components*s.byteLength;case su:return i*t*3/s.components*s.byteLength;case bn:return i*t*4/s.components*s.byteLength;case sl:return i*t*4/s.components*s.byteLength;case jr:case Qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case to:case eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ha:case Xa:return Math.max(i,16)*Math.max(t,8)/4;case Ga:case Wa:return Math.max(i,8)*Math.max(t,8)/2;case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ja:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case tc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ec:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case nc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case rc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case oc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ac:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case cc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case no:case lc:case hc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case cu:case uc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case dc:case fc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function N1(i){switch(i){case Kn:case tu:return{byteLength:1,components:1};case ar:case eu:case hr:return{byteLength:2,components:1};case Qc:case tl:return{byteLength:2,components:4};case Hi:case jc:case Dn:return{byteLength:4,components:1};case nu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function F1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new It,h=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,w){return p?new OffscreenCanvas(D,w):ro("canvas")}function _(D,w,Y){let nt=1,it=Tt(D);if((it.width>Y||it.height>Y)&&(nt=Y/Math.max(it.width,it.height)),nt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let j=Math.floor(nt*it.width),ut=Math.floor(nt*it.height);d===void 0&&(d=g(j,ut));let mt=w?g(j,ut):d;return mt.width=j,mt.height=ut,mt.getContext("2d").drawImage(D,0,0,j,ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+j+"x"+ut+")."),mt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),D;return D}function m(D){return D.generateMipmaps}function u(D){i.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(D,w,Y,nt,it=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let j=w;if(w===i.RED&&(Y===i.FLOAT&&(j=i.R32F),Y===i.HALF_FLOAT&&(j=i.R16F),Y===i.UNSIGNED_BYTE&&(j=i.R8)),w===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(j=i.R8UI),Y===i.UNSIGNED_SHORT&&(j=i.R16UI),Y===i.UNSIGNED_INT&&(j=i.R32UI),Y===i.BYTE&&(j=i.R8I),Y===i.SHORT&&(j=i.R16I),Y===i.INT&&(j=i.R32I)),w===i.RG&&(Y===i.FLOAT&&(j=i.RG32F),Y===i.HALF_FLOAT&&(j=i.RG16F),Y===i.UNSIGNED_BYTE&&(j=i.RG8)),w===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(j=i.RG8UI),Y===i.UNSIGNED_SHORT&&(j=i.RG16UI),Y===i.UNSIGNED_INT&&(j=i.RG32UI),Y===i.BYTE&&(j=i.RG8I),Y===i.SHORT&&(j=i.RG16I),Y===i.INT&&(j=i.RG32I)),w===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(j=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(j=i.RGB16UI),Y===i.UNSIGNED_INT&&(j=i.RGB32UI),Y===i.BYTE&&(j=i.RGB8I),Y===i.SHORT&&(j=i.RGB16I),Y===i.INT&&(j=i.RGB32I)),w===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),Y===i.UNSIGNED_INT&&(j=i.RGBA32UI),Y===i.BYTE&&(j=i.RGBA8I),Y===i.SHORT&&(j=i.RGBA16I),Y===i.INT&&(j=i.RGBA32I)),w===i.RGB&&Y===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),w===i.RGBA){let ut=it?Ao:jt.getTransfer(nt);Y===i.FLOAT&&(j=i.RGBA32F),Y===i.HALF_FLOAT&&(j=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(j=ut===se?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(D,w){let Y;return D?w===null||w===Hi||w===ws?Y=i.DEPTH24_STENCIL8:w===Dn?Y=i.DEPTH32F_STENCIL8:w===ar&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Hi||w===ws?Y=i.DEPTH_COMPONENT24:w===Dn?Y=i.DEPTH_COMPONENT32F:w===ar&&(Y=i.DEPTH_COMPONENT16),Y}function E(D,w){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==nn&&D.minFilter!==Ln?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function S(D){let w=D.target;w.removeEventListener("dispose",S),A(w),w.isVideoTexture&&h.delete(w)}function C(D){let w=D.target;w.removeEventListener("dispose",C),y(w)}function A(D){let w=n.get(D);if(w.__webglInit===void 0)return;let Y=D.source,nt=f.get(Y);if(nt){let it=nt[w.__cacheKey];it.usedTimes--,it.usedTimes===0&&v(D),Object.keys(nt).length===0&&f.delete(Y)}n.remove(D)}function v(D){let w=n.get(D);i.deleteTexture(w.__webglTexture);let Y=D.source,nt=f.get(Y);delete nt[w.__cacheKey],o.memory.textures--}function y(D){let w=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(w.__webglFramebuffer[nt]))for(let it=0;it<w.__webglFramebuffer[nt].length;it++)i.deleteFramebuffer(w.__webglFramebuffer[nt][it]);else i.deleteFramebuffer(w.__webglFramebuffer[nt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[nt])}else{if(Array.isArray(w.__webglFramebuffer))for(let nt=0;nt<w.__webglFramebuffer.length;nt++)i.deleteFramebuffer(w.__webglFramebuffer[nt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let nt=0;nt<w.__webglColorRenderbuffer.length;nt++)w.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[nt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Y=D.textures;for(let nt=0,it=Y.length;nt<it;nt++){let j=n.get(Y[nt]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(Y[nt])}n.remove(D)}let P=0;function T(){P=0}function R(){let D=P;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),P+=1,D}function I(D){let w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function O(D,w){let Y=n.get(D);if(D.isVideoTexture&&yt(D),D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){let nt=D.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(Y,D,w);return}}e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+w)}function F(D,w){let Y=n.get(D);if(D.version>0&&Y.__version!==D.version){B(Y,D,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+w)}function z(D,w){let Y=n.get(D);if(D.version>0&&Y.__version!==D.version){B(Y,D,w);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+w)}function N(D,w){let Y=n.get(D);if(D.version>0&&Y.__version!==D.version){W(Y,D,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+w)}let U={[or]:i.REPEAT,[Vi]:i.CLAMP_TO_EDGE,[Va]:i.MIRRORED_REPEAT},G={[nn]:i.NEAREST,[Uf]:i.NEAREST_MIPMAP_NEAREST,[Cr]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[jo]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},X={[Bf]:i.NEVER,[Xf]:i.ALWAYS,[kf]:i.LESS,[lu]:i.LEQUAL,[Vf]:i.EQUAL,[Wf]:i.GEQUAL,[Gf]:i.GREATER,[Hf]:i.NOTEQUAL};function K(D,w){if(w.type===Dn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Ln||w.magFilter===jo||w.magFilter===Cr||w.magFilter===Gi||w.minFilter===Ln||w.minFilter===jo||w.minFilter===Cr||w.minFilter===Gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,U[w.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,U[w.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,U[w.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,G[w.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,G[w.minFilter]),w.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,X[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===nn||w.minFilter!==Cr&&w.minFilter!==Gi||w.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function st(D,w){let Y=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",S));let nt=w.source,it=f.get(nt);it===void 0&&(it={},f.set(nt,it));let j=I(w);if(j!==D.__cacheKey){it[j]===void 0&&(it[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),it[j].usedTimes++;let ut=it[D.__cacheKey];ut!==void 0&&(it[D.__cacheKey].usedTimes--,ut.usedTimes===0&&v(w)),D.__cacheKey=j,D.__webglTexture=it[j].texture}return Y}function B(D,w,Y){let nt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(nt=i.TEXTURE_3D);let it=st(D,w),j=w.source;e.bindTexture(nt,D.__webglTexture,i.TEXTURE0+Y);let ut=n.get(j);if(j.version!==ut.__version||it===!0){e.activeTexture(i.TEXTURE0+Y);let mt=jt.getPrimaries(jt.workingColorSpace),gt=w.colorSpace===pi?null:jt.getPrimaries(w.colorSpace),Bt=w.colorSpace===pi||mt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let dt=_(w.image,!1,s.maxTextureSize);dt=Ot(w,dt);let bt=r.convert(w.format,w.colorSpace),Lt=r.convert(w.type),Nt=M(w.internalFormat,bt,Lt,w.colorSpace,w.isVideoTexture);K(nt,w);let Et,Gt=w.mipmaps,Dt=w.isVideoTexture!==!0,Vt=ut.__version===void 0||it===!0,H=j.dataReady,pt=E(w,dt);if(w.isDepthTexture)Nt=x(w.format===Ts,w.type),Vt&&(Dt?e.texStorage2D(i.TEXTURE_2D,1,Nt,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,Nt,dt.width,dt.height,0,bt,Lt,null));else if(w.isDataTexture)if(Gt.length>0){Dt&&Vt&&e.texStorage2D(i.TEXTURE_2D,pt,Nt,Gt[0].width,Gt[0].height);for(let rt=0,ct=Gt.length;rt<ct;rt++)Et=Gt[rt],Dt?H&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Et.width,Et.height,bt,Lt,Et.data):e.texImage2D(i.TEXTURE_2D,rt,Nt,Et.width,Et.height,0,bt,Lt,Et.data);w.generateMipmaps=!1}else Dt?(Vt&&e.texStorage2D(i.TEXTURE_2D,pt,Nt,dt.width,dt.height),H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt.width,dt.height,bt,Lt,dt.data)):e.texImage2D(i.TEXTURE_2D,0,Nt,dt.width,dt.height,0,bt,Lt,dt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Dt&&Vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,Nt,Gt[0].width,Gt[0].height,dt.depth);for(let rt=0,ct=Gt.length;rt<ct;rt++)if(Et=Gt[rt],w.format!==bn)if(bt!==null)if(Dt){if(H)if(w.layerUpdates.size>0){let At=Yh(Et.width,Et.height,w.format,w.type);for(let Ct of w.layerUpdates){let Ht=Et.data.subarray(Ct*At/Et.data.BYTES_PER_ELEMENT,(Ct+1)*At/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,Ct,Et.width,Et.height,1,bt,Ht)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,Et.width,Et.height,dt.depth,bt,Et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,Nt,Et.width,Et.height,dt.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?H&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,Et.width,Et.height,dt.depth,bt,Lt,Et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,Nt,Et.width,Et.height,dt.depth,0,bt,Lt,Et.data)}else{Dt&&Vt&&e.texStorage2D(i.TEXTURE_2D,pt,Nt,Gt[0].width,Gt[0].height);for(let rt=0,ct=Gt.length;rt<ct;rt++)Et=Gt[rt],w.format!==bn?bt!==null?Dt?H&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,Et.width,Et.height,bt,Et.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,Nt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?H&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Et.width,Et.height,bt,Lt,Et.data):e.texImage2D(i.TEXTURE_2D,rt,Nt,Et.width,Et.height,0,bt,Lt,Et.data)}else if(w.isDataArrayTexture)if(Dt){if(Vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,Nt,dt.width,dt.height,dt.depth),H)if(w.layerUpdates.size>0){let rt=Yh(dt.width,dt.height,w.format,w.type);for(let ct of w.layerUpdates){let At=dt.data.subarray(ct*rt/dt.data.BYTES_PER_ELEMENT,(ct+1)*rt/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,dt.width,dt.height,1,bt,Lt,At)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,bt,Lt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,dt.width,dt.height,dt.depth,0,bt,Lt,dt.data);else if(w.isData3DTexture)Dt?(Vt&&e.texStorage3D(i.TEXTURE_3D,pt,Nt,dt.width,dt.height,dt.depth),H&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,bt,Lt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,dt.width,dt.height,dt.depth,0,bt,Lt,dt.data);else if(w.isFramebufferTexture){if(Vt)if(Dt)e.texStorage2D(i.TEXTURE_2D,pt,Nt,dt.width,dt.height);else{let rt=dt.width,ct=dt.height;for(let At=0;At<pt;At++)e.texImage2D(i.TEXTURE_2D,At,Nt,rt,ct,0,bt,Lt,null),rt>>=1,ct>>=1}}else if(Gt.length>0){if(Dt&&Vt){let rt=Tt(Gt[0]);e.texStorage2D(i.TEXTURE_2D,pt,Nt,rt.width,rt.height)}for(let rt=0,ct=Gt.length;rt<ct;rt++)Et=Gt[rt],Dt?H&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,bt,Lt,Et):e.texImage2D(i.TEXTURE_2D,rt,Nt,bt,Lt,Et);w.generateMipmaps=!1}else if(Dt){if(Vt){let rt=Tt(dt);e.texStorage2D(i.TEXTURE_2D,pt,Nt,rt.width,rt.height)}H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Lt,dt)}else e.texImage2D(i.TEXTURE_2D,0,Nt,bt,Lt,dt);m(w)&&u(nt),ut.__version=j.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function W(D,w,Y){if(w.image.length!==6)return;let nt=st(D,w),it=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+Y);let j=n.get(it);if(it.version!==j.__version||nt===!0){e.activeTexture(i.TEXTURE0+Y);let ut=jt.getPrimaries(jt.workingColorSpace),mt=w.colorSpace===pi?null:jt.getPrimaries(w.colorSpace),gt=w.colorSpace===pi||ut===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Bt=w.isCompressedTexture||w.image[0].isCompressedTexture,dt=w.image[0]&&w.image[0].isDataTexture,bt=[];for(let ct=0;ct<6;ct++)!Bt&&!dt?bt[ct]=_(w.image[ct],!0,s.maxCubemapSize):bt[ct]=dt?w.image[ct].image:w.image[ct],bt[ct]=Ot(w,bt[ct]);let Lt=bt[0],Nt=r.convert(w.format,w.colorSpace),Et=r.convert(w.type),Gt=M(w.internalFormat,Nt,Et,w.colorSpace),Dt=w.isVideoTexture!==!0,Vt=j.__version===void 0||nt===!0,H=it.dataReady,pt=E(w,Lt);K(i.TEXTURE_CUBE_MAP,w);let rt;if(Bt){Dt&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Gt,Lt.width,Lt.height);for(let ct=0;ct<6;ct++){rt=bt[ct].mipmaps;for(let At=0;At<rt.length;At++){let Ct=rt[At];w.format!==bn?Nt!==null?Dt?H&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At,0,0,Ct.width,Ct.height,Nt,Ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At,Gt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At,0,0,Ct.width,Ct.height,Nt,Et,Ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At,Gt,Ct.width,Ct.height,0,Nt,Et,Ct.data)}}}else{if(rt=w.mipmaps,Dt&&Vt){rt.length>0&&pt++;let ct=Tt(bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Gt,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(dt){Dt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,bt[ct].width,bt[ct].height,Nt,Et,bt[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Gt,bt[ct].width,bt[ct].height,0,Nt,Et,bt[ct].data);for(let At=0;At<rt.length;At++){let Ht=rt[At].image[ct].image;Dt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At+1,0,0,Ht.width,Ht.height,Nt,Et,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At+1,Gt,Ht.width,Ht.height,0,Nt,Et,Ht.data)}}else{Dt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Nt,Et,bt[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Gt,Nt,Et,bt[ct]);for(let At=0;At<rt.length;At++){let Ct=rt[At];Dt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At+1,0,0,Nt,Et,Ct.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At+1,Gt,Nt,Et,Ct.image[ct])}}}m(w)&&u(i.TEXTURE_CUBE_MAP),j.__version=it.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function $(D,w,Y,nt,it,j){let ut=r.convert(Y.format,Y.colorSpace),mt=r.convert(Y.type),gt=M(Y.internalFormat,ut,mt,Y.colorSpace),Bt=n.get(w),dt=n.get(Y);if(dt.__renderTarget=w,!Bt.__hasExternalTextures){let bt=Math.max(1,w.width>>j),Lt=Math.max(1,w.height>>j);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,j,gt,bt,Lt,w.depth,0,ut,mt,null):e.texImage2D(it,j,gt,bt,Lt,0,ut,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Pt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,it,dt.__webglTexture,0,Mt(w)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,it,dt.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function et(D,w,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,D),w.depthBuffer){let nt=w.depthTexture,it=nt&&nt.isDepthTexture?nt.type:null,j=x(w.stencilBuffer,it),ut=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=Mt(w);Pt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,j,w.width,w.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,j,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,j,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,D)}else{let nt=w.textures;for(let it=0;it<nt.length;it++){let j=nt[it],ut=r.convert(j.format,j.colorSpace),mt=r.convert(j.type),gt=M(j.internalFormat,ut,mt,j.colorSpace),Bt=Mt(w);Y&&Pt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,gt,w.width,w.height):Pt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt,gt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,gt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function at(D,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=n.get(w.depthTexture);nt.__renderTarget=w,(!nt.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),O(w.depthTexture,0);let it=nt.__webglTexture,j=Mt(w);if(w.depthTexture.format===vs)Pt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(w.depthTexture.format===Ts)Pt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function ot(D){let w=n.get(D),Y=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){let nt=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),nt){let it=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,nt.removeEventListener("dispose",it)};nt.addEventListener("dispose",it),w.__depthDisposeCallback=it}w.__boundDepthTexture=nt}if(D.depthTexture&&!w.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");at(w.__webglFramebuffer,D)}else if(Y){w.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[nt]),w.__webglDepthbuffer[nt]===void 0)w.__webglDepthbuffer[nt]=i.createRenderbuffer(),et(w.__webglDepthbuffer[nt],D,!1);else{let it=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=w.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,j)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),et(w.__webglDepthbuffer,D,!1);else{let nt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(D,w,Y){let nt=n.get(D);w!==void 0&&$(nt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&ot(D)}function _t(D){let w=D.texture,Y=n.get(D),nt=n.get(w);D.addEventListener("dispose",C);let it=D.textures,j=D.isWebGLCubeRenderTarget===!0,ut=it.length>1;if(ut||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=w.version,o.memory.textures++),j){Y.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer[mt]=[];for(let gt=0;gt<w.mipmaps.length;gt++)Y.__webglFramebuffer[mt][gt]=i.createFramebuffer()}else Y.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let mt=0;mt<w.mipmaps.length;mt++)Y.__webglFramebuffer[mt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(ut)for(let mt=0,gt=it.length;mt<gt;mt++){let Bt=n.get(it[mt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&Pt(D)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let mt=0;mt<it.length;mt++){let gt=it[mt];Y.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[mt]);let Bt=r.convert(gt.format,gt.colorSpace),dt=r.convert(gt.type),bt=M(gt.internalFormat,Bt,dt,gt.colorSpace,D.isXRRenderTarget===!0),Lt=Mt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,bt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),et(Y.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),K(i.TEXTURE_CUBE_MAP,w);for(let mt=0;mt<6;mt++)if(w.mipmaps&&w.mipmaps.length>0)for(let gt=0;gt<w.mipmaps.length;gt++)$(Y.__webglFramebuffer[mt][gt],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,gt);else $(Y.__webglFramebuffer[mt],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);m(w)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ut){for(let mt=0,gt=it.length;mt<gt;mt++){let Bt=it[mt],dt=n.get(Bt);e.bindTexture(i.TEXTURE_2D,dt.__webglTexture),K(i.TEXTURE_2D,Bt),$(Y.__webglFramebuffer,D,Bt,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,0),m(Bt)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(mt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,nt.__webglTexture),K(mt,w),w.mipmaps&&w.mipmaps.length>0)for(let gt=0;gt<w.mipmaps.length;gt++)$(Y.__webglFramebuffer[gt],D,w,i.COLOR_ATTACHMENT0,mt,gt);else $(Y.__webglFramebuffer,D,w,i.COLOR_ATTACHMENT0,mt,0);m(w)&&u(mt),e.unbindTexture()}D.depthBuffer&&ot(D)}function lt(D){let w=D.textures;for(let Y=0,nt=w.length;Y<nt;Y++){let it=w[Y];if(m(it)){let j=b(D),ut=n.get(it).__webglTexture;e.bindTexture(j,ut),u(j),e.unbindTexture()}}}let vt=[],V=[];function kt(D){if(D.samples>0){if(Pt(D)===!1){let w=D.textures,Y=D.width,nt=D.height,it=i.COLOR_BUFFER_BIT,j=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(D),mt=w.length>1;if(mt)for(let gt=0;gt<w.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let gt=0;gt<w.length;gt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[gt]);let Bt=n.get(w[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Bt,0)}i.blitFramebuffer(0,0,Y,nt,0,0,Y,nt,it,i.NEAREST),c===!0&&(vt.length=0,V.length=0,vt.push(i.COLOR_ATTACHMENT0+gt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(vt.push(j),V.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,V)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let gt=0;gt<w.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,ut.__webglColorRenderbuffer[gt]);let Bt=n.get(w[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){let w=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Mt(D){return Math.min(s.maxSamples,D.samples)}function Pt(D){let w=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function yt(D){let w=o.render.frame;h.get(D)!==w&&(h.set(D,w),D.update())}function Ot(D,w){let Y=D.colorSpace,nt=D.format,it=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Y!==Ls&&Y!==pi&&(jt.getTransfer(Y)===se?(nt!==bn||it!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),w}function Tt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=R,this.resetTextureUnits=T,this.setTexture2D=O,this.setTexture2DArray=F,this.setTexture3D=z,this.setTextureCube=N,this.rebindTextures=ht,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=$,this.useMultisampledRTT=Pt}function O1(i,t){function e(n,s=pi){let r,o=jt.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===Qc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tu)return i.BYTE;if(n===eu)return i.SHORT;if(n===ar)return i.UNSIGNED_SHORT;if(n===jc)return i.INT;if(n===Hi)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===hr)return i.HALF_FLOAT;if(n===iu)return i.ALPHA;if(n===su)return i.RGB;if(n===bn)return i.RGBA;if(n===ru)return i.LUMINANCE;if(n===ou)return i.LUMINANCE_ALPHA;if(n===vs)return i.DEPTH_COMPONENT;if(n===Ts)return i.DEPTH_STENCIL;if(n===el)return i.RED;if(n===nl)return i.RED_INTEGER;if(n===au)return i.RG;if(n===il)return i.RG_INTEGER;if(n===sl)return i.RGBA_INTEGER;if(n===jr||n===Qr||n===to||n===eo)if(o===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ga||n===Ha||n===Wa||n===Xa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qa||n===Ya||n===Za)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qa||n===Ya)return o===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Za)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$a||n===Ja||n===Ka||n===ja||n===Qa||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$a)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ja)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ka)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ja)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qa)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ec)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ic)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ac)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===no||n===lc||n===hc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===no)return o===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cu||n===uc||n===dc||n===fc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===no)return r.COMPRESSED_RED_RGTC1_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function G1(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,du(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,b,M,x){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,x)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),_(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?c(m,u,b,M):u.isSpriteMaterial?l(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Ye&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Ye&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let b=t.get(u),M=b.envMap,x=b.envMapRotation;M&&(m.envMap.value=M,Fi.copy(x),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),m.envMapRotation.value.setFromMatrix4(V1.makeRotationFromEuler(Fi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function c(m,u,b,M){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*b,m.scale.value=M*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function l(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,b){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ye&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function _(m,u){let b=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function H1(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,M){let x=M.program;n.uniformBlockBinding(b,x)}function l(b,M){let x=s[b.id];x===void 0&&(g(b),x=h(b),s[b.id]=x,b.addEventListener("dispose",m));let E=M.program;n.updateUBOMapping(b,E);let S=t.render.frame;r[b.id]!==S&&(f(b),r[b.id]=S)}function h(b){let M=d();b.__bindingPointIndex=M;let x=i.createBuffer(),E=b.__size,S=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,E,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let M=s[b.id],x=b.uniforms,E=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,C=x.length;S<C;S++){let A=Array.isArray(x[S])?x[S]:[x[S]];for(let v=0,y=A.length;v<y;v++){let P=A[v];if(p(P,S,v,E)===!0){let T=P.__offset,R=Array.isArray(P.value)?P.value:[P.value],I=0;for(let O=0;O<R.length;O++){let F=R[O],z=_(F);typeof F=="number"||typeof F=="boolean"?(P.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,T+I,P.__data)):F.isMatrix3?(P.__data[0]=F.elements[0],P.__data[1]=F.elements[1],P.__data[2]=F.elements[2],P.__data[3]=0,P.__data[4]=F.elements[3],P.__data[5]=F.elements[4],P.__data[6]=F.elements[5],P.__data[7]=0,P.__data[8]=F.elements[6],P.__data[9]=F.elements[7],P.__data[10]=F.elements[8],P.__data[11]=0):(F.toArray(P.__data,I),I+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,T,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,M,x,E){let S=b.value,C=M+"_"+x;if(E[C]===void 0)return typeof S=="number"||typeof S=="boolean"?E[C]=S:E[C]=S.clone(),!0;{let A=E[C];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return E[C]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function g(b){let M=b.uniforms,x=0,E=16;for(let C=0,A=M.length;C<A;C++){let v=Array.isArray(M[C])?M[C]:[M[C]];for(let y=0,P=v.length;y<P;y++){let T=v[y],R=Array.isArray(T.value)?T.value:[T.value];for(let I=0,O=R.length;I<O;I++){let F=R[I],z=_(F),N=x%E,U=N%z.boundary,G=N+U;x+=U,G!==0&&E-G<z.storage&&(x+=E-G),T.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),T.__offset=x,x+=z.storage}}}let S=x%E;return S>0&&(x+=E-S),b.__size=x,b.__cache={},this}function _(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function m(b){let M=b.target;M.removeEventListener("dispose",m);let x=o.indexOf(M.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function u(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:u}}function ol(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+d)+(c-a)/d;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}function Jh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function X1(i,t){let e=1-i;return e*e*t}function q1(i,t){return 2*(1-i)*i*t}function Y1(i,t){return i*i*t}function ir(i,t,e,n){return X1(i,t)+q1(i,e)+Y1(i,n)}function Z1(i,t){let e=1-i;return e*e*e*t}function $1(i,t){let e=1-i;return 3*e*e*i*t}function J1(i,t){return 3*(1-i)*i*i*t}function K1(i,t){return i*i*i*t}function sr(i,t,e,n,s){return Z1(i,t)+$1(i,e)+J1(i,n)+K1(i,s)}function Kr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Q1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var sf,Zl,rf,Kh,of,Yn,Ie,Ye,Mn,mi,xs,$l,Jl,Kl,af,zi,cf,lf,hf,uf,df,ff,pf,mf,Ia,La,gf,xf,vf,_f,yf,Mf,bf,Sf,wf,Da,Ua,rr,Ms,Na,Fa,Oa,za,jh,Tf,Ef,gi,Af,Cf,Rf,Pf,If,Lf,Df,Qh,bs,Ss,Ba,ka,Eo,or,Vi,Va,nn,Uf,Cr,Ln,jo,Gi,Kn,tu,eu,ar,jc,Hi,Dn,hr,Qc,tl,ws,nu,iu,su,bn,ru,ou,vs,Ts,el,nl,au,il,sl,jr,Qr,to,eo,Ga,Ha,Wa,Xa,qa,Ya,Za,$a,Ja,Ka,ja,Qa,tc,ec,nc,ic,sc,rc,oc,ac,cc,no,lc,hc,cu,uc,dc,fc,io,pc,Qo,jl,Ql,th,Nf,Ff,Of,zf,pi,qe,Ls,Ao,se,es,eh,Bf,kf,Vf,lu,Gf,Hf,Wf,Xf,nh,ih,$n,so,xi,Ue,ta,mc,It,qt,na,sh,jt,rh,oh,ah,ch,lh,ns,gc,Kf,oo,jf,Ze,_e,xc,Sn,ao,vc,vi,k,sa,hh,jn,Gn,vn,Rr,is,ss,rs,ci,li,Ii,Zs,Pr,Ir,Li,Qf,$s,oa,Wi,Hn,aa,Lr,hi,ca,Dr,la,_c,xe,os,_n,tp,ep,ui,Ur,tn,uh,dh,Qn,co,np,fh,as,Wn,Nr,Js,ip,sp,ph,mh,gh,xh,rp,cs,ha,rn,yn,Xn,ua,qn,ls,hs,vh,da,fa,pa,ma,ga,xa,Bi,uu,di,Fr,ie,Ne,op,Es,Un,be,Or,sn,lo,ho,Jt,ap,hn,_a,us,en,Ks,Ae,Le,_h,Di,zr,yh,Br,kr,Vr,ya,Gr,Mh,Hr,ge,wn,hp,up,dp,$e,uo,fi,bh,Sh,ze,ds,fs,yc,fo,Mc,Ma,fp,pp,Zn,Ui,Xr,po,Yt,gp,xp,vp,_p,yp,Mp,bp,Sp,wp,Tp,Ep,Ap,Cp,Rp,Pp,Ip,Lp,Dp,Up,Np,Fp,Op,zp,Bp,kp,Vp,Gp,Hp,Wp,Xp,qp,Yp,Zp,$p,Jp,Kp,jp,Qp,tm,em,nm,im,sm,rm,om,am,cm,lm,hm,um,dm,fm,pm,mm,gm,xm,vm,_m,ym,Mm,bm,Sm,wm,Tm,Em,Am,Cm,Rm,Pm,Im,Lm,Dm,Um,Nm,Fm,Om,zm,Bm,km,Vm,Gm,Hm,Wm,Xm,qm,Ym,Zm,$m,Jm,Km,jm,Qm,t0,e0,n0,i0,s0,r0,o0,a0,c0,l0,h0,u0,d0,f0,p0,m0,g0,x0,v0,_0,y0,M0,b0,S0,w0,T0,E0,A0,C0,R0,P0,I0,L0,D0,U0,N0,F0,O0,z0,B0,k0,V0,G0,H0,W0,X0,q0,Y0,Z0,Zt,wt,In,qr,Ni,$0,bc,gs,wh,ki,ba,Th,Sa,wa,Ta,Ea,Oi,ps,Eh,mo,go,pu,Ph,mu,gu,xu,Ih,Lh,Dh,Uh,Nh,Sc,wc,Tc,Aa,ys,jg,Qg,zh,Zr,c1,l1,u1,_1,Ac,Cc,E1,Rc,Pc,P1,I1,D1,Ic,re,z1,nr,B1,k1,Lc,Dc,Fi,V1,xo,cr,Uc,Cs,ms,Zh,$r,$h,W1,js,Qs,vo,Rs,Tn,_o,Nc,Jr,Ca,Ra,Pa,Xi,Fc,Oc,zc,Bc,kc,yo,Vc,j1,Mo,lr,bo,So,Be,ti,Ps,Is,Gc,Hc,Wc,En,qi,Xc,qc,Yc,wo,Yi,Zc,$c,tx,Jc,To,al,ex,cl,nx,ix,sx,rx,ox,ax,cx,Kc,fe,t_,Fe=ce(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */sf=0,Zl=1,rf=2,Kh=1,of=2,Yn=3,Ie=0,Ye=1,Mn=2,mi=0,xs=1,$l=2,Jl=3,Kl=4,af=5,zi=100,cf=101,lf=102,hf=103,uf=104,df=200,ff=201,pf=202,mf=203,Ia=204,La=205,gf=206,xf=207,vf=208,_f=209,yf=210,Mf=211,bf=212,Sf=213,wf=214,Da=0,Ua=1,rr=2,Ms=3,Na=4,Fa=5,Oa=6,za=7,jh=0,Tf=1,Ef=2,gi=0,Af=1,Cf=2,Rf=3,Pf=4,If=5,Lf=6,Df=7,Qh=300,bs=301,Ss=302,Ba=303,ka=304,Eo=306,or=1e3,Vi=1001,Va=1002,nn=1003,Uf=1004,Cr=1005,Ln=1006,jo=1007,Gi=1008,Kn=1009,tu=1010,eu=1011,ar=1012,jc=1013,Hi=1014,Dn=1015,hr=1016,Qc=1017,tl=1018,ws=1020,nu=35902,iu=1021,su=1022,bn=1023,ru=1024,ou=1025,vs=1026,Ts=1027,el=1028,nl=1029,au=1030,il=1031,sl=1033,jr=33776,Qr=33777,to=33778,eo=33779,Ga=35840,Ha=35841,Wa=35842,Xa=35843,qa=36196,Ya=37492,Za=37496,$a=37808,Ja=37809,Ka=37810,ja=37811,Qa=37812,tc=37813,ec=37814,nc=37815,ic=37816,sc=37817,rc=37818,oc=37819,ac=37820,cc=37821,no=36492,lc=36494,hc=36495,cu=36283,uc=36284,dc=36285,fc=36286,io=2300,pc=2301,Qo=2302,jl=2400,Ql=2401,th=2402,Nf=3200,Ff=3201,Of=0,zf=1,pi="",qe="srgb",Ls="srgb-linear",Ao="linear",se="srgb",es=7680,eh=519,Bf=512,kf=513,Vf=514,lu=515,Gf=516,Hf=517,Wf=518,Xf=519,nh=35044,ih="300 es",$n=2e3,so=2001,xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ta=Math.PI/180,mc=180/Math.PI;It=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],p=n[5],g=n[8],_=s[0],m=s[3],u=s[6],b=s[1],M=s[4],x=s[7],E=s[2],S=s[5],C=s[8];return r[0]=o*_+a*b+c*E,r[3]=o*m+a*M+c*S,r[6]=o*u+a*x+c*C,r[1]=l*_+h*b+d*E,r[4]=l*m+h*M+d*S,r[7]=l*u+h*x+d*C,r[2]=f*_+p*b+g*E,r[5]=f*m+p*M+g*S,r[8]=f*u+p*x+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,f=a*c-h*r,p=l*r-o*c,g=e*d+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(na.makeScale(t,e)),this}rotate(t){return this.premultiply(na.makeRotation(-t)),this}translate(t,e){return this.premultiply(na.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},na=new qt;sh={};jt={enabled:!0,workingColorSpace:Ls,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===se&&(i.r=Jn(i.r),i.g=Jn(i.g),i.b=Jn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===se&&(i.r=_s(i.r),i.g=_s(i.g),i.b=_s(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===pi?Ao:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};rh=[.64,.33,.3,.6,.15,.06],oh=[.2126,.7152,.0722],ah=[.3127,.329],ch=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lh=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);jt.define({[Ls]:{primaries:rh,whitePoint:ah,transfer:Ao,toXYZ:ch,fromXYZ:lh,luminanceCoefficients:oh,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:rh,whitePoint:ah,transfer:se,toXYZ:ch,fromXYZ:lh,luminanceCoefficients:oh,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}});gc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ns===void 0&&(ns=ro("canvas")),ns.width=t.width,ns.height=t.height;let n=ns.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ns}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ro("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Jn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Jn(e[n]/255)*255):e[n]=Jn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kf=0,oo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=ur(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ia(s[o].image)):r.push(ia(s[o]))}else r=ia(s);n.url=r}return e||(t.images[this.uuid]=n),n}};jf=0,Ze=class i extends xi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Vi,s=Vi,r=Ln,o=Gi,a=bn,c=Kn,l=i.DEFAULT_ANISOTROPY,h=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=ur(),this.name="",this.source=new oo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case or:t.x=t.x-Math.floor(t.x);break;case Vi:t.x=t.x<0?0:1;break;case Va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case or:t.y=t.y-Math.floor(t.y);break;case Vi:t.y=t.y<0?0:1;break;case Va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=Qh;Ze.DEFAULT_ANISOTROPY=1;_e=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],p=c[5],g=c[9],_=c[2],m=c[6],u=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,x=(p+1)/2,E=(u+1)/2,S=(h+f)/4,C=(d+_)/4,A=(g+m)/4;return M>x&&M>E?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=C/n):x>E?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=S/s,r=A/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=C/r,s=A/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-_)/b,this.z=(f-h)/b,this.w=Math.acos((l+p+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xc=class extends xi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ze(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new oo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends xc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ao=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},vc=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(d!==_||c!==f||l!==p||h!==g){let m=1-a,u=c*f+l*p+h*g+d*_,b=u>=0?1:-1,M=1-u*u;if(M>Number.EPSILON){let E=Math.sqrt(M),S=Math.atan2(E,u*b);m=Math.sin(m*S)/E,a=Math.sin(a*S)/E}let x=a*b;if(c=c*m+f*x,l=l*m+p*x,h=h*m+g*x,d=d*m+_*x,m===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=E,l*=E,h*=E,d*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*d+c*p-l*f,t[e+1]=c*g+h*f+l*d-a*p,t[e+2]=l*g+h*p+a*f-c*d,t[e+3]=h*g-a*d-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),f=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*d+l*p*g,this._y=l*p*d-f*h*g,this._z=l*h*g+f*p*d,this._w=l*h*d-f*p*g;break;case"YXZ":this._x=f*h*d+l*p*g,this._y=l*p*d-f*h*g,this._z=l*h*g-f*p*d,this._w=l*h*d+f*p*g;break;case"ZXY":this._x=f*h*d-l*p*g,this._y=l*p*d+f*h*g,this._z=l*h*g+f*p*d,this._w=l*h*d-f*p*g;break;case"ZYX":this._x=f*h*d-l*p*g,this._y=l*p*d+f*h*g,this._z=l*h*g-f*p*d,this._w=l*h*d+f*p*g;break;case"YZX":this._x=f*h*d+l*p*g,this._y=l*p*d+f*h*g,this._z=l*h*g-f*p*d,this._w=l*h*d-f*p*g;break;case"XZY":this._x=f*h*d-l*p*g,this._y=l*p*d-f*h*g,this._z=l*h*g+f*p*d,this._w=l*h*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return sa.copy(this).projectOnVector(t),this.sub(sa)}reflect(t){return this.sub(sa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sa=new k,hh=new vi,jn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,vn):vn.fromBufferAttribute(r,o),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rr.copy(n.boundingBox)),Rr.applyMatrix4(t.matrixWorld),this.union(Rr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zs),Pr.subVectors(this.max,Zs),is.subVectors(t.a,Zs),ss.subVectors(t.b,Zs),rs.subVectors(t.c,Zs),ci.subVectors(ss,is),li.subVectors(rs,ss),Ii.subVectors(is,rs);let e=[0,-ci.z,ci.y,0,-li.z,li.y,0,-Ii.z,Ii.y,ci.z,0,-ci.x,li.z,0,-li.x,Ii.z,0,-Ii.x,-ci.y,ci.x,0,-li.y,li.x,0,-Ii.y,Ii.x,0];return!ra(e,is,ss,rs,Pr)||(e=[1,0,0,0,1,0,0,0,1],!ra(e,is,ss,rs,Pr))?!1:(Ir.crossVectors(ci,li),e=[Ir.x,Ir.y,Ir.z],ra(e,is,ss,rs,Pr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Gn=[new k,new k,new k,new k,new k,new k,new k,new k],vn=new k,Rr=new jn,is=new k,ss=new k,rs=new k,ci=new k,li=new k,Ii=new k,Zs=new k,Pr=new k,Ir=new k,Li=new k;Qf=new jn,$s=new k,oa=new k,Wi=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$s.subVectors(t,this.center);let e=$s.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector($s,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($s.copy(t.center).add(oa)),this.expandByPoint($s.copy(t.center).sub(oa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Hn=new k,aa=new k,Lr=new k,hi=new k,ca=new k,Dr=new k,la=new k,_c=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hn.copy(this.origin).addScaledVector(this.direction,e),Hn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){aa.copy(t).add(e).multiplyScalar(.5),Lr.copy(e).sub(t).normalize(),hi.copy(this.origin).sub(aa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Lr),a=hi.dot(this.direction),c=-hi.dot(Lr),l=hi.lengthSq(),h=Math.abs(1-o*o),d,f,p,g;if(h>0)if(d=o*c-a,f=o*a-c,g=r*h,d>=0)if(f>=-g)if(f<=g){let _=1/h;d*=_,f*=_,p=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(aa).addScaledVector(Lr,f),p}intersectSphere(t,e){Hn.subVectors(t.center,this.origin);let n=Hn.dot(this.direction),s=Hn.dot(Hn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Hn)!==null}intersectTriangle(t,e,n,s,r){ca.subVectors(e,t),Dr.subVectors(n,t),la.crossVectors(ca,Dr);let o=this.direction.dot(la),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hi.subVectors(this.origin,t);let c=a*this.direction.dot(Dr.crossVectors(hi,Dr));if(c<0)return null;let l=a*this.direction.dot(ca.cross(hi));if(l<0||c+l>o)return null;let h=-a*hi.dot(la);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xe=class i{constructor(t,e,n,s,r,o,a,c,l,h,d,f,p,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,d,f,p,g,_,m)}set(t,e,n,s,r,o,a,c,l,h,d,f,p,g,_,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=d,u[14]=f,u[3]=p,u[7]=g,u[11]=_,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/os.setFromMatrixColumn(t,0).length(),r=1/os.setFromMatrixColumn(t,1).length(),o=1/os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*d,g=a*h,_=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=p+g*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=g+p*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,p=c*d,g=l*h,_=l*d;e[0]=f+_*a,e[4]=g*a-p,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,p=c*d,g=l*h,_=l*d;e[0]=f-_*a,e[4]=-o*d,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,p=o*d,g=a*h,_=a*d;e[0]=c*h,e[4]=g*l-p,e[8]=f*l+_,e[1]=c*d,e[5]=_*l+f,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,p=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-f*d,e[8]=g*d+p,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*d+g,e[10]=f-_*d}else if(t.order==="XZY"){let f=o*c,p=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+_,e[5]=o*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=a*h,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tp,t,ep)}lookAt(t,e,n){let s=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),ui.crossVectors(n,tn),ui.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),ui.crossVectors(n,tn)),ui.normalize(),Ur.crossVectors(tn,ui),s[0]=ui.x,s[4]=Ur.x,s[8]=tn.x,s[1]=ui.y,s[5]=Ur.y,s[9]=tn.y,s[2]=ui.z,s[6]=Ur.z,s[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],p=n[13],g=n[2],_=n[6],m=n[10],u=n[14],b=n[3],M=n[7],x=n[11],E=n[15],S=s[0],C=s[4],A=s[8],v=s[12],y=s[1],P=s[5],T=s[9],R=s[13],I=s[2],O=s[6],F=s[10],z=s[14],N=s[3],U=s[7],G=s[11],X=s[15];return r[0]=o*S+a*y+c*I+l*N,r[4]=o*C+a*P+c*O+l*U,r[8]=o*A+a*T+c*F+l*G,r[12]=o*v+a*R+c*z+l*X,r[1]=h*S+d*y+f*I+p*N,r[5]=h*C+d*P+f*O+p*U,r[9]=h*A+d*T+f*F+p*G,r[13]=h*v+d*R+f*z+p*X,r[2]=g*S+_*y+m*I+u*N,r[6]=g*C+_*P+m*O+u*U,r[10]=g*A+_*T+m*F+u*G,r[14]=g*v+_*R+m*z+u*X,r[3]=b*S+M*y+x*I+E*N,r[7]=b*C+M*P+x*O+E*U,r[11]=b*A+M*T+x*F+E*G,r[15]=b*v+M*R+x*z+E*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],p=t[14],g=t[3],_=t[7],m=t[11],u=t[15];return g*(+r*c*d-s*l*d-r*a*f+n*l*f+s*a*p-n*c*p)+_*(+e*c*p-e*l*f+r*o*f-s*o*p+s*l*h-r*c*h)+m*(+e*l*d-e*a*p-r*o*d+n*o*p+r*a*h-n*l*h)+u*(-s*a*h-e*c*d+e*a*f+s*o*d-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],p=t[11],g=t[12],_=t[13],m=t[14],u=t[15],b=d*m*l-_*f*l+_*c*p-a*m*p-d*c*u+a*f*u,M=g*f*l-h*m*l-g*c*p+o*m*p+h*c*u-o*f*u,x=h*_*l-g*d*l+g*a*p-o*_*p-h*a*u+o*d*u,E=g*d*c-h*_*c-g*a*f+o*_*f+h*a*m-o*d*m,S=e*b+n*M+s*x+r*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/S;return t[0]=b*C,t[1]=(_*f*r-d*m*r-_*s*p+n*m*p+d*s*u-n*f*u)*C,t[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*u+n*c*u)*C,t[3]=(d*c*r-a*f*r-d*s*l+n*f*l+a*s*p-n*c*p)*C,t[4]=M*C,t[5]=(h*m*r-g*f*r+g*s*p-e*m*p-h*s*u+e*f*u)*C,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*u-e*c*u)*C,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*p+e*c*p)*C,t[8]=x*C,t[9]=(g*d*r-h*_*r-g*n*p+e*_*p+h*n*u-e*d*u)*C,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*u+e*a*u)*C,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*p-e*a*p)*C,t[12]=E*C,t[13]=(h*_*s-g*d*s+g*n*f-e*_*f-h*n*m+e*d*m)*C,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*m-e*a*m)*C,t[15]=(o*d*s-h*a*s+h*n*c-e*d*c-o*n*f+e*a*f)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,f=r*l,p=r*h,g=r*d,_=o*h,m=o*d,u=a*d,b=c*l,M=c*h,x=c*d,E=n.x,S=n.y,C=n.z;return s[0]=(1-(_+u))*E,s[1]=(p+x)*E,s[2]=(g-M)*E,s[3]=0,s[4]=(p-x)*S,s[5]=(1-(f+u))*S,s[6]=(m+b)*S,s[7]=0,s[8]=(g+M)*C,s[9]=(m-b)*C,s[10]=(1-(f+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=os.set(s[0],s[1],s[2]).length(),o=os.set(s[4],s[5],s[6]).length(),a=os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],_n.copy(this);let l=1/r,h=1/o,d=1/a;return _n.elements[0]*=l,_n.elements[1]*=l,_n.elements[2]*=l,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=d,_n.elements[9]*=d,_n.elements[10]*=d,e.setFromRotationMatrix(_n),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=$n){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,g;if(a===$n)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===so)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=$n){let c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(o-r),f=(e+t)*l,p=(n+s)*h,g,_;if(a===$n)g=(o+r)*d,_=-2*d;else if(a===so)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},os=new k,_n=new xe,tp=new k(0,0,0),ep=new k(1,1,1),ui=new k,Ur=new k,tn=new k,uh=new xe,dh=new vi,Qn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Pe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Pe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return uh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dh.setFromEuler(this),this.setFromQuaternion(dh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";co=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},np=0,fh=new k,as=new vi,Wn=new xe,Nr=new k,Js=new k,ip=new k,sp=new vi,ph=new k(1,0,0),mh=new k(0,1,0),gh=new k(0,0,1),xh={type:"added"},rp={type:"removed"},cs={type:"childadded",child:null},ha={type:"childremoved",child:null},rn=class i extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new Qn,n=new vi,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new qt}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.multiply(as),this}rotateOnWorldAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.premultiply(as),this}rotateX(t){return this.rotateOnAxis(ph,t)}rotateY(t){return this.rotateOnAxis(mh,t)}rotateZ(t){return this.rotateOnAxis(gh,t)}translateOnAxis(t,e){return fh.copy(t).applyQuaternion(this.quaternion),this.position.add(fh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ph,t)}translateY(t){return this.translateOnAxis(mh,t)}translateZ(t){return this.translateOnAxis(gh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Nr.copy(t):Nr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Js,Nr,this.up):Wn.lookAt(Nr,Js,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),as.setFromRotationMatrix(Wn),this.quaternion.premultiply(as.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xh),cs.child=t,this.dispatchEvent(cs),cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rp),ha.child=t,this.dispatchEvent(ha),ha.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xh),cs.child=t,this.dispatchEvent(cs),cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,t,ip),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,sp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};rn.DEFAULT_UP=new k(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;yn=new k,Xn=new k,ua=new k,qn=new k,ls=new k,hs=new k,vh=new k,da=new k,fa=new k,pa=new k,ma=new _e,ga=new _e,xa=new _e,Bi=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),yn.subVectors(t,e),s.cross(yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){yn.subVectors(s,e),Xn.subVectors(n,e),ua.subVectors(t,e);let o=yn.dot(yn),a=yn.dot(Xn),c=yn.dot(ua),l=Xn.dot(Xn),h=Xn.dot(ua),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qn.x),c.addScaledVector(o,qn.y),c.addScaledVector(a,qn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return ma.setScalar(0),ga.setScalar(0),xa.setScalar(0),ma.fromBufferAttribute(t,e),ga.fromBufferAttribute(t,n),xa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ma,r.x),o.addScaledVector(ga,r.y),o.addScaledVector(xa,r.z),o}static isFrontFacing(t,e,n,s){return yn.subVectors(n,e),Xn.subVectors(t,e),yn.cross(Xn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),yn.cross(Xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ls.subVectors(s,n),hs.subVectors(r,n),da.subVectors(t,n);let c=ls.dot(da),l=hs.dot(da);if(c<=0&&l<=0)return e.copy(n);fa.subVectors(t,s);let h=ls.dot(fa),d=hs.dot(fa);if(h>=0&&d<=h)return e.copy(s);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ls,o);pa.subVectors(t,r);let p=ls.dot(pa),g=hs.dot(pa);if(g>=0&&p<=g)return e.copy(r);let _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(hs,a);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return vh.subVectors(r,s),a=(d-h)/(d-h+(p-g)),e.copy(s).addScaledVector(vh,a);let u=1/(m+_+f);return o=_*u,a=f*u,e.copy(n).addScaledVector(ls,o).addScaledVector(hs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Fr={h:0,s:0,l:0};ie=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=jt.workingColorSpace){if(t=qf(t,1),e=Pe(e,0,1),n=Pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=va(o,r,t+1/3),this.g=va(o,r,t),this.b=va(o,r,t-1/3)}return jt.toWorkingColorSpace(this,s),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=uu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Jn(t.r),this.g=Jn(t.g),this.b=Jn(t.b),this}copyLinearToSRGB(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return jt.fromWorkingColorSpace(Ne.copy(this),t),Math.round(Pe(Ne.r*255,0,255))*65536+Math.round(Pe(Ne.g*255,0,255))*256+Math.round(Pe(Ne.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.fromWorkingColorSpace(Ne.copy(this),e);let n=Ne.r,s=Ne.g,r=Ne.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.fromWorkingColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=qe){jt.fromWorkingColorSpace(Ne.copy(this),t);let e=Ne.r,n=Ne.g,s=Ne.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(Fr);let n=ea(di.h,Fr.h,e),s=ea(di.s,Fr.s,e),r=ea(di.l,Fr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ne=new ie;ie.NAMES=uu;op=0,Es=class extends xi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=ur(),this.name="",this.blending=xs,this.side=Ie,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ia,this.blendDst=La,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xs&&(n.blending=this.blending),this.side!==Ie&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ia&&(n.blendSrc=this.blendSrc),this.blendDst!==La&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==eh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Un=class extends Es{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},be=new k,Or=new It,sn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=nh,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Or.fromBufferAttribute(this,e),Or.applyMatrix3(t),this.setXY(e,Or.x,Or.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ys(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Xe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ys(e,this.array)),e}setX(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ys(e,this.array)),e}setY(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ys(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ys(e,this.array)),e}setW(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array),s=Xe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array),s=Xe(s,this.array),r=Xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==nh&&(t.usage=this.usage),t}},lo=class extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}},ho=class extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Jt=class extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}},ap=0,hn=new xe,_a=new rn,us=new k,en=new jn,Ks=new jn,Ae=new k,Le=class i extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hu(t)?ho:lo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,n){return hn.makeTranslation(t,e,n),this.applyMatrix4(hn),this}scale(t,e,n){return hn.makeScale(t,e,n),this.applyMatrix4(hn),this}lookAt(t){return _a.lookAt(t),_a.updateMatrix(),this.applyMatrix4(_a.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ks.setFromBufferAttribute(a),this.morphTargetsRelative?(Ae.addVectors(en.min,Ks.min),en.expandByPoint(Ae),Ae.addVectors(en.max,Ks.max),en.expandByPoint(Ae)):(en.expandByPoint(Ks.min),en.expandByPoint(Ks.max))}en.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ae.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ae));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ae.fromBufferAttribute(a,l),c&&(us.fromBufferAttribute(t,l),Ae.add(us)),s=Math.max(s,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new k,c[A]=new k;let l=new k,h=new k,d=new k,f=new It,p=new It,g=new It,_=new k,m=new k;function u(A,v,y){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,v),d.fromBufferAttribute(n,y),f.fromBufferAttribute(r,A),p.fromBufferAttribute(r,v),g.fromBufferAttribute(r,y),h.sub(l),d.sub(l),p.sub(f),g.sub(f);let P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(P),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),a[A].add(_),a[v].add(_),a[y].add(_),c[A].add(m),c[v].add(m),c[y].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let A=0,v=b.length;A<v;++A){let y=b[A],P=y.start,T=y.count;for(let R=P,I=P+T;R<I;R+=3)u(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let M=new k,x=new k,E=new k,S=new k;function C(A){E.fromBufferAttribute(s,A),S.copy(E);let v=a[A];M.copy(v),M.sub(E.multiplyScalar(E.dot(v))).normalize(),x.crossVectors(S,v);let P=x.dot(c[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,P)}for(let A=0,v=b.length;A<v;++A){let y=b[A],P=y.start,T=y.count;for(let R=P,I=P+T;R<I;R+=3)C(t.getX(R+0)),C(t.getX(R+1)),C(t.getX(R+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new k,r=new k,o=new k,a=new k,c=new k,l=new k,h=new k,d=new k;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,f=new l.constructor(c.length*h),p=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*h;for(let u=0;u<h;u++)f[g++]=l[p++]}return new sn(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let f=l[h],p=t(f,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let p=l[d];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_h=new xe,Di=new _c,zr=new Wi,yh=new k,Br=new k,kr=new k,Vr=new k,ya=new k,Gr=new k,Mh=new k,Hr=new k,ge=class extends rn{constructor(t=new Le,e=new Un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Gr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(ya.fromBufferAttribute(d,t),o?Gr.addScaledVector(ya,h):Gr.addScaledVector(ya.sub(e),h))}e.add(Gr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(r),Di.copy(t.ray).recast(t.near),!(zr.containsPoint(Di.origin)===!1&&(Di.intersectSphere(zr,yh)===null||Di.origin.distanceToSquared(yh)>(t.far-t.near)**2))&&(_h.copy(r).invert(),Di.copy(t.ray).applyMatrix4(_h),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Di)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],u=o[m.materialIndex],b=Math.max(m.start,p.start),M=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=b,E=M;x<E;x+=3){let S=a.getX(x),C=a.getX(x+1),A=a.getX(x+2);s=Wr(this,u,t,n,l,h,d,S,C,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,u=_;m<u;m+=3){let b=a.getX(m),M=a.getX(m+1),x=a.getX(m+2);s=Wr(this,o,t,n,l,h,d,b,M,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],u=o[m.materialIndex],b=Math.max(m.start,p.start),M=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=b,E=M;x<E;x+=3){let S=x,C=x+1,A=x+2;s=Wr(this,u,t,n,l,h,d,S,C,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,u=_;m<u;m+=3){let b=m,M=m+1,x=m+2;s=Wr(this,o,t,n,l,h,d,b,M,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};wn=class i extends Le{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(d,2));function g(_,m,u,b,M,x,E,S,C,A,v){let y=x/C,P=E/A,T=x/2,R=E/2,I=S/2,O=C+1,F=A+1,z=0,N=0,U=new k;for(let G=0;G<F;G++){let X=G*P-R;for(let K=0;K<O;K++){let st=K*y-T;U[_]=st*b,U[m]=X*M,U[u]=I,l.push(U.x,U.y,U.z),U[_]=0,U[m]=0,U[u]=S>0?1:-1,h.push(U.x,U.y,U.z),d.push(K/C),d.push(1-G/A),z+=1}}for(let G=0;G<A;G++)for(let X=0;X<C;X++){let K=f+X+O*G,st=f+X+O*(G+1),B=f+(X+1)+O*(G+1),W=f+(X+1)+O*G;c.push(K,st,W),c.push(st,B,W),N+=6}a.addGroup(p,N,v),p+=N,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};hp={clone:As,merge:Oe},up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends Es{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=up,this.fragmentShader=dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=lp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},uo=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=$n}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fi=new k,bh=new It,Sh=new It,ze=class extends uo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=mc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ta*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mc*2*Math.atan(Math.tan(ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fi.x,fi.y).multiplyScalar(-t/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-t/fi.z)}getViewSize(t,e){return this.getViewBounds(t,bh,Sh),e.subVectors(Sh,bh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ta*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ds=-90,fs=1,yc=class extends rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ze(ds,fs,t,e);s.layers=this.layers,this.add(s);let r=new ze(ds,fs,t,e);r.layers=this.layers,this.add(r);let o=new ze(ds,fs,t,e);o.layers=this.layers,this.add(o);let a=new ze(ds,fs,t,e);a.layers=this.layers,this.add(a);let c=new ze(ds,fs,t,e);c.layers=this.layers,this.add(c);let l=new ze(ds,fs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===so)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},fo=class extends Ze{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:bs,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Mc=class extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new fo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ln}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wn(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:mi});r.uniforms.tEquirect.value=e;let o=new ge(s,r),a=e.minFilter;return e.minFilter===Gi&&(e.minFilter=Ln),new yc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ma=new k,fp=new k,pp=new qt,Zn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ma.subVectors(n,e).cross(fp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ma),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||pp.getNormalMatrix(t),s=this.coplanarPoint(Ma).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ui=new Wi,Xr=new k,po=class{constructor(t=new Zn,e=new Zn,n=new Zn,s=new Zn,r=new Zn,o=new Zn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],d=s[6],f=s[7],p=s[8],g=s[9],_=s[10],m=s[11],u=s[12],b=s[13],M=s[14],x=s[15];if(n[0].setComponents(c-r,f-l,m-p,x-u).normalize(),n[1].setComponents(c+r,f+l,m+p,x+u).normalize(),n[2].setComponents(c+o,f+h,m+g,x+b).normalize(),n[3].setComponents(c-o,f-h,m-g,x-b).normalize(),n[4].setComponents(c-a,f-d,m-_,x-M).normalize(),e===$n)n[5].setComponents(c+a,f+d,m+_,x+M).normalize();else if(e===so)n[5].setComponents(a,d,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(t){return Ui.center.set(0,0,0),Ui.radius=.7071067811865476,Ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Xr.x=s.normal.x>0?t.max.x:t.min.x,Xr.y=s.normal.y>0?t.max.y:t.min.y,Xr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};Yt=class i extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,f=e/c,p=[],g=[],_=[],m=[];for(let u=0;u<h;u++){let b=u*f-o;for(let M=0;M<l;M++){let x=M*d-r;g.push(x,-b,0),_.push(0,0,1),m.push(M/a),m.push(1-u/c)}}for(let u=0;u<c;u++)for(let b=0;b<a;b++){let M=b+l*u,x=b+l*(u+1),E=b+1+l*(u+1),S=b+1+l*u;p.push(M,x,S),p.push(x,E,S)}this.setIndex(p),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(_,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xp=`#ifdef USE_ALPHAHASH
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
#endif`,vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_p=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bp=`#ifdef USE_AOMAP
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
#endif`,Sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wp=`#ifdef USE_BATCHING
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
#endif`,Tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ep=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ap=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rp=`#ifdef USE_IRIDESCENCE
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
#endif`,Pp=`#ifdef USE_BUMPMAP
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
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bp=`#define PI 3.141592653589793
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
} // validated`,kp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vp=`vec3 transformedNormal = objectNormal;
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
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,em=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,im=`#ifdef USE_GRADIENTMAP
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
}`,sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,am=`uniform bool receiveShadow;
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
#endif`,cm=`#ifdef USE_ENVMAP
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
#endif`,lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fm=`PhysicalMaterial material;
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
#endif`,pm=`struct PhysicalMaterial {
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
}`,mm=`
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_m=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ym=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tm=`#if defined( USE_POINTS_UV )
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
#endif`,Em=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Am=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Im=`#ifdef USE_MORPHTARGETS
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
#endif`,Lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Um=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zm=`#ifdef USE_NORMALMAP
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
#endif`,Bm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t0=`float getShadowMask() {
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
}`,e0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n0=`#ifdef USE_SKINNING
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
#endif`,i0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s0=`#ifdef USE_SKINNING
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
#endif`,r0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,l0=`#ifdef USE_TRANSMISSION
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
#endif`,h0=`#ifdef USE_TRANSMISSION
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,m0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g0=`uniform sampler2D t2D;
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M0=`#include <common>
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
}`,b0=`#if DEPTH_PACKING == 3200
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
}`,S0=`#define DISTANCE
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
}`,w0=`#define DISTANCE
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`uniform float scale;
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
}`,C0=`uniform vec3 diffuse;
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
}`,R0=`#include <common>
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
}`,P0=`uniform vec3 diffuse;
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
}`,I0=`#define LAMBERT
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
}`,L0=`#define LAMBERT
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
}`,D0=`#define MATCAP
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
}`,U0=`#define MATCAP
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
}`,N0=`#define NORMAL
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
}`,F0=`#define NORMAL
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
}`,O0=`#define PHONG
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
}`,z0=`#define PHONG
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
}`,B0=`#define STANDARD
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
}`,k0=`#define STANDARD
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
}`,V0=`#define TOON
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
}`,G0=`#define TOON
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
}`,H0=`uniform float size;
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#include <common>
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
}`,q0=`uniform vec3 color;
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
}`,Y0=`uniform float rotation;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:gp,alphahash_pars_fragment:xp,alphamap_fragment:vp,alphamap_pars_fragment:_p,alphatest_fragment:yp,alphatest_pars_fragment:Mp,aomap_fragment:bp,aomap_pars_fragment:Sp,batching_pars_vertex:wp,batching_vertex:Tp,begin_vertex:Ep,beginnormal_vertex:Ap,bsdfs:Cp,iridescence_fragment:Rp,bumpmap_pars_fragment:Pp,clipping_planes_fragment:Ip,clipping_planes_pars_fragment:Lp,clipping_planes_pars_vertex:Dp,clipping_planes_vertex:Up,color_fragment:Np,color_pars_fragment:Fp,color_pars_vertex:Op,color_vertex:zp,common:Bp,cube_uv_reflection_fragment:kp,defaultnormal_vertex:Vp,displacementmap_pars_vertex:Gp,displacementmap_vertex:Hp,emissivemap_fragment:Wp,emissivemap_pars_fragment:Xp,colorspace_fragment:qp,colorspace_pars_fragment:Yp,envmap_fragment:Zp,envmap_common_pars_fragment:$p,envmap_pars_fragment:Jp,envmap_pars_vertex:Kp,envmap_physical_pars_fragment:cm,envmap_vertex:jp,fog_vertex:Qp,fog_pars_vertex:tm,fog_fragment:em,fog_pars_fragment:nm,gradientmap_pars_fragment:im,lightmap_pars_fragment:sm,lights_lambert_fragment:rm,lights_lambert_pars_fragment:om,lights_pars_begin:am,lights_toon_fragment:lm,lights_toon_pars_fragment:hm,lights_phong_fragment:um,lights_phong_pars_fragment:dm,lights_physical_fragment:fm,lights_physical_pars_fragment:pm,lights_fragment_begin:mm,lights_fragment_maps:gm,lights_fragment_end:xm,logdepthbuf_fragment:vm,logdepthbuf_pars_fragment:_m,logdepthbuf_pars_vertex:ym,logdepthbuf_vertex:Mm,map_fragment:bm,map_pars_fragment:Sm,map_particle_fragment:wm,map_particle_pars_fragment:Tm,metalnessmap_fragment:Em,metalnessmap_pars_fragment:Am,morphinstance_vertex:Cm,morphcolor_vertex:Rm,morphnormal_vertex:Pm,morphtarget_pars_vertex:Im,morphtarget_vertex:Lm,normal_fragment_begin:Dm,normal_fragment_maps:Um,normal_pars_fragment:Nm,normal_pars_vertex:Fm,normal_vertex:Om,normalmap_pars_fragment:zm,clearcoat_normal_fragment_begin:Bm,clearcoat_normal_fragment_maps:km,clearcoat_pars_fragment:Vm,iridescence_pars_fragment:Gm,opaque_fragment:Hm,packing:Wm,premultiplied_alpha_fragment:Xm,project_vertex:qm,dithering_fragment:Ym,dithering_pars_fragment:Zm,roughnessmap_fragment:$m,roughnessmap_pars_fragment:Jm,shadowmap_pars_fragment:Km,shadowmap_pars_vertex:jm,shadowmap_vertex:Qm,shadowmask_pars_fragment:t0,skinbase_vertex:e0,skinning_pars_vertex:n0,skinning_vertex:i0,skinnormal_vertex:s0,specularmap_fragment:r0,specularmap_pars_fragment:o0,tonemapping_fragment:a0,tonemapping_pars_fragment:c0,transmission_fragment:l0,transmission_pars_fragment:h0,uv_pars_fragment:u0,uv_pars_vertex:d0,uv_vertex:f0,worldpos_vertex:p0,background_vert:m0,background_frag:g0,backgroundCube_vert:x0,backgroundCube_frag:v0,cube_vert:_0,cube_frag:y0,depth_vert:M0,depth_frag:b0,distanceRGBA_vert:S0,distanceRGBA_frag:w0,equirect_vert:T0,equirect_frag:E0,linedashed_vert:A0,linedashed_frag:C0,meshbasic_vert:R0,meshbasic_frag:P0,meshlambert_vert:I0,meshlambert_frag:L0,meshmatcap_vert:D0,meshmatcap_frag:U0,meshnormal_vert:N0,meshnormal_frag:F0,meshphong_vert:O0,meshphong_frag:z0,meshphysical_vert:B0,meshphysical_frag:k0,meshtoon_vert:V0,meshtoon_frag:G0,points_vert:H0,points_frag:W0,shadow_vert:X0,shadow_frag:q0,sprite_vert:Y0,sprite_frag:Z0},wt={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},In={basic:{uniforms:Oe([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Oe([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new ie(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Oe([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Oe([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Oe([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new ie(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Oe([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Oe([wt.points,wt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Oe([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Oe([wt.common,wt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Oe([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Oe([wt.sprite,wt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Oe([wt.common,wt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Oe([wt.lights,wt.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};In.physical={uniforms:Oe([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};qr={r:0,b:0,g:0},Ni=new Qn,$0=new xe;bc=class extends uo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gs=4,wh=[.125,.215,.35,.446,.526,.582],ki=20,ba=new bc,Th=new ie,Sa=null,wa=0,Ta=0,Ea=!1,Oi=(1+Math.sqrt(5))/2,ps=1/Oi,Eh=[new k(-Oi,ps,0),new k(Oi,ps,0),new k(-ps,0,Oi),new k(ps,0,Oi),new k(0,Oi,-ps),new k(0,Oi,ps),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],mo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Sa=this._renderer.getRenderTarget(),wa=this._renderer.getActiveCubeFace(),Ta=this._renderer.getActiveMipmapLevel(),Ea=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ch(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Sa,wa,Ta),this._renderer.xr.enabled=Ea,t.scissorTest=!1,Yr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===bs||t.mapping===Ss?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Sa=this._renderer.getRenderTarget(),wa=this._renderer.getActiveCubeFace(),Ta=this._renderer.getActiveMipmapLevel(),Ea=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:hr,format:bn,colorSpace:Ls,depthBuffer:!1},s=Ah(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ah(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ng(r)),this._blurMaterial=ig(r,t,e)}return s}_compileMaterial(t){let e=new ge(this._lodPlanes[0],t);this._renderer.compile(e,ba)}_sceneToCubeUV(t,e,n,s){let a=new ze(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Th),h.toneMapping=gi,h.autoClear=!1;let p=new Un({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),g=new ge(new wn,p),_=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(Th),_=!0);for(let u=0;u<6;u++){let b=u%3;b===0?(a.up.set(0,c[u],0),a.lookAt(l[u],0,0)):b===1?(a.up.set(0,0,c[u]),a.lookAt(0,l[u],0)):(a.up.set(0,c[u],0),a.lookAt(0,0,l[u]));let M=this._cubeSize;Yr(s,b*M,u>2?M:0,M,M),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===bs||t.mapping===Ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ch());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ge(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Yr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ba)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Eh[(s-r-1)%Eh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new ge(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ki-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):ki;m>ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ki}`);let u=[],b=0;for(let C=0;C<ki;++C){let A=C/_,v=Math.exp(-A*A/2);u.push(v),C===0?b+=v:C<m&&(b+=2*v)}for(let C=0;C<u.length;C++)u[C]=u[C]/b;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;let x=this._sizeLods[s],E=3*x*(s>M-gs?s-M+gs:0),S=4*(this._cubeSize-x);Yr(e,E,S,3*x,2*x),c.setRenderTarget(e),c.render(d,ba)}};go=class extends Ze{constructor(t,e,n,s,r,o,a,c,l,h=vs){if(h!==vs&&h!==Ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===vs&&(n=Hi),n===void 0&&h===Ts&&(n=ws),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:nn,this.minFilter=c!==void 0?c:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},pu=new Ze,Ph=new go(1,1),mu=new ao,gu=new vc,xu=new fo,Ih=[],Lh=[],Dh=new Float32Array(16),Uh=new Float32Array(9),Nh=new Float32Array(4);Sc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Pg(e.type)}},wc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jg(e.type)}},Tc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Aa=/(\w+)(\])?(\[|\.)?/g;ys=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Kg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};jg=37297,Qg=0;zh=new qt;Zr=new k;c1=/^[ \t]*#include +<([\w\d./]+)>/gm;l1=new Map;u1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;_1=0,Ac=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Cc(t),e.set(t,n)),n}},Cc=class{constructor(t){this.id=_1++,this.code=t,this.usedTimes=0}};E1=0;Rc=class extends Es{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Nf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pc=class extends Es{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},P1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I1=`uniform sampler2D shadow_pass;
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
}`;D1={[Da]:Ua,[rr]:Oa,[Na]:za,[Ms]:Fa,[Ua]:Da,[Oa]:rr,[za]:Na,[Fa]:Ms};Ic=class extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},re=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},z1={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),u=this._getHandJoint(l,_);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(z1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},B1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k1=`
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

}`,Lc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ze,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new $e({vertexShader:B1,fragmentShader:k1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ge(new Yt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dc=class extends xi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,f=null,p=null,g=null,_=new Lc,m=e.getContextAttributes(),u=null,b=null,M=[],x=[],E=new It,S=null,C=new ze;C.viewport=new _e;let A=new ze;A.viewport=new _e;let v=[C,A],y=new Ic,P=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let W=M[B];return W===void 0&&(W=new nr,M[B]=W),W.getTargetRaySpace()},this.getControllerGrip=function(B){let W=M[B];return W===void 0&&(W=new nr,M[B]=W),W.getGripSpace()},this.getHand=function(B){let W=M[B];return W===void 0&&(W=new nr,M[B]=W),W.getHandSpace()};function R(B){let W=x.indexOf(B.inputSource);if(W===-1)return;let $=M[W];$!==void 0&&($.update(B.inputSource,B.frame,l||o),$.dispatchEvent({type:B.type,data:B.inputSource}))}function I(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",O);for(let B=0;B<M.length;B++){let W=x[B];W!==null&&(x[B]=null,M[B].disconnect(W))}P=null,T=null,_.reset(),t.setRenderTarget(u),p=null,f=null,d=null,s=null,b=null,st.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",I),s.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0){let W={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,W),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Sn(p.framebufferWidth,p.framebufferHeight,{format:bn,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let W=null,$=null,et=null;m.depth&&(et=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,W=m.stencil?Ts:vs,$=m.stencil?ws:Hi);let at={colorFormat:e.RGBA8,depthFormat:et,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(at),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Sn(f.textureWidth,f.textureHeight,{format:bn,type:Kn,depthTexture:new go(f.textureWidth,f.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),st.setContext(s),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function O(B){for(let W=0;W<B.removed.length;W++){let $=B.removed[W],et=x.indexOf($);et>=0&&(x[et]=null,M[et].disconnect($))}for(let W=0;W<B.added.length;W++){let $=B.added[W],et=x.indexOf($);if(et===-1){for(let ot=0;ot<M.length;ot++)if(ot>=x.length){x.push($),et=ot;break}else if(x[ot]===null){x[ot]=$,et=ot;break}if(et===-1)break}let at=M[et];at&&at.connect($)}}let F=new k,z=new k;function N(B,W,$){F.setFromMatrixPosition(W.matrixWorld),z.setFromMatrixPosition($.matrixWorld);let et=F.distanceTo(z),at=W.projectionMatrix.elements,ot=$.projectionMatrix.elements,ht=at[14]/(at[10]-1),_t=at[14]/(at[10]+1),lt=(at[9]+1)/at[5],vt=(at[9]-1)/at[5],V=(at[8]-1)/at[0],kt=(ot[8]+1)/ot[0],Mt=ht*V,Pt=ht*kt,yt=et/(-V+kt),Ot=yt*-V;if(W.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(Ot),B.translateZ(yt),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),at[10]===-1)B.projectionMatrix.copy(W.projectionMatrix),B.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let Tt=ht+yt,D=_t+yt,w=Mt-Ot,Y=Pt+(et-Ot),nt=lt*_t/D*Tt,it=vt*_t/D*Tt;B.projectionMatrix.makePerspective(w,Y,nt,it,Tt,D),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function U(B,W){W===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(W.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let W=B.near,$=B.far;_.texture!==null&&(_.depthNear>0&&(W=_.depthNear),_.depthFar>0&&($=_.depthFar)),y.near=A.near=C.near=W,y.far=A.far=C.far=$,(P!==y.near||T!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,T=y.far),C.layers.mask=B.layers.mask|2,A.layers.mask=B.layers.mask|4,y.layers.mask=C.layers.mask|A.layers.mask;let et=B.parent,at=y.cameras;U(y,et);for(let ot=0;ot<at.length;ot++)U(at[ot],et);at.length===2?N(y,C,A):y.projectionMatrix.copy(C.projectionMatrix),G(B,y,et)};function G(B,W,$){$===null?B.matrix.copy(W.matrixWorld):(B.matrix.copy($.matrixWorld),B.matrix.invert(),B.matrix.multiply(W.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(W.projectionMatrix),B.projectionMatrixInverse.copy(W.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=mc*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(B){c=B,f!==null&&(f.fixedFoveation=B),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=B)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let X=null;function K(B,W){if(h=W.getViewerPose(l||o),g=W,h!==null){let $=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let et=!1;$.length!==y.cameras.length&&(y.cameras.length=0,et=!0);for(let ot=0;ot<$.length;ot++){let ht=$[ot],_t=null;if(p!==null)_t=p.getViewport(ht);else{let vt=d.getViewSubImage(f,ht);_t=vt.viewport,ot===0&&(t.setRenderTargetTextures(b,vt.colorTexture,f.ignoreDepthValues?void 0:vt.depthStencilTexture),t.setRenderTarget(b))}let lt=v[ot];lt===void 0&&(lt=new ze,lt.layers.enable(ot),lt.viewport=new _e,v[ot]=lt),lt.matrix.fromArray(ht.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(ht.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(_t.x,_t.y,_t.width,_t.height),ot===0&&(y.matrix.copy(lt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),et===!0&&y.cameras.push(lt)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")){let ot=d.getDepthInformation($[0]);ot&&ot.isValid&&ot.texture&&_.init(t,ot,s.renderState)}}for(let $=0;$<M.length;$++){let et=x[$],at=M[$];et!==null&&at!==void 0&&at.update(et,W,l||o)}X&&X(B,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),g=null}let st=new fu;st.setAnimationLoop(K),this.setAnimationLoop=function(B){X=B},this.dispose=function(){}}},Fi=new Qn,V1=new xe;xo=class{constructor(t={}){let{canvas:e=Yf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,u=null,b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qe,this.toneMapping=gi,this.toneMappingExposure=1;let x=this,E=!1,S=0,C=0,A=null,v=-1,y=null,P=new _e,T=new _e,R=null,I=new ie(0),O=0,F=e.width,z=e.height,N=1,U=null,G=null,X=new _e(0,0,F,z),K=new _e(0,0,F,z),st=!1,B=new po,W=!1,$=!1,et=new xe,at=new xe,ot=new k,ht=new _e,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function vt(){return A===null?N:1}let V=n;function kt(L,Z){return e.getContext(L,Z)}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),V===null){let Z="webgl2";if(V=kt(Z,L),V===null)throw kt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Mt,Pt,yt,Ot,Tt,D,w,Y,nt,it,j,ut,mt,gt,Bt,dt,bt,Lt,Nt,Et,Gt,Dt,Vt,H;function pt(){Mt=new rg(V),Mt.init(),Dt=new O1(V,Mt),Pt=new Q0(V,Mt,t,Dt),yt=new U1(V,Mt),Pt.reverseDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),Ot=new cg(V),Tt=new M1,D=new F1(V,Mt,yt,Tt,Pt,Dt,Ot),w=new eg(x),Y=new sg(x),nt=new mp(V),Vt=new K0(V,nt),it=new og(V,nt,Ot,Vt),j=new hg(V,it,nt,Ot),Nt=new lg(V,Pt,D),dt=new tg(Tt),ut=new y1(x,w,Y,Mt,Pt,Vt,dt),mt=new G1(x,Tt),gt=new S1,Bt=new R1(Mt),Lt=new J0(x,w,Y,yt,j,p,c),bt=new L1(x,j,Pt),H=new H1(V,Ot,Pt,yt),Et=new j0(V,Mt,Ot),Gt=new ag(V,Mt,Ot),Ot.programs=ut.programs,x.capabilities=Pt,x.extensions=Mt,x.properties=Tt,x.renderLists=gt,x.shadowMap=bt,x.state=yt,x.info=Ot}pt();let rt=new Dc(x,V);this.xr=rt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let L=Mt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Mt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(L){L!==void 0&&(N=L,this.setSize(F,z,!1))},this.getSize=function(L){return L.set(F,z)},this.setSize=function(L,Z,Q=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=L,z=Z,e.width=Math.floor(L*N),e.height=Math.floor(Z*N),Q===!0&&(e.style.width=L+"px",e.style.height=Z+"px"),this.setViewport(0,0,L,Z)},this.getDrawingBufferSize=function(L){return L.set(F*N,z*N).floor()},this.setDrawingBufferSize=function(L,Z,Q){F=L,z=Z,N=Q,e.width=Math.floor(L*Q),e.height=Math.floor(Z*Q),this.setViewport(0,0,L,Z)},this.getCurrentViewport=function(L){return L.copy(P)},this.getViewport=function(L){return L.copy(X)},this.setViewport=function(L,Z,Q,tt){L.isVector4?X.set(L.x,L.y,L.z,L.w):X.set(L,Z,Q,tt),yt.viewport(P.copy(X).multiplyScalar(N).round())},this.getScissor=function(L){return L.copy(K)},this.setScissor=function(L,Z,Q,tt){L.isVector4?K.set(L.x,L.y,L.z,L.w):K.set(L,Z,Q,tt),yt.scissor(T.copy(K).multiplyScalar(N).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(L){yt.setScissorTest(st=L)},this.setOpaqueSort=function(L){U=L},this.setTransparentSort=function(L){G=L},this.getClearColor=function(L){return L.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(L=!0,Z=!0,Q=!0){let tt=0;if(L){let q=!1;if(A!==null){let ft=A.texture.format;q=ft===sl||ft===il||ft===nl}if(q){let ft=A.texture.type,xt=ft===Kn||ft===Hi||ft===ar||ft===ws||ft===Qc||ft===tl,St=Lt.getClearColor(),Rt=Lt.getClearAlpha(),zt=St.r,Xt=St.g,Ut=St.b;xt?(g[0]=zt,g[1]=Xt,g[2]=Ut,g[3]=Rt,V.clearBufferuiv(V.COLOR,0,g)):(_[0]=zt,_[1]=Xt,_[2]=Ut,_[3]=Rt,V.clearBufferiv(V.COLOR,0,_))}else tt|=V.COLOR_BUFFER_BIT}Z&&(tt|=V.DEPTH_BUFFER_BIT),Q&&(tt|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),gt.dispose(),Bt.dispose(),Tt.dispose(),w.dispose(),Y.dispose(),j.dispose(),Vt.dispose(),H.dispose(),ut.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Vs),rt.removeEventListener("sessionend",Gs),Rn.stop()};function ct(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let L=Ot.autoReset,Z=bt.enabled,Q=bt.autoUpdate,tt=bt.needsUpdate,q=bt.type;pt(),Ot.autoReset=L,bt.enabled=Z,bt.autoUpdate=Q,bt.needsUpdate=tt,bt.type=q}function Ct(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Ht(L){let Z=L.target;Z.removeEventListener("dispose",Ht),de(Z)}function de(L){Ee(L),Tt.remove(L)}function Ee(L){let Z=Tt.get(L).programs;Z!==void 0&&(Z.forEach(function(Q){ut.releaseProgram(Q)}),L.isShaderMaterial&&ut.releaseShaderCache(L))}this.renderBufferDirect=function(L,Z,Q,tt,q,ft){Z===null&&(Z=_t);let xt=q.isMesh&&q.matrixWorld.determinant()<0,St=Yo(L,Z,Q,tt,q);yt.setMaterial(tt,xt);let Rt=Q.index,zt=1;if(tt.wireframe===!0){if(Rt=it.getWireframeAttribute(Q),Rt===void 0)return;zt=2}let Xt=Q.drawRange,Ut=Q.attributes.position,te=Xt.start*zt,ae=(Xt.start+Xt.count)*zt;ft!==null&&(te=Math.max(te,ft.start*zt),ae=Math.min(ae,(ft.start+ft.count)*zt)),Rt!==null?(te=Math.max(te,0),ae=Math.min(ae,Rt.count)):Ut!=null&&(te=Math.max(te,0),ae=Math.min(ae,Ut.count));let he=ae-te;if(he<0||he===1/0)return;Vt.setup(q,tt,St,Q,Rt);let He,ee=Et;if(Rt!==null&&(He=nt.get(Rt),ee=Gt,ee.setIndex(He)),q.isMesh)tt.wireframe===!0?(yt.setLineWidth(tt.wireframeLinewidth*vt()),ee.setMode(V.LINES)):ee.setMode(V.TRIANGLES);else if(q.isLine){let Ft=tt.linewidth;Ft===void 0&&(Ft=1),yt.setLineWidth(Ft*vt()),q.isLineSegments?ee.setMode(V.LINES):q.isLineLoop?ee.setMode(V.LINE_LOOP):ee.setMode(V.LINE_STRIP)}else q.isPoints?ee.setMode(V.POINTS):q.isSprite&&ee.setMode(V.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)ee.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Mt.get("WEBGL_multi_draw"))ee.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Ft=q._multiDrawStarts,Vn=q._multiDrawCounts,ne=q._multiDrawCount,pn=Rt?nt.get(Rt).bytesPerElement:1,ts=Tt.get(tt).currentProgram.getUniforms();for(let Qe=0;Qe<ne;Qe++)ts.setValue(V,"_gl_DrawID",Qe),ee.render(Ft[Qe]/pn,Vn[Qe])}else if(q.isInstancedMesh)ee.renderInstances(te,he,q.count);else if(Q.isInstancedBufferGeometry){let Ft=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Vn=Math.min(Q.instanceCount,Ft);ee.renderInstances(te,he,Vn)}else ee.render(te,he)};function Qt(L,Z,Q){L.transparent===!0&&L.side===Mn&&L.forceSinglePass===!1?(L.side=Ye,L.needsUpdate=!0,cn(L,Z,Q),L.side=Ie,L.needsUpdate=!0,cn(L,Z,Q),L.side=Mn):cn(L,Z,Q)}this.compile=function(L,Z,Q=null){Q===null&&(Q=L),u=Bt.get(Q),u.init(Z),M.push(u),Q.traverseVisible(function(q){q.isLight&&q.layers.test(Z.layers)&&(u.pushLight(q),q.castShadow&&u.pushShadow(q))}),L!==Q&&L.traverseVisible(function(q){q.isLight&&q.layers.test(Z.layers)&&(u.pushLight(q),q.castShadow&&u.pushShadow(q))}),u.setupLights();let tt=new Set;return L.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ft=q.material;if(ft)if(Array.isArray(ft))for(let xt=0;xt<ft.length;xt++){let St=ft[xt];Qt(St,Q,q),tt.add(St)}else Qt(ft,Q,q),tt.add(ft)}),M.pop(),u=null,tt},this.compileAsync=function(L,Z,Q=null){let tt=this.compile(L,Z,Q);return new Promise(q=>{function ft(){if(tt.forEach(function(xt){Tt.get(xt).currentProgram.isReady()&&tt.delete(xt)}),tt.size===0){q(L);return}setTimeout(ft,10)}Mt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Ve=null;function on(L){Ve&&Ve(L)}function Vs(){Rn.stop()}function Gs(){Rn.start()}let Rn=new fu;Rn.setAnimationLoop(on),typeof self<"u"&&Rn.setContext(self),this.setAnimationLoop=function(L){Ve=L,rt.setAnimationLoop(L),L===null?Rn.stop():Rn.start()},rt.addEventListener("sessionstart",Vs),rt.addEventListener("sessionend",Gs),this.render=function(L,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(Z),Z=rt.getCamera()),L.isScene===!0&&L.onBeforeRender(x,L,Z,A),u=Bt.get(L,M.length),u.init(Z),M.push(u),at.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),B.setFromProjectionMatrix(at),$=this.localClippingEnabled,W=dt.init(this.clippingPlanes,$),m=gt.get(L,b.length),m.init(),b.push(m),rt.enabled===!0&&rt.isPresenting===!0){let ft=x.xr.getDepthSensingMesh();ft!==null&&si(ft,Z,-1/0,x.sortObjects)}si(L,Z,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(U,G),lt=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,lt&&Lt.addToRenderList(m,L),this.info.render.frame++,W===!0&&dt.beginShadows();let Q=u.state.shadowsArray;bt.render(Q,L,Z),W===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();let tt=m.opaque,q=m.transmissive;if(u.setupLights(),Z.isArrayCamera){let ft=Z.cameras;if(q.length>0)for(let xt=0,St=ft.length;xt<St;xt++){let Rt=ft[xt];De(tt,q,L,Rt)}lt&&Lt.render(L);for(let xt=0,St=ft.length;xt<St;xt++){let Rt=ft[xt];an(m,L,Rt,Rt.viewport)}}else q.length>0&&De(tt,q,L,Z),lt&&Lt.render(L),an(m,L,Z);A!==null&&(D.updateMultisampleRenderTarget(A),D.updateRenderTargetMipmap(A)),L.isScene===!0&&L.onAfterRender(x,L,Z),Vt.resetDefaultState(),v=-1,y=null,M.pop(),M.length>0?(u=M[M.length-1],W===!0&&dt.setGlobalState(x.clippingPlanes,u.state.camera)):u=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function si(L,Z,Q,tt){if(L.visible===!1)return;if(L.layers.test(Z.layers)){if(L.isGroup)Q=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Z);else if(L.isLight)u.pushLight(L),L.castShadow&&u.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||B.intersectsSprite(L)){tt&&ht.setFromMatrixPosition(L.matrixWorld).applyMatrix4(at);let xt=j.update(L),St=L.material;St.visible&&m.push(L,xt,St,Q,ht.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||B.intersectsObject(L))){let xt=j.update(L),St=L.material;if(tt&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),ht.copy(L.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),ht.copy(xt.boundingSphere.center)),ht.applyMatrix4(L.matrixWorld).applyMatrix4(at)),Array.isArray(St)){let Rt=xt.groups;for(let zt=0,Xt=Rt.length;zt<Xt;zt++){let Ut=Rt[zt],te=St[Ut.materialIndex];te&&te.visible&&m.push(L,xt,te,Q,ht.z,Ut)}}else St.visible&&m.push(L,xt,St,Q,ht.z,null)}}let ft=L.children;for(let xt=0,St=ft.length;xt<St;xt++)si(ft[xt],Z,Q,tt)}function an(L,Z,Q,tt){let q=L.opaque,ft=L.transmissive,xt=L.transparent;u.setupLightsView(Q),W===!0&&dt.setGlobalState(x.clippingPlanes,Q),tt&&yt.viewport(P.copy(tt)),q.length>0&&fn(q,Z,Q),ft.length>0&&fn(ft,Z,Q),xt.length>0&&fn(xt,Z,Q),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function De(L,Z,Q,tt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[tt.id]===void 0&&(u.state.transmissionRenderTarget[tt.id]=new Sn(1,1,{generateMipmaps:!0,type:Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float")?hr:Kn,minFilter:Gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));let ft=u.state.transmissionRenderTarget[tt.id],xt=tt.viewport||P;ft.setSize(xt.z,xt.w);let St=x.getRenderTarget();x.setRenderTarget(ft),x.getClearColor(I),O=x.getClearAlpha(),O<1&&x.setClearColor(16777215,.5),x.clear(),lt&&Lt.render(Q);let Rt=x.toneMapping;x.toneMapping=gi;let zt=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),u.setupLightsView(tt),W===!0&&dt.setGlobalState(x.clippingPlanes,tt),fn(L,Q,tt),D.updateMultisampleRenderTarget(ft),D.updateRenderTargetMipmap(ft),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Ut=0,te=Z.length;Ut<te;Ut++){let ae=Z[Ut],he=ae.object,He=ae.geometry,ee=ae.material,Ft=ae.group;if(ee.side===Mn&&he.layers.test(tt.layers)){let Vn=ee.side;ee.side=Ye,ee.needsUpdate=!0,Ge(he,Q,tt,He,ee,Ft),ee.side=Vn,ee.needsUpdate=!0,Xt=!0}}Xt===!0&&(D.updateMultisampleRenderTarget(ft),D.updateRenderTargetMipmap(ft))}x.setRenderTarget(St),x.setClearColor(I,O),zt!==void 0&&(tt.viewport=zt),x.toneMapping=Rt}function fn(L,Z,Q){let tt=Z.isScene===!0?Z.overrideMaterial:null;for(let q=0,ft=L.length;q<ft;q++){let xt=L[q],St=xt.object,Rt=xt.geometry,zt=tt===null?xt.material:tt,Xt=xt.group;St.layers.test(Q.layers)&&Ge(St,Z,Q,Rt,zt,Xt)}}function Ge(L,Z,Q,tt,q,ft){L.onBeforeRender(x,Z,Q,tt,q,ft),L.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),q.onBeforeRender(x,Z,Q,tt,L,ft),q.transparent===!0&&q.side===Mn&&q.forceSinglePass===!1?(q.side=Ye,q.needsUpdate=!0,x.renderBufferDirect(Q,Z,tt,q,L,ft),q.side=Ie,q.needsUpdate=!0,x.renderBufferDirect(Q,Z,tt,q,L,ft),q.side=Mn):x.renderBufferDirect(Q,Z,tt,q,L,ft),L.onAfterRender(x,Z,Q,tt,q,ft)}function cn(L,Z,Q){Z.isScene!==!0&&(Z=_t);let tt=Tt.get(L),q=u.state.lights,ft=u.state.shadowsArray,xt=q.state.version,St=ut.getParameters(L,q.state,ft,Z,Q),Rt=ut.getProgramCacheKey(St),zt=tt.programs;tt.environment=L.isMeshStandardMaterial?Z.environment:null,tt.fog=Z.fog,tt.envMap=(L.isMeshStandardMaterial?Y:w).get(L.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&L.envMap===null?Z.environmentRotation:L.envMapRotation,zt===void 0&&(L.addEventListener("dispose",Ht),zt=new Map,tt.programs=zt);let Xt=zt.get(Rt);if(Xt!==void 0){if(tt.currentProgram===Xt&&tt.lightsStateVersion===xt)return Mr(L,St),Xt}else St.uniforms=ut.getUniforms(L),L.onBeforeCompile(St,x),Xt=ut.acquireProgram(St,Rt),zt.set(Rt,Xt),tt.uniforms=St.uniforms;let Ut=tt.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ut.clippingPlanes=dt.uniform),Mr(L,St),tt.needsLights=Sr(L),tt.lightsStateVersion=xt,tt.needsLights&&(Ut.ambientLightColor.value=q.state.ambient,Ut.lightProbe.value=q.state.probe,Ut.directionalLights.value=q.state.directional,Ut.directionalLightShadows.value=q.state.directionalShadow,Ut.spotLights.value=q.state.spot,Ut.spotLightShadows.value=q.state.spotShadow,Ut.rectAreaLights.value=q.state.rectArea,Ut.ltc_1.value=q.state.rectAreaLTC1,Ut.ltc_2.value=q.state.rectAreaLTC2,Ut.pointLights.value=q.state.point,Ut.pointLightShadows.value=q.state.pointShadow,Ut.hemisphereLights.value=q.state.hemi,Ut.directionalShadowMap.value=q.state.directionalShadowMap,Ut.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ut.spotShadowMap.value=q.state.spotShadowMap,Ut.spotLightMatrix.value=q.state.spotLightMatrix,Ut.spotLightMap.value=q.state.spotLightMap,Ut.pointShadowMap.value=q.state.pointShadowMap,Ut.pointShadowMatrix.value=q.state.pointShadowMatrix),tt.currentProgram=Xt,tt.uniformsList=null,Xt}function Ri(L){if(L.uniformsList===null){let Z=L.currentProgram.getUniforms();L.uniformsList=ys.seqWithValue(Z.seq,L.uniforms)}return L.uniformsList}function Mr(L,Z){let Q=Tt.get(L);Q.outputColorSpace=Z.outputColorSpace,Q.batching=Z.batching,Q.batchingColor=Z.batchingColor,Q.instancing=Z.instancing,Q.instancingColor=Z.instancingColor,Q.instancingMorph=Z.instancingMorph,Q.skinning=Z.skinning,Q.morphTargets=Z.morphTargets,Q.morphNormals=Z.morphNormals,Q.morphColors=Z.morphColors,Q.morphTargetsCount=Z.morphTargetsCount,Q.numClippingPlanes=Z.numClippingPlanes,Q.numIntersection=Z.numClipIntersection,Q.vertexAlphas=Z.vertexAlphas,Q.vertexTangents=Z.vertexTangents,Q.toneMapping=Z.toneMapping}function Yo(L,Z,Q,tt,q){Z.isScene!==!0&&(Z=_t),D.resetTextureUnits();let ft=Z.fog,xt=tt.isMeshStandardMaterial?Z.environment:null,St=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ls,Rt=(tt.isMeshStandardMaterial?Y:w).get(tt.envMap||xt),zt=tt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Xt=!!Q.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Ut=!!Q.morphAttributes.position,te=!!Q.morphAttributes.normal,ae=!!Q.morphAttributes.color,he=gi;tt.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(he=x.toneMapping);let He=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ee=He!==void 0?He.length:0,Ft=Tt.get(tt),Vn=u.state.lights;if(W===!0&&($===!0||L!==y)){let ln=L===y&&tt.id===v;dt.setState(tt,L,ln)}let ne=!1;tt.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Vn.state.version||Ft.outputColorSpace!==St||q.isBatchedMesh&&Ft.batching===!1||!q.isBatchedMesh&&Ft.batching===!0||q.isBatchedMesh&&Ft.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ft.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ft.instancing===!1||!q.isInstancedMesh&&Ft.instancing===!0||q.isSkinnedMesh&&Ft.skinning===!1||!q.isSkinnedMesh&&Ft.skinning===!0||q.isInstancedMesh&&Ft.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ft.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ft.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ft.instancingMorph===!1&&q.morphTexture!==null||Ft.envMap!==Rt||tt.fog===!0&&Ft.fog!==ft||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==dt.numPlanes||Ft.numIntersection!==dt.numIntersection)||Ft.vertexAlphas!==zt||Ft.vertexTangents!==Xt||Ft.morphTargets!==Ut||Ft.morphNormals!==te||Ft.morphColors!==ae||Ft.toneMapping!==he||Ft.morphTargetsCount!==ee)&&(ne=!0):(ne=!0,Ft.__version=tt.version);let pn=Ft.currentProgram;ne===!0&&(pn=cn(tt,Z,q));let ts=!1,Qe=!1,Hs=!1,ue=pn.getUniforms(),Pn=Ft.uniforms;if(yt.useProgram(pn.program)&&(ts=!0,Qe=!0,Hs=!0),tt.id!==v&&(v=tt.id,Qe=!0),ts||y!==L){yt.buffers.depth.getReversed()?(et.copy(L.projectionMatrix),$f(et),Jf(et),ue.setValue(V,"projectionMatrix",et)):ue.setValue(V,"projectionMatrix",L.projectionMatrix),ue.setValue(V,"viewMatrix",L.matrixWorldInverse);let ri=ue.map.cameraPosition;ri!==void 0&&ri.setValue(V,ot.setFromMatrixPosition(L.matrixWorld)),Pt.logarithmicDepthBuffer&&ue.setValue(V,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&ue.setValue(V,"isOrthographic",L.isOrthographicCamera===!0),y!==L&&(y=L,Qe=!0,Hs=!0)}if(q.isSkinnedMesh){ue.setOptional(V,q,"bindMatrix"),ue.setOptional(V,q,"bindMatrixInverse");let ln=q.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),ue.setValue(V,"boneTexture",ln.boneTexture,D))}q.isBatchedMesh&&(ue.setOptional(V,q,"batchingTexture"),ue.setValue(V,"batchingTexture",q._matricesTexture,D),ue.setOptional(V,q,"batchingIdTexture"),ue.setValue(V,"batchingIdTexture",q._indirectTexture,D),ue.setOptional(V,q,"batchingColorTexture"),q._colorsTexture!==null&&ue.setValue(V,"batchingColorTexture",q._colorsTexture,D));let Ws=Q.morphAttributes;if((Ws.position!==void 0||Ws.normal!==void 0||Ws.color!==void 0)&&Nt.update(q,Q,pn),(Qe||Ft.receiveShadow!==q.receiveShadow)&&(Ft.receiveShadow=q.receiveShadow,ue.setValue(V,"receiveShadow",q.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(Pn.envMap.value=Rt,Pn.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&Z.environment!==null&&(Pn.envMapIntensity.value=Z.environmentIntensity),Qe&&(ue.setValue(V,"toneMappingExposure",x.toneMappingExposure),Ft.needsLights&&br(Pn,Hs),ft&&tt.fog===!0&&mt.refreshFogUniforms(Pn,ft),mt.refreshMaterialUniforms(Pn,tt,N,z,u.state.transmissionRenderTarget[L.id]),ys.upload(V,Ri(Ft),Pn,D)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(ys.upload(V,Ri(Ft),Pn,D),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&ue.setValue(V,"center",q.center),ue.setValue(V,"modelViewMatrix",q.modelViewMatrix),ue.setValue(V,"normalMatrix",q.normalMatrix),ue.setValue(V,"modelMatrix",q.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let ln=tt.uniformsGroups;for(let ri=0,oi=ln.length;ri<oi;ri++){let Ul=ln[ri];H.update(Ul,pn),H.bind(Ul,pn)}}return pn}function br(L,Z){L.ambientLightColor.needsUpdate=Z,L.lightProbe.needsUpdate=Z,L.directionalLights.needsUpdate=Z,L.directionalLightShadows.needsUpdate=Z,L.pointLights.needsUpdate=Z,L.pointLightShadows.needsUpdate=Z,L.spotLights.needsUpdate=Z,L.spotLightShadows.needsUpdate=Z,L.rectAreaLights.needsUpdate=Z,L.hemisphereLights.needsUpdate=Z}function Sr(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(L,Z,Q){Tt.get(L.texture).__webglTexture=Z,Tt.get(L.depthTexture).__webglTexture=Q;let tt=Tt.get(L);tt.__hasExternalTextures=!0,tt.__autoAllocateDepthBuffer=Q===void 0,tt.__autoAllocateDepthBuffer||Mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),tt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,Z){let Q=Tt.get(L);Q.__webglFramebuffer=Z,Q.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(L,Z=0,Q=0){A=L,S=Z,C=Q;let tt=!0,q=null,ft=!1,xt=!1;if(L){let Rt=Tt.get(L);if(Rt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(V.FRAMEBUFFER,null),tt=!1;else if(Rt.__webglFramebuffer===void 0)D.setupRenderTarget(L);else if(Rt.__hasExternalTextures)D.rebindTextures(L,Tt.get(L.texture).__webglTexture,Tt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Ut=L.depthTexture;if(Rt.__boundDepthTexture!==Ut){if(Ut!==null&&Tt.has(Ut)&&(L.width!==Ut.image.width||L.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(L)}}let zt=L.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(xt=!0);let Xt=Tt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Xt[Z])?q=Xt[Z][Q]:q=Xt[Z],ft=!0):L.samples>0&&D.useMultisampledRTT(L)===!1?q=Tt.get(L).__webglMultisampledFramebuffer:Array.isArray(Xt)?q=Xt[Q]:q=Xt,P.copy(L.viewport),T.copy(L.scissor),R=L.scissorTest}else P.copy(X).multiplyScalar(N).floor(),T.copy(K).multiplyScalar(N).floor(),R=st;if(yt.bindFramebuffer(V.FRAMEBUFFER,q)&&tt&&yt.drawBuffers(L,q),yt.viewport(P),yt.scissor(T),yt.setScissorTest(R),ft){let Rt=Tt.get(L.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Rt.__webglTexture,Q)}else if(xt){let Rt=Tt.get(L.texture),zt=Z||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Rt.__webglTexture,Q||0,zt)}v=-1},this.readRenderTargetPixels=function(L,Z,Q,tt,q,ft,xt){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Tt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&xt!==void 0&&(St=St[xt]),St){yt.bindFramebuffer(V.FRAMEBUFFER,St);try{let Rt=L.texture,zt=Rt.format,Xt=Rt.type;if(!Pt.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=L.width-tt&&Q>=0&&Q<=L.height-q&&V.readPixels(Z,Q,tt,q,Dt.convert(zt),Dt.convert(Xt),ft)}finally{let Rt=A!==null?Tt.get(A).__webglFramebuffer:null;yt.bindFramebuffer(V.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(L,Z,Q,tt,q,ft,xt){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Tt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&xt!==void 0&&(St=St[xt]),St){let Rt=L.texture,zt=Rt.format,Xt=Rt.type;if(!Pt.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=L.width-tt&&Q>=0&&Q<=L.height-q){yt.bindFramebuffer(V.FRAMEBUFFER,St);let Ut=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ut),V.bufferData(V.PIXEL_PACK_BUFFER,ft.byteLength,V.STREAM_READ),V.readPixels(Z,Q,tt,q,Dt.convert(zt),Dt.convert(Xt),0);let te=A!==null?Tt.get(A).__webglFramebuffer:null;yt.bindFramebuffer(V.FRAMEBUFFER,te);let ae=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Zf(V,ae,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ut),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,ft),V.deleteBuffer(Ut),V.deleteSync(ae),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,Z=null,Q=0){L.isTexture!==!0&&(tr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,L=arguments[1]);let tt=Math.pow(2,-Q),q=Math.floor(L.image.width*tt),ft=Math.floor(L.image.height*tt),xt=Z!==null?Z.x:0,St=Z!==null?Z.y:0;D.setTexture2D(L,0),V.copyTexSubImage2D(V.TEXTURE_2D,Q,0,0,xt,St,q,ft),yt.unbindTexture()},this.copyTextureToTexture=function(L,Z,Q=null,tt=null,q=0){L.isTexture!==!0&&(tr("WebGLRenderer: copyTextureToTexture function signature has changed."),tt=arguments[0]||null,L=arguments[1],Z=arguments[2],q=arguments[3]||0,Q=null);let ft,xt,St,Rt,zt,Xt,Ut,te,ae,he=L.isCompressedTexture?L.mipmaps[q]:L.image;Q!==null?(ft=Q.max.x-Q.min.x,xt=Q.max.y-Q.min.y,St=Q.isBox3?Q.max.z-Q.min.z:1,Rt=Q.min.x,zt=Q.min.y,Xt=Q.isBox3?Q.min.z:0):(ft=he.width,xt=he.height,St=he.depth||1,Rt=0,zt=0,Xt=0),tt!==null?(Ut=tt.x,te=tt.y,ae=tt.z):(Ut=0,te=0,ae=0);let He=Dt.convert(Z.format),ee=Dt.convert(Z.type),Ft;Z.isData3DTexture?(D.setTexture3D(Z,0),Ft=V.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(D.setTexture2DArray(Z,0),Ft=V.TEXTURE_2D_ARRAY):(D.setTexture2D(Z,0),Ft=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Z.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,Z.unpackAlignment);let Vn=V.getParameter(V.UNPACK_ROW_LENGTH),ne=V.getParameter(V.UNPACK_IMAGE_HEIGHT),pn=V.getParameter(V.UNPACK_SKIP_PIXELS),ts=V.getParameter(V.UNPACK_SKIP_ROWS),Qe=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,he.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,he.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Rt),V.pixelStorei(V.UNPACK_SKIP_ROWS,zt),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Xt);let Hs=L.isDataArrayTexture||L.isData3DTexture,ue=Z.isDataArrayTexture||Z.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){let Pn=Tt.get(L),Ws=Tt.get(Z),ln=Tt.get(Pn.__renderTarget),ri=Tt.get(Ws.__renderTarget);yt.bindFramebuffer(V.READ_FRAMEBUFFER,ln.__webglFramebuffer),yt.bindFramebuffer(V.DRAW_FRAMEBUFFER,ri.__webglFramebuffer);for(let oi=0;oi<St;oi++)Hs&&V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Tt.get(L).__webglTexture,q,Xt+oi),L.isDepthTexture?(ue&&V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Tt.get(Z).__webglTexture,q,ae+oi),V.blitFramebuffer(Rt,zt,ft,xt,Ut,te,ft,xt,V.DEPTH_BUFFER_BIT,V.NEAREST)):ue?V.copyTexSubImage3D(Ft,q,Ut,te,ae+oi,Rt,zt,ft,xt):V.copyTexSubImage2D(Ft,q,Ut,te,ae+oi,Rt,zt,ft,xt);yt.bindFramebuffer(V.READ_FRAMEBUFFER,null),yt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ue?L.isDataTexture||L.isData3DTexture?V.texSubImage3D(Ft,q,Ut,te,ae,ft,xt,St,He,ee,he.data):Z.isCompressedArrayTexture?V.compressedTexSubImage3D(Ft,q,Ut,te,ae,ft,xt,St,He,he.data):V.texSubImage3D(Ft,q,Ut,te,ae,ft,xt,St,He,ee,he):L.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,q,Ut,te,ft,xt,He,ee,he.data):L.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,q,Ut,te,he.width,he.height,He,he.data):V.texSubImage2D(V.TEXTURE_2D,q,Ut,te,ft,xt,He,ee,he);V.pixelStorei(V.UNPACK_ROW_LENGTH,Vn),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ne),V.pixelStorei(V.UNPACK_SKIP_PIXELS,pn),V.pixelStorei(V.UNPACK_SKIP_ROWS,ts),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Qe),q===0&&Z.generateMipmaps&&V.generateMipmap(Ft),yt.unbindTexture()},this.copyTextureToTexture3D=function(L,Z,Q=null,tt=null,q=0){return L.isTexture!==!0&&(tr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,tt=arguments[1]||null,L=arguments[2],Z=arguments[3],q=arguments[4]||0),tr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,Z,Q,tt,q)},this.initRenderTarget=function(L){Tt.get(L).__webglFramebuffer===void 0&&D.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?D.setTextureCube(L,0):L.isData3DTexture?D.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?D.setTexture2DArray(L,0):D.setTexture2D(L,0),yt.unbindTexture()},this.resetState=function(){S=0,C=0,A=null,yt.reset(),Vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}},cr=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Uc=class extends Ze{constructor(t=null,e=1,n=1,s,r,o,a,c,l=nn,h=nn,d,f){super(null,o,a,c,l,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cs=class extends sn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ms=new xe,Zh=new xe,$r=[],$h=new jn,W1=new xe,js=new ge,Qs=new Wi,vo=class extends ge{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,W1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ms),$h.copy(t.boundingBox).applyMatrix4(ms),this.boundingBox.union($h)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ms),Qs.copy(t.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(Qs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(js.geometry=this.geometry,js.material=this.material,js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qs.copy(this.boundingSphere),Qs.applyMatrix4(n),t.ray.intersectsSphere(Qs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ms),Zh.multiplyMatrices(n,ms),js.matrixWorld=Zh,js.raycast(t,$r);for(let o=0,a=$r.length;o<a;o++){let c=$r[o];c.instanceId=r,c.object=this,e.push(c)}$r.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Uc(new Float32Array(s*this.count),s,this.count,el,Dn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Rs=class extends Ze{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new It:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new k,s=[],r=[],o=[],a=new k,c=new xe;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new k)}r[0]=new k,o[0]=new k;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Pe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Pe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},_o=class extends Tn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new It){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*h-p*d+this.aX,l=f*d+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Nc=class extends _o{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};Jr=new k,Ca=new ol,Ra=new ol,Pa=new ol,Xi=class extends Tn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Jr.subVectors(s[0],s[1]).add(s[0]),l=Jr);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Jr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Jr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),p),_=Math.pow(d.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Ca.initNonuniformCatmullRom(l.x,d.x,f.x,h.x,g,_,m),Ra.initNonuniformCatmullRom(l.y,d.y,f.y,h.y,g,_,m),Pa.initNonuniformCatmullRom(l.z,d.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Ca.initCatmullRom(l.x,d.x,f.x,h.x,this.tension),Ra.initCatmullRom(l.y,d.y,f.y,h.y,this.tension),Pa.initCatmullRom(l.z,d.z,f.z,h.z,this.tension));return n.set(Ca.calc(c),Ra.calc(c),Pa.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Fc=class extends Tn{constructor(t=new It,e=new It,n=new It,s=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new It){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(sr(t,s.x,r.x,o.x,a.x),sr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Oc=class extends Tn{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(sr(t,s.x,r.x,o.x,a.x),sr(t,s.y,r.y,o.y,a.y),sr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zc=class extends Tn{constructor(t=new It,e=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new It){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new It){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bc=class extends Tn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kc=class extends Tn{constructor(t=new It,e=new It,n=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new It){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ir(t,s.x,r.x,o.x),ir(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yo=class extends Tn{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ir(t,s.x,r.x,o.x),ir(t,s.y,r.y,o.y),ir(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vc=class extends Tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new It){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Jh(a,c.x,l.x,h.x,d.x),Jh(a,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new It().fromArray(s))}return this}},j1=Object.freeze({__proto__:null,ArcCurve:Nc,CatmullRomCurve3:Xi,CubicBezierCurve:Fc,CubicBezierCurve3:Oc,EllipseCurve:_o,LineCurve:zc,LineCurve3:Bc,QuadraticBezierCurve:kc,QuadraticBezierCurve3:yo,SplineCurve:Vc}),Mo=class i extends Le{constructor(t=[new It(0,-.5),new It(.5,0),new It(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Pe(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,d=new k,f=new It,p=new k,g=new k,_=new k,m=0,u=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,u=t[b+1].y-t[b].y,p.x=u*1,p.y=-m,p.z=u*0,_.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[b+1].x-t[b].x,u=t[b+1].y-t[b].y,p.x=u*1,p.y=-m,p.z=u*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),c.push(p.x,p.y,p.z),_.copy(g)}for(let b=0;b<=e;b++){let M=n+b*h*s,x=Math.sin(M),E=Math.cos(M);for(let S=0;S<=t.length-1;S++){d.x=t[S].x*x,d.y=t[S].y,d.z=t[S].x*E,o.push(d.x,d.y,d.z),f.x=b/e,f.y=S/(t.length-1),a.push(f.x,f.y);let C=c[3*S+0]*x,A=c[3*S+1],v=c[3*S+0]*E;l.push(C,A,v)}}for(let b=0;b<e;b++)for(let M=0;M<t.length-1;M++){let x=M+b*t.length,E=x,S=x+t.length,C=x+t.length+1,A=x+1;r.push(E,S,A),r.push(C,A,S)}this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("uv",new Jt(a,2)),this.setAttribute("normal",new Jt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},lr=class i extends Le{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new k,h=new It;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let p=n+d/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(a,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},bo=class i extends Le{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],p=[],g=0,_=[],m=n/2,u=0;b(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Jt(d,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(p,2));function b(){let x=new k,E=new k,S=0,C=(e-t)/n;for(let A=0;A<=r;A++){let v=[],y=A/r,P=y*(e-t)+t;for(let T=0;T<=s;T++){let R=T/s,I=R*c+a,O=Math.sin(I),F=Math.cos(I);E.x=P*O,E.y=-y*n+m,E.z=P*F,d.push(E.x,E.y,E.z),x.set(O,C,F).normalize(),f.push(x.x,x.y,x.z),p.push(R,1-y),v.push(g++)}_.push(v)}for(let A=0;A<s;A++)for(let v=0;v<r;v++){let y=_[v][A],P=_[v+1][A],T=_[v+1][A+1],R=_[v][A+1];(t>0||v!==0)&&(h.push(y,P,R),S+=3),(e>0||v!==r-1)&&(h.push(P,T,R),S+=3)}l.addGroup(u,S,0),u+=S}function M(x){let E=g,S=new It,C=new k,A=0,v=x===!0?t:e,y=x===!0?1:-1;for(let T=1;T<=s;T++)d.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),g++;let P=g;for(let T=0;T<=s;T++){let I=T/s*c+a,O=Math.cos(I),F=Math.sin(I);C.x=v*F,C.y=m*y,C.z=v*O,d.push(C.x,C.y,C.z),f.push(0,y,0),S.x=O*.5+.5,S.y=F*.5*y+.5,p.push(S.x,S.y),g++}for(let T=0;T<s;T++){let R=E+T,I=P+T;x===!0?h.push(I,I+1,R):h.push(I+1,I,R),A+=3}l.addGroup(u,A,x===!0?1:2),u+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},So=class i extends Le{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],d=t,f=(e-t)/s,p=new k,g=new It;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let u=r+m/n*o;p.x=d*Math.cos(u),p.y=d*Math.sin(u),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}d+=f}for(let _=0;_<s;_++){let m=_*(n+1);for(let u=0;u<n;u++){let b=u+m,M=b,x=b+n+1,E=b+n+2,S=b+1;a.push(M,x,S),a.push(x,E,S)}}this.setIndex(a),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Be=class i extends Le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new k,f=new k,p=[],g=[],_=[],m=[];for(let u=0;u<=n;u++){let b=[],M=u/n,x=0;u===0&&o===0?x=.5/e:u===n&&c===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){let S=E/e;d.x=-t*Math.cos(s+S*r)*Math.sin(o+M*a),d.y=t*Math.cos(o+M*a),d.z=t*Math.sin(s+S*r)*Math.sin(o+M*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),m.push(S+x,1-M),b.push(l++)}h.push(b)}for(let u=0;u<n;u++)for(let b=0;b<e;b++){let M=h[u][b+1],x=h[u][b],E=h[u+1][b],S=h[u+1][b+1];(u!==0||o>0)&&p.push(M,x,S),(u!==n-1||c<Math.PI)&&p.push(x,E,S)}this.setIndex(p),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(_,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ti=class i extends Le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new k,d=new k,f=new k;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let _=g/s*r,m=p/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(d,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let _=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,u=(s+1)*(p-1)+g,b=(s+1)*p+g;o.push(_,m,b),o.push(m,u,b)}this.setIndex(o),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Ps=class i extends Le{constructor(t=new yo(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,c=new k,l=new It,h=new k,d=[],f=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Jt(d,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(p,2));function _(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),b(),u()}function m(M){h=t.getPointAt(M/e,h);let x=o.normals[M],E=o.binormals[M];for(let S=0;S<=s;S++){let C=S/s*Math.PI*2,A=Math.sin(C),v=-Math.cos(C);c.x=v*x.x+A*E.x,c.y=v*x.y+A*E.y,c.z=v*x.z+A*E.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,d.push(a.x,a.y,a.z)}}function u(){for(let M=1;M<=e;M++)for(let x=1;x<=s;x++){let E=(s+1)*(M-1)+(x-1),S=(s+1)*M+(x-1),C=(s+1)*M+x,A=(s+1)*(M-1)+x;g.push(E,S,A),g.push(S,C,A)}}function b(){for(let M=0;M<=e;M++)for(let x=0;x<=s;x++)l.x=M/e,l.y=x/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new j1[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};Is=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gc=class extends Is{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jl,endingEnd:jl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ql:r=t,a=2*e-n;break;case th:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ql:o=t,c=2*n-e;break;case th:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,u=-f*m+2*f*_-f*g,b=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,M=(-1-p)*m+(1.5+p)*_+.5*g,x=p*m-p*_;for(let E=0;E!==a;++E)r[E]=u*o[h+E]+b*o[l+E]+M*o[c+E]+x*o[d+E];return r}},Hc=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*d+o[c+f]*h;return r}},Wc=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},En=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Kr(e,this.TimeBufferType),this.values=Kr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Kr(t.times,Array),values:Kr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case io:e=this.InterpolantFactoryMethodDiscrete;break;case pc:e=this.InterpolantFactoryMethodLinear;break;case Qo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return io;case this.InterpolantFactoryMethodLinear:return pc;case this.InterpolantFactoryMethodSmooth:return Qo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Q1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qo,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*n,f=d-n,p=d+n;for(let g=0;g!==n;++g){let _=e[d+g];if(_!==e[f+g]||_!==e[p+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[d+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=pc;qi=class extends En{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=io;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;Xc=class extends En{};Xc.prototype.ValueTypeName="color";qc=class extends En{};qc.prototype.ValueTypeName="number";Yc=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)vi.slerpFlat(r,0,o,l-a,o,l,c);return r}},wo=class extends En{InterpolantFactoryMethodLinear(t){return new Yc(this.times,this.values,this.getValueSize(),t)}};wo.prototype.ValueTypeName="quaternion";wo.prototype.InterpolantFactoryMethodSmooth=void 0;Yi=class extends En{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=io;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;Zc=class extends En{};Zc.prototype.ValueTypeName="vector";$c=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let p=l[d],g=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},tx=new $c,Jc=class{constructor(t){this.manager=t!==void 0?t:tx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Jc.DEFAULT_MATERIAL_NAME="__DEFAULT";To=class extends Le{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},al="\\[\\]\\.:\\/",ex=new RegExp("["+al+"]","g"),cl="[^"+al+"]",nx="[^"+al.replace("\\.","")+"]",ix=/((?:WC+[\/:])*)/.source.replace("WC",cl),sx=/(WCOD+)?/.source.replace("WCOD",nx),rx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cl),ox=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cl),ax=new RegExp("^"+ix+sx+rx+ox+"$"),cx=["material","materials","bones","map"],Kc=class{constructor(t,e,n){let s=n||fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ex,"")}static parseTrackName(t){let e=ax.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fe.Composite=Kc;fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fe.prototype.GetterByBindingType=[fe.prototype._getValue_direct,fe.prototype._getValue_array,fe.prototype._getValue_arrayElement,fe.prototype._getValue_toArray];fe.prototype.SetterByBindingTypeAndVersioning=[[fe.prototype._setValue_direct,fe.prototype._setValue_direct_setNeedsUpdate,fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_array,fe.prototype._setValue_array_setNeedsUpdate,fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_arrayElement,fe.prototype._setValue_arrayElement_setNeedsUpdate,fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_fromArray,fe.prototype._setValue_fromArray_setNeedsUpdate,fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];t_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")});function dx(i,t){let e=9.2+ll(.081*i)*.99+.38*lx(.169*i);return Math.max(t(i)+3.86,Math.min(e-2.38,5.16+.48*t(i)))}function _u({s:i,stop:t,path:e,box:n,spr:s,add:r,group:o,enamel:a,shade:c,motions:l}){let[h,d]=ux[t.style],f=dx(i,e);o.position.x=f;function p(x,E,S,C,A,v,y=Ns,P=0,T=0){n(f+x-e(i-S),E,i-S,C,A,v,y,T,P,!1)}function g(x,E,S,C,A,v=0){s("cottages6",f+x-e(i-S),E,i-S,C,A,v,0,0,[.9,.986,1])}c(-.46,.29,2.23,2.46).position.y=-.684,c(.74,2.47,.805,1.94).position.y=-.685;for(let x of[-1,1]){for(let E of[-1.03,1.03])p(E,.195,x*1.03,.155,1.79,.16),c(E,x*1.03,.31,.33).position.y=-.68;p(0,.12,x*1.047,2.46,.102,.095,d,x*.587),p(1.035*x,.12,0,2.46,.102,.095,Ns,-x*.587,Us/2),p(0,.926,x*1.03,2.87,.184,.159)}p(0,1.051,0,3,.155,3.2,d),p(0,1.154,0,3.07,.071,3.26),p(0,2.156,-.29,2.28,1.94,2.02,h);for(let x=0;x<6;x++)p(0,1.246+x*.132,-.29,2.32,.125,2.05,h);g(0,1.946,.748,2.155,.964);for(let x of[-1,1]){g(1.168*x,1.946,-.29,1.943,.964,x*Us/2);for(let E of[-1.284,.716])p(1.134*x,2.13,E,.11,1.91,.111);p(1.176*x,2.434,-.29,.069,1.026,.058),p(x*.36,2.434,.761,.046,1.026,.067);for(let E of[1.934,2.932])p(0,E,-.29,2.449,.084,2.167)}p(0,3.019,-.29,2.59,.108,2.384,d),p(0,3.121,-.29,2.873,.137,2.668);for(let x of[-1,1]){p(.695*x,3.294,-.29,1.502,.166,2.74,d,-x*.218),p(.695*x,3.283,1.1,1.527,.134,.095,Ns,-x*.218);for(let E=-6;E<=6;E++)p(.695*x,3.38,E*.21-.29,1.464,.021,.023,d,-x*.218)}p(0,3.484,-.29,.105,.092,2.851);for(let x of[-1,1]){for(let E=0;E<5;E++)p(x*1.445,1.568,-1.481+.75*E,.074,.851,.08);for(let E of[1.474,1.955])p(x*1.445,E,0,.086,.077,3.137),p(-.614,E,1.527,1.748,.078,.082)}for(let x of[-.85,-.3,.22,1.254])p(x,1.568,1.52,.072,.851,.076);for(let x=0;x<10;x++)p(.736,1.083-.185*x,1.69+.283*x,1.071,.086,.296,x%2?Ns:d);for(let x of[.18,1.292]){for(let E of[0,3,6,9])p(x,1.475-.185*E,1.69+.283*E,.07,.949,.07);for(let E of[.268,1.082])p(x,E,2.962,3.473,.097,.096,Ns,-.579,-Us/2)}let _=a(Ns,.48),m=a(hx,.54);for(let x of[0,-Us/2]){let E=x?-1.538:-.614,S=x?.836:1.622,C=r(new ti(.305,.079,12,56),m,E,1.601,S);C.rotation.y=x;for(let A=0;A<4;A++)r(new ti(.305,.081,12,8,.37),_,E,1.601,S).rotation.set(0,x,Us/4-.185+A*Us/2,"YXZ")}p(-.802,3.912,-.44,.044,1.467,.044),r(new Be(.054,12,8),_,-.802,4.646,-.44);let u=new Yt(1,1,18,4);r(u,a([1,.579,.725],.06),-.802,4.56,-.44).frustumCulled=!1;let{position:b,uv:M}=u.attributes;l.push(x=>{for(let E=0;E<M.count;E++){let S=M.getX(E),C=M.getY(E),A=ll(7*S-4.2*x)+.22*ll(12*S-6.8*x+C);b.setXYZ(E,-S*.916,-.275+(C-.5)*.54*(1-S)+S*(.046*A-.057),.123*A*S)}b.needsUpdate=!0,u.computeVertexNormals()})}var Us,lx,ll,Ns,hx,vu,ux,yu=ce(()=>{Fe();({PI:Us,cos:lx,sin:ll}=Math),Ns=[1.02,.993,.967],hx=[1,.499,.574],vu=[.58,.93,.889],ux=[[[1,.763,.844],vu],[[.648,.904,.996],[1,.753,.811]],[vu,[1,.75,.832]]]});function Ru(i,t){return i.replace(/void\s+main\s*\(\s*\)/,"void paintSurface()")+`
 void main(){
   paintSurface();
   float depthMetres=1./gl_FragCoord.w;
   ${t}
 }`}function Pu(i){return`uniform sampler2D horizon;
`+Ru(i,`
   if(depthMetres>${68}.){
     vec3 farColor=texelFetch(horizon,ivec2(gl_FragCoord.xy),0).rgb;
     gl_FragColor.rgb=mix(gl_FragColor.rgb,farColor,smoothstep(${68}.,${122}.,depthMetres));
   }`)}function Ro(i){return Ru(i,`
   gl_FragColor.a*=1.-smoothstep(${Hl}.,${$o}.,depthMetres);
   if(gl_FragColor.a<.001)discard;`)}var Ce,Kt,hl,bu,Su,wu,Tu,Eu,Au,ul,ve,Cu,un=ce(()=>{ai();Ce=`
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
`,Kt=`
varying vec3 wp;
varying vec2 st;
void main(){
 vec4 v=modelMatrix*vec4(position,1.);
 wp=v.xyz;st=uv;gl_Position=projectionMatrix*viewMatrix*v;
}`,hl=`
varying vec3 ray;
varying vec2 screen,skyHalf;
void main(){
 skyHalf=1./vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
 vec4 eye=inverse(projectionMatrix)*vec4(position.xy,1.,1.);
 ray=mat3(inverse(viewMatrix))*eye.xyz;
 screen=position.xy;gl_Position=vec4(screen,.999999,1.);
}`,bu=Ce+`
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
}`,Su=Kt.replace("void main()","attribute float beach; varying float sandDistance; void main()").replace("wp=v.xyz;","wp=v.xyz; sandDistance=beach;"),wu=Ce+`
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
}`,Tu=`
varying vec3 wp;varying vec2 st;
varying vec3 norm;
varying vec3 paint;
attribute vec3 color;
void main(){wp=position;st=uv;norm=normal;paint=color;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}
`,Eu=Ce+`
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
}`,Au=`
varying vec2 st;varying vec3 wp;varying vec3 paint;
attribute vec3 color;
attribute vec2 wind;
uniform float time;
void main(){
 wp=position;paint=color;st=uv;
 wp.x+=wind.x*(sin(1.66*time+wind.y)+.4*sin(time*.52+wind.y*2.3));
 wp.y+=wind.x*.47*cos(1.23*time+wind.y);
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`,ul=Ce+`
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
}`,ve=Ce+`
uniform sampler2D map;uniform vec3 hue;
void main(){
 vec4 tex=texture2D(map,st);
 if(tex.a<.06)discard;
 vec3 c=tex.rgb/max(.06,tex.a)*hue;
 gl_FragColor=vec4(haze(c,length(wp-cameraPosition)),tex.a);
}
`,Cu=`
uniform sampler2D horizon;
void main(){
 gl_FragColor=texelFetch(horizon,ivec2(gl_FragCoord.xy),0);
}`});function Iu({stop:i,box:t,path:e,spr:n,plant:s}){let{s:r,style:o}=i,{wall:a,roof:c,face:l,end:h,door:d,base:f,height:p,pitch:g,width:_}=gx[o],m=-3.915,u=f+p,b=_/2,M=o==="lemon"?3.53:4.1,x=(A,v)=>A+e(r)-e(r+v);function E(A,v,y,P,T,R,I=dr,O=0){t(x(A,y),v,r+y,P,T,R,I,0,O,!1)}E(m-M/2,u*.5,0,M,u,_,a),n(l,m+.013,f,r,_,p,Ke*.5,0,0),n(h,x(m-M*.5,-b-.016),f,r-b-.016,M,p,0,0,0,[.95,.951,.997]),E(m+.43,f*.5,0,1.21,f,_+.12);let S=o==="rose"?3:o==="lilac"?2:1;for(let A=0;A<S;A++){let v=(S-A)*f/(S+1);E(m+1.17+.28*A,v/2,d,.3,v,1.59)}for(let A of[-1,1]){let v=A*(b-.1),y=d+A*.875;if(E(m+.05,u*.5,v,.125,u,.11),o!=="peach"){for(let P of[v,y])E(m+.96,(u+f)/2,P,.129,p,.132);if(o!=="lemon"){for(let T of[.14,.788])E(m+.96,f+T,(v+y)*.5,.103,.094,Po(v-y));let P=Math.ceil(Po(v-y)/.235);for(let T=1;T<P;T++)E(m+.96,f+.45,y+(v-y)*T/P,.047,.69,.05)}}}if(o==="peach"){E(m-M/2,u+.144,0,M+.07,.32,_+.07),E(m-M/2,u+.31,0,M+.26,.095,_+.27,c),E(m-M/2,u+.47,0,2.27,.297,_-.94,a),E(m-M/2,u+.633,0,2.47,.087,_-.79,c);let A=(259/1022-.5)*_,v=f+p*(1-230/509),y=f+p*(1-475/509),P=.565,T=.252,R=[1,.964,.892];for(let I of[-1,1])E(m+.031,(v+y)*.5,A+I*P,.033,v-y,T,R);for(let I=0;I<44;I++){let O=Ke*(I+.5)/44,F=A+P*fr(O);t(x(m+.031,F),v+P*_i(O),r+F,.051,T,.033,R,Ke/2,O-Ke/2,!1)}for(let I of[-1,1])E(m+.42,u-.56,d+I*.93,.72,.124,.09,c);for(let I=-6;I<=6;I++)E(m+.43,u-.436,d+I*.16,1.244,.117,.16,I%2?c:dr);n("wild3",m+.286,1.72,r+1.5,2.039,1.79,.88,.06,.012)}else{let A=u+M*.5*Math.tan(g),v=M*.5+.304;for(let P of[-1,1]){E(m-M/2+P*v*.5,A-Math.tan(g)*v*.5,0,v/fr(g),.177,_+.57,c,-P*g);for(let T of[-1,1])E(m-M/2+P*v*.5,A-Math.tan(g)*v*.5,T*(b+.292),v/fr(g),.17,.105,dr,-P*g)}let y=Math.ceil((A-u)/.064);for(let P=0;P<y;P++)E(m-M/2,u+(P+.5)*.064,0,M*(1-P/y),.065,_-.024,a);if(E(m+.565,u-.096,0,1.37,.146,_+.34),o==="lemon"){for(let P=-17;P<=17;P++)E(m+.63,u+.052,.17*P,1.58,.142,.171,P%2?Io:dr,-.177);E(m+1.387,u-.14,0,.11,.165,_+.14,Io)}o==="lilac"&&(E(m-3.04,u+.63,1.57,.55,1.95,.58,dr),E(m-3.04,u+1.59,1.57,.669,.143,.699,c),n("details1",m+1.103,u-.881,r+d,.326,.68,.672,.07,.002))}for(let A of[-1,1])s("garden0",-2.61,.01,r+A*(b+.21),1.41,1.16,.57),s("garden3",-2.293,.023,r+A*(b-.31),.92,.477,.71);let C=d<0?1:-1;if(o!=="rose")for(let A=-1;A<=1;A++)s(A===0?"garden2":"garden3",-2.64,.037,r+C*(1.59+A*.477),.907,.441+A*.061,.79);s("cove5",-2.234,.004,r+C*1.58,1.618,.216,.984)}function fl(i){let{root:t,stop:{s:e,type:n},path:s,mesh:r,material:o,random:a}=i,c=new re,l=a(Math.round(e*2931)),h=new Set,d=[];c.position.set(s(e),0,-e),t.add(c);function f(u,b,M=0,x=0,E=0,S=c){return h.add(b),r(u,b,S,M,x,E)}function p(u,b=.4){return o(vx,xx,{color:{value:new k(...u)},gloss:{value:b}})}function g(u,b,M,x,E,S=.013){let C=f(new lr(1,64),E,u,S,b);return C.rotation.x=-Ke/2,C.scale.set(M,x,1),C}function _(u,b,M,x){let E=o(Kt,`varying vec2 st;void main(){
      gl_FragColor=vec4(.254,.155,.345,.43*(1.-smoothstep(.22,.5,length(st-.5))));
    }`,{},{transparent:!0,depthWrite:!1});return g(u,b,M,x,E,.026)}let m={...i,group:c,s:e,r:l,add:f,enamel:p,disk:g,shade:_,motions:d};return n==="lookout"?_u(m):i.stop.byRail?_x(m):["bike","surfboards","frog"].includes(n)?yx(m):Mx(m),{update(u,b=u){for(let M of d)M(u,b)},dispose(){c.userData.dispose?.(),h.forEach(u=>u.dispose())}}}function _x(i){let{stop:{type:t},s:e,slope:n,plant:s,spr:r,shade:o}=i,a=-Ke/2-Math.atan(n(e))+.32;for(let c of[-1,1])s("cove5",1.926,.023,e+c*.64,1.13,.167,-1.05);t==="surfboards"?(r("details3",1.69,.074,e,-1.094,2.113,a,.027,0,[1,1,1],-.16),o(1.71,0,.32,.81).rotation.z=a+Ke/2,s("cove5",1.833,.057,e,.992,.21,-1.24)):Lu(i)}function yx(i){let{stop:{type:t},s:e,r:n,plant:s,spr:r,shade:o,box:a}=i;for(let c=-2;c<=2;c++)s(c%2?"garden2":"wild2",-3.85-.46*n(),-.05,e+c*.83,2.18,1.53+1.25*n(),.6+n()*.24),s(c%3?"cove5":"garden1",-2.21,.017,e+c*.72,.938,.11+.083*n(),.76);for(let c of[-1,1])s(c===1?"garden3":"garden0",-2.63,.014,e+c*1.43,1.17,.38+.33*n(),.87);if(t==="bike")r("cove2",-2.41,-.009,e,1.894,1.38,.91,.022,0),o(-2.41,0,.263,1.15).rotation.z=-.66;else if(t==="surfboards"){let c=[.89,.737,.55];for(let l of[-1,1])a(-2.765+l*.3,.565,e+l*.32,.103,1.13,.103,c);a(-2.765,.99,e,1.26,.115,.103,c,.817),r("details3",-2.49,.019,e,1.1,2.112,.817,.032,0,[1,1,1],-.106),o(-2.63,.1,.51,.874).rotation.z=-.73}else Lu(i)}function Mx(i){let{stop:{type:t},disk:e,shade:n,enamel:s,plant:r,s:o,r:a}=i,c=t==="fountain",l=c?-3.57:-3.94;e(l,0,c?1.64:1.99,3.93,s([.988,.872,.764],0)),n(l-.18,.14,1.677,c?1.57:3.66);for(let h=-6;h<=6;h++)r(h%2?"garden2":"wild2",-5.9-a()*.69,-.04,o+h*.728,1.893,1.26+1.22*a(),.684),Po(h)>4&&r(h%2?"garden0":"garden3",-2.671,.019,o+h*.722,1.35,.78+a()*.38,.667);c||(r("wild2",-3.61,.008,o-4.39,2.33,2.04+.23*a(),.31),r("garden0",-2.962,.015,o-4.38,1.72,1.33+.21*a(),.42));for(let h=-8;h<=8;h++){let d=a();r(h%3?"cove5":"garden1",-2.05,.008,o+h*.45,.722,.139+.119*d,.927)}c?Sx(i):bx(i)}function bx({stop:i,group:t,s:e,slope:n,sheets:s,material:r,add:o,enamel:a,shade:c,plant:l}){let h=i.type==="ice",d=h?509:1018,f=h?.00566:.00517,p=h?904:926,g=h?522:519,_=h?.892:.911,m=new re;t.add(m),m.position.set(-3.936,.015,0),m.rotation.y=-.094-Math.atan(n(e));let u=r(Kt,ve.replace("tex.a<.06","tex.a<.37"),{map:{value:s.vans0.map},hue:{value:new k(1,1,1)}},{transparent:!0});u.forceSinglePass=!0;let b=a([.363,.304,.367],.135),M=a([.898,.842,.899],1),x=a([1,.931,.827],.69),E=a(h?[1,.608,.711]:[.416,.835,.811],.6),S=I=>(g-I)*f,C=I=>(d-I)*f,A=(I,O,F,z,N)=>o(I,O,F,z,N,m),v=(I,O,F,z,N,U,G)=>A(new wn(z,N,U),G,I,O,F);function y(I,O,F,z,N,U,G){let X=A(new Be(1,32,16),G,I,O,F);return X.scale.set(z,N,U),X}let P=h?[[111,310,1100],[144,293,1092],[270,235,1091],[289,175,1088],[318,143,1080],[356,140,1080],[421,139,1080],[449,124,1073],[460,157,1085]]:[[627,250,1115],[653,207,1083],[751,148,1062],[773,132,1057],[853,112,1053],[914,110,1053],[944,107,1048],[960,119,1057]],T=h?156:174;function R(I){let F=new Yt(1,1,32,P.length-1),{position:z,uv:N}=F.attributes;P.forEach(([G,X,K],st)=>{for(let B=0;B<=32;B++){let W=B/32,$=st*33+B,et=_*(1230-K)/T,at=I===0?(2*W-1)*et:I*(et+(.897-et)*J(0,.278,W)),ot=I===0?X:X+W*(p-X),ht=I===0?.047*(1-(2*W-1)**2):0;z.setXYZ($,at,C(G),S(ot)+ht),N.setXY($,(I===0?K+2*W*(1230-K):ot)/1536,1-G/1024)}});let U=A(F,u,0,0,0);U.renderOrder=2}R(1),R(-1),R(0),v(0,.738,.042,1.615,.727,3.754,E),v(0,1.38,-.352,1.386,.81,3.107,x),y(0,h?2.18:1.92,-.232,.841,.112,1.649,x);for(let I of[-1,1]){let O=h?268:730,F=v(I*.869,C(O)-.118,S(h?241:160),.033,.342,.035,M);F.rotation.z=-I*.454,y(I*.947,C(O),S(h?241:160),.094,.102,.041,M);for(let z of h?[251,752]:[289,776]){let N=(h?65:71)*f,U=A(new bo(N,N,.202,48),b,I*(_-.106),N,S(z));U.rotation.z=Ke*.5;let G=A(new ti(N*.863,N*.126,12,44),b,I*(_+.003),N,S(z));G.rotation.y=Ke*.5;let X=new lr(N*.951,52),{uv:K}=X.attributes;for(let B=0;B<K.count;B++)K.setXY(B,(z+(K.getX(B)-.5)*(h?124:136))/1536,1-((h?444:948)-(K.getY(B)-.5)*(h?124:136))/1024);A(X,u,I*(_+.032),N,S(z)).rotation.y=I*Ke/2;let st=c(0,0,.405,.495);m.add(st),st.position.set(I*(_-.074),.019,S(z))}}if(h){v(.947,C(141),S(663),.155,.044,2.21,x),v(1.019,C(331),S(662),.297,.067,2.309,a(Io));let I=r(Kt,ve.replace("tex.a<.06","tex.a<.42"),{map:{value:s.vans1.map},hue:{value:new k(1,1,1)}},{transparent:!0}),O=A(new Yt(.697,.717),I,0,2.582,S(611));O.rotation.y=.508,l("garden2",-2.845,.021,e+2.83,1.357,.856,.581),l("garden1",-2.38,.024,e+2.425,1.042,.477,.684)}else{let I=a([.82,.544,.312],.4);for(let O of[-.83,.83]){for(let F of[-.61,.61])v(F,1.978,O,.059,.13,.09,M);v(0,2.046,O,1.39,.069,.11,I)}}}function Sx({s:i,group:t,material:e,add:n,enamel:s,disk:r,plant:o,motions:a,r:c}){let l=s([1,.897,.811],.34),h=s([1,.971,.925],.49);function d(M,x){let E=new Mo(M.map(([S,C])=>new It(S,C)),76);return n(E,x,-3.55,0,0)}function f(M,x,E,S){let C=n(new ti(M,E,10,72),S,-3.55,x,0);C.rotation.x=Ke*.5}d([[0,.026],[1.174,.026],[1.21,.089],[1.182,.152],[1.129,.178],[1.119,.426],[1.182,.464],[1.098,.504],[1.055,.431],[.994,.289],[0,.269]],l),f(1.167,.472,.055,h),f(1.167,.155,.022,h),d([[.38,.307],[.385,.517],[.268,.588],[.175,.65],[.136,.887],[.186,1.069],[.299,1.12],[.432,1.223],[.663,1.303],[.649,1.351],[.589,1.367],[.5,1.284],[0,1.258]],h),f(.635,1.33,.043,h),f(.325,.553,.024,l),f(.171,1.046,.02,l),d([[.162,1.289],[.15,1.41],[.072,1.53],[.108,1.734],[.275,1.819],[.364,1.876],[.303,1.916],[.21,1.88],[0,1.864]],l),f(.349,1.89,.028,h);let p=e(Kt,Ce+`
    void main(){
      float flash=sin(st.y*26.-time*9.+wp.x*7.)*.5+.5;
      float glow=.41+.35*flash+.23*sin(st.x*12.566);
      gl_FragColor=vec4(mix(vec3(.407,.916,.999),vec3(1.,1.,.981),glow),.49+.38*glow);
    }`,{},{transparent:!0,depthWrite:!1}),g=e(Kt,Ce+`
    void main(){
      float d=length(st-.5);
      float r=sin(d*82.-time*5.+clouds(wp.xz)*3.);
      float a=clouds(wp.xz*.66+time*.081);
      vec3 c=mix(vec3(.153,.765,.824),vec3(.879,1.,1.),.55*a+.21*r+.19);
      gl_FragColor=vec4(c,1.);
    }`);r(-3.55,0,1.072,1.072,g,.44),r(-3.55,0,.619,.619,g,1.34),r(-3.55,0,.332,.332,g,1.903);let _=[];for(let[M,x,E,S,C,A,v]of[[7,1.91,.012,.24,1.91,.47,.014],[10,1.905,.337,.54,1.35,.016,.019],[15,1.35,.64,.91,.45,.042,.023]])for(let y=0;y<M;y++){let R=function(N){let U=E+(S-E)*N;return new k(-3.55+U*fr(P),x-(x-C)*N*N+4*N*(1-N)*T,U*_i(P))},P=y*2*Ke/M+.214,T=A*(.82+c()*.32),I=Array.from({length:14},(N,U)=>R(U/13)),O=n(new Ps(new Xi(I),18,v,6,!1),p);O.renderOrder=2;let F=R(1),z=n(new ti(.058,.009,6,24),h,F.x,C+.012,F.z);z.rotation.x=Ke/2;for(let N=0;N<3;N++)_.push({jet:R,phase:c(),rate:1.32+c()*.36,a:P})}let m=e(Kt.replace("modelMatrix*vec4(position,1.)","modelMatrix*instanceMatrix*vec4(position,1.)"),"void main(){gl_FragColor=vec4(.931,1.,1.,.8);}",{},{transparent:!0,depthWrite:!1}),u=new vo(new Be(1,6,5),m,_.length);t.add(u),u.frustumCulled=!1,u.renderOrder=2.1;let b=new rn;a.push(M=>{_.forEach(({jet:x,phase:E,rate:S,a:C},A)=>{let v=(M*S+E)%1;b.position.copy(x(v)),b.position.x+=.036*fr(C+E*15),b.position.z+=.036*_i(C+E*15),b.position.y+=.104*_i(Ke*v)*E,b.scale.set(.014,.019+v*.023,.014),b.updateMatrix(),u.setMatrixAt(A,b.matrix)}),u.instanceMatrix.needsUpdate=!0}),t.userData.dispose=()=>{u.dispose(),m.dispose()};for(let M of[-1,1])o("garden1",-3.816,.01,i+M*1.83,1.64,.873,.863),o("garden2",-4.173,.015,i+M*1.54,1.239,1.133,.853)}function Lu({s:i,stop:t,sheets:e,material:n,add:s,shade:r,spr:o,motions:a,speed:c}){let l=t.byRail?-1:1;o("cove5",-2.21*l,.02,i+.146,1.29,.598,.783*l,.071,.005);let h=n(Kt,ve.replace("tex.a<.06","tex.a<.32"),{map:{value:e.cove4.map},hue:{value:new k(1,.986,.998)}},{transparent:!0}),d=new Yt(1,1,34,26),{uv:f,position:p}=d.attributes,g=t.byRail?1.887:-1.986,_=s(d,h,g,t.byRail?.098:.067,0);_.scale.x=l,_.frustumCulled=!1,_.renderOrder=3,r(g,0,.39,.246),a.push((m,u)=>{let b=u-(i-3.97)/c,M=1-J(.018,.099,Po(b-.18)),x=.013*_i(5.1*m)+.043*Math.max(0,_i(m*3.21))**5;_.rotation.set(0,l*(.329+.054*_i(2.43*m)),.031*_i(1.97*m));for(let E=0;E<p.count;E++){let S=f.getX(E)-.5,C=f.getY(E),A=Math.exp(-27*((S-.202)**2+(C-.364)**2)),v=Math.exp(-63*((S-.064)**2+(C-.776)**2));p.setXYZ(E,.367*(S+x*A),.34*(C-.03-x*A+(.776-C)*v*M),.075*A)}p.needsUpdate=!0})}var Ke,_i,fr,Po,dr,Io,px,mx,gx,xx,vx,Du=ce(()=>{Fe();yu();un();We();({PI:Ke,sin:_i,cos:fr,abs:Po}=Math),dr=[1,.975,.949],Io=[.61,.898,.898],px=[.814,.726,.925],mx=[1,.76,.812],gx={peach:{wall:[1,.83,.699],roof:[.95,.627,.478],face:"cottages0",end:"cottages3",door:-1.25,base:.16,height:2.95,pitch:0,width:5.58},lilac:{wall:px,roof:[.623,.686,.91],face:"cottages1",end:"cottages4",door:1.04,base:.35,height:2.75,pitch:.534,width:5.33},lemon:{wall:[1,.904,.602],roof:Io,face:"cottages2",end:"cottages5",door:0,base:.21,height:2.77,pitch:.192,width:5.78},rose:{wall:mx,roof:[1,.868,.898],face:"house0",end:"house0",door:0,base:.48,height:2.84,pitch:.314,width:5.25}};xx=Ce+`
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
  }`,vx=Kt.replace("void main()","varying vec3 worldNormal;void main()").replace("wp=v.xyz;","worldNormal=mat3(modelMatrix)*normal;wp=v.xyz;")});function Ex(i){return{y:ml+2.935-4.905*i*i,travel:3.78*i,pitch:Math.atan2(-9.81*i,3.78)-.212,kick:.315*Zi(5.04*i+.81)+.136*Zi(9.1*i)}}function Uu({scene:i,sheets:t,mesh:e,material:n,coast:s,path:r,speed:o}){let a=new re;i.add(a);let c=ve.replace("if(tex.a<.06)discard;",`
    if(tex.a<.245||wp.y<-.699)discard;
    tex*=vec4(.995,.99,1.,1.);
  `).replace("gl_FragColor=vec4(haze(c,length(wp-cameraPosition)),tex.a);",`
    gl_FragColor=vec4(mix(c,vec3(.77,.939,1.),.051),smoothstep(.25,.76,tex.a)*intensity);
  `);function l(m){let u=n(Kt,`uniform float intensity;
`+c,{map:{value:t[m].map},hue:{value:new k(1,1,1)},intensity:{value:1}},{transparent:!0,depthWrite:!1});return u.forceSinglePass=!0,u}let h=new Yt(1,1,64,30),{position:d,uv:f}=h.attributes,p=e(h,l("cove0"),a);p.frustumCulled=!1,p.renderOrder=2;let g=[];for(let m=0;m<f.count;m++){let u=(f.getX(m)-.55)*3.14,b=(f.getY(m)-.59)*1.698,M=.081+.157*u-.129*u*u,x=Math.sqrt(Math.max(0,1-(u/1.46)**2-((b-M)/.357)**2)),E=J(.056,.335,M-b)*J(-.35,.21,u)*(1-J(.51,.82,u));g.push({x:u,y:b,z:x*.264+.21*E,tail:1-J(-1.052,-.293,u)})}let _=[-1,1].map(m=>{let u=e(new Yt(1,1),l("cove1"),a);u.renderOrder=m<0?1.85:2.2;let b=e(new So(.805,1,44),new Un({color:16449535,transparent:!0,depthWrite:!1}),a);return b.renderOrder=1.76,b.rotation.x=-Tx/2,{spray:u,foam:b,side:m}});return(m,u,b)=>{let M=I=>b?.cue(I,I.breach,1.85)??m,x=s.events.find(I=>I.breach!==void 0&&wx(M(I)-I.breach)<1.85);if(a.visible=!!x,!x)return;let E=x.breach,S=M(x)-E,C=E*o,A=Math.atan((r(C+6.44)-r(C-1.14))/7.58+.039),v=Math.max(.39,.481+A),y=Math.max(19.58,(13.92-r(C))/Zi(v)),P=r(C)+y*Zi(v),T=-C-y*pl(v);a.position.set(P,ml,T),a.rotation.y=-v;let R=Ex(S);p.position.set(R.travel,R.y-ml,0),p.rotation.z=R.pitch,p.scale.setScalar(1.139);for(let I=0;I<g.length;I++){let{x:O,y:F,z,tail:N}=g[I],U=N*R.kick;d.setXYZ(I,(O+.648)*pl(U)-(F+.031)*Zi(U)-.648,(O+.648)*Zi(U)+(F+.031)*pl(U)-.031,z+.054*N*Zi(9*S))}d.needsUpdate=!0;for(let{side:I,spray:O,foam:F}of _){let z=S-(I<0?-.944:.568),N=J(0,.09,z)*(1-J(.32,1.14,z));if(F.visible=O.visible=N>0,!O.visible)continue;let U=.55+.79*Math.sqrt(z),G=.065+1.32*Math.max(0,1-((z-.32)/.56)**2);O.scale.set(2.89*U,G,1),O.position.set(I*3.022,G*.46,.173),O.material.uniforms.intensity.value=N*.938,F.position.set(I*3.02,.028,0),F.scale.set(U*1.62,U*1.26,1),F.material.opacity=N*.85}}}var Zi,pl,wx,Tx,ml,Nu=ce(()=>{Fe();un();We();({sin:Zi,cos:pl,abs:wx,PI:Tx}=Math),ml=-.69});function Ou(i,t){if(!Fu[i])return t;let[e,n]=Ax[i],s=`
    vec3 pink=vec3(1.,.658,.823), lilac=vec3(.82,.71,.986), blue=vec3(.713,.893,1.);
    float lightness=dot(c,vec3(.31,.55,.14));
    vec3 finish;
    float base;
    ${Fu[i]}
    float face=h(${e}-.012,${e}+.012,st.y)*(1.-h(${n}-.012,${n}+.012,st.y));
    vec3 post=mix(lilac,pink,.46)+.094+.86*(lightness-.688);
    c=mix(post,finish+.94*(lightness-base),face);
  `;return t.replace(" c=mix(c,vec3(1.,.84,.905),.058);",s)}var Fu,Ax,zu=ce(()=>{Fu={trail0:`
    float shell=h(.43,.48,st.x)*h(.012,.081,c.r-c.g+.037);
    float star=h(.039,.125,c.r-c.g)*(1.-h(.35,.445,st.x));
    finish=mix(blue,lilac,shell);
    finish=mix(finish,pink,star);
    base=.663+.133*shell;
  `,trail1:`
    float sea=h(.023,.18,c.g-c.r);
    float dolphin=(1.-sea)*(1.-h(.036,.118,c.r-c.g));
    finish=mix(mix(pink,blue,sea),lilac+vec3(.089,.109,.045),dolphin);
    base=.727-.072*sea+.079*dolphin;
  `,trail2:`
    float sunshine=h(.034,.158,c.g-c.b);
    float foam=(1.-sunshine)*h(.73,.87,lightness)*(1.-h(.735,.76,st.y));
    finish=mix(mix(lilac,pink,sunshine),blue,foam);
    base=.695+.10*sunshine+.062*foam;
  `,trail3:`
    float blossom=h(.068,.24,c.r-c.g);
    float leaf=h(.004,.078,c.g-c.r);
    float arrow=h(.536,.6,st.x)*(1.-h(.035,.13,c.g-c.b));
    finish=mix(blue,pink,blossom);
    finish=mix(finish,lilac,leaf);
    finish=mix(finish,vec3(1.,.951,.998),arrow);
    base=.813-.238*blossom-.381*leaf+.069*arrow;
  `,details2:`
    float top=h(.638,.682,st.y);
    float symbol=h(.829,.938,lightness);
    finish=mix(mix(lilac,blue,top),vec3(1.,.975,1.),symbol);
    base=.744+.132*symbol;
  `},Ax={trail0:[.47,.916],trail1:[.423,.914],trail2:[.526,.941],trail3:[.54,.902],details2:[.415,.874]}});function Ix(i,t){let e=i-t*.94;return{x:1.14+.31*Math.tanh((e+.8)/3.55)+.032*ye(1.52*e)-.628*t,z:.06+.87*Math.tanh(e/4.6)+.037*ye(.84*e)+.69*t}}function Vu({root:i,path:t,station:e,speed:n,material:s,mesh:r,sheets:o,spr:a,plant:c,random:l,swan:h=!1}){let d=l(26781+Math.floor(e*100)),f={lead:{value:new It},follow:{value:new It},swan:{value:h},ducks:{value:[h?o.swan0.map:o.pond0.map,o.pond1.map]}},p=new Yt(1,1,8,64),{position:g,uv:_}=p.attributes;for(let x=0;x<g.count;x++){let E=e+ku*(_.getY(x)*2-1);g.setXYZ(x,t(E)+pr+Bu*(_.getX(x)*2-1),Lo,-E)}let m=r(p,s(Kt,Px,f),i),u=[m.material];for(let x=0;x<63;x++){let E=x*Cx*2/63,S=ei(E),C=ye(E),A=pr+Bu*S,v=e+ku*C,y=S>.2,P=y?.42+.15*d():.52+.38*d();if(a("pond5",A,.004,v,(d()<.5?-1:1)*P,P*(y?.39:.51),.32+Rx(S)*.77,.1,0,[.99,.998,1]),y)c("wild1",A+.08,.031,v,.411,.117+d()*.052,.94),d()<.34&&c("garden1",A+.16,.03,v-.1,.43,.18,.74);else{let T=.65+.72*d();d()<.62&&a("pond4",A+.13*S,.02,v+.21*C,T*.84,T*.61,.42+.45*d(),.09,.017),c(d()<.53?"garden0":"garden2",A+.69*S,.016,v+.56*C,1.45,1.09+d()*.72,.67),c("wild2",A+1.7*S,-.09,v+1.2*C,2.91,2.63+d(),.71)}}for(let x of[-1,1])for(let E=0;E<5;E++){let S=-2.11-E*.61,C=e+x*(4.63+.56*d());c(E%2?"garden3":"garden1",S,.024,C,1.34,.41+E*.18,.79)}let b=[[-.3,-3.5],[-.56,-3.17],[.21,-2.82],[-1.2,-1.45],[-1.4,-.84],[-.74,.76],[-1.02,.32],[-.11,2.73],[.37,3.29],[-.41,3.58],[.87,-1.84]];for(let[x,E]of b){let S=.429+d()*.33;h&&Math.abs(E)<1.65||a(d()<.59?"pond2":"pond3",pr+x,Lo+.015,e+E,S,S*.458,.51,.062,.003,[1,1,1],-.15)}let M=[0,1].map(x=>{if(h)return Dx({root:i,path:t,station:e,material:s,mesh:r,sheets:o,paints:u,uniforms:f},x);let E=new Yt(1,1,42,32),{position:S,uv:C}=E.attributes,A=[],v=o["pond"+x].map,y=s(Kt,ve,{map:{value:v},hue:{value:new k(1,.998,.984)}},{transparent:!0});y.forceSinglePass=!0;let P=r(E,y,i);u.push(y),P.renderOrder=2.3;let T=x?.397:.452;for(let R=0;R<C.count;R++){let I=C.getX(R)-.5,O=C.getY(R)*.793-.074,F=J(.23,.48,O)*J(-.13,.041,I),z=Math.sqrt(Math.max(0,1-(I/.44)**2-((O-.178)/.221)**2))*.127;A.push({x:I,y:O,head:F,depth:z})}return R=>{let{x:I,z:O}=Ix(R,x);(x?f.follow:f.lead).value.set(I,O);let F=e+O,z=R-x*1.38,N=ye(6.12*z+.21*ye(1.74*z)),U=.46+.086*ye(.94*z),G=.081*ye(2.17*z)+.145*Math.pow(Math.max(0,ei(z*1.4-.56)),9);P.position.set(t(F)+pr+I,Lo+.005*N,-F),P.rotation.set(-.065,U,.029*ei(6.12*z),"YXZ");for(let X=0;X<A.length;X++){let{x:K,y:st,head:B,depth:W}=A[X],$=B*G,et=K-.148,at=st-.284;S.setXYZ(X,T*(.148+et*ei($)+at*ye($)),T*(.284+at*ei($)-et*ye($)+B*.009*N),T*W)}S.needsUpdate=!0}});return{update(x,E,S){let C=(e-5.15)/n,A=(S?.cue(m,C,4)??x)-C;M.forEach(v=>v(A))},dispose(){u.forEach(x=>x.dispose())}}}function Lx(i,t=0){let e=t?-1:1,n=J(-7,-.85,i)*(1-J(.72,6.3,i)),s=i-t*1.13,r=.9-.355*n-.105*J(.72,6.3,i);return{x:.1+.12*Math.tanh((i+1.6)/5)-e*r,z:-e*.284+.1*Math.tanh((i+1)/3)+.024*ye(.65*s),yaw:.393+.049*n+.059*ye(.77*s),dip:.154*J(-4.5,-3.4,s)*(1-J(-3.15,-1.98,s))+.031*ye(1.75*s),bob:.007*ye(s*2.23+.31*ye(s))}}function Dx({root:i,path:t,station:e,material:n,mesh:s,sheets:r,paints:o,uniforms:a},c){let l=gl[c],h=new Yt(1,1,94,48),{position:d,uv:f}=h.attributes,p=[],g=ve.replace("if(tex.a<.06)discard;","if(tex.a<.18||wp.y<.047)discard;"),_=n(Kt,g,{map:{value:r.swan0.map},hue:{value:new k(1,1,1)}},{transparent:!0});_.forceSinglePass=!0;let m=s(h,_,i);m.scale.set(c?-l:l,l,l),m.frustumCulled=!1,m.renderOrder=2.3,o.push(_);for(let u=0;u<f.count;u++){let b=f.getX(u)-.5,M=(f.getY(u)-.065)*.5,x=J(.32-.47*M,.355-.47*M,b)*J(.072,.221,M),E=x*J(.282,.371,M),S=(1-x)*J(.088,.315,M),C=(v,y)=>Math.sqrt(Math.max(0,1-v*v-y*y)),A=.142*C((b+.023)/.458,(M-.048)/.321)*(1-x)+x*(.019+.023*C((b-.333)/.091,(M-.38)/.084));p.push({x:b,y:M,neck:x,skull:E,wing:S,depth:A})}return u=>{let{x:b,z:M,yaw:x,dip:E,bob:S}=Lx(u,c),C=e+M,A=u-1.13*c,v=t(e)+b;(c?a.follow:a.lead).value.set(v-t(C),M),m.position.set(v+pr,Lo+S,-C),m.rotation.set(-.048,x,.009*ye(A*1.66),"YXZ");for(let y=0;y<p.length;y++){let{x:P,y:T,neck:R,skull:I,wing:O,depth:F}=p[y],z=E*I,N=.87*E*R,U=P-.306,G=T-.374,X=.306+U*ei(z)+G*ye(z)-.376,K=.374+G*ei(z)-U*ye(z)-.101,st=O*(.018+.013*ye(1.52*A));d.setXYZ(y,.376+X*ei(N)+K*ye(N),.101+K*ei(N)-X*ye(N)+st*.36,F+st+I*.018*ye(1.87*A))}d.needsUpdate=!0}}var ei,ye,Cx,Rx,pr,Bu,ku,Lo,gl,Px,Gu=ce(()=>{Fe();un();We();({cos:ei,sin:ye,PI:Cx,abs:Rx}=Math),pr=-3.84,Bu=1.93,ku=4.58,Lo=.047,gl=[1.32,1.245],Px=Ce+`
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
    c=swanWake(p,lead,1.,${gl[0]},0.,rip,c);
    c=swanWake(p,follow,-1.,${gl[1]},2.3,rip,c);
  }else{
    c=wake(p,lead,0.,ducks[0],c);
    c=wake(p,follow,2.6,ducks[1],c);
  }
  gl_FragColor=vec4(haze(c,length(cameraPosition-wp)),1.);
}`});function*Ux(i){let t=i(904133),e=i(47143),n=e()<.5?0:1,s=18+18*t();for(;;){let r=s+5+3*t(),o=r+8+7*t(),a=o+8+4*t(),c=.77+.21*t(),l=.069+.084*t(),h=n===0,d=h?e()*2-1:0;h?n=e()<.5?1:2:n--,yield{start:s,peak:r,ease:o,end:a,strength:c,wind:l,sunny:h,arc:d},s=a+74+58*t()}}function Nx(i){let t,e,n=1/0;return s=>{for(s<n&&(t=Ux(i),e=t.next().value),n=s;s>e.end+16;)e=t.next().value;let{start:r,peak:o,ease:a,end:c,strength:l,wind:h,sunny:d,arc:f}=e,p=J(r-4,o,s)*(1-J(a,c+5,s)),g=d?.19*p:p,_=d?J(r+1.25,o+3.5,s)*(1-J(a+1,c+3.5,s)):0,m=J(r,o+4,s)*(1-J(a+4,c+16,s)),u=l*J(r,o,s)*(1-J(a,c,s));return{mist:g,wet:m,amount:u,wind:h,rainbow:_,arc:f}}}function Hu({scene:i,random:t,uniforms:e,shift:n,speed:s}){let r=Nx(t),o=t(371019),a=new To,c=[-1,-1,0,1,-1,0,1,1,0,-1,1,0,-1,-1,1,1,-1,1,1,1,1,-1,1,1];a.setAttribute("position",new Jt(c,3)),a.setIndex([0,1,2,0,2,3,4,6,5,4,7,6]),a.instanceCount=4200;for(let[d,f]of[["seed",4],["sizeAndDensity",2]]){let p=Float32Array.from({length:a.instanceCount*f},o);a.setAttribute(d,new Cs(p,f))}let l=new $e({vertexShader:Fx,fragmentShader:Ox,transparent:!0,depthWrite:!1,uniforms:{time:e.time,rain:e.rain,breeze:{value:0},pathShift:{value:n},walkSpeed:{value:s},focal:{value:1}}}),h=new ge(a,l);return h.frustumCulled=!1,h.renderOrder=9,i.add(h),(d,f,p,g=1)=>{let{amount:_,mist:m,wet:u,wind:b,rainbow:M,arc:x}=r(d);e.bow.value.set(M,x),e.rain.value=_,e.mist.value=m,e.wet.value=u,l.uniforms.walkSpeed.value=s*g,l.uniforms.breeze.value=b,l.uniforms.focal.value=p*.5*f.projectionMatrix.elements[5],h.visible=_>0}}var Fx,Ox,Wu=ce(()=>{Fe();We();Fx=`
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
}`,Ox=`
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
}`});function dn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;mr.copy(t),mr[n]=0,mr.normalize();let l=.5*o/(o+a),h=1-mr.angleTo(i)/c;return Math.sign(mr[e])===1?h*l:a/(o+a)+l+l*(1-h)}var mr,Do,Xu=ce(()=>{Fe();mr=new k;Do=class extends wn{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new k,c=new k,l=new k(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,g=new k,_=.5/s;for(let m=0,u=0;m<h.length;m+=3,u+=2)switch(a.fromArray(h,m),c.copy(a),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),h[m+0]=l.x*Math.sign(a.x)+c.x*r,h[m+1]=l.y*Math.sign(a.y)+c.y*r,h[m+2]=l.z*Math.sign(a.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/p)){case 0:g.set(1,0,0),f[u+0]=dn(g,c,"z","y",r,n),f[u+1]=1-dn(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),f[u+0]=1-dn(g,c,"z","y",r,n),f[u+1]=1-dn(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),f[u+0]=1-dn(g,c,"x","z",r,t),f[u+1]=dn(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),f[u+0]=1-dn(g,c,"x","z",r,t),f[u+1]=1-dn(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),f[u+0]=1-dn(g,c,"x","y",r,t),f[u+1]=1-dn(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),f[u+0]=dn(g,c,"x","y",r,t),f[u+1]=1-dn(g,c,"y","x",r,e);break}}}});function Bx({kind:i,when:t,seed:e,mirror:n,shore:s},r){let o=r-t,a=xr[i],c=(n?1:-1)*(i==="gull"?-1:1),l=i==="gull",h=i==="bluebird",d=2*gr*(a.hz*(.94+.12*e)*o+.093*pe(2.8*o+e)+e),f=l?1-J(-1.46,-.73,o)+J(.81,1.42,o):h?.99-.82*J(.06,.25,o)*(1-J(.34,.49,o)):.94-.51*J(-.93,-.52,o)*(1-J(-.31,-.04,o)),p=a.bank*ke(1.91*o+e*3.8)+.17,g=(l?.13:h?.28:.27)*(.76+.48*e),_=(h?.14:.086)*ke(o*(h?4.54:2.08)+e),m=a.depth+.82*(e-.5)-.79*o-.19*o*o+(s&&l?1.25:0);return{x:c*(o*a.speed+.16*pe(1.55*o))+(l?1.85:.49),height:a.height+(s&&l?.23:0)+.28*(e-.5)+g*pe(o*(h?4.54:2.08)+e)+.074*o*o-.036*f*pe(d-.56)*(h?.37:1),d:m,dir:c,bank:p,pitch:_+.035*o-.035*f*pe(d+.15),yaw:-Math.atan2(.79+.38*o,a.speed),angle:.151+a.amplitude*f*pe(d),wrist:.144+(a.amplitude-.043)*f*pe(d-.74)-a.flex*f*yi(0,ke(d)),fold:f*yi(0,ke(d-.12)),phase:d}}function Vx({kind:i,when:t,seed:e,depart:n},s){let r=xr[i],o=s-t,a=o-n,c=r.speed*(.91+.16*e),l=O=>O<0?0:O<1.24?O*O/2.48:O-.62,h=l(-o),d=l(a),f=c*(d-h),p=2*gr*(r.hz*(1.11-.1*e)*o+.081*pe(o*4.3)+e),g=J(-.92,-.24,o)-J(0,.47,o),_=J(.012,.54,o)-J(-.43,-.016,a),m=J(-.69,-.19,o)-J(.04,.51,a),u=J(-.03,.102,o)-J(.102,.42,o),b=J(-.43,-.126,a)-J(-.126,.016,a),M=J(-2,-1.67,o)*(1-J(-1.31,-.97,o)),x=J(.06,1.5,-o)+J(.04,.81,a),E=(1-.44*g-.68*M)*(1-_),S=_*(.6*pe(o*3.2+e)+.4*pe(o*5+e*6)),C=_*(J(.61,.96,o)-J(1.48,1.89,o)),A=yi(0,a),v=.52*h+1.9*J(.58,2.22,-o)+.89*A+.44*J(.01,1.1,a)+x*(.097*pe(4*o+e)-.027*pe(p)),y=r.perch*(1-.172*u-.18*b+.027*S),P=1-J(.034,.45,v),T=.34+.72*J(-.43,-.03,a),R=kx+v,I=le(-.193+.07*ke(3*o),r.tilt,J(-1.33,-.42,o));return{x:f,d:.23*Math.abs(f),height:R+y,ground:R,feet:m,dir:1,folded:_,pitch:I+.28*g-.148*u+.043*S-.19*b+.26*J(0,.47,a)-.38*J(.52,1.37,a),yaw:-.231+.51*J(-.12,1.2,a)-.17*C,bank:.37*x*pe(2.48*o+e*3.1),neck:_*(.081*pe(o*2.66+e*7)+.14*C-.18*Math.pow(yi(0,ke(o*3.48+e*6.3)),12)),angle:le(.21+.28*g+r.amplitude*E*pe(p),T+.23*g,P),wrist:le(.174+.27*g+(r.amplitude-.074)*E*pe(p-.74)-r.flex*E*yi(0,ke(p)),T-.11,P),fold:E*yi(0,ke(p-.12))}}function Gx(i,t,e){let n=xr[i],s=new re,r=new Un({color:i==="gull"?15111251:9200462,transparent:!0});t.add(s);let o=n.perch;for(let a of[-1,1]){let h=function(d,f){let p=new Xi(d.map(([g,_,m])=>new k(c+o*g,o*_,l+o*m)));e(new Ps(p,10,o*f,7),r,s).renderOrder=4.8},c=a*.126*o,l=a*.178*o;h([[0,.028,0],[-.09,.29,0],[-.008,.46,0],[0,.71,0]],.042);for(let d of[-1,1])h([[0,.022,0],[.087,.058,d*.05],[.188,.016,d*.097]],.022);h([[0,.022,0],[-.083,.044,0],[-.156,.013,0]],.021)}return s}function qu({scene:i,mesh:t,creatureMat:e,sheets:n,path:s,speed:r,shadow:o}){function a(h){let d=xr[h],f=new re,p=new re;i.add(f),f.add(p),f.visible=!1;let g=n["birds"+d.index],_=n["birds"+(d.index+1)],m=d.length/g.c.width,[u,b]=d.shoulder,M=new Yt(1,1,38,22),x=M.attributes.position,E=M.attributes.uv,S=[],C=Gx(h,i,t);C.visible=!1;for(let N=0;N<x.count;N++){let U=E.getX(N)*g.c.width-u,G=E.getY(N)*g.c.height+b-g.c.height,X=Math.sqrt(yi(0,1-((U-28)/211)**2-((G+18)/93)**2));x.setXYZ(N,U*m,G*m,X*m*42),S.push({x:U*m,y:G*m,weight:J(-.05,-.178,U/g.c.width)})}let A={value:0};function v(N,U){let G=e(N,U);return h==="macaw"&&(G.uniforms.palette=A,G.fragmentShader=`uniform float palette;
`+G.fragmentShader.replace("gl_FragColor=vec4(haze(c,",`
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
          gl_FragColor=vec4(haze(c,`)),G}let y=t(M,v(g.map),f);y.renderOrder=5,y.material.depthWrite=!1;let[P,T]=d.base,R=d.tip[0]-P,I=T-d.tip[1],O=Math.hypot(R,I),F=[-1,1].map(N=>{let U=new Yt(1,1,36,26),{uv:G,position:X}=U.attributes,K=[];for(let W=0;W<X.count;W++){let $=_.c.width*G.getX(W)-P,et=T-_.c.height*(1-G.getY(W)),at=($*R+et*I)/(O*O),ot=d.chord*($*I-et*R)/(O*O),ht=zx(.51,at),_t=yi(0,at-.51),lt=[(h==="macaw"?.448:.554)*at+.175*ot-.047,.037-.068*at-.34*ot-.042*pe(gr*at),.034+.065*pe(gr*at)];K.push({a:ht,w:_t,chord:ot,tucked:lt,camber:.046*pe(gr*at)-.21*ot*ot})}let st=v(_.map,N===1?[1,1,1]:[.817,.853,.914]),B=t(U,st,p);return B.frustumCulled=!1,st.depthWrite=!1,st.forceSinglePass=!0,B.renderOrder=N===1?5.1:4.9,W=>{let $=pe(W.angle),et=ke(W.angle),at=pe(W.wrist),ot=ke(W.wrist),ht=.31+.57*W.fold;for(let _t=0;_t<K.length;_t++){let{a:lt,w:vt,chord:V,camber:kt,tucked:Mt}=K[_t],Pt=lt*et+vt*ot*ke(ht),yt=lt*$+vt*at*ke(ht)+kt,Ot=V+.11*lt+vt*pe(ht),Tt=W.folded??0;X.setXYZ(_t,le(d.span*Ot,Mt[0]*d.length,Tt),le(d.span*yt,Mt[1]*d.length,Tt),N*le(d.span*(.034+Pt),Mt[2]*d.length,Tt))}X.needsUpdate=!0}}),z=o(i,0,0,d.length*1.39,d.span*1.64,.18);return z.visible=!1,{root:f,shade:z,feet:C,show(N,U,G){f.visible=!0,A.value=J(.31,.7,N.seed);let X=N.post!==void 0,K=X?Vx(N,U):Bx(N,U),st=X?N.post:(N.when+(G-U))*r,B=st+K.d,W=s(st)+K.x+(X?2.075:0);C.visible=X&&K.feet>.001,C.visible&&(C.position.set(W,K.ground+(1-K.feet)*d.perch,-B),C.scale.setScalar(K.feet));for(let at=0;at<S.length;at++){let{x:ot,y:ht,weight:_t}=S[at],lt=(K.neck??0)*_t,vt=d.length*.086;x.setXY(at,(ot+vt)*ke(lt)+ht*pe(lt)-vt,ht*ke(lt)-(ot+vt)*pe(lt))}x.needsUpdate=!0,f.position.set(W,K.height,-B),f.scale.x=-K.dir,f.rotation.set(0,K.dir*K.yaw,K.dir*K.pitch,"YXZ"),p.rotation.x=K.bank,F.forEach(at=>at(K));let $=B-.275*K.height,et=W-.68*K.height;z.visible=!(K.folded>.1)&&Math.abs(et-s($))<1.9,z.position.set(et,.005,-$),z.material.opacity=(.14+.034*ke(K.angle))*(1-J(1.2,1.9,Math.abs(et-s($))))}}}let c=Object.fromEntries(Object.keys(xr).map(h=>[h,a(h)])),l;return(h,d)=>{l&&(l.root.visible=l.shade.visible=l.feet.visible=!1);for(let{flight:f,flightTime:p=h}of d){if(!f)continue;let g=p-f.when;if(f.post!==void 0){if(g<-4.45||g>f.depart+3.74||f.post<h*r-.85)continue}else if(Math.abs(g)>3.55)continue;l=c[f.kind],l.show(f,p,h);break}}}var pe,ke,gr,yi,zx,xr,kx,Yu=ce(()=>{Fe();We();({sin:pe,cos:ke,PI:gr,max:yi,min:zx}=Math),xr={gull:{perch:.209,tilt:.104,index:0,length:.67,span:.787,chord:1.08,shoulder:[259,131],base:[56,381],tip:[577,14],hz:2.56,depth:7.58,height:2.81,speed:4.22,bank:.37,flex:.32,amplitude:.84},macaw:{perch:.182,tilt:.352,index:2,length:.934,span:.626,chord:1.08,shoulder:[221,136],base:[63,407],tip:[546,33],hz:3.75,depth:5.19,height:2.38,speed:4.47,bank:.27,flex:.56,amplitude:1.02},bluebird:{perch:.116,tilt:.247,index:4,length:.316,span:.209,chord:1.08,shoulder:[229,138],base:[62,354],tip:[503,19],hz:6.81,depth:3.97,height:1.94,speed:3.38,bank:.32,flex:.51,amplitude:1.11}};kx=1.1235});function vl(i,t="double"){let e=Hx[t],n=0;for(let[a,c,l,h,d]of e)n+=d*(J(a-c,a,i)-J(a+l,a+l+h,i));let s=oe($i*n),r=J(e.at(-1)[0]+.09,e.at(-1)[0]+1.57,i),o=J(-2.84,-1.71,i)-J(.87,1.92,i);return{reach:n,depart:r,lean:.032*J(0,.52,n),upper:Ku+2.18*n-.57*s,lower:ju+2.27*n+.45*s,pitch:$i/2-1.49*J(.08,.89,n),turn:.34+.11*s-.21*n,roll:-.43*n-1.16*s,tilt:-.123+.173*o+.104*r-.084*n+.036*oe(2.38*i),yaw:-.055+.092*oe(2.47*i-.32)+.12*r,nod:.068*Nn(i*2.91)-.056*n,lift:6*n+1.68*oe(i*3.51),tail:.163*oe(i*2.81+.33*oe(i*1.34))-.213*n}}function td(i,t=49.56,e=!1,n="double"){let{reach:s,depart:r}=vl(i,n);return{x:(e?-1:1)*(-.305+.057*oe(i*4.26+.31)+r*1.34),y:.659-.089*s+.042*oe(3.33*i+.84)+.014*oe(11*i)+.713*r,s:t-.065+.067*Nn(i*4.26)}}function Wx(i){let{upper:t,lower:e,lift:n,reach:s,lean:r}=i,o=Zu-(Uo-Ju)*oe(r),a=Ju-(Zu-910)*oe(r)-.77*n*J(0,.19,s),c=o+96*Nn(t),l=a-96*oe(t);return{shoulderX:o,shoulderY:a,elbowX:c,elbowY:l,x:c+111*Nn(e),y:l-111*oe(e)}}function Xx(i,t,e,n,s,r,o){let a=o.replace("void main(){","varying float shade;void main(){").replace("haze(c,","haze(c*shade,"),c=Kt.replace("void main(){","varying float shade;void main(){").replace("wp=v.xyz;",`wp=v.xyz;
       vec3 n=normalize(mat3(modelMatrix)*normal);
       shade=.935+.06*n.z+.028*n.y+.023*n.x;`),l=n(c,a,{map:{value:t.map},hue:{value:new k(1,.994,.988)}},{transparent:!0});l.forceSinglePass=!0;let h=24,d=32,f=new Yt(1,1,h,d),{position:p,uv:g,normal:_}=f.attributes,m=Array.from({length:h+1},(y,P)=>[Nn(2*$i*P/h),oe(2*$i*P/h)]);for(let y=0;y<=d;y++){let P=y/d;m.forEach(([T],R)=>{let I=971+92*P+4*oe($i*P)-21*T,O=355-113*P-14*T;g.setXY(y*(h+1)+R,(I-656)/490,1-(O-80)/519)})}let u=new ge(f,l);u.frustumCulled=!1,u.renderOrder=2.6,i.add(u),r.push(u);let b;function M(y){if(y===b)return;b=y;let P=Nn(y),T=oe(y);for(let R=0;R<=d;R++){let I=R/d,O=207*I-96,F=Re((O+48)/96),z=O>48?O:48*F*F,N=96+O-z+P*z,U=T*z,G=Math.atan2(F*T,1-F+F*P),X=(38-10*I+1.5*oe($i*I))*Math.sqrt(Re(I*5))*(1-.65*J(.86,1,I));m.forEach(([K,st],B)=>{let W=R*(h+1)+B,$=-oe(G)*K,et=Nn(G)*K;p.setXYZ(W,(N+X*$)*e,(U+X*et)*e,X*st*e),_.setXYZ(W,$,et,st)})}p.needsUpdate=_.needsUpdate=!0}let x=c.replace("void main(){",`varying vec3 local;varying float soleFacing;void main(){
     local=normal;
     soleFacing=dot(normalize(modelMatrix[2].xyz),normalize(cameraPosition-modelMatrix[3].xyz));`),E=a.replace("void main(){","varying vec3 local;varying float soleFacing;void main(){").replace("vec4 tex=texture2D(map,st);",`
     vec3 p=normalize(local);
     vec2 pads=vec2(1087.+29.*p.x+15.*p.y,204.+15.*p.x-30.*p.y);
     vec2 coat=vec2(934.-33.*p.x,544.+16.*p.y+21.*p.z);
     vec2 origin=vec2(656.,599.),size=vec2(490.,-519.);
     vec4 tex=mix(texture2D(map,(coat-origin)/size),texture2D(map,(pads-origin)/size),
                  smoothstep(.28,.57,p.z)*smoothstep(.0,.54,soleFacing));
     tex.rgb*=1.+.024*smoothstep(.1,.55,p.z);`),S=n(x,E,l.uniforms,{transparent:!0,side:Ie}),C=new ge(new Be(1,52,32),S),A=C.geometry.attributes.position;for(let y=0;y<A.count;y++){let P=A.getX(y),T=A.getY(y),R=.5+.5*Nn($i*4.3*P);A.setY(y,T-.067*J(.53,.83,T)*R**3)}C.scale.set(36*e,36*e,Qu*e),C.renderOrder=2.62,i.add(C),r.push(C);let v=s(i,0,0,e*109,e*80,.62);return y=>{let{shoulderX:P,shoulderY:T,x:R,y:I}=Wx(y);M(y.lower-y.upper),u.position.set((P-910)*e,(Uo-T)*e,$u*e),u.rotation.z=y.upper,C.position.set((R-910)*e,(Uo-I)*e,$u*e),C.rotation.set(y.pitch,y.turn,y.roll,"YZX"),v&&(v.position.x=C.position.x,v.position.z=C.position.z,v.material.opacity=.62*J(xl-74,xl,I))}}function $x(i,t){let e=vl(i,t?"invite":"reply"),n=i+(t?.27:-.31),s=J(-3.16,-2.29,n)-J(.49,1.48,n);return e.tilt=-.397+.339*s+.096*e.reach+.047*oe(n*3.58),e.nod+=.063*Nn(n*4.81),e.yaw+=.103*oe(n*3.08),e.tail=.2*oe(n*3.16)-.169*e.reach,e}function ed(i,{s0:t,x0:e,options:n}){let s=J(-.51,1.04,i),r=n.leftFirst?-1:1,o=1-2*J(-2.11,-1.23,i)+J(-1.14,-.18,i);return{x:e+r*(.102*o+.018*oe(5.65*i))-Math.sign(e)*.83*s,y:.569-.045*Nn(6.5*i+.9)+.012*oe(i*12.28)+.78*s,s:t-.08+.055*oe(4.82*i)-.24*s}}function nd(i,t,e,n,s){let r=.4865125240847784,o=[!0,!1].map(a=>{let c=a===s.leftFirst,l=t*(c?1:.957);return _l(i,l,e,n+(a?-1:1)*l*r,{when:s.when,flip:!a,silver:a===s.silverLeft,first:c})});return{s0:e,update(a,c){for(let l of o)l.update(a,c)},remove(){for(let a of o)a.remove()}}}function _l({scene:i,material:t,sheets:e,path:n,shadow:s,speed:r},o,a,c,l){let h=new re,d=e.extras1,f=o/519,p=l.silver?Zx:ve,g=l.when??(a-4.5)/r,_=l.flip?-1:1;h.position.set(n(a)+c,.002,-a),h.scale.x=_,i.add(h),s(h,-.255*o,.087*o,1.48*o,.66*o,.455,.246*_),s(h,.011*o,0,o*.948,o*.36,.73);let m=[];function u(S,C,A,v,y){let P=new Yt(1,1,56,62),{uv:T,position:R}=P.attributes;for(let z=0;z<T.count;z++){let N=656+490*T.getX(z),U=80+519*(1-T.getY(z)),G=(K,st,B,W)=>Math.sqrt(Re(1-((N-K)/B)**2-((U-st)/W)**2)),X=S==="head"?14*G(895,230,135,127):S==="torso"?25*G(898,440,148,139):0;R.setXYZ(z,(N-C)*f,(A-U)*f,X*f)}let I=p.replace("if(tex.a<.06)discard;",qx+"tex*=("+Yx[S]+"); if(tex.a<.045)discard;"),O=t(Kt,I,{map:{value:d.map},hue:{value:new k(1,1,1)}},{transparent:!0});O.forceSinglePass=!0;let F=new ge(P,O);return F.position.set((C-910)*f,(579-A)*f,v*f),F.renderOrder=y,h.add(F),m.push(F),F}let b=u("tail",756,484,-19,2.1),M=u("torso",910,579,0,2.3),x=Xx(h,d,f,t,s,m,p),E=u("head",908,302,48,3);return{s0:a,update(S,C){if(h.visible=a-C>-.87&&a-C<mn,!h.visible)return;let A=l.first===void 0?vl(S-g,l.play):$x(S-g,l.first);M.scale.y=1+A.lift/312,M.rotation.z=A.lean,E.position.x=(-2-277*oe(A.lean))*f,E.position.y=(277+A.lift)*f,E.rotation.set(A.nod,A.yaw,A.tilt,"ZXY"),x(A),b.rotation.z=A.tail},remove(){h.removeFromParent();let S=new Set;h.traverse(C=>{C.material&&S.add(C.material)}),S.forEach(C=>C.dispose()),m.forEach(C=>C.geometry.dispose())}}}var oe,Nn,$i,Ku,ju,Zu,$u,Qu,Uo,xl,Ju,Hx,qx,Yx,Zx,id=ce(()=>{ai();Fe();We();un();({sin:oe,cos:Nn,PI:$i}=Math),Ku=-1.64,ju=-1.17,Zu=975,$u=-17,Qu=26,Uo=579,xl=Uo-Qu,Ju=xl+96*oe(Ku)+111*oe(ju),Hx={double:[[-1.23,.46,.065,.5,.95],[.31,.51,.07,.59,1]],patient:[[-1.46,.43,.09,.48,.28],[-.12,.61,.125,.65,1]],quick:[[-.89,.39,.05,.47,1],[-.22,.54,.045,.58,.91]],invite:[[-2.06,.44,.06,.54,.94],[.02,.52,.16,.5,.77]],reply:[[-1.16,.45,.075,.46,.99],[.06,.47,.13,.63,.8]]};qx=`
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
`,Yx={torso:"chest*smoothstep(291.,326.,p.y)*(1.-tip*(1.-smoothstep(439.,498.,p.y)))",head:"skull",tail:"tip"},Zx=ve.replace("vec3 c=tex.rgb/max(.06,tex.a)*hue;",`
 vec3 c=tex.rgb/max(.06,tex.a)*hue;
 float warm=smoothstep(.016,.12,c.r-c.b)*smoothstep(-.018,.048,c.g-c.b);
 float grey=dot(c,vec3(.3,.55,.15));
 vec3 silver=mix(vec3(.13,.14,.19),vec3(1.,.982,1.),smoothstep(.36,.96,grey));
 c=mix(c,silver,warm);`)});function Kx(i,t,e){let n=i.feet[2],s=i.feet[3],r=i.sit,o=(n.jointX+s.jointX)*.5+.061*t,a=(n.jointY+s.jointY)*.5+.019*t,c=(n.jointZ+s.jointZ)*.5,l=[],h=t*Jx/bi;for(let d=0;d<=bi;d++){let f=d/bi,p=J(0,.65,f),g=J(.49,1,f),_=le(.92-.9*p-1.66*g,1.89-.34*p-1.67*g,r)+(.124-.071*r)*Fn(2.76*e-1.29*f)+.111*g*Fn(3.59*e-2*f),m=-.06+.138*Fn(2.17*e-.95*f);l.push({x:o,y:a,z:c,angle:_,depth:m}),o+=h*Fn(_)*Fs(m),a+=h*Fs(_)*Fs(m),c+=h*Fn(m)}return l}function od({body:i,form:t,projection:e,H:n,material:s,mesh:r,sheet:o}){let a=new Yt(1,1,Mi,bi),{uv:c,position:l,normal:h}=a.attributes,d=s(Kt.replace("void main(){","varying float light,edge;void main(){").replace("wp=v.xyz;",`wp=v.xyz;
        vec3 n=normalize(mat3(modelMatrix)*normal);
        light=.991+.081*n.z+.116*n.y+.051*n.x;
        float view=max(0.,dot(n,normalize(cameraPosition-wp)));
        edge=pow(1.-view,1.34)*(.58+.24*n.x+.18*n.y);`),ve.replace("void main(){","varying float light,edge;void main(){").replace("haze(c,","haze(c*light+edge*vec3(.61,.45,.36),").replace("tex.a);","tex.a*(1.-smoothstep(.46,.96,edge)*.68));"),{map:{value:o.map},hue:{value:new k(1,1,1)}},{transparent:!0,side:Ie}),f=r(a,d,i);f.renderOrder=2.2,f.frustumCulled=!1;let p=r(a,e.clone(),i);p.material.uniforms=e.uniforms,p.renderOrder=2,p.frustumCulled=!1,t.material.fragmentShader=rd+t.material.fragmentShader.replace("texture2D(map,st);","texture2D(map,st)*bodyMask(st);"),e.fragmentShader=rd+e.fragmentShader.replace("if(a<.025)discard;","a*=bodyMask(coord);if(a<.025)discard;");let g=[],_=Array.from({length:Mi+1},(m,u)=>[Fs(u*2*No/Mi),Fn(u*2*No/Mi)]);for(let m=0;m<=bi;m++){let u=m/bi,b=Math.max(0,(u-.836)/.164),M=(.072+.026*Fn(No*u)-.006*u)*sd(Math.max(0,1-b*b));g.push(n*M);let x=J(.66,1,u),E=489+26*Fn(No*u)-31*x;for(let S=0;S<=Mi;S++){let C=_[S][0],A=E+C*(47-26*x),v=853-207*u+22*x-20*x*C;c.setXY(m*(Mi+1)+S,(A-113)/493,(1254-v)/632)}}return(m,u)=>{let b=Kx(m,n,u);for(let M=0;M<=bi;M++){let{x,y:E,z:S,angle:C,depth:A}=b[M],v=g[M],y=Fn(C),P=Fs(C),T=Fn(A),R=Fs(A),I=Math.max(0,(M/bi-.836)/.164),O=sd(Math.max(0,1-I*I));for(let F=0;F<=Mi;F++){let[z,N]=_[F],U=M*(Mi+1)+F,G=P*z-y*T*N,X=-y*z-P*T*N,K=R*N;l.setXYZ(U,x+v*G,E+v*X,S+v*K),h.setXYZ(U,O*G+I*y*R,O*X+I*P*R,O*K+I*T)}}l.needsUpdate=h.needsUpdate=!0}}var Fn,Fs,No,sd,bi,Mi,Jx,rd,ad=ce(()=>{Fe();We();un();({sin:Fn,cos:Fs,PI:No,sqrt:sd}=Math),bi=38,Mi=28,Jx=.582,rd=`
float bodyMask(vec2 uv){
  vec2 p=vec2(113.+493.*uv.x,1254.-632.*uv.y);
  float edge=394.+49.*smoothstep(681.,700.,p.y)
             -10.*smoothstep(751.,806.,p.y)
             +87.*smoothstep(795.,916.,p.y);
  return 1.-smoothstep(edge-3.,edge+3.,p.x)*(1.-smoothstep(893.,923.,p.y));
}
`});function Qx({reach:i,lift:t,lean:e,shake:n}){let s=new k(39+61*e,333-29*e,-63),r=new k(153+364*i,55+t,-83+129*i+12*n),o=.75-.44*i+.0032*t+.08*n,a=r.clone().add(new k(-Bo*Ml(o),Bo*yl(o),0)),c=a.clone().sub(s),l=c.length();c.divideScalar(l);let h=new k(c.y,-c.x,0).normalize(),d=(wi*wi-zo*zo+l*l)/(2*l),f=jx(Math.max(0,wi*wi-d*d)),p=s.clone().addScaledVector(c,d).addScaledVector(h,f);return{shoulder:s,elbow:p,wrist:a,paw:r}}function tv(i){let t=Oo.findIndex(s=>s[0]>=i);if(t===0)return Oo[0];let e=Oo[t-1],n=Oo[t];return e.map((s,r)=>le(s,n[r],(i-e[0])/(n[0]-e[0])))}function hd({add:i,material:t,unit:e,map:n,hue:s,contact:r,reflection:o}){let a=new Yt(1,1,Si,Fo),{uv:c,position:l,normal:h}=a.attributes,d=Array.from({length:Si+1},(x,E)=>[Ml(2*cd*E/Si),-yl(2*cd*E/Si)]),f=[];for(let x=0;x<=Fo;x++){let E=x*ld/Fo,[,S,C,A,v]=tv(E);f.push({s:E,radius:v});for(let y=0;y<=Si;y++){let P=d[y][0];c.setXY(x*(Si+1)+y,(S+.19*A*P)/1254,(1254-C+A*P)/731)}}let p=Kt.replace("void main(){","varying float light;void main(){").replace("wp=v.xyz;",`wp=v.xyz;
      vec3 n=normalize(mat3(modelMatrix)*normal);
      light=.928+.064*n.y+.033*n.z+.022*n.x;`),g=ve.replace("void main(){","varying float light;void main(){").replace("haze(c,","haze(c*light,"),_=t(p,g,{map:{value:n},hue:{value:s}},{transparent:!0,side:Ie});i(a,_,2.34),i(a,o,.24);let m=new k,u=new k,b=new k,M=new k;return x=>{let{shoulder:E,elbow:S,wrist:C,paw:A}=Qx(x),v=S.clone().sub(E).divideScalar(wi),y=C.clone().sub(S).divideScalar(zo),P=A.clone().sub(C).divideScalar(Bo),T=x.lift*.0027,R=new k(Ml(T),-yl(T),0);function I(O,F,z,N,U){let G=Re((O-F+z)/(2*z)),X=O>F+z?O-F:z*G*G;m.addScaledVector(N,-X).addScaledVector(U,X),M.addScaledVector(N,-G).addScaledVector(U,G)}for(let O=0;O<=Fo;O++){let{s:F,radius:z}=f[O];m.copy(E).addScaledVector(v,F),M.copy(v),I(F,wi,88,v,y),I(F,ko,54,y,P),I(F,Ji-21,21,P,R);let N=J(ko,Ji-21,F)*21;m.addScaledVector(P,N).addScaledVector(R,-N),M.normalize(),b.set(-M.y,M.x,0).normalize(),u.crossVectors(M,b);for(let U=0;U<=Si;U++){let[G,X]=d[U],K=O*(Si+1)+U,st=b.x*G+u.x*X,B=b.y*G+u.y*X,W=u.z*X;l.setXYZ(K,e*(m.x+z*st),.002+e*(m.y+z*B),e*(m.z+z*W)),h.setXYZ(K,st,B,W)}}l.needsUpdate=h.needsUpdate=!0,r.position.x=A.x*e,r.position.z=A.z*e,r.material.opacity=.13+.59*(1-J(0,118,x.lift))}}var yl,Ml,jx,cd,wi,zo,Bo,ko,Ji,ld,Fo,Si,Oo,ud=ce(()=>{Fe();We();un();({sin:yl,cos:Ml,sqrt:jx,PI:cd}=Math),wi=187,zo=236,Bo=102,ko=wi+zo,Ji=ko+Bo,ld=Ji+75,Fo=64,Si=32;Oo=[[0,735,1042,49,30],[64,789,1050,54,83],[wi,888,1072,49,73],[320,990,1102,60,67],[ko,1064,1128,47,56],[Ji-31,1122,1146,47,56],[Ji,1153,1152,46,55],[Ji+33,1190,1156,40,49],[Ji+63,1216,1168,22,29],[ld,1222,1170,2,0]]});function ev(i,t){let e=i==="pat",n=pd[i].at(-1),s=(g,_,m,u)=>J(g,_,t)-J(m,u,t),o=(e?s(-2.42,-1.89,-1.26,-.806)-.42*s(-1.81,-1.6,-1.6,-1.34):s(-1.84,-1.24,-1.14,-.694))+s(n-.53,n-.03,n+.045,n+.58),c=(e?105*s(-2.52,-2.17,-2.1,-1.86)+87*s(-1.815,-1.62,-1.58,-1.31)+82*s(-1.255,-1.079,-1.023,-.785):78*s(-2.04,-1.62,-1.56,-1.21)+94*s(-1.16,-.965,-.927,-.659))+96*s(n-.559,n-.326,n-.28,n),l=s(n+.047,n+.278,n+.43,n+.77),h=me(31*(t-n-.27))*s(n+.26,n+.41,n+.59,n+.74),d=c+l*(e?106:88)+13*h,f=s(n-.84,n-.64,n-.55,n-.275),p=J(.01,.95,o)-.17*f;return{reach:o,lift:d,lean:p,shake:h}}function nv(i,t){let e=Sl(i),n=pd[i],s=n.filter(u=>u<=t),r=[1,2,3].map(u=>s.length>=u?t-s.at(-u):10),o=0,a=0,c=(u,b,M,x)=>J(u,b,t)-J(M,x,t);for(let u of n)o=Go(o,e?c(u-.092,u,u+.033,u+.123):c(u-.118,u,u+.043,u+.181));i==="lap"&&(a=c(-2.74,-2.12,-1.2,-.87)+c(-.86,-.43,.47,1.1)),i==="sip"&&(a=c(-2.77,-2.09,-1.98,-1.51)*.68+c(-1.5,-1.12,-.43,.31));let l=c(-2.66,-1.52,.25,1.15),h=1-J(-3.65,-2.29,t)+J(.45,1.18,t),d=i==="petal"?J(-1.21,.07,t):0,f=c(-2.52,-2.46,-2.43,-2.35)+c(.58,.64,.68,.77);if(e)return{ages:r,touch:o,lower:a,blink:f,turn:d,head:(.384+.053*me(3*t))*(1-a)+.032*(1-o),tail:.14*me(3.14*t+.25*me(4.47*t))+.108*o-.07*l};let p=ev(i,t),{lean:g,lift:_,shake:m}=p;return{ages:r,touch:o,lower:a,blink:f,turn:d,stroke:p,head:.033+.12*h+.029*me(3.81*t)-.068*g+.00105*_-.027*l,tail:.19*me(3.14*t+.25*me(4.47*t))+.175*g-.06*l+.043*m}}function wl({scene:i,path:t,sheets:e,shadow:n,material:s},r,o){let{station:a,x:c,action:l,radius:h,shape:d,seed:f,petals:p}=r,g=Sl(l),_=c<0?1:-1,m=new re;m.position.set(t(a)+c,0,-a),m.scale.x=_,i.add(m);let u=o/1254,b=l?(g?349:517)*u:0,M=l?b+h*.326:0,x=l?(g?130:46)*u:0,E=f*2*Vo,S={axis:{value:t(a)},slope:{value:t(a+.5)-t(a-.5)},phase:{value:E},ages:{value:new k(10,10,10)},force:{value:l?g?.72:1.14:0},hit:{value:new It(m.position.x+b*_,x-a)},centre:{value:new It(m.position.x+_*M,x+.038-a)},kind:{value:["crescent","ribbon","round","split"].indexOf(d)},extent:{value:new It(h,h*{crescent:.75,ribbon:.53,round:1.04,split:.78}[d])}},C=new Set;function A(R,I,O){C.add(R);let F=new ge(R,I);return F.renderOrder=O,F.frustumCulled=!1,m.add(F),F}let v=A(new Yt(h*3.6,h*3.6),s(Kt,iv,{...S,plate:{value:e.horizon0.map}},{transparent:!0,depthWrite:!1}),.1);v.rotation.x=-Vo/2,v.position.set(M,.0013,x+.038);let y=sv(A,s,p,E,M,x,h,l),P=l&&ov({add:A,root:m,sheets:e,shadow:n,material:s,params:S,unit:u,puddle:r}),T=l&&!g&&rv(A,s,b,x,E);return{s0:a,update(R,I){let O=a-I;if(m.visible=O>-.91&&O<mn,!m.visible)return;let F=l?nv(l,R):null;F&&(S.ages.value.fromArray(F.ages),P(R,F),T&&T(F.ages[0])),y(R)},remove(){m.removeFromParent(),new Set(m.children.map(I=>I.material)).forEach(I=>I.dispose()),C.forEach(I=>I.dispose())}}}function sv(i,t,e,n,s,r,o,a){if(!e)return()=>{};let c=t(Kt,Ce+`
    void main(){
      float vein=1.-h(.0,.052,abs(st.x-.5));
      vec3 c=mix(vec3(.91,.26,.508),vec3(1.,.831,.9),st.y);
      c+=vein*.13+.048*sin((st.x-.5)*25.);
      gl_FragColor=vec4(haze(c,length(wp-cameraPosition)),.99);
    }`,{},{transparent:!0}),l=[];for(let h=0;h<e;h++){let d=new Yt(1,1,14,12),{position:f,uv:p}=d.attributes;for(let _=0;_<f.count;_++){let m=2*p.getX(_)-1,u=p.getY(_),b=.049*Go(0,me(Vo*u))**.46*(.64+.61*u);f.setXYZ(_,m*b,.003+.012*m*m*me(Vo*u)+.013*u*u,.113*(u-.5)-.014*u*u*ni(m*4.3))}let g=i(d,c,.5);g.scale.setScalar(h===0&&a==="petal"?1.18:1-.13*h),l.push(g)}return h=>l.forEach((d,f)=>{let p=n+2.19*f,g=a==="petal",_=g?1-(1-J(-1.21,-.41,h))**2:0,m=g?_*.127+.416*(1-(1-J(.13,1.14,h))**2):0,u=g?-.265+m:.244*ni(p),b=g?.15*m:.26*me(p);d.position.set(s+o*u+.016*me(1.94*h+p),.004+.0018*me(4*h+p),r+.038+b*o+.011*ni(1.46*h+p)),d.rotation.y=p+.23*me(1.28*h+p)+_*1.6+m*5.7})}function rv(i,t,e,n,s){let r=new Be(1,10,7),o=t(Kt.replace("void main(){","varying vec3 normalDir;void main(){normalDir=normal;"),Ce+`varying vec3 normalDir;
    void main(){
      float light=pow(max(0.,dot(normalize(normalDir),vec3(.42,.72,.55))),7.);
      vec3 c=vec3(.576,.844,1.)+.47*light+.24*(1.-abs(normalDir.z));
      gl_FragColor=vec4(haze(c,length(wp-cameraPosition)),.93);
    }`,{},{transparent:!0,side:Ie}),a=Array.from({length:9},(c,l)=>{let h=l*2.4+s;return{ball:i(r,o,4),vx:.42+.51*ni(h),vz:.62*me(h),vy:1.09+.69*me(h*5)**2,size:.009+.007*ni(h*3)**2}});return c=>{for(let{ball:l,vx:h,vy:d,vz:f,size:p}of a){let g=.012+c*(d-4.905*c);l.visible=c>=0&&g>.004,l.visible&&(l.position.set(e+c*h,g,n+.035+c*f),l.scale.set(p,1.43*p,p),l.rotation.z=-Math.atan2(h,d-9.81*c))}}}function ov({add:i,root:t,sheets:e,shadow:n,material:s,params:r,unit:o,puddle:a}){let c=Sl(a.action),l=e[c?"puddles0":"puddles1"],{c:h,map:d}=l,f=c?666:635,p=c?520:1231,g=c?[[1015,441,32],[1099,451,22]]:[[828,937,35],[934,906,24]],_=c?[[1,1,1],[1.055,1.013,.973],[.952,.998,1.085]]:[[1,1,1],[1,1.045,1.088],[1,.968,.947]],m=new k(..._[Math.floor(3*a.tint)]),u=new Yt(1,1,132,84),{position:b,uv:M}=u.attributes,x=c?ve:ve.replace("if(tex.a<.06)",fd+"tex*=keep; if(tex.a<.06)"),E=c?bl:bl.replace("float a=.61",fd+"float a=keep*.61"),S=s(Kt,x,{map:{value:d},hue:{value:m}},{transparent:!0});S.forceSinglePass=!0;let C=s(dd,E,{...r,map:{value:d}},{transparent:!0,depthWrite:!1});C.forceSinglePass=!0,i(u,S,2.5),i(u,C,.26);let A=o*1254;n(t,-.19*A,-.014,1.07*A,.393*A,.58),n(t,-.156*A,.026,.746*A,.246*A,.88),n(t,c?-.201*A:-.352*A,.044,.253*A,.136*A,.71),n(t,c?.041*A:-.039*A,.048,.211*A,.113*A,.74);let v=n(t,(c?349:517)*o,(c?130:46)*o,.233*A,.14*A,.66),y=c?null:hd({add:i,material:s,unit:o,map:d,hue:m,contact:v,reflection:s(dd,bl,{...r,map:{value:d}},{transparent:!0,depthWrite:!1,side:Ie})}),[P,T]=c?[819,320]:[622,873],[R,I]=c?[326,251]:[196,862],[O,F]=c?[81,192]:[74,719],z=[];for(let N=0;N<M.count;N++){let U=M.getX(N)*h.width,G=(1-M.getY(N))*h.height+(c?0:523),X=(D,w,Y,nt)=>Math.sqrt(Go(0,1-((U-D)/Y)**2-((G-w)/nt)**2)),K=c?(1-J(234,372,U))*(1-J(308,351,G)):(1-J(125,248,U))*(1-J(857,960,G))+(1-J(648,691,G))*J(125,248,U)*(1-J(356,451,U)),st=K*(c?1-J(125,223,U):1-J(684,842,G)),B=c?803+.0025*(G-319)**2:572+.00135*(G-848)**2,W=c?1-J(416,465,G)*(1-J(863,912,U)):1-J(993,1036,G),$=J(B-101,B+34,U)*W,et=c?J(403,507,G):J(989,1138,G),at=c?(1-J(506,601,U))*J(459,502,U)+J(748,790,U):(1-J(379,487,U))*J(238,305,U),ot=c?118*X(568,251,361,281):132*X(388,922,351,287),ht=c?X(1012,354,215,201):X(813,850,254,212),_t=-57+ot,lt=43-(c?93:81)*at,vt=_t+(lt-_t)*et;vt+=$*(85+119*ht-vt),vt-=K*103;let V=c?p-6*(1-J(422,579,U))-24*at*J(245,457,G):p-6*J(388,458,U)-35*at*J(823,1085,G),kt=V+(p-V)*$,Mt=c?0:J(0,243,kt-G),Pt=Mt*J(207,714,U),yt=c?Go(0,Math.min(1,(G-517)/23))*J(984,1001,U)*(1-J(1036,1047,U)):0,Ot=0,Tt=0;for(let[D,w,Y]of g){let nt=1-J(.98,1.72,Math.hypot((U-D)/Y,(G-w)/(.85*Y)));nt>Ot&&(Ot=nt,Tt=w)}z.push({x:U,y:G,z:vt,ground:kt,tail:K,tip:st,move:Mt,front:Pt,head:$,tongue:yt,lid:Ot,eyeY:Tt})}return(N,U)=>{let{tail:G,head:X,touch:K,lower:st,blink:B,stroke:W}=U,$=W?.lean??0,et=c?0:1-$,at=c?0:1-J(0,.87,W.reach+.004*W.lift);y&&y(W);let ot=.18*me(3.66*N-.83),ht=.087*me(2.7*N+.51)*(c?1-st:1)+.068*U.turn,_t=c?37*(1-st):15*X+.153*W.lift,lt=4.9*me(N*3.86+a.seed*6),vt=ni(X),V=me(X),kt=ni(G),Mt=me(G),Pt=ni(ot),yt=me(ot),Ot=ni(ht),Tt=me(ht);for(let D=0;D<z.length;D++){let w=z[D],{x:Y,y:nt,z:it}=w;if(nt+=w.lid*B*(w.eyeY-nt)*.84,w.head){nt-=w.tongue*19*(1-K);let j=Y-P,ut=nt-T,mt=vt*j+V*ut;Y+=w.head*(mt*Ot+(it-85)*Tt-j),nt+=w.head*(vt*ut-V*j-ut-_t-(c?20:0)),it+=w.head*((it-85)*(Ot-1)-mt*Tt)}if(w.tail){let j=Y-O,ut=nt-F;Y+=w.tip*((Pt-1)*j+yt*ut),nt+=w.tip*((Pt-1)*ut-yt*j);let mt=Y-R,gt=nt-I;Y+=w.tail*((kt-1)*mt+Mt*gt),nt+=w.tail*((kt-1)*gt-Mt*mt),it+=w.tail*48*me(2.73*N-Y*.004)}if(W){let j=w.move-w.front;Y-=et*(w.front*61+j*29),nt+=j*(53*at+6*me(5*N))-w.front*(29*et+W.lift*.077),it+=w.move*(25*$+.117*W.lift)}nt+=lt*(1-w.head)*(1-w.tail)*J(0,230,w.ground-w.y),b.setXYZ(D,(Y-f)*o,.002+(w.ground-nt)*o,it*o)}b.needsUpdate=!0,c&&(v.material.opacity=.19+.46*st)}}var Vo,me,ni,Go,pd,Sl,md,iv,dd,bl,fd,gd=ce(()=>{Fe();un();We();ud();ai();({PI:Vo,sin:me,cos:ni,max:Go}=Math),pd={lap:[-2.07,-1.82,-1.57,-1.32,-.38,-.13,.12,.37],sip:[-1.09,-.81,-.53],pat:[-1.86,-1.31,-.08],petal:[-1.21,.13]},Sl=i=>i==="lap"||i==="sip";md=`
uniform vec2 centre,extent,hit;
uniform float phase,kind;
uniform vec3 ages;
uniform float force;
vec2 rotateBy(vec2 p,float a){
  float c=cos(a),s=sin(a);
  return vec2(p.x*c-p.y*s,p.x*s+p.y*c);
}
float rimDistance(vec2 p){
  vec2 q=rotateBy(p,.57*sin(phase))/extent;
  // Combine smooth pockets with a broken wet edge. The silhouettes are
  // fixed to the paving even as the observer and the reflected sky move.
  vec2 a=q;
  a.x+=.082*sin(4.9*q.y+phase)+.041*cos(6.2*q.x+phase);
  a.y+=.117*cos(3.9*q.x-phase)+.064*sin(5.7*q.y+phase);
  if(kind<.5)a.y+=.49*a.x*a.x-.19;
  if(kind>2.5)a.y*=1.04+.297*cos(a.x*5.7);
  float d=length(a)-.92;
  q=rotateBy(q,phase);
  vec2 tiny=q-vec2(1.19,.13);
  d=min(d,length(tiny*vec2(.85,1.13))-.119);
  d=min(d,length(q-vec2(1.04,.58))-.067);
  d=min(d,length(q+vec2(1.10,.47))-.093);
  d=min(d,length(q+vec2(.79,.81))-.054);
  d+=.128*(clouds(p*.45+phase)-.5)+.051*(clouds(p*1.43)-.5);
  // The kitten's side of the pool has a shallow inlet under its muzzle or paw.
  if(force>0.)d=min(d,(length(centre+p-hit)-.139)/extent.x);
  return d;
}
`,iv=Ce+md+`
uniform sampler2D plate,dapple;
uniform float rain,axis,slope;
float ring(float r,float age){
  float front=.018+.455*age;
  float d=r-front;
  float w=max(.007,fwidth(r)*.69);
  float ridge=exp(-d*d/(w*w))-.49*exp(-pow(abs(d+.018)/(w*1.3),2.));
  return ridge*(1.-h(.07,.94,age))*h(.0,.051,age);
}
void main(){
  vec2 p=wp.xz-centre;
  float d=rimDistance(p);
  float blur=clamp(fwidth(d)*.66,.004,.13);
  if(d>.125+blur)discard;
  vec2 delta=wp.xz-hit;
  float r=length(delta);
  float impact=force*(ring(r,ages.x)+.86*ring(r,ages.y)+.72*ring(r,ages.z));
  // The reflected ray samples the same painted sky as the forward view.
  vec3 ray=mat3(viewMatrix)*reflect(normalize(wp-cameraPosition),vec3(0.,1.,0.));
  vec2 view=ray.xy/max(.38,-ray.z);
  float wind=clouds(wp.xz*vec2(.83,2.82)+time*vec2(.045,.14))-.5;
  float wave=.026*wind+.011*sin(53.*p.y+17.*p.x+2.4*time)+.028*impact;
  vec2 skyUV=vec2(.407+view.x*.57,.3166+view.y*.97);
  skyUV.y=min(.973,skyUV.y+wave);
  vec3 sky=texture2D(plate,skyUV).rgb;
  float deep=1.-h(-.34,.052,d);
  vec3 water=mix(vec3(.787,.747,.938),vec3(.51,.837,1.),.54+.32*sin(phase+5.*p.y)+wind*.32);
  water=mix(water,sky,.48);
  float pathX=wp.x-axis+p.y*slope;
  float shade=texture2D(dapple,vec2(pathX/4.5+.5,-wp.z/32.)+
    vec2(.002*sin(.8*time-.5*wp.z),.0001*cos(1.09*time+2.*pathX))).r;
  float sun=h(.23,.91,shade);
  float blush=.088+.21*(1.-deep)+.19*h(-.37,.55,p.y/extent.y);
  water=mix(water,vec3(.984,.812,.942),blush);
  water*=mix(vec3(.801,.798,.939),vec3(1.),sun);
  float sparkle=h(.739,.93,clouds(wp.xz*vec2(1.21,4.17)+vec2(.04,-.05)*time)+.25*wind);
  float drop=fract(.86*time+phase);
  vec2 splash=vec2(.21*cos(phase),.14*sin(phase));
  float idle=ring(length(p-splash),drop);
  water+=(.11+rain*.36)*idle+.442*impact+sparkle*vec3(.54,.43,.28)*(.47+.53*sun);
  // A narrow sunlit lip, a dark underside and a translucent margin let
  // the pink paving and its shadows show through the shallow water.
  float g=1.-h(.003,.024+blur,abs(d+.028));
  float lip=1.-h(.004,.032+blur,abs(d-.006));
  float wetEdge=1.-h(.0,.126+blur,d);
  float alpha=1.-h(-.057-blur,.019+blur,d);
  vec3 c=mix(vec3(.618,.432,.612),water,alpha);
  c+=g*vec3(.43,.45,.41)*(.69+.37*sin(phase+19.*p.x+11.*p.y));
  c-=lip*vec3(.098,.082,.116);
  gl_FragColor=vec4(haze(c,length(wp-cameraPosition)),mix(.31*wetEdge,.486+.268*deep+.14*g,alpha));
}`,dd=Kt.replace("void main()","varying float height; void main()").replace("wp=v.xyz;",`
    height=v.y;
    v.y=-v.y;
    float fraction=(cameraPosition.y-.0018)/(cameraPosition.y-v.y);
    v.xyz=mix(cameraPosition,v.xyz,fraction);
    wp=v.xyz;`),bl=Ce+md+`
uniform sampler2D map;
varying float height;
void main(){
  float d=rimDistance(wp.xz-centre);
  if(d>-.012)discard;
  float ripple=.0039*cos(108.*wp.z+2.5*time)+.012*(clouds(wp.xz*1.6+time*.092)-.5);
  vec4 fur=texture2D(map,st+vec2(ripple,ripple*2.2));
  float a=.61*(1.-h(.0,.41,height))*(1.-h(-.23,-.02,d));
  gl_FragColor=vec4(haze(fur.rgb/max(.045,fur.a),length(wp-cameraPosition)),fur.a*a);
}`;fd=`
  vec2 atlasPoint=vec2(st.x*1254.,1254.-st.y*731.);
  float edge=823.-.61*(atlasPoint.y-1055.);
  float underChin=smoothstep(995.,1019.,atlasPoint.y);
  float keep=1.-underChin*smoothstep(edge-23.,edge+3.,atlasPoint.x);
`});function yd({scene:i,mesh:t,material:e,sheets:n,path:s,shadow:r,speed:o},a,c,l,h){let d=new re,f=new re,p=new re,g=h.flip?-1:1,_=h.when??(c-4.5)/o;d.scale.set(a*g,a,a),d.add(f),f.add(p),i.add(d);function m(U,G,X="",K=!1){let st=K?Kt.replace("void main()","varying vec3 local;void main()").replace("vec4 v=","local=normal;vec4 v="):Kt,B=ve.replace("if(tex.a<.06)discard;",X+`
 if(tex.a<.075)discard;`);K&&(B=`varying vec3 local;
`+B.replace("gl_FragColor=vec4(haze(c,",`
      c*=.962+.056*local.y+.037*local.x+.035*local.z;
      gl_FragColor=vec4(haze(c,`));let W=e(st,B,{map:{value:n["bunny"+U].map},hue:{value:new k(...G)}},{transparent:!0});return W.forceSinglePass=!0,W}let u=[.87,.829,.875],b=[1.014,1.016,1.023],M=[1,1,1];function x(U,G,X,K,st){let B=n["bunny"+G].c;U.attributes.uv.setXY(X,(K-_d[G][0])/B.width,1-(st-_d[G][1])/B.height)}function E(U,G,X,K,st,B,W){let $=new Be(1,28,18),et=$.attributes.position;for(let ot=0;ot<et.count;ot++)x($,U,ot,G+K*et.getX(ot),X-st*et.getY(ot));let at=t($,m(U,B,"",!0),f);return at.renderOrder=W,at}function S(U,G,X,K,st,B,W,$=0){U.position.set(G,X,K),U.scale.set(st,B,W),U.rotation.z=$}function C(U,G,X,K,st,B,W){let $=Ho(K-G,st-X);S(U,(G+K)/2,(X+st)/2,B,W,$*.5+W*.69,W*.96,Math.atan2(G-K,st-X))}let A=E(0,239,394,70,71,b,3.4),v=E(1,931,358,139,73,M,3.2),y=E(0,371,430,87,89,M,3.3),P=E(0,476,507,39,41,b,3.1);function T(U){let G=U?240:87,X=U?456:363,K=U?44:139,st=U?252:364,B=new Yt(1,1,46,49),{uv:W,position:$}=B.attributes,et=[];for(let _t=0;_t<$.count;_t++){let lt=le(G,X,W.getX(_t)),vt=le(st,K,W.getY(_t));x(B,0,_t,lt,vt);let V=(lt-243)/534,kt=(260-vt)/534,Mt=Math.sqrt(vd(0,1-(V/.196)**2-(kt/.177)**2))*.094;if(U)$.setXYZ(_t,(lt-292)/534,(206-vt)/534,.039*xd(kt*12));else{let Pt=J(33,13,Ho(lt-239,vt-244)),yt=J(49,3,Ho(lt-161,vt-260));et.push({srcX:V,srcY:kt,depth:Mt,lid:Pt,whisker:yt,y:vt}),$.setXYZ(_t,V,kt,Mt)}}let ot=`
     vec2 p=vec2(84.+st.x*458.,43.+(1.-st.y)*534.);
     float root=197.+.39*(p.x-277.);
     float ear=(1.-smoothstep(root-6.,root+9.,p.y))*smoothstep(249.,269.,p.x);
   `+(U?"tex*=ear;":`
      tex*=1.-ear;
      float border=length((p-vec2(242.,258.))/vec2(103.,92.));
      tex*=1.-smoothstep(.86,1.09,border)*smoothstep(282.,324.,p.y);
      tex*=1.-smoothstep(336.,355.,p.x);
   `),ht=t(B,m(0,M,ot),p);return ht.renderOrder=U?3.9:4,ht.frustumCulled=!1,U&&ht.position.set(49/534,54/534,.007),{shape:ht,points:et,position:$}}let R=T(!1),I=T(!0).shape,O=[];for(let U of[-1,1]){let G=U>0,X=G?M:u;O.push({side:U,shoulder:E(0,242,403,47,64,X,G?3.51:2.6),wrist:E(0,248,496,25,32,X,G?3.53:2.6),front:E(0,248,538,33,21,X,G?3.55:2.6),thigh:E(0,387,475,69,61,X,G?3.68:2.6),hock:E(1,1141,418,36,29,X,G?3.61:2.6),rear:E(0,348,537,62,20,X,G?3.7:2.6),frontPad:r(d,0,0,.231,.207,.71),rearPad:r(d,0,0,.337,.206,.7)})}let F=r(d,0,0,.904,.414,.68),z=r(d,0,0,1.442,.543,.426,.212*g);function N(U,G,X=U){if(d.visible=c-G>-.52&&c-G<mn,!d.visible)return;let K=U-_,st=Xl(K,a,h.shorter);d.position.set(s(c)+l-g*st.distance,4e-4,-c);let B=st.up/a,W=.008*Ti(3.72*X+c),$=st.reach,et=.125+.047*$,at=.188+B+.048*$-.036*st.crouch-.12*st.pitch,ot=-.136-.088*$,ht=.305+B-.047*$-.083*st.crouch+.149*st.pitch+W,_t=Math.atan2(at-ht,et-ot);S(v,(et+ot)/2,(at+ht)/2,-.012,Ho(et-ot,at-ht)*.5+.095,.179-.03*$,.142,_t),S(A,ot,ht,.001,.158,.189-.022*$,.145,_t*.55),S(y,et,at,.003,.168,.177-.018*$,.135),S(P,et+.169,at-.048+.115*$+.009*Ti(X*4.34),-.039,.074,.087,.068,-.3);let lt=.223-.097*$-.047*st.crouch;p.position.set(ot-.013-.071*$-.044*st.crouch,ht+lt+.028,.041),p.rotation.z=.06*Ti(1.87*K)+.029*Ti(3.42*X)+.156*st.crouch+.029*$-st.pitch*.63;let vt=.09*Ti(15*K)*vd(0,xd(3.04*K+.1))**9;I.rotation.z=-.968*st.ears-.097*st.crouch+vt+.019*Ti(X*4.21);let V=1-J(.01,.09,av(K-.31)),kt=(Ti(23.4*X)+.37*Ti(31.1*X))*(1-$);for(let Mt=0;Mt<R.points.length;Mt++){let{srcX:Pt,srcY:yt,depth:Ot,lid:Tt,whisker:D,y:w}=R.points[Mt];R.position.setXYZ(Mt,Pt-.0027*kt*D,yt+(w-244)*Tt*V*.84/534+.0033*kt*D,Ot)}R.position.needsUpdate=!0;for(let{side:Mt,shoulder:Pt,wrist:yt,front:Ot,thigh:Tt,hock:D,rear:w,frontPad:Y,rearPad:nt}of O){let it=Mt*.078,j=-.165+.031*Mt-st.fore/a,ut=st.foreLift/a,mt=.077+.015*Mt-st.hind/a,gt=st.hindLift/a,Bt=(j+ot)*.5+.042-.02*$,dt=(ht+ut)*.5+.008,bt=mt+.054+.008*$,Lt=gt+.058,Nt=et-.036-.05*$,Et=at-.018;C(Pt,ot,ht,Bt,dt,it,.069),C(yt,Bt,dt,j+.022,ut+.051,it,.055),S(Ot,j,ut+.04,it,.07,.04,.047,.202*$-.062*st.pitch),S(Tt,et-.012,at-.026,it*.985,.143,.143-.038*$,.082,-.222-.34*$),C(D,Nt,Et,bt,Lt,it,.06),S(w,mt,gt+.044,it+.012,.121,.044,.05,-.305*$);for(let[Gt,Dt,Vt]of[[Y,j,ut],[nt,mt,gt]])Gt.position.set(Dt,.005,it),Gt.material.opacity=.66*(1-J(0,.099,Vt))}F.position.x=.032*$,F.material.opacity=.59-.43*st.load,z.position.set(-.279*g,.006,.106),z.material.opacity=.402-.116*st.load}return{s0:c,update:N,remove(){d.removeFromParent(),d.traverse(U=>{U.isMesh&&(U.renderOrder!==1&&U.geometry.dispose(),U.material.dispose())})}}}var Ti,xd,av,Ho,vd,_d,Md=ce(()=>{ai();Fe();un();We();({sin:Ti,cos:xd,abs:av,hypot:Ho,max:vd}=Math),_d=[[84,43],[590,93]]});function wd(i,t){let e=1;for(;t>i[e][0]&&e<i.length-1;)e++;let n=i[e-1],s=i[e],r=Re((t-n[0])/(s[0]-n[0]));return[le(n[1],s[1],r),le(n[2],s[2],r),le(n[3],s[3],r)]}function Ed(i,t,e){let[n,s,r]=Td[i].belly;t.uniforms.coatHeight={value:e},t.vertexShader=`uniform float coatHeight;
`+t.vertexShader.replace("gl_Position=projectionMatrix*viewMatrix*v;","vec4 eye=viewMatrix*v; eye.xyz*=1.-min(.55,coatHeight*.222/max(.1,-eye.z)); gl_Position=projectionMatrix*eye;"),t.fragmentShader=t.fragmentShader.replace("if(tex.a<.06)discard;",`
     float d=(st.x-${n})/${r};
     float trim=smoothstep(-.058,.024,st.y-${s}-.112*d*d);
     tex*=trim;
     if(tex.a<.045)discard;
 `),t.customProgramCacheKey=()=>i}function pv(i,t){let{x:e,y:n,z:s,jointX:r,jointY:o,jointZ:a,hind:c,arc:l,lateral:h}=i,d=s-t*(c?.056+.014*l:.024+.042*l),f=n+t*(c?.126:.096),p=e+.002*h*t,g=r-p,_=o-f,m=a-d,u=Math.hypot(g,_),b=Math.hypot(u,m),M=t*(c?.195:.184),x=t*(c?.186:.217),E=(x*x-M*M+b*b)/(2*b),S=(c?1:-1)*lv(hv(0,x*x-E*E));return{wristX:p,wristZ:d,wristY:f,kneeX:p+g*(E-S*m/u)/b,kneeZ:d+(E*m+S*u)/b,kneeY:f+_*(E-S*m/u)/b}}function gv(i,t,e,n,s,r,o){let a=new Be(1,32,24),[c,l]=mv[i],{uv:h,position:d}=a.attributes,f=[];for(let g=0;g<d.count;g++){let _=d.getX(g),m=d.getY(g),u=d.getZ(g);h.setXY(g,(c+_*53-n[0])/e.c.width,1-(l-m*64-n[1])/e.c.height),f.push(.9+.085*m+.05*u+.046*_-.065*J(.68,1,-m))}a.setAttribute("illumination",new Jt(f,1));let p=r(a,o,s);return p.renderOrder=2.5,g=>{let _=g.sit;p.visible=_>0,p.position.set(g.jointX-.012*t*g.lateral,g.jointY+.051*t,g.jointZ+.061*t),p.scale.set(t*.141*_,t*.182*_,t*.169*_),p.rotation.z=.21*g.lateral}}function Ad({key:i,body:t,H:e,sheet:n,origin:s,material:r,mesh:o,shadow:a}){let{rows:c,width:l}=Td[i],h=24,d=38,f=Array.from({length:4},(p,g)=>{let _=g>=2,m=new Yt(1,1,h,d),{uv:u,position:b}=m.attributes,M=[],x=[];for(let v=0;v<=d;v++){let y=v/d,[P,T,R]=wd(c,y),[I]=wd(fv,y),O=l*e*I*(_?.86+.22*J(.38,.73,y):1),F=[];for(let z=0;z<=h;z++){let N=2*cv*z/h,U=bd(N),G=Sd(N),X=P+R*U*(g%2?-.97:.97);u.setXY(v*(h+1)+z,(X-s[0])/n.c.width,1-(T-s[1])/n.c.height),x.push((_?.896:.997)+.048*U+.024*G-.089*(1-J(0,.074,y))-.053*J(.33,.77,y)),F.push([U*O,G*O*(.843+.326*(1-J(.1,.28,y)))])}M.push(F)}m.setAttribute("illumination",new Jt(x,1));let E=o(m,r(uv,dv,{fur:{value:n.map}},{transparent:!0}),t);E.material.forceSinglePass=!0,E.frustumCulled=!1,E.renderOrder=_?2.4:2.8;let S=_&&gv(i,e,n,s,t,o,E.material),C=a(t,0,0,e*l*3,e*l*3.63,.74),A=a(t,0,0,e*l*1.99,e*l*2.21,.87);return function(y){let{x:P,y:T,z:R,jointX:I,jointY:O,jointZ:F,hind:z,arc:N,lateral:U}=y;_&&S(y);let G=1-J(0,.068*e,T);for(let ht of[C,A])ht.position.x=P,ht.position.z=R;C.material.opacity=.19+.46*G,A.material.opacity=.79*G;let{wristX:X,wristZ:K,wristY:st,kneeX:B,kneeY:W,kneeZ:$}=pv(y,e),et=z?.65:.632,at=z?.269:.213;function ot(ht,_t,lt,vt,V){if(ht<at)return le(_t,lt,ht/at);let kt=le(lt,vt,(ht-at)/(et-at)),Mt=le(vt,V,(ht-et)/(1-et));return le(kt,Mt,J(et-.149,et+.149,ht))}for(let ht=0;ht<=d;ht++){let _t=ht/d,lt=ot(_t,P,X,B,I),vt=ot(_t,T,st,W,O),V=_t<at?le(R,K,J(.059,at,_t)):ot(_t,R,K,$,F),kt=.3*N*(1-J(.061,.256,_t));for(let Mt=0;Mt<=h;Mt++){let[Pt,yt]=M[ht][Mt],Ot=z*y.sit*J(.21,.58,_t),Tt=1-.51*Ot;b.setXYZ(ht*(h+1)+Mt,lt+Pt*Tt,vt-yt*bd(kt)+Math.abs(yt)*.043*(1-J(0,.07,_t))+.28*Ot*yt,V+yt*Sd(kt)*Tt)}}b.needsUpdate=!0}});return p=>f.forEach((g,_)=>g(p.feet[_]))}var bd,Sd,cv,lv,hv,Td,uv,dv,fv,mv,Cd=ce(()=>{Fe();We();un();({sin:bd,cos:Sd,PI:cv,sqrt:lv,max:hv}=Math),Td={pearl:{rows:[[0,389,1231,49],[.055,393,1217,78],[.139,396,1180,94],[.222,398,1126,86],[.39,386,1034,85],[.6,372,953,87],[.82,354,883,87],[1,350,802,81]],width:.073,belly:[.423,.269,.397]},birman:{rows:[[0,292,611,22],[.055,292,604,40],[.139,291,582,45],[.222,286,554,44],[.39,277,514,39],[.6,263,464,45],[.82,251,431,47],[1,247,390,47]],width:.071,belly:[.476,.278,.429]},marmalade:{rows:[[0,841,611,21],[.055,842,603,41],[.139,842,580,45],[.222,834,553,46],[.39,824,516,40],[.6,810,476,42],[.82,800,434,41],[1,789,408,39]],width:.069,belly:[.467,.265,.419]},tuxedo:{rows:[[0,296,1236,22],[.055,295,1226,42],[.139,294,1206,44],[.222,287,1176,44],[.39,277,1137,42],[.6,263,1090,44],[.82,252,1049,44],[1,249,1007,46]],width:.068,belly:[.48,.27,.448]},daisy:{rows:[[0,858,1236,21],[.055,858,1225,42],[.139,856,1207,46],[.222,849,1177,45],[.39,837,1131,42],[.6,823,1090,41],[.82,810,1050,41],[1,804,1005,42]],width:.072,belly:[.468,.27,.427]},beagle:{rows:[[0,350,617,27],[.055,350,607,43],[.139,349,593,48],[.222,343,567,49],[.39,332,527,43],[.6,311,455,42],[.82,296,408,39],[1,294,377,36]],width:.071,belly:[.492,.279,.455]},ragdoll:{rows:[[0,840,623,23],[.055,839,617,42],[.139,840,599,45],[.222,838,576,45],[.39,829,540,39],[.6,816,507,43],[.82,798,469,46],[1,799,428,44]],width:.069,belly:[.466,.264,.417]},calico:{rows:[[0,847,1232,24],[.055,847,1222,42],[.139,844,1206,44],[.222,840,1182,46],[.39,831,1146,41],[.6,820,1104,42],[.82,814,1070,44],[1,812,1021,41]],width:.067,belly:[.451,.277,.422]},honey:{rows:[[0,386,987,35],[.055,386,976,66],[.139,386,944,80],[.222,381,905,76],[.39,359,844,70],[.6,339,770,73],[.82,316,682,76],[1,312,606,73]],width:.074,belly:[.535,.268,.433]},silver:{rows:[[0,1114,981,30],[.055,1113,974,53],[.139,1112,942,67],[.222,1108,907,61],[.39,1091,857,56],[.6,1077,793,61],[.82,1058,729,62],[1,1048,658,59]],width:.067,belly:[.51,.255,.418]},dog:{rows:[[0,351,652,23],[.055,351,645,43],[.139,351,621,51],[.222,347,596,50],[.39,333,556,44],[.6,314,505,47],[.82,302,454,49],[1,302,400,44]],width:.073,belly:[.52,.274,.43]},tabby:{rows:[[0,840,644,18],[.055,840,640,31],[.139,840,619,39],[.222,837,601,37],[.39,830,570,36],[.6,817,525,35],[.82,809,484,37],[1,811,438,33]],width:.061,belly:[.516,.266,.405]},apricot:{rows:[[0,898,1219,22],[.055,898,1211,40],[.139,894,1188,47],[.222,891,1168,49],[.39,880,1123,49],[.6,871,1073,45],[.82,863,1021,44],[1,857,971,47]],width:.075,belly:[.479,.276,.43]}};uv=`
varying vec3 wp;
varying vec2 st;
attribute float illumination;
varying float light;
void main(){
 light=illumination;st=uv;
 vec4 v=modelMatrix*vec4(position,1.);
 wp=v.xyz;gl_Position=projectionMatrix*viewMatrix*v;
}`,dv=Ce+`
uniform sampler2D fur;varying float light;
void main(){
 vec4 c=texture2D(fur,st);
 if(c.a<.15)discard;
 vec3 rgb=c.rgb/c.a;
 rgb=rgb*light+vec3(.01,.002,.021)*(1.-light);
 gl_FragColor=vec4(haze(rgb,length(cameraPosition-wp)),1.);
}`,fv=[[0,.46,0,0],[.026,.86,0,0],[.082,1.023,0,0],[.137,.987,0,0],[.198,.826,0,0],[.301,.812,0,0],[.47,.92,0,0],[.59,1.082,0,0],[.71,1.26,0,0],[.83,1.34,0,0],[.92,1.1,0,0],[.99,.39,0,0],[1,.011,0,0]];mv={pearl:[871,717],birman:[431,329],marmalade:[986,336],tuxedo:[433,958],daisy:[983,951],honey:[205,502],silver:[1317,578],dog:[238,333],beagle:[200,334],apricot:[789,1004],ragdoll:[970,357],tabby:[960,406],calico:[968,945]}});function vr(i){return Wo(0,El(1,i))}function Wt(i,t,e){return e=vr((e-i)/(t-i)),e*e*(3-2*e)}function Pd({scene:i,mesh:t,material:e,sheets:n,texture:s,canvas:r,random:o,path:a,speed:c,coast:l}){let h=(v,y=[1,1,1])=>e(Kt,ve,{map:{value:v},hue:{value:new k(...y)}},{transparent:!0,depthWrite:!0}),d=r(128,128),f=d.getContext("2d"),p=f.createRadialGradient(64,64,0,64,64,64);p.addColorStop(0,"rgba(94,42,119,.81)"),p.addColorStop(.51,"rgba(125,63,142,.52)"),p.addColorStop(1,"rgba(126,68,154,0)"),f.fillStyle=p,f.fillRect(0,0,128,128);let g=new Rs(d);g.colorSpace=qe;let _=new Yt(1,1);function m(v,y,P,T,R,I,O=0){let F=new Un({map:g,transparent:!0,depthWrite:!1,opacity:I});F.onBeforeCompile=N=>{N.fragmentShader=Ro(N.fragmentShader)};let z=t(_,F,v,y,.004,P);return z.rotation.set(-Tl/2,0,O),z.scale.set(T,R,1),z.renderOrder=1,z}function u(v,y,P,T,R={}){if(v==="puddleKitten"){let Y=wl({scene:i,path:a,sheets:n,shadow:m,material:e},R.puddle,y);return{...Y,update:(nt,it)=>Y.update(nt-R.when,it)}}if(v==="playmates")return nd({scene:i,material:e,sheets:n,path:a,shadow:m,speed:c},y,P,T,R);if(v==="ginger")return _l({scene:i,material:e,sheets:n,path:a,shadow:m,speed:c},y,P,T,R);if(v==="cream")return yd({scene:i,mesh:t,material:e,sheets:n,path:a,shadow:m,speed:c},y,P,T,R);let I=yv[v],O=n[I.art],F=O.c.width,z=O.c.height,[N,U]=Rd[I.art],G=y/z,X=!!gn[v],K=new Yt(1,1,88,100),st=K.attributes.uv,B=K.attributes.position,W=new re,$=t(K,h(O.map,R.tint||[1,1,1]),W);$.frustumCulled=!1,$.renderOrder=3;let et=m(W,-.346*y,.118*y,1.99*y,.943*y,.56,.283),at=e(`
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
    }`,{tex:{value:O.map},alt:{value:0}},{transparent:!0,depthWrite:!0,depthFunc:rr}),ot=t(K,at,W);ot.renderOrder=2,ot.frustumCulled=!1,at.forceSinglePass=!0;let ht=m(W,0,.013,1.08*y,.478*y,.79),_t=X&&Wl(v,y,P,T,R.flip,a,R.rest),lt=X&&Ad({key:v,H:y,body:W,sheet:O,origin:Rd[I.art],material:e,mesh:t,shadow:m});X&&Ed(v,$.material,y);let vt=v==="tuxedo"&&od({body:W,form:$,projection:at,H:y,material:e,mesh:t,sheet:O}),V=X?Math.sign(gn[v].back[0]):0;i.add(W);let[kt,Mt,Pt,yt]=I.head,[Ot,Tt]=I.neck||[kt,Mt],D=[];for(let Y=0;Y<B.count;Y++){let nt=st.getX(Y),it=st.getY(Y),j=N+F*nt,ut=U+(1-it)*z,mt=Wt(Tt+yt*.46,Tt-yt*.18,ut)*Wt(1.48,.96,Ei((j-kt)/Pt)),gt=(Dt,Vt,H,pt)=>vv(Wo(0,1-((j-Dt)/H)**2-((ut-Vt)/pt)**2)),Bt=.135*z*gt(I.center,U+.658*z,.42*F,.338*z)-.073*z;Bt=Os(Bt,z*(.056+.126*gt(kt,Mt,Pt*1.14,yt*1.18)),mt);let dt=0,bt=0,Lt=0,Nt=0,Et=0,Gt=0;if(I.tail){let[,,Dt,Vt,H]=I.tail;{let pt=Wt(-H*.68,H*.62,(j-Vt)*Dt);v==="honey"&&(pt=1-Wt(302,344,j+107*Wt(76,239,ut))),v==="silver"&&(pt=Wt(1224,1262,j-95*Wt(138,254,ut))),v==="tabby"&&(pt=Wt(907+El(1,ut/230)*52,957+El(1,ut/230)*51,j)),v==="dog"&&(pt=1-Wt(303-72*vr(ut/153),344-72*vr(ut/153),j)),v==="beagle"&&(pt=1-Wt(293-77*vr(ut/146),334-77*vr(ut/146),j)),v==="ragdoll"&&(pt=Wt(936,959,j-35*Wt(49,96,ut))),v==="calico"&&(pt=Wt(957,989,j-41*Wt(646,706,ut))),v==="pearl"&&(pt=Wt(822,851,j-29*Wt(258,397,ut))),v==="birman"&&(pt=Wt(380,402,j-52*Wt(41,91,ut-U))),(v==="marmalade"||v==="daisy")&&(pt=Wt(933,957,j-55*Wt(46,97,ut-U))),dt=pt*Wt(I.tail[1]+62,I.tail[1]-59,ut)}mt*=1-dt,Bt=Os(Bt,-.185*z,dt)}if(X){let Dt=(j-I.center)*V/z,Vt=Wt(.052,.226,Dt)*(1-mt);Bt-=.18*z*Vt*(1-.37*dt)}if(I.ears){let[,Dt,,Vt]=I.ears,H=v==="snow"?Vt+(ut-690)*.364:Vt;bt=Wt(Dt+14,Dt-29,ut)*(2*Wt(H-19,H+19,j)-1),bt*=1-dt,I.sleep&&(bt*=Wt(367,429,j)),Bt-=Ei(bt)*z*.064}if(I.eyes)for(let[Dt,Vt,H]of I.eyes){let pt=Wt(2.12,.81,Math.hypot((j-Dt)/(H*1.16),(ut-Vt)/H));pt>Lt&&(Lt=pt,Nt=Vt)}if(I.jaw){let[Dt,Vt,H]=I.jaw;Et=Wt(1.84,.78,Math.hypot((j-Dt)/(H*1.39),(ut-Vt)/H))*Wt(Vt-H,Vt+H*.61,ut)}I.nose&&(Gt=Wt(48,6,Math.hypot(j-I.nose[0],ut-I.nose[1]))),D.push({x:j,y:ut,z:Bt,headZone:mt,tail:dt,ear:bt,blink:Lt,ey:Nt,jaw:Et,sniff:Gt})}function w(Y,nt,it=Y){let j=R.when??(P-4.5)/c,ut=Y-j,mt=ut+4.24,gt=X?_t(mt):null,Bt=X?-gt.z:P;if(W.visible=Bt-nt>-.9&&Bt-nt<mn,!W.visible)return;let dt=R.flip?-1:1,bt=T;X&&(bt=gt.x-a(Bt),lt(gt)),vt&&vt(gt,it+.17*P),W.position.set(a(Bt)+bt,.001,-Bt),W.scale.x=dt,$.rotation.y=-dt*(X?.052:.11)*bt,et.material.opacity=.26,ht.material.opacity=.696,ot.rotation.y=$.rotation.y,et.scale.x=1.84*y;let Lt=gt?.angle||0,Nt=gt?.sit??0,Et=gt?.motion??0,Gt=$t(it*1.32+P)*Nt,Dt=$t(it*3.26+P),Vt=X?z*gt.lift:(I.sleep?.023:.009)*z*Dt,H=Wt(-2.28,-1.48,ut)-Wt(-.53,.53,ut),pt=Wt(.27,.67,ut)-Wt(1.47,2.06,ut),rt=X?.023*Et*$t(Lt+.43)+.033*$t(1.924*it)+.092*Gt:I.sleep?.007*Dt:.079*H-.09*pt+.019*$t(2.71*it),ct=X?.052*$t(it*1.73)+.121*Gt:I.sleep?0:.107*H-.139*pt,At=X?.026*Et*$t(Lt*2-.38)-.055-.096*Nt:I.sleep?0:.062*H-.097*pt-.022,Ct=Ei((ut+98.68)%3.28-1.64),Ht=1-Wt(.023,.119,Ct),de=I.tail?(X?I.tail[2]>0?.154:.244:.117)*$t((I.tail[2]>0?4.58:9.88)*it+P+.48*$t(2.32*it)):0,Ee=(I.sleep?.064:.128)*$t(13*it)*xv(Wo(0,je(it*2.63+P)),6)+.032*$t(it*3+P),Qt=je(rt),Ve=$t(rt),on=je(ct),Vs=$t(ct),Gs=je(At),Rn=$t(At);for(let si=0;si<D.length;si++){let{x:an,y:De,z:fn,headZone:Ge,tail:cn,ear:Ri,blink:Mr,ey:Yo,jaw:br,sniff:Sr}=D[si],L=(I.base-De)/z,Z=cn+(1-cn)*Wt(-.02*z,-.13*z,fn),Q=X?Os(Vt,z*gt.hipLift,Z)*(1-.57*Ge):Vt*Wt(.018,.51,L),tt=X?.012*z*Os(gt.roll,gt.pelvis,Z)*(1-.47*Ge):0;if(X&&!I.ears&&V<0){let q=Ge*Wt(.5,1,Ei(an-kt)/Pt)*Wt(Mt-39,Mt+69,De);Q+=Et*q*.022*z*$t(2*Lt-1.52),tt+=Et*q*.013*z*$t(Lt-.83)}if(Nt){let q=V,ft=Nt*z,xt=Wt(-.046,.204,q*(an-I.center)/z),St=Wo(xt*(1-Ge),cn),Rt=.145+.132*Wt(.35,.79,L);Q+=ft*(.294*Z*(1-.57*Ge)-.018*.57*Ge+.011*Dt*(1-St)-Rt*St),tt+=ft*q*(.043*Ge+.033*(1-St)),fn+=ft*(.068*St-.053*(1-St))}if(De+=(Yo-De)*Mr*.921*Ht,br&&(De+=br*z*.016*$t(14.3*it)),Sr&&(De+=Sr*1.86*$t(it*24)),Ri){let[q,ft]=I.ears,xt=Ee*(Ri>0?1:-.64),St=an-q,Rt=De-ft;an+=Ei(Ri)*(je(xt)*St-$t(xt)*Rt-St),De+=Ei(Ri)*($t(xt)*St+je(xt)*Rt-Rt)}if(Ge>.001){let q=an-Ot,ft=Tt-De,xt=fn-.052*z,St=q*Qt-ft*Ve,Rt=q*Ve+ft*Qt,zt=xt*Gs+Rt*Rn;an+=Ge*(St*on+zt*Vs-q),De-=Ge*(Rt*Gs-xt*Rn-ft),fn+=Ge*(zt*on-St*Vs-xt)}if(cn){let[q,ft]=I.tail,xt=an-q,St=De-ft,Rt=I.tail[2]>0?1.48:1.06,zt=de*(1-.56*Nt)+I.tail[2]*Nt*Rt;an+=cn*(xt*je(zt)-St*$t(zt)-xt),De+=cn*(xt*$t(zt)+St*je(zt)-St),fn+=cn*z*.092*$t(6*it+P)}B.setXYZ(si,(an-I.center+tt)*G,(I.base-De+Q)*G,fn*G)}B.needsUpdate=!0}return{s0:P,update:w,remove(){W.removeFromParent();let Y=new Set;W.traverse(nt=>{nt.geometry&&nt.geometry!==_&&Y.add(nt.geometry),nt.material?.dispose()}),Y.forEach(nt=>nt.dispose())}}}let b=[],M=-1/0,x=7.2+o(410)()*1.35,E=Math.ceil((mn+8)/x);function S(v){let y=new re,P=[],T=h(n.bunny3.map,[[1,1,1],[.886,.977,1.13],[1.08,.927,.96],[1,.93,1.093]][v%4]);T.depthWrite=!1;for(let G of[-1,1]){let X=new Yt(.5,1,10,5),K=X.attributes.position,st=X.attributes.uv;for(let W=0;W<K.count;W++){let $=st.getX(W);st.setX(W,G<0?$*.5:.5+.5*$),K.setX(W,(K.getX(W)+G*.25)*1.36),K.setZ(W,.064*$t($*Tl))}let B=t(X,T,y);B.renderOrder=4,P.push(B)}i.add(y);let R=m(i,0,0,.279,.139,.166),I=-1,O=0,F=0,z=1,N=1,U=1;return(G,X)=>{let K=v+E*Math.ceil((X-3.8-v*x)/(E*x));if(K!==I){I=K;let lt=o(K*579+431);O=lt()*_v,F=K*x+.92+lt()*2.23,z=lt()<.5?1:-1,N=lt()*.69+.65,U=.69+lt()*.37}let st=G-F/c+3.44,B=G*U+O,W=z*(1.36+.842*$t(1.253*B)+.357*je(2.36*B+.3)),$=1.59+.61*$t(B*1.76+.74)+.153*$t(B*3.251)+.037*je(B*13.6),et=F+.715*je(B*.918)+.416*$t(1.734*B);K%5===1&&(W=z*(1.51*$t(.79*st+.52)+.18*$t(B*3.7)));for(let lt of b)lt.key!=="ginger"&&lt.key!=="playmates"||K===Math.ceil((lt.s0-3.3)/x)&&(lt.key==="playmates"?{x:W,y:$,s:et}=ed(lt.cue-lt.options.when,lt):{x:W,y:$,s:et}=td(lt.cue-lt.options.when,lt.s0,lt.options.flip,lt.options.play));K===0&&(W=-1.2+.49*je(B*1.76),$=1.9+.45*$t(B*1.73),et=3.76+.43*$t(1.65*B));for(let{flight:lt,flightTime:vt}of b){if(!lt)continue;let V=1-Wt(.95,2.98,Ei(vt-lt.when));W=Os(W,z*(2.38+.31*$t(B)),V),$=Os($,.97+.28*$t(B*1.8),V)}let at=et-X,ot=1-Wt(.68,3.04,at);if(K%2===0?$+=1.64*ot:W+=1.62*z*ot,y.visible=at>-.5&&at<mn,R.visible=y.visible,!y.visible)return;let ht=$t(31.9*B+1.7*$t(B*2.37)),_t=.694+.73*ht;P[0].rotation.y=_t,P[1].rotation.y=-_t,y.position.set(a(et)+W,$,-et),y.rotation.set(-.51+.424*$t(2.345*B),.396*je(1.753*B),.54*$t(2.45*B)+.19*je(1.1*B),"ZXY"),y.scale.setScalar(.183*N),R.position.x=y.position.x-.9*$,R.position.z=.39*$-et,R.material.opacity=Ei(R.position.x)<1.59?.129*(1.13-.263*$):0}}let C=qu({scene:i,mesh:t,creatureMat:h,sheets:n,path:a,speed:c,shadow:m}),A=Array.from({length:E},(v,y)=>S(y));return(v,y,P)=>{for(let R of l.events){let{key:I,H:O,s0:F,x0:z,options:N}=R;if(F<=M||F<=y-17||F>=y+mn+4)continue;let U={...R,...u(I,O,F,z,N)};R.puddle&&!R.puddle.action&&(U.water=wl({scene:i,path:a,sheets:n,shadow:m,material:e},R.puddle,1)),b.push(U),M=F}for(;b.length&&b[0].s0<y-17;){let R=b.shift();R.water?.remove(),R.remove()}let T=P?.elapsed??v;for(let R of b){let I=!!gn[R.key];R.cue=P?.cue(R.options,R.options.when,I?4.24:R.key==="playmates"||R.key==="puddleKitten"?3.22:2.4,I)??v,R.update(R.cue,y,T),R.water?.update(T,y),R.flight&&(R.flightTime=P?.cue(R.flight,R.flight.when,R.flight.post?4.45:3.55)??v)}C(v,b);for(let R of A)R(T,y)}}var $t,je,Tl,Wo,El,Ei,xv,vv,_v,Os,yv,Rd,Id=ce(()=>{ai();Yu();id();ad();gd();Md();We();Cd();Fe();un();({sin:$t,cos:je,PI:Tl,max:Wo,min:El,abs:Ei,pow:xv,sqrt:vv}=Math),_v=Tl*2;Os=(i,t,e)=>i+(t-i)*e,yv={pearl:{art:"pearl0",base:1242,neck:[510,613],center:583,head:[508,347,338,288],eyes:[[426,375,39],[614,401,40]],ears:[520,242,1,524],tail:[931,436,1,850,41]},birman:{art:"kittens0",base:616,neck:[304,305],center:354,head:[298,177,157,138],eyes:[[269,192,18],[349,202,18]],ears:[308,118,1,316],tail:[497,213,1,449,31]},marmalade:{art:"kittens1",base:617,neck:[853,305],center:897,head:[850,186,148,146],eyes:[[821,193,17],[900,206,17]],ears:[868,119,1,864],tail:[1040,222,1,1004,33]},tuxedo:{art:"kittens2",base:1243,neck:[303,922],center:354,head:[301,802,147,135],eyes:[[267,818,18],[352,831,18]],ears:[316,738,1,321]},daisy:{art:"kittens3",base:1243,neck:[858,922],center:897,head:[859,801,151,141],eyes:[[830,813,18],[910,827,18]],ears:[866,741,1,865],tail:[1054,847,1,1007,32]},beagle:{art:"coast0",base:624,neck:[396,302],center:351,head:[404,179,178,153],eyes:[[347,141,16],[457,135,16]],jaw:[416,251,38],tail:[194,182,-1,253,44]},ragdoll:{art:"coast1",base:630,neck:[847,319],center:891,head:[846,201,156,143],eyes:[[809,203,18],[889,215,18]],ears:[842,133,1,849],tail:[1032,241,1,995,37]},calico:{art:"coast2",base:1240,neck:[852,925],center:893,head:[859,812,139,149],eyes:[[815,806,18],[901,821,18]],ears:[878,729,1,871],tail:[1042,799,1,1011,32]},honey:{art:"companions0",base:994,neck:[473,460],center:406,head:[476,287,253,222],eyes:[[409,241,23],[559,235,23]],jaw:[497,390,54],tail:[174,322,-1,245,76]},silver:{art:"companions1",base:989,neck:[1113,526],center:1171,head:[1126,391,196,168],eyes:[[995,360,20],[1097,385,26]],ears:[1142,269,1,1146],tail:[1356,492,1,1326,60]},dog:{art:"friends0",base:657,neck:[414,303],center:367,head:[427,183,166,151],eyes:[[376,153,14],[472,149,13]],jaw:[430,251,38],tail:[216,218,-1,303,65]},tabby:{art:"friends1",base:649,neck:[850,366],center:884,head:[846,280,122,117],eyes:[[770,259,13],[836,273,17]],tail:[961,332,1,962,39]},sleep:{art:"bunny2",base:1075,center:336,head:[455,911,126,96],ears:[491,877,1,516],nose:[445,963],sleep:!0},corgi:{art:"extras0",base:583,neck:[362,317],center:328,head:[373,211,139,135],eyes:[[386,188,17],[452,158,10]],ears:[337,161,1,339],jaw:[457,257,35]},snow:{art:"extras2",base:1200,neck:[375,931],center:323,head:[388,850,108,97],eyes:[[393,837,15]],ears:[322,800,-1,288],nose:[472,841]},apricot:{art:"extras3",base:1224,neck:[956,919],center:912,head:[958,797,196,142],eyes:[[907,799,16],[1007,780,16]],jaw:[974,869,35],tail:[749,812,-1,786,62]}},Rd={pearl0:[0,0],companions0:[8,5],companions1:[805,94],kittens0:[113,0],kittens1:[663,0],kittens2:[113,622],kittens3:[663,622],coast0:[110,0],coast1:[651,4],coast2:[682,614],friends0:[100,0],friends1:[661,64],bunny0:[84,43],bunny2:[27,701],extras0:[91,4],extras1:[656,80],extras2:[82,621],extras3:[670,634]}});var Ov={};function Sv(){let i;try{i=sessionStorage.getItem("malibu.first")}catch{}for(let t=0;;t++){let e=window.filming?window.walkSeed:crypto.getRandomValues(new Uint32Array(1))[0],n=Vl(e),s=ql(n,1.3),r=s.events[0].key;if(!(!window.filming&&r===i&&t<12)){if(!window.filming)try{sessionStorage.setItem("malibu.first",r)}catch{}return{random:n,coast:s}}}}function qo(i,t=!1){let e=new Rs(i);return e.premultiplyAlpha=!0,e.anisotropy=4,t&&(e.wrapS=e.wrapT=or),e}function wv(){let i=Bn(100),t=yr(512,512),e=t.getContext("2d"),n=e.createImageData(512,512);for(let s=8;s<=512;s*=2){let r=Float32Array.from({length:s*s},()=>i()-.5),o=(c,l)=>r[c%s+l%s*s],a=138*(8/s)**.46;for(let c=0;c<512;c++)for(let l=0;l<512;l++){let h=(l+c*512)*4,d=l*s/512,f=c*s/512,p=d|0,g=f|0,_=d-p,m=f-g;_*=_*(3-2*_),m*=m*(3-2*m);let u=((1-_)*o(p,g)+_*o(p+1,g))*(1-m)+((1-_)*o(p,g+1)+_*o(p+1,g+1))*m;n.data[h]=(s===8?128:n.data[h])+u*a,n.data[h+1]=i()*255,n.data[h+3]=255}}return e.putImageData(n,0,0),qo(t,!0)}function Tv(){let i=yr(576,4096),t=i.getContext("2d"),e=Bn(459);t.fillStyle="white",t.fillRect(0,0,i.width,i.height),t.scale(128,128),t.translate(2.25,0);for(let r=0;r<35;r++){let o=r%3===0?2.1:-2.13,a=e()*32;for(let c=-1;c<=1;c++){t.save(),t.translate(o,a+32*c),t.scale(o<0?1:-1,1),t.fillStyle="rgba(0,0,0,.49)";for(let l=0;l<41;l++)t.beginPath(),t.ellipse(e()*.67,e()*1.66,.073+e()*.134,.04+e()*.076,e()*ks,0,2*ks),t.fill();t.restore()}}for(let r=0;r<8;r++){let o=r*4+.6+e()*2.2,a=r%3===0?-1:1;t.save(),t.translate(-a*2.1,o),t.scale(a*(.61+.37*e()),1),t.rotate(e()-.52),t.fillStyle="rgba(0,0,0,.64)";for(let c=0;c<6;c++){t.save(),t.rotate((c-2.5)*.63);let l=1.55+e()*2.2;for(let h=0;h<19;h++){let d=h/19,f=l*d,p=.27*d*d,g=(.23+e()*.29)*(1.1-d*.73);for(let _ of[-1,1])t.beginPath(),t.moveTo(f,p),t.quadraticCurveTo(f+.24,p+_*.14,f+.32+.24*d,p+_*g),t.quadraticCurveTo(f+.17,p+_*.28,f-.055,p+.02),t.fill()}t.restore()}t.restore()}let n=yr(576,4096),s=n.getContext("2d");s.fillStyle="white",s.fillRect(0,0,576,4096),s.filter="blur(4px)",s.globalAlpha=.77;for(let r of[-1,0,1])s.drawImage(i,0,r*4096);return qo(n,!0)}function Nd(){let i=window.filming?1:Math.min(devicePixelRatio,2304/Math.max(innerWidth,innerHeight));kn.setSize(Math.round(innerWidth*i),Math.round(innerHeight*i),!1),Il.setSize(kn.domElement.width,kn.domElement.height),zn.aspect=innerWidth/innerHeight,zn.fov=Math.max(46,Math.min(71,48*1.77778/zn.aspect)),zn.updateProjectionMatrix()}function Ci(i,t,e,n=0,s=0,r=0){let o=new ge(i,t);return o.position.set(n,s,r),e.add(o),o}function Pv(){for(let s of Object.keys(Pl)){let r=Pl[s];(Rv[s]??[[0,0,r.width,r.height]]).forEach(([a,c,l,h],d)=>{let f=s+d;if(f==="cove3")return;let p=yr(l,h),g=p.getContext("2d");g.drawImage(r,a,c,l,h,0,0,l,h),f==="puddles0"&&g.clearRect(0,522,337,33),f==="puddles1"&&g.clearRect(337,0,917,44),f==="coast1"&&g.clearRect(298,588,227,45),f==="coast2"&&g.clearRect(0,0,266,25),f==="birds2"&&g.clearRect(633,208,105,33),f==="birds3"&&(g.clearRect(0,0,337,18),g.clearRect(0,211,83,123),g.clearRect(409,427,185,16)),f==="birds5"&&g.clearRect(0,0,309,32),f==="extras1"&&g.clearRect(407,0,83,78);let _=qo(p);Ai[f]={c:p,map:_,aspect:l/h};let m=s==="cove"?ul.replace("h(.11,.77,tex.a)","h(.31,.74,tex.a)").replace("tex.a<.11","tex.a<.31"):ul;Od[f]=ji(Au,Ou(f,m),{map:{value:_}},{alphaToCoverage:!0})})}let i=new Yt(2,2),t={depthWrite:!1,depthTest:!1},e=Ci(i,Xo(hl,bu,{plate:{value:Ai.horizon0.map}},t),Ud),n=Ci(i,Xo(hl,Cu,{horizon:Fd},t),Qi);e.frustumCulled=n.frustumCulled=!1,n.renderOrder=-1e4}function Al(){return{pos:[],uv:[],idx:[],color:[],wind:[],normal:[]}}function Cl(i,t,e){let n=new Le,s=(r,o,a)=>{o.length&&n.setAttribute(r,new Jt(o,a))};return i.beach&&s("beach",i.beach,1),s("position",i.pos,3),s("uv",i.uv,2),s("color",i.color,3),s("normal",i.normal,3),s("wind",i.wind,2),n.setIndex(i.idx),n.computeBoundingSphere(),Ci(n,t,e)}function Uv(i){let t=new re;Qi.add(t);let e=i*12.96,n=e+12.96,s=Bn(16531+i*7423),r=T=>T[Math.floor(s()*T.length)],o={},a=Al(),c=Al(),l=T=>On.places.filter(R=>R.type===T).map(R=>R.s),h=l("house"),d=l("arbor"),f=On.places.filter(T=>!["house","sign","arbor"].includes(T.type)),p=f.filter(T=>T.byRail),g=T=>p.some(R=>An(R.s-T)<1.1),_=l("surf");c.beach=[];let m=On.places.filter(T=>T.type==="sign"),u=[...m.map(T=>T.s),...d],b=On.events.map(T=>T.pond).filter(T=>T!==null&&T>=e-8&&T<n+8),M=T=>b.some(R=>An(R-T)<5.65),x=T=>d.some(R=>An(R-T)<1.7),E=T=>f.some(R=>!R.byRail&&An(R.s-T)<(["ice","surf","fountain"].includes(R.type)?4.56:1.91)),S=T=>h.some(R=>An(R-T)<3.85)||x(T)||M(T)||E(T);function C(T,R,I,O,F,z,N=zs,U=0,G=0,X=!0){let K=X?Lv:Dv,st=K.attributes,B=Cn(U),W=Te(U),$=Cn(G),et=Te(G),at=a.pos.length/3;for(let ot=0;ot<st.position.count;ot++){let ht=st.position.getX(ot)*O,_t=st.position.getY(ot)*F,lt=st.position.getZ(ot)*z,vt=ht*$-_t*et,V=ht*et+_t*$;a.pos.push(Me(I)+T+vt*B+lt*W,R+V,-I+lt*B-vt*W);let kt=st.normal.getX(ot),Mt=st.normal.getY(ot),Pt=st.normal.getZ(ot),yt=kt*$-Mt*et;a.normal.push(yt*B+Pt*W,kt*et+Mt*$,Pt*B-yt*W),a.uv.push(st.uv.getX(ot),st.uv.getY(ot)),a.color.push(...N),a.idx.push(at+ot)}}function A(T,R,I,O,F,z,N=0,U=.12,G=.009,X=[1,1,1],K=0,st=0){let B=o[T]??=Al(),W=B.pos.length/3,$=U?6:1,et=U?4:1,at=Cn(N),ot=Te(N),ht=.79*O+R;for(let _t=0;_t<=et;_t++)for(let lt=0;lt<=$;lt++){let vt=lt/$,V=_t/et,kt=(vt-.5)*An(F),Mt=kt*Cn(st)-z*V*Te(st),Pt=kt*Te(st)+z*V*Cn(st),yt=U*An(F)*(1-4*(vt-.5)**2)*(.52+.48*Te(ks*V))+V*K;if(B.pos.push(Me(O)+R+at*Mt+ot*yt,I+Pt,-O+at*yt-ot*Mt),B.uv.push(F<0?1-vt:vt,V),B.color.push(...X),B.wind.push(G*V*(.9+.1*vt),ht+vt*.7),lt<$&&_t<et){let Ot=W+_t*($+1)+lt;B.idx.push(Ot,Ot+1,Ot+$+1,Ot+1,Ot+$+2,Ot+$+1)}}}for(let T=0;T<=80;T++){let R=e+12.96*T/80;for(let I of[-25,2.42])c.pos.push(Me(R)+I,0,-R),c.uv.push(I,R),c.beach.push(Math.min(16,..._.map(O=>An(O-R))));if(T){let I=T*2;c.idx.push(I-2,I-1,I,I,I-1,I+1)}}for(let T=0;T<24;T++){let R=e+(T+.5)*.54,I=-Math.atan(Dd(R));for(let O of[-1,1]){let F=.93+s()*.068;C(O*1.743,.038,R,.16,.101,.538/Math.cos(I),[F+.035,F-.047,F-.051],I)}}for(let T=0;T<6;T++){let R=e+T*2.16,I=R+1.08,O=-Math.atan((Me(R+2.16)-Me(R))/2.16),F=.5*(Me(R)+Me(R+2.16))-Me(I);C(2.075,.555,R,.146,1.116,.156,zs,O),C(2.075,1.11,R,.15,.027,.157,zs,O);for(let z of[.424,.899])C(2.075+F,z,I,.077,.122,2.162/Cn(O),Iv,O);s()<.32&&!g(R)&&A("wild3",1.941,.22+s()*.23,R-.09,.49+s()*.23,.72,-.72,.12,.005)}let v=T=>.52+.4*Te((T+Bs)*.221+.5)+.13*Te(.533*(T+Bs));function y(T,R,I,O,F,z,N,U=1){T==="wild0"&&z>.68&&m.some(G=>G.sign!=="wave"&&An(G.s-O)<2)&&(F*=.68/z,z=.68),A(T,R,I,O,s()<.45?F:-F,z,N,.09+s()*.11,.014*z,[U*(.953+.065*s()),U*(.966+.05*s()),U*(.942+.092*s())],.015,s()*.17-.085)}for(let T=e;T<n;T+=.23+s()*.165){let R=v(T),I=.23+.29*s()**2;if(g(T)||y(s()<.47?"wild1":r(["garden1","garden0","garden3"]),1.988+s()*.085,.016,T,.44+s()*.28,I,-.29-s()*.48),!M(T)&&!E(T)&&!h.some(O=>An(T-O)<3.38)){let O=.199+s()*.31;y(s()<.56?"wild1":r(["garden3","garden1","garden0"]),-1.996-.08*s(),.028,T,.45+s()*.36,O,.48+s()*.5)}}for(let T=e;T<n;T+=.64+s()*.47){if(S(T))continue;let R=v(T),I=.43+s()*.61+.34*R,O=r(["wild0","garden0","garden1","garden2","garden3",R>.63?"garden0":"wild1"]);u.some(F=>An(T-F)<.84)&&(I*=.57),y(O,-2.328-s()*.2,-.019,T,1.13+s()*.46,I,.49+.49*s()),s()<.59&&y(r(["garden0","garden3","garden2","wild0"]),-2.08,.038,T-.37,.63+s()*.31,.36+s()*.31,.31+s()*.6)}for(let T=e;T<n;T+=1.02+s()*.42){if(!S(T)){let R=v(T),I=1.43+1.51*R+s()*.75;y(s()<.68?"wild2":r(["garden1","garden0"]),-3.38-s()*.44,-.17,T,2.44+s()*.91,I,.54+s()*.48,.89+s()*.09)}s()<.48&&!S(T)&&y("wild0",-2.58,.012,T-.28,1.79,1.16,.55),y("wild2",(M(T)?-8.6:-6.7)-s()*2,-.25,T,5.3,2.83+2.96*s(),.59+s()*.4,.84+s()*.123)}for(let T=0;T<3;T++){let R=e+(T+.28+s()*.52)*12.96/3;if(!S(R)){let I=5.76+s()*3.46,O=s()*.174,F=s()<.39;A(F?"palms1":"palms0",F?-3.14-s()*1.11:-2.04-s()*.7,-.08,R,I*(F?.53:.637),I,.25+s()*.37,.064,.044,[1,.976,1],0,-O)}A("palms1",(M(R)?-8.3:-6.2)-s()*7,-.24,R+1.45,4.4+s()*1.49,7.9+s()*4.9,.5,.05,.052,[.94,.94,.95],0,s()*.5-.3)}for(let T=0;T<4;T++){let R=e+s()*12.96;!S(R)&&v(R)>.58&&A("wild3",-2.397,.72+s()*.84,R,.86+s()*.85,1.31,.49,.13,.012)}for(let T of u)if(T>=e&&T<n){if(x(T)){let N=(U,G,X,K,st,B,W=zs,$=0)=>C(U+Me(T)-Me(T+X),G,T+X,K,st,B,W,0,$,!1);for(let U of[-1,1]){for(let G of[-2.084,-3.21])N(G,1.282,1.28*U,.112,2.56,.112),N(G,2.482,0,.13,.162,3.044),N(G,.204,1.28*U,.157,.432,.15);for(let G of[-2.24,-2.794])N(G,.241,U*.814,.086,.469,.093);N(-2.478,.67,U*.893,.717,.079,.083),N(-2.242,.494,U*.89,.071,.356,.077),N(-2.812,.588,U*.89,.099,1.128,.069,zs,.093),A("wild3",-2.042,1.49,T+U*1.272,.734,1.082,.721,.12,.016),y("garden2",-2.346,.012,T+U*1.36,1.06,.819,.48),A("details1",-1.924,1.642,T+U*1.12,.284,.606,.466,.069,.006)}for(let U=-4;U<=4;U++)N(-2.624,2.613,U*.32,1.872,.098,.119),U%2===0&&A("garden0",-2.08,2.318,T+.29*U,1.139,.757,1.18,.096,.011);for(let U=0;U<5;U++)N(-2.248-U*.119,.461,0,.109,.061,1.875),N(-2.771-U*.012,.612+U*.119,0,.069,.109,1.875,U%2===0?[.739,.943,.963]:zs);y("garden1",-3.491,-.014,T,2.848,1.948,.65);continue}let R=m.find(N=>N.s===T).sign,[I,O,F]={wave:["details2",1.91,.5],shell:["trail0",1.73,.54],dolphin:["trail1",1.88,.43],sunset:["trail2",1.79,.58],hibiscus:["trail3",1.67,.48]}[R],z=R==="wave"?O:O*.8;A(I,-2.092,.005,T,Ai[I].aspect*z,z,F,.012,0),(R==="wave"||R==="sunset")&&(A("details0",-2.056,2.496,T+.01,3.62,2.66,.19,.07,.015),A("details1",-1.211,2.13,T-.26,.418,.81,.25,.08,.006))}for(let T of On.places){if(T.s<e||T.s>=n||u.includes(T.s))continue;let R={root:t,stop:T,path:Me,slope:Dd,box:C,spr:A,plant:y,mesh:Ci,sheets:Ai,material:ji,random:Bn,speed:1.3};T.type==="house"?Iu(R):t.userData.stop=fl(R)}for(let T of On.towers)T.s>=e&&T.s<n&&(t.userData.tower=fl({root:t,stop:{...T,type:"lookout"},path:Me,box:C,spr:A,mesh:Ci,sheets:Ai,material:ji,random:Bn,speed:1.3}));for(let T of b)if(T>=e&&T<n){let{swan:R}=On.events.find(I=>I.pond===T);t.userData.pond=Vu({root:t,path:Me,station:T,speed:1.3,material:ji,mesh:Ci,sheets:Ai,spr:A,plant:y,random:Bn,swan:R})}let P=Bn(83744+i*7783);for(let T=0;T<46;T++){let R=P()>.364?-1:1,I=(1.61-1.496*P()**3)*R,O=e+12.96*P(),F=bv*P(),z=(.013+P()*.034)*(P()<.186?1.48:1),N=.025+P()*.047;for(let U=0;U<=1;U++){let G=a.pos.length/3;for(let X=-1;X<=10;X++){let K=X*ks/5,st=X<0?0:z*Te(K)*(.82+.265*Cn(K)),B=X<0?0:N*Cn(K),W=U?.002:.005+(X<0?0:.36*z*(1+Te(K)));a.pos.push(Me(O)+I+st*Cn(F)-B*Te(F)-(U?.016:0),W,-O+B*Cn(F)+st*Te(F)+(U?.006:0)),a.normal.push(.3,1,.4),a.uv.push(.5,.5);let $=X<0?.04:.11*Te(K);a.color.push(...U?[.91,.692,.771]:[1.077,.579+$,.734+$]),X>0&&a.idx.push(G,G+X,G+X+1)}}}Cl(c,Av,t),Cl(a,Cv,t);for(let[T,R]of Object.entries(o))Cl(R,Od[T],t);return t}function Rl(i,t=Math.floor(i*1.3/12.96),e){let n=e?.elapsed??i,s=i*1.3;On.advance(s);for(let[l,h]of _r)(l<t-1||l>t+12)&&(h.userData.pond?.dispose(),h.userData.stop?.dispose(),h.userData.tower?.dispose(),Qi.remove(h),h.traverse(d=>d.geometry?.dispose()),_r.delete(l));for(let l=t-1;l<=t+12;l++)_r.has(l)||_r.set(l,Uv(l));for(let l of _r.values())l.userData.pond?.update(i,s,e),l.userData.stop?.update(n,i),l.userData.tower?.update(n,i);let r=2*ks*(e?.strides??i)*.913,o=Me(s)+.0125*Te(r),a=1.502+.0085*Te(2*r-.31)+.002*Te(r);zn.position.set(o,a,-s);let c=(Me(s+6.44)-Me(s-1.14))/7.58+.039;zn.rotation.order="YXZ",zn.rotation.set(-.066+62e-5*Cn(r*2),-Math.atan(c),0,"YXZ"),Ll.time.value=n,Nv(n,zn,kn.domElement.height,e?.rate),zd(i,s,e),Bd(i,s,e),kn.setRenderTarget(Il),kn.render(Ud,zn),kn.setRenderTarget(null),kn.render(Qi,zn)}async function Fv(){if(await Promise.all(Object.entries(window.art).map(async([r,o])=>{let a=new Image;a.src=o,await a.decode(),Pl[r]=a})),Pv(),zd=Pd({scene:Qi,mesh:Ci,material:Ev,sheets:Ai,texture:qo,canvas:yr,random:Bn,path:Me,speed:1.3,coast:On}),Bd=Uu({scene:Qi,mesh:Ci,sheets:Ai,material:ji,coast:On,path:Me,speed:1.3}),window.drawFrame=Rl,window.filming)return;let i=new wr,t,e=!1,n=!1;Bl(kn.domElement,i,()=>(e=!e,t=void 0,e)),window.addEventListener("resize",()=>{e&&Rl(i.travel,void 0,i)});function s(r){e||(i.advance(t===void 0?0:Mv((r-t)/1e3,.08)),Rl(i.travel,void 0,i),n||(n=!0,window.dispatchEvent(new Event("malibu-ready")))),t=r,requestAnimationFrame(s)}requestAnimationFrame(s)}var Te,Cn,ks,An,Mv,ay,bv,Bn,On,Bs,Me,Dd,yr,Qi,zn,kn,Ud,Il,Ll,Fd,Xo,ji,Ev,Av,Cv,Od,Pl,Ai,Rv,zs,Iv,Lv,Dv,_r,Nv,zd,Bd,kd=ce(()=>{Zo();kl();Gl();Yl();Du();Nu();zu();Gu();Wu();Fe();Xu();un();Id();ai();({sin:Te,cos:Cn,PI:ks,abs:An,min:Mv,max:ay}=Math),bv=ks*2;({random:Bn,coast:On}=Sv()),Bs=Bn(581)()*203,Me=i=>.94*Te(.115*(i+Bs)+1.14)+.69*Te(.074*(i+Bs)-.93)+.26*Te(.204*(i+Bs)+1.07),Dd=i=>(Me(i+.1)-Me(i-.1))*5,yr=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,e};Qi=new cr,zn=new ze(48,16/9,.09,160),kn=new xo({antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!window.filming}),Ud=new cr,Il=new Sn(1,1,{depthBuffer:!1});document.body.appendChild(kn.domElement);Nd();window.addEventListener("resize",Nd);Ll={time:{value:0},bow:{value:new It},rain:{value:0},mist:{value:0},wet:{value:0},noiseTex:{value:wv()},dapple:{value:Tv()}},Fd={value:Il.texture},Xo=(i,t,e={},n={})=>new $e({vertexShader:i,fragmentShader:t,uniforms:{...Ll,...e},side:Mn,...n}),ji=(i,t,e,n)=>Xo(i,Pu(t),{...e,horizon:Fd},n),Ev=(i,t,e,n)=>Xo(i,Ro(t),e,n),Av=ji(Su,wu),Cv=ji(Tu,Eu),Od={},Pl={},Ai={},Rv={vans:[[0,0,1536,1024],[553,2,118,119]],cove:[[2,31,658,355],[667,14,565,366],[16,390,612,444],[679,391,533,460],[128,855,367,347],[547,854,692,350]],cottages:[[1,1,1022,509],[1,514,1022,506],[1,1026,1022,508],[396,1,621,509],[6,514,529,506],[4,1026,344,508],[155,642,223,175]],garden:[[1,1,620,624],[632,1,621,624],[0,636,628,616],[637,640,615,611]],wild:[[0,0,643,510],[654,0,638,510],[0,520,649,680],[653,519,640,689]],palms:[[0,0,694,1253],[697,0,557,1253]],trail:[[86,1,505,625],[743,1,387,625],[104,631,426,623],[667,631,555,623]],details:[[0,0,664,550],[791,0,324,554],[137,560,433,693],[746,567,387,687]],kittens:[[113,0,493,622],[663,0,520,622],[113,622,493,632],[663,622,520,632]],puddles:[[0,0,1254,555],[0,523,1254,731]],pond:[[64,0,520,411],[649,0,517,411],[26,420,585,389],[637,420,584,389],[49,811,531,443],[629,883,598,371]],coast:[[110,0,498,631],[651,4,525,633],[682,614,465,639]],birds:[[6,144,627,266],[660,0,594,418],[6,539,738,241],[660,410,594,443],[14,921,654,310],[672,850,581,404]],companions:[[8,5,744,1005],[805,94,712,910]],friends:[[100,0,514,665],[661,64,442,598]],extras:[[91,4,474,595],[656,80,490,519],[82,621,480,596],[670,634,524,599]],bunny:[[84,43,458,534],[590,93,626,412],[27,701,611,411],[657,711,540,391]]};zs=[1,.976,.953],Iv=[.982,.95,.92],Lv=new Do(1,1,1,1,.073),Dv=new wn(1,1,1).toNonIndexed();_r=new Map,Nv=Hu({scene:Qi,random:Bn,uniforms:Ll,shift:Bs,speed:1.3});Fv().catch(i=>{console.error(i),window.dispatchEvent(new CustomEvent("malibu-error",{detail:i}))})});var Dl=document.getElementById("arrival"),zv=Dl.querySelector("span"),Vd=Dl.querySelector("button");function Gd(i){console.error(i),zv.textContent=document.querySelector("canvas")?"The trail could not finish loading. Check your connection and try again.":"Open the walk in a browser with WebGL 2 and graphics acceleration enabled.",Vd.hidden=!1,Vd.onclick=()=>location.reload()}window.addEventListener("malibu-ready",()=>Dl.remove(),{once:!0});window.addEventListener("malibu-error",i=>Gd(i.detail),{once:!0});Promise.resolve().then(()=>(kd(),Ov)).catch(Gd);})();
