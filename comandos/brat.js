// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const { makeSticker } = require('../utils/sticker');
const axios=require('axios');
module.exports={name:'brat',aliases:['bratsticker'],description:'Figurinha estilo brat (fundo verde, texto preto)',
 async run(sock,msg,args){
  const jid=msg.key.remoteJid; const texto=args.join(' ')||'brat';
  // Popcat (endpoint /brat) esta fora do ar: fallback com dummyimage (verde brat #8ACE00, texto preto).
  const urls=[
    'https://dummyimage.com/512x512/8ACE00/000000?text='+encodeURIComponent(texto.slice(0,30)),
    'https://api.popcat.xyz/brat?text='+encodeURIComponent(texto),
  ];
  await responder(sock,jid,msg,vida.esperaFigurinha());
  for(const url of urls){
    try{
      const r=await axios.get(url,{responseType:'arraybuffer',timeout:15000});
      if(r.data && r.data.length>500){ await makeSticker(sock,jid,Buffer.from(r.data),msg); return; }
    }catch(e){}
  }
  await responder(sock,jid,msg,vida.erro('gerar a brat agora.'));
 } };
