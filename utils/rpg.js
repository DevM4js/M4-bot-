// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// RPG do M4 BOT: conta, moedas (dinheiro do bot), inventario,
// loja de armas/armaduras, equipamentos, chefões (boss) e HP.
// Tudo salvo em database/rpg.json (runtime, fora do zip).
const db = require('./db');
const { idDoRemetente, normalizarJid } = require('./identidade');

// ---- Catalogo da loja ----
// id curto pra usar no $comprar/$equipar. Os ids antigos (espada,
// escudo, pocao, armadura) continuam valendo pra nao quebrar o
// inventario de quem ja comprou nas versoes anteriores.
const ITENS = [
  // Armas (dano)
  { id:'adaga',        nome:'Adaga',              emoji:'🔪', tipo:'arma',     preco:40,    dano:6,  nivelMin:1 },
  { id:'espadamadeira',nome:'Espada de Madeira',  emoji:'🪵', tipo:'arma',     preco:90,    dano:10, nivelMin:1 },
  { id:'espada',       nome:'Espada de Ferro',    emoji:'⚔️', tipo:'arma',     preco:220,   dano:16, nivelMin:3 },
  { id:'arco',         nome:'Arco do Caçador',    emoji:'🏹', tipo:'arma',     preco:380,   dano:22, nivelMin:4 },
  { id:'lanca',        nome:'Lança do Reino',     emoji:'🔱', tipo:'arma',     preco:520,   dano:26, nivelMin:5 },
  { id:'machado',      nome:'Machado de Guerra',  emoji:'🪓', tipo:'arma',     preco:650,   dano:30, nivelMin:6 },
  { id:'cajado',       nome:'Cajado Arcano',      emoji:'🪄', tipo:'arma',     preco:950,   dano:36, critico:5, nivelMin:8 },
  { id:'katana',       nome:'Katana Sombria',     emoji:'🥷', tipo:'arma',     preco:1300,  dano:42, critico:5, nivelMin:9 },
  { id:'espadagelida', nome:'Espada Glacial',     emoji:'❄️', tipo:'arma',     preco:2100,  dano:52, nivelMin:12 },
  { id:'espadadragao', nome:'Espada do Dragão',   emoji:'🐉', tipo:'arma',     preco:3200,  dano:60, nivelMin:14 },
  { id:'foice',        nome:'Foice do Ceifador',  emoji:'💀', tipo:'arma',     preco:5200,  dano:74, critico:10, nivelMin:17 },
  { id:'excalibur',    nome:'Excalibur Lendária', emoji:'👑', tipo:'arma',     preco:8500,  dano:90, nivelMin:20 },
  { id:'laminainfinito',nome:'Lâmina do Infinito',emoji:'🌌', tipo:'arma',     preco:25000, dano:130, critico:15, nivelMin:28, raro:true },
  // Armaduras (defesa)
  { id:'armadura',     nome:'Armadura de Couro',  emoji:'🥋', tipo:'armadura', preco:70,    defesa:4,  nivelMin:1 },
  { id:'malha',        nome:'Cota de Malha',      emoji:'⛓️', tipo:'armadura', preco:280,   defesa:9,  nivelMin:3 },
  { id:'placa',        nome:'Armadura de Placas', emoji:'🛡️', tipo:'armadura', preco:750,   defesa:16, nivelMin:6 },
  { id:'sombria',      nome:'Armadura Sombria',   emoji:'🌑', tipo:'armadura', preco:1200,  defesa:21, esquiva:5, nivelMin:9 },
  { id:'mitril',       nome:'Armadura de Mitril', emoji:'💎', tipo:'armadura', preco:1900,  defesa:26, nivelMin:11 },
  { id:'dourada',      nome:'Armadura Dourada',   emoji:'🏆', tipo:'armadura', preco:3000,  defesa:33, nivelMin:14 },
  { id:'armaduradragao',nome:'Armadura de Dragão',emoji:'🐲', tipo:'armadura', preco:4800,  defesa:40, nivelMin:16 },
  { id:'celestial',    nome:'Armadura Celestial', emoji:'😇', tipo:'armadura', preco:11000, defesa:60, nivelMin:22 },
  { id:'divina',       nome:'Armadura Divina',    emoji:'✨', tipo:'armadura', preco:30000, defesa:85, hp:80, nivelMin:28, raro:true },
  // Escudos (defesa extra, slot proprio)
  { id:'escudo',       nome:'Escudo de Madeira',  emoji:'🪵', tipo:'escudo',   preco:60,    defesa:3,  nivelMin:1 },
  { id:'escudoferro',  nome:'Escudo de Ferro',    emoji:'🛡️', tipo:'escudo',   preco:320,   defesa:8,  nivelMin:4 },
  { id:'escudoouro',   nome:'Escudo de Ouro',     emoji:'🥇', tipo:'escudo',   preco:1500,  defesa:18, nivelMin:10 },
  { id:'escudodragao', nome:'Escudo de Dragão',   emoji:'🐉', tipo:'escudo',   preco:4200,  defesa:30, nivelMin:16 },
  { id:'escudoinfinito',nome:'Escudo do Infinito',emoji:'🌌', tipo:'escudo',   preco:18000, defesa:55, nivelMin:26, raro:true },
  // Acessorios (slots proprios: anel, amuleto, capa, botas, elmo)
  { id:'anelforca',    nome:'Anel da Força',      emoji:'💍', tipo:'acessorio', slot:'anel',    preco:500,   dano:8, nivelMin:5 },
  { id:'anelsorte',    nome:'Anel da Sorte',      emoji:'🍀', tipo:'acessorio', slot:'anel',    preco:700,   critico:10, nivelMin:7 },
  { id:'anelinfinito', nome:'Anel do Infinito',   emoji:'🌌', tipo:'acessorio', slot:'anel',    preco:15000, dano:20, critico:15, nivelMin:25, raro:true },
  { id:'amuletovida',  nome:'Amuleto da Vida',    emoji:'📿', tipo:'acessorio', slot:'amuleto', preco:600,   hp:40, nivelMin:6 },
  { id:'amuletopoder', nome:'Amuleto do Poder',   emoji:'🔮', tipo:'acessorio', slot:'amuleto', preco:1800,  dano:12, defesa:6, nivelMin:12 },
  { id:'amuletoinfinito',nome:'Amuleto do Infinito',emoji:'🌌',tipo:'acessorio', slot:'amuleto', preco:20000, dano:25, defesa:25, hp:100, nivelMin:26, raro:true },
  { id:'capasombria',  nome:'Capa Sombria',       emoji:'🦇', tipo:'acessorio', slot:'capa',    preco:550,   defesa:6, esquiva:5, nivelMin:6 },
  { id:'capacelestial',nome:'Capa Celestial',     emoji:'🪽', tipo:'acessorio', slot:'capa',    preco:6000,  defesa:20, esquiva:10, nivelMin:20 },
  { id:'botasvento',   nome:'Botas do Vento',     emoji:'👢', tipo:'acessorio', slot:'botas',   preco:450,   esquiva:10, nivelMin:5 },
  { id:'botasrelampago',nome:'Botas Relâmpago',   emoji:'⚡', tipo:'acessorio', slot:'botas',   preco:2600,  esquiva:18, defesa:4, nivelMin:14 },
  { id:'elmoferro',    nome:'Elmo de Ferro',      emoji:'⛑️', tipo:'acessorio', slot:'elmo',    preco:400,   defesa:7, nivelMin:4 },
  { id:'elmodragao',   nome:'Elmo de Dragão',     emoji:'🐲', tipo:'acessorio', slot:'elmo',    preco:2200,  defesa:18, nivelMin:13 },
  { id:'coroarei',     nome:'Coroa do Rei M4',    emoji:'👑', tipo:'acessorio', slot:'elmo',    preco:22000, dano:15, defesa:30, hp:60, nivelMin:27, raro:true },
  // Pocoes e consumiveis (usar com $usar <item> ou $curar)
  { id:'pocaoleve',    nome:'Poção Leve',         emoji:'🧪', tipo:'consumivel', preco:15,  efeito:'cura', cura:30, nivelMin:1 },
  { id:'pocao',        nome:'Poção de Vida',      emoji:'🧪', tipo:'consumivel', preco:25,  efeito:'cura', cura:60, nivelMin:1 },
  { id:'pocaogrande',  nome:'Poção Grande',       emoji:'🍶', tipo:'consumivel', preco:60,  efeito:'cura', cura:150, nivelMin:3 },
  { id:'pocaomaxima',  nome:'Poção Máxima',       emoji:'🌟', tipo:'consumivel', preco:150, efeito:'cura', cura:9999, nivelMin:6 },
  { id:'antidoto',     nome:'Antídoto',           emoji:'💉', tipo:'consumivel', preco:45,  efeito:'cura', cura:80, nivelMin:2 },
  { id:'elixirforca',  nome:'Elixir de Força',    emoji:'🔥', tipo:'consumivel', preco:120, efeito:'forca', valor:15, nivelMin:4 },
  { id:'elixirdefesa', nome:'Elixir de Defesa',   emoji:'🧱', tipo:'consumivel', preco:100, efeito:'defesa', valor:12, nivelMin:4 },
  { id:'pocaosorte',   nome:'Poção da Sorte',     emoji:'🍀', tipo:'consumivel', preco:150, efeito:'sorte', valor:20, nivelMin:5 },
  { id:'elixirxp',     nome:'Elixir de XP',       emoji:'✨', tipo:'consumivel', preco:200, efeito:'xp', valor:2, nivelMin:5 },
  { id:'pergaminhofuga',nome:'Pergaminho de Fuga',emoji:'📜', tipo:'consumivel', preco:180, efeito:'fuga', nivelMin:3 },
  { id:'elixirinfinito',nome:'Elixir do Infinito',emoji:'🌌', tipo:'consumivel', preco:3000, efeito:'infinito', valor:40, nivelMin:20, raro:true },
];
const ALIASES_ITEM = { couro:'armadura', madeira:'espadamadeira', ferro:'espada', dragao:'espadadragao', lendaria:'excalibur', placas:'placa', pocao_vida:'pocao', vida:'pocao', maxima:'pocaomaxima', grande:'pocaogrande', leve:'pocaoleve', forca:'elixirforca', sorte:'pocaosorte', fuga:'pergaminhofuga', pergaminho:'pergaminhofuga', anel:'anelforca', amuleto:'amuletovida', capa:'capasombria', botas:'botasvento', elmo:'elmoferro', coroa:'coroarei', infinito:'laminainfinito' };
function normalizarTextoItem(s){
  return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
}
// Aceita numero da loja (1..N), id (espada), nome (espada de ferro)
// ou apelido (couro). Devolve o item do catalogo ou null.
function acharItem(entrada){
  const bruto = Array.isArray(entrada) ? entrada.join(' ') : String(entrada||'');
  const norm = normalizarTextoItem(bruto);
  if(!norm) return null;
  if(/^\d+$/.test(norm)){
    const n = parseInt(norm,10);
    return ITENS[n-1] || null;
  }
  if(ALIASES_ITEM[norm]) return ITENS.find(i=>i.id===ALIASES_ITEM[norm]) || null;
  return ITENS.find(i=>i.id===norm || normalizarTextoItem(i.nome)===norm)
      || ITENS.find(i=>normalizarTextoItem(i.nome).includes(norm) && norm.length>=4)
      || null;
}
function itemPorId(id){ return ITENS.find(i=>i.id===id) || null; }
function slotDoItem(item){ return item ? (item.slot || item.tipo) : null; }
function ehEquipavel(item){ return !!item && item.tipo!=='consumivel'; }
function poderItem(item){
  if(!item) return -1;
  return (item.dano||0)*2 + (item.defesa||0)*2 + (item.critico||0) + (item.esquiva||0) + Math.floor((item.hp||0)/5);
}
function descricaoItem(item){
  if(!item) return '';
  const p=[];
  if(item.dano) p.push(`⚔️ dano +${item.dano}`);
  if(item.defesa) p.push(`🛡️ defesa +${item.defesa}`);
  if(item.critico) p.push(`💥 crítico +${item.critico}%`);
  if(item.esquiva) p.push(`💨 esquiva +${item.esquiva}%`);
  if(item.hp) p.push(`❤️ HP máx +${item.hp}`);
  if(item.tipo==='consumivel'){
    if(item.efeito==='cura') p.push(item.cura>=9999?'❤️ cura total':`❤️ cura ${item.cura} HP`);
    else if(item.efeito==='forca') p.push(`🔥 +${item.valor} dano na próxima luta`);
    else if(item.efeito==='defesa') p.push(`🧱 +${item.valor} defesa na próxima luta`);
    else if(item.efeito==='sorte') p.push(`🍀 +${item.valor}% crítico e +50% moedas na próxima luta`);
    else if(item.efeito==='xp') p.push('✨ XP dobrado por 1 hora');
    else if(item.efeito==='fuga') p.push('📜 foge do chefão sem perder moedas');
    else if(item.efeito==='infinito') p.push(`🌌 +${item.valor} dano/defesa e crítico na próxima luta`);
  }
  return p.join(' • ');
}
// Efeitos temporarios ativos (buffs): forca/defesa/sorte valem na
// proxima luta contra chefao; xp vale por tempo (1 hora).
function buffsAtivos(u){
  const b=(u&&u.buffs)||{};
  const lista=[];
  if(b.danoExtra) lista.push(`🔥 Força +${b.danoExtra} dano (próxima luta)`);
  if(b.defesaExtra) lista.push(`🧱 Defesa +${b.defesaExtra} (próxima luta)`);
  if(b.critExtra) lista.push(`🍀 Sorte +${b.critExtra}% crítico (próxima luta)`);
  if(b.xpAte && b.xpAte>Date.now()) lista.push(`✨ XP dobrado (${Math.max(1,Math.round((b.xpAte-Date.now())/60000))} min)`);
  return lista;
}

