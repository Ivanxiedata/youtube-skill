// Episode: Gemini Team Minis, told with a new hire's badge. You = the mascot (coral hoodie, office lanyard with an amber ID badge); the AIs = figures with a screen for a head (amber = your Gemini agent, teal = the team mini).
// Vertical 1080x1920. 23 shots (beats.md rows 0-22). Voice laid in at VOICE_AT (audio_mix.py): film time = voice time + VOICE_AT.
// Every cut time below is a measured silence (or the onset after one) of vo.wav (voice time), never typed by hand (L16, L47, L53).
// Rules: no setLineDash; every stroke setting sits inside save/restore; no Math.random; text is 44 px or more and drawn at scale 1.0; no globalAlpha on figures, badges, doors or folders; hexes are palette values only.
const AMB='#FFC66E',TEAL='#2DB2AE',CREAM='#F8E9CC',INKC='#120A1C',RED='#E4493F',PANEL='#2A1C46',DUSK='#120C22';
const DARKP='rgba(18,12,34,.94)';
const WARN=[];window.WARN=WARN;const BOXES=[];window.BOXES=BOXES;const REACH=[];window.REACH=REACH;let CUR=0;
function reg(x,k,l,t,w,h,a=1){if(a<.05)return;const m=x.getTransform();BOXES.push({k,s:CUR,l:m.a*l+m.e,t:m.d*t+m.f,r:m.a*(l+w)+m.e,b:m.d*(t+h)+m.f})}
function txt(x,s,X,Y,size,col,al='left',wt='900'){if(!s)return;if(size<44)size=44;x.save();x.fillStyle=col;x.font=`${wt} ${size}px Arial`;x.textAlign=al;x.textBaseline='middle';x.fillText(s,X,Y);
 const w=x.measureText(s).width;reg(x,'T:'+s,al=='center'?X-w/2:al=='right'?X-w:X,Y-size*.4,w,size*.8,x.globalAlpha);x.restore()}
function pill(x,X,Y,w,h,fill){x.save();x.fillStyle=fill;x.beginPath();x.roundRect(X-w/2,Y-h/2,w,h,h/2);x.fill();reg(x,'P',X-w/2,Y-h/2,w,h,x.globalAlpha);x.restore()}
function rr(x,l,t,w,h,r,fill,stroke,lw=3){x.save();x.beginPath();x.roundRect(l,t,w,h,r);if(fill){x.fillStyle=fill;x.fill()}if(stroke){x.strokeStyle=stroke;x.lineWidth=lw;x.stroke()}if(w>=250&&h>=90)reg(x,'C',l,t,w,h,x.globalAlpha);x.restore()}
const fin=(t,a,d=.5)=>ease(seg(t,a,a+d));
function imp(x,s,X,Y,size,col,al='center'){x.save();x.font=`bold ${size}px Impact, "Arial Black", sans-serif`;x.textAlign=al;x.textBaseline='middle';x.lineJoin='round';x.lineWidth=size*.17;x.strokeStyle=INKC;x.strokeText(s,X,Y);x.fillStyle=col;x.fillText(s,X,Y);
 const w=x.measureText(s).width;reg(x,'T:'+s,al=='center'?X-w/2:al=='right'?X-w:X,Y-size*.4,w,size*.8,x.globalAlpha);x.restore()}
function tw(x,s,size,wt='900'){x.save();x.font=`${wt} ${size}px Arial`;const w=x.measureText(s).width;x.restore();return w}
function impW(x,s,size){x.save();x.font=`bold ${size}px Impact, "Arial Black", sans-serif`;const w=x.measureText(s).width;x.restore();return w}
let RQ=1;   // recall scale: inside a recall panel the scene is scaled by RQ and every text metric is divided by it, so text stays 44 px or more on screen (L38, L48)
const XL=()=>495-383/RQ,XR=()=>495+383/RQ;
/* a card with TEXT (L44, L48): the box SHAPE enters on scale only, from the frame a>0; the text is drawn at scale 1.0 and alpha 1 from that same frame; no alpha anywhere */
function boxIn(x,cx,cy,a,s0,drawBox,drawText){if(a<=0)return;const k=s0+(1-s0)*a;x.save();x.translate(cx,cy);x.scale(k,k);x.translate(-cx,-cy);drawBox();x.restore();drawText()}
/* a label: dark pill with 1-3 lines at 44 px or more, kept inside x 112-878 */
function lab(x,lines,cx,cy,size,col,o={}){if(typeof lines=='string')lines=[lines];const z=Math.max(44,size||44)/RQ;
 const w=Math.max(...lines.map(s=>tw(x,s,z)))+52/RQ,lh=z*1.25,h=lh*lines.length+22/RQ;let X=cx;if(!o.free){X=clamp(cx,XL()+w/2,XR()-w/2)}
 if(w>XR()-XL())WARN.push('lab too wide '+Math.round(w)+' '+lines.join('|'));
 const a=o.a===undefined?1:o.a;
 boxIn(x,X,cy,a,o.s0===undefined?.9:o.s0,()=>rr(x,X-w/2,cy-h/2,w,h,22,o.bg||DARKP,o.line||null,o.lw||4),
  ()=>lines.forEach((s,i)=>txt(x,s,X,cy-(lines.length-1)*lh/2+i*lh+2/RQ,z,Array.isArray(col)?col[i]:col,'center')));return {w,h,X,z}}
function tagPill(x,s,cx,cy,col,tc=INKC){const z=44/RQ,w=tw(x,s,z)+56/RQ,X=clamp(cx,XL()+w/2,XR()-w/2);pill(x,X,cy,w,68/RQ,col);txt(x,s,X,cy+2/RQ,z,tc,'center');return {w,X}}
function stem(x,x0,y0,x1,y1,col=CREAM,lw=5){x.save();x.strokeStyle=col;x.lineWidth=lw;x.lineCap='round';x.beginPath();x.moveTo(x0,y0);x.lineTo(x1,y1);x.stroke();x.restore()}

