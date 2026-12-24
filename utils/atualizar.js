// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Atualizador do próprio bot ($atualizar, só dono):
// baixa a versão nova do GitHub oficial, troca só o CÓDIGO desta
// instalação, instala as dependências no terminal e reinicia.
// NUNCA mexe em: .env, session/ (login do WhatsApp), database/
// (dados dos grupos/RPG/VIP), node_modules/ (só o npm mexe) e
// nem em nenhuma pasta fora da raiz deste bot.
// Trava de segurança: se o GitHub estiver com versão MAIS VELHA
// que a instalada, ele recusa (não faz downgrade sem querer).
// $atualizar voltar  -> volta pra versão do GitHub mesmo sendo velha
// $atualizar forcar  -> reaplica a mesma versão (mexeu no GitHub
//                       sem mudar o número da versão)
// $atualizar verificar -> só confere, não instala nada
const fs = require('fs');
const path = require('path');
const os = require('os');
const zlib = require('zlib');
const { spawn, spawnSync } = require('child_process');
const axios = require('axios');

const REPO = 'DevM4js/M4-bot-';
const BRANCH = 'main';
const RAIZ = path.resolve(__dirname, '..');
const URL_PACKAGE = `https://raw.githubusercontent.com/${REPO}/${BRANCH}/package.json`;
const URL_ZIP = `https://codeload.github.com/${REPO}/zip/refs/heads/${BRANCH}`;
const URL_COMMIT = `https://api.github.com/repos/${REPO}/commits/${BRANCH}`;
// Pastas de código espelhadas na atualização: arquivo que sumiu da
// versão nova também some daqui (comando apagado não fica fantasma).
const PASTAS_CODIGO = ['comandos', 'menus', 'utils'];
// Arquivos da raiz que a atualização pode trocar.
// Comandos removidos a pedido do dono: mesmo se uma versao velha
// do GitHub ainda tiver o arquivo, ele nao volta na atualizacao.
const REMOVIDOS = ['comandos/mute.js', 'comandos/desmute.js'];
const ARQUIVOS_RAIZ = [
  'index.js', 'config.js', 'package.json', 'package-lock.json',
  'install.sh', 'start.sh', 'test.js', '.env.example', '.gitignore',
  'README.md', 'COMO-INSTALAR.md', 'GITHUB.md', 'GITHUB-PASSO-A-PASSO.md',
];

let atualizando = false;

function lerJson(caminho) {
  try { return JSON.parse(fs.readFileSync(caminho, 'utf-8')); } catch (e) { return null; }
}
function versaoLocal(raiz) {
  const pkg = lerJson(path.join(raiz || RAIZ, 'package.json'));
  return (pkg && pkg.version) || '0.0.0';
}
// Compara versões "2.18.42": >0 se a>b, <0 se a<b, 0 se iguais.
function compararVersoes(a, b) {
  const pa = String(a || '0').split('.').map(n => parseInt(n, 10) || 0);
  const pb = String(b || '0').split('.').map(n => parseInt(n, 10) || 0);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const d = (pa[i] || 0) - (pb[i] || 0);
    if (d) return d;
  }
  return 0;
}
function contarComandos(raiz) {
  try {
    return fs.readdirSync(path.join(raiz, 'comandos')).filter(f => f.endsWith('.js')).length;
  } catch (e) { return 0; }
}
// Confere que a pasta é mesmo a raiz DESTE bot antes de tocar em
// qualquer arquivo: package.json do m4-bot + index.js + comandos/.
function conferirRaiz(raiz) {
  const pkg = lerJson(path.join(raiz, 'package.json'));
  if (!pkg || pkg.name !== 'm4-bot') throw new Error('a pasta atual não parece ser a do M4 BOT, não vou mexer nela');
  if (!fs.existsSync(path.join(raiz, 'index.js'))) throw new Error('não achei o index.js do bot');
  if (!fs.existsSync(path.join(raiz, 'comandos'))) throw new Error('não achei a pasta comandos do bot');
  return pkg;
}
async function buscarRemoto() {
  const r = await axios.get(URL_PACKAGE + '?t=' + Date.now(), { timeout: 30000, responseType: 'json' });
  const pkg = typeof r.data === 'string' ? JSON.parse(r.data) : r.data;
  if (!pkg || pkg.name !== 'm4-bot' || !pkg.version) throw new Error('o GitHub respondeu algo estranho, tenta de novo');
  let commit = '';
  try {
    const c = await axios.get(URL_COMMIT, {
      timeout: 20000,
      headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'M4-BOT' },
    });
    commit = (c.data && c.data.sha) || '';
  } catch (e) { /* commit é só pra detectar mudança sem bump de versão */ }
  return { versao: pkg.version, commit };
}
function registroAtualizacao(raiz) {
  return lerJson(path.join(raiz, 'database', 'atualizacao.json')) || {};
}

