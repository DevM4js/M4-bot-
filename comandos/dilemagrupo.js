// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="dilemagrupo";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"dilemagrupo",aliases:[],description:"Dilema do grupo com votação contada",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const BANCO=["Você prefere saber a data da sua morte ou a causa dela?", "Salvar 5 estranhos ou 1 amigo próximo?", "Viver sem internet ou sem ar-condicionado pra sempre?", "Ser famoso e pobre ou rico e desconhecido?", "Voltar 10 anos no passado com o que sabe hoje ou ganhar 1 milhão agora?", "Nunca mais comer pizza ou nunca mais comer chocolate?", "Ter sempre 10 minutos atrasado ou 20 minutos adiantado?", "Ler mentes ou ficar invisível quando quiser?", "Viver 500 anos no passado ou 500 anos no futuro?", "Sempre falar a verdade ou sempre mentir sem ninguém perceber?"];
  let e=estado(chat); const arg=norm(args[0]||'');
  if(arg==='nova'||!e){ e={pergunta:sorteia(BANCO),votos:{}}; salvar(chat,e);
    await responder(sock,chat,msg,'🤔 *DILEMA DO GRUPO*\n\n*'+e.pergunta+'*\n\nVote: $'+CHAVE+' a (Opção A) ou $'+CHAVE+' b (Opção B)\n$'+CHAVE+' resultado mostra a contagem'); return; }
  if(arg==='a'||arg==='b'){ e.votos[quem(msg)]=arg; salvar(chat,e);
    const a=Object.values(e.votos).filter(v=>v==='a').length, b=Object.values(e.votos).filter(v=>v==='b').length;
    await responder(sock,chat,msg,'🗳️ Voto de '+nomeDe(msg)+' registrado! Placar: Opção A '+a+' x '+b+' Opção B'); return; }
  if(arg==='resultado'){ const a=Object.values(e.votos).filter(v=>v==='a').length, b=Object.values(e.votos).filter(v=>v==='b').length;
    await responder(sock,chat,msg,'🤔 *DILEMA DO GRUPO*\n*'+e.pergunta+'*\n\nOpção A: '+a+' voto(s)\nOpção B: '+b+' voto(s)\n'+(a===b?'🤝 Empate!':('🏆 Ganhando: '+(a>b?'Opção A':'Opção B')))+'\n$'+CHAVE+' nova pra outra'); return; }
  await responder(sock,chat,msg,'🤔 *DILEMA DO GRUPO*\n*'+e.pergunta+'*\nVote: $'+CHAVE+' a (Opção A) ou $'+CHAVE+' b (Opção B)');

 }};
