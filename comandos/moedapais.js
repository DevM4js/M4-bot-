// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["Brasil", "Real (BRL) — símbolo R$", "Adotado em 1994 no Plano Real."], ["Estados Unidos", "Dólar americano (USD) — símbolo $", "Moeda mais usada no comércio mundial."], ["Japão", "Iene (JPY) — símbolo ¥", "Uma das moedas mais negociadas do mundo."], ["Reino Unido", "Libra esterlina (GBP) — símbolo £", "Uma das moedas mais antigas ainda em uso."], ["Alemanha / França / Itália / Espanha", "Euro (EUR) — símbolo €", "Usado por 20+ países da zona do euro."], ["Argentina", "Peso argentino (ARS) — símbolo $", "Moeda com histórico de inflação alta."], ["China", "Yuan / Renminbi (CNY) — símbolo ¥", "Moeda da segunda maior economia do mundo."], ["Índia", "Rupia indiana (INR) — símbolo ₹", "Símbolo criado em 2010."], ["Canadá", "Dólar canadense (CAD)", "Apelidado de 'loonie' pela moeda de 1 dólar."], ["Austrália", "Dólar australiano (AUD)", "Notas de polímero, resistentes à água."], ["México", "Peso mexicano (MXN)", "Uma das moedas mais negociadas da América Latina."], ["Coreia do Sul", "Won (KRW) — símbolo ₩", "Notas trazem figuras históricas coreanas."], ["Suíça", "Franco suíço (CHF)", "Considerado moeda de refúgio seguro."], ["Rússia", "Rublo (RUB) — símbolo ₽", "Moeda russa desde séculos."], ["África do Sul", "Rand (ZAR)", "Nome vem da região de Witwatersrand."], ["Portugal", "Euro (EUR) — símbolo €", "Antes era o escudo português."], ["Chile", "Peso chileno (CLP)", "Uma das economias mais estáveis da região."], ["Peru", "Sol (PEN) — símbolo S/", "Nome homenageia o deus sol inca."], ["Colômbia", "Peso colombiano (COP)", "Notas coloridas com fauna local."], ["Turquia", "Lira turca (TRY) — símbolo ₺", "Símbolo criado em 2012."], ["Egito", "Libra egípcia (EGP)", "Moeda do país das pirâmides."], ["Noruega", "Coroa norueguesa (NOK)", "País rico em petróleo."], ["Suécia", "Coroa sueca (SEK)", "Suécia caminha para ser quase sem dinheiro físico."], ["Nova Zelândia", "Dólar neozelandês (NZD)", "Notas trazem aves nativas como o kiwi."], ["Paraguai", "Guarani (PYG)", "Nome do povo indígena guarani."], ["Uruguai", "Peso uruguaio (UYU)", "Moeda do vizinho do sul."], ["Bolívia", "Boliviano (BOB)", "Nome homenageia Simón Bolívar."], ["Venezuela", "Bolívar (VES)", "Moeda que passou por redenominações."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'moedapais', aliases: ["moedasdopais"], description: 'Moeda oficial de países do mundo',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '💱 *MOEDA DO PAÍS*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nManda $moedapais japao pra buscar um país.';
    await responder(sock, jid, msg, texto);
  }
};
