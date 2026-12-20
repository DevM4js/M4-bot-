// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="quizinvencoes";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"quizinvencoes",aliases:[],description:"Quiz de invenções: responda A, B, C ou D e some pontos",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const BANCO=[["Quem é creditado pela lâmpada incandescente comercial?", ["Nikola Tesla", "Thomas Edison", "Graham Bell", "Marconi"], 1], ["O telefone foi patenteado por...", ["Alexander Graham Bell", "Edison", "Morse", "Faraday"], 0], ["Quem fez o primeiro voo de avião no Brasil, com o 14-Bis?", ["Santos Dumont", "Getúlio Vargas", "Fokker", "Blériot"], 0], ["A penicilina foi descoberta por...", ["Pasteur", "Alexander Fleming", "Koch", "Lister"], 1], ["Quem criou a World Wide Web?", ["Bill Gates", "Steve Jobs", "Tim Berners-Lee", "Alan Turing"], 2], ["O primeiro computador programável é associado a...", ["Charles Babbage", "John von Neumann", "Claude Shannon", "Grace Hopper"], 0], ["Quem inventou o rádio, segundo a patente clássica?", ["Tesla", "Guglielmo Marconi", "Hertz", "Popov"], 1], ["A imprensa de tipos móveis foi popularizada por...", ["Gutenberg", "Da Vinci", "Galileu", "Copérnico"], 0], ["Quem desenvolveu a vacina contra a varíola?", ["Edward Jenner", "Pasteur", "Salk", "Fleming"], 0], ["O telégrafo elétrico usava o código de...", ["Bell", "Samuel Morse", "Edison", "Marconi"], 1], ["Quem é considerado pai da aviação no Brasil?", ["Santos Dumont", "Casimiro Montenegro", "Eduardo Gomes", "Salgado Filho"], 0], ["A televisão eletrônica foi demonstrada por...", ["Philo Farnsworth", "Marconi", "Edison", "Tesla"], 0], ["Quem criou o primeiro videogame comercial de sucesso, Pong?", ["Nolan Bushnell (Atari)", "Shigeru Miyamoto", "Steve Wozniak", "Ralph Baer"], 0], ["O raio-X foi descoberto por...", ["Marie Curie", "Wilhelm Röntgen", "Becquerel", "Thomson"], 1], ["Quem inventou o papel, na China antiga?", ["Cai Lun", "Confúcio", "Zhang Heng", "Bi Sheng"], 0]];
  let e=estado(chat)||{atual:null,pontos:{}};
  const arg=(args[0]||'').toLowerCase();
  if(arg==='placar'){ const linhas=Object.entries(e.pontos).sort((a,b)=>b[1]-a[1]).slice(0,10).map((x,i)=>(i+1)+'º '+x[0]+' — '+x[1]+' pts');
    await responder(sock,chat,msg,'💡 *PLACAR INVENÇÕES*\n'+(linhas.join('\n')||'Ninguém pontuou ainda. Manda $'+CHAVE+' pra começar!')); return; }
  if(['a','b','c','d'].includes(arg)){
    if(!e.atual){ await responder(sock,chat,msg,'Nenhuma pergunta aberta 😅 Manda $'+CHAVE+' pra sortear uma.'); return; }
    const q=BANCO[e.atual.i]; const certa='abcd'[q[2]]; const eu=nomeDe(msg);
    if(arg===certa){ e.pontos[eu]=(e.pontos[eu]||0)+10; e.atual=null; salvar(chat,e);
      await responder(sock,chat,msg,'✅ *'+eu+' acertou!* +10 pts (total '+e.pontos[eu]+')\nResposta: *'+q[1][q[2]]+'*\nManda $'+CHAVE+' pra próxima!'); }
    else { e.pontos[eu]=Math.max(0,(e.pontos[eu]||0)-3); salvar(chat,e);
      await responder(sock,chat,msg,'❌ Não foi essa, '+eu+' (-3 pts). A pergunta continua aberta pra galera!'); }
    return; }
  if(e.atual && arg!=='nova'){ const q=BANCO[e.atual.i];
    await responder(sock,chat,msg,'💡 *QUIZ INVENÇÕES* (pergunta aberta)\n\n❓ '+q[0]+'\n'+q[1].map((o,i)=>'ABCD'[i]+') '+o).join('\n')+'\n\nResponda com $'+CHAVE+' a/b/c/d • $'+CHAVE+' nova troca • $'+CHAVE+' placar'); return; }
  const i=Math.floor(Math.random()*BANCO.length); e.atual={i}; salvar(chat,e); const q=BANCO[i];
  await responder(sock,chat,msg,'💡 *QUIZ INVENÇÕES*\n\n❓ '+q[0]+'\n'+q[1].map((o,x)=>'ABCD'[x]+') '+o).join('\n')+'\n\nQuem acertar primeiro leva +10! Responda: $'+CHAVE+' a (ou b/c/d)');

 }};
