// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["Grazie", "GRÁ-tsie", "Obrigado(a)", "Grazie mille! = Muito obrigado!"], ["Amore", "a-MO-re", "Amor", "L'amore è bello. = O amor é bonito."], ["Farfalla", "far-FÁ-la", "Borboleta", "La farfalla è blu. = A borboleta é azul."], ["Sogno", "SÔ-nho", "Sonho", "Il mio sogno è... = Meu sonho é..."], ["Felicità", "fe-li-tchi-TÁ", "Felicidade", "La felicità è semplice. = A felicidade é simples."], ["Sole", "SÔ-le", "Sol", "Il sole splende. = O sol brilha."], ["Luna", "LÚ-na", "Lua", "La luna è piena. = A lua está cheia."], ["Casa", "CÁ-za", "Casa", "La mia casa è grande. = Minha casa é grande."], ["Libro", "LÍ-bro", "Livro", "Leggo un libro. = Estou lendo um livro."], ["Gatto", "GÁ-to", "Gato", "Il gatto dorme. = O gato dorme."], ["Acqua", "Á-kua", "Água", "Un bicchiere d'acqua, per favore. = Um copo d'água, por favor."], ["Viaggio", "vi-Á-djo", "Viagem", "Buon viaggio! = Boa viagem!"], ["Cuore", "CUÓ-re", "Coração", "Di tutto cuore. = De todo o coração."], ["Domani", "do-MÁ-ni", "Amanhã", "A domani! = Até amanhã!"], ["Bello", "BÉ-lo", "Bonito", "Che bello! = Que bonito!"], ["Amico", "a-MÍ-co", "Amigo", "È il mio migliore amico. = Ele é meu melhor amigo."], ["Stella", "STÉ-la", "Estrela", "Una stella brilla. = Uma estrela brilha."], ["Mare", "MÁ-re", "Mar", "Voglio andare al mare. = Quero ir ao mar."], ["Sempre", "SÉM-pre", "Sempre", "Ti amerò sempre. = Eu te amarei sempre."], ["Libertà", "li-ber-TÁ", "Liberdade", "La libertà è importante. = A liberdade é importante."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'palavraitaliano', aliases: ["palavrait"], description: 'Palavra em italiano com pronúncia e exemplo',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '🇮🇹 *PALAVRA EM ITALIANO*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nUse de novo pra sortear outra palavra (sem repetir).';
    await responder(sock, jid, msg, texto);
  }
};