// ---- ZIP sem depender de unzip/python no Termux ----
// Lê o diretório central do zip e extrai store/deflate com zlib.
// Caminho que tenta sair da pasta de destino é recusado.
function extrairZip(buffer, destino) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 22 || buffer.readUInt32LE(0) !== 0x04034b50) {
    throw new Error('o arquivo baixado não é um zip válido');
  }
  // Acha o End Of Central Directory (assinatura no fim do arquivo).
  let eocd = -1;
  for (let i = buffer.length - 22; i >= 0 && i >= buffer.length - 22 - 65536; i--) {
    if (buffer.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) throw new Error('zip baixado veio incompleto');
  const total = buffer.readUInt16LE(eocd + 10);
  let pos = buffer.readUInt32LE(eocd + 16);
  const destinoAbs = path.resolve(destino);
  let extraidos = 0;
  for (let n = 0; n < total; n++) {
    if (buffer.readUInt32LE(pos) !== 0x02014b50) throw new Error('zip baixado veio corrompido');
    const metodo = buffer.readUInt16LE(pos + 10);
    const tamComp = buffer.readUInt32LE(pos + 20);
    const tamNome = buffer.readUInt16LE(pos + 28);
    const tamExtra = buffer.readUInt16LE(pos + 30);
    const tamComent = buffer.readUInt16LE(pos + 32);
    const offsetLocal = buffer.readUInt32LE(pos + 42);
    const nome = buffer.toString('utf-8', pos + 46, pos + 46 + tamNome);
    pos += 46 + tamNome + tamExtra + tamComent;
    if (!nome || nome.endsWith('/')) continue;
    // Segurança: nada de caminho absoluto nem ".." escapando da pasta.
    const alvo = path.resolve(destinoAbs, nome);
    if (alvo !== destinoAbs && !alvo.startsWith(destinoAbs + path.sep)) {
      throw new Error('zip com caminho perigoso, atualização cancelada');
    }
    if (buffer.readUInt32LE(offsetLocal) !== 0x04034b50) throw new Error('zip baixado veio corrompido');
    const nomeLocal = buffer.readUInt16LE(offsetLocal + 26);
    const extraLocal = buffer.readUInt16LE(offsetLocal + 28);
    const inicio = offsetLocal + 30 + nomeLocal + extraLocal;
    const dados = buffer.subarray(inicio, inicio + tamComp);
    let conteudo;
    if (metodo === 0) conteudo = Buffer.from(dados);
    else if (metodo === 8) conteudo = zlib.inflateRawSync(dados);
    else throw new Error('zip com compressão que eu não conheço (método ' + metodo + ')');
    fs.mkdirSync(path.dirname(alvo), { recursive: true });
    fs.writeFileSync(alvo, conteudo);
    extraidos++;
  }
  if (!extraidos) throw new Error('zip baixado veio vazio');
  return extraidos;
}

