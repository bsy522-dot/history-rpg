// v33_patch.js — 한국사 영웅전 v33.0 Enhancement Patch
(function(){
'use strict';

var css=document.createElement('style');
css.textContent=[
'.v33-panel{display:none;position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(10,6,8,.97);z-index:150;overflow-y:auto;padding:16px}',
'.v33-panel.on{display:block}',
'.v33-panel h2{color:#c4956a;text-align:center;margin-bottom:8px;font-size:18px;letter-spacing:2px}',
'.v33-sub{text-align:center;font-size:11px;color:#8a7a6a;margin-bottom:12px}',
'.v33-close{display:block;margin:16px auto 0;padding:10px 32px;border:1px solid #5a3a1a;border-radius:6px;font-family:inherit;font-size:13px;font-weight:700;color:#e8dcc8;background:#6B1A0A;cursor:pointer}',
'.v33-close:hover{background:#8B2A1A}',
'.v33-toast{position:fixed;top:60px;left:50%;transform:translateX(-50%);padding:8px 20px;border-radius:20px;font-size:11px;font-weight:700;z-index:999;pointer-events:none;animation:v33fade 2s ease forwards}',
'@keyframes v33fade{0%{opacity:0;transform:translate(-50%,-10px)}10%{opacity:1;transform:translate(-50%,0)}80%{opacity:1}100%{opacity:0;transform:translate(-50%,-10px)}}',

'.farm-wrap{max-width:620px;margin:0 auto;text-align:center}',
'.farm-wrap canvas{border:2px solid #2a4a1a;border-radius:10px;background:#040a04;display:block;margin:0 auto 12px}',
'.farm-tabs{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:8px 0}',
'.farm-btn{padding:5px 12px;border:1px solid #2a4a1a;border-radius:6px;background:#081008;color:#66aa44;font-size:10px;cursor:pointer;font-family:inherit;transition:all .2s}',
'.farm-btn:hover{border-color:#66aa44}',
'.farm-btn.active{border-color:#FFD700;color:#FFD700}',

'.drill-wrap{max-width:640px;margin:0 auto;text-align:center}',
'.drill-wrap canvas{border:2px solid #3a1a1a;border-radius:10px;background:#0a0404;display:block;margin:0 auto 12px}',

'.dye-wrap{max-width:620px;margin:0 auto;text-align:center}',
'.dye-wrap canvas{border:2px solid #3a2a4a;border-radius:10px;background:#08040c;display:block;margin:0 auto 12px}',
'.dye-tabs{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:8px 0}',
'.dye-btn{padding:5px 12px;border:1px solid #3a2a4a;border-radius:6px;background:#0c0814;color:#aa66cc;font-size:10px;cursor:pointer;font-family:inherit;transition:all .2s}',
'.dye-btn:hover{border-color:#aa66cc}',
'.dye-btn.active{border-color:#FFD700;color:#FFD700}',

'.fort-wrap{max-width:620px;margin:0 auto;text-align:center}',
'.fort-wrap canvas{border:2px solid #2a2a3a;border-radius:10px;background:#060610;display:block;margin:0 auto 12px}',

'.ritual-wrap{max-width:620px;margin:0 auto;text-align:center}',
'.ritual-wrap canvas{border:2px solid #4a3a1a;border-radius:10px;background:#0c0a04;display:block;margin:0 auto 12px}',
'.ritual-tabs{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:8px 0}',
'.ritual-btn{padding:5px 12px;border:1px solid #4a3a1a;border-radius:6px;background:#120e06;color:#cc9944;font-size:10px;cursor:pointer;font-family:inherit;transition:all .2s}',
'.ritual-btn:hover{border-color:#cc9944}',
'.ritual-btn.active{border-color:#FFD700;color:#FFD700}',

'.morale-wrap{max-width:620px;margin:0 auto;text-align:center}',
'.morale-wrap canvas{border:2px solid #1a2a3a;border-radius:10px;background:#040810;display:block;margin:0 auto 12px}',

'.craft-wrap{max-width:620px;margin:0 auto;text-align:center}',
'.craft-wrap canvas{border:2px solid #3a3a2a;border-radius:10px;background:#0a0a06;display:block;margin:0 auto 12px}',
'.craft-tabs{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:8px 0}',
'.craft-btn{padding:5px 12px;border:1px solid #3a3a2a;border-radius:6px;background:#0e0e08;color:#aaaa55;font-size:10px;cursor:pointer;font-family:inherit;transition:all .2s}',
'.craft-btn:hover{border-color:#aaaa55}',
'.craft-btn.active{border-color:#FFD700;color:#FFD700}',

'.civdash-wrap{max-width:620px;margin:0 auto;text-align:center}',
'.civdash-wrap canvas{border:2px solid #2a3a3a;border-radius:10px;background:#04080a;display:block;margin:0 auto 12px}',
'.civdash-info{font-size:11px;color:#55aaaa;margin:8px 0;min-height:32px}'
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
function sfxNav33(){sfx(580,.15,'triangle',.1);sfx(870,.1,'sine',.06)}
function sfxClick33(){sfx(720,.1,'square',.08)}
function sfxClose33(){sfx(380,.2,'triangle',.08)}
function sfxQuiz33(){sfx(940,.15,'sine',.1);sfx(1180,.12,'triangle',.06)}
function sfxQuizWrong33(){sfx(260,.25,'sawtooth',.08)}
function sfxComplete33(){sfx(720,.12,'sine',.1);sfx(940,.12,'triangle',.08);sfx(1180,.15,'sine',.06)}
function sfxFarm(){sfx(440,.15,'sine',.1);sfx(580,.12,'triangle',.06)}
function sfxDrill(){sfx(320,.12,'sawtooth',.08);sfx(520,.1,'square',.06)}
function sfxDye(){sfx(660,.15,'sine',.1);sfx(880,.1,'triangle',.06)}
function sfxFort(){sfx(280,.2,'sawtooth',.08);sfx(420,.15,'triangle',.06)}
function sfxRitual(){sfx(520,.2,'sine',.12);sfx(780,.15,'triangle',.06)}
function sfxMorale(){sfx(480,.15,'triangle',.1);sfx(720,.1,'sine',.06)}
function sfxCraft(){sfx(600,.12,'sine',.1);sfx(800,.1,'triangle',.06)}
function sfxCivDash(){sfx(540,.15,'triangle',.1);sfx(810,.12,'sine',.06)}

function toast33(msg,color){
  var t=document.createElement('div');t.className='v33-toast';
  t.style.cssText='background:'+color+';color:#fff';t.textContent=msg;
  document.body.appendChild(t);
  setTimeout(function(){if(t.parentNode)t.parentNode.removeChild(t)},2200);
}

// ===== 1. 고대 농경기술 계보도 Canvas 620x400 =====
function drawFarmCanvas(cv,idx){
  var ctx=cv.getContext('2d'),W=cv.width,H=cv.height;
  ctx.clearRect(0,0,W,H);
  var techs=[
    {name:'화전농법',axes:[80,30,60,90,20,40],desc:'산림 벌채 후 화입 경작. 초기 농업의 기본'},
    {name:'관개농법',axes:[60,90,70,50,85,70],desc:'수로와 저수지를 이용한 체계적 관개'},
    {name:'이앙법(모내기)',axes:[40,85,90,30,90,80],desc:'모판에서 육묘 후 논에 이식하는 기법'},
    {name:'휴한농법',axes:[70,50,40,80,60,55],desc:'토지를 번갈아 쉬게 하여 지력 회복'},
    {name:'간작법',axes:[55,65,75,45,70,65],desc:'서로 다른 작물을 교대로 심는 혼작 기술'},
    {name:'우경법(소농사)',axes:[30,80,85,40,80,75],desc:'소를 이용한 깊이 갈이 기술'},
    {name:'퇴비농법',axes:[50,70,65,60,75,70],desc:'거름과 퇴비로 지력을 높이는 유기농법'},
    {name:'수전농법',axes:[35,95,90,35,95,85],desc:'논에 물을 대어 벼를 재배하는 핵심 기술'},
    {name:'밭갈이쟁기',axes:[45,75,70,55,65,60],desc:'철제 쟁기를 사용한 심경 기술'},
    {name:'종자선별법',axes:[65,60,55,70,55,80],desc:'우량 종자를 가려 뽑아 수확량 증대'}
  ];
  var labels=['원시성','수확량','효율성','비용','지속성','기술수준'];
  var t=techs[idx]||techs[0];
  ctx.fillStyle='#c4956a';ctx.font='bold 16px sans-serif';ctx.textAlign='center';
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
    ctx.closePath();ctx.strokeStyle='rgba(196,149,106,'+(ring===4?.3:.12)+')';ctx.stroke();
  }
  for(var i=0;i<n;i++){
    var a=-Math.PI/2+2*Math.PI/n*i;
    ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+R*Math.cos(a),cy+R*Math.sin(a));
    ctx.strokeStyle='rgba(196,149,106,.15)';ctx.stroke();
    var lx=cx+(R+20)*Math.cos(a),ly=cy+(R+20)*Math.sin(a);
    ctx.fillStyle='#8a7a6a';ctx.font='10px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(labels[i],lx,ly);
  }
  ctx.beginPath();
  for(var i=0;i<=n;i++){
    var a=-Math.PI/2+2*Math.PI/n*(i%n);
    var v=t.axes[i%n]/100*R;
    if(i===0)ctx.moveTo(cx+v*Math.cos(a),cy+v*Math.sin(a));
    else ctx.lineTo(cx+v*Math.cos(a),cy+v*Math.sin(a));
  }
  ctx.closePath();ctx.fillStyle='rgba(102,170,68,.25)';ctx.fill();
  ctx.strokeStyle='#66aa44';ctx.lineWidth=2;ctx.stroke();
  for(var i=0;i<n;i++){
    var a=-Math.PI/2+2*Math.PI/n*i;
    var v=t.axes[i]/100*R;
    ctx.beginPath();ctx.arc(cx+v*Math.cos(a),cy+v*Math.sin(a),4,0,Math.PI*2);
    ctx.fillStyle='#66aa44';ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=1;ctx.stroke();
  }
  var avg=0;for(var i=0;i<t.axes.length;i++)avg+=t.axes[i];avg/=t.axes.length;
  var grade=avg>=80?'S':avg>=65?'A':avg>=50?'B':avg>=35?'C':'D';
  var gc=grade==='S'?'#FFD700':grade==='A'?'#66aa44':grade==='B'?'#4488cc':grade==='C'?'#cc8844':'#cc4444';
  ctx.fillStyle=gc;ctx.font='bold 28px sans-serif';ctx.textAlign='center';
  ctx.fillText(grade,W-50,H-30);
  ctx.fillStyle='#5a5a6a';ctx.font='9px sans-serif';
  ctx.fillText('농경효율 '+Math.round(avg)+'%',W-50,H-12);
  ctx.fillStyle='#3a5a2a';ctx.font='9px sans-serif';ctx.textAlign='left';
  ctx.fillText('['+(idx+1)+'/'+techs.length+'] 클릭: 다음 기술',10,H-10);
  return techs.length;
}

// ===== 2. 세력별 군사훈련소 히트맵 Canvas 640x400 =====
function drawDrillCanvas(cv){
  var ctx=cv.getContext('2d'),W=cv.width,H=cv.height;
  ctx.clearRect(0,0,W,H);
  var factions=['고조선','고구려','백제','신라','가야','부여'];
  var programs=['궁술','검술','창술','마술','진형','체력','전략','정신력'];
  var data=[
    [85,70,75,90,80,65,70,75],
    [90,95,80,85,90,80,75,85],
    [70,75,85,60,75,70,80,70],
    [75,80,70,65,85,75,90,80],
    [80,65,90,70,60,75,65,70],
    [65,60,70,80,65,85,60,75]
  ];
  ctx.fillStyle='#c4956a';ctx.font='bold 16px sans-serif';ctx.textAlign='center';
  ctx.fillText('세력별 군사 훈련소 시뮬레이터',W/2,28);
  ctx.fillStyle='#8a7a6a';ctx.font='11px sans-serif';
  ctx.fillText('6세력 × 8훈련 프로그램 역량 히트맵',W/2,46);
  var ox=90,oy=70,cw=60,ch=42;
  ctx.fillStyle='#8a7a6a';ctx.font='10px sans-serif';ctx.textAlign='right';
  for(var r=0;r<factions.length;r++){
    ctx.fillText(factions[r],ox-6,oy+r*ch+ch/2+3);
  }
  ctx.textAlign='center';
  for(var c=0;c<programs.length;c++){
    ctx.save();ctx.translate(ox+c*cw+cw/2,oy-8);
    ctx.fillStyle='#8a7a6a';ctx.font='9px sans-serif';
    ctx.fillText(programs[c],0,0);ctx.restore();
  }
  for(var r=0;r<factions.length;r++){
    for(var c=0;c<programs.length;c++){
      var v=data[r][c];
      var ratio=v/100;
      var red=Math.round(200*ratio),green=Math.round(80+120*(1-ratio)),blue=Math.round(60*(1-ratio));
      ctx.fillStyle='rgb('+red+','+green+','+blue+')';
      ctx.fillRect(ox+c*cw+1,oy+r*ch+1,cw-2,ch-2);
      ctx.fillStyle='#fff';ctx.font='bold 11px sans-serif';ctx.textAlign='center';
      ctx.fillText(v,ox+c*cw+cw/2,oy+r*ch+ch/2+4);
    }
  }
  ctx.strokeStyle='#3a2a1a';ctx.lineWidth=1;
  ctx.strokeRect(ox,oy,cw*programs.length,ch*factions.length);
  var legendX=ox,legendY=oy+ch*factions.length+20;
  ctx.fillStyle='#5a5a6a';ctx.font='9px sans-serif';ctx.textAlign='left';
  ctx.fillText('■ 높음(80+)  ■ 보통(50-79)  ■ 낮음(<50)',legendX,legendY);
  var best={f:'',p:'',v:0};
  for(var r=0;r<data.length;r++)for(var c=0;c<data[r].length;c++)if(data[r][c]>best.v){best.v=data[r][c];best.f=factions[r];best.p=programs[c]}
  ctx.fillStyle='#cc5544';ctx.font='10px sans-serif';ctx.textAlign='center';
  ctx.fillText('최강 훈련: '+best.f+' '+best.p+' ('+best.v+')',W/2,H-12);
}

// ===== 3. 고대 의복 염색 공방 Canvas 620x400 =====
function drawDyeCanvas(cv,idx){
  var ctx=cv.getContext('2d'),W=cv.width,H=cv.height;
  ctx.clearRect(0,0,W,H);
  var dyes=[
    {name:'쪽(인디고)',color:'#2244aa',axes:[95,80,90,70,85],desc:'가장 대표적인 청색 천연 염료'},
    {name:'홍화',color:'#cc3344',axes:[80,90,75,85,70],desc:'잇꽃에서 추출한 붉은색 고급 염료'},
    {name:'치자',color:'#ddaa22',axes:[70,60,85,90,80],desc:'치자 열매의 노란색 염료. 승복에 사용'},
    {name:'소목',color:'#881122',axes:[85,85,60,75,65],desc:'소목 나무의 진홍색 염료. 왕실 전용'},
    {name:'감즙',color:'#886633',axes:[65,50,95,95,90],desc:'풋감 즙으로 만든 갈색 서민 염료'},
    {name:'자초(지치)',color:'#7733aa',axes:[90,95,55,60,55],desc:'자주색 염료. 최고 귀족만 착용'},
    {name:'황벽',color:'#ccaa33',axes:[75,70,80,85,75],desc:'황벽나무 껍질의 황색 염료'},
    {name:'먹(묵)',color:'#222222',axes:[60,40,90,80,95],desc:'그을음과 아교로 만든 흑색 염료'},
    {name:'녹반',color:'#336644',axes:[55,65,70,65,60],desc:'녹색을 내는 광물성 염료'},
    {name:'백반(명반)',color:'#ddddcc',axes:[40,30,85,90,85],desc:'매염제로 색상 고착에 사용'}
  ];
  var labels=['색상강도','희소성','내구성','가용성','범용성'];
  var d=dyes[idx]||dyes[0];
  ctx.fillStyle='#c4956a';ctx.font='bold 16px sans-serif';ctx.textAlign='center';
  ctx.fillText(d.name,W/2,28);
  ctx.fillStyle='#8a7a6a';ctx.font='11px sans-serif';
  ctx.fillText(d.desc,W/2,48);
  ctx.fillStyle=d.color;ctx.fillRect(W/2-30,58,60,20);
  ctx.strokeStyle='#5a5a6a';ctx.strokeRect(W/2-30,58,60,20);
  var bx=60,by=100,bw=500,bh=30,gap=8;
  for(var i=0;i<labels.length;i++){
    var y=by+i*(bh+gap);
    ctx.fillStyle='#5a5a6a';ctx.font='10px sans-serif';ctx.textAlign='right';
    ctx.fillText(labels[i],bx-8,y+bh/2+3);
    ctx.fillStyle='#1a1a2a';ctx.fillRect(bx,y,bw,bh);
    var w=d.axes[i]/100*bw;
    var grd=ctx.createLinearGradient(bx,y,bx+w,y);
    grd.addColorStop(0,d.color);grd.addColorStop(1,d.color+'88');
    ctx.fillStyle=grd;ctx.fillRect(bx,y,w,bh);
    ctx.fillStyle='#fff';ctx.font='bold 11px sans-serif';ctx.textAlign='left';
    ctx.fillText(d.axes[i]+'%',bx+w+8,y+bh/2+4);
  }
  var avg=0;for(var i=0;i<d.axes.length;i++)avg+=d.axes[i];avg/=d.axes.length;
  var grade=avg>=80?'S':avg>=65?'A':avg>=50?'B':avg>=35?'C':'D';
  var gc=grade==='S'?'#FFD700':grade==='A'?'#66aa44':grade==='B'?'#4488cc':grade==='C'?'#cc8844':'#cc4444';
  ctx.fillStyle=gc;ctx.font='bold 28px sans-serif';ctx.textAlign='center';
  ctx.fillText(grade,W-50,H-40);
  ctx.fillStyle='#5a5a6a';ctx.font='9px sans-serif';
  ctx.fillText('종합 '+Math.round(avg)+'%',W-50,H-22);
  ctx.fillStyle='#3a2a4a';ctx.font='9px sans-serif';ctx.textAlign='left';
  ctx.fillText('['+(idx+1)+'/'+dyes.length+'] 클릭: 다음 염료',10,H-10);
  return dyes.length;
}

// ===== 4. 왕실 궁궐 방어체계 분석기 Canvas 620x400 =====
function drawFortCanvas(cv){
  var ctx=cv.getContext('2d'),W=cv.width,H=cv.height;
  ctx.clearRect(0,0,W,H);
  var layers=[
    {name:'외성(외곽성벽)',val:85,color:'#5577aa'},
    {name:'해자(물참호)',val:78,color:'#4488cc'},
    {name:'옹성(돌출성벽)',val:72,color:'#6688aa'},
    {name:'성문(궁문)',val:90,color:'#cc8844'},
    {name:'치성(치첩)',val:68,color:'#aa6644'},
    {name:'내성(내곽성벽)',val:88,color:'#66aa77'},
    {name:'궁궐경비대',val:95,color:'#cc5544'},
    {name:'비밀통로',val:55,color:'#8866cc'}
  ];
  ctx.fillStyle='#c4956a';ctx.font='bold 16px sans-serif';ctx.textAlign='center';
  ctx.fillText('왕실 궁궐 방어체계 분석기',W/2,28);
  ctx.fillStyle='#8a7a6a';ctx.font='11px sans-serif';
  ctx.fillText('8단계 방어 계층 — 동심원 방어 구조도',W/2,46);
  var cx=W/2,cy=220,maxR=150;
  for(var i=layers.length-1;i>=0;i--){
    var r=maxR*(i+1)/layers.length;
    var alpha=layers[i].val/100*0.6+0.1;
    ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);
    ctx.fillStyle=layers[i].color+Math.round(alpha*255).toString(16).padStart(2,'0');
    ctx.fill();
    ctx.strokeStyle=layers[i].color;ctx.lineWidth=1.5;ctx.stroke();
  }
  ctx.fillStyle='#FFD700';ctx.font='bold 12px sans-serif';ctx.textAlign='center';
  ctx.fillText('왕궁',cx,cy+4);
  var legendX=20,legendY=60;
  for(var i=0;i<layers.length;i++){
    var ly=legendY+i*22;
    ctx.fillStyle=layers[i].color;ctx.fillRect(legendX,ly,12,12);
    ctx.fillStyle='#aaa';ctx.font='10px sans-serif';ctx.textAlign='left';
    ctx.fillText(layers[i].name+' ('+layers[i].val+'%)',legendX+18,ly+10);
  }
  var total=0;for(var i=0;i<layers.length;i++)total+=layers[i].val;total/=layers.length;
  var grade=total>=80?'S':total>=65?'A':total>=50?'B':total>=35?'C':'D';
  var gc=grade==='S'?'#FFD700':grade==='A'?'#66aa44':grade==='B'?'#4488cc':grade==='C'?'#cc8844':'#cc4444';
  ctx.fillStyle=gc;ctx.font='bold 28px sans-serif';ctx.textAlign='center';
  ctx.fillText(grade,W-50,H-40);
  ctx.fillStyle='#5a5a6a';ctx.font='9px sans-serif';
  ctx.fillText('방어력 '+Math.round(total)+'%',W-50,H-22);
}

