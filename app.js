const books=[
{t:"The Midnight Library",a:"Matt Haig",g:"Fiction",c:"#6b4fa0",d:"Between life and death lies a library of every life you could have lived.",r:4.2},
{t:"Project Hail Mary",a:"Andy Weir",g:"Sci-Fi",c:"#1f6f8b",d:"A lone astronaut wakes up with amnesia and humanity’s fate in his hands.",r:4.7},
{t:"Atomic Habits",a:"James Clear",g:"Self-Development",c:"#c07a1a",d:"Small changes, remarkable results: a practical guide to building better habits.",r:4.6},
{t:"The Silent Patient",a:"Alex Michaelides",g:"Mystery",c:"#3d3d4e",d:"A famous painter shoots her husband, then never speaks another word.",r:4.1},
{t:"Sapiens",a:"Yuval Noah Harari",g:"Non-Fiction",c:"#a24a2a",d:"A sweeping history of how humans came to rule the planet.",r:4.4},
{t:"The Name of the Wind",a:"Patrick Rothfuss",g:"Fantasy",c:"#2f7a4f",d:"A legendary wizard tells the story of his own rise, in his own words.",r:4.5},
{t:"Pride and Prejudice",a:"Jane Austen",g:"Romance",c:"#b5496b",d:"Wit, manners and a love story that never goes out of style.",r:4.3},
{t:"Dune",a:"Frank Herbert",g:"Sci-Fi",c:"#a8741d",d:"Politics, prophecy and spice on the desert planet Arrakis.",r:4.6},
{t:"Gone Girl",a:"Gillian Flynn",g:"Mystery",c:"#555f6b",d:"On their anniversary, a wife vanishes and her husband becomes the suspect.",r:4.1},
{t:"The Hobbit",a:"J.R.R. Tolkien",g:"Fantasy",c:"#4a7a3a",d:"Bilbo Baggins leaves his quiet hole for a dragon-guarded treasure.",r:4.7},
{t:"Educated",a:"Tara Westover",g:"Non-Fiction",c:"#8a5a44",d:"A memoir of a girl who grew up off the grid and found her way to a PhD.",r:4.5},
{t:"The Alchemist",a:"Paulo Coelho",g:"Fiction",c:"#c2602b",d:"A shepherd boy follows his dream across the desert in search of treasure.",r:4.0},
{t:"To Kill a Mockingbird",a:"Harper Lee",g:"Fiction",c:"#7a5c3e",d:"A young girl in the American South watches her father defend an innocent man.",r:4.3},
{t:"The Kite Runner",a:"Khaled Hosseini",g:"Fiction",c:"#b0472f",d:"A story of friendship, betrayal and the long road to making things right.",r:4.3},
{t:"One Hundred Years of Solitude",a:"Gabriel García Márquez",g:"Fiction",c:"#2f6f6a",d:"Seven generations of one family in the magical town of Macondo.",r:4.1},
{t:"Ender’s Game",a:"Orson Scott Card",g:"Sci-Fi",c:"#2d4a7a",d:"A gifted child is trained in space battle school to save humanity.",r:4.3},
{t:"The Martian",a:"Andy Weir",g:"Sci-Fi",c:"#b5532a",d:"Stranded alone on Mars, an astronaut uses science and humor to survive.",r:4.4},
{t:"1984",a:"George Orwell",g:"Sci-Fi",c:"#4a4a55",d:"A man struggles to think freely in a world where Big Brother watches everyone.",r:4.2},
{t:"Think and Grow Rich",a:"Napoleon Hill",g:"Self-Development",c:"#8a6a1f",d:"A classic on how mindset, focus and persistence shape success.",r:4.2},
{t:"The 7 Habits of Highly Effective People",a:"Stephen R. Covey",g:"Self-Development",c:"#3a6a8a",d:"Seven principles for personal growth, better choices and stronger relationships.",r:4.1},
{t:"Deep Work",a:"Cal Newport",g:"Self-Development",c:"#3f4f6b",d:"How to focus without distraction and do your best work in a noisy world.",r:4.2},
{t:"And Then There Were None",a:"Agatha Christie",g:"Mystery",c:"#5a3d4e",d:"Ten strangers on an island are accused of crimes, and then they start disappearing.",r:4.3},
{t:"The Girl with the Dragon Tattoo",a:"Stieg Larsson",g:"Mystery",c:"#3b3f4a",d:"A journalist and a brilliant hacker dig into a decades-old disappearance.",r:4.1},
{t:"The Da Vinci Code",a:"Dan Brown",g:"Mystery",c:"#7a2f2f",d:"A murder in the Louvre sets off a race through art, symbols and secrets.",r:3.9},
{t:"Thinking, Fast and Slow",a:"Daniel Kahneman",g:"Non-Fiction",c:"#3f6a5a",d:"A Nobel laureate explains the two systems that drive how we think and decide.",r:4.2},
{t:"A Brief History of Time",a:"Stephen Hawking",g:"Non-Fiction",c:"#25405f",d:"From the Big Bang to black holes, the universe explained for everyone.",r:4.2},
{t:"The Diary of a Young Girl",a:"Anne Frank",g:"Non-Fiction",c:"#8a4a4a",d:"A teenager’s honest diary of two years hiding during World War II.",r:4.2},
{t:"Harry Potter and the Sorcerer’s Stone",a:"J.K. Rowling",g:"Fantasy",c:"#6a2f4a",d:"A boy learns he is a wizard and begins his first year at Hogwarts.",r:4.5},
{t:"The Lion, the Witch and the Wardrobe",a:"C.S. Lewis",g:"Fantasy",c:"#2f5f7a",d:"Four siblings step through a wardrobe into the snowy land of Narnia.",r:4.2},
{t:"A Game of Thrones",a:"George R.R. Martin",g:"Fantasy",c:"#4a4a3a",d:"Noble families scheme for power as a deadly winter approaches.",r:4.5},
{t:"Jane Eyre",a:"Charlotte Brontë",g:"Romance",c:"#7a3f5a",d:"An orphaned governess finds love, mystery and courage at Thornfield Hall.",r:4.2},
{t:"The Notebook",a:"Nicholas Sparks",g:"Romance",c:"#b0605a",d:"A love story told across a lifetime, from a summer romance to old age.",r:4.1},
{t:"Me Before You",a:"Jojo Moyes",g:"Romance",c:"#c0654a",d:"A cheerful caregiver and a guarded man change each other’s lives.",r:4.3}
];
const genres=["All",...new Set(books.map(b=>b.g))];
const lists=[
{n:"Cozy Rainy Day",i:"Curl up with comforting, thoughtful stories.",b:["The Midnight Library","Pride and Prejudice","The Alchemist"]},
{n:"Mind-Bending Sci-Fi & Fantasy",i:"Other worlds, big ideas, unforgettable heroes.",b:["Project Hail Mary","Dune","The Name of the Wind","The Hobbit"]},
{n:"Can’t-Put-It-Down Thrillers",i:"Twists you will not see coming.",b:["The Silent Patient","Gone Girl"]},
{n:"Level Up Your Life",i:"Learn, grow and understand the world better.",b:["Atomic Habits","Sapiens","Educated"]}
];
const $=s=>document.querySelector(s);
const favs=(()=>{try{return JSON.parse(localStorage.getItem("bn_favs"))||[]}catch(e){return[]}})();
const stars=r=>"★ "+r.toFixed(1);
const W='fill="#fff" fill-opacity=".9"',S='fill="none" stroke="#fff" stroke-opacity=".9" stroke-width="5" stroke-linecap="round"';
const M={
"The Midnight Library":`<circle cx="140" cy="38" r="20" ${W}/><circle cx="150" cy="33" r="18" fill="COL"/><rect x="50" y="58" width="14" height="42" ${W}/><rect x="68" y="46" width="14" height="54" ${W}/><rect x="86" y="62" width="14" height="38" ${W}/><rect x="104" y="52" width="14" height="48" ${W}/>`,
"Project Hail Mary":`<circle cx="100" cy="58" r="26" ${W}/><ellipse cx="100" cy="58" rx="50" ry="11" ${S} transform="rotate(-20 100 58)"/><circle cx="40" cy="30" r="3" ${W}/><circle cx="160" cy="85" r="3" ${W}/><circle cx="165" cy="28" r="2" ${W}/>`,
"Atomic Habits":`<rect x="45" y="80" width="24" height="20" ${W}/><rect x="75" y="65" width="24" height="35" ${W}/><rect x="105" y="50" width="24" height="50" ${W}/><rect x="135" y="32" width="24" height="68" ${W}/>`,
"The Silent Patient":`<path d="M45 58 Q100 8 155 58 Q100 98 45 58Z" ${W}/><circle cx="100" cy="58" r="17" fill="COL"/><circle cx="100" cy="58" r="6" ${W}/>`,
"Sapiens":`<circle cx="100" cy="58" r="38" ${S}/><ellipse cx="100" cy="58" rx="17" ry="38" ${S}/><path d="M62 58 H138" ${S}/>`,
"The Name of the Wind":`<path d="M40 38 Q80 12 120 38 T170 32" ${S}/><path d="M35 62 Q80 36 125 62 T175 56" ${S}/><path d="M50 86 Q90 62 130 86 T165 80" ${S}/>`,
"Pride and Prejudice":`<path d="M100 92 C48 58 68 22 100 46 C132 22 152 58 100 92Z" ${W}/>`,
"Dune":`<circle cx="145" cy="36" r="16" ${W}/><path d="M0 100 Q45 52 95 84 T200 68 V106 H0Z" fill="#fff" fill-opacity=".5"/><path d="M0 106 Q60 80 120 100 T200 94 V106 H0Z" fill="#fff" fill-opacity=".8"/>`,
"Gone Girl":`<circle cx="100" cy="42" r="20" ${S} stroke-dasharray="6 7"/><path d="M55 100 Q55 68 100 68 Q145 68 145 100" ${S} stroke-dasharray="6 7"/>`,
"The Hobbit":`<path d="M25 100 L75 40 L105 78 L130 52 L180 100Z" ${W}/><circle cx="150" cy="28" r="10" ${W}/>`,
"Educated":`<polygon points="100,20 160,44 100,68 40,44" ${W}/><rect x="74" y="60" width="52" height="20" ${W}/><path d="M160 44 V72" ${S}/>`,
"The Alchemist":`<path d="M100 18 L110 50 L142 58 L110 66 L100 98 L90 66 L58 58 L90 50Z" ${W}/>`
};
const MG={"Fiction":M["The Midnight Library"],"Sci-Fi":M["Project Hail Mary"],"Self-Development":M["Atomic Habits"],"Mystery":M["Gone Girl"],"Non-Fiction":M["Sapiens"],"Fantasy":M["The Hobbit"],"Romance":M["Pride and Prejudice"]};
const art=b=>`<svg viewBox="0 0 200 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="200" height="170" fill="${b.c}"/>${(M[b.t]||MG[b.g]||"").replace(/COL/g,b.c)}<rect y="105" width="200" height="65" fill="#000" fill-opacity=".38"/></svg>`;
const card=b=>`<article class="card"><button class="heart ${favs.includes(b.t)?'on':''}" data-fav="${b.t}" type="button" aria-label="Favorite ${b.t}">${favs.includes(b.t)?'♥':'♡'}</button><div class="cover" style="background:${b.c}">${art(b)}<span>${b.t}</span></div><div class="cb"><b>${b.t}</b><span class="meta">${b.a} · ${b.g} · ${stars(b.r)}</span><p style="margin:.5rem 0 0">${b.d}</p></div></article>`;

