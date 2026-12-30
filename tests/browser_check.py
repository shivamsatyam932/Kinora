from playwright.sync_api import sync_playwright
import json,time
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':1440,'height':900},device_scale_factor=1)
 errors=[]
 page.on('pageerror',lambda x:errors.append(str(x)))
 page.on('console',lambda m: print('CONSOLE',m.type,m.text[:300]) if m.type=='error' else None)
 page.goto('http://localhost:3000',wait_until='domcontentloaded')
 page.wait_for_selector('#city canvas',timeout=30000)
 page.wait_for_timeout(3500)
 page.screenshot(path='docs/dashboard.png',timeout=30000)
 print('canvas dimensions',page.locator('#city canvas').bounding_box())
 print('fallback',page.locator('.fallback').count(), 'errors',errors)
 page.locator('[data-nav="solutions"]').click()
 page.locator('[data-action="planNeed:n1"]').click()
 page.wait_for_selector('[data-action^="invite:"]')
 page.locator('[data-action^="invite:"]').first.click()
 page.wait_for_selector('[data-action^="consent:"]')
 for _ in range(4):
  page.locator('[data-action^="consent:"][data-action$=":yes"]').first.click()
  page.wait_for_timeout(250)
 page.wait_for_selector('[data-action^="completePlan:"]')
 page.on('dialog',lambda d:d.accept())
 page.locator('[data-action^="completePlan:"]').first.click()
 page.wait_for_timeout(450)
 assert page.get_by_text('Completed',exact=True).count()>0
 page.screenshot(path='docs/collective-solution.png')
 page.locator('[data-nav="simulations"]').click()
 page.locator('input[name=supply]').fill('27')
 page.locator('#simForm button[type=submit]').click()
 page.wait_for_timeout(200)
 page.screenshot(path='docs/simulation.png')
 page.locator('[data-nav="predictions"]').click()
 assert page.get_by_text('Expected demand',exact=True).count()>0
 for n in ['assistant','requests','offer','resources','discovery','map','campaigns','people','messages','impact','history','settings']:
  page.locator('[data-nav="'+n+'"]').click()
  page.wait_for_timeout(100)
  assert page.locator('.title-row h1').count()==1,n
 print('all views visited; errors',errors)
 print('PASS browser workflow')
 b.close()