// ---- Chefões ----
// nivelMin = nivel RPG pra enfrentar. $boss escolhe o mais forte
// que a pessoa ja pode enfrentar (ou o numero pedido: $boss 2).
const BOSSES = [
  { nome:'Goblin Rei',       emoji:'👺', nivelMin:1,  hp:120,  dano:8,  recompensa:[80,150],    xp:25 },
  { nome:'Orc Brutamontes',  emoji:'👹', nivelMin:3,  hp:240,  dano:13, recompensa:[180,320],   xp:45 },
  { nome:'Cavaleiro Sombrio',emoji:'🌑', nivelMin:6,  hp:420,  dano:19, recompensa:[400,700],   xp:80 },
  { nome:'Hidra do Pântano', emoji:'🐍', nivelMin:10, hp:700,  dano:27, recompensa:[900,1500],  xp:140 },
  { nome:'Dragão Ancião',    emoji:'🐉', nivelMin:15, hp:1200, dano:38, recompensa:[2200,3800], xp:240 },
  { nome:'Deus da Guerra',   emoji:'⚡', nivelMin:22, hp:2000, dano:55, recompensa:[6000,10000],xp:450 },
];
const BOSS_COOLDOWN_MS = 10*60*1000; // 10 min entre lutas

function itensEquipados(u){
  return Object.values((u&&u.equipado)||{}).map(itemPorId).filter(Boolean);
}
function vidaMax(u){
  const bonus=itensEquipados(u).reduce((t,i)=>t+(i.hp||0),0);
  return 100 + Math.max(0,(u.level||1)-1)*10 + bonus;
}
// Preenche campos novos em contas antigas e aplica regeneracao de
// HP (1 HP por minuto fora de luta, ate o maximo).
function preencher(u){
  if(!u || typeof u!=='object') return u;
  if(!Array.isArray(u.inventario)) u.inventario=[];
  if(typeof u.moedas!=='number') u.moedas=0;
  if(typeof u.level!=='number') u.level=1;
  if(typeof u.xp!=='number') u.xp=0;
  if(typeof u.vida!=='number') u.vida=vidaMax(u);
  if(!u.equipado || typeof u.equipado!=='object') u.equipado={};
  if(typeof u.vitorias!=='number') u.vitorias=0;
  if(typeof u.derrotas!=='number') u.derrotas=0;
  if(!u.buffs || typeof u.buffs!=='object') u.buffs={};
  const agora=Date.now();
  if(u.ultimaRegen && u.vida<vidaMax(u)){
    const ganho=Math.floor((agora-u.ultimaRegen)/60000);
    if(ganho>0){ u.vida=Math.min(vidaMax(u), u.vida+ganho); u.ultimaRegen=agora; }
  } else if(!u.ultimaRegen) u.ultimaRegen=agora;
  if(u.vida>vidaMax(u)) u.vida=vidaMax(u);
  return u;
}
function danoTotal(u){
  const itens=itensEquipados(u).reduce((t,i)=>t+(i.dano||0),0);
  return 5 + itens + (u.level||1)*2 + ((u.buffs&&u.buffs.danoExtra)||0);
}
function defesaTotal(u){
  const itens=itensEquipados(u).reduce((t,i)=>t+(i.defesa||0),0);
  return itens + ((u.buffs&&u.buffs.defesaExtra)||0);
}
function criticoTotal(u){
  return 15 + itensEquipados(u).reduce((t,i)=>t+(i.critico||0),0) + ((u.buffs&&u.buffs.critExtra)||0);
}
function esquivaTotal(u){
  return 10 + itensEquipados(u).reduce((t,i)=>t+(i.esquiva||0),0);
}

