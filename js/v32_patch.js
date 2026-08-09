// v32_patch.js — 한국사 영웅전 v32.0 Enhancement Patch
(function(){
'use strict';

var css=document.createElement('style');
css.textContent=[
'.v32-panel{display:none;position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(10,6,8,.97);z-index:150;overflow-y:auto;padding:16px}',
'.v32-panel.on{display:block}',
'.v32-panel h2{color:#c4956a;text-align:center;margin-bottom:8px;font-size:18px;letter-spacing:2px}',
'.v32-sub{text-align:center;font-size:11px;color:#8a7a6a;margin-bottom:12px}',
'.v32-close{display:block;margin:16px auto 0;padding:10px 32px;border:1px solid #5a3a1a;border-radius:6px;font-family:inherit;font-size:13px;font-weight:700;color:#e8dcc8;background:#6B1A0A;cursor:pointer}',
'.v32-close:hover{background:#8B2A1A}',
'.v32-toast{position:fixed;top:60px;left:50%;transform:translateX(-50%);padding:8px 20px;border-radius:20px;font-size:11px;font-weight:700;z-index:999;pointer-events:none;animation:v32fade 2s ease forwards}',
'@keyframes v32fade{0%{opacity:0;transform:translate(-50%,-10px)}10%{opacity:1;transform:translate(-50%,0)}80%{opacity:1}100%{opacity:0;transform:translate(-50%,-10px)}}',

'.ship-wrap{max-width:620px;margin:0 auto;text-align:center}',
'.ship-wrap canvas{border:2px solid #1a3a5a;border-radius:10px;background:#040a14;display:block;margin:0 auto 12px}',
'.ship-tabs{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:8px 0}',
'.ship-btn{padding:5px 12px;border:1px solid #1a3a5a;border-radius:6px;background:#060e18;color:#4488cc;font-size:10px;cursor:pointer;font-family:inherit;transition:all .2s}',
'.ship-btn:hover{border-color:#4488cc}',
'.ship-btn.active{border-color:#FFD700;color:#FFD700}',

'.tomb-wrap{max-width:620px;margin:0 auto;text-align:center}',
'.tomb-wrap canvas{border:2px solid #3a2a1a;border-radius:10px;background:#0a0808;display:block;margin:0 auto 12px}',
'.tomb-tabs{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:8px 0}',
'.tomb-btn{padding:5px 12px;border:1px solid #3a2a1a;border-radius:6px;background:#120c08;color:#aa7744;font-size:10px;cursor:pointer;font-family:inherit;transition:all .2s}',
'.tomb-btn:hover{border-color:#aa7744}',
'.tomb-btn.active{border-color:#FFD700;color:#FFD700}',

'.edu-wrap{max-width:620px;margin:0 auto;text-align:center}',
'.edu-wrap canvas{border:2px solid #2a3a2a;border-radius:10px;background:#040a06;display:block;margin:0 auto 12px}',
'.edu-tabs{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:8px 0}',
'.edu-btn{padding:5px 12px;border:1px solid #2a3a2a;border-radius:6px;background:#081008;color:#55aa66;font-size:10px;cursor:pointer;font-family:inherit;transition:all .2s}',
'.edu-btn:hover{border-color:#55aa66}',
'.edu-btn.active{border-color:#FFD700;color:#FFD700}',

'.econ-wrap{max-width:620px;margin:0 auto;text-align:center}',
'.econ-wrap canvas{border:2px solid #3a3a1a;border-radius:10px;background:#0a0a04;display:block;margin:0 auto 12px}',

'.battle-wrap{max-width:640px;margin:0 auto;text-align:center}',
'.battle-wrap canvas{border:2px solid #3a1a1a;border-radius:10px;background:#0a0406;display:block;margin:0 auto 12px}',
'.battle-tabs{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:8px 0}',
'.battle-btn{padding:5px 12px;border:1px solid #3a1a1a;border-radius:6px;background:#140808;color:#cc5544;font-size:10px;cursor:pointer;font-family:inherit;transition:all .2s}',
'.battle-btn:hover{border-color:#cc5544}',
'.battle-btn.active{border-color:#FFD700;color:#FFD700}',

'.martial-wrap{max-width:620px;margin:0 auto;text-align:center}',
'.martial-wrap canvas{border:2px solid #2a1a3a;border-radius:10px;background:#06040a;display:block;margin:0 auto 12px}',
'.martial-tabs{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:8px 0}',
'.martial-btn{padding:5px 12px;border:1px solid #2a1a3a;border-radius:6px;background:#0a0814;color:#8866cc;font-size:10px;cursor:pointer;font-family:inherit;transition:all .2s}',
'.martial-btn:hover{border-color:#8866cc}',
'.martial-btn.active{border-color:#FFD700;color:#FFD700}',

'.heritage-wrap{max-width:620px;margin:0 auto;text-align:center}',
'.heritage-wrap canvas{border:2px solid #3a2a3a;border-radius:10px;background:#080608;display:block;margin:0 auto 12px}',

'.govdash-wrap{max-width:620px;margin:0 auto;text-align:center}',
'.govdash-wrap canvas{border:2px solid #2a2a3a;border-radius:10px;background:#04061a;display:block;margin:0 auto 12px}',
'.govdash-info{font-size:11px;color:#aa88cc;margin:8px 0;min-height:32px}'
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
function sfxNav32(){sfx(560,.15,'triangle',.1);sfx(840,.1,'sine',.06)}
function sfxClick32(){sfx(700,.1,'square',.08)}
function sfxClose32(){sfx(360,.2,'triangle',.08)}
function sfxQuiz32(){sfx(920,.15,'sine',.1);sfx(1150,.12,'triangle',.06)}
function sfxQuizWrong32(){sfx(240,.25,'sawtooth',.08)}
function sfxComplete32(){sfx(700,.12,'sine',.1);sfx(920,.12,'triangle',.08);sfx(1150,.15,'sine',.06)}
function sfxShip(){sfx(380,.15,'sine',.1);sfx(500,.12,'triangle',.06)}
function sfxTomb(){sfx(300,.2,'triangle',.08);sfx(420,.15,'sine',.06)}
function sfxEdu(){sfx(520,.12,'sine',.1);sfx(660,.1,'triangle',.06)}
function sfxEcon(){sfx(440,.12,'square',.08);sfx(560,.1,'triangle',.06)}
function sfxBattle32(){sfx(280,.15,'sawtooth',.1);sfx(420,.12,'square',.06)}
function sfxMartial(){sfx(600,.15,'sine',.1);sfx(780,.12,'triangle',.08)}
function sfxHeritage(){sfx(500,.12,'triangle',.1);sfx(720,.1,'sine',.06)}
function sfxGovDash(){sfx(640,.12,'triangle',.1);sfx(820,.1,'sine',.06)}
function sfxAchieve32(){sfx(480,.1,'sine',.12);sfx(700,.1,'triangle',.1);sfx(920,.15,'sine',.08)}

function toast(msg,color){
  var t=document.createElement('div');
  t.className='v32-toast';t.textContent=msg;
  t.style.background=color||'#c4956a';t.style.color='#fff';
  document.body.appendChild(t);
  setTimeout(function(){if(t.parentElement)t.parentElement.removeChild(t)},2200);
}

// ===== DATA =====

var SHIP_DATA=[
  {name:'고구려 맹선',atk:90,def:85,spd:65,cargo:50,crew:80,range:70,era:'고구려',desc:'두꺼운 장갑을 두른 공격용 전함. 수군의 주력'},
  {name:'백제 해적선',atk:75,def:60,spd:95,cargo:70,crew:65,range:90,era:'백제',desc:'빠른 속도로 해상 교역로를 장악한 쾌속선'},
  {name:'신라 전함',atk:80,def:90,spd:60,cargo:55,crew:75,range:65,era:'신라',desc:'방어력 특화 전함. 해안 방어의 핵심'},
  {name:'가야 철갑선',atk:88,def:92,spd:55,cargo:45,crew:70,range:60,era:'가야',desc:'가야의 철 기술로 무장한 철갑 군선'},
  {name:'고조선 범선',atk:60,def:55,spd:80,cargo:90,crew:60,range:95,era:'고조선',desc:'원거리 항해에 특화된 무역 범선'},
  {name:'부여 순찰정',atk:70,def:65,spd:85,cargo:40,crew:55,range:75,era:'부여',desc:'강과 호수를 순찰하는 경비정'},
  {name:'동예 어선형 전투선',atk:65,def:50,spd:90,cargo:60,crew:50,range:85,era:'동예',desc:'어선을 개조한 기습용 경량 전투선'},
  {name:'옥저 수송선',atk:45,def:70,spd:50,cargo:98,crew:85,range:80,era:'옥저',desc:'대량 수송 특화. 병참의 핵심 함선'}
];
var SHIP_AXES=['공격력','방어력','속도','적재량','수병','항해거리'];

var TOMB_DATA=[
  {name:'단군릉',scale:95,art:90,treasure:85,history:100,mystery:98,era:'고조선',desc:'단군의 무덤으로 전해지는 전설적 왕릉'},
  {name:'광개토대왕릉',scale:98,art:85,treasure:90,history:95,mystery:80,era:'고구려',desc:'거대한 적석총. 정복군주의 위엄'},
  {name:'장군총',scale:92,art:95,treasure:80,history:90,mystery:85,era:'고구려',desc:'피라미드형 석조 왕릉. 동방의 피라미드'},
  {name:'무령왕릉',scale:80,art:98,treasure:95,history:88,mystery:75,era:'백제',desc:'완벽한 보존 상태의 벽돌무덤. 국보급 부장품'},
  {name:'천마총',scale:75,art:92,treasure:98,history:85,mystery:90,era:'신라',desc:'천마도가 발견된 적석목곽분'},
  {name:'황남대총',scale:90,art:88,treasure:92,history:82,mystery:88,era:'신라',desc:'신라 최대 규모의 쌍봉 고분'},
  {name:'대성동 고분',scale:70,art:80,treasure:85,history:78,mystery:82,era:'가야',desc:'가야 왕족의 무덤군. 철기 부장품 다수'},
  {name:'석촌동 적석총',scale:85,art:75,treasure:70,history:80,mystery:78,era:'백제',desc:'고구려 양식의 백제 초기 왕릉'},
  {name:'동명왕릉',scale:88,art:82,treasure:78,history:92,mystery:86,era:'고구려',desc:'주몽의 무덤으로 전해지는 고구려 시조릉'},
  {name:'미추왕릉',scale:72,art:78,treasure:75,history:86,mystery:92,era:'신라',desc:'죽엽군 전설의 신라 13대 왕릉'}
];
var TOMB_AXES=['규모','예술성','부장품','역사성','신비도'];

var EDU_DATA=[
  {name:'태학',knowledge:95,military:60,ritual:80,admin:90,art:70,access:40,era:'고구려',desc:'고구려 최초의 교육기관. 귀족 자제 교육'},
  {name:'경당',knowledge:75,military:85,ritual:50,admin:55,art:65,access:90,era:'고구려',desc:'평민 대상 무예+학문 교육. 마을 단위'},
  {name:'화랑도',knowledge:70,military:95,ritual:85,admin:60,art:80,access:65,era:'신라',desc:'심신수련 청년 단체. 삼국통일의 원동력'},
  {name:'국학',knowledge:90,military:40,ritual:75,admin:95,art:60,access:45,era:'신라',desc:'유교 경전 교육 중심. 관리 양성 기관'},
  {name:'오경박사',knowledge:98,military:30,ritual:90,admin:85,art:55,access:30,era:'백제',desc:'오경 전문 학자. 일본에도 전수'},
  {name:'제천의식 전수관',knowledge:65,military:45,ritual:98,admin:40,art:85,access:70,era:'고조선',desc:'제천 의식과 샤머니즘 전승 교육'},
  {name:'서당',knowledge:80,military:35,ritual:65,admin:70,art:50,access:95,era:'삼한',desc:'마을 단위 초등 교육. 천자문 시작'},
  {name:'무관학교',knowledge:50,military:98,ritual:55,admin:65,art:40,access:50,era:'고구려',desc:'전문 무관 양성. 기마술과 궁술 특화'}
];
var EDU_AXES=['학문','무예','의례','행정','예술','접근성'];

var ECON_DATA=[
  {name:'고조선',agri:75,trade:70,metal:80,tax:60,craft:65,currency:50,color:'#cc8844'},
  {name:'고구려',agri:65,trade:75,metal:90,tax:80,craft:85,currency:70,color:'#cc4444'},
  {name:'백제',agri:80,trade:95,metal:75,tax:75,craft:90,currency:85,color:'#4488cc'},
  {name:'신라',agri:85,trade:80,metal:85,tax:85,craft:80,currency:90,color:'#44cc88'},
  {name:'가야',agri:60,trade:85,metal:98,tax:55,craft:95,currency:65,color:'#cc44aa'},
  {name:'부여',agri:90,trade:60,metal:65,tax:65,craft:55,currency:45,color:'#aaaa44'}
];
var ECON_AXES=['농업','교역','야금','조세','공예','화폐'];

var FORMATION_DATA=[
  {name:'학익진',desc:'학의 날개 모양. 포위에 유리',strengths:[90,60,85,70,80,95,75,65],type:'공격'},
  {name:'어린진',desc:'물고기 비늘 형태. 돌파력 우수',strengths:[95,50,70,85,90,60,80,75],type:'돌파'},
  {name:'봉시진',desc:'봉의 형태. 지휘관 보호에 탁월',strengths:[60,95,75,80,55,70,90,85],type:'방어'},
  {name:'장사진',desc:'뱀처럼 긴 진형. 기동력 특화',strengths:[70,65,95,60,75,80,65,90],type:'기동'},
  {name:'방원진',desc:'원형 방어 진형. 전방위 방어',strengths:[55,98,60,90,50,65,85,80],type:'방어'},
  {name:'예봉진',desc:'쐐기 형태. 적진 관통에 최적',strengths:[98,40,80,95,85,55,70,60],type:'돌파'},
  {name:'월아진',desc:'초승달 모양. 측면 공격에 유리',strengths:[85,70,90,65,70,90,60,80],type:'공격'},
  {name:'운학진',desc:'학이 구름 위 날듯. 불규칙 기습',strengths:[75,55,88,75,95,85,55,95],type:'기습'}
];
var FORMATION_AXES=['공격력','방어력','기동성','돌파력','기습력','포위력','사기','적응력'];

var MARTIAL_DATA=[
  {name:'수박(수박치기)',power:70,speed:90,tech:85,range:60,defense:80,spirit:75,era:'고조선~삼한',desc:'한반도 고유 격투술. 타격과 관절기 복합'},
  {name:'택견',power:65,speed:95,tech:90,range:65,defense:85,spirit:80,era:'삼한~삼국',desc:'발기술 중심의 전통 격투술. 유연한 움직임'},
  {name:'고구려 기마궁술',power:95,speed:80,tech:98,range:100,defense:55,spirit:90,era:'고구려',desc:'말 위에서 활을 쏘는 고구려 최강 기예'},
  {name:'화랑검술',power:85,speed:85,tech:88,range:75,defense:90,spirit:95,era:'신라',desc:'화랑도의 심신수련 검술. 정신력 중시'},
  {name:'고구려 창술',power:90,speed:75,tech:80,range:85,defense:70,spirit:85,era:'고구려',desc:'기마병의 주무기. 돌격 전술에 핵심'},
  {name:'가야 철검술',power:92,speed:70,tech:82,range:70,defense:75,spirit:80,era:'가야',desc:'가야 제철술이 빚어낸 강력한 검술'},
  {name:'백제 궁술',power:80,speed:85,tech:92,range:95,defense:60,spirit:78,era:'백제',desc:'원거리 정밀 사격술. 수렵에서 발전'},
  {name:'고조선 곤봉술',power:88,speed:60,tech:65,range:55,defense:85,spirit:70,era:'고조선',desc:'원시 무기의 정수. 단순하지만 강력한 타격'},
  {name:'연개소문 삼련도술',power:98,speed:78,tech:95,range:80,defense:65,spirit:92,era:'고구려',desc:'세 검을 동시에 쓰는 전설적 무예'},
  {name:'부여 기마격투술',power:85,speed:88,tech:78,range:60,defense:72,spirit:82,era:'부여',desc:'초원 기마민족의 말 위 격투 기술'}
];
var MARTIAL_AXES=['위력','속도','기술','사거리','방어','정신력'];

var HERITAGE_DATA=[
  {name:'고인돌(지석묘)',historic:98,artistic:70,symbolic:90,preservation:85,influence:95,era:'고조선',desc:'세계 고인돌의 40%가 한반도에 집중'},
  {name:'광개토대왕비',historic:100,artistic:85,symbolic:95,preservation:90,influence:98,era:'고구려',desc:'영토 확장 역사를 기록한 거대 석비'},
  {name:'백제 금동대향로',historic:88,artistic:100,symbolic:92,preservation:95,influence:85,era:'백제',desc:'백제 예술의 정수. 국보 287호'},
  {name:'신라 금관',historic:85,artistic:98,symbolic:88,preservation:92,influence:90,era:'신라',desc:'세계적 황금 유물. 나뭇가지 모양 장식'},
  {name:'고구려 고분벽화',historic:95,artistic:95,symbolic:85,preservation:70,influence:92,era:'고구려',desc:'사신도와 생활상을 생생하게 기록'},
  {name:'첨성대',historic:90,artistic:80,symbolic:82,preservation:88,influence:88,era:'신라',desc:'동아시아 최고(最古)의 천문관측대'},
  {name:'칠지도',historic:92,artistic:82,symbolic:90,preservation:80,influence:85,era:'백제',desc:'일곱 갈래 칼. 한일 교류의 증거'},
  {name:'가야 철기유물',historic:82,artistic:75,symbolic:78,preservation:82,influence:80,era:'가야',desc:'고대 제철 기술의 정수. 동아시아 수출'}
];
var HERITAGE_AXES=['역사성','예술성','상징성','보존도','영향력'];

// ===== CANVAS BUILDERS =====

function buildShipPanel(wrap){
  wrap.className='ship-wrap';
  var cv=document.createElement('canvas');cv.width=620;cv.height=400;wrap.appendChild(cv);
  var tabs=document.createElement('div');tabs.className='ship-tabs';wrap.appendChild(tabs);
  var info=document.createElement('p');info.style.cssText='font-size:11px;color:#4488cc;margin:8px 0;min-height:32px';wrap.appendChild(info);
  var sel=0;
  SHIP_DATA.forEach(function(s,i){
    var b=document.createElement('button');b.className='ship-btn'+(i===0?' active':'');b.textContent=s.name.split(' ').pop();
    b.onclick=function(){sel=i;tabs.querySelectorAll('.ship-btn').forEach(function(x){x.classList.remove('active')});b.classList.add('active');sfxShip();draw()};
    tabs.appendChild(b);
  });
  function draw(){
    var ctx=cv.getContext('2d');ctx.clearRect(0,0,620,400);
    var s=SHIP_DATA[sel],vals=[s.atk,s.def,s.spd,s.cargo,s.crew,s.range];
    var cx=310,cy=200,r=140,n=6;
    for(var ring=1;ring<=4;ring++){
      ctx.beginPath();
      for(var i=0;i<=n;i++){var a=-Math.PI/2+2*Math.PI*i/n;ctx.lineTo(cx+r*(ring/4)*Math.cos(a),cy+r*(ring/4)*Math.sin(a))}
      ctx.strokeStyle='rgba(68,136,204,'+(ring===4?.4:.15)+')';ctx.stroke();
    }
    for(var i=0;i<n;i++){
      var a=-Math.PI/2+2*Math.PI*i/n;
      ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+r*Math.cos(a),cy+r*Math.sin(a));ctx.strokeStyle='rgba(68,136,204,.2)';ctx.stroke();
      var lx=cx+(r+20)*Math.cos(a),ly=cy+(r+20)*Math.sin(a);
      ctx.fillStyle='#4488cc';ctx.font='10px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(SHIP_AXES[i],lx,ly);
    }
    ctx.beginPath();
    vals.forEach(function(v,i){var a=-Math.PI/2+2*Math.PI*i/n;var vr=r*v/100;ctx.lineTo(cx+vr*Math.cos(a),cy+vr*Math.sin(a))});
    ctx.closePath();ctx.fillStyle='rgba(68,136,204,.25)';ctx.fill();ctx.strokeStyle='#4488cc';ctx.lineWidth=2;ctx.stroke();ctx.lineWidth=1;
    vals.forEach(function(v,i){var a=-Math.PI/2+2*Math.PI*i/n;var vr=r*v/100;
      ctx.beginPath();ctx.arc(cx+vr*Math.cos(a),cy+vr*Math.sin(a),4,0,Math.PI*2);ctx.fillStyle='#FFD700';ctx.fill()});
    ctx.fillStyle='#e8dcc8';ctx.font='bold 14px sans-serif';ctx.textAlign='center';ctx.fillText(s.name,cx,30);
    ctx.fillStyle='#6a6a8a';ctx.font='11px sans-serif';ctx.fillText(s.era+' | '+s.desc.substring(0,20)+'...',cx,50);
    var avg=Math.round(vals.reduce(function(a,b){return a+b},0)/n);
    var grade=avg>=85?'S':avg>=75?'A':avg>=65?'B':avg>=55?'C':'D';
    var gc={S:'#FFD700',A:'#44cc88',B:'#4488cc',C:'#aaaa44',D:'#cc4444'};
    ctx.fillStyle=gc[grade];ctx.font='bold 20px sans-serif';ctx.fillText(grade+'등급',cx,385);
    info.textContent=s.desc;info.style.color='#4488cc';
  }
  draw();
}

function buildTombPanel(wrap){
  wrap.className='tomb-wrap';
  var cv=document.createElement('canvas');cv.width=620;cv.height=400;wrap.appendChild(cv);
  var tabs=document.createElement('div');tabs.className='tomb-tabs';wrap.appendChild(tabs);
  var info=document.createElement('p');info.style.cssText='font-size:11px;color:#aa7744;margin:8px 0;min-height:32px';wrap.appendChild(info);
  var sel=0;
  TOMB_DATA.forEach(function(s,i){
    var b=document.createElement('button');b.className='tomb-btn'+(i===0?' active':'');b.textContent=s.name;
    b.onclick=function(){sel=i;tabs.querySelectorAll('.tomb-btn').forEach(function(x){x.classList.remove('active')});b.classList.add('active');sfxTomb();draw()};
    tabs.appendChild(b);
  });
  function draw(){
    var ctx=cv.getContext('2d');ctx.clearRect(0,0,620,400);
    var s=TOMB_DATA[sel],vals=[s.scale,s.art,s.treasure,s.history,s.mystery];
    var barW=70,gap=20,startX=80;
    ctx.fillStyle='#e8dcc8';ctx.font='bold 14px sans-serif';ctx.textAlign='center';ctx.fillText(s.name+' ('+s.era+')',310,30);
    var colors=['#cc8844','#aa7744','#FFD700','#cc5544','#8866cc'];
    vals.forEach(function(v,i){
      var x=startX+i*(barW+gap),h=v*2.8,y=350-h;
      var grad=ctx.createLinearGradient(x,y,x,350);
      grad.addColorStop(0,colors[i]);grad.addColorStop(1,colors[i]+'44');
      ctx.fillStyle=grad;
      ctx.beginPath();ctx.moveTo(x+4,350);ctx.lineTo(x+4,y+4);ctx.quadraticCurveTo(x+4,y,x+8,y);
      ctx.lineTo(x+barW-8,y);ctx.quadraticCurveTo(x+barW-4,y,x+barW-4,y+4);ctx.lineTo(x+barW-4,350);ctx.fill();
      ctx.fillStyle=colors[i];ctx.font='bold 12px sans-serif';ctx.textAlign='center';ctx.fillText(v,x+barW/2,y-8);
      ctx.fillStyle='#8a7a6a';ctx.font='10px sans-serif';ctx.fillText(TOMB_AXES[i],x+barW/2,368);
    });
    var avg=Math.round(vals.reduce(function(a,b){return a+b},0)/5);
    var grade=avg>=90?'S':avg>=80?'A':avg>=70?'B':avg>=60?'C':'D';
    var gc={S:'#FFD700',A:'#44cc88',B:'#4488cc',C:'#aaaa44',D:'#cc4444'};
    ctx.fillStyle=gc[grade];ctx.font='bold 18px sans-serif';ctx.fillText('종합 '+grade+'등급 ('+avg+'점)',310,390);
    info.textContent=s.desc;
  }
  draw();
}

function buildEduPanel(wrap){
  wrap.className='edu-wrap';
  var cv=document.createElement('canvas');cv.width=620;cv.height=400;wrap.appendChild(cv);
  var tabs=document.createElement('div');tabs.className='edu-tabs';wrap.appendChild(tabs);
  var info=document.createElement('p');info.style.cssText='font-size:11px;color:#55aa66;margin:8px 0;min-height:32px';wrap.appendChild(info);
  var sel=0;
  EDU_DATA.forEach(function(s,i){
    var b=document.createElement('button');b.className='edu-btn'+(i===0?' active':'');b.textContent=s.name;
    b.onclick=function(){sel=i;tabs.querySelectorAll('.edu-btn').forEach(function(x){x.classList.remove('active')});b.classList.add('active');sfxEdu();draw()};
    tabs.appendChild(b);
  });
  function draw(){
    var ctx=cv.getContext('2d');ctx.clearRect(0,0,620,400);
    var s=EDU_DATA[sel],vals=[s.knowledge,s.military,s.ritual,s.admin,s.art,s.access];
    var cx=310,cy=210,r=130,n=6;
    for(var ring=1;ring<=4;ring++){
      ctx.beginPath();
      for(var i=0;i<=n;i++){var a=-Math.PI/2+2*Math.PI*i/n;ctx.lineTo(cx+r*(ring/4)*Math.cos(a),cy+r*(ring/4)*Math.sin(a))}
      ctx.strokeStyle='rgba(85,170,102,'+(ring===4?.4:.15)+')';ctx.stroke();
    }
    for(var i=0;i<n;i++){
      var a=-Math.PI/2+2*Math.PI*i/n;
      ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+r*Math.cos(a),cy+r*Math.sin(a));ctx.strokeStyle='rgba(85,170,102,.2)';ctx.stroke();
      var lx=cx+(r+22)*Math.cos(a),ly=cy+(r+22)*Math.sin(a);
      ctx.fillStyle='#55aa66';ctx.font='10px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(EDU_AXES[i],lx,ly);
    }
    ctx.beginPath();
    vals.forEach(function(v,i){var a=-Math.PI/2+2*Math.PI*i/n;var vr=r*v/100;ctx.lineTo(cx+vr*Math.cos(a),cy+vr*Math.sin(a))});
    ctx.closePath();ctx.fillStyle='rgba(85,170,102,.25)';ctx.fill();ctx.strokeStyle='#55aa66';ctx.lineWidth=2;ctx.stroke();ctx.lineWidth=1;
    vals.forEach(function(v,i){var a=-Math.PI/2+2*Math.PI*i/n;var vr=r*v/100;
      ctx.beginPath();ctx.arc(cx+vr*Math.cos(a),cy+vr*Math.sin(a),4,0,Math.PI*2);ctx.fillStyle='#FFD700';ctx.fill()});
    ctx.fillStyle='#e8dcc8';ctx.font='bold 14px sans-serif';ctx.textAlign='center';ctx.fillText(s.name+' ('+s.era+')',cx,30);
    ctx.fillStyle='#6a6a8a';ctx.font='11px sans-serif';ctx.fillText(s.desc.substring(0,30),cx,50);
    var avg=Math.round(vals.reduce(function(a,b){return a+b},0)/n);
    var grade=avg>=80?'S':avg>=70?'A':avg>=60?'B':avg>=50?'C':'D';
    var gc={S:'#FFD700',A:'#44cc88',B:'#4488cc',C:'#aaaa44',D:'#cc4444'};
    ctx.fillStyle=gc[grade];ctx.font='bold 18px sans-serif';ctx.fillText(grade+'등급',cx,390);
    info.textContent=s.desc;
  }
  draw();
}

function buildEconPanel(wrap){
  wrap.className='econ-wrap';
  var cv=document.createElement('canvas');cv.width=620;cv.height=400;wrap.appendChild(cv);
  var info=document.createElement('p');info.style.cssText='font-size:11px;color:#aaaa44;margin:8px 0;min-height:32px';wrap.appendChild(info);
  var ctx=cv.getContext('2d');
  var cx=310,cy=210,r=130,n=6;
  for(var ring=1;ring<=4;ring++){
    ctx.beginPath();
    for(var i=0;i<=n;i++){var a=-Math.PI/2+2*Math.PI*i/n;ctx.lineTo(cx+r*(ring/4)*Math.cos(a),cy+r*(ring/4)*Math.sin(a))}
    ctx.strokeStyle='rgba(170,170,68,'+(ring===4?.4:.15)+')';ctx.stroke();
  }
  for(var i=0;i<n;i++){
    var a=-Math.PI/2+2*Math.PI*i/n;
    ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+r*Math.cos(a),cy+r*Math.sin(a));ctx.strokeStyle='rgba(170,170,68,.2)';ctx.stroke();
    var lx=cx+(r+22)*Math.cos(a),ly=cy+(r+22)*Math.sin(a);
    ctx.fillStyle='#aaaa44';ctx.font='10px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(ECON_AXES[i],lx,ly);
  }
  ECON_DATA.forEach(function(f){
    var vals=[f.agri,f.trade,f.metal,f.tax,f.craft,f.currency];
    ctx.beginPath();
    vals.forEach(function(v,i){var a=-Math.PI/2+2*Math.PI*i/n;var vr=r*v/100;ctx.lineTo(cx+vr*Math.cos(a),cy+vr*Math.sin(a))});
    ctx.closePath();ctx.fillStyle=f.color+'22';ctx.fill();ctx.strokeStyle=f.color;ctx.lineWidth=2;ctx.stroke();ctx.lineWidth=1;
  });
  ctx.fillStyle='#e8dcc8';ctx.font='bold 14px sans-serif';ctx.textAlign='center';ctx.fillText('세력별 경제체계 비교 (6세력 오버레이)',cx,30);
  var ly=365;
  ECON_DATA.forEach(function(f,i){
    var lx=65+i*95;
    ctx.fillStyle=f.color;ctx.fillRect(lx,ly,12,12);
    ctx.fillStyle='#8a7a6a';ctx.font='10px sans-serif';ctx.textAlign='left';ctx.fillText(f.name,lx+16,ly+10);
  });
  info.textContent='6개 세력의 농업/교역/야금/조세/공예/화폐 경제 역량 비교. 가야의 야금 98점이 최고';
}

