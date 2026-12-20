// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="quiztenis";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"quiztenis",aliases:[],description:"Quiz de tênis: responda A, B, C ou D e some pontos",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const BANCO=[["Quantos Grand Slams existem por ano?", ["3", "4", "5", "6"], 1], ["Qual Grand Slam é jogado no saibro?", ["Wimbledon", "US Open", "Roland Garros", "Australian Open"], 2], ["Wimbledon é jogado em qual piso?", ["Saibro", "Grama", "Quadra dura", "Carpete"], 1], ["Um placar de 40-40 chama-se...", ["Deuce (iguais)", "Match point", "Break", "Tie-break"], 0], ["Quem é o maior campeão de Roland Garros?", ["Federer", "Djokovic", "Rafael Nadal", "Alcaraz"], 2], ["Gustavo Kuerten, o Guga, venceu Roland Garros quantas vezes?", ["1", "2", "3", "4"], 2], ["Quantos games, no mínimo, para vencer um set normal?", ["4", "5", "6", "7"], 2], ["O saque que o adversário nem toca chama-se...", ["Ace", "Slice", "Topspin", "Kick"], 0], ["Quando quem recebe quebra o saque do adversário, é um...", ["Ace", "Break", "Deuce", "Let"], 1], ["A rede no centro tem altura aproximada de...", ["0,914 m", "1,07 m", "1,20 m", "0,80 m"], 0], ["Qual torneio fecha a temporada de Grand Slams?", ["Australian Open", "Roland Garros", "Wimbledon", "US Open"], 3], ["No tie-break comum, vence quem fizer primeiro...", ["6 pontos", "7 pontos, com 2 de vantagem", "10 pontos", "5 pontos"], 1], ["Quem foi a brasileira campeã de Wimbledon em simples, em 1960?", ["Maria Esther Bueno", "Beatriz Haddad", "Teliana Pereira", "Vanessa Menga"], 0], ["Um jogo perfeito de saque sem perder ponto é chamado de...", ["Game em branco (love game)", "Ace", "Break point", "Set point"], 0], ["A empunhadura mais comum para o forehand moderno é a...", ["Continental", "Eastern/Semi-western", "Clássica de duas mãos", "Australiana"], 1]];
  let e=estado(chat)||{atual:null,pontos:{}};
  const arg=(args[0]||'').toLowerCase();
  if(arg==='placar'){ const linhas=Object.entries(e.pontos).sort((a,b)=>b[1]-a[1]).slice(0,10).map((x,i)=>(i+1)+'º '+x[0]+' — '+x[1]+' pts');
    await responder(sock,chat,msg,'🎾 *PLACAR TÊNIS*\n'+(linhas.join('\n')||'Ninguém pontuou ainda. Manda $'+CHAVE+' pra começar!')); return; }
  if(['a','b','c','d'].includes(arg)){
    if(!e.atual){ await responder(sock,chat,msg,'Nenhuma pergunta aberta 😅 Manda $'+CHAVE+' pra sortear uma.'); return; }
    const q=BANCO[e.atual.i]; const certa='abcd'[q[2]]; const eu=nomeDe(msg);
    if(arg===certa){ e.pontos[eu]=(e.pontos[eu]||0)+10; e.atual=null; salvar(chat,e);
      await responder(sock,chat,msg,'✅ *'+eu+' acertou!* +10 pts (total '+e.pontos[eu]+')\nResposta: *'+q[1][q[2]]+'*\nManda $'+CHAVE+' pra próxima!'); }
    else { e.pontos[eu]=Math.max(0,(e.pontos[eu]||0)-3); salvar(chat,e);
      await responder(sock,chat,msg,'❌ Não foi essa, '+eu+' (-3 pts). A pergunta continua aberta pra galera!'); }
    return; }
  if(e.atual && arg!=='nova'){ const q=BANCO[e.atual.i];
    await responder(sock,chat,msg,'🎾 *QUIZ TÊNIS* (pergunta aberta)\n\n❓ '+q[0]+'\n'+q[1].map((o,i)=>'ABCD'[i]+') '+o).join('\n')+'\n\nResponda com $'+CHAVE+' a/b/c/d • $'+CHAVE+' nova troca • $'+CHAVE+' placar'); return; }
  const i=Math.floor(Math.random()*BANCO.length); e.atual={i}; salvar(chat,e); const q=BANCO[i];
  await responder(sock,chat,msg,'🎾 *QUIZ TÊNIS*\n\n❓ '+q[0]+'\n'+q[1].map((o,x)=>'ABCD'[x]+') '+o).join('\n')+'\n\nQuem acertar primeiro leva +10! Responda: $'+CHAVE+' a (ou b/c/d)');

 }};
