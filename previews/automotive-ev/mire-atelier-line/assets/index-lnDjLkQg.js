(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const d of s.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&i(d)}).observe(document,{childList:!0,subtree:!0});function n(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(a){if(a.ep)return;a.ep=!0;const s=n(a);fetch(a.href,s)}})();const le=["cinder","glassline","yard"],re=["paper-white","kiln-clay","survey-pine","graphite","fog-blue"],ce=["oat-wool","ink-cloth","pine-twill"],ue=["ruled-18","split-19","lattice-20"],he=["city","distance","expedition"],pe=["rear","dual"],me=["all","coupe","tourer","estate"],fe=["all","400","500"],be=["index","price","range"],C=[{id:"cinder",index:"01",name:"Cinder",body:"coupe",bodyLabel:"City coupe",summary:"The short car. Four seats, a tall daylight opening, and a city pack sized for a week of ordinary kilometres.",seats:4,cargoLiters:412,dragCd:.27,lengthMm:4128,widthMm:1784,heightMm:1542,wheelbaseMm:2620,baseUsd:46800,whPerKm:148,studioZeroToHundredRear:"7.4 s",studioZeroToHundredDual:"5.9 s"},{id:"glassline",index:"02",name:"Glassline",body:"tourer",bodyLabel:"Grand tourer",summary:"The long car. The roof sits low, the glass runs toward the tail lamp, and the distance pack is the published sheet.",seats:4,cargoLiters:468,dragCd:.23,lengthMm:4890,widthMm:1902,heightMm:1428,wheelbaseMm:3010,baseUsd:74200,whPerKm:138,studioZeroToHundredRear:"6.2 s",studioZeroToHundredDual:"4.6 s"},{id:"yard",index:"03",name:"Yard",body:"estate",bodyLabel:"Long-roof estate",summary:"The roof stays high to the tailgate. 784 litres is a studio volume with the rear seats up, not a certified cargo standard.",seats:5,cargoLiters:784,dragCd:.29,lengthMm:4760,widthMm:1888,heightMm:1624,wheelbaseMm:2960,baseUsd:61400,whPerKm:164,studioZeroToHundredRear:"7.1 s",studioZeroToHundredDual:"5.4 s"}],X=[{id:"paper-white",name:"Paper White",hex:"#E7E4DC",note:"Chalk mineral, the published Cinder coat.",adderUsd:0},{id:"kiln-clay",name:"Kiln Clay",hex:"#C46A45",note:"A fired-earth coat. Published on Yard.",adderUsd:900},{id:"survey-pine",name:"Survey Pine",hex:"#1F4A3A",note:"Deep green used on the published Glassline.",adderUsd:900},{id:"graphite",name:"Graphite",hex:"#2C2E2A",note:"Soft charcoal with a low sheen.",adderUsd:700},{id:"fog-blue",name:"Fog Blue",hex:"#8AA0A8",note:"Cool grey-blue, closer to zinc than to sky.",adderUsd:700}],z=[{id:"oat-wool",name:"Oat wool",note:"Woven seat cloth. Published on Cinder.",adderUsd:0},{id:"ink-cloth",name:"Ink cloth",note:"Dense charcoal cloth, not leather. Published on Glassline.",adderUsd:1400},{id:"pine-twill",name:"Pine twill",note:"Green-cast twill. Published on Yard.",adderUsd:600}],Q=[{id:"ruled-18",name:"18″ ruled disc",note:"The light wheel. Published on Cinder and Yard.",adderUsd:0,consumptionFactor:1},{id:"split-19",name:"19″ split five",note:"Published on Glassline. A small range cost.",adderUsd:1600,consumptionFactor:1.02},{id:"lattice-20",name:"20″ lattice",note:"The heaviest wheel on the sheet.",adderUsd:2800,consumptionFactor:1.045}],J=[{id:"city",name:"City pack",kwh:52,note:"52 kWh nameplate. Published on Cinder.",adderUsd:0,massFactor:1},{id:"distance",name:"Distance pack",kwh:78,note:"78 kWh nameplate. Published on Glassline and Yard.",adderUsd:6400,massFactor:1.03},{id:"expedition",name:"Expedition pack",kwh:96,note:"96 kWh nameplate. Extra mass, no towing claim.",adderUsd:11200,massFactor:1.06}],ee=[{id:"rear",name:"Rear motor",note:"One motor, published on Cinder and Yard.",adderUsd:0,consumptionFactor:1},{id:"dual",name:"Dual motor",note:"Front and rear. Published on Glassline.",adderUsd:4800,consumptionFactor:1.06}],$={cinder:{modelId:"cinder",finishId:"paper-white",textileId:"oat-wool",wheelId:"ruled-18",packId:"city",driveId:"rear"},glassline:{modelId:"glassline",finishId:"survey-pine",textileId:"ink-cloth",wheelId:"split-19",packId:"distance",driveId:"dual"},yard:{modelId:"yard",finishId:"kiln-clay",textileId:"pine-twill",wheelId:"ruled-18",packId:"distance",driveId:"rear"}},q=[{id:"tue-am",label:"Tuesday, 10:00–12:00"},{id:"tue-pm",label:"Tuesday, 14:00–16:00"},{id:"wed-am",label:"Wednesday, 10:00–12:00"},{id:"wed-pm",label:"Wednesday, 14:00–16:00"},{id:"thu-am",label:"Thursday, 10:00–12:00"},{id:"thu-pm",label:"Thursday, 14:00–16:00"}],ge=["studio","line","specify","range"],L={studio:{index:"01",label:"Studio",title:"Measured editions."},line:{index:"02",label:"Line",title:"Three bodies."},specify:{index:"03",label:"Specify",title:"Build a sheet."},range:{index:"04",label:"Range",title:"Kilometres, on paper."}};function H(e){return le.includes(e)}function ve(e){return re.includes(e)}function ye(e){return ce.includes(e)}function $e(e){return ue.includes(e)}function G(e){return he.includes(e)}function we(e){return pe.includes(e)}function Ie(e){return me.includes(e)}function ke(e){return fe.includes(e)}function xe(e){return be.includes(e)}function te(e){return ge.includes(e)}function E(e){const t=C.find(n=>n.id===e);if(!t)throw new Error(`Unknown edition ${e}`);return t}function U(e){const t=X.find(n=>n.id===e);if(!t)throw new Error(`Unknown finish ${e}`);return t}function V(e){const t=z.find(n=>n.id===e);if(!t)throw new Error(`Unknown textile ${e}`);return t}function D(e){const t=Q.find(n=>n.id===e);if(!t)throw new Error(`Unknown wheel ${e}`);return t}function T(e){const t=J.find(n=>n.id===e);if(!t)throw new Error(`Unknown pack ${e}`);return t}function F(e){const t=ee.find(n=>n.id===e);if(!t)throw new Error(`Unknown drive ${e}`);return t}function Ce(e,t){return e.modelId===t.modelId&&e.finishId===t.finishId&&e.textileId===t.textileId&&e.wheelId===t.wheelId&&e.packId===t.packId&&e.driveId===t.driveId}function ne(e){e.setAttribute("closedby","closerequest"),"closedBy"in e&&(e.closedBy="closerequest")}function Ee(e,t){ne(e);let n=!1,i=!1;const a=u=>{const o=e.getBoundingClientRect();return u.clientX<o.left||u.clientX>o.right||u.clientY<o.top||u.clientY>o.bottom},s=u=>{const o=e;if(!(o instanceof HTMLElement))return!1;const m=u.target;if(m instanceof Node&&o.contains(m)&&m!==o)return!1;const f=o.getBoundingClientRect(),B=u.clientX<f.left||u.clientX>f.right||u.clientY<f.top||u.clientY>f.bottom;return m===o?B:B||m===e||m instanceof Node&&e.contains(m)&&!o.contains(m)},d=()=>{window.setTimeout(()=>{e.isConnected&&e.open&&e.close()},0)},c=u=>{n=a(u),i=!1},l=u=>{i=a(u)},p=u=>{if(u.detail===0){n=!1;return}if(!s(u)){n=!1;return}const o=n,m=i;n=!1,i=!1,o&&m&&a(u)&&e.open&&d()};return(!e.hasAttribute("closedby")||e.getAttribute("closedby")==="any")&&(e.setAttribute("closedby","closerequest"),"closedBy"in e&&(e.closedBy="closerequest")),e.addEventListener("pointerdown",c,!0),e.addEventListener("pointerup",l,!0),e.addEventListener("click",p,!0),()=>{e.removeEventListener("pointerdown",c,!0),e.removeEventListener("pointerup",l,!0),e.removeEventListener("click",p,!0)}}function r(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function Me(e){let t=2166136261;for(let n=0;n<e.length;n+=1)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function Se(e,t,n){const i=`${e.trim().toLowerCase()}|${t}|${n}|mire-atelier`;return`MIRE-VIS-${Me(i).toString(16).toUpperCase().padStart(8,"0")}`}const S={tempC:20,speedKmh:90,cargoKg:75,climateOn:!1},y={tempMin:-10,tempMax:40,speedMin:50,speedMax:140,cargoMin:0,cargoMax:450,usableFraction:.93,coldPerDegree:.012,heatPerDegree:.006,climateMild:1.03,climateHard:1.08,climateHardBelowC:18,climateHardAboveC:24,cargoPerKg:35e-5};function W(e,t,n){return Number.isFinite(e)?Math.min(n,Math.max(t,e)):t}function ae(e){return{tempC:W(Math.round(e.tempC),y.tempMin,y.tempMax),speedKmh:W(Math.round(e.speedKmh),y.speedMin,y.speedMax),cargoKg:W(Math.round(e.cargoKg),y.cargoMin,y.cargoMax),climateOn:e.climateOn}}function R(e,t){const n=ae(t),i=E(e.modelId),a=T(e.packId),s=D(e.wheelId),d=F(e.driveId),c=n.speedKmh/S.speedKmh,l=.72+.28*c*c,p=n.tempC<S.tempC?1+(S.tempC-n.tempC)*y.coldPerDegree:1+(n.tempC-S.tempC)*y.heatPerDegree,u=n.climateOn?n.tempC<y.climateHardBelowC||n.tempC>y.climateHardAboveC?y.climateHard:y.climateMild:1,o=1+Math.max(0,n.cargoKg-S.cargoKg)*y.cargoPerKg,m=Math.round(i.whPerKm*l*p*u*o*s.consumptionFactor*d.consumptionFactor*a.massFactor),f=a.kwh*1e3*y.usableFraction;return{km:Math.round(f/m),whPerKm:m,usableWh:f}}function Le(e){return R(e,S)}function ie(e,t,n){return["city","distance","expedition"].map(i=>({packId:i,km:R({...t,modelId:e,packId:i},n).km}))}const Te=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}),se=new Intl.NumberFormat("en-US");function b(e){return Te.format(e)}function I(e){return se.format(e)}function x(e){return`${se.format(e)} km`}function k(e){const t=E(e.modelId),n=U(e.finishId),i=V(e.textileId),a=D(e.wheelId),s=T(e.packId),d=F(e.driveId),c=Le(e),l=[{id:"edition",label:`${t.name} edition`,amountUsd:t.baseUsd},{id:"finish",label:n.name,amountUsd:n.adderUsd},{id:"textile",label:i.name,amountUsd:i.adderUsd},{id:"wheel",label:a.name,amountUsd:a.adderUsd},{id:"pack",label:`${s.name} · ${s.kwh} kWh`,amountUsd:s.adderUsd},{id:"drive",label:d.name,amountUsd:d.adderUsd}],p=l.reduce((u,o)=>u+o.amountUsd,0);return{lines:l,totalUsd:p,referenceKm:c.km,referenceWhPerKm:c.whPerKm}}function Ue(e){const t=E(e.modelId),n=U(e.finishId),i=V(e.textileId),a=D(e.wheelId),s=T(e.packId),d=F(e.driveId),c=k(e),l=e.driveId==="dual"?t.studioZeroToHundredDual:t.studioZeroToHundredRear,p=c.lines.map(u=>`${u.label}: ${u.amountUsd===0?"included":b(u.amountUsd)}`).join(`
`);return["MIRE ATELIER — specification sheet","Fabricated demo brand. Not a vehicle offer and not a payment.","",`Edition: ${t.name} (${t.bodyLabel})`,`Length ${t.lengthMm} mm · Width ${t.widthMm} mm · Height ${t.heightMm} mm`,`Wheelbase ${t.wheelbaseMm} mm · Seats ${t.seats} · Cargo ${t.cargoLiters} L · Cd ${t.dragCd.toFixed(2)}`,`Finish: ${n.name}`,`Textile: ${i.name}`,`Wheel: ${a.name}`,`Pack: ${s.name} (${s.kwh} kWh nameplate)`,`Drive: ${d.name}`,`Studio 0–100 km/h label: ${l} (model, not a measured test)`,`Reference range at 20°C, 90 km/h, climate off, 75 kg: ${c.referenceKm} km`,"",p,`Studio estimate: ${b(c.totalUsd)}`,"","Haldenfeld address, prices, and ranges are synthetic."].join(`
`)}function Be(e,t,n){if(t<=0)return null;switch(n){case"ArrowRight":return(e+1)%t;case"ArrowLeft":return(e-1+t)%t;case"Home":return 0;case"End":return t-1;default:return null}}const Pe=""+new URL("bench-DunKUiEi.webp",import.meta.url).href,He=""+new URL("cinder-XdsXZ62x.webp",import.meta.url).href,Ae=""+new URL("glassline-DTc0pXHE.webp",import.meta.url).href,Ke=""+new URL("yard-Btn9rPyU.webp",import.meta.url).href,De={cinder:He,glassline:Ae,yard:Ke},Fe=Pe;function oe(e){const t=De[e];if(!t)throw new Error(`Missing atelier photograph for ${e}`);return t}function Re(e,t,n){const i=U($[e.id].finishId);return t.id===i.id?n==="specify"?`Published ${i.name} coat.`:"":`The photograph shows the published ${i.name} coat.`}function de(e,t,n,i){const a=Re(e,t,n),s=i?`<p class="scrim-price"><span class="sr-only">Studio estimate </span>${r(i)}</p>`:"",d=a?`<p class="scrim-note">${r(a)}</p>`:"",c=`${e.name} ${e.bodyLabel.toLowerCase()} in the Haldenfeld atelier. The photograph shows the published ${U($[e.id].finishId).name} coat.`;return`<figure class="plate-photo">
    <img src="${r(oe(e.id))}" alt="${r(c)}" width="1280" height="720" />
    <figcaption class="plate-scrim">
      <p class="scrim-kicker">${r(e.index)} · ${r(e.name)}</p>
      ${s}
      ${d}
    </figcaption>
  </figure>`}function A(e){return{modelId:e.modelId,finishId:e.finishId,textileId:e.textileId,wheelId:e.wheelId,packId:e.packId,driveId:e.driveId}}function Oe(e){return e==="400"?400:e==="500"?500:0}function Ne(e){const t=Oe(e.lineBand),i=[...C.filter(a=>e.lineBody!=="all"&&a.body!==e.lineBody?!1:k($[a.id]).referenceKm>=t)];return i.sort((a,s)=>e.lineSort==="price"?k($[a.id]).totalUsd-k($[s.id]).totalUsd:e.lineSort==="range"?k($[s.id]).referenceKm-k($[a.id]).referenceKm:a.index.localeCompare(s.index)),i}function P(e,t,n,i,a,s=""){return`<button type="button" class="choice" id="choice-${r(e)}-${r(t)}" data-action="${r(e)}" data-value="${r(t)}" aria-pressed="${n?"true":"false"}">
    ${s}
    <span class="choice-copy"><span class="choice-title">${r(i)}</span><span class="choice-detail">${r(a)}</span></span>
  </button>`}function We(e){const t=A(e),n=E(e.modelId),i=U(e.finishId),a=k(t),s=L.studio;return`<header class="view-intro">
    <p class="index">${s.index} — ${s.label}</p>
    <h1 id="page-heading" tabindex="-1">${s.title}</h1>
    <p class="lede">Three electric editions, photographed in the quarry-court atelier. Pick a body, then carry the same sheet into Specify. Nothing on this desk is a deposit.</p>
  </header>
  <div class="bento">
    <section class="cell span-8 plate">
      ${de(n,i,"studio",b(a.totalUsd))}
      <dl class="dims">
        <div><dt>Length</dt><dd>${I(n.lengthMm)} mm</dd></div>
        <div><dt>Width</dt><dd>${I(n.widthMm)} mm</dd></div>
        <div><dt>Height</dt><dd>${I(n.heightMm)} mm</dd></div>
        <div><dt>Wheelbase</dt><dd>${I(n.wheelbaseMm)} mm</dd></div>
      </dl>
    </section>
    <section class="cell span-4 sheet-facts">
      <p class="index">This sheet</p>
      <h2>${r(n.name)}</h2>
      <p>${r(n.summary)}</p>
      <p class="quiet">${r(i.name)}</p>
      <dl class="dims dims-stack">
        <div><dt>Seats</dt><dd>${n.seats}</dd></div>
        <div><dt>Pack</dt><dd>${r(T(e.packId).name)}</dd></div>
        <div><dt>Cd</dt><dd>${n.dragCd.toFixed(2)}</dd></div>
        <div><dt>Reference</dt><dd>${x(a.referenceKm)}</dd></div>
      </dl>
      <p class="fine">Reference is 20°C, 90 km/h, climate off, and 75 kg. Cd is a studio figure.</p>
      <div class="plate-switch" role="group" aria-label="Place an edition on the plate">
        ${C.map(d=>`<button type="button" class="text-button" data-action="select-model" data-value="${d.id}" aria-pressed="${d.id===e.modelId?"true":"false"}">${r(d.name)}</button>`).join("")}
      </div>
    </section>
    ${C.map(d=>`<article class="cell span-4 edition-card">
        <img class="card-photo" src="${r(oe(d.id))}" alt="${r(`${d.name} ${d.bodyLabel.toLowerCase()} in the atelier.`)}" width="1280" height="720" loading="lazy" />
        <p class="index">${d.index}</p>
        <h2>${r(d.name)}</h2>
        <p>${r(d.bodyLabel)} · ${I(d.cargoLiters)} L cargo</p>
        <button type="button" class="text-button" data-action="specify-model" data-value="${d.id}">Specify ${r(d.name)}</button>
      </article>`).join("")}
    <section class="cell span-7">
      <p class="index">What this desk will not do</p>
      <ul class="plain">
        <li>It will not take a card, a deposit, or a finance application.</li>
        <li>It will not quote a certified range cycle, a safety rating, or a delivery date.</li>
        <li>It will not claim a relationship with any production automaker.</li>
      </ul>
    </section>
    <section class="cell span-5 hours-cell">
      <img class="bench-photo" src="${r(Fe)}" alt="Oat wool, ink cloth, and pine twill folded on the atelier bench, with a disc wheel." width="1280" height="720" loading="lazy" />
      <p class="index">Studio hours</p>
      <p>Tuesday to Thursday, 10:00–16:00. Friday to Monday are measuring days. The Quarry Court address in Haldenfeld is fictional.</p>
      <button type="button" class="solid-button" data-action="open-visit">Request a studio hour</button>
    </section>
  </div>`}function qe(e){const t=L.line,n=Ne(e),i=Math.max(...C.map(l=>l.lengthMm)),a=[{id:"all",label:"All bodies"},{id:"coupe",label:"Coupe"},{id:"tourer",label:"Tourer"},{id:"estate",label:"Estate"}],s=[{id:"all",label:"Any reference"},{id:"400",label:"400 km and above"},{id:"500",label:"500 km and above"}],d='<p class="quiet table-note">Published studio sheets. Prices and ranges are synthetic, and they ignore the draft on Specify until you reset that draft to the published sheet.</p>',c=n.length?`${d}<div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">Edition</th>
              <th scope="col">Body</th>
              <th scope="col">Seats</th>
              <th scope="col">Cargo</th>
              <th scope="col">Cd</th>
              <th scope="col">Reference</th>
              <th scope="col">Published sheet</th>
              <th scope="col">Action</th>
            </tr>
          </thead>
          <tbody>
            ${n.map(l=>{const p=k($[l.id]);return`<tr>
                  <th scope="row" data-label="Edition">${r(l.name)}</th>
                  <td data-label="Body">${r(l.bodyLabel)}</td>
                  <td data-label="Seats">${l.seats}</td>
                  <td data-label="Cargo">${I(l.cargoLiters)} L</td>
                  <td data-label="Cd">${l.dragCd.toFixed(2)}</td>
                  <td data-label="Reference">${x(p.referenceKm)}</td>
                  <td data-label="Published sheet">${b(p.totalUsd)}</td>
                  <td data-label="Action"><button type="button" class="text-button" data-action="specify-model" data-value="${l.id}">Specify</button></td>
                </tr>`}).join("")}
          </tbody>
        </table>
      </div>`:`${d}<div class="empty">
        <p class="index">Line</p>
        <h2>No published sheet clears this line.</h2>
        <p>Glassline is the longest reference on the line, and it still sits under 500 km at 20°C and 90 km/h. Lower the range filter to see the editions that do exist.</p>
        <button type="button" class="solid-button" data-action="line-band" data-value="all">Show every published sheet</button>
      </div>`;return`<header class="view-intro">
    <p class="index">${t.index} — ${t.label}</p>
    <h1 id="page-heading" tabindex="-1">${t.title}</h1>
    <p class="lede">Filters use the published sheet for each edition. The draft you build under Specify does not move these rows.</p>
  </header>
  <div class="toolbar">
    <div class="filter-group" role="group" aria-label="Body">
      ${a.map(l=>`<button type="button" class="chip" data-action="line-body" data-value="${l.id}" aria-pressed="${e.lineBody===l.id?"true":"false"}">${r(l.label)}</button>`).join("")}
    </div>
    <div class="filter-group" role="group" aria-label="Published reference range">
      ${s.map(l=>`<button type="button" class="chip" data-action="line-band" data-value="${l.id}" aria-pressed="${e.lineBand===l.id?"true":"false"}">${r(l.label)}</button>`).join("")}
    </div>
    <label class="sort-label" for="line-sort">Sort
      <select id="line-sort" data-action="line-sort">
        <option value="index" ${e.lineSort==="index"?"selected":""}>Catalog index</option>
        <option value="price" ${e.lineSort==="price"?"selected":""}>Published price, low to high</option>
        <option value="range" ${e.lineSort==="range"?"selected":""}>Reference range, high to low</option>
      </select>
    </label>
  </div>
  <p class="count" aria-live="polite">Showing ${n.length} of ${C.length} published sheets.</p>
  ${c}
  <section class="length-block">
    <p class="index">Shared length scale</p>
    <h2>Overall length, nose to tail</h2>
    <div class="length-list">
      ${C.map(l=>{const p=Math.round(l.lengthMm/i*1e3)/10;return`<div class="length-row${l.id===e.modelId?" is-active":""}">
          <span>${r(l.name)}</span>
          <span class="length-track"><span class="length-fill" style="width:${p}%"></span></span>
          <span class="num">${I(l.lengthMm)} mm</span>
        </div>`}).join("")}
    </div>
    <p class="quiet">Glassline is the longest edition at ${I(E("glassline").lengthMm)} mm. The bars share one scale. The atelier photographs are portraits, not this scale.</p>
  </section>`}function je(e){const t=L.specify,n=A(e),i=E(e.modelId),a=U(e.finishId),s=k(n),d=k($[e.modelId]),c=Ce(n,$[e.modelId]),l=s.totalUsd-d.totalUsd,p=c?"This matches the published sheet.":l===0?"The total matches the published sheet, with a different mix.":l>0?`${b(l)} above the published ${i.name} sheet.`:`${b(Math.abs(l))} below the published ${i.name} sheet.`,u=e.driveId==="dual"?i.studioZeroToHundredDual:i.studioZeroToHundredRear;return`<header class="view-intro">
    <p class="index">${t.index} — ${t.label}</p>
    <h1 id="page-heading" tabindex="-1">${t.title}</h1>
    <p class="lede">Changing the edition keeps the mineral, cloth, wheel, pack, and drive, so the three bodies can wear one specification. Arrow keys move the edition tabs.</p>
  </header>
  <div class="specify">
    <div class="specify-main">
      <div class="tablist" role="tablist" aria-label="Editions">
        ${C.map(o=>{const m=o.id===e.modelId;return`<button type="button" class="tab" role="tab" id="tab-${o.id}" data-action="select-model" data-value="${o.id}" aria-selected="${m?"true":"false"}" aria-controls="panel-edition" tabindex="${m?"0":"-1"}">${o.index} ${r(o.name)}</button>`}).join("")}
      </div>
      <div role="tabpanel" id="panel-edition" aria-labelledby="tab-${i.id}" class="panel">
        ${de(i,a,"specify")}
        <p class="quiet">${r(i.summary)}</p>
      </div>
      <div class="options">
        <fieldset class="span-3">
          <legend>Exterior mineral</legend>
          <div class="choices">
            ${X.map(o=>P("finish",o.id,o.id===e.finishId,o.name,o.adderUsd===0?"Included":b(o.adderUsd),`<span class="swatch" style="background:${o.hex}"></span>`)).join("")}
          </div>
        </fieldset>
        <fieldset class="span-3">
          <legend>Cabin textile</legend>
          <div class="choices">
            ${z.map(o=>P("textile",o.id,o.id===e.textileId,o.name,o.adderUsd===0?`${o.note}`:`${o.note} ${b(o.adderUsd)}`)).join("")}
          </div>
        </fieldset>
        <fieldset class="span-2">
          <legend>Wheel</legend>
          <div class="choices">
            ${Q.map(o=>P("wheel",o.id,o.id===e.wheelId,o.name,o.adderUsd===0?"Included":b(o.adderUsd))).join("")}
          </div>
        </fieldset>
        <fieldset class="span-2">
          <legend>Pack</legend>
          <div class="choices">
            ${J.map(o=>P("pack",o.id,o.id===e.packId,`${o.name}`,`${o.kwh} kWh · ${o.adderUsd===0?"included":b(o.adderUsd)}`)).join("")}
          </div>
        </fieldset>
        <fieldset class="span-2">
          <legend>Drive</legend>
          <div class="choices">
            ${ee.map(o=>P("drive",o.id,o.id===e.driveId,o.name,o.adderUsd===0?"Included":b(o.adderUsd))).join("")}
          </div>
        </fieldset>
      </div>
    </div>
    <aside class="rail" aria-label="Specification total">
      <p class="index">Studio estimate</p>
      <p class="total" id="sheet-total">${b(s.totalUsd)}</p>
      <p id="sheet-summary" aria-live="polite">${r(i.name)}, ${x(s.referenceKm)} reference, ${b(s.totalUsd)}.</p>
      <p class="quiet">${r(p)}</p>
      <ul class="lines">
        ${s.lines.map(o=>`<li><span>${r(o.label)}</span><span class="num">${o.amountUsd===0?"Incl.":b(o.amountUsd)}</span></li>`).join("")}
      </ul>
      <dl class="dims dims-stack">
        <div><dt>Reference range</dt><dd>${x(s.referenceKm)}</dd></div>
        <div><dt>At that point</dt><dd>${I(s.referenceWhPerKm)} Wh/km</dd></div>
        <div><dt>Studio 0–100</dt><dd>${r(u)}</dd></div>
        <div><dt>Pack</dt><dd>${T(e.packId).kwh} kWh</dd></div>
      </dl>
      <p class="fine">0–100 labels are studio model times, not instrumented tests. Reference range uses 20°C, 90 km/h, climate off, and 75 kg.</p>
      <button type="button" class="solid-button" data-action="open-sheet">Issue specification sheet</button>
      <button type="button" class="text-button" data-action="reset-spec">Reset ${r(i.name)} to published</button>
      <a class="text-link" href="#range">Open the range desk</a>
    </aside>
  </div>`}function Ve(e){const t=L.range,n=A(e),i=E(e.modelId),a=R(n,e.climate),s=ie(e.modelId,n,e.climate),d=Math.max(...s.map(l=>l.km),1),c=e.climate;return`<header class="view-intro">
    <p class="index">${t.index} — ${t.label}</p>
    <h1 id="page-heading" tabindex="-1">${t.title}</h1>
    <p class="lede">The desk applies the current ${r(i.name)} sheet — ${r(D(e.wheelId).name)}, ${r(F(e.driveId).name)}, ${r(V(e.textileId).name)} — across three packs. Move the sliders. The page does not pretend this is a WLTP figure.</p>
  </header>
  <div class="specify">
    <form class="range-form" id="range-form">
      <div class="slider-block">
        <label for="temp">Outside air <output id="temp-out" for="temp">${c.tempC}°C</output></label>
        <input id="temp" type="range" min="-10" max="40" step="1" value="${c.tempC}" data-range="temp" />
      </div>
      <div class="slider-block">
        <label for="speed">Cruise speed <output id="speed-out" for="speed">${c.speedKmh} km/h</output></label>
        <input id="speed" type="range" min="50" max="140" step="1" value="${c.speedKmh}" data-range="speed" />
      </div>
      <div class="slider-block">
        <label for="cargo">Cargo above the driver <output id="cargo-out" for="cargo">${c.cargoKg} kg</output></label>
        <input id="cargo" type="range" min="0" max="450" step="5" value="${c.cargoKg}" data-range="cargo" />
      </div>
      <label class="check-line" for="climate-on">
        <input id="climate-on" type="checkbox" data-range="climate" ${c.climateOn?"checked":""} />
        Cabin climate on
      </label>
      <p class="fine">75 kg is the reference driver mass already inside the model. The cargo slider is weight beyond that. Climate costs 3% inside 18–24°C and 8% outside that band.</p>
    </form>
    <section class="rail" aria-label="Range result">
      <p class="index">${r(i.name)} · ${r(T(e.packId).name)}</p>
      <p class="total" id="range-km">${x(a.km)}</p>
      <p id="range-summary" aria-live="polite">${x(a.km)} at ${c.speedKmh} km/h and ${c.tempC}°C, ${c.climateOn?"climate on":"climate off"}, ${c.cargoKg} kg cargo. ${I(a.whPerKm)} Wh/km.</p>
      <div class="pack-bars" id="pack-bars">
        ${s.map(l=>{const p=T(l.packId),u=Math.round(l.km/d*1e3)/10;return`<div class="pack-row${l.packId===e.packId?" is-active":""}">
              <span>${r(p.name.replace(" pack",""))}</span>
              <span class="length-track"><span class="length-fill" id="bar-${l.packId}" style="width:${u}%"></span></span>
              <span class="num" id="bar-km-${l.packId}">${x(l.km)}</span>
            </div>`}).join("")}
      </div>
      <button type="button" class="text-button" data-action="use-pack" data-value="city">Keep City on the sheet</button>
      <button type="button" class="text-button" data-action="use-pack" data-value="distance">Keep Distance on the sheet</button>
      <button type="button" class="text-button" data-action="use-pack" data-value="expedition">Keep Expedition on the sheet</button>
    </section>
  </div>
  <section class="formula">
    <p class="index">The arithmetic</p>
    <p>Usable energy is 93% of the nameplate. Watt-hours per kilometre start at ${i.whPerKm} for ${r(i.name)}, then multiply by speed (0.72 + 0.28 × (km/h ÷ 90)²), temperature (1.2% per degree under 20°C, 0.6% per degree over), climate, cargo above 75 kg (0.035% per kilogram), the wheel factor, the drive factor, and the pack mass factor. The result is rounded to the nearest kilometre.</p>
  </section>`}function Ge(e,t){return e==="studio"?We(t):e==="line"?qe(t):e==="specify"?je(t):Ve(t)}function _e(){const e=Object.keys(L).map(i=>{const a=L[i];return`<a href="#${i}" data-nav="${i}">${a.index} ${r(a.label)}</a>`}).join(""),t=q.map(i=>`<option value="${i.id}">${r(i.label)}</option>`).join(""),n=C.map(i=>`<option value="${i.id}">${r(i.name)}</option>`).join("");return`<p class="disclosure" role="note">Demo disclosure · Fabricated fixtures. Nothing on this page is billed.</p>
  <header class="mast">
    <a class="brand" href="#studio">
      <svg class="mark" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
        <circle cx="16" cy="16" r="11" fill="none" stroke="currentColor" stroke-width="1.5"></circle>
        <path d="M16 3.5v5.5M16 23v5.5M3.5 16H9M23 16h5.5" stroke="currentColor" stroke-width="1.5"></path>
        <circle cx="16" cy="16" r="1.7" fill="currentColor"></circle>
      </svg>
      <span>
        <span class="brand-name">Mire Atelier</span>
        <span class="brand-meta">Demo Brand · Electric line</span>
      </span>
    </a>
    <nav class="nav" aria-label="Sections">${e}</nav>
  </header>
  <aside class="plate-ribbon" aria-label="Edition on the plate">
    <div class="plate-ribbon-copy">
      <p class="index">On the plate</p>
      <p class="plate-ribbon-name" id="ribbon-name"></p>
    </div>
    <a class="ribbon-link" href="#specify">Specify this edition</a>
  </aside>
  <main id="view"></main>
  <footer class="colophon">
    <p>Mire Atelier (Demo Brand) · Quarry Court 12, Haldenfeld. That address is fictional.</p>
    <p>Specification figures are studio math for this demo. They are not a homologation, a lease, or an inventory feed.</p>
    <button type="button" class="text-button" data-action="open-visit">Request a studio hour</button>
  
<div class="demo-disclosure-note">Mire Atelier is a fabricated demo brand. Editions, prices, ranges, and the Haldenfeld address are synthetic. This page does not sell vehicles and does not take payment.</div>
</footer>
  <dialog id="sheet-dialog" closedby="closerequest" aria-labelledby="sheet-title">
    <div class="dialog-bar">
      <h2 id="sheet-title">Specification sheet</h2>
      <button type="button" class="text-button" data-action="close-dialog" data-dialog="sheet-dialog">Close</button>
    </div>
    <div class="dialog-body">
      <pre id="sheet-text" class="sheet-text"></pre>
      <p id="copy-status" role="status"></p>
      <button type="button" class="solid-button" data-action="copy-sheet">Copy sheet text</button>
    </div>
  </dialog>
  <dialog id="visit-dialog" closedby="closerequest" aria-labelledby="visit-title">
    <div class="dialog-bar">
      <h2 id="visit-title">Request a studio hour</h2>
      <button type="button" class="text-button" data-action="close-dialog" data-dialog="visit-dialog">Close</button>
    </div>
    <form id="visit-form" class="dialog-body" novalidate>
      <p>The request stays in this browser. The held code is an FNV-1a checksum of the name, edition, and window. Nothing is sent and nothing is reserved.</p>
      <label for="visit-name">Name</label>
      <input id="visit-name" name="name" type="text" autocomplete="name" maxlength="80" required />
      <label for="visit-email">Email</label>
      <input id="visit-email" name="email" type="email" autocomplete="email" maxlength="120" required />
      <label for="visit-edition">Edition to discuss</label>
      <select id="visit-edition" name="edition">${n}</select>
      <label for="visit-window">Studio window</label>
      <select id="visit-window" name="window">${t}</select>
      <div id="visit-feedback" aria-live="polite"></div>
      <button type="submit" class="solid-button">Hold this hour on the sheet</button>
    </form>
  </dialog>`}function Ye(e){const t=A(e),n=R(t,e.climate),i=ie(e.modelId,t,e.climate),a=Math.max(...i.map(d=>d.km),1),s=e.climate;return{kmLabel:x(n.km),summary:`${x(n.km)} at ${s.speedKmh} km/h and ${s.tempC}°C, ${s.climateOn?"climate on":"climate off"}, ${s.cargoKg} kg cargo. ${I(n.whPerKm)} Wh/km.`,bars:i.map(d=>({id:d.packId,width:Math.round(d.km/a*1e3)/10,label:x(d.km)}))}}const Ze=/^[^\s@]+@[^\s@]+\.[^\s@]+$/,Xe=$.glassline,h={...Xe,lineBody:"all",lineBand:"all",lineSort:"index",climate:{...S}};let _=null,j="";function ze(){const e=document.querySelector("#app");if(!(e instanceof HTMLElement))throw new Error("Mire Atelier mount node #app is missing.");return e}function g(){const e=location.hash.replace(/^#/,"");return te(e)?e:"studio"}function Qe(e){document.querySelectorAll("[data-nav]").forEach(t=>{t.dataset.nav===e?t.setAttribute("aria-current","page"):t.removeAttribute("aria-current")})}function Je(){const e=E(h.modelId),t=document.getElementById("ribbon-name");t&&(t.textContent=e.name)}function v(e,t=!1){const n=document.querySelector("#view");n instanceof HTMLElement&&(n.innerHTML=Ge(e,h),Qe(e),Je(),document.title=`${L[e].title} — Mire Atelier (Demo Brand)`,t&&(n.classList.remove("is-entering"),n.offsetWidth,n.classList.add("is-entering")))}function Y(e){var a;const t=location.hash.replace(/^#/,"");if(!te(t))try{history.replaceState(null,"","#studio")}catch{}const n=g(),i=n!==_;_=n,v(n,e&&i),e&&i&&((a=document.getElementById("page-heading"))==null||a.focus())}function w(e){const t=document.querySelector(e);t instanceof HTMLElement&&t.focus()}function et(e,t){h.modelId=e;const n=g();if(n==="specify"){v(n),w(`#tab-${e}`);return}location.hash="specify"}function Z(e){const t=document.getElementById(e);if(t instanceof HTMLDialogElement){if(e==="sheet-dialog"){j=Ue(A(h));const n=document.getElementById("sheet-text"),i=document.getElementById("copy-status");n&&(n.textContent=j),i&&(i.textContent="")}if(e==="visit-dialog"){const n=document.getElementById("visit-edition");n instanceof HTMLSelectElement&&(n.value=h.modelId)}t.open||(ne(t),t.showModal())}}function tt(){const e=Ye(h),t=document.getElementById("range-km"),n=document.getElementById("range-summary"),i=document.getElementById("temp-out"),a=document.getElementById("speed-out"),s=document.getElementById("cargo-out");t&&(t.textContent=e.kmLabel),n&&(n.textContent=e.summary),i&&(i.textContent=`${h.climate.tempC}°C`),a&&(a.textContent=`${h.climate.speedKmh} km/h`),s&&(s.textContent=`${h.climate.cargoKg} kg`);for(const d of e.bars){const c=document.getElementById(`bar-${d.id}`),l=document.getElementById(`bar-km-${d.id}`);c instanceof HTMLElement&&(c.style.width=`${d.width}%`),l&&(l.textContent=d.label)}}function nt(e){const t=e.target;if(!(t instanceof Element))return;const n=t.closest("[data-action]");if(!n)return;const i=n.dataset.action??"",a=n.dataset.value??"";if(i==="select-model"&&H(a)){h.modelId=a,v(g());const s=document.getElementById(`tab-${a}`);s instanceof HTMLElement?s.focus():w(`[data-action="select-model"][data-value="${CSS.escape(a)}"]`);return}if(i==="specify-model"&&H(a)){et(a);return}if(i==="finish"&&ve(a)){h.finishId=a,v(g()),w(`#choice-finish-${CSS.escape(a)}`);return}if(i==="textile"&&ye(a)){h.textileId=a,v(g()),w(`#choice-textile-${CSS.escape(a)}`);return}if(i==="wheel"&&$e(a)){h.wheelId=a,v(g()),w(`#choice-wheel-${CSS.escape(a)}`);return}if(i==="pack"&&G(a)){h.packId=a,v(g()),w(`#choice-pack-${CSS.escape(a)}`);return}if(i==="drive"&&we(a)){h.driveId=a,v(g()),w(`#choice-drive-${CSS.escape(a)}`);return}if(i==="use-pack"&&G(a)){h.packId=a,v(g()),w(`[data-action="use-pack"][data-value="${CSS.escape(a)}"]`);return}if(i==="line-body"&&Ie(a)){h.lineBody=a,v(g()),w(`[data-action="line-body"][data-value="${CSS.escape(a)}"]`);return}if(i==="line-band"&&ke(a)){h.lineBand=a,v(g()),w(`[data-action="line-band"][data-value="${CSS.escape(a)}"]`);return}if(i==="reset-spec"&&H(h.modelId)){const s=$[h.modelId];h.finishId=s.finishId,h.textileId=s.textileId,h.wheelId=s.wheelId,h.packId=s.packId,h.driveId=s.driveId,v(g()),w('[data-action="reset-spec"]');return}if(i==="open-sheet"){Z("sheet-dialog");return}if(i==="open-visit"){Z("visit-dialog");return}if(i==="close-dialog"){const s=document.getElementById(n.dataset.dialog??"");s instanceof HTMLDialogElement&&window.setTimeout(()=>{s.isConnected&&s.open&&s.close()},0);return}if(i==="copy-sheet"){const s=document.getElementById("copy-status");navigator.clipboard.writeText(j).then(()=>{s&&(s.textContent="Sheet text copied to the clipboard.")},()=>{s&&(s.textContent="Clipboard is unavailable here. Select the sheet text above and copy it from the browser menu.")})}}function at(e){const t=e.target;if(t instanceof HTMLSelectElement&&t.dataset.action==="line-sort"&&xe(t.value)){h.lineSort=t.value,v(g());const n=document.getElementById("line-sort");n instanceof HTMLSelectElement&&n.focus()}}function it(e){const t=e.target;if(!(t instanceof HTMLInputElement))return;const n=t.dataset.range;n&&(n==="temp"&&(h.climate.tempC=Number(t.value)),n==="speed"&&(h.climate.speedKmh=Number(t.value)),n==="cargo"&&(h.climate.cargoKg=Number(t.value)),n==="climate"&&(h.climate.climateOn=t.checked),h.climate=ae(h.climate),tt())}function K(e,t){if(t){e.setAttribute("aria-invalid","true"),e.setAttribute("aria-describedby","visit-feedback");return}e.removeAttribute("aria-invalid"),e.removeAttribute("aria-describedby")}function st(e){const t=e.target;if(!(t instanceof HTMLFormElement)||t.id!=="visit-form")return;e.preventDefault();const n=document.getElementById("visit-name"),i=document.getElementById("visit-email"),a=document.getElementById("visit-edition"),s=document.getElementById("visit-window"),d=document.getElementById("visit-feedback");if(!(n instanceof HTMLInputElement)||!(i instanceof HTMLInputElement)||!(a instanceof HTMLSelectElement)||!(s instanceof HTMLSelectElement)||!(d instanceof HTMLElement))return;const c=n.value.trim(),l=i.value.trim(),p=c.length<2,u=!Ze.test(l),o=!H(a.value),m=!q.some(M=>M.id===s.value),f=[];if(p&&f.push("Enter a name of at least two characters."),u&&f.push("Enter an email address with a name and a domain."),o&&f.push("Choose an edition."),m&&f.push("Choose a studio window."),K(n,p),K(i,u),K(a,o),K(s,m),f.length>0){d.setAttribute("role","alert"),d.innerHTML=`<ul class="errors">${f.map(N=>`<li>${N}</li>`).join("")}</ul>`;const M=[n,i,a,s].find(N=>N.getAttribute("aria-invalid")==="true");M==null||M.focus();return}const B=Se(c,a.value,s.value),O=q.find(M=>M.id===s.value);d.setAttribute("role","status"),d.innerHTML=`<p class="confirm"><strong>${B}</strong> is held on this sheet for ${r(c)}. ${r((O==null?void 0:O.label)??"The chosen window")} stays in this browser only. No message was sent and no vehicle was reserved.</p>`}function ot(e){var c;const t=e.target;if(!(t instanceof HTMLElement)||t.getAttribute("role")!=="tab")return;const n=[...document.querySelectorAll('[role="tab"]')],i=n.indexOf(t),a=Be(i,n.length,e.key);if(a===null)return;e.preventDefault();const s=n[a],d=(s==null?void 0:s.dataset.value)??"";H(d)&&(h.modelId=d,v(g()),(c=document.getElementById(`tab-${d}`))==null||c.focus())}function dt(){const e=ze();e.innerHTML=_e(),e.addEventListener("click",nt),e.addEventListener("change",at),e.addEventListener("input",it),e.addEventListener("submit",st),e.addEventListener("keydown",ot);for(const t of["sheet-dialog","visit-dialog"]){const n=document.getElementById(t);n instanceof HTMLDialogElement&&Ee(n)}try{location.hash||history.replaceState(null,"","#studio")}catch{}Y(!1),window.addEventListener("hashchange",()=>Y(!0))}dt();
