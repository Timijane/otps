/* CMS-branded PWA registration and install prompt. The installed icon is taken from the current CMS logo at install time. */
(function(){'use strict';
 let deferred=null, manifestBlobUrl=null;
 function installButton(){if(document.getElementById('linkoraInstallBtn'))return;const b=document.createElement('button');b.id='linkoraInstallBtn';b.type='button';b.textContent='Install app';b.hidden=true;b.addEventListener('click',async()=>{if(!deferred)return;try{await deferred.prompt();await deferred.userChoice;}finally{deferred=null;b.hidden=true;}});document.body.appendChild(b);}
 function makeManifest(data){
   const d=data||window.linkoraCmsData||{};
   const name=String(d.siteName||window.linkoraSiteName||'Your global connection').trim();
   const logo=String(d.logoUrl||d.faviconUrl||'').trim();
   const fallback='./icon.svg';
   const iconSrc=logo||fallback;
   const manifest={id:'./',name,short_name:name.length>18?name.slice(0,18).trim():name,description:'Connect across borders with digital services and thoughtful international gifts.',start_url:'./index.html?source=pwa',scope:'./',display:'standalone',display_override:['standalone','minimal-ui'],orientation:'portrait-primary',background_color:'#ffffff',theme_color:'#152b45',icons:[{src:iconSrc,sizes:'192x192',type:iconSrc===fallback?'image/svg+xml':( /\.svg(?:[?#]|$)/i.test(iconSrc)?'image/svg+xml':'image/png'),purpose:'any'},{src:iconSrc,sizes:'512x512',type:iconSrc===fallback?'image/svg+xml':( /\.svg(?:[?#]|$)/i.test(iconSrc)?'image/svg+xml':'image/png'),purpose:'any maskable'}]};
   const link=document.querySelector('link[rel="manifest"]'); if(!link)return;
   try{if(manifestBlobUrl)URL.revokeObjectURL(manifestBlobUrl);manifestBlobUrl=URL.createObjectURL(new Blob([JSON.stringify(manifest)],{type:'application/manifest+json'}));link.href=manifestBlobUrl;link.dataset.cmsManifest='true';}catch(e){console.warn('Could not create CMS-branded PWA manifest:',e);}
 }
 function registerWorker(){if(!('serviceWorker'in navigator)||!/^https?:$/.test(location.protocol))return;navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(e=>console.warn('PWA service worker registration failed:',e));}
 document.addEventListener('DOMContentLoaded',()=>{installButton();makeManifest(window.linkoraCmsData||{});registerWorker();});
 window.addEventListener('linkora:cms-loaded',e=>makeManifest(e.detail));
 window.addEventListener('linkora:brand-ready',()=>makeManifest(window.linkoraCmsData||{}));
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;installButton();const b=document.getElementById('linkoraInstallBtn');if(b)b.hidden=false;});
 window.addEventListener('appinstalled',()=>{deferred=null;const b=document.getElementById('linkoraInstallBtn');if(b)b.hidden=true;});
})();
