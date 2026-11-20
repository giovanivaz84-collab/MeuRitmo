"""Isolated home navigation checks; no remote account or database is touched."""
from pathlib import Path
from datetime import datetime,timezone
from playwright.sync_api import sync_playwright,expect
f=Path(__file__).with_name('browser-consultorias.py');fixture={'__file__':str(f)}
exec(f.read_text().split('with sync_playwright()')[0],fixture)
state=fixture['state'];state['settings'].update(preferredName='Ana',preferredNameAsked=True)
bootstrap=fixture['make_bootstrap'];fixture['make_bootstrap']=lambda:bootstrap()+'window.MR_BOOKING_DRAFT=()=>false;'
state['services']=[{'id':1,'name':'Manicure','price':100,'dur':60,'materialCost':20,'otherCost':0,'online':True,'archived':False,'availability':{'mode':'custom','days':[None]*7}}]
state['appts']=[{'id':1,'clientId':None,'client':'Cliente Exemplo A','phone':'','date':'2026-11-20','time':'10:00','service':'Manicure','serviceId':1,'price':100,'dur':60,'materialCost':20,'otherCost':0,'status':'planned','payments':[],'source':'owner'}]
state['expenses']=[{'id':1,'label':'Internet','amount':100,'dueDate':'2026-11-20','resultDate':'2026-11-01','costType':'fixo','payments':[],'paid':False}]
out=Path('/workspace/output/home-banking');out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
 b=p.chromium.launch(headless=True);page=b.new_page(viewport={'width':390,'height':844},locale='pt-BR',timezone_id='America/Sao_Paulo');page.clock.install(time=datetime(2026,11,20,12,30,tzinfo=timezone.utc))
 errors=[];outbound=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.route('https://**/*',lambda r:(outbound.append(r.request.url),r.abort()))
 page.goto('http://127.0.0.1:'+str(fixture['s'].server_port));page.wait_for_timeout(300)
 for width in [320,390,760,1280]:
  page.set_viewport_size({'width':width,'height':844});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),width
  expect(page.locator('.home-shortcuts')).to_be_visible();expect(page.locator('#mrGreetingText')).to_have_text('Olá, Ana!')
  assert page.locator('.home-shortcuts img,.home-bottomnav img').evaluate_all('(els)=>els.every(e=>e.complete&&e.naturalWidth>0)')
  page.screenshot(path=str(out/f'visao-{width}.png'),full_page=True)
 page.set_viewport_size({'width':390,'height':844})
 page.get_by_role('button',name='Agendar',exact=True).click();expect(page.locator('#frmAppt')).to_be_visible();assert not page.locator('#rt').evaluate('e=>e.classList.contains("home-banking")')
 def home():
  page.locator('.hamb').click();page.locator('.sidebar [data-tab="visao"]').click()
 home();page.get_by_role('button',name='Cliente',exact=True).click();expect(page.locator('#frmClient')).to_be_visible()
 home();page.get_by_role('button',name='Despesa',exact=True).click();expect(page.locator('#frmFinExpense')).to_be_visible()
 home();page.get_by_role('button',name='Mais',exact=True).click();expect(page.locator('.close-menu')).to_be_focused();page.keyboard.press('Escape');expect(page.get_by_role('button',name='Mais',exact=True)).to_be_focused()
 page.locator('.groupbutton').first.click();expect(page.locator('.groupdetails')).to_be_visible()
 assert not errors,errors;assert not outbound,outbound
 b.close()
fixture['s'].shutdown();print('PASS home at 320/390/760/1280; local icons; appointment/client/expense shortcuts; menu keyboard focus; attention; no external calls; forms not submitted')
