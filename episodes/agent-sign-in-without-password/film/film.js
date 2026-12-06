// Episode: 1Password in ChatGPT, told as a doorman who keeps your key. You = the mascot (coral hoodie); the dog walker = your AI at a login (teal jacket, a dog on a lead); the doorman has an amber cap; the AI = a robot with a teal screen for a head.
// Vertical 1080x1920. 22 shots (beats.md's 21 rows; row 21 is split at the pause after "Want more?"). Voice laid in at VOICE_AT (audio_mix.py): film time = voice time + .3.
// Every cut time below is a measured silence of vo.wav (or the nearest energy dip inside a line) + .3, never typed by hand; see the cut table in the fix round notes.
// Rules: no setLineDash; every stroke setting sits inside save/restore; no Math.random; text is 44 px or more and drawn at scale 1.0; no globalAlpha on figures or multi-part props.
// Colours: docs/brand.md's palette only (dusk purples DEEP/PANEL, amber, red, off-white, outline ink, teal) and alpha of those; the engine's own mascot colours.
const AMB='#FFC66E',TEAL='#2DB2AE',CREAM='#F8E9CC',INKC='#120A1C',RED='#E4493F',PANEL='#2A1C46',DEEP='#120C22';
const CA=a=>`rgba(248,233,204,${a})`,DA=a=>`rgba(18,12,34,${a})`,IA=a=>`rgba(18,10,28,${a})`,AA=a=>`rgba(255,198,110,${a})`,TA=a=>`rgba(45,178,174,${a})`;
const DARKP=IA(.92),LINEL=CA(.6);
const WARN=[];window.WARN=WARN;const BOXES=[];window.BOXES=BOXES;const REACH=[];window.REACH=REACH;let CUR=0;
function reg(x,k,l,t,w,h,a=1){if(a<.05)return;const m=x.getTransform();BOXES.push({k,s:CUR,l:m.a*l+m.e,t:m.d*t+m.f,r:m.a*(l+w)+m.e,b:m.d*(t+h)+m.f})}
function txt(x,s,X,Y,size,col,al='left',wt='900',a=1){if(a<=0||!s)return;if(size<44)size=44;x.save();x.globalAlpha*=a;x.fillStyle=col;x.font=`${wt} ${size}px Arial`;x.textAlign=al;x.textBaseline='middle';x.fillText(s,X,Y);
 const w=x.measureText(s).width;reg(x,'T:'+s,al=='center'?X-w/2:al=='right'?X-w:X,Y-size*.4,w,size*.8,x.globalAlpha);x.restore()}
function pill(x,X,Y,w,h,fill,a=1){x.save();x.globalAlpha*=a;x.fillStyle=fill;x.beginPath();x.roundRect(X-w/2,Y-h/2,w,h,h/2);x.fill();reg(x,'P',X-w/2,Y-h/2,w,h,x.globalAlpha);x.restore()}
function rr(x,l,t,w,h,r,fill,stroke,lw=3){x.save();x.beginPath();x.roundRect(l,t,w,h,r);if(fill){x.fillStyle=fill;x.fill()}if(stroke){x.strokeStyle=stroke;x.lineWidth=lw;x.stroke()}if(w>=250&&h>=90)reg(x,'C',l,t,w,h,x.globalAlpha);x.restore()}
const fin=(t,a,d=.5)=>ease(seg(t,a,a+d));
function imp(x,s,X,Y,size,col,al='center',a=1){if(a<=0)return;x.save();x.globalAlpha*=a;x.font=`bold ${size}px Impact, "Arial Black", sans-serif`;x.textAlign=al;x.textBaseline='middle';x.lineJoin='round';x.lineWidth=size*.17;x.strokeStyle=INKC;x.strokeText(s,X,Y);x.fillStyle=col;x.fillText(s,X,Y);
 const w=x.measureText(s).width;reg(x,'T:'+s,al=='center'?X-w/2:al=='right'?X-w:X,Y-size*.4,w,size*.8,x.globalAlpha);x.restore()}
function tw(x,s,size,wt='900'){x.save();x.font=`${wt} ${size}px Arial`;const w=x.measureText(s).width;x.restore();return w}
function impW(x,s,size){x.save();x.font=`bold ${size}px Impact, "Arial Black", sans-serif`;const w=x.measureText(s).width;x.restore();return w}
/* a card with TEXT: the box eases in on scale+alpha, the text only on alpha at scale 1.0 (L48) */
function boxIn(x,cx,cy,a,s0,drawBox,drawText){if(a<=0)return;x.save();x.globalAlpha*=a;const k=s0+(1-s0)*a;x.translate(cx,cy);x.scale(k,k);x.translate(-cx,-cy);drawBox();x.restore();x.save();x.globalAlpha*=a;drawText();x.restore()}
/* a label: dark pill with 1-3 lines at 44 px or more, kept inside x 112-878 */
function lab(x,lines,cx,cy,size,col,o={}){if(typeof lines=='string')lines=[lines];const z=Math.max(44,size||44);
 const w=Math.max(...lines.map(s=>tw(x,s,z)))+52,lh=z*1.25,h=lh*lines.length+22;let X=cx;if(!o.free){X=clamp(cx,112+w/2,878-w/2)}
 if(w>766)WARN.push('lab too wide '+Math.round(w)+' '+lines.join('|'));
 const a=o.a===undefined?1:o.a;
 boxIn(x,X,cy,a,o.s0===undefined?.9:o.s0,()=>rr(x,X-w/2,cy-h/2,w,h,22,o.bg||DARKP,o.line||null,o.lw||4),
  ()=>lines.forEach((s,i)=>txt(x,s,X,cy-(lines.length-1)*lh/2+i*lh+2,z,Array.isArray(col)?col[i]:col,'center')));return {w,h,X,z}}

function bgDusk(x,warm=.3,cx=489,cy=700){let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,DEEP);g.addColorStop(1,PANEL);x.fillStyle=g;x.fillRect(-900,-600,W+1800,H+1200);
 g=x.createRadialGradient(cx,cy,60,cx,cy,1100);g.addColorStop(0,AA(warm));g.addColorStop(1,AA(0));x.fillStyle=g;x.fillRect(-900,-600,W+1800,H+1200);
 x.fillStyle=CA(.07);for(let i=0;i<7;i++)x.fillRect(-900,330+i*88,W+1800,4)}
function ground(x,y){x.fillStyle=PANEL;x.fillRect(-900,y,W+1800,900);x.fillStyle=IA(.4);x.fillRect(-900,y,W+1800,900);x.fillStyle=CA(.35);x.fillRect(-900,y,W+1800,5)}
function dim(x,a=.78){x.save();x.fillStyle=IA(a);x.fillRect(-900,-600,W+1800,H+1200);x.restore()}
function tickMark(x,cx,cy,r,a=1,col=TEAL){if(a<=0)return;x.save();x.globalAlpha*=a;x.fillStyle=col;x.strokeStyle=INKC;x.lineWidth=5;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.stroke();
 x.strokeStyle=INKC;x.lineWidth=r*.28;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(cx-r*.45,cy+r*.02);x.lineTo(cx-r*.1,cy+r*.38);x.lineTo(cx+r*.5,cy-r*.32);x.stroke();x.restore()}
function padlock(x,cx,cy,k=1,col=CA(.7)){x.save();x.translate(cx,cy);x.scale(k,k);x.strokeStyle=col;x.lineWidth=12;x.lineCap='round';x.beginPath();x.arc(0,-14,24,Math.PI,0);x.lineTo(24,0);x.moveTo(-24,-14);x.lineTo(-24,0);x.stroke();
 rr(x,-38,-2,76,60,12,PANEL,INKC,5);rr(x,-38,-2,76,60,12,CA(.3),null);x.fillStyle=INKC;x.beginPath();x.arc(0,24,8,0,7);x.fill();x.fillRect(-3,24,6,18);x.restore()}
