
const DATA_URL = "data.json";
let data = {articles:[], liveBlogs:[]};

const $ = s => document.querySelector(s);

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({
  "&":"&amp;",
  "<":"&lt;",
  ">":"&gt;",
  '"':"&quot;",
  "'":"&#39;"
}[c]));

// Article dates remain in Perth time
const dateFmt = value => new Intl.DateTimeFormat("en-AU", {
  day:"numeric",
  month:"short",
  year:"numeric",
  timeZone:"Australia/Perth"
}).format(new Date(value));

// Automatically uses the reader's local time zone
const timeFmt = value => new Intl.DateTimeFormat("en-AU", {
  hour:"numeric",
  minute:"2-digit",
  timeZone:Intl.DateTimeFormat().resolvedOptions().timeZone
}).format(new Date(value));

const localZone = () =>
  Intl.DateTimeFormat().resolvedOptions().timeZone;

const localTimeLabel = () => {
  const zone = localZone();
  const names = {
    "Australia/Perth":"AWST",
    "Australia/Sydney":"Sydney time",
    "Australia/Melbourne":"Melbourne time",
    "Australia/Brisbane":"Brisbane time",
    "Australia/Adelaide":"Adelaide time",
    "Australia/Darwin":"Darwin time",
    "Australia/Hobart":"Hobart time",
    "Australia/Canberra":"Canberra time"
  };
  return names[zone] || zone.replaceAll("_"," ");
};

function storyCard(a, primary=false){
  return `<article class="story-card ${primary?'primary':''}">
    <a href="#article/${encodeURIComponent(a.id)}">
      <div class="story-image ${primary?'large':''}">
        <span>${esc(a.category||"NEWS")}</span>
      </div>
      <div class="story-body">
        <div class="category">${esc(a.category||"NEWS")}</div>
        <h3 class="story-title">${esc(a.title)}</h3>
        <p class="story-excerpt">${esc(a.excerpt||"")}</p>
        <div class="meta">${esc(a.author||"The Brief Australia")} · ${dateFmt(a.date)}</div>
      </div>
    </a>
  </article>`;
}

function liveCard(b){
  return `<a class="live-item" href="#blog/${encodeURIComponent(b.id)}">
    <div class="live-status">
      <span class="live-dot"></span>
      ${esc(b.status||"LIVE")} · ${esc(b.category||"NEWS")}
    </div>
    <h3>${esc(b.title)}</h3>
    <p>${esc(b.summary||"")}</p>
    <div class="meta">Updated ${timeFmt(b.updated)} · ${esc(localTimeLabel())}</div>
  </a>`;
}

function renderHome(){
  const arts=[...data.articles].sort((a,b)=>new Date(b.date)-new Date(a.date));
  const blogs=[...data.liveBlogs].sort((a,b)=>new Date(b.updated)-new Date(a.updated));

  $("#featured").innerHTML=arts.length
    ?arts.slice(0,2).map((a,i)=>storyCard(a,i===0)).join("")
    :`<div class="empty">No stories published yet. Add your first story to data.json.</div>`;

  $("#latest-list").innerHTML=arts.slice(0,6).map(a=>`
    <a class="story-row" href="#article/${encodeURIComponent(a.id)}">
      <div>
        <div class="category">${esc(a.category||"NEWS")}</div>
        <h3>${esc(a.title)}</h3>
        <p>${esc(a.excerpt||"")}</p>
        <div class="meta">${dateFmt(a.date)} · ${esc(a.author||"The Brief Australia")}</div>
      </div>
      <div class="row-thumb">THE BRIEF</div>
    </a>
  `).join("")||`<div class="empty">Your latest stories will appear here.</div>`;

  $("#home-live").innerHTML=blogs.slice(0,4).map(liveCard).join("")
    ||`<div class="empty">No live blogs yet.</div>`;

  $("#ticker-text").textContent=arts[0]?.title||"Independent news. Clearly told.";
}

function show(view){
  ["home-view","listing-view","article-view","blog-view"].forEach(id=>
    $("#"+id).classList.add("hidden")
  );
  $("#"+view).classList.remove("hidden");
  window.scrollTo(0,0);
}

