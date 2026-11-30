/* Device preferences are independent of player identity and never clear saves. */
(() => {
 'use strict';
 const key='aventura-display-settings:v1';
 let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{};}catch{}
 const values={brightness:Math.max(40,Math.min(100,Number(saved.brightness)||100)),quality:saved.quality==='reduced'?'reduced':'full'};
 const copy={
  es:{account:'Cuenta',sound:'Sonido',display:'Pantalla',language:'Idioma',accountHelp:'Guardá tu jugador vinculándolo a una cuenta. Cada jugador conserva sus monedas, personajes y progreso.',advanced:'Guardado y recuperación',brightness:'Brillo del juego',brightnessHelp:'Oscurece la imagen dentro del juego. El brillo del celular se ajusta desde el dispositivo.',quality:'Calidad de efectos',full:'Completa',reduced:'Reducida',qualityHelp:'Reducida oculta partículas ambientales y reduce efectos decorativos para una imagen más sencilla.',tools:'Herramientas de administrador'},
  en:{account:'Account',sound:'Sound',display:'Display',language:'Language',accountHelp:'Save your player by linking an account. Each player keeps their own coins, characters and progress.',advanced:'Saving and recovery',brightness:'Game brightness',brightnessHelp:'Dims the image inside the game. Adjust device brightness on your device.',quality:'Effect quality',full:'Full',reduced:'Reduced',qualityHelp:'Reduced hides ambient particles and reduces decorative effects for a simpler image.',tools:'Administrator tools'},
  'pt-BR':{account:'Conta',sound:'Som',display:'Tela',language:'Idioma',accountHelp:'Salve seu jogador vinculando uma conta. Cada jogador mantém suas moedas, personagens e progresso.',advanced:'Salvamento e recuperação',brightness:'Brilho do jogo',brightnessHelp:'Escurece a imagem dentro do jogo. Ajuste o brilho do celular no dispositivo.',quality:'Qualidade dos efeitos',full:'Completa',reduced:'Reduzida',qualityHelp:'Reduzida oculta partículas ambientais e reduz efeitos decorativos para uma imagem mais simples.',tools:'Ferramentas de administrador'}
 };
 const words=()=>copy[globalThis.I18n?.language]||copy.es;
 const dimmer=document.createElement('div');dimmer.id='gameBrightness';dimmer.setAttribute('aria-hidden','true');document.body.append(dimmer);
 function apply(){dimmer.style.opacity=String(1-values.brightness/100);document.documentElement.dataset.effectQuality=values.quality;}
 function save(){apply();try{localStorage.setItem(key,JSON.stringify(values));}catch{}}
 apply();
 function mount(){
  const panel=document.querySelector('#modalConfiguracion .panel-configuracion');if(!panel)return;
  const nav=document.createElement('nav');nav.id='settingsNavigation';nav.setAttribute('aria-labelledby','tituloConfiguracion');
  const content=document.createElement('div');content.className='settings-content';
  const sections={};const buttons={};
  for(const name of ['account','sound','display','language']){
   const section=document.createElement('section');section.id='settings-'+name;section.className='settings-section';section.hidden=name!=='account';
   const title=document.createElement('h3');title.dataset.settingsCopy=name;title.id=section.id+'-title';section.setAttribute('aria-labelledby',title.id);section.append(title);sections[name]=section;content.append(section);
   const button=document.createElement('button');button.type='button';button.dataset.settingsCopy=name;button.setAttribute('aria-controls',section.id);button.setAttribute('aria-pressed',String(name==='account'));button.onclick=()=>{for(const [id,s]of Object.entries(sections)){s.hidden=id!==name;buttons[id].setAttribute('aria-pressed',String(id===name));}panel.scrollTop=0;};buttons[name]=button;nav.append(button);
  }
  panel.querySelector('h2').after(nav,content);
  const move=(selector,target)=>{for(const el of panel.querySelectorAll(selector))target.append(el);};
  const help=document.createElement('p');help.dataset.settingsCopy='accountHelp';sections.account.append(help);
  const actions=document.createElement('div');actions.id='settingsAccountActions';sections.account.append(actions);
  move('#managePlayerAccount',actions);
  const recovery=document.createElement('details');recovery.id='settingsRecovery';const summary=document.createElement('summary');summary.dataset.settingsCopy='advanced';recovery.append(summary);sections.account.append(recovery);
  move('#accountSyncState, #adventureAccountState, #pilotOfflineNotice, #btnNuevaAventura',recovery);
  move('.audio-settings, .opcion-configuracion, #estadoVibracion',sections.sound);
  move('.idioma-configuracion, #estadoIdioma',sections.language);
  const label=document.createElement('label');label.htmlFor='gameBrightnessControl';label.dataset.settingsCopy='brightness';
  const output=document.createElement('output');output.htmlFor='gameBrightnessControl';
  const slider=document.createElement('input');slider.id='gameBrightnessControl';slider.type='range';slider.min='40';slider.max='100';slider.step='1';slider.value=values.brightness;output.value=values.brightness+'%';
  const hint=document.createElement('p');hint.id='gameBrightnessHelp';hint.dataset.settingsCopy='brightnessHelp';slider.setAttribute('aria-describedby',hint.id);
  slider.oninput=()=>{values.brightness=Number(slider.value);output.value=values.brightness+'%';save();};
  const qualityLabel=document.createElement('label');qualityLabel.htmlFor='gameEffectQuality';qualityLabel.dataset.settingsCopy='quality';
  const quality=document.createElement('select');quality.id='gameEffectQuality';
  for(const [value,text]of [['full','full'],['reduced','reduced']]){const option=document.createElement('option');option.value=value;option.dataset.settingsCopy=text;quality.append(option);}quality.value=values.quality;
  const qualityHelp=document.createElement('p');qualityHelp.id='gameQualityHelp';qualityHelp.dataset.settingsCopy='qualityHelp';quality.setAttribute('aria-describedby',qualityHelp.id);quality.onchange=()=>{values.quality=quality.value;save();};
  sections.display.append(label,output,slider,hint,qualityLabel,quality,qualityHelp);
  const admin=document.createElement('div');admin.id='settingsAdmin';sections.account.append(admin);
  move('#accesoUnionOnline, .control-modo-pruebas, #panelModoPruebas, #towerOutfitPreview',admin);
  // Native builds may append the legacy shortcut after DOMContentLoaded.
  function collect(){move('#managePlayerAccount',actions);move('#accountSyncState, #adventureAccountState, #pilotOfflineNotice',recovery);panel.querySelector('#android-account')?.remove();}
  const observer=new MutationObserver(()=>{observer.disconnect();collect();observer.observe(panel,{childList:true});});observer.observe(panel,{childList:true});collect();
  function translate(){const t=words();for(const el of panel.querySelectorAll('[data-settings-copy]'))el.textContent=t[el.dataset.settingsCopy];}
  translate();globalThis.I18n?.subscribe?.(translate);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
