// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $s_audio: figurinha COM SOM EMBUTIDO (sound sticker do WhatsApp,
// liberado em 2026): responde um video com som e volta a figurinha
// animada com o audio do video dentro dela (ate 5s, toque pra
// ouvir), bio de quem usou + M4 BOT. A figurinha e gerada ja no
// tamanho que o WhatsApp salva (512x512, <=500KB, reduzindo
// fps/qualidade se precisar) e as duas midias sao conferidas
// antes de enviar. Se a montagem do formato novo falhar
// (cliente/servidor recusou), cai pro envio pareado: figurinha +
// audio separados, juntinhos. Nunca quebra.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const { makeSticker, extrairAudioInfo, criarFigurinhaBuffer, enviarFigurinhaComSom, temFfmpeg, MSG_SEM_FFMPEG, LIMITE_ANIMADA } = require('../utils/sticker');
const { baixarMidia } = require('../utils/midia');
module.exports = { name:'s_audio', aliases:['saudio','figurinhaaudio'], description:'Figurinha com som embutido (responde um video com som)',
 async run(sock,msg){
  const jid=msg.key.remoteJid;
  const q=msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
  const direto=msg.message?.videoMessage?{videoMessage:msg.message.videoMessage}
    :msg.message?.imageMessage?{imageMessage:msg.message.imageMessage}:null;
  const citado=q?.videoMessage?{videoMessage:q.videoMessage}
    :q?.imageMessage?{imageMessage:q.imageMessage}:null;
  const media=direto||citado;
  if(!media){
    await responder(sock,jid,msg,'Quer figurinha com som? 🎨🔊\n'+vida.SEP+'\nResponde um vídeo com som usando $s_audio: eu crio a figurinha animada com o áudio embutido nela, é só tocar pra ouvir!');
    return;
  }
  await responder(sock,jid,msg,vida.esperaFigurinha());
  try{
    const buf=await baixarMidia(sock,msg,media);
    if(!buf||!buf.length) throw new Error('midia vazia');
    if(!media.videoMessage){
      const fez=await makeSticker(sock,jid,buf,msg);
      if(fez) await responder(sock,jid,msg,'Figurinha criada! 🎨\n'+vida.SEP+'\nPra ter som embutido, responde um vídeo com som usando $s_audio 🔊');
      return;
    }
    if(!await temFfmpeg()){ await responder(sock,jid,msg,MSG_SEM_FFMPEG); return; }
    // Audio primeiro (opus mono 48kHz, ate 5s): o hash dele vai
    // no EXIF da figurinha com som.
    const audioInfo=await extrairAudioInfo(buf,5,'opus');
    // Figurinha animada de ate 5s (mesma duracao do som) e no
    // maximo 500KB pra dar pra salvar no WhatsApp.
    const webp=await criarFigurinhaBuffer(buf,msg,null,{animado:true,maxSegundos:5,maxBytes:LIMITE_ANIMADA});
    if(!webp){
      console.log('⚠️ $s_audio: figurinha de 5s nao coube em 500KB, tentando figurinha normal + audio pareado.');
      const fez=await makeSticker(sock,jid,buf,msg);
      if(fez&&audioInfo) await sock.sendMessage(jid,{audio:audioInfo.buffer,mimetype:audioInfo.mimetype,ptt:false,seconds:Math.max(1,Math.round(audioInfo.segundos))},{quoted:msg});
      return;
    }
    if(audioInfo){
      try{
        await enviarFigurinhaComSom(sock,jid,webp,audioInfo.buffer,msg);
        return; // figurinha com som entregue
      }catch(e){
        console.log('⚠️ $s_audio: som embutido nao foi ('+(e&&e.message||e)+'), mandando pareado. Figurinha '+Math.round(webp.length/1024)+'KB, audio '+Math.round(audioInfo.buffer.length/1024)+'KB.');
      }
    }
    // Fallback pareado: figurinha (bio normal) + audio separados.
    await sock.sendMessage(jid,{sticker:webp},{quoted:msg});
    if(audioInfo) await sock.sendMessage(jid,{audio:audioInfo.buffer,mimetype:audioInfo.mimetype,ptt:false,seconds:Math.max(1,Math.round(audioInfo.segundos))},{quoted:msg});
    else await responder(sock,jid,msg,'Figurinha criada! 🎨\n'+vida.SEP+'\nSó não consegui tirar o áudio desse vídeo. Tenta um vídeo com som da próxima vez 🔊');
  }catch(e){
    console.log('❌ $s_audio: '+(e&&e.message||e));
    await responder(sock,jid,msg,vida.erro('criar a figurinha com áudio. Tenta de novo com um vídeo curtinho.'));
  }
 } };
