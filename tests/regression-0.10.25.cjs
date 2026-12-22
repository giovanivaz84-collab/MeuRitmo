const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const core=require('../mr-core.js'),source=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8')+'\n'+fs.readFileSync(require('node:path').join(__dirname,'../mr-app.js'),'utf8');
const makeDB=()=>({settings:{cardTermDays:30},appts:[],extras:[],expenses:[],clients:[],services:[],finRecurring:[],finAudit:[],proposals:[],advanceResolutions:{}});
function finance(){
 const c={window:{MR_CORE:core},db:makeDB(),today:'2026-11-05',day:()=>c.today,uiState:{},id:(()=>{let n=1;return()=>++n})(),add:(a,f)=>a.reduce((n,x)=>n+f(x),0),iso:d=>d.toISOString().slice(0,10),safe:String,money:String,onlyDigits:s=>s.replace(/\D/g,''),sameName:(a,b)=>a===b,ensureClientRef:()=>null,warning:'',finNotice:'',finSaleKind:'rapida',finSaleCost:false,finDetailRef:null,finCategory:'',finForm:'',finClean:x=>String(x??'').trim(),finRound:n=>Math.round(Number(n)*100)/100,finDateShort:String,resDate:d=>new Date(d+'T12:00:00Z'),resISO:d=>d.toISOString().slice(0,10)};
 vm.createContext(c);
 const part=(a,b)=>source.slice(source.indexOf(a),source.indexOf(b,source.indexOf(a)));
 vm.runInContext(part('const validReceiptDue=','const todayMinute=')+part('const finRecord=','const finInfoForPeriod=')+part('function cardConfiguredPolicy(){','function cardConfiguredDaysInput(){')+part('function finSubmit(','/* MeuRitmo v0.9 — Resultados Guiados.')+'\nthis.api={receiptDueIn30Days,paymentsOf,amountPaid,balance,addPayment,finPaymentItems,finPendingItems,cardCashMeta,finSubmit};',c);
 return c;
}
const form=x=>new Map(Object.entries(x));
test('credit: default 30 days and configured 3/5 days cross month/year',()=>{const c=finance();delete c.db.settings.cardTermDays;assert.equal(c.api.cardCashMeta('2026-11-05').cardCashDate,'2026-12-05');c.db.settings.cardTermDays=3;assert.equal(c.api.cardCashMeta('2026-11-29').cardCashDate,'2026-12-02');c.db.settings.cardTermDays=5;assert.equal(c.api.cardCashMeta('2026-12-29').cardCashDate,'2027-01-03');});
test('credit sale: no cash before date, automatic cash on date, no approval action',()=>{const c=finance();c.db.settings.cardTermDays=3;assert.equal(c.api.finSubmit('frmFinSale',form({method:'credito',situation:'paid',amount:'100',paidDate:'2026-11-05',label:'Teste'})),true);assert.equal(c.api.finPaymentItems().length,0);assert.equal(c.api.finPendingItems()[0].amount,100);assert.equal(c.api.finPendingItems()[0].date,'2026-11-08');c.today='2026-11-08';assert.equal(c.api.finPendingItems().length,0);assert.equal(c.api.finPaymentItems()[0].amount,100);assert.equal(c.api.finPaymentItems()[0].date,'2026-11-08');});
test('credit: changing configured term does not rewrite existing forecast',()=>{const c=finance();c.api.finSubmit('frmFinSale',form({method:'credito',situation:'paid',amount:'100',paidDate:'2026-11-05'}));c.db.settings.cardTermDays=3;assert.equal(c.api.finPendingItems()[0].date,'2026-12-05');});
test('mixed Pix/credit: Pix received now, credit forecast only, client owes zero',()=>{const c=finance(),a={id:100,price:100,status:'done',payments:[]};c.db.appts.push(a);c.api.addPayment(a,40,'pix');c.api.addPayment(a,60,'credito');assert.equal(c.api.balance(a),0);assert.equal(c.api.finPaymentItems()[0].amount,40);assert.equal(c.api.finPendingItems()[0].amount,60);});
test('cash expense paid on credit is still an actual expense, no incoming forecast',()=>{const c=finance(),e={id:1,amount:25,payments:[{amount:25,date:'2026-11-05',method:'credito',cardCashDate:'2026-12-05'}]};c.db.expenses.push(e);assert.equal(c.api.finPaymentItems()[0].amount,25);assert.equal(c.api.finPaymentItems()[0].date,'2026-11-05');assert.equal(c.api.finPendingItems().length,0);});
test('refund preserves cancelled deposit in cash and adds dated outflow, no operating cost',()=>{const c=finance(),a={id:1,client:'Fictícia',price:55,status:'cancelled',payments:[{id:2,amount:55,method:'pix',date:'2026-11-05'}]};c.db.appts.push(a);const e=core.refundExpense(a,55,'2026-11-05','pix',3,4);c.db.expenses.push(e);const rows=c.api.finPaymentItems();assert.equal(rows.length,2);assert.equal(rows.reduce((n,r)=>n+(r.direction==='recebido'?r.amount:-r.amount),0),0);assert.equal(e.costType,'reembolso');assert.equal(c.api.finPendingItems().length,0);});
test('unknown legacy credit cash date is not invented from current settings',()=>{const c=finance();c.db.extras.push({id:1,amount:100,saleMethod:'credito',payments:[{amount:100,method:'credito',date:'2026-01-01'}]});assert.equal(c.api.finPaymentItems().length,0);});
test('CAS reconcile: different settings merge, same setting conflicts',()=>{const b={settings:{name:'A',term:30}},l={settings:{name:'B',term:30}},r={settings:{name:'A',term:3}};assert.deepEqual(core.reconcile(b,l,r),{value:{settings:{name:'B',term:3}},conflicts:[]});assert.deepEqual(core.reconcile(b,l,{settings:{name:'C',term:30}}).conflicts,['settings.name']);});
test('CAS reconcile: simultaneous financial and scheduling collections stay atomic',()=>{for(const k of ['appts','blocks','expenses','extras']){const b={[k]:[]},l={[k]:[{id:1}]},r={[k]:[{id:2}]};assert.deepEqual(core.reconcile(b,l,r).conflicts,[k]);}});
test('CAS reconcile: deletion, identical saves and remote-only additions',()=>{assert.deepEqual(core.reconcile({a:1},{},{a:1}).value,{});assert.deepEqual(core.reconcile({a:1},{a:2},{a:2}).conflicts,[]);assert.deepEqual(core.reconcile({a:1},{a:1},{a:1,b:2}).value,{a:1,b:2});});
function syncContext(rpc,remote){const c={working:false,halted:false,uid:'test',pending:{settings:{name:'Local',term:30}},baseState:{settings:{name:'Base',term:30}},revision:1,saveTimer:null,clone:core.copy,setSyncStatus:s=>c.status=s,keepDraft:()=>{c.kept=core.copy(c.pending)},clearDraft:()=>{c.cleared=true},showRecovery:s=>{c.reason=s},recovery:{hidden:false},window:{MR_CORE:core,MR_ACCEPT_SYNC:s=>{c.installed=s}},clearTimeout,client:{rpc:(...x)=>rpc(c,...x),from:()=>({select:()=>({eq:()=>({single:async()=>({data:remote})})})})},syncProfile:async()=>{}};vm.createContext(c);const a=source.indexOf('  async function sendUpdates(){'),b=source.indexOf('   let refreshing=false;',a);vm.runInContext(source.slice(a,b),c);return c;}
test('sync: PT409 different settings rebase and save with fresh revision',async()=>{let n=0;const c=syncContext(async()=>++n===1?{error:{code:'PT409'}}:{data:3},{data:{settings:{name:'Base',term:3}},revision:2});await c.sendUpdates();assert.equal(n,2);assert.equal(c.halted,false);assert.equal(c.pending,null);assert.equal(c.baseState.settings.name,'Local');assert.equal(c.baseState.settings.term,3);});
test('sync: PT409 same field stops promptly, preserves draft and remote',async()=>{let n=0;const c=syncContext(async()=>{n++;return {error:{code:'PT409'}}},{data:{settings:{name:'Remote',term:30}},revision:2});await c.sendUpdates();assert.equal(n,1);assert.equal(c.halted,true);assert.equal(c.pending.settings.name,'Local');assert.match(c.reason,/Outra tela/);});
test('sync: network error keeps pending edits for retry',async()=>{const c=syncContext(async()=>({error:{message:'offline'}}));await c.sendUpdates();assert.equal(c.halted,true);assert.deepEqual(c.kept,c.pending);assert.equal(c.pending.settings.name,'Local');});
test('sync: edit queued while save is in flight is saved afterwards',async()=>{let n=0;const c=syncContext(async c=>{n++;if(n===1)c.pending={settings:{name:'Later',term:30}};return {data:n+1}});await c.sendUpdates();assert.equal(n,2);assert.equal(c.pending,null);assert.equal(c.baseState.settings.name,'Later');});
test('sync: profile publication failure does not halt a successful private save',async()=>{const c=syncContext(async()=>({data:2}));c.syncProfile=async()=>{throw Error('profile unavailable')};await c.sendUpdates();assert.equal(c.halted,false);assert.equal(c.pending,null);assert.match(c.status,/Dados salvos/);});
test('public slot reload preserves failure and user input',()=>{const p=fs.readFileSync(require('node:path').join(__dirname,'../mr-public-page.js'),'utf8');assert.match(p,/if\(!preserveStatus\)status\(''\)/);assert.match(p,/await loadSlots\(selectedDay,true\)/);});

