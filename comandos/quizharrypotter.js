// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="quizharrypotter";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"quizharrypotter",aliases:[],description:"Quiz de Harry Potter: responda A, B, C ou D e some pontos",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const BANCO=[["Qual é a casa de Harry em Hogwarts?", ["Sonserina", "Grifinória", "Corvinal", "Lufa-Lufa"], 1], ["Quem é o diretor de Hogwarts na maior parte da saga?", ["Snape", "Dumbledore", "McGonagall", "Hagrid"], 1], ["Qual é o nome da coruja de Harry?", ["Edwiges", "Fawkes", "Pigwidgeon", "Errol"], 0], ["Quem ensina Poções no começo da saga?", ["Lupin", "Snape", "Lockhart", "Quirrell"], 1], ["Qual objeto Harry usa para voar no quadribol?", ["Tapete", "Vassoura Nimbus 2000", "Hipogrifo", "Carro voador"], 1], ["Quem é o padrinho de Harry?", ["Remus Lupin", "Sirius Black", "Arthur Weasley", "Olho-Tonto Moody"], 1], ["Qual feitiço desarma o oponente?", ["Expelliarmus", "Lumos", "Accio", "Wingardium Leviosa"], 0], ["O que é uma Horcrux?", ["Uma poção", "Objeto com fragmento da alma", "Um feitiço", "Uma criatura"], 1], ["Quem matou Dumbledore?", ["Voldemort", "Bellatrix", "Snape", "Draco"], 2], ["Qual é o nome da plataforma do trem para Hogwarts?", ["9 3/4", "10", "7 1/2", "8"], 0], ["Hermione é filha de...", ["Bruxos", "Trouxas (dentistas)", "Um bruxo e uma trouxa", "Squibs"], 1], ["Qual criatura guarda a Pedra Filosofal no alçapão?", ["Fofo, cão de três cabeças", "Basilisco", "Dragão", "Acromântula"], 0], ["Quem é o dono da varinha das varinhas no fim?", ["Voldemort", "Harry", "Dumbledore", "Draco"], 1], ["O mapa que mostra todos em Hogwarts é o...", ["Mapa do Maroto", "Diário de Riddle", "Espelho de Ojesed", "Pensieve"], 0], ["Qual casa valoriza astúcia e ambição?", ["Grifinória", "Corvinal", "Sonserina", "Lufa-Lufa"], 2]];
  let e=estado(chat)||{atual:null,pontos:{}};
  const arg=(args[0]||'').toLowerCase();
  if(arg==='placar'){ const linhas=Object.entries(e.pontos).sort((a,b)=>b[1]-a[1]).slice(0,10).map((x,i)=>(i+1)+'º '+x[0]+' — '+x[1]+' pts');
    await responder(sock,chat,msg,'🪄 *PLACAR HARRY POTTER*\n'+(linhas.join('\n')||'Ninguém pontuou ainda. Manda $'+CHAVE+' pra começar!')); return; }
  if(['a','b','c','d'].includes(arg)){
    if(!e.atual){ await responder(sock,chat,msg,'Nenhuma pergunta aberta 😅 Manda $'+CHAVE+' pra sortear uma.'); return; }
    const q=BANCO[e.atual.i]; const certa='abcd'[q[2]]; const eu=nomeDe(msg);
    if(arg===certa){ e.pontos[eu]=(e.pontos[eu]||0)+10; e.atual=null; salvar(chat,e);
      await responder(sock,chat,msg,'✅ *'+eu+' acertou!* +10 pts (total '+e.pontos[eu]+')\nResposta: *'+q[1][q[2]]+'*\nManda $'+CHAVE+' pra próxima!'); }
    else { e.pontos[eu]=Math.max(0,(e.pontos[eu]||0)-3); salvar(chat,e);
      await responder(sock,chat,msg,'❌ Não foi essa, '+eu+' (-3 pts). A pergunta continua aberta pra galera!'); }
    return; }
  if(e.atual && arg!=='nova'){ const q=BANCO[e.atual.i];
    await responder(sock,chat,msg,'🪄 *QUIZ HARRY POTTER* (pergunta aberta)\n\n❓ '+q[0]+'\n'+q[1].map((o,i)=>'ABCD'[i]+') '+o).join('\n')+'\n\nResponda com $'+CHAVE+' a/b/c/d • $'+CHAVE+' nova troca • $'+CHAVE+' placar'); return; }
  const i=Math.floor(Math.random()*BANCO.length); e.atual={i}; salvar(chat,e); const q=BANCO[i];
  await responder(sock,chat,msg,'🪄 *QUIZ HARRY POTTER*\n\n❓ '+q[0]+'\n'+q[1].map((o,x)=>'ABCD'[x]+') '+o).join('\n')+'\n\nQuem acertar primeiro leva +10! Responda: $'+CHAVE+' a (ou b/c/d)');

 }};
