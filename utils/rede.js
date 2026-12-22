// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Camada de rede resiliente (v2.19.6). Relato: "todas as APIs
// caiu, até os GIF, play, tudo que precisa de API parou" — tudo
// junto no celular é padrão de rede/DNS/IPv6 do aparelho ou de
// disjuntor travado, não de uma API só. Aqui fica:
// - classificação de erro em causa simples (DNS, sem internet,
//   rede lenta, bloqueado, fonte caída);
// - disjuntor meio-aberto: fonte que caiu testa de novo sozinha
//   e nunca derruba TODAS as fontes do grupo ao mesmo tempo;
// - retry curto (1x) em erro de rede/5xx de GET leve;
// - IPv4 primeiro (Termux/Android com IPv6 quebrado faz toda
//   chamada pendurar até o timeout, parecendo "API caída").
const dns = require('dns');
const http = require('http');
const https = require('https');
const espera = ms => new Promise(r => setTimeout(r, ms));

function classificarErro(e) {
  const code = String((e && (e.code || (e.cause && e.cause.code))) || '');
  const status = e && e.response && e.response.status;
  const msg = String((e && e.message) || e || '').toLowerCase();
  if (code === 'ENOTFOUND' || code === 'EAI_AGAIN' || /getaddrinfo|name or service not known|temporary failure in name resolution/.test(msg))
    return { tipo: 'dns', texto: 'DNS não resolveu o endereço (rede do celular)' };
  if (code === 'ENETUNREACH' || code === 'EHOSTUNREACH' || code === 'ENETDOWN' || /network is unreachable|no route to host/.test(msg))
    return { tipo: 'sem-internet', texto: 'sem rota de internet no aparelho' };
  if (code === 'ECONNABORTED' || code === 'ETIMEDOUT' || /timeout|timed out|demorou demais/.test(msg))
    return { tipo: 'timeout', texto: 'a fonte não respondeu a tempo (rede lenta ou fonte fora)' };
  if (code === 'ECONNRESET' || code === 'EPIPE' || code === 'ECONNREFUSED' || /socket hang up|connection reset/.test(msg))
    return { tipo: 'conexao', texto: 'a conexão caiu no meio (rede instável ou fonte recusando)' };
  if (status === 403 || status === 429)
    return { tipo: 'bloqueado', texto: 'a fonte bloqueou/limitou este IP agora (' + status + ')' };
  if (status && status >= 500)
    return { tipo: 'fonte', texto: 'a fonte respondeu erro dela (' + status + ')' };
  if (status)
    return { tipo: 'fonte', texto: 'a fonte respondeu ' + status };
  if (/certificate|ssl|tls/.test(msg))
    return { tipo: 'tls', texto: 'erro de certificado/SSL (relógio do celular ou rede)' };
  return { tipo: 'desconhecido', texto: 'falha de rede sem causa clara' };
}

// Causa provável a partir de vários erros: se a maioria é DNS ou
// sem-internet, o problema é o aparelho/rede, não as fontes.
function causaProvavel(erros) {
  const lista = (erros || []).filter(Boolean).map(classificarErro);
  if (!lista.length) return 'as fontes não entregaram agora';
  const conta = {};
  for (const c of lista) conta[c.tipo] = (conta[c.tipo] || 0) + 1;
  const maioria = Object.entries(conta).sort((a, b) => b[1] - a[1])[0];
  if (maioria[0] === 'dns') return 'parece DNS/rede do celular: os endereços não resolveram. Troca Wi-Fi/dados móveis ou liga/desliga o modo avião e tenta de novo';
  if (maioria[0] === 'sem-internet') return 'parece falta de internet no aparelho do bot';
  if (maioria[0] === 'timeout') return 'as fontes não responderam a tempo — rede lenta ou fontes fora. Tenta de novo daqui a pouco';
  if (maioria[0] === 'bloqueado') return 'as fontes limitaram este IP agora — espera um pouco e tenta de novo';
  if (maioria[0] === 'conexao') return 'a conexão caiu no meio — rede instável. Tenta de novo';
  return lista[0].texto;
}

