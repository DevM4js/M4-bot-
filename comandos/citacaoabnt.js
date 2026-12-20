// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'citacaoabnt',aliases:[],description:'Modelos de referência ABNT (livro, site, artigo)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'📚 *REFERÊNCIA ABNT (modelos)*\n\n*Livro*: SOBRENOME, Nome. *Título*. Edição. Cidade: Editora, ano.\nEx.: FREIRE, Paulo. *Pedagogia do oprimido*. Rio de Janeiro: Paz e Terra, 2019.\n*Site*: AUTOR/ÓRGÃO. *Título da página*. Ano. Disponível em: URL. Acesso em: dia mês ano.\n*Artigo*: SOBRENOME, Nome. Título do artigo. *Nome da Revista*, cidade, v., n., p. inicial-final, ano.\n_Citação direta curta (até 3 linhas): entre aspas + (SOBRENOME, ano, p. X)._');
 } };
