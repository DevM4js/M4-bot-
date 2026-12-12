// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const apis=require('../utils/apis');
const vida=require('../utils/vida');
const axios=require('axios');
module.exports={name:'receita',aliases:['receitas','comida'],description:'Receita aleatoria (TheMealDB, gratis)',
 async run(sock,msg){ try{ const r=await axios.get(apis.get('receita')+'/api/json/v1/1/random.php',{timeout:15000});
   const m=r.data.meals[0]; const ings=[]; for(let i=1;i<=20;i++){ if(m['strIngredient'+i]) ings.push(m['strIngredient'+i]+' '+(m['strMeasure'+i]||'')); }
   await sock.sendMessage(msg.key.remoteJid,{image:{url:m.strMealThumb},caption:`🍽️ *${m.strMeal}*\n🌍 ${m.strArea} | ${m.strCategory}\n\n🧂 Ingredientes:\n${ings.slice(0,10).join('\n')}\n\n📖 Modo de preparo: ${(m.strInstructions||'').slice(0,600)}`},{quoted:msg});
  }catch(e){ await responder(sock,msg.key.remoteJid,msg,vida.erro('buscar uma receita agora.')); } } };
