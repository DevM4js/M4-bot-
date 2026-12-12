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
  if(!gifBuf || gifBuf.length<100) return null;
  if(!(await temFfmpeg())) return null;
  const base=path.join(os.tmpdir(),'m4bot-gif-'+Date.now()+'-'+Math.random().toString(36).slice(2,8));
  const inp=base+'.gif', out=base+'.mp4';
  try{
    fs.writeFileSync(inp,gifBuf);
    await execFileAsync('ffmpeg',['-y','-i',inp,'-movflags','faststart','-pix_fmt','yuv420p','-vf','scale=trunc(iw/2)*2:trunc(ih/2)*2','-c:v','libx264','-an',out],{timeout:30000});
    const mp4=fs.readFileSync(out);
    if(mp4.length<1000) return null;
    if(mp4.toString('ascii',4,8)!=='ftyp') return null; // confere se e MP4 mesmo
    return mp4;
  }catch(e){ return null; }
  finally{
    try{ fs.unlinkSync(inp); }catch(e){}
    try{ fs.unlinkSync(out); }catch(e){}
  }
}
// Reserva nekos.life pras categorias que ela tem (se a waifu.pics
// cair, a brincadeira continua com GIF em vez de so texto).
const RESERVA_NEKOS={hug:'hug',kiss:'kiss',pat:'pat',slap:'slap',poke:'poke',cuddle:'cuddle',tickle:'tickle',feed:'feed',nom:'feed',bite:'pat',bonk:'slap',kick:'slap',bully:'slap',wave:'pat',smile:'pat',happy:'pat',wink:'pat',dance:'pat',cry:'pat',blush:'pat',smug:'pat',kill:'slap',glomp:'hug',handhold:'cuddle',highfive:'pat',yeet:'slap',cringe:'pat',awoo:'pat'};
async function buscarUrlGif(categoria){
  // Rede movel e lenta e instavel: timeout folgado e 1 retry na
  // waifu.pics; depois a reserva nekos.life. (Na VM a waifu.pics
  // pode nao responder por proxy, mas no celular funciona.)
  for(let tentativa=1; tentativa<=2; tentativa++){
    try{
      const r=await axios.get(apis.get('waifu')+'/sfw/'+categoria,{timeout:15000});
      if(r.data&&r.data.url) return r.data.url;
    }catch(e){ /* tenta de novo, depois reserva */ }
  }
  const catReserva=RESERVA_NEKOS[categoria];
  if(catReserva){
    try{
      const r=await axios.get('https://nekos.life/api/v2/img/'+catReserva,{timeout:12000});
      if(r.data&&r.data.url) return r.data.url;
    }catch(e){ /* sem reserva: quem chamou manda o texto */ }
  }
  return null;
}
async function enviarGifSfw(sock,msg,categoria,caption){
  const url=await buscarUrlGif(categoria);
  if(!url) return false;
  try{
    if(/\.gif(\?|$)/i.test(url)){
      for(let tentativa=1; tentativa<=2; tentativa++){
        try{
          const g=await axios.get(url,{responseType:'arraybuffer',timeout:30000,maxContentLength:15*1024*1024,maxBodyLength:15*1024*1024});
          const mp4=await gifParaMp4(Buffer.from(g.data));
          if(mp4){
            await sock.sendMessage(msg.key.remoteJid,{video:mp4,mimetype:'video/mp4',gifPlayback:true,caption},{quoted:msg});
            return true;
          }
          break; // baixou mas nao converteu (sem ffmpeg): cai pra imagem
        }catch(e){ /* tenta de novo, depois cai pra imagem */ }
      }
    }
    await sock.sendMessage(msg.key.remoteJid,{image:{url:url},caption},{quoted:msg});
    return true;
  }catch(e){ return false; }
}
module.exports={enviarGifSfw,gifParaMp4,buscarUrlGif};