/* THE CLOCK: cut times of the 23 shots. CUTV = voice time of each cut (measured silences of vo.wav, bitrates of pauses.json / vo_lines.json); film time = voice time + VOICE_AT */
const VOICE_AT=.3;
const CUTV=[null,1.93,3.81,5.405,7.169,10.054,12.58,13.997,17.4,20.98,23.558,26.217,27.96,29.15,30.4,32.228,35.5,39.07,41.0,45.65,49.489,51.148,51.55];
const TS=CUTV.map(v=>v===null?0:Math.round((v+VOICE_AT)*1000)/1000);
const LOUD=[4,5,7,8,10,11,15,17,19,20,21];   // cuts in a pause between lines: the full brush
const DUR=Math.round(55.8*30)/30;
const CF=TS.map(t=>Math.round(t*30)).concat([Math.round(DUR*30)]);
const ST=i=>CF[i]/30,SH=n=>CF[n]/30;

// ---------- the cast ----------
const BL=[2.4,4.9,7.3,9.9,12.2,15.6,17.9,21.3,24.7,27.9,31.2,34.6,38.1,41.5,45.2,49.4,52.6,55.1];
function bodyT(x,p){x.translate(p.x,p.y);x.scale(p.s,p.s)}
const NEWHIRE={skin:CREAM,cloth:PANEL,hood:CREAM,hand:CREAM,face:INKC,leg:PANEL,shoe:CREAM,finger:INKC,hair:INKC};
const DESKP={skin:CREAM,cloth:DUSK,hood:CREAM,hand:CREAM,face:INKC,leg:PANEL,shoe:CREAM,finger:INKC};
const MATE={skin:CREAM,cloth:PANEL,hood:AMB,hand:CREAM,face:INKC,leg:PANEL,shoe:CREAM,finger:INKC};
const AIC=c=>({skin:c,cloth:PANEL,hood:c,hand:CREAM,face:INKC,leg:PANEL,shoe:CREAM,finger:INKC});
const AI_T=AIC(TEAL),AI_A=AIC(AMB);
const MASC=Object.assign({},HERO,{leg:PANEL,shoe:CREAM});
function pr(t,o){const s=o.s||.55,ph=o.ph||0;return {x:o.x,y:o.y!==undefined?o.y:standY(o.floor||1290,s),s,face:o.face||1,breath:t*2+ph,blink:blinkAt(t,BL.map(b=>b+ph)),hands:o.hands||{},showH:o.showH||{},look:o.look===undefined?.4:o.look,lookY:o.lookY===undefined?.1:o.lookY,brow:o.brow===undefined?.2:o.brow,mouth:o.mouth===undefined?.5:o.mouth,mouthW:28,tilt:o.tilt||0,noLegs:!!o.noLegs,open:o.open||0,glasses:!!o.glasses}}
/* an ID badge (the costume's prop): col amber (yours) or teal (their own) */
function badgeCard(x,cx,cy,k,col){x.save();x.translate(cx,cy);x.scale(k,k);x.lineJoin='round';x.fillStyle=col;x.strokeStyle=INKC;x.lineWidth=7;x.beginPath();x.roundRect(-46,-58,92,116,14);x.fill();x.stroke();
 x.fillStyle=INKC;x.beginPath();x.roundRect(-14,-52,28,8,4);x.fill();x.beginPath();x.roundRect(-22,-36,44,44,10);x.fill();x.fillRect(-30,20,60,8);x.fillRect(-30,36,38,8);x.restore()}
/* the lanyard in body units (after the person is drawn): two straps from the neck to the badge; ox moves it sideways, k grows it about the badge */
function lanyard(x,p,col=AMB,ox=0,k=1,card=true){x.save();bodyT(x,p);const by=172,br=Math.sin(p.breath||0)*3;x.lineCap='round';
 for(const [c,w] of [[INKC,17],[CREAM,8]]){x.strokeStyle=c;x.lineWidth=w*k;x.beginPath();x.moveTo(ox-54,-6+br);x.lineTo(ox+lerp(-54,-12,k),lerp(-6+br,by-58,k));x.moveTo(ox+54,-6+br);x.lineTo(ox+lerp(54,12,k),lerp(-6+br,by-58,k));x.stroke()}
 if(card)badgeCard(x,ox,by,k,col);x.restore();return [p.x+ox*p.s,p.y+by*p.s]}
/* lent: his badge is in someone else's hand, so the lanyard hangs empty (S3) */
function mascot(x,p,cam,id='hero',lent=false){actor(x,id,MASC,p,cam);return lanyard(x,p,AMB,0,1,!lent)}
/* a hand's world position from the arm() result (local rig units): a held prop is drawn here every frame (L52) */
const hw=(p,h)=>[p.x+h[0]*p.s,p.y+h[1]*p.s];
function person(x,id,ch,p,cam){actor(x,id,ch,p,cam);return p}
function aiHead(x,cx,cy,k,col,t=0,ph=0){x.save();x.translate(cx,cy);x.scale(k,k);
 x.fillStyle=col;x.beginPath();x.roundRect(-114,-22,26,52,9);x.roundRect(88,-22,26,52,9);x.fill();
 rr(x,-98,-84,196,180,24,PANEL,col,9);
 x.fillStyle=INKC;x.beginPath();x.roundRect(-82,-68,164,148,14);x.fill();
 const bl=blinkAt(t+ph,BL);x.fillStyle=col;for(const sx of [-1,1]){x.beginPath();x.roundRect(sx*38-12,-26+(bl>.5?17:0),24,bl>.5?6:40,10);x.fill()}
 x.strokeStyle=col;x.lineWidth=9;x.lineCap='round';x.beginPath();x.moveTo(-34,36);x.quadraticCurveTo(0,58,34,36);x.stroke();x.restore()}
function aiF(x,t,cam,o){const s=o.s||.55,col=o.col||TEAL,p=pr(t,{x:o.x,y:o.y,floor:o.floor||1290,s,face:o.face||-1,ph:o.ph||0,hands:o.hands,showH:o.showH,noLegs:o.noLegs});p.noFace=true;
 actor(x,o.id||'ai',col==TEAL?AI_T:AI_A,p,cam);aiHead(x,p.x+(p.headX||0)*p.s,p.y+(-HR-20+Math.sin(p.breath||0)*3-4)*p.s,p.s*1.05,col,t,o.ph||0);return p}