function buildFormationPanel(wrap){
  wrap.className='battle-wrap';
  var cv=document.createElement('canvas');cv.width=640;cv.height=400;wrap.appendChild(cv);
  var tabs=document.createElement('div');tabs.className='battle-tabs';wrap.appendChild(tabs);
  var info=document.createElement('p');info.style.cssText='font-size:11px;color:#cc5544;margin:8px 0;min-height:32px';wrap.appendChild(info);
  var sel=0;
  FORMATION_DATA.forEach(function(f,i){
    var b=document.createElement('button');b.className='battle-btn'+(i===0?' active':'');b.textContent=f.name;
    b.onclick=function(){sel=i;tabs.querySelectorAll('.battle-btn').forEach(function(x){x.classList.remove('active')});b.classList.add('active');sfxBattle32();draw()};
    tabs.appendChild(b);
  });
  function draw(){
    var ctx=cv.getContext('2d');ctx.clearRect(0,0,640,400);
    var f=FORMATION_DATA[sel];
    ctx.fillStyle='#e8dcc8';ctx.font='bold 14px sans-serif';ctx.textAlign='center';ctx.fillText(f.name+' ('+f.type+'형)',320,28);
    ctx.fillStyle='#6a6a8a';ctx.font='11px sans-serif';ctx.fillText(f.desc,320,48);
    var cellW=60,cellH=35,startX=60,startY=75;
    FORMATION_DATA.forEach(function(fm,fi){
      var y=startY+fi*cellH;
      ctx.fillStyle=fi===sel?'rgba(204,85,68,.15)':'transparent';
      ctx.fillRect(startX-5,y,cellW*8+55,cellH-2);
      ctx.fillStyle=fi===sel?'#cc5544':'#6a6a8a';ctx.font=(fi===sel?'bold ':'')+'10px sans-serif';ctx.textAlign='right';
      ctx.fillText(fm.name,startX-10,y+cellH/2+3);
      fm.strengths.forEach(function(v,vi){
        var x=startX+vi*cellW,pct=v/100;
        var r_c=Math.round(204*pct),g_c=Math.round(85*(1-pct)+85*pct),b_c=Math.round(68*(1-pct));
        ctx.fillStyle='rgba('+r_c+','+g_c+','+b_c+','+(0.3+pct*0.5)+')';
        ctx.fillRect(x,y+2,cellW-4,cellH-6);
        ctx.fillStyle=pct>=0.85?'#FFD700':'#e8dcc8';ctx.font='bold 10px sans-serif';ctx.textAlign='center';
        ctx.fillText(v,x+cellW/2-2,y+cellH/2+3);
      });
    });
    FORMATION_AXES.forEach(function(ax,i){
      ctx.save();ctx.translate(startX+i*cellW+cellW/2-2,startY-8);
      ctx.fillStyle='#cc5544';ctx.font='9px sans-serif';ctx.textAlign='center';ctx.fillText(ax,0,0);ctx.restore();
    });
    var avg=Math.round(f.strengths.reduce(function(a,b){return a+b},0)/8);
    var grade=avg>=85?'S':avg>=75?'A':avg>=65?'B':avg>=55?'C':'D';
    var gc={S:'#FFD700',A:'#44cc88',B:'#4488cc',C:'#aaaa44',D:'#cc4444'};
    ctx.fillStyle=gc[grade];ctx.font='bold 16px sans-serif';ctx.textAlign='center';ctx.fillText('종합 '+grade+'등급 (평균 '+avg+')',320,385);
    info.textContent=f.desc+' | 유형: '+f.type;
  }
  draw();
}

