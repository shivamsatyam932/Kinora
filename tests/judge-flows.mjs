import assert from 'node:assert/strict';
// Same assertions exercise the native HTTP server and the actual generated Worker.
export async function judgeFlows(client,t){
 await t.test('anonymous visitors: independent changes, reset and same engine',async()=>{
  const one=client(),two=client();let a=await one('state'),b=await two('state');
  assert.equal(a.state.demo,true);assert.equal(a.account,null);assert.equal(a.state.resources.length,b.state.resources.length);
  const base=a.state.resources.length;
  a=await one('action',{type:'offer',title:'Judge spare USB keyboard',category:'Electronics',quantity:3,resourceMode:'Lend',tags:'keyboard'});
  assert.equal(a.status,200);assert.equal(a.state.resources.length,base+1);
  const r=await one('action',{type:'request',title:'Borrow USB keyboard',category:'Electronics',quantity:2,notify:false});
  assert.equal(r.status,200);assert(r.state.plans[0].contributions.some(c=>c.quantity>0));assert.equal((await two('state')).state.resources.length,base);
  assert.equal((await two('reset',{})).status,200);assert.equal((await one('state')).state.resources.length,base+1);
  assert.equal((await one('reset',{})).status,200);assert.equal((await one('state')).state.resources.length,base);
  assert.equal((await one('state',undefined,'nonsense')).status,400);
 });
 await t.test('real member workflow, permission boundaries, demo reset does not alter real data',async()=>{
  const owner=client(),member=client(),outside=client();
  for(const [c,name] of [[owner,'Case owner'],[member,'Case member'],[outside,'Independent resident']]){
   const r=await c('auth',{action:'signup',name,email:name.replaceAll(' ','-')+'@example.invalid',password:'TestPassword123'});assert.equal(r.status,200);
  }
  assert.equal((await owner('auth',{action:'create',name:'Test residents',city:'Sample city'})).status,200);
  const own=await owner('state',undefined,'real');assert.equal(own.state.demo,false);assert.equal(own.state.resources.length,0);assert(own.invite);
  assert.equal((await member('auth',{action:'join',invite:own.invite})).status,200);
  const m=await member('state',undefined,'real');assert.equal(m.invite,null);
  assert.equal((await outside('auth',{action:'create',name:'Other residents',city:'Sample city'})).status,200);
  assert.equal((await owner('action',{type:'preferences',consent:true},'real')).status,200);
  assert.equal((await member('action',{type:'preferences',consent:true},'real')).status,200);
  let r=await owner('action',{type:'offer',title:'Spare study desk',category:'Furniture',quantity:1,resourceMode:'Lend',tags:'desk'},'real');assert.equal(r.status,200);
  const resource=r.state.resources[0].id;
  assert.equal((await outside('state',undefined,'real')).state.resources.length,0);
  assert.equal((await outside('action',{type:'reserve',id:resource,quantity:1},'real')).status,404);
  assert.equal((await member('action',{type:'remove',id:resource},'real')).status,403);
  r=await member('action',{type:'request',title:'Need a study desk',category:'Furniture',quantity:1,notify:true},'real');assert.equal(r.status,200);
  const plan=r.state.plans[0];assert.equal(plan.contributions[0].resourceId,resource);assert.equal(plan.status,'Awaiting consent');
  assert.equal((await member('action',{type:'consent',id:plan.id,resourceId:resource,accept:true},'real')).status,403);
  assert.equal((await outside('state',undefined,'real')).state.messages.length,0);
  assert.equal((await owner('action',{type:'consent',id:plan.id,resourceId:resource,accept:true},'real')).status,200);
  r=await member('action',{type:'schedulePlan',id:plan.id,when:'2027-01-03T10:00'},'real');assert.equal(r.status,200);
  r=await member('action',{type:'completePlan',id:plan.id},'real');assert.equal(r.status,200);assert.equal(r.state.resources.find(x=>x.id===resource).available,0);
  const loan=r.state.reservations.find(x=>x.resourceId===resource);
  assert.equal((await member('action',{type:'reservation',id:loan.id,status:'Returned'},'real')).status,403);
  assert.equal((await owner('action',{type:'reservation',id:loan.id,status:'Returned'},'real')).status,200);
  assert.equal((await member('action',{type:'message',to:own.actor,text:'QA: desk returned'},'real')).status,200);
  assert.equal((await owner('state',undefined,'real')).state.messages.some(x=>x.text==='QA: desk returned'),true);
  assert.equal((await outside('state',undefined,'real')).state.messages.length,0);
  assert.equal((await member('reset',{},'real')).status,403);
  assert.equal((await member('reset',{},'demo')).status,200);
  assert.equal((await member('state',undefined,'demo')).state.demo,true);
  assert.equal((await member('state',undefined,'real')).state.resources.find(x=>x.id===resource).available,1);
  assert.equal((await member('auth',{action:'logout'})).status,200);
  assert.equal((await member('action',{type:'offer',title:'Intruder',category:'Furniture',quantity:1},'real')).status,403);
  assert.equal((await owner('state',undefined,'real')).state.resources.length,1);
 });
}
