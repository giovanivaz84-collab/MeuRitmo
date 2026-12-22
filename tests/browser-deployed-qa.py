"""Smoke test for the separate Vercel QA project, never the pilot."""
import json, os, urllib.request, urllib.error
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright, expect

base='https://meuritmo-seguranca-qa.vercel.app'
accounts=json.loads(Path(os.environ['MEURITMO_QA_BROWSER_FILE']).read_text())
allowed={'meuritmo-seguranca-qa.vercel.app','qcanceyfwzezvsoimvlc.supabase.co','cdn.jsdelivr.net'}
def forward(route):
    request=route.request
    assert urlparse(request.url).scheme=='https' and urlparse(request.url).hostname in allowed
    headers={k:v for k,v in request.all_headers().items() if k.lower() not in ('host','content-length','accept-encoding','connection')}
    req=urllib.request.Request(request.url,data=request.post_data_buffer,headers=headers,method=request.method)
    try:response=urllib.request.urlopen(req,timeout=30)
    except urllib.error.HTTPError as error:response=error
    with response:
        body=response.read()
        headers={k:v for k,v in response.headers.items() if k.lower() not in ('content-length','content-encoding','transfer-encoding','connection')}
        route.fulfill(status=response.status,headers=headers,body=body)

with sync_playwright() as p:
    proxy={'server':os.environ['HTTPS_PROXY'],'bypass':'127.0.0.1,localhost'} if os.environ.get('HTTPS_PROXY') else None
    browser=p.chromium.launch(headless=True,proxy=proxy)
    context=browser.new_context(viewport={'width':390,'height':844})
    try:
        def guard(route):
            host=urlparse(route.request.url).hostname
            if host not in allowed:
                route.abort()
                return
            if os.environ.get('MEURITMO_QA_TLS_BRIDGE')=='1':
                forward(route)
            else:
                route.continue_()
        context.route('https://**/*',guard)
        page=context.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        owner=accounts[1]
        response=page.goto(base+'/agenda/'+owner['slug'])
        assert response.status==200
        assert response.headers['x-content-type-options']=='nosniff'
        assert "frame-ancestors 'none'" in response.headers['content-security-policy']
        page.locator('[data-service]').first.click();page.locator('#chooseDetail').click();page.locator('[data-day]').nth(1).click(timeout=30000);page.locator('[data-time]').first.click()
        page.locator('#name').fill('Cliente homologação publicada');page.locator('#phone').fill('31966660000');page.locator('#submit').click()
        expect(page.locator('#thanks')).to_contain_text('Solicitação enviada!')
        expect(page.locator('#thanks')).to_contain_text('Seu horário ainda não foi confirmado')
        print('PASS: deployed QA public booking with CSP and pinned SDK integrity')
        page.goto(base);page.locator('#mrEmail').fill(owner['email']);page.locator('#mrPassword').fill(owner['password']);page.locator('#mrAuthSubmit').click()
        expect(page.locator('#rt')).to_be_visible(timeout=20000)
        if page.locator('#mrNameSkip').is_visible():page.locator('#mrNameSkip').click()
        page.locator('.hamb').click();page.locator('[data-tab="clientes"]').click()
        expect(page.locator('#screen')).to_contain_text('Cliente homologação publicada')
        assert 'Cliente navegador QA 0' not in page.locator('#screen').inner_text()
        expect(page.locator('#mrSyncStatus')).to_contain_text('sincronizados',timeout=20000)
        page.locator('#mrLogout').click();expect(page.locator('#mrAuth')).to_be_visible(timeout=20000)
        assert not errors,errors
        print('PASS: deployed QA password login, owner linkage and logout')
    finally:
        context.unroute_all(behavior='wait');context.close();browser.close()
