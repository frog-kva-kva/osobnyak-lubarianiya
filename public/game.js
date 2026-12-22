(() => {
 const root=document.querySelector("#game-root"); if(!root)return;
 root.innerHTML=`<section id="game" data-theme="gothic-mansion">
 <div class="game-shell"><div class="game-panel">
  <section class="game-screen mansion-scene road-scene app-home-screen" id="menuScreen">
   <div class="menu-composition">
    <div class="menu-plaque">
     <div class="plaque-ornament">✦ ❦ ✦</div>
     <nav class="scene-actions" aria-label="Главное меню">
      <button id="menuNewGame" class="scene-button primary"><strong>Новая игра</strong></button>
      <button id="menuContinue" class="scene-button"><strong>Продолжить</strong></button>
      <button id="menuRoom" class="scene-button"><strong>Моя комната</strong></button>
      <button id="menuSettings" class="scene-button"><strong>Настройки</strong></button>
     </nav>
     <div class="plaque-ornament bottom">❧</div>
    </div>
   </div>
  </section>

  <section class="game-screen mansion-scene door-scene app-page" id="setupScreen" hidden>
   <div class="setup-door-layout">
    <header class="setup-door-title"><span>✦</span><h2>Новая игра</h2><span>✦</span></header>
    <div class="setup-plaque">
     <section class="setup-option">
      <h3>1. Режим игры</h3>
      <div class="choice-row"><button class="choice-button is-active" type="button" data-mode="solo" aria-pressed="true">Одиночная</button><button class="choice-button" type="button" data-mode="coop" disabled title="Кооперативный режим ещё не подключён">Кооператив</button></div>
     </section>
     <section class="setup-option">
      <h3>2. Количество игроков</h3>
      <div class="player-count-line"><strong id="countValue">13</strong><span>участников</span></div>
      <input id="playerCount" type="range" min="10" max="20" value="13">
     </section>
     <section class="setup-option">
      <h3>3. Количество карточек каждой роли</h3>
      <div class="choice-row role-presets">
       <button type="button" class="choice-button is-active" data-role-preset="all">Все роли</button>
       <button type="button" class="choice-button" data-role-preset="classic">Классика</button>
       <button type="button" class="choice-button" data-role-preset="custom">Настроить</button>
      </div>
      <div id="rolePreview" class="game-role-custom"></div>
     </section>
     <section class="setup-option">
      <h3>4. Оформление особняка</h3>
      <button class="theme-choice is-selected" id="themeGothic" type="button" aria-pressed="true">
       <span class="theme-art"></span><span class="theme-copy"><strong>Готический особняк</strong></span><span class="theme-check">✓</span>
      </button>
     </section>
     <div class="setup-actions"><button class="game-primary" id="startGame">Начать игру</button><button class="game-secondary" data-app-screen="menuScreen">Назад</button></div>
     <p class="game-error" id="setupError" role="alert"></p>
    </div>
    <div class="door-welcome">WELCOME</div>
   </div>
  </section>

  <section class="game-screen mansion-scene hall-scene app-page" id="continueScreen" hidden>
   <div class="page-shade"></div><div class="page-wrap">
    <header class="page-heading"><span class="eyebrow">Архив особняка</span><h2>Продолжить</h2></header>
    <div class="hall-gallery">
     <article class="hall-frame"><span class="frame-number">I</span><h3>Сохранённые партии</h3><p>Сохранённых партий пока нет.</p></article>
     <article class="hall-frame"><span class="frame-number">II</span><h3>Прошлые игры</h3><p>Здесь будут отображаться завершённые партии.</p></article>
    </div>
    <div class="game-actions"><button class="game-secondary" data-app-screen="menuScreen">Назад</button></div>
   </div>
  </section>

  <section class="game-screen mansion-scene bedroom-scene app-page" id="roomScreen" hidden>
   <div class="page-shade"></div><div class="page-wrap room-wrap">
    <header class="page-heading"><span class="eyebrow">Личные покои</span><h2>Моя комната</h2></header>
    <div class="room-scene-note"><span>✦</span><p>Здесь хранятся вещи, которые вы нашли во снах.</p></div>
    <section class="room-collection-wrap"><h3>То, что пришло из снов</h3><div id="roomCollection" class="room-collection"></div></section>
    <div class="game-actions"><button class="game-secondary" data-app-screen="menuScreen">Назад</button></div>
   </div>
  </section>

  <section class="game-screen mansion-scene study-scene app-page" id="settingsScreen" hidden>
   <div class="page-shade"></div><div class="page-wrap settings-wrap">
    <header class="page-heading"><span class="eyebrow">Параметры</span><h2>Настройки</h2></header>
    <div class="settings-ledger">
     <label class="setting-row"><span class="setting-symbol">♫</span><span><strong>Звуковое сопровождение</strong><small>Музыка и звуки игры</small></span><input id="soundSetting" type="checkbox" checked></label>
     <div class="setting-row"><span class="setting-symbol">✦</span><span><strong>Оформление</strong><small>Сейчас выбрано: готический особняк</small></span><span class="setting-current">Готика</span></div>
    </div>
    <div class="game-actions"><button class="game-secondary" data-app-screen="menuScreen">Назад</button></div>
   </div>
  </section>

  <section class="game-screen play-scene" id="playScreen" hidden>
   <div class="play-backdrop"></div><header class="game-topline"><span id="roundLabel"></span><span id="aliveLabel"></span></header>
   <div class="play-content"><h2 class="game-phase-title" id="phaseTitle"></h2><p class="game-story" id="phaseStory"></p><div class="game-role-reveal" id="roleReveal" hidden></div><section class="chronicle-panel" aria-label="Хроника партии"><header class="chronicle-heading"><span>✦</span><h3>Хроника</h3><span>✦</span></header><p class="chronicle-caption">Только то, что известно вашему персонажу</p><div class="chronicle-list" id="gameChronicle" aria-live="polite"></div></section><div id="actionArea"></div><div class="game-actions" id="phaseActions"></div></div>
  </section>
  <section class="game-screen end-scene" id="endScreen" hidden><div class="game-result"><span class="eyebrow">Конец истории</span><div class="end-ornament">✧ ❦ ✧</div><h2 id="endTitle"></h2><p id="endText"></p><div class="game-actions" style="justify-content:center"><button class="game-primary" id="newGame">Сыграть ещё раз</button><button class="game-secondary" id="showRoles">Посмотреть роли</button></div><div id="finalRoster" class="game-roster" hidden></div></div></section>
 </div></div></section>`;

 document.body.classList.add("game-app-ready");
 const $=s=>root.querySelector(s);
 const roleInfo={
 assassin:{name:"Убийца",team:"mafia",night:"kill",desc:"Вместе со вторым Убийцей выбирает общую цель. Убийцы знают друг друга."},
 maniac:{name:"Маньяк",team:"solo",night:"kill",desc:"Ночью выбирает игрока для устранения. Побеждает, если остаётся последним."},
 doctor:{name:"Доктор",team:"town",night:"heal",desc:"Ночью спасает одного игрока, включая себя."},
 butterfly:{name:"Бабочка",team:"town",night:"guard",desc:"Защищает выбранного игрока. Если Бабочка погибает, погибает и тот, кого она защищала."},
 host:{name:"Хозяин замка",team:"town",night:"block",desc:"Ночью запирает одного игрока в комнате: тот не может применить свою способность, но остаётся доступной целью для остальных действий."},
 detective:{name:"Сыщик",team:"town",night:"inspect",desc:"Проверяет игрока и узнаёт, относится ли тот к убийцам — Убийцам или Маньяку."},
 celebrity:{name:"Знаменитость",team:"town",night:null,desc:"Знает Фаната и не голосует против него."},
 fan:{name:"Фанат",team:"town",night:null,desc:"Знает Знаменитость и не голосует против неё."},
 loner:{name:"Одиночка",team:"solo",night:null,desc:"Побеждает индивидуально, если доживает до любой концовки."},
 crazy:{name:"Сумасшедший",team:"crazy",night:null,desc:"Побеждает, если его исключают дневным голосованием."},
 thief:{name:"Вор",team:"thief",night:"steal",desc:"Меняется ролями с выбранным игроком. Вместе с ролью переходят её способность и условие победы; роль Вора получает прежний обладатель выбранной роли."},
 citizen:{name:"Гость особняка",team:"town",night:null,desc:"Не имеет ночного действия. Помогает обитателям особняка раскрыть убийц."}
 };
 const roleOrder=["assassin","maniac","doctor","butterfly","host","detective","celebrity","fan","loner","crazy","thief","citizen"];
 const names=["Макс","Тёмный лорд","Просто парень","Лили","Агент Чой","Косуля","Принцесса лени","Лягушка","Боб","Лучший детектив","Шерлок","Ирэн","Полина","Элиас","Марта","Теодор","Ливия","Оскар","Изольда"];
 const traits=["наблюдательный","болтливый","осторожный","прямолинейный","мечтательный","недоверчивый","спокойный"];
 const dreamCatalog=[
{id:"lantern",type:"Предмет",icon:"🏮",name:"Старинный фонарь",dream:"Вам приснился старинный фонарь, мерцающий в тумане."},
{id:"key",type:"Предмет",icon:"🗝️",name:"Серебряный ключ",dream:"Вам приснился серебряный ключ на бархатной подушке."},
{id:"musicbox",type:"Предмет",icon:"🎼",name:"Музыкальная шкатулка",dream:"Вам приснилась музыкальная шкатулка с тихой мелодией."},
{id:"vase",type:"Предмет",icon:"🏺",name:"Лунная ваза",dream:"Вам приснилась фарфоровая ваза с узором-полумесяцем."},
{id:"bell",type:"Предмет",icon:"🔔",name:"Стеклянный колокольчик",dream:"Вам приснился стеклянный колокольчик."},
{id:"cat",type:"Питомец",icon:"🐈‍⬛",name:"Чёрный котёнок",dream:"Вам приснился маленький чёрный котёнок у камина."},
{id:"owl",type:"Питомец",icon:"🦉",name:"Совёнок",dream:"Вам приснился совёнок с янтарными глазами."},
{id:"moth",type:"Питомец",icon:"🦋",name:"Ночная бабочка",dream:"Вам приснилась ночная бабочка с серебристыми крыльями."},
{id:"mouse",type:"Питомец",icon:"🐁",name:"Белая мышка",dream:"Вам приснилась белая мышка из старой книги."},
{id:"fox",type:"Питомец",icon:"🦊",name:"Лисёнок",dream:"Вам приснился крошечный лисёнок под красным пледом."}
];
let pendingDreamReward=null;
let roomCollection=[];
try{roomCollection=JSON.parse(localStorage.getItem("lubarianiya-room-collection")||"[]");if(!Array.isArray(roomCollection))roomCollection=[];}catch(e){roomCollection=[];}
const saveRoomCollection=()=>{try{localStorage.setItem("lubarianiya-room-collection",JSON.stringify(roomCollection));}catch(e){}};
const renderRoomCollection=()=>{const box=$("#roomCollection");if(!box)return;box.innerHTML="";if(!roomCollection.length){const empty=document.createElement("p");empty.className="collection-empty";empty.textContent="Пока здесь ничего нет. Новые находки будут появляться после сновидений.";box.append(empty);return;}roomCollection.forEach(item=>{const card=document.createElement("div");card.className="collection-item "+(item.type==="Питомец"?"is-pet":"is-object");const icon=document.createElement("span"),name=document.createElement("strong"),type=document.createElement("small");icon.className="collection-icon";icon.textContent=item.icon;name.textContent=item.name;type.textContent=item.type;card.append(icon,name,type);box.append(card);});};
 let game=null,chosen=null,mode="classic";
 const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
 const alive=()=>game.players.filter(p=>p.alive);
 const me=()=>game.players.find(p=>p.isUser);
 const role=p=>roleInfo[p.role];
 const mafia=()=>alive().filter(p=>p.role==="assassin");
 const killers=()=>alive().filter(p=>["assassin","maniac"].includes(p.role));
 const screenIds=["menuScreen","continueScreen","roomScreen","settingsScreen","setupScreen","playScreen","endScreen"];
 const themeKey="lubarianiya-theme";
 const activeTheme=localStorage.getItem(themeKey)==="gothic-mansion"?"gothic-mansion":"gothic-mansion";
 $("#game").dataset.theme=activeTheme;
 $("#themeGothic").onclick=()=>{localStorage.setItem(themeKey,"gothic-mansion");$("#themeGothic").classList.add("is-selected");$("#themeGothic").setAttribute("aria-pressed","true");};
 const soundKey="lubarianiya-sound";
 const soundSetting=$("#soundSetting");
 if(soundSetting){soundSetting.checked=localStorage.getItem(soundKey)!=="off";soundSetting.addEventListener("change",()=>localStorage.setItem(soundKey,soundSetting.checked?"on":"off"));}
 const show=id=>{screenIds.forEach(x=>$("#"+x).hidden=x!==id);};
 root.querySelectorAll("[data-app-screen]").forEach(b=>b.addEventListener("click",()=>show(b.dataset.appScreen)));
 $("#menuNewGame").onclick=()=>show("setupScreen");$("#menuContinue").onclick=()=>show("continueScreen");$("#menuRoom").onclick=()=>{renderRoomCollection();show("roomScreen");};$("#menuSettings").onclick=()=>show("settingsScreen");
 const addChronicle=(text,kind="public")=>{if(!game)return;if(!game.chronicle)game.chronicle=[];game.chronicle.push({round:game.round,phase:game.phase,text,kind});renderChronicle();};
 const renderChronicle=()=>{const box=$("#gameChronicle");if(!box)return;box.innerHTML="";if(!game?.chronicle?.length){const empty=document.createElement("p");empty.className="chronicle-empty";empty.textContent="Пока записей нет. Здесь будут появляться события, известные вашему персонажу.";box.append(empty);return;}game.chronicle.forEach(entry=>{const row=document.createElement("article"),meta=document.createElement("small"),body=document.createElement("p");row.className="chronicle-entry"+(entry.kind==="personal"?" is-personal":"");meta.textContent=(entry.phase==="night"?"Ночь":"День")+" "+entry.round+(entry.kind==="personal"?" · личная запись":"");body.textContent=entry.text;row.append(meta,body);box.append(row);});box.scrollTop=box.scrollHeight;};
 const log=(who,msg,kind)=>{if(kind!=="system")return;let visible=false,personal=false;
 if(who==="Голоса")visible=true;
 if(who==="Ваше расследование"){visible=true;personal=true;}
 if(who==="Особняк"&&(msg.startsWith("Все гости на месте")||msg.includes("покидает игру")||msg.includes("погиб этой ночью")||msg.includes("тоже погиб")||msg==="Ночь прошла без потерь."||msg.startsWith("Ночью погибли:")))visible=true;
 if(who==="Особняк"&&(msg.startsWith("Вы обменялись карточками")||msg.startsWith("После пробуждения"))) {visible=true;personal=true;}
 if(visible)addChronicle((who==="Голоса"?"Результат голосования: ":who==="Ваше расследование"?"Ваше расследование: ":"")+msg,personal?"personal":"public");
 };
 const phase=(title,story,label)=>{$("#phaseTitle").textContent=title;$("#phaseStory").textContent=story;$("#roundLabel").textContent=label;$("#aliveLabel").textContent=alive().length+" в игре";$("#playScreen").classList.toggle("phase-night",game.phase==="night");$("#playScreen").classList.toggle("phase-day",game.phase==="day");$("#actionArea").innerHTML="";$("#phaseActions").innerHTML="";renderChronicle();};
 const actionButton=(text,fn)=>{const b=document.createElement("button");b.className="game-primary";b.textContent=text;b.onclick=fn;$("#phaseActions").append(b);};
 const cards=(list)=>{const wrap=document.createElement("div");wrap.className="game-roster "+(game?.phase==="night"?"door-roster":"portrait-roster");list.forEach((p,i)=>{const b=document.createElement("button"),no=document.createElement("span"),nm=document.createElement("strong"),meta=document.createElement("span"),portrait=document.createElement("span");b.className="game-person"+(!p.alive?" dead":"");portrait.className="portrait-art";portrait.textContent=p.name.trim().slice(0,1).toUpperCase();b.disabled=!p.alive;no.className="person-number";no.textContent="№"+String(i+1).padStart(2,"0");nm.textContent=p.name+(p.isUser?" · вы":"");meta.textContent=p.isUser?"Вы":traits[p.trait];b.append(portrait,no,nm,meta);b.onclick=()=>{chosen=p.id;wrap.querySelectorAll("button").forEach(x=>x.classList.toggle("selected",x===b));};wrap.append(b);});return wrap;};
 let rolePreset="all";
 const roleCounts={assassin:2,maniac:1,doctor:1,butterfly:1,host:1,detective:1,celebrity:1,fan:1,loner:1,crazy:1,thief:1};
 const rolePresets={
  all:{assassin:2,maniac:1,doctor:1,butterfly:1,host:1,detective:1,celebrity:1,fan:1,loner:1,crazy:1,thief:1},
  classic:{assassin:2,maniac:0,doctor:1,butterfly:0,host:0,detective:1,celebrity:0,fan:0,loner:0,crazy:0,thief:0},
  custom:{...roleCounts}
 };
 const configuredRoleTotal=()=>Object.values(roleCounts).reduce((sum,n)=>sum+n,0);
 const renderRolePreview=()=>{const box=$("#rolePreview");box.innerHTML="";
  roleOrder.filter(id=>id!=="citizen").forEach(id=>{const row=document.createElement("div");row.className="role-count-row";const name=document.createElement("strong");name.textContent=roleInfo[id].name;const controls=document.createElement("div");controls.className="role-stepper";const minus=document.createElement("button");minus.type="button";minus.className="role-stepper-button";minus.textContent="−";minus.setAttribute("aria-label","Уменьшить количество: "+roleInfo[id].name);const value=document.createElement("output");value.className="role-stepper-value";value.textContent=String(roleCounts[id]||0);value.setAttribute("aria-label","Карточек: "+roleInfo[id].name);const plus=document.createElement("button");plus.type="button";plus.className="role-stepper-button";plus.textContent="+";plus.setAttribute("aria-label","Увеличить количество: "+roleInfo[id].name);const change=delta=>{roleCounts[id]=Math.max(0,Math.min(20,(roleCounts[id]||0)+delta));value.textContent=String(roleCounts[id]);rolePreset="custom";document.querySelectorAll("[data-role-preset]").forEach(b=>{const active=b.dataset.rolePreset==="custom";b.classList.toggle("is-active",active);b.setAttribute("aria-pressed",String(active));});updateCitizenCount();};minus.addEventListener("click",()=>change(-1));plus.addEventListener("click",()=>change(1));controls.append(minus,value,plus);row.append(name,controls);box.append(row);});
  const citizenRow=document.createElement("div");citizenRow.className="role-count-row citizen-count-row";const citizenName=document.createElement("strong");citizenName.textContent="Обычные гости";const citizenValue=document.createElement("output");citizenValue.id="citizenCount";citizenValue.textContent=String(Math.max(0,+$("#playerCount").value-configuredRoleTotal()));citizenRow.append(citizenName,citizenValue);box.append(citizenRow);
  const total=document.createElement("p");total.className="role-count-total";total.id="roleCountTotal";box.append(total);updateCitizenCount();
 };
 const updateCitizenCount=()=>{const n=+$("#playerCount").value,used=configuredRoleTotal(),citizens=Math.max(0,n-used),out=$("#citizenCount"),total=$("#roleCountTotal");if(out)out.textContent=String(citizens);if(total){total.textContent="Задано ролей: "+used+" из "+n+" игроков";total.classList.toggle("is-over",used>n);}};
 const setRolePreset=preset=>{rolePreset=preset;Object.keys(roleCounts).forEach(id=>roleCounts[id]=rolePresets[preset][id]||0);document.querySelectorAll("[data-role-preset]").forEach(b=>{const active=b.dataset.rolePreset===preset;b.classList.toggle("is-active",active);b.setAttribute("aria-pressed",String(active));});renderRolePreview();};
 root.querySelectorAll("[data-role-preset]").forEach(b=>b.addEventListener("click",()=>setRolePreset(b.dataset.rolePreset)));
 setRolePreset("all");
 const roleDeck=n=>{const deck=[];roleOrder.filter(id=>id!=="citizen").forEach(id=>{for(let i=0;i<(roleCounts[id]||0);i++)deck.push(id);});for(let i=deck.length;i<n;i++)deck.push("citizen");return shuffle(deck);};
 const roleSummary=id=>roleInfo[id].name+". "+roleInfo[id].desc;
 $("#playerCount").addEventListener("input",()=>{$("#countValue").textContent=$("#playerCount").value;updateCitizenCount();});
 $("#startGame").onclick=()=>{const n=+$("#playerCount").value,used=configuredRoleTotal();if(used>n){$("#setupError").textContent="Сумма выбранных ролей ("+used+") превышает количество игроков ("+n+"). Уменьшите число карточек.";return;}if((roleCounts.assassin||0)<1){$("#setupError").textContent="Для начала партии нужна хотя бы одна карточка роли «Убийца».";return;}const deck=roleDeck(n),guestNames=shuffle(names);const playerName="Хозяйка";game={round:1,phase:"day",chronicle:[],players:deck.map((r,i)=>({id:i,name:i===0?playerName:guestNames[i-1],role:r,alive:true,isUser:i===0,trait:Math.floor(Math.random()*traits.length),suspicion:0,vote:null,knownKiller:false,knownKillerIds:[]})),lastNight:"",lastVotes:[],protected:null,protectedBy:null,celebrity:null,fan:null,lonerWins:false,crazyWon:false};game.celebrity=game.players.find(p=>p.role==="celebrity")?.id??null;game.fan=game.players.find(p=>p.role==="fan")?.id??null;$("#setupError").textContent="";$("#roleReveal").hidden=false;$("#roleReveal").textContent="Ваша роль: "+roleSummary(me().role)+(me().role==="celebrity"?" Вы знаете Фаната: "+(game.players.find(p=>p.role==="fan")?.name||"его пока нет")+".":me().role==="fan"?" Вы знаете Знаменитость: "+(game.players.find(p=>p.role==="celebrity")?.name||"её пока нет")+".":"");show("playScreen");day(true);};
 const isKiller=p=>["assassin","maniac"].includes(p.role);
 const voteTarget=(p)=>{const others=alive().filter(x=>x.id!==p.id&&!(p.role==="assassin"&&x.role==="assassin")&&!(p.role==="celebrity"&&x.role==="fan")&&!(p.role==="fan"&&x.role==="celebrity"));if(p.role==="crazy")return p.id;if(p.role==="assassin"){const partner=mafia().find(x=>x.id!==p.id);if(partner)return partner.vote;}if(p.role==="detective"&&p.knownKillerIds?.length){const k=others.find(x=>p.knownKillerIds.includes(x.id));if(k)return k.id;}const ranked=others.sort((a,b)=>(b.suspicion+Math.random()*2)-(a.suspicion+Math.random()*2));return ranked[0]?.id??null;};
 const checkEnd=()=>{if(game.crazyWon)return"crazy";const aliveNow=alive(),solo=aliveNow.find(p=>p.role==="loner");if(!aliveNow.some(p=>p.role==="assassin")&&!aliveNow.some(p=>p.role==="maniac"))return"town";if(aliveNow.some(p=>p.role==="maniac")&&aliveNow.length===1)return"maniac";if(aliveNow.some(p=>p.role==="assassin")&&aliveNow.length===mafia().length)return"mafia";if(aliveNow.length===1&&aliveNow[0].role==="loner")return"loner";if(aliveNow.length===2&&aliveNow.some(p=>p.role==="loner"))return"other";if(solo&&aliveNow.length<=2)return"other";if(mafia().length&&aliveNow.every(p=>p.role==="assassin"))return"mafia";return null;};
 function day(first=false){chosen=null;game.phase="day";show("playScreen");phase("День "+game.round,first?"Гости занимают места за длинным столом. Это первое знакомство — вчерашних голосований ещё не было.":"За окнами сереет утро. Гости собираются обсудить прошедшую ночь.","День "+game.round);addChronicle(first?"Вы прибыли в особняк вместе с остальными гостями. Началось знакомство.":"Наступил новый день. Вы можете обсудить известные вам события и сделать выводы.");if(me().alive){const voteLabel=document.createElement("p");voteLabel.className="game-hint";voteLabel.textContent=first?"Сегодня голосования нет.":"За кого вы голосуете? Можно воздержаться.";$("#actionArea").append(voteLabel);if(first)actionButton("Перейти к первой ночи",night);else{$("#actionArea").append(cards(alive().filter(p=>!p.isUser)));actionButton("Воздержаться",()=>{chosen=null;vote(true);});actionButton("Подтвердить голос",()=>vote(false));}}else{addChronicle("Вы выбыли и теперь можете только наблюдать за ходом партии.","personal");actionButton("Продолжить наблюдение",()=>vote(true));}renderChronicle();} function vote(abstain=false){if(me().alive&&!abstain&&chosen===null){log("Особняк","Сначала выберите игрока или воздержитесь от голосования.","system");return;}const voters=alive();for(const p of voters){p.vote=null;}for(const p of voters){if(p.isUser)p.vote=abstain?null:chosen;else if(p.role==="assassin"){const partner=mafia().find(x=>x.id!==p.id);p.vote=partner?.vote??voteTarget(p);}else p.vote=voteTarget(p);}const counts={};voters.forEach(p=>{if(p.vote!==null)counts[p.vote]=(counts[p.vote]||0)+1;});const entries=Object.entries(counts).sort((a,b)=>b[1]-a[1]);entries.forEach(([id,c])=>{const p=game.players.find(x=>x.id===+id);log("Голоса",p.name+" — "+c,"system");});if(entries.length){const max=entries[0][1],top=entries.filter(x=>x[1]===max);if(top.length===1){const out=game.players.find(p=>p.id===+top[0][0]);out.alive=false;log("Особняк",out.name+" покидает игру. Его роль: "+role(out).name+".","system");if(out.role==="crazy"){game.crazyWon=true;finish("crazy");return;}if(out.role==="butterfly"&&game.protected!==null&&game.protectedBy===out.id){const linked=game.players.find(p=>p.id===game.protected);if(linked?.alive){linked.alive=false;log("Особняк",linked.name+" тоже погибает: Бабочка, защищавшая его, выбыла.","system");}game.protected=null;game.protectedBy=null;}}else log("Особняк","Голоса разделились. Сегодня никто не покидает игру.","system");}else log("Особняк","Все воздержались. Никто не покидает игру.","system");const result=checkEnd();if(result){finish(result);return;}actionButton("Наступает ночь",night);}
 function night(){chosen=null;game.phase="night";show("playScreen");phase("Ночь "+game.round,"Особняк погружается во тьму. У каждого своя роль и свой выбор.","Ночь "+game.round);addChronicle("Наступила ночь. Вы можете действовать согласно своей роли или дождаться утра.");const player=me(),action=role(player).night;if(!player.alive||!action){const note=document.createElement("div");note.className="dream-note";const caption=document.createElement("small");caption.textContent="Записка на подушке";const dream=document.createElement("p");if(player.alive){const available=dreamCatalog.filter(x=>!roomCollection.some(y=>y.id===x.id));pendingDreamReward=available.length?available[Math.floor(Math.random()*available.length)]:null;dream.textContent=pendingDreamReward?pendingDreamReward.dream:"Вам приснился знакомый уголок особняка. В комнате всё осталось по-прежнему.";}else{pendingDreamReward=null;dream.textContent="Вы наблюдаете за действиями оставшихся гостей.";}note.append(caption,dream);$("#actionArea").append(note);actionButton("Дождаться рассвета",resolveNight);return;}const prompts={kill:"Выберите цель для ночного нападения:",heal:"Кого вы хотите вылечить? Можно выбрать себя.",guard:"Кого вы хотите защитить этой ночью?",inspect:"Кого вы хотите проверить?",steal:"У кого вы хотите забрать роль? Карточка Вора перейдёт к выбранному игроку.",block:"Кого запереть в комнате на эту ночь? Его собственная способность не сработает, но действия против него останутся возможны."};const targets=alive().filter(p=>p.id!==player.id||action==="heal");const prompt=document.createElement("p");prompt.className="game-muted";prompt.textContent=prompts[action];$("#actionArea").append(prompt,cards(targets));actionButton("Подтвердить действие",resolveNight);}
 function resolveNight(){const player=me(),myAction=player.alive?role(player).night:null;if(player.alive&&myAction&&chosen===null){log("Особняк","Сначала выберите цель.","system");return;}let killTargets=[],healed=null,guarded=null,inspected=null,stolen=null;
 const npcs=alive().filter(p=>!p.isUser);const npcActionSnapshot=npcs.map(p=>({id:p.id,action:role(p).night,role:p.role}));const randomTarget=(list,exclude=[])=>{const opts=list.filter(p=>!exclude.includes(p.id));return opts[Math.floor(Math.random()*opts.length)]||null;};const hostBlockPlans=[];if(player.alive&&myAction==="block")hostBlockPlans.push({actorId:player.id,targetId:chosen});for(const actor of npcActionSnapshot){if(actor.action==="block"){const target=randomTarget(alive().filter(p=>p.id!==actor.id));if(target)hostBlockPlans.push({actorId:actor.id,targetId:target.id});}}const proposedBlocked=new Set(hostBlockPlans.map(x=>x.targetId));const activeHostBlocks=hostBlockPlans.filter(x=>!proposedBlocked.has(x.actorId));const blockedIds=new Set(activeHostBlocks.map(x=>x.targetId));activeHostBlocks.forEach(x=>{const actor=game.players.find(p=>p.id===x.actorId),target=game.players.find(p=>p.id===x.targetId);if(actor&&target)log("Хозяин замка",actor.name+" запирает "+target.name+" в комнате. Его ночное действие будет отменено, но он остаётся уязвим для других действий.","system");});
 const mafiaTarget=()=>{if(myAction==="kill"&&player.role==="assassin")return game.players.find(p=>p.id===chosen);return randomTarget(alive().filter(p=>p.role!=="assassin"&&!p.isUser));};
 if(player.alive&&myAction!=="block"&&!blockedIds.has(player.id)&&myAction==="kill"){if(player.role==="assassin")killTargets.push(game.players.find(p=>p.id===chosen));else killTargets.push(game.players.find(p=>p.id===chosen));}
 if(player.alive&&!blockedIds.has(player.id)&&myAction==="heal")healed=game.players.find(p=>p.id===chosen);
 if(player.alive&&!blockedIds.has(player.id)&&myAction==="guard"){guarded=game.players.find(p=>p.id===chosen);game.protectedBy=player.id;}
 if(player.alive&&!blockedIds.has(player.id)&&myAction==="inspect")inspected=game.players.find(p=>p.id===chosen);
 if(player.alive&&!blockedIds.has(player.id)&&myAction==="steal")stolen=game.players.find(p=>p.id===chosen);
 const nightActors=npcActionSnapshot;const npcMafia=nightActors.find(x=>x.role==="assassin");if(npcMafia&&!blockedIds.has(npcMafia.id)&&player.role!=="assassin"){const target=randomTarget(alive().filter(x=>x.role!=="assassin"&&x.id!==npcMafia.id));if(target)killTargets.push(target);}for(const actor of nightActors){const p=game.players.find(x=>x.id===actor.id);if(!p?.alive||blockedIds.has(actor.id)||actor.role==="assassin"||actor.action==="block")continue;const a=actor.action;if(a==="kill"){const target=randomTarget(alive().filter(x=>x.id!==p.id));if(target)killTargets.push(target);}else if(a==="heal"){const target=randomTarget(alive(),[]);if(target)healed=target;}else if(a==="guard"){const target=randomTarget(alive().filter(x=>x.id!==p.id));if(target){guarded=target;game.protectedBy=p.id;}}else if(a==="inspect"){const target=randomTarget(alive().filter(x=>x.id!==p.id));if(target&&isKiller(target)){p.knownKiller=true;p.knownKillerIds.push(target.id);}}else if(a==="steal"){const target=randomTarget(alive().filter(x=>x.id!==p.id));if(target){const old=p.role;p.role=target.role;target.role=old;log("Особняк","Ночью две карточки незаметно поменялись владельцами.","system");}}}
 if(inspected){const bad=isKiller(inspected);if(bad){player.knownKiller=true;player.knownKillerIds.push(inspected.id);}log("Ваше расследование","Проверка: "+inspected.name+" "+(bad?"относится к убийцам.":"не относится к убийцам."),"system");}
 if(stolen){const old=player.role;player.role=stolen.role;stolen.role=old;$("#roleReveal").textContent="После обмена ваша новая роль: "+roleSummary(player.role);log("Особняк","Вы обменялись карточками с "+stolen.name+". Теперь у вас роль «"+role(player).name+"».","system");}
 game.protected=guarded?.id??null;const deaths=[];for(const target of killTargets){if(!target||!target.alive||target.id===healed?.id||target.id===guarded?.id)continue;if(!deaths.some(x=>x.id===target.id))deaths.push(target);}deaths.forEach(p=>{p.alive=false;log("Особняк",p.name+" погиб этой ночью. Его роль: "+role(p).name+".","system");});const fallenButterfly=deaths.find(p=>p.role==="butterfly"&&p.id===game.protectedBy);if(fallenButterfly&&guarded?.alive){guarded.alive=false;log("Особняк",guarded.name+" тоже погиб: его защитница-Бабочка выбыла.","system");game.protected=null;game.protectedBy=null;}
 if(!deaths.length)game.lastNight="Ночь прошла без потерь.";else game.lastNight="Ночью погибли: "+deaths.map(p=>p.name).join(", ")+".";
 if(pendingDreamReward){roomCollection.push(pendingDreamReward);saveRoomCollection();addChronicle("После пробуждения в комнате появилась новая находка: «"+pendingDreamReward.name+"».","personal");pendingDreamReward=null;}if(game.lastNight){addChronicle(game.lastNight);game.lastNight="";}const result=checkEnd();if(result){finish(result);return;}game.round++;day(false);}
 function finish(winner){const loner=game.players.find(p=>p.role==="loner"&&p.alive);show("endScreen");const titles={town:"Победа обитателей особняка",mafia:"Победа убийц",maniac:"Победа Маньяка",crazy:"Победа Сумасшедшего",loner:"Победа Одиночки",other:"Партия завершена"};$("#endTitle").textContent=titles[winner]||"Партия завершена";$("#endText").textContent=(loner&&winner!=="loner"?"Одиночка тоже получает индивидуальную победу, потому что дожил до конца. ":"")+({town:"Убийцы и Маньяк больше не представляют угрозы особняку.",mafia:"Убийцы взяли верх над обитателями особняка.",maniac:"Маньяк остался последним игроком.",crazy:"Сумасшедшего исключили голосованием.",loner:"Одиночка дожил до завершения партии и победил один.",other:"Наступила одна из особых концовок."}[winner]||"");const wrap=$("#finalRoster");wrap.innerHTML="";game.players.forEach(p=>{const d=document.createElement("div"),s=document.createElement("strong"),m=document.createElement("span");d.className="game-person"+(!p.alive?" dead":"");s.textContent=p.name+(p.isUser?" · вы":"");m.textContent=role(p).name+(p.alive?" · в игре":" · выбыл");d.append(s,m);wrap.append(d);});}
 $("#newGame").onclick=()=>{game=null;show("setupScreen");};$("#showRoles").onclick=()=>{$("#finalRoster").hidden=!$("#finalRoster").hidden;};
 show("setupScreen");
})();