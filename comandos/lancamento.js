// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const axios=require('axios');
module.exports={name:'lancamento',aliases:['foguete','rocket'],description:'Proximo lancamento de foguete (Launch Library, gratis)',
 async run(sock,msg){ try{ const r=await axios.get('https://ll.thespacedevs.com/2.2.0/launch/upcoming/',{params:{limit:1},timeout:12000});
   const l=(r.data.results||[])[0]; if(!l) throw new Error('vazio');
   const data=new Date(l.net).toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo'});
   await responder(sock,msg.key.remoteJid,msg,`🚀 *PRÓXIMO LANÇAMENTO*\n\n${l.name}\n📅 ${data}\n🏢 ${l.launch_service_provider?.name||'—'}\n🎯 Missão: ${l.mission?.name||'—'}\n📍 ${l.pad?.name||'—'}\n\nStatus: ${l.status?.name||'—'}`);
  }catch(e){ await responder(sock,msg.key.remoteJid,msg,'🚀 Não consegui ver os lançamentos agora.\nVê aqui: https://thespacedevs.com'); } } };