let genre="All",q="";
function renderAll(){
  const f=books.filter(b=>(genre==="All"||b.g===genre)&&(b.t+b.a+b.g).toLowerCase().includes(q.toLowerCase()));
  $("#all").innerHTML=f.map(card).join("");
  $("#none").hidden=f.length>0;
  $("#filters").innerHTML=genres.map(g=>`<button class="chip ${g===genre?'on':''}" data-g="${g}">${g}</button>`).join("");
}
$("#filters").onclick=e=>{const g=e.target.dataset.g;if(g){genre=g;renderAll()}};
$("#ds").oninput=e=>{q=e.target.value;renderAll()};
$("#hs").onkeydown=e=>{if(e.key==="Enter"){q=e.target.value;$("#ds").value=q;genre="All";renderAll();location.hash="discover"}};
$("#homeGenres").innerHTML=genres.slice(1).map(g=>`<button class="chip" data-g="${g}">${g}</button>`).join("");
$("#homeGenres").onclick=e=>{const g=e.target.dataset.g;if(g){genre=g;q="";$("#ds").value="";renderAll();location.hash="discover"}};
$("#picks").innerHTML=[books[1],books[5],books[2],books[6]].map(card).join("");
$("#rankList").innerHTML=[...books].sort((a,b)=>b.r-a.r).slice(0,6).map((b,i)=>`<div class="rank"><span class="n">${i+1}</span><div class="mini" style="background:${b.c}">${art(b)}</div><div><b>${b.t}</b><div class="meta">${b.a} · ${b.g} · ${stars(b.r)}</div></div><button class="heart ${favs.includes(b.t)?'on':''}" data-fav="${b.t}" type="button" aria-label="Favorite ${b.t}">${favs.includes(b.t)?'♥':'♡'}</button></div>`).join("");
/* Reading list (to-do) */
let todos=(()=>{try{return JSON.parse(localStorage.getItem("bn_todos"))||[]}catch(e){return[]}})();
let tf="all";
const saveT=()=>{try{localStorage.setItem("bn_todos",JSON.stringify(todos))}catch(e){}};
const eT=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
$("#bl").innerHTML=books.map(b=>`<option value="${b.t}">`).join("");
function renderTodos(){
  const done=todos.filter(x=>x.d).length,pct=todos.length?Math.round(done/todos.length*100):0;
  $("#tprog").textContent=`${done} of ${todos.length} read`;$("#tbar").style.width=pct+"%";
  const l=todos.map((x,i)=>({...x,i})).filter(x=>tf==="all"||(tf==="done")===x.d);
  $("#todoList").innerHTML=l.map(x=>{const bk=books.find(b=>b.t===x.t);return `<div class="todo ${x.d?'done':''}"><input type="checkbox" data-c="${x.i}" ${x.d?'checked':''} aria-label="Mark ${eT(x.t)} as read"><div><b>${eT(x.t)}</b>${bk?`<div class="meta">${bk.a} · ${bk.g}</div>`:""}</div><button class="del" data-d="${x.i}" type="button" aria-label="Remove">✕</button></div>`}).join("");
  $("#todoEmpty").hidden=l.length>0;
  document.querySelectorAll("#tfilters .chip").forEach(c=>c.classList.toggle("on",c.dataset.f===tf));
}
function addTodo(t){t=(t||"").trim();if(!t||todos.some(x=>x.t.toLowerCase()===t.toLowerCase()))return false;todos.unshift({t,d:false});saveT();renderTodos();return true}
const doAdd=()=>{const i=$("#ttext");if(addTodo(i.value)){i.value="";$("#tmsg").textContent=""}else if(i.value.trim())$("#tmsg").textContent="That book is already on your list."};
$("#tadd").onclick=doAdd;
$("#ttext").onkeydown=e=>{if(e.key==="Enter")doAdd()};
$("#todoList").onchange=e=>{const i=e.target.dataset.c;if(i!==undefined){todos[i].d=e.target.checked;saveT();renderTodos()}};
$("#todoList").onclick=e=>{const i=e.target.dataset.d;if(i!==undefined){todos.splice(i,1);saveT();renderTodos()}};
$("#tfilters").onclick=e=>{const f=e.target.dataset.f;if(f){tf=f;renderTodos()}};
$("#tclear").onclick=()=>{todos=todos.filter(x=>!x.d);saveT();renderTodos()};
$("#listGrid").innerHTML=lists.map((l,i)=>`<div class="list-card"><h3>${l.n}</h3><div class="meta">${l.i}</div><ul>${l.b.map(x=>`<li>${x}</li>`).join("")}</ul><button class="btn" data-l="${i}" type="button" style="margin-top:.8rem">+ Add all to my list</button></div>`).join("");
$("#listGrid").onclick=e=>{const i=e.target.dataset.l;if(i!==undefined)lists[i].b.forEach(x=>addTodo(x))};
renderTodos();