// ---- Disjuntor meio-aberto -------------------------------------
// 3 falhas seguidas = abre por 60s. Passou o tempo, UMA chamada
// de teste passa (meio-aberto): sucesso fecha, falha reabre por
// mais 60s. Se TODAS as fontes do grupo estão abertas, a que
// abriu primeiro vira o teste — nunca fica tudo travado junto.
const estado = {};
function podeUsar(nome, grupo) {
  const f = estado[nome];
  if (!f || !f.ate) return true;
  const agora = Date.now();
  if (f.ate <= agora) {
    if (f.testando && agora - f.testando < 30000) return false;
    f.testando = agora;
    return true;
  }
  if (Array.isArray(grupo) && grupo.length) {
    const abertas = grupo.filter(n => estado[n] && estado[n].ate > agora);
    if (abertas.length === grupo.length) {
      const primeira = abertas.sort((a, b) => estado[a].ate - estado[b].ate)[0];
      if (primeira === nome) {
        if (f.testando && agora - f.testando < 30000) return false;
        f.testando = agora;
        return true;
      }
    }
  }
  return false;
}
function falhou(nome, erro) {
  const f = estado[nome] || { n: 0, ate: 0, testando: 0 };
  f.n++;
  f.testando = 0;
  f.ultimoErro = erro || f.ultimoErro || null;
  f.ultimaFalha = Date.now();
  if (f.n >= 3) f.ate = Date.now() + 60 * 1000;
  estado[nome] = f;
}
function ok(nome) { delete estado[nome]; }
function errosRecentes(grupo) {
  return (grupo || Object.keys(estado))
    .map(n => estado[n] && estado[n].ultimoErro)
    .filter(Boolean);
}
function estadoDisjuntor() {
  const agora = Date.now();
  return Object.entries(estado).map(([nome, f]) => ({
    nome, falhas: f.n,
    aberto: !!(f.ate && f.ate > agora),
    reabreEmSeg: f.ate && f.ate > agora ? Math.ceil((f.ate - agora) / 1000) : 0,
    causa: f.ultimoErro ? classificarErro(f.ultimoErro).texto : null,
  }));
}

// Retry curto: só erro de rede/timeout/5xx, 1 repetição com
// espera. Erro 4xx (bloqueio/pedido errado) não repete.
async function comRetry(fn, opcoes) {
  const tentativas = (opcoes && opcoes.tentativas) || 2;
  let ultimo;
  for (let i = 1; i <= tentativas; i++) {
    try { return await fn(i); } catch (e) {
      ultimo = e;
      const status = e && e.response && e.response.status;
      const repetivel = !status || status >= 500;
      if (!repetivel || i >= tentativas) throw e;
      await espera(600 * i);
    }
  }
  throw ultimo;
}

// Instala no axios global: IPv4 primeiro + agentes family 4 +
// retry 1x em GET leve (JSON/texto). Download de mídia
// (arraybuffer/stream) fica fora: já tem cascata própria.
let instalado = false;
function instalarResiliencia(axios) {
  if (instalado || !axios) return;
  instalado = true;
  try { if (dns.setDefaultResultOrder) dns.setDefaultResultOrder('ipv4first'); } catch (e) {}
  try {
    axios.defaults.httpAgent = new http.Agent({ family: 4, keepAlive: true });
    axios.defaults.httpsAgent = new https.Agent({ family: 4, keepAlive: true });
  } catch (e) {}
  try {
    axios.interceptors.response.use(null, async (erro) => {
      const cfg = erro && erro.config;
      if (!cfg || cfg.__retryRede || cfg.__semRetry) throw erro;
      const metodo = String(cfg.method || 'get').toLowerCase();
      if (metodo !== 'get') throw erro;
      if (cfg.responseType === 'arraybuffer' || cfg.responseType === 'stream') throw erro;
      const status = erro.response && erro.response.status;
      if (status && status < 500) throw erro;
      cfg.__retryRede = true;
      await espera(700);
      return axios.request(cfg);
    });
  } catch (e) {}
}

// User-Agent por host (v2.19.7, provado ao vivo 2026-12-22):
// Danbooru (API e CDN donmai.us) e nekos.best devolvem 403 pra
// UA de navegador e 200 pro UA do bot — o diagnóstico antigo
// testava Danbooru com UA de navegador e marcava ❌ 403 mesmo
// com a fonte de pé. Quem baixa/testa usa o mesmo UA do uso real.
const UA_APP = 'M4-BOT/2.19 (WhatsApp bot)';
const UA_NAVEGADOR = 'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36';
function headersParaUrl(url) {
  const u = String(url || '');
  if (/donmai\.us|nekos\.best/.test(u)) return { 'User-Agent': UA_APP, Accept: 'application/json, image/*, video/*, */*' };
  return { 'User-Agent': UA_NAVEGADOR };
}

// Teste leve de um host pro $diagnosticoapi: tempo + causa.
// opcoes.headers permite testar com o UA real da fonte.
async function testarHost(axios, nome, url, opcoes) {
  const inicio = Date.now();
  try {
    const r = await axios.get(url, {
      timeout: (opcoes && opcoes.timeout) || 8000,
      validateStatus: () => true,
      maxContentLength: 512 * 1024,
      headers: (opcoes && opcoes.headers) || headersParaUrl(url),
      __semRetry: true,
    });
    const ms = Date.now() - inicio;
    const okStatus = (r.status >= 200 && r.status < 400) || r.status === 429 || r.status === 401;
    return { nome, ok: okStatus, ms, detalhe: okStatus ? ms + 'ms' : 'respondeu ' + r.status + ' em ' + ms + 'ms' };
  } catch (e) {
    const ms = Date.now() - inicio;
    return { nome, ok: false, ms, detalhe: classificarErro(e).texto + ' (' + ms + 'ms)', erro: e };
  }
}

module.exports = {
  classificarErro, causaProvavel, podeUsar, falhou, ok,
  errosRecentes, estadoDisjuntor, comRetry, instalarResiliencia, testarHost,
  UA_APP, UA_NAVEGADOR, headersParaUrl,
};
