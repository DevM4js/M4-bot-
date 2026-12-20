// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="quizmarvel";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"quizmarvel",aliases:[],description:"Quiz de Marvel: responda A, B, C ou D e some pontos",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const BANCO=[["Quem é o Homem de Ferro?", ["Steve Rogers", "Tony Stark", "Bruce Banner", "Clint Barton"], 1], ["Qual é o nome do escudo do Capitão América? Ele é feito de...", ["Adamantium", "Vibranium", "Titânio", "Uru"], 1], ["Quem é o deus do trovão nos filmes?", ["Loki", "Odin", "Thor", "Heimdall"], 2], ["Qual Joia do Infinito fica na testa do Visão?", ["Tempo", "Mente", "Alma", "Poder"], 1], ["Quem é o vilão de Vingadores: Guerra Infinita?", ["Ultron", "Thanos", "Loki", "Hela"], 1], ["Peter Parker é o...", ["Homem-Formiga", "Homem-Aranha", "Falcão", "Soldado Invernal"], 1], ["Qual é o país fictício do Pantera Negra?", ["Genosha", "Wakanda", "Latvéria", "Sokovia"], 1], ["Quem interpreta o Wolverine nos cinemas há décadas?", ["Hugh Jackman", "Ryan Reynolds", "Chris Evans", "Tom Hardy"], 0], ["O nome verdadeiro do Hulk é...", ["Bruce Banner", "Reed Richards", "Hank Pym", "Stephen Strange"], 0], ["Qual equipe é formada por Ciclope, Jean Grey e Wolverine?", ["Vingadores", "X-Men", "Guardiões", "Eternos"], 1], ["Quem é o Doutor Estranho?", ["Stephen Strange", "Wong", "Mordo", "Anciã"], 0], ["O Deadpool é conhecido por...", ["Quebrar a quarta parede", "Não falar", "Ser vilão da DC", "Controlar o tempo"], 0], ["Qual é o nome da inteligência artificial original do Tony Stark?", ["Sexta-Feira", "J.A.R.V.I.S.", "Edith", "Karen"], 1], ["Quem criou o Ultron nos filmes?", ["Hank Pym", "Tony Stark e Bruce Banner", "Thanos", "Loki"], 1], ["A Capitã Marvel se chama...", ["Carol Danvers", "Natasha Romanoff", "Wanda Maximoff", "Peggy Carter"], 0]];
  let e=estado(chat)||{atual:null,pontos:{}};
  const arg=(args[0]||'').toLowerCase();
  if(arg==='placar'){ const linhas=Object.entries(e.pontos).sort((a,b)=>b[1]-a[1]).slice(0,10).map((x,i)=>(i+1)+'º '+x[0]+' — '+x[1]+' pts');
    await responder(sock,chat,msg,'🦸 *PLACAR MARVEL*\n'+(linhas.join('\n')||'Ninguém pontuou ainda. Manda $'+CHAVE+' pra começar!')); return; }
  if(['a','b','c','d'].includes(arg)){
    if(!e.atual){ await responder(sock,chat,msg,'Nenhuma pergunta aberta 😅 Manda $'+CHAVE+' pra sortear uma.'); return; }
    const q=BANCO[e.atual.i]; const certa='abcd'[q[2]]; const eu=nomeDe(msg);
    if(arg===certa){ e.pontos[eu]=(e.pontos[eu]||0)+10; e.atual=null; salvar(chat,e);
      await responder(sock,chat,msg,'✅ *'+eu+' acertou!* +10 pts (total '+e.pontos[eu]+')\nResposta: *'+q[1][q[2]]+'*\nManda $'+CHAVE+' pra próxima!'); }
    else { e.pontos[eu]=Math.max(0,(e.pontos[eu]||0)-3); salvar(chat,e);
      await responder(sock,chat,msg,'❌ Não foi essa, '+eu+' (-3 pts). A pergunta continua aberta pra galera!'); }
    return; }
  if(e.atual && arg!=='nova'){ const q=BANCO[e.atual.i];
    await responder(sock,chat,msg,'🦸 *QUIZ MARVEL* (pergunta aberta)\n\n❓ '+q[0]+'\n'+q[1].map((o,i)=>'ABCD'[i]+') '+o).join('\n')+'\n\nResponda com $'+CHAVE+' a/b/c/d • $'+CHAVE+' nova troca • $'+CHAVE+' placar'); return; }
  const i=Math.floor(Math.random()*BANCO.length); e.atual={i}; salvar(chat,e); const q=BANCO[i];
  await responder(sock,chat,msg,'🦸 *QUIZ MARVEL*\n\n❓ '+q[0]+'\n'+q[1].map((o,x)=>'ABCD'[x]+') '+o).join('\n')+'\n\nQuem acertar primeiro leva +10! Responda: $'+CHAVE+' a (ou b/c/d)');

 }};
