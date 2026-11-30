const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {randomUUID} = require('node:crypto');

const source = fs.readFileSync(path.join(__dirname,'../worker/index.js'),'utf8');
const authToken = 'Bearer device.' + randomUUID() + '.' + randomUUID();
const request = headers => new Request('https://plant.example.invalid/plant/service-events',{method:'POST',headers});
const strokes = [[[100,300],[270,100],[440,260]]];
const body = {workDone:'Fitted a replacement switch',repairSignOff:{signer:'Tony',confirmed:true,
  defect:'Broken control switch',verification:'Verified switch operation',strokes}};
const exportsStart = source.indexOf('function publicPlantEvent(');
const exportsEnd = source.indexOf('async function appendPlantEvent(',exportsStart);
const load = vm.createContext({Request,Response,AbortSignal,
  cleanMultiline:(s,n) => String(s??'').trim().slice(0,n),
  corsResponse:(body,status=200) => new Response(body,{status})});
vm.runInContext(source.slice(exportsStart,exportsEnd),load);

(async() => {
  const {signedPlantRepair,publicPlantEvent} = load;
  const headers = {Authorization:authToken};
  let role = 'tony';
  let brokerStatus = 200;
  let verified = 0;
  const env = {REPAIR_DEVICE_BROKER:{async fetch(url,{method,headers}) {
    verified++;
    assert.equal(new URL(url).pathname,'/api/repair-devices/status');
    assert.equal(method,'POST');
    assert.equal(headers.Authorization,authToken);
    return Response.json({role,deviceId:'fixture-device'},{status:brokerStatus});
  }}};
  const good = await signedPlantRepair(body,request(headers),env);
  assert.equal(good.value.signer,'Tony');
  assert.equal(good.value.deviceId,'fixture-device');
  assert.deepEqual(good.value.strokes,strokes);
  const visibleEvent = publicPlantEvent({repairSignOff:good.value});
  assert.equal(visibleEvent.repairSignOff.signer,'Tony');
  assert.equal(visibleEvent.repairSignOff.strokes,undefined);
  assert.equal(visibleEvent.repairSignOff.deviceId,undefined);
  assert.equal((await signedPlantRepair(body,request({}),env)).error.status,401);
  assert.equal((await signedPlantRepair({...body,repairSignOff:{...body.repairSignOff,signer:'Gary'}},request(headers),env)).error.status,400);
  assert.equal((await signedPlantRepair({...body,repairSignOff:{...body.repairSignOff,strokes:[]}},request(headers),env)).error.status,400);
  assert.equal(verified,1);
  role = 'gary';
  assert.equal((await signedPlantRepair(body,request(headers),env)).error.status,401);
  brokerStatus = 401;
  assert.equal((await signedPlantRepair(body,request(headers),env)).error.status,401);
  brokerStatus = 503;
  assert.equal((await signedPlantRepair(body,request(headers),env)).error.status,503);
  console.log('PASS Tony signed repair credential, role, validation, privacy and broker failure');
})().catch(error => { console.error(error); process.exitCode = 1; });