function tapRing(x,cx,cy,u){if(u<=0||u>=1)return;x.save();x.strokeStyle=CREAM;x.lineWidth=7;x.globalAlpha*=Math.sin(u*Math.PI);x.beginPath();x.arc(cx,cy,lerp(40,22,u),0,7);x.stroke();x.restore()}
function arm(p,side,world,e,name){const rest=side=='r'?[97.5,220]:[-97.5,220],sh=side=='r'?[73.5,34]:[-73.5,34],tg=w2l(p,world);
 REACH.push({s:CUR,name,side,d:Math.round(Math.hypot(tg[0]-sh[0],tg[1]-sh[1]))});return [lerp(rest[0],tg[0],e),lerp(rest[1],tg[1],e)]}
function bubble(x,cx,cy,w,h,tx,ty,lines,a=1){x.save();x.globalAlpha*=a;x.fillStyle=CREAM;x.strokeStyle=INKC;x.lineWidth=5;x.lineJoin='round';x.beginPath();x.roundRect(cx-w/2,cy-h/2,w,h,28);x.fill();x.stroke();
 x.beginPath();x.moveTo(tx-26,cy+h/2-2);x.lineTo(tx+8,ty);x.lineTo(tx+26,cy+h/2-2);x.closePath();x.fill();x.stroke();x.fillRect(tx-22,cy+h/2-8,46,10);reg(x,'C',cx-w/2,cy-h/2,w,h,x.globalAlpha);x.restore();
 lines.forEach((s,i)=>txt(x,s,cx,cy-(lines.length-1)*28+i*56+2,44,INKC,'center','900',a))}

/* THE CLOCK: cut times of the 22 shots (film seconds) = measured silences of vo.wav (or the nearest energy dip inside a line) + .3 */
const VOICE_AT=.3;
const TS=[0,2.86,5.82,7.564,9.565,13.202,15.49,16.55,18.023,20.08,21.26,24.779,27.23,29.136,30.55,32.37,33.9,36.195,37.91,41.33,46.566,48.225];
const DUR=53.05;
const CF=TS.map(t=>Math.round(t*30)).concat([Math.round(DUR*30)]);
const ST=i=>CF[i]/30;
// shot index (beats.md row): 0 title (1), 1 robot at the login + vault (2), 2 phone prompt (3), 3 you'd think (4), 4 OpenAI says (5), 5 dog walker (6), 6 run home (7), 7 hand a key (8),
// 8 before in AI apps (9), 9 typed it (10), 10 pasted it (11), 11 doorman keeps the key (12), 12 opens after your yes (13), 13 after your yes: APPROVE (14), 14 fills the login (15),
// 15 out of the AI's view (16), 16 up to thirty days (17), 17 what we learned (18), 18 takeaway line one (19), 19 takeaway line two (20), 20 Want more?, 21 Subscribe (21)
const PLACE='TAPAADDDAACLLPAAAKKKSS';   // a cut inside one place gets the light brush (cut2); a change of place the full one (cut)

// ---------- the cast ----------
const BL=[2.4,4.9,7.3,9.9,12.2,15.6,17.9,21.3,24.7,27.9,31.2,34.6,38.1,41.5,45.2,49.4];
const SKIN=CREAM;
const DOORMAN={skin:SKIN,cloth:PANEL,hood:AMB,hand:SKIN,face:INKC,leg:PANEL,shoe:INKC,finger:INKC};
const WALKER={skin:SKIN,cloth:TEAL,hood:TEAL,hand:SKIN,face:INKC,leg:PANEL,shoe:INKC,finger:INKC};
function bodyT(x,p){x.translate(p.x,p.y);x.scale(p.s,p.s)}
function headT(x,p){bodyT(x,p);x.translate(p.headX||0,-HR-20+Math.sin(p.breath||0)*3+(p.headY||0));x.rotate(p.tilt||0)}
function mpose(t,o){const s=o.s||.7;return {x:o.x,y:o.y!==undefined?o.y:standY(o.floor,s),s,face:o.face||1,breath:t*2,blink:blinkAt(t,BL),hands:o.hands||{},showH:o.showH||{},look:o.look===undefined?.4:o.look,lookY:o.lookY===undefined?.1:o.lookY,brow:o.brow===undefined?.2:o.brow,mouth:o.mouth===undefined?.5:o.mouth,mouthW:28,tilt:o.tilt||0,noLegs:!!o.noLegs}}
const FACES=[];window.FACES=FACES;
function faceReg(x,p){const m=x.getTransform(),cx=p.x+(p.headX||0)*p.s,cy=p.y+(-HR-20)*p.s,r=HR*p.s;FACES.push({s:CUR,l:m.a*(cx-r)+m.e,t:m.d*(cy-r)+m.f,r:m.a*(cx+r)+m.e,b:m.d*(cy+r)+m.f})}
function mdraw(x,p,cam){actor(x,'hero',HERO,p,cam);faceReg(x,p);return p}
function cdraw(x,id,ch,p,cam){actor(x,id,ch,p,cam);faceReg(x,p);return p}
/* the doorman's amber cap: drawn on top of the head, above the brows; band in the outline ink */
function capDraw(x,p){x.save();headT(x,p);x.lineJoin='round';x.lineWidth=5;x.strokeStyle=INKC;x.fillStyle=AMB;
 x.beginPath();x.moveTo(-90,-48);x.quadraticCurveTo(-96,-150,0,-152);x.quadraticCurveTo(96,-150,90,-48);x.closePath();x.fill();x.stroke();
 x.fillStyle=INKC;x.beginPath();x.roundRect(-104,-62,208,20,10);x.fill();x.stroke();x.restore()}
const HP_T={frame:CREAM,ear:INKC,s1:TEAL,s2:TEAL,face:INKC};
const ROBOT={skin:TEAL,cloth:CREAM,hood:TEAL,hand:CREAM,face:INKC,leg:PANEL,shoe:INKC,finger:INKC};
/* the AI's screen: mode 'eyes' (default), 'pause' (a pause sign), 'closed' (a closed eye), 'open' (a wide open eye looking aside) */
function robotFace(x,mode,look,t,ph,al){if(al<=0)return;const hp=HP_T;x.save();x.globalAlpha*=al;x.fillStyle=hp.face;x.strokeStyle=hp.face;x.lineCap='round';
 if(mode=='pause'){x.beginPath();x.roundRect(-34,-30,24,70,8);x.roundRect(10,-30,24,70,8);x.fill()}
 else if(mode=='closed'){x.lineWidth=10;for(const sx of [-1,1]){x.beginPath();x.arc(sx*38,-8,20,.12*Math.PI,.88*Math.PI);x.stroke()}x.lineWidth=9;x.beginPath();x.moveTo(-26,44);x.quadraticCurveTo(0,52,26,44);x.stroke()}
 else if(mode=='open'){for(const sx of [-1,1]){x.fillStyle=CREAM;x.beginPath();x.ellipse(sx*40,-10,27,38,0,0,7);x.fill();x.strokeStyle=hp.face;x.lineWidth=6;x.stroke();x.fillStyle=hp.face;x.beginPath();x.arc(sx*40+look*12,2,13,0,7);x.fill()}
  x.lineWidth=9;x.beginPath();x.moveTo(-26,46);x.quadraticCurveTo(0,60,26,46);x.stroke()}
 else{const bl=blinkAt(t+ph,BL);for(const sx of [-1,1]){x.beginPath();x.roundRect(sx*38-12,-26+(bl>.5?17:0),24,bl>.5?6:40,10);x.fill()}
  x.lineWidth=9;x.beginPath();x.moveTo(-34,36);x.quadraticCurveTo(0,58,34,36);x.stroke()}
 x.restore()}