function get(id) {
  const all = db.read('rpg.json', {});
  return all[id] ? preencher(all[id]) : null;
}
function save(id, user) {
  const all = db.read('rpg.json', {});
  all[id] = preencher(user); db.write('rpg.json', all);
}
// Acha a conta de quem mandou tentando todos os formatos de ID
// (telefone, LID, participantAlt...): a conta pode ter sido criada
// num formato e o comando chegar no outro.
function resolverConta(msg, sock){
  const key=(msg&&msg.key)||{};
  const candidatos=[idDoRemetente(msg,sock), key.participant, key.participantAlt, key.remoteJidAlt, key.remoteJid]
    .map(normalizarJid).filter(Boolean);
  const unicos=[...new Set(candidatos)];
  for(const id of unicos){ const u=get(id); if(u) return {id,u}; }
  return {id:unicos[0]||null, u:null};
}
// Acha a conta de outra pessoa (dono dando dinheiro): tenta os IDs
// resolvidos dela; se nao tiver conta, cria uma no ID principal.
function contaDaPessoa(ids, nome){
  const lista=(ids||[]).map(normalizarJid).filter(Boolean);
  for(const id of lista){ const u=get(id); if(u) return {id,u,criada:false}; }
  const id=lista.find(x=>x.endsWith('@s.whatsapp.net'))||lista[0];
  if(!id) return {id:null,u:null,criada:false};
  return {id, u:criar(id, nome||'Jogador'), criada:true};
}
function criar(id, nome) {
  const u = { nome, level:1, xp:0, moedas:100, vida:100, energia:100, inventario:[], equipado:{}, vitorias:0, derrotas:0, ultimoTrabalho:0, ultimaRegen:Date.now() };
  save(id,u); return u;
}
function addXP(id, xp) {
  const u = get(id); if(!u) return null;
  u.xp += xp;
  let subiu=false;
  while (u.xp >= u.level*100) { u.xp-=u.level*100; u.level++; u.moedas+=50; subiu=true; }
  save(id,u); u.subiu=subiu; return u;
}
function rank() {
  const all = db.read('rpg.json', {});
  return Object.entries(all).sort((a,b)=>b[1].level-a[1].level || b[1].xp-a[1].xp).slice(0,10);
}
function rankOuro() {
  const all = db.read('rpg.json', {});
  return Object.entries(all).map(([id,u])=>({id, nome:u.nome||id.replace(/[^0-9]/g,''), moedas:u.moedas||0, level:u.level||1, xp:u.xp||0})).sort((a,b)=>b.moedas-a.moedas).slice(0,10);
}
function marcarMissao(id, chave){
  const u=get(id); if(!u) return;
  const hoje=new Date().toDateString();
  if(!u.missoes || u.missoes.data!==hoje) u.missoes={data:hoje, trabalhar:false, minerar:false, lutar:false, resgatado:false};
  u.missoes[chave]=true;
  save(id,u);
}
module.exports = { get, save, criar, addXP, rank, rankOuro, marcarMissao,
  ITENS, BOSSES, BOSS_COOLDOWN_MS, acharItem, itemPorId,
  vidaMax, preencher, danoTotal, defesaTotal, criticoTotal, esquivaTotal,
  slotDoItem, ehEquipavel, poderItem, descricaoItem, buffsAtivos, itensEquipados,
  resolverConta, contaDaPessoa };
