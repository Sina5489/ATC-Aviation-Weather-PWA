const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async () => {
 const browser=await chromium.launch({headless:true});
 try {
  for (const file of ['atc-weather-app.html','index.html']) {
   const context=await browser.newContext({timezoneId:'Europe/Amsterdam',locale:'en-NL',serviceWorkers:'block'});
   const page=await context.newPage();
   const events=[];
   context.on('close',()=>console.error('[replica] context closed'));
   page.on('close',()=>console.error('[replica] page closed '+JSON.stringify(events)));
   page.on('pageerror',e=>console.error('[replica] pageerror '+e.message));
   await context.addInitScript(()=>{
    const originalClose=window.close.bind(window);
    window.close=function(...args){console.error('[replica] window.close intercepted',new Error().stack);return undefined;};
    window.addEventListener('beforeunload',()=>console.error('[replica] beforeunload'));
    window.addEventListener('pagehide',e=>console.error('[replica] pagehide '+e.persisted));
    window.addEventListener('unload',()=>console.error('[replica] unload'));
    window.__originalWindowClose=originalClose;
   });
   await page.route('**/*',async route=>{
    const url=route.request().url();
    if(url.startsWith('http://127.0.0.1:4173/')||url.startsWith('https://cdn.jsdelivr.net/')) return route.continue();
    if(url==='https://vhxhjpxzgmjzsyrdoqjt.supabase.co/functions/v1/ibonav-snowtam')
     return route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({ok:true,product:'snowtam',aerodrome:'OIIE',source:'ibonav.aero',count:1,data:{count:1,data:[{raw:'SNOWTAM TEST OIIE RWY 29R 5/5/5',issue_time:'2026-12-28T12:00:00Z'}]}})});
    return route.abort();
   });
   await page.goto('http://127.0.0.1:4173/'+file,{waitUntil:'domcontentloaded'});
   await page.waitForTimeout(1200);
   console.error('[replica] after wait closed='+page.isClosed()+' pages='+context.pages().length);
   assert.equal(page.isClosed(),false,file+' replica remains open');
   await context.close();
  }
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
