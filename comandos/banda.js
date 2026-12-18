// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["The Beatles", "Liverpool, Inglaterra (1960)", "A banda mais influente da história; venderam mais de 600 milhões de discos."], ["Queen", "Londres (1970)", "Bohemian Rhapsody foi eleita a maior música do século XX em votações britânicas."], ["Legião Urbana", "Brasília (1982)", "Renato Russo escreveu hinos de uma geração: Tempo Perdido, Faroeste Caboclo."], ["Os Paralamas do Sucesso", "Rio de Janeiro (1982)", "Herbert Vianna voltou a tocar após grave acidente em 2001."], ["Titãs", "São Paulo (1982)", "Começaram com 9 integrantes, algo raríssimo no rock."], ["Skank", "Belo Horizonte (1991)", "Mistura de reggae, ska e pop mineiro: Garota Nacional."], ["Charlie Brown Jr.", "Santos (1992)", "Chorão liderou a banda que definiu o rock/skate dos anos 2000."], ["Metallica", "Los Angeles (1981)", "O 'Black Album' é um dos mais vendidos da história do metal."], ["AC/DC", "Sydney, Austrália (1973)", "Os irmãos Young e o uniforme escolar de Angus."], ["Pink Floyd", "Londres (1965)", "Seus shows de luzes revolucionaram os concertos de rock."], ["Led Zeppelin", "Londres (1968)", "Stairway to Heaven nunca foi lançada como single e mesmo assim é lendária."], ["Nirvana", "Aberdeen, EUA (1987)", "Kurt Cobain e o grunge que derrubou o hair metal."], ["Red Hot Chili Peppers", "Los Angeles (1983)", "Funk rock californiano: Californication, Under the Bridge."], ["Coldplay", "Londres (1997)", "Turnês com pulseiras de LED que iluminam o estádio inteiro."], ["Imagine Dragons", "Las Vegas (2008)", "Radioactive e Believer dominaram as paradas dos anos 2010."], ["BTS", "Seul, Coreia do Sul (2013)", "Maior fenômeno do K-pop, com fãs (ARMY) no mundo todo."], ["Blackpink", "Seul (2016)", "Grupo feminino de K-pop mais seguido do mundo."], ["Racionais MC's", "São Paulo (1988)", "Mano Brown e o rap que contou a periferia brasileira."], ["Natiruts", "Brasília (1996)", "Reggae brasileiro: Liberdade pra Dentro da Cabeça."], ["O Rappa", "Rio de Janeiro (1993)", "Rock, reggae e crítica social: Minha Alma."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'banda', aliases: ["curiosidadebanda"], description: 'Curiosidade de banda famosa',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '🎸 *BANDA*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nManda $banda queen pra buscar.';
    await responder(sock, jid, msg, texto);
  }
};
