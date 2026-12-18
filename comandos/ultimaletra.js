// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,'').trim();
const inicios=['banana','escola','cachorro','janela','tomate','elefante','pipoca','abacaxi','girafa','oceano','violao','sapato'];
const ativo={};
module.exports={name:'ultimaletra',aliases:[],description:'Cadeia de palavras: comece com a última letra',
 async run(sock,msg,args){const jid=msg.key.remoteJid;const resp=norm(args.join(' '));
  if(ativo[jid]&&resp){const a=ativo[jid];
   if(a.usadas.includes(resp)){await responder(sock,jid,msg,'♻️ *'+resp+'* já foi usada nessa cadeia! Tenta outra começando com *'+a.ultima.toUpperCase()+'*.');return;}
   if(resp[0]===a.ultima&&resp.length>=3){a.usadas.push(resp);a.ultima=resp[resp.length-1];a.nivel++;
    await responder(sock,jid,msg,'✅ *BOA!* Cadeia com *'+a.nivel+' palavras* 🔗\n━━━━━━━━━━━━━━━\nÚltima: *'+resp+'*\n👉 Próxima tem que começar com *'+a.ultima.toUpperCase()+'*:\n*$ultimaletra <palavra>*');}
   else await responder(sock,jid,msg,'❌ Tem que começar com *'+a.ultima.toUpperCase()+'*! (última letra da palavra anterior)');
   return;}
  const p=inicios[Math.floor(Math.random()*inicios.length)];
  ativo[jid]={ultima:p[p.length-1],usadas:[p],nivel:1};
  await responder(sock,jid,msg,'🔗 *ÚLTIMA LETRA — CADEIA*\n━━━━━━━━━━━━━━━\n\nEu começo: *'+p+'*\n👉 Sua palavra tem que começar com *'+p[p.length-1].toUpperCase()+'*:\n*$ultimaletra <palavra>*\n\n_Quantas palavras a cadeia aguenta sem repetir?_');
 }};
