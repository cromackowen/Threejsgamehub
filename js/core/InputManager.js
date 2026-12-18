export class InputManager{
 constructor(){this.keys=new Set();this.buttons=new Set();this.down=e=>{this.keys.add(e.code);};this.up=e=>{this.keys.delete(e.code)};window.addEventListener('keydown',this.down);window.addEventListener('keyup',this.up);window.addEventListener('blur',()=>this.keys.clear());}
 pressed(...codes){const gp=navigator.getGamepads?.()[0];const map={ArrowLeft:14,ArrowRight:15,ArrowUp:12,ArrowDown:13,Space:0,KeyJ:2};return codes.some(c=>this.keys.has(c)||this.buttons.has(c)||(gp&&map[c]!==undefined&&gp.buttons[map[c]]?.pressed))}
 bindTouch(root,actions){root.innerHTML='';for(const [label,code] of actions){const b=document.createElement('button');b.textContent=label;b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);this.buttons.add(code)});const release=()=>this.buttons.delete(code);b.addEventListener('pointerup',release);b.addEventListener('pointercancel',release);b.addEventListener('lostpointercapture',release);root.append(b)}}
 destroy(){window.removeEventListener('keydown',this.down);window.removeEventListener('keyup',this.up);this.keys.clear();this.buttons.clear()}
}
