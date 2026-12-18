// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder, nomeUsuario } = require('../utils/header');
const OPCOES = [["Cachorro vira-lata caramelo", "O patrimônio nacional. Leal até o fim."], ["Gato laranja caótico", "Um neurônio, muita fofura."], ["Calopsita cantora", "Assobia a música da casa."], ["Hamster bolinha", "Pequeno, fofo e trabalhador noturno."], ["Peixe betta colorido", "Uma obra de arte nadando."], ["Coelho orelhudo", "Maciez em forma de animal."], ["Tartaruga centenária", "Companhia pra vida toda (literalmente)."], ["Cachorro golden sorridente", "Felicidade com rabo abanando."], ["Gata siamesa elegante", "Ela manda na casa, você só mora."], ["Papagaio falante", "Vai repetir seus segredos pra visita."]];
// Resultado estavel no dia: mesmo nome + mesmo dia = mesmo destino.
function hashDia(s) { let h = 0; for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0; return Math.abs(h); }
module.exports = { name: "petideal", aliases: [], description: "O bichinho que combina com você",
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const nome = nomeUsuario(msg);
  const hoje = new Date().toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' });
  const h = hashDia(nome + "petideal" + hoje + args.join(' ').toLowerCase());
  const [item, detalhe] = OPCOES[h % OPCOES.length];
  const pct = 62 + (h % 38);
  const barra = '█'.repeat(Math.round(pct / 10)) + '░'.repeat(10 - Math.round(pct / 10));
  await responder(sock, jid, msg, '🐾 *SEU PET IDEAL*\n━━━━━━━━━━━━━━━\n👤 ' + nome + ', o destino escolheu pra você:\n\n✨ *' + item + '*\n💬 ' + detalhe + '\n\n🎯 Compatibilidade: *' + pct + '%*\n' + barra );
 } };
