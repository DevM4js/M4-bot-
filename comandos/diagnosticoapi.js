// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $diagnosticoapi (só dono): testa, DO CELULAR onde o bot roda,
// cada host principal (música/YouTube, GIF, +18, IA, consultas)
// e responde painel ✅/❌ com tempo e causa simples. Serve pra
// provar se "todas as APIs caiu" é rede/DNS do aparelho, fonte
// fora ou camada do bot — manda o print do painel.
const dns = require('dns');
const axios = require('axios');
const { responder } = require('../utils/header');
const grupo = require('../utils/grupo');
const apis = require('../utils/apis');
const rede = require('../utils/rede');

function testarDns(host) {
  const inicio = Date.now();
  return new Promise((resolve) => {
    const timer = setTimeout(() => resolve({ nome: 'DNS (' + host + ')', ok: false, detalhe: 'não resolveu em 8s (DNS do aparelho)' }), 8000);
    dns.lookup(host, { family: 4 }, (e, endereco) => {
      clearTimeout(timer);
      const ms = Date.now() - inicio;
      if (e) resolve({ nome: 'DNS (' + host + ')', ok: false, detalhe: rede.classificarErro(e).texto + ' (' + ms + 'ms)' });
      else resolve({ nome: 'DNS (' + host + ')', ok: true, detalhe: endereco + ' em ' + ms + 'ms' });
    });
  });
}
async function testarBinarios() {
  // v2.19.9: na host o que faltava era o MOTOR (yt-dlp/ffmpeg/
  // ffprobe), não a API. Testa os três, já preparando o download
  // local se faltar, e diz de onde cada um veio.
  const binarios = require('../utils/binarios');
  const inicio = Date.now();
  const e = await binarios.prepararBinarios();
  const ms = Date.now() - inicio;
  const linha = (nome, rotulo) => ({
    nome: rotulo,
    ok: !!e[nome],
    detalhe: e[nome]
      ? String(e[nome]).slice(0, 45) + ' (' + (e.origem[nome] || '?') + ')'
      : 'NÃO encontrado aqui — download/comando de mídia quebra neste aparelho/host',
  });
  const ffprobe = e.ffprobe
    ? linha('ffprobe', 'ffprobe (validação)')
    : { nome: 'ffprobe (validação)', ok: !!e.ffmpeg, detalhe: e.ffmpeg ? 'sem ffprobe aqui — validação em JS ativa (ok)' : 'NÃO encontrado e sem ffmpeg' };
  return [
    linha('yt-dlp', 'yt-dlp (motor do $play)'),
    linha('ffmpeg', 'ffmpeg (conversão)'),
    ffprobe,
  ].map(r => ({ ...r, detalhe: r.detalhe + ' · ' + ms + 'ms' }));
}

