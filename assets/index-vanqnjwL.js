(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))s(t);new MutationObserver(t=>{for(const i of t)if(i.type==="childList")for(const c of i.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&s(c)}).observe(document,{childList:!0,subtree:!0});function r(t){const i={};return t.integrity&&(i.integrity=t.integrity),t.referrerPolicy&&(i.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?i.credentials="include":t.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(t){if(t.ep)return;t.ep=!0;const i=r(t);fetch(t.href,i)}})();const ee=2,me="内置场景包";function n(e,a,r,s,t,i,c){return{expr:e,sceneTag:a,source:me,register:r,slots:s,zh:t,words:i,altExpr:c==null?void 0:c.expr,altZh:c==null?void 0:c.zh}}const F=[n("Mind if I join you?","搭讪开场","友好","join 可换 sit here / take this seat｜青旅、吧台的万能开场","不介意我跟你一起坐吗？","mind if... = 你介意……吗（礼貌发问句式）；join = 加入、凑过来"),n("Is this seat taken?","搭讪开场","友好","seat 可换 spot / table｜先问空位，再顺势坐下聊","这个位子有人吗？","taken = 已被占用的；seat = 座位"),n("I love your ___. Where did you get it?","搭讪开场","友好","___ 填 outfit / jacket / tattoo / camera｜先夸再问来源，对方很难不接话","我超喜欢你的 ___。在哪儿买的？","outfit = 一身穿搭；get it = 买到、搞到"),n("Are you traveling or do you live here?","搭讪开场","友好","traveling 可换 backpacking / here on holiday｜一句分清游客还是本地人","你是来旅游的，还是就住在这儿？","traveling = 在旅行中；live here = 本地居民"),n("How long have you been in ___?","搭讪开场","友好","___ 填城市名｜后接求推荐，话题自动展开","你在 ___ 待多久了？","how long have you been... = 到现在持续了多久（现在完成时）"),n("First time here?","搭讪开场","中性","极简开场｜对方答 yes 聊初印象，答 no 请他当向导","第一次来这儿吗？","first time = 第一次；here 指当前这个地方"),n("Can I get a ___, please?","点餐点酒","友好","___ 填菜品/饮品名｜比 I want 礼貌十倍的点单句式","可以给我来一份 ___ 吗？","can I get... = 我能要……吗（点单最常用说法）"),n("I'll have the ___.","点餐点酒","中性","___ 填菜名｜决定好之后的利落点单","我要这个 ___。","I'll have... = 我就点……（have 在这里是「吃/要」）"),n("What do you recommend?","点餐点酒","友好","后接 anything local? 更地道｜看不懂菜单时的救命句","你有什么推荐的吗？","recommend = 推荐；local = 本地特色的"),n("Can I have it less spicy?","点餐点酒","中性","less spicy 可换 no peanuts / extra cheese｜提口味调整的万能句","可以做得没那么辣吗？","spicy = 辣的；less = 少一点、程度低一些"),n("Could we split the bill?","点餐点酒","中性","split 可换 go Dutch｜想单独结账说 separate checks","我们可以分开结账吗？","split the bill = 分摊账单；go Dutch = 各付各的（AA）"),n("Can I get this to go?","点餐点酒","中性","英式可说 takeaway｜吃不完打包别浪费","这个可以打包带走吗？","to go = 带走、外带（与 for here 店里吃相对）"),n("Excuse me, how do I get to ___?","问路与交通","友好","___ 填地点｜问路标准开场，先 Excuse me 再开口","打扰一下，请问去 ___ 怎么走？","excuse me = 打扰一下（开口搭话用）；get to = 到达"),n("Is it within walking distance?","问路与交通","中性","回答常用 about a 10-minute walk｜判断要不要打车就靠这句","走路能到吗？","within walking distance = 在步行可达的范围内"),n("Which platform does the ___ train leave from?","问路与交通","中性","___ 填目的地｜美式站台也可说 track","去 ___ 的火车从哪个站台发车？","platform = 站台；leave from = 从……出发"),n("Does this bus go to ___?","问路与交通","中性","___ 填站名/地标｜上车前跟司机确认，省得坐反","这辆公交去 ___ 吗？","go to = 开往、通向"),n("Could you drop me off at ___?","问路与交通","中性","___ 填地址/酒店名｜出租车、网约车上的口头确认","可以把我送到 ___ 吗？","drop off = 把人/东西放下、送到"),n("I'm lost. Could you point me in the right direction?","问路与交通","友好","亮出手机地图说这句，对方秒懂","我迷路了。你能给我指个方向吗？","lost = 迷路的；point...in the right direction = 给……指对方向"),n("I have a reservation under the name ___.","住宿办理","中性","___ 填订房姓名｜入住第一句，护照订单一起递过去","我有预订，名字是 ___。","reservation = 预订；under the name = 以……的名字（登记在谁名下）"),n("Is breakfast included?","住宿办理","中性","included 可问 Wi-Fi / towels / lockers｜青旅必问清单句","含早餐吗？","included = 包含在内的、免费提供的"),n("What time is check-out?","住宿办理","中性","后接 Can I get a late check-out? 问延迟退房","几点退房？","check-out = 退房；late check-out = 延迟退房"),n("Can I leave my bag here after check-out?","住宿办理","友好","bag 可换 luggage / backpack｜退房后寄存行李赶晚班车全靠它","退房后我能把包寄存在这儿吗？","leave = 留下、存放；luggage = 行李（总称）"),n("The ___ in my room isn't working.","住宿办理","中性","___ 填 shower / AC / hot water / lock｜报修时平静陈述即可","我房间的 ___ 坏了。","isn't working = 不工作了、坏了；AC = 空调"),n("Is there a quieter room available?","住宿办理","友好","quieter 可换 a room away from the street｜嫌吵换房，别硬扛","有更安静一点的房间吗？","available = 有空的、可用的；quieter = 更安静的"),n("How much is this?","砍价与购物","中性","指着东西问价｜问完别急着接话，等对方报价","这个多少钱？","how much = 多少钱（问价格的固定说法）"),n("That's a bit more than I expected.","砍价与购物","中性","委婉版「太贵了」｜给对方一个降价的台阶","这比我预想的要贵一点。","a bit = 一点点；expect = 预期、以为"),n("Can you do a better price?","砍价与购物","中性","语气轻松别凶｜砍价的核心句","能便宜点吗？","do a better price = 给个更好的价（do 在这里是「给、开」）"),n("If I take two, can you knock a bit off?","砍价与购物","中性","买两件打包砍价，成功率最高的说法","我买两个的话，能便宜一点吗？","knock off = 减掉（价格）；take = 买下"),n("I'm just looking, thanks.","砍价与购物","友好","逛店防推销护身符｜店员贴上来时微笑说这句","我先随便看看，谢谢。","just looking = 只是逛逛、还没打算买"),n("Do you take cards?","砍价与购物","中性","cards 可换 Alipay / cash｜付款前确认，免得白挑","可以刷卡吗？","take = 接受（某种付款方式）；cards = 银行卡"),n("Could you help me with this?","求助与应急","友好","万能求助开场｜后面接具体需求，别只喊 help me","你能帮我一下吗？","help...with... = 在……上帮一把"),n("I need a doctor. Is there a hospital nearby?","求助与应急","中性","nearby 可换 pharmacy（药房）｜身体不适时直接说重点","我需要看医生。附近有医院吗？","nearby = 在附近；pharmacy = 药房"),n("I've lost my ___.","求助与应急","中性","___ 填 passport / phone / wallet｜丢东西求助、报案第一句","我把我的 ___ 弄丢了。","lost = 丢失（lose 的过去分词）；I've lost = 我已经丢了（强调结果）"),n("Can you call ___ for me?","求助与应急","友好","___ 填 the police / an ambulance / my hotel｜自己打不了电话时求人代打","你能帮我打个电话给 ___ 吗？","call = 打电话；ambulance = 救护车；for me = 替我"),n("Is there anyone here who speaks Chinese?","求助与应急","中性","沟通彻底卡死时的救命句｜机场、医院、警局都适用","这里有人会说中文吗？","anyone = 任何人；speak Chinese = 说中文"),n("It's an emergency.","求助与应急","中性","一句话升级优先级｜排队、拦人、求助时先亮这句","这是紧急情况。","emergency = 紧急情况、突发事件")];F.push(n("No thanks, I'm good.","拒绝与边界","友好","拒绝推销/劝酒的万能句｜微笑说完就走，别解释","不用了，谢谢，我这样挺好。","I'm good = 我不用了、我够了（拒绝时的地道说法）",{expr:"Nah, I'm good.",zh:"不了不了，我够了。"}),n("I'll pass on that.","拒绝与边界","中性","拒绝邀约、加菜、续杯都适用｜语气平淡即可","这个我就不参与了。","pass on = 放弃、跳过（这次机会）",{expr:"I'll sit this one out.",zh:"这局我就不掺和了，你们玩。"}),n("I'd rather not, if that's okay.","拒绝与边界","友好","语气最软的拒绝｜对方给台阶时顺势下","我还是不去了吧，如果你不介意的话。","would rather = 宁愿、更想；I'd rather not = 我宁愿不",{expr:"Count me out, okay?",zh:"别算我，行不？"}),n("Please don't. I mean it.","拒绝与边界","中性","对方越界时收起笑容说这句｜I mean it 是加重语气","请别这样。我是认真的。","I mean it = 我说真的、我没开玩笑",{expr:"Dude, stop. Seriously.",zh:"哥们儿，停一下。真别闹了。"}),n("I'm not comfortable with that.","拒绝与边界","中性","万能边界句｜拍照、拼车、换钱等任何让你不舒服的事","这样做我不太舒服。","comfortable = 自在的、安心的；not comfortable with = 对……感到不自在",{expr:"Yeah... I'm not really feeling that.",zh:"嗯……这个我真不太想。"}),n("Let me think about it and get back to you.","拒绝与边界","中性","拖延式拒绝｜不当场答应推销、邀约，留个后路","让我想想，回头再答复你。","get back to you = 之后再联系你、给你答复",{expr:"Let me sleep on it.",zh:"让我睡一觉，明天再说。"}),n("This is taking forever.","吐槽与抱怨","中性","排队、等车、办手续｜forever 是夸张说法","这也太久了吧。","take forever = 花上老半天、像永远没完（夸张）",{expr:"We've been here forever, I swear.",zh:"我发誓我们已经在这儿耗了一个世纪了。"}),n("What a rip-off.","吐槽与抱怨","中性","被坑后的经典一句｜别当面冲店家喊","真是宰人啊。","rip-off = 宰客、漫天要价的东西",{expr:"Total rip-off, man.",zh:"纯纯宰客，兄弟。"}),n("You've got to be kidding me.","吐槽与抱怨","中性","遇到离谱事的第一反应｜语调决定是玩笑还是真怒","你不是在逗我吧？","kid = 开玩笑；you've got to be kidding = 你一定在开玩笑",{expr:"No way. You're joking.",zh:"不可能吧。你逗我呢。"}),n("The Wi-Fi here is a joke.","吐槽与抱怨","中性","a joke 可替换 traffic / weather / service","这儿的 Wi-Fi 烂得像个笑话。","a joke = 烂到可笑的东西（贬义俚语用法）",{expr:"This Wi-Fi is trash.",zh:"这网就是个垃圾。"}),n("I'm so over this.","吐槽与抱怨","中性","对烂天气、烂行程都能用｜带点翻篇的洒脱","我真是受够这个了。","be over something = 受够了、已经翻篇了",{expr:"I'm done. So done.",zh:"我够了。真的够够的了。"}),n("That was a total waste of time.","吐槽与抱怨","中性","waste of time/money 成对出现｜踩雷后的总结陈词","那完全是浪费时间。","waste of time = 浪费时间；total = 彻头彻尾的",{expr:"Well, that was pointless.",zh:"行吧，纯属白忙活。"}),n("I'm sorry to hear that.","安慰与共情","友好","听对方倒霉事的第一句回应｜别抢话，先接住","听到这个我很难过。","sorry to hear = 听到……感到遗憾（固定安慰句式）",{expr:"Aw man, that sucks.",zh:"唉兄弟，这也太惨了。"}),n("That sounds rough.","安慰与共情","友好","共情神句｜接在任何抱怨后面都对","听起来真不容易。","rough = 艰难的、难熬的；sounds = 听起来",{expr:"Oof, rough day, huh?",zh:"嘶，今天够呛吧？"}),n("Don't beat yourself up about it.","安慰与共情","友好","安慰搞砸事情的朋友｜别自责的固定说法","别为这事太自责了。","beat yourself up = 狠狠自责（字面是「揍自己」）",{expr:"Hey, don't be so hard on yourself.",zh:"哎，别对自己这么狠。"}),n("It happens to the best of us.","安慰与共情","友好","把丢脸事正常化｜对方立刻松一口气","这种事谁都会遇上，再厉害的人也一样。","the best of us = 我们当中最厉害的人",{expr:"Happens to everyone, trust me.",zh:"谁都这样，相信我。"}),n("I'm here if you need anything.","安慰与共情","友好","收尾式支持｜不用给方案，给陪伴感就够了","你需要什么随时找我，我在。","I'm here = 我在（这儿陪着你）；if you need anything = 有任何需要",{expr:"You know where to find me.",zh:"你知道去哪儿能找到我。"}),n("You did your best. That counts.","安慰与共情","友好","努力没结果时最想听的话","你已经尽力了。这就够了。","count = 算数、要紧（that counts = 这已经很有意义了）",{expr:"You gave it your all. That's what matters.",zh:"你拼尽全力了。这才是最重要的。"}),n("You look great in that.","夸人与被夸","友好","that 可换 this color / that jacket｜夸穿搭最稳的一句","你穿这个真好看。","look great = 看起来状态超棒；in that = 穿着那件（衣服）",{expr:"Okay, that fit is fire.",zh:"可以啊，这身穿搭绝了。"}),n("That's a great shot! Can I see more?","夸人与被夸","友好","街头摄影搭讪神器｜夸完顺势聊起来","这张拍得真好！能再看看其他的吗？","shot = 一张照片（拍摄成果）；great shot = 好片",{expr:"Dude, this shot is insane. Show me more!",zh:"兄弟这张绝了。再给我看看别的！"}),n("You have a good eye.","夸人与被夸","友好","夸摄影师、会穿搭的人｜眼光好的固定说法","你眼光真好。","a good eye = 好眼光、会挑会看（固定搭配）",{expr:"Your taste is elite, honestly.",zh:"说真的，你的品味是顶级的。"}),n("Thanks, that made my day.","夸人与被夸","友好","被夸后的高级回应｜比单纯 thank you 多一层真诚","谢谢，你这话让我一整天都开心了。","make my day = 让我这一天都变得美好",{expr:"Stop it, you're making me blush.",zh:"哎呀别夸了，我都不好意思了。"}),n("I appreciate it, really.","夸人与被夸","友好","appreciate 比 thank you 重一档｜受人帮助、被真心夸时用","真的很感谢。","appreciate = 感激、领情（比 thanks 更郑重）",{expr:"For real, appreciate you.",zh:"真的，太感谢你了。"}),n("You're too kind.","夸人与被夸","友好","谦虚接夸的经典句｜带点俏皮，不显得假","你人太好了（太会说话了）。","too kind = 好得过分了（客气的夸法）",{expr:"You're just saying that.",zh:"你就哄我开心吧。"}),n("Sorry, my bad.","道歉与解释","中性","小过失的轻量道歉｜朋友间最常用","抱歉，我的错。","my bad = 我的锅、怪我（口语固定说法）",{expr:"Oops, my bad, my bad.",zh:"哎呀我的锅我的锅。"}),n("I didn't mean to ___.","道歉与解释","友好","___ 填 offend you / keep you waiting｜解释无意冒犯","我不是故意 ___ 的。","mean to = 本意是、故意；didn't mean to = 不是有意的",{expr:"No offense, I swear I didn't mean it like that.",zh:"别往心里去，我发誓我不是那个意思。"}),n("Sorry for the mix-up.","道歉与解释","中性","订单、时间、地点出错时用","抱歉，搞混了。","mix-up = 混淆、弄错（名词）",{expr:"My wires got crossed, sorry.",zh:"是我这边搞岔了，抱歉。"}),n("Something came up, so I might be late.","道歉与解释","中性","迟到/改期的万能解释｜不用交代细节","临时有点事，我可能要迟到了。","something came up = 突然有事冒出来；might = 可能",{expr:"Stuff came up — running a bit late, sorry!",zh:"临时有点破事——要晚一点，抱歉！"}),n("Let me make it up to you.","道歉与解释","友好","道歉后接这句，诚意拉满","让我补偿你一下吧。","make it up to someone = 弥补、补偿某人",{expr:"I owe you one. Big time.",zh:"我欠你一个大人情。真的。"}),n("No worries at all.","道歉与解释","友好","别人向你道歉时回这句｜比 it's ok 更随和","完全没事，别放在心上。","no worries = 别担心、没关系（澳式口语传遍全球）",{expr:"All good, don't sweat it.",zh:"没事儿，别纠结了。"}),n("Can you believe this weather?","闲聊天气话题","友好","万能闲聊开场｜好坏天气都能接，排队等车时破冰","这天气你敢信？","can you believe... = 你敢相信……吗（感叹式开场）",{expr:"This weather is actually insane.",zh:"这天气真的离谱。"}),n("It's freezing today.","闲聊天气话题","中性","热版 It's boiling / scorching｜夸张说冷热很日常","今天冻死了。","freezing = 冻僵的、极冷的（夸张说法）",{expr:"I'm literally freezing out here.",zh:"我真的要冻死在外面了。"}),n("Looks like it might rain later.","闲聊天气话题","中性","预测天气、行程变动的常用起手","看起来待会儿可能要下雨。","looks like = 看起来好像；might = 有可能",{expr:"Sky's looking sketchy, might pour later.",zh:"这天看着不太妙，待会儿可能要下大雨。"}),n("Perfect day for ___, isn't it?","闲聊天气话题","友好","___ 填 hiking / a walk / photos｜把天气聊到共同活动上","今天太适合 ___ 了，不是吗？","isn't it = 不是吗（反问求共鸣）；perfect day for = 做某事的完美天气",{expr:"Weather's perfect today, we HAVE to go out.",zh:"今天天气绝了，必须出门。"}),n("This heat is killing me.","闲聊天气话题","中性","同理 cold / humidity｜旅途闲聊高频吐槽","这热得要我命了。","killing me = 要我命了（夸张）；heat = 热气、高温",{expr:"I'm melting. Actually melting.",zh:"我要热化了。真的在融化。"}),n("At least it's not raining.","闲聊天气话题","友好","苦中作乐式收尾｜英国人最爱这么说","至少没下雨嘛。","at least = 至少、好歹（往好处想的固定开场）",{expr:"Could be worse, I guess.",zh:"还行吧，总能更糟。"}),n("I'm from China, but I'm based in ___ now.","自我介绍与讲经历","中性","___ 填城市｜旅居者的标准说法，比 I live in 更灵活","我来自中国，不过现在常驻 ___。","be based in = 常驻在、以……为基地",{expr:"I'm from China, just kinda living in ___ at the moment.",zh:"我中国来的，目前暂时住在 ___。"}),n("I'm traveling for a few months.","自我介绍与讲经历","中性","后接 before I figure out what's next 更有故事感","我出来旅行几个月。","for a few months = 持续几个月（时间段）",{expr:"I'm just bouncing around for a few months, honestly.",zh:"说实话，我就是出来晃悠几个月。"}),n("I used to ___, now I ___.","自我介绍与讲经历","中性","讲职业转变的黄金句式｜used to 后接动词原形","我以前 ___，现在 ___。","used to = 过去常常（现在不了）；now = 现在（转折对比）",{expr:"Used to do ___, ditched that, now I'm all about ___.",zh:"以前干 ___，辞了，现在全心搞 ___。"}),n("I'm kind of between jobs right now.","自我介绍与讲经历","中性","between jobs 是待业的体面说法｜kind of 软化语气","我现在算是待业状态吧。","between jobs = 两份工作之间的空档（待业）；kind of = 有点、算是",{expr:"Currently unemployed and vibing, honestly.",zh:"目前失业中，主打一个随缘。"}),n("This is my first time traveling solo.","自我介绍与讲经历","友好","说完常引来鼓励和经验分享","这是我第一次一个人旅行。","solo = 独自一人地；first time = 第一次",{expr:"First solo trip ever. Kinda nervous, kinda hyped.",zh:"人生第一次独自旅行。有点慌，又有点兴奋。"}),n("I'm doing this trip on a budget.","自我介绍与讲经历","中性","解释为什么住青旅、坐夜车，一点不丢人","我这趟是穷游，预算有限。","on a budget = 控制着预算、省着花",{expr:"Trying to keep this trip as cheap as possible, not gonna lie.",zh:"不瞒你说，这趟我想能省则省。"}),n("It was great meeting you.","告别与留联系方式","友好","告别开场句｜比 bye 有温度，后接留联系方式","认识你很开心。","great meeting you = 很高兴认识你（初次见面告别固定句）",{expr:"So glad I ran into you.",zh:"真庆幸今天碰到你了。"}),n("Are you on Instagram?","告别与留联系方式","友好","旅行社交换联系方式首选｜比问微信对老外自然","你玩 Instagram 吗？","be on = 在用（某个平台）",{expr:"Drop me your Insta?",zh:"把你 Ins 发我呗？"}),n("Let's stay in touch.","告别与留联系方式","友好","交换完账号后的标准收尾","咱们保持联系。","stay in touch = 保持联系（固定搭配）",{expr:"Don't be a stranger, yeah?",zh:"别失联啊，行不？"}),n("If you ever come to ___, hit me up.","告别与留联系方式","友好","___ 填你的城市｜潇洒的邀请式告别","你要是来 ___，随时找我。","hit me up = 联系我、喊我（口语高频）",{expr:"If you're ever in ___, you know who to call.",zh:"你要是来 ___，知道该找谁吧。"}),n("Safe travels!","告别与留联系方式","友好","对旅行者最对味的祝福｜胜过 goodbye","一路平安！","safe travels = 旅途平安（travels 指旅程，固定祝福语）",{expr:"Safe travels, don't die out there.",zh:"一路平安，别在外面浪过头啊。"}),n("Hope our paths cross again.","告别与留联系方式","友好","文艺版告别｜青旅分别时说很戳人","希望我们还能再相遇。","paths cross = 人生轨迹交汇、再次相遇",{expr:"See you somewhere down the road.",zh:"江湖再见啦。"}));const te="sample-restaurant",ae="Family Guy",se="餐车点餐：点单与牛排熟度",ne=["点餐点酒"],re=[{id:"scene-1-order",title:"餐车点餐",start:0,end:32,lines:[{speaker:"Peter",en:"Hey there! What can I get you?",zh:"嘿，你好！想点点什么？",marks:[{text:"Hey",type:"key"},{text:"can I",type:"liaison"},{text:"get you",type:"liaison-result",note:"getcha"}]},{speaker:"Customer",en:"I'd like a steak sandwich, medium rare please.",zh:"我要一份牛排三明治，麻烦三分熟。",marks:[{text:"a",type:"weak"},{text:"steak",type:"key"},{text:"medium rare",type:"key"}]},{speaker:"Peter",en:"Got it, one steak sandwich, medium rare, coming up!",zh:"收到，一份三分熟牛排三明治，马上就好！",marks:[{text:"Got it",type:"liaison-result",note:"godit"},{text:"coming up",type:"key"}]},{speaker:"Customer",en:"And could you throw in some fries?",zh:"能顺便加点薯条吗？",marks:[{text:"And",type:"elide",note:"d 音略读"},{text:"throw in",type:"liaison"},{text:"some",type:"weak"}]}],points:[{type:"词块",head:"What can I get you?",body:`美式餐厅、酒吧、餐车点单最高频的开场招呼，比教科书上的 May I take your order? 更口语自然。
连读提示：get you 在快速口语中常同化连读为 /ˈɡetʃə/（近似 getcha）。`,example:"Welcome in! What can I get you started with tonight?",sceneTag:"点餐点酒",register:"友好",slots:"What can I get [you / you guys] [started with]?",promptZh:"你在国外青旅帮大家去吧台点饮料，或模拟友善的餐车老板热情招呼客人点单。",fillBlank:{sentence:"Hey there! ______ you?",answer:"What can I get",hintZh:"嘿，你好！想点点什么？（餐车/吧台点餐开场）"}},{type:"文化梗",head:"Medium rare",body:`牛排熟度五档：Rare（一分熟，近生）→ Medium rare（三分熟，外焦里嫩红芯）→ Medium（五分熟）→ Medium well（七分熟）→ Well done（全熟）。
注意：不少中文机翻字幕会把 medium rare 错译成五分熟，点单时别记混。`,example:"I'll have the ribeye, medium rare, with mashed potatoes.",sceneTag:"点餐点酒",register:"中性",slots:"I'd like [菜品], [rare / medium rare / medium / well done] please.",promptZh:"你在美国小酒馆点牛排或牛肉汉堡，跟服务员说明要三分熟。",fillBlank:{sentence:"I'd like a steak sandwich, ______ please.",answer:"medium rare",hintZh:"我要一份牛排三明治，麻烦三分熟。"}}]},{id:"scene-2-pickup",title:"出餐与靠边停车",start:33,end:68,lines:[{speaker:"Peter",en:"Sure thing, just pull over by the curb for a sec.",zh:"没问题，麻烦先往路边停靠一下。",marks:[{text:"just",type:"elide",note:"t 音略读"},{text:"pull over",type:"key"},{text:"for a",type:"weak"}]},{speaker:"Customer",en:"No problem, I don't want to hold up the line.",zh:"没关系，我不想耽误后面排队的人。",marks:[{text:"want to",type:"liaison-result",note:"wanna"},{text:"hold up",type:"liaison"},{text:"the",type:"weak"}]},{speaker:"Peter",en:"Order's ready! Watch out, the plate's kinda hot.",zh:"餐好啦！小心点，盘子有点烫。",marks:[{text:"Watch out",type:"liaison"},{text:"kinda",type:"key"},{text:"hot",type:"key"}]},{speaker:"Customer",en:"Awesome, smells incredible. Keep the change!",zh:"太棒了，闻起来绝了。不用找零了！",marks:[{text:"Awesome",type:"key"},{text:"Keep the",type:"elide",note:"p 爆破略读"},{text:"change",type:"key"}]}],points:[{type:"词块",head:"Coming up",body:`服务员、厨师或咖啡师接单时的标准回应，意思是「马上来 / 这就准备」。
不仅用于上菜，也可以表示某件事即将发生（如 Next episode coming up）。`,example:"Two iced lattes? Coming right up!",sceneTag:"点餐点酒",register:"友好",slots:"[订单内容], coming [right] up!",fillBlank:{sentence:"One steak sandwich, ______!",answer:"coming up",hintZh:"一份牛排三明治，马上就好！"}},{type:"词块",head:"pull over",body:"把车靠边停下。在得来速（Drive-thru）或路边餐车取餐时，如果现做餐品要等一会儿，店员常让你往前开并 pull over 等出餐；自驾旅行遇警察或临时找路也必用。",example:"Could you pull over by the corner? I'll grab the takeout.",sceneTag:"点餐点酒",register:"中性",slots:"Pull over [by the curb / over there / for a sec].",promptZh:"朋友开车带你去海边，路边景色很好你想下车拍照，请他靠边停一下。",fillBlank:{sentence:"Just ______ by the curb for a sec.",answer:"pull over",hintZh:"先往路边停靠一下。"}}]}],ye={id:te,show:ae,title:se,frameworkTags:ne,scenes:re},ge=Object.freeze(Object.defineProperty({__proto__:null,default:ye,frameworkTags:ne,id:te,scenes:re,show:ae,title:se},Symbol.toStringTag,{value:"Module"})),be=Object.assign({"./lessons/sample-restaurant.json":ge});Object.entries(be).sort(([e],[a])=>e.localeCompare(a)).map(([,e])=>e.default);const oe="drama_english_companion_v1",ve="drama_english_active_lesson_v1";function T(){return{version:1,progress:{},chunks:[],frameworks:[],sentences:[],studyDates:[],dailyFrameworkAdds:{},reviewSummary:null,customLessons:[],seededBuiltinV:0,settings:{dailyLessonGoal:1,reviewReminderEnabled:!0}}}function fe(){var e,a;try{const r=window.localStorage.getItem(oe);if(!r)return T();const s=JSON.parse(r),t=T();return{version:1,progress:s.progress??t.progress,chunks:Array.isArray(s.chunks)?s.chunks:t.chunks,frameworks:Array.isArray(s.frameworks)?s.frameworks:t.frameworks,sentences:Array.isArray(s.sentences)?s.sentences:t.sentences,studyDates:Array.isArray(s.studyDates)?s.studyDates:t.studyDates,dailyFrameworkAdds:s.dailyFrameworkAdds??t.dailyFrameworkAdds,reviewSummary:s.reviewSummary??null,customLessons:Array.isArray(s.customLessons)?s.customLessons:[],seededBuiltinV:typeof s.seededBuiltinV=="number"?s.seededBuiltinV:0,settings:{dailyLessonGoal:((e=s.settings)==null?void 0:e.dailyLessonGoal)??t.settings.dailyLessonGoal,reviewReminderEnabled:((a=s.settings)==null?void 0:a.reviewReminderEnabled)??t.settings.reviewReminderEnabled}}}catch{return T()}}function R(e){window.localStorage.setItem(oe,JSON.stringify(e))}function we(e){try{e||window.localStorage.removeItem(ve)}catch{}}function $(){const e=new Date,a=e.getFullYear(),r=String(e.getMonth()+1).padStart(2,"0"),s=String(e.getDate()).padStart(2,"0");return`${a}-${r}-${s}`}function D(e,a){const[r,s,t]=e.split("-").map(Number),i=new Date(r,(s||1)-1,t||1);i.setDate(i.getDate()+a);const c=i.getFullYear(),d=String(i.getMonth()+1).padStart(2,"0"),m=String(i.getDate()).padStart(2,"0");return`${c}-${d}-${m}`}function ie(e,a){return e.includes(a)?e:[...e,a].sort()}function le(e,a,r){var m;if(e.seededBuiltinV>=r)return e;const s=(m=a[0])==null?void 0:m.source,t=new Map;for(const p of e.frameworks)p.source===s&&p.mySentence&&t.set(p.expr,p.mySentence);const i=e.frameworks.filter(p=>p.source!==s),c=a.map(p=>{const y=t.get(p.expr);return y?{...p,mySentence:y}:p}),d={...e,frameworks:[...i,...c],seededBuiltinV:r};return R(d),d}const N=["搭讪开场","点餐点酒","问路与交通","住宿办理","砍价与购物","拒绝与边界","吐槽与抱怨","安慰与共情","夸人与被夸","道歉与解释","求助与应急","闲聊天气话题","自我介绍与讲经历","告别与留联系方式"];function l(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function E(e,a=1){try{const r=window.speechSynthesis;if(!r)return;r.cancel();const s=new SpeechSynthesisUtterance(e);s.lang="en-US",s.rate=a;const t=r.getVoices(),i=t.find(c=>c.lang==="en-US")??t.find(c=>c.lang.startsWith("en"));i&&(s.voice=i),r.speak(s)}catch{}}function ke(e){return e==="友好"?"badge badge-friendly":e==="粗俗"?"badge badge-vulgar":"badge"}function _e(e){const a=document.createElement("section");a.className="page-content";let r=!1,s="全部";const t=new Set(N),i=()=>{var w;const c=e.frameworks,d=c.filter(o=>!(s!=="全部"&&o.sceneTag!==s)),p=Array.from(new Set([...N,...d.map(o=>o.sceneTag)])).map(o=>({sceneTag:o,items:d.filter(h=>h.sceneTag===o)})).filter(o=>o.items.length>0),y=["全部",...N].map(o=>`
        <button
          type="button"
          class="chip-btn ${s===o?"is-active":""}"
          data-filter-scene="${l(o)}"
        >${l(o)}</button>
      `).join(""),v=(o,h)=>{const g=h.map(u=>`
            <div class="card">
              <div class="card-meta">
                <span class="${ke(u.register)}">语气：${l(u.register)}</span>
                <span class="badge">${l(u.source)}</span>
              </div>
              ${u.altExpr?'<p class="inline-hint" style="color:var(--accent);">🌍 跟陌生人这样说</p>':""}
              <div style="font-size:19px;font-weight:700;color:var(--text-primary);line-height:1.35;">
                ${l(u.expr)}
              </div>
              ${u.zh?`<p style="font-size:15px;color:var(--text-primary);margin-top:2px;">${l(u.zh)}</p>`:""}
              ${u.words?`<p class="inline-hint">重点词：${l(u.words)}</p>`:""}
              ${u.slots?`<p class="inline-hint">用法：${l(u.slots)}</p>`:""}
              <div class="btn-row">
                <button class="btn-secondary" type="button" data-speak="${l(u.expr)}" style="min-height:38px;">🔊 朗读</button>
                <button class="btn-secondary" type="button" data-speak-slow="${l(u.expr)}" style="min-height:38px;">🐢 慢速</button>
              </div>
              ${u.altExpr?`
              <div style="border-top:1px solid var(--border-subtle);padding-top:8px;margin-top:4px;">
                <p class="inline-hint" style="color:var(--accent);">😎 跟熟朋友这样说</p>
                <div style="font-size:17px;font-weight:700;color:var(--text-primary);line-height:1.35;">${l(u.altExpr)}</div>
                ${u.altZh?`<p style="font-size:14px;color:var(--text-primary);margin-top:2px;">${l(u.altZh)}</p>`:""}
                <div class="btn-row">
                  <button class="btn-secondary" type="button" data-speak="${l(u.altExpr)}" style="min-height:38px;">🔊 朗读</button>
                  <button class="btn-secondary" type="button" data-speak-slow="${l(u.altExpr)}" style="min-height:38px;">🐢 慢速</button>
                </div>
              </div>
              `:""}
              ${u.mySentence?`<p class="empty-note" style="border-top:1px solid var(--border-subtle);padding-top:6px;"><span style="color:var(--accent);">我的造句：</span>${l(u.mySentence)}</p>`:""}
            </div>
          `).join("");return`
        <div class="section-label">${l(o)}（${h.length}）</div>
        ${g}
      `},x=(o,h)=>{const g=t.has(o),u=g?h.map(b=>`
              <div class="outing-card">
                <div class="outing-expr">${l(b.expr)}</div>
                ${b.mySentence?`<div class="outing-sentence">${l(b.mySentence)}</div>`:""}
                <button class="btn-secondary" type="button" data-speak="${l(b.expr)}" style="min-height:34px;padding:2px 10px;font-size:12px;">🔊</button>
              </div>
            `).join(""):"";return`
        <button class="group-toggle" type="button" data-toggle-outing-scene="${l(o)}">
          <span>${l(o)}（${h.length}）</span>
          <span class="inline-hint">${g?"收起 ▲":"展开 ▼"}</span>
        </button>
        ${u}
      `},f=p.length>0?p.map(o=>r?x(o.sceneTag,o.items):v(o.sceneTag,o.items)).join(""):`
          <div class="card">
            <h2 class="card-title">暂无匹配的语料</h2>
            <p class="empty-note">当前筛选条件下暂无条目，可点「全部」查看。</p>
          </div>
        `;a.innerHTML=`
      <header class="page-header">
        <div>
          <h1 class="page-title">语料库</h1>
          <p class="page-subtitle">${r?"出门速刷：只看表达，点 🔊 听发音":`实用场景语料 ${c.length} 条 · 空闲时间看着学`}</p>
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

      ${r?"":`<div class="filter-scroll">${y}</div>`}

      ${f}
    `,(w=a.querySelector("[data-toggle-outing]"))==null||w.addEventListener("click",()=>{r=!r,i()}),a.querySelectorAll("[data-filter-scene]").forEach(o=>{o.addEventListener("click",()=>{s=o.dataset.filterScene??"全部",i()})}),a.querySelectorAll("[data-toggle-outing-scene]").forEach(o=>{o.addEventListener("click",()=>{const h=o.dataset.toggleOutingScene;h&&(t.has(h)?t.delete(h):t.add(h),i())})}),a.querySelectorAll("[data-speak]").forEach(o=>{o.addEventListener("click",()=>{const h=o.dataset.speak;h&&E(h,1)})}),a.querySelectorAll("[data-speak-slow]").forEach(o=>{o.addEventListener("click",()=>{const h=o.dataset.speakSlow;h&&E(h,.75)})})};return i(),a}const Q=[1,3,7,14,14];function H(e){const a=Math.min(Math.max(e,0),Q.length-1);return Q[a]}function ce(e,a=$()){return e.chunks.filter(r=>r.due<=a)}function xe(e,a,r=$()){if(a==="remember"){const s=Math.min(e.stage+1,4),t=H(s);return{...e,stage:s,due:D(r,t)}}if(a==="fuzzy"){const s=H(e.stage);return{...e,due:D(r,s)}}return{...e,stage:0,due:D(r,1)}}function Se(e,a,r,s,t=$()){const i=e.chunks.map(m=>m.pointHead===a&&m.lessonId===r?xe(m,s,t):m),c=e.reviewSummary&&e.reviewSummary.date===t?e.reviewSummary:{date:t,reviewedCount:0,rememberedCount:0,rewriteCompleted:!1},d={...e,chunks:i,studyDates:ie(e.studyDates,t),reviewSummary:{...c,reviewedCount:c.reviewedCount+1,rememberedCount:c.rememberedCount+(s==="remember"?1:0)}};return R(d),d}function $e(e,a,r,s,t=$()){const i=s.trim(),c=new Date().toISOString(),d={id:`rewrite::${t}::${a.lessonId}::${a.pointHead}`,lessonId:a.lessonId,pointHead:a.pointHead,promptZh:r,sentence:i,createdAt:c},m=e.sentences.filter(v=>v.id!==d.id),p=e.reviewSummary&&e.reviewSummary.date===t?e.reviewSummary:{date:t,reviewedCount:0,rememberedCount:0,rewriteCompleted:!1},y={...e,sentences:[d,...m],studyDates:ie(e.studyDates,t),reviewSummary:{...p,rewriteCompleted:!0}};return R(y),y}function Ie(e,a=$()){if(e.length===0)return 0;const r=new Set(e),s=D(a,-1);let t=r.has(a)?a:r.has(s)?s:null;if(!t)return 0;let i=0;for(;t&&r.has(t);)i+=1,t=D(t,-1);return i}function Ee(e,a=$()){return Object.values(e.progress).filter(r=>r.done&&r.finishedAt&&r.finishedAt.slice(0,10)===a).length}function Le(e){const a={kind:"drama-english-backup",version:2,exportedAt:new Date().toISOString(),progress:e.progress,chunks:e.chunks,frameworks:e.frameworks,sentences:e.sentences,studyDates:e.studyDates,dailyFrameworkAdds:e.dailyFrameworkAdds,reviewSummary:e.reviewSummary,customLessons:e.customLessons,seededBuiltinV:e.seededBuiltinV,settings:e.settings};return JSON.stringify(a,null,2)}function ze(e){if(!e||typeof e!="object")return!1;const a=e;return typeof a.progress=="object"&&a.progress!==null&&Array.isArray(a.chunks)&&Array.isArray(a.frameworks)&&Array.isArray(a.sentences)}function Ae(e,a){try{const r=JSON.parse(a);if(!ze(r))return{ok:!1,error:"文件格式不匹配：请导入本工具导出的备份 JSON。"};const s=r,t=T(),i={version:1,progress:s.progress??t.progress,chunks:s.chunks,frameworks:s.frameworks,sentences:s.sentences,studyDates:Array.isArray(s.studyDates)?s.studyDates:t.studyDates,dailyFrameworkAdds:s.dailyFrameworkAdds??t.dailyFrameworkAdds,reviewSummary:s.reviewSummary??null,customLessons:Array.isArray(s.customLessons)?s.customLessons:e.customLessons,seededBuiltinV:typeof s.seededBuiltinV=="number"?s.seededBuiltinV:e.seededBuiltinV,settings:s.settings?{dailyLessonGoal:s.settings.dailyLessonGoal??t.settings.dailyLessonGoal,reviewReminderEnabled:s.settings.reviewReminderEnabled??t.settings.reviewReminderEnabled}:e.settings};return R(i),{ok:!0,state:i,message:`已恢复备份（框架 ${i.frameworks.length} 条、词块 ${i.chunks.length} 条、导入课程 ${i.customLessons.length} 节）。`}}catch{return{ok:!1,error:"JSON 解析失败，请确认文件未损坏。"}}}function Ce(){const e=T();return we(null),R(e),e}function Te(e,a){const r=new Blob([a],{type:"application/json;charset=utf-8"}),s=URL.createObjectURL(r),t=document.createElement("a");t.href=s,t.download=e,document.body.appendChild(t),t.click(),t.remove(),window.setTimeout(()=>URL.revokeObjectURL(s),1e3)}function De(e,a,r,s){const t=document.createElement("section");t.className="page-content";let i=!1,c=null;const d=()=>{var w,o,h,g,u;const m=$(),p=ce(e,m),y=Ie(e.studyDates,m),v=e.reviewSummary&&e.reviewSummary.date===m?e.reviewSummary:null,x=N.map(b=>`
        <button type="button" class="chip-btn" data-flash-scene="${l(b)}">${l(b)}</button>
      `).join("");t.innerHTML=`
      <header class="page-header">
        <div>
          <h1 class="page-title">复盘</h1>
          <p class="page-subtitle">白天电脑上学新课，晚上在这里过一遍</p>
        </div>
        <span class="badge badge-accent">连续 ${y} 天</span>
      </header>

      <div class="section-label">今日复盘</div>
      <div class="card">
        ${p.length>0?`
          <div class="card-meta">
            <span class="badge badge-accent">待闪测 ${p.length} 条</span>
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
        <div class="filter-scroll" style="flex-wrap:wrap;">${x}</div>
      </div>

      <div class="section-label">数据</div>
      <div class="card">
        <div class="btn-row">
          <button class="btn-secondary" type="button" data-export>导出备份</button>
          <button class="btn-secondary" type="button" data-restore>恢复备份</button>
        </div>
        <p class="inline-hint">进度只存这台设备的浏览器。电脑学习台导出的备份可在这里恢复，词块会进入复盘队列。</p>
        ${c?`<p class="inline-feedback ${c.ok?"is-ok":"is-warn"}">${l(c.text)}</p>`:""}
        <input class="file-input-hidden" type="file" accept="application/json,.json" data-file-restore />
        <div style="padding-top:6px;border-top:1px solid var(--border-subtle);">
          ${i?`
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
    `,t.querySelectorAll("[data-start-review]").forEach(b=>{b.addEventListener("click",()=>{a(b.dataset.startReview==="all")})}),t.querySelectorAll("[data-flash-scene]").forEach(b=>{b.addEventListener("click",()=>{const z=b.dataset.flashScene;z&&r(z)})}),(w=t.querySelector("[data-export]"))==null||w.addEventListener("click",()=>{const b=Le(e);Te(`drama-english-backup-${m}.json`,b),c={ok:!0,text:"已生成并下载备份 JSON。"},d()});const f=t.querySelector("[data-file-restore]");(o=t.querySelector("[data-restore]"))==null||o.addEventListener("click",()=>{f==null||f.click()}),f==null||f.addEventListener("change",async()=>{var C;const b=(C=f.files)==null?void 0:C[0];if(!b)return;const z=await b.text(),S=Ae(e,z);S.ok?s(S.state):(c={ok:!1,text:S.error},d())}),(h=t.querySelector("[data-ask-clear]"))==null||h.addEventListener("click",()=>{i=!0,d()}),(g=t.querySelector("[data-cancel-clear]"))==null||g.addEventListener("click",()=>{i=!1,d()}),(u=t.querySelector("[data-do-clear]"))==null||u.addEventListener("click",()=>{i=!1,s(Ce())})};return d(),t}const X=["想象你在国外青旅交朋友或聚会闲聊，换个对象再说一遍","想象你在自由行途中遇到陌生人或店员，用这个表达自然开口","想象你正在给同行朋友发语音吐槽或分享经历"];function Me(e,a,r,s){let t=e;const i=$(),c=ce(t,i),d=c.length>0?[...c]:a?[...t.chunks]:[];let m=0,p=!1,y=d.length>0?"cards":t.chunks.length>0?"rewrite":"summary",v=0,x=0;const f=d.length>0?d:t.chunks,w=f.length>0?f[Math.floor(Math.random()*f.length)]:null,o=w?`${X[Math.floor(Math.random()*X.length)]}（原义：${w.hintZh}）`:"";let h="";const g=document.createElement("section");g.className="lesson-shell";const u=()=>{var W,V,G,Y,P,Z,U,J,K;const b=`
      <header class="lesson-topbar">
        <button class="icon-btn" type="button" data-exit-review>← 返回</button>
        <div class="lesson-topbar-title">
          <div class="lesson-topbar-show">间隔复盘</div>
          <div class="lesson-topbar-name">${y==="cards"?`闪测 ${m+1}/${d.length}`:y==="rewrite"?"造句重写":"今日小结"}</div>
        </div>
        <span class="badge badge-accent">${y==="cards"?`${m+1}/${d.length}`:y==="rewrite"?"收尾题":"完成"}</span>
      </header>
    `;if(y==="cards"){const k=d[m],_=t.frameworks.find(q=>q.expr===k.pointHead),pe=H(Math.min(k.stage+1,4)),he=H(k.stage);g.innerHTML=`
        ${b}
        <div class="flashcard">
          <div>
            <div class="card-meta">
              <span class="badge badge-accent">${l(k.sceneTag)}</span>
              <span class="badge">阶段 Lv.${k.stage}</span>
            </div>
            <div class="flashcard-zh" style="margin-top:14px;">${l(k.hintZh)}</div>
          </div>

          ${p?`
            <div style="border-top:1px solid var(--border-subtle);padding-top:14px;display:flex;flex-direction:column;gap:8px;">
              <div class="flashcard-en">${l(k.pointHead)}</div>
              <div class="btn-row">
                <button class="btn-secondary" type="button" data-speak-current style="min-height:38px;">🔊 朗读</button>
                <button class="btn-secondary" type="button" data-speak-current-slow style="min-height:38px;">🐢 慢速</button>
              </div>
              ${_!=null&&_.slots?`<p class="inline-hint">槽位：${l(_.slots)}</p>`:""}
              ${_!=null&&_.mySentence?`<p class="inline-hint">你的造句：${l(_.mySentence)}</p>`:""}
            </div>
          `:`
            <p class="inline-hint">先尝试自己开口说出这句英文，再点下方「看答案」。</p>
          `}
        </div>

        ${p?`
          <div class="rating-row">
            <button class="rate-btn is-forgot" type="button" data-rate="forgot">
              忘了
              <span>明天再来</span>
            </button>
            <button class="rate-btn" type="button" data-rate="fuzzy">
              模糊
              <span>+${he} 天不变</span>
            </button>
            <button class="rate-btn is-remember" type="button" data-rate="remember">
              记得
              <span>+${pe} 天</span>
            </button>
          </div>
        `:`
          <button class="btn-primary" type="button" data-reveal-card>看答案</button>
        `}
      `,(W=g.querySelector("[data-exit-review]"))==null||W.addEventListener("click",s),(V=g.querySelector("[data-speak-current]"))==null||V.addEventListener("click",()=>{E(k.pointHead,1)}),(G=g.querySelector("[data-speak-current-slow]"))==null||G.addEventListener("click",()=>{E(k.pointHead,.75)}),(Y=g.querySelector("[data-reveal-card]"))==null||Y.addEventListener("click",()=>{p=!0,u()}),g.querySelectorAll("[data-rate]").forEach(q=>{q.addEventListener("click",()=>{const B=q.dataset.rate;B&&(t=Se(t,k.pointHead,k.lessonId,B,i),r(t),v+=1,B==="remember"&&(x+=1),m<d.length-1?(m+=1,p=!1):y=w?"rewrite":"summary",u())})});return}if(y==="rewrite"&&w){g.innerHTML=`
        ${b}
        <div class="card">
          <div class="card-meta">
            <span class="badge badge-accent">复盘末尾 · 造句重写</span>
            <span class="badge">${l(w.sceneTag)}</span>
          </div>
          <h2 class="card-title">${l(w.pointHead)}</h2>
          <p class="empty-note">新场景灵感：${l(o)}</p>
          <textarea
            id="rewrite-input"
            class="field-textarea"
            placeholder="用这个旧词块写一句全新的英文..."
          >${l(h)}</textarea>
          <button
            class="btn-primary"
            type="button"
            data-save-rewrite
            ${h.trim().length===0?"disabled":""}
          >
            保存新造句，查看今日小结
          </button>
        </div>
      `,(P=g.querySelector("[data-exit-review]"))==null||P.addEventListener("click",s);const k=g.querySelector("#rewrite-input"),_=g.querySelector("[data-save-rewrite]");k==null||k.addEventListener("input",()=>{h=k.value,_&&(_.disabled=h.trim().length===0)}),_==null||_.addEventListener("click",()=>{h.trim()&&(t=$e(t,w,o,h,i),r(t),y="summary",u())});return}const z=Ee(t,i),S=v>0?v:((Z=t.reviewSummary)==null?void 0:Z.date)===i?t.reviewSummary.reviewedCount:0,C=v>0?x:((U=t.reviewSummary)==null?void 0:U.date)===i?t.reviewSummary.rememberedCount:0,de=S>0?Math.round(C/S*100):100,ue=t.dailyFrameworkAdds[i]??0;g.innerHTML=`
      ${b}
      <div class="card">
        <div class="card-meta">
          <span class="badge badge-friendly">今日复盘已完成</span>
          <span class="badge">${l(i)}</span>
        </div>
        <h2 class="card-title">今日学习小结</h2>
        <div class="stat-row">
          <div class="stat-box">
            <span class="stat-value">${z}/${t.settings.dailyLessonGoal}</span>
            <span class="stat-label">今日新课完成</span>
          </div>
          <div class="stat-box">
            <span class="stat-value">${S>0?`${de}%`:"—"}</span>
            <span class="stat-label">复盘记得率（${C}/${S}）</span>
          </div>
        </div>
        <div class="stat-box">
          <span class="stat-value">+${ue} 条</span>
          <span class="stat-label">今日框架库新增（累计 ${t.frameworks.length} 条）</span>
        </div>
        <button class="btn-primary" type="button" data-done-summary>回到今日页</button>
      </div>
    `,(J=g.querySelector("[data-exit-review]"))==null||J.addEventListener("click",s),(K=g.querySelector("[data-done-summary]"))==null||K.addEventListener("click",s)};return u(),g}function je(e){const a=[...e];for(let r=a.length-1;r>0;r--){const s=Math.floor(Math.random()*(r+1));[a[r],a[s]]=[a[s],a[r]]}return a}function Re(e,a){const r=je(F.filter(p=>p.sceneTag===e));let s=0,t=!1,i=0,c=r.length===0;const d=document.createElement("section");d.className="lesson-shell";const m=()=>{var v,x,f,w;const p=`
      <header class="lesson-topbar">
        <button class="icon-btn" type="button" data-exit>← 返回</button>
        <div class="lesson-topbar-title">
          <div class="lesson-topbar-show">场景语料闪测</div>
          <div class="lesson-topbar-name">${l(e)}</div>
        </div>
        <span class="badge badge-accent">${c?"完成":`${s+1}/${r.length}`}</span>
      </header>
    `;if(c)d.innerHTML=`
        ${p}
        <div class="flashcard">
          <div class="flashcard-en">本组刷完 🎉</div>
          <p class="inline-hint">共 ${r.length} 条 · 自评记得 ${i} 条。忘了的几条，出门前切到「语料库」再看一眼就行。</p>
        </div>
        <button class="btn-primary" type="button" data-exit>回到复盘</button>
      `;else{const o=r[s];d.innerHTML=`
        ${p}
        <div class="flashcard">
          <div>
            <div class="card-meta">
              <span class="badge badge-accent">${l(o.sceneTag)}</span>
              <span class="badge">语气：${l(o.register)}</span>
            </div>
            <div class="flashcard-en" style="margin-top:14px;">${l(o.expr)}</div>
            <button class="btn-secondary" type="button" data-speak style="margin-top:10px;min-height:38px;">🔊 朗读（原速）</button>
            <button class="btn-secondary" type="button" data-speak-slow style="margin-top:10px;min-height:38px;">🐢 慢速 0.75</button>
          </div>
          ${t?`
            <div style="border-top:1px solid var(--border-subtle);padding-top:14px;display:flex;flex-direction:column;gap:6px;">
              ${o.zh?`<p style="font-size:16px;color:var(--text-primary);">${l(o.zh)}</p>`:""}
              ${o.words?`<p class="inline-hint">重点词：${l(o.words)}</p>`:""}
              ${o.slots?`<p class="inline-hint">用法：${l(o.slots)}</p>`:""}
              ${o.altExpr?`<p class="inline-hint">😎 跟熟朋友这样说：<span style="color:var(--text-primary);font-weight:600;">${l(o.altExpr)}</span>${o.altZh?`（${l(o.altZh)}）`:""}</p>
                     <button class="btn-secondary" type="button" data-speak-alt style="min-height:36px;">🔊 朗读朋友版</button>`:""}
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
      `}d.querySelectorAll("[data-exit]").forEach(o=>{o.addEventListener("click",a)});const y=r[s];(v=d.querySelector("[data-speak]"))==null||v.addEventListener("click",()=>{y&&E(y.expr,1)}),(x=d.querySelector("[data-speak-slow]"))==null||x.addEventListener("click",()=>{y&&E(y.expr,.75)}),(f=d.querySelector("[data-speak-alt]"))==null||f.addEventListener("click",()=>{y!=null&&y.altExpr&&E(y.altExpr,1)}),(w=d.querySelector("[data-reveal]"))==null||w.addEventListener("click",()=>{t=!0,m()}),d.querySelectorAll("[data-rate]").forEach(o=>{o.addEventListener("click",()=>{o.dataset.rate==="remember"&&(i+=1),s+=1,t=!1,s>=r.length&&(c=!0),m()})})};return m(),d}const qe=[{id:"review",label:"复盘",iconSvg:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/></svg>'},{id:"corpus",label:"语料库",iconSvg:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h10M4 18h14"/></svg>'}];let I=le(fe(),F,ee);I.customLessons;let A="review",M=null,j=null;const O=document.getElementById("app");function Oe(e){j=null,M={extraAll:e},L()}function Ne(e){M=null,j=e,L()}function He(e){I=le(e,F,ee),I.customLessons,L()}function Fe(){const e=document.createElement("nav");return e.className="bottom-nav",e.setAttribute("aria-label","主导航"),e.innerHTML=qe.map(a=>`
      <button
        type="button"
        class="nav-item ${a.id===A?"is-active":""}"
        data-tab-id="${a.id}"
      >
        <span class="nav-icon">${a.iconSvg}</span>
        <span>${a.label}</span>
      </button>
    `).join(""),e.querySelectorAll("[data-tab-id]").forEach(a=>{a.addEventListener("click",()=>{const r=a.dataset.tabId;r&&r!==A&&(A=r,L())})}),e}function L(){if(!O)return;const e=document.createElement("div");if(e.className="app-shell",M){e.appendChild(Me(I,M.extraAll,r=>{I=r},()=>{M=null,A="review",L()})),O.replaceChildren(e);return}if(j){e.appendChild(Re(j,()=>{j=null,A="review",L()})),O.replaceChildren(e);return}let a;A==="corpus"?a=_e(I):a=De(I,Oe,Ne,He),e.appendChild(a),e.appendChild(Fe()),O.replaceChildren(e)}L();
