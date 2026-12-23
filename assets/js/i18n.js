(function(){
  const storageKey = "ernest_journal_lang";
  const supported = ["zh", "en"];

  const translations = {
    zh: {
      "nav.home": "首页",
      "nav.stories": "小说",
      "nav.notes": "札记",
      "nav.travel": "旅行",
      "nav.plans": "计划",
      "nav.about": "关于",
      "nav.now": "近况",
      "nav.timeline": "时间线",
      "nav.map": "地图",
      "nav.library": "书影音",
      "nav.photos": "照片",
      "nav.life": "生活",
      "theme.dark": "夜间",
      "theme.light": "日间",
      "loading": "正在载入",
      "visits": "本机访问",
      "music.title": "静室",
      "music.paused": "安静",
      "music.ready": "已就绪",
      "music.muted": "静音",
      "music.preset.rain": "雨",
      "music.preset.cafe": "咖啡馆",
      "music.preset.train": "列车",
      "music.preset.city": "夜城",
      "music.preset.desert": "沙风",
      "footer": "Ernest’s Journal · 公开数字花园",

      "home.subtitle": "一段正在进行的人生，被安静地保存。",
      "home.read": "阅读全文 →",

      "stories.title": "小说",
      "stories.subtitle": "更长一点的文字：旅行片段、想象中的路、像日记一样的短篇，以及对人声的保存。",
      "stories.kicker.petra": "公路小说",
      "stories.title.petra": "去佩特拉之前的路",
      "stories.excerpt.petra": "一条沙漠公路、一辆租来的车，以及抵达某个早已住进想象里的地方之前，那种奇异的安静。",
      "stories.kicker.rain": "日记小说",
      "stories.title.rain": "丹戎巴葛的雨",
      "stories.excerpt.rain": "下班后的一个小时，城市变得会反光：玻璃楼、湿路面，还有一个跟着人回家的小念头。",
      "stories.tag.travel": "旅行",
      "stories.tag.road": "公路小说",
      "stories.tag.fiction": "虚构",
      "stories.tag.diary": "短篇",
      "stories.readtime.petra": "6 分钟阅读",
      "stories.readtime.rain": "4 分钟阅读",
      "stories.note": "这些故事暂时很少，但会慢慢长出来。",

      "story.back": "返回小说",
      "story.petra.deck": "约旦，公路，佩特拉之前的一段安静。",
      "story.petra.p1": "车离开安曼以后，城市很快向后退去。建筑先是变低，然后变稀，最后只剩下路边偶尔出现的加油站和小店。",
      "story.petra.p2": "我一直以为抵达一个著名的地方会让人兴奋，但真正靠近佩特拉的时候，心情反而安静下来。",
      "story.petra.p3": "沙漠不像海。海会不断提醒你它在动，沙漠却像是把所有声音都收起来，只剩下光。",
      "story.petra.p4": "那天我想起很多以前走过的路。不是因为它们相似，而是因为人在路上时，总会短暂地相信自己可以重新开始。",
      "story.petra.p5": "到达之前的那段路，后来反而比抵达本身更清楚地留在记忆里。",
      "story.prev.petra": "上一篇：去佩特拉之前的路",
      "story.next.rain": "下一篇：丹戎巴葛的雨",
      "story.rain.deck": "新加坡，下班后，雨和城市反光。",
      "story.rain.p1": "丹戎巴葛的雨来得很轻，好像只是有人把城市的声音调低了一点。",
      "story.rain.p2": "下班的人从办公楼里出来，伞一把一把打开。玻璃幕墙把湿路面反射得很亮，连红绿灯都像刚刚被擦过。",
      "story.rain.p3": "我站在路口等车，突然觉得这个城市有一种奇怪的温柔。它平时很有效率，很准时，很少停下来，但下雨的时候，它也会慢一点。",
      "story.rain.p4": "那一刻我没有特别想去哪里，只是想把这个画面留下来。",
      "story.rain.p5": "也许很多所谓的生活，就是在这样的空隙里慢慢变得真实。",

      "now.date": "更新于 2026 年 5 月",
      "now.title": "近况",
      "now.focus": "正在专注",
      "now.focus.body": "把工作、写作、旅行和自我建设放进一个更稳定的节奏里。",
      "now.studying": "正在学习",
      "now.studying.body": "经济学、商业与如何把复杂知识写得更清楚。",
      "now.building": "正在搭建",
      "now.building.body": "Ernest's Journal：一个慢慢生长的个人档案和数字花园。",
      "now.traveling": "正在整理旅行",
      "now.traveling.body": "整理中东与中亚路上的笔记，也为下一段旅程留出空间。",
      "now.fitness": "身体",
      "now.fitness.body": "运动与休息，以及保持可持续的生活节奏。",
      "now.thoughts": "最近的想法",
      "now.thoughts.body": "真正长期的东西，通常看起来都不太喧闹。",

      "timeline.kicker": "个人纪录片",
      "timeline.title": "人生时间线",
      "timeline.subtitle": "不是简历，而是一条生活如何慢慢形成的线。",
      "timeline.journal": "搭建 Ernest's Journal",

      "travel.title": "旅行地图",
      "travel.subtitle": "去过的地方，和将要抵达的地方。",
      "travel.year": "年份",
      "travel.continent": "洲",
      "travel.allYears": "全部年份",
      "travel.allContinents": "全部洲",
      "travel.details": "展开记忆",
      "travel.memory": "记忆",
      "travel.budget": "预算",
      "travel.footer": "旅行不是逃离生活，而是换一种方式确认自己仍在生活。",
      "map.title": "旅行地图",
      "map.subtitle": "一张更像记忆而不是攻略的世界地图。",
      "map.hint": "点击一个国家，查看路线和短记。",
      "map.oman": "阿曼",
      "map.oman.body": "Muscat 与海边公路，黎明前的风很轻。",
      "map.jordan": "约旦",
      "map.jordan.body": "Amman 到 Petra，石头像把时间保存了下来。",
      "map.israel": "以色列",
      "map.israel.body": "耶路撒冷的冬天，历史与日常并排行走。",
      "map.turkey": "土耳其",
      "map.turkey.body": "伊斯坦布尔的海峡，像一条缓慢的边界。",
      "map.uzbekistan": "乌兹别克斯坦",
      "map.uzbekistan.body": "撒马尔罕的夜车，中亚在窗外慢慢后退。",
      "map.bahrain": "巴林",
      "map.bahrain.body": "短暂停留，一座海湾城市的热和光。",
      "map.singapore": "新加坡",
      "map.australia": "澳大利亚",
      "map.australia.body": "更宽的天光，更慢的路。",
      "map.thailand": "泰国",
      "map.thailand.body": "热带的周末，在潮湿空气里短暂逃离。",

      "library.title": "书影音",
      "library.subtitle": "一层安静的私人书架，放着最近读过、看过和听过的东西。",
      "library.reading": "正在读",
      "library.watching": "正在看",
      "library.listening": "正在听",
      "library.book1": "经济学与制度：关于社会如何运转的慢阅读。",
      "library.book2": "旅行文学：路上的观察如何变成记忆。",
      "library.film1": "Before Sunrise：谈话、火车和城市的短暂光亮。",
      "library.film2": "旧电影里的步行速度，比大多数剧情更令人难忘。",
      "library.music1": "雨声、火车和低音量的夜间播客。",
      "library.music2": "适合写字的无人声歌单：不占用太多情绪。",

      "photos.title": "照片",
      "photos.subtitle": "光、窗口与夜晚的色彩灵感。当前图块为抽象插画，并非私人照片。",
      "photos.streets": "街道",
      "photos.airports": "机场",
      "photos.desert": "沙漠",
      "photos.singapore": "新加坡",
      "photos.night": "夜晚",
      "photos.motion": "移动中",
      "life.subtitle": "一些安静的数字，用来看见长期生活的形状。",

      "notes.kicker": "商业 · 技术 · 文化",
      "notes.title": "观察与札记",
      "notes.subtitle": "关于商业、技术、创造与文化的短篇观察。",
      "notes.note1.title": "去撒马尔罕的夜车",
      "notes.note1.body": "车窗像一块黑色玻璃，把中亚的夜色和自己的脸叠在一起。",
      "notes.note2.title": "黎明前的马斯喀特",
      "notes.note2.body": "城市还没有完全醒来，海边的风先替它说话。",
      "notes.note3.title": "冬天的耶路撒冷",
      "notes.note3.body": "石头在冷空气里显得更古老，人群却像日常一样经过。",
      "notes.note4.title": "丹戎巴葛，凌晨一点",
      "notes.note4.body": "办公楼安静下来以后，街道才开始露出自己的体温。",

      "plans.title": "旅行计划",
      "plans.helper": "结合新加坡公假、已保存计划和未来旅行念头的日历。",
      "plans.year": "年份",
      "plans.month": "月份",
      "plans.today": "今天",
      "plans.save": "保存计划",
      "plans.cancel": "取消",
      "plans.clearMonth": "清空本月",
      "plans.clearAll": "清空全部",
      "plans.export": "导出 JSON",
      "plans.import": "导入 JSON",
      "plans.sync": "仅保存在本机浏览器 · JSON 备份 · 不上传",
      "plans.future": "计划数据只保存在此浏览器，不会自动上传或同步；共享设备并非私人保险箱，请勿填写敏感资料，定期使用 JSON 导出备份。",
      "plans.savedTitle": "已保存计划",
      "plans.savedHelp": "保存在本机浏览器中。",
      "plans.draftTitle": "草稿",
      "plans.draftHelp": "点击日期后写下未来旅行念头。",
      "plans.statsTitle": "统计",
      "plans.statsHelp": "根据当前计划和新加坡公假计算。",
      "plans.summaryTitle": "年度摘要",
      "plans.summaryYear": "年度",
      "plans.summaryDays": "天数",
      "plans.summaryDetails": "详情",
      "plans.summaryHelp": "用于快速比较不同年份的旅行密度。",
      "plans.statDays": "计划天数",
      "plans.statPH": "公假",
      "plans.statPlans": "计划",
      "plans.statThisYear": "今年",
      "plans.colorAmber": "琥珀",
      "plans.colorOlive": "橄榄",
      "plans.colorCocoa": "可可",
      "plans.colorMist": "雾色",

      "about.title": "关于 Ernest",
      "about.subtitle": "一个用来记住自己从哪里开始的小页面。",
      "about.self": "个人坐标",
      "about.interests": "兴趣",
      "about.interestsValue": "旅行 · 写作 · 学习",
      "about.milestones": "节点",

    },
    en: {
      "nav.home": "Home",
      "nav.stories": "Stories",
      "nav.notes": "Field Notes",
      "nav.travel": "Travel",
      "nav.plans": "Plans",
      "nav.about": "About",
      "nav.now": "Now",
      "nav.timeline": "Timeline",
      "nav.map": "Map",
      "nav.library": "Library",
      "nav.photos": "Photos",
      "nav.life": "Life",
      "theme.dark": "Night",
      "theme.light": "Day",
      "loading": "Loading",
      "visits": "Local visits",
      "music.title": "Quiet Room",
      "music.paused": "Still",
      "music.ready": "Ready",
      "music.muted": "Muted",
      "music.preset.rain": "Rain",
      "music.preset.cafe": "Cafe",
      "music.preset.train": "Train",
      "music.preset.city": "Night city",
      "music.preset.desert": "Desert wind",
      "footer": "Ernest’s Journal · Digital garden",

      "home.subtitle": "A life in progress, quietly preserved.",
      "home.read": "Read more →",

      "stories.title": "Stories",
      "stories.subtitle": "Longer pieces: fragments from travel, imagined roads, diary-like short prose, and small attempts to preserve human voices.",
      "stories.kicker.petra": "Road story",
      "stories.title.petra": "The Road Before Petra",
      "stories.excerpt.petra": "A desert road, a rented car, and the strange quiet before reaching a place that had already lived in imagination.",
      "stories.kicker.rain": "Short fiction",
      "stories.title.rain": "Rain at Tanjong Pagar",
      "stories.excerpt.rain": "For an hour after work, the city began to reflect: glass towers, wet roads, and a small thought following someone home.",
      "stories.tag.travel": "Travel",
      "stories.tag.road": "Road story",
      "stories.tag.fiction": "Fiction",
      "stories.tag.diary": "Short fiction",
      "stories.readtime.petra": "6 min read",
      "stories.readtime.rain": "4 min read",
      "stories.note": "There are only a few stories for now. They will grow slowly.",

      "story.back": "Back to stories",
      "story.petra.deck": "Jordan, the road, and a quiet stretch before Petra.",
      "story.petra.p1": "After the car left Amman, the city quickly retreated. Buildings became lower, then thinner, until only the occasional gas station and small shop appeared by the road.",
      "story.petra.p2": "I had thought arriving at a famous place would feel exciting, but as Petra came closer, I became quieter.",
      "story.petra.p3": "The desert is unlike the sea. The sea keeps reminding you it is moving. The desert gathers every sound away and leaves only light.",
      "story.petra.p4": "That day I remembered many roads I had taken before. Not because they looked alike, but because being on the road briefly lets a person believe he can begin again.",
      "story.petra.p5": "In the end, the road before arrival stayed clearer in memory than the arrival itself.",
      "story.prev.petra": "Previous: The Road Before Petra",
      "story.next.rain": "Next: Rain at Tanjong Pagar",
      "story.rain.deck": "Singapore, after work, rain and reflected city light.",
      "story.rain.p1": "The rain in Tanjong Pagar came lightly, as if someone had lowered the volume of the city.",
      "story.rain.p2": "People left office towers and opened umbrellas one by one. Glass facades made the wet road bright, even the traffic lights looked freshly wiped.",
      "story.rain.p3": "I waited at the crossing and suddenly felt the city had a strange gentleness. It is usually efficient, punctual, and rarely pauses, but when it rains, it slows down too.",
      "story.rain.p4": "In that moment I did not especially want to go anywhere. I only wanted to keep the image.",
      "story.rain.p5": "Maybe much of life becomes real in gaps like this.",

      "now.date": "Updated May 2026",
      "now.title": "Now",
      "now.focus": "What I am focused on",
      "now.focus.body": "Finding a steadier rhythm for work, writing, travel, and the patient work of becoming.",
      "now.studying": "Studying",
      "now.studying.body": "Economics, business and making complicated ideas legible.",
      "now.building": "Building",
      "now.building.body": "Ernest's Journal: a slowly growing personal archive and digital garden.",
      "now.traveling": "Traveling",
      "now.traveling.body": "Sorting notes from the Middle East and Central Asia while leaving room for the next road.",
      "now.fitness": "Body",
      "now.fitness.body": "Movement, rest and maintaining a sustainable rhythm.",
      "now.thoughts": "Current thoughts",
      "now.thoughts.body": "The truly long-term things rarely look loud while they are being built.",

      "timeline.kicker": "Personal documentary",
      "timeline.title": "Life Timeline",
      "timeline.subtitle": "Not a resume, but a quiet line showing how a life slowly takes shape.",
      "timeline.journal": "Building Ernest's Journal",

      "travel.title": "Travel Map",
      "travel.subtitle": "Places I have been, and places still ahead.",
      "travel.year": "Year",
      "travel.continent": "Continent",
      "travel.allYears": "All years",
      "travel.allContinents": "All continents",
      "travel.details": "Open memory",
      "travel.memory": "Memory",
      "travel.budget": "Budget",
      "travel.footer": "Travel is not escape from life, but another way to confirm I am still living.",
      "map.title": "Travel Map",
      "map.subtitle": "A map that behaves more like memory than itinerary.",
      "map.hint": "Click a country to read the route and a small reflection.",
      "map.oman": "Oman",
      "map.oman.body": "Muscat and the coastal road, with a light wind before dawn.",
      "map.jordan": "Jordan",
      "map.jordan.body": "From Amman to Petra, stone seemed to keep time for everyone.",
      "map.israel": "Israel",
      "map.israel.body": "Jerusalem in winter, history and daily life walking side by side.",
      "map.turkey": "Turkey",
      "map.turkey.body": "The Bosphorus in Istanbul, a slow border made of water.",
      "map.uzbekistan": "Uzbekistan",
      "map.uzbekistan.body": "The night bus to Samarkand, Central Asia moving past the window.",
      "map.bahrain": "Bahrain",
      "map.bahrain.body": "A brief stop, a Gulf city made of heat and light.",
      "map.singapore": "Singapore",
      "map.australia": "Australia",
      "map.australia.body": "Wider light, slower roads.",
      "map.thailand": "Thailand",
      "map.thailand.body": "A tropical weekend, a short escape in humid air.",

      "library.title": "Reading / Watching / Listening",
      "library.subtitle": "A quiet private shelf of what has recently been read, watched, and heard.",
      "library.reading": "Reading",
      "library.watching": "Watching",
      "library.listening": "Listening",
      "library.book1": "Economics and institutions: slow reading about how societies operate.",
      "library.book2": "Travel writing: how observation on the road becomes memory.",
      "library.film1": "Before Sunrise: conversation, trains, and the brief brightness of a city.",
      "library.film2": "The walking pace of old films often stays longer than plot.",
      "library.music1": "Rain, trains, and low-volume night podcasts.",
      "library.music2": "Wordless playlists for writing, quiet enough not to occupy the whole room.",

      "photos.title": "Photos",
      "photos.subtitle": "Studies in light, windows and night. The current tiles are abstract illustrations, not private photographs.",
      "photos.streets": "Streets",
      "photos.airports": "Airports",
      "photos.desert": "Desert",
      "photos.singapore": "Singapore",
      "photos.night": "Night",
      "photos.motion": "In motion",
      "life.subtitle": "Quiet numbers for seeing the shape of a long-term life.",

      "notes.kicker": "Business · Technology · Culture",
      "notes.title": "Field Notes",
      "notes.subtitle": "Short observations on business, technology, making and culture.",
      "notes.note1.title": "Night Bus to Samarkand",
      "notes.note1.body": "The bus window was black glass, folding Central Asian night over my own face.",
      "notes.note2.title": "Muscat Before Dawn",
      "notes.note2.body": "Before the city fully woke, the wind by the sea spoke first.",
      "notes.note3.title": "Jerusalem in Winter",
      "notes.note3.body": "Stone felt older in the cold air, while people passed as if it were ordinary.",
      "notes.note4.title": "Tanjong Pagar, 1AM",
      "notes.note4.body": "After the office buildings quieted down, the street began to show its own temperature.",

      "plans.title": "Travel Plans",
      "plans.helper": "A calendar for Singapore public holidays, saved plans, and future travel ideas.",
      "plans.year": "Year",
      "plans.month": "Month",
      "plans.today": "Today",
      "plans.save": "Save plan",
      "plans.cancel": "Cancel",
      "plans.clearMonth": "Clear month",
      "plans.clearAll": "Clear all",
      "plans.export": "Export JSON",
      "plans.import": "Import JSON",
      "plans.sync": "Stored in this browser only · JSON backup · no upload",
      "plans.future": "Plans stay in this browser and are not automatically uploaded or synced. This is not a secure vault on a shared device. Avoid sensitive information and export a JSON backup regularly.",
      "plans.savedTitle": "Saved plans",
      "plans.savedHelp": "Saved in this browser.",
      "plans.draftTitle": "Draft",
      "plans.draftHelp": "Click a date and write down a future travel idea.",
      "plans.statsTitle": "Stats",
      "plans.statsHelp": "Calculated from current plans and Singapore public holidays.",
      "plans.summaryTitle": "Year summary",
      "plans.summaryYear": "Year",
      "plans.summaryDays": "Days",
      "plans.summaryDetails": "Details",
      "plans.summaryHelp": "Useful for comparing travel density by year.",
      "plans.statDays": "Planned days",
      "plans.statPH": "Public holidays",
      "plans.statPlans": "Plans",
      "plans.statThisYear": "This year",
      "plans.colorAmber": "Amber",
      "plans.colorOlive": "Olive",
      "plans.colorCocoa": "Cocoa",
      "plans.colorMist": "Mist",

      "about.title": "About Ernest",
      "about.subtitle": "A small page for remembering where I started.",
      "about.self": "Personal coordinates",
      "about.interests": "Interests",
      "about.interestsValue": "Travel · writing · learning",
      "about.milestones": "Milestones",

    }
  };

  function normalize(lang){
    return supported.includes(lang) ? lang : "zh";
  }

  function lang(){
    try{return normalize(localStorage.getItem(storageKey)||"zh")}catch(_){return "zh"}
  }

  function t(key, selectedLang){
    const activeLang = normalize(selectedLang || lang());
    return translations[activeLang][key] || translations.zh[key] || translations.en[key] || key;
  }

  function valueFromData(node, activeLang){
    const attr = activeLang === "en" ? "data-en" : "data-zh";
    return node.getAttribute(attr);
  }

  function setNodeValue(node, value){
    if(value == null) return;
    const attr = node.getAttribute("data-i18n-attr");
    if(attr){
      node.setAttribute(attr, value);
    }else{
      node.textContent = value;
    }
  }

  function apply(selectedLang){
    const activeLang = normalize(selectedLang || lang());
    try{localStorage.setItem(storageKey,activeLang)}catch(_){}
    document.documentElement.lang = activeLang === "zh" ? "zh-CN" : "en";

    document.querySelectorAll("[data-zh][data-en]").forEach((node) => {
      setNodeValue(node, valueFromData(node, activeLang));
    });

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      if(node.hasAttribute("data-zh") && node.hasAttribute("data-en")) return;
      setNodeValue(node, t(node.getAttribute("data-i18n"), activeLang));
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
      node.setAttribute("aria-label", t(node.getAttribute("data-i18n-aria"), activeLang));
    });

    document.querySelectorAll("[data-lang-option]").forEach((button) => {
      button.classList.toggle("active", button.dataset.langOption === activeLang);
      button.setAttribute("aria-pressed", button.dataset.langOption === activeLang ? "true" : "false");
      button.textContent = button.dataset.langOption === "zh" ? "中文" : "EN";
    });

    document.body.classList.add("language-fade");
    window.setTimeout(() => document.body.classList.remove("language-fade"), 220);
    window.dispatchEvent(new CustomEvent("ernest:languagechange", { detail: { lang: activeLang } }));
  }

  window.ErnestI18n = { translations, lang, t, apply };
})();
