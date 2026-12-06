/* A live hint never authorizes a toast: confirm the owner-scoped server receipt first. */
(() => {
 'use strict';
 const root=globalThis,seen=new Set();let active=null,serial=0,timer=null,hideTimer=null,inFlight=false,lastAttempt=0,toast=null,shownAlias='';
 const owner=()=>{try{return root.CosmeticStore?.read().accountId||null;}catch{return null;}};
 const visible=c=>active===c&&c.generation===serial&&c.user===owner()&&c.user===c.adapter.obtenerUsuarioId()&&c.valid()&&!document.hidden&&navigator.onLine!==false;
 function hide(){clearTimeout(hideTimer);hideTimer=null;if(toast){toast.hidden=true;toast.textContent='';}shownAlias='';}
 function stop(){serial++;active=null;clearTimeout(timer);timer=null;hide();}
 function remember(key){seen.add(key);while(seen.size>64)seen.delete(seen.values().next().value);try{sessionStorage.setItem('aventura-like-toast:v1:'+owner(),JSON.stringify([...seen]));}catch{}}
 function render(){if(toast&&shownAlias)root.GameUI.text(toast,root.GameUI.key('profile.likeToast',{alias:shownAlias}));}
 function show(item,c){
  const name=root.VersusRoom?.aliasVisible(item.sender.alias);if(!name)return;
  if(document.querySelector('dialog[open]'))return;
  if(!toast){toast=document.createElement('div');toast.id='duelLikeToast';toast.className='duel-like-toast';toast.setAttribute('role','status');toast.setAttribute('aria-live','polite');toast.setAttribute('aria-atomic','true');document.body.append(toast);}
  shownAlias=name;render();toast.hidden=false;
  root.VersusExpressionAudio?.playLike({eventId:'like:'+c.user+':'+c.matchId+':'+item.sender.id});
  clearTimeout(hideTimer);hideTimer=setTimeout(hide,3000);
 }
 async function refresh(hint=false){
  const c=active;if(!c)return;if(!visible(c)){if(!c.valid()||c.user!==owner())stop();return;}
  if(inFlight||Date.now()-lastAttempt<(hint?900:1400))return;
  inFlight=true;lastAttempt=Date.now();
  try{
   const receipt=await c.adapter.comunidad('likes',{offset:0});
   if(!visible(c)||receipt?.userId!==c.user||!Array.isArray(receipt.items))return;
   for(const item of receipt.items){
    if(item?.match_id!==c.matchId||item.sender?.id!==c.opponentId||typeof item.sender.alias!=='string'||!Number.isFinite(Date.parse(item.created_at)))continue;
    const key=c.user+':'+c.matchId+':'+item.sender.id;if(seen.has(key))continue;
    // Future candidate safety API is optional in the public release; failures fail closed.
    if(typeof c.adapter.seguridad==='function'){
     const safety=await c.adapter.seguridad('get_player_safety',{});
     if(!visible(c)||!Array.isArray(safety?.blocked))return;
     if(safety.blocked.some(p=>p.id===item.sender.id)){remember(key);continue;}
    }
    if(!visible(c))return;remember(key);if(!c.baselineOnly)show(item,c);
   }
   c.baselineOnly=false;c.failures=0;
  }catch{if(active===c)c.failures=Math.min(3,(c.failures||0)+1);}
  finally{inFlight=false;}
 }
 function schedule(){clearTimeout(timer);if(!active)return;timer=setTimeout(async()=>{await refresh();schedule();},active.failures?Math.min(10000,2000*2**active.failures):2000);}
 function start({matchId,adapter,user,opponentId,valid}){
  if(active?.matchId===matchId&&active.user===user&&active.adapter===adapter)return;
  stop();if(!matchId||!user||!opponentId||user===opponentId||typeof valid!=='function')return;
  seen.clear();try{const stored=JSON.parse(sessionStorage.getItem('aventura-like-toast:v1:'+user)||'[]');if(Array.isArray(stored))for(const key of stored.slice(-64))if(typeof key==='string')seen.add(key);}catch{}
  active={matchId,adapter,user,opponentId,valid,generation:serial,baselineOnly:false,failures:0};lastAttempt=0;void refresh();schedule();
 }
 root.addEventListener('versus-like-hint',event=>{if(active&&event.detail?.owner===active.user)void refresh(true);});
 root.addEventListener('wallet-session-ended',stop);root.addEventListener('account-state-cleared',stop);
 document.addEventListener('visibilitychange',()=>{hide();clearTimeout(timer);timer=null;if(active){active.baselineOnly=true;if(!document.hidden){void refresh();schedule();}}});
 root.I18n?.subscribe(render);root.DuelLikeNotice=Object.freeze({start,stop,refresh:()=>refresh(true)});
})();
