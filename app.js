/* instalación, uso sin conexión y pantalla siempre encendida */
const VER='24',LISTA=["anim1.glb","anim_caballo.glb","anim_duelo1.glb","anim_duelo2.glb","anim_lobo.glb","anim_lobo2.glb","armas.glb","cabalga1.mp3","cabalga2.mp3","caballo.glb","cielo0.webp","cielo1.webp","cielo2.webp","corteza.webp","derrota.mp3","efectos3.mp3","elefante.glb","heroe.glb","hierba0.webp","hierba1.webp","jefe.mp3","lobo.glb","m_caballo.glb","m_elefante.glb","m_heroe.glb","m_lobo.glb","m_naturaleza.glb","m_orc_archer.glb","m_orc_brute.glb","m_orc_grunt.glb","m_orc_shield.glb","menu.mp3","namaqualand_boulder_03_c.webp","namaqualand_boulder_03_n.webp","namaqualand_boulder_05_c.webp","namaqualand_boulder_05_n.webp","naturaleza.glb","orc_archer.glb","orc_brute.glb","orc_grunt.glb","orc_shield.glb","piel_heroe.jpg","pino0.webp","pino1.webp","pino2.webp","roble0.webp","roble1.webp","ropa_heroe.jpg","ropa_orco.jpg","s0_campo.webp","s0_campo_n.webp","s0_tierra.webp","s0_tierra_n.webp","s1_campo.webp","s1_campo_n.webp","s1_tierra.webp","s1_tierra_n.webp","s2_campo.webp","s2_campo_n.webp","s2_tierra.webp","s2_tierra_n.webp","skin_brute.jpg","skin_orc.jpg","victoria.mp3"];
if('serviceWorker' in navigator){
 navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{
  // baja y guarda todo lo que falta, para que después abra sin conexión
  const T_=matchMedia('(pointer:coarse)').matches,L=LISTA.filter(f=>T_?!LISTA.includes('m_'+f):!f.startsWith('m_'));
  const guardar=async n=>{try{let k=null;for(let i=0;i<40&&!k;i++){k=(await caches.keys()).find(n=>n==='vardun-'+VER);if(!k)await new Promise(r=>setTimeout(r,500))}if(!k)return;const c=await caches.open(k);let mal=0;for(const f of L){const u=new URL('assets/'+f,location.href).href;if(await c.match(u))continue;try{const x=await fetch(u);if(x.ok)await c.put(u,x);else mal++}catch{mal++}}if(mal&&n<8)setTimeout(()=>guardar(n+1),15000);else if(!mal)document.documentElement.dataset.guardado='1'}catch{}};
  setTimeout(()=>guardar(0),4000);navigator.storage?.persist?.().catch(()=>{})}).catch(()=>{});
}
let aviso=null;const bI=document.getElementById('bInst');
addEventListener('beforeinstallprompt',e=>{e.preventDefault();aviso=e;bI.hidden=false});
bI.onclick=async()=>{if(!aviso)return;aviso.prompt();await aviso.userChoice;aviso=null;bI.hidden=true};
addEventListener('appinstalled',()=>bI.hidden=true);
let luz=null;const encendida=async()=>{try{if(!luz&&document.visibilityState==='visible'){luz=await navigator.wakeLock?.request('screen');luz?.addEventListener('release',()=>luz=null)}}catch{}};
addEventListener('pointerdown',encendida);document.addEventListener('visibilitychange',encendida);
