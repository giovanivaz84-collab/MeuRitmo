"""Focused browser smoke test, not the historical T001–T106 suite.

Only accepts loopback URLs. Consumes private, fictional account credentials
produced by check-supabase-qa.mjs outside the repository.
"""
import json
import os
from pathlib import Path
from urllib.parse import urlparse
import urllib.request
import urllib.error
from playwright.sync_api import sync_playwright, expect

base = os.environ.get('MEURITMO_TEST_URL', 'http://127.0.0.1:8000')
assert urlparse(base).hostname in ('127.0.0.1', 'localhost', '::1')
accounts = json.loads(Path(os.environ['MEURITMO_QA_BROWSER_FILE']).read_text())
passed = 0
with sync_playwright() as p:
    proxy = {'server':os.environ['HTTPS_PROXY'],'bypass':'127.0.0.1,localhost'} if os.environ.get('HTTPS_PROXY') else None
    browser = p.chromium.launch(headless=True, proxy=proxy)
    try:
        for index, account in enumerate(accounts):
            context = browser.new_context(viewport={'width':390,'height':844})
            def guard_supabase(route):
                assert urlparse(route.request.url).hostname == 'qcanceyfwzezvsoimvlc.supabase.co', 'Production is not an allowed test target'
                route.continue_()
            context.route('https://*.supabase.co/**', guard_supabase)
            # Optional HTTPS forwarding for managed environments whose browser does not
            # trust the session proxy CA. urllib retains TLS verification and the
            # inherited proxy. Responses come from the real CDN and QA Supabase.
            if os.environ.get('MEURITMO_QA_TLS_BRIDGE') == '1':
                def forward(route):
                    request = route.request
                    target = urlparse(request.url)
                    assert target.scheme == 'https'
                    assert target.hostname in ('qcanceyfwzezvsoimvlc.supabase.co','cdn.jsdelivr.net')
                    headers = {k:v for k,v in request.all_headers().items()
                               if k.lower() not in ('host','content-length','accept-encoding','connection')}
                    req = urllib.request.Request(request.url,data=request.post_data_buffer,
                                                 headers=headers,method=request.method)
                    try:
                        response = urllib.request.urlopen(req,timeout=30)
                    except urllib.error.HTTPError as error:
                        response = error
                    with response:
                        body = response.read()
                        response_headers = {k:v for k,v in response.headers.items()
                            if k.lower() not in ('content-length','content-encoding','transfer-encoding','connection')}
                        route.fulfill(status=response.status,headers=response_headers,body=body)
                context.route('https://**/*', forward)
            page = context.new_page()
            errors = []
            page.on('pageerror', lambda error: errors.append(str(error)))
            page.goto(base + '/agenda/' + account['slug'])
            page.locator('[data-service]').first.click()
            page.locator('#chooseDetail').click()
            page.locator('[data-day]').nth(1).click(timeout=30000)
            page.locator('[data-time]').first.click()
            page.locator('#name').fill('Cliente navegador QA ' + str(index))
            page.locator('#phone').fill('31988880000')
            page.locator('#submit').click()
            expect(page.locator('#thanks')).to_contain_text('Solicitação enviada!')
            expect(page.locator('#thanks')).to_contain_text('Seu horário ainda não foi confirmado')
            passed += 1
            print('PASS: mobile public reservation, business ' + str(index + 1))

            page.goto(base)
            expect(page.locator('#mrAuth')).to_be_visible()
            expect(page.locator('#rt')).not_to_be_visible()
            page.locator('#mrEmail').fill(account['email'])
            page.locator('#mrPassword').fill(account['password'])
            page.locator('#mrAuthSubmit').click()
            expect(page.locator('#rt')).to_be_visible(timeout=20000)
            skip = page.locator('#mrNameSkip')
            if skip.is_visible():
                skip.click()
            page.locator('.hamb').click()
            page.locator('[data-tab="clientes"]').click()
            expect(page.locator('#screen')).to_contain_text('Cliente navegador QA ' + str(index))
            expect(page.locator('#screen')).not_to_contain_text('Cliente navegador QA ' + str(1-index))
            passed += 1
            print('PASS: mobile password login and own customer, account ' + str(index + 1))
            expect(page.locator('#mrSyncStatus')).to_contain_text('sincronizados', timeout=20000)
            page.locator('#mrLogout').click()
            expect(page.locator('#mrAuth')).to_be_visible(timeout=20000)
            expect(page.locator('#rt')).not_to_be_visible()
            assert not errors, errors
            passed += 1
            print('PASS: logout hides private panel; no page errors, account ' + str(index + 1))
            context.close()
    finally:
        browser.close()
print(str(passed) + '/' + str(passed) + ' focused mobile browser checks passed.')
