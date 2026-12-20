// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const PLANETAS={"mercurio": "Mercúrio|4.879 km|57,9 milhões de km do Sol|88 dias|0|O menor planeta e o mais próximo do Sol; um dia lá (giro completo em relação ao Sol) dura 176 dias terrestres.", "venus": "Vênus|12.104 km|108,2 milhões de km do Sol|225 dias|0|O mais quente do sistema solar (efeito estufa descontrolado, ~465 °C) e gira ao contrário da maioria.", "terra": "Terra|12.742 km|149,6 milhões de km do Sol|365,25 dias|1 (a Lua)|O único planeta conhecido com vida; 71% da superfície é coberta por água.", "marte": "Marte|6.779 km|227,9 milhões de km do Sol|687 dias|2 (Fobos e Deimos)|O planeta vermelho (óxido de ferro na poeira) tem o maior vulcão do sistema solar, o Monte Olimpo.", "jupiter": "Júpiter|139.820 km|778,5 milhões de km do Sol|11,9 anos|95 conhecidas|O maior planeta: cabem mais de 1.300 Terras dentro dele. A Grande Mancha Vermelha é uma tempestade maior que a Terra.", "saturno": "Saturno|116.460 km|1,43 bilhão de km do Sol|29,4 anos|146 conhecidas|Famoso pelos anéis de gelo e rocha; é tão leve que flutuaria numa banheira gigante.", "urano": "Urano|50.724 km|2,87 bilhões de km do Sol|84 anos|28 conhecidas|Gira \"deitado\", com o eixo inclinado a 98°, provavelmente por uma colisão antiga.", "netuno": "Netuno|49.244 km|4,50 bilhões de km do Sol|164,8 anos|16 conhecidas|O mais distante do Sol e o dos ventos mais fortes: até 2.100 km/h."};
module.exports={name:'planeta',aliases:[],description:'Dados de um planeta do sistema solar',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'🪐 *PLANETA*\n📌 Ex.: $planeta marte\nVale: mercurio, venus, terra, marte, jupiter, saturno, urano, netuno');
const p=PLANETAS[norm(t).trim()];
if(!p) return responder(sock,jid,msg,'Não achei esse planeta. Vale: mercurio, venus, terra, marte, jupiter, saturno, urano, netuno.');
const [nome,diametro,distancia,ano,luas,fato]=p.split('|');
return responder(sock,jid,msg,'🪐 *'+nome.toUpperCase()+'*\n\n📏 Diâmetro: '+diametro+'\n☀️ Distância: '+distancia+'\n🔄 Ano (volta no Sol): '+ano+'\n🌙 Luas: '+luas+'\n💡 '+fato);
 } };
