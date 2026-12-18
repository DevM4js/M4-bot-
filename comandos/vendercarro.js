// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $vendercarro <modelo>: vende carro do RPG por 70% do preco.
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

module.exports = { name: 'vendercarro', aliases: ['venderveiculo'], description: 'Vende um carro do RPG: $vendercarro uno',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const { id, u } = rpg.resolverConta(msg, sock);
  if (!u) { await responder(sock, jid, msg, '⚔️ Cria sua conta do RPG primeiro com *$criarconta*!'); return; }
  const pedido = args.join(' ').trim();
  if (!pedido) { await responder(sock, jid, msg, '🚗 Use: $vendercarro <modelo>\nEx: $vendercarro uno\n(Você recebe 70% do preço de compra.)'); return; }
  const carro = acharCarro(pedido);
  if (!carro || !Array.isArray(u.carros) || !u.carros.includes(carro.id)) {
    await responder(sock, jid, msg, '🚗 Você não tem esse carro na garagem. Vê os seus no $garagem.');
    return;
  }
  u.carros = u.carros.filter((c) => c !== carro.id);
  const valor = Math.floor(carro.preco * 0.7);
  const res = rpg.creditar(u, valor);
  rpg.save(id, u);
  await responder(sock, jid, msg, `💸 *CARRO VENDIDO!*\n━━━━━━━━━━━━━━━\n${carro.emoji} Você vendeu o *${carro.nome}* por *${fmt(res.creditado)}* moedas.\n👛 Carteira: *${fmt(u.moedas)}* moedas`);
 } };
