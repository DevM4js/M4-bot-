// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'alfabetogrego',aliases:[],description:'Alfabeto grego completo com nomes',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🏛️ *ALFABETO GREGO*\n\nΑ α Alfa · Β β Beta · Γ γ Gama · Δ δ Delta\nΕ ε Épsilon · Ζ ζ Zeta · Η η Eta · Θ θ Teta\nΙ ι Iota · Κ κ Kapa · Λ λ Lambda · Μ μ Mi\nΝ ν Ni · Ξ ξ Ksi · Ο ο Ômicron · Π π Pi\nΡ ρ Rô · Σ σ/ς Sigma · Τ τ Tau · Υ υ Ípsilon\nΦ φ Fi · Χ χ Qui · Ψ ψ Psi · Ω ω Ômega\n\n_Usado em matemática/física: π (pi), Δ (variação), Σ (soma), Ω (ohm)._');
 } };
