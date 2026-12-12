// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Pergunta para a IA (Pollinations, gratis, sem chave, limite de
// 100 perguntas por dia). Devolve o texto (max 3000 chars) ou null
// se falhar. Usado pelo $ia e pela resposta inteligente do bot
// (quando alguem responde uma mensagem do bot ou menciona o bot).
const axios=require('axios');
const apis=require('./apis');
async function perguntar(pergunta){
  try{
    const r=await axios.get(apis.get('ia')+'/'+encodeURIComponent(pergunta),{timeout:30000});
    const txt=String(r.data||'').trim().slice(0,3000);
    if(!txt) return null;
    return txt;
  }catch(e){ return null; }
}
module.exports={perguntar};
