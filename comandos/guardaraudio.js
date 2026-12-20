// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $guardaraudio <nome> respondendo um áudio: guarda no banco
// do grupo pra soltar depois com $soltaraudio ou colocar numa
// figurinha com $figaudio <nome>.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const { midiaMarcadaInfo, baixarMidia, MSG_VISUALIZACAO_UNICA } = require('../utils/midia');
const { idDoRemetente } = require('../utils/identidade');
const banco = require('../utils/audiosSalvos');

const PAINEL = '🎙️ *GUARDAR ÁUDIO*\n' + vida.SEP + '\n'
  + '1️⃣ Manda um áudio no grupo (ex.: falando "vai Corinthians!")\n'
  + '2️⃣ Responde ele com: $guardaraudio corinthians\n'
  + '3️⃣ Depois solta quando quiser:\n'
  + '   • $soltaraudio corinthians — manda o áudio\n'
  + '   • Responde uma figurinha com $figaudio corinthians — figurinha com o áudio dentro 🔊\n'
  + vida.SEP + '\n'
  + '📋 $audios — lista os guardados\n'
  + '🗑️ $apagaraudio <nome> — apaga\n'
  + `Limites: até ${banco.MAX_SEGUNDOS}s, 2MB, ${banco.MAX_POR_GRUPO} por grupo. Nome repetido substitui o antigo.`;

module.exports = { name: 'guardaraudio', aliases: ['salvaraudio', 'guardarvoz'], description: 'Guarda um áudio com nome: $guardaraudio <nome> (responde o áudio)',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const nome = args.join(' ');
  if (!nome) { await responder(sock, jid, msg, PAINEL); return; }
  const info = midiaMarcadaInfo(msg.message, ['audioMessage'], msg);
  if (info && info.visualizacaoUnica) { await responder(sock, jid, msg, MSG_VISUALIZACAO_UNICA); return; }
  if (!info) {
    await responder(sock, jid, msg, 'Responde o áudio que você quer guardar! 🎙️\nExemplo: responde o áudio com $guardaraudio ' + (banco.normalizarNome(nome) || 'corinthians'));
    return;
  }
  const segundos = Number(info.container.audioMessage && info.container.audioMessage.seconds) || 0;
  if (segundos > banco.MAX_SEGUNDOS) {
    await responder(sock, jid, msg, `Esse áudio tem ${segundos}s — guarda um de até ${banco.MAX_SEGUNDOS} segundos! 🎙️`);
    return;
  }
  try {
    const buf = await baixarMidia(sock, msg, info.container, { chaveMensagem: info.chaveMensagem });
    const quem = idDoRemetente(msg, sock) || '';
    const r = banco.guardar(jid, nome, buf, quem, segundos);
    if (r.erro) { await responder(sock, jid, msg, r.erro); return; }
    await responder(sock, jid, msg,
      `✅ Áudio *${r.nome}* ${r.substituiu ? 'atualizado' : 'guardado'}! 🎙️\n`
      + `Solta com $soltaraudio ${r.nome}\n`
      + `Ou responde uma figurinha com $figaudio ${r.nome} pra ela sair com esse som 🔊`);
  } catch (e) {
    console.log('❌ $guardaraudio: ' + (e && e.message || e));
    await responder(sock, jid, msg, vida.erro('guardar esse áudio. Tenta responder ele de novo.'));
  }
 } };
