// Episode: AWS Greenlight, told as a shop till. You = the mascot, the shop manager (coral hoodie, amber apron with a MANAGER badge); the cashier = a stick figure in a dark violet coat; the agent = a robot with a teal screen for a head.
// Vertical 1080x1920. 20 shots (beats.md's 19 rows: rows 2+3 and 12+13 share one shot because no pause separates their words; rows 14, 18 and 19 split at a measured word gap or pause).
// Voice laid in at VOICE_AT (audio_mix.py): film time = voice time + .3. Every cut time below comes from S/audit/cuts.py (aligned word times of vo.wav + .3), never typed by hand (L36, L53).
// Rules: no setLineDash; every stroke setting sits inside save/restore; no Math.random; text is 44 px or more and drawn at scale 1.0; no globalAlpha on figures; colours only from docs/brand.md (rgba() of those values for greys).
const AMB='#FFC66E',TEAL='#2DB2AE',CREAM='#F8E9CC',INKC='#120A1C',RED='#E4493F',PANEL='#2A1C46',GRND='#120C22';
const GREY='rgba(248,233,204,.30)',GREYX='rgba(248,233,204,.62)',DARKP='rgba(18,10,28,.92)',PANELA='rgba(18,12,34,.96)',INKA='rgba(18,10,28,.35)';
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

/* THE CLOCK: cut times of the 20 shots (film seconds) = aligned word gaps and measured pauses of vo.wav + .3, from S/audit/cuts.py */
const TS=[0.0, 3.535, 7.35, 10.995, 14.19, 16.215, 18.73, 21.785, 24.76, 26.745, 29.64, 33.015, 34.935, 37.05, 39.145, 41.095, 44.595, 46.41, 49.095, 50.735];
const LOUD=[19];
const DUR=54.6;
const CF=TS.map(t=>Math.round(t*30)).concat([Math.round(DUR*30)]);
const ST=i=>CF[i]/30,SH=n=>CF[n-1]/30;

// ---------- the cast ----------
const BL=[2.4,4.9,7.3,9.9,12.2,15.6,17.9,21.3,24.7,27.9,31.2,34.6,38.1,41.5,45.2,49.4,52.6,55.1];
function bodyT(x,p){x.translate(p.x,p.y);x.scale(p.s,p.s)}
function mpose(t,o){const s=o.s||.7;return {x:o.x,y:o.y!==undefined?o.y:standY(o.floor,s),s,face:o.face||1,breath:t*2,blink:blinkAt(t,BL),hands:o.hands||{},showH:o.showH||{},look:o.look===undefined?.4:o.look,lookY:o.lookY===undefined?.1:o.lookY,brow:o.brow===undefined?.2:o.brow,mouth:o.mouth===undefined?.5:o.mouth,mouthW:28,tilt:o.tilt||0,noLegs:!!o.noLegs,sad:o.sad||0,open:o.open||0}}
/* the costume: an amber shop apron over the hoodie (drawn after the person) with a MANAGER badge (text at 44 px, world scale) */
function apron(x,p){x.save();bodyT(x,p);x.lineJoin='round';x.fillStyle=AMB;x.strokeStyle=INKC;x.lineWidth=5;
 x.beginPath();x.moveTo(-58,4);x.lineTo(58,4);x.lineTo(46,70);x.lineTo(84,TH+70);x.lineTo(-84,TH+70);x.lineTo(-46,70);x.closePath();x.fill();x.stroke();
 x.strokeStyle=INKC;x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(-58,4);x.lineTo(-40,-10);x.moveTo(58,4);x.lineTo(40,-10);x.stroke();x.restore();
 const bw=tw(x,'MANAGER',44)+44,cx=p.x,cy=p.y+(96)*p.s;pill(x,cx,cy,bw,62,CREAM);x.save();x.strokeStyle=INKC;x.lineWidth=5;x.beginPath();x.roundRect(cx-bw/2,cy-31,bw,62,31);x.stroke();x.restore();txt(x,'MANAGER',cx,cy+2,44,INKC,'center')}
function mdraw(x,p,cam){actor(x,'hero',HERO,p,cam);apron(x,p);return p}
const CASH={skin:CREAM,cloth:PANEL,hood:GRND,hand:CREAM,face:INKC,leg:GRND,shoe:INKC,finger:INKC,hair:INKC};
function cdraw(x,p,cam,id='cashier'){actor(x,id,CASH,p,cam);x.save();bodyT(x,p);x.strokeStyle=CREAM;x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(0,-2);x.lineTo(0,TH-6);x.stroke();x.fillStyle=CREAM;for(const yy of [60,120,180]){x.beginPath();x.arc(14,yy,6,0,7);x.fill()}x.restore();return p}
const ROBOT={skin:TEAL,cloth:CREAM,hood:TEAL,hand:CREAM,face:INKC,leg:PANEL,shoe:INKC,finger:INKC};
function robotHead(x,cx,cy,k,t=0,ph=0){x.save();x.translate(cx,cy);x.scale(k,k);
 x.fillStyle=PANEL;x.beginPath();x.roundRect(-114,-22,26,52,9);x.roundRect(88,-22,26,52,9);x.fill();
 rr(x,-98,-84,196,180,24,CREAM,INKC,5);
 x.fillStyle=TEAL;x.beginPath();x.roundRect(-84,-70,168,152,14);x.fill();
 const bl=blinkAt(t+ph,BL);x.fillStyle=INKC;for(const sx of [-1,1]){x.beginPath();x.roundRect(sx*38-12,-26+(bl>.5?17:0),24,bl>.5?6:40,10);x.fill()}
 x.strokeStyle=INKC;x.lineWidth=9;x.lineCap='round';x.beginPath();x.moveTo(-34,36);x.quadraticCurveTo(0,58,34,36);x.stroke();x.restore()}
