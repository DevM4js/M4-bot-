// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const DIC={"agua": "water", "casa": "house", "livro": "book", "escola": "school", "amigo": "friend", "amor": "love", "tempo": "time", "dia": "day", "noite": "night", "comida": "food", "carro": "car", "cidade": "city", "pais": "country", "dinheiro": "money", "trabalho": "work", "familia": "family", "crianca": "child", "homem": "man", "mulher": "woman", "feliz": "happy", "triste": "sad", "grande": "big", "pequeno": "small", "novo": "new", "velho": "old", "bom": "good", "ruim": "bad", "rapido": "fast", "lento": "slow", "quente": "hot", "frio": "cold", "sim": "yes", "nao": "no thank", "obrigado": "you", "ola": "hello", "tchau": "goodbye", "sol": "sun", "lua": "moon", "mar": "sea", "terra": "earth", "ceu": "sky", "flor": "flower", "arvore": "tree", "cachorro": "dog", "gato": "cat", "peixe": "fish", "passaro": "bird", "mao": "hand", "olho": "eye", "coracao": "heart", "porta": "door", "janela": "window", "mesa": "table", "cadeira": "chair", "cama": "bed", "roupa": "clothes"};
module.exports={name:'dicionarioen',aliases:[],description:'Dicionário rápido PT → inglês (palavras comuns)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$dicionarioen casa');
const chave=norm(t).trim();
const v=DIC[chave];
if(v) return responder(sock,jid,msg,'📖 *'+t+'* em inglês: *'+v+'*');
return responder(sock,jid,msg,'Não tenho "'+t+'" no dicionário embutido. Tenho palavras comuns tipo: casa, agua, livro, amigo, amor, comida, obrigado, coracao...\nPra frase inteira usa o $tradutor.');
 } };
