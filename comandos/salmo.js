// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { resolverAlvo } = require('../utils/mencao');
const ITENS=["\"O Senhor é o meu pastor, nada me faltará.\" — Salmo 23:1 🙏💛","\"Entrega o teu caminho ao Senhor; confia nele, e ele tudo fará.\" — Salmo 37:5 🙏","\"Deus é o nosso refúgio e fortaleza, socorro bem presente na angústia.\" — Salmo 46:1 ✨","\"O choro pode durar uma noite, mas a alegria vem pela manhã.\" — Salmo 30:5 🌅","\"Guarda-me, ó Deus, porque em ti confio.\" — Salmo 16:1 🙏","\"Elevo os meus olhos para os montes; de onde me virá o socorro?\" — Salmo 121:1 🏔️","\"Aquietai-vos e sabei que eu sou Deus.\" — Salmo 46:10 🌿"];
module.exports={name:"salmo",aliases:[],description:"Um versículo de salmo pra abençoar o dia",
 async run(sock,msg,args){
  const autor=msg.pushName||'Alguém';
  const alvoInfo=await resolverAlvo(sock,msg,args,'');
  const frase=ITENS[Math.floor(Math.random()*ITENS.length)]
    .split('{autor}').join(autor).split('{alvo}').join(alvoInfo.texto);
  const texto='🙏 *SALMO DO DIA*\n━━━━━━━━━━━━━━━\n'+frase;
  await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});
 } };
