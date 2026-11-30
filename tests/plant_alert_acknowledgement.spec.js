const { test, expect } = require('@playwright/test');

const WORKER_URL = 'https://pmg-driver-sync.jimpmgr.workers.dev';
const APP_URL = process.env.PMG_DRIVER_APP_BASE_URL || 'http://127.0.0.1:4179';

test('Tony explicitly acknowledges the current plant alert and sees the recorded proof', async ({ page }) => {
  let acknowledged = false;
  let acknowledgementPosts = 0;
  const asset = () => ({
    id: 'plant-test-alert',
    plantNumber: 'TEST 1',
    displayName: 'Test digger',
    plantGroup: 'diggers',
    plantGroupLabel: 'Diggers',
    dueStatus: 'overdue',
    dueLabel: 'Service overdue',
    dueMeta: { state: 'overdue', dueType: 'date', dueDate: '2026-08-01', days: -6 },
    nextServiceDueDate: '2026-08-01',
    alertAcknowledgement: acknowledged
      ? { current: true, acknowledgedBy: 'Tony', acknowledgedAt: '2026-08-07T19:30:00.000Z' }
      : { current: false, acknowledgedBy: '', acknowledgedAt: '' },
  });

  await page.route(`${WORKER_URL}/**`, async route => {
    const url = new URL(route.request().url());
    if (url.pathname === '/plant/alerts/plant-test-alert/acknowledge' && route.request().method() === 'POST') {
      acknowledgementPosts += 1;
      acknowledged = true;
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true, idempotent: false, asset: asset() }) });
    }
    if (url.pathname === '/plant/assets/plant-test-alert') {
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ asset: asset(), history: [], filterParts: [], reviewItems: [] }) });
    }
    if (url.pathname === '/plant/assets') {
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ schema: 'pmg-plant-state-v1', stats: { assetCount: 1, overdueCount: 1 }, assets: [asset()], reviewItems: [] }) });
    }
    if (url.pathname === '/plant/push-config') {
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ enabled: false, publicKey: '' }) });
    }
    return route.fulfill({ status: 200, contentType: 'application/json', body: '{}' });
  });

  await page.goto(`${APP_URL}/plant`);
  await expect(page.getByText('Service overdue - Test digger')).toBeVisible();
  await page.getByRole('button', { name: 'I’ve seen this' }).click();
  await expect.poll(() => acknowledgementPosts).toBe(1);
  await expect(page.getByText(/Seen by Tony/)).toBeVisible();
  await expect(page.getByText(/Marked as seen by Tony/)).toBeVisible();
});

test('Tony must redraw after changing the repair he already signed', async ({ page }) => {
  const asset = {id:'plant-test-repair',displayName:'Fixture digger',plantNumber:'TEST 2',plantGroup:'diggers'};
  const attempts = [];
  await page.route(`${WORKER_URL}/**`, async route => {
    const endpoint = new URL(route.request().url()).pathname;
    const json = body => route.fulfill({status:200,json:body});
    if (endpoint === '/plant/assets') return json({assets:[asset],reviewItems:[]});
    if (endpoint === '/plant/assets/'+asset.id) return json({asset,history:[],filterParts:[],reviewItems:[]});
    if (endpoint === '/plant/service-events' && route.request().method() === 'POST') {
      const body = route.request().postDataJSON();
      attempts.push(body);
      return json({ok:true,requestId:body.requestId,event:{id:'signed-fixture',assetId:body.assetId,date:body.date,
        repairSignOff:{method:'declared_name_drawn_signature',signer:'Tony'}}});
    }
    return json({});
  });
  await page.goto(`${APP_URL}/tony`);
  await expect(page.getByText('Worker live',{exact:true})).toBeVisible();
  await page.locator('.asset-button').first().click();
  await page.getByRole('combobox',{name:'Service type'}).selectOption('Repair');
  await page.getByRole('textbox',{name:'What was the defect?'}).fill('Control switch failed');
  await page.getByRole('textbox',{name:'What did you repair?'}).fill('Fitted replacement switch');
  const check = page.getByRole('textbox',{name:'What did you check and what was the result?'});
  await check.fill('Operated switch and verified operation');
  await page.getByRole('combobox',{name:'Your name'}).selectOption('Tony');
  const confirm = page.getByRole('checkbox',{name:'I confirm the repair and check recorded here.'});
  await confirm.check();
  const pad = page.locator('#plantRepairSignature');
  async function draw() {
    await pad.scrollIntoViewIfNeeded();
    const box = await pad.boundingBox();
    await page.mouse.move(box.x+22,box.y+32);
    await page.mouse.down();
    await page.mouse.move(box.x+85,box.y+55,{steps:4});
    await page.mouse.move(box.x+140,box.y+38,{steps:4});
    await page.mouse.up();
  }
  await draw();
  await check.fill('Tested each control position after fitting');
  await expect(confirm).not.toBeChecked();
  await confirm.check();
  await page.getByRole('button',{name:'Save repair sign-off'}).click();
  await expect(page.getByText('Sign with your finger for this plant item before saving.')).toBeVisible();
  expect(attempts).toHaveLength(0);
  await draw();
  await page.getByRole('button',{name:'Save repair sign-off'}).click();
  await expect.poll(()=>attempts.length).toBe(1);
  expect(attempts[0].repairSignOff.verification).toBe('Tested each control position after fitting');
});
