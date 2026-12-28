import{h as x,p as D,a as U}from"./htm.module-QoCR7GgN.js";(function(){const{h:A,render:R}=D,{useState:f,useEffect:v,useRef:k,useCallback:$}=U,t=x.bind(A),T=new Date().getFullYear(),E=e=>"₦"+Number(e).toLocaleString("en-NG",{maximumFractionDigits:0});function m(){return t`<a href="/" style=${{textDecoration:"none",display:"inline-block",verticalAlign:"middle"}}>
      <img src="/static/images/eneji-stats-branding.png" alt="EnejiStats" class="eneji-logo-img"/>
    </a>`}function P(){const[e,s]=f(!1);return t`
    <header class="site-header">
      <div class="header-stripe"></div>

      <div class="header-inner">

        <${m}/>

        <nav class="nav-desktop">

          <a href="/" class="active">Home</a>

          <a href="/about">About</a>
          <a href="/livescore">Livescore</a>

          <div class="dropdown">

            <button
              type="button"
              class="dropdown-toggle"
              aria-haspopup="true"
              aria-expanded="false">

              Stats Area
              <i class="fas fa-chevron-down" style="font-size:.65rem"></i>

            </button>

            <div class="dropdown-menu">
              <a href="/browse">Browse</a>
            </div>

          </div>

          <a href="/leaderboard">Leaderboard</a>

          <a href="/competitions">
            Competitions & Trials
          </a>

          <a href="/pricing">Pricing</a>

          <a href="/contact">Contact</a>

          <a href="/register" class="btn-nav">
            Register / Sign In
          </a>

        </nav>

        <button
          class="hamburger"
          onClick=${()=>s(!0)}
          aria-label="Open menu">

          <span></span>
          <span></span>
          <span></span>

        </button>

      </div>

      <div class=${"mobile-nav"+(e?" open":"")}>

        <div class="mobile-nav-top">

          <${m}/>

          <button
            class="close-btn"
            onClick=${()=>s(!1)}
            aria-label="Close">

            <i class="fas fa-times"></i>

          </button>

        </div>

        <a href="/" class="active" onClick=${()=>s(!1)}>
          Home
        </a>

        <a href="/about" onClick=${()=>s(!1)}>
          About
        </a>
        <a href="/livescore" onClick=${()=>s(!1)}>
          Livescore
        </a>

        <a href="/browse" onClick=${()=>s(!1)}>
          Browse
        </a>

        <a href="/leaderboard" onClick=${()=>s(!1)}>
          Leaderboard
        </a>

        <a href="/competitions" onClick=${()=>s(!1)}>
          Competitions & Trials
        </a>

        <a href="/pricing" onClick=${()=>s(!1)}>
          Pricing
        </a>

        <a href="/contact" onClick=${()=>s(!1)}>
          Contact
        </a>

        <a
          href="/register"
          style="color:var(--gold);font-weight:700"
          onClick=${()=>s(!1)}>

          Register / Sign In

        </a>

      </div>

    </header>
  `}function L(){return t`
      <footer class="site-footer">
        <div class="footer-grid">
          <div class="footer-col">
            <${m}/>
            <p style="margin-top:0.75rem">Nigeria's trusted football data platform. We connect talent with opportunity through precision, integrity and reliability.</p>
            <p class="tagline-footer">"Tracking talent with precision, integrity and reliability."</p>
            <div class="social-row">
              <a href="#" aria-label="Twitter/X"><i class="fab fa-x-twitter"/></a>
              <a href="#" aria-label="Facebook"><i class="fab fa-facebook-f"/></a>
              <a href="#" aria-label="Instagram"><i class="fab fa-instagram"/></a>
              <a href="#" aria-label="LinkedIn"><i class="fab fa-linkedin-in"/></a>
              <a href="#" aria-label="YouTube"><i class="fab fa-youtube"/></a>
            </div>
          </div>
          <div class="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/about">About</a></li>
              <li><a href="/livescore">Livescore</a></li>
              <li><a href="/pricing">Pricing</a></li>
              <li><a href="/leaderboard">Leaderboard</a></li>
              <li><a href="/contact">Contact</a></li>
              <li><a href="/register">Register</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>For Users</h4>
            <ul>
              <li><a href="/browse">Player Stats</a></li>
              <li><a href="/browse?type=clubs">Club Stats</a></li>
              <li><a href="/register?role=dco">Become a Data Scout</a></li>
              <li><a href="/register?role=scout">Become a Scout</a></li>
              <li><a href="/register?role=agent">Agent Programme</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Connect</h4>
            <ul>
              <li><a href="mailto:enejistats@gmail.com"><i class="fas fa-envelope" style="width:16px"/> enejistats@gmail.com</a></li>
              <li><span style="color:var(--muted)"><i class="fas fa-location-dot" style="width:16px"/> Lagos, Nigeria</span></li>
              <li><span style="color:var(--muted)">Mon–Fri · 9am–6pm WAT</span></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© ${T} EnejiStats. All rights reserved.</span>
          <span>
            <a href="/terms-privacy">Terms</a> ·
            <a href="/privacy-terms">Privacy</a> ·
            <a href="/cookies">Cookies</a>
          </span>
        </div>
      </footer>`}function N({target:e,label:s}){const[a,l]=f(0),n=k();return v(()=>{const c=new IntersectionObserver(([i])=>{if(i.isIntersecting){let o=null;const r=1600,d=u=>{o||(o=u);const h=Math.min((u-o)/r,1);l(Math.floor(h*e)),h<1&&requestAnimationFrame(d)};requestAnimationFrame(d),c.unobserve(i.target)}},{threshold:.4});return n.current&&c.observe(n.current),()=>c.disconnect()},[e]),t`<div ref=${n}>
      <div class="num-val">${a.toLocaleString()}+</div>
      <div class="num-label">${s}</div>
    </div>`}function F(){const[e,s]=f(null),[a,l]=f(0),n=k(null);v(()=>{fetch("/api/public/stats").then(r=>{if(!r.ok)throw new Error("Unable to load platform metrics");return r.json()}).then(s).catch(()=>s({players:0,clubs:0,venues:0,matches:0,data_scouts:0}))},[]);const c=e?[{key:"players",label:"Players Registered",icon:"fa-futbol"},{key:"clubs",label:"Clubs Registered",icon:"fa-shield-halved"},{key:"venues",label:"Venues Covered",icon:"fa-location-dot"},{key:"data_scouts",label:"Data-Scouts Available",icon:"fa-binoculars"},{key:"matches",label:"Matches Tracked",icon:"fa-chart-line"}]:[],i=$(()=>l(r=>(r+1)%5),[]),o=$(()=>l(r=>(r+4)%5),[]);return v(()=>{if(e)return n.current=setInterval(i,5e3),()=>clearInterval(n.current)},[e,i]),e?t`<section class="numbers-band">
      <div class="container numbers-grid">
        <div class="metrics-carousel" aria-label="Platform metrics">
          <button class="metric-arrow prev" onClick=${o} aria-label="Previous metric"><i class="fas fa-chevron-left"/></button>
          ${c.map((r,d)=>t`<div key=${r.key} class=${"metric-slide"+(a===d?" active":"")} aria-hidden=${a!==d}>
            <div class="metric-icon"><i class=${"fas "+r.icon}/></div>
            <div class="metric-copy"><${N} target=${Number(e[r.key])||0} label=${r.label}/></div>
          </div>`)}
          <button class="metric-arrow next" onClick=${i} aria-label="Next metric"><i class="fas fa-chevron-right"/></button>
          <div class="metric-dots">${c.map((r,d)=>t`<button key=${r.key} class=${"metric-dot"+(a===d?" active":"")} onClick=${()=>l(d)} aria-label=${"Show "+r.label}/>`)} </div>
        </div>
      </div>
    </section>`:t`<div class="numbers-band"><div class="container numbers-grid">
      <div class="skeleton" style="height:90px;width:70%;border-radius:var(--radius)"/>
    </div></div>`}function I(){const[e,s]=f(null);return v(()=>{fetch("/api/public/leaderboard?limit=5",{headers:{Accept:"application/json"}}).then(async a=>{const l=await a.json().catch(()=>null);if(!a.ok)throw new Error((l==null?void 0:l.detail)||"Unable to load leaderboard");return l||{players:[],clubs:[]}}).then(a=>s({players:Array.isArray(a.players)?a.players:[],clubs:Array.isArray(a.clubs)?a.clubs:[]})).catch(()=>s({players:[],clubs:[]}))},[]),t`<section class="section">
      <div class="container">
        <h2 class="section-title">Latest from the Leaderboard</h2>
        <p class="section-sub">Live rankings updated after every verified match report</p>
        <div class="teaser-grid">
          <div class="mini-card">
            <div class="mini-card-head"><i class="fas fa-user"/> Top Players</div>
            <table class="mini-table">
              <thead><tr><th>Rank</th><th>Player</th><th>Club</th><th>Rating</th></tr></thead>
              <tbody>
                ${e?e.players.map(a=>t`<tr key=${a.rank}>
                  <td><span class="rank-badge">${a.rank}</span></td>
                  <td><strong>${a.name}</strong></td>
                  <td style="color:var(--muted);font-size:0.85rem">${a.club}</td>
                  <td style="color:var(--gold);font-weight:700">${a.rating}</td>
                </tr>`):Array(5).fill(0).map((a,l)=>t`<tr key=${l}><td colspan="4"><div class="skeleton" style="height:24px"/></td></tr>`)}
              </tbody>
            </table>
          </div>
          <div class="mini-card">
            <div class="mini-card-head"><i class="fas fa-shield-halved"/> Top Clubs</div>
            <table class="mini-table">
              <thead><tr><th>Rank</th><th>Club</th><th>State</th><th>Pts</th></tr></thead>
              <tbody>
                ${e?e.clubs.map(a=>t`<tr key=${a.rank}>
                  <td><span class="rank-badge">${a.rank}</span></td>
                  <td><strong>${a.name}</strong></td>
                  <td style="color:var(--muted);font-size:0.85rem">${a.state}</td>
                  <td style="font-weight:700">${a.points}</td>
                </tr>`):Array(5).fill(0).map((a,l)=>t`<tr key=${l}><td colspan="4"><div class="skeleton" style="height:24px"/></td></tr>`)}
              </tbody>
            </table>
          </div>
        </div>
        <div style="text-align:center;margin-top:2rem">
          <a href="/leaderboard" class="btn btn-gold">View Full Leaderboard <i class="fas fa-arrow-right"/></a>
        </div>
      </div>
    </section>`}function O(){const[e,s]=f(null),[a,l]=f("");return v(()=>{let n=!1;const c=(new URLSearchParams(window.location.search).get("country")||"NG").toUpperCase().slice(0,2);return fetch("/api/config/pricing?country="+encodeURIComponent(c),{headers:{Accept:"application/json"}}).then(async i=>{const o=await i.json().catch(()=>null);if(!i.ok)throw new Error((o==null?void 0:o.detail)||"Unable to load pricing");return o}).then(i=>{if(n)return;const o=(i==null?void 0:i.subscription_plans)||{},r=["player","club","agent"],d=[];if(r.forEach(u=>{var C,S;const h=o[u];let g="",p=h;(u==="player"||u==="club")&&(g="professional",p=(h==null?void 0:h[g])||{});const w=Array.isArray(p)?p:Object.values(p||{}),b=w.find(y=>String((y==null?void 0:y.key)||"").toLowerCase()==="monthly")||w[0];b&&d.push({name:u.charAt(0).toUpperCase()+u.slice(1)+(g?" · Professional":""),price:Number((S=(C=b.amount)!=null?C:b.price)!=null?S:0),features:["Monthly subscription",b.discount||"Flexible subscription options",u==="player"||u==="club"?"Level-based pricing":"Role-based pricing","View full pricing and token packages"]})}),!d.length)throw new Error("No public pricing plans are currently available");s(d),l("")}).catch(i=>{n||(s([]),l((i==null?void 0:i.message)||"Unable to load pricing"))}),()=>{n=!0}},[]),t`<section class="section section-light">
      <div class="container">
        <h2 class="section-title">Simple, Transparent Pricing</h2>
        <p class="section-sub">Choose the plan that fits your role. Pay monthly, quarterly, or yearly.</p>
        <div class="pricing-grid">
          ${e===null?Array(3).fill(0).map((n,c)=>t`<div key=${c} class="skeleton" style="height:280px;border-radius:var(--radius)"/>`):e.length?e.map((n,c)=>t`<div key=${c} class="plan-card">
              <div class="plan-name">${n.name}</div>
              <div class="plan-price">${n.price>0?E(n.price):"Unavailable"}${n.price>0?t`<span>/mo</span>`:""}</div>
              <div style="margin:1rem 0">
                ${(n.features||[]).map((i,o)=>t`<div key=${o} class="plan-feature"><i class="fas fa-check"/><span>${i}</span></div>`)}
              </div>
              <a href="/pricing" class="btn btn-gold" style="width:100%;justify-content:center">View Plan</a>
            </div>`):t`<div style="grid-column:1/-1;text-align:center;padding:2rem;color:var(--muted)">
              <i class="fas fa-circle-exclamation" style="font-size:1.5rem;margin-bottom:.6rem"/>
              <div>${a||"Pricing is temporarily unavailable."}</div>
              <a href="/pricing" style="display:inline-block;margin-top:1rem;color:var(--gold);font-weight:600">Open Pricing →</a>
            </div>`}
        </div>
        <div style="text-align:center;margin-top:2rem">
          <a href="/pricing" style="color:var(--gold);font-weight:600">See all plans and token packages →</a>
        </div>
      </div>
    </section>`}function j(){return t`
      <div>
        <${P}/>

        <!-- HERO -->
        <section class="hero">
          <div class="hero-content">
            <h1>Nigeria's Trusted<br/><span class="gold">Football Data</span> Platform</h1>
            <p class="hero-tag">Tracking talent with precision, integrity and reliability</p>
            <div class="hero-ctas">
              <a href="/register" class="btn btn-gold"><i class="fas fa-user-plus"/> Register Free</a>
              <a href="/browse" class="btn btn-outline-white"><i class="fas fa-search"/> Browse Players</a>
            </div>
          </div>
        </section>

        <!-- TRUST STRIP -->
        <div class="trust-strip">
          <div style="overflow:hidden">
            <div class="trust-inner">
              ${["Players Registered","Clubs Onboarded","Matches Tracked","Data Scouts Active","Verified Reports","Nigerian States Covered"].concat(["Players Registered","Clubs Onboarded","Matches Tracked","Data Scouts Active","Verified Reports","Nigerian States Covered"]).map((e,s)=>t`
                <span key=${s} class="trust-item"><i class="fas fa-check-circle"/> ${e}</span>
              `)}
            </div>
          </div>
        </div>

        <!-- NUMBERS BAND -->
        <${F}/>

        <!-- WHO WE SERVE -->
        <section class="section section-light">
          <div class="container">
            <h2 class="section-title">Built for Every Stakeholder</h2>
            <p class="section-sub">From grassroots players to professional clubs — EnejiStats has you covered.</p>
            <div class="roles-grid">
              ${[{icon:"fa-futbol",name:"Players",desc:"Track your performance, showcase your stats to scouts and clubs, and build your verified profile.",href:"/register?role=player"},{icon:"fa-shield-halved",name:"Clubs",desc:"Monitor squad performance, request verified match stats, and find new talent through our network.",href:"/register?role=club"},{icon:"fa-binoculars",name:"Scouts",desc:"Access verified player data, compare performances, and find the next African football star.",href:"/register?role=scout"},{icon:"fa-handshake",name:"Agents",desc:"Manage your player portfolio, track their performance, and connect with clubs looking for talent.",href:"/register?role=agent"}].map((e,s)=>t`<div key=${s} class="role-card" onClick=${()=>window.location.href=e.href}>
                <div class="role-icon"><i class=${"fas "+e.icon}/></div>
                <div class="role-name">${e.name}</div>
                <div class="role-desc">${e.desc}</div>
                <span class="learn-more">Learn more →</span>
              </div>`)}
            </div>
          </div>
        </section>

        <!-- HOW IT WORKS -->
        <section class="section">
          <div class="container">
            <h2 class="section-title">How EnejiStats Works</h2>
            <p class="section-sub">Four simple steps to verified football data</p>
            <div class="steps-grid">
              ${[{n:1,title:"Register",desc:"Create your free account and choose your role — player, club, scout, or agent."},{n:2,title:"Request Stats",desc:"Submit a match stats request and our verified Data Collection Officers gather the data."},{n:3,title:"Verify",desc:"Our supervisors review and approve all submitted data for 100% accuracy."},{n:4,title:"Showcase",desc:"Your verified stats appear on your public profile and the live leaderboard."}].map(e=>t`<div key=${e.n} class="step">
                <div class="step-num">${e.n}</div>
                <h3>${e.title}</h3>
                <p>${e.desc}</p>
              </div>`)}
            </div>
          </div>
        </section>

        <!-- LEADERBOARD TEASER -->
        <div style="background:rgba(255,255,255,0.02)">
          <${I}/>
        </div>

        <!-- PRICING TEASER -->
        <${O}/>

        <!-- TESTIMONIALS -->
        <section class="section">
          <div class="container">
            <h2 class="section-title">What Our Users Say</h2>
            <div class="testimonials-grid">
              ${[{q:"EnejiStats transformed how we scout talent. The data is verified and reliable — exactly what we need.",name:"Coach Emmanuel",role:"Head Coach, Enyimba FC"},{q:"As a player, having verified stats on my profile opened doors I never thought possible. Scouts reached out within weeks.",name:"Emeka Okafor",role:"Striker, Shooting Stars"},{q:"The leaderboard keeps me motivated every week. Real data, real rankings — this is what Nigerian football needed.",name:"Taiwo Adesanya",role:"Midfielder, NPFL"}].map((e,s)=>t`<div key=${s} class="testimonial-card">
                <div class="testimonial-quote">"${e.q}"</div>
                <div class="testimonial-user">
                  <div class="user-avatar">${e.name[0]}</div>
                  <div>
                    <div class="user-name">${e.name}</div>
                    <div class="user-role">${e.role}</div>
                  </div>
                </div>
              </div>`)}
            </div>
          </div>
        </section>

        <!-- CTA BANNER -->
        <div class="container">
          <div class="cta-banner">
            <h2>Ready to Track Your Football Journey?</h2>
            <p>Join thousands of players, clubs, scouts and agents on Nigeria's trusted football data platform.</p>
            <a href="/register" class="btn btn-gold"><i class="fas fa-user-plus"/> Get Started Free</a>
          </div>
        </div>

        <${L}/>
      </div>`}R(t`<${j}/>`,document.getElementById("app"))})();
