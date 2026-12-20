// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const DIC={"agua": "mizu(水)", "casa": "ie(家)", "livro": "hon(本)", "escola": "gakkō(学校)", "amigo": "tomodachi(友達)", "amor": "ai(愛)", "tempo": "jikan(時間)", "dia": "hi(日)", "noite": "yoru(夜)", "comida": "tabemono(食べ物)", "carro": "kuruma(車)", "cidade": "machi(町)", "pais": "kuni(国)", "dinheiro": "okane(お金)", "trabalho": "shigoto(仕事)", "familia": "kazoku(家族)", "crianca": "kodomo(子供)", "homem": "otoko(男)", "mulher": "onna(女)", "feliz": "shiawase(幸せ)", "triste": "kanashii(悲しい)", "grande": "ōkii(大きい)", "pequeno": "chiisai(小さい)", "novo": "atarashii(新しい)", "velho": "furui(古い)", "bom": "yoi(良い)", "ruim": "warui(悪い)", "rapido": "hayai(速い)", "lento": "osoi(遅い)", "quente": "atsui(熱い)", "frio": "samui(寒い)", "sim": "hai(はい)", "nao": "iie(いいえ)", "obrigado": "arigatō(ありがとう)", "ola": "konnichiwa(こんにちは)", "tchau": "sayōnara(さようなら)", "sol": "taiyō(太陽)", "lua": "tsuki(月)", "mar": "umi(海)", "terra": "tsuchi(土)", "ceu": "sora(空)", "flor": "hana(花)", "arvore": "ki(木)", "cachorro": "inu(犬)", "gato": "neko(猫)", "peixe": "sakana(魚)", "passaro": "tori(鳥)", "mao": "te(手)", "olho": "me(目)", "coracao": "kokoro(心)", "porta": "doa(ドア)", "janela": "mado(窓)", "mesa": "tēburu(テーブル)", "cadeira": "isu(椅子)", "cama": "beddo(ベッド)", "roupa": "fuku(服)"};
module.exports={name:'dicionarioja',aliases:[],description:'Dicionário rápido PT → japonês (palavras comuns)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$dicionarioja casa');
const chave=norm(t).trim();
const v=DIC[chave];
if(v) return responder(sock,jid,msg,'📖 *'+t+'* em japonês: *'+v+'*');
return responder(sock,jid,msg,'Não tenho "'+t+'" no dicionário embutido. Tenho palavras comuns tipo: casa, agua, livro, amigo, amor, comida, obrigado, coracao...\nPra frase inteira usa o $tradutor.');
 } };
