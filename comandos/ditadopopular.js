// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["Água mole em pedra dura", "Tanto bate até que fura.", "Persistência vence qualquer resistência."], ["Quem não arrisca", "Não petisca.", "Sem risco, não há recompensa."], ["Cavalo dado", "Não se olham os dentes.", "Não critique presente recebido."], ["De grão em grão", "A galinha enche o papo.", "Pequenas economias somam muito."], ["Quem canta", "Seus males espanta.", "Música afasta a tristeza."], ["Casa de ferreiro", "Espeto de pau.", "Quem faz para os outros, descuida do próprio."], ["Devagar se vai ao longe", "Pressa nem sempre chega primeiro.", "Constância vence velocidade."], ["Quem semeia vento", "Colhe tempestade.", "Ações ruins trazem consequências ruins."], ["Mais vale um pássaro na mão", "Do que dois voando.", "Valorize o certo, não o incerto."], ["Filho de peixe", "Peixinho é.", "Filhos herdam traços dos pais."], ["Quem tudo quer", "Tudo perde.", "Ganância leva à perda total."], ["A pressa é inimiga da perfeição", "Fazer correndo gera erro.", "Capriche sem afobação."], ["Quem ri por último", "Ri melhor.", "A vitória final é a que conta."], ["Não deixe para amanhã", "O que pode fazer hoje.", "Procrastinação é armadilha."], ["Quem tem boca vai a Roma", "Perguntando se chega a qualquer lugar.", "Não tenha vergonha de pedir informação."], ["Cada macaco no seu galho", "Cada um no seu lugar/função.", "Não invada o espaço alheio."], ["Quem não deve", "Não teme.", "Quem está certo não tem medo de cobrança."], ["O barato sai caro", "Economizar demais gera prejuízo.", "Qualidade compensa."], ["Em boca fechada", "Não entra mosca.", "Silêncio evita problema."], ["Quem espera", "Alcança.", "Paciência traz resultado."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'ditadopopular', aliases: ["ditadosbr"], description: 'Ditado brasileiro com significado',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '🗣️ *DITADO POPULAR*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nUse de novo pra sortear outro ditado.';
    await responder(sock, jid, msg, texto);
  }
};
