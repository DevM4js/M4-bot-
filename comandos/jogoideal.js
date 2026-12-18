// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder, nomeUsuario } = require('../utils/header');
const OPCOES = [["RPG de mundo aberto", "Você some por 200 horas e volta feliz."], ["Jogo de corrida", "Reflexo e adrenalina."], ["Battle royale", "Último de pé, coração a mil."], ["Jogo de fazendinha aconchegante", "Plantar, colher e relaxar."], ["Terror psicológico", "Você gosta de sofrer (no jogo)."], ["Estratégia em tempo real", "Sua cabeça é um tabuleiro de guerra."], ["Plataforma retrô", "Nostalgia e precisão."], ["Simulador de vida", "Controlar vidinhas é seu prazer."], ["Jogo de luta", "Combo decorado, rival no chão."], ["Puzzle inteligente", "Seu cérebro pede desafio."]];
// Resultado estavel no dia: mesmo nome + mesmo dia = mesmo destino.
function hashDia(s) { let h = 0; for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0; return Math.abs(h); }
module.exports = { name: "jogoideal", aliases: [], description: "O tipo de jogo feito pra você",
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const nome = nomeUsuario(msg);
  const hoje = new Date().toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' });
  const h = hashDia(nome + "jogoideal" + hoje + args.join(' ').toLowerCase());
  const [item, detalhe] = OPCOES[h % OPCOES.length];
  const pct = 62 + (h % 38);
  const barra = '█'.repeat(Math.round(pct / 10)) + '░'.repeat(10 - Math.round(pct / 10));
  await responder(sock, jid, msg, '🎮 *SEU JOGO IDEAL*\n━━━━━━━━━━━━━━━\n👤 ' + nome + ', o destino escolheu pra você:\n\n✨ *' + item + '*\n💬 ' + detalhe + '\n\n🎯 Compatibilidade: *' + pct + '%*\n' + barra );
 } };
