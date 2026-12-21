const paperKey=java?'javaPaper1':'netPaper1'
let paper=null
try{paper=JSON.parse(localStorage[paperKey]||'null')}catch{}
const box=$('examDialog')
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const has=i=>String(paper.values[i]??'').trim()!==''
function savePaper(){
 try{localStorage[paperKey]=JSON.stringify(paper);localStorage[studyKey]=JSON.stringify(s)}
 catch{$('foot').textContent='无法保存，请不要刷新或关闭网页'}
}
function exitPaper(){if(paper){paper.active=false;savePaper()}}
function menu(content){
 box.innerHTML=content+'<button onclick="box.close()">取消</button>'
 if(!box.open)box.showModal()
}
function openPaper(){
 if(!paper)return choosePaper()
 paper.active=true
 showPaper()
}
function choosePaper(){
 menu('<h2>交卷模式</h2><p>作答时可以改选，交卷后统一看答案。文字题可输入答案，交卷后自行对照。</p>'+
 (java?'<button class="primary" style="width:100%" onclick="startPaper(-1)">期末模拟 · 39 题</button><p>单选 20 分 · 判断 10 分 · 问答 20 分 · 编程 50 分</p><small>从全部来源组卷，作业 2 含推断答案。问答和编程自评。</small>':'')+
 ['客观题','全部题型',...names].map((v,k)=>'<button class="outline" style="width:100%" onclick="startPaper('+k+')">'+v+' · '+scope(k).length+' 题</button>').join(''))
}
function scope(k){
 if(k===-1)return [20,10,4,5].flatMap((n,t)=>{
  const a=ids.filter(i=>all[i].t===t)
  if(t<2)for(let j=a.length-1;j>0;j--){
   let r=Math.floor(Math.random()*(j+1));[a[j],a[r]]=[a[r],a[j]]
  }
  return a.slice(0,n)
 })
 return ids.filter(i=>k===0?!!all[i].o:k===1||all[i].t===k-2)}
