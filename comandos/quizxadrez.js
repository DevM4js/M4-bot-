// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="quizxadrez";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"quizxadrez",aliases:[],description:"Quiz de xadrez: responda A, B, C ou D e some pontos",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const BANCO=[["Quantas casas tem um tabuleiro de xadrez?", ["48", "56", "64", "81"], 2], ["Qual peça se move em L?", ["Bispo", "Cavalo", "Torre", "Rei"], 1], ["Qual é a peça mais forte do xadrez?", ["Rei", "Dama", "Torre", "Bispo"], 1], ["O movimento especial rei+torre chama-se...", ["En passant", "Roque", "Promoção", "Xeque"], 1], ["Quando o rei não tem saída do xeque, é...", ["Empate", "Xeque-mate", "Afogamento", "Roque"], 1], ["Um peão que chega ao outro lado pode virar...", ["Só dama", "Qualquer peça, exceto rei", "Só torre", "Nada"], 1], ["Quantos peões cada jogador tem no início?", ["6", "7", "8", "10"], 2], ["O bispo se move...", ["Na horizontal", "Na vertical", "Nas diagonais", "Em L"], 2], ["Qual abertura começa com 1.e4 e5 2.Cf3 Cc6 3.Bb5?", ["Siciliana", "Ruy López (Espanhola)", "Francesa", "Caro-Kann"], 1], ["Quem é o norueguês multicampeão mundial recente?", ["Magnus Carlsen", "Hikaru Nakamura", "Fabiano Caruana", "Viswanathan Anand"], 0], ["No xadrez, empate por rei sem movimento e sem xeque chama-se...", ["Afogamento (stalemate)", "Mate", "Roque", "Promoção"], 0], ["A captura especial de peão chama-se...", ["Roque", "En passant", "Fianchetto", "Gambito"], 1], ["Quantas peças cada lado tem no início, no total?", ["14", "15", "16", "18"], 2], ["Qual casa deve ficar à direita de cada jogador no início?", ["Casa escura", "Casa clara", "Tanto faz", "Casa do rei"], 1], ["O rating Elo mede...", ["Idade do jogador", "Força relativa do jogador", "Número de partidas", "Tempo de jogo"], 1]];
  let e=estado(chat)||{atual:null,pontos:{}};
  const arg=(args[0]||'').toLowerCase();
  if(arg==='placar'){ const linhas=Object.entries(e.pontos).sort((a,b)=>b[1]-a[1]).slice(0,10).map((x,i)=>(i+1)+'º '+x[0]+' — '+x[1]+' pts');
    await responder(sock,chat,msg,'♟️ *PLACAR XADREZ*\n'+(linhas.join('\n')||'Ninguém pontuou ainda. Manda $'+CHAVE+' pra começar!')); return; }
  if(['a','b','c','d'].includes(arg)){
    if(!e.atual){ await responder(sock,chat,msg,'Nenhuma pergunta aberta 😅 Manda $'+CHAVE+' pra sortear uma.'); return; }
    const q=BANCO[e.atual.i]; const certa='abcd'[q[2]]; const eu=nomeDe(msg);
    if(arg===certa){ e.pontos[eu]=(e.pontos[eu]||0)+10; e.atual=null; salvar(chat,e);
      await responder(sock,chat,msg,'✅ *'+eu+' acertou!* +10 pts (total '+e.pontos[eu]+')\nResposta: *'+q[1][q[2]]+'*\nManda $'+CHAVE+' pra próxima!'); }
    else { e.pontos[eu]=Math.max(0,(e.pontos[eu]||0)-3); salvar(chat,e);
      await responder(sock,chat,msg,'❌ Não foi essa, '+eu+' (-3 pts). A pergunta continua aberta pra galera!'); }
    return; }
  if(e.atual && arg!=='nova'){ const q=BANCO[e.atual.i];
    await responder(sock,chat,msg,'♟️ *QUIZ XADREZ* (pergunta aberta)\n\n❓ '+q[0]+'\n'+q[1].map((o,i)=>'ABCD'[i]+') '+o).join('\n')+'\n\nResponda com $'+CHAVE+' a/b/c/d • $'+CHAVE+' nova troca • $'+CHAVE+' placar'); return; }
  const i=Math.floor(Math.random()*BANCO.length); e.atual={i}; salvar(chat,e); const q=BANCO[i];
  await responder(sock,chat,msg,'♟️ *QUIZ XADREZ*\n\n❓ '+q[0]+'\n'+q[1].map((o,x)=>'ABCD'[x]+') '+o).join('\n')+'\n\nQuem acertar primeiro leva +10! Responda: $'+CHAVE+' a (ou b/c/d)');

 }};
