(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const d of s)if(d.type==="childList")for(const m of d.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&o(m)}).observe(document,{childList:!0,subtree:!0});function n(s){const d={};return s.integrity&&(d.integrity=s.integrity),s.referrerPolicy&&(d.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?d.credentials="include":s.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function o(s){if(s.ep)return;s.ep=!0;const d=n(s);fetch(s.href,d)}})();const Q=[{id:"all",label:"All rooms",note:"Every room is included."},{id:"safelight-hall",label:"Safelight Hall",note:"Safelight Hall is the launch room: night studies under one amber lamp."},{id:"margin-gallery",label:"Margin Gallery",note:"Margin Gallery holds the stair and the west colonnade."},{id:"chloride-annex",label:"Chloride Annex",note:"Chloride Annex holds the trays and the bloom."},{id:"contact-library",label:"Contact Library",note:"Contact Library holds the strip and the cover plate."}],U=[{id:"all",label:"All series",note:"The launch monograph and the earlier archive are both on the sheet."},{id:"night-proofs",label:"Night Proofs",note:"Night Proofs is monograph 07, the release this page launches."},{id:"quay-studies",label:"Quay Studies",note:"Quay Studies is an earlier archive series and is not bound into the book."},{id:"tray-notes",label:"Tray Notes",note:"Tray Notes are process plates, sold in this story as single prints."}],W=[{id:"baryta",label:"Baryta gloss",detail:"310 gsm, cool silver. The house default for Night Proofs.",adderCents:0},{id:"fiber",label:"Warm fiber",detail:"250 gsm with a slight tooth and a warmer base.",adderCents:24e3},{id:"platinum",label:"Platinum-toned cotton",detail:"A longer bath and a matte metal surface. Fixture upcharge.",adderCents:68e3}],G=[{id:"sleeve",label:"Museum sleeve",detail:"Unframed, with hinged corners. Ships flat.",adderCents:0},{id:"maple",label:"Float maple",detail:"8 mm pale maple and acrylic. The launch frame.",adderCents:38e3},{id:"oak",label:"Charcoal oak",detail:"Stained oak and museum glass.",adderCents:54e3}],X=[{id:"contact",label:"Contact Folio",kicker:"Reading set",summary:"Twelve loose contacts and a softcover note. No wall print.",specs:["24-page gatefold","Softcover plate notes","No frame choice"],fixedCents:8600},{id:"hinged",label:"Hinged Monograph",kicker:"The book",summary:"Ninety-six pages, casebound, with one tipped-in plate.",specs:["Cloth spine, foil stamp","One tipped-in plate","No wall frame"],fixedCents:24e3},{id:"wall",label:"Archival Wall Edition",kicker:"Launch release",summary:"The monograph plus one configured print from the open edition.",specs:["96-page book included","Paper and frame selector","Edition counted below"],fixedCents:null}],$e=24e3,Y=[{id:"quay-window",title:"Quay Window, 4:12 a.m.",room:"safelight-hall",series:"night-proofs",negative:"NP-07-01",fixtureDate:"Fixture date March 2026",exposure:"8 seconds at f/8, tripod, no flash",chemistry:"Neutral silver gelatin, selenium tone 1:20",size:"16 × 20 in",edition:12,held:3,baseCents:164e3,composition:"window",seed:11},{id:"service-orchard",title:"Wires over the service orchard",room:"safelight-hall",series:"night-proofs",negative:"NP-07-02",fixtureDate:"Fixture date March 2026",exposure:"1/15 at f/2, handheld, sodium lamps",chemistry:"Warmtone silver, light selenium",size:"16 × 20 in",edition:12,held:5,baseCents:158e3,composition:"wires",seed:23},{id:"dye-stair",title:"Stair at the dye works",room:"margin-gallery",series:"night-proofs",negative:"NP-07-03",fixtureDate:"Fixture date February 2026",exposure:"20 seconds at f/11, available dark",chemistry:"Fiber silver, split selenium",size:"20 × 24 in",edition:12,held:2,baseCents:172e3,composition:"stairs",seed:37},{id:"west-colonnade",title:"Colonnade, west range",room:"margin-gallery",series:"quay-studies",negative:"QS-04-11",fixtureDate:"Fixture date 2024 archive",exposure:"4 seconds at f/16, overcast",chemistry:"Contact palladium on cotton",size:"11 × 14 in",edition:12,held:6,baseCents:148e3,composition:"colonnade",seed:41},{id:"stop-bath",title:"Stop bath, tray three",room:"chloride-annex",series:"tray-notes",negative:"TN-02-03",fixtureDate:"Fixture date January 2026",exposure:"Studio copy of a tray, 1/30 at f/4",chemistry:"Direct positive on glossy fiber",size:"11 × 14 in",edition:8,held:1,baseCents:136e3,composition:"trays",seed:53},{id:"chloride-bloom",title:"Chloride bloom",room:"chloride-annex",series:"night-proofs",negative:"NP-07-06",fixtureDate:"Fixture date March 2026",exposure:"Paper negative, 45 seconds, safelight leak",chemistry:"Silver chloride, gold-chloride finish",size:"20 × 24 in",edition:12,held:11,baseCents:188e3,composition:"bloom",seed:67},{id:"contact-strip",title:"Contact strip 19–24",room:"contact-library",series:"night-proofs",negative:"NP-07-07",fixtureDate:"Fixture date March 2026",exposure:"Contact printed under glass, 12 seconds",chemistry:"Glossy silver, untoned",size:"16 × 20 in",edition:12,held:4,baseCents:142e3,composition:"contacts",seed:71},{id:"cover-plate",title:"Night Proofs cover plate",room:"contact-library",series:"quay-studies",negative:"QS-04-01",fixtureDate:"Fixture date 2024 archive",exposure:"Copy stand, even lamps, f/16",chemistry:"Pigment on baryta, matte black",size:"20 × 24 in",edition:12,held:12,baseCents:21e4,composition:"cover",seed:83}];function ue(e){return Q.find(t=>t.id===e)??Q[0]}function pe(e){return U.find(t=>t.id===e)??U[0]}function O(e){return Y.find(t=>t.id===e)}function Z(e){return W.find(t=>t.id===e)??W[0]}function ee(e){return G.find(t=>t.id===e)??G[0]}function te(e){return X.find(t=>t.id===e)??X[2]}function de(e){var t;return((t=Q.find(n=>n.id===e))==null?void 0:t.label)??e}function J(e){var t;return((t=U.find(n=>n.id===e))==null?void 0:t.label)??e}function xe(){return{room:"all",series:"night-proofs",plateId:"quay-window",bundle:"wall",paper:"baryta",frame:"maple",nx:.62,ny:.4,holds:{}}}function ce(e){return Y.filter(t=>{const n=e.room==="all"||t.room===e.room,o=e.series==="all"||t.series===e.series;return n&&o})}function Ee(e){var n;const t=ce(e);t.some(o=>o.id===e.plateId)||(e.plateId=((n=t[0])==null?void 0:n.id)??"")}function z(e){return O(e.plateId)}function he(e,t){return e.holds[t]??0}function ne(e,t){return Math.max(0,e.edition-e.held-he(t,e.id))}function ie(e){return W.some(t=>t.id===e)}function se(e){return G.some(t=>t.id===e)}function Ce(e){return X.some(t=>t.id===e)}function fe(e){return Q.some(t=>t.id===e)}function ge(e){return U.some(t=>t.id===e)}function be(e,t){const n=u=>{if(u.detail===0){d=!1,m=!1;return}const p=k(u),$=d,b=d&&!m;d=!1,m=!1,!b&&(!p||$||g())};let o=!1;const s=u=>{const p=e.getBoundingClientRect();return u.clientX<p.left||u.clientX>p.right||u.clientY<p.top||u.clientY>p.bottom};let d=!1,m=!1;const k=u=>{const p=e;if(!(p instanceof HTMLElement))return!1;const $=u.target;if($ instanceof Node&&p.contains($)&&$!==p)return!1;const b=p.getBoundingClientRect(),A=u.clientX<b.left||u.clientX>b.right||u.clientY<b.top||u.clientY>b.bottom;return $===p?A:A||$===e||$ instanceof Node&&e.contains($)&&!p.contains($)},g=()=>{window.setTimeout(()=>{e.isConnected&&e.open&&e.close()},0)},c=u=>{e.open&&(o=s(u),d=!0,m=k(u))},f=u=>{e.open&&(o&&s(u)&&g(),o=!1)};return document.addEventListener("pointerdown",c),document.addEventListener("pointerup",f),e.addEventListener("click",n),()=>{document.removeEventListener("pointerdown",c),document.removeEventListener("pointerup",f),e.removeEventListener("click",n)}}function l(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const Ie=""+new URL("detail-baryta-folio-Brfhs7kh.webp",import.meta.url).href,Me=""+new URL("detail-darkroom-trays-DEw01oQe.webp",import.meta.url).href,Le=""+new URL("hero-night-proofs-B3pmk4F8.webp",import.meta.url).href,L={heroEdition:{src:Le,width:1280,height:714,alt:"Open charcoal linen photography monograph beside a hinged archival clamshell box and a framed silver-gelatin night window print under warm tungsten studio lighting"},darkroomTrays:{src:Me,width:960,height:717,alt:"Stainless steel darkroom developing trays cradling a wet glossy fiber night print of stone stairs under warm amber safelight"},barytaFolio:{src:Ie,width:960,height:717,alt:"Matte black and brushed brass optical inspection loupe resting on deckle-edged ivory baryta rag paper beside a monochrome colonnade print"}},Te={contact:L.barytaFolio,hinged:L.heroEdition,wall:L.darkroomTrays},ke={window:{asset:L.heroEdition,position:"86% 48%",toneClass:"hm-tone-selenium"},wires:{asset:L.heroEdition,position:"34% 48%",toneClass:"hm-tone-warm"},stairs:{asset:L.darkroomTrays,position:"52% 48%",toneClass:"hm-tone-safelight"},colonnade:{asset:L.barytaFolio,position:"78% 48%",toneClass:"hm-tone-platinum"},trays:{asset:L.darkroomTrays,position:"38% 58%",toneClass:"hm-tone-safelight"},bloom:{asset:L.darkroomTrays,position:"66% 36%",toneClass:"hm-tone-warm"},contacts:{asset:L.barytaFolio,position:"44% 52%",toneClass:"hm-tone-silver"},cover:{asset:L.heroEdition,position:"50% 50%",toneClass:"hm-tone-silver"}};function Se(e){const t=e?ke[e.composition]:null,n=!e||e.id==="quay-window",o=n?L.heroEdition:t.asset,s=n?"50% 50%":t.position,d=e?`${e.title} — ${o.alt}`:L.heroEdition.alt;return`<div class="hm-hero-plate-wrap">
    <img
      class="hm-hero-img"
      src="${l(o.src)}"
      width="${o.width}"
      height="${o.height}"
      alt="${l(d)}"
      style="object-position: ${s};"
      fetchpriority="high"
    />
  </div>`}function ae(e,t){const n=ke[e.composition],o=t==="thumb"||t==="loupe",s=o?"":`${e.negative} ${e.title} — ${n.asset.alt}`,d=o?' aria-hidden="true"':"";return`<span class="hm-plate-shell hm-plate-${t} ${n.toneClass}"${d}>
    <img
      class="hm-plate-img"
      src="${l(n.asset.src)}"
      width="${n.asset.width}"
      height="${n.asset.height}"
      alt="${l(s)}"
      style="object-position: ${n.position};" decoding="async"
    />
    ${t==="loupe"?"":`<span class="hm-plate-rebate" aria-hidden="true">${l(e.negative)}</span>`}
  </span>`}const Be=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0});function E(e){return Be.format(e/100)}function _(e,t){const n=te(e.bundle);if(n.id==="contact")return{includesPrint:!1,totalCents:n.fixedCents??0,lines:[{label:"Contact folio",cents:n.fixedCents??0}]};if(n.id==="hinged")return{includesPrint:!1,totalCents:n.fixedCents??0,lines:[{label:"Hinged monograph",cents:n.fixedCents??0}]};const o=Z(e.paper),s=ee(e.frame),d=(t==null?void 0:t.baseCents)??0,m=[{label:"Hinged monograph",cents:$e},{label:t?t.title:"Wall print",cents:d},{label:o.label,cents:o.adderCents},{label:s.label,cents:s.adderCents}],k=m.reduce((g,c)=>g+c.cents,0);return{lines:m,totalCents:k,includesPrint:!0}}function we(e,t){return $e+e.baseCents+Z(t.paper).adderCents+ee(t.frame).adderCents}function Pe(e,t,n){const o=Math.sin(e*.17+t*6.2)+Math.cos(e*.09+n*4.4);return(.42+Math.abs(o)/2*1.65).toFixed(2)}function re(e){return e.trim().toLowerCase().replace(/\s+/g," ")}const le="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";function He(e){const t=[re(e.name),re(e.institution),re(e.email),e.plateId,e.paperId,e.frameId,e.bundleId,String(e.hold)].join("|");let n=2166136261;for(let c=0;c<t.length;c+=1)n^=t.charCodeAt(c),n=Math.imul(n,16777619);let o=n>>>0,s="";for(let c=0;c<6;c+=1)s+=le.charAt(o%le.length),o=Math.floor(o/le.length);const d=O(e.plateId),m=(d==null?void 0:d.series)==="night-proofs"?"HM-NP07":"HM-ARC",g=(d?d.edition-d.held:0)<=0&&e.hold===0;return`${m}-${s}${g?"-W":""}`}function Ae(e){const t=O(e.plateId),n=te(e.bundle),o=_(e,t);if(!t)return`${n.label}. No plate matches this room and series.`;const s=ne(t,e),d=Z(e.paper),m=ee(e.frame);return`${t.title}, ${t.negative}. ${n.label}. ${E(o.totalCents)}. ${d.label}. ${m.label}. ${s} open of ${t.edition}.`}const Ne=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;function Fe(e,t){return e.trim().length<2?"Enter a name of at least two characters.":Ne.test(t.trim())?"":"Enter a reply address with a name, an @ sign, and a domain."}function De(){return X.map(e=>{const t=e.fixedCents===null?"Priced on the ticket":E(e.fixedCents),n=Te[e.id];return`<button type="button" class="hm-bundle" id="bundle-${e.id}" data-bundle="${e.id}" aria-pressed="false">
      <span class="hm-bundle-media">
        <img
          class="hm-bundle-img"
          src="${l(n.src)}"
          width="${n.width}"
          height="${n.height}"
          alt="${l(n.alt)}"
          loading="lazy"
          decoding="async"
        />
      </span>
      <span class="hm-kicker">${l(e.kicker)}</span>
      <span class="hm-bundle-title">${l(e.label)}</span>
      <span class="hm-price" id="bundle-price-${e.id}">${l(t)}</span>
      <span class="hm-bundle-summary">${l(e.summary)}</span>
      <ul>${e.specs.map(o=>`<li>${l(o)}</li>`).join("")}</ul>
    </button>`}).join("")}function Oe(){const e=Y.map(o=>`<option value="${l(o.id)}">${l(o.negative)} · ${l(o.title)}</option>`).join(""),t=W.map(o=>`<option value="${o.id}">${l(o.label)}</option>`).join(""),n=G.map(o=>`<option value="${o.id}">${l(o.label)}</option>`).join("");return`<dialog id="hm-dossier" class="hm-dialog" aria-labelledby="dossier-title">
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
        <p class="hm-disclaimer">Halide Margin is a fabricated demo brand. This folio is computed in your browser. It is not an invoice, a reservation, or a payment. No card is charged. Stripe, Lemon Squeezy, Alipay, WeChat Pay, and Paddle are not connected. Nothing is sent to a gallery.</p>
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
            <span>Hold one proof in this browser session. The hold changes the code and the open count. It is not a reservation.</span>
          </label>
        </div>
        <p id="folio-quote"></p>
        <p id="folio-error" role="alert"></p>
        <button type="submit" class="hm-btn hm-btn-primary" id="folio-submit">Generate demo folio code</button>
        <div id="folio-result" role="status" tabindex="-1"></div>
      </form>
    </dialog>`}function qe(){return`<div class="hm" data-demo="halide-margin-press">
    <p class="hm-banner" role="note">Demo disclosure · Fabricated fixtures. Nothing on this page is billed.</p>
    <div class="hm-wrap">
      <header class="hm-bar">
        <a class="hm-mark" href="#launch-heading">Halide Margin<span>Darkroom print house · demo</span></a>
        <nav aria-label="Page">
          <a href="#launch">Launch</a>
          <a href="#essay">Note</a>
          <a href="#bundles">Releases</a>
          <a href="#inspect">Sheet</a>
          <a href="#edition">Edition</a>
          <a href="#book">Book</a>
          <button type="button" class="hm-btn hm-btn-primary" data-action="folio">Request a folio</button>
        </nav>
      </header>
      <main>
      <section id="launch" class="hm-hero" aria-labelledby="launch-heading">
        <div class="hm-hero-copy">
          <p class="hm-kicker"><span class="hm-lamp" aria-hidden="true"></span> Darkroom monograph · Edition launch</p>
          <h1 id="launch-heading">Night Proofs</h1>
          <p class="hm-lede">Monograph 07 from the Margin Quay darkroom. Compare the contact folio, the casebound book, and the archival wall edition, then inspect any silver-gelatin plate under the 2.4× loupe.</p>
          <p id="hm-hero-price" class="hm-hero-price"></p>
          <div class="hm-hero-actions">
            <a class="hm-btn hm-btn-primary" href="#inspect">Inspect the edition</a>
            <a class="hm-btn" href="#bundles">Compare the three releases</a>
          </div>
          <dl class="hm-facts">
            <div><dt>Imprint</dt><dd>Margin Quay</dd></div>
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
        <p class="hm-kicker">From the darkroom</p>
        <h2 id="essay-heading">A note before the releases</h2>
        <blockquote class="hm-pull"><p>The contact sheet is the record. Under warm safelight and 310 gsm baryta, every shadow earns its grain.</p></blockquote>
        <p class="hm-intro">Night Proofs is monograph 07 from Margin Quay, Studio 4. Eight darkroom studies span four exhibition rooms, paired with an interactive press ticket and local acquisition folio.</p>
      </section>
      <section id="bundles" class="hm-section" aria-labelledby="bundles-heading">
        <p class="hm-kicker">Three releases</p>
        <h2 id="bundles-heading">Choose how the monograph leaves the house</h2>
        <p class="hm-intro">Compare the reading folio, the casebound book, and the framed archival wall edition configured from the darkroom press ticket below.</p>
        <div class="hm-bundles">${De()}</div>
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
              <p id="hm-loupe-help" class="hm-note">Move the pointer or focus the plate and use the arrow keys to shift the inspection circle. Hold Shift for wider steps.</p>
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
            <p class="hm-kicker hm-kicker-light">Simulated</p>
            <h2 id="ticket-heading">Press ticket</h2>
            <div id="hm-ticket"></div>
          </aside>
        </div>
      </section>
      <section id="edition" class="hm-section" aria-labelledby="edition-heading">
        <p class="hm-kicker">Archive</p>
        <h2 id="edition-heading">Edition availability</h2>
        <p class="hm-intro">Edition counts are demo fixtures. Checking a session hold updates this browser only and can be released at any time.</p>
        <div id="hm-ledger"></div>
      </section>
      <section id="book" class="hm-section" aria-labelledby="book-heading">
        <p class="hm-kicker">Monograph</p>
        <h2 id="book-heading">In the book</h2>
        <div class="hm-chapters">
          <details>
            <summary>Quay, before the lamps</summary>
            <p>The opening sequence at Margin Quay, written for this monograph. It is not a quotation from a published book.</p>
          </details>
          <details>
            <summary>What the fixer keeps</summary>
            <p>A note on toning chemistry, wash times, and the archival paper stocks paired on the press ticket.</p>
          </details>
          <details>
            <summary>Contacts, not crops</summary>
            <p>The contact sheet preserves the full negative rebate while the 2.4× loupe inspects local highlight and shadow density.</p>
          </details>
          <details>
            <summary>A note on edition size</summary>
            <p>Edition counts are fixtures. A session hold changes this browser only and does not constitute a sale.</p>
          </details>
        </div>
        <p class="hm-intro">These chapter titles belong to the fabricated monograph. Open one to read the note that sits under it.</p>
      </section>
      </main>
      <footer class="hm-footer" id="colophon">
        <p class="hm-kicker">Colophon</p>
        <h2>Margin Quay, Studio 4</h2>
        <dl class="hm-facts">
          <div><dt>House</dt><dd>Halide Margin, a fabricated darkroom print house.</dd></div>
          <div><dt>Imprint</dt><dd>Margin Quay, Studio 4. The quay, the dye works, and the visiting hours are fictional.</dd></div>
          <div><dt>Monograph</dt><dd>Night Proofs, 96 pages. Folio codes stay on this page.</dd></div>
          <div><dt>This page</dt><dd>A demo launch page for a darkroom print archive. It does not sell prints or take payment.</dd></div>
        </dl>
      
<div class="demo-disclosure-note">Halide Margin is a fabricated demo brand. Exhibition plates are local WebP visual assets bundled offline. Prices, editions, and folio codes are simulated fixtures. This page does not sell prints or take payment.</div>
</footer>
    </div>
    ${Oe()}
  </div>`}function ye(e,t,n){return`<div class="hm-tabs" role="tablist" aria-label="${n==="room"?"Exhibition rooms":"Series"}">
    ${e.map(s=>{const d=s.id===t,m=n==="room"?`data-room="${s.id}"`:`data-series="${s.id}"`;return`<button type="button" class="hm-tab" role="tab" id="${n}-tab-${s.id}" ${m} aria-selected="${d?"true":"false"}" tabindex="${d?"0":"-1"}" aria-controls="hm-sheet">${l(s.label)}</button>`}).join("")}
  </div>`}function Re(e,t){if(e.edition-e.held<=0)return`<p class="hm-ticket-note">The fixture edition of ${l(e.negative)} is fully held. A folio for this plate is marked waitlist. This session cannot hold another proof.</p>`;const o=ne(e,t),s=he(t,e.id)>0,d=s?`This session holds one proof. ${o} remain open of ${e.edition}.`:`${o} open of ${e.edition}. Checking this marks one proof held in this browser only.`;return`<label class="hm-choice">
      <input type="checkbox" id="hold-session" ${s?"checked":""} />
      <span><strong>Session hold</strong><br />${l(d)}</span>
    </label>
    <button type="button" class="hm-btn hm-btn-ghost" id="release-holds" data-action="release">Release session holds</button>`}function ze(e){const t=z(e),n=te(e.bundle),o=_(e,t),s=Z(e.paper),d=ee(e.frame),m=o.lines.map(c=>`<li><span>${l(c.label)}</span><span>${E(c.cents)}</span></li>`).join(""),k=t&&!o.includesPrint?`<p class="hm-ticket-note">This release stays at ${E(o.totalCents)}. The wall edition with ${l(s.label)} and ${l(d.label)} would be ${E(we(t,e))}.</p>`:"",g=t?`${t.negative} · ${t.title}`:"No plate in this room and series";return`<p class="hm-ticket-plate">${l(g)}</p>
    <p class="hm-ticket-note">Release on the ticket: ${l(n.label)}. Change it in the three releases above.</p>
    <fieldset>
      <legend>Paper stock</legend>
      ${W.map(c=>{const f=c.adderCents===0?"Included":`+ ${E(c.adderCents)}`;return`<label class="hm-choice">
          <input type="radio" name="paper" id="paper-${c.id}" value="${c.id}" ${e.paper===c.id?"checked":""} />
          <span><strong>${l(c.label)}</strong> · ${f}<br /><span class="hm-choice-detail">${l(c.detail)}</span></span>
        </label>`}).join("")}
    </fieldset>
    <fieldset>
      <legend>Frame</legend>
      ${G.map(c=>{const f=c.adderCents===0?"Included":`+ ${E(c.adderCents)}`;return`<label class="hm-choice">
          <input type="radio" name="frame" id="frame-${c.id}" value="${c.id}" ${e.frame===c.id?"checked":""} />
          <span><strong>${l(c.label)}</strong> · ${f}<br /><span class="hm-choice-detail">${l(c.detail)}</span></span>
        </label>`}).join("")}
    </fieldset>
    ${k}
    <ul class="hm-lines">${m}</ul>
    <p class="hm-total"><span>Total</span><span>${E(o.totalCents)}</span></p>
    ${t?Re(t,e):""}
    <div class="hm-ticket-actions">
      <button type="button" class="hm-btn hm-btn-ghost" data-action="notes" ${t?"":"disabled"}>Plate notes</button>
      <button type="button" class="hm-btn hm-btn-lamp" data-action="folio" ${t?"":"disabled"}>Request a folio</button>
    </div>`}function je(e){return`<dl class="hm-meta">${[["Negative",e.negative],["Room",de(e.room)],["Series",J(e.series)],["Exposure",e.exposure],["Chemistry",e.chemistry],["Sheet",e.size],["Date",e.fixtureDate],["Print study",E(e.baseCents)]].map(([n,o])=>`<div><dt>${l(n)}</dt><dd>${l(o)}</dd></div>`).join("")}</dl>`}function R(e,t){const n=document.getElementById("hm-stage"),o=document.getElementById("hm-loupe"),s=document.getElementById("hm-loupe-inner"),d=document.getElementById("hm-loupe-readout"),m=document.getElementById("hm-loupe-live");if(!n||!o||!s||!d||!m)return;const k=z(e);if(!k||n.classList.contains("is-empty")){o.hidden=!0,d.textContent="No plate under the loupe.";return}const g=n.clientWidth,c=n.clientHeight;if(g<20||c<20)return;o.hidden=!1;const f=Math.round(Math.min(156,Math.max(96,g*.36))),u=2.4,p=e.nx*g,$=e.ny*c,b=Math.min(Math.max(p-f/2,0),g-f),A=Math.min(Math.max($-f/2,0),c-f);o.style.width=`${f}px`,o.style.height=`${f}px`,o.style.left=`${b}px`,o.style.top=`${A}px`,s.style.width=`${g*u}px`,s.style.height=`${c*u}px`,s.style.left=`${f/2-p*u}px`,s.style.top=`${f/2-$*u}px`;const N=`Loupe ${Math.round(e.nx*100)}% across, ${Math.round(e.ny*100)}% down. Synthetic density ${Pe(k.seed,e.nx,e.ny)}. ${k.negative}.`;d.textContent=N,t&&(m.textContent=N)}function S(e){var r,a;const t=document.activeElement instanceof HTMLElement?document.activeElement.id:"";Ee(e);const n=z(e),o=document.getElementById("hm-hero-visual"),s=document.getElementById("hm-hero-caption"),d=document.getElementById("hm-hero-price");if(o&&(o.innerHTML=Se(n)),s&&(s.textContent=n?`${n.negative} · ${n.title} · Monograph 07 studio study`:"No plate in this filter."),d){const i=te(e.bundle),h=_(e,n);d.textContent=n?`${i.label} · ${E(h.totalCents)}`:`${i.label} · choose a plate`}const m=document.getElementById("hm-room-tabs"),k=document.getElementById("hm-series-tabs");m&&(m.innerHTML=ye(Q,e.room,"room")),k&&(k.innerHTML=ye(U,e.series,"series"));const g=document.getElementById("hm-filter-note");g&&(g.textContent=`${ue(e.room).note} ${pe(e.series).note}`);const c=document.getElementById("hm-live");c&&(c.textContent=Ae(e));const f=document.getElementById("hm-sheet"),u=ce(e);if(f)if(u.length===0){const i=ue(e.room).label,h=pe(e.series).label;f.innerHTML=`<p class="hm-empty" role="status">No plate in ${l(i)} belongs to ${l(h)}. Choose another room or series. The rest of the archive is unchanged.</p>`}else f.innerHTML=u.map(i=>{const h=i.id===e.plateId?"true":"false";return`<button type="button" class="hm-cell" id="plate-${i.id}" data-plate="${i.id}" aria-pressed="${h}">
            ${ae(i,"thumb")}
            <span class="hm-cell-neg">${l(i.negative)}</span>
            <span class="hm-cell-title">${l(i.title)}</span>
            <span class="hm-cell-price">Print study ${l(E(i.baseCents))}</span>
          </button>`}).join("");const p=document.getElementById("hm-stage"),$=document.getElementById("hm-stage-plate"),b=document.getElementById("hm-loupe-inner"),A=document.getElementById("hm-plate-meta");p&&$&&b&&(n?(p.classList.remove("is-empty"),$.innerHTML=ae(n,"stage"),b.innerHTML=ae(n,"loupe")):(p.classList.add("is-empty"),$.innerHTML='<p class="hm-stage-empty">The loupe rests until a plate is on the sheet.</p>',b.innerHTML="")),A&&(A.innerHTML=n?je(n):"");const N=document.getElementById("hm-ticket");N&&(N.innerHTML=ze(e));const V=document.getElementById("hm-ledger");V&&(V.innerHTML=`<ul class="hm-ledger">${Y.map(i=>{const h=ne(i,e),y=he(e,i.id)>0?" · Session hold":"";return`<li class="hm-ledger-item">
        <p class="hm-ledger-neg">${l(i.negative)}</p>
        <div class="hm-ledger-copy">
          <p class="hm-ledger-title">${l(i.title)}</p>
          <p class="hm-ledger-meta">${l(de(i.room))} · ${l(J(i.series))}${l(y)}</p>
          <p class="hm-ledger-meta">Print study ${l(E(i.baseCents))}</p>
        </div>
        <p class="hm-ledger-count">${h} open of ${i.edition}</p>
        <button type="button" class="hm-btn hm-btn-small" id="ledger-${i.id}" data-plate="${i.id}" data-scroll="inspect">Inspect</button>
      </li>`}).join("")}</ul>`);for(const i of X){const h=document.getElementById(`bundle-${i.id}`);h&&h.setAttribute("aria-pressed",e.bundle===i.id?"true":"false")}const j=document.getElementById("bundle-price-wall");j&&(j.textContent=n?`From ${E(we(n,e))}`:"Choose a plate"),R(e,!1),t&&((r=document.activeElement)==null?void 0:r.id)!==t&&((a=document.getElementById(t))==null||a.focus())}function ve(e,t){const n=ne(e,t),o=_(t,e),d=Y.filter(m=>m.series===e.series).map(m=>`<button type="button" class="hm-btn hm-btn-small" data-plate="${l(m.id)}" aria-current="${m.id===e.id?"true":"false"}">${l(m.negative)}</button>`).join("");return`<p class="hm-dossier-kicker">${l(e.negative)} · ${l(J(e.series))}</p>
    <p class="hm-catalogue">${l(e.title)}. ${l(e.exposure)}. ${l(e.chemistry)}</p>
    <dl class="hm-meta">
      <div><dt>Room</dt><dd>${l(de(e.room))}</dd></div>
      <div><dt>Exposure</dt><dd>${l(e.exposure)}</dd></div>
      <div><dt>Chemistry</dt><dd>${l(e.chemistry)}</dd></div>
      <div><dt>Sheet size</dt><dd>${l(e.size)}</dd></div>
      <div><dt>Fixture date</dt><dd>${l(e.fixtureDate)}</dd></div>
      <div><dt>Open</dt><dd>${n} of ${e.edition}</dd></div>
      <div><dt>Print study</dt><dd>${E(e.baseCents)}</dd></div>
      <div><dt>This release</dt><dd>${E(o.totalCents)}</dd></div>
    </dl>
    <p>Exhibition plates are bundled local WebP studies for this fabricated darkroom demonstration. Nothing on this page is a real print for sale.</p>
    <nav class="hm-kin" aria-label="Plates in this series">
      <p class="hm-kicker">In ${l(J(e.series))}</p>
      <div class="hm-kin-row">${d}</div>
    </nav>`}function Qe(e,t,n){if(t<=0)return null;switch(n){case"ArrowRight":return(e+1)%t;case"ArrowLeft":return(e-1+t)%t;case"Home":return 0;case"End":return t-1;default:return null}}function Ue(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}function H(e,t){const n=e.elements.namedItem(t);return n instanceof HTMLInputElement||n instanceof HTMLSelectElement?n.value:""}function We(e,t){const n=document.getElementById("hm-dossier"),o=document.getElementById("hm-folio"),s=document.getElementById("folio-form");if(!(n instanceof HTMLDialogElement)||!(o instanceof HTMLDialogElement))throw new Error("Halide Margin dialogs are missing.");if(!(s instanceof HTMLFormElement))throw new Error("Halide Margin folio form is missing.");let d=null,m=!1;const k=r=>{var i;const a=document.activeElement;m=!0,n.open&&r!==n&&n.close(),o.open&&r!==o&&o.close(),m=!1,a instanceof HTMLElement&&(d=a),r.open||r.showModal(),(i=r.querySelector("[data-autofocus]"))==null||i.focus()},g=()=>{m||!n.open&&!o.open&&(d==null||d.focus())};n.addEventListener("close",g),o.addEventListener("close",g),be(n),be(o);const c=()=>{const r=document.getElementById("folio-quote");if(!r)return;const a=O(H(s,"plate")),i=H(s,"paper"),h=H(s,"frame");if(!a||!ie(i)||!se(h)){r.textContent="";return}const y={...t,plateId:a.id,paper:i,frame:h},C=_(y,a);r.textContent=`${a.negative} on the current release would total ${E(C.totalCents)}. Generating a code does not reserve the plate.`},f=()=>{const r=z(t),a=document.getElementById("folio-plate"),i=document.getElementById("folio-paper"),h=document.getElementById("folio-frame"),y=document.getElementById("folio-hold");a instanceof HTMLSelectElement&&r&&(a.value=r.id),i instanceof HTMLSelectElement&&(i.value=t.paper),h instanceof HTMLSelectElement&&(h.value=t.frame),y instanceof HTMLInputElement&&(y.checked=r?(t.holds[r.id]??0)>0:!1);const C=document.getElementById("folio-error");C&&(C.textContent=""),c()},u=()=>{const r=z(t),a=document.getElementById("dossier-body"),i=document.getElementById("dossier-title");!r||!a||!i||(i.textContent=r.title,a.innerHTML=ve(r,t),k(n))},p=()=>{f(),k(o)},$=r=>{const a=O(r);a&&(t.plateId=a.id,ce(t).some(i=>i.id===a.id)||(t.room="all",t.series="all"))};e.addEventListener("click",r=>{var B,F,M;const a=r.target;if(!(a instanceof Element))return;const i=a.closest("[data-action]"),h=i==null?void 0:i.dataset.action;if(h==="close"){const x=i==null?void 0:i.closest("dialog");x instanceof HTMLDialogElement&&window.setTimeout(()=>{x.isConnected&&x.open&&x.close()},0);return}const y=a.closest('[role="tab"]');if(y){const x=y.dataset.room,v=y.dataset.series;x&&fe(x)&&(t.room=x),v&&ge(v)&&(t.series=v),S(t),(B=document.getElementById(y.id))==null||B.focus();return}if(h==="notes"){u();return}if(h==="folio"){p();return}if(h==="release"){t.holds={},S(t);return}const C=a.closest("[data-bundle]"),T=C==null?void 0:C.dataset.bundle;if(T&&Ce(T)){t.bundle=T,S(t);return}const I=a.closest("[data-plate]"),w=I==null?void 0:I.dataset.plate;if(w){if(t.plateId=w,S(t),n.open){const x=O(w),v=document.getElementById("dossier-body");x&&v&&(v.innerHTML=ve(x,t),(F=v.querySelector(`[data-plate="${CSS.escape(w)}"]`))==null||F.focus())}(I==null?void 0:I.dataset.scroll)==="inspect"&&((M=document.getElementById("inspect"))==null||M.scrollIntoView({behavior:Ue()?"auto":"smooth",block:"start"}))}}),e.addEventListener("change",r=>{const a=r.target;if(a instanceof HTMLInputElement&&a.name==="paper"&&ie(a.value)){t.paper=a.value,S(t);return}if(a instanceof HTMLInputElement&&a.name==="frame"&&se(a.value)){t.frame=a.value,S(t);return}if(a instanceof HTMLInputElement&&a.id==="hold-session"){const i=z(t);if(!i)return;const h={...t.holds};a.checked?h[i.id]=1:delete h[i.id],t.holds=h,S(t);return}a instanceof HTMLSelectElement&&a.form===s&&c(),a instanceof HTMLInputElement&&a.form===s&&a.id==="folio-hold"&&c()}),e.addEventListener("keydown",r=>{var M,x;const a=r.target;if(!(a instanceof HTMLElement))return;if(a.id==="hm-stage"){const v=r.shiftKey?.12:.04;let P=!0;if(r.key==="ArrowLeft"?t.nx=Math.max(0,t.nx-v):r.key==="ArrowRight"?t.nx=Math.min(1,t.nx+v):r.key==="ArrowUp"?t.ny=Math.max(0,t.ny-v):r.key==="ArrowDown"?t.ny=Math.min(1,t.ny+v):P=!1,!P)return;r.preventDefault(),R(t,!0);return}const i=a.closest('[role="tab"]');if(i){const v=i.closest('[role="tablist"]');if(!v)return;const P=[...v.querySelectorAll('[role="tab"]')],K=Qe(P.indexOf(i),P.length,r.key);if(K===null)return;const D=P[K];if(!D)return;r.preventDefault();const q=D.dataset.room,oe=D.dataset.series;q&&fe(q)&&(t.room=q),oe&&ge(oe)&&(t.series=oe),S(t),(M=document.getElementById(D.id))==null||M.focus();return}const h=a.closest(".hm-cell");if(!h)return;const y=document.getElementById("hm-sheet");if(!y)return;const C=[...y.querySelectorAll(".hm-cell")],T=C.indexOf(h);if(T<0)return;const I=getComputedStyle(y).gridTemplateColumns.split(" ").filter(v=>v.length>0).length||1;let w=T;if(r.key==="ArrowLeft")w=T-1;else if(r.key==="ArrowRight")w=T+1;else if(r.key==="ArrowUp")w=T-I;else if(r.key==="ArrowDown")w=T+I;else return;const B=C[w];if(!B||w<0||w>=C.length)return;const F=B.dataset.plate;F&&(r.preventDefault(),t.plateId=F,S(t),(x=document.getElementById(B.id))==null||x.focus())}),s.addEventListener("submit",r=>{var D;r.preventDefault();const a=document.getElementById("folio-error"),i=document.getElementById("folio-result"),h=H(s,"name"),y=H(s,"email"),C=Fe(h,y);if(a&&(a.textContent=C),C){i&&(i.textContent="");return}const T=H(s,"plate"),I=H(s,"paper"),w=H(s,"frame"),B=document.getElementById("folio-hold"),F=B instanceof HTMLInputElement&&B.checked,M=O(T);if(!M||!ie(I)||!se(w)){a&&(a.textContent="Choose a plate, a paper, and a frame.");return}const x=M.edition-M.held,v=F&&x>0?1:0;if(v===1)t.holds={...t.holds,[M.id]:1};else{const q={...t.holds};delete q[M.id],t.holds=q}t.paper=I,t.frame=w,$(M.id);const P=He({name:h,institution:H(s,"institution"),email:y,plateId:M.id,paperId:I,frameId:w,bundleId:t.bundle,hold:v}),K=P.endsWith("-W");i&&(i.innerHTML=`<p class="hm-code">${P}</p>
        <p>${K?"Marked waitlist because the fixture edition is fully held. ":""}Same name, institution, reply address, plate, paper, frame, release, and session hold reproduce this code. Simulated acquisition folio. Halide Margin is a fabricated demo brand. This code is not a reservation, an invoice, or a payment.</p>
        <ol class="hm-receipt">
          <li>The code names this folio. It is not an order number.</li>
          <li>The release and the session hold stay in this browser.</li>
          <li>Nothing is sent to a gallery, and nothing is charged.</li>
        </ol>`),S(t),(D=document.getElementById("folio-result"))==null||D.focus()});const b=document.getElementById("hm-stage");if(b){const r=i=>{const h=b.getBoundingClientRect();h.width<=0||h.height<=0||(t.nx=Math.min(1,Math.max(0,(i.clientX-h.left)/h.width)),t.ny=Math.min(1,Math.max(0,(i.clientY-h.top)/h.height)))};b.addEventListener("pointerdown",i=>{b.focus(),r(i),R(t,!1)}),b.addEventListener("pointermove",i=>{(i.pointerType==="mouse"||i.buttons>0)&&(r(i),R(t,!1))}),b.addEventListener("pointerup",i=>{r(i),R(t,!0)}),new ResizeObserver(()=>R(t,!1)).observe(b)}const N=["launch","essay","bundles","inspect","edition","book"].map(r=>document.getElementById(r)).filter(r=>r instanceof HTMLElement),V=[...e.querySelectorAll('nav[aria-label="Page"] a[href^="#"]')],j=r=>{for(const a of V)a.getAttribute("href")===`#${r}`?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current")};if(N.length>0){const r=new IntersectionObserver(a=>{const i=a.filter(h=>h.isIntersecting).sort((h,y)=>y.intersectionRatio-h.intersectionRatio)[0];i&&j(i.target.id)},{rootMargin:"-20% 0px -55% 0px",threshold:[.1,.25,.5]});for(const a of N)r.observe(a);j("launch")}S(t)}const me=document.querySelector("#app");if(!me)throw new Error("Halide Margin mount node #app is missing.");me.innerHTML=qe();We(me,xe());
