// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $usar <item>: usa poção/consumível do inventário (cura, elixir
// de força/defesa, poção da sorte, elixir de XP, pergaminho...).
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const r = require('../utils/rpg');
module.exports = { name: 'usar', aliases: ['usaritem', 'consumir'], description: 'Usar poção/consumível do inventário: $usar <item>',
 async run(sock, msg, args) {
  const { id, u } = r.resolverConta(msg, sock);
  if (!u) { await responder(sock, msg.key.remoteJid, msg, vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️', 'Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  const item = r.acharItem(args);
  if (!item || item.tipo !== 'consumivel') {
    await responder(sock, msg.key.remoteJid, msg, '🧪 Use: $usar <item>\nEx: $usar pocaogrande, $usar elixir de força, $usar pocao da sorte\nSeus itens: $inventario • Comprar: $loja');
    return;
  }
  const i = u.inventario.indexOf(item.id);
  if (i < 0) { await responder(sock, msg.key.remoteJid, msg, `Você não tem ${item.emoji} *${item.nome}* no inventário.\nCompra na $loja por ${item.preco} moedas!`); return; }
  const max = r.vidaMax(u);
  let texto = '';
  if (item.efeito === 'cura') {
    if (u.vida >= max) { await responder(sock, msg.key.remoteJid, msg, `❤️ Seu HP já tá cheio: ${u.vida}/${max}. Guarda a poção pra depois do $boss 👹`); return; }
    const antes = u.vida;
    u.vida = Math.min(max, u.vida + item.cura);
    texto = `${item.emoji} Você usou *${item.nome}*!\n❤️ HP: ${antes} → ${u.vida}/${max}`;
  } else if (item.efeito === 'forca') {
    u.buffs.danoExtra = (u.buffs.danoExtra || 0) + item.valor;
    texto = `🔥 *${item.nome}* ativado!\n⚔️ +${item.valor} de dano na próxima luta (dano total: ${r.danoTotal(u)})\nBora encarar o $boss 👹`;
  } else if (item.efeito === 'defesa') {
    u.buffs.defesaExtra = (u.buffs.defesaExtra || 0) + item.valor;
    texto = `🧱 *${item.nome}* ativado!\n🛡️ +${item.valor} de defesa na próxima luta (defesa total: ${r.defesaTotal(u)})\nBora encarar o $boss 👹`;
  } else if (item.efeito === 'sorte') {
    u.buffs.critExtra = (u.buffs.critExtra || 0) + item.valor;
    u.buffs.moedasExtraPct = (u.buffs.moedasExtraPct || 0) + 50;
    texto = `🍀 *${item.nome}* ativada!\n💥 +${item.valor}% de crítico e 💰 +50% de moedas na próxima luta\nBora encarar o $boss 👹`;
  } else if (item.efeito === 'xp') {
    u.buffs.xpAte = Date.now() + 60 * 60 * 1000;
    texto = `✨ *${item.nome}* ativado!\nXP dobrado por 1 hora nas lutas contra chefão 👹`;
  } else if (item.efeito === 'infinito') {
    u.buffs.danoExtra = (u.buffs.danoExtra || 0) + item.valor;
    u.buffs.defesaExtra = (u.buffs.defesaExtra || 0) + item.valor;
    u.buffs.critExtra = (u.buffs.critExtra || 0) + 20;
    texto = `🌌 *${item.nome}* ativado!\n⚔️ +${item.valor} dano • 🛡️ +${item.valor} defesa • 💥 +20% crítico na próxima luta\nO chefão que se cuide 👹`;
  } else if (item.efeito === 'fuga') {
    await responder(sock, msg.key.remoteJid, msg, '📜 O *Pergaminho de Fuga* não precisa usar: ele fica na mochila e te salva sozinho se você perder pro chefão, sem perder moedas 👹');
    return;
  }
  u.inventario.splice(i, 1);
  r.save(id, u);
  await responder(sock, msg.key.remoteJid, msg, texto);
 } };
