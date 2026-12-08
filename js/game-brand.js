/* Presentation only: the installed identity, origins and player storage stay unchanged. */
(() => {
 'use strict';
 const names={"es":"Aren: Los cinco cristales","en":"Aren: The Five Crystals","pt-BR":"Aren: Os Cinco Cristais"};
 function apply(){
  const lang=globalThis.I18n?.language || 'es',name=names[lang] || names.es;
  document.title=name+' - GA Nexus Studios';
  document.querySelector('meta[name="application-name"]')?.setAttribute('content',name);
  document.querySelector('meta[name="apple-mobile-web-app-title"]')?.setAttribute('content','Aren');
  document.querySelector('link[rel="manifest"]')?.setAttribute('href','manifest.'+lang+'.json');
  globalThis.I18n?.apply(document.getElementById('introOficial'));
 }
 globalThis.I18n?.subscribe(apply);
 globalThis.I18n?.ready.then(apply);
})();
