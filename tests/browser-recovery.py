"""Recovery UI contract tests with controlled Auth responses; no email or password changes."""
import os,runpy
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
# Reuse TLS-validated HTTPS forwarding without running the smoke suite.
source=Path(__file__).with_name('browser-deployed-qa.py').read_text().split('with sync_playwright()')[0]
ns={};exec(source,ns)
base=ns['base']
with sync_playwright() as p:
 browser=p.chromium.launch(headless=True)
 context=browser.new_context(viewport={'width':390,'height':844});context.route('https://**/*',ns['forward'])
 def sdk(route):
  route.fulfill(content_type='application/javascript',body="""window.supabase={createClient:()=>({auth:{onAuthStateChange:cb=>{if(location.hash.includes('type=recovery'))queueMicrotask(()=>cb('PASSWORD_RECOVERY',{user:{id:'fixture'}}))},getSession:async()=>({data:{session:null}}),resetPasswordForEmail:async(email,options)=>{window.requested={email,options};return {}},updateUser:async({password})=>{window.changed=password;return {}},signOut:async()=>{window.signedOut=true;return {}}}})};""")
 # Remove SRI only in the browser fixture; published source retains pinned SDK integrity.
 def html(route):
  import urllib.request
  with urllib.request.urlopen(route.request.url) as r: body=r.read().decode().replace(' integrity="sha384-sswy/fskVqlKgAPomlHiO13oYoOHIdx4y/lsMDp/rQ3loCXIcRpV4U4rp2TVCqKj"','');headers=dict(r.headers)
  headers.pop('Content-Length',None);route.fulfill(status=200,headers=headers,body=body)
 context.route('**/recovery.html',html);context.route('**/npm/@supabase/supabase-js@2.89.0',sdk)
 page=context.new_page();page.goto(base+'/recovery.html');page.locator('#email').fill('fixture@example.test');page.locator('#request button').click();expect(page.locator('#status')).to_contain_text('Se houver uma conta');assert page.evaluate('requested.options.redirectTo')==base+'/recovery.html';print('PASS recovery request and redirect')
 page.goto('about:blank');page.goto(base+'/recovery.html#type=recovery&access_token=fixture');expect(page.locator('#reset')).to_be_visible();assert '#' not in page.url
 for field in ['password','confirm']:
  button=page.locator('[data-password="'+field+'"]');input=page.locator('#'+field)
  input.fill('VisibleOnlyOnRequest123');expect(input).to_have_attribute('type','password');button.click();expect(input).to_have_attribute('type','text');expect(button).to_have_attribute('aria-pressed','true');button.click();expect(input).to_have_attribute('type','password');assert input.input_value()=='VisibleOnlyOnRequest123'
 print('PASS independent accessible visibility controls on mobile; no form submission or value changes')
 page.locator('#password').fill('ExamplePassword123');page.locator('#confirm').fill('DifferentPassword123');page.locator('#reset button[type=submit]').click();expect(page.locator('#status')).to_contain_text('iguais');assert page.evaluate('window.changed') is None;print('PASS recovery gate, token cleanup and password mismatch')
 page.locator('#confirm').fill('ExamplePassword123');page.locator('#reset button[type=submit]').click();expect(page.locator('#title')).to_have_text('Senha atualizada!');assert page.evaluate('window.signedOut') is True;print('PASS update and signout')
 page.goto('about:blank');page.goto(base+'/recovery.html#error=access_denied&error_code=otp_expired');expect(page.locator('#status')).to_contain_text('expirou');expect(page.locator('#reset')).to_be_hidden();assert '#' not in page.url;print('PASS expired link')
 context.close();browser.close()
