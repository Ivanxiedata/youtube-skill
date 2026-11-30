// Episode: Tasks in Gemini, told as a repair manual (Chat) vs a California garage (Task). You = the mascot (coral hoodie, amber mechanic's cap with a dusk-purple brim); Gemini = a robot with a teal screen for a head.
// Vertical 1080x1920. 25 shots (beats.md's 24; shot 24 split at the measured pause after "Subscribe," so none passes 5 s). Voice laid in at VOICE_AT (audio_mix.py): film time = voice time + .3.
// Every cut time below is a measured silence of vo.wav (voice seconds, TV), never typed by eye (L36, L53).
// Rules: no setLineDash; every stroke setting sits inside save/restore; no Math.random. Every text is 44 px or more and drawn at scale 1.0. Digits drawn: 1, 3, 6 (our example, 6 countries) and 60s.
const AMB='#FFC66E',TEAL='#2DB2AE',CREAM='#F8E9CC',INKC='#120A1C',RED='#E4493F',DARK='#1B1430',PANEL='#2A1F42',MINT='#BFF2EE',GREY='#8C8299',GREYL='#C9C0D6',DUSK='#2A1C46',CORAL='#FF6B5E',CHIPN='#3A3350';
const WARN=[];window.WARN=WARN;window.BOX=[];window.CARD=[];
function rec(x,s,X,Y,size,al,wf){const w=x.measureText(s).width;const x0=al=='left'?X:al=='center'?X-w/2:X-w,m=x.getTransform();
 const P=[[x0,Y-size*.42],[x0+w,Y-size*.42],[x0,Y+size*.42],[x0+w,Y+size*.42]].map(([a,b])=>[m.a*a+m.c*b+m.e,m.b*a+m.d*b+m.f]);
 window.BOX.push({s,l:Math.min(...P.map(p=>p[0])),r:Math.max(...P.map(p=>p[0])),t:Math.min(...P.map(p=>p[1])),b:Math.max(...P.map(p=>p[1])),a:x.globalAlpha,sz:size*Math.hypot(m.a,m.b)})}
function txt(x,s,X,Y,size,col,al='left',wt='900',a=1){if(a<=0)return;if(size<44)size=44;x.save();x.globalAlpha*=a;x.fillStyle=col;x.font=`${wt} ${size}px Arial`;x.textAlign=al;x.textBaseline='middle';x.fillText(s,X,Y);rec(x,s,X,Y,size,al);x.restore()}
function pill(x,X,Y,w,h,fill,a=1){x.save();x.globalAlpha*=a;x.fillStyle=fill;x.beginPath();x.roundRect(X-w/2,Y-h/2,w,h,h/2);x.fill();x.restore()}
function rr(x,l,t,w,h,r,fill,stroke,lw=3){x.save();x.beginPath();x.roundRect(l,t,w,h,r);if(fill){x.fillStyle=fill;x.fill()}if(stroke){x.strokeStyle=stroke;x.lineWidth=lw;x.stroke()}
 if(fill&&w>150&&h>60){const m=x.getTransform(),P=[[l,t],[l+w,t],[l,t+h],[l+w,t+h]].map(([a,b])=>[m.a*a+m.c*b+m.e,m.b*a+m.d*b+m.f]);window.CARD.push({l:Math.min(...P.map(p=>p[0])),r:Math.max(...P.map(p=>p[0])),t:Math.min(...P.map(p=>p[1])),b:Math.max(...P.map(p=>p[1])),a:x.globalAlpha})}x.restore()}
const fin=(t,a,d=.5)=>ease(seg(t,a,a+d));
function imp(x,s,X,Y,size,col,al='center',a=1){if(a<=0)return;x.save();x.globalAlpha*=a;x.font=`bold ${size}px Impact, "Arial Black", sans-serif`;x.textAlign=al;x.textBaseline='middle';x.lineJoin='round';x.lineWidth=size*.17;x.strokeStyle=INKC;x.strokeText(s,X,Y);x.fillStyle=col;x.fillText(s,X,Y);rec(x,s,X,Y,size,al);x.restore()}
function tw(x,s,size,wt='900'){x.save();x.font=`${wt} ${size}px Arial`;const w=x.measureText(s).width;x.restore();return w}
function impW(x,s,size){x.save();x.font=`bold ${size}px Impact, "Arial Black", sans-serif`;const w=x.measureText(s).width;x.restore();return w}
function mixC(a,b,u){const p=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));const A=p(a),B=p(b);u=clamp(u);return '#'+A.map((v,i)=>Math.round(lerp(v,B[i],u)).toString(16).padStart(2,'0')).join('')}
/* a card with TEXT: the box eases in on scale+alpha, the text only on alpha at scale 1.0 (L48) */
function boxIn(x,cx,cy,a,s0,drawBox,drawText){if(a<=0)return;x.save();x.globalAlpha*=a;const k=s0+(1-s0)*a;x.translate(cx,cy);x.scale(k,k);x.translate(-cx,-cy);drawBox();x.restore();x.save();x.globalAlpha*=a;drawText();x.restore()}
/* a label: dark pill with 1-3 lines at 44 px or more, kept inside x 112-878 unless o.free */
function lab(x,lines,cx,cy,size,col,o={}){if(typeof lines=='string')lines=[lines];const z=Math.max(44,size||44);
 const w=Math.max(...lines.map(s=>tw(x,s,z)))+52,lh=z*1.25,h=lh*lines.length+22;let X=cx;if(!o.free){X=clamp(cx,112+w/2,878-w/2)}
 if(w>766)WARN.push('lab too wide '+Math.round(w)+' '+lines.join('|'));
 const a=o.a===undefined?1:o.a;
 boxIn(x,X,cy,a,o.s0===undefined?.9:o.s0,()=>rr(x,X-w/2,cy-h/2,w,h,22,o.bg||'rgba(18,10,28,.92)',o.line||null,o.lw||4),
  ()=>lines.forEach((s,i)=>txt(x,s,X,cy-(lines.length-1)*lh/2+i*lh+2,z,Array.isArray(col)?col[i]:col,'center')));return {w,h,X,z}}

/* THE CLOCK: cut times of the 25 shots in VOICE seconds (measured silences of vo.wav, see progress.md), film = voice + VOICE_AT */
const VOICE_AT=.3;
const TV=[0,1.37,3.95,4.97,6.77,8.14,10.68,13.95,16.0,17.05,18.5,19.67,23.2,25.77,28.95,30.23,32.68,34.63,36.55,39.65,41.2,44.47,45.89,49.92,51.6];
const TS=TV.map((v,i)=>i?v+VOICE_AT:0);
const DUR=56.0;
const CF=TS.map(t=>Math.round(t*30)).concat([Math.round(DUR*30)]);
const ST=i=>CF[i]/30;
const VT=v=>v+VOICE_AT;

// ---------- the cast: the mascot with the mechanic's cap, the robot (Gemini), the mechanic ----------
const BL=[2.4,4.9,7.3,9.9,12.2,15.6,17.9,21.3,24.7,27.9,31.2,34.6,38.1,41.5,45.2,49.4,52.6,55.1];
function bodyT(x,p){x.translate(p.x,p.y);x.scale(p.s,p.s)}
function headT(x,p){bodyT(x,p);x.translate(p.headX||0,-HR-20+Math.sin(p.breath||0)*3+(p.headY||0));x.rotate(p.tilt||0)}
/* the amber mechanic's cap with a dusk-purple brim, in head-local units (head radius 96); f = face direction; its lower edge stays above the brows */
function cap(x,f=1){x.save();x.scale(f,1);x.lineJoin='round';x.lineWidth=5;x.strokeStyle=INKC;
 x.fillStyle=AMB;x.beginPath();x.moveTo(-92,-58);x.quadraticCurveTo(-84,-132,0,-132);x.quadraticCurveTo(84,-132,92,-58);x.quadraticCurveTo(0,-76,-92,-58);x.closePath();x.fill();x.stroke();
 x.fillStyle='#3B2A6B';x.beginPath();x.roundRect(30,-74,126,20,10);x.fill();x.stroke();
 x.fillStyle='#3B2A6B';x.beginPath();x.arc(0,-130,9,0,7);x.fill();x.stroke();x.restore()}
