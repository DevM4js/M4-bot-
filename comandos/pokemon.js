// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $pokemon <nome>: ficha completa com foto, tipos, status e habilidades.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const apis = require('../utils/apis');
const axios = require('axios');
const TIPOS = { normal:'Normal', fire:'Fogo 🔥', water:'Água 💧', electric:'Elétrico ⚡', grass:'Planta 🌿', ice:'Gelo ❄️', fighting:'Lutador 🥊', poison:'Veneno ☠️', ground:'Terra 🌍', flying:'Voador 🕊️', psychic:'Psíquico 🔮', bug:'Inseto 🐛', rock:'Pedra 🪨', ghost:'Fantasma 👻', dragon:'Dragão 🐉', dark:'Sombrio 🌑', steel:'Aço ⚙️', fairy:'Fada 🧚' };
const STATUS = { hp:'❤️ HP', attack:'⚔️ Ataque', defense:'🛡️ Defesa', 'special-attack':'✨ Atq. Especial', 'special-defense':'🔰 Def. Especial', speed:'💨 Velocidade' };
module.exports = { name: 'pokemon', aliases: ['poke','pokedex'], description: 'Ficha completa de Pokemon: $pokemon pikachu',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const n = (args.join('-') || '').toLowerCase().trim();
  if (!n) { await responder(sock, jid, msg, '⚡ *POKÉDEX*\n━━━━━━━━━━━━━━━\nUse: $pokemon <nome>\nEx: $pokemon pikachu'); return; }
  await responder(sock, jid, msg, vida.espera('a Pokédex'));
  try {
    const r = await axios.get(apis.get('pokemon') + '/api/v2/pokemon/' + encodeURIComponent(n), { timeout: 12000 });
    const p = r.data;
    const tipos = p.types.map((t) => TIPOS[t.type.name] || t.type.name).join(' + ');
    const stats = p.stats.map((s) => (STATUS[s.stat.name] || s.stat.name) + ': *' + s.base_stat + '*').join('\n');
    const total = p.stats.reduce((soma, s) => soma + s.base_stat, 0);
    const habilidades = p.abilities.map((a) => a.ability.name.replace(/-/g, ' ')).join(', ');
    const texto = `⚡ *${p.name.toUpperCase()}* (#${p.id})\n━━━━━━━━━━━━━━━\n🎭 Tipo: ${tipos}\n📏 Altura: ${(p.height / 10).toFixed(1).replace('.', ',')}m | ⚖️ Peso: ${(p.weight / 10).toFixed(1).replace('.', ',')}kg\n✨ Habilidades: ${habilidades}\n━━━━━━━━━━━━━━━\n${stats}\n🏆 Total: *${total}*`;
    const img = p.sprites && p.sprites.other && p.sprites.other['official-artwork'] && p.sprites.other['official-artwork'].front_default;
    if (img) {
      try { await sock.sendMessage(jid, { image: { url: img }, caption: texto }, { quoted: msg }); return; } catch (e) {}
    }
    await responder(sock, jid, msg, texto);
  } catch (e) {
    await responder(sock, jid, msg, '⚡ Não achei esse Pokémon. Confere o nome em inglês (ex: $pokemon charizard).');
  }
 } };
