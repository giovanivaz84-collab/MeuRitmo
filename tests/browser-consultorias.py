"""UI contract fixture: isolated in-memory account, no Auth/API/WhatsApp requests.
Only the fixture replaces the login bootstrap and updates its CSP hash.
Published source retains the real login and its CSP. Never sends messages.
"""
import json,re,threading,hashlib,base64,os
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from urllib.parse import urlparse,parse_qs
from playwright.sync_api import sync_playwright,expect
root=Path(__file__).resolve().parents[1]
output=Path('/workspace/output/consultorias');output.mkdir(parents=True,exist_ok=True)
state={'services':[],'clients':[],'appts':[],'blocks':[],'proposals':[],'advanceResolutions':{},'expenses':[],'extras':[],'closings':{},'finRecurring':[],'finAudit':[],'settings':{'preferredName':'Profissional exemplo','preferredNameAsked':True,'business':'Negócio exemplo','closing':'18:00','cardTermDays':30,'cardTermCustomized':True,'address':{}}}
def make_bootstrap():return 'window.MR_READY=Promise.resolve();window.MR_BOOT='+json.dumps({'user':{'id':'consultoria-fixture'},'state':state})+';window.MR_SAVE_STATE=()=>{window.__fixtureWrites=(window.__fixtureWrites||0)+1};document.getElementById("mrAuth").hidden=true;document.getElementById("rt").style.display="block";document.getElementById("mrPilotBar").hidden=false;'
class Handler(SimpleHTTPRequestHandler):
 def __init__(self,*a,**kw):super().__init__(*a,directory=str(root),**kw)
 def log_message(self,*a):pass
 def do_GET(self):
  if self.path not in ['/','/index.html']:return super().do_GET()
  bootstrap=make_bootstrap()
  html=(root/'index.html').read_text()
  html=re.sub(r'<script\b[^>]*src="(?:/config.local.js|https://cdn.jsdelivr.net/[^\"]+)"[^>]*></script>','',html)
  html=html.replace(re.findall(r'<script>([\s\S]*?)</script>',html)[0],bootstrap,1)
  self.send_response(200);self.send_header('Content-Type','text/html; charset=utf-8')
  for rule in json.loads((root/'vercel.json').read_text()).get('headers',[]):
   for h in rule['headers']:
    value=h['value']
    if h['key']=='Content-Security-Policy':value=value.replace("script-src 'self'","script-src 'self' 'sha256-"+base64.b64encode(hashlib.sha256(bootstrap.encode()).digest()).decode()+"'")
    self.send_header(h['key'],value)
  self.end_headers();self.wfile.write(html.encode())
s=ThreadingHTTPServer(('127.0.0.1',0),Handler);threading.Thread(target=s.serve_forever,daemon=True).start()
with sync_playwright() as p:
 b=p.chromium.launch(headless=True);page=b.new_page(viewport={'width':390,'height':844});errors=[];outbound=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 def block(route):outbound.append(route.request.url);route.abort()
 page.route('https://**/*',block)
 page.goto('http://127.0.0.1:'+str(s.server_port));page.locator('.hamb').click()
 if os.environ.get('CONSULTORIA_BEFORE')=='1':
  page.locator('[data-tab="negocio"]').click();page.screenshot(path=str(output/'antes-meu-negocio.png'),full_page=True)
 else:
  nav=page.locator('[data-tab]');keys=nav.evaluate_all('(els)=>els.map(e=>e.dataset.tab)');assert keys[keys.index('negocio')+1]=='consultorias'
  page.locator('[data-tab="consultorias"]').click();page.wait_for_timeout(400);expect(page.locator('.hamb')).to_have_attribute('aria-expanded','false')
  expect(page.locator('#screen h2')).to_have_text('Consultorias');expect(page.locator('#screen')).to_contain_text('especialista MeuRitmo');assert 'Giovanni' not in page.locator('#screen').inner_text();expect(page.locator('.footer')).to_contain_text('MeuRitmo® — Todos os direitos reservados.');expect(page.locator('.sidefoot')).to_contain_text('Versão 0.10.25')
  links=page.get_by_role('link',name='Solicitar consultoria',exact=True);assert links.count()==3
  for i,title in enumerate(['Quanto custa realizar meu serviço?','Quanto devo cobrar pelo meu serviço?','Entenda os números do seu negócio']):
   card=page.locator('.consult-card').nth(i);expect(card).to_contain_text(title);expect(card).to_contain_text('R$ 100');expect(card).to_contain_text('60 minutos')
   a=links.nth(i);u=urlparse(a.get_attribute('href'));assert u.scheme=='https' and u.netloc=='wa.me' and u.path=='/5531988415091'
   text=parse_qs(u.query)['text'][0];assert title in text and 'R$ 100' not in text and '60 minutos' not in text and 'especialista MeuRitmo' in text and 'Giovanni' not in text
   assert text.startswith('Olá! Sou Profissional exemplo, da Negócio exemplo e gostaria de solicitar uma consultoria.\n\n*'+title+'*\n\n');assert card.locator('p').nth(1).inner_text() in text;assert text.endswith('Quais horários estão disponíveis?')
   assert a.get_attribute('target')=='_blank' and 'noopener' in a.get_attribute('rel')
  page.screenshot(path=str(output/'consultorias-celular.png'),full_page=True)
  for w in [320,390,1200]:
   page.set_viewport_size({'width':w,'height':844});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),w
  page.set_viewport_size({'width':390,'height':844});page.locator('.hamb').click();page.locator('[data-tab="negocio"]').click();expect(page.locator('#frmFinPix')).to_be_visible()
  assert not page.evaluate('window.__fixtureWrites||0')
  # Test missing names using fresh isolated fixture accounts (never real API).
  for name,business,prefix in [('', 'Beta Biju','Olá! Sou do negócio Beta Biju'),('Roberta','','Olá! Sou Roberta'),('','','Olá! Uso o MeuRitmo'),('Roberta & <teste>','Beta & Biju','Olá! Sou Roberta & <teste>, da Beta & Biju')]:
   state['settings'].update(preferredName=name,business=business)
   page.reload();page.locator('.hamb').click();page.locator('[data-tab="consultorias"]').click()
   u=urlparse(page.get_by_role('link',name='Solicitar consultoria',exact=True).first.get_attribute('href'));text=parse_qs(u.query)['text'][0]
   assert text.startswith(prefix+' e gostaria'),text
   assert page.locator('.consult-card script').count()==0

 assert not errors,errors;assert not outbound,outbound
 b.close()
s.shutdown();print('PASS: isolated UI, navigation, WhatsApp links, prices, layout, no data writes or external requests')
