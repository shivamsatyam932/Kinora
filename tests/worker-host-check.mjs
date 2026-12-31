import test from 'node:test';
import {judgeFlows} from './judge-flows.mjs';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import worker from '../dist/server/index.js';
const sqlite=new DatabaseSync(':memory:');
sqlite.exec(readFileSync(new URL('../drizzle/0000_kinora.sql',import.meta.url),'utf8'));
const db={prepare(q){return {bind(...a){return {first:async()=>sqlite.prepare(q).get(...a),run:async()=>({meta:{changes:Number(sqlite.prepare(q).run(...a).changes)}})}}}},async batch(stmts){sqlite.exec('BEGIN');try{const r=[];for(const s of stmts)r.push(await s.run());sqlite.exec('COMMIT');return r}catch(e){sqlite.exec('ROLLBACK');throw e}}};
const ready=Promise.resolve();
function client(){let cookie='';return async(endpoint,body,mode='demo')=>{const req=new Request('https://kinora.test/api/'+endpoint+'?mode='+mode,{method:body===undefined?'GET':'POST',headers:{...(cookie?{Cookie:cookie}:{}),...(body!==undefined?{'Content-Type':'application/json'}:{})},body:body===undefined?undefined:JSON.stringify(body)});const r=await worker.fetch(req,{DB:db});if(r.headers.get('set-cookie'))cookie=r.headers.get('set-cookie').split(';')[0];return {status:r.status,...await r.json()};};}
test('persistent sandbox workflow and security boundaries',async t=>{await ready;const c=client(),other=client();let d=await c('state');assert.equal(d.status,200);assert.equal(d.state.demo,true);const base=d.state.resources.length;
 await t.test('resource offer persists and sessions are isolated',async()=>{let r=await c('action',{type:'offer',title:'Test calculator',description:'Available',quantity:2,category:'Education',tags:'calculator',resourceMode:'Lend'});assert.equal(r.status,200);assert.equal((await c('state')).state.resources.length,base+1);assert.equal((await other('state')).state.resources.length,base)});
 await t.test('reservation prevents double allocation and return restores stock',async()=>{let r=await c('action',{type:'reserve',id:'tools',quantity:1});assert.equal(r.status,200);let id=r.state.reservations[0].id;assert.equal((await c('action',{type:'reserve',id:'tools',quantity:1})).status,409);assert.equal((await c('action',{type:'reservation',id,status:'Approved'})).status,200);assert.equal((await c('action',{type:'reservation',id,status:'Completed'})).status,200);let returned=await c('action',{type:'reservation',id,status:'Returned'});assert.equal(returned.state.resources.find(x=>x.id==='tools').available,1)});
 await t.test('collective solution runs through consent and completion',async()=>{let r=await c('action',{type:'plan',needId:'n1'});let p=r.state.plans[0];assert.equal(p.contributions.length,4);assert.equal((await c('action',{type:'completePlan',id:p.id})).status,400);r=await c('action',{type:'invite',id:p.id});assert.equal(r.state.messages.filter(m=>m.planId===p.id).length,4);for(let item of p.contributions){r=await c('action',{type:'consent',id:p.id,resourceId:item.resourceId,accept:true});assert.equal(r.status,200)}assert.equal(r.state.plans[0].status,'Ready');r=await c('action',{type:'completePlan',id:p.id});assert.equal(r.state.plans[0].status,'Completed');assert.equal(r.state.needs.find(n=>n.id==='n1').status,'Resolved');assert.equal(r.state.resources.find(x=>x.id==='laptop').available,0)});
 await t.test('declined contributor triggers alternate draft',async()=>{let r=await c('action',{type:'plan',needId:'n2'});let p=r.state.plans[0];await c('action',{type:'invite',id:p.id});r=await c('action',{type:'consent',id:p.id,resourceId:'ride',accept:false});assert.equal(r.state.plans[0].status,'Needs revision');r=await c('action',{type:'replan',id:p.id});assert(r.state.plans[0].missing.length>0)});
 await t.test('campaign requires approval; caps contributions',async()=>{assert.equal((await c('action',{type:'contribute',id:'c1',quantity:4})).status,400);await c('action',{type:'publishCampaign',id:'c1'});assert.equal((await c('action',{type:'contribute',id:'c1',quantity:26})).status,400);let r=await c('action',{type:'contribute',id:'c1',quantity:25});assert.equal(r.state.campaigns[0].status,'Completed')});
 await t.test('retired endpoints return 404; reset and prohibited-item validation work',async()=>{assert.equal((await c('vision',{image:'data:image/png;base64,AAAA'})).status,404);assert.equal((await c('assistant',{query:'test'})).status,404);assert.equal('ai' in (await c('state')),false);assert.equal((await c('action',{type:'offer',title:'Firearm',category:'Other',quantity:1})).status,400);await c('reset',{});assert.equal((await c('state')).state.resources.length,base)});
 await t.test('authenticated community isolation and ownership',async()=>{let a=client(),b=client();assert.equal((await a('action',{type:'offer',title:'A',category:'Other',quantity:1},'real')).status,403);await a('auth',{action:'signup',name:'Alice',email:'a@example.invalid',password:'test-password-123'});await a('auth',{action:'create',name:'A community',city:'Sample'});let s=await a('state',undefined,'real');assert.equal(s.state.demo,false);let invite=s.invite;assert(invite);let r=await a('action',{type:'offer',title:'Alice book',category:'Education',quantity:1},'real');let id=r.state.resources[0].id;await b('auth',{action:'signup',name:'Bob',email:'b@example.invalid',password:'test-password-456'});assert.equal((await b('state',undefined,'real')).state.demo,true);await b('auth',{action:'join',invite});let s2=await b('state',undefined,'real');assert.equal(s2.state.resources[0].id,id);assert.equal(s2.invite,null);assert.equal((await b('action',{type:'remove',id},'real')).status,403);assert.equal((await b('action',{type:'message',to:s.actor,text:'Hello'},'real')).status,403);});
});

