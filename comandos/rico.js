// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { resolverAlvo } = require('../utils/mencao');
const FAIXAS=["Rico de saúde e de amigos 💛","Tá se virando, um dia chega lá 🙂","Quase rico: já olha preço de iate 🛥️","MILIONÁRIO(A) DO GRUPO! Paga o churrasco 🍖💸"];
const EXTRAS=["R$ 50 e um sonho 💭","Um cofrinho cheio de moedas 🐷","Conta no banco com 4 dígitos 🏦","Um carro e uma moto 🚗🏍️","Mansão com piscina 🏰","Compra o grupo inteiro 😂"];
function hash(s){let h=0;for(let i=0;i<s.length;i++){h=Math.imul(h^s.charCodeAt(i),2654435761);h^=h>>>13;}return Math.abs(h);}
module.exports={name:"rico",aliases:[],description:"Mede o nível de riqueza (de brincadeira)",
 async run(sock,msg,args){
  const autor=msg.pushName||'Você';
  const alvoInfo=await resolverAlvo(sock,msg,args,'');
  const quem=alvoInfo.temAlvo?alvoInfo.texto:autor;
  const dia=new Date().toISOString().slice(0,10);
  const h=hash(dia+'|rico|'+(msg.key.remoteJid||'')+'|'+quem);
  const pct=h%101;
  const cheios=Math.round(pct/10);
  const barra='█'.repeat(cheios)+'░'.repeat(10-cheios);
  const faixa=FAIXAS[pct<25?0:pct<50?1:pct<75?2:3];
  const extra=EXTRAS[h%EXTRAS.length];
  const texto='💸 *RICO*\n━━━━━━━━━━━━━━━\n👤 '+quem+'\n📊 '+barra+' *'+pct+'%*\n💬 '+faixa+'\n🎯 *Patrimônio fictício:* '+extra+'\n━━━━━━━━━━━━━━━\n_Resultado fixo de hoje, volta amanhã pra ver se muda_ 👀';
  await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});
 } };