/* the AI's screen: mode2/mix cross-fade the face */
function robotHead(x,cx,cy,k,t=0,ph=0,mode='eyes',look=0,mode2=null,mix=0){x.save();x.translate(cx,cy);x.scale(k,k);const hp=HP_T;
 x.fillStyle=hp.ear;x.beginPath();x.roundRect(-114,-22,26,52,9);x.roundRect(88,-22,26,52,9);x.fill();
 rr(x,-98,-84,196,180,24,hp.frame,hp.ear,5);
 x.fillStyle=TEAL;x.beginPath();x.roundRect(-84,-70,168,152,14);x.fill();
 robotFace(x,mode,look,t,ph,1-mix);if(mode2&&mix>0)robotFace(x,mode2,look,t,ph,mix);
 x.restore()}
function robot(x,t,cam,o){const s=o.s||.6,p={x:o.x,y:o.y!==undefined?o.y:standY(o.floor,s),s,face:o.face||1,breath:t*2,noLegs:!!o.noLegs,hands:o.hands||{},showH:o.showH||{}};p.noFace=true;
 actor(x,o.id||'robot',ROBOT,p,cam);robotHead(x,p.x+(p.headX||0)*p.s,p.y+(-HR-20+Math.sin(p.breath||0)*3-4)*p.s,p.s*1.05,t,o.ph||0,o.mode||'eyes',o.look||0,o.mode2||null,o.mix||0);return p}

// ---------- props ----------
function bgLobby(x,warm=.3){bgDusk(x,warm,489,760)}
/* the key ring is a multi-part prop (ink strokes under amber strokes): never faded, only scaled in (M4) */
function keyRing(x,cx,cy,k=1){if(k<=.02)return;x.save();x.translate(cx,cy);x.scale(k,k);x.lineJoin='round';x.lineCap='round';
 x.strokeStyle=INKC;x.lineWidth=13;x.beginPath();x.arc(0,0,24,0,7);x.stroke();x.strokeStyle=AMB;x.lineWidth=7;x.beginPath();x.arc(0,0,24,0,7);x.stroke();
 x.strokeStyle=INKC;x.lineWidth=15;x.beginPath();x.moveTo(20,16);x.lineTo(78,52);x.stroke();x.beginPath();x.moveTo(62,43);x.lineTo(54,64);x.moveTo(76,51);x.lineTo(70,70);x.stroke();
 x.strokeStyle=AMB;x.lineWidth=8;x.beginPath();x.moveTo(20,16);x.lineTo(78,52);x.stroke();x.beginPath();x.moveTo(62,43);x.lineTo(54,64);x.moveTo(76,51);x.lineTo(70,70);x.stroke();x.restore()}
/* 1Password's key icon: a teal disc with a key hole */
function pwKey(x,cx,cy,k=1,a=1){if(a<=0)return;x.save();x.globalAlpha*=a;x.translate(cx,cy);x.scale(k,k);x.fillStyle=TEAL;x.strokeStyle=INKC;x.lineWidth=6;x.beginPath();x.arc(0,0,40,0,7);x.fill();x.stroke();
 x.fillStyle=INKC;x.beginPath();x.arc(0,-8,13,0,7);x.fill();x.beginPath();x.moveTo(-8,0);x.lineTo(8,0);x.lineTo(12,26);x.lineTo(-12,26);x.closePath();x.fill();x.restore()}
function dog(x,cx,gy,k,t,o={}){x.save();x.translate(cx,gy);x.scale(k*(o.dir||1),k);const sw=o.walk?Math.sin(t*13):0,fur=CREAM,dk=AMB;x.lineJoin='round';x.lineCap='round';x.lineWidth=5;x.strokeStyle=INKC;
 x.strokeStyle=INKC;x.lineWidth=16;x.beginPath();x.moveTo(-58,-70);x.quadraticCurveTo(-84,-100,-80+sw*4,-120);x.stroke();x.strokeStyle=fur;x.lineWidth=9;x.stroke();
 for(const [lx,ph] of [[-40,0],[-22,Math.PI],[34,Math.PI],[52,0]]){const dx=o.walk?Math.sin(t*13+ph)*14:0;x.fillStyle=dk;x.beginPath();x.roundRect(lx-9+dx,-44,18,44,8);x.fill();x.stroke()}
 x.fillStyle=fur;x.beginPath();x.ellipse(0,-68,64,34,0,0,7);x.fill();x.stroke();
 x.beginPath();x.arc(66,-98,28,0,7);x.fill();x.stroke();x.fillStyle=dk;x.beginPath();x.ellipse(88,-90,16,12,0,0,7);x.fill();x.stroke();
 x.beginPath();x.ellipse(52,-112,11,22,.3,0,7);x.fill();x.stroke();x.fillStyle=INKC;x.beginPath();x.arc(70,-104,5,0,7);x.fill();
 x.strokeStyle=TEAL;x.lineWidth=9;x.beginPath();x.moveTo(44,-86);x.lineTo(54,-72);x.stroke();x.restore()}
function lead(x,hx,hy,tx,ty){x.save();x.strokeStyle=CREAM;x.lineWidth=6;x.lineCap='round';x.beginPath();x.moveTo(hx,hy);x.quadraticCurveTo((hx+tx)/2,Math.max(hy,ty)+26,tx,ty);x.stroke();x.restore()}
function door(x,l,t,w,h,open,o={}){x.save();
 rr(x,l-16,t-16,w+32,h+16,12,CA(.3),INKC,5);
 x.fillStyle=DEEP;x.fillRect(l,t,w,h);if(open>0){x.fillStyle=AA(open*.75);x.fillRect(l,t,w,h)}
 const wl=w*(1-.84*open);x.strokeStyle=INKC;x.lineWidth=5;x.beginPath();x.moveTo(l,t);x.lineTo(l+wl,t+22*open);x.lineTo(l+wl,t+h-22*open);x.lineTo(l,t+h);x.closePath();x.fillStyle=PANEL;x.fill();x.fillStyle=CA(.22);x.fill();x.stroke();
 x.fillStyle=AMB;x.beginPath();x.arc(l+wl-26,t+h*.52,10,0,7);x.fill();
 x.restore();if(o.lock!==undefined&&o.lock>0)padlock(x,l+w/2,t+h*.42,1.1)}
function building(x,l,t,w,h,label){rr(x,l,t,w,h,14,DEEP,LINEL,5);
 for(let r=0;r<3;r++)for(let c=0;c<2;c++){x.fillStyle=(r+c)%2?CA(.14):CA(.26);x.fillRect(l+22+c*((w-44)/2),t+110+r*120,(w-44)/2-14,80)}
 txt(x,label,l+w/2,t+50,44,CREAM,'center')}
function clockFace(x,cx,cy,r,t){x.save();x.fillStyle=CREAM;x.strokeStyle=INKC;x.lineWidth=6;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.stroke();x.lineCap='round';x.lineWidth=7;
 x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(t*9)*r*.72,cy+Math.sin(t*9)*r*.72);x.stroke();x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(t*.75)*r*.45,cy+Math.sin(t*.75)*r*.45);x.stroke();x.restore()}
