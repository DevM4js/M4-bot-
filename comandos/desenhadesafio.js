// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="desenhadesafio";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"desenhadesafio",aliases:[],description:"Desenho: um recebe a palavra no PV, o grupo adivinha",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const PALAVRAS=['girafa','avião','pizza','futebol','praia','bicicleta','guitarra','elefante','sorvete','castelo','robô','pirata'];
  let e=estado(chat); const arg=norm(args[0]||'');
  if(arg==='iniciar'||!e){ const palavra=sorteia(PALAVRAS);
    e={palavra,desenhista:quem(msg),nomeDesenhista:nomeDe(msg)}; salvar(chat,e);
    try{ await sock.sendMessage(quem(msg),{text:'🎨 *DESENHO*\nSua palavra secreta: *'+palavra+'*\nDesenhe (foto, figurinha, emoji...) e mande no grupo sem falar a palavra!'}); }catch(err){}
    await responder(sock,chat,msg,'🎨 *'+nomeDe(msg)+'* vai desenhar! Mandei a palavra no PV dele(a).\nGrupo: adivinhem com $desenhadesafio <palpite>'); return; }
  const palpite=args.join(' ').trim();
  if(quem(msg)===e.desenhista){ await responder(sock,chat,msg,'Você é o desenhista, não pode chutar! 😂 Desenha aí!'); return; }
  if(norm(palpite)===norm(e.palavra)){ const desenhista=e.nomeDesenhista; salvar(chat,null);
    await responder(sock,chat,msg,'🎉 *'+nomeDe(msg)+' acertou o desenho de '+desenhista+'!* Era *'+e.palavra+'*'); return; }
  await responder(sock,chat,msg,'❌ Não é isso... continua olhando o desenho!');

 }};
