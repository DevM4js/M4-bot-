// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $fipe <marca> <modelo> [ano]: preco na Tabela FIPE (API gratis).
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const axios = require('axios');
const apis = require('../utils/apis');
const BASE = apis.get('fipe') + '/carros';
function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
async function pegar(url) {
  const r = await axios.get(url, { timeout: 15000 });
  return r.data;
}
module.exports = { name: 'fipe', aliases: ['tabelafipe','precofipe','valorcarro'], description: 'Preco FIPE do carro: $fipe volkswagen gol',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  if (args.length < 2) { await responder(sock, jid, msg, '🚗 *TABELA FIPE*\n━━━━━━━━━━━━━━━\nUse: $fipe <marca> <modelo>\nEx: $fipe volkswagen gol\nEx: $fipe fiat uno 2015'); return; }
  await responder(sock, jid, msg, vida.espera('o preço na FIPE'));
  try {
    const anoPedido = /^\d{4}$/.test(args[args.length - 1]) ? args[args.length - 1] : null;
    const termos = anoPedido ? args.slice(0, -1) : args;
    const marcaTxt = norm(termos[0]);
    const modeloTxt = norm(termos.slice(1).join(' '));
    const marcas = await pegar(BASE + '/marcas');
    const marca = marcas.find((m) => norm(m.nome) === marcaTxt) || marcas.find((m) => norm(m.nome).includes(marcaTxt));
    if (!marca) { await responder(sock, jid, msg, '🚗 Não achei a marca *' + termos[0] + '*. Confere o nome (ex: volkswagen, fiat, chevrolet, ford, toyota).'); return; }
    const dadosModelos = await pegar(BASE + '/marcas/' + marca.codigo + '/modelos');
    const modelos = dadosModelos.modelos || [];
    const palavras = modeloTxt.split(/\s+/).filter(Boolean);
    const candidatos = modelos.filter((m) => palavras.every((p) => norm(m.nome).includes(p)));
    if (!candidatos.length) { await responder(sock, jid, msg, '🚗 Não achei modelo *' + termos.slice(1).join(' ') + '* da ' + marca.nome + '. Tenta um nome mais curto (ex: $fipe ' + termos[0] + ' gol).'); return; }
    const modelo = candidatos[0];
    const anos = await pegar(BASE + '/marcas/' + marca.codigo + '/modelos/' + modelo.codigo + '/anos');
    const ano = (anoPedido && anos.find((a) => String(a.nome).startsWith(anoPedido))) || anos[0];
    const preco = await pegar(BASE + '/marcas/' + marca.codigo + '/modelos/' + modelo.codigo + '/anos/' + ano.codigo);
    const outros = candidatos.slice(1, 4).map((m) => '• ' + m.nome).join('\n');
    await responder(sock, jid, msg, `🚗 *TABELA FIPE*\n━━━━━━━━━━━━━━━\n🏷️ ${preco.Marca} ${preco.Modelo}\n📅 Ano: ${preco.AnoModelo} | ⛽ ${preco.Combustivel}\n💰 Preço médio: *${preco.Valor}*\n🗓️ Referência: ${preco.MesReferencia}\n🔢 Código FIPE: ${preco.CodigoFipe}${outros ? '\n━━━━━━━━━━━━━━━\nOutras versões achadas:\n' + outros : ''}`);
  } catch (e) {
    await responder(sock, jid, msg, vida.erro('consultar a FIPE agora. Tenta de novo daqui a pouco.'));
  }
 } };
