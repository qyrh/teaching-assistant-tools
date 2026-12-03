(function(){
if(window.__TAFB__)return;window.__TAFB__=3;
var me=document.getElementById("ta-feedback-meta");
var M=JSON.parse(me?me.textContent:"{}");
var ISS="https://github.com/qyrh/teaching-assistant-tools/issues/new?title=";
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;}
function css(s){var e=el("style");e.textContent=s;document.head.appendChild(e);}
css('.tafb-btn{position:fixed;right:12px;bottom:12px;z-index:2147483000;width:44px;height:44px;border-radius:50%;'
 +'background:rgba(60,90,170,.82);color:#fff;font-size:20px;display:flex;align-items:center;justify-content:center;'
 +'cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.35);user-select:none;opacity:.9;transition:opacity .15s}'
 +'.tafb-btn:hover{opacity:1}.tafb-btn.tafb-mini{width:30px;height:30px;font-size:14px;opacity:.55}'
 +'.tafb-mask{position:fixed;inset:0;z-index:2147483600;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;font-family:sans-serif}'
 +'.tafb-box{background:#fff;border-radius:12px;width:min(400px,92vw);max-height:86vh;overflow:auto;padding:18px 18px 14px;color:#333;box-shadow:0 8px 30px rgba(0,0,0,.3)}'
 +'.tafb-box h3{margin:0 0 4px;font-size:16px}.tafb-box .g{font-size:12px;color:#888;margin-bottom:10px}'
 +'.tafb-box select,.tafb-box textarea,.tafb-box input{width:100%;box-sizing:border-box;margin:4px 0 10px;padding:8px;border:1px solid #ccc;border-radius:8px;font-size:14px;font-family:inherit}'
 +'.tafb-box textarea{height:90px;resize:vertical}.tafb-row{display:flex;gap:8px}.tafb-row a,.tafb-row button{flex:1;text-align:center;padding:9px 0;border-radius:8px;border:none;font-size:14px;cursor:pointer;text-decoration:none}'
 +'.tafb-ok{background:#3a7bd5;color:#fff}.tafb-cp{background:#eef3fb;color:#3a7bd5}.tafb-x{float:right;cursor:pointer;color:#999;font-size:18px;line-height:1;padding:2px 6px}');
/* 投影可读性兜底：有的游戏把滑条写得只有 10~18px 高，教室后排看不清、投影白板上更抓不准。
   用 min-height 而不是 height：不用和页面自己的规则比优先级，写得再具体的 height:14px 也拦不住它。
   轨道颜色不变，用整条背景当轨道的滑条会跟着粗一点。 */
css('input[type=range]{min-height:24px}');
var b=el("div","tafb-btn","💬");b.title="对这个游戏提意见";
b.onclick=function(){openBox();};
/* 避让：不能压住游戏自己的按钮、输入框、画布。四个角依次试，哪个角下面没有可点的东西就用哪个；都被占就缩成小圆点。
   游戏界面会变（关掉规则弹窗、切换关卡），所以界面一变、窗口一变就重新看一眼 */
var CORNERS=[["right","bottom"],["left","bottom"],["right","top"],["left","top"]];
function interactive(e){
 var t=e.tagName;
 if(t==="BUTTON"||t==="INPUT"||t==="SELECT"||t==="TEXTAREA"||t==="A"||t==="CANVAS"||t==="LABEL"||t==="SUMMARY")return true;
 var r=e.getAttribute("role");if(r==="button"||r==="link"||r==="textbox"||r==="slider"||r==="tab")return true;
 if(e.isContentEditable||e.onclick)return true;
 return getComputedStyle(e).cursor==="pointer";
}
function under(){
 var r=b.getBoundingClientRect(),pts=[[.2,.2],[.8,.2],[.2,.8],[.8,.8],[.5,.5]];
 /* 五个采样点逐个看：每个点上最上面的那个（跳过圆钮自己）才是点击会落到的元素；只要有一点上它可点，这一角就算被占。
    只看第一个点会漏掉「按钮只压住圆钮的下半截」（gcol-ps-j/g005 的「返回难度选择」就是这样被盖住的） */
 for(var i=0;i<pts.length;i++){
  var es=document.elementsFromPoint(r.left+r.width*pts[i][0],r.top+r.height*pts[i][1]);
  for(var j=0;j<es.length;j++){
   if(es[j]===b)continue;
   if(interactive(es[j]))return es[j];
   break;
  }
 }
 return null;
}
function place(){
 if(b.matches(":hover"))return;
 b.className="tafb-btn";
 for(var i=0;i<CORNERS.length;i++){
  b.style.right=b.style.bottom=b.style.left=b.style.top="";
  b.style[CORNERS[i][0]]="12px";b.style[CORNERS[i][1]]="12px";
  var e=under();
  if(!e||!interactive(e))return;
 }
 b.className="tafb-btn tafb-mini";
}
var placeTimer=0;
function placeSoon(){clearTimeout(placeTimer);placeTimer=setTimeout(place,120);}
function ready(){
 if(!document.body){setTimeout(ready,300);return;}
 document.body.appendChild(b);
 place();
 window.addEventListener("resize",placeSoon);
 setInterval(place,2000);
 try{
  new MutationObserver(function(ms){
   for(var i=0;i<ms.length;i++){var t=ms[i].target;if(t!==b&&!(t.nodeType===1&&b.contains(t))){placeSoon();break;}}
  }).observe(document.body,{childList:true,subtree:true,attributes:true});
 }catch(e){}
}
if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",ready);}else{ready();}
function openBox(){
 var mask=el("div","tafb-mask"),box=el("div","tafb-box");
 box.appendChild(el("h3",null,"意见反馈"));
 var x=el("span",null,"✕");x.className="tafb-x";x.onclick=function(){mask.remove();};box.appendChild(x);
 box.appendChild(el("div","g","游戏："+M.name+"（"+M.id+" v"+M.ver+"）"));
 var sel=el("select");
 ["题目或答案有错","操作不顺畅/点不到","界面显示问题","太简单/太难","功能建议","其他"].forEach(function(t){var o=el("option",null,t);o.value=t;sel.appendChild(o);});
 box.appendChild(sel);
 var ta=el("textarea");ta.placeholder="说说哪里有问题、希望怎么改（写清第几关/哪道题更好）";box.appendChild(ta);
 var ct=el("input");ct.placeholder="联系方式（可选，方便回访）";box.appendChild(ct);
 function payload(){
  var cat=sel.value,txt=ta.value.trim()||"（未填写具体内容）";
  var title="[反馈]["+M.id+" v"+M.ver+"] "+cat+"："+txt.slice(0,40);
  var body="【游戏】"+M.name+"\n【标识】"+M.id+" v"+M.ver+"\n【教参】"+M.jiaocan+"\n【学段/年级】"+M.stage+" / "+(M.grade||"通用")+"\n【系列】"+M.series
   +"\n【问题类型】"+cat+"\n【问题描述】"+txt+"\n【联系】"+(ct.value.trim()||"无")+"\n【时间】"+new Date().toLocaleString()+"\n【环境】"+navigator.userAgent;
  return {title:title,body:body,plain:body};
 }
 var row=el("div","tafb-row");
 var cp=el("button","tafb-cp","复制反馈内容");
 cp.onclick=function(){
  var p=payload();
  var done=function(){cp.textContent="已复制 ✔";setTimeout(function(){cp.textContent="复制反馈内容";},1600);};
  function fallback(){var t=el("textarea");t.value=p.plain;document.body.appendChild(t);t.select();try{document.execCommand("copy");done();}catch(e){}t.remove();}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(p.plain).then(done,fallback);}else{fallback();}
 };
 var ok=el("a","tafb-ok","提交（打开网页）");ok.target="_blank";ok.rel="noopener";ok.href="#";
 ok.onclick=function(e){e.preventDefault();var p=payload();
  var u=ISS+encodeURIComponent(p.title)+"&body="+encodeURIComponent(p.body);
  var a=el("a");a.href=u;a.target="_blank";a.rel="noopener";document.body.appendChild(a);a.click();a.remove();};
 row.appendChild(cp);row.appendChild(ok);box.appendChild(row);
 var tip=el("div","g","「提交」会用系统浏览器打开 GitHub 反馈页（需登录），提交即建一条带游戏标识的建议；不方便登录就「复制反馈内容」发给作者。");
 tip.style.marginTop="10px";box.appendChild(tip);
 mask.appendChild(box);mask.onclick=function(e){if(e.target===mask)mask.remove();};
 document.documentElement.appendChild(mask);
}
})();
