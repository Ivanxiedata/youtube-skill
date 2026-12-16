// Episode: Skydive (ChatGPT Mac feature), told with a Mars rover. You = the mascot (coral hoodie, mission-control headset); the AI = a figure with a screen for a head (teal = Skydive, amber = past agents).
// Vertical 1080x1920. 21 shots (beats.md rows 0-20, the judge round 1 table). Voice laid in at VOICE_AT (audio_mix.py): film time = voice time + .3.
// Every cut time below is the middle of a measured silence of vo.wav (+.3), never typed by hand (L36, L53).
// Rules: no setLineDash; every stroke setting sits inside save/restore; no Math.random; text is 44 px or more and drawn at scale 1.0; no globalAlpha on figures; hexes are palette values only.
const AMB='#FFC66E',TEAL='#2DB2AE',CREAM='#F8E9CC',INKC='#120A1C',RED='#E4493F',PANEL='#2A1C46',DUSK='#120C22';
const DARKP='rgba(18,12,34,.94)',RUST='rgba(255,198,110,.26)',RUSTD='rgba(255,198,110,.14)',GLASS='rgba(248,233,204,.22)';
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

/* THE CLOCK: cut times of the 21 shots (film seconds) = middles of measured silences of vo.wav + .3 */
const TS=[0,2.133,4.533,5.433,7.533,10.233,11.4,12.8,16.267,20.367,23.9,26.667,31.267,33.633,36.2,41.033,45.167,47.1,50.3,53.867,55.5];
const LOUD=[2,3,4,5,6,7,8,10,12,13,14,16,18,19,20];
const DUR=Math.round(59.585*30)/30;
const CF=TS.map(t=>Math.round(t*30)).concat([Math.round(DUR*30)]);
const ST=i=>CF[i]/30,SH=n=>CF[n]/30;

// ---------- the cast ----------
const BL=[2.4,4.9,7.3,9.9,12.2,15.6,17.9,21.3,24.7,27.9,31.2,34.6,38.1,41.5,45.2,49.4,52.6,55.1];
function bodyT(x,p){x.translate(p.x,p.y);x.scale(p.s,p.s)}
function headT(x,p){bodyT(x,p);x.translate(p.headX||0,-HR-20+Math.sin(p.breath||0)*3+(p.headY||0));x.rotate(p.tilt||0)}
/* the costume: a mission-control headset (a flight controller's): band over the head, ear cup at the side, mic boom at the mouth. Drawn AFTER the person, in head units */
function headset(x){x.save();x.lineJoin='round';x.lineCap='round';
 x.strokeStyle=INKC;x.lineWidth=18;x.beginPath();x.arc(0,-6,HR+8,Math.PI*1.04,Math.PI*1.96);x.stroke();
 x.strokeStyle=CREAM;x.lineWidth=8;x.beginPath();x.arc(0,-6,HR+8,Math.PI*1.04,Math.PI*1.96);x.stroke();
 x.fillStyle=PANEL;x.strokeStyle=INKC;x.lineWidth=7;x.beginPath();x.roundRect(-HR-28,-34,40,84,16);x.fill();x.stroke();
 x.fillStyle=TEAL;x.beginPath();x.roundRect(-HR-18,-12,20,40,9);x.fill();
 x.strokeStyle=INKC;x.lineWidth=9;x.beginPath();x.moveTo(-HR-14,46);x.quadraticCurveTo(-HR+20,104,-40,92);x.stroke();
 x.fillStyle=TEAL;x.strokeStyle=INKC;x.lineWidth=5;x.beginPath();x.ellipse(-36,92,17,12,0,0,7);x.fill();x.stroke();x.restore()}
function mpose(t,o){const s=o.s||.7;return {x:o.x,y:o.y!==undefined?o.y:standY(o.floor,s),s,face:o.face||1,breath:t*2,blink:blinkAt(t,BL),hands:o.hands||{},showH:o.showH||{},look:o.look===undefined?.4:o.look,lookY:o.lookY===undefined?.1:o.lookY,brow:o.brow===undefined?.2:o.brow,mouth:o.mouth===undefined?.5:o.mouth,mouthW:28,tilt:o.tilt||0,noLegs:!!o.noLegs,open:o.open||0}}
function mdraw(x,p,cam){actor(x,'hero',HERO,p,cam);x.save();headT(x,p);headset(x);x.restore();return p}
const AIC=c=>({skin:c,cloth:PANEL,hood:c,hand:CREAM,face:INKC,leg:INKC,shoe:INKC,finger:INKC});
const AI_T=AIC(TEAL),AI_A=AIC(AMB);
function aiHead(x,cx,cy,k,col,t=0,ph=0){x.save();x.translate(cx,cy);x.scale(k,k);
 x.fillStyle=col;x.beginPath();x.roundRect(-114,-22,26,52,9);x.roundRect(88,-22,26,52,9);x.fill();
 rr(x,-98,-84,196,180,24,PANEL,col,9);
 x.fillStyle=INKC;x.beginPath();x.roundRect(-82,-68,164,148,14);x.fill();
 const bl=blinkAt(t+ph,BL);x.fillStyle=col;for(const sx of [-1,1]){x.beginPath();x.roundRect(sx*38-12,-26+(bl>.5?17:0),24,bl>.5?6:40,10);x.fill()}
 x.strokeStyle=col;x.lineWidth=9;x.lineCap='round';x.beginPath();x.moveTo(-34,36);x.quadraticCurveTo(0,58,34,36);x.stroke();x.restore()}
function ai(x,t,cam,o){const s=o.s||.5,col=o.col||TEAL,p={x:o.x,y:o.y,s,face:o.face||-1,breath:t*2,noLegs:true,hands:{},showH:{}};p.noFace=true;
 actor(x,o.id||'ai',col==TEAL?AI_T:AI_A,p,cam);aiHead(x,p.x+(p.headX||0)*p.s,p.y+(-HR-20+Math.sin(p.breath||0)*3-4)*p.s,p.s*1.05,col,t,o.ph||0);return p}
/* an arm from its rest pose to a world target; records the reach (rig units from the shoulder; limit about 199) */
function arm(p,side,world,e,name){const rest=side=='r'?[97.5,220]:[-97.5,220],sh=side=='r'?[73.5,34]:[-73.5,34],tg=w2l(p,world);
 REACH.push({s:CUR,name,side,d:Math.round(Math.hypot(tg[0]-sh[0],tg[1]-sh[1]))});return [lerp(rest[0],tg[0],e),lerp(rest[1],tg[1],e)]}

// ---------- the world ----------
function bgDusk(x,warm=.3,cx=489,cy=700){let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,DUSK);g.addColorStop(1,PANEL);x.fillStyle=g;x.fillRect(-900,-600,W+1800,H+1200);
 g=x.createRadialGradient(cx,cy,60,cx,cy,1100);g.addColorStop(0,`rgba(255,198,110,${warm})`);g.addColorStop(1,'rgba(255,198,110,0)');x.fillStyle=g;x.fillRect(-900,-600,W+1800,H+1200);
 x.fillStyle='rgba(248,233,204,.05)';for(let i=0;i<7;i++)x.fillRect(-900,330+i*88,W+1800,4)}
