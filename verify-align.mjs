import fs from 'node:fs';import assert from 'node:assert/strict';import {planningSnapshot,compareDelivery,alignToBuilt,validateLayout} from './dist/ribbon-delivery.js';
// Owner action "align the whole plan to the release": every built item ends at its built place; only icons may differ.
// Usage: node verify-align.mjs [workspace.json with state.ribbonDeployment]. Without one, a synthetic delivery from the seed is used.
const file=process.argv[2];let s;
if(file){s=JSON.parse(fs.readFileSync(file,'utf8')).state;}
else{s=structuredClone(JSON.parse(fs.readFileSync('dist/seed.json','utf8')));s=s.state||s;
 const snap=await planningSnapshot(s),all=new Map(snap.nodes.map(n=>[n.id,n])),up=n=>n.parent==='ribbon'||!!all.get(n.parent)&&up(all.get(n.parent));
 const nodes=structuredClone(snap.nodes.filter(up)),panels=nodes.filter(n=>n.type==='panel');
 // Move the first button of panel 0 to the end of panel 1, rename one, add a panel with a new button, drop one built button.
 const b=nodes.find(n=>n.type==='button'&&n.parent===panels[0].id),c=nodes.find(n=>n.type==='button'&&n.parent===panels[1].id);
 const gone=nodes.filter(n=>n.type==='button'&&n.parent===panels[1].id).at(-1);
 b.parent=panels[1].id;b.order=9999;c.label='Renamed';nodes.splice(nodes.indexOf(gone),1);
 nodes.push({id:'new-panel',type:'panel',parent:'ribbon',order:panels.length,label:'New',tooltip:'',command:'',iconHash:'0'.repeat(64)},{id:'new-tool',type:'button',parent:'new-panel',order:0,label:'Tool',tooltip:'t',command:'X.Cmd',iconHash:'0'.repeat(64)});
 for(const list of Object.values(Object.groupBy(nodes,n=>n.parent)))list.sort((x,y)=>x.order-y.order).forEach((x,i)=>x.order=i);
 s.ribbonDeployment={deliveryId:'test',packageVersion:'9.9.9',nodes:validateLayout(nodes),requested:snap};s.__gone=gone.id;}
const d=s.ribbonDeployment,before=compareDelivery(await planningSnapshot(s),d);
const keep=new Map(s.nodes.map(n=>[n.id,{icon:n.icon,notes:n.notes,status:n.status}]));
const report=alignToBuilt(s,d);
const after=compareDelivery(await planningSnapshot(s),d),built=new Set(d.nodes.map(n=>n.id));
const off=after.filter(r=>built.has(r.id)&&r.different.some(k=>k!=='iconHash'));
assert.deepEqual(off,[],'built items still off: '+JSON.stringify(off.slice(0,5)));
for(const n of d.nodes)assert.ok(s.nodes.some(x=>x.id===n.id),'missing '+n.id);
for(const [id,v] of keep){const n=s.nodes.find(x=>x.id===id);if(n&&built.has(id)){assert.equal(n.icon,v.icon);assert.equal(n.notes,v.notes);assert.equal(n.status,v.status);}}
if(s.__gone)assert.equal(s.nodes.find(n=>n.id===s.__gone).parent,'backlog');
const again=structuredClone(s.nodes);alignToBuilt(s,d);assert.deepEqual(s.nodes,again,'second run must change nothing');
console.log('before: '+before.filter(r=>r.implemented).length+' match; after: every built item in place (icons may differ).',JSON.stringify(Object.fromEntries(Object.entries(report).map(([k,v])=>[k,v.length]))));
console.log('PASS align plan to built');
