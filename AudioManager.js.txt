export class AudioManager{
 constructor(save){this.save=save;this.ctx=null}
 tone(freq=440,duration=.08,type='sine'){if((this.save.get('volume')||0)<=0)return;try{this.ctx??=new (window.AudioContext||window.webkitAudioContext)();const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=type;o.frequency.value=freq;g.gain.value=(this.save.get('volume')/100)*.06;o.connect(g);g.connect(this.ctx.destination);o.start();g.gain.exponentialRampToValueAtTime(.001,this.ctx.currentTime+duration);o.stop(this.ctx.currentTime+duration)}catch{}}
}