function mascot(x,t,cam,o){const s=o.s||.7,f=o.face||1,p={x:o.x,y:o.y!==undefined?o.y:standY(o.floor,s),s,face:f,breath:t*2,blink:blinkAt(t,BL),hands:o.hands||{},showH:o.showH||{},look:o.look===undefined?.4*f:o.look,lookY:o.lookY===undefined?.1:o.lookY,brow:o.brow===undefined?.2:o.brow,mouth:o.mouth===undefined?.5:o.mouth,mouthW:28,tilt:o.tilt||0,noLegs:!!o.noLegs};
 actor(x,'hero',HERO,p,cam);x.save();headT(x,p);cap(x,f);x.restore();return p}
const ROBOT={skin:'#187E86',cloth:'#4A4262',hood:'#383152',hand:'#C9C0D6',face:INK,leg:'#2C2A49',shoe:'#17141F',finger:INK};
const MECH={skin:'#F8E9CC',cloth:'#1F8F8C',hood:'#14625F',hand:'#F8E9CC',face:INK,leg:'#14625F',shoe:'#17141F',finger:INK};
const HP_T={frame:'#187E86',ear:'#0E4A50',s1:'#46D0CB',s2:TEAL,face:'#0B3A40'};
function robotHead(x,cx,cy,k,t=0,ph=0){x.save();x.translate(cx,cy);x.scale(k,k);const hp=HP_T;
 x.fillStyle=hp.ear;x.beginPath();x.roundRect(-114,-22,26,52,9);x.roundRect(88,-22,26,52,9);x.fill();
 rr(x,-98,-84,196,180,24,hp.frame,hp.ear,5);
 const g=x.createLinearGradient(0,-70,0,82);g.addColorStop(0,hp.s1);g.addColorStop(1,hp.s2);x.fillStyle=g;x.beginPath();x.roundRect(-84,-70,168,152,14);x.fill();
 const bl=blinkAt(t+ph,BL);x.fillStyle=hp.face;for(const sx of [-1,1]){x.beginPath();x.roundRect(sx*38-12,-26+(bl>.5?17:0),24,bl>.5?6:40,10);x.fill()}
 x.strokeStyle=hp.face;x.lineWidth=9;x.lineCap='round';x.beginPath();x.moveTo(-34,36);x.quadraticCurveTo(0,58,34,36);x.stroke();x.restore()}
function robot(x,t,cam,o){const s=o.s||.6,p=o.p||{x:o.x,y:o.y!==undefined?o.y:standY(o.floor,s),s,face:o.face||1,breath:t*2,noLegs:!!o.noLegs,hands:o.hands||{},showH:o.showH||{}};p.noFace=true;
 actor(x,o.id||'robot',ROBOT,p,cam);robotHead(x,p.x+(p.headX||0)*p.s,p.y+(-HR-20+Math.sin(p.breath||0)*3-4)*p.s,p.s*1.05,t,o.ph||0);return p}
function mechanic(x,t,cam,o){const s=o.s||.5,p={x:o.x,y:standY(o.floor,s),s,face:1,breath:t*2.3,blink:blinkAt(t,BL),hands:o.hands||{},showH:o.showH||{},look:.5,lookY:-.9,brow:.3,mouth:.4,mouthW:24};
 actor(x,'mech',MECH,p,cam);return p}
// the world position of a hand target, and the rig target for a world point (reach audited: at most about 195 units from the shoulder)
const toRig=(p,wx,wy)=>[(wx-p.x)/p.s,(wy-p.y)/p.s];
function reach(tag,r,sh){const d=Math.hypot(r[0]-sh[0],r[1]-sh[1]);if(d>195)WARN.push(tag+' reach '+Math.round(d));return d}
const SHL=[-73.5,34],SHR=[73.5,34];
// the arm comes up between a and b: from the default hand to the target
const armTo=(t,a,b,def,tgt)=>{const e=ease(seg(t,a,b));return [lerp(def[0],tgt[0],e),lerp(def[1],tgt[1],e)]};
const DEFR=[97.5,220],DEFL=[-97.5,220];

// ---------- the world ----------
function bgDusk(x,warm=.3,cx=489,cy=700){let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1F1636');g.addColorStop(1,'#2E1F4A');x.fillStyle=g;x.fillRect(-900,-600,W+1800,H+1200);
 g=x.createRadialGradient(cx,cy,60,cx,cy,1100);g.addColorStop(0,`rgba(255,196,130,${warm})`);g.addColorStop(1,'rgba(255,170,110,0)');x.fillStyle=g;x.fillRect(-900,-600,W+1800,H+1200);
 x.fillStyle='rgba(255,226,190,.07)';for(let i=0;i<7;i++)x.fillRect(-900,330+i*88,W+1800,4)}
function ground(x,y){x.fillStyle='#3B2F5C';x.fillRect(-900,y,W+1800,900);x.fillStyle='rgba(255,226,190,.35)';x.fillRect(-900,y,W+1800,5)}
function dim(x,a=.78){x.save();x.fillStyle=`rgba(12,6,20,${a})`;x.fillRect(-900,-600,W+1800,H+1200);x.restore()}
function chair(x,cx,seatY){x.save();x.fillStyle='#4A3E70';x.strokeStyle=INKC;x.lineWidth=5;x.lineJoin='round';
 x.beginPath();x.roundRect(cx-70,seatY-230,34,240,14);x.fill();x.stroke();x.beginPath();x.roundRect(cx-70,seatY,170,36,14);x.fill();x.stroke();
 x.fillStyle='#2C2A49';x.fillRect(cx-6,seatY+36,22,Math.max(20,1320-seatY-36));x.restore()}
function tickMark(x,cx,cy,r,a=1,col=TEAL){if(a<=0)return;x.save();x.globalAlpha*=a;x.fillStyle=col;x.strokeStyle=INKC;x.lineWidth=5;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.stroke();
 x.strokeStyle=INKC;x.lineWidth=r*.28;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(cx-r*.45,cy+r*.02);x.lineTo(cx-r*.1,cy+r*.38);x.lineTo(cx+r*.5,cy-r*.32);x.stroke();x.restore()}
function phone(x,l,t,w,h){rr(x,l,t,w,h,40,'#120A1C',CREAM,6);rr(x,l+14,t+14,w-28,h-28,28,'#241A3C',null);return {l:l+14,t:t+14,w:w-28,h:h-28}}
function tapRing(x,cx,cy,u){if(u<=0||u>=1)return;x.save();x.strokeStyle=CREAM;x.lineWidth=7;x.globalAlpha*=Math.sin(u*Math.PI);x.beginPath();x.arc(cx,cy,lerp(70,30,u),0,7);x.stroke();x.restore()}
/* the CHAT | TASK toggle: u 0 = CHAT lit, 1 = TASK lit (teal); the knob cross-fades between halves */
function toggle(x,cx,cy,w,h,u,fz=44,lockA=0){const l=cx-w/2;rr(x,l,cy-h/2,w,h,h/2,'#14101F',GREYL,5);
 const kw=w/2-8,kx=lerp(l+8,l+w/2,u);x.save();x.fillStyle=mixC(CREAM,TEAL,u);x.strokeStyle=INKC;x.lineWidth=4;x.beginPath();x.roundRect(kx,cy-h/2+8,kw,h-16,(h-16)/2);x.fill();x.stroke();x.restore();
 txt(x,'CHAT',l+w/4,cy+2,fz,mixC(DARK,CREAM,u),'center');txt(x,'TASK',l+w*.75-(lockA>0?w*.085:0),cy+2,fz,mixC(CREAM,DARK,u),'center')}