/* an arm from its rest pose to a world target; records the reach (rig units from the shoulder; limit about 199) */
function arm(p,side,world,e,name){const rest=side=='r'?[97.5,220]:[-97.5,220],sh=side=='r'?[73.5,34]:[-73.5,34],tg=w2l(p,world);
 REACH.push({s:CUR,name,side,d:Math.round(Math.hypot(tg[0]-sh[0],tg[1]-sh[1]))});return [lerp(rest[0],tg[0],e),lerp(rest[1],tg[1],e)]}
const headTop=p=>p.y-212*p.s;

// ---------- the world ----------
function bgDusk(x,warm=.3,cx=489,cy=700){let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,DUSK);g.addColorStop(1,PANEL);x.fillStyle=g;x.fillRect(-900,-600,W+1800,H+1200);
 g=x.createRadialGradient(cx,cy,60,cx,cy,1100);g.addColorStop(0,`rgba(255,198,110,${warm})`);g.addColorStop(1,'rgba(255,198,110,0)');x.fillStyle=g;x.fillRect(-900,-600,W+1800,H+1200);
 x.fillStyle='rgba(248,233,204,.05)';for(let i=0;i<7;i++)x.fillRect(-900,330+i*88,W+1800,4)}
function ground(x,y,col=DUSK){x.fillStyle=col;x.fillRect(-900,y,W+1800,900);x.fillStyle='rgba(248,233,204,.35)';x.fillRect(-900,y,W+1800,5)}
function dim(x,a=.78){x.save();x.fillStyle=`rgba(18,12,34,${a})`;x.fillRect(-900,-600,W+1800,H+1200);x.restore()}
function windowPane(x,l,t,w,h){x.save();x.fillStyle='rgba(248,233,204,.07)';x.strokeStyle='rgba(248,233,204,.3)';x.lineWidth=5;x.beginPath();x.roundRect(l,t,w,h,12);x.fill();x.stroke();x.beginPath();x.moveTo(l+w/2,t);x.lineTo(l+w/2,t+h);x.moveTo(l,t+h/2);x.lineTo(l+w,t+h/2);x.stroke();x.restore()}
function officeBg(x,warm=.3){bgDusk(x,warm,489,760);windowPane(x,150,420,230,260);windowPane(x,600,420,230,260);ground(x,1180)}
/* a folder icon: PANEL body with a cream stroke at .6; turning amber/teal = the palette colour drawn at alpha u over it (one path, filled once), its outline darkening the same way (L88: no computed colours) */
function folder(x,cx,cy,w,h,c,u,lw=3){x.save();x.lineJoin='round';
 const path=()=>{x.beginPath();x.roundRect(cx-w/2,cy-h/2+h*.16,w,h*.84,h*.12);x.roundRect(cx-w/2,cy-h/2,w*.42,h*.3,h*.1)};
 const edge=col=>{x.strokeStyle=col;x.lineWidth=lw;x.beginPath();x.roundRect(cx-w/2,cy-h/2+h*.16,w,h*.84,h*.12);x.stroke();x.beginPath();x.roundRect(cx-w/2,cy-h/2,w*.42,h*.3,h*.1);x.stroke()};
 path();x.fillStyle=PANEL;x.fill();edge('rgba(248,233,204,.6)');
 if(u>0){path();x.fillStyle=c==TEAL?`rgba(45,178,174,${u})`:`rgba(255,198,110,${u})`;x.fill();edge(`rgba(18,10,28,${u})`)}x.restore()}
// ---------- the shelf: 20 folder icons (4 rows x 5), with its header; st(i) gives {c, u} (colour, how far it has turned) ----------
const SHELF_HDR=['FOLDERS IT OPENS','· OUR EXAMPLE'];
function shelfGeo(k){const iw=112*k,ih=84*k,gx=22*k,gy=26*k;return {iw,ih,gx,gy,w:5*iw+4*gx,h:4*ih+3*gy}}
function shelfIcons(x,cx,top,k,st){const g=shelfGeo(k),l=cx-g.w/2,pts=[];x.save();for(let r=0;r<4;r++)for(let c=0;c<5;c++){const i=r*5+c,s=st(i)||{c:AMB,u:0},px=l+c*(g.iw+g.gx)+g.iw/2,py=top+r*(g.ih+g.gy)+g.ih/2;
  folder(x,px,py,g.iw,g.ih,s.c,s.u,Math.max(2,3*k));pts.push([px,py])}x.restore();return pts}
function shelfPanel(x,cx,top,k,st,hdr){const g=shelfGeo(k),z=44/RQ,hw_=hdr?Math.max(...SHELF_HDR.map(s=>tw(x,s,z)))+56/RQ:0,hh=hdr?118/RQ:0,w=Math.max(g.w+56,hw_),h=hh+g.h+44;rr(x,cx-w/2,top,w,h,28,DARKP,CREAM,5);
 if(hdr)SHELF_HDR.forEach((s,i)=>txt(x,s,cx,top+40/RQ+i*55/RQ,z,CREAM,'center'));
 const pts=shelfIcons(x,cx,top+hh+22,k,st);return {l:cx-w/2,t:top,w,h,pts,g}}
