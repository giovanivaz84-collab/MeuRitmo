(function(root){'use strict';
function project(plans,rate=1,cardFee=0){
 if(!Array.isArray(plans)||!Number.isFinite(rate)||rate<0||!Number.isFinite(cardFee)||cardFee<0||cardFee>100)throw Error('Confira as taxas informadas.');
 const round=x=>Math.round((x+Number.EPSILON)*100)/100;
 const rows=plans.map(p=>{
  if(!Number.isInteger(p.count)||p.count<0||p.count>100000||!Number.isFinite(p.price)||p.price<0||p.price>100000||!Number.isInteger(p.months)||p.months<1||p.months>24)throw Error('Confira quantidades e valores.');
  if(p.count&&p.price&&rate*p.months>100)throw Error('A taxa supera o valor de uma parcela. Revise taxa e prazo.');
  const monthlyCents=Math.round(p.price*100)*p.count,base=[];let feeCents=0,advanceCents=0;
  for(let m=1;m<=p.months;m++){let netCents=monthlyCents-Math.round(monthlyCents*cardFee/100);const discountCents=Math.round(netCents*rate*m/100);base.push({month:m,gross:monthlyCents/100,cardFee:(monthlyCents-netCents)/100,net:netCents/100,discount:discountCents/100,advance:(netCents-discountCents)/100});feeCents+=monthlyCents-netCents;advanceCents+=discountCents;}
  return {...p,gross:monthlyCents*p.months/100,cardFee:feeCents/100,discount:advanceCents/100,netNow:round(base.reduce((s,r)=>s+r.advance,0)),schedule:base};
 });
 const months=Math.max(0,...rows.filter(r=>r.count>0&&r.price>0).map(r=>r.months));
 const schedule=Array.from({length:months},(_,i)=>({month:i+1,days:(i+1)*30,value:round(rows.reduce((s,r)=>s+(r.schedule[i]?.net||0),0))}));
 return {rows,schedule,count:rows.reduce((s,r)=>s+r.count,0),gross:round(rows.reduce((s,r)=>s+r.gross,0)),cardFee:round(rows.reduce((s,r)=>s+r.cardFee,0)),discount:round(rows.reduce((s,r)=>s+r.discount,0)),now:round(rows.reduce((s,r)=>s+r.netNow,0))};
}
if(typeof module==='object')module.exports={project};else root.AdminFinance={project};
})(typeof window==='object'?window:globalThis);
