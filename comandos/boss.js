// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Chefões do RPG: batalha por turnos com a arma/armadura equipadas
// e o nível da pessoa. Vencer paga moedas + XP (RPG e patente);
// perder desmaia e perde um pouco das moedas. Cooldown de 10 min.
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const r=require('../utils/rpg');
const nv=require('../utils/nivel');
module.exports={name:'boss',aliases:['chefe','chefao','chefões'],description:'Lutar com um chefão e ganhar moedas + XP',
 async run(sock,msg,args){
  const {id,u}=r.resolverConta(msg,sock);
  if(!u){ await responder(sock,msg.key.remoteJid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  // $boss lista = mostra os chefões; $boss <numero> escolhe um
  const arg=(args[0]||'').toLowerCase();
  if(arg==='lista'||arg==='listar'){
    const linhas=r.BOSSES.map((b,i)=>`${i+1}. ${b.emoji} *${b.nome}* — nível ${b.nivelMin}+\n    ❤️ ${b.hp} HP • ⚔️ dano ${b.dano} • 💰 ${b.recompensa[0]}-${b.recompensa[1]} moedas • ✨ ${b.xp} XP`).join('\n');
    await responder(sock,msg.key.remoteJid,msg,`👹 *CHEFÕES DO M4 BOT*\nSeu nível RPG: ${u.level}\n\n${linhas}\n\nLutar: $boss (o mais forte do seu nível) ou $boss <número>`);
    return;
  }
  let boss=null;
  if(/^\d+$/.test(arg)) boss=r.BOSSES[parseInt(arg,10)-1]||null;
  if(!boss) boss=[...r.BOSSES].reverse().find(b=>u.level>=b.nivelMin)||r.BOSSES[0];
  if(u.level<boss.nivelMin){ await responder(sock,msg.key.remoteJid,msg,`🔒 ${boss.emoji} *${boss.nome}* pede nível RPG ${boss.nivelMin} e você tá no ${u.level}.\nTreina com $treinar e luta com chefão do seu tamanho no $boss!`); return; }
  const agora=Date.now();
  const falta=r.BOSS_COOLDOWN_MS-(agora-(u.ultimoBoss||0));
  if(falta>0){ await responder(sock,msg.key.remoteJid,msg,`👹 Os chefões ainda tão se recuperando da última luta!\nVolta em ${Math.ceil(falta/60000)} min. Enquanto isso: $trabalhar, $loja, $curar.`); return; }
  const max=r.vidaMax(u);
  if(u.vida<Math.ceil(max*0.2)){ await responder(sock,msg.key.remoteJid,msg,`❤️ Seu HP tá muito baixo pra lutar: ${u.vida}/${max}.\nUsa $curar primeiro, guerreiro!`); return; }

  // ---- Batalha por turnos ----
  let hpBoss=boss.hp, hpJogador=u.vida, turnos=0;
  const log=[];
  const danoBase=r.danoTotal(u), defesa=r.defesaTotal(u);
  const critChance=Math.min(0.9,r.criticoTotal(u)/100), esquivaChance=Math.min(0.75,r.esquivaTotal(u)/100);
  const buffsLuta=r.buffsAtivos(u).filter(b=>!b.includes('XP dobrado'));
  const xpDobrado=!!(u.buffs&&u.buffs.xpAte&&u.buffs.xpAte>agora);
  const bonusMoedasPct=(u.buffs&&u.buffs.moedasExtraPct)||0;
  while(hpBoss>0 && hpJogador>0 && turnos<40){
    turnos++;
    // Turno do jogador
    if(Math.random()<0.08){ if(log.length<6) log.push(`💨 ${boss.nome} esquivou do seu golpe!`); }
    else{
      const crit=Math.random()<critChance;
      let dano=Math.max(1,Math.round(danoBase*(0.8+Math.random()*0.4)*(crit?1.8:1)));
      hpBoss-=dano;
      if(log.length<6) log.push(`${crit?'💥 CRÍTICO!':'⚔️'} Você causou ${dano} de dano${hpBoss>0?` (chefão: ${hpBoss} HP)`:''}`);
    }
    if(hpBoss<=0) break;
    // Turno do chefão
    if(Math.random()<esquivaChance){ if(log.length<6) log.push(`💨 Você esquivou do golpe do ${boss.nome}!`); }
    else{
      let dano=Math.max(1,Math.round(boss.dano*(0.8+Math.random()*0.4))-defesa);
      hpJogador-=dano;
      if(log.length<6) log.push(`${boss.emoji} ${boss.nome} causou ${dano} de dano em você${hpJogador>0?` (seu HP: ${hpJogador})`:''}`);
    }
  }
  u.ultimoBoss=agora;
  const arma=r.itemPorId(u.equipado&&u.equipado.arma);
  const cabecalho=`👹 *CHEFÃO: ${boss.emoji} ${boss.nome}*\n${arma?`${arma.emoji} ${arma.nome} • `:''}⚔️ dano ${danoBase} • 🛡️ defesa ${defesa} • 🏅 nível ${u.level}${buffsLuta.length?`\n✨ ${buffsLuta.join(' • ')}`:''}\n${vida.SEP}\n${log.join('\n')}${turnos>6?`\n… luta de ${turnos} turnos!`:''}\n${vida.SEP}`;
  // Buffs de luta sao consumidos depois da batalha (ganhe ou perca)
  if(u.buffs){ delete u.buffs.danoExtra; delete u.buffs.defesaExtra; delete u.buffs.critExtra; delete u.buffs.moedasExtraPct; }

  if(hpBoss<=0){
    let ganho=boss.recompensa[0]+Math.floor(Math.random()*(boss.recompensa[1]-boss.recompensa[0]+1));
    if(bonusMoedasPct) ganho=Math.round(ganho*(1+bonusMoedasPct/100));
    const xpGanho=boss.xp*(xpDobrado?2:1);
    u.moedas+=ganho; u.vida=Math.max(1,hpJogador); u.vitorias++;
    r.save(id,u);
    const rpgNovo=r.addXP(id,xpGanho);
    const chatNovo=nv.addXP(id,xpGanho,msg.pushName);
    r.marcarMissao(id,'lutar');
    await responder(sock,msg.key.remoteJid,msg,
`${cabecalho}
🏆 *VITÓRIA!* Você derrotou o ${boss.nome}!
💰 +${ganho} moedas (saldo: ${rpgNovo.moedas})
✨ +${xpGanho} XP${xpDobrado?' (dobrado pelo Elixir de XP ✨)':''}${bonusMoedasPct?' 🍀 (moedas com bônus da sorte)':''}${rpgNovo.subiu?`\n🎉 SUBIU PRO NÍVEL RPG ${rpgNovo.level}!`:''}${chatNovo&&chatNovo.subiu?`\n${chatNovo.rank.emoji} Patente nova: ${chatNovo.rank.nome} Lv.${chatNovo.level}!`:''}
❤️ Seu HP: ${u.vida}/${max} — cura com $curar
Próxima luta em 10 min 👹`);
  } else {
    let perda=Math.min(u.moedas, Math.floor(u.moedas*0.05)+10);
    const iFuga=u.inventario.indexOf('pergaminhofuga');
    let fugiu=false;
    if(iFuga>=0 && perda>0){ u.inventario.splice(iFuga,1); perda=0; fugiu=true; }
    u.moedas-=perda; u.derrotas++;
    u.vida=Math.max(1,Math.floor(max*0.3));
    r.save(id,u);
    r.marcarMissao(id,'lutar');
    await responder(sock,msg.key.remoteJid,msg,
`${cabecalho}
💔 *DERROTA...* O ${boss.nome} te derrubou!
Você acordou na vila com ❤️ ${u.vida}/${max} HP${fugiu?' e o 📜 Pergaminho de Fuga te salvou: nenhuma moeda perdida!':perda?` e perdeu ${perda} moedas na fuga`:''}.
💰 Saldo: ${u.moedas} moedas
Fica mais forte: compra arma/armadura na $loja, cura com $curar e volta em 10 min! 💪`);
  }
 } };
