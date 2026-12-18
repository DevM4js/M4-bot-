// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["Samba", "Brasil, início do séc. XX", "Ritmo afro-brasileiro do Rio; base do Carnaval. Ouça: Zeca Pagodinho, Beth Carvalho."], ["Bossa nova", "Rio de Janeiro, anos 1950", "João Gilberto, Tom Jobim e Vinicius: Garota de Ipanema."], ["MPB", "Brasil, anos 1960", "Música Popular Brasileira: Chico, Caetano, Gil, Elis."], ["Forró", "Nordeste brasileiro", "Sanfona, zabumba e triângulo; Luiz Gonzaga é o rei."], ["Axé", "Bahia, anos 1980", "Mistura de samba-reggae, frevo e pop: Ivete, Daniela Mercury."], ["Sertanejo", "Interior do Brasil", "Da viola caipira ao universitário: Jorge & Mateus, Marília Mendonça."], ["Funk carioca", "Rio de Janeiro, anos 1980-90", "Batidão das favelas que conquistou o mundo: Anitta, Ludmilla."], ["Rap / Hip-hop", "Nova York, anos 1970", "Rima, batida e protesto: Racionais MC's, Emicida, Kendrick Lamar."], ["Rock", "EUA/Inglaterra, anos 1950", "Guitarra, baixo e bateria: Beatles, Led Zeppelin, Legião Urbana."], ["Pop", "Global", "Música feita para as massas: Michael Jackson, Madonna, Taylor Swift."], ["Jazz", "Nova Orleans, início do séc. XX", "Improviso e swing: Miles Davis, Louis Armstrong."], ["Blues", "Sul dos EUA", "Raiz do rock: B.B. King, Muddy Waters."], ["Reggae", "Jamaica, anos 1960", "Bob Marley levou o ritmo jamaicano ao mundo."], ["Eletrônica", "Global, anos 1980+", "DJs e sintetizadores: Daft Punk, Alok, Calvin Harris."], ["K-pop", "Coreia do Sul", "Pop coreano com coreografias perfeitas: BTS, Blackpink."], ["Pagode", "Brasil, anos 1980-90", "Samba romântico de mesa de bar: Thiaguinho, Sorriso Maroto."], ["Metal", "Inglaterra, anos 1970", "Rock pesado: Black Sabbath, Metallica, Iron Maiden."], ["Country", "EUA", "Música do interior americano: Johnny Cash, Dolly Parton."], ["Tango", "Argentina/Uruguai", "Bandoneón e dança apaixonada: Carlos Gardel, Astor Piazzolla."], ["Flamenco", "Espanha (Andaluzia)", "Violão, palmas e dança cigana-andaluza."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'generomusical', aliases: ["genero"], description: 'Gênero musical explicado',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '🎧 *GÊNERO MUSICAL*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nManda $generomusical samba pra buscar.';
    await responder(sock, jid, msg, texto);
  }
};