function padlock(x,cx,cy,k,open,drop,a=1){if(a<=0)return;x.save();x.globalAlpha*=a;x.translate(cx,cy+drop);x.rotate(drop*.004);x.scale(k,k);x.lineJoin='round';x.lineCap='round';
 x.strokeStyle=INKC;x.lineWidth=14;x.beginPath();x.arc(0,-36-open*14,28,Math.PI,0);x.lineTo(28,-36-open*14+(open>.1?0:26));x.stroke();
 x.strokeStyle=GREYL;x.lineWidth=8;x.beginPath();x.arc(0,-36-open*14,28,Math.PI,0);x.lineTo(28,-36-open*14+(open>.1?0:26));x.stroke();
 rr(x,-46,-34,92,76,14,AMB,INKC,6);x.fillStyle=INKC;x.beginPath();x.arc(0,-2,10,0,7);x.fill();x.fillRect(-4,0,8,18);x.restore()}
function wrench(x,cx,cy,len,rot){x.save();x.translate(cx,cy);x.rotate(rot);x.lineJoin='round';x.strokeStyle=INKC;x.lineWidth=5;x.fillStyle=GREYL;
 x.beginPath();x.roundRect(-len/2,-9,len,18,9);x.fill();x.stroke();
 x.beginPath();x.arc(len/2,0,24,0,7);x.fill();x.stroke();x.fillStyle=INKC;x.beginPath();x.moveTo(len/2+30,-9);x.lineTo(len/2+2,0);x.lineTo(len/2+30,9);x.closePath();x.fill();x.restore()}
function car(x,cx,by,w=440){const h=108,top=by-h;x.save();x.lineJoin='round';x.strokeStyle=INKC;x.lineWidth=6;
 x.fillStyle='#A59BB3';x.beginPath();x.moveTo(cx-w*.27,top);x.lineTo(cx-w*.16,top-82);x.lineTo(cx+w*.1,top-82);x.lineTo(cx+w*.25,top);x.closePath();x.fill();x.stroke();
 x.fillStyle='#CFE9EA';x.beginPath();x.moveTo(cx-w*.2,top-6);x.lineTo(cx-w*.13,top-68);x.lineTo(cx-w*.01,top-68);x.lineTo(cx-w*.01,top-6);x.closePath();x.fill();
 x.beginPath();x.moveTo(cx+w*.03,top-6);x.lineTo(cx+w*.03,top-68);x.lineTo(cx+w*.09,top-68);x.lineTo(cx+w*.19,top-6);x.closePath();x.fill();
 rr(x,cx-w/2,top,w,h,34,GREY,INKC,6);x.fillStyle=AMB;x.beginPath();x.roundRect(cx+w/2-34,top+22,26,20,8);x.fill();x.fillStyle='#D9962A';x.beginPath();x.roundRect(cx-w/2+8,top+22,18,20,8);x.fill();
 for(const wx of [cx-w*.3,cx+w*.3]){x.fillStyle='#17141F';x.beginPath();x.arc(wx,by,44,0,7);x.fill();x.stroke();x.fillStyle=GREYL;x.beginPath();x.arc(wx,by,19,0,7);x.fill()}x.restore()}
// the garage lift: an amber bar under the wheels on two posts to the floor
function lift(x,cx,w,platY,floorY){const l=cx-w/2-30;rr(x,l,platY,w+60,28,10,AMB,INKC,5);for(const px of [cx-w/2-8,cx+w/2-32])rr(x,px,platY+28,40,floorY-platY-28,8,'#D9962A',INKC,5)}
// an open book: pages l..r, cover edge amber; rows = 3 step rows drawn as little diagrams + lines, each eased by its own time
function bookOpen(x,cx,top,w,h,rows,t,tt){const l=cx-w/2;rr(x,l-14,top-12,w+28,h+28,26,AMB,INKC,6);rr(x,l,top,w/2-4,h,14,CREAM,INKC,4);rr(x,cx+4,top,w/2-4,h,14,CREAM,INKC,4);
 x.fillStyle='rgba(18,10,28,.25)';x.fillRect(cx-4,top+6,8,h-12);
 const icon=(k,X,Y,s)=>{x.save();x.translate(X,Y);x.scale(s,s);x.lineJoin='round';x.lineCap='round';x.strokeStyle=INKC;x.lineWidth=7;x.fillStyle=GREYL;
  if(k==0){x.beginPath();x.arc(0,0,34,0,7);x.fill();x.stroke();x.beginPath();x.moveTo(-14,0);x.lineTo(14,0);x.moveTo(0,-14);x.lineTo(0,14);x.stroke()}
  else if(k==1){x.beginPath();x.roundRect(-44,-9,88,18,9);x.fill();x.stroke();x.beginPath();x.arc(44,0,22,0,7);x.fill();x.stroke()}
  else{x.beginPath();x.roundRect(-46,-8,92,32,12);x.fill();x.stroke();x.beginPath();x.moveTo(-26,-8);x.lineTo(-14,-32);x.lineTo(14,-32);x.lineTo(28,-8);x.closePath();x.fill();x.stroke();for(const wx of [-26,28]){x.fillStyle=DARK;x.beginPath();x.arc(wx,24,13,0,7);x.fill()}}x.restore()};
 for(let i=0;i<3;i++){const a=fin(tt,rows[i],.5),Y=top+h*(.2+.3*i);if(a<=0)continue;x.save();x.globalAlpha*=a;icon(i,l+75,Y,.9);rr(x,l+150,Y-26,w/2-190,18,9,'#B9AFC9',null);rr(x,l+150,Y+8,(w/2-190)*.7,18,9,'#B9AFC9',null);x.restore()}
 const a4=fin(tt,rows[3]===undefined?rows[2]:rows[3],.5);if(a4>0){x.save();x.globalAlpha*=a4;icon(2,cx+w/4,top+h*.34,1.5);for(const k of [0,1,2])rr(x,cx+30,top+h*.6+k*52,w/2-70-(k==2?90:0),20,10,'#B9AFC9',null);x.restore()}}
// a thought-bubble cloud centred (cx,cy), w x h
function cloud(x,cx,cy,w,h,fill=CREAM){x.save();x.fillStyle=fill;x.strokeStyle=INKC;x.lineWidth=6;const bl=[[-.32,-.1,.3],[0,-.28,.34],[.3,-.1,.3],[.34,.14,.26],[0,.3,.34],[-.3,.14,.28]];
 for(const pass of [0,1]){for(const [a,b,r] of bl){x.beginPath();x.ellipse(cx+a*w,cy+b*h,r*w*.62,r*h*.8,0,0,7);if(pass==0)x.stroke();else x.fill()}}x.beginPath();x.ellipse(cx,cy,w*.4,h*.36,0,0,7);x.fill();x.restore()}
function charger(x,cx,cy,k=1){x.save();x.translate(cx,cy);x.scale(k,k);x.lineJoin='round';x.strokeStyle=INKC;x.lineWidth=6;
 x.fillStyle=GREYL;x.beginPath();x.roundRect(-52,-44,104,84,16);x.fill();x.stroke();x.fillStyle=CREAM;x.beginPath();x.roundRect(-20,-62,40,22,6);x.fill();x.stroke();
 x.fillStyle=TEAL;x.beginPath();x.roundRect(-26,-12,52,16,8);x.fill();x.strokeStyle=INKC;x.lineWidth=5;x.beginPath();x.moveTo(0,40);x.quadraticCurveTo(0,76,-44,70);x.stroke();x.restore()}

