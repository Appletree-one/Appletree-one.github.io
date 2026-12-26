/* 蘋果樹教室：唸題目按鈕
   用法：<script src="read-aloud.js" data-read="#題目,#問句" data-at="#按鈕貼在哪裡" [data-side]></script>（data-side：放在右邊）
   只唸現在看得到的文字；瀏覽器不支援朗讀時，按鈕不會出現。 */
(function(){
  if(!('speechSynthesis' in window))return;
  var me=document.currentScript,sel=me.getAttribute('data-read').split(','),at=me.getAttribute('data-at')||sel[0];
  var b=document.createElement('button');
  b.type='button';b.textContent='🔊';b.setAttribute('aria-label','唸題目');b.title='唸題目';
  b.style.cssText='position:fixed;z-index:60;width:46px;height:46px;border-radius:50%;border:3px solid #1d5a4e;background:#fff;font-size:21px;line-height:1;padding:0;cursor:pointer;box-shadow:0 3px 8px rgba(0,0,0,.3);display:none';
  var side=me.hasAttribute('data-side');if(side){b.style.width=b.style.height='38px';b.style.fontSize='17px';}
  function vis(el){if(!el)return null;var r=el.getBoundingClientRect();if(r.width<8||r.height<8||!el.innerText.trim())return null;
    if(getComputedStyle(el).visibility==='hidden')return null;
    var x=Math.min(innerWidth-2,Math.max(1,r.left+r.width/2)),y=Math.min(innerHeight-2,Math.max(1,r.top+r.height/2)),t=document.elementFromPoint(x,y);
    if(!t)return null;
    // 被視窗蓋住時不顯示；裝飾用的文字框會讓點擊穿過去，所以同一個畫面裡都算看得到
    if(!(el.contains(t)||t.contains(el)||t===b)&&getComputedStyle(el).pointerEvents!=='none')return null;
    return r;}
  function clean(s){return s.replace(/[−–]/g,'負').replace(/(\d|x|y|\)|）)\s*負/g,'$1減').replace(/×/g,'乘以').replace(/÷/g,'除以').replace(/=/g,'等於').replace(/\+/g,'加')
    .replace(/²/g,'平方').replace(/→|＿+|▶/g,'，').replace(/\((負?[\d.]+)\s*,\s*(負?[\d.]+)\)/g,'$1，$2').replace(/\p{Extended_Pictographic}/gu,'').replace(/\s*\n\s*/g,'，').replace(/([，。！？])[，。]+/g,'$1');}
  function text(){var out=[];sel.forEach(function(s){document.querySelectorAll(s).forEach(function(e){if(vis(e))out.push(e.innerText.trim())})});return clean(out.join('。'));}
  function place(){var r=vis(document.querySelector(at));if(!r){b.style.display='none';return;}
    b.style.display='block';    b.style.left=Math.max(4,Math.min(innerWidth-50,side?r.right+8:r.right-22))+'px';b.style.top=Math.max(4,Math.min(innerHeight-50,side?r.top+r.height/2-19+(+me.getAttribute('data-dy')||0):r.top-36))+'px';}
  b.addEventListener('click',function(e){e.stopPropagation();speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(text());u.lang='zh-TW';u.rate=.88;window.__readAloud=u.text;speechSynthesis.speak(u);});
  function go(){document.body.appendChild(b);setInterval(place,400);addEventListener('resize',place);}
  if(document.body)go();else addEventListener('DOMContentLoaded',go);
})();
