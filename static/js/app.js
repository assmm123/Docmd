var currentLang=localStorage.getItem('docgen_lang')||'ar';
var files=[],allDocs={},analysisData={},activeTab='overview';

var T={
  ar:{
    generating:'جاري التوليد...',noContent:'لا يوجد محتوى',copied:'✓ تم النسخ!',
    tabCopied:'تم نسخ التبويب',copyTab:'📋 نسخ',
    overview:'Overview',readme:'README',architecture:'Architecture',
    api:'API',files:'Files',production:'Production',
    ok:'تم!',fail:'فشل',noFiles:'لا ملفات صالحة',selectFiles:'أضف ملفات أولاً',
    pdfFail:'فشل تصدير PDF',zipFail:'فشل تصدير ZIP',downloaded:'تم التحميل',
    filesLbl:'ملفات',funcs:'دوال',classes:'كلاسات',lines:'أسطر',
    totalFiles:'إجمالي الملفات',totalFuncs:'إجمالي الدوال',
    totalClasses:'إجمالي الكلاسات',totalLines:'إجمالي الأسطر',
    prodTitle:'📊 تقييم الإنتاجية',prodReady:'جاهز للإنتاج',
    prodNeedsWork:'يحتاج عمل',prodNotReady:'غير جاهز',
    checkFunctions:'الدوال مكتشفة',checkReadme:'توثيق README',
    checkApi:'توثيق API',checkClasses:'الكلاسات',checkSize:'حجم المشروع',
    funcsFound:'دوال مكتشفة',noFuncs:'لا دوال',
    readmeOk:'README مولّد',readmeNo:'لا README',
    apiOk:'API مولّد',apiNo:'لا API',
    classesOk:'كلاسات',classesNo:'لا كلاسات',
    sizeOk:'ملفات',sizeNo:'مشروع صغير',
    projectStructure:'هيكل المشروع',features:'الميزات الرئيسية',
    keyClasses:'الكلاسات الرئيسية',stats:'إحصائيات',
    title:'مولد توثيق احترافي بالذكاء الاصطناعي',
    dropText:'اسحب الملفات هنا أو اضغط للتصفح',
    dropHint:'Python .py | JavaScript .js | HTML .html | CSS .css',
    showSupported:'عرض الملفات المدعومة',hideSupported:'إخفاء الملفات المدعومة',
    generateAll:'توليد الكل',clear:'مسح',install:'📲 تثبيت',docs:'📄 توثيق',
    language:'English',langCode:'en',
    appInstalled:'✓ تم تثبيت التطبيق',appAlreadyInstalled:'✓ التطبيق مثبت مسبقاً',
    installing:'✓ جاري التثبيت...',tapToInstall:'اضغط مطولاً على الصفحة ← إضافة للشاشة الرئيسية',
  },
  en:{
    generating:'Generating...',noContent:'No content',copied:'✓ Copied!',
    tabCopied:'Tab Copied',copyTab:'📋 Copy',
    overview:'Overview',readme:'README',architecture:'Architecture',
    api:'API',files:'Files',production:'Production',
    ok:'Done!',fail:'Failed',noFiles:'No valid files',selectFiles:'Add files first',
    pdfFail:'PDF export failed',zipFail:'ZIP export failed',downloaded:'Downloaded',
    filesLbl:'Files',funcs:'Functions',classes:'Classes',lines:'Lines',
    totalFiles:'Total Files',totalFuncs:'Total Functions',
    totalClasses:'Total Classes',totalLines:'Total Lines',
    prodTitle:'📊 Production Score',prodReady:'PRODUCTION READY',
    prodNeedsWork:'NEEDS WORK',prodNotReady:'NOT READY',
    checkFunctions:'Functions Detected',checkReadme:'README Documentation',
    checkApi:'API Documentation',checkClasses:'Classes Structure',checkSize:'Project Size',
    funcsFound:'functions found',noFuncs:'No functions detected',
    readmeOk:'README generated',readmeNo:'No README',
    apiOk:'API docs generated',apiNo:'No API docs',
    classesOk:'classes',classesNo:'No classes detected',
    sizeOk:'files',sizeNo:'Small project',
    projectStructure:'Project Structure',features:'Key Features',
    keyClasses:'Key Classes',stats:'Stats',
    title:'AI-Powered Documentation Generator',
    dropText:'Drop files here or click to browse',
    dropHint:'Python .py | JavaScript .js | HTML .html | CSS .css',
    showSupported:'Show supported files',hideSupported:'Hide supported files',
    generateAll:'Generate All',clear:'Clear',install:'📲 Install',docs:'📄 Docs',
    language:'العربية',langCode:'ar',
    appInstalled:'✓ App installed successfully',appAlreadyInstalled:'✓ App already installed',
    installing:'✓ Installing...',tapToInstall:'Tap and hold page → Add to Home Screen',
  }
};