function buildMartialPanel(wrap){
  wrap.className='martial-wrap';
  var cv=document.createElement('canvas');cv.width=620;cv.height=400;wrap.appendChild(cv);
  var tabs=document.createElement('div');tabs.className='martial-tabs';wrap.appendChild(tabs);
  var info=document.createElement('p');info.style.cssText='font-size:11px;color:#8866cc;margin:8px 0;min-height:32px';wrap.appendChild(info);
  var sel=0;
  MARTIAL_DATA.forEach(function(m,i){
    var b=document.createElement('button');b.className='martial-btn'+(i===0?' active':'');b.textContent=m.name.split('(')[0].trim();
    b.onclick=function(){sel=i;tabs.querySelectorAll('.martial-btn').forEach(function(x){x.classList.remove('active')});b.classList.add('active');sfxMartial();draw()};
    tabs.appendChild(b);
  });
  function draw(){
    var ctx=cv.getContext('2d');ctx.clearRect(0,0,620,400);
    var m=MARTIAL_DATA[sel],vals=[m.power,m.speed,m.tech,m.range,m.defense,m.spirit];
    var cx=310,cy=210,r=130,n=6;
    for(var ring=1;ring<=4;ring++){
      ctx.beginPath();
      for(var i=0;i<=n;i++){var a=-Math.PI/2+2*Math.PI*i/n;ctx.lineTo(cx+r*(ring/4)*Math.cos(a),cy+r*(ring/4)*Math.sin(a))}
      ctx.strokeStyle='rgba(136,102,204,'+(ring===4?.4:.15)+')';ctx.stroke();
    }
    for(var i=0;i<n;i++){
      var a=-Math.PI/2+2*Math.PI*i/n;
      ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+r*Math.cos(a),cy+r*Math.sin(a));ctx.strokeStyle='rgba(136,102,204,.2)';ctx.stroke();
      var lx=cx+(r+22)*Math.cos(a),ly=cy+(r+22)*Math.sin(a);
      ctx.fillStyle='#8866cc';ctx.font='10px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(MARTIAL_AXES[i],lx,ly);
    }
    ctx.beginPath();
    vals.forEach(function(v,i){var a=-Math.PI/2+2*Math.PI*i/n;var vr=r*v/100;ctx.lineTo(cx+vr*Math.cos(a),cy+vr*Math.sin(a))});
    ctx.closePath();ctx.fillStyle='rgba(136,102,204,.25)';ctx.fill();ctx.strokeStyle='#8866cc';ctx.lineWidth=2;ctx.stroke();ctx.lineWidth=1;
    vals.forEach(function(v,i){var a=-Math.PI/2+2*Math.PI*i/n;var vr=r*v/100;
      ctx.beginPath();ctx.arc(cx+vr*Math.cos(a),cy+vr*Math.sin(a),4,0,Math.PI*2);ctx.fillStyle='#FFD700';ctx.fill()});
    ctx.fillStyle='#e8dcc8';ctx.font='bold 14px sans-serif';ctx.textAlign='center';ctx.fillText(m.name,cx,28);
    ctx.fillStyle='#6a6a8a';ctx.font='11px sans-serif';ctx.fillText(m.era+' | '+m.desc.substring(0,25)+'...',cx,48);
    var avg=Math.round(vals.reduce(function(a,b){return a+b},0)/n);
    var grade=avg>=85?'S':avg>=75?'A':avg>=65?'B':avg>=55?'C':'D';
    var gc={S:'#FFD700',A:'#44cc88',B:'#4488cc',C:'#aaaa44',D:'#cc4444'};
    ctx.fillStyle=gc[grade];ctx.font='bold 18px sans-serif';ctx.fillText(grade+'등급',cx,390);
    info.textContent=m.desc;
  }
  draw();
}

