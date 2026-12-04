// Sección 4 (evaluación): se escuchan los números 1 a 6 y se anota en una hoja a qué partitura (A a F) corresponde cada uno.
// No se responde en pantalla.
(function(){const M=window.Musica=window.Musica||{};M.secciones=M.secciones||{};
const LET=['A','B','C','D','E','F'];
M.secciones.partituras={titulo:'¿Cuál es la partitura?',
 montar(raiz){
  const D=M.partituras,F=M.figuras.pentagrama;
  let jug=null,fin=false;
  const compas=(p,c)=>`<div class="compas">${p.slice(c*4,c*4+4).map(t=>`<div class="celda">${F.celda(t)}</div>`).join('')}</div>`;
  const play=(k,txt)=>`<button class="btn${jug===k?' grande':''}" data-play="${k}">${jug===k?'■ Parar':txt}</button>`;
  const partitura=l=>{const p=D.patrones[l];
   return `<div class="partitura"><div class="cab"><b class="letra">${l}</b>${play('L:'+l,'▶ Oír')}</div>
   <div class="pent-wrap mini"><div class="pent libre">${F.inicio}${compas(p,0)}<div class="barra-c"></div>${compas(p,1)}<div class="final"></div></div></div></div>`;};
  function pintar(){
   if(fin){raiz.innerHTML=`<h2>¡Terminaste!</h2><p class="grande">Revisá que tu hoja tenga tu nombre y entregásela a tu docente.</p>
    <div class="barra"><button class="btn" data-acc="inicio">Volver a escuchar</button></div>`;return;}
   raiz.innerHTML=`<h2>Sección 4 · ¿Cuál es la partitura?</h2>
   <p class="aviso">🎧 Para una buena escucha, usá auriculares o un buen parlante.</p>
   <p class="aviso">✍️ En esta pantalla no se completa nada. Escuchá cada número del 1 al 6 las veces que necesites y anotá en una hoja en blanco, con tu nombre, a qué partitura (A a F) corresponde cada uno.</p>
   <p class="consigna">Cada número suena como una de las partituras, pero en otro orden. También podés escuchar las partituras para compararlas.</p>
   <div class="partituras">${LET.map(partitura).join('')}</div>
   <h3>Números para escuchar</h3>
   <div class="numeros">${D.orden.map((_,i)=>play('N:'+i,'▶ '+(i+1))).join('')}</div>
   <div class="barra"><button class="btn grande" data-acc="fin">Terminé</button></div>`;}
  raiz.onclick=ev=>{
   const p=ev.target.closest('[data-play]');
   if(p){const k=p.dataset.play;
    if(jug===k){M.audio.parar();jug=null;return pintar();}
    const patron=D.patrones[k[0]==='L'?k.slice(2):D.orden[+k.slice(2)]];
    jug=k;pintar();
    return M.audio.tocarRitmo(patron,{bpm:D.bpm,alFin:()=>{jug=null;pintar();}});}
   const a=ev.target.closest('[data-acc]');if(!a)return;
   M.audio.parar();jug=null;fin=a.dataset.acc==='fin';pintar();window.scrollTo(0,0);};
  pintar();},
 destruir(){M.audio.parar();const a=document.getElementById('app');a.onclick=null;a.onchange=null;}};
})();