function listarArquivos(dir, base, saida) {
  base = base || dir;
  saida = saida || [];
  let itens = [];
  try { itens = fs.readdirSync(dir, { withFileTypes: true }); } catch (e) { return saida; }
  for (const item of itens) {
    const cheio = path.join(dir, item.name);
    if (item.isDirectory()) listarArquivos(cheio, base, saida);
    else if (item.isFile()) saida.push(path.relative(base, cheio));
  }
  return saida;
}
function copiarArquivo(origem, destino) {
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  fs.copyFileSync(origem, destino);
}
// Backup do código atual (1 só, o mais recente) pra poder voltar
// se a versão nova quebrar na instalação/teste.
function fazerBackup(raiz) {
  const pasta = path.join(raiz, 'database', 'backup-atualizacao');
  fs.rmSync(pasta, { recursive: true, force: true });
  fs.mkdirSync(pasta, { recursive: true });
  for (const nome of ARQUIVOS_RAIZ) {
    const origem = path.join(raiz, nome);
    if (fs.existsSync(origem)) copiarArquivo(origem, path.join(pasta, nome));
  }
  for (const pastaCodigo of PASTAS_CODIGO) {
    for (const rel of listarArquivos(path.join(raiz, pastaCodigo))) {
      copiarArquivo(path.join(raiz, pastaCodigo, rel), path.join(pasta, pastaCodigo, rel));
    }
  }
  return pasta;
}
function restaurarBackup(raiz, pastaBackup) {
  aplicarCodigo(pastaBackup, raiz, { espelhar: true });
}
// Aplica o código da pasta origem na raiz do bot. Preserva tudo que
// não é código: .env, session/, database/ existente, node_modules/.
function aplicarCodigo(origem, raiz, opcoes) {
  const espelhar = !opcoes || opcoes.espelhar !== false;
  for (const nome of ARQUIVOS_RAIZ) {
    const de = path.join(origem, nome);
    if (fs.existsSync(de)) copiarArquivo(de, path.join(raiz, nome));
  }
  for (const pastaCodigo of PASTAS_CODIGO) {
    const deDir = path.join(origem, pastaCodigo);
    if (!fs.existsSync(deDir)) continue;
    const novos = listarArquivos(deDir);
    const conjuntoNovos = new Set(novos);
    for (const rel of novos) {
      if (REMOVIDOS.includes(pastaCodigo + '/' + rel)) continue;
      copiarArquivo(path.join(deDir, rel), path.join(raiz, pastaCodigo, rel));
    }
    if (espelhar) {
      for (const rel of listarArquivos(path.join(raiz, pastaCodigo))) {
        if (!conjuntoNovos.has(rel)) fs.rmSync(path.join(raiz, pastaCodigo, rel), { force: true });
      }
    }
  }
  for (const rel of REMOVIDOS) fs.rmSync(path.join(raiz, rel), { force: true });
  // database/: só entra arquivo que ainda NÃO existe (semente nova).
  // Dado existente nunca é sobrescrito.
  const dbOrigem = path.join(origem, 'database');
  if (fs.existsSync(dbOrigem)) {
    for (const rel of listarArquivos(dbOrigem)) {
      const destino = path.join(raiz, 'database', rel);
      if (!fs.existsSync(destino)) copiarArquivo(path.join(dbOrigem, rel), destino);
    }
  }
}
// Sintaxe dos arquivos principais + comandos novos/alterados seria
// lento demais no celular; o npm test (que carrega TODOS os
// comandos) é a prova. Aqui só o essencial pra não reiniciar quebrado.
function conferirSintaxe(raiz) {
  const alvos = ['index.js', 'config.js', 'comandos/atualizar.js', 'utils/atualizar.js', 'comandos/imagem.js'];
  for (const rel of alvos) {
    const arquivo = path.join(raiz, rel);
    if (!fs.existsSync(arquivo)) continue;
    const r = spawnSync(process.execPath, ['--check', arquivo], { encoding: 'utf-8', timeout: 30000 });
    if (r.status !== 0) throw new Error('arquivo novo com erro de sintaxe: ' + rel);
  }
}
function rodar(comando, args, cwd, timeoutMs, envExtra) {
  return new Promise((resolve) => {
    const filho = spawn(comando, args, { cwd, env: Object.assign({}, process.env, envExtra || {}) });
    let saida = '';
    let estourou = false;
    const juntar = (d) => { saida = (saida + d.toString()).slice(-12000); process.stdout.write(d); };
    if (filho.stdout) filho.stdout.on('data', juntar);
    if (filho.stderr) filho.stderr.on('data', juntar);
    const timer = setTimeout(() => { estourou = true; try { filho.kill('SIGKILL'); } catch (e) {} }, timeoutMs || 600000);
    filho.on('error', (e) => { clearTimeout(timer); resolve({ ok: false, erro: e.message, saida, timeout: estourou }); });
    filho.on('close', (codigo) => { clearTimeout(timer); resolve({ ok: codigo === 0 && !estourou, codigo, saida, timeout: estourou }); });
  });
}
// Última linha útil do erro pra mandar no WhatsApp (não só "olha o
// terminal"): prefere linha de erro do npm/Node, senão a última linha.
function ultimaLinhaErro(resultado) {
  if (!resultado) return '';
  if (resultado.timeout) return 'a instalação passou do tempo limite e foi interrompida';
  const texto = String(resultado.saida || resultado.erro || '');
  const linhas = texto.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const deErro = linhas.filter(l => /npm error|npm ERR!|error|erro|failed|falhou|EACCES|ENOSPC|ENOMEM|Cannot find|not found/i.test(l));
  const escolhida = deErro.length ? deErro[deErro.length - 1] : (linhas[linhas.length - 1] || resultado.erro || '');
  return String(escolhida).replace(/\s+/g, ' ').slice(0, 300);
}
// Dependências mudaram entre a versão instalada e a nova? Se não
// mudaram e o node_modules já existe, instalar de novo é só risco
// (tempo/memória/disco na host) sem ganho nenhum: pula.
function dependenciasIguais(pkgVelho, pkgNovo) {
  const pegar = (p) => JSON.stringify({
    d: (p && p.dependencies) || {},
    o: (p && p.optionalDependencies) || {},
    dev: (p && p.devDependencies) || {},
  });
  return pegar(pkgVelho) === pegar(pkgNovo);
}
function nodeModulesPronto(raiz) {
  try {
    return fs.existsSync(path.join(raiz, 'node_modules', 'baileys', 'package.json'))
      && fs.existsSync(path.join(raiz, 'node_modules', 'axios', 'package.json'));
  } catch (e) { return false; }
}
async function instalarDependencias(raiz, avisar, opcoes) {
  const opts = opcoes || {};
  // Dependências iguais + node_modules presente: pula a instalação.
  if (opts.pkgVelho && opts.pkgNovo && dependenciasIguais(opts.pkgVelho, opts.pkgNovo) && nodeModulesPronto(raiz)) {
    await avisar('📦 Dependências iguais às da versão anterior, pulando a instalação (atualização leve) ⚡');
    return { ok: true, pulou: true, saida: '' };
  }
  // Leve sempre no atualizar: só npm install. Sem npm test e sem
  // baixar ffmpeg/yt-dlp aqui (o boot baixa em segundo plano) — era
  // isso que estourava tempo/memória na host e derrubava o update.
  const env = { M4_ATUALIZANDO: '1', M4_INSTALL_LEVE: '1' };
  const timeout = opts.timeoutMs || 10 * 60 * 1000;
  const tentar = () => fs.existsSync(path.join(raiz, 'install.sh'))
    ? rodar('bash', ['install.sh', '--leve'], raiz, timeout, env)
    : rodar(process.platform === 'win32' ? 'npm.cmd' : 'npm',
      ['install', '--no-audit', '--no-fund', '--no-optional'], raiz, timeout, env);
  await avisar('📦 Instalando as dependências (só o necessário, sem baixar nada pesado)...');
  let r = await tentar();
  if (!r.ok) {
    await avisar('⚠️ A instalação falhou uma vez, tentando de novo...');
    r = await tentar();
  }
  return r;
}
function reiniciar(raiz) {
  const filho = spawn(process.execPath, [path.join(raiz, 'index.js')], {
    cwd: raiz,
    env: Object.assign({}, process.env, { M4_ATUALIZADO: '1' }),
    stdio: 'inherit',
    detached: false,
  });
  filho.unref();
  setTimeout(() => process.exit(0), 800);
}

