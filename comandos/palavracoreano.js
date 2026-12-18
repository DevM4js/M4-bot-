// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["감사합니다 (gamsahamnida)", "gam-sa-HAM-ni-da", "Obrigado(a) formal", "Gamsahamnida! = Muito obrigado!"], ["안녕하세요 (annyeonghaseyo)", "an-niong-ha-SE-io", "Olá formal", "Annyeonghaseyo! = Olá!"], ["사랑 (sarang)", "SA-rang", "Amor", "Saranghae = Eu te amo."], ["친구 (chingu)", "TCHIN-gu", "Amigo", "Chingu-ya! = Ei, amigo!"], ["꿈 (kkum)", "KUM", "Sonho", "Nae kkum-eun... = Meu sonho é..."], ["행복 (haengbok)", "HENG-bok", "Felicidade", "Haengbokhaseyo = Seja feliz."], ["물 (mul)", "MUL", "Água", "Mul juseyo = Água, por favor."], ["책 (chaek)", "TCHÉK", "Livro", "Chaek-eul ilgeoyo = Estou lendo um livro."], ["학교 (hakgyo)", "HAK-gio", "Escola", "Hakgyo-e gayo = Vou para a escola."], ["음식 (eumsik)", "UM-xik", "Comida", "Eumsik-i masisseoyo = A comida está gostosa."], ["마음 (maeum)", "ME-um", "Coração / mente", "Maeum-euro = De coração."], ["하늘 (haneul)", "HA-nul", "Céu", "Haneul-i yeppeoyo = O céu está bonito."], ["바다 (bada)", "BA-da", "Mar", "Bada-e gago sipeoyo = Quero ir ao mar."], ["고양이 (goyangi)", "go-IAN-gui", "Gato", "Goyangi-ga gwiyeowoyo = O gato é fofo."], ["대박 (daebak)", "DE-bak", "Incrível! / Sucesso", "Daebak! = Que incrível!"], ["화이팅 (hwaiting)", "HUA-i-ting", "Força! Vai lá!", "Hwaiting! = Boa sorte, você consegue!"], ["맛있어요 (masisseoyo)", "ma-XI-ssô-io", "Está delicioso", "Jeongmal masisseoyo! = Está muito gostoso!"], ["내일 (naeil)", "NE-il", "Amanhã", "Naeil bwayo = Até amanhã."], ["집 (jip)", "DJIP", "Casa", "Jip-e gayo = Vou para casa."], ["시간 (sigan)", "XI-gan", "Tempo", "Sigan-i eopseoyo = Não tenho tempo."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'palavracoreano', aliases: ["palavrako"], description: 'Palavra em coreano com leitura e exemplo',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '🇰🇷 *PALAVRA EM COREANO*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nUse de novo pra sortear outra palavra (sem repetir).';
    await responder(sock, jid, msg, texto);
  }
};
