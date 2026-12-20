// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const DIC={"agua": "acqua", "casa": "casa", "livro": "libro", "escola": "scuola", "amigo": "amico", "amor": "amore", "tempo": "tempo", "dia": "giorno", "noite": "notte", "comida": "cibo", "carro": "auto", "cidade": "città", "pais": "paese", "dinheiro": "denaro", "trabalho": "lavoro", "familia": "famiglia", "crianca": "bambino", "homem": "uomo", "mulher": "donna", "feliz": "felice", "triste": "triste", "grande": "grande", "pequeno": "piccolo", "novo": "nuovo", "velho": "vecchio", "bom": "buono", "ruim": "cattivo", "rapido": "veloce", "lento": "lento", "quente": "caldo", "frio": "freddo", "sim": "sì", "nao": "no", "obrigado": "grazie", "ola": "ciao", "tchau": "arrivederci", "sol": "sole", "lua": "luna", "mar": "mare", "terra": "terra", "ceu": "cielo", "flor": "fiore", "arvore": "albero", "cachorro": "cane", "gato": "gatto", "peixe": "pesce", "passaro": "uccello", "mao": "mano", "olho": "occhio", "coracao": "cuore", "porta": "porta", "janela": "finestra", "mesa": "tavolo", "cadeira": "sedia", "cama": "letto", "roupa": "vestiti"};
module.exports={name:'dicionarioit',aliases:[],description:'Dicionário rápido PT → italiano (palavras comuns)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$dicionarioit casa');
const chave=norm(t).trim();
const v=DIC[chave];
if(v) return responder(sock,jid,msg,'📖 *'+t+'* em italiano: *'+v+'*');
return responder(sock,jid,msg,'Não tenho "'+t+'" no dicionário embutido. Tenho palavras comuns tipo: casa, agua, livro, amigo, amor, comida, obrigado, coracao...\nPra frase inteira usa o $tradutor.');
 } };
