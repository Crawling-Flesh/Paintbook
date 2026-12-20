const SUPABASE_URL="https://vjeomepcepthulzygqfv.supabase.co", SUPABASE_ANON_KEY="sb_publishable_S4vsT5GGEpSruRtAWonfAg_w99ezvvG";
const sb=supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY,{db:{schema:"figurines"}});
const THEMES={"theme-everforest":"Everforest","theme-rosepine":"Rosé Pine","theme-rosepine-moon":"Rosé Pine Moon","theme-dracula":"Dracula","theme-nord":"Nord","theme-catppuccin-mocha":"Catppuccin Mocha","theme-gruvbox-dark":"Gruvbox Dark","theme-onedark":"One Dark","theme-tokyonight":"Tokyo Night","theme-kanagawa-dragon":"Kanagawa Dragon","theme-forest-night":"Forest Night","theme-monokai-pro":"Monokai Pro","theme-synthwave84":"Synthwave '84","theme-ayu-mirage":"Ayu Mirage","theme-tropical":"Tropical","theme-midnight-pastel":"Midnight Pastel"};
function applyTheme(t){const c=document.body.classList;[...c].filter(x=>x.startsWith("theme-")).forEach(x=>c.remove(x));c.add(t);localStorage.setItem("figs-theme",t)}
function initTheme(){applyTheme(localStorage.getItem("figs-theme")||"theme-everforest")}
async function initHeader(){const{data:gs}=await sb.from("games").select("slug,name,color").order("sort"),cur=new URLSearchParams(location.search).get("g"),hd=document.getElementById("hd");
 hd.innerHTML=`<a href="index.html">Figurines à peindre</a><nav><details class="dd"><summary title="Jeux">🎲</summary><div>${gs.map(g=>`<a href="jeu.html?g=${g.slug}" style="--c:${g.color}" class="${g.slug==cur?"cur":""}">${g.name}</a>`).join("")}</div></details><a href="dates.html" title="Dates" class="edl">📅</a><a href="edition.html" title="Édition" class="edl">✏️</a><details class="dd"><summary title="Thème">🎨</summary><div>${Object.entries(THEMES).map(([k,v])=>`<button data-t="${k}">${v}</button>`).join("")}</div></details></nav>`;
 hd.onclick=e=>{const b=e.target.closest("[data-t]");if(b)applyTheme(b.dataset.t)};
 document.onclick=e=>document.querySelectorAll(".dd[open]").forEach(d=>{if(!d.contains(e.target))d.removeAttribute("open")})}
const imgUrl=async p=>{if(!p)return null;const{data}=await sb.storage.from("figurines").createSignedUrl(p,3600);return data?.signedUrl};
async function fetchAll(q){let out=[],i=0;for(;;){const{data,error}=await q().range(i,i+999);if(error)throw error;out=out.concat(data);if(data.length<1000)return out;i+=1000}}
const store={get:(k,d)=>{try{return JSON.parse(localStorage.getItem("figs-"+k))??d}catch{return d}},set:(k,v)=>localStorage.setItem("figs-"+k,JSON.stringify(v))};
async function start(main){initTheme();const{data:{session}}=await sb.auth.getSession();
 if(session){await initHeader();return main()}const f=document.getElementById("login");f.hidden=false;
 f.onsubmit=async e=>{e.preventDefault();const{error}=await sb.auth.signInWithPassword({email:f.email.value,password:f.password.value});
  if(error)f.querySelector("p").textContent=error.message;else{f.hidden=true;await initHeader();main()}}}
