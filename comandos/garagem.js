// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $garagem: seus carros do RPG.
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

module.exports = { name: 'garagem', aliases: ['meuscarros','carros'], description: 'Sua garagem de carros do RPG',
 async run(sock, msg) {
  const jid = msg.key.remoteJid;
  const { u } = rpg.resolverConta(msg, sock);
  if (!u) { await responder(sock, jid, msg, '⚔️ Cria sua conta do RPG primeiro com *$criarconta*!'); return; }
  const meus = (Array.isArray(u.carros) ? u.carros : []).map((id) => CARROS.find((c) => c.id === id)).filter(Boolean);
  if (!meus.length) { await responder(sock, jid, msg, '🚗 *SUA GARAGEM*\n━━━━━━━━━━━━━━━\nTá vazia por enquanto! 😅\nPassa na concessionária: $comprarcarro'); return; }
  const total = meus.reduce((s, c) => s + c.preco, 0);
  const lista = meus.map((c) => `${c.emoji} *${c.nome}* — ${fmt(c.preco)} moedas`).join('\n');
  await responder(sock, jid, msg, `🚗 *SUA GARAGEM* (${meus.length} ${meus.length === 1 ? 'carro' : 'carros'})\n━━━━━━━━━━━━━━━\n${lista}\n━━━━━━━━━━━━━━━\n💰 Valor da coleção: *${fmt(total)}* moedas\nVender um: $vendercarro <modelo> (volta 70% do preço)`);
 } };
