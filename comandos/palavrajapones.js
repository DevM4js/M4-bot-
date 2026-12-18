// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ITENS = [["ありがとう (arigatou)", "a-ri-ga-TÔ", "Obrigado(a)", "Arigatou gozaimasu = Muito obrigado (formal)."], ["こんにちは (konnichiwa)", "kon-ni-TCHI-ua", "Olá / boa tarde", "Konnichiwa, genki desu ka? = Olá, como você está?"], ["友達 (tomodachi)", "to-mo-DA-tchi", "Amigo", "Kare wa watashi no tomodachi desu. = Ele é meu amigo."], ["夢 (yume)", "iu-ME", "Sonho", "Watashi no yume wa... = Meu sonho é..."], ["桜 (sakura)", "SA-ku-ra", "Flor de cerejeira", "Sakura ga saita. = As cerejeiras floresceram."], ["猫 (neko)", "NE-ko", "Gato", "Neko ga suki desu. = Eu gosto de gatos."], ["水 (mizu)", "MI-zu", "Água", "Mizu wo kudasai. = Água, por favor."], ["本 (hon)", "HON", "Livro", "Hon wo yomu. = Ler um livro."], ["学校 (gakkou)", "GA-kô", "Escola", "Gakkou e ikimasu. = Vou para a escola."], ["食べ物 (tabemono)", "ta-BE-mo-no", "Comida", "Tabemono ga oishii. = A comida está deliciosa."], ["心 (kokoro)", "KO-ko-ro", "Coração / mente", "Kokoro kara arigatou. = Obrigado de coração."], ["力 (chikara)", "TCHI-ka-ra", "Força, poder", "Chikara wo awaseru. = Unir forças."], ["空 (sora)", "SO-ra", "Céu", "Sora ga aoi. = O céu está azul."], ["海 (umi)", "U-mi", "Mar", "Umi e ikitai. = Quero ir ao mar."], ["愛 (ai)", "AI", "Amor", "Ai shiteru. = Eu te amo."], ["頑張って (ganbatte)", "gan-BA-tê", "Força! / Dê o seu melhor", "Ganbatte kudasai! = Boa sorte, esforce-se!"], ["すごい (sugoi)", "su-GOI", "Incrível!", "Sugoi ne! = Que incrível, né?"], ["かわいい (kawaii)", "ka-ua-Í", "Fofo, bonitinho", "Kawaii neko! = Que gato fofo!"], ["おいしい (oishii)", "oi-XÍ", "Delicioso", "Oishii desu! = Está delicioso!"], ["明日 (ashita)", "A-xi-ta", "Amanhã", "Ashita aimashou. = Vamos nos ver amanhã."]];
let ultimo = -1;
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function sortear(lista){
  if(lista.length===1) return lista[0];
  let i; do{ i=Math.floor(Math.random()*lista.length); }while(ITENS.indexOf(lista[i])===ultimo);
  ultimo=ITENS.indexOf(lista[i]); return lista[i];
}
module.exports = {
  name: 'palavrajapones', aliases: ["palavraja"], description: 'Palavra em japonês com leitura e exemplo',
  async run(sock, msg, args){
    const jid = msg.key.remoteJid;
    const busca = norm((args||[]).join(' ').trim());
    let lista = ITENS;
    
    if(busca){
      const achados = ITENS.filter(it=>norm(it.join(' ')).includes(busca));
      if(achados.length) lista = achados;
    }
    const it = sortear(lista);
    const texto = '🇯🇵 *PALAVRA EM JAPONÊS*\n━━━━━━━━━━━━━━━\n\n*'+it[0]+'*\n'+it[1]+(it[2]?'\n\n💡 '+it[2]:'')+'\n\n━━━━━━━━━━━━━━━\nUse de novo pra sortear outra palavra (sem repetir).';
    await responder(sock, jid, msg, texto);
  }
};
