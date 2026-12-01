var Q=Object.defineProperty;var J=(t,e,a)=>e in t?Q(t,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):t[e]=a;var f=(t,e,a)=>J(t,typeof e!="symbol"?e+"":e,a);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const l of i)if(l.type==="childList")for(const r of l.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function a(i){const l={};return i.integrity&&(l.integrity=i.integrity),i.referrerPolicy&&(l.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?l.credentials="include":i.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(i){if(i.ep)return;i.ep=!0;const l=a(i);fetch(i.href,l)}})();const M=[{id:"quay-charter",name:"Quay Aldergate Charter",short:"Quay Charter",instrument:"Charter s.14",blurb:"Municipal harbor rules for Ledger Walk, night berths, and frontage."},{id:"alder-compact",name:"Alder Compact",short:"Alder Compact",instrument:"Transfer Note 7",blurb:"Regional transfer rules for sensor feeds and tide ledgers."},{id:"halden-marches",name:"Halden Marches",short:"Halden Marches",instrument:"Distribution Code art. 3",blurb:"Tender clocks, haulage clauses, and distribution rules."},{id:"brine-shelf",name:"Brine Shelf Statute",short:"Brine Shelf",instrument:"Classification Schedule",blurb:"Coastal classification schedule for buoys, chart pages, and assay gear."},{id:"lantern-provinces",name:"Lantern Provinces",short:"Lantern Provinces",instrument:"Covenant Ordinance",blurb:"Professional covenant rules for pilots, binders, and survey clerks."}],S=[{id:"data-transfer",name:"Data residency",short:"Data residency",blurb:"Residency and copy controls for operational ledgers and sensor feeds."},{id:"procurement",name:"Procurement notes",short:"Procurement",blurb:"Public tender clocks, bid protests, and award pauses."},{id:"competition",name:"Distribution restraints",short:"Distribution",blurb:"Exclusive haulage terms, resale pricing, and distribution limits."},{id:"export",name:"Export classification",short:"Export class",blurb:"Controlled hardware schedules and dual-use article classification."},{id:"covenants",name:"Professional covenants",short:"Covenants",blurb:"Garden leave, non-solicitation, and guild transition clauses."},{id:"permitting",name:"Civic permitting",short:"Permitting",blurb:"Berth, night-work, and frontage permissions under the Charter."}],g=[{id:"m14",citation:"AGM-MEM-14",issue:14,title:"Whether a quay sensor feed may leave the Alder Compact",jurisdiction:"alder-compact",practice:"data-transfer",posture:"Advisory",author:"Ivo Pell",role:"fictional counsel",houseDate:"4 March 2026",minutes:11,dek:"Kelp & Cable wants a cheaper archive in the Halden Marches. Transfer Note 7 treats the feed as a ledger that stays home.",question:"May Kelp & Cable Cooperative keep a working copy of the Ledger Walk tide sensors on a machine outside the Alder Compact?",answer:"Not on these facts. The fictional Transfer Note 7 calls a continuous berth feed a ledger, and a ledger stays inside a member quay unless every reader is named in the note. A cheaper disk in the Halden Marches is not a named reader.",facts:["The cooperative runs eight sensors along Ledger Walk. Each minute they record tide height, berth number, and the name of the night pilot on duty. The names are not published in The Minute.","A Halden archive offered to store the feed for less than the quay bindery. The offer describes the file as “weather.” The desk treated that label as a wish, not a classification."],analysis:["Transfer Note 7, which this house invented for the demo, asks two questions: does the file identify a person at the quay, and can a reader outside the Compact open it without a fresh note? Both answers are yes. Pilot names are personal to the Compact’s own glossary. A remote disk that the vendor can open is a second reader.","The cooperative could keep a derived chart that drops pilot names and berth numbers, then send only that chart. The raw feed stays. This is a writing choice for the issue, not a reading of any real privacy statute."],limits:"Transfer Note 7 is not law. Kelp & Cable Cooperative is a fabricated client. This memorandum is a house essay. It is not legal advice and it opens no file."},{id:"m13",citation:"AGM-MEM-13",issue:13,title:"The protest clock on a lantern-buoy tender",jurisdiction:"quay-charter",practice:"procurement",posture:"Watch",author:"Mara Quill",role:"fictional counsel",houseDate:"18 February 2026",minutes:8,dek:"The harbormaster’s buoy tender closes at dusk. A late letter is a story, not a protest, under the Charter’s invented clock.",question:"If a bidder posts a protest after the Quay Aldergate Charter’s dusk bell, does the harbormaster still have to read it?",answer:"The Charter’s demo clock says no. A protest is a letter that arrives before the bell. After the bell the harbormaster may read it as correspondence. The desk is watching one late letter from this issue and has not called it a protest.",facts:["The tender is for twelve lantern buoys along the outer walk. Bids were opened at noon. The Charter, as written for this page, rings a dusk bell at 18:00 house time and stops the protest clock then.","One bidder wrote after dark. The letter says the winning lamp is too dim. The harbormaster has not answered. The open book does not yet list this bidder; the note is only a watch."],analysis:["Section 14 of the fictional Charter separates a protest from a complaint. A protest pauses an award. A complaint does not. Timing is the whole test in this house rule. Substance is for a later minute, if the letter had been on time.","The desk told the harbormaster, still a fictional office, to stamp the letter “after bell” and file it with correspondence. Nothing on this page suspends a real procurement."],limits:"There is no Quay Aldergate and no dusk-bell rule outside this demo. The note does not describe a live tender."},{id:"m12",citation:"AGM-MEM-12",issue:12,title:"Exclusive haulage along the salt road",jurisdiction:"halden-marches",practice:"competition",posture:"Advisory",author:"Soren Hale",role:"fictional counsel",houseDate:"2 February 2026",minutes:9,dek:"Ostmark Haulage wants the only wagons on the salt road. The Distribution Code allows a short exclusive, not a quiet forever.",question:"May a shipper promise Ostmark Haulage that no other wagon will carry salt out of the Halden store for five years?",answer:"A one-season exclusive can be written. Five years cannot, under article 3 of the fictional Distribution Code, because the salt road is the only road. The desk would cut the clause to a single thaw.",facts:["The Salt Store Consortium ships once each thaw. Ostmark Haulage owns most of the wagons. A draft clause names Ostmark as the only carrier through five thaws and fines the consortium if another wagon is hired.","No other road reaches the store in the house atlas. A rival hauler asked the desk to read the draft. That rival is not on the open book."],analysis:["Article 3, invented for The Minute, permits an exclusive when the shipper can still leave. If the road is the only road, the exclusive is a lock. The code’s own example is a one-season harvest, not a five-year quiet.","The consortium can still prefer Ostmark on price, trip by trip. Preference is not a promise. The desk would strike the fine and the five-thaw term and leave a single-thaw trial."],limits:"The Halden Distribution Code is a prop. This is not an antitrust opinion and it does not describe a real road or a real carrier."},{id:"m11",citation:"AGM-MEM-11",issue:11,title:"Classification of an acoustic buoy",jurisdiction:"brine-shelf",practice:"export",posture:"Advisory",author:"Nia Brant",role:"fictional counsel",houseDate:"21 January 2026",minutes:7,dek:"Acoustic Buoy Works wants to ship a listening float off the shelf. The schedule lists “listening floats” and the desk does not wink at the label.",question:"Is the Works’ listening float a listed article under the fictional Brine Shelf Classification Schedule?",answer:"Yes. The schedule’s own line reads “listening float, acoustic.” Painting the word “weather” on the housing does not move the line. A license note, still fictional, would have to travel with the crate.",facts:["The float hears engines and writes a short signature. The Works sells it to harbor pilots. A buyer beyond the shelf asked for forty units and called them weather buoys in the invoice.","The Brine Shelf Assay Office, a fabricated office that also appears on the open book, has a one-page schedule. Line 4 is the listening float. Line 9 is a plain weather buoy with no microphone."],analysis:["Classification in this house follows the microphone, not the invoice. If the device can store a signature of a named vessel, it is line 4. The Works’ own sheet says it can.","A float with the microphone removed and the memory board left blank could be argued as line 9. That is a different object. The desk would not sign a note that pretends the two are the same."],limits:"The schedule is not an export-control list of any country. Shipping nothing from this page. The note is a reading exercise."},{id:"m10",citation:"AGM-MEM-10",issue:10,title:"Garden leave for a Lantern pilot",jurisdiction:"lantern-provinces",practice:"covenants",posture:"Closed file",author:"Edith Voss",role:"fictional counsel",houseDate:"9 January 2026",minutes:6,dek:"The Lantern Pilot Guild asked for a two-year quiet. The Ordinance allows a season of garden leave and no more. The file is closed.",question:"May the Lantern Pilot Guild keep a departing pilot off the water for two years?",answer:"No. The fictional Covenant Ordinance caps garden leave at one navigation season. A two-year bar reads as a punishment. The desk closed the file after the guild cut the draft to a season.",facts:["Pilots in the Provinces learn the night channels by apprenticeship. The guild’s draft stopped a leaver from piloting, teaching, or “speaking of channels” for two years, anywhere.","The pilot who prompted the draft has already left, in the story of this note, and now charts paper for a bindery. No damages were asked. The guild wanted a clause for the next apprentice."],analysis:["The Ordinance, written for this issue, treats channel knowledge as the guild’s to protect for one season and the pilot’s to use after that. Speech about channels is not a secret once the season ends.","A one-season garden leave, paid, with a narrow ban on taking the guild’s current apprentice, fits the prop. The two-year worldwide quiet does not. The guild accepted the cut. The minute records the close."],limits:"No employment law is being stated. The guild, the pilot, and the Ordinance are fictional. Closed file means closed inside the demo."},{id:"m09",citation:"AGM-MEM-09",issue:9,title:"Night berths under Charter section 14",jurisdiction:"quay-charter",practice:"permitting",posture:"Advisory",author:"Edith Voss",role:"fictional counsel",houseDate:"11 December 2025",minutes:8,dek:"A tea house wants a night berth for supply skiffs. Section 14 allows it if the lamp matches the walk and the skiff is named.",question:"Can a frontage on Ledger Walk take night deliveries by skiff without a new berth permit?",answer:"Not after dusk. Day tie-ups ride with the frontage lease. Night tie-ups need a berth chit under the fictional Charter s.14, naming the skiff and the lamp.",facts:["Number 14 Ledger Walk is this desk’s own invented address. A neighboring tea house, not the Harbor Tea Room used in the sample slip, wants flour brought at 21:00.","The walk’s lamp pattern is a published plate in the Charter: amber, low, and steady. The tea house proposed a white flood. The harbormaster’s clerk, also fictional, asked the desk to read s.14."],analysis:["Section 14 separates visiting the walk from occupying it. A skiff that leaves before dusk is a visit. A skiff that stays into the night occupies a berth. Occupation is the chit.","The chit can be seasonal. It must name the hull and keep the lamp on the plate. A flood light fails the plate even if the hull is named. The desk would send the tea house back for an amber lamp and a one-season chit."],limits:"Charter s.14 is not a municipal code. Do not apply it to a real waterfront. The desk does not issue permits."},{id:"m08",citation:"AGM-MEM-08",issue:8,title:"Two controllers for one tide ledger",jurisdiction:"alder-compact",practice:"data-transfer",posture:"Watch",author:"Ivo Pell",role:"fictional counsel",houseDate:"3 December 2025",minutes:10,dek:"The harbormaster and the cooperative both give orders about the same ledger. Transfer Note 7 wants one named keeper.",question:"When two quay offices can rewrite the same tide ledger, which of them is the keeper under Transfer Note 7?",answer:"The note wants one keeper. On these facts the harbormaster writes the berth column and the cooperative writes the sensor column. Until they pick a single keeper, the desk marks the file watch, not advice to copy the ledger out.",facts:["The ledger lives on a machine in the bindery. Clerks from both offices have the key. Last month each office “corrected” the same hour and left two heights.","A vendor offered a shared workspace outside the Compact. The offices have not accepted it. The open book already carries a related sensor matter for Kelp & Cable; this note does not decide that matter."],analysis:["Transfer Note 7 uses “keeper” for the office that can decide a dispute about a line. If two offices can decide, the note says the ledger is unsettled. An unsettled ledger is a poor thing to copy anywhere.","The practical house fix is a one-page keeper deed: the harbormaster decides berth lines, the cooperative decides sensor lines, and a third clerk, the bindery, refuses a write that skips the deed. That deed is still fictional paperwork."],limits:"No data-protection authority is addressed. “Keeper” is a house word. The watch flag means the minute is unfinished, not that a regulator is involved."},{id:"m07",citation:"AGM-MEM-07",issue:7,title:"A rumor of bid rotation in the salt-store tender",jurisdiction:"halden-marches",practice:"procurement",posture:"Watch",author:"Mara Quill",role:"fictional counsel",houseDate:"19 November 2025",minutes:9,dek:"Three bidders won three years in a row. The desk will not call that rotation. It will keep the tender notes on the watch shelf.",question:"Do three neat wins in three years show that the salt-store tender was arranged?",answer:"Not by themselves. The fictional tender code wants a pattern plus a writing: a note, a rota, or a shared draft. The desk has the neat wins and no writing. The matter stays on watch.",facts:["The Salt Store Consortium runs one tender each thaw for haulage. Three houses have won in strict order. Prices landed within a whisker.","A clerk heard a joke about “whose year it is.” Jokes are not exhibits. No draft rota has been put on the desk. The open book lists the consortium against the Halden Fair Trading Desk for a different caption."],analysis:["The house code, article 9 of a code that does not exist, says rotation is proved by agreement, not by a tidy histogram. Tidiness is a reason to ask for the bid files. It is not a finding.","The desk asked the consortium to keep the three years of bid envelopes. That is the whole of the watch. The Minute will not print the bidders’ names beyond this sentence’s refusal to invent a verdict."],limits:"This is not a competition investigation. The rumor is a plot device. Watch means the note is open inside the demo and nothing else."},{id:"m06",citation:"AGM-MEM-06",issue:6,title:"Resale notes on chart paper",jurisdiction:"halden-marches",practice:"competition",posture:"Closed file",author:"Soren Hale",role:"fictional counsel",houseDate:"28 October 2025",minutes:5,dek:"Chart Paper Atelier wanted a floor price for every reseller. The code refuses a floor. The atelier struck the clause. The file is closed.",question:"May Chart Paper Atelier require the Meridian Shelf Bindery to resell charts at or above a printed floor?",answer:"No. Article 3 of the fictional Distribution Code forbids a floor on resale. A recommended price, clearly optional, can be printed. The atelier removed the floor. The desk closed the note.",facts:["The atelier makes chart paper. The bindery cuts it into leaves for pilots. A draft invoice said the bindery “shall not sell below the card.”","The bindery asked whether the card was a suggestion. The atelier said it had meant a suggestion and would reprint the card with the word “optional.” That reprint is the close of the file."],analysis:["In this house a “shall not” is a restraint and a “you might” is a price list. The first draft was a shall. The reprint is a might. Article 3 cares about the verb.","Nothing here reviews a real resale-price rule. The close is a record that the clause left the draft, inside a story."],limits:"Chart Paper Atelier and Meridian Shelf Bindery are invented. The closed file is not a judgment."}],A=[{id:"OM-441",client:"Kelp & Cable Cooperative",adversaries:["North Fen Grid Authority"],practice:"data-transfer",jurisdiction:"alder-compact",caption:"Sensor feed residency"},{id:"OM-438",client:"Ostmark Haulage",adversaries:["Quay Aldergate Harbormaster"],practice:"permitting",jurisdiction:"quay-charter",caption:"Night wagons on the walk"},{id:"OM-436",client:"Lantern Pilot Guild",adversaries:["Brine Shelf Assay Office"],practice:"covenants",jurisdiction:"lantern-provinces",caption:"Pilot season quiet"},{id:"OM-429",client:"Salt Store Consortium",adversaries:["Halden Fair Trading Desk"],practice:"procurement",jurisdiction:"halden-marches",caption:"Thaw tender envelopes"},{id:"OM-421",client:"Chart Paper Atelier",adversaries:["Meridian Shelf Bindery"],practice:"competition",jurisdiction:"halden-marches",caption:"Optional price card"},{id:"OM-417",client:"Acoustic Buoy Works",adversaries:["Brine Shelf Assay Office"],practice:"export",jurisdiction:"brine-shelf",caption:"Listening-float line"}],V=[{name:"Ivo Pell",seat:"Data residency"},{name:"Mara Quill",seat:"Procurement notes"},{name:"Soren Hale",seat:"Distribution restraints"},{name:"Nia Brant",seat:"Export classification"},{name:"Edith Voss",seat:"Covenants and permitting"}],Y=new Map(M.map(t=>[t.id,t])),_=new Map(S.map(t=>[t.id,t]));function k(t){const e=Y.get(t);if(!e)throw new Error(`Unknown jurisdiction ${t}`);return e}function y(t){const e=_.get(t);if(!e)throw new Error(`Unknown practice ${t}`);return e}function X(t,e){let a=!1;const s=u=>{const m=t.getBoundingClientRect();return u.clientX<m.left||u.clientX>m.right||u.clientY<m.top||u.clientY>m.bottom};let i=!1,l=!1;const r=u=>{const m=t;if(!(m instanceof HTMLElement))return!1;const p=u.target;if(p instanceof Node&&m.contains(p)&&p!==m)return!1;const v=m.getBoundingClientRect(),I=u.clientX<v.left||u.clientX>v.right||u.clientY<v.top||u.clientY>v.bottom;return p===m?I:I||p===t||p instanceof Node&&t.contains(p)&&!m.contains(p)},o=()=>{window.setTimeout(()=>{t.isConnected&&t.open&&t.close()},0)},c=u=>{a=s(u),i=!0,l=r(u)},d=u=>{a&&s(u)&&t.open&&o()},h=u=>{if(u.detail===0){i=!1,l=!1;return}const m=r(u),p=i,v=i&&!l;i=!1,l=!1,!v&&(!m||p||o())};(!t.hasAttribute("closedby")||t.getAttribute("closedby")==="any")&&(t.setAttribute("closedby","closerequest"),"closedBy"in t&&(t.closedBy="closerequest")),t.addEventListener("pointerdown",c),t.addEventListener("pointerup",d),t.addEventListener("click",h)}const W=new Set(["and","the","for","with","from","into","under","over","of","authority","cooperative","limited","office","company","corporation","incorporated","associates","partners","group","services","international","holdings","llc","ltd","inc","plc"]),N="ABCDEFGHJKLMNPQRSTUVWXYZ";function $(t){return t.toLowerCase().replaceAll("&"," and ").replace(/[^a-z0-9]+/g," ").replace(/\s+/g," ").trim()}function F(t){return t.split(/[,;\n/]+/).map(e=>$(e)).filter(e=>e.length>=3)}function Z(t){const e=t.split(" ").filter(Boolean);return e.length>0&&e.every(a=>W.has(a))}function D(t){return t.split(" ").filter(e=>e.length>=6&&!W.has(e))}function B(t,e){if(t.length<4||e.length<4)return!1;if(t===e)return!0;const[a,s]=t.length<=e.length?[t,e]:[e,t];if(a.length>=8&&!Z(a)&&s.includes(a))return!0;const i=new Set(D(e));return D(t).some(l=>i.has(l))}function O(t){return M.some(e=>e.id===t)}function E(t){return S.some(e=>e.id===t)}function ee(t){return t==="All"||t==="Advisory"||t==="Watch"||t==="Closed file"}function te(t){return t==="issue-desc"||t==="title-asc"||t==="reading-asc"}function j(t){const e=t.query.trim().toLowerCase(),a=g.filter(s=>t.jurisdictions.length>0&&!t.jurisdictions.includes(s.jurisdiction)||t.practices.length>0&&!t.practices.includes(s.practice)||t.posture!=="All"&&s.posture!==t.posture?!1:e?[s.title,s.citation,s.dek,s.author,s.id,k(s.jurisdiction).name,y(s.practice).name].join(" ").toLowerCase().includes(e):!0);return a.sort((s,i)=>t.sort==="title-asc"?s.title.localeCompare(i.title)||i.issue-s.issue:t.sort==="reading-asc"&&s.minutes-i.minutes||i.issue-s.issue),a}function K(t,e){const a=j(t);return a.some(s=>s.id===e)?a:[...g].sort((s,i)=>i.issue-s.issue)}function T(t){const e=$(t.client),a=e.length>=2,s=F(t.adversaries);if(!a&&s.length===0)return{status:"idle",hits:[]};const i=[];for(const r of A){const o=[r.client,...r.adversaries],c=a?o.find(m=>B(e,$(m))):void 0,d=o.find(m=>s.some(p=>B(p,$(m)))),h=c??d;if(!h)continue;const u=c?"The prospective client":"An adverse name";i.push({matterId:r.id,kind:"party",reason:`${u} overlaps “${h}” on ${r.id} (${r.caption}).`})}if(i.length>0)return{status:"overlap",hits:i};if(!a)return{status:"idle",hits:[]};const l=A.filter(r=>r.practice===t.practice&&r.jurisdiction===t.jurisdiction);if(l.length>0){const r=y(t.practice).name,o=k(t.jurisdiction).name;return{status:"watch",hits:l.map(c=>({matterId:c.id,kind:"desk",reason:`${c.id} is already open for ${r} under ${o}, with different party names.`}))}}return{status:"clear",hits:[]}}function ae(t){switch(t){case"idle":return"Waiting for a name";case"clear":return"No open-book overlap";case"watch":return"Same desk, different names";case"overlap":return"Party overlap — hold the file"}}function se(t){switch(t){case"idle":return"Conflict screen is waiting for a name.";case"clear":return"No open-book overlap.";case"watch":return"Watch. Same desk as an open matter, different names.";case"overlap":return"Party overlap. The simulated file would be held."}}function ie(t){return t==="clear"?"OPEN":t==="watch"?"WATCH":t==="overlap"?"HELD":null}function re(t){const e=[];return t.client.trim().length<2&&e.push({field:"client",message:"Name the prospective client with at least two characters."}),/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t.email.trim())||e.push({field:"email",message:"Enter an email so the slip can name a correspondent. Nothing is sent."}),t.summary.trim().length<24&&e.push({field:"summary",message:"Write at least 24 characters so the slip has a caption."}),e}function H(t){return t.trim().toLowerCase().replace(/\s+/g," ")}function ne(t){let e=2166136261;for(let a=0;a<t.length;a+=1)e^=t.charCodeAt(a),e=Math.imul(e,16777619);return e>>>0}function oe(t){return[$(t.client),H(t.email),F(t.adversaries).slice().sort().join(","),t.jurisdiction,t.practice,H(t.summary)].join("|")}function le(t){const e=ne(oe(t)),a=e%9e3+1e3,s=N[e%N.length]??"A";return`AGM-2026-${a}${s}`}function L(){return{client:"",email:"",adversaries:"",jurisdiction:"quay-charter",practice:"permitting",summary:"",errors:[],reference:"",disposition:""}}function R(){return{query:"",jurisdictions:[],practices:[],posture:"All",sort:"issue-desc"}}const ce=""+new URL("aldergate-reading-room-BZsWkraT.webp",import.meta.url).href,de=""+new URL("aldergate-ledger-bindery-BB3AgQlV.webp",import.meta.url).href;function n(t){return t.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}const he="Sample regulatory counsel data for demonstration only; nothing on this page is legal advice, creates a client relationship, or submits a filing.";function ue(){return`<svg class="am-seal" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
    <rect x="1.5" y="1.5" width="61" height="61" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
    <path d="M12 40h40M12 44h40" fill="none" stroke="currentColor" stroke-width="1"></path>
    <path d="M32 14v22" fill="none" stroke="currentColor" stroke-width="1.5"></path>
    <circle cx="32" cy="14" r="2.2" fill="currentColor"></circle>
  </svg>`}function w(t){return t.map(e=>`<p>${n(e)}</p>`).join("")}function b(t,e,a){const s=t===a?" selected":"";return`<option value="${n(t)}"${s}>${n(e)}</option>`}function C(t,e){return t.find(a=>a.field===e)}function P(t,e,a){return C(t,e)?`am-err-${e}`:a}function U(t){const e=T(t);return`<p id="am-screen-status" class="am-screen-status">${n(ae(e.status))}</p>
    <p class="am-screen-detail">${n(me(e))}</p>
    <ol class="am-lattice" id="am-lattice">${A.map(a=>pe(a.id,a.caption,e)).join("")}</ol>`}function me(t){return t.hits.length===0?t.status==="clear"?"No party overlap across the six open matters.":"Enter a prospective client or adverse party to screen against the open book.":t.hits.map(e=>e.reason).join(" ")}function pe(t,e,a){const s=a.hits.find(r=>r.matterId===t),i=(s==null?void 0:s.kind)??"quiet",l=i==="party"?"Party overlap":i==="desk"?"Same desk":"On the book";return`<li class="am-lattice-row is-${i}">
    <span class="am-om">${n(t)}</span>
    <span class="am-lattice-caption">${n(e)}</span>
    <span class="am-flag">${l}</span>
  </li>`}function fe(t,e){if(!e)return q("Note missing",'<p id="am-dialog-note">That memorandum is not in this issue.</p>',"");const a=K(t.filters,e.id),s=a.findIndex(h=>h.id===e.id),i=!j(t.filters).some(h=>h.id===e.id),l=k(e.jurisdiction),r=y(e.practice),o=i?"Outside the current filter; stepping follows issue order.":`Note ${s+1} of ${a.length} in current order.`,c=`<p class="am-meta" id="am-dialog-note">${n(e.citation)} · ${n(l.name)} · ${n(r.name)} · ${n(e.posture)}</p>
    <p>By ${n(e.author)} · ${n(e.houseDate)} · ${e.minutes} min read · ${n(l.instrument)}</p>
    <p class="am-position">${n(o)}</p>
    <h3>Question presented</h3>
    ${w([e.question])}
    <h3>Short answer</h3>
    ${w([e.answer])}
    <h3>Facts</h3>
    ${w(e.facts)}
    <h3>Analysis</h3>
    ${w(e.analysis)}
    <h3>Limits</h3>
    ${w([e.limits])}`,d=`<button type="button" id="am-memo-prev" data-action="memo-step" data-step="-1"${s<=0?" disabled":""}>Previous note</button>
    <button type="button" id="am-memo-next" data-action="memo-step" data-step="1"${s<0||s>=a.length-1?" disabled":""}>Next note</button>`;return q(e.title,c,d,"am-dialog--memo")}function be(t){const e=t.intake,a=T(e),s=k(e.jurisdiction),i=y(e.practice),l=e.disposition==="HELD"?"Held for conflicts review":e.disposition==="WATCH"?"Watch — same desk, different names":"Open for intake",r=e.adversaries.trim()||"None named",o=a.hits.length>0?`<ul class="am-hit-list">${a.hits.map(h=>`<li>${n(h.reason)}</li>`).join("")}</ul>`:"<p>No party on the open book matches these names.</p>",c=`<p class="am-stamp" aria-hidden="true">${n(e.disposition||"SLIP")}</p>
    <p id="am-dialog-note">Local demo slip only — stays in this browser, submits no filing, and is not legal advice.</p>
    <dl class="am-slip">
      <div><dt>Disposition</dt><dd>${n(e.disposition||"—")}</dd></div>
      <div><dt>Client</dt><dd>${n(e.client.trim())}</dd></div>
      <div><dt>Correspondent</dt><dd>${n(e.email.trim())}</dd></div>
      <div><dt>Adverse</dt><dd>${n(r)}</dd></div>
      <div><dt>Jurisdiction</dt><dd>${n(s.name)}</dd></div>
      <div><dt>Practice</dt><dd>${n(i.name)}</dd></div>
      <div><dt>Caption</dt><dd>${n(e.summary.trim())}</dd></div>
    </dl>
    <h3>Screen</h3>
    ${o}`,d=`<span class="am-kicker">${n(l)}</span><span class="am-reference">${n(e.reference)}</span>`;return q(d,c,"","am-dialog--slip",!0)}function q(t,e,a,s="",i=!1){const l=a?`<div class="am-dialog-foot">${a}</div>`:"",r=i?t:n(t);return`<dialog id="am-dialog" class="am-dialog ${s}" aria-labelledby="am-dialog-title" aria-describedby="am-dialog-note" closedby="closerequest">
    <div class="am-dialog-head">
      <h2 id="am-dialog-title" tabindex="-1">${r}</h2>
      <button type="button" class="am-btn" data-action="close-dialog">Close</button>
    </div>
    <div class="am-dialog-body">${e}</div>
    ${l}
  </dialog>`}function ge(t){const e=t.dialog;if(!e)return"";if(e.kind==="docket")return be(t);const a=g.find(s=>s.id===e.id);return fe(t,a)}function ye(){const e=[...g].sort((a,s)=>s.issue-a.issue).slice(0,4).map((a,s)=>{const i=y(a.practice),l=String(s+1).padStart(2,"0");return`<li>
        <button type="button" class="am-text-btn" id="am-feature-${a.id}" data-action="open-memo" data-memo="${a.id}">
          <span class="am-feature-date">${l} · ${n(a.houseDate)}</span>
          <span class="am-cite">${n(a.citation)}</span>
          <span class="am-feature-title">${n(a.title)}</span>
          <span class="am-meta">${n(i.short)} · ${a.minutes} min read</span>
        </button>
      </li>`}).join("");return`<section class="am-issue" id="issue" aria-labelledby="am-issue-title">
    <div class="am-issue-copy">
      <p class="am-kicker">Vol. IV · Issue 14 · Spring 2026</p>
      <h1 id="am-issue-title">Regulatory memoranda</h1>
      <p class="am-dek">Filter nine issue notes by jurisdiction and practice, read counsel opinions, and screen prospective clients against the open book.</p>
      <figure class="am-plate am-plate--hero">
        <img src="${n(ce)}" alt="Reading room with an oak table, brass reading lamps, rag-paper folios, and walnut shelving" width="1280" height="714" fetchpriority="high" decoding="sync">
        <figcaption>Reading room</figcaption>
      </figure>
      <nav class="am-chapters" aria-label="Chapters in this issue">
        <a href="#practices"><span>02</span><span>Practices</span></a>
        <a href="#memoranda"><span>03</span><span>Memoranda</span></a>
        <a href="#desk"><span>04</span><span>Conflicts desk</span></a>
        <a href="#walk"><span>05</span><span>Counsel</span></a>
      </nav>
    </div>
    <aside class="am-in-issue" aria-labelledby="am-in-issue-title">
      <p class="am-kicker">01</p>
      <h2 id="am-in-issue-title">In this issue</h2>
      <ol>${e}</ol>
    </aside>
  </section>`}function ve(){return`<section class="am-section" id="practices" aria-labelledby="am-practices-title">
    <div class="am-section-head">
      <p class="am-kicker">02</p>
      <h2 id="am-practices-title">Practice desks</h2>
    </div>
    <p class="am-section-lead">Select a practice to filter the memorandum library.</p>
    <ul class="am-practice-list">${S.map(e=>{const a=g.filter(i=>i.practice===e.id).length,s=a===1?"1 note":`${a} notes`;return`<li>
      <button type="button" class="am-practice" data-action="filter-practice" data-practice="${e.id}">
        <span class="am-practice-index">${n(e.short)}</span>
        <span class="am-practice-name">${n(e.name)}</span>
        <span class="am-practice-blurb">${n(e.blurb)}</span>
        <span class="am-meta">${s}</span>
      </button>
    </li>`}).join("")}</ul>
  </section>`}function ke(t){const e=t.filters,a=j(e),s=M.map(r=>{const o=e.jurisdictions.includes(r.id);return`<button type="button" class="am-chip" id="am-jur-${r.id}" data-chip-group="jurisdiction" data-action="toggle-jurisdiction" data-jurisdiction="${r.id}" aria-pressed="${o?"true":"false"}">${n(r.short)}</button>`}).join(""),i=S.map(r=>{const o=e.practices.includes(r.id);return`<button type="button" class="am-chip" id="am-prac-${r.id}" data-chip-group="practice" data-action="toggle-practice" data-practice="${r.id}" aria-pressed="${o?"true":"false"}">${n(r.short)}</button>`}).join(""),l=a.length===0?'<div class="am-empty"><p>No memorandum matches this filter.</p><button type="button" class="am-btn" data-action="reset-filters">Reset filters</button></div>':`<ol class="am-memo-list">${a.map(r=>we(r)).join("")}</ol>`;return`<section class="am-section" id="memoranda" aria-labelledby="am-library-title">
    <div class="am-section-head">
      <p class="am-kicker">03</p>
      <h2 id="am-library-title">Memorandum library</h2>
    </div>
    <div class="am-library">
      <form id="am-filters" class="am-filters" role="search">
        <div class="am-field">
          <label for="am-search">Search the issue</label>
          <input id="am-search" name="search" type="search" enterkeyhint="search" value="${n(e.query)}" placeholder="Title, counsel, or citation" autocomplete="off">
        </div>
        <fieldset>
          <legend>Jurisdictions</legend>
          <p class="am-hint">Use arrow keys to navigate chips.</p>
          <div class="am-chipset">
            <button type="button" class="am-chip" id="am-jur-all" data-chip-group="jurisdiction" data-action="clear-jurisdictions" aria-pressed="${e.jurisdictions.length===0?"true":"false"}">All zones</button>
            ${s}
          </div>
        </fieldset>
        <fieldset>
          <legend>Practice areas</legend>
          <div class="am-chipset">
            <button type="button" class="am-chip" id="am-prac-all" data-chip-group="practice" data-action="clear-practices" aria-pressed="${e.practices.length===0?"true":"false"}">All desks</button>
            ${i}
          </div>
        </fieldset>
        <div class="am-field">
          <label for="am-posture">Note posture</label>
          <select id="am-posture" name="posture">
            ${b("All","All postures",e.posture)}
            ${b("Advisory","Advisory",e.posture)}
            ${b("Watch","Watch",e.posture)}
            ${b("Closed file","Closed file",e.posture)}
          </select>
        </div>
        <div class="am-field">
          <label for="am-sort">Sort</label>
          <select id="am-sort" name="sort">
            ${b("issue-desc","Issue, newest",e.sort)}
            ${b("title-asc","Title",e.sort)}
            ${b("reading-asc","Reading time, shortest",e.sort)}
          </select>
        </div>
        <button type="button" class="am-btn" data-action="reset-filters">Reset filters</button>
      </form>
      <div class="am-results" id="am-results">
        <p id="am-count" class="am-count">Showing ${a.length} of ${g.length} memoranda.</p>
        ${l}
      </div>
    </div>
  </section>`}function we(t){const e=k(t.jurisdiction),a=y(t.practice);return`<li class="am-memo">
    <p class="am-cite">${n(t.citation)}</p>
    <div class="am-memo-body">
      <h3>${n(t.title)}</h3>
      <p class="am-meta">${n(t.houseDate)} · ${n(e.short)} · ${n(a.short)} · ${n(t.posture)} · ${n(t.author)} · ${t.minutes} min</p>
      <p>${n(t.dek)}</p>
    </div>
    <button type="button" class="am-btn" id="am-open-${t.id}" data-action="open-memo" data-memo="${t.id}">Read memorandum</button>
  </li>`}function $e(t){const e=t.intake,a=e.summary.trim().length,s=e.errors,i=s.length>0?`<div role="alert" id="am-errors"><ul>${s.map(o=>`<li id="am-err-${o.field}">${n(o.message)}</li>`).join("")}</ul></div>`:"",l=e.reference?`<p id="am-confirm" class="am-confirm">Local reference <strong>${n(e.reference)}</strong> (${n(e.disposition)}) issued in this browser only.</p>`:"";return`<section class="am-section" id="desk" aria-labelledby="am-desk-title">
    <div class="am-section-head">
      <p class="am-kicker">04</p>
      <h2 id="am-desk-title">Conflicts desk</h2>
    </div>
    <p class="am-section-lead">Screen prospective parties against the six open matters and issue a local docket slip.</p>
    <h3 class="am-subhead">Open book</h3>
    <ol class="am-book">${A.map(o=>{const c=y(o.practice),d=k(o.jurisdiction),h=o.adversaries.join("; ");return`<li>
      <span class="am-om">${n(o.id)}</span>
      <span><strong>${n(o.client)}</strong> against ${n(h)}</span>
      <span>${n(o.caption)}</span>
      <span class="am-meta">${n(d.short)} · ${n(c.short)}</span>
    </li>`}).join("")}</ol>
    <form id="am-intake" class="am-intake" novalidate>
      <div class="am-fields">
        ${i}
        <div class="am-field">
          <label for="am-client">Prospective client</label>
          <input id="am-client" name="client" type="text" maxlength="120" autocomplete="off" required value="${n(e.client)}" placeholder="Prospective client" aria-invalid="${C(s,"client")?"true":"false"}" aria-describedby="${P(s,"client","am-client-hint")}">
          <p id="am-client-hint" class="am-hint">Enter a client name or select a sample below.</p>
        </div>
        <div class="am-field">
          <label for="am-email">Correspondent email</label>
          <input id="am-email" name="email" type="email" inputmode="email" maxlength="120" autocomplete="off" required value="${n(e.email)}" placeholder="you@desk.test" aria-invalid="${C(s,"email")?"true":"false"}" aria-describedby="${P(s,"email","am-email-hint")}">
          <p id="am-email-hint" class="am-hint">Local only — never transmitted.</p>
        </div>
        <div class="am-field">
          <label for="am-adverse">Adverse parties</label>
          <input id="am-adverse" name="adversaries" type="text" maxlength="280" autocomplete="off" value="${n(e.adversaries)}" placeholder="Separate names with commas">
        </div>
        <div class="am-field-row">
          <div class="am-field">
            <label for="am-intake-jurisdiction">Jurisdiction</label>
            <select id="am-intake-jurisdiction" name="jurisdiction">
              ${M.map(o=>b(o.id,o.name,e.jurisdiction)).join("")}
            </select>
          </div>
          <div class="am-field">
            <label for="am-intake-practice">Practice</label>
            <select id="am-intake-practice" name="practice">
              ${S.map(o=>b(o.id,o.name,e.practice)).join("")}
            </select>
          </div>
        </div>
        <div class="am-field">
          <label for="am-summary">Caption</label>
          <textarea id="am-summary" name="summary" maxlength="600" rows="5" required placeholder="The question, in a few sentences" aria-invalid="${C(s,"summary")?"true":"false"}" aria-describedby="${P(s,"summary","am-summary-count")}">${n(e.summary)}</textarea>
          <p id="am-summary-count" class="am-hint">${a} characters. 24 are required before a slip can be issued.</p>
        </div>
      </div>
      <div class="am-screen" id="am-screen" aria-live="off">
        ${U(e)}
      </div>
      <div class="am-form-actions">
        <button type="submit" class="am-btn am-btn--solid" id="am-submit">Issue docket slip</button>
        <button type="button" class="am-btn" data-action="fill-overlap">Load Kelp &amp; Cable overlap</button>
        <button type="button" class="am-btn" data-action="fill-watch">Load a desk watch</button>
        <button type="button" class="am-btn" data-action="fill-clear">Load a clear name</button>
        <button type="button" class="am-btn" data-action="reset-intake">Clear form</button>
      </div>
      ${l}
    </form>
  </section>`}function Te(){return`<section class="am-section" id="walk" aria-labelledby="am-walk-title">
    <div class="am-section-head">
      <p class="am-kicker">05</p>
      <h2 id="am-walk-title">Counsel directory</h2>
    </div>
    <div class="am-walk">
      <div>
        <h3 id="am-people-title">Assigned counsel</h3>
        <ul class="am-partners" id="people">${V.map(e=>`<li><span>${n(e.name)}</span><span class="am-meta">${n(e.seat)}</span></li>`).join("")}</ul>
      </div>
      <div class="am-plan-col" id="office">
      <figure class="am-plate am-plate--detail">
        <img src="${n(de)}" alt="Conflicts alcove and bindery workbench with sewn folios, bound ledgers, hand press, and walnut shelving" width="960" height="717" loading="lazy" decoding="async">
        <figcaption>Conflicts alcove and bindery</figcaption>
      </figure>
      <h3 id="am-office-title">Office plan</h3>
      <svg class="am-plan" viewBox="0 0 640 280" role="img" aria-labelledby="am-plan-title">
        <title id="am-plan-title">Schematic office layout</title>
        <rect x="8" y="8" width="624" height="264" fill="#FBF8F2" stroke="#1B1714" stroke-width="1.5"></rect>
        <path d="M220 8v264M460 8v264" stroke="#1B1714" stroke-width="1"></path>
        <text x="114" y="48" text-anchor="middle" fill="#5C4314" font-size="14" font-family="'Google Sans', system-ui, sans-serif">Reading room</text>
        <text x="114" y="150" text-anchor="middle" fill="#1B1714" font-size="18" font-family="'Google Sans', system-ui, sans-serif">The Minute</text>
        <text x="340" y="48" text-anchor="middle" fill="#5C4314" font-size="14" font-family="'Google Sans', system-ui, sans-serif">Conflicts alcove</text>
        <text x="340" y="150" text-anchor="middle" fill="#1B1714" font-size="18" font-family="'Google Sans', system-ui, sans-serif">Open book</text>
        <text x="550" y="48" text-anchor="middle" fill="#5C4314" font-size="14" font-family="'Google Sans', system-ui, sans-serif">Bindery</text>
        <text x="550" y="150" text-anchor="middle" fill="#1B1714" font-size="18" font-family="'Google Sans', system-ui, sans-serif">Slip press</text>
      </svg>
      </div>
    </div>
  </section>`}function Se(){return`<footer class="am-footer">
    <p>${n(he)}</p>
    <nav aria-label="Footer navigation">
      <a href="#issue">Issue</a>
      <a href="#practices">Practices</a>
      <a href="#memoranda">Memoranda</a>
      <a href="#desk">Conflicts desk</a>
      <a href="#walk">Counsel</a>
      <a href="#office">Office plan</a>
    </nav>
    <p class="am-meta">Aldergate Minute</p>
  </footer>`}function Ce(t){const e=t.measure==="reading";return`<div class="am-shell" data-measure="${t.measure}">
    <header class="am-mast">
      <div class="am-mast-brand">
        ${ue()}
        <div>
          <p class="am-kicker">Regulatory counsel desk</p>
          <p class="am-wordmark">Aldergate Minute</p>
        </div>
      </div>
      <nav class="am-nav" aria-label="Issue">
        <a href="#issue">Issue</a>
        <a href="#practices">Practices</a>
        <a href="#memoranda">Memoranda</a>
        <a href="#desk">Conflicts desk</a>
        <a href="#walk">Counsel</a>
      </nav>
      <button type="button" class="am-btn" id="am-measure" data-action="toggle-measure" aria-pressed="${e?"true":"false"}">${e?"Switch to broad sheet":"Switch to reading measure"}</button>
    </header>
    <main id="content" tabindex="-1">
      ${ye()}
      ${ve()}
      ${ke(t)}
      ${$e(t)}
      ${Te()}
    </main>
    ${Se()}
  </div>
  ${ge(t)}`}const x="Aldergate Minute",Ae={client:"Kelp & Cable Cooperative",email:"desk@kelp-cable.test",adversaries:"North Fen Grid Authority",jurisdiction:"alder-compact",practice:"data-transfer",summary:"Whether the sensor feed may sit outside the Compact."},Me={client:"Harbor Tea Room",email:"tea@harbor-room.test",adversaries:"",jurisdiction:"quay-charter",practice:"permitting",summary:"Night flour deliveries under Charter section 14."},je={client:"Harbor Tea Room",email:"tea@harbor-room.test",adversaries:"",jurisdiction:"brine-shelf",practice:"data-transfer",summary:"Cross-border storage review for a local tea-room ledger."};function Ee(t,e,a){if(e<=0)return null;switch(a){case"ArrowRight":case"ArrowDown":return(t+1)%e;case"ArrowLeft":case"ArrowUp":return(t-1+e)%e;case"Home":return 0;case"End":return e-1;default:return null}}function Le(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}function Pe(t){return typeof t=="string"&&g.some(e=>e.id===t)}class xe{constructor(e){f(this,"root");f(this,"state",{filters:R(),measure:"broad",dialog:null,intake:L()});f(this,"focusSelector",null);f(this,"focusPreventScroll",!1);f(this,"scrollMode","keep");f(this,"opener",null);f(this,"renderGeneration",0);f(this,"lastCount",-1);f(this,"lastStatus","");this.root=e,this.root.addEventListener("click",a=>{this.onClick(a)}),window.addEventListener("scroll",()=>this.markChapter(),{passive:!0}),window.addEventListener("resize",()=>this.markChapter()),this.render()}render(){var r,o;this.renderGeneration+=1;const e=this.renderGeneration,a=window.scrollY;this.root.innerHTML=Ce(this.state),this.bind(),this.syncTitle(),this.scrollMode==="memoranda"?(r=document.getElementById("memoranda"))==null||r.scrollIntoView({behavior:Le()?"auto":"smooth",block:"start"}):window.scrollTo(0,a);const s=this.root.querySelector("#am-dialog");s instanceof HTMLDialogElement&&(X(s),s.addEventListener("close",()=>{var d;if(e!==this.renderGeneration)return;this.state.dialog=null,document.title=x;const c=this.opener;this.opener=null,c&&((d=document.getElementById(c))==null||d.focus())}),s.open||s.showModal(),window.scrollTo(0,a));const i=this.focusSelector?this.root.querySelector(this.focusSelector):null,l=i instanceof HTMLButtonElement&&i.disabled;i&&!l?i.focus({preventScroll:this.focusPreventScroll}):s instanceof HTMLDialogElement&&((o=s.querySelector("#am-dialog-title"))==null||o.focus()),this.announceCount(j(this.state.filters).length),this.announceScreen(T(this.state.intake).status),this.markChapter(),this.scrollMode="keep",this.focusSelector=null,this.focusPreventScroll=!1}markChapter(){const e=["issue","practices","memoranda","desk","walk"],a=this.root.querySelector(".am-mast"),i=a instanceof HTMLElement&&getComputedStyle(a).position==="sticky"?Math.ceil(a.getBoundingClientRect().height)+64:32;let l=e[0]??"issue";for(const d of e){const h=document.getElementById(d);h&&h.getBoundingClientRect().top<=i&&(l=d)}const r=document.documentElement;r.scrollHeight>window.innerHeight+120&&window.scrollY+window.innerHeight>=r.scrollHeight-4&&(l=e[e.length-1]??l),this.root.querySelectorAll(".am-nav a, .am-footer nav a, .am-chapters a").forEach(d=>{d.getAttribute("href")===`#${l}`?d.setAttribute("aria-current","location"):d.removeAttribute("aria-current")})}syncTitle(){const e=this.state.dialog;if((e==null?void 0:e.kind)==="memo"){const a=g.find(s=>s.id===e.id);document.title=a?`${a.title} — Aldergate Minute`:x;return}if((e==null?void 0:e.kind)==="docket"&&this.state.intake.reference){document.title=`${this.state.intake.reference} — Aldergate Minute`;return}document.title=x}announceCount(e){if(e===this.lastCount)return;this.lastCount=e;const a=document.getElementById("am-count-live");a&&(a.textContent=`Showing ${e} of ${g.length} memoranda.`)}announceScreen(e){if(e===this.lastStatus)return;this.lastStatus=e;const a=document.getElementById("am-screen-live");a&&(a.textContent=se(e))}paintScreen(){const e=this.root.querySelector("#am-screen");e&&(e.innerHTML=U(this.state.intake),this.announceScreen(T(this.state.intake).status))}rememberOpener(e){e.id&&(this.opener=e.id)}applySample(e){this.state.intake={...L(),...e},this.focusSelector="#am-submit",this.focusPreventScroll=!0,this.render()}bind(){var a,s,i,l,r;(a=this.root.querySelector("#am-filters"))==null||a.addEventListener("submit",o=>{o.preventDefault()}),(s=this.root.querySelector("#am-filters"))==null||s.addEventListener("keydown",o=>{var p;if(!(o instanceof KeyboardEvent))return;const c=o.target;if(!(c instanceof HTMLButtonElement))return;const d=c.dataset.chipGroup;if(!d)return;const h=[...this.root.querySelectorAll(`[data-chip-group="${d}"]`)],u=h.indexOf(c),m=Ee(u,h.length,o.key);m!==null&&(o.preventDefault(),(p=h[m])==null||p.focus())}),(i=this.root.querySelector("#am-search"))==null||i.addEventListener("input",o=>{const c=o.currentTarget;if(!(c instanceof HTMLInputElement))return;const d=c.selectionStart??c.value.length;this.state.filters.query=c.value,this.focusSelector="#am-search",this.focusPreventScroll=!0,this.render();const h=this.root.querySelector("#am-search");h==null||h.focus({preventScroll:!0}),h==null||h.setSelectionRange(d,d),this.focusSelector=null}),(l=this.root.querySelector("#am-posture"))==null||l.addEventListener("change",o=>{const c=o.currentTarget.value;ee(c)&&(this.state.filters.posture=c,this.focusSelector="#am-posture",this.focusPreventScroll=!0,this.render())}),(r=this.root.querySelector("#am-sort"))==null||r.addEventListener("change",o=>{const c=o.currentTarget.value;te(c)&&(this.state.filters.sort=c,this.focusSelector="#am-sort",this.focusPreventScroll=!0,this.render())});const e=this.root.querySelector("#am-intake");e==null||e.addEventListener("input",o=>{this.onIntakeEdit(o.target)}),e==null||e.addEventListener("change",o=>{this.onIntakeEdit(o.target)}),e==null||e.addEventListener("submit",o=>{o.preventDefault(),this.onSubmitIntake()})}onIntakeEdit(e){var s,i,l,r,o,c;if(!(e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement))return;if(e.name==="client"&&(this.state.intake.client=e.value),e.name==="email"&&(this.state.intake.email=e.value),e.name==="adversaries"&&(this.state.intake.adversaries=e.value),e.name==="summary"&&(this.state.intake.summary=e.value),e.name==="jurisdiction"&&O(e.value)&&(this.state.intake.jurisdiction=e.value),e.name==="practice"&&E(e.value)&&(this.state.intake.practice=e.value),this.state.intake.errors.length>0){this.state.intake.errors=[],(s=this.root.querySelector("#am-errors"))==null||s.remove(),(i=this.root.querySelector("#am-client"))==null||i.setAttribute("aria-describedby","am-client-hint"),(l=this.root.querySelector("#am-email"))==null||l.setAttribute("aria-describedby","am-email-hint"),(r=this.root.querySelector("#am-summary"))==null||r.setAttribute("aria-describedby","am-summary-count");for(const d of["am-client","am-email","am-summary"])(o=this.root.querySelector(`#${d}`))==null||o.setAttribute("aria-invalid","false")}this.state.intake.reference&&(this.state.intake.reference="",this.state.intake.disposition="",(c=this.root.querySelector("#am-confirm"))==null||c.remove());const a=this.root.querySelector("#am-summary-count");if(a){const d=this.state.intake.summary.trim().length;a.textContent=`${d} characters. 24 are required before a slip can be issued.`}this.paintScreen()}onSubmitIntake(){var i;const e=re(this.state.intake),a=T(this.state.intake),s=ie(a.status);if(s||e.push({field:"client",message:"Name the prospective client before a slip can be issued."}),e.length>0||!s){this.state.intake.errors=e,this.state.dialog=null;const l=((i=e[0])==null?void 0:i.field)??"client";this.focusSelector=l==="email"?"#am-email":l==="summary"?"#am-summary":"#am-client",this.render();return}this.state.intake.errors=[],this.state.intake.reference=le(this.state.intake),this.state.intake.disposition=s,this.state.dialog={kind:"docket"},this.opener="am-submit",this.render()}onClick(e){var i,l;const a=(i=e.target)==null?void 0:i.closest("button");if(!(a instanceof HTMLButtonElement)||a.disabled)return;const s=a.dataset.action;if(s)switch(s){case"toggle-measure":this.state.measure=this.state.measure==="broad"?"reading":"broad",this.focusSelector="#am-measure",this.focusPreventScroll=!0,this.render();break;case"toggle-jurisdiction":{const r=a.dataset.jurisdiction;if(!r||!O(r))return;this.state.filters.jurisdictions=G(this.state.filters.jurisdictions,r),this.focusSelector=`#am-jur-${r}`,this.focusPreventScroll=!0,this.render();break}case"clear-jurisdictions":this.state.filters.jurisdictions=[],this.focusSelector="#am-jur-all",this.focusPreventScroll=!0,this.render();break;case"toggle-practice":{const r=a.dataset.practice;if(!r||!E(r))return;this.state.filters.practices=G(this.state.filters.practices,r),this.focusSelector=`#am-prac-${r}`,this.focusPreventScroll=!0,this.render();break}case"clear-practices":this.state.filters.practices=[],this.focusSelector="#am-prac-all",this.focusPreventScroll=!0,this.render();break;case"filter-practice":{const r=a.dataset.practice;if(!r||!E(r))return;this.state.filters.practices=[r],this.focusSelector=`#am-prac-${r}`,this.scrollMode="memoranda",this.render();break}case"reset-filters":this.state.filters=R(),this.focusSelector="#am-search",this.focusPreventScroll=!0,this.render();break;case"open-memo":{const r=a.dataset.memo;if(!Pe(r))return;this.rememberOpener(a),this.state.dialog={kind:"memo",id:r},this.render();break}case"memo-step":{const r=this.state.dialog;if(!r||r.kind!=="memo")return;const o=Number(a.dataset.step);if(o!==-1&&o!==1)return;const c=K(this.state.filters,r.id),d=c.findIndex(u=>u.id===r.id),h=c[d+o];if(!h)return;this.state.dialog={kind:"memo",id:h.id},this.focusSelector=o===1?"#am-memo-next":"#am-memo-prev",this.render();break}case"close-dialog":(l=this.root.querySelector("#am-dialog"))==null||l.close();break;case"fill-overlap":this.applySample(Ae);break;case"fill-watch":this.applySample(Me);break;case"fill-clear":this.applySample(je);break;case"reset-intake":this.state.intake=L(),this.focusSelector="#am-client",this.focusPreventScroll=!0,this.render();break}}}function G(t,e){return t.includes(e)?t.filter(a=>a!==e):[...t,e]}const z=document.querySelector("#app");if(!(z instanceof HTMLElement))throw new Error("Aldergate Minute mount node #app is missing.");new xe(z);
