// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const fs=require('fs');
module.exports={name:'statusbot',aliases:['status'],description:'Status do bot (online, comandos, tempo ligado)',
 async run(sock,msg){ const up=Math.floor(process.uptime()); const h=Math.floor(up/3600), m=Math.floor((up%3600)/60), s=up%60;
  let total=0; try{ total=fs.readdirSync('./comandos').filter(f=>f.endsWith('.js')).length; }catch(e){}
  await responder(sock,msg.key.remoteJid,msg,`🤖 *STATUS DO M4 BOT*\n\n✅ Online\n⏱️ Ligado ha: ${h}h ${m}m ${s}s\n📦 Comandos: ${total} arquivos\n💾 Memoria: ${Math.round(process.memoryUsage().heapUsed/1024/1024)} MB`); } };