function Txt(key){return (T[currentLang]&&T[currentLang][key])||key}
function D(id){return document.getElementById(id)}

function switchLang(lang){
  currentLang=lang;localStorage.setItem('docgen_lang',lang);
  document.getElementById('btnAr').classList.remove('active');
  document.getElementById('btnEn').classList.remove('active');
  if(lang==='ar'){document.getElementById('btnAr').classList.add('active');document.body.dir='rtl'}
  else{document.getElementById('btnEn').classList.add('active');document.body.dir='ltr'}
  applyLang()
}

function applyLang(){
  var el=document.querySelector('.subtitle');if(el)el.textContent=Txt('title');
  el=document.querySelector('.dropzone .text');if(el)el.textContent=Txt('dropText');
  el=document.querySelector('.dropzone .hint');if(el)el.textContent=Txt('dropHint');
  el=D('btnHelp');if(el)el.textContent=Txt('showSupported');
  el=D('btnGenerateAll');if(el)el.textContent=Txt('generateAll');
  el=D('btnClear');if(el)el.textContent=Txt('clear');
  el=D('btnLang');if(el)el.textContent=Txt('language');
  var tabs=document.querySelectorAll('.tab');
  var keys=['overview','readme','architecture','api','files','production'];
  for(var i=0;i<tabs.length;i++){tabs[i].textContent=Txt(keys[i])}
}

var deferredPrompt;
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferredPrompt=e});
window.addEventListener('appinstalled',function(){
  var s=D('pwaStatus');if(!s)return;
  s.style.display='block';s.style.background='#059669';s.textContent=Txt('appInstalled');
  setTimeout(function(){s.style.display='none'},3000);
});

function installApp(){
  var s=D('pwaStatus');if(!s)return;
  if(window.matchMedia('(display-mode: standalone)').matches){
    s.style.display='block';s.style.background='#059669';s.textContent=Txt('appAlreadyInstalled');
    setTimeout(function(){s.style.display='none'},2000);
  }else if(deferredPrompt){
    deferredPrompt.prompt();deferredPrompt.userChoice.then(function(r){
      if(r.outcome==='accepted'){s.style.display='block';s.style.background='#059669';s.textContent=Txt('installing');setTimeout(function(){s.style.display='none'},2000)}
    });
  }else{
    s.style.display='block';s.style.background='#059669';s.textContent=Txt('tapToInstall');
    setTimeout(function(){s.style.display='none'},3000);
  }
}

var dropzone=D('dropzone'),fileInput=D('fileInput');
if(dropzone&&fileInput){
  dropzone.onclick=function(){fileInput.click()};
  dropzone.ondragover=function(e){e.preventDefault();dropzone.classList.add('dragover')};
  dropzone.ondragleave=function(){dropzone.classList.remove('dragover')};
  dropzone.ondrop=function(e){e.preventDefault();dropzone.classList.remove('dragover');addFiles(e.dataTransfer.files)};
  fileInput.onchange=function(e){addFiles(e.target.files)};
}

function addFiles(fl){for(var i=0;i<fl.length;i++){var f=fl[i];if(!files.find(function(x){return x.name==f.name}))files.push({name:f.name,file:f})}showFiles()}
function showFiles(){
  var h='';for(var i=0;i<files.length;i++){h+='<span class="file-item" onclick="analyzeOne('+i+')">'+files[i].name+' <span onclick="event.stopPropagation();removeFile('+i+')" style="color:#f472b6;cursor:pointer">×</span></span>'}
  D('fileList').innerHTML=h;var btn=D('actionBtns');if(btn)btn.style.display=files.length?'flex':'none'
}
function removeFile(i){files.splice(i,1);showFiles()}
function clearAll(){files=[];showFiles();D('resultsArea').style.display='none';D('statsBar').style.display='none';allDocs={}}

