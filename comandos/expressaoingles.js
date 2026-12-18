// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["How's it going?", "RÁUS it GÔU-ing", "Como vão as coisas?", "Resposta comum: Pretty good! (Muito bem!)"], ["Long time no see", "LÓNG táim nôu SÍ", "Há quanto tempo!", "Usado ao rever alguém depois de muito tempo."], ["By the way", "bái dâ UÊI", "A propósito", "By the way, I loved your photo. = A propósito, amei sua foto."], ["Never mind", "NÉ-ver máind", "Deixa pra lá / não importa", "Never mind, I'll do it. = Deixa, eu faço."], ["Take care", "têik KÉR", "Se cuida", "Despedida carinhosa: Take care!"], ["Good luck", "gud LÂK", "Boa sorte", "Good luck on your test! = Boa sorte na prova!"], ["Of course", "óv KÓRS", "Claro, com certeza", "Of course you can! = Claro que você pode!"], ["As soon as possible", "és SÚN és PÓ-si-bol", "O mais rápido possível", "Abreviação famosa: ASAP."], ["Right away", "ráit a-UÊI", "Imediatamente, já já", "I'll do it right away. = Faço isso já."], ["Kind of", "káind óv", "Meio que, mais ou menos", "I'm kind of tired. = Estou meio cansado."], ["A lot of", "a LÓT óv", "Muito(s), um monte de", "I have a lot of work. = Tenho muito trabalho."], ["At least", "ét LÍST", "Pelo menos", "At least we tried. = Pelo menos tentamos."], ["In fact", "in FÉKT", "Na verdade, de fato", "In fact, I agree. = Na verdade, eu concordo."], ["For example", "fór eg-ZÉM-pol", "Por exemplo", "Abreviação: e.g."], ["I mean", "ái MÍN", "Quer dizer, tipo assim", "Preenche a fala, como nosso 'tipo'."], ["You know", "iú NÔU", "Sabe? / né?", "Muito usado em conversa informal."], ["Sounds good", "SÁUNDS gud", "Parece bom / combinado", "Resposta perfeita a um convite."], ["No worries", "nôu UÂ-ris", "Sem problema, relaxa", "Resposta a um pedido de desculpas."], ["What's up?", "uóts ÂP", "E aí? / O que manda?", "Cumprimento bem informal."], ["See you later", "SÍ iú LÊI-ter", "Até mais tarde / até logo", "Abreviação nas mensagens: cul8r."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'expressaoingles', aliases: ["fraseingles"], description: 'Expressão útil do dia a dia em inglês',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '💬 *EXPRESSÃO EM INGLÊS*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nUse de novo pra sortear outra expressão.';
    await responder(sock, jid, msg, texto);
  }
};
