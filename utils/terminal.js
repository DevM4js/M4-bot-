// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Terminal bonito do M4 BOT: nome gigante colorido ao ligar, logs
// organizados de mensagem/comando (nome, grupo, data e hora) e
// conexão/pareamento em caixas claras. Sem número de telefone nos
// logs (só os 4 últimos dígitos quando precisa conferir).
// Cor só quando o terminal aceita (TTY); NO_COLOR desliga.

const CORES = {
  reset: '\x1b[0m', negrito: '\x1b[1m', fraco: '\x1b[2m',
  vermelho: '\x1b[31m', verde: '\x1b[32m', amarelo: '\x1b[33m',
  azul: '\x1b[34m', magenta: '\x1b[35m', ciano: '\x1b[36m', branco: '\x1b[37m',
};
function usaCor() {
  return !process.env.NO_COLOR && !!(process.stdout && process.stdout.isTTY);
}
function cor(texto, ...estilos) {
  if (!usaCor()) return texto;
  return estilos.map(e => CORES[e] || '').join('') + texto + CORES.reset;
}
function agora(data) {
  const d = data ? new Date(data) : new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
}
function limpar(texto, limite) {
  const t = String(texto || '')
    .replace(/\x1b\[[0-9;]*m/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  const max = limite || 120;
  return t.length > max ? t.slice(0, max) + '…' : t;
}
function mascararNumero(numero) {
  const d = String(numero || '').replace(/[^0-9]/g, '');
  return d.length >= 4 ? '••••' + d.slice(-4) : '••••';
}

// Nome gigante em letras de bloco (arte do M4 BOT).
const ARTE = [
  '███╗   ███╗██╗  ██╗     ██████╗  ██████╗ ████████╗',
  '████╗ ████║██║  ██║     ██╔══██╗██╔═══██╗╚══██╔══╝',
  '██╔████╔██║███████║     ██████╔╝██║   ██║   ██║   ',
  '██║╚██╔╝██║╚════██║     ██╔══██╗██║   ██║   ██║   ',
  '██║ ╚═╝ ██║     ██║     ██████╔╝╚██████╔╝   ██║   ',
  '╚═╝     ╚═╝     ╚═╝     ╚═════╝  ╚═════╝    ╚═╝   ',
];
const GRADIENTE = ['magenta', 'magenta', 'azul', 'ciano', 'verde', 'amarelo'];
function linha(tamanho) {
  return cor('═'.repeat(tamanho || 54), 'ciano', 'fraco');
}
function banner(info) {
  const dados = info || {};
  const nome = dados.botName || 'M4 BOT';
  const autor = dados.author || 'Vinícius';
  const apelido = dados.nickname || 'M4';
  const linhas = ['', linha(54)];
  ARTE.forEach((arte, i) => linhas.push(cor(arte, GRADIENTE[i], 'negrito')));
  linhas.push(linha(54));
  if (nome !== 'M4 BOT') linhas.push(cor('🤖 ' + nome, 'amarelo', 'negrito'));
  linhas.push(
    cor('👑 Autor: ', 'branco') + cor(`${autor} (${apelido})`, 'amarelo', 'negrito') +
      cor('   ☠️ ' + nome, 'magenta', 'negrito'),
  );
  const detalhes = [];
  if (dados.versao) detalhes.push('📟 Versão ' + dados.versao);
  if (dados.comandos) detalhes.push('🧩 ' + Number(dados.comandos).toLocaleString('pt-BR') + ' comandos');
  if (dados.prefixo) detalhes.push('⌨️ Prefixo ' + dados.prefixo);
  if (detalhes.length) linhas.push(cor(detalhes.join('   '), 'ciano'));
  linhas.push(cor('🕐 ' + agora(), 'fraco'));
  linhas.push(linha(54), '');
  console.log(linhas.join('\n'));
}
function caixa(titulo, linhasTexto, estilo) {
  const corTitulo = estilo || 'ciano';
  console.log(cor('╭━━━『 ' + titulo + ' 』━━━╮', corTitulo, 'negrito'));
  for (const l of linhasTexto || []) console.log(l ? '  ' + l : '');
  console.log(cor('╰━━━━━━━━━━━━━━━━━━━━━━╯', corTitulo, 'negrito'));
}
function logSistema(texto) {
  console.log(`${cor('[' + agora() + ']', 'fraco')} ${cor('🤖 SISTEMA', 'ciano', 'negrito')} ${texto}`);
}
function logAviso(texto) {
  console.log(`${cor('[' + agora() + ']', 'fraco')} ${cor('⚠️ AVISO', 'amarelo', 'negrito')} ${texto}`);
}
function logErro(texto) {
  console.log(`${cor('[' + agora() + ']', 'fraco')} ${cor('❌ ERRO', 'vermelho', 'negrito')} ${texto}`);
}
function logSucesso(texto) {
  console.log(`${cor('[' + agora() + ']', 'fraco')} ${cor('✅ OK', 'verde', 'negrito')} ${texto}`);
}
// Log organizado de mensagem/comando: data, hora, nome de quem
// mandou, grupo (ou PV) e o texto/comando. Nunca mostra número.
function logMensagem(dados) {
  const d = dados || {};
  const ehComando = !!d.comando;
  const rotulo = ehComando ? cor('⚡ COMANDO', 'amarelo', 'negrito') : cor('💬 MENSAGEM', 'ciano', 'negrito');
  const nome = cor(limpar(d.nome || 'alguém', 40), 'branco', 'negrito');
  const onde = d.grupo ? cor('Grupo: ' + limpar(d.grupo, 50), 'magenta') : cor('PV', 'magenta');
  const texto = limpar(d.texto || '', 120);
  console.log(`${cor('[' + agora(d.quando) + ']', 'fraco')} ${rotulo} ${nome} | ${onde}${texto ? ' | ' + cor(texto, ehComando ? 'verde' : 'branco') : ''}`);
}
function logConexao(estado, detalhe) {
  const mapa = {
    conectando: ['🔌 CONECTANDO', 'ciano'],
    conectado: ['✅ CONECTADO', 'verde'],
    fechado: ['❌ DESCONECTADO', 'vermelho'],
    reconectando: ['🔄 RECONECTANDO', 'amarelo'],
  };
  const item = mapa[estado] || ['🔌 CONEXÃO', 'ciano'];
  console.log(`${cor('[' + agora() + ']', 'fraco')} ${cor(item[0], item[1], 'negrito')}${detalhe ? ' ' + detalhe : ''}`);
}
function caixaPareamento(codigo, numeroBot) {
  caixa('🔑 CÓDIGO DE PAREAMENTO', [
    '',
    cor(String(codigo || '').split('').join(' '), 'amarelo', 'negrito'),
    '',
    'No WhatsApp do número do bot (' + mascararNumero(numeroBot) + '):',
    '1. Configurações',
    '2. Aparelhos conectados',
    '3. Conectar com número de telefone',
    '4. Digite o código acima AGORA (expira rápido)',
    '',
  ], 'amarelo');
}
function caixaConectado(botName, prefixo) {
  caixa('✅ ' + (botName || 'M4 BOT') + ' ONLINE', [
    cor('Conectado no WhatsApp! 🎉', 'verde', 'negrito'),
    'Digite ' + cor((prefixo || '$') + 'menu', 'amarelo', 'negrito') + ' num grupo ou no PV pra começar.',
    cor('🕐 ' + agora(), 'fraco'),
  ], 'verde');
}

module.exports = {
  banner, caixa, caixaPareamento, caixaConectado,
  logSistema, logAviso, logErro, logSucesso, logMensagem, logConexao,
  agora, limpar, mascararNumero, cor,
};
