// Episode: Copilot Connectors, told as a cheque. You = the mascot (coral hoodie, amber pen behind his ear); the helper = a stick figure in a grey cardigan; Copilot = a robot with a teal screen for a head.
// Vertical 1080x1920. 23 shots (beats.md's 21 rows: row 17 split at a measured silence, row 21 split at the pause after "Want more?", so none passes 5 s). Voice laid in at VOICE_AT (audio_mix.py): film time = voice time + .3.
// Every cut time below comes from cuts.py (measured silences of vo.wav, +.3), never typed by hand (L36, L53).
// Rules: no setLineDash; every stroke setting sits inside save/restore; no Math.random; text is 44 px or more and drawn at scale 1.0; no globalAlpha on figures.
const AMB='#FFC66E',TEAL='#2DB2AE',TEALD='#187E86',CREAM='#F8E9CC',INKC='#120A1C',RED='#E4493F',PANEL='#2A1C46',PANEL2='#3B2F5C',GREYP='#5A4E78',GREYL='#B9AFC9',DARKP='rgba(18,10,28,.92)';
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
function mixC(a,b,u){const p=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));const A=p(a),B=p(b);u=clamp(u);return '#'+A.map((v,i)=>Math.round(lerp(v,B[i],u)).toString(16).padStart(2,'0')).join('')}
/* a card with TEXT: the box eases in on scale+alpha, the text only on alpha at scale 1.0 (L48) */
function boxIn(x,cx,cy,a,s0,drawBox,drawText){if(a<=0)return;x.save();x.globalAlpha*=a;const k=s0+(1-s0)*a;x.translate(cx,cy);x.scale(k,k);x.translate(-cx,-cy);drawBox();x.restore();x.save();x.globalAlpha*=a;drawText();x.restore()}
/* a label: dark pill with 1-3 lines at 44 px or more, kept inside x 112-878 */
function lab(x,lines,cx,cy,size,col,o={}){if(typeof lines=='string')lines=[lines];const z=Math.max(44,size||44);
 const w=Math.max(...lines.map(s=>tw(x,s,z)))+52,lh=z*1.25,h=lh*lines.length+22;let X=cx;if(!o.free){X=clamp(cx,112+w/2,878-w/2)}
 if(w>766)WARN.push('lab too wide '+Math.round(w)+' '+lines.join('|'));
 const a=o.a===undefined?1:o.a;
 boxIn(x,X,cy,a,o.s0===undefined?.9:o.s0,()=>rr(x,X-w/2,cy-h/2,w,h,22,o.bg||DARKP,o.line||null,o.lw||4),
  ()=>lines.forEach((s,i)=>txt(x,s,X,cy-(lines.length-1)*lh/2+i*lh+2,z,Array.isArray(col)?col[i]:col,'center')));return {w,h,X,z}}

/* THE CLOCK: cut times of the 23 shots (film seconds) = measured silences of vo.wav + .3, from cuts.py */
const TS=[0,4.04,5.66,8.01,10.65,13.71,15.39,17.93,19.44,22.21,24.36,26.34,27.85,29.82,31.48,34.28,36.62,38.13,40.86,42.42,45.55,48.24,49.79];
const LOUD=[1,2,7,8,11,12,13,14,17,20,22];
const DUR=54.28;
const CF=TS.map(t=>Math.round(t*30)).concat([Math.round(DUR*30)]);
const ST=i=>CF[i]/30,SH=n=>CF[n-1]/30;

// ---------- the cast ----------
const BL=[2.4,4.9,7.3,9.9,12.2,15.6,17.9,21.3,24.7,27.9,31.2,34.6,38.1,41.5,45.2,49.4,52.6,55.1];
function bodyT(x,p){x.translate(p.x,p.y);x.scale(p.s,p.s)}
function headT(x,p){bodyT(x,p);x.translate(p.headX||0,-HR-20+Math.sin(p.breath||0)*3+(p.headY||0));x.rotate(p.tilt||0)}
/* the costume: an amber pen tucked behind the ear. Drawn BEFORE the person, in head units, so the head covers its root */
function penEar(x){x.save();x.lineJoin='round';x.translate(-52,-58);x.rotate(-2.35);x.lineWidth=5;x.strokeStyle=INKC;
 x.fillStyle=AMB;x.beginPath();x.roundRect(0,-9,150,18,9);x.fill();x.stroke();x.fillStyle=INKC;x.beginPath();x.moveTo(150,-9);x.lineTo(176,0);x.lineTo(150,9);x.closePath();x.fill();
 x.fillStyle='#D9962A';x.beginPath();x.roundRect(14,-9,34,18,6);x.fill();x.stroke();x.restore()}
function mpose(t,o){const s=o.s||.7;return {x:o.x,y:o.y!==undefined?o.y:standY(o.floor,s),s,face:o.face||1,breath:t*2,blink:blinkAt(t,BL),hands:o.hands||{},showH:o.showH||{},look:o.look===undefined?.4:o.look,lookY:o.lookY===undefined?.1:o.lookY,brow:o.brow===undefined?.2:o.brow,mouth:o.mouth===undefined?.5:o.mouth,mouthW:28,tilt:o.tilt||0,noLegs:!!o.noLegs}}
function mdraw(x,p,cam){x.save();headT(x,p);penEar(x);x.restore();actor(x,'hero',HERO,p,cam);return p}
const HELPER={skin:'#E9C6A0',cloth:'#7A6E98',hood:'#5C5278',hand:'#E9C6A0',face:INK,leg:'#2C2A49',shoe:'#17141F',finger:INK};
function hdraw(x,p,cam){actor(x,'helper',HELPER,p,cam);
 x.save();bodyT(x,p);x.strokeStyle='#463C60';x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(0,-4);x.lineTo(0,TH-6);x.stroke();x.fillStyle='#463C60';for(const yy of [60,120,180]){x.beginPath();x.arc(14,yy,6,0,7);x.fill()}x.restore();return p}
