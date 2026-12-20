// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="quizarte";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"quizarte",aliases:[],description:"Quiz de arte: responda A, B, C ou D e some pontos",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const BANCO=[["Quem pintou a Mona Lisa?", ["Van Gogh", "Leonardo da Vinci", "Picasso", "Monet"], 1], ["A Noite Estrelada é obra de quem?", ["Vincent van Gogh", "Dalí", "Rembrandt", "Cézanne"], 0], ["Quem pintou Guernica?", ["Miró", "Matisse", "Pablo Picasso", "Kandinsky"], 2], ["O teto da Capela Sistina foi pintado por...", ["Rafael", "Michelangelo", "Botticelli", "Caravaggio"], 1], ["Quem esculpiu o Davi de mármore em Florença?", ["Donatello", "Bernini", "Michelangelo", "Rodin"], 2], ["A persistência da memória, com relógios derretendo, é de...", ["Salvador Dalí", "Magritte", "Ernst", "Chagall"], 0], ["Qual artista brasileiro pintou Abaporu?", ["Portinari", "Tarsila do Amaral", "Di Cavalcanti", "Volpi"], 1], ["Os Retirantes é obra de qual pintor brasileiro?", ["Candido Portinari", "Lasar Segall", "Anita Malfatti", "Iberê Camargo"], 0], ["O movimento impressionista nasceu em qual país?", ["Itália", "Espanha", "França", "Holanda"], 2], ["Quem pintou O Grito?", ["Edvard Munch", "Klimt", "Schiele", "Kokoschka"], 0], ["A escultura O Pensador é de...", ["Auguste Rodin", "Henry Moore", "Brancusi", "Giacometti"], 0], ["Qual cor resulta da mistura de azul com amarelo?", ["Roxo", "Verde", "Laranja", "Marrom"], 1], ["Quem é conhecido pelas latas de sopa Campbell em pop art?", ["Roy Lichtenstein", "Andy Warhol", "Keith Haring", "Basquiat"], 1], ["O Nascimento de Vênus foi pintado por...", ["Sandro Botticelli", "Ticiano", "Veronese", "Tintoretto"], 0], ["Grafite e arte urbana ficaram famosos com qual artista misterioso?", ["Banksy", "Invader", "Kaws", "Shepard Fairey"], 0]];
  let e=estado(chat)||{atual:null,pontos:{}};
  const arg=(args[0]||'').toLowerCase();
  if(arg==='placar'){ const linhas=Object.entries(e.pontos).sort((a,b)=>b[1]-a[1]).slice(0,10).map((x,i)=>(i+1)+'º '+x[0]+' — '+x[1]+' pts');
    await responder(sock,chat,msg,'🎨 *PLACAR ARTE*\n'+(linhas.join('\n')||'Ninguém pontuou ainda. Manda $'+CHAVE+' pra começar!')); return; }
  if(['a','b','c','d'].includes(arg)){
    if(!e.atual){ await responder(sock,chat,msg,'Nenhuma pergunta aberta 😅 Manda $'+CHAVE+' pra sortear uma.'); return; }
    const q=BANCO[e.atual.i]; const certa='abcd'[q[2]]; const eu=nomeDe(msg);
    if(arg===certa){ e.pontos[eu]=(e.pontos[eu]||0)+10; e.atual=null; salvar(chat,e);
      await responder(sock,chat,msg,'✅ *'+eu+' acertou!* +10 pts (total '+e.pontos[eu]+')\nResposta: *'+q[1][q[2]]+'*\nManda $'+CHAVE+' pra próxima!'); }
    else { e.pontos[eu]=Math.max(0,(e.pontos[eu]||0)-3); salvar(chat,e);
      await responder(sock,chat,msg,'❌ Não foi essa, '+eu+' (-3 pts). A pergunta continua aberta pra galera!'); }
    return; }
  if(e.atual && arg!=='nova'){ const q=BANCO[e.atual.i];
    await responder(sock,chat,msg,'🎨 *QUIZ ARTE* (pergunta aberta)\n\n❓ '+q[0]+'\n'+q[1].map((o,i)=>'ABCD'[i]+') '+o).join('\n')+'\n\nResponda com $'+CHAVE+' a/b/c/d • $'+CHAVE+' nova troca • $'+CHAVE+' placar'); return; }
  const i=Math.floor(Math.random()*BANCO.length); e.atual={i}; salvar(chat,e); const q=BANCO[i];
  await responder(sock,chat,msg,'🎨 *QUIZ ARTE*\n\n❓ '+q[0]+'\n'+q[1].map((o,x)=>'ABCD'[x]+') '+o).join('\n')+'\n\nQuem acertar primeiro leva +10! Responda: $'+CHAVE+' a (ou b/c/d)');

 }};
