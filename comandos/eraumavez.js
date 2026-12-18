// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const aberturas=["Era uma vez um faroleiro que guardava um segredo no topo do farol...", "Era uma vez uma menina que colecionava sons dentro de garrafas...", "Era uma vez um trem que só passava à meia-noite, sem maquinista...", "Era uma vez um mapa que mudava de desenho toda vez que chovia...", "Era uma vez um cachorro que sabia o caminho de todas as casas da cidade...", "Era uma vez uma padaria que vendia pães com sonhos dentro..."];const viradas=["De repente, uma porta que nunca existiu apareceu na parede! 🚪", "Mas então o relógio começou a andar para trás... ⏰", "Foi aí que uma carta misteriosa chegou, sem remetente. ✉️", "Só que o céu mudou de cor e todo mundo parou para olhar. 🌌", "Nesse momento, ouviu-se um barulho vindo debaixo da terra... 🌍"];const ativo={};
module.exports={name:'eraumavez',aliases:[],description:'História coletiva: continue a narrativa capítulo a capítulo',
 async run(sock,msg,args){const jid=msg.key.remoteJid;const texto=args.join(' ').trim();
  if(texto==='fim'&&ativo[jid]){const a=ativo[jid];delete ativo[jid];
   await responder(sock,jid,msg,'📚 *FIM DA HISTÓRIA* ('+a.cap+' capítulos)\n━━━━━━━━━━━━━━━\n\n'+a.texto.join('\n')+'\n\n✨ *E viveram felizes para sempre!*\n👉 Manda *$eraumavez* pra começar outra.');return;}
  if(ativo[jid]&&texto){const a=ativo[jid];a.cap++;a.texto.push('📖 Cap. '+a.cap+': '+texto);
   const v=viradas[Math.floor(Math.random()*viradas.length)];
   await responder(sock,jid,msg,'📖 *CAPÍTULO '+a.cap+'*\n━━━━━━━━━━━━━━━\n\n'+texto+'\n\n'+v+'\n\n✍️ Continue: *$eraumavez <próxima parte>*\nou encerre: *$eraumavez fim*');return;}
  const ab=aberturas[Math.floor(Math.random()*aberturas.length)];
  ativo[jid]={cap:1,texto:['📖 Cap. 1: '+ab]};
  await responder(sock,jid,msg,'✨ *ERA UMA VEZ...*\n━━━━━━━━━━━━━━━\n\n📖 Cap. 1: '+ab+'\n\n✍️ Continue a história do grupo:\n*$eraumavez <sua parte>*');
 }};
