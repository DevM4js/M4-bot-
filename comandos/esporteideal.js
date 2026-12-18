// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder, nomeUsuario } = require('../utils/header');
const OPCOES = [["Futebol", "O clássico: bola no pé e coração na chuteira."], ["Basquete", "Altura de atitude, mesmo sem altura."], ["Skate", "Liberdade sobre rodinhas."], ["Natação", "Na água você vira outra pessoa."], ["Musculação", "Disciplina e ferro: seu templo é a academia."], ["Corrida", "Só você, o asfalto e a cabeça leve."], ["Vôlei", "Reflexo rápido e espírito de equipe."], ["Luta (MMA/Boxe)", "Foco, força e respeito."], ["Ciclismo", "Vento na cara e estrada infinita."], ["Surfe", "O mar te chama pelo nome."]];
// Resultado estavel no dia: mesmo nome + mesmo dia = mesmo destino.
function hashDia(s) { let h = 0; for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0; return Math.abs(h); }
module.exports = { name: "esporteideal", aliases: [], description: "O esporte que combina com seu estilo",
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const nome = nomeUsuario(msg);
  const hoje = new Date().toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' });
  const h = hashDia(nome + "esporteideal" + hoje + args.join(' ').toLowerCase());
  const [item, detalhe] = OPCOES[h % OPCOES.length];
  const pct = 62 + (h % 38);
  const barra = '█'.repeat(Math.round(pct / 10)) + '░'.repeat(10 - Math.round(pct / 10));
  await responder(sock, jid, msg, '🏅 *SEU ESPORTE IDEAL*\n━━━━━━━━━━━━━━━\n👤 ' + nome + ', o destino escolheu pra você:\n\n✨ *' + item + '*\n💬 ' + detalhe + '\n\n🎯 Compatibilidade: *' + pct + '%*\n' + barra );
 } };
