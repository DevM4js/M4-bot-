// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Registro das APIs principais do bot. Cada API tem um nome curto e a
// URL padrao. O dono pode TROCAR a URL de uma API com $mudarapi (sem
// mexer no codigo): a troca fica salva em database/apis.json e vale
// na hora. $mudarapi <nome> padrao volta para a URL original.
// get(nome) devolve a URL atual (trocada ou padrao).
// listar() devolve todas, com a URL atual e se foi trocada.
// O campo "teste" e um caminho leve usado pelo $apis para checar se
// a API esta online.
const db=require('./db');
const PADRAO={
  ia:{url:'https://text.pollinations.ai',teste:'/oi',desc:'IA ($ia e respostas inteligentes)'},
  imagem:{url:'https://image.pollinations.ai',teste:'/prompt/gato?width=64&height=64&nologo=true',desc:'IA que gera foto realista ($imagem, flux + enhance)'},
  nekosbest:{url:'https://nekos.best',teste:'/api/v2/hug',desc:'GIFs das interacoes (principal, categoria exata da acao)'},
  waifu:{url:'https://api.waifu.pics',teste:'/sfw/kiss',desc:'GIF/foto de reserva tardia (DNS bloqueado em algumas operadoras)'},
  nekos:{url:'https://nekos.life',teste:'/api/v2/img/lewd',desc:'GIF/foto de reserva (categorias vivas)'},
  redgifs:{url:'https://api.redgifs.com',teste:'/v2/auth/temporary',desc:'Videos/GIFs +18'},
  eporner:{url:'https://www.eporner.com',teste:'/api/v2/video/search/?query=test&per_page=1&format=json',desc:'Video +18 de reserva (video via yt-dlp ou thumb + link quando o RedGifs falha)'},
  redtube:{url:'https://api.redtube.com',teste:'/?data=redtube.Videos.searchVideos&output=json&search=test&page=1',desc:'Video +18 de reserva nova (busca por atriz, capa + link, sem chave)'},
  danbooru:{url:'https://danbooru.donmai.us',teste:'/posts.json?limit=1&tags=rating:e',desc:'Foto/animado hentai +18 por acao (tags, UA do bot)'},
  konachan:{url:'https://konachan.com',teste:'/post.json?limit=1&tags=rating:e',desc:'Foto/animado hentai +18 de reserva por acao (tags)'},
  nekosapi:{url:'https://api.nekosapi.com',teste:'/v4/images/random?rating=explicit&limit=1',desc:'Foto +18 de reserva nova (NekosAPI, sem chave)'},
  previsao:{url:'https://wttr.in',teste:'/Sao%20Paulo?format=j1',desc:'Previsao do tempo ($previsao, $clima)'},
  audio:{url:'https://translate.google.com',teste:'/translate_tts?ie=UTF-8&tl=pt-BR&client=tw-ob&q=oi',desc:'Voz do Google ($audio)'},
  tradutor:{url:'https://api.mymemory.translated.net',teste:'/get?q=hello&langpair=en%7Cpt',desc:'Tradutor ($tradutor)'},
  pesquisa:{url:'https://api.duckduckgo.com',teste:'/?q=teste&format=json',desc:'Pesquisa web ($pesquisa)'},
  gato:{url:'https://cataas.com',teste:'/cat',desc:'Foto de gato ($gato)'},
  cachorro:{url:'https://dog.ceo',teste:'/api/breeds/image/random',desc:'Foto de cachorro ($cachorro)'},
  pokemon:{url:'https://pokeapi.co',teste:'/api/v2/pokemon/pikachu',desc:'Pokemon ($pokemon)'},
  cotacao:{url:'https://economia.awesomeapi.com.br',teste:'/json/last/USD-BRL',desc:'Cotacao dolar/euro ($cotacao)'},
  coingecko:{url:'https://api.coingecko.com',teste:'/api/v3/simple/price?ids=bitcoin&vs_currencies=brl',desc:'Criptomoedas ($bitcoin, $ethereum)'},
  cep:{url:'https://viacep.com.br',teste:'/ws/01310100/json/',desc:'Endereco pelo CEP ($cep)'},
  qrcode:{url:'https://api.qrserver.com',teste:'/v1/create-qr-code/?size=100x100&data=teste',desc:'QR Code ($qrcode, $lerqr)'},
  piada:{url:'https://v2.jokeapi.dev',teste:'/joke/Any?lang=pt',desc:'Piada ($piada)'},
  meme:{url:'https://meme-api.com',teste:'/gimme',desc:'Meme ($meme)'},
  letra:{url:'https://api.lyrics.ovh',teste:'/v1/Coldplay/Yellow',desc:'Letra de musica ($letra)'},
  receita:{url:'https://www.themealdb.com',teste:'/api/json/v1/1/random.php',desc:'Receita ($receita)'},
  tiktok:{url:'https://www.tikwm.com',teste:'/api/?url=https://www.tiktok.com/@tiktok/video/123',desc:'Download TikTok ($tiktok)'},
  podcast:{url:'https://itunes.apple.com',teste:'/search?term=podcast&media=podcast&limit=1',desc:'Podcast ($podcast)'},
  noticias:{url:'https://feeds.bbci.co.uk/portuguese/rss.xml',teste:'',desc:'Noticias de hoje ($noticiahoje)'},
  noticiafutebol:{url:'https://www.espn.com.br/rss/futebol',teste:'',desc:'Noticias de futebol ($noticiafutebol)'},
  wikipedia:{url:'https://pt.wikipedia.org',teste:'/api/rest_v1/page/summary/Brasil',desc:'Wikipedia em portugues ($wikipedia, $pesquisa)'},
  jikan:{url:'https://api.jikan.moe',teste:'/v4/top/anime?limit=1',desc:'Anime/manga MyAnimeList ($anime, $manga)'},
  openlibrary:{url:'https://openlibrary.org',teste:'/search.json?q=teste&limit=1',desc:'Livros ($livro)'},
  ipapi:{url:'http://ip-api.com',teste:'/json/8.8.8.8',desc:'Consulta de IP ($ip)'},
  rdap:{url:'https://rdap.org',teste:'/domain/google.com',desc:'Consulta de dominio ($dominio)'},
  bcb:{url:'https://api.bcb.gov.br',teste:'/dados/serie/bcdata.sgs.432/dados/ultimos/1?formato=json',desc:'Banco Central: Selic e IPCA ($selic, $ipca)'},
  deezer:{url:'https://api.deezer.com',teste:'/chart/0/tracks?limit=1',desc:'Musicas em alta ($topmusicas)'},
  epic:{url:'https://store-site-backend-static-ipv4.ak.epicgames.com',teste:'/freeGamesPromotions?locale=pt-BR&country=BR&allowCountries=BR',desc:'Jogos gratis da Epic ($jogosgratis)'},
  usgs:{url:'https://earthquake.usgs.gov',teste:'/earthquakes/feed/v1.0/summary/4.5_day.geojson',desc:'Terremotos no mundo ($terremoto)'},
  iss:{url:'https://api.wheretheiss.at',teste:'/v1/satellites/25544',desc:'Estacao Espacial ($iss)'},
  fipe:{url:'https://parallelum.com.br/fipe/api/v1',teste:'/carros/marcas',desc:'Tabela FIPE ($fipe)'},
};
function overrides(){
  const d=db.read('apis.json',{});
  return (d&&typeof d==='object'&&!Array.isArray(d))?d:{};
}
function get(nome){
  const o=overrides();
  if(o[nome]) return o[nome];
  return PADRAO[nome]?PADRAO[nome].url:null;
}
function existe(nome){ return !!PADRAO[nome]; }
function listar(){
  const o=overrides();
  return Object.keys(PADRAO).map(nome=>({
    nome,
    url:o[nome]||PADRAO[nome].url,
    padrao:PADRAO[nome].url,
    teste:PADRAO[nome].teste,
    desc:PADRAO[nome].desc,
    trocada:!!o[nome],
  }));
}
function set(nome,url){
  const o=overrides();
  o[nome]=String(url).trim().replace(/\/+$/,'');
  db.write('apis.json',o);
}
function reset(nome){
  const o=overrides();
  delete o[nome];
  db.write('apis.json',o);
}
module.exports={get,listar,set,reset,existe};