// a popped label: pill sized from the rendered text
function popPill(x,s,cx,cy,fill,col,a=1,h=66){const w=tw(x,s,44)+56;boxIn(x,cx,cy,a,.9,()=>pill(x,cx,cy,w,h,fill),()=>txt(x,s,cx,cy+2,44,col,'center'));return w}

// ---------- the airline sign-in form (OUR EXAMPLE) ----------
function field(x,l,t,w,h,label,f,dots,col=CREAM,a=1){rr(x,l,t,w,h,14,DEEP,LINEL,4);txt(x,label,l+20,t+h/2+2,44,CREAM,'left');const lw=tw(x,label,44);
 if(!dots){if(f>0){x.save();x.fillStyle=TEAL;x.beginPath();x.roundRect(l+lw+50,t+h/2-9,Math.max(18,(w-lw-86)*f),18,9);x.fill();x.restore()}}
 else{const n=Math.round(8*f);x.save();x.fillStyle=col;for(let i=0;i<n;i++){x.beginPath();x.arc(l+lw+54+i*24,t+h/2,9,0,7);x.fill()}x.restore()}}
function form(x,l,t,o={}){const w=o.w||754;rr(x,l,t,w,o.compact?140:330,26,PANEL,CREAM,6);
 txt(x,'OUR EXAMPLE:',l+w/2,t+46,44,AMB,'center');txt(x,'YOUR AIRLINE LOGIN',l+w/2,t+100,44,CREAM,'center');
 if(!o.compact){field(x,l+36,t+150,w-72,62,'EMAIL',o.em||0,false);field(x,l+36,t+232,w-72,62,'PASSWORD',o.pw||0,true,o.pwCol||CREAM)}}

// ---------- the meter "YOUR PASSWORD IN THE AI'S CHAT" ----------
function meter(x,l,top,fill,ans,o={}){const w=o.w||754,mini=!!o.mini,h=mini?190:250;rr(x,l,top,w,h,24,DA(.97),AMB,5);
 txt(x,'YOUR PASSWORD IN',l+28,top+(mini?38:44),44,AMB,'left');txt(x,"THE AI'S CHAT",l+28,top+(mini?90:98),44,AMB,'left');
 const bl=l+28,bw=w-56-150,bt=top+(mini?124:158),bh=mini?50:56;x.save();x.fillStyle=INKC;x.beginPath();x.roundRect(bl,bt,bw,bh,16);x.fill();x.strokeStyle=LINEL;x.lineWidth=4;x.stroke();
 if(fill>0){x.fillStyle=AMB;x.beginPath();x.roundRect(bl+4,bt+4,Math.max(24,(bw-8)*fill),bh-8,12);x.fill()}x.restore();
 const yes=ans=='YES';if(o.a===undefined||o.a>0)txt(x,ans,l+w-28-60,bt+bh/2+2,56,yes?AMB:TEAL,'center','900',o.a===undefined?1:o.a);return {l,top,w,h}}

// ---------- shot 0: the title card (until the measured pause after "Chat G P T" inside line 1) ----------
function sticker(x,fs){x.font=`bold ${fs}px Impact, "Arial Black", sans-serif`;const sw=x.measureText('IN 60 SECONDS').width+70;
 x.fillStyle=INKC;x.beginPath();x.roundRect(-sw/2-10,-fs*.74,sw+20,fs*1.48,30);x.fill();x.fillStyle=RED;x.beginPath();x.roundRect(-sw/2,-fs*.64,sw,fs*1.28,22);x.fill();
 x.fillStyle=CREAM;x.textBaseline='middle';x.textAlign='left';x.fillText('IN 60 SECONDS',-sw/2+35,fs*.06)}
function drawTitle(t){const x=ctx;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.filter='none';x.globalCompositeOperation='source-over';
 let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,DEEP);g.addColorStop(.55,PANEL);g.addColorStop(1,DEEP);x.fillStyle=g;x.fillRect(0,0,W,H);
 g=x.createRadialGradient(489,860,60,489,860,980);g.addColorStop(0,AA(.5));g.addColorStop(.4,AA(.2));g.addColorStop(1,AA(0));x.fillStyle=g;x.fillRect(0,0,W,H);
 x.save();x.translate(489,H/2);const z=1+.05*Math.min(1,t/ST(1));x.scale(z,z);x.translate(-489,-H/2);
 x.textAlign='center';x.textBaseline='alphabetic';x.lineJoin='round';
 const font=q=>`bold ${q}px Impact, "Arial Black", sans-serif`;
 const put=(s,X,Y,q,col)=>{x.font=font(q);x.lineWidth=q*.17;x.strokeStyle=INKC;x.strokeText(s,X,Y);x.fillStyle=col;x.fillText(s,X,Y);const m=x.getTransform(),w=x.measureText(s).width;BOXES.push({k:'T:'+s,s:0,l:m.a*(X-w/2)+m.e,t:m.d*(Y-q*.75)+m.f,r:m.a*(X+w/2)+m.e,b:m.d*Y+m.f})};
 x.font=font(100);const w1=x.measureText('1PASSWORD').width,w2=x.measureText('IN CHATGPT').width;const q=Math.min(100*740/w1,100*740/w2,250);
 const yL=700,y1=yL+q*.95+30,y2=y1+q*.98;put('LEARN',489,yL,96,CREAM);put('1PASSWORD',489,y1,q,AMB);put('IN CHATGPT',489,y2,q,AMB);
 x.save();x.translate(489,y2+q*.45+150);x.rotate(-.035);sticker(x,96);x.restore();
 x.restore();
 g=x.createRadialGradient(W/2,H/2,H*.5,W/2,H/2,H*1.1);g.addColorStop(0,IA(0));g.addColorStop(1,IA(.4));x.fillStyle=g;x.fillRect(0,0,W,H)}

// ---------- shot 1: the AI at the airline login; the vault of saved logins; a slow push ----------
function shot1(t,cam){const x=layer('board',cam);bgDusk(x,.32,489,760);
 form(x,112,360);
 robot(x,t,cam,{x:260,floor:1290,s:.55});
 rr(x,520,880,358,300,26,TEAL,INKC,6);txt(x,'1PASSWORD:',699,940,44,INKC,'center');txt(x,'YOUR SAVED',699,1000,44,INKC,'center');txt(x,'LOGINS',699,1060,44,INKC,'center');
 lab(x,'YOUR AI: CHATGPT',300,1385,44,CREAM,{});
 comp([['board',0]])}

// ---------- the phone with the 1Password prompt ----------
const PW_=520,PH_=500;
function phone(x,l,t,o={}){const ap=o.ap||0,tp=o.tap||0;rr(x,l,t,PW_,PH_,44,DEEP,CREAM,8);
 txt(x,'1PASSWORD',l+PW_/2,t+52,44,AMB,'center');txt(x,'CHATGPT WANTS',l+PW_/2,t+122,44,CREAM,'center');txt(x,'TO SIGN IN',l+PW_/2,t+176,44,CREAM,'center');
 const aw=tw(x,'AIRLINE LOGIN',44)+56;pill(x,l+PW_/2,t+256,aw,64,CA(.16));txt(x,'AIRLINE LOGIN',l+PW_/2,t+258,44,CREAM,'center');
 // APPROVE turns teal by a cross-fade: the grey pill stays, the teal one rises over it (no colour blend in code)
 x.save();x.translate(l+PW_/2,t+350);const k=1-.06*tp;x.scale(k,k);pill(x,0,0,420,76,CA(.3));pill(x,0,0,420,76,TEAL,ap);txt(x,'APPROVE',0,2,44,CREAM,'center','900',1-ap);txt(x,'APPROVE',0,2,44,INKC,'center','900',ap);x.restore();
 pill(x,l+PW_/2,t+442,420,76,CA(.3));txt(x,'DENY',l+PW_/2,t+444,44,CREAM,'center')}
