// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["É cilada, Bino!", "Frase eternizada pelo personagem Pedro em Carga Pesada.", "Uso: quando algo parece bom demais pra ser verdade."], ["Que deselegante!", "Bordão da Sandra Annenberg no Jornal Hoje ao reagir a uma notícia.", "Uso: reprovar algo com classe e ironia."], ["Senta lá, Cláudia", "Frase da Xuxa para uma criança da plateia que virou meme nacional.", "Uso: pedir pra alguém se acalmar e esperar a vez."], ["Isso é muito Black Mirror", "Referência à série de tecnologia e futuro sombrio.", "Uso: quando a realidade parece ficção científica."], ["Confia", "Resposta curta e irônica das redes sociais.", "Uso: quando ninguém confia de verdade, mas todo mundo finge."], ["Aí você me quebra", "Reação clássica a uma notícia ruim ou pedido impossível.", "Uso: expressar frustração com humor."], ["Entendi foi nada", "Frase do meme do menino confuso em entrevista.", "Uso: quando a explicação complicou mais ainda."], ["Tô passada, chocada", "Expressão popularizada nas redes para espanto total.", "Uso: reagir a fofoca forte."], ["Menos, bem menos", "Pedido irônico para diminuir a empolgação alheia.", "Uso: quando alguém exagera na comemoração."], ["E o Pix, nada ainda?", "Meme brasileiro sobre esperar dinheiro cair na conta.", "Uso: cobrar com humor."], ["Corta pra mim", "Pedido de câmera de TV que virou reação de vergonha alheia.", "Uso: encerrar um assunto constrangedor."], ["Isso aqui tá bom demais", "Frase de comemoração exagerada em vídeos virais.", "Uso: celebrar qualquer vitória pequena."], ["Segura esse forninho", "Referência ao meme da Giovanna, que derrubou o forninho.", "Uso: quando alguém está prestes a perder o controle."], ["Vou fingir que não vi", "Reação clássica a mensagem comprometedora no grupo.", "Uso: escapar de polêmica com elegância."], ["Que tiro foi esse?", "Frase da música de Jojo Maronttinni que virou meme em 2018.", "Uso: reagir a algo inesperado e impactante."], ["Pisa menos", "Elogio em forma de pedido: a pessoa arrasou demais.", "Uso: elogiar foto, look ou conquista."], ["A gata tá on", "Expressão para quem está ativa, bonita e presente nas redes.", "Uso: elogio rápido no grupo."], ["Debochada", "Rótulo carinhoso para quem responde com ironia afiada.", "Uso: comentar uma resposta atravessada."], ["Cancelei", "Brincadeira com a cultura do cancelamento nas redes.", "Uso: reprovar algo de forma exagerada e cômica."], ["Foi de arrasta pra cima", "Gíria bem-humorada para dizer que algo acabou ou quebrou.", "Uso: celular, plano ou relacionamento que morreu."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'memefrase', aliases: ["frasememe"], description: 'Frase clássica de meme brasileiro',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '😂 *FRASE DE MEME*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nUse de novo pra sortear outra (sem repetir em sequência).';
    await responder(sock, jid, msg, texto);
  }
};
