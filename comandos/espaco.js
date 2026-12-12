// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const axios=require('axios');
module.exports={name:'espaco',aliases:['space','nasa'],description:'Noticia de espaco (Spaceflight News, gratis)',
 async run(sock,msg){ try{ const r=await axios.get('https://api.spaceflightnewsapi.net/v4/articles/',{params:{limit:1},timeout:12000});
   const a=(r.data.results||[])[0]; if(!a) throw new Error('vazio');
   const data=new Date(a.published_at).toLocaleDateString('pt-BR');
   await responder(sock,msg.key.remoteJid,msg,`🚀 *${a.title}*\n\n📰 ${a.news_site} • ${data}\n\n${(a.summary||'').slice(0,400)}\n\n🔗 Leia mais: ${a.url}`);
  }catch(e){ await responder(sock,msg.key.remoteJid,msg,'🚀 Não consegui buscar notícia de espaço agora.\nVê as últimas aqui: https://spaceflightnewsapi.net'); } } };
