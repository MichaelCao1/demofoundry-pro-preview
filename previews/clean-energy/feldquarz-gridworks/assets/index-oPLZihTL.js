(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function a(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(n){if(n.ep)return;n.ep=!0;const o=a(n);fetch(n.href,o)}})();const me=[{key:"peakMw",id:"f-peak",label:"Peak load (MW)",hint:"2 to 40 MW.",min:2,max:40,step:.1,digits:1},{key:"windMw",id:"f-wind",label:"Wind nameplate (MW)",hint:"0 to 40 MW.",min:0,max:40,step:.1,digits:1},{key:"windCf",id:"f-windcf",label:"Annual wind capacity factor",hint:"0.18 to 0.45 (annual balance).",min:.18,max:.45,step:.01,digits:2},{key:"solarMwp",id:"f-solar",label:"Solar nameplate (MWp)",hint:"0 to 40 MWp.",min:0,max:40,step:.1,digits:1},{key:"solarYield",id:"f-yield",label:"Specific yield (kWh/kWp·year)",hint:"900 to 1450 (annual balance).",min:900,max:1450,step:10,digits:0},{key:"batteryMw",id:"f-battery",label:"Battery power (MW)",hint:"0 to 30 MW.",min:0,max:30,step:.1,digits:1},{key:"durationH",id:"f-duration",label:"Battery duration (h)",hint:"1 to 8 h (2–6 h target band).",min:1,max:8,step:.5,digits:1},{key:"rte",id:"f-rte",label:"Round-trip efficiency",hint:"0.82 to 0.94.",min:.82,max:.94,step:.01,digits:2},{key:"firmExportMw",id:"f-export",label:"Firm export (MW)",hint:"0 to 30 MW.",min:0,max:30,step:.1,digits:1},{key:"interconnectionMw",id:"f-poi",label:"Interconnection rating (MW)",hint:"1 to 40 MW import/export cap.",min:1,max:40,step:.1,digits:1},{key:"siteHa",id:"f-site",label:"Site area (ha)",hint:"4 to 120 ha.",min:4,max:120,step:.5,digits:1},{key:"intensityGPerKwh",id:"f-intensity",label:"Marginal intensity (gCO₂/kWh)",hint:"80 to 520 gCO₂/kWh.",min:80,max:520,step:10,digits:0}];function d(e,t=2){return(Object.is(e,-0)?0:e).toFixed(t)}function ue(e){return`${String(e).padStart(2,"0")}:00`}function F(e,t=0){return new Intl.NumberFormat("en-US",{minimumFractionDigits:t,maximumFractionDigits:t}).format(Object.is(e,-0)?0:e)}function q(e,t=1){return`${(e*100).toFixed(t)}%`}function Ct(e,t,a=1e-6){return Math.abs(e-t)<=a}const T=[{id:"quarry-ridge",name:"Quarry Ridge",feeder:"QR-4",district:"QF",voltage:"16",site:"Quarry Ridge",desk:"Feldquarz planning desk",blurb:"12 MW wind, 12.5 MWp solar, 8 MW / 4 h LFP, 14 MW interconnection.",input:{peakMw:13,windMw:12,windCf:.31,solarMwp:12.5,solarYield:1180,batteryMw:8,durationH:4,rte:.88,firmExportMw:6,interconnectionMw:14,siteHa:48,intensityGPerKwh:310}},{id:"alder-reach",name:"Alder Reach campus",feeder:"AR-2",district:"AR",voltage:"16",site:"Alder Reach Campus",desk:"Feldquarz planning desk",blurb:"2.2 MW wind, 4.4 MWp solar, 1.5 MW / 4 h LFP, 3.6 MW interconnection.",input:{peakMw:2.8,windMw:2.2,windCf:.3,solarMwp:4.4,solarYield:1120,batteryMw:1.5,durationH:4,rte:.88,firmExportMw:1.2,interconnectionMw:3.6,siteHa:14,intensityGPerKwh:310}},{id:"limen-bench",name:"Limen Bench waterworks",feeder:"LB-6",district:"LB",voltage:"50",site:"Limen Bench Waterworks",desk:"Feldquarz planning desk",blurb:"6 MW wind, 5.5 MWp solar, 4 MW / 4 h LFP, 50 kV / 8 MW interconnection.",input:{peakMw:6.5,windMw:6,windCf:.33,solarMwp:5.5,solarYield:1240,batteryMw:4,durationH:4,rte:.9,firmExportMw:3,interconnectionMw:8,siteHa:28,intensityGPerKwh:310}}],Et=["peakMw","windMw","windCf","solarMwp","solarYield","batteryMw","durationH","rte","firmExportMw","interconnectionMw","siteHa","intensityGPerKwh"];function De(e,t){return Et.every(a=>Ct(e[a],t[a],1e-6))}function Ie(e){var t;return((t=T.find(a=>De(a.input,e)))==null?void 0:t.id)??null}function le(e,t){if(t.length!==24||t.some(a=>!Number.isFinite(a)||a<0))throw new Error(`Design-day series ${e} must be 24 finite, non-negative hours.`);return t}const U={windRefMw:12,solarRefMwp:12.5,peakRefMw:13,loadMw:le("load",[6.4,5.8,5.4,5.2,5.3,6,7.6,9.4,10.6,11,10.7,10.2,9.7,9.5,9.8,10.6,11.8,12.6,13,12.2,10.8,9.2,8,7]),windMw:le("wind",[7.4,8,8.6,8.8,8,6.6,5.2,4.2,3.6,3.2,2.8,2.4,2.2,2.6,3.2,4,4.8,5.4,6,6.4,6.8,7,7.1,7.2]),solarMw:le("solar",[0,0,0,0,0,.2,1.4,3.6,6.2,8.8,10.4,11.2,11,10.2,8.6,6.4,3.8,1.6,.3,0,0,0,0,0])};function ce(e,t){const a=e[t];if(a===void 0)throw new Error(`Design-day hour ${t} is missing.`);return a}const be=.12,Me=.92,Te=.48,I=24;function At(e){const t=e.windMw+e.solarMw+e.importMw+e.dischargeMw+e.unmetMw,a=e.loadMw+e.chargeMw+e.exportMw+e.curtailMw;return t-a}function we(e){const t=Math.max(0,e.batteryMw)*Math.max(0,e.durationH),a=Math.min(.999,Math.max(.5,e.rte)),i=Math.sqrt(a),n=be*t,o=Me*t;let s=t===0?0:Te*t;const c={loadMwh:0,windMwh:0,solarMwh:0,chargeMwh:0,dischargeMwh:0,importMwh:0,exportMwh:0,curtailMwh:0,unmetMwh:0},w=[];let y=0;for(let l=0;l<I;l+=1){const u=ce(U.loadMw,l)*(e.peakMw/U.peakRefMw),b=Math.min(e.windMw,ce(U.windMw,l)*(e.windMw/U.windRefMw)),v=Math.min(e.solarMwp,ce(U.solarMw,l)*(e.solarMwp/U.solarRefMwp)),A=b+v-u;let k=0,x=0,O=0,B=0,D=0,X=0;if(A>=0){const S=t===0?0:Math.max(0,(o-s)/i);k=Math.min(A,Math.max(0,e.batteryMw),S);const E=A-k;B=Math.min(E,Math.max(0,e.firmExportMw)),D=Math.max(0,E-B),s+=k*i}else{const S=-A,E=t===0?0:Math.max(0,(s-n)*i);x=Math.min(S,Math.max(0,e.batteryMw),E);const K=S-x;O=Math.min(K,Math.max(0,e.interconnectionMw)),X=Math.max(0,K-O),s-=x/i}t===0?s=0:s=Math.min(o,Math.max(n,s));const j={hour:l,loadMw:u,windMw:b,solarMw:v,chargeMw:k,dischargeMw:x,importMw:O,exportMw:B,curtailMw:D,unmetMw:X,socMwh:s,socFraction:t===0?0:s/t};w.push(j),c.loadMwh+=u,c.windMwh+=b,c.solarMwh+=v,c.chargeMwh+=k,c.dischargeMwh+=x,c.importMwh+=O,c.exportMwh+=B,c.curtailMwh+=D,c.unmetMwh+=X,y=Math.max(y,Math.abs(At(j)))}const g=w[I-1];return{hours:w,totals:c,endSocMwh:(g==null?void 0:g.socMwh)??0,endSocFraction:(g==null?void 0:g.socFraction)??0,batteryMwh:t,maxAbsGapMw:y}}function St(e,t){const a=e.hours[t];if(!a)throw new Error(`Hour ${t} is outside the design day.`);return a}const M={vbW:600,vbH:280,padX:16,padY:16};function P(e){const t=M.vbW-M.padX*2,a=Math.min(I-1,Math.max(0,e));return M.padX+a/(I-1)*t}function H(e,t){const a=M.vbH-M.padY*2,i=t.yMax-t.yMin;return M.padY+(t.yMax-e)/i*a}function Lt(e,t){const a=e.getBoundingClientRect();if(a.width<=0)return 0;const n=(t-a.left)/a.width*M.vbW,o=M.vbW-M.padX*2,s=(n-M.padX)/o;return Math.min(I-1,Math.max(0,Math.round(s*(I-1))))}function f(e){return e.toFixed(2)}function Ht(e){let t=1,a=.5;for(let i=0;i<e.load.length;i+=1){const n=e.wind[i]??0,o=e.solar[i]??0,s=e.load[i]??0,c=e.charge[i]??0,w=e.discharge[i]??0;t=Math.max(t,n+o,s,c),a=Math.max(a,w)}return{yMax:t*1.12,yMin:-a*1.28}}function Rt(e,t){const a=H(0,t),i=Nt(e.wind,t),n=e.wind.map((v,$)=>v+(e.solar[$]??0)),o=Pt(e.wind,n,t),s=_e(e.load,t),w=(M.vbW-M.padX*2)/(I-1)*.34,y=e.charge.map((v,$)=>{const A=e.discharge[$]??0,k=P($)-w/2;if(v>.02){const x=H(v,t);return`<rect x="${f(k)}" y="${f(x)}" width="${f(w)}" height="${f(Math.max(0,a-x))}" fill="#245C3A"></rect>`}if(A>.02){const x=H(-A,t);return`<rect x="${f(k)}" y="${f(a)}" width="${f(w)}" height="${f(Math.max(0,x-a))}" fill="#7A4E10"></rect>`}return""}).join(""),g=P(0),l=M.vbW,u=M.vbH,b=`<g fill="none" stroke="#1A2420" stroke-width="1.25" aria-hidden="true">
      <path d="M6 18 H18 M6 18 V6"></path>
      <path d="M${l-6} 18 H${l-18} M${l-6} 18 V6"></path>
      <path d="M6 ${u-18} H18 M6 ${u-18} V${u-6}"></path>
      <path d="M${l-6} ${u-18} H${l-18} M${l-6} ${u-18} V${u-6}"></path>
    </g>`;return`<svg viewBox="0 0 ${M.vbW} ${M.vbH}" aria-hidden="true" focusable="false" data-ymax="${t.yMax}" data-ymin="${t.yMin}">
    ${b}
    <path d="${i}" fill="#1B4652" fill-opacity="0.34"></path>
    <path d="${o}" fill="#7A3E2C" fill-opacity="0.32"></path>
    ${y}
    <line x1="${M.padX}" y1="${f(a)}" x2="${M.vbW-M.padX}" y2="${f(a)}" stroke="#1A2420" stroke-opacity="0.35" stroke-width="1" vector-effect="non-scaling-stroke"></line>
    <path d="${s}" fill="none" stroke="#1A2420" stroke-width="2.25" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"></path>
    <line id="cursor-line" x1="${f(g)}" y1="${M.padY}" x2="${f(g)}" y2="${M.vbH-M.padY}" stroke="#1E4A38" stroke-width="1.5" vector-effect="non-scaling-stroke"></line>
    <circle id="cursor-dot" cx="${f(g)}" cy="${f(H(e.load[0]??0,t))}" r="4.5" fill="#F3F0E7" stroke="#1E4A38" stroke-width="2" vector-effect="non-scaling-stroke"></circle>
  </svg>`}function _e(e,t){return e.map((a,i)=>`${i===0?"M":"L"}${f(P(i))} ${f(H(a,t))}`).join(" ")}function Nt(e,t){const a=e.length-1;return`${_e(e,t)} L${f(P(a))} ${f(H(0,t))} L${f(P(0))} ${f(H(0,t))} Z`}function Pt(e,t,a){const i=t.map((o,s)=>`${s===0?"M":"L"}${f(P(s))} ${f(H(o,a))}`).join(" "),n=[];for(let o=e.length-1;o>=0;o-=1){const s=e[o]??0;n.push(`L${f(P(o))} ${f(H(s,a))}`)}return`${i} ${n.join(" ")} Z`}function Dt(e,t){let a=!1;const i=l=>{const u=e.getBoundingClientRect();return l.clientX<u.left||l.clientX>u.right||l.clientY<u.top||l.clientY>u.bottom};let n=!1,o=!1;const s=l=>{const u=e;if(!(u instanceof HTMLElement))return!1;const b=l.target;if(b instanceof Node&&u.contains(b)&&b!==u)return!1;const v=u.getBoundingClientRect(),$=l.clientX<v.left||l.clientX>v.right||l.clientY<v.top||l.clientY>v.bottom;return b===u?$:$||b===e||b instanceof Node&&e.contains(b)&&!u.contains(b)},c=()=>{window.setTimeout(()=>{e.isConnected&&e.open&&e.close()},0)},w=l=>{a=i(l),n=!0,o=s(l)},y=l=>{a&&i(l)&&c()},g=l=>{if(l.detail===0){n=!1,o=!1;return}const u=s(l),b=n,v=n&&!o;n=!1,o=!1,!v&&(!u||b||c())};return(!e.hasAttribute("closedby")||e.getAttribute("closedby")==="any")&&(e.setAttribute("closedby","closerequest"),"closedBy"in e&&(e.closedBy="closerequest")),e.addEventListener("pointerdown",w),e.addEventListener("pointerup",y),e.addEventListener("click",g),()=>{e.removeEventListener("pointerdown",w),e.removeEventListener("pointerup",y),e.removeEventListener("click",g)}}const It="Local demo slip only — nothing is filed or billed.",ve=[{id:"QF",label:"Quarry Fold"},{id:"AR",label:"Alder Reach"},{id:"LB",label:"Limen Bench"},{id:"BS",label:"Brine Step"}],ge=[{id:"16",label:"16 kV municipal"},{id:"50",label:"50 kV subtransmission"},{id:"132",label:"132 kV planning class"}],Tt=/^[A-Za-z0-9]+(?:[ -][A-Za-z0-9]+)*$/,_t=/^[A-Za-z]{1,4}-\d{1,4}$/;function de(e){return e.trim().replace(/\s+/g," ").toUpperCase()}function Se(e){const t=e.trim().replace(/\s+/g," ");return t.length>=2&&t.length<=48&&Tt.test(t)}function Ot(e){return _t.test(e.trim())}function Bt(e){return Number.isFinite(e)&&e>=0&&e<=40}function Oe(e){var t;return((t=ve.find(a=>a.id===e))==null?void 0:t.label)??null}function Be(e){var t;return((t=ge.find(a=>a.id===e))==null?void 0:t.label)??null}function zt(e){let t=2166136261;for(let a=0;a<e.length;a+=1)t^=e.charCodeAt(a),t=Math.imul(t,16777619);return(t>>>0).toString(16).toUpperCase().padStart(8,"0")}function Ut(e){return[de(e.site),e.district.trim().toUpperCase(),de(e.feeder),e.voltage.trim(),e.exportMw.toFixed(2),de(e.desk)].join("|")}function ze(e){const t=[];return Se(e.site)||t.push({field:"site",message:"Site name needs 2 to 48 characters: letters, numbers, spaces, and hyphens."}),Oe(e.district)||t.push({field:"district",message:"Choose a planning district from the sheet list."}),Ot(e.feeder)||t.push({field:"feeder",message:"Feeder code needs 1 to 4 letters, a hyphen, and 1 to 4 digits. Example: QR-4."}),Be(e.voltage)||t.push({field:"voltage",message:"Choose a voltage class from the sheet list."}),Bt(e.exportMw)||t.push({field:"exportMw",message:"Requested export must be a number from 0 to 40 MW."}),Se(e.desk)||t.push({field:"desk",message:"Applicant desk needs 2 to 48 characters: letters, numbers, spaces, and hyphens."}),t}function Gt(e){if(ze(e).length>0)return null;const t=Oe(e.district),a=Be(e.voltage);if(!t||!a)return null;const i=Ut(e);return{...e,site:e.site.trim().replace(/\s+/g," "),feeder:e.feeder.trim().toUpperCase(),desk:e.desk.trim().replace(/\s+/g," "),districtLabel:t,voltageLabel:a,payload:i,code:`FQ-DEMO-${zt(i)}`}}function Ue(e,t,a=24){if(a<=0)return null;switch(t){case"ArrowDown":return Math.min(a-1,e+1);case"ArrowUp":return Math.max(0,e-1);case"Home":return 0;case"End":return a-1;default:return null}}const Ge=.62,pe=8760,Ye=1.6,Ve=1.45,Xe=.035,je=.18,Ke=.45,Qe=.22,Ze=8,Je=.85,et=.92,tt=.42,at=1600,nt=Me-be,it=320,J=3.5,Yt=.45,st=.7,ot=.4,rt=4,lt=.35,ct=.86,dt=2,ut=6,ee=.6;function Le(e,t){return e*t/1e3}function He(e,t){return e.filter(a=>a.level===t).length}function xe(e){const t=Math.max(0,e.batteryMw)*Math.max(0,e.durationH),a=Math.max(0,e.windMw)*Ye,i=Math.max(0,e.solarMwp)*Ve,n=t*Xe+(e.batteryMw>0?je:0),o=e.interconnectionMw>=Ze?Ke:Qe,s=a+i+n+o,c=Math.max(0,e.windMw)*e.windCf*pe,w=Math.max(0,e.solarMwp)*e.solarYield,y=Math.max(0,e.peakMw)*Ge*pe,g=c+w,l=Math.max(0,e.windMw)*Je+Math.max(0,e.solarMwp)*et,u=Math.max(0,e.peakMw)*tt,b=Math.max(0,l-u),v=Math.max(0,e.batteryMw)+Math.max(0,e.firmExportMw),$=Math.max(0,b-v),A=b<=v||l<=0?0:Math.min(Yt,$/l),k=g*(1-A),x=Math.min(y,k),O=Math.max(0,k-y),B=Math.max(0,e.firmExportMw)*at,D=Math.min(O,B),X=g-x-D,j=Math.max(0,y-x),S=t*nt*e.rte,E=Math.max(0,e.peakMw)*J,K=S*it,z=y<=0?1:x/y,Ft=Le(x+D,e.intensityGPerKwh),Wt=Le(j,e.intensityGPerKwh),p=[];e.interconnectionMw+1e-9<.7*e.peakMw?p.push({id:"poi-serves-feeder",level:"block",title:"Interconnection cannot carry the feeder",detail:`${e.interconnectionMw.toFixed(2)} MW rating is under 70% of the ${e.peakMw.toFixed(2)} MW peak.`}):e.interconnectionMw+1e-9<e.peakMw?p.push({id:"poi-serves-feeder",level:"watch",title:"Interconnection is under the peak",detail:`${e.interconnectionMw.toFixed(2)} MW rating is below the ${e.peakMw.toFixed(2)} MW peak; battery must cover the gap.`}):p.push({id:"poi-serves-feeder",level:"pass",title:"Interconnection covers the peak",detail:`${e.interconnectionMw.toFixed(2)} MW rating meets or exceeds the ${e.peakMw.toFixed(2)} MW peak.`}),e.batteryMw>e.interconnectionMw+1e-9?p.push({id:"pcs-within-poi",level:"block",title:"Battery power exceeds the interconnection",detail:`${e.batteryMw.toFixed(2)} MW PCS exceeds the ${e.interconnectionMw.toFixed(2)} MW interconnection rating.`}):p.push({id:"pcs-within-poi",level:"pass",title:"Battery power fits the interconnection",detail:`${e.batteryMw.toFixed(2)} MW PCS fits within the ${e.interconnectionMw.toFixed(2)} MW rating.`}),e.firmExportMw>e.interconnectionMw+1e-9?p.push({id:"export-within-poi",level:"block",title:"Firm export exceeds the interconnection",detail:`${e.firmExportMw.toFixed(2)} MW firm export exceeds the ${e.interconnectionMw.toFixed(2)} MW rating.`}):p.push({id:"export-within-poi",level:"pass",title:"Firm export fits the interconnection",detail:`${e.firmExportMw.toFixed(2)} MW firm export fits within the ${e.interconnectionMw.toFixed(2)} MW rating.`}),s>e.siteHa+1e-6?p.push({id:"land",level:"block",title:"Planning footprint exceeds the site",detail:`${s.toFixed(1)} ha required vs ${e.siteHa.toFixed(1)} ha available (wind ${a.toFixed(1)}, solar ${i.toFixed(1)}, battery ${n.toFixed(1)}, pad ${o.toFixed(1)} ha).`}):s>e.siteHa*.9?p.push({id:"land",level:"watch",title:"Planning footprint is tight",detail:`${s.toFixed(1)} ha of ${e.siteHa.toFixed(1)} ha used (wind ${a.toFixed(1)}, solar ${i.toFixed(1)}, battery ${n.toFixed(1)}, pad ${o.toFixed(1)} ha).`}):p.push({id:"land",level:"pass",title:"Planning footprint fits the site",detail:`${s.toFixed(1)} ha inside ${e.siteHa.toFixed(1)} ha (wind ${a.toFixed(1)}, solar ${i.toFixed(1)}, battery ${n.toFixed(1)}, pad ${o.toFixed(1)} ha).`}),e.batteryMw<=0?p.push({id:"duration-band",level:"pass",title:"No battery duration to check",detail:"Battery power is 0 MW."}):e.durationH<dt||e.durationH>ut?p.push({id:"duration-band",level:"watch",title:"Duration is outside the 2–6 hour band",detail:`${e.durationH.toFixed(1)} h sits outside the 2–6 h utility LFP shifting band.`}):p.push({id:"duration-band",level:"pass",title:"Duration sits in the 2–6 hour band",detail:`${e.durationH.toFixed(1)} h at ${e.batteryMw.toFixed(2)} MW delivers ${t.toFixed(1)} MWh nameplate.`});const Ae=Math.max(rt,lt*e.interconnectionMw);return $<=1e-6?p.push({id:"coincidence",level:"pass",title:"Noon envelope can be absorbed",detail:`Coincidence ${l.toFixed(2)} MW minus midday load ${u.toFixed(2)} MW leaves ${b.toFixed(2)} MW vs ${v.toFixed(2)} MW charge + export.`}):$<=Ae?p.push({id:"coincidence",level:"watch",title:"Noon envelope spills past charge and export",detail:`Surplus ${b.toFixed(2)} MW exceeds ${v.toFixed(2)} MW absorb capacity by ${$.toFixed(2)} MW.`}):p.push({id:"coincidence",level:"block",title:"Noon envelope spill is too large",detail:`Spill ${$.toFixed(2)} MW exceeds the ${Ae.toFixed(2)} MW block threshold.`}),z+1e-9>=st?p.push({id:"energy-cover",level:"pass",title:"Annual renewable share covers the load",detail:`Self-consumed energy covers ${(z*100).toFixed(1)}% of annual load.`}):z+1e-9>=ot?p.push({id:"energy-cover",level:"watch",title:"Annual renewable share is partial",detail:`Self-consumed energy covers ${(z*100).toFixed(1)}% of annual load (70% pass target).`}):p.push({id:"energy-cover",level:"block",title:"Annual renewable share is short",detail:`Self-consumed energy covers ${(z*100).toFixed(1)}% of annual load (below 40% minimum).`}),e.rte+1e-9<ct?p.push({id:"rte",level:"watch",title:"Round-trip efficiency is below 86%",detail:`${(e.rte*100).toFixed(0)}% is below the 86% LFP benchmark.`}):p.push({id:"rte",level:"pass",title:"Round-trip efficiency meets benchmark",detail:`${(e.rte*100).toFixed(0)}% meets the 86% LFP benchmark.`}),e.batteryMw<=0?p.push({id:"shift",level:"watch",title:"No storage for evening shift",detail:`Target is at least ${(ee*100).toFixed(0)}% of the ${J.toFixed(1)} h peak-shift allowance (${E.toFixed(1)} MWh).`}):S+1e-6>=E*ee?p.push({id:"shift",level:"pass",title:"Usable energy covers shift allowance",detail:`${S.toFixed(1)} MWh usable vs ${E.toFixed(1)} MWh (${J.toFixed(1)} h peak) allowance.`}):p.push({id:"shift",level:"watch",title:"Usable energy is short of shift allowance",detail:`${S.toFixed(1)} MWh usable is under ${(E*ee).toFixed(1)} MWh (60% of ${E.toFixed(1)} MWh).`}),{batteryMwh:t,windHa:a,solarHa:i,batteryHa:n,poiHa:o,landHa:s,annualWindMwh:c,annualSolarMwh:w,annualLoadMwh:y,grossReMwh:g,coincidenceMw:l,middayLoadMw:u,surplusMw:b,absorbMw:v,spillMw:$,curtailmentFraction:A,deliveredMwh:k,selfConsumedMwh:x,exportedMwh:D,curtailedMwh:X,residualImportMwh:j,usableMwh:S,shiftNeedMwh:E,annualShiftCeilingMwh:K,avoidedTonnes:Ft,residualTonnes:Wt,renewableShare:z,constraints:p,blocks:He(p,"block"),watches:He(p,"watch")}}const Vt=""+new URL("quarry-ridge-hero-B2tpCs3U.webp",import.meta.url).href,Xt=""+new URL("battery-substation-CLVXK04_.webp",import.meta.url).href;function C(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}const G=T[0];function jt(){return G?me.map(e=>{const t=G.input[e.key].toFixed(e.digits);return`<label class="fq-field" for="${e.id}">
      <span class="fq-field-label">${C(e.label)}</span>
      <span class="fq-hint" id="${e.id}-hint">${C(e.hint)}</span>
      <input id="${e.id}" name="${e.key}" type="number" inputmode="decimal" autocomplete="off"
        min="${e.min}" max="${e.max}" step="${e.step}" value="${t}"
        aria-describedby="${e.id}-hint" />
      <span class="fq-field-error" id="${e.id}-error" hidden></span>
    </label>`}).join(""):""}function Re(e,t){return e.map(a=>{const i=a.id===t?" selected":"";return`<option value="${C(a.id)}"${i}>${C(a.label)}</option>`}).join("")}function Kt(){return T.map(e=>{const t=e.id===(G==null?void 0:G.id)?"true":"false";return`<li>
      <button type="button" class="fq-roster-card" data-preset="${C(e.id)}" aria-pressed="${t}">
        <span class="fq-kicker">${C(e.feeder)}</span>
        <span class="fq-roster-name">${C(e.name)}</span>
        <span class="fq-roster-blurb">${C(e.blurb)}</span>
      </button>
    </li>`}).join("")}function Qt(){const e=G;return e?`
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
            <p class="fq-kicker">Microgrid planning</p>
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
            24-hour dispatch, site sizing, and interconnection slips for wind, solar, and storage.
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
          <figcaption class="fq-photo-caption">16 kV feeder yard</figcaption>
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
        <a href="#fixtures">Plants</a>
      </nav>
      <p class="fq-status" id="preset-status" aria-live="polite"></p>

      <div class="fq-bento">
        <section class="fq-plate fq-span-8" id="dispatch" aria-labelledby="dispatch-title">
          <p class="fq-kicker">02</p>
          <div class="fq-plate-head">
            <h2 id="dispatch-title">Design-day dispatch</h2>
            <button type="button" class="fq-btn fq-btn-ghost" id="open-assumptions">Planning assumptions</button>
          </div>
          <p class="fq-note">Scrub the curve or use arrow keys by hour.</p>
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
          <p class="fq-note">Scales the design-day curve; annual totals use capacity factor and yield.</p>
          <form id="sizer-form" novalidate>
            <div class="fq-fields">${jt()}</div>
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
          <p class="fq-note">Avoided CO₂ uses marginal intensity; residual tonnes reflect grid imports.</p>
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
                <figcaption class="fq-photo-caption">LFP yard and feeder gantry</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section class="fq-plate fq-span-12" id="slip" aria-labelledby="slip-title">
          <p class="fq-kicker">07</p>
          <h2 id="slip-title">Interconnection dossier slip</h2>
          <p class="fq-note">Local reference slip only.</p>
          <form id="slip-form" novalidate>
            <div class="fq-fields">
              <label class="fq-field" for="slip-site">
                <span class="fq-field-label">Site name</span>
                <span class="fq-hint">2–48 chars (letters, numbers, spaces, hyphens).</span>
                <input id="slip-site" name="site" type="text" autocomplete="off" maxlength="48" placeholder="Quarry Ridge" value="${C(e.site)}" />
              </label>
              <label class="fq-field" for="slip-district">
                <span class="fq-field-label">Planning district</span>
                <span class="fq-hint">District code for the slip.</span>
                <select id="slip-district" name="district">${Re(ve,e.district)}</select>
              </label>
              <label class="fq-field" for="slip-feeder">
                <span class="fq-field-label">Feeder code</span>
                <span class="fq-hint">1–4 letters, hyphen, 1–4 digits (e.g. QR-4).</span>
                <input id="slip-feeder" name="feeder" type="text" autocomplete="off" maxlength="9" placeholder="QR-4" value="${C(e.feeder)}" />
              </label>
              <label class="fq-field" for="slip-voltage">
                <span class="fq-field-label">Voltage class</span>
                <span class="fq-hint">Nominal grid voltage.</span>
                <select id="slip-voltage" name="voltage">${Re(ge,e.voltage)}</select>
              </label>
              <label class="fq-field" for="slip-export">
                <span class="fq-field-label">Requested export (MW)</span>
                <span class="fq-hint">0 to 40 MW.</span>
                <input id="slip-export" name="exportMw" type="number" inputmode="decimal" autocomplete="off" min="0" max="40" step="0.1" value="${e.input.firmExportMw.toFixed(1)}" />
              </label>
              <label class="fq-field fq-field-span" for="slip-desk">
                <span class="fq-field-label">Applicant desk</span>
                <span class="fq-hint">2–48 chars (letters, numbers, spaces, hyphens).</span>
                <input id="slip-desk" name="desk" type="text" autocomplete="off" maxlength="48" placeholder="Feldquarz planning desk" value="${C(e.desk)}" />
              </label>
            </div>
            <p class="fq-note" id="slip-drift" hidden></p>
            <ul class="fq-alert" id="slip-errors" role="alert" hidden></ul>
            <div class="fq-actions">
              <button type="submit" class="fq-btn" id="issue-slip">Issue slip</button>
              <button type="button" class="fq-btn fq-btn-ghost" id="copy-export">Use firm export on the slip</button>
            </div>
          </form>
        </section>

        <section class="fq-plate fq-span-12" id="fixtures" aria-labelledby="roster-title">
          <p class="fq-kicker">08</p>
          <h2 id="roster-title">Sample plants</h2>
          <p class="fq-note">Load a sample plant into the sizer.</p>
          <ul class="fq-roster">${Kt()}</ul>
        </section>
      </div>
      </main>

      <footer class="fq-foot">
        <p>Sample microgrid data for demonstration only; nothing on this page files with a grid operator or collects payment.</p>
      </footer>
    </div>

    <dialog id="method-dialog" class="fq-dialog" closedby="closerequest" aria-labelledby="method-title">
      <p class="fq-dialog-banner">Demonstration assumptions only.</p>
      <div class="fq-dialog-body">
        <h2 id="method-title" class="fq-dialog-title" tabindex="-1">Planning assumptions</h2>
        <p>
          Hourly curves scale the Quarry Ridge weekday shape; annual outputs use capacity factor and yield.
          SOC stays between 12% and 92%.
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
        <h2 id="slip-dialog-title" class="fq-dialog-title" tabindex="-1">Interconnection slip</h2>
        <label class="fq-field" for="slip-code">
          <span class="fq-field-label">Reference code</span>
          <input id="slip-code" type="text" readonly />
        </label>
        <p class="fq-note">Summary record</p>
        <p id="slip-payload" class="fq-payload"></p>
        <dl id="slip-facts" class="fq-facts"></dl>
        <p id="slip-copy-status" class="fq-note" role="status"></p>
        <div class="fq-actions">
          <button type="button" class="fq-btn" id="slip-copy">Copy code</button>
          <button type="button" class="fq-btn fq-btn-ghost" data-close>Close</button>
        </div>
      </div>
    </dialog>
  `:""}const pt=document.querySelector("#app");if(!pt)throw new Error("Feldquarz mount node #app is missing.");pt.innerHTML=Qt();function r(e){const t=document.querySelector(e);if(!(t instanceof Element))throw new Error(`Feldquarz is missing ${e}.`);return t}const ne=r("#hour-range"),Zt=r("#hour-readout"),ht=r("#hour-prev"),ft=r("#hour-next"),R=r("#plot-mount"),Jt=r("#axis-max"),ea=r("#axis-min"),ta=r("#day-totals"),aa=r("#balance-note"),na=r("#ledger"),L=r("#hour-list"),ia=r("#preset-status"),sa=r("#sheet-id"),ye=r("#sizer-form"),ie=r("#sizer-bounds"),oa=r("#constraint-summary"),Ne=r("#constraint-list"),ra=r("#annual-metrics"),la=r("#offset-metrics"),mt=r("#slip-form"),$e=r("#slip-site"),qe=r("#slip-district"),oe=r("#slip-feeder"),ke=r("#slip-voltage"),Y=r("#slip-export"),Fe=r("#slip-desk"),se=r("#slip-errors"),Q=r("#slip-drift"),ca=r("#copy-export"),te=r("#method-dialog"),We=r("#slip-dialog"),da=r("#slip-banner"),ae=r("#slip-code"),ua=r("#slip-payload"),pa=r("#slip-facts"),ha=r("#slip-copy"),he=r("#slip-copy-status"),fa=r("#assumption-list"),ma=r("#open-assumptions"),fe={site:$e,district:qe,feeder:oe,voltage:ke,exportMw:Y,desk:Fe};da.textContent=It;ie.setAttribute("role","status");let m=ba(),W=18,N=we(m),h=xe(m);function ba(){const e=T[0];if(!e)throw new Error("Feldquarz presets are missing.");return{...e.input}}function Ma(e){return Number.isFinite(e)?Math.min(23,Math.max(0,Math.round(e))):0}function bt(e){return r(`#${e}-error`)}function wa(){const e={...m};let t=!0;for(const a of me){const i=r(`#${a.id}`),n=bt(a.id),o=i.value.trim(),s=Number(o),c=o!==""&&Number.isFinite(s)&&s>=a.min&&s<=a.max;i.setAttribute("aria-invalid",c?"false":"true"),c?(n.hidden=!0,n.textContent="",i.setAttribute("aria-describedby",`${a.id}-hint`),e[a.key]=s):(t=!1,n.hidden=!1,n.textContent=`${a.label} must be between ${a.min} and ${a.max}.`,i.setAttribute("aria-describedby",`${a.id}-hint ${a.id}-error`))}return t?e:null}function va(e){for(const t of me){const a=r(`#${t.id}`),i=bt(t.id);a.value=e[t.key].toFixed(t.digits),a.setAttribute("aria-invalid","false"),a.setAttribute("aria-describedby",`${t.id}-hint`),i.hidden=!0,i.textContent=""}}function ga(){return{site:$e.value,district:qe.value,feeder:oe.value,voltage:ke.value,exportMw:Number(Y.value),desk:Fe.value}}function xa(e){$e.value=e.site,qe.value=e.district,oe.value=e.feeder,ke.value=e.voltage,Y.value=e.input.firmExportMw.toFixed(1),Fe.value=e.desk,Mt()}function Mt(){for(const e of Object.values(fe))e.setAttribute("aria-invalid","false"),e.removeAttribute("aria-errormessage");se.replaceChildren(),se.hidden=!0}function V(e,t){const a=document.createElement("dl");a.className=e.id==="slip-facts"||e.id==="assumption-list"?"fq-facts":"fq-metrics",e.id==="assumption-list"&&(a.className="fq-assumptions");for(const i of t){const n=document.createElement("div"),o=document.createElement("dt");o.textContent=i.label;const s=document.createElement("dd");s.textContent=i.value,n.append(o,s),a.append(n)}e.replaceChildren(a)}function Pe(e){return e.chargeMw>.005?`charging ${d(e.chargeMw)} MW`:e.dischargeMw>.005?`discharging ${d(e.dischargeMw)} MW`:"battery idle"}function ya(e){return{wind:e.hours.map(t=>t.windMw),solar:e.hours.map(t=>t.solarMw),load:e.hours.map(t=>t.loadMw),charge:e.hours.map(t=>t.chargeMw),discharge:e.hours.map(t=>t.dischargeMw)}}function $a(){const e=ya(N),t=Ht(e);R.innerHTML=Rt(e,t),Jt.textContent=d(t.yMax,1),ea.textContent=d(t.yMin,1)}function qa(e){const t=R.querySelector("svg");if(!(t instanceof SVGSVGElement))return;const a=Number(t.dataset.ymax),i=Number(t.dataset.ymin);if(!Number.isFinite(a)||!Number.isFinite(i)||a===i)return;const n=P(e.hour),o=H(e.loadMw,{yMax:a,yMin:i}),s=t.querySelector("#cursor-line");if(s instanceof SVGLineElement){const w=n.toFixed(2);s.setAttribute("x1",w),s.setAttribute("x2",w)}const c=t.querySelector("#cursor-dot");c instanceof SVGCircleElement&&(c.setAttribute("cx",n.toFixed(2)),c.setAttribute("cy",o.toFixed(2)))}function ka(){L.replaceChildren();for(const e of N.hours){const t=document.createElement("li"),a=document.createElement("button");a.type="button",a.className="fq-hour",a.dataset.hour=String(e.hour);const i=document.createElement("span");i.className="fq-hour-mark",i.dataset.mark="true";const n=document.createElement("span");n.className="fq-hour-label",n.textContent=ue(e.hour);const o=document.createElement("span");o.className="fq-hour-meta",o.textContent=`Load ${d(e.loadMw)} · Wind ${d(e.windMw)} · Solar ${d(e.solarMw)}`,a.append(i,n,o),t.append(a),L.append(t)}}function wt(e){const t=St(N,W);ne.value=String(W),ne.setAttribute("aria-valuetext",`${ue(W)}, load ${d(t.loadMw)} megawatts, ${Pe(t)}`);const a=`${ue(W)}. Load ${d(t.loadMw)} MW, wind ${d(t.windMw)} MW, solar ${d(t.solarMw)} MW, ${Pe(t)}.`;Zt.textContent=a,R.setAttribute("aria-valuenow",String(W)),R.setAttribute("aria-valuetext",a),ht.disabled=W<=0,ft.disabled=W>=23,V(na,[{label:"Load",value:`${d(t.loadMw)} MW`},{label:"Wind",value:`${d(t.windMw)} MW`},{label:"Solar",value:`${d(t.solarMw)} MW`},{label:"Charge",value:`${d(t.chargeMw)} MW`},{label:"Discharge",value:`${d(t.dischargeMw)} MW`},{label:"Import",value:`${d(t.importMw)} MW`},{label:"Export",value:`${d(t.exportMw)} MW`},{label:"Curtailment",value:`${d(t.curtailMw)} MW`},{label:"Unmet load",value:`${d(t.unmetMw)} MW`},{label:"Charge at hour end",value:m.batteryMw<=0?"No battery":q(t.socFraction)}]),qa(t),L.querySelectorAll("button").forEach(n=>{const o=Number(n.dataset.hour)===W;n.tabIndex=o?0:-1,n.setAttribute("aria-current",o?"true":"false");const s=n.querySelector("[data-mark]");if(s&&(s.textContent=o?"Now":""),!o)return;e&&n.focus();const c=n.getBoundingClientRect().top-L.getBoundingClientRect().top;c<0?L.scrollTop+=c:c+n.offsetHeight>L.clientHeight&&(L.scrollTop+=c+n.offsetHeight-L.clientHeight)})}function Fa(){const e=N.totals;V(ta,[{label:"Day load",value:`${d(e.loadMwh,1)} MWh`},{label:"Day wind",value:`${d(e.windMwh,1)} MWh`},{label:"Day solar",value:`${d(e.solarMwh,1)} MWh`},{label:"Day import",value:`${d(e.importMwh,1)} MWh`},{label:"Day export",value:`${d(e.exportMwh,1)} MWh`},{label:"Day curtailment",value:`${d(e.curtailMwh,1)} MWh`},{label:"Day unmet",value:`${d(e.unmetMwh,1)} MWh`},{label:"End state of charge",value:m.batteryMw<=0?"No battery":q(N.endSocFraction)}]),aa.textContent=N.maxAbsGapMw<1e-4?"24-hour energy balance verified.":`Balance fault of ${N.maxAbsGapMw.toFixed(4)} MW.`}function Wa(){V(ra,[{label:"Annual wind",value:`${F(h.annualWindMwh)} MWh`},{label:"Annual solar",value:`${F(h.annualSolarMwh)} MWh`},{label:"Annual load",value:`${F(h.annualLoadMwh)} MWh`},{label:"Delivered renewable",value:`${F(h.deliveredMwh)} MWh`},{label:"Self-consumed",value:`${F(h.selfConsumedMwh)} MWh`},{label:"Exported",value:`${F(h.exportedMwh)} MWh`},{label:"Curtailed",value:`${F(h.curtailedMwh)} MWh`},{label:"Residual import",value:`${F(h.residualImportMwh)} MWh`},{label:"Renewable share",value:q(h.renewableShare)},{label:"Planning footprint",value:`${d(h.landHa,1)} ha`}]),V(la,[{label:"Avoided",value:`${F(h.avoidedTonnes)} t`},{label:"Residual",value:`${F(h.residualTonnes)} t`},{label:"Marginal intensity",value:`${F(m.intensityGPerKwh)} g/kWh`},{label:"Usable battery energy",value:`${d(h.usableMwh,1)} MWh`},{label:"Shift allowance",value:`${d(h.shiftNeedMwh,1)} MWh`},{label:"Cycle ceiling",value:`${F(h.annualShiftCeilingMwh)} MWh/year`}])}function Ca(){const e=h.blocks===1?"block":"blocks",t=h.watches===1?"watch":"watches";oa.textContent=`${h.blocks} ${e}, ${h.watches} ${t}.`,Ne.replaceChildren();for(const a of h.constraints){const i=document.createElement("li");i.className=`fq-constraint fq-constraint-${a.level}`;const n=document.createElement("p");n.className="fq-level",n.textContent=a.level==="pass"?"Pass":a.level==="watch"?"Watch":"Block";const o=document.createElement("p");o.className="fq-constraint-title",o.textContent=a.title;const s=document.createElement("p");s.className="fq-constraint-detail",s.textContent=a.detail,i.append(n,o,s),Ne.append(i)}}function Z(e){const t=d(e,1);return t.endsWith(".0")?t.slice(0,-2):t}function Ea(){r("#proof-wind").textContent=`${Z(m.windMw)} MW`,r("#proof-solar").textContent=`${Z(m.solarMwp)} MWp`;const e=Z(m.durationH);r("#proof-battery").textContent=`${Z(m.batteryMw)} MW · ${e} h`;const t=h.blocks>0?"Block":h.watches>0?"Watch":"Pass",a=r("#proof-sheet");a.textContent=t,a.dataset.level=t.toLowerCase()}function vt(){const e=Ie(m),t=T.find(n=>n.id===e);document.querySelectorAll("[data-preset]").forEach(n=>{n.setAttribute("aria-pressed",n.dataset.preset===e?"true":"false")});const a=r("#sheet-title");a.textContent=t?t.name:"Custom nameplate",ia.textContent=t?`Loaded ${t.name}.`:"Custom nameplate.";const i=oe.value.trim().toUpperCase();sa.textContent=/^[A-Z]{1,4}-\d{1,4}$/.test(i)?`Sheet ${i}`:"Sheet draft"}function re(){const e=Number(Y.value);if(!Number.isFinite(e)){Q.hidden=!0;return}Math.abs(e-m.firmExportMw)>.049?(Q.hidden=!1,Q.textContent=`Requested export is ${d(e)} MW. The sizer firm export is ${d(m.firmExportMw)} MW. The slip uses the requested figure.`):Q.hidden=!0}function Ce(){$a(),ka(),Fa(),Wa(),Ca(),Ea(),vt(),re(),wt(!1)}function gt(){const e=wa();if(!e){ie.hidden=!1;return}if(ie.hidden=!0,De(m,e)){re();return}m=e,N=we(m),h=xe(m),Ce()}function Aa(e){m={...e.input},va(m),xa(e),ie.hidden=!0,N=we(m),h=xe(m),Ce()}function _(e,t){W=Ma(e),wt(t)}function Sa(e){if(Mt(),e.length===0)return;se.hidden=!1;for(const a of e){const i=fe[a.field];i.setAttribute("aria-invalid","true");const n=document.createElement("li");n.id=`slip-error-${a.field}`,n.textContent=a.message,se.append(n),i.setAttribute("aria-errormessage",n.id)}const t=e[0];t&&fe[t.field].focus()}function La(e){const t=Ie(m),a=T.find(i=>i.id===t);ae.value=e.code,ua.textContent=e.payload,he.textContent="",V(pa,[{label:"Site",value:e.site},{label:"District",value:`${e.districtLabel} (${e.district})`},{label:"Feeder",value:e.feeder},{label:"Voltage",value:e.voltageLabel},{label:"Requested export",value:`${d(e.exportMw)} MW`},{label:"Applicant desk",value:e.desk},{label:"Nameplate",value:a?a.name:"Custom"},{label:"Checks at issue",value:`${h.blocks} blocks, ${h.watches} watches`}])}function Ha(){const e=ga(),t=ze(e);if(Sa(t),t.length>0)return;const a=Gt(e);a&&(La(a),$t(We,"#slip-dialog-title"))}function Ra(){V(fa,[{label:"State of charge",value:`${q(be,0)} floor, ${q(Me,0)} ceiling, ${q(Te,0)} at the first hour`},{label:"Usable window",value:q(nt,0)},{label:"Load factor",value:`${Ge.toFixed(2)} across ${pe} hours`},{label:"Wind land",value:`${Ye.toFixed(2)} ha per MW`},{label:"Solar land",value:`${Ve.toFixed(2)} ha per MWp`},{label:"Battery yard",value:`${Xe.toFixed(3)} ha per MWh plus ${je.toFixed(2)} ha`},{label:"Interconnection pad",value:`${Ke.toFixed(2)} ha at ${Ze} MW and above, otherwise ${Qe.toFixed(2)} ha`},{label:"Noon coincidence",value:`${q(Je,0)} of wind nameplate plus ${q(et,0)} of solar nameplate`},{label:"Midday load",value:`${q(tt,0)} of peak`},{label:"Export window",value:`${at} hours`},{label:"Cycle ceiling",value:`${it} equivalent full cycles`},{label:"Shift allowance",value:`${J.toFixed(1)} hours of peak, pass at ${q(ee,0)}`},{label:"Duration band",value:`${dt} to ${ut} hours`},{label:"Efficiency floor",value:q(ct,0)},{label:"Share lines",value:`Pass at ${q(st,0)}, block under ${q(ot,0)}`},{label:"Spill block",value:`Greater than ${rt} MW or ${q(lt,0)} of the interconnection`},{label:"Districts",value:ve.map(e=>`${e.id} ${e.label}`).join(", ")},{label:"Voltage classes",value:ge.map(e=>e.label).join(", ")}])}const xt=new WeakMap;function yt(e,t){t instanceof HTMLElement&&xt.set(e,t)}function $t(e,t){var i;e.open||e.showModal(),(i=e.querySelector(t))==null||i.focus({preventScroll:!0});const a=()=>{e.scrollTop=0};a(),requestAnimationFrame(()=>{a(),requestAnimationFrame(a)})}function qt(e){Dt(e),e.addEventListener("close",()=>{const t=xt.get(e);t&&document.contains(t)&&t.focus()}),e.querySelectorAll("[data-close]").forEach(t=>{t.addEventListener("click",()=>{window.setTimeout(()=>{e.isConnected&&e.open&&e.close()},0)})})}qt(te);qt(We);Ra();Ce();ne.addEventListener("input",()=>{_(Number(ne.value),!1)});ht.addEventListener("click",()=>{_(W-1,!1)});ft.addEventListener("click",()=>{_(W+1,!1)});L.addEventListener("click",e=>{const t=e.target instanceof Element?e.target.closest("button"):null;t instanceof HTMLButtonElement&&_(Number(t.dataset.hour),!1)});L.addEventListener("keydown",e=>{const t=e.target instanceof HTMLButtonElement?e.target:null;if(!t)return;const a=Ue(Number(t.dataset.hour),e.key);a!==null&&(e.preventDefault(),_(a,!0))});function kt(e){const t=R.querySelector("svg");t instanceof SVGSVGElement&&_(Lt(t,e.clientX),!1)}R.addEventListener("pointerdown",e=>{e.button===0&&(R.setPointerCapture(e.pointerId),kt(e))});R.addEventListener("pointermove",e=>{R.hasPointerCapture(e.pointerId)&&kt(e)});R.addEventListener("keydown",e=>{const t=Ue(W,e.key);t!==null&&(e.preventDefault(),_(t,!1))});ye.addEventListener("submit",e=>{e.preventDefault(),gt()});ye.addEventListener("input",()=>{gt()});ye.addEventListener("wheel",e=>{const t=e.target;t instanceof HTMLInputElement&&t.type==="number"&&document.activeElement===t&&t.blur()},{passive:!0});document.querySelectorAll("[data-preset]").forEach(e=>{e.addEventListener("click",()=>{const t=T.find(a=>a.id===e.dataset.preset);t&&Aa(t)})});mt.addEventListener("submit",e=>{e.preventDefault(),yt(We,e.submitter),Ha()});mt.addEventListener("input",()=>{vt(),re()});ca.addEventListener("click",()=>{Y.value=m.firmExportMw.toFixed(1),Y.setAttribute("aria-invalid","false"),re()});ma.addEventListener("click",e=>{te.open||(yt(te,e.currentTarget),$t(te,"#method-title"))});function Ee(){const e=document.querySelectorAll(".fq-index a"),t=["dispatch","hour-ledger","sizer","annual","slip","fixtures"].map(s=>document.getElementById(s)).filter(s=>s instanceof HTMLElement);if(t.length===0)return;const a=120;let i=null,n=Number.POSITIVE_INFINITY;for(const s of t){const c=s.getBoundingClientRect();if(c.bottom<64)continue;const w=Math.abs(c.top-a);w<n&&(n=w,i=s)}const o=i??t[t.length-1];if(o)for(const s of e)s.getAttribute("href")===`#${o.id}`?s.setAttribute("aria-current","location"):s.removeAttribute("aria-current")}window.addEventListener("scroll",Ee,{passive:!0});window.addEventListener("resize",Ee);Ee();ha.addEventListener("click",()=>{const e=ae.value;e&&navigator.clipboard.writeText(e).then(()=>{he.textContent="Reference code copied (local demo only)."},()=>{ae.focus(),ae.select(),he.textContent="Clipboard unavailable; code selected to copy manually."})});
