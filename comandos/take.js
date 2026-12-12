// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const { baixarMidia }=require('../utils/midia');
const { adicionarExif, detectarTipo, makeSticker, validarFigurinha }=require('../utils/sticker');
module.exports={name:'take',aliases:['roubarfig'],description:'Pega uma figurinha e manda só com seu nome',
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
  const q=msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
  const st=q?.stickerMessage; if(!st){ await responder(sock,jid,msg,'Responde uma figurinha com $take que ela volta só com seu nome! 😄\nOu do seu jeito: $take <pack> | <autor>'); return; }
  const texto=(args||[]).join(' ').trim(), nome=msg.pushName||'Membro';
  const partes=texto.split('|').map(x=>x.trim());
  // Sem texto: bio instantanea so com o nome de quem usou
  // (pack e autor), sem o nome do bot.
  const pack=texto?(partes[0]||nome):nome;
  const autor=texto?(partes[1]||nome):nome;
  await responder(sock,jid,msg,vida.esperaFigurinha());
  try{ const buf=await baixarMidia(sock,msg,{stickerMessage:st});
   if(!buf||!buf.length) throw new Error('figurinha vazia');
   // Renomeia de verdade no caminho ffmpeg/EXIF (sem depender do
   // wa-sticker-formatter, que nao roda no Termux): troca o EXIF
   // pack/autor do webp, estatica ou animada.
   const renomeada=detectarTipo(buf).ext==='webp'&&validarFigurinha(buf).ok
     ? adicionarExif(buf,pack,autor) : null;
   if(renomeada){
     await sock.sendMessage(jid,{sticker:renomeada},{quoted:msg});
   }else{
     await makeSticker(sock,jid,buf,msg,msg,{pack,author:autor});
   }
  }catch(e){ console.log('❌ $take: '+(e&&e.message||e)); await responder(sock,jid,msg,vida.erro('pegar essa figurinha.')); } } };
