(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))a(t);new MutationObserver(t=>{for(const l of t)if(l.type==="childList")for(const r of l.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&a(r)}).observe(document,{childList:!0,subtree:!0});function s(t){const l={};return t.integrity&&(l.integrity=t.integrity),t.referrerPolicy&&(l.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?l.credentials="include":t.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function a(t){if(t.ep)return;t.ep=!0;const l=s(t);fetch(t.href,l)}})();const Ae="sample-restaurant",qe="Family Guy",Ne="餐车点餐：点单与牛排熟度",Me=["点餐点酒"],Te=[{id:"scene-1-order",title:"餐车点餐",start:0,end:32,lines:[{speaker:"Peter",en:"Hey there! What can I get you?",zh:"嘿，你好！想点点什么？",marks:[{text:"Hey",type:"key"},{text:"can I",type:"liaison"},{text:"get you",type:"liaison-result",note:"getcha"}]},{speaker:"Customer",en:"I'd like a steak sandwich, medium rare please.",zh:"我要一份牛排三明治，麻烦三分熟。",marks:[{text:"a",type:"weak"},{text:"steak",type:"key"},{text:"medium rare",type:"key"}]},{speaker:"Peter",en:"Got it, one steak sandwich, medium rare, coming up!",zh:"收到，一份三分熟牛排三明治，马上就好！",marks:[{text:"Got it",type:"liaison-result",note:"godit"},{text:"coming up",type:"key"}]},{speaker:"Customer",en:"And could you throw in some fries?",zh:"能顺便加点薯条吗？",marks:[{text:"And",type:"elide",note:"d 音略读"},{text:"throw in",type:"liaison"},{text:"some",type:"weak"}]}],points:[{type:"词块",head:"What can I get you?",body:`美式餐厅、酒吧、餐车点单最高频的开场招呼，比教科书上的 May I take your order? 更口语自然。
连读提示：get you 在快速口语中常同化连读为 /ˈɡetʃə/（近似 getcha）。`,example:"Welcome in! What can I get you started with tonight?",sceneTag:"点餐点酒",register:"友好",slots:"What can I get [you / you guys] [started with]?",promptZh:"你在国外青旅帮大家去吧台点饮料，或模拟友善的餐车老板热情招呼客人点单。",fillBlank:{sentence:"Hey there! ______ you?",answer:"What can I get",hintZh:"嘿，你好！想点点什么？（餐车/吧台点餐开场）"}},{type:"文化梗",head:"Medium rare",body:`牛排熟度五档：Rare（一分熟，近生）→ Medium rare（三分熟，外焦里嫩红芯）→ Medium（五分熟）→ Medium well（七分熟）→ Well done（全熟）。
注意：不少中文机翻字幕会把 medium rare 错译成五分熟，点单时别记混。`,example:"I'll have the ribeye, medium rare, with mashed potatoes.",sceneTag:"点餐点酒",register:"中性",slots:"I'd like [菜品], [rare / medium rare / medium / well done] please.",promptZh:"你在美国小酒馆点牛排或牛肉汉堡，跟服务员说明要三分熟。",fillBlank:{sentence:"I'd like a steak sandwich, ______ please.",answer:"medium rare",hintZh:"我要一份牛排三明治，麻烦三分熟。"}}]},{id:"scene-2-pickup",title:"出餐与靠边停车",start:33,end:68,lines:[{speaker:"Peter",en:"Sure thing, just pull over by the curb for a sec.",zh:"没问题，麻烦先往路边停靠一下。",marks:[{text:"just",type:"elide",note:"t 音略读"},{text:"pull over",type:"key"},{text:"for a",type:"weak"}]},{speaker:"Customer",en:"No problem, I don't want to hold up the line.",zh:"没关系，我不想耽误后面排队的人。",marks:[{text:"want to",type:"liaison-result",note:"wanna"},{text:"hold up",type:"liaison"},{text:"the",type:"weak"}]},{speaker:"Peter",en:"Order's ready! Watch out, the plate's kinda hot.",zh:"餐好啦！小心点，盘子有点烫。",marks:[{text:"Watch out",type:"liaison"},{text:"kinda",type:"key"},{text:"hot",type:"key"}]},{speaker:"Customer",en:"Awesome, smells incredible. Keep the change!",zh:"太棒了，闻起来绝了。不用找零了！",marks:[{text:"Awesome",type:"key"},{text:"Keep the",type:"elide",note:"p 爆破略读"},{text:"change",type:"key"}]}],points:[{type:"词块",head:"Coming up",body:`服务员、厨师或咖啡师接单时的标准回应，意思是「马上来 / 这就准备」。
不仅用于上菜，也可以表示某件事即将发生（如 Next episode coming up）。`,example:"Two iced lattes? Coming right up!",sceneTag:"点餐点酒",register:"友好",slots:"[订单内容], coming [right] up!",fillBlank:{sentence:"One steak sandwich, ______!",answer:"coming up",hintZh:"一份牛排三明治，马上就好！"}},{type:"词块",head:"pull over",body:"把车靠边停下。在得来速（Drive-thru）或路边餐车取餐时，如果现做餐品要等一会儿，店员常让你往前开并 pull over 等出餐；自驾旅行遇警察或临时找路也必用。",example:"Could you pull over by the corner? I'll grab the takeout.",sceneTag:"点餐点酒",register:"中性",slots:"Pull over [by the curb / over there / for a sec].",promptZh:"朋友开车带你去海边，路边景色很好你想下车拍照，请他靠边停一下。",fillBlank:{sentence:"Just ______ by the curb for a sec.",answer:"pull over",hintZh:"先往路边停靠一下。"}}]}],Re={id:Ae,show:qe,title:Ne,frameworkTags:Me,scenes:Te},Fe=Object.freeze(Object.defineProperty({__proto__:null,default:Re,frameworkTags:Me,id:Ae,scenes:Te,show:qe,title:Ne},Symbol.toStringTag,{value:"Module"})),Pe=Object.assign({"./lessons/sample-restaurant.json":Fe}),ye=Object.entries(Pe).sort(([e],[n])=>e.localeCompare(n)).map(([,e])=>e.default);function Ce(){return ye}function Be(e){return ye.find(n=>n.id===e)}function Ge(){const e=new Map;for(const n of ye){const s=e.get(n.show);s?s.push(n):e.set(n.show,[n])}return Array.from(e.entries()).map(([n,s])=>({show:n,lessons:s}))}function ze(e){return e.scenes.reduce((n,s)=>n+s.points.length,0)}const He="drama_english_companion_v1",be="drama_english_active_lesson_v1";function oe(){return{version:1,progress:{},chunks:[],frameworks:[],sentences:[],studyDates:[],dailyFrameworkAdds:{},reviewSummary:null,partner:null,partnerQuiz:null,settings:{userName:"我",dailyLessonGoal:1,reviewReminderEnabled:!0}}}function Je(){var e,n,s;try{const a=window.localStorage.getItem(He);if(!a)return oe();const t=JSON.parse(a),l=oe();return{version:1,progress:t.progress??l.progress,chunks:Array.isArray(t.chunks)?t.chunks:l.chunks,frameworks:Array.isArray(t.frameworks)?t.frameworks:l.frameworks,sentences:Array.isArray(t.sentences)?t.sentences:l.sentences,studyDates:Array.isArray(t.studyDates)?t.studyDates:l.studyDates,dailyFrameworkAdds:t.dailyFrameworkAdds??l.dailyFrameworkAdds,reviewSummary:t.reviewSummary??null,partner:t.partner??null,partnerQuiz:t.partnerQuiz??null,settings:{userName:((e=t.settings)==null?void 0:e.userName)??l.settings.userName,dailyLessonGoal:((n=t.settings)==null?void 0:n.dailyLessonGoal)??l.settings.dailyLessonGoal,reviewReminderEnabled:((s=t.settings)==null?void 0:s.reviewReminderEnabled)??l.settings.reviewReminderEnabled}}}catch{return oe()}}function U(e){window.localStorage.setItem(He,JSON.stringify(e))}function Ze(){try{return window.localStorage.getItem(be)}catch{return null}}function ae(e){try{e?window.localStorage.setItem(be,e):window.localStorage.removeItem(be)}catch{}}function me(e,n){return e.progress[n]}function Qe(e,n){const s={...e,progress:{...e.progress,[n.lessonId]:n}};return U(s),s}function Y(){const e=new Date,n=e.getFullYear(),s=String(e.getMonth()+1).padStart(2,"0"),a=String(e.getDate()).padStart(2,"0");return`${n}-${s}-${a}`}function re(e,n){const[s,a,t]=e.split("-").map(Number),l=new Date(s,(a||1)-1,t||1);l.setDate(l.getDate()+n);const r=l.getFullYear(),c=String(l.getMonth()+1).padStart(2,"0"),d=String(l.getDate()).padStart(2,"0");return`${r}-${c}-${d}`}function fe(e,n){return e.includes(n)?e:[...e,n].sort()}function Oe(e){const n=e.scenes.flatMap(a=>a.points),s=n.filter(a=>!!a.promptZh);return s.length>=2?s.slice(0,3):n.slice(0,3)}function Ie(e){var n;return e.promptZh?e.promptZh:(n=e.fillBlank)!=null&&n.hintZh?`结合「${e.fillBlank.hintZh}」的场景，用这个表达自己造一个新句子`:`在「${e.sceneTag}」场景中，尝试用 ${e.head} 造一个日常句子`}function Ve(e,n,s,a){var z,D,b,B,O;const t=Y(),l=new Date().toISOString(),r=re(t,1),c=`${n.show} · ${n.id}`,d=n.scenes.flatMap(g=>g.points),y={...s,step:6,unlockedStep:6,done:!0,finishedAt:s.finishedAt??l,reListenScore:a};let x=0;const v=[...e.frameworks];for(const g of d){const _=((D=(z=s.outputSentences)==null?void 0:z[g.head])==null?void 0:D.trim())||void 0,R=v.findIndex(G=>G.expr===g.head&&G.source===c);R>=0?v[R]={...v[R],sceneTag:g.sceneTag,register:g.register,slots:g.slots,mySentence:_??v[R].mySentence}:(x+=1,v.push({expr:g.head,sceneTag:g.sceneTag,source:c,register:g.register,slots:g.slots,mySentence:_}))}const N=[...e.chunks];for(const g of d)N.some(R=>R.pointHead===g.head&&R.lessonId===n.id)||N.push({pointHead:g.head,lessonId:n.id,sceneTag:g.sceneTag,hintZh:((b=g.fillBlank)==null?void 0:b.hintZh)??g.body.split(`
`)[0],due:r,stage:0});const L=[...e.sentences],q=Oe(n);for(const g of q){const _=(O=(B=s.outputSentences)==null?void 0:B[g.head])==null?void 0:O.trim();if(!_)continue;const R=`${n.id}::${g.head}`,G=L.findIndex(Q=>Q.id===R),J={id:R,lessonId:n.id,pointHead:g.head,promptZh:Ie(g),sentence:_,createdAt:l};G>=0?L[G]=J:L.push(J)}const j=e.dailyFrameworkAdds[t]??0,H={...e,progress:{...e.progress,[n.id]:y},frameworks:v,chunks:N,sentences:L,studyDates:fe(e.studyDates,t),dailyFrameworkAdds:{...e.dailyFrameworkAdds,[t]:j+x}};return U(H),H}function We(e,n,s,a){const t=a.trim(),l=e.frameworks.map(c=>c.expr===n&&c.source===s?{...c,mySentence:t||void 0}:c),r={...e,frameworks:l};return U(r),r}function Ue(e,n){const s=Y(),a=e.dailyFrameworkAdds[s]??0,t={...e,frameworks:[n,...e.frameworks],dailyFrameworkAdds:{...e.dailyFrameworkAdds,[s]:a+1}};return U(t),t}function i(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function te(e){const n=Math.floor(e/60),s=Math.floor(e%60);return`${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function Ke(e,n){const s=document.createElement("section");s.className="page-content";const t=Ge().map(l=>{const r=l.lessons.map(c=>{const d=me(e,c.id),y=d!=null&&d.done?"已完成":d?`第 ${d.step}/6 步`:"未开始",x=d!=null&&d.done||d?"badge badge-accent":"badge";return`
            <button
              class="card card-interactive"
              type="button"
              data-lesson-id="${i(c.id)}"
            >
              <div class="card-meta">
                <span class="${x}">${i(y)}</span>
                <span class="badge">${i(c.frameworkTags.join(" / ")||"综合")}</span>
              </div>
              <h2 class="card-title">${i(c.title)}</h2>
              <div class="card-meta">
                <span>${c.scenes.length} 个场景</span>
                <span>·</span>
                <span>${ze(c)} 个教学点</span>
              </div>
            </button>
          `}).join("");return`
        <div class="section-label">${i(l.show)}</div>
        ${r}
      `}).join("");return s.innerHTML=`
    <header class="page-header">
      <div>
        <h1 class="page-title">课程</h1>
        <p class="page-subtitle">每集课仅需 1 个 JSON 文件，点击即进入沉浸学习流</p>
      </div>
    </header>
    ${t||'<div class="card"><p class="empty-note">暂无课程数据</p></div>'}
  `,s.querySelectorAll("[data-lesson-id]").forEach(l=>{l.addEventListener("click",()=>{const r=l.dataset.lessonId;r&&n(r)})}),s}const pe=["搭讪开场","点餐点酒","问路与交通","住宿办理","砍价与购物","拒绝与边界","吐槽与抱怨","安慰与共情","夸人与被夸","道歉与解释","求助与应急","闲聊天气话题","自我介绍与讲经历","告别与留联系方式"];function Ye(e){return e==="友好"?"badge badge-friendly":e==="粗俗"?"badge badge-vulgar":"badge"}function we(e){return(e.split("·")[0]??e).trim()}function Xe(e,n,s){const a=document.createElement("section");a.className="page-content";let t=!1,l="全部",r="全部",c="all",d=!1,y=null;const x=new Set(pe),v=()=>{var R,G,J,Q,X;const N=e.frameworks.map(o=>({owner:"mine",entry:o})),L=(((R=e.partner)==null?void 0:R.frameworks)??[]).map(o=>({owner:"partner",entry:o})),q=c==="mine"?N:c==="partner"?L:[...N,...L],j=Array.from(new Set(q.map(o=>we(o.entry.source)).filter(Boolean))),H=q.filter(({entry:o})=>!(l!=="全部"&&o.sceneTag!==l||r!=="全部"&&we(o.source)!==r)),D=Array.from(new Set([...pe,...H.map(o=>o.entry.sceneTag)])).map(o=>({sceneTag:o,items:H.filter(T=>T.entry.sceneTag===o)})).filter(o=>o.items.length>0),b=["全部",...pe].map(o=>`
        <button
          type="button"
          class="chip-btn ${l===o?"is-active":""}"
          data-filter-scene="${i(o)}"
        >${i(o)}</button>
      `).join(""),B=j.length>0?["全部",...j].map(o=>`
            <button
              type="button"
              class="chip-btn ${r===o?"is-active":""}"
              data-filter-show="${i(o)}"
            >${i(o==="全部"?"全部剧集":o)}</button>
          `).join(""):"",O=(o,T)=>{const C=T.map(({owner:E,entry:u})=>{const V=`${E}::${u.source}::${u.expr}`,h=y===V&&E==="mine";return`
            <div class="card">
              <div class="card-meta">
                <span class="${Ye(u.register)}">语气：${i(u.register)}</span>
                <span class="badge">${i(u.source)}</span>
                ${E==="partner"?'<span class="badge badge-accent">搭档</span>':""}
              </div>
              <div style="font-size:19px;font-weight:700;color:var(--text-primary);line-height:1.35;">
                ${i(u.expr)}
              </div>
              ${u.slots?`<p class="inline-hint">槽位：${i(u.slots)}</p>`:""}
              ${h?`
                <textarea class="field-textarea" data-edit-input="${i(V)}" placeholder="写下你自己的造句...">${i(u.mySentence??"")}</textarea>
                <div class="btn-row">
                  <button class="btn-secondary" type="button" data-cancel-edit>取消</button>
                  <button class="btn-primary" type="button" data-save-edit="${i(V)}" data-expr="${i(u.expr)}" data-source="${i(u.source)}">保存造句</button>
                </div>
              `:`
                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;padding-top:4px;border-top:1px solid var(--border-subtle);">
                  <p class="empty-note" style="flex:1;">
                    ${u.mySentence?`<span style="color:var(--accent);">我的造句：</span>${i(u.mySentence)}`:"暂未填写造句"}
                  </p>
                  ${E==="mine"?`<button class="btn-secondary" type="button" data-start-edit="${i(V)}" style="min-height:36px;padding:4px 10px;font-size:12px;">编辑</button>`:""}
                </div>
              `}
            </div>
          `}).join("");return`
        <div class="section-label">${i(o)}（${T.length}）</div>
        ${C}
      `},g=(o,T)=>{const C=x.has(o),E=C?T.map(({entry:u})=>`
              <div class="outing-card">
                <div class="outing-expr">${i(u.expr)}</div>
                ${u.mySentence?`<div class="outing-sentence">${i(u.mySentence)}</div>`:""}
              </div>
            `).join(""):"";return`
        <button class="group-toggle" type="button" data-toggle-outing-scene="${i(o)}">
          <span>${i(o)}（${T.length}）</span>
          <span class="inline-hint">${C?"收起 ▲":"展开 ▼"}</span>
        </button>
        ${E}
      `},_=D.length>0?D.map(o=>t?g(o.sceneTag,o.items):O(o.sceneTag,o.items)).join(""):`
          <div class="card">
            <h2 class="card-title">暂无匹配的表达框架</h2>
            <p class="empty-note">
              ${q.length===0?"完成一集课全部 6 步后，教学点与造句会自动沉淀到这里，也可以手动新增一条框架。":"当前筛选条件下暂无条目，可点「全部」查看。"}
            </p>
          </div>
        `;a.innerHTML=`
      <header class="page-header">
        <div>
          <h1 class="page-title">框架库</h1>
          <p class="page-subtitle">${t?"出门速刷模式：仅保留表达与我的造句":`已沉淀 ${q.length} 条可用口语框架`}</p>
        </div>
        <button
          type="button"
          class="switch-btn ${t?"is-on":""}"
          data-toggle-outing
          aria-pressed="${t}"
        >
          ${t?"出门模式 · 开":"出门模式"}
        </button>
      </header>

      ${t?"":`
        <div class="filter-scroll">${b}</div>
        ${B?`<div class="filter-scroll">${B}</div>`:""}
          <div class="filter-scroll">
            <button type="button" class="chip-btn ${c==="all"?"is-active":""}" data-owner="all">全部 (${N.length+L.length})</button>
            <button type="button" class="chip-btn ${c==="mine"?"is-active":""}" data-owner="mine">只看我的 (${N.length})</button>
            <button type="button" class="chip-btn ${c==="partner"?"is-active":""}" data-owner="partner">只看搭档的 (${e.partner?L.length:"未导入"})</button>
          </div>

        <div>
          <button class="btn-secondary" type="button" data-toggle-add style="width:100%;">
            ${d?"收起手动添加 ▲":"+ 手动添加一条表达框架"}
          </button>
        </div>

        ${d?`
          <div class="card">
            <input id="manual-expr" class="field-input" type="text" placeholder="英文表达，如：I'll pass on that." />
            <div class="btn-row">
              <select id="manual-scene" class="field-input">
                ${pe.map(o=>`<option value="${i(o)}">${i(o)}</option>`).join("")}
              </select>
              <select id="manual-register" class="field-input">
                <option value="友好">语气：友好</option>
                <option value="中性" selected>语气：中性</option>
                <option value="粗俗">语气：粗俗</option>
              </select>
            </div>
            <input id="manual-slots" class="field-input" type="text" placeholder="可替换槽位（可选）" />
            <textarea id="manual-sentence" class="field-textarea" placeholder="我的造句（可选）"></textarea>
            <button class="btn-primary" type="button" data-submit-manual>保存到框架库</button>
            <p class="inline-hint" id="manual-error" style="color:var(--warn-text);display:none;"></p>
          </div>
        `:""}
      `}

      ${_}
    `,(G=a.querySelector("[data-toggle-outing]"))==null||G.addEventListener("click",()=>{t=!t,y=null,v()}),a.querySelectorAll("[data-filter-scene]").forEach(o=>{o.addEventListener("click",()=>{l=o.dataset.filterScene??"全部",v()})}),a.querySelectorAll("[data-filter-show]").forEach(o=>{o.addEventListener("click",()=>{r=o.dataset.filterShow??"全部",v()})}),a.querySelectorAll("[data-owner]").forEach(o=>{o.addEventListener("click",()=>{c=o.dataset.owner??"all",v()})}),a.querySelectorAll("[data-toggle-outing-scene]").forEach(o=>{o.addEventListener("click",()=>{const T=o.dataset.toggleOutingScene;T&&(x.has(T)?x.delete(T):x.add(T),v())})}),a.querySelectorAll("[data-start-edit]").forEach(o=>{o.addEventListener("click",()=>{y=o.dataset.startEdit??null,v()})}),(J=a.querySelector("[data-cancel-edit]"))==null||J.addEventListener("click",()=>{y=null,v()}),a.querySelectorAll("[data-save-edit]").forEach(o=>{o.addEventListener("click",()=>{const T=o.dataset.saveEdit,C=o.dataset.expr,E=o.dataset.source;if(!T||!C||!E)return;const u=a.querySelector(`[data-edit-input="${CSS.escape(T)}"]`);n(C,E,(u==null?void 0:u.value)??""),y=null})}),(Q=a.querySelector("[data-toggle-add]"))==null||Q.addEventListener("click",()=>{d=!d,v()}),(X=a.querySelector("[data-submit-manual]"))==null||X.addEventListener("click",()=>{const o=a.querySelector("#manual-expr"),T=a.querySelector("#manual-scene"),C=a.querySelector("#manual-register"),E=a.querySelector("#manual-slots"),u=a.querySelector("#manual-sentence"),V=a.querySelector("#manual-error"),h=(o==null?void 0:o.value.trim())??"";if(!h){V&&(V.textContent="请先填写英文表达。",V.style.display="block");return}s({expr:h,sceneTag:(T==null?void 0:T.value)||"搭讪开场",source:"手动添加",register:(C==null?void 0:C.value)||"中性",slots:(E==null?void 0:E.value.trim())||void 0,mySentence:(u==null?void 0:u.value.trim())||void 0}),d=!1})};return v(),a}const et={key:"mark-key","liaison-result":"mark-liaison-result",liaison:"mark-liaison",elide:"mark-elide",weak:"mark-weak"};function tt(e,n){const s=[];let a=0;for(const t of n){if(!t.text)continue;let l=e.indexOf(t.text,a);if(l===-1&&(l=e.indexOf(t.text)),l===-1)continue;const r=l+t.text.length;s.some(d=>!(r<=d.start||l>=d.end))||(s.push({start:l,end:r,mark:t}),l>=a&&(a=r))}return s.sort((t,l)=>t.start-l.start)}function ve(e,n){if(!n||n.length===0)return i(e);const s=tt(e,n);if(s.length===0)return i(e);let a="",t=0;for(const l of s){l.start>t&&(a+=i(e.slice(t,l.start)));const r=i(e.slice(l.start,l.end)),c=et[l.mark.type];if(l.mark.type==="liaison-result"&&l.mark.note)a+=`<ruby class="${c}">${r}<rt class="mark-rt">${i(l.mark.note)}</rt></ruby>`;else{const d=l.mark.note?` title="${i(l.mark.note)}"`:"";a+=`<span class="${c}"${d}>${r}</span>`}t=l.end}return t<e.length&&(a+=i(e.slice(t))),a}function he(e){return`
    <div class="tips-bar">
      <button class="tips-toggle" type="button" data-toggle-tips aria-expanded="${e}">
        <span>发音标注图例（Tips）</span>
        <span>${e?"收起 ▲":"展开 ▼"}</span>
      </button>
      ${e?`
        <div class="tips-body">
          <div class="tips-samples">
            <span><span class="mark-elide">灰色划线</span>=略读</span>
            <span><span class="mark-weak">单灰色</span>=弱读</span>
            <span><ruby class="mark-liaison-result">红色<rt class="mark-rt">结果音</rt></ruby>=连读正确发音</span>
            <span><span class="mark-liaison">下划线</span>=连读</span>
            <span><span class="mark-key">蓝色</span>=重点词</span>
          </div>
        </div>
      `:""}
    </div>
  `}const st=["盲听","精讲","跟读","填空","造句","复听"];function $e(e){return e==="友好"?"badge badge-friendly":e==="粗俗"?"badge badge-vulgar":"badge"}function ke(e){return e.trim().toLowerCase().replace(/[.,!?;:'"()]/g,"").replace(/\s+/g," ")}function nt(e,n){const s=e.lines[n];if(s&&typeof s.start=="number"&&typeof s.end=="number")return{start:s.start,end:s.end};const a=Math.max(1,e.end-e.start),t=e.lines.map(y=>Math.max(8,y.en.length)),l=t.reduce((y,x)=>y+x,0)||1;let r=0;for(let y=0;y<n;y++)r+=t[y];const c=e.start+r/l*a,d=e.start+(r+t[n])/l*a;return{start:c,end:d}}function Se(e,n){return`${e}::${n}`}function at(e,n,s,a,t){var V;const l=me(n,e.id),r=l?{...l,unlockedStep:l.unlockedStep??l.step,shadowChecked:{...l.shadowChecked??{}},fillAnswers:{...l.fillAnswers??{}},outputSentences:{...l.outputSentences??{}}}:{lessonId:e.id,step:1,unlockedStep:1,done:!1,sceneIndex:0,shadowChecked:{},fillAnswers:{},outputSentences:{}};l||s(r);let c=null,d="",y=null,x=null,v="",N=!0;const L=new Set,q=(V=e.scenes[0])==null?void 0:V.points[0];q&&L.add(q.head);const j=document.createElement("section");j.className="lesson-shell";const H=document.createElement("div"),z=document.createElement("div"),D=document.createElement("div");D.className="video-stage";const b=document.createElement("div");b.className="step-panel",j.append(H,z,D,b);const B=()=>{x=null,y&&(y.pause(),y=null),c&&(URL.revokeObjectURL(c),c=null)},O=()=>{s({...r,shadowChecked:{...r.shadowChecked??{}},fillAnswers:{...r.fillAnswers??{}},outputSentences:{...r.outputSentences??{}}})},g=h=>{r.step=h,r.unlockedStep=Math.max(r.unlockedStep??1,h),v="",O(),G(),u(),window.scrollTo({top:0,behavior:"smooth"})},_=(h,f,k=1)=>{if(!y||!c){v="未挂载本地视频：可在上方选择本地剧集视频定位播放，或直接按文本继续。",u();return}v="",x=f,y.playbackRate=k,y.currentTime=Math.max(0,h),y.play().catch(()=>{v="浏览器阻止了播放，请点击视频播放按钮后重试。",u()})},R=()=>{var I,S,w,A;const h=((I=e.scenes[0])==null?void 0:I.start)??0,f=((S=e.scenes[e.scenes.length-1])==null?void 0:S.end)??0;if(c){const p=document.createElement("video");p.className="video-element",p.controls=!0,p.playsInline=!0,p.src=c,p.addEventListener("timeupdate",()=>{x!==null&&p.currentTime>=x&&(p.pause(),x=null)}),y=p;const M=document.createElement("div");M.className="video-toolbar",M.innerHTML=`
        <span class="inline-hint" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
          已挂载：${i(d)}
        </span>
        <button class="btn-secondary" type="button" data-pick-video style="min-height:36px;padding:6px 10px;font-size:12px;">
          换视频
        </button>
      `;const m=document.createElement("input");m.type="file",m.accept="video/*",m.className="file-input-hidden",(w=M.querySelector("[data-pick-video]"))==null||w.addEventListener("click",()=>m.click()),m.addEventListener("change",()=>{var P;const $=(P=m.files)==null?void 0:P[0];$&&(B(),c=URL.createObjectURL($),d=$.name,v="",R())}),D.replaceChildren(p,M,m);return}D.innerHTML=`
      <div class="video-placeholder">
        <span class="badge">本地媒体区（不内置视频）</span>
        <p class="inline-hint">
          选择本地剧集视频后，可按 ${te(h)}–${te(f)} 精准跳转或 0.75x 跟读；也可跳过视频直接走文本流程。
        </p>
        <button class="btn-secondary" type="button" data-pick-video>选择本地视频文件</button>
      </div>
      <input class="file-input-hidden" type="file" accept="video/*" data-video-input />
    `;const k=D.querySelector("[data-video-input]");(A=D.querySelector("[data-pick-video]"))==null||A.addEventListener("click",()=>k==null?void 0:k.click()),k==null||k.addEventListener("change",()=>{var M;const p=(M=k.files)==null?void 0:M[0];p&&(B(),c=URL.createObjectURL(p),d=p.name,v="",R())})},G=()=>{var k;const h=Math.min(Math.max(r.step,1),6),f=Math.min(Math.max(r.unlockedStep??h,h),6);H.innerHTML=`
      <header class="lesson-topbar">
        <button class="icon-btn" type="button" data-exit-lesson aria-label="返回课程列表">← 返回</button>
        <div class="lesson-topbar-title">
          <div class="lesson-topbar-show">${i(e.show)}</div>
          <div class="lesson-topbar-name">${i(e.title)}</div>
        </div>
        <span class="badge badge-accent">${h}/6</span>
      </header>
    `,(k=H.querySelector("[data-exit-lesson]"))==null||k.addEventListener("click",()=>{B(),t()}),z.className="step-dots",z.innerHTML=st.map((I,S)=>{const w=S+1,A=w===h?"step-dot is-current":w<=f?"step-dot is-done":"step-dot",p=w>f?"disabled":"";return`
        <button type="button" class="${A}" data-step-nav="${w}" ${p}>
          <div class="step-dot-bar"></div>
          <span class="step-dot-label">${w}.${I}</span>
        </button>
      `}).join(""),z.querySelectorAll("[data-step-nav]").forEach(I=>{I.addEventListener("click",()=>{const S=Number(I.dataset.stepNav);S>=1&&S<=f&&S!==r.step&&(r.step=S,v="",O(),G(),u())})})},J=()=>{var h;(h=b.querySelector("[data-toggle-tips]"))==null||h.addEventListener("click",()=>{N=!N,u()})},Q=()=>{var A,p,M;const h=((A=e.scenes[0])==null?void 0:A.start)??0,f=((p=e.scenes[e.scenes.length-1])==null?void 0:p.end)??0,k=r.firstListenGuess??"",I=e.scenes.map((m,$)=>`
        <button class="btn-secondary" type="button" data-blind-scene="${$}">
          片段${$+1} (${te(m.start)}–${te(m.end)})
        </button>
      `).join("");b.innerHTML=`
      <div class="card">
        <div class="card-meta">
          <span class="badge badge-accent">第 1 步 · 盲听</span>
          <span class="badge">无字幕 · 禁止透题</span>
        </div>
        <h2 class="card-title">先不看任何字幕，完整听一遍原片</h2>
        <p class="empty-note">
          听不懂很正常，先靠画面和语气猜他们在聊什么。填写你的猜测后即可解锁精讲。
        </p>
        <button class="btn-secondary" type="button" data-blind-all>
          播放本课全段（${te(h)}–${te(f)}）
        </button>
        <div class="btn-row">${I}</div>
        ${v?`<p class="inline-feedback is-warn">${i(v)}</p>`:""}
      </div>

      <div class="card">
        <label class="card-title" for="blind-guess-input">我猜这段在讲什么</label>
        <textarea
          id="blind-guess-input"
          class="field-textarea"
          placeholder="写下你的第一印象或猜到的场景大意（填完解锁第 2 步）..."
        >${i(k)}</textarea>
        <button
          class="btn-primary"
          type="button"
          data-next-step2
          ${k.trim().length===0?"disabled":""}
        >
          解锁并进入第 2 步：分段精讲
        </button>
      </div>
    `,(M=b.querySelector("[data-blind-all]"))==null||M.addEventListener("click",()=>{_(h,f,1)}),b.querySelectorAll("[data-blind-scene]").forEach(m=>{m.addEventListener("click",()=>{const $=Number(m.dataset.blindScene),P=e.scenes[$];P&&_(P.start,P.end,1)})});const S=b.querySelector("#blind-guess-input"),w=b.querySelector("[data-next-step2]");S==null||S.addEventListener("input",()=>{r.firstListenGuess=S.value,O(),w&&(w.disabled=S.value.trim().length===0)}),w==null||w.addEventListener("click",()=>{(r.firstListenGuess??"").trim().length!==0&&(r.sceneIndex=r.sceneIndex??0,g(2))})},X=()=>{var A,p,M;const h=e.scenes.length,f=Math.min(Math.max(r.sceneIndex??0,0),h-1),k=e.scenes[f],I=f===h-1,S=k.lines.map(m=>`
        <div class="line-card">
          <div class="line-speaker">${i(m.speaker)}</div>
          <div class="line-en">${ve(m.en,m.marks)}</div>
          <div class="line-zh">${i(m.zh)}</div>
        </div>
      `).join(""),w=k.points.map(m=>{const $=L.has(m.head);return`
          <div class="point-card">
            <button class="point-header" type="button" data-toggle-point="${i(m.head)}">
              <div>
                <div class="card-meta">
                  <span class="badge badge-accent">${i(m.type)}</span>
                  <span class="${$e(m.register)}">语气：${i(m.register)}</span>
                  <span class="badge">${i(m.sceneTag)}</span>
                </div>
                <div class="point-head-text">${i(m.head)}</div>
              </div>
              <span class="inline-hint">${$?"收起 ▲":"展开 ▼"}</span>
            </button>
            ${$?`
              <div class="point-body">
                <p class="point-explain">${i(m.body)}</p>
                ${m.slots?`<p class="inline-hint">可替换槽位：${i(m.slots)}</p>`:""}
                ${m.example?`<p class="point-example">例句：${i(m.example)}</p>`:""}
              </div>
            `:""}
          </div>
        `}).join("");b.innerHTML=`
      ${he(N)}

      <div class="card">
        <div class="card-meta">
          <span class="badge badge-accent">第 2 步 · 分段精讲</span>
          <span class="badge">场景 ${f+1}/${h}</span>
        </div>
        <h2 class="card-title">${i(k.title)}</h2>
        <button class="btn-secondary" type="button" data-replay-scene>
          重播本场景原片（${te(k.start)}–${te(k.end)}）
        </button>
        ${v?`<p class="inline-feedback is-warn">${i(v)}</p>`:""}
      </div>

      <div class="section-label">逐句台词与发音标注</div>
      ${S}

      <div class="section-label">本场景教学点（点击展开/收起）</div>
      ${w}

      <div class="${f>0?"btn-row":""}">
        ${f>0?'<button class="btn-secondary" type="button" data-prev-scene>上一场景</button>':""}
        <button class="btn-primary" type="button" data-next-scene>
          ${I?"完成精讲，进入第 3 步：跟读":`进入下一场景（${f+2}/${h}）`}
        </button>
      </div>
    `,J(),(A=b.querySelector("[data-replay-scene]"))==null||A.addEventListener("click",()=>{_(k.start,k.end,1)}),b.querySelectorAll("[data-toggle-point]").forEach(m=>{m.addEventListener("click",()=>{const $=m.dataset.togglePoint;$&&(L.has($)?L.delete($):L.add($),u())})}),(p=b.querySelector("[data-prev-scene]"))==null||p.addEventListener("click",()=>{r.sceneIndex=Math.max(0,f-1),v="",O(),u(),window.scrollTo({top:0,behavior:"smooth"})}),(M=b.querySelector("[data-next-scene]"))==null||M.addEventListener("click",()=>{var m;if(I)g(3);else{r.sceneIndex=f+1;const $=(m=e.scenes[r.sceneIndex])==null?void 0:m.points[0];$&&L.add($.head),v="",O(),u(),window.scrollTo({top:0,behavior:"smooth"})}})},o=()=>{var w;const h=r.shadowChecked??{},f=[];e.scenes.forEach(A=>{A.lines.forEach((p,M)=>f.push(Se(A.id,M)))});const k=f.filter(A=>h[A]).length,I=f.length>0&&k===f.length,S=e.scenes.map(A=>{const p=A.lines.map((M,m)=>{const $=Se(A.id,m),P=!!h[$];return`
              <div class="line-card">
                <div class="line-speaker">${i(M.speaker)}</div>
                <div class="line-en">${ve(M.en,M.marks)}</div>
                <div class="line-zh">${i(M.zh)}</div>
                <div class="shadow-actions">
                  <button class="shadow-btn" type="button" data-play-line="${i($)}" data-rate="1">
                    ▶ 原速
                  </button>
                  <button class="shadow-btn" type="button" data-play-line="${i($)}" data-rate="0.75">
                    0.75x 慢速
                  </button>
                  <button
                    class="shadow-check-btn ${P?"is-checked":""}"
                    type="button"
                    data-check-line="${i($)}"
                  >
                    ${P?"✓ 已跟读":"跟读完成"}
                  </button>
                </div>
              </div>
            `}).join("");return`
          <div class="section-label">${i(A.title)}</div>
          ${p}
        `}).join("");b.innerHTML=`
      ${he(N)}

      <div class="card">
        <div class="card-meta">
          <span class="badge badge-accent">第 3 步 · 跟读</span>
          <span class="badge">已完成 ${k}/${f.length}</span>
        </div>
        <h2 class="card-title">原速 + 0.75 倍速逐句跟读</h2>
        <p class="inline-hint">
          录音自听与语音识别功能本期不做（防范围膨胀），请大声张口跟读，每句完成后勾选即可。
        </p>
        ${v?`<p class="inline-feedback is-warn">${i(v)}</p>`:""}
      </div>

      ${S}

      <button class="btn-primary" type="button" data-next-step4 ${I?"":"disabled"}>
        ${I?"全部跟读完成，进入第 4 步：填空自测":`请先勾选完所有句子（${k}/${f.length}）`}
      </button>
    `,J(),b.querySelectorAll("[data-play-line]").forEach(A=>{A.addEventListener("click",()=>{const p=A.dataset.playLine,M=Number(A.dataset.rate||"1");if(!p)return;const[m,$]=p.split("::"),P=e.scenes.find(Z=>Z.id===m),K=Number($);if(!P||Number.isNaN(K))return;const ee=nt(P,K);_(ee.start,ee.end,M)})}),b.querySelectorAll("[data-check-line]").forEach(A=>{A.addEventListener("click",()=>{const p=A.dataset.checkLine;p&&(r.shadowChecked=r.shadowChecked??{},r.shadowChecked[p]=!r.shadowChecked[p],O(),u())})}),(w=b.querySelector("[data-next-step4]"))==null||w.addEventListener("click",()=>{I&&(r.fillIndex=r.fillIndex??0,g(4))})},T=()=>{var $,P,K,ee;const h=e.scenes.flatMap(Z=>Z.points).filter(Z=>!!Z.fillBlank);if(h.length===0){b.innerHTML=`
        <div class="card">
          <h2 class="card-title">本课暂无填空题</h2>
          <button class="btn-primary" type="button" data-next-step5>进入第 5 步：造句输出</button>
        </div>
      `,($=b.querySelector("[data-next-step5]"))==null||$.addEventListener("click",()=>g(5));return}const f=Math.min(Math.max(r.fillIndex??0,0),h.length-1),k=h[f],I=k.fillBlank,S=(P=r.fillAnswers)==null?void 0:P[k.head],w=f===h.length-1,A=h.every(Z=>{var ue;return!!((ue=r.fillAnswers)!=null&&ue[Z.head])});b.innerHTML=`
      <div class="card">
        <div class="card-meta">
          <span class="badge badge-accent">第 4 步 · 填空自测</span>
          <span class="badge">第 ${f+1} / ${h.length} 题</span>
        </div>
        <h2 class="card-title">根据中文提示写出地道表达</h2>
        <p class="empty-note">中文提示：${i(I.hintZh)}</p>
        <div class="quiz-sentence">${i(I.sentence)}</div>

        ${S?`
          <div class="inline-feedback ${S.correct?"is-ok":"is-warn"}">
            ${S.correct?`✓ 回答正确！你的输入：${i(S.input)}`:`你的输入：${i(S.input)}<br/>参考答案：<strong>${i(I.answer)}</strong>`}
          </div>
          <p class="inline-hint">完整表达参考：${i(I.sentence.replace("______",I.answer))}</p>
        `:`
          <input
            id="fill-answer-input"
            class="field-input"
            type="text"
            autocomplete="off"
            autocapitalize="off"
            spellcheck="false"
            placeholder="输入空缺处的英文表达..."
          />
          <button class="btn-primary" type="button" data-check-fill disabled>对答案</button>
        `}
      </div>

      ${S?`
        <div class="${f>0?"btn-row":""}">
          ${f>0?'<button class="btn-secondary" type="button" data-prev-q>上一题</button>':""}
          <button class="btn-primary" type="button" data-next-q ${w&&!A?"disabled":""}>
            ${w?"全部答完，进入第 5 步：造句输出":"下一题"}
          </button>
        </div>
      `:f>0?'<button class="btn-secondary" type="button" data-prev-q>上一题</button>':""}
    `;const p=b.querySelector("#fill-answer-input"),M=b.querySelector("[data-check-fill]");p==null||p.addEventListener("input",()=>{M&&(M.disabled=p.value.trim().length===0)});const m=()=>{if(!p)return;const Z=p.value.trim();if(!Z)return;const ue=ke(Z)===ke(I.answer);r.fillAnswers=r.fillAnswers??{},r.fillAnswers[k.head]={input:Z,correct:ue},O(),u()};M==null||M.addEventListener("click",m),p==null||p.addEventListener("keydown",Z=>{Z.key==="Enter"&&(Z.preventDefault(),m())}),(K=b.querySelector("[data-prev-q]"))==null||K.addEventListener("click",()=>{r.fillIndex=Math.max(0,f-1),O(),u()}),(ee=b.querySelector("[data-next-q]"))==null||ee.addEventListener("click",()=>{w?A&&g(5):(r.fillIndex=f+1,O(),u())})},C=()=>{const h=Oe(e),f=r.outputSentences??{},k=h.length>0&&h.every(w=>(f[w.head]??"").trim().length>0),I=h.map((w,A)=>{const p=f[w.head]??"",M=Ie(w);return`
          <div class="card">
            <div class="card-meta">
              <span class="badge badge-accent">造句 ${A+1}/${h.length}</span>
              <span class="${$e(w.register)}">${i(w.register)}</span>
            </div>
            <h3 class="card-title">${i(w.head)}</h3>
            ${w.slots?`<p class="inline-hint">框架槽位：${i(w.slots)}</p>`:""}
            <p class="empty-note">中文灵感：${i(M)}</p>
            <textarea
              class="field-textarea"
              data-output-head="${i(w.head)}"
              placeholder="用上面这个表达写一句你自己的英文..."
            >${i(p)}</textarea>
          </div>
        `}).join("");b.innerHTML=`
      <div class="card">
        <div class="card-meta">
          <span class="badge badge-accent">第 5 步 · 造句输出</span>
        </div>
        <h2 class="card-title">把剧里学到的表达变成你自己的话</h2>
        <p class="inline-hint">
          造句内容将保存到本地「造句记录」并同步沉淀进场景框架库；纠错采用异步人工复查，不在工具内实时评分。
        </p>
      </div>

      ${I}

      <button class="btn-primary" type="button" data-next-step6 ${k?"":"disabled"}>
        ${k?"保存造句，进入第 6 步：字幕复听":"请完成所有造句输入框后继续"}
      </button>
    `;const S=b.querySelector("[data-next-step6]");b.querySelectorAll("[data-output-head]").forEach(w=>{w.addEventListener("input",()=>{const A=w.dataset.outputHead;if(!A)return;r.outputSentences=r.outputSentences??{},r.outputSentences[A]=w.value,O();const p=h.every(M=>{var m;return(((m=r.outputSentences)==null?void 0:m[M.head])??"").trim().length>0});S&&(S.disabled=!p,S.textContent=p?"保存造句，进入第 6 步：字幕复听":"请完成所有造句输入框后继续")})}),S==null||S.addEventListener("click",()=>{h.every(A=>{var p;return(((p=r.outputSentences)==null?void 0:p[A.head])??"").trim().length>0})&&g(6)})},E=()=>{var A,p,M,m;const h=((A=e.scenes[0])==null?void 0:A.start)??0,f=((p=e.scenes[e.scenes.length-1])==null?void 0:p.end)??0,k=r.reListenScore??80,I=e.scenes.map(($,P)=>{const K=$.lines.map(ee=>`
            <div class="line-card">
              <div class="line-speaker">${i(ee.speaker)}</div>
              <div class="line-en">${ve(ee.en,ee.marks)}</div>
              <div class="line-zh">${i(ee.zh)}</div>
            </div>
          `).join("");return`
          <div class="section-label" style="display:flex;justify-content:space-between;align-items:center;">
            <span>场景 ${P+1}：${i($.title)}</span>
            <button class="badge badge-accent" type="button" data-relisten-scene="${P}">
              ▶ 播本段
            </button>
          </div>
          ${K}
        `}).join("");b.innerHTML=`
      ${he(N)}

      <div class="card">
        <div class="card-meta">
          <span class="badge badge-accent">第 6 步 · 字幕复听 + 收尾</span>
        </div>
        <h2 class="card-title">带着双语字幕再看一遍，验收这次全听懂了</h2>
        ${r.firstListenGuess?`<p class="inline-hint">对比你第 1 步盲听时的猜测：「${i(r.firstListenGuess)}」</p>`:""}
        <button class="btn-secondary" type="button" data-relisten-all>
          双语复听全段（${te(h)}–${te(f)}）
        </button>
        ${v?`<p class="inline-feedback is-warn">${i(v)}</p>`:""}
      </div>

      ${I}

      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <label class="card-title" for="relisten-score-slider">这次听懂了多少？</label>
          <span class="badge badge-accent" id="relisten-score-label">${k}%</span>
        </div>
        <input
          id="relisten-score-slider"
          class="range-slider"
          type="range"
          min="0"
          max="100"
          step="5"
          value="${k}"
        />
        <p class="inline-hint">
          点击「完成本课」后，本课 ${e.scenes.flatMap($=>$.points).length} 个教学点将自动沉淀至「框架库」，并加入明日复盘队列（1/3/7/14 天间隔）。
        </p>
        <button class="btn-primary" type="button" data-finish-lesson>
          完成本课（沉淀框架库 & 加入复盘）
        </button>
      </div>
    `,J(),(M=b.querySelector("[data-relisten-all]"))==null||M.addEventListener("click",()=>{_(h,f,1)}),b.querySelectorAll("[data-relisten-scene]").forEach($=>{$.addEventListener("click",()=>{const P=Number($.dataset.relistenScene),K=e.scenes[P];K&&_(K.start,K.end,1)})});const S=b.querySelector("#relisten-score-slider"),w=b.querySelector("#relisten-score-label");S==null||S.addEventListener("input",()=>{const $=Number(S.value);r.reListenScore=$,w&&(w.textContent=`${$}%`),O()}),(m=b.querySelector("[data-finish-lesson]"))==null||m.addEventListener("click",()=>{const $=Number((S==null?void 0:S.value)??r.reListenScore??80);B(),a(r,$)})},u=()=>{switch(r.step){case 1:Q();break;case 2:X();break;case 3:o();break;case 4:T();break;case 5:C();break;case 6:E();break;default:r.step=1,Q();break}};return G(),R(),u(),j}const xe=[1,3,7,14,14];function ce(e){const n=Math.min(Math.max(e,0),xe.length-1);return xe[n]}function _e(e,n=Y()){return e.chunks.filter(s=>s.due<=n)}function rt(e,n,s=Y()){if(n==="remember"){const a=Math.min(e.stage+1,4),t=ce(a);return{...e,stage:a,due:re(s,t)}}if(n==="fuzzy"){const a=ce(e.stage);return{...e,due:re(s,a)}}return{...e,stage:0,due:re(s,1)}}function it(e,n,s,a,t=Y()){const l=e.chunks.map(d=>d.pointHead===n&&d.lessonId===s?rt(d,a,t):d),r=e.reviewSummary&&e.reviewSummary.date===t?e.reviewSummary:{date:t,reviewedCount:0,rememberedCount:0,rewriteCompleted:!1},c={...e,chunks:l,studyDates:fe(e.studyDates,t),reviewSummary:{...r,reviewedCount:r.reviewedCount+1,rememberedCount:r.rememberedCount+(a==="remember"?1:0)}};return U(c),c}function lt(e,n,s,a,t=Y()){const l=a.trim(),r=new Date().toISOString(),c={id:`rewrite::${t}::${n.lessonId}::${n.pointHead}`,lessonId:n.lessonId,pointHead:n.pointHead,promptZh:s,sentence:l,createdAt:r},d=e.sentences.filter(v=>v.id!==c.id),y=e.reviewSummary&&e.reviewSummary.date===t?e.reviewSummary:{date:t,reviewedCount:0,rememberedCount:0,rewriteCompleted:!1},x={...e,sentences:[c,...d],studyDates:fe(e.studyDates,t),reviewSummary:{...y,rewriteCompleted:!0}};return U(x),x}function ot(e,n=Y()){if(e.length===0)return 0;const s=new Set(e),a=re(n,-1);let t=s.has(n)?n:s.has(a)?a:null;if(!t)return 0;let l=0;for(;t&&s.has(t);)l+=1,t=re(t,-1);return l}function je(e,n=Y()){return Object.values(e.progress).filter(s=>s.done&&s.finishedAt&&s.finishedAt.slice(0,10)===n).length}function ct(e){var s;const n={kind:"drama-english-progress",version:1,partnerName:((s=e.settings.userName)==null?void 0:s.trim())||"学习搭档",exportedAt:new Date().toISOString(),progress:e.progress,chunks:e.chunks,frameworks:e.frameworks,sentences:e.sentences,studyDates:e.studyDates,dailyFrameworkAdds:e.dailyFrameworkAdds,reviewSummary:e.reviewSummary,settings:e.settings};return JSON.stringify(n,null,2)}function De(e){if(!e||typeof e!="object")return!1;const n=e;return typeof n.progress=="object"&&n.progress!==null&&Array.isArray(n.chunks)&&Array.isArray(n.frameworks)&&Array.isArray(n.sentences)}function dt(e,n){try{const s=JSON.parse(n);if(!De(s))return{ok:!1,error:"文件格式不匹配：请导入从本工具导出的进度 JSON。"};const a={kind:"drama-english-progress",version:1,partnerName:s.partnerName||"学习搭档",exportedAt:s.exportedAt||new Date().toISOString(),progress:s.progress,chunks:s.chunks,frameworks:s.frameworks,sentences:s.sentences},t={...e,partner:a};return U(t),{ok:!0,state:t,message:`已导入「${a.partnerName}」的进度（框架 ${a.frameworks.length} 条），未修改你的本地记录。`}}catch{return{ok:!1,error:"JSON 解析失败，请确认文件未损坏。"}}}function ut(e,n){try{const s=JSON.parse(n);if(!De(s))return{ok:!1,error:"文件格式不匹配：请导入本工具导出的备份 JSON。"};const a=oe(),t={version:1,progress:s.progress,chunks:s.chunks,frameworks:s.frameworks,sentences:s.sentences,studyDates:Array.isArray(s.studyDates)?s.studyDates:a.studyDates,dailyFrameworkAdds:s.dailyFrameworkAdds??a.dailyFrameworkAdds,reviewSummary:s.reviewSummary??null,partner:e.partner,partnerQuiz:e.partnerQuiz,settings:s.settings?{userName:s.settings.userName??a.settings.userName,dailyLessonGoal:s.settings.dailyLessonGoal??a.settings.dailyLessonGoal,reviewReminderEnabled:s.settings.reviewReminderEnabled??a.settings.reviewReminderEnabled}:e.settings};return U(t),{ok:!0,state:t,message:`已完整恢复我的备份（框架 ${t.frameworks.length} 条、词块 ${t.chunks.length} 条）。`}}catch{return{ok:!1,error:"JSON 解析失败，请确认文件未损坏。"}}}function pt(){const e=oe();return ae(null),U(e),e}function mt(e,n){var c;const s=n.flatMap(d=>d.scenes.flatMap(y=>y.points.map(x=>({lessonId:d.id,point:x})))),a=new Set(e.chunks.map(d=>d.pointHead));let t=s.filter(({point:d})=>!!d.fillBlank&&a.has(d.head));if(t.length===0&&(t=s.filter(({point:d})=>!!d.fillBlank)),t.length===0)return null;const l=t.map(({lessonId:d,point:y},x)=>({id:`${d}::${x}`,sceneTag:y.sceneTag,hintZh:y.fillBlank.hintZh,sentence:y.fillBlank.sentence})),r={kind:"drama-english-quiz",version:1,fromName:((c=e.settings.userName)==null?void 0:c.trim())||"学习搭档",exportedAt:new Date().toISOString(),items:l};return JSON.stringify(r,null,2)}function vt(e,n){try{const s=JSON.parse(n);if(s.kind!=="drama-english-quiz"||!Array.isArray(s.items)||s.items.length===0)return{ok:!1,error:"不是有效的互测考卷 JSON 文件。"};const a={kind:"drama-english-quiz",version:1,fromName:s.fromName||"学习搭档",exportedAt:s.exportedAt||new Date().toISOString(),items:s.items,myAnswers:{}},t={...e,partnerQuiz:a};return U(t),{ok:!0,state:t,message:`已导入来自「${a.fromName}」的 ${a.items.length} 道互测题，可前往「今日 → 互测考卷」作答。`}}catch{return{ok:!1,error:"考卷 JSON 解析失败。"}}}function ge(e,n){const s=new Blob([n],{type:"application/json;charset=utf-8"}),a=URL.createObjectURL(s),t=document.createElement("a");t.href=a,t.download=e,document.body.appendChild(t),t.click(),t.remove(),window.setTimeout(()=>URL.revokeObjectURL(a),1e3)}function ht(e,n,s){const a=document.createElement("section");a.className="page-content";let t=!1,l=!1,r=!1,c=null;const d=()=>{var H,z,D,b,B,O,g,_,R,G,J,Q,X;const y=Y(),x=e.chunks.length>0?e.chunks.map(o=>{const T=o.due<=y;return`
                <div class="list-row">
                  <div style="min-width:0;padding-right:8px;">
                    <div class="list-row-title">${i(o.pointHead)}</div>
                    <div class="list-row-desc">${i(o.sceneTag)} · Lv.${o.stage}（${ce(o.stage)}天）· 下次 ${i(o.due)}</div>
                  </div>
                  <span class="badge ${T?"badge-accent":""}">${T?"待复盘":"已排期"}</span>
                </div>
              `}).join(""):'<p class="empty-note">暂无词块记录，完成一集课后会自动入本。</p>',v=e.sentences.length>0?e.sentences.map(o=>`
              <div class="list-row" style="flex-direction:column;align-items:flex-start;gap:4px;">
                <div class="card-meta">
                  <span class="badge badge-accent">${i(o.pointHead)}</span>
                  <span>${i(o.createdAt.slice(0,10))}</span>
                </div>
                <div class="list-row-title">${i(o.sentence)}</div>
                <div class="list-row-desc">灵感：${i(o.promptZh)}</div>
              </div>
            `).join(""):'<p class="empty-note">暂无造句记录。</p>';a.innerHTML=`
      <header class="page-header">
        <div>
          <h1 class="page-title">我的</h1>
          <p class="page-subtitle">本地存储 · 无账号 · 双人靠 JSON 互导同步</p>
        </div>
      </header>

      <div class="card">
        <button class="list-row" type="button" data-toggle-chunks style="width:100%;text-align:left;">
          <div>
            <div class="list-row-title">词块本</div>
            <div class="list-row-desc">已入队词块：${e.chunks.length} 条</div>
          </div>
          <span class="badge badge-accent">${t?"收起 ▲":"查看 ▼"}</span>
        </button>
        ${t?`<div style="border-top:1px solid var(--border-subtle);padding-top:6px;">${x}</div>`:""}

        <button class="list-row" type="button" data-toggle-sentences style="width:100%;text-align:left;">
          <div>
            <div class="list-row-title">造句记录</div>
            <div class="list-row-desc">已保存造句：${e.sentences.length} 条</div>
          </div>
          <span class="badge badge-accent">${l?"收起 ▲":"查看 ▼"}</span>
        </button>
        ${l?`<div style="border-top:1px solid var(--border-subtle);padding-top:6px;">${v}</div>`:""}
      </div>

      <div class="section-label">双人同步 & 数据备份</div>
      <div class="card">
        <div class="list-row">
          <div>
            <div class="list-row-title">我的称呼（导出时显示给搭档）</div>
            <div class="list-row-desc">仅保存在本地 JSON 内</div>
          </div>
          <input
            id="my-nickname-input"
            class="field-input"
            type="text"
            style="width:120px;min-height:38px;padding:6px 10px;font-size:13px;"
            value="${i(e.settings.userName??"我")}"
          />
        </div>

        <button class="btn-primary" type="button" data-export-mine>
          导出我的进度 JSON（可发给搭档或备份）
        </button>

        <div class="btn-row">
          <button class="btn-secondary" type="button" data-import-partner>
            导入搭档进度
          </button>
          <button class="btn-secondary" type="button" data-restore-mine>
            恢复我的备份
          </button>
        </div>

        <div class="btn-row">
          <button class="btn-secondary" type="button" data-export-quiz>
            生成搭档互测卷
          </button>
          <button class="btn-secondary" type="button" data-import-quiz>
            导入搭档考卷
          </button>
        </div>

        <p class="inline-hint">
          「导入搭档进度」仅更新搭档状态与框架库合并查看，绝不覆盖本人学习记录；「恢复我的备份」用于清空或换机后还原本人数据。
        </p>

        ${c?`<p class="inline-feedback ${c.ok?"is-ok":"is-warn"}">${i(c.text)}</p>`:""}

        <input class="file-input-hidden" type="file" accept="application/json,.json" data-file-partner />
        <input class="file-input-hidden" type="file" accept="application/json,.json" data-file-restore />
        <input class="file-input-hidden" type="file" accept="application/json,.json" data-file-quiz />

        <div style="padding-top:6px;border-top:1px solid var(--border-subtle);">
          ${r?`
            <p class="inline-feedback is-warn" style="margin-bottom:8px;">
              确认清空全部本地学习进度、词块与造句吗？（建议先导出备份）
            </p>
            <div class="btn-row">
              <button class="btn-secondary" type="button" data-cancel-clear>取消</button>
              <button class="btn-secondary" type="button" data-do-clear style="color:var(--warn-text);border-color:rgba(248,113,113,0.5);">确认清空</button>
            </div>
          `:`
            <button class="btn-secondary" type="button" data-ask-clear style="width:100%;color:var(--warn-text);">
              清空本地数据
            </button>
          `}
        </div>
      </div>

      <div class="section-label">本地学习设置</div>
      <div class="card">
        <div class="list-row">
          <div>
            <div class="list-row-title">每日新课目标</div>
            <div class="list-row-desc">建议 1 集/天，控制在 1 小时以内</div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button class="icon-btn" type="button" data-goal-dec style="min-width:36px;min-height:36px;padding:0;">-</button>
            <span class="badge badge-accent">${e.settings.dailyLessonGoal} 集</span>
            <button class="icon-btn" type="button" data-goal-inc style="min-width:36px;min-height:36px;padding:0;">+</button>
          </div>
        </div>
        <div class="list-row">
          <div>
            <div class="list-row-title">复盘提醒状态</div>
            <div class="list-row-desc">仅本地 UI 状态标记，不发系统推送</div>
          </div>
          <button
            class="switch-btn ${e.settings.reviewReminderEnabled?"is-on":""}"
            type="button"
            data-toggle-reminder
          >
            ${e.settings.reviewReminderEnabled?"开启":"关闭"}
          </button>
        </div>
      </div>
    `,(H=a.querySelector("[data-toggle-chunks]"))==null||H.addEventListener("click",()=>{t=!t,d()}),(z=a.querySelector("[data-toggle-sentences]"))==null||z.addEventListener("click",()=>{l=!l,d()});const N=a.querySelector("#my-nickname-input");N==null||N.addEventListener("change",()=>{n({...e.settings,userName:N.value.trim()||"我"})}),(D=a.querySelector("[data-export-mine]"))==null||D.addEventListener("click",()=>{const o=ct(e);ge(`drama-english-progress-${y}.json`,o),c={ok:!0,text:"已生成并下载你的进度 JSON 文件。"},d()});const L=a.querySelector("[data-file-partner]"),q=a.querySelector("[data-file-restore]"),j=a.querySelector("[data-file-quiz]");(b=a.querySelector("[data-import-partner]"))==null||b.addEventListener("click",()=>{L==null||L.click()}),(B=a.querySelector("[data-restore-mine]"))==null||B.addEventListener("click",()=>{q==null||q.click()}),(O=a.querySelector("[data-import-quiz]"))==null||O.addEventListener("click",()=>{j==null||j.click()}),(g=a.querySelector("[data-export-quiz]"))==null||g.addEventListener("click",()=>{const o=mt(e,Ce());if(!o){c={ok:!1,text:"暂无可出题的带空词块，请先载入课程。"},d();return}ge(`partner-quiz-${y}.json`,o),c={ok:!0,text:"已生成给搭档的互测考卷（仅含中文提示与带空句）。"},d()}),L==null||L.addEventListener("change",async()=>{var E;const o=(E=L.files)==null?void 0:E[0];if(!o)return;const T=await o.text(),C=dt(e,T);C.ok?(c={ok:!0,text:C.message},s(C.state)):(c={ok:!1,text:C.error},d())}),q==null||q.addEventListener("change",async()=>{var E;const o=(E=q.files)==null?void 0:E[0];if(!o)return;const T=await o.text(),C=ut(e,T);C.ok?(c={ok:!0,text:C.message},s(C.state)):(c={ok:!1,text:C.error},d())}),j==null||j.addEventListener("change",async()=>{var E;const o=(E=j.files)==null?void 0:E[0];if(!o)return;const T=await o.text(),C=vt(e,T);C.ok?(c={ok:!0,text:C.message},s(C.state)):(c={ok:!1,text:C.error},d())}),(_=a.querySelector("[data-ask-clear]"))==null||_.addEventListener("click",()=>{r=!0,d()}),(R=a.querySelector("[data-cancel-clear]"))==null||R.addEventListener("click",()=>{r=!1,d()}),(G=a.querySelector("[data-do-clear]"))==null||G.addEventListener("click",()=>{const o=pt();r=!1,c={ok:!0,text:"本地数据已清空。"},s(o)}),(J=a.querySelector("[data-goal-dec]"))==null||J.addEventListener("click",()=>{const o=Math.max(1,e.settings.dailyLessonGoal-1);n({...e.settings,dailyLessonGoal:o})}),(Q=a.querySelector("[data-goal-inc]"))==null||Q.addEventListener("click",()=>{const o=Math.min(5,e.settings.dailyLessonGoal+1);n({...e.settings,dailyLessonGoal:o})}),(X=a.querySelector("[data-toggle-reminder]"))==null||X.addEventListener("click",()=>{n({...e.settings,reviewReminderEnabled:!e.settings.reviewReminderEnabled})})};return d(),a}function bt(e,n,s){var d;const a=document.createElement("section");a.className="lesson-shell";const t=e.partnerQuiz;if(!t)return a.innerHTML=`
      <header class="lesson-topbar">
        <button class="icon-btn" type="button" data-exit-quiz>← 返回</button>
        <div class="lesson-topbar-title">
          <div class="lesson-topbar-show">双人互测</div>
          <div class="lesson-topbar-name">互测考卷</div>
        </div>
        <span class="badge">空</span>
      </header>
      <div class="card"><p class="empty-note">当前尚未导入搭档考卷。</p></div>
    `,(d=a.querySelector("[data-exit-quiz]"))==null||d.addEventListener("click",s),a;let l={...t.myAnswers??{}},r="";const c=()=>{var x,v;const y=t.items.map((N,L)=>`
        <div class="card">
          <div class="card-meta">
            <span class="badge badge-accent">第 ${L+1}/${t.items.length} 题</span>
            <span class="badge">${i(N.sceneTag)}</span>
          </div>
          <p class="empty-note">中文提示：${i(N.hintZh)}</p>
          <div class="quiz-sentence">${i(N.sentence)}</div>
          <input
            class="field-input"
            type="text"
            data-quiz-item="${i(N.id)}"
            placeholder="填入你的英文作答..."
            value="${i(l[N.id]??"")}"
          />
        </div>
      `).join("");a.innerHTML=`
      <header class="lesson-topbar">
        <button class="icon-btn" type="button" data-exit-quiz>← 返回</button>
        <div class="lesson-topbar-title">
          <div class="lesson-topbar-show">来自：${i(t.fromName||"搭档")}</div>
          <div class="lesson-topbar-name">搭档互测考卷（${t.items.length} 题）</div>
        </div>
        <span class="badge badge-accent">作答中</span>
      </header>

      ${y}

      ${r?`<p class="inline-feedback is-ok">${i(r)}</p>`:""}

      <button class="btn-primary" type="button" data-export-answers>
        导出我的作答 JSON（发回给搭档核对）
      </button>
    `,(x=a.querySelector("[data-exit-quiz]"))==null||x.addEventListener("click",s),a.querySelectorAll("[data-quiz-item]").forEach(N=>{N.addEventListener("input",()=>{const L=N.dataset.quizItem;if(!L)return;l[L]=N.value;const q={...t,myAnswers:l},j={...e,partnerQuiz:q};U(j),n(j)})}),(v=a.querySelector("[data-export-answers]"))==null||v.addEventListener("click",()=>{const N=JSON.stringify({kind:"drama-english-quiz-answers",answeredBy:e.settings.userName||"我",answeredAt:new Date().toISOString(),fromName:t.fromName,results:t.items.map(L=>({hintZh:L.hintZh,sentence:L.sentence,answer:l[L.id]??""}))},null,2);ge("partner-quiz-answers.json",N),r="已导出作答结果 JSON，可发给搭档核对！",c()})};return c(),a}const Le=["想象你在国外青旅交朋友或聚会闲聊，换个对象再说一遍","想象你在自由行途中遇到陌生人或店员，用这个表达自然开口","想象你正在给同行学习搭档发语音吐槽或分享经历"];function gt(e,n,s,a){let t=e;const l=Y(),r=_e(t,l),c=r.length>0?[...r]:n?[...t.chunks]:[];let d=0,y=!1,x=c.length>0?"cards":t.chunks.length>0?"rewrite":"summary",v=0,N=0;const L=c.length>0?c:t.chunks,q=L.length>0?L[Math.floor(Math.random()*L.length)]:null,j=q?`${Le[Math.floor(Math.random()*Le.length)]}（原义：${q.hintZh}）`:"";let H="";const z=document.createElement("section");z.className="lesson-shell";const D=()=>{var G,J,Q,X,o,T,C;const b=`
      <header class="lesson-topbar">
        <button class="icon-btn" type="button" data-exit-review>← 返回</button>
        <div class="lesson-topbar-title">
          <div class="lesson-topbar-show">间隔复盘</div>
          <div class="lesson-topbar-name">${x==="cards"?`闪测 ${d+1}/${c.length}`:x==="rewrite"?"造句重写":"今日小结"}</div>
        </div>
        <span class="badge badge-accent">${x==="cards"?`${d+1}/${c.length}`:x==="rewrite"?"收尾题":"完成"}</span>
      </header>
    `;if(x==="cards"){const E=c[d],u=t.frameworks.find(f=>f.expr===E.pointHead),V=ce(Math.min(E.stage+1,4)),h=ce(E.stage);z.innerHTML=`
        ${b}
        <div class="flashcard">
          <div>
            <div class="card-meta">
              <span class="badge badge-accent">${i(E.sceneTag)}</span>
              <span class="badge">阶段 Lv.${E.stage}</span>
            </div>
            <div class="flashcard-zh" style="margin-top:14px;">${i(E.hintZh)}</div>
          </div>

          ${y?`
            <div style="border-top:1px solid var(--border-subtle);padding-top:14px;display:flex;flex-direction:column;gap:8px;">
              <div class="flashcard-en">${i(E.pointHead)}</div>
              ${u!=null&&u.slots?`<p class="inline-hint">槽位：${i(u.slots)}</p>`:""}
              ${u!=null&&u.mySentence?`<p class="inline-hint">你的造句：${i(u.mySentence)}</p>`:""}
            </div>
          `:`
            <p class="inline-hint">先尝试自己开口说出这句英文，再点下方「看答案」。</p>
          `}
        </div>

        ${y?`
          <div class="rating-row">
            <button class="rate-btn is-forgot" type="button" data-rate="forgot">
              忘了
              <span>明天再来</span>
            </button>
            <button class="rate-btn" type="button" data-rate="fuzzy">
              模糊
              <span>+${h} 天不变</span>
            </button>
            <button class="rate-btn is-remember" type="button" data-rate="remember">
              记得
              <span>+${V} 天</span>
            </button>
          </div>
        `:`
          <button class="btn-primary" type="button" data-reveal-card>看答案</button>
        `}
      `,(G=z.querySelector("[data-exit-review]"))==null||G.addEventListener("click",a),(J=z.querySelector("[data-reveal-card]"))==null||J.addEventListener("click",()=>{y=!0,D()}),z.querySelectorAll("[data-rate]").forEach(f=>{f.addEventListener("click",()=>{const k=f.dataset.rate;k&&(t=it(t,E.pointHead,E.lessonId,k,l),s(t),v+=1,k==="remember"&&(N+=1),d<c.length-1?(d+=1,y=!1):x=q?"rewrite":"summary",D())})});return}if(x==="rewrite"&&q){z.innerHTML=`
        ${b}
        <div class="card">
          <div class="card-meta">
            <span class="badge badge-accent">复盘末尾 · 造句重写</span>
            <span class="badge">${i(q.sceneTag)}</span>
          </div>
          <h2 class="card-title">${i(q.pointHead)}</h2>
          <p class="empty-note">新场景灵感：${i(j)}</p>
          <textarea
            id="rewrite-input"
            class="field-textarea"
            placeholder="用这个旧词块写一句全新的英文..."
          >${i(H)}</textarea>
          <button
            class="btn-primary"
            type="button"
            data-save-rewrite
            ${H.trim().length===0?"disabled":""}
          >
            保存新造句，查看今日小结
          </button>
        </div>
      `,(Q=z.querySelector("[data-exit-review]"))==null||Q.addEventListener("click",a);const E=z.querySelector("#rewrite-input"),u=z.querySelector("[data-save-rewrite]");E==null||E.addEventListener("input",()=>{H=E.value,u&&(u.disabled=H.trim().length===0)}),u==null||u.addEventListener("click",()=>{H.trim()&&(t=lt(t,q,j,H,l),s(t),x="summary",D())});return}const B=je(t,l),O=v>0?v:((X=t.reviewSummary)==null?void 0:X.date)===l?t.reviewSummary.reviewedCount:0,g=v>0?N:((o=t.reviewSummary)==null?void 0:o.date)===l?t.reviewSummary.rememberedCount:0,_=O>0?Math.round(g/O*100):100,R=t.dailyFrameworkAdds[l]??0;z.innerHTML=`
      ${b}
      <div class="card">
        <div class="card-meta">
          <span class="badge badge-friendly">今日复盘已完成</span>
          <span class="badge">${i(l)}</span>
        </div>
        <h2 class="card-title">今日学习小结</h2>
        <div class="stat-row">
          <div class="stat-box">
            <span class="stat-value">${B}/${t.settings.dailyLessonGoal}</span>
            <span class="stat-label">今日新课完成</span>
          </div>
          <div class="stat-box">
            <span class="stat-value">${O>0?`${_}%`:"—"}</span>
            <span class="stat-label">复盘记得率（${g}/${O}）</span>
          </div>
        </div>
        <div class="stat-box">
          <span class="stat-value">+${R} 条</span>
          <span class="stat-label">今日框架库新增（累计 ${t.frameworks.length} 条）</span>
        </div>
        <button class="btn-primary" type="button" data-done-summary>回到今日页</button>
      </div>
    `,(T=z.querySelector("[data-exit-review]"))==null||T.addEventListener("click",a),(C=z.querySelector("[data-done-summary]"))==null||C.addEventListener("click",a)};return D(),z}function yt(e,n,s,a){var z,D,b,B,O;const t=document.createElement("section");t.className="page-content";const l=Ce(),r=l.find(g=>{var _;return!((_=me(e,g.id))!=null&&_.done)})??l[0],c=Y(),d=_e(e,c),y=ot(e.studyDates,c),x=Object.values(e.progress).filter(g=>g.done).length,v=je(e,c),N=e.dailyFrameworkAdds[c]??0,L=e.partner?Object.values(e.partner.progress).filter(g=>g.done).length:null,q=r?me(e,r.id):void 0,j=q!=null&&q.done?"已完成":q?`进行中 · 第 ${q.step}/6 步`:"未开始",H=e.reviewSummary&&e.reviewSummary.date===c?e.reviewSummary:null;return t.innerHTML=`
    <header class="page-header">
      <div>
        <h1 class="page-title">今日</h1>
        <p class="page-subtitle">新课 ≤40 分钟 · 复盘 ≤15 分钟</p>
      </div>
      <span class="badge badge-accent">目标 ${e.settings.dailyLessonGoal} 集/天</span>
    </header>

    <div class="stat-row">
      <div class="stat-box">
        <span class="stat-value">${y} 天</span>
        <span class="stat-label">连续学习天数</span>
      </div>
      <div class="stat-box">
        <span class="stat-value">${d.length} 条</span>
        <span class="stat-label">今日待复盘词块</span>
      </div>
    </div>

    <div class="section-label">今日新课</div>
    ${r?`
      <div class="card">
        <div class="card-meta">
          <span class="badge badge-accent">${i(r.show)}</span>
          <span class="badge">${i(j)}</span>
          <span class="badge">今日 ${v}/${e.settings.dailyLessonGoal}</span>
        </div>
        <h2 class="card-title">${i(r.title)}</h2>
        <div class="card-meta">
          <span>${r.scenes.length} 个场景</span>
          <span>·</span>
          <span>${ze(r)} 个教学点</span>
        </div>
        <button class="btn-primary" type="button" data-open-lesson="${i(r.id)}">
          ${q&&!q.done?"继续学习":q!=null&&q.done?"重温本课":"进入一集课"}
        </button>
      </div>
    `:'<div class="card"><p class="empty-note">暂无课程 JSON，请在 src/data/lessons/ 下添加。</p></div>'}

    <div class="section-label">今日复盘</div>
    <div class="card">
      ${d.length>0?`
        <div class="card-meta">
          <span class="badge badge-accent">待闪测 ${d.length} 条</span>
          <span class="badge">1/3/7/14 天间隔</span>
        </div>
        <h2 class="card-title">今日词块闪测 + 造句重写</h2>
        <p class="empty-note">先看中文释义默念英文，再翻卡自评「记得 / 模糊 / 忘了」。</p>
        <button class="btn-primary" type="button" data-start-review="due">开始今日复盘</button>
      `:e.chunks.length>0?`
        <div class="card-meta">
          <span class="badge badge-friendly">今日队列已清零</span>
          <span class="badge">词块库共 ${e.chunks.length} 条</span>
        </div>
        <h2 class="card-title">${H?"今日复盘已完成":"今天暂无到期词块"}</h2>
        ${H?`<p class="empty-note">今日小结：新课 ${v}/${e.settings.dailyLessonGoal} 集 · 复盘记得率 ${H.reviewedCount>0?Math.round(H.rememberedCount/H.reviewedCount*100):100}%（${H.rememberedCount}/${H.reviewedCount}）· 框架新增 +${N} 条</p>`:'<p class="empty-note">刚学完新课时，词块会在明天（+1 天）自动进入今日复盘队列。</p>'}
        <button class="btn-secondary" type="button" data-start-review="all">手动加练全部词块</button>
      `:`
        <h2 class="card-title">暂无复盘词块</h2>
        <p class="empty-note">先完成一集新课，本课教学点会自动按 1/3/7/14 天节奏加入明日复盘队列。</p>
      `}

      ${e.partnerQuiz?`
        <div style="border-top:1px solid var(--border-subtle);padding-top:10px;display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <div class="list-row-title">搭档互测考卷（${e.partnerQuiz.items.length} 题）</div>
            <div class="list-row-desc">来自：${i(e.partnerQuiz.fromName||"学习搭档")}</div>
          </div>
          <button class="btn-secondary" type="button" data-open-partner-quiz>去作答</button>
        </div>
      `:""}
    </div>

    <div class="section-label">双人进度概览</div>
    <div class="card">
      <div class="list-row">
        <div>
          <div class="list-row-title">${i(e.settings.userName||"我")}</div>
          <div class="list-row-desc">已完成 ${x} 集课 · 已沉淀 ${e.frameworks.length} 条框架</div>
        </div>
        <span class="badge badge-accent">本地已启用</span>
      </div>
      <div class="list-row">
        <div>
          <div class="list-row-title">${i(((z=e.partner)==null?void 0:z.partnerName)||"学习搭档")}</div>
          <div class="list-row-desc">${L===null?"前往「我的 → 导入搭档进度」上传对方 JSON 即可同步":`已完成 ${L} 集课 · ${((D=e.partner)==null?void 0:D.frameworks.length)??0} 条框架（同步于 ${i((((b=e.partner)==null?void 0:b.exportedAt)??"").slice(0,10))}）`}</div>
        </div>
        <span class="badge ${e.partner?"badge-friendly":""}">${e.partner?"已同步":"待导入"}</span>
      </div>
    </div>
  `,(B=t.querySelector("[data-open-lesson]"))==null||B.addEventListener("click",g=>{const _=g.currentTarget.dataset.openLesson;_&&n(_)}),t.querySelectorAll("[data-start-review]").forEach(g=>{g.addEventListener("click",()=>{s(g.dataset.startReview==="all")})}),(O=t.querySelector("[data-open-partner-quiz]"))==null||O.addEventListener("click",a),t}const ft=[{id:"today",label:"今日",iconSvg:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>'},{id:"courses",label:"课程",iconSvg:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M10 9l5 2-5 2V9z"/></svg>'},{id:"frameworks",label:"框架库",iconSvg:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h10M4 18h14"/></svg>'},{id:"mine",label:"我的",iconSvg:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>'}];let F=Je(),ne="today",se=Ze(),ie=null,de=!1;const le=document.getElementById("app");function Ee(e){ie=null,de=!1,se=e,ae(e),W()}function wt(e){se=null,ae(null),de=!1,ie={extraAll:e},W()}function $t(){se=null,ae(null),ie=null,de=!0,W()}function kt(e){F=Qe(F,e)}function St(e,n,s){F=We(F,e,n,s),W()}function xt(e){F=Ue(F,e),W()}function Lt(e){F={...F,settings:e},U(F),W()}function Et(e){F=e,W()}function At(){const e=document.createElement("nav");return e.className="bottom-nav",e.setAttribute("aria-label","主导航"),e.innerHTML=ft.map(n=>`
      <button
        type="button"
        class="nav-item ${n.id===ne?"is-active":""}"
        data-tab-id="${n.id}"
      >
        <span class="nav-icon">${n.iconSvg}</span>
        <span>${n.label}</span>
      </button>
    `).join(""),e.querySelectorAll("[data-tab-id]").forEach(n=>{n.addEventListener("click",()=>{const s=n.dataset.tabId;s&&s!==ne&&(ne=s,W())})}),e}function W(){if(!le)return;const e=document.createElement("div");if(e.className="app-shell",se){const s=Be(se);if(s){e.appendChild(at(s,F,kt,(a,t)=>{F=Ve(F,s,a,t),se=null,ae(null),ne="today",W()},()=>{se=null,ae(null),W()})),le.replaceChildren(e);return}se=null,ae(null)}if(ie){e.appendChild(gt(F,ie.extraAll,s=>{F=s},()=>{ie=null,ne="today",W()})),le.replaceChildren(e);return}if(de){e.appendChild(bt(F,s=>{F=s},()=>{de=!1,ne="today",W()})),le.replaceChildren(e);return}let n;switch(ne){case"today":n=yt(F,Ee,wt,$t);break;case"courses":n=Ke(F,Ee);break;case"frameworks":n=Xe(F,St,xt);break;case"mine":n=ht(F,Lt,Et);break}e.appendChild(n),e.appendChild(At()),le.replaceChildren(e)}W();