function ground(x,y,col=PANEL){x.fillStyle=col;x.fillRect(-900,y,W+1800,900);x.fillStyle='rgba(248,233,204,.35)';x.fillRect(-900,y,W+1800,5)}
function mars(x,y){x.fillStyle=PANEL;x.fillRect(-900,y,W+1800,900);x.fillStyle=RUST;x.fillRect(-900,y,W+1800,900);x.fillStyle='rgba(248,233,204,.3)';x.fillRect(-900,y,W+1800,5);
 x.fillStyle=RUSTD;for(const [qx,qy,qw] of [[140,28,120],[470,70,90],[800,40,150],[300,130,70],[690,150,110]]){x.beginPath();x.ellipse(qx,y+qy+40,qw,16,0,0,7);x.fill()}}
function dim(x,a=.78){x.save();x.fillStyle=`rgba(18,12,34,${a})`;x.fillRect(-900,-600,W+1800,H+1200);x.restore()}
function cursor(x,cx,cy,col,k=1){x.save();x.translate(cx,cy);x.scale(k,k);x.lineJoin='round';x.fillStyle=col;x.strokeStyle=INKC;x.lineWidth=5;x.beginPath();x.moveTo(0,0);x.lineTo(0,52);x.lineTo(13,40);x.lineTo(24,62);x.lineTo(34,57);x.lineTo(23,36);x.lineTo(40,35);x.closePath();x.fill();x.stroke();x.restore()}
function clickRing(x,cx,cy,u,col){if(u<=0||u>=1)return;x.save();x.strokeStyle=col;x.lineWidth=7;x.globalAlpha*=Math.sin(u*Math.PI);x.beginPath();x.arc(cx,cy,lerp(18,56,u),0,7);x.stroke();x.restore()}

// ---------- the Mac screen with its slide: a bar chart and its key (legend). o.leg: 0 below the chart, 1 on its right ----------
function macGeo(l,t,w){return {l,t,w,h:w*.8}}
function chartPts(g,leg){const sl=g.l+18,st=g.t+18,sw=g.w-36,sh=g.h-36;const pw=lerp(.84,.56,leg)*sw,pl=sl+sw*.08,top=st+sh*.1,ph=sh*.5,base=top+ph;
 const key=[0,1,2].map(i=>({x:lerp(pl+sw*.08+i*sw*.26,pl+pw+sw*.1,leg),y:lerp(base+sh*.2,top+ph*.12+i*ph*.3,leg)}));
 return {sl,st,sw,sh,pw,pl,top,ph,base,key}}
function mac(x,g,o={}){const leg=o.leg||0,c=chartPts(g,leg),k=g.w/500;
 x.save();x.fillStyle=PANEL;x.fillRect(g.l+g.w/2-50*k,g.t+g.h,100*k,34*k);x.fillStyle='rgba(248,233,204,.35)';x.fillRect(g.l+g.w/2-96*k,g.t+g.h+30*k,192*k,10*k);x.restore();
 rr(x,g.l,g.t,g.w,g.h,22*k,PANEL,CREAM,6);rr(x,g.l+18,g.t+18,g.w-36,g.h-36,8*k,CREAM,INKC,3);
 const hs=[.5,.85,.65],cols=[PANEL,TEAL,AMB],bw=c.pw/3*.62;
 x.save();x.strokeStyle=INKC;x.lineWidth=4;x.beginPath();x.moveTo(c.pl-10,c.top);x.lineTo(c.pl-10,c.base);x.lineTo(c.pl+c.pw,c.base);x.stroke();x.restore();
 hs.forEach((h,i)=>{const bx=c.pl+i*c.pw/3+(c.pw/3-bw)/2;rr(x,bx,c.base-c.ph*h,bw,c.ph*h,6*k,cols[i],INKC,4)});
 c.key.forEach((p,i)=>{rr(x,p.x-16*k,p.y-12*k,26*k,24*k,4*k,cols[i],INKC,3);x.fillStyle='rgba(18,10,28,.45)';x.fillRect(p.x+16*k,p.y-4*k,34*k,8*k)});
 return c}
function liveDot(x,t,cx,cy){const pu=.5+.5*Math.sin(t*7);x.save();x.fillStyle=`rgba(45,178,174,${.25+.35*pu})`;x.beginPath();x.arc(cx,cy,24+10*pu,0,7);x.fill();x.fillStyle=TEAL;x.strokeStyle=INKC;x.lineWidth=4;x.beginPath();x.arc(cx,cy,15,0,7);x.fill();x.stroke();x.restore()}
function snap(x,l,t,w,col=CREAM){const g=macGeo(l,t,w),k=w/500;x.save();x.fillStyle=INKC;x.beginPath();x.roundRect(l-8,t-8,w+16,g.h+16,14);x.fill();x.restore();rr(x,l,t,w,g.h,10,col,INKC,4);const c=chartPts(g,0),cols=[PANEL,TEAL,AMB],hs=[.5,.85,.65],bw=c.pw/3*.62;
 hs.forEach((h,i)=>rr(x,c.pl+i*c.pw/3+(c.pw/3-bw)/2,c.base-c.ph*h,bw,c.ph*h,5*k,cols[i],INKC,3));
 c.key.forEach((p,i)=>rr(x,p.x-16*k,p.y-12*k,26*k,24*k,4*k,cols[i],INKC,3))}

// ---------- the rover (six wheels, mast camera) ----------
function rover(x,cx,gy,k,o={}){x.save();x.translate(cx,gy);x.scale(o.face||1,1);x.scale(k,k);x.lineJoin='round';x.lineCap='round';
 x.fillStyle='rgba(18,10,28,.35)';x.beginPath();x.ellipse(0,0,120,12,0,0,7);x.fill();
 // rocker arm and six wheels: back row first
 x.strokeStyle=INKC;x.lineWidth=10;x.beginPath();x.moveTo(-70,-34);x.lineTo(0,-24);x.lineTo(70,-34);x.stroke();
 const wr=o.roll||0;
 for(const [wx,wy,r,col] of [[-62,-26,19,'rgba(18,10,28,.8)'],[0,-26,19,'rgba(18,10,28,.8)'],[62,-26,19,'rgba(18,10,28,.8)'],[-76,-20,24,INKC],[0,-20,24,INKC],[76,-20,24,INKC]]){x.fillStyle=col;x.beginPath();x.arc(wx,wy,r,0,7);x.fill();
  if(col==INKC){x.strokeStyle=CREAM;x.lineWidth=5;x.beginPath();x.arc(wx,wy,r*.55,wr,wr+Math.PI*1.4);x.stroke()}}
 rr(x,-92,-112,184,66,16,CREAM,INKC,5);
 x.fillStyle=TEAL;x.strokeStyle=INKC;x.lineWidth=4;x.beginPath();x.moveTo(-86,-118);x.lineTo(-24,-118);x.lineTo(-34,-136);x.lineTo(-96,-136);x.closePath();x.fill();x.stroke();
 x.strokeStyle=INKC;x.lineWidth=8;x.beginPath();x.moveTo(56,-112);x.lineTo(56,-170);x.stroke();
 rr(x,34,-198,56,36,8,CREAM,INKC,4);x.fillStyle=INKC;x.beginPath();x.arc(80,-180,9,0,7);x.fill();x.fillStyle=TEAL;x.beginPath();x.arc(80,-180,4,0,7);x.fill();
 if(o.flash>0){x.fillStyle=`rgba(248,233,204,${.85*o.flash})`;x.beginPath();x.arc(88,-180,34*o.flash+8,0,7);x.fill()}
 x.restore()}
