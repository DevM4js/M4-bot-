// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["Serendipity", "sé-ren-DÍ-pi-ti", "Descoberta feliz por acaso", "Finding that book was pure serendipity. = Achar aquele livro foi pura sorte."], ["Achieve", "a-TCHÍV", "Alcançar, conquistar", "You can achieve your goals. = Você pode alcançar seus objetivos."], ["Improve", "im-PRÚV", "Melhorar", "I want to improve my English. = Quero melhorar meu inglês."], ["Knowledge", "NÓ-lij", "Conhecimento", "Knowledge is power. = Conhecimento é poder."], ["Journey", "DJÂR-ni", "Jornada, viagem", "Life is a journey. = A vida é uma jornada."], ["Challenge", "TCHÉ-lendj", "Desafio", "This is a big challenge. = Isso é um grande desafio."], ["Available", "a-VEI-la-bol", "Disponível", "Are you available tomorrow? = Você está disponível amanhã?"], ["Enough", "i-NÂF", "Suficiente", "That's enough for today. = Isso é suficiente por hoje."], ["Borrow", "BÓ-rou", "Pegar emprestado", "Can I borrow your pen? = Posso pegar sua caneta emprestada?"], ["Remember", "ri-MÉM-ber", "Lembrar", "I remember your name. = Eu lembro do seu nome."], ["Beautiful", "BIÚ-ti-ful", "Bonito(a)", "What a beautiful day! = Que dia bonito!"], ["Breakfast", "BRÉK-fast", "Café da manhã", "I eat breakfast at 7. = Tomo café da manhã às 7."], ["Neighbor", "NEI-bor", "Vizinho", "My neighbor is kind. = Meu vizinho é gentil."], ["Through", "THRÚ", "Através de", "We walked through the park. = Andamos pelo parque."], ["Thought", "THÓT", "Pensamento / pensei", "I thought about you. = Pensei em você."], ["Weather", "UÉ-der", "Clima, tempo", "The weather is nice today. = O clima está bom hoje."], ["Together", "tu-GÉ-der", "Juntos", "We are stronger together. = Somos mais fortes juntos."], ["Wonderful", "UÂN-der-ful", "Maravilhoso", "You did a wonderful job. = Você fez um trabalho maravilhoso."], ["Opportunity", "o-por-TIÚ-ni-ti", "Oportunidade", "This is a great opportunity. = Esta é uma ótima oportunidade."], ["Library", "LAI-bre-ri", "Biblioteca", "She studies at the library. = Ela estuda na biblioteca."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'palavraingles', aliases: ["palavraen"], description: 'Palavra em inglês com pronúncia e exemplo',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '🇺🇸 *PALAVRA EM INGLÊS*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nUse de novo pra sortear outra palavra (sem repetir).';
    await responder(sock, jid, msg, texto);
  }
};
