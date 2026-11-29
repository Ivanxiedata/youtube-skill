// Episode: Google Workspace MCP, told as paying online with a bank card. You = the mascot (coral hoodie, amber visor with a dusk-purple band); the AI agent = a robot with a teal screen for a head.
// Vertical 1080x1920. 24 shots (beats.md's 22, with shot 20 and shot 22 split at a measured pause so none passes 5 s). Voice laid in at VOICE_AT (audio_mix.py): film time = voice time + .3.
// Every cut time below is a FILM second taken from a measured silence of vo.wav (the pauses after "M C P,", "door:", commas, line gaps), never typed by hand (L36, L53).
// Rules: no setLineDash; every stroke setting sits inside save/restore; no Math.random. Every text is 44 px or more and drawn at scale 1.0. Digits drawn: 1 (OUR EXAMPLE: 1 REPLY) and 60s.
const AMB='#FFC66E',TEAL='#2DB2AE',CREAM='#F8E9CC',INKC='#120A1C',RED='#E4493F',DARK='#1B1430',PANEL='#2A1F42',MINT='#BFF2EE',GREY='#8C8299',GREYL='#C9C0D6',DUSK='#2A1C46';
const WARN=[];window.WARN=WARN;
function txt(x,s,X,Y,size,col,al='left',wt='900',a=1){if(a<=0)return;if(size<44)size=44;x.save();x.globalAlpha*=a;x.fillStyle=col;x.font=`${wt} ${size}px Arial`;x.textAlign=al;x.textBaseline='middle';x.fillText(s,X,Y);x.restore()}
function pill(x,X,Y,w,h,fill,a=1){x.save();x.globalAlpha*=a;x.fillStyle=fill;x.beginPath();x.roundRect(X-w/2,Y-h/2,w,h,h/2);x.fill();x.restore()}
function rr(x,l,t,w,h,r,fill,stroke,lw=3){x.save();x.beginPath();x.roundRect(l,t,w,h,r);if(fill){x.fillStyle=fill;x.fill()}if(stroke){x.strokeStyle=stroke;x.lineWidth=lw;x.stroke()}x.restore()}
const fin=(t,a,d=.5)=>ease(seg(t,a,a+d));
function imp(x,s,X,Y,size,col,al='center'){x.save();x.font=`bold ${size}px Impact, "Arial Black", sans-serif`;x.textAlign=al;x.textBaseline='middle';x.lineJoin='round';x.lineWidth=size*.17;x.strokeStyle=INKC;x.strokeText(s,X,Y);x.fillStyle=col;x.fillText(s,X,Y);x.restore()}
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

/* THE CLOCK: cut times of the 24 shots (film seconds) = measured silences of vo.wav + .3 (the title cut sits in the pause after "M C P,", L36) */
const TS=[0,2.50,4.61,5.74,8.28,11.40,15.35,17.72,20.85,23.55,25.74,28.49,31.02,33.25,36.13,37.88,40.30,42.70,45.25,46.88,48.61,51.69,54.75,56.17];
const DUR=59.8;
const CF=TS.map(t=>Math.round(t*30)).concat([Math.round(DUR*30)]);
const ST=i=>CF[i]/30;

// ---------- the cast: the mascot with the teller's visor, the robot agent ----------
const BL=[2.4,4.9,7.3,9.9,12.2,15.6,17.9,21.3,24.7,27.9,31.2,34.6,38.1,41.5,45.2,49.4,52.6,55.1];
function bodyT(x,p){x.translate(p.x,p.y);x.scale(p.s,p.s)}
function headT(x,p){bodyT(x,p);x.translate(p.headX||0,-HR-20+Math.sin(p.breath||0)*3+(p.headY||0));x.rotate(p.tilt||0)}
/* the amber visor with a dusk-purple band, in head-local units (head radius 96); its lower edge stays above the brows */
function visor(x){x.save();x.lineJoin='round';x.lineWidth=5;x.strokeStyle=INKC;
 x.fillStyle=AMB;x.beginPath();x.moveTo(-94,-50);x.quadraticCurveTo(-70,-124,0,-124);x.quadraticCurveTo(70,-124,94,-50);x.quadraticCurveTo(0,-66,-94,-50);x.closePath();x.fill();x.stroke();
 x.fillStyle='#3B2A6B';x.beginPath();x.roundRect(-96,-78,192,26,8);x.fill();x.stroke();
 x.fillStyle=AMB;x.beginPath();x.roundRect(34,-60,118,18,9);x.fill();x.stroke();x.restore()}
function mascot(x,t,cam,o){const s=o.s||.7,p={x:o.x,y:o.y!==undefined?o.y:standY(o.floor,s),s,face:1,breath:t*2,blink:blinkAt(t,BL),hands:o.hands||{},showH:o.showH||{},look:o.look===undefined?.4:o.look,lookY:o.lookY===undefined?.1:o.lookY,brow:o.brow===undefined?.2:o.brow,mouth:o.mouth===undefined?.5:o.mouth,mouthW:28,tilt:o.tilt||0,noLegs:!!o.noLegs};
 actor(x,'hero',HERO,p,cam);x.save();headT(x,p);visor(x);x.restore();return p}
const ROBOT={skin:'#187E86',cloth:'#4A4262',hood:'#383152',hand:'#C9C0D6',face:INK,leg:'#2C2A49',shoe:'#17141F',finger:INK};
const HP_T={frame:'#187E86',ear:'#0E4A50',s1:'#46D0CB',s2:TEAL,face:'#0B3A40'};
/* a robot head (teal screen face), centre (cx,cy), scale k */
function robotHead(x,cx,cy,k,t=0,ph=0){x.save();x.translate(cx,cy);x.scale(k,k);const hp=HP_T;
 x.fillStyle=hp.ear;x.beginPath();x.roundRect(-114,-22,26,52,9);x.roundRect(88,-22,26,52,9);x.fill();
 rr(x,-98,-84,196,180,24,hp.frame,hp.ear,5);
 const g=x.createLinearGradient(0,-70,0,82);g.addColorStop(0,hp.s1);g.addColorStop(1,hp.s2);x.fillStyle=g;x.beginPath();x.roundRect(-84,-70,168,152,14);x.fill();
 const bl=blinkAt(t+ph,BL);x.fillStyle=hp.face;for(const sx of [-1,1]){x.beginPath();x.roundRect(sx*38-12,-26+(bl>.5?17:0),24,bl>.5?6:40,10);x.fill()}
 x.strokeStyle=hp.face;x.lineWidth=9;x.lineCap='round';x.beginPath();x.moveTo(-34,36);x.quadraticCurveTo(0,58,34,36);x.stroke();x.restore()}