function buildHeritagePanel(wrap){
  wrap.className='heritage-wrap';
  var cv=document.createElement('canvas');cv.width=620;cv.height=400;wrap.appendChild(cv);
  var info=document.createElement('p');info.style.cssText='font-size:11px;color:#aa88cc;margin:8px 0;min-height:42px';wrap.appendChild(info);
  var ctx=cv.getContext('2d');
  var barH=30,gap=8,startX=140,startY=50,maxW=400;
  ctx.fillStyle='#e8dcc8';ctx.font='bold 14px sans-serif';ctx.textAlign='center';ctx.fillText('세력 문화유산 갤러리',310,28);
  var colors=['#cc8844','#cc4444','#4488cc','#FFD700','#cc5544','#44cc88','#aa7744','#cc44aa'];
  HERITAGE_DATA.forEach(function(h,i){
    var y=startY+i*(barH+gap);
    var vals=[h.historic,h.artistic,h.symbolic,h.preservation,h.influence];
    var avg=Math.round(vals.reduce(function(a,b){return a+b},0)/5);
    ctx.fillStyle='#8a7a6a';ctx.font='10px sans-serif';ctx.textAlign='right';ctx.fillText(h.name,startX-8,y+barH/2+3);
    HERITAGE_AXES.forEach(function(ax,ai){
      var segW=maxW/5,x=startX+ai*segW,pct=vals[ai]/100;
      ctx.fillStyle=colors[i]+(Math.round(40+pct*40).toString(16));
      ctx.fillRect(x+1,y+1,segW-2,barH-2);
      ctx.fillStyle=pct>=0.9?'#FFD700':'#e8dcc8';ctx.font='bold 9px sans-serif';ctx.textAlign='center';
      ctx.fillText(vals[ai],x+segW/2,y+barH/2+3);
    });
    var grade=avg>=90?'S':avg>=80?'A':avg>=70?'B':'C';
    var gc={S:'#FFD700',A:'#44cc88',B:'#4488cc',C:'#aaaa44'};
    ctx.fillStyle=gc[grade];ctx.font='bold 10px sans-serif';ctx.textAlign='left';ctx.fillText(grade,startX+maxW+8,y+barH/2+3);
  });
  HERITAGE_AXES.forEach(function(ax,i){
    var segW=maxW/5,x=startX+i*segW;
    ctx.fillStyle='#aa88cc';ctx.font='9px sans-serif';ctx.textAlign='center';ctx.fillText(ax,x+segW/2,startY-8);
  });
  info.textContent='8개 대표 문화유산의 5축 분석. 광개토대왕비가 역사성+영향력 최고 (100+98)';
}

