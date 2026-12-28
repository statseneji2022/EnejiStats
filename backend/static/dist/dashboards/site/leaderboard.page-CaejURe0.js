import{h as he,p as be,a as ve}from"./htm.module-QoCR7GgN.js";(function(){const{h:W,render:K}=be,{useState:l,useEffect:L,useMemo:V}=ve,t=he.bind(W),J=new Date().getFullYear();function F(){return t`<a href="/" style=${{textDecoration:"none",display:"inline-block",verticalAlign:"middle"}}>
      <img src="/static/images/eneji-stats-branding.png" alt="EnejiStats" class="eneji-logo-img"/>
    </a>`}function Q(){const[a,s]=l(!1);return t`<header class="site-header">
      <div class="header-stripe"/>
      <div class="header-inner">
        <${F}/>
        <nav class="nav-desktop">
          <a href="/">Home</a><a href="/about">About</a><a href="/livescore">Livescore</a>
          <div class="dropdown">
            <a href="#">Stats Area <i class="fas fa-chevron-down" style="font-size:0.65rem"/></a>
            <div class="dropdown-menu"><a href="/browse">Browse</a></div>
          </div>
          <a href="/leaderboard" class="active">Leaderboard</a>
          <a href="/competitions">Competitions & Trials</a>
          <a href="/pricing">Pricing</a><a href="/contact">Contact</a>
          <a href="/register" class="btn-nav">Register / Sign In</a>
        </nav>
        <button class="hamburger" onClick=${()=>s(!0)}><span/><span/><span/></button>
      </div>
      <div class=${"mobile-nav"+(a?" open":"")}>
        <div class="mobile-nav-top"><${F}/><button class="close-btn" onClick=${()=>s(!1)}><i class="fas fa-times"/></button></div>
        <a href="/" onClick=${()=>s(!1)}>Home</a>
        <a href="/about" onClick=${()=>s(!1)}>About</a>
        <a href="/livescore" onClick=${()=>s(!1)}>Livescore</a>
        <a href="/browse" onClick=${()=>s(!1)}>Browse</a>
        <a href="/leaderboard" class="active" onClick=${()=>s(!1)}>Leaderboard</a>
        <a href="/competitions" onClick=${()=>s(!1)}>Competitions & Trials</a>
        <a href="/pricing" onClick=${()=>s(!1)}>Pricing</a>
        <a href="/contact" onClick=${()=>s(!1)}>Contact</a>
        <a href="/register" style="color:var(--gold);font-weight:700" onClick=${()=>s(!1)}>Register / Sign In</a>
      </div>
    </header>`}function Y(){return t`<footer class="site-footer">
      <div class="footer-grid">
        <div class="footer-col">
          <${F}/>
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
        <div class="footer-col"><h4>For Users</h4><ul>
          <li><a href="/browse">Player Stats</a></li><li><a href="/browse?type=clubs">Club Stats</a></li>
          <li><a href="/register?role=dco">Become a Data Scout</a></li>
          <li><a href="/register?role=scout">Become a Scout</a></li>
        </ul></div>
        <div class="footer-col"><h4>Connect</h4><ul>
          <li><a href="mailto:enejistats@gmail.com"><i class="fas fa-envelope" style="width:16px"/> enejistats@gmail.com</a></li>
          <li><span style="color:var(--muted)"><i class="fas fa-location-dot" style="width:16px"/> Lagos, Nigeria</span></li>
        </ul></div>
      </div>
      <div class="footer-bottom">
        <span>© ${J} EnejiStats. All rights reserved.</span>
        <span><a href="/terms-privacy">Terms</a> · <a href="/privacy-terms">Privacy</a> · <a href="/cookies">Cookies</a></span>
      </div>
    </footer>`}const Z=["All","Goalkeeper","Defender","Midfielder","Forward"];function X({rank:a}){return t`<span class=${"rank-medal "+(a===1?"rank-1":a===2?"rank-2":a===3?"rank-3":"rank-other")}>${a}</span>`}function x({trend:a}){return a==="up"?t`<i class="fas fa-arrow-up trend-up" title="Moving up"/>`:a==="down"?t`<i class="fas fa-arrow-down trend-down" title="Moving down"/>`:t`<i class="fas fa-minus trend-same" title="No change"/>`}function ee(){const[a,s]=l([]);return L(()=>{let u=!1;const g=new AbortController;return fetch("/api/public/countries",{credentials:"include",signal:g.signal}).then(i=>i.ok?i.json():Promise.reject(new Error("countries request failed"))).then(i=>{if(u)return;const v=Array.isArray(i)?i:i.countries||i.data||[];s(v.map(o=>({code:o.code||o.v||o.value||o.id,name:o.name||o.l||o.label||o.code||o.v||o.value||o.id,regionLabel:o.region_label||"State / Region",subregionLabel:o.subregion_label||"LGA / Local Area"})).filter(o=>o.code&&o.name))}).catch(i=>{i.name!=="AbortError"&&s([])}),()=>{u=!0,g.abort()}},[]),a}function ae(a){const[s,u]=l([]),[g,i]=l(!1),[v,o]=l("State / Region");return L(()=>{if(!a){u([]),o("State / Region");return}const $=new AbortController;return i(!0),fetch("/api/public/countries/"+encodeURIComponent(String(a).toUpperCase())+"/regions",{credentials:"include",signal:$.signal}).then(n=>n.ok?n.json():Promise.reject(new Error("regions request failed"))).then(n=>{const c=Array.isArray(n)?n:n.regions||[];u(c.map(d=>typeof d=="string"?d:(d==null?void 0:d.name)||(d==null?void 0:d.state)||(d==null?void 0:d.region)||"").filter(Boolean)),o(n.region_label||"State / Region")}).catch(n=>{n.name!=="AbortError"&&u([])}).finally(()=>{$.signal.aborted||i(!1)}),()=>$.abort()},[a]),[s,g,v]}function te(a,s){const[u,g]=l([]),[i,v]=l(!1),[o,$]=l("LGA / Local Area");return L(()=>{if(!a||!s){g([]),$("LGA / Local Area");return}const n=new AbortController;return v(!0),fetch("/api/public/countries/"+encodeURIComponent(String(a).toUpperCase())+"/regions/"+encodeURIComponent(s)+"/subregions",{credentials:"include",signal:n.signal}).then(c=>c.ok?c.json():Promise.reject(new Error("subregions request failed"))).then(c=>{const d=Array.isArray(c)?c:c.subregions||[];g(d.map(p=>typeof p=="string"?p:(p==null?void 0:p.name)||(p==null?void 0:p.lga)||(p==null?void 0:p.subregion)||"").filter(Boolean)),$(c.subregion_label||"LGA / Local Area")}).catch(c=>{c.name!=="AbortError"&&g([])}).finally(()=>{n.signal.aborted||v(!1)}),()=>n.abort()},[a,s]),[u,i,o]}function se(){var D;const[a,s]=l("players"),[u,g]=l("all_time"),[i,v]=l("All"),[o,$]=l("All"),[n,c]=l([]),[d,p]=l([]),[h,_]=l(null),[M,N]=l(!0),[k,T]=l(1),[$e,le]=l(1),[y,ie]=l(""),[f,B]=l("All"),[m,I]=l("All"),oe=ee(),[re,ne,ce]=ae(y),[de,pe,ue]=te(y,f==="All"?"":f),[G,H]=l(""),[fe,ge]=l(0),j=10;L(()=>{(async()=>{N(!0);try{const r=new URLSearchParams({period:u,limit:50});y&&r.set("country",y),f!=="All"&&r.set("state",f),m!=="All"&&r.set("lga",m),i!=="All"&&r.set("position",i);const R=b=>fetch(b).then(w=>{if(!w.ok)throw new Error("HTTP "+w.status);return w.json()}),S=(b,w)=>Array.isArray(b)?b:b&&Array.isArray(b.data)?b.data:b&&Array.isArray(b[w])?b[w]:[],[A,C,E]=await Promise.allSettled([R("/api/public/leaderboard/players?"+r),R("/api/public/leaderboard/clubs?"+r),R("/api/public/leaderboard/spotlight")]);A.status==="fulfilled"?(c(S(A.value,"players")),le(A.value&&A.value.pages||1)):c([]),p(C.status==="fulfilled"?S(C.value,"clubs"):[]);const P=E.status==="fulfilled"?E.value&&E.value.player||E.value:null;_(P&&typeof P=="object"&&(P.id||P.name)?P:null),H(A.status==="rejected"||C.status==="rejected"?"The leaderboard could not be loaded. Check your connection and try again.":"")}catch{c([]),p([]),_(null),H("The leaderboard could not be loaded. Check your connection and try again.")}finally{N(!1)}})()},[u,i,y,f,m,fe]);const q=a==="players"?n:d,O=V(()=>{let e=q;return a==="players"&&i!=="All"&&(e=e.filter(r=>r.position===i)),f!=="All"&&(e=e.filter(r=>r.state===f)),m!=="All"&&(e=e.filter(r=>r.lga===m)),e},[q,a,i,f,m]),z=O.slice((k-1)*j,k*j),U=Math.max(1,Math.ceil(O.length/j));return L(()=>T(1),[a,i,y,f,m,u]),t`<div>
      <${Q}/>
      <section class="hero">
        <h1><i class="fas fa-trophy" style="color:var(--gold)"/> Live Leaderboard</h1>
        <p>Real-time rankings based on verified match data — updated after every approved report</p>
        <span class="live-badge">Live Rankings</span>
      </section>
      ${G&&t`<div role="alert" style="max-width:1100px;margin:1rem auto 0;padding:0.85rem 1rem;border:1px solid rgba(248,113,113,.45);background:rgba(127,29,29,.35);color:#fecaca;border-radius:10px;display:flex;gap:0.75rem;align-items:center;justify-content:space-between;flex-wrap:wrap">
        <span><i class="fas fa-triangle-exclamation"/> ${G}</span>
        <button type="button" class="btn-gold" style="padding:0.4rem 0.9rem" onClick=${()=>ge(e=>e+1)}>Try again</button>
      </div>`}

      <div class="filter-bar">
        <div class="filters-inner">
          <select class="filter-select" value=${u} onChange=${e=>{g(e.target.value)}}>
            <option value="all_time">All Time</option>
            <option value="monthly">This Month</option>
            <option value="weekly">This Week</option>
          </select>
          <select class="filter-select" value=${y} onChange=${e=>{ie(e.target.value),B("All"),I("All")}}>
            <option value="">All Countries</option>${oe.map(e=>t`<option key=${e.code} value=${String(e.code).toUpperCase()}>${e.name}</option>`)}
          </select>
          <select class="filter-select" value=${f} disabled=${!y||ne} onChange=${e=>{B(e.target.value),I("All")}}>
            ${["All",...re].map(e=>t`<option key=${e} value=${e}>${e==="All"?"All "+ce+"s":e}</option>`)}
          </select>
          <select class="filter-select" value=${m} disabled=${!f||f==="All"||pe} onChange=${e=>I(e.target.value)}>
            ${["All",...de].map(e=>t`<option key=${e} value=${e}>${e==="All"?"All "+ue+"s":e}</option>`)}
          </select>
          ${a==="players"&&t`<select class="filter-select" value=${i} onChange=${e=>v(e.target.value)}>
            ${Z.map(e=>t`<option key=${e} value=${e}>${e==="All"?"All Positions":e}</option>`)}
          </select>`}
          <select class="filter-select" value=${o} onChange=${e=>$(e.target.value)}>
            <option value="All">All Competitions</option>
            <option value="npfl">NPFL</option>
            <option value="nwfl">NWFL</option>
            <option value="nfl">NLO</option>
          </select>
        </div>
      </div>

      <div class="content-area">
        <!-- SPOTLIGHT -->
        ${h&&t`<div class="spotlight-card">
          <div class="sp-avatar">${(h.name||"?")[0]}</div>
          <div style="flex:1;min-width:0">
            <div class="spotlight-badge"><i class="fas fa-star"/> Spotlight Player</div>
            <div class="spotlight-name">${h.name}</div>
            <div class="spotlight-meta">${h.position||""} · ${h.club||""} · ${h.state||""}</div>
            <div class="spotlight-stats">
              <div class="sp-stat"><div class="sp-stat-val">${h.rating||"—"}</div><div class="sp-stat-label">Rating</div></div>
              <div class="sp-stat"><div class="sp-stat-val">${(D=h.goals)!=null?D:"—"}</div><div class="sp-stat-label">Goals</div></div>
              <div class="sp-stat"><div class="sp-stat-val">${h.matches||"—"}</div><div class="sp-stat-label">Matches</div></div>
            </div>
          </div>
          <a href=${"/players/"+encodeURIComponent(h.id)} style="background:var(--gold);color:#0f172a;padding:0.6rem 1.2rem;border-radius:8px;font-weight:700;font-size:0.85rem;align-self:flex-start;white-space:nowrap">
            View Profile
          </a>
        </div>`}

        <div class="tab-bar">
          <button class=${"tab-btn"+(a==="players"?" active":"")} onClick=${()=>s("players")}>
            <i class="fas fa-user"/> Players
          </button>
          <button class=${"tab-btn"+(a==="clubs"?" active":"")} onClick=${()=>s("clubs")}>
            <i class="fas fa-shield-halved"/> Clubs
          </button>
        </div>

        ${M?t`<div class="lb-table-wrap">
          <table class="lb-table"><thead><tr><th>Rank</th><th>Name</th><th>State</th><th>Rating/Pts</th></tr></thead>
          <tbody>${Array(10).fill(0).map((e,r)=>t`<tr key=${r}><td colspan="4"><div class="skeleton" style="height:28px;margin:4px 0"/></td></tr>`)}</tbody></table>
        </div>`:t`
        <div class="lb-table-wrap">
          <table class="lb-table">
            <thead>
              <tr>
                <th style="width:60px">Rank</th>
                <th>${a==="players"?"Player":"Club"}</th>
                <th>${a==="players"?"Position":"State"}</th>
                ${a==="players"?t`<th>Goals</th><th>Assists</th><th>Matches</th>`:t`<th>Wins</th><th>GF</th><th>Squad</th>`}
                <th>${a==="players"?"Rating":"Points"}</th>
                <th>Trend</th>
                <th/>
              </tr>
            </thead>
            <tbody>
              ${z.map((e,r)=>{var A,C;const R=(k-1)*j+r+1,S=a==="players"?"/players/"+encodeURIComponent(e.id):"/clubs/"+encodeURIComponent(e.id);return t`<tr key=${e.id} onClick=${()=>window.location.href=S}>
                  <td><${X} rank=${e.rank||R}/></td>
                  <td>
                    <div class="player-cell">
                      <div class="player-avatar">${(e.name||"?")[0]}</div>
                      <div>
                        <div class="player-name">
                          ${e.name}
                          ${e.verified&&t`<i class="fas fa-circle-check verified-tick"/>`}
                        </div>
                        <div class="player-sub">${a==="players"?e.club:e.state}</div>
                      </div>
                    </div>
                  </td>
                  <td style="color:var(--muted)">${a==="players"?e.position:e.state}</td>
                  ${a==="players"?t`<td>${(A=e.goals)!=null?A:"—"}</td><td>${(C=e.assists)!=null?C:"—"}</td><td>${e.matches||"—"}</td>`:t`<td>${e.wins||"—"}</td><td>${e.goals_for||"—"}</td><td>${e.squad_size||"—"}</td>`}
                  <td><span class="rating-pill">${a==="players"?e.rating:e.points}</span></td>
                  <td><${x} trend=${e.trend||"same"}/></td>
                  <td><a href=${S} class="view-link">View →</a></td>
                </tr>`})}
              ${z.length===0&&t`<tr><td colspan="9" style="text-align:center;padding:2.5rem 1rem;color:var(--muted);cursor:default">
                <i class="fas fa-ranking-star" style="font-size:1.6rem;display:block;margin-bottom:0.6rem;color:var(--gold)"/>
                ${G?"Rankings are unavailable right now.":"No "+(a==="players"?"players":"clubs")+" are ranked for these filters yet."}
              </td></tr>`}
            </tbody>
          </table>
        </div>`}

        ${!M&&U>1&&t`<div class="pagination">
          <button class="page-btn" disabled=${k===1} onClick=${()=>T(e=>e-1)}><i class="fas fa-chevron-left"/></button>
          ${Array.from({length:U},(e,r)=>t`<button key=${r+1} class=${"page-btn"+(k===r+1?" active":"")} onClick=${()=>T(r+1)}>${r+1}</button>`)}
          <button class="page-btn" disabled=${k===U} onClick=${()=>T(e=>e+1)}><i class="fas fa-chevron-right"/></button>
        </div>`}

        <div class="cta-banner">
          <h2>Get on the Leaderboard</h2>
          <p>Register as a player or club and request verified match stats to start climbing the rankings.</p>
          <a href="/register" class="btn-gold"><i class="fas fa-user-plus"/> Register Free</a>
        </div>
      </div>
      <${Y}/>
    </div>`}K(t`<${se}/>`,document.getElementById("app"))})();