function dots(x,pts,n,col=AMB,r=7){x.save();x.fillStyle=col;x.strokeStyle=INKC;x.lineWidth=2;for(let i=0;i<n;i++){const u=n==1?0:i/(n-1),seg_=pts.length-1,q=u*seg_,j=Math.min(Math.floor(q),seg_-1),f=q-j;x.beginPath();x.arc(lerp(pts[j][0],pts[j+1][0],f),lerp(pts[j][1],pts[j+1][1],f),r,0,7);x.fill()}x.restore()}
function joystick(x,bx,by,ang,k=1){x.save();x.translate(bx,by);x.scale(k,k);x.fillStyle=INKC;x.beginPath();x.roundRect(-56,-16,112,32,12);x.fill();x.strokeStyle=CREAM;x.lineWidth=4;x.beginPath();x.roundRect(-56,-16,112,32,12);x.stroke();
 const tx=Math.sin(ang)*110,ty=-Math.cos(ang)*110;x.strokeStyle=INKC;x.lineWidth=20;x.lineCap='round';x.beginPath();x.moveTo(0,-8);x.lineTo(tx,ty);x.stroke();x.strokeStyle=CREAM;x.lineWidth=9;x.beginPath();x.moveTo(0,-8);x.lineTo(tx,ty);x.stroke();
 x.fillStyle=AMB;x.strokeStyle=INKC;x.lineWidth=5;x.beginPath();x.arc(tx,ty,26,0,7);x.fill();x.stroke();x.restore();return [bx+tx*k,by+ty*k]}

// ---------- the ribbon of live video frames, from a to b (frames run on a loop; the ends are covered by the screen and the AI) ----------
function ribbon(x,t,a,b,col=TEAL){x.save();const dx=b[0]-a[0],dy=b[1]-a[1],L_=Math.hypot(dx,dy),ang=Math.atan2(dy,dx);x.translate(a[0],a[1]);x.rotate(ang);
 x.fillStyle='rgba(45,178,174,.30)';x.beginPath();x.roundRect(-10,-26,L_+20,52,12);x.fill();x.strokeStyle=col;x.lineWidth=5;x.beginPath();x.roundRect(-10,-26,L_+20,52,12);x.stroke();
 const gap=74,off=(t*130)%gap;for(let q=-gap;q<L_+gap;q+=gap){const px=q+off;if(px<0||px>L_-30)continue;rr(x,px,-18,40,36,6,CREAM,INKC,3);x.fillStyle=col;x.fillRect(px+8,-10,24,20)}x.restore()}

// ---------- the title card (until the measured pause inside line 1, after "OpenAI's Skydive,") ----------
function sticker(x,fs){x.font=`bold ${fs}px Impact, "Arial Black", sans-serif`;const sw=x.measureText('IN 60 SECONDS').width+70;
 x.fillStyle=INKC;x.beginPath();x.roundRect(-sw/2-10,-fs*.74,sw+20,fs*1.48,30);x.fill();x.fillStyle=RED;x.beginPath();x.roundRect(-sw/2,-fs*.64,sw,fs*1.28,22);x.fill();
 x.fillStyle=CREAM;x.textBaseline='middle';x.textAlign='left';x.fillText('IN 60 SECONDS',-sw/2+35,fs*.06)}
function drawTitle(t){const x=ctx;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.filter='none';x.globalCompositeOperation='source-over';
 let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,DUSK);g.addColorStop(.6,PANEL);g.addColorStop(1,DUSK);x.fillStyle=g;x.fillRect(0,0,W,H);
 g=x.createRadialGradient(489,820,60,489,820,980);g.addColorStop(0,'rgba(255,198,110,.5)');g.addColorStop(1,'rgba(255,198,110,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
 x.save();x.translate(489,H/2);const z=1.03+.05*Math.min(1,t/ST(1));x.scale(z,z);x.translate(-489,-H/2);
 x.textAlign='center';x.textBaseline='alphabetic';x.lineJoin='round';
 const font=q=>`bold ${q}px Impact, "Arial Black", sans-serif`;
 const put=(s,X,Y,q,col)=>{x.font=font(q);x.lineWidth=q*.17;x.strokeStyle=INKC;x.strokeText(s,X,Y);x.fillStyle=col;x.fillText(s,X,Y);const m=x.getTransform(),w=x.measureText(s).width;BOXES.push({k:'T:'+s,s:0,l:m.a*(X-w/2)+m.e,t:m.d*(Y-q*.75)+m.f,r:m.a*(X+w/2)+m.e,b:m.d*Y+m.f})};
 x.font=font(100);const s1=100*780/x.measureText('SKYDIVE').width,s0=100*600/x.measureText("LEARN OPENAI'S").width;
 const y0=760,q1=Math.min(s1,330);put("LEARN OPENAI'S",489,y0,Math.min(110,s0),CREAM);put('SKYDIVE',489,y0+q1*.86,q1,AMB);
 x.save();x.translate(489,1340);x.rotate(-.035);sticker(x,96);x.restore();
 x.restore();
 g=x.createRadialGradient(W/2,H/2,H*.5,W/2,H/2,H*1.1);g.addColorStop(0,'rgba(18,12,34,0)');g.addColorStop(1,'rgba(18,12,34,.4)');x.fillStyle=g;x.fillRect(0,0,W,H)}

// ---------- small pictures reused by shots and recall panels ----------
function earth(x,cx,cy,r){x.save();x.fillStyle=TEAL;x.strokeStyle=INKC;x.lineWidth=5;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.stroke();x.fillStyle=CREAM;x.beginPath();x.ellipse(cx-r*.3,cy-r*.2,r*.32,r*.22,.5,0,7);x.fill();x.beginPath();x.ellipse(cx+r*.35,cy+r*.3,r*.26,r*.18,-.4,0,7);x.fill();x.restore()}
function marsBall(x,cx,cy,r){x.save();x.fillStyle=PANEL;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.fillStyle='rgba(255,198,110,.75)';x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.strokeStyle=INKC;x.lineWidth=5;x.stroke();x.fillStyle='rgba(18,10,28,.25)';x.beginPath();x.ellipse(cx-r*.3,cy+r*.25,r*.28,r*.14,0,0,7);x.fill();x.restore()}
function photo(x,l,t,w,routeN=0){const h=w*.72;x.save();x.fillStyle=INKC;x.beginPath();x.roundRect(l-8,t-8,w+16,h+16,12);x.fill();x.restore();rr(x,l,t,w,h,8,CREAM,INKC,3);
 x.save();x.beginPath();x.rect(l+6,t+6,w-12,h-12);x.clip();x.fillStyle=PANEL;x.fillRect(l,t,w,h);x.fillStyle='rgba(255,198,110,.5)';x.fillRect(l,t+h*.45,w,h);x.fillStyle='rgba(18,10,28,.5)';x.beginPath();x.ellipse(l+w*.3,t+h*.72,w*.12,h*.07,0,0,7);x.fill();x.beginPath();x.ellipse(l+w*.72,t+h*.82,w*.1,h*.06,0,0,7);x.fill();
 if(routeN>0)dots(x,[[l+w*.25,t+h*.88],[l+w*.5,t+h*.62],[l+w*.8,t+h*.68]],routeN,AMB,5);x.restore();return h}
