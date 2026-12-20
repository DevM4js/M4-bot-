// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'revisaoespacada',aliases:[],description:'Datas de revisão espaçada a partir de hoje',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
const tema=t||'o conteúdo de hoje';
const fmt=d=>d.toLocaleDateString('pt-BR');
const hoje=new Date();
const prazos=[[1,'amanhã'],[3,'em 3 dias'],[7,'em 1 semana'],[15,'em 15 dias'],[30,'em 1 mês']];
const linhas=prazos.map(([dias,rotulo])=>{ const d=new Date(hoje); d.setDate(d.getDate()+dias); return '• '+fmt(d)+' ('+rotulo+')'; });
return responder(sock,jid,msg,'🧠 *REVISÃO ESPAÇADA* — '+tema+'\n\nRevisa nestas datas:\n'+linhas.join('\n')+'\n\n💡 Em cada revisão, tenta lembrar ANTES de olhar o material (recordação ativa).');
 } };
