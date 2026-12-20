// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const CAP={"acre": "Rio Branco (AC)", "alagoas": "Maceió (AL)", "amapa": "Macapá (AP)", "amazonas": "Manaus (AM)", "bahia": "Salvador (BA)", "ceara": "Fortaleza (CE)", "distrito federal": "Brasília (DF)", "espirito santo": "Vitória (ES)", "goias": "Goiânia (GO)", "maranhao": "São Luís (MA)", "mato grosso": "Cuiabá (MT)", "mato grosso do sul": "Campo Grande (MS)", "minas gerais": "Belo Horizonte (MG)", "para": "Belém (PA)", "paraiba": "João Pessoa (PB)", "parana": "Curitiba (PR)", "pernambuco": "Recife (PE)", "piaui": "Teresina (PI)", "rio de janeiro": "Rio de Janeiro (RJ)", "rio grande do norte": "Natal (RN)", "rio grande do sul": "Porto Alegre (RS)", "rondonia": "Porto Velho (RO)", "roraima": "Boa Vista (RR)", "santa catarina": "Florianópolis (SC)", "sao paulo": "São Paulo (SP)", "sergipe": "Aracaju (SE)", "tocantins": "Palmas (TO)"};
const SIG={"ac": "acre", "al": "alagoas", "ap": "amapa", "am": "amazonas", "ba": "bahia", "ce": "ceara", "df": "distrito federal", "es": "espirito santo", "go": "goias", "ma": "maranhao", "mt": "mato grosso", "ms": "mato grosso do sul", "mg": "minas gerais", "pa": "para", "pb": "paraiba", "pr": "parana", "pe": "pernambuco", "pi": "piaui", "rj": "rio de janeiro", "rn": "rio grande do norte", "rs": "rio grande do sul", "ro": "rondonia", "rr": "roraima", "sc": "santa catarina", "sp": "sao paulo", "se": "sergipe", "to": "tocantins"};
module.exports={name:'capitaisbrasil',aliases:[],description:'Capital de um estado brasileiro (ou estado pela sigla)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'🇧🇷 *CAPITAIS DO BRASIL*\n📌 Ex.: $capitaisbrasil bahia\nOu pela sigla: $capitaisbrasil BA');
const busca=norm(t).trim(); const estado=CAP[busca]?busca:SIG[busca];
if(!estado) return responder(sock,jid,msg,'Não achei esse estado. Tenta o nome completo (ex.: minas gerais) ou a sigla (MG).');
return responder(sock,jid,msg,'🇧🇷 A capital de *'+estado.replace(/\b\w/g,c=>c.toUpperCase())+'* é *'+CAP[estado]+'*.');
 } };
