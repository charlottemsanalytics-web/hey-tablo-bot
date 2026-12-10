
(function installMiniToolCompatibility(){
  document.addEventListener('error',event=>{
    const target=event.target;
    if(target&&target.tagName==='IMG')target.classList.add('isHidden');
  },true);

  const modal=document.querySelector('#manualTextModal');
  const title=document.querySelector('#manualTextTitle');
  const hint=document.querySelector('#manualTextHint');
  const value=document.querySelector('#manualTextValue');
  const selectButton=document.querySelector('#manualTextSelect');
  const closeButtons=modal?modal.querySelectorAll('[data-manual-text-close]'):[];
  const labels={
    'zh-CN':{title:'可选择文本',hint:'点击“全选文字”，再使用系统复制操作。',select:'全选文字',close:'关闭'},
    'zh-Hant':{title:'可選取文字',hint:'點擊「全選文字」，再使用系統複製操作。',select:'全選文字',close:'關閉'},
    en:{title:'Selectable text',hint:'Tap Select all, then use the system copy action.',select:'Select all',close:'Close'},
    ko:{title:'선택 가능한 텍스트',hint:'전체 선택을 누른 뒤 시스템 복사 기능을 사용하세요.',select:'전체 선택',close:'닫기'}
  };
  const ui=()=>labels[document.documentElement.lang]||labels['zh-CN'];
  const close=()=>{if(!modal)return;modal.hidden=true;modal.setAttribute('aria-hidden','true');document.body.classList.remove('manualTextOpen')};
  closeButtons.forEach(button=>button.addEventListener('click',close));
  selectButton?.addEventListener('click',()=>{
    value?.focus({preventScroll:true});
    value?.select();
    value?.setSelectionRange(0,value.value.length);
  });
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!modal?.hidden)close()});
  window.showSelectableText=(textValue,customTitle)=>{
    if(!modal||!value)return;
    const copy=ui();
    title.textContent=customTitle||copy.title;
    hint.textContent=copy.hint;
    selectButton.textContent=copy.select;
    modal.querySelectorAll('[data-manual-text-close]').forEach(button=>{if(!button.classList.contains('manualTextBackdrop'))button.textContent=copy.close});
    value.value=String(textValue||'');
    modal.hidden=false;modal.setAttribute('aria-hidden','false');document.body.classList.add('manualTextOpen');
    requestAnimationFrame(()=>{value.focus({preventScroll:true});value.select();value.setSelectionRange(0,value.value.length)});
  };
})();


    const EPISODES=[{"id":"hey_tablo_01","episodeNumber":1,"series":"HEY TABLO","title":"It's 2026 and we are officially OLD | Hey Tablo Ep. 1","publishedDate":"2026-01-13","duration":"51 min","sourceUrl":"https://shows.acast.com/heytablo/episodes/heytablo-ep1","coreThemeZh":"年龄、怀旧与时间加速感","summaryZh":"从新年和女儿长大聊到《江南 Style》、iPhone、Born Hater 与《哈利·波特》，用怀旧和幽默讨论变老、信息过载以及时间为何越过越快。","formatType":"reflective_monologue","mainTopics":["aging","nostalgia","time_perception","internet_culture","epik_high_memory"],"bestForSituations":["age_anxiety","feeling_time_fly","nostalgia","new_listener"],"emotionsBefore":["nostalgic","confused","anxious"],"desiredEffects":["company","reflection","comfort","hope"],"toneTags":["nostalgic","warm","witty","reflective"],"sensitiveTopics":[],"contentWarning":"","scores":{"funny":3,"comfort":4,"reflection":4,"energy":2,"attentionRequired":3,"backgroundFriendly":3,"emotionalIntensity":2,"newFanFriendly":5,"shareCardPotential":4},"memberOrGuestFocus":"Tablo｜Haru｜Epik High 回忆","editorNote":"适合突然觉得时间过得太快、开始年龄焦虑的人；它不强迫你“保持年轻”，而是把大家共同经历的变老说得轻松又有希望。","recommendationCopy":"你可能不是落后了，只是突然发现时间真的走了很远。这一集会用怀旧和笑点陪你重新看待变老。","backupAngle":"若用户更需要具体的人生建议，可备用推荐 EP14。","sampleQueries":["怎么突然就变老了？","我感觉时间越过越快","想听一点怀旧但不伤感的内容"],"shareCardTitle":"时间怎么突然快进了？","shareCardNote":"今晚不追赶时间，先和过去打个招呼。","confidence":"High","youtubeUrl":"https://www.youtube.com/watch?v=0Up8hZyfLWg","curation":{"hiddenQuestionZh":"为什么长大以后，时间像突然加速了，而我还没准备好？","coreNeedPrimary":"Need_Perspective","coreNeedSecondary":["Need_SelfAcceptance","Need_Connection"],"emotionalValidationZh":"突然感到时间过得很快，不只是你一个人的错觉；很多人都会在新的生命阶段重新看见成长和变老。","primaryOffer":"Offer_Perspective","secondaryOffers":["Offer_Reflection","Offer_Company"],"emotionalAftertasteZh":"对变老少一点慌张，也更愿意回头看看自己已经走过的路。","transformationBeforeZh":"时间一直在追我，我是不是已经落后了？","transformationAfterZh":"我可以把时间加速感理解为人生阶段正在变化，而不是自己出了问题。","menuCategory":"Slow Brew","menuEmoji":"☕","conversationEnergy":2,"cognitiveLoad":3,"emotionalIntensity":2,"bestServedWith":["周日下午","回家路上","雨天","一个人整理旧照片时"],"recommendedWhen":["age_anxiety","feeling_time_fly","nostalgia","life_stage_transition"],"avoidWhen":["Need_Laughter","Need_HighEnergyEscape"],"curatorNoteZh":"这集真正陪伴的不是“怀旧”，而是第一次清楚意识到时间已经走了很远的人。它用共同记忆和幽默把年龄焦虑变成一种可以一起惊讶、一起接受的经验。","whyTodayZh":"今天推荐它，因为你需要的不是追赶时间，而是重新理解自己正在经历的成长。","whyThisWorksZh":"节目不断从女儿长大、旧歌、旧科技和电影记忆回到时间感，让“我是不是突然老了”变成一段大家共同经历的人生变化。","curatorPriority":4,"alternativeEpisodes":[14,29],"evidenceSummary":"围绕 Haru 长大、《江南 Style》、iPhone、Born Hater、《哈利·波特》和信息过载反复讨论时间流逝与年龄感。","evidenceTimestamps":["00:49","05:04","16:47","26:05","33:36"],"confidence":"High","reviewStatus":"Draft"}},{"id":"hey_tablo_02","episodeNumber":2,"series":"HEY TABLO","title":"Do this and you'll be MENTALLY BULLETPROOF | Hey Tablo Ep. 2","publishedDate":"2026-01-13","duration":"1:07:00","sourceUrl":"https://shows.acast.com/heytablo/episodes/heytablo-ep2","coreThemeZh":"韧性、归零重建与日常选择","summaryZh":"Tablo 从自己对速度、高处和水的恐惧出发，区分“没有恐惧”和心理韧性；再以童年送报、积蓄被拿走、运动挫败和人生低谷等经历，说明韧性常来自失去后仍然在第二天继续做该做的事。","formatType":"personal_story_advice","mainTopics":["resilience","rock_bottom","rebuilding","childhood","fear","self_assurance"],"bestForSituations":["rock_bottom","failure","feeling_discouraged","starting_over","need_courage"],"emotionsBefore":["frustrated","anxious","hopeless","insecure"],"desiredEffects":["motivation","comfort","reflection","hope"],"toneTags":["candid","warm","motivational","reflective"],"sensitiveTopics":["past_public_harassment","family_conflict","childhood_hardship"],"contentWarning":"涉及长期网络攻击、家庭冲突和童年挫折；节目明确说明内容来自个人经验而非专业建议。","scores":{"funny":3,"comfort":5,"reflection":5,"energy":3,"attentionRequired":4,"backgroundFriendly":2,"emotionalIntensity":4,"newFanFriendly":4,"shareCardPotential":5},"memberOrGuestFocus":"Tablo 个人经历｜Haru｜童年与低谷","editorNote":"这一集的安慰点不是“你应该更坚强”，而是：韧性可以是失去一切以后，第二天仍然起床继续送报。具体故事很多，适合需要重新相信自己能重建的人。","recommendationCopy":"你不需要现在就回到原来的状态。先做明天必须做的那一件小事，重建往往就是这样开始的。","backupAngle":"若用户更需要短期临场能量，可备用推荐 EP22；若只想轻松转移注意力，则推荐 EP29。","sampleQueries":["我跌到谷底了怎么办？","失败后怎么重新开始？","我觉得自己一点都不坚强"],"shareCardTitle":"归零以后，也可以重新长回来","shareCardNote":"先过完明天，再慢慢把失去的东西拿回来。","confidence":"High","youtubeUrl":"https://www.youtube.com/watch?v=ylrAnE3qW3I","curation":{"hiddenQuestionZh":"当我已经跌到谷底，我真的还能重新建立生活吗？","coreNeedPrimary":"Need_Hope","coreNeedSecondary":["Need_Courage","Need_Restart"],"emotionalValidationZh":"韧性不等于没有恐惧，也不要求你立刻恢复；很多重建只是从第二天继续完成一件该做的小事开始。","primaryOffer":"Offer_Hope","secondaryOffers":["Offer_Perspective","Offer_Validation"],"emotionalAftertasteZh":"不会突然变得无所畏惧，但会重新相信自己有能力一点点把生活建回来。","transformationBeforeZh":"我失去了很多，说明我已经失败了。","transformationAfterZh":"失去以后仍能继续做下一件事，本身就是重建能力。","menuCategory":"Chef's Special","menuEmoji":"🍷","conversationEnergy":2,"cognitiveLoad":4,"emotionalIntensity":4,"bestServedWith":["清晨","写日记时","一个人喝咖啡","重要决定之后"],"recommendedWhen":["rock_bottom","failure","starting_over","feeling_discouraged","need_courage"],"avoidWhen":["Need_Laughter","Need_LightEscape","avoid_heavy_personal_stories"],"curatorNoteZh":"这集不是成功学，也不是要求用户变得坚强。它通过童年送报、失去积蓄、恐惧和低谷经历，把韧性解释成“失去以后仍然继续生活”的缓慢能力。","whyTodayZh":"今天推荐这一集，因为你不需要马上恢复原状，只需要重新相信自己还能从下一件小事开始。","whyThisWorksZh":"节目区分了没有恐惧与心理韧性，并用反复承担日常责任的故事说明：重建并不华丽，但可以真实发生。","curatorPriority":5,"alternativeEpisodes":[6,22,29],"evidenceSummary":"从身体恐惧、童年送报与积蓄被拿走、运动挫败和人生低谷，讨论心理韧性、日常责任与归零后的重建。","evidenceTimestamps":["00:51","04:06","11:08","23:11","35:12"],"confidence":"High","reviewStatus":"Draft"}},{"id":"hey_tablo_03","episodeNumber":3,"series":"HEY TABLO","title":"Why movies these days SUCK (and why I hate horses) | Hey Tablo Ep. 3","publishedDate":"2026-01-13","duration":"45 min","sourceUrl":"https://shows.acast.com/heytablo/episodes/heytablo-ep3","coreThemeZh":"电影工业疲劳、原创风险与影院共同体验","summaryZh":"从 2026 年大片几乎全是续集、重启和既有 IP 开始，Tablo 讨论流媒体订阅、票房风险与电影公司为何趋向安全选择；同时表达对电影院集体观看体验的热爱，并穿插共享 Netflix 账号、Fruit Ninja 电影脑洞和对马的恐惧。","formatType":"opinionated_culture_talk","mainTopics":["movies","franchises","streaming","creative_risk","movie_theaters","horses"],"bestForSituations":["movie_fatigue","creative_block","want_pop_culture_chat","casual_watching"],"emotionsBefore":["bored","frustrated","curious"],"desiredEffects":["laugh","discover","reflection","validation"],"toneTags":["opinionated","chaotic","witty","nostalgic"],"sensitiveTopics":[],"contentWarning":"","scores":{"funny":4,"comfort":2,"reflection":4,"energy":4,"attentionRequired":3,"backgroundFriendly":3,"emotionalIntensity":1,"newFanFriendly":4,"shareCardPotential":5},"memberOrGuestFocus":"Tablo｜电影文化｜Tukutz Netflix 梗","editorNote":"比普通影评更像一场关于“为什么现在所有东西都像续集”的文化吐槽。既有产业逻辑，也有非常离谱的游戏改编脑洞，适合电影疲劳或创作卡住时。","recommendationCopy":"当你觉得所有内容都像重新加热的旧菜，这一集会替你吐槽，也会提醒你为什么原创值得冒险。","backupAngle":"若用户想直接得到电影片单，备用推荐 EP24。","sampleQueries":["为什么现在电影全是续集？","想听 Tablo 聊电影","最近创作很没灵感"],"shareCardTitle":"续集太多，原创去哪了？","shareCardNote":"安全的菜单能卖票，但未必让人记住。","confidence":"High","youtubeUrl":"https://www.youtube.com/watch?v=LHsObkqN5-g","curation":{"hiddenQuestionZh":"为什么现在的电影越来越像重复加热的旧故事，原创还值得冒险吗？","coreNeedPrimary":"Need_Perspective","coreNeedSecondary":["Need_Curiosity","Need_CreativeInspiration","Need_Release"],"emotionalValidationZh":"对续集、重启和既有 IP 感到疲劳，不一定是你太挑剔；创作行业确实会因为风险而不断选择更安全的答案。","primaryOffer":"Offer_Perspective","secondaryOffers":["Offer_Curiosity","Offer_CreativeInspiration","Offer_Laugh"],"emotionalAftertasteZh":"被替你吐槽了一轮，也会重新想起为什么原创作品和电影院里的共同体验仍然值得。","transformationBeforeZh":"是不是我越来越难被电影打动了？","transformationAfterZh":"我的疲劳感有产业原因，而原创和共同观看仍然值得被争取。","menuCategory":"Roast Special","menuEmoji":"🌶","conversationEnergy":4,"cognitiveLoad":3,"emotionalIntensity":1,"bestServedWith":["看完一部续集之后","周末晚上","和影迷朋友聊天","创作卡住时"],"recommendedWhen":["movie_fatigue","creative_block","want_pop_culture_chat","casual_watching"],"avoidWhen":["Need_DeepComfort","Need_LowStimulation","grief_loss"],"curatorNoteZh":"这集不是单纯骂电影变差。它把观众的审美疲劳连接到商业风险、流媒体和既有 IP 的安全逻辑，再用荒诞脑洞保留聊天感。适合需要被理解，也想重新获得创作好奇心的人。","whyTodayZh":"今天推荐它，因为你可能不是失去品味了，只是已经厌倦所有内容都像同一道菜。","whyThisWorksZh":"节目既解释了续集和重启为何占据市场，也强调影院共同体验和原创冒险的价值，让吐槽不只停在抱怨。","curatorPriority":4,"alternativeEpisodes":[24,26],"evidenceSummary":"从 2026 年大片清单、系列 IP 的商业风险、流媒体与影院体验，延伸到音乐行业和原创解决方案。","evidenceTimestamps":["00:01","02:24","19:40","38:39","42:50"],"confidence":"High","reviewStatus":"Draft"}},{"id":"hey_tablo_04","episodeNumber":4,"series":"HEY TABLO","title":"Is it \"okay\" to laugh during loss & heartbreak? | Hey Tablo Ep. 4","publishedDate":"2026-01-20","duration":"1 hr","sourceUrl":"https://shows.acast.com/heytablo/episodes/heytablo-ep4","coreThemeZh":"失去、心碎与黑色幽默的疗愈作用","summaryZh":"从尴尬饭局和喜剧片段进入更私人的丧失经历，讨论人在悲伤和心碎中笑出来是否合适，以及朋友如何用幽默陪伴彼此。","formatType":"personal_story_reflection","mainTopics":["grief","heartbreak","friendship","dark_humor","loss"],"bestForSituations":["grief_loss","heartbreak","missing_someone","supporting_a_friend"],"emotionsBefore":["sad","grieving","lonely","confused"],"desiredEffects":["comfort","company","reflection","permission_to_feel"],"toneTags":["tender","dark_humor","candid","reflective"],"sensitiveTopics":["grief","bereavement","death","heartbreak"],"contentWarning":"涉及亲友离世、葬礼和失去经历；不适合只想看轻松内容的时刻。","scores":{"funny":3,"comfort":5,"reflection":5,"energy":2,"attentionRequired":4,"backgroundFriendly":1,"emotionalIntensity":5,"newFanFriendly":4,"shareCardPotential":5},"memberOrGuestFocus":"Tablo｜家人｜朋友｜Tukutz","editorNote":"这是非常适合“我明明难过却又笑了，会不会不尊重自己的悲伤”这类状态的一集。它承认幽默和悲伤可以同时存在。","recommendationCopy":"笑出来并不代表你不在乎。也许那只是身体在最难的时候，替你留下一点呼吸的空间。","backupAngle":"若用户正处于强烈悲痛、只想安静陪伴，备用推荐可选择更轻的 EP1，而非继续深入。","sampleQueries":["失去重要的人后还能笑吗？","分手后偶尔开心会不会很奇怪","想听关于悲伤和友情的真话"],"shareCardTitle":"悲伤里也可以有笑声","shareCardNote":"这一餐不要求你停止难过，只给你一点呼吸。","confidence":"High","youtubeUrl":"https://www.youtube.com/watch?v=ihdTLREmBAg","curation":{"hiddenQuestionZh":"在失去和心碎里笑出来，是不是说明我不够在乎？","coreNeedPrimary":"Need_Validation","coreNeedSecondary":["Need_Company","Need_PermissionToFeel"],"emotionalValidationZh":"幽默和悲伤可以同时存在；笑出来不等于否认失去，也不代表你的感情不够真实。","primaryOffer":"Offer_Validation","secondaryOffers":["Offer_Company","Offer_Reflection"],"emotionalAftertasteZh":"不一定会立刻好起来，但会少一点因为偶尔笑出来而产生的内疚。","transformationBeforeZh":"我应该一直难过，否则就是不尊重这段失去。","transformationAfterZh":"我可以同时悲伤和呼吸，复杂情绪不需要互相取消。","menuCategory":"Comfort Soup","menuEmoji":"🥣","conversationEnergy":1,"cognitiveLoad":4,"emotionalIntensity":5,"bestServedWith":["独处的深夜","雨天","戴耳机散步","想念某个人的时候"],"recommendedWhen":["grief_loss","heartbreak","missing_someone","supporting_a_friend","guilt_about_laughing"],"avoidWhen":["Need_LaughterOnly","Need_Escape","avoid_grief_or_death_topics"],"curatorNoteZh":"这集最珍贵的地方，是它没有把幽默当成逃避，也没有把悲伤当成唯一正确的反应。它允许用户在心碎里偶尔笑一下，并把这种矛盾变成被理解的经验。","whyTodayZh":"今天推荐它，不是为了让你放下，而是让你知道：悲伤里出现一点笑声，也不代表你不在乎。","whyThisWorksZh":"节目通过尴尬故事、黑色幽默、朋友与失去的个人经历，反复证明多种情绪可以同时存在，而无需被纠正。","curatorPriority":5,"alternativeEpisodes":[1,24],"evidenceSummary":"从尴尬饭局和喜剧进入失去与葬礼经历，讨论幽默在悲伤中的位置，以及朋友如何陪伴彼此。","evidenceTimestamps":["02:03","03:25","07:50","12:01","13:20"],"confidence":"High","reviewStatus":"Draft"}},{"id":"hey_tablo_05","episodeNumber":5,"series":"HEY TABLO","title":"I'm sick of snobs, leeches, reply guys, attention-seekers, and… Tukutz | Hey ...","publishedDate":"2026-01-27","duration":"51 min","sourceUrl":"https://shows.acast.com/heytablo/episodes/heytablo-ep5","coreThemeZh":"社交烦躁、文化偏见与数字沟通","summaryZh":"从播客泛滥和艺术鄙视链聊到演唱会行为、回复文化、数字戒断和 Tukutz 式社交轰炸，是一集有观点的集中吐槽。","formatType":"rant_commentary","mainTopics":["snobbery","social_media","communication","concert_etiquette","tukutz"],"bestForSituations":["social_media_fatigue","feeling_irritated","need_to_vent","want_tukutz_story"],"emotionsBefore":["irritated","frustrated","overstimulated"],"desiredEffects":["validation","laugh","reflection","distraction"],"toneTags":["opinionated","witty","chaotic","candid"],"sensitiveTopics":[],"contentWarning":"","scores":{"funny":4,"comfort":3,"reflection":4,"energy":4,"attentionRequired":3,"backgroundFriendly":3,"emotionalIntensity":2,"newFanFriendly":4,"shareCardPotential":4},"memberOrGuestFocus":"Tablo｜Tukutz","editorNote":"适合被网络、社交礼仪或周围人的低质量沟通惹烦时看。它会先替你骂一轮，再把烦躁背后的文化逻辑讲清楚。","recommendationCopy":"今天不需要假装所有人都很可爱。这一集可以先替你把烦人的事说出来，再帮你笑着放下。","backupAngle":"若用户只想纯粹笑、不想听观点，可备用推荐 EP11。","sampleQueries":["最近所有人都好烦","被社交媒体榨干了","想听 Tablo 吐槽 Tukutz"],"shareCardTitle":"今天允许你嫌弃全世界","shareCardNote":"先把烦恼端上桌，再一口一口吐槽掉。","confidence":"High","youtubeUrl":"https://www.youtube.com/watch?v=-JDqWACR9RQ","curation":{"hiddenQuestionZh":"为什么网络、社交礼仪和低质量表达越来越让我烦；是不是我太刻薄了？","coreNeedPrimary":"Need_Release","coreNeedSecondary":["Need_Validation","Need_Perspective","Need_Laughter"],"emotionalValidationZh":"被空洞表达、社交轰炸和糟糕礼仪消耗，不一定代表你难相处；沟通环境本身确实可能太吵、太敷衍。","primaryOffer":"Offer_Release","secondaryOffers":["Offer_Validation","Offer_Perspective","Offer_Laugh"],"emotionalAftertasteZh":"先痛快吐槽，再稍微拉开距离看这些烦人现象，心里的火会小一点。","transformationBeforeZh":"所有人都好烦，我是不是变得越来越刻薄？","transformationAfterZh":"我的烦躁有具体来源；说出来以后，也可以用更宽的角度看待它。","menuCategory":"Roast Special","menuEmoji":"🌶","conversationEnergy":4,"cognitiveLoad":3,"emotionalIntensity":2,"bestServedWith":["刷完社交媒体后","通勤","打扫房间","想听 Tukutz 梗的时候"],"recommendedWhen":["social_media_fatigue","feeling_irritated","need_to_vent","communication_fatigue","want_tukutz_story"],"avoidWhen":["Need_QuietComfort","Need_Hope","acute_grief"],"curatorNoteZh":"这集先替用户把烦人的人和行为说出来，再把鄙视链、表达质量和数字沟通放进更大的文化观察里。它提供的不是纯粹攻击，而是“你确实被消耗了”的认可与释放。","whyTodayZh":"今天推荐它，因为你可能不需要继续礼貌地忍耐，而是需要有人先把那些烦人的事说清楚。","whyThisWorksZh":"节目从播客泛滥、艺术鄙视链、演唱会礼仪、回复文化和 Tukutz 的社交方式切入，让私人烦躁变成可以一起笑、一起分析的共同经验。","curatorPriority":4,"alternativeEpisodes":[11,29],"evidenceSummary":"集中讨论播客与艺术鄙视链、演唱会黑名单、语言与观点、社交问候和数字沟通，并穿插 Tukutz 式社交轰炸。","evidenceTimestamps":["00:21","01:40","05:34","12:07","21:20","28:19"],"confidence":"High","reviewStatus":"Draft"}},{"id":"hey_tablo_06","episodeNumber":6,"series":"HEY TABLO","title":"Tech Bros watch out, the Humanities GANG is coming for you | Hey Tablo Ep. 6","publishedDate":"2026-02-03","duration":"30 min","sourceUrl":"https://shows.acast.com/heytablo/episodes/heytablo-ep6","coreThemeZh":"长期主义、延迟回报与人文学科价值","summaryZh":"以《Love Love Love》和《Fan》在十九年后重新进入年轻世代为起点，Tablo 讨论作品何时被看见、持续产出的意义，以及努力并不保证立即回报；后半段再进入“最令人后悔的专业”榜单，为人文学科、新闻和创意能力辩护。","formatType":"career_commentary","mainTopics":["persistence","delayed_recognition","humanities","career_anxiety","creative_work","love_love_love"],"bestForSituations":["career_uncertainty","humanities_major","want_to_give_up","lack_of_recognition","creative_block"],"emotionsBefore":["insecure","unmotivated","anxious","frustrated"],"desiredEffects":["motivation","validation","reflection","hope"],"toneTags":["encouraging","opinionated","warm","witty"],"sensitiveTopics":["career_pressure","academic_insecurity"],"contentWarning":"涉及专业选择、职业回报和“努力是否会被看见”的焦虑。","scores":{"funny":4,"comfort":5,"reflection":5,"energy":3,"attentionRequired":4,"backgroundFriendly":2,"emotionalIntensity":3,"newFanFriendly":5,"shareCardPotential":5},"memberOrGuestFocus":"Tablo｜Love Love Love 逆行｜人文学科","editorNote":"全文补齐后，这集的推荐价值明显高于单纯“文科辩护”：旧歌十九年后重新走红，成为延迟回报和持续创作最具体的案例。","recommendationCopy":"现在没有被看见，不代表你做的事不会在未来找到自己的听众。持续本身，会增加世界重新发现你的机会。","backupAngle":"若用户需要更具体的职业探索方法，备用推荐 EP25。","sampleQueries":["努力很久都没结果怎么办？","读文科是不是没用？","我的作品没人看想放弃"],"shareCardTitle":"有些回报会迟到十九年","shareCardNote":"没被看见，不等于没有在生长。","confidence":"High","youtubeUrl":"https://www.youtube.com/watch?v=66q-UdkEEas","curation":{"hiddenQuestionZh":"我已经努力了这么久，却还是没人看见；是不是说明我选错了方向？","coreNeedPrimary":"Need_Hope","coreNeedSecondary":["Need_CreativeInspiration","Need_Validation"],"emotionalValidationZh":"没有被立刻看见，不代表你做的事没有价值；有些作品和能力只是需要更长的时间找到自己的听众。","primaryOffer":"Offer_Hope","secondaryOffers":["Offer_CreativeInspiration","Offer_Perspective","Offer_Validation"],"emotionalAftertasteZh":"会愿意再给正在做的事一点时间，也不再把“还没得到回报”直接理解成失败。","transformationBeforeZh":"迟迟没有结果，说明我的坚持可能毫无意义。","transformationAfterZh":"即时回报不是唯一证明；持续留下作品，本身会增加未来被重新发现的可能。","menuCategory":"Chef's Special","menuEmoji":"🍷","conversationEnergy":3,"cognitiveLoad":4,"emotionalIntensity":3,"bestServedWith":["被拒绝之后","创作到深夜","想放弃一个长期项目时","对专业价值产生怀疑时"],"recommendedWhen":["career_uncertainty","humanities_major","lack_of_recognition","creative_block","want_to_give_up","delayed_reward"],"avoidWhen":["Need_LaughterOnly","Need_ImmediatePracticalAnswer","avoid_career_pressure"],"curatorNoteZh":"这集的核心不只是替人文学科辩护，而是用旧歌十九年后重新被年轻听众发现的事实，说明作品的时间线可能比创作者预想得更长。它不会承诺坚持一定成功，但能让“尚未被看见”不再等同于“没有价值”。","whyTodayZh":"今天推荐它，因为你需要的不是一句“坚持就会成功”，而是重新相信：有些回报只是比你预想得晚。","whyThisWorksZh":"节目把《Love Love Love》和《Fan》的延迟走红、长期持续产出，以及人文学科的价值放在一起，让“坚持”从抽象鸡汤变成一个真实、带时间跨度的案例。","curatorPriority":5,"alternativeEpisodes":[2,25,26],"evidenceSummary":"以《Love Love Love》和《Fan》在十九年后重新进入年轻世代为起点，Tablo 讨论作品何时被看见、持续产出的意义，以及努力并不保证立即回报；...","evidenceTimestamps":["00:53 The song Tablo wrote 19 years ago is charting in Korea","04:41 Is the i..."],"confidence":"High","reviewStatus":"Draft"}},{"id":"hey_tablo_07","episodeNumber":7,"series":"HEY TABLO","title":"The Enneagram test that almost BROKE Tablo | Hey Tablo Ep. 7","publishedDate":"2026-02-10","duration":"51:52","sourceUrl":"https://shows.acast.com/heytablo/episodes/heytablo-ep7","coreThemeZh":"人格标签、自我批判与关系中的真实自我","summaryZh":"Tablo 边吃软糖边做九型人格测试，却不断卡在“应该回答理想中的自己、表面的自己，还是真实的自己”；问题进一步引出严格父母带来的自我批判、成员工作冲突、表达关心、亲密关系困难和创作者对反馈的态度。","formatType":"personality_test_reflection","mainTopics":["identity","enneagram","self_criticism","relationships","feedback","leadership","teamwork"],"bestForSituations":["identity_reflection","creative_feedback","team_conflict","self_criticism","want_self_insight"],"emotionsBefore":["curious","confused","insecure","self_critical"],"desiredEffects":["reflection","self_insight","laugh","validation"],"toneTags":["self_deprecating","reflective","chaotic","candid"],"sensitiveTopics":["critical_parenting","childhood_physical_discipline","self_criticism"],"contentWarning":"涉及严格家庭教育、童年体罚和强烈自我批判。","scores":{"funny":4,"comfort":4,"reflection":5,"energy":3,"attentionRequired":5,"backgroundFriendly":2,"emotionalIntensity":4,"newFanFriendly":4,"shareCardPotential":5},"memberOrGuestFocus":"Tablo｜Mithra｜Tukutz｜家庭与团队关系","editorNote":"它不是一个真正高效的人格测试视频，而是一集关于“我们回答问题时究竟在展示谁”的自我剖析。对自我批判、亲密关系和团队反馈的内容比测试结果本身更有价值。","recommendationCopy":"你不需要被一个人格数字解释清楚。更重要的是，你在哪些问题上反复犹豫，以及为什么。","backupAngle":"若用户更想了解成员关系和成团历史，备用推荐 EP23。","sampleQueries":["我为什么总是批评自己？","人格测试真的能解释我吗？","团队反馈让我很难受"],"shareCardTitle":"人格测试卡在第一题","shareCardNote":"答案不一定是一个数字，也可能是你犹豫的原因。","confidence":"High","youtubeUrl":"https://www.youtube.com/watch?v=Op_tUFacYeI","curation":{"hiddenQuestionZh":"我到底应该相信人格标签、别人眼中的我，还是那个连自己都说不清的真实自我？","coreNeedPrimary":"Need_SelfAcceptance","coreNeedSecondary":["Need_Clarity","Need_Perspective","Need_Validation"],"emotionalValidationZh":"面对人格问题反复犹豫，并不代表你不够了解自己；它可能只是说明理想自我、习惯性角色和真实感受并不完全一致。","primaryOffer":"Offer_Reflection","secondaryOffers":["Offer_Validation","Offer_Perspective","Offer_SelfInsight"],"emotionalAftertasteZh":"会少一点把自己塞进单一标签的冲动，也更愿意观察自我批判和关系反应从哪里来。","transformationBeforeZh":"我应该有一个稳定、明确、没有矛盾的人格答案。","transformationAfterZh":"真实的我可以矛盾，也会随关系和处境变化；犹豫本身就是有价值的信息。","menuCategory":"Slow Brew","menuEmoji":"☕","conversationEnergy":3,"cognitiveLoad":5,"emotionalIntensity":4,"bestServedWith":["做完人格测试后","收到尖锐反馈后","团队冲突之后","想认真理解自己时"],"recommendedWhen":["identity_reflection","self_criticism","creative_feedback","team_conflict","relationship_difficulty","want_self_insight"],"avoidWhen":["Need_LaughterOnly","Need_LowCognitiveLoad","avoid_family_or_critical_parenting_topics"],"curatorNoteZh":"人格测试只是入口。更深的一层是：为什么我们面对同一个问题，会在“应该成为的人”“对外展示的人”和“真实反应”之间不断摇摆。它适合愿意认真看见自我批判、反馈与亲密关系模式的人。","whyTodayZh":"今天推荐它，因为你可能不需要一个更准确的标签，而是需要允许自己暂时没有一个简单答案。","whyThisWorksZh":"节目从第一道人格题的迟疑一路谈到严格成长环境、成员冲突和创作者如何面对反馈，把“测试结果”转化成对自我叙事来源的观察。","curatorPriority":4,"alternativeEpisodes":[14,20,23],"evidenceSummary":"Tablo 边吃软糖边做九型人格测试，却不断卡在“应该回答理想中的自己、表面的自己，还是真实的自己”；问题进一步引出严格父母带来的自我批判、成员工作冲突、...","evidenceTimestamps":["00:00 Introduction","00:31 MBTI is dead, long live the Enneagram","02:17 Star..."],"confidence":"High","reviewStatus":"Draft"}},{"id":"hey_tablo_08","episodeNumber":8,"series":"HEY TABLO","title":"Tablo reads Reddit Shower Thoughts | Hey Tablo Ep. 8","publishedDate":"2026-02-17","duration":"34:19","sourceUrl":"https://shows.acast.com/heytablo/episodes/heytablo-ep8","coreThemeZh":"荒诞脑洞、互联网行为与共同的人类小问题","summaryZh":"Tablo 阅读 Reddit Shower Thoughts，从僵尸危机中的社交媒体评论区、龙蛋是否难产、身体设计、世界上最倒霉的人，到睡眠、父母和时间等问题，一路把看似无意义的脑洞推演成互联网观察与生活故事。","formatType":"reddit_reaction","mainTopics":["shower_thoughts","internet_humor","zombies","luck","sleep","parenthood","absurdity"],"bestForSituations":["bored","commuting","need_distraction","casual_watching","want_random_thoughts"],"emotionsBefore":["bored","curious","restless"],"desiredEffects":["laugh","distraction","curiosity","company"],"toneTags":["chaotic","absurd","witty","light"],"sensitiveTopics":["zombie_humor","body_humor"],"contentWarning":"包含僵尸、身体与厕所类玩笑；整体为轻喜剧。","scores":{"funny":5,"comfort":3,"reflection":3,"energy":4,"attentionRequired":2,"backgroundFriendly":4,"emotionalIntensity":1,"newFanFriendly":5,"shareCardPotential":5},"memberOrGuestFocus":"Tablo｜Reddit 脑洞｜Apple 倒霉故事","editorNote":"比 metadata 显示得更适合 Shuffle：问题变化快、无需背景知识、任意时间进入都能跟上，而且在纯荒诞之间偶尔有很温柔的观察。","recommendationCopy":"今天先不处理现实，来讨论僵尸会不会发语音推文，以及世界上最倒霉的人是谁。","backupAngle":"若用户想要更完整的规则游戏和更高能量，备用推荐 EP18。","sampleQueries":["我很无聊随便来点脑洞","通勤看什么？","想看 Reddit Shower Thoughts"],"shareCardTitle":"今天不解决任何重要问题","shareCardNote":"让脑袋去一个完全没必要的地方散步。","confidence":"High","youtubeUrl":"https://www.youtube.com/watch?v=8EH2mQansj8","curation":{"hiddenQuestionZh":"我今天能不能不解决任何问题，只让脑袋去一个荒唐又好玩的地方？","coreNeedPrimary":"Need_Escape","coreNeedSecondary":["Need_Curiosity","Need_Laughter","Need_Company"],"emotionalValidationZh":"不是每个念头都必须有用，也不是每段时间都要被拿来成长；无意义的脑洞本身就可以是一种休息。","primaryOffer":"Offer_Laugh","secondaryOffers":["Offer_Escape","Offer_Curiosity","Offer_Company"],"emotionalAftertasteZh":"脑袋会像换了一个频道，现实中的烦恼暂时没那么黏着你。","transformationBeforeZh":"我停不下过度思考，又没有精力处理真正的问题。","transformationAfterZh":"我可以用一段无害的荒诞想象，短暂打断现实循环。","menuCategory":"Sweet Dessert","menuEmoji":"🍰","conversationEnergy":4,"cognitiveLoad":1,"emotionalIntensity":1,"bestServedWith":["洗澡前后","通勤","排队","发呆","完全不知道看什么时"],"recommendedWhen":["bored","need_distraction","casual_watching","commuting","want_random_thoughts","low_attention"],"avoidWhen":["Need_DeepAdvice","Need_HeavyReflection","want_a_specific_topic"],"curatorNoteZh":"这是一集纯度很高的脑洞陪伴。它不试图把奇怪问题升华成大道理，而是让用户跟着僵尸评论区、龙蛋和倒霉故事不断跑题，适合作为低负担的精神换台。","whyTodayZh":"今天推荐它，因为你不一定需要答案；你可能只需要让大脑暂时去别的地方玩一会儿。","whyThisWorksZh":"节目以一连串无需现实后果的荒诞设问持续制造新刺激，注意力会被轻轻带离原本的焦虑或无聊。","curatorPriority":5,"alternativeEpisodes":[18,29,11],"evidenceSummary":"Tablo 阅读 Reddit Shower Thoughts，从僵尸危机中的社交媒体评论区、龙蛋是否难产、身体设计、世界上最倒霉的人，到睡眠、父母和时间...","evidenceTimestamps":["00:00 Reddit Shower Thoughts and why the subreddit is dangerous","00:55 Would..."],"confidence":"High","reviewStatus":"Draft"}},{"id":"hey_tablo_09","episodeNumber":9,"series":"HEY TABLO","title":"The WORST (& best) Dating Advice EVER | Hey Tablo Ep. 9","publishedDate":"2026-02-24","duration":"43:47","sourceUrl":"https://shows.acast.com/heytablo/episodes/heytablo-ep9","coreThemeZh":"约会红旗、关系判断与自我尊重","summaryZh":"通过 Reddit 约会困境讨论 AA、约会软件、收入差异、前任、situationship 和沟通信号，兼具笑点与明确的边界建议。","formatType":"dating_advice_reaction","mainTopics":["dating","red_flags","situationship","ex","communication","self_respect"],"bestForSituations":["dating_confusion","first_date","cant_move_on_from_ex","relationship_uncertainty"],"emotionsBefore":["confused","anxious","hurt","curious"],"desiredEffects":["advice","clarity","validation","laugh"],"toneTags":["direct","witty","candid","supportive"],"sensitiveTopics":["dating","relationship_conflict"],"contentWarning":"包含约会、关系边界及部分成人式网络讨论。","scores":{"funny":4,"comfort":4,"reflection":4,"energy":3,"attentionRequired":4,"backgroundFriendly":2,"emotionalIntensity":3,"newFanFriendly":4,"shareCardPotential":5},"memberOrGuestFocus":"Tablo｜Reddit 约会投稿","editorNote":"适合约会中看不清信号、纠结对方是否认真，或需要有人直接指出红旗的时候。","recommendationCopy":"喜欢你的人不一定完美，但通常不会让你一直猜。这集会帮你把混乱的信号分清楚。","backupAngle":"若用户的问题已经进入长期关系或人生选择，备用推荐 EP25。","sampleQueries":["他到底喜不喜欢我？","分手后还在刷前任","第一次约会遇到红旗怎么办"],"shareCardTitle":"这段关系需要退回厨房重做吗？","shareCardNote":"先看清配料表，再决定要不要继续点单。","confidence":"High","youtubeUrl":"https://www.youtube.com/watch?v=fx3TNXvOwAI","curation":{"hiddenQuestionZh":"对方到底喜欢我，还是我一直在替这段关系解释不一致的信号？","coreNeedPrimary":"Need_Clarity","coreNeedSecondary":["Need_Boundaries","Need_Validation","Need_SelfTrust"],"emotionalValidationZh":"一段让你长期猜测、比较和自我怀疑的关系，确实会消耗人；你不需要把所有模糊信号都解释成自己的问题。","primaryOffer":"Offer_PracticalAdvice","secondaryOffers":["Offer_Perspective","Offer_Validation","Offer_Laugh"],"emotionalAftertasteZh":"会更愿意相信持续的行为，而不是偶尔出现的希望，也会开始问自己是否喜欢关系里的那个自己。","transformationBeforeZh":"只要我再多分析一点，就能破解对方真正的意思。","transformationAfterZh":"真正的兴趣通常不需要无止境解码；我的感受和边界也应该被纳入判断。","menuCategory":"Chef's Special","menuEmoji":"🍷","conversationEnergy":4,"cognitiveLoad":4,"emotionalIntensity":3,"bestServedWith":["回完暧昧消息后","第一次约会之后","又开始反复检查对方动态时","想听直球意见时"],"recommendedWhen":["dating_confusion","first_date","situationship","cant_move_on_from_ex","relationship_uncertainty","need_boundaries"],"avoidWhen":["Need_NoAdvice","Need_PureEscape","acute_heartbreak_needing_quiet_company"],"curatorNoteZh":"这集不是替用户猜对方在想什么，而是把注意力拉回沟通方式、持续行为与自我感受。笑点能降低羞耻，但核心仍是帮助用户停止用更多猜测填补关系里的空白。","whyTodayZh":"今天推荐它，因为你可能不是缺少更多线索，而是需要有人提醒你：让你一直猜的关系，本身就是一个信号。","whyThisWorksZh":"节目用多个具体约会困境比较言语和行为，反复把判断标准从“他到底什么意思”转向“这段互动是否清楚、尊重且让你自在”。","curatorPriority":5,"alternativeEpisodes":[14,20,24],"evidenceSummary":"通过 Reddit 约会困境讨论 AA、约会软件、收入差异、前任、situationship 和沟通信号，兼具笑点与明确的边界建议。","evidenceTimestamps":["00:00 I was blocked from my own AMA","00:25 The guy asked to split the bill t..."],"confidence":"High","reviewStatus":"Draft"}},{"id":"hey_tablo_10","episodeNumber":10,"series":"HEY TABLO","title":"I will SHUT DOWN this podcast if this guy doesn't win Best Actor (Oscars 2026...","publishedDate":"2026-03-03","duration":"","sourceUrl":"https://shows.acast.com/heytablo/episodes/heytablo-ep10","coreThemeZh":"电影奖项预测与影迷闲聊","summaryZh":"逐项预测 2026 奥斯卡结果，以高风险玩笑和个人影评串联演员、导演、技术奖项及电影偏好。","formatType":"awards_prediction","mainTopics":["oscars","movies","actors","predictions","film_opinions"],"bestForSituations":["movie_fan","award_season","want_opinionated_fun","casual_watching"],"emotionsBefore":["curious","excited","bored"],"desiredEffects":["entertainment","discover","laugh"],"toneTags":["opinionated","energetic","witty"],"sensitiveTopics":[],"contentWarning":"","scores":{"funny":4,"comfort":2,"reflection":2,"energy":4,"attentionRequired":3,"backgroundFriendly":2,"emotionalIntensity":1,"newFanFriendly":3,"shareCardPotential":4},"memberOrGuestFocus":"Tablo｜2026 奥斯卡提名","editorNote":"适合影迷、颁奖季讨论或想听高密度个人观点时看；时效性较强，但作为影评聊天仍然成立。","recommendationCopy":"今晚不用预测人生，只预测谁会拿奖。","backupAngle":"若用户想要更稳定、跨时间的电影推荐，备用推荐 EP24。","sampleQueries":["想听奥斯卡预测","最近想聊电影","想看 Tablo 很自信地押答案"],"shareCardTitle":"今晚押注的是品味","shareCardNote":"奖项会过期，电影争论不会。","confidence":"High","youtubeUrl":"https://www.youtube.com/watch?v=o4V7iDFnc-8","curation":{"hiddenQuestionZh":"我今天只想和一个很有意见的朋友聊电影，可以不用把一切都变成人生课题吗？","coreNeedPrimary":"Need_Company","coreNeedSecondary":["Need_Curiosity","Need_Laughter","Need_Escape"],"emotionalValidationZh":"有时候认真争论一部电影、押一个奖项或偏爱某位演员，本身就是一种轻松的连结，不需要更深的理由。","primaryOffer":"Offer_Company","secondaryOffers":["Offer_Laugh","Offer_Curiosity","Offer_Escape"],"emotionalAftertasteZh":"会想打开片单、找朋友争论结果，或者单纯享受有人陪你兴奋地聊电影。","transformationBeforeZh":"我有点无聊，又不想听太沉重或太有用的内容。","transformationAfterZh":"一场有偏见、有笑点的影迷闲聊，也足以让晚上变得有趣。","menuCategory":"Sweet Dessert","menuEmoji":"🍰","conversationEnergy":4,"cognitiveLoad":2,"emotionalIntensity":1,"bestServedWith":["颁奖季","周末晚上","看电影前后","和朋友讨论预测时"],"recommendedWhen":["movie_fan","award_season","want_opinionated_fun","casual_watching","need_company"],"avoidWhen":["Need_DeepComfort","Need_SpecificLifeAdvice","dislike_awards_or_movie_chat"],"curatorNoteZh":"这集的价值不是预测一定准确，而是把奖项变成一场有赌注感的朋友聊天。它适合想听鲜明观点、享受影迷兴奋，但不想承担高认知或情绪负担的人。","whyTodayZh":"今天推荐它，因为你可能只需要有人陪你对电影认真一晚，同时又不必真的承担任何后果。","whyThisWorksZh":"节目通过逐奖项预测、强烈个人偏好和不断升级的失败惩罚，把信息型影评变成一场节奏轻快的共同观看体验。","curatorPriority":3,"alternativeEpisodes":[3,24,12],"evidenceSummary":"逐项预测 2026 奥斯卡结果，以高风险玩笑和个人影评串联演员、导演、技术奖项及电影偏好。","evidenceTimestamps":["00:00 The cost of getting Oscar predictions wrong","01:25 Major snubs this ye..."],"confidence":"High","reviewStatus":"Draft"}},{"id":"hey_tablo_11","episodeNumber":11,"series":"HEY TABLO","title":"I made a slideshow of all the things that DRIVE ME NUTS | Hey Tablo Ep. 11","publishedDate":"2026-03-10","duration":"","sourceUrl":"https://shows.acast.com/heytablo/episodes/heytablo-ep11","coreThemeZh":"日常小事带来的巨大烦躁","summaryZh":"用幻灯片列出马、AirPods、酒店床、Wi‑Fi 密码、演唱会行为和 Tukutz 等一系列极具体的烦恼，节奏快、笑点密集。","formatType":"pet_peeves_slideshow","mainTopics":["pet_peeves","daily_annoyances","technology","concerts","tukutz"],"bestForSituations":["feeling_irritated","need_laugh","bad_day","want_tukutz_jokes"],"emotionsBefore":["irritated","tired","bored"],"desiredEffects":["laugh","validation","distraction","company"],"toneTags":["chaotic","high_energy","witty","relatable"],"sensitiveTopics":[],"contentWarning":"","scores":{"funny":5,"comfort":3,"reflection":2,"energy":5,"attentionRequired":2,"backgroundFriendly":4,"emotionalIntensity":1,"newFanFriendly":5,"shareCardPotential":5},"memberOrGuestFocus":"Tablo｜Tukutz｜生活烦恼","editorNote":"适合今天被很多小事连续惹毛、但又不想认真分析原因的时候。你会发现有人比你更会把小烦恼升级成大事件。","recommendationCopy":"今天的烦恼不一定值得解决，但非常值得吐槽。","backupAngle":"若用户偏好更温和的共鸣，备用推荐 EP29。","sampleQueries":["今天什么都在惹我","想看 Tablo 发疯","想听很多 Tukutz 梗"],"shareCardTitle":"今日菜单：十七道烦人小菜","shareCardNote":"有些烦恼不用消化，直接吐槽。","confidence":"High","youtubeUrl":"https://www.youtube.com/watch?v=6aXsZg4jlkQ","curation":{"hiddenQuestionZh":"为什么最近连一点小事都能把我逼疯；是不是我变得太难相处了？","coreNeedPrimary":"Need_Release","coreNeedSecondary":["Need_Laughter","Need_Validation","Need_Escape"],"emotionalValidationZh":"日常摩擦不断累积，真的会偷走人的耐心；被小事惹烦并不自动说明你脾气差。","primaryOffer":"Offer_Release","secondaryOffers":["Offer_Laugh","Offer_Validation","Offer_Escape"],"emotionalAftertasteZh":"会把心里的烦躁笑出来，并感觉今天至少不是只有自己被这些小事消耗。","transformationBeforeZh":"我居然被这么小的事情惹怒，肯定是我有问题。","transformationAfterZh":"具体说出那些摩擦，就是一种释放；很多人都有自己的小型崩溃清单。","menuCategory":"Roast Special","menuEmoji":"🌶","conversationEnergy":5,"cognitiveLoad":1,"emotionalIntensity":1,"bestServedWith":["糟糕的一天之后","打扫房间","堵车","回完一堆邮件后","想听 Tukutz 梗时"],"recommendedWhen":["feeling_irritated","bad_day","need_laugh","need_to_vent","low_attention","want_tukutz_jokes"],"avoidWhen":["Need_QuietComfort","Need_DeepReflection","acute_grief"],"curatorNoteZh":"它不是在解决 AirPods、酒店床或 Wi-Fi 密码，而是通过把烦恼说得极其具体，让用户终于可以承认：今天真的被很多微小摩擦磨掉了耐心。","whyTodayZh":"今天推荐它，因为你不必先成为一个更有耐心的人；先把那些烦人的事痛快说出来。","whyThisWorksZh":"清单结构让烦躁不断被命名、夸张和共享，用户会从“只有我这样吗”的羞耻，转向“原来大家都有自己的雷点”的释放。","curatorPriority":5,"alternativeEpisodes":[5,18,29],"evidenceSummary":"用幻灯片列出马、AirPods、酒店床、Wi‑Fi 密码、演唱会行为和 Tukutz 等一系列极具体的烦恼，节奏快、笑点密集。","evidenceTimestamps":["00:00 Is it just me or do you have a list as well?","00:35 #1 Horses freak me..."],"confidence":"High","reviewStatus":"Draft"}},{"id":"hey_tablo_12","episodeNumber":12,"series":"HEY TABLO","title":"Top 10 Korean items YOU WON'T BELIEVE exist | Hey Tablo Ep. 12","publishedDate":"2026-03-17","duration":"38:13","sourceUrl":"https://shows.acast.com/heytablo/episodes/heytablo-ep12","coreThemeZh":"韩国日常便利、跨文化差异与小型科技惊喜","summaryZh":"从电梯按键取消、餐厅呼叫铃和桌内餐具抽屉，到桌面电磁炉、数字门锁等日常设施，Tablo 以成员出国经历解释这些设计为什么方便，也反向讨论美国和韩国各自缺少的生活物品。","formatType":"culture_countdown","mainTopics":["korea","daily_convenience","technology","restaurants","travel","culture"],"bestForSituations":["culture_discovery","travel_interest","casual_watching","commuting","new_fan"],"emotionsBefore":["curious","bored"],"desiredEffects":["discover","laugh","company"],"toneTags":["informative","witty","energetic"],"sensitiveTopics":[],"contentWarning":"","scores":{"funny":4,"comfort":3,"reflection":2,"energy":4,"attentionRequired":3,"backgroundFriendly":4,"emotionalIntensity":1,"newFanFriendly":5,"shareCardPotential":5},"memberOrGuestFocus":"Tablo｜Tukutz｜Mithra｜韩国生活文化","editorNote":"全文确认它是一集非常稳定的文化发现型内容：每个物品都能独立理解，成员出国故事又提供了足够笑点，适合通勤和新粉。","recommendationCopy":"今天来点看完会立刻想转发给朋友的韩国生活小设计。","backupAngle":"若用户更想看韩国食物文化，备用推荐 EP19。","sampleQueries":["韩国有什么方便的生活设计？","想看轻松文化内容","去韩国前看哪一集"],"shareCardTitle":"这些小按钮为什么全世界没有？","shareCardNote":"生活变好吃，有时只差一个取消键。","confidence":"High","youtubeUrl":"https://www.youtube.com/watch?v=nYxCy3WAvSE","curation":{"hiddenQuestionZh":"生活里的小设计为什么能让人轻松这么多；日常真的可以少一点摩擦吗？","coreNeedPrimary":"Need_Curiosity","coreNeedSecondary":["Need_Ease","Need_Perspective","Need_Company"],"emotionalValidationZh":"被琐碎流程弄得疲惫并不是矫情；好的设计本来就应该替普通人和工作人员减少不必要的麻烦。","primaryOffer":"Offer_Curiosity","secondaryOffers":["Offer_Perspective","Offer_Company","Offer_Lightness"],"emotionalAftertasteZh":"会重新注意生活里那些不起眼却很聪明的设计，也会更想和别人分享文化差异。","transformationBeforeZh":"日常设施太普通，没有什么值得聊。","transformationAfterZh":"最小的按钮、门锁和桌面设计，也能反映一座城市如何理解便利与照顾。","menuCategory":"Midnight Ramen","menuEmoji":"🍜","conversationEnergy":3,"cognitiveLoad":2,"emotionalIntensity":1,"bestServedWith":["通勤","准备旅行时","做家务","吃饭","想看轻知识内容时"],"recommendedWhen":["culture_discovery","travel_interest","casual_watching","commuting","new_fan","need_light_discovery"],"avoidWhen":["Need_DeepEmotionalSupport","Need_ImmediateMotivation"],"curatorNoteZh":"这一集用电梯取消键、餐厅呼叫铃和数字门锁等非常具体的生活物件，提供一种没有压力的文化发现。它不是宏大比较，而是让用户从“原来还能这样”里获得轻松和新鲜感。","whyTodayZh":"今天推荐它，因为你可能不需要处理情绪，只想让日常世界重新变得有一点新鲜。","whyThisWorksZh":"节目把抽象的文化差异落实到每个人都能想象的按钮、餐桌和门锁，信息密度适中，又能自然产生分享欲。","curatorPriority":4,"alternativeEpisodes":[19,23,10],"evidenceSummary":"从电梯按键取消、餐厅呼叫铃和桌内餐具抽屉，到桌面电磁炉、数字门锁等日常设施，Tablo 以成员出国经历解释这些设计为什么方便，也反向讨论美国和韩国各自缺少...","evidenceTimestamps":["00:00 Korean Things the World Needs","00:22 Breaking News: 2026 Oscars Result..."],"confidence":"High","reviewStatus":"Draft"}},{"id":"hey_tablo_13","episodeNumber":13,"series":"HEY TABLO","title":"My niece swallowed an AirPod, can I still connect? | Hey Tablo Ep. 13","publishedDate":"2026-03-24","duration":"50:52","sourceUrl":"https://shows.acast.com/heytablo/episodes/heytablo-ep13","coreThemeZh":"荒诞网络道德困境与边界判断","summaryZh":"围绕 AirPod、飞机座位、借钱、家人冲突、室友偷吃等 Reddit 式困境作判断，在夸张案例中讨论公平、边界和常识。","formatType":"aita_reaction","mainTopics":["reddit","moral_dilemmas","money","family","boundaries","roommates"],"bestForSituations":["need_advice","family_conflict","money_boundary","want_absurd_stories"],"emotionsBefore":["confused","irritated","curious"],"desiredEffects":["advice","laugh","clarity","validation"],"toneTags":["chaotic","direct","witty"],"sensitiveTopics":["family_conflict","money","relationship_boundaries"],"contentWarning":"包含家庭、金钱和人际冲突案例。","scores":{"funny":5,"comfort":3,"reflection":3,"energy":4,"attentionRequired":3,"backgroundFriendly":3,"emotionalIntensity":2,"newFanFriendly":4,"shareCardPotential":5},"memberOrGuestFocus":"Tablo｜Reddit AITA 投稿","editorNote":"适合想听离谱故事、同时需要快速判断“到底谁有问题”的时候。","recommendationCopy":"有些人生问题很复杂，有些问题只是需要有人说：这真的太离谱了。","backupAngle":"若用户需要更严肃的人际边界建议，备用推荐 EP20。","sampleQueries":["朋友一直借钱怎么办","家人做事很离谱","想听 AITA 类型的故事"],"shareCardTitle":"这桌到底谁该买单？","shareCardNote":"边界有时候比礼貌更重要。","confidence":"High","youtubeUrl":"https://www.youtube.com/watch?v=1ZTRIgkvuKo","curation":{"hiddenQuestionZh":"我是在保护自己的边界，还是太自私；对方到底有没有越界？","coreNeedPrimary":"Need_Boundaries","coreNeedSecondary":["Need_Clarity","Need_Validation","Need_Laughter"],"emotionalValidationZh":"在借钱、家庭、室友或公共空间里感到不舒服，并不代表你缺乏善意；公平和善意都需要清楚的事前沟通。","primaryOffer":"Offer_PracticalAdvice","secondaryOffers":["Offer_Perspective","Offer_Validation","Offer_Laugh"],"emotionalAftertasteZh":"会更容易把“我不舒服”转化成可说清的边界，而不是一直在愧疚和愤怒之间摇摆。","transformationBeforeZh":"拒绝别人或要求公平，会不会显得我很坏？","transformationAfterZh":"边界可以清楚而不残忍；模糊和事后改变规则才更容易伤害关系。","menuCategory":"Roast Special","menuEmoji":"🌶","conversationEnergy":4,"cognitiveLoad":3,"emotionalIntensity":2,"bestServedWith":["刚发生边界冲突后","和室友或家人闹别扭时","想听快速判断时","做家务时"],"recommendedWhen":["need_advice","family_conflict","money_boundary","roommate_conflict","fairness_question","want_absurd_stories"],"avoidWhen":["Need_NoAdvice","acute_family_crisis","need_quiet_company"],"curatorNoteZh":"荒诞案例提供了娱乐感，但真正的策展价值是把“到底谁有问题”拆成事前沟通、规则一致性、责任和边界。它适合需要外部视角，却不想听太沉重说教的人。","whyTodayZh":"今天推荐它，因为你可能不是需要别人替你站队，而是需要一套更清楚的标准判断哪里越界了。","whyThisWorksZh":"节目通过多个高反差困境快速比较责任与公平，让抽象的边界问题变成可见、可讨论的具体行为。","curatorPriority":4,"alternativeEpisodes":[9,20,14],"evidenceSummary":"围绕 AirPod、飞机座位、借钱、家人冲突、室友偷吃等 Reddit 式困境作判断，在夸张案例中讨论公平、边界和常识。","evidenceTimestamps":["00:00 Introducing today’s subreddit","00:31 Oscar prediction results","01:43 ..."],"confidence":"High","reviewStatus":"Draft"}},{"id":"hey_tablo_14","episodeNumber":14,"series":"HEY TABLO","title":"Friendship issues? Career troubles? Imposter Syndrome? LET ME HELP! | Hey Tab...","publishedDate":"2026-03-31","duration":"47:15","sourceUrl":"https://shows.acast.com/heytablo/episodes/heytablo-ep14","coreThemeZh":"年龄焦虑、交友、冒充者综合征与人生重启","summaryZh":"集中回应粉丝提问：多大还可以追星、成年人如何交朋友、是否太晚重来、人文学科不安、冒充者综合征、过度思考和育儿。","formatType":"life_advice_session","mainTopics":["age_anxiety","fandom","friendship","career","imposter_syndrome","overthinking","parenting"],"bestForSituations":["fandom_age_anxiety","adult_friendship","career_uncertainty","imposter_syndrome","starting_over"],"emotionsBefore":["insecure","lonely","anxious","confused"],"desiredEffects":["advice","comfort","validation","reflection"],"toneTags":["warm","direct","witty","supportive"],"sensitiveTopics":["career_pressure","parenting","self_doubt"],"contentWarning":"涉及自我怀疑、职业焦虑和家庭议题，但整体语气支持性较强。","scores":{"funny":3,"comfort":5,"reflection":5,"energy":3,"attentionRequired":4,"backgroundFriendly":2,"emotionalIntensity":4,"newFanFriendly":5,"shareCardPotential":5},"memberOrGuestFocus":"Tablo｜粉丝人生提问","editorNote":"这是目前最广谱的陪伴型集数之一。尤其适合觉得自己“太老、太晚、不够格”或被同龄比较压住的人。","recommendationCopy":"喜欢什么、从哪里重新开始，都没有一个必须遵守的年龄表。你不需要先变得够资格，才允许自己生活。","backupAngle":"若用户主要困惑是未来职业与梦想，备用推荐 EP25。","sampleQueries":["我这个年纪还追星正常吗？","三十岁以后怎么交朋友？","我有冒充者综合征","现在重来是不是太晚"],"shareCardTitle":"年龄不是这道菜的保质期","shareCardNote":"你喜欢的东西，不需要通过别人的年龄检查。","confidence":"High","youtubeUrl":"https://www.youtube.com/watch?v=nLnLagE5CwE","curation":{"hiddenQuestionZh":"我是不是太晚、太奇怪、太不够格，所以才无法拥有喜欢的生活？","coreNeedPrimary":"Need_Validation","coreNeedSecondary":["Need_Hope","Need_SelfAcceptance","Need_Connection"],"emotionalValidationZh":"追星、交朋友、重新开始或感到冒充，并没有一个必须在某个年龄前解决的期限；很多成年人都在边走边学。","primaryOffer":"Offer_Validation","secondaryOffers":["Offer_PracticalAdvice","Offer_Hope","Offer_Company"],"emotionalAftertasteZh":"会少一点“只有我落后”的羞耻，更愿意主动尝试一件小事，而不是等自己先变得完全合格。","transformationBeforeZh":"别人都已经会了，只有我还在原地，说明我不适合。","transformationAfterZh":"成年生活没有统一进度表；主动、重复出现和继续尝试，能慢慢创造新的关系与方向。","menuCategory":"Comfort Soup","menuEmoji":"🥣","conversationEnergy":3,"cognitiveLoad":4,"emotionalIntensity":3,"bestServedWith":["生日或年龄焦虑时","想交新朋友时","怀疑自己不配追星时","冒充感很强时"],"recommendedWhen":["fandom_age_anxiety","adult_friendship","career_uncertainty","imposter_syndrome","starting_over","overthinking"],"avoidWhen":["Need_LaughterOnly","Need_NoAdvice","Need_LowCognitiveLoad"],"curatorNoteZh":"这集覆盖的问题很多，但共通的隐藏线索是“我是不是已经错过正确时机”。它用具体建议和生活经验不断拆掉年龄、资格和完美准备的迷思。","whyTodayZh":"今天推荐它，因为你可能不是缺少能力，而是太久都在等一个“我终于够格了”的时刻。","whyThisWorksZh":"无论话题是追星年龄、成年人交友还是冒充感，节目都把抽象羞耻转化成可执行的小动作，并强调人生没有统一时钟。","curatorPriority":5,"alternativeEpisodes":[25,7,23],"evidenceSummary":"集中回应粉丝提问：多大还可以追星、成年人如何交朋友、是否太晚重来、人文学科不安、冒充者综合征、过度思考和育儿。","evidenceTimestamps":["00:00 How this episode came about","00:22 The late-lunch issue","00:54 What a..."],"confidence":"High","reviewStatus":"Draft"}},{"id":"hey_tablo_15","episodeNumber":15,"series":"HEY TABLO","title":"We asked Tukutz why he dissed our podcast: FULL ENGLISH INTERVIEW | Hey Tablo...","publishedDate":"2026-04-07","duration":"46:21","sourceUrl":"https://shows.acast.com/heytablo/episodes/heytablo-ep15","coreThemeZh":"Tukutz 的人生、品味、自信与成员互损","summaryZh":"Hey Tablo 首位嘉宾 Tukutz 接受全英文长访谈，从童年、学 DJ、家庭和成为 YouTuber，聊到电影、书、说唱歌手、K-pop 组合、自己的代表 beat、消费愿望，以及最讨厌 Tablo 的五件事。","formatType":"member_interview","mainTopics":["tukutz","member_interview","dj","music","movies","books","confidence","epik_high_banter"],"bestForSituations":["want_tukutz","new_fan","member_content","casual_watching","want_banter"],"emotionsBefore":["curious","happy","bored"],"desiredEffects":["laugh","discover","company","fandom_connection"],"toneTags":["chaotic","warm","banter","energetic"],"sensitiveTopics":[],"contentWarning":"","scores":{"funny":5,"comfort":4,"reflection":3,"energy":4,"attentionRequired":3,"backgroundFriendly":3,"emotionalIntensity":1,"newFanFriendly":5,"shareCardPotential":5},"memberOrGuestFocus":"Tukutz 主角｜Tablo 采访｜Mithra 话题","editorNote":"完整 transcript 证明这集不仅是成员互损：它实际上是一份 Tukutz 人物档案，既有成长和音乐品味，也有自信来源、家庭和创作分工。","recommendationCopy":"今天的主菜是 Tukutz：英文、品味、自信，以及对 Tablo 长达一整集的投诉。","backupAngle":"若用户想了解三人成团与早期历史，备用推荐 EP23。","sampleQueries":["今天想看 Tukutz","新粉怎么认识 Tukutz？","想看成员全英文互损"],"shareCardTitle":"Tukutz 全英文特别套餐","shareCardNote":"自信无限续杯，对 Tablo 的意见同样无限。","confidence":"High","youtubeUrl":"https://www.youtube.com/watch?v=h42-e-zUhlw","curation":{"hiddenQuestionZh":"Tukutz 到底是怎样的人；长期队友为什么能一边互损，一边这么信任彼此？","coreNeedPrimary":"Need_Connection","coreNeedSecondary":["Need_Belonging","Need_Curiosity","Need_Laughter"],"emotionalValidationZh":"关系里的亲密不一定表现得温柔安静；长久合作也可以通过共同品味、角色分工和毫不客气的玩笑建立安全感。","primaryOffer":"Offer_Company","secondaryOffers":["Offer_Laugh","Offer_Curiosity","Offer_FandomConnection"],"emotionalAftertasteZh":"会感觉更认识 Tukutz，也更能理解三个人为什么能成为同一个团队这么久。","transformationBeforeZh":"成员形象只是节目里的固定人设和笑话。","transformationAfterZh":"互损背后有共同历史、审美、家庭经验和对彼此角色的长期理解。","menuCategory":"Midnight Ramen","menuEmoji":"🍜","conversationEnergy":4,"cognitiveLoad":2,"emotionalIntensity":1,"bestServedWith":["吃饭","周末","新粉补课","想听成员互损时","需要背景陪伴时"],"recommendedWhen":["want_tukutz","new_fan","member_content","want_banter","casual_watching","need_company"],"avoidWhen":["Need_DeepReflection","dislike_long_interviews"],"curatorNoteZh":"这不是普通成员问答，而是一场通过全英文挑战、榜单争论和集中投诉慢慢显出人物层次的长访谈。它让 Tukutz 从梗变成一个有品味、家庭和自信来源的人。","whyTodayZh":"今天推荐它，因为你可能不需要被安慰，只想坐在三个老朋友旁边，听他们把彼此说得又坏又准确。","whyThisWorksZh":"长访谈给了人物足够空间，笑点来自熟悉度而不是陌生人的冒犯，因此能同时提供信息、陪伴和成员关系的安全感。","curatorPriority":4,"alternativeEpisodes":[23,16,26],"evidenceSummary":"Hey Tablo 首位嘉宾 Tukutz 接受全英文长访谈，从童年、学 DJ、家庭和成为 YouTuber，聊到电影、书、说唱歌手、K-pop 组合、自...","evidenceTimestamps":["00:00 Introducing the first and possibly last guest","00:12 The guest looks s..."],"confidence":"High","reviewStatus":"Draft"}},{"id":"hey_tablo_16","episodeNumber":16,"series":"HEY TABLO","title":"Absolutely BIASED Best K-POP Collabs EVER Playlist ft. Secret Backstories | H...","publishedDate":"2026-04-14","duration":"43:30","sourceUrl":"https://shows.acast.com/heytablo/episodes/heytablo-ep16","coreThemeZh":"K-pop 合作曲幕后与音乐策展","summaryZh":"Tablo 建立一张“绝对偏心”的合作歌单，分享 Born Hater、Stray Kids、SUGA、Hoshi、CL、Zico、RM、Taeyang 等合作幕后。","formatType":"playlist_backstory","mainTopics":["kpop","collaboration","songwriting","production","behind_the_scenes","playlist"],"bestForSituations":["kpop_fandom","music_discovery","creative_inspiration","want_backstories"],"emotionsBefore":["curious","excited","nostalgic"],"desiredEffects":["discover","inspiration","laugh","fandom_connection"],"toneTags":["enthusiastic","witty","insider","nostalgic"],"sensitiveTopics":[],"contentWarning":"","scores":{"funny":4,"comfort":4,"reflection":3,"energy":4,"attentionRequired":4,"backgroundFriendly":2,"emotionalIntensity":2,"newFanFriendly":5,"shareCardPotential":5},"memberOrGuestFocus":"Tablo｜多位 K-pop 合作艺人","editorNote":"适合喜欢 K-pop 合作曲、制作幕后或想建立歌单的人。粉丝信息密度高，也很容易延伸到听歌。","recommendationCopy":"今晚不只是选一集，而是顺便拿走一张带幕后故事的歌单。","backupAngle":"若用户只想听 Epik High 自家歌曲故事，备用推荐 EP26。","sampleQueries":["想听 K-pop 合作幕后","给我推荐一些合作曲","想知道 Tablo 和 RM/SUGA 的故事"],"shareCardTitle":"绝对偏心的合作歌单","shareCardNote":"偏心是主厨的合法调味料。","confidence":"High","youtubeUrl":"https://www.youtube.com/watch?v=jr-s6m3M73c","curation":{"hiddenQuestionZh":"一首合作曲背后，偶然、关系和反复磨合到底发生了什么？","coreNeedPrimary":"Need_Curiosity","coreNeedSecondary":["Need_CreativeInspiration","Need_Connection","Need_Energy"],"emotionalValidationZh":"好的合作不一定从完美计划开始；误会、偶然邀约和反复修改，也可以成为作品真正的化学反应。","primaryOffer":"Offer_Curiosity","secondaryOffers":["Offer_CreativeInspiration","Offer_Energy","Offer_FandomConnection"],"emotionalAftertasteZh":"会想重新打开这些合作曲，也更能听见歌名和阵容背后的关系与选择。","transformationBeforeZh":"合作歌曲只是把几个有名的人放在同一首歌里。","transformationAfterZh":"合作是信任、沟通、时机和创作方向不断协商出来的结果。","menuCategory":"Chef's Special","menuEmoji":"🍷","conversationEnergy":4,"cognitiveLoad":3,"emotionalIntensity":1,"bestServedWith":["整理歌单","通勤","创作时","想补 K-pop 幕后时","和粉丝朋友聊天时"],"recommendedWhen":["kpop_fandom","music_discovery","creative_inspiration","want_backstories","playlist_mood","want_collaboration_lore"],"avoidWhen":["Need_DeepComfort","Need_QuietLowEnergy"],"curatorNoteZh":"这集把偏心变成策展优势。它不假装客观，而是用当事人的沟通乌龙、方向磨合和合作契机，让用户获得只有创作者视角才能提供的听歌入口。","whyTodayZh":"今天推荐它，因为你可能不只是想听歌，而是想知道一首歌为什么会遇见这些人。","whyThisWorksZh":"每首合作曲都连接到一个具体关系或创作决定，用户会在幕后故事中重新建立对熟悉歌曲的好奇心。","curatorPriority":4,"alternativeEpisodes":[26,23,27],"evidenceSummary":"Tablo 建立一张“绝对偏心”的合作歌单，分享 Born Hater、Stray Kids、SUGA、Hoshi、CL、Zico、RM、Taeyang ...","evidenceTimestamps":["00:00 Absolutely Biased Best K-pop Collabs Ever","02:23 Born Hater","04:02 St..."],"confidence":"High","reviewStatus":"Draft"}},{"id":"hey_tablo_17","episodeNumber":17,"series":"HEY TABLO","title":"Why can't I stop buying STUPID THINGS? | Hey Tablo Ep. 17","publishedDate":"2026-04-21","duration":"45:26","sourceUrl":"https://shows.acast.com/heytablo/episodes/heytablo-ep17","coreThemeZh":"冲动购买、数字注意力与物品背后的理想生活","summaryZh":"Tablo 丢掉 Apple Watch 后开始寻找怀表，继而讨论 dumb phone、Jellycat、纪念日礼物、未来感家电和难以丢弃物品；核心逐渐从“想买什么”转向手机如何吞噬时间，以及物品为何承载身份、记忆和对另一种生活的想象。","formatType":"consumer_habit_reflection","mainTopics":["impulse_buying","consumerism","dumb_phone","doomscrolling","collecting","decluttering","gifts"],"bestForSituations":["impulse_shopping","tech_fatigue","decluttering","doomscrolling","want_relaxed_chat"],"emotionsBefore":["restless","bored","guilty","curious"],"desiredEffects":["laugh","reflection","validation","distraction"],"toneTags":["relatable","witty","reflective"],"sensitiveTopics":["consumer_anxiety","screen_time"],"contentWarning":"涉及消费冲动和屏幕时间焦虑，但不提供财务建议。","scores":{"funny":4,"comfort":4,"reflection":4,"energy":3,"attentionRequired":3,"backgroundFriendly":3,"emotionalIntensity":2,"newFanFriendly":4,"shareCardPotential":5},"memberOrGuestFocus":"Tablo｜家人｜科技与收藏","editorNote":"全文让这集从简单购物清单升级成“注意力和理想生活”主题。尤其适合明知东西没用却总想下单，或想降低手机使用的人。","recommendationCopy":"也许你想买的不是那个东西，而是它看起来承诺给你的时间、身份或另一种生活。","backupAngle":"若用户只想通过密集笑点减少烦躁，备用推荐 EP11。","sampleQueries":["为什么总想买没用的东西？","手机占了我太多时间","舍不得扔东西怎么办"],"shareCardTitle":"购物车里装的是哪一种生活？","shareCardNote":"先别结账，听听欲望真正想点什么。","confidence":"High","youtubeUrl":"https://www.youtube.com/watch?v=QQugvUh9fpU","curation":{"hiddenQuestionZh":"我为什么总想买一些并不真正需要的东西；是不是我就是缺乏自制力？","coreNeedPrimary":"Need_SelfUnderstanding","coreNeedSecondary":["Need_SelfAcceptance","Need_Perspective","Need_Clarity"],"emotionalValidationZh":"消费冲动不总是单纯贪心或自制力差；物品常常承载理想中的生活、注意力需求、纪念和关系记忆。","primaryOffer":"Offer_Reflection","secondaryOffers":["Offer_Validation","Offer_Perspective","Offer_SelfInsight"],"emotionalAftertasteZh":"会少一点道德化地责怪自己，也更容易分辨自己想买的是物品，还是它代表的那种生活。","transformationBeforeZh":"我不断买东西，说明我不够自律、很肤浅。","transformationAfterZh":"购买欲望可能在替我表达身份想象、情绪补偿或对记忆的依恋；先看见它，才有选择。","menuCategory":"Slow Brew","menuEmoji":"☕","conversationEnergy":3,"cognitiveLoad":4,"emotionalIntensity":2,"bestServedWith":["清理购物车时","又想冲动下单时","整理房间","想戒刷手机时"],"recommendedWhen":["impulse_shopping","tech_fatigue","decluttering","doomscrolling","object_attachment","want_relaxed_chat"],"avoidWhen":["Need_ImmediateBudgetPlan","Need_HighEnergyEscape"],"curatorNoteZh":"这集不把购物欲望变成道德问题。怀表、dumb phone、玩偶和家电不断暴露“我想成为怎样的人”“我舍不得什么”以及屏幕如何争夺注意力。","whyTodayZh":"今天推荐它，因为你可能不是真的需要再买一件东西，而是想更接近某种想象中的自己。","whyThisWorksZh":"节目一边自嘲消费合理化，一边把物品与身份、注意力、纪念和关系联系起来，让用户能在不被批判的情况下看见冲动来源。","curatorPriority":4,"alternativeEpisodes":[21,5,29],"evidenceSummary":"Tablo 丢掉 Apple Watch 后开始寻找怀表，继而讨论 dumb phone、Jellycat、纪念日礼物、未来感家电和难以丢弃物品；核心逐渐...","evidenceTimestamps":["00:00 I lost my Apple Watch—and it gets worse","00:56 The dumbest things I wa..."],"confidence":"High","reviewStatus":"Draft"}},{"id":"hey_tablo_18","episodeNumber":18,"series":"HEY TABLO","title":"POV: You can fly and time travel, but only if you do THIS | Hey Tablo Ep. 18","publishedDate":"2026-04-28","duration":"46:49","sourceUrl":"https://shows.acast.com/heytablo/episodes/heytablo-ep18","coreThemeZh":"荒诞超能力与高能想象游戏","summaryZh":"对 Reddit 上极其不实用的超能力进行分级，包括飞行、时间旅行、读心、传送到黑粉身边等，是纯度很高的脑洞喜剧。","formatType":"tier_list_comedy","mainTopics":["superpowers","reddit","imagination","marvel","absurd_humor"],"bestForSituations":["need_laugh","bored","commuting","casual_watching","want_chaos"],"emotionsBefore":["bored","tired","restless"],"desiredEffects":["laugh","distraction","energy","company"],"toneTags":["absurd","chaotic","high_energy","playful"],"sensitiveTopics":[],"contentWarning":"","scores":{"funny":5,"comfort":3,"reflection":2,"energy":5,"attentionRequired":2,"backgroundFriendly":4,"emotionalIntensity":1,"newFanFriendly":5,"shareCardPotential":5},"memberOrGuestFocus":"Tablo｜Reddit 脑洞","editorNote":"适合完全不想谈现实，只想把脑子交给荒诞设定的人。对专注力要求低，笑点密集。","recommendationCopy":"今天不解决现实问题。今天只判断夹紧屁股两小时后能不能飞。","backupAngle":"若用户想要稍微温和一点的随机脑洞，备用推荐 EP8。","sampleQueries":["给我一集最搞笑的","今天不想动脑","想看离谱超能力"],"shareCardTitle":"今日超能力：暂时忘记现实","shareCardNote":"本店不保证有用，只保证够离谱。","confidence":"High","youtubeUrl":"https://www.youtube.com/watch?v=3-ZDz4RUS5Q","curation":{"hiddenQuestionZh":"今天能不能什么都不解决，只玩一场完全没有后果的荒诞游戏？","coreNeedPrimary":"Need_Escape","coreNeedSecondary":["Need_Laughter","Need_Play","Need_Energy"],"emotionalValidationZh":"你不需要把所有空闲时间都变得有意义；低质量超能力和无用想象，也可以是有效的精神休息。","primaryOffer":"Offer_Laugh","secondaryOffers":["Offer_Escape","Offer_Energy","Offer_Play"],"emotionalAftertasteZh":"会像和朋友胡闹了一场，原本黏住脑袋的事情被打断几分钟。","transformationBeforeZh":"我很无聊、很烦，却连选择内容都觉得累。","transformationAfterZh":"一套无需现实投入的荒诞规则，能快速把注意力切换到轻松频道。","menuCategory":"Sweet Dessert","menuEmoji":"🍰","conversationEnergy":5,"cognitiveLoad":1,"emotionalIntensity":1,"bestServedWith":["通勤","等人","坏心情刚开始时","和朋友一起看","只想笑时"],"recommendedWhen":["need_laugh","bored","casual_watching","want_chaos","low_attention","need_distraction"],"avoidWhen":["Need_QuietComfort","Need_SeriousAdvice","sensory_overload"],"curatorNoteZh":"它是纯娱乐，但不是无价值。对已经没有脑力处理现实的人来说，一连串严格分析“烂超能力”的认真态度，反而提供了最干净的注意力转移。","whyTodayZh":"今天推荐它，因为你不需要把心情解释清楚；先去评选几个很烂的超能力就好。","whyThisWorksZh":"荒诞设定持续提供新鲜刺激，却没有现实风险和情绪后果，能快速中断反刍并制造共同笑点。","curatorPriority":5,"alternativeEpisodes":[8,11,29],"evidenceSummary":"对 Reddit 上极其不实用的超能力进行分级，包括飞行、时间旅行、读心、传送到黑粉身边等，是纯度很高的脑洞喜剧。","evidenceTimestamps":["00:00 Shitty Superpowers","00:20 Discovering r/shittysuperpowers","00:50 Upco..."],"confidence":"High","reviewStatus":"Draft"}},{"id":"hey_tablo_19","episodeNumber":19,"series":"HEY TABLO","title":"Best Korean Late Night Snacks World Cup | Hey Tablo Ep. 19","publishedDate":"2026-05-05","duration":"53:39","sourceUrl":"https://shows.acast.com/heytablo/episodes/heytablo-ep19","coreThemeZh":"韩国宵夜文化与食物陪伴","summaryZh":"用世界杯淘汰赛方式评选韩国最佳宵夜，从炸鸡、披萨、猪蹄、拉面到烤肠和零食，边吃边聊食物记忆。","formatType":"food_world_cup","mainTopics":["korean_food","late_night_snacks","world_cup","culture","eating"],"bestForSituations":["eating_alone","late_night","need_company","food_interest","casual_watching"],"emotionsBefore":["lonely","tired","happy","bored"],"desiredEffects":["company","laugh","comfort","discover"],"toneTags":["cozy","energetic","playful","sensory"],"sensitiveTopics":[],"contentWarning":"","scores":{"funny":5,"comfort":5,"reflection":2,"energy":4,"attentionRequired":2,"backgroundFriendly":5,"emotionalIntensity":1,"newFanFriendly":5,"shareCardPotential":5},"memberOrGuestFocus":"Tablo｜韩国宵夜","editorNote":"非常适合一个人吃饭、夜宵或做家务时播放。内容不用持续盯屏幕，也有强烈的“有人一起吃”陪伴感。","recommendationCopy":"今晚一个人吃也没关系，先让这一桌韩国宵夜把房间变热闹。","backupAngle":"若用户不想被食物勾起饥饿，备用推荐 EP29。","sampleQueries":["一个人吃饭看什么？","想看韩国美食","晚上需要热闹背景音"],"shareCardTitle":"今晚的主菜：韩国宵夜世界杯","shareCardNote":"烦恼先放旁边，炸鸡趁热。","confidence":"High","youtubeUrl":"https://www.youtube.com/watch?v=kj0NoJqWqnQ","curation":{"hiddenQuestionZh":"一个人吃饭的时候，能不能有人陪我把这顿饭变得热闹一点？","coreNeedPrimary":"Need_Company","coreNeedSecondary":["Need_Comfort","Need_Connection","Need_Laughter"],"emotionalValidationZh":"独自吃饭时想听见别人的声音并不奇怪；食物本来就是人用来分享记忆、争论和陪伴的方式。","primaryOffer":"Offer_Company","secondaryOffers":["Offer_Comfort","Offer_Laugh","Offer_Curiosity"],"emotionalAftertasteZh":"会觉得餐桌没那么空，甚至可能被他们讨论得突然很想吃一顿宵夜。","transformationBeforeZh":"我只是一个人随便吃点东西，今晚有点安静。","transformationAfterZh":"一场围绕食物的争论，也能让独处的一餐变成共享时刻。","menuCategory":"Midnight Ramen","menuEmoji":"🍜","conversationEnergy":4,"cognitiveLoad":1,"emotionalIntensity":1,"bestServedWith":["一个人吃饭","深夜宵夜","开车","做饭","和朋友一起点外卖"],"recommendedWhen":["eating_alone","late_night","need_company","food_interest","casual_watching","background_audio"],"avoidWhen":["Need_DeepReflection","do_not_want_food_content"],"curatorNoteZh":"这是陪饭能力最强的一集。世界杯赛制提供节奏，食物记忆提供温度，用户不需要持续专注也能随时重新加入对话。","whyTodayZh":"今天推荐它，因为你可能不缺一顿饭，只是希望吃饭的时候房间里有人热闹地说话。","whyThisWorksZh":"食物是低门槛的共同语言，淘汰赛争论让对话自然起伏，特别适合背景收听和独自用餐。","curatorPriority":5,"alternativeEpisodes":[12,15,29],"evidenceSummary":"用世界杯淘汰赛方式评选韩国最佳宵夜，从炸鸡、披萨、猪蹄、拉面到烤肠和零食，边吃边聊食物记忆。","evidenceTimestamps":["00:00 Late-night snacks advanced humanity","01:00 Korean late-night food cult..."],"confidence":"High","reviewStatus":"Draft"}},{"id":"hey_tablo_20","episodeNumber":20,"series":"HEY TABLO","title":"The MOST TOXIC Friendships you need to end right away | Hey Tablo Ep. 20","publishedDate":"2026-05-12","duration":"36:50","sourceUrl":"https://shows.acast.com/heytablo/episodes/heytablo-ep20","coreThemeZh":"有毒友谊、成长变化与关系边界","summaryZh":"通过粉丝投稿讨论账号被黑、冒充身份、因搬家和成长被指责、被朋友利用及家庭介入等背叛经历；Tablo 强调真正的朋友能够容纳彼此成长，也会在成功和失败时暴露关系的真实质量。","formatType":"friendship_advice_reaction","mainTopics":["toxic_friendship","boundaries","manipulation","friendship_breakup","growth","betrayal"],"bestForSituations":["friendship_conflict","one_sided_friendship","being_used","friendship_breakup","growing_apart"],"emotionsBefore":["hurt","confused","angry","lonely"],"desiredEffects":["advice","clarity","validation","comfort"],"toneTags":["direct","supportive","reflective","witty"],"sensitiveTopics":["manipulation","account_hacking","family_conflict","physical_discipline"],"contentWarning":"包含账号入侵、操控、家庭冲突、被打和关系决裂等投稿。","scores":{"funny":3,"comfort":4,"reflection":5,"energy":3,"attentionRequired":4,"backgroundFriendly":2,"emotionalIntensity":5,"newFanFriendly":4,"shareCardPotential":5},"memberOrGuestFocus":"Tablo｜粉丝友谊投稿｜Epik High 长期友情","editorNote":"全文比一般“断舍离朋友”内容更细：它区分朋友无法接受你成长、真正操控，以及随着人生自然变化而淡出的关系。","recommendationCopy":"你不需要为了让别人安心而停止成长。真正的朋友可能会不舍，但不会要求你缩小自己。","backupAngle":"若用户更需要重新建立成年人友谊，备用推荐 EP14。","sampleQueries":["朋友不希望我变好怎么办？","被朋友利用还要继续吗？","十几年友情结束是不是失败"],"shareCardTitle":"不是每段友情都要无限续单","shareCardNote":"真正的朋友不会要求你停止成长。","confidence":"High","youtubeUrl":"https://www.youtube.com/watch?v=N5D9oBxHJU4","curation":{"hiddenQuestionZh":"这段友情为什么让我越来越累；结束或疏远它，会不会说明我不够忠诚？","coreNeedPrimary":"Need_Boundaries","coreNeedSecondary":["Need_Validation","Need_Safety","Need_Courage"],"emotionalValidationZh":"被利用、冒充、控制或因为成长而被指责，确实会伤害关系；设立边界并不是对友情的背叛。","primaryOffer":"Offer_Validation","secondaryOffers":["Offer_PracticalAdvice","Offer_Perspective","Offer_Courage"],"emotionalAftertasteZh":"会更愿意相信自己的不适，也更能区分哪些关系值得修复、哪些需要距离或结束。","transformationBeforeZh":"离开一段友情会让我成为坏朋友，所以我应该继续忍。","transformationAfterZh":"真正的友情能够容纳成长；保护自己和结束伤害性的关系，也可以是负责任的选择。","menuCategory":"Comfort Soup","menuEmoji":"🥣","conversationEnergy":2,"cognitiveLoad":5,"emotionalIntensity":5,"bestServedWith":["友情冲突后","长期被利用时","想确认边界时","有可信任的人可以继续讨论时"],"recommendedWhen":["friendship_conflict","one_sided_friendship","being_used","friendship_breakup","growing_apart","need_boundaries"],"avoidWhen":["Need_LaughterOnly","Need_LightEscape","avoid_manipulation_or_betrayal_topics","acute_safety_crisis_without_support"],"curatorNoteZh":"这集先确认伤害，再讨论修复、疏远与结束，而不是要求用户为了“多年友情”无限忍耐。它的重点是让成长和边界获得正当性。","whyTodayZh":"今天推荐它，因为你可能已经花太久证明自己是一个好朋友，却没有问这段关系有没有好好对待你。","whyThisWorksZh":"具体投稿让账号入侵、利用、身份冒充和成长冲突变得可识别，节目再用一致标准区分正常变化与持续伤害。","curatorPriority":5,"alternativeEpisodes":[13,14,25],"evidenceSummary":"通过粉丝投稿讨论账号被黑、冒充身份、因搬家和成长被指责、被朋友利用及家庭介入等背叛经历；Tablo 强调真正的朋友能够容纳彼此成长，也会在成功和失败时暴露...","evidenceTimestamps":["00:00 Why are there so many friendship breakups?","02:36 My friend hacked my ..."],"confidence":"High","reviewStatus":"Draft"}},{"id":"hey_tablo_21","episodeNumber":21,"series":"HEY TABLO","title":"Revealing the DAILY ROUTINES of SUCCESSFUL people | Hey Tablo Ep. 21","publishedDate":"2026-05-19","duration":"49:11","sourceUrl":"https://shows.acast.com/heytablo/episodes/heytablo-ep21","coreThemeZh":"效率神话、日常结构与适合自己的节奏","summaryZh":"比较名人、作家、偶像和 Epik High 成员的每日作息，在吐槽极端自律的同时讨论结构、措辞和现实可持续性。","formatType":"routine_comparison","mainTopics":["productivity","daily_routine","discipline","work_life","kpop_idol"],"bestForSituations":["productivity","work_stress","need_structure","feeling_unproductive"],"emotionsBefore":["overwhelmed","guilty","curious","unmotivated"],"desiredEffects":["reflection","motivation","laugh","validation"],"toneTags":["witty","practical","reflective"],"sensitiveTopics":[],"contentWarning":"","scores":{"funny":4,"comfort":3,"reflection":4,"energy":3,"attentionRequired":3,"backgroundFriendly":3,"emotionalIntensity":2,"newFanFriendly":4,"shareCardPotential":5},"memberOrGuestFocus":"Tablo｜Mithra｜Tukutz｜名人作息","editorNote":"适合被“完美晨间 routine”压得喘不过气，或想建立日常结构但不想走极端的人。","recommendationCopy":"你不需要凌晨两点半起床，才算认真生活。适合你的节奏才是可以长期续杯的节奏。","backupAngle":"若用户需要更直接的职涯和生活建议，备用推荐 EP25。","sampleQueries":["为什么别人都那么自律？","想建立日常 routine","我每天都觉得效率很低"],"shareCardTitle":"自律套餐不含凌晨两点半起床","shareCardNote":"好的作息应该能吃得下，也能坚持。","confidence":"High","youtubeUrl":"https://www.youtube.com/watch?v=VtspPDHCBMQ","curation":{"hiddenQuestionZh":"为什么别人的自律像标准答案，而我怎么都做不到；是不是我太懒？","coreNeedPrimary":"Need_SelfAcceptance","coreNeedSecondary":["Need_Structure","Need_Perspective","Need_Release"],"emotionalValidationZh":"模仿名人的极端作息失败，并不证明你懒；真正有用的日常结构应该能被现实长期承受。","primaryOffer":"Offer_Perspective","secondaryOffers":["Offer_PracticalAdvice","Offer_Validation","Offer_Laugh"],"emotionalAftertasteZh":"会少一点效率羞耻，并更愿意设计一套符合自己生活的简单节奏。","transformationBeforeZh":"只有早起、极端自律和满格日程才算成功。","transformationAfterZh":"结构的价值在于可持续和减少决策，不在于表演得像某个成功人士。","menuCategory":"Slow Brew","menuEmoji":"☕","conversationEnergy":3,"cognitiveLoad":3,"emotionalIntensity":2,"bestServedWith":["周日晚上","计划新一周","拖延后","被效率内容刺激后","工作压力大时"],"recommendedWhen":["productivity","work_stress","need_structure","feeling_unproductive","routine_reset","productivity_shame"],"avoidWhen":["Need_HighEnergyMotivation","Need_PureEscape"],"curatorNoteZh":"节目一边拆解夸张的名人作息，一边保留结构本身的价值。它不会让用户复制一张新的完美日程，而是把重点转向措辞、现实条件和可持续性。","whyTodayZh":"今天推荐它，因为你可能不需要更狠地管理自己，而是需要一套不会让你每天都失败的节奏。","whyThisWorksZh":"通过比较极端日程与成员真实作息，节目把效率神话拉回生活尺度，并说明语言和结构如何影响行动感受。","curatorPriority":4,"alternativeEpisodes":[22,25,17],"evidenceSummary":"比较名人、作家、偶像和 Epik High 成员的每日作息，在吐槽极端自律的同时讨论结构、措辞和现实可持续性。","evidenceTimestamps":["00:00 Famous daily routines","01:32 Mark Wahlberg’s 2:30 a.m. routine","04:48..."],"confidence":"High","reviewStatus":"Draft"}},{"id":"hey_tablo_22","episodeNumber":22,"series":"HEY TABLO","title":"Songs that will make you CRUSH your exams, job interviews, and workouts | Hey...","publishedDate":"2026-05-26","duration":"44:09","sourceUrl":"https://shows.acast.com/heytablo/episodes/heytablo-ep22","coreThemeZh":"临场信心、音乐能量与允许多种情绪共存","summaryZh":"Tablo 为考试、面试、演出和运动建立电影原声高能歌单，从《教父》、Rocky、《Skyfall》到 Disney、Queen 等歌曲，说明音乐如何提供自信；同时强调真正的力量不是压掉悲伤，而是把悲伤、孤独和痛苦一起转化成行动能量。","formatType":"motivational_playlist","mainTopics":["motivation","movie_soundtracks","exams","job_interview","workout","self_confidence","playlist"],"bestForSituations":["study_stress","job_interview","workout","big_day","need_confidence","performance_anxiety"],"emotionsBefore":["anxious","unmotivated","nervous","down"],"desiredEffects":["motivation","energy","confidence","discover"],"toneTags":["energetic","uplifting","enthusiastic","playful"],"sensitiveTopics":["performance_pressure","low_mood"],"contentWarning":"包含少量关于低落和压力的表达；核心为娱乐性动力歌单。","scores":{"funny":4,"comfort":4,"reflection":3,"energy":5,"attentionRequired":2,"backgroundFriendly":5,"emotionalIntensity":2,"newFanFriendly":5,"shareCardPotential":5},"memberOrGuestFocus":"Tablo｜Haru｜电影原声歌单","editorNote":"全文确认它是最适合短期“上场前”需求的一集。它不要求用户先相信自己，而是用音乐、电影角色和夸张仪式感先把身体状态拉起来。","recommendationCopy":"自信还没到也没关系。先把歌单放大声一点，让身体比焦虑早一步走进考场或会议室。","backupAngle":"若用户面对的是失败后的长期重建，而非临场紧张，备用推荐 EP2。","sampleQueries":["明天考试很紧张","面试前看什么？","演出前需要一点自信"],"shareCardTitle":"上场前的高能加餐","shareCardNote":"先把音量调高，再把自己送上场。","confidence":"High","youtubeUrl":"https://www.youtube.com/watch?v=2gNxaIb1rdw","curation":{"hiddenQuestionZh":"在考试、面试或上场之前，我能不能先让自己进入“我做得到”的状态？","coreNeedPrimary":"Need_Confidence","coreNeedSecondary":["Need_Courage","Need_Energy","Need_Company"],"emotionalValidationZh":"临场前需要一点仪式感和外部能量很正常；音乐可以帮助身体进入行动模式，而不是证明你不够自信。","primaryOffer":"Offer_Energy","secondaryOffers":["Offer_Motivation","Offer_Company","Offer_Curiosity"],"emotionalAftertasteZh":"不会解决所有焦虑，但会更像已经穿好装备，可以去做下一件事。","transformationBeforeZh":"我还没准备好，必须先把焦虑完全消除才能开始。","transformationAfterZh":"我可以带着紧张上场，用音乐和仪式感先把行动启动。","menuCategory":"Chef's Special","menuEmoji":"🍷","conversationEnergy":5,"cognitiveLoad":1,"emotionalIntensity":2,"bestServedWith":["考试前","面试路上","运动前","上台前","需要立刻行动时"],"recommendedWhen":["study_stress","job_interview","workout","big_day","need_confidence","performance_anxiety"],"avoidWhen":["Need_QuietComfort","Need_DeepProcessing","sensory_overload"],"curatorNoteZh":"这集不长篇分析焦虑，而是像赛前朋友一样直接把用户送进行动状态。电影原声和夸张角色代入把抽象鼓励变成身体能感受到的节奏。","whyTodayZh":"今天推荐它，因为你不需要等到完全不紧张；先给自己一首能够走进场上的歌。","whyThisWorksZh":"音乐天然能改变唤醒水平，节目又把不同任务配到具体电影情境，让用户更容易建立自己的临场仪式。","curatorPriority":5,"alternativeEpisodes":[2,16,21],"evidenceSummary":"Tablo 为考试、面试、演出和运动建立电影原声高能歌单，从《教父》、Rocky、《Skyfall》到 Disney、Queen 等歌曲，说明音乐如何提供...","evidenceTimestamps":["00:00 Movie soundtrack bangers that make you crush it","00:40 Why movie sound..."],"confidence":"High","reviewStatus":"Draft"}},{"id":"hey_tablo_23","episodeNumber":23,"series":"HEY TABLO","title":"POV: you're a celebrity and need to fix your own wikipedia page | Hey Tablo E...","publishedDate":"2026-06-02","duration":"47:56","sourceUrl":"https://shows.acast.com/heytablo/episodes/heytablo-ep23","coreThemeZh":"Epik High 成团史、成员初见与身份纠错","summaryZh":"Tablo 逐条修正 Wikipedia 中的 Epik High 信息，并延伸出与 Mithra、Tukutz 初见、成团、制作分工和早年奋斗的故事。","formatType":"history_factcheck","mainTopics":["epik_high_history","members","formation","production","wikipedia","fandom_lore"],"bestForSituations":["new_fan","epik_high_history","want_member_stories","nostalgia"],"emotionsBefore":["curious","nostalgic","happy"],"desiredEffects":["discover","laugh","fandom_connection","company"],"toneTags":["candid","chaotic","nostalgic","banter"],"sensitiveTopics":[],"contentWarning":"","scores":{"funny":5,"comfort":4,"reflection":3,"energy":4,"attentionRequired":4,"backgroundFriendly":3,"emotionalIntensity":2,"newFanFriendly":5,"shareCardPotential":5},"memberOrGuestFocus":"Tablo｜Mithra｜Tukutz｜成团历史","editorNote":"新粉入门和老粉补 lore 都非常合适。事实信息密集，同时保留成员互损和早期荒唐故事。","recommendationCopy":"今天不只是看节目，是把 Epik High 的起源故事重新端上桌。","backupAngle":"若用户更关心歌曲制作故事，备用推荐 EP26。","sampleQueries":["Epik High 怎么组成的？","想听成员第一次见面的故事","新粉从哪一集开始"],"shareCardTitle":"Epik High 起源菜单","shareCardNote":"三个人是怎么误打误撞坐到同一桌的。","confidence":"High","youtubeUrl":"https://www.youtube.com/watch?v=eDLxvdPd98k","curation":{"hiddenQuestionZh":"Epik High 三个人最初到底怎么成为一个团队；真实故事为什么和百科不一样？","coreNeedPrimary":"Need_Connection","coreNeedSecondary":["Need_Belonging","Need_Curiosity","Need_Nostalgia"],"emotionalValidationZh":"一个长期团队并不一定从完美契合开始；误解、角色摸索和共同熬过早期混乱，也能慢慢形成归属。","primaryOffer":"Offer_FandomConnection","secondaryOffers":["Offer_Curiosity","Offer_Company","Offer_Laugh"],"emotionalAftertasteZh":"会感觉自己像翻完一本带注释的老相册，更靠近成员和团队历史。","transformationBeforeZh":"成团史只是几个日期和百科事实。","transformationAfterZh":"团队是由初见误解、具体分工、早年困难和长期共同记忆长出来的关系。","menuCategory":"Midnight Ramen","menuEmoji":"🍜","conversationEnergy":4,"cognitiveLoad":3,"emotionalIntensity":1,"bestServedWith":["新粉补课","整理旧照片","周末","想听成员故事时","和粉丝朋友一起看"],"recommendedWhen":["new_fan","epik_high_history","want_member_stories","nostalgia","fandom_connection","want_banter"],"avoidWhen":["Need_DeepEmotionalSupport","not_interested_in_group_history"],"curatorNoteZh":"Wikipedia 纠错只是结构，真正的内容是三个人初见、成团和分工如何在混乱中形成。它把公开履历重新变回有误会、有笑点的人类故事。","whyTodayZh":"今天推荐它，因为你可能不是想记住更多资料，而是想知道这三个人为什么会一直走在一起。","whyThisWorksZh":"百科的冷事实和成员记忆之间不断出现落差，用户因此获得比时间线更有温度的团队理解。","curatorPriority":4,"alternativeEpisodes":[15,26,1],"evidenceSummary":"Tablo 逐条修正 Wikipedia 中的 Epik High 信息，并延伸出与 Mithra、Tukutz 初见、成团、制作分工和早年奋斗的故事。","evidenceTimestamps":["00:00 Wikipedia got Epik High wrong","01:14 When Epik High was actually forme..."],"confidence":"High","reviewStatus":"Draft"}},{"id":"hey_tablo_24","episodeNumber":24,"series":"HEY TABLO","title":"Top 10 Movies To Watch BEFORE You Get Old ft. Tablo’s Letterboxd | Hey Tablo ...","publishedDate":"2026-06-09","duration":"53:01","sourceUrl":"https://shows.acast.com/heytablo/episodes/heytablo-ep24","coreThemeZh":"电影作为成长、心碎与人生选择的间接答案","summaryZh":"Tablo 根据 Letterboxd 清单挑选“变老前值得看”的电影，以《千与千寻》谈不理想环境中的投入，以《美丽心灵的永恒阳光》谈心碎与失去，再延伸到工作、家庭、野心、卓越、AI 和为重要的人坚持。","formatType":"movie_recommendation_reflection","mainTopics":["movies","heartbreak","work_ethic","ambition","family","growth","letterboxd"],"bestForSituations":["movie_night","heartbreak","creative_ambition","need_reflection","feeling_lost"],"emotionsBefore":["sad","curious","nostalgic","confused"],"desiredEffects":["discover","reflection","comfort","inspiration"],"toneTags":["thoughtful","warm","opinionated","witty"],"sensitiveTopics":["heartbreak","homelessness_in_film","family_pressure"],"contentWarning":"讨论心碎、失去、家庭压力及部分电影中的沉重情节；推荐可能包含剧情提示。","scores":{"funny":4,"comfort":4,"reflection":5,"energy":3,"attentionRequired":4,"backgroundFriendly":2,"emotionalIntensity":4,"newFanFriendly":5,"shareCardPotential":5},"memberOrGuestFocus":"Tablo｜电影片单｜Haru｜Mithra/Tukutz","editorNote":"全文显示它不只是一份 Top 10：每部电影都被重新解释成某种人生问题的入口，特别适合不想直接接受建议、但愿意通过故事整理情绪的人。","recommendationCopy":"有些问题不需要正面回答。先看一部电影，让它替你把心碎、野心或成长演出来。","backupAngle":"若用户需要直接约会判断，备用推荐 EP9；需要综合人生建议则推荐 EP25。","sampleQueries":["失恋后看什么电影？","变老前应该看哪些电影？","想通过电影整理人生"],"shareCardTitle":"有些答案藏在片尾字幕之后","shareCardNote":"今晚先让电影替你说。","confidence":"High","youtubeUrl":"https://www.youtube.com/watch?v=5K8bVTnZXQQ","curation":{"hiddenQuestionZh":"我不想直接谈自己的问题，能不能先借电影里的别人，绕路理解自己？","coreNeedPrimary":"Need_Perspective","coreNeedSecondary":["Need_Reflection","Need_SafeDistance","Need_Inspiration"],"emotionalValidationZh":"暂时不想正面分析自己的心碎、工作或梦想，不代表你在逃避；故事可以提供一段安全距离，让情绪更容易被看见。","primaryOffer":"Offer_Perspective","secondaryOffers":["Offer_Reflection","Offer_Curiosity","Offer_Comfort"],"emotionalAftertasteZh":"会想重新打开几部电影，也可能在别人的故事里找到一种描述自己处境的新语言。","transformationBeforeZh":"我现在无法直接面对自己的故事，也不知道该怎么整理。","transformationAfterZh":"我可以先借角色和电影建立距离，再慢慢理解自己的失去、选择和愿望。","menuCategory":"Slow Brew","menuEmoji":"☕","conversationEnergy":2,"cognitiveLoad":4,"emotionalIntensity":3,"bestServedWith":["周日下午","看完电影后","心碎但不想被直接分析时","创作低潮","一个人散步"],"recommendedWhen":["movie_night","heartbreak","creative_ambition","feeling_lost","need_reflection","need_safe_distance"],"avoidWhen":["Need_LaughterOnly","Need_LowCognitiveLoad","avoid_movie_spoilers"],"curatorNoteZh":"这集最独特的是“间接疗愈”。它不要求用户说出自己的故事，而是通过电影中的不理想环境、失去和梦想，提供可以借用的视角。","whyTodayZh":"今天推荐它，因为你可能还不想谈自己；先借一部电影，把自己的问题放远一点看。","whyThisWorksZh":"故事和角色提供了情绪距离，用户能先讨论别人的选择，再安全地把新的理解带回自己身上。","curatorPriority":5,"alternativeEpisodes":[3,4,25],"evidenceSummary":"Tablo 根据 Letterboxd 清单挑选“变老前值得看”的电影，以《千与千寻》谈不理想环境中的投入，以《美丽心灵的永恒阳光》谈心碎与失去，再延伸到...","evidenceTimestamps":["00:00 Building the ultimate movie list","02:39 Spirited Away and unexpected w..."],"confidence":"High","reviewStatus":"Draft"}},{"id":"hey_tablo_25","episodeNumber":25,"series":"HEY TABLO","title":"Help! I don't know what to do with my life | Hey Tablo Ep. 25","publishedDate":"2026-06-16","duration":"53:52","sourceUrl":"https://shows.acast.com/heytablo/episodes/heytablo-ep25","coreThemeZh":"未来迷茫、职业选择、家庭与创造力","summaryZh":"广泛的人生建议集，涵盖不知道梦想和职业、青少年育儿、英语学习、职场同事、订婚、年龄、婚姻和 hustle culture 中的创造力。","formatType":"life_advice_session","mainTopics":["career","future","parenting","english_learning","workplace","marriage","aging","creativity"],"bestForSituations":["career_uncertainty","feeling_lost","workplace_conflict","turning_30","creative_burnout"],"emotionsBefore":["confused","anxious","overwhelmed","insecure"],"desiredEffects":["advice","comfort","reflection","motivation"],"toneTags":["warm","practical","candid","supportive"],"sensitiveTopics":["career_pressure","family","parenting","relationship_decisions"],"contentWarning":"包含职业、家庭、育儿和婚姻议题；建议为个人经验而非专业意见。","scores":{"funny":3,"comfort":5,"reflection":5,"energy":3,"attentionRequired":4,"backgroundFriendly":2,"emotionalIntensity":4,"newFanFriendly":5,"shareCardPotential":5},"memberOrGuestFocus":"Tablo｜粉丝人生提问","editorNote":"最适合“我不知道人生下一步做什么”的主推荐。议题广，但核心一致：不用提前知道全部答案，可以通过尝试先排除不适合的路。","recommendationCopy":"不知道未来要做什么，不代表你没有未来。先试一点、排除一点，方向会慢慢出现。","backupAngle":"若用户的核心是年龄与追星羞耻，备用推荐 EP14。","sampleQueries":["我不知道以后做什么","感觉别人都在前进","三十岁很害怕","工作同事让我崩溃"],"shareCardTitle":"人生没有固定套餐","shareCardNote":"先试一道不确定的菜，也比饿着等完美答案好。","confidence":"High","youtubeUrl":"https://www.youtube.com/watch?v=sHS1z9Pr4v8","curation":{"hiddenQuestionZh":"我还不知道梦想、职业和人生方向，是不是已经落后了？","coreNeedPrimary":"Need_Clarity","coreNeedSecondary":["Need_Hope","Need_SelfAcceptance","Need_PracticalDirection"],"emotionalValidationZh":"不知道梦想并不罕见，也不代表人生已经失败；方向常常来自尝试、排除和允许自己改变。","primaryOffer":"Offer_PracticalAdvice","secondaryOffers":["Offer_Perspective","Offer_Hope","Offer_Validation"],"emotionalAftertasteZh":"不会突然得到唯一答案，但会更愿意通过下一次尝试收集关于自己的证据。","transformationBeforeZh":"我必须先想清楚终极目标，才能开始走正确的人生。","transformationAfterZh":"方向可以在行动中逐渐出现；年龄不是进度条，排除不适合的路也是前进。","menuCategory":"Chef's Special","menuEmoji":"🍷","conversationEnergy":3,"cognitiveLoad":5,"emotionalIntensity":3,"bestServedWith":["毕业或转职期","三十岁焦虑","创意倦怠","做人生计划时","愿意认真听建议时"],"recommendedWhen":["career_uncertainty","feeling_lost","turning_30","creative_burnout","workplace_conflict","do_not_know_dream"],"avoidWhen":["Need_LaughterOnly","Need_NoAdvice","Need_LowCognitiveLoad"],"curatorNoteZh":"它不提供一条“找到梦想”的公式，而是允许不知道，并用多类人生问题不断强调：行动、试错和留出空间，比对统一进度表更有用。","whyTodayZh":"今天推荐它，因为你不必先知道一生要去哪里；先用下一次尝试，排除一条不适合的路。","whyThisWorksZh":"节目把宏大的“人生方向”拆成职业尝试、年龄、关系和创造力等具体问题，降低必须一次想清楚全部人生的压力。","curatorPriority":5,"alternativeEpisodes":[14,6,21],"evidenceSummary":"广泛的人生建议集，涵盖不知道梦想和职业、青少年育儿、英语学习、职场同事、订婚、年龄、婚姻和 hustle culture 中的创造力。","evidenceTimestamps":["00:00 Life-advice questions begin","01:20 What if I do not know my dream or f..."],"confidence":"High","reviewStatus":"Draft"}},{"id":"hey_tablo_26","episodeNumber":26,"series":"HEY TABLO","title":"Tablo reveals SECRET LORE behind Epik High's biggest hits ft. Jensen Huang | ...","publishedDate":"2026-06-23","duration":"1:02:43","sourceUrl":"https://shows.acast.com/heytablo/episodes/heytablo-ep26","coreThemeZh":"Epik High 代表作的风险、坚持与隐藏制作故事","summaryZh":"以 Jensen Huang 写下“Love Love Love”的新闻开场，Tablo 选择十首有未公开故事、且曾证明质疑者错误的 Epik High 代表作；从《Fan》的跑步舞、《Peace Day》的零预算与擅自换主打，到其他经典歌曲，串联创作风险、团队分歧和职业转折。","formatType":"song_lore_retrospective","mainTopics":["epik_high_songs","songwriting","production","creative_risk","career_history","behind_the_scenes"],"bestForSituations":["epik_high_fandom","music_discovery","creative_inspiration","want_song_lore","new_fan"],"emotionsBefore":["curious","nostalgic","excited","inspired"],"desiredEffects":["discover","inspiration","fandom_connection","reflection"],"toneTags":["insider","nostalgic","witty","reflective"],"sensitiveTopics":["career_failure","industry_conflict"],"contentWarning":"涉及早期事业失败、公司分歧和创作压力，整体为鼓舞型幕后故事。","scores":{"funny":5,"comfort":4,"reflection":5,"energy":4,"attentionRequired":4,"backgroundFriendly":2,"emotionalIntensity":3,"newFanFriendly":5,"shareCardPotential":5},"memberOrGuestFocus":"Tablo｜Mithra｜Tukutz｜Epik High 代表作","editorNote":"完整 transcript 让它成为 Hey Tablo 内容库里最强的 Epik High 核心集之一。每首歌不仅有 lore，还对应一次冒险、分歧或“差点做错但最终坚持”的职业选择。","recommendationCopy":"今晚听的不只是十首熟悉的歌，而是它们差一点没有成为现在样子的那些瞬间。","backupAngle":"若用户想听跨团合作幕后，备用推荐 EP16；想先了解成团历史则推荐 EP23。","sampleQueries":["想听 Epik High 歌曲幕后","Fan 跑步舞怎么来的？","Peace Day 为什么差点不是主打"],"shareCardTitle":"十道招牌菜，十个差点没发生的故事","shareCardNote":"熟悉的味道，第一次公开的配方。","confidence":"High","youtubeUrl":"https://www.youtube.com/watch?v=i6uDmcRx6Wk","curation":{"hiddenQuestionZh":"当别人都不理解甚至嘲笑我的创作选择时，我还该相信自己的判断吗？","coreNeedPrimary":"Need_CreativeCourage","coreNeedSecondary":["Need_CreativeInspiration","Need_Validation","Need_Perspective"],"emotionalValidationZh":"有些后来成为代表作的决定，在当时并没有获得理解；面对质疑并不自动说明你的判断错误。","primaryOffer":"Offer_CreativeInspiration","secondaryOffers":["Offer_Perspective","Offer_Curiosity","Offer_FandomConnection"],"emotionalAftertasteZh":"会重新相信创作判断和限制条件都可能成为风格的一部分，也更想回去听那些歌。","transformationBeforeZh":"如果身边的人都不看好，说明我最好选择更安全的答案。","transformationAfterZh":"创作突破常常需要先承担不确定性；限制、嘲笑和分歧也可能迫使能力与身份成形。","menuCategory":"Chef's Special","menuEmoji":"🍷","conversationEnergy":4,"cognitiveLoad":4,"emotionalIntensity":2,"bestServedWith":["创作被否定后","整理歌单","想了解歌曲幕后时","做高风险选择前"],"recommendedWhen":["creative_inspiration","want_song_lore","epik_high_fandom","music_discovery","self_doubt","creative_risk"],"avoidWhen":["Need_LowCognitiveLoad","Need_PureEscape"],"curatorNoteZh":"这是歌曲 lore，也是关于创作风险的一集。预算不足、成员分歧和外界质疑没有被包装成传奇，而是展示团队如何在不确定中建立自己的能力。","whyTodayZh":"今天推荐它，因为你可能需要的不是所有人同意，而是重新记得自己为什么做出那个选择。","whyThisWorksZh":"每首歌的幕后故事都把成果连接到一个当时并不安全的决定，用户因此能从具体创作史中获得可相信的勇气。","curatorPriority":5,"alternativeEpisodes":[6,16,23],"evidenceSummary":"以 Jensen Huang 写下“Love Love Love”的新闻开场，Tablo 选择十首有未公开故事、且曾证明质疑者错误的 Epik High ...","evidenceTimestamps":["00:00 Jensen Huang, KBBQ, and the “Love Love Love” mystery","01:59 Tablo’s to..."],"confidence":"High","reviewStatus":"Draft"}},{"id":"hey_tablo_27","episodeNumber":27,"series":"HEY TABLO","title":"POV: You predicted her Oscar and CHASE INFINITI shows up w/ ATEEZ?! | Hey Tab...","publishedDate":"2026-06-30","duration":"1:06:25","sourceUrl":"https://shows.acast.com/heytablo/episodes/heytablo-ep27","coreThemeZh":"粉丝身份、跨界合作与年轻创作者成长","summaryZh":"Chase Infiniti 与 ATEEZ 成员 Hongjoong、Mingi 同场，聊合作 MV、长期粉丝经历、表演、试镜、练习生故事、焦虑和职业成长。","formatType":"guest_interview","mainTopics":["ateez","acting","fandom","dance","career","collaboration","guest"],"bestForSituations":["ateez_fandom","creative_career","new_opportunity","want_guest_chemistry"],"emotionsBefore":["excited","curious","nervous","inspired"],"desiredEffects":["inspiration","discover","company","laugh"],"toneTags":["warm","energetic","supportive","fan_culture"],"sensitiveTopics":[],"contentWarning":"","scores":{"funny":4,"comfort":4,"reflection":4,"energy":4,"attentionRequired":4,"backgroundFriendly":2,"emotionalIntensity":2,"newFanFriendly":5,"shareCardPotential":5},"memberOrGuestFocus":"Chase Infiniti｜Hongjoong｜Mingi｜Tablo","editorNote":"适合 ATEEZ 粉丝、演员或创作者，也适合想看“粉丝成为合作伙伴”的实现感。嘉宾化学反应和职业故事兼具。","recommendationCopy":"有时候你排队买票的那一天，会在很久以后变成你坐在合作现场的一天。","backupAngle":"若用户更需要个人职业迷茫建议，备用推荐 EP25。","sampleQueries":["想看 ATEEZ 嘉宾","粉丝真的能进入行业吗？","面对大机会很紧张怎么办"],"shareCardTitle":"从观众席到合作桌","shareCardNote":"曾经追过的光，也可能照进自己的工作。","confidence":"High","youtubeUrl":"https://www.youtube.com/watch?v=FZqFR6YLaV8","curation":{"hiddenQuestionZh":"我喜欢了很久的东西，真的可能和未来的能力、工作与机会连起来吗？","coreNeedPrimary":"Need_Hope","coreNeedSecondary":["Need_Inspiration","Need_Belonging","Need_Courage"],"emotionalValidationZh":"长期做粉丝、反复练习或走过不直线的职业路径，并不一定是绕路；兴趣积累也可能成为你与机会相遇时的能力。","primaryOffer":"Offer_Hope","secondaryOffers":["Offer_CreativeInspiration","Offer_Company","Offer_FandomConnection"],"emotionalAftertasteZh":"会觉得梦想不再只是远处的身份，而是由已经投入的兴趣、练习和关系一点点组成。","transformationBeforeZh":"我的喜欢只是爱好，和真正的职业机会之间隔得太远。","transformationAfterZh":"长期兴趣能够转化成语言、判断和能力；机会出现时，过去的喜欢可能已经在为我准备。","menuCategory":"Chef's Special","menuEmoji":"🍷","conversationEnergy":4,"cognitiveLoad":3,"emotionalIntensity":2,"bestServedWith":["等待机会时","试镜或申请后","粉丝身份焦虑时","想看嘉宾化学反应时"],"recommendedWhen":["ateez_fandom","creative_career","new_opportunity","long_term_fandom","want_guest_chemistry","career_hope"],"avoidWhen":["Need_QuietLowEnergy","not_interested_in_guests_or_kpop"],"curatorNoteZh":"嘉宾阵容提供新鲜感，但情感核心是“喜欢如何变成能力”。长期粉丝经历、表演与职业成长互相连接，让非线性的机会显得具体而可信。","whyTodayZh":"今天推荐它，因为你过去认真喜欢过的东西，可能不是旁枝，而是未来机会能够认出你的方式。","whyThisWorksZh":"嘉宾亲身经历把粉丝、练习、试镜和合作串成同一条路径，能让用户看到兴趣积累如何在意外时刻转化为职业资源。","curatorPriority":4,"alternativeEpisodes":[16,22,26],"evidenceSummary":"Chase Infiniti 与 ATEEZ 成员 Hongjoong、Mingi 同场，聊合作 MV、长期粉丝经历、表演、试镜、练习生故事、焦虑和职业成长。","evidenceTimestamps":["00:00 Chase Infiniti and ATEEZ join Hey Tablo","00:48 The collaboration we di..."],"confidence":"High","reviewStatus":"Draft"}},{"id":"hey_tablo_28","episodeNumber":28,"series":"HEY TABLO","title":"K-pop SMASH HITS that feature GHOSTS?! (KPDH Golden, BTS Wings) | Hey Tablo E...","publishedDate":"2026-07-07","duration":"42:50","sourceUrl":"https://shows.acast.com/heytablo/episodes/heytablo-ep28","coreThemeZh":"K-pop 鬼故事、录音室都市传说与幽默惊吓","summaryZh":"收集 K-pop 录音和 MV 中的鬼故事，从 Golden、BTS Wings、BIGBANG 到 Epik High 亲历，以轻喜剧方式讲悬疑和灵异。","formatType":"themed_story_collection","mainTopics":["kpop","ghost_stories","recording_studio","urban_legend","playlist"],"bestForSituations":["want_spooky_fun","kpop_fandom","halloween","casual_watching"],"emotionsBefore":["curious","excited","bored"],"desiredEffects":["laugh","discover","thrill","company"],"toneTags":["spooky","witty","playful","storytelling"],"sensitiveTopics":["paranormal","ghost_stories","sleep_paralysis"],"contentWarning":"包含鬼故事、睡眠瘫痪和悬疑描述；害怕灵异内容时不建议主推。","scores":{"funny":4,"comfort":3,"reflection":3,"energy":4,"attentionRequired":4,"backgroundFriendly":2,"emotionalIntensity":3,"newFanFriendly":5,"shareCardPotential":5},"memberOrGuestFocus":"Tablo｜K-pop 都市传说｜Epik High 经历","editorNote":"适合喜欢灵异但不想太恐怖的人。重点是音乐幕后和故事感，惊吓被大量笑点中和。","recommendationCopy":"今晚来一道微辣鬼故事：会起鸡皮疙瘩，但主厨保证继续讲笑话。","backupAngle":"若用户怕灵异题材，备用推荐 EP18。","sampleQueries":["想听 K-pop 鬼故事","想看不太恐怖的灵异内容","录音室有什么都市传说"],"shareCardTitle":"K-pop 鬼故事微辣套餐","shareCardNote":"有一点阴森，配很多笑声。","confidence":"High","youtubeUrl":"https://www.youtube.com/watch?v=zCrkXjPLfN0","curation":{"hiddenQuestionZh":"我想听一点刺激和灵异故事，但又不想真的被吓到失去安全感。","coreNeedPrimary":"Need_Thrill","coreNeedSecondary":["Need_Curiosity","Need_Laughter","Need_Company"],"emotionalValidationZh":"想靠近一点恐怖感、又需要笑点把自己拉回来，是很正常的娱乐偏好；刺激不一定要一直沉重。","primaryOffer":"Offer_Curiosity","secondaryOffers":["Offer_Laugh","Offer_Escape","Offer_FandomConnection"],"emotionalAftertasteZh":"会留下刚刚好的毛骨悚然和很多 K-pop 录音室故事，而不是持续性的压迫。","transformationBeforeZh":"我有点无聊，想找刺激，但又担心太可怕。","transformationAfterZh":"幽默和成员故事能把灵异内容维持在可玩的距离。","menuCategory":"Sweet Dessert","menuEmoji":"🍰","conversationEnergy":4,"cognitiveLoad":2,"emotionalIntensity":3,"bestServedWith":["万圣节","白天","和朋友一起","想听 K-pop 都市传说时"],"recommendedWhen":["want_spooky_fun","kpop_fandom","halloween","casual_watching","ghost_story_interest"],"avoidWhen":["fear_of_ghosts","before_sleep","Need_QuietComfort","panic_prone_to_spooky_content"],"curatorNoteZh":"它把录音室鬼故事、MV 都市传说和成员亲历放进轻喜剧框架，让恐怖感始终有出口。适合主动想要“好玩地被吓一下”的用户，不适合睡前或明确怕鬼的人。","whyTodayZh":"今天推荐它，因为你想要的不是纯恐怖，而是一群人边讲鬼故事、边随时把气氛笑回来的感觉。","whyThisWorksZh":"悬疑故事提供刺激，Tablo 的怀疑、自嘲和成员插话不断调节张力，使内容停留在娱乐而非压迫。","curatorPriority":3,"alternativeEpisodes":[16,18,8],"evidenceSummary":"收集 K-pop 录音和 MV 中的鬼故事，从 Golden、BTS Wings、BIGBANG 到 Epik High 亲历，以轻喜剧方式讲悬疑和灵异。","evidenceTimestamps":["00:00 K-pop ghost stories","00:31 The legend of haunted hit songs","02:35 EJa..."],"confidence":"High","reviewStatus":"Draft"}},{"id":"hey_tablo_29","episodeNumber":29,"series":"HEY TABLO","title":"13 Everyday Struggles That We NEVER Talk About | Hey Tablo Ep. 29","publishedDate":"2026-07-14","duration":"31:09","sourceUrl":"https://shows.acast.com/heytablo/episodes/heytablo-ep29","coreThemeZh":"人人经历却很少说的日常小尴尬","summaryZh":"讨论撞到麻筋、听不清对话、约会前等待模式、科技操作、独自吃饭和忘记进房间目的等共同的小型崩溃。","formatType":"relatable_listicle","mainTopics":["everyday_struggles","relatable_humor","waiting_mode","technology","social_anxiety"],"bestForSituations":["bad_day","work_stress","eating_alone","need_background","casual_watching"],"emotionsBefore":["tired","bored","awkward","lonely"],"desiredEffects":["laugh","validation","company","relax"],"toneTags":["relatable","warm","witty","light"],"sensitiveTopics":[],"contentWarning":"","scores":{"funny":5,"comfort":4,"reflection":3,"energy":4,"attentionRequired":2,"backgroundFriendly":5,"emotionalIntensity":1,"newFanFriendly":5,"shareCardPotential":5},"memberOrGuestFocus":"Tablo｜日常共同体验｜Tukutz 客串","editorNote":"MVP 中最稳妥的通用轻松推荐之一。没有沉重门槛，用户很容易在某个小烦恼里找到“原来不只我这样”的感觉。","recommendationCopy":"今天可能不是发生了大事，只是被很多小事消耗了。这集会让你发现：真的不只你一个人。","backupAngle":"若用户想要更高能、更荒诞的笑点，备用推荐 EP18。","sampleQueries":["今天只是莫名其妙很累","想看最有共鸣的一集","一个人吃饭想放背景"],"shareCardTitle":"那些没人说的小型崩溃","shareCardNote":"不是大问题，也值得被端上桌。","confidence":"High","youtubeUrl":"https://www.youtube.com/watch?v=DukZfvY2s7Q","curation":{"hiddenQuestionZh":"为什么这些看起来很小的事就能把我耗光；是不是只有我这么脆弱？","coreNeedPrimary":"Need_Validation","coreNeedSecondary":["Need_Company","Need_Laughter","Need_SelfAcceptance"],"emotionalValidationZh":"微小摩擦真的会累积成疲惫；因为听不清、等待、科技操作或独自吃饭而崩溃，并不代表你太脆弱。","primaryOffer":"Offer_Validation","secondaryOffers":["Offer_Company","Offer_Laugh","Offer_Escape"],"emotionalAftertasteZh":"会有一种“原来大家都这样”的轻松感，今天那些说不出口的小麻烦也没那么孤单。","transformationBeforeZh":"这些都是小事，我不该被它们影响，更不该拿出来说。","transformationAfterZh":"小型崩溃也是共同的人类经验；被说出来以后，它们会变轻一点。","menuCategory":"Midnight Ramen","menuEmoji":"🍜","conversationEnergy":3,"cognitiveLoad":1,"emotionalIntensity":1,"bestServedWith":["下班后","一个人吃饭","做家务","通勤","完全没有精力解决问题时"],"recommendedWhen":["bad_day","work_stress","eating_alone","need_background","casual_watching","low_energy","feeling_alone_in_small_struggles"],"avoidWhen":["Need_DeepAdvice","Need_SpecificTopicExpertise"],"curatorNoteZh":"这是最稳妥的低门槛陪伴集。它不把小麻烦升级成人生问题，也不要求用户振作，只是通过高度共有的经历让人确认：原来大家也会被这些东西耗掉。","whyTodayZh":"今天推荐它，因为你可能已经没有力气解决问题；这一集只陪你承认，生活里的小事真的也会让人累。","whyThisWorksZh":"每个例子都极其日常且容易代入，共同经验迅速降低羞耻与孤独，同时笑点让情绪保持轻量。","curatorPriority":5,"alternativeEpisodes":[11,19,8],"evidenceSummary":"讨论撞到麻筋、听不清对话、约会前等待模式、科技操作、独自吃饭和忘记进房间目的等共同的小型崩溃。","evidenceTimestamps":["00:00 People start sending Tablo podcast topics","00:43 BuzzFeed’s list of un..."],"confidence":"High","reviewStatus":"Draft"}},{"id":"hey_tablo_30","episodeNumber":30,"series":"HEY TABLO","title":"Be careful what you wish for... | Hey Tablo Ep. 30","publishedDate":"2026-07-21","duration":"30:11","sourceUrl":"","coreThemeZh":"生日愿望、语言与书籍如何改变人生方向","summaryZh":"Tablo 在生日周从电影《Obsession》和“be careful what you wish for”聊起，阅读社群愿望；再延伸到多语言如何拓宽经验、一本书如何开启写作、大学申请压力、梦想与“梦想学校”的区别，以及愿望为何常常指向自己爱的人。","formatType":"community_wishes_reflection","mainTopics":["birthday","wishes","multilingualism","books","writing","college_applications","family_love","motivation"],"bestForSituations":["birthday_reflection","college_application_stress","language_learning","reading_inspiration","life_direction","casual_watching"],"emotionsBefore":["curious","anxious","pressured","nostalgic"],"desiredEffects":["laugh","reflection","hope","comfort","motivation"],"toneTags":["playful","warm","reflective","emotional"],"sensitiveTopics":["family_health","college_pressure"],"contentWarning":"涉及家人健康愿望、升学压力与较感性的亲情讨论；整体以生日闲聊和幽默为主。","scores":{"funny":4,"comfort":4,"reflection":4,"energy":3,"attentionRequired":3,"backgroundFriendly":3,"emotionalIntensity":3,"newFanFriendly":5,"shareCardPotential":5},"memberOrGuestFocus":"Tablo｜Haru｜Mithra｜Tukutz｜Hey Tablo 社群","editorNote":"适合生日、人生选择或申请季里既想笑一下、也想把压力放远一点的人。","recommendationCopy":"你不必马上把愿望变成一条完美路线。这一集会从生日脑洞聊到书、语言和人生方向，帮你把“必须去到哪里”的压力松开一点。","backupAngle":"若更需要系统的人生方向建议，可备用推荐 EP25；若只想听轻松脑洞，可推荐 EP8。","sampleQueries":["大学申请压力好大，想听点不说教的","学很多语言到底有什么意义？","生日想听一集又好笑又有点感动的","一本书真的能改变人生吗？"],"shareCardTitle":"愿望不必只有一种实现方式","shareCardNote":"先有一个想走向的方向，再允许人生换一条路抵达。","confidence":"High","youtubeUrl":"","curation":{"hiddenQuestionZh":"如果愿望没有按预想实现，是否就说明我走错了？","coreNeedPrimary":"Need_Perspective","coreNeedSecondary":["Need_Hope","Need_Curiosity","Need_Connection"],"emotionalValidationZh":"在生日、申请季或人生转折里，对愿望既期待又害怕很正常；想去的方向和唯一正确的路径并不是同一件事。","primaryOffer":"Offer_Perspective","secondaryOffers":["Offer_Hope","Offer_Curiosity","Offer_Company"],"emotionalAftertasteZh":"对愿望少一点必须精确兑现的焦虑，更愿意相信书、语言和新的路径也会慢慢改变人生。","transformationBeforeZh":"如果没有去到我设想的地方，我的愿望就失败了。","transformationAfterZh":"真正重要的是我想靠近的生活，而抵达它可以有很多条路。","menuCategory":"Chef's Special","menuEmoji":"🍷","conversationEnergy":3,"cognitiveLoad":3,"emotionalIntensity":3,"bestServedWith":["生日周","申请季","读完一本好书后","需要重新想人生方向时"],"recommendedWhen":["birthday_reflection","college_application_stress","study_stress","language_learning","reading_inspiration","creative_start","family_love","life_direction","casual_watching"],"avoidWhen":["avoid_family_health_topics","Need_PureEscape"],"curatorNoteZh":"从一部关于愿望失控的电影出发，逐渐把愿望变成理解人生的方法：语言扩大经验，书开启写作，学校不是梦想本身，而重要的人会改变幸福的定义。","whyTodayZh":"今天推荐它，因为你可能需要的不是更用力地许愿，而是看清愿望背后的真正方向。","whyThisWorksZh":"节目在社群愿望、个人阅读经历、申请焦虑与家人愿望之间来回移动，让抽象的人生压力变成可讨论、可松动的选择。","curatorPriority":5,"alternativeEpisodes":[25,6,8],"evidenceSummary":"围绕生日愿望、电影《Obsession》、多语言体验、一本书开启写作、大学申请与家人健康愿望，讨论愿望、路径和幸福。","evidenceTimestamps":["05:02","06:43","09:35","20:05","25:45","28:42"],"confidence":"High","reviewStatus":"Reviewed"}},{"id":"hey_tablo_31","episodeNumber":31,"series":"HEY TABLO","title":"Story Time: I almost DIED on the way to meet Spider-Man | Hey Tablo Ep. 31","publishedDate":"2026-07-28","duration":"1:00:33","sourceUrl":"","coreThemeZh":"伦敦医疗奔波、一路出错与陌生人的善意","summaryZh":"Tablo 讲述在伦敦准备与《蜘蛛侠》演员见面前突发身体不适的完整经历：医院转诊、重复说明病情、处方与药房规则不断出错。Mithra、Tukutz 与 Rosemary 一路陪伴，最后一位收听 Hey Tablo 的药剂师 Gina 在关门后留下帮忙，让荒诞旅程落在意外的善意与感激上。","formatType":"longform_personal_story","mainTopics":["travel_crisis","health_scare","hospital_navigation","friendship_support","fan_connection","gratitude","miracles","london","storytelling"],"bestForSituations":["everything_went_wrong","want_long_story","need_catharsis","travel_story","fan_connection","high_attention"],"emotionsBefore":["overwhelmed","frustrated","anxious","curious"],"desiredEffects":["laugh","release","company","hope","reflection"],"toneTags":["chaotic","suspenseful","candid","funny","grateful"],"sensitiveTopics":["health_scare","medical_system","bodily_functions","pain"],"contentWarning":"涉及肾结石相关不适、频繁如厕、医院与药房奔波，以及情绪崩溃；节目为个人经历，不提供医学建议。","scores":{"funny":5,"comfort":4,"reflection":4,"energy":5,"attentionRequired":5,"backgroundFriendly":1,"emotionalIntensity":4,"newFanFriendly":4,"shareCardPotential":5},"memberOrGuestFocus":"Tablo｜Rosemary｜Mithra｜Tukutz｜Gina","editorNote":"适合想听高密度叙事、荒诞旅行故事，或在“今天所有事都出错了”时需要释放的人；身体不适焦虑较强时不建议主推。","recommendationCopy":"如果你今天觉得每一步都在出错，这个一路升级的伦敦故事会先陪你把荒诞笑出来，再把结尾留给一个陌生人的善意。","backupAngle":"注意力不足或不想听健康相关内容时，可换 EP29；需要低谷重建的安慰，可推荐 EP2。","sampleQueries":["今天所有事情都在出错，想听个更离谱的故事","想听一集很长、剧情一直升级的","想听粉丝和偶像意外相遇的故事","想听伦敦旅行灾难但最后很暖的"],"shareCardTitle":"一路出错，也可能在终点遇到善意","shareCardNote":"有时不是苦难有意义，而是有人愿意在关门以后多留一会儿。","confidence":"High","youtubeUrl":"","curation":{"hiddenQuestionZh":"当一天里的每一件事都在出错，我还能相信最后会有人接住我吗？","coreNeedPrimary":"Need_Release","coreNeedSecondary":["Need_Hope","Need_Connection","Need_Perspective"],"emotionalValidationZh":"事情连续失控时，崩溃并不代表脆弱；长时间的疼痛、等待、尴尬和不确定本来就会耗尽一个人。","primaryOffer":"Offer_Laugh","secondaryOffers":["Offer_Release","Offer_Hope","Offer_FandomConnection"],"emotionalAftertasteZh":"先被一路升级的荒诞感释放，再因为朋友和陌生人的善意留下温暖与感激。","transformationBeforeZh":"今天所有事都在针对我，我已经撑不住了。","transformationAfterZh":"我不必美化糟糕的经历，但可以记得有人曾在最混乱的时候选择留下。","menuCategory":"Roast Special","menuEmoji":"🌶","conversationEnergy":5,"cognitiveLoad":5,"emotionalIntensity":4,"bestServedWith":["想听长故事的晚上","一天接连出错之后","长途通勤","需要大笑释放时"],"recommendedWhen":["catastrophic_day","everything_went_wrong","want_long_story","travel_story","fan_connection","need_catharsis","high_attention","medical_system_frustration"],"avoidWhen":["before_sleep","health_anxiety","low_attention","need_background","avoid_bodily_function_stories","Need_QuietComfort"],"curatorNoteZh":"真正的落点不是“苦难会带来回报”，而是：在一连串真实而荒诞的失控之后，朋友的陪伴和陌生人的额外善意仍然值得被记住。","whyTodayZh":"今天推荐它，因为你可能需要先听一个比自己的今天更离谱的故事，把累积的紧绷释放出来。","whyThisWorksZh":"长篇叙事不断制造“终于解决了”又再次出错的节奏，最后由一位 Hey Tablo 听众的帮助完成情绪转向。","curatorPriority":5,"alternativeEpisodes":[29,18,2],"evidenceSummary":"从飞行途中身体不适、伦敦医院与药房的连续转折，到药剂师 Gina 在关门后留下帮助，形成一段荒诞、紧张又温暖的长篇故事。","evidenceTimestamps":["00:00","12:44","31:14","42:46","52:41","57:00","1:00:03"],"confidence":"High","reviewStatus":"Reviewed"}},{"id":"hey_tablo_32","episodeNumber":32,"series":"HEY TABLO","title":"Martin & James of CORTIS | Hey Tablo Ep. 32","publishedDate":"","duration":"1:23:42","sourceUrl":"","coreThemeZh":"CORTIS 嘉宾对谈、创作真实性与跨代 K-pop 化学反应","summaryZh":"Tablo 邀请 CORTIS 的 Martin 与 James 来聊创作、短视频、音乐与代际差异。从把日常变成内容、与 Juicy J 制作《Motion》，到“写自己真实经历”、面对质疑与保持实验精神，再一路玩到新旧世代文化选择题，整集是高能量的跨代聊天。","formatType":"guest_interview","mainTopics":["cortis","kpop","guest_interview","creative_process","reels","songwriting","authenticity","music_collaboration","generation_gap"],"bestForSituations":["creative_inspiration","kpop_fandom","need_laugh","casual_watching","new_fan"],"emotionsBefore":["bored","curious","inspired"],"desiredEffects":["laugh","discover","fandom_connection","inspiration","energy"],"toneTags":["energetic","banter","playful","candid","enthusiastic"],"sensitiveTopics":[],"contentWarning":"","scores":{"funny":5,"comfort":3,"reflection":3,"energy":5,"attentionRequired":4,"backgroundFriendly":2,"emotionalIntensity":1,"newFanFriendly":5,"shareCardPotential":5},"memberOrGuestFocus":"Tablo｜Martin（CORTIS）｜James（CORTIS）","editorNote":"适合想看跨代 K-pop 化学反应、年轻创作者如何做内容，或需要一点“做新的东西会先被质疑”的创作鼓励时。","recommendationCopy":"如果你最近有点怕自己的东西太怪、太 cringe，这集很适合。它从 CORTIS 的短视频和创作聊到“先做真实的自己”，高能但不空。","backupAngle":"若更想听 Epik High 自身创作幕后，可推荐 EP26；若想看成员访谈和互损，可推荐 EP15。","sampleQueries":["想看 CORTIS 嘉宾那集","最近做内容很怕被人笑","想听年轻偶像聊怎么创作","来一集 K-pop 跨代聊天"],"shareCardTitle":"To be cringe is to be free","shareCardNote":"新的东西常常会先遇到 pushback，之后点才会连起来。","confidence":"High","youtubeUrl":"","curation":{"hiddenQuestionZh":"如果我做的东西和大家习惯的不一样，被笑是不是说明我做错了？","coreNeedPrimary":"Need_CreativeInspiration","coreNeedSecondary":["Need_Laughter","Need_Connection","Need_Courage"],"emotionalValidationZh":"尝试新东西时感到不确定很正常；陌生感本来就容易先带来 pushback。","primaryOffer":"Offer_CreativeInspiration","secondaryOffers":["Offer_Laugh","Offer_FandomConnection","Offer_Perspective"],"emotionalAftertasteZh":"会更愿意把真实经历和奇怪点子留下来，而不是为了显得安全先把自己磨平。","transformationBeforeZh":"如果别人觉得 cringe，我是不是不该发？","transformationAfterZh":"新东西被质疑不等于失败；先让作品诚实，再看它会走到哪里。","menuCategory":"Roast Special","menuEmoji":"🌶","conversationEnergy":5,"cognitiveLoad":4,"emotionalIntensity":1,"bestServedWith":["想看嘉宾互动时","做内容卡住时","需要高能量时","K-pop 闲聊夜"],"recommendedWhen":["want_guest_content","kpop_fandom","creative_inspiration","fear_of_judgment","need_laugh","high_energy"],"avoidWhen":["Need_QuietComfort","low_attention"],"curatorNoteZh":"这集最有价值的不是单纯嘉宾采访，而是两代创作者对真实性、短视频、实验和被质疑的共同经验。","whyTodayZh":"今天推荐它，因为你可能需要一点允许自己做得怪一点、真实一点的能量。","whyThisWorksZh":"节目用 CORTIS 的短视频与《Motion》创作过程，把抽象的“坚持风格”落到具体选择：不写没经历过的事、接受限制、面对 pushback。","curatorPriority":5,"alternativeEpisodes":[26,15,27],"evidenceSummary":"从 CORTIS 的短视频与动画影响、Juicy J 合作和歌词改写，聊到真实性、创作限制、被质疑与跨代文化差异。","evidenceTimestamps":["07:13","19:56","25:54","30:24","41:03","46:26","47:37"],"confidence":"High","reviewStatus":"Reviewed"}},{"id":"hey_tablo_33","episodeNumber":33,"series":"HEY TABLO","title":"What it means to grow up in an ASIAN household | Hey Tablo Ep. 33","publishedDate":"","duration":"54:22","sourceUrl":"","coreThemeZh":"严格家庭成长经验、代际沟通与不同文化之间的共同感","summaryZh":"从一段“亚洲家庭成长经历”的留言区出发，Tablo 读不同文化背景听众的相似故事，讨论严格管教、隐私、学业期待、代际沟通和表达爱意的方式。节目也明确说明这些经历并不因此变得合理，而共同讨论能让不同背景的人发现彼此有更多相似之处。","formatType":"community_story_reaction","mainTopics":["asian_household","family","strict_parenting","privacy","academic_pressure","generational_gap","love_language","community_stories","mental_health_stigma"],"bestForSituations":["family_conflict","need_company","supporting_a_friend","casual_watching"],"emotionsBefore":["hurt","frustrated","nostalgic","confused"],"desiredEffects":["validation","company","reflection","comfort"],"toneTags":["candid","dark_humor","reflective","warm","community"],"sensitiveTopics":["strict_parenting","family_conflict","physical_discipline","mental_health_stigma","academic_pressure"],"contentWarning":"涉及严格管教、家庭冲突、隐私缺失、学业压力与心理健康污名等成长经历；节目明确表示这些经历不应被合理化或延续。","scores":{"funny":4,"comfort":3,"reflection":5,"energy":3,"attentionRequired":4,"backgroundFriendly":2,"emotionalIntensity":4,"newFanFriendly":4,"shareCardPotential":5},"memberOrGuestFocus":"Tablo｜Hey Tablo 社群｜不同文化背景的家庭故事","editorNote":"适合对原生家庭、严格成长环境或代际沟通有共鸣、又希望以带一点幽默的方式整理共同经验的人。","recommendationCopy":"如果你常觉得“是不是只有我家这样”，这集会让很多完全不同文化背景的人一起进入同一个留言区。它不会替过去开脱，但会把孤立感变小一点。","backupAngle":"如果不想碰家庭敏感内容，可换轻量共感的 EP29；若更想讨论关系边界，可推荐 EP20。","sampleQueries":["我家里从小就很严格","想听关于亚洲家庭的那集","为什么父母很爱我但很难说出口","感觉原生家庭很多事情没人懂"],"shareCardTitle":"我们可能比想象中更像","shareCardNote":"共同经历不会让过去变对，但能让孤立感少一点。","confidence":"High","youtubeUrl":"","curation":{"hiddenQuestionZh":"那些我从小习惯、长大后才发现不太对的事情，真的只有我经历过吗？","coreNeedPrimary":"Need_Validation","coreNeedSecondary":["Need_Connection","Need_Perspective","Need_Company"],"emotionalValidationZh":"当成长经历既带着爱又伴随压力和冲突时，对它产生矛盾感很正常；理解不等于合理化。","primaryOffer":"Offer_Validation","secondaryOffers":["Offer_Company","Offer_Perspective","Offer_Validation"],"emotionalAftertasteZh":"会更清楚地看见代际与文化背景，也会因为“原来很多人懂”而少一点孤单。","transformationBeforeZh":"是不是只有我家这样，是不是我太敏感？","transformationAfterZh":"很多人都有相似经验；我可以理解背景，同时保留对不合适行为的判断。","menuCategory":"Comfort Soup","menuEmoji":"🥣","conversationEnergy":3,"cognitiveLoad":4,"emotionalIntensity":4,"bestServedWith":["想整理家庭经验时","听众留言型内容","需要被理解时","有精力认真听的时候"],"recommendedWhen":["family_conflict","strict_parenting_memory","generational_gap","need_validation","want_shared_experience"],"avoidWhen":["Need_PureEscape","avoid_family_topics","low_attention"],"curatorNoteZh":"这集把“亚洲家庭”从单一标签扩展成跨文化共同经验，同时反复强调：能够笑着谈，不代表过去就是对的。","whyTodayZh":"今天推荐它，因为你可能需要先确认：那些复杂感受不是只有你一个人有。","whyThisWorksZh":"大量听众故事让抽象的代际问题变得具体，而跨文化相似性帮助用户从“我的家庭问题”看到更大的共同结构。","curatorPriority":4,"alternativeEpisodes":[29,20,14],"evidenceSummary":"听众分享不同文化中的严格家庭经验，讨论隐私、学业期待、代际语言、心理健康污名以及通过行动表达爱。","evidenceTimestamps":["00:46","02:32","15:40","24:12","29:49","34:06","51:51"],"confidence":"High","reviewStatus":"Reviewed"}},{"id":"hey_tablo_34","episodeNumber":34,"series":"HEY TABLO","title":"Ultimate DATING ADVICE | Hey Tablo Ep. 34","publishedDate":"","duration":"47:47","sourceUrl":"","coreThemeZh":"Reddit 约会建议、关系标准与把自己照顾好","summaryZh":"Tablo 再次打开 Reddit dating advice，从暧昧反复、约会前的生活状态与整洁习惯，聊到“降低标准还是单身”、共同幽默感、为自己生活而成长，以及第一次约会里最基本的用心和尊重。整集把关系建议和一场越来越失控的 hygiene rant 混在一起。","formatType":"dating_advice_reaction","mainTopics":["dating","reddit","relationship_standards","self_care","hygiene","first_dates","humor","self_respect"],"bestForSituations":["dating_confusion","first_date","relationship_uncertainty","need_advice","casual_watching"],"emotionsBefore":["confused","insecure","frustrated","curious"],"desiredEffects":["advice","clarity","laugh","validation","motivation"],"toneTags":["direct","chaotic","witty","practical","playful"],"sensitiveTopics":["dating","relationship_conflict"],"contentWarning":"涉及约会、关系边界和外表／卫生习惯讨论；观点以节目个人经验和 Reddit 帖子反应为主。","scores":{"funny":5,"comfort":3,"reflection":3,"energy":4,"attentionRequired":3,"backgroundFriendly":3,"emotionalIntensity":2,"newFanFriendly":5,"shareCardPotential":5},"memberOrGuestFocus":"Tablo｜Rosemary｜Reddit dating advice","editorNote":"适合约会困惑、第一次约会前，或只是想听一场从感情问题一路跑偏到清洁护肤的高浓度吐槽。","recommendationCopy":"如果你现在纠结的是“标准是不是太高”，这集不会叫你随便降低标准。它更像是在说：先把自己生活过好，再看谁值得加入。","backupAngle":"若更需要关系红旗和暧昧判断，可推荐 EP9；若是友情边界，可推荐 EP20。","sampleQueries":["我是不是约会标准太高了","第一次约会应该注意什么","想听 Reddit dating advice","想听一集又实用又很好笑的"],"shareCardTitle":"Build yourself for life","shareCardNote":"先把自己的人生建好，而不是把自己只建成一个“适合约会的人”。","confidence":"High","youtubeUrl":"","curation":{"hiddenQuestionZh":"我需要为了不孤单而降低标准吗？","coreNeedPrimary":"Need_Clarity","coreNeedSecondary":["Need_Boundaries","Need_Laughter","Need_PracticalDirection"],"emotionalValidationZh":"想要一段好关系，同时也接受单身，这两件事可以同时成立。","primaryOffer":"Offer_PracticalAdvice","secondaryOffers":["Offer_Validation","Offer_Laugh","Offer_Perspective"],"emotionalAftertasteZh":"对关系标准会更清楚，也会把注意力从“怎么被喜欢”拉回“怎么把自己的生活过好”。","transformationBeforeZh":"是不是我太挑，所以才一直单身？","transformationAfterZh":"标准可以调整，但不必为了避免单身放弃基本尊重和适配；先为自己的生活成长。","menuCategory":"Roast Special","menuEmoji":"🌶","conversationEnergy":4,"cognitiveLoad":3,"emotionalIntensity":2,"bestServedWith":["约会前","刷完 dating advice 后","和朋友吐槽感情时","需要生活 reset 时"],"recommendedWhen":["dating_confusion","first_date","relationship_standards","self_care_reset","need_laugh"],"avoidWhen":["Need_DeepComfort","avoid_dating_topics"],"curatorNoteZh":"这集真正稳定的核心不是护肤或穿搭，而是“别只为约会塑造自己”。笑点很多，但标准、尊重和用心这几个判断一直很清楚。","whyTodayZh":"今天推荐它，因为你可能需要的不是更会讨好别人，而是把关系标准和自我照顾重新放回正确位置。","whyThisWorksZh":"Reddit 案例给出具体场景，Tablo 的跑题和自嘲降低说教感，同时反复把结论拉回尊重、努力和自我生活。","curatorPriority":5,"alternativeEpisodes":[9,20,14],"evidenceSummary":"从反复联系、约会对象的生活习惯与整洁，到关系标准、共同幽默感、为自己生活而成长和首次约会基本用心。","evidenceTimestamps":["00:17","05:30","24:08","28:32","32:41","41:43","46:12"],"confidence":"High","reviewStatus":"Reviewed"}},{"id":"hey_tablo_35","episodeNumber":35,"series":"HEY TABLO","title":"Ask Me Anything | Hey Tablo Ep. 35","publishedDate":"","duration":"52:53","sourceUrl":"","coreThemeZh":"听众 AMA、流行文化观点与创作者如何面对选择","summaryZh":"一集跨度很大的 Ask Tablo Anything：从手机隐私、外星人和证据，到 Nolan／Spielberg 电影、实体书与黑胶、影响 Tablo 的书、Marvel、机场时尚，再到对过去的后悔，以及创作者如何在个人兴趣与大众需求之间共存。","formatType":"ask_me_anything","mainTopics":["ama","privacy","aliens","movies","books","physical_media","kpop_culture","regret","creative_work","audience"],"bestForSituations":["want_pop_culture_chat","movie_fan","creative_block","casual_watching","reading_inspiration"],"emotionsBefore":["curious","bored","confused","nostalgic"],"desiredEffects":["discover","laugh","reflection","inspiration"],"toneTags":["witty","opinionated","curious","reflective","casual"],"sensitiveTopics":["past_public_harassment"],"contentWarning":"后段短暂提及过去遭遇的公开争议背景，用于讲述一次错过的投资建议；未展开事件细节。","scores":{"funny":4,"comfort":3,"reflection":4,"energy":3,"attentionRequired":4,"backgroundFriendly":3,"emotionalIntensity":2,"newFanFriendly":5,"shareCardPotential":5},"memberOrGuestFocus":"Tablo｜Hey Tablo 社群问答","editorNote":"适合不知道今天想听什么、但想让 Tablo 从外星人一路聊到书和创作的人；主题跳跃但后段有很扎实的创作者视角。","recommendationCopy":"如果你今天只想听一个聪明但会疯狂跑题的人陪你从外星人聊到写作，这集很合适。后半还会落到一个很实用的问题：你到底在为谁创作？","backupAngle":"若只想听电影观点，可推荐 EP3／EP24；若想听更系统的创作建议，可推荐 EP36。","sampleQueries":["想听一集主题很多的 AMA","Tablo 最喜欢什么书和电影","创作到底应该迎合观众吗","想随便听点有趣观点"],"shareCardTitle":"Who are you writing for?","shareCardNote":"个人表达和连接更多人，不一定非得二选一。","confidence":"High","youtubeUrl":"","curation":{"hiddenQuestionZh":"我做喜欢的东西和做大家喜欢的东西，真的只能选一个吗？","coreNeedPrimary":"Need_Perspective","coreNeedSecondary":["Need_Curiosity","Need_CreativeInspiration","Need_Laughter"],"emotionalValidationZh":"创作者在个人兴趣和大众反馈之间拉扯很常见；两种满足感都可以是真实的。","primaryOffer":"Offer_Perspective","secondaryOffers":["Offer_Curiosity","Offer_CreativeInspiration","Offer_Laugh"],"emotionalAftertasteZh":"会带走很多文化话题，也更愿意把创作目标看成可以并存的多个方向，而不是一道只能二选一的题。","transformationBeforeZh":"如果作品受欢迎但不像我自己，我是不是背叛了创作？","transformationAfterZh":"个人表达与连接大众可以同时存在；关键是知道这一刻自己在为谁写。","menuCategory":"Slow Brew","menuEmoji":"☕","conversationEnergy":3,"cognitiveLoad":4,"emotionalIntensity":2,"bestServedWith":["长通勤","周末闲聊","想听随机主题时","创作方向摇摆时"],"recommendedWhen":["want_random_topics","pop_culture_chat","creative_conflict","reading_interest","movie_fan"],"avoidWhen":["Need_SpecificTopicExpertise","low_attention"],"curatorNoteZh":"前半是典型 AMA 的高跳跃感，后半关于后悔、passion project、day job 与 audience 的讨论让整集有了很好的落点。","whyTodayZh":"今天推荐它，因为你可能既需要一点轻松跑题，也需要一个关于“创作给谁看”的新角度。","whyThisWorksZh":"从文化与科技闲聊逐渐转入实体媒介、书和创作选择，最后用“who are you writing for”把主题收拢。","curatorPriority":4,"alternativeEpisodes":[3,24,36],"evidenceSummary":"回答听众关于手机、外星人、电影、实体媒介、书、Marvel、K-pop 机场时尚、后悔和创作者受众的问题。","evidenceTimestamps":["00:19","03:06","11:05","26:17","29:51","42:22","46:23","47:47","52:20"],"confidence":"High","reviewStatus":"Reviewed"}},{"id":"hey_tablo_36","episodeNumber":36,"series":"HEY TABLO","title":"Feeling MISUNDERSTOOD? You need to write better | Hey Tablo Ep. 36","publishedDate":"","duration":"50:16","sourceUrl":"","coreThemeZh":"写作、表达与把听者放在沟通中心","summaryZh":"Tablo 系统聊“怎么写得更好”，但核心不是华丽词汇或技巧，而是先有值得说的想法、去生活和阅读、接受观点被挑战，再把沟通对象放在中心。他也讨论简洁表达为何反而需要更多词汇，以及幽默为什么能帮助严肃观点真正被听见。","formatType":"writing_advice_monologue","mainTopics":["writing","communication","thinking","reading","lived_experience","disagreement","brevity","humor","audience"],"bestForSituations":["creative_block","work_stress","need_advice","career_uncertainty","casual_watching"],"emotionsBefore":["frustrated","confused","insecure","inspired"],"desiredEffects":["advice","clarity","motivation","reflection","inspiration"],"toneTags":["practical","candid","witty","reflective","encouraging"],"sensitiveTopics":[],"contentWarning":"","scores":{"funny":4,"comfort":3,"reflection":5,"energy":3,"attentionRequired":4,"backgroundFriendly":2,"emotionalIntensity":2,"newFanFriendly":5,"shareCardPotential":5},"memberOrGuestFocus":"Tablo｜写作与沟通经验","editorNote":"适合写作卡住、工作邮件总说不清、或者常觉得自己被误解的人。它不是“词汇升级课”，而是在重新定义沟通成功的标准。","recommendationCopy":"如果你常觉得“我明明说了，为什么别人还是没懂”，这集会把问题从“我够不够会说”改成“对方到底有没有收到”。","backupAngle":"若更偏职业与人生方向，可推荐 EP25；若想听更轻的沟通共感，可推荐 EP29。","sampleQueries":["我写东西总觉得别人看不懂","怎么成为更好的 writer","工作邮件怎么说清楚","为什么我总觉得被误解"],"shareCardTitle":"Communication has to land","shareCardNote":"表达不是把想法放出去，而是让对方真的收到。","confidence":"High","youtubeUrl":"","curation":{"hiddenQuestionZh":"为什么我明明很努力表达，别人还是经常误解我？","coreNeedPrimary":"Need_Clarity","coreNeedSecondary":["Need_CreativeInspiration","Need_PracticalDirection","Need_Perspective"],"emotionalValidationZh":"被误解不一定是因为你没有想法；很多时候是表达只在自己脑中成立，还没有真正抵达对方。","primaryOffer":"Offer_PracticalAdvice","secondaryOffers":["Offer_Perspective","Offer_CreativeInspiration","Offer_Reflection"],"emotionalAftertasteZh":"会更愿意先想清楚“我要让对方收到什么”，再决定使用什么词，而不是用复杂表达证明自己会写。","transformationBeforeZh":"我要用更厉害的词，别人才会觉得我会表达。","transformationAfterZh":"真正的标准是对方能不能理解；清晰、实质和幽默都服务于连接。","menuCategory":"Chef's Special","menuEmoji":"🍷","conversationEnergy":3,"cognitiveLoad":4,"emotionalIntensity":2,"bestServedWith":["写邮件前","写作卡住时","准备演讲时","创作复盘时"],"recommendedWhen":["feeling_misunderstood","writing_block","work_communication","creative_growth","public_speaking","need_practical_advice"],"avoidWhen":["Need_PureEscape","low_attention"],"curatorNoteZh":"这集最重要的原则很简单：不是让人注意到你写得漂亮，而是让对方知道你在说什么。节目从生活经验、阅读、争论、词汇选择到幽默不断强化这一点。","whyTodayZh":"今天推荐它，因为你可能不需要更多高级词，而需要重新把“对方是否理解”放到表达中心。","whyThisWorksZh":"节目用糟糕邮件、与不同意见的人交流、物理学家解释复杂概念等例子，让“清晰沟通”从抽象技巧变成可操作判断。","curatorPriority":5,"alternativeEpisodes":[25,6,29],"evidenceSummary":"从日常文字沟通谈到写作训练、生活经验、阅读、观点碰撞、简洁表达与幽默，核心规则是让接收者真正理解。","evidenceTimestamps":["01:20","05:10","10:43","12:02","19:06","24:19","31:05","34:24","39:13","46:10"],"confidence":"High","reviewStatus":"Reviewed"}}];
    const QUICK=[
      "最近工作好累，只想有人陪着。",
      "我的作品一直没人看，坚持还有意义吗？",
      "朋友总在利用我，我该结束这段友情吗？",
      "刚分手，不想被分析，只想笑一下。",
      "我三十多岁还追星，是不是很幼稚？",
      "随便抽一集，但不要太吵。"
    ];
    const SAFE_SHUFFLE=new Set([8,11,12,15,18,19,23,29,30]);
    let lastMessage="",excluded=[],latest=null,scorePrefs={funny:0,comfort:0,reflection:0};let conversationHistory=[],turnSequence=0,historyHideTimer=null,lastPageScrollY=window.scrollY;
    const $=s=>document.querySelector(s),stream=$("#stream"),input=$("#input"),form=$("#form"),send=$("#send");
    const uniq=a=>[...new Set(a)];
    const has=(t,terms)=>terms.some(x=>t.includes(x));
    const addNeed=(p,n,w)=>p[n]=Math.max(p[n]||0,w);
    const splitTitle=t=>t.replace(/\s*\|\s*Hey Tablo Ep\.\s*\d+.*/i,"").replace(/\s+l\s+Hey Tablo Ep\.\s*\d+.*/i,"");
    const youtubeId=url=>{
      const m=String(url||"").match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
      return m?m[1]:"";
    };
    const episodeThumb=episodeNumber=>`./assets/images/ep${Number(episodeNumber)}.webp`;
    const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
    const dots=v=>"●".repeat(v)+"○".repeat(5-v);
    const close=(a,b)=>Math.max(0,1-Math.abs(a-b)/4);

    function parseIntent(message){
      const t=message.toLowerCase(), emotions=[],situations=[],effects=[],interests=[],members=[],avoid=[],context=[],needs={};
      const hit=(terms,labels,target)=>{if(has(t,terms))target.push(...labels)};
      hit(["累","疲惫","没力气","不想动","提不起劲","撑不住"],["tired"],emotions);
      hit(["焦虑","紧张","担心","心里很慌"],["anxious"],emotions);
      hit(["孤单","孤独","一个人","没人陪"],["lonely"],emotions);
      hit(["无聊","不知道看什么","随便","随机"],["bored"],emotions);
      hit(["难过","伤心","低落"],["sad"],emotions);
      hit(["失去","去世","葬礼","哀伤"],["grieving"],emotions);
      hit(["烦","烦躁","受不了","火大","吐槽"],["irritated"],emotions);
      hit(["迷茫","不知道怎么办","想不明白","没有方向"],["confused"],emotions);
      hit(["没自信","怀疑自己","不够格","配不上"],["insecure"],emotions);
      hit(["怀旧","想起以前","时间过得太快"],["nostalgic"],emotions);

      hit(["工作很累","工作好累","工作压力","加班","老板","职场","打开电脑"],["work_stress"],situations);
      hit(["考试","学习","作业","复习"],["study_stress"],situations);
      hit(["面试"],["job_interview","big_day","performance_anxiety"],situations);
      hit(["职业","未来","不知道以后","不知道做什么","没有方向","别人都在前进"],["career_uncertainty","feeling_lost"],situations);
      hit(["分手","失恋","被甩","放不下前任"],["heartbreak"],situations);
      hit(["约会","暧昧","喜不喜欢我","关系很模糊"],["dating_confusion"],situations);
      hit(["工作以后很难交到新朋友","很难交到新朋友","成年人交友","工作后没朋友"],["adult_friendship"],situations);
      hit(["朋友利用","利用我","有毒朋友","背叛","结束友情","单方面付出"],["friendship_conflict"],situations);
      hit(["追星","年纪大了还","幼稚吗"],["fandom_age_anxiety"],situations);
      hit(["创作","写不出","没灵感","作品没人看","没人看","坚持到底","没有意义"],["creative_block"],situations);
      hit(["效率","作息","自律","拖延"],["productivity"],situations);
      hit(["一个人吃饭","吃饭","夜宵","陪我吃"],["eating_alone"],situations);
      hit(["通勤","上班路上","回家路上","地铁"],["commuting"],situations);
      hit(["睡前","睡觉前","准备睡"],["before_sleep"],situations);
      hit(["谷底","失败","归零","重新开始"],["rock_bottom","starting_over"],situations);
      hit(["新粉","刚认识 epik high","入坑","补课"],["new_fan"],situations);
      hit(["买没用的","冲动消费","购物车","总想买"],["impulse_shopping"],situations);
      hit(["刷手机","戒不掉手机","屏幕时间","信息太多"],["tech_fatigue"],situations);
      hit(["电影都是续集","全是重启","电影变难看"],["movie_fatigue"],situations);
      hit(["鬼故事","灵异"],["want_spooky_fun"],situations);
      hit(["tukutz","图酷茨","土库兹"],["want_tukutz"],situations);

      hit(["想笑","搞笑","好笑","笑一下","发疯"],["laugh","distraction"],effects);
      hit(["陪我","陪伴","有人说话","背景音","不用回应"],["company","relax"],effects);
      hit(["建议","怎么办","该不该","告诉我实话","给个方向"],["advice","clarity"],effects);
      hit(["想一想","整理思绪","认真想","思考","理清"],["reflection"],effects);
      hit(["动力","鼓起勇气","打气","自信","行动起来"],["motivation","confidence"],effects);
      hit(["了解","幕后","歌单","发现","故事"],["discover"],effects);
      hit(["安慰","被理解","共鸣","原来不只我","正常吗","是不是只有我"],["comfort","validation"],effects);

      hit(["电影","letterboxd","奥斯卡"],["movies"],interests);
      hit(["歌曲幕后","制作幕后","歌怎么写"],["song_lore","behind_the_scenes"],interests);
      hit(["合作幕后","合作曲","collab"],["kpop","collaboration"],interests);
      hit(["韩国","韩国文化"],["korea"],interests);
      hit(["夜宵","美食","吃什么"],["food"],interests);
      hit(["reddit","脑洞"],["reddit"],interests);
      hit(["成员互损","互相拆台"],["epik_high_banter"],interests);
      hit(["怎么认识","成团","成员故事","起源"],["epik_high_history","member_stories"],interests);
      hit(["鬼故事","灵异"],["ghost_stories"],interests);
      hit(["tukutz","图酷茨","土库兹"],["Tukutz"],members);
      hit(["mithra","米斯拉"],["Mithra"],members);
      hit(["ateez","hongjoong","mingi"],["ATEEZ"],members);
      hit(["怕鬼","不要鬼","不要灵异"],["ghost_stories","paranormal"],avoid);
      hit(["不要沉重","轻松一点","别太沉重"],["heavy_topics"],avoid);

      const noAdvice=has(t,["不要建议","不想听建议","不想听大道理","别分析","不要分析","不想解决","不想被分析"]);
      const lowAttention=has(t,["不想动脑","听不进去","背景音","做家务","随便听","没精力"]);
      const highAttention=has(t,["认真听","深入","深度","想理清"]);
      const lowEnergy=has(t,["安静","低刺激","不要太吵","不太吵","轻一点"]);
      const highEnergy=has(t,["高能","吵一点","热血","发疯"]);
      const shuffle=has(t,["随便","不知道看什么","随机","shuffle"]);

      if(noAdvice){for(let i=effects.length-1;i>=0;i--)if(["advice","clarity","reflection"].includes(effects[i]))effects.splice(i,1);effects.push("distraction")}
      if(shuffle){situations.push("casual_watching");effects.push("discover","company")}
      if(interests.length||members.length)effects.push("discover");
      if(interests.includes("reddit"))effects.push("laugh","distraction");
      if(interests.includes("epik_high_banter"))effects.push("laugh","fandom_connection");
      if(interests.includes("ghost_stories"))effects.push("thrill","laugh","discover");

      if(!effects.length){
        if(situations.includes("heartbreak")||situations.includes("friendship_conflict")||situations.includes("career_uncertainty")||situations.includes("adult_friendship"))effects.push(noAdvice?"distraction":"comfort",noAdvice?"laugh":"reflection",...(noAdvice?[]:["advice"]));
        else if(situations.includes("rock_bottom")||situations.includes("starting_over"))effects.push("motivation","comfort","reflection");
        else if(situations.includes("productivity"))effects.push("reflection","motivation","validation");
        else if(situations.includes("fandom_age_anxiety"))effects.push("validation","comfort");
        else if(situations.includes("new_fan"))effects.push("discover","fandom_connection");
        else if(emotions.includes("tired")||emotions.includes("lonely"))effects.push("company","relax");
        else if(emotions.includes("irritated")||emotions.includes("bored"))effects.push("laugh","distraction");
        else effects.push("discover","company");
      }

      const direct=[
        ["Need_Validation",1,["是不是只有我","我正常吗","我是不是太","原来不只我","被理解","共鸣","幼稚吗"]],
        ["Need_Company",1,["陪我","有人陪","有人说话","背景音","不用回应"]],
        ["Need_Laughter",1,["想笑","搞笑","最好笑","笑一下","发疯"]],
        ["Need_Release",.95,["想吐槽","发泄","受不了了","烦死了"]],
        ["Need_Escape",1,["不想解决","别分析","不要大道理","放空","转移注意力","不想被分析"]],
        ["Need_Hope",.95,["还有希望吗","还来得及吗","坚持有用吗","坚持到底","有没有意义","未来会好吗"]],
        ["Need_Restart",1,["重新开始","从头再来","归零"]],
        ["Need_Courage",.95,["需要勇气","不敢","鼓起勇气"]],
        ["Need_Confidence",1,["需要自信","给我打气","让我有底气"]],
        ["Need_Clarity",1,["想理清","想明白","到底怎么办","该不该","给个方向"]],
        ["Need_Perspective",.9,["换个角度","怎么看","为什么会这样","重新理解"]],
        ["Need_Reflection",.9,["认真想想","整理自己","深入一点","反思"]],
        ["Need_SelfAcceptance",1,["接受自己","我是不是很差","我是不是很幼稚","我不够好","我配吗"]],
        ["Need_SelfUnderstanding",.95,["了解自己","我为什么这样","人格"]],
        ["Need_Boundaries",1,["边界","被利用","利用我","总是我付出","要不要绝交","怎么拒绝"]],
        ["Need_Connection",.9,["想认识他们","成员故事","成团史","粉丝连接"]],
        ["Need_Belonging",.9,["没有归属感","融不进去","我还算粉丝吗","想交朋友"]],
        ["Need_Curiosity",.9,["好奇","想知道","幕后","冷知识","故事"]],
        ["Need_CreativeInspiration",.95,["创作灵感","写不出来","作品没人看","没人看","坚持到底"]],
        ["Need_Structure",.95,["需要计划","建立作息","怎么自律"]],
        ["Need_Energy",1,["给我能量","热血一点","马上行动","燃起来"]],
        ["Need_Ease",.9,["轻松一点","安静一点","低刺激","放松"]],
        ["Need_SafeDistance",1,["不想直接聊自己","借电影","间接一点","不要直接分析感情"]],
        ["Need_Thrill",1,["想听鬼故事","刺激一点","灵异"]],
        ["Need_PermissionToFeel",1,["我可以难过吗","笑出来是不是不对","我是不是不该这样"]]
      ];
      direct.forEach(([n,w,terms])=>{if(has(t,terms))addNeed(needs,n,w)});

      const effectMap={
        laugh:[["Need_Laughter",1],["Need_Release",.65]],distraction:[["Need_Escape",1],["Need_Ease",.55]],
        company:[["Need_Company",1],["Need_Connection",.55]],comfort:[["Need_Comfort",.9],["Need_Validation",.8],["Need_Company",.55]],
        reflection:[["Need_Reflection",.9],["Need_Perspective",.75]],advice:[["Need_PracticalDirection",.9],["Need_Clarity",.85]],
        motivation:[["Need_Hope",.8],["Need_Courage",.8],["Need_Energy",.65]],validation:[["Need_Validation",1],["Need_SelfAcceptance",.55]],
        discover:[["Need_Curiosity",.9]],relax:[["Need_Ease",.85],["Need_Company",.55]],clarity:[["Need_Clarity",1]],
        confidence:[["Need_Confidence",1],["Need_Courage",.8]],fandom_connection:[["Need_Connection",.95],["Need_Belonging",.75]],
        thrill:[["Need_Thrill",1]]
      };
      uniq(effects).forEach(e=>(effectMap[e]||[]).forEach(([n,w])=>addNeed(needs,n,w)));
      const situationMap={
        work_stress:[["Need_Validation",.65],["Need_Company",.55],["Need_Release",.45]],
        career_uncertainty:[["Need_Clarity",.75],["Need_Hope",.7],["Need_Perspective",.65]],
        heartbreak:[["Need_Validation",.75],["Need_Comfort",.7],["Need_Company",.55]],
        friendship_conflict:[["Need_Boundaries",.9],["Need_Clarity",.65],["Need_Validation",.55]],
        adult_friendship:[["Need_Belonging",.8],["Need_Connection",.75]],
        fandom_age_anxiety:[["Need_SelfAcceptance",.9],["Need_Belonging",.7],["Need_Validation",.65]],
        creative_block:[["Need_CreativeInspiration",.85],["Need_CreativeCourage",.75],["Need_Hope",.55]],
        productivity:[["Need_Structure",.9]],eating_alone:[["Need_Company",.85],["Need_Ease",.55]],
        before_sleep:[["Need_Ease",.8],["Need_Company",.55]],rock_bottom:[["Need_Hope",.9],["Need_Restart",.9]],
        starting_over:[["Need_Restart",.95],["Need_Hope",.8]],new_fan:[["Need_Connection",.8],["Need_Curiosity",.75]],
        impulse_shopping:[["Need_SelfUnderstanding",.75],["Need_Clarity",.5]],tech_fatigue:[["Need_Perspective",.65],["Need_Ease",.55]],
        job_interview:[["Need_Confidence",.95],["Need_Courage",.8],["Need_Energy",.75]],feeling_lost:[["Need_Clarity",.8],["Need_Perspective",.7]],
        want_spooky_fun:[["Need_Thrill",.95]],want_tukutz:[["Need_Laughter",.9],["Need_Connection",.7]]
      };
      uniq(situations).forEach(s=>(situationMap[s]||[]).forEach(([n,w])=>addNeed(needs,n,w)));
      if(emotions.includes("tired")){addNeed(needs,"Need_Ease",.65);addNeed(needs,"Need_Company",.55)}
      if(emotions.includes("lonely"))addNeed(needs,"Need_Company",.8);
      if(emotions.includes("irritated"))addNeed(needs,"Need_Release",.75);
      if(emotions.includes("insecure")){addNeed(needs,"Need_SelfAcceptance",.75);addNeed(needs,"Need_Validation",.65)}
      if(noAdvice){delete needs.Need_PracticalDirection;delete needs.Need_Clarity;addNeed(needs,"Need_Escape",1)}
      if(situations.includes("heartbreak")&&interests.includes("movies")){addNeed(needs,"Need_SafeDistance",1);addNeed(needs,"Need_Perspective",.75);context.push("heartbreak","need_safe_distance","movie_night","need_reflection")}
      if(lowEnergy||situations.includes("before_sleep")){addNeed(needs,"Need_Ease",1);context.push("low_energy","need_background")}
      if(shuffle&&(lowEnergy||situations.includes("before_sleep"))){needs.Need_Curiosity=Math.min(needs.Need_Curiosity||0,.45);addNeed(needs,"Need_Company",.9)}

      // Fine-grained context aligned to the database.
      if(situations.includes("work_stress"))context.push("work_stress","bad_day","low_energy","feeling_alone_in_small_struggles","need_background");
      if(situations.includes("creative_block"))context.push("creative_block","lack_of_recognition","delayed_reward","want_to_give_up");
      if(situations.includes("friendship_conflict"))context.push("friendship_conflict","being_used","one_sided_friendship","need_boundaries");
      if(situations.includes("adult_friendship"))context.push("adult_friendship");
      if(situations.includes("fandom_age_anxiety"))context.push("fandom_age_anxiety","imposter_syndrome");
      if(situations.includes("career_uncertainty"))context.push("career_uncertainty","feeling_lost");
      if(situations.includes("before_sleep"))context.push("before_sleep");
      if(situations.includes("casual_watching"))context.push("casual_watching");
      if(interests.includes("song_lore"))context.push("want_song_lore","epik_high_fandom","creative_inspiration");
      if(interests.includes("movies"))context.push("movie_fan","movie_night");
      if(interests.includes("epik_high_history"))context.push("epik_high_history","want_member_stories","new_fan");
      if(interests.includes("food"))context.push("food_interest","eating_alone");
      if(interests.includes("ghost_stories"))context.push("want_spooky_fun","ghost_story_interest");

      const needStates=Object.entries(needs).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
      const offerMap={
        Need_Validation:["Offer_Validation","Offer_Comfort"],Need_Company:["Offer_Company","Offer_Comfort"],Need_Hope:["Offer_Hope","Offer_Motivation"],
        Need_Restart:["Offer_Hope","Offer_Courage"],Need_Belonging:["Offer_FandomConnection","Offer_Company"],Need_Release:["Offer_Release","Offer_Laugh"],
        Need_Laughter:["Offer_Laugh","Offer_Lightness"],Need_Perspective:["Offer_Perspective","Offer_Reflection"],Need_Reflection:["Offer_Reflection","Offer_Perspective"],
        Need_Curiosity:["Offer_Curiosity"],Need_Courage:["Offer_Courage","Offer_Hope","Offer_Motivation"],Need_Clarity:["Offer_PracticalAdvice","Offer_Perspective"],
        Need_Connection:["Offer_Company","Offer_FandomConnection"],Need_SelfAcceptance:["Offer_Validation","Offer_SelfInsight"],Need_SelfUnderstanding:["Offer_SelfInsight","Offer_Perspective"],
        Need_Confidence:["Offer_Motivation","Offer_Energy","Offer_Courage"],Need_CreativeCourage:["Offer_CreativeInspiration","Offer_Courage","Offer_Hope"],
        Need_Thrill:["Offer_Play","Offer_Laugh","Offer_Curiosity"],Need_Boundaries:["Offer_PracticalAdvice","Offer_Validation","Offer_Perspective"],
        Need_Ease:["Offer_Company","Offer_Lightness","Offer_Escape"],Need_Comfort:["Offer_Comfort","Offer_Company","Offer_Validation"],
        Need_Structure:["Offer_PracticalAdvice","Offer_Motivation"],Need_SafeDistance:["Offer_Perspective","Offer_Reflection"],
        Need_PracticalDirection:["Offer_PracticalAdvice"],Need_CreativeInspiration:["Offer_CreativeInspiration","Offer_Curiosity"],
        Need_Energy:["Offer_Energy","Offer_Motivation"],Need_PermissionToFeel:["Offer_Validation","Offer_Company"],Need_Escape:["Offer_Escape","Offer_Laugh","Offer_Company"]
      };
      return{
        rawMessage:message,emotions:uniq(emotions),situations:uniq(situations),desiredEffects:uniq(effects),needStates,needProfile:needs,
        desiredOffers:uniq(needStates.flatMap(n=>offerMap[n]||[])),contextTags:uniq([...context,...situations]),
        preferredEnergy:highEnergy?5:lowEnergy?1:effects.includes("laugh")?4:3,
        attentionCapacity:lowAttention||effects.includes("company")?1:highAttention?5:3,
        contentInterests:uniq(interests),memberOrGuestInterests:uniq(members),sensitiveTopicsToAvoid:uniq(avoid),
        contentScorePreferences:{funny:0,comfort:0,reflection:0},
        explicitPreferences:{wantsAdvice:!noAdvice&&effects.includes("advice"),avoidsAdvice:noAdvice,wantsLaugh:effects.includes("laugh"),wantsBackgroundAudio:effects.includes("company")||lowAttention,wantsDeepReflection:effects.includes("reflection")||highAttention,wantsLowIntensity:lowEnergy||avoid.includes("heavy_topics")},
        confidence:Math.min(.97,.42+(emotions.length+situations.length+interests.length+context.length+needStates.length)*.055),
        needsClarification:emotions.length+situations.length+interests.length+needStates.length===0&&message.trim().length<8
      }
    }

    function needMatch(i,e){
      const p=i.needProfile[e.curation.coreNeedPrimary]||0;
      const positives=e.curation.coreNeedSecondary.map(n=>i.needProfile[n]||0).filter(v=>v>0).sort((a,b)=>b-a);
      const s=positives.length?positives.slice(0,2).reduce((a,b)=>a+b,0)/Math.min(2,positives.length):0;
      return Math.min(1,Math.max(p,s*.82,p*.72+s*.45))
    }
    function offerMatch(i,e){
      if(!i.desiredOffers.length)return .45;const d=new Set(i.desiredOffers);let s=d.has(e.curation.primaryOffer)?1:0;
      s+=Math.min(.7,e.curation.secondaryOffers.filter(o=>d.has(o)).length*.32);return Math.min(1,s)
    }
    function contextMatch(i,e){
      if(!i.contextTags.length)return .4;const set=new Set(e.curation.recommendedWhen.map(x=>x.toLowerCase()));
      const hits=i.contextTags.filter(x=>set.has(x.toLowerCase())).length;return Math.min(1,hits/i.contextTags.length*.75+(hits?0.12:0))
    }
    function compact(s){return s.toLowerCase().replace(/[\s\p{P}\p{S}]+/gu,"").replace(/今天|最近|现在|感觉|觉得|有点|一个|真的|就是|怎么|为什么|是不是|我|你|他|她|它/g,"")}
    function grams(s){s=compact(s);const a=new Set();if(s.length<=2){if(s)a.add(s);return a}for(let x=0;x<=s.length-2;x++)a.add(s.slice(x,x+2));return a}
    function dice(a,b){const A=grams(a),B=grams(b);if(!A.size||!B.size)return 0;let h=0;A.forEach(x=>{if(B.has(x))h++});return 2*h/(A.size+B.size)}
    function resonance(i,e){return Math.min(1,Math.max(...[e.curation.hiddenQuestionZh,e.curation.transformationBeforeZh,e.curation.emotionalValidationZh,e.curation.curatorNoteZh,...e.sampleQueries].map(x=>dice(i.rawMessage,x)),0)*2.2)}
    function interest(i,e){const terms=[...i.contentInterests,...i.memberOrGuestInterests];if(!terms.length)return .5;const h=[...e.mainTopics,e.memberOrGuestFocus,e.formatType,e.summaryZh,...e.curation.recommendedWhen].join(" ").toLowerCase();return terms.filter(x=>h.includes(x.toLowerCase())).length/terms.length}
    function profile(i,e){const x=[[i.contentScorePreferences.funny,e.scores.funny],[i.contentScorePreferences.comfort,e.scores.comfort],[i.contentScorePreferences.reflection,e.scores.reflection]].filter(x=>x[0]>0);return x.length?{active:true,score:x.reduce((s,v)=>s+close(v[0],v[1]),0)/x.length}:{active:false,score:0}}
    function conflict(i,e){
      const joined=(e.sensitiveTopics.join(" ")+" "+e.contentWarning+" "+e.curation.avoidWhen.join(" ")).toLowerCase();
      if(i.sensitiveTopicsToAvoid.some(x=>x!=="heavy_topics"&&joined.includes(x)))return true;
      if(i.sensitiveTopicsToAvoid.includes("heavy_topics")&&e.curation.emotionalIntensity>=4)return true;
      if(i.explicitPreferences.wantsLowIntensity&&e.curation.emotionalIntensity>=5)return true;
      if(i.situations.includes("before_sleep")&&(e.episodeNumber===28||e.curation.conversationEnergy>=5))return true;
      if(i.explicitPreferences.avoidsAdvice&&i.explicitPreferences.wantsLaugh&&e.curation.emotionalIntensity>=4)return true;
      return false
    }
    function score(i,e){
      const n=needMatch(i,e),c=contextMatch(i,e),o=offerMatch(i,e),r=resonance(i,e);
      const el=close(i.preferredEnergy,e.curation.conversationEnergy)*.48+close(i.attentionCapacity,e.curation.cognitiveLoad)*.52;
      const it=interest(i,e),cur=e.curation.curatorPriority/5,pr=profile(i,e);
      let total=n*.38+c*.18+o*.14+r*.10+el*.09+it*.06+cur*.05;
      if(it>=1&&(i.contentInterests.length||i.memberOrGuestInterests.length))total+=.22;
      if(c>=.75)total+=.11;if(n>=.75)total+=.09;if(e.curation.coreNeedPrimary===i.needStates[0])total+=.08;
      if(i.situations.includes("casual_watching")&&SAFE_SHUFFLE.has(e.episodeNumber))total+=.1;
      if(i.explicitPreferences.wantsLowIntensity&&e.curation.conversationEnergy>=4)total-=.12*(e.curation.conversationEnergy-3);
      if(i.explicitPreferences.wantsBackgroundAudio&&e.curation.cognitiveLoad<=2)total+=.06;
      if(pr.active)total=total*.68+pr.score*.48;
      return{episode:e,score:Math.max(0,total),breakdown:{need:n,context:c,offering:o,resonance:r,energyLoad:el,interest:it,curator:cur,contentProfile:pr.active?pr.score:0}}
    }
    function rank(i,ex=[]){const X=new Set(ex);let p=EPISODES.filter(e=>!X.has(e.episodeNumber)&&!conflict(i,e));if(!p.length)p=EPISODES.filter(e=>!X.has(e.episodeNumber));return p.map(e=>score(i,e)).sort((a,b)=>b.score-a.score)}
    function diversity(a,b){let d=0;if(a.curation.menuCategory!==b.curation.menuCategory)d+=.25;if(a.curation.primaryOffer!==b.curation.primaryOffer)d+=.3;if(a.curation.coreNeedPrimary!==b.curation.coreNeedPrimary)d+=.2;d+=Math.min(1,Math.abs(a.curation.conversationEnergy-b.curation.conversationEnergy)/3)*.15;return d}
    function selectPair(r){const p=r[0],min=p.score*.62,alts=new Set(p.episode.curation.alternativeEpisodes);const x=r.slice(1).filter(v=>v.score>=min).map(v=>({item:v,s:v.score/p.score*.62+diversity(p.episode,v.episode)*.38+(alts.has(v.episode.episodeNumber)?.18:0)})).sort((a,b)=>b.s-a.s);return{primary:p,backup:(x[0]||{item:r[1]}).item}}

    const needLabels={Need_Validation:"被理解",Need_Company:"有人陪着",Need_Hope:"重新看见希望",Need_Restart:"允许自己重来",Need_Belonging:"找到归属感",Need_Release:"把情绪放出来",Need_Laughter:"先笑一下",Need_Perspective:"换一个角度",Need_Reflection:"慢慢想清楚",Need_Curiosity:"满足好奇心",Need_Courage:"多一点勇气",Need_Clarity:"理清下一步",Need_Connection:"重新感到连接",Need_SelfAcceptance:"少一点否定自己",Need_SelfUnderstanding:"更理解自己",Need_Confidence:"找回一点底气",Need_CreativeCourage:"相信创作判断",Need_Boundaries:"确认自己的边界",Need_Ease:"把节奏放轻",Need_Comfort:"被轻轻接住",Need_Structure:"重新建立秩序",Need_SafeDistance:"隔一点距离整理自己",Need_PracticalDirection:"得到具体方向",Need_CreativeInspiration:"找回创作灵感",Need_Energy:"把状态拉起来",Need_PermissionToFeel:"允许复杂情绪存在",Need_Escape:"暂时不解决问题"};
    function opening(i){const top=i.needStates.slice(0,4),H=n=>top.includes(n);
      if(i.explicitPreferences.avoidsAdvice&&H("Need_Escape"))return"听起来，你今天不是来找答案的。先不用把事情想通，也不用急着把自己调整好。";
      if(H("Need_Boundaries"))return"这段关系让你累的，可能不只是一次冲突，而是你已经反复怀疑：自己到底有没有资格说“不”。";
      if(H("Need_CreativeInspiration")||H("Need_CreativeCourage"))return"真正让人泄气的可能不只是作品暂时没人看，而是你开始怀疑：继续做下去还有没有意义。";
      if(H("Need_Hope")||H("Need_Restart"))return"你担心的可能不只是下一步怎么走，而是自己是不是已经落后太久、错过太多了。";
      if(H("Need_SelfAcceptance")&&i.situations.includes("fandom_age_anxiety"))return"你真正想确认的，可能不是追星够不够成熟，而是喜欢这些东西的自己有没有必要被否定。";
      if(H("Need_Company")&&i.attentionCapacity<=2)return"你现在可能没有力气继续处理问题，只是想让房间里有一点不需要你回应的声音。";
      if(H("Need_Validation")&&i.emotions.includes("tired"))return"真正累人的可能不只是事情本身，而是你已经没力气再解释：为什么这些小事也会把人耗光。";
      if(H("Need_Release")||i.emotions.includes("irritated"))return"有些烦恼不够大到值得解决，却足够一点点磨掉耐心。今天先不用讲道理。";
      if(H("Need_Clarity")||H("Need_PracticalDirection"))return"你现在缺的可能不是更多意见，而是一个能把混乱分开、让下一步稍微清楚一点的角度。";
      if(H("Need_Laughter"))return"收到。今天不一定要解决什么，先让脑袋换一个频道，把心情稍微松开一点。";
      return"听起来，你现在更需要的不是马上把事情解决，而是先找到一个能让心里松一点的入口。"
    }
    function why(e){return e.curation.whyTodayZh.replace(/^今天推荐(这一集|它)[，,：:]?\s*/u,"").replace(/^因为/u,"")}
    function clipText(str,max=52){const s=(str||"").replace(/\s+/g,' ').trim();return s.length>max?s.slice(0,max-1)+"…":s}
    function cleanSentence(str){return (str||"").replace(/^今天推荐(这一集|它)[，,：:]?/u,'').replace(/^因为/u,'').trim()}
    function xhsAudienceHook(e){
      const map={
        heartbreak:'刚分手 / 想找一点被理解的内容',
        grief_loss:'状态很脆弱，想被轻轻接住',
        bad_day:'今天被很多小事耗光了',
        work_stress:'下班后脑子很吵，只想找个能代入的内容',
        creative_inspiration:'创作卡住，想听一点幕后故事',
        want_song_lore:'想听歌背后的故事和八卦',
        movie_fatigue:'最近对电影和内容有点审美疲劳',
        need_background:'想放点不费力、但有陪伴感的背景内容',
        casual_watching:'随便点一集也能很快看进去',
        kpop_fandom:'K-pop / 节目粉丝会更容易上头',
        eating_alone:'一个人吃饭，想找点陪伴感',
        feeling_discouraged:'最近有点丧，想听真诚一点的内容'
      };
      const key=(e.bestForSituations||[]).find(k=>map[k]);
      return key?map[key]:(e.sampleQueries&&e.sampleQueries[0])||'想找一集能很快看进去、又有点内容的节目';
    }
    function xhsHighlight(e){
      if(e.scores.funny>=4)return e.evidenceSummary || e.summaryZh || e.editorNote;
      return e.summaryZh || e.evidenceSummary || e.editorNote;
    }
    function xhsListenFor(e){
      return e.memberOrGuestFocus || e.coreThemeZh || (e.mainTopics||[]).slice(0,3).join(' / ');
    }
    function xhsGoodListen(e){
      const parts=[];
      const seen=new Set();
      [e.coreThemeZh, xhsListenFor(e)].forEach(v=>{
        const s=(v||'').trim();
        if(s && !seen.has(s)){seen.add(s);parts.push(s)}
      });
      return parts.join('｜') || e.summaryZh || splitTitle(e.title);
    }
    function xhsExtraIntro(e){
      const candidates=[
        e.summaryZh,
        e.editorNote,
        (e.mainTopics||[]).slice(0,4).join('、'),
        xhsAudienceHook(e)
      ].map(v=>(v||'').trim()).filter(Boolean);
      for(const c of candidates){
        if(c !== (e.evidenceSummary||'').trim()) return c;
      }
      return candidates[0] || splitTitle(e.title);
    }
    function cardBullets(e){
      const bullets=[
        ['🎧 好听', xhsGoodListen(e)],
        ['🤣 好玩', xhsHighlight(e)]
      ];
      return `<ul class="dropBullets xhsBullets">${bullets.map(([label,txt])=>`<li><b>${esc(label)}</b><span>${esc(clipText(txt,92))}</span></li>`).join('')}</ul>`;
    }
    function best(e,i){if(i.situations.includes("eating_alone"))return e.curation.bestServedWith.find(x=>x.includes("吃"))||"一个人吃饭时";if(i.situations.includes("commuting"))return e.curation.bestServedWith.find(x=>x.includes("通勤")||x.includes("路上"))||"通勤途中";return e.curation.bestServedWith.slice(0,2).join(" · ")}
    function offerDirection(e){const o=e.curation.primaryOffer;if(["Offer_Laugh","Offer_Release"].includes(o))return"把情绪笑出来、吐槽掉";if(["Offer_Company","Offer_Comfort"].includes(o))return"先有人陪着，不急着处理";if(o==="Offer_PracticalAdvice")return"更直接地理清下一步";if(["Offer_Perspective","Offer_Reflection"].includes(o))return"隔一点距离重新理解这件事";if(["Offer_Hope","Offer_Motivation"].includes(o))return"把一点希望和行动力找回来";if(["Offer_Curiosity","Offer_CreativeInspiration"].includes(o))return"用好奇心把注意力带到别处";if(o==="Offer_Validation")return"先确认自己的感受不是小题大做";return"从另一种陪伴方式进入"}
    function backupDiff(a,b){if(a.curation.primaryOffer!==b.curation.primaryOffer)return`另一种方向是「${offerDirection(b)}」。它不会重复主推荐的陪伴方式。`;if(b.curation.conversationEnergy<a.curation.conversationEnergy)return"这一集会把节奏放低一点。";if(b.curation.conversationEnergy>a.curation.conversationEnergy)return"这一集会更热闹一点，适合想把状态往上拉的时候。";return`它会用 ${b.curation.menuEmoji} ${b.curation.menuCategory} 的方式，换一个情绪距离陪你。`}

    function addBubble(text,kind){const el=document.createElement("div");el.className="bubble "+kind;el.textContent=text;stream.appendChild(el);return el}
    function getDockHeight(){const dock=document.querySelector('.iosControlArea');return dock?Math.max(88,Math.round(dock.getBoundingClientRect().height)):104}
    function scrollEnd(behavior="smooth"){
      const dockOffset=getDockHeight()+24;
      const top=Math.max(0,Math.max(document.body.scrollHeight,document.documentElement.scrollHeight)-window.innerHeight+dockOffset);
      requestAnimationFrame(()=>{try{window.scrollTo({top,behavior})}catch(err){window.scrollTo(0,top)}stream.scrollTop=stream.scrollHeight})
    }
    function scrollToRecommendation(element,behavior="smooth",offset=72){
      if(!element)return;
      requestAnimationFrame(()=>{
        const rect=element.getBoundingClientRect();
        const targetTop=Math.max(0,window.scrollY+rect.top-offset);
        try{window.scrollTo({top:targetTop,behavior})}catch(err){window.scrollTo(0,targetTop)}
        if(stream&&element.offsetTop)stream.scrollTop=Math.max(0,element.offsetTop-18)
      })
    }
    function debug(i,r){$("#intentDebug").textContent=JSON.stringify(i,null,2);$("#scoreDebug").textContent=r.slice(0,5).map((x,n)=>`${n+1}. EP.${x.episode.episodeNumber} ${x.score.toFixed(4)}\nneed ${x.breakdown.need.toFixed(2)} · context ${x.breakdown.context.toFixed(2)}\n${splitTitle(x.episode.title)}`).join("\n\n")}
    function renderRec(pair,i,r){
      const wrap=document.createElement("div");
      wrap.className="recBlock airDropRecommendation";
      const warning=e=>e.contentWarning?`<p class="dropWarning">内容提示：${esc(e.contentWarning)}</p>`:"";
      const scoreLine=e=>`<div class="dropScores">
        <span><b>好笑系数</b>${dots(e.scores.funny)}</span>
        <span><b>安慰系数</b>${dots(e.scores.comfort)}</span>
        <span><b>思考系数</b>${dots(e.scores.reflection)}</span>
      </div>`;
      const cardMarkup=(episode,role)=>`<header class="dropHeader">
              <h3>AirDrop</h3>
              <p>Hey Tablo 想要分享 1 集视频</p>
            </header>
            <button type="button" class="dropMedia redEpisodeOpen" data-episode-number="${episode.episodeNumber}" data-episode-title="${esc(splitTitle(episode.title))}" aria-label="查看 EP.${episode.episodeNumber} 节目信息">
              <img src="${esc(episodeThumb(episode.episodeNumber))}" alt="${esc(splitTitle(episode.title))} 节目封面">
              <div class="videoFallback">HEY TABLO · EP.${episode.episodeNumber}</div>
              <span class="episodeBadge">EP.${episode.episodeNumber}</span>
            </button>
            <div class="dropBody">
              <h2><span class="dropEpisodeNumber">EP.${episode.episodeNumber}</span>${esc(splitTitle(episode.title))}</h2>
              ${cardBullets(episode)}
              ${warning(episode)}
              ${scoreLine(episode)}
            </div>
            <footer class="dropActions">
              <button type="button" data-drop-decline="${role}">下次再说</button>
              <button type="button" class="redEpisodeOpen acceptEpisode" data-episode-number="${episode.episodeNumber}" data-episode-title="${esc(splitTitle(episode.title))}">收下这集</button>
            </footer>`;

      wrap.innerHTML=`
        <div class="airdropTitleRow">
          <strong>Hey Tablo 想与你分享</strong>
          <span>左右滑动或点箭头切换</span>
        </div>
        <div class="airdropStageShell">
          <button type="button" class="stageArrow left" data-stage-nav="primary" aria-label="查看上一张推荐">‹</button>
          <div class="airdropStage" aria-label="推荐视频卡片">
            <article class="airdropCard primaryDrop" data-card="primary"></article>
            <article class="airdropCard secondaryDrop" data-card="secondary" tabindex="0"></article>
          </div>
          <button type="button" class="stageArrow right" data-stage-nav="secondary" aria-label="查看下一张推荐">›</button>
        </div>

        <div class="cardSwitcher">
          <button type="button" class="active" data-show-card="primary"></button>
          <button type="button" data-show-card="secondary"></button>
        </div>

        <div class="actions iosAfterActions">
          <button data-act="another">↻ 换一组</button>
          <button data-act="copy">⧉ 复制</button>
        </div>`;

      stream.appendChild(wrap);
      const stageShell=wrap.querySelector(".airdropStageShell");
      const stage=wrap.querySelector(".airdropStage");
      const primaryCard=wrap.querySelector('[data-card="primary"]');
      const secondaryCard=wrap.querySelector('[data-card="secondary"]');
      const stageArrows={
        primary:wrap.querySelector('[data-stage-nav="primary"]'),
        secondary:wrap.querySelector('[data-stage-nav="secondary"]')
      };
      const switchButtons={
        primary:wrap.querySelector('[data-show-card="primary"]'),
        secondary:wrap.querySelector('[data-show-card="secondary"]')
      };

      const state={
        intent:i,
        ranked:[...r],
        current:{
          primary:pair.primary.episode,
          secondary:pair.backup.episode
        },
        seen:uniq([pair.primary.episode.episodeNumber,pair.backup.episode.episodeNumber]),
        activeCard:"primary"
      };

      const reducedMotion=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const motionCards=[primaryCard,secondaryCard];
      const liveStyle=card=>({transform:getComputedStyle(card).transform,opacity:getComputedStyle(card).opacity});
      const cancelCardAnimations=()=>motionCards.forEach(card=>{if(card.getAnimations)card.getAnimations().forEach(animation=>animation.cancel())});
      const clearCardInline=()=>motionCards.forEach(card=>{card.style.transform='';card.style.opacity='';card.style.willChange=''});
      const animateStageSwitch=(name,velocity=0)=>{
        const current=motionCards.map(liveStyle);
        cancelCardAnimations();
        clearCardInline();
        stage.classList.toggle("showSecondary",name==="secondary");
        const target=motionCards.map(liveStyle);
        if(reducedMotion){clearCardInline();return;}
        const speed=Math.min(Math.abs(velocity),1600);
        const duration=Math.max(180,Math.min(340,300-speed*.06));
        motionCards.forEach((card,index)=>{
          card.style.transform=current[index].transform;
          card.style.opacity=current[index].opacity;
          card.style.willChange='transform,opacity';
          const animation=card.animate([
            {transform:current[index].transform,opacity:current[index].opacity},
            {transform:target[index].transform,opacity:target[index].opacity}
          ],{duration,easing:'cubic-bezier(.22,.8,.2,1)',fill:'forwards'});
          animation.onfinish=()=>{card.style.transform='';card.style.opacity='';card.style.willChange='';animation.cancel()};
        });
      };
      const showCard=(name,velocity=0)=>{
        state.activeCard=name;
        Object.entries(switchButtons).forEach(([key,btn])=>btn.classList.toggle("active",key===name));
        Object.entries(stageArrows).forEach(([key,btn])=>{if(btn){btn.classList.toggle("active",key===name);btn.setAttribute('aria-pressed',key===name?'true':'false')}});
        animateStageSwitch(name,velocity);
      };

      const syncSwitcher=()=>{
        switchButtons.primary.textContent=`EP.${state.current.primary.episodeNumber} · ${splitTitle(state.current.primary.title)}`;
        switchButtons.secondary.textContent=`EP.${state.current.secondary.episodeNumber} · ${splitTitle(state.current.secondary.title)}`;
        primaryCard.setAttribute('aria-label',`主推荐：${splitTitle(state.current.primary.title)}`);
        secondaryCard.setAttribute('aria-label',`另一条推荐：${splitTitle(state.current.secondary.title)}`);
      };

      const renderCards=()=>{
        primaryCard.innerHTML=cardMarkup(state.current.primary,'primary');
        secondaryCard.innerHTML=cardMarkup(state.current.secondary,'secondary');
        syncSwitcher();
        latest={p:state.current.primary,b:state.current.secondary};
        excluded=uniq([...excluded,state.current.primary.episodeNumber,state.current.secondary.episodeNumber]);
      };

      const nextEpisode=(extraExclude=[])=>{
        const blocked=uniq([...state.seen,...extraExclude]);
        let hit=state.ranked.find(item=>!blocked.includes(item.episode.episodeNumber));
        if(!hit){
          state.ranked=rank(state.intent,uniq([...excluded,...blocked]));
          hit=state.ranked.find(item=>!blocked.includes(item.episode.episodeNumber));
        }
        if(!hit)return null;
        state.seen=uniq([...state.seen,hit.episode.episodeNumber]);
        return hit.episode;
      };

      const copyCurrentRecommendations=button=>{
        const p=state.current.primary,b=state.current.secondary;
        const copyText=`${p.curation.menuEmoji} HEY TABLO EP.${p.episodeNumber}
${splitTitle(p.title)}
${why(p)}

${b.curation.menuEmoji} HEY TABLO EP.${b.episodeNumber}
${splitTitle(b.title)}
${why(b)}`;
        if(typeof window.showSelectableText==="function"){
          window.showSelectableText(copyText,button.textContent||"推荐内容");
        }
      };

      let gesture=null;
      let blockClickUntil=0;
      const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
      const rubberband=(overshoot,dimension,constant=.55)=>(overshoot*dimension*constant)/(dimension+constant*Math.abs(overshoot));
      const matrixX=transform=>{
        if(!transform||transform==='none')return 0;
        try{return new DOMMatrixReadOnly(transform).m41}catch(error){
          const match=transform.match(/matrix\([^,]+,[^,]+,[^,]+,[^,]+,\s*([^,]+)/);
          return match?Number(match[1]):0;
        }
      };
      const visualProgress=()=>clamp(-matrixX(getComputedStyle(primaryCard).transform)/8,0,1);
      const renderGestureProgress=progress=>{
        const p=clamp(progress,-.18,1.18);
        primaryCard.style.transform=`translate3d(${-8*p}px,${12*p}px,0) rotate(${-1.6*p}deg) scale(${1-.04*p})`;
        secondaryCard.style.transform=`translate3d(${14*(1-p)}px,${12*(1-p)}px,0) rotate(${1.6*(1-p)}deg) scale(${.96+.04*p})`;
        primaryCard.style.opacity=String(clamp(1-.08*p,.88,1));
        secondaryCard.style.opacity=String(clamp(.92+.08*p,.88,1));
      };
      const pointerHistoryPush=(x,time)=>{
        if(!gesture)return;
        gesture.history.push({x,time});
        gesture.history=gesture.history.filter(item=>time-item.time<=110).slice(-6);
      };
      const releaseVelocity=()=>{
        if(!gesture||gesture.history.length<2)return 0;
        const first=gesture.history[0],last=gesture.history[gesture.history.length-1];
        return (last.x-first.x)/Math.max((last.time-first.time)/1000,.016);
      };
      const projectedDistance=(velocity,deceleration=.99)=>(velocity/1000)*deceleration/(1-deceleration);
      stageShell.addEventListener('pointerdown',event=>{
        if(event.pointerType==='mouse'&&event.button!==0)return;
        if(event.target.closest('.stageArrow'))return;
        const current=motionCards.map(liveStyle);
        cancelCardAnimations();
        motionCards.forEach((card,index)=>{card.style.transform=current[index].transform;card.style.opacity=current[index].opacity;card.style.willChange='transform,opacity'});
        gesture={id:event.pointerId,startX:event.clientX,startY:event.clientY,baseProgress:visualProgress(),progress:visualProgress(),intent:null,history:[{x:event.clientX,time:event.timeStamp}]};
        stage.classList.add('isSwiping');
        try{stageShell.setPointerCapture(event.pointerId)}catch(error){}
      });
      stageShell.addEventListener('pointermove',event=>{
        if(!gesture||gesture.id!==event.pointerId)return;
        const dx=event.clientX-gesture.startX,dy=event.clientY-gesture.startY;
        pointerHistoryPush(event.clientX,event.timeStamp);
        if(!gesture.intent&&Math.hypot(dx,dy)>=8)gesture.intent=Math.abs(dx)>Math.abs(dy)?'horizontal':'vertical';
        if(gesture.intent!=='horizontal')return;
        event.preventDefault();
        const width=Math.max(stage.clientWidth,1);
        let raw=gesture.baseProgress-dx/width;
        if(raw<0)raw=-rubberband(-raw*width,width)/width;
        if(raw>1)raw=1+rubberband((raw-1)*width,width)/width;
        gesture.progress=raw;
        renderGestureProgress(raw);
      },{passive:false});
      const endGesture=event=>{
        if(!gesture||gesture.id!==event.pointerId)return;
        const velocity=releaseVelocity();
        const width=Math.max(stage.clientWidth,1);
        const projected=gesture.progress-projectedDistance(velocity,.99)/width;
        const moved=Math.abs(event.clientX-gesture.startX);
        const target=projected>.5?'secondary':'primary';
        if(moved>8)blockClickUntil=Date.now()+360;
        stage.classList.remove('isSwiping');
        showCard(target,velocity);
        gesture=null;
        try{stageShell.releasePointerCapture(event.pointerId)}catch(error){}
      };
      stageShell.addEventListener('pointerup',endGesture);
      stageShell.addEventListener('pointercancel',event=>{
        if(!gesture||gesture.id!==event.pointerId)return;
        stage.classList.remove('isSwiping');
        showCard(state.activeCard,0);
        gesture=null;
      });

      const declineInPlace=which=>{
        const declinedCard=which==='primary'?primaryCard:secondaryCard;
        const survivorKey=which==='primary'?'secondary':'primary';
        const survivorEpisode=state.current[survivorKey];
        const declinedEpisode=state.current[which];
        const replacementEpisode=nextEpisode([survivorEpisode.episodeNumber,declinedEpisode.episodeNumber]);
        const baseTransform=getComputedStyle(declinedCard).transform;
        const endTransform=`${baseTransform&&baseTransform!=="none"?baseTransform:""} translateY(240px) rotate(${which==="secondary"?14:-12}deg) scale(.92)`;
        declinedCard.style.pointerEvents='none';
        declinedCard.classList.add('isDropping');
        if(declinedCard.animate){
          declinedCard.animate([
            {transform:baseTransform==='none'?'translateY(0)':baseTransform,opacity:1,filter:'none'},
            {transform:endTransform,opacity:0,filter:'blur(.8px)'}
          ],{duration:420,easing:'cubic-bezier(.22,.8,.18,1)',fill:'forwards'});
        }
        setTimeout(()=>{
          [primaryCard,secondaryCard].forEach(card=>{
            if(card.getAnimations)card.getAnimations().forEach(animation=>animation.cancel());
            card.classList.remove('isDropping');
            card.style.pointerEvents='';
          });
          state.current.primary=survivorEpisode;
          state.current.secondary=replacementEpisode||declinedEpisode;
          renderCards();
          showCard('primary');
        },300);
      };

      wrap.addEventListener('click',event=>{
        if(Date.now()<blockClickUntil){
          event.preventDefault();
          event.stopPropagation();
          return;
        }
        const episodeOpen=event.target.closest('.redEpisodeOpen');
        if(episodeOpen&&wrap.contains(episodeOpen)){
          event.preventDefault();
          openRedEpisodeModal(episodeOpen.dataset.episodeNumber,episodeOpen.dataset.episodeTitle);
          return;
        }
        const declineButton=event.target.closest('[data-drop-decline]');
        if(declineButton){
          declineInPlace(declineButton.dataset.dropDecline);
          return;
        }
        const switcher=event.target.closest('[data-show-card]');
        if(switcher){showCard(switcher.dataset.showCard);return;}
        const stageArrow=event.target.closest('[data-stage-nav]');
        if(stageArrow){showCard(stageArrow.dataset.stageNav);return;}
        const action=event.target.closest('[data-act]');
        if(action){
          if(action.dataset.act==='another')sendMessage(lastMessage,[state.current.primary.episodeNumber,state.current.secondary.episodeNumber]);
          if(action.dataset.act==='copy')copyCurrentRecommendations(action);
          return;
        }
        const card=event.target.closest('.airdropCard');
        if(card&&wrap.contains(card)&&!event.target.closest('button,a'))showCard(card.dataset.card);
      });
      wrap.addEventListener('keydown',event=>{
        const card=event.target.closest('[data-card="secondary"]');
        if(card&&(event.key==='Enter'||event.key===' ')){
          event.preventDefault();
          showCard('secondary');
        }
      });

      renderCards();
      showCard('primary');
      debug(i,r);
      setTimeout(()=>scrollToRecommendation(wrap,"smooth",88),70);
    }
    function registerQuestionTurn(element,message){
      if(!element)return;
      const id=`question-turn-${++turnSequence}`;
      element.id=id;
      element.classList.add("questionTurnAnchor");
      conversationHistory.push({id,question:message});
      renderTurnHistoryRail();
    }

    function sendMessage(message,extra=[]){
      message=message.trim();
      if(!message)return;
      if(typeof collapseDirectory==="function")collapseDirectory();
      const empty=$("#empty");
      if(empty)empty.remove();
      lastMessage=message;

      const questionBubble=addBubble(message,"user");
      registerQuestionTurn(questionBubble,message);

      input.value="";
      send.disabled=true;
      const typing=document.createElement("div");
      typing.className="typing";
      typing.innerHTML="<i></i><i></i><i></i>";
      stream.appendChild(typing);
      requestAnimationFrame(()=>{try{questionBubble.scrollIntoView({block:"nearest",behavior:"auto"})}catch(err){}});

      setTimeout(()=>{
        typing.remove();
        const i=parseIntent(message);
        i.contentScorePreferences={...scorePrefs};
        const active=Object.values(scorePrefs).some(v=>v>0);

        if(i.needsClarification&&!active){
          const clarifyBubble=addBubble("你今晚更需要：被理解、有人陪、笑一下，还是理清下一步？","assistant");
          send.disabled=false;
          setTimeout(()=>scrollToRecommendation(clarifyBubble,"smooth",110),40);
          return;
        }

        const r=rank(i,uniq([...excluded,...extra]));
        const pair=selectPair(r);
        addBubble(opening(i),"assistant");
        setTimeout(()=>scrollEnd("smooth"),20);

        try{
          renderRec(pair,i,r);
        }catch(error){
          console.error("Recommendation card render failed",error);
          const p=pair.primary.episode;
          const fallback=document.createElement("div");
          fallback.className="recBlock";
          fallback.innerHTML=`<article class="episode">
            <div class="menuLine"><span>HEY TABLO VIDEO</span><span>EP.${p.episodeNumber}</span></div>
            <h2>EP.${p.episodeNumber} · ${esc(splitTitle(p.title))}</h2>
            <p>${esc(p.curation.whyTodayZh)}</p>
            <button type="button" class="play redEpisodeOpen" data-episode-number="${p.episodeNumber}" data-episode-title="${esc(splitTitle(p.title))}">
              收下这集 · EP.${p.episodeNumber}
            </button>
          </article>`;
          stream.appendChild(fallback);
          setTimeout(()=>scrollToRecommendation(fallback,"smooth",94),40);
        }
        send.disabled=false;
      },360);
    }

    function renderScoreControls(){document.querySelectorAll(".choices").forEach(g=>{const k=g.dataset.score;g.innerHTML="";[0,1,2,3,4,5].forEach(v=>{const b=document.createElement("button");b.type="button";b.textContent=v===0?"不限":String(v);b.className=scorePrefs[k]===v?"active":"";b.addEventListener("click",()=>{scorePrefs={...scorePrefs,[k]:v};renderScoreControls()});g.appendChild(b)})});const a=Object.values(scorePrefs).some(v=>v>0);$("#recommendByScores").disabled=!a;$("#resetScores").disabled=!a}
    let selectedQuickReply="";
    function setComposerInput(value,{focus=false,collapse=true}={}){
      input.value=(value||"").trim();
      send.disabled=!input.value.trim();
      selectedQuickReply=input.value;
      document.querySelectorAll("#quick button").forEach(button=>{
        button.classList.toggle("selected",button.dataset.quickValue===selectedQuickReply);
      });
      if(collapse&&typeof collapseDirectory==="function")collapseDirectory();
      if(focus){try{input.focus({preventScroll:true})}catch(err){input.focus()}}
    }
    QUICK.forEach(q=>{
      const b=document.createElement("button");
      b.type="button";
      b.textContent=q;
      b.dataset.quickValue=q;
      b.addEventListener("click",()=>setComposerInput(q,{focus:false,collapse:true}));
      $("#quick").appendChild(b)
    });
    $("#recommendByScores").addEventListener("click",()=>sendMessage("按我选择的好笑系数、安慰系数和思考系数推荐一集。"));
    $("#resetScores").addEventListener("click",()=>{scorePrefs={funny:0,comfort:0,reflection:0};renderScoreControls()});renderScoreControls();
    form.addEventListener("submit",e=>{e.preventDefault();sendMessage(input.value)});
    input.addEventListener("input",()=>{
      send.disabled=!input.value.trim();
      selectedQuickReply="";
      document.querySelectorAll("#quick button").forEach(button=>button.classList.remove("selected"));
    });
    send.disabled=true;


    const MENU_LIBRARY_META={
      "Comfort Soup":{
        emoji:"🥣",label:"被理解与安慰",
        description:"适合需要被接住、允许自己慢一点的时刻。"
      },
      "Midnight Ramen":{
        emoji:"🍜",label:"低能量陪伴",
        description:"不急着解决问题，只想有人陪着、听点声音。"
      },
      "Roast Special":{
        emoji:"🌶",label:"吐槽与释放",
        description:"把烦恼说出来、笑出来，给情绪一个出口。"
      },
      "Sweet Dessert":{
        emoji:"🍰",label:"轻松与好奇",
        description:"想换个频道、发现有趣故事或单纯开心一点。"
      },
      "Slow Brew":{
        emoji:"☕",label:"思考与整理",
        description:"适合慢慢理解自己、关系与生活阶段。"
      },
      "Chef's Special":{
        emoji:"🍷",label:"希望与人生视角",
        description:"需要勇气、方向感、创作灵感或重新开始。"
      }
    };
    const MENU_LIBRARY_ORDER=[
      "Comfort Soup","Midnight Ramen","Roast Special",
      "Sweet Dessert","Slow Brew","Chef's Special"
    ];
    let activeLibraryCategory="all";

    function libraryEpisodeMatches(episode,query){
      if(!query)return true;
      const haystack=[
        episode.title,episode.coreThemeZh,episode.summaryZh,
        episode.curation.hiddenQuestionZh,episode.curation.whyTodayZh,
        episode.curation.emotionalValidationZh,
        ...(episode.mainTopics||[]),
        ...(episode.curation.recommendedWhen||[])
      ].join(" ").toLowerCase();
      return haystack.includes(query.toLowerCase());
    }

    function libraryEpisodeCard(episode){
      const title=splitTitle(episode.title);
      return `<button type="button" class="libraryEpisode redLibraryEpisodeOpen" data-episode-number="${episode.episodeNumber}" data-episode-title="${esc(title)}"
        aria-label="查看 EP.${episode.episodeNumber} ${esc(title)} 节目信息">
        <div class="libraryThumb">
          <img src="${esc(episodeThumb(episode.episodeNumber))}"
            alt="EP.${episode.episodeNumber} ${esc(title)} thumbnail">
          <div class="libraryThumbFallback">HEY TABLO</div>
          <span>EP.${episode.episodeNumber}</span>
        </div>
        <div class="libraryEpisodeCopy">
          <strong>EP.${episode.episodeNumber} · ${esc(title)}</strong>
          <p>${esc(episode.curation.whyTodayZh)}</p>
          <div class="libraryEpisodeMeta">
            <span>${episode.curation.menuEmoji} ${esc(episode.curation.menuCategory)}</span>
            <span>${esc(episode.duration||"")}</span>
          </div>
        </div>
        <span class="libraryChevron">›</span>
      </button>`;
    }

    function renderLibraryTabs(){
      const tabs=$("#libraryCategoryTabs");
      const counts=EPISODES.reduce((acc,episode)=>{
        const key=episode.curation.menuCategory;
        acc[key]=(acc[key]||0)+1;
        return acc;
      },{});
      tabs.innerHTML=[
        `<button type="button" class="${activeLibraryCategory==="all"?"active":""}"
          data-library-category="all">全部 <span>${EPISODES.length}</span></button>`,
        ...MENU_LIBRARY_ORDER.map(key=>{
          const meta=MENU_LIBRARY_META[key];
          return `<button type="button"
            class="${activeLibraryCategory===key?"active":""}"
            data-library-category="${esc(key)}">${meta.emoji} ${meta.label}
            <span>${counts[key]||0}</span></button>`;
        })
      ].join("");
      tabs.querySelectorAll("[data-library-category]").forEach(button=>{
        button.addEventListener("click",()=>{
          activeLibraryCategory=button.dataset.libraryCategory;
          renderLibraryTabs();
          renderEpisodeLibrary();
        });
      });
    }

    function renderEpisodeLibrary(){
      const query=($("#librarySearchInput")?.value||"").trim();
      const content=$("#libraryContent");
      const categories=activeLibraryCategory==="all"
        ?MENU_LIBRARY_ORDER:[activeLibraryCategory];

      const groups=categories.map(key=>{
        const meta=MENU_LIBRARY_META[key]||{
          emoji:"🎧",label:key,description:""
        };
        const episodes=EPISODES
          .filter(episode=>episode.curation.menuCategory===key)
          .filter(episode=>libraryEpisodeMatches(episode,query))
          .sort((a,b)=>a.episodeNumber-b.episodeNumber);
        if(!episodes.length)return "";
        return `<section class="libraryGroup" id="library-${key.replace(/\s+/g,"-")}">
          <header>
            <div class="libraryGroupTitle">
              <span>${meta.emoji}</span>
              <div>
                <h2>${meta.label}</h2>
                <p>${meta.description}</p>
              </div>
            </div>
            <b>${episodes.length} 集</b>
          </header>
          <div class="libraryEpisodeList">${episodes.map(libraryEpisodeCard).join("")}</div>
        </section>`;
      }).join("");

      content.innerHTML=groups||`<div class="libraryEmpty">
        <span>⌕</span><strong>没有找到对应节目</strong>
        <p>换一个标题、主题或情绪关键词试试。</p>
      </div>`;

      content.querySelectorAll(".redLibraryEpisodeOpen").forEach(button=>{
        button.addEventListener("click",()=>{
          openRedEpisodeModal(button.dataset.episodeNumber,button.dataset.episodeTitle);
        });
      });
    }

    function openEpisodeLibrary(){
      const library=$("#episodeLibrary");
      library.hidden=false;
      library.setAttribute("aria-hidden","false");
      document.body.classList.add("libraryOpen");
      document.documentElement.classList.add("libraryOpen");
      renderLibraryTabs();
      renderEpisodeLibrary();
      requestAnimationFrame(()=>library.classList.add("open"));
    }

    function closeEpisodeLibrary(){
      const library=$("#episodeLibrary");
      library.classList.remove("open");
      library.setAttribute("aria-hidden","true");
      document.body.classList.remove("libraryOpen");
      document.documentElement.classList.remove("libraryOpen");
      setTimeout(()=>{library.hidden=true},220);
    }

    const openLibraryButton=$("#openEpisodeLibrary");
    const closeLibraryButton=$("#closeEpisodeLibrary");
    const closeLibraryTextButton=$("#closeEpisodeLibraryText");
    const librarySearchField=$("#librarySearchInput");
    if(openLibraryButton)openLibraryButton.addEventListener("click",openEpisodeLibrary);
    if(closeLibraryButton)closeLibraryButton.addEventListener("click",closeEpisodeLibrary);
    if(closeLibraryTextButton)closeLibraryTextButton.addEventListener("click",closeEpisodeLibrary);
    if(librarySearchField)librarySearchField.addEventListener("input",renderEpisodeLibrary);

    function renderTurnHistoryRail(){
      const rail=$("#turnHistoryRail");
      const track=$("#turnHistoryTrack");
      track.innerHTML=conversationHistory.map((turn,index)=>{
        const preview=turn.question.length>18
          ?turn.question.slice(0,18)+"…":turn.question;
        return `<button type="button" data-turn-id="${turn.id}"
          aria-label="跳回问题 ${index+1}：${esc(turn.question)}"
          title="${esc(turn.question)}">
          <span></span><em>${index+1}. ${esc(preview)}</em>
        </button>`;
      }).join("");

      track.querySelectorAll("[data-turn-id]").forEach(button=>{
        button.addEventListener("click",()=>{
          const target=document.getElementById(button.dataset.turnId);
          if(!target)return;
          target.scrollIntoView({behavior:"smooth",block:"center"});
          revealTurnHistoryRail(2600);
        });
      });

      if(conversationHistory.length<2){
        rail.classList.remove("visible");
        rail.setAttribute("aria-hidden","true");
      }
    }

    function updateActiveHistoryTurn(){
      if(!conversationHistory.length)return;
      let activeId=conversationHistory[0].id;
      let smallestDistance=Infinity;
      conversationHistory.forEach(turn=>{
        const element=document.getElementById(turn.id);
        if(!element)return;
        const rect=element.getBoundingClientRect();
        const distance=Math.abs(rect.top-window.innerHeight*.38);
        if(distance<smallestDistance){
          smallestDistance=distance;
          activeId=turn.id;
        }
      });
      document.querySelectorAll("#turnHistoryTrack [data-turn-id]").forEach(button=>{
        button.classList.toggle("active",button.dataset.turnId===activeId);
      });
    }

    function revealTurnHistoryRail(duration=1500){
      if(conversationHistory.length<2)return;
      const rail=$("#turnHistoryRail");
      rail.classList.add("visible");
      rail.setAttribute("aria-hidden","false");
      updateActiveHistoryTurn();
      clearTimeout(historyHideTimer);
      historyHideTimer=setTimeout(()=>{
        rail.classList.remove("visible");
        rail.setAttribute("aria-hidden","true");
      },duration);
    }

    window.addEventListener("scroll",()=>{
      const current=window.scrollY;
      if(Math.abs(current-lastPageScrollY)>3){
        revealTurnHistoryRail();
      }
      lastPageScrollY=current;
      updateActiveHistoryTurn();
    },{passive:true});

    const chatFrame=document.querySelector('.chat');
    const dockSection=document.querySelector('.iosControlArea');
    if(chatFrame&&dockSection&&dockSection.parentElement!==chatFrame){chatFrame.appendChild(dockSection)}
    const directoryTabs=[...document.querySelectorAll("[data-directory-target]")];
    const directoryPanels=[...document.querySelectorAll(".directoryPanel")];
    const inputField=$("#input");
    let activeDirectoryPanel=null;
    const rootDock=document.querySelector('.iosControlArea');
    const setTabs=panelId=>{
      directoryTabs.forEach(tab=>{
        const selected=tab.dataset.directoryTarget===panelId;
        tab.classList.toggle("active",selected);
        tab.setAttribute("aria-selected",selected?"true":"false");
      });
      if(rootDock)rootDock.dataset.mode=panelId||'';
    };
    const hidePanels=()=>{
      directoryPanels.forEach(panel=>{
        panel.classList.remove("active");
        panel.hidden=true;
      });
    };
    const syncDockSpacing=()=>{
      if(!stream||!rootDock)return;
      const dockHeight=Math.max(92,Math.round(rootDock.getBoundingClientRect().height));
      stream.style.paddingBottom=(dockHeight+20)+"px";
      document.body.style.paddingBottom=(dockHeight+10)+"px";
    };
    let keyboardActive=false;
    let preKeyboardScrollY=0;
    let keyboardRestoreTimer=null;
    const restoreReadingPosition=()=>{
      if(!keyboardActive)return;
      clearTimeout(keyboardRestoreTimer);
      keyboardRestoreTimer=setTimeout(()=>{
        try{window.scrollTo({top:preKeyboardScrollY,behavior:"auto"})}catch(err){window.scrollTo(0,preKeyboardScrollY)}
      },32);
    };
    const syncViewportOffset=()=>{
      if(!rootDock)return;
      const vv=window.visualViewport;
      const keyboardOffset=vv?Math.max(0,window.innerHeight-vv.height-vv.offsetTop):0;
      rootDock.style.bottom=keyboardOffset+"px";
      syncDockSpacing();
      restoreReadingPosition();
    };
    const collapseDirectory=()=>{
      activeDirectoryPanel=null;
      directoryTabs.forEach(tab=>{
        tab.classList.remove("active");
        tab.setAttribute("aria-selected","false");
      });
      hidePanels();
      if(rootDock){rootDock.classList.add('isCollapsed');rootDock.classList.remove('panelOpen');rootDock.dataset.mode='';}
      syncDockSpacing();
    };
    const openDirectory=(panelId,force=false)=>{
      if(panelId==="messagePanel"){
        activeDirectoryPanel="messagePanel";
        setTabs("messagePanel");
        hidePanels();
        if(rootDock){rootDock.classList.add('isCollapsed');rootDock.classList.remove('panelOpen');rootDock.dataset.mode='messagePanel';}
        syncDockSpacing();
        return;
      }
      if(!force&&activeDirectoryPanel===panelId){
        collapseDirectory();
        return;
      }
      activeDirectoryPanel=panelId;
      setTabs(panelId);
      hidePanels();
      const selectedPanel=document.getElementById(panelId);
      if(selectedPanel){
        selectedPanel.classList.add("active");
        selectedPanel.hidden=false;
      }
      if(rootDock){rootDock.classList.remove('isCollapsed');rootDock.classList.add('panelOpen');rootDock.classList.remove('keyboardMode');}
      syncDockSpacing();
      if(selectedPanel&&selectedPanel.animate){
        selectedPanel.animate(
          [{opacity:.12,transform:"translateY(8px) scale(.99)"},{opacity:1,transform:"translateY(0) scale(1)"}],
          {duration:160,easing:"ease-out"}
        );
      }
    };
    directoryTabs.forEach(tab=>{
      tab.addEventListener("click",()=>openDirectory(tab.dataset.directoryTarget));
    });
    collapseDirectory();
    syncViewportOffset();
    window.addEventListener('resize',syncDockSpacing,{passive:true});
    if(window.visualViewport){
      window.visualViewport.addEventListener('resize',syncViewportOffset,{passive:true});
      window.visualViewport.addEventListener('scroll',syncViewportOffset,{passive:true});
    }
    if(inputField){
      inputField.addEventListener('focus',()=>{
        keyboardActive=true;
        preKeyboardScrollY=window.scrollY;
        if(rootDock){rootDock.classList.add('keyboardMode');rootDock.classList.add('isCollapsed');rootDock.classList.remove('panelOpen');}
        hidePanels();
        syncViewportOffset();
        restoreReadingPosition();
      });
      inputField.addEventListener('blur',()=>{
        keyboardActive=false;
        clearTimeout(keyboardRestoreTimer);
        setTimeout(()=>{
          if(rootDock){rootDock.classList.remove('keyboardMode');rootDock.style.bottom='0px';}
          syncDockSpacing();
        },120);
      });
    }

    const dismiss=$("#dismissMobileNotice");if(dismiss)dismiss.addEventListener("click",()=>$("#mobileOpenNotice").style.display="none");
  


    (function(){
      const streamEl = document.querySelector('.stream');
      const rootDock = document.querySelector('.iosControlArea');
      const inputEl = document.getElementById('input');
      const inputModeButton = document.querySelector('.inputModeButton');
      const quickPanelButton = document.querySelector('[data-directory-target="autoReplyPanel"]');
      const tastePanelButton = document.querySelector('[data-directory-target="tastePanel"]');
      const getDock = ()=>document.querySelector('.iosControlArea');

      try{
        if(window.visualViewport && typeof syncViewportOffset === 'function'){
          window.visualViewport.removeEventListener('resize', syncViewportOffset, {passive:true});
          window.visualViewport.removeEventListener('scroll', syncViewportOffset, {passive:true});
        }
      }catch(err){}

      window.getDockHeight = function(){
        const dock = getDock();
        return dock ? Math.max(76, Math.round(dock.getBoundingClientRect().height)) : 82;
      };

      function syncDockSpacingV35(){
        if(!streamEl) return;
        const dockH = window.getDockHeight();
        streamEl.style.paddingBottom = (dockH + 12) + 'px';
        streamEl.style.scrollPaddingBottom = (dockH + 8) + 'px';
      }

      window.scrollEnd = function(behavior='smooth'){
        if(!streamEl) return;
        try{ streamEl.scrollTo({top: streamEl.scrollHeight, behavior}); }
        catch(err){ streamEl.scrollTop = streamEl.scrollHeight; }
      };

      window.scrollToRecommendation = function(element, behavior='smooth'){
        if(!streamEl || !element) return;
        const dockH = window.getDockHeight();
        const scrollerRect = streamEl.getBoundingClientRect();
        const focusTarget = element.querySelector('.dropActions') || element.querySelector('.airdropStageShell') || element;
        const targetRect = focusTarget.getBoundingClientRect();
        const blockRect = element.getBoundingClientRect();
        const visibleTop = scrollerRect.top + 6;
        const visibleBottom = scrollerRect.bottom - dockH - 10;
        let delta = 0;
        if(targetRect.bottom > visibleBottom){
          delta = targetRect.bottom - visibleBottom;
        } else if(blockRect.top < visibleTop){
          delta = blockRect.top - visibleTop;
        }
        if(delta !== 0){
          const nextTop = Math.max(0, Math.min(streamEl.scrollHeight - streamEl.clientHeight, streamEl.scrollTop + delta));
          try{ streamEl.scrollTo({top: nextTop, behavior}); }
          catch(err){ streamEl.scrollTop = nextTop; }
        }
      };

      if(inputModeButton && inputEl){
        inputModeButton.addEventListener('click', function(ev){
          ev.preventDefault();
          try{ if(typeof collapseDirectory === 'function') collapseDirectory(); }catch(err){}
          setTimeout(()=>{
            try{ inputEl.focus({preventScroll:true}); }catch(err){ inputEl.focus(); }
          }, 20);
        }, true);
      }

      if(inputEl){
        inputEl.addEventListener('focus', ()=>{
          if(rootDock){
            rootDock.classList.add('keyboardMode','isCollapsed');
            rootDock.classList.remove('panelOpen');
            rootDock.style.bottom = '0px';
          }
          try{ if(typeof hidePanels === 'function') hidePanels(); }catch(err){}
          syncDockSpacingV35();
        }, true);
        inputEl.addEventListener('blur', ()=>{
          setTimeout(()=>{
            if(rootDock){
              rootDock.classList.remove('keyboardMode');
              rootDock.style.bottom = '0px';
            }
            syncDockSpacingV35();
          }, 80);
        }, true);
      }

      [quickPanelButton, tastePanelButton].forEach(btn=>{
        if(!btn) return;
        btn.addEventListener('click', ()=>setTimeout(syncDockSpacingV35, 60), true);
      });

      document.addEventListener('click', function(ev){
        const rec = ev.target.closest('.recBlock.airDropRecommendation');
        if(rec){ setTimeout(()=>window.scrollToRecommendation(rec,'smooth'), 40); }
      }, true);

      window.addEventListener('resize', syncDockSpacingV35, {passive:true});
      setTimeout(syncDockSpacingV35, 50);
      setTimeout(syncDockSpacingV35, 280);
    })();
  


    (function(){
      function buildSplitDock(){
        const shell=document.querySelector('.unifiedComposerShell');
        if(!shell || shell.dataset.v36Built==='1') return;
        const dock=shell.querySelector('.composerDock');
        const left=shell.querySelector('.leftTools');
        const right=shell.querySelector('.rightTools');
        const form=shell.querySelector('form.suggestionPanel');
        const panels=shell.querySelector('.directoryPanels');
        if(!dock || !left || !right || !form || !panels) return;

        const toolbar=document.createElement('div');
        toolbar.className='splitToolbarRow';
        const tabs=document.createElement('div');
        tabs.className='splitToolTabs';

        const orderedButtons=[...left.querySelectorAll('.directoryTab'), ...right.querySelectorAll('.directoryTab')];
        orderedButtons.forEach(btn=>{
          btn.classList.add('splitToolButton');
          tabs.appendChild(btn);
        });
        toolbar.appendChild(tabs);

        const inputWrap=document.createElement('div');
        inputWrap.className='splitInputRow';
        inputWrap.appendChild(form);

        shell.appendChild(toolbar);
        shell.appendChild(panels);
        shell.appendChild(inputWrap);
        dock.remove();
        shell.dataset.v36Built='1';
      }

      function syncDockSpace(){
        const stream=document.querySelector('.stream');
        const dock=document.querySelector('.iosControlArea');
        if(!stream || !dock) return;
        const dockHeight=Math.max(92, Math.round(dock.getBoundingClientRect().height));
        stream.style.paddingBottom=(dockHeight + 10) + 'px';
        stream.style.scrollPaddingBottom=(dockHeight + 8) + 'px';
        document.body.style.paddingBottom=(dockHeight + 4) + 'px';
      }

      function patchButtons(){
        const inputBtn=document.querySelector('.splitToolButton.inputModeButton strong');
        if(inputBtn) inputBtn.textContent='输入';
        const quickBtn=document.querySelector('.splitToolButton[data-directory-target="autoReplyPanel"] strong');
        if(quickBtn) quickBtn.textContent='快捷';
        const tasteBtn=document.querySelector('.splitToolButton[data-directory-target="tastePanel"] strong');
        if(tasteBtn) tasteBtn.textContent='口味';
      }

      function focusInputDirectly(){
        const inputBtn=document.querySelector('.inputModeButton');
        const input=document.getElementById('input');
        if(!inputBtn || !input) return;
        inputBtn.addEventListener('click', function(ev){
          ev.preventDefault();
          ev.stopPropagation();
          try{ if(typeof collapseDirectory==='function') collapseDirectory(); }catch(err){}
          setTimeout(()=>{
            try{ input.focus({preventScroll:true}); }catch(err){ input.focus(); }
          }, 20);
        }, true);
      }

      buildSplitDock();
      patchButtons();
      focusInputDirectly();
      syncDockSpace();
      window.addEventListener('resize', syncDockSpace, {passive:true});
      setTimeout(syncDockSpace, 60);
      setTimeout(syncDockSpace, 240);
    })();
  


    (function(){
      const chat=document.querySelector('.chat');
      const streamEl=document.querySelector('.stream');
      if(!chat||!streamEl||document.querySelector('.stableComposer'))return;

      const composer=document.createElement('section');
      composer.className='stableComposer';
      composer.innerHTML=`
        <div class="stableComposerShell">
          <div class="stableToolRow">
            <button type="button" class="stableToolButton active" data-stable-mode="input">输入</button>
            <button type="button" class="stableToolButton" data-stable-mode="quick">Hey Auto</button>
            <button type="button" class="stableToolButton" data-stable-mode="taste">推荐口味</button>
          </div>
          <div class="stablePanel" data-stable-panel="quick"><div class="stableQuickHint">点一下，直接发送</div><div class="stableQuickList"></div></div>
          <div class="stablePanel" data-stable-panel="taste">
            <div class="stableTasteGrid">
              <div class="stableTasteRow"><span class="stableTasteLabel">好笑系数</span><div class="stableTasteChoices" data-stable-score="funny"></div></div>
              <div class="stableTasteRow"><span class="stableTasteLabel">安慰系数</span><div class="stableTasteChoices" data-stable-score="comfort"></div></div>
              <div class="stableTasteRow"><span class="stableTasteLabel">思考系数</span><div class="stableTasteChoices" data-stable-score="reflection"></div></div>
            </div>
            <div class="stableTasteFooter">
              <button type="button" class="stableTasteReset">重置</button>
              <button type="button" class="stableTasteApply">按这组口味推荐</button>
            </div>
          </div>
          <form class="stableInputForm">
            <input type="text" enterkeyhint="send" autocomplete="off" placeholder="输入你的心情、问题或想看的方向…">
            <button type="submit" disabled aria-label="发送">↑</button>
          </form>
        </div>`;
      chat.appendChild(composer);

      const input=composer.querySelector('.stableInputForm input');
      const sendBtn=composer.querySelector('.stableInputForm button');
      const modeButtons=[...composer.querySelectorAll('[data-stable-mode]')];
      const panels={
        quick:composer.querySelector('[data-stable-panel="quick"]'),
        taste:composer.querySelector('[data-stable-panel="taste"]')
      };

      function openMode(mode){
        modeButtons.forEach(btn=>btn.classList.toggle('active',btn.dataset.stableMode===mode));
        Object.entries(panels).forEach(([key,panel])=>panel.classList.toggle('open',key===mode));
        if(mode==='input'){
          try{input.focus({preventScroll:true})}catch(err){input.focus()}
        }
      }
      modeButtons.forEach(btn=>btn.addEventListener('click',()=>openMode(btn.dataset.stableMode)));

      const quickList=composer.querySelector('.stableQuickList');
      const quickData=(typeof QUICK!=='undefined'&&Array.isArray(QUICK))?QUICK:[
        '最近工作好累，只想有人陪着。','我的作品一直没人看，坚持还有意义吗？','今天不开心，想看点轻松的。','随便抽一集，但不要太吵。'
      ];
      quickData.forEach(text=>{
        const chip=document.createElement('button');
        chip.type='button';chip.className='stableQuickChip';chip.textContent=text;
        chip.addEventListener('click',event=>{
          event.preventDefault();
          event.stopPropagation();
          chip.disabled=true;
          chip.classList.add('sending');
          input.value='';
          sendBtn.disabled=true;
          Object.values(panels).forEach(panel=>panel.classList.remove('open'));
          modeButtons.forEach(btn=>btn.classList.remove('active'));
          if(document.activeElement===input)input.blur();
          if(typeof sendMessage==='function')sendMessage(text);
          setTimeout(()=>{chip.disabled=false;chip.classList.remove('sending')},500);
        });
        quickList.appendChild(chip);
      });

      function renderTaste(){
        composer.querySelectorAll('[data-stable-score]').forEach(group=>{
          const key=group.dataset.stableScore;group.innerHTML='';
          [0,1,2,3,4,5].forEach(value=>{
            const btn=document.createElement('button');btn.type='button';btn.textContent=value===0?'不限':String(value);
            if(typeof scorePrefs!=='undefined'&&scorePrefs[key]===value)btn.classList.add('active');
            btn.addEventListener('click',()=>{
              if(typeof scorePrefs!=='undefined')scorePrefs={...scorePrefs,[key]:value};
              renderTaste();
            });
            group.appendChild(btn);
          });
        });
      }
      renderTaste();
      composer.querySelector('.stableTasteReset').addEventListener('click',()=>{
        if(typeof scorePrefs!=='undefined')scorePrefs={funny:0,comfort:0,reflection:0};renderTaste();
      });
      composer.querySelector('.stableTasteApply').addEventListener('click',event=>{
        event.preventDefault();
        Object.values(panels).forEach(panel=>panel.classList.remove('open'));
        modeButtons.forEach(btn=>btn.classList.remove('active'));
        if(document.activeElement===input)input.blur();
        if(typeof sendMessage==='function')sendMessage('按我选择的好笑系数、安慰系数和思考系数推荐一集。');
      });

      input.addEventListener('input',()=>sendBtn.disabled=!input.value.trim());
      composer.querySelector('.stableInputForm').addEventListener('submit',event=>{
        event.preventDefault();const message=input.value.trim();if(!message)return;
        input.value='';sendBtn.disabled=true;openMode('input');
        if(typeof sendMessage==='function')sendMessage(message);
      });

      window.getDockHeight=function(){return composer.getBoundingClientRect().height};
      window.scrollEnd=function(behavior='smooth'){
        try{streamEl.scrollTo({top:streamEl.scrollHeight,behavior})}catch(err){streamEl.scrollTop=streamEl.scrollHeight}
      };
      window.scrollToRecommendation=function(element,behavior='smooth'){
        if(!element)return;
        const target=element.querySelector('.dropActions')||element;
        const streamRect=streamEl.getBoundingClientRect();
        const targetRect=target.getBoundingClientRect();
        const delta=targetRect.bottom-streamRect.bottom+8;
        if(delta>0){
          const next=Math.max(0,Math.min(streamEl.scrollHeight-streamEl.clientHeight,streamEl.scrollTop+delta));
          try{streamEl.scrollTo({top:next,behavior})}catch(err){streamEl.scrollTop=next}
        }
      };

      input.addEventListener('focus',()=>{
        Object.values(panels).forEach(panel=>panel.classList.remove('open'));
        modeButtons.forEach(btn=>btn.classList.toggle('active',btn.dataset.stableMode==='input'));
      });
      setTimeout(()=>{streamEl.scrollTop=streamEl.scrollHeight},80);
    })();
  


    (function(){
      const vv=window.visualViewport;
      const composer=document.querySelector('.stableComposer');
      const input=document.querySelector('.stableInputForm input');
      const stream=document.querySelector('.stream');
      if(!composer||!input||!stream)return;

      function updateVisibleViewport(){
        const height=vv?Math.round(vv.height):window.innerHeight;
        const top=vv?Math.round(vv.offsetTop):0;
        document.documentElement.style.setProperty('--hey-app-height',height+'px');
        document.documentElement.style.setProperty('--hey-vv-top',top+'px');
        requestAnimationFrame(()=>{
          const composerHeight=Math.round(composer.getBoundingClientRect().height);
          stream.style.scrollPaddingBottom=(composerHeight+12)+'px';
        });
      }

      function revealInput(){
        updateVisibleViewport();
        composer.classList.add('keyboardVisible');
        requestAnimationFrame(()=>{
          const composerRect=composer.getBoundingClientRect();
          const visibleBottom=vv?(vv.offsetTop+vv.height):window.innerHeight;
          if(composerRect.bottom>visibleBottom){
            const delta=composerRect.bottom-visibleBottom+6;
            stream.scrollTop=Math.min(stream.scrollHeight-stream.clientHeight,stream.scrollTop+delta);
          }
        });
      }

      input.addEventListener('focus',()=>{
        revealInput();
        setTimeout(revealInput,80);
        setTimeout(revealInput,260);
      },true);
      input.addEventListener('blur',()=>{
        composer.classList.remove('keyboardVisible');
        setTimeout(updateVisibleViewport,80);
      },true);

      if(vv){
        vv.addEventListener('resize',updateVisibleViewport,{passive:true});
        vv.addEventListener('scroll',updateVisibleViewport,{passive:true});
      }
      window.addEventListener('orientationchange',()=>setTimeout(updateVisibleViewport,120),{passive:true});
      updateVisibleViewport();
    })();
  


    (function(){
      const inputButton = document.querySelector('.stableToolButton[data-stable-mode="input"]');
      const input = document.querySelector('.stableInputForm input');
      const composer = document.querySelector('.stableComposer');
      if(!inputButton || !input || !composer) return;

      function activateInputMode(event){
        if(event){
          event.preventDefault();
          event.stopPropagation();
          if(typeof event.stopImmediatePropagation === 'function') event.stopImmediatePropagation();
        }

        composer.querySelectorAll('.stablePanel').forEach(panel=>panel.classList.remove('open'));
        composer.querySelectorAll('.stableToolButton').forEach(button=>{
          button.classList.toggle('active', button === inputButton);
        });

        input.disabled = false;
        input.readOnly = false;

        // iOS Safari requires focus to happen synchronously inside the click gesture.
        try{ input.focus({preventScroll:true}); }
        catch(error){ input.focus(); }

        try{
          const end = input.value.length;
          input.setSelectionRange(end, end);
        }catch(error){}

        composer.classList.add('keyboardVisible');
      }

      inputButton.addEventListener('click', activateInputMode, true);
    })();
  


(function(){
  const UI={"zh-CN":{"langButton":"中","language":"语言","online":"在线","hello":"今天想聊什么？","input":"输入","auto":"Hey Auto","taste":"推荐口味","autoHint":"点一下，直接发送","tasteTitle":"推荐口味","tasteHint":"选择偏好，马上影响下一次推荐。","funny":"好笑系数","comfort":"安慰系数","reflection":"思考系数","reset":"重置","apply":"按这组口味推荐","placeholder":"输入你的心情、问题或想看的方向…","send":"发送","noLimit":"不限","good":"🎧 好听","fun":"🤣 好玩","contentWarning":"内容提示：","scoreFunny":"好笑系数","scoreComfort":"安慰系数","scoreReflection":"思考系数","shareOne":"Hey Tablo 想要分享 1 集视频","shareWith":"Hey Tablo 想与你分享","swipe":"左右滑动或点箭头切换","decline":"下次再说","accept":"收下这集","another":"↻ 换一组","copy":"⧉ 复制","copied":"已复制","previous":"查看上一张推荐","next":"查看下一张推荐","mainRec":"主推荐","altRec":"另一条推荐","librarySubtitle":"根据 Emotional Curation Database 整理的 36 集节目","done":"完成","librarySearch":"搜索标题、主题或你需要的陪伴…","all":"全部","episodes":"集","emptyLibrary":"没有找到对应节目","emptyLibraryHint":"换一个标题、主题或情绪关键词试试。","mobileOpen":"请用 Safari 或 Chrome 打开","mobileNotice":"微信、Slack、邮件和“文件预览”可能不会执行页面交互。","gotIt":"知道了","localNotice":"所有推荐都在本地完成；点击节目封面或“收下这集”会显示集数与名称，不会跳转外部链接。","debug":"查看推荐依据（调试用）","notSent":"尚未发送消息","notGenerated":"尚未生成推荐","history":"历史问题导航","clarify":"你今晚更需要：被理解、有人陪、笑一下，还是理清下一步？","swipeCss":"← 左右滑动切换 →","sending":" · 发送中","copyPrompt":"复制下面的推荐：","tasteMessage":"按我选择的好笑系数、安慰系数和思考系数推荐一集。","episodeInfo":"查看节目信息","episodeEyebrow":"HEY TABLO · 今日推荐","rememberEpisode":"把这一集记下来","platformHint":"可以在你常用的音视频平台，搜索节目名称与集数继续收听或观看。","copyEpisode":"复制集数与名称","copiedEpisode":"已复制","episodeDone":"知道了","copyEpisodePrompt":"复制下面的节目名称："},"zh-Hant":{"langButton":"繁","language":"語言","online":"在線","hello":"今天想聊什麼？","input":"輸入","auto":"Hey Auto","taste":"推薦口味","autoHint":"點一下，直接送出","tasteTitle":"推薦口味","tasteHint":"選擇偏好，馬上影響下一次推薦。","funny":"好笑係數","comfort":"安慰係數","reflection":"思考係數","reset":"重設","apply":"按這組口味推薦","placeholder":"輸入你的心情、問題或想看的方向…","send":"送出","noLimit":"不限","good":"🎧 好聽","fun":"🤣 好玩","contentWarning":"內容提示：","scoreFunny":"好笑係數","scoreComfort":"安慰係數","scoreReflection":"思考係數","shareOne":"Hey Tablo 想要分享 1 集影片","shareWith":"Hey Tablo 想與你分享","swipe":"左右滑動或點箭頭切換","decline":"下次再說","accept":"收下這集","another":"↻ 換一組","copy":"⧉ 複製","copied":"已複製","previous":"查看上一張推薦","next":"查看下一張推薦","mainRec":"主推薦","altRec":"另一個推薦","librarySubtitle":"依據 Emotional Curation Database 整理的 36 集節目","done":"完成","librarySearch":"搜尋標題、主題或你需要的陪伴…","all":"全部","episodes":"集","emptyLibrary":"沒有找到對應節目","emptyLibraryHint":"換一個標題、主題或情緒關鍵字試試。","mobileOpen":"請使用 Safari 或 Chrome 開啟","mobileNotice":"微信、Slack、郵件和「檔案預覽」可能無法執行頁面互動。","gotIt":"知道了","localNotice":"所有推薦都在本機完成；點擊節目封面或「收下這集」會顯示集數與名稱，不會跳轉外部連結。","debug":"查看推薦依據（除錯用）","notSent":"尚未送出訊息","notGenerated":"尚未產生推薦","history":"歷史問題導覽","clarify":"你今晚更需要：被理解、有人陪、笑一下，還是理清下一步？","swipeCss":"← 左右滑動切換 →","sending":" · 傳送中","copyPrompt":"複製以下推薦：","tasteMessage":"按我選擇的好笑係數、安慰係數和思考係數推薦一集。","episodeInfo":"查看節目資訊","episodeEyebrow":"HEY TABLO · 今日推薦","rememberEpisode":"把這一集記下來","platformHint":"可以在你常用的影音平台，搜尋節目名稱與集數繼續收聽或觀看。","copyEpisode":"複製集數與名稱","copiedEpisode":"已複製","episodeDone":"知道了","copyEpisodePrompt":"複製以下節目名稱："},"en":{"langButton":"EN","language":"Language","online":"Online","hello":"What would you like to talk about today?","input":"Type","auto":"Hey Auto","taste":"Taste","autoHint":"Tap once to send","tasteTitle":"Recommendation taste","tasteHint":"Set the mood for your next recommendation.","funny":"Funny","comfort":"Comfort","reflection":"Thoughtful","reset":"Reset","apply":"Recommend with these settings","placeholder":"Share a mood, a question, or what you want to watch…","send":"Send","noLimit":"Any","good":"🎧 Good to hear","fun":"🤣 Fun to watch","contentWarning":"Content note: ","scoreFunny":"Funny","scoreComfort":"Comfort","scoreReflection":"Thoughtful","shareOne":"Hey Tablo wants to share one episode","shareWith":"Hey Tablo wants to share","swipe":"Swipe or use the arrows to switch","decline":"Maybe next time","accept":"Listen to episode","another":"↻ New pair","copy":"⧉ Copy","copied":"Copied","previous":"View previous recommendation","next":"View next recommendation","mainRec":"Main recommendation","altRec":"Alternative recommendation","librarySubtitle":"36 episodes curated with the Emotional Curation Database","done":"Done","librarySearch":"Search titles, topics, or the kind of company you need…","all":"All","episodes":"episodes","emptyLibrary":"No matching episode found","emptyLibraryHint":"Try another title, topic, or mood keyword.","mobileOpen":"Open in Safari or Chrome","mobileNotice":"In-app previews in messaging or email apps may block page interactions.","gotIt":"Got it","localNotice":"Recommendations run locally. Episode links open YouTube; newer episodes may open a title search.","debug":"View recommendation logic (debug)","notSent":"No message sent yet","notGenerated":"No recommendation generated yet","history":"Question history","clarify":"What would help most tonight: feeling understood, having company, laughing, or finding a clearer next step?","swipeCss":"← Swipe to switch →","sending":" · Sending","copyPrompt":"Copy these recommendations:","tasteMessage":"Recommend an episode using my selected funny, comfort, and thoughtful settings.","episodeInfo":"Listen to episode","episodeEyebrow":"HEY TABLO · Today’s pick","rememberEpisode":"Save this episode for later","platformHint":"Search the episode title and number on the audio or video platform you normally use.","copyEpisode":"Copy episode details","copiedEpisode":"Copied","episodeDone":"Done","copyEpisodePrompt":"Copy this episode information:"},"ko":{"langButton":"한","language":"언어","online":"온라인","hello":"오늘은 어떤 이야기를 나누고 싶나요?","input":"입력","auto":"Hey Auto","taste":"취향","autoHint":"한 번 누르면 바로 전송돼요","tasteTitle":"추천 취향","tasteHint":"다음 추천의 분위기를 골라 보세요.","funny":"웃음","comfort":"위로","reflection":"생각","reset":"초기화","apply":"이 취향으로 추천받기","placeholder":"지금 기분, 고민, 보고 싶은 방향을 적어 주세요…","send":"전송","noLimit":"상관없음","good":"🎧 듣기 좋은 점","fun":"🤣 재미있는 점","contentWarning":"콘텐츠 안내: ","scoreFunny":"웃음 지수","scoreComfort":"위로 지수","scoreReflection":"생각 지수","shareOne":"Hey Tablo가 에피소드 1편을 공유하려고 해요","shareWith":"Hey Tablo가 추천을 공유해요","swipe":"좌우로 밀거나 화살표를 눌러 전환하세요","decline":"다음에 볼게요","accept":"이 편 저장","another":"↻ 새 조합","copy":"⧉ 복사","copied":"복사됨","previous":"이전 추천 보기","next":"다음 추천 보기","mainRec":"메인 추천","altRec":"다른 방향의 추천","librarySubtitle":"Emotional Curation Database로 정리한 36개 에피소드","done":"완료","librarySearch":"제목, 주제, 필요한 위로를 검색해 보세요…","all":"전체","episodes":"편","emptyLibrary":"해당하는 에피소드를 찾지 못했어요","emptyLibraryHint":"다른 제목, 주제, 감정 키워드로 검색해 보세요.","mobileOpen":"Safari 또는 Chrome에서 열어 주세요","mobileNotice":"메신저·메일 앱의 미리보기에서는 페이지 상호작용이 제한될 수 있어요.","gotIt":"확인","localNotice":"모든 추천은 기기 안에서 처리됩니다. 표지나 “이 편 저장”을 누르면 외부 링크 없이 에피소드 번호와 제목만 표시됩니다.","debug":"추천 근거 보기 (디버그)","notSent":"아직 메시지를 보내지 않았어요","notGenerated":"아직 추천이 생성되지 않았어요","history":"질문 기록","clarify":"오늘 밤 가장 필요한 것은 무엇인가요? 이해받기, 누군가의 동행, 웃기, 아니면 다음 단계를 정리하기?","swipeCss":"← 좌우로 밀어 전환 →","sending":" · 전송 중","copyPrompt":"아래 추천을 복사하세요:","tasteMessage":"내가 고른 웃음, 위로, 생각 지수에 맞춰 한 편을 추천해 줘.","episodeInfo":"에피소드 정보 보기","episodeEyebrow":"HEY TABLO · 오늘의 추천","rememberEpisode":"이 에피소드를 기억해 두세요","platformHint":"평소 사용하는 오디오·영상 플랫폼에서 에피소드 제목과 번호를 검색해 보세요.","copyEpisode":"에피소드 정보 복사","copiedEpisode":"복사됨","episodeDone":"확인","copyEpisodePrompt":"아래 에피소드 정보를 복사하세요:"}};
  const EP_I18N={"en":{"1":{"theme":"Aging, nostalgia, and why time feels faster","focus":"Tablo · Haru · Epik High memories","summary":"From Haru growing up to Gangnam Style, iPhones, Born Hater and Harry Potter, Tablo uses nostalgia and jokes to unpack aging, information overload and the feeling that time keeps accelerating.","warning":"","why":"From Haru growing up to Gangnam Style, iPhones, Born Hater and Harry Potter, Tablo uses nostalgia and jokes to unpack aging, information overload and the feeling that time keeps accelerating."},"2":{"theme":"Resilience, rebuilding from zero, and everyday choices","focus":"Tablo's personal stories · Haru · childhood and rock bottom","summary":"Tablo starts with his fears of speed, heights and water, then uses childhood paper routes, lost savings, sports failures and personal lows to show that resilience can mean doing the next necessary thing after loss.","warning":"Mentions prolonged online harassment, family conflict and childhood hardship. The episode frames these as personal experience, not professional advice.","why":"Tablo starts with his fears of speed, heights and water, then uses childhood paper routes, lost savings, sports failures and personal lows to show that resilience can mean doing the next necessary thing after loss."},"3":{"theme":"Movie fatigue, creative risk, and the shared cinema experience","focus":"Tablo · movie culture · Tukutz's Netflix jokes","summary":"Starting from a 2026 slate packed with sequels and reboots, Tablo talks about streaming, box-office risk and why studios play safe—plus shared Netflix accounts, a Fruit Ninja movie pitch and his fear of horses.","warning":"","why":"Starting from a 2026 slate packed with sequels and reboots, Tablo talks about streaming, box-office risk and why studios play safe—plus shared Netflix accounts, a Fruit Ninja movie pitch and his fear of horses."},"4":{"theme":"Loss, heartbreak, and the place of dark humor","focus":"Tablo · family · friends · Tukutz","summary":"The episode moves from awkward dinner stories and comedy clips into personal loss, asking whether it is okay to laugh while grieving and how friends use humor to stay beside one another.","warning":"Discusses bereavement, funerals and personal loss. Not ideal when you only want something light.","why":"The episode moves from awkward dinner stories and comedy clips into personal loss, asking whether it is okay to laugh while grieving and how friends use humor to stay beside one another."},"5":{"theme":"Social irritation, cultural snobbery, and digital communication","focus":"Tablo · Tukutz","summary":"A concentrated rant about podcast overload, art snobbery, concert behavior, reply culture, digital detoxing and Tukutz-style message bombing.","warning":"","why":"A concentrated rant about podcast overload, art snobbery, concert behavior, reply culture, digital detoxing and Tukutz-style message bombing."},"6":{"theme":"Long-term work, delayed recognition, and the value of the humanities","focus":"Tablo · Love Love Love's resurgence · the humanities","summary":"Using Love Love Love and Fan reaching a new generation nineteen years later, Tablo discusses when work gets noticed, why consistent output matters, and why effort does not guarantee an immediate reward—then defends humanities and creative skills.","warning":"Touches on anxiety about majors, careers, delayed rewards and whether effort will be noticed.","why":"Using Love Love Love and Fan reaching a new generation nineteen years later, Tablo discusses when work gets noticed, why consistent output matters, and why effort does not guarantee an immediate reward—then defends humanities and creative skills."},"7":{"theme":"Personality labels, self-criticism, and the real self in relationships","focus":"Tablo · Mithra · Tukutz · family and team dynamics","summary":"While taking an Enneagram test over gummy candy, Tablo keeps asking whether to answer as his ideal, public or real self. The conversation opens into strict parenting, team conflict, affection, intimacy and how creators handle feedback.","warning":"Mentions strict parenting, childhood physical punishment and intense self-criticism.","why":"While taking an Enneagram test over gummy candy, Tablo keeps asking whether to answer as his ideal, public or real self. The conversation opens into strict parenting, team conflict, affection, intimacy and how creators handle feedback."},"8":{"theme":"Absurd shower thoughts and tiny shared human problems","focus":"Tablo · Reddit shower thoughts · an unlucky Apple story","summary":"From zombie comment sections and dragon eggs to sleep, parents and time, Tablo turns ridiculous Reddit thoughts into internet observations and surprisingly relatable life stories.","warning":"Includes zombie, body and bathroom jokes; the overall tone is light comedy.","why":"From zombie comment sections and dragon eggs to sleep, parents and time, Tablo turns ridiculous Reddit thoughts into internet observations and surprisingly relatable life stories."},"9":{"theme":"Dating red flags, relationship judgment, and self-respect","focus":"Tablo · Reddit dating dilemmas","summary":"Reddit dating problems lead into splitting the bill, apps, income gaps, exes, situationships and communication signals—with jokes and clear boundary advice.","warning":"Includes dating, relationship boundaries and some adult-style internet discussion.","why":"Reddit dating problems lead into splitting the bill, apps, income gaps, exes, situationships and communication signals—with jokes and clear boundary advice."},"10":{"theme":"Awards predictions and movie-fan conversation","focus":"Tablo · 2026 Oscar nominees","summary":"Tablo predicts the 2026 Oscars category by category, connecting actors, directors, technical awards and personal movie opinions with high-stakes jokes.","warning":"","why":"Tablo predicts the 2026 Oscars category by category, connecting actors, directors, technical awards and personal movie opinions with high-stakes jokes."},"11":{"theme":"Tiny daily annoyances that create huge irritation","focus":"Tablo · Tukutz · everyday frustrations","summary":"A fast slideshow of extremely specific annoyances—horses, AirPods, hotel beds, Wi-Fi passwords, concert behavior and, naturally, Tukutz.","warning":"","why":"A fast slideshow of extremely specific annoyances—horses, AirPods, hotel beds, Wi-Fi passwords, concert behavior and, naturally, Tukutz."},"12":{"theme":"Korean everyday conveniences and cross-cultural design surprises","focus":"Tablo · Tukutz · Mithra · everyday life in Korea","summary":"From canceling elevator buttons and restaurant call bells to cutlery drawers, tabletop cookers and digital door locks, Tablo explains why these Korean designs feel so convenient and what each country could borrow from the other.","warning":"","why":"From canceling elevator buttons and restaurant call bells to cutlery drawers, tabletop cookers and digital door locks, Tablo explains why these Korean designs feel so convenient and what each country could borrow from the other."},"13":{"theme":"Absurd online dilemmas and common-sense boundaries","focus":"Tablo · Reddit AITA stories","summary":"AirPods, airplane seats, lending money, family fights and stolen roommate food become a playful set of judgments about fairness, boundaries and basic common sense.","warning":"Includes family, money and interpersonal conflict scenarios.","why":"AirPods, airplane seats, lending money, family fights and stolen roommate food become a playful set of judgments about fairness, boundaries and basic common sense."},"14":{"theme":"Age anxiety, adult friendship, impostor syndrome, and starting again","focus":"Tablo · fan life questions","summary":"Tablo answers fan questions about being 'too old' for fandom, making friends as an adult, starting over, humanities anxiety, impostor syndrome, overthinking and parenting.","warning":"Touches on self-doubt, career anxiety and family topics, with an overall supportive tone.","why":"Tablo answers fan questions about being 'too old' for fandom, making friends as an adult, starting over, humanities anxiety, impostor syndrome, overthinking and parenting."},"15":{"theme":"Tukutz on life, taste, confidence, and member banter","focus":"Tukutz in the spotlight · Tablo interviewing · Mithra stories","summary":"Hey Tablo's first guest gives a full English interview about childhood, learning DJing, family, YouTube, movies, books, rappers, K-pop groups, favorite beats, things he wants to buy—and five things he dislikes about Tablo.","warning":"","why":"Hey Tablo's first guest gives a full English interview about childhood, learning DJing, family, YouTube, movies, books, rappers, K-pop groups, favorite beats, things he wants to buy—and five things he dislikes about Tablo."},"16":{"theme":"K-pop collaboration stories and a proudly biased playlist","focus":"Tablo · K-pop collaborators","summary":"Tablo builds an unapologetically biased collaboration playlist and shares stories behind Born Hater and work with Stray Kids, SUGA, Hoshi, CL, Zico, RM, Taeyang and more.","warning":"","why":"Tablo builds an unapologetically biased collaboration playlist and shares stories behind Born Hater and work with Stray Kids, SUGA, Hoshi, CL, Zico, RM, Taeyang and more."},"17":{"theme":"Impulse buying, digital attention, and the life we imagine through objects","focus":"Tablo · family · technology and collecting","summary":"A lost Apple Watch leads to pocket watches, dumb phones, Jellycat, anniversary gifts, futuristic appliances and hard-to-discard objects—then to how phones consume time and why things carry identity, memory and imagined lives.","warning":"Discusses impulse spending and screen-time anxiety, but does not offer financial advice.","why":"A lost Apple Watch leads to pocket watches, dumb phones, Jellycat, anniversary gifts, futuristic appliances and hard-to-discard objects—then to how phones consume time and why things carry identity, memory and imagined lives."},"18":{"theme":"Ridiculous superpowers and a high-energy imagination game","focus":"Tablo · Reddit absurdity","summary":"Tablo ranks spectacularly inconvenient superpowers—flying, time travel, mind reading and teleporting to a hater—for a concentrated dose of absurd comedy.","warning":"","why":"Tablo ranks spectacularly inconvenient superpowers—flying, time travel, mind reading and teleporting to a hater—for a concentrated dose of absurd comedy."},"19":{"theme":"Korean late-night snacks and food as company","focus":"Tablo · Korean late-night food","summary":"A World Cup bracket chooses Korea's best late-night snack, moving from fried chicken, pizza, jokbal and ramen to grilled intestines and convenience-store favorites.","warning":"","why":"A World Cup bracket chooses Korea's best late-night snack, moving from fried chicken, pizza, jokbal and ramen to grilled intestines and convenience-store favorites."},"20":{"theme":"Toxic friendships, growing apart, and relationship boundaries","focus":"Tablo · fan friendship stories · Epik High's long friendship","summary":"Fan stories about hacked accounts, impersonation, blame after moving away, exploitation and family involvement lead to a discussion of how real friends make room for growth and reveal themselves in success and failure.","warning":"Includes stories involving account intrusion, manipulation, family conflict, physical aggression and friendship breakups.","why":"Fan stories about hacked accounts, impersonation, blame after moving away, exploitation and family involvement lead to a discussion of how real friends make room for growth and reveal themselves in success and failure."},"21":{"theme":"Productivity myths, daily structure, and finding your own rhythm","focus":"Tablo · Mithra · Tukutz · famous routines","summary":"Celebrity, writer, idol and Epik High routines are compared with plenty of jokes about extreme discipline—and a more realistic conversation about structure, wording and sustainability.","warning":"","why":"Celebrity, writer, idol and Epik High routines are compared with plenty of jokes about extreme discipline—and a more realistic conversation about structure, wording and sustainability."},"22":{"theme":"Performance confidence, soundtrack energy, and making room for every emotion","focus":"Tablo · Haru · movie soundtrack playlist","summary":"A high-energy soundtrack playlist for exams, interviews, performances and workouts—from The Godfather and Rocky to Skyfall, Disney and Queen—while arguing that strength can transform sadness and loneliness rather than erase them.","warning":"Includes brief references to low mood and pressure; the core is an entertaining motivational playlist.","why":"A high-energy soundtrack playlist for exams, interviews, performances and workouts—from The Godfather and Rocky to Skyfall, Disney and Queen—while arguing that strength can transform sadness and loneliness rather than erase them."},"23":{"theme":"Epik High's origin story, first meetings, and correcting the record","focus":"Tablo · Mithra · Tukutz · group history","summary":"Tablo corrects Epik High's Wikipedia page line by line, opening up stories about first meeting Mithra and Tukutz, forming the group, dividing production roles and surviving the early years.","warning":"","why":"Tablo corrects Epik High's Wikipedia page line by line, opening up stories about first meeting Mithra and Tukutz, forming the group, dividing production roles and surviving the early years."},"24":{"theme":"Movies as indirect answers for growth, heartbreak, and life choices","focus":"Tablo · movie list · Haru · Mithra and Tukutz","summary":"Using a Letterboxd list of movies to see before getting old, Tablo connects Spirited Away to imperfect environments and Eternal Sunshine to heartbreak, then moves through work, family, ambition, excellence, AI and showing up for important people.","warning":"Discusses heartbreak, loss, family pressure and heavier movie plots; some recommendations may contain story details.","why":"Using a Letterboxd list of movies to see before getting old, Tablo connects Spirited Away to imperfect environments and Eternal Sunshine to heartbreak, then moves through work, family, ambition, excellence, AI and showing up for important people."},"25":{"theme":"Feeling lost about the future, career choices, family, and creativity","focus":"Tablo · fan life questions","summary":"A broad advice episode covering dreams and careers, parenting teenagers, learning English, difficult coworkers, engagement, age, marriage and protecting creativity from hustle culture.","warning":"Includes career, family, parenting and marriage topics; advice is based on personal experience rather than professional guidance.","why":"A broad advice episode covering dreams and careers, parenting teenagers, learning English, difficult coworkers, engagement, age, marriage and protecting creativity from hustle culture."},"26":{"theme":"The risks, persistence, and hidden production stories behind Epik High hits","focus":"Tablo · Mithra · Tukutz · Epik High classics","summary":"Starting with Jensen Huang writing Love Love Love, Tablo tells unreleased stories behind ten songs that proved doubters wrong—from Fan's running dance and Peace Day's zero budget to title-track changes, team disagreements and career turns.","warning":"Touches on early career failures, company disagreements and creative pressure, framed as an encouraging behind-the-scenes story.","why":"Starting with Jensen Huang writing Love Love Love, Tablo tells unreleased stories behind ten songs that proved doubters wrong—from Fan's running dance and Peace Day's zero budget to title-track changes, team disagreements and career turns."},"27":{"theme":"Fandom, cross-industry collaboration, and young creators growing into opportunities","focus":"Chase Infiniti · Hongjoong · Mingi · Tablo","summary":"Chase Infiniti joins ATEEZ's Hongjoong and Mingi to discuss their MV collaboration, long-term fandom, acting, auditions, trainee stories, anxiety and creative career growth.","warning":"","why":"Chase Infiniti joins ATEEZ's Hongjoong and Mingi to discuss their MV collaboration, long-term fandom, acting, auditions, trainee stories, anxiety and creative career growth."},"28":{"theme":"K-pop ghost stories, studio urban legends, and playful scares","focus":"Tablo · K-pop urban legends · Epik High stories","summary":"Ghost stories from K-pop recordings and music videos—from Golden and BTS Wings to BIGBANG and Epik High—are told as suspenseful but joke-heavy entertainment.","warning":"Includes ghost stories, sleep paralysis and suspense. Avoid if paranormal content makes you uncomfortable.","why":"Ghost stories from K-pop recordings and music videos—from Golden and BTS Wings to BIGBANG and Epik High—are told as suspenseful but joke-heavy entertainment."},"29":{"theme":"Everyday mini-crises almost everyone experiences but rarely says aloud","focus":"Tablo · shared daily experiences · Tukutz cameo","summary":"Funny shared struggles include hitting the funny bone, mishearing conversations, pre-date waiting mode, confusing technology, eating alone and forgetting why you entered a room.","warning":"","why":"Funny shared struggles include hitting the funny bone, mishearing conversations, pre-date waiting mode, confusing technology, eating alone and forgetting why you entered a room."},"30":{"theme":"Birthday wishes, languages, books and more than one path toward a dream","focus":"Tablo · Haru · Mithra · Tukutz · Hey Tablo community","summary":"A birthday-week conversation about wishes, multilingual life, the book that led to writing, college applications, dreams and family.","warning":"Includes college pressure, a wish about a parent's health, and an emotional family reflection.","why":"Recommended when you need to separate the life you hope for from the idea that only one exact path can get you there."},"31":{"theme":"A London medical ordeal, escalating mishaps and unexpected kindness","focus":"Tablo · Rosemary · Mithra · Tukutz · Gina","summary":"A long-form story about hospitals, pharmacies, friendship and a pharmacist who listens to Hey Tablo.","warning":"Includes a health scare, kidney-stone-related symptoms, repeated bathroom references and an emotional breakdown. Not medical advice.","why":"Recommended when an impossibly bad day may feel lighter through an even more chaotic story and the people who chose to stay."},"32":{"theme":"Creative authenticity and cross-generational K-pop","focus":"Tablo · Martin · James","summary":"A lively conversation with CORTIS about short-form videos, working with Juicy J, creative constraints and making music grounded in real experience.","warning":"","why":"A playful look at creative confidence and learning across generations."},"33":{"theme":"Growing up in strict households","focus":"Tablo · listener stories","summary":"Listener stories about family expectations, privacy, communication and expressions of affection across cultures.","warning":"Discusses harsh parenting, family conflict and mental health stigma.","why":"A reflective conversation about family expectations and shared experiences."},"34":{"theme":"Dating, standards and everyday consideration","focus":"Tablo · Reddit stories","summary":"Tablo reacts to dating dilemmas and reflects on personal habits, relationship standards, shared humor and taking care of oneself.","warning":"Discusses dating, personal habits and appearance-related opinions.","why":"A humorous discussion of relationships and everyday consideration."},"35":{"theme":"Ask Tablo Anything","focus":"Tablo · audience questions","summary":"A wide-ranging Q&A about privacy, aliens, films, physical media, books and creative choices.","warning":"Briefly discusses a past public controversy.","why":"An eclectic conversation for curious listeners who want a change of subject."},"36":{"theme":"Writing and being understood","focus":"Tablo · communication","summary":"Tablo discusses why ideas, lived experience, reading, constructive disagreement and clear expression matter more than impressive vocabulary.","warning":"","why":"A thoughtful episode about expressing ideas clearly and considering the audience."}},"ko":{"1":{"theme":"나이 듦, 향수, 빨라지는 시간 감각","focus":"타블로 · 하루 · 에픽하이의 추억","summary":"하루가 자라는 이야기부터 강남스타일, 아이폰, Born Hater, 해리 포터까지 이어지며, 향수와 유머로 나이 듦·정보 과부하·시간이 점점 빨라지는 느낌을 이야기한다.","warning":"","why":"하루가 자라는 이야기부터 강남스타일, 아이폰, Born Hater, 해리 포터까지 이어지며, 향수와 유머로 나이 듦·정보 과부하·시간이 점점 빨라지는 느낌을 이야기한다."},"2":{"theme":"회복탄력성, 다시 시작하기, 매일의 선택","focus":"타블로의 개인 경험 · 하루 · 어린 시절과 바닥의 순간","summary":"속도·높이·물에 대한 두려움에서 출발해 신문 배달, 잃어버린 저축, 운동 실패와 인생의 저점을 돌아보며, 회복탄력성이란 잃은 뒤에도 다음 날 해야 할 일을 이어가는 힘일 수 있다고 말한다.","warning":"장기간의 온라인 공격, 가족 갈등, 어린 시절의 어려움을 언급한다. 전문적인 조언이 아니라 개인 경험을 바탕으로 한 이야기다.","why":"속도·높이·물에 대한 두려움에서 출발해 신문 배달, 잃어버린 저축, 운동 실패와 인생의 저점을 돌아보며, 회복탄력성이란 잃은 뒤에도 다음 날 해야 할 일을 이어가는 힘일 수 있다고 말한다."},"3":{"theme":"영화 산업 피로, 창작의 위험, 극장의 공동 경험","focus":"타블로 · 영화 문화 · 투컷의 넷플릭스 농담","summary":"속편과 리부트가 가득한 2026년 영화 목록에서 시작해 스트리밍, 흥행 위험, 스튜디오가 안전한 선택을 하는 이유를 이야기한다. 넷플릭스 계정 공유, Fruit Ninja 영화 아이디어, 말 공포증도 곁들인다.","warning":"","why":"속편과 리부트가 가득한 2026년 영화 목록에서 시작해 스트리밍, 흥행 위험, 스튜디오가 안전한 선택을 하는 이유를 이야기한다. 넷플릭스 계정 공유, Fruit Ninja 영화 아이디어, 말 공포증도 곁들인다."},"4":{"theme":"상실과 이별, 그리고 블랙코미디가 남기는 숨구멍","focus":"타블로 · 가족 · 친구 · 투컷","summary":"어색한 식사 자리와 코미디 장면에서 개인적인 상실 이야기로 넘어가, 슬픔 속에서 웃어도 되는지와 친구들이 유머로 서로를 어떻게 지지하는지 이야기한다.","warning":"가까운 사람의 죽음, 장례식, 상실 경험을 다룬다. 가벼운 콘텐츠만 원하는 순간에는 맞지 않을 수 있다.","why":"어색한 식사 자리와 코미디 장면에서 개인적인 상실 이야기로 넘어가, 슬픔 속에서 웃어도 되는지와 친구들이 유머로 서로를 어떻게 지지하는지 이야기한다."},"5":{"theme":"사회적 짜증, 문화적 편견, 디지털 소통","focus":"타블로 · 투컷","summary":"팟캐스트 과잉, 예술 우월주의, 공연장 매너, 답글 문화, 디지털 디톡스, 그리고 투컷식 메시지 폭격을 한 번에 쏟아내는 의견 강한 토크.","warning":"","why":"팟캐스트 과잉, 예술 우월주의, 공연장 매너, 답글 문화, 디지털 디톡스, 그리고 투컷식 메시지 폭격을 한 번에 쏟아내는 의견 강한 토크."},"6":{"theme":"장기적인 창작, 늦게 오는 인정, 인문학의 가치","focus":"타블로 · Love Love Love 역주행 · 인문학","summary":"Love Love Love와 Fan이 19년 뒤 새로운 세대에게 다시 발견된 이야기에서 출발해, 작품이 언제 보이는지와 꾸준히 만드는 의미를 말한다. 후반에는 전공 후회 순위를 통해 인문학·저널리즘·창의적 능력을 변호한다.","warning":"전공 선택, 직업적 보상, 노력의 인정 여부에 대한 불안을 다룬다.","why":"Love Love Love와 Fan이 19년 뒤 새로운 세대에게 다시 발견된 이야기에서 출발해, 작품이 언제 보이는지와 꾸준히 만드는 의미를 말한다. 후반에는 전공 후회 순위를 통해 인문학·저널리즘·창의적 능력을 변호한다."},"7":{"theme":"성격 유형, 자기비판, 관계 속의 진짜 나","focus":"타블로 · 미쓰라 · 투컷 · 가족과 팀 관계","summary":"젤리를 먹으며 에니어그램을 하다가 이상적인 나, 겉으로 보이는 나, 진짜 나 중 누구로 답해야 하는지 계속 멈춘다. 엄격한 양육, 팀 갈등, 애정 표현, 친밀감, 창작자의 피드백 태도까지 이어진다.","warning":"엄격한 가정교육, 어린 시절의 체벌, 강한 자기비판을 언급한다.","why":"젤리를 먹으며 에니어그램을 하다가 이상적인 나, 겉으로 보이는 나, 진짜 나 중 누구로 답해야 하는지 계속 멈춘다. 엄격한 양육, 팀 갈등, 애정 표현, 친밀감, 창작자의 피드백 태도까지 이어진다."},"8":{"theme":"황당한 상상과 모두가 겪는 작은 인간 문제","focus":"타블로 · Reddit 샤워 생각 · Apple 불운담","summary":"좀비 사태의 댓글창, 드래곤 알, 신체 설계, 세상에서 가장 운 나쁜 사람부터 수면·부모·시간까지, 의미 없어 보이는 생각을 인터넷 관찰과 생활 이야기로 밀어붙인다.","warning":"좀비, 신체, 화장실 관련 농담이 포함되지만 전체 분위기는 가벼운 코미디다.","why":"좀비 사태의 댓글창, 드래곤 알, 신체 설계, 세상에서 가장 운 나쁜 사람부터 수면·부모·시간까지, 의미 없어 보이는 생각을 인터넷 관찰과 생활 이야기로 밀어붙인다."},"9":{"theme":"데이트 위험 신호, 관계 판단, 자기 존중","focus":"타블로 · Reddit 연애 고민","summary":"더치페이, 데이팅 앱, 소득 차이, 전 연인, situationship, 소통 신호를 Reddit 고민으로 살펴보며 웃음과 분명한 경계 조언을 함께 준다.","warning":"데이트, 관계의 경계, 일부 성인식 인터넷 토론이 포함된다.","why":"더치페이, 데이팅 앱, 소득 차이, 전 연인, situationship, 소통 신호를 Reddit 고민으로 살펴보며 웃음과 분명한 경계 조언을 함께 준다."},"10":{"theme":"영화상 예측과 영화 팬 수다","focus":"타블로 · 2026 오스카 후보","summary":"2026 오스카를 부문별로 예측하며 배우, 감독, 기술상과 개인적인 영화 취향을 과감한 농담으로 연결한다.","warning":"","why":"2026 오스카를 부문별로 예측하며 배우, 감독, 기술상과 개인적인 영화 취향을 과감한 농담으로 연결한다."},"11":{"theme":"사소하지만 크게 짜증 나는 일상","focus":"타블로 · 투컷 · 생활 속 짜증","summary":"말, AirPods, 호텔 침대, Wi‑Fi 비밀번호, 공연장 행동, 그리고 투컷까지—아주 구체적인 짜증을 빠른 슬라이드쇼로 쏟아낸다.","warning":"","why":"말, AirPods, 호텔 침대, Wi‑Fi 비밀번호, 공연장 행동, 그리고 투컷까지—아주 구체적인 짜증을 빠른 슬라이드쇼로 쏟아낸다."},"12":{"theme":"한국의 일상 편의와 문화 차이에서 오는 작은 놀라움","focus":"타블로 · 투컷 · 미쓰라 · 한국 생활 문화","summary":"엘리베이터 버튼 취소, 식당 호출벨, 수저 서랍, 테이블 인덕션, 디지털 도어록까지 한국의 생활 설계가 왜 편리한지 설명하고, 미국과 한국이 서로에게서 가져오면 좋을 물건도 이야기한다.","warning":"","why":"엘리베이터 버튼 취소, 식당 호출벨, 수저 서랍, 테이블 인덕션, 디지털 도어록까지 한국의 생활 설계가 왜 편리한지 설명하고, 미국과 한국이 서로에게서 가져오면 좋을 물건도 이야기한다."},"13":{"theme":"황당한 온라인 딜레마와 상식적인 경계","focus":"타블로 · Reddit AITA 사연","summary":"AirPod, 비행기 좌석, 돈 빌리기, 가족 갈등, 룸메이트 음식 문제를 통해 공정함·경계·상식을 유쾌하게 판정한다.","warning":"가족, 돈, 인간관계 갈등 사례가 포함된다.","why":"AirPod, 비행기 좌석, 돈 빌리기, 가족 갈등, 룸메이트 음식 문제를 통해 공정함·경계·상식을 유쾌하게 판정한다."},"14":{"theme":"나이 불안, 성인 친구 만들기, 가면 증후군, 다시 시작하기","focus":"타블로 · 팬들의 인생 질문","summary":"몇 살까지 팬이어도 되는지, 성인이 되어 친구를 만드는 법, 다시 시작하기에 늦었는지, 인문학 불안, 가면 증후군, 과도한 생각과 육아 질문에 답한다.","warning":"자기 의심, 직업 불안, 가족 문제를 다루지만 전체적으로 지지적인 톤이다.","why":"몇 살까지 팬이어도 되는지, 성인이 되어 친구를 만드는 법, 다시 시작하기에 늦었는지, 인문학 불안, 가면 증후군, 과도한 생각과 육아 질문에 답한다."},"15":{"theme":"투컷의 인생, 취향, 자신감, 멤버 디스","focus":"투컷 중심 · 타블로 인터뷰 · 미쓰라 이야기","summary":"첫 게스트 투컷이 영어로 어린 시절, DJ를 배운 과정, 가족, 유튜브, 영화·책·래퍼·K-pop 그룹, 대표 비트, 사고 싶은 것, 그리고 타블로가 싫은 다섯 가지를 말한다.","warning":"","why":"첫 게스트 투컷이 영어로 어린 시절, DJ를 배운 과정, 가족, 유튜브, 영화·책·래퍼·K-pop 그룹, 대표 비트, 사고 싶은 것, 그리고 타블로가 싫은 다섯 가지를 말한다."},"16":{"theme":"K-pop 협업 비하인드와 지극히 편파적인 플레이리스트","focus":"타블로 · 다양한 K-pop 협업 아티스트","summary":"Born Hater부터 Stray Kids, SUGA, Hoshi, CL, Zico, RM, Taeyang까지, 타블로가 편파적인 협업 플레이리스트를 만들며 비하인드 이야기를 들려준다.","warning":"","why":"Born Hater부터 Stray Kids, SUGA, Hoshi, CL, Zico, RM, Taeyang까지, 타블로가 편파적인 협업 플레이리스트를 만들며 비하인드 이야기를 들려준다."},"17":{"theme":"충동구매, 디지털 주의력, 물건에 투영한 이상적인 삶","focus":"타블로 · 가족 · 기술과 수집","summary":"잃어버린 Apple Watch에서 회중시계, dumb phone, Jellycat, 기념일 선물, 미래형 가전과 버리기 힘든 물건으로 이어진다. 결국 휴대폰이 시간을 삼키는 방식과 물건이 정체성·기억·다른 삶의 상상을 담는 이유를 이야기한다.","warning":"충동구매와 스크린 타임 불안을 다루며, 재정 조언을 제공하지는 않는다.","why":"잃어버린 Apple Watch에서 회중시계, dumb phone, Jellycat, 기념일 선물, 미래형 가전과 버리기 힘든 물건으로 이어진다. 결국 휴대폰이 시간을 삼키는 방식과 물건이 정체성·기억·다른 삶의 상상을 담는 이유를 이야기한다."},"18":{"theme":"황당한 초능력과 고에너지 상상 게임","focus":"타블로 · Reddit 상상","summary":"날기, 시간 여행, 독심술, 악플러 곁으로 순간이동하기 같은 쓸모없는 초능력을 등급별로 평가하는 순도 높은 황당 코미디.","warning":"","why":"날기, 시간 여행, 독심술, 악플러 곁으로 순간이동하기 같은 쓸모없는 초능력을 등급별로 평가하는 순도 높은 황당 코미디."},"19":{"theme":"한국 야식 문화와 음식이 주는 동행감","focus":"타블로 · 한국 야식","summary":"치킨, 피자, 족발, 라면, 곱창과 과자까지 월드컵 토너먼트로 최고의 한국 야식을 뽑으며 음식 기억을 나눈다.","warning":"","why":"치킨, 피자, 족발, 라면, 곱창과 과자까지 월드컵 토너먼트로 최고의 한국 야식을 뽑으며 음식 기억을 나눈다."},"20":{"theme":"유해한 우정, 성장의 변화, 관계의 경계","focus":"타블로 · 팬 우정 사연 · 에픽하이의 오랜 우정","summary":"계정 해킹, 사칭, 이사와 성장에 대한 비난, 이용당함, 가족 개입 같은 배신 경험을 통해 진짜 친구는 서로의 성장을 받아들이며 성공과 실패에서 관계의 질이 드러난다고 말한다.","warning":"계정 침입, 조종, 가족 갈등, 신체적 공격, 관계 단절이 포함된 사연을 다룬다.","why":"계정 해킹, 사칭, 이사와 성장에 대한 비난, 이용당함, 가족 개입 같은 배신 경험을 통해 진짜 친구는 서로의 성장을 받아들이며 성공과 실패에서 관계의 질이 드러난다고 말한다."},"21":{"theme":"생산성 신화, 일상의 구조, 나에게 맞는 리듬","focus":"타블로 · 미쓰라 · 투컷 · 유명인의 루틴","summary":"유명인, 작가, 아이돌, 에픽하이 멤버의 하루 루틴을 비교하며 극단적 자기관리를 놀리고, 지속 가능한 구조와 현실적인 리듬을 이야기한다.","warning":"","why":"유명인, 작가, 아이돌, 에픽하이 멤버의 하루 루틴을 비교하며 극단적 자기관리를 놀리고, 지속 가능한 구조와 현실적인 리듬을 이야기한다."},"22":{"theme":"실전 자신감, 음악의 에너지, 여러 감정을 함께 데려가기","focus":"타블로 · 하루 · 영화 음악 플레이리스트","summary":"시험, 면접, 공연, 운동을 위한 고에너지 영화 음악 플레이리스트. 대부, Rocky, Skyfall, Disney, Queen 등을 통해 힘은 슬픔과 외로움을 지우는 것이 아니라 행동 에너지로 바꾸는 것이라고 말한다.","warning":"우울감과 압박에 대한 짧은 언급이 있으나 핵심은 재미있는 동기부여 플레이리스트다.","why":"시험, 면접, 공연, 운동을 위한 고에너지 영화 음악 플레이리스트. 대부, Rocky, Skyfall, Disney, Queen 등을 통해 힘은 슬픔과 외로움을 지우는 것이 아니라 행동 에너지로 바꾸는 것이라고 말한다."},"23":{"theme":"에픽하이 결성사, 첫 만남, 기록 바로잡기","focus":"타블로 · 미쓰라 · 투컷 · 결성 역사","summary":"Wikipedia의 에픽하이 정보를 하나씩 수정하며 미쓰라와 투컷을 처음 만난 순간, 팀 결성, 제작 역할, 초창기 생존기를 풀어낸다.","warning":"","why":"Wikipedia의 에픽하이 정보를 하나씩 수정하며 미쓰라와 투컷을 처음 만난 순간, 팀 결성, 제작 역할, 초창기 생존기를 풀어낸다."},"24":{"theme":"성장, 이별, 인생 선택에 간접적으로 답하는 영화","focus":"타블로 · 영화 리스트 · 하루 · 미쓰라와 투컷","summary":"나이 들기 전에 볼 영화 목록을 따라 센과 치히로로 불완전한 환경에서의 몰입을, 이터널 선샤인으로 이별과 상실을 말한다. 일, 가족, 야망, 탁월함, AI, 중요한 사람을 위해 버티는 문제까지 이어진다.","warning":"이별, 상실, 가족 압박, 무거운 영화 장면을 다루며 일부 추천에는 줄거리 정보가 포함될 수 있다.","why":"나이 들기 전에 볼 영화 목록을 따라 센과 치히로로 불완전한 환경에서의 몰입을, 이터널 선샤인으로 이별과 상실을 말한다. 일, 가족, 야망, 탁월함, AI, 중요한 사람을 위해 버티는 문제까지 이어진다."},"25":{"theme":"미래의 막막함, 직업 선택, 가족, 창의성","focus":"타블로 · 팬들의 인생 질문","summary":"꿈과 진로, 십대 자녀 양육, 영어 공부, 직장 동료, 약혼, 나이, 결혼, hustle culture 속 창의성을 폭넓게 다루는 인생 조언 편.","warning":"직업, 가족, 육아, 결혼 문제를 다루며 조언은 전문 상담이 아닌 개인 경험에 기반한다.","why":"꿈과 진로, 십대 자녀 양육, 영어 공부, 직장 동료, 약혼, 나이, 결혼, hustle culture 속 창의성을 폭넓게 다루는 인생 조언 편."},"26":{"theme":"에픽하이 대표곡의 위험, 끈기, 숨은 제작 이야기","focus":"타블로 · 미쓰라 · 투컷 · 에픽하이 대표곡","summary":"Jensen Huang의 Love Love Love 메모에서 시작해 의심을 뒤집은 열 곡의 미공개 이야기를 들려준다. Fan의 달리기 춤, Peace Day의 무예산 제작, 타이틀곡 변경, 멤버 이견과 커리어 전환이 이어진다.","warning":"초기 커리어 실패, 회사 내 의견 충돌, 창작 압박을 다루지만 전체적으로는 격려하는 비하인드 이야기다.","why":"Jensen Huang의 Love Love Love 메모에서 시작해 의심을 뒤집은 열 곡의 미공개 이야기를 들려준다. Fan의 달리기 춤, Peace Day의 무예산 제작, 타이틀곡 변경, 멤버 이견과 커리어 전환이 이어진다."},"27":{"theme":"팬 정체성, 크로스오버 협업, 젊은 창작자의 성장","focus":"Chase Infiniti · 홍중 · 민기 · 타블로","summary":"Chase Infiniti와 ATEEZ 홍중·민기가 협업 MV, 오랜 팬 경험, 연기, 오디션, 연습생 이야기, 불안과 창작 커리어의 성장을 이야기한다.","warning":"","why":"Chase Infiniti와 ATEEZ 홍중·민기가 협업 MV, 오랜 팬 경험, 연기, 오디션, 연습생 이야기, 불안과 창작 커리어의 성장을 이야기한다."},"28":{"theme":"K-pop 귀신 이야기, 녹음실 도시전설, 유쾌한 공포","focus":"타블로 · K-pop 도시전설 · 에픽하이 경험","summary":"Golden, BTS Wings, BIGBANG, 에픽하이의 경험까지 K-pop 녹음과 MV의 귀신 이야기를 긴장감은 있지만 농담이 많은 방식으로 들려준다.","warning":"귀신 이야기, 가위눌림, 서스펜스 묘사가 포함된다. 영적·초자연적 소재가 불편하다면 피하는 편이 좋다.","why":"Golden, BTS Wings, BIGBANG, 에픽하이의 경험까지 K-pop 녹음과 MV의 귀신 이야기를 긴장감은 있지만 농담이 많은 방식으로 들려준다."},"29":{"theme":"누구나 겪지만 잘 말하지 않는 일상의 작은 붕괴","focus":"타블로 · 모두의 일상 경험 · 투컷 깜짝 등장","summary":"팔꿈치 신경을 찧는 일, 대화를 잘못 듣는 순간, 데이트 전 대기 모드, 어려운 기술 조작, 혼밥, 방에 들어온 이유를 잊는 일 같은 공통의 작은 고충을 다룬다.","warning":"","why":"팔꿈치 신경을 찧는 일, 대화를 잘못 듣는 순간, 데이트 전 대기 모드, 어려운 기술 조작, 혼밥, 방에 들어온 이유를 잊는 일 같은 공통의 작은 고충을 다룬다."},"30":{"theme":"생일 소원, 언어와 책, 꿈으로 가는 여러 길","focus":"타블로 · 하루 · 미쓰라 · 투컷 · Hey Tablo 커뮤니티","summary":"생일 소원에서 출발해 여러 언어, 글쓰기를 시작하게 한 책, 대학 지원, 꿈과 가족을 이야기한다.","warning":"대학 지원 압박과 부모의 건강에 관한 감정적인 이야기가 포함된다.","why":"원하는 삶과 그 삶에 도달하는 단 하나의 경로를 분리해서 볼 필요가 있는 날에 추천한다."},"31":{"theme":"런던 의료 소동, 계속 꼬이는 하루와 뜻밖의 친절","focus":"타블로 · 로즈메리 · 미쓰라 · 투컷 · 지나","summary":"런던의 병원과 약국을 전전하다 마감 후에도 남아 도와준 Hey Tablo 청취자 약사를 만나는 장편 스토리다.","warning":"신장 결석 관련 증상, 잦은 화장실 이야기, 의료 시스템 스트레스와 감정적 붕괴가 포함된다.","why":"모든 일이 꼬인 날 더 황당한 이야기를 들으며 긴장을 풀고 끝까지 남아 준 친절을 기억하고 싶을 때 추천한다."}},"zh-Hant":{"1":{"theme":"年齡、懷舊與時間加速感","focus":"Tablo｜Haru｜Epik High 回憶","summary":"從新年和女兒長大聊到《江南 Style》、iPhone、Born Hater 與《哈利·波特》，用懷舊和幽默討論變老、信息過載以及時間為何越過越快。","warning":"","why":"今天推薦它，因為你需要的不是追趕時間，而是重新理解自己正在經歷的成長。"},"2":{"theme":"韌性、歸零重建與日常選擇","focus":"Tablo 個人經歷｜Haru｜童年與低谷","summary":"Tablo 從自己對速度、高處和水的恐懼出發，區分“沒有恐懼”和心理韌性；再以童年送報、積蓄被拿走、運動挫敗和人生低谷等經歷，說明韌性常來自失去後仍然在第二天繼續做該做的事。","warning":"涉及長期網絡攻擊、家庭衝突和童年挫折；節目明確說明內容來自個人經驗而非專業建議。","why":"今天推薦這一集，因為你不需要馬上恢復原狀，只需要重新相信自己還能從下一件小事開始。"},"3":{"theme":"電影工業疲勞、原創風險與影院共同體驗","focus":"Tablo｜電影文化｜Tukutz Netflix 梗","summary":"從 2026 年大片幾乎全是續集、重啓和既有 IP 開始，Tablo 討論流媒體訂閱、票房風險與電影公司為何趨向安全選擇；同時表達對電影院集體觀看體驗的熱愛，並穿插共享 Netflix 賬號、Fruit Ninja 電影腦洞和對馬的恐懼。","warning":"","why":"今天推薦它，因為你可能不是失去品味了，只是已經厭倦所有內容都像同一道菜。"},"4":{"theme":"失去、心碎與黑色幽默的療癒作用","focus":"Tablo｜家人｜朋友｜Tukutz","summary":"從尷尬飯局和喜劇片段進入更私人的喪失經歷，討論人在悲傷和心碎中笑出來是否合適，以及朋友如何用幽默陪伴彼此。","warning":"涉及親友離世、葬禮和失去經歷；不適合只想看輕鬆內容的時刻。","why":"今天推薦它，不是為了讓你放下，而是讓你知道：悲傷里出現一點笑聲，也不代表你不在乎。"},"5":{"theme":"社交煩躁、文化偏見與數字溝通","focus":"Tablo｜Tukutz","summary":"從播客泛濫和藝術鄙視鏈聊到演唱會行為、回復文化、數字戒斷和 Tukutz 式社交轟炸，是一集有觀點的集中吐槽。","warning":"","why":"今天推薦它，因為你可能不需要繼續禮貌地忍耐，而是需要有人先把那些煩人的事說清楚。"},"6":{"theme":"長期主義、延遲回報與人文學科價值","focus":"Tablo｜Love Love Love 逆行｜人文學科","summary":"以《Love Love Love》和《Fan》在十九年後重新進入年輕世代為起點，Tablo 討論作品何時被看見、持續產出的意義，以及努力並不保證立即回報；後半段再進入“最令人後悔的專業”榜單，為人文學科、新聞和創意能力辯護。","warning":"涉及專業選擇、職業回報和“努力是否會被看見”的焦慮。","why":"今天推薦它，因為你需要的不是一句“堅持就會成功”，而是重新相信：有些回報只是比你預想得晚。"},"7":{"theme":"人格標籤、自我批判與關係中的真實自我","focus":"Tablo｜Mithra｜Tukutz｜家庭與團隊關係","summary":"Tablo 邊吃軟糖邊做九型人格測試，卻不斷卡在“應該回答理想中的自己、表面的自己，還是真實的自己”；問題進一步引出嚴格父母帶來的自我批判、成員工作衝突、表達關心、親密關係困難和創作者對反饋的態度。","warning":"涉及嚴格家庭教育、童年體罰和強烈自我批判。","why":"今天推薦它，因為你可能不需要一個更準確的標籤，而是需要允許自己暫時沒有一個簡單答案。"},"8":{"theme":"荒誕腦洞、互聯網行為與共同的人類小問題","focus":"Tablo｜Reddit 腦洞｜Apple 倒霉故事","summary":"Tablo 閱讀 Reddit Shower Thoughts，從僵屍危機中的社交媒體評論區、龍蛋是否難產、身體設計、世界上最倒霉的人，到睡眠、父母和時間等問題，一路把看似無意義的腦洞推演成互聯網觀察與生活故事。","warning":"包含僵屍、身體與廁所類玩笑；整體為輕喜劇。","why":"今天推薦它，因為你不一定需要答案；你可能只需要讓大腦暫時去別的地方玩一會兒。"},"9":{"theme":"約會紅旗、關係判斷與自我尊重","focus":"Tablo｜Reddit 約會投稿","summary":"通過 Reddit 約會困境討論 AA、約會軟件、收入差異、前任、situationship 和溝通信號，兼具笑點與明確的邊界建議。","warning":"包含約會、關係邊界及部分成人式網絡討論。","why":"今天推薦它，因為你可能不是缺少更多線索，而是需要有人提醒你：讓你一直猜的關係，本身就是一個信號。"},"10":{"theme":"電影獎項預測與影迷閒聊","focus":"Tablo｜2026 奧斯卡提名","summary":"逐項預測 2026 奧斯卡結果，以高風險玩笑和個人影評串聯演員、導演、技術獎項及電影偏好。","warning":"","why":"今天推薦它，因為你可能只需要有人陪你對電影認真一晚，同時又不必真的承擔任何後果。"},"11":{"theme":"日常小事帶來的巨大煩躁","focus":"Tablo｜Tukutz｜生活煩惱","summary":"用幻燈片列出馬、AirPods、酒店床、Wi‑Fi 密碼、演唱會行為和 Tukutz 等一系列極具體的煩惱，節奏快、笑點密集。","warning":"","why":"今天推薦它，因為你不必先成為一個更有耐心的人；先把那些煩人的事痛快說出來。"},"12":{"theme":"韓國日常便利、跨文化差異與小型科技驚喜","focus":"Tablo｜Tukutz｜Mithra｜韓國生活文化","summary":"從電梯按鍵取消、餐廳呼叫鈴和桌內餐具抽屜，到桌面電磁爐、數字門鎖等日常設施，Tablo 以成員出國經歷解釋這些設計為甚麼方便，也反向討論美國和韓國各自缺少的生活物品。","warning":"","why":"今天推薦它，因為你可能不需要處理情緒，只想讓日常世界重新變得有一點新鮮。"},"13":{"theme":"荒誕網絡道德困境與邊界判斷","focus":"Tablo｜Reddit AITA 投稿","summary":"圍繞 AirPod、飛機座位、借錢、家人衝突、室友偷吃等 Reddit 式困境作判斷，在誇張案例中討論公平、邊界和常識。","warning":"包含家庭、金錢和人際衝突案例。","why":"今天推薦它，因為你可能不是需要別人替你站隊，而是需要一套更清楚的標準判斷哪裡越界了。"},"14":{"theme":"年齡焦慮、交友、冒充者綜合徵與人生重啓","focus":"Tablo｜粉絲人生提問","summary":"集中回應粉絲提問：多大還可以追星、成年人如何交朋友、是否太晚重來、人文學科不安、冒充者綜合徵、過度思考和育兒。","warning":"涉及自我懷疑、職業焦慮和家庭議題，但整體語氣支持性較強。","why":"今天推薦它，因為你可能不是缺少能力，而是太久都在等一個“我終於夠格了”的時刻。"},"15":{"theme":"Tukutz 的人生、品味、自信與成員互損","focus":"Tukutz 主角｜Tablo 採訪｜Mithra 話題","summary":"Hey Tablo 首位嘉賓 Tukutz 接受全英文長訪談，從童年、學 DJ、家庭和成為 YouTuber，聊到電影、書、說唱歌手、K-pop 組合、自己的代表 beat、消費願望，以及最討厭 Tablo 的五件事。","warning":"","why":"今天推薦它，因為你可能不需要被安慰，只想坐在三個老朋友旁邊，聽他們把彼此說得又壞又準確。"},"16":{"theme":"K-pop 合作曲幕後與音樂策展","focus":"Tablo｜多位 K-pop 合作藝人","summary":"Tablo 建立一張“絕對偏心”的合作歌單，分享 Born Hater、Stray Kids、SUGA、Hoshi、CL、Zico、RM、Taeyang 等合作幕後。","warning":"","why":"今天推薦它，因為你可能不只是想聽歌，而是想知道一首歌為甚麼會遇見這些人。"},"17":{"theme":"衝動購買、數字注意力與物品背後的理想生活","focus":"Tablo｜家人｜科技與收藏","summary":"Tablo 丟掉 Apple Watch 後開始尋找懷錶，繼而討論 dumb phone、Jellycat、紀念日禮物、未來感家電和難以丟棄物品；核心逐漸從“想買甚麼”轉向手機如何吞噬時間，以及物品為何承載身份、記憶和對另一種生活的想象。","warning":"涉及消費衝動和屏幕時間焦慮，但不提供財務建議。","why":"今天推薦它，因為你可能不是真的需要再買一件東西，而是想更接近某種想象中的自己。"},"18":{"theme":"荒誕超能力與高能想象游戲","focus":"Tablo｜Reddit 腦洞","summary":"對 Reddit 上極其不實用的超能力進行分級，包括飛行、時間旅行、讀心、傳送到黑粉身邊等，是純度很高的腦洞喜劇。","warning":"","why":"今天推薦它，因為你不需要把心情解釋清楚；先去評選幾個很爛的超能力就好。"},"19":{"theme":"韓國宵夜文化與食物陪伴","focus":"Tablo｜韓國宵夜","summary":"用世界杯淘汰賽方式評選韓國最佳宵夜，從炸雞、披薩、豬蹄、拉麵到烤腸和零食，邊吃邊聊食物記憶。","warning":"","why":"今天推薦它，因為你可能不缺一頓飯，只是希望吃飯的時候房間里有人熱鬧地說話。"},"20":{"theme":"有毒友誼、成長變化與關係邊界","focus":"Tablo｜粉絲友誼投稿｜Epik High 長期友情","summary":"通過粉絲投稿討論賬號被黑、冒充身份、因搬家和成長被指責、被朋友利用及家庭介入等背叛經歷；Tablo 強調真正的朋友能夠容納彼此成長，也會在成功和失敗時暴露關係的真實質量。","warning":"包含賬號入侵、操控、家庭衝突、被打和關係決裂等投稿。","why":"今天推薦它，因為你可能已經花太久證明自己是一個好朋友，卻沒有問這段關係有沒有好好對待你。"},"21":{"theme":"效率神話、日常結構與適合自己的節奏","focus":"Tablo｜Mithra｜Tukutz｜名人作息","summary":"比較名人、作家、偶像和 Epik High 成員的每日作息，在吐槽極端自律的同時討論結構、措辭和現實可持續性。","warning":"","why":"今天推薦它，因為你可能不需要更狠地管理自己，而是需要一套不會讓你每天都失敗的節奏。"},"22":{"theme":"臨場信心、音樂能量與允許多種情緒共存","focus":"Tablo｜Haru｜電影原聲歌單","summary":"Tablo 為考試、面試、演出和運動建立電影原聲高能歌單，從《教父》、Rocky、《Skyfall》到 Disney、Queen 等歌曲，說明音樂如何提供自信；同時強調真正的力量不是壓掉悲傷，而是把悲傷、孤獨和痛苦一起轉化成行動能量。","warning":"包含少量關於低落和壓力的表達；核心為娛樂性動力歌單。","why":"今天推薦它，因為你不需要等到完全不緊張；先給自己一首能夠走進場上的歌。"},"23":{"theme":"Epik High 成團史、成員初見與身份糾錯","focus":"Tablo｜Mithra｜Tukutz｜成團歷史","summary":"Tablo 逐條修正 Wikipedia 中的 Epik High 信息，並延伸出與 Mithra、Tukutz 初見、成團、製作分工和早年奮鬥的故事。","warning":"","why":"今天推薦它，因為你可能不是想記住更多資料，而是想知道這三個人為甚麼會一直走在一起。"},"24":{"theme":"電影作為成長、心碎與人生選擇的間接答案","focus":"Tablo｜電影片單｜Haru｜Mithra/Tukutz","summary":"Tablo 根據 Letterboxd 清單挑選“變老前值得看”的電影，以《千與千尋》談不理想環境中的投入，以《美麗心靈的永恆陽光》談心碎與失去，再延伸到工作、家庭、野心、卓越、AI 和為重要的人堅持。","warning":"討論心碎、失去、家庭壓力及部分電影中的沈重情節；推薦可能包含劇情提示。","why":"今天推薦它，因為你可能還不想談自己；先借一部電影，把自己的問題放遠一點看。"},"25":{"theme":"未來迷茫、職業選擇、家庭與創造力","focus":"Tablo｜粉絲人生提問","summary":"廣泛的人生建議集，涵蓋不知道夢想和職業、青少年育兒、英語學習、職場同事、訂婚、年齡、婚姻和 hustle culture 中的創造力。","warning":"包含職業、家庭、育兒和婚姻議題；建議為個人經驗而非專業意見。","why":"今天推薦它，因為你不必先知道一生要去哪裡；先用下一次嘗試，排除一條不適合的路。"},"26":{"theme":"Epik High 代表作的風險、堅持與隱藏製作故事","focus":"Tablo｜Mithra｜Tukutz｜Epik High 代表作","summary":"以 Jensen Huang 寫下“Love Love Love”的新聞開場，Tablo 選擇十首有未公開故事、且曾證明質疑者錯誤的 Epik High 代表作；從《Fan》的跑步舞、《Peace Day》的零預算與擅自換主打，到其他經典歌曲，串聯創作風險、團隊分歧和職業轉折。","warning":"涉及早期事業失敗、公司分歧和創作壓力，整體為鼓舞型幕後故事。","why":"今天推薦它，因為你可能需要的不是所有人同意，而是重新記得自己為甚麼做出那個選擇。"},"27":{"theme":"粉絲身份、跨界合作與年輕創作者成長","focus":"Chase Infiniti｜Hongjoong｜Mingi｜Tablo","summary":"Chase Infiniti 與 ATEEZ 成員 Hongjoong、Mingi 同場，聊合作 MV、長期粉絲經歷、表演、試鏡、練習生故事、焦慮和職業成長。","warning":"","why":"今天推薦它，因為你過去認真喜歡過的東西，可能不是旁枝，而是未來機會能夠認出你的方式。"},"28":{"theme":"K-pop 鬼故事、錄音室都市傳說與幽默驚嚇","focus":"Tablo｜K-pop 都市傳說｜Epik High 經歷","summary":"收集 K-pop 錄音和 MV 中的鬼故事，從 Golden、BTS Wings、BIGBANG 到 Epik High 親歷，以輕喜劇方式講懸疑和靈異。","warning":"包含鬼故事、睡眠癱瘓和懸疑描述；害怕靈異內容時不建議主推。","why":"今天推薦它，因為你想要的不是純恐怖，而是一群人邊講鬼故事、邊隨時把氣氛笑回來的感覺。"},"29":{"theme":"人人經歷卻很少說的日常小尷尬","focus":"Tablo｜日常共同體驗｜Tukutz 客串","summary":"討論撞到麻筋、聽不清對話、約會前等待模式、科技操作、獨自吃飯和忘記進房間目的等共同的小型崩潰。","warning":"","why":"今天推薦它，因為你可能已經沒有力氣解決問題；這一集只陪你承認，生活里的小事真的也會讓人累。"},"30":{"theme":"生日願望、語言與書如何改變人生方向","focus":"Tablo｜Haru｜Mithra｜Tukutz｜Hey Tablo 社群","summary":"從生日願望聊到多語言、閱讀與寫作、大學申請、夢想與家人。","warning":"涉及家人健康願望、升學壓力與感性的親情討論。","why":"今天推薦它，因為你可能需要把真正想去的生活，和「只能靠某一條路抵達」的壓力分開來看。"},"31":{"theme":"倫敦醫療奔波、一路出錯與陌生人的善意","focus":"Tablo｜Rosemary｜Mithra｜Tukutz｜Gina","summary":"在倫敦的醫院和藥房之間反覆奔波，最後由一位收聽 Hey Tablo 的藥劑師在關門後留下幫忙。","warning":"涉及腎結石相關不適、頻繁如廁、醫療系統挫折和情緒崩潰。","why":"今天推薦它，因為一個更離譜的長故事能先陪你釋放，再提醒你有人會選擇留下。"}}};
  const QUICK_I18N={"zh-CN": ["最近工作好累，只想有人陪着。", "我的作品一直没人看，坚持还有意义吗？", "朋友总在利用我，我该结束这段友情吗？", "刚分手，不想被分析，只想笑一下。", "我三十多岁还追星，是不是很幼稚？", "随便抽一集，但不要太吵。"], "zh-Hant": ["最近工作好累，只想有人陪著。", "我的作品一直沒人看，堅持還有意義嗎？", "朋友總在利用我，我該結束這段友情嗎？", "剛分手，不想被分析，只想笑一下。", "我三十多歲還追星，是不是很幼稚？", "隨便抽一集，但不要太吵。"], "en": ["Work has drained me. I just want some company.", "No one seems to notice my work. Is it still worth continuing?", "A friend keeps taking advantage of me. Should I end the friendship?", "I just had a breakup. Don't analyze it—I only want to laugh.", "I'm in my thirties and still a fan. Is that childish?", "Pick one for me, but nothing too loud."], "ko": ["일 때문에 너무 지쳤어요. 그냥 누군가 곁에 있었으면 해요.", "내 작품을 아무도 보지 않아요. 계속하는 게 의미가 있을까요?", "친구가 계속 나를 이용하는 것 같아요. 이 관계를 끝내야 할까요?", "방금 이별했어요. 분석 말고 그냥 웃고 싶어요.", "30대에도 덕질하는 게 유치한가요?", "아무거나 골라 주세요. 너무 시끄러운 건 빼고요."]};
  const MENU_I18N={"zh-CN": {"Comfort Soup": ["被理解与安慰", "适合需要被接住、允许自己慢一点的时刻。"], "Midnight Ramen": ["低能量陪伴", "不急着解决问题，只想有人陪着、听点声音。"], "Roast Special": ["吐槽与释放", "把烦恼说出来、笑出来，给情绪一个出口。"], "Sweet Dessert": ["轻松与好奇", "想换个频道、发现有趣故事或单纯开心一点。"], "Slow Brew": ["思考与整理", "适合慢慢理解自己、关系与生活阶段。"], "Chef's Special": ["希望与人生视角", "需要勇气、方向感、创作灵感或重新开始。"]}, "zh-Hant": {"Comfort Soup": ["被理解與安慰", "適合需要被接住、允許自己慢一點的時刻。"], "Midnight Ramen": ["低能量陪伴", "不急著解決問題，只想有人陪著、聽點聲音。"], "Roast Special": ["吐槽與釋放", "把煩惱說出來、笑出來，給情緒一個出口。"], "Sweet Dessert": ["輕鬆與好奇", "想換個頻道、發現有趣故事或單純開心一點。"], "Slow Brew": ["思考與整理", "適合慢慢理解自己、關係與生活階段。"], "Chef's Special": ["希望與人生視角", "需要勇氣、方向感、創作靈感或重新開始。"]}, "en": {"Comfort Soup": ["Understanding & comfort", "For moments when you need to feel held and move a little slower."], "Midnight Ramen": ["Low-energy company", "No need to solve anything—just have a voice in the room."], "Roast Special": ["Rant & release", "Say it, laugh at it, and give the emotion somewhere to go."], "Sweet Dessert": ["Lightness & curiosity", "Change the channel, find a curious story, or simply feel lighter."], "Slow Brew": ["Reflection & sorting things out", "For slowly understanding yourself, relationships, and life stages."], "Chef's Special": ["Hope & perspective", "For courage, direction, creative energy, or a fresh start."]}, "ko": {"Comfort Soup": ["이해와 위로", "누군가에게 받아들여지고 조금 천천히 가고 싶은 순간에."], "Midnight Ramen": ["저에너지 동행", "문제를 해결하지 않아도 괜찮아요. 방 안에 목소리만 있어도 되는 순간."], "Roast Special": ["투덜거림과 해소", "답답함을 말하고 웃어 넘기며 감정의 출구를 만들어요."], "Sweet Dessert": ["가벼움과 호기심", "채널을 바꾸고 흥미로운 이야기를 만나거나 그냥 조금 즐거워지고 싶을 때."], "Slow Brew": ["생각과 정리", "나 자신, 관계, 삶의 단계를 천천히 이해하고 싶을 때."], "Chef's Special": ["희망과 관점", "용기, 방향, 창작 영감, 새로운 시작이 필요할 때."]}};
  const OPENING={"zh-CN": {"escape": "听起来，你今天不是来找答案的。先不用把事情想通，也不用急着把自己调整好。", "boundaries": "这段关系让你累的，可能不只是一次冲突，而是你已经反复怀疑：自己到底有没有资格说“不”。", "creative": "真正让人泄气的可能不只是作品暂时没人看，而是你开始怀疑：继续做下去还有没有意义。", "hope": "你担心的可能不只是下一步怎么走，而是自己是不是已经落后太久、错过太多了。", "fandom": "你真正想确认的，可能不是追星够不够成熟，而是喜欢这些东西的自己有没有必要被否定。", "company": "你现在可能没有力气继续处理问题，只是想让房间里有一点不需要你回应的声音。", "validation": "真正累人的可能不只是事情本身，而是你已经没力气再解释：为什么这些小事也会把人耗光。", "release": "有些烦恼不够大到值得解决，却足够一点点磨掉耐心。今天先不用讲道理。", "clarity": "你现在缺的可能不是更多意见，而是一个能把混乱分开、让下一步稍微清楚一点的角度。", "laugh": "收到。今天不一定要解决什么，先让脑袋换一个频道，把心情稍微松开一点。", "default": "听起来，你现在更需要的不是马上把事情解决，而是先找到一个能让心里松一点的入口。"}, "zh-Hant": {"escape": "聽起來，你今天不是來找答案的。先不用把事情想通，也不用急著把自己調整好。", "boundaries": "這段關係讓你累的，可能不只是一次衝突，而是你已經反覆懷疑：自己到底有沒有資格說「不」。", "creative": "真正讓人洩氣的可能不只是作品暫時沒人看，而是你開始懷疑：繼續做下去還有沒有意義。", "hope": "你擔心的可能不只是下一步怎麼走，而是自己是不是已經落後太久、錯過太多了。", "fandom": "你真正想確認的，可能不是追星夠不夠成熟，而是喜歡這些東西的自己有沒有必要被否定。", "company": "你現在可能沒有力氣繼續處理問題，只是想讓房間裡有一點不需要你回應的聲音。", "validation": "真正累人的可能不只是事情本身，而是你已經沒力氣再解釋：為什麼這些小事也會把人耗光。", "release": "有些煩惱不夠大到值得解決，卻足夠一點點磨掉耐心。今天先不用講道理。", "clarity": "你現在缺的可能不是更多意見，而是一個能把混亂分開、讓下一步稍微清楚一點的角度。", "laugh": "收到。今天不一定要解決什麼，先讓腦袋換一個頻道，把心情稍微鬆開一點。", "default": "聽起來，你現在更需要的不是馬上把事情解決，而是先找到一個能讓心裡鬆一點的入口。"}, "en": {"escape": "It sounds like you are not here for an answer tonight. You do not have to make sense of everything or fix your mood right away.", "boundaries": "What is exhausting may be more than one conflict—you may have been asking yourself for a while whether you are allowed to say no.", "creative": "The hardest part may not be that your work is unseen right now, but that you are starting to wonder whether continuing still means anything.", "hope": "You may be worried about more than the next step—you may be afraid you have fallen too far behind or missed too much.", "fandom": "The real question may not be whether fandom is mature enough, but whether the part of you that loves it deserves to be dismissed.", "company": "You may not have the energy to process anything right now. Maybe you only need a voice in the room that asks nothing from you.", "validation": "The tiring part may not only be the events themselves, but having no energy left to explain why small things can wear a person down.", "release": "Some problems are not big enough to solve, but still chip away at your patience. No need to be reasonable tonight.", "clarity": "You may not need more opinions. You may need one angle that separates the mess and makes the next step a little clearer.", "laugh": "Got it. Nothing has to be solved tonight—let us change the channel in your head and loosen the mood a little.", "default": "It sounds like you do not need to solve everything immediately. First, let us find a gentler way into the feeling."}, "ko": {"escape": "오늘은 답을 찾으러 온 게 아닌 것 같아요. 지금 당장 모든 걸 이해하거나 기분을 고칠 필요는 없어요.", "boundaries": "당신을 지치게 한 건 한 번의 다툼만이 아닐 수 있어요. 오랫동안 내가 “싫다”고 말할 자격이 있는지 의심해 왔을지도 몰라요.", "creative": "힘든 건 작품이 당장 보이지 않는다는 사실보다, 계속 만드는 일이 아직 의미가 있는지 의심하기 시작했다는 점일 수 있어요.", "hope": "걱정되는 건 다음 한 걸음만이 아니라, 너무 늦었거나 너무 많은 것을 놓쳤다는 두려움일지도 몰라요.", "fandom": "정말 확인하고 싶은 건 덕질이 충분히 성숙한가가 아니라, 그것을 좋아하는 나를 부정해야 하는가일지도 몰라요.", "company": "지금은 문제를 더 처리할 힘이 없을 수 있어요. 아무 대답도 요구하지 않는 목소리가 방 안에 있는 것만 필요할지도 몰라요.", "validation": "힘든 건 사건 자체만이 아니라, 이런 작은 일도 사람을 지치게 한다는 걸 설명할 에너지마저 없다는 점일 수 있어요.", "release": "해결할 만큼 큰 문제는 아니지만 인내심을 조금씩 깎아 먹는 일들이 있어요. 오늘은 굳이 이성적일 필요 없어요.", "clarity": "더 많은 의견보다, 뒤엉킨 것을 나누고 다음 한 걸음을 조금 선명하게 만드는 시선이 필요할 수 있어요.", "laugh": "알겠어요. 오늘은 아무것도 해결하지 않아도 돼요. 머릿속 채널을 바꾸고 기분을 조금 느슨하게 해 봐요.", "default": "지금 필요한 건 당장 모든 걸 해결하는 일보다, 마음이 조금 풀릴 수 있는 입구를 찾는 일 같아요."}};
  const TRAD_TO_SIMP={"丟": "丢", "並": "并", "乾": "干", "佔": "占", "來": "来", "係": "系", "個": "个", "們": "们", "傳": "传", "傷": "伤", "價": "价", "兒": "儿", "內": "内", "別": "别", "剛": "刚", "創": "创", "劇": "剧", "動": "动", "務": "务", "勞": "劳", "區": "区", "卻": "却", "厭": "厌", "員": "员", "問": "问", "啓": "启", "喪": "丧", "單": "单", "嗎": "吗", "嘗": "尝", "嚇": "吓", "嚴": "严", "國": "国", "圍": "围", "團": "团", "堅": "坚", "報": "报", "場": "场", "壓": "压", "壞": "坏", "夠": "够", "夢": "梦", "奧": "奥", "奮": "奋", "娛": "娱", "學": "学", "實": "实", "寫": "写", "專": "专", "尋": "寻", "對": "对", "導": "导", "尷": "尴", "屍": "尸", "屜": "屉", "帶": "带", "幾": "几", "廁": "厕", "廣": "广", "廳": "厅", "張": "张", "強": "强", "後": "后", "從": "从", "復": "复", "徵": "征", "恆": "恒", "惱": "恼", "愛": "爱", "態": "态", "慮": "虑", "憶": "忆", "應": "应", "懷": "怀", "懸": "悬", "懼": "惧", "戀": "恋", "戲": "戏", "捨": "舍", "採": "采", "換": "换", "損": "损", "擇": "择", "擊": "击", "擔": "担", "據": "据", "敗": "败", "數": "数", "斷": "断", "於": "于", "時": "时", "暫": "暂", "書": "书", "會": "会", "東": "东", "條": "条", "棄": "弃", "業": "业", "極": "极", "構": "构", "樂": "乐", "標": "标", "機": "机", "歡": "欢", "歲": "岁", "歷": "历", "歸": "归", "氣": "气", "決": "决", "沒": "没", "測": "测", "準": "准", "溝": "沟", "漸": "渐", "潰": "溃", "濫": "滥", "為": "为", "無": "无", "煩": "烦", "熱": "热", "燈": "灯", "爐": "炉", "爛": "烂", "爾": "尔", "狀": "状", "獎": "奖", "獨": "独", "現": "现", "環": "环", "產": "产", "異": "异", "瘋": "疯", "瘓": "痪", "療": "疗", "癒": "愈", "癱": "瘫", "發": "发", "確": "确", "碼": "码", "禮": "礼", "種": "种", "積": "积", "節": "节", "簡": "简", "籤": "签", "糾": "纠", "紀": "纪", "約": "约", "紅": "红", "納": "纳", "純": "纯", "級": "级", "終": "终", "組": "组", "結": "结", "絕": "绝", "絡": "络", "給": "给", "絲": "丝", "經": "经", "綜": "综", "網": "网", "緊": "紧", "緒": "绪", "線": "线", "練": "练", "總": "总", "繞": "绕", "繼": "继", "續": "续", "罰": "罚", "義": "义", "習": "习", "聞": "闻", "聯": "联", "聲": "声", "職": "职", "聽": "听", "腦": "脑", "腸": "肠", "臨": "临", "與": "与", "舊": "旧", "蓋": "盖", "薦": "荐", "薩": "萨", "藝": "艺", "處": "处", "號": "号", "術": "术", "衝": "冲", "裡": "里", "製": "制", "見": "见", "視": "视", "親": "亲", "覺": "觉", "觀": "观", "訂": "订", "計": "计", "討": "讨", "記": "记", "訪": "访", "設": "设", "許": "许", "評": "评", "試": "试", "話": "话", "該": "该", "誇": "夸", "認": "认", "誕": "诞", "語": "语", "誤": "误", "說": "说", "誼": "谊", "調": "调", "談": "谈", "論": "论", "講": "讲", "證": "证", "識": "识", "譜": "谱", "議": "议", "護": "护", "讀": "读", "變": "变", "讓": "让", "豬": "猪", "財": "财", "責": "责", "買": "买", "費": "费", "資": "资", "賓": "宾", "質": "质", "賬": "账", "購": "购", "賽": "赛", "趕": "赶", "趨": "趋", "軟": "软", "較": "较", "載": "载", "輕": "轻", "輸": "输", "轉": "转", "轟": "轰", "辦": "办", "辭": "辞", "辯": "辩", "這": "这", "進": "进", "運": "运", "過": "过", "達": "达", "遠": "远", "適": "适", "遲": "迟", "選": "选", "還": "还", "邊": "边", "釋": "释", "鈴": "铃", "錄": "录", "錢": "钱", "錯": "错", "錶": "表", "鍵": "键", "鎖": "锁", "鏈": "链", "鏡": "镜", "長": "长", "門": "门", "開": "开", "閒": "闲", "間": "间", "閱": "阅", "關": "关", "陽": "阳", "隊": "队", "際": "际", "隨": "随", "險": "险", "隱": "隐", "雞": "鸡", "離": "离", "難": "难", "電": "电", "靈": "灵", "韌": "韧", "韓": "韩", "項": "项", "預": "预", "頓": "顿", "題": "题", "願": "愿", "類": "类", "風": "风", "飛": "飞", "飯": "饭", "饋": "馈", "馬": "马", "驗": "验", "驚": "惊", "體": "体", "鬆": "松", "鬥": "斗", "鬧": "闹", "鮮": "鲜", "鳴": "鸣", "麗": "丽", "麵": "面", "麼": "么", "點": "点", "齡": "龄", "龍": "龙"};
  window.heyEpisodeEnglish=EP_I18N.en;
  const supported=['zh-CN','en','ko','zh-Hant'];
  let savedLanguage='';try{savedLanguage=localStorage.getItem('heyTabloLanguage')||''}catch(error){}
  let currentLanguage=supported.includes(savedLanguage)?savedLanguage:'en';
  let applyingLanguage=false;

  const text=(key)=>UI[currentLanguage]?.[key]||UI['zh-CN'][key]||key;
  const setText=(element,value)=>{if(element&&element.textContent!==value)element.textContent=value};
  const setAttr=(element,name,value)=>{if(element&&element.getAttribute(name)!==value)element.setAttribute(name,value)};
  const simplifyTraditional=(value)=>String(value||'').replace(/[\u3400-\u9fff]/g,ch=>TRAD_TO_SIMP[ch]||ch);
  const episodeCopy=(episode)=>{
    if(currentLanguage==='zh-CN')return {theme:episode.coreThemeZh,focus:episode.memberOrGuestFocus,summary:episode.summaryZh,warning:episode.contentWarning,why:episode.curation.whyTodayZh};
    return EP_I18N[currentLanguage]?.[String(episode.episodeNumber)]||EP_I18N.en[String(episode.episodeNumber)];
  };

  const BASE_PARSE_INTENT=parseIntent;
  const multilingualHints=[
    [/(tired|exhausted|drained|burned out|burnt out|지쳤|피곤|힘이 없|번아웃)/i,'累 疲惫 没力气'],
    [/(work stress|after work|overtime|boss|office|직장|업무|야근|퇴근)/i,'工作压力 加班 职场'],
    [/(anxious|anxiety|nervous|worried|불안|긴장|걱정)/i,'焦虑 紧张 担心'],
    [/(lonely|alone|no one around|외로|혼자|아무도 없)/i,'孤独 一个人 没人陪'],
    [/(bored|random|anything|don't know what to watch|심심|아무거나|뭘 볼지 모르)/i,'无聊 随便 随机 不知道看什么'],
    [/(sad|down|heartbroken|우울|슬퍼|속상)/i,'难过 伤心 低落'],
    [/(breakup|broke up|ex-boyfriend|ex-girlfriend|이별|헤어졌|전 애인)/i,'分手 失恋 前任'],
    [/(friend.*use|toxic friend|betray|one-sided friendship|친구.*이용|유해한 친구|배신|일방적)/i,'朋友利用 有毒朋友 背叛 单方面付出'],
    [/(career|future|lost in life|don't know what to do|진로|미래|인생.*모르|막막)/i,'职业 未来 不知道做什么 没有方向'],
    [/(creative block|no inspiration|no one sees my work|창작|영감.*없|작품.*아무도)/i,'创作 没灵感 作品没人看 坚持到底'],
    [/(study|exam|homework|interview|공부|시험|과제|면접)/i,'学习 考试 作业 面试'],
    [/(eat alone|eating alone|혼밥|혼자.*먹)/i,'一个人吃饭 陪我吃'],
    [/(commute|subway|on my way home|통근|지하철|집에 가는 길)/i,'通勤 地铁 回家路上'],
    [/(before sleep|bedtime|going to bed|잠들기 전|자기 전)/i,'睡前 准备睡'],
    [/(laugh|funny|make me laugh|웃고 싶|재밌|웃긴)/i,'想笑 搞笑 好笑 笑一下'],
    [/(company|someone talking|background audio|keep me company|곁에|누가 말|배경음|동행)/i,'陪我 陪伴 有人说话 背景音'],
    [/(advice|what should i do|be honest|조언|어떻게 해야|솔직하게)/i,'建议 怎么办 告诉我实话'],
    [/(reflect|think deeply|sort my thoughts|생각 정리|깊이 생각|정리하고 싶)/i,'思考 理清 整理思绪'],
    [/(motivation|courage|confidence|동기|용기|자신감|힘을 줘)/i,'动力 鼓起勇气 自信'],
    [/(comfort|understood|relatable|위로|이해받|공감)/i,'安慰 被理解 共鸣'],
    [/(movie|oscars|letterboxd|영화|오스카)/i,'电影 奥斯卡'],
    [/(song story|behind the song|behind-the-scenes|노래.*비하인드|곡 이야기|제작 비하인드)/i,'歌曲幕后 制作幕后 故事'],
    [/(korea|korean culture|한국 문화|한국 생활)/i,'韩国 韩国文化'],
    [/(food|late-night snack|야식|음식|먹을 것)/i,'夜宵 美食 吃什么'],
    [/(ghost|spooky|paranormal|귀신|괴담|오싹)/i,'鬼故事 灵异'],
    [/(tukutz|투컷)/i,'tukutz 图酷茨'],
    [/(ateez|hongjoong|mingi|에이티즈|홍중|민기)/i,'ateez hongjoong mingi'],
    [/(do not analyze|no advice|just distract me|분석하지|조언 말고|그냥 잊고)/i,'不要分析 不想听建议 转移注意力'],
    [/(not too loud|quiet|low stimulation|너무 시끄럽지|조용|저자극)/i,'不要太吵 安静 低刺激'],
    [/(afraid of ghosts|no ghosts|귀신 무서|괴담 싫)/i,'怕鬼 不要鬼 不要灵异']
  ];
  parseIntent=function(message){
    const original=String(message||'');
    const simplified=simplifyTraditional(original);
    const hints=[];
    multilingualHints.forEach(([pattern,hint])=>{if(pattern.test(original))hints.push(hint)});
    const result=BASE_PARSE_INTENT((simplified+' '+hints.join(' ')).trim());
    result.originalMessage=original;
    return result;
  };

  opening=function(i){
    const top=i.needStates.slice(0,4),H=n=>top.includes(n),o=OPENING[currentLanguage]||OPENING['zh-CN'];
    if(i.explicitPreferences.avoidsAdvice&&H('Need_Escape'))return o.escape;
    if(H('Need_Boundaries'))return o.boundaries;
    if(H('Need_CreativeInspiration')||H('Need_CreativeCourage'))return o.creative;
    if(H('Need_Hope')||H('Need_Restart'))return o.hope;
    if(H('Need_SelfAcceptance')&&i.situations.includes('fandom_age_anxiety'))return o.fandom;
    if(H('Need_Company')&&i.attentionCapacity<=2)return o.company;
    if(H('Need_Validation')&&i.emotions.includes('tired'))return o.validation;
    if(H('Need_Release')||i.emotions.includes('irritated'))return o.release;
    if(H('Need_Clarity')||H('Need_PracticalDirection'))return o.clarity;
    if(H('Need_Laughter'))return o.laugh;
    return o.default;
  };
  cardBullets=function(episode){
    const localized=episodeCopy(episode);
    const good=[localized.theme,localized.focus].filter(Boolean).join(currentLanguage==='en'?' · ':'｜');
    const bullets=[[text('good'),good],[text('fun'),localized.summary]];
    return `<ul class="dropBullets xhsBullets">${bullets.map(([label,copy])=>`<li><b>${esc(label)}</b><span>${esc(clipText(copy,110))}</span></li>`).join('')}</ul>`;
  };
  why=function(episode){return episodeCopy(episode).why||episodeCopy(episode).summary};
  offerDirection=function(episode){
    const offer=episode.curation.primaryOffer;
    const map={
      'zh-CN':{laugh:'把情绪笑出来、吐槽掉',company:'先有人陪着，不急着处理',advice:'更直接地理清下一步',reflect:'隔一点距离重新理解这件事',hope:'把一点希望和行动力找回来',curious:'用好奇心把注意力带到别处',validate:'先确认自己的感受不是小题大做',other:'从另一种陪伴方式进入'},
      'zh-Hant':{laugh:'把情緒笑出來、吐槽掉',company:'先有人陪著，不急著處理',advice:'更直接地理清下一步',reflect:'隔一點距離重新理解這件事',hope:'把一點希望和行動力找回來',curious:'用好奇心把注意力帶到別處',validate:'先確認自己的感受不是小題大作',other:'從另一種陪伴方式進入'},
      en:{laugh:'laugh it out and release the irritation',company:'have some company without solving anything yet',advice:'sort out a clearer next step',reflect:'look at it again from a little distance',hope:'recover some hope and momentum',curious:'move your attention through curiosity',validate:'confirm that your feelings are not an overreaction',other:'enter through a different kind of company'},
      ko:{laugh:'웃고 투덜거리며 감정을 풀어내기',company:'해결을 서두르지 않고 누군가와 함께 있기',advice:'다음 단계를 조금 더 선명하게 정리하기',reflect:'조금 거리를 두고 다시 이해하기',hope:'희망과 움직일 힘을 조금 되찾기',curious:'호기심으로 주의를 다른 곳으로 옮기기',validate:'내 감정이 과민한 것이 아님을 확인하기',other:'다른 방식의 동행으로 들어가기'}
    }[currentLanguage]||{};
    if(['Offer_Laugh','Offer_Release'].includes(offer))return map.laugh;
    if(['Offer_Company','Offer_Comfort'].includes(offer))return map.company;
    if(offer==='Offer_PracticalAdvice')return map.advice;
    if(['Offer_Perspective','Offer_Reflection'].includes(offer))return map.reflect;
    if(['Offer_Hope','Offer_Motivation'].includes(offer))return map.hope;
    if(['Offer_Curiosity','Offer_CreativeInspiration'].includes(offer))return map.curious;
    if(offer==='Offer_Validation')return map.validate;
    return map.other;
  };
  backupDiff=function(primary,backup){
    if(currentLanguage==='en'){
      if(primary.curation.primaryOffer!==backup.curation.primaryOffer)return `Another direction is to ${offerDirection(backup)}. It will not repeat the main recommendation's approach.`;
      if(backup.curation.conversationEnergy<primary.curation.conversationEnergy)return 'This episode lowers the energy and moves at a gentler pace.';
      if(backup.curation.conversationEnergy>primary.curation.conversationEnergy)return 'This one is livelier if you want to pull your energy upward.';
      return `It uses the ${backup.curation.menuEmoji} ${backup.curation.menuCategory} route to offer a different emotional distance.`;
    }
    if(currentLanguage==='ko'){
      if(primary.curation.primaryOffer!==backup.curation.primaryOffer)return `다른 방향은 “${offerDirection(backup)}”예요. 메인 추천과 같은 방식의 위로를 반복하지 않아요.`;
      if(backup.curation.conversationEnergy<primary.curation.conversationEnergy)return '이 에피소드는 에너지를 낮추고 더 부드러운 속도로 가요.';
      if(backup.curation.conversationEnergy>primary.curation.conversationEnergy)return '기분을 조금 끌어올리고 싶다면 이쪽이 더 활기차요.';
      return `${backup.curation.menuEmoji} ${backup.curation.menuCategory} 방식으로 조금 다른 감정 거리를 만들어 줘요.`;
    }
    if(currentLanguage==='zh-Hant'){
      if(primary.curation.primaryOffer!==backup.curation.primaryOffer)return `另一種方向是「${offerDirection(backup)}」。它不會重複主推薦的陪伴方式。`;
      if(backup.curation.conversationEnergy<primary.curation.conversationEnergy)return '這一集會把節奏放低一點。';
      if(backup.curation.conversationEnergy>primary.curation.conversationEnergy)return '這一集會更熱鬧一點，適合想把狀態往上拉的時候。';
      return `它會用 ${backup.curation.menuEmoji} ${backup.curation.menuCategory} 的方式，換一個情緒距離陪你。`;
    }
    if(primary.curation.primaryOffer!==backup.curation.primaryOffer)return `另一种方向是「${offerDirection(backup)}」。它不会重复主推荐的陪伴方式。`;
    if(backup.curation.conversationEnergy<primary.curation.conversationEnergy)return '这一集会把节奏放低一点。';
    if(backup.curation.conversationEnergy>primary.curation.conversationEnergy)return '这一集会更热闹一点，适合想把状态往上拉的时候。';
    return `它会用 ${backup.curation.menuEmoji} ${backup.curation.menuCategory} 的方式，换一个情绪距离陪你。`;
  };

  renderLibraryTabs=function(){
    const tabs=$('#libraryCategoryTabs');
    const counts=EPISODES.reduce((acc,episode)=>{const key=episode.curation.menuCategory;acc[key]=(acc[key]||0)+1;return acc},{});
    tabs.innerHTML=[`<button type="button" class="${activeLibraryCategory==='all'?'active':''}" data-library-category="all">${text('all')} <span>${EPISODES.length}</span></button>`,...MENU_LIBRARY_ORDER.map(key=>{const meta=MENU_LIBRARY_META[key];return `<button type="button" class="${activeLibraryCategory===key?'active':''}" data-library-category="${esc(key)}">${meta.emoji} ${esc(meta.label)} <span>${counts[key]||0}</span></button>`})].join('');
    tabs.querySelectorAll('[data-library-category]').forEach(button=>{button.addEventListener('click',()=>{activeLibraryCategory=button.dataset.libraryCategory;renderLibraryTabs();renderEpisodeLibrary()})});
  };
  libraryEpisodeCard=function(episode){
    const title=splitTitle(episode.title),copy=episodeCopy(episode);
    return `<button type="button" class="libraryEpisode redLibraryEpisodeOpen" data-episode-number="${episode.episodeNumber}" data-episode-title="${esc(title)}" aria-label="${esc(text('episodeInfo'))} EP.${episode.episodeNumber} ${esc(title)}"><div class="libraryThumb"><img src="${esc(episodeThumb(episode.episodeNumber))}" alt="EP.${episode.episodeNumber} ${esc(title)} thumbnail"><div class="libraryThumbFallback">HEY TABLO</div><span>EP.${episode.episodeNumber}</span></div><div class="libraryEpisodeCopy"><strong>EP.${episode.episodeNumber} · ${esc(title)}</strong><p>${esc(copy.summary)}</p><div class="libraryEpisodeMeta"><span>${episode.curation.menuEmoji} ${esc(MENU_LIBRARY_META[episode.curation.menuCategory]?.label||episode.curation.menuCategory)}</span><span>${esc(episode.duration||'')}</span></div></div><span class="libraryChevron">›</span></button>`;
  };
  libraryEpisodeMatches=function(episode,query){
    if(!query)return true;
    const copy=episodeCopy(episode);
    const haystack=[episode.title,copy.theme,copy.summary,copy.focus,...(episode.mainTopics||[]),...(episode.curation.recommendedWhen||[])].join(' ').toLowerCase();
    return haystack.includes(String(query).toLowerCase());
  };
  renderEpisodeLibrary=function(){
    const query=($('#librarySearchInput')?.value||'').trim(),content=$('#libraryContent');
    const categories=activeLibraryCategory==='all'?MENU_LIBRARY_ORDER:[activeLibraryCategory];
    const groups=categories.map(key=>{
      const meta=MENU_LIBRARY_META[key]||{emoji:'🎧',label:key,description:''};
      const entries=EPISODES.filter(e=>e.curation.menuCategory===key).filter(e=>libraryEpisodeMatches(e,query)).sort((a,b)=>a.episodeNumber-b.episodeNumber);
      if(!entries.length)return '';
      return `<section class="libraryGroup" id="library-${key.replace(/\s+/g,'-')}"><header><div class="libraryGroupTitle"><span>${meta.emoji}</span><div><h2>${esc(meta.label)}</h2><p>${esc(meta.description)}</p></div></div><b>${entries.length} ${text('episodes')}</b></header><div class="libraryEpisodeList">${entries.map(libraryEpisodeCard).join('')}</div></section>`;
    }).join('');
    content.innerHTML=groups||`<div class="libraryEmpty"><span>⌕</span><strong>${text('emptyLibrary')}</strong><p>${text('emptyLibraryHint')}</p></div>`;
    content.querySelectorAll('.redLibraryEpisodeOpen').forEach(button=>{button.addEventListener('click',()=>openRedEpisodeModal(button.dataset.episodeNumber,button.dataset.episodeTitle))});
  };

  function createLanguageControl(){
    const header=document.querySelector('.iosChatHead');
    if(!header||document.getElementById('languageButton'))return;
    const more=header.querySelector('.moreButton');
    const button=document.createElement('button');
    button.type='button';button.id='languageButton';button.className='iosHeaderButton languageButton';
    const menu=document.createElement('div');menu.id='languageMenu';menu.className='languageMenu';menu.hidden=true;
    const labels={'zh-CN':['简体中文','简'],'en':['English','EN'],'ko':['한국어','한'],'zh-Hant':['繁體中文','繁']};
    menu.innerHTML=supported.map(lang=>`<button type="button" data-language="${lang}"><span>${labels[lang][0]}</span><span>${labels[lang][1]}</span></button>`).join('');
    header.insertBefore(button,more);document.body.appendChild(menu);
    button.addEventListener('click',event=>{event.stopPropagation();menu.hidden=!menu.hidden});
    menu.addEventListener('click',event=>{const option=event.target.closest('[data-language]');if(!option)return;setLanguage(option.dataset.language);menu.hidden=true});
    document.addEventListener('click',event=>{if(!menu.hidden&&!menu.contains(event.target)&&event.target!==button)menu.hidden=true});
  }

  function rebuildQuickReplies(){
    const prompts=QUICK_I18N[currentLanguage]||QUICK_I18N['zh-CN'];
    const legacy=document.querySelector('#quick');
    if(legacy){legacy.innerHTML='';prompts.forEach(prompt=>{const button=document.createElement('button');button.type='button';button.textContent=prompt;button.dataset.quickValue=prompt;button.addEventListener('click',()=>{if(typeof setComposerInput==='function')setComposerInput(prompt,{focus:false,collapse:true})});legacy.appendChild(button)})}
    const list=document.querySelector('.stableQuickList');
    if(list){
      list.innerHTML='';
      prompts.forEach(prompt=>{
        const chip=document.createElement('button');chip.type='button';chip.className='stableQuickChip';chip.textContent=prompt;
        chip.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();chip.disabled=true;chip.classList.add('sending');const stableInput=document.querySelector('.stableInputForm input');const stableSend=document.querySelector('.stableInputForm button');if(stableInput){stableInput.value='';stableInput.blur()}if(stableSend)stableSend.disabled=true;document.querySelectorAll('.stablePanel').forEach(panel=>panel.classList.remove('open'));document.querySelectorAll('.stableToolButton').forEach(btn=>btn.classList.remove('active'));sendMessage(prompt);setTimeout(()=>{chip.disabled=false;chip.classList.remove('sending')},500)});
        list.appendChild(chip);
      });
    }
  }

  function localizeRecommendationCards(root=document){
    root.querySelectorAll?.('.airDropRecommendation').forEach(block=>{
      setText(block.querySelector('.airdropTitleRow strong'),text('shareWith'));
      setText(block.querySelector('.airdropTitleRow span'),text('swipe'));
      block.querySelectorAll('.airdropCard').forEach(card=>{
        const match=(card.querySelector('.episodeBadge')?.textContent||card.querySelector('h2')?.textContent||'').match(/EP\.(\d+)/i);
        if(!match)return;const episode=EPISODES.find(e=>e.episodeNumber===Number(match[1]));if(!episode)return;
        const localizationToken=currentLanguage+':'+episode.episodeNumber;
        if(card.dataset.i18nToken!==localizationToken){
          setText(card.querySelector('.dropHeader p'),text('shareOne'));
          const bullets=card.querySelector('.dropBullets');if(bullets)bullets.outerHTML=cardBullets(episode);
          const warning=card.querySelector('.dropWarning'),warningCopy=episodeCopy(episode).warning;
          if(warning){if(warningCopy)setText(warning,text('contentWarning')+warningCopy);else warning.remove()}
          const labels=card.querySelectorAll('.dropScores b');if(labels[0])setText(labels[0],text('scoreFunny'));if(labels[1])setText(labels[1],text('scoreComfort'));if(labels[2])setText(labels[2],text('scoreReflection'));
          setText(card.querySelector('[data-drop-decline]'),text('decline'));setText(card.querySelector('.acceptEpisode'),text('accept'));card.querySelectorAll('.redEpisodeOpen').forEach(button=>setAttr(button,'aria-label',text('episodeInfo')+' EP.'+episode.episodeNumber+' '+splitTitle(episode.title)));
          card.dataset.i18nToken=localizationToken;
        }
      });
      setText(block.querySelector('[data-act="another"]'),text('another'));
      const copyButton=block.querySelector('[data-act="copy"]');if(copyButton){const copied=['已复制','已複製','Copied','복사됨'].includes(copyButton.textContent.trim());setText(copyButton,copied?text('copied'):text('copy'))}
      setAttr(block.querySelector('[data-stage-nav="primary"]'),'aria-label',text('previous'));
      setAttr(block.querySelector('[data-stage-nav="secondary"]'),'aria-label',text('next'));
      const primary=block.querySelector('[data-card="primary"]'),secondary=block.querySelector('[data-card="secondary"]');
      if(primary)setAttr(primary,'aria-label',text('mainRec'));if(secondary)setAttr(secondary,'aria-label',text('altRec'));
    });
  }

  const bubbleTranslations={
    '今天想聊什么？':{'zh-Hant':'今天想聊什麼？',en:'What would you like to talk about today?',ko:'오늘은 어떤 이야기를 나누고 싶나요?'},
    '你今晚更需要：被理解、有人陪、笑一下，还是理清下一步？':{'zh-Hant':'你今晚更需要：被理解、有人陪、笑一下，還是理清下一步？',en:'What would help most tonight: feeling understood, having company, laughing, or finding a clearer next step?',ko:'오늘 밤 가장 필요한 것은 무엇인가요? 이해받기, 누군가의 동행, 웃기, 아니면 다음 단계를 정리하기?'}
  };
  Object.values(OPENING['zh-CN']).forEach((source,index)=>{const key=Object.keys(OPENING['zh-CN'])[index];bubbleTranslations[source]={'zh-Hant':OPENING['zh-Hant'][key],en:OPENING.en[key],ko:OPENING.ko[key]}});

  function localizeStatic(){
    const u=UI[currentLanguage]||UI['zh-CN'];
    const en=currentLanguage==='en';
    const staticCopy={'.blocastBrand p':['Pick a line to begin.','pick one, 选择一句开始吧'], '#blocastBack':['Back to chat','返回聊天'], '#dailyBloBack':['Back to chat','返回聊天'], '.dailyBloBrand p':['One day, one quote.','one day, one quote · 今天只遇见这一句'], '.blocastFootnote':['Pick a line to discover its episode.','选择一句话，发现对应节目。'], '#blocastReturnWall':['Back to Blocast','返回 Blocast'], '#blocastAccept':['Listen to episode','收下这集'], '.heroCopy > p:last-child':['Tell us what you need today. Discover an episode from the 36-episode library.','像发一条消息一样说说今天怎么了。']};
    for(const [selector,labels] of Object.entries(staticCopy))setText(document.querySelector(selector),labels[en?0:1]);
    document.documentElement.lang=currentLanguage;
    document.title='Hey Tablo · Episode Companion';
    const onlineState=document.querySelector('.chatIdentity small');if(onlineState){const nextOnline=`<i class="onlineDot"></i> ${esc(u.online)}`;if(onlineState.innerHTML!==nextOnline)onlineState.innerHTML=nextOnline;}
    const emptyBubble=document.querySelector('#empty .bubble');if(emptyBubble)setText(emptyBubble,u.hello);
    const notice=document.querySelector('#mobileOpenNotice');if(notice){setText(notice.querySelector('strong'),u.mobileOpen);setText(notice.querySelector('span'),u.mobileNotice);setText(notice.querySelector('button'),u.gotIt)}
    const stableButtons=document.querySelectorAll('.stableToolButton');stableButtons.forEach(btn=>{const mode=btn.dataset.stableMode;setText(btn,mode==='input'?u.input:mode==='quick'?u.auto:u.taste)});
    setText(document.querySelector('.stableQuickHint'),u.autoHint);
    const stableLabels=document.querySelectorAll('.stableTasteLabel');if(stableLabels[0])setText(stableLabels[0],u.funny);if(stableLabels[1])setText(stableLabels[1],u.comfort);if(stableLabels[2])setText(stableLabels[2],u.reflection);
    setText(document.querySelector('.stableTasteReset'),u.reset);setText(document.querySelector('.stableTasteApply'),u.apply);
    const stableInput=document.querySelector('.stableInputForm input');if(stableInput)stableInput.placeholder=u.placeholder;setAttr(document.querySelector('.stableInputForm button'),'aria-label',u.send);
    document.querySelectorAll('.stableTasteChoices button,.choices button').forEach(button=>{if(button.textContent.trim()==='不限'||button.textContent.trim()==='Any'||button.textContent.trim()==='상관없음')setText(button,u.noLimit)});
    const oldInput=document.querySelector('#input');if(oldInput)oldInput.placeholder=u.placeholder;setAttr(document.querySelector('#send'),'aria-label',u.send);
    const langButton=document.querySelector('#languageButton');if(langButton){setText(langButton,u.langButton);setAttr(langButton,'data-code',u.langButton);setAttr(langButton,'aria-label',u.language)}
    document.querySelectorAll('#languageMenu [data-language]').forEach(btn=>btn.classList.toggle('active',btn.dataset.language===currentLanguage));
    setText(document.querySelector('.libraryHeader small'),u.librarySubtitle);setText(document.querySelector('#closeEpisodeLibraryText'),u.done);
    const search=document.querySelector('#librarySearchInput');if(search)search.placeholder=u.librarySearch;
    setAttr(document.querySelector('#turnHistoryRail'),'aria-label',u.history);
    setText(document.querySelector('.notice'),u.localNotice);setText(document.querySelector('.debug summary'),u.debug);
    setText(document.querySelector('.redEpisodeEyebrow'),u.episodeEyebrow);
    setText(document.querySelector('.redEpisodeTip strong'),u.rememberEpisode);
    setText(document.querySelector('.redEpisodeTip span'),u.platformHint);
    const redCopy=document.querySelector('#redEpisodeCopy');if(redCopy&&!['已复制','已複製','Copied','복사됨'].includes(redCopy.textContent.trim()))setText(redCopy,u.copyEpisode);
    setText(document.querySelector('.redEpisodeDone'),u.episodeDone);
    setAttr(document.querySelector('.redEpisodeBackdrop'),'aria-label',u.episodeDone);
    const intent=document.querySelector('#intentDebug'),scores=document.querySelector('#scoreDebug');if(intent&&['尚未发送消息','尚未送出訊息','No message sent yet','아직 메시지를 보내지 않았어요'].includes(intent.textContent.trim()))setText(intent,u.notSent);if(scores&&['尚未生成推荐','尚未產生推薦','No recommendation generated yet','아직 추천이 생성되지 않았어요'].includes(scores.textContent.trim()))setText(scores,u.notGenerated);
    document.querySelectorAll('.bubble.assistant').forEach(bubble=>{const source=Object.keys(bubbleTranslations).find(key=>key===bubble.textContent.trim()||Object.values(bubbleTranslations[key]).includes(bubble.textContent.trim()));if(source)setText(bubble,currentLanguage==='zh-CN'?source:(bubbleTranslations[source][currentLanguage]||source))});
    localizeRecommendationCards(document);
  }

  function updateMenuMeta(){
    const translations=MENU_I18N[currentLanguage]||MENU_I18N['zh-CN'];
    Object.entries(translations).forEach(([key,[label,description]])=>{if(MENU_LIBRARY_META[key]){MENU_LIBRARY_META[key].label=label;MENU_LIBRARY_META[key].description=description}});
  }

  function installLocalizedTasteActions(){
    const legacy=document.querySelector('#recommendByScores');if(legacy&&!legacy.dataset.localizedTasteBound){legacy.dataset.localizedTasteBound='1';legacy.addEventListener('click',()=>sendMessage(text('tasteMessage')));}
    const stable=document.querySelector('.stableTasteApply');if(stable&&!stable.dataset.i18nCapture){stable.dataset.i18nCapture='1';stable.addEventListener('click',event=>{event.preventDefault();event.stopImmediatePropagation();document.querySelectorAll('.stablePanel').forEach(panel=>panel.classList.remove('open'));document.querySelectorAll('.stableToolButton').forEach(btn=>btn.classList.remove('active'));document.querySelector('.stableInputForm input')?.blur();sendMessage(text('tasteMessage'))},true)}
  }

  function applyLanguage(){
    if(applyingLanguage)return;applyingLanguage=true;
    try{updateMenuMeta();localizeStatic();rebuildQuickReplies();installLocalizedTasteActions();if(!document.querySelector('#episodeLibrary')?.hidden){renderLibraryTabs();renderEpisodeLibrary()}}finally{setTimeout(()=>{applyingLanguage=false},0)}
  }
  function setLanguage(language){
    if(!supported.includes(language))return;currentLanguage=language;try{localStorage.setItem('heyTabloLanguage',language)}catch(error){}applyLanguage();window.dispatchEvent(new CustomEvent('heyLanguageChange',{detail:{language}}));
  }
  window.heySetLanguage=setLanguage;

  createLanguageControl();applyLanguage();
  let dynamicLocalizationScheduled=false;
  const observer=new MutationObserver(()=>{
    if(applyingLanguage||dynamicLocalizationScheduled)return;
    dynamicLocalizationScheduled=true;
    requestAnimationFrame(()=>{
      dynamicLocalizationScheduled=false;
      localizeRecommendationCards(document);
      document.querySelectorAll('.bubble.assistant').forEach(bubble=>{
        const source=Object.keys(bubbleTranslations).find(key=>key===bubble.textContent.trim()||Object.values(bubbleTranslations[key]).includes(bubble.textContent.trim()));
        if(source)setText(bubble,currentLanguage==='zh-CN'?source:(bubbleTranslations[source][currentLanguage]||source));
      });
    });
  });
  observer.observe(document.body,{childList:true,subtree:true});
  document.querySelector('#librarySearchInput')?.addEventListener('input',()=>setTimeout(renderEpisodeLibrary,0));
})();



(function(){
  const STRINGS={
    'zh-CN':{copy:'复制集数与名称',copied:'已复制',prompt:'复制下面的节目名称：'},
    'zh-Hant':{copy:'複製集數與名稱',copied:'已複製',prompt:'複製以下節目名稱：'},
    en:{copy:'Copy episode details',copied:'Copied',prompt:'Copy this episode information:'},
    ko:{copy:'에피소드 정보 복사',copied:'복사됨',prompt:'아래 에피소드 정보를 복사하세요:'}
  };
  let selection={number:'',title:''};
  const modal=document.querySelector('#redEpisodeModal');
  const copyButton=document.querySelector('#redEpisodeCopy');
  const lang=()=>document.documentElement.lang||'zh-CN';
  const strings=()=>STRINGS[lang()]||STRINGS['zh-CN'];
  window.openRedEpisodeModal=function(number,title){
    const ep=EPISODES.find(e=>e.episodeNumber===Number(number));
    if(ep){const url=ep.youtubeUrl||'https://www.youtube.com/results?search_query='+encodeURIComponent('Hey Tablo Ep '+number+' '+ep.title);window.open(url,'_blank','noopener,noreferrer');return;}

    if(!modal)return;
    selection={number:String(number||''),title:String(title||'')};
    document.querySelector('#redEpisodeModalTitle').textContent='EP.'+selection.number;
    document.querySelector('#redEpisodeModalName').textContent=selection.title;
    if(copyButton)copyButton.textContent=strings().copy;
    modal.hidden=false;modal.setAttribute('aria-hidden','false');document.body.classList.add('redModalOpen');
    requestAnimationFrame(()=>modal.querySelector('.redEpisodeDone')?.focus({preventScroll:true}));
  };
  window.closeRedEpisodeModal=function(){if(!modal)return;modal.hidden=true;modal.setAttribute('aria-hidden','true');document.body.classList.remove('redModalOpen')};
  modal?.querySelectorAll('[data-red-modal-close]').forEach(button=>button.addEventListener('click',window.closeRedEpisodeModal));
  copyButton?.addEventListener('click',event=>{
    const value='HEY TABLO EP.'+selection.number+' · '+selection.title;
    if(typeof window.showSelectableText==='function')window.showSelectableText(value,strings().copy);
  });
  document.addEventListener('keydown',event=>{if(event.key==='Escape')window.closeRedEpisodeModal()});
  document.addEventListener('click',event=>{
    const trigger=event.target.closest('.redEpisodeOpen,.redLibraryEpisodeOpen');
    if(trigger){event.preventDefault();event.stopImmediatePropagation();window.openRedEpisodeModal(trigger.dataset.episodeNumber,trigger.dataset.episodeTitle);return}
    const external=event.target.closest('a[href]');
    // Web: allow external links.
  },true);
  window.addEventListener('heyLanguageChange',()=>{if(copyButton)copyButton.textContent=strings().copy});
  if(typeof window.heySetLanguage==='function')window.heySetLanguage(lang());
})();



(function(){
  const input=document.querySelector('.stableInputForm input');
  const composer=document.querySelector('.stableComposer');
  const stream=document.querySelector('.stream');
  const vv=window.visualViewport;
  if(!input||!composer||!stream)return;

  let blurTimer=0;

  function writeViewportVars(){
    const height=vv?Math.round(vv.height):window.innerHeight;
    const top=vv?Math.round(vv.offsetTop):0;
    document.documentElement.style.setProperty('--hey-app-height',height+'px');
    document.documentElement.style.setProperty('--hey-vv-top',top+'px');
  }

  function keyboardIsVisible(){
    if(document.activeElement!==input)return false;
    if(!vv)return true;
    return vv.height < window.innerHeight-80 || vv.offsetTop>20;
  }

  function syncKeyboardState(){
    writeViewportVars();
    const open=keyboardIsVisible();
    document.body.classList.toggle('heyKeyboardOpen',open);
    composer.classList.toggle('keyboardVisible',open);
    if(open){
      requestAnimationFrame(()=>{
        const dockHeight=Math.round(composer.getBoundingClientRect().height);
        stream.style.scrollPaddingBottom=(dockHeight+8)+'px';
      });
    }
  }

  input.addEventListener('focus',()=>{
    clearTimeout(blurTimer);
    document.body.classList.add('heyKeyboardOpen');
    composer.classList.add('keyboardVisible');
    writeViewportVars();
    requestAnimationFrame(syncKeyboardState);
    setTimeout(syncKeyboardState,80);
    setTimeout(syncKeyboardState,240);
  },true);

  input.addEventListener('blur',()=>{
    clearTimeout(blurTimer);
    blurTimer=setTimeout(()=>{
      document.body.classList.remove('heyKeyboardOpen');
      composer.classList.remove('keyboardVisible');
      document.documentElement.style.setProperty('--hey-vv-top','0px');
      writeViewportVars();
    },120);
  },true);

  if(vv){
    vv.addEventListener('resize',syncKeyboardState,{passive:true});
    vv.addEventListener('scroll',syncKeyboardState,{passive:true});
  }
  window.addEventListener('orientationchange',()=>setTimeout(syncKeyboardState,140),{passive:true});
})();


/* V4.4.9 · Blocast MVP second view. Direct mapping only; ranking logic deferred. */
(function(){
  'use strict';
  const QUOTES=[
    {quote:'Even these small things can make you strong little by little.',ep:2,title:"Do this and you'll be MENTALLY BULLETPROOF",theme:'韧性、归零重建与日常选择',reason:'它没有要求你立刻变强，而是把韧性放回很小、很普通、可以重复的行动里。',chips:['需要一点勇气','重新开始','慢慢恢复']},
    {quote:'Small moments of humor really do help.',ep:4,title:'Is it "okay" to laugh during loss & heartbreak?',theme:'失去、心碎与黑色幽默',reason:'这一集承认悲伤与笑可以同时存在，为很重的情绪留下一点呼吸空间。',chips:['心碎','想念某个人','温柔但不煽情']},
    {quote:'Does great art always get the recognition it deserves?',ep:6,title:'Tech Bros watch out, the Humanities GANG is coming for you',theme:'延迟回报、长期主义与创作',reason:'当努力暂时没有回音时，这集会讨论作品为何可能很晚才被看见。',chips:['作品没人看','文科与创作','长期主义']},
    {quote:'I am only as critical as I am of myself.',ep:7,title:'The Enneagram test that almost BROKE Tablo',theme:'人格标签与自我批判',reason:'适合意识到自己对别人苛刻，也对自己更苛刻的时候。',chips:['总在批评自己','人格测试','真实自我']},
    {quote:'How many years do people spend sleeping in their lives?',ep:8,title:'Tablo reads Reddit Shower Thoughts',theme:'荒诞脑洞与互联网小问题',reason:'今天不需要解决人生问题，让一些脑洞把注意力从现实里暂时带走。',chips:['通勤','无聊','只想放空']},
    {quote:'Are there things that just drive you crazy?',ep:11,title:'I made a slideshow of all the things that DRIVE ME NUTS',theme:'日常小事带来的巨大烦躁',reason:'认真对待那些不值得解决、却非常值得吐槽的小事。',chips:['今天谁都在惹我','想听吐槽','笑点密集']},
    {quote:'We need to pull some of this back.',ep:17,title:"Why can't I stop buying STUPID THINGS?",theme:'冲动购买与数字注意力',reason:'它真正问的不是你买了什么，而是你希望物品替你带来怎样的生活。',chips:['手机占用太多时间','冲动购买','想简单一点']},
    {quote:'Why are there so many friendship breakups these days?',ep:20,title:'The MOST TOXIC Friendships you need to end right away',theme:'有毒友谊、成长与边界',reason:'适合正在犹豫一段友情是否还值得继续的时候。',chips:['友情边界','被朋友消耗','允许自己成长']},
    {quote:'The future is not predictable.',ep:25,title:"Help! I don't know what to do with my life",theme:'未来迷茫与职业选择',reason:'不知道未来并不是失败。这集更鼓励尝试与排除。',chips:['不知道以后做什么','职业迷茫','年龄焦虑']},
    {quote:"You never know where you're gonna end up.",ep:25,title:"Help! I don't know what to do with my life",theme:'未来迷茫与职业选择',reason:'看起来绕远的兴趣和尝试，可能会在很久以后组成一条路径。',chips:['走了弯路','别人都在前进','需要一点可能性']},
    {quote:'Do you have that problem, too?',ep:29,title:'13 Everyday Struggles That We NEVER Talk About',theme:'人人经历却很少说的小型崩溃',reason:'把那些很小、很尴尬、又很消耗人的共同经历端上桌。',chips:['莫名其妙很累','需要共鸣','轻松背景音']},
    {quote:'Eating alone at work.',ep:29,title:'13 Everyday Struggles That We NEVER Talk About',theme:'独自吃饭与日常尴尬',reason:'适合一个人吃饭时打开，让房间里多一点熟悉的声音。',chips:['一个人吃饭','下班后','陪伴感']},
    {quote:'Time feels faster as we get older.',ep:1,title:"It's 2026 and we are officially OLD",theme:'年龄、怀旧与时间加速感',reason:'陪你一起惊讶时间已经走了多远。',chips:['年龄焦虑','怀旧','时间过得太快']},
    {quote:'Original ideas are worth the risk.',ep:3,title:'Why movies these days SUCK (and why I hate horses)',theme:'电影工业疲劳与原创风险',reason:'一边吐槽旧菜加热，一边替想做原创的人保留一点冒险空间。',chips:['创作卡住','电影疲劳','需要吐槽']},
    {quote:'Some questions are easier to watch than to answer.',ep:24,title:'Top 10 Movies To Watch BEFORE You Get Old',theme:'电影作为成长与心碎的间接答案',reason:'有些问题不需要正面回答，可以先让电影替你演出来。',chips:['失恋后看什么','电影片单','整理人生']},
    {quote:'Today, the problem may just be a lot of small things.',ep:29,title:'13 Everyday Struggles That We NEVER Talk About',theme:'被很多小事慢慢消耗',reason:'不一定发生了大事，却被很多小事慢慢耗空。',chips:['今天很累','没有大事发生','需要被理解']}
  ];
  const COLORS=['blocastBlue','blocastGreen','blocastBlack','blocastGray','blocastSlate','blocastLavender','blocastPink','blocastBrown','blocastSoftBlue','blocastWhite'];
  const SIZES=['blocastSizeSm','blocastSizeMd','blocastSizeMd','blocastSizeLg','blocastSizeLg','blocastSizeXl'];
  const SPANS=['blocastSpan2','blocastSpan2','blocastSpan3','blocastSpan3','blocastSpan4','blocastSpan4','blocastSpan5'];
  const ALIGNS=['blocastAlignStart','blocastAlignStart','blocastAlignEnd','blocastAlignCenter'];
  const NUDGES=['','','blocastNudge1','blocastNudge2'];
  const toggle=document.getElementById('toggleBlocast'),view=document.getElementById('blocastView'),wall=document.getElementById('blocastWall'),shuffle=document.getElementById('blocastShuffle'),back=document.getElementById('blocastBack'),modal=document.getElementById('blocastCardModal'),close=document.getElementById('blocastCardClose'),returnWall=document.getElementById('blocastReturnWall'),accept=document.getElementById('blocastAccept');
  if(!toggle||!view||!wall||!modal)return;
  let active=false,savedScrollY=0;
  const pick=list=>list[Math.floor(Math.random()*list.length)];
  function sample(list,count){const copy=list.slice();for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}return copy.slice(0,count);}
  function bubble(item,index){const b=document.createElement('button'),n=item.quote.length;const size=n<35?pick(['blocastSizeLg','blocastSizeXl','blocastSizeMd']):n>68?pick(['blocastSizeSm','blocastSizeMd']):pick(SIZES);const span=n>72?pick(['blocastSpan4','blocastSpan5']):n>48?pick(['blocastSpan3','blocastSpan4','blocastSpan5']):n<27?pick(['blocastSpan2','blocastSpan3']):pick(SPANS);const cls=['blocastQuote',pick(COLORS),size,span,pick(ALIGNS),pick(NUDGES)];if(n<42&&Math.random()>.45)cls.push('blocastCompact');if(index%3===1)cls.push('tailRight');b.type='button';b.className=cls.filter(Boolean).join(' ');const t=document.createElement('span');t.textContent=item.quote;const m=document.createElement('small');m.textContent='HEY TABLO · EP.'+item.ep;b.append(t,m);b.addEventListener('click',()=>openCard(item));return b;}
  function render(){wall.replaceChildren(...sample(QUOTES,12).map(bubble));view.scrollTop=0;}
  function setMode(next){active=!!next;if(active){if(typeof window.heySetDailyBloMode==='function')window.heySetDailyBloMode(false);savedScrollY=window.scrollY||0;document.activeElement?.blur?.();document.body.classList.add('blocastMode');document.body.classList.remove('heyKeyboardOpen');view.hidden=false;toggle.setAttribute('aria-pressed','true');toggle.setAttribute('aria-label','返回 Hey Tablo 聊天');if(!wall.childElementCount)render();window.scrollTo(0,0);}else{document.body.classList.remove('blocastMode');view.hidden=true;toggle.setAttribute('aria-pressed','false');toggle.setAttribute('aria-label','切换到 Blocast');closeCard();requestAnimationFrame(()=>window.scrollTo(0,savedScrollY));}}
  function openCard(item){document.getElementById('blocastCardEpisode').textContent='HEY TABLO · EP.'+item.ep;const img=document.getElementById('blocastCardImage');img.src='./assets/images/ep'+item.ep+'.webp';img.alt=item.title+' 节目缩略图';document.getElementById('blocastCardNumber').textContent=String(item.ep).padStart(2,'0');document.getElementById('blocastCardQuote').textContent='“'+item.quote+'”';document.getElementById('blocastCardTitle').textContent=item.title;document.getElementById('blocastCardTheme').textContent=document.documentElement.lang==='en'?(window.heyEpisodeEnglish?.[item.ep]?.theme||'Episode highlight'):item.theme;document.getElementById('blocastCardReason').textContent=document.documentElement.lang==='en'?(window.heyEpisodeEnglish?.[item.ep]?.why||'Discover the episode behind this line.'):item.reason;const c=document.getElementById('blocastCardChips');c.replaceChildren(...(document.documentElement.lang==='en'?[]:item.chips).map(v=>{const s=document.createElement('span');s.className='blocastCardChip';s.textContent=v;return s;}));accept.dataset.episodeNumber=String(item.ep);accept.dataset.episodeTitle=item.title;modal.hidden=false;modal.setAttribute('aria-hidden','false');}
  function closeCard(){modal.hidden=true;modal.setAttribute('aria-hidden','true');}
  window.heySetBlocastMode=setMode;
  toggle.addEventListener('click',()=>setMode(!active));shuffle?.addEventListener('click',render);back?.addEventListener('click',()=>setMode(false));close?.addEventListener('click',closeCard);returnWall?.addEventListener('click',closeCard);modal.addEventListener('click',e=>{if(e.target===modal)closeCard();});document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!modal.hidden)closeCard();else if(active)setMode(false);}});
})();

/* V4.6.9 · Daily Blo.
   One verified Hey Tablo quote per local calendar day. The quote is selected
   deterministically from the existing Learning quote library, so reopening
   the mini tool on the same day keeps the same quote. */
(function(){
  'use strict';

  const DAILY_IDS=[
    'hdq-ep01-03','hdq-ep03-03','hdq-ep03-05','hdq-ep06-04','hdq-ep07-01',
    'hdq-ep09-02','hdq-ep09-04','hdq-ep10-04','hdq-ep20-04','hdq-ep20-03',
    'hdq-ep25-03','hdq-ep25-01','hdq-ep29-04','hdq-ep30-01','hdq-ep30-02',
    'hdq-ep31-01','hdq-ep31-02'
  ];

  const toggle=document.getElementById('toggleDailyBlo');
  const view=document.getElementById('dailyBloView');
  const stage=document.getElementById('dailyBloStage');
  const back=document.getElementById('dailyBloBack');
  if(!toggle||!view||!stage)return;

  let active=false;
  let savedScrollY=0;

  function localDateParts(date=new Date()){
    return {year:date.getFullYear(),month:date.getMonth()+1,day:date.getDate()};
  }

  function dayOfYear(date=new Date()){
    const start=new Date(date.getFullYear(),0,0);
    const diff=date-start+(start.getTimezoneOffset()-date.getTimezoneOffset())*60000;
    return Math.floor(diff/86400000);
  }

  function seededRandom(seed){
    let value=seed>>>0;
    return function(){
      value=(value+0x6D2B79F5)|0;
      let t=value;
      t=Math.imul(t^(t>>>15),t|1);
      t^=t+Math.imul(t^(t>>>7),t|61);
      return ((t^(t>>>14))>>>0)/4294967296;
    };
  }

  function yearlyOrder(items,year){
    const copy=items.slice();
    const rand=seededRandom((year*2654435761)>>>0);
    for(let i=copy.length-1;i>0;i--){
      const k=Math.floor(rand()*(i+1));
      [copy[i],copy[k]]=[copy[k],copy[i]];
    }
    return copy;
  }

  function getDailyItem(){
    const data=window.HEY_TABLO_LEARNING_DATA;
    if(!data||!Array.isArray(data.quotes))return null;
    const allowed=new Set(DAILY_IDS);
    const pool=data.quotes.filter(item=>allowed.has(item.id)&&item.sourceVerified===true&&item.quote&&item.meaning);
    if(!pool.length)return null;
    const now=new Date();
    const order=yearlyOrder(pool,now.getFullYear());
    return order[(dayOfYear(now)-1)%order.length];
  }

  function episodeInfo(number){
    const data=window.HEY_TABLO_LEARNING_DATA;
    return data?.episodes?.find(item=>Number(item.episodeNumber)===Number(number))||null;
  }

  function formatDate(){
    const p=localDateParts();
    return `${String(p.month).padStart(2,'0')} / ${String(p.day).padStart(2,'0')} / ${p.year}`;
  }

  function render(){
    const item=getDailyItem();
    if(!item){
      stage.textContent=document.documentElement.lang==='en'?'Today’s quote is unavailable. Please reopen the page.':'今天这一句暂时没有加载出来。';
      return;
    }
    const ep=episodeInfo(item.episode);
    const card=document.createElement('div');
    card.className='dailyBloCard';

    const date=document.createElement('div');
    date.className='dailyBloDate';
    date.textContent=formatDate();

    const quote=document.createElement('article');
    quote.className='dailyBloQuote';
    const quoteText=document.createElement('div');
    quoteText.className='dailyBloQuoteText';
    quoteText.textContent='“'+item.quote+'”';
    const meaning=document.createElement('div');
    meaning.className='dailyBloMeaning';
    meaning.textContent=document.documentElement.lang==='en'?'':item.meaning;
    quote.append(quoteText,meaning);

    const source=document.createElement('div');
    source.className='dailyBloSource';
    const dot=document.createElement('span');
    dot.className='dailyBloSourceDot';
    const label=document.createElement('span');
    label.textContent='HEY TABLO · EP.'+item.episode+(item.time?' · '+item.time:'');
    source.append(dot,label);

    const open=document.createElement('button');
    open.type='button';
    open.className='dailyBloSourceAction';
    open.textContent=document.documentElement.lang==='en'?'Listen to this episode':'看看来自哪一集';
    open.addEventListener('click',()=>{
      if(typeof window.openRedEpisodeModal==='function'){
        const title=ep?.title?String(ep.title).replace(/\s*\|\s*Hey Tablo Ep\.\s*\d+\s*$/i,''):'';
        window.openRedEpisodeModal(item.episode,title);
      }
    });

    const hint=document.createElement('p');
    hint.className='dailyBloHint';
    hint.textContent=document.documentElement.lang==='en'?'One quote today · a new one tomorrow':'今天固定这一句 · 明天会自动换新';

    card.append(date,quote,source,open,hint);
    stage.replaceChildren(card);
    view.scrollTop=0;
  }

  function setMode(next){
    active=!!next;
    if(active){
      if(typeof window.heySetBlocastMode==='function')window.heySetBlocastMode(false);
      savedScrollY=window.scrollY||0;
      document.activeElement?.blur?.();
      document.body.classList.add('dailyBloMode');
      document.body.classList.remove('heyKeyboardOpen');
      view.hidden=false;
      toggle.setAttribute('aria-pressed','true');
      toggle.setAttribute('aria-label','返回 Hey Tablo 聊天');
      render();
      window.scrollTo(0,0);
    }else{
      document.body.classList.remove('dailyBloMode');
      view.hidden=true;
      toggle.setAttribute('aria-pressed','false');
      toggle.setAttribute('aria-label','打开 Daily Blo');
      requestAnimationFrame(()=>window.scrollTo(0,savedScrollY));
    }
  }

  window.addEventListener('heyLanguageChange',()=>{if(active)render()});
  window.heySetDailyBloMode=setMode;
  toggle.addEventListener('click',()=>setMode(!active));
  back?.addEventListener('click',()=>setMode(false));
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&active)setMode(false)});
})();
