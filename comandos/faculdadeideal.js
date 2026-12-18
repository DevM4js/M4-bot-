// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder, nomeUsuario } = require('../utils/header');
const OPCOES = [["Ciência da Computação", "Código, lógica e o futuro na sua mão."], ["Medicina", "Salvar vidas é sua vocação."], ["Direito", "Justiça e argumento afiado."], ["Psicologia", "Você entende gente como ninguém."], ["Engenharia Civil", "Construir o mundo, literalmente."], ["Design Gráfico", "Criatividade com diploma."], ["Educação Física", "Movimento é sua linguagem."], ["Administração", "Você nasceu pra comandar negócio."], ["Arquitetura", "Desenhar lugares onde a vida acontece."], ["Enfermagem", "Cuidar é seu talento mais bonito."]];
// Resultado estavel no dia: mesmo nome + mesmo dia = mesmo destino.
function hashDia(s) { let h = 0; for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0; return Math.abs(h); }
module.exports = { name: "faculdadeideal", aliases: [], description: "Qual curso superior combina com você",
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const nome = nomeUsuario(msg);
  const hoje = new Date().toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' });
  const h = hashDia(nome + "faculdadeideal" + hoje + args.join(' ').toLowerCase());
  const [item, detalhe] = OPCOES[h % OPCOES.length];
  const pct = 62 + (h % 38);
  const barra = '█'.repeat(Math.round(pct / 10)) + '░'.repeat(10 - Math.round(pct / 10));
  await responder(sock, jid, msg, '🎓 *SUA FACULDADE IDEAL*\n━━━━━━━━━━━━━━━\n👤 ' + nome + ', o destino escolheu pra você:\n\n✨ *' + item + '*\n💬 ' + detalhe + '\n\n🎯 Compatibilidade: *' + pct + '%*\n' + barra );
 } };
