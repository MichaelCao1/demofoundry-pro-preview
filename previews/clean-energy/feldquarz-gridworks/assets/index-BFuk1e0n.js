(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function a(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(n){if(n.ep)return;n.ep=!0;const o=a(n);fetch(n.href,o)}})();const me=[{key:"peakMw",id:"f-peak",label:"Peak load (MW)",hint:"2 to 40. The design-day shape scales to this peak.",min:2,max:40,step:.1,digits:1},{key:"windMw",id:"f-wind",label:"Wind nameplate (MW)",hint:"0 to 40. Hourly wind is the Quarry Ridge shape times this nameplate.",min:0,max:40,step:.1,digits:1},{key:"windCf",id:"f-windcf",label:"Annual wind capacity factor",hint:"0.18 to 0.45. Used only on the annual sheet, not on the curve.",min:.18,max:.45,step:.01,digits:2},{key:"solarMwp",id:"f-solar",label:"Solar nameplate (MWp)",hint:"0 to 40. Hourly solar scales the same way as wind.",min:0,max:40,step:.1,digits:1},{key:"solarYield",id:"f-yield",label:"Specific yield (kWh/kWp·year)",hint:"900 to 1450. Annual solar energy only.",min:900,max:1450,step:10,digits:0},{key:"batteryMw",id:"f-battery",label:"Battery power (MW)",hint:"0 to 30. Charge and discharge share this limit.",min:0,max:30,step:.1,digits:1},{key:"durationH",id:"f-duration",label:"Battery duration (h)",hint:"1 to 8. Energy is power times duration. 2 to 6 is the sheet band.",min:1,max:8,step:.5,digits:1},{key:"rte",id:"f-rte",label:"Round-trip efficiency",hint:"0.82 to 0.94. Split symmetrically between charge and discharge.",min:.82,max:.94,step:.01,digits:2},{key:"firmExportMw",id:"f-export",label:"Firm export (MW)",hint:"0 to 30. Surplus after charging exports up to this schedule.",min:0,max:30,step:.1,digits:1},{key:"interconnectionMw",id:"f-poi",label:"Interconnection rating (MW)",hint:"1 to 40. Import on the design day cannot exceed this rating.",min:1,max:40,step:.1,digits:1},{key:"siteHa",id:"f-site",label:"Site area (ha)",hint:"4 to 120. Compared with the planning footprint allowances.",min:4,max:120,step:.5,digits:1},{key:"intensityGPerKwh",id:"f-intensity",label:"Marginal intensity (gCO₂/kWh)",hint:"80 to 520. A planning assumption for displaced energy, not an inventory factor.",min:80,max:520,step:10,digits:0}];function d(e,t=2){return(Object.is(e,-0)?0:e).toFixed(t)}function ue(e){return`${String(e).padStart(2,"0")}:00`}function F(e,t=0){return new Intl.NumberFormat("en-US",{minimumFractionDigits:t,maximumFractionDigits:t}).format(Object.is(e,-0)?0:e)}function q(e,t=1){return`${(e*100).toFixed(t)}%`}function Ct(e,t,a=1e-6){return Math.abs(e-t)<=a}const P=[{id:"quarry-ridge",name:"Quarry Ridge",feeder:"QR-4",district:"QF",voltage:"16",site:"Quarry Ridge",desk:"Feldquarz planning desk",blurb:"Municipal feeder fixture. Windy design day, 8 MW for 4 hours, firm export held to 6 MW while the interconnection is 14 MW.",input:{peakMw:13,windMw:12,windCf:.31,solarMwp:12.5,solarYield:1180,batteryMw:8,durationH:4,rte:.88,firmExportMw:6,interconnectionMw:14,siteHa:48,intensityGPerKwh:310}},{id:"alder-reach",name:"Alder Reach campus",feeder:"AR-2",district:"AR",voltage:"16",site:"Alder Reach Campus",desk:"Feldquarz planning desk",blurb:"Campus fixture on the same design-day shape, scaled down. Storage is a short evening shift, not a town battery.",input:{peakMw:2.8,windMw:2.2,windCf:.3,solarMwp:4.4,solarYield:1120,batteryMw:1.5,durationH:4,rte:.88,firmExportMw:1.2,interconnectionMw:3.6,siteHa:14,intensityGPerKwh:310}},{id:"limen-bench",name:"Limen Bench waterworks",feeder:"LB-6",district:"LB",voltage:"50",site:"Limen Bench Waterworks",desk:"Feldquarz planning desk",blurb:"Waterworks fixture with a higher annual wind factor and a 50 kV planning class on the slip.",input:{peakMw:6.5,windMw:6,windCf:.33,solarMwp:5.5,solarYield:1240,batteryMw:4,durationH:4,rte:.9,firmExportMw:3,interconnectionMw:8,siteHa:28,intensityGPerKwh:310}}],Et=["peakMw","windMw","windCf","solarMwp","solarYield","batteryMw","durationH","rte","firmExportMw","interconnectionMw","siteHa","intensityGPerKwh"];function De(e,t){return Et.every(a=>Ct(e[a],t[a],1e-6))}function Ie(e){var t;return((t=P.find(a=>De(a.input,e)))==null?void 0:t.id)??null}function le(e,t){if(t.length!==24||t.some(a=>!Number.isFinite(a)||a<0))throw new Error(`Design-day series ${e} must be 24 finite, non-negative hours.`);return t}const U={windRefMw:12,solarRefMwp:12.5,peakRefMw:13,loadMw:le("load",[6.4,5.8,5.4,5.2,5.3,6,7.6,9.4,10.6,11,10.7,10.2,9.7,9.5,9.8,10.6,11.8,12.6,13,12.2,10.8,9.2,8,7]),windMw:le("wind",[7.4,8,8.6,8.8,8,6.6,5.2,4.2,3.6,3.2,2.8,2.4,2.2,2.6,3.2,4,4.8,5.4,6,6.4,6.8,7,7.1,7.2]),solarMw:le("solar",[0,0,0,0,0,.2,1.4,3.6,6.2,8.8,10.4,11.2,11,10.2,8.6,6.4,3.8,1.6,.3,0,0,0,0,0])};function ce(e,t){const a=e[t];if(a===void 0)throw new Error(`Design-day hour ${t} is missing.`);return a}const be=.12,we=.92,Pe=.48,I=24;function Wt(e){const t=e.windMw+e.solarMw+e.importMw+e.dischargeMw+e.unmetMw,a=e.loadMw+e.chargeMw+e.exportMw+e.curtailMw;return t-a}function Me(e){const t=Math.max(0,e.batteryMw)*Math.max(0,e.durationH),a=Math.min(.999,Math.max(.5,e.rte)),i=Math.sqrt(a),n=be*t,o=we*t;let s=t===0?0:Pe*t;const c={loadMwh:0,windMwh:0,solarMwh:0,chargeMwh:0,dischargeMwh:0,importMwh:0,exportMwh:0,curtailMwh:0,unmetMwh:0},M=[];let x=0;for(let l=0;l<I;l+=1){const u=ce(U.loadMw,l)*(e.peakMw/U.peakRefMw),w=Math.min(e.windMw,ce(U.windMw,l)*(e.windMw/U.windRefMw)),g=Math.min(e.solarMwp,ce(U.solarMw,l)*(e.solarMwp/U.solarRefMwp)),W=w+g-u;let k=0,v=0,O=0,B=0,D=0,X=0;if(W>=0){const S=t===0?0:Math.max(0,(o-s)/i);k=Math.min(W,Math.max(0,e.batteryMw),S);const E=W-k;B=Math.min(E,Math.max(0,e.firmExportMw)),D=Math.max(0,E-B),s+=k*i}else{const S=-W,E=t===0?0:Math.max(0,(s-n)*i);v=Math.min(S,Math.max(0,e.batteryMw),E);const j=S-v;O=Math.min(j,Math.max(0,e.interconnectionMw)),X=Math.max(0,j-O),s-=v/i}t===0?s=0:s=Math.min(o,Math.max(n,s));const Q={hour:l,loadMw:u,windMw:w,solarMw:g,chargeMw:k,dischargeMw:v,importMw:O,exportMw:B,curtailMw:D,unmetMw:X,socMwh:s,socFraction:t===0?0:s/t};M.push(Q),c.loadMwh+=u,c.windMwh+=w,c.solarMwh+=g,c.chargeMwh+=k,c.dischargeMwh+=v,c.importMwh+=O,c.exportMwh+=B,c.curtailMwh+=D,c.unmetMwh+=X,x=Math.max(x,Math.abs(Wt(Q)))}const y=M[I-1];return{hours:M,totals:c,endSocMwh:(y==null?void 0:y.socMwh)??0,endSocFraction:(y==null?void 0:y.socFraction)??0,batteryMwh:t,maxAbsGapMw:x}}function St(e,t){const a=e.hours[t];if(!a)throw new Error(`Hour ${t} is outside the design day.`);return a}const m={vbW:600,vbH:280,padX:16,padY:16};function N(e){const t=m.vbW-m.padX*2,a=Math.min(I-1,Math.max(0,e));return m.padX+a/(I-1)*t}function R(e,t){const a=m.vbH-m.padY*2,i=t.yMax-t.yMin;return m.padY+(t.yMax-e)/i*a}function Lt(e,t){const a=e.getBoundingClientRect();if(a.width<=0)return 0;const n=(t-a.left)/a.width*m.vbW,o=m.vbW-m.padX*2,s=(n-m.padX)/o;return Math.min(I-1,Math.max(0,Math.round(s*(I-1))))}function f(e){return e.toFixed(2)}function Rt(e){let t=1,a=.5;for(let i=0;i<e.load.length;i+=1){const n=e.wind[i]??0,o=e.solar[i]??0,s=e.load[i]??0,c=e.charge[i]??0,M=e.discharge[i]??0;t=Math.max(t,n+o,s,c),a=Math.max(a,M)}return{yMax:t*1.12,yMin:-a*1.28}}function Tt(e,t){const a=R(0,t),i=Ht(e.wind,t),n=e.wind.map((g,$)=>g+(e.solar[$]??0)),o=Nt(e.wind,n,t),s=_e(e.load,t),M=(m.vbW-m.padX*2)/(I-1)*.34,x=e.charge.map((g,$)=>{const W=e.discharge[$]??0,k=N($)-M/2;if(g>.02){const v=R(g,t);return`<rect x="${f(k)}" y="${f(v)}" width="${f(M)}" height="${f(Math.max(0,a-v))}" fill="#245C3A"></rect>`}if(W>.02){const v=R(-W,t);return`<rect x="${f(k)}" y="${f(a)}" width="${f(M)}" height="${f(Math.max(0,v-a))}" fill="#7A4E10"></rect>`}return""}).join(""),y=N(0),l=m.vbW,u=m.vbH,w=`<g fill="none" stroke="#1A2420" stroke-width="1.25" aria-hidden="true">
      <path d="M6 18 H18 M6 18 V6"></path>
      <path d="M${l-6} 18 H${l-18} M${l-6} 18 V6"></path>
      <path d="M6 ${u-18} H18 M6 ${u-18} V${u-6}"></path>
      <path d="M${l-6} ${u-18} H${l-18} M${l-6} ${u-18} V${u-6}"></path>
    </g>`;return`<svg viewBox="0 0 ${m.vbW} ${m.vbH}" aria-hidden="true" focusable="false" data-ymax="${t.yMax}" data-ymin="${t.yMin}">
    ${w}
    <path d="${i}" fill="#1B4652" fill-opacity="0.34"></path>
    <path d="${o}" fill="#7A3E2C" fill-opacity="0.32"></path>
    ${x}
    <line x1="${m.padX}" y1="${f(a)}" x2="${m.vbW-m.padX}" y2="${f(a)}" stroke="#1A2420" stroke-opacity="0.35" stroke-width="1" vector-effect="non-scaling-stroke"></line>
    <path d="${s}" fill="none" stroke="#1A2420" stroke-width="2.25" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"></path>
    <line id="cursor-line" x1="${f(y)}" y1="${m.padY}" x2="${f(y)}" y2="${m.vbH-m.padY}" stroke="#1E4A38" stroke-width="1.5" vector-effect="non-scaling-stroke"></line>
    <circle id="cursor-dot" cx="${f(y)}" cy="${f(R(e.load[0]??0,t))}" r="4.5" fill="#F3F0E7" stroke="#1E4A38" stroke-width="2" vector-effect="non-scaling-stroke"></circle>
  </svg>`}function _e(e,t){return e.map((a,i)=>`${i===0?"M":"L"}${f(N(i))} ${f(R(a,t))}`).join(" ")}function Ht(e,t){const a=e.length-1;return`${_e(e,t)} L${f(N(a))} ${f(R(0,t))} L${f(N(0))} ${f(R(0,t))} Z`}function Nt(e,t,a){const i=t.map((o,s)=>`${s===0?"M":"L"}${f(N(s))} ${f(R(o,a))}`).join(" "),n=[];for(let o=e.length-1;o>=0;o-=1){const s=e[o]??0;n.push(`L${f(N(o))} ${f(R(s,a))}`)}return`${i} ${n.join(" ")} Z`}function Dt(e,t){let a=!1;const i=l=>{const u=e.getBoundingClientRect();return l.clientX<u.left||l.clientX>u.right||l.clientY<u.top||l.clientY>u.bottom};let n=!1,o=!1;const s=l=>{const u=e;if(!(u instanceof HTMLElement))return!1;const w=l.target;if(w instanceof Node&&u.contains(w)&&w!==u)return!1;const g=u.getBoundingClientRect(),$=l.clientX<g.left||l.clientX>g.right||l.clientY<g.top||l.clientY>g.bottom;return w===u?$:$||w===e||w instanceof Node&&e.contains(w)&&!u.contains(w)},c=()=>{window.setTimeout(()=>{e.isConnected&&e.open&&e.close()},0)},M=l=>{a=i(l),n=!0,o=s(l)},x=l=>{a&&i(l)&&c()},y=l=>{if(l.detail===0){n=!1,o=!1;return}const u=s(l),w=n,g=n&&!o;n=!1,o=!1,!g&&(!u||w||c())};return(!e.hasAttribute("closedby")||e.getAttribute("closedby")==="any")&&(e.setAttribute("closedby","closerequest"),"closedBy"in e&&(e.closedBy="closerequest")),e.addEventListener("pointerdown",M),e.addEventListener("pointerup",x),e.addEventListener("click",y),()=>{e.removeEventListener("pointerdown",M),e.removeEventListener("pointerup",x),e.removeEventListener("click",y)}}const It="Fabricated demonstration. This slip is not a filing with Swissgrid, a cantonal utility, a distribution operator, or any other system operator. No interconnection is requested. No fee is calculated and no payment is collected.",ge=[{id:"QF",label:"Quarry Fold"},{id:"AR",label:"Alder Reach"},{id:"LB",label:"Limen Bench"},{id:"BS",label:"Brine Step"}],ye=[{id:"16",label:"16 kV municipal"},{id:"50",label:"50 kV subtransmission"},{id:"132",label:"132 kV planning class"}],Pt=/^[A-Za-z0-9]+(?:[ -][A-Za-z0-9]+)*$/,_t=/^[A-Za-z]{1,4}-\d{1,4}$/;function de(e){return e.trim().replace(/\s+/g," ").toUpperCase()}function Se(e){const t=e.trim().replace(/\s+/g," ");return t.length>=2&&t.length<=48&&Pt.test(t)}function Ot(e){return _t.test(e.trim())}function Bt(e){return Number.isFinite(e)&&e>=0&&e<=40}function Oe(e){var t;return((t=ge.find(a=>a.id===e))==null?void 0:t.label)??null}function Be(e){var t;return((t=ye.find(a=>a.id===e))==null?void 0:t.label)??null}function zt(e){let t=2166136261;for(let a=0;a<e.length;a+=1)t^=e.charCodeAt(a),t=Math.imul(t,16777619);return(t>>>0).toString(16).toUpperCase().padStart(8,"0")}function Ut(e){return[de(e.site),e.district.trim().toUpperCase(),de(e.feeder),e.voltage.trim(),e.exportMw.toFixed(2),de(e.desk)].join("|")}function ze(e){const t=[];return Se(e.site)||t.push({field:"site",message:"Site name needs 2 to 48 characters: letters, numbers, spaces, and hyphens."}),Oe(e.district)||t.push({field:"district",message:"Choose a planning district from the sheet list."}),Ot(e.feeder)||t.push({field:"feeder",message:"Feeder code needs 1 to 4 letters, a hyphen, and 1 to 4 digits. Example: QR-4."}),Be(e.voltage)||t.push({field:"voltage",message:"Choose a voltage class from the sheet list."}),Bt(e.exportMw)||t.push({field:"exportMw",message:"Requested export must be a number from 0 to 40 MW."}),Se(e.desk)||t.push({field:"desk",message:"Applicant desk needs 2 to 48 characters: letters, numbers, spaces, and hyphens."}),t}function Gt(e){if(ze(e).length>0)return null;const t=Oe(e.district),a=Be(e.voltage);if(!t||!a)return null;const i=Ut(e);return{...e,site:e.site.trim().replace(/\s+/g," "),feeder:e.feeder.trim().toUpperCase(),desk:e.desk.trim().replace(/\s+/g," "),districtLabel:t,voltageLabel:a,payload:i,code:`FQ-DEMO-${zt(i)}`}}function Ue(e,t,a=24){if(a<=0)return null;switch(t){case"ArrowDown":return Math.min(a-1,e+1);case"ArrowUp":return Math.max(0,e-1);case"Home":return 0;case"End":return a-1;default:return null}}const Ge=.62,he=8760,Ye=1.6,Ve=1.45,Xe=.035,Qe=.18,je=.45,Ke=.22,Ze=8,Je=.85,et=.92,tt=.42,at=1600,nt=we-be,it=320,J=3.5,Yt=.45,st=.7,ot=.4,rt=4,lt=.35,ct=.86,dt=2,ut=6,ee=.6;function Le(e,t){return e*t/1e3}function Re(e,t){return e.filter(a=>a.level===t).length}function ve(e){const t=Math.max(0,e.batteryMw)*Math.max(0,e.durationH),a=Math.max(0,e.windMw)*Ye,i=Math.max(0,e.solarMwp)*Ve,n=t*Xe+(e.batteryMw>0?Qe:0),o=e.interconnectionMw>=Ze?je:Ke,s=a+i+n+o,c=Math.max(0,e.windMw)*e.windCf*he,M=Math.max(0,e.solarMwp)*e.solarYield,x=Math.max(0,e.peakMw)*Ge*he,y=c+M,l=Math.max(0,e.windMw)*Je+Math.max(0,e.solarMwp)*et,u=Math.max(0,e.peakMw)*tt,w=Math.max(0,l-u),g=Math.max(0,e.batteryMw)+Math.max(0,e.firmExportMw),$=Math.max(0,w-g),W=w<=g||l<=0?0:Math.min(Yt,$/l),k=y*(1-W),v=Math.min(x,k),O=Math.max(0,k-x),B=Math.max(0,e.firmExportMw)*at,D=Math.min(O,B),X=y-v-D,Q=Math.max(0,x-v),S=t*nt*e.rte,E=Math.max(0,e.peakMw)*J,j=S*it,z=x<=0?1:v/x,Ft=Le(v+D,e.intensityGPerKwh),At=Le(Q,e.intensityGPerKwh),h=[];e.interconnectionMw+1e-9<.7*e.peakMw?h.push({id:"poi-serves-feeder",level:"block",title:"Interconnection cannot carry the feeder",detail:`The ${e.interconnectionMw.toFixed(2)} MW rating is under 70% of the ${e.peakMw.toFixed(2)} MW peak. This sheet treats that as unable to serve the feeder.`}):e.interconnectionMw+1e-9<e.peakMw?h.push({id:"poi-serves-feeder",level:"watch",title:"Interconnection is under the peak",detail:`Rating ${e.interconnectionMw.toFixed(2)} MW is below the ${e.peakMw.toFixed(2)} MW peak. The battery has to cover the gap, and there is no spare transformer headroom on this sheet.`}):h.push({id:"poi-serves-feeder",level:"pass",title:"Interconnection covers the peak",detail:`Rating ${e.interconnectionMw.toFixed(2)} MW is at or above the ${e.peakMw.toFixed(2)} MW peak.`}),e.batteryMw>e.interconnectionMw+1e-9?h.push({id:"pcs-within-poi",level:"block",title:"Battery power exceeds the interconnection",detail:`Power conversion at ${e.batteryMw.toFixed(2)} MW is larger than the ${e.interconnectionMw.toFixed(2)} MW point of interconnection.`}):h.push({id:"pcs-within-poi",level:"pass",title:"Battery power fits the interconnection",detail:`${e.batteryMw.toFixed(2)} MW of battery power is within the ${e.interconnectionMw.toFixed(2)} MW rating.`}),e.firmExportMw>e.interconnectionMw+1e-9?h.push({id:"export-within-poi",level:"block",title:"Firm export exceeds the interconnection",detail:`The firm export schedule is ${e.firmExportMw.toFixed(2)} MW and the rating is ${e.interconnectionMw.toFixed(2)} MW.`}):h.push({id:"export-within-poi",level:"pass",title:"Firm export fits the interconnection",detail:`Firm export ${e.firmExportMw.toFixed(2)} MW is within the ${e.interconnectionMw.toFixed(2)} MW rating.`}),s>e.siteHa+1e-6?h.push({id:"land",level:"block",title:"Planning footprint exceeds the site",detail:`The allowance is ${s.toFixed(1)} ha and the site is ${e.siteHa.toFixed(1)} ha. Wind ${a.toFixed(1)} ha, solar ${i.toFixed(1)} ha, battery yard ${n.toFixed(1)} ha, pad ${o.toFixed(1)} ha.`}):s>e.siteHa*.9?h.push({id:"land",level:"watch",title:"Planning footprint is tight",detail:`${s.toFixed(1)} ha of ${e.siteHa.toFixed(1)} ha is in use. Wind ${a.toFixed(1)}, solar ${i.toFixed(1)}, battery yard ${n.toFixed(1)}, pad ${o.toFixed(1)}.`}):h.push({id:"land",level:"pass",title:"Planning footprint fits the site",detail:`${s.toFixed(1)} ha inside ${e.siteHa.toFixed(1)} ha. Wind ${a.toFixed(1)}, solar ${i.toFixed(1)}, battery yard ${n.toFixed(1)}, pad ${o.toFixed(1)}.`}),e.batteryMw<=0?h.push({id:"duration-band",level:"pass",title:"No battery duration to check",detail:"Battery power is zero, so the duration field does not size a yard."}):e.durationH<dt||e.durationH>ut?h.push({id:"duration-band",level:"watch",title:"Duration is outside the 2–6 hour band",detail:`${e.durationH.toFixed(1)} h is outside the lithium-iron-phosphate band this sheet uses for utility shifting. One hour is the shortest step allowed. Eight hours is the longest.`}):h.push({id:"duration-band",level:"pass",title:"Duration sits in the 2–6 hour band",detail:`${e.durationH.toFixed(1)} h at ${e.batteryMw.toFixed(2)} MW is ${t.toFixed(1)} MWh of nameplate energy.`});const We=Math.max(rt,lt*e.interconnectionMw);return $<=1e-6?h.push({id:"coincidence",level:"pass",title:"Noon envelope can be absorbed",detail:`Coincidence ${l.toFixed(2)} MW minus midday load ${u.toFixed(2)} MW leaves ${w.toFixed(2)} MW. Battery charge plus firm export can take ${g.toFixed(2)} MW.`}):$<=We?h.push({id:"coincidence",level:"watch",title:"Noon envelope spills past charge and export",detail:`Surplus ${w.toFixed(2)} MW exceeds absorb capacity ${g.toFixed(2)} MW by ${$.toFixed(2)} MW. This envelope is stricter than a single design day.`}):h.push({id:"coincidence",level:"block",title:"Noon envelope spill is too large",detail:`Spill ${$.toFixed(2)} MW is above the ${We.toFixed(2)} MW block line for this interconnection. Raise battery power or firm export, or reduce nameplate.`}),z+1e-9>=st?h.push({id:"energy-cover",level:"pass",title:"Annual renewable share covers the load",detail:`Self-consumed energy is ${(z*100).toFixed(1)}% of annual load after the coincidence curtailment estimate.`}):z+1e-9>=ot?h.push({id:"energy-cover",level:"watch",title:"Annual renewable share is partial",detail:`Self-consumed energy is ${(z*100).toFixed(1)}% of annual load. The pass line on this sheet is 70%.`}):h.push({id:"energy-cover",level:"block",title:"Annual renewable share is short",detail:`Self-consumed energy is ${(z*100).toFixed(1)}% of annual load, under the 40% block line.`}),e.rte+1e-9<ct?h.push({id:"rte",level:"watch",title:"Round-trip efficiency is under the sheet floor",detail:`${(e.rte*100).toFixed(0)}% is below the 86% lithium-iron-phosphate floor used here. The dispatch still applies the typed value.`}):h.push({id:"rte",level:"pass",title:"Round-trip efficiency meets the sheet floor",detail:`${(e.rte*100).toFixed(0)}% is at or above 86%. Charge and discharge each use the square root of this value.`}),e.batteryMw<=0?h.push({id:"shift",level:"watch",title:"No storage for the evening shift",detail:`The sheet looks for usable energy of at least ${(ee*100).toFixed(0)}% of a ${J.toFixed(1)} hour peak-shift allowance (${E.toFixed(1)} MWh).`}):S+1e-6>=E*ee?h.push({id:"shift",level:"pass",title:"Usable energy covers the shift allowance",detail:`Usable energy ${S.toFixed(1)} MWh versus a ${E.toFixed(1)} MWh allowance at ${J.toFixed(1)} hours of peak.`}):h.push({id:"shift",level:"watch",title:"Usable energy is short of the shift allowance",detail:`Usable energy ${S.toFixed(1)} MWh is under ${(E*ee).toFixed(1)} MWh, which is 60% of the ${E.toFixed(1)} MWh allowance.`}),{batteryMwh:t,windHa:a,solarHa:i,batteryHa:n,poiHa:o,landHa:s,annualWindMwh:c,annualSolarMwh:M,annualLoadMwh:x,grossReMwh:y,coincidenceMw:l,middayLoadMw:u,surplusMw:w,absorbMw:g,spillMw:$,curtailmentFraction:W,deliveredMwh:k,selfConsumedMwh:v,exportedMwh:D,curtailedMwh:X,residualImportMwh:Q,usableMwh:S,shiftNeedMwh:E,annualShiftCeilingMwh:j,avoidedTonnes:Ft,residualTonnes:At,renewableShare:z,constraints:h,blocks:Re(h,"block"),watches:Re(h,"watch")}}const Vt=""+new URL("quarry-ridge-hero-B2tpCs3U.webp",import.meta.url).href,Xt=""+new URL("battery-substation-CLVXK04_.webp",import.meta.url).href;function C(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}const G=P[0];function Qt(){return G?me.map(e=>{const t=G.input[e.key].toFixed(e.digits);return`<label class="fq-field" for="${e.id}">
      <span class="fq-field-label">${C(e.label)}</span>
      <span class="fq-hint" id="${e.id}-hint">${C(e.hint)}</span>
      <input id="${e.id}" name="${e.key}" type="number" inputmode="decimal" autocomplete="off"
        min="${e.min}" max="${e.max}" step="${e.step}" value="${t}"
        aria-describedby="${e.id}-hint" />
      <span class="fq-field-error" id="${e.id}-error" hidden></span>
    </label>`}).join(""):""}function Te(e,t){return e.map(a=>{const i=a.id===t?" selected":"";return`<option value="${C(a.id)}"${i}>${C(a.label)}</option>`}).join("")}function jt(){return P.map(e=>{const t=e.id===(G==null?void 0:G.id)?"true":"false";return`<li>
      <button type="button" class="fq-roster-card" data-preset="${C(e.id)}" aria-pressed="${t}">
        <span class="fq-kicker">${C(e.feeder)}</span>
        <span class="fq-roster-name">${C(e.name)}</span>
        <span class="fq-roster-blurb">${C(e.blurb)}</span>
      </button>
    </li>`}).join("")}function Kt(){const e=G;return e?`
    <p class="fq-banner">Demo disclosure · Fabricated fixtures. Nothing on this page is billed.</p>
    <div class="fq-shell">
      <header class="fq-mast">
        <div class="fq-brand">
          <svg class="fq-mark" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true">
            <rect x="0.5" y="0.5" width="47" height="47" fill="#FBF9F4" stroke="#1A2420"></rect>
            <path d="M8 34 L24 10 L40 34 Z" fill="none" stroke="#1E4A38" stroke-width="1.6"></path>
            <rect x="10" y="34" width="28" height="5" fill="#7A3E2C"></rect>
            <path d="M24 6 V42 M6 24 H42" stroke="#1B4652" stroke-width="0.8"></path>
          </svg>
          <div class="fq-brand-copy">
            <p class="fq-kicker">Clean energy · Swiss planning grid</p>
            <p class="fq-brandname">Feldquarz Gridworks</p>
          </div>
        </div>
        <p class="fq-meta" id="sheet-id">Sheet ${C(e.feeder)}</p>
      </header>
      <main>
      <section class="fq-hero" aria-labelledby="sheet-title">
        <div class="fq-hero-copy">
          <p class="fq-kicker" id="sheet-kicker">Microgrid dispatch</p>
          <h1 id="sheet-title">Quarry Ridge</h1>
          <p class="fq-lede">
            Scrub one design day, test the yard against land and interconnection limits, then issue a demonstration slip.
            Ridge wind, fixed-tilt solar, and a lithium-iron-phosphate battery share the Quarry Ridge shape.
          </p>
        </div>
        <figure class="fq-plate fq-photo-plate">
          <img
            class="fq-hero-img"
            src="${Vt}"
            alt="Terraced alpine limestone quarry bench with fixed-tilt solar arrays beneath ridge wind turbines and an adjacent feeder substation"
            width="1088"
            height="607"
            fetchpriority="high"
          />
          <figcaption class="fq-photo-caption">Site survey · Wind ridge, terraced solar bench, and 16 kV feeder yard</figcaption>
        </figure>
      </section>
      <dl class="fq-proof" id="sheet-proof">
        <div>
          <dt>Wind</dt>
          <dd id="proof-wind">12 MW</dd>
        </div>
        <div>
          <dt>Solar</dt>
          <dd id="proof-solar">12.5 MWp</dd>
        </div>
        <div>
          <dt>Battery</dt>
          <dd id="proof-battery">8 MW · 4 h</dd>
        </div>
        <div>
          <dt>Sheet</dt>
          <dd id="proof-sheet">—</dd>
        </div>
      </dl>
      <nav class="fq-index" aria-label="On this sheet">
        <a href="#dispatch">Dispatch</a>
        <a href="#hour-ledger">Ledger</a>
        <a href="#sizer">Sizer</a>
        <a href="#annual">Annual</a>
        <a href="#slip">Slip</a>
        <a href="#fixtures">Fixtures</a>
      </nav>
      <p class="fq-status" id="preset-status" aria-live="polite"></p>

      <div class="fq-bento">
        <section class="fq-plate fq-span-8" id="dispatch" aria-labelledby="dispatch-title">
          <p class="fq-kicker">02</p>
          <div class="fq-plate-head">
            <h2 id="dispatch-title">Design-day dispatch</h2>
            <button type="button" class="fq-btn fq-btn-ghost" id="open-assumptions">Planning assumptions</button>
          </div>
          <p class="fq-note">
            Drag the curve, or move the hour with the keys. Surplus charges to the ceiling, then exports, then curtails.
            Deficit discharges to the reserve floor, then imports, then records unmet load.
          </p>
          <div class="fq-plot-frame">
            <div class="fq-plot-y" aria-hidden="true">
              <span class="fq-plot-max"><span id="axis-max">0</span><span class="fq-plot-unit">MW</span></span>
              <span id="axis-min">0</span>
            </div>
            <div id="plot-mount" class="fq-plot" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="23" aria-valuenow="18" aria-label="Design-day chart" aria-valuetext=""></div>
            <div class="fq-plot-x" aria-hidden="true">
              <span>00</span><span>06</span><span>12</span><span>18</span><span>23</span>
            </div>
          </div>
          <ul class="fq-legend">
            <li><span class="fq-swatch fq-swatch-wind"></span>Wind</li>
            <li><span class="fq-swatch fq-swatch-solar"></span>Solar</li>
            <li><span class="fq-swatch fq-swatch-load"></span>Load</li>
            <li><span class="fq-swatch fq-swatch-charge"></span>Charge</li>
            <li><span class="fq-swatch fq-swatch-discharge"></span>Discharge</li>
            <li><span class="fq-swatch fq-swatch-cursor"></span>Selected hour</li>
          </ul>
          <div class="fq-scrub">
            <div class="fq-scrub-label">
              <label for="hour-range">Design-day hour</label>
              <p id="hour-readout" class="fq-readout" aria-live="polite"></p>
            </div>
            <input id="hour-range" type="range" min="0" max="23" step="1" value="18" />
            <div class="fq-scrub-actions">
              <button type="button" class="fq-btn fq-btn-ghost" id="hour-prev">Previous hour</button>
              <button type="button" class="fq-btn fq-btn-ghost" id="hour-next">Next hour</button>
            </div>
          </div>
          <div id="day-totals"></div>
          <p class="fq-note" id="balance-note" role="status"></p>
        </section>

        <section class="fq-plate fq-span-4" id="hour-ledger" aria-labelledby="ledger-title">
          <p class="fq-kicker">03</p>
          <h2 id="ledger-title">Hour ledger</h2>
          <div id="ledger"></div>
          <ul id="hour-list" class="fq-hours" aria-label="Design-day hours"></ul>
        </section>

        <section class="fq-plate fq-span-7" id="sizer" aria-labelledby="sizer-title">
          <p class="fq-kicker">04</p>
          <h2 id="sizer-title">Site sizer</h2>
          <p class="fq-note">
            Edits scale the Quarry Ridge design-day shape. Annual energy uses the capacity factor and the specific yield,
            so the 24-hour sum will not match an average day.
          </p>
          <form id="sizer-form" novalidate>
            <div class="fq-fields">${Qt()}</div>
            <p class="fq-alert" id="sizer-bounds" hidden>
              One or more fields are outside the planning bounds. The curve is still showing the last valid sheet.
            </p>
          </form>
        </section>

        <section class="fq-plate fq-span-5" aria-labelledby="constraint-title">
          <p class="fq-kicker">05</p>
          <h2 id="constraint-title">Constraint tape</h2>
          <p id="constraint-summary" class="fq-summary" aria-live="polite"></p>
          <ul id="constraint-list" class="fq-constraints"></ul>
        </section>

        <section class="fq-plate fq-span-12" id="annual" aria-labelledby="annual-title">
          <p class="fq-kicker">06</p>
          <h2 id="annual-title">Annual balance and carbon offset</h2>
          <p class="fq-note">
            Two accounts, on purpose. Avoided tonnes use the marginal intensity on self-consumed and exported energy.
            Residual tonnes are the grid energy still needed. This is not a Swiss residual-mix inventory and not a certified offset.
          </p>
          <div class="fq-split">
            <div>
              <h3>Energy</h3>
              <div id="annual-metrics"></div>
            </div>
            <div>
              <h3>Offset assumption</h3>
              <div id="offset-metrics"></div>
              <figure class="fq-detail-plate">
                <img
                  class="fq-detail-img"
                  src="${Xt}"
                  alt="Containerized lithium-iron-phosphate battery enclosures with copper busbar switchgear and high-voltage gantry on crushed limestone gravel"
                  width="816"
                  height="609"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption class="fq-photo-caption">Storage yard · Containerized LFP enclosures, copper busbars, and feeder gantry</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section class="fq-plate fq-span-12" id="slip" aria-labelledby="slip-title">
          <p class="fq-kicker">07</p>
          <h2 id="slip-title">Interconnection dossier slip</h2>
          <p class="fq-note">
            Issue the same fields and the same demonstration reference code returns.
            Nothing is submitted and nothing is charged.
          </p>
          <form id="slip-form" novalidate>
            <div class="fq-fields">
              <label class="fq-field" for="slip-site">
                <span class="fq-field-label">Site name</span>
                <span class="fq-hint">Letters, numbers, spaces, hyphens. 2 to 48 characters.</span>
                <input id="slip-site" name="site" type="text" autocomplete="off" maxlength="48" placeholder="Quarry Ridge" value="${C(e.site)}" />
              </label>
              <label class="fq-field" for="slip-district">
                <span class="fq-field-label">Planning district</span>
                <span class="fq-hint">Invented sheet districts, not cantons and not control areas.</span>
                <select id="slip-district" name="district">${Te(ge,e.district)}</select>
              </label>
              <label class="fq-field" for="slip-feeder">
                <span class="fq-field-label">Feeder code</span>
                <span class="fq-hint">Example QR-4. One to four letters, a hyphen, one to four digits.</span>
                <input id="slip-feeder" name="feeder" type="text" autocomplete="off" maxlength="9" placeholder="QR-4" value="${C(e.feeder)}" />
              </label>
              <label class="fq-field" for="slip-voltage">
                <span class="fq-field-label">Voltage class</span>
                <span class="fq-hint">Sheet classes for the demonstration slip.</span>
                <select id="slip-voltage" name="voltage">${Te(ye,e.voltage)}</select>
              </label>
              <label class="fq-field" for="slip-export">
                <span class="fq-field-label">Requested export (MW)</span>
                <span class="fq-hint">0 to 40. This is the figure hashed into the code.</span>
                <input id="slip-export" name="exportMw" type="number" inputmode="decimal" autocomplete="off" min="0" max="40" step="0.1" value="${e.input.firmExportMw.toFixed(1)}" />
              </label>
              <label class="fq-field fq-field-span" for="slip-desk">
                <span class="fq-field-label">Applicant desk</span>
                <span class="fq-hint">Letters, numbers, spaces, hyphens. 2 to 48 characters.</span>
                <input id="slip-desk" name="desk" type="text" autocomplete="off" maxlength="48" placeholder="Feldquarz planning desk" value="${C(e.desk)}" />
              </label>
            </div>
            <p class="fq-note" id="slip-drift" hidden></p>
            <ul class="fq-alert" id="slip-errors" role="alert" hidden></ul>
            <div class="fq-actions">
              <button type="submit" class="fq-btn" id="issue-slip">Issue demonstration slip</button>
              <button type="button" class="fq-btn fq-btn-ghost" id="copy-export">Use firm export on the slip</button>
            </div>
          </form>
        </section>

        <section class="fq-plate fq-span-12" id="fixtures" aria-labelledby="roster-title">
          <p class="fq-kicker">08</p>
          <h2 id="roster-title">Synthetic fixtures</h2>
          <p class="fq-note">Three invented plants. Loading one replaces the sizer and the slip fields. None of them is a metered customer.</p>
          <ul class="fq-roster">${jt()}</ul>
        </section>
      </div>
      </main>

      <footer class="fq-foot">
        <p>
          Feldquarz Gridworks is a fabricated demo brand in the clean-energy catalog.
          The downloadable source package includes the license and the planning method.
          This page does not sell electricity and does not collect payment.
        </p>
      
<div class="demo-disclosure-note">Fabricated demonstration. Feldquarz Gridworks is not a utility, a grid operator, or an engineering firm.
      Figures on this sheet are synthetic planning fixtures. No payment is collected.</div>
</footer>
    </div>

    <dialog id="method-dialog" class="fq-dialog" closedby="closerequest" aria-labelledby="method-title">
      <p class="fq-dialog-banner">Method note for a fabricated planning sheet. Not an operating procedure and not a grid code.</p>
      <div class="fq-dialog-body">
        <h2 id="method-title" class="fq-dialog-title" tabindex="-1">Planning assumptions</h2>
        <p>
          The curve is one late-spring weekday shape from the Quarry Ridge fixture, scaled to whatever nameplate
          is on the sizer. Annual wind energy is nameplate times capacity factor times 8760. Annual solar energy
          is nameplate times specific yield. Those two accounts are deliberately different.
        </p>
        <p>
          Charge efficiency and discharge efficiency are each the square root of round-trip efficiency.
          The battery starts at 48% and may move between 12% and 92%. Land, coincidence, and carbon figures
          are allowances for this sheet, not a survey, a protection study, or an inventory.
        </p>
        <dl id="assumption-list" class="fq-assumptions"></dl>
        <div class="fq-actions">
          <button type="button" class="fq-btn" data-close>Close</button>
        </div>
      </div>
    </dialog>

    <dialog id="slip-dialog" class="fq-dialog" closedby="closerequest" aria-labelledby="slip-dialog-title">
      <p class="fq-dialog-banner" id="slip-banner"></p>
      <div class="fq-dialog-body">
        <h2 id="slip-dialog-title" class="fq-dialog-title" tabindex="-1">Demonstration interconnection slip</h2>
        <label class="fq-field" for="slip-code">
          <span class="fq-field-label">Demonstration code</span>
          <input id="slip-code" type="text" readonly />
        </label>
        <p class="fq-note">Normalized payload</p>
        <p id="slip-payload" class="fq-payload"></p>
        <dl id="slip-facts" class="fq-facts"></dl>
        <p id="slip-copy-status" class="fq-note" role="status"></p>
        <div class="fq-actions">
          <button type="button" class="fq-btn" id="slip-copy">Copy code</button>
          <button type="button" class="fq-btn fq-btn-ghost" data-close>Close</button>
        </div>
      </div>
    </dialog>
  `:""}const ht=document.querySelector("#app");if(!ht)throw new Error("Feldquarz mount node #app is missing.");ht.innerHTML=Kt();function r(e){const t=document.querySelector(e);if(!(t instanceof Element))throw new Error(`Feldquarz is missing ${e}.`);return t}const ne=r("#hour-range"),Zt=r("#hour-readout"),pt=r("#hour-prev"),ft=r("#hour-next"),T=r("#plot-mount"),Jt=r("#axis-max"),ea=r("#axis-min"),ta=r("#day-totals"),aa=r("#balance-note"),na=r("#ledger"),L=r("#hour-list"),ia=r("#preset-status"),sa=r("#sheet-id"),xe=r("#sizer-form"),ie=r("#sizer-bounds"),oa=r("#constraint-summary"),He=r("#constraint-list"),ra=r("#annual-metrics"),la=r("#offset-metrics"),mt=r("#slip-form"),$e=r("#slip-site"),qe=r("#slip-district"),oe=r("#slip-feeder"),ke=r("#slip-voltage"),Y=r("#slip-export"),Fe=r("#slip-desk"),se=r("#slip-errors"),K=r("#slip-drift"),ca=r("#copy-export"),te=r("#method-dialog"),Ae=r("#slip-dialog"),da=r("#slip-banner"),ae=r("#slip-code"),ua=r("#slip-payload"),ha=r("#slip-facts"),pa=r("#slip-copy"),pe=r("#slip-copy-status"),fa=r("#assumption-list"),ma=r("#open-assumptions"),fe={site:$e,district:qe,feeder:oe,voltage:ke,exportMw:Y,desk:Fe};da.textContent=It;ie.setAttribute("role","status");let b=ba(),A=18,H=Me(b),p=ve(b);function ba(){const e=P[0];if(!e)throw new Error("Feldquarz presets are missing.");return{...e.input}}function wa(e){return Number.isFinite(e)?Math.min(23,Math.max(0,Math.round(e))):0}function bt(e){return r(`#${e}-error`)}function Ma(){const e={...b};let t=!0;for(const a of me){const i=r(`#${a.id}`),n=bt(a.id),o=i.value.trim(),s=Number(o),c=o!==""&&Number.isFinite(s)&&s>=a.min&&s<=a.max;i.setAttribute("aria-invalid",c?"false":"true"),c?(n.hidden=!0,n.textContent="",i.setAttribute("aria-describedby",`${a.id}-hint`),e[a.key]=s):(t=!1,n.hidden=!1,n.textContent=`${a.label} must be between ${a.min} and ${a.max}.`,i.setAttribute("aria-describedby",`${a.id}-hint ${a.id}-error`))}return t?e:null}function ga(e){for(const t of me){const a=r(`#${t.id}`),i=bt(t.id);a.value=e[t.key].toFixed(t.digits),a.setAttribute("aria-invalid","false"),a.setAttribute("aria-describedby",`${t.id}-hint`),i.hidden=!0,i.textContent=""}}function ya(){return{site:$e.value,district:qe.value,feeder:oe.value,voltage:ke.value,exportMw:Number(Y.value),desk:Fe.value}}function va(e){$e.value=e.site,qe.value=e.district,oe.value=e.feeder,ke.value=e.voltage,Y.value=e.input.firmExportMw.toFixed(1),Fe.value=e.desk,wt()}function wt(){for(const e of Object.values(fe))e.setAttribute("aria-invalid","false"),e.removeAttribute("aria-errormessage");se.replaceChildren(),se.hidden=!0}function V(e,t){const a=document.createElement("dl");a.className=e.id==="slip-facts"||e.id==="assumption-list"?"fq-facts":"fq-metrics",e.id==="assumption-list"&&(a.className="fq-assumptions");for(const i of t){const n=document.createElement("div"),o=document.createElement("dt");o.textContent=i.label;const s=document.createElement("dd");s.textContent=i.value,n.append(o,s),a.append(n)}e.replaceChildren(a)}function Ne(e){return e.chargeMw>.005?`charging ${d(e.chargeMw)} MW`:e.dischargeMw>.005?`discharging ${d(e.dischargeMw)} MW`:"battery idle"}function xa(e){return{wind:e.hours.map(t=>t.windMw),solar:e.hours.map(t=>t.solarMw),load:e.hours.map(t=>t.loadMw),charge:e.hours.map(t=>t.chargeMw),discharge:e.hours.map(t=>t.dischargeMw)}}function $a(){const e=xa(H),t=Rt(e);T.innerHTML=Tt(e,t),Jt.textContent=d(t.yMax,1),ea.textContent=d(t.yMin,1)}function qa(e){const t=T.querySelector("svg");if(!(t instanceof SVGSVGElement))return;const a=Number(t.dataset.ymax),i=Number(t.dataset.ymin);if(!Number.isFinite(a)||!Number.isFinite(i)||a===i)return;const n=N(e.hour),o=R(e.loadMw,{yMax:a,yMin:i}),s=t.querySelector("#cursor-line");if(s instanceof SVGLineElement){const M=n.toFixed(2);s.setAttribute("x1",M),s.setAttribute("x2",M)}const c=t.querySelector("#cursor-dot");c instanceof SVGCircleElement&&(c.setAttribute("cx",n.toFixed(2)),c.setAttribute("cy",o.toFixed(2)))}function ka(){L.replaceChildren();for(const e of H.hours){const t=document.createElement("li"),a=document.createElement("button");a.type="button",a.className="fq-hour",a.dataset.hour=String(e.hour);const i=document.createElement("span");i.className="fq-hour-mark",i.dataset.mark="true";const n=document.createElement("span");n.className="fq-hour-label",n.textContent=ue(e.hour);const o=document.createElement("span");o.className="fq-hour-meta",o.textContent=`Load ${d(e.loadMw)} · Wind ${d(e.windMw)} · Solar ${d(e.solarMw)}`,a.append(i,n,o),t.append(a),L.append(t)}}function Mt(e){const t=St(H,A);ne.value=String(A),ne.setAttribute("aria-valuetext",`${ue(A)}, load ${d(t.loadMw)} megawatts, ${Ne(t)}`);const a=`${ue(A)}. Load ${d(t.loadMw)} MW, wind ${d(t.windMw)} MW, solar ${d(t.solarMw)} MW, ${Ne(t)}.`;Zt.textContent=a,T.setAttribute("aria-valuenow",String(A)),T.setAttribute("aria-valuetext",a),pt.disabled=A<=0,ft.disabled=A>=23,V(na,[{label:"Load",value:`${d(t.loadMw)} MW`},{label:"Wind",value:`${d(t.windMw)} MW`},{label:"Solar",value:`${d(t.solarMw)} MW`},{label:"Charge",value:`${d(t.chargeMw)} MW`},{label:"Discharge",value:`${d(t.dischargeMw)} MW`},{label:"Import",value:`${d(t.importMw)} MW`},{label:"Export",value:`${d(t.exportMw)} MW`},{label:"Curtailment",value:`${d(t.curtailMw)} MW`},{label:"Unmet load",value:`${d(t.unmetMw)} MW`},{label:"Charge at hour end",value:b.batteryMw<=0?"No battery":q(t.socFraction)}]),qa(t),L.querySelectorAll("button").forEach(n=>{const o=Number(n.dataset.hour)===A;n.tabIndex=o?0:-1,n.setAttribute("aria-current",o?"true":"false");const s=n.querySelector("[data-mark]");if(s&&(s.textContent=o?"Now":""),!o)return;e&&n.focus();const c=n.getBoundingClientRect().top-L.getBoundingClientRect().top;c<0?L.scrollTop+=c:c+n.offsetHeight>L.clientHeight&&(L.scrollTop+=c+n.offsetHeight-L.clientHeight)})}function Fa(){const e=H.totals;V(ta,[{label:"Day load",value:`${d(e.loadMwh,1)} MWh`},{label:"Day wind",value:`${d(e.windMwh,1)} MWh`},{label:"Day solar",value:`${d(e.solarMwh,1)} MWh`},{label:"Day import",value:`${d(e.importMwh,1)} MWh`},{label:"Day export",value:`${d(e.exportMwh,1)} MWh`},{label:"Day curtailment",value:`${d(e.curtailMwh,1)} MWh`},{label:"Day unmet",value:`${d(e.unmetMwh,1)} MWh`},{label:"End state of charge",value:b.batteryMw<=0?"No battery":q(H.endSocFraction)}]),aa.textContent=H.maxAbsGapMw<1e-4?"Hourly identity: wind + solar + import + discharge + unmet load = load + charge + export + curtailment.":`Balance fault of ${H.maxAbsGapMw.toFixed(4)} MW. Treat this sheet as broken.`}function Aa(){V(ra,[{label:"Annual wind",value:`${F(p.annualWindMwh)} MWh`},{label:"Annual solar",value:`${F(p.annualSolarMwh)} MWh`},{label:"Annual load",value:`${F(p.annualLoadMwh)} MWh`},{label:"Delivered renewable",value:`${F(p.deliveredMwh)} MWh`},{label:"Self-consumed",value:`${F(p.selfConsumedMwh)} MWh`},{label:"Exported",value:`${F(p.exportedMwh)} MWh`},{label:"Curtailed",value:`${F(p.curtailedMwh)} MWh`},{label:"Residual import",value:`${F(p.residualImportMwh)} MWh`},{label:"Renewable share",value:q(p.renewableShare)},{label:"Planning footprint",value:`${d(p.landHa,1)} ha`}]),V(la,[{label:"Avoided",value:`${F(p.avoidedTonnes)} t`},{label:"Residual",value:`${F(p.residualTonnes)} t`},{label:"Marginal intensity",value:`${F(b.intensityGPerKwh)} g/kWh`},{label:"Usable battery energy",value:`${d(p.usableMwh,1)} MWh`},{label:"Shift allowance",value:`${d(p.shiftNeedMwh,1)} MWh`},{label:"Cycle ceiling",value:`${F(p.annualShiftCeilingMwh)} MWh/year`}])}function Ca(){const e=p.blocks===1?"block":"blocks",t=p.watches===1?"watch":"watches";oa.textContent=`${p.blocks} ${e}, ${p.watches} ${t}. The slip can still be issued. It does not approve the sheet.`,He.replaceChildren();for(const a of p.constraints){const i=document.createElement("li");i.className=`fq-constraint fq-constraint-${a.level}`;const n=document.createElement("p");n.className="fq-level",n.textContent=a.level==="pass"?"Pass":a.level==="watch"?"Watch":"Block";const o=document.createElement("p");o.className="fq-constraint-title",o.textContent=a.title;const s=document.createElement("p");s.className="fq-constraint-detail",s.textContent=a.detail,i.append(n,o,s),He.append(i)}}function Z(e){const t=d(e,1);return t.endsWith(".0")?t.slice(0,-2):t}function Ea(){r("#proof-wind").textContent=`${Z(b.windMw)} MW`,r("#proof-solar").textContent=`${Z(b.solarMwp)} MWp`;const e=Z(b.durationH);r("#proof-battery").textContent=`${Z(b.batteryMw)} MW · ${e} h`;const t=p.blocks>0?"Block":p.watches>0?"Watch":"Pass",a=r("#proof-sheet");a.textContent=t,a.dataset.level=t.toLowerCase()}function gt(){const e=Ie(b),t=P.find(n=>n.id===e);document.querySelectorAll("[data-preset]").forEach(n=>{n.setAttribute("aria-pressed",n.dataset.preset===e?"true":"false")});const a=r("#sheet-title");a.textContent=t?t.name:"Custom nameplate",ia.textContent=t?`Loaded ${t.name}. The curve uses the Quarry Ridge shape scaled to this nameplate.`:"Custom nameplate. The curve still uses the Quarry Ridge shape, scaled to the fields above.";const i=oe.value.trim().toUpperCase();sa.textContent=/^[A-Z]{1,4}-\d{1,4}$/.test(i)?`Sheet ${i}`:"Sheet draft"}function re(){const e=Number(Y.value);if(!Number.isFinite(e)){K.hidden=!0;return}Math.abs(e-b.firmExportMw)>.049?(K.hidden=!1,K.textContent=`Requested export is ${d(e)} MW. The sizer firm export is ${d(b.firmExportMw)} MW. The slip uses the requested figure.`):K.hidden=!0}function Ce(){$a(),ka(),Fa(),Aa(),Ca(),Ea(),gt(),re(),Mt(!1)}function yt(){const e=Ma();if(!e){ie.hidden=!1;return}if(ie.hidden=!0,De(b,e)){re();return}b=e,H=Me(b),p=ve(b),Ce()}function Wa(e){b={...e.input},ga(b),va(e),ie.hidden=!0,H=Me(b),p=ve(b),Ce()}function _(e,t){A=wa(e),Mt(t)}function Sa(e){if(wt(),e.length===0)return;se.hidden=!1;for(const a of e){const i=fe[a.field];i.setAttribute("aria-invalid","true");const n=document.createElement("li");n.id=`slip-error-${a.field}`,n.textContent=a.message,se.append(n),i.setAttribute("aria-errormessage",n.id)}const t=e[0];t&&fe[t.field].focus()}function La(e){const t=Ie(b),a=P.find(i=>i.id===t);ae.value=e.code,ua.textContent=e.payload,pe.textContent="",V(ha,[{label:"Site",value:e.site},{label:"District",value:`${e.districtLabel} (${e.district})`},{label:"Feeder",value:e.feeder},{label:"Voltage",value:e.voltageLabel},{label:"Requested export",value:`${d(e.exportMw)} MW`},{label:"Applicant desk",value:e.desk},{label:"Nameplate",value:a?a.name:"Custom"},{label:"Checks at issue",value:`${p.blocks} blocks, ${p.watches} watches`}])}function Ra(){const e=ya(),t=ze(e);if(Sa(t),t.length>0)return;const a=Gt(e);a&&(La(a),$t(Ae,"#slip-dialog-title"))}function Ta(){V(fa,[{label:"State of charge",value:`${q(be,0)} floor, ${q(we,0)} ceiling, ${q(Pe,0)} at the first hour`},{label:"Usable window",value:q(nt,0)},{label:"Load factor",value:`${Ge.toFixed(2)} across ${he} hours`},{label:"Wind land",value:`${Ye.toFixed(2)} ha per MW`},{label:"Solar land",value:`${Ve.toFixed(2)} ha per MWp`},{label:"Battery yard",value:`${Xe.toFixed(3)} ha per MWh plus ${Qe.toFixed(2)} ha`},{label:"Interconnection pad",value:`${je.toFixed(2)} ha at ${Ze} MW and above, otherwise ${Ke.toFixed(2)} ha`},{label:"Noon coincidence",value:`${q(Je,0)} of wind nameplate plus ${q(et,0)} of solar nameplate`},{label:"Midday load",value:`${q(tt,0)} of peak`},{label:"Export window",value:`${at} hours`},{label:"Cycle ceiling",value:`${it} equivalent full cycles`},{label:"Shift allowance",value:`${J.toFixed(1)} hours of peak, pass at ${q(ee,0)}`},{label:"Duration band",value:`${dt} to ${ut} hours`},{label:"Efficiency floor",value:q(ct,0)},{label:"Share lines",value:`Pass at ${q(st,0)}, block under ${q(ot,0)}`},{label:"Spill block",value:`Greater than ${rt} MW or ${q(lt,0)} of the interconnection`},{label:"Chart frame",value:`${m.vbW} by ${m.vbH}`},{label:"Districts",value:ge.map(e=>`${e.id} ${e.label}`).join(", ")},{label:"Voltage classes",value:ye.map(e=>e.label).join(", ")}])}const vt=new WeakMap;function xt(e,t){t instanceof HTMLElement&&vt.set(e,t)}function $t(e,t){var i;e.open||e.showModal(),(i=e.querySelector(t))==null||i.focus({preventScroll:!0});const a=()=>{e.scrollTop=0};a(),requestAnimationFrame(()=>{a(),requestAnimationFrame(a)})}function qt(e){Dt(e),e.addEventListener("close",()=>{const t=vt.get(e);t&&document.contains(t)&&t.focus()}),e.querySelectorAll("[data-close]").forEach(t=>{t.addEventListener("click",()=>{window.setTimeout(()=>{e.isConnected&&e.open&&e.close()},0)})})}qt(te);qt(Ae);Ta();Ce();ne.addEventListener("input",()=>{_(Number(ne.value),!1)});pt.addEventListener("click",()=>{_(A-1,!1)});ft.addEventListener("click",()=>{_(A+1,!1)});L.addEventListener("click",e=>{const t=e.target instanceof Element?e.target.closest("button"):null;t instanceof HTMLButtonElement&&_(Number(t.dataset.hour),!1)});L.addEventListener("keydown",e=>{const t=e.target instanceof HTMLButtonElement?e.target:null;if(!t)return;const a=Ue(Number(t.dataset.hour),e.key);a!==null&&(e.preventDefault(),_(a,!0))});function kt(e){const t=T.querySelector("svg");t instanceof SVGSVGElement&&_(Lt(t,e.clientX),!1)}T.addEventListener("pointerdown",e=>{e.button===0&&(T.setPointerCapture(e.pointerId),kt(e))});T.addEventListener("pointermove",e=>{T.hasPointerCapture(e.pointerId)&&kt(e)});T.addEventListener("keydown",e=>{const t=Ue(A,e.key);t!==null&&(e.preventDefault(),_(t,!1))});xe.addEventListener("submit",e=>{e.preventDefault(),yt()});xe.addEventListener("input",()=>{yt()});xe.addEventListener("wheel",e=>{const t=e.target;t instanceof HTMLInputElement&&t.type==="number"&&document.activeElement===t&&t.blur()},{passive:!0});document.querySelectorAll("[data-preset]").forEach(e=>{e.addEventListener("click",()=>{const t=P.find(a=>a.id===e.dataset.preset);t&&Wa(t)})});mt.addEventListener("submit",e=>{e.preventDefault(),xt(Ae,e.submitter),Ra()});mt.addEventListener("input",()=>{gt(),re()});ca.addEventListener("click",()=>{Y.value=b.firmExportMw.toFixed(1),Y.setAttribute("aria-invalid","false"),re()});ma.addEventListener("click",e=>{te.open||(xt(te,e.currentTarget),$t(te,"#method-title"))});function Ee(){const e=document.querySelectorAll(".fq-index a"),t=["dispatch","hour-ledger","sizer","annual","slip","fixtures"].map(s=>document.getElementById(s)).filter(s=>s instanceof HTMLElement);if(t.length===0)return;const a=120;let i=null,n=Number.POSITIVE_INFINITY;for(const s of t){const c=s.getBoundingClientRect();if(c.bottom<64)continue;const M=Math.abs(c.top-a);M<n&&(n=M,i=s)}const o=i??t[t.length-1];if(o)for(const s of e)s.getAttribute("href")===`#${o.id}`?s.setAttribute("aria-current","location"):s.removeAttribute("aria-current")}window.addEventListener("scroll",Ee,{passive:!0});window.addEventListener("resize",Ee);Ee();pa.addEventListener("click",()=>{const e=ae.value;e&&navigator.clipboard.writeText(e).then(()=>{pe.textContent="Code copied. It is a demonstration hash, not a filing number."},()=>{ae.focus(),ae.select(),pe.textContent="Clipboard access is unavailable. The code is selected so you can copy it manually."})});
