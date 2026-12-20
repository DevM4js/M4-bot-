// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'usodavirgula',aliases:[],description:'Quando usar (e não usar) a vírgula',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'✏️ *USO DA VÍRGULA*\n\n✅ Separar itens de lista: Comprei arroz, feijão e carne.\n✅ Isolar vocativo: Maria, vem cá!\n✅ Isolar explicação (aposto): São Paulo, maior cidade do país, ...\n✅ Antes de mas/porém/pois: Queria ir, mas choveu.\n✅ Adjunto deslocado no início: Ontem à noite, saímos.\n❌ NUNCA entre sujeito e verbo: ~~O aluno, chegou~~.\n❌ NUNCA entre verbo e complemento: ~~Comprei, um livro~~.');
 } };
