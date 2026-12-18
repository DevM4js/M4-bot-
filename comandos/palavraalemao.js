// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["Danke", "DAN-ke", "Obrigado(a)", "Vielen Dank! = Muito obrigado!"], ["Liebe", "LÍ-be", "Amor", "Liebe ist schön. = O amor é bonito."], ["Traum", "TRÁUM", "Sonho", "Mein Traum ist... = Meu sonho é..."], ["Schmetterling", "CHMÉ-ter-ling", "Borboleta", "Der Schmetterling ist blau. = A borboleta é azul."], ["Freundschaft", "FRÓINT-chaft", "Amizade", "Freundschaft ist wichtig. = Amizade é importante."], ["Wanderlust", "VAN-der-lust", "Desejo de viajar", "Ich habe Wanderlust. = Estou com vontade de viajar."], ["Gemütlichkeit", "gue-MÜT-lich-kait", "Aconchego, conforto", "Das ist Gemütlichkeit. = Isso é aconchego."], ["Fernweh", "FÉRN-vê", "Saudade de lugares distantes", "Ich habe Fernweh. = Sinto vontade de estar longe."], ["Sonne", "ZÓ-ne", "Sol", "Die Sonne scheint. = O sol brilha."], ["Mond", "MÔNT", "Lua", "Der Mond ist voll. = A lua está cheia."], ["Haus", "RÁUS", "Casa", "Mein Haus ist groß. = Minha casa é grande."], ["Buch", "BÚRR", "Livro", "Ich lese ein Buch. = Estou lendo um livro."], ["Katze", "KÁ-tse", "Gato", "Die Katze schläft. = O gato dorme."], ["Wasser", "VÁ-ser", "Água", "Ein Glas Wasser, bitte. = Um copo d'água, por favor."], ["Glück", "GLÜK", "Felicidade / sorte", "Viel Glück! = Boa sorte!"], ["Zeit", "TSÁIT", "Tempo", "Ich habe keine Zeit. = Não tenho tempo."], ["Herz", "HÉRTS", "Coração", "Von ganzem Herzen. = De todo o coração."], ["Morgen", "MÓR-guen", "Amanhã / manhã", "Bis morgen! = Até amanhã!"], ["Stark", "CHTÁRK", "Forte", "Du bist stark. = Você é forte."], ["Freiheit", "FRÁI-rait", "Liberdade", "Freiheit ist wichtig. = Liberdade é importante."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'palavraalemao', aliases: ["palavrade"], description: 'Palavra em alemão com pronúncia e exemplo',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '🇩🇪 *PALAVRA EM ALEMÃO*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nUse de novo pra sortear outra palavra (sem repetir).';
    await responder(sock, jid, msg, texto);
  }
};
