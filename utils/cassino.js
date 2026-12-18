// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $cassino <valor>: caça-níquel HTML jogável na tela do WhatsApp,
// apostando as moedas do RPG (carteira). O bot confere o saldo
// antes ("você tem dinheiro suficiente?"), debita a aposta ao
// abrir, sorteia os rolos e credita o prêmio na hora — a tela
// HTML anima os rolos girando e parando no resultado que já valeu
// (a página roda no celular e não devolve clique pro bot).
// Sem valor: mostra saldo e como apostar, sem debitar nada.
const { responder } = require('./header');
const { enviarHtml, escaparHtml, nomeBot, prefixo } = require('./html');
const rpg = require('./rpg');
const db = require('./db');
const config = require('../config');

// Sessão de cassino: jogar de pouquinho em pouquinho, não tudo de
// uma vez. A pessoa aposta 100, gira, aperta GIRAR DE NOVO na mesma
// sessão, o saldo atualiza a cada giro, e quando o dinheiro acaba
// aparece "você não tem dinheiro pra jogar". Estado em
// database/cassino-sessoes.json (runtime, fora do zip).
function carregarSessoes() {
  const d = db.read('cassino-sessoes.json', {});
  return d && typeof d === 'object' && !Array.isArray(d) ? d : {};
}
function sessaoDe(id) { return carregarSessoes()[id] || null; }
function salvarSessao(id, sessao) {
  const todas = carregarSessoes();
  if (sessao) todas[id] = sessao; else delete todas[id];
  db.write('cassino-sessoes.json', todas);
}
// Botões clicáveis depois de cada giro (quick_reply): GIRAR DE NOVO
// mantém a sessão sem recomeçar do zero. O clique volta pro bot
// pelo index (cassino_girar/cassino_parar) e a mensagem do clique
// é apagada do grupo, igual ao pênalti.
async function enviarBotoesCassino(sock, jid, msg, aposta, saldo) {
  const { proto, generateWAMessageFromContent } = require('baileys');
  const IM = proto.Message.InteractiveMessage;
  const botoes = [
    { texto: '🎰 GIRAR DE NOVO (' + fmt(aposta) + ')', id: 'cassino_girar' },
    { texto: '🛑 Parar de jogar', id: 'cassino_parar' },
  ];
  const conteudo = { viewOnceMessage: { message: {
    messageContextInfo: { deviceListMetadata: {}, deviceListMetadataVersion: 2 },
    interactiveMessage: IM.create({
      header: IM.Header.create({ title: '🎰 Cassino ' + (config.botName || 'M4 BOT'), hasMediaAttachment: false }),
      body: IM.Body.create({ text: '👛 Saldo: *' + fmt(saldo) + ' moedas* • Aposta: *' + fmt(aposta) + '*\nAperta pra girar de novo, de pouquinho em pouquinho 🎲' }),
      footer: IM.Footer.create({ text: '🎰 Cassino • Vinícius (M4)' }),
      nativeFlowMessage: IM.NativeFlowMessage.create({ buttons: botoes.map(b => ({
        name: 'quick_reply',
        buttonParamsJson: JSON.stringify({ display_text: b.texto, id: b.id }),
      })) }),
    }),
  } } };
  const userJid = sock.user && sock.user.id;
  const waMsg = generateWAMessageFromContent(jid, conteudo, { userJid, quoted: msg });
  await sock.relayMessage(jid, waMsg.message, { messageId: waMsg.key.id,
    additionalNodes: [{ tag: 'biz', attrs: {}, content: [{ tag: 'interactive', attrs: { type: 'native_flow', v: '1' },
      content: [{ tag: 'native_flow', attrs: { v: '9', name: 'mixed' } }] }] }] });
}

const APOSTA_MIN = 10;
const APOSTA_MAX = 10000;
// Símbolos com peso (raridade) e prêmio de três iguais (x aposta).
const SIMBOLOS = [
  { s: '🍒', peso: 26, premio: 6 },
  { s: '🍋', peso: 22, premio: 8 },
  { s: '🍇', peso: 18, premio: 10 },
  { s: '🔔', peso: 14, premio: 14 },
  { s: '⭐', peso: 10, premio: 20 },
  { s: '💎', peso: 6, premio: 35 },
  { s: '7️⃣', peso: 4, premio: 60 },
];
const PESO_TOTAL = SIMBOLOS.reduce((a, x) => a + x.peso, 0);

function fmt(n) { return Number(n || 0).toLocaleString('pt-BR'); }

