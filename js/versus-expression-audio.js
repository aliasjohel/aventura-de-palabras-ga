/* Original procedural effects: no samples, downloads or third-party sound licenses. */
(() => {
 'use strict';
 const root=globalThis,seen=new Map(),voices=new Set();let context=null,last=0;
 const allowed=new Set(['buena','alcanzo','facil','preparate','revancha','suerte']);
 const available=()=>!document.hidden&&root.GameAudio?.get('effects')>0&&(!root.AVENTURA_PILOT_CONFIG||!!root.AVENTURA_SYNC_ADMISSION?.owner);
 function unlock(event){
  if(!event.isTrusted||!available())return;
  try{if(!context){const Constructor=root.AudioContext||root.webkitAudioContext;if(!Constructor)return;context=new Constructor();}if(context.state==='suspended')void context.resume().catch(()=>{});}catch{}
 }
 document.addEventListener('pointerdown',unlock,{capture:true,passive:true});document.addEventListener('keydown',unlock,{capture:true});
 function stop(kind){for(const item of [...voices])if(!kind||item.kind===kind){try{item.osc.stop();}catch{}voices.delete(item);}}
 function tone(frequency,at,duration,level,type='sine',endFrequency){
  const osc=context.createOscillator(),gain=context.createGain(),now=context.currentTime+at;
  osc.type=type;osc.frequency.setValueAtTime(frequency,now);if(endFrequency)osc.frequency.exponentialRampToValueAtTime(endFrequency,now+duration);
  gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(level,now+.012);gain.gain.exponentialRampToValueAtTime(.0001,now+duration);
  osc.connect(gain);gain.connect(root.GameAudio.output(context,'effects'));
  const item={osc,kind:currentKind};voices.add(item);osc.onended=()=>{voices.delete(item);osc.disconnect();gain.disconnect();};osc.start(now);osc.stop(now+duration+.015);
 }
 let currentKind='sticker';
 function play(code,{eventId,muted=false}={},kind='sticker'){
  if(muted||!eventId||!available()||!context||context.state!=='running'||seen.has(eventId))return false;
  const now=Date.now();if(now-last<250)return false;last=now;seen.set(eventId,now);if(seen.size>128)seen.delete(seen.keys().next().value);currentKind=kind;stop(kind);
  // Short, restrained envelopes keep both CPU and peak volume bounded.
  const patterns={
   buena:[[1050,0,.08,.045,'triangle'],[1500,.09,.09,.035,'sine'],[1950,.18,.13,.025,'sine']],
   alcanzo:[[640,0,.13,.045,'triangle',350],[780,.15,.12,.035,'triangle',540]],
   facil:[[520,0,.07,.04,'triangle'],[620,.10,.07,.04,'triangle'],[760,.20,.10,.035,'triangle']],
   preparate:[[170,0,.13,.055,'triangle',230],[340,.16,.17,.035,'triangle']],
   revancha:[[520,0,.15,.04,'sine',440],[390,.17,.23,.035,'sine',290]],
   suerte:[[1250,0,.12,.035,'sine'],[1880,.10,.18,.025,'sine']],
   like:[[1046,0,.13,.035,'sine'],[1318,.07,.14,.03,'sine'],[1568,.14,.19,.025,'sine']]
  };
  try{for(const note of patterns[code]||[])tone(...note);return true;}catch{stop(kind);return false;}
 }
 root.VersusExpressionAudio=Object.freeze({
  playSticker:(code,options)=>allowed.has(code)&&play(code,options,'sticker'),
  playLike:options=>play('like',{...options,muted:options?.muted||root.VersusIdentity?.isMuted?.()===true},'like'),stop
 });
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.addEventListener('wallet-session-ended',()=>{stop();seen.clear();});
})();
