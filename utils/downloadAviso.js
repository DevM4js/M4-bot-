// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Acompanhamento de download longo: se passar de ~25s baixando,
// avisa que está andando (com % quando dá) pra pessoa saber que
// não travou; repete no máximo a cada 45s. E traduz o motivo da
// falha (utils/youtube.js) pra causa em linguagem simples, com o
// que fazer — nunca só "tempo esgotado".
const { responder } = require('./header');

function textoErroDownload(motivo) {
  switch (motivo) {
    case 'link':
      return 'Esse link não abriu 😅 Confere se copiou o link inteiro e se o vídeo ainda existe, ou manda outro link.';
    case 'privado':
      return 'Esse conteúdo é privado ou o site pediu login pra abrir 😅 Só baixa link público — confere se o perfil/post é público ou tenta outro link.';
    case 'foto':
      return 'Esse post é só foto (ou carrossel de fotos) 📸 Foto o Instagram não entrega pra baixar sem login — manda o link de um reel/vídeo público que eu baixo na hora.';
    case 'grande':
      return 'Esse arquivo é grande demais pro WhatsApp 😅 Tenta um vídeo mais curto ou outro link.';
    case 'travou':
      return 'A fonte travou e parou de baixar 😅 Tenta de novo agora — geralmente na segunda vai. Se repetir, manda outro link.';
    case 'lento':
      return 'Tava baixando, mas a rede tá fraca e ia demorar demais 😅 Tenta de novo no Wi-Fi ou um vídeo mais curto.';
    case 'rede':
      return 'A rede falhou no meio do download 😅 Tenta de novo daqui a pouco.';
    case 'botcheck':
      return 'O site barrou o download pedindo pra provar que não é robô 😅 Isso acontece mais em host/servidor. Tenta de novo ou manda outro link.';
    case 'formato':
      return 'Baixou, mas o arquivo veio num formato que o WhatsApp não toca 😅 Tenta outro link.';
    default:
      return 'Não consegui baixar esse link agora 😅 Tenta de novo ou manda outro link.';
  }
}

// Uso: const aviso = acompanharDownload(sock, msg);
//      baixarGenerico(url, { modo:'video', ...aviso.opcoes });
//      if (!r) responder(..., textoErroDownload(aviso.motivo()));
function acompanharDownload(sock, msg) {
  const inicio = Date.now();
  let ultimoAviso = 0;
  let motivoFinal = null;
  let encerrado = false;
  const opcoes = {
    aoProgredir: (dados) => {
      if (encerrado || !dados) return;
      const agora = Date.now();
      const decorrido = agora - inicio;
      // Download rápido não ganha mensagem extra nenhuma.
      if (decorrido < 25000) return;
      if (ultimoAviso && agora - ultimoAviso < 45000) return;
      ultimoAviso = agora;
      const pct = dados.pct != null && dados.pct > 0 && dados.pct < 100
        ? ` (${Math.floor(dados.pct)}%)` : '';
      const texto = dados.fase === 'juntando'
        ? '⏳ Baixou! Agora tô juntando vídeo e áudio, só mais um pouquinho...'
        : dados.fase === 'resolvendo'
          ? '⏳ Ainda tô abrindo esse link... a rede tá lenta, mas não travou.'
          : `⏳ Ainda baixando${pct}... a rede tá lenta, mas tá andando, não travou.`;
      try { responder(sock, msg.key.remoteJid, msg, texto).catch(() => {}); } catch (e) {}
    },
    aoErro: (motivo) => { motivoFinal = motivo; },
  };
  return {
    opcoes,
    motivo: () => motivoFinal,
    encerrar: () => { encerrado = true; },
  };
}

module.exports = { acompanharDownload, textoErroDownload };
