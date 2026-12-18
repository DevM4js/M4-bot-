// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $geometrydash: jogo do cubo jogável na tela HTML do WhatsApp
// (mesma técnica do $sonic/cassino/urna, utils/html.js). Cubo
// correndo e girando, pula no toque/botão, desvia dos espinhos
// e dos blocos, velocidade aumenta e guarda o recorde na tela.
// Roda só no celular da pessoa (sem callback pro bot).
const { enviarHtml, nomeBot, prefixo } = require('./html');
const { responder } = require('./header');

function htmlGeometryDash() {
  return '<!DOCTYPE html><html><head><meta charset="utf-8">' +
  '<meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=no"><style>' +
  '*{box-sizing:border-box;font-family:system-ui,Arial,sans-serif;-webkit-tap-highlight-color:transparent}' +
  'body{margin:0;background:#0a0a2e;color:#fff;padding:10px;user-select:none}' +
  '.cab{text-align:center;font-weight:900;font-size:20px;letter-spacing:1px}' +
  '.cab span{color:#00e5ff}.sub{text-align:center;font-size:12px;opacity:.85;margin:2px 0 8px}' +
  'canvas{display:block;width:100%;border-radius:14px;border:3px solid #00e5ff;background:#10104a;touch-action:none}' +
  '.hud{display:flex;justify-content:space-between;font-weight:900;font-size:16px;margin:8px 2px}' +
  '.pular{display:block;width:100%;border:0;border-radius:14px;padding:18px 0;font-size:20px;font-weight:900;' +
  'background:linear-gradient(180deg,#00e5ff,#0091ea);color:#fff;cursor:pointer;box-shadow:0 5px 0 #01579b}' +
  '.pular:active{transform:translateY(3px);box-shadow:0 2px 0 #01579b}' +
  '</style></head><body>' +
  '<div class="cab">🟦 GEOMETRY DASH <span>' + nomeBot() + '</span> 🔺</div>' +
  '<div class="sub">Toque na tela ou no botão pra PULAR • desvie dos espinhos e dos blocos!</div>' +
  '<canvas id="tela" width="640" height="300"></canvas>' +
  '<div class="hud"><span>🏃 <span id="dist">0</span>m</span>' +
  '<span>💀 Mortes: <span id="mortes">0</span></span><span>🏆 Recorde: <span id="rec">0</span>m</span></div>' +
  '<button class="pular" id="btn">⬆️ PULAR</button>' +
  '<script>' +
  'var cv=document.getElementById("tela"),cx=cv.getContext("2d");' +
  'var W=640,H=300,CHAO=252,TAM=34;' +
  'var jogando=false,fim=false,vel=6.5,dist=0,rec=0,mortes=0,quadro=0,proximo=70;' +
  'var c={x:100,y:CHAO,vy:0,chao:true,giro:0};' +
  'var obst=[],estrelas=[];' +
  'for(var i=0;i<50;i++)estrelas.push({x:Math.random()*W,y:Math.random()*200,r:Math.random()*1.8+.6});' +
  'function reiniciar(){vel=6.5;dist=0;obst=[];proximo=70;c.y=CHAO;c.vy=0;c.chao=true;c.giro=0;jogando=true;fim=false;}' +
  'function pular(){if(fim||!jogando){reiniciar();return}' +
  'if(c.chao){c.vy=-13.8;c.chao=false}}' +
  'document.getElementById("btn").addEventListener("touchstart",function(e){e.preventDefault();pular()},{passive:false});' +
  'document.getElementById("btn").addEventListener("mousedown",pular);' +
  'cv.addEventListener("touchstart",function(e){e.preventDefault();pular()},{passive:false});' +
  'cv.addEventListener("mousedown",pular);' +
  'document.addEventListener("keydown",function(e){if(e.code==="Space"||e.code==="ArrowUp"){e.preventDefault();pular()}});' +
  'function nasce(){var tipo=Math.random();' +
  'if(tipo<.55)obst.push({tipo:"espinho",x:W+40,n:1+Math.floor(Math.random()*3)});' +
  'else if(tipo<.8)obst.push({tipo:"bloco",x:W+40,n:1});' +
  'else obst.push({tipo:"blocoEspinho",x:W+40,n:1});' +
  'proximo=52+Math.random()*55;}' +
  'function bateu(o){var esq=c.x-TAM/2+5,dir=c.x+TAM/2-5,topo=c.y-TAM,base=c.y;' +
  'if(o.tipo==="espinho"){var w=o.n*30;return dir>o.x+6&&esq<o.x+w-6&&base>CHAO-26}' +
  'if(o.tipo==="bloco"){return dir>o.x&&esq<o.x+38&&base>CHAO-38&&topo<CHAO}' +
  'return dir>o.x&&esq<o.x+38&&base>CHAO-70&&topo<CHAO}' +
  'function desenhaCubo(){cx.save();cx.translate(c.x,c.y-TAM/2);cx.rotate(c.giro);' +
  'cx.fillStyle="#ffea00";cx.strokeStyle="#111";cx.lineWidth=3;' +
  'cx.beginPath();cx.rect(-TAM/2,-TAM/2,TAM,TAM);cx.fill();cx.stroke();' +
  'cx.fillStyle="#00e5ff";cx.fillRect(-TAM/2+6,-TAM/2+6,TAM-12,TAM-12);' +
  'cx.fillStyle="#fff";cx.fillRect(-11,-11,9,9);cx.fillRect(3,-11,9,9);' +
  'cx.fillStyle="#111";cx.fillRect(-8,-8,4,4);cx.fillRect(6,-8,4,4);' +
  'cx.fillRect(-8,5,17,4);cx.restore();}' +
  'function passo(){quadro++;' +
  'var fundo=cx.createLinearGradient(0,0,0,H);fundo.addColorStop(0,"#14145e");fundo.addColorStop(1,"#05051f");' +
  'cx.fillStyle=fundo;cx.fillRect(0,0,W,H);' +
  'cx.fillStyle="#fff";estrelas.forEach(function(e){e.x-=jogando?vel*.25:.3;if(e.x<0){e.x=W;e.y=Math.random()*200}' +
  'cx.globalAlpha=.75;cx.beginPath();cx.arc(e.x,e.y,e.r,0,7);cx.fill()});cx.globalAlpha=1;' +
  'cx.strokeStyle="rgba(0,229,255,.28)";cx.lineWidth=1;' +
  'for(var gx=-((quadro*(jogando?vel:1))%48);gx<W;gx+=48){cx.beginPath();cx.moveTo(gx,CHAO);cx.lineTo(gx-26,H);cx.stroke()}' +
  'cx.fillStyle="#0d0d3d";cx.fillRect(0,CHAO,W,H-CHAO);' +
  'cx.fillStyle="#00e5ff";cx.fillRect(0,CHAO,W,4);' +
  'if(jogando){dist+=vel/28;vel=Math.min(12.5,vel+.004);' +
  'if(--proximo<=0)nasce();' +
  'c.vy+=.85;c.y+=c.vy;' +
  'if(c.y>=CHAO){c.y=CHAO;c.vy=0;c.chao=true;c.giro=Math.round(c.giro/(Math.PI/2))*(Math.PI/2)}' +
  'else{c.chao=false;c.giro+=.13}' +
  'obst.forEach(function(o){o.x-=vel});' +
  'obst=obst.filter(function(o){return o.x>-160});' +
  'for(var i2=0;i2<obst.length;i2++){if(bateu(obst[i2])){jogando=false;fim=true;mortes++;' +
  'if(Math.floor(dist)>rec)rec=Math.floor(dist);break}}}' +
  'obst.forEach(function(o){' +
  'if(o.tipo==="espinho"){for(var e2=0;e2<o.n;e2++){cx.fillStyle="#eceff1";cx.strokeStyle="#111";cx.lineWidth=2;' +
  'cx.beginPath();cx.moveTo(o.x+e2*30,CHAO);cx.lineTo(o.x+15+e2*30,CHAO-38);cx.lineTo(o.x+30+e2*30,CHAO);' +
  'cx.closePath();cx.fill();cx.stroke()}}' +
  'else{cx.fillStyle="#263238";cx.strokeStyle="#00e5ff";cx.lineWidth=3;' +
  'cx.fillRect(o.x,CHAO-38,38,38);cx.strokeRect(o.x,CHAO-38,38,38);' +
  'if(o.tipo==="blocoEspinho"){cx.fillStyle="#eceff1";cx.strokeStyle="#111";cx.lineWidth=2;' +
  'cx.beginPath();cx.moveTo(o.x+4,CHAO-38);cx.lineTo(o.x+19,CHAO-72);cx.lineTo(o.x+34,CHAO-38);' +
  'cx.closePath();cx.fill();cx.stroke()}}});' +
  'desenhaCubo();' +
  'document.getElementById("dist").textContent=Math.floor(dist);' +
  'document.getElementById("mortes").textContent=mortes;' +
  'document.getElementById("rec").textContent=rec;' +
  'if(!jogando){cx.fillStyle="rgba(0,0,30,.6)";cx.fillRect(0,0,W,H);' +
  'cx.fillStyle="#fff";cx.textAlign="center";cx.font="900 40px system-ui";' +
  'cx.fillText(fim?"💥 BATEU!":"🟦 GEOMETRY DASH",W/2,118);cx.font="700 21px system-ui";' +
  'cx.fillText(fim?("Você correu "+Math.floor(dist)+"m • Recorde: "+rec+"m"):"Toque pra começar a correr!",W/2,156);' +
  'cx.font="900 24px system-ui";cx.fillStyle="#00e5ff";' +
  'cx.fillText(fim?"▶️ Toque pra tentar de novo":"▶️ Toque pra jogar",W/2,198);}' +
  'requestAnimationFrame(passo);}' +
  'passo();' +
  '</script></body></html>';
}

async function cmdGeometryDash(sock, msg) {
  const jid = msg.key.remoteJid;
  try {
    await enviarHtml(sock, jid, htmlGeometryDash());
  } catch (err) {
    await responder(sock, jid, msg,
      '🟦🔺 *GEOMETRY DASH*\nNão consegui abrir o jogo na tela aqui 😅\n' +
      'Tenta de novo com *' + prefixo() + 'geometrydash* — o cubo tá esperando pra pular os espinhos!');
  }
}

module.exports = { cmdGeometryDash, htmlGeometryDash };
