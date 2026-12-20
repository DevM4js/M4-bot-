// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="preferevotacao";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"preferevotacao",aliases:[],description:"Você prefere com votação contada do grupo",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const BANCO=["Praia ou montanha?", "Café ou chá?", "Filme em casa ou cinema?", "Acordar cedo ou dormir tarde?", "Doce ou salgado?", "Cidade grande ou interior?", "Verão ou inverno?", "Livro ou filme?", "Cachorro ou gato?", "Viajar de avião ou de carro?"];
  let e=estado(chat); const arg=norm(args[0]||'');
  if(arg==='nova'||!e){ e={pergunta:sorteia(BANCO),votos:{}}; salvar(chat,e);
    await responder(sock,chat,msg,'⚖️ *VOCÊ PREFERE? (com votação)*\n\n*'+e.pergunta+'*\n\nVote: $'+CHAVE+' a (Primeira opção) ou $'+CHAVE+' b (Segunda opção)\n$'+CHAVE+' resultado mostra a contagem'); return; }
  if(arg==='a'||arg==='b'){ e.votos[quem(msg)]=arg; salvar(chat,e);
    const a=Object.values(e.votos).filter(v=>v==='a').length, b=Object.values(e.votos).filter(v=>v==='b').length;
    await responder(sock,chat,msg,'🗳️ Voto de '+nomeDe(msg)+' registrado! Placar: Primeira opção '+a+' x '+b+' Segunda opção'); return; }
  if(arg==='resultado'){ const a=Object.values(e.votos).filter(v=>v==='a').length, b=Object.values(e.votos).filter(v=>v==='b').length;
    await responder(sock,chat,msg,'⚖️ *VOCÊ PREFERE? (com votação)*\n*'+e.pergunta+'*\n\nPrimeira opção: '+a+' voto(s)\nSegunda opção: '+b+' voto(s)\n'+(a===b?'🤝 Empate!':('🏆 Ganhando: '+(a>b?'Primeira opção':'Segunda opção')))+'\n$'+CHAVE+' nova pra outra'); return; }
  await responder(sock,chat,msg,'⚖️ *VOCÊ PREFERE? (com votação)*\n*'+e.pergunta+'*\nVote: $'+CHAVE+' a (Primeira opção) ou $'+CHAVE+' b (Segunda opção)');

 }};