test('customer credit: grant follows client ID, not shared name, and cannot repeat',()=>{
 const db=makeDB(),first={id:1,name:'Ana'},owner={id:2,name:'Ana',credit:0.1};
 db.clients.push(first,owner);
 const cancelled={id:10,clientId:2,client:'Ana',status:'cancelled'};
 assert.equal(core.grantCustomerCredit(db,cancelled,49.9,'2026-11-05'),true);
 assert.equal(core.grantCustomerCredit(db,cancelled,49.9,'2026-11-05'),false);
 assert.equal(core.creditBalance(first),0);
 assert.equal(core.creditBalance(owner),50);
 assert.equal(core.grantCustomerCredit(db,{id:11,status:'cancelled',client:'Ana'},10,'2026-11-05'),false);
 assert.equal(db.advanceResolutions[11],undefined);
});

test('customer credit: full and partial abatements do not create cash entries',()=>{
 const c=finance(),client={id:2,credit:70};
 c.db.clients.push(client);
 const cancelled={id:1,clientId:2,price:70,status:'cancelled',payments:[{amount:70,method:'pix',date:c.today}]};
 const full={id:2,clientId:2,price:50,status:'planned',payments:[]};
 const partial={id:3,clientId:2,price:40,status:'planned',payments:[]};
 c.db.appts.push(cancelled,full,partial);
 assert.equal(core.applyCustomerCredit(c.db,full,c.api.balance(full)),50);
 assert.equal(core.applyCustomerCredit(c.db,full,c.api.balance(full)),0);
 full.status='done';full.paid=true;
 assert.equal(c.api.balance(full),0);
 assert.equal(core.applyCustomerCredit(c.db,partial,c.api.balance(partial)),20);
 partial.status='done';
 assert.equal(c.api.balance(partial),20);
 assert.equal(core.creditBalance(client),0);
 assert.equal(c.api.finPaymentItems().length,1);
 assert.equal(c.api.finPaymentItems()[0].amount,70);
 c.api.addPayment(partial,20,'pix');
 assert.equal(c.api.balance(partial),0);
 assert.equal(c.api.finPaymentItems().reduce((sum,item)=>sum+item.amount,0),90);
});

