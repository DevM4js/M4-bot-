// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const axios=require('axios');
module.exports={name:'serie',aliases:['series','tv'],description:'Busca serie/filme no TVMaze (gratis, sem chave)',
 async run(sock,msg,args){ const q=args.join(' '); if(!q){ await responder(sock,msg.key.remoteJid,msg,'Use: $serie <nome>\nEx: $serie breaking bad'); return; }
  try{ const r=await axios.get('https://api.tvmaze.com/search/shows',{params:{q:q},timeout:15000});
   const s=(r.data||[])[0]?.show; if(!s) throw new Error('vazio');
   const desc=(s.summary||'').replace(/<[^>]+>/g,'').slice(0,400);
   await responder(sock,msg.key.remoteJid,msg,`📺 *${s.name}*\n⭐ Nota: ${s.rating?.average||'—'} | 📅 ${s.premiered||'—'} | 🎭 ${(s.genres||[]).join(', ')||'—'}\n📡 ${s.network?.name||s.webChannel?.name||'—'}\n\n${desc}`);
  }catch(e){ await responder(sock,msg.key.remoteJid,msg,'Nao achei essa serie agora. Tente outro nome.'); } } };