test('hosted assets and 3D import map',async()=>{for(const p of ['/','/app.js','/city.js','/engine.js','/styles.css','/vendor/three.module.min.js','/vendor/three.core.min.js','/vendor/three-addons/postprocessing/SSAOPass.js']){const r=await worker.fetch(new Request('https://kinora.test'+p),{DB:db});assert.equal(r.status,200,p);assert((await r.text()).length>100,p);}});

test('automatic request matching, explicit notification, scheduling and photo storage',async()=>{
 const c=client();await c('state');
 let r=await c('action',{type:'request',title:'I need a computer for college',category:'Electronics',quantity:1,notify:true});
 assert.equal(r.status,200);const p=r.state.plans[0];assert.equal(p.status,'Awaiting consent');assert.equal(p.contributions.length,4);assert.equal(r.state.messages.filter(x=>x.planId===p.id).length,4);
 assert.equal((await c('action',{type:'schedulePlan',id:p.id,when:'2027-01-02T10:00'})).status,400);
 for(const item of p.contributions)r=await c('action',{type:'consent',id:p.id,resourceId:item.resourceId,accept:true});
 assert.equal(r.state.plans[0].status,'Ready');r=await c('action',{type:'schedulePlan',id:p.id,when:'2027-01-02T10:00'});
 assert.equal(r.status,200);assert.equal(r.state.plans[0].scheduled,'2027-01-02T10:00');
 r=await c('action',{type:'completePlan',id:p.id});assert.equal(r.status,200);assert.equal(r.state.plans[0].status,'Completed');
 r=await c('action',{type:'request',title:'Ride to Riverside clinic',category:'Transport',quantity:1,notify:false,routeFrom:'Midtown',routeTo:'Riverside clinic',travelDay:'Friday',travelTime:'10:00'});
 assert.equal(r.status,200);assert.equal(r.state.plans[0].status,'Draft');assert.equal(r.state.plans[0].contributions[0].resourceId,'ride');assert(!r.state.messages.some(x=>x.planId===r.state.plans[0].id));
 const photo='data:image/webp;base64,'+readFileSync(new URL('../public/photos/monitor.webp',import.meta.url)).toString('base64');
 r=await c('action',{type:'offer',title:'Photo listing',category:'Electronics',quantity:1,photos:[photo],manufacturer:'Sample maker',model:'Sample model'});
 assert.equal(r.status,200);assert.equal(r.state.resources[0].photos[0],photo);assert.equal(r.state.resources[0].model,'Sample model');
 const asset=await worker.fetch(new Request('https://kinora.test/photos/laptop.webp'),{DB:db});assert.equal(asset.status,200);assert.equal(asset.headers.get('Content-Type'),'image/webp');assert.equal(new Uint8Array(await asset.arrayBuffer()).slice(0,4).join(','),'82,73,70,70');
});

