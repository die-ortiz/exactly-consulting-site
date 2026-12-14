document.documentElement.classList.add('js');if(/AppleWebKit/.test(navigator.userAgent)&&!/Chrome|Chromium|Edg|OPR/.test(navigator.userAgent))document.documentElement.classList.add('sf');try{if(sessionStorage.getItem('xc')==='1')document.documentElement.classList.add('seen')}catch(e){}try{if('scrollRestoration' in history)history.scrollRestoration='manual'}catch(e){}function top0(){if(!location.hash)window.scrollTo({top:0,left:0,behavior:'instant'})}top0();addEventListener('beforeunload',top0);addEventListener('pageshow',top0);
/* respaldo si un logo no carga (antes eran atributos onerror en el HTML) */
document.addEventListener('error',function(e){var t=e.target;if(!t||t.tagName!=='IMG'||!t.dataset.fb)return;
 var k=t.dataset.fb;if(k==='rm'){if(t.parentNode)t.parentNode.remove();return}
 var el=document.createElement(k==='pwm'?'b':'span');el.className=k;el.textContent=t.dataset.fbt||t.alt;t.replaceWith(el)},true);