/* Community */
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let reviews=store.get("bn_reviews")||[
{n:"Sara",b:"Project Hail Mary",r:5,t:"Funny, clever and surprisingly emotional. I finished it in two days!",l:12},
{n:"Omar",b:"The Silent Patient",r:4,t:"The twist worked on me. Did anyone guess it before the end?",l:7},
{n:"Lina",b:"Pride and Prejudice",r:5,t:"A reread that gets better every time. Elizabeth is timeless.",l:9}];
$("#rb").innerHTML=books.map(b=>`<option>${b.t}</option>`).join("");
function renderReviews(){
  $("#reviewList").innerHTML=reviews.map((v,i)=>`<div class="rev"><div class="top"><b>${esc(v.n)}</b><span class="st">${"★".repeat(v.r)}${"☆".repeat(5-v.r)}</span></div><p>${esc(v.t)}</p><button class="like" data-i="${i}" type="button">👍 Helpful (${v.l})</button></div>`).join("");
}
$("#rsend").onclick=()=>{
  const n=$("#rn").value.trim()||"Anonymous",t=$("#rt").value.trim();
  if(!t){$("#rmsg").textContent=" Please write something first.";return}
  reviews.unshift({n,b:$("#rb").value,r:+$("#rr").value,t,l:0});
  store.set("bn_reviews",reviews);$("#rt").value="";$("#rmsg").textContent=" Thanks for sharing!";renderReviews();
};
$("#reviewList").onclick=e=>{const i=e.target.dataset.i;if(i!==undefined){reviews[i].l++;store.set("bn_reviews",reviews);renderReviews()}};
renderReviews();
/* Recommendations */
const picked=new Set();
function renderRecs(list,title){
  $("#recTitle").textContent=title||"Your matches";
  $("#recEmpty").hidden=list.length>0;
  $("#recGrid").innerHTML=list.map(b=>card(b).replace('<p style="margin:.5rem 0 0">',`<p class="meta" style="margin:.5rem 0 0">Because you like ${b.g}</p><p style="margin:.3rem 0 0">`)).join("");
}
function drawInterests(){
  $("#interests").innerHTML=genres.slice(1).map(g=>`<button class="chip ${picked.has(g)?'on':''}" data-g="${g}" type="button">${g}</button>`).join("");
  renderRecs(books.filter(b=>picked.has(b.g)).sort((a,b)=>b.r-a.r));
}
$("#interests").onclick=e=>{const g=e.target.dataset.g;if(g){picked.has(g)?picked.delete(g):picked.add(g);drawInterests()}};
$("#surprise").onclick=()=>{picked.clear();drawInterests();const b=books[Math.floor(Math.random()*books.length)];renderRecs([b],"Your surprise pick")};
drawInterests();
/* Favorites */
function renderFavs(){
  const l=books.filter(b=>favs.includes(b.t));
  $("#favGrid").innerHTML=l.map(card).join("");
  $("#favEmpty").hidden=l.length>0;
  $("#favCount").textContent=l.length+(l.length===1?" book":" books");
}
document.addEventListener("click",e=>{
  const h=e.target.closest("[data-fav]");if(!h)return;
  const t=h.dataset.fav,i=favs.indexOf(t);
  i>-1?favs.splice(i,1):favs.push(t);
  try{localStorage.setItem("bn_favs",JSON.stringify(favs))}catch(x){}
  renderFavs();
  document.querySelectorAll("[data-fav]").forEach(b=>{const on=favs.includes(b.dataset.fav);b.textContent=on?"♥":"♡";b.classList.toggle("on",on)});
});
renderFavs();

const pages=["home","discover","trending","lists","community","recommendations","favorites"];
function route(){
  const p=pages.includes(location.hash.slice(1))?location.hash.slice(1):"home";
  pages.forEach(x=>$("#"+x).classList.toggle("on",x===p));
  document.querySelectorAll("nav a").forEach(a=>a.classList.toggle("on",a.dataset.p===p));
  scrollTo(0,0);
}
addEventListener("hashchange",route);
renderAll();route();