const litAll=(t,T0,c=AMB)=>i=>({c,u:fin(t,T0+i*.06,.6)});
const litOne=(t,T0,n,c=TEAL)=>i=>({c,u:i==n?fin(t,T0,.6):0});
// ---------- the corridor: 5 doors, each with a reader and a light ----------
const DX=i=>489+(i-2)*140,DTOP=440,DW=104,DH=330;
function door(x,i,open,lt,lc){const cx=DX(i),l=cx-DW/2;x.save();x.fillStyle=INKC;x.fillRect(l-8,DTOP-8,DW+16,DH+8);x.fillStyle=DUSK;x.fillRect(l,DTOP,DW,DH);
 if(open>0){x.fillStyle=`rgba(${lc==TEAL?'45,178,174':'255,198,110'},${.3*open})`;x.fillRect(l,DTOP,DW,DH)}
 const lw=DW*(1-.84*ease(open));x.fillStyle=PANEL;x.strokeStyle=CREAM;x.lineWidth=5;x.beginPath();x.roundRect(l,DTOP,lw,DH,6);x.fill();x.stroke();
 if(lw>DW*.4){x.fillStyle=CREAM;x.beginPath();x.arc(l+lw-18,DTOP+DH*.55,7,0,7);x.fill()}
 const rx=cx+DW/2+30,ry=DTOP+DH*.42;rr(x,rx-16,ry-32,32,64,9,PANEL,CREAM,4);x.fillStyle='rgba(248,233,204,.3)';x.beginPath();x.arc(rx,ry,10,0,7);x.fill();if(lt>0){x.fillStyle=lc==TEAL?`rgba(45,178,174,${lt})`:`rgba(255,198,110,${lt})`;x.beginPath();x.arc(rx,ry,10,0,7);x.fill()}x.restore()}
function tapRing(x,i,u,col){if(u<=0||u>=1)return;const rx=DX(i)+DW/2+30,ry=DTOP+DH*.42;x.save();x.strokeStyle=col;x.lineWidth=7;x.globalAlpha*=Math.sin(u*Math.PI);x.beginPath();x.arc(rx,ry,lerp(14,52,u),0,7);x.stroke();x.restore()}
function corridor(x,states){bgDusk(x,.3,489,760);rr(x,-900,380,W+1800,450,0,'rgba(248,233,204,.06)');ground(x,830);for(let i=0;i<5;i++){const s=states(i);door(x,i,s.open||0,s.lt||0,s.lc||AMB)}}
function deskFront(x,l,w){rr(x,l,1110,w,40,10,PANEL,CREAM,5);x.save();x.fillStyle=PANEL;x.fillRect(l+14,1150,w-28,140);x.strokeStyle='rgba(248,233,204,.35)';x.lineWidth=4;x.strokeRect(l+14,1150,w-28,140);x.restore()}
function tableTop(x,l,w,y){rr(x,l,y,w,40,10,PANEL,CREAM,5);x.save();x.fillStyle=PANEL;x.fillRect(l+30,y+40,w-60,1290-y-40);x.restore()}
function chip(x,cx,cy,s,lit){const z=44/RQ,w=tw(x,s,z)+56/RQ,h=72/RQ;x.save();x.beginPath();x.roundRect(cx-w/2,cy-h/2,w,h,h/2);x.fillStyle=PANEL;x.fill();x.fillStyle=`rgba(255,198,110,${.1+.32*lit})`;x.fill();x.strokeStyle=AMB;x.lineWidth=4+5*lit;x.stroke();reg(x,'P',cx-w/2,cy-h/2,w,h);x.restore();txt(x,s,cx,cy+2/RQ,z,CREAM,'center');return w}

// ---------- the title card (until the measured pause inside line 1, after "Gemini team minis,") ----------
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
 x.font=font(100);const s1=100*740/x.measureText('TEAM MINIS').width,s0=100*600/x.measureText("LEARN GOOGLE'S").width;
 const y0=620,q1=Math.min(s1,300);put("LEARN GOOGLE'S",489,y0,Math.min(110,s0),CREAM);put('GEMINI',489,y0+q1*.9,q1,AMB);put('TEAM MINIS',489,y0+q1*1.8,q1,AMB);
 x.save();x.translate(489,1400);x.rotate(-.035);sticker(x,96);x.restore();
 x.restore();
 g=x.createRadialGradient(W/2,H/2,H*.5,W/2,H/2,H*1.1);g.addColorStop(0,'rgba(18,12,34,0)');g.addColorStop(1,'rgba(18,12,34,.4)');x.fillStyle=g;x.fillRect(0,0,W,H)}

// ---------- shots 1-3: the hook (beats.md rows 1-3) ----------
const LY=1410;
function shot1(t,cam){const x=layer('board',cam);officeBg(x);
 const pm=pr(t,{x:330,s:.7,face:1,look:.5}),pt=pr(t,{x:650,s:.7,face:-1,look:-.5,ph:1});
 mascot(x,pm,cam);aiF(x,t,cam,{x:650,s:.7,col:TEAL,ph:1,id:'mini'});
 const hy=headTop(pt)-60;stem(x,650,hy+34,650,headTop(pt)+8,TEAL);tagPill(x,'TEAM MINI',650,hy,TEAL);
 lab(x,['IN PREVIEW:','COWORKER AGENTS'],489,LY,44,AMB,{});comp([['board',0]])}
function shot2(t,cam){const x=layer('board',cam);officeBg(x);
 shelfPanel(x,640,560,.62,()=>null,false);
 aiF(x,t,cam,{x:290,s:.7,col:TEAL,ph:1,id:'mini'});
 lab(x,['START WITH','ZERO ACCESS'],489,LY,44,AMB,{});comp([['board',0]])}
function shot3(t,cam){const x=layer('board',cam);officeBg(x);
 const sp=shelfPanel(x,395,540,.8,()=>null,false);tagPill(x,'YOUR PRIVATE DATA',395,460,AMB);
 mascot(x,pr(t,{x:250,s:.6,face:1,look:.5}),cam);aiF(x,t,cam,{x:770,s:.6,col:TEAL,ph:1,id:'mini'});
 lab(x,['TO YOUR','PRIVATE DATA'],489,LY,44,AMB,{});comp([['board',0]])}