// the mascot holding the phone: his hand is on the phone's lower left edge
function holder(x,t,cam,o){const s=o.s,floor=o.floor,px=o.x,p=mpose(t,{x:px,floor,s,look:.8,lookY:-.1,brow:.4,mouth:.4}),l=o.l,pt=o.pt;
 const e=fin(t,o.T+.1,.4),tgt=[l+10,pt+PH_-110];p.hands={r:arm(p,'r',tgt,e,o.name)};p.showH={r:e>.25};mdraw(x,p,cam);return {p,e}}

// ---------- shot 2: the phone asks; the AI waits at the login until APPROVE turns teal ----------
function shot2(t,cam){const x=layer('board',cam),T=ST(2);bgDusk(x,.32,489,760);
 rr(x,112,360,754,330,26,DA(.6),CA(.35),5);
 const ap=fin(t,T+.95,.5);
 const rb=robot(x,t,cam,{x:300,floor:660,s:.42,mode:ap>.5?'eyes':'pause'});
 rr(x,520,500,250,140,16,PANEL,CREAM,5);rr(x,545,530,200,22,8,CA(.55),null);rr(x,545,576,200,22,8,CA(.55),null);
 ground(x,1450);
 const s=.7,mx=205,l=358;
 const py=standY(1450,s)+40*s-(PH_-110);
 holder(x,t,cam,{s,floor:1450,x:mx,l,pt:py,T,name:'shot2 phone'});
 phone(x,l,py,{ap});
 comp([['board',0]])}

// ---------- shots 3, 4: the AI holds out an open hand; "YOUR PASSWORD?"; then OpenAI's claim ----------
function youd(x,t,cam,T,o){bgDusk(x,.32,489,900);const rs=.6,fl=1150;ground(x,fl);
 const e=fin(t,T+.15,.4),rp={x:270,y:standY(fl,rs),s:rs,face:1,breath:t*2,hands:{},showH:{},noFace:true};
 rp.hands.r=arm(rp,'r',[270+200*rs,rp.y+40*rs],e,o.name);rp.showH.r=e>.25;
 actor(x,'robot',ROBOT,rp,cam);robotHead(x,rp.x,rp.y+(-HR-24)*rs,rs*1.05,t,0,'eyes',0,'closed',o.cp||0);
 const mp=mpose(t,{x:700,floor:fl,s:rs,face:-1,look:-.8,lookY:0,brow:.3,mouth:.2});mdraw(x,mp,cam);
 const cp=o.cp||0,hx=270+200*rs,hy=rp.y+40*rs;
 bubble(x,489,610,580,110,hx,hy-34,['YOUR PASSWORD?'],1-.55*cp);
 if(cp>0){x.save();x.globalAlpha*=cp;x.strokeStyle=CA(.55);x.lineWidth=16;x.lineCap='round';x.beginPath();x.moveTo(230,572);x.lineTo(748,648);x.moveTo(748,572);x.lineTo(230,648);x.stroke();x.restore()}}
function shot3(t,cam){const x=layer('board',cam),T=ST(3);youd(x,t,cam,T,{name:'shot3 open hand'});lab(x,"YOU'D THINK",489,1330,44,AMB,{});comp([['board',0]])}
function shot4(t,cam){const x=layer('board',cam),T=ST(4),cp=fin(t,T+.3,.5);youd(x,t,cam,T,{name:'shot4 open hand',cp});
 lab(x,['OPENAI SAYS:',"CHATGPT'S MODEL",'NEVER SEES','YOUR PASSWORD'],489,1325,44,[AMB,CREAM,CREAM,CREAM],{a:fin(t,T+.25,.5),line:TEAL});comp([['board',0]])}

// ---------- shot 5: BEFORE, the dog walker and the dog at a locked door ----------
const FL1=1250;
function walkerFig(x,t,cam,wx,s,e,name,look=.8){const p=mpose(t,{x:wx,floor:FL1,s,look,lookY:0,brow:.2,mouth:.4});
 p.hands={r:arm(p,'r',[wx+120*s,p.y+190*s],e,name)};p.showH={r:e>.25};cdraw(x,'walker',WALKER,p,cam);return p}
function shot5(t,cam){const x=layer('board',cam),T=ST(5);bgDusk(x,.3,489,900);ground(x,FL1);
 door(x,640,700,220,550,0,{lock:1});lab(x,'YOUR DOOR',678,610,44,CREAM,{});
 const e=fin(t,T+.15,.4),p=walkerFig(x,t,cam,290,.55,e,'shot5 lead');
 const dx=450,hw=h2w(p,'r');dog(x,dx,FL1,.62,t,{});lead(x,hw[0],hw[1],dx+46*.62,FL1-79*.62);
 comp([['board',0]])}

// ---------- shot 6: you run home from WORK towards the door, a small clock spinning ----------
const runW=makeWalk({pts:[[330,FL1],[560,FL1]],t0:ST(6)+.05,t1:ST(6)+.95,steps:3,scale:()=>.55});
function shot6(t,cam){const x=layer('board',cam),T=ST(6);bgDusk(x,.3,489,900);ground(x,FL1);
 building(x,112,700,170,550,'WORK');door(x,640,700,220,550,0,{lock:1});
 const w=runW.at(t),p=walkPose(mpose(t,{x:w.c[0],y:standY(w.c[1],w.s),s:w.s,face:1,look:.6,lookY:0,brow:.3,mouth:.4}),w);mdraw(x,p,cam);
 clockFace(x,p.x,p.y-(HR*2+20)*p.s-52,34,t-T);
 comp([['board',0]])}

// ---------- shot 7: or hand him a key: the key goes from your hand to the walker's (scaled in, never faded: M4) ----------
function shot7(t,cam){const x=layer('board',cam),T=ST(7);bgDusk(x,.3,489,900);ground(x,FL1);
 const s=.55,e1=fin(t,T+.05,.3)*(1-fin(t,T+.9,.3)),kt=ease(seg(t,T+.3,T+.6)),M1=[372,1010],M2=[408,1012];
 const mp=mpose(t,{x:290,floor:FL1,s,look:.6,lookY:0,brow:.3,mouth:.5});mp.hands={r:arm(mp,'r',M1,e1,'shot7 give')};mp.showH={r:e1>.25};mdraw(x,mp,cam);
 const e2=fin(t,T+.1,.3),wp=mpose(t,{x:480,floor:FL1,s,face:-1,look:-.6,lookY:0,brow:.2,mouth:.4});
 wp.hands={l:arm(wp,'l',M2,e2,'shot7 take'),r:arm(wp,'r',[480+120*s,wp.y+190*s],e2,'shot7 lead')};wp.showH={l:e2>.25,r:e2>.25};cdraw(x,'walker',WALKER,wp,cam);
 const hw=h2w(wp,'r');dog(x,650,FL1,.62,t,{dir:-1});lead(x,hw[0],hw[1],650-46*.62,FL1-79*.62);
 if(e1>.25||kt>0){const kx=lerp(M1[0],M2[0],kt)+10,ky=lerp(M1[1],M2[1],kt);keyRing(x,kx+14,ky-4,.5*(kt>0?1:ease(seg(e1,.25,.6))))}
 lab(x,'NOW HE HOLDS YOUR KEY',489,1385,44,CREAM,{a:fin(t,T+.5,.5),line:AMB});
 comp([['board',0]])}

