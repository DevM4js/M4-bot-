// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="quizvolei";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"quizvolei",aliases:[],description:"Quiz de vôlei: responda A, B, C ou D e some pontos",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const BANCO=[["Quantos jogadores de cada time ficam em quadra no vôlei?", ["5", "6", "7", "4"], 1], ["Um set normal vai até quantos pontos (com 2 de vantagem)?", ["21", "25", "15", "30"], 1], ["O quinto set (tie-break) vai até...", ["15", "21", "25", "11"], 0], ["Quem é o jogador de camisa diferente, especialista em defesa?", ["Levantador", "Líbero", "Oposto", "Central"], 1], ["Qual fundamento inicia cada rally?", ["Bloqueio", "Saque", "Levantamento", "Manchete"], 1], ["O Brasil masculino ganhou ouro olímpico de vôlei em...", ["2004 e 2016", "2008 e 2012", "1992 e 2000", "2016 e 2020"], 0], ["Quantos toques um time pode dar antes de passar a bola (sem contar bloqueio)?", ["2", "3", "4", "5"], 1], ["A altura da rede masculina é de aproximadamente...", ["2,24 m", "2,43 m", "2,60 m", "2,10 m"], 1], ["A altura da rede feminina é de aproximadamente...", ["2,24 m", "2,43 m", "2,35 m", "2,05 m"], 0], ["No vôlei de praia, quantos jogadores por time?", ["2", "3", "4", "6"], 0], ["Quem distribui as bolas para os atacantes?", ["Líbero", "Levantador", "Oposto", "Ponteiro"], 1], ["O rodízio acontece quando...", ["O time perde o saque e recupera", "A cada set", "A cada ponto", "Só no tie-break"], 0], ["Qual país é a terra natal do vôlei?", ["Brasil", "Itália", "Estados Unidos", "Japão"], 2], ["O ataque forte de cima para baixo chama-se...", ["Largada", "Cortada", "Manchete", "Saque flutuante"], 1], ["Quantos sets precisa vencer para ganhar a partida?", ["2", "3", "4", "5"], 1]];
  let e=estado(chat)||{atual:null,pontos:{}};
  const arg=(args[0]||'').toLowerCase();
  if(arg==='placar'){ const linhas=Object.entries(e.pontos).sort((a,b)=>b[1]-a[1]).slice(0,10).map((x,i)=>(i+1)+'º '+x[0]+' — '+x[1]+' pts');
    await responder(sock,chat,msg,'🏐 *PLACAR VÔLEI*\n'+(linhas.join('\n')||'Ninguém pontuou ainda. Manda $'+CHAVE+' pra começar!')); return; }
  if(['a','b','c','d'].includes(arg)){
    if(!e.atual){ await responder(sock,chat,msg,'Nenhuma pergunta aberta 😅 Manda $'+CHAVE+' pra sortear uma.'); return; }
    const q=BANCO[e.atual.i]; const certa='abcd'[q[2]]; const eu=nomeDe(msg);
    if(arg===certa){ e.pontos[eu]=(e.pontos[eu]||0)+10; e.atual=null; salvar(chat,e);
      await responder(sock,chat,msg,'✅ *'+eu+' acertou!* +10 pts (total '+e.pontos[eu]+')\nResposta: *'+q[1][q[2]]+'*\nManda $'+CHAVE+' pra próxima!'); }
    else { e.pontos[eu]=Math.max(0,(e.pontos[eu]||0)-3); salvar(chat,e);
      await responder(sock,chat,msg,'❌ Não foi essa, '+eu+' (-3 pts). A pergunta continua aberta pra galera!'); }
    return; }
  if(e.atual && arg!=='nova'){ const q=BANCO[e.atual.i];
    await responder(sock,chat,msg,'🏐 *QUIZ VÔLEI* (pergunta aberta)\n\n❓ '+q[0]+'\n'+q[1].map((o,i)=>'ABCD'[i]+') '+o).join('\n')+'\n\nResponda com $'+CHAVE+' a/b/c/d • $'+CHAVE+' nova troca • $'+CHAVE+' placar'); return; }
  const i=Math.floor(Math.random()*BANCO.length); e.atual={i}; salvar(chat,e); const q=BANCO[i];
  await responder(sock,chat,msg,'🏐 *QUIZ VÔLEI*\n\n❓ '+q[0]+'\n'+q[1].map((o,x)=>'ABCD'[x]+') '+o).join('\n')+'\n\nQuem acertar primeiro leva +10! Responda: $'+CHAVE+' a (ou b/c/d)');

 }};
