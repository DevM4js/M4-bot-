// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $statusrpg/$perfilrpg: painel PERFIL RPG no modelo do dono,
// com dados reais da pessoa (nível, finanças, classe, combate,
// habilidades, família, colecionáveis e reputação).
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const r = require('../utils/rpg');
const nv = require('../utils/nivel');
const db = require('../utils/db');
function fmt(n){ return Number(n||0).toLocaleString('pt-BR'); }
module.exports = { name: 'statusrpg', aliases: ['perfilrpg'], description: 'Seu perfil RPG completo',
 async run(sock, msg) {
  const { id, u } = r.resolverConta(msg, sock);
  if (!u) { await responder(sock, msg.key.remoteJid, msg, vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️', 'Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  r.registrarStreak(u); r.save(id, u);
  const necessario = u.level * 100;
  const pct = Math.min(100, Math.floor(u.xp / necessario * 100));
  const chat = nv.get(id);
  const classe = u.classe ? (r.CLASSES_RPG[u.classe] || { nome: u.classe, emoji: '🎭' }) : null;
  const casa = u.castelo ? ['Cabana de madeira', 'Casa de pedra', 'Torre', 'Castelo', 'Fortaleza lendária'][u.castelo - 1]
    : u.fazenda ? 'Fazenda 🚜' : u.terreno ? 'Terreno 🏞️' : 'Sem casa';
  const lutas = (u.vitorias || 0) + (u.derrotas || 0);
  const winRate = lutas ? Math.round(u.vitorias / lutas * 100) : 0;
  const habilidades = r.topHabilidades(u).map(h => `${h.emoji} ${h.nome}: nível ${h.nivel}`).join(' • ');
  const relacionamento = u.conjuge ? 'Casado(a) 💍' : u.namoro ? 'Namorando 💘' : 'Solteiro(a)';
  const conquistas = r.conquistasDe(u);
  const pets = (u.pets || []).length;
  const premium = [...new Set(u.inventario)].map(r.itemPorId).filter(i => i && i.raro).length;
  const repAll = db.read('reputacao.json', {});
  const pontos = typeof repAll[id] === 'number' ? repAll[id] : 0;
  const max = r.vidaMax(u);
  await responder(sock, msg.key.remoteJid, msg,
`╭━━━⊱ ⚔️ *PERFIL RPG* ⚔️ ⊱━━━╮
│ ${u.nome || msg.pushName || 'Jogador'} ✦
╰━━━━━━━━━━━━━━━━━━━━━━━━━╯
📊 *NÍVEL & EXPERIÊNCIA*
Nível RPG: ${u.level} • XP RPG: ${fmt(u.xp)}/${fmt(necessario)} (${pct}%)
${chat.rank.emoji} Patente (nível do bot): ${chat.rank.nome} Lv.${chat.level} — sobe por mensagens, separado do RPG
Prestige: ${u.prestigio || 0} ⭐ • Streak: ${u.streak.dias || 1} dia(s) 🔥
❤️ HP: ${u.vida}/${max}
💰 *FINANÇAS*
Carteira: ${fmt(u.moedas)} moedas 👛
Banco: ${fmt(u.banco || 0)} moedas 🏦
Total: ${fmt(r.saldoTotal(u))} moedas
Emprego: ${u.emprego || 'desempregado'} 💼
🎭 *PERSONALIZAÇÃO*
Classe: ${classe ? `${classe.emoji} ${classe.nome}` : 'nenhuma ($classe)'}
Clã: ${u.cla || 'nenhum'} 🏰
Casa: ${casa}
⚔️ *COMBATE*
Vitórias: ${u.vitorias || 0} • Derrotas: ${u.derrotas || 0}
Win Rate: ${winRate}% • Poder: ${fmt(r.poderTotal(u))} ✨
Ataque: +${r.danoTotal(u)} • Defesa: +${r.defesaTotal(u)}
🛠️ *HABILIDADES (TOP 3)*
${habilidades}
👨‍👩‍👧‍👦 *FAMÍLIA & RELACIONAMENTO*
Status: ${relacionamento}
Filhos: ${u.filhos || 0}
🏆 *COLECIONÁVEIS*
Conquistas: ${conquistas.length} • Pets: ${pets} 🐾
Itens Premium: ${premium} 🌌
⭐ *REPUTAÇÃO*
Pontos: ${pontos} • Karma: ${u.karma || 0}
💡 $equipamentos • $loja • $boss • $minerar • $prestigio`);
 } };