// ---------- shot 8: BEFORE, AI apps: the AI waits ----------
function shot8(t,cam){const x=layer('board',cam);bgDusk(x,.32,489,760);
 form(x,112,360);
 robot(x,t,cam,{x:489,floor:1290,s:.6,mode:'pause'});
 lab(x,'WAITING FOR YOU',489,1390,44,AMB,{});
 comp([['board',0]])}

// ---------- shot 9: you typed it: the dots appear one by one ----------
function shot9(t,cam){const x=layer('board',cam),T=ST(9);bgDusk(x,.32,489,860);
 const ty=seg(t,T+.25,T+.95);
 form(x,262,640,{w:616,pw:ty,pwCol:CREAM});
 const p=mpose(t,{x:165,y:915,s:.62,noLegs:true,look:.8,lookY:.3,brow:.2,mouth:.3}),e=fin(t,T+.02,.25);
 const hx=310+Math.sin(t*22)*(ty>0&&ty<1?4:0),hy=640+232+31+Math.sin(t*31)*(ty>0&&ty<1?3:0);
 p.hands={r:arm(p,'r',[hx,hy],e,'shot9 type')};p.showH={r:e>.25};mdraw(x,p,cam);
 ground(x,1040);
 comp([['board',0]])}

// ---------- shot 10: or pasted it where the AI may see it; the meter fills to YES ----------
function pwMsg(x,cx,cy,a=1,n=8){const t1=tw(x,'MY PASSWORD:',44),w=t1+n*30+84,l=cx-w/2;
 boxIn(x,cx,cy,a,.9,()=>rr(x,l,cy-42,w,84,26,CREAM,INKC,5),()=>{txt(x,'MY PASSWORD:',l+28,cy+2,44,INKC,'left');x.fillStyle=INKC;for(let i=0;i<n;i++){x.beginPath();x.arc(l+28+t1+26+i*30,cy,9,0,7);x.fill()}})}
function shot10(t,cam){const x=layer('board',cam),T=ST(10);bgDusk(x,.32,489,760);
 rr(x,112,360,754,600,28,PANEL,CREAM,6);x.save();x.fillStyle=CA(.16);x.beginPath();x.roundRect(115,363,748,70,[25,25,0,0]);x.fill();x.restore();txt(x,'CHAT WITH AN AI APP',489,400,44,CREAM,'center');
 pwMsg(x,489,505,fin(t,T+.25,.5));
 robot(x,t,cam,{x:270,floor:940,s:.42,mode:'open',look:.7});
 lab(x,['THE AI','MAY SEE IT'],640,805,44,AMB,{a:fin(t,T+.6,.5),line:AMB});
 const f=ease(seg(t,T+.5,T+1.3));meter(x,112,1010,f,'YES',{a:fin(t,T+1.25,.4)});
 comp([['board',0]])}

// ---------- shot 11: NOW, a doorman keeps your key (hand and key ring up from the first frame: drawn on the cut, M4) ----------
function shot11(t,cam){const x=layer('board',cam),T=ST(11);bgLobby(x,.34);ground(x,FL1);
 door(x,640,760,200,490,0,{});
 const s=.58,p=mpose(t,{x:380,floor:FL1,s,look:.8,lookY:0,brow:.3,mouth:.5});
 p.hands={r:arm(p,'r',[380+150*s,p.y+100*s],1,'shot11 key ring')};p.showH={r:true};
 cdraw(x,'doorman',DOORMAN,p,cam);capDraw(x,p);
 const hw=h2w(p,'r');
 keyRing(x,hw[0]+8,hw[1]-6,.55);
 const a=fin(t,T+.3,.5);x.save();x.globalAlpha*=a;x.strokeStyle=AMB;x.lineWidth=5;x.lineCap='round';x.beginPath();x.moveTo(560,723);x.lineTo(hw[0]+8,hw[1]-40);x.stroke();x.restore();
 lab(x,'YOUR KEY',560,690,44,AMB,{a});
 comp([['board',0]])}

// ---------- shot 12: it opens after your yes: the doorman phones you, the door opens, the walker and dog go in ----------
const FL2=1085,inW=makeWalk({pts:[[430,FL2],[700,FL2]],t0:ST(12)+.6,t1:ST(12)+1.4,steps:3,scale:()=>.42});
function shot12(t,cam){const x=layer('board',cam),T=ST(12);bgLobby(x,.34);ground(x,FL2);
 const op=ease(seg(t,T+.2,T+.8));door(x,640,675,200,410,op,{});
 const s=.42,e=fin(t,T+.1,.4),dp=mpose(t,{x:230,floor:FL2,s,look:.8,lookY:0,brow:.2,mouth:.5});
 dp.hands={l:arm(dp,'l',[230-125*s,dp.y-70*s],1,'shot12 phone'),r:arm(dp,'r',[230+150*s,dp.y+100*s],1,'shot12 ring')};dp.showH={l:true,r:true};
 cdraw(x,'doorman',DOORMAN,dp,cam);capDraw(x,dp);
 const hl=h2w(dp,'l'),hr=h2w(dp,'r');rr(x,hl[0]-30,hl[1]-52,34,60,8,DEEP,CREAM,3);keyRing(x,hr[0]+6,hr[1]-4,.4);
 // the walker and the dog walk into the doorway
 const w=inW.at(t),wp=mpose(t,{x:w.c[0],y:standY(w.c[1],w.s),s:w.s,face:1,look:.6,lookY:0,brow:.2,mouth:.4});walkPose(wp,w,{arms:false});wp.hands={r:[120,150]};wp.showH={r:true};
 cdraw(x,'walker',WALKER,wp,cam);const hw=h2w(wp,'r'),dx=w.c[0]+100;dog(x,dx,FL2,.46,t,{walk:w.moving});lead(x,hw[0],hw[1],dx+46*.46,FL2-79*.46);
 // you, with the phone: LET THE WALKER IN? YES
 const mp=mpose(t,{x:650,y:515,s:.5,noLegs:true,face:-1,look:-.7,lookY:0,brow:.4,mouth:.5});
 mp.hands={l:arm(mp,'l',[548,545],e,'shot12 you')};mp.showH={l:e>.25};mdraw(x,mp,cam);
 rr(x,112,360,436,250,36,DEEP,CREAM,6);txt(x,'LET THE',330,415,44,CREAM,'center');txt(x,'WALKER IN?',330,470,44,CREAM,'center');pill(x,330,553,200,64,TEAL);txt(x,'YES',330,555,44,INKC,'center');
 lab(x,['THE WALKER NEVER','HOLDS YOUR KEY'],548,1144,44,CREAM,{a:fin(t,T+.8,.5),line:TEAL});
 rr(x,112,1232,754,250,26,DEEP,AMB,6);txt(x,'UNLIKE THE DOORMAN:',489,1272,44,AMB,'center');txt(x,'HE ASKS EACH VISIT',489,1329,44,CREAM,'center');txt(x,'1PASSWORD: ONE YES,',489,1386,44,TEAL,'center');txt(x,'UP TO 30 DAYS',489,1441,44,TEAL,'center');
 comp([['board',0]])}

// ---------- shot 13: after your yes, you tap APPROVE ----------
function shot13(t,cam){const x=layer('board',cam),T=ST(13);bgDusk(x,.32,489,760);ground(x,1450);
 const s=.8,mx=208,l=358,py=standY(1450,s)+40*s-(PH_-110),ap=fin(t,T+.4,.5),tp=Math.sin(Math.PI*seg(t,T+.3,T+.65));
 holder(x,t,cam,{s,floor:1450,x:mx,l,pt:py,T,name:'shot13 phone'});phone(x,l,py,{ap,tap:tp});tapRing(x,l+PW_/2,py+350,seg(t,T+.3,T+.8));
 comp([['board',0]])}

