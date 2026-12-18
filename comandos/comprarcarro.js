// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $comprarcarro <modelo>: compra carro do RPG com moedas da carteira.
const { responder } = require('../utils/header');
const rpg = require('../utils/rpg');

const CARROS = [
  { id: 'fusca', nome: 'Fusca 1975', emoji: '🚙', preco: 3000 },
  { id: 'uno', nome: 'Uno com escada no teto', emoji: '🪜', preco: 8000 },
  { id: 'gol', nome: 'Gol Quadrado', emoji: '🚗', preco: 15000 },
  { id: 'civic', nome: 'Honda Civic', emoji: '🚘', preco: 60000 },
  { id: 'hilux', nome: 'Toyota Hilux', emoji: '🛻', preco: 120000 },
  { id: 'mustang', nome: 'Ford Mustang', emoji: '🐎', preco: 250000 },
  { id: 'porsche', nome: 'Porsche 911', emoji: '🏎️', preco: 500000 },
  { id: 'lambo', nome: 'Lamborghini Huracán', emoji: '🦇', preco: 1000000 },
];
function fmt(n) { return Number(n || 0).toLocaleString('pt-BR'); }
function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
function acharCarro(txt) {
  const t = norm(txt);
  return CARROS.find((c) => c.id === t) || CARROS.find((c) => norm(c.nome).includes(t) && t.length >= 3);
}

module.exports = { name: 'comprarcarro', aliases: ['comprarveiculo','carro'], description: 'Compra um carro do RPG: $comprarcarro uno',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const { id, u } = rpg.resolverConta(msg, sock);
  if (!u) { await responder(sock, jid, msg, '⚔️ Cria sua conta do RPG primeiro com *$criarconta*!'); return; }
  const pedido = args.join(' ').trim();
  if (!pedido) {
    const lista = CARROS.map((c) => `${c.emoji} *${c.nome}* — ${fmt(c.preco)} moedas`).join('\n');
    await responder(sock, jid, msg, `🚗 *CONCESSIONÁRIA M4*\n━━━━━━━━━━━━━━━\n${lista}\n━━━━━━━━━━━━━━━\n👛 Sua carteira: *${fmt(u.moedas)}* moedas\nComprar: $comprarcarro <modelo> (ex: $comprarcarro uno)`);
    return;
  }
  const carro = acharCarro(pedido);
  if (!carro) { await responder(sock, jid, msg, '🚗 Não achei esse modelo. Manda $comprarcarro pra ver a lista!'); return; }
  if (!Array.isArray(u.carros)) u.carros = [];
  if (u.carros.includes(carro.id)) { await responder(sock, jid, msg, `😄 Você já tem um *${carro.nome}* na garagem! Vê no $garagem.`); return; }
  if ((u.moedas || 0) < carro.preco) { await responder(sock, jid, msg, `💸 Você não tem dinheiro suficiente!\n${carro.emoji} ${carro.nome} custa *${fmt(carro.preco)}* moedas e sua carteira tem *${fmt(u.moedas)}*.\nSaca do banco com $sacar ou junta mais trabalhando/minerando.`); return; }
  u.moedas -= carro.preco;
  u.carros.push(carro.id);
  rpg.save(id, u);
  await responder(sock, jid, msg, `🎉 *CARRO NOVO!*\n━━━━━━━━━━━━━━━\n${carro.emoji} Você comprou um *${carro.nome}* por ${fmt(carro.preco)} moedas!\n👛 Carteira: *${fmt(u.moedas)}* moedas\nVê sua coleção no $garagem 🚗💨`);
 } };
