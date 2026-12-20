// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const { baixarMidia, midiaMarcadaInfo, MSG_VISUALIZACAO_UNICA }=require('../utils/midia');
const { adicionarExif, detectarTipo, makeSticker }=require('../utils/sticker');
module.exports={name:'take',aliases:['roubarfig'],description:'Pega uma figurinha e manda só com seu nome',
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
  const achada=midiaMarcadaInfo(msg.message,['stickerMessage'],msg);
  if(achada&&achada.visualizacaoUnica){ await responder(sock,jid,msg,MSG_VISUALIZACAO_UNICA); return; }
  if(!achada){ await responder(sock,jid,msg,'Responde uma figurinha com $take que ela volta só com seu nome! 😄\nOu do seu jeito: $take <pack> | <autor>'); return; }
  const texto=(args||[]).join(' ').trim(), nome=msg.pushName||'Membro';
  const partes=texto.split('|').map(x=>x.trim());
  const pack=texto?(partes[0]||nome):nome;
  const autor=texto?(partes[1]||nome):nome;
  await responder(sock,jid,msg,vida.esperaFigurinha());
  try{ const buf=await baixarMidia(sock,msg,achada.container,{chaveMensagem:achada.chaveMensagem});
   // Troca só a bio no EXIF, sem ffmpeg: funciona até em
   // figurinha fora do 512x512 (ela já existia no WhatsApp).
   const renomeada=detectarTipo(buf).ext==='webp' ? adicionarExif(buf,pack,autor) : null;
   if(renomeada) await sock.sendMessage(jid,{sticker:renomeada},{quoted:msg});
   else await makeSticker(sock,jid,buf,msg,msg,{pack,author:autor});
  }catch(e){ console.log('❌ $take: '+(e&&e.message||e)); await responder(sock,jid,msg,vida.erro('pegar essa figurinha. Responde ela de novo com $take.')); } } };
