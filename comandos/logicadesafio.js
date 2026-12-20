// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="logicadesafio";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"logicadesafio",aliases:[],description:"Desafio de lógica",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const BANCO=[["Se 3 gatos pegam 3 ratos em 3 minutos, 100 gatos pegam 100 ratos em quantos minutos?", "3", "Cada gato pega o seu"], ["Um pai tem 4 filhas e cada filha tem um irmão. Quantos filhos ele tem no total?", "5", "O irmão é o mesmo"], ["Qual número completa: 2, 4, 8, 16, ?", "32", "Dobra sempre"], ["Se ontem foi amanhã, hoje seria sexta. Que dia é hoje?", "quarta", "Pense com calma: hoje é quarta"], ["Um tijolo pesa 1 kg mais meio tijolo. Quanto pesa um tijolo? (em kg)", "2", "x = 1 + x/2"], ["Quantos meses têm 28 dias?", "12", "Todos têm pelo menos 28"], ["Um trem elétrico vai para o norte. Para onde vai a fumaça?", "não tem fumaça", "É elétrico!"], ["Se você tem 2 maçãs e tira 2 de 3 maçãs, com quantas fica?", "2", "As que você tirou"], ["Qual letra completa: D, R, M, F, S, L, ? (notas musicais)", "si", "Dó ré mi fá sol lá si"], ["Um fazendeiro tem 17 ovelhas e todas menos 9 morrem. Quantas sobram?", "9", "Todas menos 9"], ["Se 5 máquinas fazem 5 peças em 5 minutos, 100 máquinas fazem 100 peças em quantos minutos?", "5", "Cada máquina faz 1 em 5 min"], ["O que pesa mais: 1 kg de ferro ou 1 kg de algodão?", "igual", "1 kg é 1 kg"], ["Quantos lados tem um círculo?", "2", "Dentro e fora"], ["Um médico te dá 3 comprimidos para tomar de meia em meia hora. Em quanto tempo acaba? (minutos)", "60", "0, 30 e 60"], ["Se um avião cai na fronteira, onde enterram os sobreviventes?", "não enterram sobreviventes", "Sobrevivente está vivo"]];
  let e=estado(chat)||{atual:null,pontos:{}};
  const texto=args.join(' ').trim(); const arg=norm(texto);
  if(arg==='placar'){ const l=Object.entries(e.pontos).sort((a,b)=>b[1]-a[1]).slice(0,10).map((x,i)=>(i+1)+'º '+x[0]+' — '+x[1]+' pts');
    await responder(sock,chat,msg,'🏆 *PLACAR 🧩 *LÓGICA**\n'+(l.join('\n')||'Ninguém pontuou ainda!')); return; }
  if(arg==='dica'){ if(!e.atual){await responder(sock,chat,msg,'Nenhuma rodada aberta. Manda $'+CHAVE+' pra começar!');return;}
    await responder(sock,chat,msg,'💡 Dica: '+BANCO[e.atual.i][2]); return; }
  if(arg==='desistir'){ if(!e.atual){await responder(sock,chat,msg,'Nenhuma rodada aberta.');return;}
    const r=BANCO[e.atual.i][1]; e.atual=null; salvar(chat,e);
    await responder(sock,chat,msg,'🏳️ Rodada encerrada! A resposta era: *'+r+'*\nManda $'+CHAVE+' pra outra.'); return; }
  if(texto && e.atual){
    const item=BANCO[e.atual.i];
    if(arg===norm(item[1])){ const eu=nomeDe(msg); e.pontos[eu]=(e.pontos[eu]||0)+10; e.atual=null; salvar(chat,e);
      await responder(sock,chat,msg,'🎉 *'+eu+' acertou!* Era *'+item[1]+'* (+10 pts, total '+e.pontos[eu]+')\nManda $'+CHAVE+' pra próxima rodada!'); }
    else await responder(sock,chat,msg,'❌ Não é isso... tenta de novo! ($'+CHAVE+' dica se travar)');
    return; }
  if(e.atual && !texto){ const item=BANCO[e.atual.i];
    await responder(sock,chat,msg,'🧩 *LÓGICA*\n\n'+item[0]+'\n\nPense bem e responda curto.\nResponda: $'+CHAVE+' <sua resposta> • $'+CHAVE+' dica • $'+CHAVE+' desistir • $'+CHAVE+' placar'); return; }
  const i=Math.floor(Math.random()*BANCO.length); e.atual={i}; salvar(chat,e);
  await responder(sock,chat,msg,'🧩 *LÓGICA*\n\n'+BANCO[i][0]+'\n\nPense bem e responda curto.\nResponda: $'+CHAVE+' <sua resposta> • $'+CHAVE+' dica • $'+CHAVE+' desistir');

 }};