/* the robot agent: a dusk-grey body, a teal screen for a head. o.p gives a ready pose (a walk), else x, floor or y, s */
function robot(x,t,cam,o){const s=o.s||.6,p=o.p||{x:o.x,y:o.y!==undefined?o.y:standY(o.floor,s),s,face:o.face||1,breath:t*2,noLegs:!!o.noLegs,hands:o.hands||{},showH:o.showH||{}};p.noFace=true;
 actor(x,o.id||'robot',ROBOT,p,cam);robotHead(x,p.x+(p.headX||0)*p.s,p.y+(-HR-20+Math.sin(p.breath||0)*3-4)*p.s,p.s*1.05,t,o.ph||0);return p}

// ---------- the world ----------
function bgDusk(x,warm=.3,cx=489,cy=700){let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1F1636');g.addColorStop(1,'#2E1F4A');x.fillStyle=g;x.fillRect(-900,-600,W+1800,H+1200);
 g=x.createRadialGradient(cx,cy,60,cx,cy,1100);g.addColorStop(0,`rgba(255,196,130,${warm})`);g.addColorStop(1,'rgba(255,170,110,0)');x.fillStyle=g;x.fillRect(-900,-600,W+1800,H+1200);
 x.fillStyle='rgba(255,226,190,.07)';for(let i=0;i<7;i++)x.fillRect(-900,330+i*88,W+1800,4)}
function ground(x,y){x.fillStyle='#3B2F5C';x.fillRect(-900,y,W+1800,900);x.fillStyle='rgba(255,226,190,.35)';x.fillRect(-900,y,W+1800,5)}
function dim(x,a=.78){x.save();x.fillStyle=`rgba(12,6,20,${a})`;x.fillRect(-900,-600,W+1800,H+1200);x.restore()}
/* a laptop: screen box (l,t,w,h) and a base under it */
function laptop(x,l,t,w,h){rr(x,l,t,w,h,22,'#14101F',GREYL,6);rr(x,l-34,t+h+4,w+68,30,15,'#4A3E70',INKC,4)}
/* a chair seen from the side, facing right: seat y, back x */
function chair(x,cx,seatY){x.save();x.fillStyle='#4A3E70';x.strokeStyle=INKC;x.lineWidth=5;x.lineJoin='round';
 x.beginPath();x.roundRect(cx-70,seatY-230,34,240,14);x.fill();x.stroke();x.beginPath();x.roundRect(cx-70,seatY,170,36,14);x.fill();x.stroke();
 x.fillStyle='#2C2A49';x.fillRect(cx-6,seatY+36,22,120);x.restore()}
function envelope(x,cx,cy,w,k=1,col=CREAM){x.save();x.translate(cx,cy);x.scale(k,k);const h=w*.68;rr(x,-w/2,-h/2,w,h,10,col,INKC,5);x.strokeStyle=INKC;x.lineWidth=5;x.lineJoin='round';x.beginPath();x.moveTo(-w/2+6,-h/2+6);x.lineTo(0,h*.1);x.lineTo(w/2-6,-h/2+6);x.stroke();x.restore()}
/* the amber barrier arm: hinge (hx,hy), length len, ang 0 = standing up (closed), 1 = lying to the right (open) */
function gate(x,hx,hy,len,open){x.save();x.translate(hx,hy);x.rotate(open*Math.PI/2);x.lineJoin='round';
 rr(x,-14,-len,28,len,8,AMB,INKC,5);x.fillStyle=INKC;for(let i=0;i<4;i++)x.fillRect(-14,-len+16+i*(len-30)/4,28,10);x.restore();
 rr(x,hx-34,hy-6,68,40,10,'#4A3E70',INKC,5);x.fillStyle=AMB;x.beginPath();x.arc(hx,hy+14,9,0,7);x.fill()}
/* a key, amber, pointing right; centre (cx,cy), length len */
function keyShape(x,cx,cy,len,rot=0){x.save();x.translate(cx,cy);x.rotate(rot);x.lineJoin='round';x.fillStyle=AMB;x.strokeStyle=INKC;x.lineWidth=6;
 const r=len*.17;x.beginPath();x.arc(-len/2+r,0,r,0,7);x.fill();x.stroke();x.fillStyle='#2A1C46';x.beginPath();x.arc(-len/2+r,0,r*.42,0,7);x.fill();
 x.fillStyle=AMB;x.beginPath();x.roundRect(-len/2+2*r-4,-9,len-2*r,18,6);x.fill();x.stroke();
 for(const [px,hh] of [[len/2-26,30],[len/2-62,22]]){x.beginPath();x.roundRect(px-9,0,18,hh,4);x.fill();x.stroke()}x.restore()}
function tickMark(x,cx,cy,r,a=1,col=TEAL){if(a<=0)return;x.save();x.globalAlpha*=a;x.fillStyle=col;x.strokeStyle=INKC;x.lineWidth=5;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.stroke();
 x.strokeStyle=INKC;x.lineWidth=r*.28;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(cx-r*.45,cy+r*.02);x.lineTo(cx-r*.1,cy+r*.38);x.lineTo(cx+r*.5,cy-r*.32);x.stroke();x.restore()}
function fingerprint(x,cx,cy,r,col=TEAL,lw=9){x.save();x.strokeStyle=col;x.lineWidth=lw;x.lineCap='round';
 for(let i=0;i<4;i++){const rr_=r*(.3+.22*i);x.beginPath();x.arc(cx,cy+r*.1,rr_,Math.PI*1.12,Math.PI*1.98);x.stroke()}
 x.beginPath();x.moveTo(cx,cy+r*.1);x.lineTo(cx,cy+r*.7);x.stroke();x.restore()}
