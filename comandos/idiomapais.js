// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["Brasil", "Português", "Único país das Américas com português oficial."], ["Canadá", "Inglês e francês", "Dois idiomas oficiais; Quebec é francófono."], ["Suíça", "Alemão, francês, italiano e romanche", "Quatro idiomas nacionais."], ["Bélgica", "Holandês, francês e alemão", "Três comunidades linguísticas."], ["Paraguai", "Espanhol e guarani", "Guarani é falado pela maioria da população."], ["Bolívia", "Espanhol + 36 idiomas indígenas", "Um dos países com mais idiomas oficiais."], ["Índia", "Hindi e inglês (oficiais da União)", "Centenas de línguas regionais."], ["África do Sul", "12 idiomas oficiais (incl. língua de sinais)", "Um dos recordistas mundiais."], ["Japão", "Japonês", "Sem idioma oficial por lei, mas japonês é o padrão."], ["Coreia do Sul", "Coreano", "Língua de sinais coreana também é oficial."], ["China", "Mandarim (putonghua)", "Dialetos como cantonês são muito falados."], ["Rússia", "Russo", "Repúblicas internas têm idiomas próprios."], ["Egito", "Árabe", "Dialeto egípcio é muito entendido no mundo árabe."], ["Turquia", "Turco", "Escrito com alfabeto latino desde 1928."], ["Irã", "Persa (farsi)", "Escrito com alfabeto persa."], ["Tailândia", "Tailandês", "Idioma tonal com 5 tons."], ["Vietnã", "Vietnamita", "Escrito com alfabeto latino adaptado."], ["Filipinas", "Filipino e inglês", "Inglês é muito usado em negócios e ensino."], ["Nigéria", "Inglês (oficial)", "Mais de 500 línguas locais, como iorubá e hauçá."], ["Quênia", "Inglês e suaíli", "Súaíli é a língua franca do leste africano."], ["Marrocos", "Árabe e amazigh (berbere)", "Francês também é muito usado."], ["Peru", "Espanhol, quéchua e aimará", "Quéchua é língua dos incas."], ["Nova Zelândia", "Inglês, maori e língua de sinais", "Maori ganhou status oficial em 1987."], ["Irlanda", "Irlandês e inglês", "Irlandês é o primeiro idioma oficial."], ["Finlândia", "Finlandês e sueco", "Dois idiomas nacionais."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'idiomapais', aliases: ["linguapais"], description: 'Idioma oficial de países',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '🌍 *IDIOMA DO PAÍS*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nManda $idiomapais canada pra buscar.';
    await responder(sock, jid, msg, texto);
  }
};