// ---------- shot 14: 1Password fills the login: EMAIL, then the PASSWORD dots; SIGNED IN ----------
function shot14(t,cam){const x=layer('board',cam),T=ST(14);bgDusk(x,.32,489,760);
 const em=ease(seg(t,T+.05,T+.5)),mv=ease(seg(t,T+.5,T+.8)),pw=seg(t,T+.8,T+1.2);
 form(x,112,470,{em,pw,pwCol:TEAL});
 pwKey(x,790,lerp(651,733,mv),1,1);
 popPill(x,'SIGNED IN',489,900,TEAL,INKC,fin(t,T+1.15,.5));
 comp([['board',0]])}

// ---------- shot 15: out of the AI's view: a teal screen between the AI and the form; the AI sees only SIGNED IN ----------
function shot15(t,cam){const x=layer('board',cam),T=ST(15);bgDusk(x,.32,489,760);
 robot(x,t,cam,{x:260,floor:760,s:.38,face:1});
 bubble(x,400,400,330,100,280,478,['SIGNED IN'],1);
 rr(x,112,790,754,330,26,PANEL,CREAM,6);field(x,148,880,682,62,'',1,false);field(x,148,972,682,62,'',1,true,TEAL);
 x.save();x.fillStyle=TA(.9);x.strokeStyle=TEAL;x.lineWidth=8;x.beginPath();x.roundRect(112,790,754,330,26);x.fill();x.stroke();x.restore();
 txt(x,"OUT OF THE AI'S VIEW",489,955,44,INKC,'center');
 meter(x,112,1160,0,'NO');
 comp([['board',0]])}

// ---------- shot 16: up to thirty days: 30 day boxes; the AI signs in on one day and again on a later one, a tick each time ----------
function shot16(t,cam){const x=layer('board',cam),T=ST(16);bgDusk(x,.32,489,760);
 form(x,112,360,{compact:true});
 rr(x,112,530,754,252,22,DA(.97),CA(.35),5);
 const k1=fin(t,T+.15,.5),k2=fin(t,T+.7,.5);
 for(let i=0;i<30;i++){const cx=165+(i%10)*72,cy=578+Math.floor(i/10)*72;rr(x,cx-30,cy-30,60,60,10,CA(.16),LINEL,3);
  if(i==0&&k1>0)tickMark(x,cx,cy,lerp(14,24,k1),k1);if(i==15&&k2>0)tickMark(x,cx,cy,lerp(14,24,k2),k2)}
 lab(x,['ONE YES: THIS LOGIN,','UP TO 30 DAYS'],489,890,44,CREAM,{line:AMB});
 popPill(x,'SAME LOGIN: NO NEW YES',489,1030,TEAL,INKC,fin(t,T+.15,.5));
 const up=a=>ease(seg(t,a,a+.3))*(1-ease(seg(t,a+.55,a+.85)));
 const p={x:489,y:standY(1460,.42),s:.42,face:1,breath:t*2,hands:{},showH:{},noFace:true};const e=Math.max(up(T+.1),up(T+.65));
 p.hands.r=arm(p,'r',[489+86,standY(1460,.42)-40],e,'shot16 sign');p.showH.r=e>.25;
 actor(x,'robot',ROBOT,p,cam);robotHead(x,p.x,p.y+(-HR-24)*p.s,p.s*1.05,t,0);
 comp([['board',0]])}

// ---------- shot 17: WHAT WE LEARNED: BEFORE (shot 10) and NOW (shots 13-15), each with its small drawing ----------
function shot17(t,cam){const x=layer('board',cam);bgDusk(x,.3,489,760);dim(x,.35);
 const S='WHAT WE LEARNED',fs=64,w=impW(x,S,fs)+100;rr(x,489-w/2,215,w,100,38,PANEL,AMB,7);imp(x,S,489,265,fs,AMB);
 // BEFORE: the chat window "CHAT WITH AN AI APP" with the pasted password, the meter at YES
 rr(x,112,345,754,480,26,DA(.97),CA(.35),6);const bw=tw(x,'BEFORE',44)+60;pill(x,112+30+bw/2,389,bw,60,AMB);txt(x,'BEFORE',112+30+bw/2,391,44,INKC,'center');
 rr(x,130,430,718,175,22,PANEL,CREAM,5);x.save();x.fillStyle=CA(.16);x.beginPath();x.roundRect(133,433,712,54,[19,19,0,0]);x.fill();x.restore();txt(x,'CHAT WITH AN AI APP',489,461,44,CREAM,'center');
 pwMsg(x,489,550,1);meter(x,136,625,1,'YES',{w:706,mini:true});
 // NOW: a small phone with APPROVE, a small teal screen OUT OF THE AI'S VIEW in front of a small robot, the meter at NO
 rr(x,112,850,754,550,26,DA(.97),TEAL,6);const nw=tw(x,'NOW',44)+60;pill(x,112+30+nw/2,894,nw,60,TEAL);txt(x,'NOW',112+30+nw/2,896,44,INKC,'center');
 const y0=935;rr(x,135,y0,290,230,30,DEEP,CREAM,5);rr(x,160,y0+30,240,18,9,CA(.4),null);rr(x,160,y0+66,170,18,9,CA(.25),null);
 const aw=tw(x,'APPROVE',44)+50;pill(x,280,y0+170,aw,60,TEAL);txt(x,'APPROVE',280,y0+172,44,INKC,'center');
 robotHead(x,665,y0+40,.5,0,0);
 const sw=tw(x,"OUT OF THE",44)+50;rr(x,665-sw/2,y0+80,sw,150,22,TEAL,INKC,5);txt(x,'OUT OF THE',665,y0+130,44,INKC,'center');txt(x,"AI'S VIEW",665,y0+184,44,INKC,'center');
 meter(x,136,1190,0,'NO',{w:706,mini:true});
 comp([['board',0]])}

// ---------- shots 18, 19: the takeaway card: line one off-white, line two amber (enters on "like the doorman"), a small doorman with a key beside it ----------
const L1S='INSTEAD OF TYPING OR PASTING YOUR AIRLINE PASSWORD',L2S='1PASSWORD SIGNS THE AI IN AFTER YOUR YES';
function wrapImp(x,s,maxW,fz){const out=[];let cur='';for(const wd of s.split(' ')){const tr=cur?cur+' '+wd:wd;if(cur&&impW(x,tr,fz)>maxW){out.push(cur);cur=wd}else cur=tr}out.push(cur);return out}
function takeLayout(x){const cx=427,w=630,inner=w-60;let fz=80,A,B;for(;fz>=56;fz-=2){A=wrapImp(x,L1S,inner,fz);B=wrapImp(x,L2S,inner,fz);if(A.length<=4&&B.length<=3&&A.every(s=>impW(x,s,fz)<=inner)&&B.every(s=>impW(x,s,fz)<=inner))break}
 const l1=fz*1.08,l2=fz*1.05,top=470,h1=60+A.length*l1+30,h2=h1+30+B.length*l2+10;return {cx,w,fz,A,B,l1,l2,top,h1,h2}}