// Fluxo completo. opcoes: {modo:'normal'|'verificar'|'forcar'|'voltar',
// avisar(texto), raiz, reiniciar:true/false, buscarRemoto, baixarZip}
// (buscarRemoto/baixarZip injetáveis pra teste sem rede).
async function atualizar(opcoes) {
  const opts = opcoes || {};
  const raiz = path.resolve(opts.raiz || RAIZ);
  const avisar = opts.avisar || (async () => {});
  const modo = opts.modo || 'normal';
  if (atualizando) return { ok: false, motivo: 'ja-atualizando', mensagem: '⏳ Já tem uma atualização rolando, espera ela terminar.' };
  atualizando = true;
  let pastaTemp = null;
  let backup = null;
  try {
    conferirRaiz(raiz);
    const local = versaoLocal(raiz);
    await avisar(`🔎 Conferindo a versão nova no GitHub...\n📟 Instalada aqui: *${local}*`);
    const remoto = opts.buscarRemoto ? await opts.buscarRemoto() : await buscarRemoto();
    const cmp = compararVersoes(remoto.versao, local);
    const registro = registroAtualizacao(raiz);
    const mudouSemVersao = !!(remoto.commit && registro.commit && remoto.commit !== registro.commit);

    if (modo === 'verificar') {
      const estado = cmp > 0 ? 'tem versão nova! Manda $atualizar pra instalar 🚀'
        : cmp < 0 ? 'o GitHub está com versão mais velha que a daqui, não vou regredir 🛡️'
        : mudouSemVersao ? 'mesma versão, mas o código do GitHub mudou. Manda $atualizar pra trazer.'
        : 'já está na versão mais nova ✅';
      return { ok: true, motivo: 'verificado', local, remoto: remoto.versao,
        mensagem: `🔎 *ATUALIZAÇÃO*\n\n📟 Aqui: *${local}*\n🐙 GitHub: *${remoto.versao}*\n\n${estado}` };
    }
    if (cmp < 0 && modo !== 'voltar') {
      return { ok: false, motivo: 'github-velho', local, remoto: remoto.versao,
        mensagem: `🛡️ *Não vou atualizar pra trás, irmão!*\n\n📟 Aqui já está na *${local}*\n🐙 GitHub ainda está na *${remoto.versao}*\n\nPublica a versão nova no GitHub primeiro, aí o $atualizar traz ela sozinho. Se você quer voltar pra do GitHub mesmo assim: *$atualizar voltar*` };
    }
    if (cmp === 0 && modo !== 'forcar' && !mudouSemVersao) {
      return { ok: true, motivo: 'ja-atualizado', local, remoto: remoto.versao,
        mensagem: `✅ Já está na versão mais nova: *${local}*\n\nMexeu no GitHub sem mudar o número da versão? Manda *$atualizar forcar* que eu reaplico tudo.` };
    }

    await avisar(`🚀 Baixando a versão *${remoto.versao}* do GitHub...`);
    let zip;
    if (opts.baixarZip) zip = await opts.baixarZip();
    else {
      const r = await axios.get(URL_ZIP, {
        responseType: 'arraybuffer', timeout: 180000, maxContentLength: 100 * 1024 * 1024,
        headers: { 'User-Agent': 'M4-BOT' },
      });
      zip = Buffer.from(r.data);
    }
    pastaTemp = fs.mkdtempSync(path.join(os.tmpdir(), 'm4-atualizar-'));
    extrairZip(zip, pastaTemp);
    // O zip do GitHub vem com uma pasta raiz (M4-bot--main/).
    let origem = pastaTemp;
    const itens = fs.readdirSync(pastaTemp);
    if (itens.length === 1 && fs.statSync(path.join(pastaTemp, itens[0])).isDirectory()) {
      origem = path.join(pastaTemp, itens[0]);
    }
    const pkgNovo = conferirRaiz(origem);
    if (compararVersoes(pkgNovo.version, remoto.versao) !== 0) {
      throw new Error('a versão baixada não bate com a anunciada, cancelei por segurança');
    }
    const totalNovo = contarComandos(origem);
    if (totalNovo < 10) throw new Error('a versão baixada veio sem comandos, cancelei por segurança');

    const pkgVelho = lerJson(path.join(raiz, 'package.json'));
    await avisar('💾 Fazendo backup do código atual e aplicando a versão nova...\n(.env, sessão e dados ficam intactos)');
    backup = fazerBackup(raiz);
    aplicarCodigo(origem, raiz, { espelhar: true });
    try {
      conferirSintaxe(raiz);
    } catch (e) {
      try { restaurarBackup(raiz, backup); } catch (e2) {}
      return { ok: false, motivo: 'sintaxe-falhou', local, remoto: remoto.versao,
        mensagem: `❌ A versão nova veio com erro (${e.message}), então voltei o código pra versão *${local}* pra não deixar o bot quebrado.` };
    }

    const instalacao = opts.instalar ? await opts.instalar(raiz, avisar) : await instalarDependencias(raiz, avisar, { pkgVelho, pkgNovo });
    if (!instalacao.ok) {
      // Instalação quebrou: volta o código anterior pra não deixar
      // o bot morto, e avisa com a última linha do erro aqui mesmo.
      try { restaurarBackup(raiz, backup); } catch (e) {}
      const detalhe = ultimaLinhaErro(instalacao);
      return { ok: false, motivo: 'instalacao-falhou', local, remoto: remoto.versao, detalhe,
        mensagem: `❌ A instalação das dependências falhou, então voltei o código pra versão *${local}* pra não deixar o bot quebrado.${detalhe ? `\n\n🧾 Erro: ${detalhe}` : ''}\n\nTenta $atualizar de novo daqui a pouco.` };
    }

    try {
      fs.mkdirSync(path.join(raiz, 'database'), { recursive: true });
      fs.writeFileSync(path.join(raiz, 'database', 'atualizacao.json'), JSON.stringify({
        versao: remoto.versao, commit: remoto.commit || '', quando: new Date().toISOString(),
      }, null, 2));
    } catch (e) {}

    const total = contarComandos(raiz);
    const mensagem = `✅ *Atualizado pra ${remoto.versao}!* 🎉\n\n🧩 Comandos agora: *${total.toLocaleString('pt-BR')}*\n💾 .env, sessão e dados preservados\n🔄 Reiniciando o bot... já já ele volta online.`;
    await avisar(mensagem);
    const deveReiniciar = opts.reiniciar !== false && process.env.M4_ATUALIZAR_SEM_REINICIAR !== '1';
    if (deveReiniciar) reiniciar(raiz);
    return { ok: true, motivo: 'atualizado', local, remoto: remoto.versao, total, reiniciou: deveReiniciar, mensagem };
  } catch (e) {
    return { ok: false, motivo: 'erro', erro: e.message,
      mensagem: `❌ Não consegui atualizar: ${e.message}\n\nO bot continua na versão de antes, nada foi apagado. Tenta de novo daqui a pouco.` };
  } finally {
    atualizando = false;
    if (pastaTemp) { try { fs.rmSync(pastaTemp, { recursive: true, force: true }); } catch (e) {} }
  }
}

module.exports = {
  atualizar, compararVersoes, versaoLocal, extrairZip, aplicarCodigo,
  fazerBackup, restaurarBackup, conferirRaiz, contarComandos, REPO, RAIZ,
  dependenciasIguais, nodeModulesPronto, ultimaLinhaErro, instalarDependencias,
};