function buildGovDashPanel(wrap){
  wrap.className='govdash-wrap';
  var cv=document.createElement('canvas');cv.width=620;cv.height=400;wrap.appendChild(cv);
  var infoEl=document.createElement('p');infoEl.className='govdash-info';wrap.appendChild(infoEl);
  var KPIS=[
    {name:'군사력',value:82,color:'#cc4444'},
    {name:'경제력',value:76,color:'#44cc88'},
    {name:'외교력',value:70,color:'#4488cc'},
    {name:'문화력',value:88,color:'#aa66cc'},
    {name:'기술력',value:74,color:'#aaaa44'},
    {name:'민심',value:68,color:'#cc8844'},
    {name:'영토',value:80,color:'#cc44aa'},
    {name:'통치력',value:78,color:'#55aaaa'}
  ];
  var ctx=cv.getContext('2d');
  ctx.fillStyle='#e8dcc8';ctx.font='bold 14px sans-serif';ctx.textAlign='center';ctx.fillText('종합 왕국 통치력 대시보드',310,28);
  var cols=4,rows=2,gW=130,gH=130,padX=22,padY=55;
  KPIS.forEach(function(kpi,i){
    var col=i%cols,row=Math.floor(i/cols);
    var cx=padX+col*(gW+10)+gW/2,cy=padY+row*(gH+25)+gH/2+10;
    var r=50;
    ctx.beginPath();ctx.arc(cx,cy,r,Math.PI,2*Math.PI);ctx.strokeStyle='rgba(255,255,255,.1)';ctx.lineWidth=12;ctx.stroke();
    var endAngle=Math.PI+(Math.PI*kpi.value/100);
    ctx.beginPath();ctx.arc(cx,cy,r,Math.PI,endAngle);ctx.strokeStyle=kpi.color;ctx.lineWidth=12;ctx.lineCap='round';ctx.stroke();ctx.lineCap='butt';ctx.lineWidth=1;
    ctx.fillStyle=kpi.color;ctx.font='bold 18px sans-serif';ctx.textAlign='center';ctx.fillText(kpi.value,cx,cy-5);
    var grade=kpi.value>=85?'S':kpi.value>=75?'A':kpi.value>=65?'B':kpi.value>=55?'C':'D';
    ctx.fillStyle='#8a7a6a';ctx.font='10px sans-serif';ctx.fillText(grade+'등급',cx,cy+12);
    ctx.fillStyle='#e8dcc8';ctx.font='11px sans-serif';ctx.fillText(kpi.name,cx,cy+r+18);
  });
  var totalAvg=Math.round(KPIS.reduce(function(a,k){return a+k.value},0)/KPIS.length);
  var totalGrade=totalAvg>=85?'S':totalAvg>=75?'A':totalAvg>=65?'B':totalAvg>=55?'C':'D';
  var gc={S:'#FFD700',A:'#44cc88',B:'#4488cc',C:'#aaaa44',D:'#cc4444'};
  ctx.fillStyle=gc[totalGrade];ctx.font='bold 18px sans-serif';ctx.textAlign='center';ctx.fillText('종합 통치력 '+totalGrade+'등급 ('+totalAvg+'점)',310,390);
  infoEl.textContent='8개 KPI 기반 왕국 종합 통치력 평가. 문화력 88점 최고, 민심 68점 개선 필요';
}