// ===== 5. 고대 의례음악 합주관 Canvas 620x400 =====
function drawRitualCanvas(cv,idx){
  var ctx=cv.getContext('2d'),W=cv.width,H=cv.height;
  ctx.clearRect(0,0,W,H);
  var instruments=[
    {name:'거문고',axes:[90,85,70,80,75,65],desc:'6현 현악기. 고구려 왕산악이 창제'},
    {name:'가야금',axes:[85,90,80,75,70,80],desc:'12현 현악기. 가야 우륵이 제작'},
    {name:'대금',axes:[75,70,90,85,80,70],desc:'대나무 횡적. 신라 만파식적 전설'},
    {name:'피리',axes:[70,65,85,80,90,75],desc:'쌍황관악기. 제천의식 필수 악기'},
    {name:'장구',axes:[80,75,60,90,85,85],desc:'모래시계형 타악기. 리듬의 핵심'},
    {name:'편종',axes:[95,80,65,70,60,60],desc:'편경과 함께 쓰이는 금속 타악기'},
    {name:'해금',axes:[65,85,75,65,80,70],desc:'2현 찰현악기. 아쟁과 비슷'},
    {name:'북(고)',axes:[60,55,50,95,90,90],desc:'전쟁·제례·축제 모든 곳의 타악기'},
    {name:'소(퉁소)',axes:[70,75,85,60,65,55],desc:'세로로 부는 관악기. 청아한 음색'},
    {name:'생황',axes:[85,90,80,55,60,50],desc:'금속 리드 관악기. 화음 연주 가능'}
  ];
  var labels=['음색','표현력','음역','리듬감','합주력','난이도'];
  var inst=instruments[idx]||instruments[0];
  ctx.fillStyle='#c4956a';ctx.font='bold 16px sans-serif';ctx.textAlign='center';
  ctx.fillText(inst.name,W/2,28);
  ctx.fillStyle='#8a7a6a';ctx.font='11px sans-serif';
  ctx.fillText(inst.desc,W/2,48);
  var cx=W/2,cy=210,R=120,n=labels.length;
  for(var ring=1;ring<=4;ring++){
    ctx.beginPath();
    for(var i=0;i<=n;i++){
      var a=-Math.PI/2+2*Math.PI/n*(i%n);
      var r=R*ring/4;
      if(i===0)ctx.moveTo(cx+r*Math.cos(a),cy+r*Math.sin(a));
      else ctx.lineTo(cx+r*Math.cos(a),cy+r*Math.sin(a));
    }
    ctx.closePath();ctx.strokeStyle='rgba(204,153,68,'+(ring===4?.3:.12)+')';ctx.stroke();
  }
  for(var i=0;i<n;i++){
    var a=-Math.PI/2+2*Math.PI/n*i;
    ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+R*Math.cos(a),cy+R*Math.sin(a));
    ctx.strokeStyle='rgba(204,153,68,.15)';ctx.stroke();
    var lx=cx+(R+22)*Math.cos(a),ly=cy+(R+22)*Math.sin(a);
    ctx.fillStyle='#8a7a6a';ctx.font='10px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(labels[i],lx,ly);
  }
  ctx.beginPath();
  for(var i=0;i<=n;i++){
    var a=-Math.PI/2+2*Math.PI/n*(i%n);
    var v=inst.axes[i%n]/100*R;
    if(i===0)ctx.moveTo(cx+v*Math.cos(a),cy+v*Math.sin(a));
    else ctx.lineTo(cx+v*Math.cos(a),cy+v*Math.sin(a));
  }
  ctx.closePath();ctx.fillStyle='rgba(204,153,68,.25)';ctx.fill();
  ctx.strokeStyle='#cc9944';ctx.lineWidth=2;ctx.stroke();
  for(var i=0;i<n;i++){
    var a=-Math.PI/2+2*Math.PI/n*i;
    var v=inst.axes[i]/100*R;
    ctx.beginPath();ctx.arc(cx+v*Math.cos(a),cy+v*Math.sin(a),4,0,Math.PI*2);
    ctx.fillStyle='#cc9944';ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=1;ctx.stroke();
  }
  var avg=0;for(var i=0;i<inst.axes.length;i++)avg+=inst.axes[i];avg/=inst.axes.length;
  var grade=avg>=80?'S':avg>=65?'A':avg>=50?'B':avg>=35?'C':'D';
  var gc=grade==='S'?'#FFD700':grade==='A'?'#66aa44':grade==='B'?'#4488cc':grade==='C'?'#cc8844':'#cc4444';
  ctx.fillStyle=gc;ctx.font='bold 28px sans-serif';ctx.textAlign='center';
  ctx.fillText(grade,W-50,H-30);
  ctx.fillStyle='#5a5a6a';ctx.font='9px sans-serif';
  ctx.fillText('연주력 '+Math.round(avg)+'%',W-50,H-12);
  ctx.fillStyle='#4a3a1a';ctx.font='9px sans-serif';ctx.textAlign='left';
  ctx.fillText('['+(idx+1)+'/'+instruments.length+'] 클릭: 다음 악기',10,H-10);
  return instruments.length;
}

