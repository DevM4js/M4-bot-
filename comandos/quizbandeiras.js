// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="quizbandeiras";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"quizbandeiras",aliases:[],description:"Quiz de bandeiras: responda A, B, C ou D e some pontos",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const BANCO=[["A bandeira com um círculo vermelho no centro, fundo branco, é de...", ["China", "Japão", "Coreia do Sul", "Vietnã"], 1], ["A bandeira verde com losango amarelo e círculo azul é do...", ["México", "Brasil", "Portugal", "Itália"], 1], ["Folha de bordo vermelha no centro: bandeira do...", ["Canadá", "Suíça", "Áustria", "Peru"], 0], ["Cruz branca sobre fundo vermelho (quadrada) é da...", ["Dinamarca", "Suíça", "Inglaterra", "Malta"], 1], ["A bandeira com estrela e crescente vermelhos sobre branco é da...", ["Argélia", "Turquia (vermelha)", "Tunísia", "Paquistão"], 2], ["Três faixas horizontais preta, vermelha e amarela: bandeira da...", ["Bélgica", "Alemanha", "Espanha", "Romênia"], 1], ["A Union Jack é a bandeira de...", ["Austrália", "Reino Unido", "Nova Zelândia", "Canadá"], 1], ["Sol no canto e listras azul e brancas: bandeira do...", ["Uruguai", "Argentina", "Grécia", "Chile"], 0], ["A bandeira com águia sobre cacto é do...", ["Peru", "México", "Bolívia", "Equador"], 1], ["Cruz azul sobre fundo branco é da...", ["Noruega", "Finlândia", "Islândia", "Suécia"], 1], ["A bandeira mais antiga ainda em uso, com cruz branca em vermelho, é da...", ["Suíça", "Dinamarca", "Áustria", "Letônia"], 1], ["Estrelas do Cruzeiro do Sul aparecem na bandeira do Brasil e também da...", ["Austrália", "África do Sul", "Índia", "Tailândia"], 0], ["Faixas verde, branca e laranja verticais: bandeira da...", ["Irlanda", "Itália", "Hungria", "Bulgária"], 0], ["A bandeira com um dragão é do...", ["Butão", "Nepal", "Sri Lanka", "Mongólia"], 0], ["A única bandeira nacional que não é retangular é a do...", ["Nepal", "Vaticano", "Suíça", "Qatar"], 0]];
  let e=estado(chat)||{atual:null,pontos:{}};
  const arg=(args[0]||'').toLowerCase();
  if(arg==='placar'){ const linhas=Object.entries(e.pontos).sort((a,b)=>b[1]-a[1]).slice(0,10).map((x,i)=>(i+1)+'º '+x[0]+' — '+x[1]+' pts');
    await responder(sock,chat,msg,'🚩 *PLACAR BANDEIRAS*\n'+(linhas.join('\n')||'Ninguém pontuou ainda. Manda $'+CHAVE+' pra começar!')); return; }
  if(['a','b','c','d'].includes(arg)){
    if(!e.atual){ await responder(sock,chat,msg,'Nenhuma pergunta aberta 😅 Manda $'+CHAVE+' pra sortear uma.'); return; }
    const q=BANCO[e.atual.i]; const certa='abcd'[q[2]]; const eu=nomeDe(msg);
    if(arg===certa){ e.pontos[eu]=(e.pontos[eu]||0)+10; e.atual=null; salvar(chat,e);
      await responder(sock,chat,msg,'✅ *'+eu+' acertou!* +10 pts (total '+e.pontos[eu]+')\nResposta: *'+q[1][q[2]]+'*\nManda $'+CHAVE+' pra próxima!'); }
    else { e.pontos[eu]=Math.max(0,(e.pontos[eu]||0)-3); salvar(chat,e);
      await responder(sock,chat,msg,'❌ Não foi essa, '+eu+' (-3 pts). A pergunta continua aberta pra galera!'); }
    return; }
  if(e.atual && arg!=='nova'){ const q=BANCO[e.atual.i];
    await responder(sock,chat,msg,'🚩 *QUIZ BANDEIRAS* (pergunta aberta)\n\n❓ '+q[0]+'\n'+q[1].map((o,i)=>'ABCD'[i]+') '+o).join('\n')+'\n\nResponda com $'+CHAVE+' a/b/c/d • $'+CHAVE+' nova troca • $'+CHAVE+' placar'); return; }
  const i=Math.floor(Math.random()*BANCO.length); e.atual={i}; salvar(chat,e); const q=BANCO[i];
  await responder(sock,chat,msg,'🚩 *QUIZ BANDEIRAS*\n\n❓ '+q[0]+'\n'+q[1].map((o,x)=>'ABCD'[x]+') '+o).join('\n')+'\n\nQuem acertar primeiro leva +10! Responda: $'+CHAVE+' a (ou b/c/d)');

 }};
