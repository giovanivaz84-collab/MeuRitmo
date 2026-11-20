from pathlib import Path
from datetime import datetime,timezone
from playwright.sync_api import sync_playwright,expect
f=Path(__file__).with_name('browser-consultorias.py');fixture={'__file__':str(f)}
exec(f.read_text().split('with sync_playwright()')[0],fixture)
fixture['state']['settings'].update(preferredName='Ana',preferredNameAsked=True)
b=fixture['make_bootstrap'];fixture['make_bootstrap']=lambda:b()+'window.MR_BOOKING_DRAFT=()=>false;'
out=Path('/workspace/output/finish-preserve');out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
 browser=p.chromium.launch(headless=True);page=browser.new_page(viewport={'width':390,'height':844},locale='pt-BR',timezone_id='America/Sao_Paulo');page.clock.install(time=datetime(2026,11,20,12,30,tzinfo=timezone.utc))
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.route('https://**/*',lambda r:r.abort());page.goto('http://127.0.0.1:'+str(fixture['s'].server_port))
 for width in [320,390,1280]:
  page.set_viewport_size({'width':width,'height':844})
  for tab in ['visao','agenda','clientes','servicos','dinheiro','resultados','negocio','consultorias']:
   page.locator('.hamb').click();page.locator('.sidebar [data-tab="'+tab+'"]').click();page.wait_for_timeout(80)
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),(width,tab)
   assert page.locator('.home-bottomnav,.home-shortcuts').count()==0
   assert page.locator('.brand-portrait').evaluate('e=>e.complete&&e.naturalWidth>0')
   if width==390 or tab=='visao':page.screenshot(path=str(out/f'{tab}-{width}.png'),full_page=True)
 assert not errors,errors
 browser.close()
fixture['s'].shutdown();print('PASS 8 screens at 320/390/1280; original drawer; no new navigation or shortcuts; portrait loaded; no JS errors')