// ===== QUIZ =====
var QUIZ32=[
  {q:'고구려의 맹선은 어떤 특징의 전함인가?',a:['쾌속선','공격용 장갑 전함','수송선','정찰선'],c:1},
  {q:'광개토대왕릉의 건축 양식은?',a:['적석목곽분','벽돌무덤','적석총','토광묘'],c:2},
  {q:'고구려 태학의 주요 교육 대상은?',a:['평민','승려','귀족 자제','여성'],c:2},
  {q:'가야의 경제에서 가장 뛰어난 분야는?',a:['농업','야금','교역','조세'],c:1},
  {q:'학익진(鶴翼陣)의 형태는?',a:['원형','학의 날개 모양','뱀 모양','쐐기형'],c:1},
  {q:'수박(수박치기)은 어느 시대의 격투술인가?',a:['삼국시대','통일신라','고조선~삼한','고려'],c:2},
  {q:'세계 고인돌의 몇 %가 한반도에 집중되어 있는가?',a:['10%','20%','30%','40%'],c:3},
  {q:'무령왕릉은 어느 나라의 왕릉인가?',a:['고구려','신라','백제','가야'],c:2},
  {q:'화랑도는 어느 나라의 교육 단체인가?',a:['고구려','백제','신라','가야'],c:2},
  {q:'칠지도는 몇 갈래의 칼인가?',a:['3','5','7','9'],c:2},
  {q:'경당의 특징으로 올바른 것은?',a:['귀족 전용','무예+학문 교육','왕실 교육','불교 교육'],c:1},
  {q:'천마총이 발견된 나라는?',a:['고구려','백제','신라','가야'],c:2},
  {q:'연개소문의 무예는 삼련도술인데, 몇 자루의 검을 사용하는가?',a:['1자루','2자루','3자루','5자루'],c:2},
  {q:'봉시진은 어떤 유형의 진형인가?',a:['공격형','방어형','기습형','돌파형'],c:1},
  {q:'백제의 경제에서 가장 뛰어난 분야는?',a:['농업','야금','교역','조세'],c:2}
];

