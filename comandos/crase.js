// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'crase',aliases:[],description:'Regra da crase com exemplos',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'✏️ *CRASE (à)*\n\nCrase = preposição *a* + artigo *a(s)*. Teste: troque por *ao* (masculino). Se couber, tem crase.\n✅ Vou à escola. (Vou ao colégio.)\n❌ Vou a pé / a cavalo (sem artigo, sem crase).\n❌ Antes de verbo: Começou a chover.\n❌ Antes de palavra masculina: a prazo, a vista (no sentido de pagamento é *à vista* — locução).\n✅ Horas determinadas: às 15h. ✅ Locuções: à noite, às vezes, à toa.\n_Dica: *à* = a + a. Se não dá pra trocar por "ao", não usa._');
 } };
