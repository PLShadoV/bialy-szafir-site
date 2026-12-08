// SEO + UX check for the built site (modelled on the one in biala-perla-rusinowo).
// Usage: npm run seo:check   (builds, serves dist/ on http://127.0.0.1:4173 like Cloudflare Pages, runs this check)
// Uses the Edge installed on Windows (channel "msedge"), so Playwright browsers need not be downloaded.
import assert from 'node:assert/strict';
import {readFile,mkdir,writeFile} from 'node:fs/promises';
const {chromium}=await import(process.argv[2] ?? 'playwright');
const routes=JSON.parse(await readFile('src/seo/routes.json','utf8'));
const known=new Set(routes.map(r=>r.path));
const origin='https://szafirrusinowo.pl';
const base='http://127.0.0.1:4173';
const browser=await chromium.launch({headless:true,channel:'msedge'});
const errors=[],results=[];
await mkdir('seo-review',{recursive:true});
try{
 for(const width of [390,1440]){
  const context=await browser.newContext({viewport:{width,height:900},deviceScaleFactor:1});
  const page=await context.newPage();
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error'&&/Minified React|Uncaught/i.test(m.text()))errors.push(m.text());});
  for(const route of routes){
   const response=await page.goto(base+route.path,{waitUntil:'domcontentloaded'});
   await page.waitForLoadState('networkidle',{timeout:12000}).catch(()=>{});
   await page.waitForFunction(t=>document.title===t,route.title,{timeout:5000}).catch(()=>{});
   assert.equal(response.status(),200,'Status '+route.path);
   assert.equal(await page.locator('h1').count(),1,'One H1 '+route.path);
   assert.equal((await page.locator('h1').innerText()).trim(),route.h1,'H1 '+route.path);
   assert.equal(await page.title(),route.title,'Title '+route.path);
   assert.equal(await page.locator('meta[name=description]').getAttribute('content'),route.description,'Description '+route.path);
   assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),origin+route.path,'Canonical '+route.path);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'Horizontal overflow '+route.path+' '+width);
   const schemas=await page.locator('script[type="application/ld+json"]').evaluateAll(n=>n.map(x=>JSON.parse(x.textContent)));
   assert.equal(schemas.length,1,'One JSON-LD block '+route.path);
   const graph=schemas[0]['@graph'];
   assert.equal(graph[0]['@type'],'LodgingBusiness','LodgingBusiness first '+route.path);
   assert.equal(graph.some(s=>s['@type']==='BreadcrumbList'),route.path!=='/','Breadcrumbs '+route.path);
   assert.ok(graph.every(s=>s['@type']!=='FAQPage'),'No FAQPage '+route.path);
   const noAttrs=await page.locator('img').evaluateAll(imgs=>imgs.filter(i=>!i.hasAttribute('width')||!i.hasAttribute('height')||!i.hasAttribute('alt')).map(i=>i.src));
   assert.deepEqual(noAttrs,[],'Images without width/height/alt '+route.path);
   // Scroll through the page so lazy photos load, then make sure none is broken.
   await page.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=450){scrollTo(0,y);await new Promise(r=>setTimeout(r,150));}});
   await page.waitForFunction(()=>[...document.images].every(i=>i.complete),null,{timeout:8000}).catch(()=>{});
   await page.evaluate(()=>scrollTo(0,0));
   assert.deepEqual(await page.locator('img').evaluateAll(imgs=>imgs.filter(i=>!i.complete||i.naturalWidth===0).map(i=>i.src)),[],'Broken photo '+route.path);
   const file=`seo-review/${route.path==='/'?'home':route.path.slice(1)}-${width}.png`;
   await page.screenshot({path:file,fullPage:true});
   results.push({route:route.path,width,status:response.status(),screenshot:file});
  }
  // Gallery lightbox opens and closes with Escape.
  await page.goto(base+'/galeria');
  await page.getByRole('button',{name:/Otwórz podgląd/}).first().click();
  assert.equal(await page.getByRole('dialog').count(),1,'Lightbox opens');
  await page.keyboard.press('Escape');
  assert.equal(await page.getByRole('dialog').count(),0,'Lightbox closes');
  if(width===390){
   // Phone menu leads to the price list; the bottom bar has a call and a booking button.
   await page.goto(base+'/');
   await page.getByRole('button',{name:'Otwórz menu',exact:true}).click();
   await page.getByRole('link',{name:'Cennik',exact:true}).first().click();
   await page.waitForURL('**/cennik');
   await page.waitForFunction(t=>document.title===t,routes.find(r=>r.path==='/cennik').title);
   assert.equal(await page.locator('a[href="tel:+48504201117"]:visible').count()>0,true,'Call button on phone');
  }
  await context.close();
 }
 // Without JavaScript: the prerendered HTML must already hold the title, H1, intro and valid links.
 const context=await browser.newContext({javaScriptEnabled:false});const page=await context.newPage();
 for(const route of routes){
  await page.goto(base+route.path,{waitUntil:'domcontentloaded'});
  assert.equal(await page.title(),route.title,'No-JS title '+route.path);
  assert.equal((await page.locator('h1').innerText()).trim(),route.h1,'No-JS H1 '+route.path);
  assert.ok((await page.locator('#root').innerText()).includes(route.paragraphs[0]),'No-JS intro '+route.path);
  for(const link of await page.locator('a[href]').evaluateAll(a=>a.map(a=>a.getAttribute('href')).filter(h=>h.startsWith('/')&&!h.startsWith('//')))){
   const url=new URL(link,base);
   if(/\.(jpe?g|png|webp)$/i.test(url.pathname))continue;
   assert.ok(known.has(url.pathname),'Unknown link '+link+' on '+route.path);
  }
 }
 const response=await page.goto(base+'/nie-ma-takiej-strony');
 assert.equal(response.status(),404,'HTTP 404');
 assert.match(await page.locator('meta[name=robots]').getAttribute('content'),/noindex/,'404 noindex');
 assert.deepEqual(errors,[],'Runtime errors');
 await writeFile('seo-review/checks.json',JSON.stringify({results,errors,withoutJavaScript:true,unknownStatus:404,galleryLightbox:true,mobileNavigation:true},null,2));
 console.log(`PASS: ${routes.length} routes × two widths, metadata, schema, images, navigation, lightbox, no-JS content and HTTP 404.`);
}finally{await browser.close();}
