// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Tela HTML clicável dentro do WhatsApp: o bot manda uma mensagem
// "rica" (richResponseMessage) com uma primitiva HTML embutida e o
// WhatsApp desenha a página na conversa — a pessoa clica, joga e
// vê a animação na própria tela, sem vídeo e sem lag.
//
// LIMITE HONESTO: essa tela roda só no celular da pessoa e NÃO
// devolve o clique pro bot (não existe callback). Então quem manda
// no resultado é o bot: ele decide/sorteia ANTES, embute o desfecho
// na página e a animação só revela o que já valeu (cassino), ou a
// página guia a pessoa a confirmar pelo caminho que o WhatsApp
// permite — mandar o número no grupo (urna da eleição).
const crypto = require('crypto');
const config = require('../config');

function escaparHtml(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
function nomeBot() { return escaparHtml(config.botName || 'M4 BOT'); }
function prefixo() { return escaparHtml(config.prefix || '$'); }

// Monta a mensagem rica com o HTML embutido (payload em base64).
function montarMensagemHtml(html) {
  const dados = {
    __typename: 'GenAIUnifiedResponse',
    response_id: crypto.randomUUID(),
    sections: [{
      __typename: 'GenAIUnifiedResponseSection',
      view_model: {
        __typename: 'GenAISingleLayoutViewModel',
        primitive: {
          __typename: 'FOAHtmlPrimitiveDemoDONOTUSE',
          trusted_sources: [],
          payload: String(html || ''),
        },
      },
    }],
  };
  return {
    botForwardedMessage: {
      message: {
        richResponseMessage: {
          messageType: 1,
          unifiedResponse: { data: Buffer.from(JSON.stringify(dados), 'utf8').toString('base64') },
          contextInfo: { isForwarded: true, forwardOrigin: 4 },
        },
      },
    },
  };
}

// Envia a tela HTML. Lança erro se não der (sem relayMessage ou o
// WhatsApp recusou) pra quem chamou cair pra reserva em texto.
// Devolve a chave da mensagem enviada ({remoteJid, fromMe, id})
// pra quem chamou poder apagar a tela depois (ex.: fechar a urna
// do PV depois que a pessoa votou).
async function enviarHtml(sock, jid, html) {
  if (!sock || typeof sock.relayMessage !== 'function')
    throw new Error('sem relayMessage pra tela HTML');
  const id = crypto.randomBytes(16).toString('hex').toUpperCase();
  await sock.relayMessage(jid, montarMensagemHtml(html), { messageId: id });
  return { remoteJid: jid, fromMe: true, id };
}

module.exports = { montarMensagemHtml, enviarHtml, escaparHtml, nomeBot, prefixo };