function showStats(d){
  D('statFiles').textContent=d.files_analyzed||0;
  D('statFuncs').textContent=d.total_functions||0;
  D('statClasses').textContent=d.total_classes||0;
  D('statLines').textContent=d.total_lines||0;
  D('statsBar').style.display='flex';
}

async function analyzeOne(i){
  var f=files[i];if(!f)return;
  D('loading').style.display='block';D('resultsArea').style.display='none';
  try{
    var text=await f.file.text();
    await fetch('/upload',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+(localStorage.getItem('token')||'')},body:JSON.stringify({files:[{filename:f.name,content:text}]})});
    var r=await fetch('/generate',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+(localStorage.getItem('token')||'')},body:JSON.stringify({filenames:[f.name],mode:'single',language:currentLang,doc_types:['readme','api','wiki','changelog']})});
    var d=await r.json();
    if(d.success){allDocs=d.docs;analysisData=d.stats;D('resultsArea').style.display='block';showStats(d.stats);renderAllTabs();applyLang()}
  }catch(e){alert(e.message)}
  D('loading').style.display='none';
}

async function generateAll(){
  if(!files.length){alert(Txt('selectFiles'));return}
  D('loading').style.display='block';D('resultsArea').style.display='none';
  try{
    var uploadData={files:[]};
    for(var i=0;i<files.length;i++){uploadData.files.push({filename:files[i].name,content:await files[i].file.text()})}
    await fetch('/upload',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+(localStorage.getItem('token')||'')},body:JSON.stringify(uploadData)});
    var r=await fetch('/generate',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+(localStorage.getItem('token')||'')},body:JSON.stringify({filenames:files.map(function(f){return f.name}),mode:'merge',language:currentLang,doc_types:['readme','api','wiki','changelog']})});
    var d=await r.json();
    if(d.success){allDocs=d.docs;analysisData=d.stats;D('resultsArea').style.display='block';showStats(d.stats);renderAllTabs();applyLang()}
    else{alert(d.error||Txt('fail'))}
  }catch(e){alert(e.message)}
  D('loading').style.display='none';
}

function renderAllTabs(){
  renderOverview();renderReadme();renderArchitecture();
  renderApiDocs();renderFiles();renderProduction();
}

function renderOverview(){
  var d=analysisData;var funcs=d.total_functions||0;var classes=d.total_classes||0;var fls=d.files_analyzed||1;var lns=d.total_lines||0;
  var h='<div style="padding:10px"><div class="overview-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:10px;margin:15px 0">';
  h+='<div style="background:#1a1a2e;border:1px solid #333;border-radius:10px;padding:15px;text-align:center"><div style="font-size:1.8em;color:#7c3aed;font-weight:bold">'+fls+'</div><div style="color:#888;font-size:12px">'+Txt('filesLbl')+'</div></div>';
  h+='<div style="background:#1a1a2e;border:1px solid #333;border-radius:10px;padding:15px;text-align:center"><div style="font-size:1.8em;color:#7c3aed;font-weight:bold">'+funcs+'</div><div style="color:#888;font-size:12px">'+Txt('funcs')+'</div></div>';
  h+='<div style="background:#1a1a2e;border:1px solid #333;border-radius:10px;padding:15px;text-align:center"><div style="font-size:1.8em;color:#7c3aed;font-weight:bold">'+classes+'</div><div style="color:#888;font-size:12px">'+Txt('classes')+'</div></div>';
  h+='<div style="background:#1a1a2e;border:1px solid #333;border-radius:10px;padding:15px;text-align:center"><div style="font-size:1.8em;color:#7c3aed;font-weight:bold">'+lns+'</div><div style="color:#888;font-size:12px">'+Txt('lines')+'</div></div>';
  h+='</div>';
  h+='<table style="width:100%;margin-top:15px;border-collapse:collapse">';
  h+='<tr><td style="color:#888;padding:4px">'+Txt('totalFiles')+'</td><td>'+fls+'</td></tr>';
  h+='<tr><td style="color:#888;padding:4px">'+Txt('totalFuncs')+'</td><td>'+funcs+'</td></tr>';
  h+='<tr><td style="color:#888;padding:4px">'+Txt('totalClasses')+'</td><td>'+classes+'</td></tr>';
  h+='<tr><td style="color:#888;padding:4px">'+Txt('totalLines')+'</td><td>'+lns+'</td></tr>';
  h+='</table>';
  h+='<div style="text-align:center;margin-top:10px"><button class="btn btn-sm btn-secondary" onclick="copyCurrentTab()">'+Txt('copyTab')+'</button></div></div>';
  D('tab-overview').innerHTML=h;
}

