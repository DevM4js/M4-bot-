// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// IA que gera foto a partir da descricao ($imagem um gato de oculos).
// API gratuita sem chave (Pollinations, registrada em utils/apis.js
// como "imagem", o dono pode trocar a URL com $mudarapi).
// 512x512 e o tamanho que a API gratuita aceita (1024 responde 402).
// As vezes a API responde limite: tenta de novo 1 vez.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const axios = require('axios');
const apis = require('../utils/apis');
function ehImagem(buf){
  if(!buf||buf.length<4) return false;
  const jpeg=buf[0]===0xFF&&buf[1]===0xD8;
  const png=buf[0]===0x89&&buf[1]===0x50&&buf[2]===0x4E&&buf[3]===0x47;
  return jpeg||png;
}
module.exports={name:'imagem',aliases:['gerarimagem','iaimagem','desenhar'],description:'IA gera uma foto a partir da descricao',
 async run(sock,msg,args){
  const jid=msg.key.remoteJid;
  const desc=(args||[]).join(' ').trim();
  if(!desc){
    await responder(sock,jid,msg,'🎨 Me diz o que você quer que eu desenhe!\nExemplo: $imagem um gato de óculos na praia');
    return;
  }
  await responder(sock,jid,msg,vida.espera('sua imagem'));
  const base=apis.get('imagem');
  const url=`${base}/prompt/${encodeURIComponent(desc)}?width=512&height=512&nologo=true&seed=${Math.floor(Math.random()*1000000)}`;
  let buf=null;
  for(let tentativa=0;tentativa<2&&!buf;tentativa++){
    try{
      const r=await axios.get(url,{responseType:'arraybuffer',timeout:60000});
      const b=Buffer.from(r.data);
      if(ehImagem(b)) buf=b;
    }catch(e){}
    if(!buf&&tentativa===0) await new Promise(res=>setTimeout(res,4000));
  }
  if(!buf){
    await responder(sock,jid,msg,vida.erro('gerar a imagem agora, a IA tá lotada. Tenta de novo daqui a pouco.'));
    return;
  }
  await sock.sendMessage(jid,{image:buf,caption:`🎨 ${desc}`},{quoted:msg});
 }};
