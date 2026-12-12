// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const axios=require('axios');
const vida=require('../utils/vida');
module.exports={name:'spotify',aliases:['spot'],description:'Busca musica no Spotify (previa gratis via iTunes, sem chave)',
 async run(sock,msg,args){ const q=args.join(' '); if(!q){ await responder(sock,msg.key.remoteJid,msg,'Use: $spotify <musica ou artista>'); return; }
  await responder(sock,msg.key.remoteJid,msg,vida.esperaMusica());
  try{ const r=await axios.get('https://itunes.apple.com/search',{params:{term:q,media:'music',limit:1},timeout:12000});
   const m=(r.data.results||[])[0]; if(!m) throw new Error('vazio');
   await responder(sock,msg.key.remoteJid,msg,`🎵 *${m.trackName}* — ${m.artistName}\n💿 Album: ${m.collectionName||'—'}\n▶️ Previa: ${m.previewUrl||'sem previa'}\n🔗 Ouvir: ${m.trackViewUrl||''}`);
  }catch(e){ await responder(sock,msg.key.remoteJid,msg,'Nao achei essa musica agora. Tente outro nome.'); } } };
