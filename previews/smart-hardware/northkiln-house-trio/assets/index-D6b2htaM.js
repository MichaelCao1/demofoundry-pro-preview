(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))o(l);new MutationObserver(l=>{for(const i of l)if(i.type==="childList")for(const b of i.addedNodes)b.tagName==="LINK"&&b.rel==="modulepreload"&&o(b)}).observe(document,{childList:!0,subtree:!0});function a(l){const i={};return l.integrity&&(i.integrity=l.integrity),l.referrerPolicy&&(i.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?i.credentials="include":l.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function o(l){if(l.ep)return;l.ep=!0;const i=a(l);fetch(l.href,i)}})();const le=1,pe=8,_=3,G=140,D="Bench Link",he="Northkiln is a demo hardware launch; all instrument specs, kit totals, and saved notes stay local with no checkout or billing.",E=[{id:"hearth",name:"Hearth",epithet:"Room climate puck",role:"Climate log for one room.",baseDollars:186,sensors:"Temperature, humidity, room-air index",cellLife:"14 months (coin cell)",cellFact:"14-month cell",mass:"142 g",ingress:"Splash-resistant",span:"84 × 28 mm",mounts:["shelf","stand"],powers:["cell","mains"],formNote:"Ceramic-glazed 84 × 28 mm puck (142 g) with adhesive shelf plate included; optional oiled oak stand and USB-C dock.",sensorNote:"Logs room temperature, relative humidity, and a composite room-air index.",powerNote:"Ships with a 14-month coin cell; optional USB-C mains dock provides continuous shelf power."},{id:"lintel",name:"Lintel",epithet:"Frame contact bar",role:"Door or sash contact.",baseDollars:74,sensors:"Magnetic contact, ambient light",cellLife:"22 months (coin cell)",cellFact:"22-month cell",mass:"38 g",ingress:"Indoor frame",span:"148 × 18 mm",mounts:["screw"],powers:["cell"],formNote:"Slim 148 × 18 mm bar (38 g) fastening with two screws along the strike side of a door or sash.",sensorNote:"Tracks open/closed magnetic contact state alongside an ambient-light photodiode.",powerNote:"Coin-cell only (22-month rated life) to keep moving door and sash frames cable-free."},{id:"wick",name:"Wick",epithet:"Carried air reader",role:"Portable room-to-room reader.",baseDollars:228,sensors:"Temperature, humidity, room-air index",cellLife:"9 months (coin cell)",cellFact:"9-month cell",mass:"96 g",ingress:"Pocket-rated",span:"162 × 28 mm",mounts:["shelf","stand"],powers:["cell","mains"],formNote:"Handheld 162 × 28 mm reader (96 g) with an integrated pocket clip and optional freestanding oak stand.",sensorNote:"Measures temperature, relative humidity, and room-air index as you move between spaces.",powerNote:"Runs up to 9 months on a coin cell and rests in an optional USB-C cradle between checks."}],j=[{id:"bone",name:"Bone glaze",dollars:0},{id:"copper",name:"Copper wash",dollars:28},{id:"iron",name:"Night iron",dollars:16}],K=[{id:"cell",name:"Coin cell",dollars:0,detail:"Included with each instrument."},{id:"mains",name:"Mains dock",dollars:22,detail:"USB-C dock for Hearth or cradle for Wick (not offered on Lintel)."}],U=[{id:"shelf",name:"Shelf plate",dollars:0,detail:"Adhesive shelf plate (pocket clip on Wick)."},{id:"screw",name:"Screw plate",dollars:0,detail:"Two-screw frame plate (Lintel only)."},{id:"stand",name:"Oak stand",dollars:36,detail:"Freestanding oak stand for Hearth or Wick."}],ue=[{id:"entry",name:"Entry note",summary:"1 Lintel in bone glaze with coin cell and screw mount.",benchLink:!1,lines:[{modelId:"lintel",finishId:"bone",powerId:"cell",mountId:"screw",quantity:1}]},{id:"pair",name:"Room pair",summary:"Hearth on oak stand and Lintel on frame in copper wash, plus Bench Link.",benchLink:!0,lines:[{modelId:"hearth",finishId:"copper",powerId:"cell",mountId:"stand",quantity:1},{modelId:"lintel",finishId:"copper",powerId:"cell",mountId:"screw",quantity:1}]},{id:"air",name:"Air round",summary:"Portable Wick and mains-docked Hearth in night iron, plus Bench Link.",benchLink:!0,lines:[{modelId:"wick",finishId:"iron",powerId:"cell",mountId:"shelf",quantity:1},{modelId:"hearth",finishId:"iron",powerId:"mains",mountId:"stand",quantity:1}]}],fe=[{index:"01",title:"Shelf placement",body:"Set Hearth on an interior shelf away from direct sunlight and kitchen steam."},{index:"02",title:"Strike-side frame",body:"Fasten Lintel to the door or sash strike jamb, clear of the swinging edge."},{index:"03",title:"Carry and dock",body:"Move Wick room to room for spot checks and return it to the optional USB-C cradle."}],z=[{id:"form",label:"Form"},{id:"sensors",label:"Sensors"},{id:"power",label:"Power"}];function W(e,t){const a=e[0];if(a===void 0)throw new Error(`Northkiln catalog is missing ${t}.`);return a}function w(e){return E.find(t=>t.id===e)??W(E,"a model")}function V(e){return j.find(t=>t.id===e)??W(j,"a finish")}function ke(e){return K.find(t=>t.id===e)??W(K,"a power option")}function be(e){return U.find(t=>t.id===e)??W(U,"a mount")}function ye(e,t){let a=!1;const o=f=>{const s=e.getBoundingClientRect();return f.clientX<s.left||f.clientX>s.right||f.clientY<s.top||f.clientY>s.bottom};let l=!1,i=!1;const b=f=>{const s=e;if(!(s instanceof HTMLElement))return!1;const n=f.target;if(n instanceof Node&&s.contains(n)&&n!==s)return!1;const c=s.getBoundingClientRect(),u=f.clientX<c.left||f.clientX>c.right||f.clientY<c.top||f.clientY>c.bottom;return n===s?u:u||n===e||n instanceof Node&&e.contains(n)&&!s.contains(n)},L=()=>{window.setTimeout(()=>{e.isConnected&&e.open&&e.close()},0)},y=f=>{a=o(f),l=!0,i=b(f)},x=f=>{a&&o(f)&&L()},T=f=>{if(f.detail===0){l=!1,i=!1;return}const s=b(f),n=l,c=l&&!i;l=!1,i=!1,!c&&(!s||n||L())};return(!e.hasAttribute("closedby")||e.getAttribute("closedby")==="any")&&(e.setAttribute("closedby","closerequest"),"closedBy"in e&&(e.closedBy="closerequest")),e.addEventListener("pointerdown",y),e.addEventListener("pointerup",x),e.addEventListener("click",T),()=>{e.removeEventListener("pointerdown",y),e.removeEventListener("pointerup",x),e.removeEventListener("click",T)}}const ge=""+new URL("northkiln-glaze-detail-xiVJQR5h.webp",import.meta.url).href,we=""+new URL("northkiln-trio-hero-CbPP_Wli.webp",import.meta.url).href;function ve(e){return Number.isFinite(e)?Math.min(pe,Math.max(le,Math.floor(e))):le}function v(e){const t=Number.isFinite(e)?Math.round(e):0,a=Math.abs(t).toString().replace(/\B(?=(\d{3})+(?!\d))/g,",");return t<0?`-$${a}`:`$${a}`}function B(e){const t=w(e.modelId),a=V(e.finishId),o=t.powers.find(i=>i===e.powerId)??t.powers[0],l=t.mounts.find(i=>i===e.mountId)??t.mounts[0];if(o===void 0||l===void 0)throw new Error(`Northkiln catalog entry ${t.id} is missing power or mount.`);return{modelId:t.id,finishId:a.id,powerId:o,mountId:l,quantity:ve(e.quantity)}}function $e(e){const t=w(e.modelId),a=V(e.finishId),o=ke(e.powerId),l=be(e.mountId),i=t.baseDollars+a.dollars+o.dollars+l.dollars;return{...e,modelName:t.name,finishName:a.name,powerName:o.name,mountName:l.name,unitDollars:i,lineDollars:i*e.quantity}}function O(e){const t=e.lines.map(i=>$e(B(i))),a=t.reduce((i,b)=>i+b.lineDollars,0),o=e.benchLink===!0,l=o?G:0;return{lines:t,benchLink:o,benchDollars:l,instrumentsDollars:a,totalDollars:a+l}}function Ie(e){const t=e.lines.map(o=>`${o.quantity} × ${o.modelName}, ${o.finishName}, ${o.powerName}, ${o.mountName} — ${v(o.lineDollars)}`),a=e.benchLink?`${D} — ${v(e.benchDollars)}`:`${D} — not included`;return["Northkiln kit note","Local note only — not an order and no payment was taken.",...t,a,`Kit total — ${v(e.totalDollars)}`].join(`
`)}function d(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function J(e){return e===0?"Included":`+${v(e)}`}function Le(){return`<svg class="nk-mark" viewBox="0 0 32 32" width="28" height="28" aria-hidden="true" focusable="false">
    <rect width="32" height="32" fill="#0E1412"/>
    <path d="M7 25V15a9 9 0 0 1 18 0v10" fill="none" stroke="#C56A3A" stroke-width="2"/>
    <path d="M12 25v-6h8v6" fill="none" stroke="#F2F6F4" stroke-width="1.5"/>
  </svg>`}function Se(){return`<div class="nk-stage-frame">
      <img
        class="nk-stage-photo"
        src="${d(we)}"
        alt="Northkiln house trio on obsidian slate: matte bone-glazed Hearth climate puck on an oak stand, brushed copper-wash Lintel frame bar, and night-iron Wick handheld air reader"
        width="1280"
        height="714"
        fetchpriority="high"
      />
    </div>
    <ul class="nk-stage-index" aria-hidden="true">
      <li data-slot="hearth">01 · Hearth (left)</li>
      <li data-slot="lintel">02 · Lintel (center)</li>
      <li data-slot="wick">03 · Wick (right)</li>
    </ul>`}function qe(e){return E.map(t=>{const a=t.id===e.modelId?"checked":"";return`<label class="nk-choice">
      <input type="radio" name="model" value="${t.id}" ${a} />
      <span class="nk-grow">
        <span class="nk-choice-name">${d(t.name)}</span>
        <span class="nk-quiet">${d(t.epithet)}</span>
      </span>
      <span class="nk-money">${v(t.baseDollars)}</span>
    </label>`}).join("")}function Ne(e){return j.map(t=>{const a=t.id===e.finishId?"checked":"";return`<label class="nk-swatch">
      <input type="radio" name="finish" value="${t.id}" ${a} />
      <span class="nk-chip" data-finish="${t.id}" aria-hidden="true"></span>
      <span>${d(t.name)}<span class="nk-delta">${J(t.dollars)}</span></span>
    </label>`}).join("")}function Ce(e){return K.map(t=>{const a=w(e.modelId).powers.includes(t.id),o=t.id===e.powerId?"checked":"",l=a?"":"disabled";return`<label class="nk-choice">
      <input type="radio" name="power" value="${t.id}" ${o} ${l} />
      <span class="nk-grow">
        <span class="nk-choice-name">${d(t.name)}</span>
        <span class="nk-quiet">${d(t.detail)}</span>
      </span>
      <span class="nk-money">${J(t.dollars)}</span>
    </label>`}).join("")}function Ee(e){return U.map(t=>{const a=w(e.modelId).mounts.includes(t.id),o=t.id===e.mountId?"checked":"",l=a?"":"disabled";return`<label class="nk-choice">
      <input type="radio" name="mount" value="${t.id}" ${o} ${l} />
      <span class="nk-grow">
        <span class="nk-choice-name">${d(t.name)}</span>
        <span class="nk-quiet">${d(t.detail)}</span>
      </span>
      <span class="nk-money">${J(t.dollars)}</span>
    </label>`}).join("")}function xe(e,t,a){return`${e.map((i,b)=>{const L=w(i.modelId),y=i.id===t?"true":"false",x=e.length<=1?"disabled":"";return`<div class="nk-line">
        <button type="button" data-line-id="${d(i.id)}" aria-pressed="${y}">
          ${b+1} · ${d(L.name)} × ${i.quantity}
        </button>
        <button type="button" data-remove="${d(i.id)}" ${x} aria-label="Remove ${d(L.name)} line ${b+1}">Remove</button>
      </div>`}).join("")}
    <button type="button" id="nk-add" ${a?"disabled":""}>Add an instrument</button>
    <p class="nk-help">Up to ${_} lines per kit.</p>`}function Ae(e){const t=e.lines.map(o=>{const l=`${o.quantity} × ${o.modelName}, ${o.finishName}, ${o.powerName}, ${o.mountName}`;return`<li><span>${d(l)}</span><span>${v(o.lineDollars)}</span></li>`}).join(""),a=e.benchLink?v(e.benchDollars):"Not included";return`${t}<li><span>${d(D)}</span><span>${a}</span></li>`}function Me(){return`<table class="nk-recipes">
    <caption>Loading a preset replaces current kit lines.</caption>
    <thead>
      <tr>
        <th scope="col">Recipe</th>
        <th scope="col">Holds</th>
        <th scope="col">Kit total</th>
        <th scope="col"><span class="nk-sr">Load</span></th>
      </tr>
    </thead>
    <tbody>${ue.map(t=>{const a=O({lines:t.lines,benchLink:t.benchLink}),o=t.lines.map(i=>{const b=B(i);return`${b.quantity} × ${w(b.modelId).name}`}).join(", "),l=t.benchLink?`${o}, ${D}`:o;return`<tr>
      <th scope="row">${d(t.name)}</th>
      <td data-label="Holds"><strong>${d(l)}</strong><span class="nk-quiet">${d(t.summary)}</span></td>
      <td data-label="Kit total" class="nk-money">${v(a.totalDollars)}</td>
      <td data-label="Ticket"><button type="button" data-recipe="${d(t.id)}">Load recipe</button></td>
    </tr>`}).join("")}</tbody>
  </table>`}function He(e){return`<table class="nk-matrix">
    <caption>Hardware specifications for Hearth, Lintel, and Wick.</caption>
    <thead>
      <tr>
        <th scope="col">Instrument</th>
        <th scope="col">Role</th>
        <th scope="col">Sensors</th>
        <th scope="col">Cell life</th>
        <th scope="col">Mass</th>
        <th scope="col">Ingress</th>
      </tr>
    </thead>
    <tbody>${E.map(a=>{const o=a.id===e;return`<tr data-model="${a.id}" ${o?'data-active="true"':""}>
      <th scope="row">${d(a.name)}<button type="button" data-stage="${d(a.id)}" aria-pressed="${o?"true":"false"}">${o?"Showing on the stage":"Show on the stage"}</button></th>
      <td data-label="Role">${d(a.role)}</td>
      <td data-label="Sensors">${d(a.sensors)}</td>
      <td data-label="Cell life">${d(a.cellLife)}</td>
      <td data-label="Mass">${d(a.mass)}</td>
      <td data-label="Ingress">${d(a.ingress)}</td>
    </tr>`}).join("")}</tbody>
  </table>`}function De(){return`<ol class="nk-steps">${fe.map(t=>`<li>
      <span class="nk-index">${d(t.index)}</span>
      <div>
        <h3>${d(t.title)}</h3>
        <p>${d(t.body)}</p>
      </div>
    </li>`).join("")}</ol>`}function Be(e){return z.map(t=>{const a=t.id===e;return`<button type="button" role="tab" id="tab-${t.id}" data-tab="${t.id}" aria-controls="panel-${t.id}" aria-selected="${a?"true":"false"}" tabindex="${a?"0":"-1"}">${d(t.label)}</button>`}).join("")}function Y(e,t){const a=w(e);return t==="form"?a.formNote:t==="sensors"?a.sensorNote:a.powerNote}function Te(e){const t=w(e.active.modelId),a=e.benchLink?"checked":"";return`<div class="nk-page">
    <header class="nk-header">
      <a class="nk-brand" href="#launch-heading">${Le()}<span>Northkiln</span></a>
      <nav class="nk-nav" aria-label="On this page">
        <a href="#family">Family</a>
        <a href="#recipes">Recipes</a>
        <a href="#compare">Compare</a>
        <a href="#ticket">Kit ticket</a>
      </nav>
      <p class="nk-sheet">Sheet NK-06</p>
    </header>
    <main>
      <div class="nk-launch">
        <section id="family" aria-labelledby="launch-heading">
          <p class="nk-kicker">Smart hardware · Product launch</p>
          <h1 id="launch-heading" tabindex="-1">Northkiln house trio</h1>
          <p class="nk-lede">Hearth, Lintel, and Wick: three ceramic-glazed home environmental sensors.</p>
          <p class="nk-jump"><a href="#ticket">Price a kit</a><a href="#compare">Compare the trio</a></p>
          <div class="nk-stage" id="nk-stage" data-model="${t.id}" data-finish="${e.active.finishId}">
            <figure class="nk-devices">
              ${Se()}
              <figcaption class="nk-stage-caption">
                <span class="nk-stage-glaze" aria-hidden="true"></span>
                <span id="nk-showing"></span>
              </figcaption>
            </figure>
            <dl class="nk-facts">
              <div><dt>Mass</dt><dd id="nk-mass">${d(t.mass)}</dd></div>
              <div><dt>Span</dt><dd id="nk-span">${d(t.span)}</dd></div>
              <div><dt>Cell</dt><dd id="nk-cell">${d(t.cellFact)}</dd></div>
            </dl>
            <div class="nk-tabs" role="tablist" aria-label="Instrument notes">
              ${Be(e.tab)}
            </div>
            <div class="nk-panel" id="panel-form" role="tabpanel" aria-labelledby="tab-form" ${e.tab==="form"?"":"hidden"}><p id="nk-form-note">${d(Y(t.id,"form"))}</p></div>
            <div class="nk-panel" id="panel-sensors" role="tabpanel" aria-labelledby="tab-sensors" ${e.tab==="sensors"?"":"hidden"}><p id="nk-sensor-note">${d(Y(t.id,"sensors"))}</p></div>
            <div class="nk-panel" id="panel-power" role="tabpanel" aria-labelledby="tab-power" ${e.tab==="power"?"":"hidden"}><p id="nk-power-note">${d(Y(t.id,"power"))}</p></div>
          </div>
        </section>
        <form id="ticket" class="nk-ticket" aria-labelledby="ticket-heading" autocomplete="off" novalidate>
          <div class="nk-ticket-head"><span>Kit ticket</span><span>NK-06</span></div>
          <div class="nk-ticket-body">
            <h2 id="ticket-heading">Build a kit</h2>
            <p class="nk-help">Configure per-piece glaze, power, and mount; optional ${d(D)} adds ${v(G)} once.</p>
            <div id="nk-lines" aria-label="Instruments in this kit"></div>
            <fieldset>
              <legend>Instrument</legend>
              ${qe(e.active)}
            </fieldset>
            <fieldset>
              <legend>Glaze</legend>
              <div class="nk-finishes">${Ne(e.active)}</div>
            </fieldset>
            <fieldset>
              <legend>Power</legend>
              ${Ce(e.active)}
            </fieldset>
            <fieldset>
              <legend>Mount</legend>
              ${Ee(e.active)}
            </fieldset>
            <div class="nk-qty">
              <label for="nk-qty">Quantity <span class="nk-help">(1–8)</span></label>
              <input id="nk-qty" name="quantity" type="number" inputmode="numeric" min="1" max="8" value="${e.active.quantity}" aria-describedby="nk-qty-error" />
              <p id="nk-qty-error" class="nk-field-error" hidden>Enter a whole number from 1 to 8.</p>
            </div>
            <label class="nk-choice nk-bench">
              <input id="nk-bench" type="checkbox" ${a} />
              <span class="nk-grow">
                <span class="nk-choice-name">${d(D)}</span>
                <span class="nk-quiet">Local shelf gateway bridging instruments in the kit.</span>
              </span>
              <span class="nk-money">${v(G)}</span>
            </label>
            <ul class="nk-breakdown" id="nk-breakdown"></ul>
            <p class="nk-total" aria-live="polite"><span>Kit total</span><strong id="nk-total"></strong></p>
            <button type="submit" class="nk-hold">Hold this kit</button>
            <p class="nk-help">Local note only — no order or payment is submitted.</p>
            <p id="nk-status" class="nk-status" role="status"></p>
          </div>
        </form>
      </div>
      <section id="recipes" aria-labelledby="recipes-heading">
        <h2 id="recipes-heading">Studio recipes</h2>
        <p>Preset sensor kits ready to load into the configurator.</p>
        ${Me()}
      </section>
      <section id="compare" aria-labelledby="compare-heading">
        <h2 id="compare-heading">Specification matrix</h2>
        <p>Compare specs or preview any instrument on stage.</p>
        ${He(e.active.modelId)}
      </section>
      <section id="placement" aria-labelledby="placement-heading">
        <h2 id="placement-heading">Placement guide</h2>
        <p>Recommended shelf, jamb, and cradle positions.</p>
        <div class="nk-placement-grid">
          ${De()}
          <figure class="nk-detail-plate">
            <img
              class="nk-detail-photo"
              src="${d(ge)}"
              alt="Daylight architectural close-up of the speckled bone-glazed Hearth puck on an oiled white oak stand beside a brushed copper-wash Lintel bar on a pale plaster shelf"
              width="960"
              height="717"
              loading="lazy"
              decoding="async"
            />
            <figcaption>Bone-glazed Hearth on oak stand beside copper-wash Lintel.</figcaption>
          </figure>
        </div>
      </section>
    </main>
    <footer class="nk-footer">
      <p>${d(he)}</p>
    </footer>
    <dialog id="nk-dialog" closedby="closerequest" aria-labelledby="nk-dialog-title">
      <h2 id="nk-dialog-title">Kit note</h2>
      <p>Saved in this tab only — no order or payment is submitted.</p>
      <textarea id="nk-note" readonly rows="10" aria-label="Kit note"></textarea>
      <div class="nk-dialog-actions">
        <button type="button" id="nk-copy">Copy note</button>
        <button type="button" id="nk-close">Close</button>
      </div>
    </dialog>
  </div>`}function Fe(e,t,a){if(t<=0)return null;switch(a){case"ArrowRight":return(e+1)%t;case"ArrowLeft":return(e-1+t)%t;case"Home":return 0;case"End":return t-1;default:return null}}const r={lines:[{id:"L1",...B({modelId:"hearth",finishId:"bone",powerId:"cell",mountId:"shelf",quantity:1})}],activeId:"L1",benchLink:!1,tab:"form"};let ce=2;function de(){const e=`L${ce}`;return ce+=1,e}function P(){const e=r.lines.find(a=>a.id===r.activeId);if(e)return e;const t=r.lines[0];if(!t)throw new Error("Northkiln ticket has no instrument lines.");return r.activeId=t.id,t}function q(e){r.lines=r.lines.map(t=>t.id!==r.activeId?t:{id:t.id,...B({...t,...e})})}function R(e){return!e||!/^L\d+$/.test(e)?null:e}function Pe(e){if(typeof e.showModal=="function"&&!e.open)try{e.showModal();return}catch{}e.setAttribute("open","")}function Re(e){if(typeof e.close=="function"){e.close();return}e.removeAttribute("open")}function ze(){const e=new Set(r.lines.map(a=>a.modelId)),t=E.find(a=>!e.has(a.id));return(t==null?void 0:t.id)??"hearth"}function Oe(e){const t=P();e.innerHTML=Te({active:t,benchLink:r.benchLink,tab:r.tab});const a=e.querySelector("#nk-dialog"),o=e.querySelector("#nk-note"),l=e.querySelector("#nk-status");if(!a||!o||!l)throw new Error("Northkiln ticket markup is incomplete.");ye(a);const i=s=>{l.textContent=s},b=s=>{const n=s.trim();if(n===""||!/^\d+$/.test(n))return"Enter a whole number from 1 to 8.";const c=Number(n);return c<1||c>8?"Quantity stays between 1 and 8.":""},L=s=>{const n=e.querySelector("#nk-qty-error"),c=e.querySelector("#nk-qty");!n||!c||(s?(n.hidden=!1,n.textContent=s,c.setAttribute("aria-invalid","true")):(n.hidden=!0,n.textContent="",c.removeAttribute("aria-invalid")))},y=()=>{var oe,se,re;const s=document.activeElement,n=s instanceof HTMLElement?R(s.dataset.lineId):null,c=s instanceof HTMLElement?R(s.dataset.remove):null,u=s instanceof HTMLElement&&s.id==="nk-add",m=P(),g=w(m.modelId),A=V(m.finishId),S=O({lines:r.lines,benchLink:r.benchLink}),F=r.lines.findIndex(p=>p.id===m.id),M=e.querySelector("#nk-lines");M&&(M.innerHTML=xe(r.lines,r.activeId,r.lines.length>=_)),n?(oe=e.querySelector(`[data-line-id="${n}"]`))==null||oe.focus():c?(se=e.querySelector(`[data-remove="${c}"]`))==null||se.focus():u&&((re=e.querySelector("#nk-add"))==null||re.focus());const N=e.querySelector("#nk-stage");N&&(N.dataset.model=m.modelId,N.dataset.finish=m.finishId);const C=e.querySelector("#nk-showing");C&&(C.textContent=`Showing ${g.name}, ${A.name}. Line ${F+1} of ${r.lines.length}.`);const h=e.querySelector("#nk-mass"),k=e.querySelector("#nk-span"),H=e.querySelector("#nk-cell");h&&(h.textContent=g.mass),k&&(k.textContent=g.span),H&&(H.textContent=g.cellFact);const Z=e.querySelector("#nk-form-note"),ee=e.querySelector("#nk-sensor-note"),te=e.querySelector("#nk-power-note");Z&&(Z.textContent=g.formNote),ee&&(ee.textContent=g.sensorNote),te&&(te.textContent=g.powerNote);for(const p of z){const $=e.querySelector(`#tab-${p.id}`),I=e.querySelector(`#panel-${p.id}`),X=p.id===r.tab;$&&($.setAttribute("aria-selected",X?"true":"false"),$.tabIndex=X?0:-1),I&&(I.hidden=!X)}for(const p of e.querySelectorAll('input[name="model"]'))p.checked=p.value===m.modelId;for(const p of e.querySelectorAll('input[name="finish"]'))p.checked=p.value===m.finishId;for(const p of e.querySelectorAll('input[name="power"]')){const $=g.powers.some(I=>I===p.value);p.disabled=!$,p.checked=p.value===m.powerId}for(const p of e.querySelectorAll('input[name="mount"]')){const $=g.mounts.some(I=>I===p.value);p.disabled=!$,p.checked=p.value===m.mountId}const Q=e.querySelector("#nk-qty");Q&&document.activeElement!==Q&&(Q.value=String(m.quantity));const ne=e.querySelector("#nk-bench");ne&&(ne.checked=r.benchLink);const ae=e.querySelector("#nk-breakdown");ae&&(ae.innerHTML=Ae(S));const ie=e.querySelector("#nk-total");ie&&(ie.textContent=v(S.totalDollars));for(const p of e.querySelectorAll("tr[data-model]")){const $=p.dataset.model===m.modelId;$?p.setAttribute("data-active","true"):p.removeAttribute("data-active");const I=p.querySelector("[data-stage]");I&&(I.setAttribute("aria-pressed",$?"true":"false"),I.textContent=$?"Showing on the stage":"Show on the stage")}},x=()=>{const s=e.querySelector("#nk-qty");s&&(q({quantity:Number(s.value)}),s.value=String(P().quantity));const n=O({lines:r.lines,benchLink:r.benchLink});o.value=Ie(n),i("Kit note held locally — no order or payment was submitted."),y(),Pe(a)};e.addEventListener("submit",s=>{s.preventDefault(),x()}),e.addEventListener("click",s=>{const n=s.target;if(!(n instanceof Element))return;const c=n.closest('[role="tab"]');if(c!=null&&c.dataset.tab&&z.some(h=>h.id===c.dataset.tab)){r.tab=c.dataset.tab,y();return}const u=n.closest("[data-stage]"),m=u==null?void 0:u.dataset.stage;if(m&&E.some(h=>h.id===m)){q({modelId:m});const h=w(m);i(`${h.name} loaded onto stage.`),y();const k=document.getElementById("nk-stage");if(k){const H=window.matchMedia("(prefers-reduced-motion: reduce)").matches;k.scrollIntoView({behavior:H?"auto":"smooth",block:"nearest"})}return}const g=n.closest("[data-recipe]"),A=g==null?void 0:g.dataset.recipe,S=ue.find(h=>h.id===A);if(S){r.lines=S.lines.map(H=>({id:de(),...B(H)}));const h=r.lines[0];h&&(r.activeId=h.id),r.benchLink=S.benchLink;const k=O({lines:r.lines,benchLink:r.benchLink});i(`Loaded ${S.name} (${v(k.totalDollars)}).`),y();return}const F=n.closest("[data-line-id]"),M=R(F==null?void 0:F.dataset.lineId);if(M&&r.lines.some(h=>h.id===M)){r.activeId=M,y();return}const N=n.closest("[data-remove]"),C=R(N==null?void 0:N.dataset.remove);if(C){if(r.lines.length<=1)return;const h=r.lines.find(k=>k.id===C);if(r.lines=r.lines.filter(k=>k.id!==C),r.activeId===C){const k=r.lines[0];k&&(r.activeId=k.id)}i(h?`Removed ${w(h.modelId).name}.`:"Line removed."),y();return}if(n.closest("#nk-add")){if(r.lines.length>=_)return;const h=w(ze()),k={id:de(),...B({modelId:h.id,finishId:"bone",powerId:h.powers[0]??"cell",mountId:h.mounts[0]??"shelf",quantity:1})};r.lines=[...r.lines,k],r.activeId=k.id,i(`Added ${h.name} (bone glaze).`),y();return}if(n.closest("#nk-close")){window.setTimeout(()=>{a.isConnected&&a.open&&Re(a)},0);return}if(n.closest("#nk-copy")){const h=o.value,k=navigator.clipboard;if(!(k!=null&&k.writeText)){o.focus(),o.select(),i("Clipboard unavailable; note selected for manual copy.");return}k.writeText(h).then(()=>{i("Kit note copied locally.")},()=>{o.focus(),o.select(),i("Clipboard unavailable; note selected for manual copy.")})}}),e.addEventListener("change",s=>{const n=s.target;if(!(n instanceof HTMLInputElement))return;let c=!1;n.name==="model"&&E.some(u=>u.id===n.value)?(q({modelId:n.value}),c=!0):n.name==="finish"&&j.some(u=>u.id===n.value)?(q({finishId:n.value}),c=!0):n.name==="power"&&K.some(u=>u.id===n.value)?(q({powerId:n.value}),c=!0):n.name==="mount"&&U.some(u=>u.id===n.value)?(q({mountId:n.value}),c=!0):n.id==="nk-bench"&&(r.benchLink=n.checked,c=!0),c&&(i(""),y())}),e.addEventListener("input",s=>{const n=s.target;if(!(n instanceof HTMLInputElement)||n.id!=="nk-qty")return;const c=b(n.value);if(c){L(c),i(c);return}L(""),q({quantity:Number(n.value)}),i(""),y()}),e.addEventListener("focusout",s=>{const n=s.target;if(!(n instanceof HTMLInputElement)||n.id!=="nk-qty")return;const c=b(n.value),u=n.value.trim()==="";q({quantity:Number(n.value)});const m=P().quantity;n.value=String(m),L(""),i(c?u?"Quantity set to 1.":`Quantity set to ${m}.`:""),y()}),e.addEventListener("keydown",s=>{var A;const n=s.target;if(!(n instanceof HTMLButtonElement)||n.getAttribute("role")!=="tab")return;const c=z.map(S=>S.id),u=c.indexOf(r.tab),m=Fe(u,c.length,s.key);if(m===null)return;const g=c[m];g&&(s.preventDefault(),r.tab=g,y(),(A=e.querySelector(`#tab-${g}`))==null||A.focus())});const T=["family","recipes","compare","placement"],f=()=>{var c;let n=T[0];for(const u of T){const m=document.getElementById(u);m&&m.getBoundingClientRect().top<=128&&(n=u)}for(const u of e.querySelectorAll(".nk-nav a"))((c=u.getAttribute("href"))==null?void 0:c.replace("#",""))===n?u.setAttribute("aria-current","location"):u.removeAttribute("aria-current")};f(),window.addEventListener("scroll",f,{passive:!0}),window.addEventListener("resize",f),y()}const me=document.querySelector("#app");if(!me)throw new Error("Northkiln mount node #app is missing.");Oe(me);
