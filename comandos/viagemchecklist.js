// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:"viagemchecklist",aliases:["checklistviagem"],description:"Checklist de viagem por tipo",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const tipo=(args[0]||'geral').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
 const base=['🪪 Documento com foto (RG/CNH)','💳 Cartão + um pouco de dinheiro vivo','📱 Celular + carregador + power bank','🔌 Adaptador de tomada','🧴 Higiene: escova, pasta, desodorante, shampoo','💊 Remédios de uso contínuo + analgésico','👕 Roupas por dia + 1 troca extra','🩲 Roupa íntima e meias (dias + 1)','👟 Calçado confortável já amaciado','🧥 Casaco leve (avião/ônibus é frio!)','🎒 Mochila de mão com o essencial'];
 const extras={'praia':['👙 Roupa de banho (2 pra revezar)','🧴 Protetor solar FPS 50','🕶️ Óculos de sol e chapéu/boné','🏖️ Canga ou toalha de praia','🩴 Chinelo','💧 Garrafa de água reutilizável'],
 'internacional':['🛂 Passaporte válido (6+ meses)','🛂 Visto, se o país exigir','🏥 Seguro viagem (obrigatório em vários países)','💱 Dinheiro na moeda local ou cartão internacional','🔌 Adaptador de tomada do país','📄 Cópia digital de tudo no e-mail/nuvem','💉 Certificado de vacinação, se exigido'],
 'cidade':['🗺️ Roteiro salvo offline no celular','🎟️ Ingressos comprados com antecedência','☂️ Guarda-chuva compacto','👟 Tênis de caminhada (vai andar muito!)'],
 'geral':['📸 Câmera ou espaço livre no celular','🎧 Fone de ouvido','📖 Algo pra ler/ouvir no caminho']};
 const lista=extras[tipo]||extras.geral;
 const titulo={'praia':'🏖️ VIAGEM PRA PRAIA','internacional':'🌍 VIAGEM INTERNACIONAL','cidade':'🏙️ VIAGEM PRA CIDADE','geral':'✈️ VIAGEM'}[tipo]||'✈️ VIAGEM';
 await responder(sock,jid,msg,`${titulo} — *CHECKLIST*\n━━━━━━━━━━━━━━━\n${base.map(i=>'☐ '+i).join('\n')}\n\n⭐ *Específico:*\n${lista.map(i=>'☐ '+i).join('\n')}\n\n💡 Tipos: $viagemchecklist praia | cidade | internacional\n🧳 Regra: monta a mala, depois tira 1/3. Você sempre leva roupa demais!`);
 } };