function loopArrow(x,t,l,tp,w,h,r,col=AMB,lw=12){const P=[];const nx=[[l+r,tp,l+w-r,tp],[l+w,tp+r,l+w,tp+h-r],[l+w-r,tp+h,l+r,tp+h],[l,tp+h-r,l,tp+r]];
 const corner=(cx,cy,a0)=>{for(let i=1;i<8;i++){const a=a0+i/8*Math.PI/2;P.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r])}};
 const line=(a)=>{for(let i=0;i<12;i++)P.push([lerp(a[0],a[2],i/12),lerp(a[1],a[3],i/12)])};
 line(nx[0]);corner(l+w-r,tp+r,-Math.PI/2);line(nx[1]);corner(l+w-r,tp+h-r,0);line(nx[2]);corner(l+r,tp+h-r,Math.PI/2);line(nx[3]);corner(l+r,tp+r,Math.PI);
 const N=P.length,len=Math.floor(N*.62),st=Math.floor(((t*.45)%1)*N);x.save();x.lineCap='round';x.lineJoin='round';
 x.strokeStyle='rgba(255,198,110,.28)';x.lineWidth=lw*.6;x.beginPath();P.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();x.stroke();
 x.strokeStyle=col;x.lineWidth=lw;x.beginPath();for(let i=0;i<len;i++){const p=P[(st+i)%N];i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1])}x.stroke();
 const a=P[(st+len-1)%N],b=P[(st+len-6+N)%N],ang=Math.atan2(a[1]-b[1],a[0]-b[0]);x.fillStyle=col;x.strokeStyle=INKC;x.lineWidth=4;x.beginPath();x.moveTo(a[0]+Math.cos(ang)*26,a[1]+Math.sin(ang)*26);x.lineTo(a[0]+Math.cos(ang+2.4)*26,a[1]+Math.sin(ang+2.4)*26);x.lineTo(a[0]+Math.cos(ang-2.4)*26,a[1]+Math.sin(ang-2.4)*26);x.closePath();x.fill();x.stroke();x.restore()}
function chip(x,cx,cy,s,lit){const w=tw(x,s,44)+56,h=72;x.save();x.beginPath();x.roundRect(cx-w/2,cy-h/2,w,h,36);x.fillStyle=`rgba(255,198,110,${.1+.32*lit})`;x.fill();x.strokeStyle=AMB;x.lineWidth=4+5*lit;x.stroke();reg(x,'P',cx-w/2,cy-h/2,w,h);x.restore();txt(x,s,cx,cy+2,44,CREAM,'center');return w}
function desk(x,l,t,w){rr(x,l,t,w,26,10,PANEL,CREAM,5);x.fillStyle='rgba(248,233,204,.2)';x.fillRect(l+30,t+26,14,60);x.fillRect(l+w-44,t+26,14,60)}
function desk2(x,l,t,w){rr(x,l,t,w,26,10,PANEL,CREAM,5)}

// ---------- shared small pieces ----------
function skyTag(x,cx,cy){const w=tw(x,'SKYDIVE',44)+56;pill(x,cx,cy,w,68,TEAL);txt(x,'SKYDIVE',cx,cy+2,44,INKC,'center');return w}
function pastTag(x,cx,cy){const S='PAST COMPUTER USE AGENT',w=tw(x,S,44)+56,X=clamp(cx,112+w/2,878-w/2);pill(x,X,cy,w,68,AMB);txt(x,S,X,cy+2,44,INKC,'center');return w}
/* the mascot's speech bubble: ONE drawing for shot 13 and the NOW recall. Box + tail at full alpha, grows on scale only (about the mouth); the text is drawn at its own size once the box is mostly out (L44, L48) */
const mouthTip=p=>[p.x+(HR+8)*p.s,p.y+(-HR-20+53)*p.s];
function speech(x,p,o){const tip=mouthTip(p),k=o.k===undefined?1:o.k;if(k<=0)return;const w=o.w,h=o.h,bx=o.bx,by=o.by,yc=clamp(tip[1],by+30,by+h-30);
 x.save();x.translate(tip[0],tip[1]);x.scale(k,k);x.translate(-tip[0],-tip[1]);x.fillStyle=CREAM;x.strokeStyle=INKC;x.lineWidth=5;x.lineJoin='round';
 x.beginPath();x.moveTo(bx+4,yc-22);x.lineTo(tip[0],tip[1]);x.lineTo(bx+4,yc+22);x.closePath();x.fill();x.stroke();
 x.beginPath();x.roundRect(bx,by,w,h,28);x.fill();x.stroke();x.fillRect(bx-3,yc-20,10,40);x.restore();
 const ta=o.ta===undefined?1:o.ta;if(ta>0)o.lines.forEach((s,i)=>txt(x,s,bx+w/2,by+h/2-(o.lines.length-1)*28+i*56+2,44,INKC,'center','900',ta))}

// ---------- shot 0: title card; shots 1, 2, 3: the screen ----------
function deskPose(t,o){return mpose(t,Object.assign({x:200,y:880,s:.68,noLegs:true,look:.85,lookY:.1,brow:.3,mouth:.5},o||{}))}
function shot1(t,cam){const x=layer('board',cam),T=SH(1);bgDusk(x,.3,489,760);
 const p=deskPose(t);mdraw(x,p,cam);
 const g=macGeo(350,500,520),c=mac(x,g,{});ground(x,1010);
 const cx=lerp(560,600,ease(seg(t,T+.3,T+1.0)))+0,cy=lerp(660,700,ease(seg(t,T+.3,T+1.0)));cursor(x,cx,cy,TEAL,1);
 const k=c.key[1];x.save();x.strokeStyle=CREAM;x.lineWidth=5;x.lineCap='round';x.beginPath();x.moveTo(k.x,k.y+14);x.lineTo(k.x,1066);x.stroke();x.restore();
 const lw=tw(x,'LEGEND',44)+56;pill(x,k.x,1096,lw,68,TEAL);txt(x,'LEGEND',k.x,1098,44,INKC,'center');
 lab(x,['SKYDIVE: A CHATGPT','MAC FEATURE'],489,1290,44,AMB,{});
 comp([['board',0]])}
function shot2(t,cam){const x=layer('board',cam),T=SH(2);bgDusk(x,.3,489,700);
 const g=macGeo(150,340,640),c=mac(x,g,{}),cur=lerp(0,1,ease(seg(t,T+.2,T+.8)));
 cursor(x,lerp(460,520,cur),lerp(560,600,cur),TEAL,1.1);
 ribbon(x,t,[640,g.t+g.h-30],[640,1040]);
 ai(x,t,cam,{x:640,y:1156,s:.5,face:-1,col:TEAL});
 pill(x,g.l+g.w-110,g.t,200,66,DARKP);x.save();x.beginPath();x.roundRect(g.l+g.w-110-100,g.t-33,200,66,33);x.strokeStyle=TEAL;x.lineWidth=4;x.stroke();x.restore();liveDot(x,t,g.l+g.w-110-62,g.t);txt(x,'LIVE',g.l+g.w-110-34,g.t+2,44,CREAM,'left');
 skyTag(x,330,1060);
 lab(x,['WATCHES YOUR','SCREEN LIVE'],489,1400,44,AMB,{});
 comp([['board',0]])}