function startPaper(k){
 if(paper&&!confirm('开始新一轮会替换上次的试卷和作答，保留练习记录与错题本。继续吗？'))return
 box.close()
 paper={mock:k===-1,active:true,items:scope(k),j:0,values:{},submitted:false}
 showPaper()
}
function movePaper(j){
 if(paper.submitted){$('review'+j).scrollIntoView();return}
 paper.j=j;showPaper()
}
function selectPaper(k){
 paper.values[paper.items[paper.j]]=k
 showPaper(false)
}
function writePaper(v){
 paper.values[paper.items[paper.j]]=v
 updatePaperMap();savePaper()
}
function askSubmit(){
 const left=paper.items.filter(i=>!has(i)).length
 menu('<h2>确认交卷？</h2><p>'+(left?'还有 '+left+' 题未答。未答的客观题不得分。':'全部题目已作答。')+'交卷后不能再改答案。</p>'+
 (left?'<button class="outline" onclick="box.close();movePaper(paper.items.findIndex(i=>!has(i)))">补做漏题</button> ':'')+
 '<button class="primary" onclick="submitPaper()">确认交卷</button>')
}
function submitPaper(){
 box.close();paper.submitted=true
 for(const i of paper.items){
  const x=all[i],k=paper.values[i]
  if(x.o&&has(i))s.ans[i]={k,ok:k===x.k}
 }
 showPaper()
}
function updatePaperMap(){
 const {items,j,submitted,values}=paper,n=items.length,count=items.filter(has).length
 $('stats').innerHTML='<h2>'+(submitted?'已交卷':'已作答')+'</h2><b>'+count+'</b> / '+n+' 题<div class="bar"><div style="width:'+count*100/n+'%"></div></div>'
 $('map').innerHTML='<div class="row"><h2>答题卡</h2><small>未答 '+(n-count)+'</small></div><div class="grid">'+items.map((i,k)=>{
 const cls=!has(i)?'':submitted&&all[i].o?(values[i]===all[i].k?'good':'bad'):'filled'
 return '<button onclick="movePaper('+k+')" class="'+cls+(!submitted&&j===k?' now':'')+'">'+(k+1)+'</button>'
 }).join('')+'</div><small>'+(submitted?'点击题号定位解析':'蓝色表示已答，点击题号可检查或改答')+'</small>'
}
function diagram(x){return x.img?'<p>PC1 初始序号 a＝100，PC2 初始序号 b＝500</p><img src="tcp.png" alt="TCP 数据传输过程">':''}
function reviewPaper(){
 const {items,values}=paper,auto=items.filter(i=>all[i].o),correct=auto.filter(i=>values[i]===all[i].k).length
 return (paper.mock?'<div class="info"><b>客观题得分　'+correct+' / 30</b>　问答 20 分、编程 50 分请对照下方答案自评。</div>':'')+'<h1>全部答案与解析</h1><p>'+(auto.length?'客观题答对 <b>'+correct+' / '+auto.length+'</b> 题，答错 '+(auto.filter(has).length-correct)+' 题，未答 '+auto.filter(i=>!has(i)).length+' 题。':'')+(items.length>auto.length?'文字题请自行对照，不计入客观题成绩。':'')+'</p>'+
 items.map((i,k)=>{
 const x=all[i],v=values[i],status=!has(i)?'未答':!x.o?'自评':v===x.k?'答对':'答错'
 const label=q=>x.o.length===2?x.o[q]:'ABCD'[q]+' · '+x.o[q]
 return '<div class="paper" id="review'+k+'"><span class="badge '+(status==='答对'?'good':status==='答错'?'bad':'')+'">'+status+'</span>　'+names[x.t]+sourceLine(x)+'<h3>'+(k+1)+'. '+x.q+'</h3>'+diagram(x)+'<div style="white-space:pre-line">你的答案　'+(!has(i)?'未答':x.o?label(v):esc(v))+'</div><div class="info"><b>参考答案　'+(x.o?label(x.k):'')+'</b><br>'+x.a+'</div>'+
 (x.e?'<details><summary>逐项解析</summary>'+x.e.map((e,h)=>'<b>'+label(h)+'</b><p>'+e+'</p>').join('')+'</details>':'')+'</div>'
 }).join('')+'<button class="primary" onclick="choosePaper()">再练一轮</button>'
}
function showPaper(scroll=true){
 const {items,j,values,submitted}=paper,i=items[j],x=all[i],v=values[i]
 $('nav').innerHTML='<button onclick="mode(0)">返回练习</button><button onclick="choosePaper()">新建试卷</button>'
 $('tabs').innerHTML='<b>'+(paper.mock?'期末模拟':'交卷模式')+'</b>　'+(submitted?'<button class="outline" onclick="mode(1)">复习错题</button>':'<small>交卷前可修改答案</small>')
 $('quiz').innerHTML=submitted?reviewPaper():
 '<div class="row"><div><span class="badge">'+names[x.t]+'</span>　<b>'+(j+1)+' / '+items.length+'</b></div><button class="outline" onclick="askSubmit()">交卷</button></div>'+sourceLine(x)+diagram(x)+'<h1>'+x.q+'</h1>'+
 (x.o?x.o.map((o,k)=>'<button class="opt '+(k===v?'chosen':'')+'" aria-pressed="'+(k===v)+'" onclick="selectPaper('+k+')"><b>'+'ABCD'[k]+'</b><span>'+o+'</span></button>').join(''):
 '<textarea rows="6" aria-label="我的答案" placeholder="输入你的答案，交卷后自行对照" oninput="writePaper(this.value)">'+esc(v)+'</textarea>')+
 '<div class="actions"><button '+(!j?'disabled':'')+' onclick="movePaper('+(j-1)+')">上一题</button>'+(j===items.length-1?'<button class="primary" onclick="askSubmit()">交卷</button>':'<button class="primary" onclick="movePaper('+(j+1)+')">下一题</button>')+'</div>'
 $('foot').textContent='试卷保存在当前浏览器 · 交卷后按最新作答更新客观题错题本'
 updatePaperMap();savePaper();if(scroll)window.scrollTo(0,0)
}
if(paper?.active)showPaper()