function renderListing(category=""){
  const isLive=location.hash==="#live";
  const items=isLive?data.liveBlogs:data.articles;
  const filtered=items.filter(x=>!category||x.category===category);

  $("#listing-title").textContent=isLive
    ?"Live blogs"
    :category?category[0]+category.slice(1).toLowerCase():"Latest news";

  $("#listing-eyebrow").textContent=isLive
    ?"FOLLOW DEVELOPING STORIES":"THE LATEST";

  $("#listing-content").innerHTML=filtered.length
    ?(isLive?filtered.map(liveCard).join(""):filtered.map(a=>storyCard(a)).join(""))
    :`<div class="empty">Nothing published in this section yet.</div>`;

  show("listing-view");
}

function renderArticle(id){
  const a=data.articles.find(x=>x.id===id);

  if(!a){
    location.hash="#news";
    return;
  }

  $("#article-content").innerHTML=`
    <header class="article-header">
      <div class="category">${esc(a.category||"NEWS")}</div>
      <h1>${esc(a.title)}</h1>
      <p class="article-deck">${esc(a.excerpt||"")}</p>
      <div class="article-meta">By ${esc(a.author||"The Brief Australia")} · ${dateFmt(a.date)}</div>
    </header>
    <div class="article-body">
      ${(a.body||[]).map(p=>`<p>${esc(p)}</p>`).join("")}
    </div>
  `;

  show("article-view");
}

function renderBlog(id){
  const b=data.liveBlogs.find(x=>x.id===id);

  if(!b){
    location.hash="#live";
    return;
  }

  const updates=[...(b.updates||[])].sort((a,c)=>
    new Date(c.time)-new Date(a.time)
  );

  $("#blog-content").innerHTML=`
    <header class="blog-header">
      <div class="category">
        ${esc(b.category||"NEWS")} ·
        <span class="live-dot"></span> ${esc(b.status||"LIVE")}
      </div>
      <h1>${esc(b.title)}</h1>
      <p class="blog-summary">${esc(b.summary||"")}</p>
      <div class="blog-updated">
        LAST UPDATED ${timeFmt(b.updated)} · ${esc(localTimeLabel())}
        · THIS PAGE CHECKS FOR NEW UPDATES AUTOMATICALLY
      </div>
    </header>

    <div style="margin-top:28px">
      ${updates.map(u=>`
        <article class="update">
          <div class="update-time">
            ${dateFmt(u.time)} · ${timeFmt(u.time)}
            ${esc(localTimeLabel())}
            <span class="update-label">${esc(u.label||"UPDATE")}</span>
          </div>
          <h3>${esc(u.title)}</h3>
          <p>${esc(u.text)}</p>
          ${u.source?`
            <a class="source-link" href="${esc(u.source)}" target="_blank" rel="noopener">
              SOURCE: ${esc(u.sourceName||"READ MORE")} ↗
            </a>
          `:""}
        </article>
      `).join("")||`<div class="empty">No updates have been added yet.</div>`}
    </div>
  `;

  show("blog-view");
}

function route(){
  const h=decodeURIComponent(location.hash||"#home");

  document.querySelectorAll(".nav-link").forEach(x=>
    x.classList.remove("active")
  );

  if(h.startsWith("#article/"))return renderArticle(h.split("/")[1]);
  if(h.startsWith("#blog/"))return renderBlog(h.split("/")[1]);

  if(h==="#live"){
    document.querySelector('[data-view="live"]').classList.add("active");
    return renderListing();
  }

  if(h==="#news"){
    document.querySelector('[data-view="news"]').classList.add("active");
    return renderListing();
  }

  if(["#politics","#australia","#world","#sport"].includes(h)){
    return renderListing(h.slice(1).toUpperCase());
  }

  document.querySelector('[data-view="home"]').classList.add("active");
  show("home-view");
}

async function loadData(){
  try{
    const response=await fetch(`${DATA_URL}?v=${Date.now()}`,{
      cache:"no-store"
    });

    if(!response.ok)throw new Error("Could not load data");

    data=await response.json();

    renderHome();
    route();
  }catch(e){
    console.error(e);
    $("#ticker-text").textContent="Content is temporarily unavailable.";
  }
}

$("#today").textContent=new Intl.DateTimeFormat("en-AU",{
  weekday:"long",
  day:"numeric",
  month:"long",
  year:"numeric",
  timeZone:"Australia/Perth"
}).format(new Date());

$("#year").textContent=new Date().getFullYear();

window.addEventListener("hashchange",route);

loadData();

setInterval(loadData,60000);
