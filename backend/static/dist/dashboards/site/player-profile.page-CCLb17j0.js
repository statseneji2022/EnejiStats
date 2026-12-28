import{h as je,p as Me,a as Le}from"./htm.module-QoCR7GgN.js";(function(){const{h:P,render:G}=Me,{useState:$,useEffect:F}=Le,i=je.bind(P),h=new Date().getFullYear(),o=(r,e,w=0)=>{for(const p of e)if(r&&r[p]!==void 0&&r[p]!==null&&r[p]!=="")return r[p];return w},f=r=>r&&(r.player_id||r.user_id||r.id||r._id),v=r=>[r&&(r.first_name||r.firstName),r&&(r.middle_name||r.middleName),r&&(r.last_name||r.lastName)].filter(Boolean).join(" ")||r&&r.name||"Player",n=r=>{let e=r;for(let w=0;w<4&&e&&typeof e=="object";w++){const p=e.player||e.profile||e.data||e.result;if(!p||p===e)break;e=p}return e},u=r=>{const e=n(r);return e&&typeof e=="object"&&!Array.isArray(e)?e:null},a=r=>{const e=n(r)||{};return{season:e.season_stats||e.seasonStats||e.season||e.stats||{},summary:e.summary_stats||e.summaryStats||e.summary||{},matches:e.match_stats||e.matchStats||e.match_data||e.matchData||e.matches||[]}},x=r=>{const e=u(r)||{},w=e.dob||e.date_of_birth||e.dateOfBirth||"";let p=e.age;if(p==null&&w){const j=new Date(w);Number.isNaN(j.getTime())||(p=Math.max(0,Math.floor((Date.now()-j.getTime())/(365.25*24*60*60*1e3))))}return{...e,player_id:e.player_id||e.user_id||e.id||e._id||"",user_id:e.user_id||e.player_id||e.id||e._id||"",preferred_position:e.preferred_position||e.preferredPosition||e.position||"",current_club:e.current_club||e.club||e.club_name||e.clubName||"Free Agent",playing_category:e.playing_category||e.playingCategory||e.player_category||e.playerCategory||e.category||"",player_level:e.player_level||e.playerLevel||e.playing_level||e.playingLevel||e.level||"",preferred_foot:e.preferred_foot||e.preferredFoot||"",jersey_number:e.jersey_number||e.jerseyNumber||"",secondary_positions:e.secondary_positions||e.secondaryPositions||[],age:p}},b=r=>{const e=String(r).toUpperCase().replace(/[_-]+/g," ");return e.includes("KEEPER")||["GK","G","GOALIE"].includes(e)?"Goalkeeper":e.includes("FORWARD")||e.includes("WINGER")||["ST","CF","SS","LW","RW","CAM","F","FW"].includes(e)?"Attacker":e.includes("MIDFIELD")||["CM","CDM","LM","RM","AM","MID"].includes(e)?"Midfielder":e.includes("DEFEN")||e.includes("BACK")||["CB","LB","RB","LWB","RWB","D"].includes(e)?"Defender":"Outfield"};function I(r,e,w){const p=o(e,["minutes_played_total","minutes_played"],0),k=[["fa-calendar-check","Matches Played",o(w,["matchesPlayed","matches_played","matches"],o(e,["matches","matches_played"],0))],["fa-clock","Minutes Played",p+"'"]];return r==="Goalkeeper"?k.concat([["fa-hands","Saves",o(e,["saves","shots_saved"],0)],["fa-list-check","Clean Sheets",o(e,["clean_sheets","cleanSheets"],0)],["fa-shield-halved","Goals Conceded",o(e,["goals_conceded","conceded"],0)],["fa-hand-paper","Penalty Saves",o(e,["penalty_saves","penalties_saved"],0)]]):r==="Defender"?k.concat([["fa-shield","Tackles Won",o(e,["tackles_won","successful_tackles"],0)],["fa-shield","Tackles Lost",o(e,["tackles_lost","unsuccessful_tackles"],0)],["fa-ban","Interceptions",o(e,["interceptions"],0)],["fa-arrow-up","Clearances",o(e,["clearances"],0)],["fa-square","Yellow Cards",o(e,["yellow_cards"],0)]]):r==="Midfielder"?k.concat([["fa-handshake","Assists",o(e,["assists","assists_total"],0)],["fa-right-left","Short Passes",o(e,["successful_short_passes","completed_short_passes"],0)+"/"+o(e,["unsuccessful_short_passes","incomplete_short_passes"],0)],["fa-arrows-up-down","Long Passes",o(e,["successful_long_passes","completed_long_passes"],0)+"/"+o(e,["unsuccessful_long_passes","incomplete_long_passes"],0)],["fa-crosshairs","Crosses",o(e,["successful_crosses","completed_crosses"],0)]]):k.concat([["fa-futbol","Goals",o(e,["goals","goals_scored"],0)],["fa-handshake","Assists",o(e,["assists","assists_total"],0)],["fa-bullseye","Shots On Target",o(e,["shots_on_target","on_target_shots"],0)],["fa-bullseye","Shots Off Target",o(e,["shots_off_target","off_target_shots"],0)]])}function M(){return i`<a href="/" style=${{textDecoration:"none",display:"inline-block",verticalAlign:"middle"}}>
       <img src="/static/images/eneji-stats-branding.png" alt="EnejiStats" class="eneji-logo-img"/>
    </a>`}function S(){const[r,e]=$(!1);return i`<header class="site-header">
      <div class="header-stripe"/>
      <div class="header-inner">
        <${M}/>
        <nav class="nav-desktop">
          <a href="/">Home</a><a href="/about">About</a><a href="/livescore">Livescore</a>
          <div class="dropdown">
            <a href="#" class="active">Stats Area <i class="fas fa-chevron-down" style="font-size:0.65rem"/></a>
            <div class="dropdown-menu"><a href="/browse">Browse</a></div>
          </div>
          <a href="/leaderboard">Leaderboard</a>
          <a href="/competitions">Competitions & Trials</a>
          <a href="/pricing">Pricing</a><a href="/contact">Contact</a>
          <a href="/register" class="btn-nav">Register / Sign In</a>
        </nav>
        <button class="hamburger" onClick=${()=>e(!0)}><span/><span/><span/></button>
      </div>
      <div class=${"mobile-nav"+(r?" open":"")}>
        <div class="mobile-nav-top"><${M}/><button class="close-btn" onClick=${()=>e(!1)}><i class="fas fa-times"/></button></div>
        <a href="/" onClick=${()=>e(!1)}>Home</a>
        <a href="/about" onClick=${()=>e(!1)}>About</a>
        <a href="/livescore" onClick=${()=>e(!1)}>Livescore</a>
        <a href="/browse" onClick=${()=>e(!1)}>Browse</a>
        <a href="/leaderboard" onClick=${()=>e(!1)}>Leaderboard</a>
        <a href="/competitions" onClick=${()=>e(!1)}>Competitions & Trials</a>
        <a href="/pricing" onClick=${()=>e(!1)}>Pricing</a>
        <a href="/contact" onClick=${()=>e(!1)}>Contact</a>
        <a href="/register" style="color:var(--gold);font-weight:700" onClick=${()=>e(!1)}>Register / Sign In</a>
      </div>
    </header>`}function E(){return i`<footer class="site-footer">
      <div class="footer-grid">
        <div class="footer-col">
          <${M}/>
          <p style="margin-top:0.75rem">Nigeria's trusted football data platform.</p>
        </div>
        <div class="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li><li><a href="/browse">Browse Players</a></li>
            <li><a href="/leaderboard">Leaderboard</a></li><li><a href="/pricing">Pricing</a></li>
            <li><a href="/contact">Contact</a></li><li><a href="/register">Register</a></li>
          </ul>
        </div>
        <div class="footer-col"><h4>For Users</h4><ul>
          <li><a href="/browse?type=clubs">Club Stats</a></li>
          <li><a href="/register?role=dco">Become a Data Scout</a></li>
          <li><a href="/register?role=scout">Become a Scout</a></li>
        </ul></div>
        <div class="footer-col"><h4>Connect</h4><ul>
          <li><a href="mailto:enejistats@gmail.com"><i class="fas fa-envelope" style="width:16px"/> enejistats@gmail.com</a></li>
          <li><span style="color:var(--muted)"><i class="fas fa-location-dot" style="width:16px"/> Lagos, Nigeria</span></li>
        </ul></div>
      </div>
      <div class="footer-bottom">
        <span>© ${h} EnejiStats. All rights reserved.</span>
        <span><a href="/terms-privacy">Terms</a> · <a href="/privacy-terms">Privacy</a></span>
      </div>
    </footer>`}function V(){var re,oe,le,ne,ce,de,fe,he,pe;const[r,e]=$(null),[w,p]=$({season:{},summary:{},matches:[]}),[j,k]=$(!0),[Y,N]=$(!1),[z,U]=$(!1),[L,W]=$("season"),[R,Q]=$(1),[D,ee]=$([]),[$e,ae]=$(!1),[X,ke]=$(1),Ce=6;F(()=>{const s=new URLSearchParams(window.location.search),l=window.location.pathname.split("/").filter(Boolean);let c=s.get("id")||(l[0]==="players"&&l[1]?decodeURIComponent(l[1]):null);(async()=>{k(!0);try{if(!c)try{const A=await fetch("/api/auth/me",{credentials:"include",cache:"no-store",headers:{Accept:"application/json"}});if(A.ok){const m=await A.json(),g=(m==null?void 0:m.user)||(m==null?void 0:m.data)||m;g&&f(g)&&(U(!0),c=f(g))}}catch{}if(!c){N(!0);return}const d=await fetch("/api/public/players/"+encodeURIComponent(c),{credentials:"include",cache:"no-store",headers:{Accept:"application/json"}});if(!d.ok)throw new Error("Public player profile request failed");const y=await d.json(),C=x(y);if(!C)throw new Error("Invalid player profile response");e(C),p(a(y));try{if((await fetch("/api/auth/me",{credentials:"include",cache:"no-store",headers:{Accept:"application/json"}})).ok){U(!0);const m=await fetch("/api/player/"+encodeURIComponent(c)+"/stats/summary",{credentials:"include",cache:"no-store",headers:{Accept:"application/json"}});if(m.ok){const g=a(await m.json());p(T=>({season:Object.keys(g.season).length?g.season:T.season,summary:Object.keys(g.summary).length?g.summary:T.summary,matches:Array.isArray(g.matches)&&g.matches.length?g.matches:T.matches}))}}}catch{}J(c,1)}catch{N(!0)}finally{k(!1)}})()},[]),F(()=>{if(!r)return;const s=r,l=v(s),c=s.photo_url||s.photo||s.profile_image||s.profileImage,_=window.location.href;document.title=l+" - Player Profile | EnejiStats";const d=(m,g)=>{let T=document.querySelector(m);T||(T=document.createElement("meta"),document.head.appendChild(T)),T.setAttribute("content",g||"")},y=document.querySelector('link[rel="canonical"]');y&&y.setAttribute("href",_),document.querySelectorAll("body [data-player-seo],body .player-seo-copy").forEach(m=>m.remove());const C=l+" - "+(s.preferred_position||s.position||"Football player")+" at "+(s.current_club||s.club||"Free Agent")+". View stats, bio, and achievements on EnejiStats.";d('meta[name="description"]',C),d('meta[name="keywords"]',l+", "+(s.club||"football")+", football player, stats, EnejiStats"),d('meta[property="og:title"]',l+" - Player Profile | EnejiStats"),d('meta[property="og:description"]',C),d('meta[property="og:url"]',_),c&&d('meta[property="og:image"]',c),d('meta[name="twitter:title"]',l+" - Player Profile | EnejiStats"),d('meta[name="twitter:description"]',C),c&&d('meta[name="twitter:image"]',c);const A={"@context":"https://schema.org","@type":"Person",name:l,image:c||void 0,description:s.bio||"Professional football player",jobTitle:s.preferred_position||s.position||void 0,nationality:s.nationality||s.country||void 0,birthDate:s.dob||s.date_of_birth||void 0,url:_,identifier:f(s)||void 0,worksFor:{"@type":"SportsTeam",name:s.current_club||s.club||"Free Agent"}};document.getElementById("player-schema").textContent=JSON.stringify(A)},[r]);const J=async(s,l)=>{ae(!0);try{const c=await fetch("/api/public/players/"+encodeURIComponent(s)+"/matches?page="+l+"&limit="+Ce,{credentials:"include",cache:"no-store",headers:{Accept:"application/json"}});if(!c.ok)throw new Error;const _=await c.json(),d=_&&typeof _=="object"?_:{},y=d.data&&typeof d.data=="object"?d.data:null,C=Array.isArray(_)?_:Array.isArray(d.data)?d.data:Array.isArray(d.matches)?d.matches:y&&Array.isArray(y.matches)?y.matches:[];ee(C),ke(d.pages||d.total_pages||d.totalPages||y&&(y.pages||y.total_pages||y.totalPages)||1),Q(l)}catch{l===1&&ee([])}finally{ae(!1)}},Se=s=>{try{return new Date(s).toLocaleDateString("en-NG",{day:"numeric",month:"short",year:"numeric"})}catch{return s}};if(j)return i`<div>
      <${S}/>
      <div class="profile-hero"><div class="container hero-grid">
        <div class="skeleton" style="width:110px;height:110px;border-radius:50%"/>
        <div>
          <div class="skeleton" style="width:200px;height:28px;margin-bottom:0.75rem"/>
          <div class="skeleton" style="width:300px;height:16px;margin-bottom:0.5rem"/>
          <div class="skeleton" style="width:250px;height:16px"/>
        </div>
      </div></div>
      <${E}/>
    </div>`;if(Y)return i`<div>
      <${S}/>
      <div class="not-found container">
        <i class="fas fa-user-slash"/>
        <h2>Player not found</h2>
        <p style="color:var(--muted);margin:0.75rem 0 1.5rem">This player profile does not exist or has been removed.</p>
        <a href="/browse" class="btn-sm-gold">Browse Players</a>
      </div>
      <${E}/>
    </div>`;const t=r,te=w.season||{},Ae=w.summary||{},H=v(t),Z=t.photo_url||t.photo||"",K=t.preferred_position||t.preferredPosition||t.position||"Outfield",q=b(K),B=Object.keys(te).length?{...t.season||{},...te}:t.season||t.career||{},Pe=I(q,B,Ae),xe=I(q,t.career||{},t.career||{}),Be=t.dob_visible!==!1&&(t.dob||t.date_of_birth||t.dateOfBirth),Te=Array.isArray(t.secondary_positions)?t.secondary_positions:Array.isArray(t.secondaryPositions)?t.secondaryPositions:[],Ie=[["Player ID",f(t)||"—"],["Position",K],["Secondary Positions",Te.join(", ")],["Height",t.height?String(t.height).replace(/cm$/i,"")+"cm":"—"],["Weight",t.weight?String(t.weight).replace(/kg$/i,"")+"kg":"—"],["Preferred Foot",t.preferred_foot||t.preferredFoot||"—"],["Jersey No.",t.jersey_number||t.jerseyNumber||"—"],["State",t.state||t.home_state||"—"],["Club",t.current_club||t.club||"—"],["Nationality",t.nationality||t.country||"—"],["Playing Category",t.playing_category||t.player_category||t.category||"—"],["Playing Level",t.player_level||t.playing_level||t.level||"—"],["Date of Birth",Be?t.dob||t.date_of_birth||t.dateOfBirth:"—"]].filter(([,s])=>s&&s!=="—"),se=t.bio||t.biography||"",ie=Array.isArray(t.achievements)?t.achievements:Array.isArray(t.awards)?t.awards:Array.isArray(t.badges)?t.badges:[];return i`<div>
      <${S}/>
       <div class="breadcrumb"><a href="/">Home</a> <span>›</span> <a href="/browse">Browse Players</a> <span>›</span> ${v(t)}</div>

      <!-- HERO BANNER -->
      <div class="profile-hero">
        <div class="container hero-grid">
          <div class="player-photo">
             ${Z?i`<img src=${Z} alt=${H} onError=${s=>s.currentTarget.src="https://enejistats.onrender.com/default-player.jpg"}/>`:i`<img src="https://enejistats.onrender.com/default-player.jpg" alt=${H}/>`}
          </div>
          <div class="player-info">
            <h1>
               ${H}
               ${(t.verified||t.is_verified)&&i`<span class="verified-badge"><i class="fas fa-circle-check"/> Verified</span>`}
            </h1>
            <div class="hero-meta-row">
               <span><i class="fas fa-user-tag"/> ${K}</span>
               <span><i class="fas fa-shield-halved"/> ${t.current_club||t.club||"Free Agent"}</span>
               ${(t.nationality||t.country)&&i`<span><i class="fas fa-flag"/> ${t.nationality||t.country}</span>`}
              ${t.age!=null&&i`<span><i class="fas fa-birthday-cake"/> ${t.age} yrs</span>`}
            </div>
            <div class="hero-stats">
              <div class="hs"><div class="hs-val">${(le=(oe=B.goals)!=null?oe:(re=t.career)==null?void 0:re.goals)!=null?le:0}</div><div class="hs-label">Goals</div></div>
              <div class="hs"><div class="hs-val">${(de=(ce=B.assists)!=null?ce:(ne=t.career)==null?void 0:ne.assists)!=null?de:0}</div><div class="hs-label">Assists</div></div>
              <div class="hs"><div class="hs-val">${(pe=(he=B.matches)!=null?he:(fe=t.career)==null?void 0:fe.matches)!=null?pe:0}</div><div class="hs-label">Matches</div></div>
            </div>
            <div class="hero-actions">
                <a href=${"/player-dashboard?player="+encodeURIComponent(f(t)||t.id||"")} class="btn-sm-gold"><i class="fas fa-chart-line"/> Full Dashboard</a>
              <a href="/browse" class="btn-sm-outline"><i class="fas fa-arrow-left"/> Back to Browse</a>
                 <button class="btn-sm-gold" style="cursor:pointer;border:none;padding:0.45rem 1rem;border-radius:6px;font-weight:700;font-size:0.82rem;display:inline-flex;align-items:center;gap:0.4rem" onClick=${()=>{var s,l,c,_,d,y,C,A,m;return window.openShareModal({type:"player",name:H,sub:K+" · "+(t.current_club||t.club||"Free Agent"),photo:Z||null,verified:!!(t.verified||t.is_verified),initials:H[0].toUpperCase(),stats:[{val:(c=(l=B.goals)!=null?l:(s=t.career)==null?void 0:s.goals)!=null?c:0,label:"Goals"},{val:(y=(d=B.assists)!=null?d:(_=t.career)==null?void 0:_.assists)!=null?y:0,label:"Assists"},{val:(m=(A=B.matches)!=null?A:(C=t.career)==null?void 0:C.matches)!=null?m:0,label:"Matches"}]})}}><i class="fas fa-share-nodes"/> Share Profile</button>
            </div>
          </div>
        </div>
      </div>

      <div class="content-wrap">
        <div class="container content-grid">
          <!-- SIDEBAR -->
          <div>
            <!-- BIO -->
            <div class="info-card">
              <div class="card-head"><i class="fas fa-address-card"/> Profile Information</div>
              <div class="info-rows">
                 ${Ie.map(([s,l])=>i`<div class="info-row">
                  <span class="info-row-label">${s}</span>
                  <span class="info-row-val">${l}</span>
                </div>`)}
              </div>
            </div>
              ${se&&i`<div class="info-card">
               <div class="card-head"><i class="fas fa-user-tag"/> Player Bio</div>
               <p class="bio-copy">${se}</p>
              </div>`}

            <!-- BADGES -->
             ${ie.length>0&&i`<div class="info-card">
              <div class="card-head"><i class="fas fa-medal"/> Achievements</div>
              <div style="padding:1rem;display:flex;flex-direction:column;gap:0.5rem">
                 ${ie.map((s,l)=>i`<div key=${l} style="display:flex;align-items:center;gap:0.65rem;font-size:0.88rem">
                   <i class=${"fas "+(s.icon||"fa-star")} style="color:var(--gold)"/> ${s.label||s}
                </div>`)}
              </div>
            </div>`}
          </div>

          <!-- MAIN CONTENT -->
          <div>
            <!-- TABS -->
            <div class="tabs-bar">
              ${[["season","This Season","fa-calendar"],["career","Career","fa-chart-line"],["matches","Match History","fa-futbol"]].map(([s,l,c])=>i`
                <button key=${s} class=${"tab-btn"+(L===s?" active":"")} onClick=${()=>W(s)}>
                  <i class=${"fas "+c}/> ${l}
                </button>`)}
            </div>

            ${L==="season"&&i`<div>
                <h2 class="section-title">${q} Season Metrics</h2>
               <div class="stat-grid">
                 ${Pe.map(([s,l,c])=>i`<div class="stat-card">
                   <i class=${"fas "+s} style="color:var(--gold)"></i>
                   <div class="stat-val" style="font-size:1.45rem">${c}</div>
                   <div class="stat-label">${l}</div>
                 </div>`)}
               </div>
               <p class="role-note">Showing role-specific ${q.toLowerCase()} metrics from the live player statistics service.</p>
              ${(B.yellow_cards!==void 0||B.red_cards!==void 0)&&i`<div class="info-card">
                <div class="card-head"><i class="fas fa-rectangle-xmark"/> Disciplinary</div>
                <div class="info-rows">
                  <div class="info-row"><span class="info-row-label">Yellow Cards</span><span class="info-row-val" style="color:#f59e0b">${B.yellow_cards||0} <i class="fas fa-square"/></span></div>
                  <div class="info-row"><span class="info-row-label">Red Cards</span><span class="info-row-val" style="color:#ef4444">${B.red_cards||0} <i class="fas fa-square"/></span></div>
                </div>
              </div>`}
            </div>`}

             ${L==="career"&&i`<div>
               <h2 class="section-title">${q} Career Metrics</h2>
               <div class="stat-grid">
                 ${xe.map(([s,l,c])=>i`<div class="stat-card">
                   <i class=${"fas "+s} style="color:var(--gold)"></i>
                   <div class="stat-val" style="font-size:1.45rem">${c}</div>
                   <div class="stat-label">${l}</div>
                 </div>`)}
               </div>
            </div>`}

            ${L==="matches"&&i`<div>
              <div class="match-table-wrap">
                <table class="match-table">
                   <thead><tr><th>Date</th><th>Opponent</th><th>Competition</th><th>Result</th><th>Goals</th><th>Ast</th><th>Mins</th></tr></thead>
                  <tbody>
                     ${$e?Array(5).fill(0).map((s,l)=>i`<tr key=${l}><td colspan="7"><div class="skeleton" style="height:24px;margin:4px 0"/></td></tr>`):D.length===0?i`<tr><td colspan="7" style="text-align:center;color:var(--muted);padding:2rem">No match history available.</td></tr>`:D.map(s=>{var T,ue,me,ve,ye,ge,be,_e,we;const l=(ue=s.home_score)!=null?ue:(T=s.score)==null?void 0:T.home,c=(ve=s.away_score)!=null?ve:(me=s.score)==null?void 0:me.away,_=s.result||(Number(l)>Number(c)?"W":Number(l)<Number(c)?"L":l!==void 0&&c!==void 0?"D":"?"),d=s.opponent||s.opponent_club||(s.home_team_name&&s.away_team_name?s.home_team_name+" vs "+s.away_team_name:"—"),y=typeof s.score=="object"?l!==void 0&&c!==void 0?l+"-"+c:"":s.score||"",C=s.stats||{},A=(ge=(ye=s.goals)!=null?ye:C.goals)!=null?ge:"—",m=(_e=(be=s.assists)!=null?be:C.assists)!=null?_e:"—",g=(we=s.minutes)!=null?we:s.minutes_played;return i`<tr key=${s.id}>
                        <td style="white-space:nowrap;color:var(--muted)">${Se(s.date)}</td>
                         <td><strong>${d}</strong></td>
                        <td style="color:var(--muted);font-size:0.8rem">${s.competition||"—"}</td>
                        <td>
                           <span class=${"result-badge "+(_==="W"?"result-w":_==="L"?"result-l":"result-d")}>${_}</span>
                           <span style="color:var(--muted);margin-left:0.4rem;font-size:0.78rem">${y}</span>
                        </td>
                         <td>${A}</td>
                         <td>${m}</td>
                         <td style="color:var(--muted)">${g!=null?g:"—"}${g!==void 0?"'":""}</td>
                      </tr>`})}
                  </tbody>
                </table>
              </div>
              ${X>1&&i`<div class="pagination">
                 <button class="page-btn" disabled=${R===1} onClick=${()=>J(f(t),R-1)}><i class="fas fa-chevron-left"/></button>
                 ${Array.from({length:X},(s,l)=>i`<button key=${l+1} class=${"page-btn"+(R===l+1?" active":"")} onClick=${()=>J(f(t),l+1)}>${l+1}</button>`)}
                 <button class="page-btn" disabled=${R===X} onClick=${()=>J(f(t),R+1)}><i class="fas fa-chevron-right"/></button>
              </div>`}
              ${!z&&i`<div class="paywall-card">
                <h3><i class="fas fa-lock" style="color:var(--gold)"/> Full Match History Locked</h3>
                <p>Register or sign in to view the complete match history, detailed stats, and scout-grade reports.</p>
                <a href="/register" class="btn-sm-gold">Get Started Free</a>
              </div>`}
            </div>`}
          </div>
        </div>
      </div>
      <${E}/>
    </div>`}const O=document.getElementById("app");O&&(document.documentElement.classList.add("preact-mounted"),O.replaceChildren(),Array.from(document.body.children).forEach(r=>{r!==O&&r.tagName!=="SCRIPT"&&r.remove()}),G(i`<${V}/>`,O))})();(function(){var P=null;function G(){P&&(P.remove(),P=null)}function $(i,h,o,f,v,n){i.beginPath(),i.moveTo(h+n,o),i.lineTo(h+f-n,o),i.quadraticCurveTo(h+f,o,h+f,o+n),i.lineTo(h+f,o+v-n),i.quadraticCurveTo(h+f,o+v,h+f-n,o+v),i.lineTo(h+n,o+v),i.quadraticCurveTo(h,o+v,h,o+v-n),i.lineTo(h,o+n),i.quadraticCurveTo(h,o,h+n,o),i.closePath()}function F(i,h,o,f){var v=Math.min(window.devicePixelRatio||1,2),n=480,u=270;i.width=n*v,i.height=u*v,i.style.width=n+"px",i.style.height=u+"px";var a=i.getContext("2d");a.scale(v,v);var x=a.createLinearGradient(0,0,n,u);x.addColorStop(0,"#0a1535"),x.addColorStop(1,"#162060"),a.fillStyle=x,a.fillRect(0,0,n,u);var b=a.createRadialGradient(n*.8,u*.8,10,n*.8,u*.8,200);b.addColorStop(0,"rgba(245,184,0,0.09)"),b.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=b,a.fillRect(0,0,n,u),a.fillStyle="#f5b800",a.fillRect(0,0,n,5);var I=75,M=125,S=54;if(a.save(),a.beginPath(),a.arc(I,M,S,0,Math.PI*2),a.fillStyle="#1e2d60",a.fill(),a.strokeStyle="#f5b800",a.lineWidth=3,a.stroke(),o&&o.naturalWidth>0)try{a.clip();var E=Math.min(o.naturalWidth,o.naturalHeight),V=(o.naturalWidth-E)/2,O=(o.naturalHeight-E)/2;a.drawImage(o,V,O,E,E,I-S,M-S,S*2,S*2)}catch{}else a.fillStyle="#f5b800",a.font="bold 34px Arial",a.textAlign="center",a.textBaseline="middle",a.fillText(h.initials||"?",I,M+2);if(a.restore(),h.verified&&(a.save(),a.fillStyle="#f5b800",a.beginPath(),a.arc(I+S-4,M-S+5,9,0,Math.PI*2),a.fill(),a.fillStyle="#0d1b3e",a.font="bold 11px Arial",a.textAlign="center",a.textBaseline="middle",a.fillText("✓",I+S-4,M-S+5),a.restore()),f&&f.naturalWidth>0){var r=82,e=24,w=f.naturalWidth/f.naturalHeight;w>r/e?e=r/w:r=e*w,a.drawImage(f,n-r-10,8,r,e)}var p=146;a.fillStyle="#ffffff";var j=22;for(a.font="bold "+j+"px Arial";a.measureText(h.name||"").width>n-p-16&&j>14;)j--,a.font="bold "+j+"px Arial";a.textAlign="left",a.textBaseline="alphabetic",a.fillText(h.name||"",p,55),a.font="12px Arial",a.fillStyle="rgba(255,255,255,0.7)";var k=h.sub||"";a.measureText(k).width>n-p-16&&(k=k.slice(0,Math.floor(k.length*(n-p-16)/a.measureText(k).width)-3)+"..."),a.fillText(k,p,76);var Y=h.stats||[],N=62,z=46,U=8,L=100;Y.forEach(function(R,Q){var D=p+Q*(N+U);a.fillStyle="rgba(245,184,0,0.13)",$(a,D,L,N,z,7),a.fill(),a.strokeStyle="rgba(245,184,0,0.3)",a.lineWidth=1,$(a,D,L,N,z,7),a.stroke(),a.fillStyle="#f5b800",a.font="bold 19px Arial",a.textAlign="center",a.textBaseline="alphabetic",a.fillText(String(R.val),D+N/2,L+28),a.fillStyle="rgba(255,255,255,0.6)",a.font="9px Arial",a.fillText(R.label,D+N/2,L+41)}),a.fillStyle="rgba(0,0,0,0.42)",a.fillRect(0,u-32,n,32),a.font="11px Arial",a.fillStyle="rgba(245,184,0,0.85)",a.textAlign="left",a.textBaseline="middle",a.fillText("enejistats.com",12,u-16),a.fillStyle="rgba(255,255,255,0.55)",a.textAlign="right";var W=window.location.href;W.length>58&&(W=W.slice(0,55)+"..."),a.fillText(W,n-12,u-16)}window.openShareModal=function(i){G();var h=i.type==="club"?"Club":"Player",o=!!navigator.share;P=document.createElement("div"),P.className="share-modal-overlay",P.innerHTML='<div class="share-modal"><div class="share-modal-head"><span class="share-modal-title"><i class="fas fa-share-nodes"></i>&nbsp;Share '+h+' Profile</span><button class="share-modal-close" id="shareClose">&times;</button></div><canvas id="shareCanvas"></canvas><div class="share-btns"><button class="share-btn share-btn-gold" id="shareDlBtn"><i class="fas fa-download"></i>&nbsp;Download Card</button>'+(o?'<button class="share-btn share-btn-native" id="shareNativeBtn"><i class="fas fa-share"></i>&nbsp;Share</button>':"")+'<button class="share-btn share-btn-outline" id="shareCopyBtn"><i class="fas fa-link"></i>&nbsp;Copy Link</button></div><div class="share-link-row"><input class="share-link-input" id="shareLinkIn" readonly/></div><div class="share-copied" id="shareCopiedMsg"></div></div>',P.addEventListener("click",function(b){b.target===P&&G()}),document.body.appendChild(P);var f=document.getElementById("shareCanvas"),v=document.getElementById("shareLinkIn"),n=document.getElementById("shareCopiedMsg");v.value=window.location.href,document.getElementById("shareClose").onclick=G;var u=new Image,a=function(b){u.complete&&u.naturalWidth>0?F(f,i,b,u):(u.onload=function(){F(f,i,b,u)},u.onerror=function(){F(f,i,b,null)})};if(u.src="/static/images/eneji-stats-branding.png",i.photo){var x=new Image;x.crossOrigin="anonymous",x.onload=function(){a(x)},x.onerror=function(){a(null)},x.src=i.photo}else a(null);document.getElementById("shareDlBtn").onclick=function(){var b=document.createElement("a");b.download="enejistats-"+i.type+"-profile.png",b.href=f.toDataURL("image/png"),b.click()},o&&(document.getElementById("shareNativeBtn").onclick=function(){f.toBlob(function(b){var I=new File([b],"enejistats-profile.png",{type:"image/png"});navigator.share({title:"EnejiStats Profile",url:window.location.href,files:[I]}).catch(function(){navigator.share({title:"EnejiStats Profile",url:window.location.href}).catch(function(){})})})}),document.getElementById("shareCopyBtn").onclick=function(){navigator.clipboard?navigator.clipboard.writeText(window.location.href).then(function(){n.textContent="✓ Link copied to clipboard!",setTimeout(function(){n.textContent=""},2500)}):(v.select(),document.execCommand("copy"),n.textContent="✓ Copied!",setTimeout(function(){n.textContent=""},2500))}}})();