function bankCard(x,cx,cy,w,rot=0,k=1){x.save();x.translate(cx,cy);x.rotate(rot);x.scale(k,k);const h=w*.63;rr(x,-w/2,-h/2,w,h,w*.07,AMB,INKC,6);
 x.fillStyle='#D9962A';x.fillRect(-w/2+3,-h/2+h*.22,w-6,h*.16);rr(x,-w/2+w*.08,-h*.02,w*.2,h*.2,6,'#FFE2A4',INKC,4);
 x.fillStyle='rgba(18,10,28,.35)';for(const yy of [.36,.46]){x.beginPath();x.roundRect(-w/2+w*.08,h*yy,w*.58,h*.045,6);x.fill()}x.restore()}
/* a phone, body (l,t,w,h); returns the screen rect */
function phone(x,l,t,w,h){rr(x,l,t,w,h,40,'#120A1C',CREAM,6);rr(x,l+14,t+14,w-28,h-28,28,'#241A3C',null);return {l:l+14,t:t+14,w:w-28,h:h-28}}
/* a tap marker: a cream ring that shrinks onto (cx,cy) */
function tapRing(x,cx,cy,u){if(u<=0||u>=1)return;x.save();x.strokeStyle=CREAM;x.lineWidth=7;x.globalAlpha*=Math.sin(u*Math.PI);x.beginPath();x.arc(cx,cy,lerp(70,30,u),0,7);x.stroke();x.restore()}
// the approval phone: two buttons; tap 0..1 presses ALLOW ONCE; a is its entrance (the box scales, the text stays at scale 1.0)
function approvalPhone(x,l,t,w,h,a=1,tap=0){const bw=w-80,bx=l+w/2,b1=t+h*.5-76,b2=t+h*.5+76,k=1-.05*tap;
 boxIn(x,bx,t+h/2,a,.92,()=>{phone(x,l,t,w,h);x.save();x.fillStyle='rgba(248,233,204,.25)';x.beginPath();x.roundRect(bx-40,t+30,80,8,4);x.fill();x.restore();
  x.save();x.translate(bx,b1);x.scale(k,k);rr(x,-bw/2,-44,bw,88,44,mixC(TEAL,'#6FE0DB',tap),INKC,5);x.restore();rr(x,bx-bw/2,b2-44,bw,88,44,GREY,INKC,5)},
  ()=>{txt(x,'ALLOW ONCE',bx,b1+2,44,DARK,'center');txt(x,"DON'T ALLOW",bx,b2+2,44,DARK,'center')});
 return {b1,b2,bx}}
// the bank-app phone: a card "CONFIRM THIS PAYMENT" over a teal fingerprint mark
function bankPhone(x,l,t,w,h,a=1,press=0){const bx=l+w/2;
 boxIn(x,bx,t+h/2,a,.92,()=>{phone(x,l,t,w,h);rr(x,l+34,t+50,w-68,h-100,26,'#3B2F5C',TEAL,5);fingerprint(x,bx,t+h-170,64,mixC(TEAL,MINT,press),10)},
  ()=>{txt(x,'CONFIRM THIS',bx,t+108,44,CREAM,'center');txt(x,'PAYMENT',bx,t+166,44,CREAM,'center')});
 return {fx:bx,fy:t+h-170+6}}

// ---------- the step cards of OUR EXAMPLE: DRAFT and SEND, each state tied to its own drawing (L34) ----------
const STN={lines:[],col:CREAM,fill:'#1B1430',edge:GREYL},STR={lines:['RAN'],col:GREYL,fill:'#2B2440',edge:GREY},
 STA={lines:['RAN ALONE · PRIVATE'],col:MINT,fill:'#0E3F44',edge:TEAL},STW={lines:['WAITS FOR YOUR YES','· BY DEFAULT'],col:AMB,fill:'#3A2A14',edge:AMB},
 STS={lines:['SENT','· YOU SAID YES'],col:MINT,fill:'#0E3F44',edge:TEAL};
function stepCard(x,top,name,s0,s1,u,h,fz=44){const w=766,l=489-w/2,fill=mixC(s0.fill,s1.fill,u),edge=mixC(s0.edge,s1.edge,u);
 rr(x,l,top,w,h,26,fill,edge,6);imp(x,name,l+30,top+h/2+2,50,CREAM,'left');
 const nx=l+30+Math.max(impW(x,'DRAFT',50),impW(x,'SEND',50))+26;
 for(const [st,al] of [[s0,1-u],[s1,u]]){if(al<=0||!st.lines.length)continue;const lh=fz*1.28;
  st.lines.forEach((s,i)=>{const wd=tw(x,s,fz);if(nx+wd>l+w-14)WARN.push('state too wide '+s+' '+Math.round(nx+wd-l-w));txt(x,s,nx,top+h/2-(st.lines.length-1)*lh/2+i*lh+2,fz,st.col,'left','900',al)})}}
// the doorway: wall band, cream frame, dark inside; closed draws the door leaf with a lock
function wall(x,y0,y1){x.fillStyle='#35275A';x.fillRect(-900,y0,W+1800,y1-y0);x.fillStyle='rgba(18,10,28,.22)';for(let y=y0+60;y<y1;y+=60)x.fillRect(-900,y,W+1800,4);x.fillStyle='rgba(255,226,190,.28)';x.fillRect(-900,y0,W+1800,5)}
function doorway(x,cx,top,w,h,o={}){rr(x,cx-w/2-16,top-16,w+32,h+16,18,CREAM,INKC,5);rr(x,cx-w/2,top,w,h,10,'#0F0A1A',null);
 if(o.closed){rr(x,cx-w/2,top,w,h,10,'#5A4A88',INKC,5);for(const [dx,dy,dw,dh] of [[.1,.06,.8,.36],[.1,.5,.8,.44]])rr(x,cx-w/2+w*dx,top+h*dy,w*dw,h*dh,10,'#4A3E70','rgba(18,10,28,.5)',4);
  x.fillStyle=AMB;x.beginPath();x.arc(cx+w*.34,top+h*.5,18,0,7);x.fill();x.strokeStyle=INKC;x.lineWidth=4;x.stroke();x.fillStyle=INKC;x.beginPath();x.arc(cx+w*.34,top+h*.5,6,0,7);x.fill();x.fillRect(cx+w*.34-3,top+h*.5,6,16)}}
