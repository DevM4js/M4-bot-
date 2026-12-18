// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder, nomeUsuario } = require('../utils/header');
const OPCOES = [["Desenhar", "Um lápis e o mundo vira seu."], ["Tocar violão", "Três acordes e já vira festa."], ["Jardinagem", "Plantar é terapia com terra na mão."], ["Fotografia", "Você enxerga beleza onde ninguém vê."], ["Cozinhar", "Receita nova toda semana."], ["Ler", "Mil vidas numa só."], ["Colecionar figurinhas", "Nostalgia que cabe no bolso."], ["Dançar", "O corpo fala o que a boca não diz."], ["Montar quebra-cabeça", "Paciência de monge, satisfação de rei."], ["Escrever histórias", "Sua cabeça é um cinema."]];
// Resultado estavel no dia: mesmo nome + mesmo dia = mesmo destino.
function hashDia(s) { let h = 0; for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0; return Math.abs(h); }
module.exports = { name: "hobbyideal", aliases: [], description: "Um hobby novo pra sua vida ficar mais leve",
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const nome = nomeUsuario(msg);
  const hoje = new Date().toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' });
  const h = hashDia(nome + "hobbyideal" + hoje + args.join(' ').toLowerCase());
  const [item, detalhe] = OPCOES[h % OPCOES.length];
  const pct = 62 + (h % 38);
  const barra = '█'.repeat(Math.round(pct / 10)) + '░'.repeat(10 - Math.round(pct / 10));
  await responder(sock, jid, msg, '🎨 *SEU HOBBY IDEAL*\n━━━━━━━━━━━━━━━\n👤 ' + nome + ', o destino escolheu pra você:\n\n✨ *' + item + '*\n💬 ' + detalhe + '\n\n🎯 Compatibilidade: *' + pct + '%*\n' + barra );
 } };
