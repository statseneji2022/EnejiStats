import{l as Oe,d as ye,A as da,b as Le,h as pa,p as ua,a as fa}from"./htm.module-QoCR7GgN.js";var ga=0;function A(L,k,g,F,E,S){k||(k={});var q,t,X=k;if("ref"in X)for(t in X={},k)t=="ref"?q=k[t]:X[t]=k[t];var te={type:L,props:X,key:g,ref:q,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--ga,__i:-1,__u:0,__source:E,__self:S};if(typeof L=="function"&&(q=L.defaultProps))for(t in q)X[t]===void 0&&(X[t]=q[t]);return Oe.vnode&&Oe.vnode(te),te}const Te=L=>L.replace(/_/g," ").replace(/\b\w/g,k=>k.toUpperCase()),ze=(L,k)=>{var g;return(L==="competition"?[k.category,k.age_group,k.place,k.start_date?`${k.start_date}${k.end_date?` – ${k.end_date}`:""}`:"",k.status]:[k.description,((g=k.applies_to)==null?void 0:g.length)===1?`${Te(k.applies_to[0])}s only`:""]).filter(Boolean).join(" · ")};async function Ie(L,k,g,F){const E=new URLSearchParams;k&&E.set("q",k),L==="level"&&g&&E.set("applies_to",g),L==="competition"&&E.set("limit","20");const S=await fetch(`/api/catalogue/${L==="competition"?"competitions":"levels"}?${E}`,{headers:{Accept:"application/json"},credentials:"include",signal:F});if(!S.ok)throw new Error(`HTTP ${S.status}`);const q=await S.json(),t=L==="competition"?q==null?void 0:q.competitions:q==null?void 0:q.levels;return Array.isArray(t)?t:[]}function qe({kind:L,id:k,value:g,onPick:F,label:E,appliesTo:S,required:q,disabled:t,placeholder:X,hint:te,error:oe}){const[se,$e]=ye(""),[j,re]=ye(!1),[pe,ve]=ye(null),[we,ie]=ye(!1),[J,ne]=ye(null),he=da(null),ee=L==="competition"?"competition":"level";Le(()=>{if(!j||g)return;const _=new AbortController,Z=window.setTimeout(()=>{ie(!1),Ie(L,se.trim(),S,_.signal).then(ve).catch(()=>{_.signal.aborted||(ve([]),ie(!0))})},se?250:0);return()=>{window.clearTimeout(Z),_.abort()}},[j,se,L,S,g]),Le(()=>{if(!g||(J==null?void 0:J.name)===g)return;const _=new AbortController;return Ie(L,g,S,_.signal).then(Z=>{var xe;return ne((xe=Z.find(ke=>ke.name.toLowerCase()===g.toLowerCase()))!=null?xe:null)}).catch(()=>{}),()=>_.abort()},[g,L,S]),Le(()=>{if(!j)return;const _=Z=>{he.current&&!he.current.contains(Z.target)&&re(!1)};return document.addEventListener("mousedown",_),()=>document.removeEventListener("mousedown",_)},[j]);const ce=_=>{ne(_),re(!1),$e(""),F(_.name,_)},de=()=>{ne(null),ve(null),F("",null),re(!0)},ae=E?A("label",{class:"ecp__label",for:k,children:[E,q?A("span",{class:"ecp__req","aria-hidden":"true",children:" *"}):null]}):null;if(g){const _=J&&J.name.toLowerCase()===g.toLowerCase()?J:null,Z=_?ze(L,_):"";return A("div",{class:"ecp",children:[ae,A("div",{class:"ecp__chosen",children:[A("span",{class:"ecp__icon","aria-hidden":"true",children:A("i",{class:`fas ${L==="competition"?"fa-trophy":"fa-layer-group"}`})}),A("span",{class:"ecp__text",children:[A("strong",{children:g}),Z?A("small",{children:Z}):null,_!=null&&_.canonical_id?A("small",{class:"ecp__id",children:_.canonical_id}):null]}),A("button",{type:"button",id:k,class:"ecp__change",onClick:de,disabled:t,children:"Change"})]}),oe?A("small",{class:"ecp__error",role:"alert",children:oe}):te?A("small",{class:"ecp__hint",children:te}):null]})}return A("div",{class:"ecp",ref:he,onKeyDown:_=>{_.key==="Escape"&&re(!1)},children:[ae,A("input",{id:k,class:"ecp__input",type:"search",role:"combobox","aria-expanded":j,"aria-controls":`${k}-list`,"aria-autocomplete":"list","aria-invalid":oe?!0:void 0,value:se,autoComplete:"off",disabled:t,required:q,placeholder:X!=null?X:L==="competition"?"Search registered competitions":"Search levels",onFocus:()=>re(!0),onInput:_=>{$e(_.currentTarget.value),re(!0)}}),j?A("ul",{class:"ecp__list",id:`${k}-list`,role:"listbox","aria-label":`${Te(ee)} results`,children:pe===null?A("li",{class:"ecp__note",children:"Searching…"}):we?A("li",{class:"ecp__note ecp__note--bad",children:["The ",ee," list could not be loaded. Check your connection and try again."]}):pe.length?pe.map(_=>{const Z=ze(L,_);return A("li",{role:"presentation",children:A("button",{type:"button",role:"option","aria-selected":"false",class:"ecp__option",onClick:()=>ce(_),children:[A("span",{class:"ecp__icon","aria-hidden":"true",children:A("i",{class:`fas ${L==="competition"?"fa-trophy":"fa-layer-group"}`})}),A("span",{class:"ecp__text",children:[A("strong",{children:_.name}),Z?A("small",{children:Z}):null,_.canonical_id?A("small",{class:"ecp__id",children:_.canonical_id}):null]})]})},_.id)}):A("li",{class:"ecp__note",children:[se.trim()?`No registered ${ee} matches “${se.trim()}”.`:`No ${ee} has been registered yet.`," ",L==="competition"?"Competitions are registered by the Communications Officer or the admin.":"Levels are created by the admin."]})}):null,oe?A("small",{class:"ecp__error",role:"alert",children:oe}):te?A("small",{class:"ecp__hint",children:te}):null]})}(function(){const{h:L,render:k}=ua,{useState:g,useEffect:F,useRef:E,useCallback:S,useMemo:q}=fa,t=pa.bind(L),X={Goalkeeper:["GK"],Defender:["CB","RB","LB","RWB","LWB"],Midfielder:["CDM","CM","CAM","RM","LM"],Attacker:["ST","CF","LW","RW"]},te=["Professional","Semi-Professional","Academy","Local","University"],oe=["English","French","Arabic","Portuguese","Hausa","Yoruba","Igbo","Swahili","Amharic","Zulu","Afrikaans","Twi","Wolof","Fulani","Spanish","German","Italian"],se=["B.Sc.","M.Sc.","Ph.D.","HND","OND","O-Level (WAEC/NECO)","A-Level","NCE","MBA","B.Eng.","B.Ed.","B.Tech.","Other"],$e=new Date().getFullYear(),j=a=>a&&a.replace(/\b\w/g,e=>e.toUpperCase());function re(a){return String(a==null?"":a).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function pe(a,e){const o=new Date,l=i=>i.toLocaleDateString("en-GB",{day:"2-digit",month:"long",year:"numeric"}),d=ie.find(i=>i.id===e)||{},s=a.firstName||"",r=a.lastName||"",p=a.fullName||[s,a.middleName,r].filter(Boolean).join(" ")||"",m=a.clubName||a.agencyName||a.affiliatedClub||"";return{fullName:p||"Not provided",firstName:s||p.split(" ")[0]||"Not provided",lastName:r||p.split(" ").slice(-1)[0]||"",email:a.email||"Not provided",phone:a.phone||"Not provided",userId:"Will be assigned upon successful registration",userType:d.label||e||"",userRole:d.label||e||"",userCategory:a.playerLevel||a.clubLevel||a.agentType||a.affiliationType||"Standard",department:a.roleInOrg||a.specialization||"N/A",organization:a.affiliatedClub||a.agencyName||"N/A",businessName:m||"N/A",registrationDate:l(o),acceptedDate:l(o),currentDate:l(o),applicationName:"EnejiStats",companyName:"Enejistats"}}function ve(a,e){return a.replace(/\{\{(\w+)\}\}/g,(o,l)=>e.hasOwnProperty(l)?re(e[l]):"")}async function we(a){try{const e=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(a));return Array.from(new Uint8Array(e)).map(o=>o.toString(16).padStart(2,"0")).join("")}catch{return""}}const ie=[{id:"player",icon:"⚽",label:"Player",desc:"Track match stats, manage your profile, connect with agents."},{id:"club",icon:"🏟️",label:"Club",desc:"Manage your squad and request professional stats tracking."},{id:"scout",icon:"🔍",label:"Scout",desc:"Search, watchlist and compare players across Africa."},{id:"agent",icon:"🤝",label:"Agent",desc:"Represent players, manage contracts and generate reports."},{id:"dco",icon:"📋",label:"Data-Collection Officer",desc:"Earn by tracking match statistics in real time on the pitch."},{id:"supervisor",icon:"👁️",label:"Supervisor",desc:"Oversee Data-Collection Officers and validate match statistics."}];function J(a,e){F(()=>{function o(l){a.current&&!a.current.contains(l.target)&&e()}return document.addEventListener("mousedown",o),()=>document.removeEventListener("mousedown",o)},[a,e])}function ne(a,e,o){const[l,d]=g(e);return F(()=>{let s=!1;return fetch(a).then(r=>r.ok?r.json():Promise.reject()).then(r=>{if(s)return;const p=o?o(r):r;p&&(Array.isArray(p)?p.length>0:Object.keys(p).length>0)&&d(p)}).catch(()=>{}),()=>{s=!0}},[a]),l}function he(){const a=ne("/api/config/positions",X,d=>d.positions||d.data||d),e=ne("/api/config/player-levels",te,d=>Array.isArray(d)?d:d.levels||d.data||te),o=ne("/api/public/countries",[],d=>(Array.isArray(d)?d:d.countries||d.data||[]).map(r=>({code:r.code||r.v||r.value||r.id,name:r.name||r.l||r.label||r.code||r.v||r.value||r.id,regionLabel:r.region_label||"State / Region",subregionLabel:r.subregion_label||"LGA / Local Area"})).filter(r=>r.code&&r.name)),l=q(()=>Object.values(a).flat(),[a]);return{posMap:a,playerLevels:e,countries:o,allPositions:l}}function ee(a){const[e,o]=g([]),[l,d]=g(!1),[s,r]=g("State / Region");return F(()=>{if(!a){o([]),r("State / Region");return}const p=new AbortController;return d(!0),fetch("/api/public/countries/"+encodeURIComponent(String(a).toUpperCase())+"/regions",{credentials:"include",signal:p.signal}).then(m=>m.ok?m.json():Promise.reject(new Error("regions request failed"))).then(m=>{const i=Array.isArray(m)?m:m.regions||[];o(i.map(n=>typeof n=="string"?n:(n==null?void 0:n.name)||(n==null?void 0:n.state)||(n==null?void 0:n.region)||"").filter(Boolean)),r(m.region_label||"State / Region")}).catch(m=>{m.name!=="AbortError"&&o([])}).finally(()=>{p.signal.aborted||d(!1)}),()=>p.abort()},[a]),[e,l,s]}function ce(a,e){const[o,l]=g([]),[d,s]=g(!1),[r,p]=g("LGA / Local Area");return F(()=>{if(!a||!e){l([]),p("LGA / Local Area");return}const m=new AbortController;s(!0);const i="/api/public/countries/"+encodeURIComponent(String(a).toUpperCase())+"/regions/"+encodeURIComponent(e)+"/subregions";return fetch(i,{credentials:"include",signal:m.signal}).then(n=>n.ok?n.json():Promise.reject(new Error("subregions request failed"))).then(n=>{const v=Array.isArray(n)?n:n.subregions||[];l(v.map($=>typeof $=="string"?$:($==null?void 0:$.name)||($==null?void 0:$.lga)||($==null?void 0:$.subregion)||"").filter(Boolean)),p(n.subregion_label||"LGA / Local Area")}).catch(n=>{n.name!=="AbortError"&&l([])}).finally(()=>{m.signal.aborted||s(!1)}),()=>m.abort()},[a,e]),[o,d,r]}let de=null;function ae(a,e="info"){if(!de)return;const o=Date.now();de(l=>[...l,{id:o,msg:a,type:e}]),setTimeout(()=>de(l=>l.filter(d=>d.id!==o)),4e3)}function _(){const[a,e]=g([]);return F(()=>(de=e,()=>{de=null}),[]),t`<div class="toast-container">${a.map(o=>t`<div key=${o.id} class=${"toast "+o.type}>${o.msg}</div>`)}</div>`}function Z({size:a}){return t`<a href="/" class="logo-link">
    <img src="/static/images/eneji-stats-branding.png" alt="EnejiStats" class="eneji-logo-img"/>
  </a>`}function xe(){const[a,e]=g(!1);return t`
    <header class="site-header" role="banner">
      <div class="inner">
        <${Z}/>
        <button class="hamburger" onClick=${()=>e(o=>!o)} aria-label="Toggle menu" aria-expanded=${a}>
          <i class=${a?"fas fa-times":"fas fa-bars"} aria-hidden="true"></i>
        </button>
        <ul class=${"site-nav"+(a?" open":"")} role="list">
          <li><a href="/">Home</a></li>
          <li><a href="/about">About</a></li>
          <li><a href="/livescore">Livescore</a></li>
          <li><a href="/leaderboard">Leaderboard</a></li>
          <li><a href="/pricing">Pricing</a></li>
          <li><a href="/contact">Contact</a></li>
          <li><a href="/register" class="btn-register active">Register</a></li>
          <li><a href="/login">Sign In</a></li>
        </ul>
      </div>
    </header>`}function ke(){return t`
    <footer class="site-footer" role="contentinfo">
      <div class="footer-grid">
        <div class="footer-col">
          <h4>About</h4>
          <p>EnejiStats is Africa's trusted football data platform — data-driven talent tracking across Nigeria and the continent.</p>
          <p style="margin-top:8px;font-style:italic;color:#f5b800;font-size:.8rem">Tracking talent with precision, integrity and reliability.</p>
        </div>
        <div class="footer-col">
          <h4>Quick Links</h4>
          <ul>${["Home","About","Pricing","Leaderboard","Contact","Register"].map(a=>t`<li key=${a}><a href=${a==="Home"?"/":`/${a.toLowerCase()}`}>${a}</a></li>`)}</ul>
        </div>
        <div class="footer-col">
          <h4>For Users</h4>
          <ul>
            <li><a href="#">Player Stats</a></li>
            <li><a href="#">Club Stats</a></li>
            <li><a href="/register?role=dco">Become a Data-Collection Officer</a></li>
            <li><a href="/register?role=scout">Become a Scout</a></li>
            <li><a href="/register?role=agent">Agent Programme</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Connect</h4>
          <p><a href="mailto:enejistats@gmail.com">enejistats@gmail.com</a></p>
          <div class="footer-social">
            ${[["fab fa-twitter","#"],["fab fa-facebook","#"],["fab fa-instagram","#"],["fab fa-linkedin","#"],["fab fa-youtube","#"]].map(([a,e],o)=>t`<a key=${o} href=${e} target="_blank" rel="noopener noreferrer"><i class=${a}></i></a>`)}
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${$e} EnejiStats. All rights reserved.</span>
        <span><a href="/privacy-terms" style="margin-left:12px">Terms</a><a href="/privacy-terms#privacy" style="margin-left:12px">Privacy</a><a href="/cookies" style="margin-left:12px">Cookies</a></span>
      </div>
    </footer>`}function Re({current:a}){const e=["Choose Role","Your Details","Challenge & Review"];return t`
    <div style="margin-bottom:28px">
      <div class="step-indicator" role="list" aria-label="Registration steps">
        ${e.map((o,l)=>t`
          <div key=${l} class="step-wrap" role="listitem">
            <div class=${"step-bubble"+(l<a?" done":l===a?" active":"")}
              aria-label=${o+(l<a?" — completed":l===a?" — current":"")}
              aria-current=${l===a?"step":void 0}>
              ${l<a?t`<i class="fas fa-check" style="font-size:.7rem" aria-hidden="true"></i>`:l+1}
            </div>
            <div class="step-label" style=${l===a?"color:#f5b800":""}>${o}</div>
          </div>
          ${l<e.length-1?t`<div class=${"step-line"+(l<a?" done":"")} aria-hidden="true"></div>`:""}
        `)}
      </div>
    </div>`}function ue({value:a,onChange:e,label:o,required:l}){const[d,s]=g(a?"captured":"idle"),r=()=>{if(s("loading"),!navigator.geolocation){s("error"),ae("Geolocation is not supported by your browser.","error");return}navigator.geolocation.getCurrentPosition(p=>{e({lat:p.coords.latitude,lng:p.coords.longitude,acc:p.coords.accuracy}),s("captured")},p=>{s("error"),ae("Could not get location — check permissions and retry.","error")},{enableHighAccuracy:!0,timeout:15e3})};return t`
    <div class="form-group" style="margin-bottom:0">
      <label>${o||"GPS Location"}${l?t`<span class="req"> *</span>`:""}</label>
      <button type="button" class=${"btn btn-sm "+(d==="captured"?"btn-success":"btn-primary")} onClick=${r}>
        <i class="fas fa-map-marker-alt" aria-hidden="true"></i>
        ${d==="loading"?"Getting location…":d==="captured"?"✓ Location captured — tap to update":"📍 Get My Location"}
      </button>
      ${d==="loading"?t`<p class="helper-text" style="margin-top:6px"><i class="fas fa-spinner fa-spin" aria-hidden="true"></i> Acquiring GPS…</p>`:""}
      ${d==="error"?t`<p class="error-text"  style="margin-top:6px"><i class="fas fa-exclamation-triangle" aria-hidden="true"></i> Failed — check browser permissions and retry.</p>`:""}
      ${d==="captured"&&a?t`
        <div class="gps-coords" style="margin-top:8px" aria-live="polite">
          Lat: ${a.lat.toFixed(6)} | Lng: ${a.lng.toFixed(6)} | ±${a.acc.toFixed(0)}m
        </div>
        <div style="margin-top:10px;border-radius:8px;overflow:hidden;height:150px">
          <iframe src=${"https://maps.google.com/maps?q="+a.lat+","+a.lng+"&z=15&output=embed"}
            allowfullscreen loading="lazy" style="width:100%;height:100%;border:none"
            title="Your location on map"></iframe>
        </div>`:""}
    </div>`}function Fe(a){if(!a)return{score:0,label:"",color:""};let e=0;a.length>=8&&e++,/[A-Z]/.test(a)&&e++,/[0-9]/.test(a)&&e++,/[^A-Za-z0-9]/.test(a)&&e++;const o=["Weak","Fair","Strong","Very Strong"],l=["#ef4444","#f97316","#f59e0b","#22c55e"];return{score:e,label:o[e-1]||"",color:l[e-1]||"#ef4444"}}function De({pw:a}){const{score:e,label:o,color:l}=Fe(a),d=[{label:"8+ chars",met:a.length>=8},{label:"Uppercase",met:/[A-Z]/.test(a)},{label:"Number",met:/[0-9]/.test(a)},{label:"Special",met:/[^A-Za-z0-9]/.test(a)}];return a?t`
    <div>
      <div class="pw-bar" role="progressbar" aria-valuenow=${e*25} aria-valuemin="0" aria-valuemax="100">
        <div class="pw-fill" style=${{width:e/4*100+"%",background:l}}></div>
      </div>
      <p class="pw-label" style=${{color:l}}>${o}</p>
      <div class="pw-rules" aria-label="Password requirements">
        ${d.map((s,r)=>t`<span key=${r} class=${"pw-rule"+(s.met?" met":"")}>
          <i class=${"fas fa-"+(s.met?"check":"times")} style="font-size:.65rem;margin-right:3px" aria-hidden="true"></i>${s.label}
        </span>`)}
      </div>
    </div>`:null}function Be(a){return a<1024*1024?(a/1024).toFixed(1)+"KB":(a/(1024*1024)).toFixed(2)+"MB"}function le({id:a,label:e,accept:o,maxMB:l,required:d,value:s,onChange:r,hint:p}){var $;const m=E(),i=(l||1)*1024*1024,n=u=>{const b=u.target.files[0];if(b){if(b.size>i){ae("File too large. Max "+(l||1)+"MB","error");return}r(b)}},v=s&&(($=s.type)!=null&&$.startsWith("image/"))?URL.createObjectURL(s):null;return t`
    <div class="form-group" style="margin-bottom:0">
      <label for=${"file-"+a}>${e}${d?t`<span class="req"> *</span>`:""}</label>
      <div class="file-upload-area" onClick=${()=>m.current.click()} role="button" tabIndex="0"
        onKeyDown=${u=>u.key==="Enter"&&m.current.click()}>
        <div class="icon"><i class="fas fa-cloud-upload-alt" aria-hidden="true"></i></div>
        <p>${s?"Click to change":"Click to upload"}</p>
        ${p?t`<p style="font-size:.72rem;color:#475569;margin-top:3px">${p}</p>`:""}
      </div>
      ${s?t`
        <div class="file-preview">
          ${v?t`<img src=${v} alt="Preview of uploaded file"/>`:""}
          <div class="file-info"><span>${s.name}</span><small>${Be(s.size)}</small></div>
          <button type="button" class="btn btn-sm btn-danger" onClick=${u=>{u.stopPropagation(),r(null)}} aria-label="Remove file">
            <i class="fas fa-trash" aria-hidden="true"></i>
          </button>
        </div>`:""}
      <input ref=${m} id=${"file-"+a} type="file" accept=${o} style="display:none" onChange=${n}/>
    </div>`}function Me({value:a,onChange:e}){const[o,l]=g("idle"),d=E(),s=S(r=>{if(clearTimeout(d.current),!r.includes("@")||!r.includes(".")){l("idle");return}l("checking"),d.current=setTimeout(async()=>{try{const m=await(await fetch("/api/auth/check-email?email="+encodeURIComponent(r))).json();l(m.available?"ok":"taken")}catch{l("idle")}},300)},[]);return t`
    <div class="form-group">
      <label for="email-field">Email Address <span class="req">*</span></label>
      <div class="input-group">
        <input id="email-field" type="email" class="form-control" value=${a}
          onInput=${r=>{e(r.target.value),s(r.target.value)}}
          placeholder="you@example.com" autocomplete="email"
          aria-describedby="email-status-msg" aria-invalid=${o==="taken"?"true":"false"}/>
        <span class="input-icon" aria-hidden="true">
          ${o==="checking"?t`<i class="fas fa-spinner fa-spin"></i>`:""}
          ${o==="ok"?t`<i class="fas fa-check"  style="color:#22c55e"></i>`:""}
          ${o==="taken"?t`<i class="fas fa-times"  style="color:#ef4444"></i>`:""}
        </span>
      </div>
      ${o==="ok"?t`<p id="email-status-msg" class="email-status ok"   role="status"><i class="fas fa-check-circle" aria-hidden="true"></i> Email available</p>`:""}
      ${o==="taken"?t`<p id="email-status-msg" class="email-status err"  role="alert"><i class="fas fa-times-circle" aria-hidden="true"></i> Already registered — <a href="/login">Sign in?</a></p>`:""}
    </div>`}function fe({label:a,value:e,onChange:o,countries:l,required:d,placeholder:s}){const[r,p]=g(""),[m,i]=g(!1),n=E(),v=S(()=>i(!1),[]);J(n,v);const $=l.find(y=>y.code===e),u=q(()=>l.filter(y=>y.name.toLowerCase().includes(r.toLowerCase())).slice(0,40),[l,r]),b=y=>{o(y.code),p(""),i(!1)};return t`
    <div class="form-group" ref=${n}>
      <label>${a||"Country"}${d?t`<span class="req"> *</span>`:""}</label>
      <div class="smart-select-wrap">
        <div class="input-group">
          <input class="form-control" value=${$?$.name:r}
            onInput=${y=>{p(y.target.value),o(""),i(!0)}}
            onFocus=${()=>i(!0)}
            placeholder=${s||"Search country…"}
            aria-autocomplete="list" aria-expanded=${m} role="combobox"/>
          <span class="input-icon" aria-hidden="true"><i class="fas fa-chevron-down" style="font-size:.7rem"></i></span>
        </div>
        ${m&&u.length?t`
          <div class="smart-select-results" role="listbox">
            ${u.map(y=>t`
              <div key=${y.code} class="smart-select-item" role="option"
                onMouseDown=${G=>{G.preventDefault(),b(y)}}>
                <span>${y.name}</span><small style="color:var(--muted);margin-left:8px">${y.code}</small>
              </div>`)}
          </div>`:""}
      </div>
    </div>`}function ge({states:a,loading:e,regionLabel:o,value:l,onChange:d,phOverride:s}){const[r,p]=g(l||""),[m,i]=g(!1),n=E(),v=S(()=>i(!1),[]);J(n,v),F(()=>{l!==void 0&&l!==r&&p(l||"")},[l]);const $=s||(o?"Select "+o.toLowerCase()+"…":"Select state / region…"),u=q(()=>(a||[]).filter(b=>b.toLowerCase().includes(r.toLowerCase())).slice(0,60),[a,r]);return e?t`<div class="loading-shimmer" style="margin-top:6px"></div>`:t`
    <div class="smart-select-wrap" ref=${n}>
      <div class="input-group">
        <input class="form-control" value=${r}
          onInput=${b=>{p(b.target.value),d(""),i(!0)}}
          onFocus=${()=>{i(!0),p("")}}
          placeholder=${$}
          aria-autocomplete="list" aria-expanded=${m} role="combobox"/>
        <span class="input-icon" aria-hidden="true"><i class="fas fa-chevron-down" style="font-size:.7rem"></i></span>
      </div>
      ${m&&u.length?t`
        <div class="smart-select-results" role="listbox">
          ${u.map(b=>t`
            <div key=${b} class="smart-select-item" role="option"
              onMouseDown=${y=>{y.preventDefault(),p(b),d(b),i(!1)}}>
              ${b}
            </div>`)}
        </div>`:""}
    </div>`}function me({lgas:a,loading:e,subregionLabel:o,value:l,onChange:d,phOverride:s}){const[r,p]=g(l||""),[m,i]=g(!1),n=E(),v=S(()=>i(!1),[]);J(n,v),F(()=>{l!==void 0&&l!==r&&p(l||"")},[l]);const $=s||(o?"Search "+o.toLowerCase()+"…":"Search local area…"),u=q(()=>(a||[]).filter(b=>b.toLowerCase().includes(r.toLowerCase())).slice(0,50),[a,r]);return e?t`<div class="loading-shimmer" style="margin-top:6px"></div>`:t`
    <div class="smart-select-wrap" ref=${n}>
      <div class="input-group">
        <input class="form-control" value=${r} placeholder=${$}
          onInput=${b=>{p(b.target.value),d(""),i(!0)}}
          onFocus=${()=>i(!0)}
          aria-autocomplete="list" aria-expanded=${m} role="combobox"/>
        <span class="input-icon" aria-hidden="true"><i class="fas fa-chevron-down" style="font-size:.7rem"></i></span>
      </div>
      ${m&&u.length?t`
        <div class="smart-select-results" role="listbox">
          ${u.map(b=>t`
            <div key=${b} class="smart-select-item" role="option"
              onMouseDown=${y=>{y.preventDefault(),p(b),d(b),i(!1)}}>
              ${b}
            </div>`)}
        </div>`:""}
    </div>`}function Se({d:a,set:e,countries:o,required:l,title:d,subtitle:s,gpsField:r,gpsLabel:p}){const[m,i,n]=ee(a.country),[v,$,u]=ce(a.country,a.state);a[r||"gps"];const[y,G]=g(""),[B,N]=g(!1),P=E(),x=S(()=>N(!1),[]);J(P,x);const H=(o||[]).find(f=>f.code===a.country),h=q(()=>(o||[]).filter(f=>f.name.toLowerCase().includes(y.toLowerCase())).slice(0,50),[o,y]);return t`
    <div class="section-block">
      <div class="section-block-title"><i class="fas fa-map-marker-alt" aria-hidden="true"></i> ${d||"Location"}</div>
      ${s?t`<p class="helper-text" style="margin-bottom:12px">${s}</p>`:""}
      <div class="form-row" style="margin-bottom:12px">
        <div class="form-group" style="margin-bottom:0">
          <label>Country${l?t`<span class="req"> *</span>`:""}</label>
          <div class="smart-select-wrap" ref=${P}>
            <div class="input-group">
              <input class="form-control"
                value=${H?H.name:y}
                onInput=${f=>{G(f.target.value),e("country",""),e("state",""),e("lga",""),N(!0)}}
                onFocus=${()=>{N(!0),G("")}}
                placeholder="Search country…"
                aria-autocomplete="list" aria-expanded=${B} role="combobox"/>
              <span class="input-icon" aria-hidden="true"><i class="fas fa-globe-africa" style="font-size:.75rem"></i></span>
            </div>
            ${B&&h.length?t`
              <div class="smart-select-results" role="listbox">
                ${h.map(f=>t`
                  <div key=${f.code} class="smart-select-item" role="option"
                    onMouseDown=${I=>{I.preventDefault(),e("country",f.code),e("state",""),e("lga",""),G(""),N(!1)}}>
                    <span>${f.name}</span><small style="color:var(--muted);margin-left:8px">${f.code}</small>
                  </div>`)}
              </div>`:""}
          </div>
        </div>
        <div class="form-group" style="margin-bottom:0">
          <label>${n}${l?t`<span class="req"> *</span>`:""}</label>
          <${ge} states=${m} loading=${i} regionLabel=${n}
            value=${a.state||""}
            onChange=${f=>{e("state",f),e("lga","")}}/>
        </div>
      </div>
      <div class="form-row" style="margin-bottom:16px">
        <div class="form-group" style="margin-bottom:0">
          <label>${u}${l?t`<span class="req"> *</span>`:""}</label>
          <${me} lgas=${v} loading=${$} subregionLabel=${u}
            value=${a.lga||""}
            onChange=${f=>e("lga",f)}/>
        </div>
      </div>
    </div>`}function Pe({value:a,onChange:e,required:o}){const[l,d]=g(a||""),[s,r]=g(!1),p=E(),m=S(()=>r(!1),[]);J(p,m),F(()=>{a&&d(a)},[a]);const i=q(()=>se.filter(n=>n.toLowerCase().includes(l.toLowerCase())),[l]);return t`
    <div class="form-group">
      <label>Educational Qualification${o?t`<span class="req"> *</span>`:""}</label>
      <div class="smart-select-wrap" ref=${p}>
        <div class="input-group">
          <input class="form-control" value=${l} placeholder="Search qualification…"
            onInput=${n=>{d(n.target.value),e(""),r(!0)}}
            onFocus=${()=>r(!0)}/>
          <span class="input-icon" aria-hidden="true"><i class="fas fa-graduation-cap" style="font-size:.8rem"></i></span>
        </div>
        ${s&&i.length?t`
          <div class="smart-select-results">
            ${i.map(n=>t`
              <div key=${n} class="smart-select-item"
                onMouseDown=${v=>{v.preventDefault(),d(n),e(n),r(!1)}}>
                ${n}
              </div>`)}
          </div>`:""}
      </div>
      ${a?t`<p class="success-text" style="margin-top:4px"><i class="fas fa-check-circle" aria-hidden="true"></i> ${a}</p>`:""}
    </div>`}function Ae({label:a,options:e,value:o,onChange:l,required:d,placeholder:s}){const[r,p]=g(""),[m,i]=g(!1),n=E(),v=S(()=>i(!1),[]);J(n,v);const $=e.filter(b=>b.toLowerCase().includes(r.toLowerCase())&&!o.includes(b)),u=b=>{l(o.includes(b)?o.filter(y=>y!==b):[...o,b]),p("")};return t`
    <div class="form-group" ref=${n}>
      <label>${a}${d?t`<span class="req"> *</span>`:""}</label>
      <div style="position:relative">
        <div class="tag-input" onClick=${()=>i(!0)}>
          ${o.map(b=>t`<span key=${b} class="tag-item">${b}
            <button type="button" onClick=${y=>{y.stopPropagation(),u(b)}} aria-label=${"Remove "+b}>×</button>
          </span>`)}
          <input type="text" value=${r}
            onInput=${b=>p(b.target.value)}
            onFocus=${()=>i(!0)}
            placeholder=${o.length?"":"+ "+(s||"Add…")}
            style="background:none;border:none;outline:none;color:#e2e8f0;font-size:.82rem;flex:1;min-width:80px"/>
        </div>
        ${m&&$.length?t`
          <div class="tag-dropdown">
            ${$.map(b=>t`
              <div key=${b} class="tag-dropdown-item"
                onMouseDown=${y=>{y.preventDefault(),u(b)}}>
                ${b}
              </div>`)}
          </div>`:""}
      </div>
    </div>`}function je({label:a,options:e,value:o,onChange:l,required:d}){const s=r=>l(o.includes(r)?o.filter(p=>p!==r):[...o,r]);return t`
    <div class="form-group">
      <label>${a}${d?t`<span class="req"> *</span>`:""}</label>
      <div class="checkbox-group" role="group" aria-label=${a}>
        ${e.map(r=>t`
          <label key=${r} class=${"check-chip"+(o.includes(r)?" active":"")}>
            <input type="checkbox" checked=${o.includes(r)} onChange=${()=>s(r)}/>${r}
          </label>`)}
      </div>
    </div>`}function He({value:a,clubId:e,onSelect:o,level:l,country:d,state:s,lga:r,required:p}){const[m,i]=g(a||""),[n,v]=g([]),[$,u]=g(!1),[b,y]=g(!1),G=E(),B=E(),N=S(()=>u(!1),[]);J(B,N);const P=S(async h=>{if(h.length<2){v([]);return}y(!0);try{const f=new URLSearchParams({q:h});l&&f.set("level",l),d&&f.set("country",d),s&&f.set("state",s),r&&f.set("lga",r);const D=await(await fetch("/api/public/clubs?"+f.toString())).json();let O=(D.clubs||D.data||D.results||[]).slice(0,30);const C=h.toLowerCase();if(r){const z=r.toLowerCase();O=O.filter(w=>(w.lga||w.local_area||"").toLowerCase().includes(z)||(w.name||w.club_name||"").toLowerCase().includes(C))}else if(s){const z=s.toLowerCase();O=O.filter(w=>(w.state||w.region||"").toLowerCase().includes(z)||(w.name||w.club_name||"").toLowerCase().includes(C))}else if(d){const z=d.toLowerCase();O=O.filter(w=>(w.country||w.country_code||"").toLowerCase().includes(z)||(w.name||w.club_name||"").toLowerCase().includes(C))}v(O.slice(0,20)),u(!0)}catch{v([])}finally{y(!1)}},[l,d,s,r]),x=h=>{const f=h.target.value;i(f),o(f,""),clearTimeout(G.current),G.current=setTimeout(()=>P(f),350)},H=h=>{const f=h.name||h.club_name||h.title||"";i(f),o(f,h.id||h._id||h.club_id||""),u(!1),v([])};return t`
    <div class="form-group" style="margin-bottom:0" ref=${B}>
      <label>Current Club${p?t`<span class="req"> *</span>`:""}</label>
      <p class="helper-text" style="margin-bottom:6px">Search registered clubs or type "Free Agent"${r||s||d?t` — filtered by your location`:""}</p>
      <div class="search-wrap" style="position:relative">
        <div class="input-group">
          <input class="form-control" value=${m} onInput=${x} placeholder="Club name or Free Agent…"
            aria-autocomplete="list" aria-expanded=${$} role="combobox"/>
          ${b?t`<span class="input-icon"><i class="fas fa-spinner fa-spin" style="font-size:.75rem" aria-hidden="true"></i></span>`:""}
          ${e?t`<span class="input-icon" style="color:#22c55e" aria-hidden="true"><i class="fas fa-check-circle"></i></span>`:""}
        </div>
        ${$&&n.length?t`
          <div class="search-results" style="padding:4px 0" role="listbox">
            ${n.map(h=>{const f=h.name||h.club_name||"",I=f.split(" ").slice(0,2).map(Q=>Q[0]||"").join("").toUpperCase()||"?",D=h.logo_url||h.logo||h.badge||"",O=h.level||h.club_level||"",C=h.nickname||h.club_nickname||"",z=h.country_name||h.country||"",w=h.state||h.region||"",K=h.lga||h.local_area||h.city||"",T=h.home_ground||h.primary_ground||h.stadium||"",R=h.founded||h.year_founded||"",Y=h.registration_status||h.status||"";return t`
                <div key=${h.id||f} class="club-result-card" role="option"
                  onMouseDown=${Q=>{Q.preventDefault(),H(h)}}>
                  <div class="club-badge" style=${D?"background:transparent;padding:0;overflow:hidden":""}>
                    ${D?t`<img src=${D} alt=${f} style="width:100%;height:100%;object-fit:cover;border-radius:8px;"
                          onError=${Q=>{Q.target.style.display="none"}}/>`:I}
                  </div>
                  <div class="club-result-info">
                    <span class="club-result-name">
                      ${f}
                      ${h.verified||h.is_verified?t`<i class="fas fa-check-circle" style="color:#3b82f6;font-size:.7rem;vertical-align:middle;margin-left:3px" aria-label="Verified"></i>`:""}
                    </span>
                    ${C?t`<span style="font-size:.71rem;color:#94a3b8;font-style:italic;display:block;margin-top:1px;line-height:1.2">"${C}"</span>`:""}
                    ${O?t`<span class="club-result-level"><i class="fas fa-layer-group" style="font-size:.65rem;margin-right:3px"></i>${O}</span>`:""}
                    <div class="club-result-fields">
                      ${z?t`<span class="club-result-field"><i class="fas fa-globe-africa" style="font-size:.62rem;color:var(--primary)"></i><strong>${z}</strong></span>`:""}
                      ${w?t`<span class="club-result-field"><i class="fas fa-map" style="font-size:.62rem;color:#64748b"></i>${w}</span>`:""}
                      ${K?t`<span class="club-result-field"><i class="fas fa-map-pin" style="font-size:.62rem;color:#64748b"></i>${K}</span>`:""}
                      ${T?t`<span class="club-result-field"><i class="fas fa-futbol" style="font-size:.62rem;color:#64748b"></i>${T}</span>`:""}
                      ${R?t`<span class="club-result-field"><i class="fas fa-calendar-alt" style="font-size:.62rem;color:#64748b"></i>Est. ${R}</span>`:""}
                      ${Y?t`<span class="club-result-field"><i class="fas fa-certificate" style="font-size:.62rem;color:#64748b"></i>${Y}</span>`:""}
                    </div>
                  </div>
                </div>`})}
          </div>`:""}
      </div>
      ${e?t`<p class="success-text" style="margin-top:4px"><i class="fas fa-check-circle" aria-hidden="true"></i> Club matched</p>`:m&&m.toLowerCase()!=="free agent"?t`<p class="warning-text" style="margin-top:4px"><i class="fas fa-exclamation-circle" aria-hidden="true"></i> No match yet — keep typing or type "Free Agent"</p>`:""}
    </div>`}function Ye({d:a,set:e,role:o}){const[l,d]=g(!1),[s,r]=g(!1);return t`
    <div>
      <div class="section-block">
        <div class="section-block-title"><i class="fas fa-lock" aria-hidden="true"></i> Account Credentials</div>
        <${Me} value=${a.email||""} onChange=${p=>e("email",p)}/>
        <div class="form-row">
          <div class="form-group">
            <label for="field-pw">Password <span class="req">*</span></label>
            <div class="input-group">
              <input id="field-pw" type=${l?"text":"password"} class="form-control"
                value=${a.password||""} onInput=${p=>e("password",p.target.value)}
                placeholder="Create password" autocomplete="new-password"/>
              <span class="input-icon clickable" onClick=${()=>d(p=>!p)} aria-label=${l?"Hide password":"Show password"} role="button" tabIndex="0">
                <i class=${"fas fa-eye"+(l?"-slash":"")} aria-hidden="true"></i>
              </span>
            </div>
            <${De} pw=${a.password||""}/>
          </div>
          <div class="form-group">
            <label for="field-cp">Confirm Password <span class="req">*</span></label>
            <div class="input-group">
              <input id="field-cp" type=${s?"text":"password"} class="form-control"
                value=${a.confirmPassword||""} onInput=${p=>e("confirmPassword",p.target.value)}
                placeholder="Repeat password" autocomplete="new-password"
                aria-invalid=${a.password&&a.confirmPassword&&a.password!==a.confirmPassword?"true":"false"}/>
              <span class="input-icon clickable" onClick=${()=>r(p=>!p)} aria-label=${s?"Hide confirm password":"Show confirm password"} role="button" tabIndex="0">
                <i class=${"fas fa-eye"+(s?"-slash":"")} aria-hidden="true"></i>
              </span>
            </div>
            ${a.password&&a.confirmPassword?t`
              <p class=${a.password===a.confirmPassword?"success-text":"error-text"} role="status">
                ${a.password===a.confirmPassword?"✓ Passwords match":"✗ Passwords do not match"}
              </p>`:""}
          </div>
        </div>
      </div>
      <div class="section-block">
        <div class="section-block-title"><i class="fas fa-phone" aria-hidden="true"></i> Contact</div>
        ${o!=="player"&&o!=="agent"?t`
          <div class="form-group">
            <label>${o==="club"?"Contact Person Name":"Full Name"} <span class="req">*</span></label>
            <input class="form-control" value=${a.fullName||""}
              autocapitalize="words"
              onInput=${p=>e("fullName",j(p.target.value))}
              placeholder="Enter full name"/>
          </div>`:""}
        <div class="form-row">
          <div class="form-group" style="margin-bottom:0">
            <label for="field-phone">Phone Number <span class="req">*</span></label>
            <input id="field-phone" type="tel" class="form-control" value=${a.phone||""}
              onInput=${p=>e("phone",p.target.value)} placeholder="+234 800 000 0000" autocomplete="tel"/>
          </div>
          <div class="form-group" style="margin-bottom:0">
            <label for="field-wa">WhatsApp</label>
            <input id="field-wa" type="tel" class="form-control"
              value=${a.samePhone?a.phone:a.whatsapp||""}
              onInput=${p=>e("whatsapp",p.target.value)}
              placeholder="+234 800 000 0000"
              disabled=${!!a.samePhone}/>
            <div class="same-phone-row">
              <input type="checkbox" id="sameph" checked=${!!a.samePhone} onChange=${p=>e("samePhone",p.target.checked)}/>
              <label for="sameph">Same as phone</label>
            </div>
          </div>
        </div>
      </div>
    </div>`}function Ve({d:a,set:e,posMap:o,playerLevels:l,countries:d,allPositions:s}){const[r,p,m]=ee(a.country),[i,n,v]=ce(a.country,a.state),$=a.positionCategory?o[a.positionCategory]||[]:[];return t`
    <div>
      <div class="section-block">
        <div class="section-block-title"><i class="fas fa-user" aria-hidden="true"></i> Personal Details</div>
        <div class="form-row">
          <div class="form-group">
            <label for="fn">First Name <span class="req">*</span></label>
            <input id="fn" class="form-control" value=${a.firstName||""} autocapitalize="words" onInput=${u=>e("firstName",j(u.target.value))} placeholder="First name" autocomplete="given-name"/>
          </div>
          <div class="form-group">
            <label for="mn">Middle Name</label>
            <input id="mn" class="form-control" value=${a.middleName||""} autocapitalize="words" onInput=${u=>e("middleName",j(u.target.value))} placeholder="Optional"/>
          </div>
        </div>
        <div class="form-group">
          <label for="ln">Last Name <span class="req">*</span></label>
          <input id="ln" class="form-control" value=${a.lastName||""} autocapitalize="words" onInput=${u=>e("lastName",j(u.target.value))} placeholder="Last name / Surname" autocomplete="family-name"/>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label for="dob">Date of Birth <span class="req">*</span></label>
            <input id="dob" type="date" class="form-control" value=${a.dob||""} onChange=${u=>e("dob",u.target.value)} autocomplete="bday"/>
          </div>
          <div class="form-group">
            <label for="gender">Gender <span class="req">*</span></label>
            <select id="gender" class="form-control" value=${a.gender||""} onChange=${u=>e("gender",u.target.value)}>
              <option value="">Select</option><option>Male</option><option>Female</option>
            </select>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:16px">
          <input type="checkbox" id="dobvis" checked=${!!a.dobVisible} onChange=${u=>e("dobVisible",u.target.checked)} style="accent-color:var(--primary)"/>
          <label for="dobvis" style="font-size:.82rem;color:#cbd5e1;cursor:pointer">Show my age / DOB publicly on my profile</label>
        </div>
        <!-- Country — populated from GET /api/public/countries -->
        <div class="form-row">
          <${fe} label="Country / Nationality" value=${a.country||""}
            onChange=${u=>{e("country",u),e("nationality",u),e("state",""),e("lga","")}}
            countries=${d} required=${!0}/>
          <div class="form-group">
            <!-- regionLabel from GET /api/public/countries/{code}/regions -->
            <label>${m} <span class="req">*</span></label>
            <${ge} states=${r} loading=${p} regionLabel=${m}
              value=${a.state||""}
              onChange=${u=>{e("state",u),e("lga","")}}/>
          </div>
        </div>
        <div class="form-group">
          <!-- subregionLabel from GET /api/public/countries/{code}/regions/{r}/subregions -->
          <label>${v} <span class="req">*</span></label>
          <${me} lgas=${i} loading=${n} subregionLabel=${v}
            value=${a.lga||""}
            onChange=${u=>e("lga",u)}/>
        </div>
        <div class="form-group">
          <label>Street / Detailed Address <span class="req">*</span></label>
          <textarea class="form-control" rows="2" value=${a.detailedAddress||""}
            onInput=${u=>e("detailedAddress",u.target.value)}
            placeholder="House number, street, area, town…"></textarea>
        </div>
        <${le} id="photo" label="Profile Photo" accept="image/*" maxMB=${.5}
          value=${a.profilePhoto||null} onChange=${u=>e("profilePhoto",u)} hint="Max 500 KB"/>
      </div>
      <div class="section-block">
        <div class="section-block-title"><i class="fas fa-futbol" aria-hidden="true"></i> Football Profile</div>
        <div class="form-group">
          <label>Player Level <span class="req">*</span></label>
          <${qe} kind="level" appliesTo="player" id="reg-player-level" required=${!0}
            value=${a.playerLevel||""} placeholder="Search and select your level"
            onPick=${u=>e("playerLevel",u)} />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Height (cm) <span class="req">*</span></label>
            <input type="number" class="form-control" value=${a.height||""}
              onInput=${u=>e("height",u.target.value)} placeholder="e.g. 178" min="140" max="220"/>
          </div>
          <div class="form-group">
            <label>Weight (kg) <span class="req">*</span></label>
            <input type="number" class="form-control" value=${a.weight||""}
              onInput=${u=>e("weight",u.target.value)} placeholder="e.g. 72" min="30" max="180"/>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Dominant Foot <span class="req">*</span></label>
            <select class="form-control" value=${a.dominantFoot||""} onChange=${u=>e("dominantFoot",u.target.value)}>
              <option value="">Select</option><option>Right</option><option>Left</option><option>Both</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Position Category <span class="req">*</span></label>
            <select class="form-control" value=${a.positionCategory||""}
              onChange=${u=>{e("positionCategory",u.target.value),e("preferredPosition","")}}>
              <option value="">Select category</option>
              ${Object.keys(o).map(u=>t`<option key=${u}>${u}</option>`)}
            </select>
          </div>
          <div class="form-group">
            <label>Preferred Position <span class="req">*</span></label>
            <select class="form-control" value=${a.preferredPosition||""}
              onChange=${u=>e("preferredPosition",u.target.value)}
              disabled=${!a.positionCategory}>
              <option value="">Select position</option>
              ${$.map(u=>t`<option key=${u}>${u}</option>`)}
            </select>
          </div>
        </div>
        <${je} label="Secondary Positions"
          options=${s.filter(u=>u!==a.preferredPosition)}
          value=${a.secondaryPositions||[]} onChange=${u=>e("secondaryPositions",u)}/>
        <!-- ClubSearch receives country/state/lga for location-sensitive filtering -->
        <${He}
          value=${a.currentClub||""} clubId=${a.clubId||""} level=${a.playerLevel||""}
          country=${a.country||""} state=${a.state||""} lga=${a.lga||""}
          required=${!0}
          onSelect=${(u,b)=>{e("currentClub",u),e("clubId",b)}}/>
      </div>
    </div>`}function Ne({value:a,venueData:e,onSelect:o,country:l,countryName:d,state:s,lga:r,label:p,required:m,placeholder:i}){const[n,v]=g(a||""),[$,u]=g([]),[b,y]=g(!1),[G,B]=g(!1),N=E(),P=E();F(()=>{v(a||"")},[a]),F(()=>{const f=I=>{P.current&&!P.current.contains(I.target)&&y(!1)};return document.addEventListener("mousedown",f),()=>document.removeEventListener("mousedown",f)},[]);const x=S(async f=>{const I=String(f||"").trim();if(I.length<3){u([]),y(!1);return}B(!0);try{const D=d||l,O=new URLSearchParams({search:I,limit:"100"});D&&O.set("country",D),s&&O.set("state",s),r&&O.set("lga",r);const C=await fetch("/api/public/venues?"+O.toString(),{credentials:"include"});if(!C.ok){u([]);return}const z=await C.json();let w=Array.isArray(z)?z:z.venues||[];const K=I.toLowerCase();if(w=w.filter(T=>String(T.venue_name||T.name||T.stadium||T.stadium_name||T.ground_name||"").toLowerCase().includes(K)),r){const T=r.toLowerCase(),R=w.filter(Y=>(Y.lga||Y.local_area||"").toLowerCase().includes(T));R.length>0&&(w=R)}else if(s){const T=s.toLowerCase(),R=w.filter(Y=>(Y.state||Y.region||"").toLowerCase().includes(T));R.length>0&&(w=R)}else if(l){const T=D.toLowerCase(),R=w.filter(Y=>(Y.country||Y.country_code||"").toLowerCase().includes(T));R.length>0&&(w=R)}u(w.slice(0,15)),y(!0)}catch{u([])}finally{B(!1)}},[l,d,s,r]),H=f=>{const I=f.target.value;v(I),I||o(null),clearTimeout(N.current),N.current=setTimeout(()=>x(I),350)},h=f=>{v(f.venue_name||f.name||f.stadium||f.stadium_name||f.ground_name||""),o(f),y(!1),u([])};return t`
    <div ref=${P} style="position:relative">
      <div class="form-group">
        <label>
          ${p||"Ground / Venue"}
          ${m?t`<span class="req"> *</span>`:t`<span style="font-weight:400;font-size:.72rem"> (optional)</span>`}
        </label>
        <p class="helper-text" style="margin-bottom:6px">
          <i class="fas fa-info-circle" aria-hidden="true"></i>
          Type 3+ characters to search DCO-registered venues${r||s||l?t` — filtered by your location`:""}
        </p>
        <div style="position:relative">
          <input class="form-control" value=${n}
            onInput=${H}
            onFocus=${()=>{n.length>=3&&y(!0)}}
            placeholder=${i||"Search registered venues…"}/>
          ${G?t`<span style="position:absolute;right:10px;top:50%;transform:translateY(-50%);color:var(--primary)"><i class="fas fa-spinner fa-spin" style="font-size:.75rem"></i></span>`:""}
          ${e&&!G?t`<span style="position:absolute;right:10px;top:50%;transform:translateY(-50%);color:var(--success)"><i class="fas fa-check-circle"></i></span>`:""}
        </div>
        ${b&&$.length?t`
          <div class="smart-select-results" role="listbox">
            ${$.map(f=>{const I=f.venue_name||f.name||f.stadium||f.stadium_name||f.ground_name||"—",D=f.venue_type||"",O=f.surface_type||"",C=f.capacity?Number(f.capacity).toLocaleString()+" seats":"",z=f.country||f.country_name||"",w=f.state||f.region||"",K=f.lga||f.local_area||f.subregion||"",T=f.city||f.town||"",R=f.province||f.county||"",Y=f.full_address||f.address||"",Q=f.owner||f.managing_club||"";return t`
                <div key=${f._id||f.venue_id||f.id||I} class="smart-select-item" role="option"
                  onMouseDown=${be=>{be.preventDefault(),h(f)}}
                  style="padding:10px 14px">
                  <div style="font-weight:700;color:#e2e8f0;font-size:.9rem;margin-bottom:4px">${I}</div>
                  <div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:4px">
                    ${D?t`<span style="font-size:.67rem;background:rgba(99,102,241,.18);color:#818cf8;border-radius:4px;padding:1px 6px">${D}</span>`:""}
                    ${O?t`<span style="font-size:.67rem;background:rgba(16,185,129,.14);color:#34d399;border-radius:4px;padding:1px 6px">${O}</span>`:""}
                    ${C?t`<span style="font-size:.67rem;background:rgba(245,184,0,.12);color:#fbbf24;border-radius:4px;padding:1px 6px"><i class="fas fa-users" style="font-size:.6rem;margin-right:2px"></i>${C}</span>`:""}
                  </div>
                  <div style="font-size:.72rem;color:#94a3b8;display:flex;flex-wrap:wrap;gap:6px;align-items:center">
                    ${z?t`<span><i class="fas fa-globe-africa" style="color:var(--primary);margin-right:2px;font-size:.62rem"></i>${z}</span>`:""}
                    ${w?t`<span style="color:#64748b">›</span><span>${w}</span>`:""}
                    ${K?t`<span style="color:#64748b">›</span><span>${K}</span>`:""}
                    ${T?t`<span style="color:#64748b">›</span><span>${T}</span>`:""}
                    ${R?t`<span style="color:#64748b">›</span><span>${R}</span>`:""}
                    ${Q?t`<span style="color:#64748b;margin-left:4px"><i class="fas fa-shield-alt" style="font-size:.6rem;margin-right:2px"></i>${Q}</span>`:""}
                  </div>
                  ${Y?t`<div style="font-size:.68rem;color:#475569;margin-top:3px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%"><i class="fas fa-road" style="font-size:.6rem;margin-right:3px"></i>${Y}</div>`:""}
                </div>`})}
          </div>`:""}
        ${b&&!G&&$.length===0&&n.length>=3?t`
          <div class="smart-select-results">
            <div class="smart-select-item" style="color:#94a3b8;cursor:default;font-size:.82rem">
              <i class="fas fa-info-circle" style="margin-right:6px"></i>
              No venues found — ensure venues are registered by a DCO first
            </div>
          </div>`:""}
      </div>

      ${e?t`
        <div class="ground-detail-card">
          <div class="ground-name">
            <i class="fas fa-map-marker-alt"></i>
            ${e.venue_name||e.name}
            ${e.verified||e.is_verified?t`<i class="fas fa-check-circle" style="color:#3b82f6;font-size:.8rem" aria-label="Verified venue"></i>`:""}
          </div>
          <div class="ground-detail-grid">
            <div class="ground-detail-item">
              <strong>Venue Type</strong>
              <span>${e.venue_type||"—"}</span>
            </div>
            <div class="ground-detail-item">
              <strong>Surface</strong>
              <span>${e.surface_type||"—"}</span>
            </div>
            <div class="ground-detail-item">
              <strong>Capacity</strong>
              <span>${e.capacity?Number(e.capacity).toLocaleString()+" seats":"—"}</span>
            </div>
            <div class="ground-detail-item">
              <strong>Country</strong>
              <span>${e.country||e.country_name||"—"}</span>
            </div>
            <div class="ground-detail-item">
              <strong>State / Region</strong>
              <span>${e.state||e.region||"—"}</span>
            </div>
            <div class="ground-detail-item">
              <strong>LGA / Local Area</strong>
              <span>${e.lga||e.local_area||"—"}</span>
            </div>
            ${e.owner||e.managing_club?t`
            <div class="ground-detail-item">
              <strong>Owner / Club</strong>
              <span>${e.owner||e.managing_club}</span>
            </div>`:""}
            ${e.lighting?t`
            <div class="ground-detail-item">
              <strong>Floodlights</strong>
              <span>${e.lighting}</span>
            </div>`:""}
          </div>
          ${e.full_address||e.address?t`
            <div style="color:#94a3b8;margin-top:6px;font-size:.78rem;padding-top:6px;border-top:1px solid rgba(255,255,255,.06)">
              <i class="fas fa-road" style="color:var(--primary);margin-right:4px"></i>
              <strong style="color:#64748b;font-size:.7rem;text-transform:uppercase;letter-spacing:.6px">Address: </strong>
              ${e.full_address||e.address}
            </div>`:""}
          <button type="button" class="ground-clear-btn"
            onClick=${()=>{v(""),o(null)}}>
            <i class="fas fa-times"></i> Clear selection
          </button>
        </div>`:""}
    </div>`}function We({d:a,set:e,countries:o}){const[l,d,s]=ee(a.country),[r,p,m]=ce(a.country,a.state),i=(o||[]).find(n=>n.code===a.country);return t`
    <div>
      <!-- 1. Club Level -->
      <div class="section-block">
        <div class="section-block-title"><i class="fas fa-layer-group" aria-hidden="true"></i> Club Level <span class="req">*</span></div>
        <div class="form-group" style="margin-bottom:0">
          <${qe} kind="level" appliesTo="club" id="reg-club-level" required=${!0}
            value=${a.clubLevel||""} placeholder="Search and select the club's level"
            onPick=${n=>e("clubLevel",n)} />
        </div>
      </div>

      <!-- 2. Club Location -->
      <div class="section-block">
        <div class="section-block-title"><i class="fas fa-map-marker-alt" aria-hidden="true"></i> Club Location</div>
        <div class="form-row">
          <${fe} label="Country" value=${a.country||""}
            onChange=${n=>{e("country",n),e("state",""),e("lga","")}}
            countries=${o} required=${!0}/>
          <div class="form-group">
            <label>${s} <span class="req">*</span></label>
            <${ge} states=${l} loading=${d} regionLabel=${s}
              value=${a.state||""}
              onChange=${n=>{e("state",n),e("lga","")}}/>
          </div>
        </div>
        <div class="form-group">
          <label>${m}</label>
          <${me} lgas=${r} loading=${p} subregionLabel=${m}
            value=${a.lga||""}
            onChange=${n=>e("lga",n)}/>
        </div>
        <div class="form-group">
          <label>City / District <span class="req">*</span></label>
          <input class="form-control" required value=${a.city||""} autocapitalize="words" onInput=${n=>e("city",j(n.target.value))} placeholder="City, town or district name"/>
        </div>
        <${ue} label="Club Office / Location GPS" required=${!0} value=${a.clubOfficeGps||null} onChange=${n=>e("clubOfficeGps",n)}/>
      </div>

      <!-- 3. Club Details -->
      <div class="section-block">
        <div class="section-block-title"><i class="fas fa-building" aria-hidden="true"></i> Club Details</div>
        <div class="form-group">
          <label>Club Name <span class="req">*</span></label>
          <input class="form-control" required value=${a.clubName||""} autocapitalize="words" onInput=${n=>e("clubName",j(n.target.value))} placeholder="Official club name"/>
        </div>
        <div class="form-group">
          <label>Club Nickname <span style="font-weight:400;font-size:.72rem">(optional)</span></label>
          <input class="form-control" value=${a.clubNickname||""} autocapitalize="words" onInput=${n=>e("clubNickname",j(n.target.value))} placeholder="e.g. The Lions, Eagles…"/>
        </div>
        <div class="form-group">
          <label>Year Founded <span style="font-weight:400;font-size:.72rem">(optional)</span></label>
          <input type="number" class="form-control" value=${a.founded||""} onInput=${n=>e("founded",n.target.value)} placeholder="e.g. 1998" min="1800" max="2099"/>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Club Email <span style="font-weight:400;font-size:.72rem">(optional)</span></label>
            <input type="email" class="form-control" value=${a.clubEmail||""} onInput=${n=>e("clubEmail",n.target.value)} placeholder="club@example.com"/>
          </div>
          <div class="form-group" style="margin-bottom:0">
            <label>Club Phone <span style="font-weight:400;font-size:.72rem">(optional)</span></label>
            <input type="tel" class="form-control" value=${a.clubPhone||""} onInput=${n=>e("clubPhone",n.target.value)} placeholder="+234…"/>
          </div>
        </div>
        <div class="form-group" style="margin-bottom:0">
          <label>Website <span style="font-weight:400;font-size:.72rem">(optional)</span></label>
          <input type="url" class="form-control" value=${a.website||""} onInput=${n=>e("website",n.target.value)} placeholder="https://…"/>
        </div>
      </div>

      <!-- 4. Registration Status -->
      <div class="section-block">
        <div class="section-block-title"><i class="fas fa-certificate" aria-hidden="true"></i> Club Registration Status</div>
        <div class="radio-group">
          ${[{v:"registered",l:"Officially Registered (CAC)",d:"Has Corporate Affairs Commission number"},{v:"unregistered",l:"Not Yet Registered",d:"Operating without formal registration"},{v:"pending",l:"Registration Pending",d:"Applied but not yet confirmed"}].map(n=>t`
            <div key=${n.v} class=${"radio-card"+(a.isRegistered===n.v?" active":"")} onClick=${()=>e("isRegistered",n.v)}>
              <h5>${n.l}</h5><p>${n.d}</p>
            </div>`)}
        </div>
        ${a.isRegistered==="registered"?t`
          <div class="form-group" style="margin-top:0.75rem;margin-bottom:0">
            <label>CAC Registration Number <span class="req">*</span></label>
            <input class="form-control" value=${a.cacNumber||""} onInput=${n=>e("cacNumber",n.target.value)} placeholder="RC000000"/>
          </div>`:""}
      </div>

      <!-- 5. Primary Ground — filtered by club location -->
      <div class="section-block">
        <div class="section-block-title"><i class="fas fa-futbol" aria-hidden="true"></i> Primary Ground <span class="req">*</span></div>
        <p class="helper-text" style="margin-bottom:.75rem">
          Select the club's home ground from DCO-registered venues.
          If the ground is not listed, ask your DCO to register it first in the Venues module.
        </p>
        <${Ne}
          value=${a.primaryGround&&(a.primaryGround.venue_name||a.primaryGround.name)||""}
          venueData=${a.primaryGround||null}
          onSelect=${n=>{e("primaryGround",n),n&&(n.country_code&&e("country",n.country_code),e("stadiumAddress",n.full_address||n.address||a.stadiumAddress||""),(n.state||n.region)&&e("state",n.state||n.region),n.lga&&e("lga",n.lga),n.city&&e("city",n.city),n.province&&e("province",n.province),n.county&&e("county",n.county))}}
          country=${a.country||""}
           countryName=${i?i.name:""}
          state=${a.state||""}
          lga=${a.lga||""}
          label="Primary Ground / Home Venue"
          required=${!0}
          placeholder="Type venue name to search…"/>
        ${a.primaryGround&&(a.primaryGround.full_address||a.primaryGround.address)?t`
          <p class="helper-text" style="margin-top:8px;color:var(--success)">
            <i class="fas fa-map-marker-alt" style="margin-right:4px"></i>
            <strong>Address on record:</strong> ${a.primaryGround.full_address||a.primaryGround.address}
          </p>`:""}
      </div>

      <!-- 6. Secondary Ground — filtered by club location -->
      <div class="section-block">
        <div class="section-block-title"><i class="fas fa-map-pin" aria-hidden="true"></i> Secondary / Alternate Ground <span style="font-weight:400;font-size:.75rem">(optional)</span></div>
        <p class="helper-text" style="margin-bottom:.75rem">
          Does this club play at a second ground? Select it below (also from registered venues).
        </p>
        <${Ne}
          value=${a.secondaryGround&&(a.secondaryGround.venue_name||a.secondaryGround.name)||""}
          venueData=${a.secondaryGround||null}
          onSelect=${n=>e("secondaryGround",n)}
          country=${a.country||""}
           countryName=${i?i.name:""}
          state=${a.state||""}
          lga=${a.lga||""}
          label="Secondary / Alternate Ground"
          required=${!1}
          placeholder="Type venue name to search…"/>
      </div>

      <!-- 7. Club Logo -->
      <div class="section-block">
        <div class="section-block-title"><i class="fas fa-image" aria-hidden="true"></i> Club Logo <span class="req">*</span></div>
        <${le} id="logo" label="Club Logo / Crest" accept="image/*" maxMB=${1}
          value=${a.logo||null} onChange=${n=>e("logo",n)} hint="Required — Max 1 MB · PNG or JPEG recommended"/>
        ${a.logo?"":t`<p class="helper-text" style="margin-top:5px;color:var(--danger)"><i class="fas fa-exclamation-circle"></i> Club logo is required.</p>`}
      </div>
    </div>`}function Ue({d:a,set:e,countries:o}){const[l,d,s]=ee(a.country),[r,p,m]=ce(a.country,a.state);return t`
    <div>
      <div class="section-block">
        <div class="section-block-title"><i class="fas fa-id-badge" aria-hidden="true"></i> Scout Profile</div>
        <div class="form-group">
          <label>Affiliation Type <span class="req">*</span></label>
          <div class="radio-group">
            ${[{v:"independent",l:"Independent Scout",desc:"Operate independently across regions."},{v:"club",l:"Club-Affiliated Scout",desc:"Officially scouting for a specific club."}].map(i=>t`
              <div key=${i.v} class=${"radio-card"+(a.affiliationType===i.v?" active":"")} onClick=${()=>e("affiliationType",i.v)}>
                <h5>${i.l}</h5><p>${i.desc}</p>
              </div>`)}
          </div>
        </div>
        ${a.affiliationType==="club"?t`
          <div class="form-group">
            <label>Affiliated Club <span class="req">*</span></label>
            <input class="form-control" value=${a.affiliatedClub||""} autocapitalize="words" onInput=${i=>e("affiliatedClub",j(i.target.value))} placeholder="Club name"/>
          </div>
          <div class="form-group">
            <label>Your Role in the Club</label>
            <input class="form-control" value=${a.roleInOrg||""} onInput=${i=>e("roleInOrg",i.target.value)} placeholder="e.g. Head of Recruitment"/>
          </div>`:""}
        ${a.affiliationType==="independent"?t`
          <div class="form-group">
            <label>Primary Operating Region <span class="req">*</span></label>
            <input class="form-control" value=${a.operatingRegion||""} autocapitalize="words" onInput=${i=>e("operatingRegion",j(i.target.value))} placeholder="e.g. West Africa, Lagos, etc."/>
          </div>`:""}
        <div class="form-row">
          <div class="form-group">
            <label>Years of Experience <span class="req">*</span></label>
            <input type="number" class="form-control" value=${a.yearsExperience||""}
              onInput=${i=>e("yearsExperience",i.target.value)} placeholder="e.g. 5" min="0" max="60"/>
          </div>
          <div class="form-group">
            <label>Specialization</label>
            <select class="form-control" value=${a.specialization||""} onChange=${i=>e("specialization",i.target.value)}>
              <option value="">Select area</option>
              ${["Youth/Academy","Senior Football","Goalkeepers","Defenders","Midfielders","Attackers","All-round"].map(i=>t`<option key=${i}>${i}</option>`)}
            </select>
          </div>
        </div>
        <div class="form-row" style="margin-top:4px">
          <${fe} label="Country" value=${a.country||""}
            onChange=${i=>{e("country",i),e("state",""),e("lga","")}}
            countries=${o} required=${!0}/>
          <div class="form-group">
            <label>${s} <span class="req">*</span></label>
            <${ge} states=${l} loading=${d} regionLabel=${s}
              value=${a.state||""}
              onChange=${i=>{e("state",i),e("lga","")}}/>
          </div>
        </div>
        <div class="form-group">
          <label>${m} <span class="req">*</span></label>
          <${me} lgas=${r} loading=${p} subregionLabel=${m}
            value=${a.lga||""}
            onChange=${i=>e("lga",i)}/>
        </div>
        <${ue} label="Your Current Location GPS" required=${!0} value=${a.gps||null} onChange=${i=>e("gps",i)}/>
        <div class="form-group">
          <label>Street / Detailed Address <span class="req">*</span></label>
          <textarea class="form-control" rows="2" value=${a.detailedAddress||""}
            onInput=${i=>e("detailedAddress",i.target.value)}
            placeholder="House number, street, area, town…"></textarea>
        </div>
        <${le} id="scout-photo" label="Profile Photo" accept="image/*" maxMB=${.5}
          value=${a.profilePhoto||null} onChange=${i=>e("profilePhoto",i)} hint="Optional · Max 500 KB"/>
      </div>
      <div class="section-block">
        <div class="section-block-title"><i class="fas fa-share-alt" aria-hidden="true"></i> Professional Links</div>
        <div class="form-row">
          <div class="form-group">
            <label>LinkedIn</label>
            <input class="form-control" value=${a.linkedin||""} onInput=${i=>e("linkedin",i.target.value)} placeholder="linkedin.com/in/…"/>
          </div>
          <div class="form-group" style="margin-bottom:0">
            <label>Instagram</label>
            <input class="form-control" value=${a.instagram||""} onInput=${i=>e("instagram",i.target.value)} placeholder="@handle"/>
          </div>
        </div>
        <div class="form-group" style="margin-bottom:0">
          <label>Bio <span style="font-weight:400;font-size:.75rem">(max 500 chars)</span></label>
          <textarea class="form-control" rows="3" value=${a.bio||""}
            onInput=${i=>e("bio",i.target.value.slice(0,500))}
            placeholder="Describe your scouting experience…"></textarea>
          <p class="helper-text" style="text-align:right">${(a.bio||"").length}/500</p>
        </div>
      </div>
    </div>`}function Ke({d:a,set:e,countries:o}){const[l,d,s]=ee(a.country),[r,p,m]=ce(a.country,a.state);return t`
    <div>
      <div class="section-block">
        <div class="section-block-title"><i class="fas fa-id-badge" aria-hidden="true"></i> Account Type</div>
        <div class="radio-group">
          ${[{v:"individual",l:"Individual Agent",desc:"Representing players as an individual."},{v:"organisation",l:"Organisation / Agency",desc:"A company or agency representing multiple players."}].map(i=>t`
            <div key=${i.v} class=${"radio-card"+(a.agentType===i.v?" active":"")} onClick=${()=>e("agentType",i.v)}>
              <h5>${i.l}</h5><p>${i.desc}</p>
            </div>`)}
        </div>
      </div>
      ${a.agentType==="individual"?t`
        <div class="section-block">
          <div class="section-block-title"><i class="fas fa-user" aria-hidden="true"></i> Personal Details</div>
          <div class="form-row">
            <div class="form-group">
              <label>First Name <span class="req">*</span></label>
              <input class="form-control" value=${a.firstName||""} autocapitalize="words" onInput=${i=>e("firstName",j(i.target.value))} placeholder="First name"/>
            </div>
            <div class="form-group" style="margin-bottom:0">
              <label>Last Name <span class="req">*</span></label>
              <input class="form-control" value=${a.lastName||""} autocapitalize="words" onInput=${i=>e("lastName",j(i.target.value))} placeholder="Last name"/>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Date of Birth <span class="req">*</span></label>
              <input type="date" class="form-control" value=${a.dob||""} onChange=${i=>e("dob",i.target.value)}/>
            </div>
            <div class="form-group" style="margin-bottom:0">
              <label>Gender <span class="req">*</span></label>
              <select class="form-control" value=${a.gender||""} onChange=${i=>e("gender",i.target.value)}>
                <option value="">Select</option><option>Male</option><option>Female</option><option>Other</option>
              </select>
            </div>
          </div>
          <div class="form-group">
            <label>FIFA Licence / Accreditation</label>
            <input class="form-control" value=${a.fifaLicense||""} onInput=${i=>e("fifaLicense",i.target.value)} placeholder="e.g. FIFA Licensed Agent — optional"/>
          </div>
          <div class="form-row">
            <${fe} label="Country / Nationality" value=${a.country||""}
              onChange=${i=>{e("country",i),e("nationality",i),e("state",""),e("lga","")}}
              countries=${o} required=${!0}/>
            <div class="form-group">
              <label>${s} <span class="req">*</span></label>
              <${ge} states=${l} loading=${d} regionLabel=${s}
                value=${a.state||""}
                onChange=${i=>{e("state",i),e("lga","")}}/>
            </div>
          </div>
          <div class="form-group">
            <label>${m} <span class="req">*</span></label>
            <${me} lgas=${r} loading=${p} subregionLabel=${m}
              value=${a.lga||""}
              onChange=${i=>e("lga",i)}/>
          </div>
          <${ue} label="Your Current Location GPS" required=${!0} value=${a.gps||null} onChange=${i=>e("gps",i)}/>
          <div class="form-group">
            <label>Street / Detailed Address <span class="req">*</span></label>
            <textarea class="form-control" rows="2" value=${a.detailedAddress||""}
              onInput=${i=>e("detailedAddress",i.target.value)}
              placeholder="House number, street, area, town…"></textarea>
          </div>
          <${le} id="photo" label="Profile Photo" accept="image/*" maxMB=${.5}
            value=${a.profilePhoto||null} onChange=${i=>e("profilePhoto",i)} hint="Max 500 KB"/>
        </div>`:""}
      ${a.agentType==="organisation"?t`
        <div class="section-block">
          <div class="section-block-title"><i class="fas fa-building" aria-hidden="true"></i> Organisation Details</div>
          <div class="form-group">
            <label>Agency / Organisation Name <span class="req">*</span></label>
            <input class="form-control" value=${a.agencyName||""} autocapitalize="words" onInput=${i=>e("agencyName",j(i.target.value))} placeholder="Agency name"/>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Registration Number</label>
              <input class="form-control" value=${a.registrationNumber||""} onInput=${i=>e("registrationNumber",i.target.value)} placeholder="CAC or equivalent"/>
            </div>
            <div class="form-group" style="margin-bottom:0">
              <label>Country of Registration</label>
              <!-- Separate country picker — does NOT affect the state/LGA cascade -->
              <${fe} label="" value=${a.countryOfRegistration||""} onChange=${i=>e("countryOfRegistration",i)} countries=${o}/>
            </div>
          </div>
          <div class="form-row" style="margin-top:4px">
            <${fe} label="Country" value=${a.country||""}
              onChange=${i=>{e("country",i),e("state",""),e("lga","")}}
              countries=${o} required=${!0}/>
            <div class="form-group">
              <label>${s} <span class="req">*</span></label>
              <${ge} states=${l} loading=${d} regionLabel=${s}
                value=${a.state||""}
                onChange=${i=>{e("state",i),e("lga","")}}/>
            </div>
          </div>
          <div class="form-group">
            <label>${m} <span class="req">*</span></label>
            <${me} lgas=${r} loading=${p} subregionLabel=${m}
              value=${a.lga||""}
              onChange=${i=>e("lga",i)}/>
          </div>
          <${ue} label="Your Current Location GPS" required=${!0} value=${a.gps||null} onChange=${i=>e("gps",i)}/>
          <div class="form-group">
            <label>Street / Detailed Address <span class="req">*</span></label>
            <textarea class="form-control" rows="2" value=${a.detailedAddress||""}
              onInput=${i=>e("detailedAddress",i.target.value)}
              placeholder="House number, street, area, town…"></textarea>
          </div>
          <${le} id="photo" label="Profile Photo" accept="image/*" maxMB=${.5}
            value=${a.profilePhoto||null} onChange=${i=>e("profilePhoto",i)} hint="Max 500 KB"/>
        </div>`:""}
      ${a.agentType?t`
        <div class="section-block">
          <div class="section-block-title"><i class="fas fa-briefcase" aria-hidden="true"></i> Professional Profile</div>
          <div class="form-row">
            <div class="form-group">
              <label>Years of Experience <span class="req">*</span></label>
              <input type="number" class="form-control" value=${a.yearsExperience||""}
                onInput=${i=>e("yearsExperience",i.target.value)} placeholder="e.g. 5" min="0" max="60"/>
            </div>
            <div class="form-group" style="margin-bottom:0">
              <label>Website</label>
              <input type="url" class="form-control" value=${a.website||""} onInput=${i=>e("website",i.target.value)} placeholder="https://…"/>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Instagram</label>
              <input class="form-control" value=${a.instagram||""} onInput=${i=>e("instagram",i.target.value)} placeholder="@handle"/>
            </div>
            <div class="form-group" style="margin-bottom:0">
              <label>LinkedIn</label>
              <input class="form-control" value=${a.linkedin||""} onInput=${i=>e("linkedin",i.target.value)} placeholder="linkedin.com/in/…"/>
            </div>
          </div>
          <div class="form-group" style="margin-bottom:0">
            <label>Bio <span style="font-weight:400;font-size:.75rem">(max 500 chars)</span></label>
            <textarea class="form-control" rows="3" value=${a.bio||""}
              onInput=${i=>e("bio",i.target.value.slice(0,500))}
              placeholder="Describe your experience and services…"></textarea>
            <p class="helper-text" style="text-align:right">${(a.bio||"").length}/500</p>
          </div>
        </div>`:""}
    </div>`}function Je({d:a,set:e,countries:o}){return t`
    <div>
      <div style="margin-bottom:16px">
        <span class="applicant-badge"><i class="fas fa-file-alt" aria-hidden="true"></i> Applicant — Not a registrant</span>
        <p class="helper-text">Your application will be reviewed by our admin team before activation.</p>
      </div>
      <div class="section-block">
        <div class="section-block-title"><i class="fas fa-user" aria-hidden="true"></i> Personal Information</div>
        <div class="form-row">
          <div class="form-group">
            <label>Date of Birth <span class="req">*</span></label>
            <input type="date" class="form-control" value=${a.dob||""} onChange=${l=>e("dob",l.target.value)}/>
          </div>
          <div class="form-group" style="margin-bottom:0">
            <label>Gender <span class="req">*</span></label>
            <select class="form-control" value=${a.gender||""} onChange=${l=>e("gender",l.target.value)}>
              <option value="">Select</option><option>Male</option><option>Female</option><option>Other</option>
            </select>
          </div>
        </div>
        <${Pe} value=${a.educationLevel||""} onChange=${l=>e("educationLevel",l)} required=${!0}/>
        <${Ae} label="Languages Spoken" options=${oe} value=${a.languages||[]}
          onChange=${l=>e("languages",l)} placeholder="Add language" required=${!0}/>
      </div>
      <${Se} d=${a} set=${e} countries=${o} required
        title="Residence & Location"
        subtitle="Enter your country, state, and local area of residence."/>
      <div class="section-block">
        <div class="section-block-title"><i class="fas fa-map-marker-alt" aria-hidden="true"></i> GPS Location <span class="req">*</span></div>
        <${ue} value=${a.gps||null} onChange=${l=>e("gps",l)} label="Your Current GPS Location" required=${!0}/>
      </div>
      <div class="section-block">
        <div class="section-block-title"><i class="fas fa-home" aria-hidden="true"></i> Detailed Address</div>
        <div class="form-group" style="margin-bottom:0">
          <label>Street / Detailed Address <span class="req">*</span></label>
          <textarea class="form-control" rows="2" value=${a.detailedAddress||""}
            onInput=${l=>e("detailedAddress",l.target.value)}
            placeholder="House number, street, area, town…"></textarea>
        </div>
      </div>
      <div class="section-block">
        <div class="section-block-title"><i class="fas fa-camera" aria-hidden="true"></i> Profile Photo</div>
        <${le} id="photo" label="Profile Photo" accept="image/*" maxMB=${.5}
          value=${a.profilePhoto||null} onChange=${l=>e("profilePhoto",l)} hint="Max 500 KB"/>
        <div class="note-card" style="margin-top:12px;margin-bottom:0">
          <i class="fas fa-info-circle" aria-hidden="true"></i> Your tier and match assignments are set by our admin team after verification. Earnings range from ₦400 to ₦1,400 per match depending on your tier. Bank details can be provided after account activation from your dashboard.
        </div>
      </div>
    </div>`}function Ze({d:a,set:e,countries:o}){const[l,d,s]=ee(a.country||"");return t`
    <div>
      <div style="margin-bottom:16px">
        <span class="applicant-badge"><i class="fas fa-file-alt" aria-hidden="true"></i> Applicant — Not a registrant</span>
        <p class="helper-text">Your application will be reviewed by our admin team before activation.</p>
      </div>
      <div class="section-block">
        <div class="section-block-title"><i class="fas fa-user" aria-hidden="true"></i> Personal Information</div>
        <div class="form-row">
          <div class="form-group">
            <label>Date of Birth <span class="req">*</span></label>
            <input type="date" class="form-control" value=${a.dob||""} onChange=${r=>e("dob",r.target.value)}/>
          </div>
          <div class="form-group" style="margin-bottom:0">
            <label>Gender <span class="req">*</span></label>
            <select class="form-control" value=${a.gender||""} onChange=${r=>e("gender",r.target.value)}>
              <option value="">Select</option><option>Male</option><option>Female</option><option>Other</option>
            </select>
          </div>
        </div>
        <${Pe} value=${a.educationLevel||""} onChange=${r=>e("educationLevel",r)} required=${!0}/>
        <${Ae} label="Languages Spoken" options=${oe} value=${a.languages||[]}
          onChange=${r=>e("languages",r)} placeholder="Add language" required=${!0}/>
      </div>
      <${Se} d=${a} set=${e} countries=${o} required
        title="Location" subtitle="Select your country, then choose your state / region of residence."/>
      <div class="section-block">
        <div class="section-block-title"><i class="fas fa-map-marker-alt" aria-hidden="true"></i> GPS Location <span class="req">*</span></div>
        <${ue} value=${a.gps||null} onChange=${r=>e("gps",r)} label="Your Current GPS Location" required=${!0}/>
      </div>
      <div class="section-block">
        <div class="section-block-title"><i class="fas fa-home" aria-hidden="true"></i> Detailed Address</div>
        <div class="form-group" style="margin-bottom:0">
          <label>Street / Detailed Address <span class="req">*</span></label>
          <textarea class="form-control" rows="2" value=${a.detailedAddress||""}
            onInput=${r=>e("detailedAddress",r.target.value)}
            placeholder="House number, street, area, town…"></textarea>
        </div>
      </div>
      <div class="section-block">
        <div class="section-block-title"><i class="fas fa-map-marker-alt" aria-hidden="true"></i> Area of Operation</div>
        <div class="form-group">
          <label>${s?s+"s":"States / Regions"} of Operation <span class="req">*</span></label>
          ${d?t`<div class="loading-shimmer" style="margin-top:6px"></div>`:l.length>0?t`<div class="checkbox-group" style="margin-top:8px" role="group" aria-label="States of operation">
              ${l.map(r=>t`
                <label key=${r} class=${"check-chip"+((a.statesOfOp||[]).includes(r)?" active":"")}>
                  <input type="checkbox"
                    checked=${(a.statesOfOp||[]).includes(r)}
                    onChange=${()=>{const p=a.statesOfOp||[];e("statesOfOp",p.includes(r)?p.filter(m=>m!==r):[...p,r])}}/>${r}
                </label>`)}
            </div>`:t`<p class="helper-text">Select a country above to load available regions.</p>`}
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Years of Experience <span class="req">*</span></label>
            <input type="number" class="form-control" value=${a.yearsExperience||""}
              onInput=${r=>e("yearsExperience",r.target.value)} placeholder="e.g. 3" min="0" max="60"/>
          </div>
        </div>
      </div>
      <div class="section-block">
        <div class="section-block-title"><i class="fas fa-file-pdf" aria-hidden="true"></i> CV / Resumé Upload</div>
        <${le} id="cv" label="CV / Resumé" accept=".pdf,.doc,.docx" maxMB=${.5}
          value=${a.cv||null} onChange=${r=>e("cv",r)} required=${!0} hint="Required · PDF or Word · Max 500 KB"/>
      </div>
      <div class="section-block">
        <div class="section-block-title"><i class="fas fa-camera" aria-hidden="true"></i> Profile Photo</div>
        <${le} id="photo" label="Profile Photo" accept="image/*" maxMB=${.5}
          value=${a.profilePhoto||null} onChange=${r=>e("profilePhoto",r)} hint="Max 500 KB"/>
        <div class="note-card" style="margin-top:12px;margin-bottom:0">
          <i class="fas fa-info-circle" aria-hidden="true"></i> Supervisors can oversee up to 11 Data-Collection Officers. Commission earnings range from ₦250 to ₦1,500 per supervised match depending on tier. Bank details can be provided after account activation from your dashboard.
        </div>
      </div>
    </div>`}function Qe({open:a,title:e,fetchUrl:o,apiUrl:l,contentHtml:d,onClose:s,onAccept:r,formData:p,role:m}){const i=E(),[n,v]=g(!1),[$,u]=g(d||""),[b,y]=g("terms"),[G,B]=g(0),[N,P]=g(!1),[x,H]=g(!1),[h,f]=g(null),I=S(()=>{o&&(P(!0),H(!1),fetch(o).then(C=>{if(!C.ok)throw new Error;return C.text()}).then(C=>{const z=new DOMParser().parseFromString(C,"text/html"),w=z.getElementById("terms-doc-content"),K=z.getElementById("privacy-doc-content"),T=p?pe(p,m):null,R=Ce=>T?ve(Ce,T):Ce,Y=R(w?w.innerHTML:""),Q=R(K?K.innerHTML:""),be=w?w.textContent:"",_e=K?K.textContent:"";u(w||K?"__TABBED__"+JSON.stringify({terms:Y,privacy:Q}):R(z.body.innerHTML)),f({termsHtml:Y,privHtml:Q,termsText:be,privText:_e})}).catch(()=>H(!0)).finally(()=>P(!1)))},[o,p,m]);if(F(()=>{if(a){if(v(!1),B(0),H(!1),i.current&&(i.current.scrollTop=0),o){I();return}l&&fetch(l).then(C=>C.ok?C.json():Promise.reject()).then(C=>{(C.content||C.html)&&u(C.content||C.html)}).catch(()=>{})}},[a]),F(()=>{if(!a)return;const C=i.current;if(!C)return;const z=()=>{const w=C.scrollHeight-C.clientHeight;if(w<=0){v(!0),B(100);return}const K=Math.round(C.scrollTop/w*100);B(K),C.scrollTop+C.clientHeight>=C.scrollHeight-12&&v(!0)};return C.addEventListener("scroll",z,{passive:!0}),z(),()=>C.removeEventListener("scroll",z)},[a,b]),!a)return null;const D=typeof $=="string"&&$.startsWith("__TABBED__");let O=null;if(D)try{O=JSON.parse($.slice(10))}catch{}return t`
    <div class="overlay-backdrop" onClick=${s} role="dialog" aria-modal="true" aria-label=${e}>
      <div class="overlay-card" onClick=${C=>C.stopPropagation()}>
        <div class="overlay-header">
          <h3>${e}</h3>
          <button class="btn btn-sm btn-outline" onClick=${s}>Close</button>
        </div>
        <div style="height:3px;background:rgba(255,255,255,.08)" role="progressbar" aria-valuenow=${G} aria-valuemin="0" aria-valuemax="100">
          <div style=${{width:G+"%",height:"100%",background:"var(--gold)",transition:"width .15s"}}></div>
        </div>
        <div class="overlay-content" ref=${i}>
          ${N?t`
            <div style="text-align:center;padding:44px 0">
              <i class="fas fa-spinner fa-spin" style="font-size:1.8rem;color:var(--gold);display:block;margin-bottom:12px" aria-hidden="true"></i>
              <p style="color:#94a3b8;font-size:.85rem">Loading document…</p>
            </div>`:x?t`
            <div style="text-align:center;padding:28px 16px">
              <i class="fas fa-exclamation-triangle" style="color:#f59e0b;font-size:1.5rem;display:block;margin-bottom:10px" aria-hidden="true"></i>
              <p style="color:#94a3b8;font-size:.85rem;margin-bottom:14px">Could not load document. Check your connection and try again.</p>
              <button class="btn btn-outline btn-sm" onClick=${I}><i class="fas fa-redo" aria-hidden="true"></i> Retry</button>
            </div>`:O?t`
            <div class="overlay-tabs" role="tablist">
              <button class=${"overlay-tab-btn"+(b==="terms"?" active":"")} role="tab"
                aria-selected=${b==="terms"}
                onClick=${()=>{y("terms"),v(!1),i.current&&(i.current.scrollTop=0)}}>
                <i class="fas fa-file-contract" style="margin-right:5px" aria-hidden="true"></i>Terms of Service
              </button>
              <button class=${"overlay-tab-btn"+(b==="privacy"?" active":"")} role="tab"
                aria-selected=${b==="privacy"}
                onClick=${()=>{y("privacy"),v(!1),i.current&&(i.current.scrollTop=0)}}>
                <i class="fas fa-shield-alt" style="margin-right:5px" aria-hidden="true"></i>Privacy Policy
              </button>
            </div>
            <div class="overlay-doc" dangerouslySetInnerHTML=${{__html:b==="terms"?O.terms:O.privacy}}></div>`:t`<div dangerouslySetInnerHTML=${{__html:$}}></div>`}
        </div>
        <div class="overlay-footer">
          ${n?t`
            <div style="display:flex;gap:10px">
              <button class="btn btn-outline btn-full" onClick=${s}><i class="fas fa-times" aria-hidden="true"></i> Decline</button>
              <button class="btn btn-gold btn-full" onClick=${()=>{r(h),s()}}><i class="fas fa-check" aria-hidden="true"></i> I Accept</button>
            </div>`:t`
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;padding:10px 14px;background:rgba(255,215,0,.06);border:1px solid rgba(255,215,0,.2);border-radius:8px">
              <i class="fas fa-arrow-down" style="color:var(--gold);animation:bounce .9s infinite alternate" aria-hidden="true"></i>
              <p style="font-size:.82rem;color:#fbbf24;margin:0">Scroll to the end of the document to unlock the Accept button.</p>
            </div>
            <div style="display:flex;gap:10px">
              <button class="btn btn-outline btn-full" onClick=${s}><i class="fas fa-times" aria-hidden="true"></i> Decline & Close</button>
              <button class="btn btn-gold btn-full" disabled style="opacity:.35;cursor:not-allowed">
                <i class="fas fa-lock" aria-hidden="true"></i> Accept (scroll to unlock)
              </button>
            </div>`}
        </div>
      </div>
    </div>`}function Xe({role:a,d:e,onEdit:o,countries:l}){const d=p=>{var m;return((m=(l||[]).find(i=>i.code===p))==null?void 0:m.name)||p||"—"},s=p=>p||"—",r={player:[{title:"Personal",rows:[["Name",[e.firstName,e.middleName,e.lastName].filter(Boolean).join(" ")||"—"],["DOB",s(e.dob)],["Gender",s(e.gender)],["Country / Nationality",d(e.country)],["Height",e.height?e.height+"cm":"—"],["Dominant Foot",s(e.dominantFoot)],["DOB Visible",e.dobVisible?"Yes":"No"]]},{title:"Football",rows:[["Level",s(e.playerLevel)],["Position",e.positionCategory&&e.preferredPosition?e.positionCategory+" → "+e.preferredPosition:"—"],["Secondary",(e.secondaryPositions||[]).join(", ")||"None"],["Club",e.currentClub||(e.clubId?"Matched":"—")]]},{title:"Location",rows:[["Country",d(e.country)],["State / Region",s(e.state)],["Local Area",s(e.lga)],["Address",s(e.detailedAddress)]]},{title:"Account",rows:[["Email",s(e.email)],["Phone",s(e.phone)],["Photo",e.profilePhoto?"Uploaded":"Not uploaded"]]}],club:[{title:"Club",rows:[["Club Name",s(e.clubName)],["Level",s(e.clubLevel)],["Country",d(e.country)],["State / Region",s(e.state)],["Local Area",s(e.lga)],["City",s(e.city)],["Founded",s(e.founded)],["Office GPS",e.clubOfficeGps?e.clubOfficeGps.lat.toFixed(4)+", "+e.clubOfficeGps.lng.toFixed(4):"Not captured"]]},{title:"Grounds",rows:[["Primary Ground",e.primaryGround&&(e.primaryGround.venue_name||e.primaryGround.name)||"—"],["Secondary Ground",e.secondaryGround?e.secondaryGround.venue_name||e.secondaryGround.name||"—":"None"]]},{title:"Account",rows:[["Email",s(e.email)],["Phone",s(e.phone)],["Logo",e.logo?"Uploaded":"Not uploaded"]]}],scout:[{title:"Profile",rows:[["Affiliation",s(e.affiliationType)],[e.affiliationType==="independent"?"Region":"Club",e.affiliationType==="independent"?s(e.operatingRegion):s(e.affiliatedClub)],["Experience",e.yearsExperience?e.yearsExperience+" years":"—"],["Specialization",s(e.specialization)]]},{title:"Location",rows:[["Country",d(e.country)],["State / Region",s(e.state)],["Local Area",s(e.lga)],["GPS",e.gps?e.gps.lat.toFixed(4)+", "+e.gps.lng.toFixed(4):"Not captured"]]},{title:"Account",rows:[["Email",s(e.email)],["Phone",s(e.phone)]]}],agent:[{title:"Agent",rows:[["Type",e.agentType==="organisation"?"Organisation":"Individual"],["Name",e.agentType==="organisation"?s(e.agencyName):s([e.firstName,e.lastName].filter(Boolean).join(" ")||e.fullName)],["FIFA License",e.fifaLicense||"None"],["Experience",e.yearsExperience?e.yearsExperience+" yrs":"—"]]},{title:"Location",rows:[["Country",d(e.country)],["State / Region",s(e.state)],["Local Area",s(e.lga)],["GPS",e.gps?e.gps.lat.toFixed(4)+", "+e.gps.lng.toFixed(4):"Not captured"]]},{title:"Account",rows:[["Email",s(e.email)],["Phone",s(e.phone)]]}],dco:[{title:"DCO Application",rows:[["Full Name",s(e.fullName)],["Country",d(e.country)],["State / Region",s(e.state)],["Local Area",s(e.lga)],["Education",s(e.educationLevel)],["Languages",(e.languages||[]).join(", ")||"—"]]},{title:"Location",rows:[["GPS",e.gps?e.gps.lat.toFixed(4)+", "+e.gps.lng.toFixed(4):"Not captured"]]},{title:"Account",rows:[["Email",s(e.email)],["Phone",s(e.phone)]]}],supervisor:[{title:"Supervisor Application",rows:[["Full Name",s(e.fullName)],["Country",d(e.country)],["Regions of Op.",(e.statesOfOp||[]).slice(0,4).join(", ")||"—"],["Experience",e.yearsExperience?e.yearsExperience+" years":"—"],["Education",s(e.educationLevel)],["Languages",(e.languages||[]).join(", ")||"—"],["CV",e.cv?"Uploaded":"Not uploaded"]]},{title:"Location",rows:[["GPS",e.gps?e.gps.lat.toFixed(4)+", "+e.gps.lng.toFixed(4):"Not captured"]]},{title:"Account",rows:[["Email",s(e.email)],["Phone",s(e.phone)]]}]};return t`
    <div>
      ${(r[a]||[]).map((p,m)=>t`
        <div key=${m} class="review-section">
          <h4>${p.title}</h4>
          <div class="review-grid">
            ${p.rows.map(([i,n],v)=>t`<dl key=${v} class="review-item"><dt>${i}</dt><dd>${n}</dd></dl>`)}
          </div>
        </div>`)}
      <div style="text-align:center;margin-top:8px">
        <button type="button" class="btn btn-outline btn-sm" onClick=${o}>
          <i class="fas fa-edit" aria-hidden="true"></i> Edit Information
        </button>
      </div>
    </div>`}function ea({onDone:a}){const[e,o]=g("idle"),[l,d]=g(""),[s,r]=g(""),[p,m]=g(""),[i,n]=g(""),[v,$]=g(!1),[u,b]=g(!1),y=E(!1),G=S(async()=>{if(!y.current){y.current=!0,b(!0),n(""),r(""),d("");try{const P=await fetch("/api/liveness/session",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"});if(!P.ok)throw new Error("Server error — could not generate challenge phrase.");const x=await P.json();d(x.session_id||""),r(x.challenge_phrase||"")}catch(P){n(P.message||"Could not reach server. Check your connection and retry.")}finally{b(!1),y.current=!1}}},[]),B=S(async()=>{if(!p.trim()){n("Please type the phrase shown above.");return}if(!l){n("No active session. Please retry.");return}$(!0),n("");try{const P=await fetch("/api/liveness/complete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({session_id:l,challenge_response:p.trim()})}),x=await P.json();if(!P.ok)throw new Error(x.detail||"Challenge validation failed.");o("passed"),a({passed:!0,token:x.liveness_token})}catch(P){const x=P.message||"Incorrect phrase. Please try again.";n(x),x.toLowerCase().includes("expired")&&(m(""),G())}finally{$(!1)}},[l,p,a,G]),N=S(async()=>{o("challenge_phrase"),m(""),n(""),await G()},[G]);return e==="passed"?t`
    <div class="liveness-done" role="status">
      <i class="fas fa-check-circle" style="font-size:2.5rem;color:#22c55e;margin-bottom:12px;display:block" aria-hidden="true"></i>
      <p style="color:#22c55e;font-weight:700;font-size:1rem">Identity Verified</p>
      <p style="color:#64748b;font-size:.82rem;margin-top:4px">Challenge phrase confirmed. Your identity is verified.</p>
    </div>`:e==="challenge_phrase"?t`
    <div class="liveness-card">
      <p style="font-weight:700;font-size:1rem;color:#fff;margin-bottom:4px">
        <i class="fas fa-shield-alt" style="color:var(--gold);margin-right:6px" aria-hidden="true"></i>Server Challenge Verification
      </p>
      <p style="font-size:.82rem;color:#94a3b8;margin-bottom:18px">
        Type the exact phrase displayed below — include every letter, digit and special character.
      </p>
      ${u?t`
        <div style="text-align:center;padding:28px 0">
          <i class="fas fa-spinner fa-spin" style="font-size:1.8rem;color:var(--gold);display:block;margin-bottom:10px" aria-hidden="true"></i>
          <p style="color:#94a3b8;font-size:.85rem">Generating secure challenge phrase…</p>
        </div>`:s?t`
        <div>
          <div style="background:rgba(255,215,0,.07);border:2px solid rgba(255,215,0,.35);border-radius:10px;padding:18px 20px;text-align:center;margin-bottom:18px" aria-live="polite">
            <p style="font-size:.7rem;color:#94a3b8;text-transform:uppercase;letter-spacing:1.5px;margin-bottom:6px">Your one-time challenge phrase</p>
            <p style="font-size:1.35rem;font-weight:800;letter-spacing:3px;color:#f5b800;font-family:monospace;word-break:break-all">${s}</p>
          </div>
          <p style="font-size:.8rem;color:#94a3b8;margin-bottom:10px">Type it exactly — letters, digits <em>and</em> special characters (case-insensitive):</p>
          <input type="text" value=${p}
            onInput=${P=>m(P.target.value)}
            onKeyDown=${P=>{P.key==="Enter"&&!v&&B()}}
            placeholder="e.g. EAGLE@4-LION#72"
            autocomplete="off" autocorrect="off" autocapitalize="characters" spellcheck="false"
            style="width:100%;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.15);border-radius:8px;padding:12px 14px;color:#fff;font-size:1rem;font-family:monospace;letter-spacing:2px;text-transform:uppercase;outline:none;margin-bottom:${i?"8px":"14px"}"/>
          ${i?t`<p style="color:#f87171;font-size:.82rem;margin-bottom:12px" role="alert"><i class="fas fa-exclamation-triangle" aria-hidden="true"></i> ${i}</p>`:""}
          <button class="btn btn-gold btn-full" onClick=${B} disabled=${v||!p.trim()}>
            ${v?t`<i class="fas fa-spinner fa-spin" aria-hidden="true"></i> Verifying…`:t`<i class="fas fa-check-circle" aria-hidden="true"></i> Confirm Phrase`}
          </button>
        </div>`:t`
        <div style="text-align:center;padding:14px 0">
          ${i?t`<p style="color:#f87171;font-size:.85rem;margin-bottom:16px" role="alert"><i class="fas fa-exclamation-triangle" aria-hidden="true"></i> ${i}</p>`:""}
          <button class="btn btn-gold" onClick=${G}><i class="fas fa-redo" aria-hidden="true"></i> Retry</button>
        </div>`}
    </div>`:t`
    <div class="liveness-card">
      <p style="font-weight:700;font-size:1rem;color:#fff;margin-bottom:4px">
        <i class="fas fa-shield-alt" style="color:var(--gold);margin-right:6px" aria-hidden="true"></i>Identity Verification
      </p>
      <p style="font-size:.82rem;color:#94a3b8;margin-bottom:18px">
        Our server will generate a unique one-time challenge phrase containing uppercase letters, digits and special characters. Type it exactly to verify your identity.
      </p>
      <div style="text-align:center;padding:20px 0 4px">
        <p style="font-size:.8rem;color:#64748b;margin-bottom:16px">
          <i class="fas fa-lock" style="color:var(--gold)" aria-hidden="true"></i> The phrase combines letters, numbers and symbols for enhanced security.
        </p>
        <button class="btn btn-gold" onClick=${N}>
          <i class="fas fa-shield-alt" aria-hidden="true"></i> Start Identity Check
        </button>
      </div>
    </div>`}function aa({email:a,code:e,onCode:o,onVerify:l,onResend:d,submitting:s,resending:r,error:p,success:m}){const i=E(null);return F(()=>{i.current&&i.current.focus()},[]),m?t`
    <div class="ev-overlay" role="dialog" aria-modal="true" aria-label="Email verified">
      <div class="ev-box">
        <div class="ev-icon done"><i class="fas fa-check-circle" aria-hidden="true"></i></div>
        <h2 style="color:#22c55e;font-size:1.3rem;font-weight:700;margin-bottom:8px">Email Verified!</h2>
        <p style="color:#94a3b8;font-size:.88rem">Redirecting you to sign in…</p>
      </div>
    </div>`:t`
    <div class="ev-overlay" role="dialog" aria-modal="true" aria-label="Verify your email">
      <div class="ev-box">
        <div class="ev-icon"><i class="fas fa-envelope-open-text" aria-hidden="true"></i></div>
        <h2 style="color:#fff;font-size:1.2rem;font-weight:700;margin-bottom:8px">Verify Your Email</h2>
        <p style="color:#94a3b8;font-size:.85rem;margin-bottom:20px">
          We sent a 6-digit code to<br/><strong style="color:#f5b800">${a}</strong>
        </p>
        <input ref=${i} class="ev-otp-input" type="text" inputmode="numeric" maxlength="6"
          placeholder="000000" autocomplete="one-time-code" value=${e}
          aria-label="6-digit verification code"
          onInput=${n=>o(n.target.value.replace(/\D/g,"").slice(0,6))}
          onKeyDown=${n=>{n.key==="Enter"&&e.length===6&&!s&&l()}}/>
        ${p?t`<p style="color:#f87171;font-size:.82rem;margin:10px 0 0" role="alert"><i class="fas fa-exclamation-triangle" aria-hidden="true"></i> ${p}</p>`:""}
        <button onClick=${l} disabled=${e.length!==6||s}
          style="margin-top:20px;width:100%;max-width:260px;padding:13px;border-radius:8px;border:none;background:#f5b800;color:#1e1e2f;font-size:.92rem;font-weight:700;font-family:inherit;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px">
          ${s?t`<i class="fas fa-spinner fa-spin" aria-hidden="true"></i> Verifying…`:t`<i class="fas fa-check-circle" aria-hidden="true"></i> Verify Email`}
        </button>
        <p style="font-size:.8rem;color:#64748b;margin-top:16px">
          Didn't get the code?${" "}
          <button type="button" onClick=${d} disabled=${r}
            style="background:none;border:none;color:#f5b800;cursor:pointer;font-size:.8rem;font-weight:600;padding:0;font-family:inherit">
            ${r?"Sending…":"Resend code"}
          </button>
        </p>
      </div>
    </div>`}function ta({selectedRole:a,setSelectedRole:e,onNext:o}){return t`
    <div>
      <p class="page-title">Join EnejiStats</p>
      <p class="page-sub">Select your role to get started</p>
      <div class="role-grid" role="radiogroup" aria-label="Select your role">
        ${ie.map(l=>t`
          <div key=${l.id}
            class=${"role-card"+(a===l.id?" selected":"")}
            onClick=${()=>e(l.id)}
            role="radio"
            aria-checked=${a===l.id}
            tabIndex="0"
            onKeyDown=${d=>d.key==="Enter"&&e(l.id)}>
            <div class="check" aria-hidden="true"><i class="fas fa-check" style="font-size:.7rem"></i></div>
            <span class="role-icon" aria-hidden="true">${l.icon}</span>
            <h3>${l.label}</h3>
            <p>${l.desc}</p>
          </div>`)}
      </div>
      <button class="btn btn-gold btn-full" disabled=${!a} onClick=${o}>
        Continue <i class="fas fa-arrow-right" aria-hidden="true"></i>
      </button>
    </div>`}function ia({role:a,d:e,set:o,onNext:l,onBack:d,legalAccepted:s,setLegalAccepted:r,legalRecord:p,setLegalRecord:m,posMap:i,playerLevels:n,countries:v,allPositions:$}){var N,P;const[u,b]=g(!1),y=S(async x=>{const H=new Date().toISOString();let h={accepted:!0,accepted_at:H,version:"2.0"};if(x)try{const f=pe(e,a),[I,D]=await Promise.all([we(x.termsText||x.termsHtml||""),we(x.privText||x.privHtml||"")]);h={...h,terms:{version:"2.0",accepted:!0,accepted_at:H,rendered_html:x.termsHtml||"",rendered_text:(x.termsText||"").trim(),hash_sha256:I},privacy:{version:"2.0",accepted:!0,accepted_at:H,rendered_html:x.privHtml||"",rendered_text:(x.privText||"").trim(),hash_sha256:D},signer:{full_name:f.fullName,email:f.email,phone:f.phone,user_type:f.userType,category:f.userCategory,business:f.businessName!=="N/A"?f.businessName:void 0},device:{user_agent:navigator.userAgent,platform:navigator.platform||"",language:navigator.language||"",timezone:Intl.DateTimeFormat().resolvedOptions().timeZone||""}}}catch{}m(h),r(!0),b(!1)},[e,a,r,m]),G=((N=ie.find(x=>x.id===a))==null?void 0:N.label)||a,B=()=>{switch(a){case"player":return t`<${Ve} d=${e} set=${o} posMap=${i} playerLevels=${n} countries=${v} allPositions=${$}/>`;case"club":return t`<${We} d=${e} set=${o} countries=${v}/>`;case"scout":return t`<${Ue} d=${e} set=${o} countries=${v}/>`;case"agent":return t`<${Ke} d=${e} set=${o} countries=${v}/>`;case"dco":return t`<${Je} d=${e} set=${o} countries=${v}/>`;case"supervisor":return t`<${Ze} d=${e} set=${o} countries=${v}/>`;default:return null}};return t`
    <div>
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px">
        <span style="font-size:1.8rem" aria-hidden="true">${(P=ie.find(x=>x.id===a))==null?void 0:P.icon}</span>
        <div>
          <p class="form-heading" style="margin:0">Registering as: ${G}</p>
          <p style="font-size:.78rem;color:#64748b">Fields marked <span style="color:#ef4444" aria-label="required">*</span> are required</p>
        </div>
      </div>

      <${Ye} d=${e} set=${o} role=${a}/>
      ${B()}

      <div class="consent-block">
        <p class="consent-title">Consent & Agreements</p>
        <div style="display:flex;align-items:flex-start;gap:10px">
          <input type="checkbox" id="cb-legal" checked=${s}
            style="width:16px;height:16px;margin-top:3px;accent-color:var(--primary);flex-shrink:0"
            onChange=${x=>{x.target.checked?b(!0):r(!1)}}/>
          <label for="cb-legal" style="font-size:.88rem;color:#cbd5e1;cursor:pointer;line-height:1.5">
            I have read and accept the
            <button type="button" style="background:none;border:none;color:#f5b800;cursor:pointer;padding:0;text-decoration:underline;font-size:.88rem;font-family:inherit"
              onClick=${x=>{x.preventDefault(),b(!0)}}>
              Terms of Service & Privacy Policy
            </button>
            ${s?t`<i class="fas fa-check-circle" style="color:#22c55e;margin-left:6px" aria-label="Accepted" aria-hidden="true"></i>`:t`<span style="color:#ef4444;font-size:.74rem;display:block;margin-top:2px" role="status">Required before proceeding</span>`}
          </label>
        </div>
        <p style="font-size:.74rem;color:#64748b;margin-top:8px;padding-left:26px">
          By checking above you confirm you have read both our Terms of Service and Privacy Policy.
          <button type="button" style="background:none;border:none;color:#94a3b8;cursor:pointer;padding:0;font-size:.74rem;text-decoration:underline;font-family:inherit"
            onClick=${x=>{x.preventDefault(),window.open("/privacy-terms","_blank")}}>
            Open in new tab
          </button>
        </p>
      </div>

      <${Qe}
        open=${u}
        title="Terms of Service & Privacy Policy"
        fetchUrl="/privacy-terms"
        formData=${e}
        role=${a}
        onClose=${()=>b(!1)}
        onAccept=${y}/>

      <div class="btn-group">
        <button class="btn btn-outline" onClick=${d}><i class="fas fa-arrow-left" aria-hidden="true"></i> Back</button>
        <button class="btn btn-gold" onClick=${l} disabled=${!s||a==="club"&&!e.clubOfficeGps||(a==="scout"||a==="agent")&&!e.gps}>Next <i class="fas fa-arrow-right" aria-hidden="true"></i></button>
      </div>
    </div>`}function oa({role:a,d:e,onBack:o,onSubmit:l,submitting:d,submitError:s,countries:r}){const[p,m]=g(!1),[i,n]=g(null),[v,$]=g(!1),u=()=>{if(!p){ae("Complete liveness verification first","error");return}$(!0)},b=()=>{d||$(!1)};return t`
    <div>
      <p class="form-heading">Identity Challenge & Review</p>
      <${ea} onDone=${y=>{m(!0),n((y==null?void 0:y.token)||null)}}/>
      <div style="margin-top:24px">
        <p style="font-size:.78rem;font-weight:700;color:var(--gold);text-transform:uppercase;letter-spacing:1.5px;margin-bottom:14px">Review Your Information</p>
        <${Xe} role=${a} d=${e} onEdit=${o} countries=${r}/>
      </div>
      <div class="note-card" style="margin-bottom:24px">
        <p><strong>Once registered:</strong></p>
        <ul>
          <li>Check your email for a verification link.</li>
          <li>Club, Data-Collection Officer, and Supervisor accounts require admin review before full access.</li>
          <li>Your identity was verified via a secure, server-issued challenge phrase — no camera required.</li>
        </ul>
      </div>
      ${!v&&s?t`
        <div style="background:rgba(239,68,68,.08);border:1px solid rgba(239,68,68,.3);border-radius:8px;padding:12px;margin-bottom:16px;font-size:.88rem;color:#f87171" role="alert">
          <i class="fas fa-exclamation-triangle" aria-hidden="true"></i> ${s}
        </div>`:""}
      <div class="btn-group">
        <button class="btn btn-outline" onClick=${o} disabled=${d}>
          <i class="fas fa-arrow-left" aria-hidden="true"></i> Back
        </button>
        <button class="btn btn-gold" disabled=${!p||d} onClick=${u}>
          <i class="fas fa-user-check" aria-hidden="true"></i> Create My Account
        </button>
      </div>
      ${v?t`
        <${sa}
          role=${a}
          email=${e.email||""}
          onCancel=${b}
          onConfirm=${()=>l(i)}
          submitting=${d}
          submitError=${s}/>`:""}
    </div>`}function sa({role:a,email:e,onCancel:o,onConfirm:l,submitting:d,submitError:s}){var i;const r=((i=ie.find(n=>n.id===a))==null?void 0:i.label)||a,p={club:"Club accounts require admin review before full platform access is granted. You will be notified once approved.",dco:"DCO accounts will be reviewed and assigned by a Supervisor before you can collect match data. You will be notified once approved.",supervisor:"Supervisor accounts will be reviewed by the admin team before you can oversee DCOs. You will be notified once approved."}[a],m={player:"your player profile will be live and visible to clubs and scouts on the platform",club:"your club registration will be submitted for admin review",scout:"you will be able to start scouting and filing match reports on the platform",agent:"your agent profile will be visible to players and clubs on the platform",dco:"your DCO application will be submitted for Supervisor review and assignment",supervisor:"your Supervisor application will be submitted for admin review"}[a]||"your account will be activated";return F(()=>{const n=v=>{v.key==="Escape"&&!d&&o()};return window.addEventListener("keydown",n),()=>window.removeEventListener("keydown",n)},[d,o]),t`
    <div class="csm-overlay" role="dialog" aria-modal="true" aria-label="Confirm registration"
      onClick=${n=>{n.target===n.currentTarget&&!d&&o()}}>
      <div class="csm-card">
        <div class="csm-head">
          <div style="width:62px;height:62px;border-radius:50%;background:rgba(245,184,0,.12);border:2px solid rgba(245,184,0,.5);display:flex;align-items:center;justify-content:center;margin:0 auto 14px">
            <i class="fas fa-paper-plane" style="font-size:1.55rem;color:#f5b800" aria-hidden="true"></i>
          </div>
          <h2 style="color:#fff;font-size:1.18rem;font-weight:700;margin-bottom:8px">
            Ready to submit your registration?
          </h2>
          <p style="color:#94a3b8;font-size:.85rem;margin:0;line-height:1.6">
            Your <strong style="color:#f5b800">${r}</strong> account will be created and a verification email
            will be sent to <strong style="color:#f5b800">${e||"your email address"}</strong>.
          </p>
        </div>
        <div class="csm-body">
          <div class="csm-next-box">
            <p style="font-size:.78rem;color:#4ade80;font-weight:700;margin-bottom:9px">
              <i class="fas fa-list-check" aria-hidden="true"></i>  What will happen next?
            </p>
            <ol style="font-size:.82rem;color:#94a3b8;line-height:1.95;padding-left:18px;margin:0">
              <li>
                A <strong style="color:#e2e8f0">verification link</strong> will be sent to
                <strong style="color:#f5b800">${e||"your email address"}</strong>
              </li>
              <li>Click <em style="color:#e2e8f0">Verify My Email</em> — it will open in a new tab</li>
              <li>Once verified, <span style="color:#e2e8f0">${m}</span></li>
              <li>Return here and sign in to access your dashboard</li>
            </ol>
          </div>
          ${p?t`
            <div class="csm-review-note">
              <i class="fas fa-clock" style="color:#f5b800;margin-right:6px" aria-hidden="true"></i>
              <strong style="color:#f5b800">Pending Review —</strong> ${p}
            </div>`:""}
          <p class="csm-expiry">
            <i class="fas fa-hourglass-half" aria-hidden="true"></i> 
            The verification link will expire in <strong style="color:#94a3b8">24 hours</strong>.
            Check your spam folder if it doesn't arrive.
          </p>
          ${s?t`
            <div style="background:rgba(239,68,68,.08);border:1px solid rgba(239,68,68,.3);border-radius:8px;padding:12px;margin-top:14px;font-size:.85rem;color:#f87171;line-height:1.5" role="alert">
              <i class="fas fa-exclamation-triangle" aria-hidden="true"></i> ${s}
            </div>`:""}
        </div>
        <div class="csm-foot">
          <button class="btn btn-outline" onClick=${o} disabled=${d}
            aria-label="Cancel and go back to review">
            <i class="fas fa-times" aria-hidden="true"></i> Cancel
          </button>
          <button class="btn btn-gold" onClick=${l} disabled=${d}
            aria-label="Confirm and submit registration">
            ${d?t`<i class="fas fa-spinner fa-spin" aria-hidden="true"></i> Creating account…`:t`<i class="fas fa-paper-plane" aria-hidden="true"></i> Confirm & Submit`}
          </button>
        </div>
      </div>
    </div>`}function ra({role:a,userData:e}){var d;const o=((d=ie.find(s=>s.id===a))==null?void 0:d.label)||a,l=(e==null?void 0:e.email)||"";return t`
    <div style="text-align:center;padding:40px 20px">
      <div style="width:84px;height:84px;border-radius:50%;background:rgba(34,197,94,.12);border:3px solid #22c55e;display:flex;align-items:center;justify-content:center;margin:0 auto 22px" role="img" aria-label="Success">
        <i class="fas fa-envelope-open-text" style="font-size:2.2rem;color:#22c55e" aria-hidden="true"></i>
      </div>
      <h2 style="color:#fff;font-size:1.55rem;margin-bottom:12px">Check Your Email!</h2>
      <p style="color:#94a3b8;margin-bottom:8px">
        Your <strong style="color:#f5b800">${o}</strong> account has been created successfully.
      </p>
      <p style="color:#94a3b8;font-size:.88rem;margin-bottom:8px">
        A <strong style="color:#e2e8f0">verification link</strong> has been sent to
        ${l?t`<strong style="color:#f5b800">${l}</strong>`:"your email address"}.
      </p>
      <p style="color:#94a3b8;font-size:.84rem;margin-bottom:24px">
        Click the link in that email to activate your account. The link expires in <strong style="color:#e2e8f0">24 hours</strong>.
      </p>
      <div style="background:rgba(34,197,94,.07);border:1px solid rgba(34,197,94,.25);border-radius:10px;padding:16px 20px;margin:0 auto 24px;max-width:380px;text-align:left">
        <p style="font-size:.8rem;color:#4ade80;font-weight:700;margin-bottom:8px">
          <i class="fas fa-info-circle" aria-hidden="true"></i> What happens next?
        </p>
        <ol style="font-size:.82rem;color:#94a3b8;line-height:1.9;padding-left:18px;margin:0">
          <li>Open the verification email in your inbox (check spam too)</li>
          <li>Click <em style="color:#e2e8f0">Verify My Email</em> — it opens in a new tab</li>
          <li>Once verified you will receive a welcome email with your account details</li>
          <li>Return here and sign in to access your dashboard</li>
        </ol>
      </div>
      <a href="/login" class="btn btn-gold btn-full" style="max-width:300px;margin:0 auto 12px;display:flex">
        <i class="fas fa-sign-in-alt" aria-hidden="true"></i> Go to Sign In
      </a>
      <p style="font-size:.76rem;color:#475569;margin-top:12px">
        Didn't receive it? Check your spam folder or contact
        <a href="mailto:enejistats@gmail.com">enejistats@gmail.com</a>
      </p>
    </div>`}function la(){const[a,e]=g(1),[o,l]=g(null),[d,s]=g({country:"NG"}),[r,p]=g(!1),[m,i]=g(null),[n,v]=g(!1),[$,u]=g(""),[b,y]=g(!1),[G,B]=g(null),[N,P]=g(null),[x,H]=g(""),[h,f]=g(""),[I,D]=g(!1),[O,C]=g(!1),[z,w]=g(!1),{posMap:K,playerLevels:T,countries:R,allPositions:Y}=he(),Q=S((M,c)=>s(V=>({...V,[M]:c})),[]);F(()=>{const c=new URLSearchParams(window.location.search).get("role");c&&ie.some(V=>V.id===c)&&(l(c),e(2))},[]);const be=S(M=>{var U,W,Ee,Ge;const c=d,V={role:o,email:c.email,password:c.password,phone:c.phone,whatsapp:c.samePhone?c.phone:c.whatsapp,country:c.country,state:c.state,lga:c.lga,province:c.province||"",county:c.county||"",liveness_verified:!0,liveness_token:M||"lv_"+Date.now().toString(36),gps_lat:(U=c.gps)==null?void 0:U.lat,gps_lng:(W=c.gps)==null?void 0:W.lng,terms_accepted_at:m?m.accepted_at||new Date().toISOString():new Date().toISOString(),legal_acceptance:m||{accepted:!0,accepted_at:new Date().toISOString(),version:"2.0"}};switch(o){case"player":return{...V,player_level:c.playerLevel,first_name:c.firstName,middle_name:c.middleName,last_name:c.lastName,dob:c.dob,dob_visible:c.dobVisible||!1,gender:c.gender,height:c.height,weight:c.weight,nationality:c.nationality,dominant_foot:c.dominantFoot,position_category:c.positionCategory,preferred_position:c.preferredPosition,secondary_positions:c.secondaryPositions||[],club_id:c.clubId,current_club:c.currentClub,detailed_address:c.detailedAddress};case"club":return{...V,full_name:c.fullName,club_level:c.clubLevel,club_name:c.clubName,club_nickname:c.clubNickname,city:c.city||"",founded:c.founded,stadium:c.primaryGround&&(c.primaryGround.venue_name||c.primaryGround.name)||"",stadium_address:c.stadiumAddress||c.primaryGround&&(c.primaryGround.full_address||c.primaryGround.address)||"",stadium_gps_lat:c.primaryGround&&(c.primaryGround.gps_lat||c.primaryGround.gps&&c.primaryGround.gps.lat)||null,stadium_gps_lng:c.primaryGround&&(c.primaryGround.gps_lng||c.primaryGround.gps&&c.primaryGround.gps.lng)||null,primary_ground_id:c.primaryGround&&(c.primaryGround._id||c.primaryGround.venue_id)||"",club_office_gps_lat:((Ee=c.clubOfficeGps)==null?void 0:Ee.lat)||null,club_office_gps_lng:((Ge=c.clubOfficeGps)==null?void 0:Ge.lng)||null,has_secondary_stadium:!!c.secondaryGround,stadium2:c.secondaryGround&&(c.secondaryGround.venue_name||c.secondaryGround.name)||"",stadium2_address:c.secondaryGround&&c.secondaryGround.full_address||"",stadium_gps2_lat:c.secondaryGround&&(c.secondaryGround.gps_lat||c.secondaryGround.gps&&c.secondaryGround.gps.lat)||null,stadium_gps2_lng:c.secondaryGround&&(c.secondaryGround.gps_lng||c.secondaryGround.gps&&c.secondaryGround.gps.lng)||null,secondary_ground_id:c.secondaryGround&&(c.secondaryGround._id||c.secondaryGround.venue_id)||"",club_email:c.clubEmail,club_phone:c.clubPhone,website:c.website,is_registered:c.isRegistered||"",cac_number:c.isRegistered==="registered"&&c.cacNumber||""};case"scout":return{...V,full_name:c.fullName,dob:c.dob,nationality:c.nationality,gender:c.gender,affiliation_type:c.affiliationType,affiliated_club:c.affiliatedClub,role_in_org:c.roleInOrg,operating_region:c.operatingRegion,years_experience:c.yearsExperience,specialization:c.specialization,linkedin:c.linkedin,instagram:c.instagram,bio:c.bio,detailed_address:c.detailedAddress};case"agent":return{...V,full_name:c.agentType==="individual"?[c.firstName,c.lastName].filter(Boolean).join(" ")||c.fullName:c.agencyName||c.fullName,account_type:c.agentType,dob:c.dob,nationality:c.nationality,gender:c.gender,fifa_license:c.fifaLicense,agency_name:c.agencyName,registration_number:c.registrationNumber,country_of_registration:c.countryOfRegistration,website:c.website,instagram:c.instagram,linkedin:c.linkedin,years_experience:c.yearsExperience,bio:c.bio,detailed_address:c.detailedAddress};case"dco":return{...V,full_name:c.fullName,dob:c.dob,gender:c.gender,languages:(c.languages||[]).join(", "),education_level:c.educationLevel,applicant_type:"dco",detailed_address:c.detailedAddress};case"supervisor":return{...V,full_name:c.fullName,dob:c.dob,gender:c.gender,languages:(c.languages||[]).join(", "),states_of_operation:c.statesOfOp||[],years_experience:c.yearsExperience,education_level:c.educationLevel,applicant_type:"supervisor",detailed_address:c.detailedAddress};default:return V}},[o,d]),_e=S(async()=>{if(!(!N||x.length!==6)){D(!0),f("");try{const M=await fetch("/api/auth/verify-registration-otp",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({user_id:N.user_id,role:N.role,otp:x})}),c=await M.json();if(!M.ok)throw new Error(c.detail||"Verification failed. Please try again.");w(!0),ae("Email verified! Welcome to EnejiStats.","success"),setTimeout(()=>{P(null),w(!1),H(""),B(N),y(!0)},1500)}catch(M){f(M.message||"Invalid code. Please try again.")}finally{D(!1)}}},[N,x]),Ce=S(async()=>{if(N){C(!0),f("");try{const M=await fetch("/api/auth/resend-registration-otp",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({user_id:N.user_id,role:N.role})}),c=await M.json();if(!M.ok)throw new Error(c.detail||"Could not resend code.");ae("New code sent to your email.","info"),H("")}catch(M){f(M.message||"Could not resend code. Please wait and try again.")}finally{C(!1)}}},[N]),na=S(async M=>{v(!0),u("");{const U=d;if(!U.country){u("Country is required. Please select your country."),v(!1);return}if(!U.state){u("State / Region is required. Please select your state."),v(!1);return}if(!U.lga){u("LGA / Local area is required. Please select your local area."),v(!1);return}if(o!=="club"&&!(U.detailedAddress||"").trim()){u("Street / detailed address is required."),v(!1);return}if(o==="club"&&!U.primaryGround){u("Primary Ground is required — select a registered venue from the Club form."),v(!1);return}if(o==="club"&&!U.city){u("City / District is required. Please enter the city or district name in the Location section."),v(!1);return}if(o==="club"&&!U.clubOfficeGps){u("Club Office / Location GPS is required. Please capture your GPS coordinates."),v(!1);return}if((o==="scout"||o==="agent"||o==="dco"||o==="supervisor")&&!U.gps){u("GPS location is required. Please capture your GPS coordinates."),v(!1);return}}const c=be(M),V=new FormData;Object.entries(c).forEach(([U,W])=>{W!=null&&V.append(U,Array.isArray(W)||typeof W=="object"?JSON.stringify(W):W)}),d.profilePhoto&&V.append("photo",d.profilePhoto),d.logo&&V.append("logo",d.logo),d.cv&&V.append("cv",d.cv);try{const U=await fetch("/api/auth/register",{method:"POST",body:V,credentials:"include"});let W;try{W=await U.json()}catch{W={}}if(!U.ok)throw new Error(W.detail||W.message||"Registration failed. Please try again.");W.requires_otp?(P({user_id:W.user_id,role:W.role,email:W.email,name:W.name}),H(""),f(""),w(!1),ae("Account created! Enter the 6-digit code sent to your email.","success")):(B(W),y(!0),ae("Account created! Please verify your email to continue.","success"))}catch(U){u(U.message||"Something went wrong — please try again.")}finally{v(!1)}},[be,d]),ca=()=>{if(b)return t`<${ra} role=${o} userData=${G}/>`;switch(a){case 1:return t`<${ta} selectedRole=${o} setSelectedRole=${l} onNext=${()=>e(2)}/>`;case 2:return t`<${ia} role=${o} d=${d} set=${Q}
                  onNext=${()=>e(3)} onBack=${()=>e(1)}
                  legalAccepted=${r} setLegalAccepted=${p}
                  legalRecord=${m} setLegalRecord=${i}
                  posMap=${K} playerLevels=${T} countries=${R} allPositions=${Y}/>`;case 3:return t`<${oa} role=${o} d=${d}
                  onBack=${()=>e(2)} onSubmit=${na}
                  submitting=${n} submitError=${$} countries=${R}/>`}};return t`
    <div>
      ${N?t`<${aa}
        email=${N.email}
        code=${x}
        onCode=${M=>{H(M),f("")}}
        onVerify=${_e}
        onResend=${Ce}
        submitting=${I}
        resending=${O}
        error=${h}
        success=${z}
      />`:null}
      <${xe}/>
      <div class="auth-layout">
        <aside class="brand-panel" aria-label="Platform features">
          <${Z} size=${36}/>
          <h2>Africa's Trusted<br/>Football Data Platform</h2>
          <p>Join thousands of players, clubs, scouts, and agents using verified data to connect talent with opportunity across Africa.</p>
          <ul class="bp-features">
            ${[["chart-line","Data-driven player statistics"],["shield-alt","Verified identities & liveness check"],["globe-africa","Pan-African talent network"],["handshake","Secure agent-player connections"],["trophy","Leaderboards & rankings"],["lock","Your data, always protected"]].map(([M,c],V)=>t`
              <li key=${V}><i class=${"fas fa-"+M} aria-hidden="true"></i><span dangerouslySetInnerHTML=${{__html:c}}></span></li>`)}
          </ul>
          <p class="tagline">"Tracking talent with precision, integrity and reliability."</p>
        </aside>
        <div class="form-panel">
          <div class="form-card">
            ${b?null:t`<${Re} current=${a-1}/>`}
            ${ca()}
            ${b?"":t`
  <div class="auth-links">
    <span class="auth-links-text">Already have an account?</span>
    <a href="/login" class="auth-link">Sign in</a>
    <span class="auth-divider" aria-hidden="true"></span>
    <a href="/forgot-password" class="auth-link">Forgot password?</a>
  </div>`}
          </div>
        </div>
      </div>
      <${ke}/>
      <${_}/>
    </div>`}k(t`<${la}/>`,document.getElementById("app"))})();"serviceWorker"in navigator&&window.addEventListener("load",function(){navigator.serviceWorker.register("/sw.js",{scope:"/"}).then(function(L){L.addEventListener("updatefound",function(){var k=L.installing;k&&k.addEventListener("statechange",function(){k.state==="installed"&&navigator.serviceWorker.controller&&k.postMessage({type:"SKIP_WAITING"})})})}).catch(function(L){console.warn("SW registration failed (non-fatal):",L)}),navigator.serviceWorker.addEventListener("controllerchange",function(){window.location.reload()})});