function scanner(x,cx,top,w,h,a=1){x.save();x.globalAlpha*=a;x.strokeStyle=TEAL;x.lineWidth=16;x.lineJoin='round';x.beginPath();x.roundRect(cx-w/2-6,top-6,w+12,h+12,16);x.stroke();
 x.fillStyle='rgba(45,178,174,.16)';x.fillRect(cx-w/2,top,w,h);x.restore()}

// ---------- shot 1 (index 1): the door, its sign, nine tiles behind it, the robot walks up ----------
const TILES=['GMAIL','DRIVE','DOCS','SHEETS','SLIDES','CALENDAR','CHAT','TASKS','PEOPLE'];
const walk1=makeWalk({pts:[[140,1400],[300,1400]],t0:ST(1)+.15,t1:ST(1)+1.75,steps:3,scale:()=>.55});
function shot1(t,cam){const x=layer('board',cam),T=ST(1);bgDusk(x,.32,489,720);wall(x,330,1020);
 rr(x,139,360,700,84,20,AMB,INKC,6);txt(x,'GOOGLE WORKSPACE MCP',489,404,44,DARK,'center');
 lab(x,"YOUR AI AGENT'S DOOR",489,496,44,CREAM,{a:1});
 doorway(x,489,570,612,440);
 TILES.forEach((s,i)=>{const col=i%2,row=Math.floor(i/2),cx=i==8?489:(col?644:334),cy=630+row*82;rr(x,cx-148,cy-35,296,70,16,'#1B1430',TEAL,5);txt(x,s,cx,cy+2,44,CREAM,'center')});
 ground(x,1020);
 const q=walk1.at(t),p={x:q.c[0],y:standY(q.c[1],q.s),s:q.s,face:1,breath:t*2};walkPose(p,q);robot(x,t,cam,{p,ph:0});
 comp([['board',0]])}

// ---------- shot 2: the robot at a laptop; the email card with the SEND button ----------
function shot2(t,cam){const x=layer('board',cam),T=ST(2);bgDusk(x,.32,489,760);
 robot(x,t,cam,{x:215,y:900,s:.75,noLegs:true});ground(x,1030);
 laptop(x,380,550,500,440);
 const a=fin(t,T+.12,.5);
 boxIn(x,630,770,a,.9,()=>{rr(x,400,570,460,400,22,CREAM,INKC,6);for(const yy of [700,760,820])rr(x,430,yy-12,400,24,12,'#B9AFC9',null);rr(x,520,877,220,76,38,DUSK,INKC,5)},
  ()=>{txt(x,'TO: CLIENT',430,622,44,DARK,'left');txt(x,'SEND',630,917,44,CREAM,'center')});
 lab(x,'OUR EXAMPLE: 1 REPLY',489,452,44,AMB,{a});
 comp([['board',0]])}

// ---------- shot 3: SEND pulses, the envelope waits behind the amber gate, the phone asks ----------
function shot3(t,cam){const x=layer('board',cam),T=ST(3);bgDusk(x,.32,489,860);ground(x,1440);
 const l=112,ct=370,cw=470,ch=330;rr(x,l,ct,cw,ch,24,CREAM,INKC,6);txt(x,'TO: CLIENT',l+30,ct+56,44,DARK,'left');for(const yy of [ct+122,ct+170,ct+218])rr(x,l+30,yy-11,cw-60,22,11,'#B9AFC9',null);
 const pu=.5+.5*Math.sin((t-T)*8);x.save();x.globalAlpha*=.35+.45*pu;rr(x,l+cw/2-125,ct+ch-110,250,96,48,null,AMB,9);x.restore();
 rr(x,l+cw/2-105,ct+ch-100,210,76,38,DUSK,INKC,5);txt(x,'SEND',l+cw/2,ct+ch-60,44,CREAM,'center');
 envelope(x,690,560,170);gate(x,818,650,170,0);
 lab(x,'BY DEFAULT',489,790,44,AMB,{a:fin(t,T+.5,.5)});
 const MX=260,MS=.6,e=fin(t,T+.1,.5),hr=[lerp(97.5,200,e),lerp(220,4,e)];if(Math.hypot(hr[0]-73.5,hr[1]-34)>195)WARN.push('shot3 reach');
 const mp=mascot(x,t,cam,{x:MX,floor:1440,s:MS,hands:{r:hr},showH:{r:e>.25?1:0},look:.7,lookY:.1,brow:.3,mouth:.4});
 const pa=fin(t,T+.4,.5),hw=h2w(mp,'r');
 if(pa>0)approvalPhone(x,hw[0]+8,hw[1]-210,410,380,pa);
 comp([['board',0]])}

// ---------- shot 4: the mascot holds up a big amber bank card ----------
function shot4(t,cam){const x=layer('board',cam),T=ST(4);bgDusk(x,.34,489,820);ground(x,1470);
 const MX=300,MS=1.0,e=fin(t,T+.25,.55),hr=[lerp(97.5,170,e),lerp(220,-72,e)];if(Math.hypot(hr[0]-73.5,hr[1]-34)>195)WARN.push('shot4 reach');
 const mp=mascot(x,t,cam,{x:MX,floor:1470,s:MS,hands:{r:hr},showH:{r:e>.25?1:0},look:.5,lookY:-.3,brow:.5,mouth:.8});
 const hw=h2w(mp,'r'),k=ease(seg(e,.3,1));if(k>0)bankCard(x,hw[0]+165*k,hw[1]-125*k,380,-.1,.55+.45*k);
 comp([['board',0]])}

// ---------- shots 5 and 6: BEFORE, a card payment on a laptop; the mascot sits at the desk ----------
function checkout(x,t,state,press){ // state 0 PAY .. 1 PAID (cross-fade)
 laptop(x,380,540,500,430);rr(x,404,564,452,382,14,'#EDE3D0',INKC,4);
 rr(x,430,590,400,96,14,'#2A1F42',null);for(let g=0;g<4;g++)for(let d=0;d<4;d++){x.fillStyle=CREAM;x.beginPath();x.arc(462+g*98+d*20,638,7,0,7);x.fill()}
 const k=1-.06*press;x.save();x.translate(630,820);x.scale(k,k);rr(x,-110,-48,220,96,48,mixC(AMB,TEAL,state),INKC,5);x.restore();
 txt(x,'PAY',630,822,52,DARK,'center','900',1-state);txt(x,'PAID',630,822,52,DARK,'center','900',state);tickMark(x,756,780,26,state)}