function robot(x,t,cam,o){const s=o.s||.6,p={x:o.x,y:o.y!==undefined?o.y:standY(o.floor,s),s,face:o.face||1,breath:t*2,noLegs:!!o.noLegs,hands:o.hands||{},showH:o.showH||{}};p.noFace=true;if(o.reach){p.hands={r:arm(p,'r',o.reach.tg,o.reach.e,o.reach.name)};p.showH={r:o.reach.e>.25?1:0}}
 actor(x,o.id||'robot',ROBOT,p,cam);robotHead(x,p.x+(p.headX||0)*p.s,p.y+(-HR-20+Math.sin(p.breath||0)*3-4)*p.s,p.s*1.05,t,o.ph||0);return p}
/* an arm from its rest pose to a world target; records the reach (rig units from the shoulder; limit about 199) */
function arm(p,side,world,e,name){const rest=side=='r'?[97.5,220]:[-97.5,220],sh=side=='r'?[73.5,34]:[-73.5,34],tg=w2l(p,world);
 REACH.push({s:CUR,name,side,d:Math.round(Math.hypot(tg[0]-sh[0],tg[1]-sh[1]))});return [lerp(rest[0],tg[0],e),lerp(rest[1],tg[1],e)]}

// ---------- the world ----------
function bgDusk(x,warm=.3,cx=489,cy=700){let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,GRND);g.addColorStop(1,PANEL);x.fillStyle=g;x.fillRect(-900,-600,W+1800,H+1200);
 g=x.createRadialGradient(cx,cy,60,cx,cy,1100);g.addColorStop(0,`rgba(255,198,110,${warm})`);g.addColorStop(1,'rgba(255,198,110,0)');x.fillStyle=g;x.fillRect(-900,-600,W+1800,H+1200)}
function ground(x,y){x.fillStyle=PANEL;x.fillRect(-900,y,W+1800,900);x.fillStyle='rgba(248,233,204,.35)';x.fillRect(-900,y,W+1800,5)}
function dim(x,a=.78){x.save();x.fillStyle=`rgba(18,12,34,${a})`;x.fillRect(-900,-600,W+1800,H+1200);x.restore()}
function tickMark(x,cx,cy,r,a=1){if(a<=0)return;r*=lerp(.6,1,a);x.save();x.fillStyle=TEAL;x.strokeStyle=INKC;x.lineWidth=5;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.stroke();
 x.strokeStyle=INKC;x.lineWidth=r*.28;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(cx-r*.45,cy+r*.02);x.lineTo(cx-r*.1,cy+r*.38);x.lineTo(cx+r*.5,cy-r*.32);x.stroke();x.restore()}
/* the teal padlock: three parts, so it never fades: it scales in 0.6 -> 1 (or out 1 -> 0 when out is set) at alpha 1 */
function padlock(x,cx,cy,k=1,a=1,out=false){if(a<=0)return;k*=out?a:lerp(.6,1,a);x.save();x.translate(cx,cy);x.scale(k,k);x.strokeStyle=TEAL;x.lineWidth=12;x.lineCap='round';x.beginPath();x.arc(0,-14,24,Math.PI,0);x.lineTo(24,0);x.moveTo(-24,-14);x.lineTo(-24,0);x.stroke();
 rr(x,-38,-2,76,60,12,TEAL,INKC,5);x.fillStyle=INKC;x.beginPath();x.arc(0,24,8,0,7);x.fill();x.fillRect(-3,24,6,18);x.restore()}
function tapRing(x,cx,cy,u){if(u<=0||u>=1)return;x.save();x.strokeStyle=CREAM;x.lineWidth=7;x.globalAlpha*=Math.sin(u*Math.PI);x.beginPath();x.arc(cx,cy,lerp(40,22,u),0,7);x.stroke();x.restore()}
/* a sticky note: amber, dark text, 3 lines at 44 px; grey (skipped) when g>0, cross-faded */
function note(x,cx,cy,rot,g=0,a=1,L=['BIG REFUNDS','NEED A','MANAGER']){const w=Math.max(...L.map(q=>tw(x,q,44)))+56,h=L.length*55+34;x.save();x.globalAlpha*=a;x.translate(cx,cy);x.rotate(rot);
 x.fillStyle=AMB;x.strokeStyle=INKC;x.lineWidth=5;x.beginPath();x.roundRect(-w/2,-h/2,w,h,10);x.fill();x.stroke();
 if(g>0){x.save();x.globalAlpha*=g;x.fillStyle=GRND;x.beginPath();x.roundRect(-w/2,-h/2,w,h,10);x.fill();x.fillStyle=GREY;x.fill();x.restore()}
 x.restore();
 x.save();x.globalAlpha*=a;x.translate(cx,cy);x.rotate(rot);L.forEach((s,i)=>{txt(x,s,0,-(L.length-1)*27.5+i*55+2,44,INKC,'center','900',1-.55*g)});x.restore();return {w,h}}

// ---------- the till: body, screen with two text lines, a REFUND key at its left, a drawer that opens ----------
const TILLW=480,TILLH=360;
function till(x,cx,top,o={}){const l=cx-TILLW/2;rr(x,l,top,TILLW,TILLH,26,PANEL,CREAM,6);
 rr(x,l+24,top+24,TILLW-48,130,14,CREAM,null);if(o.teal){x.save();x.globalAlpha*=o.teal;rr(x,l+24,top+24,TILLW-48,130,14,TEAL,null);x.restore()}
 for(const sc of (o.scr||[])){const a=sc.a===undefined?1:sc.a;sc.lines.forEach((s,i)=>txt(x,s,l+24+(TILLW-48)/2-(sc.lock?28:0),top+24+65-(sc.lines.length-1)*30+i*60,44,INKC,'center','900',a))}
 const kx=l+24,ky=top+196;rr(x,kx,ky,300,80,16,AMB,INKC,5);txt(x,'REFUND',kx+282,ky+42,44,INKC,'right');
 for(let i=0;i<6;i++)rr(x,l+350+(i%3)*40,top+196+Math.floor(i/3)*44,32,32,8,CREAM,INKC,3);
 const dr=o.drawer||0;rr(x,l+20,top+TILLH,TILLW-40,26+dr*90,12,GRND,CREAM,5);
 if(dr>.3){for(let i=0;i<4;i++){x.save();x.fillStyle=AMB;x.strokeStyle=INKC;x.lineWidth=3;x.beginPath();x.ellipse(l+90+i*100,top+TILLH+26+dr*50,26,16,0,0,7);x.fill();x.stroke();x.restore()}}
 return {l,kx,ky,keyTap:[kx+36,ky+40],scrC:[cx,top+89]}}
