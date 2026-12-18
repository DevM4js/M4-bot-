// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const r = require('../utils/rpg');
const missoes = require('../utils/missoes');
const SEP = '━━━━━━━━━━━━━━━';
const MELHORIAS = ['pintou a fachada de uma cor nova 🎨','trocou o telhado inteiro 🏠','fez uma varanda com rede pra descansar 🌅','instalou uma lareira aconchegante 🔥','plantou um jardim florido na frente 🌸','reformou a cozinha com fogão novo 🍳','construiu uma piscina no quintal 🏊','fez um salão de jogos pra guilda 🎮','colocou painéis de energia mágica no teto ✨','ampliou com um andar novinho 🏗️'];
function fmt(n){ return Number(n||0).toLocaleString('pt-BR'); }
module.exports = { name: 'reformar', aliases: [], description: 'Reforma sua casa e valoriza o imóvel (a cada 1h)',
 async run(sock, msg) {
  const jid = msg.key.remoteJid;
  const { id, u } = r.resolverConta(msg, sock);
  if (!u) { await responder(sock, jid, msg, '🔨 *SEM CONTA AINDA*\n' + SEP + '\nCria sua conta do RPG primeiro com *$criarconta* e volta aqui! ⚔️'); return; }
  if (!u.casa) { await responder(sock, jid, msg, '🔨 *SEM CASA AINDA*\n' + SEP + '\nCompra sua casa primeiro com *$comprarcasa* 🏠'); return; }
  if (u.casa.nivel >= 20) { await responder(sock, jid, msg, u.casa.emoji + ' Sua casa já tá no nível máximo (20) 👑 É a mais bonita do reino!'); return; }
  const falta = 60 * 60000 - (Date.now() - (u.casa.ultimaReforma || 0));
  if (falta > 0) { await responder(sock, jid, msg, '⏳ Os pedreiros ainda tão trabalhando! Aguarde *' + missoes.tempoRestante(falta) + '* pra reformar de novo 🔨'); return; }
  const custo = Math.round(u.casa.valor * 0.08 * u.casa.nivel) + 200;
  if (u.moedas < custo) { await responder(sock, jid, msg, '🔨 A reforma pro nível ' + (u.casa.nivel + 1) + ' custa *' + fmt(custo) + ' moedas* e você tem ' + fmt(u.moedas) + ' 💸'); return; }
  u.moedas -= custo;
  u.casa.nivel++;
  u.casa.valor += Math.round(custo * 1.2);
  u.casa.ultimaReforma = Date.now();
  if (!Array.isArray(u.extrato)) u.extrato = [];
  u.extrato.unshift({ data: new Date().toLocaleDateString('pt-BR'), txt: '🔨 Reforma casa nível ' + u.casa.nivel + ' -' + fmt(custo) });
  u.extrato = u.extrato.slice(0, 30);
  r.save(id, u); r.addXP(id, 10);
  const melhoria = MELHORIAS[Math.floor(Math.random() * MELHORIAS.length)];
  await responder(sock, jid, msg, '🔨 *REFORMA PRONTA!* 🎉\n' + SEP + '\n' + u.casa.emoji + ' Você ' + melhoria + '\n⭐ Casa nível *' + u.casa.nivel + '/20*\n💎 Valor agora: *' + fmt(u.casa.valor) + ' moedas*\n🧾 Custo: -' + fmt(custo) + ' moedas\n👛 Carteira: *' + fmt(u.moedas) + ' moedas*');
 } };
