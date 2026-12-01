const projects=[
  {title:"山邊的芋頭籤",year:"2025",author:"林同學・陳同學",category:"品牌設計",type:"art-taro",description:"從苗栗芋頭田出發，為在地農產打造新品牌故事。",tags:"苗栗 農產 品牌包裝 農業"},
  {title:"山城慢慢祭",year:"2025",author:"張同學・黃同學",category:"展覽策劃",type:"art-festival",description:"一場邀請大家放慢腳步、重新感受山城日常的地方節慶。",tags:"山城 苗栗 節慶 活動"},
  {title:"地方的聲音",year:"2024",author:"王同學・李同學",category:"數位行銷",type:"art-pod",description:"採集街角與市場聲音，製作屬於小鎮的聲音地圖與 Podcast。",tags:"聲音 podcast 數位內容 地圖"},
  {title:"風從山裡來",year:"2024",author:"陳同學・吳同學",category:"品牌設計",type:"art-poster",description:"以風土物產與山線故事為題的系列視覺與包裝提案。",tags:"海報 包裝 視覺 苗栗"},
  {title:"散步地圖：三義篇",year:"2023",author:"李同學・周同學",category:"地方創生",type:"art-map",description:"把職人店家和巷弄故事，編進一張可以帶著走的地圖。",tags:"三義 地圖 散步 職人"},
  {title:"市場的一百種日常",year:"2023",author:"黃同學・鄭同學",category:"地方創生",type:"art-market",description:"記錄市場裡的人情風景，策劃一場走進日常的小型展覽。",tags:"市場 展覽 田野 地方"}
];
const grid=document.querySelector("#projectGrid"),search=document.querySelector("#searchInput"),empty=document.querySelector("#emptyState");let category="全部";
function render(){const query=search.value.trim().toLowerCase();const shown=projects.filter(p=>(category==="全部"||p.category===category)&&`${p.title} ${p.author} ${p.category} ${p.year} ${p.description} ${p.tags}`.toLowerCase().includes(query));grid.innerHTML=shown.map(p=>`<article class="project-card"><div class="project-art ${p.type}"><span class="art-label">${p.category}</span></div><div class="project-info"><div class="project-title-row"><h3>${p.title}</h3><span class="project-year">${p.year}</span></div><p class="project-desc">${p.description}</p><div class="project-meta"><span class="project-author">${p.author}</span><span class="project-category">${p.category}</span></div></div></article>`).join("");empty.hidden=shown.length>0;}
document.querySelectorAll(".filter").forEach(button=>button.addEventListener("click",()=>{category=button.dataset.filter;document.querySelectorAll(".filter").forEach(item=>item.classList.toggle("active",item===button));render()}));
search.addEventListener("input",render);render();
const menu=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav-links");menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"關閉導覽":"開啟導覽")});nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false")}));
