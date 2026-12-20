(()=>{'use strict';
const scriptVersion = (() => { const src = document.currentScript && document.currentScript.src; return (src && new URL(src, location.href).searchParams.get('v')) || 'round103-review-20261219-v1'; })();
const $=s=>document.querySelector(s), grid=$('#grid'), year=$('#year'), query=$('#query'), more=$('#more'), viewer=$('#viewer');
const assetVersions={
'de3e51c70054ce1f0cd1':'raw110',
'bb4c5248e370e8cbcc30':'raw110',
'cd3c87f193f70b71de53':'raw110',
'740ba17d6acc23042296':'crop63',
'1e18811cddb078715eb2':'rawclean55',
'3e3b409ebaa91f8acc66':'rawclean21',
'5ab543a840453d5cc986':'clean1',
'09b227092cf73ba906eb':'crop19',
'835efc0baf4390f18ad4':'crop19',
'08ad067b2ab485bb5df8':'crop19',
'9d9bb007d679067ff5ec':'original100'
};

// The sequence is editorial. Every photograph keeps the aspect ratio of its finished print.
const plates = [["a2d14121e2cfaa38927f",1920,982],["dc98b358ed96a599d89e",1920,1086],["df76d0dae4073b46c6f3",1920,1099],["bb4c5248e370e8cbcc30",1000,1500],["9dae142c58e737102567",2400,1928],["2cd2b9bc9465055f6d41",1920,1280],["f75f2919095fe3497b0a",1280,1920],["e2b95cfb36f1ede4f40d",1920,1079],["5ede230c66b702a0b8ea",1920,1280],["0aab7618a6af856b4bc7",1920,1049],["1d2e4b9b195e67b5ae88",1920,1280],["1428227f3050cba89299",1920,1322],["69c0907d1d7eb23caff1",1280,1920],["ed179413f9e82153e895",1920,1252],["cb70a7614f961ba3c9bf",1281,1920],["bd067688d98b9ea44edb",1920,1279],["74a73d5be83f4708fb5e",1920,1281],["d5ffc33b5654fdf44e04",1280,1920],["802d183cb67db16348e8",1829,1920],["b58bbfd800c977e243d5",1920,1280],["a1f0b8332be8c1b6bde8",1920,1280],["ce9fb7b57d4cfb58a510",1920,1280],["cff25c0845d4a88735fe",1920,1060],["71f559bbb524424e31d3",1280,1920],["923a6ac55ed76cd52d2a",1920,1047],["87e50d821b5f5c51cd3b",1920,1280],["bf6e22bc3bd38dcc55ef",1920,1472],["15f1ed0afe7be606e7da",1920,1153],["b53bb78f8bebfea309ae",1920,1280],["a974a99710833e9c7dc5",1506,1920],["324b33ac84c327498ae8",1920,1706],["667aebbdbe6c009bfdf0",1622,1920],["5b917013c83203b72bbd",1920,1280],["4a063a66878b5ff64cd7",1920,1588],["5c07b13c892f2d6757b2",1280,1920],["be843a60b7cb13f67f5c",1920,1477],["30dbe7dec978763936a2",1920,1068],["b99258a74534a852e518",1920,1280],["3612639a69d794f04c6c",1920,1308],["3e4548b5fdb4967ab553",1920,1233],["c9fb04cec32bd1d19cbc",1920,1362],["b0ec6b57b3e823b57879",1920,1561],["6afa2275fad9bca7fa8b",1920,1280],["d0057404437d1d9f7079",1920,1280],["9a58ef492613db718d74",1277,1920],["dfb9fd75fecf7a184904",1920,1381],["d57e672135cae01d1c04",1920,1804],["3c4d0c5863c5014f4962",1920,1280],["1cbabc188620c86729ba",1920,1525],["b3c1aaaea70fb05a0812",1920,1308],["bc865f8664de48bb705c",1920,1280],["d36ad6c64c30ff8d20ea",1920,981],["62b88e22ed8415a8375e",1920,1087],["cc0e7f551f3814b9bdff",1920,1438],["9d9bb007d679067ff5ec",1750,1053],["be9b745d2234c61a8729",1920,1279],["0e1c858aff305292e822",1920,1280],["72bff05989e9a32babed",1281,1920],["3aa181fc27fccfc84d10",1684,1920],["41a4dc26ce9cb29b79ab",1280,1920],["3df9379d35b3938e30ea",1920,1280],["a3a70d8fb5bd40066266",1281,1920],["9d4af27e21b1d080ef05",1280,1920],["dbc34d6b8569bc064a25",1920,1280],["84fc761fa65b7082e292",1920,1280],["2fa2f726647ea2221d3a",1280,1920],["af7904c7d00501a561dd",1280,1920],["93171a39b666bd80331f",1280,1920],["67442937f2ce4598e33e",1920,1731],["0849012a69093543029e",1281,1920],["da8c0c3524b2d41fb622",1169,1920],["5507a073b4c8e934bd76",1080,1920],["c9308bc8eb5433ec6411",1489,1920],["181d4e7c449bc2761bf7",1920,1080],["403700e52bfa030a0bec",1920,1202],["4fc5b0856de85acfa41c",1280,1920],["bd4309aba21ab35c4b1b",1280,1920],["86bbe5c114efa09db1cb",1920,1158],["7f43611f300136f5e7d7",1920,870],["7356722975f78a093238",1280,1920],["02c2e520c44bf73149f0",1280,1920],["3ac25e3257d23c70794a",1281,1920],["bf28e5d37a9a87e57bff",1920,921],["1dd9bbeb13a271aaaaca",1920,1280],["4c3f05a5031de40dce4f",1920,1280],["7281c682a8d488c3debb",2400,1600],["7d41049b16f8fad421b7",1920,1280],["87db11f19847cfd9b87e",1920,1280],["403f055768c3069299e3",1920,993],["119cd053f52a84a3ee15",1165,1920],["9472bd2b5ffec0ffa07f",1920,1078],["68b77d65df4ced888c97",1920,1113],["dbcd5d19e112bc11eabe",2400,1600],["ce7957c3f3a899ccb939",1920,1280],["1fef0cdd3d64d2c13785",1920,1616],["dc78a7cdd9af7b8abea5",1281,1920],["7179dc059a87c2176ce8",1920,1280],["be4a9a1f2c3c2e4583a6",1920,1280],["f90781f067fd828e95f7",1920,1079],["3002cfbd76f011a7580e",2400,1348]];
const folios = [
 {at:1, zh:'山谷起笔', en:'The Valley Takes Shape', note:'红土上先有了路。后来，抬起头，要从两幢楼之间找那一小块天。', english:'First, a road across the red earth. Years later I had to look between two buildings for a piece of sky.'},
 {at:20, zh:'书架之间', en:'Between the Shelves', note:'起初，光穿过空格。后来，一排排书脊接住了它。', english:'Once the light fell through empty shelves. Now it rests on the spines of books.'},
 {at:38, zh:'笑声入镜', en:'Laughter in the Frame', note:'相机留不住声音。可有些照片，隔了许多年再看，还是听得见。', english:'A photograph is silent. Years later I can still hear the laughter.'},
 {at:56, zh:'一池岁月', en:'A Pond Keeps Time', note:'我把镜头放低。楼退到水里，一只蜻蜓占了整片天空。', english:'I lowered the camera. The buildings slipped into the water and a single dragonfly filled the sky.'},
 {at:84, zh:'暮色留灯', en:'Windows at Dusk', note:'天色一点点暗下来。隔着水，我又看见了一座亮着灯的大学。', english:'As the light fades, a second campus comes to life in the water.'}
];
const fullSpreads = new Set([1,5,6,11,14,17,24,29,32,35,38,43,46,51,52,55,56,61,64,65,69,74,75,78,79,82,83,84,89,90,91,94,95,96,99,100]);
const hundredTheme = {hundred:true,zh:'山谷成章',en:'A University in the Making',intro:'',introEn:''};
const plateSizes = new Map(plates.map(([id,w,h])=>[id,[w,h]]));
const book = $('#chapter-dialog');
const bookTools = $('#book-tools');
const bookIndex = $('#book-index');
const bookLang = $('#book-language');
let bookWorks=[],bookMarkers=[],bookObserver=0;
function bookTitle(i){return copy(folios[i].zh,folios[i].en)}
function markFolio(){
 bookObserver=0;
 if(!book.open||!book.classList.contains('book'))return;
 let current=0;
 bookMarkers.forEach((marker,i)=>{if(marker.getBoundingClientRect().top<=window.innerHeight*.4)current=i});
 for(const [i,b] of [...bookIndex.children].entries())b.setAttribute('aria-current',String(i===current));
}
function gotoFolio(i,animate=true){
 const h=bookMarkers[i]; if(!h)return;
 const target=i===0?0:book.scrollTop+h.getBoundingClientRect().top-$('.chapter-bar').offsetHeight-24;
 book.scrollTo({top:target,behavior:animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'instant'});
}
book.addEventListener('scroll',()=>{if(!bookObserver&&book.classList.contains('book'))bookObserver=requestAnimationFrame(markFolio)},{passive:true});
function prepareBook(){
 $('#chapter-kicker').textContent=copy('李老师的十二年摄影手记  /  百幅精选','A PHOTOGRAPHIC JOURNAL BY MR LI  /  100 PHOTOGRAPHS');
 bookLang.textContent=english?'中':'EN';bookLang.setAttribute('aria-label',english?'切换中文':'Switch to English');
 bookIndex.replaceChildren();bookMarkers=[];
 folios.forEach((f,i)=>{
    const btn=document.createElement('button');btn.type='button';btn.setAttribute('aria-label',bookTitle(i));
    btn.textContent=String(i+1).padStart(2,'0');const label=document.createElement('span');label.textContent=bookTitle(i);btn.append(label);
    btn.addEventListener('click',()=>gotoFolio(i));bookIndex.append(btn)
 });
}
function printBook(container,works){
 const cards=[...container.children];let k=0;
 folios.forEach((f,i)=>{
  const h=document.createElement('div');h.className='book-heading';
  const line=document.createElement('h3'),detail=document.createElement('p'),num=document.createElement('small');
  num.textContent=String(i+1).padStart(2,'0');line.append(num,bookTitle(i));detail.textContent=copy(f.note,f.english);
  h.append(line,detail);container.append(h);bookMarkers.push(h);
  const end=folios[i+1]?folios[i+1].at-1:works.length;
  while(k<end){
   const solo=fullSpreads.has(k+1)||k+1===end||fullSpreads.has(k+2);
   const row=document.createElement('div');row.className='book-prints'+(solo?' single':'');
   for(let n=0;n<(solo?1:2);n++,k++){
    const p=works[k],b=cards[k];b.style.setProperty('--ratio',p.width/p.height);
    b.querySelector('.chapter-caption span').dataset.no=String(k+1).padStart(3,'0');
    if(k===0)b.querySelector('img').fetchPriority='high';
    row.append(b);
   }
   container.append(row);
  }
 });
}
function enterBook(){
 if(!bookWorks.length||book.open)return;
 openTheme(hundredTheme,bookWorks);
}
function handleBookLink(){
 if(location.hash==='#hundred')enterBook();
 else if(book.open&&book.classList.contains('book')){if(viewer.open)viewer.close();book.close()}
}
window.addEventListener('hashchange',handleBookLink);
book.addEventListener('close',()=>{
 if(book.classList.contains('book')&&location.hash==='#hundred')history.replaceState(history.state,'',location.pathname+location.search);
 book.classList.remove('book');bookTools.hidden=true;bookMarkers=[];
});
bookLang.addEventListener('click',()=>{
 const item=[...book.querySelectorAll('.chapter-image')].find(b=>b.getBoundingClientRect().bottom>innerHeight*.35);
 const order=bookWorks.findIndex(p=>item?.querySelector('img')?.src.includes(p.id));
 const top=item?.getBoundingClientRect().top;
 english=!english;language();openTheme(hundredTheme,bookWorks);
 if(order>=0){const el=book.querySelectorAll('.chapter-image')[order];book.scrollTop+=el.getBoundingClientRect().top-top}
 bookLang.focus({preventScroll:true});markFolio();
});


const assetVersion=id=>plateSizes.has(id)?'?v=hundred1':assetVersions[id]?`?v=${assetVersions[id]}`:'';
const languageKey='cuhksz-exhibition-language';
function initialEnglish(){const q=new URLSearchParams(location.search).get('lang');if(q==='en'||q==='zh')return q==='en';try{return localStorage.getItem(languageKey)==='en'}catch{return false}}
function rememberLanguage(isEnglish){const value=isEnglish?'en':'zh';try{localStorage.setItem(languageKey,value)}catch{}try{const u=new URL(location.href);if(u.searchParams.has('lang')){u.searchParams.set('lang',value);history.replaceState(history.state,'',u)}}catch{}}
function setLanguageLinks(isEnglish){document.querySelectorAll('a[data-language-link]').forEach(a=>{const u=new URL(a.getAttribute('href'),location.href);u.searchParams.set('lang',isEnglish?'en':'zh');a.href=u.href})}
let data=[],filtered=[],viewing=[],shown=0,start=0,position=0,english=initialEnglish(),lastFocus=null;const batch=48;let pageInputDirty=false;
const copy=(zh,en)=>english?en:zh;
document.addEventListener('exhibition:open-work',e=>{const works=Array.isArray(e.detail?.ids)?e.detail.ids.map(id=>data.find(p=>p.id===id)).filter(Boolean):data;const i=works.findIndex(p=>p.id===e.detail?.id);if(i<0||viewer.open)return;lastFocus=document.activeElement;viewing=works;showPhoto(i);viewer.showModal();document.body.style.overflow='hidden'});
let archiveLoadFailed=false;
function showArchiveError(){const status=$('#status');status.replaceChildren();const message=document.createElement('span');message.textContent=location.protocol==='file:'?copy('作品清单暂时无法加载，请通过本地网页服务器打开。','The archive could not be loaded. Open the site using a local web server.'):copy('作品清单暂时无法加载，请检查网络后重试。','The archive could not be loaded. Check your connection and try again.');const retry=document.createElement('button');retry.type='button';retry.className='archive-retry';retry.textContent=copy('重新加载','Reload');retry.addEventListener('click',()=>location.reload());status.append(message,document.createTextNode(' '),retry)}
const shortIds=new Map();
function buildShortIds(items){shortIds.clear();const all=items.map(p=>p.id);for(const id of all){let n=8;while(n<id.length&&all.some(other=>other!==id&&other.startsWith(id.slice(0,n))))n++;shortIds.set(id,id.slice(0,n).toUpperCase())}}
function language(){rememberLanguage(english);setLanguageLinks(english);document.documentElement.lang=english?'en':'zh-CN';document.querySelectorAll('[data-aria-zh]').forEach(e=>e.setAttribute('aria-label',e.dataset[english?'ariaEn':'ariaZh']));const pauseButton=$('#pause');if(pauseButton)pauseButton.setAttribute('aria-label',pauseButton.textContent==='▶'?copy('播放轮播','Play slideshow'):copy('暂停轮播','Pause slideshow'));document.querySelectorAll('[data-zh]').forEach(e=>{const t=e.dataset[english?'en':'zh'];if(t.includes('<br>'))e.innerHTML=t;else e.textContent=t});$('#language').textContent=english?'中':'EN';$('#language').setAttribute('aria-label',english?'切换中文':'Switch to English');query.placeholder=copy('名称或编号','Title or ID');year.options[0].textContent=copy('全部年份','All years');const unknown=[...year.options].find(o=>o.value==='unknown');if(unknown)unknown.textContent=copy('年份待核实','Year unverified');if(data.length){
  // Keep the loaded range, focused card and reading position while translating.
  const savedStart=start,savedShown=shown,savedY=window.scrollY;
  const oldCards=[...grid.querySelectorAll('.card')];
  const anchorIndex=oldCards.findIndex(c=>{const r=c.getBoundingClientRect();return r.bottom>0 && r.top<window.innerHeight});
  const anchorTop=anchorIndex<0?null:oldCards[anchorIndex].getBoundingClientRect().top;
  const focusIndex=oldCards.indexOf(lastFocus);
  filter();
  if(savedStart){start=savedStart;shown=savedStart;grid.replaceChildren();renderMore()}
  while(shown<Math.min(savedShown,filtered.length))renderMore();
  const newCards=[...grid.querySelectorAll('.card')];
  if(focusIndex>=0)lastFocus=newCards[focusIndex]||null;
  if(anchorTop!==null && newCards[anchorIndex]){
    const delta=newCards[anchorIndex].getBoundingClientRect().top-anchorTop;
    if(Math.abs(delta)>0.5)window.scrollBy({top:delta,behavior:'instant'});
  }else window.scrollTo({top:savedY,behavior:'instant'});
  buildThemes()
}if(archiveLoadFailed)showArchiveError();if(viewer.open)showPhoto(position)}
// A sentinel after the grid progressively extends the current filtered set.
// Disconnect before appending so one observation cannot queue overlapping loads.
const sentinel=$('#archive-sentinel');
const autoAvailable='IntersectionObserver' in window;
let archiveObserver=null, observeFrame=0;
function scheduleArchiveObservation(){
  if(!archiveObserver)return;
  archiveObserver.disconnect();
  cancelAnimationFrame(observeFrame);
  if(shown>=filtered.length)return;
  observeFrame=requestAnimationFrame(()=>archiveObserver.observe(sentinel));
}
if(autoAvailable){
  archiveObserver=new IntersectionObserver(entries=>{
    if(!entries.some(entry=>entry.isIntersecting)||shown>=filtered.length)return;
    archiveObserver.disconnect();
    renderMore();
  },{rootMargin:'350px 0px'});
}
function currentGroup(){return Math.max(1,Math.ceil(shown/batch))}
function refreshResult(){const pages=Math.max(1,Math.ceil(filtered.length/batch)),current=currentGroup();$('#result').textContent=copy(`显示 ${filtered.length?start+1:0}–${shown} / ${filtered.length} 幅`,`Showing ${filtered.length?start+1:0}–${shown} of ${filtered.length}`);more.hidden=autoAvailable||shown>=filtered.length;scheduleArchiveObservation();$('#page-number').max=pages;if(!pageInputDirty)$('#page-number').value=current;$('#page-total').textContent=copy(`/ ${pages} 组（每组 ${batch} 幅）`,`of ${pages} ${pages===1?'group':'groups'} (${batch} per group)`);$('#page-prev').disabled=current<=1;$('#page-next').disabled=current>=pages;$('#page-go').disabled=!filtered.length;$('#page-number').disabled=!filtered.length}
function goPage(n){pageInputDirty=false;const pages=Math.max(1,Math.ceil(filtered.length/batch));n=Math.max(1,Math.min(pages,Number.isFinite(n)?Math.floor(n):1));start=(n-1)*batch;shown=start;grid.replaceChildren();$('#archive').scrollIntoView({behavior:'instant'});renderMore();}
function renderMore(){const chunk=filtered.slice(shown,shown+batch);const fragment=document.createDocumentFragment();for(const item of chunk){const button=document.createElement('button');button.className='card';button.type='button';button.setAttribute('aria-label',titleFor(item)+(item.year?' · '+item.year:''));const frame=document.createElement('div');frame.className='card-image';const img=document.createElement('img');img.loading='lazy';img.decoding='async';img.alt='';img.src=`archive/thumb/${item.id}.webp${assetVersion(item.id)}`;frame.append(img);const meta=document.createElement('div');meta.className='card-meta';const name=document.createElement('span');name.className='card-name';name.textContent=titleFor(item);const y=document.createElement('span');y.textContent=item.year||'—';meta.append(name,y);button.append(frame,meta);button.addEventListener('click',()=>{lastFocus=button;viewing=filtered;showPhoto(viewing.indexOf(item));viewer.showModal();document.body.style.overflow='hidden'});fragment.append(button)}grid.append(fragment);shown+=chunk.length;refreshResult()}
const featuredIds=["7281c682a8d488c3debb","4c3f05a5031de40dce4f","4a063a66878b5ff64cd7","ed179413f9e82153e895","87db11f19847cfd9b87e","5b917013c83203b72bbd","403f055768c3069299e3","1dd9bbeb13a271aaaaca","6afa2275fad9bca7fa8b","ce7957c3f3a899ccb939","bf6e22bc3bd38dcc55ef","1428227f3050cba89299","5ede230c66b702a0b8ea","0e1c858aff305292e822","9dae142c58e737102567","7d41049b16f8fad421b7","bf28e5d37a9a87e57bff","b0ec6b57b3e823b57879","2cd2b9bc9465055f6d41","bc865f8664de48bb705c","7f43611f300136f5e7d7","403700e52bfa030a0bec","bd067688d98b9ea44edb","93171a39b666bd80331f","4fc5b0856de85acfa41c","be9b745d2234c61a8729"];
function filter(){pageInputDirty=false;const y=year.value,raw=query.value.trim().toLocaleLowerCase(),copied=raw.match(/^(?:id\s+|no\.\s*)([a-f0-9]{8,20})/),q=copied?copied[1]:raw;filtered=data.filter(p=>(y==='all'||(y==='unknown'?!p.year:String(p.year)===y))&&(!q||p.id.toLocaleLowerCase().includes(q)||p.name.toLocaleLowerCase().includes(q)||([...(titles[p.name]||[]),...(editorialTitles[p.id]||[])]).some(t=>t.toLocaleLowerCase().includes(q))));if(y==='all'&&!q){const rank=new Map(featuredIds.map((id,i)=>[id,i]));const priority=[2019,2020,2021];const yearRank=p=>{const n=Number(p.year);if(!p.year||!Number.isFinite(n))return Infinity;const i=priority.indexOf(n);return i<0?n+3:i};filtered.sort((a,b)=>yearRank(a)-yearRank(b)||(rank.get(a.id)??9999)-(rank.get(b.id)??9999))}$('#archive-order').hidden=(y!=='all'||!!q);grid.replaceChildren();shown=0;start=0;renderMore();$('#status').textContent=filtered.length?'':copy('没有找到符合条件的作品。','No photographs match your search.')}
function showPhoto(i){if(!viewing.length)return;viewer.querySelector('.viewer-manual-copy')?.remove();position=(i+viewing.length)%viewing.length;const p=viewing[position];$('#view-panorama').hidden=p.id!=='a3d3f69c04f74c8df39d';$('#full').src=`archive/full/${p.id}.webp${assetVersion(p.id)}`;$('#full').alt=titleFor(p)+(p.year?' · '+p.year:'');$('#copy-ref').textContent=copy('复制编号与文件名','Copy ID and filename');$('#viewer-name').textContent=titleFor(p);const description=descriptions[p.id];$('#viewer-description').hidden=!description;$('#viewer-description').textContent=description?description[english?1:0]:'';$('#viewer-file').textContent=copy('文件名：','Filename: ')+p.name;$('#viewer-id').textContent='ID  '+p.id;$('#viewer-year').textContent=p.year||copy('年份待核实','Year unverified');$('#viewer-count').textContent=`${String(position+1).padStart(4,'0')} / ${String(viewing.length).padStart(4,'0')}`}
function addSlides(){
  const names=['2017.9.8港中大深圳建筑 (35 - 54).jpg','2019.12.8港中大建筑 夕阳  (143 - 167).jpg','2019.12.8港中大建筑 夕阳  (159 - 167).jpg'];
  const selections=[{id:'hero-3383',src:'previous/plates/l-3383.jpg'},...names.map(n=>data.find(x=>x.name===n)).filter(Boolean)];
  const slideSrc=p=>p.src||`archive/full/${p.id}.webp${assetVersion(p.id)}`;
  if(!selections.length)return;
  const slides=$('#slides');
  for(const [i,p] of selections.entries()){
    const s=document.createElement('div');s.className='slide'+(!i?' active':'');
    if(i===0)s.style.backgroundImage=`url("${slideSrc(p)}")`;
    slides.append(s);
  }
  let index=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,loading=false,timer;
  const loaded=new Map([[0,Promise.resolve(true)]]);
  function preload(i){
    if(loaded.has(i))return loaded.get(i);
    const promise=new Promise(resolve=>{
      const im=new Image();
      im.onload=()=>{slides.children[i].style.backgroundImage=`url("${slideSrc(selections[i])}")`;resolve(true)};
      im.onerror=()=>{loaded.delete(i);resolve(false)};
      im.src=slideSrc(selections[i]);
    });
    loaded.set(i,promise);return promise;
  }
  function scheduleNext(){clearTimeout(timer);if(!paused&&!document.hidden&&selections.length>1)timer=setTimeout(()=>preload((index+1)%selections.length),5500)}
  function syncPause(){$('#pause').textContent=paused?'▶':'Ⅱ';$('#pause').setAttribute('aria-label',paused?copy('播放轮播','Play slideshow'):copy('暂停轮播','Pause slideshow'))}
  function count(){$('#slide-count').textContent=`${String(index+1).padStart(2,'0')} / ${String(selections.length).padStart(2,'0')}`}
  syncPause();count();scheduleNext();
  $('#pause').addEventListener('click',()=>{paused=!paused;syncPause();scheduleNext()});
  document.addEventListener('visibilitychange',scheduleNext);
  if(selections.length>1)setInterval(async()=>{
    if(document.hidden||paused||loading)return;
    loading=true;const next=(index+1)%selections.length;
    const ready=await preload(next);loading=false;
    if(!ready||document.hidden||paused)return;
    slides.children[index].classList.remove('active');index=next;slides.children[index].classList.add('active');count();scheduleNext();
  },8500);
}
const descriptions = {
  "62b88e22ed8415a8375e": ["举起双手的瞬间，笑声在人群中传开。", "Hands rise and laughter moves through the crowd."],
"e605d8c66379e0cca7f2": ["夕色渐深，广场与楼宇在光影中安静下来。", "As evening deepens, the square and its buildings settle into the fading light."],
  "ca7872b1856077e69a41": ["花簇掩映着校园步道，远处有一道人影。", "Flowers frame a campus walkway, with a figure in the distance."],
  "95cd8b7f8fab5036813f": ["一簇鲜花在近处舒展，身后是书院的入口。", "A cluster of flowers opens in the foreground, with a college entrance behind it."],
  "b56bbc8911dcee6e92c9": ["暖色天空下，树影与楼群沿路展开。", "Beneath an amber sky, trees and buildings line the road."],
  "907d1a71137b60b98e2c": ["石阶穿过草坡，通向树木间的红亭。", "Stone steps cross a grassy slope toward a red pavilion among the trees."],
  "8dbdbe67d01bc2779fd9": ["树木和草地之间，远处的建筑横向展开。", "Beyond the grass, a long building appears between the trees."],
  "0578c557c24d0b68f07c": ["暖光落在建筑上，也映入平静的水面。", "Warm light touches the buildings and settles into their reflection on the water."],
  "cf0f666df22560a104b4": ["仰望枝头，红灯笼点缀在建筑与天空之间。", "Seen from below, red lanterns hang among branches against buildings and sky."],
  "67b04fe2c99ea9afedc2": ["枝叶从画面上方伸展，与楼宇共同围住一片天空。", "Branches spread across the frame, meeting the building around a patch of sky."],
  "aad69fc2b98f60a0fa27": ["树干向上延伸，细密的枝叶铺开在蓝天之下。", "A trunk rises toward a canopy of fine branches and leaves against the blue sky."],
  "0624924ec0f94f009391": ["圆形门洞框住远处的树木与楼宇。", "A circular opening frames trees and a building beyond."],
  "a71c1942860c90fd3fc5": ["圆阔的叶片浮在水面，边缘承接着光。", "Broad round leaves float on the water, their rims catching the light."],
  "d32bc0393a42152fee43": ["小舟停在荷叶之间，水面映出周围的绿意。", "A small boat rests among lotus leaves, surrounded by green reflections."],
  "598c4002fba21d39e96c": ["一叶小舟被层层荷叶围绕，静静停在水中。", "A small boat sits quietly in the water, enclosed by layers of leaves."],
  "eda8cd770fb7ce8e21a5": ["粉色花瓣半展，露出中央的莲蓬。", "Pale pink petals open around the seedpod at the heart of the flower."],
  "f96a18aa544f2c94ad5d": ["一片大叶卧在暗色水面，小叶环绕四周。", "A broad leaf rests on dark water, encircled by smaller leaves."],
  "0abe69c423fa35c41c1f": ["紫色花瓣围住明亮的花心，一只昆虫停在其中。", "An insect rests in the luminous centre of a purple flower."],
  "5a3c55ddf825aaf21230": ["白色花瓣环绕着浅绿的莲蓬，细节近在眼前。", "White petals surround a pale green seedpod in close view."],
  "c9d57589a2f5a420bb4f": ["一枝莲蓬立在柔和的绿色背景前。", "A single lotus seedpod stands against a soft green background."],
  "b8c838ec55bee62c9fc2": ["深浅相间的窗与竖向构件，构成建筑的节奏。", "Windows and vertical elements give the facade its measured rhythm."],
  "ad61d8ec69dad26fcea9": ["从高处望去，校园建筑与远方的城市、山影相接。", "Seen from above, campus buildings meet the distant city and hills."],
  "99f7439a8cdf0c64eab2": ["俯瞰水面，小舟与散落的叶片形成宁静的图案。", "Seen from above, a small boat and scattered leaves form a quiet pattern on the water."],
  "c9ec8c2fded9e0effc2e": ["俯视水岸，荷叶沿着岸线向水中展开。", "From above, leaves spread across the water along the curved edge of the pond."],
  "6d3c8d3c59b5c5dd761f": ["俯瞰两株树木，它们与周围的线条构成方正的画面。", "From above, two trees sit within the clean lines of the surrounding architecture."],
  "5c9d1fe899ac2292042f": ["俯瞰绿地与树冠，建筑线条斜向穿过画面。", "From above, greenery and tree canopies meet the diagonal lines of the building."],
  "46ea8ec3e28e9564da24": ["近处的叶脉清晰可见，背景渐渐融入柔和的绿。", "The veins of a leaf come into focus as the background softens into green."],
  "b102e3743800b241095d": ["两人各自在跑步机上奔跑，侧光落在脸上。", "Two people run side by side on treadmills, side light falling across their faces."],
  "f16a5020803c4460ef63": ["玻璃立面与浅色墙体围出一片空地，远处停着一辆货车。", "A glass facade and pale wall frame an open space, with a truck parked in the distance."],
  "ff059d1fed2823bf29b6": ["建筑模型中的楼宇、道路与绿地，勾勒出校园的轮廓。", "Buildings, roads and green spaces in a scale model trace the outline of a campus."],
  "99f008278a0883d44ec4": ["楼宇沿着开阔的步道延伸，灯光在暮色中渐次亮起。", "Buildings line an open walkway as lights begin to glow in the gathering dusk."],
  "d59b087119e947433324": ["从高处望去，楼群渐渐亮起，山影与城市铺向远方。", "Seen from above, the buildings begin to glow beneath the hills and distant city."],
  "6f41a0cd4d5ae213f956": ["书架之前，几个人围坐在桌旁，各自伏案。", "In front of the bookshelves, people sit at tables, absorbed in their own work."],
  "ee2566a91ac3e31f193f": ["高高的书墙与白色楼梯交错，书籍填满整面墙。", "A white staircase crosses a towering wall of books."],
  "fa5722ed001a4f0cec86": ["一双脚立在暖色光线里，影子沿地面伸展。", "Feet pause in warm light, their shadows stretching across the floor."],
  "b77cb1a63cdf62030852": ["长桌旁几个人低头专注，窗光照亮安静的室内。", "At a long table, people work quietly in the light from the windows."],
  "7d41049b16f8fad421b7": ["楼宇、云与晚霞落进水面，一道步行的人影经过。", "Buildings and evening clouds are reflected in the water as a figure walks past."],
  "a6480b8bb768ab670b66": ["暮色包围楼宇，窗内灯光与路灯逐渐显现。", "Dusk settles around the buildings as windows and streetlights begin to glow."],
  "4dc9c4b766680cddc472": ["阳光从楼旁低低照来，树影落在建筑与地面。", "Low sunlight reaches past the buildings, casting shadows across the ground."],
  "30602c76b0261ca33562": ["细长的立面与开阔广场相对，云在建筑上方舒展。", "A long facade faces an open square beneath a broad sweep of clouds."],
  "3bc0b0e25f49e7e04d24": ["俯视广场，成列的红灯笼与树影沿步道展开。", "Seen from above, red lanterns and long tree shadows line the plaza."],
  "057188582b56cd2d0787": ["一支莲蓬立在前景，旁边的花蕾尚未开放。", "A lotus seedpod stands in the foreground beside an unopened bud."],
  "779ad9f665505e0b4aab": ["暗绿的荷叶之间，水面上的叶缘泛起暖光。", "Among dark green leaves, the edges of water lilies catch warm light."],
  "a7ad2cdd0cba7241bac1": ["栏杆沿路弯向远方，高楼与树木立在蓝天下。", "A railing follows the curve of the road towards trees and buildings under a blue sky."],
  "fb221223d28f83a15557": ["树枝掩映建筑立面，墙上的字与竖直线条相映。", "Branches partly veil the facade, where lettering meets a pattern of vertical lines."],
  "0c5f095b4ec2ddbc8ea9": ["浅色建筑围出庭院，窗格沿墙面整齐排列。", "Pale buildings enclose a courtyard, their windows arranged in even rows."],
  "e0d410df390b66310523": ["从高处望去，楼群与林木相间，城市延伸到天际。", "From above, buildings and trees give way to a city stretching towards the horizon."],
  "98f52e2308b051502bab": ["一片积水停在荷叶上，叶脉在水下隐约可见。", "A pool of water rests on a lotus leaf, its veins faintly visible beneath."],
  "54913c2e94b93a605904": ["从高处俯看，一道人影站在建筑与树木之间。", "Looking down, a figure stands between a building and the trees."],
  "84fc761fa65b7082e292": ["深色背景中，一滴水停在花瓣的纹理上。", "Against a dark background, a drop of water rests on the texture of a petal."],
  "8ed663ecf1c13cccba28": ["树林、建筑与远处的城市依次展开，塔吊横在其间。", "Woodland and buildings give way to the city, with cranes among them."],
  "cd14d0a3751c3a905114": ["粉色荷花从一片柔和的蓝绿中升起。", "A pink lotus rises against a soft blue-green background."],
  "e969b82e7b070d2ec1c7": ["建筑斜向伸出画面，树梢与白云从屋檐边缘显现。", "Tree branches and white clouds appear above the diagonal edge of a building."],
  "55802592edc04c4fdee4": ["一辆巴士驶过路口，行人分散在道路两侧。", "A bus passes through a junction as pedestrians move along either side."],
  "d84438e0c1f71bc6841d": ["路旁树木向远处延伸，枝叶的影子落在路面。", "Trees line the road, casting dappled shadows across the pavement."],
  "b4e361c038ef82234ea2": ["浅色楼宇围合空间，前景映出倒置的窗与天空。", "Pale buildings surround the courtyard; windows and sky appear inverted in the foreground."],
  "6ea4b1bac17c94fd26bb": ["绿叶与暖色构件虚化在前景，远处的楼宇清晰可见。", "Soft green leaves and a warm-toned frame give way to a building in the distance."],
  "9f9b0512fbff407e2674": ["细枝上缀满红色果实，窗格在后方勾出线条。", "Red berries cluster on fine branches against the lines of a window."],
  "282effcbe886a0843ec6": ["水面与步道平行伸向远处，楼宇与绿地分列两侧。", "Water and walkway lead into the distance between buildings and green space."],
  "2f4496a3edc40efd2fd5": ["藤蔓从白色墙面延伸，穿过一排排深色百叶。", "Vines spread across a pale wall and its rows of dark louvers."],
  "c6cfa8783fdd2b684715": ["深色竖线与浅蓝色玻璃在建筑一角相接。", "Dark vertical fins meet pale blue glass at the edge of a building."],
  "a2bc44803b3a39dda983": ["楼宇围出一片绿色庭院，远处城市与云层在天际相接。", "Buildings frame a green courtyard, with the city and clouds beyond."],
  "449ba664d69208df1e21": ["红色跑道的白线弯向远方，楼宇立在另一端。", "White lines sweep across the red track towards buildings beyond."],
  "6d2701c663162bce6238": ["红色跑道环绕绿地，山林与城市在远处铺开。", "A red track encircles the field, with wooded hills and the city beyond."],
  "dae40ca633f23220be85": ["从高处望去，楼宇与林木交错，远山隐在云下。", "From above, buildings and trees mingle beneath distant, cloud-covered hills."],
  "2e77a2e7a936607698f7": ["两个人并肩穿过开阔的地面，远处的建筑轮廓层叠。", "Two figures walk side by side across an open space, buildings rising beyond."],
  "f3e97d5f22c3b5b2d866": ["一道斜光切过墙面，明亮与阴影在建筑内部交会。", "A wedge of light cuts across a wall where brightness meets shadow."],
  "3aa181fc27fccfc84d10": ["亭子坐落在树与草地之间，远处两道人影走过。", "A pavilion sits among trees and grass as two figures pass in the distance."],
  "41871fedee9d5b83b005": ["两人从水边走过，身后的水面与树影柔和地展开。", "Two people pass beside the water, with reflections and trees behind them."],
  "a41832a1b9d1263c2f00": ["旗帜在深蓝色天空下展开，路灯亮起暖色的光。", "Flags stand against the deep blue sky as the lamps glow warm."],
  "3d2938cb098a072ce246": ["绿色莲蓬从暗色背景中显现，圆孔排列在中央。", "A green lotus seedpod emerges from the dark, its openings arranged across the centre."],
  "b15aa3d34e454b7863fe": ["深色花瓣围绕金色花心，一只昆虫停在其中。", "Dark petals surround a golden centre, where an insect has alighted."],
  "2fd816cbba91c045006a": ["白色阳台的曲线向上重复，玻璃与阴影交织其间。", "White balcony curves repeat upwards, interwoven with glass and shadow."],
  "71a8bd7684ed1a0fa613": ["阳光落在石阶上，栏杆的影子沿着台阶延伸。", "Sunlight falls across the steps; the railings cast long, angular shadows."],
  "09924dcd93eaa4bdfa10": ["红色的果实聚在枝叶之间，点亮一片绿色。", "Clusters of red fruit brighten the green foliage."],
  "e93c4dc29d5377ffc5a4": ["透过竖直的木色构件，草地与远处的建筑层层展开。", "Beyond vertical wooden slats, a lawn opens towards the buildings."],
  "db1872b326b3da3f6126": ["木质阶面与草坪相间，斜线在画面中依次展开。", "Wooden steps alternate with strips of grass, forming a diagonal rhythm."],
  "9d4af27e21b1d080ef05": ["橙色蝴蝶停在细茎上，紫色花朵散落在周围。", "An orange butterfly rests on a slender stem above purple flowers."],
  "e034f617a066b5596eea": ["波纹轻轻晃动，水面上的亮点被拉成长短不一的光。", "Ripples stretch small points of light across the water."],
  "51f848fad8cbd1d3747f": ["一道人影沿水边走过，建筑的暖光与身影映在水面。", "A figure walks beside the water, reflected among the warm lights of the building."],
  "5507a073b4c8e934bd76": ["一片荷叶从暗处显现，中央的一块浅色纹理格外醒目。", "A lotus leaf emerges from the dark, its pale centre catching the eye."],
  "53035dffb82ecd624b01": ["深绿的叶面上，一滴水映出细小的光。", "A drop of water catches a glimmer of light on a dark green leaf."],
  "74228d3222719bde38ba": ["大大小小的水珠停在叶面上，叶脉隐约可见。", "Water droplets rest on a leaf, its veins just visible beneath them."],
  "72bf61ea816e75125cca": ["书架铺满背景，几个人坐在桌旁，各自专注。", "Bookshelves fill the background as people sit at tables, each absorbed in their own work."],
  "26c2f63efb1b4831aa27": ["层叠的楼檐从树叶间伸出，明暗沿着建筑边缘交替。", "Balconies emerge through the leaves, their edges alternating between light and shade."],
  "917db9da7519d84ca9e1": ["白色跑道线在红色地面上弯向画外。", "White lane markings curve across the red track and out of frame."],
  "d991f44c3258368b2700": ["一人在红色跑道上前行，绿色草坪铺在画面另一侧。", "A lone figure moves along the red track beside a stretch of green."],
  "cd3c87f193f70b71de53": ["红色花枝伸向天空，楼宇在绿叶后若隐若现。", "Red blossoms reach into the sky, with a building partly visible beyond the leaves."],
  "5ab543a840453d5cc986": ["黄色墙面与深色窗框交替，一扇窗向外打开。", "Yellow walls alternate with dark window frames; one window stands open."],
  "48c2ae6f37cdb33540a5": ["一朵粉荷立在水面前，背景中光斑与叶影交织。", "A pink lotus rises above the water, against a shimmer of light and leaves."],
  "cf219f3e7a6fb70a08d2": ["亮起的窗与弧形楼体倒映在深色水面。", "Lit windows and a curved façade are reflected in dark water."],
  "f46e56f259b2be5feba1": ["一尾橙色的鱼隐在水中，水面映着云影。", "An orange fish appears beneath a reflection of clouds."],
  "e9df9d62fd1af0869547": ["金色墙面与蓝天并列，白云从画面一侧升起。", "A golden wall meets blue sky and a bank of white clouds."],
  "3462307028f7346b2ff2": ["排列的竖向构件伸向天空，与白云形成轻重对照。", "Vertical architectural fins rise into a sky of white clouds."],
  "aeff93f4a8299f93e5c5": ["建筑投下的长影在地面交汇，光把线条分开。", "Long shadows meet across the paving, dividing the light into geometric shapes."],
  "1a63502313d6ab97c050": ["栏杆的影子落在墙面，建筑围出一角天空。", "A railing casts its shadow across a wall beneath an open sky."],
  "f2c18a93a286f7f8e3eb": ["黄墙与深色建筑构件之间，是蓝天与白云。", "Blue sky and white clouds appear between a yellow wall and a dark architectural form."],

  "4328b0b50f2e9ae7c068": ["暖灯沿校园中轴伸向远方，夜色中可见楼宇、山影与城市。", "Warm lights trace the campus axis towards a city and wooded hills at night."],
  "1d2e4b9b195e67b5ae88": ["行人与骑行者穿过被阳光照亮的路口，长影延伸在路面上。", "Pedestrians and cyclists cross a sunlit junction, their long shadows stretching across the road."],
  "a2d14121e2cfaa38927f": ["林地之间，已有的建筑与仍在施工的土地相邻。", "Existing buildings stand beside construction ground amid the surrounding woodland."],
  "8d6ce5da062060efd5cd": ["山林边，一片施工场地沿着坡地铺开。", "A construction site stretches along the edge of wooded hills."],
  "2c7a03d2ae5af2f989d9": ["白色楼群一侧，施工场地仍然开阔，远处是城市与山。", "White buildings border the open construction ground, with city blocks and hills beyond."],
  "6ea6918c7469029c3618": ["高处望去，山、水和楼宇在柔和的光线里层层展开。", "From above, hills, water and buildings recede into soft light."],
  "e778a5d8649a69a1cf40": ["林木间的楼宇向远处城市延展，光落在屋顶与山坡。", "Buildings among the trees lead the eye towards the city, as light falls on rooftops and hillsides."],
  "a3d3f69c04f74c8df39d": ["全景视角中，山林与楼宇向两侧延伸。", "A panoramic view opens across woodland and buildings."],
  "86bbe5c114efa09db1cb": ["一朵粉荷立在深色水面上，周围的荷叶接住暖光。", "A pink lotus rises above dark water, surrounded by leaves catching the warm light."],
  "13676da09eef33df877e": ["粉色花瓣在暗绿背景前舒展，光透过边缘。", "Pink petals open against a dark green background, light passing through their edges."],
  "b9adf9929d466d9bbb9a": ["一枝枯茎弯向画面一侧，背景归于柔和的蓝灰。", "A withered stem bends against a soft blue-grey background."],
  "41a4dc26ce9cb29b79ab": ["不同明暗的叶片与水中倒影交错，光在水面轻轻闪动。", "Leaves and their reflections interlace across the water, catching fragments of light."],
  "a6cb1a394ce9d5a9543b": ["一朵浅色花影悬在灰绿水面，轮廓轻柔。", "The pale image of a flower rests softly on grey-green water."],
  "5bc01567e2c9136e96bc": ["一片圆叶与水中倒影相对，暖色光斑落在一旁。", "A round leaf meets its reflection beside a patch of warm light."],
  "119cd053f52a84a3ee15": ["灰色建筑之间，明亮的黄色入口在暗部中显现。", "A bright yellow entrance emerges from the shadow of a grey façade."],
  "bb1c45ee3f4d6d14ecd0": ["红白相间的建筑倒映在水面，细微涟漪使线条轻轻摇动。", "A red-and-white building shimmers in the water, its lines softened by ripples."],
  "8c8976c96d6b12c58efa": ["树冠、楼宇与云层相叠，木质栏栅划过画面前方。", "Trees, a building and clouds overlap above a screen of wooden slats."],
  "8a520c6c2c44bc8df747": ["荷叶铺满水面，白墙与树影安静地立在其后。", "Lotus leaves cover the water beneath a white wall and the shade of trees."],
  "71e86bc2f6a5a221f806": ["几尾鱼的色彩在水下显现，荷叶漂在画面边缘。", "The colours of fish appear beneath the water, beside floating leaves."],
  "5c07b13c892f2d6757b2": ["花瓶、木桌与金色墙面，在斜照的光影中形成安静一隅。", "A vase of flowers, a wooden table and a golden wall meet in slanting light."],

  "bd6802f50329c7f724bb": ["廊架横贯楼宇之间，行人从校园空间中走过。", "A walkway spans the buildings as people pass through the campus."],
 "0aab7618a6af856b4bc7": ["阳光从拱顶边缘透出，远处楼宇映在玻璃栏杆之后。", "Sunlight breaks over the arch, with distant buildings beyond the glass railings."],
 "c1b84b99f8ac2959989f": ["暗处，几道暖色光影斜斜落下。", "Slanting bars of warm light emerge from the dark."],
 "00e32866c45489bd4281": ["行人和骑行者穿过路口，光把影子拉得很长。", "Pedestrians and cyclists cross the road, their shadows stretched by the light."],
 "61ce08c94f3820b5c663": ["俯视画面里，楼宇与塔吊环绕着尚未完工的道路。", "From above, buildings and cranes surround roads still under construction."],
 "c374697b9a12fe7d1ae5": ["顶部平行线与广场灯柱在夜色中相互呼应。", "Parallel lines overhead echo the lamps across the square at night."],
 "993de8b5fa6c712e9216": ["蓝色夜空下，暖光透过楼宇的立面。", "Warm light shines through a building beneath the deep blue night sky."],
 "6bd2c7b6d6d94394449c": ["水面与树林围绕着建筑群和仍在施工的空地。", "Water and trees surround buildings and ground still under construction."],
 "a2ea091284c3920f4ebd": ["白色楼层与楼梯相互交叠，一道人影走在远处。", "White balconies and stairways overlap, with a figure in the distance."],
 "354045635b71f8e4d516": ["书架沿着不同楼层延展，楼梯通往明亮的上方。", "Shelves run along the upper levels as a staircase rises into the light."],
 "dfb9fd75fecf7a184904": ["滑板与身影同时跃起，背景里的建筑静静展开。", "A skateboarder rises into the air against a backdrop of buildings."],
 "2cd2b9bc9465055f6d41": ["仰望的视角里，暖色横梁伸向蓝天。", "Seen from below, warm-toned beams reach into a blue sky."],
 "bf28e5d37a9a87e57bff": ["小舟与倒影停在荷叶之间，水面映出一片青绿。", "A small covered boat and its reflection sit among lily leaves in green water."],
 "260e58f4956d2bb30d8a": ["圆日悬在山的轮廓上方，远近建筑沉入暗部。", "The sun hangs over the hills as buildings recede into shadow."],
 "b7c15e1342678fb5d31e": ["墙面与金黄色的树影倒映水中，荷叶漂在其间。", "A patterned wall and golden trees are reflected among leaves on the pond."],
 "4fc5b0856de85acfa41c": ["莲蓬高出叶面，残留的花蕊垂在茎旁。", "Seed heads rise above the leaves, with spent petals and stamens below."],
 "d446577fb2b8d2230873": ["圆形门洞框住庭园、步道和远处的楼宇。", "A circular gateway frames a garden path and buildings beyond."],
 "d0057404437d1d9f7079": ["两位跑者沿跑道向前，山色在身后退远。", "Two runners move along the track, with wooded hills behind them."],
 "93f4be3a7c35af2bb5ad": ["光从竖直格栅后透出，明暗在立面上交替。", "Light passes through vertical slats, alternating with shadow across the facade."],
 "cad39fa6e49aaf7ddb71": ["一枝粉色花苞在柔和的背景前悄然展开。", "A pink lotus bud opens against a softly blurred background."],
 "05c5348f8015131ee794": ["浅色栏杆投下整齐的斜影，光与线条彼此交织。", "Pale railings cast diagonal shadows in a quiet rhythm of light and line."],
 "a89dd735732ca2d3ab75": ["光照亮粉色花瓣，花朵从深绿的背景中浮现。", "Light catches pink petals against a deep green background."],
 "57ee8f35cb26c39d225d": ["低角度的光掠过荷叶，水面闪出细碎的亮点。", "Low light brushes the lotus leaves and scatters across the water."],
 "3942f8c49e85379b5868": ["水中的金色倒影被荷叶与细茎轻轻分开。", "Leaves and slender stems break the golden reflection on the water."],
 "8a92494a95c64bdd015c": ["成熟的莲蓬立在绿叶之前，种子清晰可见。", "A mature seed head stands before a soft green leaf, its seeds visible."],
 "363c397b41bc21a05f31": ["光线斜落桌面，空椅留下清晰的轮廓。", "Light falls across a table, outlining the empty chairs."],
 "dd80bfd34593628ee3f2": ["晚霞落在长廊尽头，灯光与建筑倒映在水面。", "Evening clouds gather above the passage, while windows and lights reflect in the water."],
 "23ec071e9a966a786ad6": ["弧形建筑立在水畔，天边的金色落入倒影。", "A curved building stands by the water, catching the last gold of the sky in reflection."],
 "126b8df167eb4cfd329d": ["近处叶色明亮，桥与楼宇在身后展开。", "Bright leaves in the foreground frame the bridge and buildings beyond."],
 "7b1007323fdcefcd2bb2": ["树上灯光初亮，远处的云仍带着暮色。", "Lights glow in the tree while clouds hold the colours of dusk."],
 "198a68d4eabe5a52dae0": ["粉紫色的云停在亮窗上方，行人沿灯光走过。", "Pink clouds hang above lit windows as figures move along the path."],
 "0e1c858aff305292e822": ["枝叶与楼宇在仰望的视角里交会。", "Branches and a building meet in an upward view."],
 "fcd5c6ca30a1c783bfbd": ["树叶在前，楼宇围出庭院，月亮悬在天际。", "Leaves frame a courtyard between buildings; the moon hangs above."],
 "adeb54639b58d36783cc": ["天色转暗，窗灯与庭院里的人影渐渐显现。", "As the sky darkens, lit windows and figures emerge in the courtyard."],
 "c50875db69d131c70526": ["月亮悬在楼间，窗灯照亮夜色中的庭院。", "The moon hangs between buildings, above a courtyard lit by windows."],
 "edd257fcb61511bf6cb1": ["灯光沿檐柱延伸，行人在夜色中穿过廊下。", "Light follows the columns as figures move through the passage at night."],
 "9bb7de9431aaa570fc41": ["树的影子落在浅色墙面，连廊穿过楼宇之间。", "Tree shadows fall across a pale wall beside the connecting walkways."],
 "55026d158169c7c85459": ["日光斜照柱廊，庭院里立着小鹿装饰。", "Low sunlight reaches the colonnade and deer ornaments in the courtyard."],
 "6883acabf51bd6f2cd34": ["斜阳停在楼的一面，窗格与阴影次第展开。", "Low sunlight meets one face of the building, tracing its windows and shadows."],
 "8cfdd73e690b0a1f2c24": ["红灯笼沿道路两侧展开，暖光与蓝色暮空相映。", "Red lanterns line the path, glowing beneath a blue evening sky."],
"4d655132dd0159aa5bfe": ["几个人围坐在桌边，一人站在一旁交谈。", "A group gathers around a table while another person stands nearby."],
"9425a6d34bc80fae7925": ["从弧形栏杆旁俯望，桌椅和电脑铺展在下方。", "Desks, chairs and computers seen from beside a curved railing."],
"3e15aacea26cecd46eef": ["夜色中，灯光照亮墙上的中英文校名。", "At night, light falls across the university name on a wall."],
"af504956445b9f28bd1e": ["三个人面对面交谈，手势让对话有了形状。", "Three people face one another in conversation, their gestures caught in a moment."],
"cff25c0845d4a88735fe": ["几个人围在桌旁，神情各异。", "A group sits around a table, each face caught in a different expression."],
"72d19e28be7225bdfcfe": ["水花跃起，石与树木环绕水面。", "A fountain rises between stones and trees."],
"75835ad222e68ff857cf": ["树影横过庭院，柱廊沿建筑伸展。", "Tree shade crosses the courtyard in front of a colonnade."],
"bfbb42f5bde435acbd88": ["弧形楼层向上延伸，地球仪立在书架前。", "Curved balconies rise above a globe standing before the bookshelves."],
"2fa8f075616beb980fc9": ["几个人围坐桌旁，电脑和书本散布其间。", "People sit around a table among computers and books."],
"b1e1db8f75d22e0fd29f": ["报刊架前，一人展开报纸阅读。", "A person reads an open newspaper beside the periodical shelves."],
"a48468deb9b66f5c13e7": ["彩色座椅间，有人读报，有人面对电脑。", "Among colourful chairs, one person reads a newspaper while another uses a computer."],
"ffa87ac02ee6966c1b3b": ["窗边的座椅上，人们各自阅读或使用电脑。", "By the windows, people read or use their computers."],
"ed600dbe689613437399": ["三个人并肩站立，笑意各不相同。", "Three people stand side by side, each with a different smile."]
};
const titles={
  "2021.3.13港中大上园建筑 (105 - 162).jpg": ["花开在路旁", "Flowers Along the Way"],
  "2021.3.13港中大上园建筑 (133 - 162).jpg": ["花与门", "Flowers at the Gate"],
  "2021.3.13港中大上园建筑 (138 - 162).jpg": ["天色渐暖", "Under an Amber Sky"],
  "2021.3.13港中大上园建筑 (145 - 162).jpg": ["亭前石阶", "Steps to the Pavilion"],
  "2021.3.13港中大上园建筑 (156 - 162).jpg": ["树间望楼", "Buildings Through the Trees"],
  "2021.3.13港中大上园建筑 (162 - 162).jpg": ["水面留光", "Light Held in Water"],
  "2021.3.13港中大上园建筑 (35 - 162).jpg": ["枝头一点红", "Red Among the Branches"],
  "2021.3.13港中大上园建筑 (41 - 162).jpg": ["树冠与楼", "Canopy and Facade"],
  "2021.3.13港中大上园建筑 (43 - 162).jpg": ["仰见树梢", "Looking Up Through Leaves"],
  "2021.3.13港中大上园建筑 (99 - 162).jpg": ["圆门之外", "Beyond the Circle"],
  "2021.7.11 上午 港中大荷花 (182 - 196).jpg": ["浮叶有光", "Light on Floating Leaves"],
  "2021.7.11 上午 港中大荷花 (189 - 196).jpg": ["荷间小舟", "A Boat Among the Leaves"],
  "2021.7.11 上午 港中大荷花 (193 - 196).jpg": ["舟在荷塘", "A Boat in the Pond"],
  "2021.7.11 上午 港中大荷花 (23 - 196).jpg": ["花心初露", "At the Heart of the Flower"],
  "2021.7.11 上午 港中大荷花 (27 - 196).jpg": ["水上的圆", "Circles on the Water"],
  "2021.7.11 上午 港中大荷花 (85 - 196).jpg": ["花心来客", "A Visitor at the Heart of a Flower"],
  "2021.7.11 上午 港中大荷花 (90 - 196).jpg": ["白花与莲蓬", "White Petals, Green Seedpod"],
  "2021.7.11 上午 港中大荷花 (93 - 196).jpg": ["一枝莲蓬", "A Single Seedpod"],
  "2021.7.11 航拍港中大荷花 (107 - 114).jpg": ["立面节奏", "Rhythm of a Facade"],
  "2021.7.11 航拍港中大荷花 (27 - 114).jpg": ["山与城之间", "Between Hills and City"],
  "2021.7.11 航拍港中大荷花 (48 - 114).jpg": ["舟在叶间", "A Boat Among Floating Leaves"],
  "2021.7.11 航拍港中大荷花 (54 - 114).jpg": ["岸边的叶", "Leaves Along the Edge"],
  "2021.7.11 航拍港中大荷花 (66 - 114).jpg": ["两树之间", "A Pair of Trees"],
  "2021.7.11 航拍港中大荷花 (67 - 114).jpg": ["绿与建筑线条", "Green and Architectural Lines"],
  "2021.7.11下午港中大荷花 (12 - 108).jpg": ["叶脉之间", "Along the Veins"],
  "2014.11.29香港中文大拍摄 (295 - 299).jpg": ["并肩向前", "Side by Side"],
  "2014.8.12香港中文大学（深圳） (14 - 57).jpg": ["楼间空地", "Between Two Buildings"],
  "328A4332.jpg": ["尚在模型中的校园", "A Campus in Miniature"],
  "2017.12.4港中大建筑 (22 - 55).jpg": ["暮色中的轴线", "An Axis at Dusk"],
  "2017.12.8港中大 地拍航拍 夜 (18 - 62).jpg": ["山下灯初上", "First Lights Beneath the Hills"],
  "2017.7.17港中大 图书馆自习 (24 - 62).jpg": ["书架前的午后", "Among Books and Screens"],
  "BV8A1586.jpg": ["书架的纵深", "Aisles of Books"],
  "IMG_7264.jpg": ["书墙向上", "A Wall of Books"],
  "2019.11.19港中大下午 (55 - 83).jpg": ["走入光里", "Into the Light"],
  "2019.12.7港中大图书馆 (48 - 140).jpg": ["窗边的桌", "A Table by the Windows"],
  "2019.12.8港中大建筑 夕阳  (36 - 167).jpg": ["水面上的晚霞", "Evening Reflections"],
  "2019.12.9港中大 上园 (197 - 280).jpg": ["路口渐暗", "At the Dimming Junction"],
  "2019.12.9港中大 上园 (73 - 280).jpg": ["日光将落", "As the Sun Sinks"],
  "2019.9.15港中大 建筑 (9 - 15).jpg": ["云下的立面", "Facade Beneath the Clouds"],
  "2021.2.3港中大 建筑随拍 (31 - 77).jpg": ["长影与红灯笼", "Long Shadows, Red Lanterns"],
  "2021.7.11 上午 港中大荷花 (142 - 196).jpg": ["莲蓬与新蕾", "Seedpod and Bud"],
  "2021.7.11下午港中大荷花 (85 - 108).jpg": ["荷塘一隅", "A Corner of the Pond"],
  "2023.11.21港中大上园建筑 (13 - 161).jpg": ["路向楼群", "The Road Towards the Buildings"],
  "2023.4.27cuhksz碎片 (115 - 237).jpg": ["树影与字迹", "Letters Among the Branches"],
  "2023.4.27cuhksz碎片 (33 - 237).jpg": ["围合的天空", "A Courtyard Open to the Sky"],
  "DJI_0382.jpg": ["楼群与远城", "Buildings and the City Beyond"],
  "DSC02220.jpg": ["叶上小池", "A Pool on a Leaf"],
  "DSC03891.jpg": ["檐下身影", "A Figure Below"],
  "DSC04661.jpg": ["花瓣上的水", "Water on a Petal"],
  "DJI_0913.jpg": ["城与山之间", "Between City and Hills"],
  "1K1A6263.jpg": ["一枝粉荷", "A Lotus in Pink"],
  "1K1A8686.jpg": ["檐边见云", "Clouds Above the Eaves"],
  "2023.11.21港中大上园建筑 (151 - 161).jpg": ["路口一刻", "At the Junction"],
  "2023.11.21港中大上园建筑 (6 - 161).jpg": ["树影铺路", "A Road in Dappled Shade"],
  "2023.11.21港中大上园建筑 (72 - 161).jpg": ["楼宇与倒影", "Buildings in Reflection"],
  "2023.4.27cuhksz碎片 (133 - 237).jpg": ["叶影之间", "Through the Leaves"],
  "2023.4.27cuhksz碎片 (175 - 237).jpg": ["红枝拂窗", "Red Branches by the Window"],
  "2023.4.27cuhksz碎片 (20 - 237).jpg": ["水岸向远", "Along the Water"],
  "2023.4.27cuhksz碎片 (224 - 237).jpg": ["藤蔓攀墙", "Vines Across the Wall"],
  "2023.4.27cuhksz碎片 (74 - 237).jpg": ["线条的交汇", "Where Lines Meet"],
  "2023.7.6cuhksz (26 - 38).jpg": ["楼间庭院", "A Courtyard Between Buildings"],
  "BV8A0591.jpg": ["跑道的弧线", "The Curve of the Track"],
  "DJI_0368.jpg": ["高处看操场", "The Field from Above"],
  "DJI_0421.jpg": ["山林之间的楼宇", "Buildings Among the Hills"],
  "DSC01254.jpg": ["同行的背影", "A Shared Path"],
  "DSC01846.jpg": ["一束斜光", "A Wedge of Light"],
  "DSC02185.jpg": ["绿荫里的亭", "A Pavilion in the Green"],
  "DSC02593.jpg": ["水边的步伐", "Steps by the Water"],
  "DSC02752.jpg": ["夜色与旗", "Flags Against the Evening Sky"],
  "DSC04398.jpg": ["莲蓬的形状", "Form of a Seedpod"],
  "DSC04501.jpg": ["花心的访客", "A Visitor at the Flower’s Heart"],
  "2023.11.21港中大上园建筑 (115 - 161).jpg": ["层层曲线", "A Facade in Waves"],
  "2023.11.21港中大上园建筑 (98 - 161).jpg": ["阶上的影子", "Shadows on the Steps"],
  "2023.4.27cuhksz碎片 (154 - 237).jpg": ["枝头的红", "Red Among the Leaves"],
  "2023.4.27cuhksz碎片 (24 - 237).jpg": ["窗格之间", "Between the Slats"],
  "2023.4.27cuhksz碎片 (93 - 237).jpg": ["木与草的节奏", "Wood and Grass"],
  "DSC00467.jpg": ["蝶落花间", "A Butterfly Among Flowers"],
  "DSC00548.jpg": ["水面的微光", "Light on Water"],
  "DSC01612.jpg": ["水畔行影", "Passing by the Water"],
  "DSC02221.jpg": ["荷叶上的光", "Light on a Lotus Leaf"],
  "DSC04586.jpg": ["叶上的一滴", "A Drop on the Leaf"],
  "DSC04712.jpg": ["水珠与叶脉", "Droplets and Veins"],
  "DSC05851.jpg": ["书墙之前", "Before the Bookshelves"],
  "1K1A0105.jpg": ["檐影与树", "Balconies through the Leaves"],
  "1K1A0122.jpg": ["弯道", "The Bend"],
  "1K1A0166.jpg": ["跑道上的一人", "Alone on the Track"],
  "1K1A0537-编辑.jpg": ["花树与楼", "Blossoms beside the Building"],
  "1K1A0714.jpg": ["金色的间隔", "Between Golden Walls"],
  "1K1A4271.jpg": ["光斑里的荷", "Lotus in Dappled Light"],
  "1K1A5427.jpg": ["夜色双生", "Architecture in Reflection"],
  "1K1A6320.jpg": ["云影之下", "Beneath the Reflected Sky"],
  "1K1A6642.jpg": ["墙外有云", "Clouds beyond the Wall"],
  "1K1A8053.jpg": ["檐上晴云", "Clouds above the Screen"],
  "1K1A8054.jpg": ["光的几何", "Geometry of Light"],
  "1K1A8201.jpg": ["晴空与檐影", "Sky above the Railing"],
  "1K1A8220.jpg": ["蓝与金", "Blue and Gold"],

  "2018.10.31香港中文大学夜航拍 (7 - 51).jpg": ["灯火相连", "Lights Across the Campus"],
  "2015.2.17大运山顶（俯瞰香港中文大学深圳） (18 - 60).jpg": ["山谷的开端", "A Valley in the Making"],
  "2015.2.17大运山顶（俯瞰香港中文大学深圳） (20 - 60).jpg": ["山林与新地", "Woodland and Open Ground"],
  "2015.2.17大运山顶（俯瞰香港中文大学深圳） (36 - 60).jpg": ["楼宇与未竟之地", "Buildings and Ground Yet to Grow"],
  "DJI_0933.jpg": ["山城远望", "Beyond the Hills"],
  "DJI_0958.jpg": ["山谷与城", "Valley and City"],
  "DJI_0964.jpg": ["环望山谷", "A Valley in the Round"],
  "1K1A6764.jpg": ["一池金光", "Gold across the Pond"],
  "1K1A6787.jpg": ["花瓣向光", "Petals in the Light"],
  "DSC07057-2.jpg": ["一枝余韵", "After the Bloom"],
  "DSC07079-2.jpg": ["叶影相照", "Leaves and Reflections"],
  "DSC07084-2.jpg": ["水中的花", "A Flower on Water"],
  "DSC07090-2.jpg": ["一叶与倒影", "A Leaf and Its Reflection"],
  "DSC07091-2.jpg": ["一扇金色的门", "The Golden Doorway"],
  "DSC07105-2.jpg": ["水面上的楼", "A Building, Reflected"],
  "DSC07119-2.jpg": ["树冠之上", "Above the Canopy"],
  "DSC07123-2.jpg": ["白墙与荷池", "White Wall, Lotus Pond"],
  "DSC07128-2.jpg": ["水下的金色", "Gold beneath the Surface"],
  "DSC07134-2.jpg": ["一束光，一瓶花", "Flowers in a Pool of Light"],

  "2021.3.13港中大上园建筑 (57 - 162).jpg": ["廊下行人", "Beneath the Walkway"],
 "2015.1.16香港中文大学（深圳）  (3 - 26).jpg": ["拱中有光", "Light Beneath the Arch"],
 "2015.1.16香港中文大学（深圳）  (15 - 26).jpg": ["光的刻痕", "Traces of Light"],
 "2015.1.16香港中文大学（深圳）  (12 - 26).jpg": ["行影相随", "Long Shadows"],
 "DJI_0044.jpg": ["生长中的楼宇", "Buildings Taking Shape"],
 "2017.12.4港中大建筑 (5 - 55).jpg": ["夜色有序", "A Square After Dark"],
 "2017.9.8港中大深圳建筑 (36 - 54).jpg": ["灯火成楼", "A Building Aglow"],
 "DJI_0077.jpg": ["山水之间", "Campus Between Water and Hills"],
 "2017.12.8港中大 图书馆 (3 - 28).jpg": ["转折之间", "The Shape of a Passage"],
 "IMG_7242.jpg": ["书墙之上", "Along the Walls of Books"],
 "2018.3.11港中大（深圳）学生群像 (209 - 321).jpg": ["腾空一瞬", "In Midair"],
 "2020.11.5港中大图书馆随拍 (37 - 134).jpg": ["向天空展开", "Opening to the Sky"],
 "2020.11.5港中大图书馆随拍 (54 - 134).jpg": ["水上轻舟", "A Boat on Still Water"],
 "DJI_0214.jpg": ["日悬群山", "Sun Above the Hills"],
 "2021.2.3港中大 建筑随拍 (49 - 77).jpg": ["水面有光", "Light Across the Pond"],
 "2021.7.11下午港中大荷花 (8 - 108).jpg": ["荷尽留形", "After the Lotus Blooms"],
 "2021.3.13港中大上园建筑 (103 - 162).jpg": ["穿过圆门", "Through the Round Gate"],
 "DSC02453.jpg": ["并肩向前", "Running Side by Side"],
 "1K1A9315.jpg": ["夜窗之间", "Windows in the Night"],
 "_D6I1356.jpg": ["一枝初绽", "A Lotus Opening"],
 "2023.4.27cuhksz碎片 (118 - 237).jpg": ["线与影", "Lines and Shadows"],
 "DSC07115-2.jpg": ["花开向光", "Opening to the Light"],
 "1K1A6750.jpg": ["光落荷塘", "Light on the Lotus Pond"],
 "DSC07095-2.jpg": ["一池金色", "Gold on the Water"],
 "DSC07058-2.jpg": ["莲蓬", "A Lotus Seed Head"],
 "DSC07129-2.jpg": ["桌上光影", "Light Across the Table"],
 "2019.12.8港中大建筑 夕阳  (124 - 167).jpg": ["灯与天光", "Where Evening Meets the Lights"],
 "2019.12.8港中大建筑 夕阳  (147 - 167).jpg": ["水面留霞", "Afterglow on the Water"],
 "2019.12.8港中大建筑 夕阳  (45 - 167).jpg": ["叶间见楼", "Beyond the Leaves"],
 "2019.12.8港中大建筑 夕阳  (76 - 167).jpg": ["树下余晖", "Beneath the Evening Tree"],
 "2019.12.8港中大建筑 夕阳  (94 - 167).jpg": ["暮色未尽", "The Last of Daylight"],
 "2019.12.9港中大 上园 (114 - 280).jpg": ["枝与楼之间", "Between Branches and Buildings"],
 "2019.12.9港中大 上园 (145 - 280).jpg": ["庭前有月", "A Moon Above the Courtyard"],
 "2019.12.9港中大 上园 (208 - 280).jpg": ["暮入庭院", "Dusk in the Courtyard"],
 "2019.12.9港中大 上园 (233 - 280).jpg": ["月色与窗灯", "Moonlight and Lit Windows"],
 "2019.12.9港中大 上园 (257 - 280).jpg": ["灯下行廊", "A Passage of Light"],
 "2019.12.9港中大 上园 (32 - 280).jpg": ["树影上墙", "Shadows on the Wall"],
 "2019.12.9港中大 上园 (47 - 280).jpg": ["庭院斜阳", "Light across the Courtyard"],
 "2019.12.9港中大 上园 (92 - 280).jpg": ["日光一面", "One Face in Sunlight"],
 "2019.2.17港中大航拍 (44 - 65).jpg": ["灯笼照长街", "Lanterns along the Way"],
 "2014.10.16香港中文大学（深圳） (1 - 52).jpg":["一席谈", "A Table for Conversation"],
 "2014.10.16香港中文大学（深圳） (12 - 52).jpg":["俯望一隅", "A View from Above"],
 "2014.10.16香港中文大学（深圳） (14 - 52).jpg":["光照校名", "A Name in Light"],
 "2014.10.16香港中文大学（深圳） (3 - 52).jpg":["交谈之间", "In Conversation"],
 "2014.10.16香港中文大学（深圳） (45 - 52).jpg":["围桌而谈", "Around the Table"],
 "2014.10.16香港中文大学（深圳） (51 - 52).jpg":["水石之间", "Water and Stone"],
 "2014.10.16香港中文大学（深圳） (52 - 52).jpg":["树影下的长廊", "A Colonnade in Shade"],
 "2014.10.16香港中文大学（深圳） (7 - 52).jpg":["书楼里的世界", "A World Among Books"],
 "2014.10.16香港中文大学（深圳） (8 - 52).jpg":["共桌", "A Shared Table"],
 "2014.11.28香港中文大 人物 (40 - 109).jpg":["一页世界", "The World on a Page"],
 "2014.11.28香港中文大 人物 (44 - 109).jpg":["书页与屏幕", "Page and Screen"],
 "2014.11.28香港中文大 人物 (45 - 109).jpg":["窗边的光", "Light by the Window"],
 "2014.11.28香港中文大 人物 (51 - 109).jpg":["并肩而笑", "Smiles Side by Side"],
 '2016.11.19港中大首届毕业典礼 (132 - 216).jpg':['掌声之间','Between Applause'],
 '2015.1.16香港中文大学（深圳）  (4 - 26).jpg':['光里的行路人','Crossing the Light'],
 '2019.10.1港中大升国旗 (24 - 101).jpg':['凝望','A Steady Gaze'],
 '1K1A9406.jpg':['夜色中的窗','Windows After Dark'],
 '2023.11.21港中大上园建筑 (141 - 161).jpg':['弧线之间','Lines in Repetition'],
 "1K1A0298-编辑.jpg":["楼角与天光", "A Building against the Sky"],
 "DJI_0385-编辑.jpg":["跑道上的长影", "Long Shadows on the Track"],
 "2014.10.16香港中文大学（深圳） (44 - 52).jpg":["桌边的日光", "Sunlight at the Table"],
 "2014.12.18港中大高桌晚宴 OK (67 - 88).jpg":["举起双臂的一刻", "Arms Raised"],
 "2017.12.8港中大 地拍航拍 夜 (35 - 62).jpg":["暮色里的校园", "Campus at Dusk"],
 "2019.12.8港中大建筑 夕阳  (105 - 167).jpg":["夕照中的路", "A Path in Evening Light"],
 "2019.12.9港中大 上园 (24 - 280).jpg":["红墙与斜影", "Red Wall, Diagonal Lines"],
 "2021.2.3港中大 建筑随拍 (28 - 77).jpg":["灯笼与影子", "Lanterns and Shadows"],
 "2021.2.3港中大 建筑随拍 (41 - 77).jpg":["暖光中的雕塑", "Sculpture in Warm Light"],
 "2021.2.3港中大 建筑随拍 (44 - 77).jpg":["水边的暖光", "Warm Light by the Water"],
 "2021.7.11 上午 港中大荷花 (15 - 196).jpg":["深绿里的荷花", "Lotus Against Deep Green"],
 "2021.7.11 上午 港中大荷花 (153 - 196).jpg":["睡莲与倒影", "Water Lilies and Reflections"],
 "1K1A6494.jpg":["荷花与叶影", "Lotus Among the Leaves"],
 "1K1A7925.jpg":["一枝荷花", "A Single Lotus"],
 "1K1A8016.jpg":["暗影与金色", "Flower in Shadow and Gold"],
 "1K1A8196.jpg":["墙面上的光", "Light on the Wall"],
 "1K1A9324.jpg":["树与倒影", "Trees in Reflection"],
 "DSC04303.jpg":["暗处的白花", "White Blossom in Shadow"],
 "DSC04474.jpg":["紫花与飞虫", "Purple Blossom and a Flying Insect"],
 "_D6I1369.jpg":["粉色花苞", "Pink Bud"],
 "DSC07089-2.jpg":["金色水面", "Golden Water"],
 '2017.9.8港中大深圳建筑 (35 - 54).jpg':['暮色中的灯火','Lights Beneath the Evening Sky'],
 '2019.12.8港中大建筑 夕阳  (143 - 167).jpg':['暮光与倒影','Dusk, Reflected'],
 '2019.12.8港中大建筑 夕阳  (159 - 167).jpg':['夕照中的建筑','Architecture in Evening Light'],
 '2021.7.11 上午 港中大荷花 (74 - 196).jpg':['暗香','Lotus in Low Light'],
 '2021.7.11下午港中大荷花 (13 - 108).jpg':['叶上的光','Light Across a Leaf'],
 '2021.7.11 航拍港中大荷花 (57 - 114).jpg':['荷池俯瞰','Above the Lotus Pond'],
 '2016.5.15港中大 全景 (13 - 38).jpg':['山谷之光','Light Over the Valley'],
 '2023.11.21港中大上园建筑 (148 - 161).jpg':['窗与线','Windows and Lines'],
 '2017.12.4港中大建筑 (46 - 55).jpg':['灯火的几何','Geometry After Dark'],
 '2016.11.19港中大首届毕业典礼 (151 - 216).jpg':['方帽飞起的时刻','Caps in the Air'],
 '2014.11.28香港中文大 花絮 (10 - 80).jpg':['同行','Along the Way'],
};
const editorialTitles={"e605d8c66379e0cca7f2": ["暮色落在广场", "Dusk Falls across the Square"],"6ac6d2776fd2bb651c12":["暗色背景下的肖像","A Portrait against the Dark"],"3118a07b3a6918bd44ee":["台阶上的合影","Together on the Steps"],"5b0f23bce2036e4d3cd4":["笑意盈盈","A Bright Smile"],"f28d7dce53bc6712ad92":["开怀一笑","A Moment of Laughter"],"e70bc39831547c3faef5":["目光向远处","Looking into the Distance"],"a42ba99bf14fbf444c5c":["交叠的双臂","Arms Folded"],"326a8c2173da661a4421":["粉色外套","The Pink Jacket"],"a411b9383e0987a6b8c3":["仰望","Looking Up"],"34997645454c5f36e9a2":["绿意之间","Among the Greenery"],"dae386a380110501e2a7":["琴声","Playing the Violin"],"5fbf79881ae8c6e6e465":["微笑的瞬间","A Quiet Smile"],"5b8b17ca0b91de2c4373":["林荫下的笑容","A Smile beneath the Trees"],"d58d11511c8d24c8737c":["夜色里的手势","A Playful Gesture at Night"],"d634e4c9f07412c627d3":["回身一笑","Turning Back with a Smile"],"4a92081af416e21d0695":["条纹衫与夜色","Stripes in the Evening"],"e64133580c8b526b1269":["黑夜中的笑容","A Smile against the Dark"],"5bc7878852a6c2ba88a4":["树前的肖像","Portrait before the Trees"],"325ced5bcafdb8dcd47d":["白衫与笑容","A Smile in White"],"460ab126b2262ab1cfb4":["双手画出的心","A Heart Drawn by Hand"],"f9f15730e2252c521c22":["并肩做鬼脸","Two Playful Faces"],"2898b9e58c390c6a72dd":["夜色中的目光","A Gaze in the Night"],"d65fdfe085f45d25d386":["三个人的合影","Three People Together"],"46d6018ebe45e90edf9d":["建设中的土地","Ground under Construction"],"1d95701d415190d8ef62":["远望建设中的校园","A Distant View of Construction"],"25ba6001adb6ab411633":["一起跃起","A Jump Together"],"39314dfd999d86496039":["教室一角","Inside the Classroom"],"37750df3a0dff2a6e4f2":["球桌旁","Around the Pool Table"],"d57e672135cae01d1c04":["篮下争球","Reaching for the Ball"],"b8465c01c3871977d042":["桌边的交谈","A Conversation at the Table"],"9a4b5449955f1292d4da":["草地上的相聚","Together on the Grass"],"30dbe7dec978763936a2":["窗里的灯火","Lights in the Windows"],"3c4d0c5863c5014f4962":["球桌上的专注","Focus at the Pool Table"],"42ee5ebc6ca5572f2834":["荷色初绽","A Lotus in Bloom"],"f0dd544c6d06cf50e17c":["荷叶间的花","Lotus among the Leaves"],"f4051fd6974b141e7d4c":["水面浮光","Light across the Water"],"4cb703a21d0937b643b0":["蜻蜓与水光","A Dragonfly above the Water"],"afb8df1ebf593b7cfeff":["倒影中的窗","Windows in Reflection"],"d2253754be1527d8b5ac":["墙上的树影","A Tree’s Shadow on the Wall"]};
Object.assign(editorialTitles,{"d00a594bf34811066d59":["吉他与红裙","A Guitar and a Red Dress"],"384268e1df9143b96896":["观众席一瞥","A Glimpse of the Audience"],"1a29a9f850e112c9501a":["舞台上的光","Lights on the Stage"],"1884dc1638687c512f0c":["围成一个心","A Heart Made Together"],"94406a586f7c045db93a":["砖地上的树影","A Tree and Its Shadow"],"f336fe85798cf01710d2":["树影与工地","Construction beyond the Trees"],"7f409a26469e00c10e22":["绿荫下的公告栏","A Noticeboard in the Shade"],"621937862f028b215cfa":["一起走向镜头","Walking toward the Camera"],"bd974eca6b3e68824bb2":["树下的并肩","Together beneath the Trees"],"4634c2f912d150adcf83":["道路与楼群","Roads and Buildings from Above"],"8033dd7e3473375f752b":["校园的轮廓","The Campus Taking Shape"],"2075000451ecf9eee936":["向上生长的楼","Buildings Rising from the Ground"],"4e37bf80f0bb5871a499":["工地上的线条","Lines across the Building Site"],"623e85c2206d497371df":["球与目光","Basketballs and Gazes"],"03910e8820e311469ff4":["球衣合影","A Team in Jerseys"],"1bdcf8a350a6e944f5a0":["球场之外","Beyond the Court"],"9237f0b806aefa72dfad":["绿荫里的麦克风","A Microphone in the Green"],"0d6ba8a2d156ca2fb8d8":["手中的心形","A Heart in Hand"],"50e63200a6e7f6567cf4":["工地初见","First Glimpse of a Building Site"],"43cb2d5f3b98dd31b811":["山间筑楼","Building among the Hills"],"5b4512b3d0c09d85a80b":["水边的工地","A Building Site by the Water"],"dcdfe11968000d8b605a":["蓝夜俯瞰","A View in Blue Hour"],"fdb846eae6f1d4b1c393":["蓝天下的楼","A Building beneath the Blue"],"da1db07db2bf9024472a":["桥与楼","Bridge and Buildings"],"dca7d18db9b5bf20593d":["楼前水面","Water before the Building"],"ffb5325b3b890a432228":["云与水之间","Between Cloud and Water"],"d495a427058d050c4f7c":["广场与花","Flowers across the Square"],"27413d3249503cf8becb":["云下广场","The Square beneath the Clouds"],"eee794079dd1ed1793a3":["晴日的弧线","Curves on a Clear Day"],"4babf62897d423964703":["沿墙而观","Along the Exhibition Wall"],"0b6757298f14d9992e43":["夜里的连廊","A Passageway at Night"],"0dd8661dcae74bfce22d":["暖光落广场","Warm Light across the Square"],"a8a63f0e50f95ecb3152":["暮色向远","A Walk into Dusk"],"474c5a981ccdd8b65d1d":["屋顶上的身影","Figures on the Roofline"],"c020839f4b3583125257":["山与楼之间","Between Hills and Buildings"],"510c7794ef1f38a45808":["灯火渐起","Lights Coming On"],"3bd742b5a65fd4bf449e":["山色入暮","Hills at Dusk"],"a5d6fd257f0cbbc0f061":["黄昏里的步道","A Walkway at Dusk"],"597c1dc1456de31d677b":["霞色渐深","The Deepening Evening Sky"],"9472bd2b5ffec0ffa07f":["长街入夜","The Walkway after Dusk"],"384c50291d805623fb4e":["窗与长廊","Windows and Walkway"],"27d62a0e1f923a7c012e":["大厅里的光","Light in the Hall"],"7179dc059a87c2176ce8":["夜色与倒影","Night and Reflection"],"8df72a25e8720db20253":["灯光下的草坪","The Lawn after Dark"],"ae397e5a12ba6d05f1f2":["夜行广场","Across the Square at Night"],"bdab152b3d941e3fe7aa":["山城晚望","An Evening View toward the Hills"],"c0bca891a89eb0ca9111":["天色将暗","As the Light Fades"],"b0ec6b57b3e823b57879":["笑容并肩","Smiles Together"],"87675666202b343cc811":["水映楼与树","Buildings and Trees in Reflection"],"9b6cd38e0fb6f59b43a7":["水叶间的花苞","A Bud among the Leaves"],"240b4d0654a9406434e1":["曲线之间","Between Curved Partitions"],"ba9256708558286d416a":["窗边的专注","Focused by the Window"],"ffbf2ea701515c9a4455":["长桌一隅","A Corner of the Long Table"],"e5108fd6930ef7131c1d":["同桌时光","At the Shared Table"],"249920a7abd767eaa17d":["明亮的一隅","A Quiet Corner"],"5563292592d7f40b671b":["楼宇的轮廓","The Shape of the Buildings"],"8e91c0ba1708e33ba73c":["檐角见青空","An Eave against the Sky"],"5e36cbd0845f9ed7f7db":["晴光下的红亭","The Red Pavilion in Sunlight"],"1e0c4648900c56abd20a":["灯笼与长街","Lanterns along the Walk"],"723b1b7b6d69dfa64e4e":["长街红灯","Lanterns along the Avenue"],"be9b745d2234c61a8729":["树影与道路","Road through the Trees"],"7e1735e2bc264efadd60":["木台上的圆桌","A Round Table on the Deck"],"d2b66161adb19e3fe820":["叶影中的座椅","Seats through the Leaves"],"552a296a816ee09c61f4":["一串串红灯","Lanterns in a Row"],"973ab62e19e4d1dc3d8e":["双列灯笼","Two Rows of Lanterns"],"503187e33e9cde1cb3be":["亭藏草木间","A Pavilion among Greenery"],"fee458faf546b289c605":["路旁的楼","Buildings along the Road"],"93494e2181bd56a7c5b6":["楼间一辆车","A Bicycle between Buildings"],"34410b5a71777c4b67e9":["树荫中的广场","A Square beneath the Trees"],"160709ac48d4d5cb292a":["楼前的兔子雕塑","Rabbit Sculptures before the Building"],"b42078b067058b0c54a5":["枝叶与连廊","Branches and a Skybridge"],"e62d8da3a7f44080d1d1":["楼合成院","A Courtyard of Buildings"],"dd076c2c3c3e03c2ba10":["檐下同行","Walking beneath the Canopy"],"dd7a6ff96598aedfc628":["墙上的色彩","Colour along the Wall"],"ef44902ad2e052926f1f":["山边的白楼","Buildings beside the Hills"],"613282d2830b20e91f5d":["道路勾勒的院落","A Courtyard Framed by Roads"],"b41d1507af3d871dfa19":["树与楼之间","Between Trees and Buildings"],"53577eb44fadfdcd0302":["水上的圆叶","Round Leaves on Water"],"0998f950462463dfe6b2":["紫色花心","At the Heart of a Purple Bloom"],"4958b356a4fd3b4e0f2b":["俯看路与球场","Road and Courts from Above"],"9cb830853b44735b8748":["屋顶之间","Between the Rooftops"],"5864ac35a920a54f1486":["荷池边的长廊","A Walk beside the Pond"],"348d0e58e03fe26f4627":["水中的廊桥","A Walkway Reflected in Water"],"728fc70cf2e8cf8f379b":["水岸与树影","Trees along the Water"],"caa58f727feaf917f85c":["楼群与道路","Buildings and Roads from Above"],"1e3e57bbf130965057f8":["灰墙前的荷","Lotus against a Grey Wall"],"a63f4fe8008a64d0d3d1":["花与莲蓬","Lotus and Seedpod"],"93171a39b666bd80331f":["暗处的粉","Pink against the Dark"],"d627f4dc7e93de428b66":["浮叶映日","Sunlit Leaves on Water"],"7f43611f300136f5e7d7":["水面一抹金","A Golden Edge on the Water"],"9cd036711af569993f88":["远山与城","Hills beyond the City"],"09b227092cf73ba906eb":["日光落向远城","Sunlight over the Distant City"],"df76d0dae4073b46c6f3":["山间楼影","Buildings among the Hills"],"8c0a22787c93c4b28cb6":["向上的弧线","Curves Reaching Upward"],"6ca541c6b6f86005d05d":["骑向门庭","Cycling towards the Entrance"],"ccc386002c9bde712e13":["树下的路","A Path beneath the Trees"],"25217c77e432c10a10ea":["水里的倒影","A Reflection on the Water"]});
Object.assign(editorialTitles,{"22faa0c4bcf44eb934ea":["路口的方向","A Signpost at the Crossroads"],"bc90d485a09775cc66a8":["台阶上的相聚","Together on the Steps"],"f958796d26a1fffc2067":["新楼与新土","New Buildings, New Ground"],"8f7c7deaa83053e170ce":["山林中的校园","A Campus among Green Hills"],"387cae9272cc3835b24a":["蓝天下的楼群","Buildings beneath a Blue Sky"],"bc8f1256c6dfea18a63c":["路向天光","A Walk toward the Light"],"324b33ac84c327498ae8":["墙与廊","Wall and Passage"],"fc1e83a025731e0bbf06":["书架边的回廊","A Gallery beside the Shelves"],"b58bbfd800c977e243d5":["向上的线条","Lines Ascending"],"8e2dfd8652c77e9aa744":["暮色中的楼与山","Buildings and Hills at Dusk"],"b3df03b94e04b7ad541e":["夜色里的楼影","Buildings Lit against the Night"],"22ef7affa2c57bbc3fd3":["圆中的书架","Shelves within a Circle"],"15bdc1ad2c0c8a971ca2":["书墙一侧","Along the Wall of Books"],"a8a362527e2445a9ebc3":["蓝夜里的光柱","Columns of Light at Blue Hour"],"4432072c7392d10aebe0":["晚蓝与灯火","Blue Hour, Lights Within"],"360711bb60fbb6fab404":["窗边长桌","Long Tables by the Windows"],"5075c6def783caa29722":["山水之间","Between Hills and Water"],"125644e8a413e3aec602":["灯火里的楼","A Building Lit at Night"],"59e3c5ae3ed7b19e3ff4":["花前的跃起","A Jump among Flowers"],"266489192e2d4257a76b":["笑在同行之间","A Smile among Companions"],"5160270f9896805f5830":["蓝天下的合影","A Portrait beneath the Sky"],"7b084d85b22a959957ef":["书架之间","Between the Shelves"],"01f30aea302684cdf010":["书墙与弧线","A Wall of Books and Curves"],"1099536a1bc0221de34b":["窗边的空座","Empty Seats by the Windows"],"318a77bf2ddfdbb0e6d5":["书脊成墙","A Wall of Book Spines"],"cc221cde0a91ee4b701a":["围坐一桌","Together around a Table"],"1accad90c607f725bdd7":["抬眼的一瞬","A Moment Looking Up"],"4e9d943c7a23dda1d410":["窗前的交谈","A Conversation by the Window"],"d8c970cb115397f909b7":["展墙尽处","Where the Corridor Leads"],"9a0c8eaa9f34b1dd7feb":["长桌上的光","Light across the Study Tables"],"4595f8943b4de12628eb":["草地上的弧线","A Curve across the Lawn"],"976091f97c6e35eeb9ea":["树间的广场","A Square between the Trees"],"db7a08245dfe87aa2ec0":["花墙与小径","A Path beside the Flowers"],"3d41e70b054ab4ab3cff":["水岸成弧","The Curve of the Shore"],"abeb3cc334fa0b657188":["荷池深处","Within the Lotus Pond"],"c2f0cb408e11251594ae":["花影与紫幡","Blossoms and a Purple Banner"],"ff1561bd5a9783ca9476":["栏外花枝","Blossoms beyond the Railing"],"c109780c794187c483d7":["廊窗之外","Through the Open Corridor"],"bee7a6f34b100a086d20":["山林与远城","Hills and the City Beyond"],"fac2880a98d6a0f533f4":["楼前有远天","The Tower against the Sky"],"ca629026a4d5efee82e8":["跑道与城","The Track and the City"],"802d183cb67db16348e8":["楼角见月","The Moon above the Roofline"],"b4678159d3cb8188736f":["水边一隅","A Quiet Corner by the Water"],"fccc60385107a97b3821":["叶上清圆","Water on a Lotus Leaf"],"2c33f31fee36545b4ee2":["座席之间","Among the Seats"],"e863cbf9b5519b586e3c":["彩墙与空椅","Empty Chairs before a Colourful Wall"],"00ae5e4bbbb0f47d4281":["树下小坐","A Rest beneath the Tree"],"fd73d10322b2739104d3":["草地的明暗","Light and Shade on the Grass"],"99b9ac3547ea96a6fea5":["暗处花心","A Flower in Shadow"],"deb34f1fdd8f11795057":["叶影里的花","A Flower among the Leaves"],"87e50d821b5f5c51cd3b":["俯看长桌","Study Tables from Above"],"3980b97cf26db1952248":["一盏灯的距离","At a Table under the Light"],"1d55e8a6984e693ab79c":["并肩走来","Walking Side by Side"],"c5dcd47f43c5f62737d9":["水边与倒影","Beside the Water, a Reflection"],"99936dd433a170c982b5":["荷上微光","A Lotus in the Light"],"a8d1e4e8b280a8b300f5":["台阶上的青春","A Moment on the Steps"],"526acb0da7ef935cc797":["并肩的笑容","Smiles Side by Side"],"265ab5d6b129b40a2d34":["书墙与楼梯","A Staircase by the Bookshelves"]});
Object.assign(editorialTitles,{"8ca9acd1c3081afb7361":["俯瞰中的合影","A Group from Above"],"a6dd6fdb0e9fa57ed2ae":["白板前的相聚","Together by the Whiteboard"],"13fedee1ac366f92569d":["长桌边的讨论","A Discussion around the Table"],"b9dfd0ab687a19d1f3d5":["校名石前","By the University Sign"],"b55dd6958fa018aaaca9":["校名石前的背影","Facing the University Sign"],"c0b06541bf304acc4270":["拾级而聚","A Gathering on the Steps"],"556b4eac5ed5f022cf00":["红色座椅间","Among the Red Seats"],"cd991c3822073a1e361a":["屏幕前的分享","Sharing at the Screen"],"ce99a8045aeb14c6dde1":["照片墙前","Before the Photo Wall"],"2657ce30431cc1252d6f":["屏幕前的两个人","Two at the Screen"],"5b8caf380b6bcc11d200":["室内的合奏","Playing Together Indoors"],"6e33449aa83970029200":["书架前的侧影","A Glance by the Shelves"],"2e0a95004c01740aa63f":["书架之间","Between the Shelves"],"c1f17f6e0cdc20c6e276":["沙发上的交谈","A Conversation on the Sofa"],"0210fdba837a723fc3bd":["围坐交谈","Gathered in Conversation"],"1d3a484579aabe9bf55f":["投影幕前","Before the Projection"],"2ce0d9112042de66e443":["书架围成的空间","A Gathering among Books"],"497eb57151de36efed4c":["书架旁的三人","Three by the Shelves"],"24b7f49ff8fe1ecea7c2":["字牌下的合影","A Group beneath the Characters"],"04377e6e465339cc58c2":["器械之间","Among the Gym Equipment"],"1cbabc188620c86729ba":["锻炼的瞬间","A Moment at the Gym"],"b3c1aaaea70fb05a0812":["拉起的绳索","Pulling against the Cable"],"db0b8b6893737604897e":["树下的交谈","A Conversation beneath the Tree"],"69b013e6745beceff0c9":["桌边的人","Around the Outdoor Table"],"7550e1597d8fb7eab118":["键盘上的手","Hands at the Keyboard"],"763e22b120c07d4ebd66":["窗边书桌","A Desk by the Window"],"c6702d14c19738b01b34":["俯身看屏幕","Looking at the Screen Together"],"4c191d3109287bd3f85b":["手边的电脑","At the Computer"],"4e56a5d2f26ab353f239":["白板旁的讲述","Speaking beside the Whiteboard"],"0da5169afdd1c07c34c0":["展开的报纸","An Open Newspaper"],"5711f60c467720cee9c1":["红椅与屏幕","A Red Chair and a Screen"],"058aa7647b392766e5b6":["明亮大厅里","Inside the Bright Hall"],"04e91db67ac2999e8bd7":["向空中跳跃","A Leap into the Air"],"4fcd951019ecdb3e90cc":["桌上的酒杯","Glasses on the Table"],"71f1942d7a495115f140":["灯饰与长桌","Lights and Long Tables"],"2d4375ff97b994bd167c":["餐桌两侧","Along the Dining Table"],"686be04b872a7b34b58f":["席间的目光","A Look across the Room"],"86dcd0f9a8d70e55f8da":["大厅里的座席","Seats in the Hall"],"30022a505362e78eaa76":["穿过人群","Walking through the Crowd"],"00724ac5d7eadb4277b7":["人群中的身影","A Figure in the Crowd"],"506093859a9e1cacd34c":["长桌上的杯盏","Glasses along the Table"],"4f031fd678c137fab134":["灯树前","Before the Lit Tree"],"d5ef5d0fe7129a44bb82":["人群里的交谈","Conversations in the Crowd"],"51e7c4a6359b3766f451":["夜里的相聚","Gathering after Dark"],"c472521881f637bd0493":["夜色里的合影","A Group after Dark"],"0ceb3b4cb03ee301ed66":["木色礼堂","The Wood-panelled Hall"],"19f338c9b0ce23314f85":["桌上的机械装置","A Device on the Table"],"c00c7d2b5bc282316215":["屏幕里的机械臂","A Robotic Arm on Screen"],"4c51e0b23c2ecbabb6b0":["校徽与台阶","The Emblem above the Steps"],"99ae6d315bb068205054":["花坛与校徽","Flowerbeds and the Emblem"],"4f342d1d73768d5d7bcc":["盆花与水影","Potted Blooms and Their Reflections"],"f7d37fffef109addb785":["墙上树影","A Tree’s Shadow on the Wall"],"c4c4626a7d55ba8e859c":["廊前行人","A Figure by the Colonnade"],"7cf9cdb2b10787744638":["圆门之外","Through the Moon Gate"],"5b917013c83203b72bbd":["水岸相行","Walking beside the Water"],"af646d0dfc6ae8bf3fa4":["倒影中的楼","A Building Reflected"],"6afa2275fad9bca7fa8b":["金色地面的脚步","Footsteps on Golden Ground"],"4e6307be5ac0f94e78ee":["走廊里的同行","Along the Walkway"],"76d24183294d4ace6b01":["光带上的身影","A Figure in a Band of Light"],"68e14e46157a5e6b3f92":["树与水中的廊","Trees and Colonnade in Reflection"],"e6a27fba4103275d827d":["向前走去","Walking Ahead"],"565599ca9ae11751d264":["海报墙前","Before the Poster Wall"],"403f055768c3069299e3":["临水木立面","A Timber Facade by the Water"],"db2e67a38202034811e3":["池畔向远","A View across the Pool"],"454ec4d2632b4a92aa40":["廊桥与水","A Bridge above the Water"],"a6c6f695ab6dc7d5428b":["树影下的水院","The Pool beneath the Trees"],"386933b1a63bba441746":["窗前的一角","A Corner by the Window"],"6400c91117859d8d5bfb":["窗边两人","Two by the Window"],"44c4bfa743fe3c35a172":["书架之间","Between the Bookshelves"],"72258661e0d023a84d58":["白椅与书架","White Chairs and Bookshelves"],"81eb4ee8055d02ff0c18":["长椅上的阅读","Reading on the Bench"],"bf55f7d54bc2045f6996":["木阶上的时光","A Moment on the Wooden Steps"],"4a063a66878b5ff64cd7":["门内与门外","Inside the Doorway"],"f09e1ba560a9009b60af":["书的立面","A Facade of Books"],"bf6e22bc3bd38dcc55ef":["书架旁的阅读","Reading by the Shelves"],"5967ab9ca36cb3442f10":["书架间的远望","Looking Down the Stacks"],"f6e4e41046febdf9b400":["书墙下的座席","Seats beneath the Wall of Books"],"071c7e9791428048a7c7":["暮云与灯火","Clouds and Lights at Dusk"],"059ff3abcba21743e6d7":["梁架下的灯光","Light beneath the Beams"],"c31db609f1f5499d8816":["晚霞下的连廊","Passageways under Evening Clouds"],"bbfa8c51e8b8a4d356d0":["廊柱之间","Between the Columns"],"1b1ba5b2a4efb49b1d67":["夜色与水中楼影","A Building Reflected at Night"],"8c329f12ad706338526e":["灯树","The Tree of Lights"],"23ec071e9a966a786ad6":["夕照里的楼","The Building in Evening Light"],"f4e4d2a908c2c57edbbf":["楼前的数字","Numerals before the Building"],"4c3f05a5031de40dce4f":["红廊与晚霞","Red Passage, Evening Sky"],"bd312c658598017ce5d0":["草坡上的亭","Pavilion on the Green Slope"],"1428227f3050cba89299":["台阶尽头","At the Top of the Steps"],"e233c9c12d231f4089c3":["转角与倒影","A Corner and Its Reflection"],"f4c90f5e91d5bf3e1ddd":["廊下","Beneath the Colonnade"],"87db11f19847cfd9b87e":["水面映晚光","Evening Light on the Water"],"5ede230c66b702a0b8ea":["圆门与小径","The Moon Gate and the Path"],"fd24f0b42b1c0e7444b3":["夕阳沉入水中","Sunset on the Water"],"e50ea8c10b07c800a693":["楼影暮色","A Building against the Dusk"],"4bb33ff8918a95c6ebd2":["枝叶与楼角","Branches above the Building"],"fb7a045d6105f768c8f4":["月升庭院","Moon above the Courtyard"],"0a260afa7011b37baba8":["红墙与斜线","A Diagonal across Red"],"4fbb299d9e374958377b":["灯下长廊","The Colonnade after Dark"],"9353ba58683c1fd07f97":["灯笼照长街","Lanterns along the Walk"],"1bd1c7f5e3b32abb30bf":["旗帜与广场","Flags above the Square"],"6c742d45fe062e5e87da":["广场上的队列","A Line in the Square"],"1a1582db4547977eb3a2":["旗帜前的队列","Standing by the Flag"],"d1b1378ed86cb3e6ec18":["门前相聚","Gathered at the Entrance"],"70a14528930fdacacf4b":["红旗与远山","Red Flags and Distant Hills"],"eb04adc2c8c6af8d25c1":["广场边的队列","A Line beside the Square"],"4def419f1db7375ca171":["俯瞰林荫中轴","Looking Down the Tree-lined Axis"],"9feb4f4d5d9422855380":["楼宇之间的中轴","The Axis between Buildings"],"5815bdf044e8afd135e3":["水边的目光","Looking across the Water"],"c6b0739a0ec9906dc2a3":["楼宇间的水面","Water between Buildings"],"90ea22659ee62c64cf70":["屋顶花园与校徽","A Rooftop Garden and Emblem"],"0f06c58e44f44f42bd74":["树冠上方的楼","A Building above the Trees"],"63ae22e7341ad9e05f5c":["绿坡与楼宇","A Hillside and Its Buildings"],"9059c2deb7373ca6e78f":["高处望见的水景","A View over the Water"],"98a36318e209b25946ec":["高处望向山麓","Looking toward the Hillside"],"38bc807eb36bccf8b7e0":["绿屋顶之间","Between the Green Roofs"],"a9b1a359ae2f8e754490":["深色立面","The Dark Facade"],"0d3322f3a01b062892a3":["桌椅之间","Among the Tables and Chairs"],"d16e82312c499db6874a":["窗边与绿植","At the Window beside a Plant"],"cd25d83f888ca56d19d9":["书架与座椅","Shelves and Seating"],"df36d9fb3c47f0da38d6":["倒影前的立面","A Facade above Its Reflection"],"fdcf75d76810512eac84":["木阶上的独坐","A Moment Alone on the Wooden Steps"],"04d9db93ac18cbfb3218":["高窗旁的座位","Seats beside Tall Windows"],"5391bbfd65fcddf11af3":["桌边的专注","At Work at the Table"],"f91c4c4a9fb6c8076af1":["书架尽头的窗","A Window beyond the Stacks"],"dc71494796b034d8eeff":["书架间的过道","An Aisle between Bookshelves"],"919fa51b97f8fb05afd7":["窗前的长桌","Long Tables by the Windows"],"0e1ec2c4718993710950":["座椅里的阅读时光","Reading among the Chairs"],"3cdabacebe2d69814d48":["相邻的桌椅","Tables Side by Side"],"517070047a06a0a6dd52":["书架框住的窗","A Window Framed by Bookshelves"],"b917e89fe34cef6a0f47":["暗夜里的窗光","Windows Lit against the Night"],"4468185d9c7af81820bb":["夜色里的暖光","Warm Light after Dark"],"a546edc354646284f0d4":["夜色里的窗与水","Windows and Water after Dark"],"e441d838d1169fedc9b6":["云色下的校园","Campus beneath a Coloured Sky"],"23bdf2c94f74654e65e6":["光落在路的尽头","Light at the End of the Walk"],"080a3ea3b89f3cbd6cae":["深蓝天空下的楼","A Building beneath a Deep Blue Sky"],"a19647d0d28df0a3f568":["绿坡与流云","Clouds above the Green Slope"],"8652e15d2879ea370552":["廊檐下的光","Light beneath the Overhang"],"d0620e442dccb91ddce4":["光照向玻璃立面","Light on the Glass Facade"],"95db16faa1bd3ecdd6d1":["连廊与广场","A Walkway and the Square"],"9069b7017c4f556fc74d":["草地尽头的楼","A Building beyond the Lawn"],"639e19079f6220c4a1b2":["水边的天色","Sky above the Water"],"e812addf7066cf183806":["连廊与倒影","A Walkway and Its Reflection"],"9eef842e01a796eb3529":["水面上的楼影","Buildings Mirrored in Water"],"ee8202042fc02dfadc7c":["草坡上的天光","Sky and Light above the Slope"],"941c22da2e19d1137d4e":["枝叶旁的连廊","A Walkway beside the Branches"],"905fe8adfe3470004e3a":["石间的暮色","Fading Light among the Stones"],"b32cc2cd3b6787f16c53":["晚霞与高楼","Coloured Clouds above the Buildings"],"7b094260e940767220d7":["木色建筑与天空","A Timber-toned Building under the Sky"]});
Object.assign(editorialTitles,{"bff9ff6e810bc703e194":["楼间晚照","Evening Light between Buildings"],"6217324c030123289aff":["廊桥下的广场","The Square beneath the Skybridge"],"3cc48ed434fb5e766167":["沿街的余晖","Last Light along the Walk"],"0d02e28e384e5423dbfd":["树影中的高楼","A Tower among Trees"],"50287d41bbe6648d2bf2":["楼宇与弯道","A Curve between Buildings"],"0c33d7f83d3a46391fe2":["树枝后的立面","A Facade beyond the Branches"],"2837f0eb708ee973f3e7":["庭院一隅","A Corner of the Courtyard"],"ac35c9e19cf04e0b211f":["围合的庭院","An Enclosed Courtyard"],"08b6a6aa1e33882538c0":["树间的球场","A Court among the Trees"],"562f040e232866ff79c4":["暮色映树梢","Twilight through the Treetops"],"3de75ff85a1aee9aae38":["树梢与红色楼角","A Red Corner beyond the Trees"],"2fb2d868a43daa9b89cd":["云在楼上","Clouds above the Building"],"d2b7816caa6482504f8a":["叶隙里的街道","A Street Framed by Leaves"],"b5633adc68e0b24b3af2":["天边初暮","The First Light of Dusk"],"46527f7ecfb782f40337":["蓝天下的楼群","Buildings beneath Blue Skies"],"0c57b5c49ef2d0f91a00":["门前的月","The Moon above the Gateway"],"ff9fc0e032f715419c83":["街灯初亮","Streetlights at Dusk"],"4de9a032ef8ff2f1b2e0":["楼间暮色","Dusk between Buildings"],"571ae4bbf7533ff6722e":["蓝时刻的路灯","A Streetlamp in the Blue Hour"],"865f5f6fa939cec92fc3":["月照楼宇","Moonlight above the Buildings"],"45e28e77397914421f65":["夜色下的绿树","Trees Lit after Dark"],"ce7957c3f3a899ccb939":["灯下廊前","Before the Lit Walkway"],"7ee4fe73829e7487f1b7":["门洞里的灯光","Light through the Gateway"],"bd57218f9d8a3ed82214":["一格一格的灯","Windows Aglow"],"76603a462d6f00a53d93":["空庭与灯廊","The Empty Court and Its Lit Walkway"],"4381f1495f0c06974349":["树荫下的夜路","A Night Path beneath the Trees"],"499c4b15ee39730e002d":["夜行过庭院","Crossing the Courtyard at Night"],"467f99e1dc1854deaebc":["柱廊通向远处","A Colonnade Leading Away"],"3f3a8f09849fc6f826d3":["灯下的书院标识","The College Sign under the Lights"],"c2bcd61570aa614fe658":["灯梁之下","Beneath the Lit Beams"],"1270a7390c58366fb811":["楼与远处的天光","Buildings against the Distant Sky"],"109004df0c027654a589":["廊下望夜色","Night through the Colonnade"],"5b19ad3399b5699e5656":["墙上的字与夜色","Words on the Wall at Night"],"eb048fa894ceab9dac84":["楼间步道","A Path between Buildings"],"5e359d788800fa0e4e2b":["坡道通向楼群","A Ramp toward the Buildings"],"e9e37d851aa139008e9d":["树影中的楼面","A Facade through the Trees"],"64191b1ea0d8e09dfdf3":["红墙与楼梯","Red Wall and Stairway"],"87919b2b1ddc30ebd691":["广场上的鹿","A Deer in the Square"],"0185f686076feb2ca367":["双鹿与楼影","Two Deer and a Building"],"d4154359c474ac9e8538":["字牌后的楼","Buildings behind the Sign"],"3526a9682342b59e230a":["楼前的红字","Red Characters before the Facade"],"1c6c3d0a5f01afa6a842":["树影与弯路","Trees along the Bend"],"ec6bd6f7fb3aea5d45c2":["斜阳照楼角","Sunlight on the Building Corner"],"5ae912644b1ce52de00a":["暮色里的两座楼","Two Buildings at Twilight"],"c0a8235fddbb4004c3aa":["树梢后的方楼","A Square Building beyond the Trees"],"7abcdb586fd8ecd143a0":["楼面与树冠","Facade and Canopy"],"846adf3ec45cacafbac2":["夕光里的窗","Windows in Late Light"],"dd04d60a3468d4f11a46":["弯道与楼影","A Bend beside the Buildings"],"d51385413d0166c2de7b":["树后的楼侧","The Building beyond the Tree"],"ed1fd6a0182f3090c9bc":["玻璃与红色边框","Glass and a Red Frame"],"de1ecb1ffdd293caaa50":["两楼之间的路","The Road between Two Buildings"],"e77f00ca936b0b8ea93e":["廊架下的道路","The Road beneath the Canopy"],"62c65120746dd8372db5":["暮色里的红灯","Red Lanterns at Dusk"],"a0310845fe7459cc96a8":["云下灯火","Lights beneath the Clouds"],"5b1fc7da4cdf1a9afa99":["城市与云层","The City under Clouds"],"4d0659fb01e53dc96ca7":["广场两行灯","Two Rows of Lanterns"],"9e32088fa6684e53bc73":["高处看灯火","Lights Seen from Above"],"08b848114213b53792f0":["转角与迎新牌","A Corner and a Welcome Sign"],"d857fd3fdb9ea4bb5aef":["广场与远山","The Square and the Hills"],"4dc8d12a0ea36d92c2ef":["花丛后的连桥","A Skybridge beyond the Flowers"],"219aca1fb75d8c6e9c46":["树间望连桥","A Skybridge through the Trees"],"61389beedac87fd2db03":["斑马线与迎新牌","A Crossing and a Welcome Sign"],"47cfa0de883670a7f214":["墙前的身影","A Figure before the Wall"],"5f1abfbfdcb53caa9696":["楼间的长廊","A Long Walkway between Buildings"],"f60cd8cdc77daca7ab88":["檐下望广场","A View of the Square from beneath the Eaves"],"6f91151bdcd58ce7e4f4":["校名前的合影","A Group by the University Sign"],"a0b0a6160d0963e3265c":["跃起在校名之后","Leaping behind the University Sign"],"f1a5792e3c826145577a":["台阶上的谈笑","Conversation on the Steps"],"01d0976f25200f968b6f":["并肩在广场","Side by Side in the Square"],"c029f91baa84b69c2e42":["书架前的合影","A Group before the Bookshelves"],"46f2f26ed80b12434784":["灯下的五人","Five People under the Lights"],"70811c9f29d714eac0ad":["暮色中的远眺","A Distant View at Dusk"],"0ab9dbe9512b32a5ee7f":["夜色中的长路","A Long Road after Dark"],"3243fb1305d98fb9114f":["灯光沿路伸展","Lights along the Road"],"941bb1dc9feaf5f330eb":["山与屋顶之间","Between Hills and Rooftops"],"9cc2a379fc9412b3092c":["跑道上的同行","Together on the Track"],"ee3598e9db66dcb1fc03":["草地上的自拍","A Self-Portrait on the Grass"],"bb4c5248e370e8cbcc30":["楼影与天光","Balconies beneath the Sky"],"911bc22f3a51ab974dc4":["并肩走过","Walking Side by Side"],"c1098b2c5fabcd64ffc7":["一树红叶","A Canopy of Red"],"a276a6cfd7b970a4529b":["廊下回眸","Turning toward the Camera"],"3348442570dd1b251c17":["三个人的午后","Three in the Afternoon"],"47aa730b6bc731c7d9d0":["夜色中的光点","Lights in the Evening"],"3dac1b8dfd0820f06117":["水中的叶影","Leaves Reflected on the Water"],"3bf33dca8958656d5e26":["水面上的细线","Lines across the Water"],"c0974dc11fcdec8c226d":["荷叶剪影","A Lotus Leaf in Silhouette"],"04d9073a208ffa19aa83":["荷塘一点红","A Pink Bloom among the Leaves"],"ea259c9b48efa6564fab":["一朵盛开的荷","A Lotus in Bloom"],"0849012a69093543029e":["留白里的荷影","Lotus Stems against the Light"],"305043b31b0a1e94fce2":["倒映的红与蓝","Red and Blue in Reflection"],"294d85ec9381bd7bc6b0":["蓝天下的金色墙面","A Golden Wall against the Sky"],"ebd2c4310a5284f2ed7e":["色块之间","Between Fields of Colour"],"149c56bc9037494f4a55":["窗边的阅读","Reading by the Window"],"9f068a8fd7d43bf4b0fb":["栏杆外的绿意","Green beyond the Railing"],"b310f9fa1d8eba2a245f":["树荫与长栏","Shade along the Railing"],"ed507d0fb20052681c96":["向上的线条","Lines Leading Upward"],"2aa00bc0db972591bab1":["门里一盏暖光","Warm Light through the Doorway"],"1fef0cdd3d64d2c13785":["夜里相坐","Two on a Bench after Dark"],"ff2337ed846966ecdf23":["灯下的距离","A Distance between Two Figures"],"5963cbf39f9e0130dbce":["树冠后的楼群","Buildings beyond the Trees"],"cfbc112042795c13dbaa":["窗格的节奏","A Rhythm of Windows"],"a05e8b8e1c5600c36283":["白墙上的窗影","Windows and Shadows on White"],"b7b0fcb5d7dd9731e9ab":["书院楼侧","Along the College Facade"],"c34a4658a56949ff1a08":["向阳的阳台","Balconies in the Sun"],"3bd6f2b40f041832fd5b":["层叠的弧线","Curves upon Curves"],"4e36e1049d08a40af524":["枝影前的窗","Windows behind the Branches"],"d36ad6c64c30ff8d20ea":["水雾掠过广场","Mist across the Square"],"10a6f334be1ee910aeb1":["一线蓝天","A Sliver of Blue"],"f062c6f9503d78c6d121":["绿荫中的楼","A Building among the Trees"],"d338dfd0663727155441":["阳台上的光","Light along the Balconies"],"b8939d2eff07e1fd01ef":["窗与枝叶","Windows and Foliage"],"1142091b72c05329435b":["路口望楼","A Building at the Crossing"],"048115a22121408e50a1":["路旁高楼","A Tower beside the Road"],"0d48779c0ded3eee34aa":["楼群之间的路","A Path between Buildings"],"67addbdb91f0b8f0a5db":["楼间的光与影","Light and Shadow between Buildings"],"ed31290c0755c42450ef":["向上生长的曲线","Curves Rising into the Sky"],"9dcc8a62eca179a6345c":["树下仰望","Looking Up through the Trees"],"e16a0db0cfc02a83ec97":["白色楼群","White Buildings in Daylight"],"5a2870e96dce20bf06db":["三座楼的轮廓","Three Buildings against the Sky"],"720ba2336c0684bb64af":["庭院里的白楼","White Buildings around a Courtyard"],"b375c2dc42ab2a24f6d0":["坡地上的校园","Campus across the Slope"],"f7290d7327a90d9fc939":["水中楼影","Buildings Mirrored in Water"],"b4be12fc26fecc4bee4f":["蓝天下的庭院","A Courtyard beneath Blue Sky"],"29784326d3740557be5a":["林间望向远楼","Towers beyond the Trees"],"6d052971a363b6315741":["花枝掩映","Blossoms before the Building"],"801c90caaf8da02ba84b":["立面上的光影","Light and Shadow on the Facade"],"3bcce0c5c0d363912320":["楼前的身影","Figures before the Building"],"ffd6d9cd27cb9644c576":["花丛之后","Beyond the Flowers"],"7092fa14416411fe6468":["绿叶与橙色窗框","Green Leaves and Orange Frames"],"d4848a0b4613fe66b69b":["檐下行人","A Figure beneath the Roofline"],"d8469ffd96d950e1cb67":["蓝天与层叠阳台","Balconies against Blue Sky"],"2f655a4e160c9c10035b":["水面上的白点","White Marks on Water"],"9ebc085fc07bef7b6f2c":["绿树与水面","Trees beyond the Water"],"6ea04be79849b2d799b7":["水岸的弧线","The Curve at the Water’s Edge"],"72bff05989e9a32babed":["木色与新绿","Fresh Leaves against Timber"],"cb358fa7eb925a600c7e":["水面上的几何","Geometry on the Water"],"f39bb2b73bb13054b080":["树叶间的水光","Water through the Leaves"],"c51d9fc66c97a4c0f868":["俯瞰中庭","Looking into the Courtyard"],"7b4ca86eb8afbd6c8701":["灰色天空下","Beneath a Grey Sky"],"6249a77097208b13e79a":["墙前的新叶","New Leaves before the Wall"],"1df73704fe977b975f9a":["花与窗","Flowers and Windows"],"2fd054002a8ea2df0d9c":["锯齿形的边缘","A Sawtooth Edge"],"bf5a82f9ba07fa27adae":["曲线里的窗","Windows along the Curve"],"03e43bcc29423112e50e":["窗前的桌椅","Tables and Chairs by the Windows"],"cff1270bbad0feb995f4":["施工中的连廊","A Walkway under Construction"],"f308f0cfbc76cd3a4f5f":["花枝与木格栅","Blossoms against the Timber Screen"],"57455434428b64698f37":["云下的校园水道","A Campus Waterway beneath the Clouds"]});
Object.assign(editorialTitles,{"642cf1bca7e5259a4d52":["黑板前的毕业照","Graduation Portrait before the Blackboard"],"5bfc5d39b6e21108771c":["走出门廊","Through the Doorway"],"4521dedf7835f546a055":["云下的校园全景","Campus under the Clouds"],"53a44405a096c0669b12":["山前的建筑工地","Construction beneath the Hills"],"a604325ab0dff9e137c0":["花台与典礼","Flowers at the Ceremony"],"a753bf617838b20e06bf":["黑板前的学位服","A Graduation Gown before the Blackboard"],"324f22b904aae37059d6":["典礼上的笑容","A Smile at the Ceremony"],"049d3549e5db04c0c4fb":["楼宇之间的道路","Roads between Buildings"],"3aad6129707ea74defe2":["路口的几何","Geometry of an Intersection"],"c4de45adbd643cb61480":["学位服下的合影","A Graduation Portrait"],"65d567f76edcd876acc5":["楼前的台阶","Steps before the Building"],"687e02c872f581a06a49":["花树旁的合影","A Portrait beside the Blossoms"],"fc995c00b96346a51887":["从空中看楼前","The Building from Above"],"f04f22de584053c55add":["典礼的红毯","The Ceremony Aisle"],"44579890f8d4ea180c88":["夜色里的心形手牌","Hearts in the Evening"],"cf1981fd4d0a2e6858c6":["灯饰前的两人","Two Figures before the Lights"],"3e4548b5fdb4967ab553":["交谈时的笑容","A Smile in Conversation"],"7741c7535ebbd4d6c9ec":["照片墙前","At the Photo Wall"],"1bb6907b53685cdace5b":["围绕地球仪","Around the Globe"],"b506ae5094b5c7e1bd5b":["走廊里的相聚","A Gathering in the Hall"],"866c7cd940f6ef6603ff":["书架前的合影","A Portrait among Books"],"bd17f0325715a65f6fc9":["长桌边的阅读","Reading at the Long Table"],"71a83db54c190382a99a":["相对而读","Reading across the Table"],"b0257ebc146b164ad354":["桌边的目光","A Glance across the Table"],"8690ad2b9b2f29a58c82":["书架间的笑容","A Smile among the Shelves"],"87fadddd11f5e186d039":["书架间的阅读","Reading among the Shelves"],"96217f9670527007b331":["书架旁的回望","A Look Back by the Shelves"],"b53bb78f8bebfea309ae":["书页间的笑意","A Smile over an Open Book"],"6bbf5a7189d61a910512":["书架前的同行者","Together before the Shelves"],"b3c860bfa1f194fcf44f":["栏杆旁的合影","A Portrait beside the Railing"]});
Object.assign(editorialTitles,{"88085e22c1c61692e905":["云影之间","Between Buildings and Clouds"],"bf44ba2aa868dd93bc7a":["白楼与广场","White Buildings, Open Square"],"3ff5d4686f82299d2a10":["门庭的日光","Sunlight at the Entrance"],"99edb537673b5874fb7f":["林间阶影","Steps through the Trees"],"b33a3dac6a2aa9d34499":["圆中有天","A Sky within the Circle"],"3018508dadbd2497570f":["楼群与远城","Campus and City Beyond"],"0fab49f4e425e20d4ba4":["风云过楼","Clouds over the Buildings"],"740ba17d6acc23042296":["校园舒展","Campus in the Open"],"fa141983425b161c3d99":["砖径尽处","At the End of the Brick Walk"],"8e8e12fecb44a2f40304":["光落中庭","Light across the Courtyard"],"4f94dd42b1c75d34cdab":["树前的红衣","Red against Green"],"158d136f21d49b1c778d":["工地与城","Construction and the City"],"21ce63e7b2232308e098":["新土之上","Across the New Ground"],"589ebab10b63e0e14aab":["路向远方","The Road Ahead"],"c07413b6cb1a62226b3a":["并肩而坐","Sitting Together"],"e8731be77416cb5e7a62":["人群中的琴声","Music among the Crowd"]});
Object.assign(editorialTitles,{"4149abdcd0c0e9c47a96":["室内的欢呼","A Moment of Cheer"],"59cf7dbe758c7486621a":["同行","On the Way Together"],"b7a5a4fb5c9b4fe3f066":["并肩合影","Side by Side"]});
Object.assign(editorialTitles,{"8217327d26e17174328e":["校园与远城","Campus and City Beyond"]});
Object.assign(editorialTitles,{"c95c5257b70c6c21b39a": ["湖畔望书院", "Across the Water to the College"]});
Object.assign(editorialTitles,{"5de54cb0dc197ecf612e":["檐下见园","A Garden beyond the Eaves"],"1faaca39c9a991b95e07":["树影深处","At the End of the Tree-lined Path"],"69c0907d1d7eb23caff1":["阶与光","Stairway in Shadow"],"75bdb38cbe3443e3b7b6":["廊外有园","The Garden beyond the Walkway"],"3df9379d35b3938e30ea":["枝头相栖","Two Birds on a Branch"],"d5ffc33b5654fdf44e04":["飞过楼际","A Bird above the Wall"],"6bf6f871c71c2771c3c2":["水畔同行","Walking by the Water"],"b4306975f41e6957048d":["窗间韵律","A Rhythm of Windows"],"fae0952617d352654987":["光落石径","Light on the Pavement"],"9657d60513811c71511f":["书色成墙","A Wall of Books"],"b99258a74534a852e518":["笑语同行","Walking in Laughter"],"7356722975f78a093238":["一池金影","Golden Reflection"],"a8140d788edb782f4d72":["荷苞待放","Lotus Bud"],"f46ee295072a6997bc69":["荷开有伴","Lotus and Buds"],"c9308bc8eb5433ec6411":["叶下游鱼","Beneath the Lotus Leaves"]});
Object.assign(editorialTitles,{"fc82ead2d377926d1a97":["广场那一端","Across the Square"],"8c01d42b7a09a1a13802":["水映两面墙","Walls Reflected in Water"],"89bc7b404194d327c174":["楼宇之间","Between the Buildings"],"d9d58611b690816ec67e":["生长的楼宇","Buildings in the Making"],"e35f41bd77990d0d5b3f":["山林与楼群","Buildings among the Trees"],"8b698b921bcbba19cf8a":["云下的屋顶","Roofs beneath the Clouds"],"d56b8ac1ad43ad8e31c2":["楼向天空","A Tower against the Sky"],"b102cd3bb2ec81bdef0f":["草场那边","Beyond the Field"],"5245e1e1fbb1d677e7a5":["水面之上","Above the Water"],"7925cc2044ee1fe2f1b3":["校园渐成","A Campus Taking Shape"],"6b08886dfc366e6ea803":["相伴同行","Together on the Way"],"e5d3f7f41dbfe5fe0463":["旗映长空","Flag against the Sky"],"0468e5fcf689cb01619d":["楼际见月","Moon between the Buildings"],"185117d2f82bd00330bf":["廊下行人","Along the Walkway"],"3902ab84db465e47359f":["四人仰望","Looking Up Together"]});
Object.assign(editorialTitles,{"62b88e22ed8415a8375e":["笑声之间","A Moment of Laughter"]});
Object.assign(editorialTitles,{"3e4369869ed1a0e51efc":["蓝屋顶与钢架","Steel beneath a Blue Roof"],"e525520e46d22353c312":["工地向远方","Ground Taking Shape"],"c6239e1a35ba6621ba7b":["山间新土","New Ground between the Hills"],"cc60afc879c63a04b7f9":["建设与山林","Construction among the Hills"],"26c1ae3f9d940dc9a186":["模型里的校园","A Campus in Miniature"],"9d5104be33cfd4e59c1f":["灯树前的笑容","Smiles by the Tree"],"a60a27ba5ec748d82f8f":["抬眼时分","Looking Up Together"],"59c38de63989151f17f8":["从高处看生长","A Campus Taking Shape"],"ad2b3c5460742ec75e77":["山边的路","The Road beside the Hills"],"c3fcc3af15022865dc83":["山与远城","Hills and the Distant City"],"97f57d47a08e48054656":["环山之间","A Campus Encircled by Hills"]});
Object.assign(descriptions,{"3e4369869ed1a0e51efc":["蓝色屋顶旁，钢架和建材在新土上铺开。","Beside a blue-roofed building, steel frames and building materials spread across the bare ground."],"e525520e46d22353c312":["工地延伸向远处的山与楼群，机械在空地上留下尺度。","The construction site stretches towards the hills and distant buildings, with machinery scattered across the open ground."],"c6239e1a35ba6621ba7b":["新土、临时建筑与远处的楼影，共同构成一幅尚在变化的风景。","Bare earth and temporary buildings lie beneath a distant skyline: a landscape still taking shape."],"cc60afc879c63a04b7f9":["从高处望去，开阔的施工区域紧邻山林与已建成的楼宇。","From above, a broad construction site meets wooded hills and completed buildings."],"26c1ae3f9d940dc9a186":["树木、楼宇与道路被缩成一座可以俯看的模型。","Trees, buildings and roads are gathered into a model viewed from above."],"9d5104be33cfd4e59c1f":["亮起的装饰树前，几个人靠在一起，笑容各不相同。","In front of a lit tree, a group gathers, each wearing a different smile."],"a60a27ba5ec748d82f8f":["几个人并肩坐着，目光朝向画面之外。","Sitting side by side, a group looks towards something beyond the frame."],"59c38de63989151f17f8":["俯瞰楼群与施工中的空地，山林和城市在远处展开。","From above, buildings and construction ground lie between the wooded hills and the city beyond."],"ad2b3c5460742ec75e77":["道路沿着楼群和树木向远处延伸，城市的轮廓浮现在天际。","A road runs between buildings and trees towards the distant city skyline."],"c3fcc3af15022865dc83":["高处望去，山林、几座高楼与远处的城市层层展开。","From a high vantage point, wooded hills and a cluster of towers open towards the distant city."],"97f57d47a08e48054656":["广角视野里，楼群、山林与远处的城市共同围成一个弧面。","A wide-angle view gathers buildings, wooded hills and the distant city into a broad curve."]});
Object.assign(editorialTitles,{"9d550b871f3326f23e89":["花树与亭","Pavilion beneath a Flowering Tree"],"e6c3b4c9cedfe7f86054":["楼群与远城","Campus and the City Beyond"]});
Object.assign(descriptions,{"9d550b871f3326f23e89":["红花树舒展在亭顶上方，蓝天映着白云。","A tree in red bloom spreads above the pavilion, beneath a blue sky and white clouds."],"e6c3b4c9cedfe7f86054":["从高处望去，校园楼群、山林与城市天际线在同一画面中展开。","From above, campus buildings, wooded hills and the city skyline share the frame."]});
Object.assign(editorialTitles,{"dc98b358ed96a599d89e":["云下新址","A Campus Taking Shape beneath the Clouds"],"e297ab2755f9ecb06b4a":["云隙之光","Light through the Clouds"],"009122af0877a605bdfb":["灯映楼影","A Building Reflected in Light"],"093425e89a69c2feb022":["夜里的线与面","Lines and Planes after Dark"]});
Object.assign(descriptions,{"dc98b358ed96a599d89e":["高处俯看，建成的楼宇与施工中的土地相接，远山与城市伸向云下。","From above, finished buildings meet construction ground, with wooded hills and the city beneath a broad sky."],"e297ab2755f9ecb06b4a":["云层透出一轮日光，楼宇、山林与施工中的土地在宽阔视野里铺展。","Sunlight breaks through the clouds above buildings, wooded hills and construction ground in a wide panorama."],"009122af0877a605bdfb":["夜色里，楼宇的窗光映向水面，廊道与台阶在灯下显出轮廓。","At night, the building's lit windows reflect on the water, while paths and steps emerge in the glow."],"093425e89a69c2feb022":["从高处垂直望下，屋顶、道路与灯光交织成一幅几何图景。","Seen from directly above, rooftops, roads and lights form a geometric composition."],"1d2e4b9b195e67b5ae88":["行人与骑行者聚在斜阳照亮的路口，长影延伸在路面上。","Pedestrians and cyclists gather at a sunlit junction, their long shadows stretching across the road."]});
Object.assign(editorialTitles,{"8e748032b26b8e942da8":["开阔的校园","Across the Campus"],"3aef7856affeef50324e":["树荫深处","In the Shade of Trees"],"bf31be0a3a45fc4d3c4d":["山林中的白色屋顶","White Roofs among the Trees"],"86bb19bca26a049de500":["山前新楼","New Buildings by the Hills"],"f6a76f5ffc6a4130f80a":["山谷中的道路","Roads through the Valley"],"5b8025071e52bad14952":["山边的工地","A Construction Site by the Hills"],"98cbf6754a9772e4850d":["道路间的广场","A Square between the Roads"],"81b94c845d7015ebe0fa":["云山之间","Among Hazy Hills"],"6b41cc6fe178f15c4900":["绿茵上的相聚","Together on the Green"],"9ba7d675958aaac215a2":["字母与绿茵","Letters on the Field"],"f2e9b5e435b151c151d2":["四人四方","Four Directions"],"e96972097ea60896f5fa":["绿茵上的相伴","Together on the Grass"],"98896958785a714723da":["台阶上的笑声","Laughter on the Steps"],"d98b320425a5f0c95568":["高处俯看","A View from Above"],"d432fc23c7e99d0d3d39":["未完的楼宇","Buildings in Progress"],"191d440c2131bddc97b1":["山城远望","A City beyond the Hills"],"f382848fe7813bcab657":["蓝天下的楼群","Buildings beneath a Blue Sky"],"efd389e87851915ef36a":["蓝调时刻","A Moment in Blue"],"a13f20ebf6bb5361459b":["花与水岸","Flowers by the Water"],"494fe5a0174599359066":["草坪那一边","Across the Lawn"],"a9f01dc5607b0f4a9514":["水映白楼","White Buildings Reflected in Water"],"718e97c823c6983619e6":["展厅一隅","Inside the Exhibition"],"2b255d187fdee2d457cb":["暮色向远山","Dusk over the Distant Hills"],"0cdf7f598fa4e778b43a":["灯光穿过廊桥","Light along the Walkway"],"2f30b3b679e31388db2f":["夜色里的山谷","The Valley at Night"]});
// Round 114: titles based on visible photographs.
Object.assign(editorialTitles,{"d3da1a5338aa88f171c5":["山间的校园轴线","A Campus Axis between Hills"],"fc5c520f80b311692fca":["明亮的廊道","A Corridor Filled with Light"],"1a07e0b10d7409846c20":["蓝调时刻的楼群","Campus at Blue Hour"],"c6c1daa3570d1dc4a787":["窗中的灯火","Light along the Windows"],"3347e167ffd055a17a53":["书架旁的走廊","A Corridor among Books"],"3e3b409ebaa91f8acc66":["夜色中的校园","Campus after Dark"],"2fbcaad5849c2bc473c8":["楼梯与阅读角","Stairs and a Reading Corner"],"810e731d8a6c14bddd77":["书墙与长桌","A Wall of Books"],"5eb01ff90ee4a464d2a7":["桌旁的学习时光","At the Study Table"],"111e661439a00f811de9":["水边楼影","Buildings by the Water"],"11097b3c2073a1aabf69":["俯瞰校园","The Campus from Above"],"835efc0baf4390f18ad4":["日光照过山林","Sunlight over the Hills"],"e0b659ec5223ff75f6c6":["树梢外的楼群","Buildings beyond the Trees"],"e2ba90ac7fd135337998":["跑道与屋顶","A Roof beside the Track"],"26b59bb8b37e49815004":["走过廊下","Through the Colonnade"],"94a503d9a14fe88875ec":["旗帜下的行人","Passing beneath the Flags"],"d54c29b2c0ff14a78ad5":["水面上的荷影","Lotus and Reflections"],"08eb1311fb6c39fded25":["叶上水珠","Droplets on a Leaf"],"47484f89940f7998813f":["云下树影","A Tree beneath the Clouds"],"9189a15e80e25a6b6b11":["水面双花","Two Flowers above the Water"]});
Object.assign(editorialTitles,{"68ebcb396950427ee900":["树影下的仰望","Looking Up beneath the Leaves"]});
// Round 117: reviewed bilingual titles, keyed by stable photograph ID.
Object.assign(editorialTitles,{"9d3ba485a69605ceeb9f":["蓝夜中的一隅","A Corner in Blue Hour"],"198f2db19a814d97e724":["长桌旁的书墙","A Wall of Books beside the Tables"],"166595245dc410922bf0":["书架与长桌之间","Between Shelves and Tables"],"c1d391c11ae0d9eb6eba":["书墙尽头的楼梯","A Staircase beside the Book Wall"],"f4ea0093945d3d3e79ab":["阶梯交汇之处","Where the Staircases Meet"],"86ec0eee6394ab8dc9cb":["书墙下的阅读","Reading beneath the Books"],"250bd13baa8f9b263d67":["书架之间的楼梯","Stairs between the Bookshelves"],"324a56946d8fc55662f7":["廊桥通向书架","A Walkway toward the Shelves"],"fdc90ac836cf69d87927":["画框里的四人","Four in Paper Frames"],"2a966c4eccca27869e2d":["彩色相框与吉他","A Colourful Frame and a Guitar"],"929fec3744894757533f":["并肩的黑与粉","Black and Pink, Side by Side"],"4dd3a200f131517b4221":["球衣与笑容","Jersey and Smiles"],"bd882095e1753395ff06":["举起心意","Holding Up a Heart"],"af296a260b2257d896e7":["心形的色彩","Hearts in Colour"],"1c4395dfe91ad013cc0f":["共读一本书","Reading Together"],"fe3d16fcf23d12cc38fc":["窗前的书页","Pages by the Window"],"61f7fc469b1ef9499e38":["相框里的笑","Smiles within the Frames"],"91f8afbfb80a4a87e9c8":["展墙之间","Between Exhibition Walls"],"da8c0c3524b2d41fb622":["一花一叶","A Flower and a Leaf"],"af7904c7d00501a561dd":["花苞上的蜻蜓","A Dragonfly on the Bud"],"c9a1c3504b0c1fc16d57":["荷叶满池","Lotus Leaves across the Pond"],"9a5193e4ed38d9c06c14":["暗影里的一枝","A Single Bloom in Shadow"],"b56a8061a11e546d23a4":["水里的红","A Flash of Red in the Water"],"dfde47bbf10b0ff4cdaf":["叶上的水珠","Drops upon a Leaf"],"dbd0bb631a987637c964":["一滴水的重量","The Weight of a Drop"],"60a0878beaf5027b01ad":["粉荷初展","A Pink Lotus Opening"],"7926ea180397683815ca":["花与新蕾","Bloom and Bud"],"5ae7383b03e34a0f051b":["旗与云光","A Flag against the Clouds"],"109fb84b5cd20bbf02d0":["门前小坐","A Moment by the Entrance"],"11ee4e124baedcf8dd7e":["门前并肩","Walking Together by the Entrance"],"71f559bbb524424e31d3":["笔落纸上","Brush on Paper"],"0c3751a14760b730a0aa":["树影里的相聚","Gathered among the Trees"],"a3ff923dfe6539f8643e":["草地上的笑脸","Faces in the Grass"],"a1096eb09e43a0bbec6a":["木纹与斜线","Wood Grain and Diagonals"],"9869b923f1e4c30dc410":["树荫里的笑语","Laughter beneath the Trees"],"2602dbe14c77ba64d61a":["灯带与长架","Light and Shelves"],"fb8e79f4309bb8f0ec72":["书架围起的空厅","Shelves around an Open Hall"],"b190ea3e3e9e34867224":["沿着木书架","Along the Wooden Shelves"],"8400a3d19e21cf540129":["空厅里的两根柱","Two Columns in an Open Hall"],"397bc3c6c6683a6702e0":["楼梯下的空厅","An Open Hall beneath the Stairs"],"7e0ba4d164ee86533ff0":["书架边的折线","Stairways beside the Shelves"],"57f6ac0dd365be4a1faa":["木色书墙与阶梯","Wooden Shelves and Stairs"],"9142947b801c8b3b4b77":["弧形书墙与楼梯","Stairs beside Curved Shelves"],"680f654dfcc700724c14":["暮色尽头是城","The City beyond the Campus at Dusk"],"81ce3bd1d17a9132dc60":["远楼与暮光","Distant Buildings at Dusk"],"02816d165fee5ee305a1":["蓝调里的楼宇","Buildings in the Blue Hour"],"186e5688699331664674":["夜色照进院落","Lights across the Courtyards"],"e671c03d231809570309":["沿路的灯","Campus Lights by the Road"],"c9ae540f9d8b5a9dd897":["夜空下的街与楼","Streets and Buildings after Dark"],"ce9d96e1048fa8b1c077":["楼顶之间的光","Light between the Rooftops"],"1f41d26807e071f3c33d":["城市灯火的边缘","At the Edge of the City Lights"],"bf0998d6a09ed8d99f54":["灯光沿墙而行","Light along the Orange Wall"],"19e2d624ebb2151a00ad":["院落里的窗光","Windows around the Courtyard"],"bff0ac99d0efd318613e":["迎着灯光的路","A Path towards the Light"],"be353c834b571cf48a8a":["圆框里的书与人","Readers and Books within a Circle"],"64fb923612d7bc110e81":["暖光下的书道","A Book Aisle in Warm Light"],"423c3cfde7fcdbd32ca7":["花前见白楼","White Buildings beyond the Flowers"],"aa9d5e43fc668f67ddc5":["照片墙边的长廊","The Corridor by the Photo Wall"],"b906f4964f7df0364e88":["球桌与绿场","A Table Tennis Table by the Court"],"aacf204edd6042799316":["墙上多彩","Colour across the Wall"],"2ed6fe00d39a4aa70537":["夜色中的对称","Symmetry after Dark"],"63cd59b0ef6ea0abb798":["花径通往楼宇","A Flower-Lined Path to the Buildings"],"15f1ed0afe7be606e7da":["画与书之间","Beneath a Painting, among Books"],"b7186a86ef721f2753f3":["红椅旁的阅读","Reading beside a Red Chair"],"7550afa1bc5f5db3ee0f":["框中的阅览区","A Reading Room within a Frame"],"f7e33e6d7ed9c9f52526":["伏案的片刻","A Moment at the Desk"],"279fcbdb8a7e704bf007":["书墙前的桌椅","Tables before the Bookshelves"],"20fb17edff0b5cbc4fde":["绿植旁的长桌","At a Table beside the Plants"],"9354551e4208f260db72":["书墙前的专注","At Work before the Bookshelves"],"b986ff4cff2647bb577e":["广场上的立柱","Columns across the Square"],"7f96e25f18316ccd06d9":["天光落在校门前","Evening Light beyond the Gateway"],"3837c8a633f9cd1ab258":["木色立面与玻璃楼","Timber Screen and Glass Façade"]});
// Round 118: visually reviewed bilingual photograph titles.
Object.assign(editorialTitles,{"4afef34ec2ad9466cbaa":["云幕下的曲线","A Curved Façade beneath Clouds"],"25989ff23297352e59fa":["两翼之间的灯火","Light between Two Wings"],"b5a49a38c7850aac2ec8":["草坪两侧的夜","Night on Either Side of the Lawn"],"a733a00e393215212610":["楼与楼之间的暮色","Dusk between the Buildings"],"57e0db47bb3af4b40e5d":["廊下望山","Looking towards the Hills from the Terrace"],"9a43c149f209848509ec":["楼宇围成的方庭","A Courtyard between the Buildings"],"3150a929ce4e9c9e6f9a":["草地与长楼","Lawn before the Long Building"],"68b77d65df4ced888c97":["蓝天之下灯初亮","Lights beneath the Blue Sky"],"0ed79ab4e3409450b56d":["暮光照亮楼宇","Buildings Lit at Dusk"],"8b0ec07e63628ed6b394":["路灯与高楼","Streetlights beside the Tower"],"aab48f8741e66ec6454c":["暮色中的校园广场","The Campus Square at Dusk"],"9201fb6c9771cff2bafb":["暖光下的阅览桌","Reading Tables in Warm Light"],"caf4bcdd4cb79e664118":["红椅与书墙","Red Chairs beside the Bookshelves"],"503698838c000d9d367a":["高处望阅览区","A Reading Room Seen from Above"],"6774ff9c7c6a33ee3e64":["圆形书架与白色大厅","A Circular Shelf in the White Hall"],"b8dd743c5738721a2765":["山城与起伏的屋顶","A Mountain City beyond the Roofs"],"785b4ec57fa614cfdf71":["群山之间的建设地","A Construction Site among the Hills"],"79292ce190f4131e469e":["夜里的阶梯与灯","Steps and Lights after Dark"],"7e6971e3e833c423a267":["灯光沿街而来","Lights along the Campus Street"],"c4ecded625504686f694":["长路与夜色","The Long Road at Night"],"1e18811cddb078715eb2":["夜城中的一条路","A Road through the City at Night"],"034e4df80587a754c526":["光通向城市","A Lit Avenue towards the City"],"e343771a191a01a0131f":["长架后的阅读室","Reading Room beyond the Shelves"],"d01dc0a9804ac5c2a67d":["隔着书架望去","A View through the Shelves"],"93b7bdaca192aae57087":["桌边的蓝色外套","A Blue Jacket at the Table"],"923a6ac55ed76cd52d2a":["框中长桌","A Long Table within the Frame"],"ea1abc8ce38963af749c":["灯下的电脑","At a Laptop beneath the Lamps"],"3e861f66ba26e23688bf":["桌灯旁的白衣","A White Shirt by the Desk Lamp"],"a974a99710833e9c7dc5":["曲线上下","Along the Curving Steps"],"86609a55466cef50f28c":["从上方看长桌","A Table Seen from Above"],"a1e6d06190d4ab0c5557":["书墙与阅览长桌","Reading Tables before the Book Wall"],"c89b339ad926383039a1":["花瓣上的细珠","Droplets on a Petal"],"30c59d190e1236970a13":["暗叶间的白荷","White Lotus among Dark Leaves"],"7cc3acd1f28023f79a51":["一枚青莲蓬","A Green Lotus Pod"],"78fd4c63bee816051fb3":["粉荷与暗绿","Pink Lotus against Deep Green"],"461afd9c1330af197933":["叶脉间的积水","Water along the Leaf"],"4e9432d36895a039d385":["水的长形轮廓","The Long Shape of Water"],"d33d02703a6f28dd83d1":["花蕊间的访客","Visitors among the Stamens"],"ce993f3d83ce59d9bc04":["紫睡莲与一只蜂","A Bee in the Purple Water Lily"],"ebeb0d702d4b52e7d54d":["舒展的浅色花瓣","Pale Petals Unfolding"],"33916ef5d1a46afb0f05":["一片花瓣的纹理","The Veins of a Petal"],"e2f816844f7b1fd34cf5":["水光背后的荷","Lotus against Shimmering Water"],"3c542fab4cb61db527b1":["浅紫花瓣与金蕊","Pale Violet Petals and Golden Stamens"],"3612639a69d794f04c6c":["坐在一起的笑声","A Shared Laugh on the Ledge"],"80e077f97ec7ca25f943":["旗帜与蓝色暮空","Flags beneath a Blue Evening Sky"],"41c7c2814e6fc385758b":["枝叶旁的红旗","A Red Flag beside the Leaves"],"be843a60b7cb13f67f5c":["窗里的暖光","Warm Light through the Window"],"bc5b3a4baa88e1f8a341":["窗格里的餐桌","A Table Seen through the Window"],"878c8be6983fd556be92":["楼影之上的晚霞","Evening Glow above the Rooftops"],"e2b95cfb36f1ede4f40d":["云在屋顶之间","Clouds between the Rooflines"],"b14cec5b5c4354654833":["旗列尽头的高楼","A Tower beyond the Flags"],"a18ed3290b5ee4206a69":["蓝天里的五星红旗","The Chinese Flag against Blue"],"c8e1c28596e6690fca79":["绿树前的玻璃挂饰","Glass Ornaments before the Trees"],"181d4e7c449bc2761bf7":["水波中的两朵花","Two Lilies amid Ripples"],"981d7dfa56b37bbe3e9a":["叶间的浅黄睡莲","A Pale Yellow Lily among Leaves"],"bd4309aba21ab35c4b1b":["枯荷与水面","A Withered Lotus above the Water"]});
Object.assign(editorialTitles,{"151a16dec8e1423e1c14":["灯火通向山影","Lights toward the Hills"],"2a259f54d1a371fec42d":["书架尽头的一隅","A Corner at the End of the Shelves"],"701c0434e57055f75d5b":["耳机里的片刻","A Moment with Headphones"],"4cb94599ee83125f0565":["蓝夜里的窗光","Windows Lit against the Blue"],"be4a9a1f2c3c2e4583a6":["夜色与水洼里的灯","Lights Reflected in a Puddle"],"974451134d937b4609aa":["庭院里的一方绿","A Patch of Green in the Courtyard"],"d49ebf3985c44c33c74c":["暮色中的广场","A Square at Blue Hour"],"8363afddee9fef7aabba":["灯亮在长廊","Lights along the Walkway"],"adc463eb41620eb66ceb":["廊桥与台阶","A Walkway and a Flight of Steps"],"fa68dbcd8be5fa10cf3d":["红色书架的间隔","Between the Red Shelves"],"9a870e42e1fa837655cf":["灯光照亮入口","Light at the Entrance"],"bbcb491f2e904b4a8b9d":["山边正在生长的楼宇","Buildings Taking Shape by the Hills"],"4b1c196b82b1c02a2423":["山林与城市之间","Between the Hills and the City"],"14faccca3dab253149cc":["树丛中的亭","A Pavilion among the Trees"],"ca057281bc42d43c5edb":["暮色中的楼群","Buildings beneath an Evening Sky"]});
// Featured photographs: descriptions follow the visible frame, without inferred identities or events.
Object.assign(descriptions, {
  "dbcd5d19e112bc11eabe": ["暮色渐深，楼宇的灯光沿着水岸亮起。远处的行人与开阔的广场，让夜晚有了尺度。", "As evening deepens, lights come on along the water. Distant figures give the open square its sense of scale."],
  "cc0e7f551f3814b9bdff": ["掌声里，一张笑脸转向身旁的人；学位帽与人群将这一刻围拢。", "Amid the applause, a smiling face turns towards a companion, framed by caps and the crowd."],
  "8304ad8e79c1e0cc5179": ["暗色背景中，荷花的粉白花瓣舒展开来，边缘留着柔和的光。", "Against a dark background, pale pink lotus petals open into the soft light."],
  "7281c682a8d488c3debb": ["云隙透出的暖光落在楼宇之间，天色与建筑一同映入水面。", "Warm light breaks through the clouds between the buildings, reflected with the sky in the water."],
  "ed179413f9e82153e895": ["一道白色楼梯斜穿红墙，树影在墙面缓缓铺开。", "A white stair cuts across a red wall, where soft shadows from the trees fall."],
  "2fa2f726647ea2221d3a": ["一枝粉色花苞立在柔暗的背景前，细长的茎托起将开的形状。", "A pink bud stands against a quiet, dark background, poised on its slender stem."],
  "9d9bb007d679067ff5ec": ["台阶上，学位帽飞向空中，人群跃起的动作定格在同一刻。", "On the steps, graduation caps rise above the crowd as people leap into the air."],
  "403700e52bfa030a0bec": ["微光掠过叶缘，深浅交叠的绿留下近乎抽象的层次。", "A glimmer traces the edge of a leaf; overlapping greens become an almost abstract study in light."],
  "b9c159dfc930bbf7dd5c": ["暖光照亮水边的楼宇与树木，倒影将校园轻轻延伸到另一侧。", "Warm light touches buildings and trees, their reflections extending the campus across the water."],
  "bd067688d98b9ea44edb": ["从高处俯看，红灯笼与长长的影子落在铺地上，形成安静的节奏。", "Seen from above, red lanterns and their long shadows mark a quiet rhythm across the paving."],
  "02c2e520c44bf73149f0": ["荷叶与细茎立在水中，金色的反光环绕着它们。", "A lotus leaf and slender stems stand in the water, surrounded by a golden reflection."],
  "74a73d5be83f4708fb5e": ["白色弧线层层起伏，阳台与窗格在重复中显出建筑的韵律。", "White curves rise and fall in layers; balconies and windows give the building its rhythm."],
  "3a25aef83da4444a2409": ["俯视的画面里，一条小船停在荷叶之间，水面留出大片安静的空间。", "Seen from above, a small boat rests among lotus leaves, surrounded by open water."],
  "dc78a7cdd9af7b8abea5": ["夜色衬出建筑的层叠轮廓，一格格窗与暖光让立面有了深度。", "At night, warm light picks out the building's layered façade and rows of windows."],
  "67442937f2ce4598e33e": ["一朵深色荷花立在金色背景前，花瓣的轮廓从柔焦的叶影中浮现。", "A dark lotus stands before a golden background, its outline emerging from softly blurred leaves."],
  "5b157ba62181032ebf66": ["宽阔的山谷在暖色天光下铺展，楼群与远山隐现在层层绿意之间。", "A broad valley opens beneath warm light, with buildings and distant hills appearing between layers of green."],
  "f1f0072d38b8d368513f": ["暖光勾勒出雕塑舒展的线条，草地、树木与楼宇围成它所在的空间。", "Warm light traces the sculpture's sweeping lines, framed by lawn, trees and buildings."]
});
Object.assign(editorialTitles, {"e60e49bad5f408857390": ["叶影之中", "A Lotus among Leaves"]});
Object.assign(descriptions, {"e60e49bad5f408857390": ["一朵粉色荷花在深色叶影前舒展。", "A pink lotus opens against the dark leaves."]});
// Round 144: independently reviewed archive additions.
Object.assign(editorialTitles, {"e97f8d24c305277c276f": ["一朵紫睡莲", "A Purple Water Lily"], "640f0c181f8408b79831": ["窗框里的楼梯", "A Stairway in the Frame"]});
Object.assign(descriptions, {"e97f8d24c305277c276f": ["紫色花瓣在绿叶之间舒展，花蕊明亮。", "Violet petals open among green leaves around a bright centre."], "640f0c181f8408b79831": ["木质窗框之内，白色楼梯斜穿开阔的室内空间。", "Within a wooden frame, a white stairway crosses the open interior."]});
// Round 147: a close view of a water lily and its visitor.
Object.assign(editorialTitles, {"29da7690d67efcda6a0b": ["花心访客", "A Visitor at the Water Lily"]});
Object.assign(descriptions, {"29da7690d67efcda6a0b": ["一只蜜蜂停在紫色睡莲的花心。", "A bee rests at the centre of a purple water lily."]});
// Round 142: bilingual captions reviewed against the photographs.
Object.assign(descriptions, {
  "ce9fb7b57d4cfb58a510": [
    "斜射日光落在桌面与墙上，几个人围坐在光影之间。",
    "Slanting sunlight falls across the tables and wall as a small group sits together."
  ],
  "30dbe7dec978763936a2": [
    "夜色里，一扇扇窗透出暖光，室内的人影依稀可见。",
    "Warm light glows through the windows at night, with figures faintly visible inside."
  ],
  "94406a586f7c045db93a": [
    "红砖地面上一明一暗，方形花池和树木立在光里。",
    "Light and shadow divide the red paving around a square planter and tree."
  ],
  "f336fe85798cf01710d2": [
    "枝叶与树干构成前景，围挡后方的建筑工地仍在变化。",
    "Branches and a tree trunk frame the construction site beyond the barrier."
  ],
  "5bfc5d39b6e21108771c": [
    "几位身着学位服的人走出门廊，彼此相望，笑意自然。",
    "A group in academic dress walks through a doorway, exchanging glances and smiles."
  ],
  "53a44405a096c0669b12": [
    "施工中的楼宇横亘在山前，远处城市的轮廓从山后升起。",
    "Buildings under construction stretch before the wooded hills, with the city rising beyond."
  ],
  "049d3549e5db04c0c4fb": [
    "从高处俯看，树木与道路排列在楼宇之间。",
    "From above, roads and rows of trees run between the buildings."
  ],
  "3aad6129707ea74defe2": [
    "俯瞰路口，斑马线与转弯的道路勾出清晰的几何。",
    "Seen from above, a crossing and curving roads trace a clean geometry."
  ],
  "65d567f76edcd876acc5": [
    "台阶通向楼前广场，校徽居于立面中央。",
    "Steps lead to the square, with the university emblem displayed on the building’s façade."
  ],
  "f382848fe7813bcab657": [
    "蓝色天光下，楼群间的道路伸向远处的城市。",
    "Under a blue sky, a route between buildings leads the eye towards the distant city."
  ],
  "da1db07db2bf9024472a": [
    "蓝色天光下，廊桥斜穿画面，伸向一侧楼宇。",
    "Beneath a blue sky, an elevated walkway cuts diagonally towards the buildings."
  ],
  "a13f20ebf6bb5361459b": [
    "水岸边，红花与远处的楼宇相映，倒影铺展在水面。",
    "By the water, red flowers stand before distant buildings and their reflections."
  ],
  "ffb5325b3b890a432228": [
    "大片天空与池水之间，白色楼宇分列两侧。",
    "White buildings stand on either side of a pool beneath an expansive sky."
  ],
  "a9f01dc5607b0f4a9514": [
    "白楼、绿树和池边的石块倒映在水面，圆形门洞居于远处。",
    "White buildings, trees and stones reflect in the water, with a circular opening in the distance."
  ],
  "7e6971e3e833c423a267": [
    "入夜后，楼宇、树木与步道在点点灯光中显出层次。",
    "After nightfall, lights reveal the layers of buildings, trees and paths."
  ],
  "c4ecded625504686f694": [
    "从高处望去，灯火沿道路延伸，楼宇与远山隐入夜色。",
    "From above, lights follow the road past buildings towards the dark hills."
  ],
  "034e4df80587a754c526": [
    "夜色下，明亮的步道延伸在楼群之间，远处是城市的灯火。",
    "At night, a lit walkway runs between buildings towards the lights of the city."
  ],
  "70a14528930fdacacf4b": [
    "红旗沿宽阔的步道排列，远处的人影为画面留下尺度。",
    "Red flags line a broad walkway, where distant figures give the scene its scale."
  ],
  "4f342d1d73768d5d7bcc": [
    "水岸边一排花盆映入水中，红色花朵与墙面上的影子相呼应。",
    "A row of potted flowers reflects in the water, their red blooms echoing shadows on the wall."
  ],
  "f7d37fffef109addb785": [
    "树影落在浅色墙面上，树下的花盆与水中倒影形成安静的对照。",
    "A tree casts its shadow on a pale wall above flowerpots and their reflections."
  ],
  "c4c4626a7d55ba8e859c": [
    "一人走过水边步道，栏杆和楼宇的线条映在水面。",
    "A person walks beside the water, where railings and buildings appear in reflection."
  ],
  "5b917013c83203b72bbd": [
    "行人沿水岸走过，墙面的竖线与水中倒影平行展开。",
    "People walk beside the water, against a rhythm of vertical lines and reflections."
  ],
  "af646d0dfc6ae8bf3fa4": [
    "楼宇与树木的倒影铺满水面，线条随着波纹轻轻起伏。",
    "Reflections of a building and trees fill the water, their lines gently rippling."
  ],
  "87675666202b343cc811": [
    "晴空下，楼宇与树木映入平静的水面。",
    "Under a clear sky, buildings and trees are mirrored in still water."
  ],
  "9b6cd38e0fb6f59b43a7": [
    "一枝蓝色花苞从水面升起，周围是柔焦的圆形叶片。",
    "A blue bud rises above the water, surrounded by softly blurred round leaves."
  ],
  "9a0c8eaa9f34b1dd7feb": [
    "长桌前，人们各自专注于手边的书本与屏幕。",
    "At long tables, people concentrate on their books and screens."
  ],
  "5563292592d7f40b671b": [
    "俯瞰楼宇的屋顶与连廊，建筑在道路和山林之间展开。",
    "An aerial view reveals rooftops and walkways arranged between the road and wooded hills."
  ],
  "5e36cbd0845f9ed7f7db": [
    "红亭立在草地边缘，阳光穿过周围的树木。",
    "A red pavilion stands by the lawn, with sunlight filtering through the trees."
  ],
  "111e661439a00f811de9": [
    "水面映着层叠的楼宇，窗格与立面组成有序的节奏。",
    "Layered buildings reflect in the water, their windows forming a measured rhythm."
  ],
  "be9b745d2234c61a8729": [
    "从高处俯看，树枝的影子横落在道路上。",
    "Seen from above, delicate tree shadows stretch across the road."
  ],
  "9cd036711af569993f88": [
    "远处的城市与山脉铺展在蓝天下，前景是连绵绿意。",
    "A city and distant mountains unfold beneath a blue sky, beyond a foreground of green."
  ],
  "09b227092cf73ba906eb": [
    "低照的日光越过山林与楼群，远方的城市隐入明亮天际。",
    "Low sunlight reaches across wooded hills and buildings towards a bright horizon."
  ],
  "835efc0baf4390f18ad4": [
    "日光落在山林与远处的楼群上，画面从绿意延伸至天际。",
    "Sunlight falls across wooded hills and distant buildings, stretching towards the horizon."
  ],
  "df76d0dae4073b46c6f3": [
    "城市与楼群在高处视野中展开，近处山林仍留在阴影里。",
    "The city and buildings spread out from a high vantage point, with nearby woods in shadow."
  ],
  "de3e51c70054ce1f0cd1": [
    "灰色天幕前，建筑转角与路灯勾出简洁的轮廓。",
    "Against a grey sky, a building corner and streetlights form spare silhouettes."
  ],
  "3dac1b8dfd0820f06117": [
    "水面泛起涟漪，植物的倒影与细线在波纹中渐渐模糊。",
    "Ripples soften the reflection of a plant and slender lines on the water."
  ]
});
function titleFor(p){return (editorialTitles[p.id]||titles[p.name])?.[english?1:0]||`No. ${shortIds.get(p.id)||p.id.toUpperCase()}`}
const themes=[
  {
    "zh": "山谷与建筑",
    "en": "Architecture in light",
    "intro": "从山谷的宽阔轮廓到建筑与水面的暮光，沿着光线看见校园的空间。",
    "introEn": "From the contours of the valley to buildings reflected at dusk, follow the light through campus.",
    "names": [
      "2017.9.8港中大深圳建筑 (35 - 54).jpg",
      "2016.12.8港中大航拍 (92 - 100).jpg",
      "2017.12.8港中大 地拍航拍 夜 (35 - 62).jpg",
      "1K1A9406.jpg",
      "PANO0015.jpg",
      "2019.12.8港中大建筑 夕阳  (105 - 167).jpg",
      "2019.12.8港中大建筑 夕阳  (143 - 167).jpg",
      "2015.1.16香港中文大学（深圳）  (3 - 26).jpg",
      "2017.12.8港中大 图书馆 (5 - 28).jpg",
      "华师附1-3-25.jpg"
    ]
  },
  {
    "zh": "万物有时",
    "en": "The living landscape",
    "intro": "花与叶、光与水，从不同的角度，看见校园细微而鲜活的生命。",
    "introEn": "Flowers and leaves, light and water: quiet details of a living campus, seen from different perspectives.",
    "names": [
      "2021.7.11 上午 港中大荷花 (74 - 196).jpg",
      "_D6I1369.jpg",
      "2021.7.11 上午 港中大荷花 (153 - 196).jpg",
      "1K1A7925.jpg",
      "1K1A8016.jpg",
      "DSC04303.jpg",
      "DSC07089-2.jpg",
      "1K1A6494.jpg",
      "DSC04480.jpg",
      "2021.7.11 上午 港中大荷花 (15 - 196).jpg",
      "2021.7.11下午港中大荷花 (13 - 108).jpg",
      "2021.7.11 航拍港中大荷花 (57 - 114).jpg",
      "2020.11.5港中大图书馆随拍 (54 - 134).jpg",
      "2021.7.11下午港中大荷花 (8 - 108).jpg",
      "DSC07095-2.jpg"
    ]
  },
  {
    "zh": "色与纹理",
    "en": "Colour and texture",
    "intro": "墙面、栏杆、灯影与倒影，让熟悉的校园显现出另一种秩序。",
    "introEn": "Walls, railings, shadows and reflections reveal another kind of order in familiar places.",
    "names": [
      "2019.12.9港中大 上园 (24 - 280).jpg",
      "1K1A8196.jpg",
      "2021.2.3港中大 建筑随拍 (28 - 77).jpg",
      "DJI_0385-编辑.jpg",
      "1K1A9324.jpg",
      "2021.2.3港中大 建筑随拍 (41 - 77).jpg",
      "2023.11.21港中大上园建筑 (141 - 161).jpg",
      "2023.11.21港中大上园建筑 (148 - 161).jpg",
      "2017.12.4港中大建筑 (46 - 55).jpg",
      "2015.1.16香港中文大学（深圳）  (15 - 26).jpg",
      "2023.4.27cuhksz碎片 (118 - 237).jpg"
    ]
  },
  {
    "zh": "相遇的时刻",
    "en": "Moments together",
    "intro": "在光里相聚，在欢笑中同行：校园的温度，藏在人与人的瞬间。",
    "introEn": "Gathered in the light, sharing a smile: the warmth of a campus lives in moments together.",
    "names": [
      "2016.11.19港中大首届毕业典礼 (132 - 216).jpg",
      "2015.1.16香港中文大学（深圳）  (4 - 26).jpg",
      "DSC07413.jpg",
      "2016.11.19港中大首届毕业典礼 (151 - 216).jpg",
      "2018.3.11港中大（深圳）学生群像 (209 - 321).jpg",
      "DSC02453.jpg",
      "DSC02849.jpg",
      "2019.12.7港中大图书馆 (139 - 140).jpg"
    ]
  }
];
function buildThemes(){const target=$('#theme-cards');target.replaceChildren();themes.forEach((t,i)=>{const seen=new Set();const works=t.names.map(n=>data.find(p=>p.name===n)).filter(p=>p&&!seen.has(p.id)&&seen.add(p.id));if(!works.length)return;const b=document.createElement('button');b.className='theme-card';b.type='button';const img=document.createElement('div');img.className='theme-picture';if(t.zh==='万物有时'){img.classList.add('theme-diptych');for(const [id,alt] of [[13543,'飞鸟掠过建筑'],[13579,'月亮升过楼顶']]){const image=document.createElement('img');image.src=`previous/plates/l-${id}.jpg`;image.alt=alt;image.loading='lazy';img.append(image)}}else img.style.backgroundImage=`url("archive/full/${works[0].id}.webp${assetVersion(works[0].id)}")`;const no=document.createElement('span');no.className='theme-num';no.textContent=String(i+1).padStart(2,'0')+' / WAYS OF SEEING';const title=document.createElement('h3');title.textContent=copy(t.zh,t.en);const desc=document.createElement('p');desc.textContent=copy('浏览主题精选','Explore this selection');const arrow=document.createElement('span');arrow.className='theme-arrow';arrow.textContent='↗';b.append(img,no,title,desc,arrow);b.addEventListener('click',()=>openTheme(t,works));target.append(b)})}
function chapterLayouts(works){
  // Pair consecutive works only when their orientations and proportions are compatible.
  const layouts=works.map(()=>null);if(!works.length)return layouts;layouts[0]='hero';
  let solo=0;
  for(let i=1;i<works.length;){
    const a=works[i],b=works[i+1],ra=a.width/a.height,rb=b&&b.width/b.height;
    if(b&&Number.isFinite(ra)&&Number.isFinite(rb)&&(ra>=1)===(rb>=1)&&Math.max(ra,rb)/Math.min(ra,rb)<1.4){layouts[i]=layouts[i+1]='pair';i+=2}
    else{layouts[i]=solo++%2?'solo-right':'solo-left';i++}
  }
  return layouts;
}
function openTheme(t,works){
  const dialog=$('#chapter-dialog');
  $('#chapter-kicker').textContent=copy('PHOTOGRAPHIC NOTES / 观看路径','PHOTOGRAPHIC NOTES / WAYS OF SEEING');
  $('#chapter-title').textContent=copy(t.zh,t.en);$('#chapter-intro').textContent=copy(t.intro,t.introEn);
  dialog.classList.toggle("book",!!t.hundred);bookTools.hidden=!t.hundred;if(t.hundred)prepareBook();const container=$('#chapter-images');container.replaceChildren();const layouts=chapterLayouts(works);
  works.forEach((p,i)=>{
    const b=document.createElement('button');b.type='button';b.className='chapter-image chapter-image--'+layouts[i];
    const im=document.createElement('img');im.src=`archive/full/${p.id}.webp${assetVersion(p.id)}`;im.alt='';im.loading=i?'lazy':'eager';im.decoding='async';
    if(p.width&&p.height){im.width=p.width;im.height=p.height}
    const caption=document.createElement('span');caption.className='chapter-caption';
    const name=document.createElement('span');name.textContent=titleFor(p);
    const date=document.createElement('span');date.textContent=p.year||copy('年份待核实','Year unverified');caption.append(name,date);
    b.setAttribute('aria-label',titleFor(p)+' · '+date.textContent+copy('，查看大图',' — view photograph'));
    b.append(im,caption);b.addEventListener('click',()=>{lastFocus=b;viewing=works;showPhoto(i);viewer.showModal();document.body.style.overflow='hidden'});container.append(b)
  });
  if(t.hundred)printBook(container,works);if(!dialog.open)dialog.showModal();dialog.scrollTop=0;if(t.hundred)markFolio();
}
// Round 129: bilingual titles reviewed against the photographs.
Object.assign(editorialTitles,{"816b640b98ba9e93983a":["一花浮叶间","A Flower among Floating Leaves"],"667aebbdbe6c009bfdf0":["转角的台阶","On the Turning Stair"],"547a369898a25d3d425b":["木格上的字","Words on the Wooden Screen"],"0352eebd2ac7bde0304f":["绿枝与立面","Green Branches against the Facade"],"7a3d9724ad5592edcadc":["楼间入口","An Entrance between Buildings"],"9eb1766656322780ce56":["框住的庭院","A Courtyard in the Frame"],"a3a70d8fb5bd40066266":["一簇黄色的小花","A Cluster of Yellow Flowers"],"96f4e2aa8efa1aea40e7":["枝头的粉玫瑰","A Pink Rose in Bloom"],"6d36f89d83d39fc4d04c":["楼下见园","A Garden beneath the Building"],"1751e427093157d905dc":["枝叶下的路","A Path beneath the Branches"],"09d640ba4442b47c599c":["交错的色带","Bands of Colour"],"f50e8953536aa512755f":["红墙的节奏","Rhythm in a Red Wall"],"622f7618a65f5297504a":["树梢后面的白楼","White Buildings beyond the Trees"],"34dad3179f7d0f74cd1e":["树长在平台之间","Trees between Terraces"],"8b72361a58d8583446e4":["水边的树影","A Tree Reflected at the Water’s Edge"],"da716fb1b7b88dd9d6f2":["俯瞰林间楼群","Buildings among Trees, Seen from Above"],"02239f3c3ae91d48a7bd":["楼宇、山与远城","Buildings, Hills and the City Beyond"],"b6dac913b199d72be23e":["屋顶与天际线","Rooftops and the Skyline"],"d98279805098c13d9d05":["楼群相望","Buildings across the Green"],"7506db31aa32b9fa80fd":["向城市望去","A View towards the City"],"c44a2e781e06c67c3dab":["道路通向城中","A Road Leading into the City"],"309ff557d61ab852bb30":["檐下的跑道","The Track beneath the Roof"],"0851e72b60b8d3c56824":["草地与长楼","Lawn beside the Long Building"],"a63cd96a8f4831174c59":["球场上的人","On the Indoor Courts"],"de200ba29aade8ce34c0":["乒乓球台旁","Beside the Table Tennis Tables"],"df534f7a6b335a1b91b1":["云下的塔楼","A Tower beneath the Clouds"],"a1d52c09cdd0a9b9416a":["跑道边的色块","Planes of Colour beside the Track"],"7b3e07749b8072985c16":["高处的操场","The Playing Field from Above"],"84d3424d153165d791c0":["路网与楼群","Roads and Buildings from Above"],"e55a5d46a5554d3f723c":["山林与楼宇之间","Between Woodland and Buildings"],"bd490e705f4418019f26":["山谷里的校园","A Campus in the Valley"],"d3288dd2692cabea8d77":["山边的场馆","Fields and Buildings by the Hills"],"5db388aee26c9e315957":["水面上的叶","Leaves above the Water"],"ea0bc7914f72e4bc98da":["枝头小憩","A Bird Resting on a Branch"],"e119143174703052c208":["月在楼旁","The Moon beside the Building"],"88eb22d6bc5038cd14ab":["从门廊走来","Walking through the Gateway"],"77c16e7e2b5096075132":["花树下同行","Walking beneath the Flowers"],"8597c93e5be690f0f334":["广场上的同行","Together across the Square"],"261b00c62c3ce2c9ae77":["路上两人","Two People on the Path"],"7e752c6bfbe1c553eebe":["穿过廊下","Across the Covered Walkway"],"df35cf68b4cb39318946":["廊下的行人","Figures beneath the Columns"],"f87edd72798f0e2279f6":["林荫路上的身影","A Figure on the Tree-lined Path"],"cea5cfbbdc85887d905c":["倒映的身影","A Figure in Reflection"],"c8ade5d59e2cdbda4049":["书房一隅","A Corner among Books"],"ae7c257a40da7a3c5073":["楼梯下的空间","Beneath the Staircase"],"f75f2919095fe3497b0a":["一朵云与栏杆","A Cloud above the Railing"],"79e5b3ae94225e4531fd":["窗前的座位","Seats by the Window"],"85e07b663ebf19833071":["框中的楼梯","A Staircase within a Frame"],"480665525bf6302b78c4":["书架之间","Between the Bookshelves"],"5741afa8ca8a162eb384":["落在墙上的影","Shadows across the Wall"],"b0ee5751621b6be5bcff":["水面上的枯叶","A Dry Leaf above the Water"],"264d3388228b0bcf7672":["荷叶上的一滴水","A Drop on a Lotus Leaf"],"9f1c1dce9683ba92ff8b":["层层书墙","Curves of Books"],"67fb3d0af8fdfb465aea":["楼梯与书墙","Stairs beside the Wall of Books"],"6372f7b9ddffbec9af37":["从高处看书墙","A Wall of Books from Above"],"14a9afe90e8d6a4ca941":["书架旁的楼梯","Stairs beside the Shelves"],"3197c771f1c120c5f76c":["书架尽头的光","Light at the End of the Shelves"],"26803af6c3a289b62357":["窗边长桌","Long Tables by the Windows"],"b1fb3f5b7fdab30a8690":["书墙前的长桌","Long Tables before the Books"]});
// Round 135: titles based on visual review of the remaining archive works.
Object.assign(editorialTitles,{"427a649b7b4587c313f3":["环映霞光","A Campus in the Round: Evening Light"],"92a80ae08307447df573":["环映天光","A Campus in the Round: Daylight"],"cb61b490121e7b8071f7":["夜色里的楼与水","Buildings and Water after Dark"],"cbb5b0dc48e425c6fa35":["掌声之间","A Moment of Applause"],"b0fa0d1b3cc1a79fa3b7":["花前相聚","Gathered among Flowers"],"089485737daa95a76aec":["从校名前走来","Walking from the University Sign"],"0f9d7b71f4febc897a04":["走过与停留","Passing By, Staying Awhile"],"5a19249a8793584f05d2":["校名墙前的交谈","Conversation by the University Sign"],"e6a02f6361c19bc41907":["草地上的相聚","Together on the Lawn"],"cce45575a8c9611eaf4d":["镜头前的笑容","A Smile for the Camera"],"04a942c29afb92fca7f6":["草地上的谈笑","Laughter on the Grass"],"c9fb04cec32bd1d19cbc":["转向彼此","Turning towards One Another"],"a089c5e0720c8fcea103":["共读一页","Sharing a Page"],"c3ff930e6105cc039f48":["奔向镜头","Running towards the Camera"],"66c58c440a1935bb46e1":["花丛前的合影","Together before the Flowers"],"147b8dfe7ec79b2aa0fc":["校名石前的毕业照","Graduation by the University Stone"],"a0947794c1219a9647eb":["背景墙前的合影","A Group before the Backdrop"],"90d227f30d8566129f78":["毕业时分，坐在一起","Seated Together at Graduation"],"f6f7627bb91a44f4c1e9":["书墙前的座椅","Seats before a Wall of Books"],"97e28ef83fd0f24f0328":["开阔的阅览空间","An Open Reading Room"],"fdc57d57cf8343eec2c8":["书馆一隅","A Corner of the Library"],"eefe40d6204748a68607":["书墙下的座椅","Beneath the Wall of Books"],"38159f032f4ad4493603":["沿着书架望去","Along the Bookshelves"],"2cd67c1e732112126636":["光落在阅览区","Daylight across the Reading Room"],"8362fd6d7e46c26cf507":["窗边的长桌","Long Tables by the Windows"],"3ae8220a917422e0d98c":["书架之间","Between the Shelves"],"d3dd974afa522169e71d":["一室书香","A Room of Books"],"a1f0b8332be8c1b6bde8":["书墙与转折的楼梯","A Staircase among the Books"],"86a9144c1a40756eb9f2":["跃入晴空","A Leap beneath the Sky"],"47504e65ba06842c2da8":["走下台阶","Descending the Steps"],"ac6856819fcfee00e74f":["台阶上的屏幕","A Screen on the Steps"],"5551b02876232a6b6126":["长桌边的讨论","A Conversation at the Long Table"],"e12dfcbc51cad4895c1b":["书架前的合影","Together before the Bookshelves"],"3487d23f66815543f40d":["书页与光","Pages in the Light"],"ea9807cedf11ffe00d11":["运动间隙的笑容","A Smile between Exercises"],"6e585a06194f05c2844e":["伸展","Stretching Out"],"3970b3ca89ee68d325be":["球与身体的平衡","Balancing with the Ball"],"bc865f8664de48bb705c":["运动之后的交谈","A Conversation after Exercise"],"9b4dd614c81f07decf48":["坐下来聊聊","Sitting Down Together"],"d8bb2709ea1d3ee439d4":["书架前的一隅","A Quiet Place by the Shelves"],"e30f59ba1208f6c73443":["楼前合影","A Group before the Building"],"77df9a9a76f2ac24af58":["水边新绿","New Green by the Water"],"c3fb4fc7c04eef8eb629":["倒影里的栏杆","A Railing in Reflection"],"f9dd23708ae0d716677d":["台阶前的毕业时刻","A Graduation Moment on the Steps"],"e168a27528f4a62827fc":["树荫里的合影","Together beneath the Trees"],"2c823a057a1d4e3d083d":["亭中一人","Within the Pavilion"],"588ab026390a49d11bd4":["亭与身影","A Figure in the Pavilion"],"5268ef74b2944310c84f":["书架间的目光","A Glance between Bookshelves"],"29bd417a8847639b0ce9":["倚书而立","Standing among the Books"],"cc4e74cebea24c8eec37":["书架旁的阅读","Reading beside the Shelves"],"c2366305781e6614a828":["水边的身影","A Figure by the Water"],"1e6389fb43506243248a":["水边合影","Together by the Water"],"def7d845ee21949d33c5":["荷茎的纹理","The Texture of Lotus Stems"],"0f7415a4b73acf4988f1":["暗处含苞","A Bud in the Half-Light"],"56166544fcbd66538fb7":["暗色里的荷花","A Lotus in the Dark"],"76e88198a886553d36f1":["一叶承珠","Water Beads on a Leaf"],"2f985efa586198e7dcc2":["叶上一汪","Water Held by a Leaf"],"928b535cf290a7bdaeab":["荷叶与水痕","Water Marks on a Lotus Leaf"],"a8cbff16f62465047c26":["聚散的水珠","Droplets Gathered and Apart"],"5d8bdaa7008911a29eb6":["一滴水的轮廓","The Outline of a Drop"],"baf1694d1e0768a89398":["水珠的弧光","A Curve of Light in a Drop"],"7c1d990da979b574b154":["三滴水","Three Drops of Water"],"bd972256190870d1f7a2":["荷苞初立","A Lotus Bud Stands"],"7845698d7c794165388c":["叶间点点","Drops across a Leaf"],"eb7ed38e89d40a04b3a2":["长桌上的灯光","Light over the Reading Tables"],"ad0e20a24406444cf07e":["灯下的阅读","Reading beneath the Lamp"],"ac953729b69737962d6a":["书架间的阅读","Reading beyond the Shelves"],"9ee2490ba4160b774889":["阅览桌前","At the Reading Table"]});
Object.assign(editorialTitles,{"bb4c5248e370e8cbcc30":["楼影与天光","Concrete against the Sky"],"0aab7618a6af856b4bc7":["拱中有光","Light beneath the Arch"],"69c0907d1d7eb23caff1":["阶与光","Light on the Stairs"],"ed179413f9e82153e895":["红墙与斜影","A Slant of Shadow on Red"],"74a73d5be83f4708fb5e":["弧线之间","A Rhythm of Curves"],"4a063a66878b5ff64cd7":["门内与门外","At the Threshold"],"b99258a74534a852e518":["笑语同行","Laughter Along the Way"],"b0ec6b57b3e823b57879":["笑容并肩","Side by Side, All Smiles"],"3c4d0c5863c5014f4962":["球桌上的专注","Lining Up the Shot"],"bc865f8664de48bb705c":["运动之后的交谈","After the Workout"],"cc0e7f551f3814b9bdff":["掌声之间","A Smile amid the Applause"],"be9b745d2234c61a8729":["树影与道路","Tree Shadows across the Road"],"3aa181fc27fccfc84d10":["绿荫里的亭","A Pavilion in the Shade"],"9d4af27e21b1d080ef05":["蝶落花间","A Butterfly among Flowers"],"af7904c7d00501a561dd":["花苞上的蜻蜓","A Dragonfly on a Bud"],"c9308bc8eb5433ec6411":["叶下游鱼","A Fish beneath the Lotus Leaves"],"403700e52bfa030a0bec":["叶上的光","Light across a Leaf"],"4fc5b0856de85acfa41c":["荷尽留形","After the Lotus Fades"],"bd4309aba21ab35c4b1b":["枯荷与水面","Two Withered Lotus Leaves"],"dbcd5d19e112bc11eabe":["暮色中的灯火","Lights beneath the Evening Sky"],"ce7957c3f3a899ccb939":["灯下廊前","Under the Colonnade after Dark"],"dc78a7cdd9af7b8abea5":["夜色中的窗","Windows after Dark"],"f90781f067fd828e95f7":["灯火的几何","Geometry after Dark"]});
fetch('archive/manifest.json?v='+encodeURIComponent(scriptVersion)).then(r=>{if(!r.ok)throw Error(`HTTP ${r.status}`);return r.json()}).then(list=>{if(!Array.isArray(list))throw Error('Invalid manifest');data=list;for(const p of data)if(plateSizes.has(p.id))[p.width,p.height]=plateSizes.get(p.id);bookWorks=plates.map(([id])=>data.find(p=>p.id===id)).filter(Boolean);buildShortIds(data);$('#total').textContent=data.length.toLocaleString();const years=[...new Set(data.map(x=>x.year).filter(Boolean))].sort((a,b)=>a-b);for(const y of years){let o=document.createElement('option');o.value=y;o.textContent=y;year.append(o);const button=document.createElement('button');button.className='year-link';button.type='button';const label=document.createElement('strong');label.textContent=y;const number=document.createElement('span');number.textContent=String(data.filter(x=>x.year===y).length).padStart(3,'0')+' / PHOTOGRAPHS';button.append(label,number);button.addEventListener('click',()=>{year.value=y;query.value='';filter();$('#archive').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})});$('#year-links').append(button)}if(data.some(p=>!p.year)){const o=document.createElement('option');o.value='unknown';o.textContent=copy('年份待核实','Year unverified');year.append(o)}addSlides();buildThemes();filter();window.initImmersionSections?.(data,{mount:'#immersion-mount',titleFor});handleBookLink()}).catch(err=>{archiveLoadFailed=true;showArchiveError();more.hidden=true;console.error(err)});
$('#page-prev').addEventListener('click',()=>goPage(currentGroup()-1));$('#page-next').addEventListener('click',()=>goPage(currentGroup()+1));$('#page-go').addEventListener('click',()=>goPage(Number($('#page-number').value)));$('#page-number').addEventListener('input',()=>{pageInputDirty=true});$('#page-number').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();goPage(Number(e.currentTarget.value))}});
$('#copy-ref').addEventListener('click',async()=>{const p=viewing[position];if(!p)return;const v='ID '+p.id+'\n'+p.name;try{await navigator.clipboard.writeText(v);viewer.querySelector('.viewer-manual-copy')?.remove();$('#copy-ref').textContent=copy('已复制','Copied')}catch(e){let el=viewer.querySelector('.viewer-manual-copy');if(!el){el=document.createElement('textarea');el.className='viewer-manual-copy';el.readOnly=true;el.setAttribute('aria-label','作品编号和文件名 / Photograph ID and filename');$('.viewer-details').append(el)}el.value=v;el.focus();el.select();$('#copy-ref').textContent=copy('请复制选中文字','Copy the selected text')}});$('#chapter-close').addEventListener('click',()=>$('#chapter-dialog').close());$('#chapter-archive').addEventListener('click',()=>$('#chapter-dialog').close());year.addEventListener('change',filter);query.addEventListener('input',filter);more.addEventListener('click',renderMore);$('#language').addEventListener('click',()=>{english=!english;language()});$('#close').addEventListener('click',()=>viewer.close());$('#prev').addEventListener('click',()=>showPhoto(position-1));$('#next').addEventListener('click',()=>showPhoto(position+1));viewer.addEventListener('close',()=>{document.body.style.overflow='';if(lastFocus)lastFocus.focus()});viewer.addEventListener('keydown',e=>{if(e.target.closest('input,textarea,select,[contenteditable="true"]'))return;if(e.key==='ArrowLeft')showPhoto(position-1);if(e.key==='ArrowRight')showPhoto(position+1)});
language();
})();
