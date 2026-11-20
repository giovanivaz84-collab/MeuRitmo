"""Four audited fixes, using an isolated account fixture; no remote API requests."""
from pathlib import Path
import json
from playwright.sync_api import sync_playwright,expect
fixture_file=Path(__file__).with_name('browser-consultorias.py')
fixture={'__file__':str(fixture_file)}
exec(fixture_file.read_text().split('with sync_playwright()')[0],fixture)
bootstrap=fixture['make_bootstrap'];fixture['make_bootstrap']=lambda:bootstrap()+'window.MR_BOOKING_DRAFT=()=>false;'
state=fixture['state'];state['settings'].update(business='Negócio exemplo',cardTermCustomized=True)
state['services']=[{'id':1,'name':'Serviço exemplo','price':100,'dur':60,'materialCost':20,'otherCost':0,'online':True,'autoConfirm':False,'archived':False,'availability':{'mode':'custom','days':[None]*7}}]
state['appts']=[{'id':1,'clientId':None,'client':'Cliente exemplo','phone':'','date':'2026-11-18','time':'10:00','service':'Serviço exemplo','serviceId':1,'price':100,'dur':60,'materialCost':20,'otherCost':0,'status':'done','payments':[{'id':1,'amount':100,'date':'2026-11-18','method':'pix'}],'source':'owner'}]
state['expenses']=[{'id':1,'label':'Conta exemplo','amount':150,'dueDate':'2026-11-20','resultDate':'2026-11-01','costType':'fixo','payments':[],'paid':False}]
output=Path('/workspace/output/a11y-four-fixes');output.mkdir(parents=True,exist_ok=True)
def contrast(a,b):
 def luminance(c):
  v=[x/255 for x in c];v=[x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in v]
  return sum(x*y for x,y in zip(v,[.2126,.7152,.0722]))
 lo,hi=sorted([luminance(a),luminance(b)]);return (hi+.05)/(lo+.05)
with sync_playwright() as p:
 browser=p.chromium.launch(headless=True);page=browser.new_page(viewport={'width':390,'height':844},locale='pt-BR',timezone_id='America/Sao_Paulo');page.clock.install(time=__import__('datetime').datetime(2026,11,20,12,30,tzinfo=__import__('datetime').timezone.utc))
 errors=[];external=[];page.on('pageerror',lambda e:errors.append(str(e)))
 def abort(route):external.append(route.request.url);route.abort()
 page.route('https://**/*',abort);page.goto('http://127.0.0.1:'+str(fixture['s'].server_port));page.wait_for_timeout(300)
 def nav(tab):
  page.locator('.hamb').click();page.locator('[data-tab="'+tab+'"]').click();page.wait_for_timeout(250)
 for width in [320,390,1280]:
  page.set_viewport_size({'width':width,'height':900});expect(page.locator('.sidebar')).to_be_hidden();assert page.locator('.sidebar').evaluate('e=>e.inert')
  page.locator('.hamb').click();expect(page.locator('.close-menu')).to_be_focused();expect(page.locator('.sidebar')).to_have_attribute('aria-modal','true');assert page.locator('#screen').evaluate('e=>e.inert')
  page.wait_for_timeout(250);rect=page.locator('.sidebar').bounding_box();assert rect['x']>=0 and rect['x']+rect['width']<=width
  page.keyboard.press('Shift+Tab');expect(page.locator('.sidebar [data-tab]').last).to_be_focused();page.keyboard.press('Tab');expect(page.locator('.close-menu')).to_be_focused()
  page.keyboard.press('Escape');expect(page.locator('.sidebar')).to_be_hidden();expect(page.locator('.hamb')).to_be_focused();assert not page.locator('#screen').evaluate('e=>e.inert')
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
 print('PASS closed desktop drawer, visible open drawer, inert background, focus wrapping, Escape and return focus at 320/390/1280')
 page.screenshot(path=str(output/'01-menu-fechado-desktop.png'))
 nav('negocio');assert page.locator('[data-tab="negocio"]').get_attribute('aria-current')=='page'
 for form in ['frmSettings','frmFinPix','frmResultCard']:
  for control in page.locator('#'+form+' input,#'+form+' select').all():
   if control.get_attribute('type')=='hidden':continue
   assert control.evaluate('e=>e.labels.length>0'),control.get_attribute('name')
 label=page.locator('label[for="frmSettings-business"]');label.click();expect(page.locator('#frmSettings-business')).to_be_focused();expect(page.locator('#frmSettings-business')).to_have_value('Negócio exemplo')
 assert page.locator('#frmSettings-business').get_attribute('required') is not None
 nav('dinheiro');page.locator('[data-act="finNewExpense"]').click()
 for control in page.locator('#frmFinExpense input,#frmFinExpense select').all():
  if control.get_attribute('type')=='hidden':continue
  assert control.evaluate('e=>e.labels.length>0'),control.get_attribute('name')
 assert page.locator('#frmFinExpense [name="amount"]').get_attribute('min')=='0.01';assert not page.locator('#frmFinExpense').evaluate('e=>e.checkValidity()')
 print('PASS labels on business/payment/expense fields, label click focus, preserved values and native required/min validation')
 page.set_viewport_size({'width':390,'height':844});nav('consultorias');page.screenshot(path=str(output/'02-texto-consultorias.png'),full_page=True)
 rgb=page.locator('.consult-card .little').first.evaluate('e=>getComputedStyle(e).color');import re
 nums=list(map(int,re.findall(r'\d+',rgb)));assert contrast(nums,[255,255,255])>=4.5;assert contrast(nums,[246,248,243])>=4.5
 nav('resultados');page.screenshot(path=str(output/'03-resultados.png'),full_page=True)
 for el in page.locator('.metric.metric-hero b,.metric.metric-hero small').all():
  colors=list(map(int,re.findall(r'\d+',el.evaluate('e=>getComputedStyle(e).color'))))
  for bg in [[62,83,70],[67,88,74],[round(v*.93+255*.07) for v in [67,88,74]]]:
   assert contrast(colors[:3],bg)>=4.5,(colors,bg)
 print('PASS supporting text >=4.5:1 on white/body; result labels and negative values >=4.5:1 on both gradient endpoints and decorative overlay')
 assert not errors,errors;assert not external,external
 browser.close()
fixture['s'].shutdown()
