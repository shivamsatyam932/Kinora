const hex=b=>Array.from(b,x=>x.toString(16).padStart(2,'0')).join('');
const randomHex=n=>hex(crypto.getRandomValues(new Uint8Array(n)));
const stmt=(db,q,...a)=>db.prepare(q).bind(...a);
const first=(db,q,...a)=>stmt(db,q,...a).first();
const run=(db,q,...a)=>stmt(db,q,...a).run();
const cookieHeader=id=>'kinora='+id+'; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=604800';
async function hash(pw,salt){const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveBits']);return salt+':'+hex(new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',salt:new TextEncoder().encode(salt),iterations:100000,hash:'SHA-256'},key,256)))}
async function cmp(pw,h){const v=await hash(pw,h.split(':')[0]);let z=v.length^h.length;for(let i=0;i<v.length;i++)z|=v.charCodeAt(i)^(h.charCodeAt(i)||0);return z===0;}
async function ctxFor(db,sess,mode){if(mode==='real'&&sess.account_id&&sess.community_id){const c=await first(db,'SELECT c.state,c.invite,m.role FROM communities c JOIN memberships m ON c.id=m.community_id WHERE c.id=? AND m.account_id=?',sess.community_id,sess.account_id);if(c)return {s:JSON.parse(c.state),actor:sess.account_id,role:c.role,invite:c.role==='owner'?c.invite:null,save:async s=>run(db,'UPDATE communities SET state=? WHERE id=? AND state=?',JSON.stringify(s),sess.community_id,c.state)};}
return {s:JSON.parse(sess.demo_state),actor:'you',role:'sandbox',save:async s=>run(db,'UPDATE sessions SET demo_state=? WHERE id=? AND demo_state=?',JSON.stringify(s),sess.id,sess.demo_state)};}
const accountInfo=async(db,sess)=>{if(!sess.account_id)return null;const a=await first(db,'SELECT id,name,email FROM accounts WHERE id=?',sess.account_id);return a?{...a,communityId:sess.community_id}:null;};
const contentType=p=>p.endsWith('.glb')?'model/gltf-binary':p.endsWith('.webp')?'image/webp':p.endsWith('.html')?'text/html; charset=utf-8':p.endsWith('.css')?'text/css; charset=utf-8':'text/javascript; charset=utf-8';
export default {async fetch(req,env){
 const url=new URL(req.url),path=url.pathname;let setCookie=null;
 const json=(status,data)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff',...(setCookie?{'Set-Cookie':setCookie}:{})}});
 try{
 if(!path.startsWith('/api/')){let p=path==='/'?'/index.html':path;if(Object.hasOwn(BINARY,p))return new Response(Uint8Array.from(atob(BINARY[p]),x=>x.charCodeAt(0)),{headers:{'Content-Type':contentType(p),'Cache-Control':'public,max-age=86400','X-Content-Type-Options':'nosniff'}});if(!Object.hasOwn(ASSETS,p)){if(p.includes('.'))return new Response('Not found',{status:404});p='/index.html';}return new Response(ASSETS[p],{headers:{'Content-Type':contentType(p),'Cache-Control':p==='/index.html'||p==='/app.js'||p==='/styles.css'?'no-cache':'public,max-age=3600','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'}});}
 if(req.method==='POST'&&req.headers.get('Origin')&&new URL(req.headers.get('Origin')).origin!==url.origin)throw fail('Cross-origin write denied.',403);
 const db=env.DB;if(!db)throw fail('Hosted database is not configured.',503);
 const id=req.headers.get('Cookie')?.match(/(?:^|;\s*)kinora=([a-f0-9]{64})(?:;|$)/)?.[1];
 let sess=id&&await first(db,'SELECT * FROM sessions WHERE id=? AND expires>?',id,Date.now());
 if(!sess){const ip=req.headers.get('CF-Connecting-IP');if(ip)throttle('new:'+ip,60);let id=randomHex(32);sess={id,account_id:null,community_id:null,demo_state:JSON.stringify(seed()),expires:Date.now()+604800000};await run(db,'INSERT INTO sessions VALUES(?,NULL,NULL,?,?)',id,sess.demo_state,sess.expires);setCookie=cookieHeader(id);}
 throttle('session:'+sess.id,180);
 const mode=url.searchParams.get('mode')||'demo';if(!['demo','real'].includes(mode))throw fail('Unknown workspace mode.');
 if(path==='/api/state'&&req.method==='GET'){const ctx=await ctxFor(db,sess,mode);return json(200,{state:filtered(ctx.s,ctx.actor),actor:ctx.actor,role:ctx.role,account:await accountInfo(db,sess),invite:ctx.invite,ai:false});}
 if(req.method!=='POST')throw fail('Not found.',404);
 if(!/^application\/json(?:;|$)/i.test(req.headers.get('Content-Type')||''))throw fail('Expected application/json.',415);
 if(Number(req.headers.get('Content-Length'))>7*1024*1024)throw fail('Upload too large.',413);const raw=await req.text();if(raw.length>7*1024*1024)throw fail('Upload too large.',413);let a;try{a=JSON.parse(raw||'{}')}catch{throw fail('Invalid JSON.')}if(!a||typeof a!=='object'||Array.isArray(a))throw fail('Expected a JSON object.');
 if(path==='/api/auth'){
 if(a.action==='signup'||a.action==='login'){
 const ip=req.headers.get('CF-Connecting-IP');if(ip)throttle('auth:'+ip,30);else throttle('auth:'+sess.id,20);
 const email=str(a.email,180).toLowerCase(),password=String(a.password||'').slice(0,128),name=str(a.name,80);if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||password.length<8)throw fail('Valid email and an 8+ character password required.');
 let aid;if(a.action==='signup'){if(!name)throw fail('Name required.');if(await first(db,'SELECT id FROM accounts WHERE email=?',email))throw fail('Account already exists.',409);aid=uid();await run(db,'INSERT INTO accounts VALUES(?,?,?,?)',aid,email,name,await hash(password,randomHex(16)));}else{const v=await first(db,'SELECT * FROM accounts WHERE email=?',email);if(!v||!await cmp(password,v.password_hash))throw fail('Invalid credentials.',401);aid=v.id;}
 const m=await first(db,'SELECT community_id FROM memberships WHERE account_id=? LIMIT 1',aid),newid=randomHex(32);await run(db,'UPDATE sessions SET id=?,account_id=?,community_id=?,expires=? WHERE id=?',newid,aid,m?.community_id||null,Date.now()+604800000,sess.id);setCookie=cookieHeader(newid);return json(200,{ok:true});}
 if(a.action==='logout'){const newid=randomHex(32);await run(db,'UPDATE sessions SET id=?,account_id=NULL,community_id=NULL,expires=? WHERE id=?',newid,Date.now()+604800000,sess.id);setCookie=cookieHeader(newid);return json(200,{ok:true});}
 if(!sess.account_id)throw fail('Sign in first.',401);const acc=await accountInfo(db,sess);
 if(a.action==='create'){const n=str(a.name,100),city=str(a.city,100);if(!n||!city)throw fail('Community name and city required.');const cid=uid(),invite=randomHex(6),state=emptyCommunity(n,city);state.people.push({id:acc.id,name:acc.name,initials:acc.name.split(' ').map(x=>x[0]).join('').slice(0,2),color:'#dbeafe',place:'hub',consent:false});await db.batch([stmt(db,'INSERT INTO communities VALUES(?,?,?)',cid,invite,JSON.stringify(state)),stmt(db,'INSERT INTO memberships VALUES(?,?,?)',acc.id,cid,'owner'),stmt(db,'UPDATE sessions SET community_id=? WHERE id=?',cid,sess.id)]);return json(200,{ok:true});}
 if(a.action==='join'){for(let i=0;i<5;i++){const c=await first(db,'SELECT * FROM communities WHERE invite=?',str(a.invite,30));if(!c)throw fail('Invite code not found.',404);let s=JSON.parse(c.state);if(!s.people.some(x=>x.id===acc.id))s.people.push({id:acc.id,name:acc.name,initials:acc.name.slice(0,2).toUpperCase(),color:'#dbeafe',place:'hub',consent:false});const next=JSON.stringify(s);const result=await db.batch([stmt(db,'UPDATE communities SET state=? WHERE id=? AND state=?',next,c.id,c.state),stmt(db,'INSERT OR IGNORE INTO memberships SELECT ?,id,? FROM communities WHERE id=? AND state=?',acc.id,'member',c.id,next),stmt(db,'UPDATE sessions SET community_id=? WHERE id=? AND EXISTS(SELECT 1 FROM memberships WHERE community_id=? AND account_id=?)',c.id,sess.id,c.id,acc.id)]);if(result[2].meta.changes)return json(200,{ok:true});}throw fail('Community is busy. Retry.',409);}
 throw fail('Unknown account action.');
 }
 if(path==='/api/reset'){if(mode!=='demo')throw fail('Reset is available only in demo mode.',403);await run(db,'UPDATE sessions SET demo_state=? WHERE id=?',JSON.stringify(seed()),sess.id);return json(200,{ok:true});}
 if(path==='/api/action'){for(let i=0;i<5;i++){const fresh=await first(db,'SELECT * FROM sessions WHERE id=? AND expires>?',sess.id,Date.now());if(!fresh)throw fail('Session changed. Refresh.',409);const ctx=await ctxFor(db,fresh,mode);if(mode==='real'&&ctx.s.demo)throw fail('Join a real community first.',403);mutate(ctx,a);const result=await ctx.save(ctx.s);if(result.meta.changes)return json(200,{state:filtered(ctx.s,ctx.actor)});}throw fail('Concurrent update. Try again.',409);}
 if(path==='/api/vision'){if(!/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(a.image||'')||a.image.length>6000000)throw fail('Only PNG/JPEG/WebP up to 4 MB supported.');throw fail('No external AI provider configured. Use manual entry.',503);}
 if(path==='/api/assistant')throw fail('No external AI provider configured. Use the deterministic planner.',503);
 throw fail('Not found.',404);
 }catch(e){if(!e.status)console.error('Kinora request failed:',e.message);return json(e.status||500,{error:e.status?e.message:'Server error.'})}
}};
