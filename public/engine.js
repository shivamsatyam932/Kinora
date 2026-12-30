// Deterministic, shared decision engine. No model calls are simulated here.
export const uid=()=>globalThis.crypto?.randomUUID?.() || Math.random().toString(36).slice(2);
const norm=x=>String(x??"").normalize('NFKC').toLowerCase();
const semantic=x=>norm(x).replace(/कंप्यूटर|कम्प्यूटर|लैपटॉप|संगणक/g,' computer laptop ').replace(/किताबें|किताब|पुस्तक|पाठ्यपुस्तक/g,' books textbooks ').replace(/अस्पताल|दवाखाना/g,' hospital clinic ').replace(/सवारी|यात्रा|गाड़ी/g,' ride transport ').replace(/साइकिल/g,' bicycle bike ').replace(/औज़ार|उपकरण/g,' tools ').replace(/कुर्सी/g,' chair ').replace(/मेज़|मेज/g,' desk ').replace(/पंखा/g,' fan ').replace(/जैकेट|कपड़े/g,' jacket clothing ');
export const categories=['Education','Electronics','Household','Clothing','Tools','Transport','Skills','Food','Furniture','Community spaces','Other'];
export const places=[
{id:'h1',name:'Maple House',kind:'Household',x:-31,z:-25},{id:'h2',name:'Willow Court',kind:'Household',x:-12,z:-25},{id:'h3',name:'Cedar House',kind:'Household',x:10,z:-25},{id:'h4',name:'Oak Cottage',kind:'Household',x:29,z:-25},
{id:'h5',name:'Juniper House',kind:'Household',x:-31,z:-3},{id:'park',name:'Meadow Park',kind:'Park',x:-12,z:-3},{id:'h6',name:'Harbor House',kind:'Household',x:10,z:-3},{id:'h7',name:'Birch Apartments',kind:'Household',x:29,z:-3},
{id:'school',name:'Brighton Learning Centre',kind:'School',x:-31,z:21},{id:'h8',name:'Rose Cottage',kind:'Household',x:-12,z:21},{id:'hub',name:'Neighbourhood Hub',kind:'Community centre',x:10,z:21},{id:'h9',name:'Elm House',kind:'Household',x:29,z:21},{id:'clinic',name:'Riverside Clinic',kind:'Clinic',x:51,z:-18},{id:'market',name:'Meadow Market',kind:'Shop',x:51,z:16}];
const ppl=[['maya','Maya Patel','h1','MP','#dbeafe'],['arjun','Arjun Mehta','h2','AM','#fce7f3'],['leah','Leah Turner','h3','LT','#e0e7ff'],['noah','Noah Kim','h4','NK','#ccfbf1'],['sara','Sara Ahmed','h5','SA','#fef3c7'],['dev','Dev Sharma','h6','DS','#e0f2fe'],['aisha','Aisha Khan','h7','AK','#f3e8ff'],['oliver','Oliver Chen','h8','OC','#dcfce7'],['mina','Mina Das','h9','MD','#fee2e2'],['you','You','hub','YO','#dbeafe']];
export const seed=()=>({name:'Meadowbrook',city:'International demo neighbourhood',demo:true,people:ppl.map(([id,name,place,initials,color])=>({id,name,place,initials,color,consent:true})),resources:[
['laptop','Laptop • damaged display','Electronics','arjun',1,'Working HDMI output, owner says internal display is damaged.','laptop,computer,hdmi,repair','Offer'],
['monitor','24-inch HDMI monitor','Electronics','leah',1,'Tested HDMI input; power cable included.','monitor,hdmi,computer','Lend'],
['keyboard','USB keyboard and mouse','Electronics','noah',1,'USB-A wired accessories.','keyboard,mouse,usb,computer','Offer'],
['repair','Computer repair assistance','Skills','dev',1,'Volunteer can inspect and test compatibility before handover.','repair,computer,skill','Volunteer'],
['books','Class 10 mathematics textbooks','Education','maya',8,'Used, clean copies.','books,textbooks,mathematics,school','Offer'],
['books2','School textbooks bundle','Education','aisha',7,'Mixed curriculum; confirm edition.','books,textbooks,school','Offer'],
['ride','Weekly ride to Riverside clinic','Transport','oliver',2,'Friday 09:30, Midtown route, opt-in only.','ride,clinic,transport,riverside,friday','Volunteer'],
['tools','Household toolkit','Tools','sara',1,'Screwdrivers and spanners.','tools,repair','Lend'],
['bike','Adult bicycle','Transport','mina',1,'Owner confirms usable; inspect before borrowing.','bike,bicycle,transport','Lend'],
['clothes','Winter jackets','Clothing','noah',4,'Clean adult sizes.','winter,jacket,clothing','Offer'],
['tutor','Math tutoring','Skills','maya',3,'Three one-hour slots on weekends.','math,tutor,education,skill','Volunteer'],
['desk','Study desk','Furniture','leah',1,'Solid wooden desk.','desk,furniture,study','Offer'],
['lamp','LED desk lamp','Household','aisha',2,'Working lamp with cable.','lamp,study,electric','Offer'],
['fan','Portable fan','Household','mina',2,'Two working fans.','fan,summer,household','Lend']
].map(([id,title,category,owner,quantity,description,tags,mode])=>({id,title,category,owner,quantity,available:quantity,description,tags:tags.split(','),mode,...(id==='ride'?{routeFrom:'Midtown',routeTo:'Riverside clinic',travelDay:'Friday',travelTime:'09:30'}:{}),created:'2026-12-29T09:00:00Z'})),
needs:[
{id:'n1',title:'A computer for college coursework',description:'Need a usable computer for programming and classes. A repaired or borrowed setup works.',category:'Electronics',quantity:1,urgency:4,owner:'sara',status:'Open',created:'2026-12-29T09:00:00Z'},
{id:'n2',title:'Ride to Riverside clinic',description:'Non-emergency scheduled appointment Friday at 10:00, Midtown to Riverside clinic.',category:'Transport',quantity:1,urgency:4,owner:'mina',status:'Open',routeFrom:'Midtown',routeTo:'Riverside clinic',travelDay:'Friday',travelTime:'10:00',created:'2026-12-29T10:00:00Z'},
{id:'n3',title:'Textbooks for the new term',description:'40 students need suitable school textbooks.',category:'Education',quantity:40,urgency:3,owner:'maya',status:'Open',created:'2026-12-28T11:00:00Z'},
{id:'n4',title:'Borrow a household toolkit',description:'Need a toolkit for a weekend furniture repair.',category:'Tools',quantity:1,urgency:2,owner:'noah',status:'Open',created:'2026-12-29T11:00:00Z'},
{id:'n5',title:'Winter jackets for the youth club',description:'Looking for clean jackets, assorted sizes.',category:'Clothing',quantity:6,urgency:3,owner:'aisha',status:'Open',created:'2026-12-29T12:00:00Z'},
{id:'n6',title:'A study desk',description:'A small desk for a shared study room.',category:'Furniture',quantity:1,urgency:2,owner:'dev',status:'Open',created:'2026-12-29T13:00:00Z'}],
history:[{month:'Jul',demand:12,supply:20},{month:'Aug',demand:18,supply:22},{month:'Sep',demand:15,supply:18},{month:'Oct',demand:24,supply:22},{month:'Nov',demand:28,supply:19},{month:'Dec',demand:40,supply:15}],
campaigns:[{id:'c1',title:'Books for a brighter term',description:'Collect 25 additional curriculum-compatible textbooks for the learning centre.',category:'Education',target:25,contributed:0,status:'Draft',owner:'you'}],
plans:[],messages:[],events:[],reservations:[],reports:[],scenarios:[],preferences:{language:'en',motion:true},created:new Date().toISOString()});
export const emptyCommunity=(name,city)=>({name,city,demo:false,people:[],resources:[],needs:[],history:[],campaigns:[],plans:[],messages:[],events:[],reservations:[],reports:[],scenarios:[],preferences:{language:'en',motion:true},created:new Date().toISOString()});
export const person=(s,id)=>s.people.find(x=>x.id===id)||{name:'Community member',initials:'CM',color:'#e2e8f0',place:'hub'};
export const available=s=>s.resources.filter(r=>r.available>0);
const words=s=>semantic(s).split(/[^\p{L}\p{N}]+/u).filter(w=>w.length>2 && !['the','and','for','with','need','want','please','looking','have','some','can','give'].includes(w));
const score=(r,query)=>{let q=words(query),t=norm([r.title,r.description,r.category,...r.tags].join(' '));return q.reduce((a,b)=>a+(t.includes(b)?1:0),0)};
export function matching(s,query,category){
 return available(s).filter(r=>!category||r.category===category).map(r=>({...r,score:score(r,query)})).filter(r=>!query||r.score>0||(!words(query).length&&r.category===category)).sort((a,b)=>b.score-a.score||b.available-a.available);
}
export function suggest(s,query,needId){
 const need=s.needs.find(n=>n.id===needId);const q=semantic([query,need?.title,need?.description].join(' '));
 const list=available(s).filter(r=>s.demo||!need||r.owner!==need.owner); let title, requirements=[],explanation=[],kind='Direct match';
 if(/computer|laptop|programming|कंप्यूटर|लैपटॉप/.test(q)){
  title='Build a workable study computer';kind='Collective solution';
  const get=t=>list.find(r=>r.tags.includes(t)&&r.category==='Electronics');
  const laptop=get('laptop'), monitor=get('monitor'), keyboard=get('keyboard'), repair=list.find(r=>r.category==='Skills'&&r.tags.includes('repair')&&r.tags.includes('computer'));
  requirements=[['Computer',laptop],['Compatible monitor',monitor],['Input accessories',keyboard],['Safety / compatibility check',repair]];
  const compatibility=!!laptop&&!!monitor&&laptop.tags.includes('hdmi')&&monitor.tags.includes('hdmi');
  explanation=['Separate contributions can form a usable study setup.','Confirm HDMI input/output and USB connections, power cables, actual condition and a volunteer inspection before handover.',compatibility?'The listed laptop and monitor both advertise HDMI; physical verification is still required.':'Compatibility is unverified; collect specifications first.'];
 }else if(/ride|transport|clinic|hospital|अस्पताल|यात्रा/.test(q)){
  title='Coordinate a voluntary clinic ride';kind='Hidden opportunity';
  const to=norm(need?.routeTo),from=norm(need?.routeFrom),day=norm(need?.travelDay),at=need?.travelTime;
  const minutes=t=>{const m=/^(\d{1,2}):(\d{2})$/.exec(t||'');return m?Number(m[1])*60+Number(m[2]):null};
  const r=list.find(x=>{if(x.category!=='Transport'||!x.tags.includes('ride')||!person(s,x.owner).consent&&!s.demo)return false;
    if(x.routeTo||to){if(!to||!from||!day||!at||!x.routeTo||!x.routeFrom||!x.travelDay||!x.travelTime)return false;if(norm(x.routeTo)!==to||norm(x.routeFrom)!==from||norm(x.travelDay)!==day)return false;const a=minutes(at),b=minutes(x.travelTime);return a!==null&&b!==null&&a>=b&&a-b<=120}
    return s.demo&&(/riverside|clinic/.test(q)?x.tags.includes('riverside')||x.tags.includes('clinic'):true)&&(/friday/.test(q)?x.tags.includes('friday'):true);});
  requirements=[['Route-compatible volunteer',r]];
  explanation=['Match only voluntarily disclosed route and time information. Check both people’s availability and consent.','This is a non-emergency ride proposal; do not use it for emergency medical transportation.'];
 }else{
  title=need?.title||query||'Resource match';const matches=matching({...s,resources:list},q,need?.category);let remaining=need?.quantity||1;
  for(const r of matches){if(remaining<=0)break;const n=Math.min(remaining,r.available);requirements.push([r.title,r,n]);remaining-=n;}
  if(remaining>0)requirements.push(['Remaining unmet quantity',null,remaining]);
  explanation=['Matches use category, keyword relevance and available quantities. Resource condition and suitability must be confirmed by participants.'];
 }
 const contributions=requirements.filter(x=>x[1]).map(([role,r,quantity=1])=>({resourceId:r.id,owner:r.owner,role,quantity,status:'Pending'}));
 const missing=requirements.filter(x=>!x[1]).map(x=>({role:x[0],quantity:x[2]||1}));
 if(kind==='Collective solution'&&requirements[0][1]&&requirements[1][1]&&(!requirements[0][1].tags.includes('hdmi')||!requirements[1][1].tags.includes('hdmi')))missing.push({role:'Confirm a compatible display interface',quantity:1});
 return {id:uid(),title,kind,needId:need?.id||null,query:String(query||need?.title||'').slice(0,500),contributions,missing,explanation,status:'Draft',created:new Date().toISOString()};
}
export function forecast(s){
 const hist=s.history||[]; if(hist.length<3)return {available:false,reason:'At least three monthly observations are needed. No reliable forecast yet.',history:hist};
 const values=hist.map(x=>Number(x.demand));const alpha=.45;let f=values[0];let errs=[];for(let i=1;i<values.length;i++){errs.push(Math.abs(values[i]-f));f=alpha*values[i]+(1-alpha)*f;}
 const slope=(values.at(-1)-values[0])/(values.length-1);const next=Math.max(0,Math.round(f+slope));const mae=errs.reduce((x,y)=>x+y,0)/errs.length;
 const supply=s.resources.filter(r=>r.category==='Education'&&r.tags.some(t=>t==='books'||t==='textbooks')).reduce((x,r)=>x+r.available,0);
 return {available:true,history:hist,expected:next,supply,shortage:Math.max(0,next-supply),low:Math.max(0,Math.floor(next-mae)),high:Math.ceil(next+mae),mae:+mae.toFixed(1),method:'Exponential smoothing (α=0.45) with historical trend. Range ± mean absolute one-step error; not a confidence interval.'};
}
export function allocate(requests,supply,policy='balanced'){
 const input=requests.map(n=>({...n,quantity:Math.max(0,Math.floor(Number(n.quantity)||0)),urgency:Math.max(1,Math.min(5,Number(n.urgency)||1))}));
 supply=Math.max(0,Math.floor(Number(supply)||0));let remaining=supply;
 const ordered=[...input].sort((a,b)=>policy==='fifo'?(String(a.created).localeCompare(String(b.created))):b.urgency-a.urgency||String(a.created).localeCompare(String(b.created)));
 const per=Object.fromEntries(input.map(x=>[x.id,0]));
 if(policy==='fifo'){for(const n of ordered){const q=Math.min(n.quantity,remaining);per[n.id]=q;remaining-=q;}}
 else{while(remaining>0){let eligible=ordered.filter(n=>per[n.id]<n.quantity);if(!eligible.length)break;eligible.sort((a,b)=>(per[a.id]/Math.max(1,a.quantity)/a.urgency)-(per[b.id]/Math.max(1,b.quantity)/b.urgency)||b.urgency-a.urgency);per[eligible[0].id]++;remaining--;}}
 const rows=input.map(n=>({...n,allocated:per[n.id]}));const demand=input.reduce((a,n)=>a+n.quantity,0);const fulfilled=supply-remaining;const ratios=rows.filter(x=>x.quantity>0).map(x=>x.allocated/x.quantity);const sum=ratios.reduce((a,b)=>a+b,0),sumSq=ratios.reduce((a,b)=>a+b*b,0);const fairness=ratios.length&&sumSq?sum*sum/(ratios.length*sumSq):0;
 return {rows,demand,supply,fulfilled,shortage:demand-fulfilled,remaining,fairness:+fairness.toFixed(3),resolved:rows.filter(x=>x.quantity>0&&x.allocated===x.quantity).length};
}
export function simulate(s,{supply=15,demand=40,volunteers=4,households=100,policy='balanced'}={}){
 demand=Math.max(0,Math.min(10000,Math.round(Number(demand)||0)));supply=Math.max(0,Math.min(10000,Math.round(Number(supply)||0)));volunteers=Math.max(0,Math.min(1000,Math.round(Number(volunteers)||0)));households=Math.max(1,Math.min(10000,Math.round(Number(households)||100)));
 const d=Math.round(demand*households/100);const n=[{id:'a',title:'Learning centre',quantity:Math.floor(d*.4),urgency:4,created:'2026-12-20'},{id:'b',title:'Student group',quantity:Math.floor(d*.35),urgency:3,created:'2026-12-19'},{id:'c',title:'Community library',quantity:d-Math.floor(d*.4)-Math.floor(d*.35),urgency:2,created:'2026-12-18'}];
 const capacity=volunteers*10;const available=Math.min(capacity,supply);return {optimized:allocate(n,available,policy),baseline:allocate(n,available,'fifo'),capacity,households,volunteers,assumptions:'Illustrative scenario: demand scales from 100 households; each volunteer can handle 10 items. No real inventory is changed.'};
}
export function metrics(s){return {resources:s.resources.reduce((a,r)=>a+r.available,0),needs:s.needs.filter(n=>n.status==='Open').length,people:s.people.length,solutions:s.plans.filter(p=>p.status==='Completed').length,active:s.plans.filter(p=>!['Completed','Cancelled'].includes(p.status)).length,transfers:s.reservations.filter(r=>['Completed','Returned'].includes(r.status)).reduce((a,r)=>a+r.quantity,0),contributions:s.campaigns.reduce((a,c)=>a+c.contributed,0)};}
