// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { resolverAlvo } = require('../utils/mencao');
const FAIXAS=["Barriga cheia e feliz 😌","Beliscaria alguma coisinha 🍪","Fome batendo forte já 🍕","FOME DE LEÃO! Come até o reboco da parede 🦁"];
const EXTRAS=["Pizza de calabresa 🍕","X-tudo com batata 🍔","Açaí de 1 litro 🍧","Feijoada completa 🍲","Coxinha gigante 🍗","Brigadeiro de panela 🍫"];
function hash(s){let h=0;for(let i=0;i<s.length;i++){h=Math.imul(h^s.charCodeAt(i),2654435761);h^=h>>>13;}return Math.abs(h);}
module.exports={name:"faminto",aliases:[],description:"Mede o nível de fome de alguém",
 async run(sock,msg,args){
  const autor=msg.pushName||'Você';
  const alvoInfo=await resolverAlvo(sock,msg,args,'');
  const quem=alvoInfo.temAlvo?alvoInfo.texto:autor;
  const dia=new Date().toISOString().slice(0,10);
  const h=hash(dia+'|faminto|'+(msg.key.remoteJid||'')+'|'+quem);
  const pct=h%101;
  const cheios=Math.round(pct/10);
  const barra='█'.repeat(cheios)+'░'.repeat(10-cheios);
  const faixa=FAIXAS[pct<25?0:pct<50?1:pct<75?2:3];
  const extra=EXTRAS[h%EXTRAS.length];
  const texto='🍔 *FAMINTO*\n━━━━━━━━━━━━━━━\n👤 '+quem+'\n📊 '+barra+' *'+pct+'%*\n💬 '+faixa+'\n🎯 *Comida dos sonhos agora:* '+extra+'\n━━━━━━━━━━━━━━━\n_Resultado fixo de hoje, volta amanhã pra ver se muda_ 👀';
  await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});
 } };