test('broader judge workflows: edit/delete, malformed input, matching, campaign and competing reservations',async()=>{
 const c=client(),other=client(); await c('state'); await other('state');
 for(const mode of ['Offer','Lend','Exchange','Volunteer']){
   let r=await c('action',{type:'offer',title:'QA '+mode,description:'Test listing',category:'Skills',quantity:1,resourceMode:mode});assert.equal(r.status,200);const id=r.state.resources[0].id;
   assert.equal(r.state.resources[0].mode,mode);
   r=await c('action',{type:'edit',id,title:'Updated '+mode,description:'Updated description'});assert.equal(r.state.resources[0].title,'Updated '+mode);
   assert.equal((await c('action',{type:'remove',id})).status,200);
 }
 assert.equal((await c('action',null)).status,400);
 assert.equal((await c('action',{type:'offer',title:'Invalid',category:'Other',quantity:-1})).status,400);
 let r=await c('action',{type:'plan',needId:'n2'});const p=r.state.plans[0];assert.equal(p.contributions[0].resourceId,'ride');
 assert.equal((await c('action',{type:'plan',needId:'n2'})).status,409);
 await c('action',{type:'invite',id:p.id});await c('action',{type:'consent',id:p.id,resourceId:'ride',accept:true});
 assert.equal((await c('action',{type:'schedulePlan',id:p.id,when:'invalid'})).status,400);
 assert.equal((await c('action',{type:'schedulePlan',id:p.id,when:'2027-01-08T09:30'})).status,200);
 r=await c('action',{type:'completePlan',id:p.id});assert.equal(r.state.needs.find(n=>n.id==='n2').status,'Resolved');
 assert.equal((await c('action',{type:'plan',needId:'n2'})).status,409);
 assert.equal((await c('action',{type:'completePlan',id:p.id})).status,409);
 r=await c('action',{type:'campaign',title:'Forecast response',category:'Education',target:5});const camp=r.state.campaigns[0].id;
 await c('action',{type:'publishCampaign',id:camp});await c('action',{type:'contribute',id:camp,quantity:2});
 r=await c('action',{type:'contribute',id:camp,quantity:3});assert.equal(r.state.campaigns[0].status,'Completed');
 const results=await Promise.all([c('action',{type:'reserve',id:'tools',quantity:1}),c('action',{type:'reserve',id:'tools',quantity:1})]);
 assert.deepEqual(results.map(x=>x.status).sort(),[200,409]);
 r=await c('action',{type:'message',to:'maya',text:'QA message'});assert.equal(r.state.messages[0].text,'QA message');
 r=await c('action',{type:'saveSimulation',supply:15,demand:40,households:100,volunteers:4,policy:'balanced'});assert.equal(r.state.scenarios[0].result.optimized.fulfilled,15);
 r=await c('action',{type:'preferences',language:'hi',motion:false,consent:false});assert.equal(r.state.preferences.language,'hi');
 assert.equal((await other('state')).state.needs.find(n=>n.id==='n2').status,'Open');
 assert.equal((await c('state')).state.needs.find(n=>n.id==='n2').status,'Resolved');
 await c('reset',{});assert.equal((await c('state')).state.needs.find(n=>n.id==='n2').status,'Open');
});

test('final judge isolation and genuine participant workflow',async t=>{await judgeFlows(client,t)});
