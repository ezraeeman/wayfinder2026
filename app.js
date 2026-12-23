const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const ic={
film:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3Z"/>',
print:'<path d="M6 9V3h12v6M6 17H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M6 14h12v7H6Z"/><path d="M17 12h2"/>',
map:'<circle cx="12" cy="12" r="9"/><path d="m16 8-2.7 5.3L8 16l2.7-5.3Z"/>',
grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
mark:'<path d="M5 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16l-7-5-7 5Z"/>',
book:'<path d="M5 3h12a2 2 0 0 1 2 2v16H6a3 3 0 0 1-3-3V5a2 2 0 0 1 2-2Zm-2 15a3 3 0 0 1 3-3h13M8 3v12"/>',
search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 11v5m0-9v.4"/>',
shuffle:'<path d="M3 6h2c6 0 7 12 13 12h3m-3 3 3-3-3-3M3 18h2c2.4 0 3.8-1.6 5-3.1m4-6C15 7 16 6 18 6h3m-3-3 3 3-3 3"/>',
pointer:'<path d="M4 3l6 17 2.7-7L20 10Z M13 13l7 7"/>',plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',fit:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/>',play:'<path fill="currentColor" d="M6.5 4 20 12 6.5 20Z"/>',pause:'<path stroke-width="4" d="M8 5v14M16 5v14"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>',back:'<path d="m15 6-6 6 6 6"/>',x:'<path d="m6 6 12 12M6 18 18 6"/>',check:'<path d="m4 12 5 5L20 6"/>',link:'<path d="M9 15l6-6m-5-2 2-2a5 5 0 0 1 7 7l-2 2m-3 3-2 2a5 5 0 0 1-7-7l2-2"/>',note:'<path d="m14 6 4 4M4 20l5-1L21 7a3 3 0 0 0-4-4L5 15Z"/>'
}
const icon=k=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ic[k]+'</svg>'
$$('[data-ico]').forEach(n=>n.insertAdjacentHTML('afterbegin',icon(n.dataset.ico)))
const esc=v=>String(v).replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]))
const months='January February March April May June July August September October November December'.split(' ')
const lights=['#ff4d1f','#ff7520','#ff9e22','#ffc21a','#3df2a0','#1fd6e8','#39b1ff','#3d8bff','#8fa6ff','#c9d6ff','#ffb8a0','#ffe9c2']
const entries=issues.map(([n,title,date,url],i)=>({n,title,date,url,month:n===172?6:months.indexOf(date.split(' ')[0]),text:archive[i],summary:summaries[i],id:'e'+n}))
const entry=n=>entries[n-150],linked=n=>threads.filter(t=>t.refs.includes(n))
threads.forEach((s,i)=>{s.id='t'+i;s.c=colours[s.type]})
const primary=n=>threads[({185:8,186:9,187:11})[n]]||linked(n)[0]
const obj=id=>id[0]==='t'?threads[+id.slice(1)]:entry(+id.slice(1))
const attr=(x)=>'style="--c:'+x+'"'
const icoDot=c=>'<i class="dot" '+attr(c)+'></i>'
const monthIssues=m=>entries.filter(e=>m===-1||e.month===m)
const drawer=$('#drawer'),detail=$('#detail'),finder=$('#finder')
let saved={},view='',type=-1,month=-1,scale=1,tx=0,ty=0,w=0,h=0,anim=null,stack=[],current='',term='',archiveMonth=-1,listQ='',mode='all',lastPick=-1,local=true
try{saved=JSON.parse(localStorage.getItem('wf-2026-v1')||'{}')}catch{local=false}
function sync(){try{localStorage.setItem('wf-2026-v1',JSON.stringify(saved))}catch{local=false}if(!local)toast('Notebook storage unavailable. Changes last for this visit.')}
let timer
function toast(s){$('#toast').textContent=s;$('#toast').classList.add('show');clearTimeout(timer);timer=setTimeout(()=>$('#toast').classList.remove('show'),2500)}
const filters=$('#filters')
filters.innerHTML=['All',...plurals].map((s,i)=>'<button data-type="'+(i-1)+'" '+(i?attr(colours[i-1]):'')+'>'+(i?'<i></i>':'')+s+'</button>').join('')
$('#months').innerHTML=months.map((s,i)=>'<button data-month="'+i+'" title="'+s+' · '+monthIssues(i).length+' edition'+(monthIssues(i).length===1?'':'s')+'" aria-label="'+s+'" '+attr(lights[i])+'><i></i>'+s.slice(0,3)+'</button>').join('')
const space=$('#space'),world=$('#world'),markers=$('#markers')
function pan(){
 tx=Math.min(0,Math.max(space.clientWidth-w*scale,tx))
 ty=Math.min(0,Math.max(space.clientHeight-h*scale,ty))
 world.style.transform='translate('+tx+'px,'+ty+'px) scale('+scale+')'
 world.style.setProperty('--inv',1/scale)
 $('#minus').disabled=scale<=1;$('#plus').disabled=scale>=2.4
}
function reset(){scale=1;tx=(space.clientWidth-w)/2;ty=0;pan()}
function zoom(f,x=space.clientWidth/2,y=space.clientHeight/2){
 const n=Math.min(2.4,Math.max(1,scale*f));tx=x-(x-tx)*n/scale;ty=y-(y-ty)*n/scale;scale=n;pan()
}
$('#plus').onclick=()=>zoom(1.3);$('#minus').onclick=()=>zoom(1/1.3);$('#fit').onclick=reset
let drag=null,moved=false
space.onpointerdown=e=>{if(e.button!==0)return;moved=false;drag=[e.clientX,e.clientY,tx,ty,e.pointerId]}
space.onpointermove=e=>{if(!drag||drag[4]!==e.pointerId)return;let dx=e.clientX-drag[0],dy=e.clientY-drag[1];if(Math.abs(dx)+Math.abs(dy)<5&&!moved)return;moved=true;space.classList.add('dragging');space.setPointerCapture(e.pointerId);tx=drag[2]+dx;ty=drag[3]+dy;pan()}
space.onlostpointercapture=space.onpointercancel=space.onpointerup=()=>{drag=null;space.classList.remove('dragging')}
space.addEventListener('click',e=>{if(moved&&e.detail){e.stopPropagation();moved=false}},true)
space.addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey)return;e.preventDefault();const r=space.getBoundingClientRect();zoom(Math.exp(-e.deltaY*.0019),e.clientX-r.left,e.clientY-r.top)},{passive:false})
function choose(typeId){
 stop();type=typeId;month=-1;renderMap();reset()
 if(type!==-1&&w>space.clientWidth){tx=space.clientWidth/2-w*[.20,.50,.798][type];pan()}
}
function visibleThreads(){return threads.filter(t=>(type===-1||t.type===type)&&(month===-1||t.refs.some(n=>entry(n).month===month)))}
function renderMap(){
 $$('#filters button').forEach((b,i)=>{if(i>1){b.lastChild.textContent=innerWidth<=560?['Signals','Patterns'][i-2]:plurals[i-1];b.setAttribute('aria-label',plurals[i-1])}})
 let nodes=visibleThreads(),selected=monthIssues(month).filter(e=>type===-1||nodes.some(t=>t.refs.includes(e.n)))
 let a=[],boxes=[]
 for(const t of nodes){
 const x=t.at[0]*w,y=t.at[1]*h,L=Math.max(19,Math.min(t.line*1.35,t.line*h/550,y-39))
 boxes.push([x,y-L-18,t.title.length*4.9+18,24],[x,y,28,33])
 a.push('<button data-story="'+t.id+'" class="pin" aria-label="'+types[t.type]+' · '+t.title+'" style="--c:'+t.c+';left:'+x+'px;top:'+y+'px;--len:'+L+'px"><i class="ring"></i><b>'+t.title+'</b></button>')
 }
 let occupied=[]
 for(let e of entries){
  let x=0,y=0,i=e.n-150,t=nodes.find(t=>t===primary(e.n))||nodes.find(t=>t.refs.includes(e.n))||primary(e.n)
  for(let k=0;k<110;k++){
   let f=Math.sin(47.52*(i+21)+k*5)*10000,g=Math.cos(i*17.27+k*1.413)*10000
   const u=f-Math.floor(f),z=g-Math.floor(g)
   x=Math.max(.035,Math.min(.965,t.at[0]+(u-.5)*(.235+.003*k)))
   y=landscape.mountain(x,.18+.68*z)
   if(y>.855||y<.12||boxes.some(([X,Y,W,H])=>Math.abs(X-x*w)<W&&Math.abs(Y-y*h)<H)||occupied.some(([X,Y])=>Math.hypot(X-x*w,Y-y*h)<Math.min(57,w/25)))continue
   break
  }
  occupied.push([x*w,y*h])
  if(!selected.includes(e))continue
  a.push('<button class="spark" data-story="'+e.id+'" aria-label="Edition '+e.n+' · '+esc(e.title)+'" style="--c:'+t.c+';left:'+x*100+'%;top:'+y*100+'%"><span style="'+(x<.12?'left:-12px;transform:none':x>.88?'left:auto;right:-12px;transform:none':'')+'"><small>#'+e.n+' · '+e.date+'</small>'+esc(e.title)+'</span></button>')
 }
 markers.innerHTML='<svg id="threads" aria-hidden="true"></svg>'+a.join('')
 $$('#filters button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.type===type))
 $$('#months button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.month===month))
 $('#allYear').setAttribute('aria-pressed',month===-1)
 const card=$('#monthCard');card.hidden=month===-1
 if(month!==-1)card.innerHTML='<div><strong>'+months[month]+' 2026</strong><small>'+(month===6?'July review · 2 Aug':selected.length+' edition'+(selected.length>1?'s':''))+'</small></div><div class="picks">'+selected.map(e=>'<button data-story="'+e.id+'" title="'+esc(e.title)+'" '+attr(lights[month])+'>#'+e.n+'</button>').join('')+'</div>'
 $('#hinttext').textContent=month>=0?'Select a highlighted edition':w>space.clientWidth?'Drag to explore · Tap a point':'Select a point to explore'
}
function fit(force=false){
 if(view!=='explore')return
 const W=Math.max(space.clientWidth,space.clientWidth>730?1000:Math.max(1080,space.clientWidth*2.7)),H=space.clientHeight
 if(!force&&w===W&&h===H){pan();return}
 w=W;h=H;world.style.width=w+'px';world.style.height=h+'px';reset()
 landscape.draw($('#terrain'),$('#glints'),w,h);renderMap()
}
function selectMonth(m){month=m;type=-1;renderMap();reset()
 if(m>=0&&w>space.clientWidth){let t=visibleThreads()[0];tx=space.clientWidth/2-t.at[0]*w;pan()}}
function stop(){if(anim)clearInterval(anim);anim=null;$('#play').innerHTML=icon('play');$('#play').title='Play the year';$('#play').setAttribute('aria-label','Play the year')}
$('#play').onclick=()=>{if(anim){stop();return}
 selectMonth(month<0||month===11?0:month);$('#play').innerHTML=icon('pause');$('#play').title='Pause';$('#play').setAttribute('aria-label','Pause')
 anim=setInterval(()=>{if(month===11){stop();return}selectMonth(month+1)},3100)}
$('#allYear').onclick=()=>choose(-1)
$('#surprise').onclick=()=>{const pool=visibleThreads().filter(t=>t.id!==lastPick);const t=pool.length?pool[Math.floor(Math.random()*pool.length)]:visibleThreads()[0];lastPick=t.id;openStory(t.id)}
markers.onfocusin=e=>{if(!e.target.matches(':focus-visible'))return;let b=e.target.getBoundingClientRect(),r=space.getBoundingClientRect();tx+=Math.max(0,r.left+75-b.left)-Math.max(0,b.right-r.right+75);ty+=Math.max(0,r.top+90-b.top)-Math.max(0,b.bottom-r.bottom+55);pan()}
let resize;new ResizeObserver(()=>{clearTimeout(resize);resize=setTimeout(()=>fit(),100)}).observe(space)
function threadLink(t){return '<button data-story="'+t.id+'" class="chapter" '+attr(t.c)+'>'+icoDot(t.c)+'<span>'+t.title+'</span><small>'+t.refs.length+' editions</small></button>'}
function issueLink(e,show=true){return '<button class="source" data-story="'+e.id+'"><span class="date">#'+e.n+' · '+e.date+'</span><strong>'+esc(e.title)+'</strong>'+(show?'<span class="abstract">'+esc(e.summary)+'</span>':'')+'</button>'}
function saveLabel(id){return saved[id]?icon('check')+'In notebook':icon('mark')+'Add to notebook'}
function actions(id){
 return '<div class="act"><button data-save="'+id+'" title="Add or remove this item from your notebook" aria-pressed="'+!!saved[id]+'">'+saveLabel(id)+'</button><button data-note>'+icon('note')+(saved[id]?.note?'Edit note':'Add note')+'</button><button data-copy="'+id+'">'+icon('link')+'Copy link</button></div><section id="notes" '+(saved[id]?.note?'':'hidden')+'><label for="memo">My note</label><textarea id="memo" rows="3" placeholder="Write a note…">'+esc(saved[id]?.note||'')+'</textarea><div class="split"><small>Stored in this browser</small><button class="chip" data-keep>Save note</button></div></section>'
}
function about(){
 const sections=[
 'Changes that continued through the year, such as the decline in visits from search engines.',
 'Experiments worth following, like Time’s decision to test ads written for AI agents.',
 'Connections across the editions, such as the growing need for experienced editors just as AI takes over some of the work that trained them.'
 ]
 return '<div class="aboutpic"><img src="lens.png" alt="Long exposure over a city at night"></div><h2 class="display">Wayfinder Notebook</h2><p class="lead">How did AI change the way people find, make and pay for news in 2026?</p><p>The map brings together '+entries.length+' editions of Ezra Eeman’s Wayfinder newsletter. Each of the '+threads.length+' stories follows a development across several months and links back to the editions that covered it.</p><h3>How to read the map</h3>'+sections.map((s,i)=>'<p>'+icoDot(colours[i])+' <b>'+plurals[i]+'</b><br>'+s+'</p>').join('')+'<p>Select a label to read a story or a small dot to open an edition. The colours group stories by theme. The height of a point has no statistical meaning. Choose a month to see the editions and stories connected to it.</p><h3>About the archive</h3><p>The stories and summaries draw on issues #150–187 of <em>Wayfinder – The Open Edition</em>. Each edition includes an original passage and a link to the newsletter on LinkedIn. You can also read the final three editions in full here. The July roundup appeared on 2 August.</p><p>Search looks for words in the archive and can match questions to short editorial answers. Add stories and editions to My Notebook as you explore, then export your selection as a PDF. This browser stores your notebook and notes locally.</p><p>The design draws on <em>Out of Sync</em>, the Wayfinder 26–27 report.</p><button class="chip" data-go="editions">Browse all '+entries.length+' editions</button>'
}
// Paragraph numbers keep story extracts anchored to the original newsletter and links.
const selectedPassages={
 185:{main:[3],t1:[23],t8:[3,4],t9:[24],t10:[6,7]},
 186:{main:[16,17],t7:[45],t8:[20,21],t9:[16,17],t10:[20],t11:[47]},
 187:{main:[1,2],t0:[22,23],t1:[27],q2:[25],t3:[15],t6:[64],t9:[36,37],t11:[55]}
}
function section(e,index){
 const {pars,links}=reading[e.n]
 let cursor=pars[index],end=pars[index+1]||e.text.length
 const plain=e.text.slice(cursor,end).trim()
 if(/^[A-Z &]+$/.test(plain))return '<h3>'+esc(plain)+'</h3>'
 let html=''
 for(const [a,b,url] of links){
  if(a<cursor||b>end)continue
  html+=esc(e.text.slice(cursor,a))+'<a target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(e.text.slice(a,b))+'</a>'
  cursor=b
 }
 return '<p>'+html+esc(e.text.slice(cursor,end))+'</p>'
}
function passage(e,fallback,from,hit){
 const layout=reading[e.n]
 if(!layout)return '<div class="excerpt">'+esc(hit||fallback)+'</div>'
 const choices=selectedPassages[e.n]
 const at=hit?e.text.indexOf(hit.replace(/^…|…$/g,'').trim()):-1
 const indexes=at>=0?[layout.pars.findLastIndex(i=>i<=at)]:(choices[from]||choices.main)
 return '<div class="excerpt">'+indexes.map(i=>section(e,i)).join('')+'</div><details class="whole"><summary>Read the full edition</summary>'+layout.pars.map((_,i)=>section(e,i)).join('')+'<button class="chip" data-fold>Collapse edition</button></details>'
}
function editionExtract(s){
 let anchor=s.text.toLowerCase().indexOf(focusTerms[s.n-150].toLowerCase())
 let start=anchor<890?0:Math.max(0,s.text.lastIndexOf('. ',anchor-180)+2)
 let end=s.text.indexOf('. ',Math.max(start+575,anchor+150))
 if(end<0||end>s.text.length-105)end=s.text.length;else end+=1
 const ranges={162:['Six weeks into',' Background Model updates'],171:['Google came prepared',' A recent McKinsey'],172:['Search decline starts',' Reach results |'],173:['Platforms started paying',' Snap | Spotify'],182:['At almost the same moment',' If that feels contradictory']}
 if(ranges[s.n]){
 const [a,b]=ranges[s.n],i=s.text.indexOf(a),j=s.text.indexOf(b,i)
 if(i>=0&&j>i){start=i;end=j}
 }
 return (start?'… ':'')+s.text.slice(start,end)+(end<s.text.length?' …':'')
}
function openStory(id,back=false,hit='',origin=''){
 if(id!=='about'&&!obj(id))return
 stop()
 if(finder.open)finder.close()
 if(!back&&drawer.open&&current!==id)stack.push([current,detail.scrollTop,detail.querySelector('.whole')?.open,detail.dataset.hit,detail.dataset.origin])
 detail.dataset.hit=hit;detail.dataset.origin=origin||stack.at(-1)?.[0]||''
 current=id;$('#back').hidden=!stack.length
 let markup='',s=obj(id),label='About',colour='#d3dcf0'
 if(id==='about')markup=about()
 else if(id[0]==='t'){
 label=types[s.type];colour=s.c
 markup='<div class="kicker">'+icoDot(s.c)+s.refs.length+' linked editions</div><h2>'+s.title+'</h2><p class="lead">'+s.lead+'</p>'+actions(id)+[s.body,s.point,s.closing].map(p=>'<p>'+esc(p)+'</p>').join('')+'<h3>Editions behind this story</h3>'+s.refs.map(n=>issueLink(entry(n))).join('')+'<h3>Related stories</h3>'+s.related.map(i=>threadLink(threads[i])).join('')
 }else{
 label='Edition #'+s.n;colour=primary(s.n).c
 const extract=editionExtract(s)
 markup='<img class="cover" src="covers/'+s.n+'.jpg" alt="Original cover of '+esc(s.title)+'"><div class="kicker">'+s.date+(s.n===172?' · July in review':'')+'</div><h2>'+esc(s.title)+'</h2><p class="lead">'+esc(s.summary)+'</p>'+actions(id)+'<h3>From the edition</h3>'+passage(s,extract,detail.dataset.origin,hit)+'<a class="read" target="_blank" rel="noopener noreferrer" href="'+s.url+'">Read #'+s.n+' on LinkedIn</a><h3>Stories across the year</h3>'+linked(s.n).map(threadLink).join('')+'<h3>More editions</h3>'+[entry(s.n-1),entry(s.n+1)].filter(Boolean).map(e=>issueLink(e,false)).join('')
 }
 $('#dlabel').textContent=label;drawer.style.setProperty('--ac',colour);detail.innerHTML=markup
 if(!drawer.open)drawer.showModal()
 detail.scrollTop=0;$('#close').focus({preventScroll:true})
}
$('#back').onclick=()=>{let [id,top,expanded,hit,origin]=stack.pop();openStory(id,true,hit,origin);if(expanded)detail.querySelector('.whole').open=true;detail.scrollTop=top}
drawer.onclose=()=>{current='';stack=[];if(location.hash.includes('/'))history.replaceState(null,'','#'+view);if(view==='saved')collection();else if(view==='editions')fillList();else if(view==='export')renderNotebookExport()}
$('#close').onclick=()=>drawer.close()
$('#about').onclick=()=>openStory('about')
function escOut(d){d.addEventListener('click',e=>{if(e.target!==d)return;let r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()})}
escOut(drawer);escOut(finder)
function toggle(id){
 if(saved[id]){
  if(saved[id].note&&!confirm('Remove this item and its note from your notebook?'))return
  delete saved[id]
 }else saved[id]={note:''}
 sync()
 if(drawer.open){let b=detail.querySelector('[data-save]');b.innerHTML=saveLabel(id);b.setAttribute('aria-pressed',!!saved[id]);if(!saved[id]){$('#memo').value='';$('#notes').hidden=true}}
 else if(view==='export')renderNotebookExport();else if(view!=='explore')collection()
 if(local)toast(saved[id]?'Added to My Notebook':'Removed from My Notebook')
}
function keepNote(){const note=$('#memo').value.trim();saved[current]={note};sync();const b=detail.querySelector('[data-save]');b.innerHTML=saveLabel(current);b.setAttribute('aria-pressed','true');detail.querySelector('[data-note]').innerHTML=icon('note')+(note?'Edit note':'Add note');if(local){$('#notes small').textContent=note?'Note saved in this browser':'Added to My Notebook';toast('Note saved')}}
function coverCard(e){
 return '<div class="tile"><button data-story="'+e.id+'"><img loading="lazy" src="covers/'+e.n+'.jpg" alt=""><span class="date">#'+e.n+' · '+e.date+'</span><strong>'+esc(e.title)+'</strong></button><button class="save" aria-label="'+(saved[e.id]?'Remove from notebook':'Add to notebook')+' · edition '+e.n+'" data-save="'+e.id+'" aria-pressed="'+!!saved[e.id]+'">'+icon(saved[e.id]?'check':'mark')+'</button></div>'
}
function collection(){
 const savedPage=view==='saved',ids=savedPage?notebookIds():[]
 $('#collection').innerHTML='<div class="collectionHead"><div><h1>'+(savedPage?'My notebook':'Editions')+'</h1><p>'+(savedPage?'Collect the stories and editions that matter to you, and take your own Wayfinder notebook into 2027.':'All '+entries.length+' editions of Wayfinder, from January to December 2026.')+'</p></div>'+(savedPage?'<button class="chip export-primary" data-go="export" '+(!ids.length?'disabled':'')+'>'+icon('print')+' Export PDF</button>':'<div class="searchbox">'+icon('search')+'<input type="search" aria-label="Filter editions" id="listQ" placeholder="Search editions" value="'+esc(listQ)+'"></div>')+'</div>'+(savedPage?'<div class="notebook-meta">'+(ids.length?'<strong>'+esc(notebookCounts(ids))+'</strong>':'<strong>No items yet</strong>')+'<span>Your selection and notes are stored in this browser.</span></div>':'<div class="tags"><button data-archive="-1">Full year</button>'+months.map((s,i)=>'<button data-archive="'+i+'">'+s.slice(0,3)+'</button>').join('')+'</div>')+'<div id="results"></div>'
 if(!savedPage)$('#listQ').oninput=e=>{listQ=e.target.value;fillList()}
 fillList()
}
function fillList(){
 if(view==='saved'){
 const ids=notebookIds()
 $('#results').innerHTML=ids.length?'<div class="notebook">'+ids.map(id=>'<section class="savedrow"><div>'+(id.startsWith('e')?issueLink(obj(id),false):threadLink(obj(id)))+(saved[id].note?'<p>'+esc(saved[id].note)+'</p>':'')+'<button class="notebook-edit" data-edit="'+id+'">'+icon('note')+(saved[id].note?'Edit note':'Add note')+'</button></div><button class="save" data-save="'+id+'" aria-label="Remove '+esc(obj(id).title)+' from notebook">'+icon('x')+'</button></section>').join('')+'</div>':'<div class="empty">'+icon('book')+'<h2>Your notebook starts here</h2><p>Open a story or edition, add it to your notebook and include a note if you like. When your selection is ready, you can export it as a PDF.</p><button class="chip" data-go="explore">Explore the map</button></div>';return
 }
 $$('.tags button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.archive===archiveMonth))
 let list=monthIssues(archiveMonth).filter(e=>[e.title,e.n,e.summary,e.text].join(' ').toLowerCase().includes(listQ.trim().toLowerCase().replace(/^#/,'')))
 $('#results').innerHTML=(archiveMonth===6?'<p class="july">The July roundup was published on 2 August.</p>':'')+(list.length?'<div class="tiles">'+list.map(coverCard).join('')+'</div>':'<div class="empty"><p>No matching editions</p><button class="chip" data-clear>Clear filters</button></div>')
}
function route(){
 stop();if(drawer.open)drawer.close();if(finder.open)finder.close()
 const [dest,id]=location.hash.slice(1).split('/')
 view=['saved','editions','export'].includes(dest)?dest:'explore'
 document.title=view==='export'?'My Wayfinder Notebook 2026':'Wayfinder Notebook 2026 · The year in signals'
 $$('nav a').forEach(a=>a.hash==='#'+(view==='export'?'saved':view)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
 $('#explore').hidden=view!=='explore';$('#collection').hidden=!['saved','editions'].includes(view);$('#export').hidden=view!=='export'
 if(view==='explore'){fit();renderMap()}else if(view==='export')renderNotebookExport();else collection()
 window.scrollTo(0,0)
 if(id&&/^(t[0-9]+|e1[5-8]\d)$/.test(id)&&obj(id))openStory(id)
}
window.onhashchange=route
function go(dest){if(drawer.open)drawer.close();if(finder.open)finder.close();if(location.hash==='#'+dest)route();else location.hash=dest}
function startSearch(){stop();finder.showModal();$('#query').value=term;$('#query').focus();$('#query').select();results()}
$('#cancel').onclick=()=>finder.close();$('#search').onclick=startSearch
document.addEventListener('keydown',e=>{if(e.target.matches('input,textarea')||drawer.open)return;if(e.key==='/'||((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k')){e.preventDefault();startSearch()}})
function highlight(text,words){
 const re=new RegExp('('+words.join('|')+')','ig')
 return text.split(re).map((s,i)=>i%2?'<mark>'+esc(s)+'</mark>':esc(s)).join('')
}
function results(){
 const hits=$('#hits'),q=term.trim().toLowerCase()
 if(!q){hits.innerHTML='<h3>Questions to explore</h3>'+[questions[9],questions[10],questions[11],questions[0]].map(q=>q[0]).map(s=>'<button class="suggest" data-ask="'+s+'">'+icon('search')+s+'</button>').join('')+'<h3>All stories</h3>'+threads.map(threadLink).join('');return}
 let chosen=questions.find(a=>a[0].toLowerCase().replace(/\?$/,'')===q.replace(/\?$/,''))
 if(!chosen&&q.split(/\s+/).length>2){
 const specific=[/licens|siri|spur\b|usage.based|per use|pay.*publish|publish.*(pay|paid|earn)/,/junior|apprentice|trainee|train.*reporter|learn.*craft/,/brand|frommer|shopping agent|buying decision/].findIndex(x=>x.test(q))
 const intent=specific>=0?9+specific:[/traffic|referral|search clicks/,/trust|credibility/,/newsroom(?!.*(?:cost|budget|spend))/,/cost|pay|budget|spend/,/\bads\b|advertising|sponsor/,/correction|memory/,/comment|reddit/,/real.time|verify/,/dependence|access to the audience/].findIndex(x=>x.test(q))
 if(intent!==-1)chosen=questions[intent]
 }
 const answer=chosen?'<h3>From the notebook</h3><p class="explain">'+esc(chosen[2])+'</p><div class="threadRefs">'+chosen[3].map(n=>'<button data-origin="'+(chosen===questions[2]&&n===187?'q2':'t'+chosen[1])+'" data-story="e'+n+'">#'+n+'</button>').join('')+'</div>'+threadLink(threads[chosen[1]]):''
 let words=[...new Set(q.match(/[a-z0-9À-ž]+/gi)||[])].filter(x=>x.length>1&&!('what when do can all how does did in be the from and was where of is have are has no happen happened who will to this during an for as that on about why their at my our or show find any some tell me with into').split(' ').includes(x))
 if(words.length>1)words=words.filter(x=>x!=='ai'&&x!=='2026')
 if(!words.length)words=[q.replace(/[^a-z0-9]/g,'')||'no-match-in-archive'];if(chosen===questions[3])words=['spending','budget','token bill','licence']
 words=words.map(x=>x.length>5?x.replace(/(ies|ing|ers|ed|s)$/,''):x).filter(Boolean).slice(0,10)
 const score=(s)=>words.reduce((v,k)=>v+Number(s.toLowerCase().includes(k)),0)
 const aliases=[[/pay|money|cost|budget/,'costs budget'],[/newsroom|journalis/,'news editorial'],[/trust|believe/,'trust'],[/visit|click|referral/,'traffic search'],[/agent/,'agent']]
 const extras=aliases.filter(([r])=>r.test(q)).map(a=>a[1].split(' ')[0])
 const ts=threads.map(t=>{let s=[t.title,t.tag,t.closing,t.body,t.lead,t.point].join(' ').toLowerCase();return [t,4*score(t.title)+2*score(t.tag)+score(s)+extras.filter(x=>s.includes(x)).length]}).filter(r=>r[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,4)
 let es=entries.map(e=>{let excerpt='',best=0
 const pars=reading[e.n]?.pars
 const chunks=pars?pars.map((at,i)=>e.text.slice(at,pars[i+1]).trim()):e.text.split(/(?<=[.!?])\s+/)
 for(let i=0;i<chunks.length;i++){const x=chunks[i],v=score(x);if(v>best){best=v;excerpt=x}}
 const a=score(e.title)+3*Number(q.replace(/^#/,'')==String(e.n))
 const rank=a*4+score(e.summary)*2+best*2+score(e.text)
 if(excerpt.length>275){let start=Math.max(0,excerpt.search(new RegExp(words.join('|'),'i'))-54);excerpt=(start?'…':'')+excerpt.slice(start,start+264)+(start+264<excerpt.length?'…':'')}
 return [e,rank,excerpt||e.summary]
 }).filter(r=>r[1]>0).sort((a,b)=>b[1]-a[1])
 hits.innerHTML=answer+(ts.length&&!answer?'<h3>Related stories</h3>'+ts.map(([t],i)=>threadLink(t)+(i?'':'<p class="answer">'+esc(t.lead)+'</p>')).join(''):'')+(es.length?'<h3>Matches in '+es.length+' edition'+(es.length===1?'':'s')+'</h3>'+es.map(([e,rank,s])=>'<button class="source" data-story="'+e.id+'"><span class="date">#'+e.n+' · '+e.date+'</span><strong>'+esc(e.title)+'</strong><span class="abstract">'+highlight(s,words)+'</span></button>').join(''):'')||'<p class="empty">No results. Try a name, a subject or an edition number.</p>'
 hits.scrollTop=0
}
$('#query').oninput=e=>{term=e.target.value;results()}
$('#query').onkeydown=e=>{if(e.key==='Enter')$('#hits [data-story]')?.click()}
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b)return
 const d=b.dataset
 if(d.story)openStory(d.story,false,b.closest('#hits')&&b.querySelector('mark')?b.querySelector('.abstract').textContent:'',d.origin)
 if('fold' in d){let block=b.closest('details');block.open=false;block.querySelector('summary').focus({preventScroll:true});block.scrollIntoView({block:'center'})}
 if(d.type)choose(+d.type)
 if(d.month){stop();selectMonth(month===+d.month?-1:+d.month)}
 if(d.save)toggle(d.save)
 if(d.copy){let url=location.href.split('#')[0]+'#explore/'+d.copy
  try{await navigator.clipboard.writeText(url);b.innerHTML=icon('check')+'Copied'}catch{prompt('Copy this link',url)}}
 if('note' in d){$('#notes').hidden=false;$('#memo').focus();$('#memo').scrollIntoView({block:'nearest'})}
 if('keep' in d)keepNote()
 if('clear' in d){listQ='';archiveMonth=-1;collection()}
 if(d.archive){archiveMonth=+d.archive;fillList()}
 if(d.edit){openStory(d.edit);$('#notes').hidden=false;$('#memo').focus();$('#memo').scrollIntoView({block:'nearest'})}
 if('print' in d&&view==='export'&&!b.disabled)window.print()
 if(d.go)go(d.go)
 if(d.ask){term=d.ask;$('#query').value=term;results()}
})
route()

function connect(b){
 let svg=$('#threads');if(!svg)return
 $$('.spark.linked').forEach(x=>x.classList.remove('linked'));svg.replaceChildren()
 const node=b?.closest('.pin');if(!node)return
 const t=obj(node.dataset.story)
 const X=parseFloat(node.style.left),Y=parseFloat(node.style.top)
 for(let n of t.refs){
 let p=markers.querySelector('[data-story="e'+n+'"]');if(!p)continue
 p.classList.add('linked')
 let x=parseFloat(p.style.left)*w/100,y=parseFloat(p.style.top)*h/100
 let path=document.createElementNS('http://www.w3.org/2000/svg','path')
 path.setAttribute('d','M'+X+' '+Y+' Q'+(X+x)/2+' '+(Math.min(Y,y)-25)+' '+x+' '+y)
 path.setAttribute('stroke',t.c);path.setAttribute('fill','none')
 svg.appendChild(path)
 }}
markers.addEventListener('pointerover',e=>connect(e.target))
markers.addEventListener('pointerout',e=>{if(!e.relatedTarget||!e.target.closest('.pin')?.contains(e.relatedTarget))connect()})
markers.addEventListener('focusin',e=>connect(e.target))
markers.addEventListener('focusout',()=>connect())
