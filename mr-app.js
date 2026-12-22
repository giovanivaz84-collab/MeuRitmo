
(async()=>{
'use strict';
await window.MR_READY;
const root=document.getElementById('rt'),screen=root.querySelector('#screen');
// v0.9.22 — O horario REAL do aparelho e o padrao.
// Apenas quando o profissional toca num botao explicito de simulacao na Agenda
// usamos o relogio/cenario historico de 02/11/2026; a simulacao nao e persistida.
let demoMinutes=null;const DAY_MS=86400000, now=()=>demoMinutes===null?new Date():new Date(2026,10,2,Math.floor(demoMinutes/60),demoMinutes%60,0,0);
const iso=(d)=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const day=(offset=0)=>{const d=now();d.setDate(d.getDate()+offset);return iso(d)};
const dateLabel=d=>new Date(d+'T12:00:00').toLocaleDateString('pt-BR',{weekday:'short',day:'2-digit',month:'short'});
const money=v=>Number(v||0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const safe=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const add=(xs,fn)=>xs.reduce((a,x)=>a+fn(x),0);
const toMin=t=>Number(t.slice(0,2))*60+Number(t.slice(3,5));
const hhmm=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
const id=()=>Date.now()+Math.floor(Math.random()*100000);
const STORAGE='meuritmo-pilot-no-data-local';const PREVIOUS_STORAGE=STORAGE;const UI_STORAGE='meuritmo-pilot-ui-'+window.MR_BOOT.user.id;const PREVIOUS_UI_STORAGE=UI_STORAGE;
const baseSeed=()=>({
 services:[
  {id:1,name:'Manicure',price:50,dur:60,online:true,autoConfirm:false},
  {id:2,name:'Corte',price:45,dur:45,online:true,autoConfirm:false},
  {id:3,name:'Escova',price:110,dur:90,online:true,autoConfirm:false},
  {id:4,name:'Pé e mão',price:75,dur:90,online:true,autoConfirm:false},
  {id:5,name:'Sobrancelha',price:35,dur:30,online:true,autoConfirm:false}
 ],
 clients:[
  {id:1,name:'Ana',phone:'31990000001'},{id:2,name:'Bruno',phone:'31990000002'},
  {id:3,name:'Carla',phone:'31990000003'},{id:4,name:'Mariana',phone:'31990000004'},
  {id:5,name:'Júlia',phone:'31990000005'},{id:6,name:'Rafaela',phone:'31990000006'},
  {id:7,name:'Renata',phone:'31990000007'},{id:8,name:'Patrícia',phone:'31990000008'}
 ],
 appts:[
  {id:1,client:'Ana',time:'09:00',date:day(),service:'Manicure',price:50,dur:60,status:'done',paid:true,paidDate:day(),source:'owner'},
  {id:2,client:'Bruno',time:'08:00',date:day(),service:'Corte',price:45,dur:45,status:'planned',paid:false,source:'owner'},
  {id:3,client:'Carla',time:'10:30',date:day(),service:'Manicure',price:50,dur:60,status:'planned',paid:false,source:'owner'},
  {id:4,client:'Mariana',time:'12:30',date:day(),service:'Sobrancelha',price:35,dur:30,status:'request',source:'client'},
  {id:5,client:'Júlia',time:'14:00',date:day(),service:'Manicure',price:50,dur:60,status:'planned',source:'owner'},
  {id:6,client:'Rafaela',time:'16:30',date:day(),service:'Corte',price:45,dur:45,status:'planned',source:'owner'},
  {id:7,client:'Renata',time:'15:00',date:day(-1),service:'Manicure',price:50,dur:60,status:'done',paid:false,dueDate:day(-1),source:'owner'},
  {id:8,client:'Patrícia',time:'15:30',date:day(1),service:'Escova',price:110,dur:90,status:'request',source:'client'},
  {id:9,client:'Ana',time:'09:30',date:day(1),service:'Manicure',price:50,dur:60,status:'planned',source:'owner'},
  {id:10,client:'Carla',time:'11:00',date:day(1),service:'Sobrancelha',price:35,dur:30,status:'planned',source:'owner'},
  {id:11,client:'Mariana',time:'14:00',date:day(1),service:'Manicure',price:50,dur:60,status:'planned',source:'owner'},
  {id:12,client:'Júlia',time:'16:00',date:day(1),service:'Corte',price:45,dur:45,status:'planned',source:'owner'},
  {id:13,client:'Ana',time:'09:00',date:day(2),service:'Manicure',price:50,dur:60,status:'planned',source:'owner'},
  {id:14,client:'Bruno',time:'10:00',date:day(2),service:'Corte',price:45,dur:45,status:'planned',source:'owner'},
  {id:15,client:'Carla',time:'11:00',date:day(2),service:'Manicure',price:50,dur:60,status:'planned',source:'owner'},
  {id:16,client:'Mariana',time:'14:00',date:day(2),service:'Escova',price:110,dur:90,status:'planned',source:'owner'},
  {id:17,client:'Rafaela',time:'16:00',date:day(2),service:'Corte',price:45,dur:45,status:'planned',source:'owner'},
  {id:18,client:'Júlia',time:'10:00',date:day(7),service:'Pé e mão',price:75,dur:90,status:'planned',source:'owner'},
  {id:19,client:'Patrícia',time:'14:30',date:day(9),service:'Manicure',price:50,dur:60,status:'planned',source:'owner'},
  {id:20,client:'Ana',time:'10:00',date:day(11),service:'Corte',price:45,dur:45,status:'planned',source:'owner'},
  {id:21,client:'Mariana',time:'15:00',date:day(14),service:'Escova',price:110,dur:90,status:'planned',source:'owner'},
  {id:22,client:'Carla',time:'11:00',date:day(16),service:'Manicure',price:50,dur:60,status:'planned',source:'owner'},
  {id:23,client:'Bruno',time:'14:00',date:day(18),service:'Corte',price:45,dur:45,status:'planned',source:'owner'}
 ],
 blocks:[
  {id:101,date:day(),start:'13:00',end:'14:00',kind:'lunch',reason:'Almoço'},
  {id:102,date:day(),start:'16:00',end:'16:30',kind:'other',reason:'Compromisso pessoal'},
  {id:103,date:day(4),start:'00:00',end:'24:00',kind:'day',reason:'Folga'},
  {id:104,date:day(8),start:'11:00',end:'12:00',kind:'other',reason:'Compromisso pessoal'}
 ],
 proposals:[],
 advanceResolutions:{},
 expenses:[{id:11,label:'Energia',amount:85,paid:false,dueDate:day()},{id:12,label:'Aluguel',amount:220,paid:false,dueDate:day(-3)}],
 extras:[{id:30,label:'Venda avulsa',amount:30,date:day()}],
 closings:{},
 settings:{business:'Meu espaço',closing:'18:00',workStart:'09:00',workEnd:'18:00',weekly:[
  {enabled:false,start:'09:00',end:'18:00'},
  {enabled:true,start:'09:00',end:'18:00'},
  {enabled:true,start:'09:00',end:'18:00'},
  {enabled:true,start:'09:00',end:'18:00'},
  {enabled:true,start:'09:00',end:'18:00'},
  {enabled:true,start:'09:00',end:'18:00'},
  {enabled:true,start:'09:00',end:'13:00'}
 ]}
});
// v0.6 — cenário enriquecido somente para a demonstração de Clientes.
const seedClientes=()=>{
 const d=baseSeed();
 const more=[
 {id:1001,name:'Maria Oliveira',phone:'31999991234'},
 {id:1002,name:'Mariana Oliveira',phone:'31999991234'}, // Telefone compartilhado proposital
 {id:1003,name:'Lucas Santos',phone:'31988881111'},
 {id:1004,name:'Lucas Santos',phone:'31988882222'}, // Nome coincidente proposital
 {id:1005,name:'Beatriz Lima',phone:'31977771234'},
 {id:1006,name:'Paula Costa',phone:'31998887654'},
 {id:1007,name:'Marina Alves',phone:'31966661234'},
 {id:1008,name:'Davi Souza',phone:''},
 {id:1009,name:'André Ferreira',phone:'31995551234'}
 ];
 d.clients.push(...more);
 const hist=[
 {id:201,clientId:1001,client:'Maria Oliveira',phone:'31999991234',date:'2026-10-30',time:'10:00',service:'Manicure',price:50,dur:60,status:'done',payments:[],dueDate:'2026-10-31'},
 {id:202,clientId:1001,client:'Maria Oliveira',phone:'31999991234',date:'2026-10-25',time:'14:00',service:'Escova',price:110,dur:90,status:'done',paid:true,paidDate:'2026-10-25'},
 {id:203,clientId:1001,client:'Maria Oliveira',phone:'31999991234',date:'2026-10-18',time:'09:00',service:'Corte',price:45,dur:45,status:'done',paid:true,paidDate:'2026-10-18'},
 {id:204,clientId:1001,client:'Maria Oliveira',phone:'31999991234',date:'2026-10-10',time:'10:00',service:'Manicure',price:50,dur:60,status:'done',payments:[{id:2041,amount:20,method:'pix',date:'2026-10-10'}],dueDate:'2026-11-06'},
 {id:205,clientId:1001,client:'Maria Oliveira',phone:'31999991234',date:'2026-10-04',time:'16:00',service:'Pé e mão',price:75,dur:90,status:'done',paid:true,paidDate:'2026-10-04'},
 {id:206,clientId:1001,client:'Maria Oliveira',phone:'31999991234',date:'2026-09-18',time:'11:00',service:'Manicure',price:50,dur:60,status:'done',paid:true,paidDate:'2026-09-18'},
 {id:207,clientId:1001,client:'Maria Oliveira',phone:'31999991234',date:'2026-09-01',time:'10:00',service:'Escova',price:110,dur:90,status:'done',paid:true,paidDate:'2026-09-01'},
 {id:208,clientId:1002,client:'Mariana Oliveira',phone:'31999991234',date:'2026-10-27',time:'15:00',service:'Sobrancelha',price:35,dur:30,status:'done',paid:true,paidDate:'2026-10-27'},
 {id:209,clientId:1003,client:'Lucas Santos',phone:'31988881111',date:'2026-10-24',time:'11:00',service:'Corte',price:45,dur:45,status:'done',paid:true,paidDate:'2026-10-24'},
 {id:210,clientId:1004,client:'Lucas Santos',phone:'31988882222',date:'2026-10-23',time:'13:00',service:'Manicure',price:50,dur:60,status:'done',paid:true,paidDate:'2026-10-23'},
 {id:211,clientId:1006,client:'Paula Costa',phone:'31998887654',date:'2026-10-15',time:'15:00',service:'Escova',price:110,dur:90,status:'cancelled'},
 {id:212,clientId:1006,client:'Paula Costa',phone:'31998887654',date:'2026-10-05',time:'09:00',service:'Manicure',price:50,dur:60,status:'missed'},
 {id:213,clientId:1007,client:'Marina Alves',phone:'31966661234',date:'2026-10-26',time:'14:00',service:'Escova',price:110,dur:90,status:'done',payments:[{id:2131,amount:60,method:'dinheiro',date:'2026-10-26'}],dueDate:'2026-11-05'},
 {id:214,clientId:1,client:'Ana',phone:'31990000001',date:'2026-10-20',time:'14:00',service:'Corte',price:45,dur:45,status:'done',paid:true,paidDate:'2026-10-20'},
 {id:215,clientId:1,client:'Ana',phone:'31990000001',date:'2026-10-12',time:'11:00',service:'Manicure',price:50,dur:60,status:'done',paid:true,paidDate:'2026-10-12'},
 {id:216,clientId:2,client:'Bruno',phone:'31990000002',date:'2026-10-28',time:'11:00',service:'Corte',price:45,dur:45,status:'missed'},
 {id:217,clientId:3,client:'Carla',phone:'31990000003',date:'2026-10-24',time:'11:00',service:'Escova',price:110,dur:90,status:'cancelled'},
 {id:218,clientId:3,client:'Carla',phone:'31990000003',date:'2026-10-15',time:'11:00',service:'Sobrancelha',price:35,dur:30,status:'done',paid:true,paidDate:'2026-10-15'},
 {id:219,clientId:1009,client:'André Ferreira',phone:'31995551234',date:'2026-10-31',time:'09:00',service:'Manicure',price:50,dur:60,status:'done',paid:true,paidDate:'2026-10-31'}
 ];
 d.appts.push(...hist);
 d.appts.forEach(a=>{if(a.clientId==null){const matches=d.clients.filter(c=>c.name===a.client);if(matches.length===1)a.clientId=matches[0].id;}});
 return d;
};
// v0.7 — catálogo preenchido e independente da demonstração v0.6.
const newServiceHours=(pairs={})=>({mode:'custom',days:Array.from({length:7},(_,w)=>pairs[w]?{start:pairs[w][0],end:pairs[w][1]}:null)});
const defaultServiceHours=()=>newServiceHours({1:['09:00','18:00'],2:['09:00','18:00'],3:['09:00','18:00'],4:['09:00','18:00'],5:['09:00','18:00'],6:['09:00','13:00']});
const seed=()=>{
 const d=seedClientes();
 const sampleCosts={Manicure:10,Corte:6,Escova:18,'Pé e mão':17,Sobrancelha:3};
 for(const v of d.services){v.materialCost=sampleCosts[v.name]??0;v.archived=false;v.availability=defaultServiceHours();}
 const combo=d.services.find(x=>x.name==='Pé e mão');if(combo){combo.dur=120;combo.price=90;combo.materialCost=18;} // Current catalog only: existing appointments retain prior snapshots.
 d.services.push(
  {id:6,name:'Alongamento de unhas',price:150,dur:120,materialCost:28,online:true,autoConfirm:false,archived:false,availability:newServiceHours({2:['13:00','18:00'],4:['13:00','18:00']})},
  {id:7,name:'Atendimento especial',price:180,dur:90,materialCost:24,online:false,autoConfirm:false,archived:false,availability:defaultServiceHours()},
  {id:8,name:'Design clássico',price:40,dur:45,materialCost:5,online:false,autoConfirm:false,archived:true,availability:defaultServiceHours()},
  {id:9,name:'Hidratação antiga',price:130,dur:90,materialCost:22,online:false,autoConfirm:false,archived:true,availability:defaultServiceHours()}
 );
 // A booked job is a snapshot: price, duration and material estimate are never looked up live.
 d.appts.forEach(a=>{const v=d.services.find(x=>x.name===a.service);if(!v)return;a.serviceId=v.id;a.materialCost=v.materialCost??0;});
 d.appts.push(
  {id:501,clientId:1007,client:'Marina Alves',phone:'31966661234',date:'2026-10-16',time:'15:00',service:'Design clássico',serviceId:8,price:40,dur:45,materialCost:5,status:'done',paid:true,paidDate:'2026-10-16',source:'owner'},
  {id:502,clientId:1009,client:'André Ferreira',phone:'31995551234',date:'2026-10-11',time:'10:00',service:'Hidratação antiga',serviceId:9,price:130,dur:90,materialCost:22,status:'cancelled',source:'owner'},
  {id:503,clientId:1005,client:'Beatriz Lima',phone:'31977771234',date:'2026-11-10',time:'14:00',service:'Alongamento de unhas',serviceId:6,price:150,dur:120,materialCost:28,status:'planned',source:'owner'},
  {id:504,clientId:1006,client:'Paula Costa',phone:'31998887654',date:'2026-10-22',time:'13:00',service:'Alongamento de unhas',serviceId:6,price:150,dur:120,materialCost:28,status:'done',paid:true,paidDate:'2026-10-22',source:'owner'},
  {id:505,clientId:1006,client:'Paula Costa',phone:'31998887654',date:'2026-10-29',time:'13:00',service:'Alongamento de unhas',serviceId:6,price:150,dur:120,materialCost:28,status:'missed',source:'owner'},
  {id:506,clientId:1009,client:'André Ferreira',phone:'31995551234',date:'2026-10-09',time:'11:00',service:'Atendimento especial',serviceId:7,price:180,dur:90,materialCost:24,status:'done',paid:true,paidDate:'2026-10-09',source:'owner'}
 );
 return d;
};

// v0.8 — cenário financeiro independente, mantendo todos os exemplos anteriores.
const seedFinance=()=>{
 const d=seed();
 d.finRecurring=[{id:'internet',label:'Internet do salão',amount:100,dueDay:20,start:'2026-11-01',active:true}];
 d.finAudit=[];
 // Dê às contas antigas nomes e estados úteis para simular atrasos e recebimentos.
 const electricity=d.expenses.find(x=>x.id===11);if(electricity)Object.assign(electricity,{label:'Energia elétrica',amount:85,dueDate:'2026-11-05',paid:false});
 const rent=d.expenses.find(x=>x.id===12);if(rent)Object.assign(rent,{label:'Aluguel (outubro)',amount:600,dueDate:'2026-10-30',paid:false,payments:[{id:8101,amount:200,method:'pix',date:'2026-10-30'}]});
 d.expenses.push(
  {id:801,label:'Compra de esmaltes',amount:300,dueDate:'2026-10-28',payments:[{id:8102,amount:300,date:'2026-10-28',method:'pix'}],paid:true,paidDate:'2026-10-28'},
  {id:802,label:'Algodão e palitos',amount:220,dueDate:'2026-11-01',payments:[{id:8103,amount:220,date:'2026-11-01',method:'debito'}],paid:true,paidDate:'2026-11-01'},
  {id:803,label:'Água do salão',amount:90,dueDate:'2026-11-08',payments:[],paid:false},
  {id:804,label:'Aluguel (novembro)',amount:600,dueDate:'2026-11-12',payments:[{id:8104,amount:200,date:'2026-11-02',method:'pix'}],paid:false},
  {id:805,label:'Aluguel (dezembro)',amount:600,dueDate:'2026-12-12',payments:[],paid:false},
  {id:806,label:'Conta antiga de água',amount:120,dueDate:'2026-10-15',payments:[],paid:false},
  {id:807,label:'Material de limpeza',amount:45,dueDate:'2026-11-02',payments:[{id:8105,amount:45,date:'2026-11-02',method:'dinheiro'}],paid:true,paidDate:'2026-11-02'},
  {id:808,label:'Material de dezembro',amount:160,dueDate:'2026-12-18',payments:[],paid:false}
 );
 d.extras.push(
  {id:901,label:'Esmalte vendido',amount:35,date:'2026-11-02',payments:[{id:9101,amount:35,method:'dinheiro',date:'2026-11-02'}],paid:true,materialCost:12,kind:'quick'},
  {id:902,label:'Kit de unhas',amount:75,date:'2026-11-01',dueDate:'2026-11-10',payments:[],paid:false,clientId:1005,client:'Beatriz Lima',phone:'31977771234',materialCost:18,kind:'quick'},
  {id:903,label:'Produto vendido em outubro',amount:95,date:'2026-10-31',payments:[{id:9102,amount:95,method:'pix',date:'2026-10-31'}],paid:true,kind:'quick'},
  {id:904,label:'Venda rápida vencida',amount:65,date:'2026-10-20',dueDate:'2026-10-29',payments:[],paid:false,clientId:1009,client:'André Ferreira',phone:'31995551234',kind:'quick'}
 );
 // Exemplos já liquidados para permitir testar três meses de histórico sem resultados vazios.
 d.expenses.push(
  {id:851,label:'Compra de materiais (agosto)',amount:150,dueDate:'2026-08-12',payments:[{id:8511,amount:150,date:'2026-08-12',method:'pix'}],paid:true,paidDate:'2026-08-12'},
  {id:852,label:'Internet (setembro)',amount:100,dueDate:'2026-09-18',payments:[{id:8521,amount:100,date:'2026-09-18',method:'debito'}],paid:true,paidDate:'2026-09-18'}
 );
 d.extras.push(
  {id:951,label:'Venda rápida (agosto)',amount:55,date:'2026-08-16',payments:[{id:9511,amount:55,date:'2026-08-16',method:'dinheiro'}],paid:true,kind:'quick'},
  {id:952,label:'Venda rápida (setembro)',amount:65,date:'2026-09-24',payments:[{id:9521,amount:65,date:'2026-09-24',method:'pix'}],paid:true,kind:'quick'}
 );
 d.appts.push(
  {id:601,client:'Marina Alves',clientId:1007,phone:'31966661234',service:'Manicure',serviceId:1,date:'2026-11-02',time:'00:00',dur:60,price:50,materialCost:10,status:'done',source:'walkin',payments:[{id:9201,amount:50,date:'2026-11-02',method:'pix'}],paid:true,paidDate:'2026-11-02'},
  {id:602,client:'Beatriz Lima',clientId:1005,phone:'31977771234',service:'Escova',serviceId:3,date:'2026-11-01',time:'00:00',dur:90,price:110,materialCost:18,status:'done',source:'walkin',dueDate:'2026-11-10',payments:[],paid:false},
  {id:603,client:'Maria Oliveira',clientId:1001,phone:'31999991234',service:'Manicure',serviceId:1,date:'2026-10-30',time:'00:00',dur:60,price:50,materialCost:10,status:'done',source:'walkin',payments:[{id:9202,amount:50,method:'pix',date:'2026-10-31'}],paid:true,paidDate:'2026-10-31'}
 );
 return d;
};


// v0.9: a new local demo seed extends the v0.9 scenario without changing the previous version.
const seedResultados=()=>{
 const d=seedFinance();
 d.settings.cardProvider='';d.settings.cardTerm='';d.settings.cardTermDays=30;d.settings.cardTermCustomized=false;d.settings.cardFee='';
 d.settings.openingDate='2026-08-01';d.settings.openingBalance='2500';
 d.settings.cashComplete=true;d.settings.safetyReserve='300';d.settings.otherReserve='0';
 // These classifications are illustrative. An unclassified account is never silently guessed in a real account.
 d.expenses.forEach(e=>{
  const n=String(e.label||'').toLowerCase();
  e.costType=n.includes('aluguel')||n.includes('internet')||n.includes('energia')?'fixo':n.includes('esmalte')||n.includes('algodão')||n.includes('compra de materiais')||n.includes('material de dezembro')?'materiais':'variavel';
 });
 d.finRecurring.forEach(x=>{x.costType='fixo'});
 d.expenses.push({id:953,label:'Retirada para uso pessoal (exemplo)',amount:120,dueDate:'2026-10-31',costType:'retirada',payments:[{id:9531,amount:120,date:'2026-10-31',method:'pix'}],paid:true,paidDate:'2026-10-31'});
 d.expenses.push({id:954,label:'Comissão de atendimento',amount:35,dueDate:'2026-10-27',costType:'variavel',payments:[{id:9541,amount:35,date:'2026-10-27',method:'pix'}],paid:true,paidDate:'2026-10-27'});
 // The selected card brand does not define any credit payout rule. These are UNSETTLED sales.
 d.extras.push(
  {id:961,label:'Venda de produtos no crédito (outubro)',amount:240,date:'2026-10-13',dueDate:'2026-11-12',saleMethod:'credito',payments:[],paid:false,kind:'quick',materialCost:55},
  {id:962,label:'Venda de produtos no crédito (novembro)',amount:420,date:'2026-11-01',dueDate:'2026-12-01',saleMethod:'credito',payments:[],paid:false,kind:'quick',materialCost:130},
  {id:963,label:'Venda no Pix (outubro)',amount:135,date:'2026-10-02',saleMethod:'pix',payments:[{id:9631,amount:135,date:'2026-10-02',method:'pix'}],paid:true,paidDate:'2026-10-02',kind:'quick',materialCost:25},
  {id:964,label:'Venda no crédito (setembro)',amount:190,date:'2026-09-11',dueDate:'2026-10-10',saleMethod:'credito',payments:[{id:9641,amount:190,date:'2026-10-10',method:'credito'}],paid:true,paidDate:'2026-10-10',kind:'quick',materialCost:48},
  {id:968,label:'Venda de setembro recebida em novembro',amount:100,date:'2026-09-18',saleMethod:'credito',payments:[{id:9681,amount:70,date:'2026-11-01',method:'credito'}],dueDate:'2026-11-12',paid:false,kind:'quick',materialCost:18}
 );
 d.appts.push(
  {id:965,client:'Cliente demonstração',clientId:null,phone:'',service:'Manicure',serviceId:1,date:'2026-10-02',time:'16:00',dur:60,price:50,materialCost:10,status:'done',source:'walkin',saleMethod:'pix',payments:[{id:9651,date:'2026-10-02',amount:50,method:'pix'}],paid:true,paidDate:'2026-10-02'},
  {id:966,client:'Cliente demonstração',clientId:null,phone:'',service:'Escova',serviceId:3,date:'2026-11-01',time:'15:00',dur:90,price:110,materialCost:18,status:'done',source:'walkin',saleMethod:'credito',dueDate:'2026-12-01',payments:[],paid:false},
  {id:967,client:'Cliente demonstração',clientId:null,phone:'',service:'Pé e mão',serviceId:4,date:'2026-09-02',time:'15:00',dur:90,price:90,materialCost:18,status:'done',source:'walkin',saleMethod:'dinheiro',payments:[{id:9671,amount:90,date:'2026-09-02',method:'dinheiro'}],paid:true,paidDate:'2026-09-02'}
 );
 // Somente dados FICTÍCIOS desta demonstração: as fichas antigas são completadas
 // explicitamente para o cenário de teste; contas persistidas nunca recebem método/data inventados.
 const demoMeans=['pix','dinheiro','debito','pix','credito'];
 d.appts.forEach((a,i)=>{if(a.paid===true&&!Array.isArray(a.payments)&&a.paidDate){
   a.payments=[{id:98000+i,amount:a.price,date:a.paidDate,method:demoMeans[i%demoMeans.length]}];
 }});
 const sampleQuick=d.extras.find(e=>e.id===30);
 if(sampleQuick)Object.assign(sampleQuick,{materialCost:8,paid:true,paidDate:day(),saleMethod:'pix',payments:[{id:98099,amount:30,date:day(),method:'pix'}]});
 // The demo is a NEW, synthetic account, starting with the approved 30-day
 // rule. This creates complete example transactions, not a migration of real data.
 const demoPlus30=dt=>{const d=new Date(dt+'T12:00:00');d.setDate(d.getDate()+30);return iso(d);};
 [...d.appts,...d.extras].forEach((o,i)=>{
  if(o.saleMethod==='credito'&&Array.isArray(o.payments)&&o.payments.length===0){
   o.payments=[{id:99000+i,amount:Number(o.price??o.amount)||0,date:o.date,method:'credito'}];
   o.paid=true;o.paidDate=o.date;delete o.dueDate;
  }
  if(!Array.isArray(o.payments))return;
  o.payments.forEach(p=>{
   if(p.method==='credito'&&p.date&&!p.cardCashDate){p.cardCashDate=demoPlus30(p.date);p.cardCashDays=30;p.cardCashDefault=true;}
  });
 });

 // Exclusivamente na SIMULAÇÃO: meses completos com valores conhecidos.
 d.appts=[];d.extras=[];d.expenses=[];d.finRecurring=[];d.finAudit=[];
 let demoId=810000;
 const demoExpense=(month,label,amount,type)=>{
  const date=month+'-08';
  d.expenses.push({id:++demoId,label,amount,dueDate:date,resultDate:month+'-01',costType:type,payments:[{id:++demoId,amount,date,method:'pix'}],paid:true,paidDate:date});
 };
 const demoSale=(month,i,price,mat)=>{
  const date=month+'-'+String(3+i).padStart(2,'0');
  d.extras.push({id:++demoId,label:'Atendimento demonstrativo',amount:price,date,kind:'quick',saleMethod:'pix',materialCost:mat,paid:true,paidDate:date,payments:[{id:++demoId,amount:price,date,method:'pix'}]});
 };
 // Setembro: Vendas 4.000, Materiais 1.000, Fixos/Outros 1.500, Resultado 1.500.
 for(let i=0;i<10;i++)demoSale('2026-09',i,400,100);
 demoExpense('2026-09','Gastos fixos',1300,'fixo');demoExpense('2026-09','Outras despesas gerais',200,'variavel');
 // Outubro: Vendas 4.800, Materiais 1.200, Fixos/Outros 2.400, Resultado 1.200.
 for(let i=0;i<12;i++)demoSale('2026-10',i,400,100);
 demoExpense('2026-10','Gastos fixos',1900,'fixo');demoExpense('2026-10','Outras despesas gerais',500,'variavel');
 // Junho: Vendas 3.000, materiais 600 e fixos/outros 1.400 = Resultado 1.000.
 for(let i=0;i<10;i++)demoSale('2026-06',i,300,60);
 demoExpense('2026-06','Gastos fixos',1200,'fixo');demoExpense('2026-06','Outras despesas gerais',200,'variavel');
 // Julho: vendas aumentaram e fizeram o resultado subir para 1.600.
 for(let i=0;i<10;i++)demoSale('2026-07',i,380,80);
 demoExpense('2026-07','Gastos fixos',1200,'fixo');demoExpense('2026-07','Outras despesas gerais',200,'variavel');
 // Agosto: custos subiram fortemente e o resultado caiu para 1.000.
 for(let i=0;i<10;i++)demoSale('2026-08',i,420,100);
 demoExpense('2026-08','Gastos fixos',1800,'fixo');demoExpense('2026-08','Outras despesas gerais',400,'variavel');
 // Maio contém um custo de material desconhecido, para testar o bloqueio.
 demoSale('2026-05',0,250,null);
 demoExpense('2026-05','Gastos fixos',100,'fixo');
 return d;
};


// v0.9.18: cenários adicionais 100% fictícios, só nesta demonstração local.
const previousServicesDemoSeed=seedResultados;
function seedServicesDemo(){
 const d=previousServicesDemoSeed();
 // Todos estes atendimentos foram concluídos; não alteram a versão principal.
 const rows=[
  ['Sobrancelha',5,'2026-11-01',7],['Corte',2,'2026-11-01',4],
  ['Manicure',1,'2026-11-02',4],['Escova',3,'2026-11-02',2],
  ['Pé e mão',4,'2026-11-01',2],['Alongamento de unhas',6,'2026-11-02',3]
 ];
 let serial=0;
 for(const [name,serviceId,date,count] of rows){
  const s=d.services.find(v=>v.id===serviceId);
  for(let i=0;i<count;i++){
   const base=121000+serial++;
   d.appts.push({id:base,client:'Cliente fictício',clientId:null,service:name,serviceId,date,time:'09:00',dur:s.dur,price:s.price,materialCost:s.materialCost,otherCost:s.otherCost||0,status:'done',source:'demo',saleMethod:'pix',paid:true,paidDate:date,payments:[{id:base+100000,amount:s.price,method:'pix',date}]});
  }
 }
 // Cadastro demonstrativo completo. Estes dados são fictícios e nunca são publicados.
 d.settings.business='Studio Exemplo';
 d.settings.contactPhone='31999990000';
 d.settings.address={cep:'35450000',street:'Rua Exemplo',number:'120',district:'Centro',city:'Itabirito',state:'MG',extra:''};
 d.settings.logoData='';
 // Gastos fixos FICTÍCIOS em novembro para exercício de cobertura.
 d.expenses.push({id:223001,label:'Gastos fixos de novembro (demonstração)',amount:1200,costType:'fixo',dueDate:'2026-11-12',resultDate:'2026-11-01',payments:[],paid:false});
 return d;
}

let db=window.MR_BOOT.state; // Base autenticada, sem dados de demonstração.
db.clients ||= [];db.settings ||=seed().settings;db.closings ||= {};db.blocks ||= [];db.proposals ||= [];db.advanceResolutions ||= {};db.finRecurring ||= [];db.finAudit ||= [];
// 0.9.21: identity and public identifier are migrated without overwriting saved settings.
db.settings.address ||= {cep:'',street:'',number:'',district:'',city:'',state:'',extra:''};
if(db.settings.contactPhone===undefined)db.settings.contactPhone='';
db.settings.logoData=window.MR_SECURITY.rasterDataURL(db.settings.logoData);
if(!db.settings.publicPageId){
 let token='';try{const b=new Uint8Array(6);crypto.getRandomValues(b);token=Array.from(b,n=>n.toString(16).padStart(2,'0')).join('');}
 catch(_){token=String(id()).replace(/\D/g,'').slice(-12);}
 db.settings.publicPageId='agenda-'+token;
}

// v0.9.20: migrate legacy 'general' availability ONCE into each service, using the
// user's saved weekly settings. New availability always lives in the service.
const legacyHours=db.settings.weekly||seed().settings.weekly;
for(const service of db.services){
 if(service.availability?.mode==='custom'&&Array.isArray(service.availability.days))continue;
 service.availability={mode:'custom',days:Array.from({length:7},(_,i)=>{
  const row=legacyHours[i];return row?.enabled?{start:row.start,end:row.end}:null;
 })};
}
delete db.settings.weekly;delete db.settings.workStart;delete db.settings.workEnd;
let newlyAppliedCreditDefault=false;
// 0.9.15: default exists on every new account; existing explicit terms remain
// intact, and NO historic credit transactions are re-dated during setup.
if(db.settings.cardTermDays===undefined||db.settings.cardTermDays===null||String(db.settings.cardTermDays).trim()===''){
 if(!['d0','d1u','d2u','d14','d30'].includes(db.settings.cardTerm)){
  db.settings.cardTermDays=30;newlyAppliedCreditDefault=true;
  if(db.settings.cardTermCustomized===undefined)db.settings.cardTermCustomized=false;
 }
}
// Registros antigos sem tipo específico continuam despesas gerais com sua descrição original; nunca são vinculados a serviços.
for(const e of db.expenses){if(!['fixo','variavel','materiais','retirada','reembolso'].includes(e.costType))e.costType='variavel';}
for(const e of db.finRecurring){if(!['fixo','variavel','materiais','retirada','reembolso'].includes(e.costType))e.costType='variavel';}
let repairedRefund=false;
// Repair only an unambiguous refund generated by the old action; no invented date.
for(const [apptId,resolution] of Object.entries(db.advanceResolutions||{})){
 if(resolution?.type!=='refund'||!resolution.date)continue;
 const a=db.appts.find(x=>String(x.id)===apptId);if(!a)continue;
 const candidates=db.expenses.filter(e=>e.label==='Devolução de adiantamento · '+a.client&&Number(e.amount)===Number(resolution.amount)&&e.dueDate===resolution.date&&e.paid===true&&!e.refundApptId&&!Array.isArray(e.payments));
 if(candidates.length===1&&db.appts.filter(x=>x.client===a.client).length===1){Object.assign(candidates[0],window.MR_CORE.refundExpense(a,Number(resolution.amount),resolution.date,null,'refund-'+candidates[0].id,candidates[0].id));repairedRefund=true;}
}
// Backfill stable client identifiers for demonstration records.
for(const a of db.appts){if(a.clientId!=null)continue;const matches=db.clients.filter(c=>c.name.toLowerCase()===String(a.client||'').toLowerCase());if(matches.length===1)a.clientId=matches[0].id;}
let uiState={};try{uiState=JSON.parse(localStorage.getItem(UI_STORAGE)||localStorage.getItem(PREVIOUS_UI_STORAGE)||'{}')||{}}catch(_){uiState={}}
// Abertura nova = Visão; atualização (recarregar) = tela e período em uso.
const isPageReload=(()=>{try{const entries=performance.getEntriesByType('navigation');if(entries.length)return entries[0].type==='reload';return performance.navigation?.type===1}catch(_){return false}})();
let selectedClientId=null, clientDraft={name:'',phone:'',allowShared:false}, publicDraft={name:'',phone:''}, publicMismatch=false, moneyFocusId=null, appointmentClientId=null, bookingIdentityMismatch=false;
const returnParams=new URLSearchParams(location.search);
const requestedReturn=returnParams.get('mr_return');
const returnTab=['negocio','info'].includes(requestedReturn)?requestedReturn:'visao';
if(requestedReturn!==null){const clean=new URL(location.href);clean.searchParams.delete('mr_return');history.replaceState(history.state,'',clean.pathname+clean.search+clean.hash);}
let tab=returnTab,form='',editing=null,warning='',selectedDate=day(),closeDate=day(),publicDate=day(1),publicService=1,publicTime='',publicDone=false,menu=false,clientSearch='',entryDate=day(),modal=null,expandedGroup='',payMode='',payMethod='',payMethod2='',splitPayment=false,notice='',dialogError='',draft={},agendaMode=uiState.agendaMode||'dia',agendaMonth=day().slice(0,7),newApptTime='',newApptClient='',newApptPhone='',newApptService='',newApptException=false,blockKind='other',shareSlot=null,lastPublic=null;
let serviceDetailId=null, servicesArchiveOpen=false, servicesNotice='', serviceDraft=null;
window.MR_CAN_INSTALL_REMOTE=()=>['visao','agenda','resultados'].includes(tab)&&!form&&!modal&&!document.querySelector('input:focus,textarea:focus');
window.MR_INSTALL_REMOTE=(fresh)=>{if(!fresh||!Array.isArray(fresh.appts)||!Array.isArray(fresh.services))return;db=fresh;render();updateGreeting();};
window.MR_RENDER_SYNC=()=>{if(window.MR_CAN_INSTALL_REMOTE())render();};
window.MR_ACCEPT_SYNC=fresh=>{db=fresh;window.MR_RENDER_SYNC();};
const persist=()=>{if(typeof window.MR_CAPTURE_CAPACITY==='function')window.MR_CAPTURE_CAPACITY();window.MR_SAVE_STATE(db)};
if(newlyAppliedCreditDefault||repairedRefund)persist();

// v0.10.6 — Um único convite de nome no primeiro acesso; edição pelo lápis na faixa superior.
// Nenhum dado pessoal é divulgado na página pública ou enviado à ferramenta de suporte.
function updateGreeting(){
 const target=document.getElementById('mrGreetingText');
 if(!target)return;
 const preferred=String(db.settings?.preferredName||'').trim();
 target.textContent=preferred?'Olá, '+preferred+'!':'Olá!';
 const button=document.getElementById('mrGreetingEdit');
 if(button)button.setAttribute('title',preferred?'Alterar nome de '+preferred:'Informar como você quer ser chamado');
}
function openNameDialog(firstTime=false){
 if(document.getElementById('mrNameBackdrop'))return;
 const backdrop=document.createElement('div');
 backdrop.id='mrNameBackdrop';
 backdrop.className='mr-name-backdrop';
 backdrop.innerHTML=`
 <section class="mr-name-dialog" role="dialog" aria-modal="true" aria-labelledby="mrNameTitle">
  <form id="mrNameForm">
   <h2 id="mrNameTitle">Como você quer ser chamado?</h2>
   <p>Esse nome aparece apenas aqui no MeuRitmo. Você pode mudar depois pelo lápis.</p>
   <label for="mrNameInput">Seu nome</label>
   <input id="mrNameInput" name="preferredName" maxlength="36" autocomplete="given-name" placeholder="Ex.: Giovani">
   <div class="mr-name-actions">
    <button class="mr-name-skip" type="button" id="mrNameSkip">${firstTime?'Agora não':'Cancelar'}</button>
    <button class="mr-name-save" type="submit">Salvar</button>
   </div>
  </form>
 </section>`;
 document.body.appendChild(backdrop);
 const input=backdrop.querySelector('#mrNameInput');
 input.value=String(db.settings?.preferredName||'');
 input.focus();
 const finish=(name,save)=>{
   if(save){
     db.settings.preferredName=name.trim().replace(/\s+/g,' ').slice(0,36);
     db.settings.preferredNameAsked=true;
     persist(); // Mantém as alterações vinculadas à conta autenticada no Supabase.
     updateGreeting();
   }else if(firstTime){
     db.settings.preferredNameAsked=true;
     persist();
     updateGreeting();
   }
   backdrop.remove();
 };
 backdrop.querySelector('#mrNameForm').addEventListener('submit',(event)=>{
   event.preventDefault();
   finish(String(input.value||''),true);
 });
 backdrop.querySelector('#mrNameSkip').addEventListener('click',()=>finish('',false));
 backdrop.addEventListener('keydown',(event)=>{
   if(event.key==='Escape'){event.preventDefault();finish('',false);}
 });
}
document.getElementById('mrGreetingEdit').addEventListener('click',()=>openNameDialog(false));

const persistUI=()=>{try{localStorage.setItem(UI_STORAGE,JSON.stringify({tab,agendaMode,finPeriod,finHistory,resPeriod,resCompareA,resCompareB,resCompareDone}))}catch(_){}};

// Camada única de recebimentos: legados pagos inteiramente continuam válidos.
const validReceiptDue=value=>{
 if(!/^\d{4}-\d{2}-\d{2}$/.test(value||''))return false;
 const date=new Date(value+'T00:00:00Z');
 return Number.isFinite(date.getTime())&&date.toISOString().slice(0,10)===value;
};
const receiptDueIn30Days=execution=>{
 if(!validReceiptDue(execution))return '';
 const date=new Date(execution+'T00:00:00Z');
 date.setUTCDate(date.getUTCDate()+30);
 return date.toISOString().slice(0,10);
};
const paymentsOf=o=>Array.isArray(o.payments)?o.payments:(o.paid?[{amount:Number(o.price??o.amount)||0,method:null,date:o.paidDate||null,legacy:true}]:[]);
const appliedCredit=o=>window.MR_CORE.appliedCredit(o);
const amountPaid=o=>Math.round((add(paymentsOf(o),p=>Number(p.amount)||0)+appliedCredit(o))*100)/100;
const balance=o=>Math.max(0,Math.round((Number(o.price??o.amount)-amountPaid(o))*100)/100);
const isPaid=o=>balance(o)<0.005;
const methodNames={pix:'Pix',dinheiro:'Dinheiro',debito:'Débito',credito:'Crédito',outro:'Outro'};
const paymentHistory=o=>paymentsOf(o).map(p=>`${safe(methodNames[p.method]||p.method)} ${money(p.amount)}`).join(' · ');
const addPayment=(o,amount,method)=>{
 if(!Array.isArray(o.payments))o.payments=paymentsOf(o);
 o.payments.push({id:id(),amount:Math.round(amount*100)/100,method,date:day(),...(method==='credito'?cardCashMeta(day()):{})});
 o.paid=isPaid(o);if(o.paid)o.paidDate=day();
};
const todayMinute=()=>now().getHours()*60+now().getMinutes();
const captureDraft=()=>{['amount','amount2','dueDate'].forEach(n=>{const el=root.querySelector('#frmQuickPay [name=\"'+n+'\"]');if(el)draft[n]=el.value;});};
const draftValue=(key,defaultVal='')=>safe(draft[key]??defaultVal);
const closeModal=()=>{modal=null;payMode='';payMethod='';payMethod2='';splitPayment=false;dialogError='';draft={};};
const openModal=(type,recordId=null)=>{modal={type,id:recordId};payMode='';payMethod='';payMethod2='';splitPayment=false;dialogError='';draft={};render();};
const choices=(key,selected,items)=>`<div class="segchoices">${items.map(([value,label])=>`<button type="button" class="segchoice ${selected===value?'picked':''}" data-act="${key}:${value}">${label}</button>`).join('')}</div>`;
const methods=[['pix','Pix'],['dinheiro','Dinheiro'],['debito','Débito'],['credito','Crédito'],['outro','Outro']];
function quickPayment(){
 const a=modal?.type==='expense'?db.expenses.find(z=>z.id===modal.id):db.appts.find(z=>z.id===modal?.id);
 if(!a)return '';
 const finish=modal.type==='finish',isExpense=modal.type==='expense',originalDue=balance(a),total=Number(a.price??a.amount);
 const credit=finish?window.MR_CORE.availableCredit(db,a,originalDue):0;
 const usingCredit=!!modal.useCustomerCredit&&credit>0;
 const due=usingCredit?Math.round((originalDue-credit)*100)/100:originalDue;
 const creditControl=credit>0?`<div class="notice"><b>Crédito disponível para este atendimento: ${money(credit)}</b><span>${usingCredit?'O crédito será abatido ao finalizar.':'Use o valor já pago pelo cliente.'}</span>${btn('toggleCustomerCredit',usingCredit?'Remover abatimento':'Usar crédito do cliente','outline mini')}</div>`:'';
 const head=finish?'Finalizar atendimento':isExpense?'Registrar pagamento da conta':'Registrar recebimento';
 if(finish&&originalDue<0.005)return `<div class="modalbox"><div class="modalhead"><h2>Finalizar atendimento</h2>${btn('closeModal','×','outline mini')}</div><div class="notice"><b>Serviço já pago</b><span>${safe(a.client)} · ${safe(a.service)} · ${money(total)}. Não é necessário registrar outro recebimento.</span></div><form id="frmQuickPay"><button class="btn">Confirmar conclusão</button></form></div>`;
 return `<div class="modalbox" role="dialog" aria-modal="true" aria-label="${head}">
 <div class="modalhead"><div><h2>${head}</h2><p class="little">${safe(isExpense?a.label:`${a.client} · ${a.service}`)}</p></div>${btn('closeModal','×','outline mini')}</div>
 <div class="paytotal"><small>${finish&&!usingCredit&&originalDue===total?'VALOR DO SERVIÇO':'SALDO A '+(isExpense?'PAGAR':'RECEBER')}</small><strong>${money(due)}</strong>${amountPaid(a)>0?`<span>Já ${isExpense?'pago':'recebido'}: ${money(amountPaid(a))} de ${money(total)}</span>`:''}</div>
 ${creditControl}
 <form id="frmQuickPay">
 ${usingCredit&&due===0?`<div class="buttons"><button class="btn" type="submit">Finalizar com crédito</button>${btn('closeModal','Cancelar','outline')}</div></form></div>`:`<label>Como ficou o pagamento?</label>
 ${choices('payMode',payMode,[['full',isExpense?'Paguei tudo':'Recebi tudo'],['partial',isExpense?'Paguei uma parte':'Recebi uma parte'],['none',isExpense?'Não paguei':'Não recebi']])}
 ${payMode==='full'||payMode==='partial'?`<div class="formsection"><label>${splitPayment?'Primeiro pagamento':payMode==='full'?'Valor a registrar':'Valor '+(isExpense?'pago':'recebido')+' agora'} (R$)</label>
 <input class="quickAmount" name="amount" type="number" step="0.01" min="0.01" max="${due}" ${!splitPayment&&payMode==='full'?`value="${due.toFixed(2)}" readonly`:`value="${draftValue('amount')}" placeholder="0,00"`} required>
 <label>Forma de pagamento</label>${choices('payMethod',payMethod,methods)}
 ${(payMethod==='credito'||payMethod2==='credito')?'<p class="fin-credit-help">Crédito: o repasse entra automaticamente na data prevista pelo prazo de Meu Negócio (30 dias se não configurado).</p>':''}
 ${splitPayment?`<div class="sep"></div><label>Segundo pagamento (R$)</label><input class="quickAmount" name="amount2" type="number" step="0.01" min="0.01" max="${due}" value="${draftValue('amount2')}" required placeholder="0,00"><label>Segunda forma de pagamento</label>${choices('payMethod2',payMethod2,methods)}`:''}
 <div class="buttons">${btn('toggleSplit',splitPayment?'Usar somente uma forma':'+ Adicionar outra forma','outline mini')}</div></div>`:''}
 ${payMode==='partial'||payMode==='none'?`<div class="formsection"><label>${isExpense?'Novo vencimento do saldo (opcional)':'Data prevista para receber o restante (obrigatória)'}</label><input type="date" name="dueDate" value="${draftValue('dueDate',a.dueDate||'')}" ${isExpense?'':'required'}>${isExpense?'':receiptDueChoice('dueDate',a.date)}<p class="little">${isExpense?'Se postergar, informe a nova data.':'Escolha a data ou use 30 dias corridos a partir do atendimento.'}</p></div>`:''}
 ${dialogError?`<p class="error" role="alert">${safe(dialogError)}</p>`:''}
 <div class="buttons"><button class="btn" type="submit">${finish?'Finalizar e salvar':'Salvar pagamento'}</button>${btn('closeModal','Cancelar','outline')}</div>
 </form></div>`}`;
}

/* MeuRitmo 0.10.22: propostas pendentes, decisões explícitas, WhatsApp como atalho externo. */
function pendingProposalFor(apptId){
 return db.proposals.find(p=>String(p.apptId)===String(apptId)&&p.status==='pending')||null;
}
function apptWhatsAppPhone(appt){
 const p=onlyDigits(appt?.phone||clientById(appt?.clientId)?.phone||'');
 return [10,11].includes(p.length)?p:'';
}
// Comunicação assistida: o WhatsApp é aberto por ação do usuário; não há envio ou leitura automática.
const communicationDefaults={
 approval:'Olá, {nome}! Seu agendamento de {servico} está confirmado para {data}, às {hora}. Até lá!',
 presence:'Olá, {nome}! Tudo bem? Lembrando que temos um horário marcado para {servico} em {data}, às {hora}. Pode confirmar sua presença?',
 thanks:'Olá, {nome}! Foi um prazer atender você. Agradeço pela confiança no meu trabalho e espero ver você novamente!'
};
const presenceOptions=[['','Não registrada'],['awaiting','Aguardando resposta'],['confirmed','Presença confirmada'],['rebook','Solicitou reagendamento']];
function communicationTemplate(kind){
 const custom=db.settings.whatsappMessages?.[kind];
 return typeof custom==='string'&&custom.trim()?custom:communicationDefaults[kind];
}
function communicationMessage(kind,a){
 const values={nome:a.client,servico:a.service,data:dateLabel(a.date),hora:a.time,negocio:db.settings.business||''};
 return communicationTemplate(kind).replace(/\{(nome|servico|data|hora|negocio)\}/g,(_,key)=>String(values[key]??''));
}
function confirmationLead(){
 const value=Number(db.settings.whatsappMessages?.leadMinutes);
 return [30,60,120].includes(value)?value:120;
}
function canRequestPresence(a){
 return !!a&&a.status==='planned'&&!window.MR_BOOKING_DRAFT?.(a)&&(a.date>day()||a.date===day()&&toMin(a.time)>todayMinute());
}
function presenceState(a){
 const p=a?.presenceConfirmation;
 return p&&p.date===a.date&&p.time===a.time&&presenceOptions.some(([value])=>value===p.status)?p.status:'';
}
function presenceLabel(a){
 return presenceOptions.find(([value])=>value===presenceState(a))?.[1]||'Não registrada';
}
function requestPresenceSuggested(a){
 return canRequestPresence(a)&&a.date===day()&&!presenceState(a)&&toMin(a.time)-todayMinute()<=confirmationLead();
}
function setPresenceState(a,status){
 if(!canRequestPresence(a)||!presenceOptions.some(([value])=>value===status))return false;
 if(status)a.presenceConfirmation={date:a.date,time:a.time,status};
 else delete a.presenceConfirmation;
 return true;
}
function communicationRecipient(a){
 const linked=clientById(a?.clientId);
 const phone=onlyDigits(linked?linked.phone:a?.phone);
 return [10,11].includes(phone.length)?phone:'';
}
function communicationModal(kind,a){
 if((kind==='presence'&&!canRequestPresence(a))||(kind==='thanks'&&a?.status!=='done'))return false;
 if(!['presence','thanks'].includes(kind))return false;
 closeModal();notice='';
 modal={type:'message',communication:kind,apptId:a.id,apptDate:a.date,apptTime:a.time,
  title:kind==='presence'?'Solicitar confirmação de presença':'Enviar agradecimento',
  info:kind==='presence'?'Revise a mensagem, abra o WhatsApp e toque em Enviar. Registre a resposta manualmente no MeuRitmo.':'Atendimento concluído. O agradecimento é opcional. Revise a mensagem e envie pelo WhatsApp.',
  clientPhone:communicationRecipient(a),message:communicationMessage(kind,a)};
 return true;
}
function presenceControl(){
 if(modal?.communication!=='presence')return '';
 const a=db.appts.find(x=>String(x.id)===String(modal.apptId));
 if(!canRequestPresence(a)||a.date!==modal.apptDate||a.time!==modal.apptTime)return '<p class="little">O atendimento mudou. Feche e consulte a agenda novamente.</p>';
 return `<form id="frmPresenceState" class="formsection"><label for="presenceResponse">Confirmação de presença (registro manual)</label><select id="presenceResponse" name="presence">${presenceOptions.map(([value,label])=>`<option value="${value}" ${presenceState(a)===value?'selected':''}>${label}</option>`).join('')}</select><p class="little">Abrir o WhatsApp não registra envio nem resposta. A confirmação não altera o horário nem cancela o agendamento.</p><button class="btn outline mini" type="submit">Salvar situação de presença</button></form>`;
}
function completedCommunicationDialog(){
 const a=db.appts.find(x=>String(x.id)===String(modal?.id));
 if(!a||a.status!=='done')return '';
 return `<div class="modalbox" role="dialog" aria-modal="true" aria-label="Atendimento finalizado"><div class="modalhead"><h2>Atendimento finalizado</h2>${btn('closeModal','×','outline mini')}</div><p class="sub">${safe(a.client)} · ${safe(a.service)}</p><p class="little">Se desejar, prepare uma mensagem de agradecimento. Isso não altera o fechamento financeiro.</p><div class="buttons">${btn('prepareThanks:'+a.id,'Enviar agradecimento')}${btn('closeModal','Fechar','outline')}</div></div>`;
}
function afterFinishCommunication(a){
 closeModal();notice='';modal={type:'completedCommunication',id:a.id};
}
function rebookMessageFor(a,p){
 return 'Olá, '+a.client+'! Preciso propor um novo horário para '+a.service+': '+dateLabel(p.date)+' às '+p.time+'. Esse horário funciona para você? Por favor, me confirme por aqui.';
}
function openApptWhatsApp(a,message=''){
 const phone=apptWhatsAppPhone(a);
 if(!phone){notice='Para falar pelo WhatsApp, cadastre um telefone válido neste cliente.';render();return false;}
 window.open('https://wa.me/55'+phone+(message?'?text='+encodeURIComponent(message):''),'_blank','noopener,noreferrer');return true;
}
function clearPendingProposalFor(apptId){
 for(const p of db.proposals)if(String(p.apptId)===String(apptId)&&p.status==='pending')p.status='cancelled';
}

/* 0.10.23 — Proposta é intenção; somente atendimento confirmado ocupa horário. */
function proposalSlotIssue(a,p){
 if(!a||!p)return 'inválido';
 if(p.date===a.date&&p.time===a.time)return 'igual';
 const m=toMin(p.time);
 if(!p.date||!Number.isFinite(m)||m<0||m+a.dur>1440||p.date<day()||(p.date===day()&&m<=todayMinute()))return 'vencido';
 if(conflicts(p.date,m,m+a.dur,a.id))return 'ocupado';
 return '';
}
function proposalIssueText(issue){
 return issue==='ocupado'?'Esse horário não está mais disponível. Outro cliente ocupou esse horário. Reagende novamente.':
 issue==='vencido'?'Esse horário não está mais disponível. Escolha outro dia ou horário.':
 issue==='igual'?'O horário proposto é igual ao original. Escolha um novo horário.':
 'Escolha outro horário para reenviar a proposta.';
}

function quickActions(){const a=db.appts.find(z=>z.id===modal?.id);if(!a)return '';
 return `<div class="modalbox" role="dialog" aria-modal="true" aria-label="Ações de atendimento"><div class="modalhead"><div><h2>${safe(a.client)}</h2><p class="little">${safe(a.service)} · ${dateLabel(a.date)} às ${safe(a.time)}</p></div>${btn('closeModal','×','outline mini')}</div><div class="actionlist">
 ${a.status==='planned'?`${btn('openFinish:'+a.id,'Finalizar atendimento')}${btn('openReceive:'+a.id,'Registrar pagamento antecipado','outline')}${btn('openRebook:'+a.id,pendingProposalFor(a.id)?(proposalSlotIssue(a,pendingProposalFor(a.id))?'Reagendar novamente':'Aguardando resposta do cliente'):'Reagendar','outline')}${pendingProposalFor(a.id)?btn('proposalChat:'+a.id,'Ver resposta no WhatsApp','outline'):''}${btn('markMissed:'+a.id,'Cliente não compareceu','outline')}${btn('markCancelled:'+a.id,'Cancelar atendimento','outline')}`:''}
 ${canRequestPresence(a)?btn('preparePresence:'+a.id,'Solicitar confirmação de presença','outline')+`<p class="little">Presença: ${safe(presenceLabel(a))}</p>`:''}
 ${a.status==='done'?btn('prepareThanks:'+a.id,'Enviar agradecimento','outline'):''}
 ${btn(a.clientId?'openCustomerId:'+a.clientId:'openCustomer:'+encodeURIComponent(a.client),'Consultar cliente','outline')}
 </div>${dialogError?`<p class="error">${safe(dialogError)}</p>`:''}</div>`;
}
function quickRebook(){const a=db.appts.find(z=>z.id===modal?.id);if(!a)return '';
 const proposal=db.proposals.find(p=>p.apptId===a.id&&p.status==='pending');
 return `<div class="modalbox" role="dialog" aria-modal="true" aria-label="Reagendar atendimento"><div class="modalhead"><h2>Alterar horário</h2>${btn('closeModal','×','outline mini')}</div>
 <p class="sub">${safe(a.client)} · ${safe(a.service)} · ${dateLabel(a.date)} às ${a.time}</p>
 ${proposal?`<div class="notice"><b>${proposalSlotIssue(a,proposal)?'Horário proposto indisponível':'Aguardando resposta do cliente'}</b><span>${dateLabel(proposal.date)} às ${proposal.time}. ${proposalSlotIssue(a,proposal)?proposalIssueText(proposalSlotIssue(a,proposal)):'O atendimento permanece no horário original. O horário proposto não fica reservado e pode ser ocupado por outra pessoa antes do aceite.'}</span></div><div class="buttons">${btn('proposalChat:'+a.id,'Ver resposta no WhatsApp','outline mini')}${!proposalSlotIssue(a,proposal)?btn('proposalSend:'+a.id,'Enviar proposta no WhatsApp','outline mini')+btn('acceptProposal:'+a.id,'Confirmar aceite','mini'):''}${btn('dropProposal:'+a.id,'Cancelar proposta','outline mini')}</div>`:''}
 <form id="frmQuickRebook" class="fields"><div class="field"><label>Novo dia</label><input type="date" name="date" value="${proposal?.date||a.date}" min="${day()}" required></div><div class="field"><label>Novo horário</label><input type="time" name="time" value="${proposal?.time||a.time}" step="900" required></div>
 <div class="field wide"><label>O que deseja fazer?</label><label class="checkline"><input type="radio" name="decision" value="proposal" checked> Propor e aguardar resposta do cliente</label><label class="checkline"><input type="radio" name="decision" value="force"> Alterar assim mesmo</label></div>
 <div class="field wide"><p class="error">${safe(dialogError)}</p><button class="btn">Continuar</button></div></form></div>`;
}
function quickDue(){const expense=modal.type==='dueExpense',o=expense?db.expenses.find(x=>x.id===modal.id):db.appts.find(x=>x.id===modal.id);
 if(!o)return '';
 return `<div class="modalbox" role="dialog" aria-modal="true"><div class="modalhead"><h2>Reagendar vencimento</h2>${btn('closeModal','×','outline mini')}</div><p class="sub">${safe(expense?o.label:o.client)} · saldo ${money(balance(o))}</p><form id="frmQuickDue"><label>Nova data combinada</label><input name="dueDate" type="date" value="${safe(o.dueDate||day())}" min="${day()}" required><p class="little">O valor continua em aberto. Apenas a data será alterada.</p><p class="error">${safe(dialogError)}</p><button class="btn">Salvar data</button></form></div>`;
}
function shareModal(){
 const o=modal?.kind||findOpportunity();const text=modal?.text??`Tenho um horário disponível hoje, das ${o?.start||'--:--'} às ${o?.end||'--:--'}, para atendimento. Se quiser agendar, me chame por aqui!`;
 return `<div class="modalbox" role="dialog" aria-modal="true"><div class="modalhead"><h2>Divulgar horário</h2>${btn('closeModal','×','outline mini')}</div><p class="sub">Edite e copie o texto para publicar no Status ou Instagram.</p><label for="shareText">Texto da publicação</label><textarea id="shareText" rows="5">${safe(text)}</textarea><p class="little">A publicação não é atualizada automaticamente se o horário for ocupado.</p>${notice?`<p class="little green">${safe(notice)}</p>`:''}<div class="buttons">${btn('copyShare','Copiar texto')}${btn('closeModal','Fechar','outline')}</div></div>`;
}
function advanceDialog(){const a=db.appts.find(x=>x.id===modal?.id);if(!a)return '';
 return `<div class="modalbox"><div class="modalhead"><h2>Adiantamento a resolver</h2>${btn('closeModal','×','outline mini')}</div><p class="sub">${safe(a.client)} · ${money(amountPaid(a))} recebido antes do ${a.status==='cancelled'?'cancelamento':'registro de falta'}.</p>
 <p class="little">O dinheiro continua registrado. Informe o destino do adiantamento para concluir a pendência.</p><div class="actionlist"><form id="frmAdvanceRefund"><label>Data real da devolução</label><input type="date" name="refundDate" value="${day()}" max="${day()}" required><label>Forma da devolução</label><select name="refundMethod" required><option value="">Selecione</option>${methods.filter(([v])=>v!=='credito').map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select><button class="btn">Registrar devolução integral</button></form>${btn('resolveAdvance:credit','Registrar crédito ao cliente','outline')}</div></div>`;}
function slotShareDialog(){
 const o=shareSlot;if(!o)return '';
 const pretty=dateLabel(o.date);
 return `<div class="modalbox" role="dialog" aria-modal="true"><div class="modalhead"><h2>Compartilhar horário</h2>${btn('closeModal','×','outline mini')}</div>
 <p class="sub">${safe(pretty)} · ${o.start} às ${o.end}</p><div class="agenda-share-demo"><b>Horário livre para você!</b><br>Tenho um intervalo disponível ${safe(pretty)}, a partir das ${o.start}. Você pode escolher um serviço que caiba nesse período.</div>
 <p class="little">O compartilhamento direto do horário ainda não está disponível. Você pode copiar uma mensagem para enviá-la ao cliente.</p>
 <div class="buttons">${btn('testSlot','Visualizar página do cliente')}${btn('copySlot','Copiar texto','outline')}</div>${notice?`<p class="little green">${safe(notice)}</p>`:''}</div>`;}
function simpleMessageDialog(){const validPhone=[10,11].includes(onlyDigits(modal.clientPhone||modal.financePhone).length);
 return `<div class="modalbox" role="dialog" aria-modal="true" aria-label="${safe(modal.title||'Avisar cliente')}"><div class="modalhead"><h2>${safe(modal.title||'Avisar cliente')}</h2>${btn('closeModal','×','outline mini')}</div><p class="sub">${safe(modal.info||"A alteração foi registrada. A mensagem não é enviada automaticamente pelo aplicativo.")}</p><label for="preparedMessage">Mensagem preparada</label><textarea id="preparedMessage" rows="6" style="width:100%;padding:12px;border:1px solid #d3dfd0;border-radius:10px">${safe(modal.message||'')}</textarea>${!validPhone&&modal.communication?'<p class="little">Cliente sem telefone válido. Atualize o cadastro ou copie a mensagem.</p>':''}<div class="buttons">${btn('copyPrepared','Copiar mensagem')}${validPhone?btn('openPreparedWhatsapp',modal.communication?'Abrir WhatsApp':'Enviar no WhatsApp','mini'):''}${btn('closeModal','Fechar','outline')}</div>${presenceControl()}${notice?`<p class="little green">${safe(notice)}</p>`:''}</div>`;
}
const clipboardWrite=(val)=>navigator.clipboard?.writeText?.(val)?.then(()=>{notice='Copiado.';render()}).catch(()=>{notice='Selecione e copie o texto manualmente.';render()});
function modalRender(){
 if(!modal)return '';
 const inner=['finish','receive','expense'].includes(modal.type)?quickPayment():modal.type==='actions'?quickActions():modal.type==='rebook'?quickRebook():['dueExpense','dueReceipt'].includes(modal.type)?quickDue():modal.type==='share'?shareModal():modal.type==='slotShare'?slotShareDialog():modal.type==='message'?simpleMessageDialog():modal.type==='completedCommunication'?completedCommunicationDialog():modal.type==='advance'?advanceDialog():modal.type==='clientHistory'?clientHistoryModal():modal.type==='clientCollect'?clientCollectModal():modal.type==='clientWhatsapp'?clientWhatsAppModal():'';
 return `<div class="modalback" data-act="closeModal"></div><div class="modalwrap">${inner}</div>`;
}

const validAppts=()=>db.appts.filter(a=>!['cancelled','rejected','missed','expired'].includes(a.status)&&!window.MR_BOOKING_DRAFT?.(a));
const apptEnds=a=>toMin(a.time)+a.dur;
const overdueAppointment=a=>a.status==='planned'&&!window.MR_BOOKING_DRAFT?.(a)&&(a.date<day()||(a.date===day()&&apptEnds(a)<=now().getHours()*60+now().getMinutes()));
const calc=()=>{const ap=validAppts(),done=ap.filter(a=>a.status==='done');return {done,received:add(ap,a=>amountPaid(a))+add(db.extras,x=>amountPaid(x)),realized:add(done,a=>a.price)+add(db.extras,x=>x.amount),due:add(done,a=>balance(a))+add(db.extras,x=>balance(x)),spent:add(db.expenses,e=>amountPaid(e)),expenseTotal:add(db.expenses,e=>e.amount),hours:add(ap.filter(a=>a.date===day()&&a.status!=='request'),a=>a.dur),requests:ap.filter(a=>a.status==='request')};};
const attention=()=>{
 const items=[],minutes=todayMinute();
 db.appts.filter(a=>a.status==='request').forEach(a=>{
  const urgent=a.date<day()||(a.date===day()&&toMin(a.time)<=minutes+120);
  items.push({type:'request',key:'q'+a.id,id:a.id,urgent,when:a.date+'T'+a.time,title:`Pedido de agendamento · ${a.client}`,detail:`${dateLabel(a.date)} às ${a.time} · ${a.service}`,group:'requests'});
 });
 db.appts.filter(overdueAppointment).forEach(a=>items.push({type:'incomplete',key:'a'+a.id,id:a.id,urgent:false,title:`${a.client} · ${a.service}`,detail:`${dateLabel(a.date)} às ${a.time} · Sem conclusão`,group:'incomplete'}));
 // Somente saldos ainda devidos entram nos Pontos de atenção. A origem financeira é única.
 db.appts.filter(a=>a.status==='done'&&balance(a)>0).forEach(a=>{
  if(a.dueDate&&a.dueDate<=day())items.push({type:'receive',key:'r'+a.id,id:a.id,urgent:false,title:`${a.client} · ${money(balance(a))}`,detail:a.dueDate<day()?`Venceu em ${dateLabel(a.dueDate)}`:'Vence hoje',group:'receipts'});
  else if(!a.dueDate)items.push({type:'undated',key:'ud'+a.id,id:a.id,urgent:false,title:`${a.client} · ${money(balance(a))}`,detail:'Atendimento concluído sem data combinada para receber',group:'undated'});
 });
 // Venda rápida a receber já existe no Financeiro: não criar dívida nova na Visão.
 db.extras.filter(e=>balance(e)>0&&e.dueDate&&e.dueDate<=day()).forEach(e=>items.push({type:'sale',key:'s'+e.id,id:e.id,urgent:false,title:`${e.label} · ${money(balance(e))}`,detail:e.dueDate<day()?`Venceu em ${dateLabel(e.dueDate)}`:'Vence hoje',group:'receipts'}));
 // Considerar o prazo combinado, não o vencimento original se a despesa foi reagendada.
 db.expenses.filter(e=>balance(e)>0&&(e.plannedDate||e.dueDate)&&(e.plannedDate||e.dueDate)<=day()).forEach(e=>{
  const due=e.plannedDate||e.dueDate;
  items.push({type:'expense',key:'e'+e.id,id:e.id,urgent:false,title:`${e.label} · ${money(balance(e))}`,detail:due<day()?`Venceu em ${dateLabel(due)}`:'Vence hoje',group:'expenses'});
 });
 db.appts.filter(a=>['cancelled','missed'].includes(a.status)&&amountPaid(a)>0&&!db.advanceResolutions[a.id]).forEach(a=>items.push({type:'advance',key:'ad'+a.id,id:a.id,urgent:false,title:`${a.client} · ${money(amountPaid(a))}`,detail:'Adiantamento a resolver após '+(a.status==='missed'?'falta':'cancelamento'),group:'advances'}));

 db.proposals.filter(p=>p.status==='pending').forEach(p=>{
  const a=db.appts.find(z=>String(z.id)===String(p.apptId)&&z.status==='planned');
  if(!a)return;
  items.push({type:'proposal',key:'rp'+p.id,id:a.id,urgent:false,
   title:(proposalSlotIssue(a,p)?'Reagendamento precisa de novo horário · ':'Reagendamento aguardando cliente · ')+a.client,
   unavailable:!!proposalSlotIssue(a,p),
   detail:proposalSlotIssue(a,p)?proposalIssueText(proposalSlotIssue(a,p)):'Atual: '+dateLabel(a.date)+' às '+a.time+' · Proposto: '+dateLabel(p.date)+' às '+p.time,
   group:'proposals'});
 });
 return items.sort((a,b)=>Number(b.urgent)-Number(a.urgent)||String(a.when||'9999').localeCompare(String(b.when||'9999')));
};
const btn=(act,label,kind='alt')=>`<button type="button" class="btn ${kind}" data-act="${act}">${label}</button>`;
const receiptDueChoice=(field,execution)=>{
 const due=receiptDueIn30Days(execution);
 return due?btn('useReceiptDue:'+field+'|'+due,'Usar prazo de 30 dias corridos','outline mini'):'';
};
const heading=(t,d)=>`<h2>${t}</h2><p class="sub">${d}</p>`;
const metric=(label,value,detail='')=>`<div class="metric"><small>${label}</small><b>${value}</b>${detail?`<em>${detail}</em>`:''}</div>`;
const heroMetric=(label,value,detail='',tone='metric-vendas')=>`<div class="metric metric-hero ${tone}"><small>${label}</small><b>${value}</b>${detail?`<em>${detail}</em>`:''}</div>`;
function row(a){const st=a.status==='request'?'Pedido do cliente':a.status==='planned'?'Agendado':a.status==='missed'?'Não realizado':isPaid(a)?'Recebido':amountPaid(a)>0?'Parcialmente recebido':'A receber';return `<div class="entry"><span class="time">${safe(a.time)}</span><span class="avatar">${safe(a.client[0]?.toUpperCase()||'?')}</span><div class="detail"><b>${safe(a.client)}</b><small>${safe(a.service)} · ${a.dur} min · ${st}</small></div><span class="value">${money(a.price)}</span><div class="actions">${a.status==='request'?btn('approve:'+a.id,'Confirmar','mini')+btn('reject:'+a.id,'Recusar','outline mini'):a.status==='planned'?btn('openFinish:'+a.id,'Finalizar','mini')+(overdueAppointment(a)?btn('missed:'+a.id,'Não realizado','outline mini'):''):a.status==='done'&&balance(a)>0?btn('openReceive:'+a.id,'Receber','mini'):''}</div></div>`}

// A Visão oferece trabalho imediato, não indicadores financeiros agregados.
const urgentAttention=()=>attention().filter(a=>a.urgent);
const attentionGroups=[['requests','Solicitações aguardando'],['proposals','Reagendamentos aguardando cliente'],['incomplete','Atendimentos sem conclusão'],['receipts','Recebimentos vencidos ou para hoje'],['undated','Recebimentos sem data combinada'],['expenses','Contas vencidas ou para hoje'],['advances','Adiantamentos a resolver']];
function noticeButtons(x){if(x.type==='request')return btn('approve:'+x.id,'Confirmar','mini')+btn('reject:'+x.id,'Recusar','outline mini');
 if(x.type==='proposal')return btn('proposalChat:'+x.id,'Ver resposta no WhatsApp','outline mini')+btn('openRebook:'+x.id,x.unavailable?'Reagendar novamente':'Resolver proposta','mini');
 if(x.type==='incomplete')return btn('openFinish:'+x.id,'Finalizar','mini')+btn('openActions:'+x.id,'Outras ações','outline mini');
 if(x.type==='receive')return btn('openReceive:'+x.id,'Registrar recebimento','mini')+btn('openDueReceipt:'+x.id,'Reagendar','outline mini');
 if(x.type==='undated')return btn('openReceive:'+x.id,'Receber','mini')+btn('openDueReceipt:'+x.id,'Definir data','outline mini');
 if(x.type==='sale')return btn('attentionMoney:extra|'+x.id,'Resolver no Financeiro','mini');
 if(x.type==='advance')return btn('openAdvance:'+x.id,'Resolver adiantamento','mini');
 // Despesas recorrentes usam identificadores textuais; abrir o registro original no Financeiro.
 if(String(x.id).startsWith('rec-'))return btn('attentionMoney:expense|'+x.id,'Resolver no Financeiro','mini');
 return btn('openExpense:'+x.id,'Registrar pagamento','mini')+btn('openDueExpense:'+x.id,'Reagendar','outline mini');}
function urgentBanner(){const urgent=urgentAttention();if(!urgent.length)return '';const x=urgent[0];return `<div class="urgentstrip"><div class="urgenttext"><b>Agendamento precisa de decisão</b><small>${safe(x.detail)}${urgent.length>1?' · e mais '+(urgent.length-1)+' pedido(s) imediato(s)':''}</small></div><div class="quickinline">${noticeButtons(x)}${urgent.length>1?btn('nav:agenda','Ver demais pedidos','outline mini'):''}</div></div>`;}
function currentCard(){const nowMinute=todayMinute(),all=validAppts().filter(a=>a.date===day()&&a.status==='planned'),current=all.filter(a=>toMin(a.time)<=nowMinute&&apptEnds(a)>nowMinute).sort((a,b)=>toMin(a.time)-toMin(b.time));
 if(!current.length){return `<div class="panel current-card"><div class="topline"><h3>Agora</h3><span class="quietbadge">Sem atendimento neste horário</span></div><p class="little">${nextTodayText()}</p></div>`;}
 return `<div class="panel current-card"><div class="topline"><h3>Atendimento do horário atual</h3><span class="quietbadge">${current.length>1?current.length+' horários':'Horário atual'}</span></div>${current.map(a=>`<div class="current-touch" tabindex="0" role="button" aria-label="Ações do atendimento de ${safe(a.client)}" data-act="openActions:${a.id}"><div class="entry"><span class="avatar">${safe(a.client[0]?.toUpperCase()||'?')}</span><div class="detail"><b>${safe(a.client)}</b><small>${safe(a.service)} · ${safe(a.time)}–${hhmm(apptEnds(a))} · ${money(a.price)}</small><small>Toque no cartão para mais ações  ›</small></div></div></div><div class="buttons">${btn('openFinish:'+a.id,'Finalizar atendimento','main-action')}</div>`).join('')}</div>`;}
function nextTodayText(){const next=validAppts().filter(a=>a.date===day()&&a.status==='planned'&&toMin(a.time)>todayMinute()).sort((a,b)=>a.time.localeCompare(b.time))[0];return next?`Próximo compromisso: ${safe(next.client)} às ${safe(next.time)}.`:'Não há atendimento marcado para o restante do dia.';}
function upcomingCard(){const min=todayMinute(),list=validAppts().filter(a=>a.date===day()&&a.status==='planned'&&toMin(a.time)>min&&toMin(a.time)<=min+120).sort((a,b)=>a.time.localeCompare(b.time));
 return `<div class="panel"><div class="topline"><h3>Próximas 2 horas</h3>${btn('nav:agenda','Ver agenda completa','outline mini')}</div>${list.length?list.map(a=>`<div class="mr-upcoming-item"><div class="entry"><span class="time">${safe(a.time)}</span><span class="avatar">${safe(a.client[0]?.toUpperCase()||'?')}</span><div class="detail"><b>${safe(a.client)}</b><small>${safe(a.service)} · ${a.dur} min</small><small>Presença: ${safe(presenceLabel(a))}</small></div>${btn('openActions:'+a.id,'Ações','outline mini')}</div><div class="buttons">${btn('preparePresence:'+a.id,presenceState(a)==='confirmed'?'Consultar confirmação':'Solicitar confirmação',requestPresenceSuggested(a)?'mini':'outline mini')}</div></div>`).join(''):`<p class="little">Não há agendamentos começando nas próximas duas horas. ${nextTodayText()}</p>`}</div>`;
}
function attentionPanel(){const groups=attentionGroups.map(([code,label])=>({code,label,items:attention().filter(x=>!x.urgent&&x.group===code)})).filter(g=>g.items.length),total=attention().length;
 return `<div class="panel attention" id="visaoAttention"><div class="topline"><h3>Pontos de atenção ${total?`<span class="count">${total}</span>`:''}</h3></div>${!total?`<div class="notice"><b>Tudo em dia</b><span>As situações que exigirem sua ação aparecerão aqui.</span></div>`:''}${urgentAttention().length?`<p class="little">${urgentAttention().length} solicitação(ões) imediata(s) destacada(s) acima.</p>`:''}${groups.map(g=>`<div class="groupitem"><button class="groupbutton" data-act="group:${g.code}" aria-expanded="${expandedGroup===g.code?'true':'false'}"><span><b>${safe(g.label)}</b><small>${g.items.length} situação(ões) para resolver</small></span><span aria-hidden="true">${expandedGroup===g.code?'▴':'▾'}</span></button>${expandedGroup===g.code?`<div class="groupdetails">${g.items.map(x=>`<div class="alertitem"><span class="alertdot ${x.type==='receive'||x.type==='expense'||x.type==='sale'?'overdue':'today'}"></span><div class="alertbody"><b>${safe(x.title)}</b><small>${safe(x.detail)}</small><div class="buttons">${noticeButtons(x)}</div></div></div>`).join('')}</div>`:''}</div>`).join('')}</div>`;}
function findOpportunity(){
 // Offer only a real, unobstructed slot for a visible, active service.
 const services=db.services.filter(publicServiceVisible);
 const gaps=openGaps(day());
 for(const gap of gaps){
  for(const svc of services){
   const win=serviceWindow(day(),svc);if(!win||!(Number(svc.dur)>0))continue;
   const start=Math.ceil(Math.max(gap.start,win.start)/15)*15;
   const end=Math.min(gap.end,win.end);
   if(start+svc.dur<=end)return {start:hhmm(start),end:hhmm(end)};
  }
 }
 return null;
}
function opportunities(){const o=findOpportunity();if(!o)return '';return `<div class="panel"><h3>Oportunidade na agenda</h3><p class="sub">Você tem um horário livre hoje, das <b>${o.start} às ${o.end}</b>, compatível com os serviços disponíveis.</p>${btn('openShare','Divulgar horário','outline')}</div>`;}
// Lembrete administrativo independente da disponibilidade dos serviços.
function closingReminder(){const ready=todayMinute()>=toMin(db.settings.closing||'18:00'),pending=attention().length;
 if(!ready)return '';
 return `<div class="visao-closing-hint" role="status"><b>Seu lembrete de pendências</b><span>${pending?`Confira os ${pending} Pontos de atenção abaixo e resolva o que ficou pendente.`:'Não há pendências do dia para resolver. Tudo em dia!'}</span></div>`;}
function visao(){const afterClosing=todayMinute()>=toMin(db.settings.closing||'18:00');
 const testFlag='';
 return heading('Seu dia de trabalho','Atenda seus clientes e resolva o que precisa de ação.')+testFlag+urgentBanner()+closingReminder()+(afterClosing?attentionPanel()+currentCard()+upcomingCard():currentCard()+upcomingCard()+attentionPanel())+opportunities();}

const dayObj=d=>new Date(d+'T12:00:00');
const offsetDay=(d,n)=>{const x=dayObj(d);x.setDate(x.getDate()+n);return iso(x)};
const weekBeginning=d=>{const x=dayObj(d),wd=x.getDay();x.setDate(x.getDate()-(wd===0?6:wd-1));return iso(x)};
const dateShort=d=>dayObj(d).toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'});
const intervalOverlap=(a,b,c,d)=>a<d&&c<b;
const validServiceDuration=dur=>Number.isInteger(dur)&&dur>=15&&dur<=240&&dur%15===0;
const publicServiceVisible=s=>!!s&&!s.archived&&s.online&&validServiceDuration(Number(s.dur));
const bookableService=s=>!!s&&!s.archived;
const serviceWindow=(d,service)=>{
 if(!bookableService(service))return null;
 const row=service.availability?.days?.[dayObj(d).getDay()];
 if(!row||!/^\d{2}:\d{2}$/.test(row.start)||!/^\d{2}:\d{2}$/.test(row.end))return null;
 const start=toMin(row.start),end=toMin(row.end);
 return end>start?{start,end}:null;
};
// Union of service ranges: no business-wide hours, no second availability gate.
const serviceWindowsFor=d=>{
 const windows=db.services.filter(bookableService).map(s=>serviceWindow(d,s)).filter(Boolean).sort((a,b)=>a.start-b.start);
 const merged=[];
 for(const w of windows){const last=merged[merged.length-1];if(last&&w.start<=last.end)last.end=Math.max(last.end,w.end);else merged.push({...w});}
 return merged;
};
const scheduleFor=d=>{const w=serviceWindowsFor(d);return w.length?{start:w[0].start,end:w[w.length-1].end}:null;};
const allowsServiceTime=(d,service,start,end)=>{
 const slot=serviceWindow(d,service);
 return !!slot&&start>=slot.start&&end<=slot.end;
};
const fitsAnyService=(d,gap,visibleOnly=false)=>db.services.some(s=>{
 if(!(visibleOnly?publicServiceVisible(s):bookableService(s))||!(Number(s.dur)>0))return false;
 const win=serviceWindow(d,s);if(!win)return false;
 const start=Math.ceil(Math.max(gap.start,win.start)/15)*15;
 return start+s.dur<=Math.min(gap.end,win.end);
});
const materialAfterService=a=>a.status==='done'?Number(a.materialCost)||0:0;
const servicesWithHistory=id=>db.appts.filter(a=>a.serviceId===id||(!a.serviceId&&a.service===db.services.find(s=>s.id===id)?.name));
const occupied=(d,exclude=null)=>[
 ...db.appts.filter(a=>a.date===d&&window.MR_CORE.blocksAppointment(a)&&a.id!==exclude).map(a=>({start:toMin(a.time),end:toMin(a.time)+a.dur,ref:a,kind:'appointment'})),
 ...db.blocks.filter(b=>b.date===d).map(b=>({start:toMin(b.start),end:toMin(b.end),ref:b,kind:'block'})),
].sort((a,b)=>a.start-b.start);
const conflicts=(d,start,end,exclude=null)=>occupied(d,exclude).some(b=>intervalOverlap(start,end,b.start,b.end));
function openGaps(d){
 const min=d===day()?Math.ceil(todayMinute()/15)*15:0;
 const busy=occupied(d);const result=[];
 for(const w of serviceWindowsFor(d)){
  let cursor=Math.max(w.start,min);if(cursor>=w.end)continue;
  for(const b of busy){
   if(b.end<=cursor||b.start>=w.end)continue;
   if(b.start>cursor)result.push({start:cursor,end:Math.min(b.start,w.end)});
   cursor=Math.max(cursor,b.end);if(cursor>=w.end)break;
  }
  if(cursor<w.end)result.push({start:cursor,end:w.end});
 }
 return result.filter(x=>x.end-x.start>=15);
}
function expireRequests(){const current=day()+'T'+hhmm(todayMinute());let changed=false;for(const a of db.appts){if(a.status==='request'&&a.date+'T'+a.time<=current){a.status='expired';changed=true;}}
 if(changed)persist();}
const shortWeek=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
function rangeList(d){
 const min=d===day()?todayMinute():0;
 return occupied(d).filter(x=>x.end>min&&x.end>x.start&&
   (x.kind!=='appointment'||x.ref.status!=='done'));
}
function calendarDay(d){const s=scheduleFor(d),appts=db.appts.filter(a=>a.date===d&&window.MR_CORE.blocksAppointment(a)&&(a.status!=='done'||d>=day())),b=db.blocks.filter(x=>x.date===d),full=!s||b.some(x=>x.kind==='day');
 const load=appts.reduce((a,x)=>a+x.dur,0)+b.reduce((a,x)=>a+(x.kind==='day'?0:Math.max(0,toMin(x.end)-toMin(x.start))),0);
 const capacity=serviceWindowsFor(d).reduce((n,w)=>n+w.end-w.start,0);
 return {count:appts.filter(a=>a.status!=='done').length,available:full?0:openGaps(d).filter(r=>fitsAnyService(d,r)).length,full,heavy:!!s&&capacity>0&&load/capacity>=.58};}
function renderDayTimeline(){
 const items=rangeList(selectedDate);
 if(!items.length)return '<div class="panel"><p class="little">Nenhum atendimento, almoço ou bloqueio para mostrar neste dia.</p></div>';
 return '<div class="panel"><h3>Horários do dia</h3>'+items.map(it=>{
 const start=hhmm(it.start),end=hhmm(it.end),time='<span class="agenda-clock">'+start+'</span>';
 if(it.kind==='block')return '<div class="agenda-line">'+time+'<div class="agenda-slot '+(it.ref.kind==='lunch'?'lunch':'blocked')+'"><b>'+(it.ref.kind==='lunch'?'Almoço reservado':'Horário bloqueado')+'</b><small>'+start+'–'+end+' · '+safe(it.ref.reason||'Indisponível')+'</small><div class="buttons">'+btn('removeBlock:'+it.ref.id,'Liberar horário','outline mini')+'</div></div></div>';
 const a=it.ref,draft=window.MR_BOOKING_DRAFT(a);
 if(draft)return '<div class="agenda-line">'+time+'<div class="agenda-slot pending"><b>'+safe(a.client)+' — '+safe(a.service)+'</b><small>'+start+'–'+end+' · '+draft+'</small></div></div>';
 return '<div class="agenda-line">'+time+'<div class="agenda-slot '+(pendingProposalFor(a.id)?'pending mr-proposal-card':a.status==='request'?'pending':'busy')+'"><b>'+safe(a.client)+' — '+safe(a.service)+'</b><small>'+start+'–'+end+' · '+(a.status==='request'?'Aguardando confirmação':pendingProposalFor(a.id)?(proposalSlotIssue(a,pendingProposalFor(a.id))?'Novo horário indisponível':'Aguardando resposta do cliente'):'Confirmado')+'</small>'+(canRequestPresence(a)?'<small>Presença: '+safe(presenceLabel(a))+'</small>':'')+'<div class="buttons">'+(a.status==='request'?btn('approve:'+a.id,'Confirmar','mini')+btn('reject:'+a.id,'Recusar','outline mini'):(pendingProposalFor(a.id)?btn('proposalChat:'+a.id,'Ver resposta no WhatsApp','outline mini')+btn('openRebook:'+a.id,proposalSlotIssue(a,pendingProposalFor(a.id))?'Reagendar novamente':'Resolver proposta','mini'):btn('openActions:'+a.id,'Ações do atendimento','outline mini')+(canRequestPresence(a)?btn('preparePresence:'+a.id,'Solicitar confirmação','outline mini'):'')))+'</div></div></div>';
 }).join('')+'</div>';
}
function agendaDaily(){const pending=db.appts.filter(a=>a.status==='request');const lunch=db.blocks.find(b=>b.date===selectedDate&&b.kind==='lunch');const current=selectedDate===day();
 return (pending.length?'<button class="agenda-request" data-act="toggleRequests"><span>◉</span><span><b>'+pending.length+' solicitação(ões) aguardando</b><br>Toque para confirmar ou recusar</span><span>›</span></button>':'')+
 (form==='requests'?'<div class="panel"><h3>Pedidos aguardando</h3>'+pending.map(a=>row(a)).join('')+'</div>':'')+
 '<div class="agenda-quick">'+btn('newappt','+ Novo agendamento','')+btn('newblock','▣ Bloquear horário','outline')+'</div>'+
 '<div class="agenda-lunch"><span style="font-size:20px">☕</span><div class="text"><b>'+(lunch?'Almoço reservado: '+lunch.start+'–'+lunch.end:'Reservar almoço')+'</b><small>'+(lunch?'Você pode alterar ou liberar esta pausa.':'Veja intervalos disponíveis de hoje.')+'</small></div>'+btn('lunch',''+(lunch?'Alterar':'Escolher'),'outline mini')+'</div>'+
 (form==='appt'?newBookingForm():'')+(form==='block'?blockForm():'')+(form==='lunch'?lunchOptions():'')+
 (current?`<p class="little">Horário do celular: ${hhmm(todayMinute())}. A agenda mostra os horários a partir de agora.</p>`:'')+renderDayTimeline();
}
function newBookingForm(){const defaultTime=newApptTime||'14:00';return `<form id="frmAppt" class="form agenda-form"><div class="topline"><h3>Novo agendamento</h3>${btn('cancel','× Fechar','outline mini')}</div>
 ${appointmentClientId?`<div class="notice"><b>Cliente vinculado ao agendamento</b><span>Cliente selecionado. O horário seguirá as regras normais da Agenda.</span></div>`:''}<input type="hidden" name="clientId" value="${appointmentClientId??''}"><div class="fields"><div class="field wide"><label for="appt-client">Cliente</label><input id="appt-client" name="client" required ${appointmentClientId?'readonly':''} placeholder="Nome do cliente" value="${safe(newApptClient)}" maxlength="60"></div>
 <div class="field wide"><label for="appt-phone">WhatsApp</label><input id="appt-phone" name="phone" inputmode="tel" ${appointmentClientId?'readonly':''} placeholder="(31) 99999-9999" value="${safe(newApptPhone)}"></div>
 <div class="field"><label for="appt-date">Dia</label><input id="appt-date" type="date" name="date" value="${selectedDate}" required></div><div class="field"><label for="appt-time">Horário</label><input id="appt-time" type="time" name="time" value="${safe(defaultTime)}" step="900" required></div>
 <div class="field wide"><label for="appt-service">Serviço</label><select id="appt-service" name="service">${db.services.filter(bookableService).map(s=>`<option value="${s.id}" ${newApptService==s.id?'selected':''}>${safe(s.name)} · ${s.dur} min · ${money(s.price)}</option>`).join('')}</select></div></div>
 <div class="agenda-help">A duração será a cadastrada no serviço. Se estiver fora dos horários permitidos para este serviço, autorize uma exceção sem mudar sua disponibilidade.</div>
 <label class="checkline"><input type="checkbox" name="exception" ${newApptException?'checked':''}> Permitir agendamento excepcional</label>
 ${warning?`<p class="error">${safe(warning)}</p>`:''}${bookingIdentityMismatch?`<div class="identity-warning"><p>Se for um cliente já cadastrado, selecione o cadastro:</p><div class="buttons">${db.clients.filter(c=>onlyDigits(c.phone)===newApptPhone).map(c=>btn('linkBookingClient:'+c.id,'Vincular '+safe(c.name),'outline mini')).join('')}</div><label><input type="checkbox" name="allowShared"> Confirmo que o telefone é de outra pessoa ou é compartilhado.</label></div>`:''}<div class="buttons"><button class="btn" type="submit">${newApptException?'Agendar assim mesmo':'Salvar agendamento'}</button></div></form>`;}
function blockForm(){return `<form id="frmBlock" class="form agenda-form"><div class="topline"><h3>Bloquear horário</h3>${btn('cancel','× Fechar','outline mini')}</div>
 <div class="fields"><div class="field wide"><label>Data</label><input name="date" type="date" value="${selectedDate}" required></div><div class="field"><label>Início</label><input name="start" type="time" value="13:00"></div><div class="field"><label>Fim</label><input name="end" type="time" value="14:00"></div><div class="field wide"><label>Motivo (opcional, não visível para clientes)</label><input name="reason" placeholder="Ex.: Compromisso pessoal"></div></div>
 <label class="checkline"><input type="checkbox" name="allDay"> Bloquear o dia inteiro</label>
 ${warning?`<p class="error">${safe(warning)}</p>`:''}<div class="buttons"><button class="btn">Bloquear período</button></div></form>`;}
function lunchOptions(){const lunch=db.blocks.find(b=>b.date===selectedDate&&b.kind==='lunch');const options=openGaps(selectedDate).flatMap(r=>{
 const lo=Math.max(r.start,11*60),hi=Math.min(r.end,16*60);let out=[];for(let m=Math.ceil(lo/15)*15;m+60<=hi;m+=30)out.push(m);return out;
 }).slice(0,6);return '<div class="panel"><div class="topline"><h3>Reservar almoço</h3>'+btn('cancel','Fechar','outline mini')+'</div>'+
 (lunch?'<p class="little">Pausa atual: '+lunch.start+'–'+lunch.end+'. Você pode liberar e escolher outro horário.</p>'+btn('removeBlock:'+lunch.id,'Liberar almoço','outline mini'):'<p class="little">Escolha um intervalo livre de 1 hora. A pausa vale somente para este dia.</p>')+
 (options.length?options.map(m=>'<div class="split"><span>'+hhmm(m)+'–'+hhmm(m+60)+'</span>'+btn('reserveLunch:'+hhmm(m),'Reservar','mini')+'</div>').join(''):'<p class="little">Não há intervalo livre de uma hora entre 11h e 16h.</p>')+'</div>';}
function agendaWeekly(){const start=weekBeginning(selectedDate),arr=Array.from({length:7},(_,i)=>offsetDay(start,i));return '<div class="panel"><h3>Resumo da semana</h3><p class="little">Toque em um dia para ver seus horários.</p>'+arr.map(d=>{
 const x=calendarDay(d);return '<button class="agenda-weekrow" data-act="goDay:'+d+'"><span class="dayname"><strong>'+shortWeek[dayObj(d).getDay()]+'</strong><small>'+dayObj(d).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'})+'</small></span><span class="grow"><strong>'+x.count+' atendimento(s)</strong><small>'+(x.full?'Indisponível / bloqueado':x.available+' intervalo(s) livre(s)')+'</small></span><span>›</span></button>';
 }).join('')+'</div>';}
function agendaMonthly(){const first=agendaMonth+'-01',n=dayObj(first),wd=n.getDay(),last=new Date(n.getFullYear(),n.getMonth()+1,0).getDate();const cells=[];for(let i=0;i<wd;i++)cells.push('<button type="button" disabled aria-hidden="true"></button>');
 for(let i=1;i<=last;i++){const d=agendaMonth+'-'+String(i).padStart(2,'0'),x=calendarDay(d),cl=d===day()?'today':'';const dot=x.full?'<span class="dot grey"></span>':x.count?'<span class="dot '+(x.heavy?'orange':'')+'"></span>':'';
 cells.push('<button class="'+cl+'" data-act="goDay:'+d+'"><span>'+i+'</span>'+dot+'</button>');}
 return '<div class="panel"><div class="agenda-month-head">'+['D','S','T','Q','Q','S','S'].map(d=>'<span>'+d+'</span>').join('')+'</div><div class="agenda-month-grid">'+cells.join('')+'</div><div class="agenda-legend"><span><i class="dot"></i> Com agendamentos</span><span><i class="dot orange"></i> Muito ocupado</span><span><i class="dot grey"></i> Indisponível</span><span>Sem ponto: sem agendamento</span></div><p class="little">Toque em qualquer dia para abrir sua agenda detalhada.</p></div>';}
function agenda(){expireRequests();return `<div class="agenda-title"><div><h2>Agenda</h2><p class="little">Seu tempo, organizado.</p></div>${btn('linkinfo','↗ Compartilhar agenda','outline mini')}</div>`+
 `<div class="agenda-mode">${[['dia','Dia'],['semana','Semana'],['mes','Mês']].map(([k,t])=>`<button class="${agendaMode===k?'on':''}" data-act="agMode:${k}">${t}</button>`).join('')}</div>`+
 `<div class="agenda-date">${btn('agPrev','‹','outline mini')}<div><b>${agendaMode==='dia'?safe(dateShort(selectedDate)):agendaMode==='semana'?'Semana de '+dayObj(weekBeginning(selectedDate)).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'}):dayObj(agendaMonth+'-01').toLocaleDateString('pt-BR',{month:'long',year:'numeric'})}</b><small>${btn('agToday','Hoje','outline mini')}</small></div>${btn('agNext','›','outline mini')}</div>`+
 (agendaMode==='dia'?agendaDaily():agendaMode==='semana'?agendaWeekly():agendaMonthly())+
 '';
}

// Modelo único: identidade via clientId; telefone e nome são pistas, não chaves únicas.
const onlyDigits=v=>String(v||'').replace(/\D/g,'');
const sameName=(a,b)=>String(a||'').trim().toLocaleLowerCase('pt-BR')===String(b||'').trim().toLocaleLowerCase('pt-BR');
const clientById=cid=>db.clients.find(c=>String(c.id)===String(cid));
const clientForAppt=a=>clientById(a.clientId)||null;
const apptsFor=cid=>db.appts.filter(a=>String(a.clientId)===String(cid));
const completedFor=cid=>apptsFor(cid).filter(a=>a.status==='done');
const owedFor=cid=>completedFor(cid).filter(a=>balance(a)>0.005);
const owedAmount=cid=>add(owedFor(cid),a=>balance(a));
const overdueFor=cid=>owedFor(cid).filter(a=>a.dueDate&&a.dueDate<day());
const overdueAmount=cid=>add(overdueFor(cid),a=>balance(a));
const formatPhone=p=>{const n=onlyDigits(p);if(n.length===11)return `(${n.slice(0,2)}) ${n.slice(2,7)}-${n.slice(7)}`;if(n.length===10)return `(${n.slice(0,2)}) ${n.slice(2,6)}-${n.slice(6)}`;return n||'Telefone não informado';};
// Existing identity is reused only for an exact name+phone match; no silent merging.
function ensureClientRef(name,phone,explicitId=null){
 const existing=explicitId?clientById(explicitId):db.clients.find(c=>sameName(c.name,name)&&onlyDigits(c.phone)===onlyDigits(phone));
 if(existing)return existing;
 const created={id:id(),name:name.trim(),phone:onlyDigits(phone)};db.clients.push(created);return created;
}
const clientColorStatus=a=>a.status==='done'?'Concluído':a.status==='cancelled'?'Cancelado':a.status==='missed'?'Falta registrada':a.status==='rejected'?'Solicitação recusada':a.status==='expired'?'Solicitação expirada':a.status==='planned'?'Sem conclusão':'Não confirmado';
function clientForm(){
 const editingClient=form==='editClient'?clientById(selectedClientId):null;
 const name=clientDraft.name??editingClient?.name??'',phone=clientDraft.phone??editingClient?.phone??'';
 return `<form id="frmClient" class="form" novalidate><div class="topline"><h3>${editingClient?'Editar cliente':'Novo cliente'}</h3>${btn('cancelClientForm','× Fechar','outline mini')}</div><div class="fields"><div class="field wide"><label for="clname">Nome</label><input id="clname" name="name" maxlength="70" required value="${safe(name)}" placeholder="Nome do cliente" autocomplete="off"></div><div class="field wide"><label for="clphone">Telefone / WhatsApp</label><input id="clphone" name="phone" inputmode="tel" value="${safe(phone)}" placeholder="(31) 99999-9999" autocomplete="off"></div></div>${warning?`<div class="identity-warning" role="alert"><b>Confira este cadastro</b><p>${safe(warning)}</p><label><input type="checkbox" name="allowShared" ${clientDraft.allowShared?'checked':''}> Confirmo que é outra pessoa ou que este telefone é compartilhado.</label></div>`:''}<p class="little">O telefone pode ser compartilhado; o histórico de cada pessoa continua separado.</p><div class="buttons"><button type="submit" class="btn">${editingClient?'Salvar alterações':'Salvar cliente'}</button>${btn('cancelClientForm','Cancelar','outline')}</div></form>`;
}
function clientes(){
 const query=clientSearch.trim().toLocaleLowerCase('pt-BR'),num=onlyDigits(query);
 const list=[...db.clients].sort((a,b)=>a.name.localeCompare(b.name,'pt-BR',{sensitivity:'base'})).filter(c=>!query||c.name.toLocaleLowerCase('pt-BR').includes(query)||(num.length>0&&onlyDigits(c.phone).includes(num)));
 return `<div class="cl-head"><div><h2>Clientes</h2><p class="little">Encontre cada pessoa e acompanhe o histórico.</p></div>${btn('newclient','+ Novo cliente','mini')}</div>`+
 `<div class="cl-search"><label for="searchclient">Buscar cliente</label><div class="cl-searchbox"><span aria-hidden="true">⌕</span><input id="searchclient" type="search" placeholder="Nome ou telefone" value="${safe(clientSearch)}" autocomplete="off"></div></div>`+
 ((form==='client'||form==='editClient')?clientForm():'')+
 `<div class="panel cl-list"><h3>Clientes cadastrados <span class="cl-total">${list.length}</span></h3>${list.map(c=>`<button class="cl-row" type="button" data-act="customer:${c.id}"><span class="cl-avatar">${safe(c.name[0]?.toUpperCase()||'?')}</span><span class="cl-rowtext"><b>${safe(c.name)}</b><small>${safe(formatPhone(c.phone))}</small>${overdueAmount(c.id)>0?'<small class="cl-overdue">● Pagamento em atraso</small>':''}</span><span class="cl-chevron" aria-hidden="true">›</span></button>`).join('')||'<div class="cl-empty">Nenhum cliente encontrado. Confira a busca ou cadastre uma nova pessoa.</div>'}</div>`+
 '';
}
function customer(){
 const c=clientById(selectedClientId);if(!c)return heading('Cliente não encontrado','Volte à lista para escolher outro cadastro.')+btn('nav:clientes','Voltar');
 const history=apptsFor(c.id).filter(a=>a.date<day()||a.status==='done'||['cancelled','missed','expired','rejected'].includes(a.status)).sort((a,b)=>(b.date+'T'+b.time).localeCompare(a.date+'T'+a.time));
 const finished=completedFor(c.id), total=add(finished,a=>Number(a.price)||0), pending=owedAmount(c.id),late=overdueAmount(c.id);
 return `<div class="cl-head"><div><h2>${safe(c.name)}</h2><p class="little">${safe(formatPhone(c.phone))}</p></div>${btn('nav:clientes','← Voltar','outline mini')}</div>`+
 `<div class="cl-toolbar">${btn('editClient','Editar cliente','outline mini')}${btn('fromClientBook','+ Novo agendamento','mini')}${c.phone?btn('clientWhatsapp','Conversar no WhatsApp','outline mini'):''}</div>`+
 (form==='editClient'?clientForm():'')+
 (window.MR_CORE.creditBalance(c)>0?`<div class="cl-finance"><div class="cl-finance-info"><b>Crédito disponível: ${money(window.MR_CORE.creditBalance(c))}</b><small>Você pode usar esse saldo ao finalizar um atendimento deste cliente.</small></div></div>`:'')+
 `<div class="cl-metrics"><div class="cl-stat"><small>Atendimentos realizados</small><strong>${finished.length}</strong></div><div class="cl-stat emphasized"><small>Faturamento acumulado</small><strong>${money(total)}</strong></div></div>`+
 (pending>0?`<div class="cl-finance ${late>0?'late':''}"><div class="cl-finance-info"><b>${late>0?`${money(late)} em atraso`:`A receber: ${money(pending)}`}</b><small>${late>0?`Saldo total pendente: ${money(pending)}. Valor vencido destacado.`:'Saldo ainda em aberto, sem vencimentos atrasados.'}</small></div><div class="buttons">${btn('clientMoney:'+c.id,'Ver detalhes','outline mini')}${late>0&&c.phone?btn('clientCollect:'+c.id,'Cobrar pelo WhatsApp','mini'):''}</div></div>`:'')+
 `<div class="panel cl-history"><h3>Histórico anterior <span class="cl-total">${history.length}</span></h3><p class="little">Atendimentos encerrados e ocorrências passadas.</p>${history.map(a=>{const due=balance(a),receipt=window.MR_CORE.customerReceipts(a,day());const label=a.status==='done'?(due>0?`Realizado · ${money(due)} a receber do cliente`:receipt.pending>0?'Realizado · Repasse do cartão previsto':receipt.unknown>0?'Realizado · Repasse sem data':appliedCredit(a)>0?'Realizado · Quitado com crédito':'Realizado · Recebido'):clientColorStatus(a);return `<button type="button" class="cl-historyrow" data-act="clientHistory:${a.id}"><span class="cl-historyicon">${a.status==='done'?'✓':a.status==='cancelled'?'×':a.status==='missed'?'!':'·'}</span><span class="cl-rowtext"><b>${safe(dateLabel(a.date))} — ${safe(a.service)}</b><small>${safe(label)}</small></span><span class="cl-historyamount">${a.status==='done'?money(a.price):safe(clientColorStatus(a))}<span class="cl-chevron">›</span></span></button>`}).join('')||'<div class="cl-empty">Este cliente ainda não tem atendimentos anteriores.</div>'}</div>`;
}
function clientHistoryModal(){
 const a=db.appts.find(a=>a.id===modal?.id);if(!a)return '';
 const receipt=window.MR_CORE.customerReceipts(a,day()),due=a.status==='done'?balance(a):0;
 return `<div class="modalbox" role="dialog" aria-modal="true" aria-label="Detalhes do atendimento"><div class="modalhead"><h2>Detalhes do atendimento</h2>${btn('closeModal','×','outline mini')}</div><div class="cl-detail"><p><b>Cliente:</b> ${safe(a.client)}</p><p><b>Serviço:</b> ${safe(a.service)}</p><p><b>Quando:</b> ${dateLabel(a.date)} às ${safe(a.time)}</p><p><b>Situação:</b> ${safe(clientColorStatus(a))}</p>${a.status==='done'?`<p><b>Faturamento:</b> ${money(a.price)}</p><p><b>Recebido:</b> ${money(receipt.received)}</p>${receipt.pending>0?`<p><b>Repasse do cartão previsto:</b> ${money(receipt.pending)}</p>`:''}${receipt.unknown>0?`<p><b>Repasse sem data registrada:</b> ${money(receipt.unknown)}</p>`:''}${appliedCredit(a)>0?`<p><b>Crédito utilizado:</b> ${money(appliedCredit(a))}</p>`:''}<p><b>Em aberto:</b> ${money(due)}</p>${a.dueDate?`<p><b>Vencimento:</b> ${dateLabel(a.dueDate)}</p>`:''}${paymentsOf(a).length?`<p><b>Pagamentos:</b> ${paymentHistory(a)}</p>`:''}`:`<p>Este evento não gerou faturamento por serviço.</p>${db.advanceResolutions[a.id]?.type==='credit'?`<p><b>Adiantamento convertido em crédito:</b> ${money(db.advanceResolutions[a.id].amount)}</p>`:''}`}</div><div class="buttons">${a.status==='done'&&due>0?btn('historyMoney:'+a.id,'Ver em Dinheiro','mini'):''}${a.status==='done'?btn('prepareThanks:'+a.id,'Enviar agradecimento','outline mini'):''}${btn('closeModal','Fechar','outline')}</div></div>`;
}
function clientCollectModal(){
 const c=clientById(modal?.id);if(!c)return '';
 const overdue=overdueFor(c.id),sum=add(overdue,a=>balance(a));
 if(!overdue.length)return `<div class="modalbox"><h3>Nenhuma cobrança vencida</h3>${btn('closeModal','Fechar')}</div>`;
 const services=[...new Set(overdue.map(a=>a.service))].join(', ');
 const dates=[...new Set(overdue.map(a=>a.dueDate))].sort();
 const message=modal.message??`Olá, ${c.name.split(' ')[0]}! Tudo bem? Passando para lembrar, com carinho, que temos um valor de ${money(sum)} referente a ${services.toLowerCase()}, com vencimento em ${dates.map(dateLabel).join(', ')}. Quando puder, poderia me informar a previsão de pagamento? Obrigado!`;
 return `<div class="modalbox" role="dialog" aria-modal="true" aria-label="Preparar cobrança"><div class="modalhead"><h2>Mensagem de cobrança</h2>${btn('closeModal','×','outline mini')}</div><p class="little">${safe(c.name)} · ${money(sum)} vencidos. A mensagem pode ser editada; nada será enviado automaticamente.</p><label for="clCollectText">Mensagem para o WhatsApp</label><textarea id="clCollectText" rows="7" style="width:100%;padding:12px;border:1px solid #cdddca;border-radius:10px;font:inherit;resize:vertical">${safe(message)}</textarea><div class="buttons">${btn('copyClientCollect','Copiar mensagem','outline')}${btn('openClientWhatsapp','Abrir WhatsApp','mini')}</div><p class="little">Revise o número e o conteúdo antes de enviar a mensagem.</p></div>`;
}
function clientWhatsAppModal(){
 const c=clientById(modal?.id);if(!c)return '';
 return `<div class="modalbox" role="dialog" aria-modal="true" aria-label="WhatsApp do cliente"><div class="modalhead"><h2>Conversar pelo WhatsApp</h2>${btn('closeModal','×','outline mini')}</div><p>${safe(c.name)} · ${safe(formatPhone(c.phone))}</p><p class="little">Abriremos uma conversa. Nenhuma mensagem será enviada automaticamente.</p>${btn('openClientWhatsapp','Abrir WhatsApp','mini')}</div>`;
}
// Tela 4 — Serviços. Os módulos Visão, Agenda e Clientes mantêm os próprios layouts.
const wsShort=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
const activeServices=()=>db.services.filter(bookableService);

const publicPalettes=[['green','Verde MeuRitmo','#216746','#e7f2e9'],['pink','Rosa','#a34672','#f9e9f0'],['purple','Roxo','#7855a6','#f0eaf8'],['blue','Azul','#32699f','#e8f0fa'],['black','Preto','#252525','#eeeeee'],['terracotta','Terracota','#a65f46','#f7eae3'],['beige','Bege','#846747','#f5efe6'],['wine','Vinho','#80334c','#f7e7ec']];
function publicDescriptionField(name,label,value,help){
 const v=String(value||'').slice(0,300);
 return '<div class="field pub-description-field"><label for="'+name+'">'+label+'</label><textarea id="'+name+'" name="'+name+'" rows="5" maxlength="300" aria-describedby="'+name+'Help '+name+'Count" placeholder="Escreva aqui...">'+safe(v)+'</textarea><span class="pub-char-count" id="'+name+'Count">'+v.length+'/300 caracteres</span><p class="little" id="'+name+'Help">'+help+'</p></div>';
}
function publicThemePicker(d){
 const chosen=publicPalettes.find(([v])=>v===d.publicPalette)||publicPalettes[0];
 return '<fieldset class="pub-theme-field"><legend>Paleta de cores da página pública</legend><div class="pub-theme-grid">'+publicPalettes.map(([v,n,c])=>'<label class="pub-theme-option"><input type="radio" name="pubPalette" value="'+v+'" '+(chosen[0]===v?'checked':'')+'><span class="pub-swatch" style="--swatch:'+c+'" aria-hidden="true"></span><span>'+n+'</span></label>').join('')+'</div><p class="little">Prévia ilustrativa — a mudança afeta apenas a página do cliente.</p><div id="pubThemePreview" class="pub-theme-preview" style="--preview-accent:'+chosen[2]+';--preview-tint:'+chosen[3]+'"><div class="pub-preview-avatar" aria-hidden="true">M</div><strong id="pubPreviewBusiness">'+safe(d.business||'Seu negócio')+'</strong><div id="pubPreviewDescription">'+safe(d.publicDescription||'Sua descrição aparece aqui.')+'</div><div class="pub-preview-contact">Fale pelo WhatsApp</div><div class="pub-preview-service"><b>Seus serviços</b><span>Exemplo de serviço</span><span>Aprox. 45 min</span><strong>R$ 80,00</strong></div></div></fieldset>';
}
function refreshPublicTheme(form){
 const checked=form.querySelector('[name=pubPalette]:checked'),p=publicPalettes.find(([v])=>v===checked?.value)||publicPalettes[0],preview=form.querySelector('#pubThemePreview');
 if(!preview)return;preview.style.setProperty('--preview-accent',p[2]);preview.style.setProperty('--preview-tint',p[3]);
 form.querySelector('#pubPreviewBusiness').textContent=form.elements.business?.value.trim()||'Seu negócio';
 form.querySelector('#pubPreviewDescription').textContent=form.elements.pubBusinessDescription?.value.trim()||'Sua descrição aparece aqui.';
}

const publicImage=v=>window.MR_SECURITY.rasterDataURL(v)||'';
const categoryName=v=>String(v??'').trim().slice(0,70);
function publicCategories(){
 const result=[];for(const raw of [...(Array.isArray(db.settings.publicCategories)?db.settings.publicCategories:[]),...db.services.map(s=>s.publicCategory)]){
 const n=categoryName(raw);if(n&&!result.some(c=>c.toLocaleLowerCase('pt-BR')===n.toLocaleLowerCase('pt-BR')))result.push(n);
 }return result;
}
function categoryControls(){
 const cats=publicCategories();if(!cats.length||form==='service')return '';
 return '<div class="panel"><details><summary><b>Organizar categorias da página pública</b></summary><p class="little">Todas as categorias aparecem abertas. Use as setas para alterar a ordem.</p>'+cats.map((c,i)=>'<div class="buttons" style="align-items:center;flex-wrap:wrap"><b style="flex:1">'+safe(c)+'</b>'+(i>0?btn('pubCatUp:'+i,'↑','outline mini'):'')+(i<cats.length-1?btn('pubCatDown:'+i,'↓','outline mini'):'')+btn('pubCatRename:'+i,'Renomear','outline mini')+btn('pubCatDelete:'+i,'Excluir','outline mini')+'</div>').join('')+'</details></div>';
}
function servicePublicFields(d){
 const cats=publicCategories(),cat=categoryName(d.publicCategory),photo=publicImage(d.publicPhoto);
 return '<fieldset class="biz-fieldset"><legend>Apresentação na página pública</legend><p class="little">Categoria, descrição e foto são necessárias para novos serviços publicados. Serviços internos não precisam desses dados.</p><div class="field"><label for="pubCategory">Categoria</label><select id="pubCategory" name="pubCategory"><option value="">Selecione uma categoria</option>'+cats.map(c=>'<option value="'+safe(c)+'" '+(cat===c?'selected':'')+'>'+safe(c)+'</option>').join('')+'<option value="__new">+ Criar nova categoria</option></select></div><div class="field" id="pubNewCategoryWrap" hidden><label for="pubNewCategory">Nome da nova categoria</label><input id="pubNewCategory" name="pubNewCategory" maxlength="70"></div>'+publicDescriptionField('pubDescription','Descrição do serviço (até 300 caracteres)',d.publicDescription,'Descreva o que está incluído. Esta descrição aparece nos detalhes do serviço.')+'<div class="field"><label>Foto do serviço</label><div id="pubServiceImagePreview">'+(photo?'<img src="'+safe(photo)+'" alt="Foto do serviço" style="width:100px;height:100px;object-fit:cover;border-radius:12px">':'')+'</div><input id="pubServiceImage" type="file" accept="image/jpeg,image/png,image/webp"><button type="button" class="btn outline mini" data-act="pubRemoveServiceImage">Remover foto</button><p class="little">Escolha uma foto que represente um dos seus melhores trabalhos. Uma boa imagem faz diferença na hora do agendamento.</p><p class="little" id="pubServiceImageFeedback" role="status"></p></div><div class="field"><label>Prioridade na página pública</label><select name="pubPriority">'+[['high','Destaque'],['normal','Normal']].map(([v,n])=>'<option value="'+v+'" '+((d.publicPriority==='high'?'high':'normal')===v?'selected':'')+'>'+n+'</option>').join('')+'</select><p class="little">Destaques aparecem primeiro, em ordem alfabética, seguidos dos serviços normais, também em ordem alfabética. O cliente não verá etiquetas.</p></div><div class="field"><label>Exibição do preço</label><select name="pubPriceFrom"><option value="0" '+(!d.publicPriceFrom?'selected':'')+'>Preço fixo</option><option value="1" '+(d.publicPriceFrom?'selected':'')+'>A partir de</option></select></div></fieldset>';
}
let publicCoverPending=null;
function businessPublicFields(){
 const d=db.settings,photo=publicImage(publicCoverPending===null?d.publicCover:publicCoverPending);
 return '<fieldset class="biz-fieldset"><legend>Minha página profissional</legend>'+publicDescriptionField('pubBusinessDescription','Descrição do negócio (opcional)',d.publicDescription,'Apresentação do seu estabelecimento, exibida abaixo do nome na página pública.')+'<div class="field"><label>Foto de capa (opcional)</label><div id="pubCoverPreview">'+(photo?'<img src="'+safe(photo)+'" alt="Foto de capa" style="width:100%;max-height:160px;object-fit:cover;border-radius:12px">':'')+'</div><input type="file" id="pubCoverFile" accept="image/jpeg,image/png,image/webp"><button class="btn outline mini" type="button" data-act="pubRemoveCover">Remover capa</button><p class="little" id="pubCoverFeedback" role="status"></p></div>'+publicThemePicker(d)+'</fieldset>';
}
async function preparePublicImage(input,maxSide,maxChars){
 const file=input.files?.[0];if(!file)return null;
 if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>15*1024*1024)throw Error('Escolha uma foto JPG, PNG ou WebP de até 15 MB.');
 const url=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result));reader.onerror=()=>reject(Error('Falha ao ler a foto.'));reader.readAsDataURL(file);});
 try{
 const img=new Image();img.src=url;await img.decode();
 if(!img.naturalWidth||!img.naturalHeight||img.naturalWidth*img.naturalHeight>50000000)throw Error('Imagem grande demais.');
 const canvas=document.createElement('canvas'),scale=Math.min(1,maxSide/Math.max(img.naturalWidth,img.naturalHeight));
 canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
 const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
 for(const q of [.8,.65,.5,.35,.2]){const data=canvas.toDataURL('image/jpeg',q);if(data.length<=maxChars&&publicImage(data))return data;}
 throw Error('Não foi possível comprimir a foto. Escolha outra.');
 }finally{}
}

const serviceFormDraft=s=>({id:s?.id||null,name:s?.name||'',price:s?.price??'',dur:s?.dur??60,materialCost:s?.materialCost??'',otherCost:s?.otherCost??'',online:s?.online??true,autoConfirm:false,publicCategory:s?.publicCategory||'',publicDescription:s?.publicDescription||'',publicPhoto:s?.publicPhoto||'',publicPriority:s?.publicPriority==='high'?'high':'normal',publicPriceFrom:!!s?.publicPriceFrom,availability:s?.availability?JSON.parse(JSON.stringify(s.availability)):newServiceHours()});
function serviceRow(s){return `<button class="svc-row" data-act="openService:${s.id}" type="button"><span class="svc-icon">✦</span><span class="svc-text"><b>${safe(s.name)}</b><small>${s.dur} min · ${s.online?validServiceDuration(Number(s.dur))?'Público':'Corrija a duração para publicar':'Somente interno'}</small><small>Confirmação: Manual</small></span><span class="svc-side"><b>${money(s.price)}</b><span>›</span></span></button>`}
function serviceDaysInput(){
 const days=serviceDraft?.availability?.days||[];
 return `<div id="serviceDays" class="svc-days"><p class="little">Escolha os dias e uma faixa de horários para este serviço. A Agenda seguirá somente estes horários.</p>${wsShort.map((w,i)=>{
  const d=days[i],open=!!d;
  return `<div class="svc-day"><label class="svc-dayname"><input type="checkbox" name="available_${i}" ${open?'checked':''}> ${w}</label><div class="svc-daytimes"><input type="time" name="from_${i}" step="900" value="${safe(d?.start||'09:00')}" aria-label="Início ${w}"><span>às</span><input type="time" name="until_${i}" step="900" value="${safe(d?.end||'18:00')}" aria-label="Fim ${w}"></div></div>`;
 }).join('')}</div>`;
}
function serviceForm(){const s=editing;const d=serviceDraft||serviceFormDraft(s);return `<div class="panel svc-formcard"><div class="topline"><h3>${s?'Editar serviço':'Novo serviço'}</h3>${btn('serviceCancel','× Fechar','outline mini')}</div><form id="frmService" novalidate>
 <div class="fields"><div class="field wide"><label for="svcName">Nome do serviço *</label><input id="svcName" name="name" maxlength="70" value="${safe(d.name)}" required placeholder="Ex.: Pé e mão"></div><div class="field"><label for="svcPrice">Preço cobrado (R$) *</label><input id="svcPrice" type="number" name="price" min="0" step="0.01" value="${safe(d.price)}" required></div><div class="field"><label for="svcDur">Duração *</label><select id="svcDur" name="dur">${validServiceDuration(Number(d.dur))?'':`<option value="" selected>Escolha uma duração válida</option>`}${Array.from({length:16},(_,i)=>(i+1)*15).map(m=>`<option value="${m}" ${Number(d.dur)===m?'selected':''}>${m} minutos</option>`).join('')}</select><p class="little">Use intervalos de 15 minutos, de 15 a 240 minutos, para aparecer na agenda online.</p></div><div class="field wide"><label for="svcMaterial">Custo estimado de matéria-prima por atendimento (R$) — opcional</label><input id="svcMaterial" type="number" name="materialCost" min="0" step="0.01" value="${safe(d.materialCost)}" placeholder="Ex.: 10,00"><p class="little">Estimativa do material usado em um atendimento; não registra uma saída de dinheiro. Informe R$ 0 se não utilizar materiais.</p><p class="svc-cost-alert" id="svcMaterialAlert" ${resMaterialKnown(d.materialCost)?'hidden':''}><b>Custo ainda não informado.</b> Você pode salvar agora, mas o Resultado ficará <b>Em apuração</b> quando realizar este serviço. Preencha uma estimativa para calcular corretamente seus custos. Se você informar o custo depois, os atendimentos sem custo do mês atual serão corrigidos automaticamente.</p></div><div class="field wide"><label for="svcOtherCost">Outros custos variáveis por atendimento (R$) — opcional</label><input id="svcOtherCost" type="number" name="otherCost" min="0" step="0.01" value="${safe(d.otherCost)}" placeholder="Ex.: 5,00"><p class="little">Exemplos: comissão, deslocamento ou frete proporcional. Se não houver, deixe vazio. Taxas de cartão não são calculadas automaticamente e não devem ser repetidas em dois lugares.</p></div></div>
 <div class="svc-fields-title">Configurações do serviço</div>
 <p class="little">Todos os pedidos pelo link público aguardam sua confirmação em Pontos de atenção.</p>
 <div class="field"><label for="svcVisibility">Exibição no link público</label><select id="svcVisibility" name="visibility"><option value="public" ${d.online?'selected':''}>Visível na página pública</option><option value="internal" ${!d.online?'selected':''}>Somente interno</option></select></div>
 <div class="field"><b>Disponibilidade deste serviço</b></div>
 ${serviceDaysInput()}
 ${servicePublicFields(d)}
 ${warning?`<div class="svc-error" role="alert">${safe(warning)}</div>`:''}
 <div class="buttons"><button class="btn" type="submit">Salvar serviço</button>${btn('serviceCancel','Cancelar','outline')}</div>
 </form></div>`}
function serviceDetails(s){
 if(!s)return '';
 const past=servicesWithHistory(s.id),done=past.filter(a=>a.status==='done'),used=add(done,materialAfterService);
 const range=wsShort.map((d,i)=>s.availability?.days?.[i]?`${d} ${s.availability.days[i].start}–${s.availability.days[i].end}`:null).filter(Boolean).join(' · ')||'Nenhum horário cadastrado';
 return `<div class="panel svc-detail"><div class="topline"><div><p class="svc-eyebrow">DETALHES DO SERVIÇO</p><h3>${safe(s.name)}</h3></div>${btn('serviceClose','× Fechar','outline mini')}</div>
 <div class="svc-summary"><div><span>Preço</span><strong>${money(s.price)}</strong></div><div><span>Materiais / serviço</span><strong>${resMaterialKnown(s.materialCost)?money(s.materialCost):'Não informado'}</strong></div><div><span>Outros custos / serviço</span><strong>${money(s.otherCost||0)}</strong></div><div><span>Após custos diretos</span><strong class="svc-positive">${resMaterialKnown(s.materialCost)?money(s.price-Number(s.materialCost)-(s.otherCost||0)):'Em apuração'}</strong></div></div>
 <p class="little">Contribuição estimada após os custos diretos cadastrados; ainda não é lucro, pois não desconta os custos fixos. Duração: ${s.dur} min.</p>
 <div class="svc-info"><div><b>Confirmação</b><span>Manual</span></div><div><b>No link público</b><span>${s.archived?'Arquivado':s.online?validServiceDuration(Number(s.dur))?'Visível':'Corrija a duração para publicar':'Somente interno'}</span></div><div class="svc-info-wide"><b>Disponibilidade</b><span>${safe(range)}</span></div></div>
 <div class="svc-consumption"><b>Consumo estimado em atendimentos realizados</b><span>${done.length} realizado(s) · ${money(used)} em materiais</span><small>Agendamentos futuros, faltas e cancelamentos não entram nesse consumo. Não é movimento de caixa.</small></div>
 <div class="buttons">${s.archived?btn('serviceReactivate:'+s.id,'↻ Reativar serviço',''):btn('serviceEdit:'+s.id,'Editar serviço','')}${s.archived?'':btn('serviceArchive:'+s.id,'Arquivar serviço','outline')}</div>
 ${servicesNotice?`<div class="notice"><b>${safe(servicesNotice)}</b></div>`:''}
 </div>`;
}
function servicos(){const actives=activeServices(),archived=db.services.filter(s=>s.archived);
 return `<div class="svc-title"><div><h2>Serviços</h2><p class="little">Cadastre uma vez. A Agenda utiliza estas informações.</p></div>${btn('serviceNew','+ Novo serviço','')}</div>`+
 (form==='service'?serviceForm():form==='serviceDetail'?serviceDetails(db.services.find(s=>s.id===serviceDetailId)):'')+categoryControls()+
 `<div class="panel svc-catalog"><div class="svc-cataloghead"><h3>Serviços ativos</h3><span class="svc-count">${actives.length}</span></div>${actives.map(serviceRow).join('')||'<p class="little">Nenhum serviço ativo.</p>'}
 <button type="button" class="svc-archive-toggle" data-act="serviceArchiveToggle" aria-expanded="${servicesArchiveOpen?'true':'false'}"><span>▤ Serviços arquivados (${archived.length})</span><span>${servicesArchiveOpen?'⌃':'⌄'}</span></button>
 ${servicesArchiveOpen?`<div class="svc-archived">${archived.map(s=>`<button type="button" class="svc-row" data-act="openService:${s.id}"><span class="svc-icon grey">▤</span><span class="svc-text"><b>${safe(s.name)}</b><small>${s.dur} min · Arquivado</small></span><span class="svc-side"><b>${money(s.price)}</b><span>›</span></span></button>`).join('')||'<p class="little">Nenhum serviço arquivado.</p>'}</div>`:''}</div>`+
 '';
}
/* MeuRitmo v0.8 — Financeiro: extensão isolada da v0.7 */
let finDueFilter='todas';
let finEditPaymentIdx=null;let finRecurringOpen=false;let finOverdueOpen=false;let finPeriod=uiState.finPeriod||'mes',finAnchor=day(),finCategory='pagar',finDetailRef=null,finDetailOrigin='',finDetailRowIndex=null,finDetailPlaced=false,finForm='',finSaleKind='rapida',finSaleCost=false,finNotice='',finHistory=!!uiState.finHistory,finHistoryType='recebido',finHistoryLimit=12;
const finMethods=[['pix','Pix'],['dinheiro','Dinheiro'],['debito','Débito'],['credito','Crédito'],['outro','Outro']];
const finClean=(x)=>String(x??'').trim();
const finRound=n=>Math.round(Number(n||0)*100)/100;
const finDate=d=>new Date(String(d)+'T12:00:00');
const finIsoDate=d=>iso(d);
const finAddDays=(d,n)=>{let z=finDate(d);z.setDate(z.getDate()+n);return iso(z)};
const finAddMonths=(d,n)=>{let z=finDate(d);return iso(new Date(z.getFullYear(),z.getMonth()+n,Math.min(z.getDate(),new Date(z.getFullYear(),z.getMonth()+n+1,0).getDate()),12))};
const finMonth=(d)=>String(d).slice(0,7);
const finMonthLast=(d)=>{let z=finDate(d);return iso(new Date(z.getFullYear(),z.getMonth()+1,0,12))};
const finWeekBegin=d=>{const z=finDate(d);z.setDate(z.getDate()-(z.getDay()+6)%7);return iso(z)};
const finRange=()=>finPeriod==='dia'?[finAnchor,finAnchor]:finPeriod==='semana'?[finWeekBegin(finAnchor),finAddDays(finWeekBegin(finAnchor),6)]:[finMonth(finAnchor)+'-01',finMonthLast(finAnchor)];
const finInPeriod=(d)=>!!d&&d>=finRange()[0]&&d<=finRange()[1];
const finMonthTitle=(d)=>finDate(d).toLocaleDateString('pt-BR',{month:'long',year:'numeric'});
const finDateShort=d=>d?finDate(d).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'}):'Sem data';
const finPeriodTitle=()=>{let [a,b]=finRange();return finPeriod==='mes'?finMonthTitle(a):finPeriod==='semana'?`${finDateShort(a)} a ${finDateShort(b)}`:finDate(a).toLocaleDateString('pt-BR',{day:'2-digit',month:'long',year:'numeric'});};
// A referência da demonstração é fixa em 02/11/2026. Em produção, será a data efetiva do app.
const finNavigateAnchor=(anchor,delta)=>finPeriod==='dia'?finAddDays(anchor,delta):finPeriod==='semana'?finAddDays(anchor,delta*7):finAddMonths(anchor,delta);
const finHistoryPeriodStart=(anchor)=>finPeriod==='mes'?finMonth(anchor)+'-01':finPeriod==='semana'?finWeekBegin(anchor):anchor;
const finHistoryCanNext=()=>finHistoryPeriodStart(finNavigateAnchor(finAnchor,1))<=finHistoryPeriodStart(day());
const finClampHistoryAnchor=()=>{if(finAnchor>day())finAnchor=day();};

const finAudit=(message)=>{db.finAudit ||= [];db.finAudit.unshift({id:id(),date:day(),message});db.finAudit=db.finAudit.slice(0,100)};
const finRecord=(type,rawId)=>{const list=type==='expense'?db.expenses:type==='extra'?db.extras:type==='appt'?db.appts:[];return list.find(o=>String(o.id)===String(rawId))};
const finLabel=(type,o)=>type==='expense'?o.label:type==='extra'?o.label:`${o.client||'Cliente não informado'} · ${o.service}`;
const finAmount=o=>Number(o.price??o.amount)||0;
const finDueDate=(type,o)=>type==='expense'?(o.plannedDate||o.dueDate):o.dueDate;
const cashEntries=(o,expense=false)=>window.MR_CORE.cashEntries(o,expense);
const cardPending=o=>cashEntries(o).filter(p=>p.card&&p.date>day());
const finPaymentItems=()=>{
 const out=[];
 for(const [type,list] of [['expense',db.expenses],['extra',db.extras],['appt',db.appts]])for(const o of list){
  for(const p of cashEntries(o,type==='expense').filter(p=>p.date<=day()))out.push({type,id:o.id,ref:`${type}|${o.id}`,label:finLabel(type,o),amount:Number(p.amount)||0,date:p.date,method:p.method||null,paymentId:p.id||null,direction:type==='expense'?'pago':'recebido'});
 }
 return out;
};
const finPendingItems=()=>{
 const out=[];
 for(const [type,list] of [['expense',db.expenses],['extra',db.extras],['appt',db.appts]])for(const o of list){
  if((type!=='appt'||o.status==='done')&&balance(o)>0.005){const date=finDueDate(type,o);out.push({type,id:o.id,ref:`${type}|${o.id}`,label:finLabel(type,o),amount:balance(o),date,originalDate:o.dueDate||null,direction:type==='expense'?'pagar':'receber'});}
  if(type!=='expense')for(const p of cardPending(o))out.push({type,id:o.id,ref:`${type}|${o.id}`,label:finLabel(type,o)+' · repasse do crédito',amount:Number(p.amount)||0,date:p.date,direction:'receber',card:true});
 }
 return out;
};function finEnsureRecurring(){
 db.finRecurring ||= [];
 const stop=finAddMonths(finRange()[1],2).slice(0,7);
 let changed=false;
 for(const p of db.finRecurring.filter(x=>x.active)){
  const begin=String(p.start||day()).slice(0,7);if(stop<begin)continue;
  for(let month=begin,loop=0;month<=stop&&loop<36;loop++){
   const first=finDate(month+'-01');const y=first.getFullYear(),m=first.getMonth();const due=iso(new Date(y,m,Math.min(Number(p.dueDay)||10,new Date(y,m+1,0).getDate()),12));
   const ref=`rec-${p.id}-${month}`;
   if(!db.expenses.some(e=>String(e.id)===ref)){const competence=finAddMonths(month+'-01',Number(p.resultMonthOffset)||0).slice(0,7)+'-01';db.expenses.push({id:ref,label:p.label,amount:p.amount,dueDate:due,resultDate:competence,paid:false,recurringId:p.id,costType:p.costType||'variavel'});changed=true}
   month=finAddMonths(month+'-01',1).slice(0,7);
  }
 }
 if(changed)persist();
}
const finInfoForPeriod=()=>{
 const paid=finPaymentItems().filter(x=>finInPeriod(x.date));const due=finPendingItems().filter(x=>finInPeriod(x.date));
 return {recebido:paid.filter(x=>x.direction==='recebido'),pago:paid.filter(x=>x.direction==='pago'),receber:due.filter(x=>x.direction==='receber'),pagar:due.filter(x=>x.direction==='pagar')};
};
const finListTotal=rows=>finRound(add(rows,x=>x.amount));
const finStatus=(type,o)=>type!=='expense'&&cardPending(o).length?'Repasse do crédito previsto':balance(o)<0.005?'Quitado':finDueDate(type,o)<day()?'Em atraso':'Pendente';
const finMaterialMonth=(anchor=finAnchor)=>{const month=finMonth(anchor),jobs=db.appts.filter(a=>a.status==='done'&&finMonth(a.date)===month);return {total:finRound(add(jobs,a=>Number(a.materialCost)||0)),count:jobs.length};};
const finMessage=(type,o)=>{
 const name=o.client||'cliente',title=type==='expense'?o.label:type==='extra'?o.label:o.service;
 const pix=finClean(db.settings.pixKey);
 return `Olá, ${name.split(' ')[0]}! Tudo bem? Passando para lembrar do pagamento de ${money(balance(o))} referente a ${title.toLowerCase()}.${pix?` Para facilitar, minha chave Pix é: ${pix}.`:''} Quando puder, me informe a previsão de pagamento. Obrigado!`;
};
const finActionForm=()=>{
 const common='';
 if(finForm==='expense')return `<div class="fin-form panel" tabindex="-1"><div class="fin-row"><h3>Nova despesa</h3>${btn('finCancel','Fechar','outline mini')}</div><form id="frmFinExpense"><div class="fields"><div class="field wide"><label>Descrição</label><input name="label" maxlength="80" required placeholder="Ex.: Aluguel do salão"></div><div class="field"><label>Valor (R$)</label><input name="amount" type="number" step="0.01" min="0.01" required placeholder="0,00"></div><div class="field"><label>Vencimento</label><input name="due" type="date" value="${day(7)}" required></div><div class="field wide"><label for="finExpenseType">Tipo de gasto</label><select id="finExpenseType" name="costType" aria-describedby="finExpenseTypeHelp" required><option value="fixo">Contas do negócio</option><option value="materiais">Compra de materiais</option><option value="retirada">Retirada pessoal</option></select><p class="little" id="finExpenseTypeHelp" aria-live="polite">Aluguel, água, energia, telefone e internet.</p></div><div class="field wide"><label>Mês ao qual o gasto se refere</label><input type="month" name="resultMonth" value="${day().slice(0,7)}" required><p class="little">Esse mês define o período dos custos. A data do pagamento define o Fluxo de caixa.</p></div><div class="field wide"><label>Situação</label><select name="situation"><option value="pending">Vou pagar depois</option><option value="paid">Já paguei</option></select></div><div class="field"><label>Se já pagou: data real</label><input name="paidDate" type="date" value="${day()}" max="${day()}"></div><div class="field wide"><label>Se já pagou: forma de pagamento</label><select name="method"><option value="" selected>Selecione a forma</option>${finMethods.map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select></div><div class="field wide"><label>Repetição</label><label class="checkline"><input name="recurring" type="checkbox" value="yes"> Repetir mensalmente</label><p class="little">Cada mês cria uma conta A pagar; o pagamento nunca é automático.</p></div></div>${common}<div class="buttons"><button class="btn">Salvar despesa</button></div></form></div>`;
 if(finForm==='sale'){
  const serviceList=db.services.filter(x=>!x.archived);
  return `<div class="fin-form panel" tabindex="-1"><div class="fin-row"><h3>Nova venda</h3>${btn('finCancel','Fechar','outline mini')}</div><div class="segchoices">${[['rapida','Venda rápida'],['servico','Serviço cadastrado']].map(([x,l])=>`<button type="button" data-act="finSaleKind:${x}" class="segchoice ${finSaleKind===x?'picked':''}">${l}</button>`).join('')}</div><form id="frmFinSale"><input type="hidden" name="kind" value="${finSaleKind}"><div class="fields">${finSaleKind==='servico'?`<div class="field wide"><label>Serviço</label><select id="finService" name="serviceId" required>${serviceList.map(s=>`<option value="${s.id}" data-price="${s.price}" data-cost="${s.materialCost??''}">${safe(s.name)} · ${money(s.price)}</option>`).join('')}</select><p class="little">Preço e custo estimado vêm do cadastro; você pode ajustar somente nesta venda.</p></div>`:`<div class="field wide"><label>Descrição (opcional)</label><input name="label" placeholder="Ex.: Esmalte ou venda rápida" maxlength="70"></div>`}<div class="field"><label>Valor da venda (R$)</label><input id="finSaleAmount" name="amount" type="number" step="0.01" min="0.01" ${finSaleKind==='servico'?`value="${serviceList[0]?.price||''}"`:''} required></div><div class="field wide"><label>Pagamento</label><select name="situation" id="finSaleSituation"><option value="paid">Já recebi / crédito aprovado</option><option value="pending">Vou receber depois</option></select></div><div class="field"><label>Cliente (opcional se já recebido)</label><input name="client" placeholder="Nome do cliente" maxlength="80"></div><div class="field"><label>Telefone (opcional)</label><input name="phone" type="tel" placeholder="31 99999-9999" maxlength="18"></div><div class="field"><label>Data prevista, se pendente</label><input name="due" type="date">${receiptDueChoice('due',day())}</div><div class="field"><label>Data real, se já recebeu</label><input name="paidDate" type="date" value="${day()}" max="${day()}"></div><div class="field wide"><p class="little">No crédito aprovado, o repasse entra automaticamente na data calculada pelo prazo cadastrado em Meu Negócio, ou 30 dias se não configurado.</p></div><div class="field"><label>Forma escolhida pelo cliente (mesmo se ainda pendente)</label><select name="method"><option value="" selected>Selecione a forma</option>${finMethods.map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select></div><div class="field wide fin-credit-help" data-fin-credit-help hidden><b>Recebimento no crédito</b><p>O repasse entra automaticamente na data calculada pelo prazo de Meu Negócio. Sem prazo cadastrado, usamos 30 dias. Não é preciso confirmar cada repasse.</p></div>${finSaleKind==='rapida'?`<div class="field wide"><label class="checkline"><input type="checkbox" data-fin-cost-switch ${finSaleCost?'checked':''}> Sei quanto custou o material ou produto vendido</label></div>`:''}<div class="field wide" ${finSaleKind==='rapida'&&!finSaleCost?'hidden':''} data-fin-cost-field><label>Custo de material/produto (R$) — opcional</label><input name="materialCost" type="number" step="0.01" min="0" value="${finSaleKind==='servico'?serviceList[0]?.materialCost??'':''}" placeholder="Se souber, informe"></div></div>${common}<p class="error" role="alert">${safe(warning)}</p><div class="buttons"><button class="btn">Registrar venda</button></div></form></div>`;
 }
 if(finForm==='costEdit'&&finDetailRef){const [type,ref]=finDetailRef.split('|'),sale=type==='extra'?finRecord('extra',ref):null;if(!sale)return '';return `<div class="fin-form panel" tabindex="-1"><div class="fin-row"><h3>Custo da venda</h3>${btn('finCancel','Fechar','outline mini')}</div><p class="little">${safe(sale.label||'Venda avulsa')} · Venda ${money(sale.amount)} · ${safe(finDateShort(sale.date))}</p><form id="frmFinSaleCostEdit"><label for="finSaleCostUpdate">Custo direto da venda (R$)</label><input id="finSaleCostUpdate" type="number" name="cost" min="0" step="0.01" value="${resMaterialKnown(sale.materialCost)?sale.materialCost:''}" required placeholder="0,00"><p class="little">Informe R$ 0 se esta venda realmente não teve custo. Esta alteração afeta apenas esta venda.</p><p class="error">${safe(warning)}</p><div class="buttons"><button class="btn">Salvar custo</button></div></form></div>`;}
 if(finForm==='pay'&&finDetailRef){let [t,ref]=finDetailRef.split('|'),o=finRecord(t,ref);if(!o)return '';return `<div class="fin-form panel" tabindex="-1"><div class="fin-row"><h3>${t==='expense'?'Registrar pagamento':'Registrar recebimento'}</h3>${btn('finCancel','Fechar','outline mini')}</div><p class="little">${safe(finLabel(t,o))} · Saldo ${money(balance(o))}</p><form id="frmFinPay"><div class="fields"><div class="field"><label>Valor (R$)</label><input name="amount" type="number" step="0.01" min="0.01" max="${balance(o)}" value="${balance(o)}" required></div><div class="field"><label>Data efetiva</label><input name="date" type="date" value="${day()}" max="${day()}" required></div><div class="field wide"><label>Forma</label><select name="method"><option value="" selected>Selecione a forma</option>${finMethods.map(([v,label])=>`<option value="${v}">${label}</option>`).join('')}</select></div><div class="field wide"><label>Data prevista para saldo restante ${t==='expense'?'(opcional)':'(obrigatória se ainda não existir)'}</label><input type="date" name="nextDue" value="${t==='expense'?'':(o.dueDate||'')}">${t==='expense'?'':receiptDueChoice('nextDue',o.date)}</div></div><p class="error">${safe(warning)}</p><div class="buttons"><button class="btn">Confirmar ${t==='expense'?'pagamento':'recebimento'}</button></div></form></div>`}
 if(finForm==='editPayment'&&finDetailRef){let [t,ref]=finDetailRef.split('|'),o=finRecord(t,ref);if(!o)return '';const p=paymentsOf(o)[finEditPaymentIdx];if(!p)return '';return `<div class="fin-form panel" tabindex="-1"><div class="fin-row"><h3>Corrigir pagamento registrado</h3>${btn('finCancel','Fechar','outline mini')}</div><form id="frmFinPaymentEdit"><div class="fields"><div class="field"><label>Valor efetivo (R$)</label><input name="amount" type="number" min="0.01" step="0.01" value="${p.amount}" required></div><div class="field"><label>Data efetiva</label><input type="date" name="date" value="${p.date||''}" max="${day()}" required></div><div class="field wide"><label>Forma</label><select name="method" required>${!methodNames[p.method]?'<option value="" selected disabled>Escolha a forma verdadeira</option>':''}${finMethods.map(([v,l])=>`<option value="${v}" ${v===p.method?'selected':''}>${l}</option>`).join('')}</select></div>${t!=='expense'?'<div class="field wide"><label for="fin-edit-due">Data prevista se sobrar saldo</label><input id="fin-edit-due" type="date" name="nextDue" value="'+safe(o.dueDate||'')+'"></div>':''}</div><p class="little">A correção mantém um registro da alteração, sem criar outro pagamento.</p><p class="error">${safe(warning)}</p><div class="buttons"><button class="btn">Salvar correção</button></div></form></div>`}
 if(finForm==='replan'&&finDetailRef){let [t,ref]=finDetailRef.split('|'),o=finRecord(t,ref);if(!o)return '';return `<div class="fin-form panel" tabindex="-1"><div class="fin-row"><h3>Reagendar ${t==='expense'?'pagamento':'recebimento'}</h3>${btn('finCancel','Fechar','outline mini')}</div><p class="little">${safe(finLabel(t,o))} · Vencimento original: ${finDateShort(o.dueDate)}</p><form id="frmFinReplan"><label>Nova data planejada</label><input type="date" name="due" value="${validReceiptDue(finDueDate(t,o))?finDueDate(t,o):''}" min="${day()}" required><p class="little">A data original permanece no histórico.</p><p class="error">${safe(warning)}</p><div class="buttons"><button class="btn">Salvar nova data</button></div></form></div>`}
 if(finForm==='correct'&&finDetailRef){let [t,ref]=finDetailRef.split('|'),o=finRecord(t,ref);if(!o)return '';return `<div class="fin-form panel" tabindex="-1"><div class="fin-row"><h3>Corrigir lançamento</h3>${btn('finCancel','Fechar','outline mini')}</div><form id="frmFinCorrect"><div class="fields"><div class="field wide"><label>${t==='appt'?'Cliente e serviço (somente consulta)':'Descrição'}</label><input name="label" value="${safe(finLabel(t,o))}" ${t==='appt'?'disabled':'required'} maxlength="100"></div><div class="field"><label>Valor total (R$)</label><input name="amount" type="number" min="${amountPaid(o)}" step="0.01" value="${finAmount(o)}" required></div><div class="field"><label>Vencimento previsto${t==='expense'?'':' (obrigatório para saldo pendente)'}</label><input type="date" name="due" value="${safe(finDueDate(t,o)||'')}" ${t!=='expense'&&balance(o)>0.005?'required':''}></div></div><p class="little">O novo valor nunca pode ser menor que o já pago/recebido. Para corrigir uma baixa errada, desfaça o pagamento no detalhe.</p><p class="error">${safe(warning)}</p><div class="buttons"><button class="btn">Salvar correção</button></div></form></div>`}
 return '';
};
function finInlineDetail(ref,origin,index){
 if(finDetailPlaced||finDetailRef!==ref||finDetailOrigin!==origin||(finDetailRowIndex!==null&&finDetailRowIndex!==index))return '';
 finDetailPlaced=true;
 return finDetailView()+(finForm?finActionForm():'');
}
function finFallbackDetail(){
 return finDetailPlaced?'':finDetailView()+(finDetailRef&&finForm?finActionForm():'');
}
function finDetailView(){if(!finDetailRef)return '';
 let [type,ref]=finDetailRef.split('|'),o=finRecord(type,ref);if(!o)return '';
 let paid=add(cashEntries(o,type==='expense').filter(p=>p.date<=day()),p=>Number(p.amount)||0),remaining=balance(o),due=finDueDate(type,o);
 return `<div class="panel fin-detail" id="finDetail" tabindex="-1" aria-label="Detalhes da conta"><div class="fin-row"><h3>Detalhes da conta</h3>${btn('finCloseDetail','Fechar','outline mini')}</div><b>${safe(finLabel(type,o))}</b><div class="fin-detail-meta"><span>Total: <strong>${money(finAmount(o))}</strong></span><span>${type==='expense'?'Pago':'Recebido'}: <strong>${money(paid)}</strong></span><span>Em aberto: <strong>${money(remaining)}</strong></span>${appliedCredit(o)>0?`<span>Crédito utilizado: <strong>${money(appliedCredit(o))}</strong></span>`:''}<span>${o.dueDate?`Vencimento original: ${finDateShort(o.dueDate)}`:'Sem vencimento'}</span>${o.plannedDate?`<span>Nova data combinada: ${finDateShort(o.plannedDate)}</span>`:''}</div><p class="little">${finStatus(type,o)}${type!=='expense'&&cardPending(o).length?' · Repasse de crédito previsto: '+money(add(cardPending(o),p=>p.amount))+'. A entrada será automática na data prevista.':''}</p><div class="buttons">${remaining>0?btn('finOpenPay',type==='expense'?'Pagar':'Receber','mini')+btn('finOpenReplan','Reagendar','outline mini'):''}${remaining>0&&type!=='expense'?btn('finCollect','Cobrar por WhatsApp','outline mini'):''}${btn('finOpenCorrect','Corrigir','outline mini')}</div>${paid>0?`<div class="fin-payment-history"><h4>Pagamentos registrados</h4>${paymentsOf(o).map((p,i)=>`<div class="fin-payment-line"><div><b>${money(p.amount)}</b><small>${p.method==='credito'&&type!=='expense'?('Repasse '+(p.cardCashDate?finDateShort(p.cardCashDate):'sem data')):(p.date?finDateShort(p.date):'Data a corrigir')} · ${safe(methodNames[p.method]||'Forma a corrigir')}</small></div>${btn(`finEditPayment:${i}`,'Corrigir','outline mini')}${btn(`finUndo:${i}`,'Desfazer','outline mini')}</div>`).join('')}</div>`:''}${db.finAudit?.filter(z=>z.ref===finDetailRef).slice(0,4).map(a=>`<p class="little fin-audit">${safe(a.message)}</p>`).join('')||''}</div>`;
}
function finListSection(rows,label){const order=[...rows].sort((a,b)=>String(a.date||'').localeCompare(String(b.date||''))*(finCategory==='receber'||finCategory==='pagar'?1:-1));const list=order.slice(0,finHistoryLimit);return `<div class="panel fin-list" id="finCategoryList"><div class="fin-row"><h3>${label}</h3><small>${rows.length} registro(s)</small></div>${list.length?list.map((x,i)=>{const late=(x.direction==='pagar'||x.direction==='receber')&&x.date&&x.date<day();return `<button type="button" class="fin-item" data-act="finOpenDetail:${x.ref}" data-fin-origin="category" data-fin-row="${i}" aria-expanded="${finDetailRef===x.ref&&finDetailOrigin==='category'}"><span class="fin-item-main"><strong>${safe(x.label)}</strong><small class="${late?'fin-danger':''}">${(x.direction==='pago'||x.direction==='recebido'?'Efetivo':'Previsto')}: ${finDateShort(x.date)}${late?' · Atrasado':''}</small></span><b>${money(x.amount)}</b><span class="fin-arrow">›</span></button>${finInlineDetail(x.ref,'category',i)}`}).join(''):'<p class="little">Nenhum lançamento nesta categoria e período.</p>'}${rows.length>finHistoryLimit?`<div class="buttons">${btn('finMore','Mostrar mais','outline mini')}</div>`:''}</div>`;}
// O Histórico consulta um único dia, semana ou mês; nunca soma dois períodos.
// Recebido/Pago: pagamentos efetivos na data em que ocorreram.
// A receber/A pagar: saldo ainda aberto, com data prevista dentro do período consultado
// e que já tenha ocorrido. Uma conta quitada depois não permanece artificialmente pendente
// no período anterior, porque o Histórico apresenta a situação atual da obrigação.
const finHistoryGroups=()=>{
 const paid=finPaymentItems().filter(x=>x.date&&x.date<=day()&&finInPeriod(x.date));
 const pending=finPendingItems().filter(x=>x.date&&x.date<=day()&&finInPeriod(x.date));
 return {
  recebido:paid.filter(x=>x.direction==='recebido'),
  pago:paid.filter(x=>x.direction==='pago'),
  receber:pending.filter(x=>x.direction==='receber'),
  pagar:pending.filter(x=>x.direction==='pagar')
 };
};
const finHistoryNames={recebido:'Recebido',pago:'Pago',receber:'A receber',pagar:'A pagar'};
function finHistorySection(){
 const groups=finHistoryGroups(),label=finHistoryNames[finHistoryType];
 const pending=finHistoryType==='receber'||finHistoryType==='pagar';
 const a=[...groups[finHistoryType]].sort((x,y)=>String(y.date).localeCompare(String(x.date)));
 const total=finListTotal(a),items=a.slice(0,finHistoryLimit);
 const filter=`<section class="panel fin-history-filter" aria-label="Filtros do Histórico"><h3>Filtrar por tipo</h3><p class="little">Selecione o que deseja consultar neste período.</p><div class="fin-history-types" role="group" aria-label="Tipos de lançamento">${[['recebido','Recebido'],['pago','Pago'],['receber','A receber'],['pagar','A pagar']].map(([key,name])=>`<button type="button" data-act="finHistoryType:${key}" class="${finHistoryType===key?'selected':''}" aria-pressed="${finHistoryType===key}">${name}</button>`).join('')}</div></section>`;
 const totalCard=`<div class="fin-history-total" aria-live="polite"><div><small>Total ${safe(label.toLowerCase())} no período</small><strong>${money(total)}</strong><p>${pending?'Saldo ainda em aberto, com vencimento até a data atual.':'Valor efetivamente '+(finHistoryType==='pago'?'pago':'recebido')+' no período.'}</p></div><span class="fin-history-total-icon" aria-hidden="true">${pending?'◷':finHistoryType==='recebido'?'↗':'↙'}</span></div>`;
 const rows=`<div class="panel fin-list fin-history-only" id="finHistoryList"><div class="fin-row"><h3>${safe(label)} — lançamentos</h3><small>${a.length} registro(s)</small></div><p class="little fin-history-hint">${pending?'Somente contas que continuam em aberto. Contas já quitadas aparecem em Pago ou Recebido no período em que ocorreu a baixa.':'Somente movimentações efetivamente realizadas até '+finDate(day()).toLocaleDateString('pt-BR')+'.'}</p>${items.length?items.map((x,i)=>`<button type="button" class="fin-item" data-act="finOpenDetail:${x.ref}" data-fin-origin="history" data-fin-row="${i}" aria-expanded="${finDetailRef===x.ref&&finDetailOrigin==='history'&&finDetailRowIndex===i}"><span class="fin-item-main"><strong>${safe(x.label)}</strong><small>${finDateShort(x.date)} · ${pending?(x.direction==='pagar'?'Vencimento da conta':'Vencimento do recebimento'):(x.direction==='pago'?'Pagamento realizado':'Recebimento realizado')}${pending&&x.date<day()?' · Atrasado':''}</small></span><b class="${x.direction==='recebido'?'fin-positive':''}">${pending?'':x.direction==='recebido'?'+ ':'− '}${money(x.amount)}</b><span class="fin-arrow">›</span></button>${finInlineDetail(x.ref,'history',i)}`).join(''):'<p class="little">Nenhum lançamento deste tipo neste período. Use as setas para consultar outras datas.</p>'}${a.length>finHistoryLimit?`<div class="buttons">${btn('finMore','Mostrar mais','outline mini')}</div>`:''}</div>`;
 return filter+totalCard+rows;
}
// Pending account view: no date range restriction; filters apply to due dates, not cash dates.
const finAccountRows=()=>finPendingItems().filter(x=>x.direction===finCategory).filter(x=>{
 if(finDueFilter==='vencidas')return !!x.date&&x.date<day();
 if(finDueFilter==='hoje')return x.date===day();
 if(finDueFilter==='proximas')return !!x.date&&x.date>day();
 return true;
}).sort((a,b)=>String(a.date||'9999').localeCompare(String(b.date||'9999'))||a.label.localeCompare(b.label));
function finMaterialsView(anchor){const material=finMaterialMonth(anchor);return `<div class="fin-material"><b>Reposição de matéria-prima</b><p>Pelos serviços realizados em ${safe(finMonthTitle(anchor))}, a estimativa para repor materiais é de <strong>${money(material.total)}</strong>.</p><small>${material.count} serviço(s) realizado(s), com os custos cadastrados. Não é dinheiro já separado, nem uma nova despesa.</small></div>`;}
function dinheiro(){
 finDetailPlaced=false;
 if(form==='expense'){finForm='expense';form='';finHistory=false;finCategory='pagar';}
 else if(form==='income'){finForm='sale';finSaleKind='rapida';finSaleCost=false;form='';finHistory=false;finCategory='receber';}
 if(moneyFocusId){finDetailRef='appt|'+moneyFocusId;finDetailOrigin='';finDetailRowIndex=null;finCategory='receber';finHistory=false;finDueFilter='todas';moneyFocusId=null;}
 if(!finHistory&&['recebido','pago'].includes(finCategory)){finHistory=true;finHistoryType=finCategory;}
 if(!finHistory)finEnsureRecurring();
 const heading=`<div class="accounts-heading"><h2>${finHistory?'Histórico':'Contas'}</h2><button type="button" class="accounts-link" data-act="${finHistory?'finSummary':'finHistory'}">${finHistory?'Voltar às contas':'Histórico'}</button></div>`;
 if(finHistory){
  const futureDisabled=!finHistoryCanNext();
  const nav=`<div class="fin-period"><div class="fin-seg">${[['dia','Dia'],['semana','Semana'],['mes','Mês']].map(([k,l])=>`<button data-act="finPeriod:${k}" class="${k===finPeriod?'selected':''}" type="button" aria-pressed="${k===finPeriod}">${l}</button>`).join('')}</div><div class="fin-navigation">${btn('finPrev','‹','outline mini')}<div><strong>${safe(finPeriodTitle())}</strong><button data-act="finToday" type="button">Período atual</button></div>${futureDisabled?'<button type="button" class="btn outline mini" disabled aria-label="Próximo período indisponível">›</button>':btn('finNext','›','outline mini')}</div></div>`;
  return `<section class="accounts-view">${heading}${nav}${finHistorySection()}${finFallbackDetail()}${!finDetailRef&&finForm?finActionForm():''}${finNotice?`<p class="fin-note" role="status">${safe(finNotice)}</p>`:''}</section>`;
 }
 if(!['pagar','receber'].includes(finCategory))finCategory='pagar';
 const outgoing=finCategory==='pagar',rows=finAccountRows(),total=finListTotal(rows);
 const tabs=`<div class="accounts-tabs" role="group" aria-label="Contas em aberto">${[['pagar','A pagar'],['receber','A receber']].map(([key,label])=>`<button type="button" data-act="finCategory:${key}" aria-pressed="${finCategory===key}" class="${finCategory===key?'selected':''}">${label}</button>`).join('')}</div>`;
 const filters=`<div class="accounts-filters" role="group" aria-label="Filtrar por vencimento">${[['todas','Todas'],['vencidas','Vencidas'],['hoje','Hoje'],['proximas','Próximas']].map(([key,label])=>`<button type="button" data-act="finDueFilter:${key}" aria-pressed="${finDueFilter===key}" class="${finDueFilter===key?'selected':''}">${label}</button>`).join('')}</div>`;
 const list=rows.slice(0,finHistoryLimit).map((x,i)=>{
  const state=!x.date?'undated':x.date<day()?'late':x.date===day()?'today':'next';
  const label={undated:'Definir data',late:'Vencida',today:'Hoje',next:'Próxima'}[state];
  const date=x.date?finDate(x.date).toLocaleDateString('pt-BR'):'Sem data prevista';
  return `<div class="accounts-row"><button type="button" class="accounts-description" data-act="finOpenDetail:${safe(x.ref)}" data-fin-origin="accounts" data-fin-row="${i}" aria-expanded="${finDetailRef===x.ref&&finDetailRowIndex===i}"><strong>${safe(x.label)}</strong><span>${x.card?'Repasse previsto':'Vencimento'}: ${safe(date)}</span><small class="accounts-badge ${state}">${x.card?'Repasse do cartão':label}</small></button><div class="accounts-row-action"><b>${money(x.amount)}</b><button type="button" class="btn accounts-pay" data-act="${x.card?'finOpenDetail':'finQuickPay'}:${safe(x.ref)}" data-fin-origin="accounts" data-fin-row="${i}" aria-label="${x.card?'Ver repasse':outgoing?'Pagar':'Receber'}: ${safe(x.label)}">${x.card?'Ver repasse':outgoing?'Pagar':'Receber'}</button></div></div>${finInlineDetail(x.ref,'accounts',i)}`;
 }).join('');
 const empty=`<div class="accounts-empty"><b>Nenhuma conta ${finDueFilter==='todas'?'em aberto':'neste filtro'}.</b><p>${outgoing?'Cadastre uma despesa para organizar seus pagamentos.':'Os saldos pendentes dos atendimentos e vendas aparecem aqui.'}</p></div>`;
 return `<section class="accounts-view">${heading}${tabs}<div class="accounts-total" aria-live="polite"><span>Total ${outgoing?'a pagar':'a receber'}</span><strong>${money(total)}</strong><p>Contas em aberto nesta seleção</p></div>${filters}<div id="finCategoryList" class="accounts-list">${list||empty}${rows.length>finHistoryLimit?btn('finMore','Mostrar mais','outline'):''}</div>${finNotice?`<p class="fin-note" role="status">${safe(finNotice)}</p>`:''}${finFallbackDetail()}${!finDetailRef?finActionForm():''}<div class="accounts-new">${btn(outgoing?'finNewExpense':'finNewSale',outgoing?'+ Nova despesa':'+ Nova venda')}</div>${outgoing?`<div class="accounts-recurring"><button type="button" class="accounts-link" data-act="finRecurringToggle" aria-expanded="${finRecurringOpen}">Contas recorrentes</button>${finRecurringOpen?`<div class="panel">${db.finRecurring.map(p=>`<div class="fin-rec-line"><div><strong>${safe(p.label)}</strong><small>${money(p.amount)} · Dia ${p.dueDay} · ${p.active?'Ativa':'Interrompida'}</small></div>${btn('finRecurringState:'+p.id,p.active?'Interromper':'Reativar','outline mini')}</div>`).join('')||'<p>Nenhuma repetição cadastrada.</p>'}</div>`:''}</div>`:''}</section>`;
}

function finHandleClick(act,arg,origin,row){
 if(act==='finDueFilter'){if(!['todas','vencidas','hoje','proximas'].includes(arg))return false;finDueFilter=arg;finHistoryLimit=12;finDetailRef=null;finForm='';return true;}
 if(act==='finQuickPay'){const [type,ref]=String(arg).split('|'),o=finRecord(type,ref);if(!o||balance(o)<=0.005)return true;finDetailRef=arg;finDetailOrigin=origin||'accounts';finDetailRowIndex=row===undefined?null:Number(row);finForm='pay';finNotice='';warning='';return true;}

 if(act==='finPeriod'){finPeriod=arg;if(!finHistory)finAnchor=day();else finClampHistoryAnchor();finHistoryLimit=12;finDetailRef=null;finForm='';return true}
 if(act==='finPrev'||act==='finNext'){const delta=act==='finPrev'?-1:1;if(finHistory&&delta>0&&!finHistoryCanNext())return true;const next=finNavigateAnchor(finAnchor,delta);finAnchor=finHistory&&next>day()?day():next;finHistoryLimit=12;finDetailRef=null;finForm='';return true}
 if(act==='finToday'){finAnchor=day();finHistoryLimit=12;finDetailRef=null;finForm='';return true}
 if(act==='finCategory'){finDueFilter='todas';finCategory=arg;finHistory=false;finDetailRef=null;finForm='';finHistoryLimit=12;return true}
 if(act==='finHistory'){finHistory=true;finHistoryType='recebido';finClampHistoryAnchor();finOverdueOpen=false;finHistoryLimit=12;finDetailRef=null;finForm='';return true}
 if(act==='finHistoryType'){if(!['recebido','pago','receber','pagar'].includes(arg))return true;finHistoryType=arg;finHistoryLimit=12;finDetailRef=null;finForm='';return true}
 if(act==='finSummary'||act==='finHistoryClose'){finHistory=false;if(!['pagar','receber'].includes(finCategory))finCategory='pagar';finHistoryLimit=12;finDetailRef=null;finForm='';return true}
 if(act==='finMore'){finHistoryLimit+=12;return true}
 if(act==='finRecurringToggle'){finRecurringOpen=!finRecurringOpen;return true}
 if(act==='finRecurringState'){const p=db.finRecurring.find(x=>String(x.id)===String(arg));if(p){p.active=!p.active;finNotice=p.active?'Repetição reativada.':'Repetição interrompida para os próximos meses; contas já criadas permanecem no histórico.';}return true}
 if(act==='finShowOverdue'){finOverdueOpen=!finOverdueOpen;finHistory=false;if(!finOverdueOpen&&finDetailOrigin==='overdue'){finDetailRef=null;finForm='';}return true}
 if(act==='finNewExpense'){finForm='expense';finDetailRef=null;finNotice='';return true}
 if(act==='finNewSale'){finForm='sale';finSaleKind='rapida';finSaleCost=false;finDetailRef=null;finNotice='';return true}
 if(act==='finSaleKind'){finSaleKind=arg;finSaleCost=false;warning='';return true}
 if(act==='finCancel'){finForm='';warning='';return true}
 if(act==='finOpenDetail'){finDetailRef=arg;finDetailOrigin=origin||'category';finDetailRowIndex=(row===undefined||row==='')?null:Number(row);finForm='';finNotice='';return true}
 if(act==='finCloseDetail'){finDetailRef=null;finForm='';return true}
 if(act==='finOpenPay'||act==='finOpenReplan'||act==='finOpenCorrect'){if(!finDetailRef)return true;finForm={finOpenPay:'pay',finOpenReplan:'replan',finOpenCorrect:'correct'}[act];warning='';return true}
 if(act==='finCollect'){
  if(!finDetailRef)return true;const [t,ref]=finDetailRef.split('|'),o=finRecord(t,ref);if(!o||balance(o)<=0)return true;
  const phone=o.phone||(o.clientId?db.clients.find(c=>c.id===o.clientId)?.phone:'')||'';modal={type:'message',title:'Preparar cobrança pelo WhatsApp',info:'Mensagem editável. O MeuRitmo não envia cobranças nem confirma pagamentos automaticamente. Revise o destinatário antes de enviar.',message:finMessage(t,o),financePhone:phone};notice='';return true;
 }
 if(act==='finEditPayment'){finEditPaymentIdx=Number(arg);finForm='editPayment';warning='';return true}
 if(act==='finUndo'){
  if(!finDetailRef)return true;const [t,ref]=finDetailRef.split('|'),o=finRecord(t,ref);if(!o)return true;
  const current=paymentsOf(o),n=Number(arg);if(!Number.isInteger(n)||n<0||n>=current.length)return true;
  if(t!=='expense'&&!validReceiptDue(o.dueDate)){finForm='replan';finNotice='Defina o vencimento do saldo antes de desfazer o recebimento.';return true;}
  if(!window.confirm(`Desfazer o pagamento de ${money(current[n].amount)}? O saldo voltará a ficar pendente.`))return true;
  const gone=current[n];o.payments=current.filter((p,i)=>i!==n).map(p=>({...p}));o.paid=isPaid(o);if(!o.paid)delete o.paidDate;
  db.finAudit ||= [];db.finAudit.unshift({id:id(),date:day(),ref:finDetailRef,message:`Pagamento de ${money(gone.amount)} desfeito em ${finDateShort(day())}.`});finNotice='Pagamento desfeito. O saldo foi atualizado.';return true;
 }
 if(act==='finRestore')return true;
 return false;
}
function finSubmit(formId,f){
 finNotice='';warning='';
 const num=(key)=>Number(f.get(key));
 const method=String(f.get('method')||'');
 const effectiveDate=String(f.get('paidDate')||'');
 const which=(paid,amount)=>paid?[{id:id(),amount,date:effectiveDate,method,...(method==='credito'?cardCashMeta(effectiveDate):{})}]:[];
 if(formId==='frmFinExpense'){
  const label=finClean(f.get('label')),amount=num('amount'),due=String(f.get('due')||''),paid=f.get('situation')==='paid',recur=!!f.get('recurring');
  const resultMonth=String(f.get('resultMonth')||''),costType=String(f.get('costType')||'');
  if(!label||!(amount>0)||!due||!/^\d{4}-\d{2}$/.test(resultMonth)||!['fixo','variavel','materiais','retirada'].includes(costType)){warning='Preencha descrição, valor, vencimento, mês de referência e tipo de gasto.';return false}
  if(paid&&(!methodNames[method]||!effectiveDate||effectiveDate>day())){warning='Confirme a forma e a data real do pagamento.';return false}
  let o={id:id(),label,amount:finRound(amount),dueDate:due,resultDate:resultMonth+'-01',costType,paid,paidDate:paid?effectiveDate:undefined,payments:which(paid,finRound(amount))};
  if(recur){const dueParts=due.slice(0,7).split('-').map(Number),refParts=resultMonth.split('-').map(Number);let offset=(refParts[0]-dueParts[0])*12+(refParts[1]-dueParts[1]);let plan={id:String(id()),label,amount:finRound(amount),dueDay:Number(due.slice(8,10)),start:finMonth(due)+'-01',costType:o.costType,resultMonthOffset:offset,active:true};db.finRecurring.push(plan);o.id=`rec-${plan.id}-${finMonth(due)}`;o.recurringId=plan.id;}
  db.expenses.push(o);finCategory=paid?'pago':'pagar';finNotice=paid?'Despesa registrada como paga.':'Conta incluída em A pagar.';finForm='';
  return true;
 }
 if(formId==='frmFinSale'){
  const paid=method==='credito'||f.get('situation')==='paid',val=num('amount'),due=String(f.get('due')||''),name=finClean(f.get('client')),phone=String(f.get('phone')||'').replace(/\D/g,'');
  if(!(val>0)||!Number.isFinite(val)){warning='Informe o valor da venda.';return false}
  if(paid&&(!methodNames[method]||!effectiveDate||effectiveDate>day())){warning='Confirme a forma e a data real do recebimento.';return false}
  if(!paid&&(!name||!validReceiptDue(due))){warning='Para receber depois, informe o nome do cliente e a data prevista.';return false}
  if(phone&&(phone.length<10||phone.length>11)){warning='Verifique o telefone ou deixe em branco.';return false}
  let client=null;if(name){const matches=db.clients.filter(c=>sameName(c.name,name));if(matches.length===1&&(!phone||onlyDigits(matches[0].phone)===phone))client=matches[0];else if(phone)client=ensureClientRef(name,phone)}
  let materials=Math.max(0,Number(f.get('materialCost'))||0);
  if(finSaleKind==='servico'){
   let s=db.services.find(x=>x.id===Number(f.get('serviceId'))&&!x.archived);if(!s){warning='Escolha um serviço ativo.';return false}
   let a={id:id(),clientId:client?.id,client:client?.name||name||'Cliente não informado',phone:client?.phone||phone||'',date:day(),time:'00:00',saleMethod:String(f.get('method')||''),service:s.name,serviceId:s.id,price:finRound(val),dur:s.dur,materialCost:finClean(f.get('materialCost'))!==''?finRound(materials):null,otherCost:s.otherCost??0,status:'done',source:'walkin',payments:which(paid,finRound(val)),paid,paidDate:paid?effectiveDate:undefined,dueDate:paid?undefined:due,...(method==='credito'?cardCashMeta(effectiveDate):{})};db.appts.push(a);
  }else{
   db.extras.push({id:id(),label:finClean(f.get('label'))||'Venda rápida',amount:finRound(val),materialCost:finSaleCost&&finClean(f.get('materialCost'))!==''?finRound(materials):null,client:name||null,clientId:client?.id,phone,kind:'quick',date:day(),saleMethod:String(f.get('method')||''),paid,payments:which(paid,finRound(val)),paidDate:paid?effectiveDate:undefined,dueDate:paid?undefined:due,...(method==='credito'?cardCashMeta(effectiveDate):{})});
  }
  finCategory=paid?'recebido':'receber';finForm='';finSaleCost=false;finNotice=method==='credito'?'Venda no crédito registrada. O repasse será considerado automaticamente na data calculada.':'Venda registrada sem duplicar lançamentos.';return true;
 }
 if(formId==='frmFinPay'&&finDetailRef){const [t,ref]=finDetailRef.split('|'),o=finRecord(t,ref);if(!o)return false;let amount=finRound(num('amount')),dt=String(f.get('date')||day()),remaining=balance(o);
  if(!(amount>0)||amount>remaining+0.001||!dt||dt>day()||!methodNames[method]){warning='Confira valor e data efetiva. Não é possível pagar mais que o saldo ou registrar uma data futura.';return false}
  if(t!=='expense'&&remaining-amount>0.005&&!validReceiptDue(String(f.get('nextDue')||o.dueDate||''))){warning='O valor restante precisa ter uma data prevista de recebimento.';return false}
  if(!Array.isArray(o.payments))o.payments=paymentsOf(o).map(p=>({...p}));o.payments.push({id:id(),amount,method,date:dt,...(t!=='expense'&&method==='credito'?cardCashMeta(dt):{})});o.paid=isPaid(o);if(o.paid)o.paidDate=dt;
  const next=String(f.get('nextDue')||'');if(next&&balance(o)>0.005){if(t==='expense')o.plannedDate=next;else o.dueDate=next;}
  db.finAudit ||= [];db.finAudit.unshift({id:id(),date:day(),ref:finDetailRef,message:`${t==='expense'?'Pagamento':'Recebimento'} de ${money(amount)} registrado em ${finDateShort(dt)}.`});finCategory=balance(o)>0.005?(t==='expense'?'pagar':'receber'):(t==='expense'?'pago':'recebido');finForm='';finNotice=`${t==='expense'?'Pagamento':'Recebimento'} salvo. Saldo restante: ${money(balance(o))}.`;return true;
 }
 if(formId==='frmFinPaymentEdit'&&finDetailRef){const [t,ref]=finDetailRef.split('|'),o=finRecord(t,ref);if(!o)return false;const current=paymentsOf(o),i=finEditPaymentIdx,p=current[i];if(!p)return false;const val=finRound(num('amount')),dt=String(f.get('date')||''),method=String(f.get('method')||'');const others=add(current.filter((_,j)=>j!==i),x=>Number(x.amount)||0);
  if(!(val>0)||others+val+appliedCredit(o)>finAmount(o)+0.005||!dt||dt>day()||!methodNames[method]){warning='Confirme a data e a forma de pagamento reais. A soma não pode superar o total.';return false}
  if(t!=='expense'&&finAmount(o)-others-val-appliedCredit(o)>0.005&&!validReceiptDue(String(f.get('nextDue')||o.dueDate||''))){warning='Informe a data prevista para o saldo restante.';return false}
  if(t!=='expense'&&validReceiptDue(f.get('nextDue')))o.dueDate=String(f.get('nextDue'));
  if(!Array.isArray(o.payments))o.payments=current.map(x=>({...x}));const before=money(o.payments[i].amount)+' em '+finDateShort(o.payments[i].date);o.payments[i]={...o.payments[i],id:o.payments[i].id||id(),amount:val,date:dt,method,...(t!=='expense'&&method==='credito'?cardCashMeta(dt):{cardCashDate:undefined,cardCashDays:undefined,cardCashDefault:undefined})};o.paid=isPaid(o);if(o.paid)o.paidDate=dt;else delete o.paidDate;
  db.finAudit ||= [];db.finAudit.unshift({id:id(),date:day(),ref:finDetailRef,message:`Pagamento corrigido: ${before} → ${money(val)} em ${finDateShort(dt)}.`});finForm='';finNotice='Pagamento corrigido sem duplicação.';return true;
 }
 if(formId==='frmFinReplan'&&finDetailRef){const [t,ref]=finDetailRef.split('|'),o=finRecord(t,ref);if(!o)return false;const dt=String(f.get('due')||'');if(!validReceiptDue(dt)||dt<day()){warning='Escolha uma data futura ou hoje.';return false}const prev=finDueDate(t,o);if(t==='expense')o.plannedDate=dt;else o.dueDate=dt;
  db.finAudit ||= [];db.finAudit.unshift({id:id(),date:day(),ref:finDetailRef,message:`Data combinada alterada de ${finDateShort(prev)} para ${finDateShort(dt)} (original preservada no histórico).`});finForm='';finNotice='Data planejada atualizada, mantendo o histórico.';return true;
 }
 if(formId==='frmFinCorrect'&&finDetailRef){const [t,ref]=finDetailRef.split('|'),o=finRecord(t,ref);if(!o)return false;const val=finRound(num('amount')),old=finAmount(o),due=String(f.get('due')||'');const label=finClean(f.get('label'));
  if(!(val>=amountPaid(o))||val<=0||(t!=='appt'&&!label)){warning='Valor inválido ou menor que o valor já pago. Corrija a baixa primeiro.';return false}
  if(t!=='expense'&&val-amountPaid(o)>0.005&&!validReceiptDue(due||o.dueDate)){warning='Informe a data prevista para o recebimento pendente.';return false}
  if(t==='appt')o.price=val;else{o.amount=val;o.label=label;}if(due){if(t==='expense')o.plannedDate=due;else o.dueDate=due;}o.paid=isPaid(o);
  db.finAudit ||= [];db.finAudit.unshift({id:id(),date:day(),ref:finDetailRef,message:`Correção: valor de ${money(old)} para ${money(val)}${due?' · data '+finDateShort(due):''}.`});finForm='';finNotice='Lançamento corrigido com registro no histórico.';return true;
 }
 if(formId==='frmFinPix'){
  const key=finClean(f.get('pixKey')),pixType=String(f.get('pixType')||'email');
  if(key&&key.length<5){warning='Confira a chave Pix informada.';return false}
  db.settings.pixType=pixType;db.settings.pixKey=key;finNotice='Chave Pix salva nas configurações.';warning='Chave Pix salva.';return true;
 }
 return false;
}


/* MeuRitmo v0.9 — Resultados Guiados. All calculations share the finance transactions. */
let resDayCashOpen='';
let resPeriod='mes',resAnchor=day(),resOpen='servicos',resCashOpen='',resCashPendingOpen=false,resCostOpen='',resCostRepairOpen=false,resCompareA=uiState.resCompareA||'2026-09',resCompareB=uiState.resCompareB||'2026-10',resCompareDone=uiState.resCompareDone!==false;let resServicesCoverOpen=false;
const resN=v=>Number.isFinite(Number(v))?Number(v):0;
const resRound=v=>Math.round((v+Number.EPSILON)*100)/100;
const resDate=d=>new Date(d+'T12:00:00');
const resISO=d=>iso(d);
const resShift=(date,period,delta)=>{
 const dt=resDate(date);
 if(period==='dia')dt.setDate(dt.getDate()+delta);
 if(period==='semana')dt.setDate(dt.getDate()+7*delta);
 if(period==='mes'){const n=dt.getDate();dt.setDate(1);dt.setMonth(dt.getMonth()+delta);dt.setDate(Math.min(n,new Date(dt.getFullYear(),dt.getMonth()+1,0).getDate()));}
 return resISO(dt);
};
const resBounds=(date,period,partial=true)=>{
 const d=resDate(date),start=resDate(date),end=resDate(date);
 if(period==='semana'){const delta=(d.getDay()+6)%7;start.setDate(d.getDate()-delta);end.setDate(start.getDate()+6);}
 if(period==='mes'){start.setDate(1);end.setMonth(d.getMonth()+1,0);}
 const first=resISO(start),last=resISO(end),max=partial?([last,day()].sort()[0]):last;
 return {start:first,end:last,cutoff:max};
};
const resIn=(date,b)=>!!date&&date>=b.start&&date<=b.cutoff;
const resTitle=(b,p)=>p==='dia'?resDate(b.start).toLocaleDateString('pt-BR',{day:'2-digit',month:'long',year:'numeric'}):p==='semana'?`${resDate(b.start).toLocaleDateString('pt-BR',{day:'2-digit',month:'short'})} – ${resDate(b.end).toLocaleDateString('pt-BR',{day:'2-digit',month:'short',year:'numeric'})}`:resDate(b.start).toLocaleDateString('pt-BR',{month:'long',year:'numeric'});
const resAllSales=()=>[
 ...db.appts.filter(a=>a.status==='done').map(a=>({...a,resKind:'servico',resSaleDate:a.date,resValue:resN(a.price),resMaterial:a.materialCost,resOtherCost:a.otherCost??0,resLabel:a.service,raw:a})),
 ...db.extras.map(e=>({...e,resKind:'avulsa',resSaleDate:e.date,resValue:resN(e.amount),resMaterial:e.materialCost,resOtherCost:0,resLabel:e.label||'Venda rápida',raw:e}))
];
const resPayments=(kind)=>{
 const src=kind==='expense'?db.expenses:[...db.appts,...db.extras];
 // Cash includes deposits on planned/cancelled appointments even if the service was not performed.
 return src.flatMap(o=>cashEntries(o,kind==='expense').map((p,i)=>({kind,record:o,index:i,amount:resN(p.amount),method:p.method||'nao',date:p.date})));
};
const resNormalizeMethod=k=>['pix','debito','credito','dinheiro','outro'].includes(k)?k:'nao';
const resMethod=(s)=>{
 if(s.saleMethod)return resNormalizeMethod(s.saleMethod);
 const ps=paymentsOf(s.raw);
 // Do not infer how a still-unpaid portion will be paid.
 if(balance(s.raw)>0.005)return 'nao';
 const forms=[...new Set(ps.map(p=>p.method).filter(Boolean))];
 return forms.length===1?resNormalizeMethod(forms[0]):'nao';
};
const resGroupMethod=(rows,valueFn)=>{
 const map={};rows.forEach(r=>{const k=resMethod(r);map[k]=(map[k]||0)+valueFn(r)});return Object.entries(map).sort((a,b)=>b[1]-a[1]);
};
const resLabelMethod={pix:'Pix',dinheiro:'Dinheiro',debito:'Débito',credito:'Crédito',outro:'Outro',nao:'Não informado'};
const resCostType=e=>['fixo','variavel','materiais','retirada','reembolso'].includes(e.costType)?e.costType:'variavel';
const resMaterialKnown=v=>v!==null&&v!==undefined&&String(v).trim()!==''&&Number.isFinite(Number(v))&&Number(v)>=0;
// v0.9.16 — Corrigir automaticamente SOMENTE atendimentos concluídos sem custo
// no mês corrente. O custo explicitamente zero é conhecido, e valores anteriores
// (inclusive meses passados) ficam intactos. "oldName" cobre registros legados
// ainda sem serviceId quando o cadastro é renomeado no mesmo salvamento.
function resApplyCurrentMissingMaterial(serviceId,serviceName,materialCost,oldName=serviceName){
 if(!resMaterialKnown(materialCost))return 0;
 const month=day().slice(0,7);let updated=0;
 db.appts.forEach(a=>{
  if(a.status!=='done'||String(a.date||'').slice(0,7)!==month||resMaterialKnown(a.materialCost))return;
  const byId=a.serviceId!=null&&String(a.serviceId)===String(serviceId);
  const legacyName=a.serviceId==null&&(String(a.service)===String(serviceName)||String(a.service)===String(oldName));
  if(byId||legacyName){a.materialCost=resRound(Number(materialCost));updated++;}
 });
 return updated;
}

const resCostMonthDate=e=>e.resultDate||e.dueDate;
function resSnapshot(bounds){
 const sales=resAllSales().filter(s=>resIn(s.resSaleDate,bounds));
 const incomes=cashReceipts().filter(p=>resIn(p.date,bounds));
 const expenses=resPayments('expense').filter(p=>resIn(p.date,bounds));
 // Fixed obligations belong to the reference month even when unpaid or due later in that month.
 const costs=db.expenses.filter(e=>{const ref=resCostMonthDate(e);return ref&&ref>=bounds.start&&ref<=(resCostType(e)==='fixo'?bounds.end:bounds.cutoff)});
 const materials=resRound(add(sales.filter(s=>resMaterialKnown(s.resMaterial)),s=>resN(s.resMaterial)));
 const unknownSales=sales.filter(s=>!resMaterialKnown(s.resMaterial));
 const unknownMaterials=unknownSales.length;
 const otherServiceCosts=resRound(add(sales.filter(s=>s.resKind==='servico'),s=>resN(s.resOtherCost)));
 const costMap={fixo:0,variavel:0,materiais:0,retirada:0,reembolso:0};costs.forEach(e=>{costMap[resCostType(e)]+=resN(e.amount)});
 Object.keys(costMap).forEach(k=>costMap[k]=resRound(costMap[k]));
 const salesValue=resRound(add(sales,s=>s.resValue)),inValue=resRound(add(incomes,p=>p.amount)),outValue=resRound(add(expenses,p=>p.amount));
 const otherCosts=resRound(costMap.variavel+otherServiceCosts),operatingCosts=resRound(costMap.fixo+costMap.variavel);
 const totalCosts=resRound(costMap.fixo+materials+otherCosts),canEstimate=unknownMaterials===0;
 const estimatedResult=canEstimate?resRound(salesValue-totalCosts):null;
 const creditUnknown=creditLegacyUnknown(bounds),cashReliable=creditUnknown===0;
 return {bounds,sales,incomes,expenses,costs,salesValue,inValue,outValue,operatingCosts,materials,otherServiceCosts,otherCosts,totalCosts,unknownSales,unknownMaterials,canEstimate,costMap,estimatedResult,cashVariation:cashReliable?resRound(inValue-outValue):null,creditUnknown,cashReliable};
}
// Historical card records are never silently migrated or re-dated.
const resCurrent=()=>resSnapshot(resBounds(resAnchor,resPeriod));
function resComparative(b){
 const priorAnchor=resShift(b.start,'mes',-1),prior=resBounds(priorAnchor,'mes',false),currentEnd=resDate(b.cutoff),lastDay=resDate(b.end),isCurrent=b.cutoff<b.end;
 if(isCurrent){const elapsed=currentEnd.getDate();const pEnd=resDate(prior.start);pEnd.setDate(Math.min(elapsed,new Date(pEnd.getFullYear(),pEnd.getMonth()+1,0).getDate()));prior.cutoff=resISO(pEnd);}
 return resSnapshot(prior);
}

// v0.9.18 — Eligible months are closed calendar months with recorded
// sales or operating expenses. An entirely empty month isn't silently claimed
// to have been verified; absent transactions cannot be inferred by software.
const resComparePreviousMonth=()=>resShift(day().slice(0,7)+'-01','mes',-1).slice(0,7);
const resCompareMonthLabel=m=>resDate(m+'-01').toLocaleDateString('pt-BR',{month:'long',year:'numeric'});
function resCompareEligibleMonths(){
 const latest=resComparePreviousMonth(),months=new Set();
 resAllSales().forEach(s=>{const m=String(s.resSaleDate||'').slice(0,7);if(/^\d{4}-\d{2}$/.test(m)&&m<=latest)months.add(m)});
 db.expenses.forEach(e=>{const m=String(resCostMonthDate(e)||'').slice(0,7);if(/^\d{4}-\d{2}$/.test(m)&&m<=latest)months.add(m)});
 return [...months].sort().reverse();
}
const resCompareRound2=n=>resRound(n);
function resCompareChange(prev,next){
 const delta=resCompareRound2(next-prev);
 const percent=prev>0&&next>=0?resCompareRound2(delta/prev*100):null;
 return {delta,percent};
}
function resComparePercent(v){return v===null?'—':(v>0?'+':'')+v.toLocaleString('pt-BR',{maximumFractionDigits:1})+'%'}
function resCompareDeltaText(n){return (n>0?'Aumento de ':n<0?'Redução de ':'Sem alteração · ')+money(Math.abs(n));}
function resCompareCard(name,prior,later,priorMonth,laterMonth,kind){
 const a=resCompareChange(prior,later),overall=Math.abs(prior)+Math.abs(later);
 const left=overall>0?Math.abs(prior)/overall*100:0,right=overall>0?Math.abs(later)/overall*100:0;
 const favourable=kind==='costs'?a.delta<0:a.delta>0;
 const negative=kind==='costs'?a.delta>0:a.delta<0;
 const pclass=favourable?'good':negative?'bad':'';
 const pctText=a.percent===null?'Variação %: —':resComparePercent(a.percent);
 const signNote=kind==='result'&&(prior<0||later<0)?'<p class="res-compare-note">Nesta barra, o tamanho representa o valor absoluto. O sinal de cada resultado mostra lucro ou prejuízo.</p>':'';
 return `<div class="res-compare-card"><div class="res-compare-card-head"><b>${safe(name)}</b><span class="res-compare-percent ${pclass}">${pctText}</span></div>
 <div class="res-compare-track" aria-label="${safe(name)}: ${safe(resCompareMonthLabel(priorMonth))} ${money(prior)}, ${safe(resCompareMonthLabel(laterMonth))} ${money(later)}"><span class="older" style="width:${left.toFixed(4)}%"></span><span class="newer" style="width:${right.toFixed(4)}%"></span></div>
 <div class="res-compare-values"><div><small>${safe(resCompareMonthLabel(priorMonth))}</small><strong>${money(prior)}</strong></div><div><small>${safe(resCompareMonthLabel(laterMonth))}</small><strong>${money(later)}</strong></div></div>
 <div class="res-compare-change"><span>Variação entre os meses</span><strong>${resCompareDeltaText(a.delta)}</strong></div>${signNote}</div>`;
}
// Attribution is arithmetic (Δresultado = Δvendas − Δcustos), not a diagnosis
// of the underlying reasons for selling more or spending more.
function resCompareExplanation(oldSnap,newSnap){
 const ds=resCompareRound2(newSnap.salesValue-oldSnap.salesValue);
 const dc=resCompareRound2(newSnap.totalCosts-oldSnap.totalCosts);
 const dr=resCompareRound2(newSnap.estimatedResult-oldSnap.estimatedResult);
 const eps=0.005;let title,body,factor,reason,cls='';
 if(Math.abs(dr)<=eps){
  title='Por que seu resultado ficou igual?';
  body=Math.abs(ds)<=eps&&Math.abs(dc)<=eps?'As vendas e os custos permaneceram iguais nos dois meses.':'As mudanças nas vendas e nos custos se compensaram. Por isso, o resultado final ficou igual.';
  factor='Vendas e custos se compensaram';reason='Nenhum fator predominou no resultado.';
 }else{
  const improved=dr>0;
  title=improved?'Por que seu resultado melhorou?':'Por que seu resultado piorou?';
  if(ds>eps&&dc>eps)body=improved?'As vendas aumentaram mais, em reais, que os custos. Esse ganho elevou o resultado.':'Apesar de vender mais, os custos aumentaram ainda mais e reduziram o resultado.';
  else if(ds< -eps&&dc< -eps)body=improved?'Mesmo vendendo menos, a redução dos custos foi maior que a queda nas vendas. Isso melhorou o resultado.':'Embora os custos tenham caído, a redução das vendas foi maior e o resultado piorou.';
  else if(ds>eps&&dc< -eps)body='O negócio vendeu mais e gastou menos. As duas mudanças contribuíram para melhorar o resultado.';
  else if(ds< -eps&&dc>eps)body='O negócio vendeu menos e gastou mais. As duas mudanças contribuíram para piorar o resultado.';
  else if(ds>eps)body=improved?'As vendas aumentaram e puxaram o resultado para cima.':'As vendas aumentaram, mas não foram suficientes para evitar a queda do resultado.';
  else if(ds< -eps)body=improved?'Apesar da queda nas vendas, a redução de custos ajudou a melhorar o resultado.':'A queda nas vendas diminuiu o resultado.';
  else if(dc>eps)body='Os custos aumentaram sem crescimento das vendas, reduzindo o resultado.';
  else if(dc< -eps)body='A redução dos custos melhorou o resultado, mesmo sem aumento nas vendas.';
  else body='A diferença entre vendas e custos explica a mudança do resultado.';
  // Compare absolute impact in BRL; comparing only percentages would be misleading.
  if(Math.abs(Math.abs(ds)-Math.abs(dc))<=eps){factor='Vendas e custos';reason='As duas variações tiveram o mesmo peso absoluto.';}
  else if(Math.abs(ds)>Math.abs(dc)){factor=ds>0?'Aumento das vendas':'Redução das vendas';reason=`Impacto nas vendas: ${money(Math.abs(ds))}.`;}
  else {factor=dc>0?'Aumento dos custos':'Redução dos custos';reason=`Impacto dos custos: ${money(Math.abs(dc))}.`;}
  cls=improved?'good':'bad';
 }
 return `<div class="res-guide"><div class="res-guide-head"><span>✧</span><b>${safe(title)}</b></div><p>${safe(body)}</p><div class="res-compare-cause"><small>${dr>eps?'Principal fator que ajudou seu resultado':dr< -eps?'Principal fator que prejudicou seu resultado':'Fatores que explicam a estabilidade'}</small><strong class="${cls}">${safe(factor)}</strong><p>${safe(reason)}</p></div></div>`;
}
function resCompareView(){
 const eligible=resCompareEligibleMonths(),nowMonth=day().slice(0,7),nextMonth=resShift(nowMonth+'-01','mes',1);
 const availableFrom=nextMonth.slice(8,10)+'/'+nextMonth.slice(5,7)+'/'+nextMonth.slice(0,4);
 const currentName=resCompareMonthLabel(nowMonth);
 if(!eligible.includes(resCompareA))resCompareA=eligible[1]||eligible[0]||'';
 if(!eligible.includes(resCompareB))resCompareB=eligible[0]||'';
 const options=eligible.map(m=>`<option value="${m}">${safe(resCompareMonthLabel(m))}</option>`).join('');
 const pick=(id,label,value)=>`<label for="${id}">${label}<select id="${id}" ${eligible.length<2?'disabled':''}>${eligible.map(m=>`<option value="${m}" ${m===value?'selected':''}>${safe(resCompareMonthLabel(m))}</option>`).join('')}</select></label>`;
 const enough=eligible.length>=2,distinct=enough&&resCompareA!==resCompareB;
 const top=`<h3>Compare meses encerrados</h3><p class="res-compare-intro">Selecione dois meses encerrados com registros. O mais antigo será mostrado primeiro. O mês atual não entra nesta comparação.</p>
  <div class="res-compare-availability">⌁ ${safe(currentName)} ainda está em andamento e poderá ser comparado a partir de <b>${availableFrom}</b>, quando houver outro mês encerrado com registros.</div>
  ${enough?`<div class="res-compare-choose">${pick('resCompareA','Primeiro mês',resCompareA)}${pick('resCompareB','Segundo mês',resCompareB)}</div><button type="button" class="res-compare-submit" data-act="resCompareRun" ${distinct?'':'disabled'}>Fazer comparação</button>${distinct?'':'<p class="res-compare-note">Escolha dois meses diferentes.</p>'}`:'<div class="res-not-ready"><b>Comparação ainda indisponível.</b><p>Precisamos de pelo menos dois meses encerrados com lançamentos registrados para comparar. Quando houver histórico suficiente, a seleção aparecerá aqui.</p></div>'}`;
 if(!enough||!distinct||!resCompareDone)return top;
 const [older,newer]=[resCompareA,resCompareB].sort();
 const o=resSnapshot(resBounds(older+'-01','mes',false)),n=resSnapshot(resBounds(newer+'-01','mes',false));
 const missing=[{month:older,snap:o},{month:newer,snap:n}].filter(x=>!x.snap.canEstimate);
 if(missing.length){
   return top+`<div class="res-compare-warning" role="alert"><b>Comparação indisponível — informações faltando</b><p>Para uma comparação confiável, complete os custos de materiais dos serviços realizados nestes meses:</p><ul>${missing.map(x=>`<li><b>${safe(resCompareMonthLabel(x.month))}:</b> ${x.snap.unknownMaterials} venda(s) com custo de materiais não informado.</li>`).join('')}</ul><p>Se o mês anterior já estiver encerrado, os registros históricos não serão alterados automaticamente. Consulte os lançamentos do período para corrigir os dados faltantes. Você pode escolher outros dois meses completos.</p></div>`;
 }
 return top+`<div class="res-compare-results"><p class="res-compare-intro">De <b>${safe(resCompareMonthLabel(older))}</b> para <b>${safe(resCompareMonthLabel(newer))}</b>. Cinza: mês anterior; azul: mês posterior.</p>
 ${resCompareCard('Vendas realizadas',o.salesValue,n.salesValue,older,newer,'sales')}
 ${resCompareCard('Custos do período',o.totalCosts,n.totalCosts,older,newer,'costs')}
 ${resCompareCard('Resultado estimado',o.estimatedResult,n.estimatedResult,older,newer,'result')}
 ${resCompareExplanation(o,n)}<p class="res-compare-note">Análise baseada somente nos dados registrados. Gastos ou vendas que não foram lançados não podem ser identificados pelo aplicativo.</p></div>`;
}
const resBar=(name,value,max,index=0)=>{const palette=[['#2f7d53','#8fc9a3'],['#2c6f79','#73bfc8'],['#7d8d2d','#b8d45d'],['#8a6a2a','#e3b86a'],['#5f6d87','#9cb0d3']];const pair=palette[index%palette.length];const pct=Math.max(0,Math.min(100,max>0?value/max*100:0));return `<div class="res-bar-line" style="--fill1:${pair[0]};--fill2:${pair[1]}"><div class="res-bar-meta"><span>${safe(name)}</span><b>${money(value)}</b></div><div class="res-track"><span style="width:${pct}%"></span></div><div class="res-percent">${pct.toLocaleString('pt-BR',{maximumFractionDigits:0})}% da maior barra</div></div>`;};
const resChart=(rows,empty='Ainda não há informações para este gráfico.')=>{
 if(!rows.length||!rows.some(([,v])=>v>0))return `<p class="res-muted">${safe(empty)}</p>`;
 const max=Math.max(...rows.map(([,v])=>v));return `<div class="res-bars">${rows.map(([name,val],i)=>resBar(name,val,max,i)).join('')}</div>`;
};
const resSectionMeta=[['recebimentos','Vendas e recebimentos','Como você vendeu e quem ficou de pagar depois','▰'],['custos','Entenda seus custos','Fixos, variáveis e materiais utilizados','▤'],['resultado','Seu resultado','Como as vendas e os custos formaram o resultado','↗'],['caixa','Entradas e saídas','Movimentação registrada neste mês','◇'],['evolucao','Comparar meses','Vendas, custos e os fatores do resultado','▥'],['servicos','Seus serviços','Contribuição por hora e campeão do mês','✦']];
const resGuide=(head,body)=>`<div class="res-guide"><div class="res-guide-head"><span>✧</span><b>${safe(head)}</b></div><p>${body}</p></div>`;
const resLine=(name,value)=>`<div class="res-line"><span>${safe(name)}</span><b>${money(value)}</b></div>`;
const resPct=(a,b)=>b>0?`${((a/b-1)*100)>=0?'+':''}${((a/b-1)*100).toLocaleString('pt-BR',{maximumFractionDigits:1})}%`:null;
const resBusinessDay=d=>{
 const mmdd=String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
 const fixed=new Set(['01-01','04-21','05-01','09-07','10-12','11-02','11-15','11-20','12-25']);
 return d.getDay()!==0&&d.getDay()!==6&&!fixed.has(mmdd);
};
function cardConfiguredPolicy(){
 const raw=db.settings.cardTermDays;
 if(raw!==undefined&&raw!==null&&String(raw).trim()!==''&&Number.isInteger(Number(raw))&&Number(raw)>=0&&Number(raw)<=365)return {days:Number(raw),type:'calendar',defaulted:Number(raw)===30&&!db.settings.cardTermCustomized};
 // Honor terms already chosen in older versions, before the numeric field was added.
 if(raw===undefined||raw===null){const legacy=db.settings.cardTerm;
  if(legacy==='d0')return {days:0,type:'calendar',defaulted:false};
  if(legacy==='d1u'||legacy==='d2u')return {days:legacy==='d1u'?1:2,type:'business',defaulted:false};
  if(legacy==='d14'||legacy==='d30')return {days:legacy==='d14'?14:30,type:'calendar',defaulted:false};
 }
 return {days:30,type:'calendar',defaulted:true};
}
function cardPayoutFor(chargeDate,policy=cardConfiguredPolicy()){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(String(chargeDate||'')))return null;
 const d=resDate(chargeDate);let remaining=policy.days;
 if(policy.type==='business')while(remaining>0){d.setDate(d.getDate()+1);if(resBusinessDay(d))remaining--;}
 else d.setDate(d.getDate()+remaining);
 return resISO(d);
}
function cardCashMeta(chargeDate){const policy=cardConfiguredPolicy();return {cardCashDate:cardPayoutFor(chargeDate,policy),cardCashDays:policy.days,cardCashDefault:policy.defaulted};}
function cardConfiguredDaysInput(){
 if(db.settings.cardTermDays!==undefined&&db.settings.cardTermDays!==null)return String(db.settings.cardTermDays);
 const p=cardConfiguredPolicy();return String(p.days);
}
// The presumed cash date is stored with NEW card charges, so a change to the
// operator configuration won't silently rewrite their history.
function resForecast(s){return s.raw?.cardCashDate||cardPayoutFor(s.resSaleDate);}
// When legacy records lack a saved settlement date, their cash month is
// unknown. Do not invent a date from the current 30-day configuration.
function creditLegacyUnknown(bounds){
 const problematic=[];
 [...db.appts.filter(a=>a.status==='done'||paymentsOf(a).length>0),...db.extras].forEach(o=>{
  const payments=paymentsOf(o),credit=o.saleMethod==='credito';
  const untrackedCreditPayment=payments.some(p=>(p.method==='credito'||(credit&&!p.method))&&p.amount>0&&(!p.cardCashDate||!/^(\d{4})-(\d{2})-(\d{2})$/.test(p.cardCashDate)));
  const unidentifiedOldSale=credit&&payments.length===0&&balance(o)>0.005;
  if(!untrackedCreditPayment&&!unidentifiedOldSale)return;
  const sourceDate=String(o.date||payments[0]?.date||'');
  if(sourceDate&&sourceDate<=bounds.cutoff)problematic.push(o);
 });
 return problematic.length;
}
function cashReceipts(){
 return [...db.appts,...db.extras].flatMap(o=>cashEntries(o).filter(p=>Number(p.amount)>0).map(p=>({
  kind:'income',record:o,amount:resN(p.amount),method:p.method||'outro',date:p.date,
  sourceDate:o.date||'',label:o.service||o.label||'Atendimento',assumed:false,defaultTerm:!!p.cardCashDefault
 })));
}
function resWithdrawal(){
 const conf=!!db.settings.cashComplete,op=String(db.settings.openingDate||''),raw=String(db.settings.openingBalance??''),startValue=Number(raw),safety=Number(db.settings.safetyReserve||0),other=Number(db.settings.otherReserve||0);
 if(!conf||!op||op>day()||raw===''||!Number.isFinite(startValue)||startValue<0||!Number.isFinite(safety)||safety<0||!Number.isFinite(other)||other<0)return {ready:false};
 const since={start:op,end:day(),cutoff:day()};
 const allIn=resPayments('income').filter(p=>resIn(p.date,since));
 const allOut=resPayments('expense').filter(p=>resIn(p.date,since));
 const received=add(allIn,p=>p.amount),out=add(allOut,p=>p.amount);
 const withdrawals=add(allOut.filter(p=>resCostType(p.record)==='retirada'),p=>p.amount);
 const paidOther=out-withdrawals;
 const balanceNow=resRound(startValue+received-paidOther-withdrawals);
 const next=resDate(day());next.setDate(next.getDate()+30);const end=resISO(next);
 const due=db.expenses.filter(e=>balance(e)>0.005&&((e.plannedDate||e.dueDate)||'9999')<=end);
 const obligations=add(due,e=>balance(e));
 const materialReserve=add(resAllSales().filter(s=>s.resKind==='servico'&&s.resSaleDate.slice(0,7)===day().slice(0,7)&&s.resSaleDate<=day()&&s.resMaterial!=null),s=>resN(s.resMaterial));
 const unknownMaterial=resAllSales().some(s=>s.resKind==='servico'&&s.resSaleDate.slice(0,7)===day().slice(0,7)&&s.resSaleDate<=day()&&s.resMaterial==null);
 // Do not claim a dependable suggestion while the needed material cost is missing.
 if(unknownMaterial)return {ready:false,why:'Há serviços sem custo de materiais informado neste mês.'};
 const free=Math.max(0,resRound(balanceNow-obligations-materialReserve-safety-other));
 return {ready:true,startValue,received,paidOther,withdrawals,balanceNow,obligations,materialReserve,safety,other,free};
}

/* v0.9.18 — Leitura dos serviços cadastrados versus contribuição observada. */
const resSvcNumber=v=>v!==null&&v!==undefined&&String(v).trim()!==''&&Number.isFinite(Number(v));
const resSvcRound=v=>resRound(v);
function resSvcTime(minutes){
 const n=Math.round(Number(minutes)||0),h=Math.floor(n/60),m=n%60;
 return h&&m?`${h}h${String(m).padStart(2,'0')}`:h?`${h}h`:`${m} min`;
}
function resSvcCatalog(){
 return db.services.map((s)=>{
  const ok=resSvcNumber(s.price)&&Number(s.price)>=0&&resMaterialKnown(s.materialCost)&&resSvcNumber(s.dur)&&Number(s.dur)>0&&(s.otherCost===null||s.otherCost===undefined||String(s.otherCost).trim()===''||(resSvcNumber(s.otherCost)&&Number(s.otherCost)>=0));
  const unit=ok?resSvcRound(Number(s.price)-Number(s.materialCost)-(Number(s.otherCost)||0)):null;
  return {id:s.id,name:String(s.name||'Serviço sem nome'),archived:!!s.archived,price:Number(s.price)||0,
   material:s.materialCost,other:Number(s.otherCost)||0,dur:Number(s.dur)||0,ok,unit,
   hourly:ok?resSvcRound(unit*60/Number(s.dur)):null};
 }).sort((a,b)=>{
  if(a.archived!==b.archived)return a.archived?1:-1;
  if(a.ok!==b.ok)return a.ok?-1:1;
  return (b.hourly??0)-(a.hourly??0)||a.name.localeCompare(b.name,'pt-BR');
 });
}
// v0.9.20 — Apenas serviços realmente cadastrados entram em Seus serviços.
// Venda avulsa permanece na análise de vendas gerais, não na classificação de serviços.
// Para registros legados sem serviceId, aceita-se nome EXATO de serviço único cadastrado.
function resSvcMonthly(x){
 const map=new Map();
 const normalize=name=>String(name||'').trim().toLocaleLowerCase('pt-BR');
 x.sales.filter(s=>s.resKind==='servico').forEach(s=>{
  const serviceId=s.raw?.serviceId;
  let catalog=null;
  if(serviceId!==null&&serviceId!==undefined&&String(serviceId).trim()!==''){
   catalog=db.services.find(item=>String(item.id)===String(serviceId))||null;
  }else{
   const matches=db.services.filter(item=>normalize(item.name)===normalize(s.resLabel));
   if(matches.length===1)catalog=matches[0];
  }
  if(!catalog)return; // Evento avulso / atendimento especial não cadastrado não integra o ranking.
  const key='id:'+String(catalog.id);
  if(!map.has(key))map.set(key,{name:catalog.name||'Serviço',count:0,sales:0,direct:0,unknown:0});
  const r=map.get(key);r.count++;r.sales+=resN(s.resValue);
  if(!resMaterialKnown(s.resMaterial))r.unknown++;
  else r.direct+=resN(s.resMaterial)+resN(s.resOtherCost);
 });
 return [...map.values()].map(s=>({...s,sales:resSvcRound(s.sales),direct:resSvcRound(s.direct),contribution:s.unknown?null:resSvcRound(s.sales-s.direct)}));
}
function resSvcView(x){
 const ranked=resSvcCatalog(),active=ranked.filter(s=>!s.archived),incomplete=active.filter(s=>!s.ok);
 const monthly=resSvcMonthly(x),unknownMonthly=monthly.filter(s=>s.unknown>0);
 const intro=`<p class="res-svc-intro">Veja qual serviço oferece maior contribuição por hora cadastrada e qual mais contribuiu no mês. Não é lucro líquido e não representa dinheiro já recebido.</p>`;
 if(!active.length)return intro+`<div class="res-svc-warning" role="status"><b>Cadastre seus serviços para começar.</b><p>Informe preço, custo de materiais e duração em Serviços. O MeuRitmo não inventa esses valores.</p></div>`;
 if(incomplete.length||unknownMonthly.length){
  const names=[...new Set([...incomplete.map(s=>s.name),...unknownMonthly.map(s=>s.name)])];
  return intro+`<div class="res-svc-warning" role="status"><b>Seus serviços — Em apuração</b><p>Não é possível apresentar uma classificação confiável porque faltam custos ou dados necessários em: <b>${safe(names.join(', '))}</b>.</p><p>Confira preço, custo de materiais e duração em Serviços. Se o custo de um atendimento antigo estiver ausente, ele também precisa ser corrigido. Não mostramos um ranking parcial.</p></div>`;
 }
 const full=ranked.filter(s=>s.ok),maxHour=Math.max(0,...active.map(s=>s.hourly||0));
 const recommended=active.find(s=>s.hourly>0)||null;
 const champion=monthly.length&&monthly.every(s=>s.unknown===0)?[...monthly].sort((a,b)=>b.contribution-a.contribution||b.sales-a.sales)[0]:null;
 const svcItems=full.map((s,i)=>{
  const share=maxHour>0?Math.min(100,Math.max(0,s.hourly)/maxHour*100):0;
  const top=!!recommended&&s.id===recommended.id&&!s.archived;
  return `<div class="res-svc-item ${top?'best':''}"><div class="res-svc-itemhead"><div class="res-svc-itemname"><span class="res-svc-rank">${i+1}º</span><b>${safe(s.name)}${s.archived?'<span class="res-svc-state">(arquivado)</span>':''}</b></div><strong class="res-svc-hour ${top?'best':s.hourly<0?'negative':''}">${money(s.hourly)}/h</strong></div><div class="res-svc-track" role="img" aria-label="${safe(s.name)}: ${money(s.hourly)} por hora"><div class="res-svc-fill" style="width:${share.toFixed(2)}%"></div></div><div class="res-svc-itemdetail"><span>Preço ${money(s.price)}</span><span>Custos diretos ${money(Number(s.material)+s.other)}</span><span>${resSvcTime(s.dur)}/atendimento</span></div></div>`;
 }).join('');
 const noSale=monthly.length===0;
 const championHTML=noSale?'<div class="res-svc-award"><small>Nenhum serviço realizado neste mês</small><p>O ranking cadastrado continua disponível, mas ainda não existe um campeão do período.</p></div>'
  :!champion?'<div class="res-svc-warning">Em apuração: falta custo direto em atendimentos realizados neste mês.</div>'
  :champion.contribution<=0?'<div class="res-svc-award"><small>Sem contribuição positiva no mês</small><p>Os serviços realizados não geraram contribuição positiva depois dos custos diretos cadastrados. Confira preços e custos antes de tomar decisões.</p></div>'
  :`<div class="res-svc-award"><small>Maior contribuição total entre os serviços realizados</small><div class="name">${safe(champion.name)}</div><strong class="total">${money(champion.contribution)}</strong><p>${champion.count} atendimento(s) · Vendas ${money(champion.sales)} · Custos diretos ${money(champion.direct)}</p></div>`;
 let guidance;
 if(!recommended)guidance='Nenhum serviço ativo tem contribuição positiva por hora nos valores cadastrados. Revise os preços e os custos para avaliar suas opções.';
 else if(!champion||champion.contribution<=0)guidance=`${recommended.name} apresenta a maior contribuição por hora cadastrada (${money(recommended.hourly)}/h). Isso não garante procura nem disponibilidade na agenda.`;
 else if(champion.name===recommended.name)guidance=`${recommended.name} lidera tanto por contribuição por hora quanto pela contribuição total do mês. Esse resultado considera as vendas e os custos informados, sem garantir que a procura continue igual.`;
 else guidance=`${champion.name} foi o serviço que mais contribuiu para o mês. Já ${recommended.name} apresenta a maior contribuição por hora cadastrada (${money(recommended.hourly)}/h). Se houver procura e horários disponíveis, oferecer mais esse serviço pode ajudar a aproveitar melhor o tempo de trabalho.`;
 const fixed=resSvcRound(x.costMap.fixo);
 let coverage;
 if(fixed<=0){coverage='<p class="res-svc-muted">Não há gastos fixos registrados para este mês. Confira o Financeiro: sem esses valores, não é possível calcular quantos atendimentos seriam necessários para cobri-los.</p>';}
 else {
  // v0.9.20 — Ordenar pelo menor número de atendimentos para cobrir os gastos fixos;
  // serviços sem contribuição positiva ficam no fim, pois nunca cobrem esse valor.
  const needed=s=>s.unit>0?Math.ceil((fixed-0.0000001)/s.unit):Infinity;
  const byCount=[...active].sort((a,b)=>needed(a)-needed(b)||a.name.localeCompare(b.name,'pt-BR'));
  coverage=`<div class="res-svc-cover-total"><span>Gastos fixos cadastrados neste mês</span><b>${money(fixed)}</b></div><p class="res-svc-muted">Do menor para o maior número de atendimentos necessários.</p>`+byCount.map(s=>{
   if(s.unit<=0)return `<div class="res-svc-cover-item"><div><b>${safe(s.name)}</b><small>Contribuição por atendimento: ${money(s.unit)}</small></div><span class="res-svc-cover-number" style="color:#a3584b">Não cobre</span></div>`;
   const count=needed(s),hours=count*s.dur;
   return `<div class="res-svc-cover-item"><div><b>${safe(s.name)}</b><small>${money(s.unit)} por atendimento · ${resSvcTime(hours)} de execução</small></div><span class="res-svc-cover-number">${count} atend.</span></div>`;
  }).join('')+`<p class="res-svc-muted">Estimativa: cada linha considera somente aquele serviço, usando preço e custos diretos cadastrados. Mostra o necessário para cobrir <b>apenas os gastos fixos registrados</b> — não considera outros gastos gerais, tempo ocioso, demanda futura nem confirma o lucro.</p>`;
 }
 return intro+`<h3 class="res-svc-heading">Quanto rende sua hora de trabalho?</h3><div class="res-svc-ranking">${svcItems}</div><p class="res-svc-muted">Valores estimados do catálogo atual. Serviços arquivados permanecem identificados no ranking; atendimentos antigos preservam seus próprios valores.</p>
 <h3 class="res-svc-heading">Campeão do mês</h3>${championHTML}
 <div class="res-svc-guidance"><h4>✧ Uma oportunidade para seu negócio</h4><p>${safe(guidance)}</p></div>
 <button type="button" class="res-svc-cover-toggle" data-act="resSvcCover" aria-expanded="${resServicesCoverOpen}"><span>Quantos atendimentos ajudam a cobrir seus gastos fixos?</span><span aria-hidden="true">${resServicesCoverOpen?'⌃':'⌄'}</span></button>${resServicesCoverOpen?`<div class="res-svc-cover-content">${coverage}</div>`:''}`;
}

function resDetails(name,x){
 if(name==='recebimentos'){
  // Duas missões, sem cruzar datas: (1) forma de VENDA escolhida pelo cliente;
  // (2) recebimentos das vendas PARA PAGAR DEPOIS (fiado), não repasses da maquininha.
  const b=x.bounds,asOf=b.cutoff,out=n=>money(resRound(n));
  const all=resAllSales();
  const paidUntil=(s,cutoff)=>add(paymentsOf(s.raw).filter(p=>p.date&&p.date<=cutoff),p=>resN(p.amount));
  const paidBefore=(s,cutoff)=>add(paymentsOf(s.raw).filter(p=>p.date&&p.date<cutoff),p=>resN(p.amount));
  const saleDayPaid=s=>paidUntil(s,s.resSaleDate||'0000-00-00');
  const labels={credito:'Crédito',debito:'Débito',pix:'Pix',dinheiro:'Dinheiro',fiado:'Para pagar depois',outro:'Outro'};
  const colors={credito:'#367e60',debito:'#3b88a1',pix:'#75b89d',dinheiro:'#9a91c6',fiado:'#d69e4f',outro:'#8a9a93'};
  const kind=s=>{
    const declared=resNormalizeMethod(s.raw.saleMethod||'');
    // Crédito/débito: o cliente utilizou o cartão na venda. Repasse bancário é outra análise.
    if(declared==='credito'||declared==='debito')return declared;
    // Não confundir pagamento antigo sem data confirmada com venda a prazo.
    if(paymentsOf(s.raw).some(p=>resN(p.amount)>0&&(!p.date||!methodNames[p.method])))return 'incompleto';
    // Se houve saldo sem quitação NA DATA da venda, o cliente ficou de pagar depois.
    if(saleDayPaid(s)+0.005<s.resValue)return 'fiado';
    if(declared!=='nao')return declared;
    const entries=paymentsOf(s.raw).filter(p=>p.date&&p.date<=s.resSaleDate&&p.method&&methodNames[p.method]);
    const distinct=[...new Set(entries.map(p=>p.method))];
    return distinct.length===1?distinct[0]:'incompleto';
  };
  const pct=(value,total)=>total>0?Math.max(0,Math.min(100,value/total*100)):0;
  const segmented=(values,total,keys)=>`<div class="resv-track" role="img" aria-label="${safe(keys.map(k=>labels[k]||k).join(', '))}">${keys.map(k=>{const v=values[k]||0;return `<span title="${safe(labels[k]||k)}: ${out(v)}" style="width:${pct(v,total)}%;background:${colors[k]||'#b7bdbc'}" aria-hidden="true"></span>`;}).join('')}</div>`;
  const legend=(items)=>`<div class="resv-legend">${items.filter(a=>a.value>0.005).map(a=>`<div class="resv-legend-item"><i class="resv-dot" style="background:${a.color}"></i><div><small>${safe(a.label)}</small><strong>${out(a.value)}</strong></div></div>`).join('')}</div>`;
  const soldBy={credito:0,debito:0,pix:0,dinheiro:0,fiado:0,outro:0};
  let missingSale=0;
  x.sales.forEach(s=>{const k=kind(s);if(k in soldBy)soldBy[k]+=s.resValue;else missingSale+=s.resValue;});
  const saleKeys=['credito','debito','pix','dinheiro','fiado','outro'];
  const saleItems=saleKeys.map(k=>({label:k==='credito'?'Crédito*':labels[k],value:soldBy[k],color:colors[k]}));
  const cardTotal=resRound(add(x.sales,s=>s.resValue));
  const creditGross=resRound(soldBy.credito);
  // No acompanhamento do fiado, crédito aprovado não é dívida do cliente.
  const fiadoAll=all.filter(s=>kind(s)==='fiado');
  const thisMonth=fiadoAll.filter(s=>resIn(s.resSaleDate,b));
  const older=fiadoAll.filter(s=>s.resSaleDate&&s.resSaleDate<b.start);
  let missingDue=0,missingDates=0;const dueRefs=new Map();
  const amounts=(arr,isOlder)=>{
    const total=resRound(add(arr,s=>isOlder?Math.max(0,s.resValue-paidBefore(s,b.start)):s.resValue));
    let received=0,late=0,month=0,future=0,undated=0;
    for(const s of arr){
      const entries=paymentsOf(s.raw);
      if(entries.some(p=>resN(p.amount)>0&&!p.date)){missingDates++;continue;}
      const paid=isOlder
        ?add(entries.filter(p=>p.date&&p.date>=b.start&&p.date<=asOf),p=>resN(p.amount))
        :paidUntil(s,asOf);
      received+=paid;
      const owed=isOlder?Math.max(0,s.resValue-paidBefore(s,b.start)-paid):Math.max(0,s.resValue-paid);
      if(owed<0.005)continue;
      const due=s.raw.dueDate;
      if(!validReceiptDue(due)){missingDue+=owed;undated+=owed;dueRefs.set((s.resKind==='servico'?'appt':'extra')+'|'+s.raw.id,s.resLabel);continue;}
      if(due<asOf)late+=owed;
      else if(due<=b.end)month+=owed;
      else future+=owed;
    }
    return {total:resRound(total),received:resRound(received),late:resRound(late),month:resRound(month),future:resRound(future),undated:resRound(undated)};
  };
  const cur=amounts(thisMonth,false),old=amounts(older,true);
  // Status do fiado: recebido, vencido e ainda a vencer são partes do mesmo total.
  const trackStatus=(title,sub,v)=>{
    const items=[
      {label:'Já recebido',value:v.received,color:'#3c966a'},
      {label:'Atrasado',value:v.late,color:'#c46258'},
      {label:'Previsto neste mês',value:v.month,color:'#d8ad62'},
      {label:'Previsto depois',value:v.future,color:'#6b9ac4'},
      {label:'Sem data definida',value:v.undated,color:'#849187'}
    ];
    return `<div class="resv-split"><div class="resv-split-top"><b>${safe(title)}</b><strong>${out(v.total)}</strong></div><div class="resv-track" role="img" aria-label="${safe(title)}">${items.map(k=>`<span style="width:${pct(k.value,v.total)}%;background:${k.color}" title="${safe(k.label)}: ${out(k.value)}"></span>`).join('')}</div>${legend(items)}<p class="resv-split-note">${safe(sub)}</p></div>`;
  };
  const currentReceived=cur.received,oldReceived=old.received;
  const invalid=missingSale>0.005||missingDue>0.005||missingDates>0;
  const currentScope=b.cutoff<b.end?'até a data consultada':'no mês selecionado';
  return `<section class="resv-card" aria-label="Vendas por forma de pagamento">
    <div class="resv-head"><div><b>Como você vendeu?</b><small>Vendas realizadas ${currentScope}</small></div><strong class="resv-value">${out(cardTotal)}</strong></div>
    ${segmented(soldBy,cardTotal,saleKeys)}${legend(saleItems)}
    ${creditGross>0?`<div class="resv-footnote">* Taxas e repasses da máquina serão tratados separadamente.</div>`:''}
    ${missingSale>0.005?`<div class="resv-data-alert"><b>Vendas antigas precisam de correção</b>Há ${out(missingSale)} sem forma de venda comprovada. Corrija o registro no Financeiro, sem inventar a forma.</div>`:''}
  </section>
  <section class="resv-card" aria-label="Recebimentos de vendas para pagar depois">
    <div class="resv-head"><div><b>Quem ficou de pagar depois?</b><small>Acompanhe só as vendas a prazo com o cliente, sem misturar repasse do cartão.</small></div></div>
    ${trackStatus('Vendas a prazo deste mês','Valores das vendas deste mês, recebidos ou com prazo registrado.',cur)}
    <div class="resv-divider"></div>
    ${trackStatus('Vendas a prazo de meses anteriores','Saldo que estava pendente quando este mês começou.',old)}
    ${invalid?`<div class="resv-data-alert" role="status"><b>Há registros antigos para revisar</b>${missingDates?'Existem pagamentos sem data confirmada. ':''}${missingDue>0.005?dueRefs.size+(dueRefs.size===1?' venda sem vencimento, totalizando ':' vendas sem vencimento, totalizando ')+out(missingDue)+'. ':''}O aplicativo não preencheu datas nem formas de pagamento por conta própria. ${dueRefs.size?[...dueRefs].map(([ref,label])=>btn('finSetReceiptDue:'+ref,'Definir data · '+safe(label),'outline mini')).join(' '):missingDates?btn('resFixData','Corrigir no Financeiro','outline mini'):''}</div>`:''}
  </section>`;
 }
 if(name==='custos'){
  const groups=[['fixo','Contas do negócio',x.costMap.fixo,'#7d94a5','▦'],['material','Materiais utilizados',x.materials,'#60a58d','◈'],['outros','Outros gastos',x.otherCosts,'#d3a366','✧']];
  const costPct=n=>x.totalCosts>0?Math.max(0,Math.min(100,n/x.totalCosts*100)):0;
  const fixed=x.costs.filter(e=>resCostType(e)==='fixo').sort((a,b)=>String(a.label).localeCompare(String(b.label),'pt-BR'));
  const paidAtEnd=e=>resRound(add(paymentsOf(e).filter(p=>p.date&&p.date<=x.bounds.cutoff),p=>resN(p.amount)));
  const statusAtEnd=e=>paidAtEnd(e)+.005<resN(e.amount)?paidAtEnd(e)>0.005?'Parcialmente pago · Pendente':'Pendente':'Pago';
  const otherGeneral=x.costs.filter(e=>resCostType(e)==='variavel').sort((a,b)=>String(a.label).localeCompare(String(b.label),'pt-BR'));
  const aggregate=(sales,kind)=>{const result=new Map();sales.forEach(s=>{const key=(s.resKind==='avulsa'?'Avulsa: ':'')+String(s.resLabel||'Serviço');let a=result.get(key);if(!a){a={name:key,count:0,total:0,units:[],missing:0};result.set(key,a);}a.count++;const raw=kind==='material'?s.resMaterial:s.resOtherCost;if(kind==='material'&&!resMaterialKnown(raw)){a.missing++;return;}const v=resN(raw);a.total+=v;a.units.push(v);});return [...result.values()].sort((a,b)=>b.total-a.total||a.name.localeCompare(b.name,'pt-BR'));};
  const matRows=aggregate(x.sales,'material');
  const otherRows=aggregate(x.sales.filter(s=>s.resKind==='servico'),'outros').filter(a=>a.total>0.005);
  const details=(key)=>{
   if(key==='fixo')return fixed.length?fixed.map(e=>`<div class="res-cost-detail-line"><span>${safe(e.label)}<small>${statusAtEnd(e)}</small></span><strong>${money(resN(e.amount))}</strong></div>`).join(''):'<p class="res-muted">Nenhum gasto fixo registrado neste mês.</p>';
   if(key==='material')return matRows.length?matRows.map(r=>{const same=r.units.length>0&&r.units.every(n=>Math.abs(n-r.units[0])<0.005);const calc=same?`${r.units.length} × ${money(r.units[0])}`:`${r.units.length} serviço(s) com custos registrados`;return `<div class="res-cost-detail-line"><span>${safe(r.name)}<small>${calc}${r.missing?` · ${r.missing} sem custo informado`:''}</small></span><strong>${r.missing?'Em apuração':money(resRound(r.total))}</strong></div>`}).join(''):'<p class="res-muted">Ainda não há materiais utilizados registrados neste mês.</p>';
   const html=otherRows.map(r=>{const same=r.units.length>0&&r.units.every(n=>Math.abs(n-r.units[0])<0.005);return `<div class="res-cost-detail-line"><span>${safe(r.name)}<small>${same?`${r.count} × ${money(r.units[0])}`:`${r.count} serviço(s) realizados`}</small></span><strong>${money(resRound(r.total))}</strong></div>`}).join('');
   const manual=otherGeneral.map(e=>`<div class="res-cost-detail-line"><span>${safe(e.label)}<small>Gasto geral do Financeiro${statusAtEnd(e)==='Pago'?'':' · Pendente'}</small></span><strong>${money(resN(e.amount))}</strong></div>`).join('');
   return (html||manual)?html+manual:'<p class="res-muted">Nenhum outro gasto registrado neste mês.</p>';
  };
  const tiles=groups.map(([key,label,value,color,ico])=>`<div class="res-cost-tile"><button type="button" class="res-cost-trigger" data-act="resCostGroup:${key}" aria-expanded="${resCostOpen===key}"><span class="res-cost-icon" style="--cost-color:${color}">${ico}</span><span class="res-cost-label"><b>${label}</b><small>${x.canEstimate&&x.totalCosts>0?Math.round(costPct(value))+'% do total':key==='material'&&x.unknownMaterials?'Custos por completar':'Toque para ver detalhes'}</small></span><strong class="${key==='material'&&!x.canEstimate?'res-cost-incomplete':''}">${key==='material'&&!x.canEstimate?'Em apuração':money(value)}</strong><span class="res-cost-chevron">${resCostOpen===key?'⌃':'⌄'}</span></button>${resCostOpen===key?`<div class="res-cost-details">${details(key)}</div>`:''}</div>`).join('');
  const unknownGroups=()=>{const groups=new Map();x.unknownSales.forEach(s=>{const id=s.resKind+'|'+(s.resKind==='servico'?s.raw.serviceId||s.resLabel:s.resLabel);if(!groups.has(id))groups.set(id,{label:s.resLabel,kind:s.resKind,records:[]});groups.get(id).records.push(s);});return [...groups.values()];};
  const missing=unknownGroups();
  const canRepairHere=resPeriod==='mes'&&x.bounds.start.slice(0,7)===day().slice(0,7);
  const repair=missing.length?`<div class="res-cost-warning"><b>Complete os custos dos seus serviços</b><p>${x.unknownMaterials} venda(s) sem custo de material informado. Sem esse dado, os custos totais e o resultado ficam em apuração.</p>${canRepairHere?btn('resCostRepair','Informar custos faltantes','outline mini'):'<p>Este mês anterior foi preservado. Alterar o catálogo não modifica automaticamente seus registros.</p>'}${canRepairHere&&resCostRepairOpen?`<form id="frmResCostRepair"><p class="res-muted">Informe um custo estimado por venda para cada tipo. R$ 0 significa que não usou materiais. A correção vale apenas para registros incompletos deste mês. Se o serviço estiver sem custo no catálogo, ele será atualizado para os próximos atendimentos.</p>${missing.map((g,i)=>`<label class="res-cost-repair-line"><span>${safe(g.label)}<small>${g.records.length} registro(s) sem custo</small></span><input type="number" min="0" step="0.01" name="cost${i}" placeholder="R$ por venda" required></label>`).join('')}<button class="btn" type="submit">Aplicar aos registros sem custo</button></form>`:''}</div>`:'';
  return `<div class="res-cost-summary"><div class="res-cost-summary-top"><span>Custos do período</span><strong class="${x.canEstimate?'':'res-cost-incomplete'}">${x.canEstimate?money(x.totalCosts):'Em apuração'}</strong></div>${x.canEstimate&&x.totalCosts>0?`<div class="res-cost-stack" role="img" aria-label="Distribuição de custos: gastos fixos, materiais e outros gastos">${groups.map(([k,label,val,color])=>`<span style="width:${costPct(val)}%;background:${color}" title="${label}: ${money(val)}"></span>`).join('')}</div>`:''}${!x.canEstimate?'<p class="res-muted">Complete os custos de materiais para visualizar a distribuição total.</p>':''}</div>${tiles}${repair}${x.costMap.materiais>0.005?`<p class="res-cost-footnote">Compras de materiais registradas no Financeiro: ${money(x.costMap.materiais)}. São saídas de dinheiro, não material consumido automaticamente.</p>`:''}`;
 }
 if(name==='resultado'){
  if(!x.canEstimate)return `<div class="res-cost-warning res-step-unavailable" role="status"><b>Resultado em apuração</b><p>Preencha o custo de materiais das vendas realizadas para calcular o resultado. Em <b>Entenda seus custos</b> você pode corrigir os registros sem custo.</p></div>`;
  const tone=x.estimatedResult<0?'negative':x.estimatedResult>0?'positive':'neutral';
  return `<h3>Como chegamos ao resultado?</h3>
  <div class="res-result-steps">
   <div class="res-step-card res-step-sales">
    <div class="res-step-primary"><span class="res-step-icon" aria-hidden="true">↗</span><span class="res-step-label">Vendas realizadas</span><strong>${money(x.salesValue)}</strong></div>
   </div>
   <div class="res-step-connector" aria-label="menos"><span aria-hidden="true">−</span></div>
   <div class="res-step-card res-step-costs">
    <div class="res-step-heading"><span class="res-step-icon" aria-hidden="true">▤</span><span class="res-step-label">Custos do período</span></div>
    <div class="res-step-breakdown">${resLine('Contas do negócio',-x.costMap.fixo)}${resLine('Materiais utilizados',-x.materials)}${resLine('Outros gastos',-x.otherCosts)}</div>
    <div class="res-step-subtotal"><span>Custos do período</span><b>${money(x.totalCosts)}</b></div>
   </div>
   <div class="res-step-connector" aria-label="igual"><span aria-hidden="true">=</span></div>
   <div class="res-step-final ${tone}"><span class="res-step-final-label">Resultado estimado</span><strong>${money(x.estimatedResult)}</strong></div>
  </div>
  <p class="res-muted">Vendas menos custos atribuídos ao mês. Não é o saldo disponível na conta.</p>`;
 }
 if(name==='caixa'){
  // All values below are cash movements; credit uses settlement date recorded
  // on the card transaction, never the sale's competence month.
  const received=x.incomes.filter(p=>p.amount>0.005);
  const paid=x.expenses.filter(p=>p.amount>0.005);
  const current=received.filter(p=>p.sourceDate&&p.sourceDate.slice(0,7)===x.bounds.start.slice(0,7));
  const previous=received.filter(p=>!p.sourceDate||p.sourceDate.slice(0,7)!==x.bounds.start.slice(0,7));
  const cashTotal=xs=>resRound(add(xs,p=>p.amount));
  const expOf=k=>paid.filter(p=>resCostType(p.record)===k);
  const incomeRows=[['current','Vendas deste mês',current],['previous','Vendas de meses anteriores',previous]];
  const expenseRows=[['fixed','Gastos fixos pagos',expOf('fixo')],['materials','Compras de materiais',expOf('materiais')],['other','Outros pagamentos',expOf('variavel')],['owner','Retiradas do dono',expOf('retirada')],['refund','Devoluções de adiantamentos',expOf('reembolso')]];
  const methodName=m=>resLabelMethod[resNormalizeMethod(m)]||'Outros';
  const cashCard=(title,value,tone='')=>`<div class="res-cash-tile"><small>${title}</small><strong class="${tone}">${typeof value==='string'?safe(value):money(value)}</strong></div>`;
  const groupRow=(id,label,items)=>{
   const open=resCashOpen===id,total=cashTotal(items),bucket=new Map();
   items.forEach(p=>{const key=methodName(p.method);bucket.set(key,(bucket.get(key)||0)+p.amount)});
   return `<div class="res-cash-row"><button type="button" class="res-cash-rowbtn" data-act="resCashGroup:${id}" aria-expanded="${open}"><span><b>${label}</b><small>${items.length?'Toque para ver por forma de pagamento':'Sem movimentação neste período'}</small></span><span class="res-cash-right"><strong>${money(total)}</strong><span aria-hidden="true">${open?'⌃':'⌄'}</span></span></button>${open?`<div class="res-cash-detail">${[...bucket.entries()].sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<div><span>${safe(k)}</span><strong>${money(resRound(v))}</strong></div>`).join('')||'<div><span>Sem movimentações neste período.</span></div>'}</div>`:''}</div>`;
  };
  const pendingClients=[...db.appts.filter(a=>a.status==='done'),...db.extras].filter(o=>balance(o)>0.005&&(o.saleMethod!=='credito'||paymentsOf(o).length>0));
  const pendingCosts=db.expenses.filter(e=>balance(e)>0.005);
  const pendingBox=`<div class="res-cash-pending"><button type="button" data-act="resCashPending" aria-expanded="${resCashPendingOpen}">Valores pendentes (não entram no caixa) <span aria-hidden="true">${resCashPendingOpen?'⌃':'⌄'}</span></button>${resCashPendingOpen?`<div class="res-cash-pending-content">${resLine('A receber de clientes',resRound(add(pendingClients,o=>balance(o))))}${resLine('Repasses de crédito previstos',resRound(add([...db.appts,...db.extras].flatMap(o=>cardPending(o)),p=>Number(p.amount)||0)))}${resLine('A pagar',resRound(add(pendingCosts,e=>balance(e))))}<p class="res-muted">São pendências registradas, não previsões de entradas e saídas.</p></div>`:''}</div>`;
  const hasCredit=received.some(p=>p.method==='credito');
  if(!x.cashReliable)return `<h3>O dinheiro que se movimentou neste período</h3>
   <div class="res-cash-grid">${cashCard('Entrou','Em apuração')}${cashCard('Saiu',x.outValue)}${cashCard('Diferença','Em apuração')}</div>
   <div class="res-cost-warning" role="status"><b>Fluxo de caixa em apuração</b><p>Há ${x.creditUnknown} venda(s) antiga(s) no crédito sem registro confiável da data de repasse. Não alteramos essas vendas automaticamente. O prazo configurado agora vale somente para novas vendas.</p></div>
   <div class="res-cash-head"><b>Pagamentos registrados</b><strong>${money(x.outValue)}</strong></div>
   ${expenseRows.map(([id,label,items])=>groupRow(id,label,items)).join('')}
   ${pendingBox}<p class="res-cash-footnote">O caixa não soma recebimentos de crédito com data desconhecida nem mostra totais parciais como definitivos.</p>`;
  return `<h3>O dinheiro que se movimentou neste período</h3>
   <div class="res-cash-grid">${cashCard('Entrou',x.inValue,'positive')}${cashCard('Saiu',x.outValue)}${cashCard('Diferença',x.cashVariation,x.cashVariation<0?'negative':x.cashVariation>0?'positive':'')}</div>
   <div class="res-cash-head"><b>De onde veio o dinheiro?</b><strong>${money(x.inValue)}</strong></div>
   ${incomeRows.map(([id,label,items])=>groupRow(id,label,items)).join('')}
   <div class="res-cash-head"><b>Para onde foi o dinheiro?</b><strong>${money(x.outValue)}</strong></div>
   ${expenseRows.map(([id,label,items])=>groupRow(id,label,items)).join('')}
   <div class="res-cash-final ${x.cashVariation<0?'negative':'positive'}"><span><b>Entrou menos saiu</b><small style="display:block;color:#65766d;margin-top:3px;font-size:10px">Diferença no período</small></span><strong>${x.cashVariation>0?'+ ':''}${money(x.cashVariation)}</strong></div>
   ${hasCredit?`<p class="res-cash-footnote">* O crédito entra automaticamente na data calculada com o prazo registrado na venda. Sem prazo cadastrado, o padrão é 30 dias. A previsão não é uma confirmação bancária.</p>`:''}
   ${pendingBox}
   ${resGuide('Resultado não é dinheiro','Esta seção mostra o que entrou menos o que saiu no período. Compras pagas entram nas saídas mesmo que o material só seja usado depois. A diferença não é lucro nem saldo disponível na conta.')}`;
 }
 if(name==='retirada'){
  if(x.bounds.start.slice(0,7)!==day().slice(0,7))return `<div class="res-not-ready"><b>Consulte o mês atual para ver sua possível retirada.</b><p>Não mostramos um valor de hoje ao analisar meses anteriores.</p></div>`;
  const w=resWithdrawal();
  if(!w.ready)return `<div class="res-not-ready"><b>Ainda não é possível calcular a retirada.</b><p>${safe(w.why||'Faltam informações sobre o dinheiro do negócio e suas reservas.')}</p><p>Confira os dados em <b>Meu Negócio</b>.</p></div>`;
  return `<div class="res-withdraw-intro"><b>Disponível agora — acumulado, não apenas deste mês</b><p>Esse cálculo começa no saldo inicial que você informou. Não usa somente as vendas de novembro.</p></div>
  ${resLine('Saldo inicial informado',w.startValue)}${resLine('Recebido desde o saldo inicial',w.received)}${resLine('Pagamentos e retiradas desde então',-(w.paidOther+w.withdrawals))}
  <div class="res-total">Dinheiro estimado agora: <strong>${money(w.balanceNow)}</strong></div>
  ${resLine('Contas próximas e atrasadas',-w.obligations)}${resLine('Reposição de materiais',-w.materialReserve)}${resLine('Reserva de segurança',-w.safety)}${w.other?resLine('Outras reservas',-w.other):''}
  <div class="res-withdraw"><small>Possível retirada agora (estimativa)</small><strong>${money(w.free)}</strong></div>
  ${resGuide('Importante','Esse valor não é o lucro do mês nem saldo confirmado no banco. Não inclui vendas no crédito ainda não recebidas.')}`;
 }
 if(name==='evolucao'){
  return resCompareView();
 }
 if(name==='servicos')return resSvcView(x);

 return '';
}
// v0.10.3 — Dia: visual compacto, com dados reais e denominadores explícitos.
// Nenhum custo fixo/compra paga entra no resultado direto dos serviços/vendas.
const resDayMinText=minutes=>{const h=Math.floor(minutes/60),m=minutes%60;return h?(m?`${h}h${String(m).padStart(2,'0')}`:`${h}h`):`${m}min`;};
function resDayCapacityLive(date){
 const windows=serviceWindowsFor(date);
 if(!windows.length)return 0;
 const blocked=db.blocks.filter(b=>b.date===date).map(b=>b.kind==='day'?{start:0,end:1440}:{start:toMin(b.start),end:toMin(b.end)})
  .filter(b=>Number.isFinite(b.start)&&Number.isFinite(b.end)&&b.end>b.start).sort((a,b)=>a.start-b.start);
 const unique=[];for(const b of blocked){const last=unique[unique.length-1];if(last&&b.start<=last.end)last.end=Math.max(last.end,b.end);else unique.push({...b});}
 return windows.reduce((total,w)=>total+(w.end-w.start)-unique.reduce((lost,b)=>lost+Math.max(0,Math.min(w.end,b.end)-Math.max(w.start,b.start)),0),0);
}
window.MR_CAPTURE_CAPACITY=()=>{db.resultCapacitySnapshots ||= {};db.resultCapacitySnapshots[day()]=resDayCapacityLive(day());};
function resDayCapacity(date){
 if(date===day())return resDayCapacityLive(date);
 const saved=db.resultCapacitySnapshots?.[date];
 return Number.isFinite(saved)&&saved>=0?saved:null;
}
const resDayTile=(label,value,klass='')=>`<div class="res-day-tile ${klass}"><small>${safe(label)}</small><strong>${safe(value)}</strong></div>`;
function resDayMoneyView(x){
 const d=x.bounds.start;
 // Card settlement dates are only estimated by the existing Financeiro, not bank-confirmed.
 // They are disclosed separately, never presented as an actual receipt.
 const allCash=cashReceipts().filter(p=>resIn(p.date,x.bounds)&&p.amount>0.005);
 const confirmed=allCash.filter(p=>!p.assumed);
 const assumed=allCash.filter(p=>p.assumed);
 const paid=x.expenses.filter(p=>p.amount>0.005);
 const sum=items=>resRound(add(items,p=>p.amount));
 const incoming=sum(confirmed),outgoing=sum(paid);
 const receipts=[
  ['Vendas de hoje',confirmed.filter(p=>p.sourceDate===d)],
  ['Cartão de vendas anteriores',confirmed.filter(p=>p.sourceDate!==d&&p.method==='credito')],
  ['Recebimentos combinados',confirmed.filter(p=>p.sourceDate!==d&&p.method!=='credito')]
 ];
 const expenseGroups=[
  ['Despesas fixas',paid.filter(p=>resCostType(p.record)==='fixo')],
  ['Compras para o negócio',paid.filter(p=>resCostType(p.record)==='materiais')],
  ['Despesas variáveis',paid.filter(p=>resCostType(p.record)==='variavel')],
  ['Retiradas pessoais',paid.filter(p=>resCostType(p.record)==='retirada')],
  ['Devoluções de adiantamentos',paid.filter(p=>resCostType(p.record)==='reembolso')]
 ];
 const isIncome=resDayCashOpen==='in',isExpense=resDayCashOpen==='out';
 const receiptsComplete=x.creditUnknown===0;
 const cashCard=(what,label,value,active,good)=>`<button type="button" data-act="resDayCash:${what}" class="res-day-cash-tile ${active?'active':''}" aria-expanded="${active}" aria-controls="resDayCashDetails"><small>${label}</small><strong class="${good?'positive':''}">${safe(value)}</strong><span>Detalhes <span aria-hidden="true">${active?'⌃':'⌄'}</span></span></button>`;
 const line=(label,value)=>`<div class="res-day-cash-row"><span>${safe(label)}</span><b>${money(value)}</b></div>`;
 let detail='';
 if(isIncome){detail=`<div id="resDayCashDetails" class="res-day-detail" role="region" aria-label="Origem do dinheiro recebido"><b>De onde veio o dinheiro</b>${receipts.filter(([_,rows])=>rows.length).map(([name,rows])=>line(name,sum(rows))).join('')||'<p class="res-day-muted">Nenhum recebimento confirmado neste dia.</p>'}${assumed.length?`<p class="res-day-muted">Repasse de cartão previsto para este dia: ${money(sum(assumed))}. Não incluído em Recebi porque ainda não há confirmação bancária.</p>`:''}${!receiptsComplete?'<p class="res-day-muted">Há vendas antigas no crédito sem data confiável de repasse.</p>':''}</div>`;}
 if(isExpense){detail=`<div id="resDayCashDetails" class="res-day-detail" role="region" aria-label="Composição dos pagamentos"><b>Com o que gastei</b>${expenseGroups.filter(([_,rows])=>rows.length).map(([name,rows])=>`<div class="res-day-exp-group">${line(name,sum(rows))}<div class="res-day-exp-items">${rows.map(p=>line(p.record?.label||'Despesa cadastrada',p.amount)).join('')}</div></div>`).join('')||'<p class="res-day-muted">Nenhum pagamento registrado neste dia.</p>'}</div>`;}
 return `<section class="res-day-section" aria-label="Meu dinheiro"><h3><span class="res-day-section-icon" aria-hidden="true">◇</span>Meu dinheiro</h3><div class="res-day-two">${cashCard('in','Recebi hoje',receiptsComplete?money(incoming):'Em apuração',isIncome,true)}${cashCard('out','Paguei hoje',money(outgoing),isExpense,false)}</div>${detail}</section>`;
}
function resDayView(x){
 const d=x.bounds.start,sales=x.sales,services=sales.filter(s=>s.resKind==='servico');
 const count=services.length,minutes=services.reduce((sum,s)=>sum+Math.max(0,resN(s.dur)),0),capacity=resDayCapacity(d);
 const occupancy=capacity===null?'—':capacity>0?(minutes/capacity*100).toLocaleString('pt-BR',{maximumFractionDigits:1})+'%':'—';
 const occupancyLine=capacity===null?'Sem histórico de disponibilidade':capacity===0?'Sem disponibilidade definida':`${resDayMinText(minutes)} de ${resDayMinText(capacity)} disponíveis`;
 const occupancyPct=capacity>0?Math.max(0,Math.min(100,minutes/capacity*100)):0;
 const knownMaterials=resRound(add(sales.filter(s=>resMaterialKnown(s.resMaterial)),s=>resN(s.resMaterial)));
 const knownOther=resRound(add(services,s=>resN(s.resOtherCost)));
 const directCosts=resRound(knownMaterials+knownOther),complete=x.unknownMaterials===0;
 const contribution=complete?resRound(x.salesValue-directCosts):null;
 const avgService=complete&&count?money(resRound(contribution/count)):'—';
 const hourly=complete&&minutes>0?money(resRound(contribution*60/minutes))+'/h':'—';
 const expensePct=complete&&x.salesValue>0&&directCosts>=0&&contribution>=0?Math.max(0,Math.min(100,directCosts/x.salesValue*100)):null;
 const contribPct=expensePct===null?0:100-expensePct;
 const canRepair=d.slice(0,7)===day().slice(0,7);
 const missing=sales.filter(s=>!resMaterialKnown(s.resMaterial));
 const repair=missing.length?`<div class="res-day-warning" role="status"><b>${missing.length} venda(s) com custo em apuração</b><p>Informe o custo para conhecer o resultado do dia. R$ 0 é válido quando realmente não houve custo.</p>${canRepair?`<div class="res-day-repair-list">${missing.map(s=>{let action='';if(s.resKind==='servico')action=`resDayFixService:${s.raw.serviceId??''}`;else action=`resDayFixExtra:${s.raw.id}`;return `<button type="button" data-act="${action}" class="res-day-repair"><span>${safe(s.resLabel||'Venda')}<small>${s.resKind==='servico'?'Corrigir cadastro do serviço':'Corrigir esta venda avulsa'}</small></span><span>Informar custo ›</span></button>`}).join('')}</div>`:'<p>Registros de meses anteriores não serão alterados automaticamente.</p>'}</div>`:'';
 return `<div class="res-day-dashboard">
 <section class="res-day-section" aria-label="Meu trabalho"><h3><span class="res-day-section-icon" aria-hidden="true">✦</span>Meu trabalho</h3><div class="res-day-two">
  ${resDayTile('Serviços realizados',String(count))}
  <div class="res-day-tile"><small>Ocupação</small><strong class="res-day-green">${safe(occupancy)}</strong><div class="res-day-progress" role="img" aria-label="Ocupação de ${safe(occupancy)}"><span style="width:${occupancyPct.toFixed(2)}%"></span></div><em>${safe(occupancyLine)}</em></div>
 </div></section>
 <section class="res-day-section" aria-label="O que meu trabalho gerou"><h3><span class="res-day-section-icon" aria-hidden="true">▤</span>O que meu trabalho gerou</h3>
 <div class="res-day-earnings"><div class="res-day-earnings-head">
  ${resDayTile('Faturamento',money(x.salesValue))}${resDayTile(complete?'Custos diretos':'Custos conhecidos',money(directCosts))}${resDayTile('Resultado direto',complete?money(contribution):'Em apuração',complete&&contribution>=0?'res-day-result-positive':'')}
 </div>${expensePct!==null?`<div class="res-day-split" role="img" aria-label="${contribPct.toFixed(0)}% de resultado direto e ${expensePct.toFixed(0)}% de custos diretos"><span class="res-day-split-positive" style="width:${contribPct.toFixed(3)}%"></span><span class="res-day-split-cost" style="width:${expensePct.toFixed(3)}%"></span></div><div class="res-day-split-legend"><span>● ${contribPct.toFixed(0)}% resultado</span><span>● ${expensePct.toFixed(0)}% custos</span></div>`:''}
 </div><div class="res-day-two res-day-ratios">${resDayTile('Resultado médio por serviço',complete?avgService:'Em apuração')}${resDayTile('Resultado direto por hora',complete?hourly:'Em apuração')}</div>
 ${repair}<p class="res-day-footnote">Resultado direto antes das despesas gerais. Valores médios incluem vendas avulsas no resultado, sem adicioná-las às horas ou aos serviços.</p></section>
 ${resDayMoneyView(x)}</div>`;
}
function resultados(){
 const b=resBounds(resAnchor,resPeriod),x=resSnapshot(b),isMonth=resPeriod==='mes';
 const periods={dia:'dia',semana:'semana',mes:'mês'};
 const currentLabel=periods[resPeriod];
 const nav=`<div class="res-topline"><div><h2>Resultados</h2><p class="little">Entenda seu negócio, sem complicação.</p></div><span class="res-teaching">Resultado guiado</span></div>
 <div class="fin-period res-period"><div class="fin-seg">${[['dia','Dia'],['mes','Mês']].map(([k,label])=>`<button type="button" class="${resPeriod===k?'selected':''}" data-act="resPeriod:${k}" aria-pressed="${resPeriod===k}">${label}</button>`).join('')}</div><div class="fin-navigation">${btn('resPrev','‹','outline mini')}<div><strong>${safe(resTitle(b,resPeriod))}</strong><button type="button" data-act="resToday">Período atual</button></div>${resBounds(resShift(resAnchor,resPeriod,1),resPeriod).start>day()?'<button class="btn outline mini" disabled>›</button>':btn('resNext','›','outline mini')}</div></div>`;
 const count=x.sales.filter(s=>s.resKind==='servico').length;
 if(resPeriod==='dia')return nav+resDayView(x);
 if(!isMonth){
  // Daily/weekly views include only transactions dated inside the selected period.
  const pending=add(x.sales,s=>balance(s.raw));
  const periodName=resPeriod==='dia'?'dia':'semana';
  const outcome=!x.cashReliable?'Entradas e diferença em apuração: há vendas antigas no crédito sem data confiável de repasse.':x.cashVariation<0?`Saiu ${money(-x.cashVariation)} a mais do que entrou ${resPeriod==='dia'?'neste dia':'nesta semana'}. Isso não significa prejuízo.`:x.cashVariation>0?`Entrou ${money(x.cashVariation)} a mais do que saiu ${resPeriod==='dia'?'neste dia':'nesta semana'}. Isso não é lucro.`:`Entradas e saídas foram iguais ${resPeriod==='dia'?'neste dia':'nesta semana'}. Isso não é lucro.`;
  return nav+`<div class="grid res-metrics res-simple-metrics">${metric('Serviços concluídos',String(count))}${metric('Vendas realizadas',money(x.salesValue))}${metric('Dinheiro recebido',x.cashReliable?money(x.inValue):'Em apuração')}${metric('Dinheiro pago',money(x.outValue))}</div>
  <div class="res-simple-box"><div><span>Entrou menos saiu</span><strong>${x.cashReliable?money(x.cashVariation):'Em apuração'}</strong></div><small>Somente dinheiro registrado ${resPeriod==='dia'?'neste dia':'nesta semana'}; não é saldo bancário.</small></div>
  ${resGuide('Entenda '+(resPeriod==='dia'?'seu dia':'sua semana'),safe(outcome))}
  ${pending>0?`<p class="res-short-note">Ainda a receber das vendas ${resPeriod==='dia'?'deste dia':'desta semana'}: <b>${money(pending)}</b>.</p>`:''}
  <p class="res-bottom-note">Para gráficos e análises detalhadas, selecione <b>Mês</b>.</p>`;
 }
 const resultTone=!x.canEstimate?'metric-resultado-neutral':x.estimatedResult<0?'metric-resultado-negative':x.estimatedResult>0?'metric-resultado-positive':'metric-resultado-neutral';
 const monthIntro=`<div class="res-hero-grid">${heroMetric('Vendas realizadas',money(x.salesValue),'','metric-custos metric-sales')}<div class="res-hero-side">${heroMetric('Custos do período',x.canEstimate?money(x.totalCosts):'Em apuração','',x.canEstimate?'metric-custos':'metric-custos metric-apuracao')}${heroMetric('Resultado estimado',x.canEstimate?money(x.estimatedResult):'Em apuração','',x.canEstimate?resultTone:'metric-custos metric-apuracao')}</div></div>
 <div class="res-section-head"><h3>Entenda os detalhes do mês</h3></div>`;
 return nav+monthIntro+finMaterialsView(resAnchor)+resSectionMeta.map(([key,label,sub,icon])=>`<div class="res-accordion"><button class="res-accordion-trigger" type="button" data-act="resSection:${key}" aria-expanded="${resOpen===key}"><span class="res-ico">${icon}</span><span class="res-accordion-text"><b>${label}</b><small>${sub}</small></span><span class="res-arrow">${resOpen===key?'⌃':'⌄'}</span></button>${resOpen===key?`<div class="res-accordion-content">${resDetails(key,x)}</div>`:''}</div>`).join('')+`<p class="res-bottom-note">Valores registrados não confirmam o saldo do banco.</p>`;
}

const bizAddressFields=['cep','street','number','district','city','state'];
function bizComplete(){return window.MR_CORE.businessComplete(db.settings);}
function bizAvailableServices(){return db.services.some(s=>publicServiceVisible(s)&&Number(s.dur)>0&&Array.isArray(s.availability?.days)&&s.availability.days.some(w=>w&&w.start&&w.end&&toMin(w.end)>toMin(w.start)));}
function bizAddressText(){const a=db.settings.address||{};const str=[String(a.street||'').trim(),String(a.number||'').trim()].filter(Boolean).join(', ');return [str,String(a.extra||'').trim(),String(a.district||'').trim(),[String(a.city||'').trim(),String(a.state||'').trim()].filter(Boolean).join(' - '),onlyDigits(a.cep)?'CEP '+onlyDigits(a.cep).replace(/^(\d{5})(\d{3})$/,'$1-$2'):'' ].filter(Boolean).join(' · ');}
function bizMapUrl(){const a=db.settings.address||{};const q=[a.street,a.number,a.district,a.city,a.state,'Brasil'].filter(Boolean).join(', ');return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);}
function bookingConfirmationMapUrl(){
 const a=db.settings.address||{};
 if(!bizAddressFields.every(k=>String(a[k]??'').trim())||onlyDigits(a.cep).length!==8||!/^[A-Z]{2}$/i.test(String(a.state).trim()))return '';
 // Mesma ordem e mesmos campos do botão “Como chegar” na agenda pública.
 const target=[a.street,a.number,a.district,a.city,a.state,a.cep,'Brasil'].filter(Boolean).join(', ');
 return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(target);
}
function bizWhatsappUrl(){const n=onlyDigits(db.settings.contactPhone);return [10,11].includes(n.length)?'https://wa.me/55'+n:'';}
function bizLogo(){return window.MR_SECURITY.logoHTML(db.settings.logoData)||'<span aria-hidden="true">R</span>';}
function bizLocationCard(){if(!bizComplete())return '';const maps=safe(bizMapUrl()),phone=onlyDigits(db.settings.contactPhone),tel=safe(db.settings.contactPhone);return `<div class="biz-contact"><h3>Onde será seu atendimento</h3><p>${safe(bizAddressText())}</p><div class="buttons"><a class="btn outline mini" href="${maps}" target="_blank" rel="noopener noreferrer">Como chegar · Google Maps</a></div></div><div class="biz-contact"><h3>Contato do negócio</h3><p>${tel}</p><div class="buttons"><button type="button" class="btn outline mini" data-act="bizCopyPhone">Copiar telefone</button><a class="btn outline mini" href="${safe(bizWhatsappUrl())}" target="_blank" rel="noopener noreferrer">Falar pelo WhatsApp</a></div></div>`;}
let bizPendingLogo=null;
function communicationSettingsPanel(){
 const fields=[['approval','Aprovação de agendamento'],['presence','Lembrete e pedido de confirmação de presença'],['thanks','Agradecimento pós-atendimento']];
 return `<section class="panel"><div class="biz-head"><h3>5. Mensagens pelo WhatsApp</h3></div><p class="biz-help">O MeuRitmo prepara mensagens. Você revisa e envia pelo WhatsApp, sem API. Personalize os textos ou deixe em branco para usar o padrão.</p><form id="frmCommunicationSettings"><div class="field"><label for="mrPresenceLead">Destacar a solicitação de presença na Visão</label><select name="leadMinutes" id="mrPresenceLead">${[[30,'30 minutos'],[60,'1 hora'],[120,'2 horas']].map(([v,label])=>`<option value="${v}" ${confirmationLead()===v?'selected':''}>${label} antes</option>`).join('')}</select><p class="little">É um destaque dentro das próximas duas horas, não um disparo automático.</p></div><p class="little">Campos que você pode usar: {nome}, {servico}, {data}, {hora}, {negocio}.</p>${fields.map(([kind,label])=>`<div class="field"><label for="mrMsg-${kind}">${label}</label><textarea id="mrMsg-${kind}" name="${kind}" rows="4" maxlength="800" placeholder="${safe(communicationDefaults[kind])}">${safe(db.settings.whatsappMessages?.[kind]||'')}</textarea></div>`).join('')}<button class="btn" type="submit">Salvar mensagens</button>${warning==='Mensagens do WhatsApp salvas.'?`<p class="msg" role="status">${safe(warning)}</p>`:''}</form></section>`;
}
function negocio(){
 const a=db.settings.address||{},logo=db.settings.logoData||'',ok=bizComplete(),svc=bizAvailableServices();
 const urlPreview=location.origin+'/agenda/'+encodeURIComponent(db.settings.publicPageId);
 return heading('Meu negócio','Cadastre as informações que seus clientes precisam encontrar.')+
 `<section class="panel"><div class="biz-head"><h3>1. Identificação do negócio</h3></div><p class="biz-help">Esses dados aparecerão na sua página de agendamento. Nome, telefone e endereço são obrigatórios; sua imagem é opcional.</p>
 <form id="frmSettings"><div class="fields"><div class="field wide"><label>Nome do negócio *</label><input name="business" maxlength="70" value="${safe(db.settings.business||'')}" required></div><div class="field wide"><label>Telefone / WhatsApp do profissional *</label><input name="contactPhone" type="tel" inputmode="tel" maxlength="18" placeholder="(31) 99999-9999" value="${safe(db.settings.contactPhone||'')}" required><p class="little">Seus clientes usarão este número para falar com você.</p></div></div>
 <fieldset class="biz-fieldset"><legend>Endereço onde o cliente será atendido *</legend><div class="fields">
 <div class="field"><label>CEP *</label><input name="cep" inputmode="numeric" maxlength="9" placeholder="00000-000" value="${safe(a.cep||'')}" required></div>
 <div class="field"><label>Estado (UF) *</label><input name="state" maxlength="2" placeholder="MG" value="${safe(a.state||'')}" required></div>
 <div class="field wide"><label>Rua / avenida *</label><input name="street" maxlength="120" value="${safe(a.street||'')}" required></div>
 <div class="field"><label>Número *</label><input name="number" maxlength="15" placeholder="120 ou S/N" value="${safe(a.number||'')}" required></div>
 <div class="field"><label>Bairro *</label><input name="district" maxlength="70" value="${safe(a.district||'')}" required></div>
 <div class="field"><label>Cidade *</label><input name="city" maxlength="70" value="${safe(a.city||'')}" required></div>
 <div class="field wide"><label>Complemento (opcional)</label><input name="extra" maxlength="90" value="${safe(a.extra||'')}" placeholder="Sala, loja, referência..."></div></div></fieldset>
 <div class="biz-mapcheck"><button type="button" class="btn outline mini" data-act="bizCheckMap">Conferir endereço no mapa</button><span class="biz-info">Confira se o mapa mostra o lugar certo antes de divulgar.</span></div>
 <fieldset class="biz-fieldset"><legend>Foto ou logo do negócio (opcional)</legend><div class="biz-logo-row"><div class="biz-logo" id="bizLogoPreview">${bizLogo()}</div><div class="biz-logo-actions"><label for="bizLogoFile">Selecionar imagem</label><input id="bizLogoFile" type="file" accept="image/png,image/jpeg,image/webp"><p class="little">Você pode pular agora, incluir depois, trocar ou remover a imagem. Formatos JPG, PNG ou WebP, até 3 MB.</p><button type="button" data-act="bizRemoveLogo" class="btn outline mini">Remover imagem</button></div></div><p class="biz-info" id="bizLogoFeedback">${logo?'Imagem atual cadastrada.':'Sem imagem, usaremos a identidade visual do MeuRitmo.'}</p></fieldset>
 ${businessPublicFields()}
 <div class="buttons"><button class="btn" type="submit">Salvar dados do negócio</button></div><p class="msg" role="status">${safe(warning)}</p></form></section>`+
 `<section class="panel"><div class="biz-head"><h3>2. Minha agenda online</h3></div><p class="biz-help">Veja como sua página aparece para o cliente. O endereço público permanece igual mesmo que você altere nome ou logotipo.</p><div class="biz-linkstate"><b>${ok&&svc?'Cadastro pronto para compartilhar':!ok?'Complete os dados obrigatórios do negócio':'Cadastre um serviço ativo com disponibilidade'}</b><p class="biz-info">${ok&&svc?'Há pelo menos um serviço apto a ser mostrado.':'O compartilhamento depende dos dados completos e de pelo menos um serviço com disponibilidade.'}</p><div class="biz-public-url">Seu link permanente: ${urlPreview}</div></div><div class="biz-actions">${btn('openPublicLink','Abrir página pública',ok?'':'outline')}${btn('copyPublicLink','Copiar link','outline')}${btn('sharePublicLink','Compartilhar','outline')}</div><p class="little">Seus dados são salvos na sua conta. Seus clientes podem escolher serviço, dia e horário diretamente pelo link.</p></section>`+
 `<section class="panel"><div class="biz-head"><h3>3. Aviso de pendências</h3></div><p class="biz-help">Ao selecionar esse horário, toda vez que você abrir o aplicativo depois dele, a tela inicial lembrará você de consultar as pendências do dia. Se não houver pendências, mostrará que está tudo em dia.</p><form id="frmReminder"><div class="fields"><div class="field wide"><label for="bizClosing">A partir de que horário deseja ver o aviso?</label><input id="bizClosing" name="closing" type="time" value="${safe(db.settings.closing||'18:00')}" required></div></div><button class="btn" type="submit">Salvar horário do aviso</button></form></section>`+
 `<section class="panel"><div class="biz-head"><h3>4. Como recebo pagamentos</h3></div><p class="biz-help">Dados para cobranças e previsão de recebimento. A chave Pix não aparece na página pública e o cliente não paga antecipadamente por ela.</p><form id="frmFinPix"><div class="fields"><div class="field"><label>Tipo de chave Pix</label><select name="pixType">${[['email','E-mail'],['telefone','Telefone'],['cpf','CPF'],['cnpj','CNPJ'],['aleatoria','Chave aleatória']].map(([v,l])=>`<option value="${v}" ${(db.settings.pixType===v||(v==='cpf'&&db.settings.pixType==='cpfcnpj'))?'selected':''}>${l}</option>`).join('')}</select></div><div class="field wide"><label>Minha chave Pix</label><input name="pixKey" maxlength="100" value="${safe(db.settings.pixKey||'')}" placeholder="Informe sua chave Pix"></div></div><div class="buttons"><button class="btn" type="submit">Salvar chave Pix</button>${db.settings.pixKey?btn('finCopyPix','Copiar chave','outline mini'):''}</div></form><hr style="border:0;border-top:1px solid #e6ede4;margin:18px 0"><form id="frmResultCard"><div class="fields"><div class="field wide"><label>Em quantos dias a maquininha deposita o dinheiro das vendas no crédito?</label><input type="number" name="termDays" min="0" max="365" step="1" inputmode="numeric" value="${safe(cardConfiguredDaysInput())}" placeholder="30" required><p class="little">É o tempo, em <b>dias corridos</b>, entre a venda no cartão de crédito e o repasse da operadora para você. O padrão é 30 dias. Alterações só valem para novas vendas; as anteriores não mudam.</p></div></div><button class="btn" type="submit">Salvar prazo de crédito</button></form></section>`+communicationSettingsPanel();
}

function slotList(){const service=db.services.find(x=>x.id===publicService&&publicServiceVisible(x));if(!service)return [];
 const range=serviceWindow(publicDate,service);if(!range)return [];
 const out=[],min=shareSlot?toMin(shareSlot.start):range.start,max=shareSlot?toMin(shareSlot.end):range.end;
 for(let m=min;m+service.dur<=max;m+=15){
  if(publicDate===day()&&m<todayMinute())continue;
  const busy=conflicts(publicDate,m,m+service.dur);
  out.push({time:hhmm(m),busy});
 }
 return out;
}
function commitPublicBooking(name,phone){
 const s=db.services.find(z=>z.id===publicService&&publicServiceVisible(z)),slot=slotList().find(t=>t.time===publicTime&&!t.busy);
 if(!name?.trim()||onlyDigits(phone).length<10||onlyDigits(phone).length>11||!s||!slot){warning='Confira seus dados e a disponibilidade. Este horário pode ter sido ocupado.';return false;}
 const c=ensureClientRef(name.trim(),phone);
 db.appts.push({id:id(),clientId:c.id,client:c.name,phone:c.phone,time:publicTime,date:publicDate,service:s.name,serviceId:s.id,price:s.price,dur:s.dur,materialCost:s.materialCost??null,otherCost:s.otherCost??0,status:'request',paid:false,source:'client'});
 lastPublic={confirmed:false,service:s.name,time:publicTime,date:publicDate,price:s.price};publicDone=true;publicMismatch=false;warning='';return true;
}
function client(){const options=db.services.filter(s=>publicServiceVisible(s)&&(!shareSlot||(s.dur<=toMin(shareSlot.end)-toMin(shareSlot.start)&&allowsServiceTime(publicDate,s,toMin(shareSlot.start),toMin(shareSlot.start)+s.dur))) ),s=options.find(s=>s.id===publicService),slots=slotList();return `<div class="client"><div class="biz-demo-pill">Prévia da página do cliente</div><div class="biz-public-identity"><div class="biz-logo">${bizLogo()}</div><div><span class="biz-overline">MeuRitmo · Agenda online</span><div class="biz-public-name">${safe(db.settings.business||'Negócio')}</div></div></div>${bizLocationCard()}${publicDone?`<div class="success"><h3>✓ Solicitação enviada!</h3><p>Aguarde a confirmação do profissional.</p><p>${safe(lastPublic?.service||'')} · ${dateLabel(lastPublic?.date||publicDate)} · ${safe(lastPublic?.time||publicTime)}</p><div class="biz-note"><b>Seu local de atendimento</b><p>${safe(bizAddressText())}</p><a class="btn outline mini" href="${safe(bizMapUrl())}" target="_blank" rel="noopener noreferrer">Como chegar · Google Maps</a></div>${btn('copyConfirmation','Compartilhar confirmação','outline')}${btn('nav:agenda','Ver pedido na agenda')}</div>`:options.length===0?`<div class="panel"><h3>Não há serviços disponíveis</h3><p class="sub">Habilite pelo menos um serviço para permitir pedidos.</p></div>`:`<h2>Escolha seu horário</h2><p class="sub">Selecione o serviço e veja horários disponíveis.</p><div class="stage">1. Qual serviço deseja?</div><div class="pillgrid">${options.map(x=>`<button class="choice ${x.id===publicService?'selected':''}" data-act="chooseService:${x.id}"><b>${safe(x.name)}</b><small>${x.dur} min · ${money(x.price)}</small></button>`).join('')}</div><div class="stage">2. Selecione um dia</div><div class="pillgrid">${shareSlot?`<div class="notice"><b>${dateLabel(publicDate)}</b><span>Horário inicial: ${publicTime}</span></div>`:[1,2,3,4,5,6,7].map(i=>`<button class="choice ${day(i)===publicDate?'selected':''}" data-act="chooseDay:${i}">${dateLabel(day(i))}</button>`).join('')}</div><div class="stage">3. Horários disponíveis</div><div class="slots">${slots.map(t=>`<button class="${t.time===publicTime?'chosen':''}" data-act="chooseTime:${t.time}" ${t.busy?'disabled':''}>${t.time}</button>`).join('')}</div><p class="little">Intervalo demonstrativo: 12h às 13h. Horários de solicitações pendentes ficam reservados.</p><form id="frmPublic" class="form"><h3>4. Seus dados</h3><div class="fields"><div class="field wide"><label>Nome</label><input name="name" maxlength="60" required value="${safe(publicDraft.name)}"></div><div class="field wide"><label>WhatsApp</label><input name="phone" inputmode="tel" required placeholder="(31) 99999-9999" value="${safe(publicDraft.phone)}"></div></div>${publicMismatch?`<div class="identity-warning" role="alert"><b>Confira seus dados</b><p>O nome e o telefone informados não correspondem ao mesmo cadastro. Confira os dados. Se o número for compartilhado ou você mudou de nome, pode continuar normalmente. Nenhum dado de outras pessoas será exibido.</p><div class="buttons">${btn('publicCorrect','Corrigir dados','outline mini')}${btn('publicContinue','Continuar assim','mini')}</div></div>`:''}<div class="notice"><b>Resumo</b><span>${s?safe(s.name)+' · '+money(s.price):''}<br>${dateLabel(publicDate)} · ${publicTime||'Escolha um horário'}</span></div><div class="buttons"><button class="btn">Solicitar agendamento</button></div><p class="msg">${safe(warning)}</p></form>`}<div class="buttons">${btn('nav:agenda','← Voltar à agenda','outline')}</div></div>`}
function info(){const ready=bizComplete();return `<div class="panel"><h2>Compartilhar agenda</h2><p class="sub">Envie seu link permanente para o cliente escolher o serviço, o dia e o horário.</p><div class="biz-public-url">${safe(location.origin+'/agenda/'+db.settings.publicPageId)}</div>${!ready?'<p class="notice">Complete nome, WhatsApp e endereço em Meu Negócio antes de divulgar.</p>':''}<div class="buttons">${btn('openPublicLink','Abrir página pública')}${btn('copyPublicLink','Copiar link','outline')}${btn('sharePublicLink','Compartilhar','outline')}${btn('nav:agenda','Voltar','outline')}</div></div>`}
const icons={suporte:'☎',visao:'◫',agenda:'▦',clientes:'♙',servicos:'✦',dinheiro:'◇',resultados:'▤',negocio:'⚙',consultorias:'◉',treinamentos:'▷'};
const navNames={visao:'Visão',agenda:'Agenda',clientes:'Clientes',servicos:'Serviços',dinheiro:'Dinheiro',resultados:'Resultados',negocio:'Meu Negócio',consultorias:'Consultorias',suporte:'Ajuda e suporte',treinamentos:'Tutorial'};
const consultationContact={whatsapp:'5531988415091'};
const consultationServices=[
 {title:'Quanto custa realizar meu serviço?',description:'Descubra quanto você gasta para realizar um serviço, considerando materiais consumidos, rendimento das embalagens, perdas e outros gastos do atendimento.',delivery:'Ficha de custo de um serviço e orientação para registrar no MeuRitmo.',prepare:'Separe os materiais utilizados, preços das embalagens, quantidades ou rendimento e tempo médio do atendimento.'},
 {title:'Quanto devo cobrar pelo meu serviço?',description:'Use os custos já calculados para avaliar seu preço, taxas, descontos e a contribuição do serviço para as despesas do negócio.',delivery:'Preço de referência de um serviço, com simulações e critérios registrados.',prepare:'Tenha em mãos os custos do serviço, sua duração, as taxas de recebimento e as despesas do negócio.'},
 {title:'Entenda os números do seu negócio',description:'Aprenda a ler a página Resultados do MeuRitmo: faturamento, material comprado e consumido, margem de contribuição, resultado e ponto de equilíbrio.',delivery:'Leitura orientada de um período, com explicação dos números e pontos de atenção.',prepare:'Registre os serviços, custos, despesas e movimentações do período. Se faltarem dados, a análise será parcial.'}
];
function consultationMessage(c){
 const clean=v=>String(v||'').replace(/\s+/g,' ').trim();
 const name=clean(db.settings.preferredName),business=clean(db.settings.business);
 const introduction=name?(business?'Olá! Sou '+name+', da '+business:'Olá! Sou '+name):(business?'Olá! Sou do negócio '+business:'Olá! Uso o MeuRitmo');
 return introduction+' e gostaria de solicitar uma consultoria.\n\n*'+c.title+'*\n\n'+c.description+'\n\nGostaria de combinar um horário para conversar com um especialista MeuRitmo. Quais horários estão disponíveis?';
}
function consultorias(){return `<div class="consult-intro"><h2>Consultorias</h2><p class="sub">Atendimento personalizado com um especialista MeuRitmo para ajudar você a entender e organizar seu negócio.</p></div>${consultationServices.map(c=>{const message=consultationMessage(c);const url='https://wa.me/'+consultationContact.whatsapp+'?text='+encodeURIComponent(message);return `<section class="panel consult-card"><h3>${safe(c.title)}</h3><p class="consult-meta">R$ 100 · 60 minutos</p><p>${safe(c.description)}</p><p class="consult-delivery"><strong>O que vamos fazer:</strong> ${safe(c.delivery)}</p><p class="little"><strong>Antes do encontro:</strong> ${safe(c.prepare)}</p><div class="buttons"><a class="btn" href="${safe(url)}" target="_blank" rel="noopener noreferrer">Solicitar consultoria</a></div></section>`}).join('')}<p class="consult-footer">O botão abre o WhatsApp de atendimento do MeuRitmo com uma mensagem pronta para você conferir e enviar. Você combina os detalhes e o horário por lá. Nenhuma cobrança ou reserva é feita pelo aplicativo, e seus registros financeiros não são enviados. A mensagem inclui seu nome e o nome do negócio, quando cadastrados.</p>`;}
const trainingPlaylist='https://www.youtube.com/playlist?list=PLPFVf_W5Nd9E';
const trainingVideos=[
 ['Criar conta e instalar no Android','O9lmTRbWRtU'],
 ['Configurar Meu Negócio','xTsJsFjJeuM'],
 ['Cadastrar seu primeiro serviço','4cHbKcmtw7c'],
 ['Compartilhar a agenda e solicitar um horário','nFLGzW-4haI'],
 ['Confirmar um pedido de agendamento','4IC5ZlxjvVM'],
 ['Finalizar atendimento e registrar recebimento','Xvd1ICVhAQI'],
 ['Lançar contas avulsas e recorrentes','mQCu9lO5nJk'],
 ['Entender Resultados e Caixa','3_KdtJ-OF4U']
];
function treinamentos(){
 return `<section class="panel mr-training" aria-labelledby="mrTrainingTitle">
   <h2 id="mrTrainingTitle">Tutorial</h2>
   <p class="sub">Aprenda a usar o MeuRitmo passo a passo ou escolha o assunto que você precisa agora. Os vídeos abrem no YouTube.</p>
   <a class="mr-training-all" href="${trainingPlaylist}" target="_blank" rel="noopener noreferrer">Assistir à playlist completa</a>
   <ol class="mr-lessons" aria-label="Vídeos na ordem do treinamento">
    ${trainingVideos.map(([title,video],i)=>`<li><a href="https://www.youtube.com/watch?v=${video}" target="_blank" rel="noopener noreferrer"><span class="mr-lesson-num" aria-hidden="true">${String(i+1).padStart(2,'0')}</span><span>${safe(title)}</span><span aria-hidden="true" class="mr-lesson-play">▶</span></a></li>`).join('')}
   </ol>
 </section>`;
}
function suporte(){return `<div class="panel"><h2>Ajuda e suporte</h2><p class="sub">Encontrou algum problema com o MeuRitmo? Fale diretamente com o suporte.</p><a class="btn mr-support-action" href="https://wa.me/5531988415091?text=Ol%C3%A1%21%20Uso%20o%20MeuRitmo%20e%20preciso%20de%20suporte.%20Vers%C3%A3o%20do%20aplicativo%3A%200.10.25." target="_blank" rel="noopener noreferrer">Falar com o suporte pelo WhatsApp</a><p class="little">A mensagem será preparada no WhatsApp para você conferir e enviar.</p></div>`;}
let menuWasOpen=false,menuReturnFocus=null;
function associateFieldLabels(scope){
 scope.querySelectorAll('label:not([for])').forEach(label=>{
  if(label.querySelector('input,select,textarea'))return;
  const control=label.nextElementSibling;
  if(!control?.matches('input,select,textarea'))return;
  if(!control.id){
   const prefix=control.form?.id||scope.id||'screen';
   const name=String(control.name||'control').replace(/[^a-zA-Z0-9_-]/g,'-');
   const base=prefix+'-'+name;let id=base,n=1;
   while(document.getElementById(id))id=base+'-'+n++;
   control.id=id;
  }
  label.htmlFor=control.id;
  const help=control.nextElementSibling;
  if(help?.matches('p.little,p.biz-info,p.fin-help')){
   if(!help.id)help.id=control.id+'-help';
   const ids=new Set((control.getAttribute('aria-describedby')||'').split(/\s+/).filter(Boolean));
   ids.add(help.id);control.setAttribute('aria-describedby',[...ids].join(' '));
  }
 });
}
function syncMenuAccessibility(){
 const drawer=root.querySelector('.sidebar'),trigger=root.querySelector('.hamb');
 const open=menu&&!['public','info'].includes(tab);
 drawer.inert=!open;drawer.setAttribute('aria-hidden',String(!open));
 trigger.setAttribute('aria-controls','mrMainMenu');
 if(open){drawer.setAttribute('role','dialog');drawer.setAttribute('aria-modal','true')}
 else{drawer.removeAttribute('role');drawer.removeAttribute('aria-modal')}
 for(const el of [root.querySelector('header.top'),screen,root.querySelector('#quickModal'),root.querySelector('footer.footer'),document.getElementById('mrPilotBar')])if(el)el.inert=open;
 if(open&&!menuWasOpen){menuReturnFocus=document.activeElement;drawer.querySelector('.close-menu').focus({preventScroll:true})}
 if(!open&&menuWasOpen){const target=menuReturnFocus?.isConnected&&!menuReturnFocus.closest('[inert]')?menuReturnFocus:trigger;target.focus({preventScroll:true});menuReturnFocus=null}
 menuWasOpen=open;
}
function render(){updateGreeting();expireRequests();finEnsureRecurring();persistUI();const customerMode=['public','info'].includes(tab);const a=attention();root.querySelector('.hamb').style.display=customerMode?'none':'grid';root.querySelector('.sidebar').classList.toggle('open',menu&&!customerMode);root.querySelector('.shade').classList.toggle('show',menu&&!customerMode);root.querySelector('.hamb').setAttribute('aria-expanded',String(menu&&!customerMode));root.querySelector('.sidebar-list').innerHTML=Object.entries(navNames).map(([k,v])=>`<button type="button" data-tab="${k}" ${k===tab?'aria-current="page"':''} class="sideitem ${k===tab?'chosen':''}"><span class="sideico">${icons[k]}</span><span>${v}</span>${k==='visao'&&a.length?`<span class="sidecount">${a.length}</span>`:''}</button>`).join('');screen.innerHTML=({visao,agenda,clientes,cliente:customer,servicos,dinheiro,resultados,negocio,public:client,info,consultorias,suporte,treinamentos})[tab]();root.querySelector('#quickModal').innerHTML=modalRender();associateFieldLabels(screen);associateFieldLabels(root.querySelector('#quickModal'));syncMenuAccessibility();}
function finRevealSelection(act){
 if(tab!=='dinheiro')return;
 let selector='';
 if(act==='finQuickPay'||act==='finOpenDetail'||act==='finOpenPay'||act==='finOpenReplan'||act==='finOpenCorrect'||act==='finEditPayment')selector=(act==='finOpenDetail'?'#finDetail':'.fin-form');
 else if(act==='finShowOverdue'&&finOverdueOpen)selector='#finOverdueList';
 else if(act==='finCategory')selector='#finCategoryList';
 else if(act==='finHistoryType')selector='#finHistoryList';
 else if(act==='finNewExpense'||act==='finNewSale')selector='.fin-form';
 if(!selector)return;
 const el=screen.querySelector(selector);
 if(!el)return;
 // A rolagem é imediata e não interfere nos demais fluxos do app.
 el.scrollIntoView({block:'start',behavior:'instant'});
 if(el.matches('.fin-detail,.fin-form,.fin-old'))try{el.focus({preventScroll:true})}catch(_){}
}
// Reabrir uma tela recalcula a data de consulta, sem alterar os lançamentos.
function anchorScreenToToday(t){
 if(!['agenda','dinheiro','resultados'].includes(t))return;
 const current=day();
 if(t==='agenda'){selectedDate=current;agendaMonth=current.slice(0,7);}
 if(t==='dinheiro')finAnchor=current;
 if(t==='resultados')resAnchor=current;
}
function go(t){if(t==='fechamento')t='visao';anchorScreenToToday(t);closeModal();tab=t;form='';editing=null;warning='';menu=false;moneyFocusId=null;render();if((t==='agenda'||t==='visao')&&window.MR_REFRESH_PUBLIC_BOOKINGS)window.MR_REFRESH_PUBLIC_BOOKINGS();try{window.scrollTo({top:0,behavior:'instant'})}catch(_){}}
const ensureClient=(name,phone='')=>ensureClientRef(name,phone);
root.addEventListener('click',e=>{if(e.target.closest('.hamb')){menu=!menu;render();return}if(e.target.closest('.shade')||e.target.closest('.close-menu')){menu=false;render();return}const nav=e.target.closest('[data-tab]');if(nav){go(nav.dataset.tab);return}const target=e.target.closest('[data-act]');if(!target)return;const raw=target.dataset.act,sep=raw.indexOf(':'),act=sep<0?raw:raw.slice(0,sep),arg=sep<0?'':raw.slice(sep+1);const a=db.appts.find(z=>z.id===Number(arg));warning='';
 if(['openPublicLink','copyPublicLink','sharePublicLink'].includes(act)){
   if(!bizComplete()){alert('Preencha nome, telefone e endereço em Meu Negócio para publicar sua página.');return;}
   const url=location.origin+'/agenda/'+encodeURIComponent(db.settings.publicPageId);
   if(act==='openPublicLink'){const from=tab==='info'?'info':'negocio';location.assign(url+'?mr_preview='+from);}
   else if(act==='copyPublicLink'){navigator.clipboard?.writeText(url).then(()=>alert('Link copiado!')).catch(()=>prompt('Copie o link:',url));}
   else if(navigator.share){navigator.share({title:db.settings.business||'Agendamento MeuRitmo',url}).catch(()=>{});}
   else{navigator.clipboard?.writeText(url).then(()=>alert('Link copiado!')).catch(()=>prompt('Copie o link:',url));}
   return;
 }
if(act==='resPeriod'){if(!['dia','mes'].includes(arg))return;resDayCashOpen='';resPeriod=arg;resAnchor=day();resOpen='';resCostOpen='';resCashOpen='';resCashPendingOpen=false;resCostRepairOpen=false;render();return;}
if(act==='resPrev'||act==='resNext'){resDayCashOpen='';const next=resShift(resAnchor,resPeriod,act==='resPrev'?-1:1);if(resBounds(next,resPeriod).start<=day())resAnchor=next;render();return;}
if(act==='resToday'){resDayCashOpen='';resAnchor=day();render();return;}
if(act==='resCompareRun'){const eligible=resCompareEligibleMonths();resCompareDone=eligible.includes(resCompareA)&&eligible.includes(resCompareB)&&resCompareA!==resCompareB;render();return;}
if(act==='resDayCash'){resDayCashOpen=resDayCashOpen===arg?'':arg;render();return;}
if(act==='resDayFixService'){
 const item=db.services.find(s=>String(s.id)===String(arg))||db.services.find(s=>s.name===resCurrent().unknownSales.find(z=>z.resKind==='servico')?.resLabel);
 if(!item){warning='Serviço não encontrado no cadastro.';render();return;}
 tab='servicos';editing=item;serviceDetailId=item.id;serviceDraft=serviceFormDraft(item);form='service';render();return;
}
if(act==='resDayFixExtra'){
 const sale=db.extras.find(s=>String(s.id)===String(arg));if(!sale){warning='Venda não encontrada.';render();return;}
 tab='dinheiro';finHistory=false;finAnchor=day();finPeriod='mes';finCategory='recebido';finDetailRef='extra|'+sale.id;finForm='costEdit';render();return;
}
if(act==='resCashGroup'){resCashOpen=resCashOpen===arg?'':arg;render();return;}
if(act==='resCashPending'){resCashPendingOpen=!resCashPendingOpen;render();return;}
if(act==='resSection'){resOpen=resOpen===arg?'':arg;render();root.querySelector('.res-accordion [aria-expanded="true"]')?.scrollIntoView({block:'nearest',behavior:'instant'});return;}
if(act==='resSvcCover'){resServicesCoverOpen=!resServicesCoverOpen;render();return;}
 if(act==='resCostGroup'){resCostOpen=resCostOpen===arg?'':arg;render();return;}
 if(act==='resCostRepair'){if(resPeriod==='mes'&&resBounds(resAnchor,resPeriod).start.slice(0,7)===day().slice(0,7))resCostRepairOpen=!resCostRepairOpen;render();return;}
if(act==='useReceiptDue'){
 const [name,date]=arg.split('|');
 const field=target.closest('form')?.elements.namedItem(name);
 if(field?.type==='date'&&validReceiptDue(date)){field.value=date;field.focus();}
 return;
}
if(act==='finSetReceiptDue'){
 const [type,ref]=arg.split('|'),record=finRecord(type,ref);
 if(!record||!['appt','extra'].includes(type))return;
 tab='dinheiro';form='';moneyFocusId=null;finHistory=false;finPeriod='mes';finAnchor=day();finCategory='receber';
 finDetailRef=arg;finDetailOrigin='';finDetailRowIndex=null;finForm='replan';menu=false;render();
 const dateField=screen.querySelector('#frmFinReplan input[name="due"]');
 dateField?.focus();return;
}
if(act==='resFixData'){
 const all=[['appt',db.appts],['extra',db.extras]];let candidate=null;
 for(const [type,list] of all)for(const o of list){
  const payments=paymentsOf(o),i=payments.findIndex(p=>Number(p.amount)>0&&(!p.date||!methodNames[p.method]));
  if(i>=0){candidate={type,o,form:'editPayment',index:i};break;}
  if(balance(o)>0.005&&(type==='extra'||o.status==='done')&&!o.dueDate){candidate={type,o,form:'correct',index:0};break;}
 }
 if(!candidate){warning='Não foram encontrados registros pendentes de correção.';render();return;}
 tab='dinheiro';finHistory=false;finPeriod='mes';finAnchor=day();finCategory=candidate.form==='editPayment'?'recebido':'receber';
 finDetailRef=candidate.type+'|'+candidate.o.id;finDetailOrigin='';finDetailRowIndex=null;finForm=candidate.form;finEditPaymentIdx=candidate.index;menu=false;render();screen.querySelector('.fin-form')?.scrollIntoView({block:'start',behavior:'instant'});return;
}
if(act==='finOpenWhatsapp'){const phone=String(modal?.financePhone||'').replace(/\D/g,'');const message=root.querySelector('#preparedMessage')?.value||'';if(phone.length<10||!message){notice='Confira o telefone ou copie a mensagem manualmente.';render();return;}window.open('https://wa.me/55'+phone+'?text='+encodeURIComponent(message),'_blank','noopener,noreferrer');return}
 if(act==='bizCopyPhone'){clipboardWrite(onlyDigits(db.settings.contactPhone));return;}
 if(act==='bizCheckMap'){
  const frm=root.querySelector('#frmSettings');
  const f=frm?new FormData(frm):null;
  const addr=f?['street','number','district','city','state'].map(k=>String(f.get(k)||'').trim()).filter(Boolean).join(', '):bizAddressText();
  if(!addr){warning='Informe primeiro os campos do endereço.';render();return;}
  window.open('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(addr+', Brasil'),'_blank','noopener,noreferrer');return;
 }
 if(act==='bizRemoveLogo'){
  bizPendingLogo='';const target=root.querySelector('#bizLogoPreview');if(target)target.innerHTML='<span aria-hidden="true">R</span>';
  const text=root.querySelector('#bizLogoFeedback');if(text)text.textContent='A imagem será removida quando você salvar os dados do negócio.';return;
 }
if(act==='finCopyPix'){if(navigator.clipboard?.writeText){navigator.clipboard.writeText(String(db.settings.pixKey||''));finNotice='Chave Pix copiada.';}else{warning='Selecione e copie a chave Pix.';}render();return}
if(act.startsWith('fin')){
 if(finHandleClick(act,arg,target.dataset.finOrigin,target.dataset.finRow)){
  persist();render();
  finRevealSelection(act);
  return;
 }
}
// Serviços v0.7: edição, arquivamento e detalhe dentro da tela Serviços.
if(act==='pubRemoveServiceImage'){if(serviceDraft){serviceDraft.publicPhoto='';const p=root.querySelector('#pubServiceImagePreview');if(p)p.replaceChildren();const input=root.querySelector('#pubServiceImage');if(input)input.value='';}return;}
if(act==='pubRemoveCover'){publicCoverPending='';const p=root.querySelector('#pubCoverPreview');if(p)p.replaceChildren();const input=root.querySelector('#pubCoverFile');if(input)input.value='';return;}
if(['pubCatUp','pubCatDown','pubCatRename','pubCatDelete'].includes(act)){
 const cats=publicCategories(),idx=Number(arg),cat=cats[idx];if(!cat)return;
 if(act==='pubCatUp'||act==='pubCatDown'){const j=idx+(act==='pubCatUp'?-1:1);if(j<0||j>=cats.length)return;[cats[idx],cats[j]]=[cats[j],cats[idx]];}
 if(act==='pubCatRename'){const raw=window.prompt('Novo nome da categoria',cat);if(raw===null)return;const next=categoryName(raw);if(!next||next==='__new'||cats.some((c,i)=>i!==idx&&c.toLocaleLowerCase('pt-BR')===next.toLocaleLowerCase('pt-BR'))){window.alert('Escolha um nome válido e diferente das demais categorias.');return;}cats[idx]=next;db.services.forEach(s=>{if(s.publicCategory===cat)s.publicCategory=next;});}
 if(act==='pubCatDelete'){if(!window.confirm('Excluir a categoria? Os serviços serão preservados em Outros serviços.'))return;cats.splice(idx,1);db.services.forEach(s=>{if(s.publicCategory===cat)s.publicCategory='';});}
 db.settings.publicCategories=cats;persist();render();return;
}

if(act==='serviceNew'){editing=null;serviceDetailId=null;serviceDraft=serviceFormDraft(null);form='service';servicesNotice='';render();return;}
if(act==='openService'){serviceDetailId=Number(arg);form='serviceDetail';servicesNotice='';render();return;}
if(act==='serviceEdit'){editing=db.services.find(s=>s.id===Number(arg))||null;if(!editing)return;serviceDetailId=editing.id;serviceDraft=serviceFormDraft(editing);form='service';servicesNotice='';render();return;}
if(act==='serviceCancel'){form=serviceDetailId?'serviceDetail':'';editing=null;serviceDraft=null;warning='';render();return;}
if(act==='serviceClose'){serviceDetailId=null;form='';editing=null;serviceDraft=null;render();return;}
if(act==='serviceArchiveToggle'){servicesArchiveOpen=!servicesArchiveOpen;render();return;}
if(act==='serviceArchive'){
 const item=db.services.find(s=>s.id===Number(arg));if(!item||item.archived)return;
 if(!window.confirm('Arquivar '+item.name+'? Novas reservas serão desativadas. Agendamentos existentes e histórico serão mantidos.'))return;
 item.archived=true;item.online=false;form='serviceDetail';serviceDetailId=item.id;servicesNotice='Serviço arquivado sem alterar registros anteriores.';persist();render();return;
}
if(act==='serviceReactivate'){
 const item=db.services.find(s=>s.id===Number(arg));if(!item||!item.archived)return;
 item.archived=false;item.online=false;form='serviceDetail';serviceDetailId=item.id;servicesArchiveOpen=true;servicesNotice='Reativado como somente interno. Habilite no link público se desejar.';persist();render();return;
}
if(act==='resetServices')return;
// Cliente: ações aprovadas da Tela 3, sem duplicar fluxos de Agenda/Dinheiro.
if(act==='customer'){selectedClientId=Number(arg);tab='cliente';form='';clientDraft={name:'',phone:'',allowShared:false};render();return;}
if(act==='newclient'){tab='clientes';form='client';warning='';clientDraft={name:'',phone:'',allowShared:false};render();return;}
if(act==='editClient'){const c=clientById(selectedClientId);if(!c)return;form='editClient';warning='';clientDraft={name:c.name,phone:c.phone||'',allowShared:false};render();return;}
if(act==='cancelClientForm'){form='';warning='';render();return;}
if(act==='linkBookingClient'&&form==='appt'&&bookingIdentityMismatch){
 const c=clientById(arg);if(!c||onlyDigits(c.phone)!==newApptPhone)return;
 appointmentClientId=c.id;bookingIdentityMismatch=false;newApptClient=c.name;newApptPhone=c.phone||'';render();return;
}
if(act==='fromClientBook'){
 const c=clientById(selectedClientId);if(!c)return;
 appointmentClientId=c.id;bookingIdentityMismatch=false;newApptClient=c.name;newApptPhone=c.phone||'';newApptTime='';newApptException=false;form='appt';selectedDate=day(1);tab='agenda';agendaMode='dia';render();return;
}
if(act==='clientWhatsapp'){const c=clientById(selectedClientId);if(!c?.phone)return;modal={type:'clientWhatsapp',id:c.id};render();return;}
if(act==='clientHistory'){modal={type:'clientHistory',id:Number(arg)};render();return;}
if(act==='clientCollect'){const c=clientById(Number(arg));if(!c||!overdueAmount(c.id))return;modal={type:'clientCollect',id:c.id};render();return;}
if(act==='clearMoneyFocus'){moneyFocusId=null;render();return;}
if(act==='clientMoney'||act==='historyMoney'){
 const linked=act==='historyMoney'?db.appts.find(a=>a.id===Number(arg)):owedFor(Number(arg)).sort((a,b)=>(a.dueDate||'9999').localeCompare(b.dueDate||'9999'))[0];
 moneyFocusId=linked?.id||null;closeModal();tab='dinheiro';form='';render();root.querySelector('#finDetail')?.scrollIntoView({behavior:'instant',block:'start'});return;
}
if(act==='copyClientCollect'){
 const field=root.querySelector('#clCollectText');if(!field)return;
 modal.message=field.value;field.select();
 if(navigator.clipboard?.writeText){navigator.clipboard.writeText(field.value).then(()=>{notice='Mensagem copiada.';}).catch(()=>{});}
 else {try{document.execCommand('copy')}catch(_){}}
 return;
}
if(act==='openClientWhatsapp'){
 const c=clientById(modal?.id),phone=onlyDigits(c?.phone);if(!c||phone.length<10)return;
 const raw=root.querySelector('#clCollectText')?.value||'';
 if(raw)modal.message=raw;
 const link='https://wa.me/55'+phone+(raw?'?text='+encodeURIComponent(raw):'');
 window.open(link,'_blank','noopener,noreferrer');return;
}
if(act==='resetClients')return;
if(act==='publicCorrect'){publicMismatch=false;render();root.querySelector('#frmPublic [name="name"]')?.focus();return;}
if(act==='publicContinue'){const {name,phone}=publicDraft;publicMismatch=false;if(commitPublicBooking(name,phone)){persist();render();}else render();return;}
if(act==='agMode'){agendaMode=arg;form='';if(arg==='mes')agendaMonth=selectedDate.slice(0,7);render();return}
if(act==='agPrev'||act==='agNext'){
 const direction=act==='agPrev'?-1:1;
 if(agendaMode==='dia')selectedDate=offsetDay(selectedDate,direction);
 else if(agendaMode==='semana')selectedDate=offsetDay(selectedDate,7*direction);
 else {const x=dayObj(agendaMonth+'-01');x.setMonth(x.getMonth()+direction);agendaMonth=iso(x).slice(0,7);}
 form='';render();return;
}
if(act==='agToday'){selectedDate=day();agendaMonth=selectedDate.slice(0,7);form='';render();return}
if(act==='goDay'){selectedDate=arg;agendaMode='dia';form='';render();return}
if(act==='toggleRequests'){form=form==='requests'?'':'requests';render();return}
if(act==='newblock'){form='block';render();return}
if(act==='lunch'){form=form==='lunch'?'':'lunch';render();return}
if(act==='reserveLunch'){
 const start=toMin(arg),end=start+60,existing=db.blocks.find(b=>b.date===selectedDate&&b.kind==='lunch');
 if(existing){warning='Libere o almoço anterior antes de reservar outro.';render();return}
 if(conflicts(selectedDate,start,end)){warning='Esse intervalo está ocupado.';render();return}
 db.blocks.push({id:id(),date:selectedDate,start:arg,end:hhmm(end),kind:'lunch',reason:'Almoço'});
 form='';persist();render();return;
}
if(act==='removeBlock'){
 const b=db.blocks.find(x=>x.id===Number(arg));
 if(b){db.blocks=db.blocks.filter(x=>x.id!==b.id);form='';persist();render()}return;
}
if(act==='slotShare'){
 const [start,end]=arg.split(':').length===4?[arg.slice(0,5),arg.slice(6)]:['',''];
 if(!start||!end)return;
 shareSlot={date:selectedDate,start,end};modal={type:'slotShare'};notice='';render();return;
}
if(act==='testSlot'){
 if(!shareSlot)return;
 publicDate=shareSlot.date;publicTime=shareSlot.start;
 const duration=toMin(shareSlot.end)-toMin(shareSlot.start);
 const opts=db.services.filter(x=>publicServiceVisible(x)&&x.dur<=duration&&allowsServiceTime(publicDate,x,toMin(shareSlot.start),toMin(shareSlot.start)+x.dur));
 if(!opts.length){notice='Não há serviços compatíveis com esse intervalo.';render();return}
 publicService=opts[0].id;publicDone=false;modal=null;tab='public';render();return;
}
if(act==='copySlot'){
 const o=shareSlot;if(!o)return;
 const val=`Tenho um horário livre em ${dateLabel(o.date)}, a partir das ${o.start}. Se quiser agendar, me chame por aqui!`;
 if(navigator.clipboard?.writeText)clipboardWrite(val);else{notice='Cópia automática indisponível neste navegador.';render()}return;
}
if(act==='copyConfirmation'){if(!lastPublic)return;const text=`Meu atendimento ${lastPublic.confirmed?'está confirmado':'foi solicitado'}: ${lastPublic.service}, ${dateLabel(lastPublic.date)} às ${lastPublic.time}.${bizComplete()?' Local: '+bizAddressText()+'. Como chegar: '+bizMapUrl():''}`;if(navigator.clipboard?.writeText)clipboardWrite(text);return}
if(act==='proposalChat'||act==='proposalSend'){
 const a=db.appts.find(z=>String(z.id)===String(arg)),p=a&&pendingProposalFor(a.id);
 if(!a||!p)return;
 openApptWhatsApp(a,act==='proposalSend'?rebookMessageFor(a,p):'');return;
}
 if(act==='preparePresence'||act==='prepareThanks'){
  const appointment=db.appts.find(z=>String(z.id)===String(arg));
  if(communicationModal(act==='preparePresence'?'presence':'thanks',appointment))render();
  return;
 }
 if(act==='openPreparedWhatsapp'){
 if(modal?.communication==='presence'){
  const appointment=db.appts.find(z=>String(z.id)===String(modal.apptId));
  if(!canRequestPresence(appointment)||appointment.date!==modal.apptDate||appointment.time!==modal.apptTime){
   modal.message=root.querySelector('#preparedMessage')?.value??modal.message;
   notice='O horário mudou ou já começou. Consulte a agenda antes de enviar.';render();return;
  }
 }
 const phone=onlyDigits(modal?.clientPhone||modal?.financePhone),message=root.querySelector('#preparedMessage')?.value??modal?.message??'';
 if(![10,11].includes(phone.length)){notice='Cliente sem WhatsApp válido. Atualize o telefone no cadastro.';render();return;}
  if(modal?.communication&&!message.trim()){notice='Preencha a mensagem antes de abrir o WhatsApp.';modal.message=message;render();return;}
  if(modal)modal.message=message;
 window.open('https://wa.me/55'+phone+(message?'?text='+encodeURIComponent(message):''),'_blank','noopener,noreferrer');return;
 }
 if(act==='copyPrepared'){
  const val=root.querySelector('#preparedMessage')?.value||'';if(modal)modal.message=val;
 if(navigator.clipboard?.writeText)clipboardWrite(val);else{notice='Selecione e copie o texto manualmente.';render()}return;
}
if(act==='simClock'){return;
 if(arg==='real')demoMinutes=null;
 else{const parts=arg.split(':').map(Number);demoMinutes=parts[0]*60+parts[1];}
 // Ao alternar entre o cenario de 02/11 e o relogio real, alinhar a data da Agenda.
 selectedDate=day();agendaMonth=day().slice(0,7);publicDate=day(1);
 expireRequests();render();return;
}
if(act==='resetAgenda')return;

if(act==='closeModal'){closeModal();render();return}
if(act==='openFinish'&&a&&a.status==='planned'){openModal('finish',a.id);return}
if(act==='openReceive'&&a&&['planned','done'].includes(a.status)){openModal('receive',a.id);return}
if(act==='openExpense'){openModal('expense',Number(arg));return}
if(act==='attentionMoney'){
 const [kind,...parts]=arg.split('|'),recordId=parts.join('|');
 if(!['expense','extra','appt'].includes(kind)||!finRecord(kind,recordId))return;
 finHistory=false;finAnchor=day();finPeriod='mes';finCategory=kind==='expense'?'pagar':'receber';finDetailRef=kind+'|'+recordId;finDetailOrigin='';finDetailRowIndex=null;finForm='';
 go('dinheiro');root.querySelector('#finDetail')?.scrollIntoView({block:'start',behavior:'instant'});return;
}
if(act==='openActions'&&a){openModal('actions',a.id);return}
if(act==='openRebook'&&a){openModal('rebook',a.id);return}
if(act==='openDueReceipt'){openModal('dueReceipt',Number(arg));return}
if(act==='openDueExpense'){openModal('dueExpense',Number(arg));return}
if(act==='openCustomerId'){selectedClientId=Number(arg);closeModal();tab='cliente';render();return;}
if(act==='openCustomer'){closeModal();const related=db.clients.find(c=>sameName(c.name,decodeURIComponent(arg)));selectedClientId=related?.id??null;tab='cliente';render();return}
if(act==='markMissed'&&a&&a.status==='planned'){
 a.status='missed';clearPendingProposalFor(a.id);closeModal();persist();render();return;
}
if(act==='markCancelled'&&a&&a.status==='planned'){
 a.status='cancelled';clearPendingProposalFor(a.id);persist();notice='';modal={type:'message',title:'Avisar cancelamento',clientPhone:apptWhatsAppPhone(a),message:`Olá, ${a.client}! Infelizmente não conseguirei realizar seu atendimento na data combinada. Peço desculpas pelo transtorno. Se desejar, podemos combinar um novo horário. Obrigado pela compreensão!`};render();return;
}
if(act==='openAdvance'){openModal('advance',Number(arg));return}
if(act==='resolveAdvance'){
 const a=db.appts.find(z=>z.id===modal?.id);if(!a||db.advanceResolutions[a.id]||arg!=='credit')return;
 if(!window.MR_CORE.grantCustomerCredit(db,a,amountPaid(a),day())){dialogError='Não foi possível vincular este crédito a um cadastro de cliente.';render();return}
 closeModal();persist();render();return;
}
if(act==='acceptProposal'){
 const o=db.proposals.find(p=>p.apptId===Number(arg)&&p.status==='pending');const a=db.appts.find(a=>a.id===Number(arg));
 if(!o||!a||a.status!=='planned')return;
 const m=toMin(o.time);
 const issue=proposalSlotIssue(a,o);
 if(issue){
  dialogError=proposalIssueText(issue);
  modal={type:'rebook',id:a.id};render();return;
 }
 a.date=o.date;a.time=o.time;delete a.presenceConfirmation;o.status='accepted';closeModal();persist();render();return;
}
if(act==='dropProposal'){
 const o=db.proposals.find(p=>p.apptId===Number(arg)&&p.status==='pending');if(o)o.status='cancelled';closeModal();persist();render();return;
}
if(act==='toggleCustomerCredit'&&modal?.type==='finish'){modal.useCustomerCredit=!modal.useCustomerCredit;payMode='';payMethod='';payMethod2='';splitPayment=false;draft={};dialogError='';render();return}
if(act==='payMode'){payMode=arg;draft={};dialogError='';render();return}
if(act==='payMethod'){captureDraft();payMethod=arg;dialogError='';render();return}
if(act==='payMethod2'){captureDraft();payMethod2=arg;dialogError='';render();return}
if(act==='toggleSplit'){captureDraft();splitPayment=!splitPayment;payMethod2='';draft={};render();return}
if(act==='group'){expandedGroup=expandedGroup===arg?'':arg;render();return}
if(act==='openShare'){const o=findOpportunity();if(o){modal={type:'share',kind:o};notice='';render()}return}
if(act==='copyShare'){const field=root.querySelector('#shareText');if(field){const val=field.value;const fall=()=>{field.select();try{notice=document.execCommand('copy')?'Texto copiado.':'Selecione o texto para copiar.'}catch(_){notice='Selecione o texto para copiar.'}modal.text=val;render()};if(navigator.clipboard?.writeText)navigator.clipboard.writeText(val).then(()=>{notice='Texto copiado.';modal.text=val;render()}).catch(fall);else fall()}return}

if(act==='nav'){go(arg);return}
if(act==='public'){shareSlot=null;tab='public';menu=false;publicDone=false;publicTime='';publicDraft={name:'',phone:''};publicMismatch=false;const opts=db.services.filter(publicServiceVisible);if(opts.length&&!opts.some(s=>s.id===publicService))publicService=opts[0].id}
if(act==='linkinfo'){tab='info';menu=false}
if(act==='cancel'){form='';editing=null}
if(act==='newappt'){appointmentClientId=null;bookingIdentityMismatch=false;tab='agenda';form='appt';newApptTime='';newApptClient='';newApptPhone='';newApptException=false}
if(act==='newclient'){tab='clientes';form='client'}
if(act==='customer'){clientSearch=decodeURIComponent(arg);tab='cliente'}
if(act==='addservice'){tab='servicos';form='service';editing=null;serviceDetailId=null;serviceDraft=serviceFormDraft(null)}
if(act==='edit'){tab='servicos';form='service';editing=db.services.find(s=>s.id===Number(arg))||null;serviceDraft=serviceFormDraft(editing)}
if(act==='toggle'){const s=db.services.find(s=>s.id===Number(arg));if(s&&!s.archived)s.online=!s.online}
if(act==='expense'||act==='quickExpense'){tab='dinheiro';form='expense'}
if(act==='income'||act==='quickIncome'){tab='dinheiro';form='income';entryDate=act==='quickIncome'?closeDate:day()}
if(act==='rescheduleExpense'||act==='rescheduleReceipt'){tab='dinheiro';form=act;editing=Number(arg)}
if(act==='chooseService'){publicService=Number(arg);publicTime=shareSlot?.start||''}
if(act==='chooseDay'){publicDate=day(Number(arg));publicTime=''}
if(act==='chooseTime')publicTime=arg;
if(act==='approve'&&a&&a.status==='request'){
 a.status='planned';persist();const map=bookingConfirmationMapUrl();modal={type:'message',title:'Avisar confirmação',
 clientPhone:apptWhatsAppPhone(a),info:'Agendamento confirmado. Revise a mensagem e envie pelo WhatsApp.',
 message:communicationMessage('approval',a)+`${map?`\n\n📍 Como chegar: ${map}`:""}`};
 render();return;
}
if(act==='reject'&&a&&a.status==='request'){
 a.status='rejected';persist();modal={type:'message',title:'Avisar recusa',
 clientPhone:apptWhatsAppPhone(a),info:'Solicitação recusada. Revise a mensagem e, se desejar, avise pelo WhatsApp.',
 message:`Olá, ${a.client}! Não conseguirei confirmar o atendimento de ${a.service} em ${dateLabel(a.date)}, às ${a.time}. Podemos combinar outro horário pelo WhatsApp.`};
 render();return;
}
if(act==='finishpaid'&&a&&a.status==='planned'){openModal('finish',a.id);return}
if(act==='finishdue'&&a&&a.status==='planned'){openModal('finish',a.id);return}
if(act==='missed'&&a&&a.status==='planned')a.status='missed';
if(act==='receive'&&a&&a.status==='done'){openModal('receive',a.id);return}
if(act==='pay'){openModal('expense',Number(arg));return}
if(act==='reset')return;
persist();render();});
root.addEventListener('keydown',e=>{
 if(menu){
  if(e.key==='Escape'){e.preventDefault();e.stopPropagation();menu=false;render();return}
  if(e.key==='Tab'){
   const drawer=root.querySelector('.sidebar');
   const items=[...drawer.querySelectorAll('button:not([disabled]),a[href],[tabindex="0"]')].filter(el=>el.getClientRects().length);
   const first=items[0],last=items[items.length-1];
   if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
   else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  }
 }
 if(e.key==='Escape'&&modal){closeModal();render()}else if((e.key==='Enter'||e.key===' ')&&e.target.classList?.contains('current-touch')){e.preventDefault();const aid=e.target.dataset.act.split(':')[1];openModal('actions',Number(aid))}});
root.addEventListener('input',e=>{if(['pubDescription','pubBusinessDescription'].includes(e.target.id)){const c=root.querySelector('#'+e.target.id+'Count');if(c)c.textContent=e.target.value.length+'/300 caracteres';}if(e.target.closest('#frmSettings')&&['pubBusinessDescription','business'].includes(e.target.name))refreshPublicTheme(e.target.form);if(e.target.id==='svcMaterial'){const note=root.querySelector('#svcMaterialAlert');if(note)note.hidden=resMaterialKnown(e.target.value);}if(e.target.closest('#frmClient')){const f=e.target;if(f.name==='name')clientDraft.name=f.value;if(f.name==='phone')clientDraft.phone=f.value;if(f.name==='allowShared')clientDraft.allowShared=f.checked;}if(e.target.closest('#frmPublic')){const f=e.target;if(f.name==='name')publicDraft.name=f.value;if(f.name==='phone')publicDraft.phone=f.value;}if(e.target.id==='searchclient'){const pos=e.target.selectionStart;clientSearch=e.target.value;render();const inp=root.querySelector('#searchclient');if(inp){inp.focus();inp.setSelectionRange(pos,pos)}}});
root.addEventListener('change',e=>{
 if(e.target.name==='pubPalette'&&e.target.closest('#frmSettings')){refreshPublicTheme(e.target.form);return;}
 if(e.target.id==='pubCategory'){const el=root.querySelector('#pubNewCategoryWrap');if(el)el.hidden=e.target.value!=='__new';return;}
 if(['pubServiceImage','pubCoverFile'].includes(e.target.id)){
  const input=e.target,frm=input.closest('form'),isService=input.id==='pubServiceImage',draft=serviceDraft;
  const feedback=root.querySelector(isService?'#pubServiceImageFeedback':'#pubCoverFeedback'),preview=root.querySelector(isService?'#pubServiceImagePreview':'#pubCoverPreview');
  if(!input.files?.length)return;
  const submit=frm.querySelector('button[type=submit]');submit.disabled=true;input.disabled=true;
  if(feedback)feedback.textContent='Preparando foto...';
  preparePublicImage(input,isService?800:1100,isService?160000:240000).then(data=>{
   if(!input.isConnected||isService&&draft!==serviceDraft)return;
   if(data){if(isService&&draft)draft.publicPhoto=data;else if(!isService)publicCoverPending=data;if(preview){preview.innerHTML=window.MR_SECURITY.logoHTML(data,'Foto selecionada');const im=preview.querySelector('img');if(im){im.style.maxWidth='100%';im.style.maxHeight='160px';im.style.borderRadius='12px';}}if(feedback)feedback.textContent='Foto preparada. Salve para publicar.';}
  }).catch(err=>{if(feedback)feedback.textContent=err.message||'Não foi possível preparar a foto.';}).finally(()=>{input.disabled=false;submit.disabled=false;input.value='';});
  return;
 }

 if(e.target.id==='finExpenseType'){
  const examples={fixo:'Aluguel, água, energia, telefone e internet.',materiais:'Materiais para os serviços, limpeza e escritório.',retirada:'Dinheiro retirado para uso pessoal.'};
  const help=root.querySelector('#finExpenseTypeHelp');if(help)help.textContent=examples[e.target.value]||'';
  return;
 }

 if(e.target.id==='bizLogoFile'){
  const file=e.target.files?.[0],feedback=root.querySelector('#bizLogoFeedback');
  if(!file)return;
  if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>3*1024*1024){if(feedback)feedback.textContent='Escolha uma imagem JPG, PNG ou WebP de até 3 MB.';e.target.value='';return;}
  const reader=new FileReader();
  reader.onload=()=>{
   const img=new Image();img.onload=()=>{
    const scale=Math.min(1,520/Math.max(img.naturalWidth,img.naturalHeight));
    const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
    const ctx=canvas.getContext('2d');if(!ctx){if(feedback)feedback.textContent='Não foi possível preparar a imagem.';return;}
    ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
    bizPendingLogo=canvas.toDataURL('image/jpeg',0.8);
    const preview=root.querySelector('#bizLogoPreview');if(preview)preview.innerHTML=window.MR_SECURITY.logoHTML(bizPendingLogo,'Nova logo selecionada');
    if(feedback)feedback.textContent='Imagem preparada. Toque em Salvar dados do negócio.';
   };img.onerror=()=>{if(feedback)feedback.textContent='Não foi possível ler esta imagem.';};img.src=String(reader.result);
  };reader.onerror=()=>{if(feedback)feedback.textContent='Falha ao ler a imagem.';};reader.readAsDataURL(file);return;
 }

if(e.target.id==='resCompareA'||e.target.id==='resCompareB'){if(e.target.id==='resCompareA')resCompareA=e.target.value;else resCompareB=e.target.value;resCompareDone=false;render();return;}

if(e.target.matches('#frmFinSale [name=method]')){const credit=e.target.value==='credito';const note=root.querySelector('[data-fin-credit-help]');if(note)note.hidden=!credit;if(credit){const sit=root.querySelector('#finSaleSituation');if(sit)sit.value='paid';}return;}
if(e.target.matches('[data-fin-cost-switch]')){finSaleCost=e.target.checked;const target=root.querySelector('[data-fin-cost-field]');if(target)target.hidden=!finSaleCost;return}
if(e.target.id==='finService'){const svc=db.services.find(z=>String(z.id)===e.target.value);if(svc){const price=root.querySelector('#finSaleAmount'),cost=root.querySelector('#frmFinSale [name=materialCost]');if(price)price.value=svc.price;if(cost)cost.value=svc.materialCost??'';}return}if(e.target.name==='exception'&&e.target.closest('#frmAppt')){newApptException=e.target.checked;const b=root.querySelector('#frmAppt button[type=submit]');if(b)b.textContent=newApptException?'Agendar assim mesmo':'Salvar agendamento'}if(e.target.id==='datepick'){selectedDate=e.target.value;render()}if(e.target.id==='closedate'){closeDate=e.target.value;render()}});
root.addEventListener('submit',e=>{const formId=e.target.id;if(!['frmAppt','frmBlock','frmService','frmMoney','frmPublic','frmClient','frmReschedule','frmSettings','frmReminder','frmFinExpense','frmFinSale','frmFinPay','frmFinReplan','frmFinCorrect','frmFinPaymentEdit','frmFinPix','frmResultCard','frmResultCash','frmResCostRepair','frmFinSaleCostEdit','frmCommunicationSettings','frmPresenceState'].includes(formId))return;e.preventDefault();warning='';const f=new FormData(e.target);
 if(formId==='frmPresenceState'){
  const appointment=db.appts.find(z=>String(z.id)===String(modal?.apptId));
  if(modal?.communication!=='presence'||!appointment||appointment.date!==modal.apptDate||appointment.time!==modal.apptTime||!setPresenceState(appointment,String(f.get('presence')??'')))return;
  modal.message=root.querySelector('#preparedMessage')?.value??modal.message;
  notice='Situação de presença registrada manualmente.';persist();render();return;
 }
 if(formId==='frmCommunicationSettings'){
  const leadMinutes=Number(f.get('leadMinutes'));
  if(![30,60,120].includes(leadMinutes))return;
  const custom={leadMinutes};
  for(const kind of Object.keys(communicationDefaults)){
   const value=String(f.get(kind)??'').trim();
   if(value.length>800)return;
   custom[kind]=value;
  }
  db.settings.whatsappMessages=custom;warning='Mensagens do WhatsApp salvas.';persist();render();return;
 }
 if(formId==='frmFinSaleCostEdit'){
 const [type,ref]=String(finDetailRef||'').split('|'),sale=type==='extra'?db.extras.find(o=>String(o.id)===String(ref)):null;
 const cost=String(f.get('cost')??'').trim();
 if(!sale||cost===''||!Number.isFinite(Number(cost))||Number(cost)<0){warning='Informe um custo válido. Pode ser R$ 0,00.';render();return;}
 sale.materialCost=resRound(Number(cost));finForm='';finNotice='Custo da venda registrado.';persist();render();return;
}
if(formId==='frmResCostRepair'){
  const snap=resCurrent(),currentMonth=day().slice(0,7);
  if(resPeriod!=='mes'||snap.bounds.start.slice(0,7)!==currentMonth){warning='A correção em grupo vale apenas para o mês atual.';resCostRepairOpen=false;render();return;}
  const missing=new Map();snap.unknownSales.forEach(s=>{const k=s.resKind+'|'+(s.resKind==='servico'?s.raw.serviceId||s.resLabel:s.resLabel);if(!missing.has(k))missing.set(k,[]);missing.get(k).push(s);});
  const list=[...missing.values()];const values=list.map((_,i)=>String(f.get('cost'+i)??''));
  if(!list.length||values.some(v=>v.trim()===''||!Number.isFinite(Number(v))||Number(v)<0)){warning='Preencha todos os custos. Se não utilizou material, informe 0.';render();return;}
  if(!window.confirm('Aplicar os custos aos registros incompletos deste mês? Meses anteriores não serão alterados.'))return;
  list.forEach((group,i)=>{
   const cost=resRound(Number(values[i]));
   group.forEach(s=>{if(String(s.resSaleDate||'').slice(0,7)===currentMonth&&!resMaterialKnown(s.raw.materialCost))s.raw.materialCost=cost;});
   const first=group[0];
   if(first?.resKind==='servico'){
    const svc=db.services.find(v=>String(v.id)===String(first.raw.serviceId)||((first.raw.serviceId==null)&&v.name===first.resLabel));
    if(svc&&!resMaterialKnown(svc.materialCost))svc.materialCost=cost;
   }
  });
  resCostRepairOpen=false;persist();render();return;
 }
 if(formId==='frmResultCard'){
  const rawTerm=String(f.get('termDays')||'').trim(),termDays=rawTerm===''?'30':rawTerm;
  if(!/^\d+$/.test(termDays)||Number(termDays)>365){warning='Informe um prazo de 0 a 365 dias corridos.';render();return;}
  db.settings.cardTermDays=Number(termDays);db.settings.cardTermCustomized=true;
  warning='Prazo do crédito salvo. A alteração vale apenas para novas vendas.';persist();render();return;
 }
if(formId==='frmResultCash'){
 const openDate=String(f.get('openingDate')||''),balanceValue=String(f.get('openingBalance')||''),safety=String(f.get('safetyReserve')||''),other=String(f.get('otherReserve')||'');
 if((openDate&&openDate>day())||[balanceValue,safety,other].some(v=>v!==''&&(!Number.isFinite(Number(v))||Number(v)<0))){warning='Confira os valores e a data inicial.';render();return;}
 Object.assign(db.settings,{openingDate:openDate,openingBalance:balanceValue,safetyReserve:safety,otherReserve:other,cashComplete:!!f.get('complete')});warning='Dados de estimativa salvos.';persist();render();return;
}
if(formId.startsWith('frmFin')){
 const saved=finSubmit(formId,f);
 if(!saved&&formId==='frmFinSale'){
  e.target.querySelector('[role="alert"]').textContent=warning;
  return;
 }
 if(saved)persist();
 render();return;
}
if(formId==='frmService'){
 const name=String(f.get('name')||'').trim(),priceText=String(f.get('price')||''),price=Number(priceText),dur=Number(f.get('dur')),
 costText=String(f.get('materialCost')||''),materialCost=costText===''?null:Number(costText),
 otherCostText=String(f.get('otherCost')||''),otherCost=otherCostText===''?0:Number(otherCostText),
 online=f.get('visibility')==='public',autoConfirm=false;
 const error=(msg)=>{let el=e.target.querySelector('.svc-error');if(!el){el=document.createElement('div');el.className='svc-error';el.setAttribute('role','alert');e.target.querySelector('.buttons')?.before(el);}el.textContent=msg;el.scrollIntoView({block:'nearest'});};
 if(!validServiceDuration(dur)){error('Escolha uma duração entre 15 e 240 minutos, em intervalos de 15 minutos.');return;}
 if(!name||priceText.trim()===''||!Number.isFinite(price)||price<0||(materialCost!==null&&!Number.isFinite(materialCost))||(materialCost!==null&&materialCost<0)||!Number.isFinite(otherCost)||otherCost<0){error('Confira os valores de custo: nenhum pode ser negativo ou inválido.');return;}
 if(db.services.some(z=>z.id!==editing?.id&&z.name.trim().toLocaleLowerCase('pt-BR')===name.toLocaleLowerCase('pt-BR'))){error('Já existe um serviço com este nome. Use outro nome para evitar confusão no catálogo.');return;}
 const days=[];
 for(let i=0;i<7;i++){
  if(!f.get('available_'+i)){days.push(null);continue;}
  const start=String(f.get('from_'+i)||''),end=String(f.get('until_'+i)||'');
  if(!/^\d{2}:\d{2}$/.test(start)||!/^\d{2}:\d{2}$/.test(end)||toMin(start)>=toMin(end)){error('Confira a faixa de horários selecionada para '+wsShort[i]+'.');return;}
  days.push({start,end});
 }
 if(!days.some(Boolean)){error('Marque pelo menos um dia e seu horário para este serviço.');return;}
 const rawCategory=String(f.get('pubCategory')||''),typedCategory=categoryName(rawCategory==='__new'?f.get('pubNewCategory'):rawCategory),knownCats=publicCategories();
 const publicCategory=knownCats.find(c=>c.toLocaleLowerCase('pt-BR')===typedCategory.toLocaleLowerCase('pt-BR'))||typedCategory;
 const publicDescription=String(f.get('pubDescription')||'').trim().slice(0,300),publicPhoto=publicImage(serviceDraft?.publicPhoto||''),publicPriority=f.get('pubPriority')==='high'?'high':'normal',publicPriceFrom=f.get('pubPriceFrom')==='1';
 const legacy=editing?.online&&!editing?.archived&&(!editing.publicCategory||!editing.publicDescription||!publicImage(editing.publicPhoto));
 if(online&&!legacy&&(!publicCategory||publicCategory==='__new'||!publicDescription||!publicPhoto)){error('Para publicar, informe categoria, descrição e uma foto do serviço.');return;}
 if(publicCategory==='__new'){error('Informe um nome de categoria válido.');return;}
 if(publicCategory&&!knownCats.includes(publicCategory))db.settings.publicCategories=[...knownCats,publicCategory];
 const obj={name,price,dur,materialCost,otherCost,online,autoConfirm,availability:{mode:'custom',days},publicCategory,publicDescription,publicPhoto,publicPriority,publicPriceFrom};
 let fixedCurrent=0;
 if(editing){
  const previousName=editing.name;
  Object.assign(editing,obj);serviceDetailId=editing.id;
  // Repara SOMENTE lacunas do mês atual, mesmo que o catálogo já possua
  // valor conhecido. Jamais reescreve custos existentes nem meses anteriores.
  if(resMaterialKnown(materialCost))fixedCurrent=resApplyCurrentMissingMaterial(editing.id,name,materialCost,previousName);
 }else{const created={id:id(),archived:false,...obj};db.services.push(created);serviceDetailId=created.id;}
 editing=null;serviceDraft=null;form='serviceDetail';servicesNotice=fixedCurrent
  ?`Serviço salvo. Custo aplicado a ${fixedCurrent} atendimento(s) deste mês que ainda estavam sem custo. Meses anteriores permanecem iguais.`
  :'Serviço salvo. Atendimentos com custo informado e meses anteriores permanecem preservados.';
}
if(formId==='frmClient'){
 const name=String(f.get('name')||'').trim(),phone=onlyDigits(f.get('phone')),editingClient=form==='editClient'?clientById(selectedClientId):null;
 clientDraft={name,phone,allowShared:!!f.get('allowShared')};
 if(!name||phone&&(phone.length<10||phone.length>11)){warning='Informe um nome e um telefone válido (10 ou 11 dígitos), ou deixe o telefone vazio.';render();return;}
 const suspects=db.clients.filter(c=>c.id!==editingClient?.id&&((phone&&onlyDigits(c.phone)===phone)||sameName(c.name,name)));
 if(suspects.length&&!clientDraft.allowShared){warning='Já existe pessoa com esse nome ou telefone. Confira se é o mesmo cliente. Se for outra pessoa, confirme abaixo para manter históricos separados.';render();return;}
 if(editingClient){editingClient.name=name;editingClient.phone=phone;for(const a of apptsFor(editingClient.id)){a.client=name;a.phone=phone;}}
 else db.clients.push({id:id(),name,phone});
 form='';warning='';clientDraft={name:'',phone:'',allowShared:false};
}
if(formId==='frmAppt'){
 const name=String(f.get('client')||'').trim(),phone=String(f.get('phone')||'').replace(/\D/g,''),d=String(f.get('date')||selectedDate),time=String(f.get('time')||''),service=db.services.find(z=>z.id===Number(f.get('service'))),t=time?toMin(time):NaN;
 newApptTime=time;newApptClient=name;newApptPhone=phone;newApptService=service?.id||'';newApptException=!!f.get('exception');selectedDate=d;
 if(!name||!bookableService(service)||!Number.isFinite(t)||d<day()||(d===day()&&t<todayMinute())||t+service.dur>1440||conflicts(d,t,t+service.dur)){
  warning='Confira cliente, data e disponibilidade. Não é possível usar horários ocupados ou passados.';render();return;
 }
 const exception=!allowsServiceTime(d,service,t,t+service.dur);
 if(exception&&!f.get('exception')){warning='Fora da disponibilidade deste serviço: marque a opção de agendamento excepcional para confirmar.';render();return}
 if(phone.length>0&&(phone.length<10||phone.length>11)){warning='Digite um WhatsApp válido ou deixe o campo vazio.';render();return;}
 if(!appointmentClientId&&phone&&db.clients.some(c=>onlyDigits(c.phone)===phone&&!sameName(c.name,name))&&!f.get('allowShared')){
  bookingIdentityMismatch=true;warning='Este telefone já aparece com outro nome. Confira os dados. Se for outra pessoa ou um telefone compartilhado, confirme abaixo.';render();return;
 }
 const linked=appointmentClientId?clientById(appointmentClientId):ensureClientRef(name,phone);
 if(!linked){warning='Selecione um cliente válido.';render();return;}
 db.appts.push({id:id(),clientId:linked.id,client:linked.name,phone:linked.phone||'',date:d,time,service:service.name,serviceId:service.id,price:service.price,dur:service.dur,materialCost:service.materialCost??null,otherCost:service.otherCost??0,status:'planned',source:'owner'});
 selectedDate=d;form='';newApptTime='';appointmentClientId=null;bookingIdentityMismatch=false;warning='';
}
if(formId==='frmBlock'){
 const d=String(f.get('date')),allDay=!!f.get('allDay'),start=allDay?'00:00':String(f.get('start')||''),end=allDay?'24:00':String(f.get('end')||''),m=start?toMin(start):NaN,n=end?toMin(end):NaN;
 if(!d||d<day()||!Number.isFinite(m)||!Number.isFinite(n)||m>=n){warning='Informe um dia e intervalo válido.';render();return}
 if(conflicts(d,m,n)){warning='Já existe um compromisso ou solicitação nesse período. Não é possível sobrepor o bloqueio.';render();return}
 db.blocks.push({id:id(),date:d,start,end,kind:allDay?'day':'other',reason:String(f.get('reason')||'')||'Indisponível'});selectedDate=d;form='';warning='Horário bloqueado.';
}

if(formId==='frmMoney'){const label=String(f.get('label')||'').trim(),amount=Number(f.get('amount'));if(!label||amount<=0||!Number.isFinite(amount)){warning='Informe descrição e valor válido.';render();return}if(f.get('kind')==='expense'){const dueDate=String(f.get('dueDate')||'');if(!dueDate){warning='Informe a data de vencimento.';render();return}db.expenses.push({id:id(),label,amount,dueDate,paid:f.get('paid')==='1'})}else{const dueDate=String(f.get('dueDate')||'');if(!validReceiptDue(dueDate)){warning='Informe a data prevista para receber.';render();return}db.extras.push({id:id(),label,amount,dueDate,date:String(f.get('date')||day())});}form=''}
if(formId==='frmReschedule'){const newDate=String(f.get('newDate')||'');if(!newDate||newDate<day()){warning='Informe uma nova data válida.';render();return}if(form==='rescheduleExpense'){const ex=db.expenses.find(x=>x.id===editing);if(ex)ex.dueDate=newDate}else{const ap=db.appts.find(x=>x.id===editing);if(ap)ap.dueDate=newDate}editing=null;form=''}
if(formId==='frmSettings'){
  const business=String(f.get('business')||'').trim(),contactPhone=onlyDigits(f.get('contactPhone'));
  const address={};for(const k of [...bizAddressFields,'extra'])address[k]=String(f.get(k)||'').trim();
  address.state=address.state.toUpperCase();address.cep=onlyDigits(address.cep);
  if(!business||![10,11].includes(contactPhone.length)||bizAddressFields.some(k=>!address[k])||address.cep.length!==8||!/^[A-Z]{2}$/.test(address.state)){
   const msg=root.querySelector('#frmSettings .msg');if(msg)msg.textContent='Preencha nome, telefone válido e endereço completo (CEP com 8 dígitos e UF com 2 letras).';return;
  }
  db.settings={...db.settings,business,contactPhone,address,publicDescription:String(f.get('pubBusinessDescription')||'').trim().slice(0,300),publicPalette:publicPalettes.some(([v])=>v===f.get('pubPalette'))?f.get('pubPalette'):'green'};
  if(publicCoverPending!==null){db.settings.publicCover=publicCoverPending;publicCoverPending=null;}
  if(bizPendingLogo!==null){db.settings.logoData=bizPendingLogo;bizPendingLogo=null;}
  warning='Dados do negócio salvos.';
 }
 if(formId==='frmReminder'){
  const closing=String(f.get('closing')||'').trim();
  if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(closing)){warning='Selecione um horário válido.';render();return;}
  db.settings.closing=closing;warning='Horário do aviso salvo.';
 }
if(formId==='frmPublic'){
 const name=String(f.get('name')||'').trim(),phone=onlyDigits(f.get('phone'));
 publicDraft={name,phone};
 if(!name||phone.length<10||phone.length>11){warning='Informe nome e telefone válido.';render();return;}
 const matches=db.clients.filter(c=>onlyDigits(c.phone)===phone);
 if(matches.length&&!matches.some(c=>sameName(c.name,name))){publicMismatch=true;warning='';render();return;}
 if(!commitPublicBooking(name,phone)){render();return;}
}
persist();render();});

root.addEventListener('submit',e=>{
 if(!['frmQuickPay','frmQuickRebook','frmQuickDue','frmAdvanceRefund'].includes(e.target.id))return;
 e.preventDefault();dialogError='';const f=new FormData(e.target),type=modal?.type;
 if(e.target.id==='frmQuickPay'){
  const o=type==='expense'?db.expenses.find(z=>z.id===modal.id):db.appts.find(z=>z.id===modal.id);
  if(!o||(type==='finish'&&o.status!=='planned'))return;
  const originalDue=balance(o);
  const credit=type==='finish'&&modal.useCustomerCredit?window.MR_CORE.availableCredit(db,o,originalDue):0;
  const due=Math.round((originalDue-credit)*100)/100;
  const useCredit=()=>{if(credit>0){if(!Array.isArray(o.payments))o.payments=paymentsOf(o);window.MR_CORE.applyCustomerCredit(db,o,originalDue);}};
  if(due<0.005&&type==='finish'){useCredit();o.status='done';clearPendingProposalFor(o.id);o.paid=isPaid(o);afterFinishCommunication(o);persist();render();return}
  if(!payMode){dialogError='Selecione como ficou o pagamento.';render();return}
  const amounts=[];
  if(payMode!=='none'){
   const one=Number(f.get('amount'));
   if(!payMethod||!Number.isFinite(one)||one<=0){dialogError='Informe o valor e a forma de pagamento.';render();return}
   amounts.push({amount:one,method:payMethod});
   if(splitPayment){const two=Number(f.get('amount2'));if(!payMethod2||!Number.isFinite(two)||two<=0){dialogError='Informe o segundo valor e sua forma de pagamento.';render();return}amounts.push({amount:two,method:payMethod2})}
  }
  const total=Math.round(add(amounts,x=>x.amount)*100)/100;
  if(total>due+0.005||(payMode==='full'&&Math.abs(total-due)>0.005)||(payMode==='partial'&&(total<=0||total>=due))){dialogError=`Confira o valor. O saldo em aberto é ${money(due)}.`;render();return}
   if(type!=='expense'&&type!=='dueExpense'&&payMode!=='full'&&!validReceiptDue(String(f.get('dueDate')||''))){dialogError='Informe a data prevista para receber o restante.';render();return}
  useCredit();
  if(type==='finish'){o.status='done';clearPendingProposalFor(o.id);}
  for(const p of amounts)addPayment(o,p.amount,p.method);
  if(payMode!=='full'&&balance(o)>0){const next=String(f.get('dueDate')||'')||null;if(type==='expense')o.plannedDate=next;else o.dueDate=next;}
   if(type==='finish')afterFinishCommunication(o);else closeModal();persist();render();return;
  }
  if(e.target.id==='frmQuickRebook'){
  const o=db.appts.find(z=>z.id===modal?.id),d=String(f.get('date')),t=String(f.get('time')),decision=String(f.get('decision')||'proposal');
  if(!o)return;const m=t?toMin(t):NaN;
  if(d===o.date&&t===o.time){dialogError='Escolha uma data ou um horário diferente do atendimento atual.';render();return;}
  if(d<day()||(d===day()&&m<todayMinute())||!Number.isFinite(m)||m+o.dur>1440||conflicts(d,m,m+o.dur,o.id)){
   dialogError=conflicts(d,m,m+o.dur,o.id)?'Esse horário não está mais disponível. Outro cliente ocupou esse horário. Escolha outro.':'Selecione um horário livre e válido.';render();return;
  }
  if(decision==='proposal'){
   db.proposals=db.proposals.filter(p=>p.apptId!==o.id||p.status!=='pending');
   db.proposals.push({id:id(),apptId:o.id,date:d,time:t,dur:o.dur,status:'pending'});
   notice='';modal={type:'message',title:'Propor novo horário',clientPhone:apptWhatsAppPhone(o),info:'Proposta registrada. Envie-a pelo WhatsApp e, quando o cliente responder, confirme o aceite ou cancele a proposta.',message:`Olá, ${o.client}! Preciso propor uma alteração no nosso atendimento para ${dateLabel(d)}, às ${t}. Esse horário funciona para você? Se puder, me confirme por aqui. Obrigado!`};
  }else{
   o.date=d;o.time=t;delete o.presenceConfirmation;db.proposals=db.proposals.filter(p=>p.apptId!==o.id||p.status!=='pending');notice='';modal={type:'message',title:'Avisar novo horário',clientPhone:apptWhatsAppPhone(o),info:'Horário atualizado. Revise a mensagem e envie pelo WhatsApp.',message:`Olá, ${o.client}! Tudo bem? Infelizmente não poderei realizar seu atendimento no horário anterior. Atualizei minha agenda para ${dateLabel(d)}, às ${t}. Se esse novo horário não funcionar para você, me avise para combinarmos outra opção. Agradeço pela compreensão!`};
  }
  persist();render();return;
 }
  if(e.target.id==='frmAdvanceRefund'){
   const a=db.appts.find(x=>x.id===modal?.id),dt=String(f.get('refundDate')||''),method=String(f.get('refundMethod')||'');
   if(!a||db.advanceResolutions[a.id])return;
   if(!dt||dt>day()||!methodNames[method]||method==='credito'){dialogError='Confirme a data e a forma reais da devolução.';render();return;}
   const amount=amountPaid(a);if(!(amount>0))return;
   db.expenses.push(window.MR_CORE.refundExpense(a,amount,dt,method,id(),id()));db.advanceResolutions[a.id]={type:'refund',amount,date:dt};
   closeModal();persist();render();return;
  }
  if(e.target.id==='frmQuickDue'){
  const due=String(f.get('dueDate'));
  if(!due||due<day()){dialogError='Escolha uma data válida.';render();return}
  const o=type==='dueExpense'?db.expenses.find(z=>z.id===modal?.id):db.appts.find(z=>z.id===modal?.id);
  if(o){if(type==='dueExpense')o.plannedDate=due;else o.dueDate=due;}
  closeModal();persist();render();return;
 }
});
// Preserve a edição ativa; as consultas normais voltam ao relógio do aparelho.
function resumeDateScreen(){
 if(!['visao','agenda','dinheiro','resultados'].includes(tab))return;
 if(modal||menu||form||(tab==='dinheiro'&&finForm)||document.getElementById('mrNameBackdrop')||screen.querySelector('input:focus,textarea:focus,select:focus'))return;
 anchorScreenToToday(tab);
 render();
}
let dateScreenSuspended=document.hidden;
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){dateScreenSuspended=true;return;}
 if(dateScreenSuspended){dateScreenSuspended=false;resumeDateScreen();}
});
window.addEventListener('blur',()=>{dateScreenSuspended=true;});
window.addEventListener('focus',()=>{
 if(!document.hidden&&dateScreenSuspended){dateScreenSuspended=false;resumeDateScreen();}
});
window.addEventListener('pageshow',event=>{
 if(event.persisted&&!document.hidden){dateScreenSuspended=false;resumeDateScreen();}
});
// A Visão continua acompanhando a hora sem exigir nenhum toque.
setInterval(()=>{if(!document.hidden&&tab==='visao'&&!modal&&!menu&&!document.getElementById('mrNameBackdrop'))render()},60000);

render();
if(db.settings.preferredNameAsked!==true)openNameDialog(true);
})();