// ---------- the strip of OUR EXAMPLE: three chips and the meter (L34: a state changes with the drawing it counts) ----------
const CH_N={lines:[],tc:CREAM,fill:CHIPN,edge:GREYL,nc:CREAM},CH_Y={lines:['YOU'],tc:DARK,fill:CORAL,edge:INKC,nc:DARK},CH_G={lines:['GEMINI'],tc:DARK,fill:TEAL,edge:INKC,nc:DARK},
 CH_B={lines:['BUILT TO STOP FOR YOUR','YES OR PRE-APPROVAL'],tc:DARK,fill:AMB,edge:INKC,nc:DARK},CH_Q={lines:['YOUR YES'],tc:DARK,fill:TEAL,edge:INKC,nc:DARK};
function chip(x,top,name,nameW,s0,s1,u,h,a=1){const l=112,w=766,fill=mixC(s0.fill,s1.fill,u),edge=mixC(s0.edge,s1.edge,u),nc=mixC(s0.nc,s1.nc,u);
 boxIn(x,l+w/2,top+h/2,a,.94,()=>rr(x,l,top,w,h,26,fill,edge,5),()=>{imp(x,name,l+30,top+50,50,nc,'left');
  const nx=l+30+impW(x,name,50)+34;for(const [st,al] of [[s0,1-u],[s1,u]]){if(al<=0)continue;const lh=56;st.lines.forEach((s,i)=>{const wd=tw(x,s,44);if(nx+wd>l+w-16)WARN.push('state too wide '+s+' '+Math.round(nx+wd-l-w));
   txt(x,s,nx,top+h/2-(st.lines.length-1)*lh/2+i*lh+2,44,st.tc,'left','900',al*a)})}})}
const YN={comp:190,chk:300,pay:92};
// the meter: ticks = [[film time, value]...]; the number cross-fades over .5 s
function mval(t,ticks,init=0){let cur=init,prev=init,u=1;for(const [tk,v] of ticks){if(t>=tk){prev=cur;cur=v;u=seg(t,tk,tk+.5)}}return {prev,cur,u:ease(u)}}
function meter(x,l,top,mv,a=1){const w=380,h=262;boxIn(x,l+w/2,top+h/2,a,.94,()=>rr(x,l,top,w,h,26,'#1B1430',AMB,6),()=>{
  txt(x,'YOUR STEPS',l+w/2,top+42,44,CREAM,'center');
  if(mv.u<1)imp(x,String(mv.prev),l+w/2,top+136,128,AMB,'center',1-mv.u);imp(x,String(mv.cur),l+w/2,top+136,128,AMB,'center',mv.u);
  txt(x,'OUR EXAMPLE',l+w/2,top+222,44,AMB,'center')})}
// the strip's top block: label, charger, three chips. st = [[s0,s1,u],[..],[..]]; payTop and payH are set by the shot
function strip(x,T,o){const a=o.a===undefined?1:o.a;
 lab(x,'OUR EXAMPLE: 1 CHARGER',489,425,44,AMB,{});charger(x,489,528,.78);
 chip(x,600,'COMPARE',YN.comp,o.st[0][0],o.st[0][1],o.st[0][2],100,a);chip(x,716,'CHECK OUT',YN.chk,o.st[1][0],o.st[1][1],o.st[1][2],100,a);
 chip(x,o.payTop,'PAY',YN.pay,o.st[2][0],o.st[2][1],o.st[2][2],o.payH,a)}

// ---------- shot 1 (index 1): the Gemini app, the toggle flips to TASK, the robot starts ----------
function shot1(t,cam){const x=layer('board',cam),T=ST(1);bgDusk(x,.32,489,760);ground(x,1320);
 const ph=phone(x,150,490,460,820);const u=fin(t,T+.5,.6);
 lab(x,"GOOGLE'S AI APP",489,420,44,CREAM,{a:fin(t,T+.15,.5)});
 toggle(x,380,610,400,88,u);
 rr(x,190,720,380,220,24,'#3B2F5C',null);for(let i=0;i<3;i++)rr(x,214,752+i*58,300-i*40,22,11,'#6B5C98',null);
 const s=.62,rx=775,rp0=standY(1320,s),tg=toRig({x:rx,y:rp0,s},640,968+(Math.sin((t-T)*9)*14));reach('shot1',tg,SHL);
 const e=ease(seg(t,T+.3,T+.8)),hl=[lerp(DEFL[0],tg[0],e),lerp(DEFL[1],tg[1],e)];
 robot(x,t,cam,{x:rx,y:rp0,s,face:-1,hands:{l:hl},showH:{l:e>.25?1:0}});
 for(let i=0;i<3;i++){const q=.5+.5*Math.sin((t-T)*7-i*.9);x.fillStyle=TEAL;x.beginPath();x.arc(745+i*36,rp0-150-q*12,10,0,7);x.fill()}
 comp([['board',0]])}

// ---------- shot 2: a checkout page, the robot reaches for BUY and stops; WAITS on BUY ----------
function shot2(t,cam){const x=layer('board',cam),T=ST(2);bgDusk(x,.32,489,860);ground(x,1320);
 rr(x,112,470,470,660,26,CREAM,INKC,6);rr(x,140,500,414,56,18,'#B9AFC9',null);
 charger(x,215,650,.9);rr(x,300,614,230,20,10,'#B9AFC9',null);rr(x,300,650,170,20,10,'#B9AFC9',null);rr(x,140,740,414,24,12,'#D8CFE6',null);rr(x,140,790,414,24,12,'#D8CFE6',null);rr(x,140,840,300,24,12,'#D8CFE6',null);
 rr(x,200,960,300,96,48,DUSK,INKC,5);txt(x,'BUY',350,1010,52,CREAM,'center');
 const s=.8,rx=725,rp0=standY(1320,s),tg=toRig({x:rx,y:rp0,s},566,1000);reach('shot2',tg,SHL);
 const e=ease(seg(t,T+.05,T+.5)),hl=[lerp(DEFL[0],tg[0],e),lerp(DEFL[1],tg[1],e)];
 robot(x,t,cam,{x:rx,y:rp0,s,face:-1,hands:{l:hl},showH:{l:e>.25?1:0}});
 const a=fin(t,T+.4,.5);boxIn(x,470,930,a,.9,()=>{rr(x,375,893,190,74,37,AMB,INKC,5)},()=>txt(x,'WAITS',470,932,44,DARK,'center'));
 comp([['board',0]])}

// ---------- shot 3: the mascot holds his phone and taps the teal YES; a tick ----------
function shot3(t,cam){const x=layer('board',cam),T=ST(3);bgDusk(x,.34,489,820);ground(x,1470);
 const MX=290,MS=1.0,e=fin(t,T+.1,.5),tg=toRig({x:MX,y:standY(1470,MS),s:MS},530,905);reach('shot3',tg,SHR);
 const hr=[lerp(DEFR[0],tg[0],e),lerp(DEFR[1],tg[1],e)];
 const mp=mascot(x,t,cam,{x:MX,floor:1470,s:MS,hands:{r:hr},showH:{r:e>.25?1:0},look:.8,lookY:.2,brow:.4,mouth:.6});
 const pa=e;if(pa>0){x.save();x.globalAlpha*=1;const sc=phone(x,520,500,320,560);const press=Math.sin(Math.PI*seg(t,VT(5.4),VT(5.65)));
  x.save();x.translate(680,940);x.scale(1-.06*press,1-.06*press);rr(x,-110,-48,220,96,48,TEAL,INKC,5);x.restore();txt(x,'YES',680,942,52,DARK,'center');
  tapRing(x,680,940,seg(t,VT(5.25),VT(5.7)));tickMark(x,680,720,80,fin(t,VT(5.75),.45))}
 comp([['board',0]])}

