// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="quizliteratura";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"quizliteratura",aliases:[],description:"Quiz de literatura: responda A, B, C ou D e some pontos",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const BANCO=[["Quem escreveu Dom Casmurro?", ["José de Alencar", "Machado de Assis", "Aluísio Azevedo", "Lima Barreto"], 1], ["Capitu é personagem de qual romance?", ["Memórias Póstumas", "Dom Casmurro", "Helena", "Quincas Borba"], 1], ["Quem escreveu Grande Sertão: Veredas?", ["Guimarães Rosa", "Graciliano Ramos", "Jorge Amado", "Érico Veríssimo"], 0], ["Vidas Secas foi escrito por...", ["Rachel de Queiroz", "Graciliano Ramos", "José Lins do Rego", "Amado"], 1], ["Quem criou o personagem Sherlock Holmes?", ["Agatha Christie", "Arthur Conan Doyle", "Edgar Allan Poe", "Jules Verne"], 1], ["Dom Quixote foi escrito por...", ["Lope de Vega", "Miguel de Cervantes", "Calderón", "Quevedo"], 1], ["Quem escreveu Romeu e Julieta?", ["Charles Dickens", "William Shakespeare", "Jane Austen", "Oscar Wilde"], 1], ["Orgulho e Preconceito é de...", ["Charlotte Brontë", "Jane Austen", "Emily Brontë", "Virginia Woolf"], 1], ["Quem escreveu Cem Anos de Solidão?", ["Pablo Neruda", "Gabriel García Márquez", "Mario Vargas Llosa", "Julio Cortázar"], 1], ["O Pequeno Príncipe foi escrito por...", ["Antoine de Saint-Exupéry", "Victor Hugo", "Alexandre Dumas", "Jules Verne"], 0], ["Quem escreveu Iracema?", ["Machado de Assis", "José de Alencar", "Bernardo Guimarães", "Franklin Távora"], 1], ["Macunaíma é obra de...", ["Oswald de Andrade", "Mário de Andrade", "Manuel Bandeira", "Drummond"], 1], ["Quem escreveu a saga Harry Potter?", ["J.R.R. Tolkien", "C.S. Lewis", "J.K. Rowling", "Rick Riordan"], 2], ["O Senhor dos Anéis foi escrito por...", ["J.R.R. Tolkien", "George R.R. Martin", "Terry Pratchett", "Neil Gaiman"], 0], ["Quem escreveu Morte e Vida Severina?", ["João Cabral de Melo Neto", "Vinicius de Moraes", "Cecília Meireles", "Ferreira Gullar"], 0]];
  let e=estado(chat)||{atual:null,pontos:{}};
  const arg=(args[0]||'').toLowerCase();
  if(arg==='placar'){ const linhas=Object.entries(e.pontos).sort((a,b)=>b[1]-a[1]).slice(0,10).map((x,i)=>(i+1)+'º '+x[0]+' — '+x[1]+' pts');
    await responder(sock,chat,msg,'📚 *PLACAR LITERATURA*\n'+(linhas.join('\n')||'Ninguém pontuou ainda. Manda $'+CHAVE+' pra começar!')); return; }
  if(['a','b','c','d'].includes(arg)){
    if(!e.atual){ await responder(sock,chat,msg,'Nenhuma pergunta aberta 😅 Manda $'+CHAVE+' pra sortear uma.'); return; }
    const q=BANCO[e.atual.i]; const certa='abcd'[q[2]]; const eu=nomeDe(msg);
    if(arg===certa){ e.pontos[eu]=(e.pontos[eu]||0)+10; e.atual=null; salvar(chat,e);
      await responder(sock,chat,msg,'✅ *'+eu+' acertou!* +10 pts (total '+e.pontos[eu]+')\nResposta: *'+q[1][q[2]]+'*\nManda $'+CHAVE+' pra próxima!'); }
    else { e.pontos[eu]=Math.max(0,(e.pontos[eu]||0)-3); salvar(chat,e);
      await responder(sock,chat,msg,'❌ Não foi essa, '+eu+' (-3 pts). A pergunta continua aberta pra galera!'); }
    return; }
  if(e.atual && arg!=='nova'){ const q=BANCO[e.atual.i];
    await responder(sock,chat,msg,'📚 *QUIZ LITERATURA* (pergunta aberta)\n\n❓ '+q[0]+'\n'+q[1].map((o,i)=>'ABCD'[i]+') '+o).join('\n')+'\n\nResponda com $'+CHAVE+' a/b/c/d • $'+CHAVE+' nova troca • $'+CHAVE+' placar'); return; }
  const i=Math.floor(Math.random()*BANCO.length); e.atual={i}; salvar(chat,e); const q=BANCO[i];
  await responder(sock,chat,msg,'📚 *QUIZ LITERATURA*\n\n❓ '+q[0]+'\n'+q[1].map((o,x)=>'ABCD'[x]+') '+o).join('\n')+'\n\nQuem acertar primeiro leva +10! Responda: $'+CHAVE+' a (ou b/c/d)');

 }};