// ---------- shot 4: the turn card ----------
function bigBadge(x,cx,cy,k,col){x.save();x.lineCap='round';for(const [c,w] of [[INKC,22],[CREAM,10]]){x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(cx-170,cy-420);x.lineTo(cx-18,cy-90*k);x.moveTo(cx+170,cy-420);x.lineTo(cx+18,cy-90*k);x.stroke()}x.restore();badgeCard(x,cx,cy,k,col)}
function shot4(t,cam){const x=layer('board',cam);bgDusk(x,.28,489,760);
 rr(x,112,330,766,330,40,DARKP,AMB,7);
 imp(x,"A NEW HIRE'S",489,440,Math.min(104,104*680/impW(x,"A NEW HIRE'S",104)),CREAM);imp(x,'BADGE SHOWS HOW',489,560,Math.min(104,104*680/impW(x,'BADGE SHOWS HOW',104)),AMB);
 bigBadge(x,489,1130,1.7,CREAM);comp([['board',0]])}

// ---------- shots 5, 6, 7: the story (the new hire's badge) ----------
const NHX=620,MX=380,BY=1290;
const MH=[500,1070],NH=[516,1070];   // the two hands meet here; the badge is drawn at the hand that holds it, every frame (L52)
/* the badge: in the giver's hand once the giver's arm is up, in the receiver's hand once that hand has arrived; never anywhere else */
function heldBadge(x,giver,hg,eg,recv,hr,er,col){const up=eg>=.995,got=er>=.995;if(!up)return null;const h=got?hw(recv,hr):hw(giver,hg);badgeCard(x,h[0],h[1]+45,.6,col);return [h[0],h[1]+45]}
function shot5(t,cam){const T=SH(5),x=layer('board',cam);corridor(x,()=>({}));
 const e1=fin(t,T+.1,.4),e2=fin(t,T+.5,.5);
 const pm=pr(t,{x:MX,s:.5,face:1,look:.5}),pn=pr(t,{x:NHX,s:.5,face:-1,look:-.5,ph:1});
 const hm=arm(pm,'r',MH,e1,'s5 mascot'),hn=arm(pn,'l',NH,e2,'s5 hire');
 pm.hands={r:hm};pm.showH={r:e1>.25?1:0};pn.hands={l:hn};pn.showH={l:e2>.25?1:0};
 mascot(x,pm,cam,'hero',true);person(x,'hire',NEWHIRE,pn,cam);
 const b=heldBadge(x,pm,hm,e1,pn,hn,e2,AMB);
 if(b){stem(x,489,884,b[0],b[1]-42,AMB);tagPill(x,'YOUR BADGE',489,850,AMB)}
 lab(x,['A NEW HIRE,','LENT YOUR BADGE'],489,LY,44,AMB,{});comp([['board',0]])}
function shot6(t,cam){const T=SH(6),x=layer('board',cam);
 const st=i=>{const a=.05+i*.14;return {open:fin(t,T+a,.6),lt:fin(t,T+a,.6),lc:AMB}};corridor(x,st);
 for(let i=0;i<5;i++){const t0=T+.05+i*.14;if(t>=t0)tapRing(x,i,((t-t0)%.7)/.7,AMB)}   // each reader keeps pulsing while the badge is held up
 const pm=pr(t,{x:MX,s:.5,face:1,look:.5}),pn=pr(t,{x:NHX,s:.5,face:-1,look:-.5,ph:1});
 const hn=arm(pn,'l',NH,1,'s6 hire');pn.hands={l:hn};pn.showH={l:1};
 mascot(x,pm,cam,'hero',true);person(x,'hire',NEWHIRE,pn,cam);const h=hw(pn,hn);badgeCard(x,h[0],h[1]+45,.6,AMB);
 lab(x,'OPENS YOUR DOORS',489,LY,44,AMB,{});comp([['board',0]])}
function shot7(t,cam){const T=SH(7),x=layer('board',cam);
 const tap=T+1.6,o=fin(t,tap,.6);corridor(x,i=>i==1?{open:o,lt:o,lc:TEAL}:{});tapRing(x,1,seg(t,tap,tap+.45),TEAL);
 const e1=fin(t,T+.1,.4),e2=fin(t,T+.5,.5);
 const pd=pr(t,{x:MX,s:.5,face:1,look:.5,noLegs:true,mouth:.6}),pn=pr(t,{x:NHX,s:.5,face:-1,look:-.5,ph:1});
 const hd=arm(pd,'r',MH,e1,'s7 desk'),hn=arm(pn,'l',NH,e2,'s7 hire');
 pd.hands={r:hd};pd.showH={r:e1>.25?1:0};pn.hands={l:hn};pn.showH={l:e2>.25?1:0};
 person(x,'desk',DESKP,pd,cam);deskFront(x,150,300);person(x,'hire',NEWHIRE,pn,cam);
 const b=heldBadge(x,pd,hd,e1,pn,hn,e2,TEAL);
 if(b){stem(x,489,884,b[0],b[1]-42,TEAL);tagPill(x,'THEIR OWN BADGE',489,850,TEAL)}
 lab(x,'ONLY THEIR DOORS',489,LY,44,AMB,{});comp([['board',0]])}

// ---------- shots 8, 9: BEFORE (your Gemini agent works as you) ----------
function shot8(t,cam){const x=layer('board',cam);officeBg(x);
 const pm=pr(t,{x:330,s:.7,face:1,look:.5}),pa=pr(t,{x:650,s:.7,face:-1,ph:1});
 mascot(x,pm,cam);aiF(x,t,cam,{x:650,s:.7,col:AMB,ph:1,id:'agent'});
 const hy=headTop(pa)-60;tagPill(x,'YOUR GEMINI AGENT',489,hy,AMB);stem(x,650,hy+34,650,headTop(pa)+8,AMB);
 lab(x,["GOOGLE'S","PERSONAL AGENT"],489,LY,44,AMB,{});comp([['board',0]])}
