const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const source=fs.readFileSync(path.join(__dirname,'../worker/index.js'),'utf8');
function fn(name){const re=new RegExp('(?:async )?function '+name+'\\(');const m=re.exec(source);assert(m,name);const end=source.indexOf('\n}',m.index);return source.slice(m.index,end+2);}
let histories=[],historyError=false,calls=0;
const ctx={console,Number,Math,JSON,String,Array,Set,Request,encodeURIComponent,
 AGREED_COMPLETION_POLICY:{manual_job_holds:{'99':true}},COLLECTED_CONCRETE_RATES:{'Collected concrete - Recycled':120},
 PM_GROUNDWORKS_CUSTOMER_ID:'pmg',WYRE_BUILDING_SUPPLIES_CUSTOMER_ID:'wyre',
 jobHasExistingPrice:j=>!!(j.quotedPrice||j.totalPrice),jobCustomerId:j=>j.customerId,jobCustomerName:j=>j.customerName||'',firstConsignment:j=>j.consignments[0],jobGoodsDescription:j=>j.consignments[0].goodsDescription,jobCustomerReference:j=>j.customerReference||'',cleanText:v=>String(v||''),
 htFetch:async()=>{calls++;if(historyError)throw Error('offline');return {ok:true,json:async()=>histories}},
 agreedCompletionAutoPrice:async job=>({job,changed:false,reason:'other_material'}),isDeliveredConcreteJob:j=>/concrete|ST1/.test(j.consignments[0].goodsDescription),
 normaliseConcreteType:s=>s,inferConcreteType:()=> 'recycled',completionPricingReview:(job,reason)=>({job,changed:false,reason}),
 clearCompletionPricingReview:x=>x,applyResolvedDeliveryPostcode:j=>j,
 collectedConcreteQuote:()=>({amount:120}),driverAddedQuantityAndUnit:b=>({quantity:b.quantity,unit:b.unit}),internalPmgReferenceText:()=>false,
 CONCRETE_RATES:{recycled:{over3:135,under3:155}},CONCRETE_SMALL_LOAD_THRESHOLD_M3:3.5,CONCRETE_SUB_HALF_M3_MULTIPLIER:1.75,CONCRETE_SUB_POINT_EIGHT_M3_MULTIPLIER:1.25,
 normaliseStructuredAddress:()=>({postcode:'PR36HE'}),CONCRETE_PRICE_API:'https://example.invalid',safeJsonParse:JSON.parse,
 fetch:async()=>({ok:true,text:async()=>JSON.stringify({calculation:{totalExVat:135,deliveryBand:{}},pricingVersion:'generic'})})};
