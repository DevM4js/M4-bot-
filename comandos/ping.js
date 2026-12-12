// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $ping: cartão de status completo do bot (latência, tempo online,
// versão, comandos, memória, CPU e sistema). Nada de só "pong".
const { responder } = require('../utils/header');
const config = require('../config');
const vida = require('../utils/vida');
const fs = require('fs');
const os = require('os');
const path = require('path');

function formatarTempo(segundos) {
  const s = Math.max(0, Math.floor(segundos));
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const seg = s % 60;
  const partes = [];
  if (d) partes.push(`${d}d`);
  if (h) partes.push(`${h}h`);
  if (m) partes.push(`${m}m`);
  if (seg || !partes.length) partes.push(`${seg}s`);
  return partes.join(' ');
}

function formatarMemoria(bytes) {
  const mb = bytes / 1024 / 1024;
  if (mb >= 1024) return `${(mb / 1024).toFixed(1).replace('.', ',')} GB`;
  return `${Math.round(mb)} MB`;
}

function fraseLatencia(ms) {
  const modo = typeof vida.modoAtual === 'function' ? vida.modoAtual() : 'normal';
  let nivel;
  if (ms <= 150) nivel = 'voando';
  else if (ms <= 600) nivel = 'rapido';
  else if (ms <= 1500) nivel = 'lento';
  else nivel = 'muitoLento';
  const frases = {
    normal: {
      voando: ['🚀 Tô voando, resposta na hora!', '⚡ Velocidade máxima por aqui!', '🔥 Nem pisquei e já respondi!'],
      rapido: ['✅ Tô rápido e pronto pra tudo!', '💨 Respondendo ligeiro, do jeito que tem que ser!', '😎 Tá fluindo bonito por aqui!'],
      lento: ['🐢 Tô um pouquinho lento agora, mas tô firme!', '⏳ Demorei um tiquinho, mas cheguei!', '😅 Hoje tô no ritmo tranquilo...'],
      muitoLento: ['🐌 Tô bem lento agora, a rede ou o aparelho tão sofrendo!', '😬 Puxado hoje... mas não caí, tô online!', '🛠️ Tô lento, mas funcionando. Segura aí!'],
    },
    feliz: {
      voando: ['🚀 Ebaaa, tô voando! Resposta na hora! 😄✨', '⚡ Haha, velocidade máxima! 🎉'],
      rapido: ['✅ Tô rápido e feliz da vida! 😄🎶', '💨 Ligeiro e animado, do meu jeito! ✨'],
      lento: ['🐢 Tô um pouquinho lento, mas feliz! 😄', '⏳ Demorei um tiquinho, mas cheguei sorrindo! ✨'],
      muitoLento: ['🐌 Tô bem lento hoje, mas não desisto! 😄💪', '😬 Puxado, mas tô online e animado! ✨'],
    },
    ignorante: {
      voando: ['🚀 Voando. Satisfeito?', '⚡ Rápido assim mesmo. Próximo.'],
      rapido: ['✅ Tô rápido. E daí?', '💨 Respondi ligeiro. Não enche.'],
      lento: ['🐢 Tô lento. Espera aí.', '⏳ Demorei. Tá, e daí?'],
      muitoLento: ['🐌 Tô bem lento. Se vira aí.', '😬 Lento, mas online. Não reclama.'],
    },
  };
  return vida.sorteia((frases[modo] || frases.normal)[nivel]);
}

module.exports = {
  name: 'ping',
  aliases: ['velocidade'],
  description: 'Status completo do bot (latência, tempo online, memória)',
  async run(sock, msg, args) {
    const inicio = Date.now();

    // Latência de verdade: tempo entre a mensagem chegar e o bot
    // responder. Se o carimbo da mensagem não for confiável, usa o
    // tempo de processamento do comando.
    let latencia = null;
    try {
      const bruto = msg.messageTimestamp;
      const ts = (bruto && typeof bruto.toNumber === 'function')
        ? bruto.toNumber() * 1000
        : Number(bruto) * 1000;
      const diff = Date.now() - ts;
      if (ts > 0 && diff >= 0 && diff <= 30000) latencia = diff;
    } catch (e) {}

    const linhas = [];
    linhas.push(`╭━━━『 ☠️ ${config.botName} ☠️ 』━━━╮`);
    linhas.push('');
    linhas.push('🏓 *PING DO BOT*');
    // A latência entra no fim, já com o cartão montado (ver abaixo).
    const idxLatencia = linhas.length;
    linhas.push('');
    linhas.push(vida.SEP);
    linhas.push('');

    // Como o bot tá rodando
    linhas.push('🤖 *COMO TÔ RODANDO*');
    try { linhas.push(`⏱️ Online há: ${formatarTempo(process.uptime())}`); } catch (e) {}
    try { linhas.push(`📦 Versão: ${require('../package.json').version}`); } catch (e) {}
    try {
      const total = fs.readdirSync(path.join(__dirname)).filter(f => f.endsWith('.js')).length;
      if (total) linhas.push(`🧩 Comandos: ${total}`);
    } catch (e) {}
    linhas.push(`⌨️ Prefixo: ${config.prefix}`);
    linhas.push('');
    linhas.push(vida.SEP);
    linhas.push('');

    // Memória e CPU
    const blocoMemoria = [];
    try {
      const uso = process.memoryUsage();
      blocoMemoria.push(`🧠 Bot usando: ${formatarMemoria(uso.rss)}`);
    } catch (e) {}
    try {
      const total = os.totalmem();
      const livre = os.freemem();
      if (total > 0) blocoMemoria.push(`📱 Aparelho: ${formatarMemoria(total - livre)} de ${formatarMemoria(total)}`);
    } catch (e) {}
    try {
      const carga = os.loadavg()[0];
      const nucleos = os.cpus().length;
      if (carga > 0) blocoMemoria.push(`🔥 CPU: carga ${carga.toFixed(2).replace('.', ',')} • ${nucleos} núcleos`);
      else if (nucleos) blocoMemoria.push(`🔥 CPU: ${nucleos} núcleos`);
    } catch (e) {}
    if (blocoMemoria.length) {
      linhas.push('💾 *MEMÓRIA E CPU*');
      linhas.push(...blocoMemoria);
      linhas.push('');
      linhas.push(vida.SEP);
      linhas.push('');
    }

    // Sistema
    linhas.push('⚙️ *SISTEMA*');
    try { linhas.push(`🟢 Node.js ${process.version}`); } catch (e) {}
    try { linhas.push(`📟 ${os.platform()} (${os.arch()})`); } catch (e) {}
    linhas.push(`👑 Dono: ${config.author} (${config.nickname})`);
    linhas.push('');
    linhas.push(`╰━━━『 ☠️ ${config.botName} • ${config.author} (${config.nickname}) 』━━━╯`);

    if (latencia === null) latencia = Date.now() - inicio;
    linhas.splice(idxLatencia, 0, `⚡ Latência: ${latencia}ms`, fraseLatencia(latencia));

    await responder(sock, msg.key.remoteJid, msg, linhas.join('\n'));
  },
};
