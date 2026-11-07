"""Security checks against the dedicated QA backend. No production target."""
import base64, json, os, struct, tempfile, zlib
from pathlib import Path
from urllib.parse import urlparse
import urllib.request, urllib.error
from playwright.sync_api import sync_playwright, expect

config=json.loads(Path(os.environ['MEURITMO_QA_CONNECTION_FILE']).read_text())
accounts=json.loads(Path(os.environ['MEURITMO_QA_BROWSER_FILE']).read_text())
assert urlparse(config['url']).hostname=='qcanceyfwzezvsoimvlc.supabase.co'
base=os.environ.get('MEURITMO_TEST_URL','http://127.0.0.1:8000')
assert urlparse(base).hostname in ('127.0.0.1','localhost','::1')
owner=accounts[0]
def api(path,body=None,token=None):
    headers={'apikey':config['key'],'Content-Type':'application/json'}
    if token:headers['Authorization']='Bearer '+token
    req=urllib.request.Request(config['url']+path,data=None if body is None else json.dumps(body).encode(),headers=headers)
    with urllib.request.urlopen(req,timeout=30) as response:
        return json.load(response)
def login(account):
    return api('/auth/v1/token?grant_type=password',{'email':account['email'],'password':account['password']})['access_token']
token=login(owner)
state=api('/rest/v1/meu_ritmo_states?select=data,revision',token=token)[0]
state['data']['settings']['logoData']='data:image/png;base64,AA" onerror="window.__auditLogo=true'
api('/rest/v1/rpc/meu_ritmo_save_state',{'new_data':state['data'],'expected_revision':state['revision']},token)
assert api('/rest/v1/rpc/meu_ritmo_public_catalog',{'p_public_id':owner['slug']})['logo']==''
print('PASS: real public catalog filters the stored injection')

def bridge(route):
    request=route.request;url=urlparse(request.url)
    assert url.scheme=='https' and url.hostname in ('cdn.jsdelivr.net','qcanceyfwzezvsoimvlc.supabase.co')
    headers={k:v for k,v in request.all_headers().items() if k.lower() not in ('host','content-length','accept-encoding','connection')}
    req=urllib.request.Request(request.url,data=request.post_data_buffer,headers=headers,method=request.method)
    try:response=urllib.request.urlopen(req,timeout=30)
    except urllib.error.HTTPError as error:response=error
    with response:
        body=response.read()
        headers={k:v for k,v in response.headers.items() if k.lower() not in ('content-length','content-encoding','transfer-encoding','connection')}
        route.fulfill(status=response.status,headers=headers,body=body)

def chunk(kind,data):
    return struct.pack('>I',len(data))+kind+data+struct.pack('>I',zlib.crc32(kind+data)&0xffffffff)
png=b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>2I5B',1,1,8,2,0,0,0))+chunk(b'IDAT',zlib.compress(b'\0\xff\0\0'))+chunk(b'IEND',b'')
with sync_playwright() as p, tempfile.TemporaryDirectory() as scratch:
    proxy={'server':os.environ['HTTPS_PROXY'],'bypass':'127.0.0.1,localhost'} if os.environ.get('HTTPS_PROXY') else None
    browser=p.chromium.launch(headless=True,proxy=proxy)
    try:
        context=browser.new_context(viewport={'width':390,'height':844})
        context.route('https://*.supabase.co/**',lambda r:r.continue_() if urlparse(r.request.url).hostname=='qcanceyfwzezvsoimvlc.supabase.co' else r.abort())
        if os.environ.get('MEURITMO_QA_TLS_BRIDGE')=='1':context.route('https://**/*',bridge)
        page=context.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        response=page.goto(base+'/agenda/'+owner['slug'])
        csp=response.headers.get('content-security-policy','')
        assert 'frame-ancestors \'none\'' in csp and "script-src 'self'" in csp and "'unsafe-eval'" not in csp
        assert response.headers['x-frame-options']=='DENY' and response.headers['x-content-type-options']=='nosniff'
        page.locator('#services button').first.wait_for()
        assert page.locator('.biz img').count()==0
        assert page.locator('img[onerror]').count()==0
        assert not page.evaluate('Boolean(window.__auditLogo)')
        # DevTools evaluation can bypass CSP's eval restriction; test an actual
        # DOM-inserted inline script instead of relying on page.evaluate(eval).
        page.evaluate("() => {const script=document.createElement('script');script.textContent='window.__unexpectedInline=true';document.head.append(script);}")
        assert not page.evaluate('Boolean(window.__unexpectedInline)')
        print('PASS: public page rejects injection and runs with the restrictive CSP')
        page.goto(base);page.locator('#mrEmail').fill(owner['email']);page.locator('#mrPassword').fill(owner['password']);page.locator('#mrAuthSubmit').click()
        expect(page.locator('#rt')).to_be_visible(timeout=20000)
        if page.locator('#mrNameSkip').is_visible():page.locator('#mrNameSkip').click()
        page.locator('.hamb').click();page.locator('[data-tab="negocio"]').click()
        assert page.locator('#bizLogoPreview img').count()==0
        assert not page.evaluate('Boolean(window.__auditLogo)')
        print('PASS: private business screen rejects the stored injection')
        image=Path(scratch)/'valid.png';image.write_bytes(png)
        page.locator('#bizLogoFile').set_input_files(str(image))
        expect(page.locator('#bizLogoPreview img')).to_be_visible()
        assert page.locator('#bizLogoPreview img').evaluate('(img)=>img.naturalWidth')==1
        page.locator('#frmSettings button[type="submit"]').click()
        expect(page.locator('#mrSyncStatus')).to_contain_text('sincronizados',timeout=20000)
        page.goto(base+'/agenda/'+owner['slug'])
        expect(page.locator('.biz img')).to_be_visible()
        assert page.locator('.biz img').evaluate('(img)=>img.naturalWidth')==1
        assert not errors,errors
        print('PASS: a real uploaded raster logo still saves and renders publicly')
        # Optional first-use check for the account confirmed through a real email.
        if os.environ.get('MEURITMO_QA_OWNER_SIGNUP_FILE'):
            account=json.loads(Path(os.environ['MEURITMO_QA_OWNER_SIGNUP_FILE']).read_text())['credentials']
            other=browser.new_context(viewport={'width':390,'height':844})
            if os.environ.get('MEURITMO_QA_TLS_BRIDGE')=='1':other.route('https://**/*',bridge)
            tab=other.new_page();tab.goto(base)
            tab.locator('#mrEmail').fill(account['email']);tab.locator('#mrPassword').fill(account['password']);tab.locator('#mrAuthSubmit').click()
            expect(tab.locator('#rt')).to_be_visible(timeout=20000)
            if tab.locator('#mrNameSkip').is_visible():tab.locator('#mrNameSkip').click()
            tab.locator('.hamb').click();tab.locator('[data-tab="clientes"]').click()
            expect(tab.locator('#screen')).to_contain_text('Nenhum cliente')
            assert 'Cliente navegador QA' not in tab.locator('#screen').inner_text()
            expect(tab.locator('#mrSyncStatus')).to_contain_text('sincronizados',timeout=20000)
            print('PASS: email-confirmed signup creates a private, empty first-use account')
            other.unroute_all(behavior='wait');other.close()
        context.unroute_all(behavior='wait');context.close()
    finally:browser.close()
