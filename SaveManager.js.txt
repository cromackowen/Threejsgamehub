const KEY='arcadia-save-v1';
const defaults={username:'Player One',theme:'dark',volume:65,quality:'high',control:'auto',favorites:[],recent:[],scores:{},stats:{gamesPlayed:0,playSeconds:0},achievements:[]};
export class SaveManager{
 constructor(){try{this.data={...defaults,...JSON.parse(localStorage.getItem(KEY)||'{}')};}catch{this.data={...defaults};}}
 get(k){return this.data[k]}
 set(k,v){this.data[k]=v;this.flush()}
 flush(){try{localStorage.setItem(KEY,JSON.stringify(this.data))}catch(e){console.warn('Save unavailable',e)}}
 launch(id){this.data.stats.gamesPlayed++;this.data.recent=[id,...this.data.recent.filter(x=>x!==id)].slice(0,6);this.flush()}
 score(id,value){this.data.scores[id]=Math.max(value,this.data.scores[id]||0);this.flush()}
 achievement(id){if(!this.data.achievements.includes(id)){this.data.achievements.push(id);this.flush();return true}return false}
 reset(){this.data={...defaults};this.flush()}
}
