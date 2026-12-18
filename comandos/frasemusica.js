// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["Legião Urbana — Tempo Perdido", "“Temos nosso próprio tempo.”", "Renato Russo sobre viver sem pressa alheia."], ["Titãs — Epitáfio", "“Devia ter amado mais, chorado mais, visto o sol nascer.”", "Arrependimento em forma de canção."], ["Raul Seixas — Maluco Beleza", "“Eu prefiro ser essa metamorfose ambulante.”", "Mudança como filosofia de vida."], ["Tim Maia — Azul da Cor do Mar", "“Ah, se o mundo inteiro me pudesse ouvir...”", "Desejo de ser compreendido."], ["Chico Buarque — Construção", "“Amou daquela vez como se fosse a última.”", "Verso que muda de sentido a cada repetição."], ["Caetano Veloso — Sozinho", "“Às vezes, no silêncio da noite, eu fico imaginando nós dois.”", "Solidão cantada com delicadeza."], ["Djavan — Oceano", "“Amar é um deserto e seus temores.”", "Metáfora do amor imenso."], ["Los Hermanos — Anna Júlia", "“Oh, Anna Júlia, nunca acreditei na ilusão de ter você pra mim.”", "Paixão platônica dos anos 2000."], ["Charlie Brown Jr. — Só os Loucos Sabem", "“Agora eu sei exatamente o que fazer.”", "Chorão em fase de virada."], ["O Rappa — Minha Alma", "“A minha alma tá armada e apontada para a cara do sossego.”", "Protesto em verso."], ["Anavitória — Trevo", "“Tu que tem esse abraço casa...”", "Aconchego em forma de música."], ["Emicida — AmarElo", "“Permita que eu fale, não as minhas cicatrizes.”", "Voz e representatividade."], ["Belchior — Como Nossos Pais", "“Minha dor é perceber que, apesar de termos feito tudo o que fizemos, ainda somos os mesmos.”", "Crítica geracional eternizada por Elis Regina."], ["Cazuza — O Tempo Não Para", "“O tempo não para.”", "Urgência de viver do poeta do rock."], ["Paralamas — Lanterna dos Afogados", "“Quando tá escuro e ninguém te ouve...”", "Pedido de socorro em metáfora."], ["Gilberto Gil — Andar com Fé", "“Andar com fé eu vou, que a fé não costuma faiá.”", "Fé como caminho."], ["Marisa Monte — Ainda Bem", "“Ainda bem que agora encontrei você.”", "Encontro que muda tudo."], ["Skank — Garota Nacional", "“Aqui nesse mundinho fechado ela é incrível.”", "Crônica pop dos anos 90."], ["Zeca Pagodinho — Deixa a Vida Me Levar", "“Deixa a vida me levar, vida leva eu.”", "Filosofia do samba."], ["Jorge Ben Jor — País Tropical", "“Moro num país tropical, abençoado por Deus.”", "Brasil em ritmo de samba-rock."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'frasemusica', aliases: ["musicafrase"], description: 'Verso famoso que virou frase',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '🎵 *FRASE DE MÚSICA*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nVersos curtos e famosos; manda $frasemusica legiao pra filtrar.';
    await responder(sock, jid, msg, texto);
  }
};