// ===== 6. 전투 사기변동 시뮬레이터 Canvas 620x400 =====
function drawMoraleCanvas(cv){
  var ctx=cv.getContext('2d'),W=cv.width,H=cv.height;
  ctx.clearRect(0,0,W,H);
  ctx.fillStyle='#c4956a';ctx.font='bold 16px sans-serif';ctx.textAlign='center';
  ctx.fillText('전투 사기변동 시뮬레이터',W/2,28);
  ctx.fillStyle='#8a7a6a';ctx.font='11px sans-serif';
  ctx.fillText('12라운드 아군 vs 적군 사기 추이 시뮬레이션',W/2,46);
  var rounds=12;
  var allyM=[75,78,72,80,85,82,88,84,90,87,92,95];
  var enemyM=[80,76,78,70,65,68,62,58,55,50,48,42];
  var ox=60,oy=70,gw=520,gh=260;
  ctx.strokeStyle='#3a3a4a';ctx.lineWidth=1;
  ctx.strokeRect(ox,oy,gw,gh);
  for(var i=0;i<=4;i++){
    var y=oy+gh*i/4;
    ctx.beginPath();ctx.moveTo(ox,y);ctx.lineTo(ox+gw,y);
    ctx.strokeStyle='rgba(100,100,120,.2)';ctx.stroke();
    ctx.fillStyle='#5a5a6a';ctx.font='9px sans-serif';ctx.textAlign='right';
    ctx.fillText((100-25*i)+'',ox-6,y+3);
  }
  for(var i=0;i<rounds;i++){
    var x=ox+gw/(rounds-1)*i;
    ctx.fillStyle='#5a5a6a';ctx.font='9px sans-serif';ctx.textAlign='center';
    ctx.fillText('R'+(i+1),x,oy+gh+16);
  }
  ctx.beginPath();
  for(var i=0;i<rounds;i++){
    var x=ox+gw/(rounds-1)*i;
    var y=oy+gh-(allyM[i]/100)*gh;
    if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
  }
  ctx.strokeStyle='#44aaee';ctx.lineWidth=2.5;ctx.stroke();
  for(var i=0;i<rounds;i++){
    var x=ox+gw/(rounds-1)*i;
    var y=oy+gh-(allyM[i]/100)*gh;
    ctx.beginPath();ctx.arc(x,y,4,0,Math.PI*2);ctx.fillStyle='#44aaee';ctx.fill();
    ctx.strokeStyle='#fff';ctx.lineWidth=1;ctx.stroke();
  }
  ctx.beginPath();
  for(var i=0;i<rounds;i++){
    var x=ox+gw/(rounds-1)*i;
    var y=oy+gh-(enemyM[i]/100)*gh;
    if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
  }
  ctx.strokeStyle='#cc5544';ctx.lineWidth=2.5;ctx.stroke();
  for(var i=0;i<rounds;i++){
    var x=ox+gw/(rounds-1)*i;
    var y=oy+gh-(enemyM[i]/100)*gh;
    ctx.beginPath();ctx.arc(x,y,4,0,Math.PI*2);ctx.fillStyle='#cc5544';ctx.fill();
    ctx.strokeStyle='#fff';ctx.lineWidth=1;ctx.stroke();
  }
  ctx.fillStyle='#44aaee';ctx.font='bold 11px sans-serif';ctx.textAlign='left';
  ctx.fillText('● 아군 사기',ox+10,oy+gh+36);
  ctx.fillStyle='#cc5544';
  ctx.fillText('● 적군 사기',ox+110,oy+gh+36);
  var diff=allyM[11]-enemyM[11];
  var result=diff>30?'대승':diff>15?'승리':diff>0?'우세':diff>-15?'열세':'패배';
  var rc=diff>15?'#FFD700':diff>0?'#66aa44':diff>-15?'#cc8844':'#cc4444';
  ctx.fillStyle=rc;ctx.font='bold 16px sans-serif';ctx.textAlign='center';
  ctx.fillText('전투 결과: '+result,W/2,H-10);
}

