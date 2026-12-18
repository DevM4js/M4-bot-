// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CIDADES={'sao paulo':['São Paulo','America/Sao_Paulo'],'brasilia':['Brasília','America/Sao_Paulo'],'rio de janeiro':['Rio de Janeiro','America/Sao_Paulo'],'salvador':['Salvador','America/Bahia'],'fortaleza':['Fortaleza','America/Fortaleza'],'recife':['Recife','America/Recife'],'manaus':['Manaus','America/Manaus'],'belem':['Belém','America/Belem'],'porto alegre':['Porto Alegre','America/Sao_Paulo'],'curitiba':['Curitiba','America/Sao_Paulo'],'belo horizonte':['Belo Horizonte','America/Sao_Paulo'],'goiania':['Goiânia','America/Sao_Paulo'],'cuiaba':['Cuiabá','America/Cuiaba'],'campo grande':['Campo Grande','America/Campo_Grande'],'rio branco':['Rio Branco','America/Rio_Branco'],'fernando de noronha':['Fernando de Noronha','America/Noronha'],'lisboa':['Lisboa','Europe/Lisbon'],'porto':['Porto (Portugal)','Europe/Lisbon'],'madrid':['Madri','Europe/Madrid'],'paris':['Paris','Europe/Paris'],'londres':['Londres','Europe/London'],'berlim':['Berlim','Europe/Berlin'],'roma':['Roma','Europe/Rome'],'nova york':['Nova York','America/New_York'],'miami':['Miami','America/New_York'],'orlando':['Orlando','America/New_York'],'los angeles':['Los Angeles','America/Los_Angeles'],'chicago':['Chicago','America/Chicago'],'toronto':['Toronto','America/Toronto'],'cidade do mexico':['Cidade do México','America/Mexico_City'],'buenos aires':['Buenos Aires','America/Argentina/Buenos_Aires'],'santiago':['Santiago (Chile)','America/Santiago'],'lima':['Lima','America/Lima'],'bogota':['Bogotá','America/Bogota'],'toquio':['Tóquio','Asia/Tokyo'],'seul':['Seul','Asia/Seoul'],'pequim':['Pequim','Asia/Shanghai'],'xangai':['Xangai','Asia/Shanghai'],'dubai':['Dubai','Asia/Dubai'],'moscou':['Moscou','Europe/Moscow'],'sydney':['Sydney','Australia/Sydney'],'auckland':['Auckland','Pacific/Auckland'],'cairo':['Cairo','Africa/Cairo'],'joanesburgo':['Joanesburgo','Africa/Johannesburg']};
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();}
function hora(tz){return new Intl.DateTimeFormat('pt-BR',{timeZone:tz,hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit',weekday:'long'}).format(new Date());}
function offset(tz){const p=new Intl.DateTimeFormat('en-US',{timeZone:tz,timeZoneName:'shortOffset'}).formatToParts(new Date()).find(x=>x.type==='timeZoneName');return p?p.value:'';}
module.exports={name:'fuso',aliases:['fusohorario'],description:'Fuso horário e hora atual numa cidade: $fuso toquio',
async run(sock,msg,args){
 const jid=msg.key.remoteJid; const busca=norm((args||[]).join(' '));
 if(!busca){
   const chaves=Object.values(CIDADES).slice(0,12).map(c=>c[0]).join(', ');
   return responder(sock,jid,msg,'🕐 *FUSO HORÁRIO*\n━━━━━━━━━━━━━━━\n\nUse: *$fuso tóquio*\nMostro a hora atual lá e comparo com Brasília.\n\nCidades: '+chaves+' e muitas outras.');
 }
 const achou=CIDADES[busca]||Object.entries(CIDADES).find(([k])=>k.includes(busca)||busca.includes(k))?.[1];
 if(!achou) return responder(sock,jid,msg,'🕐 *FUSO HORÁRIO*\n━━━━━━━━━━━━━━━\n\nNão achei *'+busca+'* na minha tabela.\nTente: tóquio, lisboa, nova york, londres, paris, sydney, manaus, rio branco...');
 const [nome,tz]=achou;
 await responder(sock,jid,msg,'🕐 *FUSO HORÁRIO*\n━━━━━━━━━━━━━━━\n\n📍 *'+nome+'* ('+offset(tz)+')\n🕒 Agora lá: *'+hora(tz)+'*\n\n🇧🇷 Brasília agora: *'+hora('America/Sao_Paulo')+'*\n\n💡 Hora calculada ao vivo pelo fuso oficial da cidade.');
}};
