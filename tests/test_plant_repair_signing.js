const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname,'../worker/index.js'),'utf8');
const strokes = [[[100,300],[270,100],[440,260]]];
const body = {workDone:'Fitted a replacement switch',repairSignOff:{signer:'Tony',confirmed:true,
  defect:'Broken control switch',verification:'Verified switch operation',strokes}};
const exportsStart = source.indexOf('function publicPlantEvent(');
const exportsEnd = source.indexOf('async function appendPlantEvent(',exportsStart);
const context = vm.createContext({cleanMultiline:(value,limit) => String(value??'').trim().slice(0,limit)});
vm.runInContext(source.slice(exportsStart,exportsEnd),context);
const {signedPlantRepair,publicPlantEvent} = context;
const saved = signedPlantRepair(body);
assert.equal(saved.signer,'Tony');
assert.equal(saved.method,'declared_name_drawn_signature');
assert.deepEqual(saved.strokes,strokes);
assert.equal(saved.deviceId,undefined);
const visibleEvent = publicPlantEvent({repairSignOff:saved});
assert.equal(visibleEvent.repairSignOff.signer,'Tony');
assert.equal(visibleEvent.repairSignOff.strokes,undefined);
for (const invalid of [{signer:'Gary'},{signer:''},{strokes:[]},{confirmed:false},{verification:''}]) {
  assert.equal(signedPlantRepair({...body,repairSignOff:{...body.repairSignOff,...invalid}}),null);
}
console.log('PASS declared Tony repair with a signature and check, and privacy of the drawn mark');