function buildQuiz32(wrap){
  wrap.style.cssText='max-width:500px;margin:0 auto';
  var score=0,idx=0,total=QUIZ32.length;
  var qDiv=document.createElement('div');wrap.appendChild(qDiv);
  function showQ(){
    if(idx>=total){
      var pct=Math.round(score/total*100);
      var grade=pct>=90?'S':pct>=70?'A':pct>=50?'B':'C';
      qDiv.innerHTML='<p style="text-align:center;font-size:16px;color:#FFD700;margin:20px 0">퀴즈 완료! '+score+'/'+total+' ('+pct+'%)</p><p style="text-align:center;font-size:20px;color:#c4956a">'+grade+'등급</p>';
      sfxComplete32();
      var key='v32_quiz_best';
      var prev=parseInt(localStorage.getItem(key)||'0');
      if(score>prev){localStorage.setItem(key,score);toast('신기록! 🏆','#FFD700')}
      checkAchievements32();
      return;
    }
    var q=QUIZ32[idx],html='<p style="text-align:center;font-size:11px;color:#5a5a6a;margin-bottom:8px">문제 '+(idx+1)+'/'+total+'</p>';
    html+='<p style="text-align:center;font-size:14px;color:#e8dcc8;margin-bottom:16px;line-height:1.6">'+q.q+'</p>';
    q.a.forEach(function(a,ai){
      html+='<button class="quiz32-opt" data-i="'+ai+'" style="display:block;width:100%;max-width:400px;margin:8px auto;padding:10px;border:1px solid #3a3a4a;border-radius:8px;background:rgba(20,16,30,.9);color:#e8dcc8;font-size:12px;cursor:pointer;font-family:inherit;transition:all .2s">'+a+'</button>';
    });
    qDiv.innerHTML=html;
    qDiv.querySelectorAll('.quiz32-opt').forEach(function(btn){
      btn.onclick=function(){
        var s=parseInt(btn.dataset.i);
        if(s===q.c){score++;sfxQuiz32();toast('정답! ✅','#44cc88');btn.style.borderColor='#44cc88';btn.style.background='rgba(68,204,136,.2)'}
        else{sfxQuizWrong32();toast('오답! ❌ 정답: '+q.a[q.c],'#cc4444');btn.style.borderColor='#cc4444';btn.style.background='rgba(204,68,68,.2)'}
        setTimeout(function(){idx++;showQ()},1200);
      };
    });
  }
  showQ();
}

// ===== ACHIEVEMENTS =====
var ACHIEVEMENTS32=[
  {id:'v32_ship_viewer',name:'해전 전략가',desc:'고대 선박 해전 도감 열람',check:function(){return localStorage.getItem('v32_ship_viewed')}},
  {id:'v32_tomb_viewer',name:'왕릉 탐험가',desc:'왕릉 건축 시뮬레이터 열람',check:function(){return localStorage.getItem('v32_tomb_viewed')}},
  {id:'v32_edu_viewer',name:'교육 역사가',desc:'고대 교육제도 비교기 열람',check:function(){return localStorage.getItem('v32_edu_viewed')}},
  {id:'v32_econ_viewer',name:'경제 분석가',desc:'세력별 경제체계 분석기 열람',check:function(){return localStorage.getItem('v32_econ_viewed')}},
  {id:'v32_formation_viewer',name:'진형 전략가',desc:'전투 진영배치 시뮬 열람',check:function(){return localStorage.getItem('v32_formation_viewed')}},
  {id:'v32_martial_viewer',name:'무예 달인',desc:'고대 무예 무술관 열람',check:function(){return localStorage.getItem('v32_martial_viewed')}},
  {id:'v32_heritage_viewer',name:'문화 수호자',desc:'세력 문화유산 갤러리 열람',check:function(){return localStorage.getItem('v32_heritage_viewed')}},
  {id:'v32_gov_viewer',name:'왕의 재상',desc:'종합 왕국 통치력 대시보드 열람',check:function(){return localStorage.getItem('v32_gov_viewed')}},
  {id:'v32_quiz_pass',name:'v32 퀴즈 합격',desc:'v32 퀴즈 10문 이상 정답',check:function(){return parseInt(localStorage.getItem('v32_quiz_best')||'0')>=10}},
  {id:'v32_quiz_perfect',name:'v32 퀴즈 만점',desc:'v32 퀴즈 15문 전부 정답',check:function(){return parseInt(localStorage.getItem('v32_quiz_best')||'0')>=15}},
  {id:'v32_all_panels',name:'v32 올클리어',desc:'v32 모든 기능 열람 완료',check:function(){return['ship','tomb','edu','econ','formation','martial','heritage','gov'].every(function(k){return localStorage.getItem('v32_'+k+'_viewed')})}},
  {id:'v32_complete',name:'v32 마스터',desc:'v32 전체 완료 (모든 패널 + 퀴즈 합격)',check:function(){return localStorage.getItem('v32_all_panels_done')&&parseInt(localStorage.getItem('v32_quiz_best')||'0')>=10}}
];