// ---------- shots 4, 5: the toggle's TASK side with a padlock; the padlock opens and falls ----------
function bigToggle(x,t,T,lockOpen,lockDrop,lockA){bgDusk(x,.32,489,760);toggle(x,489,760,640,170,1,64,1);padlock(x,757,760,1.0,lockOpen,lockDrop,lockA)}
function shot4(t,cam){const x=layer('board',cam),T=ST(4);bigToggle(x,t,T,0,0,1);
 lab(x,['ONCE: PAID','SUBSCRIBERS ONLY'],489,1010,48,AMB,{a:fin(t,T+.2,.5)});comp([['board',0]])}
function shot5(t,cam){const x=layer('board',cam),T=ST(5);
 const o=ease(seg(t,VT(8.3),VT(8.7))),d=ease(seg(t,VT(8.75),VT(9.45)));bigToggle(x,t,T,o,d*420,1-seg(t,VT(9.2),VT(9.5)));
 const a=fin(t,VT(9.0),.5);
 lab(x,['ROLLING OUT FREE','IN 6 COUNTRIES'],489,1000,56,AMB,{a});
 lab(x,['U.S. · JAPAN · KOREA','CANADA · AUSTRALIA · INDIA'],489,1250,44,CREAM,{a});comp([['board',0]])}

// ---------- shot 6: the car on the lift, the mascot with a wrench ----------
function garage(x,t,carBy=860){bgDusk(x,.32,489,860);ground(x,1320);car(x,560,carBy);lift(x,560,440,carBy+46,1320)}
function shot6(t,cam){const x=layer('board',cam),T=ST(6);garage(x,t);
 const MX=200,MS=.7,e=fin(t,T+.3,.6),tg=toRig({x:MX,y:standY(1320,MS),s:MS},300,930);reach('shot6',tg,SHR);const hr=[lerp(DEFR[0],tg[0],e),lerp(DEFR[1],tg[1],e)];
 const mp=mascot(x,t,cam,{x:MX,floor:1320,s:MS,hands:{r:hr},showH:{r:e>.25?1:0},look:.8,lookY:-.2,brow:.4,mouth:.6});
 if(e>.25){const hw=h2w(mp,'r');wrench(x,hw[0]+34,hw[1]-40,110,-1.0)}
 comp([['board',0]])}

// ---------- shots 7, 8: BEFORE, the repair manual; the mascot under the car with the manual beside him ----------
function shot7(t,cam){const x=layer('board',cam),T=ST(7);bgDusk(x,.34,489,800);
 lab(x,'REPAIR MANUAL',489,430,56,AMB,{});
 bookOpen(x,489,500,700,620,[VT(14.5),VT(14.95),VT(15.4),VT(15.7)],t,t);comp([['board',0]])}
function shot8(t,cam){const x=layer('board',cam),T=ST(8);garage(x,t);
 // the mascot lies on his back under the car, head to the left, wrench held up
 const s=.5,ox=488,oy=1264;x.save();x.translate(ox,oy);x.rotate(-Math.PI/2);
 const e=ease(seg(t,T+.1,.5)),hr=[lerp(DEFR[0],185,e),lerp(DEFR[1],38,e)];reach('shot8',hr,SHR);
 const mp=mascot(x,t,cam,{x:0,y:0,s,noLegs:false,hands:{r:hr},showH:{r:e>.25?1:0},look:.9,lookY:-.2,brow:.4,mouth:.3});x.restore();
 wrench(x,508,1160,90,-Math.PI/2+.25);
 // the manual open beside him on a stand
 rr(x,185,1130,16,190,6,'#4A3E70',INKC,4);bookOpen(x,193,980,150,130,[0,0,0,0],t,99);
 lab(x,'YOU DO EVERY STEP',489,1415,44,AMB,{a:fin(t,T+.2,.5)});comp([['board',0]])}

// ---------- shot 9: Chat: the phone, the toggle on CHAT, an answer ----------
function shot9(t,cam){const x=layer('board',cam),T=ST(9);bgDusk(x,.32,489,860);
 lab(x,'CHAT: GEMINI ANSWERS',489,430,44,CREAM,{});phone(x,229,500,520,880);
 toggle(x,489,610,440,88,0);
 const a=fin(t,T+.2,.5);boxIn(x,489,830,a,.9,()=>{rr(x,270,700,440,260,28,CREAM,INKC,5);x.fillStyle=CREAM;x.beginPath();x.moveTo(300,958);x.lineTo(270,1010);x.lineTo(360,958);x.closePath();x.fill()},
  ()=>{for(let i=0;i<4;i++)rr(x,306,740+i*52,330-(i==3?140:0)-(i%2)*30,22,11,'#B9AFC9',null)});
 rr(x,270,1250,440,80,40,'#3B2F5C',GREYL,4);
 comp([['board',0]])}

// ---------- shots 10, 11: the strip of OUR EXAMPLE with the mascot ----------
const SU=(a,b,c)=>[a,b,c];
function stripFigure(x,t,cam,T,o){ground(x,1470);const mp=mascot(x,t,cam,{x:790,floor:1470,s:.5,face:-1,hands:{l:o.hl},showH:{l:o.hl[0]<-120?1:0},look:-.8,lookY:.3,brow:.4,mouth:.5});return mp}
function myPhone(x,t,tapAt,ringAt){const p=phone(x,540,1120,180,300);const press=0;pill(x,630,1330,140,66,TEAL);txt(x,'YES',630,1332,44,DARK,'center');
 for(const r of ringAt)tapRing(x,630,1330,seg(t,r,r+.45));return p}
function shot10(t,cam){const x=layer('board',cam),T=ST(10);bgDusk(x,.32,489,760);
 const a=fin(t,T+.15,.5);lab(x,'OUR EXAMPLE: 1 CHARGER',489,425,44,AMB,{});charger(x,489,528,.78);
 for(const [nm,top,nw] of [['COMPARE',600,YN.comp],['CHECK OUT',716,YN.chk],['PAY',832,YN.pay]])chip(x,top,nm,nw,CH_N,CH_N,0,100,a);
 meter(x,112,1160,mval(t,[]),a);ground(x,1470);
 mascot(x,t,cam,{x:790,floor:1470,s:.5,face:-1,look:-.8,lookY:.3,brow:.4,mouth:.5});
 comp([['board',0]])}
const T_CMP=19.83,T_CHK=20.49,T_PAY=21.73;
function shot11(t,cam){const x=layer('board',cam),T=ST(11);bgDusk(x,.32,489,760);
 const u1=fin(t,VT(T_CMP),.5),u2=fin(t,VT(T_CHK),.5),u3=fin(t,VT(T_PAY),.5);
 lab(x,'OUR EXAMPLE: 1 CHARGER',489,425,44,AMB,{});charger(x,489,528,.78);
 chip(x,600,'COMPARE',YN.comp,CH_N,CH_Y,u1,100);chip(x,716,'CHECK OUT',YN.chk,CH_N,CH_Y,u2,100);chip(x,832,'PAY',YN.pay,CH_N,CH_Y,u3,100);
 meter(x,112,1160,mval(t,[[VT(T_CMP),1],[VT(T_CHK),2],[VT(T_PAY),3]]));ground(x,1470);
 const tgt=[toRig({x:790,y:standY(1470,.5),s:.5},720,1285)];reach('shot11',tgt[0],SHL);
 const mp=mascot(x,t,cam,{x:790,floor:1470,s:.5,face:-1,hands:{l:tgt[0]},showH:{l:1},look:-.8,lookY:.3,brow:.4,mouth:.5});
 phone(x,540,1120,180,300);pill(x,630,1330,140,66,'#6B5C98');txt(x,'YES',630,1332,44,'#241A3C','center','900',0);
 for(const r of [T_CMP,T_CHK,T_PAY])tapRing(x,630,1330,seg(t,VT(r)-.2,VT(r)+.25));
 comp([['board',0]])}

