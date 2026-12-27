/* LINKORA public CMS bridge — one shared source of truth for all public pages. */
(function(){
 'use strict';
 const DEFAULT_NAME='LINKORA';
 const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
 const text=(v,fallback='')=>v===undefined||v===null||String(v).trim()===''?fallback:String(v);
 const brandToken=/LINKORA/gi;
 const loader=document.createElement('div');loader.id='linkoraBrandLoader';loader.hidden=true;loader.innerHTML='<div class="loader-word" aria-live="polite">CONNECTING</div><div class="loader-ring" aria-hidden="true"></div><span class="loader-message">Updating your experience…</span>';
 let loaderShowTimer=null,loaderHideTimer=null;
 function showBrandLoader(){if(loaderShowTimer||document.documentElement.dataset.cmsLoaded==='true')return;loaderShowTimer=setTimeout(()=>{if(!loader.isConnected)document.body.appendChild(loader);loader.hidden=false;},420);}
 function finishBrandLoader(name){clearTimeout(loaderShowTimer);loaderShowTimer=null;clearTimeout(loaderHideTimer);const word=loader.querySelector('.loader-word');if(word)word.textContent=name||'WELCOME';if(loader.isConnected){loader.classList.add('is-finishing');loaderHideTimer=setTimeout(()=>{loader.hidden=true;loader.classList.remove('is-finishing');},220);}}

 function setLogo(el,url,name){if(!el)return;let img=$('img',el);if(url){if(!img){el.textContent='';img=document.createElement('img');el.appendChild(img);}img.src=url;img.alt=name+' logo';img.loading='eager';img.decoding='async';img.style.cssText='display:block;width:100%;height:100%;max-width:100%;max-height:100%;object-fit:contain';}else if(img){img.remove();el.textContent=(name.trim()[0]||'L').toUpperCase();}else el.textContent=(name.trim()[0]||'L').toUpperCase();}
 function replaceBrandText(root,name){const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(n){const el=n.parentElement;if(!el||/^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|INPUT|OPTION)$/i.test(el.tagName)||el.closest('[data-cms-preserve]'))return NodeFilter.FILTER_REJECT;return n.nodeValue.toUpperCase().includes('LINKORA')?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;}});const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);nodes.forEach(n=>{n.nodeValue=n.nodeValue.replace(brandToken,name);});}
 function setText(selector,value){if(value===undefined||value===null||String(value)==='')return;const el=$(selector);if(el)el.textContent=String(value);}
 function setRichLines(el,value){if(!el||!value)return;const parts=String(value).split('|').map(x=>x.trim());el.replaceChildren();if(parts.length===1){el.textContent=parts[0];return;}parts.forEach((part,i)=>{if(i)el.append(document.createElement('br'));if(i===parts.length-1){const em=document.createElement('em');em.textContent=part;el.append(em);}else el.append(document.createTextNode(part));});}
 function setImage(selector,url){const el=$(selector);if(el&&url)el.style.backgroundImage=`url("${String(url).replace(/["\\]/g,'')}")`;}
 function applyWelcome(d){
  const title=$('#welcomeTitle')||$('.welcome-copy h1'); if(d.welcomeTitle)setRichLines(title,d.welcomeTitle);
  setText('#welcomeDescription',d.welcomeDescription); if(d.welcomeDescription&&!$('#welcomeDescription')){const p=$('.welcome-copy>p:not(.eyebrow)');if(p)p.textContent=d.welcomeDescription;}
  setText('#welcomeEyebrow',d.welcomeEyebrow);if(d.welcomeEyebrow&&!$('#welcomeEyebrow'))setText('.welcome-copy .eyebrow',d.welcomeEyebrow);
  setText('#welcomeButton',d.welcomeButton);if(d.welcomeButton)setText('#enterSite',d.welcomeButton+' →');
  setText('#welcomeNote',d.welcomeNote);if(d.welcomeNote&&!$('#welcomeNote'))setText('.welcome-copy small',d.welcomeNote);
  setText('#welcomeTopLabel',d.welcomeTopLabel);if(d.welcomeTopLabel&&!$('#welcomeTopLabel'))setText('.welcome-label',d.welcomeTopLabel);
  if(d.welcomeImageUrl){const art=$('.welcome-art');if(art){let img=$('.cms-welcome-art',art);if(!img){img=document.createElement('img');img.className='cms-welcome-art';img.alt='';img.setAttribute('aria-hidden','true');art.appendChild(img);}img.src=d.welcomeImageUrl;}}
 }
 function applySections(d){
  setText('[data-cms="introEyebrow"]',d.introEyebrow);setText('[data-cms="introText"]',d.introText);
  setText('[data-cms="digitalEyebrow"]',d.digitalEyebrow);setRichLines($('.digital-card h2'),d.digitalTitle);setText('[data-cms="digitalDescription"]',d.digitalDescription);
  ['digitalFeature1','digitalFeature2','digitalFeature3'].forEach((k,i)=>{const el=$(`[data-cms="${k}"]`)||$('.digital-card ul')?.children[i];if(el&&d[k])el.textContent=d[k];});
  setText('[data-cms="digitalButton"]',d.digitalButton);
  const cta1=$('#heroCtaPrimary'),cta2=$('#heroCtaSecondary');if(cta1&&d.heroCtaPrimary)cta1.childNodes[0].textContent=d.heroCtaPrimary+' ';if(cta2&&d.heroCtaSecondary)cta2.textContent=d.heroCtaSecondary;if(d.digitalImageUrl)setImage('.digital-art',d.digitalImageUrl);
  setText('[data-cms="giftsEyebrow"]',d.giftsEyebrow);setRichLines($('.gift-card h2'),d.giftsTitle);setText('[data-cms="giftsDescription"]',d.giftsDescription);
  ['giftsFeature1','giftsFeature2','giftsFeature3'].forEach((k,i)=>{const el=$(`[data-cms="${k}"]`)||$('.gift-card ul')?.children[i];if(el&&d[k])el.textContent=d[k];});
  setText('[data-cms="giftsButton"]',d.giftsButton);
  setText('[data-cms="showcaseEyebrow"]',d.showcaseEyebrow);setRichLines($('.gift-showcase h2'),d.featuredTitle||d.showcaseTitle);setText('[data-cms="showcaseDescription"]',d.showcaseDescription);setText('[data-cms="showcaseButton"]',d.showcaseButton);
  setText('[data-cms="howEyebrow"]',d.howEyebrow);setRichLines($('.how h2'),d.howTitle);
  ['step1','step2','step3'].forEach((prefix,i)=>{const article=$$('.steps article')[i];if(!article)return;if(d[prefix+'Title'])$('h3',article).textContent=d[prefix+'Title'];if(d[prefix+'Description'])$('p',article).textContent=d[prefix+'Description'];});
  if(Array.isArray(d.otherHomepageImages)){if(d.otherHomepageImages[0])setImage('.photo-one',d.otherHomepageImages[0]);if(d.otherHomepageImages[1])setImage('.photo-two',d.otherHomepageImages[1]);}
 }
 function apply(data){const d=data||{};const name=text(d.siteName,DEFAULT_NAME).trim()||DEFAULT_NAME;window.linkoraSiteName=name;window.linkoraCmsData=d;
  if(document.title)document.title=document.title.replace(brandToken,name);
  $$('meta[name="description"]').forEach(m=>{if(d.metaDescription)m.content=String(d.metaDescription).replace(brandToken,name)});
  $$('.brand,.store-brand,.mobile-brand').forEach(a=>{const mark=$('.brand-mark,.brand-symbol',a);if(mark)setLogo(mark,d.logoUrl,name);});$$('.mini-logo,[data-cms-logo-slot]').forEach(el=>setLogo(el,d.logoUrl,name));
  replaceBrandText(document.body,name);$$('[data-cms-brand-name]').forEach(el=>el.textContent=name);
  if(d.faviconUrl||d.logoUrl){let icon=$('link[rel~="icon"]');if(!icon){icon=document.createElement('link');icon.rel='icon';document.head.appendChild(icon);}icon.href=d.faviconUrl||d.logoUrl;}
  let bar=$('.announcement');if(bar){const msg=text(d.announcementText,bar.textContent);bar.replaceChildren();const track=document.createElement('div');track.className='announcement-track';const item=document.createElement('span');item.className='announcement-message';item.textContent=msg;const clone=item.cloneNode(true);track.append(item,clone);bar.append(track);bar.setAttribute('aria-label','Website announcement');bar.hidden=!(d.announcementEnabled&&msg);bar.style.display=bar.hidden?'none':'';}
  if(!bar&&d.announcementEnabled&&d.announcementText){bar=document.createElement('div');bar.className='announcement cms-announcement';bar.setAttribute('role','status');const track=document.createElement('div');track.className='announcement-track';[0,1].forEach(()=>{const item=document.createElement('span');item.className='announcement-message';item.textContent=d.announcementText;track.append(item);});bar.append(track);const header=$('header');if(header)header.insertAdjacentElement('afterend',bar);else document.body.insertAdjacentElement('afterbegin',bar);}
  applyWelcome(d);applySections(d);
  if(typeof window.linkoraApplyCmsSlides==='function')window.linkoraApplyCmsSlides(d);else window.addEventListener('linkora:home-slides-ready',()=>window.linkoraApplyCmsSlides&&window.linkoraApplyCmsSlides(d),{once:true});
  if(d.footerText){$$('footer').forEach(f=>{const p=$('p',f);if(p)p.textContent=String(d.footerText).replace(brandToken,name);});}
  const footerMap={cmsFooterTagline:'.footer-brand p',cmsFooterCredit:'.footer-credit','cmsFooterCopyright':'[data-cms-key="footer_copyright"]'};Object.entries(footerMap).forEach(([k,s])=>{if(d[k]){const el=$(s);if(el)el.textContent=String(d[k]).replace(brandToken,name);}});
  $$('[data-cms-contact="email"]').forEach(el=>{if(d.contactEmail)el.textContent=d.contactEmail;});$$('[data-cms-contact="phone"]').forEach(el=>{if(d.contactPhone)el.textContent=d.contactPhone;});
  document.documentElement.dataset.cmsLoaded='true';document.documentElement.classList.remove('cms-pending','cms-failed');window.dispatchEvent(new CustomEvent('linkora:brand-ready',{detail:{name,logoUrl:d.logoUrl||''}}));finishBrandLoader(name);window.dispatchEvent(new CustomEvent('linkora:cms-loaded',{detail:d}));
 }
 function addPublicLinks(){const path=location.pathname.split('/').pop()||'index.html';if(path==='auth.html'){const host=$('.visual-panel');if(!host||$('.cms-public-links',host))return;const nav=document.createElement('nav');nav.className='cms-public-links';nav.setAttribute('aria-label','Main navigation');nav.innerHTML='<a href="index.html">Home</a><a href="gifts.html">International gifts</a>';const brand=$('.brand',host);if(brand)brand.insertAdjacentElement('afterend',nav);else host.insertAdjacentElement('afterbegin',nav);}else if(path==='checkout.html'){const header=$('header');if(!header||$('.cms-public-links',header))return;const nav=document.createElement('nav');nav.className='cms-public-links';nav.setAttribute('aria-label','Main navigation');nav.innerHTML='<a href="index.html">Home</a><a href="gifts.html">International gifts</a><a href="auth.html?next=dashboard">My account</a>';header.appendChild(nav);}else if(path==='dashboard.html'){const header=$('.topbar');if(header&&!$('.cms-public-links',header)){const nav=document.createElement('nav');nav.className='cms-public-links';nav.setAttribute('aria-label','Main navigation');nav.innerHTML='<a href="index.html">Home</a><a href="gifts.html">International gifts</a>';const actions=$('.top-actions',header);header.insertBefore(nav,actions||null);}}}
 async function getDb(){for(let i=0;i<100;i++){const db=window.linkoraDb||(typeof linkoraDb!=='undefined'?linkoraDb:null);if(db&&db.collection)return db;await new Promise(r=>setTimeout(r,50));}throw new Error('Firebase Firestore was not initialized on this page.');}
 const CACHE_KEY='linkora_public_cms_cache_v1';
 async function start(){addPublicLinks();
  // Apply the last successful CMS response immediately to avoid a blank or delayed brand on mobile.
  try{const cached=localStorage.getItem(CACHE_KEY);if(cached){const parsed=JSON.parse(cached);if(parsed&&typeof parsed==='object')apply(parsed);}}catch(e){console.warn('CMS local cache unavailable',e)}
  showBrandLoader();
  try{const db=await getDb();const read=db.collection('site_content').doc('global').get();const snap=await Promise.race([read,new Promise((_,reject)=>setTimeout(()=>reject(new Error('CMS request timed out')),5500))]);
   if(snap.exists){const data=snap.data()||{};try{localStorage.setItem(CACHE_KEY,JSON.stringify(data));}catch(e){console.warn('Could not cache CMS data',e)}apply(data);}else if(!document.documentElement.dataset.cmsLoaded){apply({});document.documentElement.dataset.cmsLoaded='empty';}
  }catch(e){console.warn('LINKORA CMS refresh deferred; retaining cached/current page:',e.code||e.message);if(!document.documentElement.dataset.cmsLoaded){apply({siteName:window.linkoraSiteName||DEFAULT_NAME});document.documentElement.dataset.cmsLoaded='fallback';}window.dispatchEvent(new CustomEvent('linkora:brand-error',{detail:{message:e.message||'CMS refresh unavailable'}}));finishBrandLoader(window.linkoraSiteName||DEFAULT_NAME);}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{if(!loader.isConnected)document.body.appendChild(loader);start();},{once:true});else{if(!loader.isConnected)document.body.appendChild(loader);start();}

})();
