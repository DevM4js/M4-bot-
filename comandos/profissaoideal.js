// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder, nomeUsuario } = require('../utils/header');
const OPCOES = [["Programador(a)", "Você resolve problema no café e no código. Salário bom, pijama liberado."], ["Médico(a)", "Cabeça fria, coração grande. Anos de estudo, respeito pra vida toda."], ["Professor(a)", "Você explica até o inexplicável. O mundo precisa de você."], ["Designer", "Seu olho pra beleza é raro. Tudo que você toca fica bonito."], ["Engenheiro(a)", "Você monta, calcula e conserta o mundo."], ["Chef de cozinha", "Seu tempero é dom. Restaurante lotado garantido."], ["Advogado(a)", "Argumento é sua arma. Ninguém ganha discussão de você."], ["Streamer", "Carisma na câmera é seu superpoder."], ["Veterinário(a)", "Os bichos te escolhem. Profissão de coração gigante."], ["Piloto", "O céu é seu escritório. Vista melhor não existe."]];
// Resultado estavel no dia: mesmo nome + mesmo dia = mesmo destino.
function hashDia(s) { let h = 0; for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0; return Math.abs(h); }
module.exports = { name: "profissaoideal", aliases: [], description: "Descobre a profissão que combina com você",
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const nome = nomeUsuario(msg);
  const hoje = new Date().toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' });
  const h = hashDia(nome + "profissaoideal" + hoje + args.join(' ').toLowerCase());
  const [item, detalhe] = OPCOES[h % OPCOES.length];
  const pct = 62 + (h % 38);
  const barra = '█'.repeat(Math.round(pct / 10)) + '░'.repeat(10 - Math.round(pct / 10));
  await responder(sock, jid, msg, '💼 *SUA PROFISSÃO IDEAL*\n━━━━━━━━━━━━━━━\n👤 ' + nome + ', o destino escolheu pra você:\n\n✨ *' + item + '*\n💬 ' + detalhe + '\n\n🎯 Compatibilidade: *' + pct + '%*\n' + barra  + '\n\n💡 Quer ajustar? Manda palavras tipo: $profissaoideal tecnologia pessoas');
 } };
