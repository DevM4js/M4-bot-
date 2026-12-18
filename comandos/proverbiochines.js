// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["A jornada de mil milhas", "“Uma jornada de mil milhas começa com um único passo.”", "Laozi, no Tao Te Ching."], ["Plantar uma árvore", "“A melhor época para plantar uma árvore foi há 20 anos. A segunda melhor é agora.”", "Sobre começar sem esperar perfeição."], ["Água e pedra", "“A água mole em pedra dura tanto bate até que fura.”", "Persistência vence resistência (versão brasileira do provérbio)."], ["Ensinar a pescar", "“Dê um peixe a um homem e ele comerá por um dia; ensine-o a pescar e ele comerá por toda a vida.”", "Autonomia vale mais que ajuda imediata."], ["Não tema crescer devagar", "“Não tenha medo de crescer lentamente; tenha medo apenas de ficar parado.”", "Progresso constante."], ["Melhor acender uma vela", "“É melhor acender uma vela do que amaldiçoar a escuridão.”", "Ação em vez de reclamação."], ["O bambu", "“O bambu que se curva é mais forte que o carvalho que resiste.”", "Flexibilidade como força."], ["Três amigos", "“Quem tem um amigo verdadeiro tem mais do que um tesouro.”", "Valor da amizade leal."], ["Falar e calar", "“Quem sabe não fala; quem fala não sabe.”", "Laozi sobre sabedoria e silêncio."], ["Montanha e homem", "“O homem que move montanhas começa carregando pequenas pedras.”", "Confúcio sobre constância."], ["Livro aberto", "“Um livro é como um jardim que se carrega no bolso.”", "Provérbio árabe popular na China sobre leitura."], ["Não julgue o peixe", "“Não julgue o peixe pela habilidade de subir em árvores.”", "Cada um tem seu talento."], ["Tempestade e raiz", "“A árvore com raízes profundas não teme a tempestade.”", "Base sólida protege."], ["Sorriso", "“Um sorriso custa pouco e vale muito.”", "Gentileza como investimento."], ["Rio e mar", "“O rio atinge seus objetivos porque aprendeu a contornar obstáculos.”", "Adaptação inteligente."], ["Espelho", "“O espelho mostra o rosto; o tempo mostra o coração.”", "Caráter aparece com o tempo."], ["Pedra no caminho", "“Se tropeçar numa pedra, não a culpe: aprenda onde pisar.”", "Responsabilidade pessoal."], ["Céu e esforço", "“O céu ajuda quem se ajuda.”", "Esforço próprio atrai sorte."], ["Semente", "“Não colhe quem não planta, nem planta quem só reclama da terra.”", "Trabalho antes da recompensa."], ["Paciência", "“Com paciência, a folha da amoreira vira seda.”", "Tempo transforma."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'proverbiochines', aliases: ["proverbiocn"], description: 'Sabedoria milenar da China',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '🐉 *PROVÉRBIO CHINÊS*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nUse de novo pra sortear outro provérbio.';
    await responder(sock, jid, msg, texto);
  }
};
