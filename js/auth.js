// શ્રીહરિ સેતુ - લૉગિન (મંદિર ટાઇલ + 6 અંકનો PIN)
// ધ્યાન: TEMP_PIN ફક્ત પ્રિવ્યૂ માટે છે. અસલી લૉગિન Supabase થી આવશે.
const TEMP_PIN='123456';let PICK=null,PIN='';
function loginView(){PICK=null;PIN='';$('#login').hidden=false;$('#app').hidden=true;
 $('#login').innerHTML=`<div class="lc"><img class="lg0" src="assets/logo.png" alt=""><h1>શ્રીહરિ સેતુ</h1><p>તમારું મંદિર પસંદ કરો</p>
 <div class="tiles">${D.mandirs.map(m=>`<button class="tile" data-v="${esc(m.city)}" onclick="pick(this.dataset.v)"><b>${esc(m.city)}</b><small>${esc(m.mahant)}</small></button>`).join('')}
 <button class="tile gl" data-v="*" onclick="pick('*')"><b>મુખ્ય કમિટી</b><small>બધા મંદિરનો ડેટા</small></button></div></div>`}
function pick(v){PICK=v;PIN='';padView()}
function padView(sh){const k=[1,2,3,4,5,6,7,8,9,'',0,'⌫'];
 $('#login').innerHTML=`<div class="lc"><img class="lg0" src="assets/logo.png" alt="" style="width:80px"><h1>${PICK==='*'?'મુખ્ય કમિટી':esc(PICK)}</h1><p>તમારો 6 અંકનો PIN નાખો</p>
 <div class="pad"><div class="dots ${sh?'shake':''}">${[0,1,2,3,4,5].map(i=>`<i class="${i<PIN.length?'f':''}"></i>`).join('')}</div>
 <div class="keys">${k.map(x=>x===''?'<span></span>':`<button onclick="key('${x}')">${x}</button>`).join('')}</div>
 <button class="btn alt" style="margin-top:18px" onclick="loginView()">← બીજું મંદિર</button></div></div>`}
function key(x){if(x==='⌫')PIN=PIN.slice(0,-1);else if(PIN.length<6)PIN+=x;padView();
 if(PIN.length===6){if(PIN===TEMP_PIN){const m=D.mandirs.find(m=>m.city===PICK);enter(PICK==='*'?{role:'super',name:'મુખ્ય કમિટીી'}:{role:'local',city:PICK,name:m.mahant})}
  else{PIN='';padView(1);toast('PIN ખોટો છે, ફરી પ્રયત્ન કરો')}}}
function enter(u){U=u;localStorage.setItem('sd_user',JSON.stringify(u));resetA();$('#login').hidden=true;$('#app').hidden=false;go('home')}
function out(){localStorage.removeItem('sd_user');U=null;loginView()}
