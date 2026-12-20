// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="quizroblox";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"quizroblox",aliases:[],description:"Quiz de Roblox: responda A, B, C ou D e some pontos",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const BANCO=[["Qual é a moeda virtual do Roblox?", ["V-Bucks", "Robux", "Minecoins", "Gemas"], 1], ["Em que ano o Roblox foi lançado oficialmente?", ["2004", "2006", "2010", "2012"], 1], ["Quem são os criadores do Roblox?", ["David Baszucki e Erik Cassel", "Notch", "Tim Sweeney", "Gabe Newell"], 0], ["Como se chama a ferramenta de criar jogos no Roblox?", ["Roblox Studio", "Unity", "Unreal", "Godot"], 0], ["Qual jogo de Roblox é de adotar e cuidar de pets?", ["Blox Fruits", "Adopt Me!", "Brookhaven", "Tower of Hell"], 1], ["Brookhaven RP é um jogo de...", ["Corrida", "Interpretação de papéis (roleplay) em cidade", "Tiro", "Obby"], 1], ["O que significa 'obby' no Roblox?", ["Jogo de obstáculos", "Jogo de tiro", "Simulador", "Jogo de terror"], 0], ["Blox Fruits é inspirado em qual anime?", ["Naruto", "One Piece", "Dragon Ball", "Bleach"], 1], ["Qual item clássico deixa o avatar com cabeça de...", ["Dominus", "Noob", "Bacon", "Guest"], 0], ["O avatar padrão antigo, amarelo e azul, é chamado de...", ["Bacon", "Noob", "Guest", "Builder"], 1], ["Como se chama o programa de troca de Robux por dinheiro real para criadores?", ["DevEx", "Premium Payouts", "Creator Hub", "Roblox Talent"], 0], ["Qual linguagem é usada para programar no Roblox?", ["Python", "Lua (Luau)", "Java", "C#"], 1], ["Doors é um jogo de Roblox de qual gênero?", ["Terror", "Corrida", "Simulador de pet", "Tycoon"], 0], ["O que é um 'tycoon' no Roblox?", ["Jogo de construir e expandir um império", "Jogo de terror", "Jogo de dança", "Jogo de xadrez"], 0], ["Qual destes é um evento oficial antigo do Roblox?", ["Egg Hunt", "Copa Roblox", "Roblox Games", "Winter Fest"], 0]];
  let e=estado(chat)||{atual:null,pontos:{}};
  const arg=(args[0]||'').toLowerCase();
  if(arg==='placar'){ const linhas=Object.entries(e.pontos).sort((a,b)=>b[1]-a[1]).slice(0,10).map((x,i)=>(i+1)+'º '+x[0]+' — '+x[1]+' pts');
    await responder(sock,chat,msg,'🧱 *PLACAR ROBLOX*\n'+(linhas.join('\n')||'Ninguém pontuou ainda. Manda $'+CHAVE+' pra começar!')); return; }
  if(['a','b','c','d'].includes(arg)){
    if(!e.atual){ await responder(sock,chat,msg,'Nenhuma pergunta aberta 😅 Manda $'+CHAVE+' pra sortear uma.'); return; }
    const q=BANCO[e.atual.i]; const certa='abcd'[q[2]]; const eu=nomeDe(msg);
    if(arg===certa){ e.pontos[eu]=(e.pontos[eu]||0)+10; e.atual=null; salvar(chat,e);
      await responder(sock,chat,msg,'✅ *'+eu+' acertou!* +10 pts (total '+e.pontos[eu]+')\nResposta: *'+q[1][q[2]]+'*\nManda $'+CHAVE+' pra próxima!'); }
    else { e.pontos[eu]=Math.max(0,(e.pontos[eu]||0)-3); salvar(chat,e);
      await responder(sock,chat,msg,'❌ Não foi essa, '+eu+' (-3 pts). A pergunta continua aberta pra galera!'); }
    return; }
  if(e.atual && arg!=='nova'){ const q=BANCO[e.atual.i];
    await responder(sock,chat,msg,'🧱 *QUIZ ROBLOX* (pergunta aberta)\n\n❓ '+q[0]+'\n'+q[1].map((o,i)=>'ABCD'[i]+') '+o).join('\n')+'\n\nResponda com $'+CHAVE+' a/b/c/d • $'+CHAVE+' nova troca • $'+CHAVE+' placar'); return; }
  const i=Math.floor(Math.random()*BANCO.length); e.atual={i}; salvar(chat,e); const q=BANCO[i];
  await responder(sock,chat,msg,'🧱 *QUIZ ROBLOX*\n\n❓ '+q[0]+'\n'+q[1].map((o,x)=>'ABCD'[x]+') '+o).join('\n')+'\n\nQuem acertar primeiro leva +10! Responda: $'+CHAVE+' a (ou b/c/d)');

 }};