function counter(x,cx,y){rr(x,cx-TILLW/2-20,y,TILLW+40,70,16,PANEL,CREAM,5)}
function queueFig(x,t,cam,fx,fl,id){const p=mpose(t,{x:fx,floor:fl,s:.3,look:.6,brow:.1,mouth:.3,noLegs:false});p.hands={};cdraw(x,p,cam,id)}

// ---------- the meter "BIG REFUNDS THAT SKIP THE MANAGER": 3 refund icons, filled = big refunds that skip the manager (tied to the drawing it counts, L34) ----------
const MW=766;
function meter(x,top,fill,cap,capA=1,o={}){const l=112,h=216+(cap?60:0);rr(x,l,top,MW,h,24,PANELA,AMB,5);
 txt(x,'BIG REFUNDS THAT',l+28,top+42,44,AMB,'left');txt(x,'SKIP THE MANAGER',l+28,top+97,44,AMB,'left');
 for(let i=0;i<3;i++){const ix=l+28+i*84,iy=top+128,f=i==0?fill:0;rr(x,ix,iy,60,60,12,PANEL,AMB,5);if(f>0){x.save();x.globalAlpha*=f;rr(x,ix,iy,60,60,12,AMB,AMB,5);x.fillStyle=INKC;x.fillRect(ix+8,iy+10,44,8);x.restore()}else{x.save();x.fillStyle=AMB;x.fillRect(ix+8,iy+10,44,8);x.restore()}}
 const tl=tw(x,'OUR EXAMPLE',44)+40;pill(x,l+MW-28-tl/2,top+158,tl,60,CREAM);txt(x,'OUR EXAMPLE',l+MW-28-tl/2,top+160,44,INKC,'center');
 if(cap)txt(x,cap,l+28,top+216+22,44,CREAM,'left','900',capA);return {l,top,w:MW,h}}

// ---------- shot 1: the title card (until the measured pause inside line 1, after "Amazon's service,") ----------
function sticker(x,fs){x.font=`bold ${fs}px Impact, "Arial Black", sans-serif`;const sw=x.measureText('IN 60 SECONDS').width+70;
 x.fillStyle=INKC;x.beginPath();x.roundRect(-sw/2-10,-fs*.74,sw+20,fs*1.48,30);x.fill();x.fillStyle=RED;x.beginPath();x.roundRect(-sw/2,-fs*.64,sw,fs*1.28,22);x.fill();
 x.fillStyle=CREAM;x.textBaseline='middle';x.textAlign='left';x.fillText('IN 60 SECONDS',-sw/2+35,fs*.06)}
function drawTitle(t){const x=ctx;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.filter='none';x.globalCompositeOperation='source-over';
 let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,GRND);g.addColorStop(.6,PANEL);g.addColorStop(1,GRND);x.fillStyle=g;x.fillRect(0,0,W,H);
 g=x.createRadialGradient(489,820,60,489,820,980);g.addColorStop(0,'rgba(255,198,110,.5)');g.addColorStop(1,'rgba(255,198,110,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
 x.save();x.translate(489,H/2);const z=1+.05*Math.min(1,t/ST(1));x.scale(z,z);x.translate(-489,-H/2);
 x.textAlign='center';x.textBaseline='alphabetic';x.lineJoin='round';
 const font=q=>`bold ${q}px Impact, "Arial Black", sans-serif`;
 const put=(s,X,Y,q,col)=>{x.font=font(q);x.lineWidth=q*.17;x.strokeStyle=INKC;x.strokeText(s,X,Y);x.fillStyle=col;x.fillText(s,X,Y);const m=x.getTransform(),w=x.measureText(s).width;BOXES.push({k:'T:'+s,s:0,l:m.a*(X-w/2)+m.e,t:m.d*(Y-q*.75)+m.f,r:m.a*(X+w/2)+m.e,b:m.d*Y+m.f})};
 x.font=font(100);const s1=100*740/x.measureText('AWS').width,s2=100*740/x.measureText('GREENLIGHT').width,s0=100*620/x.measureText("LEARN AMAZON'S").width;
 const y0=560,q1=Math.min(s1,250),q2=Math.min(s2,230);put("LEARN AMAZON'S",489,y0,Math.min(100,s0),CREAM);put('AWS',489,y0+q1*.86,q1,AMB);put('GREENLIGHT',489,y0+q1*.86+q2*.98,q2,AMB);
 x.save();x.translate(489,1390);x.rotate(-.035);sticker(x,96);x.restore();
 x.restore();
 g=x.createRadialGradient(W/2,H/2,H*.5,W/2,H/2,H*1.1);g.addColorStop(0,'rgba(18,12,34,0)');g.addColorStop(1,'rgba(18,12,34,.4)');x.fillStyle=g;x.fillRect(0,0,W,H)}

// ---------- shot 2: the robot reaches for REFUND; the rule card YOUR RULE / CONFIRMED stands between; at "breaking them" a teal padlock locks the button and the tag appears ----------
function ruleCard(x,cx,cy,w,h){rr(x,cx-w/2,cy-h/2,w,h,22,CREAM,INKC,6);txt(x,'YOUR RULE',cx,cy-34,44,INKC,'center');txt(x,'CONFIRMED',cx,cy+30,44,INKC,'center')}
function shot2(t,cam){const x=layer('board',cam),T=SH(2);bgDusk(x,.32,489,860);
 const cw=Math.max(tw(x,'YOUR RULE',44),tw(x,'CONFIRMED',44))+56,ccx=500,ccy=800,bw=tw(x,'REFUND',44)+60,bcx=700,bcy=1140;
 const e=fin(t,T+.2,1.6);
 x.save();x.strokeStyle=TEAL;x.lineWidth=9;x.lineCap='round';x.beginPath();x.moveTo(ccx+40,ccy+95);x.lineTo(bcx,bcy-60);x.stroke();x.restore();
 robot(x,t,cam,{x:215,y:700,s:.7,noLegs:true,reach:{tg:[ccx-cw/2-30,790],e,name:'shot2 reach'}});
 ruleCard(x,ccx,ccy,cw,190);tickMark(x,ccx+cw/2-8,ccy-95,26,fin(t,T+.5,.5));
 rr(x,bcx-bw/2,bcy-60,bw,120,24,AMB,INKC,6);txt(x,'REFUND',bcx,bcy+2,44,INKC,'center');
 const lk=fin(t,T+2.85,.5);padlock(x,bcx+bw/2-20,bcy-136,1.1,lk);
 lab(x,['ACTION STOPPED','BEFORE IT BREAKS','THE RULE'],489,1360,44,CREAM,{a:lk,line:TEAL});
 comp([['board',0]])}