test('agenda: completed appointments still block overlapping future reservations',()=>{
 const c=finance();
 c.db.blocks=[];c.db.proposals=[];
 c.db.appts.push({id:4,date:'2026-11-06',time:'14:00',dur:60,status:'done'});
 const start=source.indexOf('const occupied='),end=source.indexOf('function openGaps',start);
 Object.assign(c,{toMin:s=>Number(s.slice(0,2))*60+Number(s.slice(3)),intervalOverlap:(a,b,x,y)=>a<y&&x<b});
 vm.runInContext(source.slice(start,end)+'this.conflicts=conflicts;',c);
 assert.equal(c.conflicts('2026-11-06',840,900),true);
 assert.equal(c.conflicts('2026-11-06',900,960),false);
 c.db.appts[0].status='cancelled';
 assert.equal(c.conflicts('2026-11-06',840,900),false);
});

test('customer history separates cash, pending card payout and unknown legacy date',()=>{
 const record={price:90,payments:[
  {amount:20,method:'pix',date:'2026-11-05'},
  {amount:60,method:'credito',date:'2026-11-05',cardCashDate:'2026-12-05'},
  {amount:10,method:'credito',date:'2026-11-05'}
 ]};
 assert.deepEqual(core.customerReceipts(record,'2026-11-05'),{received:20,pending:60,unknown:10});
 assert.deepEqual(core.customerReceipts(record,'2026-12-05'),{received:80,pending:0,unknown:10});
});

