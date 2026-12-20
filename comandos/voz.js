// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $voz <efeito> respondendo um áudio, ou $voz <efeito> <texto>
// (fala o texto com a voz do efeito). Esquilo, alienígena,
// robô, monstro e mais — efeito de verdade no ffmpeg, volta
// como nota de voz. $voz sozinho mostra o painel.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const { VOZES, acharVoz, aplicarVoz, ttsMp3 } = require('../utils/vozes');
const { midiaMarcadaInfo, baixarMidia, MSG_VISUALIZACAO_UNICA } = require('../utils/midia');

function painel(p) {
  const linhas = Object.entries(VOZES)
    .map(([chave, v]) => `${v.emoji} ${p}voz ${chave} — ${v.nome}`)
    .join('\n');
  return `╭━━━『 🎙️ VOZES DO M4 BOT 』━━━╮\n\n${linhas}\n\n🦑🇧🇷 lula e bolsonaro são só efeito de brincadeira no áudio, não é a voz de verdade deles.\n\n━━━━━━━━━━━━━━━\n\n🎧 *Respondendo um áudio:*\n${p}voz esquilo\n\n✍️ *Falando um texto:*\n${p}voz alienigena eu vim em paz terráqueos\n\n╰━━━『 ☠️ M4 BOT ☠️ 』━━━╯`;
}

module.exports = { name: 'voz', aliases: ['vozes', 'efeitoaudio'], description: 'Vozes com efeito: $voz esquilo (respondendo áudio ou com texto)',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const prefixo = '$';
  const lista = (args || []).filter((a) => typeof a === 'string');
  if (!lista.length) return responder(sock, jid, msg, painel(prefixo));

  const chave = acharVoz(lista[0]);
  if (!chave) {
    return responder(sock, jid, msg,
      `🤔 Não conheço a voz *${lista[0]}*.\n\n${painel(prefixo)}`);
  }
  const voz = VOZES[chave];
  const texto = lista.slice(1).join(' ').trim();
  const marcada = midiaMarcadaInfo(msg.message, ['audioMessage'], msg);

  let entrada = null;
  if (marcada && marcada.visualizacaoUnica) { return responder(sock, jid, msg, MSG_VISUALIZACAO_UNICA); }
  if (marcada) {
    const info = marcada.container.audioMessage || {};
    if (info.seconds && info.seconds > 120) {
      return responder(sock, jid, msg, '🎧 Áudio muito longo 😅\nManda um de até 2 minutos que eu transformo.');
    }
    await responder(sock, jid, msg, vida.espera(`sua voz de ${voz.nome.toLowerCase()}`));
    try {
      entrada = await baixarMidia(sock, msg, marcada.container, { chaveMensagem: marcada.chaveMensagem });
    } catch (e) {
      console.log('❌ $voz: não baixou o áudio marcado:', e && e.message || e);
      return responder(sock, jid, msg, vida.erro('baixar esse áudio. Responde ele de novo aí.'));
    }
    if (entrada && entrada.length > 16 * 1024 * 1024) {
      return responder(sock, jid, msg, '🎧 Áudio muito pesado 😅\nManda um menorzinho.');
    }
  } else if (texto) {
    if (texto.length > 300) {
      return responder(sock, jid, msg, '✍️ Texto muito grande 😅\nLimite: 300 caracteres.');
    }
    await responder(sock, jid, msg, vida.espera(`sua voz de ${voz.nome.toLowerCase()}`));
    entrada = await ttsMp3(texto);
    if (!entrada) {
      return responder(sock, jid, msg, vida.erro('gerar a voz agora. Tenta de novo daqui a pouco.'));
    }
  } else {
    return responder(sock, jid, msg,
      `${voz.emoji} *VOZ: ${voz.nome.toUpperCase()}*\n━━━━━━━━━━━━━━━\n\n🎧 Responde um áudio com:\n*${prefixo}voz ${chave}*\n\n✍️ Ou manda texto:\n*${prefixo}voz ${chave} fala galera*`);
  }

  const pronto = await aplicarVoz(entrada, chave);
  if (!pronto) {
    return responder(sock, jid, msg, vida.erro('transformar esse áudio. Tenta outro aí.'));
  }
  try {
    await sock.sendMessage(jid, {
      audio: pronto.buffer, mimetype: 'audio/ogg; codecs=opus', ptt: true,
      seconds: Math.max(1, Math.round(pronto.segundos)),
    }, { quoted: msg });
  } catch (e) {
    console.log('❌ $voz: falha ao enviar:', e && e.message || e);
    await responder(sock, jid, msg, vida.erro('mandar o áudio. Tenta de novo aí.'));
  }
 } };