// ---------- shot 3: "Why instructions aren't enough: a shop till." the mascot (manager) beside a shop till ----------
function shot3(t,cam){const x=layer('board',cam),T=SH(3);bgDusk(x,.34,489,760);
 const tcx=584,top=560;counter(x,tcx,top+TILLH+30);till(x,tcx,top,{});ground(x,1250);
 const MS=.78,e=fin(t,T+.25,.55),p=mpose(t,{x:234,floor:1250,s:MS,look:.7,lookY:0,brow:.4,mouth:.7});
 p.hands={r:arm(p,'r',[tcx-TILLW/2+10,780],e,'shot3 wave')};p.showH={r:e>.25?1:0};mdraw(x,p,cam);
 lab(x,'A SHOP TILL',489,1370,44,AMB,{a:fin(t,T+.4,.5)});
 comp([['board',0]])}

// ---------- shot 4 (BEFORE): the till with a sticky note "BIG REFUNDS NEED A MANAGER"; the meter is empty ----------
function shot4(t,cam){const x=layer('board',cam),T=SH(4);bgDusk(x,.32,489,760);
 const tcx=489,top=640;note(x,tcx,430,-.04);counter(x,tcx,top+TILLH+30);till(x,tcx,top,{});
 meter(x,1254,0,null);comp([['board',0]])}

// ---------- shot 5 (BEFORE): "rushed cashiers can skip it": the cashier taps REFUND, the note flaps unread, the drawer opens, one icon fills ----------
function shot5(t,cam){const x=layer('board',cam),T=SH(5);bgDusk(x,.32,489,760);
 const tcx=584,top=640,tap=seg(t,T+.55,T+.85),dr=ease(seg(t,T+1.05,T+1.55)),g=fin(t,T+.3,.6);
 note(x,tcx,430,Math.sin((t-T)*7)*.08-.03,g);
 for(const [fx,i] of [[80,0],[136,1],[192,2]])queueFig(x,t,cam,fx,1250,'q'+i);
 counter(x,tcx,top+TILLH+30);
 const TL=till(x,tcx,top,{drawer:dr});
 const MS=.7,e=fin(t,T+.15,.4),p=mpose(t,{x:266,floor:1250,s:MS,look:.9,lookY:.2,brow:-.1,mouth:.2});
 const tg=[TL.keyTap[0]-24,TL.keyTap[1]+Math.sin(Math.PI*tap)*14];p.hands={r:arm(p,'r',tg,e,'shot5 tap')};p.showH={r:e>.25?1:0};cdraw(x,p,cam);
 tapRing(x,TL.keyTap[0]-24,TL.keyTap[1],seg(t,T+.55,T+1.1));
 meter(x,1254,dr,null);comp([['board',0]])}

// ---------- shot 6 (BEFORE): "Your agent's instructions are that note:" the robot holds a scroll with the same note pinned ----------
function scroll(x,l,t0,w,h,g=0){rr(x,l,t0,w,h,26,CREAM,INKC,6);rr(x,l-14,t0-8,w+28,26,13,AMB,INKC,5);rr(x,l-14,t0+h-18,w+28,26,13,AMB,INKC,5);txt(x,'ITS',l+w/2,t0+62,44,INKC,'center');txt(x,'INSTRUCTIONS',l+w/2,t0+117,44,INKC,'center')}
function shot6(t,cam){const x=layer('board',cam),T=SH(6);bgDusk(x,.32,489,760);
 const sw=Math.max(tw(x,'INSTRUCTIONS',44),tw(x,'MANAGER',44))+120,sl=878-sw,st=470,sh=520;
 const e=fin(t,T+.15,.5);robot(x,t,cam,{x:300,y:780,s:.62,noLegs:true,reach:{tg:[sl+6,720],e,name:'shot6 hold'}});
 scroll(x,sl,st,sw,sh);
 const ne=1;note(x,sl+sw/2,st+345,-.03,0,ne);
 const tl=tw(x,'OUR EXAMPLE',44)+40;pill(x,489,1210,tl,60,CREAM,fin(t,T+.6,.5));txt(x,'OUR EXAMPLE',489,1212,44,INKC,'center','900',fin(t,T+.6,.5));
 comp([['board',0]])}

// ---------- shot 7 (BEFORE): "chasing its task, it can skip them." the robot runs for REFUND, the note left behind; the refund goes through; one icon fills ----------
function flag(x,l,t0,w,h){x.save();x.strokeStyle=CREAM;x.lineWidth=9;x.lineCap='round';x.beginPath();x.moveTo(l+w+12,t0-10);x.lineTo(l+w+12,t0+h+90);x.stroke();x.restore();
 rr(x,l,t0,w,h,14,CREAM,INKC,5);['ITS TASK:','REFUND THE','CUSTOMER'].forEach((s,i)=>txt(x,s,l+w/2,t0+44+i*55,44,INKC,'center'))}