function shot5(t,cam){const x=layer('board',cam),T=ST(5);bgDusk(x,.32,489,860);
 mascot(x,t,cam,{x:215,y:900,s:.75,noLegs:true,look:.8,lookY:.1,brow:.2,mouth:.4});ground(x,1030);
 const press=Math.sin(Math.PI*seg(t,T+1.2,T+1.5)),st=fin(t,T+1.4,.6);checkout(x,t,st,press);
 bankCard(x,520,1210,300,-.06);
 comp([['board',0]])}
function shot6(t,cam){const x=layer('board',cam),T=ST(6);bgDusk(x,.32,489,860);
 mascot(x,t,cam,{x:215,y:900,s:.75,noLegs:true,look:.8,lookY:.1,brow:.2,mouth:.2});ground(x,1030);
 checkout(x,t,1,0);bankCard(x,520,1210,300,-.06);
 // the mascot's own phone lies dark on the desk (a flat shape: nothing on it)
 x.save();x.translate(790,1215);x.rotate(.05);rr(x,-100,-52,200,104,20,'#0C0814',CREAM,5);x.fillStyle='rgba(248,233,204,.12)';x.beginPath();x.moveTo(-84,-36);x.lineTo(-20,-36);x.lineTo(-50,36);x.lineTo(-84,36);x.fill();x.restore();
 lab(x,'NO SECOND CHECK',489,440,44,AMB,{a:fin(t,T+.3,.5)});
 comp([['board',0]])}

// ---------- shot 7: BEFORE, the mascot signs in and hands the robot the key ----------
function shot7(t,cam){const x=layer('board',cam),T=ST(7);bgDusk(x,.32,489,800);ground(x,1440);
 const sa=fin(t,T+.05,.5);boxIn(x,489,470,1,.9,()=>rr(x,249,390,480,170,24,'#14101F',GREYL,6),()=>{});
 rr(x,299,412,380,20,10,'#4A3E70',null);rr(x,359,450,260,84,42,TEAL,INKC,5);txt(x,'SIGN IN',489,494,44,DARK,'center');
 envelope(x,489,760,300);txt(x,'GMAIL',489,800,44,DARK,'center');
 const MS=.62,MX=235,RX=745,floor=1440,e=fin(t,T+.3,.6);
 const hrM=[lerp(97.5,176,e),lerp(220,2,e)],hrR=[lerp(-97.5,-176,e),lerp(220,2,e)];
 const mp=mascot(x,t,cam,{x:MX,floor,s:MS,hands:{r:hrM},showH:{r:e>.25?1:0},look:.8,lookY:.2,brow:.4,mouth:.5});
 const rp=robot(x,t,cam,{x:RX,floor,s:MS,face:-1,hands:{l:hrR},showH:{l:e>.25?1:0},ph:1.1});
 const hm=h2w(mp,'r'),hr_=h2w(rp,'l'),ka=ease(seg(e,.35,1));
 if(ka>0)keyShape(x,(hm[0]+hr_[0])/2,(hm[1]+hr_[1])/2,Math.max(150,hr_[0]-hm[0]+90)*(.5+.5*ka),0);
 lab(x,['GIVEN','AT SIGN-IN'],489,1300,44,AMB,{a:fin(t,T+.9,.5)});
 comp([['board',0]])}

// ---------- shot 8: the key turns in the door; the stamp; both steps run, grey ----------
function strip(x,top,dState,sState,dU,sU,dh,sh_,gap){lab(x,'OUR EXAMPLE: 1 REPLY',489,top,44,AMB,{});
 stepCard(x,top+50,'DRAFT',dState[0],dState[1],dU,dh);stepCard(x,top+50+dh+gap,'SEND',sState[0],sState[1],sU,sh_);return top+50+dh+gap+sh_}
function shot8(t,cam){const x=layer('board',cam),T=ST(8);bgDusk(x,.32,489,640);wall(x,330,900);
 doorway(x,300,590,200,280,{closed:true});
 const lx=368,ly=730,r=kf(t,[[T+.15,0],[T+.85,-.95]]);x.save();x.translate(lx-4,ly);x.rotate(r);keyShape(x,-90,0,190,0);x.restore();
 const ea=ease(seg(t,T+1.6,T+2.3));if(ea<1)envelope(x,lerp(700,790,ea),lerp(740,640,ea),160,1-ea);
 const sa=fin(t,T+.95,.5);
 boxIn(x,489,450,sa,.82,()=>{x.save();x.translate(489,450);x.rotate(-.035);x.translate(-489,-450);rr(x,139,380,700,170,24,'#14101F',AMB,8);x.restore()},
  ()=>{imp(x,'IMPLIED YOUR OK',489,430,Math.min(84,84*610/impW(x,'IMPLIED YOUR OK',84)),AMB);txt(x,'GOOGLE SAYS',489,505,44,CREAM,'center')});
 const u=fin(t,T+1.45,.6);strip(x,960,[STN,STR],[STN,STR],u,u,130,130,16);
 lab(x,'THE KEY WAS ENOUGH',489,1395,44,AMB,{a:fin(t,T+1.9,.5)});
 comp([['board',0]])}

// ---------- shots 9, 10: the mascot clicks one button at a time; the robot works alone, the chair empty ----------
function appsLaptop(x,t,clicks){laptop(x,330,560,360,400);rr(x,350,580,320,360,12,'#EDE3D0',INKC,4);
 for(let i=0;i<3;i++){const f=clicks?Math.sin(Math.PI*seg(t,clicks[i],clicks[i]+.45)):0;rr(x,380,615+i*100,260,70,35,mixC('#8F84B0',AMB,f),INKC,4)}}
function shot9(t,cam){const x=layer('board',cam),T=ST(9);bgDusk(x,.32,489,860);
 chair(x,225,985);mascot(x,t,cam,{x:215,y:905,s:.75,noLegs:true,look:.8,lookY:.2,brow:.3,mouth:.4});ground(x,1030);
 appsLaptop(x,t,[T+.3,T+.9,T+1.5]);
 lab(x,'APPS AT YOUR PACE',489,1210,44,AMB,{a:fin(t,T+.2,.5)});
 comp([['board',0]])}
