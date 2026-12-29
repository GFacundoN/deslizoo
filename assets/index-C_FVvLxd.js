var S=Object.defineProperty,e=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)S(n,r,{get:e[r],enumerable:!0});return t&1||S(n,Symbol.toStringTag,{value:`Module`}),t&2?n:Object.preventExtensions(n)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var j=[{id:`nilo`,nombre:`Tito`,lema:`El capibara`,texto:`Nada lo apura. Perdona los aterrizajes torpes.`,nivel:1,precio:0,color:`#e8a24e`,color2:`#ffe3a8`,pluma:`#7fdcca`,fis:{giro:6.4,salto:1,vel:1,tol:1.15},barras:[3,3,3]},{id:`vera`,nombre:`Mango`,lema:`El gato naranja`,texto:`Gira rapidísimo: dos piruetas donde otros hacen una.`,nivel:4,precio:900,color:`#ff5d8f`,color2:`#ffd0dc`,pluma:`#ffb067`,fis:{giro:8.6,salto:1,vel:.95,tol:.92},barras:[2,5,3]},{id:`tuco`,nombre:`Copo`,lema:`El pingüino`,texto:`Pesado y veloz. Rompe la primera piedra de cada bajada.`,nivel:8,precio:2200,color:`#4a6ab8`,color2:`#d4eefb`,pluma:`#86c4f0`,fis:{giro:5.5,salto:.95,vel:1.13,tol:1,embiste:1},barras:[5,2,2]},{id:`lumen`,nombre:`Bruno`,lema:`El oso polar`,texto:`Salta una segunda vez en el aire. Nadie entiende cómo.`,nivel:13,precio:4500,color:`#7a5cf0`,color2:`#ffe9a8`,pluma:`#b9a4ff`,fis:{giro:6.9,salto:1,vel:1.03,tol:1,doble:1},barras:[4,4,5]}],ie=[{id:`iman`,nombre:`Imán`,texto:`Atrae las estrellas cercanas`,valores:[6,8,10,13,16,20],unidad:`s`,precios:[120,260,480,800,1300]},{id:`pluma`,nombre:`Pluma`,texto:`Caés más lento y llegás más lejos`,valores:[6,8,10,12,15,18],unidad:`s`,precios:[120,260,480,800,1300]},{id:`burbuja`,nombre:`Burbuja`,texto:`Te salva de un golpe, menos si caés de cabeza`,valores:[12,18,26,38,60],unidad:`s`,precios:[200,420,760,1200]},{id:`racha`,nombre:`Racha de luz`,texto:`Rompés piedras y vas más rápido`,valores:[5,6,7.5,9,11],unidad:`s`,precios:[240,520,900,1500]},{id:`tabla`,nombre:`Tabla fina`,texto:`Más margen para aterrizar torcido`,valores:[0,4,8,12],unidad:`°`,precios:[300,700,1400]}],i={id:`vuelta`,nombre:`Segunda vuelta`,texto:`Seguís la bajada después de caer`,precio:150,max:5},a=e=>e.toLocaleString(`es-AR`),o={dist:e=>`Recorré ${a(e)} m en una bajada`,chispas:e=>`Juntá ${e} estrellas en una bajada`,chispasT:e=>`Juntá ${a(e)} estrellas en total`,piruetas:e=>`Hacé ${e} pirueta${e>1?`s`:``} en una bajada`,piruetasT:e=>`Hacé ${e} piruetas en total`,doble:e=>`Hacé ${e===2?`una pirueta doble`:e===3?`una pirueta triple`:`${e} giros en un salto`}`,cintas:e=>`Deslizate por ${e} cinta${e>1?`s`:``} en una bajada`,cintaM:e=>`Recorré ${a(e)} m sobre cintas en total`,faroles:e=>`Rebotá en ${e} farol${e>1?`es`:``} en una bajada`,farolesT:e=>`Rebotá en ${e} faroles en total`,combo:e=>`Encadená un combo de ${e}`,puntos:e=>`Sumá ${a(e)} puntos en una bajada`,rachas:e=>`Encendé la racha ${e===1?`una vez`:`${e} veces`} en una bajada`,rotas:e=>`Rompé ${e} piedra${e>1?`s`:``} en total`,mantas:e=>`Cruzá ${e===1?`un abismo`:`${e} abismos`} sobre una manta`,abismos:e=>`Saltá ${e} abismo${e>1?`s`:``} en una bajada`,perfectos:e=>`Clavá ${e} aterrizajes perfectos en una bajada`,corrientes:e=>`Subite a ${e} corriente${e>1?`s`:``} de aire en total`,objetos:e=>`Agarrá ${e} objeto${e>1?`s`:``} en una bajada`,noche:e=>`Bajá ${a(e)} m de noche en total`},s=new Set([`chispasT`,`piruetasT`,`cintaM`,`farolesT`,`rotas`,`mantas`,`corrientes`,`noche`]),c=[[[`dist`,300],[`chispas`,20],[`piruetas`,1]],[[`cintas`,1],[`dist`,600],[`chispasT`,80]],[[`piruetas`,3],[`faroles`,1],[`perfectos`,3]],[[`dist`,1e3],[`combo`,3],[`chispas`,60]],[[`abismos`,2],[`cintaM`,150],[`puntos`,2e3]],[[`rachas`,1],[`faroles`,3],[`mantas`,1]],[[`doble`,2],[`dist`,1500],[`noche`,500]],[[`rotas`,3],[`cintas`,4],[`chispas`,110]],[[`corrientes`,2],[`piruetas`,8],[`objetos`,2]],[[`puntos`,5e3],[`combo`,5],[`farolesT`,20]],[[`dist`,2200],[`mantas`,3],[`perfectos`,10]],[[`chispasT`,800],[`abismos`,5],[`rachas`,2]],[[`doble`,3],[`cintaM`,600],[`faroles`,6]],[[`piruetasT`,60],[`rotas`,10],[`dist`,2800]],[[`combo`,7],[`chispas`,220],[`noche`,2500]],[[`puntos`,1e4],[`cintas`,7],[`corrientes`,6]],[[`mantas`,8],[`piruetas`,16],[`objetos`,4]],[[`dist`,3500],[`rachas`,3],[`perfectos`,18]],[[`farolesT`,80],[`abismos`,9],[`chispas`,320]],[[`combo`,9],[`cintaM`,1800],[`rotas`,25]],[[`puntos`,18e3],[`doble`,4],[`noche`,6e3]],[[`dist`,4500],[`piruetasT`,220],[`faroles`,10]],[[`chispasT`,4e3],[`rachas`,5],[`combo`,11]],[[`puntos`,3e4],[`dist`,6e3],[`mantas`,20]]],l=c.length,u=e=>(c[e-1]??[]).map(([e,t])=>({tipo:e,meta:t,texto:o[e](t)})),d=e=>60+e*25,f=`nimbo-1`,p=()=>({chispas:0,record:0,recordDist:0,nivel:1,metas:[0,0,0],personaje:`nilo`,mios:[`nilo`],mejoras:{},vueltas:1,bajadas:0,tutorial:!1,vistos:{},ajustes:{musica:!0,efectos:!0,vibracion:!0,calidad:`auto`,tema:`auto`}}),m=p();try{let e=JSON.parse(localStorage.getItem(f));e&&Object.assign(m,e,{ajustes:{...m.ajustes,...e.ajustes}})}catch{}var h=()=>{try{localStorage.setItem(f,JSON.stringify(m))}catch{}},g=()=>{let e=m.ajustes;Object.assign(m,p(),{ajustes:e}),h()},_=e=>m.mejoras[e]??0,v=()=>j.find(e=>e.id===m.personaje);function y(e){let t=m.record,n={nuevoRecord:e.puntos>t,cumplidas:[],subio:!1,premio:0,metas:u(m.nivel)};m.chispas+=e.chispas-(e.yaPagadas||0),m.record=Math.max(t,e.puntos),m.recordDist=Math.max(m.recordDist,e.dist),m.bajadas++;let r={chispasT:e.chispas,piruetasT:e.piruetas,farolesT:e.faroles};return n.antes=[...m.metas],n.metas.forEach((t,i)=>{if(m.metas[i]>=t.meta)return;let a=Math.floor(r[t.tipo]??e[t.tipo]??0);m.metas[i]=s.has(t.tipo)?m.metas[i]+a:Math.max(m.metas[i],a),m.metas[i]>=t.meta&&n.cumplidas.push(i)}),n.ahora=[...m.metas],n.metas.length&&n.metas.every((e,t)=>m.metas[t]>=e.meta)&&(n.subio=!0,n.premio=d(m.nivel),m.chispas+=n.premio,m.nivel=Math.min(l+1,m.nivel+1),m.metas=[0,0,0]),h(),n}var b=()=>{let e=document.documentElement.dataset.tema,t=ponerTema(m.ajustes.tema)?`oscuro`:`claro`;e!==t&&x?.(t===`oscuro`)},x,t=e=>{x=e},C=()=>document.documentElement.dataset.tema===`oscuro`;matchMedia(`(prefers-color-scheme: dark)`).addEventListener(`change`,()=>{m.ajustes.tema===`auto`&&b()});var w=e=>()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296},T=(e,t,n)=>e<t?t:e>n?n:e,E=(e,t,n)=>e+(t-e)*n,D=(e,t,n)=>{let r=T((n-e)/(t-e),0,1);return r*r*(3-2*r)},O=e=>Math.atan2(Math.sin(e),Math.cos(e)),k=[{id:`pirueta`,nombre:`Pirueta`,desde:0,puntos:20},{id:`tirabuzon`,nombre:`Tirabuzón`,desde:400,puntos:30,texto:`Girás también de costado`},{id:`molinete`,nombre:`Molinete`,desde:1e3,puntos:40,texto:`La tabla da vueltas bajo tus pies`},{id:`estrella`,nombre:`Estrella`,desde:1800,puntos:50,texto:`Girás con los brazos bien abiertos`},{id:`cometa`,nombre:`Cometa`,desde:2800,puntos:70,texto:`Todo junto y a pura velocidad`}],A=e=>1-Math.exp(-Math.max(0,e-1800)/3500),n=(e,t,n,r,i,a={})=>({id:e,nombre:t,estacion:n,base:r,aire:i,viento:0,nube:0,nieve:0,aurora:0,luces:0,tormenta:1,...a}),M=[n(`dunas`,`Dunas de Nácar`,`Verano`,0,`arena`,{roca:`#c2708f`}),n(`nubes`,`Mar de Nubes`,`Primavera`,1,`hojitas`,{roca:`#8d86c9`,nube:1}),n(`cumbres`,`Cumbres de Cristal`,`Invierno`,2,`nieve`,{roca:`#7fb4ff`,viento:1,nieve:1,aurora:1}),n(`cerezos`,`Valle de Cerezos`,`Primavera`,1,`petalos`,{roca:`#9a93b8`,nieve:.9,nube:.35}),n(`arces`,`Bosque de Arces`,`Otoño`,1,`hojas`,{roca:`#8a6a6e`,viento:.6,tormenta:1.4}),n(`lavanda`,`Ciudad Lavanda`,`Primavera`,1,`lilas`,{roca:`#a49ab8`,luces:.12,fuegos:1}),n(`neon`,`Ciudad de Neón`,`Invierno`,2,`luces`,{roca:`#5a54a8`,luces:.55,tormenta:2.4,llueve:1,fuegos:1}),n(`canon`,`Cañón Pintado`,`Verano`,0,`arena`,{roca:`#b8604a`,viento:.4,tormenta:.5}),n(`bahia`,`Bahía del Faro`,`Verano`,0,`polen`,{roca:`#8c9cb4`,nube:.3,viento:.8}),n(`volcan`,`Volcán Despierto`,`Otoño`,0,`brasas`,{roca:`#4a3448`,luces:.8,tormenta:1.4,llueve:0})],N=M.length;function ee(e=Math.random,t=[]){let n=[],r=()=>{let r=n.length?n.slice(-4):t,i=M.map((e,t)=>t);for(let t=N-1;t>0;t--){let n=Math.floor(e()*(t+1));[i[t],i[n]]=[i[n],i[t]]}n.push(...i.filter(e=>!r.includes(e)),...i.filter(e=>r.includes(e)))};return e=>{for(;n.length<=e;)r();return n[Math.max(0,e)]}}var P=10.6,te=e=>{let t=Math.max(0,e)/520,n=Math.floor(t);return[n,D(390,520,(t-n)*520)]};function ne(e,t){let[n,r]=te(e),i=Array(N).fill(0);return i[t(n)]+=1-r,i[t(n+1)]+=r,i}var re=class{constructor(e=1,{zen:t=!1,ruta:n=ee(w(e+7))}={}){this.r=w(e),this.zen=t,this.ruta=n,this.nudos=[{x:-80,y:14,m:-.12},{x:0,y:0,m:-.2}],this.abismos=[],this.piedras=[],this.cintas=[],this.faroles=[],this.chispas=[],this.objetos=[],this.corrientes=[],this.adornos=[],this.peligros=[],this.i=0,this.ultimo=``,this.proxObjeto=260,this.adornado=-70,this.serie=0,this.punto(26,-8,-.36),this.punto(26,-8,-.2),this.arco(this.fin-12,6,1),this.punto(20,-4,-.12)}get fin(){return this.nudos[this.nudos.length-1].x}get base(){return this.nudos[this.nudos.length-1].y}entre(e,t){return e+this.r()*(t-e)}punto(e,t,n){let r=this.nudos[this.nudos.length-1];this.nudos.push({x:r.x+e,y:r.y+t,m:n})}buscar(e){let t=this.nudos,n=this.i;for(n>t.length-2&&(n=t.length-2);n>0&&t[n].x>e;)n--;for(;n<t.length-2&&t[n+1].x<=e;)n++;return this.i=n}altura(e){let t=this.buscar(e),n=this.nudos[t],r=this.nudos[t+1],i=r.x-n.x,a=(e-n.x)/i;if(a<0)return n.y+(e-n.x)*n.m;if(a>1)return r.y+(e-r.x)*r.m;let o=a*a,s=o*a;return(2*s-3*o+1)*n.y+(s-2*o+a)*i*n.m+(3*o-2*s)*r.y+(s-o)*i*r.m}pendiente(e){let t=this.buscar(e),n=this.nudos[t],r=this.nudos[t+1],i=r.x-n.x,a=T((e-n.x)/i,0,1),o=a*a;return((6*o-6*a)*n.y+(3*o-4*a+1)*i*n.m+(6*a-6*o)*r.y+(3*o-2*a)*i*r.m)/i}abismoEn(e){for(let t of this.abismos)if(e>t.a&&e<t.b)return t;return null}arco(e,t,n){for(let r=0;r<t;r++){let i=t>1?r/(t-1):.5,a=e+r*1.7;this.chispas.push({x:a,y:null,sobre:1+Math.sin(i*Math.PI)*n})}}piedra(e,t=this.entre(.55,.85)){this.zen||this.piedras.push({x:e,r:t,id:++this.serie,giro:this.r()*6})}rueda(e,t,n){this.zen||this.peligros.push({tipo:`rueda`,x:e,hasta:t,v:this.entre(5,6.6),r:this.entre(.74,.92),pica:n,alto:0,t:0,id:++this.serie,giro:this.r()*6})}erizo(e){this.zen||this.peligros.push({tipo:`erizo`,x:e,r:.78,y:this.altura(e)+4,y0:this.altura(e)+4,fase:this.r()*6,t:0,id:++this.serie})}cinta(e,t,n,r,i,a=`luz`){let o=t-e;this.cintas.push({a:e,b:t,tipo:a,id:++this.serie,y:t=>{let a=(t-e)/o;return n+(r-n)*a-Math.sin(a*Math.PI)*i},m:t=>(r-n)/o-Math.cos((t-e)/o*Math.PI)*Math.PI/o*i})}tramo(){let e=this.fin,t=T(e/2800,0,1),n=A(e),r=ne(e,this.ruta).reduce((e,t,n)=>e+t*M[n].viento,0),i=this.r,a={ondas:3-t*1.6-n*.9,cuesta:2.4-n*1.2,piedras:e>110?2.8+t*2.6+n*3.4:0,cinta:e>130?2.2:0,faroles:e>320?1.5:0,abismo:e>240?2.1+t*2.2+n*1.2:0,manta:e>520?.9:0,corriente:e>600?.3+r*1.3:0,rampa:1.3,trampolin:e>500?1.1:0,ruedas:e>700?1.2+t*1.2+n*2.2:0,erizos:e>1100?1.2+n*2:0,escalera:e>1500?.8+n*.5:0,islas:e>1700?1+n*1.8:0,zigzag:e>2300?1.2+n*2.6:0};a[this.ultimo]=(a[this.ultimo]||0)*.25;let o=Object.values(a).reduce((e,t)=>e+t)*i(),s=`ondas`;for(let e in a)if((o-=a[e])<=0){s=e;break}if(this.ultimo=s,ae[s].call(this,t,n),this.fin>this.proxObjeto){let e=[`iman`,`pluma`,`burbuja`][Math.floor(i()*3)],t=this.fin-9;this.objetos.push({x:t,y:this.altura(t)+2.6,tipo:e,id:++this.serie}),this.proxObjeto=this.fin+this.entre(420,700)}}ondas(){let e=1+Math.floor(this.r()*2);for(let t=0;t<e;t++){let e=this.entre(22,32);this.punto(e,-e*this.entre(.36,.46),-.08),this.r()<.6&&this.arco(this.fin-e*.6,5,1.6),this.punto(this.entre(13,18),this.entre(1,2.6),.14),this.punto(12,-1.2,-.34)}}cuesta(){this.punto(18,-6.5,-.52);let e=this.fin;this.punto(this.entre(26,44),-this.entre(14,20),-.42),this.arco(e+6,8,.4),this.punto(20,-4,-.05),this.punto(12,0,.02),this.punto(12,-2,-.3)}rampa(){this.punto(24,-11,-.3),this.punto(16,1.2,.34),this.arco(this.fin+3,7,4.2),this.punto(9,.4,-.36),this.punto(26,-12,-.46),this.punto(18,-5,-.18)}piedras_(e,t){let n=this.fin;this.punto(e*t+14,-(e*t+14)*.3,-.26);for(let r=0;r<e;r++){let e=n+10+r*t;this.piedra(e),this.r()<.55&&this.chispas.push(...[-1.7,0,1.7].map(t=>({x:e+t,y:null,sobre:2.9-Math.abs(t)*.3})))}}faroles_(e){let t=this.fin+12;this.punto(e*9.5+34,-(e*9.5+34)*.34,-.3);for(let n=0;n<e;n++){let e=t+n*9.5;this.faroles.push({x:e,y:this.altura(e)+3+n*.5,id:++this.serie,usado:!1})}}cinta_(){let e=this.fin,t=this.entre(24,46);this.punto(t+34,-(t+34)*.33,-.28);let n=e+13,r=n+t;this.cinta(n,r,this.altura(n)+2.1,this.altura(r)+this.entre(2.4,4),this.entre(.4,1.6));for(let e=n+4;e<r-1;e+=2.4)this.chispas.push({x:e,y:this.cintas[this.cintas.length-1].y(e)+1})}hueco(e,t){this.punto(20,-7,-.2),this.punto(13,1.4,.2);let n=this.fin;return this.punto(e,-t,-.34),this.abismos.push({a:n,b:n+e,id:++this.serie}),n}abismo(e){let t=this.entre(7.5+e*1.5,10+e*4.5),n=this.hueco(t,2.4+t*.16);for(let e=0;e<5;e++)this.chispas.push({x:n+t*(e+.5)/5,y:this.altura(n)+2+Math.sin((e+.5)/5*Math.PI)*1.4});this.punto(26,-9,-.32),this.punto(14,-3.5,-.16)}mantaTramo(){let e=this.entre(36,54),t=this.hueco(e,7.5),n=this.altura(t)-.5;this.cinta(t+.6,t+e-5,n,n-2.4,1.6,`manta`);let r=this.cintas[this.cintas.length-1];for(let n=t+6;n<t+e-6;n+=2.6)this.chispas.push({x:n,y:r.y(n)+1.1+Math.floor((n-t)/13)%2*1.5});this.punto(28,-10,-.3),this.punto(12,-3,-.15)}corriente(){let e=this.entre(17,22),t=this.hueco(e,4),n=this.altura(t);this.corrientes.push({a:t+1.5,b:t+e*.72,y:n,id:++this.serie});for(let r=0;r<7;r++)this.chispas.push({x:t+3+r*(e-5)/7,y:n+2.4+Math.sin((r+.5)/7*Math.PI)*3});this.punto(30,-11,-.32),this.punto(12,-3,-.15)}piedrasTramo(e){this.piedras_(1+Math.floor(this.r()*(1.9+e*2.1)),this.entre(25-e*4,31-e*4))}trampolin(){this.punto(30,-16,-.52),this.punto(17,2.6,.56);let e=this.fin;this.punto(7,.8,-.5),this.punto(38,-25,-.62),this.punto(26,-12,-.3),this.punto(16,-3.5,-.14);let t=this.altura(e);for(let n=0;n<9;n++){let r=n*3;this.chispas.push({x:e+3+r,y:t+1.6+r*.5-r*r*.034})}}escalera(){for(let e=0;e<3;e++)this.punto(22,-10.5,-.32),this.punto(14,1.2,.38),this.arco(this.fin+3,5,3.6),this.punto(8,.3,-.4);this.punto(26,-13,-.44),this.punto(18,-5,-.18)}ruedasTramo(e,t){let n=this.fin,r=this.r()<t*.6?2:1,i=62+r*26;this.punto(i,-i*.3,-.27);for(let e=0;e<r;e++)this.rueda(n+24+e*32,n+i-6,this.r()<t*.7)}erizosTramo(e,t){let n=this.fin,r=1+Math.floor(this.r()*(1.6+t*1.9)),i=28+r*13;this.punto(i,-i*.3,-.28);for(let e=0;e<r;e++)this.erizo(n+24+e*13);for(let e=n+20;e<n+22+r*13;e+=2.4)this.chispas.push({x:e,y:null,sobre:.9})}islas(e,t){let n=this.entre(7,8.4+t),r=this.hueco(n,2.6),i=this.entre(25,30);for(let e=0;e<4;e++)this.chispas.push({x:r+n*(e+.5)/4,y:this.altura(r)+2.6});this.punto(i,-i*.24,-.2);let a=this.fin;this.punto(n,-3,-.34),this.abismos.push({a,b:a+n,id:++this.serie}),this.punto(28,-10,-.32),this.punto(14,-3.5,-.16)}zigzag(){let e=this.fin,t=this.entre(27,31),n=26+t*2.6;this.punto(n,-n*.3,-.27),this.piedra(e+14),this.erizo(e+14+t),this.piedra(e+14+t*2)}cinta_tramo(){this.cinta_()}farolesTramo(){this.faroles_(2+Math.floor(this.r()*3))}adornar(e){let t=this.r;for(;this.adornado<e;){let e=this.adornado+=this.entre(1.5,4.6),n=ne(e,this.ruta),r=t(),i=0,a=0;for(;i<N-1&&!((a+=n[i])>r);i++);let o=t()<.52,s=[[1,1,3],[1,2,1],[2,3,1]][i]??[1,2,3];this.adornos.push({x:e,z:o?this.entre(3.2,11):this.entre(-3.4,-1.4),b:i,k:o?s[Math.floor(t()*3)]:Math.floor(t()*5),s:this.entre(.75,1.25)*(o?.8:1),v:t()<.5?1:-1})}}generarHasta(e){for(;this.fin<e+60;)this.tramo();this.adornar(e);for(let e of this.chispas)e.y===null&&(e.y=this.altura(e.x)+e.sobre)}limpiar(e){let t=t=>t.filter(t=>(t.b??t.x)>e);if(this.nudos.length>400){let t=this.nudos.findIndex(t=>t.x>e-100);t>2&&(this.nudos.splice(0,t-2),this.i=0)}this.abismos=t(this.abismos),this.piedras=t(this.piedras),this.cintas=t(this.cintas),this.faroles=t(this.faroles),this.chispas=this.chispas.filter(t=>t.x>e&&!t.tomada),this.objetos=t(this.objetos),this.corrientes=t(this.corrientes),this.peligros=t(this.peligros),this.adornos=this.adornos.filter(t=>t.x>e)}},r=re.prototype,ae={ondas:r.ondas,cuesta:r.cuesta,rampa:r.rampa,piedras:r.piedrasTramo,cinta:r.cinta_tramo,faroles:r.farolesTramo,abismo:r.abismo,manta:r.mantaTramo,corriente:r.corriente,trampolin:r.trampolin,escalera:r.escalera,ruedas:r.ruedasTramo,erizos:r.erizosTramo,islas:r.islas,zigzag:r.zigzag},oe=1/120,F=Math.PI*2,I={iman:6,pluma:6,burbuja:12,racha:5,tabla:0},se=class{constructor({semilla:e=1,fis:t,equipo:n=I,zen:r=!1,ruta:i,suave:a=0,emitir:o=()=>{}}){this.t=new re(e,{zen:r,ruta:i}),this.fis=t,this.equipo=n,this.zen=r,this.suave=a,this.emitir=o,this.t.generarHasta(160),Object.assign(this,{x:0,y:this.t.altura(0),v:12,vx:12,vy:0,ang:-.2,angV:0,enSuelo:!0,cinta:null,viva:!0,reloj:0,aire:0,vuelta:0,sostenido:!1,antes:!1,doble:t.doble||0,embiste:t.embiste||0,medidor:0,racha:0,iman:0,pluma:0,burbuja:0,amparo:0,combo:[],empuje:0,coyote:0,espera:0,noche:0,aplasta:0,ultimaCinta:0}),this.orden=[k[0]],this.sabe=1,this.turno=0,this.e={puntos:0,extra:0,dist:0,chispas:0,piruetas:0,doble:0,cintas:0,cintaM:0,faroles:0,combo:0,rachas:0,rotas:0,mantas:0,abismos:0,perfectos:0,corrientes:0,objetos:0,noche:0}}get velocidad(){return this.enSuelo?this.v:Math.hypot(this.vx,this.vy)}saltar(e=P*this.fis.salto){if(this.enSuelo){let t=this.cinta?this.cinta.m(this.x):this.t.pendiente(this.x),n=1/Math.hypot(1,t);this.vx=this.v*n,this.vy=Math.max(this.v*t*n,-3.4)+e,this.cinta&&this.soltarCinta()}else this.vy=Math.max(this.vy,0)*.3+e;this.enSuelo=!1,this.aire=0,this.coyote=0,this.emitir(`salto`,this)}repartir(){let e=this.sabe;this.orden=k.slice(0,e).map((t,n)=>k[(this.turno+n)%e])}soltarCinta(){this.cinta=null,this.espera=.16,this.emitir(`sueltaCinta`,this)}sumar(e,t){this.combo.push({nombre:e,puntos:t}),this.emitir(`truco`,{nombre:e,puntos:t,n:this.combo.length})}cerrarCombo(e){let t=this.combo.length;if(!t)return;let n=this.combo.reduce((e,t)=>e+t.puntos,0)*t;this.zen||(this.e.extra+=n),this.e.combo=Math.max(this.e.combo,t),this.empuje=Math.min(5,.8+t*.8),this.medidor=Math.min(1,this.medidor+.13*t+(e?.06:0)),this.emitir(`combo`,{n:t,suma:n,trucos:this.combo}),this.combo=[],this.medidor>=1&&(this.racha<=0&&(this.e.rachas++,this.emitir(`racha`,this)),this.racha=this.equipo.racha,this.medidor=.999)}paso(e,t=oe){if(!this.viva)return this.caida(t);let n=this.t,r=this.e;this.reloj+=t;let i=e&&!this.antes;this.antes=e,i&&(this.pedido=.13);for(let e of[`racha`,`iman`,`pluma`,`burbuja`,`amparo`,`espera`,`coyote`,`pedido`,`aplasta`])this[e]>0&&(this[e]-=t,this[e]<=0&&(this[e]=0,e===`racha`&&(this.medidor=.15,this.emitir(`finRacha`,this)),e===`burbuja`||e===`iman`||e===`pluma`)&&this.emitir(`finObjeto`,e));if(this.pedido>0&&(this.enSuelo||this.coyote>0?(this.saltar(),this.pedido=0):i&&this.doble>0&&this.aire>.16&&(this.doble--,this.saltar(P*.86),this.emitir(`doble`,this),this.pedido=0)),this.empuje=Math.max(0,this.empuje-t*1.1),this.enSuelo?this.rodar(t):this.volar(e,t),!this.viva)return;this.tocar(t),r.dist=Math.max(r.dist,this.x),r.puntos=Math.floor(r.dist)+r.extra,this.noche>.6&&(r.noche+=this.vx*t);let a=k[this.sabe];a&&r.dist>=a.desde&&(this.sabe++,this.emitir(`trucoNuevo`,a),this.enSuelo&&(this.turno=this.sabe-1,this.repartir())),this.racha<=0&&(this.medidor=Math.max(0,this.medidor-t*.006)),n.generarHasta(this.x+130)}rodar(e){let t=this.t,n=this.cinta,r=n?n.m(this.x):t.pendiente(this.x),i=Math.hypot(1,r),a=r/i,o=1/i,s=(this.racha>0?3.4:0)+this.empuje*.7+T(this.x/2800,0,1)*3.6+A(this.x)*1.4+(n?1.6:0);this.v+=(-24*a*.55*this.fis.vel+s-.0128*this.v*this.v)*e,this.v=T(this.v,10,32),this.vx=this.v*o,this.vy=this.v*a;let c=this.x+this.vx*e;if(n){this.e.cintaM+=this.vx*e,this.enCinta+=this.vx*e,this.x=c,this.y=n.y(c),this.ang+=O(Math.atan(r)-this.ang)*Math.min(1,e*14),c>=n.b&&(this.soltarCinta(),this.enSuelo=!1,this.aire=0,this.coyote=.12,this.vy+=1.2);return}let l=t.pendiente(c),u=(l-r)/Math.max(1e-6,c-this.x)*o*o*o;this.x=c;let d=t.abismoEn(c);if((d||this.v*this.v*u<-24*o*1.5)&&(this.enSuelo=!1,this.aire=0,this.coyote=.11,d)){this.y+=this.vy*e;return}this.y=t.altura(c);let f=Math.atan(l);this.angV=O(f-this.ang)*16,this.ang+=O(f-this.ang)*Math.min(1,e*16)}volar(e,t){let n=this.t,r=24*(this.pluma>0&&this.vy<2?.5:1),i=this.y,a=this.x;this.aire+=t;for(let e of n.corrientes)this.x>e.a&&this.x<e.b&&this.y<e.y+8&&(this.vy+=(this.vy<9?62:24)*t,e.usada||(e.usada=!0,this.e.corrientes++,this.sumar(`Corriente`,30),this.emitir(`corriente`,e)));this.vy-=r*t,this.x+=this.vx*t,this.y+=this.vy*t;let o=Math.atan(n.pendiente(this.x));if(e&&this.aire>.07)this.angV+=(this.fis.giro-this.angV)*Math.min(1,t*13);else{this.angV*=Math.exp(-7*t);let e=O(Math.max(o,Math.atan2(this.vy,this.vx)*.5)-this.ang);Math.abs(e)<.8&&(this.angV+=T(e*20,-13,13)*t*2.2)}let s=this.angV*t;if(this.ang+=s,this.angV>1.6&&(this.vuelta+=s),this.vuelta>F*((this.cuenta||0)+.86)&&(this.cuenta=(this.cuenta||0)+1,this.emitir(`giro`,{n:this.cuenta,truco:this.orden[(this.cuenta-1)%this.orden.length]})),this.espera<=0){for(let e of n.cintas)if(this.x>e.a&&this.x<e.b){let t=e.y(Math.max(e.a,a)),n=e.y(this.x);if(i>=t-.12&&this.y<=n&&this.vy<this.vx*e.m(this.x)+.5){if(this.aterrizar(Math.atan(e.m(this.x)),e)){this.y=n;return}if(!this.viva)return}}}let c=n.abismoEn(this.x),l=n.altura(this.x);if(c)this.y<Math.min(n.altura(c.a),n.altura(c.b))-11&&this.golpe(`abismo`);else if(this.y<=l){if(l-this.y>1.5&&n.abismoEn(a-1)){this.golpe(`borde`);return}this.y=l,this.aterrizar(o,null)}}aterrizar(e,t){let n=Math.abs(O(this.ang-e)),r=(.64-.1*T(this.x/2800,0,1))*this.fis.tol*(this.racha>0?1.25:1)+this.equipo.tabla*Math.PI/180,i=Math.floor((this.vuelta+.95)/F);if(n>1.75&&!this.zen)return t&&t.tipo===`luz`?!1:(this.morir(`cabeza`),!0);if(n>r){if(t&&t.tipo===`luz`)return!1;if(this.x>this.suave&&this.golpe(`torcido`),!this.viva)return!0;this.ang=e}let a=n<.2&&this.aire>.5;this.enSuelo=!0;let o=Math.cos(e),s=Math.sin(e);if(this.golpeV=Math.max(0,-(this.vy*o-this.vx*s)),this.v=Math.max(10,this.vx*o+this.vy*s*.75),this.aplasta=.28,i>0){this.e.piruetas+=i,this.e.doble=Math.max(this.e.doble,i);let e=Array.from({length:i},(e,t)=>this.orden[t%this.orden.length]);this.sumar(i===1?e[0].nombre:i===2?`Pirueta doble`:i===3?`Pirueta triple`:`${i} giros`,i*e.reduce((e,t)=>e+t.puntos,0)),this.turno+=i}return this.aire>2.1&&!t&&this.sumar(`Vuelo largo`,25),this.saltoAbismo&&=null,a&&!t&&(this.e.perfectos++,i||this.combo.length)&&this.sumar(`Perfecto`,15),this.repartir(),this.vuelta=0,this.cuenta=0,this.angV=0,this.doble=this.fis.doble||0,this.emitir(`aterriza`,{perfecto:a,fuerza:this.golpeV,cinta:t}),t?(this.cinta=t,this.enCinta=0,t.usada||(t.usada=!0,t.tipo===`manta`?(this.e.mantas++,this.sumar(`Lomo de manta`,40)):(this.e.cintas++,this.sumar(`Cinta de luz`,25))),this.emitir(`cinta`,t)):this.cerrarCombo(a),!0}tocar(e){let t=this.t,n=this.e,r=this.y+1;for(let e of t.abismos)!e.usado&&this.x>e.b&&(e.usado=!0,n.abismos++);for(let e of t.piedras){if(e.rota||Math.abs(e.x-this.x)>e.r+.35)continue;let r=t.altura(e.x);if(!(this.y>r+e.r*1.05)){if(this.racha>0||this.embiste>0||this.amparo>0)this.racha<=0&&this.amparo<=0&&this.embiste--,e.rota=!0,n.rotas++,this.zen||(n.extra+=25),this.emitir(`rompe`,e);else if(e.rota=!0,this.golpe(`piedra`),!this.viva)return}}if(this.peligros(e),!this.viva)return;for(let e of t.faroles)!e.usado&&Math.hypot(e.x-this.x,e.y-r)<1.75&&!this.enSuelo&&(e.usado=!0,this.vy=11.4,this.vx=Math.max(this.vx,13),this.aire=Math.min(this.aire,.2),n.faroles++,this.sumar(`Farol`,20),this.doble=this.fis.doble||0,this.emitir(`farol`,e));let i=this.iman>0?8.5:1.55;for(let a of t.chispas){if(a.tomada)continue;let t=this.x-a.x,o=r-a.y;if(Math.abs(t)>9.5)continue;let s=Math.hypot(t,o);if(s<1.45)a.tomada=!0,n.chispas++,this.emitir(`chispa`,a);else if(s<i||a.atraida){a.atraida=!0;let n=Math.min(1,e*11);a.x+=t*n+this.vx*e,a.y+=o*n}}for(let e of t.objetos)!e.tomado&&Math.hypot(e.x-this.x,e.y-r)<2.1&&(e.tomado=!0,this[e.tipo]=this.equipo[e.tipo],n.objetos++,this.emitir(`objeto`,e));(this.poda=(this.poda||0)+e)>2&&(this.poda=0,t.limpiar(this.x-70))}peligros(e){let t=this.t,n=this.e;for(let r of t.peligros){if(r.rota||r.x<this.x-12||r.x>this.x+60)continue;r.t+=e;let i,a;if(r.tipo===`rueda`?(r.x<r.hasta?r.x-this.x<48&&(r.x+=r.v*e,r.giro-=r.v*e/r.r):r.v=0,r.alto=r.pica&&r.v?Math.abs(Math.sin(r.t*2.7))*1.5:0,i=t.altura(r.x)+r.alto+r.r,a=Math.hypot(r.x-this.x,i-this.y-.6)-r.r-.32):(r.y=i=r.y0+Math.sin(r.t*1.9+r.fase)*.45,a=Math.hypot(r.x-this.x,i-this.y-1)-r.r-.55),r.minima=Math.min(r.minima??9,a),a<0){if(this.racha>0||this.embiste>0||this.amparo>0)this.racha<=0&&this.amparo<=0&&this.embiste--,r.rota=!0,n.rotas++,this.zen||(n.extra+=25),this.emitir(`rompe`,r);else if(r.rota=!0,this.golpe(r.tipo),!this.viva)return}else!r.pasada&&this.x>r.x+r.r&&(r.pasada=!0,!this.enSuelo&&r.minima<.5&&this.sumar(`Por un pelo`,15))}}golpe(e){if(this.zen||this.amparo>0&&e!==`abismo`&&e!==`borde`)return this.rescatar(e);if(this.burbuja>0)return this.burbuja=0,this.emitir(`salva`,this),this.rescatar(e);this.morir(e)}morir(e){this.viva=!1,this.causa=e,this.angV=9,this.combo=[],e!==`abismo`&&(this.vy=7,this.vx*=.55),this.emitir(`caida`,e)}rescatar(e){let t=this.t;this.amparo=1.6,this.vuelta=0,this.cuenta=0,this.angV=0;let n=t.abismoEn(this.x)??(e===`borde`?t.abismoEn(this.x-2):null);if(n||e===`abismo`){let e=n?n.b:this.x;this.x=e+1,this.y=t.altura(this.x)+5,this.vx=13,this.vy=1,this.enSuelo=!1,this.aire=.3}else this.y=t.altura(this.x),this.v=Math.max(10,this.velocidad*.8),this.enSuelo=!0;this.ang=Math.atan(t.pendiente(this.x)),this.emitir(`rescate`,this)}seguir(){this.viva=!0,this.cinta=null,this.antes=!0,this.pedido=0,this.racha=0,this.medidor=0,this.x=Math.max(this.x,1),this.rescatar(this.causa),this.amparo=3}caida(e){if(this.reloj+=e,this.vy-=24*e,this.x+=this.vx*e,this.y+=this.vy*e,this.ang+=this.angV*e,this.causa===`abismo`)return;let t=this.t.abismoEn(this.x)?-1e9:this.t.altura(this.x);this.y<t+.3&&(this.y=t+.3,this.vy=Math.abs(this.vy)*.3,this.vx*=Math.exp(-5*e),this.angV*=Math.exp(-6*e),this.vx<.4&&(this.vx=0))}biomas(){return ne(this.x,this.t.ruta)}};function ce(e,t={}){let n=e.t;if(e.enSuelo){if(t.solto===!1)return t.solto=!0,!1;let r=!1,i=e.vx;for(let a of n.piedras)!a.rota&&a.x>e.x&&a.x-e.x<i*(t.lerdo||.24)+a.r&&(r=!0);for(let t of n.abismos)t.a>e.x&&t.a-e.x<1.6&&!n.cintas.some(e=>e.tipo===`manta`&&Math.abs(e.a-t.a)<2)&&(r=!0);for(let a of n.peligros)a.tipo===`rueda`&&!a.rota&&a.x>e.x&&a.x-e.x<(i-a.v)*(t.lerdo||.24)+a.r+.6&&a.alto<1&&(r=!0);let a=n.peligros.some(t=>t.tipo===`erizo`&&!t.rota&&t.x>e.x-1&&t.x-e.x<i*1.15);if(!e.cinta&&!a)for(let t of n.cintas)t.tipo===`luz`&&t.a-e.x<i*.32&&t.a>e.x&&(r=!0);return!r&&!a&&t.audaz&&!e.cinta&&n.pendiente(e.x)>.1&&n.pendiente(e.x+8)<0&&(r=!0),!r&&e.cinta&&e.cinta.b-e.x<1&&(r=!0),r?(t.solto=!1,t.gira=!1,!0):!1}if(t.solto===!1&&e.aire<.05)return!0;let r=e.x,i=e.y,a=e.vy,o=0;for(;o<3&&(i>n.altura(r)||n.abismoEn(r));)r+=e.vx*.03,a-=.72,i+=a*.03,o+=.03;let s=Math.atan(n.pendiente(r)),c=((s-e.ang)%6.2832+6.2832)%6.2832;return t.gira?(c<.35||c>5.9)&&(t.gira=!1):t.audaz&&(c>5.4?c-6.2832+6.2832:c<.6?c+6.2832:c)/e.fis.giro<o-.3&&(t.gira=!0),Math.abs(O(e.ang-s))>.9&&c/e.fis.giro<o||!!t.gira}var le=/JuegoAndroid/.test(navigator.userAgent),ue=le||matchMedia(`(display-mode: fullscreen), (display-mode: standalone)`).matches&&matchMedia(`(pointer: coarse)`).matches,de=le||ue&&/Android/.test(navigator.userAgent),fe=110,pe=8e3,me={st:`top`,sr:`right`,sb:`bottom`,sl:`left`},he={w:innerWidth,h:innerHeight},ge=document.documentElement,_e={},ve,ye=0,be=``;function xe(e=!1){let t=innerWidth,n=innerHeight,r=he,i=r.w+`x`+r.h;de&&!e&&t>n==r.w>r.h&&r.w-t<=fe&&r.h-n<=fe&&(t=Math.max(t,r.w),n=Math.max(n,r.h)),clearTimeout(ye),(t>innerWidth||n>innerHeight)&&(ye=setTimeout(xe,pe,!0)),r.w=t,r.h=n,de&&(ge.dataset.fija=``,ge.style.setProperty(`--pw`,t+`px`),ge.style.setProperty(`--ph`,n+`px`)),function(e){let t=window.visualViewport,n=!t||Math.abs(t.scale-1)>.01||document.activeElement?.matches(`input, textarea`)?innerHeight:Math.min(innerHeight,t.height+t.offsetTop),r=de?he.h:document.body.offsetHeight,i=Math.max(0,Math.round(r-n));if(ge.style.setProperty(`--tapa`,i+`px`),!de)return;ve||(ve=document.createElement(`i`),ve.style.cssText=`position:fixed;visibility:hidden;${Object.values(me).map(e=>`padding-${e}:env(safe-area-inset-${e}, 0px)`).join(`;`)}`,document.body.append(ve),new ResizeObserver(()=>xe()).observe(ve,{box:`border-box`}));let a=getComputedStyle(ve),o=_e[e]??={};for(let e in me){let t=parseFloat(a.getPropertyValue(`padding-`+me[e]))||0;o[e]=Math.min(o[e]??999,t),ge.style.setProperty(`--`+e,(e===`sb`?t+i:e===`sr`?t+Math.max(0,he.w-innerWidth):o[e])+`px`)}}(t>n);let a=[`--tapa`,`--st`,`--sr`,`--sb`,`--sl`].map(e=>ge.style.getPropertyValue(e)).join();a!==be&&(be=a,dispatchEvent(new Event(`margenes`))),i!==t+`x`+n&&dispatchEvent(new Event(`pantalla`))}var L=()=>xe();xe();for(let e of[`resize`,`orientationchange`,`pageshow`])addEventListener(e,L);if(window.visualViewport?.addEventListener(`resize`,L),ue)for(let e of[100,400,1500,4e3])setTimeout(L,e);var Se=1e3,Ce=1001,we=1002,Te=1003,R=1004,Ee=1005,et=1006,z=1007,tt=1008,nt=1009,rt=1010,it=1011,at=1012,ot=1013,st=1014,ct=1015,lt=1016,ut=1017,dt=1018,ft=1020,pt=35902,mt=35899,ht=1021,gt=1022,_t=1023,vt=1026,yt=1027,bt=1028,xt=1029,St=1030,Ct=1031,wt=1033,Tt=33776,Et=33777,en=33778,tn=33779,nn=35840,rn=35841,an=35842,on=35843,sn=36196,cn=37492,ln=37496,un=37488,dn=37489,fn=37490,pn=37491,mn=37808,hn=37809,gn=37810,_n=37811,vn=37812,yn=37813,bn=37814,xn=37815,Sn=37816,Cn=37817,wn=37818,Tn=37819,En=37820,er=37821,tr=36492,nr=36494,rr=36495,ir=36283,ar=36284,or=36285,sr=36286,cr=2300,lr=2301,ur=2302,dr=2303,fr=2400,pr=2401,mr=2402,hr=3200,gr=`srgb`,_r=`srgb-linear`,vr=`linear`,yr=`srgb`,br=7680,xr=35044,Sr=35048,Cr=2e3;function wr(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var Tr={};function Er(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ei(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=ei(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=ei(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ti(...e){let t=e.join(` `);t in Tr||(Tr[t]=!0,B(...e))}var ni={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ii=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ai=Math.PI/180,oi=180/Math.PI;function si(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ii[e&255]+ii[e>>8&255]+ii[e>>16&255]+ii[e>>24&255]+`-`+ii[t&255]+ii[t>>8&255]+`-`+ii[t>>16&15|64]+ii[t>>24&255]+`-`+ii[n&63|128]+ii[n>>8&255]+`-`+ii[n>>16&255]+ii[n>>24&255]+ii[r&255]+ii[r>>8&255]+ii[r>>16&255]+ii[r>>24&255]).toLowerCase()}function H(e,t,n){return Math.max(t,Math.min(n,e))}function ci(e,t,n){return(1-n)*e+n*t}function li(e){return 2**Math.floor(Math.log2(e))}function ui(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},di=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(H(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pi.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pi.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fi.copy(this).projectOnVector(e),this.sub(fi)}reflect(e){return this.sub(fi.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fi=new W,pi=new di,mi=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ti(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(hi.makeScale(e,t)),this}rotate(e){return ti(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(hi.makeRotation(-e)),this}translate(e,t){return ti(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(hi.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hi=new mi,gi=new mi().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_i=new mi().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),vi=function(){let e={enabled:!0,workingColorSpace:_r,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=yi(e.r),e.g=yi(e.g),e.b=yi(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=bi(e.r),e.g=bi(e.g),e.b=bi(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?vr:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[_r]:{primaries:t,whitePoint:r,transfer:vr,toXYZ:gi,fromXYZ:_i,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:gr},outputColorSpaceConfig:{drawingBufferColorSpace:gr}},[gr]:{primaries:t,whitePoint:r,transfer:yr,toXYZ:gi,fromXYZ:_i,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:gr}}}),e}();function yi(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function bi(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var xi,Si=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xi===void 0&&(xi=wr(`canvas`)),xi.width=e.width,xi.height=e.height;let t=xi.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=xi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=wr(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=yi(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(yi(t[e]/255)*255):t[e]=yi(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ci=0,wi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ci++}),this.uuid=si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Ti(r[t].image)):e.push(Ti(r[t]))}else e=Ti(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Ti(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Si.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var Ei=0,ea=new W,ta=class e extends ri{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Ce,i=Ce,a=et,o=tt,s=_t,c=nt,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ei++}),this.uuid=si(),this.name=``,this.source=new wi(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mi,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ea).x}get height(){return this.source.getSize(ea).y}get depth(){return this.source.getSize(ea).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Se:e.x-=Math.floor(e.x);break;case Ce:e.x=e.x<0?0:1;break;case we:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Se:e.y-=Math.floor(e.y);break;case Ce:e.y=e.y<0?0:1;break;case we:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ta.DEFAULT_IMAGE=null,ta.DEFAULT_MAPPING=300,ta.DEFAULT_ANISOTROPY=1;var na=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=H(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this.w=H(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this.w=H(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ra=class extends ri{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:et,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new na(0,0,e,t),this.scissorTest=!1,this.viewport=new na(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ta({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:et,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new wi(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ia=class extends ra{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},aa=class extends ta{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Te,this.minFilter=Te,this.wrapR=Ce,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},oa=class extends ta{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Te,this.minFilter=Te,this.wrapR=Ce,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},sa=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ca.setFromMatrixColumn(e,0).length(),i=1/ca.setFromMatrixColumn(e,1).length(),a=1/ca.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ua,e,da)}lookAt(e,t,n){let r=this.elements;return ma.subVectors(e,t),ma.lengthSq()===0&&(ma.z=1),ma.normalize(),fa.crossVectors(n,ma),fa.lengthSq()===0&&(Math.abs(n.z)===1?ma.x+=1e-4:ma.z+=1e-4,ma.normalize(),fa.crossVectors(n,ma)),fa.normalize(),pa.crossVectors(ma,fa),r[0]=fa.x,r[4]=pa.x,r[8]=ma.x,r[1]=fa.y,r[5]=pa.y,r[9]=ma.y,r[2]=fa.z,r[6]=pa.z,r[10]=ma.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],P=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ca.set(r[0],r[1],r[2]).length(),o=ca.set(r[4],r[5],r[6]).length(),s=ca.set(r[8],r[9],r[10]).length();i<0&&(a=-a),la.copy(this);let c=1/a,l=1/o,u=1/s;return la.elements[0]*=c,la.elements[1]*=c,la.elements[2]*=c,la.elements[4]*=l,la.elements[5]*=l,la.elements[6]*=l,la.elements[8]*=u,la.elements[9]*=u,la.elements[10]*=u,t.setFromRotationMatrix(la),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Cr,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Cr,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ca=new W,la=new sa,ua=new W(0,0,0),da=new W(1,1,1),fa=new W,pa=new W,ma=new W,ha=new sa,ga=new di,_a=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(H(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-H(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(H(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-H(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(H(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-H(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ha.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ha,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ga.setFromEuler(this),this.setFromQuaternion(ga,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_a.DEFAULT_ORDER=`XYZ`;var va=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ya=0,ba=new W,xa=new di,Sa=new sa,Ca=new W,wa=new W,Ta=new W,Ea=new di,eo=new W(1,0,0),to=new W(0,1,0),no=new W(0,0,1),ro={type:`added`},io={type:`removed`},ao={type:`childadded`,child:null},oo={type:`childremoved`,child:null},so=!0,co=!0,lo=class e extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ya++}),this.uuid=si(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new _a,r=new di,i=new W(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new sa},normalMatrix:{value:new mi}}),this.matrix=new sa,this.matrixWorld=new sa,this.matrixAutoUpdate=so,this.matrixWorldAutoUpdate=co,this.matrixWorldNeedsUpdate=!1,this.layers=new va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xa.setFromAxisAngle(e,t),this.quaternion.multiply(xa),this}rotateOnWorldAxis(e,t){return xa.setFromAxisAngle(e,t),this.quaternion.premultiply(xa),this}rotateX(e){return this.rotateOnAxis(eo,e)}rotateY(e){return this.rotateOnAxis(to,e)}rotateZ(e){return this.rotateOnAxis(no,e)}translateOnAxis(e,t){return ba.copy(e).applyQuaternion(this.quaternion),this.position.add(ba.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(eo,e)}translateY(e){return this.translateOnAxis(to,e)}translateZ(e){return this.translateOnAxis(no,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sa.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ca.copy(e):Ca.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sa.lookAt(wa,Ca,this.up):Sa.lookAt(Ca,wa,this.up),this.quaternion.setFromRotationMatrix(Sa),r&&(Sa.extractRotation(r.matrixWorld),xa.setFromRotationMatrix(Sa),this.quaternion.premultiply(xa.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?V(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ro),ao.child=e,this.dispatchEvent(ao),ao.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(io),oo.child=e,this.dispatchEvent(oo),oo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sa.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ro),ao.child=e,this.dispatchEvent(ao),ao.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,e,Ta),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,Ea,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ti(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),so}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ti(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),so=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ti(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),co}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ti(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),co=e}};lo.DEFAULT_UP=new W(0,1,0);var uo=class extends lo{constructor(){super(),this.isGroup=!0,this.type=`Group`}},fo={type:`move`},po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new uo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new uo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new uo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fo)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new uo;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mo={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ho={h:0,s:0,l:0},go={h:0,s:0,l:0};function _o(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vi.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=vi.workingColorSpace){return this.r=e,this.g=t,this.b=n,vi.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=vi.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=H(t,0,1),n=H(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=_o(i,r,e+1/3),this.g=_o(i,r,e),this.b=_o(i,r,e-1/3)}return vi.colorSpaceToWorking(this,r),this}setStyle(e,t=gr){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gr){let n=mo[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yi(e.r),this.g=yi(e.g),this.b=yi(e.b),this}copyLinearToSRGB(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gr){return vi.workingToColorSpace(vo.copy(this),e),Math.round(H(vo.r*255,0,255))*65536+Math.round(H(vo.g*255,0,255))*256+Math.round(H(vo.b*255,0,255))}getHexString(e=gr){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vi.workingColorSpace){vi.workingToColorSpace(vo.copy(this),t);let n=vo.r,r=vo.g,i=vo.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=vi.workingColorSpace){return vi.workingToColorSpace(vo.copy(this),t),e.r=vo.r,e.g=vo.g,e.b=vo.b,e}getStyle(e=gr){vi.workingToColorSpace(vo.copy(this),e);let t=vo.r,n=vo.g,r=vo.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ho),this.setHSL(ho.h+e,ho.s+t,ho.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ho),e.getHSL(go),ho.s===0&&(ho.h=go.h),go.s===0&&(go.h=ho.h);let n=ci(ho.h,go.h,t),r=ci(ho.s,go.s,t),i=ci(ho.l,go.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vo=new G;G.NAMES=mo;var yo=class extends lo{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _a,this.environmentIntensity=1,this.environmentRotation=new _a,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bo=new W,xo=new W,So=new W,Co=new W,wo=new W,To=new W,Eo=new W,es=new W,ts=new W,ns=new W,rs=new na,is=new na,as=new na,os=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),bo.subVectors(e,t),r.cross(bo);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){bo.subVectors(r,t),xo.subVectors(n,t),So.subVectors(e,t);let a=bo.dot(bo),o=bo.dot(xo),s=bo.dot(So),c=xo.dot(xo),l=xo.dot(So),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Co)!==null&&Co.x>=0&&Co.y>=0&&Co.x+Co.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Co)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Co.x),s.addScaledVector(a,Co.y),s.addScaledVector(o,Co.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return rs.setScalar(0),is.setScalar(0),as.setScalar(0),rs.fromBufferAttribute(e,t),is.fromBufferAttribute(e,n),as.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(rs,i.x),a.addScaledVector(is,i.y),a.addScaledVector(as,i.z),a}static isFrontFacing(e,t,n,r){return bo.subVectors(n,t),xo.subVectors(e,t),bo.cross(xo).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bo.subVectors(this.c,this.b),xo.subVectors(this.a,this.b),bo.cross(xo).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;wo.subVectors(r,n),To.subVectors(i,n),es.subVectors(e,n);let s=wo.dot(es),c=To.dot(es);if(s<=0&&c<=0)return t.copy(n);ts.subVectors(e,r);let l=wo.dot(ts),u=To.dot(ts);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(wo,a);ns.subVectors(e,i);let f=wo.dot(ns),p=To.dot(ns);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(To,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Eo.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Eo,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(wo,a).addScaledVector(To,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ss=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ls.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ls.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ls.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ls):ls.fromBufferAttribute(r,t),ls.applyMatrix4(e.matrixWorld),this.expandByPoint(ls);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),us.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),us.copy(e.boundingBox)),us.applyMatrix4(e.matrixWorld),this.union(us)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ls),ls.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(_s),vs.subVectors(this.max,_s),ds.subVectors(e.a,_s),fs.subVectors(e.b,_s),ps.subVectors(e.c,_s),!Ss(xs,ds,fs,ps,vs)))return!1;ms.subVectors(fs,ds),hs.subVectors(ps,fs),gs.subVectors(ds,ps);let t=[0,-ms.z,ms.y,0,-hs.z,hs.y,0,-gs.z,gs.y,ms.z,0,-ms.x,hs.z,0,-hs.x,gs.z,0,-gs.x,-ms.y,ms.x,0,-hs.y,hs.x,0,-gs.y,gs.x,0];return Ss(t,ds,fs,ps,vs)?(ys.crossVectors(ms,hs),t=[ys.x,ys.y,ys.z],Ss(t,ds,fs,ps,vs)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ls).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ls).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cs)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},cs=[new W,new W,new W,new W,new W,new W,new W,new W],ls=new W,us=new ss,ds=new W,fs=new W,ps=new W,ms=new W,hs=new W,gs=new W,_s=new W,vs=new W,ys=new W,bs=new W,xs=[1,0,0,0,1,0,0,0,1];function Ss(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){bs.fromArray(e,a);let o=i.x*Math.abs(bs.x)+i.y*Math.abs(bs.y)+i.z*Math.abs(bs.z),s=t.dot(bs),c=n.dot(bs),l=r.dot(bs);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Cs=new W,ws=new U,Ts=0,Es=class extends ri{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ts++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=xr,this.updateRanges=[],this.gpuType=ct,this.version=0,this._normalizationScale=e===void 0?void 0:ui(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ws.fromBufferAttribute(this,t),ws.applyMatrix3(e),this.setXY(t,ws.x,ws.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Cs.fromBufferAttribute(this,t),Cs.applyMatrix3(e),this.setXYZ(t,Cs.x,Cs.y,Cs.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Cs.fromBufferAttribute(this,t),Cs.applyMatrix4(e),this.setXYZ(t,Cs.x,Cs.y,Cs.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cs.fromBufferAttribute(this,t),Cs.applyNormalMatrix(e),this.setXYZ(t,Cs.x,Cs.y,Cs.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cs.fromBufferAttribute(this,t),Cs.transformDirection(e),this.setXYZ(t,Cs.x,Cs.y,Cs.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ui(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ui(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},ec=class extends Es{constructor(e,t,n){super(new Uint16Array(e),t,n)}},tc=class extends Es{constructor(e,t,n){super(new Uint32Array(e),t,n)}},nc=class extends Es{constructor(e,t,n){super(new Float32Array(e),t,n)}},rc=new ss,ic=new W,ac=new W,oc=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?rc.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ic.subVectors(e,this.center);let t=ic.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ic,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ac.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ic.copy(e.center).add(ac)),this.expandByPoint(ic.copy(e.center).sub(ac)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sc=0,cc=new sa,lc=new lo,uc=new W,dc=new ss,fc=new ss,pc=new W,mc=new W,hc=new W,gc=class e extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sc++}),this.uuid=si(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?tc:ec)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new mi().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return cc.makeRotationFromQuaternion(e),this.applyMatrix4(cc),this}rotateX(e){return cc.makeRotationX(e),this.applyMatrix4(cc),this}rotateY(e){return cc.makeRotationY(e),this.applyMatrix4(cc),this}rotateZ(e){return cc.makeRotationZ(e),this.applyMatrix4(cc),this}translate(e,t,n){return cc.makeTranslation(e,t,n),this.applyMatrix4(cc),this}scale(e,t,n){return cc.makeScale(e,t,n),this.applyMatrix4(cc),this}lookAt(e){return lc.lookAt(e),lc.updateMatrix(),this.applyMatrix4(lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uc).negate(),this.translate(uc.x,uc.y,uc.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new nc(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];dc.setFromBufferAttribute(n),this.morphTargetsRelative?(mc.addVectors(this.boundingBox.min,dc.min),hc.addVectors(this.boundingBox.max,dc.max),this.boundingBox.expandByPoint(mc),this.boundingBox.expandByPoint(hc)):(this.boundingBox.expandByPoint(dc.min),this.boundingBox.expandByPoint(dc.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(dc.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fc.setFromBufferAttribute(n),this.morphTargetsRelative?(mc.addVectors(dc.min,fc.min),hc.addVectors(dc.max,fc.max),dc.expandByPoint(mc),dc.expandByPoint(hc)):(dc.expandByPoint(fc.min),dc.expandByPoint(fc.max))}dc.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)pc.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(pc));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)pc.fromBufferAttribute(a,t),o&&(uc.fromBufferAttribute(e,t),pc.add(uc)),r=Math.max(r,n.distanceToSquared(pc))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Es(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Es(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pc.fromBufferAttribute(e,t),pc.normalize(),e.setXYZ(t,pc.x,pc.y,pc.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Es(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},_c=new W,vc=new W,yc=new mi,bc=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=_c.subVectors(n,t).cross(vc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(_c),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yc.getNormalMatrix(e),r=this.coplanarPoint(_c).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xc=0,Sc=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xc++}),this.uuid=si(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=br,this.stencilZFail=br,this.stencilZPass=br,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new bc().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Cc=new W,wc=new W,Tc=new W,Ec=new W,el=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cc)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Cc.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Cc.copy(this.origin).addScaledVector(this.direction,t),Cc.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){wc.copy(e).add(t).multiplyScalar(.5),Tc.copy(t).sub(e).normalize(),Ec.copy(this.origin).sub(wc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Tc),o=Ec.dot(this.direction),s=-Ec.dot(Tc),c=Ec.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(wc).addScaledVector(Tc,d),f}intersectSphere(e,t){if(e.radius<0)return null;Cc.subVectors(e.center,this.origin);let n=Cc.dot(this.direction),r=Cc.dot(Cc)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Cc)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,P=C/w,te=1/w,ne=T-ee*D,re=E-P*D,ie=O-ee*A,ae=k-P*A,oe=j-ee*N,F=M-P*N,I=oe*ae-F*ie,se=ne*F-re*oe,ce=ie*re-ae*ne;if(r){if(I<0||se<0||ce<0)return null}else if((I<0||se<0||ce<0)&&(I>0||se>0||ce>0))return null;let le=I+se+ce;if(le===0)return null;let ue=te*(I*D+se*A+ce*N);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tl=class extends Sc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _a,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},nl=new sa,rl=new el,il=new oc,al=new W,ol=new W,sl=new W,cl=new W,ll=new W,ul=new W,dl=new W,fl=new U,pl=new U,ml=new U,hl=new na,gl=new na,_l=new W,vl=new W,K=class extends lo{constructor(e=new gc,t=new tl){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){gl.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(hl.fromBufferAttribute(a[e],t),o?gl.addScaledVector(hl,r):gl.addScaledVector(hl.sub(n),r))}n.add(gl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(i),rl.copy(e.ray).recast(e.near),il.containsPoint(rl.origin)===!1&&(rl.intersectSphere(il,al)===null||rl.origin.distanceToSquared(al)>(e.far-e.near)**2)||(nl.copy(i).invert(),rl.copy(e.ray).applyMatrix4(nl),(n.boundingBox===null||rl.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,rl)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=yl(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=yl(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=yl(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=yl(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function yl(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ol),e.getVertexAttribute(`position`,c,sl),e.getVertexAttribute(`position`,l,cl);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;vl.copy(s),vl.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(vl);return c<n.near||c>n.far?null:{distance:c,point:vl.clone(),object:e}}(e,t,n,r,ol,sl,cl,_l);if(u){let t=new W;os.getBarycoord(_l,ol,sl,cl,t),i&&(e.getVertexAttribute(`uv`,s,fl),e.getVertexAttribute(`uv`,c,pl),e.getVertexAttribute(`uv`,l,ml),u.uv=new U().addScaledVector(fl,t.x).addScaledVector(pl,t.y).addScaledVector(ml,t.z)),a&&(e.getVertexAttribute(`uv1`,s,fl),e.getVertexAttribute(`uv1`,c,pl),e.getVertexAttribute(`uv1`,l,ml),u.uv1=new U().addScaledVector(fl,t.x).addScaledVector(pl,t.y).addScaledVector(ml,t.z)),o&&(e.getVertexAttribute(`normal`,s,ll),e.getVertexAttribute(`normal`,c,ul),e.getVertexAttribute(`normal`,l,dl),u.normal=new W().addScaledVector(ll,t.x).addScaledVector(ul,t.y).addScaledVector(dl,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new W,materialIndex:0};os.getNormal(ol,sl,cl,n.normal),u.face=n,u.barycoord=t}return u}var bl=class extends ta{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Te,l=Te,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xl=class extends Es{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Sl=new sa,Cl=new sa,wl=[],Tl=new ss,El=new sa,eu=new K,tu=new oc,nu=class extends K{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,El)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ss),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Sl),Tl.copy(e.boundingBox).applyMatrix4(Sl),this.boundingBox.union(Tl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new oc),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Sl),tu.copy(e.boundingSphere).applyMatrix4(Sl),this.boundingSphere.union(tu)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(eu.geometry=this.geometry,eu.material=this.material,eu.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tu.copy(this.boundingSphere),tu.applyMatrix4(n),e.ray.intersectsSphere(tu)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Sl),Cl.multiplyMatrices(n,Sl),eu.matrixWorld=Cl,eu.raycast(e,wl);for(let e=0,n=wl.length;e<n;e++){let n=wl[e];n.instanceId=i,n.object=this,t.push(n)}wl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new bl(new Float32Array(r*this.count),r,this.count,bt,ct));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ru=new oc,iu=new U(.5,.5),au=new W,ou=class{constructor(e=new bc,t=new bc,n=new bc,r=new bc,i=new bc,a=new bc){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cr,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ru.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ru.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ru)}intersectsSprite(e){return ru.center.set(0,0,0),ru.radius=.7071067811865476+iu.distanceTo(e.center),ru.applyMatrix4(e.matrixWorld),this.intersectsSphere(ru)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(au.x=r.normal.x>0?e.max.x:e.min.x,au.y=r.normal.y>0?e.max.y:e.min.y,au.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(au)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},su=new sa,cu=class e{constructor(){this.coordinateSystem=Cr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];su.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ou),n[e].setFromProjectionMatrix(su,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ou),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},lu=class extends Sc{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},uu=new sa,du=new el,fu=new oc,pu=new W,mu=class extends lo{constructor(e=new gc,t=new lu){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fu.copy(n.boundingSphere),fu.applyMatrix4(r),fu.radius+=i,e.ray.intersectsSphere(fu)===!1)return;uu.copy(r).invert(),du.copy(e.ray).applyMatrix4(uu);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);pu.fromBufferAttribute(l,n),hu(pu,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)pu.fromBufferAttribute(l,a),hu(pu,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function hu(e,t,n,r,i,a,o){let s=du.distanceSqToPoint(e);if(s<n){let n=new W;du.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var gu=class extends ta{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_u=class extends ta{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},vu=class extends ta{constructor(e,t,n=st,r,i,a,o=Te,s=Te,c,l=vt,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},yu=class extends vu{constructor(e,t=st,n=301,r,i,a=Te,o=Te,s,c=vt){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},bu=class extends ta{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xu=class e extends gc{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new nc(c,3)),this.setAttribute(`normal`,new nc(l,3)),this.setAttribute(`uv`,new nc(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Su=class e extends gc{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new nc(u,3)),this.setAttribute(`normal`,new nc(d,3)),this.setAttribute(`uv`,new nc(f,2));function _(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cu=class e extends Su{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wu=class e extends gc{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new W,r=new W,i=new W;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new W;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new W;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new W,t=new W,n=new W,r=new W,o=new U,s=new U,c=new U;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new nc(i,3)),this.setAttribute(`normal`,new nc(i.slice(),3)),this.setAttribute(`uv`,new nc(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Tu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){B(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new U:new W);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],i=[],a=[],o=new W,s=new sa;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new W)}i[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(H(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(H(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function Eu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}var ed=class extends Tu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new U){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(Eu(a,o.x,s.x,c.x,l.x),Eu(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this}},td=class e extends wu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},nd=class e extends gc{constructor(e=[new U(0,-.5),new U(.5,0),new U(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=H(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new W,d=new U,f=new W,p=new W,m=new W,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new nc(a,3)),this.setAttribute(`uv`,new nc(o,2)),this.setAttribute(`normal`,new nc(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},rd=class e extends gc{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new nc(p,3)),this.setAttribute(`normal`,new nc(m,3)),this.setAttribute(`uv`,new nc(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},id=class e extends gc{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new nc(p,3)),this.setAttribute(`normal`,new nc(m,3)),this.setAttribute(`uv`,new nc(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ad=class e extends gc{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new W,f=new W,p=new W;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new nc(c,3)),this.setAttribute(`normal`,new nc(l,3)),this.setAttribute(`uv`,new nc(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function od(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(cd(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(cd(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function sd(e){let t={};for(let n=0;n<e.length;n++){let r=od(e[n]);for(let e in r)t[e]=r[e]}return t}function cd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ld(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:vi.workingColorSpace}var ud={clone:od,merge:sd},dd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pd=class extends Sc{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dd,this.fragmentShader=fd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=od(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new na().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new mi().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new sa().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},md=class extends pd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},hd=class extends Sc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=hr,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gd=class extends Sc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _d(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function vd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var yd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},bd=class extends yd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fr,endingEnd:fr}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case pr:i=e,o=2*t-n;break;case mr:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case pr:a=e,s=2*n-t;break;case mr:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},xd=class extends yd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Sd=class extends yd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Cd=class extends yd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Ed(n,t,g,y,r);i[p]=wd(x,o,_,b,m)}return i}};function wd(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Td(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Ed(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=wd(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Td(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ef=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=_d(t,this.TimeBufferType),this.values=_d(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_d(e.times,Array),values:_d(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),vd(e.settings)&&(n.settings={inTangents:_d(e.settings.inTangents,Array),outTangents:_d(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Cd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case cr:t=this.InterpolantFactoryMethodDiscrete;break;case lr:t=this.InterpolantFactoryMethodLinear;break;case ur:t=this.InterpolantFactoryMethodSmooth;break;case dr:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cr;case this.InterpolantFactoryMethodLinear:return lr;case this.InterpolantFactoryMethodSmooth:return ur;case this.InterpolantFactoryMethodBezier:return dr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;vd(this.settings)&&(tf(this.settings.inTangents,e),tf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;vd(this.settings)&&(nf(this.settings.inTangents,e),nf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ur,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,vd(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function tf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function nf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ef.prototype.ValueTypeName=``,ef.prototype.TimeBufferType=Float32Array,ef.prototype.ValueBufferType=Float32Array,ef.prototype.DefaultInterpolation=lr;var rf=class extends ef{constructor(e,t,n){super(e,t,n)}};rf.prototype.ValueTypeName=`bool`,rf.prototype.ValueBufferType=Array,rf.prototype.DefaultInterpolation=cr,rf.prototype.InterpolantFactoryMethodLinear=void 0,rf.prototype.InterpolantFactoryMethodSmooth=void 0;var af=class extends ef{constructor(e,t,n,r){super(e,t,n,r)}};af.prototype.ValueTypeName=`color`;var of=class extends ef{constructor(e,t,n,r){super(e,t,n,r)}};of.prototype.ValueTypeName=`number`;var sf=class extends yd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)di.slerpFlat(i,0,a,c-o,a,c,s);return i}},cf=class extends ef{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new sf(this.times,this.values,this.getValueSize(),e)}};cf.prototype.ValueTypeName=`quaternion`,cf.prototype.InterpolantFactoryMethodSmooth=void 0;var lf=class extends ef{constructor(e,t,n){super(e,t,n)}};lf.prototype.ValueTypeName=`string`,lf.prototype.ValueBufferType=Array,lf.prototype.DefaultInterpolation=cr,lf.prototype.InterpolantFactoryMethodLinear=void 0,lf.prototype.InterpolantFactoryMethodSmooth=void 0;var uf=class extends ef{constructor(e,t,n,r){super(e,t,n,r)}};uf.prototype.ValueTypeName=`vector`;var df=new W,ff=new di,pf=new W,mf=class extends lo{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new sa,this.projectionMatrix=new sa,this.projectionMatrixInverse=new sa,this.coordinateSystem=Cr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(df,ff,pf),pf.x===1&&pf.y===1&&pf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(df,ff,pf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(df,ff,pf),pf.x===1&&pf.y===1&&pf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(df,ff,pf.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},hf=new W,gf=new U,_f=new U,vf=class extends mf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=oi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ai*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return oi*2*Math.atan(Math.tan(ai*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hf.x,hf.y).multiplyScalar(-e/hf.z),hf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hf.x,hf.y).multiplyScalar(-e/hf.z)}getViewSize(e,t){return this.getViewBounds(e,gf,_f),t.subVectors(_f,gf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ai*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yf=class extends mf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bf=-90,xf=1,Sf=class extends lo{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new vf(bf,xf,e,t);r.layers=this.layers,this.add(r);let i=new vf(bf,xf,e,t);i.layers=this.layers,this.add(i);let a=new vf(bf,xf,e,t);a.layers=this.layers,this.add(a);let o=new vf(bf,xf,e,t);o.layers=this.layers,this.add(o);let s=new vf(bf,xf,e,t);s.layers=this.layers,this.add(s);let c=new vf(bf,xf,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Cf=class extends vf{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},wf=RegExp(`[\\[\\]\\.:\\/]`,`g`),Tf=`[^\\[\\]\\.:\\/]`,Ef=`((?:WC+[\\/:])*)`.replace(`WC`,Tf),ep=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Tf),tp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Tf),np=RegExp(`^`+Ef+`([^\\[\\]:\\/]+)?`+ep+tp+`$`),rp=[`material`,`materials`,`bones`,`map`],ip=[`__proto__`,`constructor`,`prototype`],ap=class{constructor(e,t,n){let r=n||op.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},op=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(wf,``)}static parseTrackName(e){let t=np.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);rp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(ip.includes(r)||ip.includes(n.objectIndex)||ip.includes(i)||ip.includes(a)){V(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){V(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};op.Composite=ap,op.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},op.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},op.prototype.GetterByBindingType=[op.prototype._getValue_direct,op.prototype._getValue_array,op.prototype._getValue_arrayElement,op.prototype._getValue_toArray],op.prototype.SetterByBindingTypeAndVersioning=[[op.prototype._setValue_direct,op.prototype._setValue_direct_setNeedsUpdate,op.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[op.prototype._setValue_array,op.prototype._setValue_array_setNeedsUpdate,op.prototype._setValue_array_setMatrixWorldNeedsUpdate],[op.prototype._setValue_arrayElement,op.prototype._setValue_arrayElement_setNeedsUpdate,op.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[op.prototype._setValue_fromArray,op.prototype._setValue_fromArray_setNeedsUpdate,op.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var sp=new W,cp=new W,lp=new W,up=new W,dp=new W,fp=new W,pp=new W,mp=class{constructor(e=new W,t=new W){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){sp.subVectors(e,this.start),cp.subVectors(this.end,this.start);let n=cp.dot(cp);if(n===0)return 0;let r=cp.dot(sp)/n;return t&&(r=H(r,0,1)),r}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=fp,n=pp){let r=1e-8*1e-8,i,a,o=this.start,s=e.start,c=this.end,l=e.end;lp.subVectors(c,o),up.subVectors(l,s),dp.subVectors(o,s);let u=lp.dot(lp),d=up.dot(up),f=up.dot(dp);if(u<=r&&d<=r)return t.copy(o),n.copy(s),t.distanceToSquared(n);if(u<=r)i=0,a=f/d,a=H(a,0,1);else{let e=lp.dot(dp);if(d<=r)a=0,i=H(-e/u,0,1);else{let t=lp.dot(up),n=u*d-t*t;i=n===0?0:H((t*f-e*d)/n,0,1),(a=(t*i+f)/d)<0?(a=0,i=H(-e/u,0,1)):a>1&&(a=1,i=H((t-e)/u,0,1))}}return t.copy(o).addScaledVector(lp,i),n.copy(s).addScaledVector(up,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function hp(e,t,n,r){let i=function(e){switch(e){case nt:case rt:return{byteLength:1,components:1};case at:case it:case lt:return{byteLength:2,components:1};case ut:case dt:return{byteLength:2,components:4};case st:case ot:case ct:return{byteLength:4,components:1};case pt:case mt:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case ht:return e*t;case bt:case xt:return e*t/i.components*i.byteLength;case St:case Ct:return e*t*2/i.components*i.byteLength;case gt:return e*t*3/i.components*i.byteLength;case _t:case wt:return e*t*4/i.components*i.byteLength;case Tt:case Et:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case en:case tn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case rn:case on:return Math.max(e,16)*Math.max(t,8)/4;case nn:case an:return Math.max(e,8)*Math.max(t,8)/2;case sn:case cn:case un:case dn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ln:case fn:case pn:case mn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case hn:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case gn:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _n:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case vn:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case yn:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case bn:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xn:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Sn:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Cn:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case wn:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Tn:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case En:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case er:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case tr:case nr:case rr:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ir:case ar:return Math.ceil(e/4)*Math.ceil(t/4)*8;case or:case sr:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function gp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function _p(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var vp={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},yp=class extends ia{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new gu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new xu(5,5,5),i=new pd({name:`CubemapFromEquirect`,uniforms:od(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new K(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=et),new Sf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},bp=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Sf(1,10,null),this._boxMesh=new K(new xu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=wp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function xp(e,t,n){return new yp(e,{minFilter:tt,generateMipmaps:t,type:lt,colorSpace:_r,depthBuffer:n})}function Sp(e,t,n){return new pd({name:e,uniforms:t,vertexShader:vp.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Cp(e){return Sp(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function wp(e){return Sp(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Tp=256,Ep=256,em=512,tm=class{constructor(e){this._cubeMapGenerator=new bp(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(li(6/i),16),Tp),o=Math.min(2*a,Ep),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=xp(a,!1,!1),n.texture.minFilter=et);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Sp(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(li(n),Ep),em);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xp(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},q={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new mi},alphaMap:{value:null},alphaMapTransform:{value:new mi},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mi}},envmap:{envMap:{value:null},envMapRotation:{value:new mi},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mi}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mi}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mi},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mi},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mi},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mi}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mi}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mi}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mi},alphaTest:{value:0},uvTransform:{value:new mi}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mi},alphaMap:{value:null},alphaMapTransform:{value:new mi},alphaTest:{value:0}}},nm={basic:{uniforms:sd([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:vp.meshbasic_vert,fragmentShader:vp.meshbasic_frag},lambert:{uniforms:sd([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:vp.meshlambert_vert,fragmentShader:vp.meshlambert_frag},phong:{uniforms:sd([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vp.meshphong_vert,fragmentShader:vp.meshphong_frag},standard:{uniforms:sd([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vp.meshphysical_vert,fragmentShader:vp.meshphysical_frag},toon:{uniforms:sd([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new G(0)}}]),vertexShader:vp.meshtoon_vert,fragmentShader:vp.meshtoon_frag},matcap:{uniforms:sd([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:vp.meshmatcap_vert,fragmentShader:vp.meshmatcap_frag},points:{uniforms:sd([q.points,q.fog]),vertexShader:vp.points_vert,fragmentShader:vp.points_frag},dashed:{uniforms:sd([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vp.linedashed_vert,fragmentShader:vp.linedashed_frag},depth:{uniforms:sd([q.common,q.displacementmap]),vertexShader:vp.depth_vert,fragmentShader:vp.depth_frag},normal:{uniforms:sd([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:vp.meshnormal_vert,fragmentShader:vp.meshnormal_frag},sprite:{uniforms:sd([q.sprite,q.fog]),vertexShader:vp.sprite_vert,fragmentShader:vp.sprite_frag},background:{uniforms:{uvTransform:{value:new mi},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vp.background_vert,fragmentShader:vp.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mi}},vertexShader:vp.backgroundCube_vert,fragmentShader:vp.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vp.cube_vert,fragmentShader:vp.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vp.equirect_vert,fragmentShader:vp.equirect_frag},distance:{uniforms:sd([q.common,q.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vp.distance_vert,fragmentShader:vp.distance_frag},shadow:{uniforms:sd([q.lights,q.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:vp.shadow_vert,fragmentShader:vp.shadow_frag}};nm.physical={uniforms:sd([nm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mi},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mi},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mi},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mi},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mi},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mi},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mi},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mi},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mi},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mi},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mi},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mi},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mi}}]),vertexShader:vp.meshphysical_vert,fragmentShader:vp.meshphysical_frag};var rm={r:0,b:0,g:0},im=new sa,am=new mi;am.set(-1,0,0,0,1,0,0,0,1);function om(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new tm(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(rm,ld(e)),n.buffers.color.setClear(rm.r,rm.g,rm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new K(new xu(1,1,1),new pd({name:`BackgroundCubeMaterial`,uniforms:od(nm.backgroundCube.uniforms),vertexShader:nm.backgroundCube.vertexShader,fragmentShader:nm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(im.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(am),l.material.toneMapped=vi.getTransfer(i.colorSpace)!==yr,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new K(new rd(2,2),new pd({name:`BackgroundMaterial`,uniforms:od(nm.background.uniforms),vertexShader:nm.background.vertexShader,fragmentShader:nm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=vi.getTransfer(i.colorSpace)!==yr,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function sm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function cm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function lm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(B(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function um(e){let t=this,n=null,r=0,i=!1,a=!1,o=new bc,s=new mi,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var dm=256,fm=3,pm=20,mm=256,hm=16,gm=3,_m=new W,vm=new G,ym=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bp(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=_m}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(vm));let h=new Sf(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(dm,li(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?dm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xp(e,!1,!1),n=Math.log2(e)-fm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xp(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Sp(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=Sp(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/hm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-gm)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(mm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Sp(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${pm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function bm(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ym(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new ym(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new yp(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function xm(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ti(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Sm(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?tc:ec)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Cm(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function wm(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}}}function Tm(e,t,n){let r=new WeakMap,i=new na;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new aa(h,p,m,u);g.type=ct,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new U(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Em(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var eh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function th(e,t,n,r,i,a){let o=new ia(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new gc;u.setAttribute(`position`,new nc([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new nc([0,2,0,0,2,0],2));let d=new md({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new K(u,d),p=new yf(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ia(t,n,{type:lt,depthBuffer:!1,stencilBuffer:!1}),c=new ia(t,n,{type:lt,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new vu(t,n),a===!0&&(l.format=yt,l.type=ft)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},vi.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=eh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var nh=new ta,rh=new vu(1,1),ih=new yu(1),ah=new aa,oh=new oa,sh=new gu,ch=[],lh=[],uh=new Float32Array(16),dh=new Float32Array(9),fh=new Float32Array(4);function ph(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ch[i];if(a===void 0&&(a=new Float32Array(i),ch[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function mh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function hh(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function gh(e,t){let n=lh[t];n===void 0&&(n=new Int32Array(t),lh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function _h(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function vh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mh(n,t))return;e.uniform2fv(this.addr,t),hh(n,t)}}function yh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(mh(n,t))return;e.uniform3fv(this.addr,t),hh(n,t)}}function bh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mh(n,t))return;e.uniform4fv(this.addr,t),hh(n,t)}}function xh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(mh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),hh(n,t)}else{if(mh(n,r))return;fh.set(r),e.uniformMatrix2fv(this.addr,!1,fh),hh(n,r)}}function Sh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(mh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),hh(n,t)}else{if(mh(n,r))return;dh.set(r),e.uniformMatrix3fv(this.addr,!1,dh),hh(n,r)}}function Ch(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(mh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),hh(n,t)}else{if(mh(n,r))return;uh.set(r),e.uniformMatrix4fv(this.addr,!1,uh),hh(n,r)}}function wh(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Th(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mh(n,t))return;e.uniform2iv(this.addr,t),hh(n,t)}}function Eh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(mh(n,t))return;e.uniform3iv(this.addr,t),hh(n,t)}}function eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mh(n,t))return;e.uniform4iv(this.addr,t),hh(n,t)}}function tg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ng(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mh(n,t))return;e.uniform2uiv(this.addr,t),hh(n,t)}}function rg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(mh(n,t))return;e.uniform3uiv(this.addr,t),hh(n,t)}}function ig(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mh(n,t))return;e.uniform4uiv(this.addr,t),hh(n,t)}}function ag(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function og(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?ag(rh):nh,n.setTexture2D(t||a,i)}function sg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||oh,i)}function cg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?ag(ih):sh,n.setTextureCube(t||a,i)}function lg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ah,i)}function ug(e,t){e.uniform1fv(this.addr,t)}function dg(e,t){let n=ph(t,this.size,2);e.uniform2fv(this.addr,n)}function fg(e,t){let n=ph(t,this.size,3);e.uniform3fv(this.addr,n)}function pg(e,t){let n=ph(t,this.size,4);e.uniform4fv(this.addr,n)}function mg(e,t){let n=ph(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function hg(e,t){let n=ph(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function gg(e,t){let n=ph(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function _g(e,t){e.uniform1iv(this.addr,t)}function vg(e,t){e.uniform2iv(this.addr,t)}function yg(e,t){e.uniform3iv(this.addr,t)}function bg(e,t){e.uniform4iv(this.addr,t)}function xg(e,t){e.uniform1uiv(this.addr,t)}function Sg(e,t){e.uniform2uiv(this.addr,t)}function Cg(e,t){e.uniform3uiv(this.addr,t)}function wg(e,t){e.uniform4uiv(this.addr,t)}function Tg(e,t,n){let r=this.cache,i=t.length,a=gh(n,i),o;mh(r,a)||(e.uniform1iv(this.addr,a),hh(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?ag(rh):nh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Eg(e,t,n){let r=this.cache,i=t.length,a=gh(n,i);mh(r,a)||(e.uniform1iv(this.addr,a),hh(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||oh,a[e])}function e_(e,t,n){let r=this.cache,i=t.length,a=gh(n,i),o;mh(r,a)||(e.uniform1iv(this.addr,a),hh(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?ag(ih):sh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function t_(e,t,n){let r=this.cache,i=t.length,a=gh(n,i);mh(r,a)||(e.uniform1iv(this.addr,a),hh(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ah,a[e])}var n_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return _h;case 35664:return vh;case 35665:return yh;case 35666:return bh;case 35674:return xh;case 35675:return Sh;case 35676:return Ch;case 5124:case 35670:return wh;case 35667:case 35671:return Th;case 35668:case 35672:return Eh;case 35669:case 35673:return eg;case 5125:return tg;case 36294:return ng;case 36295:return rg;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return lg}}(t.type)}},r_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return ug;case 35664:return dg;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return hg;case 35676:return gg;case 5124:case 35670:return _g;case 35667:case 35671:return vg;case 35668:case 35672:return yg;case 35669:case 35673:return bg;case 5125:return xg;case 36294:return Sg;case 36295:return Cg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return t_}}(t.type)}},i_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},a_=/(\w+)(\])?(\[|\.)?/g;function o_(e,t){e.seq.push(t),e.map[t.id]=t}function s_(e,t,n){let r=e.name,i=r.length;for(a_.lastIndex=0;;){let a=a_.exec(r),o=a_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){o_(n,l===void 0?new n_(s,e,t):new r_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new i_(s),o_(n,e)),n=e}}}var c_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);s_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function l_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var u_=37297,d_=0,f_=new mi;function p_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var m_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},h_=new W;function g_(e){return e!==``}function __(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function v_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var y_=/^[ \t]*#include +<([\w\d./]+)>/gm;function b_(e){return e.replace(y_,x_)}function x_(e,t){let n=vp[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return b_(n)}var S_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function C_(e){return e.replace(S_,w_)}function w_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function T_(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var E_={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},e1={302:`ENVMAP_MODE_REFRACTION`},t1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function n1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return E_[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:e1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:t1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(g_).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(g_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(g_).join(`
`)).length>0&&(g+=`
`)):(h=[T_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(g_).join(`
`),g=[T_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:vp.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=m_[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,vp.colorspace_pars_fragment,function(e,t){let n=function(e){vi._getMatrix(f_,vi.workingColorSpace,e);let t=`mat3( ${f_.elements.map(e=>e.toFixed(4))} )`;switch(vi.getTransfer(e)){case vr:return[t,`LinearTransferOETF`];case yr:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(vi.getLuminanceCoefficients(h_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${h_.x.toFixed(4)}, ${h_.y.toFixed(4)}, ${h_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(g_).join(`
`)),o=b_(o),o=__(o,n),o=v_(o,n),s=b_(s),s=__(s,n),s=v_(s,n),o=C_(o),s=C_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=l_(i,i.VERTEX_SHADER,v),x=l_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=p_(i,b,`vertex`),n=p_(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new c_(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,u_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=d_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var r1=0,i1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new a1(e),t.set(e,n)),n}},a1=class{constructor(e){this.id=r1++,this.code=e,this.usedTimes=0}};function o1(e,t,n,r,i,a){let o=new va,s=new i1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=nm[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,P=!!i.map,te=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,F=!!i.normalMap,I=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,L=fe&&!!i.diffuseRoughnessMap,Se=he&&!!i.iridescenceMap,Ce=he&&!!i.iridescenceThicknessMap,we=ge&&!!i.sheenColorMap,Te=ge&&!!i.sheenRoughnessMap,R=!!i.specularMap,Ee=!!i.specularColorMap,et=!!i.specularIntensityMap,z=_e&&!!i.transmissionMap,tt=_e&&!!i.thicknessMap,nt=!!i.gradientMap,rt=!!i.alphaMap,it=i.alphaTest>0,at=!!i.alphaHash,ot=!!i.extensions,st=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(st=e.toneMapping);let ct=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,lt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:vi.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?ct.length-1:null,envMapSize:re?ct[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:F,displacementMap:I,emissiveMap:se,normalMapObjectSpace:F&&i.normalMapType===1,normalMapTangentSpace:F&&i.normalMapType===0,packedNormalMap:F&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:L,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:ge,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:R,specularColorMap:Ee,specularIntensityMap:et,transmission:_e,transmissionMap:z,thicknessMap:tt,gradientMap:nt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:rt,alphaTest:it,alphaHash:at,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:F&&p(i.normalMap.channel),displacementMapUv:I&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:L&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:R&&p(i.specularMap.channel),specularColorMapUv:Ee&&p(i.specularColorMap.channel),specularIntensityMapUv:et&&p(i.specularIntensityMap.channel),transmissionMapUv:z&&p(i.transmissionMap.channel),thicknessMapUv:tt&&p(i.thicknessMap.channel),alphaMapUv:rt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(F||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||rt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&F===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:st,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&vi.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&vi.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ot&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ot&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=nm[t];n=ud.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new n1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function s1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function c1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function l1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function u1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||c1),r.length>1&&r.sort(t||l1),i.length>1&&i.sort(t||l1)}}}function d1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new u1,e.set(t,[i])):n>=r.length?(i=new u1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function f1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new G};break;case`SpotLight`:n={position:new W,direction:new W,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}var p1=0;function m1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function h1(e){let t=new f1,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new W,a=new sa,o=new sa;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(m1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=p1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function g1(e){let t=new h1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function _1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new g1(e),t.set(n,[a])):r>=i.length?(a=new g1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var v1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,b1=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],x1=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],S1=new sa,C1=new W,w1=new W;function T1(e,t,n){let r=new ou,i=new U,a=new U,o=new na,s=new hd,c=new gd,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new pd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:v1,fragmentShader:y1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new gc;m.setAttribute(`position`,new Es(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new K(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){B(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ia(i.x,i.y,{format:St,type:lt,minFilter:et,magFilter:et,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new vu(i.x,i.y,ct),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=vt,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Te,d.map.depthTexture.magFilter=Te}else l.isPointLight?(d.map=new yp(i.x),d.map.depthTexture=new yu(i.x,st)):(d.map=new ia(i.x,i.y),d.map.depthTexture=new vu(i.x,i.y,st)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=vt,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=et,d.map.depthTexture.magFilter=et):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Te,d.map.depthTexture.magFilter=Te);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),C1.setFromMatrixPosition(l.matrixWorld),e.position.copy(C1),w1.copy(e.position),w1.add(b1[t]),e.up.copy(x1[t]),e.lookAt(w1),e.updateMatrixWorld(),n.makeTranslation(-C1.x,-C1.y,-C1.z),S1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(S1,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ia(i.x,i.y,{format:St,type:lt}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function E1(e,t){let n=new function(){let t=!1,n=new na,r=null,i=new na(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):F(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ni[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):F(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},P=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new na().fromArray(P),re=new na().fromArray(te);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),le(!1),ue(1),oe(e.CULL_FACE),ce(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function F(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let I={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};I[103]=e.MIN,I[104]=e.MAX;let se={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(F(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(I[n],I[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(se[r],se[i],se[o],se[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function le(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ue(t){t===0?F(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function de(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):F(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:F,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ce,setMaterial:function(t,a){t.side===2?F(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),le(o),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):F(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:le,setCullFace:ue,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:de,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):F(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function e0(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new U,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):wr(`canvas`)}function v(e,t,n){let r=1,i=pe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?vr:vi.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{oe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ee(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ie(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=vi.getPrimaries(vi.workingColorSpace),r=o.colorSpace===``?null:vi.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=fe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(re(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===yt,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=pe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let P={[Se]:e.REPEAT,[Ce]:e.CLAMP_TO_EDGE,[we]:e.MIRRORED_REPEAT},te={[Te]:e.NEAREST,[R]:e.NEAREST_MIPMAP_NEAREST,[Ee]:e.NEAREST_MIPMAP_LINEAR,[et]:e.LINEAR,[z]:e.LINEAR_MIPMAP_NEAREST,[tt]:e.LINEAR_MIPMAP_LINEAR},ne={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function re(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&ti(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=Te,s=s!==1003&&s!==1006&&a.mipmaps.length>0?R:Te),e.texParameteri(n,e.TEXTURE_WRAP_S,P[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,P[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,P[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,te[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,te[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ne[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ie(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ae(e,t,n){return Math.floor(Math.floor(e/n)/t)}function oe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ie(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=vi.getPrimaries(vi.workingColorSpace),r=o.colorSpace===``?null:vi.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=fe(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);re(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===yt,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ae(n.start,r.width,4),c=ae(t.start,r.width,4);n.start<=i+1&&a===c&&ae(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=hp(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=hp(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=pe(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=pe(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function F(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),de(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ue(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function I(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;de(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);de(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function se(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ee(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=ue(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)de(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)de(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ce(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)se(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?se(i.__webglFramebuffer[0],t,0):se(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),I(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),I(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let le=[];function ue(e){return Math.min(i.maxSamples,e.samples)}function de(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function fe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(vi.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function pe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ee,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&F(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ce(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&de(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ue(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),I(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),re(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)F(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else F(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),re(c,a),F(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),re(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)F(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else F(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ce(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(de(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(le.length=0,le.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&le.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,le))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=F,this.useMultisampledRTT=de,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function t0(e,t){return{convert:function(n,r=``){let i,a=vi.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var n0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,i0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new bu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pd({vertexShader:n0,fragmentShader:r0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new K(new rd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},a0=class extends ri{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new i0,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new U,C=null,w=null,T=new vf;T.viewport=new na;let E=new vf;E.viewport=new na;let D=[T,E],O=new Cf,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new po,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new po,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new po,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?yt:vt,a=_.stencil?ft:st);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ia(d.textureWidth,d.textureHeight,{format:_t,type:nt,depthTexture:new vu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ia(f.framebufferWidth,f.framebufferHeight,{format:_t,type:nt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ee(O,i);for(let e=0;e<a.length;e++)ee(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=oi*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let P=null,te=new gp;te.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new vf,o.layers.enable(n),o.viewport=new na,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new bu,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}P&&P(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){P=e},this.dispose=function(){}}},o0=new sa,s0=new mi;s0.set(-1,0,0,0,1,0,0,0,1);function c0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(o0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(s0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ld(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function l0(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var u0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),d0=null,f0=class{constructor(e={}){let{canvas:t=function(){let e=wr(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=nt}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([wt,Ct,xt]),g=new Set([nt,st,at,ft,ut,dt]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=gr;let j=0,M=0,N=null,ee=-1,P=null,te=new na,ne=new na,re=null,ie=new G(0),ae=0,oe=t.width,F=t.height,I=1,se=null,ce=null,le=new na(0,0,oe,F),ue=new na(0,0,oe,F),de=!1,fe=new ou,pe=new cu,me=!1,he=!1,ge=new sa,_e=new W,ve=new na,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function xe(){return N===null?I:1}let L=n;function Se(e,n){return t.getContext(e,n)}let we,Te,R,Ee,z,rt,it,ot,ct,pt,mt,ht,gt,_t,vt,yt,bt,Tt,Et,en,tn,nn,rn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,sn,!1),t.addEventListener(`webglcontextrestored`,cn,!1),t.addEventListener(`webglcontextcreationerror`,ln,!1),L===null){let t=`webgl2`;if((L=Se(t,e))===null)throw Se(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}an()}catch(e){throw t.removeEventListener(`webglcontextlost`,sn,!1),t.removeEventListener(`webglcontextrestored`,cn,!1),t.removeEventListener(`webglcontextcreationerror`,ln,!1),V(`WebGLRenderer: `+e.message),e}function an(){we=new xm(L),we.init(),tn=new t0(L,we),Te=new lm(L,we,e,tn),R=new E1(L,we),Te.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),O=L.createFramebuffer(),k=L.createFramebuffer(),A=L.createFramebuffer(),Ee=new wm(L),z=new s1,rt=new e0(L,we,R,z,Te,tn,Ee),it=new bm(T),ot=new _p(L),nn=new sm(L,ot),ct=new Sm(L,ot,Ee,nn),pt=new Em(L,ct,ot,nn,Ee),Tt=new Tm(L,Te,rt),vt=new um(z),mt=new o1(T,it,we,Te,nn,vt),ht=new c0(T,z),gt=new d1,_t=new _1(we),bt=new om(T,it,R,pt,p,s),yt=new T1(T,pt,Te),rn=new l0(L,Ee,Te,R),Et=new cm(L,we,Ee),en=new Cm(L,we,Ee),Ee.programs=mt.programs,T.capabilities=Te,T.extensions=we,T.properties=z,T.renderLists=gt,T.shadowMap=yt,T.state=R,T.info=Ee}m!==1009&&(w=new th(m,t.width,t.height,o,r,i));let on=new a0(T,L);function sn(e){e.preventDefault(),Er(`WebGLRenderer: Context Lost.`),E=!0}function cn(){Er(`WebGLRenderer: Context Restored.`),E=!1;let e=Ee.autoReset,t=yt.enabled,n=yt.autoUpdate,r=yt.needsUpdate,i=yt.type;an(),Ee.autoReset=e,yt.enabled=t,yt.autoUpdate=n,yt.needsUpdate=r,yt.type=i}function ln(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function un(e){let t=e.target;t.removeEventListener(`dispose`,un),function(e){(function(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){mt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&mt.releaseShaderCache(e)})(e),z.remove(e)}(t)}function dn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),me===!0&&vt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Sn(e,t,r),e.side=0,e.needsUpdate=!0,Sn(e,t,r),e.side=2):Sn(e,t,r)}this.xr=on,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=we.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=we.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(e){e!==void 0&&e!==I&&(I=e,this.setSize(oe,F,!1))},this.getSize=function(e){return e.set(oe,F)},this.setSize=function(e,n,r=!0){on.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(oe=e,F=n,t.width=Math.floor(e*I),t.height=Math.floor(n*I),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(oe*I,F*I).floor()},this.setDrawingBufferSize=function(e,n,r){oe=e,F=n,I=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(te)},this.getViewport=function(e){return e.copy(le)},this.setViewport=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),R.viewport(te.copy(le).multiplyScalar(xe()).round())},this.getScissor=function(e){return e.copy(ue)},this.setScissor=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),R.scissor(ne.copy(ue).multiplyScalar(xe()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(e){R.setScissorTest(de=e)},this.setOpaqueSort=function(e){se=e},this.setTransparentSort=function(e){ce=e},this.getClearColor=function(e){return e.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=bt.getClearColor(),r=bt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,L.clearBufferuiv(L.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,L.clearBufferiv(L.COLOR,0,v))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,sn,!1),t.removeEventListener(`webglcontextrestored`,cn,!1),t.removeEventListener(`webglcontextcreationerror`,ln,!1),w!==null&&w.dispose(),bt.dispose(),gt.dispose(),_t.dispose(),rt.dispose(),z.dispose(),it.dispose(),pt.dispose(),ct.dispose(),nn.dispose(),rn.dispose(),mt.dispose(),on.dispose(),on.removeEventListener(`sessionstart`,pn),on.removeEventListener(`sessionend`,mn),hn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ye);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ye),rt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:vi.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=it.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),b=x.state.lights;if(me===!0&&(he===!0||e!==P)){let t=e===P&&r.id===ee;vt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==vt.numPlanes||v.numIntersection!==vt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===xn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Sn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):Sn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(R.useProgram(w.program)&&(k=O=E=!0),r.id!==ee&&(ee=r.id,O=!0),E||P!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(L,`projectionMatrix`,e.projectionMatrix),A.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(L,_e.setFromMatrixPosition(e.matrixWorld)),Te.logarithmicDepthBuffer&&A.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),P!==e&&(P=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(L,`sunShadowMap`,b.state.sunShadowMap,rt),b.state.directionalShadowMap.length>0&&A.setValue(L,`directionalShadowMap`,b.state.directionalShadowMap,rt),b.state.spotShadowMap.length>0&&A.setValue(L,`spotShadowMap`,b.state.spotShadowMap,rt),b.state.pointShadowMap.length>0&&A.setValue(L,`pointShadowMap`,b.state.pointShadowMap,rt)),i.isSkinnedMesh){A.setOptional(L,i,`bindMatrix`),A.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(L,`boneTexture`,e.boneTexture,rt))}i.isBatchedMesh&&(A.setOptional(L,i,`batchingTexture`),A.setValue(L,`batchingTexture`,i._matricesTexture,rt),A.setOptional(L,i,`batchingIdTexture`),A.setValue(L,`batchingIdTexture`,i._indirectTexture,rt),A.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(L,`batchingColorTexture`,i._colorsTexture,rt));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Tt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(d0===null&&(d0=new bl(u0,16,16,St,lt),d0.name=`DFG_LUT`,d0.minFilter=et,d0.magFilter=et,d0.wrapS=Ce,d0.wrapT=Ce,d0.generateMipmaps=!1,d0.needsUpdate=!0),d0)),O){if(A.setValue(L,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&ht.refreshFogUniforms(j,a),ht.refreshMaterialUniforms(j,r,I,F,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}c_.upload(L,Cn(v),j,rt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(c_.upload(L,Cn(v),j,rt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(L,`center`,i.center),A.setValue(L,`modelViewMatrix`,i.modelViewMatrix),A.setValue(L,`normalMatrix`,i.normalMatrix),A.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];rn.update(n,w),rn.bind(n,w)}}return w}(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ct.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;nn.setup(i,r,s,n,c);let h,g=Et;if(c!==null&&(h=ot.get(c),(g=en).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*xe()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*xe()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(we.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ot.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=_t.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),he=this.localClippingEnabled,(me=vt.init(this.clippingPlanes,he))===!0&&vt.setGlobalState(this.clippingPlanes,t),D!==null&&yt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];dn(o,n,t,e),r.add(o)}else dn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}we.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let fn=null;function pn(){hn.stop()}function mn(){hn.start()}let hn=new gp;function gn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ve.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ge);let i=pt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ve.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=pt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ve.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ve.copy(e.boundingSphere.center)),ve.applyMatrix4(e.matrixWorld).applyMatrix4(ge)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ve.z,s,t)}}else a.visible&&b.push(e,i,a,n,ve.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)gn(i[e],t,n,r)}function _n(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),me===!0&&vt.setGlobalState(T.clippingPlanes,n),r&&R.viewport(te.copy(r)),i.length>0&&yn(i,t,n),a.length>0&&yn(a,t,n),o.length>0&&yn(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function vn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=we.has(`EXT_color_buffer_half_float`)||we.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ia(1,1,{generateMipmaps:!0,type:e?lt:nt,minFilter:tt,samples:Math.max(4,Te.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vi.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||te;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ie),(ae=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),be&&bt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),me===!0&&vt.setGlobalState(T.clippingPlanes,r),yn(e,n,r),rt.updateMultisampleRenderTarget(a),rt.updateRenderTargetMipmap(a),we.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,bn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(rt.updateMultisampleRenderTarget(a),rt.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ie,ae),d!==void 0&&(r.viewport=d),T.toneMapping=u}function yn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&bn(o,t,n,s,l,c)}}function bn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function xn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Sn(e,t,n){t.isScene!==!0&&(t=ye);let r=z.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=mt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=mt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=it.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,un),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wn(e,s),d}else s.uniforms=mt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=mt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=vt.uniform),wn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=xn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Cn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=c_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wn(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Tn(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Te.textureFormatReadable(e.format),t.__typeReadable=Te.textureTypeReadable(e.type)),t}hn.setAnimationLoop(function(e){fn&&fn(e)}),typeof self<`u`&&hn.setContext(self),this.setAnimationLoop=function(e){fn=e,on.setAnimationLoop(e),e===null?hn.stop():hn.start()},on.addEventListener(`sessionstart`,pn),on.addEventListener(`sessionend`,mn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=on.enabled===!0&&on.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),on.enabled===!0&&on.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(on.cameraAutoUpdate===!0&&on.updateCamera(t),t=on.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=_t.get(e,C.length),x.init(t),x.state.textureUnits=rt.getTextureUnits(),C.push(x),ge.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?pe.setFromArrayCamera(t):fe.setFromProjectionMatrix(ge,Cr,t.reversedDepth),he=this.localClippingEnabled,me=vt.init(this.clippingPlanes,he),b=gt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,on.enabled===!0&&on.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&gn(e,t,-1/0,T.sortObjects)}gn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(se,ce),(be=on.enabled===!1||on.isPresenting===!1||on.hasDepthSensing()===!1)&&bt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),me===!0&&vt.beginShadows();let i=x.state.shadowsArray;if(yt.render(i,e,t),me===!0&&vt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)vn(n,r,e,i[t]);be&&bt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];_n(b,e,n,n.viewport)}}else r.length>0&&vn(n,r,e,t),be&&bt.render(e),_n(b,e,t)}N!==null&&M===0&&(rt.updateMultisampleRenderTarget(N),rt.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),nn.resetDefaultState(),ee=-1,P=null,C.pop(),C.length>0?(x=C[C.length-1],rt.setTextureUnits(x.state.textureUnits),me===!0&&vt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest,R.viewport(te),R.scissor(ne),R.setScissorTest(re),ee=-1;return}if(o.__webglFramebuffer===void 0)rt.setupRenderTarget(e);else if(o.__hasExternalTextures)rt.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);rt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&rt.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest}else te.copy(le).multiplyScalar(I).round(),ne.copy(ue).multiplyScalar(I).round(),re=de;if(n!==0&&(r=O),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(te),R.scissor(ne),R.setScissorTest(re),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=z.get(e.textures[r]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}ee=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=Tn(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,tn.convert(c),tn.convert(l),a)}finally{R.bindFramebuffer(L.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let f=Tn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,tn.convert(u),tn.convert(d),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(L.READ_FRAMEBUFFER,o);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(p),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;rt.setTexture2D(e,0),R.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=tn.convert(t.format),_=tn.convert(t.type),v;t.isData3DTexture?(rt.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(rt.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(rt.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,k),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&rt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?rt.setTextureCube(e,0):e.isData3DTexture?rt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?rt.setTexture2DArray(e,0):rt.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,R.reset(),nn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Cr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vi._getDrawingBufferColorSpace(e),t.unpackColorSpace=vi._getUnpackColorSpace()}};vi.enabled=!1;var p0=[`arriba`,`medio`,`horizonte`,`sol`,`nubeLuz`,`nubeSombra`,`niebla`,`lejosLuz`,`lejosSombra`,`cercaLuz`,`cercaSombra`,`acento`,`sueloLuz`,`sueloSombra`],m0=e=>Object.fromEntries(e.split(` `).map((e,t)=>[p0[t],(e=>new G(e))(`#`+e)])),h0=[[m0(`5f7fd8 f0a3c4 ffd3a4 ffe9b4 fff0e0 b583c4 f5b9bd ffc19c 9a74bd f7a37f 74519f 6fbf9c ffdcb8 a96fae`),m0(`2c7be8 8ac2fb d6f0ee fff2cc ffffff 8cb3e8 b4dcee f7cf9f 8a9ad2 f4b27e 6a6fb6 4fae86 fbdcae 9f87c4`),m0(`43409f e8748c ffb561 ffdc8c ffc892 7d4a98 f58875 fb8a68 6c3f8a ec684e 4a2a70 c98a45 ffb27f 70407f`),m0(`0d1540 2a3a86 6f78c2 eef4ff 8499de 222a66 40509a 6478c4 242f6c 4453a2 181f52 37879a 93a6ea 2f387c`)],[m0(`4f86d4 ac9ff2 fcc9dc ffe8bc ffe9e2 9c86d8 d9b6ea fbcdbb 8d7dcb a6d28f 6069ac f4749f f3dcec 947dd2`),m0(`2275e8 74bcfc cdf1fb fff6dc ffffff 7fb0ec a6dcf6 ecebd6 7fa4de 8cd46e 4a82b6 fb7aa4 f6fbff 86b0ea`),m0(`3850b8 c076d2 ffae8c ffe09a ffd6be 9262ba ee92a8 ffae8c 7c54ac d98866 58398c f46a80 ffd2c4 9468c0`),m0(`0a1848 254696 7c9fe2 f2f8ff 9cbaf2 293f88 4c68b8 7e9ada 2c3f84 46869a 1a2a66 b57cd8 b0c6f6 3f5196`)],[m0(`5076d6 9cccf0 ffcdc4 ffecc4 fff0ee 8599d4 c6d2f0 ffe6dc 7c86cc 8caed0 4a5ea0 66cfc6 f2f3fd 9098dc`),m0(`1f68d8 70b2f6 c8eef8 fffae2 ffffff 7aa8e0 a9daf4 fbfdff 7799d8 7ab4d4 3f6cae 4cc4bc f8fcff 86abe8`),m0(`302f92 b866b8 ffa078 ffd488 ffc0ae 6c4c9c d67ea4 ffb496 5c4798 a4688e 3c3072 6fbccc ffcdba 7d62b4`),m0(`09123a 1b3a80 579bbf effbff 86b0e2 1e3468 395a98 92b8ea 28407e 345c86 122248 56d8b8 aecbf8 344f98`)],[m0(`6f95e6 c9b0f0 ffd9d6 ffeec8 fff0ee b494d8 f3c9dc ffd6d0 a58ccc a9cf86 6a7bb0 ff8fb8 d4e8a0 7fa07f`),m0(`3f8cf0 9fd2ff e6f6f4 fff8e0 ffffff a6bfee cfe6f8 f0e6ea 98a8dc 9fd67c 5a8fa0 ff86b4 c2e68a 6fae7c`),m0(`5a4cb4 d884c8 ffbca0 ffe4a4 ffd0cc 9a66b8 f29cb4 ffae9c 80559e d99a7c 6a4a88 ff6f9e f0c48c 8a7088`),m0(`101a50 33429c 8a94d8 f4f6ff a0a4e2 2e3480 5464b0 8490cc 343f80 5a86a0 22306a d480c8 86aac4 36508a`)],[m0(`6c8ccc d8b49c ffd8a4 ffe8b0 ffeed8 a88aa8 eec4a0 e8b088 8a7098 e89a50 7a4a58 f0602c f2c478 a06a58`),m0(`3f86d8 a2c8ea f2ead0 fff2c8 ffffff a0b0d0 dcdcd0 e6c49c 8a86ac eca04c 7c5060 f05a28 f6c66c b07250`),m0(`4a3a88 d86a70 ffa850 ffdc80 ffc088 84466c f08858 f0905c 743c62 e0602c 50284c ff5a24 f8a24c 84405a`),m0(`0e1644 2e3474 7c78b0 f2f2ff 9090cc 282a64 4c4c8c 7872b4 302e68 6c5488 241c4c c05850 a07c98 40305e`)],[m0(`5c86d8 b4acee ffd4c0 ffeabc fff0e6 a48cd0 e6c4d8 f8d2b8 9482bc d8c0b4 6c6494 a87cf0 e0d4e0 9084b8`),m0(`2f80ea 90c8fc e2f2f0 fff6dc ffffff 92b0e6 c4dff2 f2e2cc 8c9acc e2ceb8 6c78a8 a070ee e2dcec 94a0cc`),m0(`46409e cc74b8 ffb080 ffde90 ffcab0 885cac ee9098 ffb084 7450a0 d08c80 54407e 9c58e0 ecc0b8 8462a0`),m0(`0c1546 2a3a8c 7c88cc f2f6ff 94a0de 28327a 4a58a4 7084c4 2a3874 5c64a4 202a60 9068e0 98a0d8 384488`)],[m0(`4a4ab0 b080dc ffb8c8 ffe0c8 ffdcec 8868c0 c89cdc b09ad8 5a4c9c 7878c4 3a3478 34e0e8 a8a4e0 5850a0`),m0(`3868d8 88b0f4 dce4fa fff4e4 ffffff 8c9ce4 b8c8f4 c4ccf0 7480c4 94a0dc 4c549c 20d0e0 c4ccf0 7c84c8`),m0(`2c2280 a83cb0 ff7c98 ffc884 ff9cc0 5c2c90 c84ca4 a458b8 42267c 7840a8 2a1a5c 2cf0e8 b078d0 4c2e88`),m0(`0a0c38 341e80 9a3cb0 f4ecff 8a60d0 22185c 582c98 5c50b4 221c5c 4a3c9c 14123e 30f0f0 7a6cd0 2a2468`)],[m0(`5a90dc c4bce4 ffdcb4 ffecb8 fff2e0 b890b8 f0c8b4 f0a884 94649c e48c68 7c4870 e8b848 f0bc94 a8687c`),m0(`1f78e4 84c2fa e0f0ec fff4d0 ffffff 98b4e0 ccdfe4 f0a47c 8c6ca8 e88458 80487c f0c040 f4c49c b07888`),m0(`402f90 d85c80 ff9c50 ffd880 ffb888 743c88 ec7468 f87850 642c78 dc5434 481f58 ffb030 fca070 803868`),m0(`0b1340 28327e 6c70b8 f0f4ff 8a94d4 242a68 444c94 6c68b4 2c2a68 5c4890 201a50 b08c60 9890d4 342f74`)],[m0(`4a94e0 a0c4f4 ffd8c8 ffeec0 fff2ea 90a0dc c8d8f0 fcdcc0 7c9cc8 88d0a8 3c7c98 ff7a68 ffecca c89c98`),m0(`0f80e8 60c4fa c8f6ee fffae0 ffffff 78bcec 90e0ee f8f0d8 60a8cc 64d08c 22809c ff6e5c fff0c8 d6b08c`),m0(`3a48ac c870bc ffa47c ffdc88 ffc8a8 7c5cac ee8898 ffb488 6c58a0 d89068 3c4c88 ff5c58 ffcb98 a86c80`),m0(`081a4c 1c4c98 60a4d8 f2faff 90bcee 1c4484 3c74b4 80a8dc 24508c 3c8c9c 143058 f0788c b0c8ec 3c5c98`)],[m0(`44406c a07088 f0a880 ffdc9c e8c8bc 5c4868 b88484 a87c80 443450 7c5058 2c2038 ff8838 8c7078 40304c`),m0(`506c9c a8a8b8 f0d0b0 ffecc0 ece0dc 70688c c4a8a0 b89490 5c4c6c 8c6468 3c2c48 ff7a2c a08890 504058`),m0(`241a48 8c2c50 ff6c34 ffc060 e87858 401c48 b83c40 90404c 301838 702c3c 200f28 ff6020 7c4858 301c38`),m0(`080820 28143c 842c3c ffe8d8 744060 140c28 481c38 4c3050 180f2c 3c1c34 0c0818 ff5c1c 584058 1c1230`)]],g0=m0(`4f6186 7d8fb0 b3bfd0 dfe6ee c4cede 5b6a8c 9aa8c2 a8b4cc 5f6e94 7f8db0 48577e 6f97a0 d5dcea 6c7a9f`),_0=new G,v0=new G;function y0(e,t,n,r,i){let a=(n%4+4)%4,o=Math.floor(a),s=a-o,c=Math.min(1,Math.max(0,(s-.45)/.55)),l=c*c*(3-2*c),u=(o+1)%4;for(let n of p0){_0.setRGB(0,0,0);for(let e=0;e<t.length;e++)t[e]>0&&(v0.copy(h0[e][o][n]).lerp(h0[e][u][n],l),_0.r+=v0.r*t[e],_0.g+=v0.g*t[e],_0.b+=v0.b*t[e]);let i=o===3?1-l:o===2?l:0;r&&(v0.copy(g0[n]).multiplyScalar(1-i*.5),_0.lerp(v0,r*.72)),e[n].value.copy(_0)}if(i)for(let t=0;t<3;t++)for(let[n,a]of[[`sueloL`,`sueloLuz`],[`sueloS`,`sueloSombra`]]){let s=h0[i[t]];v0.copy(s[o][a]).lerp(s[u][a],l),r&&v0.lerp(g0[a],r*.55),e[n].value[t].copy(v0)}e.noche.value=o===3?1-l:o===2?l:0}var J=4096,b0=512,x0=Math.PI*2,S0=(e=J,t=b0)=>{let n=document.createElement(`canvas`);return n.width=e,n.height=t,n.getContext(`2d`,{willReadFrequently:!1})},C0=e=>e<0?0:e>1?1:e,Y=(e,t=0,n=0,r=1)=>`rgba(${C0(e)*255|0},${C0(n)*255|0},${C0(t)*255|0},${r})`,w0={},T0=[],E0=(e,t,n,r,i,a)=>T0.push({t:e,x:t,y:n,s:r,x2:i,y2:a});function ev(e){let t=w(e),n=new Float32Array(262144);for(let e=0;e<n.length;e++)n[e]=t();return(e,t,r)=>{let i=Math.floor(e),a=Math.floor(t),o=e-i,s=t-a;o=o*o*(3-2*o),s=s*s*(3-2*s);let c=(i%r+r)%r,l=(c+1)%r,u=(a&255)*1024,d=(a+1&255)*1024,f=n[u+c],p=n[u+l],m=n[d+c],h=n[d+l];return f+(p-f)*o+(m-f)*s+(f-p-m+h)*o*s}}function tv(e,t,{n,alto:r,ancho:i,base:a=0,meseta:o=0,nieve:s=0,aspero:c=1,franjas:l=0}){let u=w(t),d=ev(t+5),f=[];for(let e=0;e<n;e++)f.push({x:(e+.1+u()*.8)/n*J,h:b0*r*(.42+u()*.58),w:b0*i*(.5+u()*.85),k:u()*90,f:.72+u()*.62,a:.62+u()*.2,b:.2+u()*.3,s:u()<.5?-1:1});let p=e.createImageData(J,b0),m=p.data,h=new Float32Array(J),g=new Float32Array(J),_=new Int16Array(J),v=(e,t)=>{let n=e-t.x;return n>J/2&&(n-=J),n<-2048&&(n+=J),n},y=(e,t)=>{let n=v(e,t)/t.w*(1+(v(e,t)*t.s>0?.3:0)),r=Math.abs(n);if(!o)return t.h*(1-r**+t.f);let i=r+(d(e/64,t.k,J/64)-.5)*.16;return t.h*(i<.5?1-.05*(n*t.s+.5):i<.56?1-(i-.5)/.06*(1-t.a):i<.74?t.a-(i-.56)*.2:i<.8?t.a-.036-(i-.74)/.06*(t.a-.036-t.b):t.b*Math.max(0,1-(i-.8)/.7))};for(let e=0;e<J;e++){let t=b0*a*(.6+.8*d(e/128,3,32)),n=-1;g[e]=t;let r=(d(e/32,1,128)-.5)*26+(d(e/10.24,7,400)-.5)*10+(d(e/4,5,1024)-.5)*3;f.forEach((i,a)=>{let s=Math.max(0,y(e,i));(s+=r*c*Math.min(1,s/60)*(o?.4:1))>t&&(t=s,n=a)}),h[e]=t,_[e]=n}for(let e=0;e<J;e++){let t=b0-h[e],n=f[_[e]],r=null,i=-1e9;if(n)for(let t of f){if(t===n)continue;let a=y(e,t);a>i&&(i=a,r=t)}let a=n?y(e,n):0;for(let c=Math.max(0,Math.floor(t));c<b0;c++){let u=(c*J+e)*4,f=Math.min(1,c-t+1),p=c-t,h=1-c/b0,_=.5,y=0,b=r&&!o&&a-i<(d(c/14,e/90,256)-.42)*p*.9?r:n;if(b){let t=v(e,b),n=b0-b.h,r=t-((d(c/26,b.k,256)-.5)*60*Math.min(1,Math.max(0,c-n)/90)+(d(c/9,b.k+9,256)-.5)*16)-(o?b.w*.12*b.s:0),i=d((e+c*(t>0?-.75:.75)+J)/16,c/46,256),a=d((e+c*(t>0?-.6:.6)+J)/6.4,c/30,640);if(o){let t=d(e/16,c/170+b.k,256),n=d(e/5.12,c/60+b.k,800),o=1-c/b0<b.b*b.h/b0;_=(r>0?.62:.26)+(t-.5)*.2+(n-.5)*.14;let s=d(c/5.5+d(e/64,4,64)*1.6,b.k,256),l=d(c/17+d(e/128,9,32)*1.2,b.k+7,256);_+=(s-.5)*.3+(l-.5)*.34,o&&(_=(r>0?.62:.34)+(i-.5)*.36+(a-.5)*.12),p<5&&(_+=.22),t<.2&&!o&&(_*=.8)}else _=r>0?.7+(i-.5)*.62+(a-.5)*.3:.2+(i-.5)*.4+(a-.5)*.2;if(l){let n=(c+d(e/64,b.k,64)*70+t*.12)/19,r=d(n,b.k,256),i=d(n*2.6,b.k+40,640);y=C0((r-.56)*9)*.9,_=_*.72+(i-.5)*.34+(r<.3?-.16:.12)}s&&(y=C0(((h-s)*5+(i-.5)*1.9+(a-.5)*1.1)*2.6))<.5&&(_=_*.82-.02)}let x=.44+(g[(e+6)%J]-g[(e+J-6)%J])*-.03+(d((e+c*.7+J)/32,c/60,128)-.5)*.3+(d((e+c*.5+J)/8,c/24,512)-.5)*.14,S=n&&!o?Math.min(1,Math.max(0,(a-g[e])/46+(d(c/18,e/40,256)-.5)*.6)):+!!n;_=x+(_-x)*S,y*=S,m[u]=C0(_)*255,m[u+1]=0,m[u+2]=y*255,m[u+3]=f*255}}return e.putImageData(p,0,0),e=>b0-h[((e|0)%J+J)%J]}function nv(e,t,{capas:n=3,alto:r=.3,mancha:i=1}){let a=w(t),o=ev(t+3),s=[];for(let t=0;t<n;t++){let n=[3+t*2,5+t*3,11+t*4,19],c=n.map(()=>a()*x0),l=b0*(1-r+t*r*.28),u=b0*r*.22,d=e=>{let t=e/J*x0,r=0;return n.forEach((e,n)=>{let i=Math.sin(t*e+c[n]+Math.sin(t*2+c[1])*.9);r+=(1-Math.abs(i)**.85)*[.75,.5,.28,.1][n]}),l-r*u+u*.5};s.push(d);for(let n=0;n<J;n++){let r=d(n);d(n+2)-r;for(let a=0;r+a<b0;a+=2){let s=n+a*(.8+.3*o(n/256,t,16)),c=C0(.5+(d(s+3)-d(s))*.26),l=Math.min(1,a/170),u=o((n+a*.9+J)/32,(r+a)/4.5,128)-.5,f=o((n+J)/8,(r+a)/3,512)-.5;e.fillStyle=Y((c*(1-l)+.3*l)*(1-l*.3)+(a<3?.26:.04)+u*.13*i+f*.06,0),e.fillRect(n,r+a,1,2.5)}}}return s}var rv=(e,t,...n)=>{e.fillStyle=t,e.beginPath(),n.forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n)),e.fill()},iv=null;function av(e,t,n,r,i,a){r=Math.ceil(r),i=Math.ceil(i),iv??=S0(1200,900);let o=iv;o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation=`source-over`,o.globalAlpha=1,o.clearRect(0,0,r+2,i+2),o.translate(r/2,i),a(o),o.setTransform(1,0,0,1,0,0);for(let a of e.sinVuelta?[0]:[0,-4096,J])t+a+r/2>0&&t+a-r/2<J&&e.drawImage(o.canvas,0,0,r,i,t+a-r/2,n-i,r,i)}function ov(e,t,n,r,i,a,o,s,c=0,l=.16,u=1.4){e.save(),e.globalCompositeOperation=`source-atop`,e.lineCap=`round`;for(let d=0;d<o;d++){let o=n+t()*i,d=r+t()*a,f=s*(.4+t()),p=c+(t()-.5)*.3;e.strokeStyle=Y(t()<.55?.04:.98,0,0,l*(.35+t()*.9)),e.lineWidth=u*(.6+t()),e.beginPath(),e.moveTo(o,d),e.quadraticCurveTo(o+Math.cos(p)*f*.5,d+Math.sin(p)*f*.5+(t()-.5)*2,o+Math.cos(p)*f,d+Math.sin(p)*f),e.stroke()}e.restore()}var sv=(e,t,n,r=3,i=5,a=1)=>{if(e.save(),e.fillStyle=`rgb(${190*a+20|0},${255*a|0},0)`,e.beginPath(),e.arc(t+r/2,n,r/2,Math.PI,0),e.lineTo(t+r,n+i),e.lineTo(t,n+i),e.fill(),a>.5){let a=e.createRadialGradient(t+r/2,n+i/2,0,t+r/2,n+i/2,r*4);a.addColorStop(0,`rgba(0,255,0,.34)`),a.addColorStop(1,`rgba(0,255,0,0)`),e.globalCompositeOperation=`source-atop`,e.fillStyle=a,e.fillRect(t-r*4,n-r*4,r*9,r*9)}e.restore()},cv=(e,t,n,r=0,i=1)=>{let a=e.createLinearGradient(t,0,t+n,0);for(let[e,t]of[[0,.24],[.28,.34],[.5,.52],[.7,.8],[.88,.92],[1,.68]])a.addColorStop(e,Y(t*i,r));return a},lv=(e,t,n,r,i,a=.8,o=0)=>{let s=e.createLinearGradient(t,0,t+r,0);s.addColorStop(0,Y(.2,o)),s.addColorStop(.42,Y(.4,o)),s.addColorStop(.58,Y(a,o)),s.addColorStop(1,Y(a+.08,o)),e.fillStyle=s,e.fillRect(t,n,r,i)};function uv(e,t,n,r,i,a,o=1){let s=()=>(t()-.5)*i*.05;e.fillStyle=o?cv(e,n-i/2,i):(()=>{let r=e.createLinearGradient(n-i/2,0,n+i/2,0),a=.3+t()*.25;return r.addColorStop(0,Y(.3)),r.addColorStop(a,Y(.36)),r.addColorStop(a+.01,Y(.8)),r.addColorStop(1,Y(.92)),r})(),e.beginPath(),e.moveTo(n-i/2-Math.abs(s()),r);for(let t of[.3,.65,1])e.lineTo(n-i*(.5-.02*t)+s()*.5,r-a*t);for(let t of[1,.65,.3])e.lineTo(n+i*(.5-.02*t)+s()*.5,r-a*t);e.lineTo(n+i/2+Math.abs(s()),r),e.fill(),ov(e,t,n-i/2,r-a,i,a,i*a/60,7,0,.15),ov(e,t,n-i/2,r-a,i,a,i/5,a*.16,1.57,.12,2),e.save(),e.globalCompositeOperation=`source-atop`;let c=e.createLinearGradient(0,r-a,0,r);if(c.addColorStop(0,Y(1,0,0,.1)),c.addColorStop(.12,Y(1,0,0,0)),c.addColorStop(.6,Y(0,0,0,0)),c.addColorStop(1,Y(0,0,0,.3)),e.fillStyle=c,e.fillRect(n-i/2-3,r-a,i+6,a),t()<.6){e.fillStyle=Y(.1,0,0,.22);let o=n+(t()-.5)*i*.7,s=r-a*(.2+t()*.6);e.beginPath();for(let n=0;n<9;n++){let r=n/9*x0,a=i*(.1+t()*.14);e.lineTo(o+Math.cos(r)*a,s+Math.sin(r)*a*1.3)}e.fill()}e.restore()}var dv=(e,t,n,r,i,a)=>{e.fillStyle=Y(.06,0,0,.4),e.fillRect(n-i/2+1,r,i-2,a*.9+1.5),e.fillStyle=cv(e,n-i/2,i,0,1.08),e.fillRect(n-i/2,r-a,i,a)};function fv(e,t,n,r,i,a){let o=t()<.7?.85:.12;if(a===`cebolla`){let t=i*.56,a=e.createRadialGradient(n+t*.45,r-t*.75,0,n,r-t*.3,t*1.5);a.addColorStop(0,Y(1,o)),a.addColorStop(.35,Y(.74,o)),a.addColorStop(.75,Y(.34,o)),a.addColorStop(1,Y(.12,o)),e.fillStyle=a,e.beginPath(),e.moveTo(n-t*.82,r),e.bezierCurveTo(n-t*1.4,r-t*.75,n-t*.42,r-t*1.15,n,r-t*2),e.bezierCurveTo(n+t*.42,r-t*1.15,n+t*1.4,r-t*.75,n+t*.82,r),e.fill(),e.strokeStyle=Y(.1,o,0,.3),e.lineWidth=1;for(let i of[-.7,-.3,.15,.6])e.beginPath(),e.moveTo(n+i*t*.8,r),e.quadraticCurveTo(n+i*t*1.45,r-t*.85,n,r-t*1.85),e.stroke();return e.fillStyle=Y(.95),e.fillRect(n-.7,r-t*2.5,1.6,t*.55),t*2.5}if(a===`cono`){let a=i*(1.2+t()*1.1),s=(t()-.5)*i*.3;e.fillStyle=cv(e,n-i*.68,i*1.36,o),e.beginPath(),e.moveTo(n-i*.7,r+2),e.quadraticCurveTo(n-i*.2,r-a*.45,n+s,r-a),e.quadraticCurveTo(n+i*.24,r-a*.45,n+i*.7,r+2),e.quadraticCurveTo(n,r+i*.13,n-i*.7,r+2),e.fill(),e.strokeStyle=Y(.08,o,0,.28),e.lineWidth=1;for(let t=1;t<7;t++){let o=t/7,c=i*.7*(1-o)**1.35;e.beginPath(),e.moveTo(n-c+s*o,r-a*o),e.quadraticCurveTo(n+s*o,r-a*o+i*.1*(1-o),n+c+s*o,r-a*o),e.stroke()}return a}if(a===`templete`){let a=i*.5;for(let t of[-.4,-.14,.14,.4])e.fillStyle=Y(t>0?.85:.4),e.fillRect(n+t*i-1.2,r-a,2.6,a);return dv(e,t,n,r-a,i*1.04,3),a+fv(e,t,n,r-a-2,i*.8,`cebolla`)}if(a===`ruina`){let a=[[n-i/2,r+2]];for(let e=0;e<=7;e++)a.push([n-i/2+i*e/7,r-t()*i*.7*(1-e/9)]);return a.push([n+i/2,r+2]),rv(e,cv(e,n-i/2,i),...a),0}dv(e,t,n,r,i*1.16,3.5);for(let a=0;a<5;a++)t()<.85&&(e.fillStyle=Y(.35+a*.13),e.fillRect(n-i*.55+a*i*.235,r-3-i*.12,i*.15,i*.13));if(i>22&&t()<.7){let t=i*.5;rv(e,Y(.86,.95),[n-t*.8,r-i*.55],[n+t*.3,r-i*.62],[n+t*.45,r-i*.42],[n-t*.9,r-i*.36]),e.strokeStyle=Y(.4),e.lineWidth=1;for(let a of[-.75,.35])e.beginPath(),e.moveTo(n+t*a,r),e.lineTo(n+t*a,r-i*.45),e.stroke()}return 6}function pv(e,t,n,r,i,a,o){o??=[`cebolla`,`cono`,`terraza`,`templete`,`terraza`,`cebolla`,`ruina`][a()*7|0];let s=i+r*3.4,c=(a()-.5)*.03;av(e,t,n+44,r*3,s+44,e=>{e.translate(0,-44),e.transform(1,0,c,1,0,0);let s=i>130?3:i>72?2:1,l=s===3?[.5,.3,.2]:s===2?[.66,.34]:[1],u=0,d=r;uv(e,a,0,44,r*1.06,46),l.forEach((c,l)=>{let f=i*c*(.92+a()*.16);uv(e,a,0,u,d,f);let p=Math.max(1,f/(18+a()*12)|0);for(let t=0;t<p;t++){let n=a()<.35?2:1;if(a()<.78)for(let r=0;r<n;r++){let n=Math.max(2.4,d*(.1+a()*.06)),i=(a()-.3)*d*.45+r*n*1.9,o=u-f+11+t*f/p+a()*4;e.fillStyle=Y(.05,0,0,.35),e.fillRect(i-1.2,o-n*.5-1.4,n+2,1.6),sv(e,i,o,n,n*1.9,a()<.72?1:.12)}}u-=f,(l<s-1||o!==`ruina`)&&dv(e,a,0,u,d*(1.12+a()*.12),2.5+r*.05),l<s-1&&r>20&&a()<.6&&E0(`p`,t+d*.52*(a()<.5?-1:1),n+u,r*.28),d*=.7+a()*.16}),d/=.78,o===`terraza`&&r>18&&(E0(`p`,t+(a()-.5)*d*.5,n+u-1,Math.min(13,r*.34)),a()<.5&&E0(`b`,t+d*.4,n+u-2,r*.8)),fv(e,a,0,u+1,d,o)})}function mv(e,t,n,r,i,a){av(e,t,n+30,r*1.7,i*1.9+30,e=>{e.translate(0,-30),uv(e,a,0,30,r,i+30,0);let t=a();t<.3?fv(e,a,r*.08,-i,r*.62,`cebolla`):(dv(e,a,0,-i,r*1.05,3),t<.65&&uv(e,a,r*(a()-.5)*.4,-i-2,r*.42,i*.38,0)),sv(e,r*(.08+a()*.2),-i*.36,r*.13,i*.36,1);for(let t=0;t<3;t++)a()<.7&&sv(e,r*(-.38+t*.3+a()*.08),-i*.74,r*.08,i*.13,a()<.6?1:.1);if(a()<.55){let t=r*.22,n=r*.16;rv(e,Y(.9,.95),[n-t,-i*.5],[n+t,-i*.5],[n+t*1.3,-i*.34],[n-t*.8,-i*.34]),e.strokeStyle=Y(.25,.4,0,.7),e.lineWidth=1;for(let r=1;r<4;r++)e.beginPath(),e.moveTo(n-t+r*t*.5,-i*.5),e.lineTo(n-t*.8+r*t*.52,-i*.34),e.stroke()}}),a()<.5&&E0(`p`,t+(a()-.5)*r*.5,n-i-2,Math.min(11,i*.24))}function hv(e,t,n,r,i,a,o,s=.16){let c=r*i;av(e,t+c/2,n+60,c+i,a+70,e=>{e.translate(-c/2,-60);let l=a*.2,u=Array.from({length:r},(e,t)=>t>0&&t<r-1&&o()<s);for(let t=0;t<=r;t++)uv(e,o,t*i,60,i*(.2+o()*.03),a+60-l*.5);for(let s=0;s<r;s++){let r=s*i,c=r+i;e.fillStyle=Y(.62),e.beginPath(),e.moveTo(r-.5,-a),u[s]?(e.lineTo(r+i*.22,-a+2),e.lineTo(r+i*.3,-a+l*.7),e.lineTo(r+i*.2,-a+l*1.5),e.lineTo(r-.5,-a+l*2.6),e.fill(),e.beginPath(),e.moveTo(c+.5,-a),e.lineTo(c-i*.16,-a+3),e.lineTo(c-i*.24,-a+l),e.lineTo(c+.5,-a+l*2.4),e.fill()):(e.lineTo(c+.5,-a),e.lineTo(c+.5,-a+l*2.8),e.lineTo(c-i*.08,-a+l*2.8),e.ellipse((r+c)/2,-a+l*2.8,i*.42,l*2,0,0,Math.PI,!0),e.lineTo(r-.5,-a+l*2.8),e.fill(),e.strokeStyle=Y(.16,0,0,.8),e.lineWidth=3,e.beginPath(),e.ellipse((r+c)/2-1.5,-a+l*2.8,i*.42,l*2,0,Math.PI,x0),e.stroke(),e.fillStyle=Y(.98),e.fillRect(r-1,-a,i+2,2.6),e.fillStyle=Y(.2,0,0,.5),e.fillRect(r,-a+5,i,2),o()<.6&&E0(`p`,t+r+i*(.2+o()*.6),n-a,Math.min(16,a*.12)),o()<.3&&E0(`f`,t+r+i*.5,n-a+l,a*.1))}ov(e,o,0,-a,c,a*.5,c*a/420,9,0,.16,1.8),ov(e,o,0,-a,c,a*.5,c/14,16,1.57,.14,2.4)})}function gv(e,t,n,r,i,a=1){av(e,t,n+8,r*1.7,r*1.55+8,e=>{e.translate(0,-8),e.lineCap=`round`;let t=(i()-.45)*r*.42,n=t,o=-r,s=0,c=6;for(let n=1;n<=18;n++){let i=n/18,a=t*i**1.7,o=-r*i,l=r*(.052-.026*i)*(n%2?1:1.16)*(n<3?1.35:1),u=e.createLinearGradient(a-l,0,a+l,0);u.addColorStop(0,Y(.14)),u.addColorStop(.5,Y(.42)),u.addColorStop(1,Y(.9)),e.strokeStyle=u,e.lineWidth=l*1.4,e.beginPath(),e.moveTo(s,c),e.lineTo(a,o),e.stroke(),e.strokeStyle=Y(.08,0,0,.35),e.lineWidth=1,e.beginPath(),e.moveTo(a-l*.7,o+1),e.lineTo(a+l*.7,o-1),e.stroke(),s=a,c=o}let l=10+(i()*4|0),u=[];for(let e=0;e<l;e++){let t=-Math.PI*1.12+(e+i()*.7)/l*Math.PI*1.24;u.push([t,.42+i()*.24,i()])}u.sort((e,t)=>t[2]-e[2]),u.forEach(([t,s,c],u)=>{let d=r*s,f=Math.sin(t),p=n+Math.cos(t)*d*1.05,m=o+f*d*.62+d*(.34+c*.3),h=n+Math.cos(t)*d*.6,g=o+f*d*.95-d*.2,_=(u<l*.4?.2:.52)+Math.cos(t)*.26-f*.1,v=e=>{let t=1-e;return[t*t*n+2*e*t*h+e*e*p,t*t*o+2*e*t*g+e*e*m,2*t*(h-n)+2*e*(p-h),2*t*(g-o)+2*e*(m-g)]};for(let t=1;t<=17;t++){let n=t/17,[r,o,s,c]=v(n),l=Math.hypot(s,c)||1,u=s/l,f=c/l,p=d*.34*Math.sin(Math.PI*(.14+.8*n))*(.75+i()*.4);for(let t of[-1,1]){if(i()<.07)continue;let s=u*.72-f*t*.62,c=f*.72+u*t*.62+.42+n*.25,l=Math.hypot(s,c);s/=l,c/=l;let d=p*.1+.7;rv(e,Y(_+(t*u<0?.2:-.12)+(i()-.5)*.16,a),[r-c*d*.4,o+s*d*.4],[r+s*p*.4-c*d,o+c*p*.4+s*d],[r+s*p,o+c*p+p*.1],[r+s*p*.4+c*d,o+c*p*.4-s*d],[r+c*d*.4,o-s*d*.4])}}e.strokeStyle=Y(_+.28,.55*a),e.lineWidth=Math.max(1,r*.011),e.beginPath(),e.moveTo(n,o),e.quadraticCurveTo(h,g,p,m),e.stroke()});for(let t=0;t<5;t++){let t=n+(i()-.4)*r*.09,a=o+r*(.015+i()*.06),s=r*.024;e.fillStyle=Y(.3),e.beginPath(),e.arc(t,a,s,0,x0),e.fill(),e.fillStyle=Y(.95),e.beginPath(),e.arc(t+s*.3,a-s*.35,s*.5,0,x0),e.fill()}})}function _v(e,t,n,r,i,a=.95){let o=Array.from({length:5+(i()*3|0)},()=>{let e=i()*x0,a=Math.sqrt(i())*r*.62;return[t+Math.cos(e)*a*1.3,n+Math.sin(e)*a*.75,r*(.32+i()*.26)]});for(let[t,n,r]of o){e.fillStyle=Y(.2+i()*.08,a),e.beginPath();for(let a=0;a<=14;a++){let o=a/14*x0,s=r*(.86+i()*.24);e.lineTo(t+Math.cos(o)*s,n+Math.sin(o)*s)}e.fill()}let s=Math.min(420,50+r*r*.34);for(let c=0;c<s;c++){let[s,c,l]=o[i()*o.length|0],u=i()*x0,d=Math.sqrt(i())*l*1.06,f=s+Math.cos(u)*d,p=c+Math.sin(u)*d,m=(f-s)/l*.3-(p-c)/l*.42+(f-t)/r*.12-(p-n)/r*.16;if(m<-.3&&i()<.6)continue;e.fillStyle=Y(.42+m*.85+(i()-.5)*.2,a);let h=Math.max(1.5,r*(.05+i()*.055));e.beginPath(),e.ellipse(f,p,h,h*.52,u+1+i(),0,x0),e.fill()}}function vv(e,t,n,r,i,a){av(e,t,n+5,r*1.5,r*1.5+5,e=>{e.translate(0,-5),e.lineCap=`round`;let t=(i()-.5)*r*.3;for(let[n,i,a]of[[.18,.085,0],[.8,.03,r*.018]]){e.strokeStyle=Y(n),e.lineWidth=r*i,e.beginPath(),e.moveTo(a,4),e.quadraticCurveTo(t*.1+a,-r*.3,t+a,-r*.62),e.stroke(),e.lineWidth=r*i*.55;for(let n of[-1,1])e.beginPath(),e.moveTo(t*.3+a,-r*.36),e.quadraticCurveTo(t+n*r*.14,-r*.48,t+n*r*.24,-r*.7),e.stroke()}_v(e,t,-r*.85,r*(.36+i()*.08),i,a)})}function yv(e,t,n,r,i,a=.75){av(e,t,n+4,r*.72,r*1.12+4,e=>{e.translate(0,-4);let t=(i()-.5)*r*.07;e.fillStyle=Y(.28),e.fillRect(-r*.018,-r*.2,r*.036,r*.22);let n=7+(i()*3|0);for(let o=0;o<n;o++){let s=o/n,c=-r*(.1+s*.8),l=r*(.27+i()*.05)*(1-s)**.82+r*.02,u=t*s,d=r*.19*(1-s*.35);for(let t of[-1,1]){let n=l*(.8+i()*.3),o=[[u,c-d]];for(let e=0;e<=5;e++){let a=1-e/5;o.push([u+t*n*a*(e%2?.82:1),c+(e%2?-r*.012:r*.016)+a*r*.03*(.6+i())])}rv(e,Y(t>0?.5+i()*.16:.13+i()*.1,a),...o),i()<.75&&rv(e,Y(t>0?1:.55,.04),[u,c-d*.96],[u+t*n*.62,c-d*.16],[u+t*n*.74,c+r*.012],[u+t*n*.4,c-d*.2],[u+t*n*.16,c-d*.3])}}ov(e,i,-r*.3,-r,r*.6,r,r*.5,r*.06,.8,.16,1.2)})}function bv(e,t,n,r,i,a){rv(e,Y(.4),...n),e.save(),e.globalCompositeOperation=`source-atop`;for(let n=0;n<46;n++){let n=(t()-.5)*a,o=r+t()*i,s=n/a*.62+.4-(o-r)/i*.18+(t()-.5)*.42,c=a*(.05+t()*.1),l=i*(.06+t()*.16);rv(e,Y(s,0,0,.8),[n-c,o-l*.4],[n+c*.5,o-l],[n+c,o+l*.2],[n+c*.1,o+l])}for(let n=0;n<5;n++){let n=r+i*(.1+t()*.6);e.strokeStyle=Y(.08,0,0,.3),e.lineWidth=1.6,e.beginPath();for(let r=0;r<=10;r++)e.lineTo((r/10-.5)*a,n+(t()-.5)*5+r*.8);e.stroke()}let o=e.createLinearGradient(-a/2,0,a/2,0);o.addColorStop(0,Y(0,0,0,.42)),o.addColorStop(.55,Y(0,0,0,.05)),o.addColorStop(1,Y(1,0,0,.16)),e.fillStyle=o,e.fillRect(-a,r-5,a*2,i*2);let s=e.createLinearGradient(0,r,0,r+i);s.addColorStop(0,Y(0,0,0,.45)),s.addColorStop(.12,Y(0,0,0,0)),s.addColorStop(1,Y(.1,0,0,.25)),e.fillStyle=s,e.fillRect(-a,r,a*2,i*1.5),e.restore(),ov(e,t,-a/2,r,a,i,a*i/160,8,1.2,.15)}function xv(e,t,n,r,i,a){let o=r*(.5+i()*.35),s=(i()-.5)*.5,c=Math.min(o*1.6+20,b0-n+30);av(e,t,n+c,r*1.35,c+24,e=>{e.translate(0,-c);let t=[[r/2,0],[-r/2,0]];for(let e=0;e<=18;e++){let n=e/18*2-1,a=(1-Math.abs(n))**(.62+(n*s>0?.5:0));t.push([n*r*.5,o*a*(.62+i()*.55)+4])}bv(e,i,t,0,o,r),e.fillStyle=cv(e,-r/2,r,.95),e.beginPath(),e.moveTo(-r/2-3,3);for(let t=0;t<=16;t++)e.lineTo(-r/2-3+(r+6)*t/16,-r*.02-Math.sin(t/16*Math.PI)*r*.035-i()*3);for(let t=26;t>=0;t--)e.lineTo(-r/2-3+(r+6)*t/26,4+i()*r*.07*(t%2?1:.35));e.fill();for(let t=0;t<r*.8;t++){let t=(i()-.5)*r,n=2+i()*4;e.strokeStyle=Y(.35+t/r*.7+i()*.25,.95),e.lineWidth=1.5,e.beginPath(),e.moveTo(t,2+i()*4),e.lineTo(t+(i()-.5)*4,-r*.03-n*.4),e.stroke()}for(let t=0;t<r/16;t++){let t=(i()-.5)*r*.9,n=r*(.06+i()*.2);e.strokeStyle=Y(.3+t/r*.5,.9,0,.9),e.lineWidth=1.3,e.beginPath(),e.moveTo(t,3),e.quadraticCurveTo(t+(i()-.5)*8,n*.5,t+(i()-.5)*5,n),e.stroke();for(let r=0;r<4;r++)e.fillStyle=Y(.5+i()*.3,.95),e.fillRect(t+(i()-.5)*5,n*r/4,2.2,2.2)}});let l=n-r*.035;if(a!==1)for(let n=0;n<2+r/60;n++){let n=(i()-.5)*.82;vv(e,t+n*r,l+3+Math.abs(n)*r*.05,r*(.12+i()*.17),i,.95)}if(a===1&&(function(e,t,n,r,i){av(e,t,n+8,r*1.4,r*.95+8,e=>{e.translate(0,-8);for(let t=0;t<3;t++)lv(e,-r*(.52-t*.04),-r*.035*(t+1)+3,r*(1.04-t*.08),r*.036,.9-t*.08);let t=-r*.1,n=r*.4;e.fillStyle=Y(.16),e.fillRect(-r*.4,t-n,r*.8,n),sv(e,-r*.05,t-n*.5,r*.1,n*.5),[-.42,-.27,-.12,.1,.25,.4].forEach((a,o)=>{o===1&&i()<.5?uv(e,i,a*r,t,r*.07,n*.42):uv(e,i,a*r,t,r*.07,n)}),lv(e,-r*.49,t-n-r*.05,r*.98,r*.055,.95),rv(e,Y(.72,.05),[-r*.52,t-n-r*.05],[r*.52,t-n-r*.05],[r*.03,t-n-r*.25]),rv(e,Y(.4),[-r*.38,t-n-r*.065],[r*.38,t-n-r*.065],[r*.02,t-n-r*.2]),ov(e,i,-r/2,t-n-r*.25,r,n+r*.3,r*.8,9,0,.16)}),E0(`p`,t+r*.3,n-r*.1,r*.1)}(e,t-r*.06,l+3,r*.5,i),vv(e,t+r*.36,l+4,r*.22,i,.95),vv(e,t-r*.42,l+5,r*.13,i,.95)),a===2&&(pv(e,t+r*.12,l+4,r*.13,r*.45,i,`cono`),mv(e,t-r*.16,l+5,r*.17,r*.12,i)),a===4)for(let n of[-.3,-.08,.2])mv(e,t+n*r,l+5,r*.17,r*(.1+i()*.08),i);if(i()<.75&&E0(`p`,t+(i()-.5)*r*.6,l+2,Math.min(13,r*.055)),a===3||i()<.25){let a=t+r*(i()<.5?-.3:.28),o=Math.min(b0-n,r*1.7),s=r*.035;for(let t=0;t<16;t++){let r=t/15-.5,c=e.createLinearGradient(0,n,0,n+o);c.addColorStop(0,Y(.7+i()*.3,0,0,.85)),c.addColorStop(.6,Y(.85,0,0,.5)),c.addColorStop(1,Y(1,0,0,0)),e.strokeStyle=c,e.lineWidth=1+i()*2.4,e.beginPath(),e.moveTo(a+r*s*2,n-2),e.quadraticCurveTo(a+r*s*2.6,n+o*.3,a+r*s*(3.4+i()*1.4),n+o*(.7+i()*.3)),e.stroke()}}}function Sv(e,t,n,r,i,a,o=Math.random){let s=a*i,c=(e,a)=>[t+e*r+s*a,n-i*a];rv(e,Y(.16,.62),c(-.5,0),c(-.46,.76),c(-.02,1),c(.02,.66),c(.06,0)),rv(e,Y(.52,.5),c(.02,0),c(0,.68),c(-.02,1),c(.2,.78),c(.24,0)),rv(e,Y(.95,.42),c(.22,0),c(.18,.78),c(-.02,1),c(.44,.7),c(.5,0)),e.save();for(let t=0;t<6;t++){let t=o()*.7,n=(o()-.5)*.8;rv(e,Y(o()<.5?1:.1,.4,0,.3),c(n,t),c(n+.12,t+.05+o()*.12),c(n+.05,t+.2))}e.strokeStyle=Y(1,.1,0,.75),e.lineWidth=1.2,e.beginPath();for(let t of[c(.23,.02),c(.19,.78),c(-.02,1)])e.lineTo(...t);e.stroke(),e.restore()}function Cv(e,t,n,r,i){av(e,t,n+r*2,r*2.6,r*3.4,e=>{e.translate(0,-r*2);let t=e.createRadialGradient(r*.4,-r*.4,0,0,0,r*1.15);t.addColorStop(0,Y(1,.1)),t.addColorStop(.5,Y(.7,.1)),t.addColorStop(1,Y(.2,.1)),e.fillStyle=t,e.beginPath(),e.moveTo(-r*.24,r*1.28),e.bezierCurveTo(-r*.5,r*.9,-r*1.02,r*.55,-r,-r*.05),e.bezierCurveTo(-r*.95,-r*1.3,r*.95,-r*1.3,r,-r*.05),e.bezierCurveTo(r*1.02,r*.55,r*.5,r*.9,r*.24,r*1.28),e.fill(),e.save(),e.globalCompositeOperation=`source-atop`;for(let t of[-.72,-.3,.2,.66])e.strokeStyle=Y(.45+t*.4,.95,0,.9),e.lineWidth=r*.2,e.beginPath(),e.moveTo(0,-r),e.bezierCurveTo(t*r*1.5,-r*.7,t*r*1.4,r*.4,t*r*.25,r*1.3),e.stroke();e.restore(),e.strokeStyle=Y(.2,0,0,.8),e.lineWidth=1;for(let t of[-.2,.2])e.beginPath(),e.moveTo(t*r,r*1.28),e.lineTo(t*r*.85,r*1.62),e.stroke();lv(e,-r*.2,r*1.6,r*.4,r*.28,.75),sv(e,-r*.07,r*1.36,r*.14,r*.16),ov(e,i,-r,-r,r*2,r*2,r*1.4,r*.3,1.4,.13)})}function wv(e,t,n,r){E0(`r`,e,t,1,n,r)}function Tv(e,t,n,r,i,a){let o=[];for(let e=0;e<9*a;e++){let e=t()*2-1;o.push([n+e*r,(50+t()**1.6*90+(1-e*e)*70)*a,(15+t()*22)*a])}o.push([n+r*.22,258*a,46*a,`templete`],[n-r*.48,178*a,30*a,`cono`]),o.sort((e,t)=>t[1]-e[1]);for(let[n,r,a,s]of o)pv(e,n,i(n)+24,a,r,t,s);let s=Array.from({length:13*a|0},()=>n+(t()*2-1)*r*1.2).sort((e,n)=>t()-.5);for(let n of s)mv(e,n,i(n)+28,(26+t()*30)*a,(22+t()*34)*a,t);for(let e=0;e<4;e++){let e=n+(t()*2-1)*r*.8,o=(62+t()*46)*a;wv(e,i(e)-o,e+(34+t()*24)*a,i(e)-o-(t()-.5)*14)}}var Ev={"0-0":e=>{tv(e,11,{n:11,alto:.72,ancho:.62,base:.15,meseta:1});let t=w(4);for(let[n,r,i]of[[260,90,20],[1420,60,13],[2560,120,24],[3300,74,15]])Cv(e,n,r,i,t)},"0-1":e=>{let t=w(21),[n]=nv(e,22,{capas:1,alto:.32});for(let r=0;r<16;r++){let r=t()*J;gv(e,r,n(r)+14,40+t()*34,t)}Tv(e,t,1560,170,n,.92),Tv(e,t,3560,190,n,1.05),hv(e,640,n(800)+24,6,44,92,t),Tv(e,t,380,200,n,1),pv(e,1210,n(1210)+26,30,120,t,`ruina`),mv(e,1270,n(1270)+24,44,40,t),hv(e,2560,n(2700)+20,5,50,74,t,.4),Tv(e,t,2170,250,n,1.22),mv(e,3080,n(3080)+26,60,40,t),pv(e,3150,n(3150)+26,34,160,t,`cebolla`),mv(e,3210,n(3210)+26,46,52,t),pv(e,3800,n(3800)+26,24,88,t,`terraza`),nv(e,24,{capas:1,alto:.19});for(let n=0;n<26;n++)gv(e,t()*J,b0*(.85+t()*.05),30+t()*36,t)},"0-2":e=>{let t=w(31),[n]=nv(e,32,{capas:2,alto:.42});hv(e,380,n(520)+40,4,82,186,t,.3),pv(e,1500,n(1500)+30,62,196,t,`cebolla`),mv(e,1590,n(1590)+26,84,78,t),mv(e,1420,n(1420)+26,70,56,t),wv(1530,n(1530)-96,1610,n(1610)-72),pv(e,2460,n(2460)+24,54,120,t,`ruina`),mv(e,3020,n(3020)+26,96,70,t),pv(e,3110,n(3110)+26,44,150,t,`terraza`),mv(e,3200,n(3200)+28,74,60,t),wv(3040,n(3040)-74,3100,n(3100)-96);for(let[r,i,a]of[[1010,6,150],[1760,4,90],[2200,5,130],[2760,7,160],[3640,6,190],[150,3,80]])for(let o=0;o<i;o++){let i=r+(t()-.5)*a*2;gv(e,i,n(i)+10,56+t()*86,t)}nv(e,33,{capas:1,alto:.15})},"1-0":e=>{let t=w(41);for(let n=0;n<17;n++){let r=(n+.5+(t()-.5)*.8)/17*J,i=50+t()**1.5*170;xv(e,r,110+t()*210,i,t,[0,3,0,1,2,4,0][n%7])}},"1-1":e=>{let t=w(52),n=[[250,262,330,1],[730,180,180,3],[1090,300,270,2],[1500,170,250,4],[1900,290,210,0],[2330,210,350,2],[2800,320,160,3],[3180,240,300,4],[3560,150,130,0],[3870,270,260,1]];n.forEach(([n,r,i,a])=>xv(e,n,r,i,t,a));for(let r=0;r<n.length-1;r++){let[i,a,o]=n[r],[s,c,l]=n[r+1],u=i+o/2-6,d=s-l/2+6;if(d-u>190||r===6)continue;let f=Math.max(a,c)+24,p=e=>{let t=1-e;return[t*t*u+2*t*e*(u+d)/2+e*e*d,t*t*a+2*t*e*f+e*e*c]};for(let t of[0,-12]){e.strokeStyle=Y(.4),e.lineWidth=t?1.3:2,e.beginPath();for(let n=0;n<=16;n++){let[r,i]=p(n/16);e.lineTo(r,i+t)}e.stroke()}for(let n=1;n<22;n++){let[i,a]=p(n/22);e.fillStyle=Y(.55+t()*.35),e.fillRect(i-2,a-1,4.4,3),n%3==0&&(e.strokeStyle=Y(.4),e.lineWidth=1,e.beginPath(),e.moveTo(i,a),e.lineTo(i,a-12),e.stroke()),(n===7||n===14)&&E0(r%2&&n===14?`f`:`p`,i,a,12)}}},"1-2":e=>{let t=w(63),n=(e,t)=>354+t*60+Math.sin(e/J*x0*5+t*2)*34+Math.sin(e/J*x0*13+t)*14;e.fillStyle=Y(.2,.7),e.fillRect(0,452,J,60);for(let r=0;r<3;r++){for(let i=0;i<74;i++){let a=(i+t()*.9)/74*J,o=26+t()**1.4*52-r*4,s=n(a,r)+t()*22,c=t()<.13?.95:0;av(e,a,s+o*1.3,o*3.4,o*2.7,e=>{e.translate(0,-o*1.3),_v(e,0,0,o,t,c),e.fillStyle=Y(.16,c*.6),e.fillRect(-o*.8,o*.3,o*1.6,o)})}if(r===0){for(let[r,i,a]of[[270,`cono`,170],[1180,`cebolla`,120],[2290,`cono`,210],[3420,`terraza`,150]])pv(e,r,n(r,0)+30,44,a,t,i),mv(e,r+54,n(r+54,0)+26,62,50,t);wv(300,n(300,0)-80,352,n(350,0)-60)}}for(let[n,r,i]of[[640,150,34],[1760,200,24],[2020,100,42],[3760,170,30]])Cv(e,n,r,i,t)},"2-0":e=>{tv(e,71,{n:13,alto:.97,ancho:.8,base:.12,nieve:.34,aspero:1.15})},"2-1":e=>{let t=w(81),n=tv(e,82,{n:11,alto:.5,ancho:.85,base:.2,nieve:.4,aspero:.95});for(let[r,i,a]of[[340,9,1],[1310,5,.7],[2060,12,1.15],[3340,7,.9]])for(let o=0;o<i;o++){let i=t()*2-1,o=r+i*95*a,s=(50+t()*200)*(1.1-Math.abs(i)*.75)*a;Sv(e,o,n(o)+34,(12+t()*24)*a,s,i*.36,t)}pv(e,1640,n(1640)+20,36,110,t,`cebolla`),mv(e,1700,n(1700)+22,52,40,t),pv(e,840,n(840)+20,28,130,t,`cono`),mv(e,2700,n(2700)+22,60,44,t),mv(e,2760,n(2760)+22,44,58,t),pv(e,2810,n(2810)+20,26,90,t,`terraza`);let r=Array.from({length:210},()=>{let e=t()*J;return[e,Math.max(n(e)+20,392)+t()*90]}).sort((e,t)=>e[1]-t[1]);for(let[n,i]of r)t()<.5+.5*Math.sin(n/J*x0*9)&&yv(e,n,i,26+t()*42,t)},"2-2":e=>{let t=w(91),[n]=nv(e,92,{capas:1,alto:.3,mancha:.5}),r=[];for(let e=0;e<150;e++){let e=t()*J;Math.sin(e/J*x0*7+1)>-.45+t()*.5&&r.push([e,10+t()*40,50+t()**1.3*170])}r.sort((e,t)=>e[1]-t[1]);for(let r of[500,1490,2570,2660,3570]){let i=n(r)+12,a=70+t()*20;av(e,r,i+20,a*1.6,130,e=>{e.translate(0,-20),uv(e,t,0,18,a,58,0);for(let t=0;t<6;t++)e.fillStyle=Y(.1,0,0,.3),e.fillRect(-a/2,-t*8,a,1.4);rv(e,Y(.98,.02),[-a*.66,-36],[-a*.1,-82],[a*.06,-84],[a*.68,-34],[a*.5,-32],[a*.3,-37],[a*.1,-31],[-a*.2,-36],[-a*.4,-30]),lv(e,a*.2,-92,10,26,.8),sv(e,-a*.26,-14,12,14),sv(e,a*.12,-14,12,14)}),E0(`p`,r+a*.62,i+4,17)}for(let[i,a,o]of r)yv(e,i,n(i)+a,o,t);wv(2590,n(2600)-12,2648,n(2650)-14),nv(e,93,{capas:1,alto:.15,mancha:.4})}},ey=(e,t,n,r,i)=>vv(e,t,n,r,i,.95),ty=(e,t,n,r,i)=>vv(e,t,n,r,i,0);function ny(e,t,n,r,i,a=.1){e.fillStyle=cv(e,t-r/2,r,a),e.beginPath(),e.moveTo(t-r*.56,n-i*.34),e.quadraticCurveTo(t-r*.3,n-i*.2,t-r*.2,n-i),e.lineTo(t+r*.2,n-i),e.quadraticCurveTo(t+r*.3,n-i*.2,t+r*.56,n-i*.34),e.quadraticCurveTo(t+r*.3,n+i*.16,t,n+i*.12),e.quadraticCurveTo(t-r*.3,n+i*.16,t-r*.56,n-i*.34),e.fill(),e.strokeStyle=Y(.1,a,0,.3),e.lineWidth=1;for(let a=-4;a<5;a++)e.beginPath(),e.moveTo(t+a*r*.045,n-i),e.quadraticCurveTo(t+a*r*.06,n-i*.3,t+a*r*.11,n+i*.05),e.stroke()}function ry(e,t,n,r,i,a){av(e,t,n+20,r*1.7,r*(.5*i+1.1)+20,e=>{e.translate(0,-20);let t=r,n=0;uv(e,a,0,20,t*.8,22);for(let r=0;r<i;r++){let i=t*.34;uv(e,a,0,n,t*.66,i);let o=r?3:4;for(let r=0;r<o;r++)sv(e,(r-(o-1)/2)*t*.15-t*.035,n-i*.62,t*.07,i*.4,a()<.8?1:.2);e.fillStyle=Y(.75,.9),e.fillRect(-t*.35,n-i-1,t*.7,2.5),ny(e,0,n-i,t*1.18,t*.22,r%2?.06:.7),n-=i+t*.15,t*=.83}e.strokeStyle=Y(.9,.1),e.lineWidth=2.4,e.beginPath(),e.moveTo(0,n+4),e.lineTo(0,n-r*.42),e.stroke();for(let t=0;t<4;t++)e.fillStyle=Y(.8-t*.08),e.fillRect(-5+t,n-r*.08*(t+1),10-t*2,2)}),E0(`f`,t+r*.5,n-r*.3,r*.14)}function iy(e,t,n,r){av(e,t,n+8,r*1.5,r*1.2,e=>{e.translate(0,-8);for(let t of[-1,1])e.fillStyle=cv(e,t*r*.36-r*.05,r*.1,.95),rv(e,e.fillStyle,[t*r*.39-r*.05,8],[t*r*.39+r*.05,8],[t*r*.34+r*.045,-r*.9],[t*r*.34-r*.045,-r*.9]);lv(e,-r*.42,-r*.7,r*.84,r*.07,.9,.95),e.fillStyle=cv(e,-r*.6,r*1.2,.9),e.beginPath(),e.moveTo(-r*.62,-r*1.04),e.quadraticCurveTo(0,-r*.93,r*.62,-r*1.04),e.lineTo(r*.56,-r*.88),e.quadraticCurveTo(0,-r*.8,-r*.56,-r*.88),e.fill()})}function ay(e,t,n,r,i,a,o=0){av(e,t,n+40,r*1.5,i*1.3+60,e=>{e.translate(0,-40);let t=i>r*3?1+(a()*3|0):1,n=r,s=40,c=i+40;for(let r=0;r<t;r++){let i=r===t-1?c:c*(.45+a()*.25);c-=i,lv(e,-n/2,s-i,n,i,.6+a()*.25),ov(e,a,-n/2,s-i,n,i,n*i/240,6,1.57,.1);let l=Math.max(5.5,n/(4+a()*4|0)),u=8+a()*4,d=a()<.3;for(let t=s-i+9;t<s-14;t+=u){let r=a()<.85;for(let i=-n/2+l*.3;i<n/2-l*.5;i+=l)r&&a()<.52?(e.fillStyle=`rgb(200,${150+a()*105|0},${o&&a()<.16?220:0})`,e.fillRect(i,t,d?l*.92:l*.55,u*.48)):(e.fillStyle=Y(.12,0,0,.34),e.fillRect(i,t,l*.55,u*.48))}s-=i,e.fillStyle=Y(.95),e.fillRect(-n/2-1,s-2,n+2,3),n*=.62+a()*.22}n/=.75;let l=a();if(l<.4?(e.strokeStyle=Y(.5),e.lineWidth=2.2,e.beginPath(),e.moveTo(0,s),e.lineTo(0,s-r*.9),e.stroke(),e.fillStyle=`rgb(255,255,255)`,e.beginPath(),e.arc(0,s-r*.9,2.6,0,x0),e.fill()):l<.6?(lv(e,-n*.22,s-n*.34,n*.4,n*.3,.8),rv(e,Y(.7),[-n*.26,s-n*.32],[n*.22,s-n*.32],[-n*.02,s-n*.5])):l<.78&&rv(e,oy(e,n),[-n/2,s],[n/2,s],[n/2,s-n*.2],[-n/2,s-n*.75]),o&&a()<.72){let t=a()<.5?-1:1,n=7+a()*9,o=i*(.2+a()*.3),s=t*r*.5-(t>0?0:n),c=-i*(.35+a()*.35);e.fillStyle=Y(.12),e.fillRect(s-2,c-2,n+4,o+4),e.fillStyle=`rgb(255,40,255)`,e.fillRect(s,c,n,o),e.fillStyle=Y(.1,.2,0,.8);for(let t=0;t<o/11;t++){let r=c+4+t*11;e.fillRect(s+2,r,n-4,2),e.fillRect(s+2+a()*(n-6),r,2,7)}}})}var oy=(e,t)=>{let n=e.createLinearGradient(-t/2,0,t/2,0);return n.addColorStop(0,Y(.3)),n.addColorStop(1,Y(.85)),n};function sy(e,t,n,r,i,a){av(e,t,n+30,r*1.5,i+r*2.4+30,e=>{e.translate(0,-30),uv(e,a,0,30,r,i+30,0);let t=Math.max(2,i/24|0),n=Math.max(3,r/15|0);for(let o=0;o<t;o++){let s=-i+9+o*i/t;e.fillStyle=Y(.98,0,0,.6),e.fillRect(-r*.52,s-6,r*1.04,1.8);for(let t=0;t<n;t++){let i=-r*.43+t*r*.86/(n-1)-2.4;sv(e,i,s+2,5,9,a()<.55?1:.12),e.fillStyle=Y(.1,0,0,.5),e.fillRect(i-1.6,s+12,8.4,1.8)}}dv(e,a,0,-i,r*1.1,4);let o=r*.3;rv(e,oy(e,r),[-r*.5,-i-3],[r*.5,-i-3],[r*.42,-i-o],[-r*.42,-i-o]);for(let t of[-.26,0,.26])sv(e,t*r-3,-i-o*.62,6,9,.9);if(a()<.75){let t=(a()<.5?-1:1)*r*.24;uv(e,a,t,-i-o+2,r*.3,r*.2),fv(e,a,t,-i-o-r*.18,r*.36,a()<.6?`cebolla`:`cono`)}}),a()<.5&&E0(`b`,t+r*.3,n-i-r*.28,r*.35)}function cy(e,t,n,r,i,a){av(e,t,n+10,r*3,i+r+20,e=>{e.translate(0,-10),lv(e,-r,-8,r*2,18,.9),uv(e,a,0,10,r,i*.7+10,0);for(let t=0;t<5;t++)sv(e,-3,-i*(.12+t*.11),6,13,.8);dv(e,a,0,-i*.7,r*1.25,5),uv(e,a,0,-i*.7,r*1.12,r*1.2,0),e.fillStyle=Y(.1),e.beginPath(),e.arc(0,-i*.7-r*.6,r*.43,0,x0),e.fill(),sv(e,-r*.36,-i*.7-r*.96,r*.72,r*.72,1),e.strokeStyle=Y(.08),e.lineWidth=3,e.beginPath(),e.moveTo(0,-i*.7-r*.88),e.lineTo(0,-i*.7-r*.6),e.lineTo(r*.18,-i*.7-r*.5),e.stroke(),dv(e,a,0,-i*.7-r*1.2,r*1.3,5),rv(e,oy(e,r),[-r*.6,-i*.7-r*1.2],[r*.6,-i*.7-r*1.2],[r*.06,-i],[-r*.06,-i])})}function ly(e,t,n,r,i){av(e,t,n+6,r*1.1,r*1.15+6,e=>{e.translate(0,-6);let t=(t,n,r,a,o)=>{e.lineCap=`round`;for(let[i,s,c]of[[0,.3,1],[.1,.52,.72],[.24,.82,.36]])e.strokeStyle=Y(s),e.lineWidth=o*c,e.beginPath(),e.moveTo(t+o*i,n),t!==r&&e.lineTo(r+o*i,n),e.lineTo(r+o*i,a),e.stroke();e.strokeStyle=Y(.1,0,0,.4),e.lineWidth=1;for(let t of[-.28,-.08,.14,.32])e.beginPath(),e.moveTo(r+o*t,n-o*.2),e.lineTo(r+o*t,a-o*.3),e.stroke();if(i()<.8)for(let t=0;t<4;t++)e.fillStyle=Y(.8+i()*.2,.95),e.beginPath(),e.arc(r+(i()-.5)*o*.7,a-o*.45,o*.15,0,x0),e.fill()},n=r*.13,a=1+(i()*3|0);for(let e=0;e<a;e++){let a=e%2?-1:1,o=-r*(.24+i()*.22);t(0,o,a*r*(.2+i()*.06),o-r*(.22+i()*.2),n*.76)}t(0,6,0,-r*.94,n)})}function uy(e,t,n,r,i){mv(e,t,n,r,r*.55,i),av(e,t-r*.42,n+10,r*.7,r*1.6,e=>{e.translate(0,-10),uv(e,i,0,10,r*.3,r*.95,0),sv(e,-r*.05,-r*.66,r*.1,r*.16),dv(e,i,0,-r*.85,r*.36,3),e.fillStyle=cv(e,-r*.15,r*.3),e.beginPath(),e.arc(0,-r*.87,r*.14,Math.PI,0),e.fill(),e.fillStyle=Y(.95),e.fillRect(-1,-r*1.2,2.4,r*.22),e.fillRect(-r*.05,-r*1.13,r*.1,2.4)})}function dy(e,t,n,r,i,a){av(e,t,n+16,r*3.4,i*1.35,e=>{e.translate(0,-16);let t=e=>r*(.5-.17*e);for(let n=0;n<6;n++){let r=n/6,a=(n+1)/6;rv(e,cv(e,-t(r),t(r)*2,n%2?.95:0),[-t(r),-i*r+(n?0:16)],[t(r),-i*r+(n?0:16)],[t(a),-i*a],[-t(a),-i*a])}ov(e,a,-r/2,-i,r,i,i*.5,8,0,.13);for(let t of[.25,.55])sv(e,r*.02,-i*t,r*.12,r*.2);dv(e,a,0,-i,r*.92,4),e.fillStyle=`rgb(255,255,0)`,e.fillRect(-r*.2,-i-r*.42,r*.4,r*.4);let n=e.createRadialGradient(0,-i-r*.2,0,0,-i-r*.2,r*1.5);n.addColorStop(0,`rgba(255,255,0,.8)`),n.addColorStop(1,`rgba(255,255,0,0)`),e.fillStyle=n,e.fillRect(-r*1.6,-i-r*1.7,r*3.2,r*3),e.fillStyle=Y(.2);for(let t of[-.2,-.02,.16])e.fillRect(t*r,-i-r*.44,2,r*.44);e.fillStyle=cv(e,-r*.28,r*.56,.95),e.beginPath(),e.arc(0,-i-r*.42,r*.27,Math.PI,0),e.fill()}),E0(`b`,t+r*.1,n-i-r*.7,r*.24)}function fy(e,t,n,r,i){av(e,t,n+r*.3,r*2,r*2,e=>{e.translate(0,-r*.3),rv(e,oy(e,r*1.2),[-r*.6,-r*.06],[r*.66,-r*.1],[r*.42,r*.16],[-r*.44,r*.16]),e.fillStyle=Y(.8,.95),e.fillRect(-r*.56,-r*.05,r*1.14,r*.06),e.strokeStyle=Y(.4),e.lineWidth=1.6,e.beginPath(),e.moveTo(0,0),e.lineTo(0,-r*1.5),e.stroke();let t=i()<.4?.95:.02;e.fillStyle=Y(.95,t),e.beginPath(),e.moveTo(r*.04,-r*1.45),e.quadraticCurveTo(r*.72,-r*.7,r*.58,-r*.2),e.lineTo(r*.04,-r*.18),e.fill(),e.fillStyle=Y(.6,t?0:.9),e.beginPath(),e.moveTo(-r*.04,-r*1.3),e.quadraticCurveTo(-r*.5,-r*.6,-r*.46,-r*.2),e.lineTo(-r*.04,-r*.2),e.fill()})}function py(e,t,n,r,i,a,o=1){if(o)for(let o=0;o<26;o++){let s=o/26,c=t+s*r*.55+(a()-.5)*30*s,l=n-i*(.97+s*.42)+(a()-.5)*16,u=14+s*r*.11;av(e,c,l+u,u*2.6,u*2.2,e=>{e.translate(0,-u);let t=e.createRadialGradient(u*.2,-u*.3,0,0,0,u*1.1);if(t.addColorStop(0,Y(.85,0,0,.7-s*.4)),t.addColorStop(.6,Y(.4,0,0,.5-s*.3)),t.addColorStop(1,Y(.2,0,0,0)),e.fillStyle=t,e.fillRect(-u*1.3,-u*1.1,u*2.6,u*2.2),s<.22){let t=e.createRadialGradient(0,u*.5,0,0,u*.5,u*1.2);t.addColorStop(0,`rgba(255,220,0,${.8-s*3})`),t.addColorStop(1,`rgba(255,220,0,0)`),e.fillStyle=t,e.fillRect(-u*1.3,-u*1.1,u*2.6,u*2.2)}})}av(e,t,n+20,r*1.1,i*1.08+20,e=>{e.translate(0,-20);let t=r*.075,n=[[-r/2,20]],o=e=>t+(r/2-t)*(1-e)**1.75;for(let e=1;e<=30;e++)n.push([-o(e/30)+(a()-.5)*7,-i*e/30]);n.push([-t*.5,-i*.985],[t*.4,-i*.98]);for(let e=30;e>=0;e--)n.push([o(e/30)+(a()-.5)*7,-i*e/30]);n.push([r/2,20]),rv(e,oy(e,r*.7),...n),ov(e,a,-r/2,-i,r*.5,i,r*i/420,26,2.1,.16,2.2),ov(e,a,0,-i,r*.5,i,r*i/420,26,1.02,.16,2.2),e.save(),e.globalCompositeOperation=`source-atop`,e.lineCap=`round`,e.lineJoin=`round`;let s=(t,n,o,s,c)=>{let l=[],u=t;for(let e=n;e>c;e-=.035)l.push([u,-i*e]),u+=o*r*.015*(1+(1-e)*1.2)+Math.sin(e*31+t)*r*.011+(a()-.5)*r*.014;for(let[t,n]of[[s*2.4,`rgba(255,150,120,.22)`],[s*.9,`rgba(255,190,200,.9)`],[s*.35,`rgb(255,255,60)`]]){e.strokeStyle=n;for(let n=1;n<l.length;n++)e.lineWidth=t*(.55+n/l.length*.8),e.beginPath(),e.moveTo(...l[n-1]),e.lineTo(...l[n]),e.stroke()}return l};for(let[e,n,o]of[[-t*.4,-1.1,5],[t*.15,.35,7],[t*.5,1.35,4]]){let t=s(e,.965,n,o*Math.min(1.25,r/420),.06+a()*.2),c=t[t.length*.45|0];s(c[0],-c[1]/i,-n*.8,o*.6*Math.min(1.25,r/420),.1+a()*.2)}e.restore()})}var my=(e,t,n,r=9)=>{e.save(),e.lineCap=`round`;for(let i=0;i<r;i++){let r=n()*J,i=t(r)+16+n()*60,a=n()<.5?-1:1;for(let t=0;t<16;t++){let o=r+a*(7+n()*13),s=i+(n()-.3)*8;for(let[n,a]of[[16,`rgba(255,120,120,.16)`],[5,`rgba(255,190,200,.95)`],[2,`rgb(255,255,60)`]])e.strokeStyle=a,e.lineWidth=n*(1-t/22),e.beginPath(),e.moveTo(r,i),e.lineTo(o,s),e.stroke();r=o,i=s}}e.restore()};function hy(e,t,n,r,i,a){av(e,t,n+10,r*1.04,i+14,e=>{e.translate(0,-10);let t=e=>r*(.045+.455*(1-e)**2.1),n=[[-r/2,10]];for(let e=0;e<=40;e++)n.push([-t(e/40),-i*e/40-a()*2]);for(let e=40;e>=0;e--)n.push([t(e/40),-i*e/40-a()*2]);n.push([r/2,10]),rv(e,oy(e,r*.6),...n),ov(e,a,-r/2,-i,r*.5,i,r*i/700,30,2.3,.1,2.4),ov(e,a,0,-i,r*.5,i,r*i/700,30,.85,.1,2.4),e.save(),e.globalCompositeOperation=`source-atop`;let o=[[-r,-i*1.2]];for(let e=0;e<=22;e++)o.push([(e/22-.5)*r*.5,-i*(e%2?.5+a()*.1:.64+a()*.08)]);o.push([r,-i*1.2]);let s=e.createLinearGradient(-r*.12,0,r*.12,0);s.addColorStop(0,Y(.45,.95)),s.addColorStop(.5,Y(.7,.95)),s.addColorStop(1,Y(1,.95)),rv(e,s,...o),e.restore()})}function gy(e,t,n,r,i,a){let o=e=>{let t=Math.abs(e-n)/r;return a-Math.max(0,1-t*t)**.8*i*(.8+.2*Math.sin(e*.021+n)+.07*Math.sin(e*.083))};return av(e,n,b0,r*2.1,330,e=>{let i=[[-r,0]];for(let e=0;e<=50;e++){let a=e/25-1;i.push([a*r,o(n+a*r)-b0+(t()-.5)*5])}i.push([r,0]),rv(e,oy(e,r*1.4),...i),ov(e,t,-r,-330,r*2,330,r*1.8,22,1.1,.15,2.4)}),o}function _y(e,t,n,r,i){let a=Array.from({length:r},()=>[t()*J,6+t()*34]).sort((e,t)=>e[1]-t[1]);for(let[e,t]of a)i(e,n(e)+t,t)}Object.assign(Ev,{"3-0":e=>{let t=w(312);hy(e,1150,b0,1700,390,t),hy(e,3200,b0,1200,270,t);let n=S0();tv(n,311,{n:12,alto:.34,ancho:.8,base:.14,aspero:.6}),e.drawImage(n.canvas,0,0)},"3-1":e=>{let t=w(321),[n]=nv(e,322,{capas:1,alto:.42,mancha:.5});for(let[r,i,a]of[[420,96,5],[1750,70,3],[2620,110,5],[3560,78,4]])ry(e,r,n(r)+14,i,a,t);for(let r of[560,1660,2760,3440,1100])mv(e,r,n(r)+22,52,36,t);_y(e,t,n,70,(n,r,i)=>(t()<.72?ey:ty)(e,n,r,34+i+t()*34,t));for(let t of[900,2150,3150])iy(e,t,n(t)+30,62);nv(e,324,{capas:1,alto:.2,mancha:.5}),_y(e,t,e=>b0*.84,34,(n,r)=>ey(e,n,r,36+t()*30,t))},"3-2":e=>{let t=w(331),[n]=nv(e,332,{capas:2,alto:.42,mancha:.5});ry(e,1300,n(1300)+20,150,4,t),ry(e,3340,n(3340)+20,120,3,t),function(e,t,n,r,i){av(e,n,r+10,i*1.2,i*.5,e=>{e.translate(0,-10);for(let[t,n,r]of[[0,.3,9],[-26,.85,4],[-15.6,.6,3]])e.strokeStyle=Y(n,.95),e.lineWidth=r*i/160,e.beginPath(),e.moveTo(-130,t),e.quadraticCurveTo(0,-88.4+t,i/2,t),e.stroke();for(let t=0;t<=10;t++){let n=t/10,r=(n-.5)*i,a=-176.8*n*(1-n);e.fillStyle=Y(.5+n*.4,.95),e.fillRect(r-1.6,a-i*.12,3.4,i*.12)}});for(let e of[-.2,.1])E0(`p`,n+e*i,r-i*.16,i*.1)}(e,t,2300,n(2300)+6,260),iy(e,520,n(520)+14,140),_y(e,t,n,24,(n,r)=>ey(e,n,r,90+t()*90,t));for(let r of[700,1700,2900])mv(e,r,n(r)+30,90,62,t),wv(r-30,n(r)-34,r+60,n(r+60)-40);nv(e,333,{capas:1,alto:.15,mancha:.5})},"4-0":e=>{tv(e,411,{n:13,alto:.8,ancho:.85,base:.2,aspero:1.1})},"4-1":e=>{let t=w(421),n=tv(e,422,{n:8,alto:.5,ancho:1,base:.24,aspero:.5}),r=Array.from({length:230},()=>{let e=t()*J;return[e,n(e)+10+t()*(b0-n(e))*.75]}).sort((e,t)=>e[1]-t[1]);for(let[n,[i,a]]of r.entries()){let r=30+a/b0*44*t()+12;(n%9==0?n=>yv(e,i,a,r*1.5,t,0):n=>vv(e,i,a,r,t,t()<.5?.95:0))()}hv(e,1900,430,7,62,150,t,0);for(let n of[760,3240,3330])mv(e,n,440,58,44,t);pv(e,830,440,34,120,t,`cono`)},"4-2":e=>{let t=w(431),[n]=nv(e,432,{capas:2,alto:.4,mancha:.8});for(let[r,i]of[[900,0],[2150,1],[3300,0]])mv(e,r,n(r)+30,104,74,t),i&&pv(e,r+90,n(r+90)+30,50,170,t,`cono`),wv(r+40,n(r)-40,r+130,n(r+130)-44);_y(e,t,n,44,(n,r)=>t()<.14?yv(e,n,r,150+t()*70,t,0):vv(e,n,r,80+t()*100,t,t()<.6?.95:0));for(let[n,r,i]of[[1500,130,34],[2700,90,44]])Cv(e,n,r,i,t);nv(e,433,{capas:1,alto:.14,mancha:.8})},"5-0":e=>{let t=w(511),n=[];for(let e=0;e<92;e++)n.push([t()*J,60+t()**2*250*(.5+.5*Math.sin(e))]);n.sort((e,t)=>t[1]-e[1]),e.fillStyle=Y(.3);for(let[r,i]of n)ay(e,r,472,34+t()*40,Math.max(50,Math.abs(i)+40),t);e.fillStyle=Y(.35),e.fillRect(0,462,J,50),_y(e,t,()=>478,60,(n,r)=>vv(e,n,r,34+t()*22,t,t()<.5?.95:0))},"5-1":e=>{let t=w(521);for(let n=20;n<J;n+=60+t()*34)Math.abs((n+1050)%2048-1024)<120||(t()<.72?sy(e,n,446,62+t()*34,90+t()*110,t):ay(e,n,446,60,170+t()*90,t));for(let n of[998,3046])cy(e,(n+J)%J,450,54,330,t);e.fillStyle=Y(.42),e.fillRect(0,444,J,70),_y(e,t,()=>450,84,(n,r)=>vv(e,n,r,50+t()*34,t,t()<.75?.95:0));for(let e=0;e<18;e++)E0(`p`,t()*J,460,12)},"5-2":e=>{let t=w(531),[n]=nv(e,532,{capas:1,alto:.3,mancha:.4});for(let r of[330,470,1500,2480,2620,3560])sy(e,r,n(r)+34,120+t()*20,150+t()*70,t);hv(e,1900,n(2e3)+30,3,90,130,t,0),_y(e,t,n,30,(n,r)=>vv(e,n,r,100+t()*80,t,t()<.8?.95:0));for(let e of[560,1420,2720])wv(e,n(e)-120,e+70,n(e+70)-112);nv(e,533,{capas:1,alto:.13,mancha:.4})},"6-0":e=>{let t=w(611),n=Array.from({length:120},(e,n)=>{let r=t()*J;return[r,90+t()**1.7*260+80*Math.max(0,Math.sin(r/J*x0*3))]}).sort((e,t)=>t[1]-e[1]);for(let[r,i]of n)ay(e,r,502,32+t()*46,i,t,1)},"6-1":e=>{let t=w(621),n=Array.from({length:62},()=>{let e=t()*J;return[e,110+t()**1.5*280*(.55+.45*Math.sin(e/J*x0*4+1))]}).sort((e,t)=>t[1]-e[1]);for(let[r,i]of n)ay(e,r,482,54+t()*54,i,t,1);for(let[t,n]of[[700,92],[2900,110]])av(e,t,482,n*2.4,n*2.7,e=>{e.lineWidth=5;for(let[t,r]of[[-1,.4],[1,.9]])e.strokeStyle=Y(r),e.beginPath(),e.moveTo(0,-n*1.4),e.lineTo(t*n*.6,0),e.stroke();for(let[t,r,i]of[[n,5,Y(.95,.95)],[n*.86,2,Y(.7)]])e.strokeStyle=i,e.lineWidth=r,e.beginPath(),e.arc(0,-n*1.4,t,0,x0),e.stroke();for(let t=0;t<16;t++){let r=t/16*x0,i=Math.cos(r)*n,a=-n*1.4+Math.sin(r)*n;e.strokeStyle=Y(.6),e.lineWidth=1.6,e.beginPath(),e.moveTo(0,-n*1.4),e.lineTo(i,a),e.stroke(),e.fillStyle=`rgb(255,255,${t%2?255:0})`,e.beginPath(),e.arc(i,a,6,0,x0),e.fill()}});e.fillStyle=Y(.2),e.fillRect(0,478,J,34);for(let n=0;n<150;n++)sv(e,t()*J,482+t()*20,4,3)},"6-2":e=>{let t=w(631),n=Array.from({length:30},(e,n)=>[(n+t()*.8)/30*J,90+t()*150]);for(let[r,i]of n)Math.sin(r/J*x0*5)>-.55&&ay(e,r,502,100+t()*60,i+60,t,1);e.fillStyle=Y(.24),e.fillRect(0,416,J,96),e.fillStyle=Y(.9,.9),e.fillRect(0,414,J,4);for(let t=0;t<J;t+=128)lv(e,t,416,16,96,.7),sv(e,t+62,394,7,7),lv(e,t+63,402,4,16,.8);for(let e=0;e<16;e++)E0(`p`,t()*J,415,17)},"7-0":e=>{tv(e,711,{n:9,alto:.82,ancho:.95,base:.2,franjas:1,aspero:.8})},"7-1":e=>{let t=w(721),n=tv(e,722,{n:8,alto:.52,ancho:1,base:.26,franjas:1,aspero:.6});for(let n of[600,2300,3500]){uy(e,n,446,84,t);for(let r=0;r<9;r++)mv(e,n+(t()-.5)*420,440+t()*30,44+t()*26,28+t()*20,t);for(let r=0;r<5;r++)ty(e,n+(t()-.5)*460,460,50+t()*30,t)}for(let r=0;r<46;r++){let r=t()*J;ly(e,r,Math.max(n(r)+24,400)+t()*60,40+t()*44,t)}},"7-2":e=>{let t=w(731),[n]=nv(e,732,{capas:2,alto:.4});uy(e,1240,n(1240)+30,150,t),mv(e,1420,n(1420)+30,110,66,t),mv(e,3050,n(3050)+30,120,74,t),mv(e,3180,n(3180)+30,90,56,t),wv(1480,n(1480)-40,1590,n(1590)-34);for(let r=0;r<44;r++){let r=t()*J;ly(e,r,n(r)+12+t()*20,80+t()*110,t)}nv(e,733,{capas:1,alto:.15})},"8-0":e=>{let t=w(811);for(let[n,r,i]of[[380,330,170],[820,170,80],[1500,260,230],[1760,200,120],[2560,420,190],[3120,120,60],[3680,280,220]]){let a=gy(e,t,n,r,i,474);for(let i=0;i<r/13;i++){let i=n+(t()*2-1)*r*.85;ty(e,i,a(i)+6+t()*14,20+t()*20,t)}}for(let[n,r]of[[1080,22],[2060,26],[3330,20]])fy(e,n,476,r,t)},"8-1":e=>{let t=w(821);for(let[n,r,i]of[[500,330,1],[1780,250,0],[2900,390,1],[3780,170,0]]){let a=e=>{let t=Math.abs(e-n)/r;return 432-Math.max(0,1-t*t)*92*(i?1.15:.8)};av(e,n,b0,r*2.1,260,e=>{let i=[[-r,0],[-r,-80]];for(let e=0;e<=40;e++){let o=e/20-1;i.push([o*r,a(n+o*r)-b0+(t()-.5)*5])}i.push([r,-80],[r,0]),e.fillStyle=oy(e,r*1.4),rv(e,e.fillStyle,...i),ov(e,t,-r,-260,r*2,260,r*1.6,20,.4,.16,2.4)});let o=Array.from({length:i?26:8},()=>n+(t()*2-1)*r*.74).map(e=>[e,a(e)+14+t()*46]).sort((e,t)=>e[1]-t[1]);for(let[n,r]of o){let i=28+t()*18,a=24+t()*22;av(e,n,r+6,i*1.3,a*1.9,e=>{e.translate(0,-6);let n=t()<.4?.9:0;lv(e,-i/2,-a,i,a+6,.95,n),rv(e,Y(.7,n?0:.95),[-i*.58,-a],[i*.58,-a],[i*.3,-a-i*.3],[-i*.3,-a-i*.3]),sv(e,-i*.3,-a*.7,5,7),sv(e,i*.1,-a*.7,5,7)})}for(let i=0;i<r/26;i++){let i=n+(t()*2-1)*r*.9;t()<.6?gv(e,i,a(i)+20,44+t()*30,t,0):ty(e,i,a(i)+24,40+t()*20,t)}i&&dy(e,n+r*.62,a(n+r*.62)+12,40,150,t)}for(let[n,r]of[[1080,46],[1290,30],[2280,54],[3420,40],[40,34]])fy(e,n,440,r,t)},"8-2":e=>{let t=w(831),[n]=nv(e,832,{capas:1,alto:.36,mancha:.6});dy(e,1900,n(1900)+20,84,230,t),mv(e,1790,n(1790)+30,100,60,t),mv(e,560,n(560)+30,110,70,t),mv(e,3300,n(3300)+30,96,66,t);for(let e of[600,3340])wv(e,n(e)-34,e+100,n(e+100)-38);_y(e,t,n,34,(n,r)=>gv(e,n,r,90+t()*90,t,0));for(let r=0;r<9;r++){let i=(r+t()*.7)/9*J,a=n(i)+34;av(e,i,a,110,90,e=>{e.strokeStyle=Y(.7),e.lineWidth=3,e.beginPath(),e.moveTo(0,0),e.lineTo(6,-62),e.stroke();for(let t=0;t<6;t++){let n=Math.PI+t*Math.PI/6;e.fillStyle=Y(.45+t*.1,t%2?.95:.02),e.beginPath(),e.moveTo(6,-76),e.arc(6,-50,42,n,n+Math.PI/6),e.fill()}}),E0(`p`,i+26,a,18)}nv(e,833,{capas:1,alto:.14,mancha:.6})},"9-0":e=>{let t=w(911);py(e,1e3,b0,1200,350,t),py(e,3050,b0,900,300,t);let n=S0();tv(n,912,{n:13,alto:.4,ancho:.6,base:.14,aspero:1.3}),e.drawImage(n.canvas,0,0)},"9-1":e=>{let t=w(921),n=tv(e,922,{n:10,alto:.5,ancho:.8,base:.2,aspero:1.4});py(e,2350,b0,620,330,t),my(e,e=>Math.max(n(e),330),t,12);for(let r=0;r<40;r++){let r=t()*J;Sv(e,r,Math.max(n(r)+26,400)+t()*40,12+t()*16,30+t()*80,(t()-.5)*.5,t)}pv(e,700,440,40,130,t,`ruina`),pv(e,3500,440,44,150,t,`cono`),mv(e,3580,446,60,46,t)},"9-2":e=>{let t=w(931),[n]=nv(e,932,{capas:2,alto:.4,mancha:1.2});my(e,n,t,14);for(let r=0;r<26;r++){let r=t()*J,i=50+t()*130;av(e,r,n(r)+30,i*1.1,i*1.1,e=>{let n=[[-i*.3,0],[-i*.24,-i*.4],[-i*.1,-i*(.7+t()*.3)],[i*.06,-i*(.8+t()*.2)],[i*.22,-i*.45],[i*.32,0]];bv(e,t,n,-i,i,i*.7)})}hv(e,2600,n(2700)+30,4,90,170,t,.5),my(e,()=>b0*.84,t,8),nv(e,933,{capas:1,alto:.12,mancha:1.2})}});function vy(){let e=S0(3072,2560);e.sinVuelta=!0;let t=(t,n,r)=>{for(let i=0;i<2;i++)e.save(),e.beginPath(),e.rect((n+i*6)*256,t*256,256,256),e.clip(),e.translate((n+i*6)*256+128,t*256+256-3),r(w(t*17+n*5+3+i*101),i),e.restore()},n=(t,n,r,i,a=90)=>{for(let o=0;o<n;o++){let n=t()-.5,o=n*a,s=r*(.4+t()*.7)*(1-Math.abs(n)*.9),c=(t()-.35)*44+n*30,l=2.4+t()*2;rv(e,Y(.24+t()*.66+n*.2,i),[o-l,3],[o+c*.35-l*.7,-s*.6],[o+c,-s],[o+c*.35+l*.7,-s*.6],[o+l,3]),t()<.22&&(e.fillStyle=Y(1,0),e.beginPath(),e.ellipse(o+c,-s,3.4,9,.5,0,x0),e.fill())}};t(0,0,(t,n)=>gv(e,0,0,n?128:162,t)),t(0,1,e=>n(e,34,78,.75)),t(0,2,(t,n)=>{uv(e,t,0,0,44,n?104:168);for(let t=-2;t<3;t++)e.fillStyle=Y(.08,0,0,.28),e.fillRect(t*8-1,n?-98:-160,2.4,n?94:150);if(n?fv(e,t,0,-102,42,`ruina`):(lv(e,-30,-184,60,17,1),rv(e,Y(.5),[-30,-184],[12,-184],[2,-198],[-14,-193],[-24,-197])),lv(e,-28,-12,56,14,.9),n)for(let[t,n]of[[-58,12],[52,16],[74,8]])rv(e,Y(.62),[t-n,2],[t-n*.7,-n],[t+n*.4,-n*1.2],[t+n,2])}),t(0,3,(t,n)=>{let r=(t,n)=>{e.save(),e.translate(t,0),e.scale(n,n);let r=e.createRadialGradient(18,-66,0,0,-48,58);r.addColorStop(0,Y(1,.12)),r.addColorStop(.45,Y(.66,.16)),r.addColorStop(1,Y(.12,.2)),e.fillStyle=r,e.beginPath(),e.moveTo(-14,-98),e.bezierCurveTo(-54,-72,-46,-16,-17,1),e.lineTo(17,1),e.bezierCurveTo(46,-16,54,-72,14,-98),e.fill(),e.save(),e.clip(),e.fillStyle=Y(.85,.95),e.beginPath();for(let t=0;t<=12;t++)e.lineTo(-48+t*8,t%2?-72:-60);for(let t=12;t>=0;t--)e.lineTo(-48+t*8,t%2?-62:-50);e.fill(),e.strokeStyle=Y(.08,0,0,.35),e.lineWidth=2,e.beginPath(),e.moveTo(10,-92),e.lineTo(2,-78),e.lineTo(8,-66),e.lineTo(3,-54),e.stroke(),e.restore(),lv(e,-19,-108,38,11,1),e.fillStyle=Y(.05),e.fillRect(-13,-107,26,3),e.restore()};n?(r(-34,.8),r(30,1.05)):r(0,1.2)});let r=t=>{lv(e,-4,-t,8,t+2,.85);for(let n of[.3,.62])lv(e,-6,-t*n,12,5,1);e.strokeStyle=Y(.5),e.lineWidth=5,e.beginPath(),e.moveTo(0,-t),e.quadraticCurveTo(6,-t-24,32,-t-14),e.stroke();let n=e.createRadialGradient(34,-t+14,0,34,-t+14,60);n.addColorStop(0,`rgba(255,255,0,1)`),n.addColorStop(.24,`rgba(255,230,0,.95)`),n.addColorStop(.29,`rgba(200,255,0,.22)`),n.addColorStop(1,`rgba(200,255,0,0)`),e.fillStyle=n,e.fillRect(-28,-t-48,126,126),lv(e,23,-t-8,22,7,1),lv(e,26,-t+28,16,5,.8),e.strokeStyle=Y(.2),e.lineWidth=1.6;for(let n of[27,34,41])e.beginPath(),e.moveTo(n,-t-2),e.lineTo(n,-t+28),e.stroke()};t(0,4,()=>r(150)),t(1,4,()=>r(120)),t(2,4,()=>r(140)),t(1,0,(t,n)=>vv(e,0,0,n?172:150,t,n?.95:0)),t(1,1,e=>n(e,38,66,0)),t(1,2,t=>{n(t,16,40,0,110);for(let n=0;n<13;n++){let n=(t()-.5)*120,r=26+t()*64,i=(t()-.4)*14,a=5.5+t()*3.5;e.strokeStyle=Y(.4,0),e.lineWidth=2.4,e.beginPath(),e.moveTo(n,2),e.quadraticCurveTo(n,-r*.6,n+i,-r),e.stroke();for(let o=0;o<5;o++){let s=o*x0/5+t();e.fillStyle=Y(.62+.36*Math.cos(s-.8),.95),e.beginPath(),e.ellipse(n+i+Math.cos(s)*a,-r+Math.sin(s)*a*.8,a*.95,a*.62,s,0,x0),e.fill()}e.fillStyle=Y(1),e.beginPath(),e.arc(n+i,-r,a*.45,0,x0),e.fill()}}),t(1,3,()=>{lv(e,-5,-190,10,192,.9);for(let t=0;t<4;t++)e.save(),e.translate(0,-186),e.rotate(t*x0/4+.5),rv(e,Y(t%2?.95:.55,t%2?.9:.1),[0,0],[54,-20],[60,0]),e.strokeStyle=Y(.2,0,0,.5),e.lineWidth=1.5,e.beginPath(),e.moveTo(0,0),e.lineTo(58,-8),e.stroke(),e.restore();e.fillStyle=Y(1),e.beginPath(),e.arc(0,-186,7,0,x0),e.fill()}),t(2,0,t=>yv(e,0,0,226,t)),t(2,1,t=>yv(e,0,0,150,t,.85)),t(2,2,(t,n)=>{for(let[r,i,a]of n?[[-40,60,-.45],[10,118,-.12],[38,84,.4],[-14,40,-.1]]:[[-30,80,-.3],[26,100,.25],[-4,160,.03],[44,50,.5]])Sv(e,r,2,32,i,a,t);rv(e,Y(.95,0),[-74,3],[-46,-9],[-10,-6],[22,-12],[60,-5],[84,3])}),t(2,3,t=>{for(let[n,r,i,a]of[[0,0,88,26],[-6,-24,66,22],[5,-44,50,18],[-2,-61,34,15]]){let o=[];for(let e=0;e<12;e++){let s=e/12*x0;o.push([n+Math.cos(s)*i/2*(.88+t()*.16),r-a/2+Math.sin(s)*a/2*(.86+t()*.2)])}rv(e,cv(e,n-i/2,i),...o),rv(e,Y(1),[n-i*.34,r-a*.8],[n+i*.1,r-a*1.08],[n+i*.4,r-a*.72],[n+i*.1,r-a*.78])}e.save(),ov(e,t,-44,-80,88,80,40,9,0,.2),e.restore()});let i=(t,n)=>{for(let r=0;r<6;r++){let r=(t()-.5)*170,i=14+t()*30,a=[];for(let e=0;e<9;e++){let n=Math.PI+e/8*Math.PI;a.push([r+Math.cos(n)*i*(.9+t()*.2),4+Math.sin(n)*i*.72*(.85+t()*.3)])}rv(e,Y(.34),...a),rv(e,Y(.86,n),[r-i*.1,4-i*.3],[r+i*.1,4-i*.74],[r+i*.7,4-i*.42],[r+i*.8,2])}};t(0,5,(e,t)=>t?n(e,22,150,.55,120):i(e,0)),t(1,5,(e,t)=>t?n(e,30,130,0,150):i(e,0)),t(2,5,(e,t)=>{t?n(e,16,110,.3,120):i(e,0)});let a=(r,i,a)=>t(r,1,t=>{n(t,34,70,i);for(let n=0;n<a;n++)e.fillStyle=Y(.7+t()*.3,.95),e.beginPath(),e.ellipse((t()-.5)*90,-8-t()*46,5,3.4,t()*3,0,x0),e.fill()}),o=(t,n=0,r=3)=>{for(let i=0;i<r;i++){let r=(t()-.5)*90,i=30+t()*60;e.save(),e.translate(r,0),rv(e,Y(.3),[-i*.5,3],[-i*.42,-i*.5],[-i*.05,-i*.86],[i*.4,-i*.5],[i*.55,3]),rv(e,Y(.9,n),[-i*.05,-i*.84],[i*.38,-i*.48],[i*.5,0],[i*.12,-i*.3]),rv(e,Y(.6),[-i*.4,-i*.48],[-i*.05,-i*.84],[i*.12,-i*.3],[-i*.1,3]),e.restore()}},s=()=>{lv(e,-22,-10,44,13,.9),lv(e,-9,-58,18,50,.85),lv(e,-24,-68,48,11,.95),lv(e,-18,-98,36,30,.6),sv(e,-9,-92,18,20),ny(e,0,-98,74,24,.06)};a(3,0,26),a(4,.8,14),a(5,0,18),a(7,.55,6),a(8,0,12),t(6,1,t=>{for(let n=0;n<3;n++){let r=-46+n*40;lv(e,r,-46-t()*20,30,70,.8),e.fillStyle=`rgb(255,60,255)`,e.fillRect(r+6,-36,18,5)}}),t(9,1,e=>o(e,.9,4)),t(3,0,(t,n)=>ey(e,0,0,n?172:150,t)),t(3,2,(t,n)=>n?iy(e,0,2,140):ey(e,0,0,120,t)),t(3,3,s),t(3,4,s),t(4,0,(t,n)=>vv(e,0,0,n?172:156,t,n?.95:0)),t(4,2,(t,n)=>{if(n)for(let[t,n,r]of[[-40,0,22],[2,0,24],[44,0,21],[-20,-36,22],[24,-36,21]]){e.fillStyle=Y(.28),e.beginPath(),e.arc(t,n-r,r,0,x0),e.fill(),e.fillStyle=Y(.86),e.beginPath(),e.arc(t+2,n-r-1,r*.8,0,x0),e.fill(),e.strokeStyle=Y(.45),e.lineWidth=2;for(let i of[.3,.55])e.beginPath(),e.arc(t+2,n-r-1,r*i,0,x0),e.stroke()}else vv(e,0,0,120,t,.95)}),t(4,3,(t,n)=>{for(let[t,r]of n?[[-34,.8],[26,1.1]]:[[0,1.3],[48,.6]]){lv(e,t-9*r,-44*r,18*r,46*r,.95),e.fillStyle=cv(e,t-38*r,76*r,.95),e.beginPath(),e.ellipse(t,-42*r,38*r,32*r,0,Math.PI,0),e.fill(),e.fillStyle=Y(1);for(let[n,i]of[[-20,-52],[4,-62],[20,-50]])e.beginPath(),e.ellipse(t+n*r,i*r,5*r,4*r,0,0,x0),e.fill()}}),t(4,4,()=>r(136));let c=t=>{lv(e,-5,-190,10,192,.7),lv(e,-13,-16,26,18,.8);for(let n of t?[-1,1]:[0]){e.strokeStyle=Y(.5),e.lineWidth=5,e.beginPath(),e.moveTo(0,-176),e.quadraticCurveTo(n*34,-186,n*36,-168),e.stroke();let t=e.createRadialGradient(n*36,-168-(n?0:30),0,n*36,-168-(n?0:30),46);t.addColorStop(0,`rgba(255,255,0,1)`),t.addColorStop(.32,`rgba(255,240,0,.95)`),t.addColorStop(.38,`rgba(220,255,0,.22)`),t.addColorStop(1,`rgba(220,255,0,0)`),e.fillStyle=t,e.fillRect(n*36-50,-250,100,130)}};t(5,0,(t,n)=>vv(e,0,0,n?172:158,t,.95)),t(5,2,(t,n)=>{if(n){lv(e,-58,-44,116,8,.95,.4),lv(e,-58,-72,116,7,.9,.4),lv(e,-58,-58,116,7,.9,.4);for(let t of[-48,40])lv(e,t,-74,8,76,.5)}else{lv(e,-30,-150,60,152,.8,.95),lv(e,-36,-160,72,12,.95,.9);for(let t=0;t<6;t++)sv(e,-21+t%2*24,-138+(t/2|0)*38,17,28,.7)}}),t(5,3,t=>{for(let n of[-34,30])lv(e,n-24,-30,48,33,.9),_v(e,n,-48,26,t,.95)}),t(5,4,(e,t)=>c(t)),t(6,0,(t,n)=>{lv(e,-6,-120,12,122,.6),lv(e,-34,-236,68,118,.3),e.fillStyle=`rgb(255,60,255)`;for(let t of[[-28,-230,56,5],[-28,-129,56,5],[-28,-230,5,106],[23,-230,5,106]])e.fillRect(...t);if(e.fillStyle=`rgb(255,255,120)`,n)e.beginPath(),e.moveTo(-12,-204),e.lineTo(16,-178),e.lineTo(-12,-152),e.fill();else for(let n=0;n<4;n++)e.fillRect(-16,-214+n*20,20+t()*12,8)}),t(6,2,(t,n)=>{lv(e,-46,-96,92,98,.6),e.fillStyle=`rgb(240,255,60)`,e.fillRect(-38,-82,76,40),e.fillStyle=Y(.2);for(let t=0;t<4;t++)e.fillRect(-34+t*19,-78,13,32);rv(e,Y(.9,.95),[-54,-96],[54,-96],[60,-80],[-60,-80]),n&&(e.fillStyle=`rgb(255,60,255)`,e.fillRect(-30,-118,60,16))}),t(6,3,t=>{for(let t of[-26,26])rv(e,cv(e,t-20,40,.95),[t-20,2],[t+20,2],[t+4,-58],[t-4,-58]),e.fillStyle=Y(1),e.fillRect(t-12,-30,24,10)}),t(6,4,(e,t)=>c(t)),t(7,0,(t,n)=>ly(e,0,0,n?216:180,t)),t(7,2,(t,n)=>n?o(t,.9,4):ly(e,0,0,120,t)),t(7,3,t=>{for(let n=0;n<6;n++){let r=1-n*.13;e.fillStyle=cv(e,-40*r,80*r,n%2?.8:0),e.beginPath(),e.ellipse((t()-.5)*6,-9-n*15,40*r,11,0,0,x0),e.fill()}}),t(7,4,()=>r(130)),t(8,0,(t,n)=>gv(e,0,0,n?150:164,t,0)),t(8,2,(t,n)=>{if(n){e.strokeStyle=Y(.8),e.lineWidth=5,e.beginPath(),e.moveTo(-4,2),e.lineTo(6,-140),e.stroke();for(let t=0;t<6;t++){let n=Math.PI+t*Math.PI/6;e.fillStyle=Y(.45+t*.1,t%2?.95:.02),e.beginPath(),e.moveTo(6,-164),e.arc(6,-112,84,n,n+Math.PI/6),e.fill()}}else for(let[t,n]of[[-24,-.12],[16,.1]])e.save(),e.translate(t,0),e.rotate(n),e.fillStyle=cv(e,-15,30,t<0?.95:0),e.beginPath(),e.ellipse(0,-74,15,76,0,0,x0),e.fill(),e.fillStyle=Y(.98,t<0?0:.95),e.fillRect(-14,-84,28,9),e.restore()}),t(8,3,(t,n)=>{lv(e,-40,-46,80,48,.85);for(let t of[-34,-18])e.fillStyle=Y(.15,0,0,.4),e.fillRect(-40,t,80,2.4);e.strokeStyle=Y(.9,.9),e.lineWidth=8,e.beginPath(),e.arc(n?50:-44,-22,21,0,x0),e.stroke()}),t(8,4,()=>r(128)),t(9,0,(t,n)=>{e.lineCap=`round`;let r=(n,i,a,o,s)=>{let c=n+Math.cos(a)*o,l=i+Math.sin(a)*o;if(e.strokeStyle=Y(.2),e.lineWidth=s,e.beginPath(),e.moveTo(n,i),e.lineTo(c,l),e.stroke(),e.strokeStyle=Y(.7),e.lineWidth=s*.3,e.beginPath(),e.moveTo(n+s*.2,i),e.lineTo(c+s*.2,l),e.stroke(),s>3)for(let e=0;e<2+(t()<.4);e++)r(c,l,a+(t()-.5)*1.7,o*(.55+t()*.25),s*.58);else t()<.35&&(e.fillStyle=`rgb(255,230,120)`,e.beginPath(),e.arc(c,l,3,0,x0),e.fill())};r(0,3,-Math.PI/2+(n?.1:-.12),n?78:66,17)}),t(9,2,(t,n)=>{o(t,0,3);for(let[r,i,a]of n?[[-20,120,-.2],[22,90,.3]]:[[0,150,.06],[40,70,.4]])Sv(e,r,2,30,i,a,t)}),t(9,3,t=>{o(t,0,2),e.fillStyle=`rgb(255,230,120)`;for(let n=0;n<9;n++)e.beginPath(),e.arc((t()-.5)*90,-4-t()*34,2+t()*3,0,x0),e.fill()}),t(9,4,()=>r(140));for(let e of[3,4,5,6,7,8,9])t(e,5,(t,r)=>r&&e!==6&&e!==9?n(t,24,130,[0,.8,0,0,.55,0][e-3],130):i(t,e===9?.8:0));return e.canvas}var yy=`./hecho/`,by={},xy=null,Sy=null,Cy=async e=>{let t=new Image;return t.src=`${yy}${e}.webp`,await t.decode(),t},wy=async e=>{let t=await fetch(`${yy}${e}.webp`);if(!t.ok)throw Error(e);return createImageBitmap(await t.blob(),Ty)},Ty={premultiplyAlpha:`none`,colorSpaceConversion:`none`,imageOrientation:`flipY`},Ey=(e,t,n,r,i)=>createImageBitmap(e,t,n,r,i,{premultiplyAlpha:`none`,colorSpaceConversion:`none`}),e2=async e=>{let t=await fetch(`${yy}${e}.json`);if(!t.ok)throw Error(e);return t.json()};async function t2(e){let t=await fetch(`${yy}${e}.bin`);if(!t.ok)throw Error(e);by[e]=function(e){let t=new DataView(e),n=[],r=4;for(let e=t.getUint32(0,!0);e--;){let e=t.getUint32(r,!0),i=t.getUint32(r+4,!0);r+=8;let a=new Float32Array(e*3),o=new Float32Array(e*3),s=new Float32Array(e*4),c=new Float32Array(e),l=Array(i);for(let n=0;n<e*3;n++,r+=2)a[n]=t.getInt16(r,!0)/32767*i2;for(let n=0;n<e*3;n++)o[n]=t.getInt8(r++)/127;for(let n=0;n<e*4;n++){let e=t.getUint8(r++);s[n]=n%4==3?e/a2:(e/200)**2}for(let n=0;n<e;n++)c[n]=t.getUint8(r++)/200;r%2&&r++;for(let e=0;e<i;e++,r+=2)l[e]=t.getUint16(r,!0);n.push([a,o,s,c,l])}return n}(await t.arrayBuffer())}var n2=()=>xy?.shift(),r2=e=>{Sy?.push(e)},i2=2,a2=40,o2=(()=>{if(new URLSearchParams(location.search).has(`sinplaca`))return!0;try{let e=document.createElement(`canvas`).getContext(`webgl2`);if(!e)return!1;let t=e.getExtension(`WEBGL_debug_renderer_info`),n=`${e.getParameter(e.RENDERER)} ${t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):``}`;return e.getExtension(`WEBGL_lose_context`)?.loseContext(),/basic render|swiftshader|llvmpipe|softpipe|software/i.test(n)}catch{return!1}})();document.documentElement.classList.toggle(`sin-placa`,o2);var s2=`
float h1(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h1(i), h1(i+vec2(1,0)), f.x), mix(h1(i+vec2(0,1)), h1(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float a = .5, s = 0.; for(int i=0;i<4;i++){ s += a*vn(p); p = p*2.03 + 17.1; a *= .5; } return s; }`,c2=`
varying vec2 vP; uniform float uArco, uAurora, uLuces, uT, uCam, uVert, noche, uTor, uMez, uAgua, uRayo, uLuna, uFondoY, uFino; uniform vec2 uSol; uniform vec3 uPA, uPB, uPeso;
uniform vec3 arriba, medio, horizonte, sol, nubeLuz, nubeSombra, niebla, lejosLuz, lejosSombra, cercaLuz, cercaSombra, acento;
uniform sampler2D tNube, tA0, tA1, tA2, tB0, tB1, tB2, tGrano, tRayos; uniform vec2 uPant;${s2}
vec3 cielo(vec2 p){
  float y = max(p.y, 0.) ; vec3 c = mix(horizonte, medio, smoothstep(0., .3, y)); c = mix(c, arriba, smoothstep(.2, .95, y));
  vec4 pin = texture2D(tGrano, vec2(p.x*.55 + uCam*.0012, p.y*.9 - p.x*.12)); c *= 1. + (pin.g-.5)*.035 + (pin.r-.5)*.07; vec2 d = p - uSol; float l = length(d);
  if(uFino > .5){ float ci = fbm(vec2(p.x*1.6 + uCam*.004 + uT*.004, p.y*6. - p.x*1.1)); c = mix(c, nubeLuz, smoothstep(.5,.85,ci + (pin.g-.5)*.22)*.36*smoothstep(.12,.4,y)); }
  if(noche > .02){ vec2 g = p*46.; vec2 i = floor(g); float s = h1(i); vec2 o = fract(g)-.5 - (vec2(h1(i+3.),h1(i+7.))-.5)*.6; float b = step(.86,s)*exp(-dot(o,o)*mix(240.,60.,step(.985,s)))*(.55+.45*sin(uT*(1.+s*3.)+s*90.)); c += b*noche*smoothstep(.03,.35,y)*vec3(.95,.97,1.)*(1.-uTor);
    float via = fbm(vec2(p.x*2.2-p.y*1.5, p.y*2.8+p.x*1.8)); c += vec3(.35,.4,.75)*smoothstep(.5,.9,via)*exp(-pow((p.y-.62-p.x*.25)*4.2,2.))*.55*noche;
    vec2 e = p*vec2(1.,1.) ; float ph = fract(uT*.07); vec2 a = vec2(.55-ph*2.6+floor(mod(uT*.07,3.))*.3,.75-ph*.9); vec2 q = e-a; float u = dot(q,normalize(vec2(1.,.35))); float w = abs(dot(q,normalize(vec2(-.35,1.)))); c += exp(-w*420.)*smoothstep(.3,0.,u)*step(0.,u)*noche*smoothstep(.0,.05,ph)*smoothstep(.45,.2,ph)*.9;
    if(uAurora > .01){ float x = p.x + fbm(vec2(p.x*1.4+uT*.03, uT*.04))*.7; for(int k=0;k<2;k++){ float fk = float(k); float b0 = .3+fk*.13+.09*sin(x*2.1+uT*.09+fk*2.); float v = p.y-b0; float cort = (.55+.45*vn(vec2(x*16.+fk*9., uT*.35)))*smoothstep(0.,.035,v)*exp(-v*4.6); c += mix(vec3(.2,.95,.72), vec3(.62,.35,.98), clamp(v*3.2,0.,1.))*cort*.5*noche*uAurora*(1.-uTor); } } }
  if(uArco > .01){ float ra = length(p-vec2(-uSol.x*.7+.12,-.28)); float h = (ra-.72)/.075; float b = smoothstep(0.,.18,h)*smoothstep(1.,.82,h); vec3 ir = clamp(abs(fract(vec3(.83)-h*.8+vec3(0.,.667,.333))*6.-3.)-1.,0.,1.); c += (mix(ir,vec3(1.),.25)*b*.3 + smoothstep(.72,.3,ra)*.05)*uArco*smoothstep(-.02,.25,y); }
  float vis = 1. - uTor*.75; c = mix(c, sol, clamp(exp(-l*3.4)*.3 + exp(-l*10.)*.42, 0., 1.)*vis*mix(1.,.5,uLuna));
  float R = mix(.062,.05,uLuna); float disco = smoothstep(R+.0022, R-.0022, l);
  if(uLuna > .5){ float som = smoothstep(R-.004,R+.004,length(d-vec2(-.022,.012))); float man = vn(p*60.)*.5+vn(p*26.)*.5; c = mix(c, sol*(1.-.16*man), disco*mix(.12,1.,som)*vis); } else c = mix(c, mix(sol, vec3(1.), .55), disco*vis);
  return c; }
vec4 nube(vec2 uv, float fila){ vec4 g = texture2D(tGrano, uv*vec2(1.7,.6)); uv += (g.rb-.5)*vec2(.012,.03); uv.y = clamp(uv.y,.004,.996)*.5 + fila*.5; return texture2D(tNube, uv); }
vec3 luzNube(vec4 n, vec2 p){ vec2 L = normalize(uSol + vec2(.12,.42) - p); vec2 k = n.xy*2.-1.; float d = dot(k,L)*.5+.5; float z = sqrt(max(0.,1.-dot(k,k))); vec3 c = mix(nubeSombra, nubeLuz, smoothstep(.16,.86,d*.78+z*.2 + (texture2D(tGrano,p*vec2(.8,1.9)+n.xy*.3).g-.5)*.2)); c = mix(c, nubeSombra*mix(vec3(1.),medio,.35), smoothstep(.45,.0,n.z)*.35); float cerca = exp(-length(p-uSol)*2.6); c += sol*cerca*(.04 + .42*pow(1.-z,2.))*(1.-uTor*.6); return c; }
float uCerca;
void sobre(inout vec3 c, vec3 n, float a){ c = mix(c, n, clamp(a,0.,1.)); }
vec4 lam(sampler2D a, sampler2D b, vec2 uv){ vec4 gr = texture2D(tGrano, uv*vec2(26.,3.4)); vec2 u = vec2(uv.x, clamp(uv.y,.004,1.)) + (gr.rb-.5)*vec2(.0009,.0058); u.y = clamp(u.y,.004,1.); float f = step(uv.y, .998); vec4 r4 = vec4(0.); vec4 A = texture2D(a,u); A.a *= f; if(uMez > .001){ vec4 B = texture2D(b,u); B.a *= f; float m = smoothstep(0.,1.,uMez); float k = mix(A.a,B.a,m); vec3 r = (A.rgb*A.a*(1.-m)+B.rgb*B.a*m)/max(k,.001); r4 = vec4(r,k); } else r4 = A; r4.r = clamp(r4.r + (gr.g-.5)*.09 + (gr.r-.5)*.2 + (gr.b-.5)*.1, 0., 1.); return r4; }
vec3 pintura(vec4 t, vec3 luz, vec3 som, vec3 colAc, float ac, float fog, float alto, float kAlto){ vec3 c = mix(som, luz, smoothstep(.08,.95,t.r)); c = mix(c, colAc*mix(som*1.15+.1, vec3(1.08), t.r), t.b*ac); c += mix(acento,sol,.35)*t.b*smoothstep(.35,.9,t.r)*uCerca*.3; c = mix(c, mix(niebla,sol,uCerca*.4), clamp(fog + (1.-alto)*kAlto, 0., 1.)); float v = t.g*(.1+.9*max(noche,uLuces)); return c + vec3(1.,.72,.36)*v*1.25; }
vec3 lejos(vec2 p){ uCerca = exp(-length(p-uSol)*2.4)*(1.-uTor*.7)*(1.-uLuna*.6);
  vec3 c = cielo(p); float d = uT*.0035;
  { vec2 u = vec2((p.x + uCam*.0045)/2.7 + d*.5, (p.y-.13)/.5); vec4 n = nube(u,1.); sobre(c, mix(luzNube(n,p), horizonte, .32), n.a*.96*step(.02,u.y)*step(u.y,.97)); }
  { float w = 5.; vec2 u = vec2((p.x+uCam*.012)/w, (p.y-uFondoY+.03)/(w*.125)); vec4 t = lam(tA0,tB0,u); sobre(c, pintura(t, lejosLuz, lejosSombra, mix(acento, nubeLuz*1.08, uPeso.z), .92, .16, u.y, .5), t.a); }
  { vec2 u = vec2((p.x + uCam*.017)/1.9 + d + .37, (p.y+.16)/.42); vec4 n = nube(u,0.); sobre(c, mix(luzNube(n,p), niebla, .3), n.a*(.55+.35*uPeso.y)*step(u.y,.97)); }
  { float w = 4.7; vec2 u = vec2((p.x+uCam*.026)/w + .2, (p.y-uFondoY*.6+.13)/(w*.125)); vec4 t = lam(tA1,tB1,u); sobre(c, pintura(t, mix(lejosLuz,cercaLuz,.55), mix(lejosSombra,cercaSombra,.5), acento, 1., .02, u.y, .42), t.a); }
  return c; }
void main(){
  vec2 p = vP + vec2(0., uVert); float ag = uAgua; vec3 c;
  if(p.y < ag){ float pr = ag - p.y; float on = (vn(vec2(p.x*7.+uCam*.12, pr*90./(1.+pr*7.)-uT*.9))-.5)*pr*.32 + (vn(vec2(p.x*22.+uCam*.3, pr*240./(1.+pr*9.)+uT*1.6))-.5)*pr*.12; vec2 q = vec2(p.x+on, ag + pr*1.05 + abs(on)*.4); c = lejos(q); vec3 hon = mix(cercaSombra, arriba, .55); c = mix(c*mix(vec3(1.),medio,.28), hon, clamp(.1 + pr*1.5, 0., .72)); float raya = texture2D(tGrano, vec2(p.x*.9 + uCam*.02, pr*7./(1.+pr*4.) - uT*.02)).g; c = mix(c, horizonte, smoothstep(.62,.9,raya)*.3*smoothstep(0.,.03,pr)); c *= 1. - smoothstep(.45,.15,raya)*.14;
    float ban = vn(vec2(p.x*46.+uCam*.6, pr*330./(1.+pr*9.) - uT*1.3)); float col = exp(-pow((p.x-uSol.x)/(.05+pr*.6),2.)); c += sol*smoothstep(.72,.95,ban)*col*(1.-uTor)*.7; c = mix(c, cercaSombra, smoothstep(.006,.0,pr)*.35);
  } else c = lejos(p);
  float d = uT*.006;
  if(uPeso.y > .01){ vec2 u = vec2((p.x+uCam*.045)/1.5 + d, (p.y+.3)/.42); vec4 n = nube(u,0.); sobre(c, mix(luzNube(n,p), niebla, .15), n.a*uPeso.y*step(u.y,.97)); }
  { float w = 5.2; vec2 u = vec2((p.x+uCam*.06)/w + .55, (p.y+.37)/(w*.125)); vec4 t = lam(tA2,tB2,u); sobre(c, pintura(t, cercaLuz, cercaSombra, acento, 1., .0, u.y, .28), t.a); }
  { vec2 u = vec2((p.x + uCam*.075)/1.7 + d*1.5 + .1, (p.y+.53)/.46); vec4 n = nube(u,0.); float piso = smoothstep(.2,.02,u.y); n = mix(n, vec4(.5,.68,n.z,1.), piso); sobre(c, mix(luzNube(n,p), niebla, .3), n.a*.9*step(u.y,.97)); }
  c += sol*texture2D(tRayos, gl_FragCoord.xy/uPant).r*mix(.5,.22,uLuna)*mix(vec3(1.),horizonte,.4)*(1.-uTor*.8);
  c = mix(c, niebla, uTor*.22); c += uRayo*vec3(.55,.6,.75)*(.4+.6*smoothstep(-.1,.8,p.y));
  gl_FragColor = vec4(c,1.); }`,l2=c2.slice(0,c2.indexOf(`void main(){`))+`void main(){ vec2 p = vP + vec2(0., uVert); float o = 1.; o -= nube(vec2((p.x + uCam*.0045)/2.7 + uT*.00175, (p.y-.13)/.5),1.).a*.75*step(.02,(p.y-.13)/.5)*step((p.y-.13)/.5,.97);
  vec2 a = vec2((p.x+uCam*.012)/5., (p.y+.03)/.625), b = vec2((p.x+uCam*.026)/4.7+.2, (p.y+.13)/.5875); float A = mix(texture2D(tA0,a).a, texture2D(tB0,a).a, uMez)*step(a.y,.998), B = mix(texture2D(tA1,b).a, texture2D(tB1,b).a, uMez)*step(b.y,.998); o = max(0.,o)*(1.-A)*(1.-B); gl_FragColor = vec4(o*exp(-length(p-uSol)*3.2)*step(uAgua,p.y)); }`,u2=[[1.35,.5,1,.46,.9],[1.15,.5,.5,1,.85],[1.3,.85,.5,.42,.9],[1.35,.5,.8,.5,.9],[1.4,.5,.85,.45,.9],[1.35,.5,.75,.5,1],[1.5,.45,.8,.6,1],[1.2,.5,.75,.5,.9],[1.35,.5,.8,.55,.9],[1.2,.5,.8,.5,.9]],d2=[[1,.5,1,.8,.8],[1,.5,.4,.9,.8],[1,1,.8,.8,.8],...Array(7).fill([1,.5,.9,.8,.8])],f2=[-15,-10,-6.5,-4.2,-2.8,-1.8,-.9,0,.8,1.7,2.8,4.2,6,8.4,11.5,15.5,20.5,27],p2=(e,t)=>Math.sin(e*.19+t*.5)*.5+Math.sin(e*.083-t*.31+1.7)*.8,m2=(e,t)=>t>0?-(t*.1+t*t*.036)+p2(e,t)*D(2,9,t)*.75:-.026*t*t+p2(e,t)*D(2,8,-t)*.5,h2=(e,t)=>{let n=e.abismoEn(t);return n?34*D(0,1.5,Math.min(t-n.a,n.b-t)):0},g2=e=>{let t=Math.sin(e*127.1+11.7)*43758.5453;return t-Math.floor(t)},_2=(e,t,n)=>e.altura(t)+m2(t,n),v2=`vec3 holo(float t){ return .62 + .38*cos(6.28318*(t+vec3(0.,.33,.67))); }`;function y2(e,t,{suma:n=0,colores:r=[`#ffffff`,`#ffffff`],holo:i=1,brillo:a=0,tejido:o=0}={}){let s=new Float32Array(e*6),c=new Float32Array(e*4),l=[];for(let t=0;t<e;t++)if(c[t*4]=c[t*4+2]=t/(e-1),c[t*4+1]=-1,c[t*4+3]=1,t){let e=t*2;l.push(e-2,e-1,e,e,e-1,e+1)}let u=new gc,d=new Es(s,3);d.setUsage(Sr),u.setAttribute(`position`,d),u.setAttribute(`uv`,new Es(c,2)),u.setIndex(l);let f={...t,uA:{value:new G(r[0])},uB:{value:new G(r[1])},uH:{value:i},uO:{value:1},uL:{value:a}},p=new K(u,new pd({uniforms:f,transparent:!0,depthWrite:n<.5,side:2,blending:5,blendSrc:201,blendDst:205,vertexShader:`varying vec2 vU; varying vec3 vP; void main(){ vU = uv; vec4 m = modelViewMatrix*vec4(position,1.); vP = m.xyz; gl_Position = projectionMatrix*m; }`,fragmentShader:`varying vec2 vU; varying vec3 vP; uniform sampler2D tGrano; uniform vec3 uA, uB, nubeSombra, uLuzDir, sol; uniform float uH, uO, uT, noche, uL; ${v2} void main(){ vec3 n = normalize(cross(dFdx(vP), dFdy(vP))); float f = abs(n.z); vec3 c = mix(uA,uB,vU.x); c *= mix(nubeSombra*.9+.15, vec3(1.06), smoothstep(.2,.95,f)); ${o?`float gu = vU.x*22., pl = sin(vU.x*19.-uT*5.+vU.y*1.6)*.5+.5; pl = f*.7 + .2; c = uA*mix(.68,1.1,smoothstep(.2,1.,f)); vec4 g = vec4(.5); float fr = smoothstep(.62,.66,vU.x); vec3 li = uB*mix(.72,1.08,pl); c = mix(c, li, (step(.62,vU.x)*step(vU.x,.68)+step(.76,vU.x)*step(vU.x,.82))); c *= mix(vec3(1.), nubeSombra+.2, .25*(1.-pl)); c *= 1.+(g.b-.5)*.2; c = mix(c, c*sol*1.15, .3*pl);`:``} vec3 h = holo(vU.x*1.7 - uT*.35 + f*.5 + vU.y*.1); c = mix(c, h, uH*(.35+.45*vU.x)); c += h*uL; float e = ${o?`step(abs(vU.y),.97)*step(length(vec2(max(0.,vU.x-.95)/.05,vU.y)),1.)`:`smoothstep(1.,.9,abs(vU.y))`}; float a = uO*e*${n>.5?`smoothstep(1.,.25,vU.x)*(.35+.65*(1.-abs(vU.y)))`:`1.`}; gl_FragColor = vec4(c*a, a*${(1-n).toFixed(2)}); }`}));return p.frustumCulled=!1,p.renderOrder=n>.5?5:4,{malla:p,u:f,poner(e,t,n,r,i,a,o){let c=e*6;s[c]=t-i,s[c+1]=n-a,s[c+2]=r-o,s[c+3]=t+i,s[c+4]=n+a,s[c+5]=r+o},subir(){d.needsUpdate=!0}}}function b2(e,t=26,n=0){let r=y2(t,e,{holo:.5,tejido:n}),i=Array.from({length:t},()=>({x:0,y:0,z:0,a:0,b:0,c:0})),a=!1;return{...r,soltar(){a=!1},mover(e,n,o,s,c,l,u,d,f){let p=l/(t-1);a||(a=!0,i.forEach((t,r)=>{t.x=t.a=e-r*p,t.y=t.b=n,t.z=t.c=o}));let m=Math.min(d,.034)/2;for(let r=0;r<2;r++){let r=Math.exp(-m*5.5);i.forEach((e,n)=>{if(!n)return;let i=n/t,a=(e.x-e.a)*r,o=(e.y-e.b)*r,l=(e.z-e.c)*r;e.a=e.x,e.b=e.y,e.c=e.z;let d=Math.sin(u*8.5-n*.55)*(2+9*i),f=Math.sin(u*5.3-n*.4+2)*(2+6*i);e.x+=a+(s*.12*5.5-4)*m*m,e.y+=o+(c*.3-3.2+d*3)*m*m,e.z+=l+f*2.4*m*m}),i[0].x=e,i[0].y=n,i[0].z=o;for(let e=0;e<5;e++)for(let e=1;e<t;e++){let t=i[e-1],n=i[e],r=n.x-t.x,a=n.y-t.y,o=n.z-t.z,s=Math.hypot(r,a,o)||1e-5,c=(s-p)/s,l=e===1?0:.5;t.x+=r*c*l,t.y+=a*c*l,t.z+=o*c*l,n.x-=r*c*(1-l),n.y-=a*c*(1-l),n.z-=o*c*(1-l)}}for(let e=0;e<t;e++){let n=i[Math.max(0,e-1)],a=i[Math.min(t-1,e+1)],o=a.x-n.x,s=a.y-n.y,c=Math.hypot(o,s)||1,l=f*(.42+.62*D(0,.55,e/t)),d=.5+.4*Math.sin(u*3-e*.3);r.poner(e,i[e].x,i[e].y,i[e].z,-s/c*l*.8,o/c*l*.8,l*d)}r.subir()},puntas:i}}function x2(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new gc;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=S2(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=S2(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function S2(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?ct:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Es(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var{hypot:C2,max:w2,min:T2,abs:E2,sqrt:e4,cos:t4,sin:n4,PI:r4}=Math,i4=(e,t,n,r,i,a)=>(o,s,c)=>{let l=(o-e)/r,u=(s-t)/i,d=(c-n)/a,f=C2(l,u,d),p=C2(l/r,u/i,d/a);return p<1e-6?-T2(r,i,a):f*(f-1)/p},a4=(e,t,n,r,i,a,o=1)=>(s,c,l)=>{s-=e,c-=t,l-=n;let[u,d,f]=r===`x`?[c,l,s]:r===`y`?[s,l,c]:[s,c,l];return C2(C2(u,d/o)-i,f)-a},o4=[[0,0,0],[.7,.4,0],[-.7,-.4,0],[0,.7,.5],[0,-.7,-.5],[.3,-.5,.7],[-.3,.5,-.7]],s4=new G,c4={"#ojo":[1,1,1],"#luz":[1,.84,.46]},l4=e=>c4[e]??=s4.set(e).toArray().slice();function u4({caja:[e,t,n,r,i,a],h:o=.012,piezas:s,tinte:c,tela:l,bulto:u}){let d=n2();if(d)return d4(...d);let f=Math.ceil((r-e)/o)+1,p=Math.ceil((i-t)/o)+1,m=Math.ceil((a-n)/o)+1,h=new Float32Array(f*p*m).fill(9),g=s.length,_=(e,t,n)=>{let r=s[0].d(e,t,n);for(let i=1;i<g;i++){let a=s[i].d(e,t,n),o=s[i].k||.004,c=w2(o-E2(r-a),0)/o;r=T2(r,a)-c*c*o/4}return u?r+u(e,t,n):r},v=o*6*.87*1.5+.012,y=(e,t,n)=>e+f*(t+p*n);for(let r=0;r<m;r+=6)for(let i=0;i<p;i+=6)for(let a=0;a<f;a+=6){let s=_(e+(a+3)*o,t+(i+3)*o,n+(r+3)*o);if(E2(s)>v){if(s<0)for(let e=r;e<T2(m,r+6);e++)for(let t=i;t<T2(p,i+6);t++)for(let n=a;n<T2(f,a+6);n++)h[y(n,t,e)]=-9}else for(let s=r;s<T2(m,r+6);s++)for(let r=i;r<T2(p,i+6);r++)for(let i=a;i<T2(f,a+6);i++)h[y(i,r,s)]=_(e+i*o,t+r*o,n+s*o)}let b=new Int32Array(h.length).fill(-1),x=[],S=[],C=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],w=new Float32Array(8);for(let r=0;r<m-1;r++)for(let i=0;i<p-1;i++)for(let a=0;a<f-1;a++){let s=0;for(let e=0;e<8;e++)w[e]=h[y(a+(e&1),i+(e>>1&1),r+(e>>2))],w[e]<0&&(s|=1<<e);if(!s||s===255)continue;let c=0,l=0,u=0,d=0;for(let[e,t]of C)if(s>>e&1^s>>t&1){let n=w2(.02,T2(.98,w[e]/(w[e]-w[t])));c+=(e&1)+((t&1)-(e&1))*n,l+=(e>>1&1)+((t>>1&1)-(e>>1&1))*n,u+=(e>>2)+((t>>2)-(e>>2))*n,d++}b[y(a,i,r)]=x.length/3,x.push(e+(a+c/d)*o,t+(i+l/d)*o,n+(r+u/d)*o)}let T=(e,t,n,r,i)=>{e<0||t<0||n<0||r<0||(i?S.push(e,t,n,e,n,r):S.push(e,n,t,e,r,n))};for(let e=1;e<m-1;e++)for(let t=1;t<p-1;t++)for(let n=1;n<f-1;n++){let r=h[y(n,t,e)]<0;r!==h[y(n+1,t,e)]<0&&T(b[y(n,t-1,e-1)],b[y(n,t,e-1)],b[y(n,t,e)],b[y(n,t-1,e)],r),r!==h[y(n,t+1,e)]<0&&T(b[y(n-1,t,e-1)],b[y(n-1,t,e)],b[y(n,t,e)],b[y(n,t,e-1)],r),r!==h[y(n,t,e+1)]<0&&T(b[y(n-1,t-1,e)],b[y(n,t-1,e)],b[y(n,t,e)],b[y(n-1,t,e)],r)}let E=x.length/3,D=new Float32Array(E*3),O=new Float32Array(E*4),k=new Float32Array(E),A=o*.45;for(let e=0;e<E;e++){let t=x[e*3],n=x[e*3+1],r=x[e*3+2],i,a,u;for(let e=0;e<2;e++){let s=_(t,n,r);i=_(t+A,n,r)-_(t-A,n,r),a=_(t,n+A,r)-_(t,n-A,r),u=_(t,n,r+A)-_(t,n,r-A);let c=C2(i,a,u)||1;if(i/=c,a/=c,u/=c,!e){let e=w2(-o,T2(o,s))*.8;t-=i*e,n-=a*e,r-=u*e}}x[e*3]=t,x[e*3+1]=n,x[e*3+2]=r,D.set([i,a,u],e*3);let d=0,f=1e9;for(let e=0;e<g;e++){let i=s[e].d(t,n,r)-(s[e].pr||0);i<f&&(f=i,d=e)}let p=c?.(t,n,r,d),m=p?.[1]??s[d].t??0,h=l4(p?.[0]??s[d].c);if(m===5){h=[0,0,0];for(let[e,i,a]of o4){let l=t+e*o,u=n+i*o,f=r+a*o,p=d,m=1e9;for(let e=0;e<g;e++){let t=s[e].d(l,u,f)-(s[e].pr||0);t<m&&(m=t,p=e)}let _=l4(c?.(l,u,f,p)?.[0]??s[p].c);for(let e=0;e<3;e++)h[e]+=_[e]/o4.length}}O.set([h[0],h[1],h[2],m],e*4),k[e]=l?l(t,n,r,d):0}return r2([x,D,O,k,S]),d4(x,D,O,k,S)}function d4(e,t,n,r,i){let a=new gc;return a.setAttribute(`position`,new nc(e,3)),a.setAttribute(`normal`,new nc(t,3)),a.setAttribute(`tinta`,new nc(n,4)),a.setAttribute(`tela`,new nc(r,1)),a.setIndex(i),a}var{abs:f4,hypot:p4,sin:m4,max:h4,sqrt:g4}=Math,_4=[-.56,-.56,-.3,.56,.56,.3],v4=.0165,y4={iman:()=>u4({caja:_4,h:v4,piezas:[{d:(e,t,n)=>t<-.02?a4(0,-.02,0,`z`,.27,.135)(e,t,n):h4(p4(f4(e)-.27,n)-.135,t-.42),c:`#f0445f`,t:5}],tinte:(e,t)=>t>.2?[`#eef3fa`,5]:null}),pluma:()=>u4({caja:_4,h:v4,piezas:[{d:(e,t,n)=>{let r=.12*m4(t*2.4),i=(t-.08)/.42,a=.25*g4(h4(0,1-i*i))*(.8-.3*i)+.012;return h4(f4(e-r)-a,f4(n)-.06,f4(t-.08)-.43)*.75},k:.02,c:`#4db8f5`,t:5},{d:(e,t,n)=>{let r=h4(-.52-t,t-.3,0);return p4(e-.12*m4(t*2.4),n,r)-.032-.03*h4(0,t+.1)*0},k:.02,c:`#ffffff`,t:5}],tinte:(e,t,n,r)=>r?null:f4(e-.12*m4(t*2.4))<.03?[`#ffffff`,5]:e>.12*m4(t*2.4)?[`#2c8fe0`,5]:null}),burbuja:()=>u4({caja:_4,h:v4,piezas:[{d:i4(0,0,0,.4,.4,.27),c:`#4fd8cf`,t:5},{d:a4(0,0,0,`z`,.4,.055),k:.02,c:`#ffffff`,t:5},{d:i4(-.14,.16,.2,.11,.075,.06),k:.02,c:`#ffffff`,t:5}]})},b4=new Map;async function x4(){for(let e in y4)await new Promise(e=>setTimeout(e,90)),S4(e)}function S4(e){return b4.has(e)||b4.set(e,y4[e]()),b4.get(e)}var C4=`varying vec2 v; uniform float uB;
float h(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float vp(vec2 p, vec2 n){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); vec2 a = mod(i,n), b = mod(i+1.,n); return mix(mix(h(a),h(vec2(b.x,a.y)),f.x), mix(h(vec2(a.x,b.y)),h(b),f.x), f.y); }
float fp(vec2 p, vec2 n){ float a=.5, s=0.; for(int i=0;i<5;i++){ s += a*vp(p*n, n); n *= 2.; a *= .5; } return s; }
float bolas(vec2 p, float n){ vec2 q = p*n, i = floor(q), f = fract(q); float m = 0.; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 g = vec2(x,y), c = mod(i+g,n), o = vec2(h(c+.7),h(c+3.1)); float r = .55+.55*h(c+9.3); vec2 d = g+o-f; m = max(m, 1.-dot(d,d)/(r*r)); } return sqrt(max(m,0.)); }
`,w4=(e,t,n,r)=>{let i=new ia(t,t,{wrapS:Se,wrapT:Se,generateMipmaps:!0,minFilter:tt,depthBuffer:!1});i.texture.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy());let a=new pd({depthTest:!1,blending:0,uniforms:{uB:{value:r}},vertexShader:`varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy,0.,1.); }`,fragmentShader:C4+n}),o=new yo,s=new K(new rd(2,2),a);return o.add(s),e.setRenderTarget(i),e.render(o,new mf),e.setRenderTarget(null),a.dispose(),s.geometry.dispose(),i.texture},T4={p:0,r:1,b:2,f:3},E4=Math.random,e3=e=>{let t=Math.sin(e*91.7+3.3)*43758.5453;return t-Math.floor(t)},t3=0,n3=1,r3=new W,i3=new mp,a3=new bc,o3=new W,s3=new os,c3=class{constructor(){this.tolerance=-1,this.faces=[],this.newFaces=[],this.assigned=new f3,this.unassigned=new f3,this.vertices=[]}setFromPoints(e){if(e.length>=4){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.vertices.push(new d3(e[t]));this._compute()}return this}setFromObject(e){let t=[];return e.updateMatrixWorld(!0),e.traverse(function(e){let n=e.geometry;if(n!==void 0){let r=n.attributes.position;if(r!==void 0)for(let n=0,i=r.count;n<i;n++){let i=new W;i.fromBufferAttribute(r,n).applyMatrix4(e.matrixWorld),t.push(i)}}}),this.setFromPoints(t)}containsPoint(e){let t=this.faces;for(let n=0,r=t.length;n<r;n++)if(t[n].distanceToPoint(e)>this.tolerance)return!1;return!0}intersectRay(e,t){let n=this.faces,r=-1/0,i=1/0;for(let t=0,a=n.length;t<a;t++){let a=n[t],o=a.distanceToPoint(e.origin),s=a.normal.dot(e.direction);if(o>0&&s>=0)return null;let c=s===0?0:-o/s;if(!(c<=0)&&(s>0?i=Math.min(c,i):r=Math.max(c,r),r>i))return null}return r===-1/0?e.at(i,t):e.at(r,t),t}intersectsRay(e){return this.intersectRay(e,r3)!==null}makeEmpty(){return this.faces=[],this.vertices=[],this}_addVertexToFace(e,t){return e.face=t,t.outside===null?this.assigned.append(e):this.assigned.insertBefore(t.outside,e),t.outside=e,this}_removeVertexFromFace(e,t){return e===t.outside&&(t.outside=e.next!==null&&e.next.face===t?e.next:null),this.assigned.remove(e),this}_removeAllVerticesFromFace(e){if(e.outside!==null){let t=e.outside,n=e.outside;for(;n.next!==null&&n.next.face===e;)n=n.next;return this.assigned.removeSubList(t,n),t.prev=n.next=null,e.outside=null,t}}_deleteFaceVertices(e,t){let n=this._removeAllVerticesFromFace(e);if(n!==void 0){if(t===void 0)this.unassigned.appendChain(n);else{let e=n;do{let n=e.next;t.distanceToPoint(e.point)>this.tolerance?this._addVertexToFace(e,t):this.unassigned.append(e),e=n}while(e!==null)}}return this}_resolveUnassignedPoints(e){if(this.unassigned.isEmpty()===!1){let t=this.unassigned.first();do{let n=t.next,r=this.tolerance,i=null;for(let n=0;n<e.length;n++){let a=e[n];if(a.mark===t3){let e=a.distanceToPoint(t.point);if(e>r&&(r=e,i=a),r>1e3*this.tolerance)break}}i!==null&&this._addVertexToFace(t,i),t=n}while(t!==null)}return this}_computeExtremes(){let e=new W,t=new W,n=[],r=[];for(let e=0;e<3;e++)n[e]=r[e]=this.vertices[0];e.copy(this.vertices[0].point),t.copy(this.vertices[0].point);for(let i=0,a=this.vertices.length;i<a;i++){let a=this.vertices[i],o=a.point;for(let t=0;t<3;t++)o.getComponent(t)<e.getComponent(t)&&(e.setComponent(t,o.getComponent(t)),n[t]=a);for(let e=0;e<3;e++)o.getComponent(e)>t.getComponent(e)&&(t.setComponent(e,o.getComponent(e)),r[e]=a)}return this.tolerance=3*2**-52*(Math.max(Math.abs(e.x),Math.abs(t.x))+Math.max(Math.abs(e.y),Math.abs(t.y))+Math.max(Math.abs(e.z),Math.abs(t.z))),{min:n,max:r}}_computeInitialHull(){let e=this.vertices,t=this._computeExtremes(),n=t.min,r=t.max,i=0,a=0;for(let e=0;e<3;e++){let t=r[e].point.getComponent(e)-n[e].point.getComponent(e);t>i&&(i=t,a=e)}let o=n[a],s=r[a],c,l;i=0,i3.set(o.point,s.point);for(let t=0,n=this.vertices.length;t<n;t++){let n=e[t];if(n!==o&&n!==s){i3.closestPointToPoint(n.point,!0,o3);let e=o3.distanceToSquared(n.point);e>i&&(i=e,c=n)}}i=-1,a3.setFromCoplanarPoints(o.point,s.point,c.point);for(let t=0,n=this.vertices.length;t<n;t++){let n=e[t];if(n!==o&&n!==s&&n!==c){let e=Math.abs(a3.distanceToPoint(n.point));e>i&&(i=e,l=n)}}let u=[];if(a3.distanceToPoint(l.point)<0){u.push(l3.create(o,s,c),l3.create(l,s,o),l3.create(l,c,s),l3.create(l,o,c));for(let e=0;e<3;e++){let t=(e+1)%3;u[e+1].getEdge(2).setTwin(u[0].getEdge(t)),u[e+1].getEdge(1).setTwin(u[t+1].getEdge(0))}}else{u.push(l3.create(o,c,s),l3.create(l,o,s),l3.create(l,s,c),l3.create(l,c,o));for(let e=0;e<3;e++){let t=(e+1)%3;u[e+1].getEdge(2).setTwin(u[0].getEdge((3-e)%3)),u[e+1].getEdge(0).setTwin(u[t+1].getEdge(1))}}for(let e=0;e<4;e++)this.faces.push(u[e]);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n!==o&&n!==s&&n!==c&&n!==l){i=this.tolerance;let e=null;for(let t=0;t<4;t++){let r=this.faces[t].distanceToPoint(n.point);r>i&&(i=r,e=this.faces[t])}e!==null&&this._addVertexToFace(n,e)}}return this}_reindexFaces(){let e=[];for(let t=0;t<this.faces.length;t++){let n=this.faces[t];n.mark===t3&&e.push(n)}return this.faces=e,this}_nextVertexToAdd(){if(this.assigned.isEmpty()===!1){let e,t=0,n=this.assigned.first().face,r=n.outside;do{let i=n.distanceToPoint(r.point);i>t&&(t=i,e=r),r=r.next}while(r!==null&&r.face===n);return e}}_computeHorizon(e,t,n,r){this._deleteFaceVertices(n),n.mark=n3;let i;i=t===null?t=n.getEdge(0):t.next;do{let t=i.twin,n=t.face;n.mark===t3&&(n.distanceToPoint(e)>this.tolerance?this._computeHorizon(e,t,n,r):r.push(i)),i=i.next}while(i!==t);return this}_addAdjoiningFace(e,t){let n=l3.create(e,t.tail(),t.head());return this.faces.push(n),n.getEdge(-1).setTwin(t.twin),n.getEdge(0)}_addNewFaces(e,t){this.newFaces=[];let n=null,r=null;for(let i=0;i<t.length;i++){let a=t[i],o=this._addAdjoiningFace(e,a);n===null?n=o:o.next.setTwin(r),this.newFaces.push(o.face),r=o}return n.next.setTwin(r),this}_addVertexToHull(e){let t=[];return this.unassigned.clear(),this._removeVertexFromFace(e,e.face),this._computeHorizon(e.point,null,e.face,t),this._addNewFaces(e,t),this._resolveUnassignedPoints(this.newFaces),this}_cleanup(){return this.assigned.clear(),this.unassigned.clear(),this.newFaces=[],this}_compute(){let e;for(this._computeInitialHull();(e=this._nextVertexToAdd())!==void 0;)this._addVertexToHull(e);return this._reindexFaces(),this._cleanup(),this}},l3=class e{constructor(){this.normal=new W,this.midpoint=new W,this.area=0,this.constant=0,this.outside=null,this.mark=t3,this.edge=null}static create(t,n,r){let i=new e,a=new u3(t,i),o=new u3(n,i),s=new u3(r,i);return a.next=s.prev=o,o.next=a.prev=s,s.next=o.prev=a,i.edge=a,i.compute()}getEdge(e){let t=this.edge;for(;e>0;)t=t.next,e--;for(;e<0;)t=t.prev,e++;return t}compute(){let e=this.edge.tail(),t=this.edge.head(),n=this.edge.next.head();return s3.set(e.point,t.point,n.point),s3.getNormal(this.normal),s3.getMidpoint(this.midpoint),this.area=s3.getArea(),this.constant=this.normal.dot(this.midpoint),this}distanceToPoint(e){return this.normal.dot(e)-this.constant}},u3=class{constructor(e,t){this.vertex=e,this.prev=null,this.next=null,this.twin=null,this.face=t}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){let e=this.head(),t=this.tail();return t===null?-1:t.point.distanceTo(e.point)}lengthSquared(){let e=this.head(),t=this.tail();return t===null?-1:t.point.distanceToSquared(e.point)}setTwin(e){return this.twin=e,e.twin=this,this}},d3=class{constructor(e){this.point=e,this.prev=null,this.next=null,this.face=null}},f3=class{constructor(){this.head=null,this.tail=null}first(){return this.head}last(){return this.tail}clear(){return this.head=this.tail=null,this}insertBefore(e,t){return t.prev=e.prev,t.next=e,t.prev===null?this.head=t:t.prev.next=t,e.prev=t,this}insertAfter(e,t){return t.prev=e,t.next=e.next,t.next===null?this.tail=t:t.next.prev=t,e.next=t,this}append(e){return this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail,e.next=null,this.tail=e,this}appendChain(e){for(this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail;e.next!==null;)e=e.next;return this.tail=e,this}remove(e){return e.prev===null?this.head=e.next:e.prev.next=e.next,e.next===null?this.tail=e.prev:e.next.prev=e.prev,this}removeSubList(e,t){return e.prev===null?this.head=t.next:e.prev.next=t.next,t.next===null?this.tail=e.prev:t.next.prev=e.prev,this}isEmpty(){return this.head===null}},{cos:p3,sin:m3,PI:h3,abs:g3,max:_3,min:v3,floor:y3,hypot:b3}=Math,x3=e=>e.flatMap(e=>e[2]?[e,[e[0],e[1],-e[2]]]:[e]),S3=e=>e.flatMap(([e,t,n,r,i=6,a=0])=>i<2?[[t,e,0]]:Array.from({length:i},(o,s)=>{let c=(s+a)/i*h3*2;return[t+p3(c)*n,e,m3(c)*r]}));function C3(e){let t=new c3().setFromPoints(e.map(e=>new W(...e))),n=[];for(let e of t.faces){let t=e.edge,r=[t.tail().point,t.head().point,t.next.head().point];e.area<1e-7||n.push([r[0],r[1],r[2],e.normal.clone(),e.midpoint.clone()])}return n}function w3(e,t,n,r,i,a,o){let s=new W(i,a,o).normalize(),c=new W(t,n,r).addScaledVector(s,-3),l=-1e9,u=null;for(let[t,,,n]of e){let e=n.dot(s);if(e>-1e-6)continue;let r=t.clone().sub(c).dot(n)/e;r>l&&(l=r,u=n)}return[c.addScaledVector(s,l),u]}function T3([e,t],n,r,i=6,a=0,o=.008,s=0,c=0){let l=new W(0,1,0).cross(t).normalize(),u=t.clone().cross(l),d=(n,r,i)=>e.clone().addScaledVector(l,n*p3(a)-r*m3(a)+s).addScaledVector(u,n*m3(a)+r*p3(a)+c).addScaledVector(t,i),f=Array.from({length:i},(e,t)=>{let a=(t+.5)/i*h3*2;return d(p3(a)*n,m3(a)*r,.004)}),p=d(0,0,o);return f.map((e,t)=>{let n=f[(t+1)%i],r=n.clone().sub(e).cross(p.clone().sub(e)).normalize();return[e,n,p,r,p]})}function E3(e){let t=n2();if(t)return d4(...t);let n=[],r=[],i=[],a=[],o=[],s=0;for(let[t,c]of e)for(let[e,l,u,d,f]of t){let t=l4(typeof c==`function`?c(f,d):c),p=m3(f.x*91.7+f.y*47.3+g3(f.z)*71.1)*43758.5,m=1+(p-y3(p)-.5)*.11+d.y*.03;for(let c of[e,l,u])n.push(c.x,c.y,c.z),r.push(d.x,d.y,d.z),i.push(v3(1.02,t[0]*m),v3(1.02,t[1]*m),v3(1.02,t[2]*m),5),a.push(0),o.push(s++)}return r2([n,r,i,a,o]),d4(n,r,i,a,o)}function e6(e,t,n=5,r=1){let i=[];return e.forEach(([t,a],o)=>{if(!o)return;let[s,c]=e[o-1];for(let e=0;e<n;e++){let o=(e,t,i)=>new W(p3(i/n*h3*2)*e,t,m3(i/n*h3*2)*e*r),l=o(s,c,e),u=o(s,c,e+1),d=o(t,a,e+1),f=o(t,a,e);for(let e of[[l,f,d],[l,d,u]]){let t=e[1].clone().sub(e[0]).cross(e[2].clone().sub(e[0]));t.length()<1e-7||i.push([...e,t.normalize(),e[0].clone().add(e[1]).add(e[2]).divideScalar(3)])}}}),E3([[i,e=>t(e.y)]])}var t6=`#191522`,n6=`#ffffff`;function r6(e,t,n,r,i,a,{lados:o=6,giro:s=0,brillo:c=1,borde:l=null}={}){let u=[];for(let d of[1,-1]){let f=w3(e,t,n,d*r,-1,-.05,-d*.75);if(l&&u.push([T3(f,i*1.32,a*1.3,o,d*s,.006),l]),u.push([T3(f,i,a,o,d*s,.014).map(e=>e),t6]),c){let e=[f[0].clone().addScaledVector(f[1],.012),f[1]];u.push([T3(e,i*.3,a*.3,4,0,.008,i*.25,a*.38),n6])}}for(let[e]of u)for(let t of e)for(let e of[0,1,2])t[e]=t[e].clone(),t[e].y-=n;return{geo:E3(u),y:n}}var i6=(e,t)=>[C3(e),t];function a6({c:e,panza:t,tela:n,tela2:r,a:i=1,extra:a=[]}){return E3([i6(S3([[-.13,0,.1*i,.1*i,5,.5],[0,.01,.185*i,.175*i,7],[.17,.015,.19*i,.18*i,7,.5],[.34,0,.135*i,.145*i,6],[.46,-.01,.08,.09,5,.5]]),(n,r)=>r.x>.55&&n.y<.36?t:e),...a,i6(S3([[.37,0,.15,.16,7],[.43,0,.185,.19,7,.5],[.485,-.01,.13,.14,7]]),(e,t)=>t.y>.55?r:n),i6([[.16,.44,.02],[.2,.43,.11],[.17,.37,.05],[.235,.27,.09],[.2,.23,0],[.16,.26,.1],[.215,.38,.03]],n),i6([[.236,.272,.092],[.2,.232,-.003],[.16,.262,.102],[.23,.2,.06],[.19,.19,.09]],r)])}var o6=(e,t,n=.08)=>({muslo:e6([[0,-.12],[n*1.15,.08],[n*.95,1],[0,1.12]],()=>e,5),cana:e6([[0,-.1],[n*.92,.02],[n*.62,1.05],[0,1.1]],n=>n>.45?t:e,5)}),s6=(e,t,n=.062)=>({brazo:e6([[0,-.12],[n*1.1,.06],[n*.85,1],[0,1.1]],()=>e,5),ante:e6([[0,-.1],[n*.9,.03],[n*.66,1.05],[0,1.1]],n=>n>.5?t:e,5)}),c6=e=>E3([i6([...x3([[-.03,.03,.03],[-.03,-.03,.03],[.05,.045,.045],[.05,-.045,.045],[.115,.02,.03],[.11,-.03,.025]]),[.05,.02,.085]],e)]),l6=(e,t=e,n=1)=>E3([i6(x3([[-.09,-.05,.05],[-.07,.07,.045],[.02,.085,.05],[.06*n,-.05,.085],[.17*n,-.05,.06],[.17*n,-.005,.05],[.07*n,.055,.06]]),e),...[-1,0,1].map(e=>i6([[.15*n,-.045,e*.038-.014],[.15*n,-.045,e*.038+.014],[.15*n,0,e*.038],[.21*n,-.047,e*.042]],t))]),u6=(e,t=.84,n=.23,r=.035)=>{let i=[[-t,.2,.3],[-t*.86,.1,.72],[-t*.6,.015,1],[-t*.2,0,.92],[t*.2,0,.92],[t*.6,.015,1],[t*.86,.1,.72],[t,.2,.3]],a=[];for(let o=1;o<i.length;o++){let[s,c,l]=i[o-1],[u,d,f]=i[o];for(let[i,p]of[[-1,-.36],[-.36,.36],[.36,1]])a.push([C3([s,u].flatMap((e,t)=>{let a=t?d:c,o=(t?f:l)*n;return[i,p].flatMap(t=>{let n=Math.abs(t)>.9?.012:0;return[[e,a+r-n,t*o],[e,a-r+n,t*o]]})})),(n,r)=>r.y>.35?e((s+u)/2/t,(i+p)/2,o):r.y<-.35?e(9,0,o):`#fff6e6`])}return E3(a)},d6={alto:.52,cuello:.44,cabz:1.18,hombro:[.36,.15],abre:.27,L:[.26,.26],B:[.19,.19],yaw:-.8,incl:.08,codo:1,sobre:[0,.6,0],retrato:[1.5,.8]},f6={vera(){let e=`#f6923a`,t=`#d2621a`,n=`#fff4e4`,r=`#f08a94`,i=C3(x3([[.16,.39,.1],[.03,.47,.1],[-.16,.45,.1],[-.03,.34,.265],[.13,.28,.2],[-.03,.17,.27],[-.26,.3,.11],[-.2,.08,.11],[.17,.1,.12],[-.17,.28,.22]])),a=C3(x3([[.12,.25,.05],[.13,.09,.1],[.12,.19,.15],[.25,.235,.035],[.265,.165,.09],[.23,.085,.06],[.28,.19,.02]])),o=t=>{let n=e=>e.map(([e,n,r])=>[e,n,r*t]);return[i6(n([[.05,.43,.05],[.02,.35,.255],[-.13,.42,.16],[-.04,.625,.215]]),e),i6(n([[.058,.43,.085],[.036,.375,.222],[0,.42,.16],[-.008,.575,.2]]),`#ffc2a6`)]},s=(e,n)=>n.map(([n,r,i,a,o,s,c,l,u])=>[T3(w3(e,n,r,i,a,o,s),c,l,4,u,.003),t]),c=e=>e.flatMap(e=>e[2]?[e,[e[0],e[1],-e[2],e[3],e[4],-e[5],e[6],e[7],-e[8]]]:[e]),l=s(i,c([[.1,.5,0,0,-1,0,.018,.08,0],[.09,.5,.062,0,-1,0,.016,.066,0],[-.09,.5,0,0,-1,0,.022,.06,0],[-.1,.27,.3,.2,0,-1,.07,.017,.15],[-.1,.2,.3,.2,0,-1,.06,.017,-.15]])),u=s(C3(S3([[0,.01,.1813,.175*.98,7],[.17,.015,.1862,.1764,7,.5],[.34,0,.1323,.145*.98,6]])),c([[-.08,.27,.3,.2,0,-1,.07,.018,.1],[-.09,.18,.3,.2,0,-1,.08,.018,0],[-.08,.09,.3,.2,0,-1,.07,.018,-.1],[-.3,.24,0,1,0,0,.09,.018,0],[-.3,.12,0,1,0,0,.1,.018,0]])),d=[1,-1].flatMap(e=>[[.2,0],[.165,-.05]].map(([t,r])=>i6([[.2,t-.008,.1*e],[.2,t+.008,.1*e],[.215,t,.1*e],[.1,t+r+.03,.37*e]],n))),f=[[0,.045,0],[-.22,.052,-.02],[-.44,.054,.03],[-.6,.054,.17],[-.66,.052,.35],[-.62,.05,.52],[-.5,.03,.62]],p=([e,t,n],r)=>{let i=[0,.2,.7,1.3,1.6,1.9,2.2][r];return Array.from({length:5},(r,a)=>{let o=a/5*Math.PI*2;return[e+Math.sin(o)*t*Math.sin(i),n+Math.sin(o)*t*Math.cos(i),Math.cos(o)*t]})};return{...d6,cabz:1.24,cab:E3([[i,t=>t.y<.13?n:e],[a,n],i6(x3([[.262,.24,.032],[.29,.2,0],[.235,.238,.03],[.28,.235,.015]]),r),...o(1),...o(-1),...l,...d]),ojos:r6(i,.13,.315,.16,.045,.054,{giro:.3,borde:`#8fdc62`}),torso:a6({c:e,panza:n,tela:`#1fa7a0`,tela2:`#ffd44f`,a:.98,extra:u}),...o6(e,n,.078),...s6(e,n,.062),mano:c6(n),bota:l6(n,r),cola:E3(f.slice(1).map((r,i)=>i6([...p(f[i],i),...p(r,i+1)],i===5?n:i%2?t:e))),colaP:[-.15,.02,0],tabla:u6((e,t,n)=>e>2||n===4?`#ffd44f`:n%2?`#1fa7a0`:`#178a86`)}},nilo(){let e=`#a9683a`,t=`#8a5029`,n=`#c98a55`,r=`#3a2420`,i=C3(x3([[.2,.43,.13],[-.1,.49,.13],[-.27,.4,.12],[-.3,.16,.11],[-.02,.3,.235],[.2,.28,.19],[-.05,.08,.19],[.24,.08,.14],[-.2,.28,.21]])),a=C3(x3([[.17,.415,.11],[.43,.385,.1],[.485,.31,.115],[.485,.14,.1],[.43,.065,.09],[.15,.06,.12],[.42,.25,.155],[.2,.22,.19]])),o=e=>i6([[-.12,.44,.1],[-.18,.42,.19],[-.22,.43,.12],[-.12,.56,.14],[-.2,.56,.19],[-.21,.54,.12],[-.13,.5,.2]].map(([t,n,r])=>[t,n,r*e]),(e,n)=>n.x>.4?r:t),s=[1,-1].map(e=>[T3(w3(a,.5,.3,e*.055,-1,0,0),.026,.036,5,e*.5,.004),r]),c=E3([[i,(t,r)=>r.y<-.5?n:e],[a,(r,i)=>i.x>.75?t:i.y<-.3||r.y<.14?n:e],...s,[T3(w3(a,.5,.175,0,-1,0,0),.075,.012,4,0,.003),r],o(1),o(-1)]),l=E3([i6(S3([[-.01,0,.05,.05,6],[.05,0,.115,.115,7,.5],[.13,0,.12,.12,7],[.2,0,.06,.06,6,.5]]),`#ff9420`),i6([[-.01,.19,-.01],[.02,.19,0],[0,.19,.015],[.01,.25,0]],`#5b7a2e`),i6([[0,.235,0],[.07,.275,.045],[.15,.26,.03],[.08,.245,-.03],[.08,.262,0]],`#4faa45`)]);return{...d6,alto:.46,cab:c,ojos:r6(i,.09,.36,.2,.044,.042,{lados:6}),torso:a6({c:e,panza:n,tela:`#e8483f`,tela2:`#ffe3b0`,a:1.16}),...o6(e,t,.09),...s6(e,t,.07),mano:c6(r),bota:l6(r,`#5e423a`),sobre:[-.03,.475,0],tocado:l,tabla:u6((e,t,n)=>e>2?`#e8483f`:Math.abs(t)<.3?`#ffe3b0`:n%2?`#e8483f`:`#cf3733`,.86,.25),retrato:[1.44,.8]}},tuco(){let e=`#24407f`,t=`#1a2f63`,n=`#f6faff`,r=`#ff9226`,i=C3(S3([[.02,-.01,.14,.16,6],[.17,0,.235,.235,8,.5],[.33,-.01,.24,.23,8],[.45,-.03,.16,.16,6,.5],[.51,-.05,.05,.06,5]])),a=C3(x3([[.215,.41,.055],[.235,.33,.02],[.13,.41,.175],[.06,.27,.245],[.12,.1,.2],[.225,.09,.09],[.25,.26,.1],[.215,.3,.165]])),o=e=>[[[.17,.44,.1],[.1,.38,.2],[.02,.43,.15],[-.27,.6,.32]],[[.15,.47,.07],[.06,.42,.17],[-.02,.48,.1],[-.19,.7,.22]],[[.11,.41,.17],[.03,.35,.23],[0,.42,.18],[-.27,.46,.35]]].map(t=>i6(t.map(([t,n,r])=>[t,n,r*e]),`#ffd02e`)),s=E3([i6([[-.05,.02,-.04],[-.05,.02,.05],[-.05,-.02,0],[.09,.03,.085],[.09,.03,-.07],[.1,-.025,.01],[.3,0,0]],(t,r)=>r.y<-.2?n:e)]);return{...d6,alto:.34,cuello:.43,abre:.22,L:[.17,.17],B:[.13,.13],hombro:[.36,.17],cab:E3([[i,n=>n.y<.1?t:e],[a,n],i6(x3([[.2,.3,.03],[.2,.235,.1],[.2,.17,.06],[.45,.225,0]]),(e,t)=>t.y<0?`#d96a12`:r),...o(1),...o(-1)]),ojos:r6(a,.2,.33,.13,.034,.042),torso:a6({c:e,panza:n,tela:`#ff5a4a`,tela2:n,a:1.18,extra:[i6([[-.16,.04,.09],[-.16,.04,-.09],[-.17,-.09,.07],[-.17,-.09,-.07],[-.36,-.1,0]],t)]}),...o6(r,r,.055),...s6(e,e,.055),mano:s,bota:l6(r,`#d96a12`,1.2),retrato:[1.3,.8],tabla:u6((e,t,n)=>e>2||n===4?`#ff5a4a`:n===3||n===5?`#ffffff`:n%2?`#57bdf0`:`#3ea5dc`,.8,.26)}},lumen(){let e=`#dbe5f2`,t=`#b4c9e2`,n=`#25243a`,r=C3(x3([[.17,.39,.1],[0,.47,.11],[-.18,.44,.11],[-.04,.32,.255],[.13,.27,.19],[-.05,.13,.25],[-.28,.28,.12],[-.22,.06,.12],[.18,.08,.13],[-.19,.27,.23]])),i=C3(x3([[.12,.33,.07],[.13,.07,.12],[.12,.2,.16],[.38,.275,.06],[.41,.18,.095],[.37,.075,.075],[.42,.23,.05]])),a=t=>i6([[-.02,.42,.13],[-.04,.36,.24],[-.13,.4,.18],[-.03,.52,.15],[-.04,.53,.21],[-.05,.47,.27],[-.12,.5,.2]].map(([e,n,r])=>[e,n,r*t]),(t,n)=>n.x>.5?`#e6b9c4`:e),o=i6(x3([[.37,.285,.045],[.43,.27,.055],[.445,.225,.04],[.435,.2,0],[.38,.24,.05]]),n),s=[T3(w3(i,.6,.13,0,-1,0,0),.05,.011,4,0,.003),n];return{...d6,alto:.5,cabz:1.16,cab:E3([[r,(n,r)=>r.y<-.5?t:e],[i,(n,r)=>r.y<-.4?t:e],o,s,a(1),a(-1)]),ojos:r6(r,.12,.32,.15,.036,.042),torso:a6({c:e,panza:`#e8eff8`,tela:`#7a4ff0`,tela2:`#ffe27a`,a:1.32,extra:[i6([[-.2,.1,.05],[-.2,.1,-.05],[-.2,0,.05],[-.2,0,-.05],[-.31,.07,0],[-.27,.12,0]],e)]}),...o6(e,t,.102),...s6(e,t,.08),mano:c6(e),bota:l6(e,n,1.08),tabla:u6((e,t,n)=>e>2||Math.abs(t)>.3&&n%2?`#ffe27a`:n%2?`#7a4ff0`:`#653bd6`,.86,.25),retrato:[1.4,.82]}}},p6={},m6=e=>p6[e]??=function(e,t){xy=by[e]?.slice()??null;try{return t()}finally{xy=null}}(e,f6[e]),h6=Math.PI*2,g6=(e=0,t=0,n=0)=>new W(e,t,n),_6=g6(0,1,0),v6=g6(),y6=g6(),b6=g6(),x6=(e,t,n)=>{v6.subVectors(n,t);let r=v6.length()||1e-4;e.position.copy(t),e.scale.set(1,r,1),e.quaternion.setFromUnitVectors(_6,v6.divideScalar(r))},S6=1.55,C6=(e,t)=>{let n={x:0,v:0,ir(r,i){let a=i/3;for(let i=0;i<3;i++)n.v+=((r-n.x)*e-n.v*t)*a,n.x+=n.v*a;return n.x}};return n};function w6(e,t,n,r,i,a,o,s){v6.subVectors(n,t);let c=v6.length(),l=(r+i)*.995;c>l&&(n.copy(t).addScaledVector(v6,l/c),c=l),v6.normalize();let u=(r*r-i*i+c*c)/(2*c),d=Math.sqrt(Math.max(0,r*r-u*u));return y6.set(a,o,s),y6.addScaledVector(v6,-y6.dot(v6)).normalize(),e.copy(t).addScaledVector(v6,u).addScaledVector(y6,d)}function T6(e,t,n){let r=m6(n.id),i=new uo,a=new uo;i.add(a),i.scale.setScalar(S6);let o={value:new na(0,0,0,.5)},s={value:new na},c=t({pintado:!0,lado:2,brillo:.06,vuelo:o}),l=t({pintado:!0,lado:2,brillo:.1,vuelo:s}),u=t({pintado:!0,lado:2,brillo:.45,holo:r.nacar??0,vuelo:s}),d=[c,l,u],f=(e,t=l,n=a)=>{let r=new K(e,t);return n.add(r),r},p=new uo;i.add(p),f(r.tabla,u,p);let m=new uo,h=new uo;m.rotation.order=`ZYX`,h.rotation.order=`ZYX`,a.add(m,h),h.scale.setScalar(r.cabz??1),f(r.torso,c,m),f(r.cab,l,h);let g=[0,1].map(()=>f(r.bota)),_=r.sinPiernas?null:[0,1].map(()=>({a:f(r.muslo),b:f(r.cana)})),v=[0,1].map(()=>({a:f(r.brazo),b:f(r.ante),m:f(r.mano)}));r.ancho&&g.forEach(e=>e.scale.setScalar(1.1));let y=f(r.ojos.geo,u,h);y.position.y=r.ojos.y;let b=r.tocado?f(r.tocado,l,i):null,x=r.cola?f(r.cola,l,m):null;x&&x.position.set(...r.colaP);let S=new K(new id(1.38,40,28),new pd({uniforms:{...e,uV:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`varying vec3 n,v; void main(){ n=normalMatrix*normal; vec4 m=modelViewMatrix*vec4(position,1.); v=-m.xyz; gl_Position=projectionMatrix*m; }`,fragmentShader:`varying vec3 n,v; uniform float uT,uV; void main(){ float f = pow(1.-abs(dot(normalize(n),normalize(v))),2.2); vec3 h = .6+.4*cos(6.283*(f*1.4+uT*.15+n.y*.4+vec3(0.,.33,.67))); float s = smoothstep(.93,.97,dot(normalize(n),normalize(vec3(.5,.7,.6)))); gl_FragColor = vec4(h+s, (f*.85+s*.7+.05)*uV); }`}));S.position.y=.8,S.renderOrder=6,i.add(S);let C=b2(e,9,1),w=b2(e,7,1);for(let e of[C,w])e.u.uA.value.set(eb[n.id][0]),e.u.uB.value.set(eb[n.id][1]);let k={ag:.3,br:0,est:0,gir:0,caido:0,gesto:0,ry:0,rt:0,ab:0},A=C6(190,17),j=C6(120,13),M=C6(95,11),N=C6(70,11),ee=C6(75,8),P=C6(85,8),te=C6(150,8),ne=C6(230,9),re=[C6(110,13),C6(80,11)],ie=[C6(110,13),C6(80,11)],ae=g6(),oe=g6(),F=g6(),I=g6(),se=g6(),ce=g6(),le=g6(),ue=g6(),de=g6(),fe=g6(),pe=0,me=!1;return{grupo:i,bandas:[C.malla,w.malla],p:n,posar(e,t,s){me||(me=!0,A.x=.35,N.x=r.yaw,pe=e.vy);let c=1-Math.exp(-s*11),l=e.viva&&!e.enSuelo&&Math.abs(e.angV)>3,u=e.aplasta>0?1-e.aplasta/.28:0,d=!e.viva,f=!e.enSuelo&&e.aire<.22,he=T((e.v-12)/14,0,1),ge=+!!e.vitrina;k.gir+=(+!!l-k.gir)*c,k.caido+=(+!!d-k.caido)*c*.8;let _e=T((e.vy-pe)/Math.max(s,.004),-160,160);pe=E(pe,e.vy,.5);let ve=(e.vuelta||0)/h6,ye=Math.floor(ve),be=D(0,1,ve-ye),xe=l&&e.orden?e.orden[ye%e.orden.length].id:``,L=1-Math.exp(-s*30),Se=(e,t)=>e+O(t-e)*L;k.ry=Se(k.ry,xe===`tirabuzon`?h6*be:xe===`cometa`?h6*2*be:0),k.rt=Se(k.rt,xe===`molinete`?h6*2*be:xe===`cometa`?-h6*be:0),k.ab+=(+(xe===`estrella`)-k.ab)*c;let Ce=k.gir*(1-k.ab);a.rotation.y=k.ry,a.position.y=xe===`molinete`||xe===`cometa`?.2*Math.sin(Math.PI*be):0;let we=Math.sin(t*2.1)*.02,Te=A.ir(l?1.02-k.ab:u?.98:e.enSuelo?(e.prep?.86:ge?.4:.56+he*.24)+Math.sin(t*5.3+e.x*.4)*.02*he:f?-.06:T(.36-e.vy*.012,.14,.62),s)+we,R=T(A.v*-.011,-.13,.13);a.scale.set(1-R*.6,1+R,1-R*.6),i.position.set(e.x,e.y,0),i.rotation.set(0,0,e.ang);let Ee=r.alto*(1-.42*Te),et=r.abre*(1-Ce*.18+k.ab*.35);ae.set((-.07-.13*Te)*Math.min(1,r.alto/.62),.1+Ee,.02-.05*Te);let z=k.caido;p.position.set(z*-.7,.055+z*.55,z*.3),p.rotation.set(Math.sin(t*1.7)*.05*!!e.enSuelo+z*1.1,z*.5+k.ry+k.rt,z*-1.7+(e.enSuelo?0:T(e.vy*.008,-.06,.1)));let tt=j.ir(r.incl+Te*.3+(e.enSuelo?he*.22:l?.55:T(-e.vy*.02,-.22,.26))-ge*.08,s),nt=N.ir(r.yaw+(l?.35:0)+(e.enSuelo?Math.sin(e.x*.11)*.12:-.1)-ge*.12,s);m.position.copy(ae),m.rotation.set(0,nt,-tt+z*-.5),m.updateMatrix();let rt=ee.ir(-Math.min(e.vx,30)*.0062-(e.enSuelo?0:.04),s),it=P.ir(e.enSuelo?.02:T(-e.vy*.022,-.14,.3),s),at=Math.cos(nt),ot=Math.sin(nt);o.value.set(rt*at,it,rt*ot,.5+he*.7+(e.enSuelo?0:.3));let st=(t*.19+.35)%1,ct=ge*D(0,.07,st)*D(.36,.27,st);k.gesto=ct,_?_.forEach((e,t)=>{let n=t?1:-1;de.set(n*.085,0,n*-.03).applyEuler(m.rotation).add(ae),F.set(n*et+z*n*.2,.15+z*(t?.1:.5),t?-0:.02),w6(oe,de,F,...r.L,t?.85:-.15,.2,1),x6(e.a,de,oe),x6(e.b,oe,F),g[t].position.set(F.x,F.y-.015,F.z),g[t].rotation.set(0,t?-.75:-1.25,z*n*.5)}):g.forEach((e,t)=>{let n=t?1:-1;e.position.set(n*et+.02,.13+z*.25*(t+1),.05),e.rotation.set(0,t?-.45:-.9,0)});let lt=r.cuello;xt(ue,0,lt,0),h.position.copy(ue);let ut=M.ir(-_e*.0011+(e.enSuelo?0:T(-e.vy*.012,-.16,.16)),s),dt=ge?-.72-.12*Math.sin(t*.6):-.52+Math.sin(t*.7)*.05,ft={nilo:[0,.1],vera:[.1,-.12],tuco:[0,.05*Math.sin(t*9)],lumen:[-.18,.14]}[n.id];h.rotation.set(ft[1]*ct,dt+k.gir*.3,-tt*.3+ut+.07*(1-ge)-k.gir*.42+z*.4+ft[0]*ct+Math.sin(t*1.3)*.02),h.updateMatrix();let pt=t*.27%1,mt=pt<.035||n.id===`tuco`&&pt>.05&&pt<.09||u>0&&u<.8||d;y.scale.y=mt?.14:1,x&&(te.ir(T(-_e*.006,-.6,.6)+he*.22-(e.enSuelo?0:T(e.vy*.05,-.5,.5)),s),x.rotation.set(0,Math.sin(t*3.1)*.22,-te.x+Math.sin(t*2.3)*.07)),b&&(ne.ir(T(e.enSuelo?0:T(-e.vy,-4,9)*.012+k.gir*.02,0,.14)+z*.7,s),de.set(...r.sobre).multiplyScalar(r.cabz??1).applyEuler(h.rotation).add(h.position).applyAxisAngle(_6,k.ry),b.position.set(de.x+z*.5,de.y+Math.max(0,ne.x),de.z),b.rotation.set(0,h.rotation.y+k.ry,h.rotation.z*.6+z*t*5)),v.forEach((i,a)=>{let o=a?1:-1,[c,l]=r.hombro,d=r.B[0]+r.B[1];xt(I,0,c,o*l);let f=+!e.enSuelo,p=Math.sin(t*2.7+a*1.9+e.x*.2)*.05+(e.enSuelo?Math.sin(e.x*.5+a*2)*.04*he:0),m=a?-.72:.8,g=a?.22+f*.5+u*.5-e.prep*.4:-.32+f*.75+u*.3-e.prep*.3;if(e.cinta&&(g+=a?.35:.5),ge&&(m*=a?.72:.75,g=a?-.62:-.5),m=ie[a].ir(m,s),g=re[a].ir(g,s)+p,se.set(I.x+m*d,I.y+g*d,I.z+(a?.34:.16)*d),Ce>.01&&(de.set(a?-.2:.34,.16,a?.3:.12),se.lerp(de,Ce*.92)),k.ab>.01&&(de.set(I.x+(a?-.8:.85)*d,I.y+.55*d,I.z+o*.3*d),se.lerp(de,k.ab)),z>.01&&(de.set(I.x+o*-.4*d,I.y+.8*d,I.z+o*.3),se.lerp(de,z)),ct>0&&(n.id===`vera`?!a:a)){let[e,r,i]=E6[n.id];de.set(e,r,i).applyEuler(h.rotation).add(h.position),n.id===`nilo`&&(de.x+=Math.sin(t*9)*.07),se.lerp(de,ct)}w6(ce,I,se,...r.B,a?-.35:.1,-1*r.codo,a?.7:.55),x6(i.a,I,ce),x6(i.b,ce,se),i.m.position.copy(se),fe.subVectors(se,ce).normalize(),i.m.quaternion.setFromUnitVectors(b6.set(1,0,0),fe),i.m.rotateX(a?.5:-.4)}),i.updateMatrixWorld(!0),le.set(...eb[n.id][2]).applyMatrix4(eb[n.id][3]?h.matrixWorld:m.matrixWorld);let[,,,,ht,gt]=eb[n.id],_t=E(1.25,5,e.racha>0?1:e.medidor)*gt,vt=ht*S6;C.mover(le.x,le.y,le.z,e.vx,e.vy,_t,t,s,vt),w.mover(le.x,le.y-.05,le.z+.1,e.vx,e.vy,_t*.62,t+1.3,s,vt*.7);let yt=e.racha>0?.5:0;k.est+=(yt-k.est)*c,C.u.uL.value=w.u.uL.value=k.est*.5,C.u.uH.value=w.u.uH.value=e.medidor*.3+k.est,S.material.uniforms.uV.value=e.burbuja>0?e.burbuja<2?.5+.5*Math.sin(t*14):1:e.amparo>0?.5:0,S.visible=S.material.uniforms.uV.value>.01;let bt=Math.sin(t*3)*.02;S.scale.set(1+bt,1-bt,1);function xt(e,t,n,r){return e.set(t,n,r).applyEuler(m.rotation).add(m.position)}},soltar(){C.soltar(),w.soltar(),me=!1},quitar(){for(let e of d)e.dispose();S.geometry.dispose(),S.material.dispose();for(let e of[C,w])e.malla.geometry.dispose(),e.malla.material.dispose()}}}var E6={nilo:[.1,.3,.62],vera:[.2,.3,-.6],tuco:[.2,.2,.62],lumen:[.42,.1,.3]},eb={nilo:[`#e8483f`,`#ffe3b0`,[-.13,.42,.05],0,.13,.85],vera:[`#1fa7a0`,`#ffd44f`,[-.12,.42,.05],0,.11,.9],tuco:[`#ff5a4a`,`#f6faff`,[-.14,.42,.05],0,.14,.75],lumen:[`#7a4ff0`,`#ffe27a`,[-.13,.42,.05],0,.13,1]},tb=(e,t=.5)=>[...e].sort((e,t)=>e-t)[Math.floor(e.length*t)];function nb({gl:e,poner:t,piso:n,alPiso:r=()=>{},anotar:i=()=>{},movil:a=!1,a30:o=!1}){let s=e.getExtension(`EXT_disjoint_timer_query_webgl2`),c=[],l=[],u=1/60,d=[],f=0,p=0,m=0,h=1,g=!1,_=[],v=0,y=0,b=0,x=9,S=0,C=null,w=!1,T=0,E=1,D={escala:1,auto:!0,calma:!0,info:()=>({hz:Math.round(1/u),compas:h,escala:D.escala,carga:D.carga,tarde:D.tarde,mide:!!s}),reiniciar(e){e&&(D.escala=e),_=[],v=y=b=0,S=12},paso(e){let t=(e-f)/1e3;if(f=e,t>.002&&t<.1&&(d.push(t),d.length>=50)){let e=Math.min(w?1/30:1/59,tb(d,.25));u=!g||e<u*.8||tb(d,.1)>u*1.4?e:u+(e-u)*.3,g=!0,d=[];let t=O();(a||o||h>t)&&(h=t)}if(h>1&&(e-p)/1e3<u*(h-.5))return null;let n=(e-p)/1e3;if(p=e,!(n>0)||n>.25)return m=0,Math.min(.05,Math.max(0,n||0));let r=u*h,i=Math.max(1,Math.round(n/r));S>0?S--:(y++,n>r*1.45&&v++);let s=n;return g&&Math.abs(n-i*r)<r*.35&&(s=i*r+m*.12,m+=n-s,Math.abs(m)>r&&(m=0)),Math.min(.05,s)},empieza(){!s||C||c.length>5||(C=l.pop()??e.createQuery(),e.beginQuery(s.TIME_ELAPSED_EXT,C))},termina(){if(C&&=(e.endQuery(s.TIME_ELAPSED_EXT),c.push(C),null),s){let t=e.getParameter(s.GPU_DISJOINT_EXT);for(;c.length>1&&e.getQueryParameter(c[0],e.QUERY_RESULT_AVAILABLE);){let n=c.shift(),r=e.getQueryParameter(n,e.QUERY_RESULT)/1e9;l.push(n),!t&&!S&&r>0&&r<.3&&_.push(r)}}y>=40&&function(){let e=u*h;D.tarde=v/y,D.carga=_.length>8?tb(_)/e:0;let a=D.carga;if(_=[],v=y=0,!D.auto)return;if(h<O()&&(a>.7||D.tarde>.1))return h=O(),D.reiniciar();let s=D.escala,c=n();if(a){let e=s*Math.min(1.25,Math.max(.7,Math.sqrt(.62/a))),t=a>.84||D.tarde>.12&&a>.62;D.calma?Math.abs(e/s-1)>.07&&(s=e):(b=t?b+1:0)>1&&(s=e)}else D.tarde>(o?.3:.1)?++b>1&&(T++||(E=s),!o&&D.tarde>.9&&T>2?(w=!0,T=0,x=9,u=1/30,s=E):(x=s,s*=.84)):(b=T=0,D.calma&&D.tarde<(o?.1:.03)&&s*1.12<x&&(s*=1.12));(s=Math.round(Math.min(1,Math.max(c,s))*20)/20)<c&&(s=Math.ceil(c*20)/20),s===D.escala?b>2&&s<=c+.05&&(b=0,r(),D.reiniciar()):(D.escala=s,t(s),D.reiniciar(),i(s))}()}},O=()=>Math.max(1,Math.floor(1/(o?30:60)/u+.1));return D}var rb=Math.tan(13*Math.PI/180),X=Math.random,ib=o2?{alta:{dpr:1,pix:46e4,fino:0,part:.5,ms:0},media:{dpr:1,pix:3e5,fino:0,part:.4,ms:0},baja:{dpr:1,pix:18e4,fino:0,part:.3,ms:0}}:{alta:{dpr:2,pix:23e5,fino:1,part:1,ms:4},media:{dpr:1.4,pix:11e5,fino:1,part:.7,ms:4},baja:{dpr:1,pix:65e4,fino:0,part:.45,ms:2}},ab=matchMedia(`(pointer: coarse)`).matches,ob=`Deslizoo`,sb=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform===`MacIntel`&&navigator.maxTouchPoints>1,cb=/Android/.test(navigator.userAgent),lb=()=>le||navigator.standalone===!0||matchMedia(`(display-mode: fullscreen), (display-mode: standalone)`).matches,ub=!1,db=()=>document.querySelectorAll(`[data-instalar]`).forEach(e=>{e.hidden=!(!ub&&!lb()&&(window.pedidoInstalar||sb||cb))});document.addEventListener(`click`,async e=>{if(!e.target.closest(`[data-instalar]`))return;let t=window.pedidoInstalar;if(!t)return function(){let e=document.createElement(`dialog`),t=sb?[`Tocá <b>Compartir</b>, el cuadrado con la flecha para arriba`,`Elegí <b>Agregar a inicio</b>`,`Confirmá con <b>Agregar</b>`]:[`Abrí el menú del navegador, los <b>tres puntitos</b>`,`Elegí <b>Instalar aplicación</b> o <b>Agregar a pantalla principal</b>`,`Confirmá con <b>Instalar</b>`];e.className=`instalar`,e.setAttribute(`aria-labelledby`,`in-tit`),e.innerHTML=`<h2 id="in-tit">Instalar ${ob}</h2><ol>${t.map(e=>`<li><span>${e}</span></li>`).join(``)}</ol><p>¿No te aparece? Abrí esta página en ${sb?`Safari`:`Chrome`}.</p><button class="principal">Entendido</button>`,e.onclick=t=>{(t.target===e||t.target.closest(`button`))&&e.close()},e.onclose=()=>e.remove(),document.body.append(e),e.showModal()}();window.pedidoInstalar=null,t.prompt(),(await t.userChoice).outcome===`accepted`&&(ub=!0),db()}),addEventListener(`beforeinstallprompt`,e=>{e.preventDefault(),window.pedidoInstalar=e,db()}),addEventListener(`appinstalled`,()=>{ub=!0,db()}),lb()&&navigator.storage?.persist?.(),!le&&`serviceWorker`in navigator&&location.hostname!==`localhost`&&addEventListener(`load`,()=>setTimeout(()=>navigator.serviceWorker.register(`sw.js`).catch(()=>{}),1500)),db();var fb={C:0,D:2,E:4,F:5,G:7,A:9,B:11},pb=e=>{let t=/^([A-G])([#b]?)(\d)$/.exec(e);return fb[t[1]]+(t[2]===`#`?1:t[2]===`b`?-1:0)+(+t[3]+1)*12},mb={"":[0,4,7],m:[0,3,7],7:[0,4,7,10],m7:[0,3,7,10],M7:[0,4,7,11]};function hb(e,t=55){let n=/^([A-G])([#b]?)(.*)$/.exec(e),r=(fb[n[1]]+(n[2]===`#`?1:n[2]===`b`?-1:0)+12)%12,i=mb[n[3]].map(e=>{let n=(r+e)%12;for(;n<t;)n+=12;return n}).sort((e,t)=>e-t);return{r:r+(r<4?36:24),v:i}}function gb(e){let t=e.split(`|`).map(e=>e.trim().split(/\s+/)),n=[];return t.flat().forEach((e,t)=>{if(e===`.`){let e=n.findLast(Boolean);e&&e.d++}else e!==`_`&&(n[t]={n:pb(e),d:1})}),{s:n,n:t.length,ancho:t[0].length}}var Z=(e,...t)=>t.includes(e),_b=Math.random,vb=(e,t,n,r,i,a,o,s,c,l=c)=>({s16:e,ancho:t,vol:n,ac:[...r.split(` `),...a.split(` `),...a.split(` `)].map(e=>hb(e)),A:gb(i),B:gb(o),tocar:s,canta:c,bis:l}),yb=[vb(.163,8,1,`D D Eb D D Gm Cm D`,`A4 . Bb4 A4 G4 F#4 G4 . | A4 . . . _ _ D4 F#4 | G4 . A4 Bb4 . A4 G4 . | F#4 . . G4 F#4 Eb4 D4 . | D5 . C5 Bb4 A4 . Bb4 C5 | Bb4 . A4 G4 . . D4 G4 | Eb4 . G4 . C5 Bb4 A4 G4 | F#4 . . . _ _ _ _`,`Gm Cm Eb D`,`D5 . . Eb5 D5 C5 Bb4 . | C5 . Eb5 . D5 C5 Bb4 C5 | Bb4 . A4 Bb4 G4 . A4 Bb4 | A4 . G4 F#4 . . . .`,(e,t,n,r,i,a)=>{n===0&&e.colchon(t,[38,45,50],r,2.6,.016,{corte:420}),Z(n,0,6,8,14)&&e.cuerda(t,n===14?i.r+7:i.r+12,r,n?.16:.24,{brillo:.3,d:1.2,eco:.12,pan:-.2}),Z(n,3,10,11)&&e.cuerda(t,i.v[n%3],r,.09,{brillo:.4,d:.9,pan:.3}),a>.2&&(Z(n,0,8)&&e.parche(t,r,.3,105,.35),Z(n,2,6,12)&&e.tek(t,r,.16),Z(n,4,10,14)&&e.tek(t,r,.06)),a>.8&&(e.plato(t,r,n%4?.025:.05,.06),Z(n,7,15)&&e.tek(t,r,.1))},(e,t,n,r,i)=>{e.cuerda(t,n,r,.3,{brillo:.6,sube:+(i>.5),eco:.4}),i>.6&&e.cuerda(t,n,r+.163,.1,{brillo:.5,eco:.4})},(e,t,n,r,i)=>e.flauta(t,n,r,i,.085)),vb(.178,6,1,`FM7 G Em7 Am7 FM7 G CM7 CM7`,`E5 . . . C5 . | D5 . . . B4 . | G5 . . . E5 . | E5 . . . . . | A5 . . . G5 E5 | D5 . . . G5 . | E5 . . . . . | _ _ _ _ G4 C5`,`Dm7 Em7 FM7 G`,`D5 . F5 . A5 . | G5 . . . E5 . | F5 . E5 . C5 . | D5 . . . . .`,(e,t,n,r,i,a)=>{n===0&&(e.colchon(t,i.v,r,2.1,.013,{corte:900}),e.bajo(t,i.r+12,r,1.8,.16)),n%2==0&&e.cuerda(t,[i.v[0],i.v[1],i.v[2],i.v[0]+12,i.v[2],i.v[1]][n/2],r,n?.1:.14,{brillo:.22,eco:.5,pan:-.3+n*.05}),a>.2&&Z(n,4,8)&&e.maraca(t,r,.035),a>.8&&(n%2==0&&e.cajita(t,i.v[n/2%3]+24,r,.03,{pan:.4}),n===0&&e.bombo(t,r,.22))},(e,t,n,r,i)=>e.flauta(t,n,r,i,.075),(e,t,n,r,i)=>{e.cajita(t,n+12,r,.085),i>.5&&e.cajita(t,n+7+12,r+.356,.02)}),vb(.205,8,1.2,`FM7 CM7 Am7 Em7 FM7 CM7 Dm7 Em7`,`C5 . . . E5 . A5 . | G5 . . . . . E5 . | C5 . . . D5 E5 . . | B4 . . . . . . . | C5 . . . E5 . C6 . | B5 . . . G5 . . . | A5 . . F5 . . E5 D5 | E5 . . . . . . .`,`Am7 G FM7 Em7`,`E5 . A5 . C6 . B5 A5 | B5 . . . D5 . G5 . | A5 . . . G5 . F5 C5 | E5 . . . . . _ _`,(e,t,n,r,i,a)=>{n===0&&(e.colchon(t,i.v.map(e=>e+5>72?e-12:e),r,3.3,.02,{corte:1100,eco:.9}),e.bajo(t,i.r+12,r,3,.15)),Z(n,2,6,11,14)&&_b()<.7&&e.cajita(t,i.v[Math.floor(_b()*i.v.length)]+24,r,.022,{eco:1,pan:_b()*1.4-.7}),a>.2&&(n===0&&e.bombo(t,r,.26,90),Z(n,4,12)&&e.plato(t,r,.035,.22)),a>.8&&(n%2==0&&e.plato(t,r,.025,.05),Z(n,8,10)&&e.bombo(t,r,.2,90))},(e,t,n,r)=>e.campana(t,n,r,.135),(e,t,n,r,i)=>{e.campana(t,n,r,.1),e.flauta(t,n-12,r,i,.06,{a:.12})}),vb(.172,8,1.3,`GM7 D Em7 Bm7 GM7 D Em7 D`,`D5 . B4 A4 B4 . . . | A4 . B4 D5 A4 . . . | B4 . A4 G4 E4 . G4 . | B4 . . . _ _ D5 E5 | G5 . E5 D5 B4 . D5 . | A4 . . B4 D5 . A4 . | G4 . A4 . B4 . E4 . | D4 . . . . . . .`,`Bm7 GM7 Em7 A`,`F#5 . E5 D5 . . B4 . | D5 . . E5 D5 B4 . . | E5 . D5 B4 A4 . G4 . | A4 . . . . . . .`,(e,t,n,r,i,a,o)=>{Z(n,0,4,6,10)&&e.cuerda(t,[i.r+12,0,i.v[0],i.v[1],0,i.v[2]][n/2]||i.v[0],r,n?.11:.19,{brillo:.45,eco:.4,pan:-.3}),n===0&&e.colchon(t,i.v.slice(0,3),r,2.6,.009,{corte:700}),o%4==3&&Z(n,12,13,14,15)&&e.cuerda(t,[74,76,79,83][n-12],r,.07,{brillo:.5,eco:.7,pan:.4}),a>.2&&(n===0&&e.parche(t,r,.3,78,.7),n===10&&e.parche(t,r,.16,78,.5),Z(n,4,12)&&e.toc(t,r,.05,1150)),a>.8&&(Z(n,6,7,14)&&e.parche(t,r,.15,120,.3),n%4==2&&e.maraca(t,r,.05))},(e,t,n,r,i)=>{e.cuerda(t,n,r,.32,{brillo:.85,sube:i>.6?2:0,eco:.5})},(e,t,n,r,i)=>{e.flauta(t,n,r,i,.09,{vib:24}),e.cuerda(t,n-12,r,.1,{brillo:.6,pan:-.2})}),vb(.112,6,1,`Em D Em C Em D G Bm`,`E5 . F#5 G5 . E5 | F#5 . E5 D5 . A4 | B4 . D5 E5 . . | E5 . D5 C5 . G4 | B4 . E5 G5 . F#5 | A5 . F#5 D5 . F#5 | G5 . D5 B4 . D5 | B4 . . . . .`,`C G D Em`,`G5 . . E5 . C5 | D5 . G5 B5 . . | A5 . G5 F#5 . D5 | E5 . . . . .`,(e,t,n,r,i,a)=>{n%2==0&&e.cuerda(t,[i.r+12,i.v[0],i.v[1],i.v[2],i.v[1],i.v[0]][n/2],r,n?.13:.24,{brillo:.4,d:1.3,eco:.25,pan:-.25}),n===0&&e.bajo(t,i.r+12,r,1,.13),a>.2&&(n===0&&e.parche(t,r,.28,100,.3),n===6&&e.parche(t,r,.2,125,.22),Z(n,4,10)&&e.tek(t,r,.055)),a>.8&&(n%2==0&&e.maraca(t,r,n%6?.04:.08),n===6&&e.palma(t,r,.07))},(e,t,n,r,i)=>e.arco(t,n,r,i,.13),(e,t,n,r,i)=>{e.arco(t,n,r,i,.095),e.cuerda(t,n-12,r,.2,{brillo:.6,pan:.3})}),vb(.124,8,1.1,`FM7 FM7 Gm7 C7 Am7 Dm7 Gm7 C7`,`C5 . . A4 . . G4 A4 | C5 . E5 . D5 C5 A4 . | Bb4 . . D5 . . F5 . | E5 . . . D5 C5 . . | G5 . . E5 . . C5 . | F5 . E5 D5 . . A4 . | Bb4 . D5 . F5 . D5 . | E5 . . . . . _ _`,`BbM7 Am7 Gm7 C7`,`F5 . . D5 . . F5 A5 | G5 . . E5 . C5 . . | D5 . F5 . Bb4 . D5 . | C5 . . . . . _ _`,(e,t,n,r,i,a,o)=>{Z(n,...o%2?[2,6,12]:[0,6,10])&&i.v.forEach((n,i)=>e.piano(t,n,r+i*.006,.045,{d:.75,pan:-.25})),Z(n,0,6,8,14)&&e.bajo(t,i.r+(Z(n,6,8)?19:12),r,.45,n%8?.13:.2),Z(n,3,11)&&e.cuerda(t,i.v[n%4]??i.v[0],r,.07,{brillo:.25,d:.6,pan:.35}),a>.2&&(Z(n,0,3,6,10,13)&&e.toc(t,r,.055,1500),n%2==0&&e.maraca(t,r,n%4?.025:.045),Z(n,0,8)&&e.bombo(t,r,.16,90)),a>.8&&(n%2&&e.maraca(t,r,.03),Z(n,4,12)&&e.redo(t,r,.06),Z(n,7,15)&&e.bombo(t,r,.13,90))},(e,t,n,r)=>e.vibra(t,n,r,.14),(e,t,n,r,i)=>{e.flauta(t,n,r,i,.075),e.vibra(t,n-12,r,.03)}),vb(.134,8,1,`F#m D A E F#m D Bm C#m`,`C#5 . . . A4 . B4 C#5 | D5 . . C#5 . A4 F#4 . | E5 . . . C#5 . B4 A4 | B4 . . . . . E4 G#4 | C#5 . . . F#5 . E5 C#5 | D5 . . E5 . F#5 D5 . | B4 . D5 . F#5 . E5 D5 | C#5 . . . . . _ _`,`D E F#m A`,`A5 . . F#5 . . D5 . | G#5 . . E5 . . B4 . | A5 . G#5 F#5 . E5 C#5 . | E5 . . . . . . .`,(e,t,n,r,i,a)=>{n===0&&e.colchon(t,i.v,r,2.1,.017,{corte:1300,a:.15}),n%2==0&&e.bajoS(t,i.r+(n%4?12:0)+(i.r<30?12:0),r,.2,.14);let o=[0,1,2,1,0,2,1,2][n%8];e.osc(t,440*2**((i.v[o]+12+(n%8>4?12:0)-69)/12),r,.16,.022,{tipo:`square`,corte:1500+a*1800,eco:.5,pan:n%2?.5:-.5}),a>.2&&(Z(n,0,8)&&e.bombo(t,r,.42,140),Z(n,4,12)&&e.redo(t,r,.15,.6),n%4==2&&e.plato(t,r,.05)),a>.8&&(Z(n,4,12,10)&&e.bombo(t,r,.36,140),e.plato(t,r,.022,.03),Z(n,4,12)&&e.palma(t,r,.06))},(e,t,n,r,i)=>e.guia(t,n,r,i,.11),(e,t,n,r,i)=>{e.guia(t,n,r,i,.09),e.cajita(t,n+12,r,.03,{eco:.8})}),vb(.138,8,1,`Am C G Am Am C Em Am`,`A4 . E5 . . D5 E5 . | C5 . . . . . G4 . | B4 . D5 . . C5 B4 . | A4 . . . . . _ _ | E5 . A5 . . G5 E5 . | G5 . . E5 . . C5 . | B4 . . D5 . C5 B4 G4 | A4 . . . . . _ _`,`F C G Am`,`C5 . F5 . A5 . G5 F5 | E5 . . G5 . . E5 . | D5 . . B4 . . D5 . | C5 . B4 . A4 . . .`,(e,t,n,r,i,a)=>{Z(n,0,6,8,14)&&e.cuerda(t,i.r+(Z(n,6,14)?19:12),r,.24,{brillo:.75,d:1,eco:.45,pan:-.2}),Z(n,4,12)&&i.v.slice(0,3).forEach((n,i)=>e.cuerda(t,n,r+i*.012,.09,{brillo:.5,d:.5,pan:.3})),n===0&&e.colchon(t,i.v.slice(0,3),r,2.1,.008,{corte:600}),a>.2&&(Z(n,0,8)&&e.toc(t,r,.11,420),Z(n,2,3,6,7,10,11,14,15)&&e.toc(t,r,n%2?.07:.045,560),Z(n,0,8)&&e.bombo(t,r,.22,95),Z(n,4,12)&&e.maraca(t,r,.11)),a>.8&&(Z(n,4,12)&&e.redo(t,r,.1),n%2==0&&e.plato(t,r,.03))},(e,t,n,r,i)=>e.silbido(t,n,r,i,.075),(e,t,n,r,i)=>{e.cuerda(t,n-12,r,.34,{brillo:.9,eco:.6,sube:+(i>.4)}),i>.5&&e.cuerda(t,n-12,r+.207,.1,{brillo:.8,eco:.6,pan:.4})}),vb(.128,8,1,`C F G C C F G C`,`E5 . G5 E5 . C5 D5 . | F5 . A5 F5 . C5 . . | D5 . G5 D5 . B4 C5 . | E5 . . . . . G4 G4 | C5 . E5 G5 . E5 . . | A5 . G5 F5 . A5 . . | G5 . F5 D5 . B4 D5 . | C5 . . . . . _ _`,`Am F Dm G`,`C5 . E5 . A5 . G5 E5 | F5 . . A5 . F5 . . | D5 . F5 . A5 . F5 D5 | G5 . . . F5 . D5 .`,(e,t,n,r,i,a)=>{if(Z(n,0,4,6,10,12,14)){let a=Z(n,6,10,14);[...i.v].sort((e,t)=>a?t-e:e-t).forEach((n,i)=>e.cuerda(t,n+12,r+i*.011,a?.055:.085,{brillo:.45,d:.4,eco:.12,pan:-.35}))}Z(n,0,6,8,12)&&e.bajo(t,i.r+(Z(n,6,12)?19:12),r,.32,.19),a>.2&&(Z(n,4,12)&&e.conga(t,r,.13,230),Z(n,6,7,14)&&e.conga(t,r,.1,175),n%2==0&&e.maraca(t,r,n%4?.06:.035),Z(n,0,8)&&e.bombo(t,r,.24,100)),a>.8&&(Z(n,4,12)&&e.palma(t,r,.06),Z(n,0,3,6,10,12)&&e.toc(t,r,.06,1700))},(e,t,n,r)=>e.tambor(t,n,r,.19),(e,t,n,r)=>{e.tambor(t,n,r,.15),e.marimba(t,n-12,r,.09,{pan:.3})}),vb(.116,8,.82,`Dm Dm Eb Dm Dm Gm Eb Dm`,`D4 . . . F4 . Eb4 D4 | A4 . . . . . _ _ | Bb4 . . . G4 . Eb4 . | F4 . Eb4 D4 . . _ _ | D4 . . . A4 . Bb4 A4 | D5 . . . Bb4 . G4 . | G4 . . Bb4 . . Eb5 . | D5 . . . . . . .`,`Bb Cm Eb Dm`,`F5 . . D5 . . Bb4 . | Eb5 . . C5 . . G4 . | Bb4 . G4 . Eb4 . G4 . | A4 . . . . . . .`,(e,t,n,r,i,a,o)=>{n===0&&(e.osc(t,440*2**((i.r+12-69)/12),r,1.9,.05,{tipo:`sawtooth`,corte:260,a:.1,sost:!0,eco:.3}),o%4==0&&e.chapa(t,r,.025)),(n%2==0||a>.8)&&e.osc(t,440*2**((i.v[[0,0,2,0,1,0,2,1][n>>1]]-69)/12),r,.13,n%4?.04:.065,{tipo:`sawtooth`,corte:1500,eco:.25,pan:.3}),a>.2?(Z(n,0,8)&&e.parche(t,r,.42,72,.6),Z(n,3,6,11,14)&&e.parche(t,r,.22,112,.3),Z(n,10)&&e.parche(t,r,.2,140,.25)):n===0&&e.parche(t,r,.2,72,.8),a>.8&&(Z(n,4,12)&&(e.redo(t,r,.13,.4),e.chapa(t,r,.02)),Z(n,13,15)&&e.parche(t,r,.18,160,.2))},(e,t,n,r,i)=>e.bronce(t,n,r,i,.1),(e,t,n,r,i)=>{e.bronce(t,n-12,r,i,.09),e.arco(t,n,r,i,.05)})],bb=e=>440*2**((e-69)/12),xb=Math.random,Sb=2.2,Cb=e({ambiente:()=>_8,deslizar:()=>S8,despertar:()=>d8,dormir:()=>h8,seguir:()=>g8,sonar:()=>E8,suena:()=>f8,temaActual:()=>p8,volumen:()=>m8}),wb,Tb,Eb,e8,t8,n8,r8,i8,a8,o8,s8,c8={musica:!0,efectos:!0},l8=e=>440*2**((e-69)/12),u8=Math.random;function d8(){if(wb){wb.state!==`running`&&wb.resume().catch(()=>{});return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;wb=new e,Tb=wb.createDynamicsCompressor(),Tb.threshold.value=-14,Tb.ratio.value=5,Tb.connect(wb.destination),Eb=wb.createGain(),e8=wb.createGain(),Eb.connect(Tb),e8.connect(Tb),t8=wb.createConvolver();let t=wb.sampleRate*2.1,n=wb.createBuffer(2,t,wb.sampleRate);for(let e=0;e<2;e++){let r=n.getChannelData(e),i=0;for(let e=0;e<t;e++)i+=(u8()*2-1-i)*(.55-.4*e/t),r[e]=i*(1-e/t)**2.6}t8.buffer=n;let r=wb.createGain();r.gain.value=.55,t8.connect(r),r.connect(Eb),o8=wb.createBuffer(1,wb.sampleRate*2,wb.sampleRate);let i=o8.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=u8()*2-1;let a=wb.createBufferSource();a.buffer=o8,a.loop=!0,r8=wb.createBiquadFilter(),r8.type=`bandpass`,r8.frequency.value=500,r8.Q.value=.7,n8=wb.createGain(),n8.gain.value=0,a.connect(r8),r8.connect(n8),n8.connect(e8),a.start(),a8=wb.createOscillator(),a8.type=`triangle`;let o=wb.createOscillator();o.type=`sine`,o.frequency.value=l8(88),a8.frequency.value=l8(76),i8=wb.createGain(),i8.gain.value=0,a8.connect(i8),o.connect(i8),i8.connect(e8),i8.connect(t8),a8.start(),o.start(),s8=function(e,t,n){let r=function(e){let t=e.sampleRate,n=e.createBuffer(1,t*2,t);{let e=n.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=xb()*2-1}let r=(t,n,r,i)=>{let a=n;if(i&&e.createStereoPanner&&(a=e.createStereoPanner(),a.pan.value=i,n.connect(a)),a.connect(t.s),r){let n=e.createGain();n.gain.value=r,a.connect(n).connect(t.e)}};function i(t,n,i,a,o,{tipo:s=`sine`,a:c=.004,corte:l=0,corte2:u=0,eco:d=.3,pan:f=0,f2:p=0,tf:m=a,sost:h=!1,vib:g=0}={}){let _=e.createGain(),v=h?a+.14:a,y=Array.isArray(n)?n:[[n,1,0]];_.gain.value=0,_.gain.setValueAtTime(0,i),_.gain.linearRampToValueAtTime(o,i+c),h?(_.gain.setValueAtTime(o,i+Math.max(c,a-.03)),_.gain.linearRampToValueAtTime(0,i+Math.max(c,a-.03)+.15)):_.gain.exponentialRampToValueAtTime(1e-4,i+a);let b=null,x=_;if(g){let t=e.createOscillator();b=e.createGain(),t.frequency.value=5.3,b.gain.setValueAtTime(0,i),b.gain.linearRampToValueAtTime(g,i+Math.min(.45,a*.6)),t.connect(b),t.start(i),t.stop(i+v+.05)}l&&(x=e.createBiquadFilter(),x.type=`lowpass`,x.frequency.setValueAtTime(l,i),u&&x.frequency.exponentialRampToValueAtTime(u,i+Math.min(a,.4)),x.connect(_));for(let[t,n,r]of y){let a=e.createOscillator();if(a.type=s,a.frequency.setValueAtTime(t,i),a.detune.value=r,p&&a.frequency.exponentialRampToValueAtTime(p,i+m),b?.connect(a.detune),n===1)a.connect(x);else{let t=e.createGain();t.gain.value=n,a.connect(t).connect(x)}a.start(i),a.stop(i+v+.05)}r(t,_,d,f)}function a(t,i,a,o,s,{f2:c=o,q:l=.8,tipo:u=`bandpass`,eco:d=0,pan:f=0,a:p=0}={}){let m=e.createBufferSource(),h=e.createBiquadFilter(),g=e.createGain();m.buffer=n,m.loop=!0,h.type=u,h.Q.value=l,h.frequency.setValueAtTime(o,i),c!==o&&h.frequency.exponentialRampToValueAtTime(c,i+a),p?(g.gain.value=0,g.gain.setValueAtTime(0,i),g.gain.linearRampToValueAtTime(s,i+p)):(g.gain.value=0,g.gain.setValueAtTime(s,i)),g.gain.exponentialRampToValueAtTime(1e-4,i+a),m.connect(h).connect(g),r(t,g,d,f),m.start(i,xb()*1.5),m.stop(i+a+.02)}let o=new Map;return{osc:i,soplo:a,cuerda:function(n,i,a,s,{brillo:c=.5,d:l=1.8,eco:u=.3,pan:d=0,sube:f=0,corte:p=0}={}){let{b:m,k:h}=function(n,r){let i=n+`/`+r;if(o.has(i))return o.get(i);let a=bb(n),s=Math.max(2,Math.floor(t/a-.5)),c=Math.floor(t*1.9),l=e.createBuffer(1,c,t),u=l.getChannelData(0),d=.9965-Math.max(0,n-60)*4e-5,f=0;for(let e=0;e<s;e++)f+=(xb()*2-1-f)*r,u[e]=f;let p=0,m=0;for(let e=0;e<s;e++)m+=u[e]/s;for(let e=0;e<s;e++)u[e]-=m,p=Math.max(p,Math.abs(u[e]));for(let e=0;e<s;e++)u[e]/=p;for(let e=s;e<c;e++)u[e]=d*.5*(u[e-s]+(e>s?u[e-s-1]:0));for(let e=0;e<c;e++)u[e]*=Math.min(1,(c-e)/(t*.2));let h={b:l,k:a/(t/(s+.5))};return o.set(i,h),h}(i,c),g=e.createBufferSource(),_=e.createGain();g.buffer=m,f?(g.playbackRate.setValueAtTime(h*2**(-f/12),a),g.playbackRate.linearRampToValueAtTime(h,a+.07)):g.playbackRate.value=h,_.gain.value=0,_.gain.setValueAtTime(s,a),_.gain.setValueAtTime(s,a+l*.7),_.gain.linearRampToValueAtTime(0,a+l);let v=g;if(p){let t=e.createBiquadFilter();t.type=`lowpass`,t.frequency.value=p,v=g.connect(t)}v.connect(_),r(n,_,u,d),g.start(a),g.stop(a+l+.02)},flauta(e,t,n,r,o,s={}){let c=bb(t);i(e,c,n,r,o,{a:.05,sost:!0,vib:14,eco:.55,...s}),i(e,c*2,n,r,o*.16,{a:.07,sost:!0,vib:14,eco:.4,...s}),a(e,n,Math.min(.3,r),c*2,o*.5,{q:3,a:.02,eco:.3})},silbido(e,t,n,r,o,s={}){let c=bb(t);i(e,c*.94,n,r,o,{f2:c,tf:.07,a:.03,sost:!0,vib:28,eco:.7,...s}),a(e,n,Math.min(.5,r),c,o*.5,{q:9,a:.03,eco:.5})},arco(e,t,n,r,a,o={}){let s=bb(t);i(e,[[s,1,-5],[s,1,6]],n,r,a*.5,{tipo:`sawtooth`,a:.06,sost:!0,vib:16,corte:1500+s,eco:.5,...o})},bronce(e,t,n,r,a,o={}){let s=bb(t);i(e,[[s,1,-7],[s,1,7]],n,r,a*.55,{tipo:`sawtooth`,a:.04,sost:!0,vib:8,corte:420,corte2:1500,eco:.5,...o}),i(e,s/2,n,r,a*.5,{tipo:`triangle`,sost:!0,a:.05,eco:.3})},guia(e,t,n,r,a,o={}){let s=bb(t);i(e,[[s,1,-9],[s,1,9]],n,r,a*.42,{tipo:`sawtooth`,a:.015,sost:!0,vib:12,corte:3200,corte2:1700,eco:.55,...o}),i(e,s,n,r,a*.3,{tipo:`square`,a:.015,sost:!0,vib:12,corte:1800,eco:.4})},campana(e,t,n,r,a={}){let o=bb(t);i(e,o,n,2.6,r,{eco:.9,...a}),i(e,o*2.756,n,1.1,r*.28,{eco:.7,...a}),i(e,o*5.404,n,.35,r*.12,{eco:.5,...a})},cajita(e,t,n,r,a={}){let o=bb(t);i(e,o,n,1.3,r,{eco:.6,...a}),i(e,o*3.01,n,.3,r*.25,{eco:.3,...a})},marimba(e,t,n,r,a={}){let o=bb(t);i(e,o,n,.55,r,{eco:.3,...a}),i(e,o*3.95,n,.09,r*.3,{eco:.1,...a})},vibra(e,t,n,r,a={}){let o=bb(t);i(e,[[o,1,-4],[o,1,5]],n,1.5,r*.62,{eco:.5,...a}),i(e,o*4,n,.16,r*.2,{eco:.2,...a})},tambor(e,t,n,r,a={}){let o=bb(t);i(e,o*1.02,n,.85,r*.8,{f2:o,tf:.06,eco:.35,...a}),i(e,o*2.005,n,.5,r*.42,{eco:.3,...a}),i(e,o*3.01,n,.22,r*.26,{eco:.2,...a}),i(e,o*4.1,n,.07,r*.15,{eco:0,...a})},piano(t,n,i,a,{d:o=1.2,...s}={}){let c=bb(n),l=e.createOscillator(),u=e.createOscillator(),d=e.createGain(),f=e.createGain();l.frequency.value=c,u.frequency.value=c,d.gain.setValueAtTime(c*1.5,i),d.gain.exponentialRampToValueAtTime(c*.08,i+o*.7),u.connect(d).connect(l.frequency),f.gain.value=0,f.gain.setValueAtTime(0,i),f.gain.linearRampToValueAtTime(a,i+.005),f.gain.exponentialRampToValueAtTime(1e-4,i+o),l.connect(f),r(t,f,s.eco??.3,s.pan??0);for(let e of[l,u])e.start(i),e.stop(i+o+.03)},bajo(e,t,n,r,a,o={}){i(e,bb(t),n,r,a,{tipo:`triangle`,a:.008,corte:620,eco:.04,...o}),i(e,bb(t),n,r*.8,a*.5,{a:.008,eco:0})},bajoS(e,t,n,r,a){i(e,bb(t),n,r,a,{tipo:`sawtooth`,corte:1100,corte2:240,eco:0}),i(e,bb(t),n,r,a*.6,{eco:0})},colchon(e,t,n,r,a,o={}){for(let s of[-1,1])i(e,t.map(e=>[bb(e),1,6*s]),n,r,a,{tipo:`sawtooth`,a:Math.min(1.1,r*.3),corte:700,sost:!0,eco:.5,pan:.35*s,...o})},bombo(e,t,n,r=120){i(e,r,t,.3,n,{f2:42,tf:.1,a:.002,eco:0})},parche(e,t,n,r=95,o=.5){i(e,r,t,o,n,{f2:r*.55,tf:.18,a:.002,eco:.3}),a(e,t,.06,900,n*.35,{eco:.1})},conga(e,t,n,r=220){i(e,r*1.12,t,.22,n,{f2:r,tf:.04,a:.002,eco:.15}),a(e,t,.025,2200,n*.4)},tek(e,t,n){a(e,t,.06,4200,n,{q:1.6,eco:.2}),i(e,540,t,.05,n*.4,{eco:.1})},redo(e,t,n,r=.25){a(e,t,.17,2300,n,{f2:1300,eco:r}),i(e,205,t,.1,n*.7,{f2:140,eco:0})},palma(e,t,n){for(let r of[0,.011,.022])a(e,t+r,.1,1500,n,{q:1.4,eco:.3})},plato(e,t,n,r=.04){a(e,t,r,8200,n,{tipo:`highpass`})},maraca(e,t,n){a(e,t,.07,6300,n,{a:.018,q:1.2})},toc(e,t,n,r=880){i(e,r,t,.06,n,{f2:r*.86,a:.001,eco:.2}),i(e,r*2.4,t,.025,n*.4,{eco:.1})},chapa(e,t,n){i(e,[[640,1,0],[947,.68,0],[1414,.45,0]],t,.35,n,{tipo:`square`,corte:4200,eco:.5})}}}(e),i=[],a=0,o=(r,i,a)=>{let o=e.createGain(),s=e.createGain(),c=yb[r].vol;for(let e of[o,s])e.gain.setValueAtTime(0,i),e.gain.linearRampToValueAtTime(c,i+a);return o.connect(t),s.connect(n),{i:r,s:o,e:s,paso:0,prox:i+.05,hasta:1/0}},s=(e,t)=>{e.hasta=t+Sb;for(let n of[e.s,e.e])n.gain.cancelScheduledValues(t),n.gain.setValueAtTime(n.gain.value,t),n.gain.linearRampToValueAtTime(0,t+Sb)};function c(e,t){let n=yb[e.i],i=n.ancho*2,o=e.paso++,s=o%i,c=Math.floor(o/i)%16,l=n.ac[c];if(n.tocar(r,e,s,t,l,a,c),s%2)return;let u=(c<8?n.A:n.B).s[(c<8?c:(c-8)%4)*n.ancho+s/2];u&&(c<12?n.canta:n.bis)(r,e,u.n,t,u.d*2*n.s16)}return{set fuerza(e){a=e},get suena(){return i.at(-1)?.i},get pistas(){return i.length},poner(t,n=e.currentTime){let r=i.at(-1);if(r?.i!==t){for(let e of i)e.hasta===1/0&&s(e,n);i.push(o(t,n,r?Sb:.6))}},avanzar(t,n=e.currentTime){i=i.filter(e=>n<e.hasta+3||(e.s.disconnect(),e.e.disconnect(),!1));for(let e of i)for(e.prox<n-.1&&(e.prox=n+.05);e.prox<t&&e.prox<e.hasta;)c(e,e.prox),e.prox+=yb[e.i].s16}}}(wb,Eb,t8),setInterval(()=>{wb.state===`running`&&c8.musica&&s8.avanzar(wb.currentTime+.25)},60),m8()}var f8=()=>wb?.state===`running`,p8=()=>s8?.suena;function m8(e){Object.assign(c8,e),wb&&(Eb.gain.setTargetAtTime(c8.musica?.46:0,wb.currentTime,.2),e8.gain.setTargetAtTime(c8.efectos?.8:0,wb.currentTime,.05))}var h8=()=>wb?.suspend(),g8=()=>wb?.resume();function _8(e,t){f8()&&(s8.fuerza=t,s8.poner(e))}function v8(e,t,n,r,{tipo:i=`sine`,a=.005,corte:o=0,eco:s=.6,pan:c=0,dest:l=Eb}={}){let u=wb.createOscillator(),d=wb.createGain();u.type=i,u.frequency.value=e,d.gain.value=0,d.gain.setValueAtTime(0,t),d.gain.linearRampToValueAtTime(r,t+a),d.gain.exponentialRampToValueAtTime(1e-4,t+n);let f=u;if(o){let e=wb.createBiquadFilter();e.type=`lowpass`,e.frequency.value=o,u.connect(e),f=e}f.connect(d);let p=d;if(wb.createStereoPanner&&(p=wb.createStereoPanner(),p.pan.value=c,d.connect(p)),p.connect(l),s){let e=wb.createGain();e.gain.value=s,p.connect(e),e.connect(t8)}return u.start(t),u.stop(t+n+.05),u}function y8(e,t,n,r,i=e8,a=n,o=.8){let s=wb.createBufferSource(),c=wb.createBiquadFilter(),l=wb.createGain();s.buffer=o8,c.type=`bandpass`,c.frequency.setValueAtTime(n,e),c.frequency.exponentialRampToValueAtTime(a,e+t),c.Q.value=o,l.gain.value=0,l.gain.setValueAtTime(r,e),l.gain.exponentialRampToValueAtTime(1e-4,e+t),s.connect(c),c.connect(l),l.connect(i),s.start(e,u8()),s.stop(e+t)}var b8=0,x8=``;function S8(e,t,n){if(!wb)return;let r=wb.currentTime,i=`${!!e}${!!t}${!!n}`;i===x8&&(!e||r-b8<.1)||(x8=i,b8=r,n8.gain.setTargetAtTime(e?t&&!n?.055+e*.0035:.022+e*.0018:0,r,.06),r8.frequency.setTargetAtTime(t&&!n?900+e*75:320+e*22,r,.08),i8.gain.setTargetAtTime(n?.035:0,r,.05),a8.frequency.setTargetAtTime(l8(76)*(1+e*.002),r,.1))}var C8=0,w8=0,T8=[0,2,4,7,9,12,14,16,19,21,24],E8=(e,t=0)=>{if(!wb||!c8.efectos)return;let n=wb.currentTime,r={dest:e8};({chispa(){C8=n-w8<.7?Math.min(10,C8+1):0,w8=n,v8(l8(76+T8[C8]),n,.35,.11,{...r,eco:.3}),v8(l8(88+T8[C8]),n,.18,.05,{...r,eco:.2})},salto(){y8(n,.22,500,.28,e8,1900),v8(260,n,.16,.06,{...r,eco:0}).frequency.exponentialRampToValueAtTime(520,n+.13)},giro(){y8(n,.26,700,.22,e8,2600,1.6),v8(l8(79+T8[Math.min(8,t*2)]),n,.3,.07,{...r,eco:.4})},aterriza(){y8(n,.24,900,Math.min(.5,.12+t*.025),e8,220),v8(130,n,.16,Math.min(.35,.08+t*.02),{...r,eco:0}).frequency.exponentialRampToValueAtTime(52,n+.12)},perfecto(){[0,4,7].forEach((e,t)=>v8(l8(81+e),n+t*.05,.5,.07,{...r,eco:.5}))},combo(){for(let e=0;e<Math.min(7,2+t);e++)v8(l8(74+T8[e]),n+e*.055,.55,.08,{...r,eco:.6,tipo:`triangle`})},farol(){v8(300,n,.4,.2,{...r,eco:.4}).frequency.exponentialRampToValueAtTime(840,n+.16),v8(l8(83),n+.05,.6,.08,{...r,eco:.7})},cinta(){[0,5,9,12].forEach((e,t)=>v8(l8(76+e),n+t*.035,.5,.06,{...r,eco:.7}))},manta(){let e=v8(82,n,2.4,.2,{...r,a:.3,eco:.9});e.frequency.linearRampToValueAtTime(123,n+.9),e.frequency.linearRampToValueAtTime(92,n+2.2),v8(165,n+.1,2,.07,{...r,a:.3,eco:1}).frequency.linearRampToValueAtTime(247,n+.9)},racha(){T8.slice(0,9).forEach((e,t)=>v8(l8(69+e),n+t*.045,1,.08,{...r,eco:.9,tipo:`triangle`})),y8(n,.8,400,.3,e8,5200)},rompe(){y8(n,.3,3200,.45,e8,700);for(let e=0;e<7;e++)v8(1500+u8()*3200,n+u8()*.14,.3,.05,{...r,eco:.4})},objeto(){[0,7,12,16].forEach((e,t)=>v8(l8(72+e),n+t*.06,.6,.09,{...r,eco:.5}))},salva(){[12,7,14].forEach((e,t)=>v8(l8(72+e),n+t*.08,.6,.1,{...r,eco:.6})),y8(n,.3,1800,.3,e8,500)},corriente(){y8(n,1.1,300,.4,e8,1500,1.2)},caida(){y8(n,.5,700,.5,e8,120),[12,8,5,0].forEach((e,t)=>v8(l8(57+e),n+t*.13,.9,.1,{...r,eco:.7,tipo:`triangle`}))},toque(){v8(l8(84),n,.12,.06,{...r,eco:.15})},compra(){[0,4,7,12].forEach((e,t)=>v8(l8(76+e),n+t*.07,.6,.1,{...r,eco:.5}))},no(){v8(l8(58),n,.2,.1,{...r,tipo:`triangle`,eco:0}),v8(l8(57),n+.1,.25,.1,{...r,tipo:`triangle`,eco:0})},lista(){v8(l8(79),n,.22,.09,{...r,eco:.3,tipo:`triangle`}),v8(l8(86),n+.09,.5,.1,{...r,eco:.6,tipo:`triangle`})},gasta(){v8(l8(67),n,.3,.08,{...r,eco:.2,tipo:`triangle`,corte:900}).frequency.exponentialRampToValueAtTime(l8(60),n+.22)},tic(){v8(l8(91),n,.06,.07,{...r,eco:.05})},abre(){y8(n,.16,900,.16,e8,400)},paso(){y8(n,.75,380,.3,e8,2400,.9)},meta(){[0,7,12].forEach((e,t)=>v8(l8(74+e),n+t*.09,.7,.1,{...r,eco:.6,tipo:`triangle`}))},record(){[0,4,7,12,11,12].forEach((e,t)=>v8(l8(74+e),n+t*.1,.8,.1,{...r,eco:.7,tipo:`triangle`}))},nivel(){[0,4,7,12,16,19,24].forEach((e,t)=>v8(l8(69+e),n+t*.08,1.4,.1,{...r,eco:.9,tipo:`triangle`}))},tension(){y8(n,1.3,180,.5,e8,6e3,1),v8(110,n,1.3,.12,{...r,a:1,eco:.4,tipo:`sawtooth`,corte:900}).frequency.exponentialRampToValueAtTime(880,n+1.25)},trueno(){y8(n+.5,2.6,130,.8,e8,50,.5)}})[e]?.()},ex=`stroke="#fff" stroke-width="5.500" stroke-linejoin="round" stroke-linecap="round" paint-order="stroke"`,tx=(e,t,n=3)=>`<path d="${e}" fill="none" stroke="${t}" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round"/>`,nx=(e,t,n=``)=>`<path d="${e}" fill="${t}" ${n}/>`,rx={estrella:nx(`M24 3c2.400 13.600 7.400 18.600 21 21-13.600 2.400-18.600 7.400-21 21-2.400-13.600-7.400-18.600-21-21C16.600 21.600 21.600 16.600 24 3z`,`#ffb64f`,`stroke="#fff" stroke-width="4" stroke-linejoin="round" paint-order="stroke"`)+nx(`M24 3c2.400 13.600 7.400 18.600 21 21-7 1.200-11.700 3.200-14.800 6.200C27 24 22 20 13.800 17.800 19.600 15 22.600 11 24 3z`,`#ffdf8a`)+nx(`M24 15c1 5.800 3.200 8 9 9-5.800 1-8 3.200-9 9-1-5.800-3.200-8-9-9 5.800-1 8-3.200 9-9z`,`#fff8df`),iman:nx(`M8 7h10v17a6 6 0 0 0 12 0V7h10v17a16 16 0 0 1-32 0z`,`#f0445f`,ex)+nx(`M8 7h10v8H8zM30 7h10v8H30z`,`#e9eef6`)+nx(`M34 24c0 6-4 10.800-10 11.500V40a16 16 0 0 0 16-16v-9h-6z`,`#c92c4d`)+tx(`M12.500 20v4.500`,`#ffb3c0`),pluma:nx(`M40 6C24 6 11 15 10 31l-3 9c-.6 2 2 3 3 1.200l4-7.200c15 1 25-11 26-28z`,`#4db8f5`,ex)+nx(`M40 6c-1 17-11 29-26 28C22 29 33 18 40 6z`,`#2c8fe0`)+tx(`M12 34C17 25 24 18 32 13`,`#fff`,2.5)+tx(`M22 23.500l-1-6M27 19l7 .5`,`#fff`,2),burbuja:`<circle cx="24" cy="24" r="17.500" fill="#4fd8cf" ${ex}/>`+nx(`M41 20a17.500 17.500 0 1 1-31 14.700C22 39 36 33 41 20z`,`#1fb3b8`)+tx(`M13.500 21c1-4 3.500-6.500 7.500-7.500`,`#fff`,4)+`<circle cx="33" cy="32" r="2.600" fill="#c9fff6"/>`,racha:nx(`M27 4 10 26.500c-.8 1.100 0 2.500 1.300 2.500H20l-3.500 14c-.4 1.700 1.700 2.700 2.800 1.400L38 21.500c.9-1.100.1-2.700-1.300-2.700H28L30.500 6c.3-1.900-2.300-3.500-3.500-2z`,`#ffc62e`,ex)+nx(`M38 21.500 19.300 44.400c-1.100 1.300-3.200.3-2.800-1.400L20 29h5l9-10.200h2.700c1.400 0 2.200 1.600 1.300 2.700z`,`#ff9a1f`)+tx(`M23.500 14.500l-6 8`,`#fff3b8`,2.5),tabla:nx(`M5 13c1-3 4-4 6-2l7 9 12 12 9 6c3 2 2 5-1 6-4 1-8-1-12-5L11 25C6 20 4 17 5 13z`,`#33b9e8`,ex)+nx(`M5 13c1-3 4-4 6-2l7 9 12 12 9 6c1.500 1 2 2.200 1.600 3.400C35 41 31 38 26 33L14 21C10 17 7 15 5 13z`,`#8fe4fb`)+nx(`M16 17l5 5.300-5.500 6-5-5z`,`#ffd34d`)+nx(`M28 29.500l5 4.500-5 6-5-4.500z`,`#ffd34d`),bandera:nx(`M13 7v35`,`none`,`stroke="#fff" stroke-width="9" stroke-linecap="round"`)+nx(`M13 8c8-4 14 4 25 0-3 5-3 10 0 15-11 4-17-4-25 0z`,`#ff7a4d`,ex)+nx(`M13 17c8-4 14 4 23.500 1 .3 1.700.8 3.300 1.500 5-11 4-17-4-25 0z`,`#e4532c`)+tx(`M13 7v35`,`#5f6f8c`,4),vuelta:nx(`M24 41C12 32 6.500 26 6.500 18.500 6.500 8 19 5.500 24 14.500 29 5.500 41.500 8 41.500 18.500 41.500 26 36 32 24 41z`,`#ff5d8f`,ex)+nx(`M24 41c12-9 17.500-15 17.500-22.500 0-2.400-.6-4.300-1.700-5.900C40 25 30 33 18.500 36.700c1.700 1.400 3.500 2.800 5.500 4.300z`,`#dd3a70`)+tx(`M12.500 19c0-3 1.500-5 4-5.500`,`#ffd0df`,3.5),embiste:nx(`M24 4l5 8 9-3-1 9.500 8 5.500-8 5.500 1 9.500-9-3-5 8-5-8-9 3 1-9.500L3 24l8-5.500L10 9l9 3z`,`#ff8a3c`,ex)+`<circle cx="24" cy="24" r="8.500" fill="#ffe27a"/><circle cx="24" cy="24" r="4" fill="#fff"/>`,doble:nx(`M24 5 39 19c1.500 1.500.4 4-1.700 4H10.700C8.600 23 7.500 20.500 9 19z`,`#8e74ff`,ex)+nx(`M24 23 39 37c1.500 1.500.4 4-1.700 4H10.700C8.600 41 7.500 38.500 9 37z`,`#5fc6f5`,ex)+tx(`M24 11.500l-6 5.800`,`#d9ceff`)+tx(`M24 29.500l-6 5.800`,`#d4f2ff`),farol:nx(`M24 6v36`,`none`,`stroke="#fff" stroke-width="9" stroke-linecap="round"`)+nx(`M24 10c11 0 16 6 16 13S35 37 24 37 8 30 8 23s5-13 16-13z`,`#ff6a5c`,ex)+nx(`M24 10c5 0 7 6 7 13s-2 14-7 14-7-7-7-14 2-13 7-13z`,`#ff9478`)+nx(`M17 7h14v4.500H17zM17 35.500h14V40H17z`,`#ffcf4d`)+tx(`M24 40v4`,`#ffcf4d`,3),luna:nx(`M29 6a18.500 18.500 0 1 0 13 25C28 34 20 20 29 6z`,`#ffd35c`,ex)+nx(`M42 31a18.500 18.500 0 0 1-32.500 3.500C20 40 31 38 36.500 31.400c1.700.200 3.600.100 5.500-.4z`,`#ffa93a`),calma:nx(`M12 37a9 9 0 0 1-1-17.900 12.500 12.500 0 0 1 24-1.600A10 10 0 0 1 35 37z`,`#7fc4ff`,ex)+nx(`M44.400 28.500A10 10 0 0 1 35 37H12a9 9 0 0 1-8.500-6c12 4 30 3 40.900-2.500z`,`#4f9ff0`)+tx(`M17 26.500c1 1.600 3 1.600 4 0M27 26.500c1 1.600 3 1.600 4 0`,`#1f4f94`,2.4),giro:nx(`M24 6a18 18 0 1 1-17.400 13.400`,`none`,`stroke="#fff" stroke-width="12" stroke-linecap="round"`)+tx(`M24 6a18 18 0 1 1-17.400 13.400`,`#2fc7a4`,6.5)+nx(`M27 .8v11L17 6.300z`,`#2fc7a4`,ex),rueda:`<circle cx="25" cy="25" r="16.500" fill="#b98a78" ${ex}/>`+nx(`M41 21A16.500 16.500 0 0 1 11.500 34.500C23 37 35 32 41 21z`,`#8f6458`)+tx(`M17 20l5-4 6 3M30 26l-4 5`,`#e6c3b2`,3)+tx(`M4 14h7M3 21h4`,`#8f6458`,3.5),erizo:nx(`M24 3l4 9 8-5-1 9.500 9.500 1-6 7 6 6-9.500 1.500 1 9.500-8-4.500L24 45l-4-8-8 4.500 1-9.500L3.500 30l6-6-6-7 9.500-1L12 7l8 5z`,`#ff5468`,ex)+`<circle cx="24" cy="24" r="10.500" fill="#5b3576"/>`+tx(`M18.500 20.500l4 2M29.500 20.500l-4 2`,`#fff`,2.6)+`<circle cx="20.500" cy="26" r="1.900" fill="#fff"/><circle cx="27.500" cy="26" r="1.900" fill="#fff"/>`};rx.chispa=rx.estrella;var ix=e=>`<svg class="il" viewBox="0 0 48 48" aria-hidden="true">${rx[e]??rx.giro}</svg>`,ax=`<svg class="ch" viewBox="0 0 48 48" aria-hidden="true">`+rx.estrella+`</svg>`,ox={dist:`tabla`,chispas:`estrella`,chispasT:`estrella`,puntos:`bandera`,faroles:`farol`,farolesT:`farol`,abismos:`doble`,rotas:`embiste`,mantas:`pluma`,corrientes:`pluma`,objetos:`iman`,noche:`luna`,perfectos:`burbuja`,rachas:`racha`,combo:`racha`,cintas:`tabla`,cintaM:`tabla`},sx=e=>ox[e]??`giro`,Q=e=>document.getElementById(e),cx=e=>Math.round(e).toLocaleString(`es-AR`),lx=e=>`<svg viewBox="0 0 24 24" class="ico" aria-hidden="true"><use href="#i-${e}"/></svg>`,ux={};function dx(e,t,n,r=[],i=null){e.innerHTML=t.length?t.map((e,t)=>{let a=Math.min(n[t],e.meta),o=a>=e.meta,s=t=>Math.min(100,t/e.meta*100);return`<li class="${o?`ok`:``} ${r.includes(t)?`nueva`:``}"><span class="cir">${ix(sx(e.tipo))}<em>${lx(`listo`)}</em></span><span>${e.texto}</span><small>${o?`Listo`:`${cx(a)} / ${cx(e.meta)}`}</small><span class="av"><i style="width:${s(i?Math.min(i[t],e.meta):a)}%" data-w="${s(a)}"></i></span></li>`}).join(``):`<li class="ok"><span class="cir">`+ix(`bandera`)+`<em>`+lx(`listo`)+`</em></span><span>Cumpliste todas las metas. La montaña es tuya.</span></li>`,i&&requestAnimationFrame(()=>requestAnimationFrame(()=>e.querySelectorAll(`.av i`).forEach(e=>{e.style.width=e.dataset.w+`%`})))}function fx(){{let e=j.find(e=>e.id===m.personaje),t=u(m.nivel),n=Q(`avatar`);n.style.cssText=`--a:${e.color2};--b:${e.pluma};--k:${t.length?t.filter((e,t)=>m.metas[t]>=e.meta).length/t.length:1}`,Q(`mi-foto`).src=ux[e.id]??``}Q(`nv-txt`).textContent=m.nivel>l?`Todo cumplido`:`Nivel ${m.nivel}`,Q(`plata`).textContent=cx(m.chispas),Q(`record`).textContent=m.record?`Récord ${cx(m.record)}`:``,document.querySelector(`[data-ir=personajes]`).classList.toggle(`punto`,j.some(e=>!m.mios.includes(e.id)&&m.nivel>=e.nivel)),document.querySelector(`[data-ir=taller]`).classList.toggle(`punto`,ie.some(e=>e.precios[_(e.id)]<=m.chispas)),dx(Q(`metas-inicio`),u(m.nivel),m.metas)}var px={iman:[`#ff8fb0`,`#e2557f`],pluma:[`#7fd0ff`,`#4a8fe8`],burbuja:[`#6fe6d0`,`#1fae9c`],racha:[`#c9a4ff`,`#7f7be8`],tabla:[`#ffc98a`,`#ef8a5c`],vuelta:[`#ff9ad0`,`#d85aa0`]},mx=e=>e.toLocaleString(`es-AR`);function hx(e){Q(`p-nombre`).innerHTML=`${e.nombre}<small>${e.lema}</small>`,Q(`p-texto`).textContent=e.texto,Q(`p-barras`).innerHTML=[`Velocidad`,`Giro`,`Salto`].map((t,n)=>`<div><dt>${t}</dt><dd role="img" aria-label="${e.barras[n]} de 5">${Array.from({length:5},(t,r)=>`<i class="${r<e.barras[n]?`si`:``}"></i>`).join(``)}</dd></div>`).join(``);let t=Q(`p-accion`),n=m.mios.includes(e.id),r=m.nivel>=e.nivel;t.setAttribute(`aria-disabled`,!n&&!r&&m.chispas<e.precio),t.innerHTML=n?m.personaje===e.id?`Jugar con ${e.nombre}`:`Elegir a ${e.nombre}`:r?`Sumar gratis`:m.chispas>=e.precio?`Sumar por ${ax}${cx(e.precio)}`:`Nivel ${e.nivel} o ${ax}${cx(e.precio)}`,document.querySelectorAll(`#retratos button`).forEach(t=>{let n=j.find(e=>e.id===t.dataset.id),r=m.mios.includes(n.id);t.setAttribute(`aria-pressed`,n.id===e.id),t.classList.toggle(`cerrado`,!r),t.querySelector(`.ico`).style.display=r?`none`:``,t.setAttribute(`aria-label`,n.nombre+(r?``:`, todavía no lo tenés`))})}var gx=Math.PI*2,_x={iman:`Imán`,pluma:`Pluma`,burbuja:`Burbuja`},vx=matchMedia(`(prefers-reduced-motion: reduce)`),yx=function(e){let t=new f0({canvas:e,antialias:!1,preserveDrawingBuffer:!1,powerPreference:`high-performance`});t.outputColorSpace=_r,t.toneMapping=0,t.autoClear=!1;let n=e=>({value:e}),r={...function(){let e={};for(let t of p0)e[t]={value:new G};return e.sueloL={value:[0,1,2].map(()=>new G)},e.sueloS={value:[0,1,2].map(()=>new G)},e.noche={value:0},e}(),uT:n(0),uSol:n(new U),uLuna:n(0),uTor:n(0),uLuzDir:n(new W(.5,.7,.4)),uSombra:n(new W),uFaro:n(new na),tGrano:n((e=>w4(e,512,`void main(){ vec2 w = v + (vec2(fp(v,vec2(5.)),fp(v+.37,vec2(5.)))-.5)*.05;
  float pin = vp(w*vec2(9.,70.),vec2(9.,70.))*.5 + vp(w*vec2(21.,150.),vec2(21.,150.))*.3 + vp(w*vec2(5.,34.),vec2(5.,34.))*.2;
  gl_FragColor = vec4(clamp((fp(v,vec2(4.))-.47)*1.7+.5,0.,1.), clamp((pin-.5)*1.5+.5,0.,1.), clamp((fp(v,vec2(40.))-.47)*1.8+.5,0.,1.), h(gl_FragCoord.xy*.913)); }`,0))(t))},i=function(){let e=2048,t=new Uint8Array(e*4),n=new bl(t,e,1),r=128/e;n.wrapS=Se,n.magFilter=n.minFilter=et,n.needsUpdate=!0;let i=null,a=0,o=t=>(Math.floor(t/r)%e+e)%e*4;return{t:n,L:128,vaciar(){t.fill(0),i=null,n.needsUpdate=!0},pisar(e,s,c,l){for((i===null||Math.abs(e-i)>6)&&(i=e,a=e+30);a<e+60;a+=r)t.fill(0,o(a),o(a)+4);if(s>0)for(let n=i;n<e;n+=r){let e=o(n);t[e]=Math.max(t[e],s*255),t[e+1]=Math.max(t[e+1],c*255),t[e+2]=(l*.5+.5)*255}i=Math.max(i,e),n.needsUpdate=!0},golpe(e,i){for(let n=-1.7;n<1.7;n+=r){let r=o(e+n),a=Math.cos(n/1.7*1.57)**.7*i;t[r]=Math.max(t[r],a*255),t[r+1]=Math.max(t[r+1],(.4+a*.6)*255),t[r+2]=t[r+2]||128}n.needsUpdate=!0}}}(),[a,o,s]=(e=>[0,1,2].map(t=>w4(e,1024,`
  float alto(vec2 p){ float res;
    if(uB < .5){ float w = fp(p,vec2(3.)); float f = 21.*p.y + 5.*p.x + (w-.5)*7. + (vp(p*11.,vec2(11.))-.5)*1.1; float t = fract(f); float o = t < .68 ? smoothstep(0.,1.,t/.68) : 1.-smoothstep(0.,1.,(t-.68)/.32); float am = .22+.78*smoothstep(.36,.6,fp(p+.31,vec2(4.))); res = o*am*.021 + fp(p+.7,vec2(5.))*.05; }
    else if(uB < 1.5){ vec2 w = p + (vec2(fp(p,vec2(8.)),fp(p+.4,vec2(8.)))-.5)*.05; res = bolas(w,3.)*.09 + bolas(w+.21,7.)*.03 + fp(p,vec2(14.))*.03; }
    else { vec2 w = p + (vec2(0.,fp(p,vec2(4.)))-.5)*.09; float s = 1.-abs(fp(w,vec2(5.,13.))*2.-1.); res = pow(s,3.)*.026 + fp(p+.3,vec2(4.))*.07 + fp(p,vec2(60.))*.0045; } return res; }
  void main(){ float e = 1./1024.; float a = alto(v), x = alto(v+vec2(e,0.)), y = alto(v+vec2(0.,e)); vec2 g = vec2(x-a,y-a)/e; gl_FragColor = vec4(clamp(g*.33+.5,0.,1.), clamp(a*9.,0.,1.), smoothstep(.42,.62,fp(v+.13,vec2(6.)))); }`,t)))(t);Object.assign(r,{tRel0:n(a),tRel1:n(o),tRel2:n(s),tSurco:n(i.t)});let c=new yo,l=new vf(26,1,1,900),u=function(e,t){let n=e=>({value:e}),r={...t,uCam:n(0),uVert:n(0),uMez:n(0),uAgua:n(-.03),uRayo:n(0),uFondoY:n(0),uFino:n(1),uPA:n(null),uPB:n(null),uPeso:n(new W(1)),uAurora:n(0),uArco:n(0),uLuces:n(0),tNube:n(function(e){let t=new ia(o2?1024:2048,o2?512:1024,{wrapS:Se,generateMipmaps:!0,minFilter:tt,depthBuffer:!1}),n=new pd({depthTest:!1,vertexShader:`varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`varying vec2 v;${s2}
  float per(vec2 p, float f){ vec2 q = p*f; float w = 4.*f; vec2 i = floor(q), k = fract(q); k = k*k*(3.-2.*k); vec2 a = vec2(mod(i.x,w), i.y), b = vec2(mod(i.x+1.,w), i.y); return mix(mix(h1(a),h1(b),k.x), mix(h1(a+vec2(0,1)),h1(b+vec2(0,1)),k.x), k.y); }
  void main(){ bool banco = v.y < .5; vec2 p = vec2(v.x*4., fract(v.y*2.)); vec2 w = p + (vec2(per(p,7.), per(p+9.,7.))-.5)*.075 + (vec2(per(p,19.), per(p+3.,19.))-.5)*.034 + (vec2(per(p,48.), per(p+5.,48.))-.5)*.014;
    float hm = 0.; vec3 n = vec3(0,0,1); float al = 0.;
    for(int i=0;i<110;i++){ float f = float(i); vec2 c; float r;
      if(banco){ c = vec2(h1(vec2(f,3.))*4., .08 + h1(vec2(f,5.))*.38); r = mix(.2,.09,c.y*1.8) * (.6 + .7*h1(vec2(f,8.))); }
      else { float k = mod(f,6.), t = h1(vec2(f,2.))*2.-1., s = .55 + .6*h1(vec2(k,7.)); c = vec2(.33 + k*.667 + t*.27*s + (h1(vec2(k,4.))-.5)*.2, .24 + h1(vec2(f,6.))*(1.-t*t)*.42*s); r = (.05 + .1*h1(vec2(f,9.)))*(1.15-.65*abs(t))*(.7+.5*s); }
      vec2 d = w - c; d.x = mod(d.x+2.,4.)-2.; float q = dot(d,d)/(r*r); if(q<1.){ float h = sqrt(1.-q)*r + c.y*.05; al = max(al, smoothstep(1.,.72,q)); float k = smoothstep(-.03,.03,h-hm); n = mix(n, vec3(d/r, sqrt(1.-q)), k); hm = max(hm,h); } }
    if(banco) al = max(al, smoothstep(.2,.1,p.y)); else al *= smoothstep(.17,.27,w.y + (per(p,11.)-.5)*.06);
    al *= smoothstep(1.,.95,p.y); gl_FragColor = vec4(n.xy*.5+.5, clamp(p.y*1.3,0.,1.), al); }`}),r=new yo;return r.add(new K(new rd(2,2),n)),e.setRenderTarget(t),e.render(r,new mf),e.setRenderTarget(null),n.dispose(),t.texture}(e)),uAsp:n(new na),tGrano:t.tGrano,tRayos:n(null),uPant:n(new U(1,1))};for(let e of[`tA0`,`tA1`,`tA2`,`tB0`,`tB1`,`tB2`])r[e]=n(null);let i=new pd({uniforms:r,depthWrite:!1,vertexShader:`uniform vec4 uAsp; varying vec2 vP; void main(){ vP = (uv - vec2(.5, uAsp.z)) * uAsp.xy; gl_Position = vec4(position.xy, 1., 1.); }`,fragmentShader:c2}),a=new K(new rd(2,2),i);a.frustumCulled=!1,a.renderOrder=100;let o=o2&&new ia(4,4,{depthBuffer:!1}),s=new yo,c=o&&new K(a.geometry,new pd({uniforms:{t:{value:o.texture}},depthWrite:!1,vertexShader:`varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 1., 1.); }`,fragmentShader:`uniform sampler2D t; varying vec2 v; void main(){ gl_FragColor = vec4(texture2D(t, v).rgb, 1.); }`}));o&&(s.add(a),c.frustumCulled=!1,c.renderOrder=100);let l={wrapS:Ce,depthBuffer:!1},u=new ia(320,200,l),d=new ia(320,200,l);r.tRayos.value=d.texture;let f=(e,t,n)=>{let r=new K(a.geometry,new pd({uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:n,fragmentShader:e}));r.frustumCulled=!1;let i=new yo;return i.add(r),i},p=new mf,m={tM:{value:u.texture},uS:n(new U)},{tRayos:h,...g}=r,_=f(l2,g,i.vertexShader),v=f(`varying vec2 vU; uniform sampler2D tM; uniform vec2 uS; void main(){ vec2 d = (uS-vU)*.86/22.; float s = 0., k = 1.; vec2 p = vU; for(int i=0;i<22;i++){ s += texture2D(tM,clamp(p,0.,1.)).r*k*step(0.,p.x)*step(p.x,1.); p += d; k *= .955; } gl_FragColor = vec4(s/13.); }`,m,`varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy,0.,1.); }`),y=M.map(()=>[]),b=new Map,x=0,S=new Set,C=Promise.resolve(),w=!0,T=()=>w?null:C=C.then(()=>new Promise(e=>{let t=setTimeout(e,120);requestAnimationFrame(()=>{clearTimeout(t),e()})})),E=e=>(e.wrapS=Se,e.anisotropy=4,e.premultiplyAlpha=!1,e),D=async(t,n)=>{let r=await wy(`l${t}${n}`),i=r.width,a=r.height;if(!S.has(t))return r.close();await T();let o=E(new bl(null,i,a));o.flipY=!1,o.magFilter=et,o.minFilter=tt,o.generateMipmaps=!0,o.source.dataReady=!1,o.needsUpdate=!0,e.initTexture(o),o.generateMipmaps=!1;let s=new U;try{for(let n=0;n<i;n+=256){let c=await Ey(r,n,0,Math.min(256,i-n),a);if(await T(),!S.has(t)){o.dispose(),c.close();return}n+256>=i&&(o.generateMipmaps=!0);let l=new ta(c);e.copyTextureToTexture(l,o,null,s.set(n,0)),c.close()}}catch(e){throw o.dispose(),e}finally{r.close()}return o},O=async(t,n)=>{if(y[t][n])return;let r;if(self.createImageBitmap)try{if(!(r=await D(t,n)))return}catch{}if(r||(r=E(new _u(await Cy(`l${t}${n}`).catch(()=>function(e,t){let n=S0();return T0=[],Ev[`${e}-${t}`](n),w0[`${e}-${t}`]=T0,n.canvas}(t,n)))),S.has(t)&&!y[t][n]&&e.initTexture(r)),y[t][n]||!S.has(t))return r.dispose();y[t][n]=r};return{malla:c||a,u:r,pintar:o&&(()=>{e.setRenderTarget(o),e.render(s,p)}),reserva:[],preparar:O,texturas:y,medir(e,t){o&&o.setSize(e=Math.ceil(e*.5),t=Math.ceil(t*.5)),r.uPant.value.set(e,t);let n=320/Math.max(e,t);for(let r of[u,d])r.setSize(Math.round(e*n),Math.round(t*n))},rayos(){let n=r.uAsp.value,i=t.uSol.value;m.uS.value.set(i.x/n.x+.5,(i.y-r.uVert.value)/n.y+n.z),e.setRenderTarget(u),e.render(_,p),e.setRenderTarget(d),e.render(v,p)},lista:e=>!!(y[e]?.[0]&&y[e][1]&&y[e][2]),pedir(e){e=[...new Set([...e,...this.reserva])],S=new Set(e);for(let t of e)b.has(t)||b.set(t,(async()=>{for(let e of[0,1,2])await O(t,e),await T()})().catch(()=>b.delete(t)));for(let e of[...b.keys()])if(!S.has(e)&&e!==x){b.delete(e);for(let t of y[e])t?.dispose();y[e]=[]}return Promise.all(e.map(e=>b.get(e))).then(()=>{w=!1})},biomas(e){let t=e.map((e,t)=>t).filter(t=>e[t]>.001),n=t[0],i=t[1]??n,a=t.length>1?e[i]:0;if(this.lista(n)||(n=this.lista(i)?i:this.lista(x)?x:n,a=0),this.lista(i)||(i=n,a=0),!this.lista(n))return;x=a>.5?i:n;for(let e=0;e<3;e++)r[`tA`+e].value=y[n][e],r[`tB`+e].value=y[i][e];r.uMez.value=a;let o=t=>e.reduce((e,n,r)=>e+n*M[r][t],0);r.uPeso.value.set(1-o(`nube`),o(`nube`),o(`nieve`)),r.uAurora.value=o(`aurora`),r.uLuces.value=o(`luces`)}}}(t,r),d=function(e){e.uBase={value:[0,1,2].map(()=>new W)},e.uPies={value:Array.from({length:6},()=>new na)};let t=new pd({uniforms:e,side:2,vertexShader:`attribute vec4 dato; varying vec3 vN, vW; varying vec4 vD; void main(){ vN = normal; vW = position; vD = dato; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`varying vec3 vN, vW; varying vec4 vD; uniform float uT, noche, uTor; uniform vec3 uBase[3], sueloL[3], sueloS[3], niebla, sol, uSombra, uLuzDir, horizonte, arriba, nubeLuz, nubeSombra; uniform vec4 uFaro, uPies[6]; uniform sampler2D tNube, tGrano, tRel0, tRel1, tRel2, tSurco;${s2}
    void main(){ vec3 n = normalize(vN); float s1 = vD.y, s2 = vD.z, s0 = 1.-s1-s2; vec3 L = sueloL[0]*s0+sueloL[1]*s1+sueloL[2]*s2, S = sueloS[0]*s0+sueloS[1]*s1+sueloS[2]*s2, mt = uBase[0]*s0+uBase[1]*s1+uBase[2]*s2; float b0 = mt.x, b1 = mt.y, b2 = mt.z; float x = vW.x, z = vW.z, arc = z + .018*z*abs(z);
      vec2 q = vec2(mod(x,4320.) + vD.w*.8, arc);
      // Relieve: el mismo horneado a tres escalas (ondas, lomos, laderas) para que nunca se note la repetición
      vec2 u1 = q/12., u2 = vec2(q.x*.8+q.y*.6, -q.x*.6+q.y*.8)/27.+.37, u3 = q/vec2(96.,64.)+.11; vec4 r1 = vec4(0.), r2 = vec4(0.), r3 = vec4(0.);
      if(b0>.003){ r1 += texture2D(tRel0,u1)*b0; r2 += texture2D(tRel0,u2)*b0; r3 += texture2D(tRel0,u3)*b0; } if(b1>.003){ r1 += texture2D(tRel1,u1)*b1; r2 += texture2D(tRel1,u2)*b1; r3 += texture2D(tRel1,u3)*b1; } if(b2>.003){ r1 += texture2D(tRel2,u1)*b2; r2 += texture2D(tRel2,u2)*b2; r3 += texture2D(tRel2,u3)*b2; }
      vec4 g1 = texture2D(tGrano, q/vec2(9.,5.)), g2 = texture2D(tGrano, q/vec2(60.,33.)+.3), g3 = texture2D(tGrano, q/2.4);
      vec2 m1 = r1.rg*2.-1., m2 = r2.rg*2.-1., m3 = r3.rg*2.-1.; vec2 rel = m1*(.26*b0+.13*b1+.11*b2) + m2*(.12*b0+.13*b1+.1*b2) + m3*(.42*b0+.26*b1+.26*b2);
      // Surco de la tabla: hundido, con reborde
      vec4 su = texture2D(tSurco, vec2(x/128., .5)); float an = .16+.5*su.g, zc = .42+(su.b*2.-1.)*.3*step(.01,su.r), k = (z - zc + (g3.b-.5)*.16)/an, hond = su.r*smoothstep(1.,.75,abs(k)), borde = su.r*smoothstep(.32,.0,abs(abs(k)-1.12)); rel.y += su.r*(smoothstep(.45,.95,k)*smoothstep(1.25,.95,k) - smoothstep(-.45,-.95,k)*smoothstep(-1.25,-.95,k))*-.9;
      vec2 ld = normalize(vec2(.62,-.78)); float raso = mix(1.25,.8,smoothstep(.35,.85,uLuzDir.y)); float d = dot(n,uLuzDir)*.5+.5; float r = -dot(rel,ld)*raso;
      float nubes = smoothstep(.40,.60, texture2D(tGrano, vec2(x*.0085+uT*.011, z*.013+uT*.004)).r); // sombra de nubes que cruza
      float luz = d*.62 + .23 + .13*b1 + .12*b2 + r*.62 + (g2.r-.5)*.26 + (g1.g-.5)*.07; luz -= (1.-nubes)*.3*(1.-uTor)*(1.-noche*.5); luz -= smoothstep(1.5,16.,z)*.2;
      float t = smoothstep(.08,.98,luz); vec3 hon = S*mix(vec3(.8), arriba*.4+.55, .5); vec3 c = mix(hon, S, smoothstep(0.,.3,t)); c = mix(c, L, smoothstep(.16,.8,t));
      c = mix(c, c*mix(vec3(1.),sol,.6)*1.05, smoothstep(.72,1.,t)*.6);
      c *= 1. - (.5-min(r1.b,.5))*.14*(1.-.4*b2); // los valles del relieve juntan sombra
      c += (g3.b-.5)*.05*smoothstep(.12,.02,length(fwidth(vW.xz)));
      c = mix(c, c*vec3(.66,.62,.74), hond*.62); c = mix(c, L*1.03, borde*.45*(1.-noche*.4));
      // Filo de la loma: sol rasante, roto por el grano
      float filo = exp(-abs(z+.1)*3.2)*(.55+.9*g1.r); c = mix(c, mix(L,sol,.55)*1.04, clamp(filo*.55,0.,1.)*(1.-noche*.55)*(.45+.55*nubes)*(1.-hond));
      // Nieve y nube dejan pasar algo de luz por el lomo
      c += sol*S*exp(-abs(z-.9)*1.1)*.16*(b1*.8+b2)*(1.-uTor*.7);
      // Granos y hielo: brillan de a ratos, y no en todos lados igual
      float px = length(fwidth(vW.xz)), vis = smoothstep(.07,.015,px); { vec2 g = q*vec2(9.,8.), i = floor(g), f = fract(g)-.5-(vec2(h1(i+3.),h1(i+9.))-.5)*.6; float a = h1(i), gui = pow(.5+.5*sin(a*400.+x*.9+uT*1.3),9.); c += mix(sol,vec3(1.),.4)*step(.9,a)*smoothstep(.17,.03,length(f))*gui*smoothstep(.3,.8,r1.a*.6+t*.5)*vis*(.42*b0+.2*b1+.85*b2)*(1.-uTor*.7)*(.35+.65*nubes); }
      c += mix(sol,horizonte,.5)*smoothstep(.62,.95,r2.a*t)*b2*.09;
      // Contacto y sombras propias
      for(int i=0;i<6;i++){ vec4 p = uPies[i]; if(p.w > 0.){ vec2 s = vec2(x-p.x, z-p.y); float bajo = smoothstep(1.5,.55,length(s*vec2(1.,1.25))/p.z); vec2 e = s - vec2(-.42,1.05)*p.z*clamp(dot(s,normalize(vec2(-.42,1.05)))/p.z,0.,2.1); float tend = smoothstep(1.,.35,length(e)/p.z)*step(-.3,s.y); c = mix(c, hon*.62, clamp(bajo*.62+tend*.4*(1.-noche*.5)*(1.-uTor*.6),0.,.8)*p.w); } }
      { vec2 s = vec2(x-uSombra.x, z-.15); float k = uSombra.z; c = mix(c, hon*.55, k*k*smoothstep(1.35,.2,length(s*vec2(.95,1.7)))*.6); float al = (1.-k)*6.; vec2 e = s-vec2(-.35,.8)*al; e -= vec2(-.38,.92)*clamp(dot(e,vec2(-.38,.92)),0.,2.6); c = mix(c, hon*.72, step(.001,k)*smoothstep(.95,.3,length(e))*.42*(1.-noche*.45)*(1.-uTor*.7)); c += uFaro.rgb*uFaro.a*exp(-dot(s,s)*.03); }
      // Paredes del abismo: capas asentadas
      float par = max(smoothstep(.02,.9,vD.w), step(.004,vD.w)*smoothstep(.75,.5,n.y)); if(par > .0){ float yy = vW.y + (g1.r-.5)*1.1; float e1 = texture2D(tGrano, vec2(x*.05+z*.03, yy*.045)).g; float capa = vn(vec2(yy*1.35, 3.))*.6 + e1*.55; vec3 w = mix(hon*.72, S*1.02, smoothstep(.3,.85,capa)); w *= 1.-smoothstep(.1,.0,abs(fract(yy*.42)-.5))*.16; c = mix(c, w, par*.92); }
      float cai = vD.x; c = mix(c, mix(niebla,S,.45), smoothstep(6.,26.,cai)*.75);
      for(int k=0;k<3;k++){ float fk = float(k); float yy = (10.5+fk*6. - cai)/9. + .5 + (g2.r-.5)*.5; vec2 u = vec2(x/(38.+fk*9.) + uT*(.006+fk*.004) + fk*.37, clamp(yy,.004,.97)*.5) + (g1.rb-.5)*vec2(.006,.012); vec4 nb = texture2D(tNube,u); nb = mix(nb, vec4(.5,.68,nb.z,1.), smoothstep(.2,.02,yy)); vec2 kn = nb.xy*2.-1.; float lz = smoothstep(.1,.9, dot(kn, normalize(vec2(.45,.9)))*.5+.5 + (yy-.5)*.25 + (g1.g-.5)*.22); vec3 cc = mix(mix(nubeSombra,S,.35), mix(nubeLuz,L,.3), lz); c = mix(c, mix(cc, niebla, .12), smoothstep(.15,.9,nb.a)*step(yy,.97)*(.5+.18*fk+.3*b1)); }
      c = mix(c, niebla, uTor*.18); gl_FragColor = vec4(c, 1.); }`}),n=new _u(document.createElement(`canvas`));n.anisotropy=4;let r=Cy(`adornos`).catch(()=>vy()).then(e=>{n.image=e,n.needsUpdate=!0}),i=`p.x += dato.x*dato.x*dato.y*(sin(uT*1.7+dato.z)*.13 + sin(uT*4.1+dato.z*2.)*.04)*(1.+uTor*2.5);`,a=new pd({uniforms:{...e,tA:{value:n}},transparent:!0,side:2,vertexShader:`attribute vec4 dato; varying vec2 vU; varying float vZ, vA; uniform float uT, uTor; void main(){ vU = uv; vZ = position.z; vA = dato.x; vec3 p = position; ${i} gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.); }`,fragmentShader:`varying vec2 vU; varying float vZ, vA; uniform sampler2D tA, tGrano; uniform float noche, uTor; uniform vec3 cercaLuz, cercaSombra, acento, niebla, sol, arriba, sueloL[3]; void main(){ vec4 g = texture2D(tGrano, vU*vec2(5.,6.)); vec4 t = texture2D(tA, vU + (g.rb-.5)*.0035); if(t.a < .04) discard; float l = clamp(t.r+(g.g-.5)*.26+(g.r-.5)*.14,0.,1.); vec3 som = cercaSombra*mix(vec3(.86),arriba+.35,.3); vec3 c = mix(som, mix(cercaLuz, sol, .22), smoothstep(.12,.92,l)); vec3 ho = acento*mix(som*.9+.1, mix(vec3(1.06),sol,.4), l); c = mix(c, ho, t.b*.95); c += acento*sol*t.b*smoothstep(.55,1.,l)*.2*(1.-noche*.6)*(1.-uTor*.6);
      c *= mix(.62,1.,smoothstep(.0,.16,vA)); c = mix(c, som*.7, smoothstep(2.,9.,vZ)*.3); c = mix(c, niebla, .03+uTor*.15); c += vec3(1.,.7,.34)*t.g*(.14+1.05*noche); gl_FragColor = vec4(c, t.a); }`}),o=new pd({uniforms:{...e,tA:{value:n}},transparent:!0,depthWrite:!1,side:2,vertexShader:`attribute vec4 dato; varying vec2 vU; varying float vK, vF; uniform float uT, uTor; void main(){ vU = uv; vK = dato.x; vF = dato.w; vec3 p = position; ${i} gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.); }`,fragmentShader:`varying vec2 vU; varying float vK, vF; uniform sampler2D tA; uniform float noche, uTor; uniform vec3 sueloSombra, arriba; void main(){ float a = vF < 0. ? smoothstep(1.,.1,length(vU*2.-1.))*.62 : texture2D(tA, vU, 1.2+2.6*vK).a*mix(.46,.12,vK)*vF*(1.-noche*.45)*(1.-uTor*.75); gl_FragColor = vec4(sueloSombra*vec3(.42,.38,.5)+arriba*.06, a); }`}),s=new uo,c=new Map,l=null;function u(e){let n=e*40,r=[];for(let e=0;e<=64;e++)r.push(n+e*40/64);for(let e of l.abismos)for(let t of[e.a,e.a+.3,e.a+.7,e.a+1.1,e.a+1.5,e.b,e.b-.3,e.b-.7,e.b-1.1,e.b-1.5])t>n&&t<n+40&&r.push(t);r.sort((e,t)=>e-t);let i=f2.length,a=new Float32Array(r.length*i*3),o=new Float32Array(a.length),s=new Float32Array(r.length*i*4),c=[],u=0,d=(e,t)=>l.altura(e)+m2(e,t)-h2(l,e);r.forEach((e,t)=>{let n=function(e){let[t,n]=te(e),r=[0,0,0];return r[t%3]+=1-n,r[(t+1)%3]+=n,r}(e),r=l.altura(e),f=l.abismoEn(e),p=h2(l,e);f2.forEach((m,h)=>{let g=u*3,_=r+m2(e,m)-p;a[g]=e,a[g+1]=_,a[g+2]=m;let v=f&&p<34?(d(e+.1,m)-d(e-.1,m))/.2:l.pendiente(e)+(m2(e+.25,m)-m2(e-.25,m))/.5,y=(m2(e,m+.25)-m2(e,m-.25))/.5,b=1/Math.hypot(v,1,y);o[g]=-v*b,o[g+1]=b,o[g+2]=-y*b,s.set([r-_,n[1],n[2],p],u*4),t&&h&&c.push(u-i-1,u-i,u-1,u-1,u-i,u),u++})});let f=new gc;f.setAttribute(`position`,new Es(a,3)),f.setAttribute(`normal`,new Es(o,3)),f.setAttribute(`dato`,new Es(s,4)),f.setIndex(c);let p=new K(f,t);return p.frustumCulled=!1,p}let d=(e,t,n,r,i,a)=>{let o=new gc;o.setAttribute(`position`,new nc(e,3)),o.setAttribute(`uv`,new nc(t,2)),o.setAttribute(`dato`,new nc(n,4)),o.setIndex(r);let s=new K(o,i);return s.frustumCulled=!1,s.renderOrder=a,s};function f(e){let t=e*40,n=e=>![-3,0,3].some(t=>l.abismoEn(e+t)),r=l.adornos.filter(e=>e.x>=t&&e.x<t+40&&n(e.x)&&!(e.z>0&&l.piedras.some(t=>Math.abs(t.x-e.x)<5))).map(e=>({...e,a:g2(e.x)<.5?0:1}));for(let i=0;i<26;i++){let a=e*53+i,o=Math.floor(i/4),s=t+g2(e*53+o+400)*40+(g2(a+90)-.5)*5,c=ne(s,l.ruta),u=g2(a+7)<.3?-.5-g2(a)*1.4:1.6+g2(e*53+o+700)**.8*15+g2(a+33)*2.2;s>=t&&s<t+40&&n(s)&&r.push({x:s,z:u,b:c.indexOf(Math.max(...c)),k:5,s:.5+g2(a+3)*.7,v:g2(a+5)<.5?1:-1,a:g2(a+11)<.55?0:1})}if(r.sort((e,t)=>e.z-t.z),!r.length)return[];let i=[],s=[],c=[],u=[],f=[],p=[],m=[],h=[];return r.forEach((e,t)=>{let n=5.4*e.s*(e.k===5?.26:u2[e.b][e.k]),r=_2(l,e.x,e.z)-.1,a=l.pendiente(e.x)*.25,o=n/2*e.v,d=(e.k+e.a*6)/12,g=1-(e.b+1)/10,_=+(e.k<2||e.b===1&&e.k===2),v=(e,t)=>[d+((e+1)/2*.98+.01)/12,g+(t*.98+.01)/10];for(let[t,l]of[[-1,0],[1,0],[1,1],[-1,1]])i.push(e.x+t*o-l*a*n*.3,r+l*n,e.z),s.push(...v(t,l)),c.push(l,_*n*.5,e.x,0);let y=t*4;u.push(y,y+1,y+2,y,y+2,y+3);let b=n*(e.k===5?.3:e.k<1||e.k===4?.13:.24),x=f.length/3;for(let[t,n]of[[-1,-.55],[1,-.55],[1,.8],[-1,.8]])f.push(e.x+t*b,_2(l,e.x+t*b,e.z+n*b)+.05,e.z+n*b),p.push((t+1)/2,(n+.55)/1.35),m.push(0,0,0,-1);if(h.push(x,x+1,x+2,x,x+2,x+3),e.k<5){let t=n*.95,r=f.length/3;for(let i=0;i<=7;i++){let a=i/7,s=e.z+a*t*.82;for(let r of[-1,1]){let i=e.x-a*t*.42+r*o;f.push(i,_2(l,i,s)+.05+a*.05,s),p.push(...v(r,a)),m.push(a,_*n*.5,e.x,d2[e.b][e.k])}if(i){let e=r+i*2;h.push(e-2,e-1,e,e,e-1,e+1)}}}}),[d(f,p,m,h,o,1),d(i,s,c,u,a,2)]}let p=e=>!c.get(e)?.lista,m=e=>{for(let t of c.get(e))s.remove(t),t.geometry.dispose();c.delete(e)};return{grupo:s,atlas:n,listo:r,cambiar(e){for(let e of[...c.keys()])m(e);l=e},actualizar(t,n){let r=Math.floor(t/40),i=Math.floor(n/40);for(let e of c.keys())(e<r||e>i+1)&&m(e);let a=!1,o=(e,t)=>{for(;t>0&&p(e);t--){a=!0;let t=c.get(e)??[];t.length?(t.push(...f(e)),t.lista=!0):(l.generarHasta((e+1)*40+2),c.set(e,t),t.push(u(e)));for(let e of t)s.add(e)}};for(let e=r;e<=i;e++)o(e,2);a||o(i+1,1);for(let[e,t]of c)for(let n of t)n.visible=e<=i;let d=(t+n)/2,h=l.piedras.concat(l.peligros.filter(e=>e.tipo===`rueda`&&e.alto<.5)).filter(e=>!e.rota&&e.x>t&&e.x<n).sort((e,t)=>Math.abs(e.x-d)-Math.abs(t.x-d));e.uPies.value.forEach((e,t)=>{let n=h[t];n?e.set(n.x,.1,n.r*1.35,1):e.set(0,0,1,0)})}}}(Object.assign(r,{tNube:u.u.tNube})),f=function(e){return({color:t=`#ffffff`,color2:n=null,brillo:r=.3,holo:i=0,luz:a=0,opaco:o=1,plano:s=!1,lado:c=0,trama:l=0,paso:u=0,dibujo:d=``,vuelo:f=null,corre:p=null,pintado:m=!1})=>new pd({side:c,transparent:o<1,uniforms:{...e,uColor:{value:new G(t)},uColor2:{value:new G(n??t)},uK:{value:new na(r,i,a,o)},uPaso:{value:u},uVuelo:f??{value:new na}},vertexShader:`${m?`attribute vec4 tinta; attribute float tela;`:``} varying float vT; varying vec3 vN, vV, vP, vC; varying vec2 vU; uniform vec4 uVuelo; uniform float uT; void main(){ vec3 p = position, no = normal; vC = vec3(1.); vU = uv; vP = position; vT = 0.;
      ${m?`vC = tinta.rgb; vT = tinta.a; { float k = tela*tela, a = uT*7. - p.y*7. + p.z*4.; p.x += uVuelo.x*k + sin(a)*.022*k*uVuelo.w; p.y += uVuelo.y*k + cos(a*1.3+p.x*6.)*.014*k*uVuelo.w; p.z += uVuelo.z*k + sin(a*.8+p.x*9.)*.02*k*uVuelo.w; }`:``}
      #ifdef USE_INSTANCING
      p = (instanceMatrix*vec4(p,1.)).xyz; no = mat3(instanceMatrix)*no; vP += instanceMatrix[3].xyz*.0;
      #endif
      #ifdef USE_INSTANCING_COLOR
      vC = instanceColor;
      #endif
      ${p??``}
      vN = normalMatrix*no; vec4 m = modelViewMatrix*vec4(p,1.); vV = -m.xyz; gl_Position = projectionMatrix*m; }`,fragmentShader:`varying float vT; varying vec3 vN, vV, vP, vC; varying vec2 vU; uniform vec3 uColor, uColor2, uLuzDir, sol, nubeLuz, nubeSombra, arriba, horizonte, sueloL[3]; uniform vec4 uK; uniform float uT, noche, uTor, uPaso; uniform sampler2D tGrano; ${v2}
      void main(){ vec3 v = normalize(vV); ${s?`vec3 n = normalize(cross(dFdx(-vV), dFdy(-vV)));`:`vec3 n = normalize(vN); if(!gl_FrontFacing) n = -n;`} vec3 base = uColor*vC;
        vec4 g = texture2D(tGrano, vec2(vP.x+vP.z*.83, vP.y+vP.z*.21)*.42), g2 = texture2D(tGrano, vec2(vP.x*1.1-vP.z, vP.y*.9)*1.7); float hilo = 0.;
        ${d}
        ${l===1?`vec2 w = vec2(atan(vP.z,vP.x)*13., vP.y*46.); w.y += abs(fract(w.x)-.5)*1.3; hilo = (abs(fract(w.y)-.5)-.25)*.34 - smoothstep(.12,.0,abs(fract(w.x)-.5))*.1;`:l===2?`hilo = (g2.b-.5)*.24 + sin((vP.x+vP.y+vP.z)*150.)*.025;`:l===3?`vec4 pe = texture2D(tGrano, vec2(vP.y*.55+vP.x*.25, (vP.x+vP.z)*.33)); hilo = (pe.g-.5)*.5 + (g2.b-.5)*.16;`:l===4?`hilo = (texture2D(tGrano, vec2(vP.x*.35,vP.z*.8)).g-.5)*.22;`:m?`if(vT < .5) hilo = (g2.b-.5)*.09; else if(vT < 1.5){ vec2 w = vec2(atan(vP.z,vP.x)*12., vP.y*52.); w.y += abs(fract(w.x)-.5)*1.3; hilo = (abs(fract(w.y)-.5)-.25)*.2 - smoothstep(.12,.0,abs(fract(w.x)-.5))*.06; } else if(vT < 2.5) hilo = (g2.b-.5)*.13 + (g.r-.5)*.1; else if(vT > 4.5) hilo = 0.; else if(vT < 3.5){ vec4 pe = texture2D(tGrano, vec2(vP.y*.5+vP.x*.28, (vP.x*.7+vP.z)*.42)); hilo = (pe.g-.5)*.26 + (g2.b-.5)*.14; } else hilo = (texture2D(tGrano, vec2(vP.x*.3,vP.z*.8+vP.y)).g-.5)*.26;`:`hilo = (g2.b-.5)*.1;`}
        float d = dot(n,uLuzDir)*.5+.5 + ((g.g-.5)*.2 + (g.r-.5)*.12)*(vT > 4.5 && vT < 5.5 ? .12 : 1.) + hilo*.55; float b = smoothstep(.36,.68,d), b2 = smoothstep(.7,.98,d);
        vec3 amb = mix(nubeSombra, arriba, .3), som = base*mix(amb*.92, vec3(1.), .2); som += base*(sueloL[0]*.35)*smoothstep(.1,-.8,n.y)*.45; vec3 l = base*mix(vec3(1.03), nubeLuz, .35); vec3 c = mix(som, l, b); c = mix(c, base*mix(vec3(1.12),sol*1.2,.5), b2*.5); c *= 1.+hilo; c *= mix(1.,.86,noche);
        float f = pow(1.-max(0.,dot(n,v)),3.); c += mix(sol,horizonte,.25)*f*smoothstep(-.15,.75,n.x*.75+n.y*.6)*(.36+.2*g.g)*(1.-uTor*.55)*(.45+.55*base); c += base*sol*uPaso*smoothstep(.1,-.7,dot(n,uLuzDir))*.5;
        vec3 h = normalize(uLuzDir+v); float s = pow(max(0.,dot(n,h)), 46.); c += s*uK.x*(vT > 4.5 && vT < 5.5 ? 2.2 : .5+g2.b);
        if(uK.y>0.){ float t = dot(vP,vec3(.35,.5,.3)) + dot(n,v)*1.1 + uT*.06; c = mix(c, c*.5 + holo(t)*.62, uK.y*(.35+.5*f)); c += holo(t+.2)*f*uK.y*.3; }
        c += base*uK.z; if(vT > 8.) c = vC*(1.05+.12*sin(uT*2.1)); gl_FragColor = vec4(c, uK.w); }`})}(r),p=function(e,t){let n=new uo,r=new Map,i=[1,2,3].map(e=>{let t=new td(1,2),n=t.attributes.position;for(let t=0;t<n.count;t++){let r=n.getX(t),i=n.getY(t),a=n.getZ(t),o=1+.22*Math.sin(r*3.1+e)*Math.cos(a*2.7+e*2)+.12*Math.sin(i*5+r*4+e);n.setXYZ(t,r*o*1.05,i*o*(i>.5?.82:1),a*o)}return t}),a=M.map(e=>t(e.id===`cumbres`?{color:e.roca,brillo:1.1,holo:.55,plano:!0}:{color:e.roca,brillo:.28,plano:!0})),o=new Su(0,.3,.5,6).translate(0,1.25,0),s=new Su(.3,.24,1.1,6).translate(0,.45,0),c=(e,t)=>{let n=new uo;if(t===2)for(let[e,t,r,i]of[[0,1,.05,0],[-.42,.68,.38,.1],[.42,.74,-.34,.12],[.1,.5,-.1,.4]]){let c=new uo;c.add(new K(s,a[2]),new K(o,a[2])),c.position.set(e,0,i),c.scale.setScalar(t),c.rotation.z=r,n.add(c)}else{let r=new K(i[e.id%3],a[t]);r.rotation.y=e.giro,r.position.y=.42;let o=new K(i[(e.id+1)%3],a[t]);o.scale.setScalar(.45),o.position.set(-.85,.1,.5);let s=new K(i[(e.id+2)%3],a[t]);s.scale.setScalar(.34),s.position.set(.9,.05,.4),n.add(r,o,s)}return n.scale.setScalar(e.r*1.05),n},l=new nd(new ed([[.16,-.72],[.42,-.62],[.7,-.25],[.76,.1],[.62,.5],[.32,.74],[.14,.78]].map(([e,t])=>new U(e,t))).getPoints(60),28);{let e=l.attributes.position;for(let t=0;t<e.count;t++){let n=e.getY(t),r=1-.09*Math.abs(Math.sin(n*11))**6;e.setX(t,e.getX(t)*r),e.setZ(t,e.getZ(t)*r)}l.computeVertexNormals()}let u=[`#ff8f7a`,`#ffc46b`,`#ff8fc0`,`#8fd8ff`],d=u.map(e=>t({color:e,luz:.08,brillo:.35,lado:2})),f=t({color:`#fff3d6`,brillo:.8}),p=new Su(.19,.19,.1,18),m=new Su(.03,.012,.7,6),h=e=>{let t=new uo,n=new K(l,d[e.id%4]),r=new K(p,f),i=new K(p,f),a=new K(m,d[(e.id+1)%4]);return r.position.y=.8,i.position.y=-.74,a.position.y=-1.12,t.add(n,r,i,a),t.scale.setScalar(1.25),t},g=new rd(2,2,56,44).rotateX(-Math.PI/2),_=t({color:`#5b3576`,brillo:.5,plano:!0}),v=t({color:`#ff4a60`,brillo:.7,luz:.25,plano:!0}),y=t({color:`#ffffff`,luz:.3}),b=new td(.62,1),x=x2([-1,1].flatMap(e=>[new id(.12,12,8).translate(e*.2,0,.58),new xu(.26,.06,.06).rotateZ(e*.45).translate(e*.22,.2,.6)])),S=(()=>{let e=[],t=new di,n=new W(0,1,0),r=new W;for(let i=0;i<22;i++){let a=i*2.39996,o=1-(i+.5)/22*2,s=Math.sqrt(1-o*o);r.set(Math.cos(a)*s,o,Math.sin(a)*s),r.z>.72||e.push(new Cu(.15,.52,5).translate(0,.78,0).applyQuaternion(t.setFromUnitVectors(n,r)))}return x2(e)})(),C=(e,t)=>{let n=new uo,r=new uo;if(n.gira=r,n.add(r),e.tipo===`rueda`){r.add(new K(i[e.id%3],a[t]));for(let[n,o,s]of[[.7,.45,.4],[-.55,-.6,.5],[.1,-.75,-.5]]){let c=new K(i[(e.id+1)%3],a[t]);c.position.set(n,o,s),c.scale.setScalar(.3),r.add(c)}n.scale.setScalar(e.r)}else r.add(new K(S,v)),n.add(new K(b,_),new K(x,y)),n.scale.setScalar(e.r*1.12);return n},w=t({pintado:!0,brillo:.6,lado:2,luz:.12}),T=new id(1,32,22),E=new pd({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`varying vec3 n; void main(){ n=normalMatrix*normal; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 n; uniform float uT; void main(){ vec3 m = normalize(n); float f = pow(1.-m.z,1.6); vec3 h = .65+.35*cos(6.283*(f+uT*.12+m.y*.3+vec3(0.,.33,.67))); float s = smoothstep(.94,.97,dot(m,normalize(vec3(-.4,.6,.7)))); gl_FragColor = vec4(mix(vec3(1.),h,.8)+s, .22+f*.75+s); }`}),D=e=>{let t=new uo,n=new K(S4(e.tipo),w);n.scale.setScalar(1.3),t.amu=n;let r=new K(T,E);return r.renderOrder=7,t.add(n,r),t},O=n=>{let r=new uo;if(n.tipo===`manta`){let t=new K(g,new pd({uniforms:{...e,uL:{value:new na},uH:{value:new U},uC:{value:0}},side:2,vertexShader:`uniform vec4 uL; uniform vec2 uH; uniform float uT, uC; varying vec3 vQ, vP; float ry(float x){ float t = clamp((x-uL.x)/(uL.y-uL.x),0.,1.); return uH.x+(uH.y-uH.x)*t - sin(t*3.14159)*uC; }
      void main(){ float u = position.x, v = position.z; float largo = uL.y-uL.x; float cx = .5*(uL.x+uL.y); float alaX = u - .42*pow(abs(v),1.35)*(1.-abs(u))*1. ; float s = pow(max(0.,1.-pow(abs(u+.05),2.4)),.8); float ala = largo*.34*s; float z = v*ala; float x = cx + (u*.56 - abs(v)*abs(v)*.22)*largo; float cola = smoothstep(-.72,-1.,u); x -= cola*largo*.16; z *= 1.-cola*.93;
        float gordo = (1.-v*v)*s*.9; float al = sin(uT*1.5 - abs(v)*1.6)*pow(abs(v),1.6)*3.4*s; float y = ry(x) - .08 - pow(abs(v),1.7)*2.7*s + al - .0*gordo - cola*1.2 ; vQ = vec3(u,v,gordo); vec3 p = vec3(x,y,z); vP = (modelViewMatrix*vec4(p,1.)).xyz; gl_Position = projectionMatrix*vec4(vP,1.); }`,fragmentShader:`varying vec3 vQ, vP; uniform float uT, noche; uniform vec3 uLuzDir, nubeLuz, nubeSombra, cercaSombra, sol, medio, niebla; void main(){ vec3 n = normalize(cross(dFdx(vP),dFdy(vP))); if(n.z<0.) n=-n; float d = dot(n,uLuzDir)*.5+.5; vec3 c = mix(mix(cercaSombra,medio,.3), mix(medio,vec3(1.),.45), smoothstep(.25,.85,d)); float u = vQ.x, v = abs(vQ.y); vec3 pan = mix(nubeSombra, nubeLuz, .75);
      float borde = smoothstep(.8,.97,v); c = mix(c, pan, borde*.7); vec2 g = vec2(u*13., v*7.); vec2 i = floor(g); float h = fract(sin(dot(i,vec2(12.9,78.2)))*43758.5); vec2 f = fract(g)-.5; float m = smoothstep(.34*h+.05,.0,length(f)*1.1)*step(.45,h)*smoothstep(.95,.5,abs(u)); vec3 luz = .65+.35*cos(6.283*(u*.8+v*.5+uT*.08+vec3(0.,.33,.67))); c += luz*m*(.28+.75*noche); float linea = exp(-abs(v-.0)*26.)*smoothstep(1.,.6,abs(u)); c = mix(c, vec3(1.), linea*.4); c += luz*linea*.35; c += sol*pow(1.-abs(n.z),3.)*.25; gl_FragColor = vec4(mix(c,niebla,.08),1.); }`})),i=t.material.uniforms,a=n.y(n.a),o=n.y(n.b);return i.uL.value.set(n.a-1,n.b+1,0,0),i.uH.value.set(a,o),i.uC.value=(a+o)/2-n.y((n.a+n.b)/2),t.frustumCulled=!1,r.add(t),r}let i=y2(48,e,{suma:.45,holo:1.4,brillo:.22,colores:[`#ffffff`,`#ffffff`]});r.banda=i,r.n=48,r.add(i.malla);let a=new ad(.42,.07,12,40);for(let e of[n.a,n.b]){let i=new K(a,t({color:`#fdf6ff`,brillo:1,holo:.7}));i.position.set(e,n.y(e),0),i.rotation.y=Math.PI/2.6,r.add(i)}return r},k={piedras:c,faroles:h,cintas:O,objetos:D,peligros:C};return{grupo:n,colF:u,muestras:()=>[c({id:0,giro:0,r:1},0),c({id:0,r:1},2),h({id:0}),C({tipo:`erizo`,id:0,r:1}),C({tipo:`rueda`,id:0,r:1},0),D({tipo:`iman`}),O({tipo:`manta`,a:0,b:9,y:()=>0}),O({a:0,b:9,y:()=>0})],vaciar(){for(let[,e]of r)n.remove(e.g);r.clear()},actualizar(t,i,a,o,s){for(let c in k)for(let l of t[c]){if((l.b??l.x)<i||(l.a??l.x)>a||l.rota||l.usado&&c===`faroles`||l.tomado)continue;let u=c+l.id,d=r.get(u);if(!d){let e=t.lugarDe?.(l.x)??0;d={g:k[c](l,e)},r.set(u,d),n.add(d.g)}if(d.marca=o,c===`piedras`&&(d.g.position.set(l.x,t.altura(l.x)-.06,0),d.g.rotation.z=Math.atan(t.pendiente(l.x))),c===`faroles`&&(d.g.position.set(l.x,l.y+Math.sin(o*1.6+l.id)*.16,0),d.g.rotation.z=Math.sin(o*1.2+l.id)*.09,d.g.rotation.y=o*.3,s.poner(l.x,l.y,-.4,6.4,1,.62,.4,.3+.3*e.noche.value)),c===`peligros`&&(l.tipo===`rueda`?(d.g.position.set(l.x,t.altura(l.x)+l.alto+l.r*.92,0),d.g.gira.rotation.z=l.giro):(d.g.position.set(l.x,l.y,0),d.g.rotation.set(-.12,-.35+Math.sin(o*1.3+l.id)*.2,Math.sin(o*2.1+l.id)*.12),d.g.gira.rotation.y=o*.9,s.poner(l.x,l.y,-.5,5.2,1,.25,.35,.26+.16*Math.sin(o*6)))),c===`objetos`){let e=1.05+Math.sin(o*3)*.04;d.g.scale.setScalar(e),d.g.amu.rotation.set(.1,Math.sin(o*1.6+l.id)*.75,-.2),d.g.position.set(l.x,l.y+Math.sin(o*2.2)*.18,0),s.poner(l.x,l.y,-.6,5.5,.7,.95,1,.45)}if(c===`cintas`&&d.g.banda){let e=l.b-l.a;for(let t=0;t<d.g.n;t++){let n=l.a+e*t/(d.g.n-1),r=.26+.05*Math.sin(t*.9-o*5),i=l.y(n)-.02+Math.sin(t*.5+o*2)*.03;d.g.banda.poner(t,n,i,0,0,r*.72,r*1.7)}d.g.banda.subir();for(let t=0;t<5;t++){let n=l.a+e*((t/5+o*.11)%1);s.poner(n,l.y(n)+.1,.3,1.5,1,.9,1,.8,1)}for(let e of[l.a,l.b])s.poner(e,l.y(e),-.2,4,.85,.75,1,.5)}}for(let[e,t]of r)t.marca!==o&&(n.remove(t.g),t.g.traverse(t=>{t.isMesh&&!e.startsWith(`objetos`)&&(t.geometry.attributes.uv===void 0||e.startsWith(`cintas`))&&(t.geometry!==g&&t.geometry.dispose(),e.startsWith(`cintas`)&&t.material.dispose())}),r.delete(e))}}}(r,f),m=function(e,t){let n=new Float32Array(e*3),r=new Float32Array(e*4),i=new Float32Array(e*4),a=new gc,o=0,s=[[`position`,n,3],[`tinta`,r,4],[`forma`,i,4]].map(([e,t,n])=>{let r=new Es(t,n);return r.setUsage(Sr),a.setAttribute(e,r),r}),c=new pd({uniforms:{...t,uPx:{value:1}},transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,vertexShader:`attribute vec4 tinta; attribute vec4 forma; varying vec4 vC, vF; uniform float uPx; void main(){ vC = tinta; vF = forma; vec4 m = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*m; gl_PointSize = clamp(forma.x*uPx/-m.z, 1., 512.); }`,fragmentShader:`varying vec4 vC, vF; uniform sampler2D tGrano; void main(){ vec2 p = gl_PointCoord*2.-1.; float r = length(p), a; int f = int(vF.y+.5); float suma = vF.z; vec3 c = vC.rgb;
      if(f==0){ a = pow(max(0.,1.-r),2.2); }
      else if(f==1){ vec2 q = abs(p)*2.1; float e = pow(q.x,.55)+pow(q.y,.55); float k = smoothstep(1.02,.8,e); float halo = pow(max(0.,1.-r),3.)*.55; a = max(k, halo); c = mix(c, vec3(1.), smoothstep(.95,.35,e)*.85); gl_FragColor = vec4(c*a*vC.a, k*vC.a); return; }
      else if(f==2){ vec2 q = vec2(p.x + p.y*.32, p.y); a = smoothstep(.07,.0,abs(q.x))*smoothstep(1.,.2,abs(q.y)); }
      else if(f==5){ float s = sin(vF.w), k = cos(vF.w); vec2 q = vec2(p.x*k - p.y*s, p.x*s + p.y*k); a = smoothstep(.13,.02,abs(q.y)*(1.+abs(q.x)))*smoothstep(1.,.1,abs(q.x)); }
      else if(f==6){ float s = sin(vF.w), k = cos(vF.w); vec2 q = vec2(p.x*k - p.y*s, (p.x*s + p.y*k)*(1.3+.9*sin(vF.w*2.3))); float b = .42*(1.-q.x*q.x); a = smoothstep(.06,-.02,abs(q.y)-b)*step(abs(q.x),.98); c *= .78+.4*step(0.,q.y); c = mix(c, c*.7, smoothstep(.07,.0,abs(q.y))); }
      else if(f==7){ float g = texture2D(tGrano, gl_PointCoord*.17+vF.w).r*.6 + texture2D(tGrano, gl_PointCoord*.5+vF.w*1.7).r*.4; a = smoothstep(.1,.75, (1.-r)*1.15 + (g-.5)*1.1 - .12)*smoothstep(1.,.7,r); c *= 1.06-.22*smoothstep(-.4,.9,p.y+p.x*-.3); }
      else if(f==3) a = smoothstep(1.,.35,r);
      else a = smoothstep(.16,.0,abs(r-.82));
      a *= vC.a; gl_FragColor = vec4(c*a, a*(1.-suma)); }`}),l=new mu(a,c);return l.frustumCulled=!1,l.renderOrder=8,{malla:l,mat:c,vaciar(){o=0},poner(t,a,s,c,l,u,d,f,p=0,m=1,h=0){if(o>=e)return;let g=o*3,_=o*4;n[g]=t,n[g+1]=a,n[g+2]=s,r[_]=l,r[_+1]=u,r[_+2]=d,r[_+3]=f,i[_]=c,i[_+1]=p,i[_+2]=m,i[_+3]=h,o++},subir(){a.setDrawRange(0,o);for(let e of s)e.clearUpdateRanges(),e.addUpdateRange(0,o*e.itemSize),e.needsUpdate=!0}}}(1800,r),h=function(e,t){let n=new ia(4,4,{samples:o2?0:4,type:o2?nt:lt,depthTexture:new vu(4,4,st)}),r={tEsc:{value:n.texture},tProf:{value:n.depthTexture},tGrano:t.tGrano,uBar:{value:new U},uCam:{value:new W},uDpr:{value:1},uT:t.uT,noche:t.noche,arriba:t.arriba,sol:t.sol,uQuieto:{value:0}},i=new pd({uniforms:r,depthTest:!1,depthWrite:!1,blending:0,vertexShader:`varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy,0.,1.); }`,fragmentShader:`varying vec2 v; uniform sampler2D tEsc, tProf, tGrano; uniform vec2 uBar; uniform vec3 uCam, arriba, sol; uniform float uT, noche, uDpr, uQuieto;
    float h(float x){ return fract(sin(x*91.7)*4375.5); }
    float cerca(vec2 p){ float d = texture2D(tProf,p).r; float z = uCam.x*uCam.y/(uCam.y-d*(uCam.y-uCam.x)); return d > .9999 ? 0. : smoothstep(3.5,17.,uCam.z-z); }
    void main(){ vec3 c = texture2D(tEsc,v).rgb; float k = dot(uBar,uBar) > 1e-7 ? cerca(v) : 0.;
      if(k > .01){ float j = texture2D(tGrano, gl_FragCoord.xy/512.).a - .5, w = 1.; for(int i=1;i<=5;i++){ float f = (float(i)+j)/5.; vec2 a = v+uBar*k*f, b = v-uBar*k*f; float wa = step(.02,cerca(a)), wb = step(.02,cerca(b)); c += texture2D(tEsc,a).rgb*wa + texture2D(tEsc,b).rgb*wb; w += wa+wb; } c /= w; }
      // Película: hombro suave arriba, algo más de cuerpo en los medios y sombras teñidas de cielo
      c = max(c,0.); vec3 hi = max(c-.7,0.); c = min(c,.7) + hi/(1.+hi*1.5); float l = dot(c,vec3(.3,.58,.12)); c = mix(vec3(l), c, 1.12-.05*noche); vec3 s = clamp(c,0.,1.); c = mix(c, s*s*(3.-2.*s), .34*(1.-noche*.5)); c += (arriba*.5-l*.3)*.07*(1.-smoothstep(0.,.45,l)); c *= mix(vec3(1.), sol, .07*smoothstep(.45,1.,l));
      vec2 q = v-.5; c *= 1.-smoothstep(.12,.66,dot(q,q)*1.3)*.24;
      vec2 o = floor(vec2(h(floor(uT*12.)), h(floor(uT*12.)+7.))*512.)*(1.-uQuieto); float g = texture2D(tGrano,(floor(gl_FragCoord.xy/uDpr)+.5+o)/512.).a-.5; c += g*mix(.05,.022,smoothstep(.1,.9,l)); gl_FragColor = vec4(c,1.); }`}),a=new yo,o=new K(new rd(2,2),i),s=new mf;return o.frustumCulled=!1,a.add(o),{rt:n,u:r,medir(e,t,i,a){n.samples!==i&&(n.samples=i,n.dispose()),n.setSize(e,t),r.uDpr.value=Math.max(1,Math.round(a))},revelar(){e.setRenderTarget(null),e.render(a,s)}}}(t,r),g=function(e,t){let n=new uo,r=M.map(()=>null);return{grupo:n,actualizar(e){e.forEach((e,i)=>{e>.02&&t.lista(i)&&(r[i]??=function(e){let r=[],i=[],a=[],o=[],s=w(e*31+5);for(let t of[1,2])for(let n of w0[`${e}-${t}`]??[]){let e=T4[n.t],c=e===1||e===2?8:1;r.length/3;let l=e===1?n.x2-n.x:0,u=e===1?l:n.s,d=[e,s(),s(),t-1];for(let t of e===0&&s()<.45?[0,.9]:[0]){let s=r.length/3;for(let l=0;l<=c;l++)for(let f of[0,1])if(r.push(l/c,f,0),i.push(n.x+t*u,e===1?n.y+(n.y2-n.y)*l/c+Math.sin(l/c*Math.PI)*5:n.y,u*(t?.86:1),e===1?20:0),a.push(d[0],(d[1]+t)%1,(d[2]+t*.7)%1,d[3]),l&&f){let e=s+l*2;o.push(e-2,e-1,e,e,e-1,e+1)}}}let c=new gc;c.setAttribute(`position`,new nc(r,3)),c.setAttribute(`a`,new nc(i,4)),c.setAttribute(`e`,new nc(a,4)),c.setIndex(o);let l=new K(c,new pd({uniforms:{...t.u,uFuerza:{value:1}},transparent:!1,blending:5,blendSrc:204,blendDst:205,depthWrite:!1,side:2,vertexShader:`attribute vec4 a, e; varying vec2 vQ, vP; varying vec4 vE; varying float vCap; uniform vec4 uAsp; uniform float uCam, uVert, uT, uTor;
    void main(){ float c = e.w; float w = c<.5 ? 4.7 : 5.2, par = c<.5 ? .026 : .06, of = c<.5 ? .2 : .55, by = c<.5 ? -.13 : -.37, px = w/4096.; vec2 q = position.xy; float s = a.z*px;
      vec2 p = vec2((a.x/4096. - of)*w, by + (512.-a.y)*px); vec2 d = vec2(0.); float f = e.y*6.283;
      if(e.x < .5){ float anda = step(.6,e.y); p.x += anda*sin(uT*.22+f)*s*1.6; p.y += abs(sin(uT*(anda>.5?5.:1.7)+f))*s*(anda>.5?.08:.05); d = vec2((q.x-.5)*s*.95, q.y*s*1.12); }
      else if(e.x < 1.5){ d = vec2(q.x*s, -q.y*a.w*px); d.x += sin(uT*2.2+f+q.x*3.)*q.y*a.w*px*.18*(1.+uTor); d.y += sin(q.x*9.+uT*4.+f)*q.y*px*1.3; }
      else if(e.x < 2.5){ d = vec2(q.x*s, s*1.1 - q.y*s*.42*(1.-q.x*.7) + sin(q.x*5.-uT*5.+f)*q.x*s*.13); }
      else { float o = sin(uT*1.4+f)*.16; d = vec2((q.x-.5)*s*1.6 , -q.y*s*2.); d.x += o*q.y*s*1.4; }
      float x = p.x - uCam*par; x = mod(x + w*.5, w) - w*.5 + d.x; p += d; vP = vec2(x, p.y); vQ = q; vE = e; vCap = c; gl_Position = vec4(((vP - vec2(0.,uVert))/uAsp.xy + vec2(.5,uAsp.z))*2.-1., 1., 1.); }`,fragmentShader:`varying vec2 vQ, vP; varying vec4 vE; varying float vCap; uniform sampler2D tA2, tB2, tGrano; uniform float uMez, uCam, uT, noche, uTor, uFuerza; uniform vec3 cercaLuz, cercaSombra, lejosLuz, lejosSombra, acento, niebla, sol, nubeLuz;
    vec3 tinte(float k){ return k<.2 ? vec3(.93,.42,.34) : k<.4 ? vec3(.98,.78,.42) : k<.6 ? vec3(.96,.93,.86) : k<.8 ? vec3(.36,.52,.78) : acento; }
    void main(){ float a = 1.; vec3 L = mix(mix(lejosLuz,cercaLuz,.55),cercaLuz,vCap), S = mix(mix(lejosSombra,cercaSombra,.5),cercaSombra,vCap), base = tinte(vE.z), c; float lu = smoothstep(.3,.75,vQ.x);
      if(vE.x < .5){ vec2 q = vec2((vQ.x-.5), vQ.y); float w = mix(.24,.13,smoothstep(0.,.66,q.y)); float cu = smoothstep(.03,-.02,abs(q.x)-w)*step(q.y,.68)*step(.02,q.y); float ca = smoothstep(.03,-.02,length((q-vec2(.01,.8))*vec2(1.,.95))-.135); float br = 0.; if(vE.y > .3 && vE.y < .62){ float t = sin(uT*7.+vE.y*50.)*.12*step(.0,sin(uT*.8+vE.y*40.)); vec2 b = q-vec2(.12,.56); vec2 dd = normalize(vec2(.5+t,1.)); float h = clamp(dot(b,dd),0.,.34); br = smoothstep(.05,.02,length(b-dd*h)); } a = max(max(cu,ca),br); c = base*mix(S*1.15,L*1.1,lu); if(ca > .5) c = mix(vec3(.72,.46,.36),vec3(.98,.76,.6),lu)*mix(S+.25,vec3(1.),.6); if(ca > .5 && q.y > .82) c = tinte(fract(vE.z*3.7+.2))*mix(S,L,.6); }
      else if(vE.x < 1.5){ float n = 5., i = floor(vQ.x*n), f = fract(vQ.x*n); float k = fract(vE.y*7.3+i*.37); a = step(vQ.y,.45+k*.5)*step(.1,f)*step(f,.9)*step(.16,k); a = max(a, step(vQ.y,.05)); c = tinte(k)*mix(S*1.2,L*1.12,.45+.4*sin(f*9.+k*6.+uT)); if(vQ.y < .05) c = S*.7; }
      else if(vE.x < 2.5){ c = base*mix(S*1.1,L*1.1,.6+.4*sin(vQ.x*5.-uT*5.+vE.y*6.283)); a = 1.; }
      else { vec2 q = (vQ-vec2(.5,.62))*vec2(1.,1.5); float b = smoothstep(.34,.28,length(q)); a = max(b, step(abs(vQ.x-.5),.03)*step(vQ.y,.4)); c = mix(S, vec3(1.,.62,.36)*(.75+.5*noche), b); float h = smoothstep(.75,.1,length(q))*noche*.5; a = max(a,h); if(b<.5 && vQ.y>.35) c = mix(c, vec3(1.,.7,.4), h); }
      if(vCap < .5){ vec2 u = vec2((vP.x+uCam*.06)/5.2+.55, (vP.y+.37)/.65); a *= 1.-mix(texture2D(tA2,u).a, texture2D(tB2,u).a, uMez)*step(u.y,.998)*step(0.,u.y); c = mix(c,niebla,.24); }
      c = mix(c,niebla,uTor*.25); a *= uFuerza; if(a < .02) discard; gl_FragColor = vec4(c,a); }`}));return l.frustumCulled=!1,l.renderOrder=101,n.add(l),l}(i)),r[i]&&(r[i].visible=e>.02,r[i].material.uniforms.uFuerza.value=Math.min(1,e*1.6-.1))})}}}(r,u),_=function(e,t){let n=new td(1,0),r=n.attributes.position;for(let e=0;e<r.count;e++){let t=r.getX(e),n=r.getY(e),i=r.getZ(e);r.setXYZ(e,t*(1+.35*Math.sin(n*5+i*3)),n*.62,i*(.8+.3*Math.sin(t*4)))}let i=new nu(n,t({brillo:.3,plano:!0}),150),a=[],o=new sa,s=new di,c=new _a,l=new W,u=new W,d=new G;return i.frustumCulled=!1,i.instanceMatrix.setUsage(Sr),i.setColorAt(0,d),i.count=0,{malla:i,vaciar(){a.length=0},soltar(e,t,n,r,i,o,s,c=1){for(let l=0;l<i;l++){a.length>=150&&a.shift();let i=E4()*6.283,l=o*(.35+E4()*.75);a.push({x:e+Math.cos(i)*o,y:t+E4()*o*2,z:n+Math.sin(i)*o*.6,vx:r*(.35+E4()*.6)+Math.cos(i)*4*c,vy:(2+E4()*8)*c,vz:(E4()-.25)*6*c,rx:E4()*6,ry:E4()*6,rz:E4()*6,g:(E4()-.5)*20,s:l,c:s[E4()*s.length|0],quieto:!1})}},paso(e,t,n){let r=0;for(let r=a.length-1;r>=0;r--){let i=a[r];if(i.x<n||i.y<-9999)a.splice(r,1);else if(!i.quieto){i.vy-=25*t,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t,i.rx+=i.g*t,i.rz+=i.g*.7*t;let n=e.abismoEn(i.x)?-1e9:_2(e,i.x,i.z)+i.s*.3;if(i.y<n){let t=e.pendiente(i.x);i.y=n;let r=(i.vy-i.vx*t)/Math.hypot(1,t);r<0&&(i.vy=i.vx*t-r*.38,i.vx*=.68,i.vz*=.6,i.g*=.55),Math.abs(r)<1.2&&Math.abs(i.vx)<1.5&&(i.quieto=!0,i.y=n-i.s*.12)}n<-1e8&&i.y<e.altura(i.x)-40&&a.splice(r,1)}}for(let e of a)i.setMatrixAt(r,o.compose(l.set(e.x,e.y,e.z),s.setFromEuler(c.set(e.rx,e.ry,e.rz)),u.setScalar(e.s))),i.setColorAt(r++,d.set(e.c));i.count=r,i.visible=r>0,i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0}}}(r,f),v=function(e,t){let n=new uo,r=new Map,i=e=>new nd(new ed(e.map(([e,t])=>new U(e,t))).getPoints(26),18),a=[i([[.12,0],[.3,.16],[.4,.45],[.3,.74],[.14,.86],[.17,.98],[.21,1]]),i([[.2,0],[.27,.3],[.34,.52],[.36,.6],[.28,.6],[.26,.5]]),new id(.42,18,14).translate(0,.32,0)],o=`float ba = smoothstep(.03,.0,abs(vP.y-.52-.035*sin(atan(vP.z,vP.x)*9.))-.06); base = mix(base, uColor2, ba);`,s=[t({color:`#d9825c`,color2:`#fff0d2`,dibujo:o,brillo:.35,lado:2}),t({color:`#c97a68`,color2:`#f7e6c8`,dibujo:o.replace(`.52`,`.3`),lado:2}),t({color:`#f4f8ff`,brillo:.2,paso:.5})],c=t({color:`#ff7fa6`,paso:.6}),l=t({color:`#5cae6c`,paso:.5}),u=t({color:`#ff9a4a`}),d=t({color:`#38305c`}),f=new id(1,10,8),p=new Cu(.05,.24,7),m=[[`#d9825c`,`#c06c4e`,`#fff0d2`,`#e8966c`],[`#c97a68`,`#b06455`,`#ff7fa6`,`#5cae6c`],[`#f4f8ff`,`#dfe9fb`,`#ffffff`]],h=(e,t)=>{let n=new uo;if(n.add(new K(a[e],s[e])),e===1)for(let e=0;e<5;e++){let t=e*1.3,r=.78+e%3*.12,i=new K(f,l);i.scale.set(.1,.2,.07),i.position.set(Math.cos(t)*.16,.66,Math.sin(t)*.14);let a=new K(f,c);a.scale.setScalar(.09+e%2*.03),a.position.set(Math.cos(t)*.2,r,Math.sin(t)*.16),n.add(i,a)}if(e===2){let e=new K(a[2],s[2]);e.scale.setScalar(.68),e.position.y=.58;let t=new K(p,u);t.rotation.z=-1.5,t.position.set(.36,.82,.12),n.add(e,t);for(let e of[0,1]){let t=new K(f,d);t.scale.setScalar(.035),t.position.set(.24,.9,.12+e*.12),n.add(t)}}return n};return{grupo:n,muestras:()=>[0,1,2].map(e=>h(e,0)),vaciar(){for(let e of r.values())n.remove(e.g);r.clear()},paso(e,t,i,a,o){let s=Math.floor(t/34),c=Math.floor(i/34);for(let t=s;t<=c;t++){if(t<4||e3(t)>.42)continue;let i=1+Math.floor(e3(t+.5)*3);for(let a=0;a<i;a++){let i=t*4+a;if(r.has(i))continue;let o=t*34+4+e3(t+.2)*24+a*1.05,s=1.5+e3(i+.7)*.9;if([-5,0,5].some(t=>e.abismoEn(o+t))||e.piedras.some(e=>Math.abs(e.x-o)<8)){r.set(i,{x:o,roto:!0,g:new uo});continue}let c=ne(o,e.ruta),l=M[c.indexOf(Math.max(...c))].base,u=h(l,a);u.position.set(o,_2(e,o,s)-.06,s),u.scale.setScalar(.95+e3(i)*.5),u.rotation.set(0,e3(i+9)*(l===2?.6:6),Math.atan(e.pendiente(o))*.5),n.add(u),r.set(i,{x:o,z:s,g:u,bio:l})}}for(let[s,c]of r)c.x<t-40||c.x>i+60?(n.remove(c.g),r.delete(s)):!c.roto&&a.viva&&Math.abs(c.x-a.x)<.9&&a.y-e.altura(a.x)<1.3&&(c.roto=!0,n.remove(c.g),o(c.x,c.g.position.y,c.z,m[c.bio],c.bio))}}}(r,f),y=function(e){let t=new Float32Array(1800),n=new Float32Array(600),r=new gc,i=new Es(t,3),a=new Es(n,1);i.setUsage(Sr),r.setAttribute(`position`,i),r.setAttribute(`l`,a);let o=new K(r,new pd({uniforms:e,side:2,vertexShader:`attribute float l; varying float vL; void main(){ vL = l; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying float vL; uniform vec3 cercaSombra, nubeLuz, sol; uniform float noche; void main(){ gl_FragColor = vec4(mix(cercaSombra*.8, mix(nubeLuz,sol,.3), vL)*(1.-noche*.15), 1.); }`}));o.frustumCulled=!1;let s=[],c=new Set;return{malla:o,vaciar(){s=[],c=new Set},paso(e,l,u,d,f,p){for(let t=Math.floor(l/60);t<=Math.floor(u/60);t++)if(!c.has(t)&&(c.add(t),t>0&&e3(t*3.1)<.62)){let n=3+Math.floor(e3(t+.4)*5),r=t*60+e3(t)*50;for(let i=0;i<n&&s.length<40;i++){let n=r+i*.9+e3(t*9+i)*.8,a=-.5-e3(i+t)*.8;!e.abismoEn(n)&&!e.piedras.some(e=>Math.abs(e.x-n)<3)&&s.push({x:n,z:a,y:_2(e,n,a),vuela:0,vx:0,vy:0,f:e3(i*7+t)*6,d:e3(i+t*2)*.5,k:i})}}s=s.filter(t=>t.x>l-12&&t.y<e.altura(t.x)+34);let m=0;for(let e of s){!e.vuela&&e.x-d.x<11+e.d*8&&d.x>e.x-40&&(e.vuela=1,e.vx=d.vx*.75+3+e.d*6,e.vy=5+e.d*6),e.vuela&&(e.x+=e.vx*f,e.y+=e.vy*f,e.vy+=(3.4-e.vy)*f*.5,e.vx+=(13-e.vx)*f*.3,e.z-=f*1.4);let r=e.vuela?Math.sin(p*17+e.f):0,i=e.vuela?0:Math.max(0,Math.sin(p*3+e.f*3))*.12,a=e.x,o=e.y+.2,s=e.z,c=(...e)=>{for(let[r,i,c,l]of e)t[m*3]=a+r*.34,t[m*3+1]=o+i*.34,t[m*3+2]=s+c*.34,n[m++]=l};if(c([1.15,.22-i*2,0,.8],[-.6,.3,.1,1],[-.5,-.24,.1,.3]),c([1.15,.22-i*2,0,.8],[-.5,-.24,.1,.3],[.35,-.34,.1,.2]),c([-.45,.12,0,.6],[-1.4,.22,.16,.25],[-1.3,.02,-.16,.2]),e.vuela)for(let e of[-1,1])c([.4,.14,0,.9],[-.45,.14,0,.7],[-.35,.2+r*1.25,e*(1.7-Math.abs(r)*.6),.2]);else for(let e of[-1,1])c([.4,.2,e*.14,.7],[-.4,.24,e*.16,.55],[-1.05,.02,e*.12,.2])}r.setDrawRange(0,m),o.visible=m>0,i.needsUpdate=a.needsUpdate=!0}}}(r),b=y2(56,r,{suma:1,holo:1.6,brillo:.5});c.add(g.grupo,_.malla,v.grupo,y.malla,u.malla,d.grupo,p.grupo,b.malla,m.malla);let x=null,S=null,C=null,D=1,O=1,k=`alta`,A=!0,j=[],N=[],ee=Array.from({length:170},()=>({x:X(),y:X(),z:X(),k:X()})),P={x:0,y:0,vh:24,fx:.3,fy:.47,ox:0,listo:!1,sac:0,alt:0},re=.75,ie=0,ae=0,oe=0,F=60,I=0,se=0,ce=1,le=0,ue=0,de=1,fe=[],pe={},me=()=>{let e=ib[A?`alta`:k];return Math.min(devicePixelRatio||1,e.dpr,Math.sqrt(e.pix/(D*O)))},ge=nb({gl:t.getContext(),movil:ab,a30:o2,poner:()=>_e(),piso:()=>o2?.6:Math.min(1,(ab?1:.7)/me()),alPiso:()=>{o2||k===`baja`||(k=`baja`,u.u.uFino.value=0,_e(),ge.alAnotar?.(ge.escala,k))},anotar:e=>ge.alAnotar?.(e,k)});ge.escala=ab?.7:.85;function _e(){D=he.w,O=he.h,t.setPixelRatio(me()*(A?ge.escala:1)),t.setSize(D,O,!1);let e=t.getPixelRatio(),n=Math.floor(D*e),r=Math.floor(O*e);h.medir(n,r,ib[k].ms,e),u.medir(n,r)}let ve=(e,t,n,r,i,a,o,s,c=0,l=1,u=0,d=1)=>{N.length<760*ib[k].part&&N.push({x:e,y:t,z:n,vx:r,vy:i,vida:a,v0:a,tam:o,col:s,forma:c,suma:l,g:u,a:d,k:X()})},ye=(e,t,n,r,i,a=.4)=>{let o=be();for(let s=0;s<r;s++)s%4==3?ve(e+(X()-.5)*.9,t+.15,a+X()*.5,n*.5+(X()-.5)*3*i,.5+X()*1.6*i,.45+X()*.4,.8+X()*1.1,o.map(e=>e*.97),7,0,1.5,.34):ve(e+(X()-.5)*.7,t+.05,a+X()*.7,n*(.3+X()*.5)+(X()-.5)*5*i,(1+X()*5.4)*i,.3+X()*.5,.16+X()*.3,o.map(e=>e*(.82+X()*.3)),X()<.55?5:3,0,19,.95)},be=()=>{let e=r.sueloLuz.value,t=r.sueloSombra.value;return[`r`,`g`,`b`].map(n=>e[n]*.8+t[n]*.2)},xe={hojitas:[[[1,.55,.66],[.62,.8,.4]],6,.22,1.8,-.2],petalos:[[[1,.68,.82],[1,.84,.92],[.98,.52,.72]],2,.24,2.4,-.9],hojas:[[[.95,.36,.14],[1,.62,.18],[.78,.2,.16],[.98,.78,.3]],2,.34,4.6,-1.4],lilas:[[[.66,.5,.96],[.8,.68,1],[.56,.38,.86]],3,.22,2,-.8]},L=(e,t,n)=>{let r=[[1,.45,.6],[.5,.9,1],[1,.85,.4],[.75,.55,1],[.55,1,.7]],i=r[X()*5|0],a=r[X()*5|0],o=5+X()*4;ve(e,t,n,0,0,.35,9,i,0,1,0,.7);for(let r=0;r<46;r++){let s=r/46*6.283,c=o*(r%2?1:.6);ve(e,t,n,Math.cos(s)*c,Math.sin(s)*c,.9+X()*.5,.75,r%2?i:a,1,1,3.2)}},we=e=>[.62+.38*Math.cos(6.283*e),.62+.38*Math.cos(6.283*(e+.33)),.62+.38*Math.cos(6.283*(e+.67))],Te={aterriza(e,t){if(t.cinta||(ye(e.x,e.y,e.vx,Math.min(70,16+t.fuerza*5),Math.min(1.7,.7+t.fuerza*.07)),i.golpe(e.x,Math.min(1,.45+t.fuerza*.05))),t.perfecto)for(let t=0;t<12;t++)ve(e.x,e.y+.4,.3,e.vx*.8+(X()-.5)*14,2+X()*7,.7,.7+X()*.6,we(X()),1,1,10);P.sac=Math.min(.35,t.fuerza*.025)},chispa(e,t){for(let n=0;n<5;n++)ve(t.x,t.y,.3,e.vx*.75+(X()-.5)*7,(X()-.3)*7,.45,.55,[1,.93,.62],1,1,0);ve(t.x,t.y,.2,e.vx*.8,0,.28,3.4,[1,.85,.5],0,1,0,.8)},farol(e,t){for(let n=0;n<26;n++){let r=X()*6.283,i=3+X()*8;ve(t.x,t.y,.2,Math.cos(r)*i+e.vx*.4,Math.sin(r)*i,.6+X()*.4,.7+X()*.7,n%2?[1,.72,.5]:[1,.93,.7],n%3?1:3,1,6)}ve(t.x,t.y,0,0,0,.4,11,[1,.7,.45],0,1),ve(t.x,t.y,.1,0,0,.45,9,[1,.95,.8],4,1,0,.9),P.sac=.15},rompe(e,t){let n=t.tipo===`erizo`?t.y:x.altura(t.x),r=new G(t.tipo===`erizo`?`#ff4a60`:M[x.lugarDe(t.x)].roca),i=[1,.8,1.25,1.5].map(e=>`#`+r.clone().multiplyScalar(e).getHexString());_.soltar(t.x,n+.3,.1,e.vx,26,t.r*.42,i,1.15),ye(t.x,n+.4,e.vx*.8,34,1.5);for(let r=0;r<10;r++)ve(t.x,n+.6,.3,e.vx*.7+(X()-.4)*14,1+X()*10,.5,.7,we(X()),1,1,18);P.sac=.5},objeto(e,t){for(let n=0;n<22;n++){let r=n/22*6.283;ve(t.x,t.y,.2,Math.cos(r)*7+e.vx*.8,Math.sin(r)*7,.6,.8,we(n/22),1,1)}ve(t.x,t.y,0,e.vx*.8,0,.4,8,[.8,1,1],4,1)},racha(e){for(let t=0;t<44;t++){let n=X()*6.283,r=4+X()*12;ve(e.x,e.y+1,.2,Math.cos(n)*r+e.vx*.9,Math.sin(n)*r,.8+X()*.4,.9,we(t/44),1,1)}ve(e.x,e.y+1,0,e.vx,0,.32,8,[1,.95,1],0,1)},salva(e){for(let t=0;t<26;t++){let t=X()*6.283;ve(e.x+Math.cos(t)*1.6,e.y+1+Math.sin(t)*1.6,.2,Math.cos(t)*9+e.vx*.6,Math.sin(t)*9,.5,.6,[.6,1,.95],3,1,8)}P.sac=.4},doble(e){for(let t=0;t<16;t++)ve(e.x+(X()-.5)*1.6,e.y,.2,e.vx*.3+(X()-.5)*5,-3-X()*5,.5,.9,we(X()),1,1);ve(e.x,e.y,.1,e.vx*.4,-1,.4,6,[.75,.9,1],4,1,0,.8)},caida(e){ye(e.x,e.y,e.vx*.8,90,1.5),i.golpe(e.x,1),P.sac=.7}};function R(e,n,i,a,o=0,s={},c=!1){let l=new yo,u=new vf(20,n/i,.1,200),d=e.map(e=>T6(r,f,e));y0(r,s.bio??[1,0,0],s.hora??1,0),d.forEach((t,n)=>{let r=(n-(e.length-1)/2)*o;for(let e=0;e<50;e++)t.posar({x:r-(49-e)*.24,y:0,v:14,vx:14,vy:0,ang:0,angV:0,enSuelo:!0,aire:0,aplasta:0,viva:!0,medidor:.05,racha:0,vitrina:!0,prep:0,...s.s},.2+e/60+(s.t??0),1/60);l.add(t.grupo,...t.bandas)}),a(u),u.updateProjectionMatrix(),c&&(l.overrideMaterial=new tl({color:`#15131f`,side:2}));let p=function(e,n,r,i){let a=new ia(r,i,{samples:4});t.setRenderTarget(a),t.setClearColor(0,0),t.clear(),t.render(e,n);let o=new Uint8Array(r*i*4);t.readRenderTargetPixels(a,0,0,r,i,o),t.setRenderTarget(null),a.dispose();let s=document.createElement(`canvas`);s.width=r,s.height=i;let c=s.getContext(`2d`),l=c.createImageData(r,i);for(let e=0;e<i;e++)l.data.set(o.subarray((i-1-e)*r*4,(i-e)*r*4),e*r*4);return c.putImageData(l,0,0),s}(l,u,n,i);return d.forEach(e=>e.quitar()),p}let Ee=new yo,z=[],rt=()=>{let e=z.pop();e&&(e.visible=!0,t.render(Ee,l),e.visible=!1)},it=new W;return{R:t,U:r,S:c,cam:l,calentar:async function(){await x4();let e=[...p.muestras(),...v.muestras()];Ee.add(...e);for(let t of e)t.visible=!1,t.traverse(e=>{e.frustumCulled=!1});let n=t.getRenderTarget();t.setRenderTarget(h.rt);let r=[t.compileAsync(Ee,l),t.compileAsync(c,l)];t.setRenderTarget(n),await Promise.all(r).catch(()=>{}),z=e},fondo:u,suelo:d,efectos:Te,est:pe,dia:150,pantalla(e,t){return it.set(e,t,0).project(l),[(it.x+1)/2*D,(1-it.y)/2*O,O/P.vh]},get hora(){return re},set hora(e){re=e},get tormenta(){return ie},forzarClima(e){ie=ae=e,F=1e9},get calidad(){return k},ritmo:ge,fijarCalidad(e,t){A=ge.auto=e===`auto`,k=A?t?.[1]??`alta`:e,A&&t&&(ge.escala=t[0]),u.u.uFino.value=ib[k].fino,_e(),ge.reiniciar()},medir:_e,recorrido(e){x=e,e.lugarDe=t=>{let n=ne(t,e.ruta);return n.indexOf(Math.max(...n))},e.bioDe=t=>M[e.lugarDe(t)].base,pe.ran=null,d.cambiar(e),p.vaciar(),i.vaciar(),_.vaciar(),v.vaciar(),y.vaciar(),j.length=0,N.length=0,P.listo=!1,S?.soltar()},personaje(e){C!==e.id&&(C=e.id,S&&(c.remove(S.grupo,...S.bandas),S.quitar()),S=T6(r,f,e),c.add(S.grupo,...S.bandas))},retrato(e,t=192){let[n,r]=m6(e.id).retrato;return R([e],t,t,e=>{e.fov=20,e.position.set(1.9,n*S6*.78+.3,7.1*r),e.lookAt(-.1,n*S6*.84-.12,0)})},figura(e,t,n=560,r=480){return R([e],n,r,e=>{e.fov=20,e.position.set(1.2,2.3,t===`cae`?13:10.8),e.lookAt(-.15,t===`cae`?1.95:1.75,0)},0,{t:4.1,s:t===`cae`?{vitrina:!1,viva:!1,enSuelo:!1,vy:3,vx:8,v:8}:{}})},lamina(e,t,n,r,i,a){return R(e,t,n,i=>{i.fov=14;let a=r*e.length;i.position.set(0,2.4,a/(t/n)/2/Math.tan(7*Math.PI/180)*1.02),i.lookAt(0,1.75,0)},r,i,a)},dibujar(e,n,a,{premio:o=!1,toma:s=`juego`,quieto:f=!1,sinSacudon:C=!1}={}){let w=D/O,A=w<.8,me=!f&&function(e,t){if(re+=e/150*4,(F-=e)<0){ae=ae?0:X()<.55?.75+X()*.25:0;let e=M[pe.lugar??0].tormenta;F=ae?22+X()*14:(40+X()*45)/e,!ae&&ie>.4&&r.noche.value<.4&&(ue=1)}ue=Math.max(0,ue-e/26),u.u.uArco.value=Math.min(1,ue*2.4)*(1-r.noche.value)*T(1-ie*1.6,0,1),ie+=(ae-ie)*Math.min(1,e*.22),oe*=Math.exp(-e*6);let n=!1;if(ie>.6&&X()<e*.09){oe=.55+X()*.3,n=!0,fe=[];let e=(X()-.5)*.7,t=.62,r=null;for(let n=0;n<34;n++)e+=(X()-.5)*.045,t-=.021,fe.push([e,t,1]),n===12+(X()*6|0)&&(r=[e,t,X()<.5?-1:1]),r&&fe.length<58&&(r[0]+=r[2]*.013+(X()-.5)*.02,r[1]-=.013,fe.push([r[0],r[1],.5]))}return n}(n);r.uT.value=a%3600,r.uTor.value=ie;let he=pe.bio=ne(e.x,x.ruta),_e=function(e,t){let[n]=te(e),r=[0,0,0];for(let e of[n+1,Math.max(0,n-1),n])r[e%3]=t(e);return n||(r[2]=t(2)),r}(e.x,x.ruta),Se=pe.lugar=he.indexOf(Math.max(...he)),Ce=M[Se].aire,Te=[0,0,0];he.forEach((e,t)=>{Te[M[t].base]+=e}),String(_e)!==pe.ran&&(pe.ran=String(_e),_e.forEach((e,t)=>r.uBase.value[t].set(+(M[e].base===0),+(M[e].base===1),+(M[e].base===2))),u.pedir([...new Set([Se,..._e])])),y0(r,he,re,ie,_e),u.biomas(he),g.actualizar(he);let R=A?21.5/w:Math.max(19.5,31/w),Ee=A?.23:.28,et=A?.43:.45,z=T((e.v-13)/16,0,1);R*=1+z*.1+T((e.y-x.altura(e.x)-4)*.022,0,.22),s===`inicio`&&(R=A?10.5/w:13,Ee=A?.44:.66,et=A?.57:.42),s===`vitrina`&&(R=A?5.6/w:8.4,Ee=A?.47:o?.5:.7,et=A?.56:o?.42:.33);let tt=P.listo?1-Math.exp(-n*(s===`juego`?2.6:3.4)):1;P.vh+=(R-P.vh)*tt,P.fx+=(Ee-P.fx)*tt,P.fy+=(et-P.fy)*tt;let nt=P.vh/2/rb,it=nt*(s===`vitrina`?.07:.125),at=s===`vitrina`?e.y:E(x.altura(e.x),e.y,.45),ot=P.listo?1-Math.exp(-n*7):1;P.listo||(P.y=at),P.y+=(at-P.y)*ot+(P.listo?e.vy*n*.55:0),P.listo=!0,P.sac*=Math.exp(-n*7);let st=C?0:P.sac;P.x=e.x+P.vh*w*(.5-P.fx),l.aspect=w,l.position.set(P.x+(X()-.5)*st,P.y+it+(X()-.5)*st,nt),l.far=nt+60,l.near=Math.max(1,nt-32),l.updateProjectionMatrix(),l.projectionMatrix.elements[9]=-(P.fy*2-1+it/(P.vh/2)),l.projectionMatrixInverse.copy(l.projectionMatrix).invert(),l.updateMatrixWorld();let ct=Math.min(O,D*1.5),lt=A?.43:.4;u.u.uAsp.value.set(D/ct,O/ct,lt,0);let ut=function(e){let t=(e%4+4)%4,n=t>2.8&&t<3.85;return{y:n?E(.12,.62,Math.sin((t-2.8)/1.05*Math.PI)):t>=3.85?E(-.2,.1,(t-3.85)/.15):t<1.3?E(.1,.56,t/1.3):E(.56,-.2,((t-1.3)/1.5)**1.35),luna:n}}(re),dt=A?.14:.2*D/ct;r.uSol.value.set(dt,ut.y*(1-lt)*O/ct*(A?1:1.25)),r.uLuna.value=+!!ut.luna,r.uLuzDir.value.set(.55,T(.35+ut.y,.3,.85),.5).normalize();let ft=x.pendiente(e.x);se+=(T((e.y-x.altura(e.x))*.004+ft*.02,-.04,.05)-se)*Math.min(1,n*1.5),u.u.uVert.value=se,u.u.uCam.value=P.x,u.u.uRayo.value=oe;let pt=P.vh*w/2+8,mt=P.x-pt,ht=P.x+pt;d.actualizar(mt,ht),m.vaciar(),p.actualizar(x,mt,ht,a,m),e.enSuelo&&!e.cinta&&e.viva&&!(e=>x.abismoEn(e))(e.x)?i.pisar(e.x,.72+.2*Math.sin(e.x*1.7)*Math.sin(e.x*.43),.46+.16*Math.sin(e.x*.31),Math.sin(e.x*.23)*.5+Math.sin(e.x*.09)*.4):i.pisar(e.x,0,0,0),s!==`vitrina`&&v.paso(x,mt,ht,e,(t,n,r,i,a)=>{_.soltar(t,n,r,e.vx*.7,a===2?12:15,.17,i,.75),ye(t,n+.3,e.vx*.5,10,.8,r)}),_.paso(x,Math.min(n,.034),mt-6),y.paso(x,mt,ht,e,n,a),e.vitrina=s!==`juego`&&(s===`vitrina`||e.enSuelo&&e.v<13),e.prep=e.enSuelo&&!e.cinta&&(x.abismos.some(t=>t.a>e.x&&t.a-e.x<5.5)||x.piedras.some(t=>!t.rota&&t.x>e.x&&t.x-e.x<5.5))?1:0,S.posar(e,a,Math.min(n,.04));let gt=Math.max(0,e.y-x.altura(e.x)),_t=x.abismoEn(e.x);r.uSombra.value.set(e.x,e.y,_t?0:Math.max(0,1-gt*.16));let vt=+(e.racha>0);r.uFaro.value.set(1,.8,.95,vt*.16+r.noche.value*.07);for(let e of x.chispas)if(!e.tomada&&e.x>mt&&e.x<ht&&e.y!==null){let t=1+.16*Math.sin(a*5+e.x);m.poner(e.x,e.y+Math.sin(a*2.6+e.x*.5)*.08,0,1.75*t,1,.84,.42,1,1,1)}for(let e of x.corrientes)if(e.b>mt&&e.a<ht)for(let t=0;t<46;t++){let n=(t*.137+a*(.32+t%5*.05))%1,r=E(e.a,e.b,t*.618%1)+Math.sin(n*9+t)*.7;m.poner(r,e.y-9+n*19,t%3-1,t%4?.5:1.5,.75,.97,1,Math.sin(n*3.14)*.75,t%4?3:1,.7)}if(n>0)for(let e of x.peligros)e.tipo===`rueda`&&!e.rota&&e.v&&e.alto<.25&&e.x>mt&&e.x<ht&&X()<n*24&&ye(e.x-e.r,x.altura(e.x),e.v*.6,3,.55);if(I+=(+(e.racha>0)-I)*Math.min(1,n*4),j.unshift([e.x,e.y+.5*S6]),j.length>56&&j.pop(),b.malla.visible=I>.02,b.malla.visible){for(let e=0;e<56;e++){let t=j[Math.min(e,j.length-1)],n=(1-e/56)*1.05+.08;b.poner(e,t[0],t[1]+Math.sin(e*.35-a*9)*.1,-.2,0,n,.1)}b.u.uO.value=I*.55,b.subir(),m.poner(e.x,e.y+1.2,-.6,9,1,.8,.95,.4*I)}if(e.enSuelo&&e.viva&&n>0){let t=ib[k].part*n*60,r=T((e.v-9)/13,.12,1.5);if(e.cinta)for(let n=0;n<2;n++)X()<t*.5&&ve(e.x-.7,e.y+.05,.3,e.vx*.3+(X()-.5)*4,X()*5,.5,.6,e.cinta.tipo===`manta`?[.7,.95,1]:we(X()),1,1,9);else{let n=t*(1.2+r*4.2);ye(e.x-1-X()*.5,e.y,e.vx,Math.floor(n+X()),.35+r*.62)}}if(n>0&&Te[0]>.4){for(let e=0;e<2;e++)if(X()<n*26*ib[k].part){let e=X()*13-1,t=P.x+(X()-.35)*P.vh*w*1.1;x.abismoEn(t)||ve(t,_2(x,t,e)+.12,e,9+X()*7,x.pendiente(t)*11,.7+X()*.5,.9+X()*1.6,be().map(e=>Math.min(1,e*1.1)),5,0,0,.42)}}if(n>0&&Ce===`nieve`&&e.viva&&(ce-=n)<0){ce=1.5;for(let t=0;t<4;t++)ve(e.x+.75,e.y+2.5,.4,e.vx*.86+X(),.5+X()*.6,.6+X()*.3,.4+t*.16,[.95,.98,1],7,0,-.4,.5)}e.racha>0&&X()<.5&&ve(e.x-X()*2,e.y+X()*2.4,.3,e.vx*.4,(X()-.5)*3,.7,.8,we(X()),1,1);for(let t=N.length-1;t>=0;t--){let r=N[t];if(r.vida-=n,r.vida<=0){N[t]=N[N.length-1],N.pop();continue}r.vy-=r.g*n,r.x+=r.vx*n,r.y+=r.vy*n;let i=r.vida/r.v0,a=r.forma===4||r.forma===0?1.4-i*.8:r.forma===7?1.7-i*.9:r.forma===5?1:.4+i*.6;m.poner(r.x,r.y,r.z,r.tam*a,r.col[0],r.col[1],r.col[2],Math.min(1,i*1.6)*r.a,r.forma,r.suma,r.forma===5?Math.atan2(r.vy-e.vy*.5,r.vx-e.vx*.92):r.forma===7?r.k:0)}let yt=M[Se].llueve?.45:0,bt=Math.max(yt,T(ie*1.6-.5,0,1)),xt=Te[2]>.5&&!M[Se].llueve,St=xe[Ce],Ct=P.vh*w+6,wt=P.vh+6,Tt=ee.length*ib[k].part;for(let e=0;e<Tt;e++){let t=ee[e],i=s===`vitrina`?t.z*9-9:t.z*16-6,o=bt>.1&&e%3,c=St&&e%St[1]===0&&!o,l=o?xt?[-14,-9-t.k*5]:Ce===`brasas`?[-5,-5]:[-9,-34]:c?[-St[3]*(.7+t.k),St[4]*(.6+t.k)+Math.sin(a*1.7+e)*.8]:Ce===`brasas`?[-1.5-t.k*2,1.6+t.k*3.2]:[-1.2-t.k*1.4,xt?-1.5-t.k*1.3:Math.sin(a+e)*.3];t.x+=l[0]*n/Ct,t.y+=l[1]*n/wt;let u=((t.x-P.x*(1+i*.012)/Ct)%1+1)%1,d=((t.y-P.y/wt)%1+1)%1,f=P.x-Ct/2+u*Ct,p=P.y+(.5-P.fy)*P.vh-wt/2+d*wt;if(o)xt?m.poner(f,p,i,.35+t.k*.4,1,1,1,.8*bt,3,0):Ce===`brasas`?m.poner(f,p,i,.24+t.k*.4,.5,.44,.48,.7*bt,3,0):m.poner(f,p,i,1.9,.82,.9,1,.34*bt,2,.4);else if(c){let n=St[0][e%St[0].length],o=1-r.noche.value*.4;m.poner(f,p,i,St[2]*(.8+t.k*.8),n[0]*o,n[1]*o,n[2]*o,.95,6,0,a*(1+t.k*2)+e)}else if(Ce===`brasas`)e%2&&m.poner(f+Math.sin(a*2+e)*.4,p,i,.16+t.k*.34,1,.5+t.k*.3,.18,.6+.4*Math.sin(a*7+e*3),+(t.k<.2),1);else if(xt)m.poner(f,p,i,.2+t.k*.28,1,1,1,.75,3,.3);else if(Ce===`luces`){if(e%4==0){let n=e%3==0?[.3,1,1]:e%3==1?[1,.4,.85]:[1,.85,.5];m.poner(f,p,i-4,.7+t.k*1.6,...n,.1+.1*Math.sin(a+e),3,1)}}else r.noche.value>.4?m.poner(f,p,i,.55,1,.9,.5,(.5+.5*Math.sin(a*2+e*2))*.75*r.noche.value*(e%3?0:1),0,1):e%3==0&&m.poner(f,p,i,.06+t.k*.09,1,.95,.82,.5,3,.4)}if(oe>.06)for(let[e,t,n]of fe){let r=P.x+e*P.vh*w,i=P.y+(.5-P.fy)*P.vh+(t-.5)*P.vh;m.poner(r,i,-14,1.1*n+.5,1,1,1,Math.min(1,oe*2.2),0,1),m.poner(r,i,-14,4*n,.6,.7,1,oe*.3,0,1)}n>0&&M[Se].fuegos&&r.noche.value>.55&&ie<.4&&(de-=n)<0&&(de=.7+X()*1.8,L(P.x+(X()-.35)*P.vh*w*.9,P.y+(.5-P.fy)*P.vh+P.vh*(.12+X()*.28),-13));let Et=s===`juego`&&!C?T((e.v-19)/9,0,1):0;if(n>0&&Et>0&&X()<Et*.8&&ve(P.x+P.vh*w*.55,P.y+(X()-.35)*P.vh*.8,2+X()*3,e.vx-26-X()*16,0,.5,2.6+X()*2,[1,1,1],5,1,0,.16+Et*.16),n>0&&e.viva&&!e.enSuelo&&e.angV>3)for(let t of[-1,1])ve(e.x+Math.cos(e.ang)*t*1.5,e.y+.5+Math.sin(e.ang)*t*1.5,.3,e.vx*.75,e.vy*.6,.42,.62,t>0&&e.orden?.[Math.floor(e.vuelta/6.2832)%e.orden.length].id!==`cometa`?[1,.92,.62]:we(a*.7+t*.2),1,1,2);m.mat.uniforms.uPx.value=O*t.getPixelRatio()/2/rb,m.subir();let en=T((e.v-17)/11,0,1)*(s===`juego`&&!C&&!f&&ib[k].fino?1:0);le+=(en-le)*Math.min(1,n*4);let tn=x.pendiente(e.x),nn=Math.hypot(1,tn);return h.u.uBar.value.set(.02*le/nn*Math.min(1,1.2/w),.02*le*tn/nn*w*Math.min(1,1.2/w)),h.u.uCam.value.set(l.near,l.far,nt),h.u.uQuieto.value=+!!C,ge.empieza(),ib[k].fino&&u.rayos(),o2&&u.pintar(),t.setRenderTarget(h.rt),rt(),t.clear(),t.render(c,l),h.revelar(),ge.termina(),me}}}(Q(`lienzo`)),bx=`inicio`,$,xx,Sx={},Cx=!1,wx=!1,Tx=!1,Ex=0,e5=0,t5=null,n5=v(),r5=null,i5=0,a5=-1,o5=0,s5=0,c5=e=>{m.ajustes.vibracion&&navigator.userActivation?.hasBeenActive!==!1&&navigator.vibrate?.(e)},l5=function(e,t,n,r){let i={},a=(e,t)=>i[e]!==t&&(i[e]=t,Q(e).textContent=t,!0),o=(e,n=1.3)=>{t.matches||e.animate([{scale:n},{scale:1}],{duration:320,easing:`cubic-bezier(.16,1,.3,1)`})},s,c,l,u,d,f,p={},m=0,h=0,g=0,_=0,v=0,y=!1,b=[],x=0,S=0,C=0,w=!1,T=0,E=0;function D(e,t){let n=document.createElement(`span`);return n.innerHTML=`${ix(t)}<small></small>`,Q(`poderes`).append(n),p[e]={d:n,txt:n.lastChild,e:``,t:``,f:-1,tic:9}}function O(e,t,n,r){e.e!==t&&(e.e=t,e.d.dataset.e=t,o(e.d,1.3)),e.t!==n&&(e.t=n,e.txt.textContent=n);let i=Math.round(r*100)/100;e.f!==i&&(e.f=i,e.d.style.setProperty(`--f`,i))}function k(e,t,n=``){let r=Q(`corto`);r.className=`corto`,r.offsetWidth,r.innerHTML=ix(e)+`<span>${t}</span>`,r.className=`corto ver ${n}`,S=1.25}function A(e,t,n){b.push([e,t,n])}function j(e,t,n,r,i,a,o){let s=g,c=i.getBoundingClientRect(),l=document.createElement(`span`);l.className=`vuelo `+t,l.innerHTML=e,Q(`vuelos`).append(l);let u=c.left+c.width/2,d=c.top+c.height/2;_++,l.animate([{transform:`translate(${n}px,${r}px) translate(-50%,-50%) scale(1.1)`},{transform:`translate(${n+(u-n)*.25}px,${r+(d-r)*.5-30}px) translate(-50%,-50%) scale(1.25)`,offset:.45,easing:`cubic-bezier(.5,0,.9,.4)`},{transform:`translate(${u}px,${d}px) translate(-50%,-50%) scale(.6)`,opacity:.9}],{duration:a,easing:`cubic-bezier(.16,1,.3,1)`,fill:`both`}),setTimeout(()=>{l.remove(),_--,s===g&&o()},a)}return{empezar(e,t,r,o,T,E){s=e,c=t,l=o,d=t?[]:T,u=E,f=d.map((e,t)=>E()[t]>=e.meta),g++,m=h=_=v=0,y=!1,b=[],x=S=C=0,w=!1;for(let e in i)delete i[e];Q(`poderes`).replaceChildren(),Q(`vuelos`).replaceChildren(),p={},Q(`racha-f`).hidden=t,Q(`racha-f`).dataset.e=`carga`,r.fis.embiste&&!t&&D(`embiste`,`embiste`),r.fis.doble&&D(`doble`,`doble`);for(let e of[`logro`,`corto`,`combo`,`vueltas-n`])Q(e).classList.remove(`ver`);Q(`combo`).className=`combo`,Q(`hud`).classList.remove(`racha`,`batido`),Q(`h-rec`).textContent=!t&&o?`Récord ${cx(o)}`:``,t&&a(`h-pts`,`Modo calma`),p.embiste&&setTimeout(()=>{s===e&&(k(`embiste`,`Embestida lista`),n.sonar(`lista`))},900)},evento(r,a){if(r===`chispa`){if(t.matches||_>9){o(Q(`h-cuenta`),1.12);return}let[n,r]=e.pantalla(a.x,a.y);m++,j(ax,`v-ch`,n,r,Q(`h-cuenta`).firstElementChild,460,()=>{m--,o(Q(`h-cuenta`),1.14)})}else if(r===`truco`){let e=Q(`combo`),t=s.combo.reduce((e,t)=>e+t.puntos,0),n=s.combo.length;e.firstElementChild.textContent=a.nombre,e.lastElementChild.textContent=c?``:n>1?`${t} × ${n}`:`+${t}`,e.className=`combo ver vivo`+(n>2?` gran`:``),o(e,1.25),C=0}else if(r===`combo`){let e=Q(`combo`),n=a.suma;if(e.className=`combo ver cobra`+(a.n>2?` gran`:``),e.firstElementChild.textContent=a.n>1?`Combo de ${a.n}`:a.trucos[0].nombre,e.lastElementChild.textContent=c?``:`+${cx(n)}`,o(e,1.35),C=.75,!c){if(t.matches)o(Q(`h-pts`));else{h+=n;let t=g;setTimeout(()=>{if(t!==g)return;let r=e.lastElementChild.getBoundingClientRect();j(`+${cx(n)}`,`v-pt`,r.left+r.width/2,r.top+r.height/2,Q(`h-pts`),480,()=>{h-=n,o(Q(`h-pts`),1.35)})},520)}}}else r===`giro`?(a.truco.desde||a.n>1)&&k(`giro`,a.truco.nombre):r===`trucoNuevo`?A(`giro`,`¡${a.nombre}!`,a.texto):r===`ojo`?A(a.tipo,...a.tipo===`rueda`?[`Roca que rueda`,`Saltala cuando la tengas cerca`]:[`Erizo volador`,`No saltes: pasá por abajo`]):r===`racha`?(Q(`hud`).classList.add(`racha`),k(`racha`,`¡Racha de luz!`,`oro`)):r===`finRacha`?(Q(`hud`).classList.remove(`racha`),n.sonar(`gasta`)):r===`objeto`?k(a.tipo,_x[a.tipo]):r===`finObjeto`?n.sonar(`gasta`):r===`salva`?k(`burbuja`,`Te salvó`):r===`doble`?w=!0:r===`rompe`?p.embiste&&s.racha<=0&&s.amparo<=0&&s.embiste===0&&p.embiste.e!==`gasta`&&k(`embiste`,`¡Embestida!`,`oro`):r===`caida`&&(Q(`hud`).classList.remove(`racha`),Q(`vueltas-n`).classList.remove(`ver`),i.gira=!1,Q(`combo`).classList.contains(`vivo`)&&(Q(`combo`).className=`combo ver roto`,C=.7))},paso(t,g){let _=s.e;if(he.w,i.dist!==(i.dist=Math.floor(_.dist))&&a(`h-dist`,cx(_.dist)),c||a(`h-pts`,`${cx(Math.max(0,_.puntos-h))} puntos`),a(`h-ch`,cx(_.chispas-m)),!c&&!y&&l>0&&_.puntos>l&&(y=!0,Q(`hud`).classList.add(`batido`),Q(`h-rec`).innerHTML=lx(`corona`)+`Récord nuevo`,A(`bandera`,`¡Récord nuevo!`,`Pasaste los ${cx(l)} puntos`)),v++%20==0&&d.length){let e=u();d.forEach((t,n)=>{!f[n]&&e[n]>=t.meta&&(f[n]=!0,A(sx(t.tipo),`Meta cumplida`,t.texto))})}if(x>0)(x-=g)<=.3&&Q(`logro`).classList.remove(`ver`);else if(b.length){let[e,t,i]=b.shift(),a=Q(`logro`);a.innerHTML=`${ix(e)}<p><b>${t}</b><span>${i}</span></p>`,a.classList.add(`ver`),x=3,n.sonar(t.includes(`écord`)?`record`:`meta`),r([12,40,18])}if(!c){let e=s.racha>0,t=e?`uso`:s.medidor>.82?`casi`:`carga`,r=Q(`racha-f`);i.racha!==t&&(i.racha=t,r.dataset.e=t,Q(`medidor`).classList.toggle(`plena`,e),t!==`carga`&&o(r,1.12),t===`casi`&&n.sonar(`tic`)),a(`racha-t`,e?`Racha ${Math.ceil(s.racha)} s`:t===`casi`?`¡Casi racha!`:``),Q(`medidor`).firstElementChild.style.transform=`scaleX(${e?s.racha/s.equipo.racha:s.medidor})`}if(p.embiste&&(s.embiste>0?O(p.embiste,`lista`,`Lista`,1):O(p.embiste,`gasta`,`Usada`,0)),p.doble){let e=p.doble;s.doble>0?(w&&(w=!1,k(`doble`,`Salto listo`),n.sonar(`lista`)),O(e,!s.enSuelo&&s.aire>.16?`ahora`:`lista`,!s.enSuelo&&s.aire>.16?`¡Tocá!`:`Listo`,1)):O(e,`gasta`,`Usado`,0)}for(let e of[`iman`,`pluma`,`burbuja`]){let t=p[e];if(s[e]>0){t??=D(e,e);let r=s[e]<2.2;O(t,r?`urge`:`uso`,`${Math.ceil(s[e])} s`,s[e]/s.equipo[e]);let i=Math.ceil(s[e]*2);r&&i<t.tic&&n.sonar(`tic`),t.tic=i}else t&&(t.d.remove(),delete p[e])}let[j,M,N]=e.pantalla(t.x,t.y+1.35);T=Math.round(j),E=Math.round(M),Q(`cerca`).style.transform=`translate(${T}px,${E}px)`,Q(`cerca`).classList.toggle(`lado`,E-N*3<(he.w>he.h?130:250)),Q(`cerca`).style.setProperty(`--u`,`${Math.round(N)}px`),Q(`cerca`).style.setProperty(`--lx`,`${Math.max(0,92-T)}px`);let ee=Math.floor((s.vuelta+.95)/gx),P=s.viva&&!s.enSuelo&&s.vuelta>.7;i.gira!==P&&(i.gira=P,Q(`vueltas-n`).classList.toggle(`ver`,P)),P&&a(`vueltas-n`,ee?`×${ee}`:``)&&ee&&o(Q(`vueltas-n`),1.8),C>0&&(C-=g)<=0&&(Q(`combo`).className=`combo`),S>0&&(S-=g)<=0&&(Q(`corto`).className=`corto`)},fiesta(e){if(t.matches)return;let n=e.getBoundingClientRect(),r=[`#ffb13d`,`#ff7a5c`,`#38c9b4`,`#9a86f5`,`#fff`];for(let e=0;e<26;e++){let t=document.createElement(`span`);t.className=`vuelo papel`,t.style.background=r[e%5],Q(`vuelos`).append(t);let i=n.left+n.width*Math.random(),a=n.top+n.height/2,o=(Math.random()-.5)*260,s=-60-Math.random()*150;t.animate([{transform:`translate(${i}px,${a}px) rotate(0)`},{transform:`translate(${i+o*.7}px,${a+s}px) rotate(${o*2}deg)`,offset:.35,easing:`cubic-bezier(.4,0,.8,.6)`},{transform:`translate(${i+o}px,${a+260}px) rotate(${o*5}deg)`,opacity:0}],{duration:1300+Math.random()*700,easing:`cubic-bezier(.16,1,.3,1)`,fill:`both`}).onfinish=()=>t.remove()}}}}(yx,vx,Cb,c5);function u5(e,t){yx.efectos[e]&&yx.efectos[e]($,t),$!==xx&&(l5.evento(e,t),e===`aterriza`?(E8(`aterriza`,t.fuerza),t.perfecto&&E8(`perfecto`),c5(t.perfecto?14:8)):e===`giro`?(E8(`giro`,t.n),c5(6)):e===`cinta`?E8(t.tipo===`manta`?`manta`:`cinta`):e===`combo`?t.n>1&&E8(`combo`,t.n):e===`racha`?(E8(`racha`),c5([15,40,25])):e===`caida`?(E8(`caida`),c5([40,30,60]),i5=vx.matches?.5:1.05):e===`rompe`?(E8(`rompe`),c5(22)):e===`salva`?(E8(`salva`),c5(30)):e===`objeto`?(E8(`objeto`),c5(12)):e===`doble`?E8(`giro`,3):E8(e))}var d5=new Map;function f5(e,t){let n=v(),r=n.id+t;d5.has(r)||d5.set(r,yx.figura(n,t));let i=Q(e).getContext(`2d`);i.clearRect(0,0,560,480),i.drawImage(d5.get(r),0,0)}var p5=ee(),m5,h5=()=>{m5=ee(Math.random,[p5(0),p5(1),$?.t.lugarDe?.($.x)]),yx.fondo.reserva=[m5(0)]},g5=e=>new se({semilla:Math.random()*2**31|0,fis:v().fis,equipo:Object.fromEntries([`iman`,`pluma`,`burbuja`,`racha`,`tabla`].map(e=>[e,(e=>ie.find(t=>t.id===e).valores[_(e)])(e)])),zen:e,suave:m.bajadas<3?250:0,ruta:p5,emitir:u5}),_5=[`inicio`,`personajes`,`taller`,`metas`];function v5(e){e!==`juego`&&Q(`vuelos`).replaceChildren(),bx=e,i5=0,document.body.dataset.vista=e;for(let t of _5)Q(t).hidden=t!==e;Q(`hud`).hidden=e!==`juego`;for(let e of[`pausa`,`fin`,`ajustes`,`premio`])Q(e).hidden=!0;document.body.classList.remove(`festejo`),document.querySelectorAll(`[data-ir]`).forEach(t=>t.dataset.ir===e?t.setAttribute(`aria-current`,`page`):t.removeAttribute(`aria-current`)),wx=!1,e!==`juego`&&(fx(),$===xx&&xx||(xx===null&&(p5=m5,h5()),$=xx=new se({semilla:21+(Math.random()*40|0),fis:{...j[0].fis,tol:9},zen:!0,ruta:p5,emitir:u5}),Sx={},yx.recorrido($.t),t5=null),e===`personajes`?S5(n5):(n5=v(),yx.personaje(n5)),e===`taller`&&y5(),e===`metas`&&function(){let e=u(m.nivel);Q(`metas-hoja`).innerHTML=`<h2>${e.length?`Nivel ${m.nivel}`:`Todas cumplidas`}</h2><ul class="metas" id="mm"></ul>${e.length?`<p class="premio-niv">Premio al completar las tres: ${ax}${d(m.nivel)}</p>`:``}<div class="sumas"><p><b>${cx(m.record)}</b><span>mejor puntaje</span></p><p><b>${cx(m.recordDist)}</b><span>más metros</span></p><p><b>${cx(m.bajadas)}</b><span>bajadas</span></p></div><h2>El camino</h2>${function(){let e=Array.from({length:l},(e,t)=>{let n=t/4|0,r=t%4;return[15+(n%2?3-r:r)*23.3,8+n*16.6+Math.sin((r+.5)/4*Math.PI)*3.2]}),t=e=>[e[0]*3.6,e[1]*5.6],n=e.reduce((n,r,i)=>{let[a,o]=t(r);if(!i)return`M${a} ${o}`;let[s,c]=t(e[i-1]);return n+(i%4?`S${a-(a-s)*.5} ${o} ${a} ${o}`:`C${s+(s>180?52:-52)} ${c+14} ${a+(s>180?52:-52)} ${o-14} ${a} ${o}`)},``);return`<ol class="camino"><svg class="pista" viewBox="0 0 360 560" preserveAspectRatio="none" aria-hidden="true"><path d="${n}" fill="none" stroke="var(--pista)" stroke-width="20" stroke-linecap="round"/><path d="${n}" fill="none" stroke="var(--huella)" stroke-width="2.5" stroke-dasharray="1 9" stroke-linecap="round"/></svg>${e.map(([e,t],n)=>{let r=n+1,i=n&&j.find(e=>e.nivel===r);return`<li class="${r<m.nivel?`si`:r===m.nivel?`hoy`:``} ${i?`quien`:``}" style="--x:${e};--y:${t}${i?`;--a:${i.color2};--b:${i.pluma}`:``}">${i?`<img src="${ux[i.id]??``}" alt="${i.nombre}"><b>${r}</b>`:r}</li>`}).join(``)}</ol>`}()}<p>${j.filter(e=>e.nivel>m.nivel).map(e=>`${e.nombre} se suma en el nivel ${e.nivel}`).join(`, `)||`Ya podés sumar a todo el equipo`}.</p>`,dx(Q(`mm`),e,m.metas)}())}var y5=()=>function(e,t){let n=i,r=m.vueltas>=n.max,a=(e,t,n,r,i,a,o)=>`<li class="mejora"><span class="cara" style="--a:${px[e][0]};--b:${px[e][1]}">${ix(e)}</span><div><h2>${t}</h2><p>${n}</p>${o}<div class="pasos" role="img" aria-label="${r} de ${i}">${Array.from({length:i},(e,t)=>`<i class="${t<r?`si`:``}"></i>`).join(``)}</div></div><button class="precio" data-id="${e}" ${a===null?`disabled`:m.chispas<a?`aria-disabled="true" data-falta="${a-m.chispas}"`:``} aria-label="${a===null?`${t}: al máximo`:`Mejorar ${t} por ${a} estrellas`}">${a===null?`Al tope`:ax+cx(a)}</button></li>`;Q(`mejoras`).innerHTML=ie.map(e=>{let t=_(e.id),n=e.valores[t+1];return a(e.id,e.nombre,e.texto,t,e.precios.length,e.precios[t]??null,`<p><b>${mx(e.valores[t])}${e.unidad===`°`?`°`:` s`}</b>${n===void 0?``:` y pasa a ${mx(n)}${e.unidad===`°`?`°`:` s`}`}</p>`)}).join(``)+a(`vuelta`,n.nombre,n.texto,m.vueltas,n.max,r?null:n.precio,`<p><b>Tenés ${m.vueltas}</b></p>`),Q(`mejoras`).querySelectorAll(`button`).forEach(n=>{n.onclick=()=>n.dataset.id===`vuelta`?t():e(n.dataset.id)})}(e=>{b5(function(e){let t=ie.find(t=>t.id===e),n=_(e),r=t.precios[n];return r===void 0||m.chispas<r?!1:(m.chispas-=r,m.mejoras[e]=n+1,h(),!0)}(e),e)},()=>b5(m.vueltas>=i.max||m.chispas<i.precio?!1:(m.chispas-=i.precio,m.vueltas++,h(),!0),`vuelta`));function b5(e,t){if(E8(e?`compra`:`no`),c5(12),!e){let e=document.querySelector(`.precio[data-id=${t}]`);return x5(e),w7(`Te faltan ${cx(e.dataset.falta)} estrellas`)}y5(),fx();let n=document.querySelector(`.precio[data-id=${t}]`);n.focus({preventScroll:!0}),n.closest(`li`).classList.add(`recien`),l5.fiesta(n)}var x5=e=>{vx.matches||e.animate([{translate:0},{translate:`-7px`},{translate:`6px`},{translate:`-3px`},{translate:0}],{duration:300})};function S5(e){n5=e,yx.personaje(e),hx(e)}function C5(e){Q(`velo`).classList.add(`visible`),E8(`paso`),setTimeout(()=>{e(),requestAnimationFrame(()=>setTimeout(()=>Q(`velo`).classList.remove(`visible`),40))},vx.matches?0:240)}function w5(e=!1,t=!1){if(d8(),Tx=e,xx){let e=p5,t=Math.floor(Math.max(0,$.x)/520),n=$.t.lugarDe($.x)===e(t)?t:t+1;p5=t=>e(t+n)}v5(`juego`),t&&(p5=m5,h5()),$=g5(e),xx=null,yx.personaje(v()),yx.recorrido($.t),yx.hora=C()?f7:yx.hora%4>2.6?.75:yx.hora,t5=null,e5=0,r5=null,i5=0,Cx=!1,a5=-1,o5=m.tutorial?9:0,Q(`guia`).classList.remove(`ver`),l5.empezar($,e,v(),m.record,u(m.nivel),t7),s5=0,Q(`regreso`).classList.remove(`ver`)}function T5(){bx===`juego`&&$.viva&&!wx&&(wx=!0,s5=0,Q(`regreso`).classList.remove(`ver`),E8(`abre`),Cx=!1,dx(Q(`metas-pausa`),Tx?[]:u(m.nivel),t7()),Q(`metas-pausa`).hidden=Tx,f5(`pa-fig`,`feliz`),Q(`pausa`).hidden=!1,Q(`seguir`).focus({preventScroll:!0}),S8(0))}var E5=()=>{Q(`pausa`).hidden=!0,wx=!1,t5=null,s5=1.5},e7={chispasT:`chispas`,piruetasT:`piruetas`,farolesT:`faroles`,cintaM:`cintaM`,rotas:`rotas`,mantas:`mantas`,corrientes:`corrientes`,noche:`noche`},t7=()=>u(m.nivel).map((e,t)=>{let n=e7[e.tipo];return Math.floor(n?m.metas[t]+$.e[n]:Math.max(m.metas[t],$.e[e.tipo]))});function n7(){!Tx&&!r5&&y($.e),Tx&&(m.chispas+=$.e.chispas,h()),C5(()=>v5(`inicio`))}function r7(e,t){if(vx.matches||t<5){e.textContent=cx(t);return}let n=performance.now();(function r(i){let a=Math.min(1,(i-n)/700);e.textContent=cx(t*(1-(1-a)**3)),a<1&&e.isConnected&&requestAnimationFrame(r)})(n)}var i7=[{si:()=>$.x>38&&$.enSuelo,gesto:`toca`,texto:matchMedia(`(hover: hover) and (pointer: fine)`).matches?`Hacé clic o apretá espacio para saltar`:`Tocá para saltar`,ya:()=>!$.enSuelo&&$.aire>.1&&$.vy>2},{si:()=>$.enSuelo&&$.x>85&&$.velocidad>13,gesto:`manten`,texto:`Saltá y mantené apretado para girar`,ya:()=>$.e.piruetas>0||$.vuelta>5},{si:()=>$.vuelta>4||$.enSuelo&&$.e.piruetas,gesto:`solta`,texto:`Soltá para caer derecho`,ya:()=>$.enSuelo&&$.e.piruetas>0},{si:()=>$.t.piedras.some(e=>e.x>$.x&&e.x-$.x<32),gesto:`toca`,texto:`Saltá las piedras`,ya:()=>!$.t.piedras.some(e=>e.x>$.x&&e.x-$.x<32)}],a7=e=>({x:e.x,y:e.y,ang:e.ang}),o7={};function s7(e){requestAnimationFrame(s7),yx.ritmo.calma=bx!==`juego`||wx||!Q(`fin`).hidden;let t=yx.ritmo.paso(e);t!==null&&!document.hidden&&!c7&&function(e){if(C()&&(bx===`juego`?!wx&&yx.hora%4<1.6&&(yx.hora+=e*.053):yx.hora=3.3+Math.sin(Ex*.03)*.25),s5>0){let t=Math.ceil(s5/.5);s5-=e;let n=Q(`regreso`);n.dataset.n===String(t)&&n.classList.contains(`ver`)||(n.dataset.n=t,n.textContent=t,n.classList.remove(`ver`),n.offsetWidth,n.classList.add(`ver`),E8(`tic`)),s5<=0&&n.classList.remove(`ver`)}let t=wx||s5>0||!Q(`ajustes`).hidden&&bx===`juego`;if(!t){for(Ex+=e,e5+=e;e5>=oe;)t5=a7($),u7($.t),$.noche=yx.U.noche.value,$===xx?(p7++%6==0&&(m7=ce($,Sx)),$.paso(bx===`personajes`||!Q(`premio`).hidden?!1:m7)):$.paso(Cx&&!r5),e5-=oe;i5>0&&(i5-=e)<=0&&function(){let e=!$.yaSiguio&&m.vueltas>0,t=$.e,n=JSON.parse(JSON.stringify(m));r5=y(t),r5.antesDeCerrar=n,!m.tutorial&&$.e.piruetas&&(m.tutorial=!0),h(),Q(`f-tit`).textContent={abismo:`Te llevó el viento`,borde:`Casi llegás`,cabeza:`Caíste de cabeza`,piedra:`Piedra en el camino`,rueda:`Te llevó la roca`,erizo:`Saltaste de más`,torcido:`Aterrizaje torcido`}[$.causa],Q(`f-rec`).hidden=!(r5.nuevoRecord&&n.record>0),r7(Q(`f-pts`),t.puntos),r7(Q(`f-dist`),t.dist),r7(Q(`f-ch`),t.chispas),dx(Q(`metas-fin`),r5.metas,r5.ahora,r5.cumplidas,r5.antes);let r=r5.subio&&j.find(e=>e.nivel===m.nivel);Q(`f-subio`).hidden=!r5.subio,Q(`f-subio`).textContent=r5.subio?`${m.nivel>l?`¡Completaste todas las metas!`:`¡Subiste al nivel ${m.nivel}!`} +${r5.premio} estrellas${r?`. ${r.nombre} te espera en Equipo`:``}`:``,r5.subio?setTimeout(()=>{E8(`nivel`),l5.fiesta(Q(`f-subio`))},700):r5.cumplidas.length&&setTimeout(()=>E8(`meta`),450),Q(`f-rec`).hidden||setTimeout(()=>{E8(`record`),l5.fiesta(Q(`f-rec`))},250),f5(`f-fig`,Q(`f-rec`).hidden&&!r5.subio?`cae`:`feliz`),Q(`vuelta`).hidden=!e,Q(`vuelta`).innerHTML=`Seguir desde acá (${m.vueltas})`,Q(`vuelta`).setAttribute(`aria-label`,`Seguir desde acá. Te quedan ${m.vueltas}`),Q(`fin`).hidden=!1,Q(`fin`).scrollTop=0,Q(`otra`).focus({preventScroll:!0})}(),bx===`juego`&&o5<9&&$.viva&&function(){let e=i7[o5],t=Q(`guia`);!e||Tx?(o5<9&&(o5=9,Tx||(m.tutorial=!0,h())),t.classList.remove(`ver`)):e.on?e.ya()&&(e.on=!1,o5++,t.classList.remove(`ver`)):e.si()&&(e.on=!0,t.innerHTML=`<i class="gesto" data-g="${e.gesto}"></i><span>${e.texto}</span>`,t.classList.add(`ver`))}()}let n=e5/oe,r=t5??a7($),i=Math.abs(r.x-$.x)>3;for(let e of[`v`,`vx`,`vy`,`enSuelo`,`aire`,`angV`,`aplasta`,`cinta`,`viva`,`medidor`,`racha`,`burbuja`,`amparo`,`vuelta`,`orden`])o7[e]=$[e];o7.v=$.velocidad,o7.x=i?$.x:E(r.x,$.x,n),o7.y=i?$.y:E(r.y,$.y,n),o7.ang=r.ang+O($.ang-r.ang)*n,function(e,t){let n=(e,n,r)=>{e[r]===void 0||Math.abs(e[n]-e[r])>2||(l7.push(e,n,e[n]),e[n]=E(e[r],e[n],t))};for(let t of e.peligros)t.v&&(n(t,`x`,`ax`),n(t,`alto`,`aa`),n(t,`giro`,`ag`));for(let t of e.chispas)t.atraida&&!t.tomada&&(n(t,`x`,`ax`),n(t,`y`,`ay`))}($.t,n);let a=bx===`personajes`||!Q(`premio`).hidden;yx.dibujar(o7,t?0:e,Ex,{premio:!Q(`premio`).hidden,toma:a?`vitrina`:bx===`juego`?`juego`:`inicio`,quieto:t,sinSacudon:vx.matches})&&bx===`juego`&&E8(`trueno`),d7(),bx===`juego`&&!wx&&Q(`fin`).hidden&&function(e){l5.paso(o7,e),$.t.peligros.length&&function(){let e=m.vistos??={};for(let t of $.t.peligros)!e[t.tipo]&&t.x>$.x&&t.x-$.x<75&&(e[t.tipo]=1,h(),l5.evento(`ojo`,t))}();let t=$.biomas(),n=t.indexOf(Math.max(...t));if(n!==a5){a5=n;let e=Q(`lugar`);e.innerHTML=`${M[n].nombre}<small>${M[n].estacion}</small>`,e.classList.remove(`ver`),e.offsetWidth,e.classList.add(`ver`)}}(t?0:e),_8(yx.est.lugar??0,$.racha>0?1:bx===`juego`?.35:0),S8(bx===`juego`&&$.viva&&!t?$.velocidad:0,$.enSuelo,!!$.cinta)}(t)}var c7=!1,l7=[],u7=e=>{for(let t of e.peligros)t.v&&(t.ax=t.x,t.aa=t.alto,t.ag=t.giro);for(let t of e.chispas)t.atraida&&!t.tomada&&(t.ax=t.x,t.ay=t.y)},d7=()=>{for(;l7.length;){let e=l7.pop(),t=l7.pop();l7.pop()[t]=e}},f7=3.05;t(e=>{bx!==`juego`&&(yx.hora=e?f7:.9)});var p7=0,m7=!1,h7=Q(`zona`),g7=new Set;h7.addEventListener(`pointerdown`,e=>{e.preventDefault(),e.button||(g7.add(e.pointerId),h7.setPointerCapture?.(e.pointerId),Cx=!0)});for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])h7.addEventListener(e,e=>{g7.delete(e.pointerId),Cx=g7.size>0});addEventListener(`contextmenu`,e=>e.preventDefault());var _7=()=>[`placa`,`ajustes`,`pausa`,`fin`,`premio`].find(e=>!Q(e).hidden);addEventListener(`keydown`,e=>{let t=_7();if(e.key===`Escape`||e.key.toLowerCase()===`p`){if(t===`placa`)return y7();if(t===`ajustes`)return x7();if(t===`pausa`)return E5();if(t===`fin`)return n7();if(bx===`juego`)return T5();bx!==`inicio`&&v5(`inicio`)}else if(e.key===`Tab`&&t){let n=[...Q(t).querySelectorAll(`button:not([hidden]):not(:disabled), input`)].filter(e=>e.offsetParent!==null),r=n.indexOf(document.activeElement);(e.shiftKey?r<=0:r===n.length-1)&&(e.preventDefault(),n.at(e.shiftKey?-1:0)?.focus())}else bx===`juego`&&!t&&[` `,`ArrowUp`,`w`,`Enter`].includes(e.key)&&(e.preventDefault(),e.repeat||(Cx=!0))}),addEventListener(`keyup`,e=>{[` `,`ArrowUp`,`w`,`Enter`].includes(e.key)&&(Cx=g7.size>0)});var v7=()=>{g7.clear(),Cx=!1};addEventListener(`blur`,()=>{v7(),T5()}),document.addEventListener(`visibilitychange`,()=>{document.hidden?(v7(),T5(),h8()):(g8(),yx.ritmo.reiniciar())});var y7=()=>{Q(`placa`).hidden=!0,m.ajustes.placa||(m.ajustes.placa=1,h())},b7=()=>{o2&&!m.ajustes.placa&&bx===`inicio`&&!_7()&&(Q(`placa`).hidden=!1,Q(`pl-listo`).focus({preventScroll:!0}))};Q(`pl-listo`).onclick=y7,Q(`ver-placa`).hidden=!o2,Q(`ver-placa`).onclick=()=>{x7(),Q(`placa`).hidden=!1,Q(`pl-listo`).focus({preventScroll:!0})};var x7=()=>{Q(`ajustes`).hidden=!0,Q(`ver-ajustes`).focus({preventScroll:!0})};for(let e of[`pointerup`,`touchend`,`click`,`keydown`])addEventListener(e,d8,{passive:!0,capture:!0});document.addEventListener(`click`,e=>{e.target.closest(`button`)&&E8(`toque`)},!0),document.querySelectorAll(`[data-ir]`).forEach(e=>{e.onclick=()=>v5(e.dataset.ir)}),Q(`ver-nivel`).onclick=()=>v5(`metas`),Q(`jugar`).onclick=()=>C5(()=>w5(!1)),Q(`zen`).onclick=()=>C5(()=>w5(!0)),Q(`pausar`).onclick=T5,Q(`seguir`).onclick=E5,Q(`salir`).onclick=n7,Q(`reiniciar`).onclick=()=>{Tx||y($.e),w5(Tx,!0)},Q(`otra`).onclick=()=>w5(!1,!0),Q(`vuelta`).onclick=function(){m.vueltas<1||(Object.assign(m,r5.antesDeCerrar),m.vueltas--,h(),r5=null,$.yaSiguio=!0,$.seguir(),Q(`fin`).hidden=!0,t5=null,E8(`salva`))},Q(`a-inicio`).onclick=n7,Q(`p-accion`).onclick=()=>{let e=n5;if(m.mios.includes(e.id)){if(m.personaje===e.id)return C5(()=>w5(!1));m.personaje=e.id,h(),E8(`compra`),hx(e)}else m.nivel>=e.nivel||m.chispas>=e.precio?function(e){(function(e){if(m.mios.includes(e.id))return!0;if(m.nivel<e.nivel){if(m.chispas<e.precio)return!1;m.chispas-=e.precio}return m.mios.push(e.id),m.personaje=e.id,h(),!0})(e)?(E8(`tension`),c5([20,60,20,60,60]),document.body.classList.add(`festejo`),Q(`personajes`).hidden=!0,Q(`pr-nombre`).textContent=e.nombre,Q(`premio`).hidden=!1,setTimeout(()=>E8(`nivel`),1250),setTimeout(()=>Q(`pr-listo`).focus({preventScroll:!0}),1900)):E8(`no`)}(e):(E8(`no`),x5(Q(`p-accion`)),w7(`Llegá al nivel ${e.nivel} o juntá ${cx(e.precio-m.chispas)} estrellas más`))},Q(`pr-listo`).onclick=()=>C5(()=>w5(!1));var S7=0;Q(`ver-ajustes`).onclick=()=>{document.querySelectorAll(`[data-aj]`).forEach(e=>{e.checked=m.ajustes[e.dataset.aj]}),document.querySelectorAll(`[name=calidad]`).forEach(e=>{e.checked=e.value===m.ajustes.calidad}),document.querySelector(`[name=tema][value=${m.ajustes.tema}]`).checked=!0,Q(`borrar`).textContent=`Borrar mi progreso`,S7=0,db(),Q(`ajustes`).hidden=!1,Q(`aj-listo`).focus({preventScroll:!0})},Q(`aj-listo`).onclick=x7,document.querySelectorAll(`[data-aj]`).forEach(e=>{e.onchange=()=>{m.ajustes[e.dataset.aj]=e.checked,h(),m8(m.ajustes),e.dataset.aj===`vibracion`&&c5(20)}}),document.querySelectorAll(`[name=calidad]`).forEach(e=>{e.onchange=()=>{m.ajustes.calidad=e.value,delete m.ajustes.ritmo,h(),T7()}}),Q(`borrar`).onclick=()=>{S7?(g(),n5=v(),x7(),v5(`inicio`),w7(`Progreso borrado`)):(S7=1,Q(`borrar`).textContent=`Tocá de nuevo para borrar todo: no se puede deshacer`)};var C7;function w7(e){Q(`aviso`).textContent=e,Q(`aviso`).classList.add(`visible`),clearTimeout(C7),C7=setTimeout(()=>Q(`aviso`).classList.remove(`visible`),2400)}document.querySelectorAll(`[name=tema]`).forEach(e=>{e.onchange=()=>{m.ajustes.tema=e.value,h(),function(){if(!document.startViewTransition||matchMedia(`(prefers-reduced-motion: reduce)`).matches)return b();document.startViewTransition(b)}()}});var T7=()=>{let e=m.ajustes,t=e.ritmo;yx.fijarCalidad(e.calidad,t&&!!t[3]===o2&&t.length>3&&Date.now()-t[2]<6048e5?t:null)};yx.ritmo.alAnotar=(e,t)=>{m.ajustes.ritmo=[e,t,Date.now(),+o2],E7=!0};var E7=!1;setInterval(()=>{E7&&(E7=!1,h())},5e3),addEventListener(`pantalla`,()=>yx.medir()),m8(m.ajustes),d8(),T7(),document.querySelectorAll(`[data-il]`).forEach(e=>{e.outerHTML=ix(e.dataset.il)}),document.querySelectorAll(`[data-ch]`).forEach(e=>{e.outerHTML=ax});var e9=()=>new Promise(e=>setTimeout(e,16));(async()=>{h5();let e=await Promise.all([Promise.all(j.map(e=>Cy(`r-`+e.id).catch(()=>null))),e2(`anclas`).then(e=>Object.assign(w0,e)).catch(()=>{}),...j.map(e=>t2(e.id).catch(()=>{}))]).then(e=>e[0]);await Promise.all([yx.fondo.pedir([p5(0)]),yx.suelo.listo]),await e9(),Q(`retratos`).innerHTML=``;for(let[t,n]of j.entries()){let r=document.createElement(`button`);r.dataset.id=n.id,r.style.cssText=`--a:${n.color2};--b:${n.pluma}`,ux[n.id]=e[t]?.src??yx.retrato(n,256).toDataURL(),r.innerHTML=`<img src="${ux[n.id]}" alt="">`,r.insertAdjacentHTML(`beforeend`,lx(`candado`)),r.onclick=()=>S5(n),Q(`retratos`).append(r)}v5(`inicio`),function(){if(f8()||!(m.ajustes.musica||m.ajustes.efectos))return b7();let e=Q(`entrada`);document.body.classList.add(`esperando`),e.hidden=!1,e.focus({preventScroll:!0}),e.onclick=()=>{e.hidden=!0,document.body.classList.remove(`esperando`),setTimeout(()=>E8(`paso`),60),c5(12),setTimeout(b7,700)}}(),C()||(yx.hora=[.7,1.2,1.9][m.bajadas%3]),document.body.classList.remove(`cargando`),requestAnimationFrame(s7),await e9(),await document.fonts.ready,Q(`velo`).classList.remove(`visible`),await yx.calentar();for(let e of[`feliz`,`cae`]){for(;bx===`juego`;)await new Promise(e=>setTimeout(e,700));await new Promise(e=>(window.requestIdleCallback??setTimeout)(e,{timeout:2500}));let t=v(),n=t.id+e;d5.has(n)||d5.set(n,yx.figura(t,e))}})(),window.atras=()=>!Q(`entrada`).hidden||bx===`inicio`&&!_7()?!1:(dispatchEvent(new KeyboardEvent(`keydown`,{key:`Escape`})),!0);