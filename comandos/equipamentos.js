// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $equipamentos: painel no modelo do dono, com o que está
// equipado de verdade em cada slot (durabilidade e encantamento).
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const r = require('../utils/rpg');
module.exports = { name: 'equipamentos', aliases: ['equips', 'equipamento'], description: 'Seus equipamentos equipados e estatísticas',
 async run(sock, msg) {
  const { u } = r.resolverConta(msg, sock);
  if (!u) { await responder(sock, msg.key.remoteJid, msg, vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️', 'Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  const linha = (emoji, rotulo, slot) => {
    const item = r.itemPorId(u.equipado && u.equipado[slot]);
    if (!item) return `${emoji} *${rotulo}:* ❌ Nenhuma`;
    const enc = r.nivelEncantamento(u, item);
    return `${emoji} *${rotulo}:* ${item.emoji} ${item.nome}${enc ? ` ✨ +${enc}` : ''} (${r.textoDurabilidade(u, item)})`;
  };
  // Acessório principal: anel, senão amuleto, senão capa
  const acessorio = ['anel', 'amuleto', 'capa'].find(s => u.equipado && u.equipado[s]);
  await responder(sock, msg.key.remoteJid, msg,
`╭━━━⊱ ⚔️ *EQUIPAMENTOS* ⊱━━━╮
│ 👤 Aventureiro: *${u.nome || msg.pushName || 'Jogador'}*
╰━━━━━━━━━━━━━━━━━━━━╯
${linha('🗡️', 'Arma', 'arma')}
${linha('🛡️', 'Armadura', 'armadura')}
${linha('⛑️', 'Capacete', 'elmo')}
${linha('👢', 'Botas', 'botas')}
${linha('🛡️', 'Escudo', 'escudo')}
${acessorio ? linha('💍', 'Acessório', acessorio) : '💍 *Acessório:* ❌ Nenhuma'}
${linha('⛏️', 'Picareta', 'picareta')}
╭━━━⊱ 📊 *ESTATÍSTICAS* ⊱━━━╮
│ ⚔️ Poder de Ataque: +${r.danoTotal(u)}
│ 🛡️ Poder de Defesa: +${r.defesaTotal(u)}
│ ✨ Poder Total: ${r.poderTotal(u)}
╰━━━━━━━━━━━━━━━━━━━━╯
💥 Crítico: ${r.criticoTotal(u)}% • 💨 Esquiva: ${r.esquivaTotal(u)}% • ❤️ HP: ${u.vida}/${r.vidaMax(u)}
💡 *Dicas:* $forjar • $encantar • $inventario • $equipar <item>`);
 } };
