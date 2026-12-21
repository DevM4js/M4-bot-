// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const fs=require('fs'); const path=require('path');
const file=path.join(__dirname,'../database/bemvindo.json');
const fotoDir=path.join(__dirname,'../database/bemvindo_fotos');
// Banners padrao embutidos no bot (assets/): qualquer grupo usa sem
// configurar nada. Foto marcada com $ftbv/$ftback tem prioridade.
const BANNERS={bemvindo:[1,2,3],saida:[1,2,3]};
function bannerPath(tipo,n){
  const lista=BANNERS[tipo]||[1];
  const modelo=lista.includes(Number(n))?Number(n):lista[0];
  return require('./cartao').fundoPath(tipo,modelo);
}
function load(){ try{ return JSON.parse(fs.readFileSync(file,'utf-8')); }catch(e){ return {}; } }
function save(d){ fs.mkdirSync(path.dirname(file),{recursive:true}); fs.writeFileSync(file,JSON.stringify(d,null,2)); }
function get(jid){
  const d=load(); if(!d[jid]) d[jid]={
    bemvindo:{on:false,text:'╭┄ ☠️ 『 *BEM-VINDO* 』\n┊ Salve, @nome! Você chegou\n┊ no @grupo. 🔥\n╰┄┄┄┄ ⚡ ┄┄┄┄╯\n\nPra enturmar com a galera, manda\nsua apresentação:\n📸 *Foto:*\n🎂 *Idade:*\n📍 *Estado:*\n\nRespeita as regras e aproveita! 🔥',foto:'',modoFoto:'pessoa',banner:1,usarBanner:true,cartaoMigrado:true},
    saida:{on:false,text:'╭┄ ☠️ 『 *ATÉ LOGO* 』\n┊ @nome saiu do @grupo.\n┊ Valeu pela passagem! ⚡\n╰┄┄┄┄ 🔥 ┄┄┄┄╯\n\nA porta fica aberta pra você! ⚡',foto:'',modoFoto:'pessoa',banner:1,usarBanner:true,cartaoMigrado:true}
  };
  // Migracao: config antiga (fotoPessoa/foto) vira modoFoto sem
  // mudar o comportamento que o grupo ja tinha.
  for(const tipo of ['bemvindo','saida']){
    const c=d[jid][tipo]||(d[jid][tipo]={on:false,text:'',foto:''});
    if(!['pessoa','fixa','texto'].includes(c.modoFoto)){
      c.modoFoto=(c.fotoPessoa===false&&c.foto)?'fixa':'pessoa';
    }
    if(!BANNERS[tipo].includes(Number(c.banner))) c.banner=1;
    // Cartao gerado vira o padrao geral: grupo que estava no banner
    // fixo sem foto propria migra uma vez so (ADM pode voltar com
    // $ftbv/foto2 sem numero depois, a flag impede migrar de novo).
    if(!c.cartaoMigrado){
      c.cartaoMigrado=true;
      if(c.modoFoto==='fixa'&&!c.foto) c.modoFoto='pessoa';
    }
    if(c.usarBanner===undefined) c.usarBanner=!c.foto;
    if(typeof c.text!=='string') c.text='';
    if(typeof c.foto!=='string') c.foto='';
    c.on=c.on===true;
    // Padrao antigo (nunca customizado) vira o novo formato em caixa.
    const antigos={
      bemvindo:['╭┄ ⚡ 『 *BEM-VINDO* 』\n┊ Salve, @nome! Você chegou\n┊ no @grupo. 🔥\n╰┄┄┄┄ ☠️ ┄┄┄┄╯\n\nPra enturmar com a galera, manda\nsua apresentação:\n📸 *Foto:*\n🎂 *Idade:*\n📍 *Estado:*\n\nRespeita as regras e aproveita! 🔥','👋 Bem-vindo(a), @nome! Seja bem-vindo(a) ao grupo @grupo 🎉\nLeia as regras e se divirta!','╭┄ 🌸 『 *BEM-VINDO(A)* 』\n┊ Olá, @nome! Seja muito\n┊ bem-vindo(a) ao @grupo!\n╰┄┄┄┄ ❀ ┄┄┄┄╯\n\nPara enturmar com a galera, mande\nsua apresentação:\n📸 *Foto:*\n🎂 *Idade:*\n📍 *Estado:*\n\nDivirta-se e respeite as regras! ✨'],
      saida:['👋 @nome saiu do grupo @grupo. Ate mais! 😢','╭┄ 🌙 『 *ATÉ LOGO* 』\n┊ @nome saiu do @grupo.\n┊ Volte quando quiser! 💫\n╰┄┄┄┄ ❀ ┄┄┄┄╯\n\nA porta fica aberta pra você! ✨']
    };
    if(!c.perGrupo){
      c.perGrupo=true;
      const textoPadrao=[
        '╭┄ ☠️ 『 *BEM-VINDO* 』\n┊ Salve, @nome! Você chegou\n┊ no @grupo. 🔥\n╰┄┄┄┄ ⚡ ┄┄┄┄╯\n\nPra enturmar com a galera, manda\nsua apresentação:\n📸 *Foto:*\n🎂 *Idade:*\n📍 *Estado:*\n\nRespeita as regras e aproveita! 🔥',
        '╭┄ ☠️ 『 *ATÉ LOGO* 』\n┊ @nome saiu do @grupo.\n┊ Valeu pela passagem! ⚡\n╰┄┄┄┄ 🔥 ┄┄┄┄╯\n\nA porta fica aberta pra você! ⚡',
        '', ...antigos[tipo]];
      if(c.on&&!c.manual&&!c.foto&&textoPadrao.includes(c.text)) c.on=false;
    }
    if(antigos[tipo].includes(c.text)) c.text=(tipo==='bemvindo'
      ?'╭┄ ☠️ 『 *BEM-VINDO* 』\n┊ Salve, @nome! Você chegou\n┊ no @grupo. 🔥\n╰┄┄┄┄ ⚡ ┄┄┄┄╯\n\nPra enturmar com a galera, manda\nsua apresentação:\n📸 *Foto:*\n🎂 *Idade:*\n📍 *Estado:*\n\nRespeita as regras e aproveita! 🔥'
      :'╭┄ ☠️ 『 *ATÉ LOGO* 』\n┊ @nome saiu do @grupo.\n┊ Valeu pela passagem! ⚡\n╰┄┄┄┄ 🔥 ┄┄┄┄╯\n\nA porta fica aberta pra você! ⚡');
  }
  return d[jid];
}
function set(jid, data){ const d=load(); d[jid]=data; save(d); }
function format(text, nome, grupo){ return (text||'').replaceAll('{nome}',nome).replaceAll('@nome',nome).replaceAll('{grupo}',grupo).replaceAll('@grupo',grupo).replaceAll('{numero}',nome); }
async function isAdmin(sock, jid, sender){
  // Delega pro utils/grupo, que reconhece ADM mesmo com LID/sufixo.
  try{ return await require('./grupo').ehAdmin(sock,jid,sender); }catch(e){ return false; }
}
// Mídia marcada: responde uma foto/GIF/vídeo curto com o comando,
// ou manda a mídia com o comando na legenda. Sem precisar de link.
// No WhatsApp, GIF chega como videoMessage com gifPlayback (mp4),
// mas também aceitamos gif de verdade (mimetype image/gif).
function detectarMidia(msg){
  const { midiaMarcada:achar }=require('./midia');
  const container=achar(msg.message,['imageMessage','videoMessage']);
  if(!container) return null;
  if(container.visualizacaoUnica) return { visualizacaoUnica:true };
  if(container.imageMessage){
    const img=container.imageMessage;
    return { media:container, tipo:'imagem', ext:/png/i.test(img.mimetype||'')?'png':'jpg' };
  }
  const vid=container.videoMessage;
  const ehGif=!!vid.gifPlayback||/gif/i.test(vid.mimetype||'');
  return { media:container, tipo:ehGif?'gif':'video', ext:/gif/i.test(vid.mimetype||'')?'gif':'mp4' };
}
// Devolve {buf,tipo,ext}, null se nao tinha midia marcada, ou
// {erroDownload:true} se tinha midia mas o download falhou — assim
// o comando explica o problema certo em vez de fingir que nao viu.
async function midiaMarcada(sock, msg){
  const d=detectarMidia(msg);
  if(!d) return null;
  if(d.visualizacaoUnica) return { visualizacaoUnica:true };
  try{
    const buf=await require('./midia').baixarMidia(sock,msg,d.media);
    if(!buf||!buf.length) return { erroDownload:true };
    return { buf, tipo:d.tipo, ext:d.ext };
  }catch(e){ return { erroDownload:true }; }
}
// Compatibilidade: foto marcada (só o buffer).
async function fotoMarcada(sock, msg){
  const m=await midiaMarcada(sock,msg);
  return m&&m.buf?m.buf:null;
}
function caminhoMidia(jid, tipo, ext){
  const safe=jid.replace(/[^0-9a-z]/gi,'_');
  return path.join(fotoDir, `${safe}_${tipo}.${ext}`);
}
function salvarMidia(jid, tipo, buf, ext){
  fs.mkdirSync(fotoDir,{recursive:true});
  // Apaga mídia antiga de outra extensão pra não sobrar arquivo velho.
  removerArquivosMidia(jid,tipo);
  const p=caminhoMidia(jid,tipo,ext||'jpg');
  fs.writeFileSync(p, buf);
  return 'local:'+path.relative(path.join(__dirname,'..'), p).replace(/\\/g,'/');
}
function salvarFoto(jid, tipo, buf){ return salvarMidia(jid,tipo,buf,'jpg'); }
function removerArquivosMidia(jid, tipo){
  for(const ext of ['jpg','jpeg','png','webp','gif','mp4','mov','webm']){
    try{ fs.unlinkSync(caminhoMidia(jid,tipo,ext)); }catch(e){}
  }
}
function removerMidia(jid, tipo){
  removerArquivosMidia(jid,tipo);
  const cfg=get(jid);
  cfg[tipo].foto='';
  cfg[tipo].modoFoto='texto'; cfg[tipo].fotoPessoa=false; cfg[tipo].manual=true; cfg[tipo].perGrupo=true;
  set(jid,cfg);
}
// $ftbv / $ftback: ADM (ou dono) marca foto/GIF/vídeo curto e salva
// como mídia do bem-vindo/saída do grupo. "remover" apaga.
async function comandoMidia(sock, msg, args, tipo){
  const { responder }=require('./header');
  const vida=require('./vida');
  const cmd=tipo==='bemvindo'?'ftbv':'ftback';
  const rotulo=tipo==='bemvindo'?'bem-vindo':'saída';
  const doRotulo=tipo==='bemvindo'?'do bem-vindo':'da saída';
  const jid=msg.key.remoteJid;
  if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'Use dentro de um grupo.'); return; }
  if(!await require('./grupo').podeAdmin(sock,msg)){
    await responder(sock,jid,msg,`🔒 Opa! A foto ${doRotulo} quem troca é ADM do grupo (ou o dono do bot). Pede pra um ADM aí! 🛡️`);
    return;
  }
  const sub=(args[0]||'').toLowerCase();
  if(sub==='remover'||sub==='semfoto'||sub==='apagar'){
    removerMidia(jid,tipo);
    await responder(sock,jid,msg,`✅ Mídia ${doRotulo} removida, agora é só texto.`);
    return;
  }
  let m=null;
  try{ m=await midiaMarcada(sock,msg); }catch(e){ m={ erroDownload:true }; }
  if(m&&m.visualizacaoUnica){ await responder(sock,jid,msg,require('./midia').MSG_VISUALIZACAO_UNICA); return; }
  if(m&&m.erroDownload){
    await responder(sock,jid,msg,`Eita, achei a mídia mas não consegui baixar ela 😅\n${vida.SEP}\nManda de novo com a legenda $${cmd}, ou responde ela com $${cmd}, que eu tento outra vez.`);
    return;
  }
  if(!m){
    await responder(sock,jid,msg,
      `📸 Pra trocar a mídia ${doRotulo}, sem link:\n${vida.SEP}\n`+
      `1️⃣ Responde uma foto, GIF ou vídeo curto com $${cmd}\n`+
      `2️⃣ Ou manda a mídia com a legenda $${cmd}\n\n`+
      `Pra tirar: $${cmd} remover`);
    return;
  }
  const cfg=get(jid);
  cfg[tipo].foto=salvarMidia(jid,tipo,m.buf,m.ext); cfg[tipo].modoFoto='fixa'; cfg[tipo].fotoPessoa=false; cfg[tipo].usarBanner=false; cfg[tipo].manual=true; cfg[tipo].perGrupo=true;
  set(jid,cfg);
  const nomeMidia=m.tipo==='imagem'?'Foto':(m.tipo==='gif'?'GIF':'Vídeo');
  await responder(sock,jid,msg,`✅ ${nomeMidia} ${doRotulo} salva! 🎉\nAgora quem ${tipo==='bemvindo'?'entrar':'sair'} recebe ela com a mensagem. Testa com $${tipo} teste 👀`);
}
// ── Identidade e contagem de membros (v2.18.51) ──
// O evento pode trazer a pessoa como string (JID) ou objeto
// ({id,lid,phoneNumber}), e a lista de participantes mistura
// telefone, LID e sufixo de aparelho (:12). O casamento antigo era
// texto exato: quando o formato do evento nao batia com o da
// lista, o ajuste +1/-1 dobrava (entrada contava 1 a mais, saida
// nao descontava) — era a "quantidade errada" no cartao. E a
// deduplicacao antiga usava chaves diferentes pra mesma pessoa
// (telefone puro x JID completo), contando dobrado.
// Agora: IDs normalizados, telefone comparado na chave canonica
// (com/sem 55, com/sem nono digito), LID exato, e a contagem junta
// entradas ligadas por qualquer ID em comum (union-find).
function idsDeParticipante(pt){
  const ident=require('./identidade');
  const bruto=typeof pt==='string'?[pt]:[pt&&pt.id,pt&&pt.lid,pt&&pt.phoneNumber,pt&&pt.participantAlt];
  const ids=new Set();
  for(const b of bruto){
    const n=ident.normalizarJid(typeof b==='string'?b:'');
    if(n) ids.add(n);
    else if(b&&/^\d{10,15}$/.test(String(b))) ids.add(String(b)+'@s.whatsapp.net');
  }
  return [...ids];
}
function jidDeParticipante(pt){
  const ids=idsDeParticipante(pt);
  return ids.find(i=>i.endsWith('@s.whatsapp.net'))||ids[0]||null;
}
function chavesDeIds(ids){
  const ident=require('./identidade');
  return ids.map(id=>{
    const digitos=id.split('@')[0];
    return id.endsWith('@lid')?'lid:'+digitos:'tel:'+ident.chaveNumero(digitos);
  });
}
function contarMembros(parts){
  // Union-find: duas entradas sao a mesma pessoa se dividem
  // qualquer chave (telefone canonico ou LID).
  const pai=parts.map((_,i)=>i);
  const achar=x=>{ while(pai[x]!==x){ pai[x]=pai[pai[x]]; x=pai[x]; } return x; };
  const donoDaChave=new Map();
  parts.forEach((pt,i)=>{
    for(const chave of chavesDeIds(idsDeParticipante(pt))){
      if(donoDaChave.has(chave)){ const a=achar(i),b=achar(donoDaChave.get(chave)); if(a!==b) pai[a]=b; }
      else donoDaChave.set(chave,i);
    }
  });
  return new Set(parts.map((_,i)=>achar(i))).size;
}
function acharParticipante(parts, alvo){
  const ident=require('./identidade');
  const idsAlvo=idsDeParticipante(alvo);
  if(!idsAlvo.length) return null;
  return parts.find(pt=>ident.mesmoUsuario(idsAlvo,idsDeParticipante(pt)))||null;
}
// Log de erro amigavel e sem repeticao: a mesma causa so aparece
// 1x a cada 10 min no Termux, em PT-BR, sem stack feio.
const logRecente=new Map();
function logAmigavel(chave, mensagem){
  const agora=Date.now();
  if(agora-(logRecente.get(chave)||0)<10*60*1000) return;
  logRecente.set(chave,agora);
  console.log(mensagem);
}
// Nome da pessoa + quantia de membros reais do grupo, pro cartao.
// Metadata fresco no evento; se ele ainda nao refletir a
// entrada/saida (pessoa ausente no add / presente no remove),
// espera um instante e busca de novo — a segunda leitura manda.
// Se mesmo assim nao refletir, ajusta pela diferenca do evento
// (todas as pessoas que entraram/sairam juntas, sem dobrar).
// Sem metadata confiavel, membros=null e o cartao sai SEM o
// numero, nunca com numero errado.
async function dadosDoGrupo(sock, jid, partJid, grupoFallback, evento, participantesEvento){
  let grupo=grupoFallback||'o grupo', membros=null, nome='';
  const acao=typeof evento==='string'?evento:null;
  const doEvento=(Array.isArray(participantesEvento)&&participantesEvento.length)
    ? participantesEvento : (partJid?[partJid]:[]);
  const buscarMeta=async()=>{
    try{
      const meta=await sock.groupMetadata(jid);
      return meta&&(meta.participants||[]).length?meta:null;
    }catch(e){ return null; }
  };
  const refleteEvento=(meta)=>{
    if(!acao) return true;
    const parts=meta.participants||[];
    const presentes=doEvento.filter(pt=>acharParticipante(parts,pt)).length;
    return acao==='add'?presentes===doEvento.length:presentes===0;
  };
  let meta=await buscarMeta();
  if(!meta){ await new Promise(r=>setTimeout(r,800)); meta=await buscarMeta(); }
  else if(!refleteEvento(meta)){
    await new Promise(r=>setTimeout(r,800));
    const meta2=await buscarMeta();
    if(meta2) meta=meta2;
  }
  if(meta){
    if(meta.subject) grupo=meta.subject;
    const parts=meta.participants||[];
    const achou=acharParticipante(parts,partJid);
    if(achou) nome=achou.notify||achou.name||'';
    // Lista truncada (size maior que a lista) = contagem nao
    // confiavel: omite o numero em vez de chutar.
    const truncada=Number(meta.size)>parts.length;
    if(!truncada){
      membros=contarMembros(parts);
      if(acao==='add') membros+=doEvento.filter(pt=>!acharParticipante(parts,pt)).length;
      if(acao==='remove') membros-=doEvento.filter(pt=>acharParticipante(parts,pt)).length;
      if(membros<1) membros=null;
    }
  }
  if(!nome){
    const jidPessoa=jidDeParticipante(partJid)||'';
    const numero=jidPessoa.split('@')[0];
    nome=/^\d{10,13}$/.test(numero)&&jidPessoa.endsWith('@s.whatsapp.net')?'+'+numero:'Novo membro';
  }
  return { grupo, membros, nome };
}
async function baixarFotoPerfil(sock, partJid){
  try{
    const { obterFoto }=require('./fotoPerfil');
    const f=await obterFoto(sock,idsDeParticipante(partJid));
    if(f.padrao) return null; // sem foto: silhueta no cartao
    if(Buffer.isBuffer(f.image)) return f.image;
    const url=f.image&&f.image.url;
    if(!url) return null;
    const resp=await fetch(url,{signal:AbortSignal.timeout(8000)});
    if(!resp.ok) return null;
    const buf=Buffer.from(await resp.arrayBuffer());
    return buf.length?buf:null;
  }catch(e){ return null; }
}
// Manda bem-vindo/saida numa mensagem so: imagem com o texto de
// legenda e a pessoa marcada DENTRO do texto.
// foto1/pessoa = cartao gerado na hora; foto2/fixa = midia
// marcada ($ftbv/$ftback) ou banner; foto3/texto = so texto.
// v2.18.51 rede de seguranca: QUALQUER falha (cartao, banner,
// foto fixa, link morto, envio da imagem) cai pra proxima opcao
// e, no pior caso, pro texto bonito com mencao. Nunca silencia,
// nunca derruba o handler, e o Termux mostra a causa em PT-BR
// uma vez so (sem stack repetido a cada entrada/saida).
async function enviar(sock, jid, tipo, partJid, grupo, evento, participantesEvento){
  const rotulo=tipo==='bemvindo'?'bem-vindo':'saída';
  let txt=null, mencao=null;
  try{
    const cfg=get(jid); const c=cfg[tipo==='bemvindo'?'bemvindo':'saida'];
    if(!c.on) return;
    mencao=jidDeParticipante(partJid);
    const numero=(mencao||'').split('@')[0];
    const dados=await dadosDoGrupo(sock,jid,partJid,grupo,evento,participantesEvento);
    txt=format(c.text||'', numero?'@'+numero:'', dados.grupo);
    if(numero&&!txt.includes('@'+numero)) txt='@'+numero+'\n'+txt;
    if(!txt.trim()) txt=tipo==='bemvindo'?'👋 Bem-vindo(a) ao grupo! 🎉':'👋 Até logo! Valeu pela passagem! ⚡';
    const mentions=mencao?[mencao]:[];
    const mandarTexto=()=>sock.sendMessage(jid,{text:txt,mentions});
    const foto=c.foto||'';
    const modo=c.modoFoto||'pessoa';
    if(modo==='texto'){ await mandarTexto(); return; }
    if(modo==='pessoa'){
      try{
        const fotoBuf=await baixarFotoPerfil(sock,partJid);
        const cartao=await require('./cartao').gerarCartao({
          tipo, fundo:c.banner||1, nome:dados.nome, grupo:dados.grupo,
          membros:dados.membros, fotoBuf,
          botNome:(()=>{ try{ return require('../config').botName||'M4 BOT'; }catch(e){ return 'M4 BOT'; } })(),
        });
        try{ await sock.sendMessage(jid,{image:cartao,caption:txt,mentions}); return; }
        catch(eEnvio){
          logAmigavel('cartao-envio-'+tipo+'-'+eEnvio.message,
            `⚠️ Cartão de ${rotulo} gerou mas o WhatsApp recusou a imagem (${eEnvio.message}). Mandei o banner/texto no lugar — o bot segue normal.`);
          eEnvio._logado=true; throw eEnvio;
        }
      }catch(e){
        if(!e._logado)
          logAmigavel('cartao-'+tipo+'-'+(e.codigo||e.message),
            `⚠️ Cartão de ${rotulo} não gerou (${e.message}). Mandei o banner/texto no lugar — o bot segue normal.`);
        const bp=bannerPath(tipo,c.banner);
        try{
          if(fs.existsSync(bp)&&fs.statSync(bp).size>0){
            await sock.sendMessage(jid,{image:fs.readFileSync(bp),caption:txt,mentions});
            return;
          }
        }catch(e2){ /* cai pro texto abaixo */ }
        await mandarTexto(); return;
      }
    }
    if(modo==='fixa'&&(c.usarBanner||!foto)){
      const bp=bannerPath(tipo,c.banner);
      try{
        if(fs.existsSync(bp)&&fs.statSync(bp).size>0){
          await sock.sendMessage(jid,{image:fs.readFileSync(bp),caption:txt,mentions});
          return;
        }
      }catch(e){
        logAmigavel('banner-'+tipo,`⚠️ Banner de ${rotulo} não enviou (${e.message}). Mandei só o texto — o bot segue normal.`);
      }
      await mandarTexto(); return;
    }
    if(foto.startsWith('local:')){
      const caminho=path.join(__dirname,'..', foto.slice(6));
      if(fs.existsSync(caminho)){
        try{
          const buf=fs.readFileSync(caminho);
          const ext=path.extname(caminho).slice(1).toLowerCase();
          if(ext==='gif'){
            let mp4=null;
            try{ mp4=await require('./gif').gifParaMp4(buf); }catch(e){ mp4=null; }
            if(mp4){ await sock.sendMessage(jid,{video:mp4,mimetype:'video/mp4',gifPlayback:true,caption:txt,mentions}); return; }
            await mandarTexto(); return;
          }
          if(['mp4','mov','webm'].includes(ext)){
            await sock.sendMessage(jid,{video:buf,mimetype:'video/mp4',gifPlayback:true,caption:txt,mentions}); return;
          }
          await sock.sendMessage(jid,{image:buf,caption:txt,mentions}); return;
        }catch(e){
          logAmigavel('midiafixa-'+tipo,`⚠️ Mídia fixa de ${rotulo} não enviou (${e.message}). Mandei só o texto — o bot segue normal.`);
          await mandarTexto(); return;
        }
      }
      logAmigavel('midiafixa-sumiu-'+tipo,`⚠️ A mídia fixa de ${rotulo} sumiu do aparelho. Mandei só o texto — marca de novo com $${tipo==='bemvindo'?'ftbv':'ftback'} se quiser.`);
      await mandarTexto(); return;
    }
    if(foto.startsWith('http')){
      try{ await sock.sendMessage(jid,{image:{url:foto},caption:txt,mentions}); return; }
      catch(e){
        logAmigavel('fotolink-'+tipo,`⚠️ Foto de ${rotulo} pelo link não enviou (${e.message}). Mandei só o texto — o bot segue normal.`);
        await mandarTexto(); return;
      }
    }
    await mandarTexto();
  }catch(e){
    // Ultima rede: tenta o texto puro; se nem isso for, loga a
    // causa em PT-BR uma vez e segue (nunca derruba o bot).
    logAmigavel('enviar-'+tipo+'-'+(e&&e.message),
      `⚠️ ${rotulo==='bem-vindo'?'Bem-vindo':'Saída'} falhou (${e&&e.message?e.message:e}). Tentando mandar só o texto.`);
    try{
      if(txt) await sock.sendMessage(jid,{text:txt,mentions:mencao?[mencao]:[]});
    }catch(e2){
      logAmigavel('enviar-texto-'+tipo,`⚠️ Nem o texto de ${rotulo} foi (${e2&&e2.message?e2.message:e2}). Confere a conexão do bot.`);
    }
  }
}
// ── Comando unificado $bemvindo / $saida (so ADM do grupo ou dono) ──
// $bemvindo                painel com estado + como usar
// $bemvindo on/off         liga/desliga
// $bemvindo foto1          foto de perfil de quem entrar
// $bemvindo foto2          foto fixa do grupo ($ftbv, ou responda
//                          uma foto com esse comando pra salvar)
// $bemvindo foto3          so texto, sem foto
// $bemvindo texto <texto>  texto com @nome (marca a pessoa) e @grupo
// $bemvindo foto1 texto <texto>  juncao: foto + texto de uma vez
function semAcento(s){ return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''); }
const MODOS={foto1:'pessoa',foto2:'fixa',foto3:'texto'};
const ROTULO_MODO={pessoa:'foto1 🎴 cartão com foto da pessoa',fixa:'foto2 🖼️ foto fixa/banner',texto:'foto3 ✍️ só texto, sem foto'};
function rotuloFoto(c,tipo){
  if(c.modoFoto==='pessoa') return `foto1 🎴 cartão com foto da pessoa (fundo ${c.banner||1})`;
  if(c.modoFoto==='fixa') return (c.usarBanner||!c.foto)?`foto2 🖼️ banner padrão modelo ${c.banner||1}`:'foto2 🖼️ foto fixa marcada do grupo';
  return ROTULO_MODO[c.modoFoto]||ROTULO_MODO.pessoa;
}
// $bemvindo todos on/off (e $saida todos on/off), só o dono de
// verdade: liga/desliga em TODOS os grupos onde o bot está, sem
// apagar texto/foto/modo de cada grupo. Devolve quantos grupos
// foram afetados. Grupo conhecido na config entra mesmo se a
// lista do WhatsApp falhar.
async function aplicarTodos(sock, tipo, ligar){
  const jids=new Set(Object.keys(load()).filter(j=>String(j).endsWith('@g.us')));
  try{
    const todos=await sock.groupFetchAllParticipating();
    for(const j of Object.keys(todos||{})) if(String(j).endsWith('@g.us')) jids.add(j);
  }catch(e){ /* sem a lista, valem os grupos já conhecidos */ }
  let mudaram=0, jaEstavam=0;
  for(const j of jids){
    const cfg=get(j);
    cfg[tipo].manual=true; cfg[tipo].perGrupo=true;
    if(cfg[tipo].on===ligar) jaEstavam++;
    else { cfg[tipo].on=ligar; mudaram++; }
    set(j,cfg);
  }
  return { total:jids.size, mudaram, jaEstavam };
}
async function comandoConfig(sock, msg, args, tipo){
  const { responder }=require('./header');
  const p=require('../config').prefix||'$';
  const cmd=tipo; const ft=tipo==='bemvindo'?'ftbv':'ftback';
  const titulo=tipo==='bemvindo'?'👋 BEM-VINDO':'🚪 SAÍDA';
  const quem=tipo==='bemvindo'?'entrar':'sair';
  const jid=msg.key.remoteJid;
  const aTodos=(args||[]).map(x=>String(x));
  // Todos os grupos de uma vez: só o dono de verdade (dois números
  // do .env ou o próprio número do bot), no grupo ou no PV.
  if(semAcento(aTodos[0])==='todos'||semAcento(aTodos[0])==='todas'){
    const grupoUtil=require('./grupo');
    const donoDeVerdade=!!(msg.key&&msg.key.fromMe)||grupoUtil.ehDonoEnv(sock,msg);
    if(!donoDeVerdade){
      await responder(sock,jid,msg,`👑 Ligar/desligar ${tipo==='bemvindo'?'o bem-vindo':'a saída'} em todos os grupos é só o dono do bot.`);
      return;
    }
    const v=semAcento(aTodos[1]);
    if(v!=='on'&&v!=='off'&&v!=='ligar'&&v!=='desligar'){
      await responder(sock,jid,msg,`Use ${p}${cmd} todos on (liga em todos os grupos) ou ${p}${cmd} todos off (desliga em todos) 👑`);
      return;
    }
    const ligar=v==='on'||v==='ligar';
    const r=await aplicarTodos(sock,tipo,ligar);
    if(jid.endsWith('@g.us')){
      try{ require('./x9').registrar(jid,
        (ligar?'👋':'🚪')+' O dono '+(ligar?'ligou':'desligou')+' '+
        (tipo==='bemvindo'?'o bem-vindo':'a saída')+' em todos os grupos ('+r.total+' grupos)');
      }catch(e){ /* x9 nunca derruba o comando */ }
    }
    await responder(sock,jid,msg,
      `╭━━━『 ${titulo} — TODOS OS GRUPOS 』━━━╮\n`+
      `┃ ${ligar?'✅ Ligado':'❌ Desligado'} em todos os grupos!\n`+
      `┃ Grupos afetados: ${r.total} (${r.mudaram} mudaram, ${r.jaEstavam} já estavam assim)\n`+
      `╰━━━━━━━━━━━━━━╯\n\n`+
      `📌 Texto e foto de cada grupo continuam como estavam.\n`+
      `📌 Num grupo só: ${p}${cmd} on/off (ADM do grupo)`);
    return;
  }
  if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'Use dentro de um grupo.'); return; }
  if(!await require('./grupo').podeAdmin(sock,msg)){
    await responder(sock,jid,msg,`🔒 Opa! ${tipo==='bemvindo'?'O bem-vindo':'A saída'} quem configura é ADM do grupo (ou o dono do bot). Pede pra um ADM aí! 🛡️`);
    return;
  }
  const cfg=get(jid); const c=cfg[tipo];
  const painel=()=>{
    const resumo=String(c.text||'').replace(/\n/g,' ').slice(0,90);
    return `╭━━━『 ${titulo} 』━━━╮\n`+
    `┃ Estado neste grupo: ${c.on?'✅ ligado':'❌ desligado'}\n`+
    `┃ Foto: ${rotuloFoto(c,tipo)}\n`+
    `┃ Texto: ${resumo}${String(c.text||'').length>90?'…':''}\n`+
    `╰━━━━━━━━━━━━━━╯\n\n`+
    `⚙️ *Como configurar (ADM):*\n\n`+
    `${p}${cmd} on — liga SÓ neste grupo\n`+
    `${p}${cmd} off — desliga SÓ neste grupo\n`+
    `${p}${cmd} todos on/off — dono: todos os grupos de uma vez\n\n`+
    `${p}${cmd} foto1 — cartão com foto de quem ${quem}\n`+
    `${p}${cmd} foto2 1/2/3 — fundo do cartão\n`+
    `${p}${cmd} foto2 — foto fixa marcada (${p}${ft})\n`+
    `${p}${cmd} foto3 — só texto\n\n`+
    `${p}${cmd} texto Oi @nome, bem-vindo ao @grupo!\n\n`+
    `🔥 *Junção (foto + texto de uma vez):*\n`+
    `${p}${cmd} foto1 texto Oi @nome, chegou no @grupo! 🎉\n\n`+
    `📌 @nome marca a pessoa dentro do texto\n`+
    `📌 Foto própria: responda uma foto com ${p}${ft} (ela tem prioridade)\n`+
    `👀 Testar: ${p}${cmd} teste`;
  };
  const salvar=()=>{ c.manual=true; c.perGrupo=true; set(jid,cfg); };
  const aplicarModo=(modo)=>{
    c.modoFoto=modo; c.fotoPessoa=modo==='pessoa';
  };
  const avisoSemFotoFixa=async()=>{
    await responder(sock,jid,msg,
      `╭━━━『 ${titulo} 』━━━╮\n┃ 🖼️ Modo foto2 escolhido!\n╰━━━━━━━━━━━━━━╯\n\n`+
      `🎴 Sem foto própria marcada, vai o cartão com a foto da pessoa (fundo ${c.banner||1}).\n\n`+
      `🎨 Trocar fundo do cartão: ${p}${cmd} foto2 1, 2 ou 3\n`+
      `📸 Foto própria: responda uma foto/GIF com ${p}${ft}`);
  };
  const confirmar=async(extra)=>{
    await responder(sock,jid,msg,
      `╭━━━『 ${titulo} 』━━━╮\n`+
      `┃ ✅ Salvo!\n`+
      `┃ Estado neste grupo: ${c.on?'✅ ligado':'❌ desligado'}\n`+
      `┃ Foto: ${rotuloFoto(c,tipo)}\n`+
      `╰━━━━━━━━━━━━━━╯`+(extra?`\n\n${extra}`:'')+
      `\n\n👀 Testa com ${p}${cmd} teste`);
  };
  const a=(args||[]).map(x=>String(x));
  const sub=semAcento(a[0]);
  // Painel / ver / ajuda
  if(!sub||sub==='ver'||sub==='ajuda'||sub==='menu'){ await responder(sock,jid,msg,painel()); return; }
  if(sub==='on'||sub==='ligar'||sub==='off'||sub==='desligar'){
    c.on=(sub==='on'||sub==='ligar'); salvar();
    await confirmar(c.on?`Agora quem ${quem} recebe a mensagem 🎉`:'Ninguém recebe até ligar de novo.');
    return;
  }
  if(sub==='teste'){
    if(!c.on){ await responder(sock,jid,msg,`❌ Tá desligado neste grupo! Liga com ${p}${cmd} on (só neste grupo) e testa de novo 👀`); return; }
    const sender=require('./identidade').idDoRemetente(msg,sock);
    try{ await enviar(sock,jid,tipo,sender,'este grupo'); }
    catch(e){ await responder(sock,jid,msg,'⚠️ O teste falhou aqui ('+(e&&e.message?e.message:e)+'). Olha o Termux que eu deixei a causa lá.'); }
    return;
  }
  // Legado: fotopessoa on/off e semfoto continuam valendo.
  if(sub==='fotopessoa'){
    const v=semAcento(a[1]);
    if(v!=='on'&&v!=='off'){ await responder(sock,jid,msg,`Use ${p}${cmd} foto1 (foto da pessoa) ou ${p}${cmd} foto2 (foto fixa) 📸`); return; }
    aplicarModo(v==='on'?'pessoa':'fixa'); salvar();
    if(c.modoFoto==='fixa'&&!c.foto){ await avisoSemFotoFixa(); return; }
    await confirmar(); return;
  }
  if(sub==='semfoto'){ aplicarModo('texto'); salvar(); await confirmar(); return; }
  // Legado: foto (midia marcada ou link) = foto fixa.
  if(sub==='foto'){
    const m=await midiaMarcada(sock,msg).catch(()=>null);
    if(m&&m.buf){ c.foto=salvarMidia(jid,tipo,m.buf,m.ext); aplicarModo('fixa'); c.usarBanner=false; salvar(); await confirmar('🖼️ Mídia fixa salva!'); return; }
    if(m&&m.visualizacaoUnica){ await responder(sock,jid,msg,require('./midia').MSG_VISUALIZACAO_UNICA); return; }
    if(m&&m.erroDownload){ await responder(sock,jid,msg,'Eita, achei a mídia mas não consegui baixar 😅 Manda de novo com a legenda '+p+ft); return; }
    const url=a[1]||'';
    if(url.startsWith('http')){ c.foto=url; aplicarModo('fixa'); c.usarBanner=false; salvar(); await confirmar('🖼️ Foto fixa salva pelo link!'); return; }
    await responder(sock,jid,msg,`📸 Pra foto fixa, responda uma foto/GIF com ${p}${ft} (sem link) ou use ${p}${cmd} foto2 respondendo a foto.`);
    return;
  }
  // Texto sozinho: $bemvindo texto <texto>
  if(sub==='texto'){
    let t=a.slice(1).join(' ').trim();
    if(!t){ await responder(sock,jid,msg,`✍️ Use: ${p}${cmd} texto Oi @nome, bem-vindo ao @grupo! 🎉\n\n📌 @nome marca a pessoa dentro do texto`); return; }
    if(semAcento(t)==='marcar') t=c.text.includes('@nome')||c.text.includes('{nome}')?c.text:`👋 Oi @nome! ${c.text}`;
    c.text=t; salvar();
    await confirmar(`✍️ Texto novo:\n${t}`);
    return;
  }
  // Foto sozinha ou juncao: $bemvindo foto1 [texto <texto>]
  if(MODOS[sub]){
    const modo=MODOS[sub];
    // foto2 respondendo uma foto ja salva ela como fixa.
    if(modo==='fixa'){
      const m=await midiaMarcada(sock,msg).catch(()=>null);
      if(m&&m.buf){ c.foto=salvarMidia(jid,tipo,m.buf,m.ext); c.usarBanner=false; }
      else if(m&&m.visualizacaoUnica){ await responder(sock,jid,msg,require('./midia').MSG_VISUALIZACAO_UNICA); return; }
      else if(m&&m.erroDownload){ await responder(sock,jid,msg,'Eita, achei a mídia mas não consegui baixar 😅 Manda de novo respondendo ela com '+p+cmd+' foto2'); return; }
    }
    aplicarModo(modo);
    let extra=''; let idxTexto=1;
    if(modo==='fixa'){
      if(a[1]!==undefined&&/^[123]$/.test(a[1])){
        // foto2 1/2/3 = fundo do cartao gerado
        c.banner=Number(a[1]); c.usarBanner=true; idxTexto=2;
        aplicarModo('pessoa');
        extra=`🎴 Fundo ${c.banner} do cartão escolhido! A foto da pessoa vai em círculo no centro.`;
      } else if(c.foto&&!c.usarBanner){ /* foto marcada continua prioridade */ }
      else { aplicarModo('pessoa'); c.usarBanner=true; }
    }
    if(semAcento(a[idxTexto])==='texto'){
      let t=a.slice(idxTexto+1).join(' ').trim();
      if(!t){ await responder(sock,jid,msg,`✍️ Faltou o texto! Use: ${p}${cmd} ${sub} texto Oi @nome, bem-vindo ao @grupo! 🎉`); return; }
      if(semAcento(t)==='marcar') t=c.text.includes('@nome')||c.text.includes('{nome}')?c.text:`👋 Oi @nome! ${c.text}`;
      c.text=t; extra=(extra?extra+'\n\n':'')+`✍️ Texto novo:\n${t}\n\n📌 A foto vai com esse texto de legenda e a pessoa marcada dentro dele.`;
    }
    salvar();
    await confirmar(extra);
    return;
  }
  await responder(sock,jid,msg,painel());
}
module.exports={load,save,get,set,format,isAdmin,detectarMidia,midiaMarcada,fotoMarcada,salvarFoto,salvarMidia,removerMidia,comandoMidia,enviar,comandoConfig,aplicarTodos,bannerPath,BANNERS,dadosDoGrupo,contarMembros,acharParticipante,idsDeParticipante,jidDeParticipante,logAmigavel};
