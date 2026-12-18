// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const atividade = require('../utils/atividade');
const { digitos } = require('../utils/grupo');
const SEP = '━━━━━━━━━━━━━━━';
async function soAdm(sock, msg) {
  const jid = msg.key.remoteJid;
  if (!jid.endsWith('@g.us')) { await responder(sock, jid, msg, '👥 *SÓ EM GRUPO*\n' + SEP + '\nEsse comando funciona dentro de um grupo, tá?'); return false; }
  if (!await require('../utils/grupo').podeAdmin(sock, msg)) { await responder(sock, jid, msg, '🔒 *SÓ ADM*\n' + SEP + '\nEsse comando é só pra ADM do grupo (ou o dono do bot) 🛡️'); return false; }
  return true;
}
module.exports = { name: 'membrosnovos', aliases: [], description: 'Quem entrou no grupo nos últimos dias (só ADM)',
 async run(sock, msg, args) {
  if (!await soAdm(sock, msg)) return;
  const jid = msg.key.remoteJid;
  let dias = parseInt(args[0], 10);
  if (!dias || dias < 1) dias = 7;
  if (dias > 90) dias = 90;
  const corte = Date.now() - dias * 86400000;
  const perfis = atividade.perfisGrupo(jid);
  const novos = Object.entries(perfis)
    .filter(([, p]) => p && p.primeiroVisto && p.primeiroVisto >= corte)
    .sort((a, b) => b[1].primeiroVisto - a[1].primeiroVisto);
  if (!novos.length) { await responder(sock, jid, msg, '🆕 *MEMBROS NOVOS*\n' + SEP + '\nNinguém novo registrado nos últimos *' + dias + ' dia(s)* 😅\n(O registro começa quando a pessoa entra ou manda a 1ª mensagem.)'); return; }
  const mostrar = novos.slice(0, 20);
  const linhas = mostrar.map(([idPessoa, p], i) => {
    const quando = new Date(p.primeiroVisto).toLocaleDateString('pt-BR');
    const nome = p.nome ? p.nome : '@' + digitos(idPessoa);
    return (i + 1) + '. ' + nome + ' — desde ' + quando + ' (' + (p.mensagens || 0) + ' msg)';
  });
  const mentions = mostrar.map(([idPessoa]) => idPessoa).filter(x => String(x).includes('@'));
  await sock.sendMessage(jid, { text: '🆕 *MEMBROS NOVOS* — últimos ' + dias + ' dia(s)\n' + SEP + '\n' + linhas.join('\n') + (novos.length > 20 ? '\n…e mais ' + (novos.length - 20) + ' pessoa(s)' : '') + '\n' + SEP + '\nTotal: *' + novos.length + '* novato(s) 🎉 Dá boas-vindas pra eles!', mentions }, { quoted: msg });
 } };
