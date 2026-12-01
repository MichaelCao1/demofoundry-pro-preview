(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const i of l)if(i.type==="childList")for(const b of i.addedNodes)b.tagName==="LINK"&&b.rel==="modulepreload"&&s(b)}).observe(document,{childList:!0,subtree:!0});function a(l){const i={};return l.integrity&&(i.integrity=l.integrity),l.referrerPolicy&&(i.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?i.credentials="include":l.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(l){if(l.ep)return;l.ep=!0;const i=a(l);fetch(l.href,i)}})();const le=1,me=8,_=3,G=140,x="Bench Link",pe="Northkiln Instruments is a fabricated demonstration brand. Prices, finishes, cell-life figures, and the house loop are synthetic. This page does not take payment, open a radio, or send an order.",fe="Studio B, 18 Kiln Lane, Port Merrow is a fictional workshop address used only on this sheet.",A=[{id:"hearth",name:"Hearth",epithet:"Room climate puck",role:"Climate log for one room.",baseDollars:186,sensors:"Temperature, humidity, room-air index",cellLife:"14 months on the demo duty cycle",cellFact:"14-month cell",mass:"142 g",ingress:"Splash copy",span:"84 × 28 mm",mounts:["shelf","stand"],powers:["cell","mains"],formNote:"Hearth is a puck, 84 mm across and 28 mm tall, 142 g in bone glaze on this sheet. The imagined box holds the puck, a shelf plate, and a coin cell. The oak stand and the mains dock are ticket options.",sensorNote:"The sheet lists temperature, relative humidity, and a room-air index. That index is a story scale for the demo. It is not a certified air measurement, and it is not a health claim.",powerNote:"The coin cell is the default. The sheet calls its life 14 months on a made-up duty cycle. The mains dock is a USB-C option for a shelf that should not be opened to change a cell."},{id:"lintel",name:"Lintel",epithet:"Frame contact bar",role:"Door or sash contact.",baseDollars:74,sensors:"Magnetic contact, ambient light",cellLife:"22 months on the demo duty cycle",cellFact:"22-month cell",mass:"38 g",ingress:"Dry-frame copy",span:"148 × 18 mm",mounts:["screw"],powers:["cell"],formNote:"Lintel is a 148 mm bar, 18 mm deep, 38 g. It fastens with two screws on the strike side of a door or a sash, clear of the swinging edge.",sensorNote:"A magnetic contact tells an open-and-closed story, and a small ambient-light reading sits beside it. Neither reading leaves this page. The contact is not a security certificate.",powerNote:"Lintel is coin-cell only. The sheet calls that life 22 months on the same made-up duty cycle. A cable at a moving door is not part of the product, so the mains dock turns off while Lintel is the active line."},{id:"wick",name:"Wick",epithet:"Carried air reader",role:"Reader you take from room to room.",baseDollars:228,sensors:"Temperature, humidity, room-air index",cellLife:"9 months on the demo duty cycle",cellFact:"9-month cell",mass:"96 g",ingress:"Pocket copy",span:"162 × 28 mm",mounts:["shelf","stand"],powers:["cell","mains"],formNote:"Wick is a 162 mm reader with a clip, 96 g with the clip in bone glaze on this sheet. It is meant to be carried, then set down. The clip counts as the shelf plate.",sensorNote:"Wick repeats the Hearth sensor story in the hand: temperature, humidity, and the same demo room-air index. Walking it between rooms does not upload anything.",powerNote:"Wick carries a coin cell and can sit in a mains cradle between rooms. The cradle is not a tether while the reader is carried. The ticket still prices that cradle as the mains dock."}],K=[{id:"bone",name:"Bone glaze",dollars:0},{id:"copper",name:"Copper wash",dollars:28},{id:"iron",name:"Night iron",dollars:16}],W=[{id:"cell",name:"Coin cell",dollars:0,detail:"Included with the instrument. Life figures are demo copy, not lab results."},{id:"mains",name:"Mains dock",dollars:22,detail:"A USB-C dock for Hearth, or a cradle for Wick. Not offered on Lintel."}],j=[{id:"shelf",name:"Shelf plate",dollars:0,detail:"Adhesive plate for a flat shelf. On Wick, this is the pocket clip."},{id:"screw",name:"Screw plate",dollars:0,detail:"Two screws for a door or sash frame. Lintel uses this mount only."},{id:"stand",name:"Oak stand",dollars:36,detail:"A small stand so Hearth or Wick can move without adhesive."}],ue=[{id:"entry",name:"Entry note",summary:"One Lintel, bone glaze, coin cell, screwed to the frame you actually use.",benchLink:!1,lines:[{modelId:"lintel",finishId:"bone",powerId:"cell",mountId:"screw",quantity:1}]},{id:"pair",name:"Room pair",summary:"Hearth on an oak stand, Lintel on the frame, both in copper wash, plus Bench Link.",benchLink:!0,lines:[{modelId:"hearth",finishId:"copper",powerId:"cell",mountId:"stand",quantity:1},{modelId:"lintel",finishId:"copper",powerId:"cell",mountId:"screw",quantity:1}]},{id:"air",name:"Air round",summary:"Wick to carry and Hearth on a mains dock, both in night iron, plus Bench Link.",benchLink:!0,lines:[{modelId:"wick",finishId:"iron",powerId:"cell",mountId:"shelf",quantity:1},{modelId:"hearth",finishId:"iron",powerId:"mains",mountId:"stand",quantity:1}]}],ke=[{index:"01",title:"Shelf, not a kettle",body:"Put Hearth where people sit, away from a stove column and out of direct sun. The room-air index is a story scale, and a kettle would make that story silly."},{index:"02",title:"Strike side",body:"Screw Lintel on the frame that meets the door, clear of the swinging edge. The magnet story is install copy for this demo, not a lock rating."},{index:"03",title:"Carry, then dock",body:"Walk Wick into a room that feels different, then set it on the cradle if the ticket includes a mains dock. That gesture stays on this page."}],R=[{id:"form",label:"Form"},{id:"sensors",label:"Sensors"},{id:"power",label:"Power"}];function U(e,t){const a=e[0];if(a===void 0)throw new Error(`Northkiln catalog is missing ${t}.`);return a}function w(e){return A.find(t=>t.id===e)??U(A,"a model")}function V(e){return K.find(t=>t.id===e)??U(K,"a finish")}function be(e){return W.find(t=>t.id===e)??U(W,"a power option")}function ye(e){return j.find(t=>t.id===e)??U(j,"a mount")}function ge(e,t){let a=!1;const s=f=>{const o=e.getBoundingClientRect();return f.clientX<o.left||f.clientX>o.right||f.clientY<o.top||f.clientY>o.bottom};let l=!1,i=!1;const b=f=>{const o=e;if(!(o instanceof HTMLElement))return!1;const n=f.target;if(n instanceof Node&&o.contains(n)&&n!==o)return!1;const c=o.getBoundingClientRect(),u=f.clientX<c.left||f.clientX>c.right||f.clientY<c.top||f.clientY>c.bottom;return n===o?u:u||n===e||n instanceof Node&&e.contains(n)&&!o.contains(n)},L=()=>{window.setTimeout(()=>{e.isConnected&&e.open&&e.close()},0)},y=f=>{a=s(f),l=!0,i=b(f)},E=f=>{a&&s(f)&&L()},B=f=>{if(f.detail===0){l=!1,i=!1;return}const o=b(f),n=l,c=l&&!i;l=!1,i=!1,!c&&(!o||n||L())};return(!e.hasAttribute("closedby")||e.getAttribute("closedby")==="any")&&(e.setAttribute("closedby","closerequest"),"closedBy"in e&&(e.closedBy="closerequest")),e.addEventListener("pointerdown",y),e.addEventListener("pointerup",E),e.addEventListener("click",B),()=>{e.removeEventListener("pointerdown",y),e.removeEventListener("pointerup",E),e.removeEventListener("click",B)}}const we=""+new URL("northkiln-glaze-detail-xiVJQR5h.webp",import.meta.url).href,ve=""+new URL("northkiln-trio-hero-CbPP_Wli.webp",import.meta.url).href;function $e(e){return Number.isFinite(e)?Math.min(me,Math.max(le,Math.floor(e))):le}function v(e){const t=Number.isFinite(e)?Math.round(e):0,a=Math.abs(t).toString().replace(/\B(?=(\d{3})+(?!\d))/g,",");return t<0?`-$${a}`:`$${a}`}function H(e){const t=w(e.modelId),a=V(e.finishId),s=t.powers.find(i=>i===e.powerId)??t.powers[0],l=t.mounts.find(i=>i===e.mountId)??t.mounts[0];if(s===void 0||l===void 0)throw new Error(`Northkiln catalog entry ${t.id} is missing power or mount.`);return{modelId:t.id,finishId:a.id,powerId:s,mountId:l,quantity:$e(e.quantity)}}function Ie(e){const t=w(e.modelId),a=V(e.finishId),s=be(e.powerId),l=ye(e.mountId),i=t.baseDollars+a.dollars+s.dollars+l.dollars;return{...e,modelName:t.name,finishName:a.name,powerName:s.name,mountName:l.name,unitDollars:i,lineDollars:i*e.quantity}}function z(e){const t=e.lines.map(i=>Ie(H(i))),a=t.reduce((i,b)=>i+b.lineDollars,0),s=e.benchLink===!0,l=s?G:0;return{lines:t,benchLink:s,benchDollars:l,instrumentsDollars:a,totalDollars:a+l}}function Le(e){const t=e.lines.map(s=>`${s.quantity} × ${s.modelName}, ${s.finishName}, ${s.powerName}, ${s.mountName} — ${v(s.lineDollars)}`),a=e.benchLink?`${x} — ${v(e.benchDollars)}`:`${x} — not included`;return["Northkiln kit note","Demonstration only. This is not an order and no payment was taken.",...t,a,`Kit total — ${v(e.totalDollars)}`,"Specifications are synthetic product copy, not laboratory certificates.","Northkiln Instruments is a fabricated brand."].join(`
`)}function d(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function J(e){return e===0?"Included":`+${v(e)}`}function Se(){return`<svg class="nk-mark" viewBox="0 0 32 32" width="28" height="28" aria-hidden="true" focusable="false">
    <rect width="32" height="32" fill="#0E1412"/>
    <path d="M7 25V15a9 9 0 0 1 18 0v10" fill="none" stroke="#C56A3A" stroke-width="2"/>
    <path d="M12 25v-6h8v6" fill="none" stroke="#F2F6F4" stroke-width="1.5"/>
  </svg>`}function qe(){return`<div class="nk-stage-frame">
      <img
        class="nk-stage-photo"
        src="${d(ve)}"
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
    </ul>`}function Ne(e){return A.map(t=>{const a=t.id===e.modelId?"checked":"";return`<label class="nk-choice">
      <input type="radio" name="model" value="${t.id}" ${a} />
      <span class="nk-grow">
        <span class="nk-choice-name">${d(t.name)}</span>
        <span class="nk-quiet">${d(t.epithet)}</span>
      </span>
      <span class="nk-money">${v(t.baseDollars)}</span>
    </label>`}).join("")}function Te(e){return K.map(t=>{const a=t.id===e.finishId?"checked":"";return`<label class="nk-swatch">
      <input type="radio" name="finish" value="${t.id}" ${a} />
      <span class="nk-chip" data-finish="${t.id}" aria-hidden="true"></span>
      <span>${d(t.name)}<span class="nk-delta">${J(t.dollars)}</span></span>
    </label>`}).join("")}function xe(e){return W.map(t=>{const a=w(e.modelId).powers.includes(t.id),s=t.id===e.powerId?"checked":"",l=a?"":"disabled";return`<label class="nk-choice">
      <input type="radio" name="power" value="${t.id}" ${s} ${l} />
      <span class="nk-grow">
        <span class="nk-choice-name">${d(t.name)}</span>
        <span class="nk-quiet">${d(t.detail)}</span>
      </span>
      <span class="nk-money">${J(t.dollars)}</span>
    </label>`}).join("")}function Ae(e){return j.map(t=>{const a=w(e.modelId).mounts.includes(t.id),s=t.id===e.mountId?"checked":"",l=a?"":"disabled";return`<label class="nk-choice">
      <input type="radio" name="mount" value="${t.id}" ${s} ${l} />
      <span class="nk-grow">
        <span class="nk-choice-name">${d(t.name)}</span>
        <span class="nk-quiet">${d(t.detail)}</span>
      </span>
      <span class="nk-money">${J(t.dollars)}</span>
    </label>`}).join("")}function Ee(e,t,a){return`${e.map((i,b)=>{const L=w(i.modelId),y=i.id===t?"true":"false",E=e.length<=1?"disabled":"";return`<div class="nk-line">
        <button type="button" data-line-id="${d(i.id)}" aria-pressed="${y}">
          ${b+1} · ${d(L.name)} × ${i.quantity}
        </button>
        <button type="button" data-remove="${d(i.id)}" ${E} aria-label="Remove ${d(L.name)} line ${b+1}">Remove</button>
      </div>`}).join("")}
    <button type="button" id="nk-add" ${a?"disabled":""}>Add an instrument</button>
    <p class="nk-help">A ticket holds at most ${_} instruments. ${d(x)} is added once for the whole kit.</p>`}function Ce(e){const t=e.lines.map(s=>{const l=`${s.quantity} × ${s.modelName}, ${s.finishName}, ${s.powerName}, ${s.mountName}`;return`<li><span>${d(l)}</span><span>${v(s.lineDollars)}</span></li>`}).join(""),a=e.benchLink?v(e.benchDollars):"Not included";return`${t}<li><span>${d(x)}</span><span>${a}</span></li>`}function De(){return`<table class="nk-recipes">
    <caption>Studio recipes use the same quote as the ticket. Loading one replaces the lines. It does not check out.</caption>
    <thead>
      <tr>
        <th scope="col">Recipe</th>
        <th scope="col">Holds</th>
        <th scope="col">Kit total</th>
        <th scope="col"><span class="nk-sr">Load</span></th>
      </tr>
    </thead>
    <tbody>${ue.map(t=>{const a=z({lines:t.lines,benchLink:t.benchLink}),s=t.lines.map(i=>{const b=H(i);return`${b.quantity} × ${w(b.modelId).name}`}).join(", "),l=t.benchLink?`${s}, ${x}`:s;return`<tr>
      <th scope="row">${d(t.name)}</th>
      <td data-label="Holds"><strong>${d(l)}</strong><span class="nk-quiet">${d(t.summary)}</span></td>
      <td data-label="Kit total" class="nk-money">${v(a.totalDollars)}</td>
      <td data-label="Ticket"><button type="button" data-recipe="${d(t.id)}">Load recipe</button></td>
    </tr>`}).join("")}</tbody>
  </table>`}function Me(e){return`<table class="nk-matrix">
    <caption>Demo specification sheet. Cell-life figures and ingress labels are product copy, not laboratory certificates. Showing an instrument on the stage updates the active ticket line. No row opens a radio.</caption>
    <thead>
      <tr>
        <th scope="col">Instrument</th>
        <th scope="col">Role</th>
        <th scope="col">Sensors</th>
        <th scope="col">Cell life</th>
        <th scope="col">Mass</th>
        <th scope="col">Ingress label</th>
      </tr>
    </thead>
    <tbody>${A.map(a=>{const s=a.id===e;return`<tr data-model="${a.id}" ${s?'data-active="true"':""}>
      <th scope="row">${d(a.name)}<button type="button" data-stage="${d(a.id)}" aria-pressed="${s?"true":"false"}">${s?"Showing on the stage":"Show on the stage"}</button></th>
      <td data-label="Role">${d(a.role)}</td>
      <td data-label="Sensors">${d(a.sensors)}</td>
      <td data-label="Cell life">${d(a.cellLife)}</td>
      <td data-label="Mass">${d(a.mass)}</td>
      <td data-label="Ingress label">${d(a.ingress)}</td>
    </tr>`}).join("")}</tbody>
  </table>`}function He(){return`<ol class="nk-steps">${ke.map(t=>`<li>
      <span class="nk-index">${d(t.index)}</span>
      <div>
        <h3>${d(t.title)}</h3>
        <p>${d(t.body)}</p>
      </div>
    </li>`).join("")}</ol>`}function Be(e){return R.map(t=>{const a=t.id===e;return`<button type="button" role="tab" id="tab-${t.id}" data-tab="${t.id}" aria-controls="panel-${t.id}" aria-selected="${a?"true":"false"}" tabindex="${a?"0":"-1"}">${d(t.label)}</button>`}).join("")}function Y(e,t){const a=w(e);return t==="form"?a.formNote:t==="sensors"?a.sensorNote:a.powerNote}function Pe(e){const t=w(e.active.modelId),a=e.benchLink?"checked":"";return`<div class="nk-page">
    <p class="nk-disclosure" id="nk-disclosure" role="note">${d(pe)}</p>
    <header class="nk-header">
      <a class="nk-brand" href="#launch-heading">${Se()}<span>Northkiln</span></a>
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
          <p class="nk-lede">Three instruments for a fictional house: Hearth on a shelf, Lintel on a frame, and Wick in the hand. Choose a glaze, a power story, and a mount, then hold a kit note. Nothing is charged.</p>
          <p class="nk-jump"><a href="#ticket">Price a kit</a><a href="#compare">Compare the trio</a></p>
          <div class="nk-stage" id="nk-stage" data-model="${t.id}" data-finish="${e.active.finishId}">
            <figure class="nk-devices">
              ${qe()}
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
            <p class="nk-help">Base prices are the instrument alone. Glaze, power, and mount are added per piece. ${d(x)} is ${v(G)}, once.</p>
            <div id="nk-lines" aria-label="Instruments in this kit"></div>
            <fieldset>
              <legend>Instrument</legend>
              ${Ne(e.active)}
            </fieldset>
            <fieldset>
              <legend>Glaze</legend>
              <div class="nk-finishes">${Te(e.active)}</div>
            </fieldset>
            <fieldset>
              <legend>Power</legend>
              ${xe(e.active)}
            </fieldset>
            <fieldset>
              <legend>Mount</legend>
              ${Ae(e.active)}
            </fieldset>
            <div class="nk-qty">
              <label for="nk-qty">Quantity <span class="nk-help">(1–8)</span></label>
              <input id="nk-qty" name="quantity" type="number" inputmode="numeric" min="1" max="8" value="${e.active.quantity}" aria-describedby="nk-qty-error" />
              <p id="nk-qty-error" class="nk-field-error" hidden>Enter a whole number from 1 to 8.</p>
            </div>
            <label class="nk-choice nk-bench">
              <input id="nk-bench" type="checkbox" ${a} />
              <span class="nk-grow">
                <span class="nk-choice-name">${d(x)}</span>
                <span class="nk-quiet">One shelf gateway for the kit. Each instrument still keeps a local story. This page has no account and no upload.</span>
              </span>
              <span class="nk-money">${v(G)}</span>
            </label>
            <ul class="nk-breakdown" id="nk-breakdown"></ul>
            <p class="nk-total" aria-live="polite"><span>Kit total</span><strong id="nk-total"></strong></p>
            <button type="submit" class="nk-hold">Hold this kit</button>
            <p class="nk-help">Saves a note in this tab. Does not start a payment.</p>
            <p id="nk-status" class="nk-status" role="status"></p>
          </div>
        </form>
      </div>
      <section id="recipes" aria-labelledby="recipes-heading">
        <h2 id="recipes-heading">Studio recipes</h2>
        <p>Three fixed kits for the house trio. The totals below are computed by the ticket’s quote, so a recipe cannot drift from a hand-built kit with the same lines.</p>
        ${De()}
      </section>
      <section id="compare" aria-labelledby="compare-heading">
        <h2 id="compare-heading">Specification matrix</h2>
        <p>The highlighted row follows the active line on the ticket. Show on the stage sets that line to the instrument. Span and the glaze stay on the instrument stage.</p>
        ${Me(e.active.modelId)}
      </section>
      <section id="placement" aria-labelledby="placement-heading">
        <h2 id="placement-heading">How a house uses the trio</h2>
        <p>Assembly copy for a fictional terrace. It is not an installation manual for a real building.</p>
        <div class="nk-placement-grid">
          ${He()}
          <figure class="nk-detail-plate">
            <img
              class="nk-detail-photo"
              src="${d(we)}"
              alt="Daylight architectural close-up of the speckled bone-glazed Hearth puck on an oiled white oak stand beside a brushed copper-wash Lintel bar on a pale plaster shelf"
              width="960"
              height="717"
              loading="lazy"
              decoding="async"
            />
            <figcaption>Bone-glazed ceramic Hearth in its oak stand beside copper-wash Lintel along a terrace jamb.</figcaption>
          </figure>
        </div>
      </section>
    </main>
    <footer class="nk-footer">
      <p>Northkiln Instruments is fictional. ${d(fe)}</p>
      <p>The source package is licensed through the DemoFoundry tiers in the manifest. This sheet does not sell that license and does not take payment.</p>
    </footer>
    <dialog id="nk-dialog" closedby="closerequest" aria-labelledby="nk-dialog-title">
      <h2 id="nk-dialog-title">Kit note</h2>
      <p>Held in this tab only. Northkiln does not take payment, a shipping address, or a card number.</p>
      <textarea id="nk-note" readonly rows="10" aria-label="Kit note"></textarea>
      <div class="nk-dialog-actions">
        <button type="button" id="nk-copy">Copy note</button>
        <button type="button" id="nk-close">Close</button>
      </div>
    </dialog>
  </div>`}function Fe(e,t,a){if(t<=0)return null;switch(a){case"ArrowRight":return(e+1)%t;case"ArrowLeft":return(e-1+t)%t;case"Home":return 0;case"End":return t-1;default:return null}}const r={lines:[{id:"L1",...H({modelId:"hearth",finishId:"bone",powerId:"cell",mountId:"shelf",quantity:1})}],activeId:"L1",benchLink:!1,tab:"form"};let ce=2;function de(){const e=`L${ce}`;return ce+=1,e}function F(){const e=r.lines.find(a=>a.id===r.activeId);if(e)return e;const t=r.lines[0];if(!t)throw new Error("Northkiln ticket has no instrument lines.");return r.activeId=t.id,t}function q(e){r.lines=r.lines.map(t=>t.id!==r.activeId?t:{id:t.id,...H({...t,...e})})}function O(e){return!e||!/^L\d+$/.test(e)?null:e}function Oe(e){if(typeof e.showModal=="function"&&!e.open)try{e.showModal();return}catch{}e.setAttribute("open","")}function Re(e){if(typeof e.close=="function"){e.close();return}e.removeAttribute("open")}function ze(){const e=new Set(r.lines.map(a=>a.modelId)),t=A.find(a=>!e.has(a.id));return(t==null?void 0:t.id)??"hearth"}function Ke(e){const t=F();e.innerHTML=Pe({active:t,benchLink:r.benchLink,tab:r.tab});const a=e.querySelector("#nk-dialog"),s=e.querySelector("#nk-note"),l=e.querySelector("#nk-status");if(!a||!s||!l)throw new Error("Northkiln ticket markup is incomplete.");ge(a);const i=o=>{l.textContent=o},b=o=>{const n=o.trim();if(n===""||!/^\d+$/.test(n))return"Enter a whole number from 1 to 8.";const c=Number(n);return c<1||c>8?"Quantity stays between 1 and 8.":""},L=o=>{const n=e.querySelector("#nk-qty-error"),c=e.querySelector("#nk-qty");!n||!c||(o?(n.hidden=!1,n.textContent=o,c.setAttribute("aria-invalid","true")):(n.hidden=!0,n.textContent="",c.removeAttribute("aria-invalid")))},y=()=>{var se,oe,re;const o=document.activeElement,n=o instanceof HTMLElement?O(o.dataset.lineId):null,c=o instanceof HTMLElement?O(o.dataset.remove):null,u=o instanceof HTMLElement&&o.id==="nk-add",h=F(),g=w(h.modelId),C=V(h.finishId),S=z({lines:r.lines,benchLink:r.benchLink}),P=r.lines.findIndex(m=>m.id===h.id),D=e.querySelector("#nk-lines");D&&(D.innerHTML=Ee(r.lines,r.activeId,r.lines.length>=_)),n?(se=e.querySelector(`[data-line-id="${n}"]`))==null||se.focus():c?(oe=e.querySelector(`[data-remove="${c}"]`))==null||oe.focus():u&&((re=e.querySelector("#nk-add"))==null||re.focus());const N=e.querySelector("#nk-stage");N&&(N.dataset.model=h.modelId,N.dataset.finish=h.finishId);const T=e.querySelector("#nk-showing");T&&(T.textContent=`Showing ${g.name}, ${C.name}. Line ${P+1} of ${r.lines.length}.`);const p=e.querySelector("#nk-mass"),k=e.querySelector("#nk-span"),M=e.querySelector("#nk-cell");p&&(p.textContent=g.mass),k&&(k.textContent=g.span),M&&(M.textContent=g.cellFact);const Z=e.querySelector("#nk-form-note"),ee=e.querySelector("#nk-sensor-note"),te=e.querySelector("#nk-power-note");Z&&(Z.textContent=g.formNote),ee&&(ee.textContent=g.sensorNote),te&&(te.textContent=g.powerNote);for(const m of R){const $=e.querySelector(`#tab-${m.id}`),I=e.querySelector(`#panel-${m.id}`),X=m.id===r.tab;$&&($.setAttribute("aria-selected",X?"true":"false"),$.tabIndex=X?0:-1),I&&(I.hidden=!X)}for(const m of e.querySelectorAll('input[name="model"]'))m.checked=m.value===h.modelId;for(const m of e.querySelectorAll('input[name="finish"]'))m.checked=m.value===h.finishId;for(const m of e.querySelectorAll('input[name="power"]')){const $=g.powers.some(I=>I===m.value);m.disabled=!$,m.checked=m.value===h.powerId}for(const m of e.querySelectorAll('input[name="mount"]')){const $=g.mounts.some(I=>I===m.value);m.disabled=!$,m.checked=m.value===h.mountId}const Q=e.querySelector("#nk-qty");Q&&document.activeElement!==Q&&(Q.value=String(h.quantity));const ne=e.querySelector("#nk-bench");ne&&(ne.checked=r.benchLink);const ae=e.querySelector("#nk-breakdown");ae&&(ae.innerHTML=Ce(S));const ie=e.querySelector("#nk-total");ie&&(ie.textContent=v(S.totalDollars));for(const m of e.querySelectorAll("tr[data-model]")){const $=m.dataset.model===h.modelId;$?m.setAttribute("data-active","true"):m.removeAttribute("data-active");const I=m.querySelector("[data-stage]");I&&(I.setAttribute("aria-pressed",$?"true":"false"),I.textContent=$?"Showing on the stage":"Show on the stage")}},E=()=>{const o=e.querySelector("#nk-qty");o&&(q({quantity:Number(o.value)}),o.value=String(F().quantity));const n=z({lines:r.lines,benchLink:r.benchLink});s.value=Le(n),i("Kit note held in this tab. No order was sent and no payment was taken."),y(),Oe(a)};e.addEventListener("submit",o=>{o.preventDefault(),E()}),e.addEventListener("click",o=>{const n=o.target;if(!(n instanceof Element))return;const c=n.closest('[role="tab"]');if(c!=null&&c.dataset.tab&&R.some(p=>p.id===c.dataset.tab)){r.tab=c.dataset.tab,y();return}const u=n.closest("[data-stage]"),h=u==null?void 0:u.dataset.stage;if(h&&A.some(p=>p.id===h)){q({modelId:h});const p=w(h);i(`${p.name} is on the stage. The active ticket line changed. No order was sent.`),y();const k=document.getElementById("nk-stage");if(k){const M=window.matchMedia("(prefers-reduced-motion: reduce)").matches;k.scrollIntoView({behavior:M?"auto":"smooth",block:"nearest"})}return}const g=n.closest("[data-recipe]"),C=g==null?void 0:g.dataset.recipe,S=ue.find(p=>p.id===C);if(S){r.lines=S.lines.map(M=>({id:de(),...H(M)}));const p=r.lines[0];p&&(r.activeId=p.id),r.benchLink=S.benchLink;const k=z({lines:r.lines,benchLink:r.benchLink});i(`Loaded ${S.name}. Kit total ${v(k.totalDollars)}. No order was sent.`),y();return}const P=n.closest("[data-line-id]"),D=O(P==null?void 0:P.dataset.lineId);if(D&&r.lines.some(p=>p.id===D)){r.activeId=D,y();return}const N=n.closest("[data-remove]"),T=O(N==null?void 0:N.dataset.remove);if(T){if(r.lines.length<=1)return;const p=r.lines.find(k=>k.id===T);if(r.lines=r.lines.filter(k=>k.id!==T),r.activeId===T){const k=r.lines[0];k&&(r.activeId=k.id)}i(p?`Removed ${w(p.modelId).name}. No order was sent.`:"Line removed. No order was sent."),y();return}if(n.closest("#nk-add")){if(r.lines.length>=_)return;const p=w(ze()),k={id:de(),...H({modelId:p.id,finishId:"bone",powerId:p.powers[0]??"cell",mountId:p.mounts[0]??"shelf",quantity:1})};r.lines=[...r.lines,k],r.activeId=k.id,i(`Added ${p.name} in bone glaze. No order was sent.`),y();return}if(n.closest("#nk-close")){window.setTimeout(()=>{a.isConnected&&a.open&&Re(a)},0);return}if(n.closest("#nk-copy")){const p=s.value,k=navigator.clipboard;if(!(k!=null&&k.writeText)){s.focus(),s.select(),i("Clipboard is unavailable. The note is selected so you can copy it.");return}k.writeText(p).then(()=>{i("Kit note copied in this browser. Nothing was ordered.")},()=>{s.focus(),s.select(),i("Clipboard is unavailable. The note is selected so you can copy it.")})}}),e.addEventListener("change",o=>{const n=o.target;if(!(n instanceof HTMLInputElement))return;let c=!1;n.name==="model"&&A.some(u=>u.id===n.value)?(q({modelId:n.value}),c=!0):n.name==="finish"&&K.some(u=>u.id===n.value)?(q({finishId:n.value}),c=!0):n.name==="power"&&W.some(u=>u.id===n.value)?(q({powerId:n.value}),c=!0):n.name==="mount"&&j.some(u=>u.id===n.value)?(q({mountId:n.value}),c=!0):n.id==="nk-bench"&&(r.benchLink=n.checked,c=!0),c&&(i(""),y())}),e.addEventListener("input",o=>{const n=o.target;if(!(n instanceof HTMLInputElement)||n.id!=="nk-qty")return;const c=b(n.value);if(c){L(c),i(c);return}L(""),q({quantity:Number(n.value)}),i(""),y()}),e.addEventListener("focusout",o=>{const n=o.target;if(!(n instanceof HTMLInputElement)||n.id!=="nk-qty")return;const c=b(n.value),u=n.value.trim()==="";q({quantity:Number(n.value)});const h=F().quantity;n.value=String(h),L(""),i(c?u?"Quantity set to 1.":`Quantity set to ${h}.`:""),y()}),e.addEventListener("keydown",o=>{var C;const n=o.target;if(!(n instanceof HTMLButtonElement)||n.getAttribute("role")!=="tab")return;const c=R.map(S=>S.id),u=c.indexOf(r.tab),h=Fe(u,c.length,o.key);if(h===null)return;const g=c[h];g&&(o.preventDefault(),r.tab=g,y(),(C=e.querySelector(`#tab-${g}`))==null||C.focus())});const B=["family","recipes","compare","placement"],f=()=>{var c;let n=B[0];for(const u of B){const h=document.getElementById(u);h&&h.getBoundingClientRect().top<=128&&(n=u)}for(const u of e.querySelectorAll(".nk-nav a"))((c=u.getAttribute("href"))==null?void 0:c.replace("#",""))===n?u.setAttribute("aria-current","location"):u.removeAttribute("aria-current")};f(),window.addEventListener("scroll",f,{passive:!0}),window.addEventListener("resize",f),y()}const he=document.querySelector("#app");if(!he)throw new Error("Northkiln mount node #app is missing.");Ke(he);
