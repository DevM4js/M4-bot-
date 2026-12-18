// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const config = require('../config');
// A marca do bot vive no codigo (comentario no topo de cada arquivo),
// nao nas mensagens: responder() manda so o texto, sem cabecalho
// e sem marca d'agua. As funcoes abaixo ficam exportadas por
// compatibilidade, mas nao sao mais usadas nas respostas.
//
// NOME DO BOT EM TUDO: o dono muda com $mudarnome e o nome novo vale
// em TODOS os comandos/menus, sem editar arquivo por arquivo. A troca
// e centralizada aqui, na hora de enviar: qualquer "M4 BOT" (e "M4"
// sozinho em titulos tipo "FUTEBOL M4") que um comando escreveu fixo
// vira o nome configurado (config.botName). O que NAO muda: o credito
// de autoria "Vinícius (M4)", links (GitHub etc.) e o nome escondido
// no codigo (comentarios/marca dagua dos arquivos).
function aplicarNomeBot(texto) {
  if (typeof texto !== 'string' || !texto) return texto;
  const nome = String(config.botName || '').trim();
  if (!nome || nome === 'M4 BOT') return texto;
  if (!texto.includes('M4')) return texto;
  // Protege trechos que nao podem ser trocados: o nome novo inteiro
  // (se ele contiver "M4", ex. "M4 BOT OFICIAL"), o credito do autor
  // e URLs (ex. github.com/DevM4js/M4-bot-).
  const protegidos = [];
  const guardar = (trecho) => {
    protegidos.push(trecho);
    return '\u0001' + (protegidos.length - 1) + '\u0002';
  };
  let t = texto;
  if (nome.includes('M4')) t = t.split(nome).join(guardar(nome));
  t = t.replace(/Vinícius \(M4\)/g, guardar('Vinícius (M4)'));
  t = t.replace(/https?:\/\/\S+/g, (u) => guardar(u));
  t = t.replace(/M4 BOT/g, nome);
  t = t.replace(/\bM4\b/g, nome);
  t = t.replace(/\u0001(\d+)\u0002/g, (_, i) => protegidos[Number(i)]);
  return t;
}
// Aplica o nome em qualquer conteudo de mensagem (texto, legenda,
// cartao interativo, lista, botoes...), andando pelo objeto inteiro.
// Buffer/Uint8Array (midia) nao e tocado.
function aplicarNomeEmConteudo(conteudo, vistos) {
  if (!conteudo || typeof conteudo !== 'object') return conteudo;
  if (Buffer.isBuffer(conteudo) || conteudo instanceof Uint8Array) return conteudo;
  const nome = String(config.botName || '').trim();
  if (!nome || nome === 'M4 BOT') return conteudo;
  vistos = vistos || new WeakSet();
  if (vistos.has(conteudo)) return conteudo;
  vistos.add(conteudo);
  for (const chave of Object.keys(conteudo)) {
    const valor = conteudo[chave];
    if (typeof valor === 'string') {
      // Payload em base64 (tela HTML clicável) nunca é texto: um
      // "M4" dentro do base64 é dado, trocar corromperia a página.
      const ehBase64 = chave === 'data' && valor.length > 200 &&
        /^[A-Za-z0-9+/=\s]+$/.test(valor);
      if (!ehBase64 && valor.includes('M4')) conteudo[chave] = aplicarNomeBot(valor);
    } else if (valor && typeof valor === 'object') {
      aplicarNomeEmConteudo(valor, vistos);
    }
  }
  return conteudo;
}
function cabecalho() {
  return `🤖 ${config.botName}\n👑 Autor: ${config.author}`;
}
function marcaDagua() {
  const num = (config.ownerNumber || '').replace(/[^0-9]/g, '');
  let suporte = '';
  if (num) {
    const bonito = num.length === 13 ? `+${num.slice(0,2)} (${num.slice(2,4)}) ${num.slice(4,9)}-${num.slice(9)}` : `+${num}`;
    suporte = ` • Suporte: ${bonito} (wa.me/${num})`;
  }
  return `© ${config.botName} • ${config.author}${suporte}`;
}
function responder(sock, jid, msg, texto) {
  return sock.sendMessage(jid, { text: aplicarNomeBot(texto) }, { quoted: msg });
}
function nomeUsuario(msg) {
  return msg.pushName || 'amigo(a)';
}
module.exports = { cabecalho, responder, nomeUsuario, marcaDagua, aplicarNomeBot, aplicarNomeEmConteudo };
