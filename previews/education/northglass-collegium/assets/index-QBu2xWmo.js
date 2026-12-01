var U=Object.defineProperty;var Y=(e,t,s)=>t in e?U(e,t,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[t]=s;var b=(e,t,s)=>Y(e,typeof t!="symbol"?t+"":t,s);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))o(a);new MutationObserver(a=>{for(const n of a)if(n.type==="childList")for(const i of n.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function s(a){const n={};return a.integrity&&(n.integrity=a.integrity),a.referrerPolicy&&(n.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?n.credentials="include":a.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function o(a){if(a.ep)return;a.ep=!0;const n=s(a);fetch(a.href,n)}})();const Q=[{id:"year",label:"The Year",href:"#year"},{id:"faculties",label:"Faculties",href:"#faculties"},{id:"seminars",label:"Seminars",href:"#seminars"},{id:"review",label:"Review",href:"#review"},{id:"visit",label:"Visit",href:"#visit"}],z=["All","Lecture","Field walk","Studio","Colloquy"],X=["All","Open","Waitlist","Closed"],B=[{id:"code-asc",label:"Catalog code"},{id:"hours-desc",label:"Contact hours"},{id:"title-asc",label:"Title"}],T={title:"Opening the academic year",author:"Ada Quillan, Rector of Studies",paragraphs:["The academic year is structured around three ten-week terms: Bracken in autumn, Frost in winter, and Meltwater in spring. Each term pairs seminar reading with field observation or studio bench work.","Students select up to four seminars per term across Letters & Rhetoric, Firth Ecology, Instrument Craft, and Civic Memory, keeping sewn field notebooks and submitting seminar work for peer critique."]},S=[{id:"letters",name:"Letters & Rhetoric",shortName:"Letters",charge:"Close reading, public address, and argument.",dean:"Ione Pell",paragraphs:["Colloquies meet in Lantern Library bay 3 to critique field notes, historical pamphlets, and student drafts aloud.","Coursework emphasizes clarity, concision, and direct argument tested in live seminar discussion."]},{id:"ecology",name:"Firth Ecology",shortName:"Ecology",charge:"Coastal fieldwork, tide logs, and environmental evidence.",dean:"Calder Voss",paragraphs:["Students count, sketch, and analyze shoreline transects across changing tides without removing live specimens.","Repeated weekly walks build longitudinal logs used for seminar discussion in the chart room."]},{id:"craft",name:"Instrument Craft",shortName:"Craft",charge:"Bookbinding, mechanical timing, and workshop repair.",dean:"Maren Quill",paragraphs:["The loft and bindery combine hands-on bench practice with the design and maintenance of field instruments and sewn pamphlets.","Seminars pair technical repair exercises with written documentation of tolerances and material choices."]},{id:"memory",name:"Civic Memory",shortName:"Memory",charge:"Archival ledgers, cartography, and historical evidence.",dean:"Soren Hale",paragraphs:["Seminars examine historical tax rolls, parish ledgers, and coastal maps to distinguish verified evidence from inference.","Spring fieldwork tests winter cartography directly along shoreline channels before final maps are inked."]}],y=[{id:"bracken",name:"Bracken",dates:"7 September – 4 December",kicker:"Autumn term",paragraphs:["Bracken opens with outdoor fieldwork and introductory colloquies across letters, coastal ecology, and bindery craft.","Students establish field notebooks, complete initial shoreline surveys, and sew single-signature seminar pamphlets."],rhythm:[{when:"Dawn",what:"East jetty bird count"},{when:"Second bell",what:"Colloquy in Lantern Library bay 3"},{when:"Dusk",what:"Bindery open bench (Wednesdays)"}]},{id:"frost",name:"Frost",dates:"11 January – 26 March",kicker:"Winter term",paragraphs:["Frost centers on indoor studio and archival work in the instrument loft, bindery, and Memory Hall.","Students analyze historical ledger facsimiles, work on mechanical clock calibration, and edit essays for the winter review."],rhythm:[{when:"Morning",what:"Instrument loft clock bench"},{when:"Midday",what:"Memory Hall archival lecture"},{when:"Evening",what:"Long table editorial review"}]},{id:"meltwater",name:"Meltwater",dates:"13 April – 25 June",kicker:"Spring term",paragraphs:["Meltwater returns to shoreline mapping and outdoor colloquies as spring tides shift coastal channels.","Students verify winter pencil maps in the field, complete capstone discussions, and present final essays."],rhythm:[{when:"Morning",what:"Coastal path field mapping"},{when:"Midday",what:"Chart room colloquy (8 seats)"},{when:"Afternoon",what:"East jetty reading session"}]}],p=[{code:"NGC-L-14",title:"Margins of the Firth",faculty:"letters",term:"bracken",format:"Colloquy",seats:"Open",hours:2,tutor:"Ione Pell",room:"Lantern Library bay 3",meeting:"Tuesdays at the second bell",blurb:"How observational field writing becomes structured argument through weekly seminar critique.",readings:["A Grammar of Incoming Weather — seminar pamphlet","Marginal Hands — seminar folio"],dossier:["Each week one student presents a concise shore description aloud for group critique of implicit assumptions and structure.","Two contact hours weekly in Lantern Library bay 3; twelve seats."]},{code:"NGC-E-07",title:"Tide Tables as Argument",faculty:"ecology",term:"bracken",format:"Field walk",seats:"Open",hours:3,tutor:"Calder Voss",room:"East jetty",meeting:"Thursdays at low water",blurb:"Compare printed tide tables against live jetty observations and document local variance.",readings:["Glassmere Tide Plate XIV — field plate","Counting Without a Trophy — field card"],dossier:["Students compare predicted tide tables against live observations along the east jetty and record margin annotations.","Three weekly contact hours including coastal transit and debrief; waterproof footwear recommended."]},{code:"NGC-C-09",title:"Paper, Salt, and Binding",faculty:"craft",term:"bracken",format:"Studio",seats:"Open",hours:3,tutor:"Maren Quill",room:"Bindery",meeting:"Wednesdays at dusk",blurb:"Sew moisture-resistant single-signature field pamphlets and evaluate archival materials.",readings:["A Paste Ledger — bindery card","Salt on the Fore-edge — studio note"],dossier:["Hands-on sewing of a single-signature notebook sized for damp coastal fieldwork.","Three weekly studio hours in the Bindery; all bench tools provided during sessions."]},{code:"NGC-C-22",title:"Repairing the Tide Clock",faculty:"craft",term:"frost",format:"Studio",seats:"Waitlist",hours:4,tutor:"Maren Quill",room:"Instrument loft",meeting:"Mondays through Frost term",blurb:"Diagnose mechanical drift on the loft tide clock and document calibration tradeoffs.",readings:["Minute Lost, Minute Kept — loft notes","A Bench Without Spectators — studio guide"],dossier:["Four weekly contact hours covering mechanical timing inspection, adjustment logs, and calibration ethics.","Currently waitlisted; seats open if enrolled students withdraw before Frost term."]},{code:"NGC-M-03",title:"What the Parish Ledger Forgot",faculty:"memory",term:"frost",format:"Lecture",seats:"Open",hours:2,tutor:"Soren Hale",room:"Memory hall",meeting:"Wednesdays after midday bell",blurb:"Examine omissions in historical tax rolls and practice disciplined archival inference.",readings:["Ledger Facsimile, Boat Tax Opening","On Blanks — lecture notes"],dossier:["Analysis of missing columns and clerical gaps in early coastal tax records.","Two weekly lecture hours; students produce brief evidence-bound inference papers."]},{code:"NGC-L-31",title:"Reading Weather Aloud",faculty:"letters",term:"meltwater",format:"Lecture",seats:"Open",hours:2,tutor:"Ione Pell",room:"Lantern Library & East jetty",meeting:"Fridays",blurb:"Revise short observational prose for clear spoken delivery outdoors.",readings:["Jetty Sentences — workshop sheet","Weather Without a Moral — lecture note"],dossier:["Sessions begin indoors with line editing and conclude outdoors testing vocal clarity and directness.","Two weekly contact hours in Meltwater term."]},{code:"NGC-E-18",title:"Kelp Lines and Property",faculty:"ecology",term:"meltwater",format:"Colloquy",seats:"Closed",hours:2,tutor:"Nessa Brant",room:"Chart room",meeting:"Tuesdays",blurb:"How shifting biological boundaries interact with coastal land access and mapping.",readings:["Chart Room Plate 8","A Line Is a Decision — colloquy notes"],dossier:["Eight-seat chart room colloquy examining tide-line boundaries and overlapping shoreline claims.","Enrollment is full for Meltwater term."]},{code:"NGC-M-11",title:"A Map That Refuses a Border",faculty:"memory",term:"meltwater",format:"Field walk",seats:"Waitlist",hours:3,tutor:"Soren Hale",room:"Glassmere path",meeting:"Saturdays",blurb:"Field-verify Frost term pencil maps and mark discrepancies along shifting channels.",readings:["Frost Map, Uninked — seminar sheet","Refusal Marks — field legend"],dossier:["Three-hour field survey testing earlier winter maps against spring shoreline conditions.","Waitlisted for Meltwater term."]}],I=[{id:"notebook",kicker:"Firth Ecology",title:"On keeping a field notebook that argues back",author:"Calder Voss",dek:"Using facing observation and revision pages to catch premature conclusions in coastal fieldwork.",body:["Students keep two facing pages on every walk: raw counts on the left, tentative conclusions on the right. Comparing Tuesday against Thursday quickly exposes claims that outran the data.","A reliable field notebook is built on documented corrections rather than polished first impressions."]},{id:"minute",kicker:"Instrument Craft",title:"The clock that lost a minute to the tide",author:"Maren Quill",dek:"Why mechanical calibration starts with understanding who relies on an instrument.",body:["Before adjusting a lagging gear train, studio students log every schedule that depends on the instrument and note the exact drift.","Maintaining that repair log alongside the adjustment keeps technical craft transparent and verifiable."]},{id:"blank-column",kicker:"Civic Memory",title:"A blank column is not a silence",author:"Soren Hale",dek:"Distinguishing clerical omission from historical absence in coastal parish ledgers.",body:["An empty entry beside a boat-tax figure invites speculation, yet disciplined archival reading separates what a gap rules out from what it merely leaves unrecorded.","Students practice pairing each observation with the narrowest claim the document actually supports."]}],C=[{id:"day",label:"Day pupil",glassmarksPerTerm:4200,summary:"Full seminar access, library bay, field walks, and midday dining on teaching days.",includes:["Up to 4 seminars per term","Library bay & field walks","Midday dining on teaching days"]},{id:"residential",label:"Residential fellow",glassmarksPerTerm:9800,summary:"East-wing lodging, full board, loft bench hours, and full seminar access.",includes:["East-wing residential room","Full dining hall access","Extended instrument loft hours"]},{id:"visiting",label:"Visiting scholar",glassmarksPerTerm:1600,summary:"Single-seminar audit and chart room access for a single academic term.",includes:["1 seminar per term","Chart room & library access","Flexible single-term attendance"]}];function N(e){return S.find(t=>t.id===e)}function O(e){return y.find(t=>t.id===e)}function _(e){return p.find(t=>t.code===e)}function j(e){return C.find(t=>t.id===e)}function K(e,t){let s=!1;const o=d=>{const l=e.getBoundingClientRect();return d.clientX<l.left||d.clientX>l.right||d.clientY<l.top||d.clientY>l.bottom};let a=!1,n=!1;const i=d=>{const l=e;if(!(l instanceof HTMLElement))return!1;const m=d.target;if(m instanceof Node&&l.contains(m)&&m!==l)return!1;const f=l.getBoundingClientRect(),q=d.clientX<f.left||d.clientX>f.right||d.clientY<f.top||d.clientY>f.bottom;return m===l?q:q||m===e||m instanceof Node&&e.contains(m)&&!l.contains(m)},c=()=>{window.setTimeout(()=>{e.isConnected&&e.open&&e.close()},0)},h=d=>{s=o(d),a=!0,n=i(d)},u=d=>{s&&o(d)&&c()},g=d=>{if(d.detail===0){a=!1,n=!1;return}const l=i(d),m=a,f=a&&!n;a=!1,n=!1,!f&&(!l||m||c())};return(!e.hasAttribute("closedby")||e.getAttribute("closedby")==="any")&&(e.setAttribute("closedby","closerequest"),"closedBy"in e&&(e.closedBy="closerequest")),e.addEventListener("pointerdown",h),e.addEventListener("pointerup",u),e.addEventListener("click",g),()=>{e.removeEventListener("pointerdown",h),e.removeEventListener("pointerup",u),e.removeEventListener("click",g)}}function J(e,t,s){if(t<=0)return null;switch(s){case"ArrowRight":return(e+1)%t;case"ArrowLeft":return(e-1+t)%t;case"Home":return 0;case"End":return t-1;default:return null}}const v=4;function M(e){return e==="letters"||e==="ecology"||e==="craft"||e==="memory"}function E(e){return e==="bracken"||e==="frost"||e==="meltwater"}function Z(e){return e==="All"||e==="Lecture"||e==="Field walk"||e==="Studio"||e==="Colloquy"}function ee(e){return e==="All"||e==="Open"||e==="Waitlist"||e==="Closed"}function te(e){return e==="code-asc"||e==="hours-desc"||e==="title-asc"}function F(e){return e==="day"||e==="residential"||e==="visiting"}function se(){return{view:"year",termId:"bracken",featuredFaculty:"letters",folio:"spread",filters:{search:"",faculty:"All",term:"All",format:"All",seats:"All",sortBy:"code-asc"},slate:[],slateNotice:"",dialog:null,inquiry:{name:"",email:"",route:"day",note:"",status:"editing",reference:"",error:""},visitRoute:"day",visitTerms:1}}function ne(e){return e.search.trim().length>0||e.faculty!=="All"||e.term!=="All"||e.format!=="All"||e.seats!=="All"||e.sortBy!=="code-asc"}function re(e,t){const s=t.search.trim().toLowerCase(),a=[...e.filter(n=>!(t.faculty!=="All"&&n.faculty!==t.faculty||t.term!=="All"&&n.term!==t.term||t.format!=="All"&&n.format!==t.format||t.seats!=="All"&&n.seats!==t.seats||s.length>0&&![n.code,n.title,n.tutor,n.blurb,n.room,n.meeting].join(" ").toLowerCase().includes(s)))];return a.sort((n,i)=>{switch(t.sortBy){case"hours-desc":return i.hours-n.hours||n.code.localeCompare(i.code);case"title-asc":return n.title.localeCompare(i.title)||n.code.localeCompare(i.code);case"code-asc":default:return n.code.localeCompare(i.code)}}),a}function ae(e,t,s){if(e.includes(t))return{slate:e.filter(n=>n!==t),notice:`${t} left the slate.`};const o=s.find(n=>n.code===t);if(!o)return{slate:[...e],notice:"That seminar is not in this prospectus."};if(o.seats==="Closed")return{slate:[...e],notice:`${o.code} is closed to new enrollment.`};if(e.length>=v)return{slate:[...e],notice:`A tutorial slate holds ${v} seminars. Remove one first.`};const a=o.seats==="Waitlist"?" (Waitlisted)":"";return{slate:[...e,t],notice:`${o.code} added to slate.${a}`}}function ie(e,t){const s=e.flatMap(o=>{const a=t.find(n=>n.code===o);return a?[a]:[]});return{count:s.length,hours:s.reduce((o,a)=>o+a.hours,0),waitlisted:s.filter(o=>o.seats==="Waitlist").length,seminars:s}}function oe(e){const t=e.name.trim(),s=e.email.trim();return t.length<2?"Enter a name of at least 2 characters.":/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)?e.note.trim().length>600?"Keep the note under 600 characters.":null:"Enter a valid email address."}function le(e,t,s){const o=`${e.trim().toLowerCase()}|${t.trim().toLowerCase()}|${[...s].sort().join(",")}`;let a=2166136261;for(let i=0;i<o.length;i+=1)a^=o.charCodeAt(i),a=Math.imul(a,16777619);return`NGC-REQ-${(a>>>0).toString(36).toUpperCase().padStart(6,"0").slice(-6)}`}function A(e){const t=e.join(" ").trim().split(/\s+/).filter(Boolean).length;return Math.max(1,Math.round(t/220))}function ce(e,t){const s=C.find(a=>a.id===e)??C[0],o=Math.min(3,Math.max(1,Number.isFinite(t)?Math.trunc(t):1));return s?{routeId:s.id,label:s.label,terms:o,perTerm:s.glassmarksPerTerm,total:s.glassmarksPerTerm*o}:{routeId:e,label:"Day pupil",terms:o,perTerm:0,total:0}}function H(e){return`${e.toLocaleString("en-US")} glassmarks`}function de(e,t){const s=ce(e,t),o=s.terms===1?"term":"terms";return`Estimated total: ${H(s.total)} for ${s.terms} ${o} (${s.label}).`}function r(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}const ue={letters:`
    <path d="M14 58 V22 H40 V58" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <path d="M40 58 V22 H66 V58" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <path d="M18 30 H36 M18 36 H34 M44 30 H62 M44 36 H58" fill="none" stroke="currentColor" stroke-width="1.2"/>
    <path d="M40 22 V16" fill="none" stroke="currentColor" stroke-width="1.6"/>
  `,ecology:`
    <path d="M12 34 Q24 24 36 34 T60 34 T72 34" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <path d="M12 44 Q24 34 36 44 T60 44 T72 44" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <path d="M12 54 Q24 44 36 54 T60 54 T72 54" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <circle cx="58" cy="20" r="5" fill="currentColor"/>
  `,craft:`
    <rect x="18" y="18" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <path d="M40 40 V24" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <path d="M40 40 L52 46" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <circle cx="40" cy="40" r="2.4" fill="currentColor"/>
  `,memory:`
    <rect x="16" y="18" width="30" height="24" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <rect x="34" y="34" width="30" height="26" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <path d="M16 58 H64" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <path d="M22 28 H40 M22 34 H36" fill="none" stroke="currentColor" stroke-width="1.1"/>
  `};function R(e,t){return`<svg class="ng-crest" viewBox="0 0 80 80" role="img" aria-label="${r(t)}"><rect x="6" y="6" width="68" height="68" fill="none" stroke="currentColor" stroke-width="1.25"/>${ue[e]}</svg>`}function he(){return`<svg class="ng-seal" viewBox="0 0 64 64" role="img" aria-label="${r("Northglass Collegium seal")}"><circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="32" cy="32" r="22" fill="none" stroke="currentColor" stroke-width="0.7"/><path d="M10 42 Q21 34 32 42 T54 42" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M28 14 h8 v9 h-2.4 v7 h-3.2 v-7 H28 z" fill="currentColor"/></svg>`}const ge=""+new URL("glassmere-cloister-D5xs5U0_.webp",import.meta.url).href,P=""+new URL("lantern-bindery-Cqp3VEIT.webp",import.meta.url).href;function k(e,t){return e.map((s,o)=>`<p${t&&o===0?' class="ng-drop"':""}>${r(s)}</p>`).join("")}function W(e){var t;return((t=N(e))==null?void 0:t.shortName)??e}function L(e){var t;return((t=O(e))==null?void 0:t.name)??e}function V(e){return e==="Open"?"ng-seat ng-seat--open":e==="Waitlist"?"ng-seat ng-seat--wait":"ng-seat ng-seat--closed"}function w(e,t){return`<button type="button" class="ng-chip" data-action="${e}">Clear ${r(t)}</button>`}function me(e){const t=[],s=e.filters.search.trim();if(s.length>0&&t.push(w("clear-search",`search: ${s}`)),e.filters.faculty!=="All"&&t.push(w("clear-faculty",`faculty: ${W(e.filters.faculty)}`)),e.filters.term!=="All"&&t.push(w("clear-term",`term: ${L(e.filters.term)}`)),e.filters.format!=="All"&&t.push(w("clear-format",`format: ${e.filters.format}`)),e.filters.seats!=="All"&&t.push(w("clear-seats",`seats: ${e.filters.seats}`)),e.filters.sortBy!=="code-asc"){const o=B.find(a=>a.id===e.filters.sortBy);t.push(w("clear-sort",`sort: ${(o==null?void 0:o.label)??e.filters.sortBy}`))}return t.length===0?"":`<ul class="ng-chips" aria-label="Active index filters">${t.map(o=>`<li>${o}</li>`).join("")}</ul>`}function D(e,t){const s=Q.map(o=>{const a=e.view===o.id?' aria-current="page"':"";return`<a href="${o.href}"${a}>${r(o.label)}</a>`}).join("");return`<nav class="ng-nav" aria-label="${r(t)}">${s}</nav>`}function fe(e){var n;const t=e.folio==="narrow"?"true":"false",s=e.folio==="narrow"?"Spread view":"Narrow view",o=((n=e.dialog)==null?void 0:n.kind)==="slate"?"true":"false",a=e.slateNotice.length>0?`<p class="ng-notice" role="status">${r(e.slateNotice)}</p>`:"";return`
    <header class="ng-mast">
      <a class="ng-brand" href="#year">
        ${he()}
        <span>
          <span class="ng-kicker">Academic Prospectus</span>
          <span class="ng-brand-name">Northglass Collegium</span>
        </span>
      </a>
      <div class="ng-mast-actions">
        <button type="button" id="ng-folio" class="ng-btn" data-action="toggle-folio" aria-pressed="${t}">
          ${s}
        </button>
        <button type="button" id="ng-open-slate" class="ng-btn ng-btn--tide" data-action="open-slate" aria-haspopup="dialog" aria-expanded="${o}">
          Tutorial slate (${e.slate.length})
        </button>
      </div>
      <p class="ng-issue"><span>The Glassmere Review</span><span>Vol. XIV</span><span>Bracken term</span></p>
      ${D(e,"Prospectus")}
      ${a}
    </header>
  `}function pe(e){const t=O(e.termId)??y[0];if(!t)return"";const s=y.map(n=>{const i=n.id===t.id;return`<button type="button" class="ng-tab" role="tab" id="ng-tab-${n.id}" data-action="set-term" data-term="${n.id}" aria-selected="${i?"true":"false"}" aria-controls="ng-term-panel" tabindex="${i?"0":"-1"}">${r(n.name)}</button>`}).join(""),o=t.rhythm.map(n=>`<li><span>${r(n.when)}</span><span>${r(n.what)}</span></li>`).join(""),a=S.map(n=>`
      <li>
        <button type="button" class="ng-text-btn" data-action="open-faculty" data-faculty="${n.id}">
          ${r(n.name)}
        </button>
        <p>${r(n.charge)}</p>
      </li>`).join("");return`
    <section class="ng-hero" aria-labelledby="ng-hero-title">
      <p class="ng-watermark" aria-hidden="true">XIV</p>
      <div class="ng-hero-copy">
        <p class="ng-kicker">Volume XIV</p>
        <h1 id="ng-hero-title">The academic year</h1>
      </div>
      <div class="ng-hero-aside">
        <p class="ng-lede">Three terms, four faculties, and small-group tutorials across letters, ecology, craft, and history.</p>
        <div class="ng-hero-actions">
          <a class="ng-btn ng-btn--tide" href="#seminars">Build a tutorial slate</a>
          <button type="button" id="ng-open-letter" class="ng-btn" data-action="open-letter" aria-haspopup="dialog">Rector's letter</button>
        </div>
      </div>
    </section>

    <figure class="ng-spread-plate">
      <img
        src="${r(ge)}"
        alt="Stone-and-timber cloister courtyard and mullioned library windows overlooking coastal water."
        width="1280"
        height="714"
        fetchpriority="high"
        class="ng-spread-img"
      />
      <figcaption class="ng-spread-cap">
        <span class="ng-kicker">Fig. I</span>
        <span>Lantern Library &amp; Cloister</span>
      </figcaption>
    </figure>

    <dl class="ng-glance">
      <div>
        <dt>Faculties</dt>
        <dd>${S.length}</dd>
      </div>
      <div>
        <dt>Seminars</dt>
        <dd>${p.length}</dd>
      </div>
      <div>
        <dt>Open seats</dt>
        <dd>${p.filter(n=>n.seats==="Open").length}</dd>
      </div>
      <div>
        <dt>Terms</dt>
        <dd>${y.length}</dd>
      </div>
    </dl>
    <nav class="ng-doors" aria-label="Prospectus sections">
      <a class="ng-door" href="#faculties">
        <span class="ng-kicker">Faculties</span>
        <strong>Four disciplines</strong>
        <span>Explore faculty overview and seminars.</span>
      </a>
      <a class="ng-door" href="#seminars">
        <span class="ng-kicker">Seminars</span>
        <strong>Course index</strong>
        <span>Filter 8 seminars; build a ${v}-course slate.</span>
      </a>
      <a class="ng-door" href="#visit">
        <span class="ng-kicker">Visit</span>
        <strong>Attendance routes</strong>
        <span>Compare day, residential, and visiting terms.</span>
      </a>
    </nav>
    <form id="ng-finder" class="ng-finder" action="#seminars">
      <label for="ng-finder-q">Search seminars</label>
      <div class="ng-finder-row">
        <input id="ng-finder-q" type="search" name="q" autocomplete="off" />
        <button type="submit" class="ng-btn ng-btn--tide">Search</button>
      </div>
    </form>

    <section class="ng-section" aria-labelledby="ng-chapters-title">
      <div class="ng-section-head">
        <h2 id="ng-chapters-title">Three terms</h2>
        <p>Select a term to view dates and weekly rhythm.</p>
      </div>
      <div class="ng-tabs" role="tablist" aria-label="Academic terms">${s}</div>
      <div class="ng-chapter" role="tabpanel" id="ng-term-panel" aria-labelledby="ng-tab-${t.id}">
        <div>
          <p class="ng-kicker">${r(t.kicker)}</p>
          <p class="ng-meta">${r(t.dates)}</p>
          <h3>${r(t.name)}</h3>
          ${k(t.paragraphs,!0)}
          <button type="button" class="ng-btn" data-action="filter-term" data-term="${t.id}">
            View ${r(t.name)} seminars
          </button>
        </div>
        <div>
          <h3 class="ng-side-title">Weekly rhythm</h3>
          <ol class="ng-rhythm">${o}</ol>
          <figure class="ng-folio-plate">
            <img
              src="${r(P)}"
              alt="Wooden bindery and study desk beside a rain-misted window with stitched linen notebooks and brass dividers."
              width="960"
              height="717"
              loading="lazy"
              decoding="async"
              class="ng-folio-img"
            />
            <figcaption class="ng-folio-cap">
              <span class="ng-kicker">Fig. II</span>
              <span>Bindery &amp; Field Desk</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="ng-section" aria-labelledby="ng-charges-title">
      <div class="ng-section-head">
        <h2 id="ng-charges-title">Four faculties</h2>
        <p>Select a faculty to view details and courses.</p>
      </div>
      <ul class="ng-charges">${a}</ul>
    </section>
  `}function ye(e){const t=N(e.featuredFaculty)??S[0];if(!t)return"";const s=p.filter(a=>a.faculty===t.id).length,o=S.filter(a=>a.id!==t.id).map(a=>`
        <li>
          <button type="button" class="ng-rail-btn" data-action="open-faculty" data-faculty="${a.id}">
            ${R(a.id,`${a.name} crest`)}
            <span>
              <span class="ng-kicker">${r(a.shortName)}</span>
              <span class="ng-rail-title">${r(a.charge)}</span>
            </span>
          </button>
        </li>`).join("");return`
    <header class="ng-page-head">
      <p class="ng-kicker">Faculties</p>
      <h1>Four faculties</h1>
      <p class="ng-lede">Select a faculty to inspect its focus and linked seminars.</p>
    </header>
    <div class="ng-faculty-stage">
      <article class="ng-feature">
        ${R(t.id,`${t.name} crest`)}
        <p class="ng-kicker">${r(t.name)}</p>
        <h2>${r(t.charge)}</h2>
        <p class="ng-by">Dean ${r(t.dean)}</p>
        <p class="ng-meta">${s} ${s===1?"seminar":"seminars"} in this faculty.</p>
        ${k(t.paragraphs,!1)}
        <button type="button" class="ng-btn ng-btn--foam" data-action="filter-faculty" data-faculty="${t.id}">
          View faculty seminars
        </button>
      </article>
      <aside aria-label="Other faculties">
        <h2 class="ng-side-title">Other faculties</h2>
        <ul class="ng-rail">${o}</ul>
      </aside>
    </div>
    <p class="ng-next"><a href="#seminars">Continue to seminar index</a></p>
  `}function be(e){const t=re(p,e.filters),s=[`<option value="All"${e.filters.faculty==="All"?" selected":""}>All faculties</option>`,...S.map(u=>{const g=e.filters.faculty===u.id?" selected":"";return`<option value="${u.id}"${g}>${r(u.name)}</option>`})].join(""),o=[`<option value="All"${e.filters.term==="All"?" selected":""}>All terms</option>`,...y.map(u=>{const g=e.filters.term===u.id?" selected":"";return`<option value="${u.id}"${g}>${r(u.name)}</option>`})].join(""),a=X.map(u=>{const g=e.filters.seats===u?" selected":"";return`<option value="${u}"${g}>${u==="All"?"All seat states":u}</option>`}).join(""),n=B.map(u=>{const g=e.filters.sortBy===u.id?" selected":"";return`<option value="${u.id}"${g}>${r(u.label)}</option>`}).join(""),i=z.map(u=>{const g=e.filters.format===u?"true":"false";return`<button type="button" class="ng-format" data-action="set-format" data-format="${r(u)}" aria-pressed="${g}">${r(u)}</button>`}).join(""),c=t.length===0?'<div class="ng-empty"><p>No seminars match those filters.</p><button type="button" class="ng-btn" data-action="reset-filters">Clear filters</button></div>':t.map(u=>{const g=e.slate.includes(u.code),d=u.seats==="Closed"?'<button type="button" class="ng-btn" disabled>Closed</button>':`<button type="button" class="ng-btn${g?" ng-btn--tide":""}" data-action="toggle-slate" data-code="${r(u.code)}">${g?"Remove from slate":"Add to slate"}</button>`;return`
              <article class="ng-seminar">
                <p class="ng-seminar-code">${r(u.code)}<span>${r(W(u.faculty))}</span></p>
                <div class="ng-seminar-copy">
                  <h2>${r(u.title)}</h2>
                  <p class="ng-meta">${r(u.tutor)}, ${r(u.room)}</p>
                  <p>${r(u.blurb)}</p>
                </div>
                <div class="ng-seminar-side">
                  <ul class="ng-seminar-facts">
                    <li>${r(u.format)}</li>
                    <li>${r(L(u.term))}</li>
                    <li>${u.hours} contact hours</li>
                  </ul>
                  <p class="${V(u.seats)}">${r(u.seats)}</p>
                  <button type="button" class="ng-btn" id="ng-dossier-${r(u.code)}" data-action="open-dossier" data-code="${r(u.code)}" aria-haspopup="dialog">Syllabus</button>
                  ${d}
                </div>
              </article>`}).join(""),h=ne(e.filters)?'<button type="button" class="ng-btn" data-action="reset-filters">Clear filters</button>':"";return`
    <header class="ng-page-head">
      <p class="ng-kicker">${p.length} seminars</p>
      <h1>Seminar index</h1>
      <p class="ng-lede">Filter courses and add up to ${v} open or waitlisted seminars to your tutorial slate.</p>
    </header>
    <form id="ng-filters" class="ng-filters" role="search" action="#">
      <div class="ng-field ng-field--search">
        <label for="ng-search">Search seminars</label>
        <input id="ng-search" type="search" name="search" value="${r(e.filters.search)}" data-filter="search" />
      </div>
      <div class="ng-field">
        <label for="ng-faculty">Faculty</label>
        <select id="ng-faculty" data-filter="faculty">${s}</select>
      </div>
      <div class="ng-field">
        <label for="ng-term">Term</label>
        <select id="ng-term" data-filter="term">${o}</select>
      </div>
      <div class="ng-field">
        <label for="ng-seats">Seat state</label>
        <select id="ng-seats" data-filter="seats">${a}</select>
      </div>
      <div class="ng-field">
        <label for="ng-sort">Sort</label>
        <select id="ng-sort" data-filter="sort">${n}</select>
      </div>
      ${h}
    </form>
    ${me(e)}
    <div class="ng-format-row">
      <div role="group" aria-label="Filter by format">${i}</div>
      <p class="ng-count" aria-live="polite">Showing ${t.length} of ${p.length} seminars</p>
    </div>
    <div class="ng-seminar-list">${c}</div>
    <p class="ng-next"><a href="#review">Continue to the review</a></p>
  `}function ve(){const[e,...t]=I;if(!e)return"";const s=A(e.body),o=t.map(a=>{const n=A(a.body);return`
        <article class="ng-essay-card">
          <p class="ng-kicker">${r(a.kicker)}, ${n} min</p>
          <h2>${r(a.title)}</h2>
          <p>${r(a.dek)}</p>
          <p class="ng-by">${r(a.author)}</p>
          <button type="button" class="ng-btn" id="ng-essay-${r(a.id)}" data-action="open-essay" data-essay="${r(a.id)}" aria-haspopup="dialog">Read essay</button>
        </article>`}).join("");return`
    <header class="ng-page-head">
      <p class="ng-kicker">Journal</p>
      <h1>The Glassmere Review</h1>
      <p class="ng-lede">Three essays from collegium tutors on fieldwork, craft, and archival reading.</p>
    </header>
    <div class="ng-review-grid">
      <article class="ng-essay-lead">
        <figure class="ng-folio-plate">
          <img
            src="${r(P)}"
            alt="Wooden bindery and study desk beside a misty window."
            width="960"
            height="717"
            loading="lazy"
            decoding="async"
            class="ng-folio-img"
          />
          <figcaption class="ng-folio-cap">
            <span class="ng-kicker">Review Plate</span>
            <span>Lantern Bay study desk</span>
          </figcaption>
        </figure>
        <p class="ng-kicker">${r(e.kicker)}, ${s} min read</p>
        <h2>${r(e.title)}</h2>
        <p class="ng-dek">${r(e.dek)}</p>
        <p class="ng-by">${r(e.author)}</p>
        ${k(e.body.slice(0,1),!0)}
        <button type="button" class="ng-btn ng-btn--tide" id="ng-essay-${r(e.id)}" data-action="open-essay" data-essay="${r(e.id)}" aria-haspopup="dialog">Continue reading</button>
      </article>
      <div class="ng-essay-stack">${o}</div>
    </div>
    <nav class="ng-doors" aria-label="Also in this issue">
      <a class="ng-door" href="#year">
        <span class="ng-kicker">The year</span>
        <strong>Academic calendar</strong>
        <span>Bracken, Frost, and Meltwater dates.</span>
      </a>
      <a class="ng-door" href="#visit">
        <span class="ng-kicker">Visit</span>
        <strong>Attendance routes</strong>
        <span>Compare term options and contributions.</span>
      </a>
    </nav>
    <p class="ng-quiet"><button type="button" class="ng-text-btn" data-action="open-letter">Read the Rector's letter</button></p>
  `}function we(e){const t=e.inquiry.status==="sent",s=e.slate.length>0,o=t?["done","done","done","now"]:s?["done","done","now","later"]:["now","later","later","later"];return`<ol class="ng-steps">${["Review term dates and schedules.",`Select up to ${v} seminars for your slate.`,"Choose a day, residential, or visiting route.","Generate a local inquiry reference in the Porter's Window."].map((n,i)=>{const c=o[i]??"later";return`<li${c==="now"?' aria-current="step"':""}><span class="ng-step-flag">${c==="now"?"Now":c==="done"?"Done":"Later"}</span>${r(n)}</li>`}).join("")}</ol>`}function $e(e){const t=j(e.visitRoute)??C[0],s=C.map(n=>{const i=n.id===e.visitRoute?" checked":"",c=n.includes.map(h=>`<li>${r(h)}</li>`).join("");return`
      <label class="ng-route${n.id===e.visitRoute?" is-selected":""}">
        <input type="radio" name="visit-route" value="${n.id}"${i} />
        <span class="ng-kicker">${r(n.label)}</span>
        <span class="ng-route-figure">${r(H(n.glassmarksPerTerm))}</span>
        <span class="ng-meta">per term</span>
        <p>${r(n.summary)}</p>
        <ul>${c}</ul>
      </label>`}).join(""),o=[1,2,3].map(n=>{const i=e.visitTerms===n?"true":"false",c=n===1?"1 term":`${n} terms`;return`<button type="button" class="ng-format" data-action="visit-terms" data-terms="${n}" aria-pressed="${i}">${c}</button>`}).join(""),a=t?t.includes.map(n=>`<li>${r(n)}</li>`).join(""):"";return`
    <header class="ng-page-head">
      <p class="ng-kicker">Attendance</p>
      <h1>Attendance &amp; routes</h1>
      <p class="ng-lede">Compare day, residential, and visiting study routes across one to three terms.</p>
    </header>
    ${we(e)}
    <div class="ng-routes">${s}</div>
    <section class="ng-contribution" aria-labelledby="ng-contribution-title">
      <div>
        <h2 id="ng-contribution-title">Estimated contribution</h2>
        <p>Select a route and term count.</p>
        <div class="ng-format-row">
          <div role="group" aria-label="Number of terms">${o}</div>
        </div>
        <p class="ng-statement" aria-live="polite">${r(de(e.visitRoute,e.visitTerms))}</p>
      </div>
      <div>
        <h3 class="ng-side-title">${r((t==null?void 0:t.label)??"Route")} includes</h3>
        <ul class="ng-includes">${a}</ul>
        <button type="button" id="ng-open-slate-visit" class="ng-btn ng-btn--tide" data-action="open-slate">Open Porter's Window</button>
      </div>
    </section>
  `}function ke(e){switch(e.view){case"faculties":return ye(e);case"seminars":return be(e);case"review":return ve();case"visit":return $e(e);case"year":default:return pe(e)}}function $(e,t){return`
    <div class="ng-dialog-head">
      <div>
        <p class="ng-kicker">${r(t)}</p>
        <h2 id="ng-dialog-title">${r(e)}</h2>
      </div>
      <button type="button" class="ng-btn" data-action="close-dialog">Close</button>
    </div>
  `}function Se(e){var i;if(!e.dialog)return"";if(e.dialog.kind==="letter"){const c=A(T.paragraphs);return`
      <dialog id="ng-dialog" class="ng-dialog" closedby="closerequest" aria-labelledby="ng-dialog-title">
        ${$(T.title,`Rector's letter · ${c} min`)}
        <div class="ng-dialog-body">
          <p class="ng-by">${r(T.author)}</p>
          ${k(T.paragraphs,!0)}
        </div>
      </dialog>`}if(e.dialog.kind==="essay"){const c=e.dialog.id,h=I.find(g=>g.id===c);if(!h)return`
        <dialog id="ng-dialog" class="ng-dialog" closedby="closerequest" aria-labelledby="ng-dialog-title">
          ${$("Essay missing","Review")}
          <div class="ng-dialog-body"><p>That essay is not in this issue.</p></div>
        </dialog>`;const u=A(h.body);return`
      <dialog id="ng-dialog" class="ng-dialog ng-dialog--essay" closedby="closerequest" aria-labelledby="ng-dialog-title">
        ${$(h.title,`${h.kicker} · ${u} min`)}
        <div class="ng-dialog-body">
          <p class="ng-dek">${r(h.dek)}</p>
          <p class="ng-by">${r(h.author)}</p>
          ${k(h.body,!0)}
        </div>
      </dialog>`}if(e.dialog.kind==="dossier"){const c=_(e.dialog.code);if(!c)return`
        <dialog id="ng-dialog" class="ng-dialog" closedby="closerequest" aria-labelledby="ng-dialog-title">
          ${$("Seminar missing","Index")}
          <div class="ng-dialog-body"><p>That code is not in the prospectus.</p></div>
        </dialog>`;const h=c.readings.map(d=>`<li>${r(d)}</li>`).join(""),u=e.slate.includes(c.code),g=c.seats==="Closed"?'<button type="button" class="ng-btn" disabled>Closed</button>':`<button type="button" class="ng-btn ng-btn--tide" data-action="toggle-slate" data-code="${r(c.code)}">${u?"Remove from slate":"Add to slate"}</button>`;return`
      <dialog id="ng-dialog" class="ng-dialog" closedby="closerequest" aria-labelledby="ng-dialog-title">
        ${$(c.title,`${c.code} · ${L(c.term)}`)}
        <div class="ng-dialog-body">
          <p class="ng-meta">${r(c.tutor)}, ${r(c.room)}, ${r(c.meeting)}</p>
          <p class="${V(c.seats)}">${r(c.seats)}, ${c.hours} contact hours</p>
          ${k(c.dossier,!1)}
          <h3 class="ng-side-title">Required readings</h3>
          <ul class="ng-readings">${h}</ul>
          ${g}
        </div>
      </dialog>`}const t=ie(e.slate,p),s=t.seminars.length===0?`<p>Your tutorial slate is empty. Add up to ${v} seminars from the index, or submit a general inquiry below.</p>`:`<ul class="ng-slate-list">${t.seminars.map(c=>`
              <li>
                <div>
                  <strong>${r(c.code)} — ${r(c.title)}</strong>
                  <p class="ng-meta">${r(c.tutor)}, ${r(L(c.term))}, ${r(c.seats)}, ${c.hours}h</p>
                </div>
                <button type="button" class="ng-btn" data-action="toggle-slate" data-code="${r(c.code)}">Remove</button>
              </li>`).join("")}</ul>`,o=t.count===0?"No seminars selected.":`${t.hours} weekly contact hours across ${t.count} ${t.count===1?"seminar":"seminars"}.`,a=t.waitlisted>0?` (${t.waitlisted} waitlisted)`:"",n=e.inquiry.status==="sent"?`
        <div class="ng-sent">
          <p class="ng-kicker">Local reference</p>
          <p class="ng-reference">${r(e.inquiry.reference)}</p>
          <p>Preview recorded locally for ${r(e.inquiry.name.trim())} (${r(((i=j(e.inquiry.route))==null?void 0:i.label)??"Day pupil")}, ${t.count} ${t.count===1?"seminar":"seminars"}). Nothing was submitted or billed.</p>
          <button type="button" class="ng-btn" data-action="reset-inquiry">New inquiry</button>
        </div>`:`
        <form id="ng-inquiry" class="ng-inquiry" action="#" novalidate>
          <p class="ng-meta">Local preview only — generates a reference in your browser without enrolling or billing.</p>
          <div class="ng-field">
            <label for="ng-inquiry-name">Name</label>
            <input id="ng-inquiry-name" name="name" type="text" autocomplete="name" value="${r(e.inquiry.name)}" />
          </div>
          <div class="ng-field">
            <label for="ng-inquiry-email">Email</label>
            <input id="ng-inquiry-email" name="email" type="email" autocomplete="email" value="${r(e.inquiry.email)}" />
          </div>
          <div class="ng-field">
            <label for="ng-inquiry-route">Attendance route</label>
            <select id="ng-inquiry-route" name="route">
              ${C.map(c=>{const h=e.inquiry.route===c.id?" selected":"";return`<option value="${c.id}"${h}>${r(c.label)}</option>`}).join("")}
            </select>
          </div>
          <div class="ng-field">
            <label for="ng-inquiry-note">Note</label>
            <textarea id="ng-inquiry-note" name="note" rows="4">${r(e.inquiry.note)}</textarea>
          </div>
          ${e.inquiry.error?`<p class="ng-form-error" role="alert">${r(e.inquiry.error)}</p>`:""}
          <button type="submit" class="ng-btn ng-btn--tide">Generate reference</button>
        </form>`;return`
    <dialog id="ng-dialog" class="ng-dialog ng-dialog--slate" closedby="closerequest" aria-labelledby="ng-dialog-title">
      ${$("Porter's Window",`Tutorial slate · ${e.slate.length} of ${v}`)}
      <div class="ng-dialog-body">
        <p class="ng-statement">${r(o+a)}</p>
        ${s}
        ${n}
      </div>
    </dialog>`}function Ce(e){return`
    <footer class="ng-footer">
      ${D(e,"Footer")}
      <p>Sample academic prospectus, seminar index, and contribution estimator for demonstration only; nothing on this page enrolls students or collects payment.</p>
    </footer>
  `}function qe(e){return`
    <div class="ng-stripe" aria-hidden="true"></div>
    <div class="ng-shell">
      ${fe(e)}
      <main id="content" tabindex="-1" data-view="${e.view}">
        <div id="${e.view}">
          ${ke(e)}
        </div>
      </main>
      ${Ce(e)}
    </div>
    ${Se(e)}
  `}const Te={year:"The Year",faculties:"Faculties",seminars:"Seminars",review:"The Glassmere Review",visit:"Visit"};function x(e){const t=e.replace(/^#/,"");return t==="year"||t==="faculties"||t==="seminars"||t==="review"||t==="visit"?t:"year"}class Ae{constructor(t){b(this,"root");b(this,"state",se());b(this,"forceScrollTop",!1);b(this,"focusSelector",null);b(this,"opener",null);b(this,"renderGeneration",0);this.root=t,this.state.view=x(location.hash),this.root.addEventListener("click",s=>{this.onClick(s)}),window.addEventListener("hashchange",()=>{const s=x(location.hash);s!==this.state.view&&(this.state.view=s,this.forceScrollTop=!0,this.render())}),this.render()}goTo(t){this.forceScrollTop=!0;const s=`#${t}`;if(location.hash!==s){location.hash=s;return}this.state.view=t,this.render()}render(){var n,i;this.renderGeneration+=1;const t=this.renderGeneration,s=window.scrollY;document.documentElement.dataset.folio=this.state.folio,document.title=`Northglass Collegium — ${Te[this.state.view]}`,this.root.innerHTML=qe(this.state),this.bind(),this.forceScrollTop?(window.scrollTo(0,0),(n=document.getElementById("content"))==null||n.focus({preventScroll:!0})):window.scrollTo(0,s);const o=this.root.querySelector("#ng-dialog");o instanceof HTMLDialogElement&&(K(o),o.addEventListener("close",()=>{var c,h;t===this.renderGeneration&&(this.state.dialog=null,(c=this.root.querySelector("#ng-open-slate"))==null||c.setAttribute("aria-expanded","false"),this.opener&&((h=document.getElementById(this.opener))==null||h.focus(),this.opener=null))}),o.open||o.showModal()),this.focusSelector&&((i=this.root.querySelector(this.focusSelector))==null||i.focus());const a=document.getElementById("ng-status");a&&(a.textContent=this.state.slateNotice),this.forceScrollTop=!1,this.focusSelector=null}rememberOpener(t){t.id&&(this.opener=t.id)}bind(){var t,s,o,a,n,i,c,h,u,g;(t=this.root.querySelector("#ng-filters"))==null||t.addEventListener("submit",d=>{d.preventDefault()}),(s=this.root.querySelector("#ng-finder"))==null||s.addEventListener("submit",d=>{d.preventDefault();const l=this.root.querySelector("#ng-finder-q");this.state.filters={search:(l==null?void 0:l.value)??"",faculty:"All",term:"All",format:"All",seats:"All",sortBy:"code-asc"},this.goTo("seminars")}),(o=this.root.querySelector("#ng-search"))==null||o.addEventListener("input",d=>{const l=d.currentTarget;if(!(l instanceof HTMLInputElement))return;const m=l.selectionStart??l.value.length;this.state.filters.search=l.value,this.render();const f=this.root.querySelector("#ng-search");f&&(f.focus(),f.setSelectionRange(m,m))}),(a=this.root.querySelector("#ng-faculty"))==null||a.addEventListener("change",d=>{const l=d.currentTarget.value;(l==="All"||M(l))&&(this.state.filters.faculty=l),this.focusSelector="#ng-faculty",this.render()}),(n=this.root.querySelector("#ng-term"))==null||n.addEventListener("change",d=>{const l=d.currentTarget.value;(l==="All"||E(l))&&(this.state.filters.term=l),this.focusSelector="#ng-term",this.render()}),(i=this.root.querySelector("#ng-seats"))==null||i.addEventListener("change",d=>{const l=d.currentTarget.value;ee(l)&&(this.state.filters.seats=l),this.focusSelector="#ng-seats",this.render()}),(c=this.root.querySelector("#ng-sort"))==null||c.addEventListener("change",d=>{const l=d.currentTarget.value;te(l)&&(this.state.filters.sortBy=l),this.focusSelector="#ng-sort",this.render()}),(h=this.root.querySelector(".ng-tabs"))==null||h.addEventListener("keydown",d=>{if(!(d instanceof KeyboardEvent))return;const l=y.findIndex(q=>q.id===this.state.termId),m=J(l,y.length,d.key);if(m===null)return;const f=y[m];f&&(d.preventDefault(),this.state.termId=f.id,this.focusSelector=`#ng-tab-${f.id}`,this.render())}),(u=this.root.querySelector("#ng-inquiry"))==null||u.addEventListener("input",d=>{const l=d.target;(l instanceof HTMLInputElement||l instanceof HTMLTextAreaElement||l instanceof HTMLSelectElement)&&(l.name==="name"&&(this.state.inquiry.name=l.value),l.name==="email"&&(this.state.inquiry.email=l.value),l.name==="note"&&(this.state.inquiry.note=l.value),l.name==="route"&&F(l.value)&&(this.state.inquiry.route=l.value))}),(g=this.root.querySelector("#ng-inquiry"))==null||g.addEventListener("submit",d=>{d.preventDefault();const l=oe(this.state.inquiry);if(this.state.dialog={kind:"slate"},l){this.state.inquiry.status="editing",this.state.inquiry.error=l,this.state.inquiry.reference="",this.focusSelector="#ng-inquiry-name",this.render();return}this.state.inquiry.error="",this.state.inquiry.status="sent",this.state.inquiry.reference=le(this.state.inquiry.name,this.state.inquiry.email,this.state.slate),this.render()}),this.root.querySelectorAll('input[name="visit-route"]').forEach(d=>{d.addEventListener("change",()=>{!d.checked||!F(d.value)||(this.state.visitRoute=d.value,this.focusSelector=`input[name="visit-route"][value="${d.value}"]`,this.render())})})}onClick(t){var a,n;const s=(a=t.target)==null?void 0:a.closest("button");if(!(s instanceof HTMLButtonElement)||s.disabled)return;const o=s.dataset.action;if(o)switch(o){case"toggle-folio":this.state.folio=this.state.folio==="spread"?"narrow":"spread",this.focusSelector="#ng-folio",this.render();break;case"open-letter":this.rememberOpener(s),this.state.dialog={kind:"letter"},this.render();break;case"open-slate":this.rememberOpener(s),this.state.dialog={kind:"slate"},this.render();break;case"open-dossier":{const i=s.dataset.code;if(!i)return;this.rememberOpener(s),this.state.dialog={kind:"dossier",code:i},this.render();break}case"open-essay":{const i=s.dataset.essay;if(!i)return;this.rememberOpener(s),this.state.dialog={kind:"essay",id:i},this.render();break}case"close-dialog":(n=this.root.querySelector("#ng-dialog"))==null||n.close();break;case"toggle-slate":{const i=s.dataset.code;if(!i)return;const c=ae(this.state.slate,i,p);this.state.slate=c.slate,this.state.slateNotice=c.notice,this.render();break}case"set-term":{const i=s.dataset.term;if(!i||!E(i))return;this.state.termId=i,this.focusSelector=`#ng-tab-${i}`,this.render();break}case"set-format":{const i=s.dataset.format;if(!i||!Z(i))return;this.state.filters.format=i,this.focusSelector=`[data-format="${CSS.escape(i)}"]`,this.render();break}case"filter-term":{const i=s.dataset.term;if(!i||!E(i))return;this.state.filters.term=i,this.goTo("seminars");break}case"open-faculty":{const i=s.dataset.faculty;if(!i||!M(i))return;if(this.state.featuredFaculty=i,this.state.view==="faculties"){this.render();return}this.goTo("faculties");break}case"filter-faculty":{const i=s.dataset.faculty;if(!i||!M(i))return;this.state.filters.faculty=i,this.goTo("seminars");break}case"visit-terms":{const i=Number(s.dataset.terms);if(!Number.isInteger(i))return;this.state.visitTerms=i,this.focusSelector=`[data-terms="${i}"]`,this.render();break}case"clear-search":this.state.filters.search="",this.focusSelector="#ng-search",this.render();break;case"clear-faculty":this.state.filters.faculty="All",this.focusSelector="#ng-faculty",this.render();break;case"clear-term":this.state.filters.term="All",this.focusSelector="#ng-term",this.render();break;case"clear-format":this.state.filters.format="All",this.focusSelector='[data-format="All"]',this.render();break;case"clear-seats":this.state.filters.seats="All",this.focusSelector="#ng-seats",this.render();break;case"clear-sort":this.state.filters.sortBy="code-asc",this.focusSelector="#ng-sort",this.render();break;case"reset-filters":this.state.filters={search:"",faculty:"All",term:"All",format:"All",seats:"All",sortBy:"code-asc"},this.focusSelector="#ng-search",this.render();break;case"reset-inquiry":this.state.inquiry.status="editing",this.state.inquiry.error="",this.state.inquiry.reference="",this.state.inquiry.note="",this.state.dialog={kind:"slate"},this.focusSelector="#ng-inquiry-name",this.render();break}}}const G=document.querySelector("#app");if(!(G instanceof HTMLElement))throw new Error("Northglass Collegium mount node #app is missing.");new Ae(G);
