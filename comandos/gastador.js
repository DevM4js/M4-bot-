// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { resolverAlvo } = require('../utils/mencao');
const EXTRAS = [
 "aquela promoção 'só hoje'",
 "um lanche às 23h pelo app",
 "mais um tênis igual aos outros cinco",
 "assinatura que esqueceu de cancelar"
];
const NIVEIS = [
 [
  0,
  "Mão de vaca",
  "Seu dinheiro tem medo de sair da carteira, e com razão."
 ],
 [
  30,
  "Gasto consciente",
  "Gasta, mas pensa duas vezes antes de passar o cartão."
 ],
 [
  60,
  "Amigo do pix",
  "Viu, gostou, comprou: o arrependimento vem no boleto."
 ],
 [
  85,
  "Terror do banco",
  "Seu cartão de crédito pede férias toda semana."
 ]
];
function hashDia(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
module.exports = {
  name: 'gastador',
  aliases: [],
  description: "% gastador @pessoa",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Você';
    const alvoInfo = await resolverAlvo(sock, msg, args, eu);
    const hoje = new Date().toISOString().slice(0, 10);
    const ident = alvoInfo.jid || (alvoInfo.temAlvo ? alvoInfo.texto.toLowerCase() : (msg.key.participant || msg.key.remoteJid));
    const h = hashDia('gastador|' + hoje + '|' + ident);
    const pct = h % 101;
    const barra = '█'.repeat(Math.round(pct / 10)) + '░'.repeat(10 - Math.round(pct / 10));
    let nivel = NIVEIS[0];
    for (const n of NIVEIS) if (pct >= n[0]) nivel = n;
    const extra = EXTRAS[h % EXTRAS.length];
    const texto = `💸 *GASTANÇA DO DIA*\n━━━━━━━━━━━━━━━\n👤 ${alvoInfo.texto}\n📊 *${pct}%* ${barra}\n🏷️ Nível: *${nivel[1]}*\n💬 ${nivel[2]}\n🛍️ Compra por impulso favorita: ${extra}\n\n📅 Resultado fixo de hoje — amanhã muda!`;
    if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
    else await responder(sock, msg.key.remoteJid, msg, texto);
  },
};
