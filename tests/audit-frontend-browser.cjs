// Run separately with Playwright and Chromium available:
// node --test tests/audit-frontend-browser.cjs
// This suite never connects to a real Supabase project. All API calls are mocked.
const {test,before,after}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {chromium}=require('playwright');
const core=require('../mr-core.js');
const root=path.join(__dirname,'..');
const uid='qa-mock-a';
const slug='agenda-0123456789abcdef';
const base=()=>({
 services:[],clients:[],appts:[],blocks:[],proposals:[],advanceResolutions:{},expenses:[],extras:[],closings:{},finRecurring:[],finAudit:[],
 settings:{business:'QA fictício',preferredName:'QA',preferredNameAsked:true,closing:'18:00',cardTermDays:30,cardTermCustomized:false,pixType:'telefone',pixKey:'',contactPhone:'31999990000',address:{cep:'35450000',street:'Rua QA',number:'1',district:'Centro',city:'Itabirito',state:'MG',extra:''},logoData:'',publicPageId:slug}
});
const fakeConfig="window.MEURITMO_CONFIG={supabaseUrl:'https://qcanceyfwzezvsoimvlc.supabase.co',supabasePublishableKey:'mock-not-a-key'};";
const paths={'/':'index.html',['/agenda/'+slug]:'agenda/index.html','/recovery.html':'recovery.html','/recovery.js':'recovery.js','/mr-core.js':'mr-core.js','/mr-security.js':'mr-security.js'};
let browser;
const origin='https://meuritmo-qa.example.invalid';
before(async()=>{
 browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-gpu']});
});
after(async()=>{if(browser)await browser.close();});
async function mockContext({timezoneId='America/Sao_Paulo',authenticated=true,recoverySession=false}={}){
 let state=base(),revision=1,failSave=false,loggedIn=authenticated;
 const calls=[];
 const context=await browser.newContext({timezoneId});
 // Block every external request. No production or QA service is contacted.
 await context.route('**/*',route=>{
  if(!route.request().url().startsWith(origin+'/'))return route.abort();
  const pathname=new URL(route.request().url()).pathname;
  if(pathname==='/config.local.js')return route.fulfill({contentType:'application/javascript',body:fakeConfig});
  const file=paths[pathname];
  if(!file)return route.fulfill({status:404,body:''});
  const csp=JSON.parse(fs.readFileSync(path.join(root,'vercel.json'),'utf8')).headers.flatMap(x=>x.headers||[]).find(x=>x.key==='Content-Security-Policy');
  return route.fulfill({contentType:file.endsWith('.js')?'application/javascript':'text/html; charset=utf-8',headers:csp?{[csp.key]:csp.value}:{},body:fs.readFileSync(path.join(root,file))});
 });
 context.setDefaultTimeout(10000);
 await context.exposeBinding('__qaCall',async(_,{method,args})=>{
  calls.push({method,args});
  if(method==='getUser')return {data:{user:loggedIn?{id:uid,email:'ficticio@example.invalid'}:null}};
  if(method==='getSession'){
   await new Promise(r=>setTimeout(r,300));
   return {data:{session:recoverySession?{user:{id:uid}}:null}};
  }
  if(method==='signOut'){loggedIn=false;return {error:null};}
  if(method==='signUp')return {data:{user:{id:uid},session:null},error:null};
  if(method==='updateUser')return {data:{user:{id:uid}},error:null};
  if(method==='resetPasswordForEmail')return {error:null};
  if(method==='select'){return {data:args[0]==='revision'?{revision}:{data:state,revision},error:null};}
  if(method==='upsert')return {error:null};
  if(method==='meu_ritmo_save_state'){
   if(failSave)return {error:{message:'offline'}};
   state=structuredClone(args[0].new_data);revision+=1;return {data:revision,error:null};
  }
  if(method==='meu_ritmo_public_catalog')return {data:{business:'QA fictício',address:base().settings.address,services:[{id:1,name:'Válido',dur:30,price:20},{id:2,name:'Inválido',dur:40,price:20}]},error:null};
  if(method==='meu_ritmo_public_slots')return {data:['09:00','09:30'],error:null};
  if(method==='meu_ritmo_public_book')return {error:{code:'PT429',message:'PRIVATE TECHNICAL STRING'}};
  throw Error('Unexpected mock call '+method);
 });
 await context.addInitScript(()=>{
  const call=(method,...args)=>window.__qaCall({method,args});
  window.supabase={createClient:()=>({
   auth:{
    getUser:()=>call('getUser'),getSession:()=>call('getSession'),
    onAuthStateChange:()=>{},signOut:()=>call('signOut'),
    signUp:x=>call('signUp',x),updateUser:x=>call('updateUser',x),
    resetPasswordForEmail:(...x)=>call('resetPasswordForEmail',...x)
   },
   from:table=>({
    select:fields=>{const q={eq:()=>q,abortSignal:()=>q,maybeSingle:()=>q,single:()=>q,then:(yes,no)=>call('select',fields).then(yes,no)};return q;},
    upsert:x=>call('upsert',x)
   }),
   rpc:(method,args)=>call(method,args)
  })};
 });
 return {context,calls,setFailSave:x=>{failSave=x;},setRemote:x=>{state=structuredClone(x);revision+=1;}};
}
async function openApp(context){
 const page=await context.newPage();await page.goto(origin+'/');
 await page.waitForFunction(()=>!!window.MR_BOOT&&typeof window.MR_CAN_INSTALL_REMOTE==='function');
 return page;
}
test('offline draft survives tab close, requires manual sync, and logout clears keys only for this user',async()=>{
 const {context,calls,setFailSave}=await mockContext();
 try{
  let page=await openApp(context);setFailSave(true);
  const change=base();change.settings.business='Alteração offline';
  await page.evaluate(state=>window.MR_SAVE_STATE(state),change);
  await page.waitForFunction(()=>document.querySelector('#mrSyncStatus').textContent.includes('não sincronizadas'));
  assert(await page.evaluate(prefix=>Object.keys(localStorage).some(k=>k.startsWith(prefix+':')),'mrDraft:'+uid));
  await page.close();setFailSave(false);
  const before=calls.filter(x=>x.method==='meu_ritmo_save_state').length;
  page=await openApp(context);
  assert.equal(await page.evaluate(()=>window.MR_BOOT.state.settings.business),'Alteração offline');
  assert.match(await page.locator('.mr-sync-recovery').textContent(),/Rascunho recuperado/);
  await page.waitForTimeout(350);
  assert.equal(calls.filter(x=>x.method==='meu_ritmo_save_state').length,before);
  assert.equal(calls.filter(x=>x.method==='upsert').at(-1).args[0].business_name,'QA fictício');
  await page.locator('[data-retry]').click();
  await page.waitForFunction(()=>document.querySelector('#mrSyncStatus').textContent==='Dados sincronizados');
  assert.equal(await page.evaluate(prefix=>Object.keys(localStorage).filter(k=>k===prefix||k.startsWith(prefix+':')).length,'mrDraft:'+uid),0);
  await page.evaluate(uid=>{localStorage.setItem('mrDraft:'+uid+':old','invalid');localStorage.setItem('mrDraft:other:tab','other');},uid);
  await page.locator('#mrLogout').click();
  await page.waitForFunction(()=>!document.querySelector('#mrAuth').hidden);
  assert.deepEqual(await page.evaluate(uid=>Object.keys(localStorage).filter(k=>k.startsWith('mrDraft:')).sort(),uid),['mrDraft:other:tab']);
 }finally{await context.close();}
});
test('orphaned legacy drafts recover, and conflicting originals cannot auto-sync',async()=>{
 const {context,calls}=await mockContext();
 try{
  let page=await openApp(context);
  const a=base(),b=base();a.settings.business='A';b.settings.business='B';
  await page.evaluate(({uid,a,b,base})=>{
   localStorage.setItem('mrDraft:'+uid+':old1',JSON.stringify({base,state:a,date:'2026-12-20'}));
   localStorage.setItem('mrDraft:'+uid+':old2',JSON.stringify({base,state:b,date:'2026-12-21'}));
  },{uid,a,b,base:base()});
  await page.close();page=await openApp(context);
  assert.match(await page.locator('.mr-sync-recovery').textContent(),/alterações diferentes/);
  assert(await page.locator('[data-retry]').isDisabled());
  assert.equal(calls.filter(x=>x.method==='meu_ritmo_save_state').length,0);
  assert.equal(await page.evaluate(uid=>Object.keys(localStorage).filter(k=>k.startsWith('mrDraft:'+uid+':')).length,uid),2);
 }finally{await context.close();}
});
test('polling reads only revision unless remote advances',async()=>{
 const {context,calls,setRemote}=await mockContext();
 try{
  const page=await openApp(context);calls.length=0;
  await page.evaluate(()=>window.MR_REFRESH_PUBLIC_BOOKINGS());
  assert.deepEqual(calls.filter(x=>x.method==='select').map(x=>x.args[0]),['revision']);
  const updated=base();updated.settings.business='Servidor atualizado';setRemote(updated);
  calls.length=0;
  await page.evaluate(()=>window.MR_REFRESH_PUBLIC_BOOKINGS());
  assert.deepEqual(calls.filter(x=>x.method==='select').map(x=>x.args[0]),['revision','data,revision']);
 }finally{await context.close();}
});
test('public agenda hides invalid durations, uses São Paulo calendar, toggles aria and does not reload slots on PT429',async()=>{
 const {context,calls}=await mockContext({timezoneId:'Asia/Tokyo'});
 try{
  const page=await context.newPage();
  await page.clock.setFixedTime(new Date('2026-12-22T01:05:00Z')); // São Paulo: Dec 21
  await page.goto(origin+'/agenda/'+slug);
  await page.locator('[data-service="1"]').click();
  assert.equal(await page.locator('[data-service="2"]').count(),0);
  assert.equal(await page.locator('[data-day]').count(),14);
  assert.equal(await page.locator('[data-day]').first().getAttribute('data-day'),'2026-12-21');
  await page.locator('[data-day]').first().click();
  assert.equal(await page.locator('[data-day]').first().getAttribute('aria-pressed'),'true');
  await page.locator('[data-time]').first().click();
  assert.equal(await page.locator('[data-time]').first().getAttribute('aria-pressed'),'true');
  await page.locator('#name').fill('Fictício');await page.locator('#phone').fill('31999990000');
  await page.locator('#submit').click();
  await page.waitForFunction(()=>document.querySelector('#status').textContent.includes('Muitas solicitações'));
  assert.equal(calls.filter(x=>x.method==='meu_ritmo_public_slots').length,1);
  assert.equal(calls.filter(x=>x.method==='meu_ritmo_public_book').length,1);
  assert(!await page.locator('#status').textContent().then(s=>s.includes('PRIVATE')));
 }finally{await context.close();}
});
test('registration rejects short and whitespace passwords; recovery code waits for validation and enforces 8 characters',async()=>{
 const {context,calls}=await mockContext({authenticated:false,recoverySession:true});
 try{
  const p=await context.newPage();await p.goto(origin+'/');
  await p.locator('#mrToggle').click();await p.locator('#mrEmail').fill('ficticio@example.invalid');
  const pw=p.locator('#mrPassword');
  assert.equal(await pw.getAttribute('minlength'),'8');
  await pw.fill('1234567');assert.equal(await pw.evaluate(el=>el.checkValidity()),false);
  await p.locator('#mrAuthSubmit').click();
  assert.equal(calls.filter(x=>x.method==='signUp').length,0);
  await pw.fill('        ');await p.locator('#mrAuthSubmit').click();
  assert.match(await p.locator('#mrAuthStatus').textContent(),/espaços/);
  await pw.fill('12345678');await p.locator('#mrAuthSubmit').click();
  await p.waitForFunction(()=>document.querySelector('#mrAuthStatus').textContent.includes('Cadastro solicitado'));
  assert.equal(calls.filter(x=>x.method==='signUp').length,1);
  await p.goto(origin+'/recovery.html?code=mock');
  assert(await p.locator('#request').isHidden());
  await p.locator('#reset').waitFor({state:'visible'});
  await p.locator('#password').fill('1234567');await p.locator('#confirm').fill('1234567');
  assert.equal(await p.locator('#password').evaluate(el=>el.checkValidity()),false);
  await p.locator('#reset button[type="submit"]').click();
  assert.equal(calls.filter(x=>x.method==='updateUser').length,0);
  await p.locator('#password').fill('        ');await p.locator('#confirm').fill('        ');
  await p.locator('#reset button[type="submit"]').click();
  assert.match(await p.locator('#status').textContent(),/espaços/);
  await p.locator('#password').fill('abcdefgh');await p.locator('#confirm').fill('abcdefgh');
  await p.locator('#reset button[type="submit"]').click();
  await p.waitForFunction(()=>document.querySelector('#title').textContent==='Senha atualizada!');
  assert.equal(calls.filter(x=>x.method==='updateUser').length,1);
 }finally{await context.close();}
});
test('canonical equality, consistent public profile validation and old credit resolution guard',()=>{
 assert(core.equal({b:[{y:1,x:2}],a:3},{a:3,b:[{x:2,y:1}]}));
 assert(!core.equal({a:[1,2]},{a:[2,1]}));
 assert.equal(core.businessComplete(base().settings),true);
 const invalid=base().settings;invalid.address.street='   ';assert.equal(core.businessComplete(invalid),false);
 invalid.address.street='Rua';invalid.address.state='Minas Gerais';assert.equal(core.businessComplete(invalid),false);
 const db={clients:[{id:1,credit:0}]},appt={id:123,clientId:1,status:'cancelled'};
 assert(core.grantCustomerCredit(db,appt,10,'2026-12-22'));
 assert(!core.grantCustomerCredit(db,appt,10,'2026-12-22'));
 assert.equal(db.clients[0].credit,10);
});
