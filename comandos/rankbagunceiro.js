// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
function hashDia(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
module.exports = {
  name: 'rankbagunceiro',
  aliases: [],
  description: "Top 10 mais bagunceiros do grupo (zoeira do dia)",
  async run(sock, msg, args) {
    const jid = msg.key.remoteJid;
    if (!jid.endsWith('@g.us')) {
      await responder(sock, jid, msg, `🌪️ *RANK BAGUNCEIRO*\n━━━━━━━━━━━━━━━\n⚠️ Esse rank é só pra grupo, porque precisa dos participantes pra montar o top 10. Chama o bot num grupo e tenta de novo!`);
      return;
    }
    let participantes = [];
    try {
      const meta = await sock.groupMetadata(jid);
      participantes = (meta && meta.participants) || [];
    } catch (e) { participantes = []; }
    const ids = participantes.map(p => p.id).filter(Boolean);
    if (!ids.length) {
      await responder(sock, jid, msg, `🌪️ *RANK BAGUNCEIRO*\n━━━━━━━━━━━━━━━\n😕 Não consegui listar os participantes do grupo agora. Tenta de novo daqui a pouquinho!`);
      return;
    }
    const hoje = new Date().toISOString().slice(0, 10);
    const lista = ids.map(id => ({ id, pct: hashDia('rankbagunceiro|' + hoje + '|' + id) % 101 }))
      .sort((a, b) => b.pct - a.pct).slice(0, 10);
    const medalhas = ['🥇','🥈','🥉'];
    const linhas = lista.map((p, i) => `${medalhas[i] || '🏅'} *${i + 1}º* @${p.id.split('@')[0]} — *${p.pct}%*`);
    const texto = `🌪️ *RANK BAGUNCEIRO DO DIA*\n━━━━━━━━━━━━━━━\n${linhas.join('\n')}\n\n👑 O furacão oficial do grupo mora no topo dessa lista!\n📅 O rank muda todo dia — amanhã pode ser você!`;
    await sock.sendMessage(jid, { text: texto, mentions: lista.map(p => p.id) }, { quoted: msg });
  },
};
