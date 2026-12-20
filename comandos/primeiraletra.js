// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,'').trim();
const cats=["animal", "fruta", "cidade do Brasil", "profissão", "objeto da casa", "cor", "comida", "nome de pessoa", "país", "instrumento musical", "parte do corpo", "esporte"];const ativo={};const pontos={};
module.exports={name:'primeiraletra',aliases:[],description:'Fale uma palavra da categoria começando com a letra sorteada',
 async run(sock,msg,args){const jid=msg.key.remoteJid;const resp=norm(args.join(' '));
  if(ativo[jid]&&resp){const a=ativo[jid];
   if(resp.startsWith(a.letra.toLowerCase())&&resp.length>=3){pontos[jid]=(pontos[jid]||0)+10;delete ativo[jid];
    await responder(sock,jid,msg,'✅ *VALEU!* "'+args.join(' ')+'" começa com *'+a.letra+'*! +10 pontos 🏆\n━━━━━━━━━━━━━━━\nPlacar do grupo: *'+pontos[jid]+' pontos*\n👉 Manda *$primeiraletra* pra próxima rodada!');}
   else await responder(sock,jid,msg,'❌ Tem que começar com *'+a.letra+'* e ter 3+ letras! Categoria: *'+a.cat+'*\n✍️ *$primeiraletra <palavra>*');
   return;}
  const LETRAS='ABCDEFGHIJLMNOPRSTUV'; const letra=LETRAS[Math.floor(Math.random()*LETRAS.length)];
  const cat=cats[Math.floor(Math.random()*cats.length)];ativo[jid]={letra,cat};
  await responder(sock,jid,msg,'🔤 *PRIMEIRA LETRA*\n━━━━━━━━━━━━━━━\n\n🔠 Letra: *'+letra+'*\n🗂️ Categoria: *'+cat+'*\n\n✍️ Quem responder primeiro ganha 10 pontos:\n*$primeiraletra <palavra>*');
 }};
