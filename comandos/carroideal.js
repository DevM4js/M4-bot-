// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder, nomeUsuario } = require('../utils/header');
const OPCOES = [["Esportivo vermelho", "Você não passa despercebido nunca."], ["SUV robusto", "Estrada de terra? Pode vir."], ["Carro elétrico silencioso", "Futuro, economia e estilo."], ["Fusca clássico restaurado", "Charme que dinheiro nenhum compra."], ["Picape bruta", "Trabalho e aventura no mesmo carro."], ["Conversível pra estrada", "Cabelo ao vento, vida boa."], ["Hatch econômico esperto", "Inteligente igual ao dono."], ["Van de viagem equipada", "Sua casa sobre rodas."], ["Carro de luxo discreto", "Elegância sem gritar."], ["Buggy de praia", "Diversão pura, areia em tudo."]];
// Resultado estavel no dia: mesmo nome + mesmo dia = mesmo destino.
function hashDia(s) { let h = 0; for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0; return Math.abs(h); }
module.exports = { name: "carroideal", aliases: [], description: "O carro que combina com você",
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const nome = nomeUsuario(msg);
  const hoje = new Date().toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' });
  const h = hashDia(nome + "carroideal" + hoje + args.join(' ').toLowerCase());
  const [item, detalhe] = OPCOES[h % OPCOES.length];
  const pct = 62 + (h % 38);
  const barra = '█'.repeat(Math.round(pct / 10)) + '░'.repeat(10 - Math.round(pct / 10));
  await responder(sock, jid, msg, '🚗 *SEU CARRO IDEAL*\n━━━━━━━━━━━━━━━\n👤 ' + nome + ', o destino escolheu pra você:\n\n✨ *' + item + '*\n💬 ' + detalhe + '\n\n🎯 Compatibilidade: *' + pct + '%*\n' + barra );
 } };