// Sorteia os 3 rolos e o prêmio. rng injetável pra teste.
function sortear(aposta, rng) {
  const aleatorio = typeof rng === 'function' ? rng : Math.random;
  const rolos = [];
  for (let i = 0; i < 3; i++) {
    let r = aleatorio() * PESO_TOTAL;
    let escolhido = SIMBOLOS[0];
    for (const sim of SIMBOLOS) { r -= sim.peso; if (r < 0) { escolhido = sim; break; } }
    rolos.push(escolhido);
  }
  let multiplicador = 0;
  let tipo = 'nada';
  if (rolos[0].s === rolos[1].s && rolos[1].s === rolos[2].s) {
    multiplicador = rolos[0].premio;
    tipo = rolos[0].s === '7️⃣' ? 'jackpot' : 'tres';
  } else if (rolos[0].s === rolos[1].s || rolos[1].s === rolos[2].s || rolos[0].s === rolos[2].s) {
    multiplicador = 1.5;
    tipo = 'dois';
  }
  return { rolos: rolos.map(x => x.s), multiplicador, tipo, premio: Math.floor(aposta * multiplicador) };
}

function htmlCassino({ nome, aposta, resultado, saldoAntes, saldoDepois, creditado, sessao }) {
  const ganhou = resultado.premio > 0;
  const titulo = resultado.tipo === 'jackpot' ? '🎰 JACKPOT!!! 🎰'
    : resultado.tipo === 'tres' ? '🎉 TRÊS IGUAIS!'
    : resultado.tipo === 'dois' ? '😊 DOIS IGUAIS!'
    : '😢 NÃO FOI DESSA VEZ';
  const linhaPremio = ganhou
    ? 'Prêmio: <b>+' + fmt(creditado) + ' moedas</b> (' +
      String(resultado.multiplicador).replace('.', ',') + 'x a aposta)'
    : 'Você perdeu a aposta de <b>' + fmt(aposta) + ' moedas</b>';
  // Fita de cada rolo: símbolos girando e parando no sorteado.
  const fitas = resultado.rolos.map((final, i) => {
    const volta = SIMBOLOS.map(x => x.s).concat(SIMBOLOS.map(x => x.s));
    const itens = volta.concat([final]).map(s => '<div class="sim">' + s + '</div>').join('');
    return '<div class="janela"><div class="fita" style="animation-delay:' +
      (i * 0.45) + 's">' + itens + '</div></div>';
  }).join('');
  return '<!DOCTYPE html><html><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1"><style>' +
    '*{box-sizing:border-box;font-family:system-ui,Arial,sans-serif}' +
    'body{margin:0;background:radial-gradient(circle at 50% 0,#5b1140,#1c0520 70%);color:#fff;padding:14px;text-align:center}' +
    '.placa{font-size:22px;font-weight:900;letter-spacing:1px;color:#ffd54a;text-shadow:0 0 12px #ff9800}' +
    '.sub{font-size:12px;opacity:.85;margin:2px 0 12px}' +
    '.maquina{background:linear-gradient(180deg,#7b1e5a,#3d0a2e);border:3px solid #ffd54a;border-radius:18px;padding:16px 10px;box-shadow:0 8px 24px rgba(0,0,0,.5)}' +
    '.rolos{display:flex;gap:8px;justify-content:center}' +
    '.janela{width:78px;height:84px;overflow:hidden;background:#fff8e1;border-radius:12px;border:2px solid #ffb300}' +
    '.fita{animation:girar 1.6s cubic-bezier(.15,.8,.25,1) forwards}' +
    '.sim{height:84px;line-height:84px;font-size:46px}' +
    '@keyframes girar{from{transform:translateY(0)}to{transform:translateY(-' + (14 * 84) + 'px)}}' +
    '.resultado{margin-top:14px;font-size:20px;font-weight:900;color:' + (ganhou ? '#69f0ae' : '#ff8a80') + ';opacity:0;animation:aparece .5s ease 2.6s forwards}' +
    '.detalhe{margin-top:6px;font-size:14px;opacity:0;animation:aparece .5s ease 2.8s forwards}' +
    '@keyframes aparece{to{opacity:1}}' +
    '.saldo{margin-top:12px;background:rgba(255,255,255,.12);border-radius:12px;padding:10px;font-size:14px}' +
    '.saldo b{color:#ffd54a}' +
    '.dica{margin-top:10px;font-size:12px;opacity:.8}' +
    '</style></head><body>' +
    '<div class="placa">🎰 CASSINO ' + nomeBot() + ' 🎰</div>' +
    '<div class="sub">' + escaparHtml(nome) + ' apostou <b>' + fmt(aposta) + ' moedas</b></div>' +
    '<div class="maquina"><div class="rolos">' + fitas + '</div>' +
    '<div class="resultado">' + titulo + '</div>' +
    '<div class="detalhe">' + linhaPremio + '</div></div>' +
    '<div class="saldo">👛 Saldo: ' + fmt(saldoAntes) + ' → <b>' + fmt(saldoDepois) + ' moedas</b>' +
    (sessao ? '<br>🎰 Giro nº <b>' + sessao.giros + '</b> da sessão • ' +
      (sessao.lucro >= 0 ? 'lucro de <b>+' + fmt(sessao.lucro) + '</b>' : 'prejuízo de <b>' + fmt(sessao.lucro) + '</b>') + ' moedas' : '') +
    '</div>' +
    (saldoDepois < aposta
      ? '<div class="dica">💸 <b>Você não tem dinheiro pra jogar</b> outro giro de ' + fmt(aposta) + ' moedas!</div>'
      : '<div class="dica">Aperta <b>GIRAR DE NOVO</b> aqui embaixo pra continuar de pouquinho em pouquinho 🎲</div>') +
    '</body></html>';
}

