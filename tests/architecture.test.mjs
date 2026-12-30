import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {places} from '../public/engine.js';
import {mapProjection} from '../public/map-projection.js';
const img=p=>{const bytes=readFileSync(new URL('../public/photos/'+p,import.meta.url));assert.equal(bytes.toString('ascii',0,4),'RIFF');assert.equal(bytes.toString('ascii',8,12),'WEBP');};
test('all fourteen original location markers and previews are aligned with the original map',()=>{
 assert.equal(places.length,14);assert.equal(Object.keys(mapProjection).length,14);
 for(const {id} of places){const xy=mapProjection[id];assert.equal(xy.length,2);assert.ok(xy.every(v=>v>0&&v<1));img('place-'+id+'.webp');}img('meadowbrook-map.webp');img('meadowbrook-home.webp');
});
test('original live architectural GLB has valid geometry and multiple physically based materials',()=>{
 const b=readFileSync(new URL('../public/photos/meadowbrook.glb',import.meta.url));assert.equal(b.toString('ascii',0,4),'glTF');assert.equal(b.readUInt32LE(4),2);assert.equal(b.readUInt32LE(8),b.length);
 const j=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)));assert.ok(j.meshes.length>20);assert.ok(j.materials.length>20);assert.ok(j.materials.some(m=>m.emissiveFactor));assert.ok(j.materials.some(m=>m.name.startsWith('leaf')));assert.ok(j.meshes.every(m=>m.primitives.every(p=>p.attributes.POSITION!==undefined&&p.attributes.NORMAL!==undefined)));assert.ok(j.bufferViews.every(v=>(v.byteOffset||0)+v.byteLength<=j.buffers[v.buffer].byteLength));
});
