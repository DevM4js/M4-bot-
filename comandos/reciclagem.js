// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:"reciclagem",aliases:["lixeiras"],description:"Cores das lixeiras de coleta seletiva",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 await responder(sock,jid,msg,`♻️ *CORES DA COLETA SELETIVA*\n━━━━━━━━━━━━━━━\n🔵 *Azul* — papel e papelão\n🔴 *Vermelho* — plástico\n🟢 *Verde* — vidro\n🟡 *Amarelo* — metal\n🟤 *Marrom* — orgânico (restos de comida)\n⚫ *Preto* — madeira\n🟠 *Laranja* — resíduos perigosos (pilha, bateria)\n⚪ *Branco* — resíduos de saúde\n🟣 *Roxo* — radioativo\n🩶 *Cinza* — não reciclável / contaminado\n\n💡 *Antes de descartar:* enxágua embalagens, amassa latas e garrafas PET, e NUNCA joga vidro quebrado solto — embrulha em jornal/caixa e escreve "vidro".\n🔋 Pilha, bateria, remédio e eletrônico vão em ponto de coleta específico, nunca no lixo comum.`);
 } };
