// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="quizstarwars";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"quizstarwars",aliases:[],description:"Quiz de Star Wars: responda A, B, C ou D e some pontos",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const BANCO=[["Quem é o pai de Luke Skywalker?", ["Obi-Wan", "Darth Vader (Anakin)", "Yoda", "Palpatine"], 1], ["Qual é a arma dos Jedi?", ["Blaster", "Sabre de luz", "Arco de energia", "Lança"], 1], ["Quem treinou Luke em Dagobah?", ["Obi-Wan", "Qui-Gon", "Yoda", "Mace Windu"], 2], ["A nave de Han Solo chama-se...", ["Millennium Falcon", "X-Wing", "Star Destroyer", "Slave I"], 0], ["Quem é a princesa que lidera a Rebelião?", ["Padmé", "Leia Organa", "Rey", "Ahsoka"], 1], ["Os clones foram criados a partir de...", ["Boba Fett", "Jango Fett", "Mandalore", "Cad Bane"], 1], ["Qual planeta é a casa de Anakin e Luke?", ["Naboo", "Tatooine", "Coruscant", "Hoth"], 1], ["Quem matou Han Solo?", ["Darth Vader", "Kylo Ren", "Snoke", "Palpatine"], 1], ["O droide dourado protocolista é o...", ["R2-D2", "C-3PO", "BB-8", "K-2SO"], 1], ["A Ordem que caça Jedi após a Ordem 66 é o...", ["Império Galáctico", "Primeira Ordem", "República", "Separatistas"], 0], ["Quem é o mestre de Obi-Wan?", ["Yoda", "Qui-Gon Jinn", "Dooku", "Mace Windu"], 1], ["A Estrela da Morte foi destruída por...", ["Han Solo", "Luke Skywalker", "Leia", "Wedge"], 1], ["Qual é o nome de nascimento de Kylo Ren?", ["Ben Solo", "Anakin Solo", "Jacen Solo", "Finn"], 0], ["Os Mandalorianos seguem o lema...", ["Que a Força esteja com você", "Este é o caminho", "Faça ou não faça", "Eu sou um Jedi"], 1], ["Quem disse 'Faça ou não faça. Tentativa não há'?", ["Obi-Wan", "Yoda", "Luke", "Qui-Gon"], 1]];
  let e=estado(chat)||{atual:null,pontos:{}};
  const arg=(args[0]||'').toLowerCase();
  if(arg==='placar'){ const linhas=Object.entries(e.pontos).sort((a,b)=>b[1]-a[1]).slice(0,10).map((x,i)=>(i+1)+'º '+x[0]+' — '+x[1]+' pts');
    await responder(sock,chat,msg,'🌌 *PLACAR STAR WARS*\n'+(linhas.join('\n')||'Ninguém pontuou ainda. Manda $'+CHAVE+' pra começar!')); return; }
  if(['a','b','c','d'].includes(arg)){
    if(!e.atual){ await responder(sock,chat,msg,'Nenhuma pergunta aberta 😅 Manda $'+CHAVE+' pra sortear uma.'); return; }
    const q=BANCO[e.atual.i]; const certa='abcd'[q[2]]; const eu=nomeDe(msg);
    if(arg===certa){ e.pontos[eu]=(e.pontos[eu]||0)+10; e.atual=null; salvar(chat,e);
      await responder(sock,chat,msg,'✅ *'+eu+' acertou!* +10 pts (total '+e.pontos[eu]+')\nResposta: *'+q[1][q[2]]+'*\nManda $'+CHAVE+' pra próxima!'); }
    else { e.pontos[eu]=Math.max(0,(e.pontos[eu]||0)-3); salvar(chat,e);
      await responder(sock,chat,msg,'❌ Não foi essa, '+eu+' (-3 pts). A pergunta continua aberta pra galera!'); }
    return; }
  if(e.atual && arg!=='nova'){ const q=BANCO[e.atual.i];
    await responder(sock,chat,msg,'🌌 *QUIZ STAR WARS* (pergunta aberta)\n\n❓ '+q[0]+'\n'+q[1].map((o,i)=>'ABCD'[i]+') '+o).join('\n')+'\n\nResponda com $'+CHAVE+' a/b/c/d • $'+CHAVE+' nova troca • $'+CHAVE+' placar'); return; }
  const i=Math.floor(Math.random()*BANCO.length); e.atual={i}; salvar(chat,e); const q=BANCO[i];
  await responder(sock,chat,msg,'🌌 *QUIZ STAR WARS*\n\n❓ '+q[0]+'\n'+q[1].map((o,x)=>'ABCD'[x]+') '+o).join('\n')+'\n\nQuem acertar primeiro leva +10! Responda: $'+CHAVE+' a (ou b/c/d)');

 }};