function shot7(t,cam){const x=layer('board',cam),T=SH(7);bgDusk(x,.32,489,760);
 const fw=tw(x,'REFUND THE',44)+56;flag(x,878-fw-24,330,fw,200);
 const go=ease(seg(t,T+.2,T+1.4)),done=fin(t,T+1.55,.5);
 note(x,300,640,-.03,1);
 const bw=tw(x,'REFUND',44)+36,bcx=878-bw/2,bcy=900;
 rr(x,bcx-bw/2,bcy-60,bw,120,24,AMB,INKC,6);txt(x,'REFUND',bcx,bcy+2,44,INKC,'center');
 const rx=lerp(230,505,go),e=ease(seg(t,T+1.1,T+1.55));
 robot(x,t,cam,{x:rx,y:900,s:.62,noLegs:true,reach:{tg:[bcx-bw/2-6,bcy],e,name:'shot7 press'}});
 tickMark(x,bcx+bw/2-4,bcy-80,26,done);
 meter(x,1254,done,null);comp([['board',0]])}

// ---------- shot 8 (NOW): "Now the till locks big refunds": screen BIG REFUND: LOCKED with a teal padlock; the cashier's tap does nothing ----------
function shot8(t,cam){const x=layer('board',cam),T=SH(8);bgDusk(x,.32,489,760);
 const tcx=584,top=640,tap=seg(t,T+1.0,T+1.3),lk=1;
 for(const [fx,i] of [[80,0],[136,1],[192,2]])queueFig(x,t,cam,fx,1250,'q'+i);
 counter(x,tcx,top+TILLH+30);
 const TL=till(x,tcx,top,{scr:[{lines:['BIG REFUND:','LOCKED'],lock:true,a:lk}]});padlock(x,tcx+TILLW/2-80,top+89,1,lk);
 const MS=.7,e=fin(t,T+.15,.4),p=mpose(t,{x:266,floor:1250,s:MS,look:.9,lookY:.2,brow:.1,mouth:.2});
 const tg=[TL.keyTap[0]-24,TL.keyTap[1]+Math.sin(Math.PI*tap)*14];p.hands={r:arm(p,'r',tg,e,'shot8 tap')};p.showH={r:e>.25?1:0};cdraw(x,p,cam);
 tapRing(x,TL.keyTap[0]-24,TL.keyTap[1],seg(t,T+1.0,T+1.5));
 comp([['board',0]])}

// ---------- shot 9 (NOW): "until a manager approves." the mascot holds the PIN card to the till; MANAGER APPROVED; the drawer opens; the meter stays empty ----------
function shot9(t,cam){const x=layer('board',cam),T=SH(9);bgDusk(x,.34,489,760);
 const tcx=584,top=560,ap=fin(t,T+.9,.55),dr=ease(seg(t,T+1.3,T+1.8));
 counter(x,tcx,top+TILLH+30);
 const TL=till(x,tcx,top,{drawer:dr,teal:ap,scr:[{lines:['BIG REFUND:','LOCKED'],lock:true,a:1-ap},{lines:['MANAGER','APPROVED'],a:ap}]});padlock(x,tcx+TILLW/2-80,top+89,1,1-ap,true);
 ground(x,1180);
 const MS=.7,e=fin(t,T+.15,.5),p=mpose(t,{x:254,floor:1180,s:MS,look:.9,lookY:.1,brow:.4,mouth:.7});
 const tg=[TL.keyTap[0]+8,TL.keyTap[1]];p.hands={r:arm(p,'r',tg,e,'shot9 pin')};p.showH={r:e>.25?1:0};mdraw(x,p,cam);
 const hw=h2w(p,'r');if(e>.35){rr(x,hw[0]-30,hw[1]+34,120,76,12,AMB,INKC,5);txt(x,'PIN',hw[0]+30,hw[1]+74,44,INKC,'center')}
 tapRing(x,TL.keyTap[0]+8,TL.keyTap[1],seg(t,T+.6,T+1.1));
 meter(x,1194,0,'NONE SKIP THE MANAGER',fin(t,T+1.6,.5));comp([['board',0]])}

// ---------- shots 10-14: Greenlight puts the rule outside the agent ----------
function agentBox(x,t,cam,top,h,id='robot'){rr(x,112,top,MW,h,28,GREY,GREYX,5);txt(x,'THE AGENT',112+MW-26,top+46,44,CREAM,'right');return top}
function gateBar(x,y,h,sw,l=112,w=MW){rr(x,l,y,w,h,22,CREAM,INKC,6);txt(x,'YOUR RULE',l+28,y+h/2+2,44,INKC,'left');
 if(sw!==undefined){const cx=l+w-96,tr=INKA;txt(x,'ENFORCE',cx-66,y+h/2+2,44,INKC,'right');x.save();x.fillStyle=tr;x.beginPath();x.roundRect(cx-52,y+h/2-28,104,56,28);x.fill();x.restore();
  x.save();x.globalAlpha*=sw;x.fillStyle=TEAL;x.beginPath();x.roundRect(cx-52,y+h/2-28,104,56,28);x.fill();x.restore();
  x.save();x.fillStyle=CREAM;x.strokeStyle=INKC;x.lineWidth=4;x.beginPath();x.arc(cx+lerp(-24,24,sw),y+h/2,22,0,7);x.fill();x.stroke();x.restore()}}
function shot10(t,cam){const x=layer('board',cam),T=SH(10);bgDusk(x,.32,489,760);
 const a=fin(t,T+.3,.55);
 agentBox(x,t,cam,330,300);robot(x,t,cam,{x:300,y:500,s:.5,noLegs:true});
 // the rule card outside the box, on a post, between the box and the tool
 x.save();x.strokeStyle=CREAM;x.lineWidth=12;x.lineCap='round';x.beginPath();x.moveTo(489,640);x.lineTo(489,1000);x.stroke();x.restore();
 const cw=Math.max(tw(x,'BIG REFUNDS NEED',44),tw(x,'A MANAGER',44))+60,ch=3*58+34,cy=830;
 boxIn(x,489,cy,a,.9,()=>rr(x,489-cw/2,cy-ch/2,cw,ch,22,CREAM,INKC,6),()=>['YOUR RULE:','BIG REFUNDS NEED','A MANAGER'].forEach((s,i)=>txt(x,s,489,cy-58+i*58+2,44,INKC,'center')));
 const bw=tw(x,'REFUND',44)+36;rr(x,489-bw/2,1100,bw,110,24,AMB,INKC,6);txt(x,'REFUND',489,1156,44,INKC,'center');
 comp([['board',0]])}
