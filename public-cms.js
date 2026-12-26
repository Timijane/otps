/* LINKORA shared public CMS bridge. All public pages read site_content/global. */
(function(){
 const DEFAULT_NAME='LINKORA'; const $=(s,r=document)=>r.querySelector(s); const $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
 const BRAND_TOKEN=/LINKORA/gi;
 function setLogo(el,url,name){if(!el)return;let img=$('img',el);if(url){if(!img){el.textContent='';img=document.createElement('img');el.appendChild(img);}img.src=url;img.alt=name+' logo';img.loading='eager';img.decoding='async';img.style.cssText='display:block;width:100%;height:100%;max-width:100%;max-height:100%;object-fit:contain';}else if(img){img.remove();el.textContent=(name.trim()[0]||'L').toUpperCase();}else el.textContent=(name.trim()[0]||'L').toUpperCase();}
 function replaceBrandText(root,name){const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(n){const el=n.parentElement;if(!el||/^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|INPUT|OPTION)$/i.test(el.tagName)||el.closest('[data-cms-preserve]'))return NodeFilter.FILTER_REJECT;return n.nodeValue.toUpperCase().includes('LINKORA')?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;}});const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);nodes.forEach(n=>{n.nodeValue=n.nodeValue.replace(BRAND_TOKEN,name);});}
 function setBackground(selector,url){const el=$(selector);if(el&&url)el.style.backgroundImage=`url("${String(url).replace(/["\\]/g,'')}")`;}
 function apply(data){data=data||{};const name=String(data.siteName||DEFAULT_NAME).trim()||DEFAULT_NAME;window.linkoraSiteName=name;
  if(document.title)document.title=document.title.replace(BRAND_TOKEN,name);
  $$('meta[name="description"]').forEach(m=>{if(data.metaDescription)m.content=String(data.metaDescription).replace(BRAND_TOKEN,name)});
  $$('.brand,.store-brand,.mobile-brand').forEach(a=>{const mark=$('.brand-mark,.brand-symbol',a);if(mark)setLogo(mark,data.logoUrl,name);});
  $$('.mini-logo').forEach(el=>setLogo(el,data.logoUrl,name));
  // Every visible old brand-name occurrence, including text embedded in page mockups and footer copy.
  replaceBrandText(document.body,name);
  $$('[data-cms-brand-name]').forEach(el=>el.textContent=name);
  if(data.faviconUrl){let icon=$('link[rel~="icon"]');if(!icon){icon=document.createElement('link');icon.rel='icon';document.head.appendChild(icon);}icon.href=data.faviconUrl;}
  // One announcement slot, retaining the existing page's position and design.
  let bar=$('.announcement');if(!bar&&data.announcementEnabled&&data.announcementText){bar=document.createElement('div');bar.className='announcement cms-announcement';bar.setAttribute('role','status');const header=$('header');if(header)header.insertAdjacentElement('afterend',bar);else document.body.insertAdjacentElement('afterbegin',bar);}
  if(bar){bar.textContent=String(data.announcementText||'');bar.hidden=!(data.announcementEnabled&&data.announcementText);bar.style.display=bar.hidden?'none':'';}
  // Homepage hero and supporting photography are sourced from CMS image slots.
  if(typeof window.linkoraApplyCmsSlides==='function')window.linkoraApplyCmsSlides(data);else window.addEventListener('linkora:home-slides-ready',()=>window.linkoraApplyCmsSlides&&window.linkoraApplyCmsSlides(data),{once:true});
  if(data.heroTitle){const h=$('#slideTitle');if(h&&!window.linkoraApplyCmsSlides)h.textContent=String(data.heroTitle);}
  if(data.featuredTitle){const el=$('.gift-showcase h2');if(el)el.textContent=String(data.featuredTitle);}
  if(data.footerText){$$('footer').forEach(f=>{const targets=$$('p,span',f).filter(el=>!el.closest('a')&&!el.querySelector('#year')&&!el.matches('.footer-credit,[data-cms-key="footer_credit"]'));if(targets.length)targets[0].textContent=String(data.footerText).replace(BRAND_TOKEN,name);});}
  $$('[data-cms-contact="email"]').forEach(el=>{if(data.contactEmail)el.textContent=data.contactEmail;});$$('[data-cms-contact="phone"]').forEach(el=>{if(data.contactPhone)el.textContent=data.contactPhone;});
  document.documentElement.dataset.cmsLoaded='true';document.documentElement.classList.remove('cms-pending','cms-failed');window.dispatchEvent(new CustomEvent('linkora:cms-loaded',{detail:data}));
 }
 function addPublicLinks(){const path=location.pathname.split('/').pop()||'index.html';if(path==='auth.html'){const host=$('.visual-panel');if(!host||$('.cms-public-links',host))return;const nav=document.createElement('nav');nav.className='cms-public-links';nav.setAttribute('aria-label','Main navigation');nav.innerHTML='<a href="index.html">Home</a><a href="gifts.html">International gifts</a>';const brand=$('.brand',host);if(brand)brand.insertAdjacentElement('afterend',nav);else host.insertAdjacentElement('afterbegin',nav);}else if(path==='checkout.html'){const header=$('header');if(!header||$('.cms-public-links',header))return;const nav=document.createElement('nav');nav.className='cms-public-links';nav.setAttribute('aria-label','Main navigation');nav.innerHTML='<a href="index.html">Home</a><a href="gifts.html">International gifts</a><a href="auth.html?next=dashboard">My account</a>';header.appendChild(nav);}else if(path==='dashboard.html'){const header=$('.topbar');if(header&&!$('.cms-public-links',header)){const nav=document.createElement('nav');nav.className='cms-public-links';nav.setAttribute('aria-label','Main navigation');nav.innerHTML='<a href="index.html">Home</a><a href="gifts.html">International gifts</a>';const actions=$('.top-actions',header);header.insertBefore(nav,actions||null);}}}
 async function getDb(){for(let i=0;i<80;i++){const db=window.linkoraDb||(typeof linkoraDb!=='undefined'?linkoraDb:null);if(db&&db.collection)return db;await new Promise(r=>setTimeout(r,50));}throw new Error('Firebase Firestore was not initialized on this page.');}
 async function start(){addPublicLinks();try{const db=await getDb();const snap=await db.collection('site_content').doc('global').get();if(snap.exists)apply(snap.data());else{apply({});document.documentElement.dataset.cmsLoaded='empty';}}catch(e){console.error('LINKORA public CMS load failed:',e);document.documentElement.dataset.cmsLoaded='error';document.documentElement.dataset.cmsError=e.message||String(e);document.documentElement.classList.remove('cms-pending','cms-failed');apply({});}}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