function takeaway(x,t,T,two){bgDusk(x,.3,489,760);dim(x,.5);const q=takeLayout(x);
 const g=two?ease(seg(t,T+.1,T+.65)):0,h=lerp(q.h1,q.h2,g);
 rr(x,q.cx-q.w/2,q.top,q.w,h,40,DA(.97),AMB,7);
 q.A.forEach((s,i)=>imp(x,s,q.cx,q.top+55+i*q.l1+q.fz*.45,q.fz,CREAM));
 const gy=q.top+60+q.A.length*q.l1;x.fillStyle=CA(.25);x.fillRect(q.cx-q.w/2+40,gy,q.w-80,3);
 if(two){const a=fin(t,T+.2,.5);q.B.forEach((s,i)=>imp(x,s,q.cx,gy+20+q.fz*.55+i*q.l2,q.fz,AMB,'center',a))
  // the small doorman with his key beside the card: on the cut, hand and ring up from the first frame (M4)
  const dp=mpose(t,{x:830,y:700,s:.5,noLegs:true,face:-1,look:-.3,lookY:0,brow:.3,mouth:.6});
  dp.hands={l:arm(dp,'l',[830-150*.5,700+90*.5],1,'takeaway ring')};dp.showH={l:true};cdraw(x,'doorman',DOORMAN,dp,cam_());capDraw(x,dp);
  const hw=h2w(dp,'l');keyRing(x,hw[0]-8,hw[1]-6,.5)}}
let CAMX=null;const cam_=()=>CAMX;
function shot18(t,cam){CAMX=cam;const x=layer('board',cam);takeaway(x,t,ST(18),false);comp([['board',0]])}
function shot19(t,cam){CAMX=cam;const x=layer('board',cam);takeaway(x,t,ST(19),true);comp([['board',0]])}

// ---------- shots 20, 21: the ask ----------
function shotWave(t,cam,T,e0){const x=layer('board',cam);bgDusk(x,.35,489,760);
 const w=ease(seg(t,T+e0,T+e0+.55)),wv=Math.sin((t-T)*9);
 const p=mpose(t,{x:489,floor:1090,s:.9,look:.05,lookY:0,brow:.45,mouth:.95});
 p.hands={r:arm(p,'r',[489+190*.9+wv*12*w,1090-(STANDY+22)*.9-60+wv*30*w],w,'shotWave')};p.showH={r:w>.3};
 ground(x,1090);mdraw(x,p,cam);comp([['board',0]])}
function shot20(t,cam){shotWave(t,cam,ST(20),.1)}
function shot21(t,cam){shotWave(t,cam,ST(21),-1)}
function buttons(t,subAt,comAt){const x=ctx;x.setTransform(1,0,0,1,0,0);
 const c=fin(t,subAt,.55),pulse=1+.03*Math.sin((t-subAt)*7);
 if(c>0){x.save();x.translate(489,1265);const sc=lerp(.7,1,c)*pulse;x.scale(sc,sc);x.globalAlpha=c;x.fillStyle=INKC;x.beginPath();x.roundRect(-330,-90,660,180,90);x.fill();pill(x,0,0,640,160,RED);x.fillStyle=CREAM;x.beginPath();x.moveTo(-292,-40);x.lineTo(-292,40);x.lineTo(-230,0);x.closePath();x.fill();
  x.globalAlpha=1;x.restore();x.save();x.globalAlpha=c;txt(x,'SUBSCRIBE',559,1270,76,CREAM,'center','800');x.restore()}
 const cc=fin(t,comAt,.55),pu=1+.03*Math.sin((t-comAt)*7);
 if(cc>0){const S='COMMENT',fs=56,w2=tw(x,S,fs)+210,h=140;x.save();x.translate(489,1440);const k=lerp(.7,1,cc)*pu;x.scale(k,k);x.globalAlpha=cc;
  x.lineJoin='round';x.fillStyle=AMB;x.strokeStyle=INKC;x.lineWidth=8;x.beginPath();x.roundRect(-w2/2,-h/2,w2,h,h/2);x.fill();x.stroke();
  const ix=-w2/2+80;x.fillStyle=INKC;x.beginPath();x.roundRect(ix-38,-30,76,52,16);x.fill();x.beginPath();x.moveTo(ix-14,20);x.lineTo(ix-26,44);x.lineTo(ix+8,20);x.closePath();x.fill();x.fillStyle=AMB;for(const dx of [-18,0,18]){x.beginPath();x.arc(ix+dx,-4,5,0,7);x.fill()}
  x.restore();x.save();x.globalAlpha=cc;txt(x,S,489+60,1444,fs,INKC,'center');x.restore()}}

// ---------- overlays in screen space: the corner tag (every frame, inside the safe area) and the BEFORE/NOW tab ----------
function tag(){const x=ctx;x.setTransform(1,0,0,1,0,0);x.save();x.font='800 44px Arial';const S='1Password in ChatGPT',tw_=x.measureText(S).width,dw=x.measureText(' ·').width;const L0=60,w=26+tw_+dw+18+130+22,cy=134;
 if(L0+w>918)WARN.push('tag too wide '+(L0+w));
 pill(x,L0+w/2,cy,w,68,DA(.92));txt(x,S,L0+26,cy+2,44,AMB,'left','800');txt(x,' ·',L0+26+tw_,cy+2,44,CREAM,'left','800');pill(x,L0+26+tw_+dw+18+65,cy,130,56,AMB);txt(x,'60s',L0+26+tw_+dw+18+65,cy+2,44,INKC,'center','800');x.restore()}
function tab(lab_,col){const x=ctx;x.setTransform(1,0,0,1,0,0);x.save();x.font='900 44px Arial';const w=x.measureText(lab_).width+60;x.restore();const cy=242,L0=60;
 pill(x,L0+w/2,cy,w,66,col);txt(x,lab_,L0+w/2,cy+2,44,INKC,'center','900')}

// ---------- cameras: a linear push on the whole board (shot 17 pushes less so its title keeps clear of the corner tag) ----------
const push=(a=1,b=1.1)=>u=>({x:540,y:960,z:lerp(a,b,u),b:[0,0,0]});
const CAM=[()=>({})].concat(Array.from({length:21},(_,i)=>i+1==17?push(1,1.04):push(1,1.1)));
const SHOTS=[null,shot1,shot2,shot3,shot4,shot5,shot6,shot7,shot8,shot9,shot10,shot11,shot12,shot13,shot14,shot15,shot16,shot17,shot18,shot19,shot20,shot21];
FILM={dur:DUR,cuts:CF,fadeIn:0,fadeOut:0,
 cam(s,u,t){return CAM[s](u,t)},
 draw(t,cam,s){const o=t+1e-6;BOXES.length=0;REACH.length=0;FACES.length=0;CUR=s+1;
  if(!s)drawTitle(o);else SHOTS[s](o,cam);window.BN=BOXES.length;
  if(s==21)buttons(o,ST(21)+.15,ST(21)+.95);
  tag();
  if(s>=5&&s<=10)tab('BEFORE',AMB);if(s>=11&&s<=16)tab('NOW',TEAL);
  const fo=seg(o,DUR-.45,DUR-.03);if(fo>0)fadeTo(ctx,fo)},
 plants(){return {}}};
// ---------- sound events (the mix is in audio_mix.py): a brush on every cut (the louder one on the cut before "Subscribe", 150 ms ahead of a voice line), pops on cards and labels ----------
for(let i=1;i<CF.length-1;i++)say(ST(i),(i==21||i==18)?'cutL':(PLACE[i]!=PLACE[i-1]?'cut':'cut2'));
for(const t of [ST(2)+.95,ST(4)+.25,ST(7)+.5,ST(10)+.25,ST(10)+.6,ST(10)+1.25,ST(11)+.3,ST(12)+.8,ST(13)+.4,ST(14)+1.15,ST(16)+.15,ST(16)+.7,ST(21)+.15,ST(21)+.95])say(t,'tick');
say(ST(12)+.2,'slide');say(ST(7)+.4,'bump');
