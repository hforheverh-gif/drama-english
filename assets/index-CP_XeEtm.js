(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))s(t);new MutationObserver(t=>{for(const o of t)if(o.type==="childList")for(const l of o.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&s(l)}).observe(document,{childList:!0,subtree:!0});function r(t){const o={};return t.integrity&&(o.integrity=t.integrity),t.referrerPolicy&&(o.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?o.credentials="include":t.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(t){if(t.ep)return;t.ep=!0;const o=r(t);fetch(t.href,o)}})();const ee=1,he="内置场景包";function n(e,a,r,s){return{expr:e,sceneTag:a,source:he,register:r,slots:s}}const V=[n("Mind if I join you?","搭讪开场","友好","join 可换 sit here / take this seat｜不介意我坐这儿吗，青旅、吧台万能开场"),n("Is this seat taken?","搭讪开场","友好","seat 可换 spot / table｜问空位是否有人，最自然的搭话由头"),n("I love your ___. Where did you get it?","搭讪开场","友好","___ 填 outfit / jacket / tattoo / camera｜先夸再问来源，对方很难不接话"),n("Are you traveling or do you live here?","搭讪开场","友好","traveling 可换 backpacking / here on holiday｜一句分清游客还是本地人，话题自动展开"),n("How long have you been in ___?","搭讪开场","友好","___ 填城市名｜问对方在这儿待了多久，后接推荐求带飞"),n("First time here?","搭讪开场","中性","极简开场｜对方答 yes 就顺势聊初印象，答 no 就请他当向导"),n("Can I get a ___, please?","点餐点酒","友好","___ 填菜品/饮品名｜比 I want 礼貌十倍的点单句式"),n("I'll have the ___.","点餐点酒","中性","___ 填菜名｜决定好之后的利落点单，服务员最爱听"),n("What do you recommend?","点餐点酒","友好","后接 anything local? 更地道｜看不懂菜单时的救命句"),n("Can I have it less spicy?","点餐点酒","中性","less spicy 可换 no peanuts / extra cheese｜提口味调整的万能句"),n("Could we split the bill?","点餐点酒","中性","split 可换 go Dutch｜AA 制说法，想单独付说 separate checks"),n("Can I get this to go?","点餐点酒","中性","to go = 打包带走｜英式可说 takeaway，吃不完别浪费"),n("Excuse me, how do I get to ___?","问路与交通","友好","___ 填地点｜问路标准开场，先 Excuse me 再开口"),n("Is it within walking distance?","问路与交通","中性","回答常用 about a 10-minute walk｜判断要不要打车就靠这句"),n("Which platform does the ___ train leave from?","问路与交通","中性","___ 填目的地｜火车站问站台，platform 也可换 track（美式）"),n("Does this bus go to ___?","问路与交通","中性","___ 填站名/地标｜上车前跟司机确认，省得坐反"),n("Could you drop me off at ___?","问路与交通","中性","___ 填地址/酒店名｜出租车、网约车下单后的口头确认"),n("I'm lost. Could you point me in the right direction?","问路与交通","友好","point me 可换 show me on the map｜直接亮手机地图对方秒懂"),n("I have a reservation under the name ___.","住宿办理","中性","___ 填订房姓名｜入住第一句，护照和订单一起递过去"),n("Is breakfast included?","住宿办理","中性","included 可问 Wi-Fi / towels / lockers｜青旅必问清单句"),n("What time is check-out?","住宿办理","中性","后接 Can I get a late check-out?｜问退房与延迟退房"),n("Can I leave my bag here after check-out?","住宿办理","友好","bag 可换 luggage / backpack｜退房后寄存行李赶晚班车全靠它"),n("The ___ in my room isn't working.","住宿办理","中性","___ 填 shower / AC / hot water / lock｜报修句式，平静陈述即可"),n("Is there a quieter room available?","住宿办理","友好","quieter 可换 a room away from the street｜嫌吵换房，别硬扛"),n("How much is this?","砍价与购物","中性","指着东西问价｜市场开场白，问完别急着接话"),n("That's a bit more than I expected.","砍价与购物","中性","委婉版「太贵了」｜比 too expensive 礼貌，给对方降价台阶"),n("Can you do a better price?","砍价与购物","中性","do 可换 give me｜砍价核心句，语气轻松别凶"),n("If I take two, can you knock a bit off?","砍价与购物","中性","knock off = 减掉一点｜买两件打包砍价，成功率最高"),n("I'm just looking, thanks.","砍价与购物","友好","逛店防推销护身符｜店员贴上来时微笑说这句"),n("Do you take cards?","砍价与购物","中性","cards 可换 Alipay / cash only?｜付款前确认，免得白挑"),n("No thanks, I'm good.","拒绝与边界","友好","拒绝推销/劝酒/搭讪的万能句｜微笑说完就走，别解释"),n("I'll pass on that.","拒绝与边界","中性","pass on = 这次就不参与了｜拒绝邀约、加菜、续杯都适用"),n("I'd rather not, if that's okay.","拒绝与边界","友好","语气最软的拒绝｜对方给台阶时顺势下"),n("Please don't. I mean it.","拒绝与边界","中性","I mean it = 我是认真的｜对方越界时收起笑容说这句"),n("I'm not comfortable with that.","拒绝与边界","中性","万能边界句｜拍照、拼车、换钱等任何让你不舒服的事"),n("Let me think about it and get back to you.","拒绝与边界","中性","拖延式拒绝｜不当场答应推销、邀约、合伙，留后路"),n("This is taking forever.","吐槽与抱怨","中性","排队、等车、办手续｜forever 是夸张说法，日常吐槽标配"),n("What a rip-off.","吐槽与抱怨","中性","rip-off = 宰客、坑钱｜被坑后的经典一句，别当面冲店家喊"),n("You've got to be kidding me.","吐槽与抱怨","中性","遇到离谱事的第一反应｜语调决定是玩笑还是真怒"),n("The Wi-Fi here is a joke.","吐槽与抱怨","中性","a joke = 烂得离谱｜可替换 traffic / weather / service"),n("I'm so over this.","吐槽与抱怨","中性","be over = 受够了、翻篇了｜对烂天气、烂行程都能用"),n("That was a total waste of time.","吐槽与抱怨","中性","waste of time/money 成对出现｜踩雷后的总结陈词"),n("I'm sorry to hear that.","安慰与共情","友好","听对方倒霉事的第一句回应｜比 sorry 万能，别抢话"),n("That sounds rough.","安慰与共情","友好","rough = 难熬｜共情神句，接在任何抱怨后面都对"),n("Don't beat yourself up about it.","安慰与共情","友好","beat yourself up = 自责｜安慰搞砸事情的朋友"),n("It happens to the best of us.","安慰与共情","友好","谁都会遇到｜把丢脸事正常化，对方立刻松一口气"),n("I'm here if you need anything.","安慰与共情","友好","收尾式支持｜不用给方案，给陪伴感就够了"),n("You did your best. That counts.","安慰与共情","友好","that counts = 这已经算数了｜努力没结果时最想听的话"),n("You look great in that.","夸人与被夸","友好","that 可换 this color / that jacket｜夸穿搭最稳的一句"),n("That's a great shot! Can I see more?","夸人与被夸","友好","shot = 一张照片｜街头摄影搭讪神器，夸完顺势聊起来"),n("You have a good eye.","夸人与被夸","友好","good eye = 眼光好、会挑会拍｜夸摄影师/会穿搭的人"),n("Thanks, that made my day.","夸人与被夸","友好","被夸后的高级回应｜比单纯 thank you 多一层真诚"),n("I appreciate it, really.","夸人与被夸","友好","appreciate 比 thank you 重一档｜受人帮助、被真心夸时用"),n("You're too kind.","夸人与被夸","友好","谦虚接夸的经典句｜带点俏皮，不显得假"),n("Sorry, my bad.","道歉与解释","中性","my bad = 我的锅｜小过失的轻量道歉，朋友间常用"),n("I didn't mean to ___.","道歉与解释","友好","___ 填 offend you / keep you waiting｜解释无意冒犯"),n("Sorry for the mix-up.","道歉与解释","中性","mix-up = 搞混、误会｜订单、时间、地点出错时用"),n("Something came up, so I might be late.","道歉与解释","中性","something came up = 临时有事｜迟到/改期的万能解释"),n("Let me make it up to you.","道歉与解释","友好","make it up = 补偿你｜道歉后接这句，诚意拉满"),n("No worries at all.","道歉与解释","友好","别人向你道歉时回这句｜比 it's ok 更随和地道"),n("Could you help me with this?","求助与应急","友好","万能求助开场｜后接具体需求，别只说 help me"),n("I need a doctor. Is there a hospital nearby?","求助与应急","中性","应急核心句｜nearby 可换 pharmacy（药房）"),n("I've lost my ___.","求助与应急","中性","___ 填 passport / phone / wallet｜丢东西报案、求助第一句"),n("Can you call ___ for me?","求助与应急","友好","___ 填 the police / an ambulance / my hotel｜自己打不了电话时求人代打"),n("Is there anyone here who speaks Chinese?","求助与应急","中性","沟通彻底卡死时的救命句｜机场、医院、警局都适用"),n("It's an emergency.","求助与应急","中性","一句话升级优先级｜排队、拦人、求助时先亮这句"),n("Can you believe this weather?","闲聊天气话题","友好","万能闲聊开场｜好坏天气都能接，排队等车时破冰"),n("It's freezing today.","闲聊天气话题","中性","freezing = 冻死了｜热版 It's boiling / scorching"),n("Looks like it might rain later.","闲聊天气话题","中性","looks like = 看起来要…｜预测天气、行程变动的常用起手"),n("Perfect day for ___, isn't it?","闲聊天气话题","友好","___ 填 hiking / a walk / photos｜把天气聊到共同活动上"),n("This heat is killing me.","闲聊天气话题","中性","夸张吐槽热｜同理 cold / humidity，旅途闲聊高频"),n("At least it's not raining.","闲聊天气话题","友好","at least = 至少还…｜苦中作乐式收尾，英国人最爱"),n("I'm from China, but I'm based in ___ now.","自我介绍与讲经历","中性","___ 填城市｜旅居者的标准自我介绍，比 I live in 更灵活"),n("I'm traveling for a few months.","自我介绍与讲经历","中性","后接 before I figure out what's next 更有故事感"),n("I used to ___, now I ___.","自我介绍与讲经历","中性","used to = 以前做…｜讲职业转变的黄金句式"),n("I'm kind of between jobs right now.","自我介绍与讲经历","中性","between jobs = 待业中（体面版）｜kind of 软化语气"),n("This is my first time traveling solo.","自我介绍与讲经历","友好","solo = 独自一人｜说完常引来鼓励和经验分享"),n("I'm doing this trip on a budget.","自我介绍与讲经历","中性","on a budget = 穷游｜解释为什么住青旅、坐夜车不丢人"),n("It was great meeting you.","告别与留联系方式","友好","告别开场句｜比 bye 有温度，后接留联系方式"),n("Are you on Instagram?","告别与留联系方式","友好","旅行社交换联系方式首选｜比问微信对老外自然"),n("Let's stay in touch.","告别与留联系方式","友好","保持联系｜交换完账号后的标准收尾"),n("If you ever come to ___, hit me up.","告别与留联系方式","友好","___ 填你的城市｜hit me up = 联系我，潇洒的邀请式告别"),n("Safe travels!","告别与留联系方式","友好","旅途平安｜对旅行者最对味的祝福，胜过 goodbye"),n("Hope our paths cross again.","告别与留联系方式","友好","有缘再见｜文艺版告别，青旅分别时说很戳人")],te="sample-restaurant",ae="Family Guy",se="餐车点餐：点单与牛排熟度",ne=["点餐点酒"],re=[{id:"scene-1-order",title:"餐车点餐",start:0,end:32,lines:[{speaker:"Peter",en:"Hey there! What can I get you?",zh:"嘿，你好！想点点什么？",marks:[{text:"Hey",type:"key"},{text:"can I",type:"liaison"},{text:"get you",type:"liaison-result",note:"getcha"}]},{speaker:"Customer",en:"I'd like a steak sandwich, medium rare please.",zh:"我要一份牛排三明治，麻烦三分熟。",marks:[{text:"a",type:"weak"},{text:"steak",type:"key"},{text:"medium rare",type:"key"}]},{speaker:"Peter",en:"Got it, one steak sandwich, medium rare, coming up!",zh:"收到，一份三分熟牛排三明治，马上就好！",marks:[{text:"Got it",type:"liaison-result",note:"godit"},{text:"coming up",type:"key"}]},{speaker:"Customer",en:"And could you throw in some fries?",zh:"能顺便加点薯条吗？",marks:[{text:"And",type:"elide",note:"d 音略读"},{text:"throw in",type:"liaison"},{text:"some",type:"weak"}]}],points:[{type:"词块",head:"What can I get you?",body:`美式餐厅、酒吧、餐车点单最高频的开场招呼，比教科书上的 May I take your order? 更口语自然。
连读提示：get you 在快速口语中常同化连读为 /ˈɡetʃə/（近似 getcha）。`,example:"Welcome in! What can I get you started with tonight?",sceneTag:"点餐点酒",register:"友好",slots:"What can I get [you / you guys] [started with]?",promptZh:"你在国外青旅帮大家去吧台点饮料，或模拟友善的餐车老板热情招呼客人点单。",fillBlank:{sentence:"Hey there! ______ you?",answer:"What can I get",hintZh:"嘿，你好！想点点什么？（餐车/吧台点餐开场）"}},{type:"文化梗",head:"Medium rare",body:`牛排熟度五档：Rare（一分熟，近生）→ Medium rare（三分熟，外焦里嫩红芯）→ Medium（五分熟）→ Medium well（七分熟）→ Well done（全熟）。
注意：不少中文机翻字幕会把 medium rare 错译成五分熟，点单时别记混。`,example:"I'll have the ribeye, medium rare, with mashed potatoes.",sceneTag:"点餐点酒",register:"中性",slots:"I'd like [菜品], [rare / medium rare / medium / well done] please.",promptZh:"你在美国小酒馆点牛排或牛肉汉堡，跟服务员说明要三分熟。",fillBlank:{sentence:"I'd like a steak sandwich, ______ please.",answer:"medium rare",hintZh:"我要一份牛排三明治，麻烦三分熟。"}}]},{id:"scene-2-pickup",title:"出餐与靠边停车",start:33,end:68,lines:[{speaker:"Peter",en:"Sure thing, just pull over by the curb for a sec.",zh:"没问题，麻烦先往路边停靠一下。",marks:[{text:"just",type:"elide",note:"t 音略读"},{text:"pull over",type:"key"},{text:"for a",type:"weak"}]},{speaker:"Customer",en:"No problem, I don't want to hold up the line.",zh:"没关系，我不想耽误后面排队的人。",marks:[{text:"want to",type:"liaison-result",note:"wanna"},{text:"hold up",type:"liaison"},{text:"the",type:"weak"}]},{speaker:"Peter",en:"Order's ready! Watch out, the plate's kinda hot.",zh:"餐好啦！小心点，盘子有点烫。",marks:[{text:"Watch out",type:"liaison"},{text:"kinda",type:"key"},{text:"hot",type:"key"}]},{speaker:"Customer",en:"Awesome, smells incredible. Keep the change!",zh:"太棒了，闻起来绝了。不用找零了！",marks:[{text:"Awesome",type:"key"},{text:"Keep the",type:"elide",note:"p 爆破略读"},{text:"change",type:"key"}]}],points:[{type:"词块",head:"Coming up",body:`服务员、厨师或咖啡师接单时的标准回应，意思是「马上来 / 这就准备」。
不仅用于上菜，也可以表示某件事即将发生（如 Next episode coming up）。`,example:"Two iced lattes? Coming right up!",sceneTag:"点餐点酒",register:"友好",slots:"[订单内容], coming [right] up!",fillBlank:{sentence:"One steak sandwich, ______!",answer:"coming up",hintZh:"一份牛排三明治，马上就好！"}},{type:"词块",head:"pull over",body:"把车靠边停下。在得来速（Drive-thru）或路边餐车取餐时，如果现做餐品要等一会儿，店员常让你往前开并 pull over 等出餐；自驾旅行遇警察或临时找路也必用。",example:"Could you pull over by the corner? I'll grab the takeout.",sceneTag:"点餐点酒",register:"中性",slots:"Pull over [by the curb / over there / for a sec].",promptZh:"朋友开车带你去海边，路边景色很好你想下车拍照，请他靠边停一下。",fillBlank:{sentence:"Just ______ by the curb for a sec.",answer:"pull over",hintZh:"先往路边停靠一下。"}}]}],ye={id:te,show:ae,title:se,frameworkTags:ne,scenes:re},ge=Object.freeze(Object.defineProperty({__proto__:null,default:ye,frameworkTags:ne,id:te,scenes:re,show:ae,title:se},Symbol.toStringTag,{value:"Module"})),be=Object.assign({"./lessons/sample-restaurant.json":ge});Object.entries(be).sort(([e],[a])=>e.localeCompare(a)).map(([,e])=>e.default);const oe="drama_english_companion_v1",ve="drama_english_active_lesson_v1";function M(){return{version:1,progress:{},chunks:[],frameworks:[],sentences:[],studyDates:[],dailyFrameworkAdds:{},reviewSummary:null,customLessons:[],seededBuiltinV:0,settings:{dailyLessonGoal:1,reviewReminderEnabled:!0}}}function fe(){var e,a;try{const r=window.localStorage.getItem(oe);if(!r)return M();const s=JSON.parse(r),t=M();return{version:1,progress:s.progress??t.progress,chunks:Array.isArray(s.chunks)?s.chunks:t.chunks,frameworks:Array.isArray(s.frameworks)?s.frameworks:t.frameworks,sentences:Array.isArray(s.sentences)?s.sentences:t.sentences,studyDates:Array.isArray(s.studyDates)?s.studyDates:t.studyDates,dailyFrameworkAdds:s.dailyFrameworkAdds??t.dailyFrameworkAdds,reviewSummary:s.reviewSummary??null,customLessons:Array.isArray(s.customLessons)?s.customLessons:[],seededBuiltinV:typeof s.seededBuiltinV=="number"?s.seededBuiltinV:0,settings:{dailyLessonGoal:((e=s.settings)==null?void 0:e.dailyLessonGoal)??t.settings.dailyLessonGoal,reviewReminderEnabled:((a=s.settings)==null?void 0:a.reviewReminderEnabled)??t.settings.reviewReminderEnabled}}}catch{return M()}}function q(e){window.localStorage.setItem(oe,JSON.stringify(e))}function we(e){try{e||window.localStorage.removeItem(ve)}catch{}}function x(){const e=new Date,a=e.getFullYear(),r=String(e.getMonth()+1).padStart(2,"0"),s=String(e.getDate()).padStart(2,"0");return`${a}-${r}-${s}`}function D(e,a){const[r,s,t]=e.split("-").map(Number),o=new Date(r,(s||1)-1,t||1);o.setDate(o.getDate()+a);const l=o.getFullYear(),c=String(o.getMonth()+1).padStart(2,"0"),p=String(o.getDate()).padStart(2,"0");return`${l}-${c}-${p}`}function ie(e,a){return e.includes(a)?e:[...e,a].sort()}function le(e,a,r){if(e.seededBuiltinV>=r)return e;const s=new Set(e.frameworks.map(l=>`${l.expr}::${l.source}`)),t=a.filter(l=>!s.has(`${l.expr}::${l.source}`)),o={...e,frameworks:[...e.frameworks,...t],seededBuiltinV:r};return q(o),o}const H=["搭讪开场","点餐点酒","问路与交通","住宿办理","砍价与购物","拒绝与边界","吐槽与抱怨","安慰与共情","夸人与被夸","道歉与解释","求助与应急","闲聊天气话题","自我介绍与讲经历","告别与留联系方式"];function d(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function C(e,a=1){try{const r=window.speechSynthesis;if(!r)return;r.cancel();const s=new SpeechSynthesisUtterance(e);s.lang="en-US",s.rate=a;const t=r.getVoices(),o=t.find(l=>l.lang==="en-US")??t.find(l=>l.lang.startsWith("en"));o&&(s.voice=o),r.speak(s)}catch{}}function ke(e){return e==="友好"?"badge badge-friendly":e==="粗俗"?"badge badge-vulgar":"badge"}function _e(e){const a=document.createElement("section");a.className="page-content";let r=!1,s="全部";const t=new Set(H),o=()=>{var m;const l=e.frameworks,c=l.filter(i=>!(s!=="全部"&&i.sceneTag!==s)),f=Array.from(new Set([...H,...c.map(i=>i.sceneTag)])).map(i=>({sceneTag:i,items:c.filter(u=>u.sceneTag===i)})).filter(i=>i.items.length>0),g=["全部",...H].map(i=>`
        <button
          type="button"
          class="chip-btn ${s===i?"is-active":""}"
          data-filter-scene="${d(i)}"
        >${d(i)}</button>
      `).join(""),v=(i,u)=>{const h=u.map(b=>`
            <div class="card">
              <div class="card-meta">
                <span class="${ke(b.register)}">语气：${d(b.register)}</span>
                <span class="badge">${d(b.source)}</span>
              </div>
              <div style="font-size:19px;font-weight:700;color:var(--text-primary);line-height:1.35;">
                ${d(b.expr)}
              </div>
              ${b.slots?`<p class="inline-hint">${d(b.slots)}</p>`:""}
              ${b.mySentence?`<p class="empty-note" style="border-top:1px solid var(--border-subtle);padding-top:6px;"><span style="color:var(--accent);">我的造句：</span>${d(b.mySentence)}</p>`:""}
              <div class="btn-row">
                <button class="btn-secondary" type="button" data-speak="${d(b.expr)}" style="min-height:38px;">🔊 朗读</button>
                <button class="btn-secondary" type="button" data-speak-slow="${d(b.expr)}" style="min-height:38px;">🐢 慢速</button>
              </div>
            </div>
          `).join("");return`
        <div class="section-label">${d(i)}（${u.length}）</div>
        ${h}
      `},S=(i,u)=>{const h=t.has(i),b=h?u.map(y=>`
              <div class="outing-card">
                <div class="outing-expr">${d(y.expr)}</div>
                ${y.mySentence?`<div class="outing-sentence">${d(y.mySentence)}</div>`:""}
                <button class="btn-secondary" type="button" data-speak="${d(y.expr)}" style="min-height:34px;padding:2px 10px;font-size:12px;">🔊</button>
              </div>
            `).join(""):"";return`
        <button class="group-toggle" type="button" data-toggle-outing-scene="${d(i)}">
          <span>${d(i)}（${u.length}）</span>
          <span class="inline-hint">${h?"收起 ▲":"展开 ▼"}</span>
        </button>
        ${b}
      `},w=f.length>0?f.map(i=>r?S(i.sceneTag,i.items):v(i.sceneTag,i.items)).join(""):`
          <div class="card">
            <h2 class="card-title">暂无匹配的语料</h2>
            <p class="empty-note">当前筛选条件下暂无条目，可点「全部」查看。</p>
          </div>
        `;a.innerHTML=`
      <header class="page-header">
        <div>
          <h1 class="page-title">语料库</h1>
          <p class="page-subtitle">${r?"出门速刷：只看表达，点 🔊 听发音":`实用场景语料 ${l.length} 条 · 空闲时间看着学`}</p>
        </div>
        <button
          type="button"
          class="switch-btn ${r?"is-on":""}"
          data-toggle-outing
          aria-pressed="${r}"
        >
          ${r?"出门模式 · 开":"出门模式"}
        </button>
      </header>

      ${r?"":`<div class="filter-scroll">${g}</div>`}

      ${w}
    `,(m=a.querySelector("[data-toggle-outing]"))==null||m.addEventListener("click",()=>{r=!r,o()}),a.querySelectorAll("[data-filter-scene]").forEach(i=>{i.addEventListener("click",()=>{s=i.dataset.filterScene??"全部",o()})}),a.querySelectorAll("[data-toggle-outing-scene]").forEach(i=>{i.addEventListener("click",()=>{const u=i.dataset.toggleOutingScene;u&&(t.has(u)?t.delete(u):t.add(u),o())})}),a.querySelectorAll("[data-speak]").forEach(i=>{i.addEventListener("click",()=>{const u=i.dataset.speak;u&&C(u,1)})}),a.querySelectorAll("[data-speak-slow]").forEach(i=>{i.addEventListener("click",()=>{const u=i.dataset.speakSlow;u&&C(u,.75)})})};return o(),a}const Q=[1,3,7,14,14];function B(e){const a=Math.min(Math.max(e,0),Q.length-1);return Q[a]}function ce(e,a=x()){return e.chunks.filter(r=>r.due<=a)}function Se(e,a,r=x()){if(a==="remember"){const s=Math.min(e.stage+1,4),t=B(s);return{...e,stage:s,due:D(r,t)}}if(a==="fuzzy"){const s=B(e.stage);return{...e,due:D(r,s)}}return{...e,stage:0,due:D(r,1)}}function $e(e,a,r,s,t=x()){const o=e.chunks.map(p=>p.pointHead===a&&p.lessonId===r?Se(p,s,t):p),l=e.reviewSummary&&e.reviewSummary.date===t?e.reviewSummary:{date:t,reviewedCount:0,rememberedCount:0,rewriteCompleted:!1},c={...e,chunks:o,studyDates:ie(e.studyDates,t),reviewSummary:{...l,reviewedCount:l.reviewedCount+1,rememberedCount:l.rememberedCount+(s==="remember"?1:0)}};return q(c),c}function xe(e,a,r,s,t=x()){const o=s.trim(),l=new Date().toISOString(),c={id:`rewrite::${t}::${a.lessonId}::${a.pointHead}`,lessonId:a.lessonId,pointHead:a.pointHead,promptZh:r,sentence:o,createdAt:l},p=e.sentences.filter(v=>v.id!==c.id),f=e.reviewSummary&&e.reviewSummary.date===t?e.reviewSummary:{date:t,reviewedCount:0,rememberedCount:0,rewriteCompleted:!1},g={...e,sentences:[c,...p],studyDates:ie(e.studyDates,t),reviewSummary:{...f,rewriteCompleted:!0}};return q(g),g}function Ie(e,a=x()){if(e.length===0)return 0;const r=new Set(e),s=D(a,-1);let t=r.has(a)?a:r.has(s)?s:null;if(!t)return 0;let o=0;for(;t&&r.has(t);)o+=1,t=D(t,-1);return o}function Le(e,a=x()){return Object.values(e.progress).filter(r=>r.done&&r.finishedAt&&r.finishedAt.slice(0,10)===a).length}function Ae(e){const a={kind:"drama-english-backup",version:2,exportedAt:new Date().toISOString(),progress:e.progress,chunks:e.chunks,frameworks:e.frameworks,sentences:e.sentences,studyDates:e.studyDates,dailyFrameworkAdds:e.dailyFrameworkAdds,reviewSummary:e.reviewSummary,customLessons:e.customLessons,seededBuiltinV:e.seededBuiltinV,settings:e.settings};return JSON.stringify(a,null,2)}function Ee(e){if(!e||typeof e!="object")return!1;const a=e;return typeof a.progress=="object"&&a.progress!==null&&Array.isArray(a.chunks)&&Array.isArray(a.frameworks)&&Array.isArray(a.sentences)}function Ce(e,a){try{const r=JSON.parse(a);if(!Ee(r))return{ok:!1,error:"文件格式不匹配：请导入本工具导出的备份 JSON。"};const s=r,t=M(),o={version:1,progress:s.progress??t.progress,chunks:s.chunks,frameworks:s.frameworks,sentences:s.sentences,studyDates:Array.isArray(s.studyDates)?s.studyDates:t.studyDates,dailyFrameworkAdds:s.dailyFrameworkAdds??t.dailyFrameworkAdds,reviewSummary:s.reviewSummary??null,customLessons:Array.isArray(s.customLessons)?s.customLessons:e.customLessons,seededBuiltinV:typeof s.seededBuiltinV=="number"?s.seededBuiltinV:e.seededBuiltinV,settings:s.settings?{dailyLessonGoal:s.settings.dailyLessonGoal??t.settings.dailyLessonGoal,reviewReminderEnabled:s.settings.reviewReminderEnabled??t.settings.reviewReminderEnabled}:e.settings};return q(o),{ok:!0,state:o,message:`已恢复备份（框架 ${o.frameworks.length} 条、词块 ${o.chunks.length} 条、导入课程 ${o.customLessons.length} 节）。`}}catch{return{ok:!1,error:"JSON 解析失败，请确认文件未损坏。"}}}function Te(){const e=M();return we(null),q(e),e}function Me(e,a){const r=new Blob([a],{type:"application/json;charset=utf-8"}),s=URL.createObjectURL(r),t=document.createElement("a");t.href=s,t.download=e,document.body.appendChild(t),t.click(),t.remove(),window.setTimeout(()=>URL.revokeObjectURL(s),1e3)}function De(e,a,r,s){const t=document.createElement("section");t.className="page-content";let o=!1,l=null;const c=()=>{var m,i,u,h,b;const p=x(),f=ce(e,p),g=Ie(e.studyDates,p),v=e.reviewSummary&&e.reviewSummary.date===p?e.reviewSummary:null,S=H.map(y=>`
        <button type="button" class="chip-btn" data-flash-scene="${d(y)}">${d(y)}</button>
      `).join("");t.innerHTML=`
      <header class="page-header">
        <div>
          <h1 class="page-title">复盘</h1>
          <p class="page-subtitle">白天电脑上学新课，晚上在这里过一遍</p>
        </div>
        <span class="badge badge-accent">连续 ${g} 天</span>
      </header>

      <div class="section-label">今日复盘</div>
      <div class="card">
        ${f.length>0?`
          <div class="card-meta">
            <span class="badge badge-accent">待闪测 ${f.length} 条</span>
            <span class="badge">1/3/7/14 天间隔</span>
          </div>
          <h2 class="card-title">词块闪测 + 造句重写</h2>
          <p class="empty-note">先看中文释义默念英文，再翻卡自评「记得 / 模糊 / 忘了」。</p>
          <button class="btn-primary" type="button" data-start-review="due">开始今日复盘</button>
        `:e.chunks.length>0?`
          <div class="card-meta">
            <span class="badge badge-friendly">今日队列已清零</span>
            <span class="badge">词块库共 ${e.chunks.length} 条</span>
          </div>
          <h2 class="card-title">${v?"今日复盘已完成":"今天暂无到期词块"}</h2>
          ${v?`<p class="empty-note">今日小结：复盘记得率 ${v.reviewedCount>0?Math.round(v.rememberedCount/v.reviewedCount*100):100}%（${v.rememberedCount}/${v.reviewedCount}）</p>`:'<p class="empty-note">新课词块会在学完次日（+1 天）自动进入这里。</p>'}
          <button class="btn-secondary" type="button" data-start-review="all">手动加练全部词块</button>
        `:`
          <h2 class="card-title">暂无复盘词块</h2>
          <p class="empty-note">词块来自电脑学习台学完的课程（用下方「恢复备份」导入），或先在下面挑一个场景做语料闪测。</p>
        `}
      </div>

      <div class="section-label">场景语料闪测</div>
      <div class="card">
        <p class="empty-note">挑今晚想过的场景，6 条一组快速闪测：先开口说，再看用法，自评记得/忘了。</p>
        <div class="filter-scroll" style="flex-wrap:wrap;">${S}</div>
      </div>

      <div class="section-label">数据</div>
      <div class="card">
        <div class="btn-row">
          <button class="btn-secondary" type="button" data-export>导出备份</button>
          <button class="btn-secondary" type="button" data-restore>恢复备份</button>
        </div>
        <p class="inline-hint">进度只存这台设备的浏览器。电脑学习台导出的备份可在这里恢复，词块会进入复盘队列。</p>
        ${l?`<p class="inline-feedback ${l.ok?"is-ok":"is-warn"}">${d(l.text)}</p>`:""}
        <input class="file-input-hidden" type="file" accept="application/json,.json" data-file-restore />
        <div style="padding-top:6px;border-top:1px solid var(--border-subtle);">
          ${o?`
            <p class="inline-feedback is-warn" style="margin-bottom:8px;">确认清空全部本地进度与词块吗？（内置语料库会自动恢复；建议先导出备份）</p>
            <div class="btn-row">
              <button class="btn-secondary" type="button" data-cancel-clear>取消</button>
              <button class="btn-secondary" type="button" data-do-clear style="color:var(--warn-text);border-color:rgba(248,113,113,0.5);">确认清空</button>
            </div>
          `:`
            <button class="btn-secondary" type="button" data-ask-clear style="width:100%;color:var(--warn-text);">清空本地数据</button>
          `}
        </div>
      </div>
    `,t.querySelectorAll("[data-start-review]").forEach(y=>{y.addEventListener("click",()=>{a(y.dataset.startReview==="all")})}),t.querySelectorAll("[data-flash-scene]").forEach(y=>{y.addEventListener("click",()=>{const A=y.dataset.flashScene;A&&r(A)})}),(m=t.querySelector("[data-export]"))==null||m.addEventListener("click",()=>{const y=Ae(e);Me(`drama-english-backup-${p}.json`,y),l={ok:!0,text:"已生成并下载备份 JSON。"},c()});const w=t.querySelector("[data-file-restore]");(i=t.querySelector("[data-restore]"))==null||i.addEventListener("click",()=>{w==null||w.click()}),w==null||w.addEventListener("change",async()=>{var T;const y=(T=w.files)==null?void 0:T[0];if(!y)return;const A=await y.text(),$=Ce(e,A);$.ok?s($.state):(l={ok:!1,text:$.error},c())}),(u=t.querySelector("[data-ask-clear]"))==null||u.addEventListener("click",()=>{o=!0,c()}),(h=t.querySelector("[data-cancel-clear]"))==null||h.addEventListener("click",()=>{o=!1,c()}),(b=t.querySelector("[data-do-clear]"))==null||b.addEventListener("click",()=>{o=!1,s(Te())})};return c(),t}const X=["想象你在国外青旅交朋友或聚会闲聊，换个对象再说一遍","想象你在自由行途中遇到陌生人或店员，用这个表达自然开口","想象你正在给同行朋友发语音吐槽或分享经历"];function Re(e,a,r,s){let t=e;const o=x(),l=ce(t,o),c=l.length>0?[...l]:a?[...t.chunks]:[];let p=0,f=!1,g=c.length>0?"cards":t.chunks.length>0?"rewrite":"summary",v=0,S=0;const w=c.length>0?c:t.chunks,m=w.length>0?w[Math.floor(Math.random()*w.length)]:null,i=m?`${X[Math.floor(Math.random()*X.length)]}（原义：${m.hintZh}）`:"";let u="";const h=document.createElement("section");h.className="lesson-shell";const b=()=>{var z,W,G,P,Y,J,U,Z,K;const y=`
      <header class="lesson-topbar">
        <button class="icon-btn" type="button" data-exit-review>← 返回</button>
        <div class="lesson-topbar-title">
          <div class="lesson-topbar-show">间隔复盘</div>
          <div class="lesson-topbar-name">${g==="cards"?`闪测 ${p+1}/${c.length}`:g==="rewrite"?"造句重写":"今日小结"}</div>
        </div>
        <span class="badge badge-accent">${g==="cards"?`${p+1}/${c.length}`:g==="rewrite"?"收尾题":"完成"}</span>
      </header>
    `;if(g==="cards"){const k=c[p],_=t.frameworks.find(O=>O.expr===k.pointHead),pe=B(Math.min(k.stage+1,4)),me=B(k.stage);h.innerHTML=`
        ${y}
        <div class="flashcard">
          <div>
            <div class="card-meta">
              <span class="badge badge-accent">${d(k.sceneTag)}</span>
              <span class="badge">阶段 Lv.${k.stage}</span>
            </div>
            <div class="flashcard-zh" style="margin-top:14px;">${d(k.hintZh)}</div>
          </div>

          ${f?`
            <div style="border-top:1px solid var(--border-subtle);padding-top:14px;display:flex;flex-direction:column;gap:8px;">
              <div class="flashcard-en">${d(k.pointHead)}</div>
              <div class="btn-row">
                <button class="btn-secondary" type="button" data-speak-current style="min-height:38px;">🔊 朗读</button>
                <button class="btn-secondary" type="button" data-speak-current-slow style="min-height:38px;">🐢 慢速</button>
              </div>
              ${_!=null&&_.slots?`<p class="inline-hint">槽位：${d(_.slots)}</p>`:""}
              ${_!=null&&_.mySentence?`<p class="inline-hint">你的造句：${d(_.mySentence)}</p>`:""}
            </div>
          `:`
            <p class="inline-hint">先尝试自己开口说出这句英文，再点下方「看答案」。</p>
          `}
        </div>

        ${f?`
          <div class="rating-row">
            <button class="rate-btn is-forgot" type="button" data-rate="forgot">
              忘了
              <span>明天再来</span>
            </button>
            <button class="rate-btn" type="button" data-rate="fuzzy">
              模糊
              <span>+${me} 天不变</span>
            </button>
            <button class="rate-btn is-remember" type="button" data-rate="remember">
              记得
              <span>+${pe} 天</span>
            </button>
          </div>
        `:`
          <button class="btn-primary" type="button" data-reveal-card>看答案</button>
        `}
      `,(z=h.querySelector("[data-exit-review]"))==null||z.addEventListener("click",s),(W=h.querySelector("[data-speak-current]"))==null||W.addEventListener("click",()=>{C(k.pointHead,1)}),(G=h.querySelector("[data-speak-current-slow]"))==null||G.addEventListener("click",()=>{C(k.pointHead,.75)}),(P=h.querySelector("[data-reveal-card]"))==null||P.addEventListener("click",()=>{f=!0,b()}),h.querySelectorAll("[data-rate]").forEach(O=>{O.addEventListener("click",()=>{const F=O.dataset.rate;F&&(t=$e(t,k.pointHead,k.lessonId,F,o),r(t),v+=1,F==="remember"&&(S+=1),p<c.length-1?(p+=1,f=!1):g=m?"rewrite":"summary",b())})});return}if(g==="rewrite"&&m){h.innerHTML=`
        ${y}
        <div class="card">
          <div class="card-meta">
            <span class="badge badge-accent">复盘末尾 · 造句重写</span>
            <span class="badge">${d(m.sceneTag)}</span>
          </div>
          <h2 class="card-title">${d(m.pointHead)}</h2>
          <p class="empty-note">新场景灵感：${d(i)}</p>
          <textarea
            id="rewrite-input"
            class="field-textarea"
            placeholder="用这个旧词块写一句全新的英文..."
          >${d(u)}</textarea>
          <button
            class="btn-primary"
            type="button"
            data-save-rewrite
            ${u.trim().length===0?"disabled":""}
          >
            保存新造句，查看今日小结
          </button>
        </div>
      `,(Y=h.querySelector("[data-exit-review]"))==null||Y.addEventListener("click",s);const k=h.querySelector("#rewrite-input"),_=h.querySelector("[data-save-rewrite]");k==null||k.addEventListener("input",()=>{u=k.value,_&&(_.disabled=u.trim().length===0)}),_==null||_.addEventListener("click",()=>{u.trim()&&(t=xe(t,m,i,u,o),r(t),g="summary",b())});return}const A=Le(t,o),$=v>0?v:((J=t.reviewSummary)==null?void 0:J.date)===o?t.reviewSummary.reviewedCount:0,T=v>0?S:((U=t.reviewSummary)==null?void 0:U.date)===o?t.reviewSummary.rememberedCount:0,de=$>0?Math.round(T/$*100):100,ue=t.dailyFrameworkAdds[o]??0;h.innerHTML=`
      ${y}
      <div class="card">
        <div class="card-meta">
          <span class="badge badge-friendly">今日复盘已完成</span>
          <span class="badge">${d(o)}</span>
        </div>
        <h2 class="card-title">今日学习小结</h2>
        <div class="stat-row">
          <div class="stat-box">
            <span class="stat-value">${A}/${t.settings.dailyLessonGoal}</span>
            <span class="stat-label">今日新课完成</span>
          </div>
          <div class="stat-box">
            <span class="stat-value">${$>0?`${de}%`:"—"}</span>
            <span class="stat-label">复盘记得率（${T}/${$}）</span>
          </div>
        </div>
        <div class="stat-box">
          <span class="stat-value">+${ue} 条</span>
          <span class="stat-label">今日框架库新增（累计 ${t.frameworks.length} 条）</span>
        </div>
        <button class="btn-primary" type="button" data-done-summary>回到今日页</button>
      </div>
    `,(Z=h.querySelector("[data-exit-review]"))==null||Z.addEventListener("click",s),(K=h.querySelector("[data-done-summary]"))==null||K.addEventListener("click",s)};return b(),h}function je(e){const a=[...e];for(let r=a.length-1;r>0;r--){const s=Math.floor(Math.random()*(r+1));[a[r],a[s]]=[a[s],a[r]]}return a}function qe(e,a){const r=je(V.filter(f=>f.sceneTag===e));let s=0,t=!1,o=0,l=r.length===0;const c=document.createElement("section");c.className="lesson-shell";const p=()=>{var v,S,w;const f=`
      <header class="lesson-topbar">
        <button class="icon-btn" type="button" data-exit>← 返回</button>
        <div class="lesson-topbar-title">
          <div class="lesson-topbar-show">场景语料闪测</div>
          <div class="lesson-topbar-name">${d(e)}</div>
        </div>
        <span class="badge badge-accent">${l?"完成":`${s+1}/${r.length}`}</span>
      </header>
    `;if(l)c.innerHTML=`
        ${f}
        <div class="flashcard">
          <div class="flashcard-en">本组刷完 🎉</div>
          <p class="inline-hint">共 ${r.length} 条 · 自评记得 ${o} 条。忘了的几条，出门前切到「语料库」再看一眼就行。</p>
        </div>
        <button class="btn-primary" type="button" data-exit>回到复盘</button>
      `;else{const m=r[s];c.innerHTML=`
        ${f}
        <div class="flashcard">
          <div>
            <div class="card-meta">
              <span class="badge badge-accent">${d(m.sceneTag)}</span>
              <span class="badge">语气：${d(m.register)}</span>
            </div>
            <div class="flashcard-en" style="margin-top:14px;">${d(m.expr)}</div>
            <button class="btn-secondary" type="button" data-speak style="margin-top:10px;min-height:38px;">🔊 朗读（原速）</button>
            <button class="btn-secondary" type="button" data-speak-slow style="margin-top:10px;min-height:38px;">🐢 慢速 0.75</button>
          </div>
          ${t?`
            <div style="border-top:1px solid var(--border-subtle);padding-top:14px;">
              <p class="inline-hint">${d(m.slots??"")}</p>
            </div>
            <div class="btn-row">
              <button class="btn-secondary" type="button" data-rate="forgot">忘了</button>
              <button class="btn-primary" type="button" data-rate="remember">记得</button>
            </div>
          `:`
            <p class="inline-hint">先自己开口说一遍、想想它用在什么场合，再看用法提示。</p>
            <button class="btn-primary" type="button" data-reveal>看用法</button>
          `}
        </div>
      `}c.querySelectorAll("[data-exit]").forEach(m=>{m.addEventListener("click",a)});const g=r[s];(v=c.querySelector("[data-speak]"))==null||v.addEventListener("click",()=>{g&&C(g.expr,1)}),(S=c.querySelector("[data-speak-slow]"))==null||S.addEventListener("click",()=>{g&&C(g.expr,.75)}),(w=c.querySelector("[data-reveal]"))==null||w.addEventListener("click",()=>{t=!0,p()}),c.querySelectorAll("[data-rate]").forEach(m=>{m.addEventListener("click",()=>{m.dataset.rate==="remember"&&(o+=1),s+=1,t=!1,s>=r.length&&(l=!0),p()})})};return p(),c}const Oe=[{id:"review",label:"复盘",iconSvg:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/></svg>'},{id:"corpus",label:"语料库",iconSvg:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h10M4 18h14"/></svg>'}];let I=le(fe(),V,ee);I.customLessons;let E="review",R=null,j=null;const N=document.getElementById("app");function Ne(e){j=null,R={extraAll:e},L()}function He(e){R=null,j=e,L()}function Be(e){I=le(e,V,ee),I.customLessons,L()}function Fe(){const e=document.createElement("nav");return e.className="bottom-nav",e.setAttribute("aria-label","主导航"),e.innerHTML=Oe.map(a=>`
      <button
        type="button"
        class="nav-item ${a.id===E?"is-active":""}"
        data-tab-id="${a.id}"
      >
        <span class="nav-icon">${a.iconSvg}</span>
        <span>${a.label}</span>
      </button>
    `).join(""),e.querySelectorAll("[data-tab-id]").forEach(a=>{a.addEventListener("click",()=>{const r=a.dataset.tabId;r&&r!==E&&(E=r,L())})}),e}function L(){if(!N)return;const e=document.createElement("div");if(e.className="app-shell",R){e.appendChild(Re(I,R.extraAll,r=>{I=r},()=>{R=null,E="review",L()})),N.replaceChildren(e);return}if(j){e.appendChild(qe(j,()=>{j=null,E="review",L()})),N.replaceChildren(e);return}let a;E==="corpus"?a=_e(I):a=De(I,Ne,He,Be),e.appendChild(a),e.appendChild(Fe()),N.replaceChildren(e)}L();
