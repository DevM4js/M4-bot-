// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const DIC={"agua": "Wasser", "casa": "Haus", "livro": "Buch", "escola": "Schule", "amigo": "Freund", "amor": "Liebe", "tempo": "Zeit", "dia": "Tag", "noite": "Nacht", "comida": "Essen", "carro": "Auto", "cidade": "Stadt", "pais": "Land", "dinheiro": "Geld", "trabalho": "Arbeit", "familia": "Familie", "crianca": "Kind", "homem": "Mann", "mulher": "Frau", "feliz": "glücklich", "triste": "traurig", "grande": "groß", "pequeno": "klein", "novo": "neu", "velho": "alt", "bom": "gut", "ruim": "schlecht", "rapido": "schnell", "lento": "langsam", "quente": "heiß", "frio": "kalt", "sim": "ja", "nao": "nein", "obrigado": "danke", "ola": "Hallo Auf", "tchau": "Wiedersehen", "sol": "Sonne", "lua": "Mond", "mar": "Meer", "terra": "Erde", "ceu": "Himmel", "flor": "Blume", "arvore": "Baum", "cachorro": "Hund", "gato": "Katze", "peixe": "Fisch", "passaro": "Vogel", "mao": "Hand", "olho": "Auge", "coracao": "Herz", "porta": "Tür", "janela": "Fenster", "mesa": "Tisch", "cadeira": "Stuhl", "cama": "Bett", "roupa": "Kleidung"};
module.exports={name:'dicionariode',aliases:[],description:'Dicionário rápido PT → alemão (palavras comuns)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$dicionariode casa');
const chave=norm(t).trim();
const v=DIC[chave];
if(v) return responder(sock,jid,msg,'📖 *'+t+'* em alemão: *'+v+'*');
return responder(sock,jid,msg,'Não tenho "'+t+'" no dicionário embutido. Tenho palavras comuns tipo: casa, agua, livro, amigo, amor, comida, obrigado, coracao...\nPra frase inteira usa o $tradutor.');
 } };