function renderReadme(){
  var h='<div style="padding:10px">';
  for(var k in allDocs){if(k.toLowerCase().indexOf('readme')>=0){h+=fmt(allDocs[k]);break}}
  if(h==='<div style="padding:10px">')h+='<p style="color:#555">'+Txt('noContent')+'</p>';
  h+='<div style="text-align:center;margin-top:10px"><button class="btn btn-sm btn-secondary" onclick="copyCurrentTab()">'+Txt('copyTab')+'</button></div></div>';
  D('tab-readme').innerHTML=h;
}

function renderArchitecture(){
  var h='<div style="padding:10px"><h3 style="color:#a78bfa">🏗️ '+Txt('projectStructure')+'</h3>';
  for(var k in allDocs){if(k.toLowerCase().indexOf('wiki')>=0){h+=fmt(allDocs[k]);break}}
  if(h==='<div style="padding:10px"><h3 style="color:#a78bfa">🏗️ '+Txt('projectStructure')+'</h3>')h+='<p style="color:#555">'+Txt('noContent')+'</p>';
  h+='<div style="text-align:center;margin-top:10px"><button class="btn btn-sm btn-secondary" onclick="copyCurrentTab()">'+Txt('copyTab')+'</button></div></div>';
  D('tab-architecture').innerHTML=h;
}

function renderApiDocs(){
  var h='<div style="padding:10px">';
  for(var k in allDocs){if(k.toLowerCase().indexOf('api')>=0){h+=fmt(allDocs[k]);break}}
  if(h==='<div style="padding:10px">')h+='<p style="color:#555">'+Txt('noContent')+'</p>';
  h+='<div style="text-align:center;margin-top:10px"><button class="btn btn-sm btn-secondary" onclick="copyCurrentTab()">'+Txt('copyTab')+'</button></div></div>';
  D('tab-api').innerHTML=h;
}

function renderFiles(){
  var d=analysisData;
  var h='<div style="padding:10px"><h3 style="color:#a78bfa">📄 '+Txt('files')+' ('+(d.files_analyzed||0)+')</h3>';
  h+='<p style="color:#888">'+Txt('totalFiles')+': '+(d.files_analyzed||0)+' | '+Txt('totalLines')+': '+(d.total_lines||0)+'</p>';
  h+='<div style="text-align:center;margin-top:10px"><button class="btn btn-sm btn-secondary" onclick="copyCurrentTab()">'+Txt('copyTab')+'</button></div></div>';
  D('tab-files').innerHTML=h;
}

function renderProduction(){
  var d=analysisData;var score=0;var checks=[];
  var hasFuncs=(d.total_functions||0)>0;
  var hasReadme=allDocs['README.md']&&allDocs['README.md'].length>100;
  var hasApi=allDocs['API_DOCS.md']&&allDocs['API_DOCS.md'].length>100;
  var hasClasses=(d.total_classes||0)>0;
  var hasFiles=(d.files_analyzed||0)>1;

  if(hasFuncs){score+=2;checks.push({name:Txt('checkFunctions'),pass:true,msg:d.total_functions+' '+Txt('funcsFound')})}
  else{checks.push({name:Txt('checkFunctions'),pass:false,msg:Txt('noFuncs')})}
  if(hasReadme){score+=2;checks.push({name:Txt('checkReadme'),pass:true,msg:Txt('readmeOk')})}
  else{checks.push({name:Txt('checkReadme'),pass:false,msg:Txt('readmeNo')})}
  if(hasApi){score+=2;checks.push({name:Txt('checkApi'),pass:true,msg:Txt('apiOk')})}
  else{checks.push({name:Txt('checkApi'),pass:false,msg:Txt('apiNo')})}
  if(hasClasses){score+=2;checks.push({name:Txt('checkClasses'),pass:true,msg:d.total_classes+' '+Txt('classesOk')})}
  else{checks.push({name:Txt('checkClasses'),pass:false,msg:Txt('classesNo')})}
  if(hasFiles){score+=2;checks.push({name:Txt('checkSize'),pass:true,msg:d.files_analyzed+' '+Txt('sizeOk')})}
  else{checks.push({name:Txt('checkSize'),pass:false,msg:Txt('sizeNo')})}

  var cls=score>=8?'ready':(score>=5?'warn':'fail');
  var label=score>=8?Txt('prodReady'):(score>=5?Txt('prodNeedsWork'):Txt('prodNotReady'));
  var h='<div style="padding:10px"><h3 style="color:#a78bfa">'+Txt('prodTitle')+'</h3>';
  h+='<div style="text-align:center;font-size:3em;font-weight:bold;margin:10px 0;color:'+(score>=8?'#22c55e':(score>=5?'#eab308':'#ef4444'))+'">'+score+'/10</div>';
  h+='<p style="text-align:center;color:#888;margin-bottom:15px">'+label+'</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px">';
  for(var i=0;i<checks.length;i++){var c=checks[i];h+='<div style="background:#1a1a2e;border:1px solid #333;border-radius:8px;padding:12px;border-left:3px solid '+(c.pass?'#22c55e':'#ef4444')+'"><h4 style="color:#e0e0e0;font-size:13px">'+(c.pass?'✅':'❌')+' '+c.name+'</h4><p style="color:#888;font-size:11px">'+c.msg+'</p></div>'}
  h+='</div>';
  h+='<div style="text-align:center;margin-top:10px"><button class="btn btn-sm btn-secondary" onclick="copyCurrentTab()">'+Txt('copyTab')+'</button></div></div>';
  D('tab-production').innerHTML=h;
}

