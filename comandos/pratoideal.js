// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder, nomeUsuario } = require('../utils/header');
const OPCOES = [["Feijoada completa", "Sábado, família e soneca depois."], ["Pizza de forno a lenha", "Borda crocante, queijo puxando."], ["Sushi fresquinho", "Delicadeza em cada peça."], ["Churrasco na brasa", "Fumaça, risada e carne no ponto."], ["Lasanha da vó", "Camadas de amor e queijo."], ["Moqueca baiana", "Cheiro que abraça a casa inteira."], ["Hambúrguer artesanal", "Suculento, alto e sem vergonha."], ["Açaí com tudo", "Energia roxa em forma de tigela."], ["Risoto cremoso", "Elegância que derrete na boca."], ["Escondidinho de carne seca", "Brasil em forma de travessa."]];
// Resultado estavel no dia: mesmo nome + mesmo dia = mesmo destino.
function hashDia(s) { let h = 0; for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0; return Math.abs(h); }
module.exports = { name: "pratoideal", aliases: [], description: "O prato que foi feito pra você",
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const nome = nomeUsuario(msg);
  const hoje = new Date().toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' });
  const h = hashDia(nome + "pratoideal" + hoje + args.join(' ').toLowerCase());
  const [item, detalhe] = OPCOES[h % OPCOES.length];
  const pct = 62 + (h % 38);
  const barra = '█'.repeat(Math.round(pct / 10)) + '░'.repeat(10 - Math.round(pct / 10));
  await responder(sock, jid, msg, '🍽️ *SEU PRATO IDEAL*\n━━━━━━━━━━━━━━━\n👤 ' + nome + ', o destino escolheu pra você:\n\n✨ *' + item + '*\n💬 ' + detalhe + '\n\n🎯 Compatibilidade: *' + pct + '%*\n' + barra );
 } };
