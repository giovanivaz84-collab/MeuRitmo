"""Finance UI test: real QA login, controlled financial API fixture, no remote writes."""
import json,os,copy
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
source=Path(__file__).with_name('browser-deployed-qa.py').read_text().split('with sync_playwright()')[0];ns={};exec(source,ns)
account=json.loads(Path(os.environ['MEURITMO_QA_BROWSER_FILE']).read_text())[1]
state=copy.deepcopy(account['state']);state.update(appts=[],clients=[],expenses=[],extras=[],finRecurring=[],finAudit=[])
state['settings']['name']='Profissional QA';state['expenses']=[{'id':i,'label':label,'amount':amount,'dueDate':date,'resultDate':'2026-11-01','costType':'variavel','payments':[],'paid':False} for i,label,amount,date in [(81001,'Fornecedor de materiais',180,'2026-11-05'),(81002,'Internet',100,'2026-11-07'),(81003,'Aluguel da sala',200,'2026-11-10')]]
state['extras']=[{'id':82001,'label':'Venda a prazo','client':'Ana QA','amount':120,'dueDate':'2026-11-10','date':'2026-11-06','payments':[]},{'id':82002,'label':'Venda no cartão','amount':80,'date':'2026-11-06','payments':[{'id':821,'amount':80,'method':'credito','date':'2026-11-06','cardCashDate':'2026-11-10'}]}]
revision=1
base=os.environ.get('MEURITMO_FINANCE_BASE','http://127.0.0.1:8013')
assert urlparse(base).hostname in ['127.0.0.1','meuritmo-seguranca-qa.vercel.app']
output=Path('/workspace/output/finance-option-1');output.mkdir(parents=True,exist_ok=True)
if urlparse(base).hostname=='127.0.0.1':
 import sys,threading
 from http.server import ThreadingHTTPServer
 from functools import partial
 sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
 from serve import MeuRitmoHandler
 server=ThreadingHTTPServer(('127.0.0.1',urlparse(base).port),partial(MeuRitmoHandler,directory=str(Path(__file__).resolve().parents[1])))
 threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as p:
 browser=p.chromium.launch(headless=True);context=browser.new_context(viewport={'width':390,'height':844},timezone_id='America/Sao_Paulo');context.route('https://**/*',ns['forward'])
 def api(route):
  global state,revision
  request=route.request;path=urlparse(request.url).path
  if path.endswith('/meu_ritmo_states'):
   assert request.method=='GET';route.fulfill(json={'data':state,'revision':revision});return
  if path.endswith('/rpc/meu_ritmo_save_state'):
   data=json.loads(request.post_data);new=next(v for v in data.values() if isinstance(v,dict));state=copy.deepcopy(new);revision+=1;route.fulfill(json=revision);return
  if request.method!='GET':route.fulfill(json=[]);return
  route.fulfill(json=[])
 context.route('**/rest/v1/**',api)
 page=context.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.clock.install(time=__import__('datetime').datetime(2026,11,7,12,0,tzinfo=__import__('datetime').timezone.utc))
 page.goto(base);page.locator('#mrEmail').fill(account['email']);page.locator('#mrPassword').fill(account['password']);page.locator('#mrAuthSubmit').click();expect(page.locator('#rt')).to_be_visible(timeout=20000)
 if page.locator('#mrNameSkip').is_visible():page.locator('#mrNameSkip').click()
 page.locator('.hamb').click();page.locator('[data-tab="dinheiro"]').click();expect(page.locator('.accounts-heading h2')).to_have_text('Contas');expect(page.locator('.hamb')).to_have_attribute('aria-expanded','false');page.wait_for_timeout(350)
 expect(page.locator('.accounts-total strong')).to_contain_text('480,00');assert page.locator('.accounts-row').count()==3
 assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth')
 page.screenshot(path=str(output/'01-contas.png'),full_page=True)
 for key,total,count in [('vencidas','180,00',1),('hoje','100,00',1),('proximas','200,00',1),('todas','480,00',3)]:
  page.locator('[data-act="finDueFilter:'+key+'"]').click();expect(page.locator('.accounts-total strong')).to_contain_text(total);assert page.locator('.accounts-row').count()==count
 print('PASS chronological pending list, totals, due filters and mobile width')
 page.locator('[data-act="finCategory:receber"]').click();expect(page.locator('.accounts-total strong')).to_contain_text('200,00');assert page.get_by_role('button',name='Ver repasse',exact=False).count()==1;assert page.locator('[data-act^="finQuickPay:"]').count()==1
 page.locator('[data-act="finOpenDetail:extra|82002"]').last.click();expect(page.locator('#finDetail')).to_contain_text('Repasse do crédito previsto');assert page.locator('[data-act="finCollect"]').count()==0
 print('PASS card payout separated from client debt; no client collection offered')
 page.locator('[data-act="finCategory:pagar"]').click();page.locator('[data-act="finQuickPay:expense|81001"]').click();expect(page.locator('#frmFinPay')).to_be_visible();page.locator('#frmFinPay [name="amount"]').fill('50');page.locator('#frmFinPay [name="method"]').select_option('pix');page.locator('#frmFinPay button[type="submit"],#frmFinPay button:not([type])').last.click()
 expect(page.locator('.accounts-total strong')).to_contain_text('430,00');expect(page.locator('.accounts-row').first).to_contain_text('130,00');page.screenshot(path=str(output/'02-parcial.png'),full_page=True)
 print('PASS partial payment reduces remaining total and stays in pending view')
 page.locator('[data-act="finHistory"]').click();page.locator('[data-act="finHistoryType:pago"]').click();expect(page.locator('.fin-history-total')).to_contain_text('50,00');page.locator('[data-act="finSummary"]').click();expect(page.locator('.accounts-total strong')).to_contain_text('430,00')
 page.locator('[data-act="finRecurringToggle"]').click();expect(page.locator('.accounts-recurring')).to_contain_text('Nenhuma repetição cadastrada.')
 page.locator('[data-act="finNewExpense"]').click();expect(page.locator('#frmFinExpense')).to_be_visible();page.locator('[data-act="finCancel"]').first.click()
 page.locator('[data-act="finCategory:receber"]').click();page.locator('[data-act="finNewSale"]').click();expect(page.locator('#frmFinSale')).to_be_visible()
 print('PASS paid history, return to accounts, recurring access, new expense and new sale')
 page.set_viewport_size({'width':320,'height':750});assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth')
 page.set_viewport_size({'width':1200,'height':900});assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth')
 assert not errors,errors;print('PASS 320px/desktop layouts and no page errors')
 page.set_viewport_size({'width':390,'height':844})
 for kind,label,example in [('fixo','Contas do negócio','Aluguel, água'),('materiais','Compra de materiais','limpeza e escritório'),('retirada','Retirada pessoal','uso pessoal')]:
  page.locator('[data-act="finCategory:pagar"]').click();page.locator('[data-act="finNewExpense"]').click()
  form=page.locator('#frmFinExpense');select=form.locator('[name="costType"]')
  assert select.locator('option').all_text_contents()==['Contas do negócio','Compra de materiais','Retirada pessoal']
  form.locator('[name="label"]').fill('Teste categoria '+kind);form.locator('[name="amount"]').fill('12.50');select.select_option(kind)
  expect(form.locator('[name="label"]')).to_have_value('Teste categoria '+kind);expect(page.locator('#finExpenseTypeHelp')).to_contain_text(example)
  if kind=='materiais':form.screenshot(path='/workspace/output/expense-form.png')
  form.get_by_role('button',name='Salvar despesa').click();expect(page.locator('#frmFinExpense')).to_have_count(0);expect(page.locator('#mrSyncStatus')).to_contain_text('sincronizados',timeout=15000)
  assert any(x.get('label')=='Teste categoria '+kind and x['costType']==kind for x in state['expenses'])
 print('PASS three expense categories, contextual examples, preserved form input and saved classification')
 context.close();browser.close()
