/* CMS-aware technical SEO and structured data. Set the production origin after the domain is connected. */
(function(){
  'use strict';
  const CONFIG = window.LINKORA_SEO_CONFIG || { publicOrigin: '' };
  const path = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const privatePages = ['auth.html','dashboard.html','checkout.html','admin-dashboard.html'];
  const pageMap = {
    'index.html': {
      title: 'International Virtual Numbers & Gift Delivery',
      description: 'Stay connected across borders with virtual numbers for supported digital services and thoughtful international gifts. Explore services and gifting in one place.',
      type: 'website'
    },
    'gifts.html': {
      title: 'International Gifts & Cross-Border Gift Delivery',
      description: 'Browse international gifts, discover thoughtful products and arrange delivery for people who matter, across supported destinations.',
      type: 'website'
    },
    'auth.html': { title: 'Secure Account Access', description: 'Sign in or create an account to access your services and orders.', type: 'website' },
    'dashboard.html': { title: 'Customer Dashboard', description: 'Manage your account, virtual number sessions, gift orders and transaction history.', type: 'website' },
    'checkout.html': { title: 'Gift Checkout', description: 'Review your gift selection and delivery details.', type: 'website' },
    'admin-dashboard.html': { title: 'Administration', description: 'Private administration workspace.', type: 'website' }
  };
  const page = pageMap[path] || pageMap['index.html'];
  const $ = (s) => document.querySelector(s);
  function meta(name, content, attr='name') {
    if (!content) return;
    let el = document.head.querySelector(`meta[${attr}="${name}"]`);
    if (!el) { el=document.createElement('meta'); el.setAttribute(attr,name); document.head.appendChild(el); }
    el.content=content;
  }
  function link(rel, href) {
    if (!href) return;
    let el=document.head.querySelector(`link[rel="${rel}"]`);
    if (!el) { el=document.createElement('link'); el.rel=rel; document.head.appendChild(el); }
    el.href=href;
  }
  function absolute(pathname) {
    const origin=String(CONFIG.publicOrigin||'').replace(/\/$/,'');
    return origin ? origin + '/' + pathname.replace(/^\//,'') : '';
  }
  function apply(data) {
    const d=data||{};
    const brand=String(d.siteName||window.linkoraSiteName||'').trim();
    const title=(brand ? brand+' | ' : '')+page.title;
    const description=String(d.metaDescription||page.description).replace(/\s+/g,' ').trim();
    document.title=title;
    meta('description',description);
    meta('robots',privatePages.includes(path) ? 'noindex, nofollow, noarchive' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    meta('googlebot',privatePages.includes(path) ? 'noindex, nofollow' : 'index, follow, max-image-preview:large');
    meta('application-name',brand);
    meta('apple-mobile-web-app-title',brand);
    meta('og:type',page.type,'property');
    meta('og:site_name',brand,'property');
    meta('og:title',title,'property');
    meta('og:description',description,'property');
    meta('og:locale','en_US','property');
    meta('twitter:card','summary','name');
    meta('twitter:title',title,'name');
    meta('twitter:description',description,'name');
    const canonical=absolute(path);
    if(canonical){link('canonical',canonical);meta('og:url',canonical,'property');}
    const image=d.logoUrl||d.faviconUrl||'';
    if(image){meta('og:image',image,'property');meta('og:image:alt',(brand||'Website')+' logo','property');meta('twitter:image',image,'name');}
    if(d.faviconUrl||d.logoUrl){
      const icon=d.faviconUrl||d.logoUrl;
      ['icon','shortcut icon','apple-touch-icon'].forEach(rel=>link(rel,icon));
    }
    const existing=$('#linkoraStructuredData'); if(existing)existing.remove();
    if(!privatePages.includes(path)){
      const origin=String(CONFIG.publicOrigin||'').replace(/\/$/,'');
      const graph=[];
      if(path==='index.html'){
        graph.push({'@type':'Organization','@id':(origin||location.origin)+'/#organization','name':brand||'Website','url':origin||location.origin,'logo':image||undefined,'description':description});
        graph.push({'@type':'WebSite','@id':(origin||location.origin)+'/#website','url':origin||location.origin,'name':brand||'Website','publisher':{'@id':(origin||location.origin)+'/#organization'},'inLanguage':'en'});
        graph.push({'@type':'WebPage','@id':(origin||location.origin)+'/#webpage','url':origin||location.href,'name':title,'description':description,'isPartOf':{'@id':(origin||location.origin)+'/#website'}});
      } else if(path==='gifts.html'){
        graph.push({'@type':'CollectionPage','name':title,'description':description,'url':origin?origin+'/gifts.html':location.href,'isPartOf':{'@type':'WebSite','name':brand||'Website','url':origin||location.origin}});
      }
      if(graph.length){const s=document.createElement('script');s.id='linkoraStructuredData';s.type='application/ld+json';s.textContent=JSON.stringify({'@context':'https://schema.org','@graph':graph});document.head.appendChild(s);}
    }
  }
  window.addEventListener('linkora:cms-loaded',e=>apply(e.detail));
  window.addEventListener('linkora:brand-ready',()=>apply(window.linkoraCmsData||{}));
  apply(window.linkoraCmsData||{});
})();
