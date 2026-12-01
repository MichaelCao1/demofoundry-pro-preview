var ve=Object.defineProperty;var ye=(e,t,s)=>t in e?ve(e,t,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[t]=s;var g=(e,t,s)=>ye(e,typeof t!="symbol"?t+"":t,s);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const o of l.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function s(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function i(a){if(a.ep)return;a.ep=!0;const l=s(a);fetch(a.href,l)}})();const qe=[{id:"canal-lime",name:"Canal lime brick",hex:"#B7A78C",note:"A pale brick the sheet uses for new walls that have to sit beside old canal masonry."},{id:"ropewalk-oak",name:"Ropewalk oak",hex:"#8A5A32",note:"Screens and tables. The name remembers a ropewalk. No timber yard is claimed."},{id:"gauge-copper",name:"Gauge copper",hex:"#8E4E2A",note:"A single roof slope at the gauge landing. Drawn as sheet copper, not as a specification."},{id:"mill-iron",name:"Mill iron",hex:"#3E4654",note:"Handrails and the new stair. The iron is a line weight on the sheet, not a steel grade."},{id:"plaster-chalk",name:"Plaster chalk",hex:"#F3EEE4",note:"Internal plaster, close to the paper of this exhibition. The border keeps the chip visible."},{id:"slate-cut",name:"Slate-cut stone",hex:"#2C3538",note:"Existing mill and toll-house stone. The monograph keeps it and does not re-face it."},{id:"cork-hush",name:"Cork hush",hex:"#C48A52",note:"Floor of the classroom so a lesson can sit above the sound of the lock."},{id:"flax-linen",name:"Flax linen",hex:"#D7CBB4",note:"Acoustic panels in the mill rooms. A finish, not a structural claim."},{id:"board-concrete",name:"Board-marked concrete",hex:"#C5BEB2",note:"The gauge-house walls, with the board marks left as the drawing of the pour."}],$e={id:"lock-library",sheet:"07.1",name:"Lockkeeper's Library",year:2019,program:"civic",programLabel:"Civic reading room",areaM2:640,storeys:2,client:"Marrowford Reading Trust (invented)",place:"Toll house, chainage 12.4, West Cut",summary:"A reading room lifted over a kept river wall, with the flood line drawn as a record.",essay:["The toll house on chainage 12.4 kept its river wall. The studio lifted a new roof clear of that brick so a clerestory could bring north light onto the reading tables without cutting a fresh opening in the flood wall.","The 2014 flood line is drawn on the section as a record. The reading-room floor sits above it. There is no basement. The oak tables are loose, so water that beats the record can move through the room without trapping furniture.","The Marrowford Reading Trust is an invented client. This is a public room in Exhibition 07. It is not a building you can visit, and it is not a claim that a toll house on any real canal was converted."],refused:["Did not raise the towpath.","Did not cut new openings in the river wall.","Did not add a basement under the flood line."],structureNote:"Masonry walls, timber roof, clerestory",floodNote:"Reading floor sits above the 2014 line",primaryMaterial:"Canal lime brick",materialIds:["slate-cut","canal-lime","plaster-chalk","ropewalk-oak"],elevationTitle:"Elevation of Lockkeeper's Library",elevationDesc:"A long masonry room with a clerestory lifted above the old toll-house wall, a door on the towpath, and a dashed flood line.",section:{floors:[{short:"Reading",heightM:4.2},{short:"Gallery",heightM:3.2}],roof:"clerestory",feature:"solid",floodM:.9,callouts:[{title:"Reading room",anchor:"floor",floor:0,detail:"4.2 m to the gallery. Tables are loose and sit above the recorded flood."},{title:"Gallery",anchor:"floor",floor:1,detail:"3.2 m under the clerestory. North light comes in above the old masonry line."},{title:"Flood line",anchor:"flood",detail:"The 2014 line is a record on the sheet, 0.9 m above the towpath datum."},{title:"Clerestory",anchor:"roof",detail:"The new roof lifts clear of the river wall instead of piercing it."}]}},ke={id:"reed-court",sheet:"07.2",name:"Reed Court",year:2022,program:"housing",programLabel:"Courtyard housing",areaM2:2180,storeys:3,client:"West Cut Housing Circle (invented)",place:"Former ropewalk, chainage 14.1, West Cut",summary:"Twelve houses on a ropewalk footprint, sharing one court and one strip of sky.",essay:["Twelve houses occupy the footprint of a ropewalk inland of the West Cut. Each house has a private threshold on the court and a kitchen that looks at the same strip of sky. The court is the plan. The houses are what make the court worth holding.","Oak screens shade the court in the afternoon. The brick is lime, the roof is a pair of gables, and the end houses do not take the canal setback for a private garden. The margin stays planted and shared.","The West Cut Housing Circle is a fictional cooperative. Twelve is the number on the sheet. It is not a planning consent, not a sales list, and not a count of homes you could reserve."],refused:["Did not gate the court.","Did not give the end house the canal setback as a private garden.","Did not paint the lime brick."],structureNote:"Lime-brick crosswall and oak screens",floodNote:"Court sits behind a 6 m planted setback",primaryMaterial:"Ropewalk oak",materialIds:["canal-lime","ropewalk-oak","plaster-chalk","flax-linen"],elevationTitle:"Elevation of Reed Court",elevationDesc:"Two gabled wings with an open court between them and a low wall on the towpath side.",section:{floors:[{short:"Threshold",heightM:2.6},{short:"Living",heightM:2.8},{short:"Sleeping",heightM:2.6}],roof:"gable",feature:"court",floodM:0,callouts:[{title:"Threshold",anchor:"floor",floor:0,detail:"2.6 m. The front door faces the court, not a private drive."},{title:"Living",anchor:"floor",floor:1,detail:"2.8 m. The kitchen looks across the court at the opposite eaves."},{title:"Sleeping",anchor:"floor",floor:2,detail:"2.6 m under the gable. Oak screens shade this floor in the afternoon."},{title:"Court",anchor:"gap",detail:"The gap in the section is the shared court. It is not roofed and not gated."}]}},we={id:"gauge-house",sheet:"07.3",name:"The Gauge House",year:2024,program:"pavilion",programLabel:"Pavilion and classroom",areaM2:310,storeys:1,client:"Greywater Schools Compact (invented)",place:"Gauge landing, chainage 9.8, West Cut",summary:"A classroom on piles, with the flood void left open under a single copper slope.",essay:["A single classroom stands on piles where a fabricated schools compact teaches children to read the canal gauge. The ground under the floor is left open. Water that leaves the cut can pass through instead of pushing a wall.","The roof is one copper slope, low toward the towpath, with a north light on the high side so the board is not silhouetted against the water. Cork underfoot keeps the room quiet enough for a lesson beside the lock.","Greywater Schools Compact is not an authority. The Gauge House is a pavilion in the exhibition. The flood void is a diagram of a stance, not an engineered flood model and not a place booked for a class."],refused:["Did not enclose the flood void.","Did not face the classroom south into the glare off the water.","Did not put a plant room on the towpath."],structureNote:"Board-marked concrete on piles, copper shed roof",floodNote:"Inhabited floor raised 600 mm on an open void",primaryMaterial:"Gauge copper",materialIds:["board-concrete","gauge-copper","cork-hush","plaster-chalk"],elevationTitle:"Elevation of the Gauge House",elevationDesc:"A single room raised on piles above the cut, with a shed roof and a gauge staff on the towpath.",section:{floors:[{short:"Classroom",heightM:3.6}],roof:"shed",feature:"piles",floodM:.6,callouts:[{title:"Classroom",anchor:"floor",floor:0,detail:"3.6 m. One room, cork floor, north light on the high side of the slope."},{title:"Piles",anchor:"piles",detail:"The floor is lifted. The void underneath is left open so water can pass."},{title:"Flood void",anchor:"flood",detail:"600 mm to the inhabited floor. This is a drawn stance, not a hydraulic model."},{title:"Copper eaves",anchor:"roof",detail:"The slope falls toward the towpath. The high side is the clerestory."}]}},xe={id:"mill-stair",sheet:"07.4",name:"Mill Stair",year:2021,program:"workplace",programLabel:"Workplace insertion",areaM2:1450,storeys:4,client:"Alden Survey Office (invented)",place:"Mill yard, chainage 15.6, West Cut",summary:"A steel stair turned around a wheel pit that stays open to the sky and is allowed to wet.",essay:["The stone shell of a mill stays. A steel stair turns around the wheel pit, which is left open to the sky and allowed to wet. The survey floors sit above that pit. The project is the stair. The rooms are a reason to climb it.","Linen panels quiet the stone. Iron handrails follow the stair. The sheet does not blast a lift shaft through the wall and does not replace the roof. A person who needs a lift is not served by this monograph, and the sheet says so.","The Alden Survey Office is invented. The stair loads drawn here are a story for the exhibition, not a calculation a builder could use. Nothing in the mill yard is offered as a workplace you can lease."],refused:["Did not fill the wheel pit.","Did not cut a lift shaft through the stone.","Did not replace the existing roof."],structureNote:"Existing stone shell and a new steel stair",floodNote:"Wheel pit may wet; floors above stay dry",primaryMaterial:"Mill iron",materialIds:["slate-cut","mill-iron","flax-linen","ropewalk-oak"],elevationTitle:"Elevation of Mill Stair",elevationDesc:"A tall stone mill with a vertical light slot and a stair zigzagging in the slot.",section:{floors:[{short:"Pit",heightM:4.8,void:!0},{short:"Loom",heightM:3.4},{short:"Survey",heightM:3.2},{short:"Archive",heightM:2.8}],roof:"flat",feature:"well",floodM:1.2,callouts:[{title:"Wheel pit",anchor:"floor",floor:0,detail:"4.8 m of void. It may wet. It is not a basement room."},{title:"Loom floor",anchor:"floor",floor:1,detail:"3.4 m. The first dry floor, looking into the open pit."},{title:"Survey floor",anchor:"floor",floor:2,detail:"3.2 m. Linen panels on the stone. The invented survey office sits here."},{title:"Archive and stair",anchor:"floor",floor:3,detail:"2.8 m under the kept roof. The steel stair turns in the light well."}]}},q=[$e,ke,we,xe];function B(e){return q.find(t=>t.id===e)}function Se(e){return e==="all"?q:q.filter(t=>t.program===e)}function Te(e,t){e.setAttribute("closedby","closerequest");let s=!1,i=!1;const a=d=>{const f=e.getBoundingClientRect();return d.clientX<f.left||d.clientX>f.right||d.clientY<f.top||d.clientY>f.bottom},l=()=>{window.setTimeout(()=>{e.isConnected&&e.open&&e.close()},0)},o=d=>{s=a(d),i=!s},n=d=>{const f=a(d);s&&f&&l(),f||(i=!1),s=!1},c=()=>{s=!1,i=!1},b=d=>{if(d.detail===0){i=!1;return}const f=a(d);if(i){i=!1,f&&d.stopImmediatePropagation();return}f&&e.open&&l()};return e.addEventListener("pointerdown",o),e.addEventListener("pointerup",n),e.addEventListener("pointercancel",c),e.addEventListener("click",b,!0),()=>{e.removeEventListener("pointerdown",o),e.removeEventListener("pointerup",n),e.removeEventListener("pointercancel",c),e.removeEventListener("click",b,!0)}}const Ce=["civic","housing","pavilion","workplace"],Ae=["level","gentle","steep"],Me=["none","setback","on-cut"],Ee=["study","under","mid","above"],Le=80,Ie=12e3,Ne=1,Pe=6,F=280,Fe=2,Re=60,De=2,Oe=80,C={civic:.45,housing:.38,pavilion:.28,workplace:.42},I={level:1,gentle:.92,steep:.78},N={none:1,setback:.86,"on-cut":.72},ae=.84,le=48,re=9e3,A={study:18e3,under:28e3,mid:46e3,above:72e3},P={study:0,under:4,mid:6,above:5},K=500,X=[{id:"civic",label:"Civic reading room",note:"A public room. Coverage starts at 45% so the bank can stay open."},{id:"housing",label:"Courtyard housing",note:"Houses around a court. Coverage starts at 38%."},{id:"pavilion",label:"Pavilion and classroom",note:"A single public room. Coverage starts at 28%."},{id:"workplace",label:"Workplace insertion",note:"Rooms in an existing shell. Coverage starts at 42%."}],j=[{id:"level",label:"Level terrace",note:"No slope reduction. The terrace is treated as buildable."},{id:"gentle",label:"Gentle bank",note:"Coverage is multiplied by 0.92 for a bank the desk can step."},{id:"steep",label:"Steep cut",note:"Coverage is multiplied by 0.78. A steep cut on the canal is held for survey."}],V=[{id:"none",label:"No canal edge",note:"The brief is inland. The desk assumes a dry terrace."},{id:"setback",label:"Set back from the coping",note:"Coverage is multiplied by 0.86 for a 6 m planted margin."},{id:"on-cut",label:"On the cut",note:"Coverage is multiplied by 0.72. The ground storey is floodable."}],J=[{id:"study",label:"Study only",note:"A flat illustrative fee of 18,000 Alden marks. No build is implied."},{id:"under",label:"Build under 2.4 million",note:"Base 28,000 AM plus 4 AM per square metre of gross internal area."},{id:"mid",label:"Build 2.4 to 8 million",note:"Base 46,000 AM plus 6 AM per square metre of gross internal area."},{id:"above",label:"Build above 8 million",note:"Base 72,000 AM plus 5 AM per square metre of gross internal area."}],Be=/^[\p{L}][\p{L}\s.'’-]*$/u,Ge=/^[\p{L}\p{N}][\p{L}\p{N}\s.'’-]*$/u;function R(e){return Ce.includes(e)}function H(e){return Ae.includes(e)}function W(e){return Me.includes(e)}function Y(e){return Ee.includes(e)}function E(e,t){var s;return((s=e.find(i=>i.id===t))==null?void 0:s.note)??""}function Z(){return{correspondent:"",site:"",plot:"1800",program:"civic",storeys:"2",slope:"level",canal:"setback",budget:"study",note:""}}function _e(){return{correspondent:"Ned Carrick",site:"Ropewalk margin",plot:"2400",program:"housing",storeys:"3",slope:"gentle",canal:"setback",budget:"mid",note:"Keep a planted margin. Do not gate the court."}}function He(e){let t=2166136261;const s=e.join("|");for(let a=0;a<s.length;a+=1)t^=s.charCodeAt(a),t=Math.imul(t,16777619);return`QLA-07-${(t>>>0).toString(36).toUpperCase().padStart(6,"0").slice(-6)}`}function D(e){const t=e.trim();if(!/^\d+$/.test(t))return null;const s=Number(t);return!Number.isInteger(s)||s<Le||s>Ie?null:s}function ne(e){if(!/^[1-6]$/.test(e))return null;const t=Number(e);return t<Ne||t>Pe?null:t}function We(e,t){return e==="pavilion"?t===1?"Timber frame, single storey":"Timber frame with a light upper floor":e==="housing"?t>=4?"Lime-brick crosswall and concrete floors":"Lime-brick crosswall and timber floors":e==="workplace"?t>=3?"Steel frame in a masonry shell":"Timber and steel hybrid":t<=2?"Load-bearing masonry and a timber roof":"Masonry walls and concrete floors"}function Ye(e,t){return e==="steep"&&t==="on-cut"?"Stepped raft on piles, inhabited floor 600 mm above the recorded flood":e==="steep"?"Stepped raft following the cut bank":t==="on-cut"?"Pile caps, inhabited floor 600 mm above the recorded flood":t==="setback"?"Trench fill behind a 6 m canal setback":"Strip footing on the assumed gravel terrace"}function Qe(e,t){return e==="housing"?"A shared court, about 1.4 times the eaves height, lights the inner rooms.":e==="pavilion"?"A north clerestory, 900 mm tall, runs the long wall.":e==="workplace"?"A light well, kept open through the floors, stands in for the old wheel pit.":t<=2?"A clerestory sits above the masonry line and faces north.":"A light well, 2.4 m square, drops through the upper floors."}function Ue(e){return e==="on-cut"?"The ground storey is a void or a floodable room. Inhabited floors start at +0.60 m.":e==="setback"?"The building stays 6 m back from the coping. That margin is planted, not floored.":"No canal edge is in this brief. The desk assumes a dry terrace."}function ze(e,t,s,i,a){return e<le?{verdict:"outside",verdictText:"The footprint falls under 48 m². This desk does not take kiosks or shelters."}:t>re?{verdict:"hold",verdictText:"The gross area is past 9,000 m². The exhibition desk would hand this to a larger team."}:s==="steep"&&i==="on-cut"?{verdict:"hold",verdictText:"A steep bank on the cut needs a measured survey before anyone opens a sketchbook."}:a==="study"?{verdict:"proceed",verdictText:"A study only. The desk would open a sketchbook, not a build contract."}:{verdict:"proceed",verdictText:"The brief fits the rooms in this exhibition. A sketch could start from these figures."}}function de(e){const t=C[e.program]*I[e.slope]*N[e.canal],s=Math.round(e.plotM2*t),i=Math.round(s*e.storeys*ae),a=A[e.budget]+P[e.budget]*i,l=Math.round(a/K)*K,o=ze(s,i,e.slope,e.canal,e.budget);return{...e,effectiveCoverage:t,footprintM2:s,giaM2:i,structure:We(e.program,e.storeys),foundation:Ye(e.slope,e.canal),daylight:Qe(e.program,e.storeys),flood:Ue(e.canal),feeAm:l,verdict:o.verdict,verdictText:o.verdictText}}function G(e){const t=D(e.plot),s=ne(e.storeys);return t===null?{ok:!1,message:"Enter a whole plot area from 80 to 12,000 square metres."}:s===null||!R(e.program)||!H(e.slope)||!W(e.canal)||!Y(e.budget)?{ok:!1,message:"Choose a program, a storey count, a slope, a canal stance, and a budget band."}:{ok:!0,reading:de({plotM2:t,storeys:s,program:e.program,slope:e.slope,canal:e.canal,budget:e.budget})}}function ee(e){return e.trim().replace(/\s+/g," ")}function Ke(e){const t=[],s=ee(e.correspondent),i=ee(e.site),a=e.note.trim();(s.length<Fe||s.length>Re||!Be.test(s))&&t.push({field:"correspondent",message:"Write the correspondent as the desk should file it: letters, spaces, apostrophes, or hyphens, 2 to 60 characters."}),(i.length<De||i.length>Oe||!Ge.test(i))&&t.push({field:"site",message:"Name the site in 2 to 80 characters. Letters, numbers, spaces, apostrophes, and hyphens."});const l=D(e.plot);l===null&&t.push({field:"plot",message:"Enter a whole plot area from 80 to 12,000 square metres."}),R(e.program)||t.push({field:"program",message:"Choose a program from the list."});const o=ne(e.storeys);if(o===null&&t.push({field:"storeys",message:"Choose a whole number of storeys from 1 to 6."}),H(e.slope)||t.push({field:"slope",message:"Choose level terrace, gentle bank, or steep cut."}),W(e.canal)||t.push({field:"canal",message:"Choose a canal stance."}),Y(e.budget)||t.push({field:"budget",message:"Choose a budget band. The bands are fictional Alden marks."}),a.length>F&&t.push({field:"note",message:"Keep the constraint to 280 characters."}),t.length>0||l===null||o===null||!R(e.program)||!H(e.slope)||!W(e.canal)||!Y(e.budget))return{ok:!1,errors:t};const n=de({plotM2:l,storeys:o,program:e.program,slope:e.slope,canal:e.canal,budget:e.budget});return{ok:!0,value:{...n,correspondent:s,site:i,note:a,inquiryCode:He(["quarry-line-atelier","exhibition-07",s,i,String(n.plotM2),n.program,String(n.storeys),n.slope,n.canal,n.budget,a,String(n.footprintM2),String(n.giaM2),String(n.feeAm),n.verdict])}}}const Xe=new Intl.NumberFormat("en-GB");function x(e){return Xe.format(e)}function v(e){return`${x(e)} m²`}function ce(e){return`${x(e)} AM`}function je(e){return`${(Math.round(e*1e3)/10).toFixed(1)}%`}function te(e,t,s){if(t<=0)return null;switch(s){case"ArrowRight":return(e+1)%t;case"ArrowLeft":return(e-1+t)%t;case"Home":return 0;case"End":return t-1;default:return null}}const Ve=""+new URL("hero-canal-pavilion-zl8UvN6h.webp",import.meta.url).href,Je=""+new URL("plate-timber-limestone-Cx3R34rh.webp",import.meta.url).href,Ze=""+new URL("plate-quarry-model-DYbzLwjh.webp",import.meta.url).href;function r(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}const w=18;function he(e,t,s,i,a){return`<svg class="ql-svg" viewBox="${a}" role="img" aria-labelledby="${e} ${e}-d">
    <title id="${e}">${r(t)}</title>
    <desc id="${e}-d">${r(s)}</desc>
    ${i}
  </svg>`}function M(e,t,s,i,a){const l=[];for(let o=t+a;o<t+i-2;o+=a)l.push(`<line class="ql-fine" x1="${e}" y1="${o}" x2="${e+s}" y2="${o}" />`);return l.join("")}function et(){return`<svg class="ql-mini" viewBox="0 0 120 64" aria-hidden="true">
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
  </svg>`}function ot(e){switch(e){case"lock-library":return et();case"reed-court":return tt();case"gauge-house":return st();case"mill-stair":return it();default:return e}}function at(){return`
    <line class="ql-ground" x1="28" y1="292" x2="612" y2="292" />
    <line class="ql-flood" x1="28" y1="274" x2="612" y2="274" />
    <text class="ql-tick" x="36" y="268">2014 flood</text>
    <rect class="ql-mass" x="64" y="168" width="512" height="124" />
    ${M(64,168,512,124,14)}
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
    <text class="ql-tick" x="286" y="326">theatrical 32 m</text>
    <polyline class="ql-fine" points="590,46 590,22" />
    <polygon class="ql-arrow" points="590,16 585,26 595,26" />
    <text class="ql-tick" x="600" y="28">N</text>
  `}function lt(){return`
    <line class="ql-ground" x1="28" y1="300" x2="612" y2="300" />
    <polyline class="ql-mass" points="40,300 40,196 150,112 260,196 260,300" />
    ${M(40,196,220,104,16)}
    <rect class="ql-void" x="78" y="228" width="28" height="72" />
    <rect class="ql-void" x="196" y="214" width="28" height="36" />
    <line class="ql-fine" x1="260" y1="286" x2="380" y2="286" />
    <text class="ql-tick" x="286" y="278">court</text>
    <polyline class="ql-mass" points="380,300 380,196 490,112 600,196 600,300" />
    ${M(380,196,220,104,16)}
    <rect class="ql-void" x="418" y="228" width="28" height="72" />
    <rect class="ql-void" x="536" y="214" width="28" height="36" />
    <polyline class="ql-fine" points="590,46 590,22" />
    <polygon class="ql-arrow" points="590,16 585,26 595,26" />
    <text class="ql-tick" x="600" y="28">N</text>
  `}function rt(){return`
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
  `}function nt(){const e=[];let t=250,s=292;for(let i=0;i<8;i+=1){const a=i%2===0?328:292;e.push(`<polyline class="ql-fine" points="${s},${t} ${a},${t} ${a},${t-18}" />`),t-=18,s=a}return`
    <line class="ql-ground" x1="28" y1="300" x2="612" y2="300" />
    <rect class="ql-mass" x="210" y="36" width="220" height="264" />
    ${M(210,36,78,264,12)}
    ${M(352,36,78,264,12)}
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
  `}function dt(e){let t="";switch(e.id){case"lock-library":t=at();break;case"reed-court":t=lt();break;case"gauge-house":t=rt();break;case"mill-stair":t=nt();break;default:t=e.id}return he("ql-elev-title",e.elevationTitle,e.elevationDesc,t,"0 0 640 360")}function ct(e){const{floors:t,roof:s,feature:i,floodM:a}=e.section,l=328,o=118,n=250,c=i==="court"||i==="well"?48:0,b=i==="piles"?Math.max(a,.6)*w:0,d=[];if(d.push(`<line class="ql-ground" x1="24" y1="${l}" x2="500" y2="${l}" />`),d.push(`<text class="ql-tick" x="24" y="${l+18}">datum 0.00 · ${w} px/m</text>`),a>0){const h=l-a*w;d.push(`<line class="ql-flood" x1="24" y1="${h}" x2="430" y2="${h}" />`)}const f=l-b-1.7*w;if(d.push(`<line class="ql-fine" x1="78" y1="${l-b}" x2="78" y2="${f}" />`),d.push(`<line class="ql-fine" x1="72" y1="${f}" x2="84" y2="${f}" />`),d.push(`<text class="ql-tick" x="36" y="${f+4}">1.7</text>`),i==="piles"){const h=l-b;for(const p of[o+22,o+n/2,o+n-22])d.push(`<line class="ql-fine" x1="${p}" y1="${h}" x2="${p}" y2="${l}" />`)}let O=l-b;const Q=[];t.forEach(h=>{const p=h.heightM*w,m=O-p,T=h.void?"ql-void":"ql-mass";if(c>0){const S=(n-c)/2;d.push(`<rect class="${T}" x="${o}" y="${m}" width="${S}" height="${p}" />`),d.push(`<rect class="${T}" x="${o+S+c}" y="${m}" width="${S}" height="${p}" />`),p>22&&d.push(`<text class="ql-tick" x="${o+6}" y="${m+15}">${r(h.short)}</text>`)}else d.push(`<rect class="${T}" x="${o}" y="${m}" width="${n}" height="${p}" />`),p>22&&d.push(`<text class="ql-tick" x="${o+8}" y="${m+16}">${r(h.short)} · ${h.heightM.toFixed(1)} m</text>`);Q.push(m+p/2),O=m});const u=O;if(i==="court"&&s==="gable"){const h=(n-c)/2,p=o+h+c;d.push(`<polyline class="ql-mass" points="${o},${u} ${o+h/2},${u-28} ${o+h},${u}" />`),d.push(`<polyline class="ql-mass" points="${p},${u} ${p+h/2},${u-28} ${p+h},${u}" />`)}else if(s==="gable")d.push(`<polyline class="ql-mass" points="${o},${u} ${o+n/2},${u-34} ${o+n},${u}" />`);else if(s==="shed")d.push(`<polyline class="ql-mass" points="${o},${u} ${o},${u-6} ${o+n},${u-32} ${o+n},${u}" />`);else if(s==="clerestory")d.push(`<rect class="ql-mass" x="${o+24}" y="${u-36}" width="${n-48}" height="36" />`);else if(i==="well"){const h=(n-c)/2;d.push(`<line class="ql-mass" x1="${o}" y1="${u}" x2="${o+n}" y2="${u}" />`),d.push(`<line class="ql-fine" x1="${o+h}" y1="${u}" x2="${o+h+c}" y2="${u-10}" />`)}else d.push(`<line class="ql-mass" x1="${o}" y1="${u}" x2="${o+n}" y2="${u}" />`);const fe=l-a*w,me=l-b/2,ge=(l-b+u)/2,U=o+n+36,z=[],be=h=>{let p=h;for(const m of z)Math.abs(m-p)<16&&(p=m+20);return z.push(p),p};return e.section.callouts.forEach((h,p)=>{const m=Q[h.floor??0],T=h.anchor==="floor"?m??u:h.anchor==="flood"?fe:h.anchor==="piles"?me:h.anchor==="gap"?ge:u-18,S=be(T);d.push(`<circle class="ql-marker" cx="${U}" cy="${S}" r="9" />`),d.push(`<text class="ql-marker-num" x="${U}" y="${S+4}" text-anchor="middle">${p+1}</text>`)}),he("ql-sect-title",`Section through ${e.name}`,`A fitted section at ${w} pixels per metre. Numbered marks match the callout list. Not for construction.`,d.join(""),"0 0 520 360")}const ht=[{id:"all",label:"All sheets"},{id:"civic",label:"Civic"},{id:"housing",label:"Housing"},{id:"pavilion",label:"Pavilion"},{id:"workplace",label:"Workplace"}];function y(e,t){const s=e.find(i=>i.field===t);return s?`<p class="ql-error" id="ql-err-${t}">${r(s.message)}</p>`:""}function $(e,t){return e.some(s=>s.field===t)?' aria-invalid="true"':""}function k(e,t,s){const i=[];return s&&i.push(s),e.some(a=>a.field===t)&&i.push(`ql-err-${t}`),i.length>0?` aria-describedby="${i.join(" ")}"`:""}function L(e,t){return e.map(s=>{const i=s.id===t?" selected":"";return`<option value="${s.id}"${i}>${r(s.label)}</option>`}).join("")}function ue(e,t){return e?`
    <p class="ql-verdict ql-verdict-${e.verdict}">${r(e.verdictText)}</p>
    <dl class="ql-metrics">
      <div>
        <dt>Footprint</dt>
        <dd class="ql-figure">${r(v(e.footprintM2))}</dd>
      </div>
      <div>
        <dt>Gross internal</dt>
        <dd class="ql-figure">${r(v(e.giaM2))}</dd>
      </div>
      <div>
        <dt>Coverage</dt>
        <dd>${r(je(e.effectiveCoverage))} of the plot</dd>
      </div>
      <div>
        <dt>Study fee</dt>
        <dd class="ql-figure">${r(ce(e.feeAm))}</dd>
      </div>
      <div class="ql-span">
        <dt>Structure</dt>
        <dd>${r(e.structure)}</dd>
      </div>
      <div class="ql-span">
        <dt>Foundation</dt>
        <dd>${r(e.foundation)}</dd>
      </div>
      <div class="ql-span">
        <dt>Daylight</dt>
        <dd>${r(e.daylight)}</dd>
      </div>
      <div class="ql-span">
        <dt>Flood stance</dt>
        <dd>${r(e.flood)}</dd>
      </div>
    </dl>
    <p class="ql-hint">Illustrative study fee in Alden marks, a fictional unit. Not a proposal, not an invoice, and not a payment.</p>
  `:`<p class="ql-reading-empty">${r(t??"The desk is waiting for a plot area.")}</p>`}function ut(){return`<svg class="ql-mark" viewBox="0 0 36 36" aria-hidden="true">
    <rect class="ql-mark-frame" x="1.5" y="1.5" width="33" height="33"></rect>
    <path class="ql-mark-line" d="M9 27 V11 H26"></path>
    <path class="ql-mark-tick" d="M9 19 H15 M18 11 V17"></path>
  </svg>`}function se(e,t){return`<article class="ql-compare-card">
    <p class="ql-kicker">${r(t)} · Sheet ${r(e.sheet)}</p>
    <h3>${r(e.name)}</h3>
    <dl class="ql-meta">
      <div><dt>Year</dt><dd>${e.year}</dd></div>
      <div><dt>Program</dt><dd>${r(e.programLabel)}</dd></div>
      <div><dt>Area</dt><dd>${r(v(e.areaM2))}</dd></div>
      <div><dt>Storeys</dt><dd>${e.storeys}</dd></div>
      <div><dt>Client</dt><dd>${r(e.client)}</dd></div>
      <div><dt>Place</dt><dd>${r(e.place)}</dd></div>
      <div><dt>Structure</dt><dd>${r(e.structureNote)}</dd></div>
      <div><dt>Flood</dt><dd>${r(e.floodNote)}</dd></div>
      <div><dt>Primary material</dt><dd>${r(e.primaryMaterial)}</dd></div>
    </dl>
  </article>`}function pt(e){return`<div class="ql-materials">${qe.map(t=>{const s=e.materialIds.includes(t.id);return`<article class="ql-material">
      <div class="ql-swatch"${/^#[0-9A-Fa-f]{6}$/.test(t.hex)?` style="background:${t.hex}"`:""} aria-hidden="true"></div>
      <div>
        <h3>${r(t.name)}</h3>
        <p>${r(t.note)}</p>
        <p class="ql-on-sheet">${s?"On this sheet":"Studio library"}</p>
      </div>
    </article>`}).join("")}</div>`}function ft(e){const t=e.section.callouts.map((s,i)=>`<li><h3><span class="ql-num">${i+1}</span> ${r(s.title)}</h3><p>${r(s.detail)}</p></li>`).join("");return`<div class="ql-section-layout">
    <figure class="ql-figure">
      ${ct(e)}
      <figcaption>Common diagram scale, ${w} pixels per metre. Numbered marks match the list. Not for construction.</figcaption>
    </figure>
    <ol class="ql-callouts">${t}</ol>
  </div>`}function mt(e){return e.visible.length===0?`<div class="ql-empty" role="status">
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
        <span class="ql-card-no">Sheet ${r(s.sheet)}</span>
        <span class="ql-card-name">${r(s.name)}</span>
        <span class="ql-card-meta">${s.year} · ${r(s.programLabel)}</span>
        ${ot(s.id)}
        <span class="ql-card-open">Read on the wall</span>
      </button>`}).join("")}</div>`}function ie(e,t,s){return e?`<button class="ql-seq" type="button" data-action="select-project" data-stay="wall" data-project="${e.id}">
    <span class="ql-kicker">${t}</span>
    <span class="ql-seq-name">${r(e.name)}</span>
    <span class="ql-card-meta">${e.year} · ${r(e.place)}</span>
  </button>`:`<p class="ql-seq ql-seq-end">${s}</p>`}function gt(e){if(!e.visible.some(o=>o.id===e.active.id))return"";const t=e.active,s=e.visible.findIndex(o=>o.id===t.id),i=s>0?e.visible[s-1]:void 0,a=s>=0&&s<e.visible.length-1?e.visible[s+1]:void 0,l=`${String(s+1).padStart(2,"0")} / ${String(e.visible.length).padStart(2,"0")}`;return`<div role="tabpanel" id="ql-wall" aria-labelledby="ql-tab-${t.id}" class="ql-block">
    <div class="ql-wall">
      <figure class="ql-figure ql-wall-draw">
        ${dt(t)}
        <figcaption>North is up the sheet. The scale is theatrical. ${r(t.place)}.</figcaption>
      </figure>
      <div class="ql-wall-copy">
        <p class="ql-kicker">Sheet ${r(t.sheet)} · ${t.year} · ${l} in this cut</p>
        <h2 id="ql-project-title" tabindex="-1">${r(t.name)}</h2>
        <p class="ql-lede">${r(t.summary)}</p>
        <p class="ql-kicker">Sheet record</p>
        <dl class="ql-meta">
          <div><dt>Program</dt><dd>${r(t.programLabel)}</dd></div>
          <div><dt>Area</dt><dd>${r(v(t.areaM2))}</dd></div>
          <div><dt>Storeys</dt><dd>${t.storeys}</dd></div>
          <div><dt>Client</dt><dd>${r(t.client)}</dd></div>
          <div><dt>Place</dt><dd>${r(t.place)}</dd></div>
        </dl>
        <div class="ql-actions">
          <button class="ql-btn" type="button" id="ql-open-sheet" data-action="open-sheet">Open the full sheet</button>
        </div>
      </div>
    </div>
    <nav class="ql-sequence" aria-label="Adjacent sheets">
      ${ie(i,"Previous sheet","Start of this cut")}
      ${ie(a,"Next sheet","End of this cut")}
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
        <span class="ql-kicker">Plate A · Interior light &amp; lime brick</span>
        <span>Unpainted canal lime brick, oak clerestory louvers, and north light across honed limestone.</span>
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
        <span class="ql-kicker">Plate B · Section model &amp; material bench</span>
        <span>Basswood frame model beside lime brick, slate-cut stone, gauge copper, cork, and board-marked concrete.</span>
      </figcaption>
    </figure>
  </div>`}function vt(e){const t=e.mode==="material",s=t?pt(e.active):ft(e.active),i=t?"The board is the studio library. Chips marked On this sheet are named on the open monograph. The others stay visible so the library does not vanish between sheets.":"The section is a diagram at one scale for every sheet. It is a story about datum, flood, and room height. It is not a builder’s section.";return`<section class="ql-block" id="ql-read" aria-labelledby="ql-read-title">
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
  </section>`}function yt(e){return`<section class="ql-block" id="ql-beside" aria-labelledby="ql-beside-title">
    <div class="ql-compare-head">
      <h2 id="ql-beside-title">Set beside</h2>
      <div class="ql-field">
        <label class="ql-label" for="ql-beside-select">Second sheet</label>
        <select id="ql-beside-select">${q.filter(s=>s.id!==e.active.id).map(s=>{const i=s.id===e.beside.id?" selected":"";return`<option value="${s.id}"${i}>${r(s.sheet)} ${r(s.name)}</option>`}).join("")}</select>
      </div>
    </div>
    <p class="ql-lede">The areas here are the monograph areas, not the desk-brief footprint. Set a second sheet beside the one that is open.</p>
    <div class="ql-compare-grid">
      ${se(e.active,"Open")}
      ${se(e.beside,"Beside")}
    </div>
  </section>`}function qt(e){const{draft:t,errors:s}=e,i=D(t.plot),a=i===null?"Waiting for a whole number of metres.":v(i),l=i===null?"1800":String(i),o=[1,2,3,4,5,6].map(d=>{const f=t.storeys===String(d)?" checked":"";return`<label class="ql-segment">
        <input type="radio" name="storeys" id="ql-storeys-${d}" value="${d}"${f} />
        <span>${d}</span>
      </label>`}).join(""),n=s.map(d=>`<li><a href="#ql-${d.field==="storeys"?"storeys":d.field}">${r(d.message)}</a></li>`).join(""),c=s.length>0?`<div class="ql-alert" id="ql-errors" role="alert" tabindex="-1">
          <p>The brief needs a few fixes before a code can be issued.</p>
          <ul>${n}</ul>
        </div>`:"",b=e.result?`<div class="ql-status">
        <p>Last inquiry code <strong>${r(e.result.inquiryCode)}</strong>. Nothing was commissioned and nothing was charged.</p>
        <button class="ql-btn ql-btn-quiet" type="button" id="ql-open-desk" data-action="open-desk">Open the desk copy</button>
      </div>`:"";return`<section class="ql-block" id="ql-brief" aria-labelledby="ql-brief-title">
    <h2 id="ql-brief-title">Desk brief</h2>
    <p class="ql-lede">Move the plot and the program. The reading changes in this browser. A code is issued only when the correspondent and the site are filed. The code is a checksum. It does not open a job, and it does not take a payment.</p>
    ${c}
    <div class="ql-brief-layout">
      <form id="ql-brief-form" novalidate>
        <div class="ql-form-grid">
          <div class="ql-field">
            <label class="ql-label" for="ql-correspondent">Correspondent</label>
            <input id="ql-correspondent" name="correspondent" type="text" autocomplete="name" maxlength="60" required aria-required="true" placeholder="Ned Carrick" value="${r(t.correspondent)}"${$(s,"correspondent")}${k(s,"correspondent")} />
            ${y(s,"correspondent")}
          </div>
          <div class="ql-field">
            <label class="ql-label" for="ql-site">Site name</label>
            <input id="ql-site" name="site" type="text" autocomplete="off" maxlength="80" required aria-required="true" placeholder="Ropewalk margin" value="${r(t.site)}"${$(s,"site")}${k(s,"site")} />
            ${y(s,"site")}
          </div>
          <div class="ql-field ql-span">
            <label class="ql-label" for="ql-plot">Plot area</label>
            <div class="ql-plot-row">
              <input id="ql-plot-range" type="range" min="80" max="12000" step="10" value="${l}" aria-label="Plot area slider" aria-valuemin="80" aria-valuemax="12000" aria-valuenow="${l}" aria-valuetext="${l} square metres" />
              <input id="ql-plot" name="plot" type="number" inputmode="numeric" min="80" max="12000" step="1" required aria-required="true" value="${r(t.plot)}"${$(s,"plot")}${k(s,"plot","ql-plot-hint")} />
            </div>
            <p class="ql-hint" id="ql-plot-hint">80 to 12,000 square metres. The slider steps by 10. The number accepts any whole metre in range.</p>
            <p class="ql-plot-readout" id="ql-plot-readout">${r(a)}</p>
            ${y(s,"plot")}
          </div>
          <div class="ql-field">
            <label class="ql-label" for="ql-program">Program</label>
            <select id="ql-program" name="program"${$(s,"program")}${k(s,"program","ql-program-note")}>
              ${L(X,t.program)}
            </select>
            <p class="ql-hint" id="ql-program-note">${r(E(X,t.program))}</p>
            ${y(s,"program")}
          </div>
          <fieldset class="ql-field" id="ql-storeys">
            <legend>Storeys</legend>
            <div class="ql-segments">${o}</div>
            ${y(s,"storeys")}
          </fieldset>
          <div class="ql-field">
            <label class="ql-label" for="ql-slope">Slope</label>
            <select id="ql-slope" name="slope"${$(s,"slope")}${k(s,"slope","ql-slope-note")}>
              ${L(j,t.slope)}
            </select>
            <p class="ql-hint" id="ql-slope-note">${r(E(j,t.slope))}</p>
            ${y(s,"slope")}
          </div>
          <div class="ql-field">
            <label class="ql-label" for="ql-canal">Canal</label>
            <select id="ql-canal" name="canal"${$(s,"canal")}${k(s,"canal","ql-canal-note")}>
              ${L(V,t.canal)}
            </select>
            <p class="ql-hint" id="ql-canal-note">${r(E(V,t.canal))}</p>
            ${y(s,"canal")}
          </div>
          <div class="ql-field ql-span">
            <label class="ql-label" for="ql-budget">Budget band</label>
            <select id="ql-budget" name="budget"${$(s,"budget")}${k(s,"budget","ql-budget-note")}>
              ${L(J,t.budget)}
            </select>
            <p class="ql-hint" id="ql-budget-note">${r(E(J,t.budget))} Bands are millions of Alden marks, a made-up unit.</p>
            ${y(s,"budget")}
          </div>
          <div class="ql-field ql-span">
            <label class="ql-label" for="ql-note">Constraint the desk should remember</label>
            <textarea id="ql-note" name="note" maxlength="${F}" rows="4" placeholder="Keep a planted margin."${$(s,"note")}${k(s,"note","ql-note-hint")}>${r(t.note)}</textarea>
            <p class="ql-hint" id="ql-note-hint"><span id="ql-note-count">${t.note.length} / ${F}</span> Optional. It changes the checksum and nothing else.</p>
            ${y(s,"note")}
          </div>
        </div>
        <div class="ql-actions">
          <button class="ql-btn" type="submit" id="ql-submit">File the brief</button>
          <button class="ql-btn ql-btn-quiet" type="button" data-action="fill-sample">Fill the ropewalk sample</button>
          <button class="ql-btn ql-btn-quiet" type="button" data-action="clear-brief">Clear the brief</button>
        </div>
      </form>
      <div class="ql-reading" id="ql-reading" aria-live="off">${ue(e.reading,e.readingMessage)}</div>
    </div>
    ${b}
    <details class="ql-details">
      <summary>How the desk counts</summary>
      <div class="ql-details-body">
        <p>Every figure is rounded in this browser. Nothing is sent to a server.</p>
        <ul>
          <li>Coverage before other factors: civic ${C.civic}, housing ${C.housing}, pavilion ${C.pavilion}, workplace ${C.workplace}.</li>
          <li>Slope factors: level ${I.level}, gentle ${I.gentle}, steep ${I.steep}.</li>
          <li>Canal factors: none ${N.none}, setback ${N.setback}, on the cut ${N["on-cut"]}.</li>
          <li>Footprint equals plot area times those three numbers, rounded to the nearest square metre.</li>
          <li>Gross internal area equals footprint times storeys times ${ae}, rounded to the nearest square metre.</li>
          <li>A footprint under ${le} m² is outside this desk. A gross area over ${x(re)} m² is held for a larger team.</li>
          <li>A steep cut that is also on the canal is held until a survey exists. This page does not perform that survey.</li>
          <li>Study fee is a flat ${x(A.study)} AM. The other bands start at ${x(A.under)}, ${x(A.mid)}, and ${x(A.above)} AM, then add ${P.under}, ${P.mid}, or ${P.above} AM per square metre of gross area, then round to the nearest ${x(500)}.</li>
          <li>The inquiry code is an FNV-1a checksum of the filed brief, written as QLA-07- and six characters. The same brief always makes the same code.</li>
        </ul>
      </div>
    </details>
  </section>`}function $t(e){const t=e.active,s=t.refused.map(o=>`<li>${r(o)}</li>`).join(""),i=t.essay.map(o=>`<p>${r(o)}</p>`).join(""),a=`<dialog id="sheet-dialog" class="ql-dialog" closedby="closerequest" aria-labelledby="sheet-dialog-title">
    <div class="ql-dialog-head">
      <h2 id="sheet-dialog-title" tabindex="-1">${r(t.name)}</h2>
      <form method="dialog"><button class="ql-btn ql-btn-quiet" type="submit">Close</button></form>
    </div>
    <div class="ql-dialog-body">
      <p class="ql-kicker">Sheet ${r(t.sheet)} · ${t.year} · ${r(t.programLabel)}</p>
      ${i}
      <h3>Left off the sheet</h3>
      <ul>${s}</ul>
      <dl class="ql-meta">
        <div><dt>Drawn</dt><dd>Mara Quen, demo persona</dd></div>
        <div><dt>Structure</dt><dd>Ellis Hart, demo persona</dd></div>
        <div><dt>Client</dt><dd>${r(t.client)}</dd></div>
        <div><dt>Place</dt><dd>${r(t.place)}</dd></div>
      </dl>
      <p class="ql-hint">This monograph is fiction. It is not a survey, a specification, or a claim that the building exists.</p>
    </div>
  </dialog>`,l=e.result?`<dialog id="desk-dialog" class="ql-dialog" closedby="closerequest" aria-labelledby="desk-dialog-title">
        <div class="ql-dialog-head">
          <h2 id="desk-dialog-title" tabindex="-1">Desk copy</h2>
          <form method="dialog"><button class="ql-btn ql-btn-quiet" type="submit">Close</button></form>
        </div>
        <div class="ql-dialog-body">
          <p class="ql-kicker">Simulated inquiry</p>
          <p class="ql-code" id="ql-code-text">${r(e.result.inquiryCode)}</p>
          <p>This code stays in the browser. Quarry Line Atelier does not receive it. No commission is opened and no payment is taken.</p>
          <dl class="ql-meta">
            <div><dt>Correspondent</dt><dd>${r(e.result.correspondent)}</dd></div>
            <div><dt>Site</dt><dd>${r(e.result.site)}</dd></div>
            <div><dt>Plot</dt><dd>${r(v(e.result.plotM2))}</dd></div>
            <div><dt>Footprint</dt><dd>${r(v(e.result.footprintM2))}</dd></div>
            <div><dt>Gross internal</dt><dd>${r(v(e.result.giaM2))}</dd></div>
            <div><dt>Fee</dt><dd>${r(ce(e.result.feeAm))}</dd></div>
            <div><dt>Stance</dt><dd>${r(e.result.verdictText)}</dd></div>
          </dl>
          ${e.result.note?`<p><strong>Constraint.</strong> ${r(e.result.note)}</p>`:""}
          <div class="ql-actions">
            <button class="ql-btn" type="button" id="ql-copy" data-action="copy-code">Copy the code</button>
          </div>
          <p id="ql-copy-status" role="status"></p>
        </div>
      </dialog>`:"";return a+l}function kt(e){const t=e.theme==="night",s=e.visible.length,i=`${s} ${s===1?"sheet":"sheets"} in the index.`,a=e.visible.length>0?'<a href="#ql-wall">Elevation</a>':"",l=ht.map(o=>{const n=o.id===e.filter;return`<button class="ql-filter" type="button" id="ql-filter-${o.id}" data-action="filter" data-filter="${o.id}" aria-pressed="${n?"true":"false"}">${r(o.label)}</button>`}).join("");return`
    <div class="ql-page">
      <header class="ql-mast">
        <div class="ql-brand">
          ${ut()}
          <div>
            <p class="ql-brand-name">Quarry Line Atelier</p>
            <p class="ql-brand-place">Marrowford · West Cut · Alden</p>
          </div>
        </div>
        <div class="ql-mast-center">
          <p class="ql-kicker">Exhibition 07</p>
          <p class="ql-mast-line">Spatial studio showcase</p>
        </div>
        <div class="ql-mast-actions">
          <p class="ql-flag">Fabricated studio</p>
          <button class="ql-btn ql-btn-quiet" type="button" id="ql-theme" data-action="theme" aria-pressed="${t?"true":"false"}">${t?"Raise the lamps":"Dim the gallery"}</button>
        </div>
      </header>
      <main>
        <header class="ql-hero">
          <div class="ql-hero-grid">
            <div class="ql-hero-copy">
              <p class="ql-kicker">Drawing office 4 · Chandlery Yard</p>
              <h1 id="ql-headline" class="ql-display">Canal Rooms</h1>
              <p class="ql-lede">Four sheets from a drawing office that does not exist. Quarry Line Atelier is a fabricated practice on the invented Greywater Canal. The monographs, the material library, and the desk figures are the exhibition. They are not a record of built work, and the brief does not appoint the studio.</p>
              <p class="ql-hero-facts">
                <span>West Cut · Chainages 9.8–15.6</span>
                <span>Four monographs · Common 18 px/m section</span>
              </p>
            </div>
            <figure class="ql-hero-plate">
              <img
                class="ql-hero-img"
                src="${Ve}"
                alt="Daylight architectural view of an invented quarry-stone and pale canal-lime brick pavilion along a calm canal towpath, with a lifted oak timber clerestory roof and standing-seam copper eaves."
                width="1280"
                height="714"
                fetchpriority="high"
              />
              <figcaption class="ql-plate-caption">
                <span class="ql-kicker">Plate 07.0 · Canal pavilion study</span>
                <span>Kept slate-cut river wall, pale lime brick, and lifted oak clerestory on the West Cut.</span>
              </figcaption>
            </figure>
          </div>
        </header>
        <nav class="ql-running" id="ql-running" aria-label="Exhibition sections">
          <a href="#ql-index">Sheet index</a>
          ${a}
          <a href="#ql-read">Reading</a>
          <a href="#ql-beside">Set beside</a>
          <a href="#ql-brief">Desk brief</a>
        </nav>
        <section class="ql-block" id="ql-index" aria-labelledby="ql-index-title">
          <div class="ql-section-head">
            <h2 id="ql-index-title">Sheet index</h2>
            <p id="ql-sheet-count">${i}</p>
          </div>
          <div class="ql-filters" role="group" aria-label="Filter sheets by program">${l}</div>
          ${mt(e)}
        </section>
        ${gt(e)}
        ${vt(e)}
        ${yt(e)}
        ${qt(e)}
      </main>
      <footer class="ql-foot">
        <p>Quarry Line Atelier is a fabricated demo brand. Marrowford, the Greywater Canal, the West Cut, and Alden are invented. Mara Quen and Ellis Hart are demo personas, not living architects.</p>
        <p>Desk figures are Alden marks, a made-up unit. No fee is owed. Stripe, Lemon Squeezy, Alipay, WeChat Pay, and Paddle are not connected.</p>
        <p>Drawing office 4, Chandlery Yard is not a visitable address. desk@quarry-line.example is not a monitored mailbox.</p>
      </footer>
      ${$t(e)}
    </div>
  `}const _=["material","section"];function wt(e){return e==="all"||R(e)}function xt(e){return e==="material"||e==="section"}function oe(e){return q.some(t=>t.id===e)}class St{constructor(t){g(this,"theme","day");g(this,"filter","all");g(this,"activeId","lock-library");g(this,"mode","section");g(this,"besideId","reed-court");g(this,"draft",Z());g(this,"errors",[]);g(this,"result",null);g(this,"pending",null);g(this,"deskReturn","#ql-submit");g(this,"unbindSections",null);this.root=t,this.root.addEventListener("click",s=>{this.onClick(s)}),this.render({restoreFocus:!1})}visible(){return Se(this.filter)}active(){return B(this.activeId)??q[0]}beside(){const t=B(this.besideId);return t&&t.id!==this.activeId?t:q.find(s=>s.id!==this.activeId)??q[0]}ensurePair(){const t=this.visible();if(!t.some(s=>s.id===this.activeId)){const s=t[0];s&&(this.activeId=s.id)}if(this.besideId===this.activeId){const s=q.find(i=>i.id!==this.activeId);s&&(this.besideId=s.id)}}announce(t){const s=document.querySelector("#ql-live");s&&(s.textContent="",window.setTimeout(()=>{s.textContent=t},30))}readForm(){const t=this.root.querySelector("#ql-brief-form");if(!t)return;const s=new FormData(t),i=String(s.get("storeys")??this.draft.storeys);this.draft={correspondent:String(s.get("correspondent")??""),site:String(s.get("site")??""),plot:String(s.get("plot")??""),program:String(s.get("program")??""),storeys:i,slope:String(s.get("slope")??""),canal:String(s.get("canal")??""),budget:String(s.get("budget")??""),note:String(s.get("note")??"")}}render(t){var c;(c=this.unbindSections)==null||c.call(this),this.unbindSections=null,this.ensurePair();const s=this.active(),i=this.beside(),a=G(this.draft);this.theme==="night"?document.documentElement.dataset.qlTheme="night":delete document.documentElement.dataset.qlTheme,document.title=`${s.name} — Canal Rooms — Quarry Line Atelier (Demo)`;const l=document.activeElement,o=l instanceof HTMLElement?l.id:"",n=l instanceof HTMLInputElement||l instanceof HTMLTextAreaElement?l.selectionStart:null;if(this.root.innerHTML=kt({theme:this.theme,filter:this.filter,visible:this.visible(),active:s,mode:this.mode,beside:i,draft:this.draft,errors:this.errors,result:this.result,reading:a.ok?a.reading:null,readingMessage:a.ok?null:a.message}),this.bindEvents(),t!=null&&t.focus){this.focusControl(t.focus,t.selection??null);return}(t==null?void 0:t.restoreFocus)===!1||!o||this.focusControl(`#${CSS.escape(o)}`,n)}focusControl(t,s){const i=this.root.querySelector(t);i==null||i.focus(),typeof s=="number"&&(i instanceof HTMLInputElement||i instanceof HTMLTextAreaElement)&&i.setSelectionRange(s,s)}bindEvents(){if(this.bindDialog("#sheet-dialog",()=>"#ql-open-sheet"),this.bindDialog("#desk-dialog",()=>this.deskReturn),this.bindSections(),this.bindSheetKeys(),this.bindModeKeys(),this.bindBrief(),this.pending){const t=this.pending;this.pending=null;const s=this.root.querySelector(t==="desk"?"#desk-dialog":"#sheet-dialog"),i=this.root.querySelector(t==="desk"?"#desk-dialog-title":"#sheet-dialog-title");s&&!s.open&&(s.showModal(),i==null||i.focus())}}bindDialog(t,s){const i=this.root.querySelector(t);i&&(Te(i),i.addEventListener("close",()=>{const a=s();window.setTimeout(()=>{var l;(l=this.root.querySelector(a))==null||l.focus()},0)}))}bindSections(){var a;(a=this.unbindSections)==null||a.call(this);const t=this.root.querySelector("#ql-running");if(!t)return;const s=[...t.querySelectorAll('a[href^="#"]')].flatMap(l=>{const o=(l.getAttribute("href")??"").slice(1),n=o?document.getElementById(o):null;return n?[{link:l,node:n}]:[]});if(s.length===0)return;const i=()=>{var n;const l=Math.max(96,window.innerHeight*.28);let o=((n=s[0])==null?void 0:n.node.id)??"";for(const c of s)c.node.getBoundingClientRect().top<=l&&(o=c.node.id);for(const c of s)c.node.id===o?c.link.setAttribute("aria-current","true"):c.link.removeAttribute("aria-current")};i(),window.addEventListener("scroll",i,{passive:!0}),window.addEventListener("resize",i),this.unbindSections=()=>{window.removeEventListener("scroll",i),window.removeEventListener("resize",i)}}bindSheetKeys(){var s;const t=this.visible();(s=this.root.querySelector("#ql-sheet-tabs"))==null||s.addEventListener("keydown",i=>{const a=t.findIndex(n=>n.id===this.activeId),l=te(a,t.length,i.key);if(l===null)return;const o=t[l];o&&(i.preventDefault(),this.activeId=o.id,this.ensurePair(),this.render({focus:`#ql-tab-${o.id}`}),this.announce(`Sheet ${o.sheet}, ${o.name}.`))})}bindModeKeys(){var t;(t=this.root.querySelector("#ql-mode-tabs"))==null||t.addEventListener("keydown",s=>{const i=_.indexOf(this.mode),a=te(i,_.length,s.key);if(a===null)return;const l=_[a];l&&(s.preventDefault(),this.mode=l,this.render({focus:`#ql-mode-${l}`}),this.announce(l==="material"?"Material board.":"Section drawing."))})}bindBrief(){var i,a,l;const t=this.root.querySelector("#ql-plot-range"),s=this.root.querySelector("#ql-plot");t==null||t.addEventListener("input",()=>{this.onPlot(t.value,"range")}),t==null||t.addEventListener("change",()=>{const o=G(this.draft);o.ok&&this.announce(`Footprint ${v(o.reading.footprintM2)}.`)}),s==null||s.addEventListener("input",()=>{this.onPlot(s.value,"number")}),this.bindText("correspondent"),this.bindText("site"),this.bindText("note");for(const o of["#ql-program","#ql-slope","#ql-canal","#ql-budget"])(i=this.root.querySelector(o))==null||i.addEventListener("change",()=>{this.readForm(),this.dropErrors(["program","slope","canal","budget"]),this.render({focus:o})});this.root.querySelectorAll('input[name="storeys"]').forEach(o=>{o.addEventListener("change",()=>{o.checked&&(this.readForm(),this.dropErrors(["storeys"]),this.render({focus:`#ql-storeys-${o.value}`}))})}),(a=this.root.querySelector("#ql-beside-select"))==null||a.addEventListener("change",o=>{const n=o.currentTarget;if(!(n instanceof HTMLSelectElement)||!oe(n.value)||n.value===this.activeId)return;this.besideId=n.value;const c=B(n.value);this.render({focus:"#ql-beside-select"}),c&&this.announce(`${c.name} set beside ${this.active().name}.`)}),(l=this.root.querySelector("#ql-brief-form"))==null||l.addEventListener("submit",o=>{o.preventDefault(),this.fileBrief()})}bindText(t){var i;const s=t==="note"?"#ql-note":`#ql-${t}`;(i=this.root.querySelector(s))==null||i.addEventListener("input",a=>{const l=a.currentTarget;if(!(!(l instanceof HTMLInputElement)&&!(l instanceof HTMLTextAreaElement))){if(this.draft[t]=l.value,t==="note"){const o=this.root.querySelector("#ql-note-count");o&&(o.textContent=`${l.value.length} / ${F}`)}this.clearFieldError(t)}})}onPlot(t,s){this.draft.plot=t;const i=this.root.querySelector("#ql-plot-range"),a=this.root.querySelector("#ql-plot");s==="range"&&a&&a.value!==t&&(a.value=t);const l=D(t);s==="number"&&i&&l!==null&&(i.value=String(l)),i&&l!==null&&(i.setAttribute("aria-valuenow",String(l)),i.setAttribute("aria-valuetext",`${l} square metres`));const o=this.root.querySelector("#ql-plot-readout");o&&(o.textContent=l===null?"Waiting for a whole number of metres.":v(l));const n=this.root.querySelector("#ql-reading");if(n){const c=G(this.draft);n.innerHTML=ue(c.ok?c.reading:null,c.ok?null:c.message)}this.clearFieldError("plot")}dropErrors(t){this.errors=this.errors.filter(s=>!t.includes(s.field))}clearFieldError(t){var s,i,a;this.errors.some(l=>l.field===t)&&(this.errors=this.errors.filter(l=>l.field!==t),(s=this.root.querySelector(`#ql-err-${t}`))==null||s.remove(),(i=this.root.querySelector(`#ql-${t}`))==null||i.removeAttribute("aria-invalid"),this.errors.length===0&&((a=this.root.querySelector("#ql-errors"))==null||a.remove()))}fileBrief(){this.readForm();const t=Ke(this.draft);if(!t.ok){this.errors=t.errors,this.render({focus:"#ql-errors"}),this.announce("The brief needs a few fixes before a code can be issued.");return}this.errors=[],this.draft={...this.draft,correspondent:t.value.correspondent,site:t.value.site,note:t.value.note,plot:String(t.value.plotM2),storeys:String(t.value.storeys),program:t.value.program,slope:t.value.slope,canal:t.value.canal,budget:t.value.budget},this.result=t.value,this.pending="desk",this.deskReturn="#ql-submit",this.render({restoreFocus:!1}),this.announce(`Inquiry ${t.value.inquiryCode}. No commission was opened and no payment was taken.`)}onClick(t){var l;const s=t.target;if(!(s instanceof Element))return;const i=s.closest("button");if(!i||!this.root.contains(i))return;const a=i.dataset.action;if(a){if(a==="theme"){this.theme=this.theme==="day"?"night":"day",this.render({focus:"#ql-theme"}),this.announce(this.theme==="night"?"Gallery lamps are down.":"Gallery lamps are up.");return}if(a==="filter"){const o=i.dataset.filter??"";if(!wt(o))return;this.filter=o,this.ensurePair(),this.render({focus:`#ql-filter-${o}`});const n=this.visible().length;this.announce(`${n} ${n===1?"sheet":"sheets"} in the index.`);return}if(a==="select-project"){const o=i.dataset.project??"";if(!oe(o))return;this.activeId=o,this.ensurePair();const n=this.active(),c=i.dataset.stay==="wall"?"#ql-project-title":`#ql-tab-${n.id}`;this.render({focus:c}),this.announce(`Sheet ${n.sheet}, ${n.name}.`);return}if(a==="set-mode"){const o=i.dataset.mode??"";if(!xt(o))return;this.mode=o,this.render({focus:`#ql-mode-${o}`}),this.announce(o==="material"?"Material board.":"Section drawing.");return}if(a==="open-sheet"){this.pending="sheet",this.render({restoreFocus:!1});return}if(a==="open-desk"){const o=this.root.querySelector("#desk-dialog");if(!o||o.open)return;this.deskReturn="#ql-open-desk",o.showModal(),(l=this.root.querySelector("#desk-dialog-title"))==null||l.focus();return}if(a==="fill-sample"){this.draft=_e(),this.errors=[],this.render({focus:"#ql-correspondent"}),this.announce("Sample brief filled in. Nothing was sent.");return}if(a==="clear-brief"){this.draft=Z(),this.errors=[],this.result=null,this.render({focus:"#ql-correspondent"}),this.announce("Desk brief cleared.");return}a==="copy-code"&&this.copyCode()}}async copyCode(){var i,a;const t=(i=this.result)==null?void 0:i.inquiryCode,s=this.root.querySelector("#ql-copy-status");if(!(!t||!s))try{if(!((a=navigator.clipboard)!=null&&a.writeText))throw new Error("Clipboard API is unavailable in this browser.");await navigator.clipboard.writeText(t),s.textContent="Copied to the clipboard. It is still only a demo code."}catch{s.textContent="The clipboard refused the copy. Select the code and copy it yourself."}}}const pe=document.querySelector("#app");if(!pe)throw new Error("Quarry Line Atelier mount node #app is missing.");new St(pe);