// ---------- shots 12, 13: NOW, the California garage; the phone rings ----------
function shot12(t,cam){const x=layer('board',cam),T=ST(12);garage(x,t);
 // the waiting room: a chair, a small table, the mascot sitting
 chair(x,225,1160);mascot(x,t,cam,{x:195,y:1085,s:.75,noLegs:true,look:.8,lookY:.1,brow:.2,mouth:.4});rr(x,110,1200,200,22,'#4A3E70',INKC,4);rr(x,120,1222,180,98,10,'#3B2F5C',INKC,4);rr(x,140,1180,80,30,6,CREAM,INKC,3);
 const s=.5,mx=600,e=ease(seg(t,T+.2,T+.7)),tg=toRig({x:mx,y:standY(1320,s),s},640,1000);reach('shot12',tg,SHR);
 const hr=[lerp(DEFR[0],tg[0],e)+Math.sin((t-T)*8)*6*e,lerp(DEFR[1],tg[1],e)+Math.cos((t-T)*8)*6*e];
 const mp=mechanic(x,t,cam,{x:mx,floor:1320,s,hands:{r:hr},showH:{r:e>.25?1:0}});
 if(e>.25){const hw=h2w(mp,'r');wrench(x,hw[0]+12,hw[1]-46,90,-1.3)}
 comp([['board',0]])}
function shot13(t,cam){const x=layer('board',cam),T=ST(13);bgDusk(x,.34,489,820);ground(x,1470);
 const MX=290,MS=.8,e=fin(t,T+.1,.5),tg=toRig({x:MX,y:standY(1470,MS),s:MS},450,1030);reach('shot13',tg,SHR);const hr=[lerp(DEFR[0],tg[0],e),lerp(DEFR[1],tg[1],e)];
 const mp=mascot(x,t,cam,{x:MX,floor:1470,s:MS,hands:{r:hr},showH:{r:e>.25?1:0},look:.8,lookY:-.2,brow:.4,mouth:.4});
 const hw=h2w(mp,'r');if(e>.25){phone(x,hw[0]-10,hw[1]-170,120,200)}
 const ca=fin(t,VT(26.1),.5);boxIn(x,489,500,ca,.9,()=>{rr(x,119,420,740,170,26,CREAM,INKC,6)},()=>{txt(x,'GARAGE: EXTRA WORK,',489,478,44,DARK,'center');txt(x,'MORE COST. OK?',489,538,44,DARK,'center')});
 lab(x,'MUST CONTACT YOU FIRST',489,680,44,AMB,{a:fin(t,VT(26.6),.5)});
 const ba=fin(t,VT(27.6),.5);boxIn(x,650,860,ba,.9,()=>{rr(x,440,800,420,110,34,CREAM,INKC,5);x.fillStyle=CREAM;x.beginPath();x.moveTo(490,908);x.lineTo(450,960);x.lineTo(550,908);x.closePath();x.fill()},()=>txt(x,'O.K., GO AHEAD',650,858,44,DARK,'center'));
 comp([['board',0]])}

// ---------- shot 14: Flip to Task ----------
function shot14(t,cam){const x=layer('board',cam),T=ST(14);bgDusk(x,.32,489,860);
 phone(x,229,500,520,880);const u=fin(t,T+.35,.6);toggle(x,489,610,440,88,u);
 rr(x,270,700,440,200,28,'#3B2F5C',null);for(let i=0;i<3;i++)rr(x,300,735+i*52,300-i*50,22,11,'#6B5C98',null);
 const q=fin(t,T+.9,.35);robotHead(x,489,1100,.8,t,0);
 comp([['board',0]])}

// ---------- shot 15: Task: Gemini compares, gets the checkout ready (meter stays 0) ----------
function shot15(t,cam){const x=layer('board',cam),T=ST(15);bgDusk(x,.32,489,760);
 const u1=fin(t,VT(30.5),.5),u2=fin(t,VT(31.5),.5),na=fin(t,VT(31.55),.5);
 lab(x,'OUR EXAMPLE: 1 CHARGER',489,425,44,AMB,{});charger(x,489,528,.78);
 chip(x,600,'COMPARE',YN.comp,CH_N,CH_G,u1,100);chip(x,716,'CHECK OUT',YN.chk,CH_N,CH_G,u2,100);
 lab(x,['GOOGLE PAY CHECKOUT:','U.S. FOR NOW'],489,905,44,CREAM,{a:na});
 chip(x,980,'PAY',YN.pay,CH_N,CH_N,0,100);
 meter(x,112,1160,mval(t,[]));ground(x,1470);
 const s=.5,rx=790,rp0=standY(1470,s);laptopTiny(x,555,1330);
 const tg=toRig({x:rx,y:rp0,s},700+Math.sin((t-T)*10)*8,1290);reach('shot15',tg,SHL);
 robot(x,t,cam,{x:rx,y:rp0,s,face:-1,hands:{l:tg},showH:{l:1}});
 comp([['board',0]])}
function laptopTiny(x,l,t){rr(x,l,t-70,150,100,10,'#14101F',GREYL,4);rr(x,l+8,t-62,134,84,6,TEAL,null);rr(x,l-14,t+34,178,18,9,'#4A3E70',INKC,3)}

// ---------- shot 16: you'd think it decides to pay: the robot pressing BUY alone, crossed out ----------
function shot16(t,cam){const x=layer('board',cam),T=ST(16);bgDusk(x,.34,489,820);ground(x,1470);
 const MS=.8,MX=270;mascot(x,t,cam,{x:MX,floor:1470,s:MS,look:.6,lookY:-.4,brow:.6,mouth:.2});
 const a=fin(t,T+.15,.55);
 boxIn(x,600,690,a,.9,()=>{cloud(x,600,690,720,420);for(const [cx,cy,r] of [[430,990,22],[390,1050,14]]){x.save();x.fillStyle=CREAM;x.strokeStyle=INKC;x.lineWidth=5;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.stroke();x.restore()}},()=>{});
 if(a>.6){x.save();const rq={x:520,y:640,s:.5},rg=toRig(rq,625,700);reach('shot16',rg,SHR);const rp=robot(x,t,cam,{x:520,y:640,s:.5,noLegs:true,hands:{r:rg},showH:{r:1}});
  rr(x,630,660,170,76,38,DUSK,INKC,5);txt(x,'BUY',715,700,44,CREAM,'center');
  x.strokeStyle=INKC;x.lineWidth=22;x.lineCap='round';x.beginPath();x.moveTo(400,520);x.lineTo(800,860);x.moveTo(800,520);x.lineTo(400,860);x.stroke();
  x.strokeStyle=AMB;x.lineWidth=11;x.beginPath();x.moveTo(400,520);x.lineTo(800,860);x.moveTo(800,520);x.lineTo(400,860);x.stroke();x.restore()}
 comp([['board',0]])}

// ---------- shots 17, 18: PAY turns amber, then the mascot taps YES and PAY turns teal ----------
function shot17(t,cam){const x=layer('board',cam),T=ST(17);bgDusk(x,.32,489,760);
 const ub=fin(t,VT(35.15),.6);
 lab(x,'OUR EXAMPLE: 1 CHARGER',489,425,44,AMB,{});charger(x,489,528,.78);
 chip(x,600,'COMPARE',YN.comp,CH_G,CH_G,0,100);chip(x,716,'CHECK OUT',YN.chk,CH_G,CH_G,0,100);
 chip(x,832,'PAY',YN.pay,CH_N,CH_B,ub,lerp(100,146,ub));
 lab(x,'GOOGLE SAYS',489,1042,44,AMB,{a:fin(t,VT(35.15),.5)});
 meter(x,112,1160,mval(t,[]));ground(x,1470);
 const s=.5,rx=790,rp0=standY(1470,s);rr(x,520,1262,170,76,38,DUSK,INKC,5);txt(x,'BUY',605,1302,44,CREAM,'center');
 const tg=toRig({x:rx,y:rp0,s},712,1290);reach('shot17',tg,SHL);
 robot(x,t,cam,{x:rx,y:rp0,s,face:-1,hands:{l:tg},showH:{l:1}});
 const pa=fin(t,T+.5,.5);x.save();x.globalAlpha*=pa;x.fillStyle=AMB;x.strokeStyle=INKC;x.lineWidth=4;for(const px of [572,610]){x.beginPath();x.roundRect(px,1180,22,52,6);x.fill();x.stroke()}x.restore();
 comp([['board',0]])}
