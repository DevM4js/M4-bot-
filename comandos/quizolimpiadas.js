// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="quizolimpiadas";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"quizolimpiadas",aliases:[],description:"Quiz de Olimpíadas: responda A, B, C ou D e some pontos",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const BANCO=[["Onde nasceram os Jogos Olímpicos da Antiguidade?", ["Atenas", "Olímpia", "Esparta", "Corinto"], 1], ["Quantos anéis tem o símbolo olímpico?", ["4", "5", "6", "7"], 1], ["Em que cidade foi a Olimpíada de 2016?", ["Londres", "Tóquio", "Rio de Janeiro", "Paris"], 2], ["Qual país sediou a primeira Olimpíada moderna, em 1896?", ["França", "Grécia", "Inglaterra", "Itália"], 1], ["O ouro olímpico do futebol masculino do Brasil veio em...", ["2008", "2012", "2016", "2020"], 2], ["Quem é o maior medalhista olímpico da história?", ["Usain Bolt", "Michael Phelps", "Carl Lewis", "Larisa Latynina"], 1], ["A maratona tem aproximadamente quantos km?", ["32", "38", "42", "50"], 2], ["Em que ano o Brasil sediou a Copa e a Olimpíada em sequência (Copa 2014)?", ["Olimpíada 2016", "Olimpíada 2012", "Olimpíada 2020", "Olimpíada 2008"], 0], ["Qual esporte voltou às Olimpíadas de Tóquio 2020 após mais de 100 anos?", ["Golfe", "Beisebol/softbol", "Rúgbi", "Escalada"], 1], ["O lema olímpico clássico é...", ["Mais rápido, mais alto, mais forte", "Vencer ou vencer", "Esporte para todos", "Unidos pelo esporte"], 0], ["Quem acende a pira olímpica na abertura?", ["O presidente do COI", "Um atleta do país-sede", "O prefeito da cidade", "O campeão anterior"], 1], ["A Olimpíada de inverno de 2022 foi em...", ["Pequim", "Sochi", "Pyeongchang", "Milão"], 0], ["Rebeca Andrade ganhou ouro olímpico em qual aparelho em Tóquio 2020?", ["Trave", "Solo", "Salto", "Barras assimétricas"], 2], ["Qual distância é a prova mais curta do atletismo olímpico?", ["60 m", "100 m", "200 m", "110 m com barreiras"], 1], ["O judô entrou nas Olimpíadas em qual edição?", ["Tóquio 1964", "Munique 1972", "Los Angeles 1984", "Seul 1988"], 0]];
  let e=estado(chat)||{atual:null,pontos:{}};
  const arg=(args[0]||'').toLowerCase();
  if(arg==='placar'){ const linhas=Object.entries(e.pontos).sort((a,b)=>b[1]-a[1]).slice(0,10).map((x,i)=>(i+1)+'º '+x[0]+' — '+x[1]+' pts');
    await responder(sock,chat,msg,'🏅 *PLACAR OLIMPÍADAS*\n'+(linhas.join('\n')||'Ninguém pontuou ainda. Manda $'+CHAVE+' pra começar!')); return; }
  if(['a','b','c','d'].includes(arg)){
    if(!e.atual){ await responder(sock,chat,msg,'Nenhuma pergunta aberta 😅 Manda $'+CHAVE+' pra sortear uma.'); return; }
    const q=BANCO[e.atual.i]; const certa='abcd'[q[2]]; const eu=nomeDe(msg);
    if(arg===certa){ e.pontos[eu]=(e.pontos[eu]||0)+10; e.atual=null; salvar(chat,e);
      await responder(sock,chat,msg,'✅ *'+eu+' acertou!* +10 pts (total '+e.pontos[eu]+')\nResposta: *'+q[1][q[2]]+'*\nManda $'+CHAVE+' pra próxima!'); }
    else { e.pontos[eu]=Math.max(0,(e.pontos[eu]||0)-3); salvar(chat,e);
      await responder(sock,chat,msg,'❌ Não foi essa, '+eu+' (-3 pts). A pergunta continua aberta pra galera!'); }
    return; }
  if(e.atual && arg!=='nova'){ const q=BANCO[e.atual.i];
    await responder(sock,chat,msg,'🏅 *QUIZ OLIMPÍADAS* (pergunta aberta)\n\n❓ '+q[0]+'\n'+q[1].map((o,i)=>'ABCD'[i]+') '+o).join('\n')+'\n\nResponda com $'+CHAVE+' a/b/c/d • $'+CHAVE+' nova troca • $'+CHAVE+' placar'); return; }
  const i=Math.floor(Math.random()*BANCO.length); e.atual={i}; salvar(chat,e); const q=BANCO[i];
  await responder(sock,chat,msg,'🏅 *QUIZ OLIMPÍADAS*\n\n❓ '+q[0]+'\n'+q[1].map((o,x)=>'ABCD'[x]+') '+o).join('\n')+'\n\nQuem acertar primeiro leva +10! Responda: $'+CHAVE+' a (ou b/c/d)');

 }};
