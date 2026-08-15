// v34_patch.js — 한국사 영웅전 v34.0 Enhancement Patch
(function(){
'use strict';

var css=document.createElement('style');
css.textContent=[
'.v34-panel{display:none;position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(10,6,8,.97);z-index:150;overflow-y:auto;padding:16px}',
'.v34-panel.on{display:block}',
'.v34-panel h2{color:#c4956a;text-align:center;margin-bottom:8px;font-size:18px;letter-spacing:2px}',
'.v34-sub{text-align:center;font-size:11px;color:#8a7a6a;margin-bottom:12px}',
'.v34-close{display:block;margin:16px auto 0;padding:10px 32px;border:1px solid #5a3a1a;border-radius:6px;font-family:inherit;font-size:13px;font-weight:700;color:#e8dcc8;background:#6B1A0A;cursor:pointer}',
'.v34-close:hover{background:#8B2A1A}',
'.v34-toast{position:fixed;top:60px;left:50%;transform:translateX(-50%);padding:8px 20px;border-radius:20px;font-size:11px;font-weight:700;z-index:999;pointer-events:none;animation:v34fade 2s ease forwards}',
'@keyframes v34fade{0%{opacity:0;transform:translate(-50%,-10px)}10%{opacity:1;transform:translate(-50%,0)}80%{opacity:1}100%{opacity:0;transform:translate(-50%,-10px)}}',

'.pottery-wrap{max-width:620px;margin:0 auto;text-align:center}',
'.pottery-wrap canvas{border:2px solid #5a3a2a;border-radius:10px;background:#0c0806;display:block;margin:0 auto 12px}',
'.pottery-tabs{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:8px 0}',
'.pottery-btn{padding:5px 12px;border:1px solid #5a3a2a;border-radius:6px;background:#100c08;color:#cc8855;font-size:10px;cursor:pointer;font-family:inherit;transition:all .2s}',
'.pottery-btn:hover{border-color:#cc8855}',
'.pottery-btn.active{border-color:#FFD700;color:#FFD700}',

'.espion-wrap{max-width:640px;margin:0 auto;text-align:center}',
'.espion-wrap canvas{border:2px solid #2a1a3a;border-radius:10px;background:#08040c;display:block;margin:0 auto 12px}',

'.trap-wrap{max-width:620px;margin:0 auto;text-align:center}',
'.trap-wrap canvas{border:2px solid #3a2a1a;border-radius:10px;background:#0a0804;display:block;margin:0 auto 12px}',
'.trap-tabs{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:8px 0}',
'.trap-btn{padding:5px 12px;border:1px solid #3a2a1a;border-radius:6px;background:#0e0a06;color:#bb7744;font-size:10px;cursor:pointer;font-family:inherit;transition:all .2s}',
'.trap-btn:hover{border-color:#bb7744}',
'.trap-btn.active{border-color:#FFD700;color:#FFD700}',

'.marriage-wrap{max-width:640px;margin:0 auto;text-align:center}',
'.marriage-wrap canvas{border:2px solid #4a2a3a;border-radius:10px;background:#0c060a;display:block;margin:0 auto 12px}',

'.hunt-wrap{max-width:620px;margin:0 auto;text-align:center}',
'.hunt-wrap canvas{border:2px solid #2a3a1a;border-radius:10px;background:#060a04;display:block;margin:0 auto 12px}',
'.hunt-tabs{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:8px 0}',
'.hunt-btn{padding:5px 12px;border:1px solid #2a3a1a;border-radius:6px;background:#0a0e06;color:#77aa44;font-size:10px;cursor:pointer;font-family:inherit;transition:all .2s}',
'.hunt-btn:hover{border-color:#77aa44}',
'.hunt-btn.active{border-color:#FFD700;color:#FFD700}',

'.legit-wrap{max-width:620px;margin:0 auto;text-align:center}',
'.legit-wrap canvas{border:2px solid #3a3a1a;border-radius:10px;background:#0a0a04;display:block;margin:0 auto 12px}',

'.herb-wrap{max-width:620px;margin:0 auto;text-align:center}',
'.herb-wrap canvas{border:2px solid #1a3a2a;border-radius:10px;background:#040a06;display:block;margin:0 auto 12px}',
'.herb-tabs{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:8px 0}',
'.herb-btn{padding:5px 12px;border:1px solid #1a3a2a;border-radius:6px;background:#080e0a;color:#44aa77;font-size:10px;cursor:pointer;font-family:inherit;transition:all .2s}',
'.herb-btn:hover{border-color:#44aa77}',
'.herb-btn.active{border-color:#FFD700;color:#FFD700}',

'.techdash-wrap{max-width:620px;margin:0 auto;text-align:center}',
'.techdash-wrap canvas{border:2px solid #2a2a4a;border-radius:10px;background:#06060e;display:block;margin:0 auto 12px}',
'.techdash-info{font-size:11px;color:#7777cc;margin:8px 0;min-height:32px}'
].join('\n');
document.head.appendChild(css);

// --- AudioContext SFX ---
var actx=null;
function getACtx(){if(!actx)try{actx=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}return actx}
function sfx(freq,dur,type,vol){
  var c=getACtx();if(!c)return;
  var o=c.createOscillator(),g=c.createGain();
  o.type=type||'sine';o.frequency.value=freq;g.gain.value=vol||.12;
  o.connect(g);g.connect(c.destination);
  o.start();g.gain.exponentialRampToValueAtTime(.001,c.currentTime+dur);
  o.stop(c.currentTime+dur);
}
function sfxNav34(){sfx(600,.15,'triangle',.1);sfx(900,.1,'sine',.06)}
function sfxClick34(){sfx(740,.1,'square',.08)}
function sfxClose34(){sfx(400,.2,'triangle',.08)}
function sfxQuiz34(){sfx(960,.15,'sine',.1);sfx(1200,.12,'triangle',.06)}
function sfxQuizWrong34(){sfx(280,.25,'sawtooth',.08)}
function sfxComplete34(){sfx(740,.12,'sine',.1);sfx(960,.12,'triangle',.08);sfx(1200,.15,'sine',.06)}
function sfxPottery(){sfx(500,.18,'sine',.1);sfx(700,.12,'triangle',.06)}
function sfxEspion(){sfx(340,.15,'sawtooth',.07);sfx(560,.1,'square',.05)}
function sfxTrap(){sfx(260,.2,'sawtooth',.09);sfx(440,.12,'triangle',.06)}
function sfxMarriage(){sfx(680,.2,'sine',.12);sfx(880,.15,'triangle',.06)}
function sfxHunt(){sfx(380,.15,'triangle',.1);sfx(620,.1,'sine',.06)}
function sfxLegit(){sfx(520,.15,'sine',.1);sfx(760,.12,'triangle',.06)}
function sfxHerb(){sfx(460,.18,'sine',.1);sfx(680,.12,'triangle',.06)}
function sfxTechDash(){sfx(560,.15,'triangle',.1);sfx(840,.12,'sine',.06)}

function toast34(msg,color){
  var t=document.createElement('div');t.className='v34-toast';
  t.style.cssText='background:'+color+';color:#fff';t.textContent=msg;
  document.body.appendChild(t);
  setTimeout(function(){if(t.parentNode)t.parentNode.removeChild(t)},2200);
}

// ===== 1. 고대 도자기 제작 도감 Canvas 620x400 =====
function drawPotteryCanvas(cv,idx){
  var ctx=cv.getContext('2d'),W=cv.width,H=cv.height;
  ctx.clearRect(0,0,W,H);
  var items=[
    {name:'빗살무늬토기',axes:[40,30,35,95,60,25],desc:'신석기시대 대표 토기. 빗살 문양으로 장식'},
    {name:'민무늬토기',axes:[50,25,45,80,50,35],desc:'청동기시대 실용 토기. 무문양의 단순한 형태'},
    {name:'붉은간토기',axes:[55,60,50,70,65,45],desc:'적색 안료를 발라 광택을 낸 제례용 토기'},
    {name:'검은간토기',axes:[60,70,55,65,70,55],desc:'환원 소성으로 검은 광택. 고급 제기'},
    {name:'회색토기',axes:[65,45,70,55,55,60],desc:'높은 온도에서 구운 단단한 회색 경질토기'},
    {name:'경질토기',axes:[80,50,80,40,60,75],desc:'1000도 이상 고온 소성. 내구성 최고'},
    {name:'도질토기(초기도자)',axes:[75,80,75,50,80,70],desc:'유약을 입힌 초기 도자기 기술'},
    {name:'녹유도자',axes:[70,90,65,45,85,80],desc:'녹색 유약을 입힌 삼국시대 도자기'},
    {name:'청동기 거푸집',axes:[85,40,90,60,75,85],desc:'청동 무기와 도구를 주조하는 거푸집 기술'},
    {name:'옹관(독무덤)',axes:[90,55,60,75,70,65],desc:'대형 항아리를 관으로 사용한 매장 문화'}
  ];
  var labels=['강도','예술성','내열성','희소성','교역가치','기술수준'];
  var t=items[idx]||items[0];
  ctx.fillStyle='#cc8855';ctx.font='bold 16px sans-serif';ctx.textAlign='center';
  ctx.fillText(t.name,W/2,28);
  ctx.fillStyle='#8a7a6a';ctx.font='11px sans-serif';
  ctx.fillText(t.desc,W/2,48);
  var cx=W/2,cy=200,R=120,n=labels.length;
  for(var ring=1;ring<=4;ring++){
    ctx.beginPath();
    for(var i=0;i<=n;i++){
      var a=-Math.PI/2+2*Math.PI/n*(i%n);
      var r=R*ring/4;
      if(i===0)ctx.moveTo(cx+r*Math.cos(a),cy+r*Math.sin(a));
      else ctx.lineTo(cx+r*Math.cos(a),cy+r*Math.sin(a));
    }
    ctx.strokeStyle='rgba(204,136,85,'+(ring===4?.3:.12)+')';ctx.stroke();
  }
  for(var i=0;i<n;i++){
    var a=-Math.PI/2+2*Math.PI/n*i;
    ctx.beginPath();ctx.moveTo(cx,cy);
    ctx.lineTo(cx+R*Math.cos(a),cy+R*Math.sin(a));
    ctx.strokeStyle='rgba(204,136,85,.15)';ctx.stroke();
    var lx=cx+(R+18)*Math.cos(a),ly=cy+(R+18)*Math.sin(a);
    ctx.fillStyle='#8a7a6a';ctx.font='10px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(labels[i],lx,ly);
  }
  ctx.beginPath();
  for(var i=0;i<=n;i++){
    var a=-Math.PI/2+2*Math.PI/n*(i%n);
    var v=t.axes[i%n]/100;
    var px=cx+R*v*Math.cos(a),py=cy+R*v*Math.sin(a);
    if(i===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);
  }
  ctx.fillStyle='rgba(204,136,85,.25)';ctx.fill();
  ctx.strokeStyle='#cc8855';ctx.lineWidth=2;ctx.stroke();
  for(var i=0;i<n;i++){
    var a=-Math.PI/2+2*Math.PI/n*i;
    var v=t.axes[i]/100;
    ctx.beginPath();ctx.arc(cx+R*v*Math.cos(a),cy+R*v*Math.sin(a),3,0,Math.PI*2);
    ctx.fillStyle='#FFD700';ctx.fill();
  }
  var avg=0;for(var i=0;i<t.axes.length;i++)avg+=t.axes[i];avg=avg/t.axes.length;
  var grade=avg>=75?'S':avg>=60?'A':avg>=45?'B':avg>=30?'C':'D';
  var gc=grade==='S'?'#FFD700':grade==='A'?'#44dd88':grade==='B'?'#44aadd':'#aa7744';
  ctx.fillStyle=gc;ctx.font='bold 28px sans-serif';ctx.textAlign='right';
  ctx.fillText(grade,W-30,H-20);
  ctx.fillStyle='#5a4a3a';ctx.font='10px sans-serif';
  ctx.fillText('종합등급',W-30,H-45);
  ctx.fillStyle='#8a7a6a';ctx.font='10px sans-serif';ctx.textAlign='left';
  ctx.fillText('평균 '+avg.toFixed(1)+'/100',20,H-20);
}

// ===== 2. 세력별 첩보전 시뮬레이터 Canvas 640x400 =====
function drawEspionCanvas(cv){
  var ctx=cv.getContext('2d'),W=cv.width,H=cv.height;
  ctx.clearRect(0,0,W,H);
  var factions=['고조선','고구려','백제','신라','가야','부여'];
  var ops=['정찰','암살','매수','위장','교란','선전','방첩','암호'];
  var data=[
    [85,60,55,70,65,80,90,75],
    [90,85,65,75,80,70,85,80],
    [65,55,80,85,70,75,60,65],
    [70,60,75,80,85,80,75,70],
    [55,50,70,60,55,65,50,55],
    [75,70,60,65,60,60,70,60]
  ];
  ctx.fillStyle='#8855aa';ctx.font='bold 16px sans-serif';ctx.textAlign='center';
  ctx.fillText('세력별 첩보전 능력 매트릭스',W/2,28);
  ctx.fillStyle='#8a7a6a';ctx.font='11px sans-serif';
  ctx.fillText('6세력 x 8첩보 작전 능력치 히트맵',W/2,46);
  var ox=90,oy=65,cw=(W-ox-30)/ops.length,ch=(H-oy-60)/factions.length;
  ctx.fillStyle='#6a5a7a';ctx.font='10px sans-serif';ctx.textAlign='right';ctx.textBaseline='middle';
  for(var r=0;r<factions.length;r++){
    ctx.fillText(factions[r],ox-6,oy+r*ch+ch/2);
  }
  ctx.textAlign='center';ctx.textBaseline='bottom';
  for(var c=0;c<ops.length;c++){
    ctx.save();ctx.translate(ox+c*cw+cw/2,oy-4);
    ctx.fillText(ops[c],0,0);ctx.restore();
  }
  for(var r=0;r<factions.length;r++){
    for(var c=0;c<ops.length;c++){
      var v=data[r][c];
      var hue=v>=80?120:v>=60?60:v>=40?30:0;
      var sat=70,lum=v>=80?35:v>=60?30:v>=40?25:20;
      ctx.fillStyle='hsl('+hue+','+sat+'%,'+lum+'%)';
      ctx.fillRect(ox+c*cw+1,oy+r*ch+1,cw-2,ch-2);
      ctx.fillStyle='#e8dcc8';ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.fillText(v,ox+c*cw+cw/2,oy+r*ch+ch/2);
    }
  }
  ctx.fillStyle='#5a4a6a';ctx.font='10px sans-serif';ctx.textAlign='left';ctx.textBaseline='top';
  var legendY=H-48;
  var legs=[{c:'hsl(120,70%,35%)',l:'80+'},{c:'hsl(60,70%,30%)',l:'60-79'},{c:'hsl(30,70%,25%)',l:'40-59'},{c:'hsl(0,70%,20%)',l:'~39'}];
  ctx.fillText('능력치:',ox,legendY);
  for(var i=0;i<legs.length;i++){
    ctx.fillStyle=legs[i].c;ctx.fillRect(ox+50+i*70,legendY,12,12);
    ctx.fillStyle='#8a7a6a';ctx.font='9px sans-serif';ctx.fillText(legs[i].l,ox+65+i*70,legendY+2);
  }
  var bestFac=0,bestSum=0;
  for(var r=0;r<factions.length;r++){var s=0;for(var c=0;c<ops.length;c++)s+=data[r][c];if(s>bestSum){bestSum=s;bestFac=r;}}
  ctx.fillStyle='#FFD700';ctx.font='bold 11px sans-serif';ctx.textAlign='right';
  ctx.fillText('최강 첩보력: '+factions[bestFac]+' ('+bestSum+')',W-20,H-20);
}

// ===== 3. 고대 전쟁 함정 공학 Canvas 620x400 =====
function drawTrapCanvas(cv,idx){
  var ctx=cv.getContext('2d'),W=cv.width,H=cv.height;
  ctx.clearRect(0,0,W,H);
  var traps=[
    {name:'녹각함정(사슴뿔)',axes:[75,90,40,60,50,30],desc:'뾰족한 사슴뿔을 함정구덩이에 설치'},
    {name:'목책함정',axes:[60,70,50,80,65,55],desc:'날카로운 나무 말뚝을 숨긴 구덩이'},
    {name:'낙석함정',axes:[90,85,30,40,80,45],desc:'고지에서 바위를 굴려 적을 공격'},
    {name:'화공함정(불)',axes:[95,75,20,35,90,60],desc:'적의 진로에 화공을 설치하는 기술'},
    {name:'수공함정(물)',axes:[85,80,25,50,95,70],desc:'둑을 무너뜨려 적을 수몰시키는 전법'},
    {name:'지뢰형 매복',axes:[80,95,35,30,60,50],desc:'땅에 묻은 철기 장치. 보병 대응용'},
    {name:'그물/올무함정',axes:[45,60,65,90,40,40],desc:'밧줄과 그물로 적을 포획하는 비살상 함정'},
    {name:'위장 구덩이',axes:[70,85,55,70,55,35],desc:'풀과 나뭇잎으로 위장한 깊은 함정'},
    {name:'독화살 자동발사',axes:[85,70,45,25,70,80],desc:'함정 작동 시 독화살이 자동 발사'},
    {name:'연막/혼란 장치',axes:[30,55,80,65,85,65],desc:'연기와 소음으로 적 시야와 통신 교란'}
  ];
  var labels=['살상력','은폐성','제작비(역)','지속성','범위','재사용'];
  var t=traps[idx]||traps[0];
  ctx.fillStyle='#bb7744';ctx.font='bold 16px sans-serif';ctx.textAlign='center';
  ctx.fillText(t.name,W/2,28);
  ctx.fillStyle='#8a7a6a';ctx.font='11px sans-serif';
  ctx.fillText(t.desc,W/2,48);
  var cx=W/2,cy=200,R=120,n=labels.length;
  for(var ring=1;ring<=4;ring++){
    ctx.beginPath();
    for(var i=0;i<=n;i++){
      var a=-Math.PI/2+2*Math.PI/n*(i%n);
      var r=R*ring/4;
      if(i===0)ctx.moveTo(cx+r*Math.cos(a),cy+r*Math.sin(a));
      else ctx.lineTo(cx+r*Math.cos(a),cy+r*Math.sin(a));
    }
    ctx.strokeStyle='rgba(187,119,68,'+(ring===4?.3:.12)+')';ctx.stroke();
  }
  for(var i=0;i<n;i++){
    var a=-Math.PI/2+2*Math.PI/n*i;
    ctx.beginPath();ctx.moveTo(cx,cy);
    ctx.lineTo(cx+R*Math.cos(a),cy+R*Math.sin(a));
    ctx.strokeStyle='rgba(187,119,68,.15)';ctx.stroke();
    var lx=cx+(R+18)*Math.cos(a),ly=cy+(R+18)*Math.sin(a);
    ctx.fillStyle='#8a7a6a';ctx.font='10px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(labels[i],lx,ly);
  }
  ctx.beginPath();
  for(var i=0;i<=n;i++){
    var a=-Math.PI/2+2*Math.PI/n*(i%n);
    var v=t.axes[i%n]/100;
    var px=cx+R*v*Math.cos(a),py=cy+R*v*Math.sin(a);
    if(i===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);
  }
  ctx.fillStyle='rgba(187,119,68,.25)';ctx.fill();
  ctx.strokeStyle='#bb7744';ctx.lineWidth=2;ctx.stroke();
  for(var i=0;i<n;i++){
    var a=-Math.PI/2+2*Math.PI/n*i;
    var v=t.axes[i]/100;
    ctx.beginPath();ctx.arc(cx+R*v*Math.cos(a),cy+R*v*Math.sin(a),3,0,Math.PI*2);
    ctx.fillStyle='#FFD700';ctx.fill();
  }
  var avg=0;for(var i=0;i<t.axes.length;i++)avg+=t.axes[i];avg=avg/t.axes.length;
  var grade=avg>=75?'S':avg>=60?'A':avg>=45?'B':avg>=30?'C':'D';
  var gc=grade==='S'?'#FFD700':grade==='A'?'#44dd88':grade==='B'?'#44aadd':'#aa7744';
  ctx.fillStyle=gc;ctx.font='bold 28px sans-serif';ctx.textAlign='right';
  ctx.fillText(grade,W-30,H-20);
  ctx.fillStyle='#5a4a3a';ctx.font='10px sans-serif';
  ctx.fillText('위험등급',W-30,H-45);
}

// ===== 4. 왕실 혼례 외교 분석기 Canvas 640x400 =====
function drawMarriageCanvas(cv){
  var ctx=cv.getContext('2d'),W=cv.width,H=cv.height;
  ctx.clearRect(0,0,W,H);
  var factions=['고조선','고구려','백제','신라','가야','부여'];
  var colors=['#cc8855','#cc5544','#4488cc','#44aa66','#aa8844','#8866aa'];
  var links=[
    {from:0,to:5,str:85,desc:'고조선-부여 시조 혈연'},
    {from:1,to:5,str:90,desc:'고구려-부여 직계 후손'},
    {from:1,to:2,str:65,desc:'고구려-백제 온조 분립'},
    {from:2,to:3,str:55,desc:'백제-신라 동맹 혼인'},
    {from:3,to:4,str:70,desc:'신라-가야 김수로 연맹'},
    {from:4,to:2,str:45,desc:'가야-백제 교역 우호'},
    {from:0,to:1,str:80,desc:'고조선-고구려 계승 관계'},
    {from:1,to:3,str:40,desc:'고구려-신라 적대적 혼인'},
    {from:5,to:3,str:35,desc:'부여-신라 간접 교류'},
    {from:4,to:1,str:50,desc:'가야-고구려 철기 교역'}
  ];
  ctx.fillStyle='#cc5577';ctx.font='bold 16px sans-serif';ctx.textAlign='center';
  ctx.fillText('왕실 혼례 외교 네트워크',W/2,28);
  ctx.fillStyle='#8a7a6a';ctx.font='11px sans-serif';
  ctx.fillText('6세력 간 혼인/혈연/동맹 관계도',W/2,46);
  var cx=W/2,cy=210,RR=140,n=factions.length;
  var pos=[];
  for(var i=0;i<n;i++){
    var a=-Math.PI/2+2*Math.PI/n*i;
    pos.push({x:cx+RR*Math.cos(a),y:cy+RR*Math.sin(a)});
  }
  for(var i=0;i<links.length;i++){
    var lk=links[i];
    var p1=pos[lk.from],p2=pos[lk.to];
    ctx.beginPath();ctx.moveTo(p1.x,p1.y);ctx.lineTo(p2.x,p2.y);
    ctx.lineWidth=lk.str/20;
    ctx.strokeStyle='rgba(204,85,119,'+(lk.str/120)+')';
    ctx.stroke();
    var mx=(p1.x+p2.x)/2,my=(p1.y+p2.y)/2;
    ctx.fillStyle='rgba(138,122,106,.7)';ctx.font='8px sans-serif';ctx.textAlign='center';
    ctx.fillText(lk.str,mx,my-4);
  }
  for(var i=0;i<n;i++){
    ctx.beginPath();ctx.arc(pos[i].x,pos[i].y,22,0,Math.PI*2);
    ctx.fillStyle=colors[i];ctx.globalAlpha=.85;ctx.fill();ctx.globalAlpha=1;
    ctx.strokeStyle='#FFD700';ctx.lineWidth=1.5;ctx.stroke();
    ctx.fillStyle='#fff';ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(factions[i],pos[i].x,pos[i].y);
  }
  ctx.fillStyle='#8a7a6a';ctx.font='10px sans-serif';ctx.textAlign='left';ctx.textBaseline='top';
  var ly=H-50;
  ctx.fillText('연결 강도: 선 두께 = 관계 밀접도 (35~90)',20,ly);
  ctx.fillStyle='#cc5577';ctx.font='10px sans-serif';
  ctx.fillText('최강 유대: 고구려-부여 (90)',20,ly+16);
  ctx.fillStyle='#FFD700';ctx.font='bold 11px sans-serif';ctx.textAlign='right';
  ctx.fillText('총 혼례/혈연 연결: '+links.length+'건',W-20,H-20);
}

// ===== 5. 고대 수렵 기술 도감 Canvas 620x400 =====
function drawHuntCanvas(cv,idx){
  var ctx=cv.getContext('2d'),W=cv.width,H=cv.height;
  ctx.clearRect(0,0,W,H);
  var hunts=[
    {name:'맹수 함정 수렵',axes:[85,70,40,80,65,50],desc:'대형 구덩이로 호랑이/곰 등 맹수 포획'},
    {name:'활 사냥(궁렵)',axes:[70,90,65,45,55,80],desc:'활과 화살을 이용한 원거리 수렵. 가장 보편적'},
    {name:'몰이사냥(위렵)',axes:[90,85,50,60,90,60],desc:'다수가 동물을 몰아 사냥하는 대규모 수렵'},
    {name:'창 사냥(모렵)',axes:[80,55,75,70,40,65],desc:'창을 사용한 근접 대형 동물 수렵'},
    {name:'매사냥(응렵)',axes:[60,95,30,35,50,90],desc:'훈련된 매를 이용해 새와 토끼 사냥'},
    {name:'덫 사냥(설렵)',axes:[50,80,80,85,45,55],desc:'덫과 올무로 소형 동물 포획'},
    {name:'그물 사냥(망렵)',axes:[55,65,70,75,60,45],desc:'그물을 설치하여 새와 동물 포획'},
    {name:'독화살 사냥',axes:[95,60,35,40,55,70],desc:'독을 바른 화살로 대형 동물을 사냥'},
    {name:'수렵견 동반 사냥',axes:[75,80,55,50,70,75],desc:'훈련된 사냥개와 함께하는 협동 수렵'},
    {name:'어로(물고기 사냥)',axes:[40,50,85,90,75,60],desc:'강과 바다에서 물고기를 잡는 어로 기술'}
  ];
  var labels=['살상력','정확도','경제성','지속성','규모','기술수준'];
  var t=hunts[idx]||hunts[0];
  ctx.fillStyle='#77aa44';ctx.font='bold 16px sans-serif';ctx.textAlign='center';
  ctx.fillText(t.name,W/2,28);
  ctx.fillStyle='#8a7a6a';ctx.font='11px sans-serif';
  ctx.fillText(t.desc,W/2,48);
  var cx=W/2,cy=200,R=120,nn=labels.length;
  for(var ring=1;ring<=4;ring++){
    ctx.beginPath();
    for(var i=0;i<=nn;i++){
      var a=-Math.PI/2+2*Math.PI/nn*(i%nn);
      var r=R*ring/4;
      if(i===0)ctx.moveTo(cx+r*Math.cos(a),cy+r*Math.sin(a));
      else ctx.lineTo(cx+r*Math.cos(a),cy+r*Math.sin(a));
    }
    ctx.strokeStyle='rgba(119,170,68,'+(ring===4?.3:.12)+')';ctx.stroke();
  }
  for(var i=0;i<nn;i++){
    var a=-Math.PI/2+2*Math.PI/nn*i;
    ctx.beginPath();ctx.moveTo(cx,cy);
    ctx.lineTo(cx+R*Math.cos(a),cy+R*Math.sin(a));
    ctx.strokeStyle='rgba(119,170,68,.15)';ctx.stroke();
    var lx=cx+(R+18)*Math.cos(a),ly=cy+(R+18)*Math.sin(a);
    ctx.fillStyle='#8a7a6a';ctx.font='10px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(labels[i],lx,ly);
  }
  ctx.beginPath();
  for(var i=0;i<=nn;i++){
    var a=-Math.PI/2+2*Math.PI/nn*(i%nn);
    var v=t.axes[i%nn]/100;
    var px=cx+R*v*Math.cos(a),py=cy+R*v*Math.sin(a);
    if(i===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);
  }
  ctx.fillStyle='rgba(119,170,68,.25)';ctx.fill();
  ctx.strokeStyle='#77aa44';ctx.lineWidth=2;ctx.stroke();
  for(var i=0;i<nn;i++){
    var a=-Math.PI/2+2*Math.PI/nn*i;
    var v=t.axes[i]/100;
    ctx.beginPath();ctx.arc(cx+R*v*Math.cos(a),cy+R*v*Math.sin(a),3,0,Math.PI*2);
    ctx.fillStyle='#FFD700';ctx.fill();
  }
  var avg=0;for(var i=0;i<t.axes.length;i++)avg+=t.axes[i];avg=avg/t.axes.length;
  var grade=avg>=75?'S':avg>=60?'A':avg>=45?'B':avg>=30?'C':'D';
  var gc=grade==='S'?'#FFD700':grade==='A'?'#44dd88':grade==='B'?'#44aadd':'#aa7744';
  ctx.fillStyle=gc;ctx.font='bold 28px sans-serif';ctx.textAlign='right';
  ctx.fillText(grade,W-30,H-20);
  ctx.fillStyle='#5a4a3a';ctx.font='10px sans-serif';
  ctx.fillText('수렵등급',W-30,H-45);
}

// ===== 6. 세력별 왕권 정통성 분석기 Canvas 620x400 =====
function drawLegitCanvas(cv){
  var ctx=cv.getContext('2d'),W=cv.width,H=cv.height;
  ctx.clearRect(0,0,W,H);
  var factions=['고조선','고구려','백제','신라','가야','부여'];
  var metrics=['혈통','천명','업적','제례','민심','영토'];
  var data=[
    [95,90,85,90,75,80],
    [80,85,90,75,85,95],
    [70,65,75,70,80,70],
    [65,70,80,85,80,75],
    [55,50,60,55,70,50],
    [85,80,65,80,60,65]
  ];
  var colors=['#cc8855','#cc5544','#4488cc','#44aa66','#aa8844','#8866aa'];
  ctx.fillStyle='#aaaa55';ctx.font='bold 16px sans-serif';ctx.textAlign='center';
  ctx.fillText('세력별 왕권 정통성 지수',W/2,28);
  ctx.fillStyle='#8a7a6a';ctx.font='11px sans-serif';
  ctx.fillText('6세력 x 6정통성 요소 분석',W/2,46);
  var ox=90,oy=65,barH=42,barGap=6,mw=W-ox-40;
  for(var r=0;r<factions.length;r++){
    var y=oy+r*(barH+barGap);
    ctx.fillStyle=colors[r];ctx.font='bold 11px sans-serif';ctx.textAlign='right';ctx.textBaseline='middle';
    ctx.fillText(factions[r],ox-8,y+barH/2);
    var segW=mw/metrics.length;
    var total=0;
    for(var c=0;c<metrics.length;c++){
      var v=data[r][c];total+=v;
      var bw=segW*v/100;
      var hue=v>=80?120:v>=60?60:v>=40?30:0;
      ctx.fillStyle='hsl('+hue+',60%,'+(30+v/5)+'%)';
      ctx.fillRect(ox+c*segW,y+2,bw,barH-4);
      ctx.strokeStyle='rgba(90,58,26,.3)';ctx.strokeRect(ox+c*segW,y+2,segW,barH-4);
      if(r===0){
        ctx.fillStyle='#8a7a6a';ctx.font='9px sans-serif';ctx.textAlign='center';ctx.textBaseline='bottom';
        ctx.fillText(metrics[c],ox+c*segW+segW/2,oy-4);
      }
    }
    var avg=total/metrics.length;
    ctx.fillStyle='#e8dcc8';ctx.font='bold 10px sans-serif';ctx.textAlign='left';ctx.textBaseline='middle';
    ctx.fillText(avg.toFixed(0),ox+mw+6,y+barH/2);
  }
  var bestIdx=0,bestAvg=0;
  for(var r=0;r<factions.length;r++){
    var s=0;for(var c=0;c<metrics.length;c++)s+=data[r][c];
    if(s>bestAvg){bestAvg=s;bestIdx=r;}
  }
  ctx.fillStyle='#FFD700';ctx.font='bold 12px sans-serif';ctx.textAlign='center';
  ctx.fillText('최고 정통성: '+factions[bestIdx]+' ('+bestAvg+')',W/2,H-20);
}

// ===== 7. 고대 약초 의학 백과 Canvas 620x400 =====
function drawHerbCanvas(cv,idx){
  var ctx=cv.getContext('2d'),W=cv.width,H=cv.height;
  ctx.clearRect(0,0,W,H);
  var herbs=[
    {name:'인삼(人蔘)',axes:[95,70,10,60,85,90],desc:'원기 회복과 보양의 대표 약초. 고조선 특산'},
    {name:'쑥(艾草)',axes:[70,40,5,90,50,60],desc:'뜸과 약재로 광범위 사용. 단군 건국 신화'},
    {name:'마늘(蒜)',axes:[65,35,5,95,40,55],desc:'해독과 강장 효과. 곰의 시련 신화'},
    {name:'당귀(當歸)',axes:[80,65,25,50,70,75],desc:'보혈과 진통 효능. 고대 여성 의약'},
    {name:'작약(芍藥)',axes:[75,60,30,55,65,70],desc:'진통/해열 효과. 꽃도 약용으로 사용'},
    {name:'황기(黃芪)',axes:[85,55,20,65,75,80],desc:'보기(補氣) 대표 약초. 면역력 증강'},
    {name:'감초(甘草)',axes:[60,30,5,85,55,65],desc:'약성 조화와 해독. 모든 처방의 기본'},
    {name:'구기자(枸杞子)',axes:[70,60,15,70,60,70],desc:'간과 신장 보호. 항노화 약재'},
    {name:'오미자(五味子)',axes:[75,65,30,60,65,75],desc:'다섯 가지 맛의 약초. 기침과 피로 회복'},
    {name:'복령(茯苓)',axes:[65,50,20,75,55,65],desc:'이뇨와 강장 효능. 버섯류 약재'}
  ];
  var labels=['효능','희소성','독성','저장성','산지다양','수요'];
  var t=herbs[idx]||herbs[0];
  ctx.fillStyle='#44aa77';ctx.font='bold 16px sans-serif';ctx.textAlign='center';
  ctx.fillText(t.name,W/2,28);
  ctx.fillStyle='#8a7a6a';ctx.font='11px sans-serif';
  ctx.fillText(t.desc,W/2,48);
  var cx=W/2,cy=200,R=120,nn=labels.length;
  for(var ring=1;ring<=4;ring++){
    ctx.beginPath();
    for(var i=0;i<=nn;i++){
      var a=-Math.PI/2+2*Math.PI/nn*(i%nn);
      var r=R*ring/4;
      if(i===0)ctx.moveTo(cx+r*Math.cos(a),cy+r*Math.sin(a));
      else ctx.lineTo(cx+r*Math.cos(a),cy+r*Math.sin(a));
    }
    ctx.strokeStyle='rgba(68,170,119,'+(ring===4?.3:.12)+')';ctx.stroke();
  }
  for(var i=0;i<nn;i++){
    var a=-Math.PI/2+2*Math.PI/nn*i;
    ctx.beginPath();ctx.moveTo(cx,cy);
    ctx.lineTo(cx+R*Math.cos(a),cy+R*Math.sin(a));
    ctx.strokeStyle='rgba(68,170,119,.15)';ctx.stroke();
    var lx=cx+(R+18)*Math.cos(a),ly=cy+(R+18)*Math.sin(a);
    ctx.fillStyle='#8a7a6a';ctx.font='10px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(labels[i],lx,ly);
  }
  ctx.beginPath();
  for(var i=0;i<=nn;i++){
    var a=-Math.PI/2+2*Math.PI/nn*(i%nn);
    var v=t.axes[i%nn]/100;
    var px=cx+R*v*Math.cos(a),py=cy+R*v*Math.sin(a);
    if(i===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);
  }
  ctx.fillStyle='rgba(68,170,119,.25)';ctx.fill();
  ctx.strokeStyle='#44aa77';ctx.lineWidth=2;ctx.stroke();
  for(var i=0;i<nn;i++){
    var a=-Math.PI/2+2*Math.PI/nn*i;
    var v=t.axes[i]/100;
    ctx.beginPath();ctx.arc(cx+R*v*Math.cos(a),cy+R*v*Math.sin(a),3,0,Math.PI*2);
    ctx.fillStyle='#FFD700';ctx.fill();
  }
  var avg=0;for(var i=0;i<t.axes.length;i++)avg+=t.axes[i];avg=avg/t.axes.length;
  var grade=avg>=75?'S':avg>=60?'A':avg>=45?'B':avg>=30?'C':'D';
  var gc=grade==='S'?'#FFD700':grade==='A'?'#44dd88':grade==='B'?'#44aadd':'#aa7744';
  ctx.fillStyle=gc;ctx.font='bold 28px sans-serif';ctx.textAlign='right';
  ctx.fillText(grade,W-30,H-20);
  ctx.fillStyle='#5a4a3a';ctx.font='10px sans-serif';
  ctx.fillText('약효등급',W-30,H-45);
}

// ===== 8. 종합 고대 기술혁신 지수 대시보드 Canvas 620x400 =====
function drawTechDashCanvas(cv){
  var ctx=cv.getContext('2d'),W=cv.width,H=cv.height;
  ctx.clearRect(0,0,W,H);
  var kpis=[
    {name:'도자기 기술',val:72,w:12},
    {name:'첩보 역량',val:78,w:14},
    {name:'군사 공학',val:80,w:15},
    {name:'외교 네트워크',val:68,w:12},
    {name:'수렵 기술',val:74,w:11},
    {name:'왕권 정통성',val:82,w:14},
    {name:'약초 의학',val:76,w:10},
    {name:'종합 혁신력',val:70,w:12}
  ];
  ctx.fillStyle='#7777cc';ctx.font='bold 16px sans-serif';ctx.textAlign='center';
  ctx.fillText('종합 고대 기술혁신 지수',W/2,28);
  ctx.fillStyle='#8a7a6a';ctx.font='11px sans-serif';
  ctx.fillText('8개 분야 반원게이지 + 가중 종합등급',W/2,46);
  var cols=4,rows=2,gw=130,gh=130,ox=(W-cols*gw)/2,oy=60;
  for(var i=0;i<kpis.length;i++){
    var col=i%cols,row=Math.floor(i/cols);
    var gcx=ox+col*gw+gw/2,gcy=oy+row*gh+gh/2+10;
    var gr=48,startA=Math.PI,endA=2*Math.PI;
    ctx.beginPath();ctx.arc(gcx,gcy,gr,startA,endA);
    ctx.strokeStyle='rgba(119,119,204,.15)';ctx.lineWidth=14;ctx.stroke();
    var valA=startA+(endA-startA)*kpis[i].val/100;
    var vc=kpis[i].val>=80?'#44dd88':kpis[i].val>=60?'#ddcc44':kpis[i].val>=40?'#dd8844':'#dd4444';
    ctx.beginPath();ctx.arc(gcx,gcy,gr,startA,valA);
    ctx.strokeStyle=vc;ctx.lineWidth=14;ctx.stroke();
    ctx.fillStyle=vc;ctx.font='bold 20px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(kpis[i].val,gcx,gcy-8);
    ctx.fillStyle='#8a7a6a';ctx.font='10px sans-serif';
    ctx.fillText(kpis[i].name,gcx,gcy+16);
  }
  var totalW=0,totalWV=0;
  for(var i=0;i<kpis.length;i++){totalW+=kpis[i].w;totalWV+=kpis[i].val*kpis[i].w;}
  var overall=totalWV/totalW;
  var oGrade=overall>=80?'S':overall>=70?'A':overall>=55?'B':overall>=40?'C':'D';
  var oColor=oGrade==='S'?'#FFD700':oGrade==='A'?'#44dd88':oGrade==='B'?'#44aadd':'#aa7744';
  ctx.fillStyle=oColor;ctx.font='bold 32px sans-serif';ctx.textAlign='center';
  ctx.fillText(oGrade,W/2,H-30);
  ctx.fillStyle='#5a4a6a';ctx.font='11px sans-serif';
  ctx.fillText('종합 기술혁신 지수: '+overall.toFixed(1),W/2,H-55);
}

// ===== Quiz v34 — 15 questions =====
function buildQuiz34(){
  var qs=[
    {q:'신석기시대의 대표 토기로, 빗 모양의 무늬가 특징인 것은?',a:['빗살무늬토기','민무늬토기','붉은간토기','검은간토기'],c:0},
    {q:'고대 첩보전에서 적진에 첩자를 보내 정보를 수집하는 활동을 무엇이라 하는가?',a:['정찰','암살','교란','선전'],c:0},
    {q:'고대 전쟁에서 둑을 무너뜨려 적을 물에 빠뜨리는 전법은?',a:['화공','수공','지뢰','낙석'],c:1},
    {q:'고구려의 건국 시조 주몽의 아버지 해모수가 출신인 나라는?',a:['고조선','부여','신라','백제'],c:1},
    {q:'고대 수렵에서 훈련된 매를 이용한 사냥법을 무엇이라 하는가?',a:['궁렵','위렵','응렵','모렵'],c:2},
    {q:'왕권의 정통성을 구성하는 요소가 아닌 것은?',a:['혈통','천명','교역량','제례'],c:2},
    {q:'단군 건국 신화에서 곰이 인간이 되기 위해 먹은 약초는?',a:['인삼과 마늘','쑥과 마늘','당귀와 작약','황기와 감초'],c:1},
    {q:'민무늬토기가 주로 사용된 시대는?',a:['구석기','신석기','청동기','철기'],c:2},
    {q:'고대에 여러 사람이 동물을 몰아서 사냥하는 대규모 방식은?',a:['응렵','궁렵','위렵(몰이사냥)','설렵'],c:2},
    {q:'녹색 유약을 입혀 만든 삼국시대 도자기를 무엇이라 하는가?',a:['경질토기','옹관','녹유도자','빗살무늬토기'],c:2},
    {q:'고대 첩보전에서 적의 장수를 비밀리에 제거하는 작전은?',a:['정찰','암살','매수','위장'],c:1},
    {q:'한방에서 모든 약 처방의 기본으로 약성을 조화시키는 약재는?',a:['인삼','황기','감초','당귀'],c:2},
    {q:'가야연맹의 시조로 알려진 왕은 누구인가?',a:['박혁거세','주몽','김수로','온조'],c:2},
    {q:'고대 전쟁에서 적의 진로에 불을 놓아 공격하는 함정 기술은?',a:['수공함정','낙석함정','화공함정','그물함정'],c:2},
    {q:'보기(補氣) 대표 약초로 면역력 증강에 뛰어난 효능을 가진 것은?',a:['감초','작약','황기','복령'],c:2}
  ];
  return qs;
}

// ===== Achievements v34 =====
function checkAchievements34(){
  var achs=[
    {id:'v34_pottery',name:'도자기 장인',desc:'도자기 제작 도감 열람',check:function(){return !!localStorage.getItem('v34_pottery_viewed')}},
    {id:'v34_espion',name:'첩보 사령관',desc:'첩보전 시뮬레이터 열람',check:function(){return !!localStorage.getItem('v34_espion_viewed')}},
    {id:'v34_trap',name:'함정 기술자',desc:'전쟁 함정 공학 열람',check:function(){return !!localStorage.getItem('v34_trap_viewed')}},
    {id:'v34_marriage',name:'혼례 외교관',desc:'혼례 외교 분석기 열람',check:function(){return !!localStorage.getItem('v34_marriage_viewed')}},
    {id:'v34_hunt',name:'수렵 대장',desc:'수렵 기술 도감 열람',check:function(){return !!localStorage.getItem('v34_hunt_viewed')}},
    {id:'v34_legit',name:'정통성 판관',desc:'왕권 정통성 분석기 열람',check:function(){return !!localStorage.getItem('v34_legit_viewed')}},
    {id:'v34_herb',name:'약초 명의',desc:'약초 의학 백과 열람',check:function(){return !!localStorage.getItem('v34_herb_viewed')}},
    {id:'v34_techdash',name:'기술 혁신가',desc:'기술혁신 대시보드 열람',check:function(){return !!localStorage.getItem('v34_techdash_viewed')}},
    {id:'v34_quiz_pass',name:'v34 퀴즈 합격',desc:'v34 퀴즈 70% 이상 득점',check:function(){return parseInt(localStorage.getItem('v34_quiz_best')||'0',10)>=11}},
    {id:'v34_quiz_perfect',name:'v34 퀴즈 만점',desc:'v34 퀴즈 15/15 달성',check:function(){return parseInt(localStorage.getItem('v34_quiz_best')||'0',10)>=15}},
    {id:'v34_explorer',name:'v34 탐험가',desc:'v34 기능 5종 이상 열람',check:function(){var c=0;['pottery','espion','trap','marriage','hunt','legit','herb','techdash'].forEach(function(k){if(localStorage.getItem('v34_'+k+'_viewed'))c++});return c>=5}},
    {id:'v34_complete',name:'v34 완전정복',desc:'v34 전체 기능 열람 + 퀴즈 합격',check:function(){var c=0;['pottery','espion','trap','marriage','hunt','legit','herb','techdash'].forEach(function(k){if(localStorage.getItem('v34_'+k+'_viewed'))c++});return c>=8&&parseInt(localStorage.getItem('v34_quiz_best')||'0',10)>=11}}
  ];
  achs.forEach(function(a){
    if(a.check()&&!localStorage.getItem('ach_'+a.id)){
      localStorage.setItem('ach_'+a.id,'1');
      toast34('업적 해금: '+a.name,'#6B1A0A');
      sfxComplete34();
    }
  });
}

// ===== Build all panels =====
function buildPanels(){
  // --- 1. 도자기 ---
  var potteryIdx=0;
  var p1=document.createElement('div');p1.id='v34-pottery';p1.className='v34-panel';
  p1.innerHTML='<h2>고대 도자기 제작 도감</h2><p class="v34-sub">10종 고대 토기/도자 6축 Radar 분석</p><div class="pottery-wrap"><canvas id="v34-pottery-cv" width="620" height="400"></canvas><div class="pottery-tabs" id="v34-pottery-tabs"></div></div><button class="v34-close" id="v34-pottery-close">닫기</button>';
  document.body.appendChild(p1);
  var potteryNames=['빗살무늬','민무늬','붉은간','검은간','회색','경질','도질','녹유','거푸집','옹관'];
  var ptabs=p1.querySelector('#v34-pottery-tabs');
  potteryNames.forEach(function(nm,i){
    var b=document.createElement('button');b.className='pottery-btn'+(i===0?' active':'');b.textContent=nm;
    b.onclick=function(){potteryIdx=i;ptabs.querySelectorAll('.pottery-btn').forEach(function(x){x.classList.remove('active')});b.classList.add('active');drawPotteryCanvas(document.getElementById('v34-pottery-cv'),i);sfxPottery()};
    ptabs.appendChild(b);
  });

  // --- 2. 첩보전 ---
  var p2=document.createElement('div');p2.id='v34-espion';p2.className='v34-panel';
  p2.innerHTML='<h2>세력별 첩보전 시뮬레이터</h2><p class="v34-sub">6세력 x 8첩보 작전 능력 매트릭스</p><div class="espion-wrap"><canvas id="v34-espion-cv" width="640" height="400"></canvas></div><button class="v34-close" id="v34-espion-close">닫기</button>';
  document.body.appendChild(p2);

  // --- 3. 함정 공학 ---
  var trapIdx=0;
  var p3=document.createElement('div');p3.id='v34-trap';p3.className='v34-panel';
  p3.innerHTML='<h2>고대 전쟁 함정 공학</h2><p class="v34-sub">10종 고대 전쟁 함정 6축 Radar 분석</p><div class="trap-wrap"><canvas id="v34-trap-cv" width="620" height="400"></canvas><div class="trap-tabs" id="v34-trap-tabs"></div></div><button class="v34-close" id="v34-trap-close">닫기</button>';
  document.body.appendChild(p3);
  var trapNames=['녹각','목책','낙석','화공','수공','지뢰','그물','위장','독화살','연막'];
  var ttabs=p3.querySelector('#v34-trap-tabs');
  trapNames.forEach(function(nm,i){
    var b=document.createElement('button');b.className='trap-btn'+(i===0?' active':'');b.textContent=nm;
    b.onclick=function(){trapIdx=i;ttabs.querySelectorAll('.trap-btn').forEach(function(x){x.classList.remove('active')});b.classList.add('active');drawTrapCanvas(document.getElementById('v34-trap-cv'),i);sfxTrap()};
    ttabs.appendChild(b);
  });

  // --- 4. 혼례 외교 ---
  var p4=document.createElement('div');p4.id='v34-marriage';p4.className='v34-panel';
  p4.innerHTML='<h2>왕실 혼례 외교 분석기</h2><p class="v34-sub">6세력 간 혼인/혈연/동맹 네트워크 관계도</p><div class="marriage-wrap"><canvas id="v34-marriage-cv" width="640" height="400"></canvas></div><button class="v34-close" id="v34-marriage-close">닫기</button>';
  document.body.appendChild(p4);

  // --- 5. 수렵 기술 ---
  var huntIdx=0;
  var p5=document.createElement('div');p5.id='v34-hunt';p5.className='v34-panel';
  p5.innerHTML='<h2>고대 수렵 기술 도감</h2><p class="v34-sub">10종 고대 수렵 기법 6축 Radar 분석</p><div class="hunt-wrap"><canvas id="v34-hunt-cv" width="620" height="400"></canvas><div class="hunt-tabs" id="v34-hunt-tabs"></div></div><button class="v34-close" id="v34-hunt-close">닫기</button>';
  document.body.appendChild(p5);
  var huntNames=['맹수함정','활(궁렵)','몰이(위렵)','창(모렵)','매(응렵)','덫(설렵)','그물(망렵)','독화살','수렵견','어로'];
  var htabs=p5.querySelector('#v34-hunt-tabs');
  huntNames.forEach(function(nm,i){
    var b=document.createElement('button');b.className='hunt-btn'+(i===0?' active':'');b.textContent=nm;
    b.onclick=function(){huntIdx=i;htabs.querySelectorAll('.hunt-btn').forEach(function(x){x.classList.remove('active')});b.classList.add('active');drawHuntCanvas(document.getElementById('v34-hunt-cv'),i);sfxHunt()};
    htabs.appendChild(b);
  });

  // --- 6. 왕권 정통성 ---
  var p6=document.createElement('div');p6.id='v34-legit';p6.className='v34-panel';
  p6.innerHTML='<h2>세력별 왕권 정통성 분석기</h2><p class="v34-sub">6세력 x 6정통성 요소 가중 바차트</p><div class="legit-wrap"><canvas id="v34-legit-cv" width="620" height="400"></canvas></div><button class="v34-close" id="v34-legit-close">닫기</button>';
  document.body.appendChild(p6);

  // --- 7. 약초 의학 ---
  var herbIdx=0;
  var p7=document.createElement('div');p7.id='v34-herb';p7.className='v34-panel';
  p7.innerHTML='<h2>고대 약초 의학 백과</h2><p class="v34-sub">10종 고대 약초 6축 Radar 분석</p><div class="herb-wrap"><canvas id="v34-herb-cv" width="620" height="400"></canvas><div class="herb-tabs" id="v34-herb-tabs"></div></div><button class="v34-close" id="v34-herb-close">닫기</button>';
  document.body.appendChild(p7);
  var herbNames=['인삼','쑥','마늘','당귀','작약','황기','감초','구기자','오미자','복령'];
  var hrtabs=p7.querySelector('#v34-herb-tabs');
  herbNames.forEach(function(nm,i){
    var b=document.createElement('button');b.className='herb-btn'+(i===0?' active':'');b.textContent=nm;
    b.onclick=function(){herbIdx=i;hrtabs.querySelectorAll('.herb-btn').forEach(function(x){x.classList.remove('active')});b.classList.add('active');drawHerbCanvas(document.getElementById('v34-herb-cv'),i);sfxHerb()};
    hrtabs.appendChild(b);
  });

  // --- 8. 기술혁신 대시보드 ---
  var p8=document.createElement('div');p8.id='v34-techdash';p8.className='v34-panel';
  p8.innerHTML='<h2>종합 고대 기술혁신 지수</h2><p class="v34-sub">8개 분야 반원게이지 + 가중 종합등급</p><div class="techdash-wrap"><canvas id="v34-techdash-cv" width="620" height="400"></canvas></div><button class="v34-close" id="v34-techdash-close">닫기</button>';
  document.body.appendChild(p8);

  // --- 9. Quiz panel ---
  var quizQs=buildQuiz34(),quizIdx=0,quizScore=0;
  var p9=document.createElement('div');p9.id='v34-quiz34';p9.className='v34-panel';
  p9.innerHTML='<h2>한국사 퀴즈 v34</h2><p class="v34-sub">고대 도자기/첩보전/함정/수렵/약초 15문항</p><div id="v34-quiz-body" style="max-width:500px;margin:0 auto;text-align:center"></div><button class="v34-close" id="v34-quiz-close">닫기</button>';
  document.body.appendChild(p9);

  function renderQuiz(){
    var bd=document.getElementById('v34-quiz-body');
    if(quizIdx>=quizQs.length){
      var pct=Math.round(quizScore/quizQs.length*100);
      var prev=parseInt(localStorage.getItem('v34_quiz_best')||'0',10);
      if(quizScore>prev)localStorage.setItem('v34_quiz_best',''+quizScore);
      bd.innerHTML='<p style="color:#FFD700;font-size:18px;font-weight:bold;margin:20px 0">결과: '+quizScore+'/'+quizQs.length+' ('+pct+'%)</p><p style="color:#8a7a6a;font-size:12px">최고기록: '+Math.max(quizScore,prev)+'/'+quizQs.length+'</p><button class="v34-close" style="margin-top:16px" onclick="this.parentElement.parentElement.querySelector(\'#v34-quiz-close\').click()">닫기</button>';
      checkAchievements34();
      return;
    }
    var q=quizQs[quizIdx];
    var h='<p style="color:#c4956a;font-size:13px;margin:12px 0">'+(quizIdx+1)+'/'+quizQs.length+' — '+q.q+'</p>';
    q.a.forEach(function(opt,oi){
      h+='<button style="display:block;width:100%;padding:10px;margin:6px 0;border:1px solid #5a3a1a;border-radius:6px;background:#0a0614;color:#e8dcc8;font-size:12px;cursor:pointer;font-family:inherit" data-oi="'+oi+'">'+opt+'</button>';
    });
    bd.innerHTML=h;
    bd.querySelectorAll('button[data-oi]').forEach(function(btn){
      btn.onclick=function(){
        var sel=parseInt(btn.getAttribute('data-oi'),10);
        if(sel===q.c){quizScore++;sfxQuiz34();toast34('정답!','#27ae60')}
        else{sfxQuizWrong34();toast34('오답! 정답: '+q.a[q.c],'#c0392b')}
        quizIdx++;renderQuiz();
      };
    });
  }

  // --- Close buttons + draw initial canvases ---
  var panels=[
    {id:'v34-pottery',cv:'v34-pottery-cv',draw:function(){drawPotteryCanvas(document.getElementById('v34-pottery-cv'),0)},key:'pottery'},
    {id:'v34-espion',cv:'v34-espion-cv',draw:function(){drawEspionCanvas(document.getElementById('v34-espion-cv'))},key:'espion'},
    {id:'v34-trap',cv:'v34-trap-cv',draw:function(){drawTrapCanvas(document.getElementById('v34-trap-cv'),0)},key:'trap'},
    {id:'v34-marriage',cv:'v34-marriage-cv',draw:function(){drawMarriageCanvas(document.getElementById('v34-marriage-cv'))},key:'marriage'},
    {id:'v34-hunt',cv:'v34-hunt-cv',draw:function(){drawHuntCanvas(document.getElementById('v34-hunt-cv'),0)},key:'hunt'},
    {id:'v34-legit',cv:'v34-legit-cv',draw:function(){drawLegitCanvas(document.getElementById('v34-legit-cv'))},key:'legit'},
    {id:'v34-herb',cv:'v34-herb-cv',draw:function(){drawHerbCanvas(document.getElementById('v34-herb-cv'),0)},key:'herb'},
    {id:'v34-techdash',cv:'v34-techdash-cv',draw:function(){drawTechDashCanvas(document.getElementById('v34-techdash-cv'))},key:'techdash'},
    {id:'v34-quiz34',cv:null,draw:function(){quizIdx=0;quizScore=0;renderQuiz()},key:null}
  ];

  panels.forEach(function(pn){
    var panel=document.getElementById(pn.id);
    var closeBtn=document.getElementById(pn.id+'-close');
    if(closeBtn){closeBtn.onclick=function(){panel.classList.remove('on');sfxClose34()}}
    var obs=new MutationObserver(function(muts){
      muts.forEach(function(m){
        if(panel.classList.contains('on')){
          pn.draw();
          if(pn.key)localStorage.setItem('v34_'+pn.key+'_viewed','1');
          checkAchievements34();
        }
      });
    });
    obs.observe(panel,{attributes:true,attributeFilter:['class']});
  });

  // --- Nav buttons (append to existing nav bar) ---
  var navBar=document.querySelector('.v7-nav-bar')||document.querySelector('.v8-nav-bar')||document.querySelector('[class*="nav-bar"]');
  if(!navBar){
    var allBars=document.querySelectorAll('div[style*="position"]');
    for(var i=0;i<allBars.length;i++){
      var s=allBars[i].style;
      if(s.position==='fixed'&&(s.bottom==='0'||s.bottom==='0px')&&allBars[i].children.length>3){
        navBar=allBars[i];break;
      }
    }
  }
  if(!navBar){
    var bttns=document.querySelectorAll('button[onclick*="v33"],button[onclick*="v32"],button[onclick*="v31"]');
    if(bttns.length>0)navBar=bttns[0].parentElement;
  }
  if(navBar){
    var btns=[
      {id:'v34-pottery',label:'🏺도자',color:'#cc8855'},
      {id:'v34-espion',label:'🕵첩보',color:'#8855aa'},
      {id:'v34-trap',label:'⚓함정',color:'#bb7744'},
      {id:'v34-marriage',label:'💍혼례',color:'#cc5577'},
      {id:'v34-hunt',label:'🏹수렵',color:'#77aa44'},
      {id:'v34-legit',label:'👑정통',color:'#aaaa55'},
      {id:'v34-herb',label:'🌿약초',color:'#44aa77'},
      {id:'v34-techdash',label:'⚙혁신',color:'#7777cc'},
      {id:'v34-quiz34',label:'❓퀴즈v34',color:'#cc8844'}
    ];
    btns.forEach(function(b){
      var btn=document.createElement('button');
      btn.style.cssText='padding:4px 6px;border:1px solid '+b.color+';border-radius:4px;background:rgba(10,6,8,.8);color:'+b.color+';font-size:9px;cursor:pointer;font-family:inherit;margin:2px;white-space:nowrap';
      btn.textContent=b.label;
      btn.onclick=function(){
        var p=document.getElementById(b.id);
        if(p){p.classList.add('on');sfxNav34()}
      };
      navBar.appendChild(btn);
    });
  }
}

// --- Keyboard shortcuts ---
document.addEventListener('keydown',function(e){
  if(!e.shiftKey)return;
  var panels={
    'KeyQ':'v34-pottery','KeyW':'v34-espion','KeyE':'v34-trap','KeyR':'v34-marriage',
    'KeyT':'v34-hunt','KeyY':'v34-legit','KeyU':'v34-herb','KeyI':'v34-techdash','Digit0':'v34-quiz34'
  };
  var id=panels[e.code];
  if(id){
    e.preventDefault();
    var p=document.getElementById(id);
    if(p){
      if(p.classList.contains('on')){p.classList.remove('on');sfxClose34()}
      else{p.classList.add('on');sfxNav34()}
    }
  }
});

// --- URL param support ---
function checkUrlParams(){
  var params=new URLSearchParams(window.location.search);
  var openMap={
    'potteryEncyclo':'v34-pottery','espionSim':'v34-espion','trapEngineer':'v34-trap',
    'marriageDiplo':'v34-marriage','huntTech':'v34-hunt','royalLegit':'v34-legit',
    'herbMedicine':'v34-herb','techInnovation':'v34-techdash','quizv34':'v34-quiz34'
  };
  var open=params.get('open');
  if(open&&openMap[open]){
    var p=document.getElementById(openMap[open]);
    if(p)setTimeout(function(){p.classList.add('on')},500);
  }
}

// --- Init ---
if(document.readyState==='loading'){
  document.addEventListener('DOMContentLoaded',function(){buildPanels();checkUrlParams()});
}else{
  buildPanels();checkUrlParams();
}
})();