function shot18(t,cam){const x=layer('board',cam),T=ST(18);bgDusk(x,.32,489,760);
 const uq=fin(t,VT(37.3),.5),ga=fin(t,VT(37.55),.5);
 lab(x,'OUR EXAMPLE: 1 CHARGER',489,425,44,AMB,{});charger(x,489,528,.78);
 chip(x,600,'COMPARE',YN.comp,CH_G,CH_G,0,100);chip(x,716,'CHECK OUT',YN.chk,CH_G,CH_G,0,100);
 const ph=lerp(146,100,uq);chip(x,832,'PAY',YN.pay,CH_B,CH_Q,uq,ph);
 lab(x,['PRE-APPROVAL = YOUR YES,','GIVEN AHEAD'],489,1010,44,CREAM,{a:ga});
 meter(x,112,1160,mval(t,[[VT(37.3),1]]));ground(x,1470);
 const tg=toRig({x:790,y:standY(1470,.5),s:.5},720,1285);reach('shot18',tg,SHL);
 mascot(x,t,cam,{x:790,floor:1470,s:.5,face:-1,hands:{l:tg},showH:{l:1},look:-.8,lookY:.3,brow:.4,mouth:.5});
 phone(x,540,1120,180,300);pill(x,630,1330,140,66,TEAL);txt(x,'YES',630,1332,44,DARK,'center');tapRing(x,630,1330,seg(t,VT(37.1),VT(37.55)));
 tickMark(x,690,1190,30,fin(t,VT(37.4),.45));
 comp([['board',0]])}

// ---------- shot 19: WHAT WE LEARNED, with the two states of OUR EXAMPLE (the same as shots 11 and 18) ----------
function mini(x,l,top,title,sts,n,h=345){rr(x,l,top,766,h,26,'rgba(27,20,48,.97)',AMB,6);imp(x,title,l+30,top+52,52,CREAM,'left');
 const ws=[200,200,290];let cx=l+30;sts.forEach((s,i)=>{rr(x,cx,top+98,ws[i],84,22,s.fill,INKC,4);txt(x,s.lines[0],cx+ws[i]/2,top+142,44,s.tc,'center');cx+=ws[i]+14});
 txt(x,'YOUR STEPS',l+30,top+222,44,CREAM,'left');imp(x,String(n),l+30+tw(x,'YOUR STEPS',44)+54,top+222,76,AMB,'left');txt(x,'OUR EXAMPLE',l+30,top+288,44,AMB,'left')}
function shot19(t,cam){const x=layer('board',cam),T=ST(19);bgDusk(x,.3,489,760);dim(x,.35);
 const S='WHAT WE LEARNED',fs=64,w=impW(x,S,fs)+100;rr(x,489-w/2,420,w,124,42,PANEL,AMB,7);imp(x,S,489,484,fs,AMB);
 mini(x,112,590,'CHAT = MANUAL',[CH_Y,CH_Y,CH_Y],3);mini(x,112,960,'TASK = GARAGE',[CH_G,CH_G,CH_Q],1);
 comp([['board',0]])}

// ---------- shots 20-22: the takeaway card, growing line by line ----------
function takeaway(x,t,T,n){bgDusk(x,.3,489,760);dim(x,.62);
 const cx=489,w=766,top=470,hh=[0,335,405,715][n];rr(x,cx-w/2,top,w,hh,40,'rgba(27,20,48,.97)',AMB,7);
 const fit=(s,sz,mw)=>Math.min(sz,sz*mw/impW(x,s,sz));
 const f1=Math.min(fit('CHAT: THE MANUAL,',78,690),fit('3 STEPS YOURS',78,690));
 imp(x,'CHAT: THE MANUAL,',cx,top+80,f1,CREAM);imp(x,'3 STEPS YOURS',cx,top+80+f1*1.1,f1,CREAM);txt(x,'OUR EXAMPLE',cx,top+80+f1*1.1+66,44,AMB,'center');
 const g=top+80+f1*1.1+130;
 if(n>=2){const a=n==2?fin(t,VT(44.6),.5):1;x.fillStyle='rgba(248,233,204,.25)';x.fillRect(cx-w/2+40,g-34,w-80,3);imp(x,'TASK: THE GARAGE',cx,g+52,fit('TASK: THE GARAGE',86,690),AMB,'center',a)}
 if(n>=3){const a=fin(t,VT(46.0),.5),f3=Math.min(fit('BUILT FOR 1 YES',86,690),fit('BEFORE PAYING',86,690));
  imp(x,'BUILT FOR 1 YES',cx,g+150,f3,AMB,'center',a);imp(x,'BEFORE PAYING',cx,g+150+f3*1.1,f3,AMB,'center',a);
  txt(x,'OUR EXAMPLE',cx,g+150+f3*1.1+66,44,AMB,'center','900',a);txt(x,'· GOOGLE SAYS',cx,g+150+f3*1.1+124,44,AMB,'center','900',a)}}
function shot20(t,cam){const x=layer('board',cam),T=ST(20);takeaway(x,t,T,1);comp([['board',0]])}
function shot21(t,cam){const x=layer('board',cam),T=ST(21);takeaway(x,t,T,2);comp([['board',0]])}
function shot22(t,cam){const x=layer('board',cam),T=ST(22);takeaway(x,t,T,3);comp([['board',0]])}

// ---------- shots 23, 24: the ask ----------
function shot23(t,cam){const x=layer('board',cam),T=ST(23);bgDusk(x,.35,489,760);
 const w=ease(seg(t,T+.15,T+.7)),wv=Math.sin((t-T)*9);const tg=toRig({x:489,y:standY(1090,.9),s:.9},489+170*.9,standY(1090,.9)-30*.9+0);const hr=[lerp(DEFR[0],170+wv*12*w,w),lerp(DEFR[1],-30+wv*36*w,w)];
 ground(x,1090);mascot(x,t,cam,{x:489,floor:1090,s:.9,hands:{r:hr},showH:{r:w>.3?1:0},look:.05,lookY:0,brow:.45,mouth:.95});
 comp([['board',0]])}
function shot24(t,cam){const x=layer('board',cam),T=ST(24);bgDusk(x,.35,489,760);
 const wv=Math.sin((t-T)*9),hr=[170+wv*12,-30+wv*36];
 ground(x,1090);mascot(x,t,cam,{x:489,floor:1090,s:.9,hands:{r:hr},showH:{r:1},look:.05,lookY:0,brow:.45,mouth:.95});
 comp([['board',0]])}