function fmt(t){
  if(!t)return'';
  return t.replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/### (.*)/g,'<h3>$1</h3>').replace(/## (.*)/g,'<h2>$1</h2>').replace(/# (.*)/g,'<h1>$1</h1>')
    .replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/`([^`]+)`/g,'<code>$1</code>')
    .replace(/!\[.*?\]\(.*?\)/g,'').replace(/\n/g,'<br>');
}

function copyCurrentTab(){
  var el=D('tab-'+activeTab);if(!el)return;
  navigator.clipboard.writeText(el.textContent||'').then(function(){
    var t=D('copyToast');t.textContent=Txt('tabCopied');
    t.classList.add('show');setTimeout(function(){t.classList.remove('show')},2000);
  });
}

function copyTab(tab){activeTab=tab;copyCurrentTab()}

function toggleHelp(){
  var box=D('helpBox');var btn=D('btnHelp');
  if(box.style.display=='none'||!box.style.display){box.style.display='block';if(btn)btn.textContent=Txt('hideSupported')}
  else{box.style.display='none';if(btn)btn.textContent=Txt('showSupported')}
}

document.addEventListener('DOMContentLoaded',function(){
  applyLang();
  D('btnGenerateAll').onclick=generateAll;
  D('btnClear').onclick=clearAll;
  document.querySelectorAll('.tab').forEach(function(t){
    t.onclick=function(){
      document.querySelectorAll('.tab').forEach(function(x){x.classList.remove('active')});
      document.querySelectorAll('.tab-content').forEach(function(x){x.classList.remove('active')});
      t.classList.add('active');activeTab=t.dataset.tab;
      D('tab-'+t.dataset.tab).classList.add('active');
    }
  });
  D('btnMD').onclick=async function(){var r=await fetch('/export?format=markdown',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+(localStorage.getItem('token')||'')},body:JSON.stringify({docs:allDocs})});if(r.ok){var b=await r.blob();var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='docs.md';a.click()}};
  D('btnHTML').onclick=async function(){var r=await fetch('/export?format=html',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+(localStorage.getItem('token')||'')},body:JSON.stringify({docs:allDocs})});if(r.ok){var b=await r.blob();var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='docs.html';a.click()}};
  D('btnPDF').onclick=async function(){var r=await fetch('/export?format=pdf',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+(localStorage.getItem('token')||'')},body:JSON.stringify({docs:allDocs})});if(r.ok){var b=await r.blob();var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='docs.pdf';a.click()}else alert(Txt('pdfFail'))};
  D('btnZIP').onclick=async function(){var r=await fetch('/export?format=zip',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+(localStorage.getItem('token')||'')},body:JSON.stringify({docs:allDocs})});if(r.ok){var b=await r.blob();var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='docs.zip';a.click()}else alert(Txt('zipFail'))};
});
