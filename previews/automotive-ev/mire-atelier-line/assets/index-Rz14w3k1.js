(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))a(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const l of o.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&a(l)}).observe(document,{childList:!0,subtree:!0});function n(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(i){if(i.ep)return;i.ep=!0;const o=n(i);fetch(i.href,o)}})();const le=["cinder","glassline","yard"],re=["paper-white","kiln-clay","survey-pine","graphite","fog-blue"],ce=["oat-wool","ink-cloth","pine-twill"],ue=["ruled-18","split-19","lattice-20"],pe=["city","distance","expedition"],me=["rear","dual"],he=["all","coupe","tourer","estate"],fe=["all","400","500"],be=["index","price","range"],E=[{id:"cinder",index:"01",name:"Cinder",body:"coupe",bodyLabel:"City coupe",summary:"Compact four-seat city coupe paired with the 52 kWh pack.",seats:4,cargoLiters:412,dragCd:.27,lengthMm:4128,widthMm:1784,heightMm:1542,wheelbaseMm:2620,baseUsd:46800,whPerKm:148,studioZeroToHundredRear:"7.4 s",studioZeroToHundredDual:"5.9 s"},{id:"glassline",index:"02",name:"Glassline",body:"tourer",bodyLabel:"Grand tourer",summary:"Low-roof grand tourer with 0.23 Cd aerodynamics and the 78 kWh pack.",seats:4,cargoLiters:468,dragCd:.23,lengthMm:4890,widthMm:1902,heightMm:1428,wheelbaseMm:3010,baseUsd:74200,whPerKm:138,studioZeroToHundredRear:"6.2 s",studioZeroToHundredDual:"4.6 s"},{id:"yard",index:"03",name:"Yard",body:"estate",bodyLabel:"Long-roof estate",summary:"Five-seat long-roof estate with 784 L rear cargo capacity.",seats:5,cargoLiters:784,dragCd:.29,lengthMm:4760,widthMm:1888,heightMm:1624,wheelbaseMm:2960,baseUsd:61400,whPerKm:164,studioZeroToHundredRear:"7.1 s",studioZeroToHundredDual:"5.4 s"}],X=[{id:"paper-white",name:"Paper White",hex:"#E7E4DC",note:"Chalk mineral.",adderUsd:0},{id:"kiln-clay",name:"Kiln Clay",hex:"#C46A45",note:"Fired-earth coat.",adderUsd:900},{id:"survey-pine",name:"Survey Pine",hex:"#1F4A3A",note:"Deep pine green.",adderUsd:900},{id:"graphite",name:"Graphite",hex:"#2C2E2A",note:"Low-sheen charcoal.",adderUsd:700},{id:"fog-blue",name:"Fog Blue",hex:"#8AA0A8",note:"Cool zinc grey-blue.",adderUsd:700}],Y=[{id:"oat-wool",name:"Oat wool",note:"Woven wool.",adderUsd:0},{id:"ink-cloth",name:"Ink cloth",note:"Dense charcoal cloth.",adderUsd:1400},{id:"pine-twill",name:"Pine twill",note:"Green-cast twill.",adderUsd:600}],z=[{id:"ruled-18",name:"18″ ruled disc",note:"Lightweight aero disc.",adderUsd:0,consumptionFactor:1},{id:"split-19",name:"19″ split five",note:"Five-spoke alloy.",adderUsd:1600,consumptionFactor:1.02},{id:"lattice-20",name:"20″ lattice",note:"Forged lattice wheel.",adderUsd:2800,consumptionFactor:1.045}],J=[{id:"city",name:"City pack",kwh:52,note:"52 kWh battery.",adderUsd:0,massFactor:1},{id:"distance",name:"Distance pack",kwh:78,note:"78 kWh battery.",adderUsd:6400,massFactor:1.03},{id:"expedition",name:"Expedition pack",kwh:96,note:"96 kWh battery.",adderUsd:11200,massFactor:1.06}],Q=[{id:"rear",name:"Rear motor",note:"Single rear drive.",adderUsd:0,consumptionFactor:1},{id:"dual",name:"Dual motor",note:"Front and rear AWD.",adderUsd:4800,consumptionFactor:1.06}],y={cinder:{modelId:"cinder",finishId:"paper-white",textileId:"oat-wool",wheelId:"ruled-18",packId:"city",driveId:"rear"},glassline:{modelId:"glassline",finishId:"survey-pine",textileId:"ink-cloth",wheelId:"split-19",packId:"distance",driveId:"dual"},yard:{modelId:"yard",finishId:"kiln-clay",textileId:"pine-twill",wheelId:"ruled-18",packId:"distance",driveId:"rear"}},O=[{id:"tue-am",label:"Tuesday, 10:00–12:00"},{id:"tue-pm",label:"Tuesday, 14:00–16:00"},{id:"wed-am",label:"Wednesday, 10:00–12:00"},{id:"wed-pm",label:"Wednesday, 14:00–16:00"},{id:"thu-am",label:"Thursday, 10:00–12:00"},{id:"thu-pm",label:"Thursday, 14:00–16:00"}],ge=["studio","line","specify","range"],S={studio:{index:"01",label:"Studio",title:"Measured editions."},line:{index:"02",label:"Line",title:"Three bodies."},specify:{index:"03",label:"Specify",title:"Build a sheet."},range:{index:"04",label:"Range",title:"Kilometres, on paper."}};function K(e){return le.includes(e)}function ve(e){return re.includes(e)}function $e(e){return ce.includes(e)}function ye(e){return ue.includes(e)}function V(e){return pe.includes(e)}function Ie(e){return me.includes(e)}function we(e){return he.includes(e)}function ke(e){return fe.includes(e)}function xe(e){return be.includes(e)}function ee(e){return ge.includes(e)}function C(e){const t=E.find(n=>n.id===e);if(!t)throw new Error(`Unknown edition ${e}`);return t}function T(e){const t=X.find(n=>n.id===e);if(!t)throw new Error(`Unknown finish ${e}`);return t}function te(e){const t=Y.find(n=>n.id===e);if(!t)throw new Error(`Unknown textile ${e}`);return t}function q(e){const t=z.find(n=>n.id===e);if(!t)throw new Error(`Unknown wheel ${e}`);return t}function U(e){const t=J.find(n=>n.id===e);if(!t)throw new Error(`Unknown pack ${e}`);return t}function j(e){const t=Q.find(n=>n.id===e);if(!t)throw new Error(`Unknown drive ${e}`);return t}function Ee(e,t){return e.modelId===t.modelId&&e.finishId===t.finishId&&e.textileId===t.textileId&&e.wheelId===t.wheelId&&e.packId===t.packId&&e.driveId===t.driveId}function ne(e){e.setAttribute("closedby","closerequest"),"closedBy"in e&&(e.closedBy="closerequest")}function Ce(e,t){ne(e);let n=!1,a=!1;const i=u=>{const s=e.getBoundingClientRect();return u.clientX<s.left||u.clientX>s.right||u.clientY<s.top||u.clientY>s.bottom},o=u=>{const s=e;if(!(s instanceof HTMLElement))return!1;const m=u.target;if(m instanceof Node&&s.contains(m)&&m!==s)return!1;const f=s.getBoundingClientRect(),B=u.clientX<f.left||u.clientX>f.right||u.clientY<f.top||u.clientY>f.bottom;return m===s?B:B||m===e||m instanceof Node&&e.contains(m)&&!s.contains(m)},l=()=>{window.setTimeout(()=>{e.isConnected&&e.open&&e.close()},0)},d=u=>{n=i(u),a=!1},c=u=>{a=i(u)},h=u=>{if(u.detail===0){n=!1;return}if(!o(u)){n=!1;return}const s=n,m=a;n=!1,a=!1,s&&m&&i(u)&&e.open&&l()};return(!e.hasAttribute("closedby")||e.getAttribute("closedby")==="any")&&(e.setAttribute("closedby","closerequest"),"closedBy"in e&&(e.closedBy="closerequest")),e.addEventListener("pointerdown",d,!0),e.addEventListener("pointerup",c,!0),e.addEventListener("click",h,!0),()=>{e.removeEventListener("pointerdown",d,!0),e.removeEventListener("pointerup",c,!0),e.removeEventListener("click",h,!0)}}function r(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function Me(e){let t=2166136261;for(let n=0;n<e.length;n+=1)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function Le(e,t,n){const a=`${e.trim().toLowerCase()}|${t}|${n}|mire-atelier`;return`MIRE-VIS-${Me(a).toString(16).toUpperCase().padStart(8,"0")}`}const L={tempC:20,speedKmh:90,cargoKg:75,climateOn:!1},$={tempMin:-10,tempMax:40,speedMin:50,speedMax:140,cargoMin:0,cargoMax:450,usableFraction:.93,coldPerDegree:.012,heatPerDegree:.006,climateMild:1.03,climateHard:1.08,climateHardBelowC:18,climateHardAboveC:24,cargoPerKg:35e-5};function W(e,t,n){return Number.isFinite(e)?Math.min(n,Math.max(t,e)):t}function ie(e){return{tempC:W(Math.round(e.tempC),$.tempMin,$.tempMax),speedKmh:W(Math.round(e.speedKmh),$.speedMin,$.speedMax),cargoKg:W(Math.round(e.cargoKg),$.cargoMin,$.cargoMax),climateOn:e.climateOn}}function P(e,t){const n=ie(t),a=C(e.modelId),i=U(e.packId),o=q(e.wheelId),l=j(e.driveId),d=n.speedKmh/L.speedKmh,c=.72+.28*d*d,h=n.tempC<L.tempC?1+(L.tempC-n.tempC)*$.coldPerDegree:1+(n.tempC-L.tempC)*$.heatPerDegree,u=n.climateOn?n.tempC<$.climateHardBelowC||n.tempC>$.climateHardAboveC?$.climateHard:$.climateMild:1,s=1+Math.max(0,n.cargoKg-L.cargoKg)*$.cargoPerKg,m=Math.round(a.whPerKm*c*h*u*s*o.consumptionFactor*l.consumptionFactor*i.massFactor),f=i.kwh*1e3*$.usableFraction;return{km:Math.round(f/m),whPerKm:m,usableWh:f}}function Se(e){return P(e,L)}function ae(e,t,n){return["city","distance","expedition"].map(a=>({packId:a,km:P({...t,modelId:e,packId:a},n).km}))}const Ue=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}),oe=new Intl.NumberFormat("en-US");function b(e){return Ue.format(e)}function w(e){return oe.format(e)}function x(e){return`${oe.format(e)} km`}function k(e){const t=C(e.modelId),n=T(e.finishId),a=te(e.textileId),i=q(e.wheelId),o=U(e.packId),l=j(e.driveId),d=Se(e),c=[{id:"edition",label:`${t.name} edition`,amountUsd:t.baseUsd},{id:"finish",label:n.name,amountUsd:n.adderUsd},{id:"textile",label:a.name,amountUsd:a.adderUsd},{id:"wheel",label:i.name,amountUsd:i.adderUsd},{id:"pack",label:`${o.name} · ${o.kwh} kWh`,amountUsd:o.adderUsd},{id:"drive",label:l.name,amountUsd:l.adderUsd}],h=c.reduce((u,s)=>u+s.amountUsd,0);return{lines:c,totalUsd:h,referenceKm:d.km,referenceWhPerKm:d.whPerKm}}function Te(e){const t=C(e.modelId),n=T(e.finishId),a=te(e.textileId),i=q(e.wheelId),o=U(e.packId),l=j(e.driveId),d=k(e),c=e.driveId==="dual"?t.studioZeroToHundredDual:t.studioZeroToHundredRear,h=d.lines.map(u=>`${u.label}: ${u.amountUsd===0?"included":b(u.amountUsd)}`).join(`
`);return["MIRE ATELIER — Specification Sheet","Local preview only; illustrative specs and pricing.","",`Edition: ${t.name} (${t.bodyLabel})`,`Length ${t.lengthMm} mm · Width ${t.widthMm} mm · Height ${t.heightMm} mm`,`Wheelbase ${t.wheelbaseMm} mm · Seats ${t.seats} · Cargo ${t.cargoLiters} L · Cd ${t.dragCd.toFixed(2)}`,`Finish: ${n.name}`,`Textile: ${a.name}`,`Wheel: ${i.name}`,`Pack: ${o.name} (${o.kwh} kWh)`,`Drive: ${l.name}`,`Estimated 0–100 km/h: ${c}`,`Reference range (20°C, 90 km/h, climate off, 75 kg): ${d.referenceKm} km`,"",h,`Estimated total: ${b(d.totalUsd)}`].join(`
`)}function Be(e,t,n){if(t<=0)return null;switch(n){case"ArrowRight":return(e+1)%t;case"ArrowLeft":return(e-1+t)%t;case"Home":return 0;case"End":return t-1;default:return null}}const He=""+new URL("bench-DunKUiEi.webp",import.meta.url).href,Ke=""+new URL("cinder-XdsXZ62x.webp",import.meta.url).href,Ae=""+new URL("glassline-DTc0pXHE.webp",import.meta.url).href,De=""+new URL("yard-Btn9rPyU.webp",import.meta.url).href,Pe={cinder:Ke,glassline:Ae,yard:De},Re=He;function se(e){const t=Pe[e];if(!t)throw new Error(`Missing atelier photograph for ${e}`);return t}function Fe(e,t,n){const a=T(y[e.id].finishId);return t.id===a.id?n==="specify"?`Default ${a.name} finish.`:"":`Photo shows default ${a.name} finish.`}function de(e,t,n,a){const i=Fe(e,t,n),o=a?`<p class="scrim-price"><span class="sr-only">Estimate </span>${r(a)}</p>`:"",l=i?`<p class="scrim-note">${r(i)}</p>`:"",d=`${e.name} ${e.bodyLabel.toLowerCase()} in ${T(y[e.id].finishId).name}.`;return`<figure class="plate-photo">
    <img src="${r(se(e.id))}" alt="${r(d)}" width="1280" height="720" />
    <figcaption class="plate-scrim">
      <p class="scrim-kicker">${r(e.index)} · ${r(e.name)}</p>
      ${o}
      ${l}
    </figcaption>
  </figure>`}function A(e){return{modelId:e.modelId,finishId:e.finishId,textileId:e.textileId,wheelId:e.wheelId,packId:e.packId,driveId:e.driveId}}function We(e){return e==="400"?400:e==="500"?500:0}function Oe(e){const t=We(e.lineBand),a=[...E.filter(i=>e.lineBody!=="all"&&i.body!==e.lineBody?!1:k(y[i.id]).referenceKm>=t)];return a.sort((i,o)=>e.lineSort==="price"?k(y[i.id]).totalUsd-k(y[o.id]).totalUsd:e.lineSort==="range"?k(y[o.id]).referenceKm-k(y[i.id]).referenceKm:i.index.localeCompare(o.index)),a}function H(e,t,n,a,i,o=""){return`<button type="button" class="choice" id="choice-${r(e)}-${r(t)}" data-action="${r(e)}" data-value="${r(t)}" aria-pressed="${n?"true":"false"}">
    ${o}
    <span class="choice-copy"><span class="choice-title">${r(a)}</span><span class="choice-detail">${r(i)}</span></span>
  </button>`}function Ne(e){const t=A(e),n=C(e.modelId),a=T(e.finishId),i=k(t),o=S.studio;return`<header class="view-intro">
    <p class="index">${o.index} — ${o.label}</p>
    <h1 id="page-heading" tabindex="-1">${o.title}</h1>
    <p class="lede">Three electric editions: Cinder, Glassline, Yard.</p>
  </header>
  <div class="bento">
    <section class="cell span-8 plate">
      ${de(n,a,"studio",b(i.totalUsd))}
      <dl class="dims">
        <div><dt>Length</dt><dd>${w(n.lengthMm)} mm</dd></div>
        <div><dt>Width</dt><dd>${w(n.widthMm)} mm</dd></div>
        <div><dt>Height</dt><dd>${w(n.heightMm)} mm</dd></div>
        <div><dt>Wheelbase</dt><dd>${w(n.wheelbaseMm)} mm</dd></div>
      </dl>
    </section>
    <section class="cell span-4 sheet-facts">
      <p class="index">This sheet</p>
      <h2>${r(n.name)}</h2>
      <p>${r(n.summary)}</p>
      <p class="quiet">${r(a.name)}</p>
      <dl class="dims dims-stack">
        <div><dt>Seats</dt><dd>${n.seats}</dd></div>
        <div><dt>Pack</dt><dd>${r(U(e.packId).name)}</dd></div>
        <div><dt>Cd</dt><dd>${n.dragCd.toFixed(2)}</dd></div>
        <div><dt>Reference</dt><dd>${x(i.referenceKm)}</dd></div>
      </dl>
      <p class="fine">Reference: 20°C, 90 km/h, climate off, 75 kg.</p>
      <div class="plate-switch" role="group" aria-label="Place an edition on the plate">
        ${E.map(l=>`<button type="button" class="text-button" data-action="select-model" data-value="${l.id}" aria-pressed="${l.id===e.modelId?"true":"false"}">${r(l.name)}</button>`).join("")}
      </div>
    </section>
    ${E.map(l=>`<article class="cell span-4 edition-card">
        <img class="card-photo" src="${r(se(l.id))}" alt="${r(`${l.name} ${l.bodyLabel.toLowerCase()} in the atelier.`)}" width="1280" height="720" loading="lazy" />
        <p class="index">${l.index}</p>
        <h2>${r(l.name)}</h2>
        <p>${r(l.bodyLabel)} · ${w(l.cargoLiters)} L cargo</p>
        <button type="button" class="text-button" data-action="specify-model" data-value="${l.id}">Specify ${r(l.name)}</button>
      </article>`).join("")}
    <section class="cell span-7">
      <p class="index">Atelier options</p>
      <ul class="plain">
        <li>Packs: 52 kWh City, 78 kWh Distance, 96 kWh Expedition.</li>
        <li>Drives: Rear motor or dual motor AWD across all three bodies.</li>
        <li>Trim: 5 mineral coats, 3 woven textiles, 18″–20″ wheels.</li>
      </ul>
    </section>
    <section class="cell span-5 hours-cell">
      <img class="bench-photo" src="${r(Re)}" alt="Oat wool, ink cloth, and pine twill folded on the atelier bench, with a disc wheel." width="1280" height="720" loading="lazy" />
      <p class="index">Studio hours</p>
      <p>Tuesday–Thursday, 10:00–16:00.</p>
      <button type="button" class="solid-button" data-action="open-visit">Request a studio hour</button>
    </section>
  </div>`}function qe(e){const t=S.line,n=Oe(e),a=Math.max(...E.map(d=>d.lengthMm)),i=[{id:"all",label:"All bodies"},{id:"coupe",label:"Coupe"},{id:"tourer",label:"Tourer"},{id:"estate",label:"Estate"}],o=[{id:"all",label:"Any reference"},{id:"400",label:"400 km and above"},{id:"500",label:"500 km and above"}],l=n.length?`<div class="table-wrap">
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
            ${n.map(d=>{const c=k(y[d.id]);return`<tr>
                  <th scope="row" data-label="Edition">${r(d.name)}</th>
                  <td data-label="Body">${r(d.bodyLabel)}</td>
                  <td data-label="Seats">${d.seats}</td>
                  <td data-label="Cargo">${w(d.cargoLiters)} L</td>
                  <td data-label="Cd">${d.dragCd.toFixed(2)}</td>
                  <td data-label="Reference">${x(c.referenceKm)}</td>
                  <td data-label="Published sheet">${b(c.totalUsd)}</td>
                  <td data-label="Action"><button type="button" class="text-button" data-action="specify-model" data-value="${d.id}">Specify</button></td>
                </tr>`}).join("")}
          </tbody>
        </table>
      </div>`:`<div class="empty">
        <p class="index">Line</p>
        <h2>No editions match this range filter.</h2>
        <p>Glassline has the longest reference range (under 500 km at 20°C, 90 km/h). Lower the filter to view all editions.</p>
        <button type="button" class="solid-button" data-action="line-band" data-value="all">Show all editions</button>
      </div>`;return`<header class="view-intro">
    <p class="index">${t.index} — ${t.label}</p>
    <h1 id="page-heading" tabindex="-1">${t.title}</h1>
    <p class="lede">Filter and compare published edition specs.</p>
  </header>
  <div class="toolbar">
    <div class="filter-group" role="group" aria-label="Body">
      ${i.map(d=>`<button type="button" class="chip" data-action="line-body" data-value="${d.id}" aria-pressed="${e.lineBody===d.id?"true":"false"}">${r(d.label)}</button>`).join("")}
    </div>
    <div class="filter-group" role="group" aria-label="Published reference range">
      ${o.map(d=>`<button type="button" class="chip" data-action="line-band" data-value="${d.id}" aria-pressed="${e.lineBand===d.id?"true":"false"}">${r(d.label)}</button>`).join("")}
    </div>
    <label class="sort-label" for="line-sort">Sort
      <select id="line-sort" data-action="line-sort">
        <option value="index" ${e.lineSort==="index"?"selected":""}>Catalog index</option>
        <option value="price" ${e.lineSort==="price"?"selected":""}>Published price, low to high</option>
        <option value="range" ${e.lineSort==="range"?"selected":""}>Reference range, high to low</option>
      </select>
    </label>
  </div>
  <p class="count" aria-live="polite">Showing ${n.length} of ${E.length} editions.</p>
  ${l}
  <section class="length-block">
    <p class="index">Shared length scale</p>
    <h2>Overall length, nose to tail</h2>
    <div class="length-list">
      ${E.map(d=>{const c=Math.round(d.lengthMm/a*1e3)/10;return`<div class="length-row${d.id===e.modelId?" is-active":""}">
          <span>${r(d.name)}</span>
          <span class="length-track"><span class="length-fill" style="width:${c}%"></span></span>
          <span class="num">${w(d.lengthMm)} mm</span>
        </div>`}).join("")}
    </div>
    <p class="quiet">Shared scale (max ${w(C("glassline").lengthMm)} mm).</p>
  </section>`}function je(e){const t=S.specify,n=A(e),a=C(e.modelId),i=T(e.finishId),o=k(n),l=k(y[e.modelId]),d=Ee(n,y[e.modelId]),c=o.totalUsd-l.totalUsd,h=d?"This matches the published sheet.":c===0?"The total matches the published sheet, with a different mix.":c>0?`${b(c)} above the published ${a.name} sheet.`:`${b(Math.abs(c))} below the published ${a.name} sheet.`,u=e.driveId==="dual"?a.studioZeroToHundredDual:a.studioZeroToHundredRear;return`<header class="view-intro">
    <p class="index">${t.index} — ${t.label}</p>
    <h1 id="page-heading" tabindex="-1">${t.title}</h1>
    <p class="lede">Configure finish, interior, wheels, pack, and drive.</p>
  </header>
  <div class="specify">
    <div class="specify-main">
      <div class="tablist" role="tablist" aria-label="Editions">
        ${E.map(s=>{const m=s.id===e.modelId;return`<button type="button" class="tab" role="tab" id="tab-${s.id}" data-action="select-model" data-value="${s.id}" aria-selected="${m?"true":"false"}" aria-controls="panel-edition" tabindex="${m?"0":"-1"}">${s.index} ${r(s.name)}</button>`}).join("")}
      </div>
      <div role="tabpanel" id="panel-edition" aria-labelledby="tab-${a.id}" class="panel">
        ${de(a,i,"specify")}
        <p class="quiet">${r(a.summary)}</p>
      </div>
      <div class="options">
        <fieldset class="span-3">
          <legend>Exterior mineral</legend>
          <div class="choices">
            ${X.map(s=>H("finish",s.id,s.id===e.finishId,s.name,s.adderUsd===0?"Included":b(s.adderUsd),`<span class="swatch" style="background:${s.hex}"></span>`)).join("")}
          </div>
        </fieldset>
        <fieldset class="span-3">
          <legend>Cabin textile</legend>
          <div class="choices">
            ${Y.map(s=>H("textile",s.id,s.id===e.textileId,s.name,s.adderUsd===0?`${s.note}`:`${s.note} ${b(s.adderUsd)}`)).join("")}
          </div>
        </fieldset>
        <fieldset class="span-2">
          <legend>Wheel</legend>
          <div class="choices">
            ${z.map(s=>H("wheel",s.id,s.id===e.wheelId,s.name,s.adderUsd===0?"Included":b(s.adderUsd))).join("")}
          </div>
        </fieldset>
        <fieldset class="span-2">
          <legend>Pack</legend>
          <div class="choices">
            ${J.map(s=>H("pack",s.id,s.id===e.packId,`${s.name}`,`${s.kwh} kWh · ${s.adderUsd===0?"included":b(s.adderUsd)}`)).join("")}
          </div>
        </fieldset>
        <fieldset class="span-2">
          <legend>Drive</legend>
          <div class="choices">
            ${Q.map(s=>H("drive",s.id,s.id===e.driveId,s.name,s.adderUsd===0?"Included":b(s.adderUsd))).join("")}
          </div>
        </fieldset>
      </div>
    </div>
    <aside class="rail" aria-label="Specification total">
      <p class="index">Estimate</p>
      <p class="total" id="sheet-total">${b(o.totalUsd)}</p>
      <p id="sheet-summary" aria-live="polite">${r(a.name)}, ${x(o.referenceKm)} reference, ${b(o.totalUsd)}.</p>
      <p class="quiet">${r(h)}</p>
      <ul class="lines">
        ${o.lines.map(s=>`<li><span>${r(s.label)}</span><span class="num">${s.amountUsd===0?"Incl.":b(s.amountUsd)}</span></li>`).join("")}
      </ul>
      <dl class="dims dims-stack">
        <div><dt>Reference range</dt><dd>${x(o.referenceKm)}</dd></div>
        <div><dt>Efficiency</dt><dd>${w(o.referenceWhPerKm)} Wh/km</dd></div>
        <div><dt>0–100 km/h</dt><dd>${r(u)}</dd></div>
        <div><dt>Pack</dt><dd>${U(e.packId).kwh} kWh</dd></div>
      </dl>
      <p class="fine">Reference range: 20°C, 90 km/h, climate off, 75 kg.</p>
      <button type="button" class="solid-button" data-action="open-sheet">Issue specification sheet</button>
      <button type="button" class="text-button" data-action="reset-spec">Reset ${r(a.name)} to published</button>
      <a class="text-link" href="#range">Open the range desk</a>
    </aside>
  </div>`}function Ve(e){const t=S.range,n=A(e),a=C(e.modelId),i=P(n,e.climate),o=ae(e.modelId,n,e.climate),l=Math.max(...o.map(c=>c.km),1),d=e.climate;return`<header class="view-intro">
    <p class="index">${t.index} — ${t.label}</p>
    <h1 id="page-heading" tabindex="-1">${t.title}</h1>
    <p class="lede">Estimate ${r(a.name)} range across all three battery packs.</p>
  </header>
  <div class="specify">
    <form class="range-form" id="range-form">
      <div class="slider-block">
        <label for="temp">Outside air <output id="temp-out" for="temp">${d.tempC}°C</output></label>
        <input id="temp" type="range" min="-10" max="40" step="1" value="${d.tempC}" data-range="temp" />
      </div>
      <div class="slider-block">
        <label for="speed">Cruise speed <output id="speed-out" for="speed">${d.speedKmh} km/h</output></label>
        <input id="speed" type="range" min="50" max="140" step="1" value="${d.speedKmh}" data-range="speed" />
      </div>
      <div class="slider-block">
        <label for="cargo">Cargo above driver <output id="cargo-out" for="cargo">${d.cargoKg} kg</output></label>
        <input id="cargo" type="range" min="0" max="450" step="5" value="${d.cargoKg}" data-range="cargo" />
      </div>
      <label class="check-line" for="climate-on">
        <input id="climate-on" type="checkbox" data-range="climate" ${d.climateOn?"checked":""} />
        Cabin climate on
      </label>
      <p class="fine">Includes 75 kg base driver mass. Climate reduces range 3% (18–24°C) or 8% outside.</p>
    </form>
    <section class="rail" aria-label="Range result">
      <p class="index">${r(a.name)} · ${r(U(e.packId).name)}</p>
      <p class="total" id="range-km">${x(i.km)}</p>
      <p id="range-summary" aria-live="polite">${x(i.km)} at ${d.speedKmh} km/h and ${d.tempC}°C, ${d.climateOn?"climate on":"climate off"}, ${d.cargoKg} kg cargo. ${w(i.whPerKm)} Wh/km.</p>
      <div class="pack-bars" id="pack-bars">
        ${o.map(c=>{const h=U(c.packId),u=Math.round(c.km/l*1e3)/10;return`<div class="pack-row${c.packId===e.packId?" is-active":""}">
              <span>${r(h.name.replace(" pack",""))}</span>
              <span class="length-track"><span class="length-fill" id="bar-${c.packId}" style="width:${u}%"></span></span>
              <span class="num" id="bar-km-${c.packId}">${x(c.km)}</span>
            </div>`}).join("")}
      </div>
      <button type="button" class="text-button" data-action="use-pack" data-value="city">Keep City on the sheet</button>
      <button type="button" class="text-button" data-action="use-pack" data-value="distance">Keep Distance on the sheet</button>
      <button type="button" class="text-button" data-action="use-pack" data-value="expedition">Keep Expedition on the sheet</button>
    </section>
  </div>`}function _e(e,t){return e==="studio"?Ne(t):e==="line"?qe(t):e==="specify"?je(t):Ve(t)}function Ze(){const e=Object.keys(S).map(a=>{const i=S[a];return`<a href="#${a}" data-nav="${a}">${i.index} ${r(i.label)}</a>`}).join(""),t=O.map(a=>`<option value="${a.id}">${r(a.label)}</option>`).join(""),n=E.map(a=>`<option value="${a.id}">${r(a.name)}</option>`).join("");return`<header class="mast">
    <a class="brand" href="#studio">
      <svg class="mark" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
        <circle cx="16" cy="16" r="11" fill="none" stroke="currentColor" stroke-width="1.5"></circle>
        <path d="M16 3.5v5.5M16 23v5.5M3.5 16H9M23 16h5.5" stroke="currentColor" stroke-width="1.5"></path>
        <circle cx="16" cy="16" r="1.7" fill="currentColor"></circle>
      </svg>
      <span>
        <span class="brand-name">Mire Atelier</span>
        <span class="brand-meta">Electric line</span>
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
    <p>Mire Atelier is a demo configurator with illustrative specs, range estimates, and pricing; nothing is sold or billed.</p>
    <button type="button" class="text-button" data-action="open-visit">Request a studio hour</button>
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
      <p>Local preview only. Nothing is sent or reserved.</p>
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
  </dialog>`}function Ge(e){const t=A(e),n=P(t,e.climate),a=ae(e.modelId,t,e.climate),i=Math.max(...a.map(l=>l.km),1),o=e.climate;return{kmLabel:x(n.km),summary:`${x(n.km)} at ${o.speedKmh} km/h and ${o.tempC}°C, ${o.climateOn?"climate on":"climate off"}, ${o.cargoKg} kg cargo. ${w(n.whPerKm)} Wh/km.`,bars:a.map(l=>({id:l.packId,width:Math.round(l.km/i*1e3)/10,label:x(l.km)}))}}const Xe=/^[^\s@]+@[^\s@]+\.[^\s@]+$/,Ye=y.glassline,p={...Ye,lineBody:"all",lineBand:"all",lineSort:"index",climate:{...L}};let _=null,N="";function ze(){const e=document.querySelector("#app");if(!(e instanceof HTMLElement))throw new Error("Mire Atelier mount node #app is missing.");return e}function g(){const e=location.hash.replace(/^#/,"");return ee(e)?e:"studio"}function Je(e){document.querySelectorAll("[data-nav]").forEach(t=>{t.dataset.nav===e?t.setAttribute("aria-current","page"):t.removeAttribute("aria-current")})}function Qe(){const e=C(p.modelId),t=document.getElementById("ribbon-name");t&&(t.textContent=e.name)}function v(e,t=!1){const n=document.querySelector("#view");n instanceof HTMLElement&&(n.innerHTML=_e(e,p),Je(e),Qe(),document.title=`${S[e].title} — Mire Atelier`,t&&(n.classList.remove("is-entering"),n.offsetWidth,n.classList.add("is-entering")))}function Z(e){var i;const t=location.hash.replace(/^#/,"");if(!ee(t))try{history.replaceState(null,"","#studio")}catch{}const n=g(),a=n!==_;_=n,v(n,e&&a),e&&a&&((i=document.getElementById("page-heading"))==null||i.focus())}function I(e){const t=document.querySelector(e);t instanceof HTMLElement&&t.focus()}function et(e,t){p.modelId=e;const n=g();if(n==="specify"){v(n),I(`#tab-${e}`);return}location.hash="specify"}function G(e){const t=document.getElementById(e);if(t instanceof HTMLDialogElement){if(e==="sheet-dialog"){N=Te(A(p));const n=document.getElementById("sheet-text"),a=document.getElementById("copy-status");n&&(n.textContent=N),a&&(a.textContent="")}if(e==="visit-dialog"){const n=document.getElementById("visit-edition");n instanceof HTMLSelectElement&&(n.value=p.modelId)}t.open||(ne(t),t.showModal())}}function tt(){const e=Ge(p),t=document.getElementById("range-km"),n=document.getElementById("range-summary"),a=document.getElementById("temp-out"),i=document.getElementById("speed-out"),o=document.getElementById("cargo-out");t&&(t.textContent=e.kmLabel),n&&(n.textContent=e.summary),a&&(a.textContent=`${p.climate.tempC}°C`),i&&(i.textContent=`${p.climate.speedKmh} km/h`),o&&(o.textContent=`${p.climate.cargoKg} kg`);for(const l of e.bars){const d=document.getElementById(`bar-${l.id}`),c=document.getElementById(`bar-km-${l.id}`);d instanceof HTMLElement&&(d.style.width=`${l.width}%`),c&&(c.textContent=l.label)}}function nt(e){const t=e.target;if(!(t instanceof Element))return;const n=t.closest("[data-action]");if(!n)return;const a=n.dataset.action??"",i=n.dataset.value??"";if(a==="select-model"&&K(i)){p.modelId=i,v(g());const o=document.getElementById(`tab-${i}`);o instanceof HTMLElement?o.focus():I(`[data-action="select-model"][data-value="${CSS.escape(i)}"]`);return}if(a==="specify-model"&&K(i)){et(i);return}if(a==="finish"&&ve(i)){p.finishId=i,v(g()),I(`#choice-finish-${CSS.escape(i)}`);return}if(a==="textile"&&$e(i)){p.textileId=i,v(g()),I(`#choice-textile-${CSS.escape(i)}`);return}if(a==="wheel"&&ye(i)){p.wheelId=i,v(g()),I(`#choice-wheel-${CSS.escape(i)}`);return}if(a==="pack"&&V(i)){p.packId=i,v(g()),I(`#choice-pack-${CSS.escape(i)}`);return}if(a==="drive"&&Ie(i)){p.driveId=i,v(g()),I(`#choice-drive-${CSS.escape(i)}`);return}if(a==="use-pack"&&V(i)){p.packId=i,v(g()),I(`[data-action="use-pack"][data-value="${CSS.escape(i)}"]`);return}if(a==="line-body"&&we(i)){p.lineBody=i,v(g()),I(`[data-action="line-body"][data-value="${CSS.escape(i)}"]`);return}if(a==="line-band"&&ke(i)){p.lineBand=i,v(g()),I(`[data-action="line-band"][data-value="${CSS.escape(i)}"]`);return}if(a==="reset-spec"&&K(p.modelId)){const o=y[p.modelId];p.finishId=o.finishId,p.textileId=o.textileId,p.wheelId=o.wheelId,p.packId=o.packId,p.driveId=o.driveId,v(g()),I('[data-action="reset-spec"]');return}if(a==="open-sheet"){G("sheet-dialog");return}if(a==="open-visit"){G("visit-dialog");return}if(a==="close-dialog"){const o=document.getElementById(n.dataset.dialog??"");o instanceof HTMLDialogElement&&window.setTimeout(()=>{o.isConnected&&o.open&&o.close()},0);return}if(a==="copy-sheet"){const o=document.getElementById("copy-status");navigator.clipboard.writeText(N).then(()=>{o&&(o.textContent="Sheet text copied to clipboard.")},()=>{o&&(o.textContent="Clipboard unavailable—select and copy the text above.")})}}function it(e){const t=e.target;if(t instanceof HTMLSelectElement&&t.dataset.action==="line-sort"&&xe(t.value)){p.lineSort=t.value,v(g());const n=document.getElementById("line-sort");n instanceof HTMLSelectElement&&n.focus()}}function at(e){const t=e.target;if(!(t instanceof HTMLInputElement))return;const n=t.dataset.range;n&&(n==="temp"&&(p.climate.tempC=Number(t.value)),n==="speed"&&(p.climate.speedKmh=Number(t.value)),n==="cargo"&&(p.climate.cargoKg=Number(t.value)),n==="climate"&&(p.climate.climateOn=t.checked),p.climate=ie(p.climate),tt())}function D(e,t){if(t){e.setAttribute("aria-invalid","true"),e.setAttribute("aria-describedby","visit-feedback");return}e.removeAttribute("aria-invalid"),e.removeAttribute("aria-describedby")}function ot(e){const t=e.target;if(!(t instanceof HTMLFormElement)||t.id!=="visit-form")return;e.preventDefault();const n=document.getElementById("visit-name"),a=document.getElementById("visit-email"),i=document.getElementById("visit-edition"),o=document.getElementById("visit-window"),l=document.getElementById("visit-feedback");if(!(n instanceof HTMLInputElement)||!(a instanceof HTMLInputElement)||!(i instanceof HTMLSelectElement)||!(o instanceof HTMLSelectElement)||!(l instanceof HTMLElement))return;const d=n.value.trim(),c=a.value.trim(),h=d.length<2,u=!Xe.test(c),s=!K(i.value),m=!O.some(M=>M.id===o.value),f=[];if(h&&f.push("Enter a name of at least two characters."),u&&f.push("Enter an email address with a name and a domain."),s&&f.push("Choose an edition."),m&&f.push("Choose a studio window."),D(n,h),D(a,u),D(i,s),D(o,m),f.length>0){l.setAttribute("role","alert"),l.innerHTML=`<ul class="errors">${f.map(F=>`<li>${F}</li>`).join("")}</ul>`;const M=[n,a,i,o].find(F=>F.getAttribute("aria-invalid")==="true");M==null||M.focus();return}const B=Le(d,i.value,o.value),R=O.find(M=>M.id===o.value);l.setAttribute("role","status"),l.innerHTML=`<p class="confirm"><strong>${B}</strong> saved locally for ${r(d)} (${r((R==null?void 0:R.label)??"selected window")}). No request was sent.</p>`}function st(e){var d;const t=e.target;if(!(t instanceof HTMLElement)||t.getAttribute("role")!=="tab")return;const n=[...document.querySelectorAll('[role="tab"]')],a=n.indexOf(t),i=Be(a,n.length,e.key);if(i===null)return;e.preventDefault();const o=n[i],l=(o==null?void 0:o.dataset.value)??"";K(l)&&(p.modelId=l,v(g()),(d=document.getElementById(`tab-${l}`))==null||d.focus())}function dt(){const e=ze();e.innerHTML=Ze(),e.addEventListener("click",nt),e.addEventListener("change",it),e.addEventListener("input",at),e.addEventListener("submit",ot),e.addEventListener("keydown",st);for(const t of["sheet-dialog","visit-dialog"]){const n=document.getElementById(t);n instanceof HTMLDialogElement&&Ce(n)}try{location.hash||history.replaceState(null,"","#studio")}catch{}Z(!1),window.addEventListener("hashchange",()=>Z(!0))}dt();