function shot3(t,cam){const x=layer('board',cam),T=SH(3);bgDusk(x,.3,489,760);ground(x,1010);
 const leg=.45*ease(seg(t,T+.25,T+1.6)),e=fin(t,T+.1,.4),g=macGeo(350,500,520),c=mac(x,g,{leg});
 const p=deskPose(t,{});p.hands={r:arm(p,'r',[352,846],e,'shot3 point')};p.showH={r:e>.25?1:0};mdraw(x,p,cam);
 ribbon(x,t,[540,g.t+g.h-24],[540,1040]);ai(x,t,cam,{x:540,y:1156,s:.5,face:-1,col:TEAL});skyTag(x,760,1156);
 const k=c.key[1];cursor(x,k.x+8,k.y+8,TEAL,1);
 lab(x,'AS YOU STEER IT',489,1400,44,AMB,{});
 comp([['board',0]])}

// ---------- shot 4: the turn card ----------
function shot4(t,cam){const x=layer('board',cam),T=SH(4);bgDusk(x,.28,489,760);mars(x,1180);
 const u=seg(t,T,ST(5));rover(x,lerp(240,640,u),1400,.85,{roll:u*18});
 rr(x,112,500,766,340,40,DARKP,AMB,7);
 const f1=Math.min(104,104*680/impW(x,"HERE'S HOW,",104)),f2=Math.min(104,104*680/impW(x,'WITH A MARS ROVER',104));
 imp(x,"HERE'S HOW,",489,620,f1,CREAM);imp(x,'WITH A MARS ROVER',489,740,f2,AMB);
 comp([['board',0]])}

// ---------- shots 5, 6, 7: the story (a Mars rover and NASA) ----------
function shot5(t,cam){const x=layer('board',cam),T=SH(5);bgDusk(x,.28,489,760);
 const A=[250,480],B=[740,1130];earth(x,A[0]-60,A[1]-20,66);marsBall(x,B[0]+20,B[1],96);
 const a=[A[0]+20,A[1]+30],b=[B[0]-90,B[1]-60],u=seg(t,T,ST(6)),pos=lerp(.06,.5,u);
 dots(x,[a,b],20,'rgba(248,233,204,.8)',6);
 x.save();x.fillStyle=AMB;x.strokeStyle=INKC;x.lineWidth=5;x.beginPath();x.arc(lerp(a[0],b[0],pos),lerp(a[1],b[1],pos),17,0,7);x.fill();x.stroke();x.restore();
 lab(x,'MARS IS TOO FAR',489,1380,44,AMB,{});
 comp([['board',0]])}
function earthDesk(t,cam,x,o){ // the Earth control desk: the mascot at it, a joystick on it
 const s=.7,e=fin(t,o.T+.15,.5),p=mpose(t,{x:o.x,y:o.y,s,noLegs:true,look:.9,lookY:.1,brow:.3,mouth:o.mouth===undefined?.4:o.mouth});
 return {p,s,e}}
function shot6(t,cam){const x=layer('board',cam),T=SH(6);bgDusk(x,.28,489,760);mars(x,1130);
 earth(x,200,470,56);
 rover(x,690,1290,.85,{roll:0});
 // cable from the joystick to the rover, crossed out
 x.save();x.strokeStyle=CREAM;x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(420,1000);x.bezierCurveTo(480,1080,500,1180,580,1230);x.stroke();x.restore();
 const mid=[498,1112],ex=fin(t,T+.3,.5);x.save();x.lineCap='round';for(const [col,w_] of [[INKC,22],[AMB,10]]){x.strokeStyle=col;x.lineWidth=w_;x.beginPath();x.moveTo(mid[0]-34*ex,mid[1]-34*ex);x.lineTo(mid[0]+34*ex,mid[1]+34*ex);x.moveTo(mid[0]+34*ex,mid[1]-34*ex);x.lineTo(mid[0]-34*ex,mid[1]+34*ex);x.stroke()}x.restore();
 const {p,s,e}=earthDesk(t,cam,x,{T,x:260,y:840});
 const base=[360,982],ball=joystick(x,base[0],base[1],0,.55);p.hands={r:arm(p,'r',ball,e,'shot6 joystick')};p.showH={r:e>.25?1:0};
 mdraw(x,p,cam);desk(x,112,982,380);
 lab(x,['TOO FAR TO','JOYSTICK IT'],489,1420,44,AMB,{});
 comp([['board',0]])}
function shot7(t,cam){const x=layer('board',cam),T=SH(7);bgDusk(x,.28,489,760);mars(x,1060);
 const gy=1230,r0=210,r1=470,roll=ease(seg(t,T+.1,T+1.0)),rx=lerp(r0,r1,roll),flash=Math.sin(Math.PI*seg(t,T+1.0,T+1.35));
 // the first route (dotted, ahead of the rover) and the next route (drawn on the photo, then flown back)
 const fly=ease(seg(t,T+1.35,T+1.95)),drawN=Math.round(8*seg(t,T+2.0,T+2.8)),back=ease(seg(t,T+2.75,T+3.3));
 dots(x,[[r0,gy+8],[r1,gy+8]],9,'rgba(255,198,110,.7)',6);
 const nxt=ease(seg(t,T+3.0,T+3.5));if(nxt>0)dots(x,[[r1+60,gy+8],[r1+300,gy+8]],8,AMB,6*nxt);
 rover(x,rx,gy,.8,{roll:roll*12,flash});
 // the photo: from the rover's camera up to the desk, drawn on, back down to the rover
 const PW=250,home=[r1+90,gy-250],desk_=[400,640];
 let px=lerp(home[0],desk_[0],fly),py=lerp(home[1],desk_[1],fly),pk=lerp(.4,1,fly);
 if(back>0){px=lerp(desk_[0],r1+160,back);py=lerp(desk_[1],gy-60,back);pk=lerp(1,.35,back)}
 // the mascot at the Earth desk
 const e=fin(t,T+1.5,.5),p=mpose(t,{x:200,y:640,s:.75,noLegs:true,look:.9,lookY:.3,brow:.3,mouth:.4});
 const k=drawN/8,hx=lerp(300,385,k),hy=lerp(700,665,k)+Math.sin(t*26)*(drawN>0&&drawN<8?3:0);
 p.hands={r:arm(p,'r',[hx,hy],e*(1-back),'shot7 draw')};p.showH={r:(e*(1-back))>.25?1:0};
 mdraw(x,p,cam);desk(x,112,810,360);
 if(fly>0){x.save();x.translate(px,py);x.scale(pk,pk);photo(x,-PW/2,-PW*.36,PW,drawN);x.restore()}
 lab(x,['IT DRIVES, THEN','PHOTOGRAPHS FOR THE','NEXT PLAN'],489,1385,44,AMB,{});
 comp([['board',0]])}

