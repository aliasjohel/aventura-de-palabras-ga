/* Short CC0 clap/laugh recordings plus original procedural effects. See assets/licenses/sticker-sounds.json. */
(() => {
 'use strict';
 const root=globalThis,seen=new Map(),voices=new Set();let context=null,last=0;
 const samples=Object.freeze({buena:'assets/sounds/stickers/zafir-clap-cc0-v1.wav',facil:'assets/sounds/stickers/aren-laugh-cc0-v1.wav'}),buffers=new Map(),loading=new Map();
 function loadSamples(){
  if(!context)return;
  for(const [code,url]of Object.entries(samples))if(!buffers.has(code)&&!loading.has(code)){
   const request=fetch(url).then(response=>{if(!response.ok)throw Error('Sticker audio unavailable');return response.arrayBuffer();}).then(bytes=>context.decodeAudioData(bytes)).then(buffer=>buffers.set(code,buffer)).catch(()=>{}).finally(()=>loading.delete(code));loading.set(code,request);
  }
 }
 const allowed=new Set(['buena','alcanzo','facil','preparate','revancha','suerte']);
 const available=()=>!document.hidden&&root.GameAudio?.get('effects')>0&&(!root.AVENTURA_PILOT_CONFIG||!!root.AVENTURA_SYNC_ADMISSION?.owner);
 function unlock(event){
  if(!event.isTrusted||!available())return;
  try{if(!context){const Constructor=root.AudioContext||root.webkitAudioContext;if(!Constructor)return;context=new Constructor();}if(context.state==='suspended')void context.resume().catch(()=>{});loadSamples();}catch{}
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

 // Voiced cartoon syllables, synthesized from a fundamental and two vowel resonances.
 function syllable(frequency,at,duration,level,vowel='ha',endFrequency=frequency*.8){
  const osc=context.createOscillator(),envelope=context.createGain(),now=context.currentTime+at;
  osc.type='sawtooth';osc.frequency.setValueAtTime(frequency,now);osc.frequency.exponentialRampToValueAtTime(endFrequency,now+duration);
  envelope.gain.setValueAtTime(0,now);envelope.gain.linearRampToValueAtTime(level,now+.018);envelope.gain.exponentialRampToValueAtTime(.0001,now+duration);
  const filters=(vowel==='ha'?[800,1250]:[450,900]).map(f=>{const filter=context.createBiquadFilter();filter.type='bandpass';filter.frequency.value=f;filter.Q.value=4;osc.connect(filter);filter.connect(envelope);return filter;});
  envelope.connect(root.GameAudio.output(context,'effects'));
  const item={osc,kind:currentKind};voices.add(item);osc.onended=()=>{voices.delete(item);osc.disconnect();filters.forEach(f=>f.disconnect());envelope.disconnect();};osc.start(now);osc.stop(now+duration+.02);
 }
 // Fresh generated noise supplies claps and breath; this contains no recorded sample.
 function puff(at,duration,level,frequency){
  const source=context.createBufferSource(),filter=context.createBiquadFilter(),gain=context.createGain(),now=context.currentTime+at;
  const buffer=context.createBuffer(1,Math.ceil(context.sampleRate*duration),context.sampleRate),data=buffer.getChannelData(0);
  for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
  source.buffer=buffer;filter.type='bandpass';filter.frequency.value=frequency;filter.Q.value=.8;
  gain.gain.setValueAtTime(level,now);gain.gain.exponentialRampToValueAtTime(.0001,now+duration);
  source.connect(filter);filter.connect(gain);gain.connect(root.GameAudio.output(context,'effects'));
  const item={osc:source,kind:currentKind};voices.add(item);source.onended=()=>{voices.delete(item);source.disconnect();filter.disconnect();gain.disconnect();};source.start(now);source.stop(now+duration+.01);
 }
 function recording(code,at,level){
  const source=context.createBufferSource(),gain=context.createGain();source.buffer=buffers.get(code);gain.gain.value=level;source.connect(gain);gain.connect(root.GameAudio.output(context,'effects'));
  const item={osc:source,kind:currentKind};voices.add(item);source.onended=()=>{voices.delete(item);source.disconnect();gain.disconnect();};source.start(context.currentTime+at);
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
  try{
   if(code==='buena'&&buffers.has(code)){
    // Hands close at 31% of each 650 ms sprite cycle. Use one real clap per closure.
    for(let i=0;i<6;i++)recording(code,.65*.31+i*.65,.50);
   }else if(code==='facil'&&buffers.has(code)){
    recording(code,.7*.31,.60);
   }else if(code==='facil'){
    // Four breathy ha-ha syllables with a falling, playful pitch.
    [0,.16,.33,.51].forEach((at,i)=>{puff(at,.045,.018,1800);syllable(285-i*22,at+.015,.13,.13,'ha',230-i*18);});
   }else if(code==='alcanzo'){
    // A short fluttering raspberry for Nimbus sticking out its tongue.
    for(let i=0;i<9;i++)syllable(105+i*5,i*.043,.055,.065,'oo',75+i*3);
    puff(0,.39,.035,1300);
   }else if(code==='buena'){
    [0,.12,.24].forEach(at=>{puff(at,.085,.20,1500);tone(210,at,.04,.035,'triangle',130);});
   }else if(code==='revancha'){
    syllable(320,0,.34,.10,'oo',165);tone(520,.04,.30,.018,'sine',290);
   }else{for(const note of patterns[code]||[])tone(...note);}
   return true;
  }catch{stop(kind);return false;}
 }
 root.VersusExpressionAudio=Object.freeze({
  playSticker:(code,options)=>allowed.has(code)&&play(code,options,'sticker'),
  playLike:options=>play('like',{...options,muted:options?.muted||root.VersusIdentity?.isMuted?.()===true},'like'),stop
 });
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.addEventListener('wallet-session-ended',()=>{stop();seen.clear();});
})();
