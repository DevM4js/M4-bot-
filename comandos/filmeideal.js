// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder, nomeUsuario } = require('../utils/header');
const OPCOES = [["Aventura épica", "Espada, jornada e trilha sonora gigante."], ["Comédia escrachada", "Rir até a barriga doer."], ["Terror sobrenatural", "Luz acesa depois, com certeza."], ["Romance que faz chorar", "Lenço do lado, coração aberto."], ["Ficção científica maluca", "Sua cabeça vai explodir (de um jeito bom)."], ["Crime e investigação", "Você tenta adivinhar o culpado antes do fim."], ["Animação emocionante", "Desenho que bate mais forte que filme 'sério'."], ["Drama baseado em fatos", "História real que marca."], ["Ação sem pausa", "Explosão, perseguição, repeat."], ["Fantasia mágica", "Um mundo novo pra morar por 2 horas."]];
// Resultado estavel no dia: mesmo nome + mesmo dia = mesmo destino.
function hashDia(s) { let h = 0; for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0; return Math.abs(h); }
module.exports = { name: "filmeideal", aliases: [], description: "O filme perfeito pra sua noite",
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const nome = nomeUsuario(msg);
  const hoje = new Date().toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' });
  const h = hashDia(nome + "filmeideal" + hoje + args.join(' ').toLowerCase());
  const [item, detalhe] = OPCOES[h % OPCOES.length];
  const pct = 62 + (h % 38);
  const barra = '█'.repeat(Math.round(pct / 10)) + '░'.repeat(10 - Math.round(pct / 10));
  await responder(sock, jid, msg, '🎬 *SEU FILME IDEAL*\n━━━━━━━━━━━━━━━\n👤 ' + nome + ', o destino escolheu pra você:\n\n✨ *' + item + '*\n💬 ' + detalhe + '\n\n🎯 Compatibilidade: *' + pct + '%*\n' + barra );
 } };