// ---------- shots 8, 9, 10: BEFORE (past computer use agents loop) ----------
function shot8(t,cam){const x=layer('board',cam),T=SH(8);bgDusk(x,.3,489,760);
 const g=macGeo(290,580,500);mac(x,g,{});cursor(x,540,760,AMB,1);
 loopArrow(x,t,230,520,620,520,64,AMB,12);
 lab(x,['OPENAI SAYS:','THEY LOOPED'],489,1260,44,AMB,{});
 comp([['board',0]])}
/* shot 9's picture and state, used by the shot and by the BEFORE recall: o.g the screen, o.ai {x,y,s,id}, o.k picture scale, o.f snapshot flight 0..1, o.fr flash 0..1, o.press1/2 ring progress or -1 */
function beforeScene(x,t,cam,o){const g=o.g,c=chartPts(g,0),k=o.k||1,cur=[c.pl+c.pw*.5,c.base-c.ph*.6];
 mac(x,g,{});cursor(x,cur[0],cur[1],AMB,.9*k);
 for(const u of [o.press1,o.press2])if(u>=0&&u<1){x.save();x.strokeStyle=AMB;x.lineWidth=7;x.globalAlpha*=1-u;x.beginPath();x.arc(cur[0],cur[1],lerp(18,56,u)*k,0,7);x.stroke();x.restore()}
 if(o.fr>0){x.save();x.strokeStyle=`rgba(248,233,204,${o.fr})`;x.lineWidth=14*k;x.beginPath();x.roundRect(g.l-8,g.t-8,g.w+16,g.h+16,26);x.stroke();x.restore()}
 ai(x,t,cam,{x:o.ai.x,y:o.ai.y,s:o.ai.s,face:-1,col:AMB,ph:1,id:o.ai.id});
 if(o.f>0&&o.f<1){const f=o.f,w=lerp(g.w,g.w*.31,f),l=lerp(g.l,o.ai.x-w/2-10*k,f),tp=Math.max(o.minTop===undefined?-1e9:o.minTop,lerp(g.t,o.ai.y-235*k,f));snap(x,l,tp,w)}}
function chipsRow(x,cy,lits,two){const names=two?['ACT','SCREENSHOT']:['ACT','SCREENSHOT','ACT'],ws=names.map(s=>tw(x,s,44)+56),gap=26,tot=ws.reduce((a,b)=>a+b,0)+gap*(names.length-1);let l0=489-tot/2;
 names.forEach((s,i)=>{chip(x,l0+ws[i]/2,cy,s,lits[i]);l0+=ws[i]+gap})}
const evon=(t,E)=>t>=E?.55+.45*ease(seg(t,E,E+.2)):0;   // lights on the frame of its event, then settles
function shot9(t,cam){const x=layer('board',cam),T=SH(9);bgDusk(x,.3,489,760);
 const A=T+.3,S=T+1.0,A2=T+2.4;
 const aOn=evon(t,A),sOn=evon(t,S),a2On=evon(t,A2);
 const g=macGeo(112,570,420);
 beforeScene(x,t,cam,{g,ai:{x:700,y:850,s:.55,id:"ai"},k:1,f:t>=S?ease(seg(t,S,S+.7)):0,fr:t>=S?Math.max(0,1-seg(t,S,S+.25)):0,
  press1:t>=A?seg(t,A,A+.5):-1,press2:t>=A2?seg(t,A2,A2+.5):-1});
 pastTag(x,489,1110);
 chipsRow(x,1290,[aOn*(1-(sOn>0?evon(t,S):0)),sOn*(1-(a2On>0?evon(t,A2):0)),a2On],false);
 comp([['board',0]])}
function shot10(t,cam){const x=layer('board',cam),T=SH(10);bgDusk(x,.3,489,760);
 const g=macGeo(290,520,500);mac(x,g,{});cursor(x,540,720,AMB,1);dim(x,.72);
 rr(x,112,640,766,420,40,DARKP,AMB,7);
 const f=Math.min(100,100*680/impW(x,'SKYDIVE MUST',100));imp(x,'SKYDIVE MUST',489,780,f,CREAM);imp(x,'STOP TO LOOK?',489,920,Math.min(100,100*680/impW(x,'STOP TO LOOK?',100)),AMB);
 comp([['board',0]])}

// ---------- shots 11, 12, 13: NOW (Skydive watches live; you steer) ----------
function shot11(t,cam){const x=layer('board',cam),T=SH(11);bgDusk(x,.3,489,760);
 const g=macGeo(200,420,480),c=chartPts(g,0),b=c.base-c.ph*.7,tt=t-T,ph=(tt%1.1)/1.1;
 mac(x,g,{});ribbon(x,t,[440,g.t+g.h-24],[440,1040]);
 const cx=c.pl+c.pw*.55,cy=b;cursor(x,cx,cy,TEAL,1);clickRing(x,cx,cy,ph<.45?ph/.45:0,TEAL);
 ai(x,t,cam,{x:440,y:1150,s:.5,face:-1,col:TEAL});
 skyTag(x,690,1090);
 lab(x,['OPENAI SAYS: WATCHES','LIVE, EVEN MID-CLICK'],489,1410,44,AMB,{});
 comp([['board',0]])}
function panelBox(x,l,t,w,h,col){x.save();x.beginPath();x.roundRect(l,t,w,h,28);x.fillStyle=DARKP;x.fill();x.strokeStyle=col;x.lineWidth=6;x.stroke();x.restore()}
const PA=[112,340,766,470],PB=[112,840,766,450];
function splitScene(t,cam,x,T,o){ // top: the mascot and a rover on the ground; bottom: the chart
 panelBox(x,...PA,CREAM);panelBox(x,...PB,TEAL);
 x.save();x.beginPath();x.roundRect(PA[0]+3,PA[1]+3,PA[2]-6,PA[3]-6,26);x.clip();
 ground(x,740,PANEL);
 const sw=Math.sin(t*1.7);const jang=o.joy?.35*sw:0;
 let ball=null;
 if(o.joy>0){ball=joystick(x,330,722,jang,.6*o.joy)}
 const p=mpose(t,{x:225,y:560,s:.72,noLegs:true,look:.9,lookY:.1,brow:.3,mouth:o.mouth||.4});
 if(o.joy>0){const e=fin(t,T+.15,.5);p.hands={r:arm(p,'r',ball,e,'split joystick')};p.showH={r:e>.25?1:0}}
 mdraw(x,p,cam);desk2(x,112,722,300);
 const rx=o.joy?660+60*sw:700;rover(x,rx,o.roverY||725,o.rk||.62,{roll:o.joy?t*3:0});
 if(o.after)o.after(x,t,T,p);
 x.restore();
 const g=macGeo(300,880,400),c=mac(x,g,{leg:o.leg||0});
 return {g,c}}
function shot12(t,cam){const x=layer('board',cam),T=SH(12);bgDusk(x,.3,489,760);
 const {g,c}=splitScene(t,cam,x,T,{joy:1,roverY:722,rk:.62});
 const k=c.key[2];cursor(x,k.x+8,k.y+8,TEAL,.8);
 lab(x,['LIKE A JOYSTICK:','STEER MID-TASK'],489,1410,44,AMB,{});
 comp([['board',0]])}
