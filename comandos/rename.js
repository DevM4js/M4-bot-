// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $rename                      -> bio instantanea so com o nome
//                                  de quem usou, sem nome do bot
// $rename <novo nome>          -> pack novo, autor = quem usou
// $rename <pack> | <autor>     -> pack e autor do seu jeito
// Responda uma figurinha com o comando e ela volta renomeada
// (bio nova no EXIF, estatica ou animada, sem depender de
// wa-sticker-formatter/sharp: caminho ffmpeg/EXIF do Termux).
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const { baixarMidia, midiaMarcadaInfo, MSG_VISUALIZACAO_UNICA } = require('../utils/midia');
const { adicionarExif, detectarTipo, makeSticker } = require('../utils/sticker');
module.exports = { name:'rename', aliases:['renomearfig','renomear'], description:'Renomear figurinha com seu nome (responda ela)',
 async run(sock,msg,args){
  const jid=msg.key.remoteJid;
  const achada=midiaMarcadaInfo(msg.message,['stickerMessage'],msg);
  const st=achada&&achada.container.stickerMessage;
  const texto=(args||[]).join(' ').trim();
  if(achada&&achada.visualizacaoUnica){ await responder(sock,jid,msg,MSG_VISUALIZACAO_UNICA); return; }
  if(!st){
    await responder(sock,jid,msg,'Responde uma figurinha com o comando! 😄\n'+vida.SEP+'\n$rename — ela volta só com seu nome\n\nOu do seu jeito:\n$rename <novo nome>\n$rename Meu Pack | Autor');
    return;
  }
  const nome=msg.pushName||'Membro';
  const partes=texto.split('|').map(x=>x.trim());
  // Sem texto, igual ao $take: bio instantanea so com o nome de
  // quem usou (pack e autor), sem o nome do bot.
  const pack=texto?(partes[0]||nome):nome;
  const autor=texto?(partes[1]||nome):nome;
  await responder(sock,jid,msg,vida.esperaFigurinha());
  try{
    const buf=await baixarMidia(sock,msg,achada.container,{chaveMensagem:achada.chaveMensagem});
    if(!buf||!buf.length) throw new Error('figurinha vazia');
    const renomeada=detectarTipo(buf).ext==='webp' ? adicionarExif(buf,pack,autor) : null;
    if(renomeada){
      await sock.sendMessage(jid,{sticker:renomeada},{quoted:msg});
    }else{
      await makeSticker(sock,jid,buf,msg,msg,{pack,author:autor});
    }
  }catch(e){
    console.log('❌ $rename: '+(e&&e.message||e));
    await responder(sock,jid,msg,vida.erro('renomear essa figurinha. Tenta de novo respondendo ela.'));
  }
 } };
