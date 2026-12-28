import{h as H,p as U,a as N}from"./htm.module-QoCR7GgN.js";(function(){const{h:p,render:I}=U,{useState:h,useEffect:P}=N,e=H.bind(p),l=new Date().getFullYear();function o(){return e`<a href="/" style=${{textDecoration:"none",display:"inline-block",verticalAlign:"middle"}}>
      <img src="/static/images/eneji-stats-branding.png" alt="EnejiStats" class="eneji-logo-img"/>
    </a>`}function c(){const[a,r]=h(!1);return e`<header class="site-header">
      <div class="header-stripe"/>
      <div class="header-inner">
        <${o}/>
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
        <button class="hamburger" onClick=${()=>r(!0)}><span/><span/><span/></button>
      </div>
      <div class=${"mobile-nav"+(a?" open":"")}>
        <div class="mobile-nav-top"><${o}/><button class="close-btn" onClick=${()=>r(!1)}><i class="fas fa-times"/></button></div>
        <a href="/" onClick=${()=>r(!1)}>Home</a>
        <a href="/about" onClick=${()=>r(!1)}>About</a>
        <a href="/livescore" onClick=${()=>r(!1)}>Livescore</a>
        <a href="/browse" onClick=${()=>r(!1)}>Browse</a>
        <a href="/leaderboard" onClick=${()=>r(!1)}>Leaderboard</a>
        <a href="/competitions" onClick=${()=>r(!1)}>Competitions & Trials</a>
        <a href="/pricing" onClick=${()=>r(!1)}>Pricing</a>
        <a href="/contact" onClick=${()=>r(!1)}>Contact</a>
        <a href="/register" style="color:var(--gold);font-weight:700" onClick=${()=>r(!1)}>Register / Sign In</a>
      </div>
    </header>`}function i(){return e`<footer class="site-footer">
      <div class="footer-grid">
        <div class="footer-col">
          <${o}/>
          <p style="margin-top:0.75rem">Nigeria's trusted football data platform. Tracking talent with precision, integrity and reliability.</p>
        </div>
        <div class="footer-col"><h4>Quick Links</h4><ul>
          <li><a href="/">Home</a></li><li><a href="/browse">Browse</a></li>
          <li><a href="/leaderboard">Leaderboard</a></li><li><a href="/pricing">Pricing</a></li>
          <li><a href="/contact">Contact</a></li><li><a href="/register">Register</a></li>
        </ul></div>
        <div class="footer-col"><h4>For Users</h4><ul>
          <li><a href="/browse">Player Stats</a></li><li><a href="/browse?type=clubs">Club Stats</a></li>
          <li><a href="/register?role=dco">Become a Data Scout</a></li>
        </ul></div>
        <div class="footer-col"><h4>Connect</h4><ul>
          <li><a href="mailto:enejistats@gmail.com"><i class="fas fa-envelope" style="width:16px"/> enejistats@gmail.com</a></li>
        </ul></div>
      </div>
      <div class="footer-bottom">
        <span>© ${l} EnejiStats. All rights reserved.</span>
        <span><a href="/terms-privacy">Terms</a> · <a href="/privacy-terms">Privacy</a></span>
      </div>
    </footer>`}function n(){const[a,r]=h(null),[S,m]=h(!0),[x,u]=h(!1),[w,E]=h("overview"),[q,R]=h([]),[k,_]=h([]),b=!!localStorage.getItem("enejistats_token");P(()=>{const d=new URLSearchParams(window.location.search).get("id")||window.__CLUB__&&window.__CLUB__.id||"";if(!d){u(!0),m(!1);return}(async()=>{m(!0);try{const C=await fetch("/api/public/clubs/"+encodeURIComponent(d));if(!C.ok)throw new Error;const G=await C.json();r(G);const D=A=>fetch(A).then(M=>{if(!M.ok)throw new Error("HTTP "+M.status);return M.json()}),j=A=>Array.isArray(A)?A:A&&Array.isArray(A.data)?A.data:[],[W,F]=await Promise.allSettled([D("/api/public/clubs/"+encodeURIComponent(d)+"/squad"),D("/api/public/clubs/"+encodeURIComponent(d)+"/matches")]);W.status==="fulfilled"&&R(j(W.value)),F.status==="fulfilled"&&_(j(F.value))}catch{u(!0)}finally{m(!1)}})()},[]);const B=t=>{try{return new Date(t).toLocaleDateString("en-NG",{day:"numeric",month:"short"})}catch{return t}};if(S)return e`<div><${c}/>
      <div class="profile-hero"><div class="container hero-grid">
        <div class="skeleton" style="width:100px;height:100px;border-radius:12px"/>
        <div><div class="skeleton" style="width:220px;height:28px;margin-bottom:0.75rem"/>
          <div class="skeleton" style="width:300px;height:16px;margin-bottom:0.5rem"/>
          <div class="skeleton" style="width:250px;height:16px"/></div>
      </div></div>
      <${i}/></div>`;if(x)return e`<div><${c}/>
      <div class="not-found container">
        <i class="fas fa-shield-slash"/>
        <h2>Club not found</h2>
        <p style="color:var(--muted);margin:0.75rem 0 1.5rem">This club profile does not exist or has been removed.</p>
        <a href="/browse?type=clubs" class="btn-sm-gold">Browse Clubs</a>
      </div>
      <${i}/></div>`;const s=a,f=s.season||{},v=f.wins||0,y=f.draws||0,L=f.losses||0,g=v+y+L||1,T=Math.round(v/g*100);return e`<div>
      <${c}/>

      <div class="profile-hero">
        <div class="container hero-grid">
          <div class="club-badge">
            ${s.badge_url||s.badge?e`<img src=${s.badge_url||s.badge} alt=${s.name} onError=${t=>t.target.style.display="none"}/>`:(s.name||"?")[0]}
          </div>
          <div class="club-info">
            <h1>
              ${s.name}
              ${s.verified&&e`<span class="verified-badge"><i class="fas fa-circle-check"/> Verified</span>`}
            </h1>
            <div class="hero-meta-row">
              <span><i class="fas fa-location-dot"/> ${[s.city,s.lga,s.state,s.country].filter((t,d,$)=>t&&$.indexOf(t)===d).join(", ")||"Location not provided"}</span>
              <span><i class="fas fa-layer-group"/> ${s.league||s.category||"—"}</span>
              ${s.founded&&e`<span><i class="fas fa-calendar"/> Est. ${s.founded}</span>`}
              ${s.coach&&e`<span><i class="fas fa-user-tie"/> ${s.coach}</span>`}
            </div>
            <div class="hero-stats-grid">
              <div class="hs"><div class="hs-val">${f.points||0}</div><div class="hs-label">Points</div></div>
              <div class="hs"><div class="hs-val">${v}</div><div class="hs-label">Wins</div></div>
              <div class="hs"><div class="hs-val">${y}</div><div class="hs-label">Draws</div></div>
              <div class="hs"><div class="hs-val">${L}</div><div class="hs-label">Losses</div></div>
              <div class="hs"><div class="hs-val">${T}%</div><div class="hs-label">Win Rate</div></div>
            </div>
            <div class="hero-actions">
              <a href="/browse?type=clubs" class="btn-sm-outline"><i class="fas fa-arrow-left"/> Back to Browse</a>
              <button class="btn-sm-gold" style="cursor:pointer;border:none;padding:0.45rem 1rem;border-radius:6px;font-weight:700;font-size:0.82rem;display:inline-flex;align-items:center;gap:0.4rem" onClick=${()=>window.openShareModal({type:"club",name:s.name,sub:(s.league||s.category||"")+" · "+(s.city||"")+(s.state?", "+s.state:""),photo:s.badge_url||s.badge||null,verified:!!s.verified,rating:null,initials:(s.name||"?")[0].toUpperCase(),stats:[{val:v,label:"Wins"},{val:y,label:"Draws"},{val:L,label:"Losses"},{val:f.points||0,label:"Points"}]})}><i class="fas fa-share-nodes"/> Share Profile</button>
            </div>
          </div>
        </div>
      </div>

      <div class="content-wrap">
        <div class="container content-grid">
          <!-- SIDEBAR -->
          <div>
            <div class="info-card">
              <div class="card-head"><i class="fas fa-shield-halved"/> Club Info</div>
              <div class="info-rows">
                ${[["City",s.city||"—"],["State",s.state||"—"],["League",s.league||"—"],["Category",s.category||"—"],["Founded",s.founded||"—"],["Head Coach",s.coach||"—"],["Stadium Capacity",s.capacity?s.capacity.toLocaleString():"—"],["Club Colours",s.colours||"—"]].map(([t,d])=>e`<div class="info-row"><span class="info-row-label">${t}</span><span class="info-row-val">${d}</span></div>`)}
              </div>
            </div>

            <div class="info-card">
              <div class="card-head"><i class="fas fa-chart-bar"/> Season Record</div>
              <div class="info-rows">
                <div class="info-row"><span class="info-row-label">Goals For</span><span class="info-row-val" style="color:var(--success)">${f.goals_for||0}</span></div>
                <div class="info-row"><span class="info-row-label">Goals Against</span><span class="info-row-val" style="color:var(--danger)">${f.goals_against||0}</span></div>
                <div class="info-row"><span class="info-row-label">Goal Difference</span><span class="info-row-val">+${(f.goals_for||0)-(f.goals_against||0)}</span></div>
                <div class="info-row"><span class="info-row-label">Clean Sheets</span><span class="info-row-val">${f.clean_sheets||0}</span></div>
                <div class="info-row"><span class="info-row-label">Matches Played</span><span class="info-row-val">${f.matches||0}</span></div>
              </div>
            </div>
          </div>

          <!-- MAIN -->
          <div>
            <div class="tabs-bar">
              ${[["overview","Overview","fa-chart-line"],["squad","Squad","fa-users"],["matches","Matches","fa-futbol"]].map(([t,d,$])=>e`
                <button key=${t} class=${"tab-btn"+(w===t?" active":"")} onClick=${()=>E(t)}>
                  <i class=${"fas "+$}/> ${d}
                </button>`)}
            </div>

            ${w==="overview"&&e`<div>
              <div class="stat-grid">
                ${[["Goals For",f.goals_for||0],["Goals Against",f.goals_against||0],["Clean Sheets",f.clean_sheets||0],["Win Rate",T+"%"]].map(([t,d])=>e`<div class="stat-card"><div class="stat-val">${d}</div><div class="stat-label">${t}</div></div>`)}
              </div>
              <div class="info-card">
                <div class="card-head"><i class="fas fa-trophy"/> Form Guide</div>
                <div style="padding:1.25rem;display:flex;gap:0.4rem;flex-wrap:wrap">
                  ${k.slice(0,10).map((t,d)=>{const $=t.result==="W"?"result-w":t.result==="L"?"result-l":"result-d";return e`<span key=${d} class=${"result-badge "+$} title=${t.opponent+" "+t.score}>${t.result}</span>`})}
                </div>
              </div>
            </div>`}

            ${w==="squad"&&e`<div>
              ${q.length===0?e`<div style="text-align:center;padding:3rem;color:var(--muted)"><i class="fas fa-users" style="font-size:2.5rem;margin-bottom:1rem;display:block"/>No squad data available.</div>`:e`<div class="squad-grid">
                ${q.map(t=>e`<div key=${t.id} class="squad-card" onClick=${()=>window.location.href="/players/"+encodeURIComponent(t.id)}>
                  <div class="squad-avatar">
                    ${t.photo_url?e`<img src=${t.photo_url} alt=${t.name} onError=${d=>d.target.style.display="none"}/>`:(t.name||"?")[0]}
                  </div>
                  <div class="squad-no">#${t.number||"—"}</div>
                  <div class="squad-name">${t.name}</div>
                  <div class="squad-pos">${t.position||"—"}</div>
                </div>`)}
              </div>`}
              ${!b&&e`<div class="paywall-card">
                <h3><i class="fas fa-lock" style="color:var(--gold)"/> Full Squad Details Locked</h3>
                <p>Register free to view full squad stats, contact information, and more.</p>
                <a href="/register" class="btn-sm-gold">Get Started Free</a>
              </div>`}
            </div>`}

            ${w==="matches"&&e`<div>
              <div class="match-table-wrap">
                <table class="match-table">
                  <thead><tr><th>Date</th><th>Opponent</th><th>H/A</th><th>Comp.</th><th>Result</th><th>Score</th></tr></thead>
                  <tbody>
                    ${k.length===0?e`<tr><td colspan="6" style="text-align:center;color:var(--muted);padding:2rem">No match history available.</td></tr>`:k.map(t=>{const d=t.result==="W"?"result-w":t.result==="L"?"result-l":"result-d";return e`<tr key=${t.id}>
                        <td style="white-space:nowrap;color:var(--muted)">${B(t.date)}</td>
                        <td><strong>${t.opponent||"—"}</strong></td>
                        <td style="color:var(--muted);font-size:0.8rem">${t.location||"—"}</td>
                        <td style="color:var(--muted);font-size:0.8rem">${t.competition||"—"}</td>
                        <td><span class=${"result-badge "+d}>${t.result||"?"}</span></td>
                        <td style="font-weight:700">${t.score||"—"}</td>
                      </tr>`})}
                  </tbody>
                </table>
              </div>
              ${!b&&e`<div class="paywall-card">
                <h3><i class="fas fa-lock" style="color:var(--gold)"/> Full Match Stats Locked</h3>
                <p>Sign in to view detailed match reports, player ratings per game, and more.</p>
                <a href="/register" class="btn-sm-gold">Get Started Free</a>
              </div>`}
            </div>`}
          </div>
        </div>
      </div>
      <${i}/>
    </div>`}I(e`<${n}/>`,document.getElementById("app"))})();(function(){var p=null;function I(){p&&(p.remove(),p=null)}function h(e,l,o,c,i,n){e.beginPath(),e.moveTo(l+n,o),e.lineTo(l+c-n,o),e.quadraticCurveTo(l+c,o,l+c,o+n),e.lineTo(l+c,o+i-n),e.quadraticCurveTo(l+c,o+i,l+c-n,o+i),e.lineTo(l+n,o+i),e.quadraticCurveTo(l,o+i,l,o+i-n),e.lineTo(l,o+n),e.quadraticCurveTo(l,o,l+n,o),e.closePath()}function P(e,l,o){var c=Math.min(window.devicePixelRatio||1,2),i=480,n=270;e.width=i*c,e.height=n*c,e.style.width=i+"px",e.style.height=n+"px";var a=e.getContext("2d");a.scale(c,c);var r=a.createLinearGradient(0,0,i,n);r.addColorStop(0,"#0a1535"),r.addColorStop(1,"#162060"),a.fillStyle=r,a.fillRect(0,0,i,n);var S=a.createRadialGradient(i*.8,n*.8,10,i*.8,n*.8,200);S.addColorStop(0,"rgba(245,184,0,0.09)"),S.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=S,a.fillRect(0,0,i,n),a.fillStyle="#f5b800",a.fillRect(0,0,i,5);var m=75,x=125,u=54;if(a.save(),a.beginPath(),a.arc(m,x,u,0,Math.PI*2),a.fillStyle="#1e2d60",a.fill(),a.strokeStyle="#f5b800",a.lineWidth=3,a.stroke(),o&&o.naturalWidth>0)try{a.clip();var w=Math.min(o.naturalWidth,o.naturalHeight),E=(o.naturalWidth-w)/2,q=(o.naturalHeight-w)/2;a.drawImage(o,E,q,w,w,m-u,x-u,u*2,u*2)}catch{}else a.fillStyle="#f5b800",a.font="bold 34px Arial",a.textAlign="center",a.textBaseline="middle",a.fillText(l.initials||"?",m,x+2);a.restore(),l.verified&&(a.save(),a.fillStyle="#f5b800",a.beginPath(),a.arc(m+u-4,x-u+5,9,0,Math.PI*2),a.fill(),a.fillStyle="#0d1b3e",a.font="bold 11px Arial",a.textAlign="center",a.textBaseline="middle",a.fillText("✓",m+u-4,x-u+5),a.restore()),a.save(),a.textBaseline="alphabetic",a.textAlign="right";var R=i-54,k=19,_=a.createRadialGradient(R+1,k-1,.5,R,k,6);_.addColorStop(0,"#1a4fa0"),_.addColorStop(1,"#f5b800"),a.fillStyle=_,a.beginPath(),a.arc(R,k,5,0,Math.PI*2),a.fill(),a.font="bold 14px Arial",a.fillStyle="#fff",a.fillText("Ene",i-66,32),a.fillStyle="#fff",a.fillText("ȷı",i-44,32),a.fillStyle="#f5b800",a.fillText("Stats",i-8,32),a.restore();var b=146;a.fillStyle="#ffffff";var B=22;for(a.font="bold "+B+"px Arial";a.measureText(l.name||"").width>i-b-16&&B>14;)B--,a.font="bold "+B+"px Arial";a.textAlign="left",a.textBaseline="alphabetic",a.fillText(l.name||"",b,55),a.font="12px Arial",a.fillStyle="rgba(255,255,255,0.7)";var s=l.sub||"";a.measureText(s).width>i-b-16&&(s=s.slice(0,Math.floor(s.length*(i-b-16)/a.measureText(s).width)-3)+"..."),a.fillText(s,b,76);var f=l.stats||[],v=62,y=46,L=8,g=100;if(f.forEach(function(d,$){var C=b+$*(v+L);a.fillStyle="rgba(245,184,0,0.13)",h(a,C,g,v,y,7),a.fill(),a.strokeStyle="rgba(245,184,0,0.3)",a.lineWidth=1,h(a,C,g,v,y,7),a.stroke(),a.fillStyle="#f5b800",a.font="bold 19px Arial",a.textAlign="center",a.textBaseline="alphabetic",a.fillText(String(d.val),C+v/2,g+28),a.fillStyle="rgba(255,255,255,0.6)",a.font="9px Arial",a.fillText(d.label,C+v/2,g+41)}),l.rating!=null){var T=b+f.length*(v+L);a.fillStyle="#004aad",h(a,T,g,v,y,7),a.fill(),a.strokeStyle="#f5b800",a.lineWidth=1.5,h(a,T,g,v,y,7),a.stroke(),a.fillStyle="#f5b800",a.font="bold 19px Arial",a.textAlign="center",a.fillText(typeof l.rating=="number"?l.rating.toFixed(1):String(l.rating),T+v/2,g+28),a.fillStyle="rgba(255,255,255,0.6)",a.font="9px Arial",a.fillText("Rating",T+v/2,g+41)}a.fillStyle="rgba(0,0,0,0.42)",a.fillRect(0,n-32,i,32),a.font="11px Arial",a.fillStyle="rgba(245,184,0,0.85)",a.textAlign="left",a.textBaseline="middle",a.fillText("enejistats.com",12,n-16),a.fillStyle="rgba(255,255,255,0.55)",a.textAlign="right";var t=window.location.href;t.length>58&&(t=t.slice(0,55)+"..."),a.fillText(t,i-12,n-16)}window.openShareModal=function(e){I();var l=e.type==="club"?"Club":"Player",o=!!navigator.share;p=document.createElement("div"),p.className="share-modal-overlay",p.innerHTML='<div class="share-modal"><div class="share-modal-head"><span class="share-modal-title"><i class="fas fa-share-nodes"></i>&nbsp;Share '+l+' Profile</span><button class="share-modal-close" id="shareClose">&times;</button></div><canvas id="shareCanvas"></canvas><div class="share-btns"><button class="share-btn share-btn-gold" id="shareDlBtn"><i class="fas fa-download"></i>&nbsp;Download Card</button>'+(o?'<button class="share-btn share-btn-native" id="shareNativeBtn"><i class="fas fa-share"></i>&nbsp;Share</button>':"")+'<button class="share-btn share-btn-outline" id="shareCopyBtn"><i class="fas fa-link"></i>&nbsp;Copy Link</button></div><div class="share-link-row"><input class="share-link-input" id="shareLinkIn" readonly/></div><div class="share-copied" id="shareCopiedMsg"></div></div>',p.addEventListener("click",function(r){r.target===p&&I()}),document.body.appendChild(p);var c=document.getElementById("shareCanvas"),i=document.getElementById("shareLinkIn"),n=document.getElementById("shareCopiedMsg");if(i.value=window.location.href,document.getElementById("shareClose").onclick=I,e.photo){var a=new Image;a.crossOrigin="anonymous",a.onload=function(){P(c,e,a)},a.onerror=function(){P(c,e,null)},a.src=e.photo}else P(c,e,null);document.getElementById("shareDlBtn").onclick=function(){var r=document.createElement("a");r.download="enejistats-"+e.type+"-profile.png",r.href=c.toDataURL("image/png"),r.click()},o&&(document.getElementById("shareNativeBtn").onclick=function(){c.toBlob(function(r){var S=new File([r],"enejistats-profile.png",{type:"image/png"});navigator.share({title:"EnejiStats Profile",url:window.location.href,files:[S]}).catch(function(){navigator.share({title:"EnejiStats Profile",url:window.location.href}).catch(function(){})})})}),document.getElementById("shareCopyBtn").onclick=function(){navigator.clipboard?navigator.clipboard.writeText(window.location.href).then(function(){n.textContent="✓ Link copied to clipboard!",setTimeout(function(){n.textContent=""},2500)}):(i.select(),document.execCommand("copy"),n.textContent="✓ Copied!",setTimeout(function(){n.textContent=""},2500))}}})();
