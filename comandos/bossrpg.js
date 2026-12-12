// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $bossrpg: lista os chefões com HP, recompensa e nível RPG ideal.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const r = require('../utils/rpg');
function texto(nivelRpg) {
  const linhas = r.BOSSES.map((b, i) => {
    const liberado = nivelRpg >= b.nivelMin;
    return `${i + 1}. ${b.emoji} *${b.nome}* ${liberado ? '✅' : '🔒'}
    ❤️ HP: ${b.hp} • ⚔️ Dano: ${b.dano}
    💰 Recompensa: ${b.recompensa[0]}-${b.recompensa[1]} moedas • ✨ ${b.xp} XP RPG
    🎯 Nível RPG ideal: ${b.nivelMin}+`;
  }).join('\n\n');
  return `👹 *CHEFÕES DO M4 BOT*
${vida.SEP}
Seu nível RPG: *${nivelRpg}* (sobe jogando RPG; a patente do $nivel é outro nível, por mensagens)
${vida.SEP}
${linhas}
${vida.SEP}
⚔️ Lutar: $boss (mais forte do seu nível) ou $boss <número>
💡 Equipe arma/armadura no $equipamentos e cure com $curar antes!`;
}
module.exports = { name: 'bossrpg', aliases: ['chefoes', 'chefõesrpg'], description: 'Lista de chefões: HP, recompensa e nível ideal', texto,
 async run(sock, msg) {
  const { u } = r.resolverConta(msg, sock);
  await responder(sock, msg.key.remoteJid, msg, texto(u ? u.level : 1));
 } };
