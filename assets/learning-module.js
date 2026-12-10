(()=>{
  'use strict';
  const DATA=window.HEY_TABLO_LEARNING_DATA;
  const RECEIPTS=window.HEY_TABLO_LEARNING_RECEIPTS||{};
  if(!DATA||!Array.isArray(DATA.episodes)||!Array.isArray(DATA.cards)||!Array.isArray(DATA.quotes))return;
  const $=(selector,root=document)=>root.querySelector(selector);
  const $$=(selector,root=document)=>Array.from(root.querySelectorAll(selector));
  const storage=(()=>{try{localStorage.setItem('__hey_learning_test','1');localStorage.removeItem('__hey_learning_test');return localStorage}catch(error){return{getItem:()=>null,setItem:()=>{},removeItem:()=>{}}}})();
  const KEYS={cardStars:'heyTabloWebLearningCardStarsV1',quoteStars:'heyTabloWebLearningQuoteStarsV1',episode:'heyTabloWebLearningEpisodeV1',mode:'heyTabloWebLearningModeV1',cardIndex:'heyTabloWebLearningCardIndexV1',quoteIndex:'heyTabloWebLearningQuoteIndexV1',customIndex:'heyTabloWebLearningCustomIndexV1',customCards:'heyTabloWebLearningCustomCardsV1'};
  const readSet=key=>{try{return new Set(JSON.parse(storage.getItem(key)||'[]'))}catch(error){return new Set()}};
  const cardStars=readSet(KEYS.cardStars),quoteStars=readSet(KEYS.quoteStars);
  const readCustomCards=()=>{try{const value=JSON.parse(storage.getItem(KEYS.customCards)||'[]');return Array.isArray(value)?value.filter(item=>item&&item.id&&item.term):[]}catch(error){return[]}};
  let customCards=readCustomCards();
  const saveCustomCards=()=>storage.setItem(KEYS.customCards,JSON.stringify(customCards));
  const customPool=ep=>customCards.filter(item=>Number(item.episode)===Number(ep)).sort((a,b)=>Number(a.createdAt||0)-Number(b.createdAt||0));
  const episodeMap=new Map(DATA.episodes.map(item=>[Number(item.episodeNumber),item]));
  const titleFor=ep=>String(episodeMap.get(Number(ep))?.title||`EP.${ep}`).replace(/\s*[|l]\s*Hey Tablo.*$/i,'').trim();
  const episodeLabel=ep=>`EP.${String(ep).padStart(2,'0')}`;
  const cardPool=ep=>DATA.cards.filter(item=>Number(item.episode)===Number(ep));
  const quotePool=ep=>DATA.quotes.filter(item=>Number(item.episode)===Number(ep));
  const locale=()=>{try{return storage.getItem('heyTabloLanguage')||'en'}catch(error){return'en'}};
  const I18N={
    'zh-CN':{learning:'Learning',library:'学习资料库',librarySub:'36 集高密度英语学习卡',recent:'最近打开',starred:'已收藏',allEpisodes:'全部 36 集',starter:'',episodeFolder:'EPISODE FOLDERS',cards:'单词词组',quotes:'名句摘抄',onlyStarred:'只看收藏',back:'返回',prompt:'节目提示',flip:'翻面',favorite:'收藏',saved:'已收藏',tap:'点击翻面查看释义',context:'节目语境',empty:'这里暂时没有收藏。',cardsCount:'张单词卡',quotesCount:'张名句卡',difficulty:'',close:'关闭',online:'在线',receipt:'学习小票',receiptShort:'小票',openCards:'打开单词卡',openQuotes:'打开名句卡',receiptSummary:'简介',receiptDuration:'节目时长',receiptTags:'节目特点',saveImage:'保存长图',longPressSave:'长按图片保存到相册',closeImage:'关闭',myCards:'我的卡片',addCard:'新增卡片',editCard:'编辑卡片',deleteCard:'删除卡片',customEmpty:'这一集还没有自建卡片。',customSaved:'卡片已保存',customDeleted:'卡片已删除',customLocal:'仅保存在当前设备',formEpisode:'所属集数',formTime:'时点',formTerm:'英文单词／词组／句子',formMeaning:'中文释义',formLevel:'难度',formType:'类型',formContext:'节目语境',formNote:'个人笔记',formSave:'保存卡片',formCancel:'取消',formRequired:'请先填写英文内容和中文释义。',confirmDelete:'确定删除这张自建卡片吗？',customCount:'张自建卡'},
    'zh-Hant':{learning:'Learning',library:'學習資料庫',librarySub:'36 集高密度英語學習卡',recent:'最近開啟',starred:'已收藏',allEpisodes:'全部 36 集',starter:'',episodeFolder:'EPISODE FOLDERS',cards:'單字詞組',quotes:'名句摘抄',onlyStarred:'只看收藏',back:'返回',prompt:'節目提示',flip:'翻面',favorite:'收藏',saved:'已收藏',tap:'點擊翻面查看釋義',context:'節目語境',empty:'這裡暫時沒有收藏。',cardsCount:'張單字卡',quotesCount:'張名句卡',difficulty:'',close:'關閉',online:'在線',receipt:'學習小票',receiptShort:'小票',openCards:'開啟單字卡',openQuotes:'開啟名句卡',receiptSummary:'簡介',receiptDuration:'節目時長',receiptTags:'節目特點',saveImage:'保存長圖',longPressSave:'長按圖片保存到相簿',closeImage:'關閉',myCards:'我的卡片',addCard:'新增卡片',editCard:'編輯卡片',deleteCard:'刪除卡片',customEmpty:'這一集還沒有自建卡片。',customSaved:'卡片已保存',customDeleted:'卡片已刪除',customLocal:'僅保存在目前裝置',formEpisode:'所屬集數',formTime:'時間點',formTerm:'英文單字／詞組／句子',formMeaning:'中文釋義',formLevel:'難度',formType:'類型',formContext:'節目語境',formNote:'個人筆記',formSave:'保存卡片',formCancel:'取消',formRequired:'請先填寫英文內容和中文釋義。',confirmDelete:'確定刪除這張自建卡片嗎？',customCount:'張自建卡'},
    en:{learning:'Learning',library:'Learning Library',librarySub:'High-density English cards across 36 episodes',recent:'Recently',starred:'Starred',allEpisodes:'All 36 Episodes',starter:'',episodeFolder:'EPISODE FOLDERS',cards:'Words & Phrases',quotes:'Quotes',onlyStarred:'Starred only',back:'Back',prompt:'Episode info',flip:'Flip',favorite:'Star',saved:'Starred',tap:'Tap to reveal the note',context:'Episode context',empty:'No starred cards here yet.',cardsCount:'word cards',quotesCount:'quote cards',difficulty:'',close:'Close',online:'Online',receipt:'Learning Receipt',receiptShort:'Receipt',openCards:'Open word cards',openQuotes:'Open quotes',receiptSummary:'Summary',receiptDuration:'Duration',receiptTags:'Episode traits',saveImage:'Save poster',longPressSave:'Long-press the image to save it',closeImage:'Close',myCards:'My Cards',addCard:'Add Card',editCard:'Edit Card',deleteCard:'Delete Card',customEmpty:'No personal cards in this episode yet.',customSaved:'Card saved',customDeleted:'Card deleted',customLocal:'Saved on this device only',formEpisode:'Episode',formTime:'Timestamp',formTerm:'Word / phrase / sentence',formMeaning:'Meaning',formLevel:'Level',formType:'Type',formContext:'Episode context',formNote:'Personal note',formSave:'Save Card',formCancel:'Cancel',formRequired:'Please enter both the English text and its meaning.',confirmDelete:'Delete this personal card?',customCount:'personal cards'},
    ko:{learning:'Learning',library:'학습 라이브러리',librarySub:'36개 에피소드 고밀도 영어 카드',recent:'최근 열기',starred:'즐겨찾기',allEpisodes:'36개 에피소드',starter:'',episodeFolder:'EPISODE FOLDERS',cards:'단어·표현',quotes:'문장 기록',onlyStarred:'즐겨찾기만',back:'뒤로',prompt:'에피소드 안내',flip:'뒤집기',favorite:'저장',saved:'저장됨',tap:'눌러서 뜻 보기',context:'방송 맥락',empty:'아직 저장한 카드가 없습니다.',cardsCount:'단어 카드',quotesCount:'문장 카드',difficulty:'',close:'닫기',online:'온라인',receipt:'학습 영수증',receiptShort:'Receipt',openCards:'단어 카드 열기',openQuotes:'문장 카드 열기',receiptSummary:'소개',receiptDuration:'재생 시간',receiptTags:'에피소드 특징',saveImage:'긴 이미지 저장',longPressSave:'이미지를 길게 눌러 저장하세요',closeImage:'닫기',myCards:'내 카드',addCard:'카드 추가',editCard:'카드 수정',deleteCard:'카드 삭제',customEmpty:'이 에피소드에는 아직 직접 만든 카드가 없습니다.',customSaved:'카드를 저장했습니다',customDeleted:'카드를 삭제했습니다',customLocal:'현재 기기에만 저장됩니다',formEpisode:'에피소드',formTime:'타임스탬프',formTerm:'영어 단어／표현／문장',formMeaning:'뜻',formLevel:'난이도',formType:'유형',formContext:'방송 맥락',formNote:'개인 메모',formSave:'카드 저장',formCancel:'취소',formRequired:'영어 내용과 뜻을 입력해 주세요.',confirmDelete:'이 카드를 삭제할까요?',customCount:'개인 카드'}
  };
  const t=key=>I18N[locale()]?.[key]||I18N['zh-CN'][key]||key;
  const esc=value=>String(value??'').replace(/[&<>'"]/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char]));

  const EPISODE_PALETTES=[
    {a:'rgba(246,220,192,.20)',b:'rgba(252,243,226,.18)',c:'rgba(255,202,186,.12)',d:'rgba(245,226,143,.09)',folderA:'rgba(251,236,213,.98)',folderB:'rgba(242,206,165,.92)',folderTab:'rgba(255,244,229,.94)',watermark:'rgba(181,132,90,.10)'},
    {a:'rgba(233,226,255,.18)',b:'rgba(200,214,255,.16)',c:'rgba(186,176,255,.13)',d:'rgba(240,218,255,.10)',folderA:'rgba(229,222,255,.98)',folderB:'rgba(191,201,255,.92)',folderTab:'rgba(244,240,255,.94)',watermark:'rgba(120,117,195,.11)'},
    {a:'rgba(255,228,236,.18)',b:'rgba(244,197,214,.16)',c:'rgba(255,193,170,.11)',d:'rgba(245,226,143,.08)',folderA:'rgba(255,231,239,.98)',folderB:'rgba(241,192,212,.92)',folderTab:'rgba(255,242,246,.94)',watermark:'rgba(194,116,145,.10)'},
    {a:'rgba(223,242,249,.18)',b:'rgba(176,218,240,.16)',c:'rgba(122,214,222,.12)',d:'rgba(186,176,255,.08)',folderA:'rgba(221,241,250,.98)',folderB:'rgba(171,212,236,.92)',folderTab:'rgba(239,249,253,.94)',watermark:'rgba(96,151,188,.10)'},
    {a:'rgba(229,240,232,.18)',b:'rgba(198,220,208,.16)',c:'rgba(181,214,194,.12)',d:'rgba(245,226,143,.08)',folderA:'rgba(229,240,232,.98)',folderB:'rgba(189,215,201,.92)',folderTab:'rgba(241,248,243,.94)',watermark:'rgba(100,147,122,.10)'},
    {a:'rgba(255,233,221,.18)',b:'rgba(245,198,168,.16)',c:'rgba(255,202,186,.12)',d:'rgba(255,218,197,.09)',folderA:'rgba(255,233,221,.98)',folderB:'rgba(244,195,165,.92)',folderTab:'rgba(255,244,237,.94)',watermark:'rgba(192,130,96,.10)'},
    {a:'rgba(245,246,212,.18)',b:'rgba(223,235,176,.16)',c:'rgba(245,226,143,.12)',d:'rgba(229,240,232,.08)',folderA:'rgba(244,246,213,.98)',folderB:'rgba(220,234,173,.92)',folderTab:'rgba(251,252,233,.94)',watermark:'rgba(160,166,90,.10)'},
    {a:'rgba(227,241,236,.18)',b:'rgba(168,219,220,.16)',c:'rgba(122,214,222,.12)',d:'rgba(186,176,255,.08)',folderA:'rgba(225,241,236,.98)',folderB:'rgba(163,214,215,.92)',folderTab:'rgba(239,249,246,.94)',watermark:'rgba(86,153,157,.10)'}
  ];
  const paletteIndexFor=ep=>Math.max(0,DATA.episodes.findIndex(item=>Number(item.episodeNumber)===Number(ep)))%EPISODE_PALETTES.length;
  function applyEpisodePalette(ep){
    const palette=EPISODE_PALETTES[paletteIndexFor(ep)]||EPISODE_PALETTES[0];
    overlay.dataset.palette=String(paletteIndexFor(ep));
    Object.entries({
      '--deck-soft-a':palette.a,
      '--deck-soft-b':palette.b,
      '--deck-soft-c':palette.c,
      '--deck-soft-d':palette.d,
      '--deck-folder-a':palette.folderA,
      '--deck-folder-b':palette.folderB,
      '--deck-folder-tab':palette.folderTab,
      '--deck-watermark':palette.watermark
    }).forEach(([key,value])=>overlay.style.setProperty(key,value));
  }
  function clearEpisodePalette(){
    overlay.dataset.palette='library';
  }

  /* Header: retain existing identity and logic, only add shared text-chip controls. */
  const header=$('.iosChatHead');
  const blocast=$('#toggleBlocast');
  const gallery=$('#openEpisodeLibrary');
  let learning=$('#openLearningLibrary');
  if(header&&blocast&&gallery){
    if(!learning){
      learning=document.createElement('button');
      learning.type='button';learning.id='openLearningLibrary';learning.className='iosHeaderButton topNavTextButton learningLibraryButton';learning.textContent='Learning';learning.setAttribute('aria-label','打开学习资料库');
      header.insertBefore(learning,blocast);
    }
    blocast.classList.add('topNavTextButton');blocast.textContent='Blocast';blocast.setAttribute('aria-label','切换到 Blocast');
    gallery.classList.add('topNavTextButton');gallery.textContent='Gallery';gallery.setAttribute('aria-label','打开全部节目');
  }

  const overlay=document.createElement('section');
  overlay.id='redLearningView';overlay.className='redLearningView';overlay.hidden=true;overlay.setAttribute('aria-hidden','true');
  overlay.innerHTML=`
    <header class="redLearningHeader">
      <button class="redLearningBack" id="redLearningBack" type="button" aria-label="返回">‹</button>
      <div class="redLearningHeaderCopy"><strong id="redLearningHeaderTitle">Learning</strong><small id="redLearningHeaderSubtitle"></small></div>
      <button class="redLearningPrompt" id="redLearningPrompt" type="button"></button>
    </header>
    <div class="redLearningScroll" id="redLearningScroll">
      <section class="redLearningLibrary" id="redLearningLibrary"></section>
      <section class="redLearningDeck" id="redLearningDeck" hidden>
        <div class="redLearningDeckIntro">
          <div class="redLearningFolderMark"><span id="redLearningFolderLabel">EP.04</span></div>
          <div><h1>You win some, and learn some</h1><p id="redLearningDeckTitle"></p><div class="redLearningStats"><span><b id="redLearningTotal">0</b> cards</span><span><b id="redLearningSaved">0</b> starred</span><span><b id="redLearningLastPoint">—</b> last point</span></div></div>
        </div>
        <button class="redLearningReceiptEntry" id="redLearningReceiptOpen" type="button" hidden><span>RECEIPT 004</span><b>本集学习小票</b><i>→</i></button>
        <div class="redLearningUtilityRow"><button class="redLearningCustomAdd" id="redLearningCustomAdd" type="button"><span>＋</span><b></b><small></small></button></div>
        <div class="redLearningSegments redLearningSegmentsFour">
          <button id="redLearningCardsTab" type="button"></button>
          <button id="redLearningQuotesTab" type="button"></button>
          <button id="redLearningCustomTab" type="button"></button>
          <button id="redLearningStarredTab" type="button"></button>
        </div>
        <div class="redLearningTopline"><div class="redLearningTags"><span class="redLearningTag" id="redLearningLevel"></span><span class="redLearningTag" id="redLearningType"></span></div><span class="redLearningProgress" id="redLearningProgress"></span></div>
        <div class="redLearningCardShell">
          <button class="redLearningNav redLearningPrev" id="redLearningPrev" type="button" aria-label="上一张">‹</button>
          <article class="redLearningCard" id="redLearningCard" tabindex="0" aria-live="polite">
            <div class="redLearningCardInner">
              <section class="redLearningFace front">
                <div class="redLearningWatermark" data-learning-watermark></div>
                <div class="redLearningMeta"><span><span data-learning-episode></span> · <span data-learning-time></span></span><button class="redLearningStar" data-learning-star type="button" aria-label="收藏">☆</button></div>
                <p class="redLearningEpisodeTitle" data-learning-title></p>
                <div class="redLearningTermStage"><strong class="redLearningTerm" data-learning-term></strong></div>
                <span class="redLearningHint" id="redLearningHint"></span>
              </section>
              <section class="redLearningFace back">
                <div class="redLearningWatermark" data-learning-watermark></div>
                <div class="redLearningMeta"><span><span data-learning-episode></span> · <span data-learning-time></span></span><button class="redLearningStar" data-learning-star type="button" aria-label="收藏">☆</button></div>
                <p class="redLearningEpisodeTitle" data-learning-title></p>
                <strong class="redLearningBackTerm" data-learning-term></strong>
                <p class="redLearningMeaning" id="redLearningMeaning"></p>
                <p class="redLearningNote" id="redLearningNote"></p>
                <p class="redLearningContext" id="redLearningContext"></p>
              </section>
            </div>
          </article>
          <button class="redLearningNav redLearningNext" id="redLearningNext" type="button" aria-label="下一张">›</button>
        </div>
        <div class="redLearningDots" id="redLearningDots"></div>
        <div class="redLearningCustomManage" id="redLearningCustomManage" hidden><button id="redLearningCustomEdit" type="button"></button><button id="redLearningCustomDelete" type="button"></button></div>
        <div class="redLearningActions"><button id="redLearningFlip" type="button"></button><button class="primary" id="redLearningEpisodePrompt" type="button"></button><button id="redLearningFavorite" type="button"></button></div>
      </section>
      <section class="redLearningReceipt" id="redLearningReceipt" hidden></section>
    </div>
    <section class="redLearningCustomModal" id="redLearningCustomModal" hidden aria-hidden="true">
      <button class="redLearningCustomBackdrop" type="button" data-custom-close aria-label="关闭"></button>
      <form class="redLearningCustomSheet" id="redLearningCustomForm">
        <div class="redLearningCustomHandle" aria-hidden="true"></div>
        <div class="redLearningCustomHead"><div><span>MY VOCAB</span><h2 id="redLearningCustomTitle"></h2><p id="redLearningCustomLocal"></p></div><button type="button" data-custom-close aria-label="关闭">×</button></div>
        <input type="hidden" id="redLearningCustomId">
        <div class="redLearningCustomGrid">
          <label><span id="redLearningCustomEpisodeLabel"></span><select id="redLearningCustomEpisode"></select></label>
          <label><span id="redLearningCustomTimeLabel"></span><input id="redLearningCustomTime" type="text" inputmode="numeric" maxlength="8" placeholder="08:19"></label>
        </div>
        <label><span id="redLearningCustomTermLabel"></span><textarea id="redLearningCustomTerm" rows="2" maxlength="180" autocomplete="off"></textarea></label>
        <label><span id="redLearningCustomMeaningLabel"></span><textarea id="redLearningCustomMeaningInput" rows="2" maxlength="220"></textarea></label>
        <div class="redLearningCustomGrid">
          <label><span id="redLearningCustomLevelLabel"></span><select id="redLearningCustomLevel"><option>CET-6</option><option>IELTS</option><option>GRE</option><option>Daily</option><option>Slang</option><option>Other</option></select></label>
          <label><span id="redLearningCustomTypeLabel"></span><select id="redLearningCustomType"><option value="WORD">WORD</option><option value="PHRASE">PHRASE</option><option value="IDIOM">IDIOM</option><option value="SLANG">SLANG</option><option value="SENTENCE">SENTENCE</option></select></label>
        </div>
        <label><span id="redLearningCustomContextLabel"></span><textarea id="redLearningCustomContext" rows="2" maxlength="260"></textarea></label>
        <label><span id="redLearningCustomNoteLabel"></span><textarea id="redLearningCustomNote" rows="2" maxlength="260"></textarea></label>
        <p class="redLearningCustomError" id="redLearningCustomError" role="alert"></p>
        <div class="redLearningCustomButtons"><button type="button" data-custom-close id="redLearningCustomCancel"></button><button type="submit" class="primary" id="redLearningCustomSave"></button></div>
      </form>
    </section>`;
  document.body.appendChild(overlay);

  const storedMode=storage.getItem(KEYS.mode);const initialMode=storedMode==='quotes'||storedMode==='custom'?storedMode:'cards';
  const state={open:false,view:'library',episode:Number(storage.getItem(KEYS.episode)||4)||4,mode:initialMode,starredOnly:false,index:0,flipped:false,drag:null,suppressClick:false,receiptReturn:'library',editingCustomId:null};
  const library=$('#redLearningLibrary'),deck=$('#redLearningDeck'),receipt=$('#redLearningReceipt'),scroll=$('#redLearningScroll'),card=$('#redLearningCard');
  let receiptObserver=null;
  const starsForMode=()=>state.mode==='quotes'?quoteStars:cardStars;
  const baseList=()=>state.mode==='quotes'?quotePool(state.episode):state.mode==='custom'?customPool(state.episode):cardPool(state.episode);
  const list=()=>state.starredOnly?baseList().filter(item=>starsForMode().has(item.id)):baseList();
  const current=()=>list()[Math.min(state.index,Math.max(0,list().length-1))]||null;
  const saveStars=()=>storage.setItem(state.mode==='quotes'?KEYS.quoteStars:KEYS.cardStars,JSON.stringify([...starsForMode()]));
  const savedTotal=()=>cardStars.size+quoteStars.size;
  const customTotal=()=>customCards.length;

  function updateHeaderActive(){
    learning?.classList.toggle('isActive',state.open);
    if(learning)learning.setAttribute('aria-pressed',state.open?'true':'false');
  }
  function openLearning(options={}){
    if(document.body.classList.contains('dailyBloMode'))window.heySetDailyBloMode?.(false);
    if(document.body.classList.contains('blocastMode'))$('#blocastBack')?.click();
    state.open=true;overlay.hidden=false;overlay.setAttribute('aria-hidden','false');document.body.classList.add('redLearningOpen');
    if(options.episode)state.episode=Number(options.episode)||state.episode;
    if(options.mode)state.mode=options.mode;
    state.view=options.view||'library';state.starredOnly=Boolean(options.starredOnly);state.index=Number(options.index)||0;state.flipped=false;
    storage.setItem(KEYS.episode,String(state.episode));storage.setItem(KEYS.mode,state.mode);
    requestAnimationFrame(()=>overlay.classList.add('open'));updateHeaderActive();render();
  }
  function closeLearning(){
    state.open=false;overlay.classList.remove('open');overlay.setAttribute('aria-hidden','true');document.body.classList.remove('redLearningOpen');updateHeaderActive();
    setTimeout(()=>{if(!state.open)overlay.hidden=true},240);
  }
  function showLibrary(){state.view='library';state.starredOnly=false;state.flipped=false;render()}
  function showReceipt(ep=4,returnView=state.view){
    const receiptData=RECEIPTS[Number(ep)];if(!receiptData)return;
    state.receiptReturn=returnView==='receipt'?'deck':returnView;state.view='receipt';state.episode=Number(ep);state.flipped=false;
    storage.setItem(KEYS.episode,String(state.episode));render();
  }
  function showDeck(ep,mode='cards',starredOnly=false,index=0){
    state.view='deck';state.episode=Number(ep)||4;state.mode=mode;state.starredOnly=starredOnly;state.index=Math.max(0,Number(index)||0);state.flipped=false;
    storage.setItem(KEYS.episode,String(state.episode));storage.setItem(KEYS.mode,state.mode);render();
  }
  function renderLibrary(){
    clearEpisodePalette();
    const recentEp=Number(storage.getItem(KEYS.episode)||state.episode)||4;
    const rawRecentMode=storage.getItem(KEYS.mode);const recentMode=rawRecentMode==='quotes'||rawRecentMode==='custom'?rawRecentMode:'cards';
    const firstStarred=DATA.cards.find(item=>cardStars.has(item.id))||DATA.quotes.find(item=>quoteStars.has(item.id));
    library.innerHTML=`
      <div class="redLearningHero"><div><span>BLOCAST LANGUAGE LAB</span><h1>${esc(t('library'))}</h1></div><p>${esc(t('librarySub'))}</p></div>
      <div class="redLearningSmartGrid">
        <button class="redLearningSmartFolder" type="button" data-learning-recent><b>${esc(t('recent'))}</b><span>${episodeLabel(recentEp)} · ${recentMode==='quotes'?esc(t('quotes')):recentMode==='custom'?esc(t('myCards')):esc(t('cards'))}</span></button>
        <button class="redLearningSmartFolder starred" type="button" data-learning-starred><b>★ ${esc(t('starred'))}</b><span>${savedTotal()} saved</span></button>
        <button class="redLearningSmartFolder" type="button" data-learning-custom><b>＋ ${esc(t('myCards'))}</b><span>${customTotal()} ${esc(t('customCount'))}</span></button>
        <button class="redLearningSmartFolder" type="button" data-learning-all><b>${esc(t('allEpisodes'))}</b><span>${DATA.cards.length} cards · ${DATA.quotes.length} quotes</span></button>
      </div>
      <div class="redLearningSectionHead"><div><span>${esc(t('episodeFolder'))}</span><h2>Hey Tablo</h2></div></div>
      <div class="redLearningEpisodeGrid">${DATA.episodes.map((ep,index)=>`<button class="redLearningEpisodeFolder palette-${index%8}" type="button" data-learning-episode="${ep.episodeNumber}"><span class="redLearningEpisodeIndex">${String(ep.episodeNumber).padStart(2,'0')}</span><span class="redLearningEpisodeCopy"><b>${episodeLabel(ep.episodeNumber)}</b><strong>${esc(titleFor(ep.episodeNumber))}</strong><span class="redLearningEpisodeMeta"><span>${cardPool(ep.episodeNumber).length} ${esc(t('cardsCount'))}</span><span>${quotePool(ep.episodeNumber).length} ${esc(t('quotesCount'))}</span><span>${customPool(ep.episodeNumber).length} ${esc(t('customCount'))}</span>${RECEIPTS[Number(ep.episodeNumber)]?`<span class="redLearningReceiptBadge" data-learning-receipt="${ep.episodeNumber}" role="button" tabindex="0">${esc(t('receiptShort'))}</span>`:''}</span></span><span class="redLearningEpisodeArrow">→</span></button>`).join('')}</div>`;
    library.hidden=false;deck.hidden=true;receipt.hidden=true;
    $('#redLearningHeaderTitle').textContent=t('library');$('#redLearningHeaderSubtitle').textContent=t('librarySub');$('#redLearningPrompt').hidden=true;
    requestAnimationFrame(()=>{if(scroll)scroll.scrollTop=0;runReceiptMotion()});
  }
  function renderDeck(){
    applyEpisodePalette(state.episode);
    const items=list();
    library.hidden=true;deck.hidden=false;receipt.hidden=true;$('#redLearningPrompt').hidden=false;
    $('#redLearningHeaderTitle').textContent=`${episodeLabel(state.episode)} · ${state.mode==='quotes'?t('quotes'):state.mode==='custom'?t('myCards'):t('cards')}`;
    $('#redLearningHeaderSubtitle').textContent=titleFor(state.episode);$('#redLearningPrompt').textContent=t('prompt');
    $('#redLearningFolderLabel').textContent=episodeLabel(state.episode);$('#redLearningDeckTitle').textContent=titleFor(state.episode);
    const receiptEntry=$('#redLearningReceiptOpen');receiptEntry.hidden=!RECEIPTS[Number(state.episode)];if(!receiptEntry.hidden){receiptEntry.querySelector('b').textContent=t('receipt');}
    $('#redLearningCardsTab').textContent=t('cards');$('#redLearningQuotesTab').textContent=t('quotes');$('#redLearningCustomTab').textContent=`＋ ${t('myCards')} (${customPool(state.episode).length})`;$('#redLearningStarredTab').textContent=`★ ${t('onlyStarred')} (${starsForMode().size})`;
    const customAdd=$('#redLearningCustomAdd');customAdd.querySelector('b').textContent=t('addCard');customAdd.querySelector('small').textContent=t('customLocal');
    $('#redLearningCardsTab').classList.toggle('active',state.mode==='cards'&&!state.starredOnly);$('#redLearningQuotesTab').classList.toggle('active',state.mode==='quotes'&&!state.starredOnly);$('#redLearningCustomTab').classList.toggle('active',state.mode==='custom'&&!state.starredOnly);$('#redLearningStarredTab').classList.toggle('active',state.starredOnly);
    $('#redLearningFlip').textContent=t('flip');$('#redLearningEpisodePrompt').textContent=t('prompt');const visibleHint=$('#redLearningHint');if(visibleHint)visibleHint.textContent=t('tap');$('#redLearningCustomManage').hidden=state.mode!=='custom'||!items.length;$('#redLearningCustomEdit').textContent=t('editCard');$('#redLearningCustomDelete').textContent=t('deleteCard');
    if(!items.length){
      card.innerHTML=`<div class="redLearningEmpty"><b>${esc(state.mode==='custom'?t('customEmpty'):t('empty'))}</b>${state.mode==='custom'?`<button type="button" data-empty-add>＋ ${esc(t('addCard'))}</button>`:''}</div>`;$('#redLearningPrev').disabled=true;$('#redLearningNext').disabled=true;$('#redLearningDots').innerHTML='';$('#redLearningTotal').textContent=0;$('#redLearningSaved').textContent=starsForMode().size;$('#redLearningLastPoint').textContent='—';$('#redLearningProgress').textContent='0 / 0';$('#redLearningLevel').textContent='—';$('#redLearningType').textContent=state.mode==='quotes'?'QUOTE':'CARD';$('#redLearningFavorite').textContent=t('favorite');return;
    }
    if(state.index>=items.length)state.index=0;if(state.index<0)state.index=items.length-1;
    const item=items[state.index],text=state.mode==='quotes'?item.quote:item.term;
    if(!$('.redLearningCardInner',card)){
      card.innerHTML=`<div class="redLearningCardInner"><section class="redLearningFace front"><div class="redLearningWatermark" data-learning-watermark></div><div class="redLearningMeta"><span><span data-learning-episode></span> · <span data-learning-time></span></span><button class="redLearningStar" data-learning-star type="button">☆</button></div><p class="redLearningEpisodeTitle" data-learning-title></p><div class="redLearningTermStage"><strong class="redLearningTerm" data-learning-term></strong></div><span class="redLearningHint" id="redLearningHint"></span></section><section class="redLearningFace back"><div class="redLearningWatermark" data-learning-watermark></div><div class="redLearningMeta"><span><span data-learning-episode></span> · <span data-learning-time></span></span><button class="redLearningStar" data-learning-star type="button">☆</button></div><p class="redLearningEpisodeTitle" data-learning-title></p><strong class="redLearningBackTerm" data-learning-term></strong><p class="redLearningMeaning" id="redLearningMeaning"></p><p class="redLearningNote" id="redLearningNote"></p><p class="redLearningContext" id="redLearningContext"></p></section></div>`;
    }
    state.flipped=false;card.classList.remove('flipped');card.style.transform='';card.style.opacity='1';
    const wordCount=String(text||'').trim().split(/\s+/).filter(Boolean).length;card.classList.toggle('sentence',state.mode==='quotes'||item.type==='SENTENCE'||wordCount>4||String(text||'').length>32);card.classList.toggle('quoteMode',state.mode==='quotes');card.classList.toggle('customMode',state.mode==='custom');
    const textLength=String(text||'').length;const targetHeight=state.mode==='quotes'?Math.min(430,350+Math.max(0,textLength-80)*.62):350;card.style.minHeight=`${Math.round(targetHeight)}px`;
    $$('[data-learning-watermark]',card).forEach(el=>el.textContent=item.time||'—');$$('[data-learning-episode]',card).forEach(el=>el.textContent=episodeLabel(state.episode));$$('[data-learning-time]',card).forEach(el=>el.textContent=item.time||'—');$$('[data-learning-title]',card).forEach(el=>el.textContent=titleFor(state.episode));$$('[data-learning-term]',card).forEach(el=>el.textContent=text||'');
    $('#redLearningMeaning').textContent=locale()==='en'&&!item.userCreated?(item.meaning?'Chinese gloss: '+item.meaning:''):(item.meaning||'');$('#redLearningNote').textContent=locale()==='en'&&!item.userCreated?'':(item.note||'');$('#redLearningContext').textContent=item.context?`${t('context')}：${item.context}`:'';$('#redLearningHint').textContent=t('tap');
    const isSaved=starsForMode().has(item.id);$$('[data-learning-star]',card).forEach(button=>{button.textContent=isSaved?'★':'☆';button.classList.toggle('active',isSaved);button.setAttribute('aria-label',isSaved?t('saved'):t('favorite'))});
    $('#redLearningFavorite').textContent=isSaved?`★ ${t('saved')}`:`☆ ${t('favorite')}`;$('#redLearningTotal').textContent=baseList().length;$('#redLearningSaved').textContent=starsForMode().size;$('#redLearningLastPoint').textContent=item.time||'—';$('#redLearningLevel').textContent=state.mode==='quotes'?'QUOTE':(item.level||'CET-6');$('#redLearningType').textContent=state.mode==='quotes'?(item.sourceVerified?'QUOTE':'EDITED'):state.mode==='custom'?`MY · ${item.type||'PHRASE'}`:(item.type||'PHRASE');$('#redLearningProgress').textContent=`${String(state.index+1).padStart(2,'0')} / ${String(items.length).padStart(2,'0')}`;
    $('#redLearningDots').innerHTML=items.map((_,index)=>`<i class="${index===state.index?'active':''}"></i>`).join('');$('#redLearningPrev').disabled=false;$('#redLearningNext').disabled=false;
    storage.setItem(state.mode==='quotes'?KEYS.quoteIndex:state.mode==='custom'?KEYS.customIndex:KEYS.cardIndex,String(state.index));storage.setItem(KEYS.episode,String(state.episode));storage.setItem(KEYS.mode,state.mode);
    fitCardLayout();
  }

  function resetFitStyles(elements){
    elements.filter(Boolean).forEach(el=>{
      ['font-size','line-height','letter-spacing','margin-top','white-space','text-align'].forEach(prop=>el.style.removeProperty(prop));
    });
  }
  function fitFrontTerm(face,term){
    const stage=term.closest('.redLearningTermStage');if(!stage)return;
    resetFitStyles([term]);
    const raw=(term.textContent||'').trim();
    const wordCount=raw.split(/\s+/).filter(Boolean).length;
    const singleWord=/^[A-Za-zÀ-ÿ'’.-]+$/.test(raw)&&wordCount===1;
    const quoteMode=card.classList.contains('quoteMode');
    const sentence=card.classList.contains('sentence');
    const centered=!sentence&&!quoteMode;
    term.style.setProperty('white-space',singleWord?'nowrap':'normal','important');
    term.style.setProperty('text-align',centered?'center':'left','important');
    term.style.setProperty('margin-left','auto','important');
    term.style.setProperty('margin-right','auto','important');

    const stageWidth=Math.max(1,stage.clientWidth);
    const stageHeight=Math.max(1,stage.clientHeight);
    const minSize=quoteMode?12:(singleWord?16:14);
    const hardMin=10;
    const lineHeight=quoteMode?1.02:(sentence?.98:(singleWord?.84:.88));
    const defaultSpacing=quoteMode?'-.025em':(sentence?'-.042em':(singleWord?'-.055em':'-.06em'));
    term.style.setProperty('line-height',String(lineHeight),'important');
    term.style.setProperty('letter-spacing',defaultSpacing,'important');

    let maxSize;
    if(quoteMode){
      maxSize=Math.min(68,Math.max(36,stageHeight*.34));
    }else if(sentence){
      maxSize=Math.min(96,Math.max(54,stageHeight*.48));
    }else if(singleWord){
      maxSize=Math.min(196,Math.max(108,stageHeight/lineHeight*.93));
    }else if(wordCount<=2){
      maxSize=Math.min(158,Math.max(92,stageHeight*.72));
    }else if(wordCount<=4){
      maxSize=Math.min(126,Math.max(76,stageHeight*.58));
    }else{
      maxSize=Math.min(96,Math.max(58,stageHeight*.46));
    }

    const fits=()=>{
      const stageRect=stage.getBoundingClientRect();
      const termRect=term.getBoundingClientRect();
      const horizontalSlack=2.5;
      const verticalSlack=2.5;
      return term.scrollWidth<=term.clientWidth+.5&&
        term.scrollHeight<=stage.clientHeight-verticalSlack&&
        termRect.left>=stageRect.left-1&&termRect.right<=stageRect.right+1&&
        termRect.top>=stageRect.top-1&&termRect.bottom<=stageRect.bottom+1;
    };

    let low=minSize,high=maxSize,best=hardMin;
    term.style.setProperty('font-size',`${minSize}px`,'important');
    if(fits()){
      best=minSize;
      for(let i=0;i<20;i++){
        const mid=(low+high)/2;
        term.style.setProperty('font-size',`${mid}px`,'important');
        if(fits()){best=mid;low=mid}else high=mid;
      }
    }else{
      let probe=minSize;
      term.style.setProperty('font-size',`${probe}px`,'important');
      while(!fits()&&probe>hardMin){
        probe-=.5;
        term.style.setProperty('font-size',`${probe}px`,'important');
      }
      best=probe;
    }

    let finalSize=Math.floor(best*10)/10;
    term.style.setProperty('font-size',`${finalSize}px`,'important');
    while(!fits()&&finalSize>hardMin){
      finalSize=Math.max(hardMin,finalSize-.2);
      term.style.setProperty('font-size',`${finalSize}px`,'important');
    }

    if(!fits()){
      term.style.setProperty('letter-spacing','-.075em','important');
      while(!fits()&&finalSize>hardMin){
        finalSize=Math.max(hardMin,finalSize-.2);
        term.style.setProperty('font-size',`${finalSize}px`,'important');
      }
    }

    if(centered){
      term.style.setProperty('text-align','center','important');
      term.style.setProperty('align-self','center','important');
    }
    term.dataset.fittedSize=finalSize.toFixed(1);
  }
  function fitBackFace(face,term){
    const title=face.querySelector('[data-learning-title]');
    const meaning=face.querySelector('#redLearningMeaning');
    const note=face.querySelector('#redLearningNote');
    const context=face.querySelector('#redLearningContext');
    resetFitStyles([term,title,meaning,note,context]);
    let termSize=parseFloat(getComputedStyle(term).fontSize)||30;
    let loops=0;
    while(face.scrollHeight>face.clientHeight+1&&termSize>17&&loops<36){termSize-=.6;term.style.setProperty('font-size',`${termSize}px`,'important');loops++;}
    [meaning,note,context].filter(Boolean).forEach(el=>{
      let size=parseFloat(getComputedStyle(el).fontSize)||11;let n=0;
      while(face.scrollHeight>face.clientHeight+1&&size>8&&n<18){size-=.3;el.style.setProperty('font-size',`${size}px`,'important');n++;}
    });
  }
  function fitFaceContent(face){
    if(!face)return;const term=face.querySelector('[data-learning-term]');if(!term)return;
    face.classList.contains('front')?fitFrontTerm(face,term):fitBackFace(face,term);
  }
  function fitCardLayout(){
    const run=()=>{fitFaceContent(card.querySelector('.redLearningFace.front'));fitFaceContent(card.querySelector('.redLearningFace.back'));};
    requestAnimationFrame(()=>requestAnimationFrame(run));setTimeout(run,100);setTimeout(run,260);
    document.fonts?.ready?.then(run).catch?.(()=>{});
  }

  function runReceiptMotion(){
    receiptObserver?.disconnect?.();receiptObserver=null;
    receipt.classList.remove('receiptMotion','receiptReady');
    $$('.redReceiptChapter',receipt).forEach(chapter=>chapter.classList.remove('isVisible'));
    const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    if(reduced){
      receipt.classList.add('receiptReady');
      $$('.redReceiptChapter',receipt).forEach(chapter=>chapter.classList.add('isVisible'));
      return;
    }
    receipt.classList.add('receiptMotion');
    requestAnimationFrame(()=>requestAnimationFrame(()=>receipt.classList.add('receiptReady')));
    const chapters=$$('.redReceiptChapter',receipt);
    if('IntersectionObserver' in window){
      receiptObserver=new IntersectionObserver(entries=>{
        entries.forEach(entry=>{
          if(!entry.isIntersecting)return;
          entry.target.classList.add('isVisible');
          receiptObserver?.unobserve(entry.target);
        });
      },{root:scroll,threshold:.12,rootMargin:'0px 0px -6% 0px'});
      chapters.forEach(chapter=>receiptObserver.observe(chapter));
    }else chapters.forEach(chapter=>chapter.classList.add('isVisible'));
  }

  function wrapSvgText(text,maxChars){
    const words=String(text||'').split(/\s+/).filter(Boolean);
    const lines=[]; let line='';
    words.forEach(word=>{
      const next=line?`${line} ${word}`:word;
      if(next.length>maxChars && line){ lines.push(line); line=word; }
      else line=next;
    });
    if(line)lines.push(line);
    return lines;
  }
  function escXml(value){
    return String(value??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
  }
  function buildReceiptPosterSvg(data){
    const width=1100, blue='#4d86d8', black='#20252c', line='#d6dbe3', paper='#f7f4ee';
    let y=56; const parts=[];
    const summaryLines=[];
    if(locale()==='en')summaryLines.push(...wrapSvgText(data.summary,70));else String(data.summary||'').split('。').filter(Boolean).forEach(seg=>wrapSvgText(seg.trim()+'。',30).forEach(line=>summaryLines.push(line)));
    const defline=yy=>parts.push(`<line x1="42" y1="${yy}" x2="1058" y2="${yy}" stroke="#343a43" stroke-width="1.3" stroke-dasharray="6 6" opacity=".85"/>`);
    parts.push(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="2200" viewBox="0 0 ${width} 2200"><defs><filter id="paperNoise" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" result="noise"/><feColorMatrix in="noise" type="saturate" values="0"/><feComponentTransfer><feFuncA type="table" tableValues="0 0 .02 .04"/></feComponentTransfer><feBlend mode="multiply" in2="SourceGraphic"/></filter></defs><rect width="100%" height="100%" rx="14" fill="${paper}"/><rect width="100%" height="100%" rx="14" fill="#fefcf8" filter="url(#paperNoise)"/>`);
    parts.push(`<text x="48" y="58" fill="${black}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="19" font-weight="700" letter-spacing="3">HEY TABLO · LEARNING RECEIPT</text><text x="963" y="48" fill="${blue}" font-family="Courier New, monospace" font-size="17" font-weight="700">NO.</text><text x="962" y="72" fill="${blue}" font-family="Courier New, monospace" font-size="38" font-weight="700">${escXml(data.number||'004')}</text>`);
    defline(86);
    parts.push(`<text x="48" y="225" fill="${black}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="160" font-weight="800" letter-spacing="-8">EP.${String(data.episode).padStart(2,'0')}</text>`);
    let titleY=310; wrapSvgText(data.title,20).forEach(line=>{parts.push(`<text x="52" y="${titleY}" fill="${black}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="56" font-weight="700" letter-spacing="-2">${escXml(line)}</text>`); titleY+=62;});
    parts.push(`<text x="54" y="${titleY+14}" fill="#708096" font-family="PingFang SC, SF Pro SC, sans-serif" font-size="24" font-weight="500">${escXml(data.titleZh||'')}</text><ellipse cx="890" cy="224" rx="108" ry="62" fill="none" stroke="${blue}" stroke-width="2.2" opacity=".7" transform="rotate(-8 890 224)"/><text x="840" y="205" fill="${blue}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="25" font-style="italic" font-weight="700" transform="rotate(-8 890 224)">hey</text><text x="833" y="238" fill="${blue}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="25" font-style="italic" font-weight="700" transform="rotate(-8 890 224)">tablo</text>`);
    y=titleY+44; defline(y); y+=28;
    parts.push(`<text x="52" y="${y}" fill="${blue}" font-family="Courier New, monospace" font-size="15" font-weight="700" letter-spacing="2">DURATION</text><text x="215" y="${y}" fill="${blue}" font-family="Courier New, monospace" font-size="15" font-weight="700" letter-spacing="2">EPISODE TRAITS</text>`);
    y+=54; parts.push(`<text x="52" y="${y}" fill="${black}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="58" font-weight="800">${escXml(data.duration)}</text>`);
    [[215,y-38],[487,y-38],[759,y-38],[215,y+40]].forEach((pos,i)=>{
      const tag=(data.tags||[])[i];
      if(!tag)return;
      const labelZh=Array.isArray(tag)?tag[0]:(tag.labelZh??tag.zh??'');
      const label=Array.isArray(tag)?tag[1]:(tag.label??tag.en??'');
      parts.push(`<rect x="${pos[0]}" y="${pos[1]}" width="232" height="62" rx="9" fill="none" stroke="#5d6778" stroke-width="1.2" stroke-dasharray="2 3" opacity=".9"/><text x="${pos[0]+16}" y="${pos[1]+26}" fill="${black}" font-family="PingFang SC, Helvetica Neue, Arial, sans-serif" font-size="16" font-weight="600">${escXml(labelZh)}</text><text x="${pos[0]+16}" y="${pos[1]+47}" fill="#556274" font-family="Courier New, monospace" font-size="12">${escXml(label)}</text>`);
    });
    y+=128; defline(y); y+=34;
    parts.push(`<text x="52" y="${y}" fill="${blue}" font-family="Courier New, monospace" font-size="17" font-weight="700" letter-spacing="2">SUMMARY</text><text x="180" y="${y}" fill="${blue}" font-family="PingFang SC, sans-serif" font-size="15">${locale()==='en'?'':'简介'}</text>`);
    y+=36; summaryLines.forEach(line=>{parts.push(`<text x="52" y="${y}" fill="#4a5666" font-family="PingFang SC, sans-serif" font-size="24" font-weight="500">${escXml(line)}</text>`); y+=35;});
    y+=8; defline(y); y+=26;
    (data.chapters||[]).forEach((ch,idx)=>{
      const num=String(ch.number||idx+1).padStart(2,'0');
      const top=y; parts.push(`<rect x="52" y="${top}" width="110" height="138" rx="4" fill="#eef4fb" stroke="#d5e0ee"/><text x="73" y="${top+26}" fill="${blue}" font-family="Courier New, monospace" font-size="17" font-weight="700">CH.</text><text x="73" y="${top+105}" fill="${black}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="76" font-weight="400">${num}</text><text x="190" y="${top+18}" fill="${blue}" font-family="Courier New, monospace" font-size="18" font-weight="700">CHAPTER ${num}</text><text x="372" y="${top+18}" fill="${black}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="18" font-weight="700">—</text><text x="398" y="${top+18}" fill="${black}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="16" font-weight="700">${escXml(ch.title||'')}</text><text x="190" y="${top+42}" fill="#7b8ca2" font-family="PingFang SC, sans-serif" font-size="13">${escXml(ch.titleZh||'')}</text><text x="1010" y="${top+18}" fill="${blue}" font-family="Courier New, monospace" font-size="17">[*]</text>`);
      let lineY=top+72;
      (ch.items||[]).forEach(item=>{parts.push(`<line x1="184" y1="${lineY+19}" x2="1030" y2="${lineY+19}" stroke="${line}" stroke-width="1" stroke-dasharray="2 3" opacity=".8"/><text x="190" y="${lineY}" fill="#5b6778" font-family="Courier New, monospace" font-size="14">${escXml(item.time||'')}</text><text x="280" y="${lineY}" fill="#242933" font-family="Courier New, monospace" font-size="15.5" font-weight="700">${escXml(item.term||'')}</text><text x="700" y="${lineY}" fill="#6f7d90" font-family="PingFang SC, sans-serif" font-size="13">${escXml(item.meaning||'')}</text>`); lineY+=39;});
      y=lineY+8; defline(y); y+=24;
    });
    parts.push(`<text x="52" y="${y}" fill="${blue}" font-family="Courier New, monospace" font-size="14">SERIES</text><text x="280" y="${y}" fill="${blue}" font-family="Courier New, monospace" font-size="14">LANGUAGE</text><text x="500" y="${y}" fill="${blue}" font-family="Courier New, monospace" font-size="14">RECEIPT NO.</text><text x="783" y="${y}" fill="${blue}" font-family="Courier New, monospace" font-size="14">DATE</text>`);
    y+=28; parts.push(`<text x="52" y="${y}" fill="#2a313b" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="16">Hey Tablo</text><text x="280" y="${y}" fill="#2a313b" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="16">English</text><text x="500" y="${y}" fill="#2a313b" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="16">${escXml(data.receiptNo||'')}</text><text x="783" y="${y}" fill="#2a313b" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="16">${escXml(data.publishedDate||'')}</text>`);
    y+=28; defline(y); y+=70;
    let x=50; for(let i=0;i<140 && x<1010;i++){ const bw=(i%3===0)?3:2; const h=(i%2===0)?64:58; parts.push(`<rect x="${x}" y="${y}" width="${bw}" height="${h}" fill="#111"/>`); x+=bw+((i%4===0)?2:1); }
    y+=92; parts.push(`<text x="256" y="${y}" fill="#2b313a" font-family="Courier New, monospace" font-size="20">LONG PRESS TO SAVE THIS POSTER</text></svg>`);
    const height=y+40; return parts.join('').replace('height="2200"',`height="${height}"`).replace(`viewBox="0 0 ${width} 2200"`,`viewBox="0 0 ${width} ${height}"`);
  }
  function ensureReceiptSaveModal(){
    let modal=document.getElementById('redReceiptSaveModal');
    if(modal)return modal;
    modal=document.createElement('div');
    modal.id='redReceiptSaveModal';
    modal.className='redReceiptSaveModal';
    modal.innerHTML='<div class="redReceiptSaveBackdrop" data-receipt-close></div><div class="redReceiptSaveSheet"><button type="button" class="redReceiptSaveClose" data-receipt-close aria-label="close">×</button><div class="redReceiptSaveHint"></div><div class="redReceiptSaveImageWrap"><img alt="receipt poster" id="redReceiptSaveImage"></div></div>';
    const closeSave=e=>{if(e.target.hasAttribute('data-receipt-close')){e.preventDefault();modal.classList.remove('show');}};modal.addEventListener('pointerdown',closeSave,{passive:false});modal.addEventListener('click',closeSave);
    document.body.appendChild(modal);
    return modal;
  }
  function openReceiptSavePreview(data){
    const modal=ensureReceiptSaveModal();
    modal.querySelector('.redReceiptSaveHint').textContent=t('longPressSave');
    modal.querySelector('#redReceiptSaveImage').src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(buildReceiptPosterSvg(data));
    modal.classList.add('show');
  }

  function localizedReceipt(data){if(!data||locale()!=='en')return data;return {...data,titleZh:'',summary:window.heyEpisodeEnglish?.[data.episode]?.summary||'',tags:data.tags.map(t=>['',t[1]]),chapters:data.chapters.map(c=>({...c,titleZh:'',items:c.items.map(i=>({...i,meaning:''}))}))};}
  function renderReceipt(){
    const data=localizedReceipt(RECEIPTS[Number(state.episode)]);if(!data){showDeck(state.episode,state.mode,false,0);return}
    applyEpisodePalette(state.episode);library.hidden=true;deck.hidden=true;receipt.hidden=false;$('#redLearningPrompt').hidden=false;
    $('#redLearningHeaderTitle').textContent=`${episodeLabel(state.episode)} · ${t('receipt')}`;$('#redLearningHeaderSubtitle').textContent=data.title;$('#redLearningPrompt').textContent=t('prompt');
    const tags=data.tags.map(([zh,en])=>`<span><b class="receiptZh">${esc(zh)}</b><em>${esc(en)}</em></span>`).join('');
    const chapters=data.chapters.map(ch=>`<section class="redReceiptChapter"><div class="redReceiptChapterNo"><small>CH.</small><b>${esc(ch.number)}</b></div><div class="redReceiptChapterBody"><header><div><strong>CHAPTER ${esc(ch.number)}</strong><b>${esc(ch.title)}</b></div><p class="receiptZh">${esc(ch.titleZh)}</p></header><div class="redReceiptLines">${ch.items.map(item=>`<button type="button" data-receipt-card="${esc(item.cardId)}"><time>${esc(item.time)}</time><span class="redReceiptTerm">${esc(item.term)}</span><span class="redReceiptMeaning receiptZh">${esc(item.meaning)}</span></button>`).join('')}</div></div></section>`).join('');
    receipt.innerHTML=`<article class="redReceiptPaper"><header class="redReceiptTop"><div><span>HEY TABLO · LEARNING RECEIPT</span><b>NO. ${esc(data.number)}</b></div><i></i></header><section class="redReceiptHero"><div><strong>${episodeLabel(data.episode)}</strong><h1>${esc(data.title)}</h1><p class="receiptZh">${esc(data.titleZh)}</p></div><div class="redReceiptStamp">hey<br>tablo</div></section><div class="redReceiptDivider"></div><section class="redReceiptFacts"><div class="redReceiptDuration"><small>${esc(t('receiptDuration'))}</small><b>${esc(data.duration)}</b></div><div class="redReceiptTraits"><small>${esc(t('receiptTags'))}</small><div>${tags}</div></div></section><div class="redReceiptDivider"></div><section class="redReceiptSummary"><h2>SUMMARY <span class="receiptZh">${esc(t('receiptSummary'))}</span></h2><p class="receiptZh">${esc(data.summary)}</p></section><div class="redReceiptDivider"></div><div class="redReceiptChapters">${chapters}</div><footer class="redReceiptFooter"><div><span><small>SERIES</small><b>Hey Tablo</b></span><span><small>LANGUAGE</small><b>English</b></span><span><small>RECEIPT NO.</small><b>${esc(data.receiptNo)}</b></span><span><small>DATE</small><b>${esc(data.publishedDate)}</b></span></div><i class="redReceiptBarcode"></i><p>THANK YOU FOR LEARNING WITH HEY TABLO.<br><span class="receiptZh">${locale()==='en'?'':'感谢你和 Hey Tablo 一起学习。'}</span></p></footer></article><div class="redReceiptActions"><button type="button" data-receipt-open-cards>${esc(t('openCards'))}</button><button type="button" class="glass" data-receipt-save-image>${esc(t('saveImage'))}</button><button type="button" class="primary" data-receipt-open-quotes>${esc(t('openQuotes'))}</button></div>`;
    $('[data-receipt-open-cards]',receipt).onclick=()=>{state.view='deck';state.mode='cards';state.index=0;renderDeck()};
    $('[data-receipt-open-quotes]',receipt).onclick=()=>{state.view='deck';state.mode='quotes';state.index=0;renderDeck()};
    {const saveButton=$('[data-receipt-save-image]',receipt);let lastSave=0;const openSave=e=>{e?.preventDefault?.();e?.stopPropagation?.();const now=Date.now();if(now-lastSave<220)return;lastSave=now;openReceiptSavePreview(data);};saveButton.addEventListener('pointerdown',openSave,{passive:false});saveButton.addEventListener('click',openSave);}
    requestAnimationFrame(()=>{
      if(scroll)scroll.scrollTop=0;
      runReceiptMotion();
      setTimeout(()=>receipt.classList.add('receiptReady'),80);
    });
  }

  function customFormElements(){return{
    modal:$('#redLearningCustomModal'),form:$('#redLearningCustomForm'),id:$('#redLearningCustomId'),episode:$('#redLearningCustomEpisode'),time:$('#redLearningCustomTime'),term:$('#redLearningCustomTerm'),meaning:$('#redLearningCustomMeaningInput'),level:$('#redLearningCustomLevel'),type:$('#redLearningCustomType'),context:$('#redLearningCustomContext'),note:$('#redLearningCustomNote'),error:$('#redLearningCustomError')
  }}
  function populateCustomEpisodeSelect(){
    const select=$('#redLearningCustomEpisode');
    if(!select.options.length)select.innerHTML=DATA.episodes.map(ep=>`<option value="${Number(ep.episodeNumber)}">${episodeLabel(ep.episodeNumber)} · ${esc(titleFor(ep.episodeNumber))}</option>`).join('');
  }
  function applyCustomFormLanguage(editing=false){
    $('#redLearningCustomTitle').textContent=editing?t('editCard'):t('addCard');$('#redLearningCustomLocal').textContent=t('customLocal');
    $('#redLearningCustomEpisodeLabel').textContent=t('formEpisode');$('#redLearningCustomTimeLabel').textContent=t('formTime');$('#redLearningCustomTermLabel').textContent=t('formTerm');$('#redLearningCustomMeaningLabel').textContent=t('formMeaning');$('#redLearningCustomLevelLabel').textContent=t('formLevel');$('#redLearningCustomTypeLabel').textContent=t('formType');$('#redLearningCustomContextLabel').textContent=t('formContext');$('#redLearningCustomNoteLabel').textContent=t('formNote');$('#redLearningCustomCancel').textContent=t('formCancel');$('#redLearningCustomSave').textContent=t('formSave');
  }
  function openCustomForm(item=null){
    const fields=customFormElements();populateCustomEpisodeSelect();state.editingCustomId=item?.id||null;applyCustomFormLanguage(Boolean(item));
    fields.id.value=item?.id||'';fields.episode.value=String(item?.episode||state.episode);fields.time.value=item?.time||'';fields.term.value=item?.term||'';fields.meaning.value=item?.meaning||'';fields.level.value=item?.level||'CET-6';fields.type.value=item?.type||'PHRASE';fields.context.value=item?.context||'';fields.note.value=item?.note||'';fields.error.textContent='';
    fields.modal.hidden=false;fields.modal.setAttribute('aria-hidden','false');requestAnimationFrame(()=>{fields.modal.classList.add('show');fields.term.focus({preventScroll:true})});
  }
  function closeCustomForm(){const modal=$('#redLearningCustomModal');modal.classList.remove('show');modal.setAttribute('aria-hidden','true');setTimeout(()=>{if(!modal.classList.contains('show'))modal.hidden=true},220);state.editingCustomId=null;}
  function normalizeTime(value){const raw=String(value||'').trim();if(!raw)return'';const digits=raw.replace(/[^0-9:]/g,'');if(/^\d{1,2}:\d{2}$/.test(digits))return digits;const only=digits.replace(/:/g,'');if(only.length>=3){const sec=only.slice(-2),min=only.slice(0,-2);return`${Number(min)}:${sec}`;}return raw.slice(0,8)}
  function submitCustomForm(event){
    event.preventDefault();const f=customFormElements();const term=f.term.value.trim(),meaning=f.meaning.value.trim();if(!term||!meaning){f.error.textContent=t('formRequired');return}
    const now=Date.now();const existingIndex=customCards.findIndex(item=>item.id===f.id.value);const existing=existingIndex>=0?customCards[existingIndex]:null;
    const cardItem={id:existing?.id||`user-${now}-${Math.random().toString(36).slice(2,7)}`,episode:Number(f.episode.value)||state.episode,time:normalizeTime(f.time.value),seconds:0,term,meaning,level:f.level.value||'CET-6',type:f.type.value||'PHRASE',context:f.context.value.trim(),note:f.note.value.trim(),userCreated:true,createdAt:existing?.createdAt||now,updatedAt:now};
    if(existingIndex>=0)customCards.splice(existingIndex,1,cardItem);else customCards.push(cardItem);saveCustomCards();closeCustomForm();state.episode=cardItem.episode;state.mode='custom';state.starredOnly=false;state.index=Math.max(0,customPool(cardItem.episode).findIndex(item=>item.id===cardItem.id));storage.setItem(KEYS.episode,String(state.episode));storage.setItem(KEYS.mode,'custom');storage.setItem(KEYS.customIndex,String(state.index));renderDeck();
  }
  function editCurrentCustom(){const item=current();if(state.mode==='custom'&&item?.userCreated)openCustomForm(item)}
  function deleteCurrentCustom(){const item=current();if(state.mode!=='custom'||!item?.userCreated)return;if(!window.confirm(t('confirmDelete')))return;customCards=customCards.filter(cardItem=>cardItem.id!==item.id);cardStars.delete(item.id);saveStars();saveCustomCards();state.index=Math.max(0,Math.min(state.index,customPool(state.episode).length-1));renderDeck()}
  function render(){applyLanguage();state.view==='library'?renderLibrary():state.view==='receipt'?renderReceipt():renderDeck()}
  function applyLanguage(){
    $('#redLearningBack').setAttribute('aria-label',t('back'));$('#redLearningPrompt').textContent=t('prompt');if(!$('#redLearningCustomModal').hidden)applyCustomFormLanguage(Boolean(state.editingCustomId));
  }
  function move(delta){const items=list();if(!items.length)return;state.index=(state.index+delta+items.length)%items.length;renderDeck()}
  function flip(){if(!current())return;state.flipped=!state.flipped;card.classList.toggle('flipped',state.flipped)}
  function toggleStar(){const item=current();if(!item)return;const stars=starsForMode();stars.has(item.id)?stars.delete(item.id):stars.add(item.id);saveStars();if(state.starredOnly&&!stars.has(item.id)){if(!list().length){state.view='library';state.starredOnly=false;render();return}state.index=Math.min(state.index,list().length-1)}renderDeck()}
  function episodePrompt(){const meta=episodeMap.get(Number(state.episode));if(typeof window.openRedEpisodeModal==='function')window.openRedEpisodeModal(state.episode,meta?.title||titleFor(state.episode))}

  learning?.addEventListener('click',()=>openLearning({view:'library'}));
  gallery?.addEventListener('click',()=>{if(state.open)closeLearning()},true);
  blocast?.addEventListener('click',()=>{if(state.open)closeLearning()},true);
  let lastBackActivation=0;
  function activateLearningBack(event){
    if(event){event.preventDefault();event.stopPropagation()}
    const now=Date.now();if(now-lastBackActivation<220)return;lastBackActivation=now;
    if(state.view==='receipt'){state.receiptReturn==='library'?showLibrary():showDeck(state.episode,state.mode,false,state.index);return}
    state.view==='deck'?showLibrary():closeLearning();
  }
  $('#redLearningBack').addEventListener('pointerdown',activateLearningBack,{passive:false});
  $('#redLearningBack').addEventListener('click',activateLearningBack);
  $('#redLearningPrompt').addEventListener('click',episodePrompt);$('#redLearningEpisodePrompt').addEventListener('click',episodePrompt);$('#redLearningReceiptOpen').addEventListener('click',()=>showReceipt(state.episode,'deck'));
  $('#redLearningCardsTab').addEventListener('click',()=>showDeck(state.episode,'cards',false,Number(storage.getItem(KEYS.cardIndex)||0)));
  $('#redLearningQuotesTab').addEventListener('click',()=>showDeck(state.episode,'quotes',false,Number(storage.getItem(KEYS.quoteIndex)||0)));
  $('#redLearningCustomTab').addEventListener('click',()=>showDeck(state.episode,'custom',false,Number(storage.getItem(KEYS.customIndex)||0)));
  $('#redLearningStarredTab').addEventListener('click',()=>{if(!starsForMode().size)return;showDeck(state.episode,state.mode,true,0)});
  $('#redLearningPrev').addEventListener('click',()=>move(-1));$('#redLearningNext').addEventListener('click',()=>move(1));$('#redLearningFlip').addEventListener('click',flip);$('#redLearningFavorite').addEventListener('click',toggleStar);$('#redLearningCustomAdd').addEventListener('click',()=>openCustomForm());$('#redLearningCustomEdit').addEventListener('click',editCurrentCustom);$('#redLearningCustomDelete').addEventListener('click',deleteCurrentCustom);$('#redLearningCustomForm').addEventListener('submit',submitCustomForm);$('#redLearningCustomModal').addEventListener('click',event=>{if(event.target.closest('[data-custom-close]')){event.preventDefault();closeCustomForm()}});
  card.addEventListener('click',event=>{if(event.target.closest('[data-empty-add]')){event.stopPropagation();openCustomForm();return}if(state.suppressClick){state.suppressClick=false;return}if(event.target.closest('[data-learning-star]'))return;flip()});
  card.addEventListener('click',event=>{const star=event.target.closest('[data-learning-star]');if(!star)return;event.stopPropagation();toggleStar()});
  library.addEventListener('click',event=>{
    const receiptButton=event.target.closest('[data-learning-receipt]');if(receiptButton){event.preventDefault();event.stopPropagation();showReceipt(Number(receiptButton.dataset.learningReceipt),'library');return}
    const episodeButton=event.target.closest('[data-learning-episode]');if(episodeButton){showDeck(Number(episodeButton.dataset.learningEpisode),'cards',false,0);return}
    if(event.target.closest('[data-learning-recent]')){showDeck(Number(storage.getItem(KEYS.episode)||4),storage.getItem(KEYS.mode)==='quotes'?'quotes':storage.getItem(KEYS.mode)==='custom'?'custom':'cards',false,Number(storage.getItem(storage.getItem(KEYS.mode)==='quotes'?KEYS.quoteIndex:KEYS.cardIndex)||0));return}
    if(event.target.closest('[data-learning-starred]')){const cardItem=DATA.cards.find(item=>cardStars.has(item.id));const quoteItem=DATA.quotes.find(item=>quoteStars.has(item.id));const item=cardItem||quoteItem;if(!item)return;showDeck(item.episode,cardItem?'cards':'quotes',true,0);return}
    if(event.target.closest('[data-learning-custom]')){const item=[...customCards].sort((a,b)=>Number(b.updatedAt||b.createdAt||0)-Number(a.updatedAt||a.createdAt||0))[0];if(item){showDeck(item.episode,'custom',false,Math.max(0,customPool(item.episode).findIndex(cardItem=>cardItem.id===item.id)))}else{showDeck(state.episode,'custom',false,0)}return}
    if(event.target.closest('[data-learning-all]')){$('.redLearningSectionHead',library)?.scrollIntoView({behavior:'smooth',block:'start'})}
  });

  receipt.addEventListener('click',event=>{
    const cardLink=event.target.closest('[data-receipt-card]');if(cardLink){const pool=cardPool(state.episode);const index=pool.findIndex(item=>item.id===cardLink.dataset.receiptCard);cardLink.classList.add('isOpening');const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;setTimeout(()=>showDeck(state.episode,'cards',false,Math.max(0,index)),reduced?0:135);return}
    if(event.target.closest('[data-receipt-open-cards]')){showDeck(state.episode,'cards',false,0);return}
    if(event.target.closest('[data-receipt-open-quotes]')){showDeck(state.episode,'quotes',false,0)}
  });
  library.addEventListener('keydown',event=>{const trigger=event.target.closest('[data-learning-receipt]');if(!trigger||(event.key!=='Enter'&&event.key!==' '))return;event.preventDefault();showReceipt(Number(trigger.dataset.learningReceipt),'library')});
  card.addEventListener('pointerdown',event=>{if(event.target.closest('button'))return;if(event.button!=null&&event.button!==0)return;state.drag={id:event.pointerId,x:event.clientX,y:event.clientY};card.setPointerCapture?.(event.pointerId)});
  card.addEventListener('pointermove',event=>{if(!state.drag||state.drag.id!==event.pointerId)return;const dx=event.clientX-state.drag.x,dy=event.clientY-state.drag.y;if(Math.abs(dx)<Math.abs(dy)||Math.abs(dx)<7)return;event.preventDefault();card.style.transform=`translate3d(${dx*.72}px,0,0) rotate(${dx/95}deg)`},{passive:false});
  function endDrag(event){if(!state.drag||state.drag.id!==event.pointerId)return;const dx=event.clientX-state.drag.x;state.drag=null;card.style.transform='';if(Math.abs(dx)>42){state.suppressClick=true;move(dx<0?1:-1)}}
  card.addEventListener('pointerup',endDrag);card.addEventListener('pointercancel',event=>{if(state.drag&&state.drag.id===event.pointerId){state.drag=null;card.style.transform=''}});
  let fitResizeTimer=0;const refitVisibleCard=()=>{if(!state.open||state.view!=='deck')return;clearTimeout(fitResizeTimer);fitResizeTimer=setTimeout(fitCardLayout,90)};window.addEventListener('resize',refitVisibleCard,{passive:true});window.addEventListener('orientationchange',refitVisibleCard,{passive:true});
  window.addEventListener('heyLanguageChange',render);
  document.addEventListener('keydown',event=>{if(!state.open)return;if(event.key==='Escape'){if(state.view==='receipt'){state.receiptReturn==='library'?showLibrary():showDeck(state.episode,state.mode,false,state.index)}else if(state.view==='deck')showLibrary();else closeLearning();return}if(state.view!=='deck')return;if(event.key==='ArrowRight'){event.preventDefault();move(1)}else if(event.key==='ArrowLeft'){event.preventDefault();move(-1)}else if(event.key===' '||event.key==='Enter'){event.preventDefault();flip()}else if(event.key==='s'||event.key==='S'){event.preventDefault();toggleStar()}});

  window.HeyTabloRedLearning={open:openLearning,close:closeLearning,data:DATA,getCustomCards:()=>customCards.map(item=>({...item})),version:'4.6.4-red-custom-cards-mvp'};
})();
