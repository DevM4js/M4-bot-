// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $perfil [@pessoa]: foto de perfil (ou padrão sem foto), nome,
// mensagens/comandos no grupo, dias no grupo, nível/patente e
// saldo carteira/conta. Sem marcar, mostra o próprio perfil.
const vida = require('../utils/vida');
const r = require('../utils/rpg');
const nv = require('../utils/nivel');
const prem = require('../utils/premium');
const atividade = require('../utils/atividade');
const { obterFoto } = require('../utils/fotoPerfil');
const { idDoRemetente, normalizarJid, digitosDe } = require('../utils/identidade');
function fmt(n){ return Number(n||0).toLocaleString('pt-BR'); }
module.exports = { name: 'perfil', aliases: ['profile'], description: 'Perfil da pessoa no grupo: $perfil @pessoa',
 async run(sock, msg) {
  const jid = msg.key.remoteJid;
  const ctx = (msg.message && msg.message.extendedTextMessage && msg.message.extendedTextMessage.contextInfo) || {};
  const alvoBruto = (ctx.mentionedJid || [])[0] || ctx.participant || idDoRemetente(msg, sock);
  const alvo = normalizarJid(alvoBruto) || alvoBruto;
  const ids = jid.endsWith('@g.us') ? await prem.idsDaPessoa(sock, jid, alvoBruto) : [alvo];
  const listaIds = [...new Set([alvo, ...(ids || [])].filter(Boolean))];
  // Conta RPG da pessoa (se tiver), em qualquer formato de ID
  let conta = null;
  for (const cand of listaIds) { const u = r.get(cand); if (u) { conta = u; break; } }
  const stats = jid.endsWith('@g.us') ? atividade.perfilGrupo(jid, listaIds)
    : { mensagens: 0, comandos: 0, primeiroVisto: 0, nome: '' };
  const nome = (conta && conta.nome) || stats.nome || (alvo === idDoRemetente(msg, sock) ? msg.pushName : '') || '@' + digitosDe(alvo);
  const dias = stats.primeiroVisto ? Math.max(0, Math.floor((Date.now() - stats.primeiroVisto) / 86400000)) : null;
  const chat = nv.get(listaIds.find(x => nv.get(x).xp > 0) || alvo);
  const foto = await obterFoto(sock, listaIds);
  const texto =
`👤 *PERFIL* — ${nome}
${vida.SEP}
💬 Mensagens no grupo: *${fmt(stats.mensagens)}*
🤖 Comandos usados: *${fmt(stats.comandos)}*
📅 No grupo há: *${dias === null ? 'não sei ainda (comecei a contar agora)' : dias + ' dia(s)'}*
${chat.rank.emoji} Patente: ${chat.rank.nome} Lv.${chat.level}${conta ? `
⚔️ Nível RPG: ${conta.level} • Poder: ${fmt(r.poderTotal(conta))}
👛 Carteira: ${fmt(conta.moedas)} moedas • 🏦 Conta: ${fmt(conta.banco || 0)} moedas` : `
⚔️ Sem conta RPG ainda (cria com $criarconta)`}
${vida.SEP}
Perfil RPG completo: $statusrpg • Equipamentos: $equipamentos`;
  try {
    await sock.sendMessage(jid, { image: foto.image, caption: texto, mentions: [alvo] }, { quoted: msg });
  } catch (e) {
    await sock.sendMessage(jid, { text: texto, mentions: [alvo] }, { quoted: msg });
  }
 } };