module.exports = {
  name: 'diagnosticoapi',
  aliases: ['testarapis', 'diagnostico'],
  description: 'Só dono: testa as APIs do celular e mostra ✅/❌ com tempo e causa',
  async run(sock, msg) {
    const donoDeVerdade = !!(msg.key && msg.key.fromMe) || grupo.ehDonoEnv(sock, msg);
    if (!donoDeVerdade) {
      await responder(sock, msg.key.remoteJid, msg, '🔒 Esse comando é só do dono do bot 👑');
      return;
    }
    await responder(sock, msg.key.remoteJid, msg, '🩺 Testando as APIs daqui de onde o bot roda, um instante...');
    // Ordem real de uso (v2.19.7): GIF nekos.best -> nekos.life
    // -> waifu.pics (reserva tardia). Cada host testado com o
    // UA que o bot usa de verdade (Danbooru/nekos.best dao 403
    // pra UA de navegador — o ❌ 403 antigo era falso alarme).
    const alvos = [
      ['YouTube ($play)', 'https://www.youtube.com/generate_204'],
      ['SoundCloud (reserva $play)', 'https://soundcloud.com/'],
      ['GIF interações (nekos.best)', apis.get('nekosbest') + '/api/v2/hug'],
      ['GIF reserva (nekos.life)', apis.get('nekos') + '/api/v2/img/hug'],
      ['GIF reserva tardia (waifu.pics)', apis.get('waifu') + '/sfw/kiss'],
      ['+18 RedGifs', apis.get('redgifs') + '/v2/auth/temporary'],
      ['+18 Eporner', apis.get('eporner') + '/api/v2/video/search/?query=test&per_page=1&format=json'],
      ['+18 RedTube', apis.get('redtube') + '/?data=redtube.Videos.searchVideos&output=json&search=test&page=1'],
      ['+18 Danbooru', apis.get('danbooru') + '/posts.json?limit=1&tags=rating:e'],
      ['+18 Konachan', apis.get('konachan') + '/post.json?limit=1&tags=rating:e'],
      ['+18 NekosAPI', apis.get('nekosapi') + '/v4/images/random?rating=explicit&limit=1'],
      ['IA (Pollinations)', apis.get('ia') + '/oi'],
      ['Consultas (ViaCEP)', apis.get('cep') + '/ws/01310100/json/'],
      ['Música info (Deezer)', apis.get('deezer') + '/chart/0/tracks?limit=1'],
      ['Voz ($audio)', apis.get('audio') + '/translate_tts?ie=UTF-8&tl=pt-BR&client=tw-ob&q=oi'],
    ];
    const binarios = await testarBinarios();
    const resultados = await Promise.all([
      testarDns('www.youtube.com'),
      ...binarios.map(r => Promise.resolve(r)),
      ...alvos.map(([nome, url]) => rede.testarHost(axios, nome, url, { timeout: 8000 })),
    ]);
    const ok = resultados.filter(r => r.ok).length;
    const linhas = resultados.map(r => (r.ok ? '✅' : '❌') + ' *' + r.nome + '* — ' + r.detalhe);
    let veredito;
    const dnsOk = resultados[0].ok;
    const ytOk = resultados.find(r => r.nome.startsWith('YouTube')).ok;
    const mais18 = resultados.filter(r => r.nome.startsWith('+18'));
    if (ok === resultados.length) veredito = 'Tudo respondeu daqui ✅ Se algum comando falhar agora, é a fonte daquele comando, não a rede.';
    else if (!dnsOk || ok <= 2) veredito = 'Quase nada respondeu: parece rede/DNS de onde o bot roda. Confere a internet do aparelho/host e roda de novo.';
    else if (mais18.every(r => !r.ok) && ytOk) veredito = 'Só o +18 caiu daqui: fonte fora ou operadora/rede bloqueando esses hosts. O resto do bot está de pé.';
    else if (!ytOk && ok >= resultados.length - 2) veredito = 'Só o YouTube não respondeu: problema no caminho do $play (yt-dlp/YouTube), não nas outras APIs.';
    else if (resultados.some(r => /yt-dlp|ffmpeg|ffprobe/.test(r.nome) && !r.ok)) veredito = 'Falta motor de mídia aqui (yt-dlp/ffmpeg/ffprobe ❌ acima): é isso que quebra $play/download nesta host/aparelho, não a API.';
    else veredito = ok + ' de ' + resultados.length + ' responderam. Os ❌ acima são as fontes fora agora; o bot usa reserva onde tem.';
    const disj = rede.estadoDisjuntor().filter(d => d.aberto);
    const linhaDisj = disj.length
      ? '\n\n🔌 *Disjuntor segurando:* ' + disj.map(d => d.nome + ' (testa de novo em ' + d.reabreEmSeg + 's)').join(', ')
      : '';
    await responder(sock, msg.key.remoteJid, msg,
      '🩺 *DIAGNÓSTICO DAS APIs*\n━━━━━━━━━━━━━━━\n' + linhas.join('\n') +
      '\n━━━━━━━━━━━━━━━\n📋 ' + veredito + linhaDisj +
      '\n\nManda print disso se continuar falhando 👊');
  },
};
