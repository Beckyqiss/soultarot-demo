// ---------------- Tarot DB (8 cards demo) ----------------
    const CARDS = [
      { id:"star", name:"星星", arcana:"大阿爾克那", keywords:["希望","修復","靈感","信任"],
        upright:"你正在從混亂中回到更清澈的自己。療癒不是瞬間翻盤，而是逐步把光放回生活裡。",
        reversed:"你可能把標準拉得太高，或過度懷疑自己的感受。先讓自己『可被照顧』，再談進步。",
        actions:{
          self:"寫下 3 件你已經做得不錯的事（再小都算），把自我價值從『結果』移回『過程』。",
          love:"用一句不帶指責的方式表達需求：『我希望我們能在___時給彼此___。』",
          career:"把目標拆成 1 週可交付的最小版本，先做出雛形再優化。",
          sleep:"睡前 15 分鐘做『關燈儀式』：螢幕下線＋溫水＋慢呼吸 10 次。"
        },
        prompts:{
          q:[
            "我現在最需要被修復的是哪一塊？",
            "如果把期待降 10%，我會更願意開始什麼？",
            "今天我願意相信自己的哪一個感受？"
          ],
          practice:"寫 3 句「我願意」：\n1) 我願意接受___。\n2) 我願意放下___。\n3) 我願意先做___（10 分鐘版本）。"
        },
        svg: sigilStar()
      },
      { id:"moon", name:"月亮", arcana:"大阿爾克那", keywords:["潛意識","焦慮","迷霧","直覺"],
        upright:"情緒像潮汐一樣起伏，並不代表你做錯。現在更適合『看清』而不是『衝刺』。",
        reversed:"你開始能辨識：哪些是事實、哪些是腦內劇場。把不確定轉成可驗證的訊號。",
        actions:{
          self:"替焦慮命名：我是在擔心『被否定 / 失控 / 失去』哪一種？命名會讓它縮小。",
          love:"把猜測改成提問：『你剛剛那句話的意思是…？我想確認我沒誤解。』",
          career:"把模糊問題列成清單：我缺的資訊是什麼？我能向誰確認？",
          sleep:"睡前做 3-3-3：寫 3 件擔心、3 件可做、3 件放下（明天再處理）。"
        },
        prompts:{
          q:[
            "我把哪個可能性當成了事實？",
            "我真正害怕的是什麼？（被否定/失控/失去）",
            "我需要什麼證據，才會安心一點？"
          ],
          practice:"做一個 60 秒「辨識迷霧」：\n把你腦中最吵的念頭寫下來，然後在旁邊標註：\nA. 事實　B. 推測　C. 恐懼。\n只處理 A。"
        },
        svg: sigilMoon()
      },
      { id:"sun", name:"太陽", arcana:"大阿爾克那", keywords:["明朗","自信","行動","成長"],
        upright:"能量走向外放與清晰。你不需要完美才值得被看見：現在就可以開始。",
        reversed:"你可能被『必須做得很好』綁住了。先允許自己做出 70 分版本，剩下靠迭代。",
        actions:{
          self:"做一件能立刻帶來成就感的小事（10 分鐘內完成）。",
          love:"安排一個輕量但高品質的相處：散步或喝杯飲料，重點是『在場』。",
          career:"把要做的事公開化（對同事/朋友說），讓承諾變成推進力。",
          sleep:"白天補光：上午外出曬 10 分鐘自然光，幫助晚上的睡眠節律。"
        },
        prompts:{
          q:[
            "如果我允許自己 70 分，我會先做什麼？",
            "我想被看見的是哪一個努力？",
            "我可以用哪個小成果換回自信？"
          ],
          practice:"做一個「10 分鐘交付」：\n選一件事，先交付最小版本（草稿/清單/雛形），不做潤飾。完成後再決定要不要加碼。"
        },
        svg: sigilSun()
      },
      { id:"temperance", name:"節制", arcana:"大阿爾克那", keywords:["平衡","整合","節奏","修復"],
        upright:"你正在學會『不硬撐』的成熟：把生活調成可持續的節奏，才是長期勝利。",
        reversed:"你可能在過度補償（一下太努力一下放掉）。先把節奏拉回中間值。",
        actions:{
          self:"選一個習慣只做 60%：不追求滿分，但每天都做得到。",
          love:"把界線說成選擇：『我需要___，這樣我才能更好地跟你相處。』",
          career:"設定工作收斂線：今天只交付 1 個可見成果（不要同時開 5 條戰線）。",
          sleep:"晚餐後避免刺激性內容（情緒影片/爭議話題），改成溫和輸入。"
        },
        prompts:{
          q:[
            "我最近在哪裡用力過度？在哪裡放得太鬆？",
            "我最理想的節奏長什麼樣？",
            "我需要『減少』哪件事，才能更穩？"
          ],
          practice:"做一個「中間值」：\n把你今天的待辦拆成：\nMust（必做）1 件、Nice（可做）2 件、No（不做）1 件。"
        },
        svg: sigilTemperance()
      },
      { id:"tower", name:"高塔", arcana:"大阿爾克那", keywords:["突變","覺醒","真相","重建"],
        upright:"你正在被推著看見真相：舊結構可能不再適合你。痛感其實是『更新通知』。",
        reversed:"你已經感受到問題，但仍想用舊方法撐著。提早調整，會比被迫崩塌更溫柔。",
        actions:{
          self:"寫下：我一直在硬撐的是什麼？如果放下 10%，會發生什麼好事？",
          love:"把雷點變成需求：『我會在___時不安，我需要你用___方式回應。』",
          career:"列出『必須砍掉』的一件事：少做一件，效率可能翻倍。",
          sleep:"給自己『降載』：今晚先不追求早睡，只追求放鬆，把神經系統拉回來。"
        },
        prompts:{
          q:[
            "我正在維持的『舊結構』是什麼？",
            "如果不再硬撐，我最怕失去的是？",
            "重建的第一塊磚可以是什麼？"
          ],
          practice:"做一個「10% 放下」：\n把你今天最消耗的一件事，縮小 10%（少回一封訊息、少多做一個細節）。"
        },
        svg: sigilTower()
      },
      { id:"lovers", name:"戀人", arcana:"大阿爾克那", keywords:["選擇","連結","價值觀","承諾"],
        upright:"核心在於『一致性』：你選的不是人或路，而是你想成為的自己。",
        reversed:"你可能在迎合，或在矛盾中搖擺。先回到你的價值觀，再談關係或決策。",
        actions:{
          self:"寫下 3 個你不願意再委屈自己的原則。",
          love:"把期待說清楚：頻率、界線、以及你需要的安全感訊號。",
          career:"用價值觀篩選選項：哪個選擇更符合你長期想要的生活？",
          sleep:"建立固定的睡前『關係收尾』：一句感謝、一句放下。"
        },
        prompts:{
          q:[
            "我真正重視的 3 個價值是什麼？",
            "我在哪裡為了被喜歡而委屈？",
            "如果我更忠於自己，我會怎麼選？"
          ],
          practice:"做一個「價值觀篩選」：\n把你正在猶豫的選項寫下來，每個選項用 1~5 分評估：\nA. 是否符合價值觀　B. 是否可持續　C. 是否讓我更安心。"
        },
        svg: sigilLovers()
      },
      { id:"hermit", name:"隱者", arcana:"大阿爾克那", keywords:["內在","沉澱","洞察","界線"],
        upright:"你需要的是安靜，而不是更多意見。讓心靜下來，你會知道答案。",
        reversed:"你可能把自己隔離太久。適度求助，是成熟的策略而不是脆弱。",
        actions:{
          self:"給自己 20 分鐘無輸入時間：不滑手機，只讓腦袋回到自己的頻道。",
          love:"用溫柔但明確的方式說：『我需要一些時間整理，但我沒有離開你。』",
          career:"先做資訊盤點：我已知什麼？未知什麼？再決定下一步。",
          sleep:"睡前做『身體掃描』：從頭到腳慢慢放鬆肌肉。"
        },
        prompts:{
          q:[
            "我最需要被聽見的是什麼？",
            "我現在需要的是獨處，還是連結？",
            "我可以向誰求助而不覺得負擔？"
          ],
          practice:"做一個「20 分鐘靜默」：\n計時 20 分鐘，不滑手機。\n只做：喝水、伸展、寫下一句此刻最真實的感受。"
        },
        svg: sigilHermit()
      },
      { id:"strength", name:"力量", arcana:"大阿爾克那", keywords:["溫柔的力量","自我掌控","勇氣","穩定"],
        upright:"你不需要更硬，你需要更穩。真正的力量是把情緒抱住，而不是壓住。",
        reversed:"你可能太用力了（或太否定自己）。先恢復信任感：你其實一直在撐。",
        actions:{
          self:"對自己說一句像對朋友的話：『你已經很努力了，我們一步一步來。』",
          love:"當你快要爆炸時先暫停：『我想好好說，但我需要 10 分鐘。』",
          career:"把恐懼拆解：我怕的是失敗、被評價、還是不確定？拆解後才能對症下藥。",
          sleep:"把呼吸拉長：吸 4、吐 6，做 8 回合。"
        },
        prompts:{
          q:[
            "我現在最想用力控制的是什麼？",
            "如果用溫柔方式面對，我會怎麼做？",
            "我可以先照顧哪個身體訊號？"
          ],
          practice:"做一個「呼吸拉長」：\n吸 4、吐 6，做 8 回合。\n每次吐氣時默念：『我允許自己慢下來。』"
        },
        svg: sigilStrength()
      }
    ];

    // ---------------- DOM ----------------
    const elTheme = document.getElementById("theme");
    const elSfx = document.getElementById("sfx");
    const elMembership = document.getElementById("membership");
    const elQuestion = document.getElementById("question");
    const btnShuffle = document.getElementById("btnShuffle");
    const btnDraw = document.getElementById("btnDraw");
    const btnReset = document.getElementById("btnReset");
    const btnHistory = document.getElementById("btnHistory");
    const stack = document.getElementById("stack");
    const slots = document.getElementById("slots");
    const summary = document.getElementById("summary");
    const nextAction = document.getElementById("nextAction");
    const log = document.getElementById("log");
    const toast = document.getElementById("toast");
    const statusText = document.getElementById("statusText");
    const progressBar = document.getElementById("progressBar");
    const progressText = document.getElementById("progressText");
    const deckArt = document.getElementById("deckArt");

    // Drawer DOM
    // History Modal DOM
    const historyOverlay = document.getElementById("historyOverlay");
    const historyModal = document.getElementById("historyModal");
    const btnCloseHistory = document.getElementById("btnCloseHistory");
    const historyList = document.getElementById("historyList");
    const btnClearHistory = document.getElementById("btnClearHistory");
    const btnExport = document.getElementById("btnExport");
    let historyFilter = "all";

    const overlay = document.getElementById("overlay");
    const drawer = document.getElementById("drawer");
    const btnCloseDrawer = document.getElementById("btnCloseDrawer");
    const btnDrawerClose2 = document.getElementById("btnDrawerClose2");
    const btnDrawerFlip = document.getElementById("btnDrawerFlip");
    const btnDrawerCopy = document.getElementById("btnDrawerCopy");
    const drawerStrong = document.getElementById("drawerStrong");
    const drawerSmall = document.getElementById("drawerSmall");
    const drawerState = document.getElementById("drawerState");
    const drawerTags = document.getElementById("drawerTags");
    const drawerMeaning = document.getElementById("drawerMeaning");
    const drawerQuestions = document.getElementById("drawerQuestions");
    const drawerPractice = document.getElementById("drawerPractice");
    const drawerAction = document.getElementById("drawerAction");

    // Put a default sigil in deck
    deckArt.innerHTML = sigilDeckBack();

    // ---------------- State ----------------
    const POS = ["過去","現在","建議"];
    let state = {
      membership: loadMembership(),
      shuffled: false,
      drawn: [], // length=3: {card..., orientation, flipped, slotIndex}
      seed: Date.now(),
      draggingSlot: null,
      drawerOpenForSlot: null // 0/1/2 (ordered position), not original index
    };

    // ---------------- Helpers ----------------
    const LS_MEMBERSHIP = "soultarot_membership";
    const LS_SESSIONS = "soultarot_sessions";

    function loadMembership(){
      try{ return localStorage.getItem(LS_MEMBERSHIP) || "free"; }catch(e){ return "free"; }
    }
    function saveMembership(v){
      state.membership = v;
      try{ localStorage.setItem(LS_MEMBERSHIP, v); }catch(e){}
      updateMembershipUI();
    }

    function loadSessions(){
      try{
        const raw = localStorage.getItem(LS_SESSIONS);
        const arr = raw ? JSON.parse(raw) : [];
        return Array.isArray(arr) ? arr : [];
      }catch(e){ return []; }
    }
    function saveSessions(arr){
      try{ localStorage.setItem(LS_SESSIONS, JSON.stringify(arr)); }catch(e){}
    }

    function setProgress(p){
      const v = Math.max(0, Math.min(100, p));
      progressBar.style.width = v + "%";
      progressText.textContent = v + "%";
    }
    let toastTimer=null;
    function showToast(text){
      toast.textContent=text;
      toast.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer=setTimeout(()=>toast.classList.remove("show"), 2200);
    }
    function sparkle(x,y, count=4){
      for(let i=0;i<count;i++){
        const s=document.createElement("div");
        s.className="spark";
        const dx=(Math.random()*18-9);
        const dy=(Math.random()*10-5);
        s.style.left=(x + dx) + "px";
        s.style.top=(y + dy) + "px";
        s.style.transform=`translateY(0) scale(${0.8+Math.random()*0.6})`;
        document.body.appendChild(s);
        setTimeout(()=>s.remove(), 1100);
      }
    }
    function rand(){
      state.seed = (state.seed * 9301 + 49297) % 233280;
      return state.seed / 233280;
    }

    // ---------------- Audio (WebAudio) ----------------
    let audioCtx = null;
    function ensureAudio(){
      if(elSfx.value === "off") return null;
      if(!audioCtx){
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if(audioCtx.state === "suspended") audioCtx.resume();
      return audioCtx;
    }
    function beep({type="sine", freq=440, dur=0.08, gain=0.05, detune=0}={}){
      const ctx = ensureAudio();
      if(!ctx) return;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = type;
      o.frequency.value = freq;
      o.detune.value = detune;
      g.gain.value = gain;
      o.connect(g); g.connect(ctx.destination);
      o.start();
      o.stop(ctx.currentTime + dur);
      g.gain.setValueAtTime(gain, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    }
    function sfxShuffle(){
      for(let i=0;i<6;i++){
        beep({type:"triangle", freq: 220 + i*40, dur: 0.06, gain:0.03, detune: (Math.random()*40-20)});
      }
    }
    function sfxDraw(){
      beep({type:"sine", freq: 392, dur:0.07, gain:0.05});
      setTimeout(()=>beep({type:"sine", freq: 523.25, dur:0.08, gain:0.05}), 70);
      setTimeout(()=>beep({type:"triangle", freq: 659.25, dur:0.09, gain:0.04}), 150);
    }
    function sfxFlip(){
      beep({type:"square", freq: 220, dur:0.04, gain:0.02});
      setTimeout(()=>beep({type:"sine", freq: 440, dur:0.06, gain:0.04}), 35);
    }
    function sfxDrag(){
      beep({type:"triangle", freq: 280 + Math.random()*60, dur:0.03, gain:0.015});
    }

    function defaultQuestion(theme){
      switch(theme){
        case "love": return "我想更安心地經營這段關係，我現在最該先做什麼？";
        case "career": return "我在職涯選擇上有點卡住，下一步的最佳策略是什麼？";
        case "sleep": return "我最近睡不好，身心要怎麼更快回到穩定？";
        default: return "我最近情緒起伏比較大，我可以先做什麼來穩住自己？";
      }
    }
    function mapTheme(t){
      return ({self:"自我與情緒", love:"關係與親密", career:"職涯與選擇", sleep:"睡眠與身心恢復"})[t] || t;
    }

    // ---------------- Slots ----------------
    function initSlots(){
      slots.innerHTML="";
      POS.forEach((label, idx)=>{
        const slot = document.createElement("div");
        slot.className="slot";
        slot.dataset.slot = idx;

        slot.innerHTML = `
          <div class="slotHeader">
            <span>${label}</span>
            <span style="color: rgba(255,255,255,.62)">拖曳卡片可換位</span>
          </div>
          <div class="slotHint" data-hint>（尚未抽牌）</div>
        `;

        slot.addEventListener("dragover", (e)=>{
          if(state.draggingSlot===null) return;
          e.preventDefault();
          slot.classList.add("dragOver");
        });
        slot.addEventListener("dragleave", ()=> slot.classList.remove("dragOver"));
        slot.addEventListener("drop", (e)=>{
          e.preventDefault();
          slot.classList.remove("dragOver");
          if(state.draggingSlot===null) return;
          const targetSlot = parseInt(slot.dataset.slot,10);
          swapSlots(state.draggingSlot, targetSlot);
          state.draggingSlot=null;
          sfxDrag();
          sparkle(e.clientX, e.clientY, 6);
          showToast("已重新排序：解讀與抽屜內容已同步更新。");
          recomputeReading();
          syncDrawerIfOpen(); // keep drawer consistent if user reorders while open
        });

        slots.appendChild(slot);
      });
    }
    initSlots();

    // ---------------- Core actions ----------------
    btnShuffle.addEventListener("click", (e)=>{
      ensureAudio();
      stack.classList.add("shuffling");
      state.shuffled = true;
      statusText.textContent = "洗牌中…（能量流動）";
      setProgress(18);
      sfxShuffle();
      sparkle(e.clientX, e.clientY, 8);
      setTimeout(()=>{
        stack.classList.remove("shuffling");
        statusText.textContent = "洗牌完成：按「抽牌並解讀」🔮";
        setProgress(30);
        showToast("洗牌完成：可以抽牌了。");
      }, 1100);
    });

    btnDraw.addEventListener("click", (e)=>{
      ensureAudio();
      if(!state.shuffled){
        showToast("先洗牌✨（音效也會更完整）");
        statusText.textContent = "等待洗牌：先啟動流程";
        setProgress(6);
        return;
      }
      const theme = elTheme.value;
      const q = (elQuestion.value || defaultQuestion(theme)).trim();

      state.drawn = pickCards(3).map((c, idx)=>({
        ...c,
        orientation: rand()>0.5 ? "正位" : "逆位",
        flipped: false,
        slotIndex: idx
      }));

      renderCards();
      setProgress(70);
      statusText.textContent = "抽牌完成：拖曳換位；點卡片開啟細節抽屜。";
      sfxDraw();
      sparkle(e.clientX, e.clientY, 10);
      showToast("抽牌完成：點任一張牌看深度解讀。");
      recomputeReading();

      const time = new Date().toLocaleString("zh-TW",{hour12:false});
      log.textContent =
`🗓️ ${time}
🎯 主題：${mapTheme(theme)}
❓ 提問：${q}
🃏 抽牌：${state.drawn.map((c,i)=>`${POS[i]}-${c.name}(${c.orientation})`).join(" / ")}
🧭 操作：點卡片 → 抽屜深度解讀｜拖曳換位（同步更新）`;

      // Auto-save session
      saveCurrentSession();

    });

    btnHistory && btnHistory.addEventListener("click", ()=>{ openHistory(); });

    btnReset.addEventListener("click", ()=>{
      state.shuffled = false;
      state.drawn = [];
      state.draggingSlot = null;
      state.drawerOpenForSlot = null;
      closeDrawer(false);
      initSlots();
      summary.textContent = "尚未抽牌。先洗牌，再抽牌。🙂";
      nextAction.textContent = "抽牌後會自動生成一個你今天就能做的微行動。";
      log.textContent = "—";
      statusText.textContent = "待命：先洗牌，再抽牌。抽完後可拖曳三張牌重新排序；點卡片會開啟細節抽屜。";
      setProgress(0);
      showToast("已重置：重新洗牌再來一輪。");
    });

    // ---------------- Rendering ----------------
    function renderCards(){
      [...slots.children].forEach(slot=>{
        const existing = slot.querySelector(".card3D");
        if(existing) existing.remove();
        const hint = slot.querySelector("[data-hint]");
        if(hint) hint.textContent = "（拖曳換位｜點卡片看細節）";
      });

      state.drawn.forEach((c)=>{
        const slot = slots.children[c.slotIndex];
        const cardEl = makeCardEl(c);
        slot.appendChild(cardEl);
      });
    }

    function makeCardEl(card){
      const el = document.createElement("div");
      el.className = "card3D";
      if(card.flipped) el.classList.add("flipped");
      if(card.orientation === "逆位") el.classList.add("reversed");
      el.draggable = true;

      const tag = (card.orientation==="正位")
        ? `<span class="uprightTag">正位</span>`
        : `<span class="reversedTag">逆位</span>`;

      el.innerHTML = `
        <div class="face front">
          <div class="frame"></div>
          <div class="title">
            <span>${card.name}</span>
            ${tag}
          </div>
          <div class="art">${card.svg}</div>
          <div class="meta">
            <span>${card.arcana}</span>
            <span style="opacity:.9">${card.keywords.slice(0,2).join("・")}</span>
          </div>
        </div>

        <div class="face back">
          <div class="frame"></div>
          <div class="topline"><span>SOUL TAROT</span><span>ARCANA</span></div>
          <div class="sigil"></div>
          <div class="name"><span>Energy Flow</span><span class="badge">點我看細節</span></div>
        </div>
      `;

      // CLICK: open drawer (primary), with a subtle flip toggle so it still feels "alive"
      el.addEventListener("click", (e)=>{
        if(!state.drawn.length) return;

        // Small ritual: flip state without changing orientation (orientation is meaningful)
        card.flipped = !card.flipped;
        el.classList.toggle("flipped", card.flipped);

        sfxFlip();
        sparkle(e.clientX, e.clientY, 8);

        // Open drawer for its CURRENT slot position (Past/Present/Advice)
        const slot = el.closest(".slot");
        const posSlot = parseInt(slot.dataset.slot, 10);
        openDrawerFor(posSlot);
        recomputeReading(); // completion %
      });

      // drag start
      el.addEventListener("dragstart", (e)=>{
        state.draggingSlot = parseInt(el.closest(".slot").dataset.slot,10);
        e.dataTransfer.setData("text/plain", "move");
        e.dataTransfer.effectAllowed = "move";
        sfxDrag();
        sparkle(e.clientX, e.clientY, 4);
      });

      el.addEventListener("dragend", ()=>{
        state.draggingSlot = null;
        [...slots.children].forEach(s=>s.classList.remove("dragOver"));
      });

      return el;
    }

    function swapSlots(fromSlot, toSlot){
      if(fromSlot === toSlot) return;
      const aIndex = state.drawn.findIndex(c=>c.slotIndex===fromSlot);
      const bIndex = state.drawn.findIndex(c=>c.slotIndex===toSlot);
      if(aIndex<0 || bIndex<0) return;
      const tmp = state.drawn[aIndex].slotIndex;
      state.drawn[aIndex].slotIndex = state.drawn[bIndex].slotIndex;
      state.drawn[bIndex].slotIndex = tmp;
      renderCards();
    }

    // ---------------- Reading ----------------
    function recomputeReading(){
      if(!state.drawn.length){
        summary.textContent = "尚未抽牌。先洗牌，再抽牌。🙂";
        nextAction.textContent = "抽牌後會自動生成一個你今天就能做的微行動。";
        setProgress(state.shuffled ? 30 : 0);
        return;
      }
      const ordered = getOrdered();
      const theme = elTheme.value;
      const q = (elQuestion.value || defaultQuestion(theme)).trim();

      const arc =
`過去像「${ordered[0].keywords[0]}」，現在聚焦「${ordered[1].keywords[0]}」，建議引導你走向「${ordered[2].keywords[0]}」。
把焦點放在可控的下一步，你會更穩、更清楚。`;

      const detail = ordered.map((c,i)=>{
        const meaning = (c.orientation==="正位") ? c.upright : c.reversed;
        return `【${POS[i]}｜${c.name}（${c.orientation}）】
關鍵字：${c.keywords.join("・")}
牌義：${meaning}`;
      }).join("\n\n");

      summary.textContent =
`❓ 提問：${q}

${arc}

—— 牌面詳解 ——
${detail}`.trim();

      const advice = ordered[2];
      const action = advice.actions[theme] || advice.actions.self;

      if(state.membership === "premium"){
        nextAction.textContent =
`✅ Next Best Action（今天就能做）：
${action}

📌 小結：你不用一次解完人生，只要把今天的 KPI 做到：更穩、更清楚、更溫柔。`;
      }else{
        nextAction.textContent =
`🔒 Premium 解鎖：下一步（Next Best Action）
Free 版提供占卜摘要與牌義；Premium 版會再加上：
- 心理引導提問
- 微練習（可執行）
- 依主題個人化的下一步行動

👉 目前狀態：Free（精簡解讀）
你可以在「會員等級」切換到 Premium 立即解鎖（Demo 無需付款）。`;
      }

      const flippedCount = state.drawn.filter(c=>c.flipped).length;
      const p = 70 + flippedCount * 8 + (state.drawerOpenForSlot!==null ? 6 : 0);
      setProgress(Math.min(100,p));
    }

    function getOrdered(){
      return [...state.drawn].sort((a,b)=>a.slotIndex-b.slotIndex);
    }
    function findCardBySlot(slotIndex){
      return state.drawn.find(c=>c.slotIndex===slotIndex);
    }

    // ---------------- Drawer behavior ----------------
    function openDrawerFor(slotIndex){
      if(!state.drawn.length) return;
      state.drawerOpenForSlot = slotIndex;
      const card = findCardBySlot(slotIndex);
      if(!card) return;

      // Populate
      const theme = elTheme.value;
      drawerStrong.textContent = `${POS[slotIndex]}｜${card.name}`;
      drawerSmall.textContent = `${card.arcana}｜主題：${mapTheme(theme)}｜（拖曳換位或切換正/逆位會同步更新）`;

      drawerState.textContent =
`位置：${POS[slotIndex]}
狀態：${card.orientation}
提示：正位＝能量較外顯；逆位＝能量內收/卡點，先照顧盲點與情緒。`;

      drawerTags.innerHTML = "";
      drawerTags.appendChild(tagEl(card.orientation==="正位" ? "正位" : "逆位", card.orientation==="正位" ? "ok" : "bad"));
      card.keywords.forEach(k => drawerTags.appendChild(tagEl(k, "accent")));

      drawerMeaning.textContent = (card.orientation==="正位") ? card.upright : card.reversed;

      const isPremium = (state.membership === "premium");

      if(isPremium){
  drawerQuestions.textContent = (card.prompts?.q || []).map((t,i)=>`${i+1}. ${t}`).join("\n");
  drawerPractice.textContent = card.prompts?.practice || "—";
  drawerAction.textContent = (card.actions[theme] || card.actions.self);
}else{
  drawerQuestions.textContent = "🔒 Premium 解鎖：心理引導提問（更有療癒感的對話入口）。";
  drawerPractice.textContent = "🔒 Premium 解鎖：微練習（把洞察變成可執行）。";
  drawerAction.textContent = "🔒 Premium 解鎖：下一步行動（依主題個人化）。";
}

      // show
      overlay.classList.add("show");
      drawer.classList.add("show");
      overlay.setAttribute("aria-hidden","false");
      drawer.setAttribute("aria-hidden","false");

      showToast(`已開啟細節：${card.name}（${card.orientation}）`);
    }

    function tagEl(text, cls){
      const s = document.createElement("span");
      s.className = `tag ${cls||""}`.trim();
      s.textContent = text;
      return s;
    }

    function closeDrawer(withToast=true){
      overlay.classList.remove("show");
      drawer.classList.remove("show");
      overlay.setAttribute("aria-hidden","true");
      drawer.setAttribute("aria-hidden","true");
      state.drawerOpenForSlot = null;
      if(withToast) showToast("已關閉細節抽屜。");
      recomputeReading();
    }

    function syncDrawerIfOpen(){
      if(state.drawerOpenForSlot===null) return;
      // if user drags or changes theme/question, keep drawer updated
      openDrawerFor(state.drawerOpenForSlot);
    }

    // Drawer controls
    btnCloseDrawer.addEventListener("click", ()=> closeDrawer(true));
    btnDrawerClose2.addEventListener("click", ()=> closeDrawer(true));
    overlay.addEventListener("click", ()=> closeDrawer(true));

    // History modal close
    if(btnCloseHistory) btnCloseHistory.addEventListener("click", ()=> closeHistory(true));
    if(historyOverlay) historyOverlay.addEventListener("click", ()=> closeHistory(true));

    // History filter segment
    document.querySelectorAll('.segBtn').forEach(b=>{
      b.addEventListener('click', ()=>{
        document.querySelectorAll('.segBtn').forEach(x=>x.classList.remove('active'));
        b.classList.add('active');
        historyFilter = b.getAttribute('data-filter') || 'all';
        renderHistory();
      });
    });

    if(btnClearHistory){
      btnClearHistory.addEventListener('click', ()=>{
        saveSessions([]);
        renderHistory();
        showToast('已清除全部紀錄。');
      });
    }

    if(btnExport){
      btnExport.addEventListener('click', ()=>{
        const data = loadSessions();
        const blob = new Blob([JSON.stringify(data, null, 2)], {type:'application/json'});
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'soultarot_sessions.json';
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        showToast('已匯出 JSON。');
      });
    }
    document.addEventListener("keydown", (e)=>{
      if(e.key === "Escape" && drawer.classList.contains("show")){
        closeDrawer(true);
      }
    });

    btnDrawerFlip.addEventListener("click", ()=>{
      if(state.drawerOpenForSlot===null) return;
      const card = findCardBySlot(state.drawerOpenForSlot);
      if(!card) return;
      card.orientation = (card.orientation==="正位") ? "逆位" : "正位";
      // keep the card visually rotated for reverse
      renderCards();
      recomputeReading();
      syncDrawerIfOpen();
      sfxFlip();
      showToast(`已切換：${card.name}（${card.orientation}）`);
    });

    btnDrawerCopy.addEventListener("click", async ()=>{
      if(state.drawerOpenForSlot===null) return;
      const card = findCardBySlot(state.drawerOpenForSlot);
      if(!card) return;
      const theme = elTheme.value;
      const isPremium = (state.membership === "premium");
      const txt =
`${POS[state.drawerOpenForSlot]}｜${card.name}（${card.orientation}）
關鍵字：${card.keywords.join("・")}
牌義：${(card.orientation==="正位") ? card.upright : card.reversed}

${isPremium ? `心理引導提問：\n${(card.prompts?.q || []).map((t,i)=>`${i+1}. ${t}`).join("\\n")}\n\n微練習：\n${card.prompts?.practice || "—"}\n\n下一步行動（${mapTheme(theme)}）：\n${(card.actions[theme] || card.actions.self)}` : `🔒 Premium 解鎖：心理引導提問／微練習／下一步行動\n（此段在 Free 版不顯示）`}
`;
      try{
        await navigator.clipboard.writeText(txt);
        showToast("已複製到剪貼簿。");
      }catch(err){
        showToast("複製失敗：你的瀏覽器可能禁止剪貼簿權限。");
      }
    });

    // Theme change should update drawer & summary
    if(elMembership){
      elMembership.addEventListener("change", ()=>{
        saveMembership(elMembership.value);
        showToast(state.membership === "premium" ? "已切換：Premium（完整療癒指引已解鎖）" : "已切換：Free（顯示精簡解讀）");
      });
    }

    elTheme.addEventListener("change", ()=>{
      recomputeReading();
      syncDrawerIfOpen();
    });
    elQuestion.addEventListener("input", ()=>{
      // no heavy debounce; keep it snappy
      recomputeReading();
      syncDrawerIfOpen();
    });

    function makeSessionRecord(){
      const theme = elTheme.value;
      const q = (elQuestion.value || defaultQuestion(theme)).trim();
      const ordered = getOrdered();
      return {
        id: "sess_" + Date.now(),
        ts: Date.now(),
        theme,
        question: q,
        membershipAtTime: state.membership,
        favorite: false,
        cards: ordered.map((c,i)=>({
          id: c.id,
          orientation: c.orientation,
          slotIndex: i // stored as ordered position
        }))
      };
    }

    function saveCurrentSession(){
      if(!state.drawn.length) return;
      const rec = makeSessionRecord();
      const sessions = loadSessions();
      sessions.unshift(rec); // newest first
      // Cap to 50 to keep it snappy
      saveSessions(sessions.slice(0, 50));
      return rec;
    }

    function formatTime(ts){
      const d = new Date(ts);
      return d.toLocaleString("zh-TW", {hour12:false});
    }

    function renderHistory(){
      if(!historyList) return;
      const sessions = loadSessions();
      const filtered = sessions.filter(s => historyFilter === "fav" ? !!s.favorite : true);

      if(filtered.length === 0){
        historyList.innerHTML = `<div class="panel"><h4 style="margin:0 0 6px">目前沒有${historyFilter==="fav" ? "收藏" : "紀錄"}</h4><p style="margin:0;color:var(--subtle);font-size:13px;line-height:1.6">抽一次牌就會自動保存。你也可以把喜歡的結果⭐收藏起來。</p></div>`;
        return;
      }

      historyList.innerHTML = "";
      filtered.forEach((s)=>{
        const cardsLine = (s.cards||[]).map((c,i)=>`${POS[i]}-${getCardName(c.id)}(${c.orientation})`).join(" / ");
        const el = document.createElement("div");
        el.className = "sessionCard";
        el.innerHTML = `
          <div class="sessionMain">
            <div class="metaLine">🗓️ ${formatTime(s.ts)}　｜　🎯 ${mapTheme(s.theme)}　｜　來源會員：${(s.membershipAtTime||"free")==="premium" ? "Premium" : "Free"}</div>
            <div class="qLine">❓ ${escapeHtml(s.question || "")}</div>
            <div class="cardsLine">🃏 ${escapeHtml(cardsLine)}</div>
          </div>
          <div class="sessionActions">
            <button class="favBtn ${s.favorite ? "on" : ""}" data-act="fav" data-id="${s.id}">${s.favorite ? "★ 已收藏" : "☆ 收藏"}</button>
            <button class="btn small ghost" data-act="load" data-id="${s.id}">回載</button>
            <button class="btn small ghost" data-act="copy" data-id="${s.id}">複製</button>
            <button class="btn small ghost" data-act="del" data-id="${s.id}">刪除</button>
          </div>
        `;
        historyList.appendChild(el);
      });

      // Bind actions
      historyList.querySelectorAll("button[data-act]").forEach(btn=>{
        btn.addEventListener("click", async ()=>{
          const act = btn.getAttribute("data-act");
          const id = btn.getAttribute("data-id");
          if(!id) return;
          const sessions = loadSessions();
          const idx = sessions.findIndex(x=>x.id===id);
          if(idx<0) return;

          if(act === "fav"){
            sessions[idx].favorite = !sessions[idx].favorite;
            saveSessions(sessions);
            renderHistory();
            showToast(sessions[idx].favorite ? "已加入收藏 ⭐" : "已取消收藏");
            return;
          }

          if(act === "del"){
            sessions.splice(idx,1);
            saveSessions(sessions);
            renderHistory();
            showToast("已刪除此筆紀錄。");
            return;
          }

          if(act === "copy"){
            const s = sessions[idx];
            const cardsLine = (s.cards||[]).map((c,i)=>`${POS[i]}｜${getCardName(c.id)}（${c.orientation}）`).join("\n");
            const txt =
`🗓️ ${formatTime(s.ts)}
🎯 主題：${mapTheme(s.theme)}
❓ 提問：${s.question}

🃏 抽牌：
${cardsLine}

（提示：Free 只顯示精簡內容；Premium 可解鎖完整療癒指引。）`;
            try{
              await navigator.clipboard.writeText(txt);
              showToast("已複製到剪貼簿。");
            }catch(e){
              showToast("複製失敗：瀏覽器可能禁止剪貼簿權限。");
            }
            return;
          }

          if(act === "load"){
            loadSessionIntoState(sessions[idx]);
            closeHistory(false);
            showToast("已回載：你可以繼續點卡片看細節，或拖曳換位。");
            return;
          }
        });
      });
    }

    function openHistory(){
      if(!historyModal || !historyOverlay) return;
      historyOverlay.classList.add("show");
      historyModal.classList.add("show");
      historyOverlay.setAttribute("aria-hidden","false");
      historyModal.setAttribute("aria-hidden","false");
      renderHistory();
    }
    function closeHistory(withToast=true){
      if(!historyModal || !historyOverlay) return;
      historyOverlay.classList.remove("show");
      historyModal.classList.remove("show");
      historyOverlay.setAttribute("aria-hidden","true");
      historyModal.setAttribute("aria-hidden","true");
      if(withToast) showToast("已關閉紀錄。");
    }

    function getCardName(id){
      const c = CARDS.find(x=>x.id===id);
      return c ? c.name : id;
    }

    function loadSessionIntoState(s){
      if(!s || !Array.isArray(s.cards) || s.cards.length !== 3) return;
      state.shuffled = true;
      const mapped = s.cards.map((c, idx)=>{
        const card = CARDS.find(x=>x.id===c.id) || CARDS[0];
        return {
          ...card,
          orientation: c.orientation || "正位",
          flipped: false,
          slotIndex: idx
        };
      });
      state.drawn = mapped;
      renderCards();
      recomputeReading();
      statusText.textContent = "已回載紀錄：可拖曳換位；點卡片開啟細節抽屜。" + ` [會員：${state.membership==="premium"?"Premium":"Free"}]`;
      setProgress(76);
      const time = formatTime(s.ts);
      log.textContent =
`🗓️ ${time}
🎯 主題：${mapTheme(s.theme)}
❓ 提問：${s.question}
🃏 抽牌：${mapped.sort((a,b)=>a.slotIndex-b.slotIndex).map((c,i)=>`${POS[i]}-${c.name}(${c.orientation})`).join(" / ")}
⭐ 收藏：${s.favorite ? "是" : "否"}`;
      // set theme & question fields to match
      elTheme.value = s.theme || elTheme.value;
      elQuestion.value = s.question || "";
      syncDrawerIfOpen();
    }

    function escapeHtml(str){
      return String(str)
        .replaceAll("&","&amp;")
        .replaceAll("<","&lt;")
        .replaceAll(">","&gt;")
        .replaceAll('"',"&quot;")
        .replaceAll("'","&#039;");
    }

    // ---------------- Pick cards ----------------
    function pickCards(n){
      const pool = [...CARDS];
      const out = [];
      for(let i=0;i<n;i++){
        const k = Math.floor(rand()*pool.length);
        out.push(pool.splice(k,1)[0]);
      }
      return out;
    }

    // ---------------- Initial UX ----------------
    setProgress(0);
    document.addEventListener("pointerdown", ()=>{
      ensureAudio(); // unlock audio on first gesture
    }, {once:true});

    // ---------------- SVG (vector-ish) ----------------
    function svgWrap(inner){
      return `<svg viewBox="0 0 100 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="rgba(155,123,255,.95)"/>
            <stop offset="1" stop-color="rgba(85,214,255,.85)"/>
          </linearGradient>
          <linearGradient id="g2" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="rgba(255,184,107,.85)"/>
            <stop offset="1" stop-color="rgba(155,123,255,.75)"/>
          </linearGradient>
        </defs>
        <rect x="6" y="8" width="88" height="124" rx="14" fill="rgba(255,255,255,.04)" stroke="rgba(255,255,255,.18)"/>
        <circle cx="50" cy="70" r="36" fill="rgba(0,0,0,.08)" stroke="rgba(255,255,255,.12)"/>
        <circle cx="50" cy="70" r="28" fill="rgba(255,255,255,.03)" stroke="rgba(255,255,255,.10)"/>
        ${inner}
      </svg>`;
    }
    function sigilStar(){
      return svgWrap(`
        <path d="M50 36 L57 60 L82 60 L61 74 L69 98 L50 84 L31 98 L39 74 L18 60 L43 60 Z"
              fill="url(#g1)" opacity=".95"/>
        <circle cx="50" cy="70" r="3" fill="rgba(255,255,255,.9)"/>
        <path d="M50 26 v12 M50 102 v12 M26 70 h12 M62 70 h12" stroke="rgba(255,255,255,.35)" stroke-width="2" stroke-linecap="round"/>
      `);
    }
    function sigilMoon(){
      return svgWrap(`
        <path d="M62 42c-10 6-16 18-14 30 2 14 14 26 28 28-22 8-46-6-50-30-4-22 10-42 36-28z"
              fill="url(#g1)" opacity=".95"/>
        <circle cx="38" cy="60" r="3" fill="rgba(255,255,255,.85)"/>
        <circle cx="34" cy="78" r="2.2" fill="rgba(255,255,255,.75)"/>
        <circle cx="46" cy="90" r="1.8" fill="rgba(255,255,255,.65)"/>
      `);
    }
    function sigilSun(){
      return svgWrap(`
        <circle cx="50" cy="70" r="16" fill="url(#g2)" opacity=".95"/>
        <g stroke="rgba(255,255,255,.42)" stroke-width="2" stroke-linecap="round">
          <path d="M50 42v10"/><path d="M50 88v10"/>
          <path d="M22 70h10"/><path d="M68 70h10"/>
          <path d="M30 50l7 7"/><path d="M63 83l7 7"/>
          <path d="M70 50l-7 7"/><path d="M37 83l-7 7"/>
        </g>
      `);
    }
    function sigilTemperance(){
      return svgWrap(`
        <path d="M38 46c8 8 16 8 24 0" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2" stroke-linecap="round"/>
        <path d="M38 94c8-8 16-8 24 0" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2" stroke-linecap="round"/>
        <path d="M42 54c0 10 16 10 16 20s-16 10-16 20" fill="none" stroke="url(#g1)" stroke-width="4" stroke-linecap="round"/>
        <circle cx="62" cy="66" r="5" fill="rgba(255,255,255,.12)" stroke="rgba(255,255,255,.18)"/>
        <circle cx="62" cy="86" r="5" fill="rgba(255,255,255,.12)" stroke="rgba(255,255,255,.18)"/>
      `);
    }
    function sigilTower(){
      return svgWrap(`
        <path d="M40 98V52l10-10 10 10v46" fill="rgba(255,255,255,.04)" stroke="rgba(255,255,255,.22)" stroke-width="2"/>
        <path d="M38 52h24" stroke="rgba(255,255,255,.22)" stroke-width="2"/>
        <path d="M44 64h12M44 76h12M44 88h12" stroke="rgba(255,255,255,.18)" stroke-width="2" stroke-linecap="round"/>
        <path d="M68 48l8 6-8 8" fill="none" stroke="url(#g2)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M70 42l6-10" stroke="rgba(255,255,255,.35)" stroke-width="2" stroke-linecap="round"/>
      `);
    }
    function sigilLovers(){
      return svgWrap(`
        <path d="M50 96c-18-12-26-22-26-34 0-10 8-18 18-18 6 0 11 3 14 8 3-5 8-8 14-8 10 0 18 8 18 18 0 12-8 22-38 34z"
              fill="url(#g2)" opacity=".92"/>
        <circle cx="34" cy="58" r="3" fill="rgba(255,255,255,.75)"/>
        <circle cx="66" cy="58" r="3" fill="rgba(255,255,255,.75)"/>
      `);
    }
    function sigilHermit(){
      return svgWrap(`
        <path d="M50 44v62" stroke="rgba(255,255,255,.22)" stroke-width="3" stroke-linecap="round"/>
        <path d="M42 56c4-10 12-10 16 0" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="2" stroke-linecap="round"/>
        <path d="M50 58c-10 8-10 22 0 30 10-8 10-22 0-30z" fill="url(#g1)" opacity=".9"/>
        <circle cx="50" cy="58" r="6" fill="rgba(255,255,255,.08)" stroke="rgba(255,255,255,.18)"/>
      `);
    }
    function sigilStrength(){
      return svgWrap(`
        <path d="M34 92c0-18 10-30 16-30s16 12 16 30" fill="none" stroke="url(#g2)" stroke-width="5" stroke-linecap="round"/>
        <path d="M38 70c2-10 10-18 12-18s10 8 12 18" fill="none" stroke="rgba(255,255,255,.28)" stroke-width="2" stroke-linecap="round"/>
        <circle cx="50" cy="58" r="5" fill="rgba(255,255,255,.12)" stroke="rgba(255,255,255,.18)"/>
        <path d="M46 46h8" stroke="rgba(255,255,255,.32)" stroke-width="2" stroke-linecap="round"/>
      `);
    }
    function sigilDeckBack(){
      return `<svg viewBox="0 0 100 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="rgba(155,123,255,.80)"/>
            <stop offset="1" stop-color="rgba(85,214,255,.70)"/>
          </linearGradient>
        </defs>
        <rect x="8" y="10" width="84" height="120" rx="14" fill="rgba(255,255,255,.04)" stroke="rgba(255,255,255,.18)"/>
        <circle cx="50" cy="70" r="34" fill="rgba(0,0,0,.08)" stroke="rgba(255,255,255,.14)"/>
        <path d="M50 34 L58 60 L86 60 L63 76 L72 104 L50 86 L28 104 L37 76 L14 60 L42 60 Z"
              fill="url(#bg)" opacity=".9"/>
        <circle cx="50" cy="70" r="3" fill="rgba(255,255,255,.9)"/>
      </svg>`;
    }
/* =============================
   Membership & History Add-on
============================= */

const MEMBERSHIP_KEY = "soultarot_membership";
const HISTORY_KEY = "soultarot_history";

let membership = localStorage.getItem(MEMBERSHIP_KEY) || "free";

function setMembership(level){
  membership = level;
  localStorage.setItem(MEMBERSHIP_KEY, level);
  updateMembershipUI();
  showToast(level === "premium" ? "已切換為 Premium 會員" : "已切換為 Free 體驗");
}

function updateMembershipUI(){
  document.body.dataset.membership = membership;
  const lockEls = document.querySelectorAll("[data-premium]");
  lockEls.forEach(el=>{
    el.style.display = membership === "premium" ? "" : "none";
  });
  const badge = document.getElementById("membershipBadge");
  if(badge) badge.textContent = membership.toUpperCase();
}

// History
function saveHistory(session){
  const arr = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
  arr.unshift(session);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(arr.slice(0,30)));
}

function renderHistory(){
  const el = document.getElementById("historyList");
  if(!el) return;
  const arr = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
  if(arr.length===0){
    el.textContent = "尚無抽牌紀錄";
    return;
  }
  el.innerHTML = arr.map((h,i)=>`
    <div class="panel" style="margin-bottom:8px">
      <strong>#${i+1}</strong>｜${h.time}<br/>
      <small>${h.question}</small><br/>
      <small>${h.cards}</small>
    </div>
  `).join("");
}

// Hook into existing draw logic
const _oldRenderReading = renderReading;
renderReading = function(picked, theme, question, n){
  _oldRenderReading(picked, theme, question, n);

  const session = {
    time: new Date().toLocaleString("zh-TW"),
    question,
    cards: picked.map((c,i)=>`${positionLabel(n,i)}:${c.name}${c.orientation}`).join(" / ")
  };
  saveHistory(session);
  renderHistory();
};

document.addEventListener("DOMContentLoaded", ()=>{
  updateMembershipUI();
  renderHistory();
});
