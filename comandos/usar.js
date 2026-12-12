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
  } else if (item.efeito === 'reparo') {
    const gastados = [...new Set(u.inventario)].map(r.itemPorId)
      .filter(i => i && r.durabilidadeMax(i) > 0 && r.durabilidadeAtual(u, i) < r.durabilidadeMax(i))
      .sort((a, b) => (r.durabilidadeAtual(u, a) / r.durabilidadeMax(a)) - (r.durabilidadeAtual(u, b) / r.durabilidadeMax(b)));
    if (!gastados.length) { await responder(sock, msg.key.remoteJid, msg, '🔧 Seus equipamentos tão novinhos, guarda o kit pra depois!'); return; }
    const alvo = gastados[0];
    if (!u.durabilidade) u.durabilidade = {};
    u.durabilidade[alvo.id] = r.durabilidadeMax(alvo);
    texto = `🧰 Kit de Reparos usado!\n🔧 ${alvo.emoji} *${alvo.nome}* reparado sem gastar material: durabilidade ${r.durabilidadeMax(alvo)}/${r.durabilidadeMax(alvo)}`;
  } else if (item.efeito === 'fenix') {
    await responder(sock, msg.key.remoteJid, msg, '🪶 A *Pena de Fênix* fica na mochila: se você perder pro chefão, ela te revive sem perder moedas, sozinha.'); return;
  } else if (item.efeito === 'evolucao') {
    const pets = u.pets || [];
    if (pets.length) {
      const pet = pets[0];
      pet.nivel = (pet.nivel || 1) + 1;
      if (!String(pet.nome).includes('✨')) pet.nome = pet.nome + ' ✨';
      texto = `🔷 *EVOLUÇÃO!* Seu pet *${pet.nome}* evoluiu pro nível ${pet.nivel}! 🎉`;
    } else {
      const arma = r.itemPorId(u.equipado && u.equipado.arma);
      if (!arma) { await responder(sock, msg.key.remoteJid, msg, '🔷 Sem pet e sem arma equipada pra evoluir. Equipa uma arma ou adota um pet ($adotar) primeiro!'); return; }
      if (!u.encantamentos) u.encantamentos = {};
      if ((u.encantamentos[arma.id] || 0) >= r.ENCANTAMENTO_MAX) { await responder(sock, msg.key.remoteJid, msg, '🌌 Sua arma já tá no encantamento máximo! Guarda a pedra.'); return; }
      u.encantamentos[arma.id] = (u.encantamentos[arma.id] || 0) + 1;
      texto = `🔷 *EVOLUÇÃO!* ${arma.emoji} *${arma.nome}* evoluiu pra ✨ +${u.encantamentos[arma.id]} sem chance de falhar!`;
    }
  } else if (item.efeito === 'pet') {
    const pets = u.pets || [];
    if (!pets.length) { await responder(sock, msg.key.remoteJid, msg, '🍖 Você não tem pet ainda. Adota um com $adotar <tipo> [nome] 🐾'); return; }
    const pet = pets[0];
    pet.fome = 0; pet.nivel = (pet.nivel || 1) + 1;
    texto = `🍖 *${pet.nome}* comeu a Ração Premium, tá de barriga cheia e subiu pro nível ${pet.nivel}! 🐾`;
  } else if (item.efeito === 'fuga') {
    await responder(sock, msg.key.remoteJid, msg, '📜 O *Pergaminho de Fuga* não precisa usar: ele fica na mochila e te salva sozinho se você perder pro chefão, sem perder moedas 👹');
    return;
  }
  u.inventario.splice(i, 1);
  r.save(id, u);
  await responder(sock, msg.key.remoteJid, msg, texto);
 } };
