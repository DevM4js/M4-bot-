// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Pasta lotada de variações da partida (gols, lances, relógio).
// O sorteador embaralha cada categoria e NÃO repete variação
// dentro da mesma partida: placar, lances, ordem, minutos,
// autores dos gols e desfecho mudam de jogo pra jogo — nunca
// um jogo igual ao outro, igual na vida real.
const GOLS = require('./gols');
const LANCES = require('./lances');
const RELOGIO = require('./relogio');

function embaralhar(lista) {
  const a = lista.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Um sorteador por partida: cada categoria sai embaralhada e
// sem repetir; se acabar a pilha, reembaralha evitando repetir
// a última variação que saiu.
function criarSorteador() {
  const pilhas = new Map();
  const ultima = new Map();
  function pegar(chave, lista) {
    if (!lista || !lista.length) return null;
    let pilha = pilhas.get(chave);
    if (!pilha || !pilha.length) {
      pilha = embaralhar(lista);
      if (pilha.length > 1 && pilha[pilha.length - 1] === ultima.get(chave))
        [pilha[0], pilha[pilha.length - 1]] = [pilha[pilha.length - 1], pilha[0]];
      pilhas.set(chave, pilha);
    }
    const item = pilha.pop();
    ultima.set(chave, item);
    return item;
  }
  return {
    gol: () => pegar('gol', GOLS),
    lance: tipo => pegar('lance:' + tipo, LANCES[tipo]),
    relogio: fase => pegar('relogio:' + fase, RELOGIO[fase]),
  };
}

// Preenche os marcadores {autor} {time} {outro} {goleiro} {min}
// {uniforme} {dias} {placar} {timeA} {timeB} {posseA} {posseB}.
function preencher(modelo, dados) {
  return String(modelo || '').replace(/\{(\w+)\}/g,
    (tudo, chave) => (dados && dados[chave] != null ? String(dados[chave]) : tudo));
}

const totalVariacoes = GOLS.length +
  Object.values(LANCES).reduce((s, l) => s + l.length, 0) +
  Object.values(RELOGIO).reduce((s, l) => s + l.length, 0);

module.exports = { criarSorteador, preencher, GOLS, LANCES, RELOGIO, totalVariacoes };
