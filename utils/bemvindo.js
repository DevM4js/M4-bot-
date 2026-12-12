// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const fs=require('fs'); const path=require('path');
const file=path.join(__dirname,'../database/bemvindo.json');
const fotoDir=path.join(__dirname,'../database/bemvindo_fotos');
function load(){ try{ return JSON.parse(fs.readFileSync(file,'utf-8')); }catch(e){ return {}; } }
function save(d){ fs.mkdirSync(path.dirname(file),{recursive:true}); fs.writeFileSync(file,JSON.stringify(d,null,2)); }
function get(jid){
  const d=load(); if(!d[jid]) d[jid]={
    bemvindo:{on:true,text:'👋 Bem-vindo(a), {nome}! Seja bem-vindo(a) ao grupo {grupo} 🎉\nLeia as regras e se divirta!',foto:''},
    saida:{on:true,text:'👋 {nome} saiu do grupo {grupo}. Ate mais! 😢',foto:''}
  };
  return d[jid];
}
function set(jid, data){ const d=load(); d[jid]=data; save(d); }
function format(text, nome, grupo){ return (text||'').replaceAll('{nome}',nome).replaceAll('@nome',nome).replaceAll('{grupo}',grupo).replaceAll('@grupo',grupo).replaceAll('{numero}',nome); }
async function isAdmin(sock, jid, sender){
  // Delega pro utils/grupo, que reconhece ADM mesmo com LID/sufixo.
  try{ return await require('./grupo').ehAdmin(sock,jid,sender); }catch(e){ return false; }
}
// Mídia marcada: responde uma foto/GIF/vídeo curto com o comando,
// ou manda a mídia com o comando na legenda. Sem precisar de link.
// No WhatsApp, GIF chega como videoMessage com gifPlayback (mp4),
// mas também aceitamos gif de verdade (mimetype image/gif).
function detectarMidia(msg){
  const { midiaMarcada:achar }=require('./midia');
  const container=achar(msg.message,['imageMessage','videoMessage']);
  if(!container) return null;
  if(container.imageMessage){
    const img=container.imageMessage;
    return { media:container, tipo:'imagem', ext:/png/i.test(img.mimetype||'')?'png':'jpg' };
  }
  const vid=container.videoMessage;
  const ehGif=!!vid.gifPlayback||/gif/i.test(vid.mimetype||'');
  return { media:container, tipo:ehGif?'gif':'video', ext:/gif/i.test(vid.mimetype||'')?'gif':'mp4' };
}
// Devolve {buf,tipo,ext}, null se nao tinha midia marcada, ou
// {erroDownload:true} se tinha midia mas o download falhou — assim
// o comando explica o problema certo em vez de fingir que nao viu.
async function midiaMarcada(sock, msg){
  const d=detectarMidia(msg);
  if(!d) return null;
  try{
    const buf=await require('./midia').baixarMidia(sock,msg,d.media);
    if(!buf||!buf.length) return { erroDownload:true };
    return { buf, tipo:d.tipo, ext:d.ext };
  }catch(e){ return { erroDownload:true }; }
}
// Compatibilidade: foto marcada (só o buffer).
async function fotoMarcada(sock, msg){
  const m=await midiaMarcada(sock,msg);
  return m&&m.buf?m.buf:null;
}
function caminhoMidia(jid, tipo, ext){
  const safe=jid.replace(/[^0-9a-z]/gi,'_');
  return path.join(fotoDir, `${safe}_${tipo}.${ext}`);
}
function salvarMidia(jid, tipo, buf, ext){
  fs.mkdirSync(fotoDir,{recursive:true});
  // Apaga mídia antiga de outra extensão pra não sobrar arquivo velho.
  removerArquivosMidia(jid,tipo);
  const p=caminhoMidia(jid,tipo,ext||'jpg');
  fs.writeFileSync(p, buf);
  return 'local:'+path.relative(path.join(__dirname,'..'), p).replace(/\\/g,'/');
}
function salvarFoto(jid, tipo, buf){ return salvarMidia(jid,tipo,buf,'jpg'); }
function removerArquivosMidia(jid, tipo){
  for(const ext of ['jpg','jpeg','png','webp','gif','mp4','mov','webm']){
    try{ fs.unlinkSync(caminhoMidia(jid,tipo,ext)); }catch(e){}
  }
}
function removerMidia(jid, tipo){
  removerArquivosMidia(jid,tipo);
  const cfg=get(jid);
  cfg[tipo].foto='';
  delete cfg[tipo].fotoPessoa;
  set(jid,cfg);
}
// $ftbv / $ftback: ADM (ou dono) marca foto/GIF/vídeo curto e salva
// como mídia do bem-vindo/saída do grupo. "remover" apaga.
async function comandoMidia(sock, msg, args, tipo){
  const { responder }=require('./header');
  const vida=require('./vida');
  const cmd=tipo==='bemvindo'?'ftbv':'ftback';
  const rotulo=tipo==='bemvindo'?'bem-vindo':'saída';
  const doRotulo=tipo==='bemvindo'?'do bem-vindo':'da saída';
  const jid=msg.key.remoteJid;
  if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'Use dentro de um grupo.'); return; }
  if(!await require('./grupo').podeAdmin(sock,msg)){
    await responder(sock,jid,msg,`🔒 Opa! A foto ${doRotulo} quem troca é ADM do grupo (ou o dono do bot). Pede pra um ADM aí! 🛡️`);
    return;
  }
  const sub=(args[0]||'').toLowerCase();
  if(sub==='remover'||sub==='semfoto'||sub==='apagar'){
    removerMidia(jid,tipo);
    await responder(sock,jid,msg,`✅ Mídia ${doRotulo} removida, agora é só texto.`);
    return;
  }
  let m=null;
  try{ m=await midiaMarcada(sock,msg); }catch(e){ m={ erroDownload:true }; }
  if(m&&m.erroDownload){
    await responder(sock,jid,msg,`Eita, achei a mídia mas não consegui baixar ela 😅\n${vida.SEP}\nManda de novo com a legenda $${cmd}, ou responde ela com $${cmd}, que eu tento outra vez.`);
    return;
  }
  if(!m){
    await responder(sock,jid,msg,
      `📸 Pra trocar a mídia ${doRotulo}, sem link:\n${vida.SEP}\n`+
      `1️⃣ Responde uma foto, GIF ou vídeo curto com $${cmd}\n`+
      `2️⃣ Ou manda a mídia com a legenda $${cmd}\n\n`+
      `Pra tirar: $${cmd} remover`);
    return;
  }
  const cfg=get(jid);
  cfg[tipo].foto=salvarMidia(jid,tipo,m.buf,m.ext); cfg[tipo].fotoPessoa=false;
  set(jid,cfg);
  const nomeMidia=m.tipo==='imagem'?'Foto':(m.tipo==='gif'?'GIF':'Vídeo');
  await responder(sock,jid,msg,`✅ ${nomeMidia} ${doRotulo} salva! 🎉\nAgora quem ${tipo==='bemvindo'?'entrar':'sair'} recebe ela com a mensagem. Testa com $${tipo} teste 👀`);
}
// Manda bem-vindo/saida: imagem vai como imagem, GIF convertido pra
// MP4 com gifPlayback (WhatsApp não toca .gif como vídeo), vídeo
// curto como vídeo em loop. Link antigo continua como imagem.
async function enviar(sock, jid, tipo, partJid, grupo){
  const cfg=get(jid); const c=cfg[tipo==='bemvindo'?'bemvindo':'saida'];
  if(!c.on) return;
  const nome='@'+String(partJid||'').split('@')[0];
  const txt=format(c.text, nome, grupo);
  const foto=c.foto||'';
  // Padrao: foto de perfil de quem entrou/saiu (ou padrao sem
  // foto) acompanhando o texto. Midia custom do $ftbv/$ftback so
  // entra se o ADM escolheu ela (fotoPessoa===false).
  if(c.fotoPessoa!==false || !foto){
    try{
      const { obterFoto }=require('./fotoPerfil');
      const f=await obterFoto(sock,[partJid]);
      await sock.sendMessage(jid,{image:f.image,caption:txt,mentions:[partJid]});
      return;
    }catch(e){ /* cai pro fluxo antigo abaixo */ }
  }
  if(foto.startsWith('local:')){
    const p=path.join(__dirname,'..', foto.slice(6));
    if(fs.existsSync(p)){
      const buf=fs.readFileSync(p);
      const ext=path.extname(p).slice(1).toLowerCase();
      if(ext==='gif'){
        let mp4=null;
        try{ mp4=await require('./gif').gifParaMp4(buf); }catch(e){ mp4=null; }
        if(mp4){ await sock.sendMessage(jid,{video:mp4,mimetype:'video/mp4',gifPlayback:true,caption:txt,mentions:[partJid]}); return; }
        // Sem ffmpeg/conversão: manda o texto pra não quebrar.
        await sock.sendMessage(jid,{text:txt,mentions:[partJid]}); return;
      }
      if(['mp4','mov','webm'].includes(ext)){
        await sock.sendMessage(jid,{video:buf,mimetype:'video/mp4',gifPlayback:true,caption:txt,mentions:[partJid]}); return;
      }
      await sock.sendMessage(jid,{image:buf,caption:txt,mentions:[partJid]}); return;
    }
  }
  if(foto.startsWith('http')){
    await sock.sendMessage(jid,{image:{url:foto},caption:txt,mentions:[partJid]}); return;
  }
  await sock.sendMessage(jid,{text:txt,mentions:[partJid]});
}
module.exports={load,save,get,set,format,isAdmin,detectarMidia,midiaMarcada,fotoMarcada,salvarFoto,salvarMidia,removerMidia,comandoMidia,enviar};
