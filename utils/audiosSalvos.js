// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Banco de áudios guardados por grupo ($guardaraudio).
// Arquivos em database/audios-salvos/<grupo>/<nome>.ogg e
// índice em database/audios-salvos.json — database/ não vai
// no zip nem no GitHub, então sobrevive a update/restart.
const fs = require('fs');
const path = require('path');
const db = require('./db');

const MAX_POR_GRUPO = 50;
const MAX_BYTES = 2 * 1024 * 1024;
const MAX_SEGUNDOS = 30;

function normalizarNome(nome) {
  return String(nome || '')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase().trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 30);
}
function pastaGrupo(jid) {
  const seguro = String(jid || 'pv').replace(/[^a-zA-Z0-9]/g, '_');
  return path.join(__dirname, '..', 'database', 'audios-salvos', seguro);
}
function indice() { return db.read('audios-salvos.json', {}); }
function salvarIndice(dados) { db.write('audios-salvos.json', dados); }

function listar(jid) {
  const todos = indice();
  return Object.values(todos[jid] || {}).sort((a, b) => a.nome.localeCompare(b.nome));
}
function buscar(jid, nome) {
  const chave = normalizarNome(nome);
  if (!chave) return null;
  const todos = indice();
  const item = todos[jid] && todos[jid][chave];
  if (!item) return null;
  try {
    const buf = fs.readFileSync(path.join(pastaGrupo(jid), item.arquivo));
    if (!buf.length) return null;
    return { ...item, buf };
  } catch (e) { return null; }
}
// Retorna {ok} ou {erro} com motivo em PT-BR.
function guardar(jid, nome, buf, quem, segundos) {
  const chave = normalizarNome(nome);
  if (!chave) return { erro: 'Nome inválido! Usa letras e números, ex.: $guardaraudio corinthians' };
  if (!buf || !buf.length) return { erro: 'Não consegui baixar esse áudio 😅' };
  if (buf.length > MAX_BYTES) return { erro: 'Áudio muito pesado! Guarda um de até 2MB.' };
  if (segundos && segundos > MAX_SEGUNDOS) return { erro: `Áudio muito longo! Guarda um de até ${MAX_SEGUNDOS} segundos.` };
  const todos = indice();
  todos[jid] = todos[jid] || {};
  const jaExiste = !!todos[jid][chave];
  if (!jaExiste && Object.keys(todos[jid]).length >= MAX_POR_GRUPO) {
    return { erro: `O grupo já tem ${MAX_POR_GRUPO} áudios guardados! Apaga um com $apagaraudio <nome>.` };
  }
  const arquivo = chave + '.ogg';
  try {
    fs.mkdirSync(pastaGrupo(jid), { recursive: true });
    fs.writeFileSync(path.join(pastaGrupo(jid), arquivo), buf);
  } catch (e) { return { erro: 'Não consegui salvar o áudio no celular 😅' }; }
  todos[jid][chave] = {
    nome: chave, arquivo, quem: quem || '', segundos: Math.round(segundos || 0),
    em: Date.now(),
  };
  salvarIndice(todos);
  return { ok: true, nome: chave, substituiu: jaExiste };
}
function apagar(jid, nome) {
  const chave = normalizarNome(nome);
  const todos = indice();
  const item = todos[jid] && todos[jid][chave];
  if (!item) return null;
  try { fs.rmSync(path.join(pastaGrupo(jid), item.arquivo), { force: true }); } catch (e) {}
  delete todos[jid][chave];
  salvarIndice(todos);
  return item;
}
module.exports = { normalizarNome, listar, buscar, guardar, apagar, MAX_POR_GRUPO, MAX_BYTES, MAX_SEGUNDOS };
