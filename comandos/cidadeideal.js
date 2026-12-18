// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder, nomeUsuario } = require('../utils/header');
const OPCOES = [["Cidade praiana tranquila", "Acordar com barulho de mar."], ["Capital agitada", "Tudo acontece, tudo perto, tudo agora."], ["Cidadezinha do interior", "Todo mundo te cumprimenta pelo nome."], ["Cidade universitária", "Jovem, barata e cheia de ideia nova."], ["Cidade nas montanhas", "Ar puro e friozinho gostoso."], ["Cidade histórica", "Charme em cada esquina."], ["Metrópole futurista", "Tecnologia em tudo."], ["Vila de pescadores", "Simplicidade de verdade."], ["Cidade do vinho", "Colinas, vinhedos e calma."], ["Cidade que nunca dorme", "Pra quem tem energia infinita."]];
// Resultado estavel no dia: mesmo nome + mesmo dia = mesmo destino.
function hashDia(s) { let h = 0; for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0; return Math.abs(h); }
module.exports = { name: "cidadeideal", aliases: [], description: "Onde você deveria morar",
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const nome = nomeUsuario(msg);
  const hoje = new Date().toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' });
  const h = hashDia(nome + "cidadeideal" + hoje + args.join(' ').toLowerCase());
  const [item, detalhe] = OPCOES[h % OPCOES.length];
  const pct = 62 + (h % 38);
  const barra = '█'.repeat(Math.round(pct / 10)) + '░'.repeat(10 - Math.round(pct / 10));
  await responder(sock, jid, msg, '🏙️ *SUA CIDADE IDEAL*\n━━━━━━━━━━━━━━━\n👤 ' + nome + ', o destino escolheu pra você:\n\n✨ *' + item + '*\n💬 ' + detalhe + '\n\n🎯 Compatibilidade: *' + pct + '%*\n' + barra );
 } };