function buttons(t,T,subAt,comAt){const x=ctx;x.setTransform(1,0,0,1,0,0);
 const c=fin(t,subAt,.55),pulse=1+.03*Math.sin((t-subAt)*7);
 if(c>0){x.save();x.translate(489,1265);const sc=lerp(.7,1,c)*pulse;x.scale(sc,sc);x.globalAlpha=c;x.fillStyle=INKC;x.beginPath();x.roundRect(-330,-90,660,180,90);x.fill();pill(x,0,0,640,160,RED);x.fillStyle=CREAM;x.beginPath();x.moveTo(-250,-40);x.lineTo(-250,40);x.lineTo(-186,0);x.closePath();x.fill();
  x.globalAlpha=1;x.restore();x.save();x.globalAlpha=c;txt(x,'Subscribe',539,1270,84,CREAM,'center','800');x.restore()}
 const cc=fin(t,comAt,.55),pu=1+.03*Math.sin((t-comAt)*7);
 if(cc>0){const S='COMMENT',fs=56,w2=tw(x,S,fs)+210,h=140;x.save();x.translate(489,1440);const k=lerp(.7,1,cc)*pu;x.scale(k,k);x.globalAlpha=cc;
  x.lineJoin='round';x.fillStyle=AMB;x.strokeStyle=INKC;x.lineWidth=8;x.beginPath();x.roundRect(-w2/2,-h/2,w2,h,h/2);x.fill();x.stroke();
  const ix=-w2/2+80;x.fillStyle=DARK;x.beginPath();x.roundRect(ix-38,-30,76,52,16);x.fill();x.beginPath();x.moveTo(ix-14,20);x.lineTo(ix-26,44);x.lineTo(ix+8,20);x.closePath();x.fill();x.fillStyle=AMB;for(const dx of [-18,0,18]){x.beginPath();x.arc(ix+dx,-4,5,0,7);x.fill()}
  x.restore();x.save();x.globalAlpha=cc;txt(x,S,489+60,1444,fs,DARK,'center');x.restore()}}

// ---------- the title card (shot 0): until the measured pause after "Tasks in Gemini," ----------
function sticker(x,fs){x.font=`bold ${fs}px Impact, "Arial Black", sans-serif`;const sw=x.measureText('IN 60 SECONDS').width+70;
 x.fillStyle=INKC;x.beginPath();x.roundRect(-sw/2-10,-fs*.74,sw+20,fs*1.48,30);x.fill();x.fillStyle=RED;x.beginPath();x.roundRect(-sw/2,-fs*.64,sw,fs*1.28,22);x.fill();
 x.fillStyle='#FFF6E6';x.textBaseline='middle';x.textAlign='left';x.fillText('IN 60 SECONDS',-sw/2+35,fs*.06)}
function drawTitle(t){const x=ctx;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.filter='none';x.globalCompositeOperation='source-over';
 let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#120C22');g.addColorStop(.5,'#2A1C46');g.addColorStop(.58,'#56305E');g.addColorStop(1,'#170F2B');x.fillStyle=g;x.fillRect(0,0,W,H);
 g=x.createRadialGradient(489,820,60,489,820,980);g.addColorStop(0,'rgba(255,196,120,.55)');g.addColorStop(.4,'rgba(238,110,104,.28)');g.addColorStop(1,'rgba(228,90,110,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
 x.save();x.translate(489,H/2);const z=1+.03*Math.min(1,t/ST(1));x.scale(z,z);x.translate(-489,-H/2);
 x.textAlign='center';x.textBaseline='alphabetic';x.lineJoin='round';
 const font=q=>`bold ${q}px Impact, "Arial Black", sans-serif`;
 const put=(s,X,Y,q,col)=>{x.font=font(q);x.lineWidth=q*.17;x.strokeStyle=INKC;x.strokeText(s,X,Y);x.fillStyle=col;x.fillText(s,X,Y)};
 x.font=font(100);const s1=100*700/x.measureText('TASKS IN').width,s2=100*700/x.measureText('GEMINI').width,s0=100*500/x.measureText('LEARN').width,sz=Math.min(s1,s2,250);
 const y0=560;put('LEARN',489,y0,Math.min(110,s0),CREAM);put('TASKS IN',489,y0+sz*.9,sz,AMB);put('GEMINI',489,y0+sz*.9+sz*.96,sz,AMB);
 x.save();x.translate(489,1390);x.rotate(-.035);sticker(x,96);x.restore();
 x.restore();
 g=x.createRadialGradient(W/2,H/2,H*.5,W/2,H/2,H*1.1);g.addColorStop(0,'rgba(12,6,20,0)');g.addColorStop(1,'rgba(12,6,20,.4)');x.fillStyle=g;x.fillRect(0,0,W,H)}

// ---------- overlays in screen space: the corner tag (every frame, inside the safe area), the tab and its note ----------
function tag(){const x=ctx;x.setTransform(1,0,0,1,0,0);x.save();x.font='800 44px Arial';const S='Tasks in Gemini',tw_=x.measureText(S).width,dw=x.measureText(' ·').width;const L0=60,w=26+tw_+dw+18+130+22,cy=134;
 if(L0+w>918)WARN.push('tag too wide '+(L0+w));
 pill(x,L0+w/2,cy,w,68,'rgba(27,20,48,.92)');txt(x,S,L0+26,cy+2,44,AMB,'left','800');txt(x,' ·',L0+26+tw_,cy+2,44,CREAM,'left','800');pill(x,L0+26+tw_+dw+18+65,cy,130,56,AMB);txt(x,'60s',L0+26+tw_+dw+18+65,cy+2,44,DARK,'center','800');x.restore()}
function tab(lab_,col,note){const x=ctx;x.setTransform(1,0,0,1,0,0);x.save();x.font='900 44px Arial';const w=x.measureText(lab_).width+60;x.restore();const cy=242,L0=60;
 pill(x,L0+w/2,cy,w,66,col);txt(x,lab_,L0+w/2,cy+2,44,DARK,'center','900');
 if(note){x.save();x.font='900 44px Arial';const nw=x.measureText(note).width+52;x.restore();const nx=L0+w+16+nw/2;if(L0+w+16+nw>918)WARN.push('tab note too wide');pill(x,nx,cy,nw,66,'rgba(18,10,28,.92)');txt(x,note,nx,cy+2,44,CREAM,'center','900')}}
function overlay(t,sh){ctx.setTransform(1,0,0,1,0,0);
 if(sh==23)buttons(t,ST(23),VT(50.5),1e9);
 if(sh==24)buttons(t,ST(24),-9,VT(52.1))}

// ---------- cameras: a linear push on the whole board ----------
const push=(a=1,b=1.1)=>u=>({x:540,y:960,z:lerp(a,b,u),b:[0,0,0]});
const CAM=[()=>({})].concat(Array.from({length:24},()=>push(1,1.1)));
const SHOTS=[null,shot1,shot2,shot3,shot4,shot5,shot6,shot7,shot8,shot9,shot10,shot11,shot12,shot13,shot14,shot15,shot16,shot17,shot18,shot19,shot20,shot21,shot22,shot23,shot24];
FILM={dur:DUR,cuts:CF,fadeIn:0,fadeOut:0,
 cam(s,u,t){return CAM[s](u,t)},
 draw(t,cam,s){const o=t+1e-6;window.BOX.length=0;window.CARD.length=0;
  if(!s)drawTitle(o);else{SHOTS[s](o,cam);overlay(o,s)}
  tag();
  if(s>=7&&s<=11)tab('BEFORE',AMB,null);if(s>=12&&s<=18)tab('NOW',TEAL,s<=13?'IN CALIFORNIA':null);
  const fo=seg(o,DUR-.45,DUR-.03);if(fo>0)fadeTo(ctx,fo)},
 plants(){return {}}};
// ---------- sound events (the mix is in audio_mix.py): a brush on every cut, pops on cards and labels ----------
const CUTL=[1,4,7,9,12,14,16,19,23];
for(let i=1;i<CF.length-1;i++)say(ST(i),CUTL.includes(i)?'cutL':'cut');
for(const t of [ST(1)+.15,ST(2)+.4,ST(3)+.1,VT(5.4),ST(4)+.2,VT(9.0),ST(7)+.3,ST(8)+.2,ST(9)+.2,ST(10)+.15,VT(T_CMP),VT(T_CHK),VT(T_PAY),VT(26.1),VT(26.6),VT(27.6),VT(30.5),VT(31.5),ST(16)+.15,VT(35.15),VT(37.3),VT(37.55),ST(19)+.15,VT(44.6),VT(46.0),VT(50.5),VT(52.1)])say(t,'tick');
say(VT(8.3),'stamp');
for(const t of [ST(1)+.5,ST(5)+.4,ST(14)+.35])say(t,'slide');