function textoResultado({ nome, aposta, resultado, saldoDepois, creditado }) {
  const linha = resultado.tipo === 'jackpot' ? '🎰 *JACKPOT!!!* Três 7️⃣!'
    : resultado.tipo === 'tres' ? '🎉 *TRÊS IGUAIS!*'
    : resultado.tipo === 'dois' ? '😊 *DOIS IGUAIS!*'
    : '😢 Não foi dessa vez...';
  return '🎰 *CASSINO M4 BOT* 🎰\n━━━━━━━━━━━━━━━\n' +
    resultado.rolos.join(' | ') + '\n' + linha + '\n' +
    (resultado.premio > 0
      ? '💰 ' + nome + ' ganhou *' + fmt(creditado) + ' moedas* (' +
        String(resultado.multiplicador).replace('.', ',') + 'x a aposta de ' + fmt(aposta) + ')!\n'
      : '💸 ' + nome + ' perdeu a aposta de *' + fmt(aposta) + ' moedas*.\n') +
    '👛 Carteira: *' + fmt(saldoDepois) + ' moedas*\n' +
    '🎲 De novo: *$cassino ' + fmt(aposta) + '*';
}

async function cmdCassino(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const nome = msg.pushName || 'Jogador';
  const { id, u } = rpg.resolverConta(msg, sock);
  if (!u)
    return responder(sock, jid, msg,
      '🎰 Pra apostar no cassino precisa de conta do RPG! Cria a sua com *$criarconta* e volta 🎲');
  const bruto = String((args && args[0]) || '').replace(/\./g, '').trim().toLowerCase();
  let sessao = sessaoDe(id);
  // Parar: encerra a sessão com o resumo, sem girar.
  if (['parar', 'sair', 'encerrar'].includes(bruto)) {
    if (!sessao) return responder(sock, jid, msg, '🎰 Você não tá jogando agora. Começa com *$cassino 100* 🎲');
    salvarSessao(id, null);
    const lucro = sessao.totalPremio - sessao.totalApostado;
    return responder(sock, jid, msg,
      '🛑 *Sessão de cassino encerrada, ' + nome + '!*\n' +
      '🎰 Giros: *' + sessao.giros + '* • Apostou *' + fmt(sessao.totalApostado) +
      '* • Ganhou *' + fmt(sessao.totalPremio) + '* moedas\n' +
      (lucro >= 0 ? '📈 Lucro de *+' + fmt(lucro) + ' moedas*! 🎉' : '📉 Prejuízo de *' + fmt(lucro) + ' moedas* 😢') +
      '\n👛 Saldo: *' + fmt(u.moedas) + ' moedas*');
  }
  // Girar de novo (botão, "girar" ou $cassino seco com sessão
  // ativa): mesmo valor da sessão, sem recomeçar do zero.
  let aposta;
  if (!bruto || ['girar', 'denovo', 'continuar'].includes(bruto)) {
    if (!sessao) {
      if (bruto) return responder(sock, jid, msg, '🎰 Começa apostando um valor: *$cassino 100* 🎲');
      return responder(sock, jid, msg,
        '🎰 *CASSINO M4 BOT* 🎰\n━━━━━━━━━━━━━━━\n' +
        '👛 Sua carteira: *' + fmt(u.moedas) + ' moedas*\n' +
        (u.banco ? '🏦 No banco: *' + fmt(u.banco) + ' moedas* (saca com $sacar pra apostar)\n' : '') +
        '\n👉 Aposta assim: *$cassino 100* — gira de pouquinho em pouquinho, apertando GIRAR DE NOVO a cada giro!\n' +
        'Aposta de ' + fmt(APOSTA_MIN) + ' a ' + fmt(APOSTA_MAX) + ' moedas.\n' +
        '🍒🍒🍒 paga 6x • ⭐⭐⭐ 20x • 💎💎💎 35x • 7️⃣7️⃣7️⃣ *60x*\n' +
        'Dois iguais paga 1,5x. A tela do caça-níquel abre aqui no WhatsApp! 🎲');
    }
    aposta = sessao.aposta;
  } else {
    aposta = parseInt(bruto, 10);
  }
  if (!Number.isInteger(aposta) || aposta < APOSTA_MIN || aposta > APOSTA_MAX)
    return responder(sock, jid, msg,
      '🎰 A aposta tem que ser de *' + fmt(APOSTA_MIN) + '* a *' + fmt(APOSTA_MAX) +
      ' moedas*. Ex.: *$cassino 100*');
  // Confere o saldo ANTES de abrir a tela: sem dinheiro suficiente,
  // avisa e não debita nada.
  if ((u.moedas || 0) < aposta) {
    if (sessao) salvarSessao(id, null); // acabou o dinheiro: sessão fecha
    return responder(sock, jid, msg,
      '💸 *Você não tem dinheiro pra jogar, ' + nome + '!*\n' +
      'Você quer apostar *' + fmt(aposta) + ' moedas*, mas sua carteira só tem *' +
      fmt(u.moedas) + ' moedas*.' +
      (u.banco ? '\n🏦 Você tem ' + fmt(u.banco) + ' no banco — saca com *$sacar ' + fmt(aposta) + '* e tenta de novo!' : '\nTrabalha um pouco com *$trabalhar* ou aposta menos, ex.: *$cassino ' + fmt(Math.max(APOSTA_MIN, Math.floor(u.moedas || 0))) + '*'));
  }
  const saldoAntes = u.moedas;
  u.moedas -= aposta; // aposta debitada ao abrir
  const resultado = sortear(aposta);
  let creditado = 0;
  let aviso = '';
  if (resultado.premio > 0) {
    const res = rpg.creditar(u, resultado.premio);
    creditado = res.creditado;
    aviso = rpg.avisoTeto(res);
  }
  rpg.save(id, u);
  // Sessão continua: saldo atualiza a cada giro, sem recomeçar.
  if (!sessao || sessao.aposta !== aposta)
    sessao = { aposta, giros: 0, totalApostado: 0, totalPremio: 0, saldoInicio: saldoAntes, criadoEm: Date.now() };
  sessao.giros++;
  sessao.totalApostado += aposta;
  sessao.totalPremio += creditado;
  sessao.atualizadoEm = Date.now();
  const semDinheiro = (u.moedas || 0) < aposta;
  salvarSessao(id, semDinheiro ? null : sessao);
  const dados = { nome, aposta, resultado, saldoAntes, saldoDepois: u.moedas, creditado,
    sessao: { giros: sessao.giros, lucro: sessao.totalPremio - sessao.totalApostado } };
  try {
    await enviarHtml(sock, jid, htmlCassino(dados));
    if (aviso) await responder(sock, jid, msg, aviso.trim());
    if (semDinheiro)
      await responder(sock, jid, msg, '💸 *Você não tem dinheiro pra jogar* outro giro de *' + fmt(aposta) +
        ' moedas* — seu saldo é *' + fmt(u.moedas) + ' moedas*. Sessão encerrada depois de ' +
        sessao.giros + (sessao.giros === 1 ? ' giro' : ' giros') + ' 🎰');
    else
      try { await enviarBotoesCassino(sock, jid, msg, aposta, u.moedas); }
      catch (e) { await responder(sock, jid, msg, '🎰 Girar de novo: *$cassino girar* • Parar: *$cassino parar*'); }
  } catch (e) {
    // WhatsApp recusou a tela HTML: o resultado já valeu, entrega
    // o mesmo desfecho em texto pra ninguém ficar sem saber.
    await responder(sock, jid, msg, textoResultado(dados) + aviso);
  }
}

module.exports = { cmdCassino, sortear, htmlCassino, textoResultado, SIMBOLOS, APOSTA_MIN, APOSTA_MAX };
