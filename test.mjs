import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
const file=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const fixture=JSON.parse(file('fixture.json'));
const logic=new Function('$input','$getWorkflowStaticData','$demoFilters',file('matching-v1.js.txt'));
const run=(cars, filters=fixture.filters, state={})=>logic({all:()=>cars.map(json=>({json}))},()=>state,filters);
test('V1 selects one discounted car and renders a bilingual card',()=>{
 const state={}, out=run(fixture.cars,fixture.filters,state);
 assert.equal(out.length,1);
 assert.equal(out[0].json.listing_id,'demo-low');
 assert.match(out[0].json.text,/Тиімді ұсыныс \/ Выгодное предложение/);
 assert.deepEqual(run(fixture.cars,fixture.filters,state),[]);
});
test('no baseline, mismatched city or engine, and inactive subscription produce no card',()=>{
 assert.deepEqual(run([fixture.cars.at(-1)]),[]);
 for(const patch of [{city:'pavlodar'},{vol_min:3.5},{active:false}]){
  assert.deepEqual(run(fixture.cars,{'demo-subscriber':{...fixture.filters['demo-subscriber'],...patch}}),[]);
 }
});
test('published demo is disabled, credential-free, uses only local/manual nodes, and generates the same card',()=>{
 const w=JSON.parse(file('vehicle-alert-v1.demo.json'));
 assert.equal(w.active,false); assert.deepEqual(w.pinData,{});
 assert.ok(w.nodes.every(node=>!node.credentials&&['manualTrigger','code','stickyNote'].some(t=>node.type==='n8n-nodes-base.'+t)));
 const [seed,core,preview]=w.nodes.filter(n=>n.type.endsWith('.code')).map(n=>n.parameters.jsCode);
 const input=new Function(seed)();
 const out=new Function('$input',core)({first:()=>input[0]});
 const display=new Function('$input',preview)({all:()=>out});
 assert.equal(display[0].json.sampleListing,'demo-low');
 assert.equal(display[0].json.mockRecipient,'demo-subscriber');
});