// ===== 7. 고대 수공예 기술 도감 Canvas 620x400 =====
function drawCraftCanvas(cv,idx){
  var ctx=cv.getContext('2d'),W=cv.width,H=cv.height;
  ctx.clearRect(0,0,W,H);
  var crafts=[
    {name:'토기 제작',axes:[90,60,80,95,85,70],desc:'흙을 빚어 그릇을 만드는 원시 공예'},
    {name:'철기 단조',axes:[70,90,65,50,60,90],desc:'철을 달구어 무기와 농기구를 제작'},
    {name:'옥기 세공',axes:[85,95,90,30,40,80],desc:'비취와 옥을 깎아 장신구를 만듬'},
    {name:'직조 방직',axes:[80,65,75,85,90,60],desc:'베틀로 천을 짜는 직물 공예'},
    {name:'칠기 제작',axes:[75,85,85,40,55,75],desc:'나무에 옻칠을 하여 광택 그릇 제작'},
    {name:'금속 세공',axes:[65,90,95,35,45,85],desc:'금·은·동으로 장신구와 관을 제작'},
    {name:'목공 조각',axes:[85,70,70,80,80,65],desc:'나무를 깎아 가구·건축부재를 제작'},
    {name:'석기 제작',axes:[95,40,50,90,70,55],desc:'돌을 깨고 갈아서 도구를 만듬'},
    {name:'가죽 공예',axes:[70,55,60,75,85,50],desc:'짐승 가죽을 무두질하여 갑옷·신발 제작'},
    {name:'도자 소성',axes:[80,80,85,45,65,80],desc:'고온에서 구워 단단한 도자기를 만듬'}
  ];
  var labels=['전통성','기술난도','예술성','실용성','보급성','희소성'];
  var cr=crafts[idx]||crafts[0];
  ctx.fillStyle='#c4956a';ctx.font='bold 16px sans-serif';ctx.textAlign='center';
  ctx.fillText(cr.name,W/2,28);
  ctx.fillStyle='#8a7a6a';ctx.font='11px sans-serif';
  ctx.fillText(cr.desc,W/2,48);
  var cx=W/2,cy=210,R=120,n=labels.length;
  for(var ring=1;ring<=4;ring++){
    ctx.beginPath();
    for(var i=0;i<=n;i++){
      var a=-Math.PI/2+2*Math.PI/n*(i%n);
      var r=R*ring/4;
      if(i===0)ctx.moveTo(cx+r*Math.cos(a),cy+r*Math.sin(a));
      else ctx.lineTo(cx+r*Math.cos(a),cy+r*Math.sin(a));
    }
    ctx.closePath();ctx.strokeStyle='rgba(170,170,85,'+(ring===4?.3:.12)+')';ctx.stroke();
  }
  for(var i=0;i<n;i++){
    var a=-Math.PI/2+2*Math.PI/n*i;
    ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+R*Math.cos(a),cy+R*Math.sin(a));
    ctx.strokeStyle='rgba(170,170,85,.15)';ctx.stroke();
    var lx=cx+(R+22)*Math.cos(a),ly=cy+(R+22)*Math.sin(a);
    ctx.fillStyle='#8a7a6a';ctx.font='10px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(labels[i],lx,ly);
  }
  ctx.beginPath();
  for(var i=0;i<=n;i++){
    var a=-Math.PI/2+2*Math.PI/n*(i%n);
    var v=cr.axes[i%n]/100*R;
    if(i===0)ctx.moveTo(cx+v*Math.cos(a),cy+v*Math.sin(a));
    else ctx.lineTo(cx+v*Math.cos(a),cy+v*Math.sin(a));
  }
  ctx.closePath();ctx.fillStyle='rgba(170,170,85,.25)';ctx.fill();
  ctx.strokeStyle='#aaaa55';ctx.lineWidth=2;ctx.stroke();
  for(var i=0;i<n;i++){
    var a=-Math.PI/2+2*Math.PI/n*i;
    var v=cr.axes[i]/100*R;
    ctx.beginPath();ctx.arc(cx+v*Math.cos(a),cy+v*Math.sin(a),4,0,Math.PI*2);
    ctx.fillStyle='#aaaa55';ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=1;ctx.stroke();
  }
  var avg=0;for(var i=0;i<cr.axes.length;i++)avg+=cr.axes[i];avg/=cr.axes.length;
  var grade=avg>=80?'S':avg>=65?'A':avg>=50?'B':avg>=35?'C':'D';
  var gc=grade==='S'?'#FFD700':grade==='A'?'#66aa44':grade==='B'?'#4488cc':grade==='C'?'#cc8844':'#cc4444';
  ctx.fillStyle=gc;ctx.font='bold 28px sans-serif';ctx.textAlign='center';
  ctx.fillText(grade,W-50,H-30);
  ctx.fillStyle='#5a5a6a';ctx.font='9px sans-serif';
  ctx.fillText('장인력 '+Math.round(avg)+'%',W-50,H-12);
  ctx.fillStyle='#3a3a2a';ctx.font='9px sans-serif';ctx.textAlign='left';
  ctx.fillText('['+(idx+1)+'/'+crafts.length+'] 클릭: 다음 공예',10,H-10);
  return crafts.length;
}

