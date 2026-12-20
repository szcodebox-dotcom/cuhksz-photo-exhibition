(()=>{
 'use strict';
 const intro=document.querySelector('#entrance-dialog'),enter=document.querySelector('#entrance-enter');
 const onCover=()=>!location.hash||location.hash==='#top';
 if(intro&&enter&&onCover()&&typeof intro.showModal==='function'){
   const size=()=>intro.style.setProperty('--print-edge',Math.round(Math.sqrt(innerWidth*innerHeight)*.5)+'px');
   let timer;
   function closeIntro(){if(intro.open)intro.close()}
   function cleanup(){
     clearTimeout(timer);
     window.removeEventListener('resize',size);
     window.removeEventListener('hashchange',closeIntro);
     window.removeEventListener('pagehide',closeIntro);
     window.removeEventListener('wheel',closeIntro);
     window.removeEventListener('touchmove',closeIntro);
     document.body.style.overflow='';
   }
   size();
   intro.addEventListener('close',cleanup,{once:true});
   intro.addEventListener('cancel',closeIntro,{once:true});
   intro.addEventListener('click',closeIntro,{once:true});
   enter.addEventListener('keydown',()=>enter.classList.add('key-focus'),{once:true});
   window.addEventListener('resize',size);
   window.addEventListener('hashchange',closeIntro);
   window.addEventListener('pagehide',closeIntro);
   window.addEventListener('wheel',closeIntro,{passive:true});
   window.addEventListener('touchmove',closeIntro,{passive:true});
   intro.showModal();
   document.body.style.overflow='hidden';
   timer=setTimeout(closeIntro,3000);
 }

document.querySelectorAll('[data-exhibition-photo]').forEach(button=>button.addEventListener('click',()=>document.dispatchEvent(new CustomEvent('exhibition:open-work',{detail:{id:button.dataset.exhibitionPhoto}}))));const motion=matchMedia('(prefers-reduced-motion: reduce)');if(!motion.matches&&'IntersectionObserver'in window){document.documentElement.classList.add('js-motion');let ob=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('is-waiting');ob.unobserve(e.target)}}),{threshold:.1});document.querySelectorAll('[data-reveal]').forEach(e=>{e.classList.add('is-waiting');ob.observe(e)});if(matchMedia('(min-width: 801px)').matches){document.documentElement.classList.add('js-parallax');let ticking=false;const update=()=>{document.querySelectorAll('.mosaic-story').forEach(el=>{const r=el.getBoundingClientRect(), offset=Math.max(-10,Math.min(10,(innerHeight/2-(r.top+r.height/2))*.025));el.style.setProperty('--depth',offset.toFixed(1)+'px')});ticking=false};addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(update)}},{passive:true});update()}}})();
