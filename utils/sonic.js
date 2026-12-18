// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $sonic: jogo do ouriço azul jogável na tela HTML do WhatsApp
// (mesma técnica do cassino/urna, utils/html.js). Personagem
// correndo, pula no toque/botão, coleta anéis, desvia dos
// espinhos e a velocidade aumenta. Roda só no celular da pessoa
// (sem callback pro bot), então é diversão pura na tela.
const { enviarHtml, nomeBot, prefixo } = require('./html');
const { responder } = require('./header');

function htmlSonic() {
  return '<!DOCTYPE html><html><head><meta charset="utf-8">' +
  '<meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=no"><style>' +
  '*{box-sizing:border-box;font-family:system-ui,Arial,sans-serif;-webkit-tap-highlight-color:transparent}' +
  'body{margin:0;background:#0b2a6b;color:#fff;padding:10px;user-select:none}' +
  '.cab{text-align:center;font-weight:900;font-size:20px;letter-spacing:1px}' +
  '.cab span{color:#ffd54a}.sub{text-align:center;font-size:12px;opacity:.85;margin:2px 0 8px}' +
  'canvas{display:block;width:100%;border-radius:14px;border:3px solid #ffd54a;background:#3aa0ff;touch-action:none}' +
  '.hud{display:flex;justify-content:space-between;font-weight:900;font-size:16px;margin:8px 2px}' +
  '.pular{display:block;width:100%;border:0;border-radius:14px;padding:18px 0;font-size:20px;font-weight:900;' +
  'background:linear-gradient(180deg,#ff5252,#c62828);color:#fff;cursor:pointer;box-shadow:0 5px 0 #7f0000}' +
  '.pular:active{transform:translateY(3px);box-shadow:0 2px 0 #7f0000}' +
  '</style></head><body>' +
  '<div class="cab">🦔 SONIC <span>' + nomeBot() + '</span> 💨</div>' +
  '<div class="sub">Toque na tela ou no botão pra PULAR • pegue os anéis ⭕ • desvie dos espinhos!</div>' +
  '<canvas id="tela" width="640" height="300"></canvas>' +
  '<div class="hud"><span>⭕ Anéis: <span id="aneis">0</span></span>' +
  '<span>🏃 <span id="dist">0</span>m</span><span>🏆 Recorde: <span id="rec">0</span>m</span></div>' +
  '<button class="pular" id="btn">⬆️ PULAR</button>' +
  '<script>' +
  'var cv=document.getElementById("tela"),cx=cv.getContext("2d");' +
  'var W=640,H=300,CHAO=252;' +
  'var jogando=false,fim=false,vel=6,dist=0,aneis=0,rec=0,quadro=0;' +
  'var s={x:90,y:CHAO,vy:0,chao:true,giro:0};' +
  'var obst=[],aneisArr=[],nuvens=[],palmeiras=[];' +
  'for(var i=0;i<6;i++)nuvens.push({x:Math.random()*W,y:20+Math.random()*70,v:.4+Math.random()*.6});' +
  'for(var j=0;j<5;j++)palmeiras.push({x:j*150+40});' +
  'function reiniciar(){vel=6;dist=0;aneis=0;obst=[];aneisArr=[];s.y=CHAO;s.vy=0;s.chao=true;jogando=true;fim=false;}' +
  'function pular(){if(fim||!jogando){reiniciar();return}' +
  'if(s.chao){s.vy=-13.5;s.chao=false}}' +
  'document.getElementById("btn").addEventListener("touchstart",function(e){e.preventDefault();pular()},{passive:false});' +
  'document.getElementById("btn").addEventListener("mousedown",pular);' +
  'cv.addEventListener("touchstart",function(e){e.preventDefault();pular()},{passive:false});' +
  'cv.addEventListener("mousedown",pular);' +
  'document.addEventListener("keydown",function(e){if(e.code==="Space"||e.code==="ArrowUp"){e.preventDefault();pular()}});' +
  'function desenhaSonic(){var x=s.x,y=s.y;cx.save();cx.translate(x,y-24);' +
  'if(!s.chao){s.giro+=.45;cx.rotate(s.giro)}' +
  // espinhos azuis
  'cx.fillStyle="#1565ff";for(var k=0;k<5;k++){cx.beginPath();' +
  'var a=Math.PI*.75+k*.42;cx.moveTo(Math.cos(a)*10,Math.sin(a)*10);' +
  'cx.lineTo(Math.cos(a+.22)*30,Math.sin(a+.22)*30-4);' +
  'cx.lineTo(Math.cos(a+.45)*10,Math.sin(a+.45)*10);cx.closePath();cx.fill()}' +
  // corpo e barriga
  'cx.beginPath();cx.arc(0,0,19,0,7);cx.fillStyle="#1565ff";cx.fill();' +
  'cx.beginPath();cx.ellipse(4,7,10,12,0,0,7);cx.fillStyle="#f7d9a8";cx.fill();' +
  // focinho e olho
  'cx.beginPath();cx.ellipse(15,2,10,7,0,0,7);cx.fillStyle="#f7d9a8";cx.fill();' +
  'cx.beginPath();cx.arc(24,0,3.4,0,7);cx.fillStyle="#111";cx.fill();' +
  'cx.beginPath();cx.ellipse(8,-9,6,9,.3,0,7);cx.fillStyle="#fff";cx.fill();' +
  'cx.beginPath();cx.arc(10,-8,3,0,7);cx.fillStyle="#111";cx.fill();' +
  // orelha
  'cx.beginPath();cx.moveTo(-6,-16);cx.lineTo(-2,-30);cx.lineTo(4,-15);cx.closePath();cx.fillStyle="#1565ff";cx.fill();' +
  'cx.restore();' +
  // pernas e tênis vermelho correndo
  'if(s.chao&&jogando){var p=Math.sin(quadro*.55)*13;' +
  'cx.strokeStyle="#1565ff";cx.lineWidth=6;cx.lineCap="round";' +
  'cx.beginPath();cx.moveTo(x-2,y-8);cx.lineTo(x-2+p,y-2);cx.stroke();' +
  'cx.beginPath();cx.moveTo(x-2,y-8);cx.lineTo(x-2-p,y-2);cx.stroke();' +
  'cx.fillStyle="#e53935";' +
  'cx.beginPath();cx.ellipse(x+3+p,y-2,11,5,0,0,7);cx.fill();' +
  'cx.beginPath();cx.ellipse(x+3-p,y-2,11,5,0,0,7);cx.fill();' +
  'cx.fillStyle="#fff";cx.fillRect(x-2+p,y-5,4,6);cx.fillRect(x-2-p,y-5,4,6);}' +
  'else{cx.fillStyle="#e53935";cx.beginPath();cx.ellipse(x+8,y-2,11,5,-.4,0,7);cx.fill();}' +
  '}' +
  'function passo(){quadro++;' +
  // céu, sol, nuvens, montanhas, palmeiras
  'var g=cx.createLinearGradient(0,0,0,H);g.addColorStop(0,"#2f9bff");g.addColorStop(.75,"#9fdcff");' +
  'cx.fillStyle=g;cx.fillRect(0,0,W,H);' +
  'cx.beginPath();cx.arc(575,48,27,0,7);cx.fillStyle="#ffe45e";cx.fill();' +
  'cx.fillStyle="rgba(255,255,255,.92)";' +
  'nuvens.forEach(function(n){if(jogando){n.x-=n.v+vel*.12;if(n.x<-70){n.x=W+40;n.y=20+Math.random()*70}}' +
  'cx.beginPath();cx.ellipse(n.x,n.y,34,14,0,0,7);cx.ellipse(n.x+24,n.y+4,26,11,0,0,7);cx.fill()});' +
  'cx.fillStyle="#7ec850";cx.beginPath();cx.moveTo(0,CHAO);' +
  'for(var m=0;m<=8;m++)cx.lineTo(m*90-((dist*2)%90),CHAO-46-((m*37)%38));' +
  'cx.lineTo(W,CHAO);cx.closePath();cx.fill();' +
  'palmeiras.forEach(function(p){if(jogando){p.x-=vel*.55;if(p.x<-50)p.x=W+50}' +
  'cx.strokeStyle="#8d5a2b";cx.lineWidth=7;cx.beginPath();cx.moveTo(p.x,CHAO);' +
  'cx.quadraticCurveTo(p.x+8,CHAO-52,p.x+20,CHAO-84);cx.stroke();' +
  'cx.strokeStyle="#1e9e4a";cx.lineWidth=5;' +
  'for(var f=0;f<5;f++){var a=-.4-f*.5;cx.beginPath();cx.moveTo(p.x+20,CHAO-84);' +
  'cx.quadraticCurveTo(p.x+20+Math.cos(a)*34,CHAO-104,p.x+20+Math.cos(a)*52,CHAO-82+Math.sin(a)*16);cx.stroke()}});' +
  // chão xadrez estilo Green Hill
  'for(var q=0;q<W/32+1;q++){var off=(dist*6)%64;' +
  'cx.fillStyle=q%2?"#c97b3d":"#a85e28";cx.fillRect(q*32-off,CHAO,32,H-CHAO);' +
  'cx.fillStyle=q%2?"#a85e28":"#c97b3d";cx.fillRect(q*32-off,CHAO+24,32,24);}' +
  'cx.fillStyle="#2fbf4f";cx.fillRect(0,CHAO-6,W,10);' +
  'cx.fillStyle="#25a244";for(var gr=0;gr<W/16+1;gr++)cx.fillRect(gr*16-((dist*6)%16),CHAO-10,7,6);' +
  'if(jogando){dist+=vel/28;vel=Math.min(13,vel+.0035);' +
  // física do pulo
  'if(!s.chao){s.y+=s.vy;s.vy+=.72;if(s.y>=CHAO){s.y=CHAO;s.vy=0;s.chao=true;s.giro=0}}' +
  // nasce obstáculo e anéis
  'if(quadro%95===0&&Math.random()<.82)obst.push({x:W+30,tipo:Math.random()<.5?"espinho":"robo"});' +
  'if(quadro%130===0){var ay=CHAO-58-Math.random()*70;' +
  'for(var r=0;r<4;r++)aneisArr.push({x:W+30+r*36,y:ay,pego:false})}' +
  'obst.forEach(function(o){o.x-=vel});obst=obst.filter(function(o){return o.x>-50});' +
  'aneisArr.forEach(function(a){a.x-=vel;' +
  'if(!a.pego&&Math.abs(a.x-s.x)<30&&Math.abs(a.y-(s.y-24))<38){a.pego=true;aneis++}});' +
  'aneisArr=aneisArr.filter(function(a){return a.x>-40&&!a.pego});' +
  // bateu?
  'for(var b=0;b<obst.length;b++){var o=obst[b];' +
  'if(Math.abs(o.x-s.x)<26&&s.y>CHAO-34){jogando=false;fim=true;' +
  'if(Math.floor(dist)>rec)rec=Math.floor(dist);break}}' +
  '}' +
  // anéis dourados girando
  'aneisArr.forEach(function(a){var esc=Math.abs(Math.sin(quadro*.12+a.x*.02))*.75+.25;' +
  'cx.save();cx.translate(a.x,a.y);cx.scale(esc,1);' +
  'cx.beginPath();cx.arc(0,0,13,0,7);cx.strokeStyle="#ffc400";cx.lineWidth=6;cx.stroke();' +
  'cx.beginPath();cx.arc(-4,-5,4,0,7);cx.fillStyle="rgba(255,255,255,.85)";cx.fill();cx.restore()});' +
  // obstáculos
  'obst.forEach(function(o){if(o.tipo==="espinho"){cx.fillStyle="#546e7a";' +
  'for(var e2=0;e2<3;e2++){cx.beginPath();cx.moveTo(o.x-16+e2*14,CHAO);' +
  'cx.lineTo(o.x-9+e2*14,CHAO-36);cx.lineTo(o.x-2+e2*14,CHAO);cx.closePath();cx.fill()}}' +
  'else{cx.fillStyle="#78909c";cx.beginPath();cx.arc(o.x,CHAO-22,19,0,7);cx.fill();' +
  'cx.fillStyle="#37474f";cx.fillRect(o.x-19,CHAO-26,38,9);' +
  'cx.fillStyle="#ff1744";cx.beginPath();cx.arc(o.x-6,CHAO-21,4,0,7);cx.arc(o.x+7,CHAO-21,4,0,7);cx.fill();' +
  'cx.fillStyle="#455a64";cx.fillRect(o.x-14,CHAO-6,28,7);}});' +
  'desenhaSonic();' +
  'document.getElementById("aneis").textContent=aneis;' +
  'document.getElementById("dist").textContent=Math.floor(dist);' +
  'document.getElementById("rec").textContent=rec;' +
  'if(!jogando){cx.fillStyle="rgba(0,20,60,.55)";cx.fillRect(0,0,W,H);' +
  'cx.fillStyle="#fff";cx.textAlign="center";cx.font="900 40px system-ui";' +
  'cx.fillText(fim?"💥 BATEU!":"🦔 SONIC",W/2,118);cx.font="700 21px system-ui";' +
  'cx.fillText(fim?("Você correu "+Math.floor(dist)+"m e pegou "+aneis+" anéis!"):"Toque pra começar a correr!",W/2,156);' +
  'cx.font="900 24px system-ui";cx.fillStyle="#ffd54a";' +
  'cx.fillText(fim?"▶️ Toque pra jogar de novo":"▶️ Toque pra jogar",W/2,198);}' +
  'requestAnimationFrame(passo);}' +
  'passo();' +
  '</script></body></html>';
}

async function cmdSonic(sock, msg) {
  const jid = msg.key.remoteJid;
  try {
    await enviarHtml(sock, jid, htmlSonic());
  } catch (err) {
    await responder(sock, jid, msg,
      '🦔💨 *SONIC*\nNão consegui abrir o jogo na tela aqui 😅\n' +
      'Tenta de novo com *' + prefixo() + 'sonic* — o ouriço azul tá esperando pra correr e pegar anéis! ⭕');
  }
}

module.exports = { cmdSonic, htmlSonic };
