// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CAP={'sp':['São Paulo',-23.55,-46.63],'sao paulo':['São Paulo',-23.55,-46.63],'rj':['Rio de Janeiro',-22.91,-43.17],'rio':['Rio de Janeiro',-22.91,-43.17],'bh':['Belo Horizonte',-19.92,-43.94],'bsb':['Brasília',-15.79,-47.88],'brasilia':['Brasília',-15.79,-47.88],'ssa':['Salvador',-12.97,-38.50],'salvador':['Salvador',-12.97,-38.50],'for':['Fortaleza',-3.73,-38.52],'fortaleza':['Fortaleza',-3.73,-38.52],'rec':['Recife',-8.05,-34.88],'recife':['Recife',-8.05,-34.88],'poa':['Porto Alegre',-30.03,-51.23],'curitiba':['Curitiba',-25.43,-49.27],'cwb':['Curitiba',-25.43,-49.27],'manaus':['Manaus',-3.12,-60.02],'mao':['Manaus',-3.12,-60.02],'belem':['Belém',-1.46,-48.49],'goiania':['Goiânia',-16.69,-49.25],'gyn':['Goiânia',-16.69,-49.25],'cuiaba':['Cuiabá',-15.60,-56.10],'campo grande':['Campo Grande',-20.47,-54.62],'vitoria':['Vitória',-20.32,-40.34],'florianopolis':['Florianópolis',-27.60,-48.55],'floripa':['Florianópolis',-27.60,-48.55],'natal':['Natal',-5.79,-35.21],'joao pessoa':['João Pessoa',-7.12,-34.86],'maceio':['Maceió',-9.67,-35.74],'aracaju':['Aracaju',-10.95,-37.07],'teresina':['Teresina',-5.09,-42.80],'sao luis':['São Luís',-2.53,-44.30],'palmas':['Palmas',-10.25,-48.32],'porto velho':['Porto Velho',-8.76,-63.90],'rio branco':['Rio Branco',-9.97,-67.81],'macapa':['Macapá',0.03,-51.07],'boa vista':['Boa Vista',2.82,-60.67]};
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();}
function hav(a,b){const R=6371,dLa=(b[1]-a[1])*Math.PI/180,dLo=(b[2]-a[2])*Math.PI/180;const h=Math.sin(dLa/2)**2+Math.cos(a[1]*Math.PI/180)*Math.cos(b[1]*Math.PI/180)*Math.sin(dLo/2)**2;return 2*R*Math.asin(Math.sqrt(h));}
module.exports={name:'distancia',aliases:['distancias'],description:'Distância entre capitais do Brasil: $distancia sp rj',
async run(sock,msg,args){
 const jid=msg.key.remoteJid; const txt=norm((args||[]).join(' '));
 const partes=txt.split(/\s+(?:a|para|ate|-)\s+|\s+/).filter(Boolean);
 let a,b;
 if(partes.length>=2){ a=CAP[partes[0]]; b=CAP[partes.slice(1).join(' ')]||CAP[partes[1]]; }
 if(!a||!b) return responder(sock,jid,msg,'📏 *DISTÂNCIA*\n━━━━━━━━━━━━━━━\n\nUse: *$distancia sp rj*\nou *$distancia salvador fortaleza*\n\nCapitais: sp, rj, bh, brasília, salvador, fortaleza, recife, poa, curitiba, manaus, belém, goiânia, cuiabá, natal, floripa...');
 const km=hav(a,b); const estrada=Math.round(km*1.25);
 const horasCarro=(estrada/80).toFixed(1).replace('.',',');
 const horasVoo=(km/800+0.5).toFixed(1).replace('.',',');
 await responder(sock,jid,msg,'📏 *DISTÂNCIA*\n━━━━━━━━━━━━━━━\n\n📍 *'+a[0]+'* → *'+b[0]+'*\n\n✈️ Linha reta: *'+Math.round(km).toLocaleString('pt-BR')+' km*\n🚗 Por estrada (estimativa): *~'+estrada.toLocaleString('pt-BR')+' km* • ~'+horasCarro+'h de carro\n🛫 Voo direto: ~'+horasVoo+'h\n\n💡 Cálculo por coordenadas reais (fórmula de Haversine). Estrada é estimativa (+25%).');
}};