// ===== 8. 종합 문명발전 지수 대시보드 Canvas 620x400 =====
function drawCivDashCanvas(cv,infoEl){
  var ctx=cv.getContext('2d'),W=cv.width,H=cv.height;
  ctx.clearRect(0,0,W,H);
  var kpis=[
    {name:'농경기술',val:78,color:'#66aa44'},
    {name:'군사력',val:85,color:'#cc5544'},
    {name:'예술문화',val:72,color:'#aa66cc'},
    {name:'외교력',val:68,color:'#4488cc'},
    {name:'기술혁신',val:80,color:'#aaaa55'},
    {name:'종교제례',val:75,color:'#cc9944'},
    {name:'교역경제',val:70,color:'#55aaaa'},
    {name:'교육수준',val:65,color:'#aa8866'}
  ];
  ctx.fillStyle='#c4956a';ctx.font='bold 16px sans-serif';ctx.textAlign='center';
  ctx.fillText('종합 문명발전 지수 대시보드',W/2,28);
  ctx.fillStyle='#8a7a6a';ctx.font='11px sans-serif';
  ctx.fillText('8대 문명 지표 반원 게이지 — 고조선 문명 수준 평가',W/2,46);
  var cols=4,rows=2;
  var gw=130,gh=100,gapX=18,gapY=16;
  var totalW=cols*gw+(cols-1)*gapX;
  var sx=(W-totalW)/2,sy=65;
  for(var i=0;i<kpis.length;i++){
    var col=i%cols,row=Math.floor(i/cols);
    var cx=sx+col*(gw+gapX)+gw/2;
    var cy=sy+row*(gh+gapY)+gh*0.65;
    var r=38;
    ctx.beginPath();ctx.arc(cx,cy,r,Math.PI,0);
    ctx.strokeStyle='#2a2a3a';ctx.lineWidth=10;ctx.stroke();
    var startA=Math.PI;
    var endA=Math.PI+Math.PI*(kpis[i].val/100);
    ctx.beginPath();ctx.arc(cx,cy,r,startA,endA);
    ctx.strokeStyle=kpis[i].color;ctx.lineWidth=10;ctx.lineCap='round';ctx.stroke();
    ctx.lineCap='butt';
    var grade=kpis[i].val>=80?'S':kpis[i].val>=65?'A':kpis[i].val>=50?'B':kpis[i].val>=35?'C':'D';
    ctx.fillStyle=kpis[i].color;ctx.font='bold 18px sans-serif';ctx.textAlign='center';
    ctx.fillText(grade,cx,cy-2);
    ctx.fillStyle='#aaa';ctx.font='9px sans-serif';
    ctx.fillText(kpis[i].val+'%',cx,cy+14);
    ctx.fillStyle='#ccc';ctx.font='10px sans-serif';
    ctx.fillText(kpis[i].name,cx,cy+r+16);
  }
  var weights=[0.15,0.15,0.1,0.1,0.15,0.1,0.15,0.1];
  var total=0;for(var i=0;i<kpis.length;i++)total+=kpis[i].val*weights[i];
  var overallGrade=total>=80?'S':total>=65?'A':total>=50?'B':total>=35?'C':'D';
  var gc=overallGrade==='S'?'#FFD700':overallGrade==='A'?'#66aa44':overallGrade==='B'?'#4488cc':overallGrade==='C'?'#cc8844':'#cc4444';
  ctx.fillStyle=gc;ctx.font='bold 32px sans-serif';ctx.textAlign='center';
  ctx.fillText(overallGrade,W/2,H-30);
  ctx.fillStyle='#8a7a6a';ctx.font='11px sans-serif';
  ctx.fillText('종합 문명지수: '+Math.round(total)+'점',W/2,H-10);
  if(infoEl){
    infoEl.textContent='가중 종합: '+Math.round(total)+'점 ('+overallGrade+'등급) — 군사력·기술혁신 강점, 교육·외교 보강 필요';
    infoEl.style.color=gc;
  }
}