function chip(x,cx,cy,s,w,fill=CREAM,vis=1,clipY){if(vis<=0)return;const h=64;x.save();x.globalAlpha*=vis;rr(x,cx-w/2,cy-h/2,w,h,32,fill,INKC,5);txt(x,s,cx,cy+2,44,INKC,'center');x.restore()}
function shot11(t,cam){const x=layer('board',cam),T=SH(11);bgDusk(x,.32,489,760);
 // own clock (judge M1): two chips pass, the switch flips on the word "enforce" (voice 31.67 + .3 -> T+2.0), only after it is teal the BIG REFUND chip reaches the bar and stops (T+2.7), and on that frame the two captions enter
 const sw=fin(t,T+2.0,.5),by=700,bh=150,STOP=T+2.7;
 agentBox(x,t,cam,330,260);robot(x,t,cam,{x:300,y:480,s:.4,noLegs:true});
 gateBar(x,by,bh,sw);
 const names=[['LOOK UP ORDER',0],['SEND EMAIL',1]],w=[tw(x,'LOOK UP ORDER',44)+50,tw(x,'SEND EMAIL',44)+50,tw(x,'BIG REFUND',44)+50];
 // chips travel down from under the box (y 600) through the bar and out below; clipped to outside the bar so no text overlaps it
 for(const [s,i] of names){const u=seg(t,T+.1+i*.55,T+.1+i*.55+.7),yEnd=[925,1005][i];
  const y=lerp(610,yEnd,ease(u));x.save();x.beginPath();x.rect(0,0,W,by);x.rect(0,by+bh,W,H);x.clip();if(u>0)chip(x,489,y,s,w[i]);x.restore();tickMark(x,489+w[i]/2+34,y,24,fin(t,T+.1+i*.55+.7,.5)*(u>0?1:0))}
 // the BIG REFUND chip: leaves the box (clipped to below its wall), waits at y 612, then after the switch is teal it moves to the bar and stops
 const u1=ease(seg(t,T+1.3,T+1.8)),u2=ease(seg(t,T+2.3,STOP));
 if(u1>0){const y=u2>0?lerp(612,by-52,u2):lerp(540,612,u1);x.save();x.beginPath();x.rect(0,592,W,H);x.clip();chip(x,489,y,'BIG REFUND',w[2]);x.restore()}
 lab(x,'WAITS FOR A MANAGER',489,1100,44,AMB,{a:fin(t,STOP,.5)});
 meter(x,1194,0,'OUR BIG REFUND: LOCKED',fin(t,STOP,.5));comp([['board',0]])}
function shot12(t,cam){const x=layer('board',cam),T=SH(12);bgDusk(x,.32,489,760);
 agentBox(x,t,cam,330,260);robot(x,t,cam,{x:300,y:480,s:.4,noLegs:true});
 gateBar(x,700,150,0);
 lab(x,'BEFORE YOU ENFORCE IT',489,1030,44,AMB,{a:fin(t,T+.2,.5)});
 comp([['board',0]])}
// the tree of action orders: rows of chips; a highlight sweeps each row; the row with REFUND past the rule is caught
const ROWS=[['LOOK UP','ASK MANAGER','REFUND'],['ASK MANAGER','REFUND','EMAIL'],['REFUND','EMAIL','LOOK UP'],['EMAIL','ASK MANAGER','REFUND']];
// "ASK MANAGER" is a two-line chip (the row stays inside x 104-830 plus its tick at x 860, also at the end of the 1.08 push); row 3 (REFUND with no ASK MANAGER) is the amber, caught one
function treeRows(x,t,T,sweep,opts,y0){const gap=6,l0=104;let y=y0;
 ROWS.forEach((r,ri)=>{const rh=r.includes('ASK MANAGER')?120:66,cy=y+rh/2;y+=rh+16;let xx=l0;const cur=sweep>=0?(sweep>=ri&&sweep<ri+1?1:0):0,caught=ri==2;
  r.forEach(s=>{const two=s=='ASK MANAGER',w=(two?tw(x,'MANAGER',44):tw(x,s,44))+28,h=two?120:66;rr(x,xx,cy-h/2,w,h,33,caught?AMB:CREAM,cur?AMB:INKC,cur?9:5);
   if(two){txt(x,'ASK',xx+w/2,cy-27+2,44,INKC,'center');txt(x,'MANAGER',xx+w/2,cy+28+2,44,INKC,'center')}else txt(x,s,xx+w/2,cy+2,44,INKC,'center');xx+=w+gap});
  if(opts.ticks&&!caught)tickMark(x,846,cy,22,opts.ticks)})}
function shot13(t,cam){const x=layer('board',cam),T=SH(13);bgDusk(x,.32,489,760);
 const sw=ease(seg(t,T+.2,T+1.6))*4;
 agentBox(x,t,cam,330,210);robot(x,t,cam,{x:300,y:410,s:.4,noLegs:true});
 lab(x,'EVERY ORDER OF ACTIONS',489,600,44,CREAM,{});
 treeRows(x,t,T,Math.min(3.99,sw),{ticks:fin(t,T+.9,.5)},680);
 lab(x,'A SKIP: CAUGHT',489,1250,44,AMB,{a:fin(t,T+1.4,.5),line:AMB});
 comp([['board',0]])}
function shot14(t,cam){const x=layer('board',cam),T=SH(14);bgDusk(x,.32,489,760);
 lab(x,'IN ONE TASK',489,410,44,CREAM,{});
 treeRows(x,t,T,-1,{ticks:1},490);
 const a=fin(t,T+.3,.5),ty=1270;
 lab(x,'A SKIP: CAUGHT',489,1050,44,AMB,{line:AMB});
 boxIn(x,489,ty,a,.9,()=>rr(x,112,ty-110,MW,220,24,PANELA,TEAL,5),()=>{txt(x,'UNLIKE THE TILL:',150,ty-45,44,CREAM,'left');txt(x,'CHECKED BY MATH FIRST',150,ty+25,44,AMB,'left')});
 comp([['board',0]])}

