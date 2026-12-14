let ctx=null,master=null;
export function ensureAudio(state){if(!state.sound||ctx)return;
 const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
 ctx=new AC();master=ctx.createGain();master.gain.value=.16;
 master.connect(ctx.destination);ambientPad();}
function tone(freq,dur,type,gain,slideTo){if(!ctx)return;
 const osc=ctx.createOscillator(),g=ctx.createGain();
 osc.type=type;osc.frequency.value=freq;
 if(slideTo)osc.frequency.exponentialRampToValueAtTime(slideTo,ctx.currentTime+dur);
 g.gain.setValueAtTime(gain,ctx.currentTime);
 g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+dur);
 osc.connect(g);g.connect(master);osc.start();osc.stop(ctx.currentTime+dur);}
function ambientPad(){tone(196,6,'sine',.05,185);tone(294,6,'sine',.03,277);
 setTimeout(()=>{if(ctx)ambientPad();},5800);}
export function cue(name,state){if(!state.sound)return;ensureAudio(state);
 if(name==='cast')tone(520,.35,'sine',.12,180);
 if(name==='bite'){tone(880,.16,'square',.07);
  setTimeout(()=>tone(1174,.2,'square',.07),120);}
 if(name==='hook')tone(330,.3,'triangle',.16,660);
 if(name==='splash')tone(240,.4,'sawtooth',.05,90);
 if(name==='coin'){tone(988,.14,'square',.06);
  setTimeout(()=>tone(1318,.22,'square',.06),110);}
 if(name==='snap')tone(1400,.12,'sawtooth',.1,220);}
