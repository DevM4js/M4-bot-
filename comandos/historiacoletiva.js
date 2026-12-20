// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="historiacoletiva";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"historiacoletiva",aliases:[],description:"História coletiva: cada um adiciona uma frase",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat); const texto=args.join(' ').trim(); const arg=norm(args[0]||'');
  if(arg==='nova'||!e){ e={frases:[]}; salvar(chat,e);
    await responder(sock,chat,msg,'📖 *HISTÓRIA COLETIVA*\nNova história começando! Cada pessoa adiciona uma frase:\n$historiacoletiva Era uma vez um gato astronauta...\n$historiacoletiva ver mostra a história • $historiacoletiva fim encerra e mostra tudo'); return; }
  if(arg==='ver'||arg==='fim'){ const hist=e.frases.length?e.frases.join(' '):'(história vazia ainda)';
    if(arg==='fim') salvar(chat,null);
    await responder(sock,chat,msg,'📖 *NOSSA HISTÓRIA* ('+e.frases.length+' frases)\n\n'+hist+(arg==='fim'?'\n\n🏁 Fim! Manda $historiacoletiva nova pra outra.':'')); return; }
  if(texto.length<3){ await responder(sock,chat,msg,'Escreva uma frase: $historiacoletiva <sua frase>'); return; }
  e.frases.push(texto.endsWith('.')||texto.endsWith('!')||texto.endsWith('?')?texto:texto+'.'); salvar(chat,e);
  await responder(sock,chat,msg,'✍️ Frase '+e.frases.length+' adicionada por '+nomeDe(msg)+'! Quem continua? ($historiacoletiva ver pra ler tudo)');

 }};
