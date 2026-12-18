// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder, nomeUsuario } = require('../utils/header');
const OPCOES = [["Vermelho", "Paixão, coragem e presença. Hoje ninguém te ignora."], ["Azul", "Calma e confiança. Sua palavra vale ouro."], ["Verde", "Esperança e dinheiro no caminho."], ["Amarelo", "Alegria contagiante, sol em pessoa."], ["Roxo", "Mistério e criatividade no talo."], ["Preto", "Elegância e poder silencioso."], ["Branco", "Paz e recomeço limpo."], ["Laranja", "Energia e apetite por viver."], ["Rosa", "Carinho e charme natural."], ["Dourado", "Hoje é dia de brilhar e faturar."]];
// Resultado estavel no dia: mesmo nome + mesmo dia = mesmo destino.
function hashDia(s) { let h = 0; for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0; return Math.abs(h); }
module.exports = { name: "corfavorita", aliases: [], description: "A cor que combina com sua energia de hoje",
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const nome = nomeUsuario(msg);
  const hoje = new Date().toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' });
  const h = hashDia(nome + "corfavorita" + hoje + args.join(' ').toLowerCase());
  const [item, detalhe] = OPCOES[h % OPCOES.length];
  const pct = 62 + (h % 38);
  const barra = '█'.repeat(Math.round(pct / 10)) + '░'.repeat(10 - Math.round(pct / 10));
  await responder(sock, jid, msg, '🎨 *SUA COR DA SORTE*\n━━━━━━━━━━━━━━━\n👤 ' + nome + ', o destino escolheu pra você:\n\n✨ *' + item + '*\n💬 ' + detalhe + '\n\n🎯 Compatibilidade: *' + pct + '%*\n' + barra );
 } };