const SPEECH={bx:440,by:395,w:340,h:150,lines:['LEGEND ON','THE RIGHT']};
function shot13(t,cam){const x=layer('board',cam),T=SH(13);bgDusk(x,.3,489,760);
 const leg=ease(seg(t,T+1.0,T+1.9)),bk=ease(seg(t,T+.3,T+.9));
 const {g,c}=splitScene(t,cam,x,T,{joy:0,leg,roverY:760,rk:.5,mouth:.7,after:(x,t,T,p)=>{
  const jy=ease(seg(t,T+.05,T+.55));if(jy<1){const base=[330,722+80*jy],k_=.6*(1-jy);if(k_>.02)joystick(x,base[0],base[1],0,k_)}
  speech(x,p,Object.assign({},SPEECH,{k:.55+.45*bk,ta:seg(t,T+.75,T+1.0)}))}});
 const k=c.key[1];cursor(x,k.x+8,k.y+8+Math.sin(t*6)*5*leg,TEAL,.8);
 comp([['board',0]])}

// ---------- shots 14, 15: the proof (OpenAI's own number, with its test) ----------
const BASEY=1130,PXM=45;
function meter(x,t,T,o){ // o.sky: 0..1 teal bar grown; o.bef: 0..1 amber bar grown; o.chip: 0..1
 rr(x,112,340,766,1040,32,DARKP,CREAM,5);
 lab(x,['MINUTES A DESKTOP','TEST TASK'],489,452,44,CREAM,{line:AMB});
 pill(x,489,330,tw(x,'OPENAI SAYS',44)+60,66,AMB);txt(x,'OPENAI SAYS',489,332,44,INKC,'center');
 x.save();x.strokeStyle='rgba(248,233,204,.5)';x.lineWidth=5;x.beginPath();x.moveTo(150,BASEY);x.lineTo(850,BASEY);x.stroke();x.restore();
 const bw=190,cs=300,cb=660,hs=2*PXM*o.sky,hb=11*PXM*o.bef;
 if(hs>1)rr(x,cs-bw/2,BASEY-hs,bw,hs,10,TEAL,INKC,5);
 if(hb>1)rr(x,cb-bw/2,BASEY-hb,bw,hb,10,AMB,INKC,5);
 txt(x,'SKYDIVE',cs,BASEY+46,44,TEAL,'center');
 if(o.sky>.5)txt(x,'ABOUT 2',cs,BASEY-hs-40,44,CREAM,'center');
 if(o.showB){txt(x,'BEFORE',cb,BASEY+46,44,AMB,'center');if(o.bef>.95)txt(x,'11',cb,BASEY-hb-40,56,CREAM,'center')}
 if(o.chip>0){const w=tw(x,'SIMILAR ACCURACY',44)+60;boxIn(x,489,BASEY+140,o.chip,.9,()=>pill(x,489,BASEY+140,w,72,TEAL),()=>txt(x,'SIMILAR ACCURACY',489,BASEY+142,44,INKC,'center'))}}
function shot14(t,cam){const x=layer('board',cam),T=SH(14);bgDusk(x,.3,489,760);
 meter(x,t,T,{sky:ease(seg(t,T+3.0,T+4.0)),bef:0,showB:false,chip:0});comp([['board',0]])}
function shot15(t,cam){const x=layer('board',cam),T=SH(15);bgDusk(x,.3,489,760);
 meter(x,t,T,{sky:1,bef:ease(seg(t,T+.4,T+1.8)),showB:true,chip:fin(t,T+1.9,.6)});comp([['board',0]])}

// ---------- shots 16, 17, 18: WHAT WE LEARNED (recalls reuse the recalled shots' drawing functions and state) ----------
function learnedBg(x,t,T,n){bgDusk(x,.3,489,760);mars(x,1180);rover(x,lerp(300,560,seg(t,T,T+3)),1400,.8,{roll:t*3});if(n>0)dim(x,.55)}
function head(x,y,h){rr(x,112,y,766,h,36,DARKP,AMB,7);const f=Math.min(80,80*660/impW(x,'WHAT WE LEARNED',80));imp(x,'WHAT WE LEARNED',489,y+h/2+2,f,AMB)}
function shot16(t,cam){const x=layer('board',cam),T=SH(16);learnedBg(x,t,T,0);rr(x,112,560,766,300,40,DARKP,AMB,7);
 const f=Math.min(110,110*680/impW(x,'WHAT WE LEARNED',110));imp(x,'WHAT WE',489,660,f,AMB);imp(x,'LEARNED',489,780,f,AMB);comp([['board',0]])}
/* the BEFORE recall: shot 7's photo card + shot 9's picture (snapshot on its way to the amber AI, SCREENSHOT lit) + shot 8's loop arrow. k 1 = full, .7 = the smaller panel under the same title */
function beforePanel(x,t,cam,Y,k,full){const ry=Y+(full?150:124),pw=150*k,mw=230*k,gl=146+pw+30+30*k,g=macGeo(gl,ry+(full?36:24)*(k),mw),aix=full?770:690;
 const bot=g.t+g.h+34*k,ty=bot+(full?50:44),H=(full?ty+34+30+72+30:ty+34+22)-Y;
 panelBox(x,112,Y,766,H,AMB);
 txt(x,'BEFORE, LIKE THE ROVER:',489,Y+36,44,AMB,'center');txt(x,'COMPUTER USE AGENTS',489,Y+92,44,AMB,'center');
 photo(x,146,g.t+g.h*.5-pw*.36-4,pw,8);
 loopArrow(x,t,g.l-30*k,g.t-30*k,g.w+60*k,g.h+60*k,26*k,AMB,10*k);
 beforeScene(x,t,cam,{g,ai:{x:aix,y:g.t+g.h*.55,s:.36*k+.06,id:'ai'+(full?'r':'q')},k,f:.7,minTop:g.t-6,fr:0,press1:-1,press2:-1});
 pastTag(x,489,ty);
 if(full)chipsRow(x,ty+34+30+36,[0,1],true);return H}
function nowPanel(x,t,cam,Y){const H=462;panelBox(x,112,Y,766,H,TEAL);
 txt(x,'NOW: SKYDIVE',489,Y+36,44,TEAL,'center');
 const p=mpose(t,{x:200,y:Y+160,s:.3,noLegs:true,look:.9,lookY:.1,brow:.3,mouth:.7});mdraw(x,p,cam);
 speech(x,p,{bx:290,by:Y+90,w:340,h:150,lines:SPEECH.lines,k:1,ta:1});
 const g=macGeo(146,Y+262,190),c=mac(x,g,{leg:1});cursor(x,c.key[1].x+8,c.key[1].y+8,TEAL,.6);
 const my=g.t+g.h*.5;ribbon(x,t,[g.l+g.w+16,my],[500,my]);ai(x,t,cam,{x:520,y:my+24,s:.3,face:-1,col:TEAL,id:'ai2'});
 skyTag(x,725,my+30);return H}
