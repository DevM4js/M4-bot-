// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Audio com a voz do Google (Google Translate TTS, gratis, sem chave).
// O TTS do Google so aceita ate 200 caracteres por pedido, entao o
// texto e quebrado em pedacos (sem cortar palavras) e os audios sao
// juntados. Limite total: 500 caracteres.
const { responder } = require('../utils/header');
const apis=require('../utils/apis');
const vida=require('../utils/vida');
const axios=require('axios');
const UA='Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36';
function quebrar(texto,max){
  const palavras=texto.split(/\s+/); const partes=[]; let atual='';
  for(const p of palavras){
    if((atual+' '+p).trim().length>max){ if(atual) partes.push(atual.trim()); atual=p; }
    else atual=(atual+' '+p).trim();
  }
  if(atual) partes.push(atual.trim());
  return partes;
}
module.exports={name:'audio',aliases:['falar','voz','tts'],description:'Gera audio com a voz do Google: $audio <texto>',
 async run(sock,msg,args){ const texto=args.join(' ').trim(); if(!texto){ await responder(sock,msg.key.remoteJid,msg,'Use: $audio <texto>\nEx: $audio Joao gay\nLimite: 500 caracteres.'); return; }
  if(texto.length>500){ await responder(sock,msg.key.remoteJid,msg,'Texto muito grande 😅\nLimite: 500 caracteres.'); return; }
  await responder(sock,msg.key.remoteJid,msg,vida.espera('seu audio'));
  try{
    const partes=quebrar(texto,200); const bufs=[];
    for(const p of partes){
      const r=await axios.get(apis.get('audio')+'/translate_tts',{params:{ie:'UTF-8',tl:'pt-BR',client:'tw-ob',q:p},responseType:'arraybuffer',timeout:15000,headers:{'User-Agent':UA}});
      const buf=Buffer.from(r.data);
      if(!buf.length) throw new Error('audio vazio');
      bufs.push(buf);
    }
    const audio=Buffer.concat(bufs);
    await sock.sendMessage(msg.key.remoteJid,{audio:audio,mimetype:'audio/mpeg',ptt:true},{quoted:msg});
  }catch(e){ await responder(sock,msg.key.remoteJid,msg,vida.erro('gerar o audio agora. Tenta de novo daqui a pouco.')); } } };
