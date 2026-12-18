// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["Pelé", "“O sucesso não é acidente: é trabalho duro, perseverança e aprendizado.”", "Filosofia do Rei do Futebol."], ["Romário", "“Quando eu nasci, Deus apontou pra mim e disse: esse é o cara.”", "Autoconfiança do Baixinho."], ["Zagallo", "“Vocês vão ter que me engolir!”", "Desabafo após o título da Copa América de 1997."], ["Galvão Bueno", "“É tetra! É tetra! É tetra!”", "Narração do título mundial de 1994 nos pênaltis."], ["Marta", "“Chorem no começo para sorrir no fim.”", "Discurso da Rainha para as meninas após a Copa de 2019."], ["Ronaldinho Gaúcho", "“Eu não jogo para ser o melhor, jogo para ser feliz.”", "Espírito leve do Bruxo."], ["Neymar", "“Ousadia e alegria.”", "Lema que marcou a era Santos."], ["Maradona", "“A mão de Deus.”", "Gol polêmico contra a Inglaterra na Copa de 1986."], ["Johan Cruyff", "“Jogar futebol é simples, mas jogar futebol simples é o mais difícil.”", "Filosofia do futebol total."], ["Alex Ferguson", "“O futebol, que diabos.” (Football, bloody hell)", "Reação ao título europeu de 1999 nos acréscimos."], ["José Mourinho", "“Eu sou o especial.” (I am the Special One)", "Apresentação no Chelsea em 2004."], ["Telê Santana", "“Futebol se joga com a bola no chão e inteligência.”", "Estilo do Mestre Telê."], ["Zico", "“Quem não faz, leva.”", "Sabedoria popular repetida pelo Galinho."], ["Sócrates", "“Ganhar ou perder, mas sempre com democracia.”", "Bandeira da Democracia Corinthiana."], ["Didi", "“Treino é treino, jogo é jogo.”", "Frase atribuída ao inventor da folha seca."], ["Bill Shankly", "“Futebol não é questão de vida ou morte: é muito mais importante que isso.”", "Paixão do técnico do Liverpool."], ["Ronaldo Fenômeno", "“Eu não sou o melhor, sou apenas diferente.”", "Humildade do Fenômeno."], ["Cristiano Ronaldo", "“O talento sem trabalho não é nada.”", "Disciplina do CR7."], ["Messi", "“Eu prefiro ganhar títulos com o time a prêmios individuais.”", "Prioridade do argentino."], ["Tite", "“É preciso ter equilíbrio emocional.”", "Mantra do treinador em coletivas."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'frasefutebol', aliases: ["futebolfrase"], description: 'Frase histórica do futebol',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '⚽ *FRASE DO FUTEBOL*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nManda $frasefutebol pelé pra filtrar.';
    await responder(sock, jid, msg, texto);
  }
};
