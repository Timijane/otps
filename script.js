const welcome=document.getElementById('welcome'),site=document.getElementById('mainSite');
document.getElementById('enterSite').addEventListener('click',()=>{welcome.classList.add('hidden');site.classList.remove('hidden');window.scrollTo({top:0,behavior:'instant'});});
const slides=[
 {eyebrow:'YOUR WORLD, MORE CONNECTED',title:'Bring the world<br><em>closer to you.</em>',text:'From instant virtual number access to meaningful gifts delivered internationally, LINKORA makes cross-border connections feel effortless.',caption:'CONNECTION WITHOUT BORDERS',headline:'Your next connection starts here.',image:'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=90'},
 {eyebrow:'DIGITAL SERVICES, WITHOUT DISTANCE',title:'Connect beyond<br><em>your borders.</em>',text:'Explore virtual numbers for verification across countries and the digital platforms you use every day.',caption:'VIRTUAL NUMBERS, GLOBAL REACH',headline:'A simpler way to get connected.',image:'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1800&q=90'},
 {eyebrow:'THOUGHTFUL GIFTS, DELIVERED',title:'Make every mile<br><em>feel closer.</em>',text:'Choose a thoughtful gift and send a little happiness to family and friends, wherever they are.',caption:'INTERNATIONAL GIFTING',headline:'Make someone’s day from anywhere.',image:'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&w=1800&q=90'},
 {eyebrow:'A WORLD OF CHOICE',title:'Little moments.<br><em>Big connections.</em>',text:'Whether you need a number for a digital service or a gift for someone you love, start with LINKORA.',caption:'ONE PLATFORM, MORE POSSIBILITIES',headline:'Everything that brings us closer.',image:'https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=1800&q=90'},
 {eyebrow:'ACROSS BORDERS, WITH CARE',title:'Wherever they are,<br><em>reach them.</em>',text:'Stay connected to the platforms you use and the people who matter, with one simple destination.',caption:'CONNECT. SEND. CELEBRATE.',headline:'Distance does not have to feel distant.',image:'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=1800&q=90'}
];
let current=0;const $=id=>document.getElementById(id);const SLIDE_DURATION=6500;let slideTimer=null;let progressFrame=null;let slideStarted=0;
function resetProgress(){const bar=$('slideProgress');bar.style.transition='none';bar.style.width='0%';requestAnimationFrame(()=>{bar.style.transition=`width ${SLIDE_DURATION}ms linear`;bar.style.width='100%';});}
window.linkoraHomeSlides=slides;
window.linkoraApplyCmsSlides=function(data){
 if(!data)return;
 if(Array.isArray(data.heroImages))data.heroImages.forEach((url,i)=>{if(url&&slides[i])slides[i].image=url;});
 if(data.heroTitle)slides[0].title=String(data.heroTitle).split('\n').map(line=>line.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')).join('<br>');
 if(data.heroDescription)slides[0].text=String(data.heroDescription);
 if(Array.isArray(data.otherHomepageImages)){
  const one=document.querySelector('.photo-one'),two=document.querySelector('.photo-two');
  if(one&&data.otherHomepageImages[0])one.style.backgroundImage=`url("${data.otherHomepageImages[0]}")`;
  if(two&&data.otherHomepageImages[1])two.style.backgroundImage=`url("${data.otherHomepageImages[1]}")`;
 }
 if(typeof showSlide==='function')showSlide(current);
};
window.dispatchEvent(new Event('linkora:home-slides-ready'));
function showSlide(n){current=(n+slides.length)%slides.length;const s=slides[current];const brand=window.linkoraSiteName||'LINKORA';$('slideEyebrow').textContent=s.eyebrow.replace(/LINKORA/gi,brand);$('slideTitle').innerHTML=s.title;$('slideText').textContent=s.text.replace(/LINKORA/gi,brand);$('captionKicker').textContent=s.caption;$('captionTitle').textContent=s.headline;$('heroVisual').style.backgroundImage=`url("${s.image}")`;$('slideCount').textContent=`0${current+1} / 05`;document.querySelectorAll('#heroDots button').forEach((b,i)=>b.classList.toggle('active',i===current));resetProgress();}
function startSlideshow(){clearInterval(slideTimer);slideTimer=setInterval(()=>{if(!$('mainSite').classList.contains('hidden')&&!document.hidden)showSlide(current+1)},SLIDE_DURATION)}
$('nextSlide').addEventListener('click',()=>{showSlide(current+1);startSlideshow()});$('prevSlide').addEventListener('click',()=>{showSlide(current-1);startSlideshow()});document.querySelectorAll('#heroDots button').forEach((b,i)=>b.addEventListener('click',()=>{showSlide(i);startSlideshow()}));
document.querySelector('.menu-toggle').addEventListener('click',()=>document.querySelector('.site-header nav').classList.toggle('open'));$('year').textContent=new Date().getFullYear();showSlide(0);startSlideshow();
