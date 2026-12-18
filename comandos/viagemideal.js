// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder, nomeUsuario } = require('../utils/header');
const OPCOES = [["Praia paradisíaca no Nordeste", "Pé na areia, água morna e zero pressa."], ["Montanhas com neve", "Chocolate quente e vista de filme."], ["Cidade histórica europeia", "Cada rua é um museu a céu aberto."], ["Floresta amazônica", "Natureza gigante te lembrando seu tamanho."], ["Deserto sob as estrelas", "Silêncio que abraça."], ["Ilha no Caribe", "Turquesa em todos os tons."], ["Road trip pelo Brasil", "Estrada, playlist e posto de gasolina gourmet."], ["Japão na época das cerejeiras", "Beleza que dura pouco e marca pra sempre."], ["Fazenda no interior", "Café coado, rede e céu estrelado."], ["Cruzeiro pelo mar", "Hotel que navega."]];
// Resultado estavel no dia: mesmo nome + mesmo dia = mesmo destino.
function hashDia(s) { let h = 0; for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0; return Math.abs(h); }
module.exports = { name: "viagemideal", aliases: [], description: "O destino que combina com você",
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const nome = nomeUsuario(msg);
  const hoje = new Date().toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' });
  const h = hashDia(nome + "viagemideal" + hoje + args.join(' ').toLowerCase());
  const [item, detalhe] = OPCOES[h % OPCOES.length];
  const pct = 62 + (h % 38);
  const barra = '█'.repeat(Math.round(pct / 10)) + '░'.repeat(10 - Math.round(pct / 10));
  await responder(sock, jid, msg, '✈️ *SUA VIAGEM IDEAL*\n━━━━━━━━━━━━━━━\n👤 ' + nome + ', o destino escolheu pra você:\n\n✨ *' + item + '*\n💬 ' + detalhe + '\n\n🎯 Compatibilidade: *' + pct + '%*\n' + barra );
 } };
