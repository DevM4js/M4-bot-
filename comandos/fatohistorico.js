// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["01/01/1808", "Abertura dos portos do Brasil", "Dom João VI abre o Brasil ao comércio mundial."], ["21/04/1792", "Morte de Tiradentes", "Mártir da Inconfidência Mineira, feriado nacional."], ["22/04/1500", "Chegada de Cabral ao Brasil", "Portugueses avistam a costa baiana."], ["13/05/1888", "Abolição da escravatura no Brasil", "Lei Áurea assinada pela Princesa Isabel."], ["20/07/1969", "Homem pisa na Lua", "Apollo 11: Neil Armstrong e Buzz Aldrin."], ["07/09/1822", "Independência do Brasil", "Grito do Ipiranga de Dom Pedro I."], ["15/11/1889", "Proclamação da República", "Marechal Deodoro derruba a monarquia."], ["01/09/1939", "Início da Segunda Guerra Mundial", "Alemanha invade a Polônia."], ["09/11/1989", "Queda do Muro de Berlim", "Fim simbólico da Guerra Fria."], ["11/09/2001", "Ataques às Torres Gêmeas", "Atentados nos Estados Unidos."], ["12/10/1492", "Colombo chega às Américas", "Início da colonização europeia do continente."], ["14/07/1789", "Queda da Bastilha", "Marco da Revolução Francesa."], ["04/07/1776", "Independência dos EUA", "Declaração assinada em Filadélfia."], ["17/12/1903", "Primeiro voo dos irmãos Wright", "Voo motorizado controlado nos EUA."], ["23/10/1906", "Santos Dumont voa o 14-Bis", "Primeiro voo público homologado em Paris."], ["25/12/1991", "Fim da União Soviética", "Gorbachev renuncia e a URSS se dissolve."], ["28/06/1914", "Assassinato de Francisco Ferdinando", "Estopim da Primeira Guerra Mundial."], ["06/08/1945", "Bomba atômica em Hiroshima", "Primeiro uso de arma nuclear em guerra."], ["02/09/1945", "Fim da Segunda Guerra Mundial", "Japão assina a rendição."], ["15/03/44 a.C.", "Assassinato de Júlio César", "Idos de março em Roma."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'fatohistorico', aliases: ["nestedianahistoria"], description: 'Fato histórico desta data',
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
    const texto = '📜 *NESTE DIA NA HISTÓRIA*\n━━━━━━━━━━━━━━━'+avisoData+'\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nTabela com datas marcantes da história.';
    await responder(sock, jid, msg, texto);
  }
};