// ===== Quiz v33 =====
var quiz33=[
  {q:'고대 한반도에서 쪽(인디고)을 이용한 염색의 주 색상은?',a:['청색','홍색','황색','흑색'],c:0},
  {q:'가야금을 창제한 것으로 전해지는 인물은?',a:['왕산악','우륵','박연','성충'],c:1},
  {q:'고구려의 대표적인 현악기로 6현을 가진 것은?',a:['가야금','해금','거문고','비파'],c:2},
  {q:'수전농법에서 주로 재배하는 작물은?',a:['보리','콩','벼','조'],c:2},
  {q:'고대 궁궐 방어에서 성벽 밖 물을 채운 참호를 뭐라 하는가?',a:['치성','옹성','해자','성문'],c:2},
  {q:'소목에서 추출한 염료의 색상은?',a:['노란색','진홍색','녹색','청색'],c:1},
  {q:'우경법에서 사용하는 동물은?',a:['말','소','양','돼지'],c:1},
  {q:'홍화(잇꽃)에서 추출되는 염료의 색상은?',a:['청색','붉은색','흰색','갈색'],c:1},
  {q:'성벽에서 돌출되어 적을 측면에서 공격하는 구조물은?',a:['해자','옹성','치성','성문'],c:2},
  {q:'고대에 철을 달구어 무기를 만드는 공예 기술은?',a:['토기제작','철기단조','옥기세공','목공조각'],c:1},
  {q:'제천의식에서 필수적으로 사용된 쌍황관악기는?',a:['대금','소','피리','생황'],c:2},
  {q:'감즙 염료의 원재료는?',a:['잇꽃','치자','풋감','소나무'],c:2},
  {q:'이앙법(모내기)의 핵심 과정은?',a:['직파','모판 육묘 후 이식','소를 이용한 갈이','화입 경작'],c:1},
  {q:'고대 한반도에서 자주색 염료를 내는 식물은?',a:['쪽','치자','지치(자초)','황벽'],c:2},
  {q:'편종은 어떤 재질로 만든 타악기인가?',a:['나무','돌','금속','가죽'],c:2}
];

// ===== Achievements v33 =====
var achievements33=[
  {id:'v33_farm_master',name:'농경 달인',desc:'농경기술 계보도 전체 열람',check:function(){return localStorage.getItem('v33_farm_viewed')==='1'}},
  {id:'v33_drill_viewer',name:'훈련소 참관',desc:'군사훈련소 히트맵 열람',check:function(){return localStorage.getItem('v33_drill_viewed')==='1'}},
  {id:'v33_dye_artist',name:'염색 장인',desc:'의복 염색 공방 전체 열람',check:function(){return localStorage.getItem('v33_dye_viewed')==='1'}},
  {id:'v33_fort_inspector',name:'방어 감찰관',desc:'궁궐 방어체계 분석 열람',check:function(){return localStorage.getItem('v33_fort_viewed')==='1'}},
  {id:'v33_ritual_musician',name:'의례 악사',desc:'고대 의례악기 합주관 열람',check:function(){return localStorage.getItem('v33_ritual_viewed')==='1'}},
  {id:'v33_morale_strategist',name:'사기 전략가',desc:'전투 사기변동 시뮬 열람',check:function(){return localStorage.getItem('v33_morale_viewed')==='1'}},
  {id:'v33_craft_explorer',name:'공예 탐험가',desc:'수공예 기술 도감 전체 열람',check:function(){return localStorage.getItem('v33_craft_viewed')==='1'}},
  {id:'v33_civ_analyst',name:'문명 분석가',desc:'문명발전 지수 대시보드 열람',check:function(){return localStorage.getItem('v33_civ_viewed')==='1'}},
  {id:'v33_quiz_5',name:'v33 퀴즈 5관왕',desc:'v33 퀴즈 5문제 이상 정답',check:function(){return parseInt(localStorage.getItem('v33_quiz_correct')||'0')>=5}},
  {id:'v33_quiz_10',name:'v33 퀴즈 10관왕',desc:'v33 퀴즈 10문제 이상 정답',check:function(){return parseInt(localStorage.getItem('v33_quiz_correct')||'0')>=10}},
  {id:'v33_quiz_perfect',name:'v33 퀴즈 만점',desc:'v33 퀴즈 15문제 전부 정답',check:function(){return parseInt(localStorage.getItem('v33_quiz_correct')||'0')>=15}},
  {id:'v33_complete',name:'v33 컴플리트',desc:'v33 모든 기능 열람 완료',check:function(){return localStorage.getItem('v33_farm_viewed')==='1'&&localStorage.getItem('v33_drill_viewed')==='1'&&localStorage.getItem('v33_dye_viewed')==='1'&&localStorage.getItem('v33_fort_viewed')==='1'&&localStorage.getItem('v33_ritual_viewed')==='1'&&localStorage.getItem('v33_morale_viewed')==='1'&&localStorage.getItem('v33_craft_viewed')==='1'&&localStorage.getItem('v33_civ_viewed')==='1'}}
];

