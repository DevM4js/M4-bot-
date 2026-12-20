// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// GIF das interacoes normais (waifu.pics SFW, gratis, sem chave).
// As categorias SFW devolvem GIF: kiss, hug, pat, slap, bite, kill,
// bonk, dance, cry, smile, wave, poke.
// IMPORTANTE: o WhatsApp NAO toca arquivo .gif como mensagem de video
// (fica so carregando e nunca abre). Video no WhatsApp precisa ser MP4
// de verdade. Por isso o GIF e baixado e convertido para MP4 com o
// ffmpeg antes de enviar com gifPlayback (clipe em loop, igual GIF).
// Se a URL for imagem estatica (.jpg/.png), manda como imagem.
// Se o ffmpeg nao existir ou a conversao falhar, manda como imagem
// (nunca manda .gif como video). Se tudo falhar, devolve false e quem
// chamou manda so o texto.
const axios=require('axios');
const fs=require('fs');
const os=require('os');
const path=require('path');
const { execFile }=require('child_process');
const { promisify }=require('util');
const apis=require('./apis');
const {comprimirGifMp4}=require('./video');
const execFileAsync=promisify(execFile);
let ffmpegOK=null; // cache: null = ainda nao testado
async function temFfmpeg(){
  if(ffmpegOK!==null) return ffmpegOK;
  try{ await execFileAsync('ffmpeg',['-version'],{timeout:5000}); ffmpegOK=true; }
  catch(e){ ffmpegOK=false; }
  return ffmpegOK;
}
// Converte um buffer GIF em buffer MP4 (H.264, yuv420p, faststart,
// dimensoes pares). Devolve o MP4 ou null se nao der.
async function gifParaMp4(gifBuf){
  // GIF leve em loop: largura ~480px, poucos segundos, <2MB.
  return comprimirGifMp4(gifBuf,30000);
}
// Reserva nekos.life pras categorias que ela tem (se a waifu.pics
// cair, a brincadeira continua com GIF em vez de so texto).
const RESERVA_NEKOS={hug:'hug',kiss:'kiss',pat:'pat',slap:'slap',poke:'poke',cuddle:'cuddle',tickle:'tickle',feed:'feed',nom:'feed',bite:'pat',bonk:'slap',kick:'slap',bully:'slap',wave:'pat',smile:'pat',happy:'pat',wink:'pat',dance:'pat',cry:'pat',blush:'pat',smug:'pat',kill:'slap',glomp:'hug',handhold:'cuddle',highfive:'pat',yeet:'slap',cringe:'pat',awoo:'pat'};
async function buscarUrlsGif(categoria){
  // v2.18.50: antes buscava waifu (ate 2x12s) E nekos (12s)
  // SEMPRE, mesmo quando a waifu ja tinha respondido — cada
  // interacao pagava a reserva a toa. Agora: waifu 1 tentativa
  // de 8s; nekos so entra se a waifu falhar. Quem envia ainda
  // pode pedir a reserva se o download/conversao quebrar
  // (buscarReservaGif).
  try{
    const r=await axios.get(apis.get('waifu')+'/sfw/'+categoria,{timeout:8000});
    if(r.data&&r.data.url) return [r.data.url];
  }catch(e){ /* cai pra reserva */ }
  const reserva=await buscarReservaGif(categoria);
  return reserva?[reserva]:[];
}
async function buscarReservaGif(categoria){
  const catReserva=RESERVA_NEKOS[categoria];
  if(!catReserva) return null;
  try{
    const r=await axios.get('https://nekos.life/api/v2/img/'+catReserva,{timeout:8000});
    if(r.data&&r.data.url) return r.data.url;
  }catch(e){ /* sem reserva: quem chamou manda o texto */ }
  return null;
}
async function buscarUrlGif(categoria){
  const urls=await buscarUrlsGif(categoria);
  return urls[0]||null;
}
async function enviarGifSfw(sock,msg,categoria,caption,mentions){
  const mencoes=(mentions&&mentions.length)?{mentions}:{};
  let urls=await buscarUrlsGif(categoria);
  if(!urls.length) return false;
  for(const url of urls){
    try{
      if(/\.gif(\?|$)/i.test(url)){
        for(let tentativa=1; tentativa<=2; tentativa++){
          try{
            const g=await axios.get(url,{responseType:'arraybuffer',timeout:20000,maxContentLength:15*1024*1024,maxBodyLength:15*1024*1024});
            const mp4=await gifParaMp4(Buffer.from(g.data));
            if(mp4){
              await sock.sendMessage(msg.key.remoteJid,{video:mp4,mimetype:'video/mp4',gifPlayback:true,caption,...mencoes},{quoted:msg});
              return true;
            }
            break; // baixou mas nao converteu: tenta a proxima fonte
          }catch(e){ /* tenta de novo, depois a proxima fonte */ }
        }
        // GIF que nao converteu NAO vai como imagem .gif (fica
        // quebrado no WhatsApp): so manda se for a ultima fonte.
        if(url!==urls[urls.length-1]) continue;
      }
      await sock.sendMessage(msg.key.remoteJid,{image:{url:url},caption,...mencoes},{quoted:msg});
      return true;
    }catch(e){ /* tenta a proxima fonte */ }
  }
  // Principal quebrou no download/conversao: reserva entra so agora.
  const reserva=await buscarReservaGif(categoria);
  if(reserva&&!urls.includes(reserva)){
    try{ await sock.sendMessage(msg.key.remoteJid,{image:{url:reserva},caption,...mencoes},{quoted:msg}); return true; }catch(e){}
  }
  return false;
}
module.exports={enviarGifSfw,gifParaMp4,buscarUrlGif};
