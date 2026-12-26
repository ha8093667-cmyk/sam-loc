/* Mạng cho bản web: dùng máy chủ trung chuyển MQTT công cộng, không cần tài khoản.
   Gửi song song qua hai máy chủ để một bên hỏng vẫn chơi được. */
window.SAM_PHOTO=6000;
window.claude={use(name){if(name!=='room')return Promise.resolve(null);
 const URLS=window.SAM_BROKERS||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'],ROOT='samloc-sandinh-7f3k/',me=Array.from(crypto.getRandomValues(new Uint8Array(8)),b=>b.toString(16).padStart(2,'0')).join('');
 const rooms=new Map(),conn=new Set(),up=()=>cs.some(c=>c.connected);let was=false,seq=Date.now();
 const cs=URLS.map(u=>mqtt.connect(u,{clientId:'sl'+me+Math.random().toString(36).slice(2,6),reconnectPeriod:2500,connectTimeout:8000,keepalive:30}));
 const state=()=>{if(up()!==was){was=up();conn.forEach(f=>f(was))}};
 function make(path){const T=ROOT+path+'/',seen=new Map(),hs=new Set();let my={},gone=false,due=false;
  const list=()=>[{peer:me,sameTab:true,isMe:true,kind:'viewer',presence:my},...[...seen].filter(x=>x[1].d).map(([peer,x])=>({peer,sameTab:false,isMe:false,kind:'viewer',presence:x.d}))];
  const fire=()=>{if(due||gone)return;due=true;setTimeout(()=>{due=false;if(!gone)hs.forEach(h=>h({peers:list()}))},15)};
  const put=o=>{const s=JSON.stringify({s:++seq,...o});cs.forEach(c=>{if(c.connected)c.publish(T+me,s)})};
  const r={name:path.replace(/^r\//,''),peers:list,connected:up,sub(c){c.subscribe(T+'+',()=>{if(!gone)put({d:my,hi:1})})},
   async presence(p){if(gone)return;my=JSON.parse(JSON.stringify({...my,...p}));for(const k in my)if(my[k]===null)delete my[k];put({d:my});fire()},
   onPeers(h){hs.add(h);fire();return()=>hs.delete(h)},onConnection(h){conn.add(h);setTimeout(()=>h(up()));return()=>conn.delete(h)},
   got(peer,m){if(peer===me)return;const o=seen.get(peer);if(o&&m.s<=o.s)return;const d=!m.bye&&m.d&&typeof m.d==='object'?m.d:null,same=o&&JSON.stringify(o.d)===JSON.stringify(d);seen.set(peer,{s:m.s,d,at:Date.now()});if(m.hi)put({d:my});if(!same)fire()},
   beat(slept){if(!slept)for(const x of seen.values())if(x.d&&Date.now()-x.at>20000){x.d=null;fire()}if(slept)for(const x of seen.values())x.at=Date.now();put({d:my})},
   bye(){put({bye:1})},async leave(){r.bye();gone=true;hs.clear();rooms.delete(T);cs.forEach(c=>c.unsubscribe(T+'+'))}};
  rooms.set(T,r);cs.forEach(c=>c.connected&&r.sub(c));return r}
 cs.forEach(c=>{c.on('connect',()=>{rooms.forEach(r=>r.sub(c));state()});c.on('close',state);c.on('error',()=>{});
  c.on('message',(t,b)=>{const i=t.lastIndexOf('/')+1,r=rooms.get(t.slice(0,i));if(!r||b.length>12000)return;try{const m=JSON.parse(b.toString());if(m&&Number.isFinite(m.s))r.got(t.slice(i),m)}catch(e){}})});
 let last=Date.now();setInterval(()=>{const n=Date.now();rooms.forEach(r=>r.beat(n-last>9000));last=n},4000);
 addEventListener('pagehide',()=>rooms.forEach(r=>r.bye()));
 const lobby=make('lobby');lobby.join=async n=>make('r/'+n);
 return new Promise(ok=>{conn.add(c=>c&&ok(lobby));setTimeout(()=>ok(up()?lobby:null),11000)})}};
