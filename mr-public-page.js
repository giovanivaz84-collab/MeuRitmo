(()=>{'use strict';
const { supabaseUrl: SUPABASE_URL, supabasePublishableKey: KEY } = window.MEURITMO_CONFIG ?? {};
const $=id=>document.getElementById(id);const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=v=>Number(v||0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const slug=decodeURIComponent(location.pathname.split('/').filter(Boolean).pop()||'');
let api=null,catalog=null,service=null,selectedDay='',selectedTime='',slots=[],busy=false;
let availableDays=[],dayScanVersion=0,slotLoadVersion=0,dayScanFailed=false,dayScanLimited=false;
const status=m=>{$('status').textContent=m;};const show=(id,on=true)=>$(id).classList.toggle('hidden',!on);
const addressText=a=>{if(!a)return '';const parts=[[a.street,a.number].filter(Boolean).join(', '),a.extra,a.district,[a.city,a.state].filter(Boolean).join(' - '),a.cep?'CEP '+a.cep:''].filter(Boolean);return parts.join(' · ');};
const palettes={green:['#216746','#e7f2e9'],pink:['#a34672','#f9e9f0'],purple:['#7855a6','#f0eaf8'],blue:['#32699f','#e8f0fa'],black:['#252525','#eeeeee'],terracotta:['#a65f46','#f7eae3'],beige:['#846747','#f5efe6'],wine:['#80334c','#f7e7ec']};
const priority={high:0,normal:1};
const publicPrice=s=>(s.priceFrom===true?'A partir de ':'')+money(s.price);
const duration=s=>'Aprox. '+Number(s.dur)+' min';
function imageHTML(src,alt,cls){const valid=window.MR_SECURITY.rasterDataURL(src);return valid?'<img class="'+cls+'" src="'+escape(valid)+'" alt="'+escape(alt)+'" loading="lazy" decoding="async">':'';}
function renderBiz(){
 const c=catalog,a=c.address||{},theme=Object.prototype.hasOwnProperty.call(palettes,c.palette)?palettes[c.palette]:palettes.green;
 document.documentElement.style.setProperty('--accent',theme[0]);document.documentElement.style.setProperty('--tint',theme[1]);
 document.querySelector('meta[name=theme-color]')?.setAttribute('content',theme[0]);
 const cover=imageHTML(c.cover,'Foto de capa do negócio','profile-cover')||'<div class="profile-fallback"></div>';
 const logo=imageHTML(c.logo,'Foto ou logo do negócio','')||escape(String(c.business||'M').trim().slice(0,1).toUpperCase());
 const target=[a.street,a.number,a.district,a.city,a.state,a.cep,'Brasil'].filter(Boolean).join(', ');
 const map='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(target);
 const phone=String(c.phone||'').replace(/\D/g,'');
 $('business').innerHTML='<div>'+cover+'<div class="profile-body"><div class="profile-avatar">'+logo+'</div><div class="small">Agendamento online</div><h1>'+escape(c.business)+'</h1>'+(c.description?'<p class="profile-desc">'+escape(c.description)+'</p>':'')+'<div class="profile-address">'+escape(addressText(a))+'</div><div class="profile-actions">'+([10,11].includes(phone.length)?'<a target="_blank" rel="noopener noreferrer" href="https://wa.me/55'+phone+'">Fale pelo WhatsApp</a>':'')+(a.city?'<a target="_blank" rel="noopener noreferrer" href="'+escape(map)+'">Como chegar</a>':'')+'</div></div></div>';
}
let openedCategories=null,detailService=null;
function groupServices(){
 const groups=new Map(),order=Array.isArray(catalog.categories)?catalog.categories:[];
 catalog.services.forEach(s=>{const cat=String(s.category||'').trim()||'Outros serviços';if(!groups.has(cat))groups.set(cat,[]);groups.get(cat).push(s);});
 const rank=c=>{const n=order.indexOf(c);return n<0?Number.MAX_SAFE_INTEGER:n;};
 return [...groups.entries()].sort((a,b)=>rank(a[0])-rank(b[0])||(a[0]==='Outros serviços'?1:b[0]==='Outros serviços'?-1:a[0].localeCompare(b[0],'pt-BR'))).map(([cat,items])=>[cat,items.sort((a,b)=>(Object.prototype.hasOwnProperty.call(priority,a.priority)?priority[a.priority]:1)-(Object.prototype.hasOwnProperty.call(priority,b.priority)?priority[b.priority]:1)||a.name.localeCompare(b.name,'pt-BR'))]);
}
function renderServices(){
 const existing=[...$('services').querySelectorAll('details[open]')].map(d=>d.dataset.category);
 if(openedCategories!==null)openedCategories=new Set(existing);
 const groups=groupServices();
 if(openedCategories===null)openedCategories=new Set(groups.map(([cat])=>cat));
 $('services').innerHTML=groups.map(([cat,items])=>'<details class="category" data-category="'+escape(cat)+'" '+(openedCategories.has(cat)?'open':'')+'><summary>'+escape(cat)+'<small>'+items.length+' '+(items.length===1?'serviço':'serviços')+'</small></summary><div class="category-list">'+items.map(s=>'<button type="button" class="svc '+(service&&service.id===s.id?'on':'')+'" data-service="'+Number(s.id)+'" aria-pressed="'+Boolean(service&&service.id===s.id)+'">'+(imageHTML(s.photo,'Foto de '+s.name,'svc-photo')||'<span class="svc-fallback" aria-hidden="true">✦</span>')+'<span class="svc-info"><b>'+escape(s.name)+'</b><small>'+escape(duration(s))+'</small><span class="price">'+escape(publicPrice(s))+'</span></span><span class="svc-arrow" aria-hidden="true">›</span></button>').join('')+'</div></details>').join('');
}
function openDetail(s){
 if(busy)return;detailService=s;
 $('serviceDetail').innerHTML=imageHTML(s.photo,'Foto de '+s.name,'detail-photo')+'<h3 class="detail-title">'+escape(s.name)+'</h3><div class="small">'+escape(duration(s))+'</div><div class="detail-price">'+escape(publicPrice(s))+'</div>'+(s.description?'<p class="detail-desc">'+escape(s.description)+'</p>':'')+'<button class="primary" type="button" id="chooseDetail">Agendar este serviço</button><button type="button" class="out" id="backDetail" style="background:none;border:0">Voltar para os serviços</button>';
 show('services',false);show('serviceDetail');show('daySection',false);show('timeSection',false);show('personalSection',false);status('');
 $('chooseDetail').onclick=()=>pickService(s);
 $('backDetail').onclick=()=>{show('serviceDetail',false);show('services');detailService=null;service=null;};
 $('serviceDetail').scrollIntoView({block:'start',behavior:'smooth'});
}
function pickService(s){
 service=s;selectedDay='';selectedTime='';slots=[];availableDays=[];dayScanVersion++;slotLoadVersion++;dayScanFailed=false;
 show('serviceDetail',false);show('services',false);
 $('serviceDetail').innerHTML='<div class="svc-info"><b>'+escape(s.name)+'</b><small>'+escape(duration(s))+' · '+escape(publicPrice(s))+'</small><button class="out" type="button" id="changeService" style="background:none;border:0">Alterar serviço</button></div>';
 show('serviceDetail');$('changeService').onclick=()=>{if(busy)return;dayScanVersion++;slotLoadVersion++;service=null;selectedDay='';selectedTime='';slots=[];availableDays=[];show('daySection',false);show('timeSection',false);show('personalSection',false);show('serviceDetail',false);show('services');renderServices();status('');};
 show('daySection');show('timeSection',false);show('personalSection',false);status('');refreshAvailableDays();
 $('daySection').scrollIntoView({block:'start',behavior:'smooth'});
}
const saoPauloCalendar=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'});
const dateHuman=d=>new Date(d+'T12:00:00Z').toLocaleDateString('pt-BR',{timeZone:'UTC',weekday:'short',day:'2-digit',month:'short'}).replace(/\.$/,'');
const candidateDates=()=>{
 const parts=Object.fromEntries(saoPauloCalendar.formatToParts(new Date()).map(p=>[p.type,p.value]));
 // Read São Paulo's calendar date, then use a UTC anchor to add complete days independently of the visitor's time zone.
 const start=Date.UTC(Number(parts.year),Number(parts.month)-1,Number(parts.day));
 return Array.from({length:14},(_,i)=>new Date(start+i*86400000).toISOString().slice(0,10));
};
const requestLimited=err=>err?.code==='PT429'||err?.status===429||/muitas solicitações|limite de agendamentos/i.test(String(err?.message||''));
function bookingErrorMessage(err){
 const raw=String(err?.message||'');
 if(/limite de agendamentos/i.test(raw))return 'Este telefone já atingiu o limite de agendamentos para este dia. Fale com o profissional.';
 if(requestLimited(err))return 'Muitas solicitações. Aguarde alguns minutos antes de tentar novamente.';
 if(/confira nome, telefone e horário/i.test(raw))return 'Confira os dados do cliente e tente novamente.';
 if(/horário não está disponível/i.test(raw))return 'Este horário já não está disponível. Consulte outro horário.';
 if(/página indisponível|agenda temporariamente indisponível/i.test(raw))return 'A agenda está indisponível no momento. Fale com o profissional.';
 if(/failed to fetch|networkerror|network request failed|load failed|offline/i.test(raw))return 'Verifique sua conexão e tente novamente.';
 return 'Não foi possível concluir a solicitação. Confira sua conexão e tente novamente.';
}
async function querySlots(serviceId,date){
 const {data,error}=await api.rpc('meu_ritmo_public_slots',{p_public_id:slug,p_service_id:serviceId,p_day:date});
 if(error)throw error;
 if(!Array.isArray(data))throw Error('Resposta inválida de disponibilidade');
 return data;
}
function renderDays(){
 const dates=$('days');
 dates.innerHTML=availableDays.map(iso=>'<button type="button" class="day '+(iso===selectedDay?'on':'')+'" data-day="'+escape(iso)+'" aria-pressed="'+(iso===selectedDay)+'">'+escape(dateHuman(iso))+'</button>').join('');
 if(!availableDays.length||dayScanFailed){
  const message=dayScanLimited?'Muitas solicitações. Aguarde alguns minutos antes de tentar novamente.':dayScanFailed?(availableDays.length?'Algumas datas não puderam ser consultadas. Atualize para verificar as demais.':'Não foi possível verificar todos os dias. Tente novamente.'):'Nenhum horário disponível nos próximos 14 dias para este serviço. Consulte outro serviço ou fale com o profissional.';
  dates.insertAdjacentHTML('beforeend','<div class="'+(dayScanFailed?'notice':'empty')+'" style="grid-column:1/-1">'+message+'<button type="button" class="out" id="retryDays" style="display:block;border:0;background:none;cursor:pointer">Atualizar disponibilidade</button></div>');
  $('retryDays').onclick=()=>{if(busy)return;selectedDay='';selectedTime='';slots=[];slotLoadVersion++;show('timeSection',false);show('personalSection',false);status('');refreshAvailableDays();};
 }
}
async function refreshAvailableDays(){
 if(!service)return;
 const serviceId=service.id,version=++dayScanVersion,dates=candidateDates();
 const current=()=>version===dayScanVersion&&service?.id===serviceId;
 availableDays=[];dayScanFailed=false;dayScanLimited=false;
 $('days').innerHTML='<p class="small" style="grid-column:1/-1" role="status">Consultando dias disponíveis...</p>';
 let cursor=0,found=[],failed=false,limited=false;
 async function worker(){
  while(current()&&!limited&&cursor<dates.length){
   const date=dates[cursor++];
   try{const times=await querySlots(serviceId,date);if(!current())return;if(times.length)found.push(date);}
   catch(err){if(!current())return;failed=true;if(requestLimited(err))limited=true;}
  }
 }
 await Promise.all(Array.from({length:4},()=>worker()));
 if(!current())return;
 availableDays=found.sort();dayScanFailed=failed;dayScanLimited=limited;renderDays();
}
async function loadSlots(date,preserveStatus=false){
 if(!service||!availableDays.includes(date)&&!preserveStatus)return;
 const serviceId=service.id,version=++slotLoadVersion;
 selectedDay=date;selectedTime='';slots=[];show('timeSection',true);show('personalSection',false);renderDays();
 $('times').innerHTML='<p class="small">Consultando horários...</p>';if(!preserveStatus)status('');
 const current=()=>version===slotLoadVersion&&selectedDay===date&&service?.id===serviceId;
 try{
  const data=await querySlots(serviceId,date);if(!current())return;
  slots=data;
  if(!slots.length){
   availableDays=availableDays.filter(d=>d!==date);selectedDay='';show('timeSection',false);renderDays();
   status('Este dia não tem mais horários livres. Escolha outra data.');
   if(!availableDays.length)refreshAvailableDays();
   return;
  }
  $('times').innerHTML=slots.map(t=>'<button type="button" class="slot" data-time="'+escape(t)+'" aria-pressed="false">'+escape(t)+'</button>').join('');
 }catch(err){if(!current())return;$('times').innerHTML='<div class="notice" style="grid-column:1/-1">'+escape(requestLimited(err)?bookingErrorMessage(err):'Não foi possível consultar os horários. Escolha o dia novamente.')+'</div>';}
}
function pickTime(t){if(!slots.includes(t))return;selectedTime=t;document.querySelectorAll('[data-time]').forEach(b=>{const active=b.dataset.time===t;b.classList.toggle('on',active);b.setAttribute('aria-pressed',String(active));});show('personalSection',true);
 $('summary').textContent=`${service.name} · ${dateHuman(selectedDay)} às ${t} · ${publicPrice(service)}`;status('');}
function normalizeBookingPhone(value){
 const raw=String(value??'').trim();
 if(!/^[+\d\s().-]*$/.test(raw))return '';
 let digits=raw.replace(/\D/g,'');
 if(digits.startsWith('0055')&&[14,15].includes(digits.length))digits=digits.slice(4);
 else if(digits.startsWith('55')&&[12,13].includes(digits.length))digits=digits.slice(2);
 return /^[1-9]\d{9,10}$/.test(digits)?digits:'';
}
async function submit(e){e.preventDefault();if(busy||!service||!selectedDay||!selectedTime)return;const name=$('name').value.trim(),phone=normalizeBookingPhone($('phone').value);
 if(name.length<2||name.length>60){status('Informe seu nome com pelo menos 2 caracteres.');$('name').focus();return;}
 if(!phone){status('Informe um WhatsApp com DDD e 10 ou 11 dígitos. Você também pode incluir +55.');$('phone').focus();return;}
 busy=true;$('submit').disabled=true;status('Enviando sua solicitação...');
 try{const {data,error}=await api.rpc('meu_ritmo_public_book',{p_public_id:slug,p_service_id:service.id,p_day:selectedDay,p_time:selectedTime,p_name:name,p_phone:phone});if(error)throw error;if(data?.ok!==true)throw Error('A solicitação não foi confirmada pelo servidor.');
 show('scheduler',false);show('thanks',true);$('thanks').innerHTML=`<div class="success"><h2>Solicitação enviada!</h2><p>Aguarde a confirmação do profissional. Seu horário ainda não foi confirmado.</p><p><b>${escape(service.name)}</b> · ${escape(dateHuman(selectedDay))} às ${escape(selectedTime)}</p><p>${escape(addressText(catalog.address||{}))}</p></div><button type="button" class="primary" id="newBooking">Solicitar outro horário</button>`;
 $('newBooking').onclick=()=>location.reload();
 }catch(err){status(bookingErrorMessage(err));if(!requestLimited(err)&&/horário não está disponível/i.test(String(err?.message||'')))await loadSlots(selectedDay,true);}
 finally{busy=false;$('submit').disabled=false;}}
async function init(){if(!/^agenda-[a-f0-9]{16}$/.test(slug)){invalid();return;}if(!SUPABASE_URL || !KEY){invalid('Configuração do Supabase ausente.');return;}if(!window.supabase?.createClient){invalid('Não foi possível carregar o agendamento. Verifique sua conexão.');return;}
api=window.supabase.createClient(SUPABASE_URL,KEY,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});
try{const {data,error}=await api.rpc('meu_ritmo_public_catalog',{p_public_id:slug});if(error||!data)throw error||Error('indisponível');catalog={...data,services:(Array.isArray(data.services)?data.services:[]).filter(s=>Number.isInteger(Number(s.dur))&&Number(s.dur)>=15&&Number(s.dur)<=240&&Number(s.dur)%15===0)};renderBiz();
if(!catalog.services?.length){$('business').insertAdjacentHTML('afterend','<section class="card"><p class="empty">Este profissional ainda não disponibilizou serviços para agendamento. Tente novamente mais tarde.</p></section>');return;}
show('scheduler',true);renderServices();$('booking').addEventListener('submit',submit);
$('services').addEventListener('click',e=>{const b=e.target.closest('[data-service]');if(b){const s=catalog.services.find(v=>v.id===Number(b.dataset.service));if(s)openDetail(s);}});
$('days').addEventListener('click',e=>{const b=e.target.closest('[data-day]');if(b)loadSlots(b.dataset.day);});
$('times').addEventListener('click',e=>{const b=e.target.closest('[data-time]');if(b)pickTime(b.dataset.time);});
}catch(_){invalid();}}
function invalid(txt='Esta página de agendamento ainda não está disponível. Confira o link com o profissional.'){$('business').innerHTML=`<h1 style="font-size:17px">Agendamento indisponível</h1><p class="small">${escape(txt)}</p>`;}
function renderPreviewBack(){
 const from=new URLSearchParams(location.search).get('mr_preview');
 if(!['negocio','info'].includes(from))return;
 const back=document.createElement('a');
 back.href='/?mr_return='+from;
 back.className='out';
 back.id='mrPreviewBack';
 back.textContent='← Voltar';
 back.setAttribute('aria-label',from==='info'?'Voltar para compartilhar agenda':'Voltar para Meu Negócio');
 back.style.cssText='display:inline-flex;align-items:center;min-height:44px;padding:8px 15px;margin:0 0 10px;background:white;border:1px solid #dce7df;border-radius:12px;font-size:14px;color:var(--accent);font-weight:750;';
 $('business').before(back);
}
renderPreviewBack();
init();
})();
