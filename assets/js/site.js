/* Journal shell UX — no analytics, external requests or auto-playing audio. */
(function(){
  "use strict";
  const i18n=window.ErnestI18n, themeKey="ernest_journal_theme", readerKey="ernest_journal_reading_size";
  const state={menu:false,more:false,dialog:false};
  const read=(k,f)=>{try{return localStorage.getItem(k)||f}catch(_){return f}};
  const write=(k,v)=>{try{localStorage.setItem(k,v)}catch(_){}};
  const language=()=>i18n?.lang()||"zh";
  const L=(zh,en)=>language()==="zh"?zh:en;
  const pages=[
    ["index.html","首页","Home","开始阅读 / Start here","primary"],
    ["stories.html","小说","Fiction","原创文学 / Original fiction","primary"],
    ["field-notes.html","札记","Field notes","商业、技术与文化 / Business, technology and culture","primary"],
    ["travel.html","旅行","Travel","历史旅行档案 / Travel archive","primary"],
    ["library.html","书影音","Library","书籍、电影与音乐 / Books, films and music","primary"],
    ["about.html","关于","About","关于数字花园 / About the digital garden","primary"],
    ["travel-map.html","地图","Map","世界旅行地图 / Interactive world atlas","secondary"],
    ["photos.html","影像","Images","色彩与视觉研究 / Visual studies","secondary"],
    ["now.html","近况","Now","公开思考与学习主题 / Current themes","secondary"],
    ["timeline.html","时间线","Timeline","网站创作历史 / Site milestones","secondary"],
    ["life.html","生活","Life","兴趣与灵感 / Interests and inspiration","secondary"],
    ["plans.html","计划工具","Planner","本地旅行规划 / Local travel planner","secondary"]
  ];
  const works=[
    ["stories/east-of-the-dead-sea.html","死海以东","East of the Dead Sea","约旦公路文学 · 中文长篇小说节选 / Jordan road novel excerpt"],
    ["stories/road-to-petra.html","去佩特拉之前的路","The Road Before Petra","公路文学 / Road fiction"],
    ["stories/rain-at-tanjong-pagar.html","丹戎巴葛的雨","Rain at Tanjong Pagar","短篇小说 / Short fiction"]
  ];
  // Public travel themes only; link to the existing atlas cards, never private records.
  const places=[
    ["travel-map.html?place=china","西藏高原 · 中国地图卡片","Tibetan Plateau · China map card","公开旅行地图 / Public travel atlas","place","西藏 Tibet Tibetan Plateau"],
    ["travel-map.html?place=macau","澳门 · 地图卡片","Macau · Map card","公开旅行地图 / Public travel atlas","place","澳門 Macao"],
    ["travel-map.html?place=philippines","薄荷岛 · 菲律宾地图卡片","Bohol · Philippines map card","公开旅行地图 / Public travel atlas","place","薄荷島 Bohol Philippines 菲律宾 菲律賓"],
    ["travel-map.html?place=uzbekistan","丝绸之路 · 乌兹别克斯坦地图卡片","Silk Road · Uzbekistan map card","公开旅行地图 / Public travel atlas","place","絲綢之路 Silk Road Uzbekistan 中亚 中亞 Central Asia"]
  ];
  const searchIndex=[...pages,...works,...places];
  function matchingPages(query){const q=query.trim().toLowerCase();return searchIndex.filter(p=>!q||[...p.slice(1,4),p[5]||""].join(" ").toLowerCase().includes(q))}
  const here=location.pathname.replace(/\\/g,"/"),nested=/\/(stories|posts)\//.test(here),prefix=nested?"../":"";
  let section=here.split("/").pop()||"index.html";if(nested&&here.includes("/stories/"))section="stories.html";
  const icon=(name)=>({menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19"/>',moon:'<path d="M20 15.6A8.4 8.4 0 0 1 8.4 4 8.5 8.5 0 1 0 20 15.6Z"/>',down:'<path d="m7 10 5 5 5-5"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>'}[name]||"");
  function svg(name){return '<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+icon(name)+'</svg>'}
  function link(p){const a=document.createElement("a");a.href=prefix+p[0];a.dataset.zh=p[1];a.dataset.en=p[2];a.textContent=L(p[1],p[2]);if(section===p[0])a.setAttribute("aria-current","page");return a}
  function applyTheme(theme){const dark=theme==="dark";document.body.classList.toggle("dark-mode",dark);const b=document.querySelector("[data-ej-theme]");if(b){b.innerHTML=svg(dark?"sun":"moon");b.setAttribute("aria-label",dark?L("切换浅色模式","Switch to light mode"):L("切换深色模式","Switch to dark mode"));b.title=b.getAttribute("aria-label");b.setAttribute("aria-pressed",String(dark));}}
  function updateLanguage(){document.querySelectorAll(".ej-site-header [data-zh][data-en]").forEach(n=>n.textContent=language()==="zh"?n.dataset.zh:n.dataset.en);const menu=document.querySelector("[data-ej-menu]"),search=document.querySelector("[data-ej-search]");if(menu){menu.setAttribute("aria-label",state.menu?L("关闭导航","Close navigation"):L("打开导航","Open navigation"));menu.title=menu.getAttribute("aria-label")}if(search){search.setAttribute("aria-label",L("查找页面","Find a page"));search.title=search.getAttribute("aria-label")}document.querySelectorAll(".ej-site-header [data-lang-option]").forEach(b=>{b.textContent=b.dataset.langOption==="zh"?"中":"EN";b.setAttribute("aria-label",b.dataset.langOption==="zh"?"中文":"English");b.classList.toggle("active",b.dataset.langOption===language());b.setAttribute("aria-pressed",String(b.dataset.langOption===language()));});applyTheme(read(themeKey,window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"));}
  function buildHeader(){
    if(document.querySelector(".ej-site-header"))return;
    const header=document.createElement("header");
    header.className="ej-site-header";
    header.innerHTML='<div class="ej-shell"><div class="ej-bar"><a class="ej-brand" href="'+prefix+'index.html" aria-label="Ernest’s Journal home"><span class="ej-monogram" aria-hidden="true">E.</span><span class="ej-brand-text">Ernest<span>’s Journal</span><small data-zh="数字花园" data-en="Digital garden">Digital garden</small></span></a><nav id="ejPrimary" class="ej-primary" aria-label="Main navigation"><div class="ej-primary-links"></div><div class="ej-more"><button class="ej-more-button" data-ej-more type="button" aria-expanded="false" aria-controls="ejSecondary"><span data-zh="更多" data-en="More">更多</span>'+svg("down")+'</button><div class="ej-secondary" id="ejSecondary"></div></div></nav><div class="ej-tools"><button class="ej-icon-button" data-ej-search type="button">'+svg("search")+'</button><div class="ej-language" role="group" aria-label="Language"><button type="button" data-lang-option="zh">中</button><button type="button" data-lang-option="en">EN</button></div><button class="ej-icon-button" data-ej-theme type="button">'+svg("moon")+'</button><button class="ej-icon-button ej-menu-button" data-ej-menu type="button" aria-expanded="false" aria-controls="ejPrimary">'+svg("menu")+'</button></div></div></div>';
    const primary=header.querySelector(".ej-primary-links"),secondary=header.querySelector(".ej-secondary");
    for(const p of pages)(p[4]==="primary"?primary:secondary).append(link(p));
    if(secondary.querySelector("[aria-current]"))header.querySelector("[data-ej-more]").classList.add("has-current");
    document.body.prepend(header);
    const main=document.querySelector("main");if(main&&!document.querySelector(".folio-skip")){if(!main.id)main.id="ejMain";const skip=document.createElement("a");skip.className="ej-skip";skip.href="#"+main.id;skip.dataset.zh="跳到正文";skip.dataset.en="Skip to content";skip.textContent=L("跳到正文","Skip to content");header.before(skip)}
    const menu=header.querySelector("[data-ej-menu]"),more=header.querySelector("[data-ej-more]");
    const render=()=>{header.classList.toggle("ej-menu-open",state.menu);header.classList.toggle("ej-more-open",state.more);menu.setAttribute("aria-expanded",String(state.menu));menu.innerHTML=svg(state.menu?"close":"menu");more.setAttribute("aria-expanded",String(state.more));updateLanguage();};
    menu.addEventListener("click",()=>{state.menu=!state.menu;state.more=false;render()});more.addEventListener("click",()=>{state.more=!state.more;render()});
    document.addEventListener("click",e=>{if(!(e.composedPath ? e.composedPath().includes(header) : header.contains(e.target))&&(state.more||state.menu)){state.more=state.menu=false;render();}});
    document.addEventListener("keydown",e=>{if(e.key==="Escape"&&(state.more||state.menu)){const target=state.menu?menu:more;state.more=state.menu=false;render();target.focus()}});
    const compact=()=>{const isCompact=header.clientWidth<1040;header.classList.toggle("ej-compact",isCompact);if(!isCompact&&state.menu){state.menu=false;render();}};if("ResizeObserver" in window){new ResizeObserver(compact).observe(header)}else window.addEventListener("resize",compact);compact();
    header.querySelectorAll("[data-lang-option]").forEach(b=>b.addEventListener("click",()=>i18n?.apply(b.dataset.langOption)));
    header.querySelector("[data-ej-theme]").addEventListener("click",()=>{const next=document.body.classList.contains("dark-mode")?"light":"dark";write(themeKey,next);applyTheme(next)});
    header.querySelector("[data-ej-search]").addEventListener("click",()=>openSearch(header));
    document.body.classList.add("ej-ready");render();
  }
  function openSearch(header){
    let dialog=document.querySelector("#ejSearch");
    if(!dialog){dialog=document.createElement("dialog");dialog.id="ejSearch";dialog.className="ej-search";dialog.setAttribute("aria-labelledby","ejSearchTitle");dialog.innerHTML='<div class="ej-search-top"><h2 id="ejSearchTitle" data-ej-search-title></h2><button type="button" class="ej-icon-button" data-close-search>'+svg("close")+'</button></div><label for="ejSearchInput" data-ej-search-label></label><input type="search" id="ejSearchInput" autocomplete="off"><p class="ej-search-hint" role="status"></p><div class="ej-search-results"></div>';document.body.append(dialog);
      dialog.querySelector("[data-close-search]").addEventListener("click",()=>dialog.close());dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener("close",()=>header.querySelector("[data-ej-search]").focus());dialog.querySelector("input").addEventListener("input",()=>renderSearch(dialog));}
    dialog.querySelector("[data-ej-search-title]").textContent=L("查找页面","Find a page");dialog.querySelector("[data-ej-search-label]").textContent=L("搜索标题或主题","Search by title or topic");dialog.querySelector("input").placeholder=L("例如：约旦、小说、地图…","e.g. Jordan, fiction, map…");dialog.querySelector("[data-close-search]").setAttribute("aria-label",L("关闭","Close"));dialog.querySelector("input").value="";renderSearch(dialog);if(!dialog.open)dialog.showModal();dialog.querySelector("input").focus();
  }
  function renderSearch(dialog){const q=dialog.querySelector("input").value.trim().toLowerCase(),list=dialog.querySelector(".ej-search-results"),results=matchingPages(q);dialog.querySelector(".ej-search-hint").textContent=L(results.length+" 个相关页面",results.length+" matching pages");list.replaceChildren(...results.map(p=>{const a=document.createElement("a");a.href=prefix+p[0];const title=document.createElement("strong");title.textContent=L(p[1],p[2]);const sub=document.createElement("small");sub.textContent=p[3].split(" / ")[language()==="zh"?0:1]||p[3];a.append(title,sub);return a}));if(!results.length){const p=document.createElement("p");p.textContent=L("未找到相关页面。试试其他关键词。","No matching pages. Try another keyword.");list.append(p);}}
  function buildReadingTools(){
    const prose=document.querySelector(".folio-prose, .story-body");if(!prose)return;
    const toolbar=document.createElement("div");toolbar.className="ej-reader-controls";toolbar.setAttribute("role","group");toolbar.setAttribute("aria-label","Reading controls");
    toolbar.innerHTML='<span data-zh="阅读字号" data-en="Text size">阅读字号</span><button type="button" data-size="small" aria-label="Small text">A−</button><button type="button" data-size="normal" aria-label="Standard text">A</button><button type="button" data-size="large" aria-label="Large text">A+</button><span class="ej-reading-hint" data-zh="舒适阅读 · 本机保存" data-en="Comfortable reading · stored locally">舒适阅读 · 本机保存</span>';
    prose.before(toolbar);
    function apply(size){if(!["small","normal","large"].includes(size))size="normal";document.body.dataset.ejReading=size;toolbar.querySelectorAll("[data-size]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.size===size)));write(readerKey,size);}
    toolbar.querySelectorAll("[data-size]").forEach(b=>b.addEventListener("click",()=>apply(b.dataset.size)));apply(read(readerKey,"normal"));
  }
  function init(){document.body.classList.add("is-loaded");buildHeader();buildReadingTools();if(i18n)i18n.apply(language());updateLanguage();}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
  window.addEventListener("ernest:languagechange",updateLanguage);
})();