const ROBOT={skin:'#187E86',cloth:'#7A70A0',hood:'#5C5384',hand:'#C9C0D6',face:INK,leg:'#2C2A49',shoe:'#17141F',finger:INK};
const HP_T={frame:'#187E86',ear:'#0E4A50',s1:'#46D0CB',s2:TEAL,face:'#0B3A40'};
function robotHead(x,cx,cy,k,t=0,ph=0){x.save();x.translate(cx,cy);x.scale(k,k);const hp=HP_T;
 x.fillStyle=hp.ear;x.beginPath();x.roundRect(-114,-22,26,52,9);x.roundRect(88,-22,26,52,9);x.fill();
 rr(x,-98,-84,196,180,24,hp.frame,hp.ear,5);
 const g=x.createLinearGradient(0,-70,0,82);g.addColorStop(0,hp.s1);g.addColorStop(1,hp.s2);x.fillStyle=g;x.beginPath();x.roundRect(-84,-70,168,152,14);x.fill();
 const bl=blinkAt(t+ph,BL);x.fillStyle=hp.face;for(const sx of [-1,1]){x.beginPath();x.roundRect(sx*38-12,-26+(bl>.5?17:0),24,bl>.5?6:40,10);x.fill()}
 x.strokeStyle=hp.face;x.lineWidth=9;x.lineCap='round';x.beginPath();x.moveTo(-34,36);x.quadraticCurveTo(0,58,34,36);x.stroke();x.restore()}
function robot(x,t,cam,o){const s=o.s||.6,p={x:o.x,y:o.y!==undefined?o.y:standY(o.floor,s),s,face:o.face||1,breath:t*2,noLegs:!!o.noLegs,hands:o.hands||{},showH:o.showH||{}};p.noFace=true;
 actor(x,o.id||'robot',ROBOT,p,cam);robotHead(x,p.x+(p.headX||0)*p.s,p.y+(-HR-20+Math.sin(p.breath||0)*3-4)*p.s,p.s*1.05,t,o.ph||0);return p}
/* an arm from its rest pose to a world target; records the reach (rig units from the shoulder; limit about 199) */
function arm(p,side,world,e,name){const rest=side=='r'?[97.5,220]:[-97.5,220],sh=side=='r'?[73.5,34]:[-73.5,34],tg=w2l(p,world);
 REACH.push({s:CUR,name,side,d:Math.round(Math.hypot(tg[0]-sh[0],tg[1]-sh[1]))});return [lerp(rest[0],tg[0],e),lerp(rest[1],tg[1],e)]}

// ---------- the world ----------
function bgDusk(x,warm=.3,cx=489,cy=700){let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1F1636');g.addColorStop(1,'#2E1F4A');x.fillStyle=g;x.fillRect(-900,-600,W+1800,H+1200);
 g=x.createRadialGradient(cx,cy,60,cx,cy,1100);g.addColorStop(0,`rgba(255,196,130,${warm})`);g.addColorStop(1,'rgba(255,170,110,0)');x.fillStyle=g;x.fillRect(-900,-600,W+1800,H+1200);
 x.fillStyle='rgba(255,226,190,.07)';for(let i=0;i<7;i++)x.fillRect(-900,330+i*88,W+1800,4)}
function ground(x,y){x.fillStyle='#3B2F5C';x.fillRect(-900,y,W+1800,900);x.fillStyle='rgba(255,226,190,.35)';x.fillRect(-900,y,W+1800,5)}
function dim(x,a=.78){x.save();x.fillStyle=`rgba(12,6,20,${a})`;x.fillRect(-900,-600,W+1800,H+1200);x.restore()}
function chat(x,l,t,w,h){rr(x,l,t,w,h,28,PANEL,CREAM,6);x.save();x.fillStyle=PANEL2;x.beginPath();x.roundRect(l+3,t+3,w-6,70,[25,25,0,0]);x.fill();x.restore();txt(x,'COPILOT CHAT',l+w/2,t+40,44,CREAM,'center')}
function tickMark(x,cx,cy,r,a=1,col=TEAL){if(a<=0)return;x.save();x.globalAlpha*=a;x.fillStyle=col;x.strokeStyle=INKC;x.lineWidth=5;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.stroke();
 x.strokeStyle=INKC;x.lineWidth=r*.28;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(cx-r*.45,cy+r*.02);x.lineTo(cx-r*.1,cy+r*.38);x.lineTo(cx+r*.5,cy-r*.32);x.stroke();x.restore()}
function padlock(x,cx,cy,k=1,col=GREYL){x.save();x.translate(cx,cy);x.scale(k,k);x.strokeStyle=col;x.lineWidth=12;x.lineCap='round';x.beginPath();x.arc(0,-14,24,Math.PI,0);x.lineTo(24,0);x.moveTo(-24,-14);x.lineTo(-24,0);x.stroke();
 rr(x,-38,-2,76,60,12,GREYP,INKC,5);x.fillStyle=INKC;x.beginPath();x.arc(0,24,8,0,7);x.fill();x.fillRect(-3,24,6,18);x.restore()}
function pen(x,hx,hy,ang=-.9,k=1){x.save();x.translate(hx,hy);x.rotate(ang);x.scale(k,k);x.lineJoin='round';x.lineWidth=5;x.strokeStyle=INKC;x.fillStyle=AMB;x.beginPath();x.roundRect(-10,-9,120,18,9);x.fill();x.stroke();
 x.fillStyle=INKC;x.beginPath();x.moveTo(110,-9);x.lineTo(134,0);x.lineTo(110,9);x.closePath();x.fill();x.restore()}
function tapRing(x,cx,cy,u){if(u<=0||u>=1)return;x.save();x.strokeStyle=CREAM;x.lineWidth=7;x.globalAlpha*=Math.sin(u*Math.PI);x.beginPath();x.arc(cx,cy,lerp(40,22,u),0,7);x.stroke();x.restore()}

// ---------- the cheque (480 x 340; printed name and account, PAY, AMOUNT, an empty signature line) ----------
const CHW=480,CHH=340;
const SIGP=[[0,0],[16,-24],[30,8],[44,-30],[58,10],[72,-18],[92,12],[110,-12],[126,6],[150,-8],[170,2]];
const SGX=.38,SGY=.8;
function sigPt(l,t,u){const n=(SIGP.length-1)*clamp(u),i=Math.min(Math.floor(n),SIGP.length-2),f=n-i,a=SIGP[i],b=SIGP[i+1];return [l+lerp(a[0],b[0],f)*SGX,t+lerp(a[1],b[1],f)*SGY]}
function sigLine(x,l,t,u){if(u<=0)return;x.save();x.strokeStyle=INKC;x.lineWidth=6;x.lineCap='round';x.lineJoin='round';x.beginPath();const n=(SIGP.length-1)*u;
 for(let i=0;i<=Math.floor(n)&&i<SIGP.length;i++){const p=SIGP[i];i?x.lineTo(l+p[0]*SGX,t+p[1]*SGY):x.moveTo(l+p[0]*SGX,t+p[1]*SGY)}
 const q=sigPt(l,t,u);x.lineTo(q[0],q[1]);x.stroke();x.restore()}
