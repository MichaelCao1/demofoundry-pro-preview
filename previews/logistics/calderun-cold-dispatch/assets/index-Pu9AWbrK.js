(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))o(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&o(a)}).observe(document,{childList:!0,subtree:!0});function n(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(i){if(i.ep)return;i.ep=!0;const s=n(i);fetch(i.href,s)}})();const ve=[{id:"CQ-LOW",name:"Lowcairn Roads",mode:"vessel",destination:"Lowcairn Roads anchorage",centsPerKg:27},{id:"CQ-PEL",name:"Pellwick Reach",mode:"vessel",destination:"Pellwick Reach",centsPerKg:24},{id:"CQ-ANT",name:"Antler Yard",mode:"rail",destination:"Antler Yard",centsPerKg:18},{id:"CQ-BRM",name:"Bramble Spur",mode:"rail",destination:"Bramble Spur",centsPerKg:16},{id:"CQ-MOT",name:"Mothwick Cold Store",mode:"dray",destination:"Mothwick Cold Store",centsPerKg:11},{id:"CQ-OST",name:"Ostwick Store",mode:"dray",destination:"Ostwick Store",centsPerKg:13}],He=[{id:"B1",label:"Berth B1",kind:"Quay"},{id:"B2",label:"Berth B2",kind:"Quay"},{id:"B3",label:"Berth B3",kind:"Quay"},{id:"R1",label:"Ramp R1",kind:"Rail"},{id:"G2",label:"Gate G2",kind:"Dray"}],X=[{id:"DR-04",name:"Gate dray D-04",mode:"dray",berthId:"G2",departHour:4},{id:"GR-14",name:"Greyfen Inland Rail GR-14",mode:"rail",berthId:"R1",departHour:6},{id:"MV-SALT",name:"MV Saltmerrow",mode:"vessel",berthId:"B1",departHour:9},{id:"DR-11",name:"Gate dray D-11",mode:"dray",berthId:"G2",departHour:11},{id:"MV-KITE",name:"MV Kitehold",mode:"vessel",berthId:"B2",departHour:15},{id:"GR-22",name:"Greyfen Inland Rail GR-22",mode:"rail",berthId:"R1",departHour:16},{id:"DR-19",name:"Gate dray D-19",mode:"dray",berthId:"G2",departHour:19},{id:"MV-BRAM",name:"MV Bramblewake",mode:"vessel",berthId:"B3",departHour:23},{id:"GR-31",name:"Greyfen Inland Rail GR-31",mode:"rail",berthId:"R1",departHour:27},{id:"DR-28",name:"Gate dray D-28",mode:"dray",berthId:"G2",departHour:28}],ye=[{id:"greyfen-dairy",name:"Greyfen Dairy Cooperative"},{id:"mothwick-botanicals",name:"Mothwick Botanicals"},{id:"saltmerrow-fish",name:"Saltmerrow Fish House"},{id:"antler-provisions",name:"Antler Yard Provisions"}],J=[{id:"CQRF-10481",commodity:"Cloudberry puree",laneId:"CQ-LOW",movementId:"MV-SALT",band:"frozen",setpointC:-18,probeC:-17,toleranceC:1.5,risePerHour:.7,maxUnplugH:2,customs:"cleared",weightKg:18400,shipperId:"mothwick-botanicals"},{id:"CQRF-10492",commodity:"Cultured butter sheets",laneId:"CQ-ANT",movementId:"GR-14",band:"chill",setpointC:2,probeC:2.8,toleranceC:1,risePerHour:.35,maxUnplugH:3,customs:"docs-hold",weightKg:12600,shipperId:"greyfen-dairy"},{id:"CQRF-10507",commodity:"Cod loins",laneId:"CQ-PEL",movementId:"MV-KITE",band:"chill",setpointC:0,probeC:3.1,toleranceC:1,risePerHour:.45,maxUnplugH:2,customs:"cleared",weightKg:16220,shipperId:"saltmerrow-fish"},{id:"CQRF-10518",commodity:"Kelp broth",laneId:"CQ-MOT",movementId:"DR-11",band:"controlled",setpointC:6,probeC:6.4,toleranceC:1.5,risePerHour:.25,maxUnplugH:4,customs:"released",weightKg:8400,shipperId:"mothwick-botanicals"},{id:"CQRF-10533",commodity:"Winter peony stems",laneId:"CQ-OST",movementId:"DR-19",band:"controlled",setpointC:5,probeC:3.2,toleranceC:1.2,risePerHour:.3,maxUnplugH:2,customs:"cleared",weightKg:2100,shipperId:"mothwick-botanicals"},{id:"CQRF-10544",commodity:"Rye starter blocks",laneId:"CQ-BRM",movementId:"GR-22",band:"frozen",setpointC:-18,probeC:-11,toleranceC:1.5,risePerHour:.85,maxUnplugH:2,customs:"exam",weightKg:9800,shipperId:"antler-provisions"},{id:"CQRF-10560",commodity:"Smoked eel fillets",laneId:"CQ-LOW",movementId:"MV-BRAM",band:"chill",setpointC:1,probeC:1.1,toleranceC:1,risePerHour:.32,maxUnplugH:3,customs:"cleared",weightKg:7400,shipperId:"saltmerrow-fish"},{id:"CQRF-10571",commodity:"Birch sap",laneId:"CQ-ANT",movementId:"GR-31",band:"chill",setpointC:3,probeC:3.3,toleranceC:1,risePerHour:.22,maxUnplugH:5,customs:"docs-hold",weightKg:11300,shipperId:"greyfen-dairy"},{id:"CQRF-10588",commodity:"Cloudberry puree",laneId:"CQ-PEL",movementId:"MV-KITE",band:"frozen",setpointC:-18,probeC:-18.6,toleranceC:1.5,risePerHour:.7,maxUnplugH:2,customs:"cleared",weightKg:17600,shipperId:"mothwick-botanicals"},{id:"CQRF-10602",commodity:"Cultured butter sheets",laneId:"CQ-OST",movementId:"DR-04",band:"chill",setpointC:2,probeC:1.8,toleranceC:1,risePerHour:.35,maxUnplugH:3,customs:"released",weightKg:6400,shipperId:"greyfen-dairy"},{id:"CQRF-10619",commodity:"Cod portions",laneId:"CQ-BRM",movementId:"GR-22",band:"chill",setpointC:0,probeC:.6,toleranceC:1,risePerHour:.4,maxUnplugH:2,customs:"cleared",weightKg:15100,shipperId:"saltmerrow-fish"},{id:"CQRF-10630",commodity:"Winter peony stems",laneId:"CQ-MOT",movementId:"DR-28",band:"controlled",setpointC:5,probeC:7.4,toleranceC:1.2,risePerHour:.28,maxUnplugH:2,customs:"exam",weightKg:1800,shipperId:"mothwick-botanicals"}],Me="CQRF-10507";function x(e){return ve.find(t=>t.id===e)}function O(e){return X.find(t=>t.id===e)}function Ce(e){return ye.find(t=>t.id===e)}function q(e){return J.find(t=>t.id===e)}function Re(e){return e==="cleared"||e==="docs-hold"||e==="exam"||e==="released"}function Z(e){return e==="docs-hold"?"Document hold":e==="exam"?"Exam hold":e==="released"?"Released":"Cleared"}function De(e){return e<=-10?"frozen":e<4?"chill":"controlled"}function Ie(e){return e==="frozen"?"Frozen":e==="chill"?"Chill":"Controlled"}function Pe(e,t){let n=!1;const o=m=>{const p=e.getBoundingClientRect();return m.clientX<p.left||m.clientX>p.right||m.clientY<p.top||m.clientY>p.bottom};let i=!1,s=!1;const a=m=>{const p=e;if(!(p instanceof HTMLElement))return!1;const g=m.target;if(g instanceof Node&&p.contains(g)&&g!==p)return!1;const I=p.getBoundingClientRect(),H=m.clientX<I.left||m.clientX>I.right||m.clientY<I.top||m.clientY>I.bottom;return g===p?H:H||g===e||g instanceof Node&&e.contains(g)&&!p.contains(g)},d=()=>{window.setTimeout(()=>{e.isConnected&&e.open&&e.close()},0)},c=m=>{n=o(m),i=!0,s=a(m)},b=m=>{n&&o(m)&&d()},h=m=>{if(m.detail===0){i=!1,s=!1;return}const p=a(m),g=i,I=i&&!s;i=!1,s=!1,!I&&(!p||g||d())};return(!e.hasAttribute("closedby")||e.getAttribute("closedby")==="any")&&(e.setAttribute("closedby","closerequest"),"closedBy"in e&&(e.closedBy="closerequest")),e.addEventListener("pointerdown",c),e.addEventListener("pointerup",b),e.addEventListener("click",h),()=>{e.removeEventListener("pointerdown",c),e.removeEventListener("pointerup",b),e.removeEventListener("click",h)}}function v(e){const t=Math.round(e*10)/10,n=t.toFixed(1);return t>0?`+${n}°C`:`${n}°C`}function C(e){return new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(e/100)}function ee(e){return`${new Intl.NumberFormat("en-US").format(e)} kg`}function E(e){const t=Math.round(e*10)/10;return Number.isInteger(t)?`${t} h`:`${t.toFixed(1)} h`}function z(e){return Math.round(e*10)/10}const Ae={load:"Tender",edge:"Plug check",plug:"Restore power",customs:"Document desk",exam:"Exam hold",reefer:"Reefer hold",dual:"Dual hold"},Fe={load:"Tender on the planned movement.",edge:"Tender only after a plug check at the ramp.",plug:"Do not tender until power is back. The unplug limit is already past.",customs:"Do not tender. The document desk still has the file.",exam:"Do not tender. An exam hold is open.",reefer:"Do not tender. The projected probe is outside the band.",dual:"Do not tender. Temperature and customs both block the move."},We={load:"ok",edge:"warn",plug:"warn",customs:"warn",exam:"hot",reefer:"hot",dual:"hot"},Ke={load:12,edge:25,plug:40,customs:95,exam:180,reefer:75,dual:240};function qe(e,t,n,o){const i=n-t,s=t-n,a=e!=="frozen";if(i>o||a&&s>o)return"out";const d=o*.65;return i>d||a&&s>d?"edge":"in"}function Ue(e){return e==="out"?"Outside band":e==="edge"?"Edge of band":"In band"}function R(e){return qe(e.band,e.setpointC,e.probeC,e.toleranceC)}function M(e){return e==="docs-hold"||e==="exam"}function Ne(e,t,n,o){const i=Ee(n),s=z(t),a=z(s+i*e.risePerHour),d=qe(e.band,e.setpointC,a,e.toleranceC),c=i>e.maxUnplugH,b=M(o);let h;d==="out"&&b?h="dual":d==="out"?h="reefer":o==="exam"?h="exam":o==="docs-hold"?h="customs":c?h="plug":d==="edge"?h="edge":h="load";const m=e.band==="frozen"?"Frozen cargo may sit colder than the setpoint. Only a warmer probe leaves the band.":"This band fails on both the warm side and the cold side.",p=[`Projected probe ${v(a)} against setpoint ${v(e.setpointC)} with a ±${e.toleranceC.toFixed(1)}°C working tolerance.`,`Unplugged time warms the probe by ${e.risePerHour.toFixed(2)}°C per hour. It does not cool.`,m,c?`The drill is past the ${E(e.maxUnplugH)} desk unplug limit.`:`The drill is inside the ${E(e.maxUnplugH)} desk unplug limit.`].join(" ");return{grade:h,label:Ae[h],action:Fe[h],tone:We[h],projectedC:a,temp:d,tempWord:Ue(d),customsWord:Z(o),limitLabel:c?`${E(i)} unplugged, past the ${E(e.maxUnplugH)} desk limit`:`${E(i)} unplugged, inside the ${E(e.maxUnplugH)} desk limit`,minutes:Ke[h]+Math.round(Math.abs(a-e.setpointC)*6),reason:p,pastLimit:c,customsTone:o==="exam"?"hot":o==="docs-hold"?"warn":"ok"}}function Ee(e){if(!Number.isFinite(e))return 0;const t=Math.round(e*2)/2;return Math.min(12,Math.max(0,t))}function Oe(e){return e==="all"||e==="vessel"||e==="rail"||e==="dray"}function Qe(e){return e==="all"||e==="frozen"||e==="chill"||e==="controlled"}function Ge(e){return e==="all"||e==="in-band"||e==="excursion"||e==="customs"}function j(e){var t;return(t=O(e.movementId))==null?void 0:t.departHour}function Ve(e,t,n){const o=j(e);return o===void 0?!1:o>=t&&o<t+n}function ze(e,t){const n=O(e.movementId);if(t.mode!=="all"&&(n==null?void 0:n.mode)!==t.mode||t.lane!=="all"&&e.laneId!==t.lane||t.band!=="all"&&e.band!==t.band)return!1;const o=R(e);if(t.status==="in-band"&&o==="out"||t.status==="excursion"&&o!=="out"||t.status==="customs"&&!M(e.customs)||t.limitToWindow&&!Ve(e,t.windowStart,t.windowSpan))return!1;const i=t.query.trim().toLowerCase();if(i.length>0){const s=x(e.laneId);if(![e.id,e.commodity,(n==null?void 0:n.name)??"",(s==null?void 0:s.name)??"",(s==null?void 0:s.destination)??""].join(" ").toLowerCase().includes(i))return!1}return!0}function D(e){return J.filter(t=>ze(t,e)).sort((t,n)=>{const o=j(t)??0,i=j(n)??0;return o!==i?o-i:t.id<n.id?-1:t.id>n.id?1:0})}function ke(e,t){return X.filter(n=>n.departHour>=e&&n.departHour<e+t).length}const Se=[{id:"CPT",label:"CPT — carriage paid to",flatCents:0},{id:"CFR",label:"CFR — cost and freight",flatCents:750},{id:"DAP",label:"DAP — delivered at place",flatCents:1200}],je="Local estimate only; not a filed bill of lading, tariff, or charge.",_e={frozen:1600,chill:900,controlled:550};function Ye(e){return e==="CPT"||e==="CFR"||e==="DAP"}function te(e){return e===4||e===6||e===8||e===12}function ne(e){const t=e.trim();if(!/^-?\d+(\.\d)?$/.test(t))return null;const n=Number(t);return!Number.isFinite(n)||n<-30||n>20?null:Math.round(n*10)/10}function oe(e){const t=e.trim();if(!/^\d{1,2}$/.test(t))return null;const n=Number(t);return!Number.isInteger(n)||n<0||n>30?null:n}function Xe(e,t){const n=["calderun-cold-dispatch","v1",e.shipperId,e.containerId,e.laneId,e.incoterm,t.toFixed(1),String(e.windowStart),String(e.windowSpan),String(e.weightKg)].join("|");let o=2166136261;for(let s=0;s<n.length;s+=1)o^=n.charCodeAt(s),o=Math.imul(o,16777619);const i=(o>>>0).toString(16).toUpperCase().padStart(8,"0");return`CQ-DEMO-${i.slice(0,4)}-${i.slice(4,8)}`}function Je(e){if(!Ce(e.shipperId))return{ok:!1,error:"Choose a shipper."};const t=q(e.containerId);if(!t)return{ok:!1,error:"That box is not on this desk."};const n=x(e.laneId);if(!n)return{ok:!1,error:"That lane is not on this desk."};if(t.laneId!==e.laneId)return{ok:!1,error:"The slip lane has to match the box record."};if(e.weightKg!==t.weightKg)return{ok:!1,error:"Weight is taken from the box record."};const o=Se.find(h=>h.id===e.incoterm);if(!o)return{ok:!1,error:"Choose a term."};if(!Number.isInteger(e.windowStart)||e.windowStart<0||e.windowStart>30)return{ok:!1,error:"Window start is a whole hour from 0 through 30."};if(!te(e.windowSpan))return{ok:!1,error:"Window length must be 4, 6, 8, or 12 hours."};if(!Number.isFinite(e.setpointC)||e.setpointC<-30||e.setpointC>20)return{ok:!1,error:"Setpoint must be between −30.0°C and 20.0°C, with at most one decimal."};const i=Math.round(e.setpointC*10)/10,s=De(i),a=e.weightKg*n.centsPerKg,d=_e[s],c=e.windowSpan<=4?1100:e.windowSpan<=6?500:0,b=o.flatCents;return{ok:!0,figure:{reference:Xe(e,i),weightCents:a,bandCents:d,incotermCents:b,windowCents:c,totalCents:a+d+b+c,band:s,centsPerKg:n.centsPerKg,setpointC:i,windowStart:e.windowStart,windowSpan:e.windowSpan}}}const Ze=12,et=6;function S(e){const t=et+e,n=Ze+Math.floor(t/24),o=(t%24+24)%24;return`Day ${n} · ${String(o).padStart(2,"0")}:00`}function ie(e,t){return`Departures from ${S(e)} up to, but not including, ${S(e+t)}.`}function l(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function se(e){return R(e)==="out"||M(e.customs)}function tt(e,t,n){return`
    <article class="cq-stat">
      <p class="cq-kicker">On the list</p>
      <p class="cq-stat-num">${e}</p>
      <p>Boxes after the lane filter</p>
    </article>
    <article class="cq-stat">
      <p class="cq-kicker">In the window</p>
      <p class="cq-stat-num">${t}</p>
      <p>Movements departing in the scrubbed window</p>
    </article>
    <button type="button" class="cq-stat" id="cq-next-look"${n===0?" disabled":""}>
      <p class="cq-kicker">Need a look</p>
      <p class="cq-stat-num">${n}</p>
      <p>${n===0?"Nothing on this list has an excursion or a customs block":"Open the next listed box with an excursion or a customs block"}</p>
    </button>
  `}function $e(e){return e.filter(t=>se(t)).length}function nt(e,t){const n=e+t;return He.map(o=>{const i=X.filter(p=>p.berthId===o.id&&p.departHour>=e&&p.departHour<n),s=J.filter(p=>i.some(g=>g.id===p.movementId)),a=s.length,d=s.filter(p=>se(p)).length,c=i.length===0?'<p class="cq-berth-state">Open</p>':i.map(p=>`<p class="cq-berth-state">${l(p.name)}</p><p class="cq-hint">Departs ${l(S(p.departHour))}</p>`).join(""),b=a===1?"1 box on these moves":`${a} boxes on these moves`,h=d===0?"":`<p class="cq-berth-look">${d===1?"1 box needs a look":`${d} boxes need a look`}</p>`;return`
      <article class="cq-berth ${i.length===0?"cq-berth-idle":"cq-berth-live"}">
        <p class="cq-kicker">${l(o.kind)}</p>
        <h3>${l(o.label)}</h3>
        ${c}
        <p class="cq-hint">${b}</p>
        ${h}
      </article>
    `}).join("")}function ot(e){const t=R(e);return`<span class="cq-badge cq-badge-${t==="out"?"hot":t==="edge"?"warn":"ok"}">${t==="out"?"Excursion":t==="edge"?"Edge of band":"In band"}</span>`}function it(e){return`<span class="cq-badge cq-badge-${e.customs==="exam"?"hot":e.customs==="docs-hold"?"warn":"ok"}">${l(Z(e.customs))}</span>`}function F(e,t,n,o){const i=o?" · Current":"";return`<span class="cq-mile is-${n}${o?" is-current":""}">${l(e)} · ${l(t)}${i}</span>`}function st(e,t){const n=R(e),o=n==="out"?"Excursion":n==="edge"?"Edge of band":"In band",i=n==="out"?"now":n==="edge"?"warn":"done",s=e.customs==="exam"?"now":e.customs==="docs-hold"?"warn":"done",a=n!=="in",d=!a&&M(e.customs),c=!a&&!M(e.customs);return`<span class="cq-miles">${F("Listed","On the board","done",!1)}${F("Plug",o,i,a)}${F("Customs",Z(e.customs),s,d)}${F("Depart",t,c?"done":"next",c)}</span>`}function rt(e,t){return e.length===0?'<div class="cq-empty" role="status"><p>No boxes match this filter and departure window.</p><button type="button" class="cq-button" id="board-clear">Clear filters</button></div>':`<ul class="cq-board-list">${e.map(o=>{const i=O(o.movementId),s=x(o.laneId),a=o.id===t?"true":"false",d=i?S(i.departHour):"Unscheduled",c=R(o),b=c==="out"?"hot":c==="edge"?"warn":"ok";return`
        <li>
          <button type="button" class="cq-box" id="box-${l(o.id)}" data-box="${l(o.id)}" data-tone="${b}" aria-pressed="${a}">
            <span class="cq-box-top">
              <span class="cq-box-id">${l(o.id)}</span>
              <span class="cq-badges">${ot(o)}${it(o)}</span>
            </span>
            <span class="cq-box-name">${l(o.commodity)}</span>
            <span class="cq-box-meta">${l((s==null?void 0:s.name)??"Unknown lane")} · ${l((i==null?void 0:i.name)??"Unknown move")}</span>
            <span class="cq-box-meta">${l((s==null?void 0:s.destination)??"Unknown end")} · departs ${l(d)} · set ${l(v(o.setpointC))} · probe ${l(v(o.probeC))} · ${l(ee(o.weightKg))}</span>
            ${st(o,d)}
          </button>
        </li>
      `}).join("")}</ul>`}function at(e){return`
    <div class="cq-grade-block cq-grade-${e.tone}">
      <p class="cq-grade">${l(e.label)}</p>
      <p>${l(e.action)}</p>
      <ol class="cq-gates">
        <li class="cq-gate cq-gate-${e.temp==="out"?"hot":e.temp==="edge"?"warn":"ok"}"><span>Temperature</span><span>${l(e.tempWord)}</span></li>
        <li class="cq-gate cq-gate-${e.pastLimit?"hot":"ok"}"><span>Unplug</span><span>${l(e.pastLimit?"Past the desk limit":"Inside the desk limit")}</span></li>
        <li class="cq-gate cq-gate-${e.customsTone}"><span>Customs</span><span>${l(e.customsWord)}</span></li>
      </ol>
      <dl class="cq-meta">
        <dt>Projected probe</dt>
        <dd>${l(v(e.projectedC))}</dd>
        <dt>Temperature</dt>
        <dd>${l(e.tempWord)}</dd>
        <dt>Customs posture</dt>
        <dd>${l(e.customsWord)}</dd>
        <dt>Unplug</dt>
        <dd>${l(e.limitLabel)}</dd>
        <dt>Simulated minutes</dt>
        <dd>${e.minutes} min</dd>
      </dl>
      <p class="cq-hint">${l(e.reason)}</p>
    </div>
  `}function dt(e){if(!e.ok)return`<p class="cq-hint" role="status">${l(e.error)}</p>`;const t=e.figure;return`
    <div class="cq-preview">
      <p class="cq-kicker">Preview</p>
      <p class="cq-code">${l(t.reference)}</p>
      <dl class="cq-meta">
        <dt>Weight</dt>
        <dd>${l(C(t.weightCents))} at ${t.centsPerKg}¢/kg</dd>
        <dt>Band</dt>
        <dd>${l(C(t.bandCents))} · ${l(Ie(t.band))}</dd>
        <dt>Term</dt>
        <dd>${l(C(t.incotermCents))}</dd>
        <dt>Window</dt>
        <dd>${l(C(t.windowCents))}</dd>
        <dt>Estimated total</dt>
        <dd>${l(C(t.totalCents))}</dd>
      </dl>
      <p class="cq-hint">${l(je)}</p>
    </div>
  `}const lt=""+new URL("greyfen-reefer-quay-BJ7d-hR9.webp",import.meta.url).href;function V(e){return e.map(t=>{const n=t.selected?" selected":"";return`<option value="${l(t.value)}"${n}>${l(t.label)}</option>`}).join("")}function ct(){const e=V([{value:"all",label:"All lanes",selected:!0},...ve.map(o=>({value:o.id,label:`${o.id} · ${o.name}`}))]),t=V(ye.map(o=>({value:o.id,label:o.name}))),n=V(Se.map(o=>({value:o.id,label:o.label,selected:o.id==="CPT"})));return`
    <div class="cq-shell">
      <header class="cq-mast">
        <div class="cq-brand">
          <span class="cq-mark" aria-hidden="true">CQ</span>
          <div class="cq-brand-copy">
            <p class="cq-kicker">Calderun Line · Greyfen Estuary</p>
            <h1>Calderun Cold Dispatch</h1>
            <p class="cq-tagline">Reefer dispatch across short-sea, rail, and dray.</p>
          </div>
        </div>
        <div class="cq-actions">
          <button type="button" class="cq-button" id="theme-toggle" aria-pressed="false">Use hull</button>
          <button type="button" class="cq-button cq-button-primary" id="open-slip">Bill-of-lading slip</button>
        </div>
      </header>
      <main>

      <nav class="cq-nav" aria-label="Desk sections">
        <a href="#lane-filter">Filter</a>
        <a href="#window-title">Window</a>
        <a href="#berth-title">Berths</a>
        <a href="#board-title">Boxes</a>
        <a href="#triage-title">Drill</a>
      </nav>

      <section class="cq-quay-plate" aria-label="Greyfen Estuary quay overview">
        <figure class="cq-quay-figure">
          <img
            src="${l(lt)}"
            alt="Greyfen Estuary refrigerated container quay in early morning overcast light, with insulated reefer containers plugged into galvanized steel power racks alongside dark pine-green gantry cranes and a moored coastal feeder vessel."
            width="1280"
            height="714"
            fetchpriority="high"
            class="cq-quay-photo"
          />
          <figcaption class="cq-quay-caption">Berths B1–B3 · Shore-power reefer racks</figcaption>
        </figure>
        <div class="cq-quay-brief">
          <p class="cq-kicker">Estuary station · Day 12 shift</p>
          <p class="cq-plate-lead">Day 12 schedule, 06:00 clock.</p>
          <dl class="cq-plate-facts">
            <div>
              <dt>Quay berths</dt>
              <dd>B1–B3 · 440V shore reefer racks</dd>
            </div>
            <div>
              <dt>Inland transfer</dt>
              <dd>Ramp R1 rail · Gate G2 dray</dd>
            </div>
            <div>
              <dt>Thermal bands</dt>
              <dd>Frozen ≤ −10°C · Chill &lt; +4°C · Controlled ≥ +4°C</dd>
            </div>
          </dl>
        </div>
      </section>

      <div class="cq-stats" id="cq-stats"></div>

      <div class="cq-split">
        <section class="cq-panel" aria-labelledby="lane-filter">
          <p class="cq-kicker">Boxes</p>
          <h2 id="lane-filter" tabindex="-1">Lane filter</h2>
          <form id="filter-form" aria-labelledby="lane-filter" autocomplete="off">
            <div class="cq-field">
              <label for="box-query">Find a box</label>
              <input id="box-query" name="query" type="search" enterkeyhint="search" placeholder="Box, commodity, or movement" />
            </div>
            <div class="cq-grid-2">
              <div class="cq-field">
                <label for="mode-filter">Mode</label>
                <select id="mode-filter" name="mode">
                  <option value="all" selected>All modes</option>
                  <option value="vessel">Vessel</option>
                  <option value="rail">Rail</option>
                  <option value="dray">Dray</option>
                </select>
              </div>
              <div class="cq-field">
                <label for="lane-select">Lane</label>
                <select id="lane-select" name="lane">${e}</select>
              </div>
              <div class="cq-field">
                <label for="band-filter">Temperature band</label>
                <select id="band-filter" name="band">
                  <option value="all" selected>All bands</option>
                  <option value="frozen">Frozen, −10°C and colder</option>
                  <option value="chill">Chill, below +4°C</option>
                  <option value="controlled">Controlled, +4°C and warmer</option>
                </select>
              </div>
              <div class="cq-field">
                <label for="status-filter">Status</label>
                <select id="status-filter" name="status">
                  <option value="all" selected>Any status</option>
                  <option value="in-band">In band (incl. edge)</option>
                  <option value="excursion">Temperature excursion</option>
                  <option value="customs">Customs block</option>
                </select>
              </div>
            </div>
            <label class="cq-check">
              <input id="limit-window" name="limit" type="checkbox" checked />
              <span>Limit to departure window</span>
            </label>
            <button type="button" class="cq-button" id="clear-filters">Clear filters</button>
          </form>
        </section>

        <section class="cq-panel" aria-labelledby="window-title">
          <p class="cq-kicker">Quay clock</p>
          <h2 id="window-title">Departure window</h2>
          <p class="cq-hint">Hour 0 = Day 12, 06:00.</p>
          <div class="cq-range">
            <div class="cq-range-label">
              <label for="window-start">Window start</label>
              <output id="window-start-out" for="window-start"></output>
            </div>
            <input id="window-start" type="range" min="0" max="30" step="1" value="8" />
          </div>
          <div class="cq-field">
            <label for="window-span">Window length</label>
            <select id="window-span">
              <option value="4">4 hours</option>
              <option value="6">6 hours</option>
              <option value="8" selected>8 hours</option>
              <option value="12">12 hours</option>
            </select>
          </div>
          <dl class="cq-window-facts">
            <div>
              <dt>From</dt>
              <dd id="window-from"></dd>
            </div>
            <div>
              <dt>Before</dt>
              <dd id="window-until"></dd>
            </div>
            <div>
              <dt>Moves</dt>
              <dd id="window-moves"></dd>
            </div>
          </dl>
          <p id="window-readout" class="cq-readout"></p>
        </section>
      </div>

      <section class="cq-panel" aria-labelledby="berth-title">
        <p class="cq-kicker">Alongside</p>
        <h2 id="berth-title">Berth, ramp, and gate</h2>
        <p class="cq-hint">Follows departure window.</p>
        <div class="cq-berths" id="cq-berths"></div>
      </section>

      <div class="cq-split">
        <section class="cq-panel" aria-labelledby="board-title">
          <p class="cq-kicker">Tender list</p>
          <h2 id="board-title">Box list</h2>
          <p id="cq-status"></p>
          <p id="cq-status-live" class="cq-sr" aria-live="polite"></p>
          <div id="cq-board"></div>
        </section>

        <section class="cq-panel" aria-labelledby="triage-title">
          <p class="cq-kicker">Drill</p>
          <h2 id="triage-title">Customs and temperature</h2>
          <p id="cq-triage-box"></p>
          <p id="cq-triage-hidden" class="cq-hint"></p>
          <p class="cq-hint">Unplugged hours warm the probe.</p>
          <form id="triage-form" autocomplete="off">
            <div class="cq-range">
              <div class="cq-range-label">
                <label for="probe">What-if probe</label>
                <output id="probe-out" for="probe"></output>
              </div>
              <input id="probe" type="range" min="-10" max="10" step="0.1" value="3.1" />
            </div>
            <div class="cq-range">
              <div class="cq-range-label">
                <label for="dwell">Unplugged hours</label>
                <output id="dwell-out" for="dwell"></output>
              </div>
              <input id="dwell" type="range" min="0" max="12" step="0.5" value="0" />
            </div>
            <div class="cq-field">
              <label for="drill-customs">What-if customs posture</label>
              <select id="drill-customs">
                <option value="cleared">Cleared</option>
                <option value="released">Released</option>
                <option value="docs-hold">Document hold</option>
                <option value="exam">Exam hold</option>
              </select>
            </div>
            <div class="cq-actions">
              <button type="button" class="cq-button" id="triage-reset">Reset drill</button>
              <button type="button" class="cq-button cq-button-primary" id="open-slip-triage">Slip for this box</button>
            </div>
          </form>
          <div id="cq-triage-result"></div>
          <p id="cq-triage-live" class="cq-sr" aria-live="polite"></p>
        </section>
      </div>
      </main>

      <footer class="cq-footer">
        <nav class="cq-nav cq-nav-footer" aria-label="Desk sections again">
          <a href="#lane-filter">Filter</a>
          <a href="#window-title">Window</a>
          <a href="#berth-title">Berths</a>
          <a href="#board-title">Boxes</a>
          <a href="#triage-title">Drill</a>
        </nav>
        <div class="demo-disclosure-note">Interactive demo with fictional lanes, vessels, and container records; slips stay in this browser and nothing is filed or billed.</div>
      </footer>
    </div>

    <dialog id="slip-dialog" class="cq-dialog" closedby="closerequest" aria-labelledby="slip-title">
      <div class="cq-dialog-head">
        <h2 id="slip-title">Bill of lading slip</h2>
        <button type="button" class="cq-button" id="slip-close">Close</button>
      </div>
      <div class="cq-dialog-body">
        <p class="cq-callout">Local demo slip only — calculated in this browser; not a bill of lading, customs filing, or charge.</p>
        <p id="slip-box-line"></p>
        <form id="slip-form" autocomplete="off">
          <div class="cq-grid-2">
            <div class="cq-field">
              <label for="slip-shipper">Shipper</label>
              <select id="slip-shipper" name="shipper">${t}</select>
            </div>
            <div class="cq-field">
              <label for="slip-incoterm">Term</label>
              <select id="slip-incoterm" name="incoterm">${n}</select>
            </div>
            <div class="cq-field">
              <label for="slip-setpoint">Setpoint (°C)</label>
              <input id="slip-setpoint" name="setpoint" type="text" inputmode="decimal" value="-18.0" placeholder="−18.0" />
            </div>
            <div class="cq-field">
              <label for="slip-window-start">Window start hour</label>
              <input id="slip-window-start" name="windowStart" type="text" inputmode="numeric" value="8" placeholder="8" />
            </div>
          </div>
          <div class="cq-field">
            <label for="slip-span">Window length</label>
            <select id="slip-span" name="span">
              <option value="4">4 hours</option>
              <option value="6">6 hours</option>
              <option value="8">8 hours</option>
              <option value="12">12 hours</option>
            </select>
          </div>
          <div class="cq-field">
            <label for="slip-note">Desk note</label>
            <textarea id="slip-note" name="note" maxlength="180" placeholder="Optional local note"></textarea>
          </div>
          <button type="submit" class="cq-button cq-button-primary" id="slip-record">Record reference</button>
        </form>
        <div id="slip-preview"></div>
        <div id="slip-record-panel" hidden>
          <p class="cq-kicker">Recorded locally</p>
          <p id="slip-code" class="cq-code" tabindex="-1"></p>
          <p id="slip-parties"></p>
          <dl class="cq-meta">
            <dt>Estimated total</dt>
            <dd id="slip-total"></dd>
            <dt>Weight portion</dt>
            <dd id="slip-weight"></dd>
            <dt>Temperature band</dt>
            <dd id="slip-band"></dd>
            <dt>Term</dt>
            <dd id="slip-inco"></dd>
            <dt>Window adder</dt>
            <dd id="slip-window-fee"></dd>
          </dl>
          <p id="slip-note-echo" class="cq-hint"></p>
          <p class="cq-hint">Stored in this browser session only.</p>
          <div class="cq-actions">
            <button type="button" class="cq-button" id="slip-copy">Copy reference</button>
          </div>
          <p id="slip-copy-status" role="status"></p>
        </div>
      </div>
    </dialog>
  `}const Te="cq-calderun-theme",L=q(Me);if(!L)throw new Error("Calderun desk is missing the opening box.");const r={query:"",mode:"all",lane:"all",band:"all",status:"all",windowStart:8,windowSpan:8,limitToWindow:!0,selectedId:L.id,probeC:L.probeC,dwellH:0,customs:L.customs};let re=L.id,W=null,_=0,K=ut();const Be=document.querySelector("#app");if(!(Be instanceof HTMLElement))throw new Error("Calderun desk is missing #app.");document.documentElement.dataset.theme=ae();Be.innerHTML=ct();Y();de(L);mt();ft();B(!0);function ut(){try{const e=localStorage.getItem(Te);if(e==="light"||e==="dark")return e}catch{}return null}function pt(){return window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}function ae(){return K??pt()}function Y(){const e=ae();document.documentElement.dataset.theme=e;const t=document.getElementById("theme-toggle");if(!(t instanceof HTMLButtonElement))return;const n=e==="dark";t.textContent=n?"Use paper":"Use hull",t.setAttribute("aria-pressed",n?"true":"false"),t.setAttribute("aria-label",n?"Color theme is dark hull. Switch to paper.":"Color theme is paper. Switch to dark hull.")}function mt(){const e=["filter-form","box-query","mode-filter","lane-select","band-filter","status-filter","limit-window","clear-filters","window-start","window-span","window-from","window-until","window-moves","cq-berths","cq-board","cq-stats","cq-status","probe","dwell","drill-customs","triage-reset","open-slip","open-slip-triage","theme-toggle","slip-dialog","slip-form","slip-close","slip-copy"];for(const t of e)if(!document.getElementById(t))throw new Error(`Calderun desk is missing #${t}.`)}function ft(){var a,d,c,b,h,m,p,g,I,H,le,ce,ue,pe;window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>{K||Y()}),(a=document.getElementById("theme-toggle"))==null||a.addEventListener("click",()=>{K=ae()==="dark"?"light":"dark";try{localStorage.setItem(Te,K)}catch{}Y()}),(d=document.getElementById("filter-form"))==null||d.addEventListener("submit",u=>{u.preventDefault()}),(c=document.getElementById("triage-form"))==null||c.addEventListener("submit",u=>{u.preventDefault()});const e=document.getElementById("box-query");e instanceof HTMLInputElement&&e.addEventListener("input",()=>{r.query=e.value,B(!1),window.clearTimeout(_),_=window.setTimeout(()=>N(!0),300)});for(const u of["mode-filter","lane-select","band-filter","status-filter"])(b=document.getElementById(u))==null||b.addEventListener("change",()=>{fe(),B(!0)});(h=document.getElementById("limit-window"))==null||h.addEventListener("change",()=>{fe(),B(!0)}),(m=document.getElementById("clear-filters"))==null||m.addEventListener("click",()=>{be()});const t=document.getElementById("window-start");t instanceof HTMLInputElement&&(t.addEventListener("input",()=>{const u=Number(t.value);Number.isInteger(u)&&u>=0&&u<=30&&(r.windowStart=u),B(!1)}),t.addEventListener("change",()=>N(!0))),(p=document.getElementById("window-span"))==null||p.addEventListener("change",()=>{const u=Number(y("window-span"));te(u)&&(r.windowSpan=u),B(!0)}),(g=document.getElementById("cq-board"))==null||g.addEventListener("click",u=>{const w=u.target;if(!(w instanceof Element))return;if(w.closest("#board-clear")){be();return}const T=w.closest("button[data-box]");if(!(T instanceof HTMLButtonElement))return;const A=T.dataset.box;A&&he(A)}),(I=document.getElementById("cq-stats"))==null||I.addEventListener("click",u=>{var me;const w=u.target;if(!(w instanceof Element)||!w.closest("#cq-next-look"))return;const T=D(P()).filter(G=>se(G));if(T.length===0)return;const A=T.findIndex(G=>G.id===r.selectedId),Q=T[(A+1)%T.length];Q&&(he(Q.id),(me=document.getElementById(`box-${Q.id}`))==null||me.scrollIntoView({block:"nearest"}))}),bt();const n=document.getElementById("probe");n instanceof HTMLInputElement&&(n.addEventListener("input",()=>{r.probeC=z(Number(n.value)),k(!1)}),n.addEventListener("change",()=>k(!0)));const o=document.getElementById("dwell");o instanceof HTMLInputElement&&(o.addEventListener("input",()=>{r.dwellH=Ee(Number(o.value)),k(!1)}),o.addEventListener("change",()=>k(!0))),(H=document.getElementById("drill-customs"))==null||H.addEventListener("change",()=>{const u=y("drill-customs");Re(u)&&(r.customs=u),k(!0)}),(le=document.getElementById("triage-reset"))==null||le.addEventListener("click",()=>{const u=q(r.selectedId);u&&(de(u),k(!0))});for(const u of["open-slip","open-slip-triage"])(ce=document.getElementById(u))==null||ce.addEventListener("click",w=>{w.currentTarget instanceof HTMLElement&&Ct(w.currentTarget)});const i=document.getElementById("slip-dialog");if(!(i instanceof HTMLDialogElement))return;Pe(i),i.addEventListener("click",u=>{u.detail!==0&&u.target===i&&window.setTimeout(()=>{i.isConnected&&i.open&&i.close()},0)}),i.addEventListener("close",()=>{W==null||W.focus()}),(ue=document.getElementById("slip-close"))==null||ue.addEventListener("click",()=>{window.setTimeout(()=>{i.isConnected&&i.open&&i.close()},0)});const s=document.getElementById("slip-form");s==null||s.addEventListener("input",()=>U()),s==null||s.addEventListener("change",()=>U()),s==null||s.addEventListener("submit",u=>{u.preventDefault();const w=xe();if(U(),!w.ok){It();return}qt(w)}),(pe=document.getElementById("slip-copy"))==null||pe.addEventListener("click",()=>{Et()})}function fe(){const e=document.getElementById("box-query");e instanceof HTMLInputElement&&(r.query=e.value);const t=y("mode-filter");Oe(t)&&(r.mode=t);const n=y("lane-select");r.lane=n==="all"||x(n)?n:r.lane;const o=y("band-filter");Qe(o)&&(r.band=o);const i=y("status-filter");Ge(i)&&(r.status=i);const s=document.getElementById("limit-window");s instanceof HTMLInputElement&&(r.limitToWindow=s.checked)}function ht(){const e=document.getElementById("box-query");e instanceof HTMLInputElement&&(e.value=r.query),$("mode-filter",r.mode),$("lane-select",r.lane),$("band-filter",r.band),$("status-filter",r.status);const t=document.getElementById("limit-window");t instanceof HTMLInputElement&&(t.checked=r.limitToWindow)}function P(){return{query:r.query,mode:r.mode,lane:r.lane,band:r.band,status:r.status,windowStart:r.windowStart,windowSpan:r.windowSpan,limitToWindow:r.limitToWindow}}function he(e){const t=q(e);t&&(r.selectedId=t.id,de(t),Le(!0),k(!0),N(!0))}function de(e){r.probeC=e.probeC,r.dwellH=0,r.customs=e.customs;const t=document.getElementById("probe");t instanceof HTMLInputElement&&(t.min=String(e.setpointC-10),t.max=String(e.setpointC+10),t.value=String(e.probeC));const n=document.getElementById("dwell");n instanceof HTMLInputElement&&(n.value="0"),$("drill-customs",e.customs)}function B(e,t=!1){gt(),wt(),vt(),Le(t),k(e),N(e)}function be(){window.clearTimeout(_),r.query="",r.mode="all",r.lane="all",r.band="all",r.status="all",r.limitToWindow=!0,ht(),B(!0)}function bt(){const t=[...document.querySelectorAll('.cq-nav a[href^="#"]')].flatMap(s=>{var c;const a=(c=s.getAttribute("href"))==null?void 0:c.slice(1),d=a?document.getElementById(a):null;return d?[{link:s,heading:d}]:[]});if(t.length===0||!("IntersectionObserver"in window))return;const n=new Map;for(const s of t){const a=s.heading.closest("section")??s.heading;n.has(a)||n.set(a,s.heading.id)}const o=s=>{for(const a of t)a.heading.id===s?a.link.setAttribute("aria-current","true"):a.link.removeAttribute("aria-current")},i=new IntersectionObserver(s=>{const a=s.filter(d=>d.isIntersecting).sort((d,c)=>c.intersectionRatio-d.intersectionRatio)[0];a&&o(n.get(a.target)??a.target.id)},{rootMargin:"-20% 0px -55% 0px",threshold:[.15,.4]});for(const s of n.keys())i.observe(s)}function gt(){f("window-start-out",S(r.windowStart)),f("window-from",S(r.windowStart)),f("window-until",S(r.windowStart+r.windowSpan)),f("window-moves",String(ke(r.windowStart,r.windowSpan))),f("window-readout",ie(r.windowStart,r.windowSpan));const e=document.getElementById("window-start");e instanceof HTMLInputElement&&(e.value!==String(r.windowStart)&&(e.value=String(r.windowStart)),e.setAttribute("aria-valuetext",S(r.windowStart)))}function wt(){const e=document.getElementById("cq-berths");e&&(e.innerHTML=nt(r.windowStart,r.windowSpan))}function vt(){const e=D(P()),t=document.getElementById("cq-stats");t&&(t.innerHTML=tt(e.length,ke(r.windowStart,r.windowSpan),$e(e)))}function Le(e){var n;const t=document.getElementById("cq-board");t&&(t.innerHTML=rt(D(P()),r.selectedId),e&&((n=document.getElementById(`box-${r.selectedId}`))==null||n.focus()))}function k(e){const t=q(r.selectedId);if(!t)return;const n=Ne(t,r.probeC,r.dwellH,r.customs);f("probe-out",v(r.probeC)),f("dwell-out",E(r.dwellH)),f("cq-triage-box",`${t.id} · ${t.commodity} · Probe ${v(t.probeC)}, setpoint ${v(t.setpointC)}.`);const o=D(P()).some(b=>b.id===t.id);f("cq-triage-hidden",o?"":"Hidden by current filter or departure window.");const i=document.getElementById("cq-triage-result");i&&(i.innerHTML=at(n));const s=document.getElementById("probe");s instanceof HTMLInputElement&&s.setAttribute("aria-valuetext",v(r.probeC));const a=document.getElementById("dwell");if(a instanceof HTMLInputElement&&a.setAttribute("aria-valuetext",E(r.dwellH)),!e)return;const d=`${n.label}. ${n.action} Projected probe ${v(n.projectedC)}. ${n.minutes} simulated minutes.`,c=document.getElementById("cq-triage-live");c&&c.textContent!==d&&(c.textContent=d)}function N(e){const t=yt();if(f("cq-status",t),!e)return;const n=document.getElementById("cq-status-live");n&&n.textContent!==t&&(n.textContent=t)}function yt(){const e=D(P()),t=e.length,n=$e(e),o=q(r.selectedId),i=o?`${o.id}, ${o.commodity}`:r.selectedId,s=t===1?"box":"boxes",a=n===0?"None need a look.":n===1?"1 needs a look.":`${n} need a look.`;return`${t} ${s} on the list. ${a} ${ie(r.windowStart,r.windowSpan)} Selected ${i}.`}function Ct(e){var d;const t=q(r.selectedId),n=document.getElementById("slip-dialog");if(!t||!(n instanceof HTMLDialogElement))return;W=e,re=t.id,$("slip-shipper",t.shipperId),$("slip-incoterm","CPT"),we("slip-setpoint",t.setpointC.toFixed(1)),we("slip-window-start",String(r.windowStart)),$("slip-span",String(r.windowSpan));const o=document.getElementById("slip-note");o instanceof HTMLTextAreaElement&&(o.value="");const i=x(t.laneId),s=O(t.movementId);f("slip-box-line",`${t.id} · ${t.commodity} · ${ee(t.weightKg)} · ${(i==null?void 0:i.name)??"Unknown lane"} · ${(s==null?void 0:s.name)??"Unknown move"}`);const a=document.getElementById("slip-record-panel");if(a&&(a.hidden=!0),f("slip-copy-status",""),U(),!n.open)try{n.showModal()}catch{n.show()}(d=document.getElementById("slip-shipper"))==null||d.focus()}function xe(){const e=q(re);if(!e)return{ok:!1,error:"That box is not on this desk."};const t=y("slip-incoterm");if(!Ye(t))return{ok:!1,error:"Choose a term."};const n=ne(ge("slip-setpoint"));if(n===null)return{ok:!1,error:"Setpoint must be between −30.0°C and 20.0°C, with at most one decimal."};const o=oe(ge("slip-window-start"));if(o===null)return{ok:!1,error:"Window start is a whole hour from 0 through 30."};const i=Number(y("slip-span"));return te(i)?Je({shipperId:y("slip-shipper"),containerId:e.id,laneId:e.laneId,incoterm:t,setpointC:n,windowStart:o,windowSpan:i,weightKg:e.weightKg}):{ok:!1,error:"Window length must be 4, 6, 8, or 12 hours."}}function U(){const e=document.getElementById("slip-preview");e&&(e.innerHTML=dt(xe()));const t=document.getElementById("slip-setpoint");t instanceof HTMLInputElement&&t.setAttribute("aria-invalid",ne(t.value)===null?"true":"false");const n=document.getElementById("slip-window-start");n instanceof HTMLInputElement&&n.setAttribute("aria-invalid",oe(n.value)===null?"true":"false")}function It(){const e=document.getElementById("slip-setpoint");if(e instanceof HTMLInputElement&&ne(e.value)===null){e.focus();return}const t=document.getElementById("slip-window-start");t instanceof HTMLInputElement&&oe(t.value)===null&&t.focus()}function qt(e){var c;const t=e.figure,n=q(re),o=Ce(y("slip-shipper")),i=n?x(n.laneId):void 0;f("slip-code",t.reference),f("slip-parties",n&&o&&i?`${o.name} · ${n.id} · ${i.name} · ${y("slip-incoterm")} · setpoint ${v(t.setpointC)} · ${ie(t.windowStart,t.windowSpan)} · ${ee(n.weightKg)}`:t.reference),f("slip-total",C(t.totalCents)),f("slip-weight",C(t.weightCents)),f("slip-band",`${C(t.bandCents)} · ${Ie(t.band)}`),f("slip-inco",C(t.incotermCents)),f("slip-window-fee",C(t.windowCents));const s=document.getElementById("slip-note"),a=s instanceof HTMLTextAreaElement?s.value.trim():"";f("slip-note-echo",a.length>0?`Note: ${a}`:"");const d=document.getElementById("slip-record-panel");d&&(d.hidden=!1),(c=document.getElementById("slip-code"))==null||c.focus()}async function Et(){var t,n;const e=((n=(t=document.getElementById("slip-code"))==null?void 0:t.textContent)==null?void 0:n.trim())??"";if(e.length===0){f("slip-copy-status","Record a reference before copying.");return}try{await navigator.clipboard.writeText(e),f("slip-copy-status","Copied reference.")}catch{f("slip-copy-status","Clipboard is unavailable. Select the reference to copy it.")}}function y(e){const t=document.getElementById(e);return t instanceof HTMLSelectElement?t.value:""}function ge(e){const t=document.getElementById(e);return t instanceof HTMLInputElement?t.value:""}function $(e,t){const n=document.getElementById(e);n instanceof HTMLSelectElement&&(n.value=t)}function we(e,t){const n=document.getElementById(e);n instanceof HTMLInputElement&&(n.value=t)}function f(e,t){const n=document.getElementById(e);n&&(n.textContent=t)}
