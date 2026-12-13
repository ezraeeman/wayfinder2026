// Printable notebook. The selected items and notes never leave the browser.
const notebookSite=new URL('./',window.location.href).href
let includeNotebookNotes=true, pdfRevision=0
function notebookIds(){
 return Object.keys(saved).filter(id=>/^(?:t\d+|e\d+)$/.test(id)&&obj(id)&&saved[id]&&typeof saved[id]==='object').reverse()
}
function notebookCounts(ids){
 const stories=ids.filter(id=>id.startsWith('t')).length,editions=ids.length-stories
 return [stories?stories+' '+(stories===1?'analysis':'analyses'):'',editions?editions+' edition'+(editions===1?'':'s'):''].filter(Boolean).join(' · ')
}
function notebookLink(id){return notebookSite+'#explore/'+id}
function notebookPaperTop(label,number){
 return '<div class="paper-top"><span class="paper-logo">WAYFINDER</span><span>NOTEBOOK 2026</span></div><div class="paper-label"><span>'+esc(label)+'</span><span>'+String(number).padStart(2,'0')+'</span></div>'
}
function notebookNote(id,notes){
 const note=saved[id]?.note
 return notes&&typeof note==='string'&&note.trim()?'<div class="paper-note"><h3>My notes</h3><p>'+esc(note)+'</p></div>':''
}
function notebookCoverLink(e,full=false){
 return '<a class="paper-art-link'+(full?' paper-art-full':'')+'" href="'+esc(e.url)+'"><img src="covers/'+e.n+'.jpg" alt="Cover of #'+e.n+' '+esc(e.title)+'">'+(full?'':'<span>#'+e.n+'</span>')+'</a>'
}
function notebookSources(refs){
 return '<div class="paper-sources"><h3>Source editions</h3><ul>'+refs.map(n=>{const e=entry(n);return '<li><a href="'+esc(e.url)+'"><b>#'+n+'</b> '+esc(e.title)+'</a><span>'+esc(e.date)+'</span></li>'}).join('')+'</ul></div>'
}
function notebookItem(id,index,notes){
 const s=obj(id),analysis=id[0]==='t',c=analysis?s.type:primary(s.n).type
 const heading=notebookPaperTop(analysis?types[s.type]:'Edition #'+s.n+' · '+s.date,index+1)
 if(analysis){
  const chosen=[...new Set([s.refs[0],s.refs[Math.floor(s.refs.length/2)],s.refs.at(-1)])]
  return '<article class="paper paper-item" data-kind="'+c+'" id="pdf-'+id+'">'+heading+'<h2>'+esc(s.title)+'</h2><div class="paper-prose">'+[s.lead,s.body,s.point,s.closing].map(p=>'<p>'+esc(p)+'</p>').join('')+'</div><div class="paper-thumbs">'+chosen.map(n=>notebookCoverLink(entry(n))).join('')+'</div>'+notebookSources(s.refs)+notebookNote(id,notes)+'<div class="paper-end"><a href="'+notebookLink(id)+'">Explore this story in Wayfinder</a></div></article>'
 }
 const excerpt=reading[s.n]?selectedPassages[s.n].main.map(i=>section(s,i)).join(''):'<p>'+esc(editionExtract(s))+'</p>'
 return '<article class="paper paper-item" data-kind="'+c+'" id="pdf-'+id+'">'+heading+'<h2>'+esc(s.title)+'</h2>'+notebookCoverLink(s,true)+'<p class="paper-summary">'+esc(s.summary)+'</p><div class="paper-quote"><h3>From the edition</h3>'+excerpt+'</div>'+notebookNote(id,notes)+'<div class="paper-end"><a href="'+esc(s.url)+'">Read the original newsletter on LinkedIn</a><a href="'+notebookLink(id)+'">Explore this edition in Wayfinder</a></div></article>'
}
function notebookCover(ids){
 const selected=ids.filter(i=>i[0]==='e').map(i=>obj(i).n)
 const related=ids.filter(i=>i[0]==='t').flatMap(i=>{let r=obj(i).refs;return [r.at(-1),r[0],r[Math.floor(r.length/2)]]})
 let art=[...new Set([...selected,...related])].slice(0,4)
 if(art.length===3)art=art.slice(0,2)
 const nums=notebookCounts(ids)
 return '<article class="paper paper-front"><div class="paper-cover-brand"><span class="paper-logo">WAYFINDER</span><span>NOTEBOOK / 2026</span></div><div class="cover-title"><span>THE YEAR IN SIGNALS</span><h2>MY<br>NOTEBOOK</h2><p>A personal selection from a year of AI and media</p></div><div class="paper-mosaic" data-count="'+art.length+'">'+art.map(n=>notebookCoverLink(entry(n),true)).join('')+'</div><div class="paper-cover-bottom"><div><strong>'+esc(nums)+'</strong><p>Based on Ezra Eeman’s Wayfinder – The Open Edition.</p></div><a href="'+notebookSite+'">Explore the full year</a></div></article>'
}
function notebookMarkup(ids,notes){
 return notebookCover(ids)+ids.map((id,i)=>notebookItem(id,i,notes)).join('')
}
function renderNotebookPages(){
 const token=++pdfRevision,ids=notebookIds(),button=$('#printPDF'),pages=$('#notebookPDF')
 if(!button||!pages)return
 button.disabled=true
 button.innerHTML=icon('print')+' Preparing PDF…'
 pages.innerHTML=notebookMarkup(ids,includeNotebookNotes)
 const images=$$('#notebookPDF img').map(img=>img.decode().catch(()=>{}))
 const fonts=document.fonts?Promise.allSettled([document.fonts.load('40px Blanka'),document.fonts.load('500 16px Raleway'),document.fonts.ready]):Promise.resolve()
 Promise.all([fonts,...images]).then(()=>{
  if(token!==pdfRevision||view!=='export')return
  button.innerHTML=icon('print')+' Print / Save PDF'
  button.disabled=false
 })
}
function renderNotebookExport(){
 const ids=notebookIds(),container=$('#export')
 if(!ids.length){
  container.innerHTML='<div class="empty"><h2>There are no items to export</h2><p>Add a story or edition to your notebook first.</p><button class="chip" data-go="saved">Back to my notebook</button></div>'
  return
 }
 container.innerHTML='<div class="export-toolbar"><div class="export-top"><button class="chip" data-go="saved">'+icon('back')+' Back to my notebook</button><div class="export-controls"><label class="export-check"><input type="checkbox" id="exportNotes" '+(includeNotebookNotes?'checked':'')+'> Include personal notes</label><button id="printPDF" class="chip export-primary" data-print disabled>'+icon('print')+' Preparing PDF…</button></div></div><div class="export-intro"><h1>YOUR PDF</h1><p>Preview your personal notebook. To download it, choose <strong>Save as PDF</strong> in the print dialog and turn off browser headers and footers. The layout is designed for A4.</p></div></div><div id="notebookPDF" aria-label="Your printable notebook"></div>'
 $('#exportNotes').onchange=e=>{includeNotebookNotes=e.target.checked;renderNotebookPages()}
 renderNotebookPages()
}
