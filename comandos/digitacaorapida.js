// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="digitacaorapida";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"digitacaorapida",aliases:[],description:"Digite a frase o mais rápido que conseguir",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const FRASES=['o rato roeu a roupa do rei de roma','quem canta seus males espanta','a pressa e inimiga da perfeicao','de grao em grao a galinha enche o papo','agua mole em pedra dura tanto bate ate que fura','quem nao tem cao caca com gato','cavalo dado nao se olha os dentes','devagar se vai ao longe'];
  let e=estado(chat); const texto=args.join(' ').trim();
  if(!texto||norm(texto)==='nova'){ const f=sorteia(FRASES); e={frase:f,inicio:Date.now()}; salvar(chat,e);
    await responder(sock,chat,msg,'⌨️ *DIGITAÇÃO RÁPIDA*\nDigite exatamente (sem acento mesmo):\n\n*'+f+'*\n\nUse: $digitacaorapida <frase> — o relógio já tá correndo!'); return; }
  if(!e){ await responder(sock,chat,msg,'Manda $digitacaorapida pra começar uma rodada.'); return; }
  const seg=((Date.now()-e.inicio)/1000).toFixed(1);
  if(norm(texto)===norm(e.frase)){ salvar(chat,null);
    await responder(sock,chat,msg,'🏆 *'+nomeDe(msg)+' digitou certinho em '+seg+'s!* Manda $digitacaorapida pra outra frase.'); }
  else await responder(sock,chat,msg,'❌ Quase! Confere a frase e tenta de novo (relógio correndo: '+seg+'s)');

 }};