function shot10(t,cam){const x=layer('board',cam),T=ST(10);bgDusk(x,.32,489,860);
 chair(x,225,985);robot(x,t,cam,{x:805,y:905,s:.75,noLegs:true,face:-1,ph:.7});ground(x,1030);
 appsLaptop(x,t,null);
 for(let i=0;i<3;i++){const u=seg(t,T+.2+i*.6,T+1.3+i*.6);if(u>0&&u<1){const e=ease(u);envelope(x,lerp(480,540,e),lerp(700,500,e),lerp(110,60,e))}}
 lab(x,'AGENTS ACTING ALONE',489,1210,44,AMB,{a:fin(t,T+.2,.5)});
 comp([['board',0]])}

// ---------- shots 11, 12: NOW, the bank asks; the mascot touches the fingerprint ----------
function bank(x,cx,cy,k=1){x.save();x.translate(cx,cy);x.scale(k,k);x.fillStyle=AMB;x.strokeStyle=INKC;x.lineWidth=5;x.lineJoin='round';x.beginPath();x.moveTo(-120,-60);x.lineTo(0,-120);x.lineTo(120,-60);x.closePath();x.fill();x.stroke();
 for(const px of [-90,-30,30,90]){x.beginPath();x.roundRect(px-14,-52,28,96,6);x.fill();x.stroke()}x.beginPath();x.roundRect(-130,50,260,30,8);x.fill();x.stroke();x.restore()}
function shot11(t,cam){const x=layer('board',cam),T=ST(11);bgDusk(x,.32,489,860);ground(x,1440);
 bank(x,489,500,1.1);
 const MS=.7,MX=230,e=fin(t,T+.1,.5),hr=[lerp(97.5,200,e),lerp(220,-30,e)];if(Math.hypot(hr[0]-73.5,hr[1]-34)>195)WARN.push('shot11 reach');
 const mp=mascot(x,t,cam,{x:MX,floor:1440,s:MS,hands:{r:hr},showH:{r:e>.25?1:0},look:.8,lookY:-.1,brow:.4,mouth:.6});
 const hw=h2w(mp,'r');bankPhone(x,hw[0]+8,650,470,640,fin(t,T+.35,.5));
 comp([['board',0]])}
function checkout2(x,t,state,press,wait){const dy=-120;x.save();x.translate(0,dy);
 laptop(x,380,540,500,430);rr(x,404,564,452,382,14,'#EDE3D0',INKC,4);
 rr(x,430,590,400,96,14,'#2A1F42',null);for(let g=0;g<4;g++)for(let d=0;d<4;d++){x.fillStyle=CREAM;x.beginPath();x.arc(462+g*98+d*20,638,7,0,7);x.fill()}
 const k=1-.06*press;x.save();x.translate(630,790);x.scale(k,k);rr(x,-110,-48,220,96,48,mixC(AMB,TEAL,state),INKC,5);x.restore();
 txt(x,'PAY',650,792,52,DARK,'center','900',1-state);txt(x,'PAID',630,792,52,DARK,'center','900',state);tickMark(x,756,750,26,state);
 if(wait*(1-state)>0){x.save();x.globalAlpha*=(1-state);x.strokeStyle=DARK;x.lineWidth=7;x.beginPath();x.arc(548,792,24,0,7);x.stroke();x.beginPath();x.moveTo(548,792);x.lineTo(548,776);x.moveTo(548,792);x.lineTo(560,796);x.stroke();x.restore();
  txt(x,'WAITING FOR YOU',630,886,44,DARK,'center','900',1-state)}
 x.restore()}
function shot12(t,cam){const x=layer('board',cam),T=ST(12);bgDusk(x,.32,489,760);ground(x,1440);
 const st=fin(t,T+1.15,.6),press=Math.sin(Math.PI*seg(t,T+1.0,T+1.3));
 checkout2(x,t,st,0,1);
 const MS=.5,MX=330,hr=[200,6],mp=mascot(x,t,cam,{x:MX,floor:1440,s:MS,hands:{r:hr},showH:{r:1},look:.8,lookY:.1,brow:.4,mouth:.5});
 const hw=h2w(mp,'r'),bp=bankPhone(x,hw[0]+8,935,400,430,1,press);
 tapRing(x,bp.fx,bp.fy,seg(t,T+.7,T+1.3));
 comp([['board',0]])}

// ---------- shot 13: the scanner in the door; DRAFT and SEND pass through one after the other ----------
function chip(x,cx,cy,name,tk){rr(x,cx-85,cy-40,170,80,22,'#1B1430',CREAM,5);imp(x,name,cx,cy+2,Math.min(44,44*140/impW(x,name,44)),CREAM);if(tk>0)tickMark(x,cx+80,cy-46,22,tk)}
function shot13(t,cam){const x=layer('board',cam),T=ST(13);bgDusk(x,.32,489,700);wall(x,330,1010);
 doorway(x,489,420,380,520);scanner(x,489,420,380,520);ground(x,1010);
 for(const [nm,y,a,b] of [['DRAFT',640,T+.4,T+1.3],['SEND',760,T+1.3,T+2.2]]){const e=ease(seg(t,a,b)),cx=lerp(197,784,e);chip(x,cx,y,nm,ease(seg(e,.55,.8)))}
 comp([['board',0]])}

// ---------- shot 14: beside the door, the company's rules; a tick lands on each row ----------
function shot14(t,cam){const x=layer('board',cam),T=ST(14);bgDusk(x,.32,489,700);wall(x,330,770);
 doorway(x,489,410,260,300);scanner(x,489,410,260,300);
 const bt=815,bh=470;rr(x,112,bt,766,bh,26,'rgba(27,20,48,.97)',AMB,6);txt(x,"YOUR COMPANY'S RULES",489,bt+52,48,AMB,'center');
 x.fillStyle='rgba(248,233,204,.25)';x.fillRect(142,bt+96,706,3);
 const rows=[['PERMISSIONS',bt+170,'SAME AS YOURS'],['DATA-LOSS RULES',bt+300],['CLASSIFICATION LABELS',bt+395]];
 rows.forEach((r,i)=>{txt(x,r[0],150,r[1]-(r[2]?24:0),48,CREAM,'left');if(r[2])txt(x,r[2],150,r[1]+32,44,MINT,'left');tickMark(x,820,r[1]-(r[2]?24:0),30,fin(t,T+.2+i*.55,.4))});
 comp([['board',0]])}

