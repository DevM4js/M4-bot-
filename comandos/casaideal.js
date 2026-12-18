// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder, nomeUsuario } = require('../utils/header');
const OPCOES = [["Casa na praia com varanda", "Rede, brisa e pôr do sol particular."], ["Apartamento alto com vista", "A cidade inteira na sua janela."], ["Sítio com lago e horta", "Silêncio, fruta do pé e cachorro solto."], ["Casa moderna toda de vidro", "Luz natural e estilo de revista."], ["Cabana na floresta", "Madeira, lareira e paz absoluta."], ["Mansão com piscina", "Você merece o exagero."], ["Casa na árvore gigante", "Infância que nunca acabou."], ["Loft industrial no centro", "Pé-direito alto e alma artística."], ["Casa flutuante no rio", "Acordar balançando de leve."], ["Castelo (sim, castelo)", "Sonhar pequeno pra quê?"]];
// Resultado estavel no dia: mesmo nome + mesmo dia = mesmo destino.
function hashDia(s) { let h = 0; for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0; return Math.abs(h); }
module.exports = { name: "casaideal", aliases: [], description: "A casa dos seus sonhos segundo o destino",
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const nome = nomeUsuario(msg);
  const hoje = new Date().toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' });
  const h = hashDia(nome + "casaideal" + hoje + args.join(' ').toLowerCase());
  const [item, detalhe] = OPCOES[h % OPCOES.length];
  const pct = 62 + (h % 38);
  const barra = '█'.repeat(Math.round(pct / 10)) + '░'.repeat(10 - Math.round(pct / 10));
  await responder(sock, jid, msg, '🏠 *SUA CASA IDEAL*\n━━━━━━━━━━━━━━━\n👤 ' + nome + ', o destino escolheu pra você:\n\n✨ *' + item + '*\n💬 ' + detalhe + '\n\n🎯 Compatibilidade: *' + pct + '%*\n' + barra );
 } };
