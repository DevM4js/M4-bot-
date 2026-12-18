// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const EXCECOES={cao:'cães',pao:'pães',mao:'mãos',irmao:'irmãos',alemao:'alemães',capitao:'capitães',cidadao:'cidadãos',orgao:'órgãos',grao:'grãos',vilao:'vilões',heroi:'heróis',lapis:'lápis',onibus:'ônibus',torax:'tórax',pires:'pires',virus:'vírus',atlas:'atlas',cais:'cais',fez:'fezes'};
function norm(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function pluralizar(p){
 const n=norm(p);
 if(EXCECOES[n]) return [EXCECOES[n],'exceção memorizada (plural irregular)'];
 if(/(ão)$/.test(p)) return [p.replace(/ão$/,'ões'),'palavras em -ão geralmente fazem -ões (ex.: coração → corações)'];
 if(/m$/.test(p)) return [p.replace(/m$/,'ns'),'-m final vira -ns (ex.: homem → homens)'];
 if(/al$/.test(p)) return [p.replace(/al$/,'ais'),'-al vira -ais (ex.: animal → animais)'];
 if(/el$/.test(p)) return [p.replace(/el$/,'éis'),'-el vira -éis (ex.: papel → papéis)'];
 if(/ol$/.test(p)) return [p.replace(/ol$/,'óis'),'-ol vira -óis (ex.: farol → faróis)'];
 if(/ul$/.test(p)) return [p.replace(/ul$/,'uis'),'-ul vira -uis (ex.: azul → azuis)'];
 if(/il$/.test(p)) return [p.replace(/il$/,'is'),'-il vira -is (ex.: funil → funis)'];
 if(/l$/.test(p)) return [p+'es','-l recebe -es'];
 if(/r$|z$/.test(p)) return [p+'es','-r/-z recebe -es (ex.: flor → flores, luz → luzes)'];
 if(/s$/.test(p)) return [p,'palavra terminada em -s átono não muda (ex.: lápis)'];
 if(/x$/.test(p)) return [p,'palavra terminada em -x não muda (ex.: tórax)'];
 if(/[aeiouáéíóúâêôãõ]$/.test(p)) return [p+'s','vogal final recebe -s'];
 return [p+'s','regra geral: acrescenta -s'];
}
module.exports={name:'plural',aliases:['plurais'],description:'Plural da palavra: $plural cão',
async run(sock,msg,args){
 const jid=msg.key.remoteJid; const palavras=(args||[]).join(' ').trim().toLowerCase().split(/\s+/).filter(Boolean);
 if(!palavras.length) return responder(sock,jid,msg,'🔤 *PLURAL*\n━━━━━━━━━━━━━━━\n\nUse: *$plural cão*\nPode mandar várias: *$plural casa flor animal*\nEu explico a regra de cada uma!');
 const linhas=palavras.slice(0,10).map(p=>{const [pl,regra]=pluralizar(p);return '• *'+p+'* → *'+pl+'*\n   ↳ '+regra;});
 await responder(sock,jid,msg,'🔤 *PLURAL*\n━━━━━━━━━━━━━━━\n\n'+linhas.join('\n\n')+'\n\n━━━━━━━━━━━━━━━\n💡 Regras do português com exceções memorizadas (cão→cães, mão→mãos...).');
}};