// ---------- shot 15: WHAT WE LEARNED, the two states of OUR EXAMPLE ----------
const PW=834,PL=72;
function miniMeter(x,l,top,fill,cap){txt(x,'BIG REFUNDS THAT',l+26,top+22,44,AMB,'left');txt(x,'SKIP THE MANAGER',l+26,top+77,44,AMB,'left');
 for(let i=0;i<3;i++){const ix=l+26+i*80,iy=top+110,f=i==0?fill:0;rr(x,ix,iy,56,56,12,f?AMB:PANEL,AMB,5);x.save();x.fillStyle=f?INKC:AMB;x.fillRect(ix+8,iy+10,40,8);x.restore()}
 const tl=tw(x,'OUR EXAMPLE',44)+40;pill(x,l+PW-26-tl/2,top+138,tl,60,CREAM);txt(x,'OUR EXAMPLE',l+PW-26-tl/2,top+140,44,INKC,'center');
 if(cap)txt(x,cap,l+26,top+206,44,CREAM,'left')}
/* WHAT WE LEARNED: each mini panel redraws the shot it recalls, label for label (shot 6/7 scroll + skipped note + meter; shots 11-13 box, rule bar with the switch teal, stopped chip, waits label, empty meter) */
function shot15(t,cam){const x=layer('board',cam),T=SH(15);bgDusk(x,.3,489,760);dim(x,.35);x.save();x.translate(0,24);
 const S='WHAT WE LEARNED',fs=52,w=impW(x,S,fs)+90;rr(x,489-w/2,208,w,100,40,PANEL,AMB,7);imp(x,S,489,258,fs,AMB);
 const l=PL,BT=348,NT=870;
 // BEFORE
 rr(x,l,BT,PW,482,26,PANELA,GREYX,6);const bpw=tw(x,'BEFORE',44)+40;pill(x,l+16+bpw/2,BT+22+52,bpw,60,AMB);txt(x,'BEFORE',l+16+bpw/2,BT+22+54,44,INKC,'center');
 const sl=l+16+bpw+40+14,sw=l+PW-16-14-sl,t0=BT+22;
 rr(x,sl,t0,sw,250,26,CREAM,INKC,6);rr(x,sl-14,t0-8,sw+28,26,13,AMB,INKC,5);rr(x,sl-14,t0+250-18,sw+28,26,13,AMB,INKC,5);txt(x,'ITS INSTRUCTIONS',sl+sw/2,t0+52,44,INKC,'center');
 note(x,sl+sw/2,t0+156,-.03,1,1,['BIG REFUNDS NEED','A MANAGER']);
 miniMeter(x,l,t0+250+8+22,1,null);
 // NOW
 rr(x,l,NT,PW,616,26,PANELA,TEAL,6);const npw=tw(x,'NOW',44)+40,ra=NT+14;pill(x,l+16+npw/2,ra+44,npw,60,TEAL);txt(x,'NOW',l+16+npw/2,ra+46,44,INKC,'center');
 const bx=l+16+npw+40,bw2=l+PW-16-bx;rr(x,bx,ra,bw2,88,20,GREY,GREYX,5);txt(x,'THE AGENT',bx+bw2-22,ra+46,44,CREAM,'right');robot(x,t,cam,{x:bx+80,y:ra+46,s:.2,noLegs:true});
 const rb=ra+88+16,rbot=rb+132,cw=tw(x,'BIG REFUND',44)+50;chip(x,l+16+cw/2,rbot-32,'BIG REFUND',cw);
 lab(x,['WAITS FOR A','MANAGER'],l+16+cw+40+170,rb+66,44,AMB,{free:true});
 gateBar(x,rbot+12,92,1,l+16,PW-32);
 miniMeter(x,l,rbot+12+92+24,0,'OUR BIG REFUND: LOCKED');x.restore();
 comp([['board',0]])}

// ---------- shots 16-18: the takeaway card ----------
function miniNote(x,cx,cy,k){x.save();x.translate(cx,cy);x.rotate(-.06);x.scale(k,k);x.fillStyle=AMB;x.strokeStyle=INKC;x.lineWidth=5;x.beginPath();x.roundRect(-70,-48,140,96,10);x.fill();x.stroke();x.strokeStyle=INKC;x.lineWidth=6;x.lineCap='round';for(const yy of [-18,6,30]){x.beginPath();x.moveTo(-46,yy);x.lineTo(46,yy);x.stroke()}x.restore()}
function takeaway(x,t,T,stage){bgDusk(x,.3,489,760);dim(x,.62);
 const cx=489,w=754,top=380,h=[360,520,900][stage];
 rr(x,cx-w/2,top,w,h,40,PANELA,AMB,7);
 miniNote(x,cx,top+90,1);
 const f1=Math.min(88,88*660/impW(x,'A NOTE IT COULD SKIP',88));
 imp(x,'BEFORE:',cx,top+205,86,CREAM);imp(x,'A NOTE IT COULD SKIP',cx,top+205+f1*1.15,f1,CREAM);
 if(stage>=1){const a=stage==1?fin(t,T+.15,.5):1;x.fillStyle='rgba(248,233,204,.25)';x.fillRect(cx-w/2+40,top+395,w-80,3);
  imp(x,'AMAZON SAYS',cx,top+450,64,CREAM,'center',a);
  if(stage>=2){const b=stage==2?fin(t,T+.15,.5):1;
   imp(x,'NOW:',cx,top+550,86,AMB,'center',b);const z=Math.min(80,80*660/impW(x,'AN OUTSIDE LOCK',80));imp(x,'AN OUTSIDE LOCK',cx,top+630,z,AMB,'center',b);imp(x,'YOU ENFORCE',cx,top+710,z,AMB,'center',b);padlock(x,cx,top+800,.9,b)}}}
function shot16(t,cam){const x=layer('board',cam),T=SH(16);takeaway(x,t,T,0);comp([['board',0]])}
function shot17(t,cam){const x=layer('board',cam),T=SH(17);takeaway(x,t,T,1);comp([['board',0]])}
function shot18(t,cam){const x=layer('board',cam),T=SH(18);takeaway(x,t,T,2);comp([['board',0]])}