test('attention: an overdue saved appointment appears, while a draft stays out',()=>{
 const c=finance();
 c.today='2026-11-06';
 Object.assign(c,{todayMinute:()=>600,dateLabel:String});
 const appointment={id:1,source:'owner',status:'planned',date:'2026-11-05',time:'14:00',client:'Fictício',service:'Serviço'};
 c.db.appts.push(appointment);
 const start=source.indexOf('const overdueAppointment=');
 const end=source.indexOf('const btn=(act',start);
 vm.runInContext(source.slice(start,end)+'this.qaAttention=attention;',c);
 assert.equal(c.qaAttention()[0].group,'incomplete');
 c.window.MR_BOOKING_DRAFT=()=> 'Rascunho não sincronizado';
 assert.equal(c.qaAttention().length,0);
 assert.equal(appointment.status,'planned');
});

test('customer receivables: require a real date and repair a legacy balance without adding cash',()=>{
 const c=finance();
 const sale={method:'',situation:'pending',amount:'150',client:'Fictícia',label:'Teste'};
 assert.equal(c.api.finSubmit('frmFinSale',form(sale)),false);
 assert.equal(c.api.finSubmit('frmFinSale',form({...sale,due:'2026-11-31'})),false);
 assert.equal(c.db.extras.length,0);
 assert.equal(c.api.finSubmit('frmFinSale',form({...sale,due:'2026-11-20'})),true);
 assert.equal(c.db.extras[0].dueDate,'2026-11-20');
 const legacy={id:20,amount:150,date:c.today,payments:[{amount:60,date:c.today,method:'pix'}]};
 c.db.extras.push(legacy);
 c.finDetailRef='extra|20';
 assert.equal(c.api.finSubmit('frmFinPay',form({amount:'20',date:c.today,method:'pix'})),false);
 assert.equal(legacy.payments.length,1);
 assert.equal(c.api.finSubmit('frmFinReplan',form({due:'2026-11-25'})),true);
 assert.equal(c.api.finPendingItems().find(x=>x.id===20).date,'2026-11-25');
 assert.equal(c.api.balance(legacy),90);
 assert.equal(legacy.payments.length,1);
});

test('30 calendar days for customer balances are based on execution date',()=>{
 const c=finance();
 assert.equal(c.api.receiptDueIn30Days('2026-12-20'),'2027-01-19');
 assert.equal(c.api.receiptDueIn30Days('2028-01-31'),'2028-03-01');
 assert.equal(c.api.receiptDueIn30Days('2026-02-30'),'');
 const due=c.api.receiptDueIn30Days(c.today);
 assert.equal(c.api.finSubmit('frmFinSale',form({method:'',situation:'pending',amount:'90',client:'Fictícia',label:'Venda de teste',due})),true);
 assert.equal(c.api.finPendingItems()[0].date,'2026-12-05');
});
