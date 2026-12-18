// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// RPG do M4 BOT: conta, moedas (dinheiro do bot), inventario,
// loja de armas/armaduras, equipamentos, chefões (boss) e HP.
// Tudo salvo em database/rpg.json (runtime, fora do zip).
const db = require('./db');
const { idDoRemetente, normalizarJid, digitosDe, mesmoNumeroDigitos } = require('./identidade');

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
  { id:'botasferro',  nome:'Botas de Ferro',     emoji:'👢', tipo:'acessorio', slot:'botas',   preco:700,   defesa:6, esquiva:4, nivelMin:5, material:'ferro' },
  { id:'botasouro',   nome:'Botas de Ouro',      emoji:'🥾', tipo:'acessorio', slot:'botas',   preco:1800,  defesa:10, esquiva:9, nivelMin:10, material:'ouro' },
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
  // Picaretas (slot proprio; poder = chance/qualidade na mineracao)
  { id:'picaretamadeira',nome:'Picareta de Madeira',emoji:'⛏️', tipo:'picareta', preco:50,   poder:1, durabilidade:40,  material:'madeira', nivelMin:1 },
  { id:'picaretapedra',  nome:'Picareta de Pedra',  emoji:'⛏️', tipo:'picareta', preco:180,  poder:2, durabilidade:70,  material:'pedra', nivelMin:2 },
  { id:'picaretaferro',  nome:'Picareta de Ferro',  emoji:'⛏️', tipo:'picareta', preco:500,  poder:3, durabilidade:120, material:'ferro', nivelMin:4 },
  { id:'picaretaouro',   nome:'Picareta de Ouro',   emoji:'⛏️', tipo:'picareta', preco:1400, poder:4, durabilidade:170, material:'ouro', nivelMin:8 },
  { id:'picaretadiamante',nome:'Picareta de Diamante',emoji:'💎',tipo:'picareta', preco:3500, poder:5, durabilidade:260, material:'diamante', nivelMin:13 },
  { id:'picaretalendaria',nome:'Picareta Lendária', emoji:'🌌', tipo:'picareta', preco:12000,poder:7, durabilidade:500, material:'cristalinfinito', nivelMin:22, raro:true },
  // Forjados ($forjar com materiais minerados): melhores que os da
  // loja no mesmo nivel, pra valer a pena minerar.
  { id:'espadaforjada', nome:'Espada Forjada',     emoji:'⚒️', tipo:'arma',     preco:900,   dano:34, critico:5, durabilidade:180, material:'ferro', nivelMin:6, forjado:true },
  { id:'espadaouroforjada',nome:'Espada de Ouro Forjada',emoji:'🥇',tipo:'arma',preco:2600,  dano:55, critico:8, durabilidade:220, material:'ouro', nivelMin:11, forjado:true },
  { id:'espadadiamante', nome:'Espada de Diamante', emoji:'💎', tipo:'arma',     preco:7000,  dano:85, critico:12, durabilidade:320, material:'diamante', nivelMin:16, forjado:true },
  { id:'armaduraforjada',nome:'Armadura Forjada',   emoji:'⚒️', tipo:'armadura', preco:1100,  defesa:28, durabilidade:220, material:'ferro', nivelMin:7, forjado:true },
  { id:'armaduradiamante',nome:'Armadura de Diamante',emoji:'💎',tipo:'armadura', preco:8000,  defesa:62, hp:40, durabilidade:360, material:'diamante', nivelMin:17, forjado:true },
  { id:'escudoforjado',  nome:'Escudo Forjado',     emoji:'⚒️', tipo:'escudo',   preco:800,   defesa:20, durabilidade:200, material:'ferro', nivelMin:7, forjado:true },
  { id:'elmoforjado',    nome:'Capacete Forjado',   emoji:'⛑️', tipo:'acessorio', slot:'elmo', preco:700, defesa:16, hp:20, durabilidade:180, material:'ferro', nivelMin:6, forjado:true },
  { id:'botasforjadas',  nome:'Botas Forjadas',     emoji:'👢', tipo:'acessorio', slot:'botas', preco:900, defesa:8, esquiva:14, durabilidade:180, material:'ouro', nivelMin:8, forjado:true },
  { id:'anelforjado',    nome:'Anel Forjado',       emoji:'💍', tipo:'acessorio', slot:'anel', preco:1600, dano:14, critico:10, durabilidade:200, material:'ouro', nivelMin:10, forjado:true },
  { id:'picaretaforjada',nome:'Picareta Forjada',   emoji:'⚒️', tipo:'picareta', preco:2200,  poder:6, durabilidade:380, material:'diamante', nivelMin:14, forjado:true },
  // Mais armas (variedade da loja M4)
  { id:'espadacurta', nome:'Espada Curta',       emoji:'🗡️', tipo:'arma', preco:150,  dano:13, nivelMin:2 },
  { id:'martelo',     nome:'Martelo de Batalha', emoji:'🔨', tipo:'arma', preco:480,  dano:25, nivelMin:5 },
  { id:'besta',       nome:'Besta do Caçador',   emoji:'🏹', tipo:'arma', preco:720,  dano:31, critico:8, nivelMin:7 },
  { id:'adagaveneno', nome:'Adaga Venenosa',     emoji:'☠️', tipo:'arma', preco:880,  dano:33, critico:12, nivelMin:8 },
  { id:'arcolongo',   nome:'Arco Longo Élfico',  emoji:'🏹', tipo:'arma', preco:1150, dano:40, critico:10, nivelMin:9 },
  { id:'machadoduplo',nome:'Machado Duplo',      emoji:'🪓', tipo:'arma', preco:1500, dano:46, nivelMin:10 },
  { id:'cajadofogo',  nome:'Cajado de Fogo',     emoji:'🔥', tipo:'arma', preco:1900, dano:50, critico:8, nivelMin:11 },
  { id:'lancagelo',   nome:'Lança de Gelo',      emoji:'🧊', tipo:'arma', preco:2400, dano:56, nivelMin:12 },
  { id:'martelotrovao',nome:'Martelo do Trovão', emoji:'⚡', tipo:'arma', preco:4200, dano:68, critico:10, nivelMin:15 },
  { id:'foicesombria',nome:'Foice Sombria',      emoji:'🌑', tipo:'arma', preco:6500, dano:82, critico:14, nivelMin:18 },
  { id:'matadragoes', nome:'Espada Mata-Dragões',emoji:'🐉', tipo:'arma', preco:14000,dano:112,critico:12, nivelMin:24, raro:true },
  { id:'luvasguerra', nome:'Luvas de Guerra',    emoji:'🧤', tipo:'acessorio', slot:'luvas', preco:650, dano:7, defesa:5, nivelMin:6 },
  { id:'talismasorte',nome:'Talismã da Sorte',   emoji:'🧿', tipo:'acessorio', slot:'amuleto', preco:1100, critico:12, esquiva:6, nivelMin:10 },
  { id:'talismaprotecao',nome:'Talismã da Proteção',emoji:'🧿',tipo:'acessorio', slot:'amuleto', preco:1300, defesa:16, hp:30, nivelMin:11 },
  // Ferramentas/utilidades funcionais
  { id:'varapesca',   nome:'Vara de Pesca Reforçada',emoji:'🎣',tipo:'ferramenta',slot:'vara',preco:600,poder:3,durabilidade:120,material:'madeira',nivelMin:3 },
  { id:'varadourada', nome:'Vara de Pesca Dourada',emoji:'🎣',tipo:'ferramenta',slot:'vara',preco:2800,poder:6,durabilidade:220,material:'ouro',nivelMin:12 },
  { id:'lanterna',    nome:'Lanterna do Minerador',emoji:'🔦',tipo:'ferramenta',slot:'lanterna',preco:700,poder:2,durabilidade:160,material:'ferro',nivelMin:4 },
  { id:'cofre',       nome:'Cofre Reforçado',    emoji:'🏦', tipo:'utilidade', preco:5000, nivelMin:10 },
  { id:'kitforja',    nome:'Kit de Forja Profissional',emoji:'🧰',tipo:'utilidade',preco:3500,nivelMin:9 },
  { id:'kitreparos',  nome:'Kit de Reparos',     emoji:'🧰', tipo:'consumivel', preco:180, efeito:'reparo', nivelMin:1 },
  { id:'penafenix',   nome:'Pena de Fênix',      emoji:'🪶', tipo:'consumivel', preco:900, efeito:'fenix', nivelMin:8 },
  { id:'pedraevolucao',nome:'Pedra da Evolução', emoji:'🔷', tipo:'consumivel', preco:2500,efeito:'evolucao', nivelMin:10 },
  { id:'racaopremium',nome:'Ração Premium de Pet',emoji:'🍖',tipo:'consumivel', preco:120, efeito:'pet', nivelMin:1 },
];
// Minerios/materiais que caem na mineracao e o mercador compra.
// Os ids antigos (ferro, erva, fruta) continuam no inventario.
const MINERIOS = [
  { id:'pedra', nome:'Pedra', emoji:'🪨', precoVenda:4, raridade:'comum' },
  { id:'carvao', nome:'Carvão', emoji:'⚫', precoVenda:8, raridade:'comum' },
  { id:'ferro', nome:'Ferro', emoji:'⛓️', precoVenda:25, raridade:'incomum' },
  { id:'ouro', nome:'Ouro', emoji:'🥇', precoVenda:90, raridade:'raro' },
  { id:'esmeralda', nome:'Esmeralda', emoji:'💚', precoVenda:260, raridade:'muito raro' },
  { id:'diamante', nome:'Diamante', emoji:'💎', precoVenda:700, raridade:'lendário' },
  { id:'cristalinfinito', nome:'Cristal do Infinito', emoji:'🌌', precoVenda:5000, raridade:'mítico' },
  { id:'madeira', nome:'Madeira', emoji:'🪵', precoVenda:6, raridade:'comum' },
  { id:'ervamedicinal', nome:'Erva Medicinal', emoji:'🌿', precoVenda:12, raridade:'comum', planta:true },
  { id:'cogumelo', nome:'Cogumelo', emoji:'🍄', precoVenda:20, raridade:'incomum', planta:true },
  { id:'flordourada', nome:'Flor Dourada', emoji:'🌼', precoVenda:180, raridade:'raro', planta:true },
  { id:'raizlendaria', nome:'Raiz Lendária', emoji:'✨', precoVenda:1500, raridade:'lendário', planta:true },
];
const MATERIAIS = Object.fromEntries(MINERIOS.map(m=>[m.id,m]));
function minerioPorId(id){ return MATERIAIS[id] || null; }
function acharMinerio(entrada){
  const bruto=Array.isArray(entrada)?entrada.join(' '):String(entrada||'');
  const norm=normalizarTextoItem(bruto);
  if(!norm) return null;
  const apelidos={cristal:'cristalinfinito',infinito:'cristalinfinito',pedras:'pedra',diamantes:'diamante',esmeraldas:'esmeralda'};
  if(apelidos[norm]) return minerioPorId(apelidos[norm]);
  return MINERIOS.find(m=>m.id===norm||normalizarTextoItem(m.nome)===norm)||null;
}
const ALIASES_ITEM = { couro:'armadura', madeira:'espadamadeira', ferro:'espada', dragao:'espadadragao', lendaria:'excalibur', placas:'placa', pocao_vida:'pocao', vida:'pocao', maxima:'pocaomaxima', grande:'pocaogrande', leve:'pocaoleve', forca:'elixirforca', sorte:'pocaosorte', fuga:'pergaminhofuga', pergaminho:'pergaminhofuga', anel:'anelforca', amuleto:'amuletovida', capa:'capasombria', botas:'botasvento', elmo:'elmoferro', coroa:'coroarei', infinito:'laminainfinito', picareta:'picaretamadeira', bota:'botasvento', vara:'varapesca', kit:'kitreparos' };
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
  return (item.dano||0)*2 + (item.defesa||0)*2 + (item.critico||0) + (item.esquiva||0) + Math.floor((item.hp||0)/5) + (item.poder||0)*20;
}
function descricaoItem(item){
  if(!item) return '';
  const p=[];
  if(item.dano) p.push(`⚔️ dano +${item.dano}`);
  if(item.defesa) p.push(`🛡️ defesa +${item.defesa}`);
  if(item.critico) p.push(`💥 crítico +${item.critico}%`);
  if(item.esquiva) p.push(`💨 esquiva +${item.esquiva}%`);
  if(item.hp) p.push(`❤️ HP máx +${item.hp}`);
  if(item.tipo==='picareta') p.push(`⛏️ poder de mineração ${item.poder} • durabilidade ${item.durabilidade}`);
  if(item.id==='varapesca'||item.id==='varadourada') p.push(`🎣 pescar rende mais moedas e XP • durabilidade ${item.durabilidade}`);
  if(item.id==='lanterna') p.push(`🔦 mineração acha pedra rara mais fácil • durabilidade ${item.durabilidade}`);
  if(item.id==='cofre') p.push('🏦 aumenta seu limite de saldo em 5 milhões');
  if(item.id==='kitforja') p.push('🧰 forjar custa 25% menos moedas');
  if(item.tipo==='consumivel'){
    if(item.efeito==='cura') p.push(item.cura>=9999?'❤️ cura total':`❤️ cura ${item.cura} HP`);
    else if(item.efeito==='forca') p.push(`🔥 +${item.valor} dano na próxima luta`);
    else if(item.efeito==='defesa') p.push(`🧱 +${item.valor} defesa na próxima luta`);
    else if(item.efeito==='sorte') p.push(`🍀 +${item.valor}% crítico e +50% moedas na próxima luta`);
    else if(item.efeito==='xp') p.push('✨ XP dobrado por 1 hora');
    else if(item.efeito==='fuga') p.push('📜 foge do chefão sem perder moedas');
    else if(item.efeito==='infinito') p.push(`🌌 +${item.valor} dano/defesa e crítico na próxima luta`);
    else if(item.efeito==='reparo') p.push('🔧 repara o equipamento mais gasto, sem material');
    else if(item.efeito==='fenix') p.push('🪶 se perder pro chefão, revive sem perder moedas');
    else if(item.efeito==='evolucao') p.push('🔷 evolui seu pet ou encanta sua arma +1');
    else if(item.efeito==='pet') p.push('🍖 alimenta e fortalece seu pet');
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


// ---- Teto de saldo (anti-glitch de dinheiro infinito) ----
// Carteira + banco juntos nao passam do teto. O $adddinheiro do
// dono continua sem limite de USO: quando ele entrega acima do
// teto, o valor entregue vira o teto autorizado daquela pessoa
// (respeita o que o dono deu), mas ganho normal acima disso nao
// acumula mais. Saldo negativo/NaN e saneado no save.
const SALDO_MAX = 10000000; // 10 milhoes de moedas
function tetoSaldo(u){
  const autorizado = Number(u && u.tetoAutorizado) || 0;
  const bonusCofre = u && Array.isArray(u.inventario) && u.inventario.includes('cofre') ? 5000000 : 0;
  return Math.max(SALDO_MAX + bonusCofre, autorizado);
}
function saldoTotal(u){ return (Number(u&&u.moedas)||0) + (Number(u&&u.banco)||0); }
function sanearSaldo(u){
  if(!u || typeof u!=='object') return u;
  u.moedas = Math.max(0, Math.floor(Number(u.moedas)||0));
  u.banco = Math.max(0, Math.floor(Number(u.banco)||0));
  const teto = tetoSaldo(u);
  let excesso = saldoTotal(u) - teto;
  if(excesso > 0){
    const tiraCarteira = Math.min(u.moedas, excesso);
    u.moedas -= tiraCarteira; excesso -= tiraCarteira;
    if(excesso > 0) u.banco = Math.max(0, u.banco - excesso);
  }
  return u;
}
// Credita respeitando o teto e devolve quanto entrou de verdade
// (pra avisar a pessoa quando bate no limite).
function creditar(u, valor){
  const v = Math.max(0, Math.floor(Number(valor)||0));
  const antes = saldoTotal(u);
  u.moedas = (Number(u.moedas)||0) + v;
  sanearSaldo(u);
  if(!u.habilidades || typeof u.habilidades!=='object') u.habilidades={};
  if(typeof u.karma!=='number') u.karma=0;
  if(typeof u.prestigio!=='number') u.prestigio=0;
  if(!u.encantamentos || typeof u.encantamentos!=='object') u.encantamentos={};
  registrarStreak(u);
  const creditado = Math.max(0, saldoTotal(u) - antes);
  return { creditado, perdido: v - creditado, teto: tetoSaldo(u), noTeto: saldoTotal(u) >= tetoSaldo(u) };
}
function avisoTeto(res){
  return res && res.perdido > 0
    ? `\n🏦 Você bateu no limite de saldo (${res.teto.toLocaleString('pt-BR')} moedas): ${res.perdido.toLocaleString('pt-BR')} não couberam. Gasta um pouco na $loja!`
    : '';
}

// ---- Durabilidade de arma/armadura/picareta ----
// u.durabilidade[itemId] = pontos restantes. Item quebrado (0)
// continua no inventario/equipado, mas NAO conta dano/defesa/HP
// nem minera, ate reparar ($reparar) ou comprar outro.
function durabilidadeMax(item){
  if(!item || item.tipo==='consumivel') return 0;
  if(item.durabilidade) return item.durabilidade;
  const base = item.tipo==='arma' ? 90 : item.tipo==='armadura' ? 110 : item.tipo==='escudo' ? 90 : 140;
  return base + Math.min(220, Math.floor((item.preco||0)/40)) + (item.raro ? 120 : 0);
}
function durabilidadeAtual(u, item){
  if(!item) return 0;
  const max = durabilidadeMax(item);
  const atual = u && u.durabilidade ? u.durabilidade[item.id] : undefined;
  return typeof atual === 'number' && Number.isFinite(atual) ? Math.max(0, Math.min(max, Math.floor(atual))) : max;
}
function itemQuebrado(u, item){ return !!item && durabilidadeMax(item) > 0 && durabilidadeAtual(u,item) <= 0; }
function textoDurabilidade(u, item){
  const max = durabilidadeMax(item);
  if(!max) return '';
  const atual = durabilidadeAtual(u,item);
  return atual <= 0 ? '💥 QUEBRADO (repara com $reparar)' : `🔧 durabilidade ${atual}/${max}`;
}
// Material pra reparar conforme o item (espada de diamante pede
// diamante, de ferro pede ferro...). Sem material, paga moedas.
function materialReparo(item){
  if(!item) return 'ferro';
  if(item.material) return item.material;
  const id = item.id;
  if(/diamante/.test(id)) return 'diamante';
  if(/infinito|excalibur|celestial|divina|coroa/.test(id)) return 'cristalinfinito';
  if(/dragao/.test(id)) return 'esmeralda';
  if(/ouro|dourada/.test(id)) return 'ouro';
  if(/madeira|adaga|couro|armadura$/.test(id)) return 'madeira';
  if(/gelida|mitril|katana|foice|cajado|sombria/.test(id)) return 'esmeralda';
  return 'ferro';
}
function custoReparo(u, item){
  const max = durabilidadeMax(item);
  const atual = durabilidadeAtual(u,item);
  const falta = Math.max(0, max - atual);
  const fracao = max ? falta / max : 0;
  const material = materialReparo(item);
  const qtdMaterial = falta <= 0 ? 0 : Math.max(1, Math.ceil(fracao * (item.raro ? 5 : 3)));
  const moedas = falta <= 0 ? 0 : Math.max(10, Math.ceil((item.preco||100) * fracao * 0.6));
  return { falta, max, atual, material, qtdMaterial, moedas };
}
// Gasta durabilidade dos itens equipados dos slots/tipos pedidos.
// Devolve a lista de itens que quebraram agora (pra avisar).
function gastarDurabilidade(u, slots, pontos){
  const quebrados = [];
  if(!u || !u.equipado || !(pontos > 0)) return quebrados;
  if(!u.durabilidade || typeof u.durabilidade !== 'object') u.durabilidade = {};
  for(const slot of slots){
    const item = itemPorId(u.equipado[slot]);
    if(!item || durabilidadeMax(item) <= 0) continue;
    const antes = durabilidadeAtual(u,item);
    if(antes <= 0) continue;
    const depois = Math.max(0, antes - pontos);
    if(depois <= 0){
      // Quebrou = some do inventario e do equipado; pode comprar
      // ou forjar outro normalmente depois.
      quebrados.push(item);
      delete u.equipado[slot];
      u.inventario = (u.inventario||[]).filter(x=>x!==item.id);
      delete u.durabilidade[item.id];
      if(u.encantamentos) delete u.encantamentos[item.id];
    } else u.durabilidade[item.id] = depois;
  }
  return quebrados;
}
function avisoQuebrados(quebrados){
  if(!quebrados || !quebrados.length) return '';
  return quebrados.map(i=>`\n💥 *Sua ${i.nome} quebrou e sumiu!* Compra outra na $loja ou forja com $forjar ${i.id}`).join('');
}


// ---- Habilidades, streak, prestigio, conquistas, poder ----
// Habilidades sobem usando: minerar->Mining, trabalhar->Working,
// pescar->Fishing. Nivel sai do XP acumulado (nada de numero falso).
const HABILIDADES = {
  mining:  { nome:'Mining',  emoji:'⛏️' },
  working: { nome:'Working', emoji:'💼' },
  fishing: { nome:'Fishing', emoji:'🎣' },
};
function nivelHabilidade(xp){ return Math.floor(Math.sqrt(Math.max(0,xp||0)/10)) + 1; }
function ganharHabilidade(u, chave, qtd){
  if(!u.habilidades || typeof u.habilidades!=='object') u.habilidades={};
  const antes=nivelHabilidade(u.habilidades[chave]||0);
  u.habilidades[chave]=(u.habilidades[chave]||0)+(qtd||10);
  const depois=nivelHabilidade(u.habilidades[chave]);
  return { nivel:depois, subiu:depois>antes };
}
function topHabilidades(u){
  return Object.entries(HABILIDADES)
    .map(([chave,h])=>({ chave, ...h, xp:(u.habilidades&&u.habilidades[chave])||0, nivel:nivelHabilidade((u.habilidades&&u.habilidades[chave])||0) }))
    .sort((a,b)=>b.xp-a.xp).slice(0,3);
}
// Streak: dias seguidos usando o bot (fuso de Sao Paulo). Conta
// quando a conta RPG e mexida (preencher), uma vez por dia.
function diaSP(ts){
  try{ return new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo'}).format(new Date(ts)); }
  catch(e){ return new Date(ts).toISOString().slice(0,10); }
}
function registrarStreak(u){
  if(!u.streak || typeof u.streak!=='object') u.streak={dias:0,ultimoDia:''};
  const hoje=diaSP(Date.now());
  if(u.streak.ultimoDia===hoje) return u.streak.dias||1;
  const ontem=diaSP(Date.now()-86400000);
  u.streak.dias = u.streak.ultimoDia===ontem ? (u.streak.dias||0)+1 : 1;
  u.streak.ultimoDia=hoje;
  return u.streak.dias;
}
const PRESTIGIO_NIVEL_MIN=30;
function conquistasDe(u){
  const c=[];
  if(u.level>=2) c.push('🏆 Nível 2 alcançado');
  if(u.level>=5) c.push('👑 Nível 5 alcançado');
  if(u.level>=10) c.push('💎 Nível 10 alcançado');
  if(u.level>=20) c.push('🌌 Nível 20 alcançado');
  if(saldoTotal(u)>=500) c.push('💰 500 moedas guardadas');
  if(saldoTotal(u)>=10000) c.push('🤑 10 mil moedas guardadas');
  if(saldoTotal(u)>=100000) c.push('🏦 100 mil moedas guardadas');
  if((u.inventario||[]).length>=3) c.push('🎒 3 itens no inventário');
  if((u.vitorias||0)>=1) c.push('👹 Primeiro chefão derrotado');
  if((u.vitorias||0)>=10) c.push('⚔️ 10 chefões derrotados');
  if((u.prestigio||0)>=1) c.push('⭐ Prestígio alcançado');
  if(u.inventario && u.inventario.some(id=>{ const i=itemPorId(id); return i&&i.raro; })) c.push('🌌 Item lendário na mochila');
  return c;
}
function poderTotal(u){
  return danoTotal(u)*2 + defesaTotal(u)*2 + criticoTotal(u) + esquivaTotal(u)
    + (u.level||1)*5 + (u.prestigio||0)*100;
}
const CLASSES_RPG={
  guerreiro:{nome:'Guerreiro',emoji:'🛡️',bonus:'+defesa nas lutas e duelos'},
  mago:{nome:'Mago',emoji:'🧙',bonus:'+XP ao treinar e lutar'},
  arqueiro:{nome:'Arqueiro',emoji:'🏹',bonus:'+crítico e moedas ao caçar'},
  assassino:{nome:'Assassino',emoji:'🥷',bonus:'+crítico e chance no roubo'},
  ladino:{nome:'Ladino',emoji:'🗡️',bonus:'+chance e moedas no roubo'},
};


// ---- Forjar e encantar ----
// Receitas do $forjar: materiais minerados + moedas.
const RECEITAS_FORJA = {
  espadaforjada:    { materiais:{ ferro:6, carvao:4 }, moedas:200 },
  espadaouroforjada:{ materiais:{ ouro:5, ferro:4 }, moedas:600 },
  espadadiamante:   { materiais:{ diamante:4, ouro:3 }, moedas:1500 },
  armaduraforjada:  { materiais:{ ferro:8, carvao:4 }, moedas:300 },
  armaduradiamante: { materiais:{ diamante:5, esmeralda:2 }, moedas:1800 },
  escudoforjado:    { materiais:{ ferro:5, madeira:3 }, moedas:200 },
  elmoforjado:      { materiais:{ ferro:4, carvao:2 }, moedas:150 },
  botasforjadas:    { materiais:{ ouro:3, ferro:3 }, moedas:250 },
  anelforjado:      { materiais:{ ouro:4, esmeralda:1 }, moedas:400 },
  picaretaforjada:  { materiais:{ diamante:3, ferro:5 }, moedas:800 },
};
// Encantamento por item: u.encantamentos[itemId] = nivel (+1, +2...)
// Cada nivel soma ~10% dos stats do item (minimo +1 no principal).
const ENCANTAMENTO_MAX = 10;
function nivelEncantamento(u, item){
  if(!u || !item || !u.encantamentos) return 0;
  return Math.max(0, Math.min(ENCANTAMENTO_MAX, Math.floor(u.encantamentos[item.id]||0)));
}
function bonusEncantamento(u, item){
  const nivel = nivelEncantamento(u,item);
  if(!nivel || !item) return { dano:0, defesa:0, critico:0, esquiva:0, hp:0 };
  const escala = (base)=> base ? Math.max(1, Math.round(base * 0.10 * nivel)) : 0;
  return { dano:escala(item.dano), defesa:escala(item.defesa), critico:escala(item.critico),
           esquiva:escala(item.esquiva), hp:escala(item.hp) };
}
function custoEncantar(u, item){
  const nivel = nivelEncantamento(u,item);
  const proximo = nivel + 1;
  const material = proximo<=3 ? 'esmeralda' : proximo<=7 ? 'diamante' : 'cristalinfinito';
  const qtdMaterial = proximo<=3 ? 1 : proximo<=7 ? 2 : 1;
  const moedas = 200 * proximo;
  const chance = proximo<=3 ? 1 : Math.max(0.35, 0.95 - proximo*0.07);
  return { nivel, proximo, material, qtdMaterial, moedas, chance };
}
function somaEquipados(u, campo){
  return itensEquipados(u).reduce((t,i)=>t+(i[campo]||0)+bonusEncantamento(u,i)[campo],0);
}

function itensEquipados(u){
  return Object.values((u&&u.equipado)||{}).map(itemPorId).filter(i=>i && !itemQuebrado(u,i));
}
function vidaMax(u){
  const bonus=somaEquipados(u,'hp');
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
  if(!u.durabilidade || typeof u.durabilidade!=='object') u.durabilidade={};
  if(typeof u.banco!=='number') u.banco=0;
  if(typeof u.energia!=='number') u.energia=100;
  if(!u.encantamentos || typeof u.encantamentos!=='object') u.encantamentos={};
  if(!u.habilidades || typeof u.habilidades!=='object') u.habilidades={};
  if(typeof u.karma!=='number') u.karma=0;
  if(typeof u.prestigio!=='number') u.prestigio=0;
  if(!Array.isArray(u.pets)) u.pets=[];
  if(!u.streak || typeof u.streak!=='object') u.streak={dias:0,ultimoDia:''};
  sanearSaldo(u);
  const agora=Date.now();
  if(u.ultimaRegen && u.vida<vidaMax(u)){
    const ganho=Math.floor((agora-u.ultimaRegen)/60000);
    if(ganho>0){ u.vida=Math.min(vidaMax(u), u.vida+ganho); u.ultimaRegen=agora; }
  } else if(!u.ultimaRegen) u.ultimaRegen=agora;
  if(u.vida>vidaMax(u)) u.vida=vidaMax(u);
  return u;
}
function danoTotal(u){
  const itens=somaEquipados(u,'dano');
  return 5 + itens + (u.level||1)*2 + ((u.buffs&&u.buffs.danoExtra)||0) + (u.classe==='guerreiro'?5:0) + (u.prestigio||0)*10;
}
function defesaTotal(u){
  const itens=somaEquipados(u,'defesa');
  return itens + ((u.buffs&&u.buffs.defesaExtra)||0) + (u.classe==='guerreiro'?8:0) + (u.prestigio||0)*5;
}
function criticoTotal(u){
  return 15 + somaEquipados(u,'critico') + ((u.buffs&&u.buffs.critExtra)||0) + (u.classe==='arqueiro'?10:0) + (u.classe==='assassino'?15:0);
}
function esquivaTotal(u){
  return 10 + somaEquipados(u,'esquiva');
}

// ---- Identidade da conta (LID x telefone) ----
// BUG QUE ISSO CORRIGE: a conta nascia num formato de ID (telefone,
// resolvido no $criarconta) e comandos antigos procuravam pelo
// participant cru (LID com sufixo de aparelho, ou o JID do grupo
// quando o participant vinha vazio) — a pessoa criava a conta e
// metade do RPG dizia "cria sua conta primeiro". Agora get/save
// canonizam o ID, aprendem o par LID<->telefone em
// database/rpg-alias.json e migram conta legada pro ID canonico,
// entao a mesma pessoa resolve igual em todos os comandos.
function lerAliases(){
  const d = db.read('rpg-alias.json', {});
  return d && typeof d==='object' && !Array.isArray(d) ? d : {};
}
function registrarAliases(candidatos, canonico){
  if(!canonico) return;
  const aliases = lerAliases();
  let mudou = false;
  for(const c of candidatos||[]){
    const n = normalizarJid(c);
    if(n && n!==canonico && aliases[n]!==canonico){ aliases[n]=canonico; mudou=true; }
  }
  if(mudou) db.write('rpg-alias.json', aliases);
}
// Chave onde a conta da pessoa mora (ou moraria): alias aprendido,
// chave exata, chave normalizada, ou variante do mesmo numero
// (com/sem 55, com/sem nono digito) ja salva.
function chaveCanonica(id, all){
  const normal = normalizarJid(id);
  if(!normal) return null;
  const aliases = lerAliases();
  if(aliases[normal]) return aliases[normal];
  if(all && all[normal]) return normal;
  if(all && normal.endsWith('@s.whatsapp.net')){
    const variante = Object.keys(all).find(k =>
      k.endsWith('@s.whatsapp.net') && mesmoNumeroDigitos(digitosDe(k), digitosDe(normal)));
    if(variante) return variante;
  }
  return normal;
}
function get(id) {
  const all = db.read('rpg.json', {});
  const chave = chaveCanonica(id, all);
  return chave && all[chave] ? preencher(all[chave]) : null;
}
function save(id, user) {
  const all = db.read('rpg.json', {});
  const chave = chaveCanonica(id, all);
  if(!chave) return;
  // Migra conta legada: apaga duplicata em variante/alias do mesmo
  // dono pra nao divergir duas contas da mesma pessoa.
  const aliases = lerAliases();
  for(const k of Object.keys(all)){
    if(k===chave) continue;
    const mesmaPessoa = aliases[normalizarJid(k)||k]===chave
      || (k.endsWith('@s.whatsapp.net') && chave.endsWith('@s.whatsapp.net')
          && mesmoNumeroDigitos(digitosDe(k), digitosDe(chave)));
    if(mesmaPessoa) delete all[k];
  }
  all[chave] = sanearSaldo(preencher(user)); db.write('rpg.json', all);
}
// Acha a conta de quem mandou tentando todos os formatos de ID
// (telefone, LID, participantAlt...): a conta pode ter sido criada
// num formato e o comando chegar no outro. Aprende o par de IDs
// pra comandos que so recebem um formato tambem acharem a conta.
function resolverConta(msg, sock){
  const key=(msg&&msg.key)||{};
  const candidatos=[idDoRemetente(msg,sock), key.participant, key.participantAlt, key.remoteJidAlt, key.remoteJid]
    .map(normalizarJid).filter(Boolean);
  const unicos=[...new Set(candidatos)];
  const all = db.read('rpg.json', {});
  for(const id of unicos){
    const chave = chaveCanonica(id, all);
    if(chave && all[chave]){
      registrarAliases(unicos, chave);
      return {id:chave, u:preencher(all[chave])};
    }
  }
  const id = unicos.find(x=>x.endsWith('@s.whatsapp.net')) || unicos[0] || null;
  if(id) registrarAliases(unicos, id);
  return {id, u:null};
}
// Acha a conta de outra pessoa pelos IDs conhecidos dela, sem criar.
function contaDeIds(ids){
  const lista=[...new Set((ids||[]).map(normalizarJid).filter(Boolean))];
  const all = db.read('rpg.json', {});
  for(const id of lista){
    const chave = chaveCanonica(id, all);
    if(chave && all[chave]){
      registrarAliases(lista, chave);
      return {id:chave, u:preencher(all[chave])};
    }
  }
  return {id:lista.find(x=>x.endsWith('@s.whatsapp.net'))||lista[0]||null, u:null};
}
// Acha a conta de outra pessoa (dono dando dinheiro): tenta os IDs
// resolvidos dela; se nao tiver conta, cria uma no ID principal.
function contaDaPessoa(ids, nome){
  const achada = contaDeIds(ids);
  if(achada.u) return {...achada, criada:false};
  if(!achada.id) return {id:null,u:null,criada:false};
  registrarAliases(ids, achada.id);
  return {id:achada.id, u:criar(achada.id, nome||'Jogador'), criada:true};
}
function criar(id, nome) {
  const u = { nome, level:1, xp:0, moedas:100, banco:0, vida:100, energia:100, inventario:[], equipado:{}, vitorias:0, derrotas:0, ultimoTrabalho:0, ultimaRegen:Date.now(), buffs:{}, durabilidade:{}, encantamentos:{}, habilidades:{}, karma:0, prestigio:0, pets:[], streak:{dias:0,ultimoDia:''} };
  save(id,u); return u;
}
function addXP(id, xp) {
  const u = get(id); if(!u) return null;
  u.xp += xp;
  let subiu=false;
  while (u.xp >= u.level*100) { u.xp-=u.level*100; u.level++; creditar(u,50); subiu=true; }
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
  resolverConta, contaDaPessoa, contaDeIds, SALDO_MAX, tetoSaldo, saldoTotal, sanearSaldo, creditar, avisoTeto, MINERIOS, minerioPorId, acharMinerio, durabilidadeMax, durabilidadeAtual, itemQuebrado, textoDurabilidade, materialReparo, custoReparo, gastarDurabilidade, avisoQuebrados, HABILIDADES, nivelHabilidade, ganharHabilidade, topHabilidades, registrarStreak, PRESTIGIO_NIVEL_MIN, conquistasDe, poderTotal, CLASSES_RPG, RECEITAS_FORJA, ENCANTAMENTO_MAX, nivelEncantamento, bonusEncantamento, custoEncantar };