vm.createContext(ctx);
vm.runInContext(source.match(/\/\/ BEGIN CUSTOMER CONCRETE AGREEMENT[\s\S]*?\/\/ END CUSTOMER CONCRETE AGREEMENT/)[0],ctx);
for(const n of ['resolveConcretePourTime','concreteWaitingChargeNote','setConcreteWaitingChargeNote','completionPricingBody','concreteDeliveryPrice','driverAddedConcreteAutoPrice','completionAutoPrice'])vm.runInContext(fn(n),ctx);
const id='b4482d71-a8ac-4648-8ae1-ced8074f0972';
const body={customerId:id,customerName:'Simon Ward Groundworks Limited',date:'2026-12-02',material:'ST1 recycled concrete',unit:'m3',quantity:8.38};
const job={id:'exact-hidden-id',jobId:12661,customerId:id,deliveryDate:'2026-12-02',active:true,cancelled:false,totalWeight:8.38,quotedPrice:0,totalPrice:0,trafficNotes:'Not paid',accountNotes:'',consignments:[{goodsDescription:'ST1 recycled concrete',invoicedCount:0,invoiceExportCount:0}]};
let checks=0;const eq=(a,b)=>{assert.equal(a,b);checks++};
(async()=>{
 for(const material of ['ST1 recycled concrete','C40 quarried concrete','GEN3 concrete','Collected concrete - Recycled','Collected concrete - Quarried']) for(const q of [.25,.5,1,3.5,4.5,8.38]){
  const b={...body,material,quantity:q};eq(ctx.customerConcreteAgreementPrice(b,q).quotedPrice,Math.round(q*125*100)/100);
  eq((await ctx.driverAddedConcreteAutoPrice(b,q,{})).quotedPrice,Math.round(q*125*100)/100);
 }
 eq(ctx.customerConcreteAgreementPrice({...body,customerId:'other'},8.38),null);
 eq(ctx.customerConcreteAgreementPrice({...body,customerId:undefined},8.38),null);
 for(const material of ['6F2 Crushed Concrete','Quarried Concrete Aggregate (4/20)','Lego block - Full','20t rubble','MOT'])eq(ctx.customerConcreteAgreementPrice({...body,material},8.38),null);
 for(const date of ['2026-11-30','',undefined])eq(ctx.customerConcreteAgreementPrice({...body,date},8.38).useQuotedPrice,false);
 for(const q of [0,-1,NaN,Infinity])eq(ctx.customerConcreteAgreementPrice(body,q).useQuotedPrice,false);
 for(const unit of ['t','each',''])eq(ctx.customerConcreteAgreementPrice({...body,unit},8.38).useQuotedPrice,false);
 for(const notes of ['PAID','cash','fixed price','manual price','Priced by Richard: £125','agreed price','free'])eq(ctx.customerConcreteAgreementPrice({...body,notes},8.38).useQuotedPrice,false);
 eq(ctx.customerConcreteAgreementPrice({...body,specialAccess:true},8.38).useQuotedPrice,false);
 eq(ctx.customerConcreteAgreementPrice({...body,pourMinutes:60},8.38).quotedPrice,1062.5);
 eq(ctx.customerConcreteAgreementPrice({...body,pourMinutes:60,chargeableWaitingMinutes:15},8.38).useQuotedPrice,false);
 eq(ctx.customerConcreteAgreementPrice({...body,chargeableWaitingMinutes:-1},8.38).useQuotedPrice,false);
 const savedInfer=ctx.inferConcreteType;ctx.inferConcreteType=()=>'';eq(ctx.customerConcreteAgreementPrice(body,8.38).useQuotedPrice,false);ctx.inferConcreteType=savedInfer;
 eq((await ctx.concreteDeliveryPrice(body,8.38,'recycled',{},{})).quotedPrice,1047.5);
 eq((await ctx.concreteDeliveryPrice({...body,customerId:'other'},1,'recycled',{},{})).quotedPrice,135);
 let r=await ctx.completionAutoPrice(job,8.38,{});eq(r.job.totalPrice,1047.5);eq(r.basis,'customer_concrete_agreement');eq(r.job.id,job.id);eq(r.job.consignments,job.consignments);
 eq((await ctx.completionAutoPrice({...job,...r.job},8.38,{})).changed,false);
 for(const price of [1047.5,1131.3,777])eq((await ctx.completionAutoPrice({...job,quotedPrice:price,totalPrice:price},8.38,{})).reason,'existing_price');
 for(const j of [{...job,jobId:99},{...job,trafficNotes:'PAID'},{...job,active:false},{...job,cancelled:true},{...job,consignments:[{...job.consignments[0],invoicedCount:1}]},{...job,consignments:[{...job.consignments[0],invoiceExportCount:1}]},{...job,consignments:[{goodsDescription:'concrete'}]}])eq((await ctx.completionAutoPrice(j,8.38,{})).changed,false);
 histories=[{invoice:123}];eq((await ctx.completionAutoPrice(job,8.38,{})).changed,false);histories=[];historyError=true;eq((await ctx.completionAutoPrice(job,8.38,{})).changed,false);historyError=false;
 eq((await ctx.completionAutoPrice({...job,consignments:[{...job.consignments[0],goodsDescription:'Collected concrete - Recycled'}]},8.38,{})).job.totalPrice,1047.5);
 assert(source.includes('driverAddedQuotedPrice({...body, customerId:customerLookup.customer.id, date, unit, paymentStatus:a1PaymentStatus}'));checks++;
 console.log(JSON.stringify({status:'pass',checks,invoiceHistoryCalls:calls,scope:'isolated candidate worker executed in VM; mocked external services; no HaulTech writes'}));
})().catch(e=>{console.error(e);process.exit(1)});
