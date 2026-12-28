import{h as fe,p as ge,a as pe}from"./htm.module-QoCR7GgN.js";(function(){const{h:O,render:D}=ge,{useState:g,useEffect:C,useCallback:G,useRef:L}=pe,s=fe.bind(O),H=new Date().getFullYear();function P(){return s`<a href="/" style=${{textDecoration:"none",display:"inline-block",verticalAlign:"middle"}}>
      <img src="/static/images/eneji-stats-branding.png" alt="EnejiStats" class="eneji-logo-img"/>
    </a>`}function V(){const[a,t]=g(!1);return s`
      <header class="site-header">
        <div class="header-stripe"/>
        <div class="header-inner">
          <${P}/>
          <nav class="nav-desktop">
            <a href="/">Home</a><a href="/about">About</a><a href="/livescore">Livescore</a>
            <div class="dropdown">
              <a href="#" class="active">Stats Area <i class="fas fa-chevron-down" style="font-size:0.65rem"/></a>
              <div class="dropdown-menu">
                <a href="/browse">Browse</a>
              </div>
            </div>
            <a href="/leaderboard">Leaderboard</a>
            <a href="/competitions">Competitions & Trials</a>
            <a href="/pricing">Pricing</a>
            <a href="/contact">Contact</a>
            <a href="/register" class="btn-nav">Register / Sign In</a>
          </nav>
          <button class="hamburger" onClick=${()=>t(!0)}><span/><span/><span/></button>
        </div>
        <div class=${"mobile-nav"+(a?" open":"")}>
          <div class="mobile-nav-top">
            <${P}/><button class="close-btn" onClick=${()=>t(!1)}><i class="fas fa-times"/></button>
          </div>
          <a href="/" onClick=${()=>t(!1)}>Home</a>
          <a href="/about" onClick=${()=>t(!1)}>About</a>
          <a href="/livescore" onClick=${()=>t(!1)}>Livescore</a>
          <a href="/browse" class="active" onClick=${()=>t(!1)}>Browse</a>
          <a href="/leaderboard" onClick=${()=>t(!1)}>Leaderboard</a>
          <a href="/competitions" onClick=${()=>t(!1)}>Competitions & Trials</a>
          <a href="/pricing" onClick=${()=>t(!1)}>Pricing</a>
          <a href="/contact" onClick=${()=>t(!1)}>Contact</a>
          <a href="/register" style="color:var(--gold);font-weight:700" onClick=${()=>t(!1)}>Register / Sign In</a>
        </div>
      </header>`}function M(){return s`<footer class="site-footer">
      <div class="footer-grid">
        <div class="footer-col">
          <${P}/>
          <p style="margin-top:0.75rem">Nigeria's trusted football data platform. Tracking talent with precision, integrity and reliability.</p>
        </div>
        <div class="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li><li><a href="/about">About</a></li><li><a href="/livescore">Livescore</a></li>
            <li><a href="/pricing">Pricing</a></li><li><a href="/leaderboard">Leaderboard</a></li>
            <li><a href="/contact">Contact</a></li><li><a href="/register">Register</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>For Users</h4>
          <ul>
            <li><a href="/browse">Player Stats</a></li><li><a href="/browse?type=clubs">Club Stats</a></li>
            <li><a href="/register?role=dco">Become a Data Scout</a></li>
            <li><a href="/register?role=scout">Become a Scout</a></li>
            <li><a href="/register?role=agent">Agent Programme</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Connect</h4>
          <ul>
            <li><a href="mailto:enejistats@gmail.com"><i class="fas fa-envelope" style="width:16px"/> enejistats@gmail.com</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${H} EnejiStats. All rights reserved.</span>
        <span><a href="/terms-privacy">Terms</a> · <a href="/privacy-terms">Privacy</a> · <a href="/cookies">Cookies</a></span>
      </div>
    </footer>`}const Y={nigeria:"ng",ghana:"gh",senegal:"sn",cameroon:"cm",kenya:"ke",egypt:"eg",morocco:"ma",algeria:"dz",tunisia:"tn","south africa":"za",zambia:"zm",zimbabwe:"zw",uganda:"ug",tanzania:"tz",rwanda:"rw",mali:"ml",benin:"bj",togo:"tg","ivory coast":"ci","côte d'ivoire":"ci","burkina faso":"bf",guinea:"gn","sierra leone":"sl",liberia:"lr",gambia:"gm",ethiopia:"et",sudan:"sd",angola:"ao",mozambique:"mz",congo:"cg","democratic republic of the congo":"cd",brazil:"br",england:"gb",france:"fr",germany:"de",spain:"es",portugal:"pt"};function T(a){const t=a.countryCode||a.country_code;if(t)return String(t).toLowerCase();const c=(a.nationality||a.country||"").toLowerCase().trim();return Y[c]||""}function k(a){return a==null||a===""?0:a}function J(a){const t=a.stats||a.statistics||{},c=(a.position||"").toLowerCase(),i=(...f)=>{for(const r of f)if(t[r]!==void 0)return t[r];return 0};let l;return c.includes("forward")||c.includes("attacker")||c.includes("striker")?l=[["Goals",i("goals")],["Assists",i("assists")],["On target",i("shots_on_target","shotsOnTarget")],["Off target",i("shots_off_target","shotsOffTarget")]]:c.includes("midfield")?l=[["Assists",i("assists")],["Short pass",`${k(i("successful_short_passes","successfulShortPasses"))}/${k(i("unsuccessful_short_passes","unsuccessfulShortPasses"))}`],["Long pass",`${k(i("successful_long_passes","successfulLongPasses"))}/${k(i("unsuccessful_long_passes","unsuccessfulLongPasses"))}`],["Crosses",i("successful_crosses","successfulCrosses")]]:c.includes("defend")?l=[["Tackles",`${k(i("tackles_won","tacklesWon"))}/${k(i("tackles_lost","tacklesLost"))}`],["Interceptions",i("interceptions")],["Clearances",i("clearances")],["Yellow cards",i("yellow_cards","yellowCards")]]:c.includes("keeper")||c.includes("goal")?l=[["Saves",i("saves")],["Clean sheets",i("clean_sheets","cleanSheets")],["Conceded",i("goals_conceded","goalsConceded")],["Penalty saves",i("penalty_saves","penaltySaves")]]:l=[["Matches",i("matches")]],s`${l.map(([f,r])=>s`<span class="player-stat"><strong>${f}:</strong> ${r}</span>`)}`}function Q({player:a}){const t=a.name||a.fullName||"Unknown Player",c=a.player_id||a.user_id||a.id||a._id,i=a.photo_url||a.photo||"",l=a.club||a.current_club||a.currentClub||"Free Agent",f=a.nationality||a.country||"—",r=T(a),h=t.split(" ").map(d=>d[0]).join("").slice(0,2).toUpperCase();return s`<a href=${"/players/"+encodeURIComponent(c)} class="card player-card">
      <div class="card-body">
        <div class="card-top">
           <div class="card-avatar player-photo">
            ${i?s`<img src=${i} alt=${t} onError=${d=>{d.target.style.display="none"}}/>`:h}
          </div>
        </div>
        <div class="card-name">
          ${t}
          ${a.verified&&s`<i class="fas fa-circle-check verified-tick" title="Verified"/>`}
        </div>
        <div class="card-meta"><i class="fas fa-user-tag"/> ${a.position||"—"} · ${a.age||"—"} yrs</div>
        <div class="card-meta"><i class="fas fa-shield-halved"/> ${l}</div>
        <div class="card-meta">
          ${r&&s`<img class="country-flag" src=${"https://flagcdn.com/16x12/"+r+".png"} alt=${f+" flag"} onError=${d=>d.target.style.display="none"}/>`}${f}
        </div>
        <div class="player-stats-preview">${J(a)}</div>
      </div>
      <div class="card-footer-row">
        <span>View Profile</span>
        <i class="fas fa-arrow-right"/>
      </div>
    </a>`}function W({club:a}){var p,u,v,$;const t=a.name||a.club_name||"Unknown Club",c=a.id||a._id,i=a.badge_url||a.badge||a.logo_url||a.logo,l=a.country||a.nationality||"",f=T({country:l}),r=[a.city,a.state||a.region,a.lga||a.local_area].filter(Boolean).join(", ")||"—",h=($=(v=(u=(p=a.squad_size)!=null?p:a.squadSize)!=null?u:a.player_count)!=null?v:a.players_count)!=null?$:0,d=t[0].toUpperCase();return s`<a href=${"/clubs/"+encodeURIComponent(c)} class="card">
      <div class="card-body">
        <div class="card-top">
          <div class="card-avatar" style="border-radius:8px">
            ${i?s`<img src=${i} alt=${t} onError=${y=>y.target.style.display="none"}/>`:d}
          </div>
        </div>
        <div class="card-name">
          ${t}
          ${a.verified&&s`<i class="fas fa-circle-check verified-tick"/>`}
        </div>
        <div class="card-meta"><i class="fas fa-location-dot"/> ${r}</div>
        <div class="card-meta"><i class="fas fa-users"/> ${h} players registered</div>
        <div class="card-meta"><i class="fas fa-layer-group"/> ${a.category||a.league||"—"}</div>
        ${l&&s`<div class="card-meta">
          ${f&&s`<img class="country-flag" src=${"https://flagcdn.com/16x12/"+f+".png"} alt=${l+" flag"} onError=${y=>y.target.style.display="none"}/>`}${l}
        </div>`}
      </div>
      <div class="card-footer-row">
        <span>View Club</span>
        <i class="fas fa-arrow-right"/>
      </div>
    </a>`}function K(){return s`<div class="card" style="pointer-events:none">
      <div class="card-body">
        <div class="skeleton" style="width:45px;height:45px;border-radius:50%;margin-bottom:0.75rem"/>
        <div class="skeleton" style="width:70%;height:18px;margin-bottom:0.5rem"/>
        <div class="skeleton" style="width:50%;height:14px;margin-bottom:0.4rem"/>
        <div class="skeleton" style="width:60%;height:14px;margin-bottom:0.4rem"/>
      </div>
    </div>`}const X=["All","Goalkeeper","Defender","Midfielder","Forward"];function Z(){const[a,t]=g([]);return C(()=>{let c=!1;const i=new AbortController;return fetch("/api/public/countries",{credentials:"include",signal:i.signal}).then(l=>l.ok?l.json():Promise.reject(new Error("countries request failed"))).then(l=>{if(c)return;const f=Array.isArray(l)?l:l.countries||l.data||[];t(f.map(r=>({code:r.code||r.v||r.value||r.id,name:r.name||r.l||r.label||r.code||r.v||r.value||r.id,regionLabel:r.region_label||"State / Region",subregionLabel:r.subregion_label||"LGA / Local Area"})).filter(r=>r.code&&r.name))}).catch(l=>{l.name!=="AbortError"&&t([])}),()=>{c=!0,i.abort()}},[]),a}function x(a){const[t,c]=g([]),[i,l]=g(!1),[f,r]=g("State / Region");return C(()=>{if(!a){c([]),r("State / Region");return}const h=new AbortController;return l(!0),fetch("/api/public/countries/"+encodeURIComponent(String(a).toUpperCase())+"/regions",{credentials:"include",signal:h.signal}).then(d=>d.ok?d.json():Promise.reject(new Error("regions request failed"))).then(d=>{const p=Array.isArray(d)?d:d.regions||[];c(p.map(u=>typeof u=="string"?u:(u==null?void 0:u.name)||(u==null?void 0:u.state)||(u==null?void 0:u.region)||"").filter(Boolean)),r(d.region_label||"State / Region")}).catch(d=>{d.name!=="AbortError"&&c([])}).finally(()=>{h.signal.aborted||l(!1)}),()=>h.abort()},[a]),[t,i,f]}function ee(a,t){const[c,i]=g([]),[l,f]=g(!1),[r,h]=g("LGA / Local Area");return C(()=>{if(!a||!t){i([]),h("LGA / Local Area");return}const d=new AbortController;return f(!0),fetch("/api/public/countries/"+encodeURIComponent(String(a).toUpperCase())+"/regions/"+encodeURIComponent(t)+"/subregions",{credentials:"include",signal:d.signal}).then(p=>p.ok?p.json():Promise.reject(new Error("subregions request failed"))).then(p=>{const u=Array.isArray(p)?p:p.subregions||[];i(u.map(v=>typeof v=="string"?v:(v==null?void 0:v.name)||(v==null?void 0:v.lga)||(v==null?void 0:v.subregion)||"").filter(Boolean)),h(p.subregion_label||"LGA / Local Area")}).catch(p=>{p.name!=="AbortError"&&i([])}).finally(()=>{d.signal.aborted||f(!1)}),()=>d.abort()},[a,t]),[c,l,r]}function ae(){const[a,t]=g("players"),[c,i]=g([]),[l,f]=g(!0),[r,h]=g(1),[d,p]=g(1),[u,v]=g(""),[$,y]=g([]),[se,w]=g(!1),[E,j]=g(!1),[o,_]=g({position:"All",country:"",state:"All",lga:"All",gender:"All",verified:"All"}),te=Z(),[ie,re,q]=x(o.country),[oe,le,F]=ee(o.country,o.state==="All"?"":o.state),ne=L(),B=L(),S=L(0),R=async e=>{const n=await fetch(e,{headers:{Accept:"application/json"}});if(!n.ok)throw new Error("Request failed ("+n.status+")");return n.json()},I=(e,n)=>{if(Array.isArray(e))return e;for(const b of n)if(Array.isArray(e&&e[b]))return e[b];return[]};C(()=>{new URLSearchParams(window.location.search).get("type")==="clubs"&&t("clubs")},[]);const N=G(async()=>{const e=++S.current;f(!0);try{let n;if(a==="players"){const m=new URLSearchParams({page:r,limit:12});o.position&&o.position!=="All"&&m.set("position",o.position),o.country&&m.set("country",o.country),o.state&&o.state!=="All"&&m.set("state",o.state),o.lga&&o.lga!=="All"&&m.set("lga",o.lga),o.verified==="true"&&m.set("verified","true"),u&&m.set("q",u),n="/api/public/players?"+m}else{const m=new URLSearchParams({page:r,limit:12});o.country&&m.set("country",o.country),o.state&&o.state!=="All"&&m.set("state",o.state),o.lga&&o.lga!=="All"&&m.set("lga",o.lga),u&&m.set("q",u),n="/api/public/clubs?"+m}const b=await R(n);if(e!==S.current)return;i(I(b,["data","players","clubs"]));const A=Number(b.pages||b.total_pages||b.totalPages||1);p(Number.isFinite(A)&&A>0?A:1)}catch(n){console.error(n),e===S.current&&(i([]),p(1))}finally{e===S.current&&f(!1)}},[a,r,o,u]);C(()=>{h(1)},[a,o,u]),C(()=>{N()},[N]);const ce=e=>{const n=e.target.value;if(v(n),clearTimeout(B.current),n.length<2){y([]),w(!1);return}B.current=setTimeout(async()=>{try{const[b,A]=await Promise.all([R("/api/public/players?q="+encodeURIComponent(n)+"&limit=5"),R("/api/public/clubs?q="+encodeURIComponent(n)+"&limit=3")]),m=I(b,["data","players"]).map(z=>({...z,_type:"player"})),ue=I(A,["data","clubs"]).map(z=>({...z,_type:"club"}));y([...m,...ue]),w(!0)}catch{w(!1)}},300)},U=(e,n)=>_(b=>({...b,[e]:n})),de=()=>s`<div>
      <div class="sidebar-head">Filters <button style="background:none;border:none;color:var(--muted);cursor:pointer;font-size:0.8rem" onClick=${()=>_({position:"All",country:"",state:"All",lga:"All",gender:"All",verified:"All"})}>Reset</button></div>
      <div class="filter-group"><label class="filter-label">Country</label><select class="filter-select" value=${o.country} onChange=${e=>_(n=>({...n,country:e.target.value,state:"All",lga:"All"}))}><option value="">All Countries</option>${te.map(e=>s`<option key=${e.code} value=${String(e.code).toUpperCase()}>${e.name}</option>`)}</select></div>
      <div class="filter-group"><label class="filter-label">${q}</label><select class="filter-select" value=${o.state} disabled=${!o.country||re} onChange=${e=>_(n=>({...n,state:e.target.value,lga:"All"}))}><option value="All">All ${q}s</option>${ie.map(e=>s`<option key=${e} value=${e}>${e}</option>`)}</select></div>
      <div class="filter-group"><label class="filter-label">${F}</label><select class="filter-select" value=${o.lga} disabled=${!o.state||o.state==="All"||le} onChange=${e=>U("lga",e.target.value)}><option value="All">All ${F}s</option>${oe.map(e=>s`<option key=${e} value=${e}>${e}</option>`)}</select></div>
      ${a==="players"&&s`<div class="filter-group">
        <label class="filter-label">Position</label>
        <select class="filter-select" value=${o.position} onChange=${e=>U("position",e.target.value)}>
          ${X.map(e=>s`<option key=${e} value=${e}>${e}</option>`)}
        </select>
      </div>`}
      <div class="filter-group">
        <label class="filter-label">Verified Only</label>
        <select class="filter-select" value=${o.verified} onChange=${e=>U("verified",e.target.value)}>
          <option value="All">All</option>
          <option value="true">Verified ✓</option>
        </select>
      </div>
    </div>`;return s`<div>
      <${V}/>
      <div class="hero-strip">
        <h1><i class="fas fa-search"/> Browse Players & Clubs</h1>
        <p>Discover verified football talent across Nigeria and Africa</p>
      </div>

      <div class="search-bar">
        <div class="search-wrap">
          <div class="search-input-row">
            <i class="fas fa-search"/>
            <input
              ref=${ne}
              type="text"
              placeholder="Search players or clubs…"
              value=${u}
              onInput=${ce}
              onFocus=${()=>$.length>0&&w(!0)}
              onBlur=${()=>setTimeout(()=>w(!1),200)}
            />
            ${u&&s`<button style="background:none;border:none;color:var(--muted);cursor:pointer" onClick=${()=>{v(""),y([]),w(!1)}}>
              <i class="fas fa-times"/>
            </button>`}
          </div>
          <div class=${"typeahead"+(se?" active":"")}>
            ${$.filter(e=>e._type==="player").length>0&&s`<div class="typeahead-header">Players</div>`}
            ${$.filter(e=>e._type==="player").map(e=>s`<div key=${e.id||e._id} class="typeahead-item" onClick=${()=>window.location.href="/players/"+encodeURIComponent(e.id||e._id)}>
              <div class="ta-avatar">${(e.name||e.fullName||"?")[0]}</div>
              <div><div class="ta-name">${e.name||e.fullName||"Unknown Player"}</div><div class="ta-meta">${e.position||""} · ${e.club||e.currentClub||e.current_club||""}</div></div>
            </div>`)}
            ${$.filter(e=>e._type==="club").length>0&&s`<div class="typeahead-header">Clubs</div>`}
            ${$.filter(e=>e._type==="club").map(e=>s`<div key=${e.id||e._id} class="typeahead-item" onClick=${()=>window.location.href="/clubs/"+encodeURIComponent(e.id||e._id)}>
              <div class="ta-avatar" style="border-radius:4px">${(e.name||e.club_name||"?")[0]}</div>
              <div><div class="ta-name">${e.name||e.club_name||"Unknown Club"}</div><div class="ta-meta">${e.city||e.state||e.region||""}</div></div>
            </div>`)}
            ${$.length===0&&s`<div style="padding:1rem;color:var(--muted);font-size:0.9rem">No results found</div>`}
          </div>
        </div>
      </div>

      <div class="main-wrap">
        <!-- SIDEBAR desktop -->
        <div class=${"sidebar"+(E?" mobile-active":"")}>
          <${de}/>
        </div>
        ${E&&s`<div class="sidebar-overlay active" onClick=${()=>j(!1)}/>`}

        <div>
          <button class="filter-toggle" onClick=${()=>j(!0)}>
            <i class="fas fa-sliders"/> Filters
          </button>
          <div class="tab-bar">
            <button class=${"tab-btn"+(a==="players"?" active":"")} onClick=${()=>t("players")}>
              <i class="fas fa-user"/> Players
            </button>
            <button class=${"tab-btn"+(a==="clubs"?" active":"")} onClick=${()=>t("clubs")}>
              <i class="fas fa-shield-halved"/> Clubs
            </button>
          </div>

          ${l?s`<div class="results-grid">${Array(9).fill(0).map((e,n)=>s`<${K} key=${n}/>`)}</div>`:c.length===0?s`<div class="empty-state"><i class="fas fa-search"/><h3>No results found</h3><p>Try adjusting your filters or search term.</p></div>`:s`<div class="results-grid">
              ${a==="players"?c.map(e=>s`<${Q} key=${e.id} player=${e}/>`):c.map(e=>s`<${W} key=${e.id} club=${e}/>`)}
            </div>`}

          ${!l&&d>1&&s`<div class="pagination">
            <button class="page-btn" disabled=${r===1} onClick=${()=>h(e=>e-1)}><i class="fas fa-chevron-left"/></button>
            ${Array.from({length:Math.min(d,7)},(e,n)=>{const b=n+1;return s`<button key=${b} class=${"page-btn"+(b===r?" active":"")} onClick=${()=>h(b)}>${b}</button>`})}
            <button class="page-btn" disabled=${r===d} onClick=${()=>h(e=>e+1)}><i class="fas fa-chevron-right"/></button>
          </div>`}

          <div class="paywall-hint">
            <i class="fas fa-lock"/> <strong>Full stats and contact details</strong> are visible to registered users.
            <a href="/register"> Create a free account</a> or <a href="/pricing"> upgrade your plan</a> to unlock everything.
          </div>
        </div>
      </div>
      <${M}/>
    </div>`}D(s`<${ae}/>`,document.getElementById("app"))})();
