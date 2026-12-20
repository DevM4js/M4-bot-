// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="quizfortnite";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"quizfortnite",aliases:[],description:"Quiz de Fortnite: responda A, B, C ou D e some pontos",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const BANCO=[["Qual é a moeda do Fortnite?", ["Robux", "V-Bucks", "Minecoins", "Créditos"], 1], ["Quantos jogadores entram numa partida clássica de Battle Royale?", ["50", "100", "64", "150"], 1], ["O que fecha e força os jogadores a se encontrarem?", ["A tempestade (storm)", "O mapa", "A zona de loot", "O ônibus"], 0], ["Como os jogadores chegam à ilha?", ["De avião", "No Ônibus de Batalha", "De barco", "Teleportando"], 1], ["Qual recurso diferencia o Fortnite de outros battle royales?", ["Construir estruturas", "Nadar", "Dirigir", "Voar"], 0], ["A picareta serve para...", ["Coletar materiais", "Curar", "Voar", "Reparar armas"], 0], ["Quais são os três materiais de construção clássicos?", ["Madeira, pedra e metal", "Areia, vidro e ferro", "Ouro, prata e bronze", "Gelo, fogo e terra"], 0], ["O modo sem construção chama-se...", ["Zero Build (Construção Zero)", "Arena", "Criativo", "Salve o Mundo"], 0], ["Quem desenvolve o Fortnite?", ["Valve", "Epic Games", "Ubisoft", "EA"], 1], ["O Passe de Batalha dura...", ["Uma temporada", "Um ano", "Uma semana", "Para sempre"], 0], ["Qual item cura vida e escudo ao mesmo tempo, aos poucos?", ["Medkit", "Chug Jug (Gole Gole)", "Bandagem", "Poção de escudo"], 1], ["A raridade dourada das armas é chamada de...", ["Épica", "Lendária", "Rara", "Mítica"], 1], ["Em que ano o Fortnite Battle Royale foi lançado?", ["2015", "2017", "2019", "2020"], 1], ["O modo de criar mapas próprios chama-se...", ["Criativo", "Arena", "Torneio", "Duplas"], 0], ["Qual é o nome do modo cooperativo original do Fortnite?", ["Salve o Mundo", "Battle Royale", "Festival", "LEGO Fortnite"], 0]];
  let e=estado(chat)||{atual:null,pontos:{}};
  const arg=(args[0]||'').toLowerCase();
  if(arg==='placar'){ const linhas=Object.entries(e.pontos).sort((a,b)=>b[1]-a[1]).slice(0,10).map((x,i)=>(i+1)+'º '+x[0]+' — '+x[1]+' pts');
    await responder(sock,chat,msg,'🪂 *PLACAR FORTNITE*\n'+(linhas.join('\n')||'Ninguém pontuou ainda. Manda $'+CHAVE+' pra começar!')); return; }
  if(['a','b','c','d'].includes(arg)){
    if(!e.atual){ await responder(sock,chat,msg,'Nenhuma pergunta aberta 😅 Manda $'+CHAVE+' pra sortear uma.'); return; }
    const q=BANCO[e.atual.i]; const certa='abcd'[q[2]]; const eu=nomeDe(msg);
    if(arg===certa){ e.pontos[eu]=(e.pontos[eu]||0)+10; e.atual=null; salvar(chat,e);
      await responder(sock,chat,msg,'✅ *'+eu+' acertou!* +10 pts (total '+e.pontos[eu]+')\nResposta: *'+q[1][q[2]]+'*\nManda $'+CHAVE+' pra próxima!'); }
    else { e.pontos[eu]=Math.max(0,(e.pontos[eu]||0)-3); salvar(chat,e);
      await responder(sock,chat,msg,'❌ Não foi essa, '+eu+' (-3 pts). A pergunta continua aberta pra galera!'); }
    return; }
  if(e.atual && arg!=='nova'){ const q=BANCO[e.atual.i];
    await responder(sock,chat,msg,'🪂 *QUIZ FORTNITE* (pergunta aberta)\n\n❓ '+q[0]+'\n'+q[1].map((o,i)=>'ABCD'[i]+') '+o).join('\n')+'\n\nResponda com $'+CHAVE+' a/b/c/d • $'+CHAVE+' nova troca • $'+CHAVE+' placar'); return; }
  const i=Math.floor(Math.random()*BANCO.length); e.atual={i}; salvar(chat,e); const q=BANCO[i];
  await responder(sock,chat,msg,'🪂 *QUIZ FORTNITE*\n\n❓ '+q[0]+'\n'+q[1].map((o,x)=>'ABCD'[x]+') '+o).join('\n')+'\n\nQuem acertar primeiro leva +10! Responda: $'+CHAVE+' a (ou b/c/d)');

 }};
