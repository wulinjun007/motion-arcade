const spriteFiles={teal:'person-teal-3d.png',coral:'person-coral-3d.png',tealUp:'person-teal-up-3d.png',coralUp:'person-coral-up-3d.png',knee:'person-teal-knee-3d.png',boat:'boat.png',shoe:'shoe.png',pot:'pot.png'},sprite={};
function getSprite(key){if(!sprite[key]){const im=new Image();im.src=new URL('./assets/mature/'+spriteFiles[key],import.meta.url).href;sprite[key]=im}return sprite[key]}
// Original local vector artwork. All game outcomes come from the application state;
// animation is presentation only and never changes a score or timer.
export function paintScene(c,w,h,game,s,t){
 c.clearRect(0,0,w,h);c.lineCap='round';c.lineJoin='round';
 const C={ink:'#253e46',navy:'#243e50',cream:'#fff8e4',gold:'#ffcf69',coral:'#f08071',blue:'#7bbdd2',green:'#75ba86',muted:'#a1b8b1'};
 const index=a=>a==='left'?0:a==='right'?2:1, playable=s.state==='playing'||s.state==='paused';
 const age=performance.now()-(s.feedback?.at??-Infinity), event=!!s.feedback?.target&&age>=0&&age<1300;
 const e=s.motionOn?Math.min(1,Math.max(0,age/650)):1;
 function fill(col){c.fillStyle=col} function path(points,col){fill(col);c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()}
 function box(x,y,a,b,col,r=8){fill(col);c.beginPath();c.roundRect(x,y,Math.max(0,a),Math.max(0,b),r);c.fill()}
 function line(x,y,X,Y,col=C.cream,width=3,dash=[]){c.strokeStyle=col;c.lineWidth=width;c.setLineDash(dash);c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();c.setLineDash([])}
 function circle(x,y,r,col){fill(col);c.beginPath();c.arc(x,y,Math.max(0,r),0,Math.PI*2);c.fill()}
 function ellipse(x,y,rx,ry,col){fill(col);c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill()}
 function ring(x,y,r,col,width=3){c.strokeStyle=col;c.lineWidth=width;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.stroke()}
 function label(txt,x,y,size=14,col=C.ink){c.font=`700 ${size}px system-ui,sans-serif`;c.textAlign='center';c.textBaseline='middle';if(col===C.cream){c.strokeStyle='#253e46';c.lineWidth=3;c.strokeText(txt,x,y)}fill(col);c.fillText(txt,x,y)}
 function star(x,y,r,col){fill(col);c.beginPath();for(let i=0;i<10;i++){let a=-Math.PI/2+i*Math.PI/5,d=i%2?r*.43:r;c.lineTo(x+Math.cos(a)*d,y+Math.sin(a)*d)}c.closePath();c.fill()}
 function sparkle(x,y,r,col=C.cream){line(x-r,y,x+r,y,col,2);line(x,y-r,x,y+r,col,2)}
 function bubble(x,y,r,col='#fff9e5cc'){circle(x,y,r,col);circle(x-r*.25,y-r*.25,r*.25,'#fff9')}
 function avatar(x,y,scale,shirt,turn=false, placement={}){
  const coral=shirt===C.coral, side=coral?'left':'right';
  const acting=event&&s.feedback.ok&&((game==='duet'&&s.feedback.target===side)||(game==='pass'&&(s.feedback.passSender==='left'?'right':'left')===side));
  const send=game==='pass'&&s.phase==='catch'&&s.passSender===side&&s.passElapsed<300;
  let key=(game==='run'&&s.lane==='up'&&playable)?'knee':(acting||send)?(coral?'coralUp':'tealUp'):(coral?'coral':'teal');
  if(game==='run')getSprite('knee');else if(game==='duet'||game==='pass')getSprite(coral?'coralUp':'tealUp');let im=getSprite(key);if(!im?.complete||!im.naturalWidth)im=getSprite(coral?'coral':'teal');
  const height=placement.height??Math.min(h*(game==='run'?.48:.64),190)*scale,bottom=placement.bottom??y+34*scale;
  ellipse(x,bottom-3,26*scale,7*scale,'#0b1a2780');
  if(im?.complete&&im.naturalWidth){let width=height*im.naturalWidth/im.naturalHeight;c.drawImage(im,x-width/2,bottom-height,width,height)}
  else{box(x-27*scale,bottom-height,54*scale,height,'#345360',20);label('角色加载中',x,bottom-height*.5,10,C.cream)}
 }

 function shoe(x,y,size,col,flip=false){
  let im=getSprite('shoe');ellipse(x,y+23,25*size,7*size,'#182f3e55');c.save();c.translate(x,y);if(flip)c.scale(-1,1);c.globalAlpha=col===C.gold?1:.7;
  if(im.complete&&im.naturalWidth)c.drawImage(im,-32*size,-48*size,64*size,96*size);
  else box(-17*size,-27*size,34*size,54*size,col,12);c.restore();
 }

 function outcome(x,y,ok,text){c.font='700 13px system-ui,sans-serif';let width=Math.max(100,Math.min(w*.85,c.measureText(text).width+24));box(x-width/2,y-15,width,30,ok?'#e1f3dfff':'#ffe1d8ff',15);label(text,x,y,13,ok?'#275d48':'#9c403b')}
 function gradient(top,bottom){let g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,top);g.addColorStop(1,bottom);fill(g);c.fillRect(0,0,w,h)}
 if(game==='run'){
  // Artwork's vanishing point is at 50% x, 24% y. The CSS cover position
  // keeps it there for both mobile and desktop; translucent lines preserve it.
  for(let i=0;i<4;i++)line(w*.5,h*.24,w*(i/3),h,'#e9f5d9a0',2);
  for(let j=0;j<4;j++){let k=(j/4+(playable?s.roundProgress:0)/4)%1,y=h*(.24+k*k*.76);line(w*(.5-.5*k),y,w*(.5+.5*k),y,'#d3e7ce55',2)}
  let lane=index(s.lane), px=w*(.17+lane*.33);if(s.lane!=='neutral')ellipse(px,h*.85,w*.12,12,'#d5f9bd99');
  let p=playable?s.roundProgress:0,depth=.16+.84*p,x=w*(.5+(index(s.target)-1)*.33*depth),y=h*(.29+p*.30),gw=11+p*31,gh=23+p*48;
  box(x-gw-5,y-5,10,gh+10,'#b4754f',5);box(x+gw-5,y-5,10,gh+10,'#b4754f',5);box(x-gw-8,y-10,gw*2+16,14,C.gold,7);box(x-gw-2,y-8,gw*2+4,4,'#fff1bb',2);
  label(s.state==='ended'?(s.score>=8?'跑完全程':'本局结束'):playable?(s.target==='up'?'↑ 抬膝':s.target==='left'?'← 侧移':'侧移 →'):'练习后显示目标',x,Math.max(15,y-23),13,C.cream);
  avatar(px,h*.77,.9,s.lane==='up'?'#e68974':'#e7a470',s.lane==='up'&&playable);if(event){let fx=w*(.17+index(s.feedback.target)*.33);star(fx,h*.57,17,s.feedback.ok?C.gold:C.coral);outcome(fx,h*.49,s.feedback.ok,s.feedback.ok?'通过':'未通过')}
 }
 if(game==='steps'){
  // Original garden artwork remains behind the play objects.
  box(w*.05,h*.10,w*.9,h*.8,'#122a3b99',20);for(let i=0;i<8;i++){let x=w*(.17+i*.094);line(x,h*.18,x,h*.27,'#f9dfa066',2);circle(x,h*.19,5,i<s.score?C.gold:'#cad9d180')}
  for(let i=0;i<2;i++){let x=w*(i?.72:.28),on=i===(s.target==='left'?0:1),delta=s.beatDelta||0;ellipse(x,h*.65,52,19,on?'#ffe6a4a0':'#86a8b26b');shoe(x,h*.51,.92,on?C.gold:'#b1c8ce',!!i);label(i?'右脚':'左脚',x,h*.84,15,C.cream);
   if(on&&playable){let r=27+Math.min(1,Math.abs(delta)/1000)*24;ring(x,h*.51,r,delta>=-500&&delta<=500?C.gold:'#f9f2deaa',4);label(delta< -500?'准备':delta<=500?'亮拍':'过晚',x,h*.32,14,C.cream)}}
  if(event){let side=s.feedback.ok?s.feedback.target:(s.feedback.choice||s.feedback.target),x=side==='left'?w*.28:w*.72;star(x,h*.27,17,s.feedback.ok?C.gold:C.coral);label(s.feedback.text,x,h*.13,12,C.cream)}
  if(s.state==='ended'){box(w*.26,h*.39,w*.48,h*.19,'#253e46ed',14);label(s.score>=8?'八拍完成':'本局结束',w*.5,h*.49,17,C.cream)}
 }
 if(game==='stars'){
  box(w*.02,h*.05,w*.96,h*.88,'#14233c55',18);for(let i=0;i<24;i++)circle((i*79+18)%w,(i*43+15)%(h*.8),i%5===0?2:1,'#e3e9e9aa');
  let pts=Array.from({length:8},(_,i)=>[w*(.12+i*.105),h*(.69+.10*Math.sin(i*1.15))]);pts.forEach(([x,y],i)=>{if(i>0&&i<s.score)line(...pts[i-1],x,y,'#e2e8cd',2);star(x,y,i<s.score?7:4,i<s.score?C.gold:'#b8c7ca88')});
  for(let i=0;i<3;i++){let x=w*(.2+i*.3),on=playable&&i===index(s.target);circle(x,h*.36,on?31:23,on?'#ffe8a64a':'#91a8ba3c');if(on)ring(x,h*.36,29,C.gold,3);star(x,h*.36,on?17:11,on?C.gold:'#c5d7dc');label(['左','中','右'][i],x,h*.53,14,C.cream);if(on)label('当前目标',x,h*.18,12,C.cream)}
  if(s.state==='ended')label(s.score>=8?'星图已完成':'星图暂存',w*.5,h*.91,15,C.cream);
 }
 if(game==='seed'){
  box(w*.02,h*.08,w*.96,h*.84,'#273e2e50',18);let pot=getSprite('pot');if(pot.complete&&pot.naturalWidth)c.drawImage(pot,w*.29,h*.68,w*.42,h*.26);else box(w*.34,h*.72,w*.32,h*.19,'#ad6b4f',8);label('目标花盆',w*.5,h*.85,13,C.cream);
  let x=w*.5+(s.seedX||0)*w*.16, landing=w*.5+((s.seedX||0)+(s.wind||0)*(s.windStrength||0))*w*.16;line(x,h*.29,landing,h*.70,C.cream,3,[6,6]);circle(landing,h*.70,8,C.coral);ring(landing,h*.70,13,C.cream,2);
  let sy=h*.29,sx=x;if(event){let hit=w*.5+((s.feedback.seedX||0)+(s.feedback.wind||0)*(s.feedback.windStrength||0))*w*.16,start=w*.5+(s.feedback.seedX||0)*w*.16;sx=start+(hit-start)*e;sy=h*(.29+.4*e);if(e>=1){star(hit,h*.66,15,s.feedback.ok?C.gold:C.coral);outcome(hit,h*.56,s.feedback.ok,s.feedback.ok?'种下':'偏离')}}
  ellipse(sx,sy,11,15,C.gold);line(sx,sy-12,sx+8,sy-19,'#83ca88',3);ellipse(sx+10,sy-20,7,4,'#83ca88');label('种子',x,h*.20,13,C.cream);label(`风 ${s.wind<0?'←':'→'} ${s.windStrength||0}`,w*.14,h*.16,13,C.cream);label('预计落点',Math.max(45,Math.min(w-45,landing)),h*.62,12,C.cream);box(w*.09,h*.93,w*.82,6,'#fff8');box(w*.09,h*.93,w*.82*Math.max(0,s.seedStable||0),6,C.green);
  for(let i=0;i<s.score;i++){let sx=w*(.37+i*.05);line(sx,h*.73,sx,h*.63,C.green,3);ellipse(sx-5,h*.63,6,3,C.green);ellipse(sx+5,h*.62,6,3,'#b4df9e')}
 }
 if(game==='duet'||game==='pass'){
  box(w*.04,h*.10,w*.42,h*.80,'#57344680',20);box(w*.54,h*.10,w*.42,h*.80,'#24475880',20);let current=game==='duet'?s.target:s.passSender;
  const ground=h*.84,personHeight=Math.min(h*.65,240);if(playable)ellipse(w*(current==='left'?.23:.77),ground-1,40,8,'#ffdf8299');avatar(w*.23,0,1,C.coral,current==='left',{height:personHeight,bottom:ground});avatar(w*.77,0,1,C.blue,current==='right',{height:personHeight,bottom:ground});label('左侧玩家',w*.23,h*.94,13,C.cream);label('右侧玩家',w*.77,h*.94,13,C.cream);
  if(game==='duet'){
    line(w*.19,h*.16,w*.81,h*.16,C.cream,3);for(let i=0;i<8;i++)circle(w*(.20+i*.085),h*.16,6,i<s.score?C.gold:'#fff9e799');label('共同乐句',w*.5,h*.07,12,C.cream);
    // Keep v12's actual beat phase and window; visuals never drive scoring.
    if(s.duetPhase!=='stopped'){
      const delta=s.duetBeatDelta,half=s.duetWindow||250,interval=s.duetInterval||1200;
      const progress=Math.max(0,Math.min(1,1+delta/interval));
      const title=s.duetPhase==='judged'?'已判定':delta< -half?'准备':delta<=half?'拍点':'已过拍';
      box(w*.5-48,h*.26,96,24,'#173148dc',12);label((s.target==='left'?'左':'右')+'侧 · '+title,w*.5,h*.26+12,12,C.cream);
      box(w*.5-36,h*.38,72,5,'#fff6d777',3);box(w*.5-36,h*.38,s.motionOn?72*progress:(s.duetPhase==='window'?72:0),5,s.duetPhase==='window'?C.gold:C.cream,3);
    }
    if(event){let x=s.feedback.target==='left'?w*.23:w*.77;star(x+(s.feedback.target==='left'?37:-37),h*.31,12,s.feedback.ok?C.gold:C.coral);outcome(w*.5,h*.48,s.feedback.ok,s.feedback.text)}
  }
  else {let handInset=Math.min(w*.08,58),from=s.passSender==='left'?w*.23+handInset:w*.77-handInset,to=w-from,catching=s.phase==='catch',arrived=catching&&s.passElapsed>=300,p=catching?(s.motionOn?Math.max(0,Math.min(1,s.passElapsed/300)):(arrived?1:0)):0;line(from,h*.30,to,h*.30,C.cream,3,[6,7]);if(arrived){ring(to,h*.30,22,C.gold,4);box(to-28,h*.34,56,22,'#f6eab5',11);label('可接',to,h*.375,12,C.ink)}bubble(from+(to-from)*p,h*.30,13,C.gold);label(s.state==='ended'?(s.score>=8?'接力完成':'本局结束'):catching?(arrived?'可接球':'等待球飞出'):'等待发送',w*.5,h*.13,13,C.cream);if(event){let x=s.feedback.passSender==='left'?w*.77:w*.23;star(x,h*.36,16,s.feedback.ok?C.gold:C.coral)}}
 }
 if(game==='sort'){
  box(w*.03,h*.08,w*.94,h*.83,'#f5ead266',18);box(w*.06,h*.75,w*.88,9,'#6a857888',5);let cols=[C.coral,C.gold,C.blue];for(let i=0;i<3;i++){let x=w*(.17+i*.33);ellipse(x,h*.77,39,7,'#3f564955');path([[x-34,h*.55],[x+34,h*.55],[x+26,h*.76],[x-26,h*.76]],cols[i]);path([[x+19,h*.55],[x+34,h*.55],[x+26,h*.76],[x+14,h*.76]],'#263e442f');box(x-38,h*.53,76,10,'#f4edd6',5);line(x-28,h*.60,x+28,h*.60,'#fff8d644',2);label(['左','中','右'][i]+' 篮',x,h*.67,13,C.ink);for(let j=0;j<Math.floor((s.score+2-i)/3);j++)circle(x-15+j*13,h*.60,5,'#fff9e3')}
  let x=w*.5,y=h*.27;if(event){let dest=w*(.17+index(s.feedback.choice||s.feedback.target)*.33);x=w*.5+(dest-w*.5)*e;y=h*(.27+.30*e)}box(x-18,y-18,36,36,cols[index(event?s.feedback.target:s.target)],9);box(x-10,y-10,20,5,'#fff9e6aa',2);label('订单物件',w*.5,h*.15,13,C.ink);if(event&&e>=1)outcome(x,h*.47,s.feedback.ok,s.feedback.ok?'入篮':'选错')
 }
 if(game==='reef'){
  box(w*.02,h*.08,w*.96,h*.83,'#1d48502b',18);for(let j=0;j<4;j++)line(w*.05,h*(.30+j*.16),w*.95,h*(.30+j*.16),'#ecf6d65c',2);for(let i=0;i<3;i++){let x=w*(.17+i*.33);line(x,h*.14,x,h*.91,'#fff9df99',2,[5,8]);if(playable&&i!==index(s.target))path([[x-22,h*.48],[x-7,h*.35],[x+6,h*.42],[x+20,h*.48]],'#436d6c');else if(playable){circle(x,h*.35,7,C.gold);label('安全',x,h*.27,13,C.cream)}}if(!playable)label('练习后显示航道目标',w*.5,h*.18,13,C.cream);
  let x=w*(.17+index(s.lane)*.33),y=h*.72;ellipse(x,y+18,45,7,'#163d4b55');let boat=getSprite('boat');if(boat.complete&&boat.naturalWidth)c.drawImage(boat,x-47,y-55,94,76);else path([[x-34,y],[x+34,y],[x+20,y+17],[x-20,y+17]],'#f7f0d9');if(event)outcome(x,h*.52,s.feedback.ok,s.feedback.ok?'穿过':'碰撞');
 }
 if(game==='eyes'){
  box(w*.02,h*.06,w*.96,h*.86,'#17314355',18);for(let i=0;i<2;i++){let x=w*(i?.75:.25),sel=s.lane===(i?'right':'left');box(x-43,h*.22,86,h*.52,'#d8ecde45',40);ring(x,h*.45,38,sel?C.gold:'#c9e2e2aa',sel?5:2);star(x,h*.45,14,sel?C.gold:'#d9eced');label(i?'右侧光门':'左侧光门',x,h*.73,13,C.cream);if(sel)label('预览',x,h*.19,13,C.cream)}label('选择方向后确认',w*.5,h*.88,13,C.cream);if(event)outcome(s.feedback.lane==='left'?w*.25:w*.75,h*.60,s.feedback.ok,s.feedback.ok?'已确认':'选错')
 }
 if(game==='remote'){
  box(w*.02,h*.06,w*.96,h*.86,'#1e2d4370',18);const ground=h*.91,personHeight=Math.min(h*.78,280);avatar(w*.14,0,1,C.coral,false,{height:personHeight,bottom:ground});avatar(w*.86,0,1,C.blue,false,{height:personHeight,bottom:ground});label('发起方',w*.14,h*.97,12,C.cream);label('加入方',w*.86,h*.97,12,C.cream);box(w*.23,h*.35,w*.54,h*.32,'#ffffff77',15);for(let i=0;i<8;i++){let x=w*(.27+i*.06);box(x,h*.45,w*.05,h*.12,i<s.score?C.gold:'#6e8c9877',4)}label('共同拼图',w*.5,h*.27,14,C.cream);label(`${s.score} / 8`,w*.5,h*.69,14,C.cream)
 }
}
