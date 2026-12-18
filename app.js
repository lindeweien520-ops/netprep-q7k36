const names=['单选题','填空题','判断题','名词解释','简答题','计算题'],all=bank.flatMap((items,t)=>items.map((x,i)=>({...x,t,i}))),ids=all.map((_,i)=>i),$=x=>document.getElementById(x)
const s={t:0,m:0,pos:{},ans:{},fav:{},order:{},index:0,list:[]}
try{Object.assign(s,JSON.parse(localStorage.netstudy1||'{}'))}catch{}
let reveal=false,done=false
function normal(){return s.order[s.t]||ids.filter(i=>all[i].t===s.t)}
function list(){return s.m?s.list:normal()}
function pos(){return s.m?s.index:s.pos[s.t]||0}
function current(){return list()[pos()]}
function wrong(i){return s.ans[i]&&!s.ans[i].ok}
function pick(m){return ids.filter(i=>m===1?wrong(i):s.fav[i])}
function mode(m){if(typeof exitPaper==="function")exitPaper();s.m=m;s.list=pick(m);s.index=0;go(0,false)}
function switchType(t){s.t=t;s.m=0;go(0,false)}
function go(j,move=true){if(move){if(s.m)s.index=j;else s.pos[s.t]=j}done=false;reveal=false;render();window.scrollTo(0,0)}
function shuffle(){let a=list().slice();if(s.order[s.t])delete s.order[s.t];else{for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}s.order[s.t]=a}go(0)}
function resetType(){$('dlg').close();list().forEach(i=>delete s.ans[i]);go(0)}
function star(){let i=current();s.fav[i]=!s.fav[i];render()}
function answer(k){let i=current(),x=all[i];s.ans[i]={k,ok:x.o?k===x.k:!!k};reveal=true;render();requestAnimationFrame(()=>{let el=$('result');if(el&&el.getBoundingClientRect().top>innerHeight-100)el.scrollIntoView({block:'center'})})}
function next(){if(pos()<list().length-1)go(pos()+1);else{done=true;render();window.scrollTo(0,0)}}
function render(){
let a=list(),i=current(),x=all[i],j=pos(),n=a.length,r=s.ans[i],answered=a.filter(id=>s.ans[id]),count=answered.length,errors=answered.filter(wrong).length,seen=reveal||(!s.m&&!!r),first=a.findIndex(id=>!s.ans[id])
$('nav').innerHTML=['题库练习','错题本 '+pick(1).length,'我的收藏 '+pick(2).length].map((v,k)=>'<button class="'+(s.m===k?'active':'')+'" onclick="mode('+k+')">'+v+'</button>').join('')
$('nav').innerHTML+='<button onclick="openPaper()">交卷模式</button>'
$('tabs').innerHTML=names.map((v,t)=>'<button class="'+(!s.m&&s.t===t?'active':'')+'" onclick="switchType('+t+')">'+v+'</button>').join('')
$('stats').innerHTML='<h2>'+(s.m?'本组记录':'练习进度')+'</h2><b>'+count+'</b> / '+n+' 题<div class="bar"><div style="width:'+(100*count/(n||1))+'%"></div></div>'
$('map').innerHTML='<div class="row"><h2>答题卡</h2>'+(!s.m?'<button onclick="shuffle()">'+(s.order[s.t]?'恢复顺序':'随机练习')+'</button>':'<button onclick="mode('+s.m+')">刷新列表</button>')+'</div><div class="grid">'+a.map((id,k)=>'<button class="'+(s.ans[id]?wrong(id)?'bad':'good':'')+(k===j?' now':'')+'" onclick="go('+k+')" aria-label="第'+(k+1)+'题'+(!s.ans[id]?'未答':wrong(id)?'答错':'答对')+'">'+(k+1)+'</button>').join('')+'</div><div class="legend"><b style="color:#087456">答对 '+(count-errors)+'</b><b style="color:#be422f">答错 '+errors+'</b>未答 '+(n-count)+'</div>'+(!s.m?'<button class="muted" style="width:100%;margin-top:10px" onclick="dlg.showModal()">重练本题型</button>':'')
let view=''
if(!x||done)view='<div class="center"><h2>'+(!x?(s.m===1?'还没有错题':'还没有收藏'):'本组答对 '+(count-errors)+' 题，答错 '+errors+' 题')+'</h2><p>'+(!x?(s.m===1?'答错的题会自动收录在这里。':'点击题目旁的星标即可收藏。'):'已答 '+count+' / '+n+' 题')+'</p>'+(done&&first>=0?'<button class="outline" onclick="go('+first+')">补做未答题</button> ':'')+(errors?'<button onclick="mode(1)">复习错题</button>':'')+'<button class="primary" onclick="'+(done&&!s.m&&first<0?'switchType('+((s.t+1)%6)+')':'mode(0)')+'">'+(done&&!s.m&&first<0?'练习'+names[(s.t+1)%6]:'返回练习')+'</button></div>'
else{
view='<div class="row"><div><span class="badge">'+names[x.t]+'</span>　<b>'+(j+1)+' / '+n+'</b></div><button class="'+(s.fav[i]?'fav':'muted')+'" onclick="star()">'+(s.fav[i]?'★ 已收藏':'☆ 收藏')+'</button></div>'+(x.img?'<p>PC1 初始序号 a＝100，PC2 初始序号 b＝500</p><img src="tcp.png" alt="TCP 传输图，PC1 先后发出 12 和 66 字节，PC2 逐次确认">':'')+'<h1>'+x.q.replace('错误的是','<strong>错误的是</strong>')+'</h1>'
if(x.o)view+=x.o.map((o,k)=>'<button class="opt '+(seen&&r?(k===x.k?'good':k===r.k?'bad':''):'')+'" '+(seen?'disabled':'')+' onclick="answer('+k+')"><b>'+'ABCD'[k]+'</b>'+o+'<i>'+(seen&&r?(k===x.k?'✓':k===r.k?'✕':''):'')+'</i></button>').join('')
else if(!seen)view+='<button class="outline" onclick="reveal=true;render()">查看参考答案</button>'
if(seen){
view+='<div class="info" id="result" role="status"><b>'+(r?(r.ok?'答对了':'需要复习')+'　':'')+(x.o?'参考答案 '+('ABCD'[x.k]):'参考答案')+'</b><br>'+x.a+'</div>'
if(x.e)view+='<h3>逐项解析</h3>'+x.e.map((e,k)=>'<div class="note"><b style="color:'+(k===x.k?'#404cce':'#485979')+'">'+'ABCD'[k]+'　</b>'+e+'</div>').join('')
if(!x.o)view+='<div class="row"><button class="outline" onclick="answer(0)">没记住</button><button class="outline" onclick="answer(1)">已掌握</button></div>'
}
view+='<div class="actions"><button '+(!j?'disabled':'')+' onclick="go('+(j-1)+')">上一题</button>'+(seen&&r?'<button onclick="retry()">再答一次</button>':'')+'<button class="primary" onclick="next()">'+(j===n-1?'查看结果':'下一题')+'</button></div>'
}
$('quiz').innerHTML=view
$('foot').textContent='进度保存在当前浏览器 · 答案供复习参考，★ 表示存在争议'
try{localStorage.netstudy1=JSON.stringify(s)}catch{$('foot').textContent='浏览器未允许保存进度'}
}
function retry(){delete s.ans[current()];go(pos())}
render()


