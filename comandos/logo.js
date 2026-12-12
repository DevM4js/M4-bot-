// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const axios=require('axios');
const estilos={neon:['000000','00ffcc'],fogo:['1a0000','ff3300'],ouro:['000000','ffcc00'],gelo:['001133','66ccff'],rosa:['33001f','ff66cc'],verde:['002200','33ff66']};
module.exports={name:'logo',aliases:['logotipo'],description:'Cria um logo com texto (gratis, sem API)',
 async run(sock,msg,args){ const estilo=(args[0]||'neon').toLowerCase(); const txt=args.slice(1).join(' ')||args.join(' ');
  const e=estilos[estilo]||estilos.neon;
  const url=`https://dummyimage.com/600x300/${e[0]}/${e[1]}.png&text=`+encodeURIComponent(txt.slice(0,25)||'M4 BOT');
  await responder(sock,msg.key.remoteJid,msg,vida.espera('seu logo'));
  try{ const r=await axios.get(url,{responseType:'arraybuffer',timeout:12000});
   await sock.sendMessage(msg.key.remoteJid,{image:Buffer.from(r.data),caption:`🎨 Logo "${txt}" — estilo ${estilo}\nEstilos: ${Object.keys(estilos).join(', ')}\nUso: $logo <estilo> <texto>`},{quoted:msg});
  }catch(err){ await responder(sock,msg.key.remoteJid,msg,vida.erro('criar o logo agora.')); } } };