// ---------- shots 15-17: the strip of OUR EXAMPLE, the gate, the phone ----------
function shot15(t,cam){const x=layer('board',cam),T=ST(15);bgDusk(x,.32,489,760);
 const u=fin(t,T+.45,.6);strip(x,560,[STN,STA],[STN,STN],u,0,150,210,26);
 comp([['board',0]])}
function askScene(x,t,cam,T,o){ // o: sendU (0..1 neutral->amber), gateOpen, env (0..1 flown), tap, label
 strip(x,410,[STA,STA],o.sentU>0?[STW,STS]:[STN,STW],0,o.sentU>0?o.sentU:o.sendU,120,175,16);
 const MS=.5,MX=330,mp=mascot(x,t,cam,{x:MX,floor:1440,s:MS,hands:{r:[200,6]},showH:{r:1},look:.8,lookY:.1,brow:.4,mouth:.5});
 const hw=h2w(mp,'r');
 gate(x,390,960,120,o.gateOpen);
 if(o.env<1){const ee=o.env,ex=lerp(235,520,ee),ey=lerp(900,880,ee);envelope(x,ex,ey,150,1-ee)}
 approvalPhone(x,hw[0]+8,1000,430,340,o.phoneA,o.tap);
 if(o.ring!==undefined)tapRing(x,hw[0]+8+215,1000+170-76,o.ring);
 return mp}
function shot16(t,cam){const x=layer('board',cam),T=ST(16);bgDusk(x,.32,489,860);ground(x,1440);
 const press=Math.sin(Math.PI*seg(t,T+1.0,T+1.35)),open=ease(seg(t,T+1.35,T+1.85)),env=ease(seg(t,T+1.7,T+2.4));
 askScene(x,t,cam,T,{sendU:fin(t,T+.15,.6),gateOpen:open,env,sentU:fin(t,T+1.6,.7),tap:press,phoneA:fin(t,T+.1,.5),ring:seg(t,T+.9,T+1.4)});
 comp([['board',0]])}
function shot17(t,cam){const x=layer('board',cam),T=ST(17);bgDusk(x,.32,489,860);ground(x,1440);
 askScene(x,t,cam,T,{sendU:1,sentU:1,gateOpen:1,env:1,tap:0,phoneA:1});
 lab(x,'UNLESS YOU ALWAYS ALLOW',489,1410,44,AMB,{a:fin(t,T+.3,.5)});
 comp([['board',0]])}

// ---------- shot 18: WHAT WE LEARNED, with the two states of OUR EXAMPLE ----------
function miniRow(x,l,cy,name,st,fz=44){imp(x,name,l+26,cy,52,CREAM,'left');const nx=l+26+impW(x,'DRAFT',52)+30,lh=fz*1.28;
 st.lines.forEach((s,i)=>txt(x,s,nx,cy-(st.lines.length-1)*lh/2+i*lh+2,fz,st.col,'left'))}
function shot18(t,cam){const x=layer('board',cam),T=ST(18);bgDusk(x,.3,489,760);dim(x,.35);
 const S='WHAT WE LEARNED',fs=64,w=impW(x,S,fs)+100;rr(x,489-w/2,340,w,124,42,PANEL,AMB,7);imp(x,S,489,404,fs,AMB);
 const l=112,pw=766;
 rr(x,l,500,pw,260,26,'rgba(27,20,48,.97)',GREY,6);pill(x,l+150,548,236,64,AMB);txt(x,'BEFORE',l+150,550,44,DARK,'center');keyShape(x,l+pw-130,548,150,0);
 miniRow(x,l,632,'DRAFT',{lines:['RAN'],col:GREYL});miniRow(x,l,718,'SEND',{lines:['RAN'],col:GREYL});
 rr(x,l,790,pw,330,26,'rgba(27,20,48,.97)',TEAL,6);pill(x,l+110,838,176,64,TEAL);txt(x,'NOW',l+110,840,44,DARK,'center');
 miniRow(x,l,926,'DRAFT',{lines:['RAN ALONE'],col:MINT});miniRow(x,l,1032,'SEND',STW);
 comp([['board',0]])}

// ---------- shots 19-21: card details, then the takeaway card ----------
function shot19(t,cam){const x=layer('board',cam),T=ST(19);bgDusk(x,.34,489,820);dim(x,.45);
 const MX=300,MS=1.0,e=fin(t,T+.15,.55),hr=[lerp(97.5,170,e),lerp(220,-72,e)];
 const mp=mascot(x,t,cam,{x:MX,floor:1470,s:MS,hands:{r:hr},showH:{r:e>.25?1:0},look:.5,lookY:-.3,brow:.4,mouth:.6});
 const hw=h2w(mp,'r'),k=ease(seg(e,.3,1));if(k>0)bankCard(x,hw[0]+165*k,hw[1]-125*k,380,-.1,.55+.45*k);
 comp([['board',0]])}
function takeaway(x,t,T,two){bgDusk(x,.3,489,760);dim(x,.62);
 const fz=Math.min(92,92*640/impW(x,'YOUR OK TO SEND',92)),lh=fz*1.1,h=two?720:420,top=two?470:560,cx=489,w=740;
 rr(x,cx-w/2,top,w,h,40,'rgba(27,20,48,.97)',AMB,7);
 imp(x,"A KEY ISN'T",cx,top+70+fz*.5,fz,CREAM);imp(x,'YOUR OK TO SEND',cx,top+70+fz*.5+lh,fz,CREAM);txt(x,"AT YOUR AGENT'S DOOR",cx,top+70+fz*.5+lh*2+40,48,CREAM,'center');
 if(two){const a=fin(t,T+.15,.5),gy=top+70+fz*.5+lh*2+112;x.fillStyle='rgba(248,233,204,.25)';x.fillRect(cx-w/2+40,gy-26,w-80,3);
  x.save();x.globalAlpha*=a;imp(x,'YOUR YES IS',cx,gy+64,Math.min(120,120*640/impW(x,'YOUR YES IS',120)),AMB);txt(x,'BY DEFAULT',cx,gy+170,48,AMB,'center');x.restore()}}
