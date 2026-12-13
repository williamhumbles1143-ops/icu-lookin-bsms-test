const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const root=process.env.ICU_SOURCE_ROOT || path.resolve(__dirname,'../sources');
function load(role){
 const source=fs.readFileSync(path.join(root,role,'assets/app.js'),'utf8');
 const state={appointments:[],walkins:[],availability:{}};
 const context=vm.createContext({loadAppointments:()=>state.appointments,loadKey:(key,fallback)=>state[key]??fallback,AVAILABILITY_KEY:'availability',WALKIN_KEY:'walkins'});
 // These named functions are contiguous in the current applications.
 const start=source.indexOf('function overlap('),end=source.indexOf('function normalizePhone(',start);
 assert.ok(start>=0&&end>start,'Conflict helpers moved; update extraction');
 vm.runInContext(source.slice(start,end),context);
 return {state,conflict:(barber,start,end)=>context.hasConflict(barber,start,end)};
}
const at=t=>'2030-01-02T'+t+':00';
const record=(status='Scheduled')=>({barber:'Will',startAt:at('10:00'),endAt:at('11:00'),status});
for(const role of ['client','barbers','owner']){
 test(role+': overlap, boundaries, barber isolation and cancellation',()=>{
  const {state,conflict}=load(role);state.appointments=[record()];
  assert.equal(conflict('Will',at('10:30'),at('11:30')),true);
  assert.equal(conflict('Will',at('09:30'),at('10:00')),false);
  assert.equal(conflict('Will',at('11:00'),at('11:30')),false);
  assert.equal(conflict('Other',at('10:30'),at('11:30')),false);
  for(const status of ['Cancelled','Last Second Cancellation']){
   state.appointments=[record(status)];
   assert.equal(conflict('Will',at('10:30'),at('11:30')),false);
  }
 });
 test(role+': active walk-in blocks slot; completed walk-in releases it',()=>{
  const {state,conflict}=load(role);state.walkins=[record('In Chair')];
  assert.equal(conflict('Will',at('10:30'),at('11:30')),true);
  state.walkins=[record('Completed')];
  assert.equal(conflict('Will',at('10:30'),at('11:30')),false);
 });
 test(role+': blocked time, boundaries, isolation and removal',()=>{
  const {state,conflict}=load(role);
  state.availability.Will={blockedTimes:[record()]};
  assert.equal(conflict('Will',at('10:30'),at('11:30')),true,'Blocked time must be enforced');
  assert.equal(conflict('Will',at('11:00'),at('11:30')),false);
  assert.equal(conflict('Other',at('10:30'),at('11:30')),false);
  state.availability.Will.blockedTimes=[];
  assert.equal(conflict('Will',at('10:30'),at('11:30')),false);
 });
}