const AGX=580,AGM=410;
/* the layout of a scene that is also recalled at a scale (RQ): the header grows with the text, the rest follows it; at RQ 1 it is the shot's own layout */
function geo9(){const k=.7,g=shelfGeo(k),SB=295+118/RQ+g.h+44,FL=RQ==1?1290:SB+34/RQ+396,LT=FL+54,lh=44/RQ*1.25,LH=lh*2+22/RQ;return {SB,FL,LT,LH,y0:295,y1:LT+LH}}
/* shot 9 as a scene (called by the shot and by shot 18's recall): the mascot clips his badge onto the Gemini agent, the shelf lights all 20 */
function scene9(x,t,cam,T,sfx=''){const G=geo9(),FL=G.FL;officeBg(x,.3);
 const e=fin(t,T+.05,.35),clip=fin(t,T+.4,.3),rel=fin(t,T+.9,.4);
 shelfPanel(x,489,295,.7,litAll(t,T+.7),true);
 const pm=pr(t,{x:AGM,s:.55,face:1,look:.5,floor:FL}),pa=pr(t,{x:AGX,s:.55,face:-1,ph:1,floor:FL});
 const bpos=[AGX-60*.55,pa.y+172*.55],hh=e*(1-rel);
 pm.hands={r:arm(pm,'r',[bpos[0]-6,bpos[1]-40],hh,'s9 clip')};pm.showH={r:hh>.25?1:0};
 mascot(x,pm,cam,'hero'+sfx,true);aiF(x,t,cam,{x:AGX,s:.55,floor:FL,col:AMB,ph:1,id:'agent'+sfx,hands:{},showH:{}});
 if(clip>0)lanyard(x,pa,AMB,-60,.35+.65*clip);
 lab(x,['WORKS AS YOU,','LIKE A LENT BADGE'],489,G.LT+G.LH/2,44,AMB,{})}
function shot9(t,cam){const x=layer('board',cam);scene9(x,t,cam,SH(9));comp([['board',0]])}

// ---------- shots 10-14: NOW (the team mini) ----------
function shot10(t,cam){const T=SH(10),x=layer('board',cam);officeBg(x);
 shelfPanel(x,489,295,.9,()=>({c:AMB,u:1}),true);dim(x,.78);
 rr(x,112,620,766,330,40,DARKP,AMB,7);
 imp(x,'A TEAM MINI',489,730,Math.min(110,110*680/impW(x,'A TEAM MINI',110)),CREAM);imp(x,'MUST TOO?',489,860,Math.min(110,110*680/impW(x,'MUST TOO?',110)),AMB);comp([['board',0]])}
function miniBig(x,t,cam,badge){const p=aiF(x,t,cam,{x:489,s:.8,col:TEAL,ph:1,id:'mini'});if(badge>0)lanyard(x,p,TEAL,0,.2+.8*badge);return p}
function shot11(t,cam){const x=layer('board',cam);officeBg(x);const p=miniBig(x,t,cam,0);const hy=headTop(p)-70;stem(x,489,hy+34,489,headTop(p)+8,TEAL);tagPill(x,'TEAM MINI',489,hy,TEAL);
 lab(x,'GOOGLE SAYS',489,LY,44,AMB,{});comp([['board',0]])}
/* the hand-over drawing of shot 7 at a scale, whole: the desk person gives the new hire the teal badge. Shapes are scaled; the tag is drawn at 44 px (L48) */
function handover(x,t,cam,ox,oy,k){x.save();x.translate(ox,oy);x.scale(k,k);x.translate(-489,-1130);
 const pd=pr(t,{x:MX,s:.5,face:1,look:.5,noLegs:true,mouth:.6}),pn=pr(t,{x:NHX,s:.5,face:-1,look:-.5,ph:1});
 const hd=arm(pd,'r',MH,1,'s12 desk'),hn=arm(pn,'l',NH,1,'s12 hire');pd.hands={r:hd};pd.showH={r:1};pn.hands={l:hn};pn.showH={l:1};
 person(x,'desk',DESKP,pd,cam);deskFront(x,150,300);person(x,'hire',NEWHIRE,pn,cam);const h=hw(pn,hn);badgeCard(x,h[0],h[1]+45,.6,TEAL);x.restore()}
function shot12(t,cam){const x=layer('board',cam);officeBg(x);
 rr(x,112,300,766,470,28,DARKP,TEAL,6);rr(x,112,800,766,540,28,DARKP,TEAL,6);
 x.save();x.beginPath();x.roundRect(115,303,760,464,26);x.clip();handover(x,t,cam,489,640,.62);x.restore();
 tagPill(x,'THEIR OWN BADGE',489,350,TEAL);
 x.save();x.beginPath();x.roundRect(115,803,760,534,26);x.clip();const p=aiF(x,t,cam,{x:489,s:.5,floor:1290,col:TEAL,ph:1,id:'mini'});x.restore();
 tagPill(x,'TEAM MINI',489,860,TEAL);
 lab(x,'LIKE THE NEW HIRE',489,LY,44,AMB,{});comp([['board',0]])}
function shot13(t,cam){const T=SH(13),x=layer('board',cam);officeBg(x);const g=fin(t,T+.1,.6);const p=miniBig(x,t,cam,g);const hy=headTop(p)-70;
 tagPill(x,'ITS OWN ACCOUNT',489,hy,TEAL);stem(x,489,hy+34,489,headTop(p)+8,TEAL);comp([['board',0]])}
function shot14(t,cam){const x=layer('board',cam);officeBg(x);
 const pa=pr(t,{x:230,s:.55,face:1,noLegs:true,ph:2,look:.5}),pb=pr(t,{x:750,s:.55,face:-1,noLegs:true,ph:3,look:-.5});
 person(x,'mate1',MATE,pa,cam);person(x,'mate2',MATE,pb,cam);
 const p=aiF(x,t,cam,{x:489,s:.62,col:TEAL,ph:1,id:'mini',noLegs:true});lanyard(x,p,TEAL,0,1);
 tableTop(x,130,720,1100);
 lab(x,'FOR ITS JOB',489,LY,44,AMB,{});comp([['board',0]])}