// ---------- shots 19, 20: the ask ----------
function shotWave(t,cam,T,e0){const x=layer('board',cam);bgDusk(x,.35,489,760);
 const w=ease(seg(t,T+e0,T+e0+.55)),wv=Math.sin((t-T)*9);
 const p=mpose(t,{x:489,floor:1090,s:.9,look:.05,lookY:0,brow:.45,mouth:.95});
 p.hands={r:arm(p,'r',[489+190*.9+wv*12*w,1090-(STANDY+22)*.9-60+wv*30*w],w,'shotWave')};p.showH={r:w>.3?1:0};
 ground(x,1090);mdraw(x,p,cam);comp([['board',0]])}
function shot19(t,cam){shotWave(t,cam,SH(19),.1)}
function shot20(t,cam){shotWave(t,cam,SH(20),-1)}
function buttons(t,subAt,comAt){const x=ctx;x.setTransform(1,0,0,1,0,0);
 const c=fin(t,subAt,.55),pulse=1+.03*Math.sin((t-subAt)*7);
 if(c>0){x.save();x.translate(489,1265);const sc=lerp(.6,1,c)*pulse;x.scale(sc,sc);x.fillStyle=INKC;x.beginPath();x.roundRect(-330,-90,660,180,90);x.fill();pill(x,0,0,640,160,RED);x.fillStyle=CREAM;x.beginPath();x.moveTo(-250,-40);x.lineTo(-250,40);x.lineTo(-186,0);x.closePath();x.fill();
  x.restore();txt(x,'Subscribe',539,1270,84,CREAM,'center','800',seg(c,.6,1))}
 const cc=fin(t,comAt,.55),pu=1+.03*Math.sin((t-comAt)*7);
 if(cc>0){const S='COMMENT',fs=56,w2=tw(x,S,fs)+210,h=140;x.save();x.translate(489,1440);const k=lerp(.6,1,cc)*pu;x.scale(k,k);
  x.lineJoin='round';x.fillStyle=AMB;x.strokeStyle=INKC;x.lineWidth=8;x.beginPath();x.roundRect(-w2/2,-h/2,w2,h,h/2);x.fill();x.stroke();
  const ix=-w2/2+80;x.fillStyle=INKC;x.beginPath();x.roundRect(ix-38,-30,76,52,16);x.fill();x.beginPath();x.moveTo(ix-14,20);x.lineTo(ix-26,44);x.lineTo(ix+8,20);x.closePath();x.fill();x.fillStyle=AMB;for(const dx of [-18,0,18]){x.beginPath();x.arc(ix+dx,-4,5,0,7);x.fill()}
  x.restore();txt(x,S,489+60,1444,fs,INKC,'center','900',seg(cc,.6,1))}}

// ---------- overlays in screen space: the corner tag (every frame, inside the safe area) and the BEFORE/NOW tab ----------
function tag(){const x=ctx;x.setTransform(1,0,0,1,0,0);x.save();x.font='800 44px Arial';const S='AWS Greenlight',tw_=x.measureText(S).width,dw=x.measureText(' ·').width;const L0=60,w=26+tw_+dw+18+130+22,cy=134;
 if(L0+w>918)WARN.push('tag too wide '+(L0+w));
 pill(x,L0+w/2,cy,w,68,'rgba(18,12,34,.92)');txt(x,S,L0+26,cy+2,44,AMB,'left','800');txt(x,' ·',L0+26+tw_,cy+2,44,CREAM,'left','800');pill(x,L0+26+tw_+dw+18+65,cy,130,56,AMB);txt(x,'60s',L0+26+tw_+dw+18+65,cy+2,44,INKC,'center','800');x.restore()}
function tab(lab_,col){const x=ctx;x.setTransform(1,0,0,1,0,0);x.save();x.font='900 44px Arial';const w=x.measureText(lab_).width+60;x.restore();const cy=242,L0=60;
 pill(x,L0+w/2,cy,w,66,col);txt(x,lab_,L0+w/2,cy+2,44,INKC,'center','900')}

// ---------- cameras: a linear push on the whole board ----------
const push=(a=1,b=1.1)=>u=>({x:540,y:960,z:lerp(a,b,u),b:[0,0,0]});
const CAM=[()=>({})].concat(Array.from({length:19},()=>push(1,1.1)));
CAM[12]=push(1,1.08);CAM[13]=push(1,1.08);CAM[14]=push(1,1.03);
const SHOTS=[null,shot2,shot3,shot4,shot5,shot6,shot7,shot8,shot9,shot10,shot11,shot12,shot13,shot14,shot15,shot16,shot17,shot18,shot19,shot20];
FILM={dur:DUR,cuts:CF,fadeIn:0,fadeOut:0,
 cam(s,u,t){return CAM[s](u,t)},
 draw(t,cam,s){const o=t+1e-6;BOXES.length=0;REACH.length=0;CUR=s+1;
  if(!s)drawTitle(o);else SHOTS[s](o,cam);
  if(s==19)buttons(o,SH(20)+.15,SH(20)+.95);
  tag();
  if(s>=3&&s<=6)tab('BEFORE',AMB);if(s>=7&&s<=13)tab('NOW',TEAL);
  const fo=seg(o,DUR-.45,DUR-.03);if(fo>0)fadeTo(ctx,fo)},
 plants(){return {}}};
// ---------- sound events (the mix is in audio_mix.py): a brush on every cut, pops on cards and labels ----------
for(let i=1;i<CF.length-1;i++)say(ST(i),LOUD.includes(i)?'cutL':'cut');
for(const t of [SH(2)+.5,SH(2)+2.85,SH(3)+.4,SH(5)+.55,SH(5)+1.05,SH(6)+.4,SH(6)+.6,SH(7)+1.55,SH(8)+.15,SH(8)+1.0,SH(9)+.9,SH(9)+1.3,SH(10)+.3,SH(11)+.1,SH(11)+.65,SH(11)+2.0,SH(11)+2.7,SH(12)+.2,SH(13)+1.4,SH(14)+.3,SH(17)+.15,SH(18)+.15,SH(20)+.15,SH(20)+.95])say(t,'tick');
