// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const r = require('../utils/rpg');
const SEP = '━━━━━━━━━━━━━━━';
const CASAS = {
  simples: { nome: 'Casinha simples', emoji: '🏠', preco: 5000, desc: 'Um quarto, quintalzinho e muito potencial.' },
  media:   { nome: 'Casa média', emoji: '🏡', preco: 15000, desc: 'Três quartos, varanda e jardim florido.' },
  luxo:    { nome: 'Casa de luxo', emoji: '🏰', preco: 40000, desc: 'Piscina, salão de festas e vista pro reino.' },
  mansao:  { nome: 'Mansão', emoji: '👑', preco: 100000, desc: 'A maior da vila. Até o rei fica com inveja.' },
};
function fmt(n){ return Number(n||0).toLocaleString('pt-BR'); }
function semAcento(s){ return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''); }
module.exports = { name: 'comprarcasa', aliases: [], description: 'Compra sua casa no RPG (simples, media, luxo ou mansao)',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const { id, u } = r.resolverConta(msg, sock);
  if (!u) { await responder(sock, jid, msg, '🏠 *SEM CONTA AINDA*\n' + SEP + '\nCria sua conta do RPG primeiro com *$criarconta* e volta aqui! ⚔️'); return; }
  if (u.casa) {
    await responder(sock, jid, msg, u.casa.emoji + ' *SUA CASA*\n' + SEP + '\n🏡 ' + u.casa.nome + ' (nível ' + u.casa.nivel + ')\n💎 Valor atual: *' + fmt(u.casa.valor) + ' moedas*\n📅 Comprada em ' + new Date(u.casa.compradaEm).toLocaleDateString('pt-BR') + '\n\n🔨 Valoriza ela com *$reformar*!');
    return;
  }
  const escolha = semAcento(args[0]);
  const casa = CASAS[escolha];
  if (!casa) {
    const linhas = Object.entries(CASAS).map(([k, c]) => c.emoji + ' *' + c.nome + '* — ' + fmt(c.preco) + ' moedas\n   ' + c.desc + '\n   👉 $comprarcasa ' + k);
    await responder(sock, jid, msg, '🏠 *IMOBILIÁRIA DO REINO*\n' + SEP + '\n👛 Sua carteira: *' + fmt(u.moedas) + ' moedas*\n\n' + linhas.join('\n\n'));
    return;
  }
  if (u.moedas < casa.preco) { await responder(sock, jid, msg, casa.emoji + ' A *' + casa.nome + '* custa *' + fmt(casa.preco) + ' moedas* e você tem ' + fmt(u.moedas) + '. Faltam *' + fmt(casa.preco - u.moedas) + '* 💸'); return; }
  u.moedas -= casa.preco;
  u.casa = { tipo: escolha, nome: casa.nome, emoji: casa.emoji, nivel: 1, valor: casa.preco, compradaEm: Date.now(), ultimaReforma: 0 };
  if (!Array.isArray(u.extrato)) u.extrato = [];
  u.extrato.unshift({ data: new Date().toLocaleDateString('pt-BR'), txt: casa.emoji + ' Comprou ' + casa.nome + ' -' + fmt(casa.preco) });
  u.extrato = u.extrato.slice(0, 30);
  r.save(id, u); r.addXP(id, 20);
  await responder(sock, jid, msg, casa.emoji + ' *CASA COMPRADA!* 🎉🔑\n' + SEP + '\nAgora você tem uma *' + casa.nome + '*! ' + casa.desc + '\n👛 Carteira: *' + fmt(u.moedas) + ' moedas*\n🔨 Reforma com *$reformar* pra valorizar!');
 } };