// ---------- shots 15, 16: the one shared folder ----------
/* the layout of shot 15 as a scene that is also recalled at a scale (RQ); at RQ 1 it is the shot's own layout */
function geo15(){const g=shelfGeo(.7),SB=295+118/RQ+g.h+44,ch=72/RQ,cc=SB+14/RQ+ch/2,FL=RQ==1?1290:cc+ch/2+30/RQ+396,LT=FL+54,LH=(44/RQ*1.25)*2+22/RQ;return {SB,cc,ch,FL,LT,LH,y0:295,y1:LT+LH}}
/* shot 15 as a scene: the mascot's hand passes one folder to the team mini under the chip "YOU SHARE"; its icon turns teal as the folder arrives */
function scene15(x,t,cam,T,sfx=''){const G=geo15(),FL=G.FL,HY=FL-210;officeBg(x,.3);
 const e1=fin(t,T+.05,.4),e2=fin(t,T+.5,.4),SW=T+.9,arr=T+.95,tl=fin(t,arr,.6);
 const Mh=[500,HY],Nh=[516,HY];
 shelfPanel(x,489,295,.7,litOne(t,arr,7),true);
 const pm=pr(t,{x:380,s:.55,face:1,look:.5,floor:FL}),pa=pr(t,{x:620,s:.55,face:-1,ph:1,floor:FL});
 const hm=arm(pm,'r',Mh,e1,'s15 mascot'),hn=arm(pa,'l',Nh,e2,'s15 mini');
 pm.hands={r:hm};pm.showH={r:e1>.25?1:0};pa.hands={l:hn};pa.showH={l:e2>.25?1:0};
 mascot(x,pm,cam,'hero'+sfx,true);aiF(x,t,cam,{x:620,s:.55,floor:FL,col:TEAL,ph:1,id:'mini'+sfx,hands:pa.hands,showH:pa.showH});
 lanyard(x,pa,TEAL,0,1);
 chip(x,489,G.cc,'YOU SHARE',tl);
 if(e1>=.995){const h=t>=SW?hw(pa,hn):hw(pm,hm);stem(x,489,G.cc+G.ch/2,h[0],h[1]-30,AMB,5);folder(x,h[0],h[1]+15,58,44,TEAL,tl,3)}
 lab(x,['GOOGLE SAYS: OPENS','ONLY WHAT YOU SHARE'],489,G.LT+G.LH/2,44,AMB,{})}
function shot15(t,cam){const x=layer('board',cam);scene15(x,t,cam,SH(15));comp([['board',0]])}
function shot16(t,cam){const T=SH(16),x=layer('board',cam);officeBg(x,.3);
 const sp=shelfPanel(x,489,390,.9,litOne(t,-9,7,TEAL),true);
 const a=fin(t,T+.3,.5),cy=sp.t+sp.h+170;
 boxIn(x,489,cy,a,.9,()=>rr(x,112,cy-130,766,260,36,DARKP,TEAL,7),()=>{txt(x,'OUR EXAMPLE:',489,cy-72,56,AMB,'center');imp(x,'1 FOLDER OF 20',489,cy+30,Math.min(112,112*680/impW(x,'1 FOLDER OF 20',112)),CREAM)});
 comp([['board',0]])}

// ---------- shots 17, 18, 19: WHAT WE LEARNED (the recalls call shot 9's and shot 15's own scene functions at a scale, whole) ----------
function learnedBg(x,n){corridor(x,()=>({}));if(n>0)dim(x,.55)}
function shot17(t,cam){const T=SH(17),x=layer('board',cam);learnedBg(x,0);dim(x,.5);
 const a=fin(t,T+.2,.5);boxIn(x,489,690,a,.9,()=>rr(x,112,540,766,300,40,DARKP,AMB,7),()=>{const f=Math.min(110,110*680/impW(x,'WHAT WE LEARNED',110));imp(x,'WHAT WE',489,640,f,AMB);imp(x,'LEARNED',489,760,f,AMB)});comp([['board',0]])}
/* a recall panel: the source shot's own scene function (fn, at its final state) under translate+scale q inside a clipped panel; every text inside is divided by q (RQ) so it is 44 px or more on screen; the counter rows are drawn after, unscaled */
function recallH(geo,q,cnt){RQ=q;const G=geo();RQ=1;return 12+(G.y1-G.y0)*q+12+cnt.length*54+14}
function recall(x,t,cam,fn,geo,Tsrc,Tcur,top,q,col,cnt,id){RQ=q;const G=geo();RQ=1;const H=recallH(geo,q,cnt),sh=(G.y1-G.y0)*q;
 x.save();x.beginPath();x.roundRect(106,top,766,H,28);x.clip();x.translate(489,top+12);x.scale(q,q);x.translate(-489,-G.y0);RQ=q;fn(x,Tsrc+3.5+(t-Tcur),cam,Tsrc,id);RQ=1;x.restore();
 x.save();x.fillStyle=DARKP;x.fillRect(106,top+12+sh+4,766,H-(12+sh+4));x.restore();
 cnt.forEach((z,i)=>txt(x,z,489,top+12+sh+12+27+i*54,44,i?CREAM:AMB,'center'));
 rr(x,106,top,766,H,28,null,col,6);return H}
const Q18=.92,Q19=.5;
function shot18(t,cam){const x=layer('board',cam);learnedBg(x,1);
 recall(x,t,cam,scene9,geo9,SH(9),SH(18),208,Q18,AMB,['OUR EXAMPLE:','20 OF 20 FOLDERS'],'r9');comp([['board',0]])}
function wrap(x,s,size,wmax){const out=[];let cur='';for(const w of s.split(' ')){const c=cur?cur+' '+w:w;if(impW(x,c,size)>wmax&&cur){out.push(cur);cur=w}else cur=c}out.push(cur);return out}
function shot19(t,cam){const x=layer('board',cam);learnedBg(x,1);
 const H=recall(x,t,cam,scene15,geo15,SH(15),SH(19),208,Q19,TEAL,['OUR EXAMPLE:','1 OF 20 FOLDERS'],'r15');
 const f=44,lh=52,L1=wrap(x,'LIKE A LENT BADGE, YOUR GEMINI AGENT CAN OPEN ALL 20 FOLDERS;',f,700),L2=wrap(x,'A TEAM MINI, ONLY THE ONE FOLDER YOU SHARE.',f,700);
 const Y=208+H+20,cardH=18+64+(L1.length+L2.length)*lh+18;rr(x,106,Y,766,cardH,36,DARKP,AMB,7);
 const tg=tw(x,'OUR EXAMPLE',44)+44;pill(x,489,Y+18+32,tg,56,AMB);txt(x,'OUR EXAMPLE',489,Y+18+32+2,44,INKC,'center');
 L1.forEach((s,i)=>imp(x,s,489,Y+18+64+lh/2+i*lh,f,CREAM));L2.forEach((s,i)=>imp(x,s,489,Y+18+64+lh/2+(L1.length+i)*lh,f,AMB));
 window.CARDEND=Y+cardH;comp([['board',0]])}