function shot20(t,cam){const x=layer('board',cam),T=ST(20);takeaway(x,t,T,false);comp([['board',0]])}
function shot21(t,cam){const x=layer('board',cam),T=ST(21);takeaway(x,t,T,true);comp([['board',0]])}

// ---------- shots 22, 23: the ask ----------
function shot22(t,cam){const x=layer('board',cam),T=ST(22);bgDusk(x,.35,489,760);
 const w=ease(seg(t,T+.15,T+.7)),wv=Math.sin((t-T)*9);const hr=[lerp(97.5,170+wv*12*w,w),lerp(220,-30+wv*36*w,w)];
 ground(x,1090);mascot(x,t,cam,{x:489,floor:1090,s:.9,hands:{r:hr},showH:{r:w>.3?1:0},look:.05,lookY:0,brow:.45,mouth:.95});
 comp([['board',0]])}
function shot23(t,cam){const x=layer('board',cam),T=ST(23);bgDusk(x,.35,489,760);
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

// ---------- the title card (shot 0): until the measured pause after "M C P," ----------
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
 x.font=font(100);const s1=100*740/x.measureText('GOOGLE').width,s2=100*740/x.measureText('WORKSPACE MCP').width,s0=100*500/x.measureText('LEARN').width;
 const y0=560;put('LEARN',489,y0,Math.min(110,s0),CREAM);put('GOOGLE',489,y0+s1*.86,Math.min(s1,230),AMB);put('WORKSPACE MCP',489,y0+Math.min(s1,230)*.86+s2*.98,s2,AMB);
 x.save();x.translate(489,1390);x.rotate(-.035);sticker(x,96);x.restore();
 x.restore();
 g=x.createRadialGradient(W/2,H/2,H*.5,W/2,H/2,H*1.1);g.addColorStop(0,'rgba(12,6,20,0)');g.addColorStop(1,'rgba(12,6,20,.4)');x.fillStyle=g;x.fillRect(0,0,W,H)}

// ---------- overlays in screen space: the corner tag (every frame, inside the safe area), the tab and its note ----------
function tag(){const x=ctx;x.setTransform(1,0,0,1,0,0);x.save();x.font='800 44px Arial';const S='Google Workspace MCP',tw_=x.measureText(S).width,dw=x.measureText(' ·').width;const L0=60,w=26+tw_+dw+18+130+22,cy=134;
 if(L0+w>918)WARN.push('tag too wide '+(L0+w));
 pill(x,L0+w/2,cy,w,68,'rgba(27,20,48,.92)');txt(x,S,L0+26,cy+2,44,AMB,'left','800');txt(x,' ·',L0+26+tw_,cy+2,44,CREAM,'left','800');pill(x,L0+26+tw_+dw+18+65,cy,130,56,AMB);txt(x,'60s',L0+26+tw_+dw+18+65,cy+2,44,DARK,'center','800');x.restore()}
function tab(lab_,col,note){const x=ctx;x.setTransform(1,0,0,1,0,0);x.save();x.font='900 44px Arial';const w=x.measureText(lab_).width+60;x.restore();const cy=242,L0=60;
 pill(x,L0+w/2,cy,w,66,col);txt(x,lab_,L0+w/2,cy+2,44,DARK,'center','900');
 if(note){x.save();x.font='900 44px Arial';const nw=x.measureText(note).width+52;x.restore();const nx=L0+w+16+nw/2;if(L0+w+16+nw>918)WARN.push('tab note too wide');pill(x,nx,cy,nw,66,'rgba(18,10,28,.92)');txt(x,note,nx,cy+2,44,CREAM,'center','900')}}
function overlay(t,sh){ctx.setTransform(1,0,0,1,0,0);
 if(sh==22)buttons(t,ST(22),ST(22)+.55,1e9);
 if(sh==23)buttons(t,ST(23),-9,ST(23)+.35)}

// ---------- cameras: a linear push on the whole board ----------
const push=(a=1,b=1.1)=>u=>({x:540,y:960,z:lerp(a,b,u),b:[0,0,0]});
const CAM=[()=>({})].concat(Array.from({length:23},()=>push(1,1.1)));CAM[16]=push(1,1.06);CAM[17]=push(1.06,1.12);
const SHOTS=[null,shot1,shot2,shot3,shot4,shot5,shot6,shot7,shot8,shot9,shot10,shot11,shot12,shot13,shot14,shot15,shot16,shot17,shot18,shot19,shot20,shot21,shot22,shot23];
FILM={dur:DUR,cuts:CF,fadeIn:0,fadeOut:0,
 cam(s,u,t){return CAM[s](u,t)},
 draw(t,cam,s){const o=t+1e-6;
  if(!s)drawTitle(o);else{SHOTS[s](o,cam);overlay(o,s)}
  tag();
  if(s>=5&&s<=10)tab('BEFORE',AMB,s<=6?'IN EUROPE':null);if(s>=11&&s<=17)tab('NOW',TEAL,s<=12?'MANY BANKS':null);
  const fo=seg(o,DUR-.45,DUR-.03);if(fo>0)fadeTo(ctx,fo)},
 plants(){return {}}};
// ---------- sound events (the mix is in audio_mix.py): a brush on every cut, pops on cards and labels ----------
for(let i=1;i<CF.length-1;i++)say(ST(i),i==23?'cut2':[3,14,17,20].includes(i)?'cutL':'cut');
for(const t of [ST(2)+.12,ST(3)+.4,ST(3)+.5,ST(4)+.3,ST(5)+1.4,ST(6)+.3,ST(7)+.9,ST(8)+.95,ST(8)+1.45,ST(8)+1.9,ST(9)+.2,ST(9)+.3,ST(9)+.9,ST(9)+1.5,ST(10)+.2,ST(11)+.35,ST(12)+1.15,ST(13)+.4,ST(13)+1.3,ST(14)+.2,ST(14)+.75,ST(14)+1.3,ST(15)+.45,ST(16)+.15,ST(16)+1.0,ST(17)+.3,ST(21)+.15,ST(22)+.55,ST(23)+.35])say(t,'tick');
for(const t of [ST(8)+.95])say(t,'stamp');
for(const t of [ST(16)+1.35,ST(16)+1.7,ST(10)+.2,ST(10)+.8,ST(10)+1.4])say(t,'slide');
