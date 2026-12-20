// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Ritmo humano de envio (anti-ban): o bot não dispara rajada de
// mensagens instantâneas igual robô. Cada envio espera um pequeno
// atraso aleatório (texto maior = "digitando" por mais tempo, com
// presença composing/recording), envios pro mesmo chat saem em
// fila um de cada vez, mensagem idêntica repetida em seguida
// espera mais, e existe um espaçamento mínimo entre qualquer
// envio. Apagar mensagem e reagir continuam imediatos (moderação
// não pode esperar). Nenhum comando muda: só o ritmo de saída.
const filas = new Map(); // jid -> promessa da fila daquele chat
const ultimosTextos = new Map(); // jid -> { texto, quando }
let ultimoEnvioGlobal = 0;

const dormir = ms => new Promise(r => setTimeout(r, ms));
const aleatorio = (min, max) => min + Math.random() * (max - min);

function atraso(jid, conteudo) {
  if (!conteudo || typeof conteudo !== 'object') return 0;
  if (conteudo.delete || conteudo.react) return 0; // moderação é imediata
  let ms;
  if (typeof conteudo.text === 'string') {
    ms = aleatorio(350, 800) + Math.min(700, conteudo.text.length * 1.1);
    const ultimo = ultimosTextos.get(jid);
    if (ultimo && ultimo.texto === conteudo.text && Date.now() - ultimo.quando < 10000)
      ms += aleatorio(1500, 3000); // idêntica repetida: espaça bem mais
    ultimosTextos.set(jid, { texto: conteudo.text, quando: Date.now() });
  } else if (conteudo.edit) {
    ms = aleatorio(200, 500);
  } else if (conteudo.image || conteudo.video || conteudo.audio ||
             conteudo.sticker || conteudo.document) {
    ms = aleatorio(180, 450); // midia pronta nao espera a toa (v2.18.50); fila+espacamento global mantem anti-ban
  } else {
    ms = aleatorio(400, 900); // cartão clicável, lista, localização…
  }
  return Math.round(ms);
}

async function presenca(sock, estado, jid) {
  try {
    if (sock && typeof sock.sendPresenceUpdate === 'function')
      await sock.sendPresenceUpdate(estado, jid);
  } catch (e) { /* presença é enfeite: nunca trava o envio */ }
}

// Executa `enviar` no ritmo humano, em fila por chat.
function comRitmo(sock, jid, conteudo, enviar) {
  const anterior = filas.get(jid) || Promise.resolve();
  const tarefa = anterior.then(async () => {
    const ms = atraso(jid, conteudo);
    if (ms > 0) {
      const digitando = conteudo && typeof conteudo.text === 'string';
      const gravando = conteudo && conteudo.audio && conteudo.ptt;
      if (digitando) await presenca(sock, 'composing', jid);
      else if (gravando) await presenca(sock, 'recording', jid);
      // espaçamento mínimo entre qualquer envio do bot
      const esperaGlobal = ultimoEnvioGlobal + aleatorio(200, 450) - Date.now();
      await dormir(Math.max(ms, esperaGlobal, 0));
      ultimoEnvioGlobal = Date.now();
    }
    try {
      return await enviar();
    } finally {
      if (ms > 0) presenca(sock, 'paused', jid);
    }
  });
  const guardada = tarefa.catch(() => {});
  filas.set(jid, guardada);
  guardada.then(() => { if (filas.get(jid) === guardada) filas.delete(jid); });
  return tarefa;
}

module.exports = { comRitmo, _atraso: atraso };
