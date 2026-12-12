// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Listas públicas usadas pelos comandos +18. A busca de mídia é feita
// somente nas fontes públicas já integradas ao bot (RedGifs, Eporner,
// waifu.pics e nekos.life), sem conteúdo vazado ou privado.
const vida = require('./vida');

const ATRIZES = [
  'Mia Khalifa', 'Riley Reid', 'Lana Rhoades', 'Abella Danger',
  'Adriana Chechik', 'Angela White', 'Sasha Grey', 'Tori Black',
  'Kendra Lust', 'Brandi Love', 'Eva Elfie', 'Alexis Texas',
  'Asa Akira', 'Nicole Aniston', 'Madison Ivy', 'Dani Daniels',
  'Cherie DeVille', 'Lisa Ann', 'Julia Ann', 'Phoenix Marie',
  'Ava Addams', 'Valentina Nappi', 'Little Caprice', 'Emily Willis',
  'Vanna Bardot', 'Blake Blossom', 'Sky Bri', 'Violet Myers',
  'Elisa Sanches', 'Monica Santhiago', 'Patrícia Kimberly',
  'Júlia Paes', 'Vivi Fernandez', 'Bruna Ferraz', 'Emme White',
  'Martina Smeraldi', 'Fernanda Chocolate', 'Bianca Naldy',
];

const CRIADORAS_ONLYFANS = [
  'Sophie Rain', 'Corinna Kopf', 'Mia Malkova', 'Riley Reid',
  'Abella Danger', 'Lena The Plug', 'Angela White', 'Eva Elfie',
  'Sky Bri', 'Violet Myers', 'Amouranth', 'Belle Delphine',
  'Andressa Urach', 'Rita Cadillac', 'Geisy Arruda', 'Tati Zaqui',
  'MC Mirella', 'Valesca Popozuda', 'Suzy Cortez', 'Kerolay Chaves',
  'Fernanda Campos', 'Key Alves', 'Martina Oliveira', 'Luiza Ambiel',
];

function listaNumerada(nomes) {
  return nomes.map((nome, i) => `${String(i + 1).padStart(2, '0')}. ${nome}`).join('\n');
}

function textoAtrizes(prefixo = '$') {
  return [
    '🔞 *ATRIZES +18*',
    vida.SEP,
    listaNumerada(ATRIZES),
    vida.SEP,
    `👑 O ${prefixo}porn é exclusivo VIP.`,
    `Use: ${prefixo}porn <nome>`,
    `Exemplo: ${prefixo}porn Mia Khalifa`,
  ].join('\n');
}

function textoOnlyFans(prefixo = '$') {
  return [
    '🔞 *ONLYFANS — CRIADORAS FAMOSAS*',
    vida.SEP,
    listaNumerada(CRIADORAS_ONLYFANS),
    vida.SEP,
    `Use: ${prefixo}onlyfans <nome>`,
    `Exemplo: ${prefixo}onlyfans Sophie Rain`,
    '📩 A mídia pública encontrada vai para o seu PV.',
  ].join('\n');
}

module.exports = { ATRIZES, CRIADORAS_ONLYFANS, textoAtrizes, textoOnlyFans };
