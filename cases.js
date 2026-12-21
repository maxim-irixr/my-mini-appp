const tg=window.Telegram&&window.Telegram.WebApp;if(tg){tg.ready();tg.expand()}
const App={
 games:[],leave:null,bal:+(localStorage.bal||150),
 $(s){return document.querySelector(s)},
 fmt(n){return Math.round(n*100)/100},
 save(){localStorage.bal=this.bal;this.$('#bal').textContent=this.fmt(this.bal)},
 add(n){this.bal+=n;this.save()},
 spend(n){if(!(n>0)||this.bal<n){this.toast('Не хватает монет');return false}this.bal-=n;this.save();return true},
 toast(t){const e=this.$('#toast');e.textContent=t;e.classList.add('on');setTimeout(()=>e.classList.remove('on'),1600)},
 haptic(k){try{tg.HapticFeedback.impactOccurred(k||'light')}catch(e){}},
 reg(g){this.games.push(g)},
 home(){
  if(this.leave){this.leave();this.leave=null}
  this.$('#back').hidden=true;this.$('#ttl').textContent='Игры';
  const v=this.$('#view');
  v.innerHTML='<div class="menu">'+this.games.map(g=>`<div class="tile" data-id="${g.id}"><i>${g.icon}</i><b>${g.title}</b><small>${g.sub}</small></div>`).join('')+'</div><button class="chip" id="rst" style="margin-top:18px">Сбросить баланс до 150</button>';
  v.querySelectorAll('.tile').forEach(t=>t.onclick=()=>this.open(t.dataset.id));
  this.$('#rst').onclick=()=>{this.bal=150;this.save()};
  this.save();
 },
 open(id){
  const g=this.games.find(x=>x.id===id);const v=this.$('#view');
  v.innerHTML='';this.$('#back').hidden=false;this.$('#ttl').textContent=g.title;
  this.$('#back').onclick=()=>this.home();
  g.mount(v);
 },
 pick(items){let t=items.reduce((s,i)=>s+i.w,0),r=Math.random()*t;for(const i of items){if((r-=i.w)<0)return i}return items[0]},
 betBar(v,def,onchange){
  let bet=def;const d=document.createElement('div');d.className='bar';
  d.innerHTML='<button class="chip">½</button><b>'+bet+'</b><button class="chip">×2</button><button class="chip">Макс</button>';
  const b=d.querySelector('b'),[h,x,m]=d.querySelectorAll('button');
  const set=n=>{bet=Math.max(1,Math.min(Math.floor(n),Math.max(1,Math.floor(App.bal))));b.textContent=bet;onchange&&onchange(bet)};
  h.onclick=()=>set(bet/2);x.onclick=()=>set(bet*2);m.onclick=()=>set(App.bal);
  v.appendChild(d);
  return {get:()=>bet,lock(f){d.querySelectorAll('button').forEach(e=>e.disabled=f)}};
 }
};