function checkAchievements32(){
  ACHIEVEMENTS32.forEach(function(a){
    if(!localStorage.getItem('ach_'+a.id)&&a.check()){
      localStorage.setItem('ach_'+a.id,'1');
      sfxAchieve32();toast('업적 달성: '+a.name+' 🏆','#FFD700');
    }
  });
  if(['ship','tomb','edu','econ','formation','martial','heritage','gov'].every(function(k){return localStorage.getItem('v32_'+k+'_viewed')})){
    localStorage.setItem('v32_all_panels_done','1');
  }
}

// ===== BUILD PANELS =====

function buildPanels(){
  var panels=[
    {id:'v32-ship',title:'고대 선박 해전 도감',sub:'8종 고대 선박 6축 Radar 분석 — 공격력/방어력/속도/적재량/수병/항해거리',builder:buildShipPanel,track:'ship'},
    {id:'v32-tomb',title:'왕릉 건축 시뮬레이터',sub:'10종 고대 왕릉 5축 Bar 비교 — 규모/예술성/부장품/역사성/신비도',builder:buildTombPanel,track:'tomb'},
    {id:'v32-edu',title:'고대 교육제도 비교기',sub:'8종 교육기관 6축 Radar — 학문/무예/의례/행정/예술/접근성',builder:buildEduPanel,track:'edu'},
    {id:'v32-econ',title:'세력별 경제체계 분석기',sub:'6세력 6축 경제 Radar 오버레이 — 농업/교역/야금/조세/공예/화폐',builder:buildEconPanel,track:'econ'},
    {id:'v32-formation',title:'전투 진영배치 시뮬',sub:'8진형 8축 히트맵 — 학익진/어린진/봉시진/장사진/방원진/예봉진/월아진/운학진',builder:buildFormationPanel,track:'formation'},
    {id:'v32-martial',title:'고대 무예 무술관',sub:'10종 무예 6축 Radar — 수박/택견/기마궁술/화랑검술/창술/철검술/궁술/곤봉술/삼련도/기마격투',builder:buildMartialPanel,track:'martial'},
    {id:'v32-heritage',title:'세력 문화유산 갤러리',sub:'8대 문화유산 5축 히트맵 — 역사성/예술성/상징성/보존도/영향력',builder:buildHeritagePanel,track:'heritage'},
    {id:'v32-govdash',title:'종합 왕국 통치력 대시보드',sub:'8 KPI 반원게이지 — 군사/경제/외교/문화/기술/민심/영토/통치력',builder:buildGovDashPanel,track:'gov'},
    {id:'v32-quiz32',title:'역사 퀴즈 v32',sub:'15문항 — 선박/왕릉/교육/경제/진형/무예/문화유산/통치',builder:buildQuiz32,track:null}
  ];

  panels.forEach(function(p){
    var panel=document.createElement('div');panel.id=p.id;panel.className='v32-panel';
    var h2=document.createElement('h2');h2.textContent=p.title;panel.appendChild(h2);
    var sub=document.createElement('p');sub.className='v32-sub';sub.textContent=p.sub;panel.appendChild(sub);
    var wrap=document.createElement('div');panel.appendChild(wrap);
    p.builder(wrap);
    var closeBtn=document.createElement('button');closeBtn.className='v32-close';closeBtn.textContent='닫기';
    closeBtn.onclick=function(){panel.classList.remove('on');sfxClose32()};
    panel.appendChild(closeBtn);
    document.body.appendChild(panel);
    if(p.track){
      panel.addEventListener('transitionend',function(){if(panel.classList.contains('on'))localStorage.setItem('v32_'+p.track+'_viewed','1')});
      var obs=new MutationObserver(function(){if(panel.classList.contains('on')){localStorage.setItem('v32_'+p.track+'_viewed','1');checkAchievements32()}});
      obs.observe(panel,{attributes:true,attributeFilter:['class']});
    }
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
    var bttns=document.querySelectorAll('button[onclick*="v31"],button[onclick*="v30"],button[onclick*="v29"]');
    if(bttns.length>0)navBar=bttns[0].parentElement;
  }
  if(navBar){
    var btns=[
      {id:'v32-ship',label:'⚓선박',color:'#4488cc'},
      {id:'v32-tomb',label:'🏛️왕릉',color:'#aa7744'},
      {id:'v32-edu',label:'📚교육',color:'#55aa66'},
      {id:'v32-econ',label:'💰경제',color:'#aaaa44'},
      {id:'v32-formation',label:'⚔️진형',color:'#cc5544'},
      {id:'v32-martial',label:'🥋무예',color:'#8866cc'},
      {id:'v32-heritage',label:'🏺유산',color:'#aa88cc'},
      {id:'v32-govdash',label:'👑통치',color:'#55aaaa'},
      {id:'v32-quiz32',label:'❓퀴즈v32',color:'#cc8844'}
    ];
    btns.forEach(function(b){
      var btn=document.createElement('button');
      btn.style.cssText='padding:4px 6px;border:1px solid '+b.color+';border-radius:4px;background:rgba(10,6,8,.8);color:'+b.color+';font-size:9px;cursor:pointer;font-family:inherit;margin:2px;white-space:nowrap';
      btn.textContent=b.label;
      btn.onclick=function(){
        var p=document.getElementById(b.id);
        if(p){p.classList.add('on');sfxNav32()}
      };
      navBar.appendChild(btn);
    });
  }
}

// --- Keyboard shortcuts ---
document.addEventListener('keydown',function(e){
  if(!e.shiftKey)return;
  var panels={
    'KeyA':'v32-ship','KeyS':'v32-tomb','KeyD':'v32-edu','KeyF':'v32-econ',
    'KeyG':'v32-formation','KeyH':'v32-martial','KeyJ':'v32-heritage','KeyK':'v32-govdash','Digit0':'v32-quiz32'
  };
  var id=panels[e.code];
  if(id){
    e.preventDefault();
    var p=document.getElementById(id);
    if(p){
      if(p.classList.contains('on')){p.classList.remove('on');sfxClose32()}
      else{p.classList.add('on');sfxNav32()}
    }
  }
});

// --- URL param support ---
function checkUrlParams(){
  var params=new URLSearchParams(window.location.search);
  var openMap={
    'shipBattle':'v32-ship','royalTomb':'v32-tomb','eduSystem':'v32-edu',
    'econSystem':'v32-econ','battleFormation':'v32-formation','martialArts':'v32-martial',
    'heritage':'v32-heritage','govDash':'v32-govdash','quizv32':'v32-quiz32'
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
