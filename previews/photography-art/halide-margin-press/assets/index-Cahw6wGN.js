(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const d of s)if(d.type==="childList")for(const h of d.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&o(h)}).observe(document,{childList:!0,subtree:!0});function n(s){const d={};return s.integrity&&(d.integrity=s.integrity),s.referrerPolicy&&(d.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?d.credentials="include":s.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function o(s){if(s.ep)return;s.ep=!0;const d=n(s);fetch(s.href,d)}})();const U=[{id:"all",label:"All rooms",note:"All four rooms."},{id:"safelight-hall",label:"Safelight Hall",note:"Night studies under safelight."},{id:"margin-gallery",label:"Margin Gallery",note:"Stairwell and west colonnade."},{id:"chloride-annex",label:"Chloride Annex",note:"Darkroom trays and silver chloride."},{id:"contact-library",label:"Contact Library",note:"Contact strips and cover plate."}],W=[{id:"all",label:"All series",note:"Monograph 07 and earlier archive series."},{id:"night-proofs",label:"Night Proofs",note:"Monograph 07 release plates."},{id:"quay-studies",label:"Quay Studies",note:"Earlier archive series."},{id:"tray-notes",label:"Tray Notes",note:"Process and chemistry studies."}],Q=[{id:"baryta",label:"Baryta gloss",detail:"310 gsm, cool silver. House default for Night Proofs.",adderCents:0},{id:"fiber",label:"Warm fiber",detail:"250 gsm with a slight tooth and warm base.",adderCents:24e3},{id:"platinum",label:"Platinum-toned cotton",detail:"Longer toning bath on matte cotton rag.",adderCents:68e3}],G=[{id:"sleeve",label:"Museum sleeve",detail:"Unframed, hinged corners, ships flat.",adderCents:0},{id:"maple",label:"Float maple",detail:"8 mm pale maple and acrylic.",adderCents:38e3},{id:"oak",label:"Charcoal oak",detail:"Stained oak and museum glass.",adderCents:54e3}],X=[{id:"contact",label:"Contact Folio",kicker:"Reading set",summary:"Twelve loose contacts and softcover notes.",specs:["24-page gatefold","Softcover plate notes","Unframed"],fixedCents:8600},{id:"hinged",label:"Hinged Monograph",kicker:"The book",summary:"96-page casebound book with one tipped-in plate.",specs:["Cloth spine, foil stamp","One tipped-in plate","Unframed"],fixedCents:24e3},{id:"wall",label:"Archival Wall Edition",kicker:"Launch release",summary:"Monograph plus one configured print from the edition.",specs:["96-page book included","Paper and frame selector","Numbered edition"],fixedCents:null}],$e=24e3,Y=[{id:"quay-window",title:"Quay Window, 4:12 a.m.",room:"safelight-hall",series:"night-proofs",negative:"NP-07-01",fixtureDate:"March 2026",exposure:"8 seconds at f/8, tripod, no flash",chemistry:"Neutral silver gelatin, selenium tone 1:20",size:"16 × 20 in",edition:12,held:3,baseCents:164e3,composition:"window",seed:11},{id:"service-orchard",title:"Wires over the service orchard",room:"safelight-hall",series:"night-proofs",negative:"NP-07-02",fixtureDate:"March 2026",exposure:"1/15 at f/2, handheld, sodium lamps",chemistry:"Warmtone silver, light selenium",size:"16 × 20 in",edition:12,held:5,baseCents:158e3,composition:"wires",seed:23},{id:"dye-stair",title:"Stair at the dye works",room:"margin-gallery",series:"night-proofs",negative:"NP-07-03",fixtureDate:"February 2026",exposure:"20 seconds at f/11, available dark",chemistry:"Fiber silver, split selenium",size:"20 × 24 in",edition:12,held:2,baseCents:172e3,composition:"stairs",seed:37},{id:"west-colonnade",title:"Colonnade, west range",room:"margin-gallery",series:"quay-studies",negative:"QS-04-11",fixtureDate:"2024 archive",exposure:"4 seconds at f/16, overcast",chemistry:"Contact palladium on cotton",size:"11 × 14 in",edition:12,held:6,baseCents:148e3,composition:"colonnade",seed:41},{id:"stop-bath",title:"Stop bath, tray three",room:"chloride-annex",series:"tray-notes",negative:"TN-02-03",fixtureDate:"January 2026",exposure:"Studio copy of a tray, 1/30 at f/4",chemistry:"Direct positive on glossy fiber",size:"11 × 14 in",edition:8,held:1,baseCents:136e3,composition:"trays",seed:53},{id:"chloride-bloom",title:"Chloride bloom",room:"chloride-annex",series:"night-proofs",negative:"NP-07-06",fixtureDate:"March 2026",exposure:"Paper negative, 45 seconds, safelight leak",chemistry:"Silver chloride, gold-chloride finish",size:"20 × 24 in",edition:12,held:11,baseCents:188e3,composition:"bloom",seed:67},{id:"contact-strip",title:"Contact strip 19–24",room:"contact-library",series:"night-proofs",negative:"NP-07-07",fixtureDate:"March 2026",exposure:"Contact printed under glass, 12 seconds",chemistry:"Glossy silver, untoned",size:"16 × 20 in",edition:12,held:4,baseCents:142e3,composition:"contacts",seed:71},{id:"cover-plate",title:"Night Proofs cover plate",room:"contact-library",series:"quay-studies",negative:"QS-04-01",fixtureDate:"2024 archive",exposure:"Copy stand, even lamps, f/16",chemistry:"Pigment on baryta, matte black",size:"20 × 24 in",edition:12,held:12,baseCents:21e4,composition:"cover",seed:83}];function ue(e){return U.find(t=>t.id===e)??U[0]}function pe(e){return W.find(t=>t.id===e)??W[0]}function O(e){return Y.find(t=>t.id===e)}function Z(e){return Q.find(t=>t.id===e)??Q[0]}function ee(e){return G.find(t=>t.id===e)??G[0]}function te(e){return X.find(t=>t.id===e)??X[2]}function de(e){var t;return((t=U.find(n=>n.id===e))==null?void 0:t.label)??e}function J(e){var t;return((t=W.find(n=>n.id===e))==null?void 0:t.label)??e}function ke(){return{room:"all",series:"night-proofs",plateId:"quay-window",bundle:"wall",paper:"baryta",frame:"maple",nx:.62,ny:.4,holds:{}}}function ce(e){return Y.filter(t=>{const n=e.room==="all"||t.room===e.room,o=e.series==="all"||t.series===e.series;return n&&o})}function xe(e){var n;const t=ce(e);t.some(o=>o.id===e.plateId)||(e.plateId=((n=t[0])==null?void 0:n.id)??"")}function j(e){return O(e.plateId)}function me(e,t){return e.holds[t]??0}function ne(e,t){return Math.max(0,e.edition-e.held-me(t,e.id))}function ie(e){return Q.some(t=>t.id===e)}function se(e){return G.some(t=>t.id===e)}function Ce(e){return X.some(t=>t.id===e)}function fe(e){return U.some(t=>t.id===e)}function ge(e){return W.some(t=>t.id===e)}function be(e,t){const n=u=>{if(u.detail===0){d=!1,h=!1;return}const p=E(u),$=d,b=d&&!h;d=!1,h=!1,!b&&(!p||$||g())};let o=!1;const s=u=>{const p=e.getBoundingClientRect();return u.clientX<p.left||u.clientX>p.right||u.clientY<p.top||u.clientY>p.bottom};let d=!1,h=!1;const E=u=>{const p=e;if(!(p instanceof HTMLElement))return!1;const $=u.target;if($ instanceof Node&&p.contains($)&&$!==p)return!1;const b=p.getBoundingClientRect(),A=u.clientX<b.left||u.clientX>b.right||u.clientY<b.top||u.clientY>b.bottom;return $===p?A:A||$===e||$ instanceof Node&&e.contains($)&&!p.contains($)},g=()=>{window.setTimeout(()=>{e.isConnected&&e.open&&e.close()},0)},c=u=>{e.open&&(o=s(u),d=!0,h=E(u))},f=u=>{e.open&&(o&&s(u)&&g(),o=!1)};return document.addEventListener("pointerdown",c),document.addEventListener("pointerup",f),e.addEventListener("click",n),()=>{document.removeEventListener("pointerdown",c),document.removeEventListener("pointerup",f),e.removeEventListener("click",n)}}function r(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const Ie=""+new URL("detail-baryta-folio-Brfhs7kh.webp",import.meta.url).href,Me=""+new URL("detail-darkroom-trays-DEw01oQe.webp",import.meta.url).href,Le=""+new URL("hero-night-proofs-B3pmk4F8.webp",import.meta.url).href,L={heroEdition:{src:Le,width:1280,height:714,alt:"Open charcoal linen photography monograph beside a hinged archival clamshell box and a framed silver-gelatin night window print under warm tungsten studio lighting"},darkroomTrays:{src:Me,width:960,height:717,alt:"Stainless steel darkroom developing trays cradling a wet glossy fiber night print of stone stairs under warm amber safelight"},barytaFolio:{src:Ie,width:960,height:717,alt:"Matte black and brushed brass optical inspection loupe resting on deckle-edged ivory baryta rag paper beside a monochrome colonnade print"}},Be={contact:L.barytaFolio,hinged:L.heroEdition,wall:L.darkroomTrays},Ee={window:{asset:L.heroEdition,position:"86% 48%",toneClass:"hm-tone-selenium"},wires:{asset:L.heroEdition,position:"34% 48%",toneClass:"hm-tone-warm"},stairs:{asset:L.darkroomTrays,position:"52% 48%",toneClass:"hm-tone-safelight"},colonnade:{asset:L.barytaFolio,position:"78% 48%",toneClass:"hm-tone-platinum"},trays:{asset:L.darkroomTrays,position:"38% 58%",toneClass:"hm-tone-safelight"},bloom:{asset:L.darkroomTrays,position:"66% 36%",toneClass:"hm-tone-warm"},contacts:{asset:L.barytaFolio,position:"44% 52%",toneClass:"hm-tone-silver"},cover:{asset:L.heroEdition,position:"50% 50%",toneClass:"hm-tone-silver"}};function Se(e){const t=e?Ee[e.composition]:null,n=!e||e.id==="quay-window",o=n?L.heroEdition:t.asset,s=n?"50% 50%":t.position,d=e?`${e.title} — ${o.alt}`:L.heroEdition.alt;return`<div class="hm-hero-plate-wrap">
    <img
      class="hm-hero-img"
      src="${r(o.src)}"
      width="${o.width}"
      height="${o.height}"
      alt="${r(d)}"
      style="object-position: ${s};"
      fetchpriority="high"
    />
  </div>`}function ae(e,t){const n=Ee[e.composition],o=t==="thumb"||t==="loupe",s=o?"":`${e.negative} ${e.title} — ${n.asset.alt}`,d=o?' aria-hidden="true"':"";return`<span class="hm-plate-shell hm-plate-${t} ${n.toneClass}"${d}>
    <img
      class="hm-plate-img"
      src="${r(n.asset.src)}"
      width="${n.asset.width}"
      height="${n.asset.height}"
      alt="${r(s)}"
      style="object-position: ${n.position};" decoding="async"
    />
    ${t==="loupe"?"":`<span class="hm-plate-rebate" aria-hidden="true">${r(e.negative)}</span>`}
  </span>`}const Te=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0});function x(e){return Te.format(e/100)}function _(e,t){const n=te(e.bundle);if(n.id==="contact")return{includesPrint:!1,totalCents:n.fixedCents??0,lines:[{label:"Contact folio",cents:n.fixedCents??0}]};if(n.id==="hinged")return{includesPrint:!1,totalCents:n.fixedCents??0,lines:[{label:"Hinged monograph",cents:n.fixedCents??0}]};const o=Z(e.paper),s=ee(e.frame),d=(t==null?void 0:t.baseCents)??0,h=[{label:"Hinged monograph",cents:$e},{label:t?t.title:"Wall print",cents:d},{label:o.label,cents:o.adderCents},{label:s.label,cents:s.adderCents}],E=h.reduce((g,c)=>g+c.cents,0);return{lines:h,totalCents:E,includesPrint:!0}}function we(e,t){return $e+e.baseCents+Z(t.paper).adderCents+ee(t.frame).adderCents}function Pe(e,t,n){const o=Math.sin(e*.17+t*6.2)+Math.cos(e*.09+n*4.4);return(.42+Math.abs(o)/2*1.65).toFixed(2)}function le(e){return e.trim().toLowerCase().replace(/\s+/g," ")}const re="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";function He(e){const t=[le(e.name),le(e.institution),le(e.email),e.plateId,e.paperId,e.frameId,e.bundleId,String(e.hold)].join("|");let n=2166136261;for(let c=0;c<t.length;c+=1)n^=t.charCodeAt(c),n=Math.imul(n,16777619);let o=n>>>0,s="";for(let c=0;c<6;c+=1)s+=re.charAt(o%re.length),o=Math.floor(o/re.length);const d=O(e.plateId),h=(d==null?void 0:d.series)==="night-proofs"?"HM-NP07":"HM-ARC",g=(d?d.edition-d.held:0)<=0&&e.hold===0;return`${h}-${s}${g?"-W":""}`}function Ae(e){const t=O(e.plateId),n=te(e.bundle),o=_(e,t);if(!t)return`${n.label}. No plate matches this room and series.`;const s=ne(t,e),d=Z(e.paper),h=ee(e.frame);return`${t.title}, ${t.negative}. ${n.label}. ${x(o.totalCents)}. ${d.label}. ${h.label}. ${s} open of ${t.edition}.`}const Ne=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;function De(e,t){return e.trim().length<2?"Enter a name of at least two characters.":Ne.test(t.trim())?"":"Enter a reply address with a name, an @ sign, and a domain."}function Fe(){return X.map(e=>{const t=e.fixedCents===null?"Priced on the ticket":x(e.fixedCents),n=Be[e.id];return`<button type="button" class="hm-bundle" id="bundle-${e.id}" data-bundle="${e.id}" aria-pressed="false">
      <span class="hm-bundle-media">
        <img
          class="hm-bundle-img"
          src="${r(n.src)}"
          width="${n.width}"
          height="${n.height}"
          alt="${r(n.alt)}"
          loading="lazy"
          decoding="async"
        />
      </span>
      <span class="hm-kicker">${r(e.kicker)}</span>
      <span class="hm-bundle-title">${r(e.label)}</span>
      <span class="hm-price" id="bundle-price-${e.id}">${r(t)}</span>
      <span class="hm-bundle-summary">${r(e.summary)}</span>
      <ul>${e.specs.map(o=>`<li>${r(o)}</li>`).join("")}</ul>
    </button>`}).join("")}function Oe(){const e=Y.map(o=>`<option value="${r(o.id)}">${r(o.negative)} · ${r(o.title)}</option>`).join(""),t=Q.map(o=>`<option value="${o.id}">${r(o.label)}</option>`).join(""),n=G.map(o=>`<option value="${o.id}">${r(o.label)}</option>`).join("");return`<dialog id="hm-dossier" class="hm-dialog" aria-labelledby="dossier-title">
      <div class="hm-dialog-panel">
        <div class="hm-dialog-head">
          <h2 id="dossier-title">Plate notes</h2>
          <button type="button" class="hm-btn" data-action="close" data-autofocus>Close</button>
        </div>
        <div id="dossier-body"></div>
        <button type="button" class="hm-btn hm-btn-primary" data-action="folio">Continue to folio</button>
      </div>
    </dialog>
    <dialog id="hm-folio" class="hm-dialog" aria-labelledby="folio-title">
      <form id="folio-form" class="hm-dialog-panel">
        <div class="hm-dialog-head">
          <h2 id="folio-title">Acquisition folio</h2>
          <button type="button" class="hm-btn" data-action="close">Close</button>
        </div>
        <p class="hm-disclaimer">Local only: generates a folio reference in your browser without reserving or billing.</p>
        <div class="hm-fields">
          <div class="hm-field">
            <label for="folio-name">Name</label>
            <input id="folio-name" name="name" data-autofocus required minlength="2" maxlength="80" autocomplete="name" placeholder="e.g. Ada Voss" />
          </div>
          <div class="hm-field">
            <label for="folio-institution">Institution <span class="hm-optional">(optional)</span></label>
            <input id="folio-institution" name="institution" maxlength="80" autocomplete="organization" placeholder="e.g. Margin Reading Room" />
          </div>
          <div class="hm-field">
            <label for="folio-email">Reply address</label>
            <input id="folio-email" name="email" type="email" required maxlength="80" autocomplete="email" placeholder="you@example.com" />
          </div>
          <div class="hm-field">
            <label for="folio-plate">Plate</label>
            <select id="folio-plate" name="plate">${e}</select>
          </div>
          <div class="hm-field">
            <label for="folio-paper">Paper stock</label>
            <select id="folio-paper" name="paper">${t}</select>
          </div>
          <div class="hm-field">
            <label for="folio-frame">Frame</label>
            <select id="folio-frame" name="frame">${n}</select>
          </div>
          <label class="hm-choice hm-choice-light" for="folio-hold">
            <input id="folio-hold" name="hold" type="checkbox" />
            <span>Hold one proof in this browser session (updates open count locally).</span>
          </label>
        </div>
        <p id="folio-quote"></p>
        <p id="folio-error" role="alert"></p>
        <button type="submit" class="hm-btn hm-btn-primary" id="folio-submit">Generate folio code</button>
        <div id="folio-result" role="status" tabindex="-1"></div>
      </form>
    </dialog>`}function Re(){return`<div class="hm" data-demo="halide-margin-press">
    <div class="hm-wrap">
      <header class="hm-bar">
        <a class="hm-mark" href="#launch-heading">Halide Margin<span>Darkroom print house</span></a>
        <nav aria-label="Page">
          <a href="#launch">Launch</a>
          <a href="#essay">Overview</a>
          <a href="#bundles">Releases</a>
          <a href="#inspect">Sheet</a>
          <a href="#edition">Edition</a>
          <a href="#book">Book</a>
          <button type="button" class="hm-btn hm-btn-primary" data-action="folio">Request folio</button>
        </nav>
      </header>
      <main>
      <section id="launch" class="hm-hero" aria-labelledby="launch-heading">
        <div class="hm-hero-copy">
          <p class="hm-kicker"><span class="hm-lamp" aria-hidden="true"></span> Darkroom monograph · Edition launch</p>
          <h1 id="launch-heading">Night Proofs</h1>
          <p class="hm-lede">Monograph 07: three release formats, eight darkroom plates, and a 2.4× inspection loupe.</p>
          <p id="hm-hero-price" class="hm-hero-price"></p>
          <div class="hm-hero-actions">
            <a class="hm-btn hm-btn-primary" href="#inspect">Inspect edition</a>
            <a class="hm-btn" href="#bundles">Compare releases</a>
          </div>
          <dl class="hm-facts">
            <div><dt>Monograph</dt><dd>No. 07</dd></div>
            <div><dt>Plates</dt><dd>8 studies</dd></div>
            <div><dt>Book</dt><dd>96 pages</dd></div>
          </dl>
        </div>
        <figure class="hm-mount">
          <div class="hm-mat">
            <div id="hm-hero-visual"></div>
            <figcaption id="hm-hero-caption"></figcaption>
          </div>
        </figure>
      </section>
      <section id="essay" class="hm-section hm-essay" aria-labelledby="essay-heading">
        <p class="hm-kicker">Edition overview</p>
        <h2 id="essay-heading">Monograph 07</h2>
        <p class="hm-intro">Eight silver-gelatin and palladium studies across four rooms with a 2.4× loupe.</p>
      </section>
      <section id="bundles" class="hm-section" aria-labelledby="bundles-heading">
        <p class="hm-kicker">Three releases</p>
        <h2 id="bundles-heading">Release formats</h2>
        <p class="hm-intro">Select a reading folio, casebound monograph, or framed print.</p>
        <div class="hm-bundles">${Fe()}</div>
      </section>
      <section id="inspect" class="hm-section" aria-labelledby="rooms-heading">
        <div class="hm-work">
          <div class="hm-archive">
            <p class="hm-kicker">Exhibition</p>
            <h2 id="rooms-heading">Rooms, series, and the contact sheet</h2>
            <div id="hm-room-tabs"></div>
            <div id="hm-series-tabs"></div>
            <p id="hm-filter-note" class="hm-note"></p>
            <p id="hm-live" class="hm-live" aria-live="polite"></p>
            <div id="hm-sheet" class="hm-sheet" aria-label="Contact sheet"></div>
            <div class="hm-inspect">
              <p id="hm-loupe-label" class="hm-kicker">Loupe · 2.4×</p>
              <p id="hm-loupe-help" class="hm-note">Pointer or arrow keys move the loupe (Shift for larger steps).</p>
              <div id="hm-stage" tabindex="0" role="application" aria-labelledby="hm-loupe-label" aria-describedby="hm-loupe-help">
                <div id="hm-stage-plate"></div>
                <div id="hm-loupe" aria-hidden="true"><div id="hm-loupe-inner"></div></div>
              </div>
              <p id="hm-loupe-readout" class="hm-readout" aria-hidden="true"></p>
              <p id="hm-loupe-live" class="hm-sr" aria-live="polite"></p>
              <div id="hm-plate-meta"></div>
            </div>
          </div>
          <aside class="hm-ticket" aria-labelledby="ticket-heading">
            <p class="hm-kicker hm-kicker-light">Configuration</p>
            <h2 id="ticket-heading">Press ticket</h2>
            <div id="hm-ticket"></div>
          </aside>
        </div>
      </section>
      <section id="edition" class="hm-section" aria-labelledby="edition-heading">
        <p class="hm-kicker">Archive</p>
        <h2 id="edition-heading">Edition availability</h2>
        <p class="hm-intro">Track open edition counts and toggle local session holds.</p>
        <div id="hm-ledger"></div>
      </section>
      <section id="book" class="hm-section" aria-labelledby="book-heading">
        <p class="hm-kicker">Monograph</p>
        <h2 id="book-heading">In the book</h2>
        <div class="hm-chapters">
          <details>
            <summary>Quay, before the lamps</summary>
            <p>Pre-dawn quay exposures.</p>
          </details>
          <details>
            <summary>What the fixer keeps</summary>
            <p>Selenium toning, wash times, and archival stocks.</p>
          </details>
          <details>
            <summary>Full-frame contacts</summary>
            <p>Full negative rebates paired with 2.4× loupe checks.</p>
          </details>
          <details>
            <summary>Edition notes</summary>
            <p>Editions of 8–12 with local session holds.</p>
          </details>
        </div>
      </section>
      </main>
      <footer class="hm-footer" id="colophon">
        <p>Halide Margin is a sample photography monograph and print catalogue; all plates, edition counts, quotes, and folio codes stay in your browser.</p>
      </footer>
    </div>
    ${Oe()}
  </div>`}function ye(e,t,n){return`<div class="hm-tabs" role="tablist" aria-label="${n==="room"?"Exhibition rooms":"Series"}">
    ${e.map(s=>{const d=s.id===t,h=n==="room"?`data-room="${s.id}"`:`data-series="${s.id}"`;return`<button type="button" class="hm-tab" role="tab" id="${n}-tab-${s.id}" ${h} aria-selected="${d?"true":"false"}" tabindex="${d?"0":"-1"}" aria-controls="hm-sheet">${r(s.label)}</button>`}).join("")}
  </div>`}function qe(e,t){if(e.edition-e.held<=0)return`<p class="hm-ticket-note">Edition of ${r(e.negative)} is fully held; folio requests join the waitlist.</p>`;const o=ne(e,t),s=me(t,e.id)>0,d=s?`Holding one proof locally. ${o} open of ${e.edition}.`:`${o} open of ${e.edition}. Marks one local hold in this session.`;return`<label class="hm-choice">
      <input type="checkbox" id="hold-session" ${s?"checked":""} />
      <span><strong>Session hold</strong><br />${r(d)}</span>
    </label>
    <button type="button" class="hm-btn hm-btn-ghost" id="release-holds" data-action="release">Release session holds</button>`}function je(e){const t=j(e),n=te(e.bundle),o=_(e,t),s=Z(e.paper),d=ee(e.frame),h=o.lines.map(c=>`<li><span>${r(c.label)}</span><span>${x(c.cents)}</span></li>`).join(""),E=t&&!o.includesPrint?`<p class="hm-ticket-note">Fixed release: ${x(o.totalCents)}. Wall edition with ${r(s.label)} and ${r(d.label)}: ${x(we(t,e))}.</p>`:"",g=t?`${t.negative} · ${t.title}`:"No plate in this room and series";return`<p class="hm-ticket-plate">${r(g)}</p>
    <p class="hm-ticket-note">Release: ${r(n.label)}.</p>
    <fieldset>
      <legend>Paper stock</legend>
      ${Q.map(c=>{const f=c.adderCents===0?"Included":`+ ${x(c.adderCents)}`;return`<label class="hm-choice">
          <input type="radio" name="paper" id="paper-${c.id}" value="${c.id}" ${e.paper===c.id?"checked":""} />
          <span><strong>${r(c.label)}</strong> · ${f}<br /><span class="hm-choice-detail">${r(c.detail)}</span></span>
        </label>`}).join("")}
    </fieldset>
    <fieldset>
      <legend>Frame</legend>
      ${G.map(c=>{const f=c.adderCents===0?"Included":`+ ${x(c.adderCents)}`;return`<label class="hm-choice">
          <input type="radio" name="frame" id="frame-${c.id}" value="${c.id}" ${e.frame===c.id?"checked":""} />
          <span><strong>${r(c.label)}</strong> · ${f}<br /><span class="hm-choice-detail">${r(c.detail)}</span></span>
        </label>`}).join("")}
    </fieldset>
    ${E}
    <ul class="hm-lines">${h}</ul>
    <p class="hm-total"><span>Total</span><span>${x(o.totalCents)}</span></p>
    ${t?qe(t,e):""}
    <div class="hm-ticket-actions">
      <button type="button" class="hm-btn hm-btn-ghost" data-action="notes" ${t?"":"disabled"}>Plate notes</button>
      <button type="button" class="hm-btn hm-btn-lamp" data-action="folio" ${t?"":"disabled"}>Request folio</button>
    </div>`}function ze(e){return`<dl class="hm-meta">${[["Negative",e.negative],["Room",de(e.room)],["Series",J(e.series)],["Exposure",e.exposure],["Chemistry",e.chemistry],["Sheet",e.size],["Date",e.fixtureDate],["Print study",x(e.baseCents)]].map(([n,o])=>`<div><dt>${r(n)}</dt><dd>${r(o)}</dd></div>`).join("")}</dl>`}function q(e,t){const n=document.getElementById("hm-stage"),o=document.getElementById("hm-loupe"),s=document.getElementById("hm-loupe-inner"),d=document.getElementById("hm-loupe-readout"),h=document.getElementById("hm-loupe-live");if(!n||!o||!s||!d||!h)return;const E=j(e);if(!E||n.classList.contains("is-empty")){o.hidden=!0,d.textContent="No plate under the loupe.";return}const g=n.clientWidth,c=n.clientHeight;if(g<20||c<20)return;o.hidden=!1;const f=Math.round(Math.min(156,Math.max(96,g*.36))),u=2.4,p=e.nx*g,$=e.ny*c,b=Math.min(Math.max(p-f/2,0),g-f),A=Math.min(Math.max($-f/2,0),c-f);o.style.width=`${f}px`,o.style.height=`${f}px`,o.style.left=`${b}px`,o.style.top=`${A}px`,s.style.width=`${g*u}px`,s.style.height=`${c*u}px`,s.style.left=`${f/2-p*u}px`,s.style.top=`${f/2-$*u}px`;const N=`Loupe ${Math.round(e.nx*100)}%, ${Math.round(e.ny*100)}% · Density ${Pe(E.seed,e.nx,e.ny)} · ${E.negative}`;d.textContent=N,t&&(h.textContent=N)}function S(e){var l,a;const t=document.activeElement instanceof HTMLElement?document.activeElement.id:"";xe(e);const n=j(e),o=document.getElementById("hm-hero-visual"),s=document.getElementById("hm-hero-caption"),d=document.getElementById("hm-hero-price");if(o&&(o.innerHTML=Se(n)),s&&(s.textContent=n?`${n.negative} · ${n.title}`:"No plate in this filter."),d){const i=te(e.bundle),m=_(e,n);d.textContent=n?`${i.label} · ${x(m.totalCents)}`:`${i.label} · choose a plate`}const h=document.getElementById("hm-room-tabs"),E=document.getElementById("hm-series-tabs");h&&(h.innerHTML=ye(U,e.room,"room")),E&&(E.innerHTML=ye(W,e.series,"series"));const g=document.getElementById("hm-filter-note");g&&(g.textContent=`${ue(e.room).note} ${pe(e.series).note}`);const c=document.getElementById("hm-live");c&&(c.textContent=Ae(e));const f=document.getElementById("hm-sheet"),u=ce(e);if(f)if(u.length===0){const i=ue(e.room).label,m=pe(e.series).label;f.innerHTML=`<p class="hm-empty" role="status">No plates in ${r(i)} match ${r(m)}. Choose another room or series.</p>`}else f.innerHTML=u.map(i=>{const m=i.id===e.plateId?"true":"false";return`<button type="button" class="hm-cell" id="plate-${i.id}" data-plate="${i.id}" aria-pressed="${m}">
            ${ae(i,"thumb")}
            <span class="hm-cell-neg">${r(i.negative)}</span>
            <span class="hm-cell-title">${r(i.title)}</span>
            <span class="hm-cell-price">Print study ${r(x(i.baseCents))}</span>
          </button>`}).join("");const p=document.getElementById("hm-stage"),$=document.getElementById("hm-stage-plate"),b=document.getElementById("hm-loupe-inner"),A=document.getElementById("hm-plate-meta");p&&$&&b&&(n?(p.classList.remove("is-empty"),$.innerHTML=ae(n,"stage"),b.innerHTML=ae(n,"loupe")):(p.classList.add("is-empty"),$.innerHTML='<p class="hm-stage-empty">Select a plate to inspect with the loupe.</p>',b.innerHTML="")),A&&(A.innerHTML=n?ze(n):"");const N=document.getElementById("hm-ticket");N&&(N.innerHTML=je(e));const V=document.getElementById("hm-ledger");V&&(V.innerHTML=`<ul class="hm-ledger">${Y.map(i=>{const m=ne(i,e),y=me(e,i.id)>0?" · Session hold":"";return`<li class="hm-ledger-item">
        <p class="hm-ledger-neg">${r(i.negative)}</p>
        <div class="hm-ledger-copy">
          <p class="hm-ledger-title">${r(i.title)}</p>
          <p class="hm-ledger-meta">${r(de(i.room))} · ${r(J(i.series))}${r(y)}</p>
          <p class="hm-ledger-meta">Print study ${r(x(i.baseCents))}</p>
        </div>
        <p class="hm-ledger-count">${m} open of ${i.edition}</p>
        <button type="button" class="hm-btn hm-btn-small" id="ledger-${i.id}" data-plate="${i.id}" data-scroll="inspect">Inspect</button>
      </li>`}).join("")}</ul>`);for(const i of X){const m=document.getElementById(`bundle-${i.id}`);m&&m.setAttribute("aria-pressed",e.bundle===i.id?"true":"false")}const z=document.getElementById("bundle-price-wall");z&&(z.textContent=n?`From ${x(we(n,e))}`:"Choose a plate"),q(e,!1),t&&((l=document.activeElement)==null?void 0:l.id)!==t&&((a=document.getElementById(t))==null||a.focus())}function ve(e,t){const n=ne(e,t),o=_(t,e),d=Y.filter(h=>h.series===e.series).map(h=>`<button type="button" class="hm-btn hm-btn-small" data-plate="${r(h.id)}" aria-current="${h.id===e.id?"true":"false"}">${r(h.negative)}</button>`).join("");return`<p class="hm-dossier-kicker">${r(e.negative)} · ${r(J(e.series))}</p>
    <p class="hm-catalogue">${r(e.title)}. ${r(e.exposure)}. ${r(e.chemistry)}</p>
    <dl class="hm-meta">
      <div><dt>Room</dt><dd>${r(de(e.room))}</dd></div>
      <div><dt>Exposure</dt><dd>${r(e.exposure)}</dd></div>
      <div><dt>Chemistry</dt><dd>${r(e.chemistry)}</dd></div>
      <div><dt>Sheet size</dt><dd>${r(e.size)}</dd></div>
      <div><dt>Date</dt><dd>${r(e.fixtureDate)}</dd></div>
      <div><dt>Open</dt><dd>${n} of ${e.edition}</dd></div>
      <div><dt>Print study</dt><dd>${x(e.baseCents)}</dd></div>
      <div><dt>This release</dt><dd>${x(o.totalCents)}</dd></div>
    </dl>
    <nav class="hm-kin" aria-label="Plates in this series">
      <p class="hm-kicker">In ${r(J(e.series))}</p>
      <div class="hm-kin-row">${d}</div>
    </nav>`}function Ue(e,t,n){if(t<=0)return null;switch(n){case"ArrowRight":return(e+1)%t;case"ArrowLeft":return(e-1+t)%t;case"Home":return 0;case"End":return t-1;default:return null}}function We(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}function H(e,t){const n=e.elements.namedItem(t);return n instanceof HTMLInputElement||n instanceof HTMLSelectElement?n.value:""}function Qe(e,t){const n=document.getElementById("hm-dossier"),o=document.getElementById("hm-folio"),s=document.getElementById("folio-form");if(!(n instanceof HTMLDialogElement)||!(o instanceof HTMLDialogElement))throw new Error("Halide Margin dialogs are missing.");if(!(s instanceof HTMLFormElement))throw new Error("Halide Margin folio form is missing.");let d=null,h=!1;const E=l=>{var i;const a=document.activeElement;h=!0,n.open&&l!==n&&n.close(),o.open&&l!==o&&o.close(),h=!1,a instanceof HTMLElement&&(d=a),l.open||l.showModal(),(i=l.querySelector("[data-autofocus]"))==null||i.focus()},g=()=>{h||!n.open&&!o.open&&(d==null||d.focus())};n.addEventListener("close",g),o.addEventListener("close",g),be(n),be(o);const c=()=>{const l=document.getElementById("folio-quote");if(!l)return;const a=O(H(s,"plate")),i=H(s,"paper"),m=H(s,"frame");if(!a||!ie(i)||!se(m)){l.textContent="";return}const y={...t,plateId:a.id,paper:i,frame:m},C=_(y,a);l.textContent=`${a.negative} total: ${x(C.totalCents)}.`},f=()=>{const l=j(t),a=document.getElementById("folio-plate"),i=document.getElementById("folio-paper"),m=document.getElementById("folio-frame"),y=document.getElementById("folio-hold");a instanceof HTMLSelectElement&&l&&(a.value=l.id),i instanceof HTMLSelectElement&&(i.value=t.paper),m instanceof HTMLSelectElement&&(m.value=t.frame),y instanceof HTMLInputElement&&(y.checked=l?(t.holds[l.id]??0)>0:!1);const C=document.getElementById("folio-error");C&&(C.textContent=""),c()},u=()=>{const l=j(t),a=document.getElementById("dossier-body"),i=document.getElementById("dossier-title");!l||!a||!i||(i.textContent=l.title,a.innerHTML=ve(l,t),E(n))},p=()=>{f(),E(o)},$=l=>{const a=O(l);a&&(t.plateId=a.id,ce(t).some(i=>i.id===a.id)||(t.room="all",t.series="all"))};e.addEventListener("click",l=>{var T,D,M;const a=l.target;if(!(a instanceof Element))return;const i=a.closest("[data-action]"),m=i==null?void 0:i.dataset.action;if(m==="close"){const k=i==null?void 0:i.closest("dialog");k instanceof HTMLDialogElement&&window.setTimeout(()=>{k.isConnected&&k.open&&k.close()},0);return}const y=a.closest('[role="tab"]');if(y){const k=y.dataset.room,v=y.dataset.series;k&&fe(k)&&(t.room=k),v&&ge(v)&&(t.series=v),S(t),(T=document.getElementById(y.id))==null||T.focus();return}if(m==="notes"){u();return}if(m==="folio"){p();return}if(m==="release"){t.holds={},S(t);return}const C=a.closest("[data-bundle]"),B=C==null?void 0:C.dataset.bundle;if(B&&Ce(B)){t.bundle=B,S(t);return}const I=a.closest("[data-plate]"),w=I==null?void 0:I.dataset.plate;if(w){if(t.plateId=w,S(t),n.open){const k=O(w),v=document.getElementById("dossier-body");k&&v&&(v.innerHTML=ve(k,t),(D=v.querySelector(`[data-plate="${CSS.escape(w)}"]`))==null||D.focus())}(I==null?void 0:I.dataset.scroll)==="inspect"&&((M=document.getElementById("inspect"))==null||M.scrollIntoView({behavior:We()?"auto":"smooth",block:"start"}))}}),e.addEventListener("change",l=>{const a=l.target;if(a instanceof HTMLInputElement&&a.name==="paper"&&ie(a.value)){t.paper=a.value,S(t);return}if(a instanceof HTMLInputElement&&a.name==="frame"&&se(a.value)){t.frame=a.value,S(t);return}if(a instanceof HTMLInputElement&&a.id==="hold-session"){const i=j(t);if(!i)return;const m={...t.holds};a.checked?m[i.id]=1:delete m[i.id],t.holds=m,S(t);return}a instanceof HTMLSelectElement&&a.form===s&&c(),a instanceof HTMLInputElement&&a.form===s&&a.id==="folio-hold"&&c()}),e.addEventListener("keydown",l=>{var M,k;const a=l.target;if(!(a instanceof HTMLElement))return;if(a.id==="hm-stage"){const v=l.shiftKey?.12:.04;let P=!0;if(l.key==="ArrowLeft"?t.nx=Math.max(0,t.nx-v):l.key==="ArrowRight"?t.nx=Math.min(1,t.nx+v):l.key==="ArrowUp"?t.ny=Math.max(0,t.ny-v):l.key==="ArrowDown"?t.ny=Math.min(1,t.ny+v):P=!1,!P)return;l.preventDefault(),q(t,!0);return}const i=a.closest('[role="tab"]');if(i){const v=i.closest('[role="tablist"]');if(!v)return;const P=[...v.querySelectorAll('[role="tab"]')],K=Ue(P.indexOf(i),P.length,l.key);if(K===null)return;const F=P[K];if(!F)return;l.preventDefault();const R=F.dataset.room,oe=F.dataset.series;R&&fe(R)&&(t.room=R),oe&&ge(oe)&&(t.series=oe),S(t),(M=document.getElementById(F.id))==null||M.focus();return}const m=a.closest(".hm-cell");if(!m)return;const y=document.getElementById("hm-sheet");if(!y)return;const C=[...y.querySelectorAll(".hm-cell")],B=C.indexOf(m);if(B<0)return;const I=getComputedStyle(y).gridTemplateColumns.split(" ").filter(v=>v.length>0).length||1;let w=B;if(l.key==="ArrowLeft")w=B-1;else if(l.key==="ArrowRight")w=B+1;else if(l.key==="ArrowUp")w=B-I;else if(l.key==="ArrowDown")w=B+I;else return;const T=C[w];if(!T||w<0||w>=C.length)return;const D=T.dataset.plate;D&&(l.preventDefault(),t.plateId=D,S(t),(k=document.getElementById(T.id))==null||k.focus())}),s.addEventListener("submit",l=>{var F;l.preventDefault();const a=document.getElementById("folio-error"),i=document.getElementById("folio-result"),m=H(s,"name"),y=H(s,"email"),C=De(m,y);if(a&&(a.textContent=C),C){i&&(i.textContent="");return}const B=H(s,"plate"),I=H(s,"paper"),w=H(s,"frame"),T=document.getElementById("folio-hold"),D=T instanceof HTMLInputElement&&T.checked,M=O(B);if(!M||!ie(I)||!se(w)){a&&(a.textContent="Choose a plate, a paper, and a frame.");return}const k=M.edition-M.held,v=D&&k>0?1:0;if(v===1)t.holds={...t.holds,[M.id]:1};else{const R={...t.holds};delete R[M.id],t.holds=R}t.paper=I,t.frame=w,$(M.id);const P=He({name:m,institution:H(s,"institution"),email:y,plateId:M.id,paperId:I,frameId:w,bundleId:t.bundle,hold:v}),K=P.endsWith("-W");i&&(i.innerHTML=`<p class="hm-code">${P}</p>
        <p>${K?"Waitlist — edition is fully held. ":""}Folio reference generated locally. Nothing was reserved, transmitted, or billed.</p>`),S(t),(F=document.getElementById("folio-result"))==null||F.focus()});const b=document.getElementById("hm-stage");if(b){const l=i=>{const m=b.getBoundingClientRect();m.width<=0||m.height<=0||(t.nx=Math.min(1,Math.max(0,(i.clientX-m.left)/m.width)),t.ny=Math.min(1,Math.max(0,(i.clientY-m.top)/m.height)))};b.addEventListener("pointerdown",i=>{b.focus(),l(i),q(t,!1)}),b.addEventListener("pointermove",i=>{(i.pointerType==="mouse"||i.buttons>0)&&(l(i),q(t,!1))}),b.addEventListener("pointerup",i=>{l(i),q(t,!0)}),new ResizeObserver(()=>q(t,!1)).observe(b)}const N=["launch","essay","bundles","inspect","edition","book"].map(l=>document.getElementById(l)).filter(l=>l instanceof HTMLElement),V=[...e.querySelectorAll('nav[aria-label="Page"] a[href^="#"]')],z=l=>{for(const a of V)a.getAttribute("href")===`#${l}`?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current")};if(N.length>0){const l=new IntersectionObserver(a=>{const i=a.filter(m=>m.isIntersecting).sort((m,y)=>y.intersectionRatio-m.intersectionRatio)[0];i&&z(i.target.id)},{rootMargin:"-20% 0px -55% 0px",threshold:[.1,.25,.5]});for(const a of N)l.observe(a);z("launch")}S(t)}const he=document.querySelector("#app");if(!he)throw new Error("Halide Margin mount node #app is missing.");he.innerHTML=Re();Qe(he,ke());
