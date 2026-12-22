/* MeuRitmo 0.10.10 — pure reconciliation and cash rules. */
(function(root){
 'use strict';
 const copy=x=>x===undefined?undefined:JSON.parse(JSON.stringify(x));
 // JSON object order is not significant; array order still is.
 function equal(a,b){
  if(a===b)return true;
  if(Array.isArray(a)||Array.isArray(b))return Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&a.every((v,i)=>equal(v,b[i]));
  if(!object(a)||!object(b))return false;
  const keys=Object.keys(a);
  return keys.length===Object.keys(b).length&&keys.every(k=>Object.prototype.hasOwnProperty.call(b,k)&&equal(a[k],b[k]));
 }
 const digits=value=>String(value||'').replace(/\D/g,'');
 function businessComplete(cfg={}){
  const a=cfg.address||{};
  return !!String(cfg.business||'').trim()&&[10,11].includes(digits(cfg.contactPhone).length)
   &&['cep','street','number','district','city','state'].every(k=>String(a[k]||'').trim())
   &&digits(a.cep).length===8&&/^[A-Z]{2}$/.test(String(a.state||'').trim().toUpperCase());
 }
 const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
 function reconcile(base,local,remote,path=''){
  if(equal(local,base))return {value:copy(remote),conflicts:[]};
  if(equal(remote,base)||equal(local,remote))return {value:copy(local),conflicts:[]};
  // Never merge simultaneous changes to scheduling collections or a financial
  // record: that could double-book a slot or overwrite a payment.
  if(object(base)&&object(local)&&object(remote)){
   const value={},conflicts=[];
   for(const k of new Set([...Object.keys(base),...Object.keys(local),...Object.keys(remote)])){
    const r=reconcile(base[k],local[k],remote[k],path?path+'.'+k:k);
    if(r.value!==undefined)value[k]=r.value;conflicts.push(...r.conflicts);
   }
   return {value,conflicts};
  }
  return {value:copy(local),conflicts:[path||'cadastro']};
 }
 const rawPayments=o=>Array.isArray(o.payments)?o.payments:(o.paid?[{amount:Number(o.price??o.amount)||0,method:null,date:o.paidDate||null,legacy:true}]:[]);
 const isCardPayment=(o,p)=>p.method==='credito'||(!p.method&&o.saleMethod==='credito');
 const cashEntries=(o,expense=false)=>rawPayments(o).flatMap(p=>{
  const card=!expense&&isCardPayment(o,p);
  const date=card?p.cardCashDate:p.date;
  return date?[{...p,date,card}]:[];
 });
 function refundExpense(appt,amount,date,method,paymentId,expenseId){
  return {id:expenseId,label:'Devolução de adiantamento · '+appt.client,amount,paid:true,paidDate:date,dueDate:date,resultDate:date,costType:'reembolso',refundApptId:appt.id,payments:[{id:paymentId,amount,date,method,cardSettlementConfirmed:true}]};
 }
 const cents=value=>Number.isFinite(Number(value))?Math.max(0,Math.round(Number(value)*100)):0;
 const creditBalance=client=>cents(client?.credit)/100;
 const appliedCredit=appt=>cents(appt.customerCreditApplied)/100;
 const linkedClient=(db,appt)=>appt.clientId==null?null:db.clients.find(c=>String(c.id)===String(appt.clientId));
 function availableCredit(db,appt,due){
  return Math.min(creditBalance(linkedClient(db,appt)),cents(due)/100);
 }
 function applyCustomerCredit(db,appt,due){
  if(appt.status!=='planned'||appliedCredit(appt))return 0;
  const amount=availableCredit(db,appt,due);
  if(!amount)return 0;
  const client=linkedClient(db,appt);
  client.credit=(cents(client.credit)-cents(amount))/100;
  appt.customerCreditApplied=amount;
  return amount;
 }
 function grantCustomerCredit(db,appt,amount,date){
  const client=linkedClient(db,appt);
  if(!client||!['cancelled','missed'].includes(appt.status)||db.advanceResolutions?.[appt.id]||!cents(amount))return false;
  db.advanceResolutions ||= {};
  client.credit=(cents(client.credit)+cents(amount))/100;
  db.advanceResolutions[appt.id]={type:'credit',amount:cents(amount)/100,date};
  return true;
 }
 const blocksAppointment=appt=>['planned','request','done'].includes(appt.status);
 function customerReceipts(record,today){
  const paid=rawPayments(record);
  const received=paid.filter(p=>!isCardPayment(record,p)||p.cardCashDate&&p.cardCashDate<=today);
  const pending=paid.filter(p=>isCardPayment(record,p)&&p.cardCashDate>today);
  const unknown=paid.filter(p=>isCardPayment(record,p)&&!p.cardCashDate);
  const sum=items=>items.reduce((total,p)=>total+cents(p.amount),0)/100;
  return {received:sum(received),pending:sum(pending),unknown:sum(unknown)};
 }
 const api={equal,businessComplete,blocksAppointment,customerReceipts,copy,reconcile,rawPayments,cashEntries,refundExpense,creditBalance,appliedCredit,availableCredit,applyCustomerCredit,grantCustomerCredit};
 if(typeof module==='object'&&module.exports)module.exports=api;else root.MR_CORE=api;
})(typeof window==='object'?window:this);