/* o.pay: typed fraction of "PLUMBER" (0..1); o.printed: 0..1 printed lines lit teal; o.sig 0..1; o.paid 0..1 */
function cheque(x,cx,cy,o={}){const l=cx-CHW/2,t=cy-CHH/2,pc=mixC(INKC,TEALD,o.printed||0);
 rr(x,l,t,CHW,CHH,16,CREAM,INKC,5);
 txt(x,'YOUR NAME',l+26,t+44,44,pc,'left');txt(x,'YOUR ACCOUNT',l+26,t+100,44,pc,'left');
 x.save();x.strokeStyle=TEALD;x.lineWidth=5;x.beginPath();x.moveTo(l+26,t+128);x.lineTo(l+26+tw(x,'YOUR ACCOUNT',44),t+128);x.stroke();x.restore();
 const pw=tw(x,'PAY: ',44);txt(x,'PAY:',l+26,t+184,44,INKC,'left');txt(x,'AMOUNT:',l+26,t+244,44,INKC,'left');
 x.save();x.strokeStyle='rgba(18,10,28,.45)';x.lineWidth=4;x.beginPath();x.moveTo(l+26+pw,t+206);x.lineTo(l+CHW-26,t+206);x.moveTo(l+26+tw(x,'AMOUNT: ',44),t+264);x.lineTo(l+CHW-26,t+264);x.stroke();x.restore();
 const word='PLUMBER',n=Math.floor(word.length*(o.pay||0)+.0001);if(n>0)txt(x,word.slice(0,n),l+26+pw,t+184,44,INKC,'left');
 x.save();x.strokeStyle=TEALD;x.lineWidth=5;x.beginPath();x.moveTo(l+26,t+CHH-34);x.lineTo(l+250,t+CHH-34);x.stroke();x.restore();
 sigLine(x,l+34,t+CHH-58,o.sig||0);
 if((o.paid||0)>0){x.save();x.globalAlpha*=o.paid;x.translate(l+CHW-130,t+CHH-76);x.rotate(-.18);
  x.strokeStyle=TEALD;x.lineWidth=8;x.beginPath();x.roundRect(-96,-44,192,88,16);x.stroke();x.font='bold 74px Impact, "Arial Black", sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle=TEALD;x.fillText('PAID',0,4);reg(x,'T:PAID',-96,-44,192,88,x.globalAlpha);x.restore()}
 return {l,t}}
// the desk the figures sit at in the cheque shots: figure at left, cheque at right
const DESKY=1090,CHX=640,CHY=910,SIGL=CHX-CHW/2+34,SIGT=CHY+CHH/2-58;
function desk(x){ground(x,DESKY)}

// ---------- the meter "APPS YOU SWITCH TO": 3 app icons, filled = apps the person switches to (tied to the drawing it counts, L34) ----------
function meter(x,top,fill,note){const l=112,w=766,h=154+84*(+note||0);rr(x,l,top,w,h,24,'rgba(27,20,48,.97)',AMB,5);
 txt(x,'APPS YOU SWITCH TO',l+28,top+46,44,AMB,'left');
 for(let i=0;i<3;i++){const ix=l+28+i*84,iy=top+88,f=i==0?fill:0;rr(x,ix,iy,60,60,12,mixC(PANEL,AMB,f),AMB,5);x.save();x.fillStyle=mixC(AMB,INKC,f);x.fillRect(ix+8,iy+10,44,8);x.restore()}
 if(note>0)txt(x,'NO SWITCH: DONE IN CHAT',l+28,top+190,44,CREAM,'left','900',+note);return {l,top,w,h}}

// ---------- shot 1: the title card (until the measured pause inside line 1, after "Copilot, Microsoft's A I,") ----------
function sticker(x,fs){x.font=`bold ${fs}px Impact, "Arial Black", sans-serif`;const sw=x.measureText('IN 60 SECONDS').width+70;
 x.fillStyle=INKC;x.beginPath();x.roundRect(-sw/2-10,-fs*.74,sw+20,fs*1.48,30);x.fill();x.fillStyle=RED;x.beginPath();x.roundRect(-sw/2,-fs*.64,sw,fs*1.28,22);x.fill();
 x.fillStyle='#FFF6E6';x.textBaseline='middle';x.textAlign='left';x.fillText('IN 60 SECONDS',-sw/2+35,fs*.06)}
function drawTitle(t){const x=ctx;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.filter='none';x.globalCompositeOperation='source-over';
 let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#120C22');g.addColorStop(.5,'#2A1C46');g.addColorStop(.58,'#56305E');g.addColorStop(1,'#170F2B');x.fillStyle=g;x.fillRect(0,0,W,H);
 g=x.createRadialGradient(489,820,60,489,820,980);g.addColorStop(0,'rgba(255,196,120,.55)');g.addColorStop(.4,'rgba(238,110,104,.28)');g.addColorStop(1,'rgba(228,90,110,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
 x.save();x.translate(489,H/2);const z=1+.05*Math.min(1,t/ST(1));x.scale(z,z);x.translate(-489,-H/2);
 x.textAlign='center';x.textBaseline='alphabetic';x.lineJoin='round';
 const font=q=>`bold ${q}px Impact, "Arial Black", sans-serif`;
 const put=(s,X,Y,q,col)=>{x.font=font(q);x.lineWidth=q*.17;x.strokeStyle=INKC;x.strokeText(s,X,Y);x.fillStyle=col;x.fillText(s,X,Y);const m=x.getTransform(),w=x.measureText(s).width;BOXES.push({k:'T:'+s,s:0,l:m.a*(X-w/2)+m.e,t:m.d*(Y-q*.75)+m.f,r:m.a*(X+w/2)+m.e,b:m.d*Y+m.f})};
 x.font=font(100);const s1=100*740/x.measureText('COPILOT').width,s2=100*740/x.measureText('CONNECTORS').width,s0=100*620/x.measureText("LEARN MICROSOFT'S").width;
 const y0=560,q1=Math.min(s1,250),q2=Math.min(s2,230);put("LEARN MICROSOFT'S",489,y0,Math.min(100,s0),CREAM);put('COPILOT',489,y0+q1*.86,q1,AMB);put('CONNECTORS',489,y0+q1*.86+q2*.98,q2,AMB);
 x.save();x.translate(489,1390);x.rotate(-.035);sticker(x,96);x.restore();
 x.restore();
 g=x.createRadialGradient(W/2,H/2,H*.5,W/2,H/2,H*1.1);g.addColorStop(0,'rgba(12,6,20,0)');g.addColorStop(1,'rgba(12,6,20,.4)');x.fillStyle=g;x.fillRect(0,0,W,H)}

// ---------- shot 2: the robot in Copilot Chat; three cables (CONNECTORS) to three apps; the badge SIGNED IN AS YOU ----------
function shot2(t,cam){const x=layer('board',cam),T=SH(2);bgDusk(x,.32,489,760);
 chat(x,112,390,754,950);
 robot(x,t,cam,{x:489,y:650,s:.6,noLegs:true});
 // trunk and cables: the robot's side down the left, a stub into each tile
 x.save();x.strokeStyle=TEAL;x.lineWidth=9;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(420,770);x.lineTo(208,770);x.lineTo(208,1180);x.stroke();
 for(const y of [1040,1130,1220]){x.beginPath();x.moveTo(208,y);x.lineTo(270,y);x.stroke()}x.restore();
 pill(x,489,812,540,66,TEAL);txt(x,'SIGNED IN AS YOU',489,814,44,INKC,'center');
 lab(x,'CONNECTORS',330,930,44,AMB,{});
 [['PROJECT TRACKER',1040],['CUSTOMER RECORDS',1130],['NOTES',1220]].forEach(([s,y],i)=>{const a=fin(t,T+.15+i*.2,.5);boxIn(x,568,y,a,.92,()=>rr(x,270,y-36,570,72,16,'#1B1430',TEAL,5),()=>txt(x,s,555,y+2,44,CREAM,'center'))});
 comp([['board',0]])}

// ---------- shot 3: the change card with ALLOW ONCE and CANCEL, the mascot with a pen, the tag BY DEFAULT ----------
function changeCard(x,l,t,w,h,o={}){ // buttons stacked: ALLOW ONCE (teal), CANCEL (grey)
 rr(x,l,t,w,h,26,'#1B1430',CREAM,6);txt(x,'ADD COMMENT',l+w/2,t+52,44,CREAM,'center');
 const k=1-.06*(o.tap||0);const bw=tw(x,'ALLOW ONCE',44)+64;x.save();x.translate(l+w/2,t+h-176);x.scale(k,k);rr(x,-bw/2,-38,bw,76,38,mixC(TEAL,'#6FE0DB',o.tap||0),INKC,5);x.restore();txt(x,'ALLOW ONCE',l+w/2,t+h-174,44,INKC,'center');
 rr(x,l+w/2-bw/2,t+h-100,bw,76,38,GREYP,INKC,5);txt(x,'CANCEL',l+w/2,t+h-60,44,CREAM,'center')}
function shot3(t,cam){const x=layer('board',cam),T=SH(3);bgDusk(x,.32,489,760);
 chat(x,112,390,754,640);changeCard(x,230,500,520,490);
 pill(x,640,1110,tw(x,'BY DEFAULT',44)+64,64,AMB);txt(x,'BY DEFAULT',640,1112,44,INKC,'center');
 const MS=.7,e=fin(t,T+.2,.5),p=mpose(t,{x:200,floor:1470,s:MS,look:.8,lookY:-.1,brow:.4,mouth:.6});
 const tgt=[270,1080];p.hands={r:arm(p,'r',tgt,e,'shot3 pen')};p.showH={r:e>.25?1:0};
 mdraw(x,p,cam);const hw=h2w(p,'r');if(e>.25)pen(x,hw[0]-4,hw[1]+2,-.75,.8*ease(seg(e,.25,1))+.2);
 comp([['board',0]])}

// ---------- shot 4: the mascot holds up a cheque ----------
function shot4(t,cam){const x=layer('board',cam),T=SH(4);bgDusk(x,.34,489,720);ground(x,1330);
 const MS=.9,e=fin(t,T+.2,.55),p=mpose(t,{x:225,floor:1330,s:MS,look:.5,lookY:-.2,brow:.5,mouth:.8});
 const cx=640,cy=700,k=ease(seg(e,.3,1));p.hands={r:arm(p,'r',[cx-CHW/2+34,cy+CHH/2-24],e,'shot4 cheque')};p.showH={r:e>.25?1:0};
 mdraw(x,p,cam);
 cheque(x,cx,cy,{});
 comp([['board',0]])}

// ---------- shot 5: BEFORE, the helper reads the bills and points at PLUMBER ----------
function bubble(x,cx,cy,w,h,tx,ty,lines,a=1){x.save();x.globalAlpha*=a;x.fillStyle=CREAM;x.strokeStyle=INKC;x.lineWidth=5;x.lineJoin='round';x.beginPath();x.roundRect(cx-w/2,cy-h/2,w,h,28);x.fill();x.stroke();
 x.beginPath();x.moveTo(tx-26,cy+h/2-2);x.lineTo(tx+8,ty);x.lineTo(tx+26,cy+h/2-2);x.closePath();x.fill();x.stroke();x.fillRect(tx-22,cy+h/2-8,46,10);reg(x,'C',cx-w/2,cy-h/2,w,h,x.globalAlpha);x.restore();
 lines.forEach((s,i)=>txt(x,s,cx,cy-(lines.length-1)*28+i*56+2,44,INKC,'center','900',a))}
function bills(x,l,t,name){for(let i=0;i<3;i++){const y=t+(2-i)*34,xo=i==1?14:0;rr(x,l+xo,y,400,76,10,i==2?CREAM:'#E3D6B8',INKC,4)}
 if(name)txt(x,name,l+200,t+38,44,INKC,'center')}
function shot5(t,cam){const x=layer('board',cam),T=SH(5);bgDusk(x,.32,489,900);ground(x,1330);
 const MS=.7,e=fin(t,T+.3,.5),p=mpose(t,{x:330,floor:1330,s:MS,look:.8,lookY:.5,brow:.2,mouth:.4});
 const bt=1040,bl=450,tgt=[bl+30,bt+36];p.hands={r:arm(p,'r',tgt,e,'shot5 point')};p.showH={r:e>.25?1:0};
 hdraw(x,p,cam);bills(x,bl,bt,'PLUMBER');
 bubble(x,489,610,440,110,340,790,['PAY THIS ONE'],fin(t,T+.5,.5));
 lab(x,'ONLY READS',489,1400,44,AMB,{});
 comp([['board',0]])}

// ---------- shot 6: the mascot writes PAY: PLUMBER on the cheque and signs it ----------
function deskPose(t,o){return mpose(t,Object.assign({x:290,y:930,s:.85,noLegs:true,look:.8,lookY:.5,brow:.2,mouth:.3},o||{}))}
function shot6(t,cam){const x=layer('board',cam),T=SH(6);bgDusk(x,.32,489,900);
 const p=deskPose(t),e=fin(t,T+.1,.4),wr=seg(t,T+.25,T+.75),mv=ease(seg(t,T+.75,T+1.1)),sg=seg(t,T+1.1,T+1.6);
 const hx=lerp(440,470,wr)+Math.sin(t*24)*(wr>0&&wr<1?3:0),hy=CHY-CHH/2+184;
 const s0=sigPt(SIGL,SIGT,.001),tgt=sg>0?sigPt(SIGL,SIGT,sg):[lerp(hx,s0[0],mv),lerp(hy,s0[1],mv)];p.hands={r:arm(p,'r',tgt,e,'shot6 write')};p.showH={r:e>.25?1:0};
 mdraw(x,p,cam);desk(x);cheque(x,CHX,CHY,{pay:wr,sig:sg});
 const hw=h2w(p,'r');if(e>.25)pen(x,hw[0]-6,hw[1]+4,2.45,.8);
 comp([['board',0]])}

// ---------- shot 7: BEFORE, the robot reads the ticket (ONLY READS) ----------
function ticket(x,l,t,w,h,o={}){rr(x,l,t,w,h,22,o.fill||CREAM,INKC,5);o.lines.forEach((s,i)=>txt(x,s,l+24,t+o.y0+i*56,44,o.col||INKC,'left'))}
function shot7(t,cam){const x=layer('board',cam),T=SH(7);bgDusk(x,.32,489,760);
 chat(x,112,390,754,790);
 robot(x,t,cam,{x:250,floor:1120,s:.62,face:1});
 ticket(x,400,560,450,300,{lines:['OUR EXAMPLE:','YOUR TICKET','STATUS: OPEN'],y0:62});
 lab(x,'ONLY READS',489,1290,44,AMB,{});
 comp([['board',0]])}

// ---------- shot 8: the robot says what to change ----------
function shot8(t,cam){const x=layer('board',cam),T=SH(8);bgDusk(x,.32,489,760);
 chat(x,112,390,754,790);
 robot(x,t,cam,{x:250,floor:1120,s:.62,face:1});
 bubble(x,489,550,640,150,300,660,['ADD THIS COMMENT:','CUSTOMER CALLED BACK'],1);
 comp([['board',0]])}

// ---------- shot 9: the mascot switches to the tracker and types it; the meter's icon fills as the window opens ----------
function shot9(t,cam){const x=layer('board',cam),T=SH(9);bgDusk(x,.32,489,800);
 const p=mpose(t,{x:240,y:980,s:.62,noLegs:true,look:.8,lookY:.3,brow:.2,mouth:.3}),e=fin(t,T+.1,.4),ty=seg(t,T+.9,T+1.8);
 const hx=400+Math.sin(t*22)*(ty>0&&ty<1?5:0),hy=1000+Math.sin(t*31)*(ty>0&&ty<1?4:0);
 p.hands={r:arm(p,'r',[hx,hy],e,'shot9 type')};p.showH={r:e>.25?1:0};
 mdraw(x,p,cam);ground(x,1080);
 // laptop: screen 330..870 x 440..990, base under it
 rr(x,330,440,540,550,22,'#14101F',GREYL,6);rr(x,296,994,608,34,17,'#4A3E70',INKC,4);
 const o=fin(t,T+.3,.6);
 boxIn(x,600,700,o,.9,()=>{rr(x,352,466,496,500,14,PANEL,CREAM,4);x.fillStyle=PANEL2;x.fillRect(354,468,492,70);rr(x,372,640,456,220,12,CREAM,INKC,4)},
  ()=>{txt(x,'PROJECT TRACKER',600,505,44,CREAM,'center');txt(x,'YOUR TICKET',600,590,44,AMB,'center');
   const w='CUSTOMER CALLED BACK',n=Math.floor(w.length*ty+.0001),a=w.slice(0,Math.min(n,8)),b=w.slice(9,Math.max(9,n));txt(x,a,390,690,44,INKC,'left');if(b)txt(x,b,390,750,44,INKC,'left')});
 meter(x,1290,o,false);
 comp([['board',0]])}

// ---------- shot 10: NOW, the helper fills in the cheque; the printed name and account light teal ----------
function helperDesk(t,o){return mpose(t,Object.assign({x:290,y:930,s:.85,noLegs:true,look:.8,lookY:.5,brow:.2,mouth:.3},o||{}))}
function shot10(t,cam){const x=layer('board',cam),T=SH(10);bgDusk(x,.32,489,900);
 const p=helperDesk(t),e=fin(t,T+.1,.4),wr=seg(t,T+.3,T+1.0),lit=fin(t,T+1.3,.6);
 const tgt=[lerp(440,470,wr)+Math.sin(t*24)*(wr>0&&wr<1?3:0),CHY-CHH/2+184];p.hands={r:arm(p,'r',tgt,e,'shot10 fill')};p.showH={r:e>.25?1:0};
 hdraw(x,p,cam);desk(x);cheque(x,CHX,CHY,{pay:wr,printed:lit});
 const hw=h2w(p,'r');if(e>.25)pen(x,hw[0]-6,hw[1]+4,2.45,.8);
 comp([['board',0]])}

// ---------- shot 11: it pays only from your account (two jars) ----------
function jar(x,cx,cy,label,edge,coin,w=356,h=300){rr(x,cx-w/2,cy-h/2,w,h,36,'rgba(27,20,48,.97)',edge,7);
 for(const [dx,dy] of [[-70,70],[0,76],[70,70],[-36,24],[36,24],[0,-20]]){x.save();x.fillStyle=coin;x.strokeStyle=INKC;x.lineWidth=4;x.beginPath();x.ellipse(cx+dx,cy+dy,30,30,0,0,7);x.fill();x.stroke();x.restore()}
 txt(x,label,cx,cy-h/2+48,44,edge==TEAL?CREAM:GREYL,'center')}
function shot11(t,cam){const x=layer('board',cam),T=SH(11);bgDusk(x,.32,489,800);
 cheque(x,489,640,{pay:1,printed:1});
 const jA=tw(x,'YOUR ACCOUNT',44)+56,jB=Math.max(300,tw(x,'NOT YOURS',44)+56),jl=489-(jA+jB+24)/2,cA=jl+jA/2,cB=jl+jA+24+jB/2,ax=cA+8,bx=cB-16;window.JARS={jl,jA,jB,cA,cB,r:jl+jA+24+jB};
 x.save();x.strokeStyle=TEAL;x.lineWidth=12;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(380,820);x.lineTo(ax,940);x.stroke();x.beginPath();x.moveTo(ax,940);x.lineTo(ax-4,900);x.moveTo(ax,940);x.lineTo(ax+38,926);x.stroke();
 x.strokeStyle=GREYP;x.beginPath();x.moveTo(600,820);x.lineTo(bx,940);x.stroke();x.restore();
 jar(x,cA,1110,'YOUR ACCOUNT',TEAL,AMB,jA);jar(x,cB,1110,'NOT YOURS',GREYP,GREYP,jB);
 lab(x,'ONLY FROM YOUR ACCOUNT',489,1370,44,AMB,{});
 comp([['board',0]])}

// ---------- shot 12: NOT PAID YET until the mascot signs; then PAID ----------
function shot12(t,cam){const x=layer('board',cam),T=SH(12);bgDusk(x,.32,489,900);
 const p=deskPose(t),e=fin(t,T+.05,.3),sg=seg(t,T+.2,T+.75),pd=fin(t,T+.85,.5);
 const sp=sigPt(SIGL,SIGT,Math.max(sg,.001));
 p.hands={r:arm(p,'r',sp,e,'shot12 sign')};p.showH={r:e>.25?1:0};
 mdraw(x,p,cam);desk(x);cheque(x,CHX,CHY,{pay:1,printed:1,sig:sg,paid:pd});
 const hw=h2w(p,'r');if(e>.25)pen(x,hw[0]-6,hw[1]+4,2.45,.8);
 const np=1-pd;if(np>0){x.save();x.globalAlpha*=np;pill(x,CHX,CHY-CHH/2-52,390,66,GREYP);txt(x,'NOT PAID YET',CHX,CHY-CHH/2-50,44,CREAM,'center');x.restore()}
 comp([['board',0]])}

// ---------- shot 13: NOW, the robot fills in the change card ----------
function shot13(t,cam){const x=layer('board',cam),T=SH(13);bgDusk(x,.32,489,800);
 chat(x,112,390,754,900);
 const a=fin(t,T+.15,.5),l=170,tp=480,w=640,h=360;
 boxIn(x,l+w/2,tp+h/2,a,.9,()=>rr(x,l,tp,w,h,24,'#1B1430',CREAM,6),
  ()=>{txt(x,'ADD COMMENT',l+28,tp+48,44,AMB,'left');txt(x,'TICKET: YOUR TICKET',l+28,tp+118,44,CREAM,'left');txt(x,'COMMENT:',l+28,tp+206,44,CREAM,'left');txt(x,'CUSTOMER CALLED BACK',l+28,tp+262,44,CREAM,'left')});
 robot(x,t,cam,{x:489,floor:1250,s:.5,face:1});
 comp([['board',0]])}

// ---------- shot 14: not with its own access: that badge is crossed out; the robot is signed in as you ----------
function shot14(t,cam){const x=layer('board',cam),T=SH(14);bgDusk(x,.32,489,760);
 chat(x,112,390,754,900);
 robot(x,t,cam,{x:489,y:650,s:.55,noLegs:true,face:1});
 const bw=tw(x,"COPILOT'S OWN ACCESS",44)+56;pill(x,489,860,bw,70,GREYP);txt(x,"COPILOT'S OWN ACCESS",489,862,44,CREAM,'center');
 const cu=fin(t,T+.4,.5);x.save();x.strokeStyle=CREAM;x.lineWidth=9;x.lineCap='round';x.beginPath();x.moveTo(489-bw/2+12,860);x.lineTo(489-bw/2+12+(bw-24)*cu,860);x.stroke();x.restore();
 const lit=fin(t,T+.5,.6),sw=tw(x,'SIGNED IN AS YOU',44)+56;
 pill(x,489,1020,sw,70,mixC(GREYP,TEAL,lit));txt(x,'SIGNED IN AS YOU',489,1022,44,mixC(CREAM,INKC,lit),'center');
 comp([['board',0]])}

// ---------- shot 15: only what you may change: your ticket yes, the locked one no ----------
function shot15(t,cam){const x=layer('board',cam),T=SH(15);bgDusk(x,.32,489,760);
 rr(x,112,430,754,330,26,CREAM,INKC,6);txt(x,'YOUR TICKET',150,480,44,INKC,'left');pill(x,430,590,540,70,TEAL);txt(x,'YOU CAN CHANGE IT',430,592,44,INKC,'center');tickMark(x,780,590,34,1);
 const a=fin(t,T+.5,.5);boxIn(x,660,692,a,.9,()=>rr(x,470,650,380,84,16,'#1B1430',TEAL,5),()=>txt(x,'ADD COMMENT',660,694,44,CREAM,'center'));
 rr(x,112,860,754,330,26,'#3A2F55',GREYP,6);padlock(x,760,970,1.5);pill(x,430,1090,560,70,GREYP);txt(x,"YOU CAN'T: LOCKED",430,1092,44,CREAM,'center');
 comp([['board',0]])}

// ---------- shot 16: nothing is sent before your yes; the tap; the dot travels; the meter stays empty, its caption NO SWITCH: DONE IN CHAT eases in once the comment lands (T+1.5, 0.6 s) ----------
function shot16(t,cam){const x=layer('board',cam),T=SH(16);bgDusk(x,.32,489,800);
 const tap=Math.sin(Math.PI*seg(t,T+.7,T+1.0)),go=ease(seg(t,T+.95,T+1.5)),sh=fin(t,T+1.5,.5);
 changeCard(x,430,400,436,300,{tap});
 const MS=.7,e=fin(t,T+.15,.4),p=mpose(t,{x:340,y:524,s:MS,look:.8,lookY:-.1,brow:.4,mouth:.4});
 p.hands={r:arm(p,'r',[430+218-(tw(x,'ALLOW ONCE',44)+64)/2-10,524],e,'shot16 tap')};p.showH={r:e>.25?1:0};mdraw(x,p,cam);
 x.save();x.strokeStyle=TEAL;x.lineWidth=9;x.lineCap='round';x.beginPath();x.moveTo(648,700);x.lineTo(648,960);x.stroke();
 x.fillStyle=AMB;x.strokeStyle=INKC;x.lineWidth=4;x.beginPath();x.arc(648,lerp(780,940,go),17,0,7);x.fill();x.stroke();x.restore();
 rr(x,346,960,520,80,16,'#1B1430',TEAL,5);txt(x,'PROJECT TRACKER',606,1002,44,CREAM,'center');
 lab(x,'NOTHING SENT YET',606,1125,44,AMB,{a:1-sh});
 lab(x,'CUSTOMER CALLED BACK',606,1125,44,CREAM,{a:sh,line:TEAL});
 tapRing(x,430+218-(tw(x,'ALLOW ONCE',44)+64)/2-10,524,seg(t,T+.55,T+1.1));
 meter(x,1230,0,fin(t,T+1.5,.6));
 comp([['board',0]])}

// ---------- shots 17, 18: the menu under ALLOW ONCE; then what it covers ----------
function menuScene(x,t,T,cov){bgDusk(x,.32,489,800);
 changeCard(x,112,410,754,330,{});
 rr(x,112,790,754,250,24,'#1B1430',AMB,6);txt(x,"DON'T ASK AGAIN:",150,842,44,AMB,'left');
 x.fillStyle='rgba(248,233,204,.25)';x.fillRect(142,880,694,3);txt(x,'ALWAYS ALLOW:',150,926,44,CREAM,'left');txt(x,'ADD COMMENT',150,984,44,CREAM,'left');
 if(cov>0){lab(x,['FOR THIS KIND','OF CHANGE ONLY'],489,1170,44,CREAM,{a:cov,line:TEAL})}}
function shot17(t,cam){const x=layer('board',cam),T=SH(17);menuScene(x,t,T,0);comp([['board',0]])}
function shot18(t,cam){const x=layer('board',cam),T=SH(18);menuScene(x,t,T,fin(t,T+.3,.5));comp([['board',0]])}

// ---------- shot 19: WHAT WE LEARNED, the two states of OUR EXAMPLE ----------
function miniMeter(x,l,top,fill,note){txt(x,'APPS YOU SWITCH TO',l+26,top,44,AMB,'left');
 for(let i=0;i<3;i++){const ix=l+26+i*80,iy=top+34,f=i==0?fill:0;rr(x,ix,iy,56,56,12,mixC(PANEL,AMB,f),AMB,5)}
 if(note)txt(x,'NO SWITCH: DONE IN CHAT',l+26,top+122,44,CREAM,'left')}
function shot19(t,cam){const x=layer('board',cam),T=SH(19);bgDusk(x,.3,489,760);dim(x,.35);
 const S='WHAT WE LEARNED',fs=64,w=impW(x,S,fs)+100;rr(x,489-w/2,370,w,124,42,PANEL,AMB,7);imp(x,S,489,434,fs,AMB);
 const l=112,pw=754;
 rr(x,l,530,pw,270,26,'rgba(27,20,48,.97)',GREYP,6);pill(x,l+150,586,236,64,AMB);txt(x,'BEFORE',l+150,588,44,INKC,'center');txt(x,'ONLY READS',l+310,588,44,CREAM,'left');miniMeter(x,l,668,1,false);
 rr(x,l,840,pw,470,26,'rgba(27,20,48,.97)',TEAL,6);pill(x,l+110,896,176,64,TEAL);txt(x,'NOW',l+110,898,44,INKC,'center');pill(x,655,896,tw(x,'ALLOW ONCE',44)+64,64,TEAL);txt(x,'ALLOW ONCE',655,898,44,INKC,'center');
 pill(x,l+290,986,520,64,mixC(GREYP,TEAL,1));txt(x,'SIGNED IN AS YOU',l+290,988,44,INKC,'center');miniMeter(x,l,1066,0,true);
 comp([['board',0]])}

// ---------- shots 20, 21: the takeaway card ----------
function miniCheque(x,cx,cy,k){x.save();x.translate(cx,cy);x.scale(k,k);rr(x,-110,-62,220,124,12,CREAM,INKC,5);x.strokeStyle=TEALD;x.lineWidth=5;x.beginPath();x.moveTo(-84,36);x.lineTo(20,36);x.stroke();
 x.strokeStyle=INKC;x.lineWidth=6;x.lineCap='round';x.lineJoin='round';x.beginPath();for(let i=0;i<SIGP.length;i++){const p=SIGP[i];i?x.lineTo(-80+p[0]*.55,18+p[1]*.55):x.moveTo(-80+p[0]*.55,18+p[1]*.55)}x.stroke();
 for(const yy of [-34,-12])rr(x,-84,yy-4,100,8,4,'rgba(18,10,28,.35)',null);x.restore();tickMark(x,cx+96,cy+54,24,1)}
function takeaway(x,t,T,two){bgDusk(x,.3,489,760);dim(x,.62);
 const cx=489,w=754,h=two?760:520,top=two?400:520;
 rr(x,cx-w/2,top,w,h,40,'rgba(27,20,48,.97)',AMB,7);
 miniCheque(x,cx,top+110,1);
 const fz=Math.min(92,92*660/impW(x,'COPILOT CHANGES',92));
 imp(x,'COPILOT CHANGES',cx,top+250,fz,CREAM);imp(x,'ONLY AS YOU',cx,top+250+fz*1.1,fz,CREAM);
 if(two){const a=fin(t,T+.15,.5),gy=top+250+fz*1.1+110;x.fillStyle='rgba(248,233,204,.25)';x.fillRect(cx-w/2+40,gy-34,w-80,3);
  imp(x,'AFTER YOUR YES',cx,gy+50,Math.min(110,110*660/impW(x,'AFTER YOUR YES',110)),AMB,'center',a);txt(x,'BY DEFAULT',cx,gy+150,48,AMB,'center','900',a)}}
function shot20(t,cam){const x=layer('board',cam),T=SH(20);takeaway(x,t,T,false);comp([['board',0]])}
function shot21(t,cam){const x=layer('board',cam),T=SH(21);takeaway(x,t,T,true);comp([['board',0]])}

// ---------- shots 22, 23: the ask ----------
function shotWave(t,cam,T,e0){const x=layer('board',cam);bgDusk(x,.35,489,760);
 const w=ease(seg(t,T+e0,T+e0+.55)),wv=Math.sin((t-T)*9);
 const p=mpose(t,{x:489,floor:1090,s:.9,look:.05,lookY:0,brow:.45,mouth:.95});
 p.hands={r:arm(p,'r',[489+190*.9+wv*12*w,1090-(STANDY+22)*.9-60+wv*30*w],w,'shotWave')};p.showH={r:w>.3?1:0};
 ground(x,1090);mdraw(x,p,cam);comp([['board',0]])}
function shot22(t,cam){shotWave(t,cam,SH(22),.1)}
function shot23(t,cam){shotWave(t,cam,SH(23),-1)}
function buttons(t,subAt,comAt){const x=ctx;x.setTransform(1,0,0,1,0,0);
 const c=fin(t,subAt,.55),pulse=1+.03*Math.sin((t-subAt)*7);
 if(c>0){x.save();x.translate(489,1265);const sc=lerp(.7,1,c)*pulse;x.scale(sc,sc);x.globalAlpha=c;x.fillStyle=INKC;x.beginPath();x.roundRect(-330,-90,660,180,90);x.fill();pill(x,0,0,640,160,RED);x.fillStyle=CREAM;x.beginPath();x.moveTo(-250,-40);x.lineTo(-250,40);x.lineTo(-186,0);x.closePath();x.fill();
  x.globalAlpha=1;x.restore();x.save();x.globalAlpha=c;txt(x,'Subscribe',539,1270,84,CREAM,'center','800');x.restore()}
 const cc=fin(t,comAt,.55),pu=1+.03*Math.sin((t-comAt)*7);
 if(cc>0){const S='COMMENT',fs=56,w2=tw(x,S,fs)+210,h=140;x.save();x.translate(489,1440);const k=lerp(.7,1,cc)*pu;x.scale(k,k);x.globalAlpha=cc;
  x.lineJoin='round';x.fillStyle=AMB;x.strokeStyle=INKC;x.lineWidth=8;x.beginPath();x.roundRect(-w2/2,-h/2,w2,h,h/2);x.fill();x.stroke();
  const ix=-w2/2+80;x.fillStyle=INKC;x.beginPath();x.roundRect(ix-38,-30,76,52,16);x.fill();x.beginPath();x.moveTo(ix-14,20);x.lineTo(ix-26,44);x.lineTo(ix+8,20);x.closePath();x.fill();x.fillStyle=AMB;for(const dx of [-18,0,18]){x.beginPath();x.arc(ix+dx,-4,5,0,7);x.fill()}
  x.restore();x.save();x.globalAlpha=cc;txt(x,S,489+60,1444,fs,INKC,'center');x.restore()}}

// ---------- overlays in screen space: the corner tag (every frame, inside the safe area) and the BEFORE/NOW tab ----------
function tag(){const x=ctx;x.setTransform(1,0,0,1,0,0);x.save();x.font='800 44px Arial';const S='Copilot Connectors',tw_=x.measureText(S).width,dw=x.measureText(' ·').width;const L0=60,w=26+tw_+dw+18+130+22,cy=134;
 if(L0+w>918)WARN.push('tag too wide '+(L0+w));
 pill(x,L0+w/2,cy,w,68,'rgba(27,20,48,.92)');txt(x,S,L0+26,cy+2,44,AMB,'left','800');txt(x,' ·',L0+26+tw_,cy+2,44,CREAM,'left','800');pill(x,L0+26+tw_+dw+18+65,cy,130,56,AMB);txt(x,'60s',L0+26+tw_+dw+18+65,cy+2,44,INKC,'center','800');x.restore()}
function tab(lab_,col){const x=ctx;x.setTransform(1,0,0,1,0,0);x.save();x.font='900 44px Arial';const w=x.measureText(lab_).width+60;x.restore();const cy=242,L0=60;
 pill(x,L0+w/2,cy,w,66,col);txt(x,lab_,L0+w/2,cy+2,44,INKC,'center','900')}

// ---------- cameras: a linear push on the whole board ----------
const push=(a=1,b=1.1)=>u=>({x:540,y:960,z:lerp(a,b,u),b:[0,0,0]});
const CAM=[()=>({})].concat(Array.from({length:22},()=>push(1,1.1)));
const SHOTS=[null,shot2,shot3,shot4,shot5,shot6,shot7,shot8,shot9,shot10,shot11,shot12,shot13,shot14,shot15,shot16,shot17,shot18,shot19,shot20,shot21,shot22,shot23];
FILM={dur:DUR,cuts:CF,fadeIn:0,fadeOut:0,
 cam(s,u,t){return CAM[s](u,t)},
 draw(t,cam,s){const o=t+1e-6;BOXES.length=0;REACH.length=0;CUR=s+1;
  if(!s)drawTitle(o);else SHOTS[s](o,cam);
  if(s==22)buttons(o,SH(23)+.15,SH(23)+.95);
  tag();
  if(s>=4&&s<=8)tab('BEFORE',AMB);if(s>=9&&s<=17)tab('NOW',TEAL);
  const fo=seg(o,DUR-.45,DUR-.03);if(fo>0)fadeTo(ctx,fo)},
 plants(){return {}}};
// ---------- sound events (the mix is in audio_mix.py): a brush on every cut, pops on cards and labels ----------
for(let i=1;i<CF.length-1;i++)say(ST(i),LOUD.includes(i)?'cutL':'cut');
for(const t of [SH(2)+.15,SH(2)+.35,SH(2)+.55,SH(4)+.3,SH(5)+.5,SH(6)+.3,SH(6)+.9,SH(9)+.3,SH(10)+.3,SH(10)+1.3,SH(13)+.15,SH(14)+.4,SH(15)+.5,SH(16)+.7,SH(16)+1.5,SH(18)+.3,SH(21)+.15,SH(23)+.15,SH(23)+.95])say(t,'tick');
for(const t of [SH(6)+.35,SH(6)+.95,SH(10)+.35,SH(12)+.25])say(t,'pen');
for(const t of [SH(12)+.85])say(t,'stamp');
