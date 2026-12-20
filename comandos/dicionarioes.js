// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const DIC={"agua": "agua", "casa": "casa", "livro": "libro", "escola": "escuela", "amigo": "amigo", "amor": "amor", "tempo": "tiempo", "dia": "día", "noite": "noche", "comida": "comida", "carro": "coche", "cidade": "ciudad", "pais": "país", "dinheiro": "dinero", "trabalho": "trabajo", "familia": "familia", "crianca": "niño", "homem": "hombre", "mulher": "mujer", "feliz": "feliz", "triste": "triste", "grande": "grande", "pequeno": "pequeño", "novo": "nuevo", "velho": "viejo", "bom": "bueno", "ruim": "malo", "rapido": "rápido", "lento": "lento", "quente": "caliente", "frio": "frío", "sim": "sí", "nao": "no", "obrigado": "gracias", "ola": "hola", "tchau": "adiós", "sol": "sol", "lua": "luna", "mar": "mar", "terra": "tierra", "ceu": "cielo", "flor": "flor", "arvore": "árbol", "cachorro": "perro", "gato": "gato", "peixe": "pez", "passaro": "pájaro", "mao": "mano", "olho": "ojo", "coracao": "corazón", "porta": "puerta", "janela": "ventana", "mesa": "mesa", "cadeira": "silla", "cama": "cama", "roupa": "ropa"};
module.exports={name:'dicionarioes',aliases:[],description:'Dicionário rápido PT → espanhol (palavras comuns)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$dicionarioes casa');
const chave=norm(t).trim();
const v=DIC[chave];
if(v) return responder(sock,jid,msg,'📖 *'+t+'* em espanhol: *'+v+'*');
return responder(sock,jid,msg,'Não tenho "'+t+'" no dicionário embutido. Tenho palavras comuns tipo: casa, agua, livro, amigo, amor, comida, obrigado, coracao...\nPra frase inteira usa o $tradutor.');
 } };