function checkAchievements33(){
  achievements33.forEach(function(a){
    if(!localStorage.getItem('ach_'+a.id)&&a.check()){
      localStorage.setItem('ach_'+a.id,'1');
      toast33('🏆 '+a.name+' 달성!','#c4956a');
      sfxComplete33();
    }
  });
}

// ===== Build Panels =====
function buildPanels(){
  var panels=[
    {id:'v33-farm',title:'🌾 고대 농경기술 계보도',sub:'10종 농경기술 6축 Radar — 클릭으로 기술 순환',track:'farm',
     build:function(c){
       var wrap=document.createElement('div');wrap.className='farm-wrap';c.appendChild(wrap);
       var cv=document.createElement('canvas');cv.width=620;cv.height=400;wrap.appendChild(cv);
       var tabs=document.createElement('div');tabs.className='farm-tabs';wrap.appendChild(tabs);
       var info=document.createElement('p');info.style.cssText='font-size:11px;color:#66aa44;margin:8px 0;min-height:32px';wrap.appendChild(info);
       var cur={i:0};
       var total=drawFarmCanvas(cv,0);
       for(var i=0;i<total;i++){(function(ii){
         var b=document.createElement('button');b.className='farm-btn'+(ii===0?' active':'');
         b.textContent=['화전','관개','이앙','휴한','간작','우경','퇴비','수전','쟁기','종자'][ii];
         b.onclick=function(){cur.i=ii;drawFarmCanvas(cv,ii);sfxFarm();
           tabs.querySelectorAll('.farm-btn').forEach(function(x){x.classList.remove('active')});b.classList.add('active')};
         tabs.appendChild(b);
       })(i)}
       cv.onclick=function(){cur.i=(cur.i+1)%total;drawFarmCanvas(cv,cur.i);sfxClick33();
         var btns=tabs.querySelectorAll('.farm-btn');btns.forEach(function(x){x.classList.remove('active')});if(btns[cur.i])btns[cur.i].classList.add('active')};
     }},
    {id:'v33-drill',title:'⚔️ 세력별 군사훈련소',sub:'6세력 × 8훈련 프로그램 역량 히트맵',track:'drill',
     build:function(c){
       var wrap=document.createElement('div');wrap.className='drill-wrap';c.appendChild(wrap);
       var cv=document.createElement('canvas');cv.width=640;cv.height=400;wrap.appendChild(cv);
       drawDrillCanvas(cv);
     }},
    {id:'v33-dye',title:'🎨 고대 의복 염색 공방',sub:'10종 천연 염료 5축 Bar 분석 — 클릭으로 순환',track:'dye',
     build:function(c){
       var wrap=document.createElement('div');wrap.className='dye-wrap';c.appendChild(wrap);
       var cv=document.createElement('canvas');cv.width=620;cv.height=400;wrap.appendChild(cv);
       var tabs=document.createElement('div');tabs.className='dye-tabs';wrap.appendChild(tabs);
       var cur={i:0};
       var total=drawDyeCanvas(cv,0);
       for(var i=0;i<total;i++){(function(ii){
         var b=document.createElement('button');b.className='dye-btn'+(ii===0?' active':'');
         b.textContent=['쪽','홍화','치자','소목','감즙','자초','황벽','먹','녹반','백반'][ii];
         b.onclick=function(){cur.i=ii;drawDyeCanvas(cv,ii);sfxDye();
           tabs.querySelectorAll('.dye-btn').forEach(function(x){x.classList.remove('active')});b.classList.add('active')};
         tabs.appendChild(b);
       })(i)}
       cv.onclick=function(){cur.i=(cur.i+1)%total;drawDyeCanvas(cv,cur.i);sfxClick33();
         var btns=tabs.querySelectorAll('.dye-btn');btns.forEach(function(x){x.classList.remove('active')});if(btns[cur.i])btns[cur.i].classList.add('active')};
     }},
    {id:'v33-fort',title:'🏯 왕실 궁궐 방어체계',sub:'8단계 방어 계층 동심원 구조도',track:'fort',
     build:function(c){
       var wrap=document.createElement('div');wrap.className='fort-wrap';c.appendChild(wrap);
       var cv=document.createElement('canvas');cv.width=620;cv.height=400;wrap.appendChild(cv);
       drawFortCanvas(cv);
     }},
    {id:'v33-ritual',title:'🎵 고대 의례음악 합주관',sub:'10종 전통악기 6축 Radar — 클릭으로 순환',track:'ritual',
     build:function(c){
       var wrap=document.createElement('div');wrap.className='ritual-wrap';c.appendChild(wrap);
       var cv=document.createElement('canvas');cv.width=620;cv.height=400;wrap.appendChild(cv);
       var tabs=document.createElement('div');tabs.className='ritual-tabs';wrap.appendChild(tabs);
       var cur={i:0};
       var total=drawRitualCanvas(cv,0);
       for(var i=0;i<total;i++){(function(ii){
         var b=document.createElement('button');b.className='ritual-btn'+(ii===0?' active':'');
         b.textContent=['거문고','가야금','대금','피리','장구','편종','해금','북','소','생황'][ii];
         b.onclick=function(){cur.i=ii;drawRitualCanvas(cv,ii);sfxRitual();
           tabs.querySelectorAll('.ritual-btn').forEach(function(x){x.classList.remove('active')});b.classList.add('active')};
         tabs.appendChild(b);
       })(i)}
       cv.onclick=function(){cur.i=(cur.i+1)%total;drawRitualCanvas(cv,cur.i);sfxClick33();
         var btns=tabs.querySelectorAll('.ritual-btn');btns.forEach(function(x){x.classList.remove('active')});if(btns[cur.i])btns[cur.i].classList.add('active')};
     }},
    {id:'v33-morale',title:'📊 전투 사기변동 시뮬레이터',sub:'12라운드 아군 vs 적군 사기 추이 라인차트',track:'morale',
     build:function(c){
       var wrap=document.createElement('div');wrap.className='morale-wrap';c.appendChild(wrap);
       var cv=document.createElement('canvas');cv.width=620;cv.height=400;wrap.appendChild(cv);
       drawMoraleCanvas(cv);
     }},
    {id:'v33-craft',title:'🏺 고대 수공예 기술 도감',sub:'10종 고대 공예 6축 Radar — 클릭으로 순환',track:'craft',
     build:function(c){
       var wrap=document.createElement('div');wrap.className='craft-wrap';c.appendChild(wrap);
       var cv=document.createElement('canvas');cv.width=620;cv.height=400;wrap.appendChild(cv);
       var tabs=document.createElement('div');tabs.className='craft-tabs';wrap.appendChild(tabs);
       var cur={i:0};
       var total=drawCraftCanvas(cv,0);
       for(var i=0;i<total;i++){(function(ii){
         var b=document.createElement('button');b.className='craft-btn'+(ii===0?' active':'');
         b.textContent=['토기','철기','옥기','직조','칠기','금속','목공','석기','가죽','도자'][ii];
         b.onclick=function(){cur.i=ii;drawCraftCanvas(cv,ii);sfxCraft();
           tabs.querySelectorAll('.craft-btn').forEach(function(x){x.classList.remove('active')});b.classList.add('active')};
         tabs.appendChild(b);
       })(i)}
       cv.onclick=function(){cur.i=(cur.i+1)%total;drawCraftCanvas(cv,cur.i);sfxClick33();
         var btns=tabs.querySelectorAll('.craft-btn');btns.forEach(function(x){x.classList.remove('active')});if(btns[cur.i])btns[cur.i].classList.add('active')};
     }},
    {id:'v33-civdash',title:'🏛️ 종합 문명발전 지수',sub:'8대 문명 지표 반원 게이지 — 가중 종합 S~D 등급',track:'civ',
     build:function(c){
       var wrap=document.createElement('div');wrap.className='civdash-wrap';c.appendChild(wrap);
       var cv=document.createElement('canvas');cv.width=620;cv.height=400;wrap.appendChild(cv);
       var info=document.createElement('div');info.className='civdash-info';wrap.appendChild(info);
       drawCivDashCanvas(cv,info);
     }},
    {id:'v33-quiz33',title:'❓ 역사 퀴즈 v33',sub:'농경·염색·악기·방어·공예 15문항',track:null,
     build:function(c){
       var wrap=document.createElement('div');wrap.style.cssText='max-width:540px;margin:0 auto';c.appendChild(wrap);
       var score={correct:0,total:0,answered:[]};
       var shuffled=quiz33.slice();
       for(var i=shuffled.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var tmp=shuffled[i];shuffled[i]=shuffled[j];shuffled[j]=tmp}
       shuffled.forEach(function(q,qi){
         var qd=document.createElement('div');qd.style.cssText='background:rgba(26,20,40,.8);border:1px solid #3a3a4a;border-radius:10px;padding:14px;margin-bottom:10px';
         var qt=document.createElement('p');qt.style.cssText='color:#c4956a;font-size:13px;font-weight:700;margin-bottom:10px';qt.textContent=(qi+1)+'. '+q.q;
         qd.appendChild(qt);
         q.a.forEach(function(a,ai){
           var ab=document.createElement('button');
           ab.style.cssText='display:block;width:100%;text-align:left;padding:8px 12px;margin:4px 0;border:1px solid #3a3a4a;border-radius:6px;background:rgba(10,6,8,.6);color:#e8dcc8;font-size:12px;cursor:pointer;font-family:inherit;transition:all .2s';
           ab.textContent=a;
           ab.onmouseenter=function(){if(!score.answered[qi])ab.style.borderColor='#c4956a'};
           ab.onmouseleave=function(){if(!score.answered[qi])ab.style.borderColor='#3a3a4a'};
           ab.onclick=function(){
             if(score.answered[qi])return;
             score.answered[qi]=true;score.total++;
             var btns=qd.querySelectorAll('button');
             btns.forEach(function(b,bi){
               b.style.cursor='default';
               if(bi===q.c){b.style.borderColor='#27ae60';b.style.background='rgba(39,174,96,.15)';b.style.color='#27ae60'}
               else if(bi===ai&&ai!==q.c){b.style.borderColor='#cc4444';b.style.background='rgba(204,68,68,.15)';b.style.color='#cc4444'}
             });
             if(ai===q.c){score.correct++;sfxQuiz33();toast33('정답! ✓','#27ae60')}
             else{sfxQuizWrong33();toast33('오답 ✗','#cc4444')}
             localStorage.setItem('v33_quiz_correct',score.correct);
             checkAchievements33();
           };
           qd.appendChild(ab);
         });
         wrap.appendChild(qd);
       });
     }}
  ];

  panels.forEach(function(p){
    var panel=document.createElement('div');panel.className='v33-panel';panel.id=p.id;
    var h2=document.createElement('h2');h2.textContent=p.title;panel.appendChild(h2);
    var sub=document.createElement('p');sub.className='v33-sub';sub.textContent=p.sub;panel.appendChild(sub);
    p.build(panel);
    var cls=document.createElement('button');cls.className='v33-close';cls.textContent='닫기';
    cls.onclick=function(){panel.classList.remove('on');sfxClose33()};
    panel.appendChild(cls);
    document.body.appendChild(panel);
    if(p.track){
      var obs=new MutationObserver(function(){if(panel.classList.contains('on')){localStorage.setItem('v33_'+p.track+'_viewed','1');checkAchievements33()}});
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
    var bttns=document.querySelectorAll('button[onclick*="v32"],button[onclick*="v31"],button[onclick*="v30"]');
    if(bttns.length>0)navBar=bttns[0].parentElement;
  }
  if(navBar){
    var btns=[
      {id:'v33-farm',label:'🌾농경',color:'#66aa44'},
      {id:'v33-drill',label:'⚔️훈련',color:'#cc5544'},
      {id:'v33-dye',label:'🎨염색',color:'#aa66cc'},
      {id:'v33-fort',label:'🏯방어',color:'#5577aa'},
      {id:'v33-ritual',label:'🎵악기',color:'#cc9944'},
      {id:'v33-morale',label:'📊사기',color:'#44aaee'},
      {id:'v33-craft',label:'🏺공예',color:'#aaaa55'},
      {id:'v33-civdash',label:'🏛️문명',color:'#55aaaa'},
      {id:'v33-quiz33',label:'❓퀴즈v33',color:'#cc8844'}
    ];
    btns.forEach(function(b){
      var btn=document.createElement('button');
      btn.style.cssText='padding:4px 6px;border:1px solid '+b.color+';border-radius:4px;background:rgba(10,6,8,.8);color:'+b.color+';font-size:9px;cursor:pointer;font-family:inherit;margin:2px;white-space:nowrap';
      btn.textContent=b.label;
      btn.onclick=function(){
        var p=document.getElementById(b.id);
        if(p){p.classList.add('on');sfxNav33()}
      };
      navBar.appendChild(btn);
    });
  }
}

// --- Keyboard shortcuts ---
document.addEventListener('keydown',function(e){
  if(!e.shiftKey)return;
  var panels={
    'KeyQ':'v33-farm','KeyW':'v33-drill','KeyE':'v33-dye','KeyR':'v33-fort',
    'KeyT':'v33-ritual','KeyY':'v33-morale','KeyU':'v33-craft','KeyI':'v33-civdash','Digit9':'v33-quiz33'
  };
  var id=panels[e.code];
  if(id){
    e.preventDefault();
    var p=document.getElementById(id);
    if(p){
      if(p.classList.contains('on')){p.classList.remove('on');sfxClose33()}
      else{p.classList.add('on');sfxNav33()}
    }
  }
});

// --- URL param support ---
function checkUrlParams(){
  var params=new URLSearchParams(window.location.search);
  var openMap={
    'farmTech':'v33-farm','militaryDrill':'v33-drill','dyeWorkshop':'v33-dye',
    'fortDefense':'v33-fort','ritualMusic':'v33-ritual','battleMorale':'v33-morale',
    'craftEncyclo':'v33-craft','civIndex':'v33-civdash','quizv33':'v33-quiz33'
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
