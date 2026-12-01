var ve=Object.defineProperty;var qe=(e,t,s)=>t in e?ve(e,t,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[t]=s;var m=(e,t,s)=>qe(e,typeof t!="symbol"?t+"":t,s);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const l of r.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&i(l)}).observe(document,{childList:!0,subtree:!0});function s(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(o){if(o.ep)return;o.ep=!0;const r=s(o);fetch(o.href,r)}})();const ye=[{id:"canal-lime",name:"Canal lime brick",hex:"#B7A78C",note:"Pale brick for new masonry walls set beside existing canal stonework."},{id:"ropewalk-oak",name:"Ropewalk oak",hex:"#8A5A32",note:"Timber louvers, sun screens, and reading tables."},{id:"gauge-copper",name:"Gauge copper",hex:"#8E4E2A",note:"Standing-seam sheet copper across the gauge landing roof slope."},{id:"mill-iron",name:"Mill iron",hex:"#3E4654",note:"Dark steel stair stringers and handrails."},{id:"plaster-chalk",name:"Plaster chalk",hex:"#F3EEE4",note:"Matte interior lime plaster for high daylight reflectance."},{id:"slate-cut",name:"Slate-cut stone",hex:"#2C3538",note:"Retained mill and toll-house stone walls left unclad."},{id:"cork-hush",name:"Cork hush",hex:"#C48A52",note:"Acoustic cork flooring in the canal-side classroom."},{id:"flax-linen",name:"Flax linen",hex:"#D7CBB4",note:"Acoustic wall panels lining the upper mill rooms."},{id:"board-concrete",name:"Board-marked concrete",hex:"#C5BEB2",note:"Cast-in-place walls retaining timber formwork grain."}],$e={id:"lock-library",sheet:"07.1",name:"Lockkeeper's Library",year:2019,program:"civic",programLabel:"Civic reading room",areaM2:640,storeys:2,client:"Marrowford Reading Trust",place:"Toll house, chainage 12.4, West Cut",summary:"Reading room lifted above a retained river wall, with the 2014 flood datum marked on section.",essay:["A timber roof lifts clear of the retained toll-house river wall, introducing a north clerestory over the reading tables without cutting new openings in the masonry.","The reading floor sits above the 0.9 m 2014 flood datum with no basement below; movable oak tables allow floodwater to clear without obstruction."],refused:["Did not raise the towpath.","Did not cut new openings in the river wall.","Did not add a basement under the flood line."],structureNote:"Masonry walls, timber roof, clerestory",floodNote:"Reading floor sits above the 2014 line",primaryMaterial:"Canal lime brick",materialIds:["slate-cut","canal-lime","plaster-chalk","ropewalk-oak"],elevationTitle:"Elevation of Lockkeeper's Library",elevationDesc:"A long masonry room with a clerestory lifted above the old toll-house wall, a door on the towpath, and a dashed flood line.",section:{floors:[{short:"Reading",heightM:4.2},{short:"Gallery",heightM:3.2}],roof:"clerestory",feature:"solid",floodM:.9,callouts:[{title:"Reading room",anchor:"floor",floor:0,detail:"4.2 m clear height to gallery; loose oak tables above flood datum."},{title:"Gallery",anchor:"floor",floor:1,detail:"3.2 m under the clerestory; north light enters above the retained wall."},{title:"Flood line",anchor:"flood",detail:"2014 flood record at 0.9 m above the towpath datum."},{title:"Clerestory",anchor:"roof",detail:"Roof lifts clear of the river wall rather than piercing it."}]}},xe={id:"reed-court",sheet:"07.2",name:"Reed Court",year:2022,program:"housing",programLabel:"Courtyard housing",areaM2:2180,storeys:3,client:"West Cut Housing Circle",place:"Former ropewalk, chainage 14.1, West Cut",summary:"Twelve houses on a ropewalk footprint sharing an unroofed planted court.",essay:["Twelve three-storey houses occupy a former ropewalk footprint inland of the West Cut, organized around a shared open court.","Lime-brick crosswalls, paired gables, and afternoon oak screens define the elevations while keeping the 6 m canal setback planted and unenclosed."],refused:["Did not gate the court.","Did not give the end house the canal setback as a private garden.","Did not paint the lime brick."],structureNote:"Lime-brick crosswall and oak screens",floodNote:"Court sits behind a 6 m planted setback",primaryMaterial:"Ropewalk oak",materialIds:["canal-lime","ropewalk-oak","plaster-chalk","flax-linen"],elevationTitle:"Elevation of Reed Court",elevationDesc:"Two gabled wings with an open court between them and a low wall on the towpath side.",section:{floors:[{short:"Threshold",heightM:2.6},{short:"Living",heightM:2.8},{short:"Sleeping",heightM:2.6}],roof:"gable",feature:"court",floodM:0,callouts:[{title:"Threshold",anchor:"floor",floor:0,detail:"2.6 m entry level facing the shared court."},{title:"Living",anchor:"floor",floor:1,detail:"2.8 m mid-level kitchens oriented across the courtyard."},{title:"Sleeping",anchor:"floor",floor:2,detail:"2.6 m under the gable, shaded by oak screens."},{title:"Court",anchor:"gap",detail:"Unroofed, ungated shared court separating the two wings."}]}},we={id:"gauge-house",sheet:"07.3",name:"The Gauge House",year:2024,program:"pavilion",programLabel:"Pavilion and classroom",areaM2:310,storeys:1,client:"Greywater Schools Compact",place:"Gauge landing, chainage 9.8, West Cut",summary:"Single-storey classroom raised 600 mm on piles under a standing-seam copper roof.",essay:["A single 310 m² classroom stands on piles at the canal gauge landing, leaving an open 600 mm flood void underneath so high water passes freely.","A single standing-seam copper roof slopes down toward the towpath with high north glazing and cork acoustic flooring inside."],refused:["Did not enclose the flood void.","Did not face the classroom south into the glare off the water.","Did not put a plant room on the towpath."],structureNote:"Board-marked concrete on piles, copper shed roof",floodNote:"Inhabited floor raised 600 mm on an open void",primaryMaterial:"Gauge copper",materialIds:["board-concrete","gauge-copper","cork-hush","plaster-chalk"],elevationTitle:"Elevation of the Gauge House",elevationDesc:"A single room raised on piles above the cut, with a shed roof and a gauge staff on the towpath.",section:{floors:[{short:"Classroom",heightM:3.6}],roof:"shed",feature:"piles",floodM:.6,callouts:[{title:"Classroom",anchor:"floor",floor:0,detail:"3.6 m single room with cork floor and high north light."},{title:"Piles",anchor:"piles",detail:"Raised pile structure keeping the undercroft clear."},{title:"Flood void",anchor:"flood",detail:"600 mm clearance beneath the inhabited floor."},{title:"Copper eaves",anchor:"roof",detail:"Single slope falling toward the towpath from the north clerestory."}]}},ke={id:"mill-stair",sheet:"07.4",name:"Mill Stair",year:2021,program:"workplace",programLabel:"Workplace insertion",areaM2:1450,storeys:4,client:"Alden Survey Office",place:"Mill yard, chainage 15.6, West Cut",summary:"New steel stair rising around an open, floodable wheel pit inside a retained stone mill.",essay:["Within a retained stone mill shell, a steel stair turns upward around an open 4.8 m wheel pit left unenclosed to wet during high water.","Linen acoustic panels line the stone walls across three dry upper floors while keeping the existing roof intact."],refused:["Did not fill the wheel pit.","Did not cut a lift shaft through the stone.","Did not replace the existing roof."],structureNote:"Existing stone shell and a new steel stair",floodNote:"Wheel pit may wet; floors above stay dry",primaryMaterial:"Mill iron",materialIds:["slate-cut","mill-iron","flax-linen","ropewalk-oak"],elevationTitle:"Elevation of Mill Stair",elevationDesc:"A tall stone mill with a vertical light slot and a stair zigzagging in the slot.",section:{floors:[{short:"Pit",heightM:4.8,void:!0},{short:"Loom",heightM:3.4},{short:"Survey",heightM:3.2},{short:"Archive",heightM:2.8}],roof:"flat",feature:"well",floodM:1.2,callouts:[{title:"Wheel pit",anchor:"floor",floor:0,detail:"4.8 m open void allowed to wet at high water."},{title:"Loom floor",anchor:"floor",floor:1,detail:"3.4 m first dry work floor overlooking the pit."},{title:"Survey floor",anchor:"floor",floor:2,detail:"3.2 m studio floor lined with flax-linen acoustic panels."},{title:"Archive and stair",anchor:"floor",floor:3,detail:"2.8 m top level under the retained roof; steel stair in the light well."}]}},y=[$e,xe,we,ke];function B(e){return y.find(t=>t.id===e)}function Se(e){return e==="all"?y:y.filter(t=>t.program===e)}function Me(e,t){e.setAttribute("closedby","closerequest");let s=!1,i=!1;const o=d=>{const f=e.getBoundingClientRect();return d.clientX<f.left||d.clientX>f.right||d.clientY<f.top||d.clientY>f.bottom},r=()=>{window.setTimeout(()=>{e.isConnected&&e.open&&e.close()},0)},l=d=>{s=o(d),i=!s},n=d=>{const f=o(d);s&&f&&r(),f||(i=!1),s=!1},c=()=>{s=!1,i=!1},b=d=>{if(d.detail===0){i=!1;return}const f=o(d);if(i){i=!1,f&&d.stopImmediatePropagation();return}f&&e.open&&r()};return e.addEventListener("pointerdown",l),e.addEventListener("pointerup",n),e.addEventListener("pointercancel",c),e.addEventListener("click",b,!0),()=>{e.removeEventListener("pointerdown",l),e.removeEventListener("pointerup",n),e.removeEventListener("pointercancel",c),e.removeEventListener("click",b,!0)}}const Ce=["civic","housing","pavilion","workplace"],Ae=["level","gentle","steep"],Ee=["none","setback","on-cut"],Le=["study","under","mid","above"],Te=80,Ie=12e3,Pe=1,Ne=6,R=280,Re=2,Fe=60,De=2,Oe=80,C={civic:.45,housing:.38,pavilion:.28,workplace:.42},I={level:1,gentle:.92,steep:.78},P={none:1,setback:.86,"on-cut":.72},oe=.84,re=48,ae=9e3,A={study:18e3,under:28e3,mid:46e3,above:72e3},N={study:0,under:4,mid:6,above:5},K=500,Q=[{id:"civic",label:"Civic reading room",note:"A public room. Coverage starts at 45% so the bank can stay open."},{id:"housing",label:"Courtyard housing",note:"Houses around a court. Coverage starts at 38%."},{id:"pavilion",label:"Pavilion and classroom",note:"A single public room. Coverage starts at 28%."},{id:"workplace",label:"Workplace insertion",note:"Rooms in an existing shell. Coverage starts at 42%."}],j=[{id:"level",label:"Level terrace",note:"No slope reduction. The terrace is treated as buildable."},{id:"gentle",label:"Gentle bank",note:"Coverage is multiplied by 0.92 for a bank the desk can step."},{id:"steep",label:"Steep cut",note:"Coverage is multiplied by 0.78. A steep cut on the canal is held for survey."}],V=[{id:"none",label:"No canal edge",note:"The brief is inland. The desk assumes a dry terrace."},{id:"setback",label:"Set back from the coping",note:"Coverage is multiplied by 0.86 for a 6 m planted margin."},{id:"on-cut",label:"On the cut",note:"Coverage is multiplied by 0.72. The ground storey is floodable."}],J=[{id:"study",label:"Study only",note:"Flat 18,000 AM study fee."},{id:"under",label:"Build under 2.4 million",note:"Base 28,000 AM plus 4 AM per square metre of gross internal area."},{id:"mid",label:"Build 2.4 to 8 million",note:"Base 46,000 AM plus 6 AM per square metre of gross internal area."},{id:"above",label:"Build above 8 million",note:"Base 72,000 AM plus 5 AM per square metre of gross internal area."}],Be=/^[\p{L}][\p{L}\s.'’-]*$/u,_e=/^[\p{L}\p{N}][\p{L}\p{N}\s.'’-]*$/u;function F(e){return Ce.includes(e)}function H(e){return Ae.includes(e)}function W(e){return Ee.includes(e)}function Y(e){return Le.includes(e)}function L(e,t){var s;return((s=e.find(i=>i.id===t))==null?void 0:s.note)??""}function Z(){return{correspondent:"",site:"",plot:"1800",program:"civic",storeys:"2",slope:"level",canal:"setback",budget:"study",note:""}}function Ge(){return{correspondent:"Ned Carrick",site:"Ropewalk margin",plot:"2400",program:"housing",storeys:"3",slope:"gentle",canal:"setback",budget:"mid",note:"Keep a planted margin. Do not gate the court."}}function He(e){let t=2166136261;const s=e.join("|");for(let o=0;o<s.length;o+=1)t^=s.charCodeAt(o),t=Math.imul(t,16777619);return`QLA-07-${(t>>>0).toString(36).toUpperCase().padStart(6,"0").slice(-6)}`}function D(e){const t=e.trim();if(!/^\d+$/.test(t))return null;const s=Number(t);return!Number.isInteger(s)||s<Te||s>Ie?null:s}function ne(e){if(!/^[1-6]$/.test(e))return null;const t=Number(e);return t<Pe||t>Ne?null:t}function We(e,t){return e==="pavilion"?t===1?"Timber frame, single storey":"Timber frame with a light upper floor":e==="housing"?t>=4?"Lime-brick crosswall and concrete floors":"Lime-brick crosswall and timber floors":e==="workplace"?t>=3?"Steel frame in a masonry shell":"Timber and steel hybrid":t<=2?"Load-bearing masonry and a timber roof":"Masonry walls and concrete floors"}function Ye(e,t){return e==="steep"&&t==="on-cut"?"Stepped raft on piles, inhabited floor 600 mm above the recorded flood":e==="steep"?"Stepped raft following the cut bank":t==="on-cut"?"Pile caps, inhabited floor 600 mm above the recorded flood":t==="setback"?"Trench fill behind a 6 m canal setback":"Strip footing on the assumed gravel terrace"}function Ue(e,t){return e==="housing"?"A shared court, about 1.4 times the eaves height, lights the inner rooms.":e==="pavilion"?"A north clerestory, 900 mm tall, runs the long wall.":e==="workplace"?"A light well, kept open through the floors, stands in for the old wheel pit.":t<=2?"A clerestory sits above the masonry line and faces north.":"A light well, 2.4 m square, drops through the upper floors."}function ze(e){return e==="on-cut"?"The ground storey is a void or a floodable room. Inhabited floors start at +0.60 m.":e==="setback"?"The building stays 6 m back from the coping. That margin is planted, not floored.":"No canal edge is in this brief. The desk assumes a dry terrace."}function Xe(e,t,s,i,o){return e<re?{verdict:"outside",verdictText:"The footprint falls under 48 m². This desk does not take kiosks or shelters."}:t>ae?{verdict:"hold",verdictText:"The gross area is past 9,000 m². The exhibition desk would hand this to a larger team."}:s==="steep"&&i==="on-cut"?{verdict:"hold",verdictText:"A steep bank on the cut needs a measured survey before anyone opens a sketchbook."}:o==="study"?{verdict:"proceed",verdictText:"A study only. The desk would open a sketchbook, not a build contract."}:{verdict:"proceed",verdictText:"The brief fits the rooms in this exhibition. A sketch could start from these figures."}}function de(e){const t=C[e.program]*I[e.slope]*P[e.canal],s=Math.round(e.plotM2*t),i=Math.round(s*e.storeys*oe),o=A[e.budget]+N[e.budget]*i,r=Math.round(o/K)*K,l=Xe(s,i,e.slope,e.canal,e.budget);return{...e,effectiveCoverage:t,footprintM2:s,giaM2:i,structure:We(e.program,e.storeys),foundation:Ye(e.slope,e.canal),daylight:Ue(e.program,e.storeys),flood:ze(e.canal),feeAm:r,verdict:l.verdict,verdictText:l.verdictText}}function _(e){const t=D(e.plot),s=ne(e.storeys);return t===null?{ok:!1,message:"Enter a whole plot area from 80 to 12,000 square metres."}:s===null||!F(e.program)||!H(e.slope)||!W(e.canal)||!Y(e.budget)?{ok:!1,message:"Choose a program, a storey count, a slope, a canal stance, and a budget band."}:{ok:!0,reading:de({plotM2:t,storeys:s,program:e.program,slope:e.slope,canal:e.canal,budget:e.budget})}}function ee(e){return e.trim().replace(/\s+/g," ")}function Ke(e){const t=[],s=ee(e.correspondent),i=ee(e.site),o=e.note.trim();(s.length<Re||s.length>Fe||!Be.test(s))&&t.push({field:"correspondent",message:"Write the correspondent as the desk should file it: letters, spaces, apostrophes, or hyphens, 2 to 60 characters."}),(i.length<De||i.length>Oe||!_e.test(i))&&t.push({field:"site",message:"Name the site in 2 to 80 characters. Letters, numbers, spaces, apostrophes, and hyphens."});const r=D(e.plot);r===null&&t.push({field:"plot",message:"Enter a whole plot area from 80 to 12,000 square metres."}),F(e.program)||t.push({field:"program",message:"Choose a program from the list."});const l=ne(e.storeys);if(l===null&&t.push({field:"storeys",message:"Choose a whole number of storeys from 1 to 6."}),H(e.slope)||t.push({field:"slope",message:"Choose level terrace, gentle bank, or steep cut."}),W(e.canal)||t.push({field:"canal",message:"Choose a canal stance."}),Y(e.budget)||t.push({field:"budget",message:"Choose a budget band."}),o.length>R&&t.push({field:"note",message:"Keep the constraint to 280 characters."}),t.length>0||r===null||l===null||!F(e.program)||!H(e.slope)||!W(e.canal)||!Y(e.budget))return{ok:!1,errors:t};const n=de({plotM2:r,storeys:l,program:e.program,slope:e.slope,canal:e.canal,budget:e.budget});return{ok:!0,value:{...n,correspondent:s,site:i,note:o,inquiryCode:He(["quarry-line-atelier","exhibition-07",s,i,String(n.plotM2),n.program,String(n.storeys),n.slope,n.canal,n.budget,o,String(n.footprintM2),String(n.giaM2),String(n.feeAm),n.verdict])}}}const Qe=new Intl.NumberFormat("en-GB");function k(e){return Qe.format(e)}function v(e){return`${k(e)} m²`}function ce(e){return`${k(e)} AM`}function je(e){return`${(Math.round(e*1e3)/10).toFixed(1)}%`}function te(e,t,s){if(t<=0)return null;switch(s){case"ArrowRight":return(e+1)%t;case"ArrowLeft":return(e-1+t)%t;case"Home":return 0;case"End":return t-1;default:return null}}const Ve=""+new URL("hero-canal-pavilion-zl8UvN6h.webp",import.meta.url).href,Je=""+new URL("plate-timber-limestone-Cx3R34rh.webp",import.meta.url).href,Ze=""+new URL("plate-quarry-model-DYbzLwjh.webp",import.meta.url).href;function a(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}const w=18;function ue(e,t,s,i,o){return`<svg class="ql-svg" viewBox="${o}" role="img" aria-labelledby="${e} ${e}-d">
    <title id="${e}">${a(t)}</title>
    <desc id="${e}-d">${a(s)}</desc>
    ${i}
  </svg>`}function E(e,t,s,i,o){const r=[];for(let l=t+o;l<t+i-2;l+=o)r.push(`<line class="ql-fine" x1="${e}" y1="${l}" x2="${e+s}" y2="${l}" />`);return r.join("")}function et(){return`<svg class="ql-mini" viewBox="0 0 120 64" aria-hidden="true">
    <line class="ql-ground" x1="4" y1="54" x2="116" y2="54" />
    <rect class="ql-mass" x="14" y="30" width="92" height="24" />
    <rect class="ql-mass" x="24" y="16" width="72" height="14" />
  </svg>`}function tt(){return`<svg class="ql-mini" viewBox="0 0 120 64" aria-hidden="true">
    <line class="ql-ground" x1="4" y1="54" x2="116" y2="54" />
    <polyline class="ql-mass" points="8,54 8,34 28,16 48,34 48,54" />
    <polyline class="ql-mass" points="72,54 72,34 92,16 112,34 112,54" />
  </svg>`}function st(){return`<svg class="ql-mini" viewBox="0 0 120 64" aria-hidden="true">
    <line class="ql-flood" x1="4" y1="54" x2="116" y2="54" />
    <line class="ql-fine" x1="28" y1="40" x2="28" y2="54" />
    <line class="ql-fine" x1="92" y1="40" x2="92" y2="54" />
    <polygon class="ql-mass" points="22,40 22,22 98,12 98,40" />
  </svg>`}function it(){return`<svg class="ql-mini" viewBox="0 0 120 64" aria-hidden="true">
    <line class="ql-ground" x1="4" y1="58" x2="116" y2="58" />
    <rect class="ql-mass" x="38" y="8" width="44" height="50" />
    <rect class="ql-void" x="56" y="16" width="8" height="36" />
  </svg>`}function lt(e){switch(e){case"lock-library":return et();case"reed-court":return tt();case"gauge-house":return st();case"mill-stair":return it();default:return e}}function ot(){return`
    <line class="ql-ground" x1="28" y1="292" x2="612" y2="292" />
    <line class="ql-flood" x1="28" y1="274" x2="612" y2="274" />
    <text class="ql-tick" x="36" y="268">2014 flood</text>
    <rect class="ql-mass" x="64" y="168" width="512" height="124" />
    ${E(64,168,512,124,14)}
    <rect class="ql-mass" x="104" y="116" width="432" height="52" />
    <line class="ql-fine" x1="104" y1="142" x2="536" y2="142" />
    <rect class="ql-void" x="292" y="220" width="40" height="72" />
    <rect class="ql-void" x="110" y="196" width="36" height="48" />
    <rect class="ql-void" x="168" y="196" width="36" height="48" />
    <rect class="ql-void" x="436" y="196" width="36" height="48" />
    <rect class="ql-void" x="494" y="196" width="36" height="48" />
    <line class="ql-fine" x1="64" y1="308" x2="576" y2="308" />
    <line class="ql-fine" x1="64" y1="302" x2="64" y2="314" />
    <line class="ql-fine" x1="576" y1="302" x2="576" y2="314" />
    <text class="ql-tick" x="304" y="326">32 m</text>
    <polyline class="ql-fine" points="590,46 590,22" />
    <polygon class="ql-arrow" points="590,16 585,26 595,26" />
    <text class="ql-tick" x="600" y="28">N</text>
  `}function rt(){return`
    <line class="ql-ground" x1="28" y1="300" x2="612" y2="300" />
    <polyline class="ql-mass" points="40,300 40,196 150,112 260,196 260,300" />
    ${E(40,196,220,104,16)}
    <rect class="ql-void" x="78" y="228" width="28" height="72" />
    <rect class="ql-void" x="196" y="214" width="28" height="36" />
    <line class="ql-fine" x1="260" y1="286" x2="380" y2="286" />
    <text class="ql-tick" x="286" y="278">court</text>
    <polyline class="ql-mass" points="380,300 380,196 490,112 600,196 600,300" />
    ${E(380,196,220,104,16)}
    <rect class="ql-void" x="418" y="228" width="28" height="72" />
    <rect class="ql-void" x="536" y="214" width="28" height="36" />
    <polyline class="ql-fine" points="590,46 590,22" />
    <polygon class="ql-arrow" points="590,16 585,26 595,26" />
    <text class="ql-tick" x="600" y="28">N</text>
  `}function at(){return`
    <line class="ql-flood" x1="28" y1="300" x2="612" y2="300" />
    <text class="ql-tick" x="36" y="292">cut</text>
    <line class="ql-fine" x1="78" y1="118" x2="78" y2="300" />
    <line class="ql-fine" x1="70" y1="140" x2="86" y2="140" />
    <line class="ql-fine" x1="70" y1="168" x2="86" y2="168" />
    <line class="ql-fine" x1="70" y1="196" x2="86" y2="196" />
    <line class="ql-fine" x1="70" y1="224" x2="86" y2="224" />
    <line class="ql-fine" x1="70" y1="252" x2="86" y2="252" />
    <text class="ql-tick" x="36" y="112">gauge</text>
    <line class="ql-fine" x1="168" y1="214" x2="168" y2="300" />
    <line class="ql-fine" x1="300" y1="214" x2="300" y2="300" />
    <line class="ql-fine" x1="432" y1="214" x2="432" y2="300" />
    <line class="ql-fine" x1="548" y1="214" x2="548" y2="300" />
    <polygon class="ql-mass" points="140,214 140,150 560,112 560,214" />
    <line class="ql-fine" x1="180" y1="158" x2="180" y2="214" />
    <rect class="ql-void" x="320" y="168" width="64" height="46" />
    <polyline class="ql-fine" points="590,46 590,22" />
    <polygon class="ql-arrow" points="590,16 585,26 595,26" />
    <text class="ql-tick" x="600" y="28">N</text>
  `}function nt(){const e=[];let t=250,s=292;for(let i=0;i<8;i+=1){const o=i%2===0?328:292;e.push(`<polyline class="ql-fine" points="${s},${t} ${o},${t} ${o},${t-18}" />`),t-=18,s=o}return`
    <line class="ql-ground" x1="28" y1="300" x2="612" y2="300" />
    <rect class="ql-mass" x="210" y="36" width="220" height="264" />
    ${E(210,36,78,264,12)}
    ${E(352,36,78,264,12)}
    <rect class="ql-void" x="288" y="64" width="64" height="220" />
    ${e.join("")}
    <rect class="ql-void" x="230" y="80" width="28" height="22" />
    <rect class="ql-void" x="230" y="140" width="28" height="22" />
    <rect class="ql-void" x="382" y="100" width="28" height="22" />
    <rect class="ql-void" x="382" y="180" width="28" height="22" />
    <text class="ql-tick" x="292" y="328">light well</text>
    <polyline class="ql-fine" points="590,46 590,22" />
    <polygon class="ql-arrow" points="590,16 585,26 595,26" />
    <text class="ql-tick" x="600" y="28">N</text>
  `}function dt(e){let t="";switch(e.id){case"lock-library":t=ot();break;case"reed-court":t=rt();break;case"gauge-house":t=at();break;case"mill-stair":t=nt();break;default:t=e.id}return ue("ql-elev-title",e.elevationTitle,e.elevationDesc,t,"0 0 640 360")}function ct(e){const{floors:t,roof:s,feature:i,floodM:o}=e.section,r=328,l=118,n=250,c=i==="court"||i==="well"?48:0,b=i==="piles"?Math.max(o,.6)*w:0,d=[];if(d.push(`<line class="ql-ground" x1="24" y1="${r}" x2="500" y2="${r}" />`),d.push(`<text class="ql-tick" x="24" y="${r+18}">datum 0.00 · ${w} px/m</text>`),o>0){const u=r-o*w;d.push(`<line class="ql-flood" x1="24" y1="${u}" x2="430" y2="${u}" />`)}const f=r-b-1.7*w;if(d.push(`<line class="ql-fine" x1="78" y1="${r-b}" x2="78" y2="${f}" />`),d.push(`<line class="ql-fine" x1="72" y1="${f}" x2="84" y2="${f}" />`),d.push(`<text class="ql-tick" x="36" y="${f+4}">1.7</text>`),i==="piles"){const u=r-b;for(const p of[l+22,l+n/2,l+n-22])d.push(`<line class="ql-fine" x1="${p}" y1="${u}" x2="${p}" y2="${r}" />`)}let O=r-b;const U=[];t.forEach(u=>{const p=u.heightM*w,g=O-p,M=u.void?"ql-void":"ql-mass";if(c>0){const S=(n-c)/2;d.push(`<rect class="${M}" x="${l}" y="${g}" width="${S}" height="${p}" />`),d.push(`<rect class="${M}" x="${l+S+c}" y="${g}" width="${S}" height="${p}" />`),p>22&&d.push(`<text class="ql-tick" x="${l+6}" y="${g+15}">${a(u.short)}</text>`)}else d.push(`<rect class="${M}" x="${l}" y="${g}" width="${n}" height="${p}" />`),p>22&&d.push(`<text class="ql-tick" x="${l+8}" y="${g+16}">${a(u.short)} · ${u.heightM.toFixed(1)} m</text>`);U.push(g+p/2),O=g});const h=O;if(i==="court"&&s==="gable"){const u=(n-c)/2,p=l+u+c;d.push(`<polyline class="ql-mass" points="${l},${h} ${l+u/2},${h-28} ${l+u},${h}" />`),d.push(`<polyline class="ql-mass" points="${p},${h} ${p+u/2},${h-28} ${p+u},${h}" />`)}else if(s==="gable")d.push(`<polyline class="ql-mass" points="${l},${h} ${l+n/2},${h-34} ${l+n},${h}" />`);else if(s==="shed")d.push(`<polyline class="ql-mass" points="${l},${h} ${l},${h-6} ${l+n},${h-32} ${l+n},${h}" />`);else if(s==="clerestory")d.push(`<rect class="ql-mass" x="${l+24}" y="${h-36}" width="${n-48}" height="36" />`);else if(i==="well"){const u=(n-c)/2;d.push(`<line class="ql-mass" x1="${l}" y1="${h}" x2="${l+n}" y2="${h}" />`),d.push(`<line class="ql-fine" x1="${l+u}" y1="${h}" x2="${l+u+c}" y2="${h-10}" />`)}else d.push(`<line class="ql-mass" x1="${l}" y1="${h}" x2="${l+n}" y2="${h}" />`);const fe=r-o*w,ge=r-b/2,me=(r-b+h)/2,z=l+n+36,X=[],be=u=>{let p=u;for(const g of X)Math.abs(g-p)<16&&(p=g+20);return X.push(p),p};return e.section.callouts.forEach((u,p)=>{const g=U[u.floor??0],M=u.anchor==="floor"?g??h:u.anchor==="flood"?fe:u.anchor==="piles"?ge:u.anchor==="gap"?me:h-18,S=be(M);d.push(`<circle class="ql-marker" cx="${z}" cy="${S}" r="9" />`),d.push(`<text class="ql-marker-num" x="${z}" y="${S+4}" text-anchor="middle">${p+1}</text>`)}),ue("ql-sect-title",`Section through ${e.name}`,`Section diagram at ${w} px/m with numbered callouts.`,d.join(""),"0 0 520 360")}const ut=[{id:"all",label:"All sheets"},{id:"civic",label:"Civic"},{id:"housing",label:"Housing"},{id:"pavilion",label:"Pavilion"},{id:"workplace",label:"Workplace"}];function q(e,t){const s=e.find(i=>i.field===t);return s?`<p class="ql-error" id="ql-err-${t}">${a(s.message)}</p>`:""}function $(e,t){return e.some(s=>s.field===t)?' aria-invalid="true"':""}function x(e,t,s){const i=[];return s&&i.push(s),e.some(o=>o.field===t)&&i.push(`ql-err-${t}`),i.length>0?` aria-describedby="${i.join(" ")}"`:""}function T(e,t){return e.map(s=>{const i=s.id===t?" selected":"";return`<option value="${s.id}"${i}>${a(s.label)}</option>`}).join("")}function he(e,t){return e?`
    <p class="ql-verdict ql-verdict-${e.verdict}">${a(e.verdictText)}</p>
    <dl class="ql-metrics">
      <div>
        <dt>Footprint</dt>
        <dd class="ql-figure">${a(v(e.footprintM2))}</dd>
      </div>
      <div>
        <dt>Gross internal</dt>
        <dd class="ql-figure">${a(v(e.giaM2))}</dd>
      </div>
      <div>
        <dt>Coverage</dt>
        <dd>${a(je(e.effectiveCoverage))} of the plot</dd>
      </div>
      <div>
        <dt>Study fee</dt>
        <dd class="ql-figure">${a(ce(e.feeAm))}</dd>
      </div>
      <div class="ql-span">
        <dt>Structure</dt>
        <dd>${a(e.structure)}</dd>
      </div>
      <div class="ql-span">
        <dt>Foundation</dt>
        <dd>${a(e.foundation)}</dd>
      </div>
      <div class="ql-span">
        <dt>Daylight</dt>
        <dd>${a(e.daylight)}</dd>
      </div>
      <div class="ql-span">
        <dt>Flood stance</dt>
        <dd>${a(e.flood)}</dd>
      </div>
    </dl>
    <p class="ql-hint">Study fee in AM.</p>
  `:`<p class="ql-reading-empty">${a(t??"The desk is waiting for a plot area.")}</p>`}function ht(){return`<svg class="ql-mark" viewBox="0 0 36 36" aria-hidden="true">
    <rect class="ql-mark-frame" x="1.5" y="1.5" width="33" height="33"></rect>
    <path class="ql-mark-line" d="M9 27 V11 H26"></path>
    <path class="ql-mark-tick" d="M9 19 H15 M18 11 V17"></path>
  </svg>`}function se(e,t){return`<article class="ql-compare-card">
    <p class="ql-kicker">${a(t)} · Sheet ${a(e.sheet)}</p>
    <h3>${a(e.name)}</h3>
    <dl class="ql-meta">
      <div><dt>Year</dt><dd>${e.year}</dd></div>
      <div><dt>Program</dt><dd>${a(e.programLabel)}</dd></div>
      <div><dt>Area</dt><dd>${a(v(e.areaM2))}</dd></div>
      <div><dt>Storeys</dt><dd>${e.storeys}</dd></div>
      <div><dt>Client</dt><dd>${a(e.client)}</dd></div>
      <div><dt>Place</dt><dd>${a(e.place)}</dd></div>
      <div><dt>Structure</dt><dd>${a(e.structureNote)}</dd></div>
      <div><dt>Flood</dt><dd>${a(e.floodNote)}</dd></div>
      <div><dt>Primary material</dt><dd>${a(e.primaryMaterial)}</dd></div>
    </dl>
  </article>`}function pt(e){return`<div class="ql-materials">${ye.map(t=>{const s=e.materialIds.includes(t.id);return`<article class="ql-material">
      <div class="ql-swatch"${/^#[0-9A-Fa-f]{6}$/.test(t.hex)?` style="background:${t.hex}"`:""} aria-hidden="true"></div>
      <div>
        <h3>${a(t.name)}</h3>
        <p>${a(t.note)}</p>
        <p class="ql-on-sheet">${s?"On this sheet":"Studio library"}</p>
      </div>
    </article>`}).join("")}</div>`}function ft(e){const t=e.section.callouts.map((s,i)=>`<li><h3><span class="ql-num">${i+1}</span> ${a(s.title)}</h3><p>${a(s.detail)}</p></li>`).join("");return`<div class="ql-section-layout">
    <figure class="ql-figure">
      ${ct(e)}
      <figcaption>${w} px/m scale; numbered callouts.</figcaption>
    </figure>
    <ol class="ql-callouts">${t}</ol>
  </div>`}function gt(e){return e.visible.length===0?`<div class="ql-empty" role="status">
      <p>No sheet in this exhibition uses that program.</p>
      <button class="ql-btn" type="button" data-action="filter" data-filter="all">Show all sheets</button>
    </div>`:`<div class="ql-index" id="ql-sheet-tabs" role="tablist" aria-label="Exhibition sheets">${e.visible.map(s=>{const i=s.id===e.active.id;return`<button
        class="ql-card"
        type="button"
        role="tab"
        id="ql-tab-${s.id}"
        aria-controls="ql-wall"
        aria-selected="${i?"true":"false"}"
        tabindex="${i?"0":"-1"}"
        data-action="select-project"
        data-project="${s.id}"
      >
        <span class="ql-card-no">Sheet ${a(s.sheet)}</span>
        <span class="ql-card-name">${a(s.name)}</span>
        <span class="ql-card-meta">${s.year} · ${a(s.programLabel)}</span>
        ${lt(s.id)}
        <span class="ql-card-open">Inspect sheet</span>
      </button>`}).join("")}</div>`}function ie(e,t,s){return e?`<button class="ql-seq" type="button" data-action="select-project" data-stay="wall" data-project="${e.id}">
    <span class="ql-kicker">${t}</span>
    <span class="ql-seq-name">${a(e.name)}</span>
    <span class="ql-card-meta">${e.year} · ${a(e.place)}</span>
  </button>`:`<p class="ql-seq ql-seq-end">${s}</p>`}function mt(e){if(!e.visible.some(l=>l.id===e.active.id))return"";const t=e.active,s=e.visible.findIndex(l=>l.id===t.id),i=s>0?e.visible[s-1]:void 0,o=s>=0&&s<e.visible.length-1?e.visible[s+1]:void 0,r=`${String(s+1).padStart(2,"0")} / ${String(e.visible.length).padStart(2,"0")}`;return`<div role="tabpanel" id="ql-wall" aria-labelledby="ql-tab-${t.id}" class="ql-block">
    <div class="ql-wall">
      <figure class="ql-figure ql-wall-draw">
        ${dt(t)}
        <figcaption>${a(t.place)}.</figcaption>
      </figure>
      <div class="ql-wall-copy">
        <p class="ql-kicker">Sheet ${a(t.sheet)} · ${t.year} · ${r}</p>
        <h2 id="ql-project-title" tabindex="-1">${a(t.name)}</h2>
        <p class="ql-lede">${a(t.summary)}</p>
        <p class="ql-kicker">Sheet record</p>
        <dl class="ql-meta">
          <div><dt>Program</dt><dd>${a(t.programLabel)}</dd></div>
          <div><dt>Area</dt><dd>${a(v(t.areaM2))}</dd></div>
          <div><dt>Storeys</dt><dd>${t.storeys}</dd></div>
          <div><dt>Client</dt><dd>${a(t.client)}</dd></div>
          <div><dt>Place</dt><dd>${a(t.place)}</dd></div>
        </dl>
        <div class="ql-actions">
          <button class="ql-btn" type="button" id="ql-open-sheet" data-action="open-sheet">Open full sheet</button>
        </div>
      </div>
    </div>
    <nav class="ql-sequence" aria-label="Adjacent sheets">
      ${ie(i,"Previous sheet","First sheet")}
      ${ie(o,"Next sheet","Last sheet")}
    </nav>
  </div>`}function bt(){return`<div class="ql-studio-plates">
    <figure class="ql-study-plate">
      <img
        class="ql-study-img"
        src="${Je}"
        alt="Daylight interior study of an unpainted pale lime-brick reading hall with white-oak louver clerestory, chalk plaster, honed limestone floor, and open courtyard."
        width="960"
        height="717"
        loading="lazy"
        decoding="async"
      />
      <figcaption class="ql-plate-caption">
        <span class="ql-kicker">Plate A · Lime brick &amp; oak clerestory</span>
      </figcaption>
    </figure>
    <figure class="ql-study-plate">
      <img
        class="ql-study-img"
        src="${Ze}"
        alt="Architect's studio bench showing a basswood structural section model beside pale lime brick, slate-cut stone, folded sheet copper, cork acoustic tile, and board-marked concrete."
        width="960"
        height="717"
        loading="lazy"
        decoding="async"
      />
      <figcaption class="ql-plate-caption">
        <span class="ql-kicker">Plate B · Section model &amp; materials</span>
      </figcaption>
    </figure>
  </div>`}function vt(e){const t=e.mode==="material",s=t?pt(e.active):ft(e.active),i=t?"Highlighted swatches appear on the open sheet.":"Common 18 px/m datum, flood, and floor section.";return`<section class="ql-block" id="ql-read" aria-labelledby="ql-read-title">
    <h2 id="ql-read-title">Reading the sheet</h2>
    ${bt()}
    <div class="ql-mode" id="ql-mode-tabs" role="tablist" aria-label="How to read the sheet">
      <button class="ql-mode-tab" type="button" role="tab" id="ql-mode-material" aria-controls="ql-mode-panel" aria-selected="${t?"true":"false"}" tabindex="${t?"0":"-1"}" data-action="set-mode" data-mode="material">Material board</button>
      <button class="ql-mode-tab" type="button" role="tab" id="ql-mode-section" aria-controls="ql-mode-panel" aria-selected="${t?"false":"true"}" tabindex="${t?"-1":"0"}" data-action="set-mode" data-mode="section">Section drawing</button>
    </div>
    <div role="tabpanel" id="ql-mode-panel" aria-labelledby="ql-mode-${e.mode}" class="ql-panel">
      <p class="ql-lede">${i}</p>
      ${s}
    </div>
  </section>`}function qt(e){return`<section class="ql-block" id="ql-beside" aria-labelledby="ql-beside-title">
    <div class="ql-compare-head">
      <h2 id="ql-beside-title">Set beside</h2>
      <div class="ql-field">
        <label class="ql-label" for="ql-beside-select">Second sheet</label>
        <select id="ql-beside-select">${y.filter(s=>s.id!==e.active.id).map(s=>{const i=s.id===e.beside.id?" selected":"";return`<option value="${s.id}"${i}>${a(s.sheet)} ${a(s.name)}</option>`}).join("")}</select>
      </div>
    </div>
    <p class="ql-lede">Compare two monographs side by side.</p>
    <div class="ql-compare-grid">
      ${se(e.active,"Open")}
      ${se(e.beside,"Beside")}
    </div>
  </section>`}function yt(e){const{draft:t,errors:s}=e,i=D(t.plot),o=i===null?"Waiting for a whole number of metres.":v(i),r=i===null?"1800":String(i),l=[1,2,3,4,5,6].map(d=>{const f=t.storeys===String(d)?" checked":"";return`<label class="ql-segment">
        <input type="radio" name="storeys" id="ql-storeys-${d}" value="${d}"${f} />
        <span>${d}</span>
      </label>`}).join(""),n=s.map(d=>`<li><a href="#ql-${d.field==="storeys"?"storeys":d.field}">${a(d.message)}</a></li>`).join(""),c=s.length>0?`<div class="ql-alert" id="ql-errors" role="alert" tabindex="-1">
          <p>The brief needs a few fixes before a code can be issued.</p>
          <ul>${n}</ul>
        </div>`:"",b=e.result?`<div class="ql-status">
        <p>Reference <strong>${a(e.result.inquiryCode)}</strong> generated locally.</p>
        <button class="ql-btn ql-btn-quiet" type="button" id="ql-open-desk" data-action="open-desk">Open desk copy</button>
      </div>`:"";return`<section class="ql-block" id="ql-brief" aria-labelledby="ql-brief-title">
    <h2 id="ql-brief-title">Desk brief</h2>
    <p class="ql-lede">Enter plot and program parameters to test site feasibility.</p>
    ${c}
    <div class="ql-brief-layout">
      <form id="ql-brief-form" novalidate>
        <div class="ql-form-grid">
          <div class="ql-field">
            <label class="ql-label" for="ql-correspondent">Correspondent</label>
            <input id="ql-correspondent" name="correspondent" type="text" autocomplete="name" maxlength="60" required aria-required="true" placeholder="Ned Carrick" value="${a(t.correspondent)}"${$(s,"correspondent")}${x(s,"correspondent")} />
            ${q(s,"correspondent")}
          </div>
          <div class="ql-field">
            <label class="ql-label" for="ql-site">Site name</label>
            <input id="ql-site" name="site" type="text" autocomplete="off" maxlength="80" required aria-required="true" placeholder="Ropewalk margin" value="${a(t.site)}"${$(s,"site")}${x(s,"site")} />
            ${q(s,"site")}
          </div>
          <div class="ql-field ql-span">
            <label class="ql-label" for="ql-plot">Plot area</label>
            <div class="ql-plot-row">
              <input id="ql-plot-range" type="range" min="80" max="12000" step="10" value="${r}" aria-label="Plot area slider" aria-valuemin="80" aria-valuemax="12000" aria-valuenow="${r}" aria-valuetext="${r} square metres" />
              <input id="ql-plot" name="plot" type="number" inputmode="numeric" min="80" max="12000" step="1" required aria-required="true" value="${a(t.plot)}"${$(s,"plot")}${x(s,"plot","ql-plot-hint")} />
            </div>
            <p class="ql-hint" id="ql-plot-hint">80 to 12,000 m². Slider steps by 10 m².</p>
            <p class="ql-plot-readout" id="ql-plot-readout">${a(o)}</p>
            ${q(s,"plot")}
          </div>
          <div class="ql-field">
            <label class="ql-label" for="ql-program">Program</label>
            <select id="ql-program" name="program"${$(s,"program")}${x(s,"program","ql-program-note")}>
              ${T(Q,t.program)}
            </select>
            <p class="ql-hint" id="ql-program-note">${a(L(Q,t.program))}</p>
            ${q(s,"program")}
          </div>
          <fieldset class="ql-field" id="ql-storeys">
            <legend>Storeys</legend>
            <div class="ql-segments">${l}</div>
            ${q(s,"storeys")}
          </fieldset>
          <div class="ql-field">
            <label class="ql-label" for="ql-slope">Slope</label>
            <select id="ql-slope" name="slope"${$(s,"slope")}${x(s,"slope","ql-slope-note")}>
              ${T(j,t.slope)}
            </select>
            <p class="ql-hint" id="ql-slope-note">${a(L(j,t.slope))}</p>
            ${q(s,"slope")}
          </div>
          <div class="ql-field">
            <label class="ql-label" for="ql-canal">Canal</label>
            <select id="ql-canal" name="canal"${$(s,"canal")}${x(s,"canal","ql-canal-note")}>
              ${T(V,t.canal)}
            </select>
            <p class="ql-hint" id="ql-canal-note">${a(L(V,t.canal))}</p>
            ${q(s,"canal")}
          </div>
          <div class="ql-field ql-span">
            <label class="ql-label" for="ql-budget">Budget band</label>
            <select id="ql-budget" name="budget"${$(s,"budget")}${x(s,"budget","ql-budget-note")}>
              ${T(J,t.budget)}
            </select>
            <p class="ql-hint" id="ql-budget-note">${a(L(J,t.budget))}</p>
            ${q(s,"budget")}
          </div>
          <div class="ql-field ql-span">
            <label class="ql-label" for="ql-note">Site constraint</label>
            <textarea id="ql-note" name="note" maxlength="${R}" rows="4" placeholder="Keep a planted margin."${$(s,"note")}${x(s,"note","ql-note-hint")}>${a(t.note)}</textarea>
            <p class="ql-hint" id="ql-note-hint"><span id="ql-note-count">${t.note.length} / ${R}</span> Optional.</p>
            ${q(s,"note")}
          </div>
        </div>
        <div class="ql-actions">
          <button class="ql-btn" type="submit" id="ql-submit">File brief</button>
          <button class="ql-btn ql-btn-quiet" type="button" data-action="fill-sample">Fill sample</button>
          <button class="ql-btn ql-btn-quiet" type="button" data-action="clear-brief">Clear</button>
        </div>
      </form>
      <div class="ql-reading" id="ql-reading" aria-live="off">${he(e.reading,e.readingMessage)}</div>
    </div>
    ${b}
    <details class="ql-details">
      <summary>Calculation assumptions</summary>
      <div class="ql-details-body">
        <ul>
          <li>Base coverage: civic ${C.civic}, housing ${C.housing}, pavilion ${C.pavilion}, workplace ${C.workplace}.</li>
          <li>Slope factors: level ${I.level}, gentle ${I.gentle}, steep ${I.steep}.</li>
          <li>Canal factors: none ${P.none}, setback ${P.setback}, on the cut ${P["on-cut"]}.</li>
          <li>Footprint = plot area × coverage × slope × canal factor, rounded to the nearest m².</li>
          <li>Gross internal area = footprint × storeys × ${oe}, rounded to the nearest m².</li>
          <li>Footprints under ${re} m² fall outside scope; gross areas over ${k(ae)} m² require a larger team.</li>
          <li>Steep canal-cut sites are held pending site survey.</li>
          <li>Study fee: flat ${k(A.study)} AM, or base ${k(A.under)} / ${k(A.mid)} / ${k(A.above)} AM plus ${N.under} / ${N.mid} / ${N.above} AM per m² GIA, rounded to ${k(500)} AM.</li>
          <li>QLA-07 reference code generated locally.</li>
        </ul>
      </div>
    </details>
  </section>`}function $t(e){const t=e.active,s=t.refused.map(l=>`<li>${a(l)}</li>`).join(""),i=t.essay.map(l=>`<p>${a(l)}</p>`).join(""),o=`<dialog id="sheet-dialog" class="ql-dialog" closedby="closerequest" aria-labelledby="sheet-dialog-title">
    <div class="ql-dialog-head">
      <h2 id="sheet-dialog-title" tabindex="-1">${a(t.name)}</h2>
      <form method="dialog"><button class="ql-btn ql-btn-quiet" type="submit">Close</button></form>
    </div>
    <div class="ql-dialog-body">
      <p class="ql-kicker">Sheet ${a(t.sheet)} · ${t.year} · ${a(t.programLabel)}</p>
      ${i}
      <h3>Site restraints</h3>
      <ul>${s}</ul>
      <dl class="ql-meta">
        <div><dt>Client</dt><dd>${a(t.client)}</dd></div>
        <div><dt>Place</dt><dd>${a(t.place)}</dd></div>
      </dl>
    </div>
  </dialog>`,r=e.result?`<dialog id="desk-dialog" class="ql-dialog" closedby="closerequest" aria-labelledby="desk-dialog-title">
        <div class="ql-dialog-head">
          <h2 id="desk-dialog-title" tabindex="-1">Desk copy</h2>
          <form method="dialog"><button class="ql-btn ql-btn-quiet" type="submit">Close</button></form>
        </div>
        <div class="ql-dialog-body">
          <p class="ql-kicker">Local inquiry reference</p>
          <p class="ql-code" id="ql-code-text">${a(e.result.inquiryCode)}</p>
          <p>Saved locally in your browser; nothing is transmitted or billed.</p>
          <dl class="ql-meta">
            <div><dt>Correspondent</dt><dd>${a(e.result.correspondent)}</dd></div>
            <div><dt>Site</dt><dd>${a(e.result.site)}</dd></div>
            <div><dt>Plot</dt><dd>${a(v(e.result.plotM2))}</dd></div>
            <div><dt>Footprint</dt><dd>${a(v(e.result.footprintM2))}</dd></div>
            <div><dt>Gross internal</dt><dd>${a(v(e.result.giaM2))}</dd></div>
            <div><dt>Fee</dt><dd>${a(ce(e.result.feeAm))}</dd></div>
            <div><dt>Stance</dt><dd>${a(e.result.verdictText)}</dd></div>
          </dl>
          ${e.result.note?`<p><strong>Constraint.</strong> ${a(e.result.note)}</p>`:""}
          <div class="ql-actions">
            <button class="ql-btn" type="button" id="ql-copy" data-action="copy-code">Copy code</button>
          </div>
          <p id="ql-copy-status" role="status"></p>
        </div>
      </dialog>`:"";return o+r}function xt(e){const t=e.theme==="night",s=e.visible.length,i=`${s} ${s===1?"sheet":"sheets"} shown.`,o=e.visible.length>0?'<a href="#ql-wall">Elevation</a>':"",r=ut.map(l=>{const n=l.id===e.filter;return`<button class="ql-filter" type="button" id="ql-filter-${l.id}" data-action="filter" data-filter="${l.id}" aria-pressed="${n?"true":"false"}">${a(l.label)}</button>`}).join("");return`
    <div class="ql-page">
      <header class="ql-mast">
        <div class="ql-brand">
          ${ht()}
          <div>
            <p class="ql-brand-name">Quarry Line Atelier</p>
            <p class="ql-brand-place">West Cut · Canal architecture</p>
          </div>
        </div>
        <div class="ql-mast-center">
          <p class="ql-kicker">Exhibition 07</p>
          <p class="ql-mast-line">Canal Rooms</p>
        </div>
        <div class="ql-mast-actions">
          <button class="ql-btn ql-btn-quiet" type="button" id="ql-theme" data-action="theme" aria-pressed="${t?"true":"false"}">${t?"Day lighting":"Night lighting"}</button>
        </div>
      </header>
      <main>
        <header class="ql-hero">
          <div class="ql-hero-grid">
            <div class="ql-hero-copy">
              <p class="ql-kicker">Exhibition 07 · Architectural monographs</p>
              <h1 id="ql-headline" class="ql-display">Canal Rooms</h1>
              <p class="ql-lede">Four canal-edge architectural studies with elevations, common-scale sections, a material library, and site feasibility.</p>
              <p class="ql-hero-facts">
                <span>4 monographs</span>
                <span>18 px/m section scale</span>
              </p>
            </div>
            <figure class="ql-hero-plate">
              <img
                class="ql-hero-img"
                src="${Ve}"
                alt="Daylight architectural view of a quarry-stone and pale canal-lime brick pavilion along a calm canal towpath with an oak timber clerestory roof and standing-seam copper eaves."
                width="1280"
                height="714"
                fetchpriority="high"
              />
              <figcaption class="ql-plate-caption">
                <span class="ql-kicker">Plate 07.0 · Canal pavilion study</span>
              </figcaption>
            </figure>
          </div>
        </header>
        <nav class="ql-running" id="ql-running" aria-label="Exhibition sections">
          <a href="#ql-index">Sheet index</a>
          ${o}
          <a href="#ql-read">Reading</a>
          <a href="#ql-beside">Set beside</a>
          <a href="#ql-brief">Desk brief</a>
        </nav>
        <section class="ql-block" id="ql-index" aria-labelledby="ql-index-title">
          <div class="ql-section-head">
            <h2 id="ql-index-title">Sheet index</h2>
            <p id="ql-sheet-count">${i}</p>
          </div>
          <div class="ql-filters" role="group" aria-label="Filter sheets by program">${r}</div>
          ${gt(e)}
        </section>
        ${mt(e)}
        ${vt(e)}
        ${qt(e)}
        ${yt(e)}
      </main>
      <footer class="ql-foot">
        <p>Quarry Line Atelier is a sample architectural showcase; all projects, study fees (AM), and brief references stay in your browser.</p>
      </footer>
      ${$t(e)}
    </div>
  `}const G=["material","section"];function wt(e){return e==="all"||F(e)}function kt(e){return e==="material"||e==="section"}function le(e){return y.some(t=>t.id===e)}class St{constructor(t){m(this,"theme","day");m(this,"filter","all");m(this,"activeId","lock-library");m(this,"mode","section");m(this,"besideId","reed-court");m(this,"draft",Z());m(this,"errors",[]);m(this,"result",null);m(this,"pending",null);m(this,"deskReturn","#ql-submit");m(this,"unbindSections",null);this.root=t,this.root.addEventListener("click",s=>{this.onClick(s)}),this.render({restoreFocus:!1})}visible(){return Se(this.filter)}active(){return B(this.activeId)??y[0]}beside(){const t=B(this.besideId);return t&&t.id!==this.activeId?t:y.find(s=>s.id!==this.activeId)??y[0]}ensurePair(){const t=this.visible();if(!t.some(s=>s.id===this.activeId)){const s=t[0];s&&(this.activeId=s.id)}if(this.besideId===this.activeId){const s=y.find(i=>i.id!==this.activeId);s&&(this.besideId=s.id)}}announce(t){const s=document.querySelector("#ql-live");s&&(s.textContent="",window.setTimeout(()=>{s.textContent=t},30))}readForm(){const t=this.root.querySelector("#ql-brief-form");if(!t)return;const s=new FormData(t),i=String(s.get("storeys")??this.draft.storeys);this.draft={correspondent:String(s.get("correspondent")??""),site:String(s.get("site")??""),plot:String(s.get("plot")??""),program:String(s.get("program")??""),storeys:i,slope:String(s.get("slope")??""),canal:String(s.get("canal")??""),budget:String(s.get("budget")??""),note:String(s.get("note")??"")}}render(t){var c;(c=this.unbindSections)==null||c.call(this),this.unbindSections=null,this.ensurePair();const s=this.active(),i=this.beside(),o=_(this.draft);this.theme==="night"?document.documentElement.dataset.qlTheme="night":delete document.documentElement.dataset.qlTheme,document.title=`${s.name} — Quarry Line Atelier`;const r=document.activeElement,l=r instanceof HTMLElement?r.id:"",n=r instanceof HTMLInputElement||r instanceof HTMLTextAreaElement?r.selectionStart:null;if(this.root.innerHTML=xt({theme:this.theme,filter:this.filter,visible:this.visible(),active:s,mode:this.mode,beside:i,draft:this.draft,errors:this.errors,result:this.result,reading:o.ok?o.reading:null,readingMessage:o.ok?null:o.message}),this.bindEvents(),t!=null&&t.focus){this.focusControl(t.focus,t.selection??null);return}(t==null?void 0:t.restoreFocus)===!1||!l||this.focusControl(`#${CSS.escape(l)}`,n)}focusControl(t,s){const i=this.root.querySelector(t);i==null||i.focus(),typeof s=="number"&&(i instanceof HTMLInputElement||i instanceof HTMLTextAreaElement)&&i.setSelectionRange(s,s)}bindEvents(){if(this.bindDialog("#sheet-dialog",()=>"#ql-open-sheet"),this.bindDialog("#desk-dialog",()=>this.deskReturn),this.bindSections(),this.bindSheetKeys(),this.bindModeKeys(),this.bindBrief(),this.pending){const t=this.pending;this.pending=null;const s=this.root.querySelector(t==="desk"?"#desk-dialog":"#sheet-dialog"),i=this.root.querySelector(t==="desk"?"#desk-dialog-title":"#sheet-dialog-title");s&&!s.open&&(s.showModal(),i==null||i.focus())}}bindDialog(t,s){const i=this.root.querySelector(t);i&&(Me(i),i.addEventListener("close",()=>{const o=s();window.setTimeout(()=>{var r;(r=this.root.querySelector(o))==null||r.focus()},0)}))}bindSections(){var o;(o=this.unbindSections)==null||o.call(this);const t=this.root.querySelector("#ql-running");if(!t)return;const s=[...t.querySelectorAll('a[href^="#"]')].flatMap(r=>{const l=(r.getAttribute("href")??"").slice(1),n=l?document.getElementById(l):null;return n?[{link:r,node:n}]:[]});if(s.length===0)return;const i=()=>{var n;const r=Math.max(96,window.innerHeight*.28);let l=((n=s[0])==null?void 0:n.node.id)??"";for(const c of s)c.node.getBoundingClientRect().top<=r&&(l=c.node.id);for(const c of s)c.node.id===l?c.link.setAttribute("aria-current","true"):c.link.removeAttribute("aria-current")};i(),window.addEventListener("scroll",i,{passive:!0}),window.addEventListener("resize",i),this.unbindSections=()=>{window.removeEventListener("scroll",i),window.removeEventListener("resize",i)}}bindSheetKeys(){var s;const t=this.visible();(s=this.root.querySelector("#ql-sheet-tabs"))==null||s.addEventListener("keydown",i=>{const o=t.findIndex(n=>n.id===this.activeId),r=te(o,t.length,i.key);if(r===null)return;const l=t[r];l&&(i.preventDefault(),this.activeId=l.id,this.ensurePair(),this.render({focus:`#ql-tab-${l.id}`}),this.announce(`Sheet ${l.sheet}, ${l.name}.`))})}bindModeKeys(){var t;(t=this.root.querySelector("#ql-mode-tabs"))==null||t.addEventListener("keydown",s=>{const i=G.indexOf(this.mode),o=te(i,G.length,s.key);if(o===null)return;const r=G[o];r&&(s.preventDefault(),this.mode=r,this.render({focus:`#ql-mode-${r}`}),this.announce(r==="material"?"Material board.":"Section drawing."))})}bindBrief(){var i,o,r;const t=this.root.querySelector("#ql-plot-range"),s=this.root.querySelector("#ql-plot");t==null||t.addEventListener("input",()=>{this.onPlot(t.value,"range")}),t==null||t.addEventListener("change",()=>{const l=_(this.draft);l.ok&&this.announce(`Footprint ${v(l.reading.footprintM2)}.`)}),s==null||s.addEventListener("input",()=>{this.onPlot(s.value,"number")}),this.bindText("correspondent"),this.bindText("site"),this.bindText("note");for(const l of["#ql-program","#ql-slope","#ql-canal","#ql-budget"])(i=this.root.querySelector(l))==null||i.addEventListener("change",()=>{this.readForm(),this.dropErrors(["program","slope","canal","budget"]),this.render({focus:l})});this.root.querySelectorAll('input[name="storeys"]').forEach(l=>{l.addEventListener("change",()=>{l.checked&&(this.readForm(),this.dropErrors(["storeys"]),this.render({focus:`#ql-storeys-${l.value}`}))})}),(o=this.root.querySelector("#ql-beside-select"))==null||o.addEventListener("change",l=>{const n=l.currentTarget;if(!(n instanceof HTMLSelectElement)||!le(n.value)||n.value===this.activeId)return;this.besideId=n.value;const c=B(n.value);this.render({focus:"#ql-beside-select"}),c&&this.announce(`${c.name} set beside ${this.active().name}.`)}),(r=this.root.querySelector("#ql-brief-form"))==null||r.addEventListener("submit",l=>{l.preventDefault(),this.fileBrief()})}bindText(t){var i;const s=t==="note"?"#ql-note":`#ql-${t}`;(i=this.root.querySelector(s))==null||i.addEventListener("input",o=>{const r=o.currentTarget;if(!(!(r instanceof HTMLInputElement)&&!(r instanceof HTMLTextAreaElement))){if(this.draft[t]=r.value,t==="note"){const l=this.root.querySelector("#ql-note-count");l&&(l.textContent=`${r.value.length} / ${R}`)}this.clearFieldError(t)}})}onPlot(t,s){this.draft.plot=t;const i=this.root.querySelector("#ql-plot-range"),o=this.root.querySelector("#ql-plot");s==="range"&&o&&o.value!==t&&(o.value=t);const r=D(t);s==="number"&&i&&r!==null&&(i.value=String(r)),i&&r!==null&&(i.setAttribute("aria-valuenow",String(r)),i.setAttribute("aria-valuetext",`${r} square metres`));const l=this.root.querySelector("#ql-plot-readout");l&&(l.textContent=r===null?"Waiting for a whole number of metres.":v(r));const n=this.root.querySelector("#ql-reading");if(n){const c=_(this.draft);n.innerHTML=he(c.ok?c.reading:null,c.ok?null:c.message)}this.clearFieldError("plot")}dropErrors(t){this.errors=this.errors.filter(s=>!t.includes(s.field))}clearFieldError(t){var s,i,o;this.errors.some(r=>r.field===t)&&(this.errors=this.errors.filter(r=>r.field!==t),(s=this.root.querySelector(`#ql-err-${t}`))==null||s.remove(),(i=this.root.querySelector(`#ql-${t}`))==null||i.removeAttribute("aria-invalid"),this.errors.length===0&&((o=this.root.querySelector("#ql-errors"))==null||o.remove()))}fileBrief(){this.readForm();const t=Ke(this.draft);if(!t.ok){this.errors=t.errors,this.render({focus:"#ql-errors"}),this.announce("The brief needs a few fixes before a code can be issued.");return}this.errors=[],this.draft={...this.draft,correspondent:t.value.correspondent,site:t.value.site,note:t.value.note,plot:String(t.value.plotM2),storeys:String(t.value.storeys),program:t.value.program,slope:t.value.slope,canal:t.value.canal,budget:t.value.budget},this.result=t.value,this.pending="desk",this.deskReturn="#ql-submit",this.render({restoreFocus:!1}),this.announce(`Inquiry reference ${t.value.inquiryCode} generated locally.`)}onClick(t){var r;const s=t.target;if(!(s instanceof Element))return;const i=s.closest("button");if(!i||!this.root.contains(i))return;const o=i.dataset.action;if(o){if(o==="theme"){this.theme=this.theme==="day"?"night":"day",this.render({focus:"#ql-theme"}),this.announce(this.theme==="night"?"Night lighting enabled.":"Day lighting enabled.");return}if(o==="filter"){const l=i.dataset.filter??"";if(!wt(l))return;this.filter=l,this.ensurePair(),this.render({focus:`#ql-filter-${l}`});const n=this.visible().length;this.announce(`${n} ${n===1?"sheet":"sheets"} shown.`);return}if(o==="select-project"){const l=i.dataset.project??"";if(!le(l))return;this.activeId=l,this.ensurePair();const n=this.active(),c=i.dataset.stay==="wall"?"#ql-project-title":`#ql-tab-${n.id}`;this.render({focus:c}),this.announce(`Sheet ${n.sheet}, ${n.name}.`);return}if(o==="set-mode"){const l=i.dataset.mode??"";if(!kt(l))return;this.mode=l,this.render({focus:`#ql-mode-${l}`}),this.announce(l==="material"?"Material board.":"Section drawing.");return}if(o==="open-sheet"){this.pending="sheet",this.render({restoreFocus:!1});return}if(o==="open-desk"){const l=this.root.querySelector("#desk-dialog");if(!l||l.open)return;this.deskReturn="#ql-open-desk",l.showModal(),(r=this.root.querySelector("#desk-dialog-title"))==null||r.focus();return}if(o==="fill-sample"){this.draft=Ge(),this.errors=[],this.render({focus:"#ql-correspondent"}),this.announce("Sample brief loaded.");return}if(o==="clear-brief"){this.draft=Z(),this.errors=[],this.result=null,this.render({focus:"#ql-correspondent"}),this.announce("Desk brief cleared.");return}o==="copy-code"&&this.copyCode()}}async copyCode(){var i,o;const t=(i=this.result)==null?void 0:i.inquiryCode,s=this.root.querySelector("#ql-copy-status");if(!(!t||!s))try{if(!((o=navigator.clipboard)!=null&&o.writeText))throw new Error("Clipboard API is unavailable in this browser.");await navigator.clipboard.writeText(t),s.textContent="Copied to clipboard."}catch{s.textContent="Unable to copy automatically. Select the code to copy it."}}}const pe=document.querySelector("#app");if(!pe)throw new Error("Quarry Line Atelier mount node #app is missing.");new St(pe);
