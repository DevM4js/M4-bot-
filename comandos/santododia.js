// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["01/01", "Santa Maria, Mãe de Deus", "Festa mariana que abre o ano."], ["06/01", "Santos Reis (Epifania)", "Visita dos magos ao Menino Jesus."], ["20/01", "São Sebastião", "Mártir, padroeiro contra pestes; feriado no Rio."], ["25/01", "Conversão de São Paulo", "Aniversário da cidade de São Paulo."], ["02/02", "Nossa Senhora dos Navegantes / Iemanjá (sincretismo)", "Festa forte no litoral brasileiro."], ["14/02", "São Valentim", "Padroeiro dos namorados no hemisfério norte."], ["19/03", "São José", "Pai adotivo de Jesus, padroeiro dos trabalhadores."], ["23/04", "São Jorge", "Guerreiro, muito celebrado no Rio de Janeiro."], ["13/05", "Nossa Senhora de Fátima", "Aparições em Portugal em 1917."], ["13/06", "Santo Antônio", "Padroeiro dos namorados e das festas juninas."], ["24/06", "São João Batista", "Festa junina mais tradicional do Brasil."], ["29/06", "São Pedro e São Paulo", "Pilares da Igreja católica."], ["16/07", "Nossa Senhora do Carmo", "Devoção carmelita antiga."], ["26/07", "Sant'Ana e São Joaquim", "Avós de Jesus, dia dos avós."], ["15/08", "Assunção de Maria", "Feriado em várias cidades brasileiras."], ["28/08", "Santo Agostinho", "Filósofo e teólogo da Igreja."], ["07/09", "Independência do Brasil (não é santo)", "Dia da Pátria."], ["04/10", "São Francisco de Assis", "Padroeiro dos animais e da natureza."], ["12/10", "Nossa Senhora Aparecida", "Padroeira do Brasil, feriado nacional."], ["01/11", "Todos os Santos", "Celebração de todos os santos."], ["02/11", "Finados", "Dia de lembrar os falecidos."], ["22/11", "Santa Cecília", "Padroeira dos músicos."], ["08/12", "Imaculada Conceição", "Feriado em várias capitais."], ["13/12", "Santa Luzia", "Padroeira da visão."], ["25/12", "Natal — Nascimento de Jesus", "Maior festa cristã do ano."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'santododia', aliases: ["santododia2"], description: 'Santo católico celebrado hoje',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    const hoje=new Date(); const dd=String(hoje.getDate()).padStart(2,'0')+'/'+String(hoje.getMonth()+1).padStart(2,'0');
    const doDia=ITENS.filter(it=>it[0].startsWith(dd));
    if(doDia.length && !busca) lista=doDia;
    const avisoData=(!busca&&!doDia.length)?'\n\n📌 Sem registro exato pra hoje ('+dd+') na tabela — vai uma curiosidade de outra data:':'';
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '⛪ *SANTO DO DIA*\n━━━━━━━━━━━━━━━'+avisoData+'\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nBaseado no calendário católico tradicional.';
    await responder(sock, jid, msg, texto);
  }
};
