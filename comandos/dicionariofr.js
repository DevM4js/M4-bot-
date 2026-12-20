// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const DIC={"agua": "eau", "casa": "maison", "livro": "livre", "escola": "école", "amigo": "ami", "amor": "amour", "tempo": "temps", "dia": "jour", "noite": "nuit", "comida": "nourriture", "carro": "voiture", "cidade": "ville", "pais": "pays", "dinheiro": "argent", "trabalho": "travail", "familia": "famille", "crianca": "enfant", "homem": "homme", "mulher": "femme", "feliz": "heureux", "triste": "triste", "grande": "grand", "pequeno": "petit", "novo": "nouveau", "velho": "vieux", "bom": "bon", "ruim": "mauvais", "rapido": "rapide", "lento": "lent", "quente": "chaud", "frio": "froid", "sim": "oui", "nao": "non", "obrigado": "merci", "ola": "bonjour au", "tchau": "revoir", "sol": "soleil", "lua": "lune", "mar": "mer", "terra": "terre", "ceu": "ciel", "flor": "fleur", "arvore": "arbre", "cachorro": "chien", "gato": "chat", "peixe": "poisson", "passaro": "oiseau", "mao": "main", "olho": "œil", "coracao": "cœur", "porta": "porte", "janela": "fenêtre", "mesa": "table", "cadeira": "chaise", "cama": "lit", "roupa": "vêtements"};
module.exports={name:'dicionariofr',aliases:[],description:'Dicionário rápido PT → francês (palavras comuns)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$dicionariofr casa');
const chave=norm(t).trim();
const v=DIC[chave];
if(v) return responder(sock,jid,msg,'📖 *'+t+'* em francês: *'+v+'*');
return responder(sock,jid,msg,'Não tenho "'+t+'" no dicionário embutido. Tenho palavras comuns tipo: casa, agua, livro, amigo, amor, comida, obrigado, coracao...\nPra frase inteira usa o $tradutor.');
 } };