function shot17(t,cam){const x=layer('board',cam),T=SH(17);learnedBg(x,t,T,1);head(x,300,120);beforePanel(x,t,cam,470,1.1,true);comp([['board',0]])}
function shot18(t,cam){const x=layer('board',cam),T=SH(18);learnedBg(x,t,T,1);
 const H1=beforePanel(x,t,cam,280,.8,false),Y2=280+H1+30;nowPanel(x,t,cam,Y2);const Y3=Y2+462+30;
 rr(x,112,Y3,766,200,40,DARKP,AMB,7);
 imp(x,'SKYDIVE WATCHES LIVE,',489,Y3+62,Math.min(56,56*680/impW(x,'SKYDIVE WATCHES LIVE,',56)),CREAM);
 imp(x,'AS YOU STEER THE CHART',489,Y3+138,Math.min(56,56*680/impW(x,'AS YOU STEER THE CHART',56)),AMB);
 comp([['board',0]])}

// ---------- shots 19, 20: the ask ----------
function shotWave(t,cam,T,e0){const x=layer('board',cam);bgDusk(x,.35,489,760);
 const w=ease(seg(t,T+e0,T+e0+.55)),wv=Math.sin((t-T)*9);
 const p=mpose(t,{x:489,floor:1090,s:.9,look:.05,lookY:0,brow:.45,mouth:.95});
 p.hands={r:arm(p,'r',[489+190*.9+wv*12*w,1090-(STANDY+22)*.9-60+wv*30*w],w,'shotWave')};p.showH={r:w>.3?1:0};
 ground(x,1090);mdraw(x,p,cam);comp([['board',0]])}
function shot19(t,cam){shotWave(t,cam,SH(19),.1)}
function shot20(t,cam){shotWave(t,cam,SH(20),-1)}
/* Subscribe and COMMENT: the button grows from .85 on scale only, so its text is never under 44 px (COMMENT 56 x .85 x .97 = 46; Subscribe 84 x .85 x .97 = 69) */
const BTN0=.85;
function buttons(t,subAt,comAt){const x=ctx;x.setTransform(1,0,0,1,0,0);
 const c=fin(t,subAt,.55),pulse=1+.03*Math.sin((t-subAt)*7);
 if(t>=subAt){x.save();x.translate(489,1265);const sc=lerp(BTN0,1,c)*pulse;x.scale(sc,sc);x.fillStyle=INKC;x.beginPath();x.roundRect(-330,-90,660,180,90);x.fill();pill(x,0,0,640,160,RED);x.fillStyle=CREAM;x.beginPath();x.moveTo(-250,-40);x.lineTo(-250,40);x.lineTo(-186,0);x.closePath();x.fill();
  txt(x,'Subscribe',50,5,84,CREAM,'center','800');x.restore()}
 const cc=fin(t,comAt,.55),pu=1+.03*Math.sin((t-comAt)*7);
 if(t>=comAt){const S='COMMENT',fs=56,w2=tw(x,S,fs)+210,h=140;x.save();x.translate(489,1440);const k=lerp(BTN0,1,cc)*pu;x.scale(k,k);
  x.lineJoin='round';x.fillStyle=AMB;x.strokeStyle=INKC;x.lineWidth=8;x.beginPath();x.roundRect(-w2/2,-h/2,w2,h,h/2);x.fill();x.stroke();
  const ix=-w2/2+80;x.fillStyle=INKC;x.beginPath();x.roundRect(ix-38,-30,76,52,16);x.fill();x.beginPath();x.moveTo(ix-14,20);x.lineTo(ix-26,44);x.lineTo(ix+8,20);x.closePath();x.fill();x.fillStyle=AMB;for(const dx of [-18,0,18]){x.beginPath();x.arc(ix+dx,-4,5,0,7);x.fill()}
  txt(x,S,60,4,fs,INKC,'center');x.restore()}}

// ---------- overlays in screen space: the corner tag (every frame, inside the safe area) and the BEFORE/NOW tab ----------
function tag(){const x=ctx;x.setTransform(1,0,0,1,0,0);x.save();x.font='800 44px Arial';const S='Skydive',tw_=x.measureText(S).width,dw=x.measureText(' ·').width;const L0=60,w=26+tw_+dw+18+130+22,cy=134;
 if(L0+w>918)WARN.push('tag too wide '+(L0+w));
 pill(x,L0+w/2,cy,w,68,'rgba(18,12,34,.92)');txt(x,S,L0+26,cy+2,44,AMB,'left','800');txt(x,' ·',L0+26+tw_,cy+2,44,CREAM,'left','800');pill(x,L0+26+tw_+dw+18+65,cy,130,56,AMB);txt(x,'60s',L0+26+tw_+dw+18+65,cy+2,44,INKC,'center','800');x.restore()}
function tab(lines,col){const x=ctx;x.setTransform(1,0,0,1,0,0);lines=[].concat(lines);x.save();x.font='900 44px Arial';const w=Math.max(...lines.map(s=>x.measureText(s).width))+60;x.restore();const L0=60,top=209,h=lines.length==1?66:122;
 rr(x,L0,top,w,h,lines.length==1?33:34,col);lines.forEach((s,i)=>txt(x,s,L0+w/2,top+h/2-(lines.length-1)*27.5+i*55+2,44,INKC,'center','900'))}

// ---------- cameras: a linear push on the whole board ----------
const push=(a=1,b=1.1)=>u=>({x:540,y:960,z:lerp(a,b,u),b:[0,0,0]});
const CAM=[()=>({})].concat(Array.from({length:20},(_,i)=>push([10,16,17,18].includes(i+1)?1.03:1,1.1)));
const SHOTS=[null,shot1,shot2,shot3,shot4,shot5,shot6,shot7,shot8,shot9,shot10,shot11,shot12,shot13,shot14,shot15,shot16,shot17,shot18,shot19,shot20];
FILM={dur:DUR,cuts:CF,fadeIn:0,fadeOut:0,
 cam(s,u,t){return CAM[s](u,t)},
 draw(t,cam,s){const o=t+1e-6;BOXES.length=0;REACH.length=0;CUR=s+1;
  if(!s)drawTitle(o);else SHOTS[s](o,cam);
  if(s==20)buttons(o,SH(20)+.15,SH(20)+.95);
  tag();
  if(s==8||s==9)tab(['BEFORE: PAST','COMPUTER USE AGENTS'],AMB);if(s==11)tab('NOW: SKYDIVE',TEAL);
  const fo=seg(o,DUR-.45,DUR-.03);if(fo>0)fadeTo(ctx,fo)},
 plants(){return {}}};
// ---------- sound events (the mix is in audio_mix.py): a brush on every cut, pops on cards and labels ----------
for(let i=1;i<CF.length-1;i++)say(ST(i),LOUD.includes(i)?'cutL':'cut');
for(const t of [SH(1)+.3,SH(2)+.3,SH(3)+.25,SH(6)+.3,SH(7)+1.0,SH(8)+.3,SH(9)+.3,SH(9)+1.0,SH(9)+2.4,SH(11)+.3,SH(13)+.5,SH(14)+3.0,SH(15)+.4,SH(15)+1.9,SH(18)+.3,SH(20)+.15,SH(20)+.95])say(t,'tick');
for(const t of [SH(7)+2.0,SH(7)+2.3,SH(7)+2.6])say(t,'pen');
for(const t of [SH(7)+1.35,SH(7)+2.75,SH(9)+1.0])say(t,'slide');
