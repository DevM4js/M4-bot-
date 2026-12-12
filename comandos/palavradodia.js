// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const axios=require('axios');
const lista=['serenidade','efêmero','saudade','coragem','esperança','quimera','altruísmo','melancolia','eufemismo','paradoxo'];
// Significados locais (fallback se a API estiver fora do ar).
const local={'serenidade':'Estado de calma e tranquilidade.','efêmero':'Que dura um só dia. Passageiro, transitório.','saudade':'Lembrança triste e suave de quem está distante, com desejo de rever.','coragem':'Força para enfrentar o medo e as dificuldades.','esperança':'Confiança de que algo bom vai acontecer.','quimera':'Sonho ou fantasia impossível.','altruísmo':'Preocupação com o bem dos outros, sem pensar em si.','melancolia':'Tristeza suave e profunda.','eufemismo':'Palavra suave usada no lugar de uma dura.','paradoxo':'Ideia que parece contraditória, mas pode ser verdadeira.'};
// Dicionario Aberto (gratis, em portugues): devolve a definicao dentro do XML.
function extrairDef(xml){
  if(!xml) return '';
  const m=xml.match(/<def>([\s\S]*?)<\/def>/);
  if(!m) return '';
  const txt=m[1].replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
  return txt.split('. ')[0].replace(/\.$/,'')+'.';
}
module.exports={name:'palavradodia',aliases:['palavra','vocabulario'],description:'Palavra do dia com significado (dicionario gratis)',
 async run(sock,msg){ const p=lista[new Date().getDate()%lista.length];
  try{ const r=await axios.get('https://api.dicionario-aberto.net/word/'+encodeURIComponent(p),{timeout:12000});
   const xml=(Array.isArray(r.data)?r.data[0]:r.data)?.xml||'';
   const d=extrairDef(xml)||local[p]||'';
   await responder(sock,msg.key.remoteJid,msg,`📖 *PALAVRA DO DIA: ${p.toUpperCase()}*\n\n${d||'Palavra bonita do portugues. Use ela hoje!'}`);
  }catch(e){ await responder(sock,msg.key.remoteJid,msg,`📖 *PALAVRA DO DIA: ${p.toUpperCase()}*\n\n${local[p]||'Aprenda uma palavra nova todo dia com $palavradodia!'}`); } } };