// ---------- shots 20, 21, 22: the ask ----------
function shotWave(t,cam,T,e0){const x=layer('board',cam);bgDusk(x,.35,489,760);
 const w=ease(seg(t,T+e0,T+e0+.55)),wv=Math.sin((t-T)*9);
 const p=pr(t,{x:489,floor:1090,s:.9,look:.05,lookY:0,brow:.45,mouth:.95,tilt:.08*Math.sin((t-T)*3.5)});
 p.hands={r:arm(p,'r',[489+190*.9+wv*18*w,1090-(STANDY+22)*.9-60+wv*45*w],w,'shotWave')};p.showH={r:w>.3?1:0};
 ground(x,1090);mascot(x,p,cam);comp([['board',0]])}
function shot20(t,cam){shotWave(t,cam,SH(20),.1)}
function shot21(t,cam){shotWave(t,cam,SH(21),-1)}
function shot22(t,cam){shotWave(t,cam,SH(22),-1)}
/* the buttons (L48): only the button SHAPES scale (from .94, over .25 s, no pulse); the words are drawn after at scale 1.0, 44 px or more, from the first frame */
const BTN0=.94;
function buttons(t,subAt,comAt){const x=ctx;x.setTransform(1,0,0,1,0,0);
 const c=ease(seg(t,subAt,subAt+.25));
 x.save();x.translate(489,1265);const sc=lerp(BTN0,1,c);x.scale(sc,sc);x.fillStyle=INKC;x.beginPath();x.roundRect(-330,-90,660,180,90);x.fill();pill(x,0,0,640,160,RED);x.fillStyle=CREAM;x.beginPath();x.moveTo(-270,-40);x.lineTo(-270,40);x.lineTo(-206,0);x.closePath();x.fill();x.restore();
 txt(x,'Subscribe',489+50,1270,84,CREAM,'center','800');
 if(comAt!==null&&t>=comAt){const S='COMMENT',fs=56,w2=tw(x,S,fs)+210,h=140,k=lerp(BTN0,1,ease(seg(t,comAt,comAt+.25)));x.save();x.translate(489,1440);x.scale(k,k);
  x.lineJoin='round';x.fillStyle=AMB;x.strokeStyle=INKC;x.lineWidth=8;x.beginPath();x.roundRect(-w2/2,-h/2,w2,h,h/2);x.fill();x.stroke();
  const ix=-w2/2+80;x.fillStyle=INKC;x.beginPath();x.roundRect(ix-38,-30,76,52,16);x.fill();x.beginPath();x.moveTo(ix-14,20);x.lineTo(ix-26,44);x.lineTo(ix+8,20);x.closePath();x.fill();x.fillStyle=AMB;for(const dx of [-18,0,18]){x.beginPath();x.arc(ix+dx,-4,5,0,7);x.fill()}
  x.restore();txt(x,S,489+60,1444,fs,INKC,'center')}}

// ---------- overlays in screen space: the corner tag (every frame, inside the safe area) ----------
function tag(){const x=ctx;x.setTransform(1,0,0,1,0,0);x.save();x.font='800 44px Arial';const S='Gemini Team Minis',tw_=x.measureText(S).width,dw=x.measureText(' ·').width;const L0=60,w=26+tw_+dw+18+130+22,cy=134;
 if(L0+w>918)WARN.push('tag too wide '+(L0+w));
 pill(x,L0+w/2,cy,w,68,'rgba(18,12,34,.92)');txt(x,S,L0+26,cy+2,44,AMB,'left','800');txt(x,' ·',L0+26+tw_,cy+2,44,CREAM,'left','800');pill(x,L0+26+tw_+dw+18+65,cy,130,56,AMB);txt(x,'60s',L0+26+tw_+dw+18+65,cy+2,44,INKC,'center','800');x.restore()}

// ---------- cameras: a linear push on the whole board ----------
const push=(a=1,b=1.1)=>u=>({x:540,y:960,z:lerp(a,b,u),b:[0,0,0]});
const CARD=[4,10,17];
const CAM=[()=>({})].concat(Array.from({length:22},(_,i)=>i+1==18||i+1==19?push(1,1.03):push(CARD.includes(i+1)?1.03:1,1.1)));
const SHOTS=[null,shot1,shot2,shot3,shot4,shot5,shot6,shot7,shot8,shot9,shot10,shot11,shot12,shot13,shot14,shot15,shot16,shot17,shot18,shot19,shot20,shot21,shot22];
FILM={dur:DUR,cuts:CF,fadeIn:0,fadeOut:0,
 cam(s,u,t){return CAM[s](u,t)},
 draw(t,cam,s,u){const o=t+1e-6;BOXES.length=0;REACH.length=0;CUR=s+1;
  if(!s)drawTitle(o);else SHOTS[s](o,cam);
  if(s==21)buttons(o,SH(21)+.05,null);else if(s==22)buttons(o,SH(21)+.05,SH(22)+.05);
  tag();
  const fo=seg(o,DUR-.45,DUR-.03);if(fo>0)fadeTo(ctx,fo)},
 plants(){return {}}};
// ---------- sound events (the mix is in audio_mix.py): a brush on every cut, pops on cards and labels ----------
for(let i=1;i<CF.length-1;i++)say(ST(i),LOUD.includes(i)?'cutL':'cut');
for(const t of [SH(5)+.1,SH(6)+.05,SH(7)+1.6,SH(9)+.4,SH(13)+.1,SH(15)+.95,SH(16)+.3,SH(17)+.2,SH(21)+.05,SH(22)+.05])say(t,'tick');
