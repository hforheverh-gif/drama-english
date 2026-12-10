(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const i of r.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&s(i)}).observe(document,{childList:!0,subtree:!0});function a(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(n){if(n.ep)return;n.ep=!0;const r=a(n);fetch(n.href,r)}})();const Ee="sample-restaurant",Ae="Family Guy",Ie="餐车点餐：点单与牛排熟度",Ce=["点餐点酒"],Te=[{id:"scene-1-order",title:"餐车点餐",start:0,end:32,lines:[{speaker:"Peter",en:"Hey there! What can I get you?",zh:"嘿，你好！想点点什么？",marks:[{text:"Hey",type:"key"},{text:"can I",type:"liaison"},{text:"get you",type:"liaison-result",note:"getcha"}]},{speaker:"Customer",en:"I'd like a steak sandwich, medium rare please.",zh:"我要一份牛排三明治，麻烦三分熟。",marks:[{text:"a",type:"weak"},{text:"steak",type:"key"},{text:"medium rare",type:"key"}]},{speaker:"Peter",en:"Got it, one steak sandwich, medium rare, coming up!",zh:"收到，一份三分熟牛排三明治，马上就好！",marks:[{text:"Got it",type:"liaison-result",note:"godit"},{text:"coming up",type:"key"}]},{speaker:"Customer",en:"And could you throw in some fries?",zh:"能顺便加点薯条吗？",marks:[{text:"And",type:"elide",note:"d 音略读"},{text:"throw in",type:"liaison"},{text:"some",type:"weak"}]}],points:[{type:"词块",head:"What can I get you?",body:`美式餐厅、酒吧、餐车点单最高频的开场招呼，比教科书上的 May I take your order? 更口语自然。
连读提示：get you 在快速口语中常同化连读为 /ˈɡetʃə/（近似 getcha）。`,example:"Welcome in! What can I get you started with tonight?",sceneTag:"点餐点酒",register:"友好",slots:"What can I get [you / you guys] [started with]?",promptZh:"你在国外青旅帮大家去吧台点饮料，或模拟友善的餐车老板热情招呼客人点单。",fillBlank:{sentence:"Hey there! ______ you?",answer:"What can I get",hintZh:"嘿，你好！想点点什么？（餐车/吧台点餐开场）"}},{type:"文化梗",head:"Medium rare",body:`牛排熟度五档：Rare（一分熟，近生）→ Medium rare（三分熟，外焦里嫩红芯）→ Medium（五分熟）→ Medium well（七分熟）→ Well done（全熟）。
注意：不少中文机翻字幕会把 medium rare 错译成五分熟，点单时别记混。`,example:"I'll have the ribeye, medium rare, with mashed potatoes.",sceneTag:"点餐点酒",register:"中性",slots:"I'd like [菜品], [rare / medium rare / medium / well done] please.",promptZh:"你在美国小酒馆点牛排或牛肉汉堡，跟服务员说明要三分熟。",fillBlank:{sentence:"I'd like a steak sandwich, ______ please.",answer:"medium rare",hintZh:"我要一份牛排三明治，麻烦三分熟。"}}]},{id:"scene-2-pickup",title:"出餐与靠边停车",start:33,end:68,lines:[{speaker:"Peter",en:"Sure thing, just pull over by the curb for a sec.",zh:"没问题，麻烦先往路边停靠一下。",marks:[{text:"just",type:"elide",note:"t 音略读"},{text:"pull over",type:"key"},{text:"for a",type:"weak"}]},{speaker:"Customer",en:"No problem, I don't want to hold up the line.",zh:"没关系，我不想耽误后面排队的人。",marks:[{text:"want to",type:"liaison-result",note:"wanna"},{text:"hold up",type:"liaison"},{text:"the",type:"weak"}]},{speaker:"Peter",en:"Order's ready! Watch out, the plate's kinda hot.",zh:"餐好啦！小心点，盘子有点烫。",marks:[{text:"Watch out",type:"liaison"},{text:"kinda",type:"key"},{text:"hot",type:"key"}]},{speaker:"Customer",en:"Awesome, smells incredible. Keep the change!",zh:"太棒了，闻起来绝了。不用找零了！",marks:[{text:"Awesome",type:"key"},{text:"Keep the",type:"elide",note:"p 爆破略读"},{text:"change",type:"key"}]}],points:[{type:"词块",head:"Coming up",body:`服务员、厨师或咖啡师接单时的标准回应，意思是「马上来 / 这就准备」。
不仅用于上菜，也可以表示某件事即将发生（如 Next episode coming up）。`,example:"Two iced lattes? Coming right up!",sceneTag:"点餐点酒",register:"友好",slots:"[订单内容], coming [right] up!",fillBlank:{sentence:"One steak sandwich, ______!",answer:"coming up",hintZh:"一份牛排三明治，马上就好！"}},{type:"词块",head:"pull over",body:"把车靠边停下。在得来速（Drive-thru）或路边餐车取餐时，如果现做餐品要等一会儿，店员常让你往前开并 pull over 等出餐；自驾旅行遇警察或临时找路也必用。",example:"Could you pull over by the corner? I'll grab the takeout.",sceneTag:"点餐点酒",register:"中性",slots:"Pull over [by the curb / over there / for a sec].",promptZh:"朋友开车带你去海边，路边景色很好你想下车拍照，请他靠边停一下。",fillBlank:{sentence:"Just ______ by the curb for a sec.",answer:"pull over",hintZh:"先往路边停靠一下。"}}]}],ze={id:Ee,show:Ae,title:Ie,frameworkTags:Ce,scenes:Te},Pe=Object.freeze(Object.defineProperty({__proto__:null,default:ze,frameworkTags:Ce,id:Ee,scenes:Te,show:Ae,title:Ie},Symbol.toStringTag,{value:"Module"})),Ge=Object.assign({"./lessons/sample-restaurant.json":Pe}),Ve=Object.entries(Ge).sort(([e],[t])=>e.localeCompare(t)).map(([,e])=>e.default);let qe=[];function he(e){qe=Array.isArray(e)?e:[]}function be(){return[...Ve,...qe]}function We(e){return be().find(t=>t.id===e)}function Ze(){const e=new Map;for(const t of be()){const a=e.get(t.show);a?a.push(t):e.set(t.show,[t])}return Array.from(e.entries()).map(([t,a])=>({show:t,lessons:a}))}function Me(e){return e.scenes.reduce((t,a)=>t+a.points.length,0)}const Ne=1,Je="内置场景包";function l(e,t,a,s){return{expr:e,sceneTag:t,source:Je,register:a,slots:s}}const He=[l("Mind if I join you?","搭讪开场","友好","join 可换 sit here / take this seat｜不介意我坐这儿吗，青旅、吧台万能开场"),l("Is this seat taken?","搭讪开场","友好","seat 可换 spot / table｜问空位是否有人，最自然的搭话由头"),l("I love your ___. Where did you get it?","搭讪开场","友好","___ 填 outfit / jacket / tattoo / camera｜先夸再问来源，对方很难不接话"),l("Are you traveling or do you live here?","搭讪开场","友好","traveling 可换 backpacking / here on holiday｜一句分清游客还是本地人，话题自动展开"),l("How long have you been in ___?","搭讪开场","友好","___ 填城市名｜问对方在这儿待了多久，后接推荐求带飞"),l("First time here?","搭讪开场","中性","极简开场｜对方答 yes 就顺势聊初印象，答 no 就请他当向导"),l("Can I get a ___, please?","点餐点酒","友好","___ 填菜品/饮品名｜比 I want 礼貌十倍的点单句式"),l("I'll have the ___.","点餐点酒","中性","___ 填菜名｜决定好之后的利落点单，服务员最爱听"),l("What do you recommend?","点餐点酒","友好","后接 anything local? 更地道｜看不懂菜单时的救命句"),l("Can I have it less spicy?","点餐点酒","中性","less spicy 可换 no peanuts / extra cheese｜提口味调整的万能句"),l("Could we split the bill?","点餐点酒","中性","split 可换 go Dutch｜AA 制说法，想单独付说 separate checks"),l("Can I get this to go?","点餐点酒","中性","to go = 打包带走｜英式可说 takeaway，吃不完别浪费"),l("Excuse me, how do I get to ___?","问路与交通","友好","___ 填地点｜问路标准开场，先 Excuse me 再开口"),l("Is it within walking distance?","问路与交通","中性","回答常用 about a 10-minute walk｜判断要不要打车就靠这句"),l("Which platform does the ___ train leave from?","问路与交通","中性","___ 填目的地｜火车站问站台，platform 也可换 track（美式）"),l("Does this bus go to ___?","问路与交通","中性","___ 填站名/地标｜上车前跟司机确认，省得坐反"),l("Could you drop me off at ___?","问路与交通","中性","___ 填地址/酒店名｜出租车、网约车下单后的口头确认"),l("I'm lost. Could you point me in the right direction?","问路与交通","友好","point me 可换 show me on the map｜直接亮手机地图对方秒懂"),l("I have a reservation under the name ___.","住宿办理","中性","___ 填订房姓名｜入住第一句，护照和订单一起递过去"),l("Is breakfast included?","住宿办理","中性","included 可问 Wi-Fi / towels / lockers｜青旅必问清单句"),l("What time is check-out?","住宿办理","中性","后接 Can I get a late check-out?｜问退房与延迟退房"),l("Can I leave my bag here after check-out?","住宿办理","友好","bag 可换 luggage / backpack｜退房后寄存行李赶晚班车全靠它"),l("The ___ in my room isn't working.","住宿办理","中性","___ 填 shower / AC / hot water / lock｜报修句式，平静陈述即可"),l("Is there a quieter room available?","住宿办理","友好","quieter 可换 a room away from the street｜嫌吵换房，别硬扛"),l("How much is this?","砍价与购物","中性","指着东西问价｜市场开场白，问完别急着接话"),l("That's a bit more than I expected.","砍价与购物","中性","委婉版「太贵了」｜比 too expensive 礼貌，给对方降价台阶"),l("Can you do a better price?","砍价与购物","中性","do 可换 give me｜砍价核心句，语气轻松别凶"),l("If I take two, can you knock a bit off?","砍价与购物","中性","knock off = 减掉一点｜买两件打包砍价，成功率最高"),l("I'm just looking, thanks.","砍价与购物","友好","逛店防推销护身符｜店员贴上来时微笑说这句"),l("Do you take cards?","砍价与购物","中性","cards 可换 Alipay / cash only?｜付款前确认，免得白挑"),l("No thanks, I'm good.","拒绝与边界","友好","拒绝推销/劝酒/搭讪的万能句｜微笑说完就走，别解释"),l("I'll pass on that.","拒绝与边界","中性","pass on = 这次就不参与了｜拒绝邀约、加菜、续杯都适用"),l("I'd rather not, if that's okay.","拒绝与边界","友好","语气最软的拒绝｜对方给台阶时顺势下"),l("Please don't. I mean it.","拒绝与边界","中性","I mean it = 我是认真的｜对方越界时收起笑容说这句"),l("I'm not comfortable with that.","拒绝与边界","中性","万能边界句｜拍照、拼车、换钱等任何让你不舒服的事"),l("Let me think about it and get back to you.","拒绝与边界","中性","拖延式拒绝｜不当场答应推销、邀约、合伙，留后路"),l("This is taking forever.","吐槽与抱怨","中性","排队、等车、办手续｜forever 是夸张说法，日常吐槽标配"),l("What a rip-off.","吐槽与抱怨","中性","rip-off = 宰客、坑钱｜被坑后的经典一句，别当面冲店家喊"),l("You've got to be kidding me.","吐槽与抱怨","中性","遇到离谱事的第一反应｜语调决定是玩笑还是真怒"),l("The Wi-Fi here is a joke.","吐槽与抱怨","中性","a joke = 烂得离谱｜可替换 traffic / weather / service"),l("I'm so over this.","吐槽与抱怨","中性","be over = 受够了、翻篇了｜对烂天气、烂行程都能用"),l("That was a total waste of time.","吐槽与抱怨","中性","waste of time/money 成对出现｜踩雷后的总结陈词"),l("I'm sorry to hear that.","安慰与共情","友好","听对方倒霉事的第一句回应｜比 sorry 万能，别抢话"),l("That sounds rough.","安慰与共情","友好","rough = 难熬｜共情神句，接在任何抱怨后面都对"),l("Don't beat yourself up about it.","安慰与共情","友好","beat yourself up = 自责｜安慰搞砸事情的朋友"),l("It happens to the best of us.","安慰与共情","友好","谁都会遇到｜把丢脸事正常化，对方立刻松一口气"),l("I'm here if you need anything.","安慰与共情","友好","收尾式支持｜不用给方案，给陪伴感就够了"),l("You did your best. That counts.","安慰与共情","友好","that counts = 这已经算数了｜努力没结果时最想听的话"),l("You look great in that.","夸人与被夸","友好","that 可换 this color / that jacket｜夸穿搭最稳的一句"),l("That's a great shot! Can I see more?","夸人与被夸","友好","shot = 一张照片｜街头摄影搭讪神器，夸完顺势聊起来"),l("You have a good eye.","夸人与被夸","友好","good eye = 眼光好、会挑会拍｜夸摄影师/会穿搭的人"),l("Thanks, that made my day.","夸人与被夸","友好","被夸后的高级回应｜比单纯 thank you 多一层真诚"),l("I appreciate it, really.","夸人与被夸","友好","appreciate 比 thank you 重一档｜受人帮助、被真心夸时用"),l("You're too kind.","夸人与被夸","友好","谦虚接夸的经典句｜带点俏皮，不显得假"),l("Sorry, my bad.","道歉与解释","中性","my bad = 我的锅｜小过失的轻量道歉，朋友间常用"),l("I didn't mean to ___.","道歉与解释","友好","___ 填 offend you / keep you waiting｜解释无意冒犯"),l("Sorry for the mix-up.","道歉与解释","中性","mix-up = 搞混、误会｜订单、时间、地点出错时用"),l("Something came up, so I might be late.","道歉与解释","中性","something came up = 临时有事｜迟到/改期的万能解释"),l("Let me make it up to you.","道歉与解释","友好","make it up = 补偿你｜道歉后接这句，诚意拉满"),l("No worries at all.","道歉与解释","友好","别人向你道歉时回这句｜比 it's ok 更随和地道"),l("Could you help me with this?","求助与应急","友好","万能求助开场｜后接具体需求，别只说 help me"),l("I need a doctor. Is there a hospital nearby?","求助与应急","中性","应急核心句｜nearby 可换 pharmacy（药房）"),l("I've lost my ___.","求助与应急","中性","___ 填 passport / phone / wallet｜丢东西报案、求助第一句"),l("Can you call ___ for me?","求助与应急","友好","___ 填 the police / an ambulance / my hotel｜自己打不了电话时求人代打"),l("Is there anyone here who speaks Chinese?","求助与应急","中性","沟通彻底卡死时的救命句｜机场、医院、警局都适用"),l("It's an emergency.","求助与应急","中性","一句话升级优先级｜排队、拦人、求助时先亮这句"),l("Can you believe this weather?","闲聊天气话题","友好","万能闲聊开场｜好坏天气都能接，排队等车时破冰"),l("It's freezing today.","闲聊天气话题","中性","freezing = 冻死了｜热版 It's boiling / scorching"),l("Looks like it might rain later.","闲聊天气话题","中性","looks like = 看起来要…｜预测天气、行程变动的常用起手"),l("Perfect day for ___, isn't it?","闲聊天气话题","友好","___ 填 hiking / a walk / photos｜把天气聊到共同活动上"),l("This heat is killing me.","闲聊天气话题","中性","夸张吐槽热｜同理 cold / humidity，旅途闲聊高频"),l("At least it's not raining.","闲聊天气话题","友好","at least = 至少还…｜苦中作乐式收尾，英国人最爱"),l("I'm from China, but I'm based in ___ now.","自我介绍与讲经历","中性","___ 填城市｜旅居者的标准自我介绍，比 I live in 更灵活"),l("I'm traveling for a few months.","自我介绍与讲经历","中性","后接 before I figure out what's next 更有故事感"),l("I used to ___, now I ___.","自我介绍与讲经历","中性","used to = 以前做…｜讲职业转变的黄金句式"),l("I'm kind of between jobs right now.","自我介绍与讲经历","中性","between jobs = 待业中（体面版）｜kind of 软化语气"),l("This is my first time traveling solo.","自我介绍与讲经历","友好","solo = 独自一人｜说完常引来鼓励和经验分享"),l("I'm doing this trip on a budget.","自我介绍与讲经历","中性","on a budget = 穷游｜解释为什么住青旅、坐夜车不丢人"),l("It was great meeting you.","告别与留联系方式","友好","告别开场句｜比 bye 有温度，后接留联系方式"),l("Are you on Instagram?","告别与留联系方式","友好","旅行社交换联系方式首选｜比问微信对老外自然"),l("Let's stay in touch.","告别与留联系方式","友好","保持联系｜交换完账号后的标准收尾"),l("If you ever come to ___, hit me up.","告别与留联系方式","友好","___ 填你的城市｜hit me up = 联系我，潇洒的邀请式告别"),l("Safe travels!","告别与留联系方式","友好","旅途平安｜对旅行者最对味的祝福，胜过 goodbye"),l("Hope our paths cross again.","告别与留联系方式","友好","有缘再见｜文艺版告别，青旅分别时说很戳人")],je="drama_english_companion_v1",ge="drama_english_active_lesson_v1";function ie(){return{version:1,progress:{},chunks:[],frameworks:[],sentences:[],studyDates:[],dailyFrameworkAdds:{},reviewSummary:null,customLessons:[],seededBuiltinV:0,settings:{dailyLessonGoal:1,reviewReminderEnabled:!0}}}function Ue(){var e,t;try{const a=window.localStorage.getItem(je);if(!a)return ie();const s=JSON.parse(a),n=ie();return{version:1,progress:s.progress??n.progress,chunks:Array.isArray(s.chunks)?s.chunks:n.chunks,frameworks:Array.isArray(s.frameworks)?s.frameworks:n.frameworks,sentences:Array.isArray(s.sentences)?s.sentences:n.sentences,studyDates:Array.isArray(s.studyDates)?s.studyDates:n.studyDates,dailyFrameworkAdds:s.dailyFrameworkAdds??n.dailyFrameworkAdds,reviewSummary:s.reviewSummary??null,customLessons:Array.isArray(s.customLessons)?s.customLessons:[],seededBuiltinV:typeof s.seededBuiltinV=="number"?s.seededBuiltinV:0,settings:{dailyLessonGoal:((e=s.settings)==null?void 0:e.dailyLessonGoal)??n.settings.dailyLessonGoal,reviewReminderEnabled:((t=s.settings)==null?void 0:t.reviewReminderEnabled)??n.settings.reviewReminderEnabled}}}catch{return ie()}}function U(e){window.localStorage.setItem(je,JSON.stringify(e))}function Ke(){try{return window.localStorage.getItem(ge)}catch{return null}}function ne(e){try{e?window.localStorage.setItem(ge,e):window.localStorage.removeItem(ge)}catch{}}function me(e,t){return e.progress[t]}function Ye(e,t){const a={...e,progress:{...e.progress,[t.lessonId]:t}};return U(a),a}function Y(){const e=new Date,t=e.getFullYear(),a=String(e.getMonth()+1).padStart(2,"0"),s=String(e.getDate()).padStart(2,"0");return`${t}-${a}-${s}`}function ae(e,t){const[a,s,n]=e.split("-").map(Number),r=new Date(a,(s||1)-1,n||1);r.setDate(r.getDate()+t);const i=r.getFullYear(),d=String(r.getMonth()+1).padStart(2,"0"),h=String(r.getDate()).padStart(2,"0");return`${i}-${d}-${h}`}function fe(e,t){return e.includes(t)?e:[...e,t].sort()}function Oe(e){const t=e.scenes.flatMap(s=>s.points),a=t.filter(s=>!!s.promptZh);return a.length>=2?a.slice(0,3):t.slice(0,3)}function De(e){var t;return e.promptZh?e.promptZh:(t=e.fillBlank)!=null&&t.hintZh?`结合「${e.fillBlank.hintZh}」的场景，用这个表达自己造一个新句子`:`在「${e.sceneTag}」场景中，尝试用 ${e.head} 造一个日常句子`}function Qe(e,t,a,s){var A,P,y,W,R;const n=Y(),r=new Date().toISOString(),i=ae(n,1),d=`${t.show} · ${t.id}`,h=t.scenes.flatMap(_=>_.points),E={...a,step:6,unlockedStep:6,done:!0,finishedAt:a.finishedAt??r,reListenScore:s};let g=0;const f=[...e.frameworks];for(const _ of h){const $=((P=(A=a.outputSentences)==null?void 0:A[_.head])==null?void 0:P.trim())||void 0,B=f.findIndex(c=>c.expr===_.head&&c.source===d);B>=0?f[B]={...f[B],sceneTag:_.sceneTag,register:_.register,slots:_.slots,mySentence:$??f[B].mySentence}:(g+=1,f.push({expr:_.head,sceneTag:_.sceneTag,source:d,register:_.register,slots:_.slots,mySentence:$}))}const p=[...e.chunks];for(const _ of h)p.some(B=>B.pointHead===_.head&&B.lessonId===t.id)||p.push({pointHead:_.head,lessonId:t.id,sceneTag:_.sceneTag,hintZh:((y=_.fillBlank)==null?void 0:y.hintZh)??_.body.split(`
`)[0],due:i,stage:0});const C=[...e.sentences],q=Oe(t);for(const _ of q){const $=(R=(W=a.outputSentences)==null?void 0:W[_.head])==null?void 0:R.trim();if(!$)continue;const B=`${t.id}::${_.head}`,c=C.findIndex(G=>G.id===B),M={id:B,lessonId:t.id,pointHead:_.head,promptZh:De(_),sentence:$,createdAt:r};c>=0?C[c]=M:C.push(M)}const N=e.dailyFrameworkAdds[n]??0,T={...e,progress:{...e.progress,[t.id]:E},frameworks:f,chunks:p,sentences:C,studyDates:fe(e.studyDates,n),dailyFrameworkAdds:{...e.dailyFrameworkAdds,[n]:N+g}};return U(T),T}function Xe(e,t,a,s){const n=s.trim(),r=e.frameworks.map(d=>d.expr===t&&d.source===a?{...d,mySentence:n||void 0}:d),i={...e,frameworks:r};return U(i),i}function et(e,t){const a=Y(),s=e.dailyFrameworkAdds[a]??0,n={...e,frameworks:[t,...e.frameworks],dailyFrameworkAdds:{...e.dailyFrameworkAdds,[a]:s+1}};return U(n),n}function Re(e,t,a){if(e.seededBuiltinV>=a)return e;const s=new Set(e.frameworks.map(i=>`${i.expr}::${i.source}`)),n=t.filter(i=>!s.has(`${i.expr}::${i.source}`)),r={...e,frameworks:[...e.frameworks,...n],seededBuiltinV:a};return U(r),r}function tt(e,t){const a=e.customLessons.filter(n=>n.id!==t.id),s={...e,customLessons:[...a,t]};return U(s),s}function st(e,t){const a={...e.progress};delete a[t];const s={...e,customLessons:e.customLessons.filter(n=>n.id!==t),progress:a,chunks:e.chunks.filter(n=>n.lessonId!==t)};return U(s),s}function o(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ee(e){const t=Math.floor(e/60),a=Math.floor(e%60);return`${String(t).padStart(2,"0")}:${String(a).padStart(2,"0")}`}function nt(e){if(!e||typeof e!="object")return{ok:!1,error:"文件不是有效的课程 JSON。"};const t=e;if(typeof t.id!="string"||!t.id)return{ok:!1,error:"课程缺少 id。"};if(typeof t.title!="string"||!t.title)return{ok:!1,error:"课程缺少标题。"};if(typeof t.show!="string"||!t.show)return{ok:!1,error:"课程缺少来源（show）。"};if(!Array.isArray(t.scenes)||t.scenes.length===0)return{ok:!1,error:"课程没有场景内容。"};for(const a of t.scenes)if(!Array.isArray(a.lines)||!Array.isArray(a.points))return{ok:!1,error:"某个场景缺少台词或教学点。"};return{ok:!0,lesson:e}}function at(e,t,a,s){const n=document.createElement("section");n.className="page-content";let r=null;const i=()=>{var f;const h=Ze().map(p=>{const C=p.lessons.map(q=>{const N=me(e,q.id),T=N!=null&&N.done?"已完成":N?`第 ${N.step}/6 步`:"未开始",A=N!=null&&N.done||N?"badge badge-accent":"badge";return`
            <button
              class="card card-interactive"
              type="button"
              data-lesson-id="${o(q.id)}"
            >
              <div class="card-meta">
                <span class="${A}">${o(T)}</span>
                <span class="badge">${o(q.frameworkTags.join(" / ")||"综合")}</span>
              </div>
              <h2 class="card-title">${o(q.title)}</h2>
              <div class="card-meta">
                <span>${q.scenes.length} 个场景</span>
                <span>·</span>
                <span>${Me(q)} 个教学点</span>
              </div>
            </button>
          `}).join("");return`
        <div class="section-label">${o(p.show)}</div>
        ${C}
      `}).join(""),E=e.customLessons.length>0?e.customLessons.map(p=>`
        <div class="list-row">
          <div style="min-width:0;padding-right:8px;">
            <div class="list-row-title">${o(p.title)}</div>
            <div class="list-row-desc">${o(p.show)} · ${p.scenes.length} 个场景</div>
          </div>
          <button class="btn-secondary" type="button" data-delete-lesson="${o(p.id)}" style="min-height:36px;padding:4px 10px;font-size:12px;">删除</button>
        </div>
      `).join(""):'<p class="empty-note">还没有导入过自定义课程。</p>';n.innerHTML=`
    <header class="page-header">
      <div>
        <h1 class="page-title">课程</h1>
        <p class="page-subtitle">点开任意一节，进入六步沉浸学习流</p>
      </div>
    </header>

    <div class="card">
      <h2 class="card-title">导入我的视频课程</h2>
      <p class="empty-note">把想学的视频链接（YouTube / Bilibili 等）发给 Colden 拆解，拿到课程 JSON 文件后在这里导入，即刻生成一节可学的课。同名课程重复导入会更新为新版。</p>
      <button class="btn-primary" type="button" data-import-lesson>导入课程 JSON</button>
      ${r?`<p class="inline-feedback ${r.ok?"is-ok":"is-warn"}">${o(r.text)}</p>`:""}
      <input class="file-input-hidden" type="file" accept="application/json,.json" data-file-lesson />
      <div style="border-top:1px solid var(--border-subtle);padding-top:6px;margin-top:8px;">
        ${E}
      </div>
    </div>

    ${h||'<div class="card"><p class="empty-note">暂无课程数据</p></div>'}
  `,n.querySelectorAll("[data-lesson-id]").forEach(p=>{p.addEventListener("click",()=>{const C=p.dataset.lessonId;C&&t(C)})});const g=n.querySelector("[data-file-lesson]");(f=n.querySelector("[data-import-lesson]"))==null||f.addEventListener("click",()=>{g==null||g.click()}),g==null||g.addEventListener("change",async()=>{var C;const p=(C=g.files)==null?void 0:C[0];if(p)try{const q=await p.text(),N=JSON.parse(q),T=nt(N);T.ok?(r={ok:!0,text:`已导入课程「${T.lesson.title}」，在下方列表点开即可学。`},a(T.lesson)):(r={ok:!1,text:T.error},i())}catch{r={ok:!1,text:"JSON 解析失败，请确认文件未损坏。"},i()}}),n.querySelectorAll("[data-delete-lesson]").forEach(p=>{p.addEventListener("click",()=>{const C=p.dataset.deleteLesson;C&&s(C)})})};return i(),n}const ue=["搭讪开场","点餐点酒","问路与交通","住宿办理","砍价与购物","拒绝与边界","吐槽与抱怨","安慰与共情","夸人与被夸","道歉与解释","求助与应急","闲聊天气话题","自我介绍与讲经历","告别与留联系方式"];function rt(e){return e==="友好"?"badge badge-friendly":e==="粗俗"?"badge badge-vulgar":"badge"}function ke(e){return(e.split("·")[0]??e).trim()}function it(e,t,a){const s=document.createElement("section");s.className="page-content";let n=!1,r="全部",i="全部",d=!1,h=null;const E=new Set(ue),g=()=>{var R,_,$,B;const f=e.frameworks,p=Array.from(new Set(f.map(c=>ke(c.source)).filter(Boolean))),C=f.filter(c=>!(r!=="全部"&&c.sceneTag!==r||i!=="全部"&&ke(c.source)!==i)),N=Array.from(new Set([...ue,...C.map(c=>c.sceneTag)])).map(c=>({sceneTag:c,items:C.filter(M=>M.sceneTag===c)})).filter(c=>c.items.length>0),T=["全部",...ue].map(c=>`
        <button
          type="button"
          class="chip-btn ${r===c?"is-active":""}"
          data-filter-scene="${o(c)}"
        >${o(c)}</button>
      `).join(""),A=p.length>0?["全部",...p].map(c=>`
            <button
              type="button"
              class="chip-btn ${i===c?"is-active":""}"
              data-filter-show="${o(c)}"
            >${o(c==="全部"?"全部剧集":c)}</button>
          `).join(""):"",P=(c,M)=>{const G=M.map(j=>{const F=`${j.source}::${j.expr}`,Q=h===F;return`
            <div class="card">
              <div class="card-meta">
                <span class="${rt(j.register)}">语气：${o(j.register)}</span>
                <span class="badge">${o(j.source)}</span>
              </div>
              <div style="font-size:19px;font-weight:700;color:var(--text-primary);line-height:1.35;">
                ${o(j.expr)}
              </div>
              ${j.slots?`<p class="inline-hint">槽位：${o(j.slots)}</p>`:""}
              ${Q?`
                <textarea class="field-textarea" data-edit-input="${o(F)}" placeholder="写下你自己的造句...">${o(j.mySentence??"")}</textarea>
                <div class="btn-row">
                  <button class="btn-secondary" type="button" data-cancel-edit>取消</button>
                  <button class="btn-primary" type="button" data-save-edit="${o(F)}" data-expr="${o(j.expr)}" data-source="${o(j.source)}">保存造句</button>
                </div>
              `:`
                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;padding-top:4px;border-top:1px solid var(--border-subtle);">
                  <p class="empty-note" style="flex:1;">
                    ${j.mySentence?`<span style="color:var(--accent);">我的造句：</span>${o(j.mySentence)}`:"暂未填写造句"}
                  </p>
                  <button class="btn-secondary" type="button" data-start-edit="${o(F)}" style="min-height:36px;padding:4px 10px;font-size:12px;">编辑</button>
                </div>
              `}
            </div>
          `}).join("");return`
        <div class="section-label">${o(c)}（${M.length}）</div>
        ${G}
      `},y=(c,M)=>{const G=E.has(c),j=G?M.map(F=>`
              <div class="outing-card">
                <div class="outing-expr">${o(F.expr)}</div>
                ${F.mySentence?`<div class="outing-sentence">${o(F.mySentence)}</div>`:""}
              </div>
            `).join(""):"";return`
        <button class="group-toggle" type="button" data-toggle-outing-scene="${o(c)}">
          <span>${o(c)}（${M.length}）</span>
          <span class="inline-hint">${G?"收起 ▲":"展开 ▼"}</span>
        </button>
        ${j}
      `},W=N.length>0?N.map(c=>n?y(c.sceneTag,c.items):P(c.sceneTag,c.items)).join(""):`
          <div class="card">
            <h2 class="card-title">暂无匹配的表达框架</h2>
            <p class="empty-note">
              ${f.length===0?"完成一集课全部 6 步后，教学点与造句会自动沉淀到这里，也可以手动新增一条框架。":"当前筛选条件下暂无条目，可点「全部」查看。"}
            </p>
          </div>
        `;s.innerHTML=`
      <header class="page-header">
        <div>
          <h1 class="page-title">框架库</h1>
          <p class="page-subtitle">${n?"出门速刷模式：仅保留表达与我的造句":`共 ${f.length} 条可用口语框架（含内置场景包）`}</p>
        </div>
        <button
          type="button"
          class="switch-btn ${n?"is-on":""}"
          data-toggle-outing
          aria-pressed="${n}"
        >
          ${n?"出门模式 · 开":"出门模式"}
        </button>
      </header>

      ${n?"":`
        <div class="filter-scroll">${T}</div>
        ${A?`<div class="filter-scroll">${A}</div>`:""}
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
                ${ue.map(c=>`<option value="${o(c)}">${o(c)}</option>`).join("")}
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

      ${W}
    `,(R=s.querySelector("[data-toggle-outing]"))==null||R.addEventListener("click",()=>{n=!n,h=null,g()}),s.querySelectorAll("[data-filter-scene]").forEach(c=>{c.addEventListener("click",()=>{r=c.dataset.filterScene??"全部",g()})}),s.querySelectorAll("[data-filter-show]").forEach(c=>{c.addEventListener("click",()=>{i=c.dataset.filterShow??"全部",g()})}),s.querySelectorAll("[data-toggle-outing-scene]").forEach(c=>{c.addEventListener("click",()=>{const M=c.dataset.toggleOutingScene;M&&(E.has(M)?E.delete(M):E.add(M),g())})}),s.querySelectorAll("[data-start-edit]").forEach(c=>{c.addEventListener("click",()=>{h=c.dataset.startEdit??null,g()})}),(_=s.querySelector("[data-cancel-edit]"))==null||_.addEventListener("click",()=>{h=null,g()}),s.querySelectorAll("[data-save-edit]").forEach(c=>{c.addEventListener("click",()=>{const M=c.dataset.saveEdit,G=c.dataset.expr,j=c.dataset.source;if(!M||!G||!j)return;const F=s.querySelector(`[data-edit-input="${CSS.escape(M)}"]`);t(G,j,(F==null?void 0:F.value)??""),h=null})}),($=s.querySelector("[data-toggle-add]"))==null||$.addEventListener("click",()=>{d=!d,g()}),(B=s.querySelector("[data-submit-manual]"))==null||B.addEventListener("click",()=>{const c=s.querySelector("#manual-expr"),M=s.querySelector("#manual-scene"),G=s.querySelector("#manual-register"),j=s.querySelector("#manual-slots"),F=s.querySelector("#manual-sentence"),Q=s.querySelector("#manual-error"),te=(c==null?void 0:c.value.trim())??"";if(!te){Q&&(Q.textContent="请先填写英文表达。",Q.style.display="block");return}a({expr:te,sceneTag:(M==null?void 0:M.value)||"搭讪开场",source:"手动添加",register:(G==null?void 0:G.value)||"中性",slots:(j==null?void 0:j.value.trim())||void 0,mySentence:(F==null?void 0:F.value.trim())||void 0}),d=!1})};return g(),s}const ot={key:"mark-key","liaison-result":"mark-liaison-result",liaison:"mark-liaison",elide:"mark-elide",weak:"mark-weak"};function lt(e,t){const a=[];let s=0;for(const n of t){if(!n.text)continue;let r=e.indexOf(n.text,s);if(r===-1&&(r=e.indexOf(n.text)),r===-1)continue;const i=r+n.text.length;a.some(h=>!(i<=h.start||r>=h.end))||(a.push({start:r,end:i,mark:n}),r>=s&&(s=i))}return a.sort((n,r)=>n.start-r.start)}function ve(e,t){if(!t||t.length===0)return o(e);const a=lt(e,t);if(a.length===0)return o(e);let s="",n=0;for(const r of a){r.start>n&&(s+=o(e.slice(n,r.start)));const i=o(e.slice(r.start,r.end)),d=ot[r.mark.type];if(r.mark.type==="liaison-result"&&r.mark.note)s+=`<ruby class="${d}">${i}<rt class="mark-rt">${o(r.mark.note)}</rt></ruby>`;else{const h=r.mark.note?` title="${o(r.mark.note)}"`:"";s+=`<span class="${d}"${h}>${i}</span>`}n=r.end}return n<e.length&&(s+=o(e.slice(n))),s}function ye(e){return`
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
  `}const ct=["盲听","精讲","跟读","填空","造句","复听"];function we(e){return e==="友好"?"badge badge-friendly":e==="粗俗"?"badge badge-vulgar":"badge"}function $e(e){return e.trim().toLowerCase().replace(/[.,!?;:'"()]/g,"").replace(/\s+/g," ")}function dt(e,t){const a=e.lines[t];if(a&&typeof a.start=="number"&&typeof a.end=="number")return{start:a.start,end:a.end};const s=Math.max(1,e.end-e.start),n=e.lines.map(E=>Math.max(8,E.en.length)),r=n.reduce((E,g)=>E+g,0)||1;let i=0;for(let E=0;E<t;E++)i+=n[E];const d=e.start+i/r*s,h=e.start+(i+n[t])/r*s;return{start:d,end:h}}function Se(e,t){return`${e}::${t}`}function ut(e,t,a,s,n){var ce;const r=me(t,e.id),i=r?{...r,unlockedStep:r.unlockedStep??r.step,shadowChecked:{...r.shadowChecked??{}},fillAnswers:{...r.fillAnswers??{}},outputSentences:{...r.outputSentences??{}}}:{lessonId:e.id,step:1,unlockedStep:1,done:!1,sceneIndex:0,shadowChecked:{},fillAnswers:{},outputSentences:{}};r||a(i);let d=null,h="",E=null,g=null,f="",p=!0;const C=new Set,q=(ce=e.scenes[0])==null?void 0:ce.points[0];q&&C.add(q.head);const N=document.createElement("section");N.className="lesson-shell";const T=document.createElement("div"),A=document.createElement("div"),P=document.createElement("div");P.className="video-stage";const y=document.createElement("div");y.className="step-panel",N.append(T,A,P,y);const W=()=>{g=null,E&&(E.pause(),E=null),d&&(URL.revokeObjectURL(d),d=null)},R=()=>{a({...i,shadowChecked:{...i.shadowChecked??{}},fillAnswers:{...i.fillAnswers??{}},outputSentences:{...i.outputSentences??{}}})},_=b=>{i.step=b,i.unlockedStep=Math.max(i.unlockedStep??1,b),f="",R(),c(),H(),window.scrollTo({top:0,behavior:"smooth"})},$=(b,v,S=1)=>{if(!E||!d){f="未挂载本地视频：可在上方选择本地剧集视频定位播放，或直接按文本继续。",H();return}f="",g=v,E.playbackRate=S,E.currentTime=Math.max(0,b),E.play().catch(()=>{f="浏览器阻止了播放，请点击视频播放按钮后重试。",H()})},B=()=>{var O,x,k,L;const b=((O=e.scenes[0])==null?void 0:O.start)??0,v=((x=e.scenes[e.scenes.length-1])==null?void 0:x.end)??0;if(d){const u=document.createElement("video");u.className="video-element",u.controls=!0,u.playsInline=!0,u.src=d,u.addEventListener("timeupdate",()=>{g!==null&&u.currentTime>=g&&(u.pause(),g=null)}),E=u;const I=document.createElement("div");I.className="video-toolbar",I.innerHTML=`
        <span class="inline-hint" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
          已挂载：${o(h)}
        </span>
        <button class="btn-secondary" type="button" data-pick-video style="min-height:36px;padding:6px 10px;font-size:12px;">
          换视频
        </button>
      `;const m=document.createElement("input");m.type="file",m.accept="video/*",m.className="file-input-hidden",(k=I.querySelector("[data-pick-video]"))==null||k.addEventListener("click",()=>m.click()),m.addEventListener("change",()=>{var z;const w=(z=m.files)==null?void 0:z[0];w&&(W(),d=URL.createObjectURL(w),h=w.name,f="",B())}),P.replaceChildren(u,I,m);return}P.innerHTML=`
      <div class="video-placeholder">
        <span class="badge">本地媒体区（不内置视频）</span>
        <p class="inline-hint">
          选择本地剧集视频后，可按 ${ee(b)}–${ee(v)} 精准跳转或 0.75x 跟读；也可跳过视频直接走文本流程。
        </p>
        <button class="btn-secondary" type="button" data-pick-video>选择本地视频文件</button>
      </div>
      <input class="file-input-hidden" type="file" accept="video/*" data-video-input />
    `;const S=P.querySelector("[data-video-input]");(L=P.querySelector("[data-pick-video]"))==null||L.addEventListener("click",()=>S==null?void 0:S.click()),S==null||S.addEventListener("change",()=>{var I;const u=(I=S.files)==null?void 0:I[0];u&&(W(),d=URL.createObjectURL(u),h=u.name,f="",B())})},c=()=>{var S;const b=Math.min(Math.max(i.step,1),6),v=Math.min(Math.max(i.unlockedStep??b,b),6);T.innerHTML=`
      <header class="lesson-topbar">
        <button class="icon-btn" type="button" data-exit-lesson aria-label="返回课程列表">← 返回</button>
        <div class="lesson-topbar-title">
          <div class="lesson-topbar-show">${o(e.show)}</div>
          <div class="lesson-topbar-name">${o(e.title)}</div>
        </div>
        <span class="badge badge-accent">${b}/6</span>
      </header>
    `,(S=T.querySelector("[data-exit-lesson]"))==null||S.addEventListener("click",()=>{W(),n()}),A.className="step-dots",A.innerHTML=ct.map((O,x)=>{const k=x+1,L=k===b?"step-dot is-current":k<=v?"step-dot is-done":"step-dot",u=k>v?"disabled":"";return`
        <button type="button" class="${L}" data-step-nav="${k}" ${u}>
          <div class="step-dot-bar"></div>
          <span class="step-dot-label">${k}.${O}</span>
        </button>
      `}).join(""),A.querySelectorAll("[data-step-nav]").forEach(O=>{O.addEventListener("click",()=>{const x=Number(O.dataset.stepNav);x>=1&&x<=v&&x!==i.step&&(i.step=x,f="",R(),c(),H())})})},M=()=>{var b;(b=y.querySelector("[data-toggle-tips]"))==null||b.addEventListener("click",()=>{p=!p,H()})},G=()=>{var L,u,I;const b=((L=e.scenes[0])==null?void 0:L.start)??0,v=((u=e.scenes[e.scenes.length-1])==null?void 0:u.end)??0,S=i.firstListenGuess??"",O=e.scenes.map((m,w)=>`
        <button class="btn-secondary" type="button" data-blind-scene="${w}">
          片段${w+1} (${ee(m.start)}–${ee(m.end)})
        </button>
      `).join("");y.innerHTML=`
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
          播放本课全段（${ee(b)}–${ee(v)}）
        </button>
        <div class="btn-row">${O}</div>
        ${f?`<p class="inline-feedback is-warn">${o(f)}</p>`:""}
      </div>

      <div class="card">
        <label class="card-title" for="blind-guess-input">我猜这段在讲什么</label>
        <textarea
          id="blind-guess-input"
          class="field-textarea"
          placeholder="写下你的第一印象或猜到的场景大意（填完解锁第 2 步）..."
        >${o(S)}</textarea>
        <button
          class="btn-primary"
          type="button"
          data-next-step2
          ${S.trim().length===0?"disabled":""}
        >
          解锁并进入第 2 步：分段精讲
        </button>
      </div>
    `,(I=y.querySelector("[data-blind-all]"))==null||I.addEventListener("click",()=>{$(b,v,1)}),y.querySelectorAll("[data-blind-scene]").forEach(m=>{m.addEventListener("click",()=>{const w=Number(m.dataset.blindScene),z=e.scenes[w];z&&$(z.start,z.end,1)})});const x=y.querySelector("#blind-guess-input"),k=y.querySelector("[data-next-step2]");x==null||x.addEventListener("input",()=>{i.firstListenGuess=x.value,R(),k&&(k.disabled=x.value.trim().length===0)}),k==null||k.addEventListener("click",()=>{(i.firstListenGuess??"").trim().length!==0&&(i.sceneIndex=i.sceneIndex??0,_(2))})},j=()=>{var L,u,I;const b=e.scenes.length,v=Math.min(Math.max(i.sceneIndex??0,0),b-1),S=e.scenes[v],O=v===b-1,x=S.lines.map(m=>`
        <div class="line-card">
          <div class="line-speaker">${o(m.speaker)}</div>
          <div class="line-en">${ve(m.en,m.marks)}</div>
          <div class="line-zh">${o(m.zh)}</div>
        </div>
      `).join(""),k=S.points.map(m=>{const w=C.has(m.head);return`
          <div class="point-card">
            <button class="point-header" type="button" data-toggle-point="${o(m.head)}">
              <div>
                <div class="card-meta">
                  <span class="badge badge-accent">${o(m.type)}</span>
                  <span class="${we(m.register)}">语气：${o(m.register)}</span>
                  <span class="badge">${o(m.sceneTag)}</span>
                </div>
                <div class="point-head-text">${o(m.head)}</div>
              </div>
              <span class="inline-hint">${w?"收起 ▲":"展开 ▼"}</span>
            </button>
            ${w?`
              <div class="point-body">
                <p class="point-explain">${o(m.body)}</p>
                ${m.slots?`<p class="inline-hint">可替换槽位：${o(m.slots)}</p>`:""}
                ${m.example?`<p class="point-example">例句：${o(m.example)}</p>`:""}
              </div>
            `:""}
          </div>
        `}).join("");y.innerHTML=`
      ${ye(p)}

      <div class="card">
        <div class="card-meta">
          <span class="badge badge-accent">第 2 步 · 分段精讲</span>
          <span class="badge">场景 ${v+1}/${b}</span>
        </div>
        <h2 class="card-title">${o(S.title)}</h2>
        <button class="btn-secondary" type="button" data-replay-scene>
          重播本场景原片（${ee(S.start)}–${ee(S.end)}）
        </button>
        ${f?`<p class="inline-feedback is-warn">${o(f)}</p>`:""}
      </div>

      <div class="section-label">逐句台词与发音标注</div>
      ${x}

      <div class="section-label">本场景教学点（点击展开/收起）</div>
      ${k}

      <div class="${v>0?"btn-row":""}">
        ${v>0?'<button class="btn-secondary" type="button" data-prev-scene>上一场景</button>':""}
        <button class="btn-primary" type="button" data-next-scene>
          ${O?"完成精讲，进入第 3 步：跟读":`进入下一场景（${v+2}/${b}）`}
        </button>
      </div>
    `,M(),(L=y.querySelector("[data-replay-scene]"))==null||L.addEventListener("click",()=>{$(S.start,S.end,1)}),y.querySelectorAll("[data-toggle-point]").forEach(m=>{m.addEventListener("click",()=>{const w=m.dataset.togglePoint;w&&(C.has(w)?C.delete(w):C.add(w),H())})}),(u=y.querySelector("[data-prev-scene]"))==null||u.addEventListener("click",()=>{i.sceneIndex=Math.max(0,v-1),f="",R(),H(),window.scrollTo({top:0,behavior:"smooth"})}),(I=y.querySelector("[data-next-scene]"))==null||I.addEventListener("click",()=>{var m;if(O)_(3);else{i.sceneIndex=v+1;const w=(m=e.scenes[i.sceneIndex])==null?void 0:m.points[0];w&&C.add(w.head),f="",R(),H(),window.scrollTo({top:0,behavior:"smooth"})}})},F=()=>{var k;const b=i.shadowChecked??{},v=[];e.scenes.forEach(L=>{L.lines.forEach((u,I)=>v.push(Se(L.id,I)))});const S=v.filter(L=>b[L]).length,O=v.length>0&&S===v.length,x=e.scenes.map(L=>{const u=L.lines.map((I,m)=>{const w=Se(L.id,m),z=!!b[w];return`
              <div class="line-card">
                <div class="line-speaker">${o(I.speaker)}</div>
                <div class="line-en">${ve(I.en,I.marks)}</div>
                <div class="line-zh">${o(I.zh)}</div>
                <div class="shadow-actions">
                  <button class="shadow-btn" type="button" data-play-line="${o(w)}" data-rate="1">
                    ▶ 原速
                  </button>
                  <button class="shadow-btn" type="button" data-play-line="${o(w)}" data-rate="0.75">
                    0.75x 慢速
                  </button>
                  <button
                    class="shadow-check-btn ${z?"is-checked":""}"
                    type="button"
                    data-check-line="${o(w)}"
                  >
                    ${z?"✓ 已跟读":"跟读完成"}
                  </button>
                </div>
              </div>
            `}).join("");return`
          <div class="section-label">${o(L.title)}</div>
          ${u}
        `}).join("");y.innerHTML=`
      ${ye(p)}

      <div class="card">
        <div class="card-meta">
          <span class="badge badge-accent">第 3 步 · 跟读</span>
          <span class="badge">已完成 ${S}/${v.length}</span>
        </div>
        <h2 class="card-title">原速 + 0.75 倍速逐句跟读</h2>
        <p class="inline-hint">
          录音自听与语音识别功能本期不做（防范围膨胀），请大声张口跟读，每句完成后勾选即可。
        </p>
        ${f?`<p class="inline-feedback is-warn">${o(f)}</p>`:""}
      </div>

      ${x}

      <button class="btn-primary" type="button" data-next-step4 ${O?"":"disabled"}>
        ${O?"全部跟读完成，进入第 4 步：填空自测":`请先勾选完所有句子（${S}/${v.length}）`}
      </button>
    `,M(),y.querySelectorAll("[data-play-line]").forEach(L=>{L.addEventListener("click",()=>{const u=L.dataset.playLine,I=Number(L.dataset.rate||"1");if(!u)return;const[m,w]=u.split("::"),z=e.scenes.find(Z=>Z.id===m),K=Number(w);if(!z||Number.isNaN(K))return;const X=dt(z,K);$(X.start,X.end,I)})}),y.querySelectorAll("[data-check-line]").forEach(L=>{L.addEventListener("click",()=>{const u=L.dataset.checkLine;u&&(i.shadowChecked=i.shadowChecked??{},i.shadowChecked[u]=!i.shadowChecked[u],R(),H())})}),(k=y.querySelector("[data-next-step4]"))==null||k.addEventListener("click",()=>{O&&(i.fillIndex=i.fillIndex??0,_(4))})},Q=()=>{var w,z,K,X;const b=e.scenes.flatMap(Z=>Z.points).filter(Z=>!!Z.fillBlank);if(b.length===0){y.innerHTML=`
        <div class="card">
          <h2 class="card-title">本课暂无填空题</h2>
          <button class="btn-primary" type="button" data-next-step5>进入第 5 步：造句输出</button>
        </div>
      `,(w=y.querySelector("[data-next-step5]"))==null||w.addEventListener("click",()=>_(5));return}const v=Math.min(Math.max(i.fillIndex??0,0),b.length-1),S=b[v],O=S.fillBlank,x=(z=i.fillAnswers)==null?void 0:z[S.head],k=v===b.length-1,L=b.every(Z=>{var de;return!!((de=i.fillAnswers)!=null&&de[Z.head])});y.innerHTML=`
      <div class="card">
        <div class="card-meta">
          <span class="badge badge-accent">第 4 步 · 填空自测</span>
          <span class="badge">第 ${v+1} / ${b.length} 题</span>
        </div>
        <h2 class="card-title">根据中文提示写出地道表达</h2>
        <p class="empty-note">中文提示：${o(O.hintZh)}</p>
        <div class="quiz-sentence">${o(O.sentence)}</div>

        ${x?`
          <div class="inline-feedback ${x.correct?"is-ok":"is-warn"}">
            ${x.correct?`✓ 回答正确！你的输入：${o(x.input)}`:`你的输入：${o(x.input)}<br/>参考答案：<strong>${o(O.answer)}</strong>`}
          </div>
          <p class="inline-hint">完整表达参考：${o(O.sentence.replace("______",O.answer))}</p>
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

      ${x?`
        <div class="${v>0?"btn-row":""}">
          ${v>0?'<button class="btn-secondary" type="button" data-prev-q>上一题</button>':""}
          <button class="btn-primary" type="button" data-next-q ${k&&!L?"disabled":""}>
            ${k?"全部答完，进入第 5 步：造句输出":"下一题"}
          </button>
        </div>
      `:v>0?'<button class="btn-secondary" type="button" data-prev-q>上一题</button>':""}
    `;const u=y.querySelector("#fill-answer-input"),I=y.querySelector("[data-check-fill]");u==null||u.addEventListener("input",()=>{I&&(I.disabled=u.value.trim().length===0)});const m=()=>{if(!u)return;const Z=u.value.trim();if(!Z)return;const de=$e(Z)===$e(O.answer);i.fillAnswers=i.fillAnswers??{},i.fillAnswers[S.head]={input:Z,correct:de},R(),H()};I==null||I.addEventListener("click",m),u==null||u.addEventListener("keydown",Z=>{Z.key==="Enter"&&(Z.preventDefault(),m())}),(K=y.querySelector("[data-prev-q]"))==null||K.addEventListener("click",()=>{i.fillIndex=Math.max(0,v-1),R(),H()}),(X=y.querySelector("[data-next-q]"))==null||X.addEventListener("click",()=>{k?L&&_(5):(i.fillIndex=v+1,R(),H())})},te=()=>{const b=Oe(e),v=i.outputSentences??{},S=b.length>0&&b.every(k=>(v[k.head]??"").trim().length>0),O=b.map((k,L)=>{const u=v[k.head]??"",I=De(k);return`
          <div class="card">
            <div class="card-meta">
              <span class="badge badge-accent">造句 ${L+1}/${b.length}</span>
              <span class="${we(k.register)}">${o(k.register)}</span>
            </div>
            <h3 class="card-title">${o(k.head)}</h3>
            ${k.slots?`<p class="inline-hint">框架槽位：${o(k.slots)}</p>`:""}
            <p class="empty-note">中文灵感：${o(I)}</p>
            <textarea
              class="field-textarea"
              data-output-head="${o(k.head)}"
              placeholder="用上面这个表达写一句你自己的英文..."
            >${o(u)}</textarea>
          </div>
        `}).join("");y.innerHTML=`
      <div class="card">
        <div class="card-meta">
          <span class="badge badge-accent">第 5 步 · 造句输出</span>
        </div>
        <h2 class="card-title">把剧里学到的表达变成你自己的话</h2>
        <p class="inline-hint">
          造句内容将保存到本地「造句记录」并同步沉淀进场景框架库；纠错采用异步人工复查，不在工具内实时评分。
        </p>
      </div>

      ${O}

      <button class="btn-primary" type="button" data-next-step6 ${S?"":"disabled"}>
        ${S?"保存造句，进入第 6 步：字幕复听":"请完成所有造句输入框后继续"}
      </button>
    `;const x=y.querySelector("[data-next-step6]");y.querySelectorAll("[data-output-head]").forEach(k=>{k.addEventListener("input",()=>{const L=k.dataset.outputHead;if(!L)return;i.outputSentences=i.outputSentences??{},i.outputSentences[L]=k.value,R();const u=b.every(I=>{var m;return(((m=i.outputSentences)==null?void 0:m[I.head])??"").trim().length>0});x&&(x.disabled=!u,x.textContent=u?"保存造句，进入第 6 步：字幕复听":"请完成所有造句输入框后继续")})}),x==null||x.addEventListener("click",()=>{b.every(L=>{var u;return(((u=i.outputSentences)==null?void 0:u[L.head])??"").trim().length>0})&&_(6)})},V=()=>{var L,u,I,m;const b=((L=e.scenes[0])==null?void 0:L.start)??0,v=((u=e.scenes[e.scenes.length-1])==null?void 0:u.end)??0,S=i.reListenScore??80,O=e.scenes.map((w,z)=>{const K=w.lines.map(X=>`
            <div class="line-card">
              <div class="line-speaker">${o(X.speaker)}</div>
              <div class="line-en">${ve(X.en,X.marks)}</div>
              <div class="line-zh">${o(X.zh)}</div>
            </div>
          `).join("");return`
          <div class="section-label" style="display:flex;justify-content:space-between;align-items:center;">
            <span>场景 ${z+1}：${o(w.title)}</span>
            <button class="badge badge-accent" type="button" data-relisten-scene="${z}">
              ▶ 播本段
            </button>
          </div>
          ${K}
        `}).join("");y.innerHTML=`
      ${ye(p)}

      <div class="card">
        <div class="card-meta">
          <span class="badge badge-accent">第 6 步 · 字幕复听 + 收尾</span>
        </div>
        <h2 class="card-title">带着双语字幕再看一遍，验收这次全听懂了</h2>
        ${i.firstListenGuess?`<p class="inline-hint">对比你第 1 步盲听时的猜测：「${o(i.firstListenGuess)}」</p>`:""}
        <button class="btn-secondary" type="button" data-relisten-all>
          双语复听全段（${ee(b)}–${ee(v)}）
        </button>
        ${f?`<p class="inline-feedback is-warn">${o(f)}</p>`:""}
      </div>

      ${O}

      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <label class="card-title" for="relisten-score-slider">这次听懂了多少？</label>
          <span class="badge badge-accent" id="relisten-score-label">${S}%</span>
        </div>
        <input
          id="relisten-score-slider"
          class="range-slider"
          type="range"
          min="0"
          max="100"
          step="5"
          value="${S}"
        />
        <p class="inline-hint">
          点击「完成本课」后，本课 ${e.scenes.flatMap(w=>w.points).length} 个教学点将自动沉淀至「框架库」，并加入明日复盘队列（1/3/7/14 天间隔）。
        </p>
        <button class="btn-primary" type="button" data-finish-lesson>
          完成本课（沉淀框架库 & 加入复盘）
        </button>
      </div>
    `,M(),(I=y.querySelector("[data-relisten-all]"))==null||I.addEventListener("click",()=>{$(b,v,1)}),y.querySelectorAll("[data-relisten-scene]").forEach(w=>{w.addEventListener("click",()=>{const z=Number(w.dataset.relistenScene),K=e.scenes[z];K&&$(K.start,K.end,1)})});const x=y.querySelector("#relisten-score-slider"),k=y.querySelector("#relisten-score-label");x==null||x.addEventListener("input",()=>{const w=Number(x.value);i.reListenScore=w,k&&(k.textContent=`${w}%`),R()}),(m=y.querySelector("[data-finish-lesson]"))==null||m.addEventListener("click",()=>{const w=Number((x==null?void 0:x.value)??i.reListenScore??80);W(),s(i,w)})},H=()=>{switch(i.step){case 1:G();break;case 2:j();break;case 3:F();break;case 4:Q();break;case 5:te();break;case 6:V();break;default:i.step=1,G();break}};return c(),B(),H(),N}const xe=[1,3,7,14,14];function le(e){const t=Math.min(Math.max(e,0),xe.length-1);return xe[t]}function Be(e,t=Y()){return e.chunks.filter(a=>a.due<=t)}function pt(e,t,a=Y()){if(t==="remember"){const s=Math.min(e.stage+1,4),n=le(s);return{...e,stage:s,due:ae(a,n)}}if(t==="fuzzy"){const s=le(e.stage);return{...e,due:ae(a,s)}}return{...e,stage:0,due:ae(a,1)}}function mt(e,t,a,s,n=Y()){const r=e.chunks.map(h=>h.pointHead===t&&h.lessonId===a?pt(h,s,n):h),i=e.reviewSummary&&e.reviewSummary.date===n?e.reviewSummary:{date:n,reviewedCount:0,rememberedCount:0,rewriteCompleted:!1},d={...e,chunks:r,studyDates:fe(e.studyDates,n),reviewSummary:{...i,reviewedCount:i.reviewedCount+1,rememberedCount:i.rememberedCount+(s==="remember"?1:0)}};return U(d),d}function ht(e,t,a,s,n=Y()){const r=s.trim(),i=new Date().toISOString(),d={id:`rewrite::${n}::${t.lessonId}::${t.pointHead}`,lessonId:t.lessonId,pointHead:t.pointHead,promptZh:a,sentence:r,createdAt:i},h=e.sentences.filter(f=>f.id!==d.id),E=e.reviewSummary&&e.reviewSummary.date===n?e.reviewSummary:{date:n,reviewedCount:0,rememberedCount:0,rewriteCompleted:!1},g={...e,sentences:[d,...h],studyDates:fe(e.studyDates,n),reviewSummary:{...E,rewriteCompleted:!0}};return U(g),g}function vt(e,t=Y()){if(e.length===0)return 0;const a=new Set(e),s=ae(t,-1);let n=a.has(t)?t:a.has(s)?s:null;if(!n)return 0;let r=0;for(;n&&a.has(n);)r+=1,n=ae(n,-1);return r}function Fe(e,t=Y()){return Object.values(e.progress).filter(a=>a.done&&a.finishedAt&&a.finishedAt.slice(0,10)===t).length}function yt(e){const t={kind:"drama-english-backup",version:2,exportedAt:new Date().toISOString(),progress:e.progress,chunks:e.chunks,frameworks:e.frameworks,sentences:e.sentences,studyDates:e.studyDates,dailyFrameworkAdds:e.dailyFrameworkAdds,reviewSummary:e.reviewSummary,customLessons:e.customLessons,seededBuiltinV:e.seededBuiltinV,settings:e.settings};return JSON.stringify(t,null,2)}function gt(e){if(!e||typeof e!="object")return!1;const t=e;return typeof t.progress=="object"&&t.progress!==null&&Array.isArray(t.chunks)&&Array.isArray(t.frameworks)&&Array.isArray(t.sentences)}function bt(e,t){try{const a=JSON.parse(t);if(!gt(a))return{ok:!1,error:"文件格式不匹配：请导入本工具导出的备份 JSON。"};const s=a,n=ie(),r={version:1,progress:s.progress??n.progress,chunks:s.chunks,frameworks:s.frameworks,sentences:s.sentences,studyDates:Array.isArray(s.studyDates)?s.studyDates:n.studyDates,dailyFrameworkAdds:s.dailyFrameworkAdds??n.dailyFrameworkAdds,reviewSummary:s.reviewSummary??null,customLessons:Array.isArray(s.customLessons)?s.customLessons:e.customLessons,seededBuiltinV:typeof s.seededBuiltinV=="number"?s.seededBuiltinV:e.seededBuiltinV,settings:s.settings?{dailyLessonGoal:s.settings.dailyLessonGoal??n.settings.dailyLessonGoal,reviewReminderEnabled:s.settings.reviewReminderEnabled??n.settings.reviewReminderEnabled}:e.settings};return U(r),{ok:!0,state:r,message:`已恢复备份（框架 ${r.frameworks.length} 条、词块 ${r.chunks.length} 条、导入课程 ${r.customLessons.length} 节）。`}}catch{return{ok:!1,error:"JSON 解析失败，请确认文件未损坏。"}}}function ft(){const e=ie();return ne(null),U(e),e}function kt(e,t){const a=new Blob([t],{type:"application/json;charset=utf-8"}),s=URL.createObjectURL(a),n=document.createElement("a");n.href=s,n.download=e,document.body.appendChild(n),n.click(),n.remove(),window.setTimeout(()=>URL.revokeObjectURL(s),1e3)}function wt(e,t,a){const s=document.createElement("section");s.className="page-content";let n=!1,r=!1,i=!1,d=null;const h=()=>{var C,q,N,T,A,P,y,W,R,_;const E=Y(),g=e.chunks.length>0?e.chunks.map($=>{const B=$.due<=E;return`
                <div class="list-row">
                  <div style="min-width:0;padding-right:8px;">
                    <div class="list-row-title">${o($.pointHead)}</div>
                    <div class="list-row-desc">${o($.sceneTag)} · Lv.${$.stage}（${le($.stage)}天）· 下次 ${o($.due)}</div>
                  </div>
                  <span class="badge ${B?"badge-accent":""}">${B?"待复盘":"已排期"}</span>
                </div>
              `}).join(""):'<p class="empty-note">暂无词块记录，完成一集课后会自动入本。</p>',f=e.sentences.length>0?e.sentences.map($=>`
              <div class="list-row" style="flex-direction:column;align-items:flex-start;gap:4px;">
                <div class="card-meta">
                  <span class="badge badge-accent">${o($.pointHead)}</span>
                  <span>${o($.createdAt.slice(0,10))}</span>
                </div>
                <div class="list-row-title">${o($.sentence)}</div>
                <div class="list-row-desc">灵感：${o($.promptZh)}</div>
              </div>
            `).join(""):'<p class="empty-note">暂无造句记录。</p>';s.innerHTML=`
      <header class="page-header">
        <div>
          <h1 class="page-title">我的</h1>
          <p class="page-subtitle">本地存储 · 无账号 · 单人学习</p>
        </div>
      </header>

      <div class="card">
        <button class="list-row" type="button" data-toggle-chunks style="width:100%;text-align:left;">
          <div>
            <div class="list-row-title">词块本</div>
            <div class="list-row-desc">已入队词块：${e.chunks.length} 条</div>
          </div>
          <span class="badge badge-accent">${n?"收起 ▲":"查看 ▼"}</span>
        </button>
        ${n?`<div style="border-top:1px solid var(--border-subtle);padding-top:6px;">${g}</div>`:""}

        <button class="list-row" type="button" data-toggle-sentences style="width:100%;text-align:left;">
          <div>
            <div class="list-row-title">造句记录</div>
            <div class="list-row-desc">已保存造句：${e.sentences.length} 条</div>
          </div>
          <span class="badge badge-accent">${r?"收起 ▲":"查看 ▼"}</span>
        </button>
        ${r?`<div style="border-top:1px solid var(--border-subtle);padding-top:6px;">${f}</div>`:""}
      </div>

      <div class="section-label">数据备份</div>
      <div class="card">
        <button class="btn-primary" type="button" data-export-mine>
          导出我的备份 JSON
        </button>
        <button class="btn-secondary" type="button" data-restore-mine style="width:100%;margin-top:8px;">
          恢复备份
        </button>

        <p class="inline-hint">
          进度只存在这台设备的浏览器里。换设备、清缓存前先导出备份；恢复备份会完整还原进度、框架、词块、造句与导入的课程。
        </p>

        ${d?`<p class="inline-feedback ${d.ok?"is-ok":"is-warn"}">${o(d.text)}</p>`:""}

        <input class="file-input-hidden" type="file" accept="application/json,.json" data-file-restore />

        <div style="padding-top:6px;border-top:1px solid var(--border-subtle);">
          ${i?`
            <p class="inline-feedback is-warn" style="margin-bottom:8px;">
              确认清空全部本地学习进度、词块、造句与导入课程吗？（内置场景包会自动恢复；建议先导出备份）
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
    `,(C=s.querySelector("[data-toggle-chunks]"))==null||C.addEventListener("click",()=>{n=!n,h()}),(q=s.querySelector("[data-toggle-sentences]"))==null||q.addEventListener("click",()=>{r=!r,h()}),(N=s.querySelector("[data-export-mine]"))==null||N.addEventListener("click",()=>{const $=yt(e);kt(`drama-english-backup-${E}.json`,$),d={ok:!0,text:"已生成并下载你的备份 JSON 文件。"},h()});const p=s.querySelector("[data-file-restore]");(T=s.querySelector("[data-restore-mine]"))==null||T.addEventListener("click",()=>{p==null||p.click()}),p==null||p.addEventListener("change",async()=>{var M;const $=(M=p.files)==null?void 0:M[0];if(!$)return;const B=await $.text(),c=bt(e,B);c.ok?(d={ok:!0,text:c.message},a(c.state)):(d={ok:!1,text:c.error},h())}),(A=s.querySelector("[data-ask-clear]"))==null||A.addEventListener("click",()=>{i=!0,h()}),(P=s.querySelector("[data-cancel-clear]"))==null||P.addEventListener("click",()=>{i=!1,h()}),(y=s.querySelector("[data-do-clear]"))==null||y.addEventListener("click",()=>{const $=ft();i=!1,d={ok:!0,text:"本地数据已清空。"},a($)}),(W=s.querySelector("[data-goal-dec]"))==null||W.addEventListener("click",()=>{const $=Math.max(1,e.settings.dailyLessonGoal-1);t({...e.settings,dailyLessonGoal:$})}),(R=s.querySelector("[data-goal-inc]"))==null||R.addEventListener("click",()=>{const $=Math.min(5,e.settings.dailyLessonGoal+1);t({...e.settings,dailyLessonGoal:$})}),(_=s.querySelector("[data-toggle-reminder]"))==null||_.addEventListener("click",()=>{t({...e.settings,reviewReminderEnabled:!e.settings.reviewReminderEnabled})})};return h(),s}const Le=["想象你在国外青旅交朋友或聚会闲聊，换个对象再说一遍","想象你在自由行途中遇到陌生人或店员，用这个表达自然开口","想象你正在给同行朋友发语音吐槽或分享经历"];function $t(e,t,a,s){let n=e;const r=Y(),i=Be(n,r),d=i.length>0?[...i]:t?[...n.chunks]:[];let h=0,E=!1,g=d.length>0?"cards":n.chunks.length>0?"rewrite":"summary",f=0,p=0;const C=d.length>0?d:n.chunks,q=C.length>0?C[Math.floor(Math.random()*C.length)]:null,N=q?`${Le[Math.floor(Math.random()*Le.length)]}（原义：${q.hintZh}）`:"";let T="";const A=document.createElement("section");A.className="lesson-shell";const P=()=>{var c,M,G,j,F,Q,te;const y=`
      <header class="lesson-topbar">
        <button class="icon-btn" type="button" data-exit-review>← 返回</button>
        <div class="lesson-topbar-title">
          <div class="lesson-topbar-show">间隔复盘</div>
          <div class="lesson-topbar-name">${g==="cards"?`闪测 ${h+1}/${d.length}`:g==="rewrite"?"造句重写":"今日小结"}</div>
        </div>
        <span class="badge badge-accent">${g==="cards"?`${h+1}/${d.length}`:g==="rewrite"?"收尾题":"完成"}</span>
      </header>
    `;if(g==="cards"){const V=d[h],H=n.frameworks.find(v=>v.expr===V.pointHead),ce=le(Math.min(V.stage+1,4)),b=le(V.stage);A.innerHTML=`
        ${y}
        <div class="flashcard">
          <div>
            <div class="card-meta">
              <span class="badge badge-accent">${o(V.sceneTag)}</span>
              <span class="badge">阶段 Lv.${V.stage}</span>
            </div>
            <div class="flashcard-zh" style="margin-top:14px;">${o(V.hintZh)}</div>
          </div>

          ${E?`
            <div style="border-top:1px solid var(--border-subtle);padding-top:14px;display:flex;flex-direction:column;gap:8px;">
              <div class="flashcard-en">${o(V.pointHead)}</div>
              ${H!=null&&H.slots?`<p class="inline-hint">槽位：${o(H.slots)}</p>`:""}
              ${H!=null&&H.mySentence?`<p class="inline-hint">你的造句：${o(H.mySentence)}</p>`:""}
            </div>
          `:`
            <p class="inline-hint">先尝试自己开口说出这句英文，再点下方「看答案」。</p>
          `}
        </div>

        ${E?`
          <div class="rating-row">
            <button class="rate-btn is-forgot" type="button" data-rate="forgot">
              忘了
              <span>明天再来</span>
            </button>
            <button class="rate-btn" type="button" data-rate="fuzzy">
              模糊
              <span>+${b} 天不变</span>
            </button>
            <button class="rate-btn is-remember" type="button" data-rate="remember">
              记得
              <span>+${ce} 天</span>
            </button>
          </div>
        `:`
          <button class="btn-primary" type="button" data-reveal-card>看答案</button>
        `}
      `,(c=A.querySelector("[data-exit-review]"))==null||c.addEventListener("click",s),(M=A.querySelector("[data-reveal-card]"))==null||M.addEventListener("click",()=>{E=!0,P()}),A.querySelectorAll("[data-rate]").forEach(v=>{v.addEventListener("click",()=>{const S=v.dataset.rate;S&&(n=mt(n,V.pointHead,V.lessonId,S,r),a(n),f+=1,S==="remember"&&(p+=1),h<d.length-1?(h+=1,E=!1):g=q?"rewrite":"summary",P())})});return}if(g==="rewrite"&&q){A.innerHTML=`
        ${y}
        <div class="card">
          <div class="card-meta">
            <span class="badge badge-accent">复盘末尾 · 造句重写</span>
            <span class="badge">${o(q.sceneTag)}</span>
          </div>
          <h2 class="card-title">${o(q.pointHead)}</h2>
          <p class="empty-note">新场景灵感：${o(N)}</p>
          <textarea
            id="rewrite-input"
            class="field-textarea"
            placeholder="用这个旧词块写一句全新的英文..."
          >${o(T)}</textarea>
          <button
            class="btn-primary"
            type="button"
            data-save-rewrite
            ${T.trim().length===0?"disabled":""}
          >
            保存新造句，查看今日小结
          </button>
        </div>
      `,(G=A.querySelector("[data-exit-review]"))==null||G.addEventListener("click",s);const V=A.querySelector("#rewrite-input"),H=A.querySelector("[data-save-rewrite]");V==null||V.addEventListener("input",()=>{T=V.value,H&&(H.disabled=T.trim().length===0)}),H==null||H.addEventListener("click",()=>{T.trim()&&(n=ht(n,q,N,T,r),a(n),g="summary",P())});return}const W=Fe(n,r),R=f>0?f:((j=n.reviewSummary)==null?void 0:j.date)===r?n.reviewSummary.reviewedCount:0,_=f>0?p:((F=n.reviewSummary)==null?void 0:F.date)===r?n.reviewSummary.rememberedCount:0,$=R>0?Math.round(_/R*100):100,B=n.dailyFrameworkAdds[r]??0;A.innerHTML=`
      ${y}
      <div class="card">
        <div class="card-meta">
          <span class="badge badge-friendly">今日复盘已完成</span>
          <span class="badge">${o(r)}</span>
        </div>
        <h2 class="card-title">今日学习小结</h2>
        <div class="stat-row">
          <div class="stat-box">
            <span class="stat-value">${W}/${n.settings.dailyLessonGoal}</span>
            <span class="stat-label">今日新课完成</span>
          </div>
          <div class="stat-box">
            <span class="stat-value">${R>0?`${$}%`:"—"}</span>
            <span class="stat-label">复盘记得率（${_}/${R}）</span>
          </div>
        </div>
        <div class="stat-box">
          <span class="stat-value">+${B} 条</span>
          <span class="stat-label">今日框架库新增（累计 ${n.frameworks.length} 条）</span>
        </div>
        <button class="btn-primary" type="button" data-done-summary>回到今日页</button>
      </div>
    `,(Q=A.querySelector("[data-exit-review]"))==null||Q.addEventListener("click",s),(te=A.querySelector("[data-done-summary]"))==null||te.addEventListener("click",s)};return P(),A}function St(e,t,a){var N;const s=document.createElement("section");s.className="page-content";const n=be(),r=n.find(T=>{var A;return!((A=me(e,T.id))!=null&&A.done)})??n[0],i=Y(),d=Be(e,i),h=vt(e.studyDates,i),E=Object.values(e.progress).filter(T=>T.done).length,g=Fe(e,i),f=e.dailyFrameworkAdds[i]??0,p=r?me(e,r.id):void 0,C=p!=null&&p.done?"已完成":p?`进行中 · 第 ${p.step}/6 步`:"未开始",q=e.reviewSummary&&e.reviewSummary.date===i?e.reviewSummary:null;return s.innerHTML=`
    <header class="page-header">
      <div>
        <h1 class="page-title">今日</h1>
        <p class="page-subtitle">新课 ≤40 分钟 · 复盘 ≤15 分钟</p>
      </div>
      <span class="badge badge-accent">目标 ${e.settings.dailyLessonGoal} 集/天</span>
    </header>

    <div class="stat-row">
      <div class="stat-box">
        <span class="stat-value">${h} 天</span>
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
          <span class="badge badge-accent">${o(r.show)}</span>
          <span class="badge">${o(C)}</span>
          <span class="badge">今日 ${g}/${e.settings.dailyLessonGoal}</span>
        </div>
        <h2 class="card-title">${o(r.title)}</h2>
        <div class="card-meta">
          <span>${r.scenes.length} 个场景</span>
          <span>·</span>
          <span>${Me(r)} 个教学点</span>
        </div>
        <button class="btn-primary" type="button" data-open-lesson="${o(r.id)}">
          ${p&&!p.done?"继续学习":p!=null&&p.done?"重温本课":"进入一集课"}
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
        <h2 class="card-title">${q?"今日复盘已完成":"今天暂无到期词块"}</h2>
        ${q?`<p class="empty-note">今日小结：新课 ${g}/${e.settings.dailyLessonGoal} 集 · 复盘记得率 ${q.reviewedCount>0?Math.round(q.rememberedCount/q.reviewedCount*100):100}%（${q.rememberedCount}/${q.reviewedCount}）· 框架新增 +${f} 条</p>`:'<p class="empty-note">刚学完新课时，词块会在明天（+1 天）自动进入今日复盘队列。</p>'}
        <button class="btn-secondary" type="button" data-start-review="all">手动加练全部词块</button>
      `:`
        <h2 class="card-title">暂无复盘词块</h2>
        <p class="empty-note">先完成一集新课，本课教学点会自动按 1/3/7/14 天节奏加入明日复盘队列。</p>
      `}

    </div>

    <div class="section-label">我的学习概览</div>
    <div class="card">
      <div class="list-row">
        <div>
          <div class="list-row-title">累计进度</div>
          <div class="list-row-desc">已完成 ${E} 集课 · 框架库共 ${e.frameworks.length} 条 · 词块 ${e.chunks.length} 条</div>
        </div>
        <span class="badge badge-accent">单人模式</span>
      </div>
      <div class="list-row">
        <div>
          <div class="list-row-title">学习天数</div>
          <div class="list-row-desc">共学习 ${e.studyDates.length} 天 · 连续 ${h} 天</div>
        </div>
        <span class="badge">本地存储</span>
      </div>
    </div>
  `,(N=s.querySelector("[data-open-lesson]"))==null||N.addEventListener("click",T=>{const A=T.currentTarget.dataset.openLesson;A&&t(A)}),s.querySelectorAll("[data-start-review]").forEach(T=>{T.addEventListener("click",()=>{a(T.dataset.startReview==="all")})}),s}const xt=[{id:"today",label:"今日",iconSvg:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>'},{id:"courses",label:"课程",iconSvg:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M10 9l5 2-5 2V9z"/></svg>'},{id:"frameworks",label:"框架库",iconSvg:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h10M4 18h14"/></svg>'},{id:"mine",label:"我的",iconSvg:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>'}];let D=Re(Ue(),He,Ne);he(D.customLessons);let re="today",se=Ke(),oe=null;const pe=document.getElementById("app");function _e(e){oe=null,se=e,ne(e),J()}function Lt(e){se=null,ne(null),oe={extraAll:e},J()}function _t(e){D=tt(D,e),he(D.customLessons),J()}function Et(e){D=st(D,e),he(D.customLessons),J()}function At(e){D=Ye(D,e)}function It(e,t,a){D=Xe(D,e,t,a),J()}function Ct(e){D=et(D,e),J()}function Tt(e){D={...D,settings:e},U(D),J()}function qt(e){D=Re(e,He,Ne),he(D.customLessons),J()}function Mt(){const e=document.createElement("nav");return e.className="bottom-nav",e.setAttribute("aria-label","主导航"),e.innerHTML=xt.map(t=>`
      <button
        type="button"
        class="nav-item ${t.id===re?"is-active":""}"
        data-tab-id="${t.id}"
      >
        <span class="nav-icon">${t.iconSvg}</span>
        <span>${t.label}</span>
      </button>
    `).join(""),e.querySelectorAll("[data-tab-id]").forEach(t=>{t.addEventListener("click",()=>{const a=t.dataset.tabId;a&&a!==re&&(re=a,J())})}),e}function J(){if(!pe)return;const e=document.createElement("div");if(e.className="app-shell",se){const a=We(se);if(a){e.appendChild(ut(a,D,At,(s,n)=>{D=Qe(D,a,s,n),se=null,ne(null),re="today",J()},()=>{se=null,ne(null),J()})),pe.replaceChildren(e);return}se=null,ne(null)}if(oe){e.appendChild($t(D,oe.extraAll,a=>{D=a},()=>{oe=null,re="today",J()})),pe.replaceChildren(e);return}let t;switch(re){case"today":t=St(D,_e,Lt);break;case"courses":t=at(D,_e,_t,Et);break;case"frameworks":t=it(D,It,Ct);break;case"mine":t=wt(D,Tt,qt);break}e.appendChild(t),e.appendChild(Mt()),pe.replaceChildren(e)}J();
