var Q=Object.defineProperty;var Y=(e,t,a)=>t in e?Q(e,t,{enumerable:!0,configurable:!0,writable:!0,value:a}):e[t]=a;var y=(e,t,a)=>Y(e,typeof t!="symbol"?t+"":t,a);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function a(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(r){if(r.ep)return;r.ep=!0;const s=a(r);fetch(r.href,s)}})();const U=[{id:"year",label:"The Year",href:"#year"},{id:"faculties",label:"Faculties",href:"#faculties"},{id:"seminars",label:"Seminars",href:"#seminars"},{id:"review",label:"Review",href:"#review"},{id:"visit",label:"Visit",href:"#visit"}],X=["All","Lecture","Field walk","Studio","Colloquy"],_=["All","Open","Waitlist","Closed"],B=[{id:"code-asc",label:"Catalog code"},{id:"hours-desc",label:"Contact hours"},{id:"title-asc",label:"Title"}],A={title:"Arriving by the long water",author:"Ada Quillan, Rector of Studies (fictional)",paragraphs:["The firth does not hurry, and a first term at Northglass is not supposed to hurry either. You come down Lantern Walk while the tide is still deciding, and the college looks smaller than the water. That is the proportion we keep in the story.","The year has three chapters. Bracken is for walking and for argument that still has mud on it. Frost is for the loft, the bindery, and the long table. Meltwater is for maps that have to be redrawn because the channel moved. None of these dates is a ministry timetable. They are fixtures so a prospectus can be specific.","The tutors named in this issue — Ione Pell, Calder Voss, Maren Quill, Nessa Brant, and Soren Hale — are characters. The Porter's Window will take a simulated slate and hand back a reference such as NGC-REQ. It will not take glassmarks, cards, or a signature. If you borrow the design, replace the firth with a real place, and retire the disclosure only when the sentences become true."]},$=[{id:"letters",name:"Letters & Rhetoric",shortName:"Letters",charge:"Sentences that can survive being read into wind.",dean:"Ione Pell",paragraphs:["The faculty keeps no prize list. A paper is finished when a classmate can argue with it without being made small. In Bracken the colloquy meets in Lantern Library bay 3, where the window faces the water and the radiator is a rumor.","Students read weather notes, parish sentences, and their own drafts aloud. The standard is not ornament. A sentence has to remain standing after the reader sits down. Dean Pell, a fictional appointment, edits with a pencil and refuses anonymous praise."]},{id:"ecology",name:"Firth Ecology",shortName:"Ecology",charge:"The shore as a document that revises itself.",dean:"Calder Voss",paragraphs:["Students count, sketch, and then write the argument the count will not make on its own. No specimen leaves the firth. The chart room holds copies, not trophies, and the copies are stamped as fabricated teaching plates.","A field walk is not a scenic hour. The same kelp line is walked twice so the notebook has to admit that Tuesday and Thursday disagreed. Dean Voss, invented for this prospectus, treats that disagreement as the lesson."]},{id:"craft",name:"Instrument Craft",shortName:"Craft",charge:"Clocks, bindings, and the ethics of repair.",dean:"Maren Quill",paragraphs:["The loft is a studio, not a museum. When the tide clock loses a minute, the seminar asks who benefits from the wrong minute before anyone reaches for a tool. Repair without that question is only tidiness.","The bindery smells like warm paste in the story and teaches a binding that can go back into the water-damaged pamphlet it came from. Dean Quill is a character. The Friday demonstration in Frost term is part of the fiction."]},{id:"memory",name:"Civic Memory",shortName:"Memory",charge:"Records, omissions, and the maps that followed them.",dean:"Soren Hale",paragraphs:["The parish ledger used in seminar is a typeset facsimile invented for this demo. It contains no real household. The work is to notice a blank and to say, in public, what a blank can and cannot prove.","Maps in Meltwater are drawn in pencil until the channel has been walked that week. Dean Hale, fictional, tells students that a printed shoreline is a claim. Ink is allowed only after the claim is spoken aloud."]}],b=[{id:"bracken",name:"Bracken",dates:"7 September – 4 December",kicker:"Paths still open",paragraphs:['Bracken is the term that still smells like the path. In the synthetic calendar it runs from 7 September to 4 December, and this demo places its own "today" — 26 November 2026 — inside that span. Teaching begins outside and comes in only when mist sits on the jetty.',"Letters students read a weather note aloud until the sentence can stand without its writer in the room. Ecology students walk the kelp line twice a week and keep the disagreement. The bindery takes a few students who would rather learn paste before they learn a theory of paste."],rhythm:[{when:"Dawn",what:"East jetty bird count, recorded and left unsigned"},{when:"Second bell",what:"Colloquy in Lantern Library bay 3"},{when:"Dusk",what:"Bindery open bench on Bracken Wednesdays"}]},{id:"frost",name:"Frost",dates:"11 January – 26 March",kicker:"The loft takes the center",paragraphs:["Frost runs from 11 January to 26 March in the same invented year. The firth tightens and the instrument loft becomes the center of the college. The tide clock loses a minute. Craft students are asked not to correct it until they can say whose day that minute belonged to.","Civic memory moves to the parish ledger facsimile and looks for the blank beside the boat tax. The review is edited at the long table, with the house rule that a metaphor has to survive being read next to a number."],rhythm:[{when:"Morning",what:"Instrument loft, clock bench, no spectators in the first hour"},{when:"Midday",what:"Memory hall lecture on the omitted column"},{when:"Evening",what:"Long table, review pages, pencils only"}]},{id:"meltwater",name:"Meltwater",dates:"13 April – 25 June",kicker:"Last term's map is embarrassed",paragraphs:["Meltwater runs from 13 April to 25 June. Channels open, and the map printed in Frost is already wrong. Field walks return with pencil and a refusal to ink the shoreline until the path has been walked that week.","Visiting scholars in the story are told the chart room has eight chairs and that closed means closed. Letters students read weather aloud again, this time as a sentence meant for the jetty, not the library."],rhythm:[{when:"Morning",what:"Glassmere path, pencil maps, no ink"},{when:"Midday",what:"Chart room colloquy, eight chairs, door shut at capacity"},{when:"Afternoon",what:"Weather read aloud from the east jetty"}]}],m=[{code:"NGC-L-14",title:"Margins of the Firth",faculty:"letters",term:"bracken",format:"Colloquy",seats:"Open",hours:2,tutor:"Ione Pell",room:"Lantern Library bay 3",meeting:"Tuesdays at the second bell",blurb:"A colloquy on how a shore description becomes an argument, using pamphlets written for this demo and drafts the room is willing to hear twice.",readings:["A Grammar of Incoming Weather — Northglass pamphlet, fabricated","Marginal Hands — seminar folio, fabricated"],dossier:["Each week one student brings a description of the same stretch of shore and reads it standing. The room's job is to find the sentence that smuggles in a conclusion. Tutor Pell stops the hour if praise arrives before a question.","The two readings are collegium pamphlets invented for the prospectus. They are not editions you can buy, and they are not stand-ins for a published critic. Bring a pencil. The bay holds twelve chairs in the story, and this section still has names open."]},{code:"NGC-E-07",title:"Tide Tables as Argument",faculty:"ecology",term:"bracken",format:"Field walk",seats:"Open",hours:3,tutor:"Calder Voss",room:"East jetty",meeting:"Thursdays at the posted low water",blurb:"Walk the jetty with a fabricated tide table and write the claim the numbers refuse to make for you.",readings:["Glassmere Tide Plate XIV — teaching plate, fabricated","Counting Without a Trophy — field card, fabricated"],dossier:["The tide plate is a drawn table, not a harbormaster's document. Students compare it with what the jetty is doing that Thursday and write a margin note when the plate is proud of itself. Nothing is collected from the water.","Three contact hours include the walk back up Lantern Walk, because the argument usually changes on the hill. Seats are open in this story. Boots are assumed. The college does not issue them."]},{code:"NGC-C-09",title:"Paper, Salt, and Binding",faculty:"craft",term:"bracken",format:"Studio",seats:"Open",hours:3,tutor:"Maren Quill",room:"Bindery",meeting:"Wednesdays, paste warm by dusk",blurb:"Sew a pamphlet that could survive a splash, then write why that survival is not the same thing as telling the truth.",readings:["A Paste Ledger — bindery card, fabricated","Salt on the Fore-edge — studio note, fabricated"],dossier:["Students sew a single signature from paper the story says was sized for damp air. The technical lesson is short on purpose. The longer lesson is a label: what the binding protects, and what it hides.","The studio has open names for Bracken. Tools stay in the bindery. The pamphlet you leave with is a prop from a fictional bench, not a certificate."]},{code:"NGC-C-22",title:"Repairing the Tide Clock",faculty:"craft",term:"frost",format:"Studio",seats:"Waitlist",hours:4,tutor:"Maren Quill",room:"Instrument loft",meeting:"Mondays through Frost term",blurb:"The loft clock is one minute late in the story. The studio decides who that minute belongs to before it decides how to move the hand.",readings:["Minute Lost, Minute Kept — loft dialogue, fabricated","A Bench Without Spectators — studio rule card, fabricated"],dossier:["Four contact hours, the heaviest load in this prospectus. The first hour has no spectators, even in fiction. Students log who would be early, late, or unpaid if the minute were repaired in silence.","Names are waitlisted. A waitlist here is a narrative state, not a queue the porter will honor. Adding it to a slate records interest. It reserves nothing."]},{code:"NGC-M-03",title:"What the Parish Ledger Forgot",faculty:"memory",term:"frost",format:"Lecture",seats:"Open",hours:2,tutor:"Soren Hale",room:"Memory hall",meeting:"Wednesdays after the midday bell",blurb:"Read a fabricated parish ledger for the blank beside the boat tax and practice saying what the blank cannot prove.",readings:["Ledger Facsimile, Boat Tax Opening — invented document","On Blanks — lecture strip, fabricated"],dossier:["The facsimile was typeset for this demo. The households are not historical people, and the sums are not archival. The lecture treats the blank column as a problem of inference, not as a mystery to be decorated.","Two hours, open names. Students leave with a paragraph that states one thing the blank supports and one thing it does not. Decorative suspicion is edited out."]},{code:"NGC-L-31",title:"Reading Weather Aloud",faculty:"letters",term:"meltwater",format:"Lecture",seats:"Open",hours:2,tutor:"Ione Pell",room:"Lantern Library, then the jetty",meeting:"Fridays, fair or not, in the story",blurb:"A public sentence about the day's weather, revised until a stranger on the jetty could repeat it without the writer's tone to help.",readings:["Jetty Sentences — student sheet, fabricated","Weather Without a Moral — lecture note, fabricated"],dossier:["The hour begins indoors and ends on the east jetty if the story's weather allows. The lecture is about address: who the sentence thinks is listening. Mood is not banned. Unexamined mood is.","Open names for Meltwater. This is not a performance class and there is no recital. The deliverable is one sentence a classmate can carry."]},{code:"NGC-E-18",title:"Kelp Lines and Property",faculty:"ecology",term:"meltwater",format:"Colloquy",seats:"Closed",hours:2,tutor:"Nessa Brant",room:"Chart room",meeting:"Tuesdays, door shut at eight",blurb:"Eight chairs. The story says they are filled. The colloquy asks where a kelp line becomes a boundary and who drew it.",readings:["Chart Room Plate 8 — fabricated","A Line Is a Decision — colloquy card, fabricated"],dossier:["Nessa Brant, a fictional tutor, runs the only closed seminar in this index so the interface has to mean it. Closed is not a style of button. The slate will refuse the code.",'The plate shows a kelp line and three invented claims about who may walk it. No legal advice is offered, and no real shoreline is described. The hour exists to make "closed" legible.']},{code:"NGC-M-11",title:"A Map That Refuses a Border",faculty:"memory",term:"meltwater",format:"Field walk",seats:"Waitlist",hours:3,tutor:"Soren Hale",room:"Glassmere path",meeting:"Saturdays when the path is dry in the story",blurb:"Walk with a pencil map from Frost term and mark every place the ground will not support the line.",readings:["Frost Map, Uninked — seminar sheet, fabricated","Refusal Marks — field legend, fabricated"],dossier:["The walk uses a map drawn earlier in the fictional year and treats its confidence as the thing under review. Students add refusal marks where the path, the channel, or a gate disagrees with the line.","Waitlisted in the story. Three hours, including the argument on the way back. A slate can carry the code as interest. The porter's reference will not turn that interest into a place."]}],R=[{id:"notebook",kicker:"Firth Ecology",title:"On keeping a field notebook that argues back",author:"Calder Voss (fictional)",dek:"A notebook that only records is a drawer. A notebook that argues can be taught.",body:["I ask students to keep two facing pages. The left page is what the jetty did. The right page is what they were tempted to conclude before the walk ended. If the right page is wittier than the left, we read the right page aloud until it gets embarrassed.","This is not a method you can license, and it is not fieldwork from a real firth. Glassmere is a place we drew so the prospectus would have weather. The useful part, if you are borrowing the page, is the refusal to let a charming sentence outrun a count.","A trophy notebook is full of finds. Ours is supposed to be full of corrections. Thursday is allowed to insult Tuesday. That insult, written cleanly, is the essay."]},{id:"minute",kicker:"Instrument Craft",title:"The clock that lost a minute to the tide",author:"Maren Quill (fictional)",dek:"The loft clock is late on purpose, so repair has to introduce itself.",body:["Someone in an earlier chapter of this fiction set the tide clock a minute slow and then left the loft. I kept the error because a studio that only celebrates skill will repair anything put in front of it, including a lie that happens to tick.","Before a student moves the hand, they write a short ledger: who arrives by this clock, who is paid by it, who waits. The names are invented, which we say in the first line so the exercise cannot costume itself as history.","If the minute is restored, the log stays in the case. Skill without the log is a shine. I am not a real horologist, and the clock is a drawing of a problem. The problem is still a good one to design a studio around."]},{id:"blank-column",kicker:"Civic Memory",title:"A blank column is not a silence",author:"Soren Hale (fictional)",dek:"The parish ledger in Memory hall was typeset for this issue. Its gaps are assigned, not discovered.",body:["A blank beside a column of boat-tax figures looks like an invitation to imagine a missing people. That invitation is the mistake I built the facsimile to provoke. The households are not withheld. They were never there. I need students to feel the pull toward romance and then decline it in writing.","We practice a plain pair of sentences. This blank is consistent with a clerk who skipped a line. This blank is not evidence of a family the college can name. Both sentences are allowed to stand. Only one of them is allowed to grow adjectives.","The ledger will not be cited outside this demo. If the exercise travels, it should travel as a warning about handsome archives, not as an archive."]}],T=[{id:"day",label:"Day pupil",glassmarksPerTerm:4200,summary:"Library bay, field walks, and the midday table in the story. No bed in the east wing. You leave Lantern Walk before the lamps are the only light.",includes:["A chair in the seminars you are allowed to name","Midday table on teaching days, in the fiction","No east-wing bed and no loft key"]},{id:"residential",label:"Residential fellow",glassmarksPerTerm:9800,summary:"A bed in the east wing of the story, loft hours, and three tables a day. The heaviest illustrated figure, and still not an invoice.",includes:["East-wing bed, fictional, shared landing","Loft hours outside the first silent hour","Three tables a day in the story"]},{id:"visiting",label:"Visiting scholar",glassmarksPerTerm:1600,summary:"One seminar, a chart-room chair when the door is open, and no bindery bench. The lightest figure, meant for a single chapter of the year.",includes:["One seminar on the slate, not four","Chart room when the colloquy is not closed","No bindery bench and no bed"]}];function x(e){return $.find(t=>t.id===e)}function O(e){return b.find(t=>t.id===e)}function z(e){return m.find(t=>t.code===e)}function j(e){return T.find(t=>t.id===e)}function K(e,t){let a=!1;const o=d=>{const l=e.getBoundingClientRect();return d.clientX<l.left||d.clientX>l.right||d.clientY<l.top||d.clientY>l.bottom};let r=!1,s=!1;const i=d=>{const l=e;if(!(l instanceof HTMLElement))return!1;const p=d.target;if(p instanceof Node&&l.contains(p)&&p!==l)return!1;const f=l.getBoundingClientRect(),C=d.clientX<f.left||d.clientX>f.right||d.clientY<f.top||d.clientY>f.bottom;return p===l?C:C||p===e||p instanceof Node&&e.contains(p)&&!l.contains(p)},c=()=>{window.setTimeout(()=>{e.isConnected&&e.open&&e.close()},0)},u=d=>{a=o(d),r=!0,s=i(d)},h=d=>{a&&o(d)&&c()},g=d=>{if(d.detail===0){r=!1,s=!1;return}const l=i(d),p=r,f=r&&!s;r=!1,s=!1,!f&&(!l||p||c())};return(!e.hasAttribute("closedby")||e.getAttribute("closedby")==="any")&&(e.setAttribute("closedby","closerequest"),"closedBy"in e&&(e.closedBy="closerequest")),e.addEventListener("pointerdown",u),e.addEventListener("pointerup",h),e.addEventListener("click",g),()=>{e.removeEventListener("pointerdown",u),e.removeEventListener("pointerup",h),e.removeEventListener("click",g)}}function J(e,t,a){if(t<=0)return null;switch(a){case"ArrowRight":return(e+1)%t;case"ArrowLeft":return(e-1+t)%t;case"Home":return 0;case"End":return t-1;default:return null}}const S=4;function M(e){return e==="letters"||e==="ecology"||e==="craft"||e==="memory"}function N(e){return e==="bracken"||e==="frost"||e==="meltwater"}function Z(e){return e==="All"||e==="Lecture"||e==="Field walk"||e==="Studio"||e==="Colloquy"}function ee(e){return e==="All"||e==="Open"||e==="Waitlist"||e==="Closed"}function te(e){return e==="code-asc"||e==="hours-desc"||e==="title-asc"}function I(e){return e==="day"||e==="residential"||e==="visiting"}function ae(){return{view:"year",termId:"bracken",featuredFaculty:"letters",folio:"spread",filters:{search:"",faculty:"All",term:"All",format:"All",seats:"All",sortBy:"code-asc"},slate:[],slateNotice:"",dialog:null,inquiry:{name:"",email:"",route:"day",note:"",status:"editing",reference:"",error:""},visitRoute:"day",visitTerms:1}}function se(e){return e.search.trim().length>0||e.faculty!=="All"||e.term!=="All"||e.format!=="All"||e.seats!=="All"||e.sortBy!=="code-asc"}function ne(e,t){const a=t.search.trim().toLowerCase(),r=[...e.filter(s=>!(t.faculty!=="All"&&s.faculty!==t.faculty||t.term!=="All"&&s.term!==t.term||t.format!=="All"&&s.format!==t.format||t.seats!=="All"&&s.seats!==t.seats||a.length>0&&![s.code,s.title,s.tutor,s.blurb,s.room,s.meeting].join(" ").toLowerCase().includes(a)))];return r.sort((s,i)=>{switch(t.sortBy){case"hours-desc":return i.hours-s.hours||s.code.localeCompare(i.code);case"title-asc":return s.title.localeCompare(i.title)||s.code.localeCompare(i.code);case"code-asc":default:return s.code.localeCompare(i.code)}}),r}function re(e,t,a){if(e.includes(t))return{slate:e.filter(s=>s!==t),notice:`${t} left the slate.`};const o=a.find(s=>s.code===t);if(!o)return{slate:[...e],notice:"That seminar is not in this prospectus."};if(o.seats==="Closed")return{slate:[...e],notice:`${o.code} is closed to new names in this story.`};if(e.length>=S)return{slate:[...e],notice:`A tutorial slate holds ${S} seminars. Remove one first.`};const r=o.seats==="Waitlist"?" It is waitlisted in the story, not reserved.":"";return{slate:[...e,t],notice:`${o.code} joined the slate.${r}`}}function ie(e,t){const a=e.flatMap(o=>{const r=t.find(s=>s.code===o);return r?[r]:[]});return{count:a.length,hours:a.reduce((o,r)=>o+r.hours,0),waitlisted:a.filter(o=>o.seats==="Waitlist").length,seminars:a}}function oe(e){const t=e.name.trim(),a=e.email.trim();return t.length<2?"Give a name of at least two letters so the porter can file the slate.":/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a)?e.note.trim().length>600?"Keep the note under 600 characters. The porter reads slowly, even in fiction.":null:"The porter needs an email with a domain, even in this simulation."}function le(e,t,a){const o=`${e.trim().toLowerCase()}|${t.trim().toLowerCase()}|${[...a].sort().join(",")}`;let r=2166136261;for(let i=0;i<o.length;i+=1)r^=o.charCodeAt(i),r=Math.imul(r,16777619);return`NGC-REQ-${(r>>>0).toString(36).toUpperCase().padStart(6,"0").slice(-6)}`}function q(e){const t=e.join(" ").trim().split(/\s+/).filter(Boolean).length;return Math.max(1,Math.round(t/220))}function ce(e,t){const a=T.find(r=>r.id===e)??T[0],o=Math.min(3,Math.max(1,Number.isFinite(t)?Math.trunc(t):1));return a?{routeId:a.id,label:a.label,terms:o,perTerm:a.glassmarksPerTerm,total:a.glassmarksPerTerm*o}:{routeId:e,label:"Day pupil",terms:o,perTerm:0,total:0}}function P(e){return`${e.toLocaleString("en-US")} glassmarks`}function de(e,t){const a=ce(e,t),o=a.terms===1?"term":"terms";return`Illustrated prospectus total: ${P(a.total)} for ${a.terms} ${o} as a ${a.label.toLowerCase()}. Glassmarks are a fabricated unit. This page does not collect them.`}function n(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}const he={letters:`
    <path d="M14 58 V22 H40 V58" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <path d="M40 58 V22 H66 V58" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <path d="M18 30 H36 M18 36 H34 M44 30 H62 M44 36 H58" fill="none" stroke="currentColor" stroke-width="1.2"/>
    <path d="M40 22 V16" fill="none" stroke="currentColor" stroke-width="1.6"/>
  `,ecology:`
    <path d="M12 34 Q24 24 36 34 T60 34 T72 34" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <path d="M12 44 Q24 34 36 44 T60 44 T72 44" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <path d="M12 54 Q24 44 36 54 T60 54 T72 54" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <circle cx="58" cy="20" r="5" fill="currentColor"/>
  `,craft:`
    <rect x="18" y="18" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <path d="M40 40 V24" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <path d="M40 40 L52 46" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <circle cx="40" cy="40" r="2.4" fill="currentColor"/>
  `,memory:`
    <rect x="16" y="18" width="30" height="24" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <rect x="34" y="34" width="30" height="26" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <path d="M16 58 H64" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <path d="M22 28 H40 M22 34 H36" fill="none" stroke="currentColor" stroke-width="1.1"/>
  `};function F(e,t){return`<svg class="ng-crest" viewBox="0 0 80 80" role="img" aria-label="${n(t)}"><rect x="6" y="6" width="68" height="68" fill="none" stroke="currentColor" stroke-width="1.25"/>${he[e]}</svg>`}function ue(){return`<svg class="ng-seal" viewBox="0 0 64 64" role="img" aria-label="${n("Northglass Collegium seal. A lantern over a firth line. Fabricated mark.")}"><circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="32" cy="32" r="22" fill="none" stroke="currentColor" stroke-width="0.7"/><path d="M10 42 Q21 34 32 42 T54 42" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M28 14 h8 v9 h-2.4 v7 h-3.2 v-7 H28 z" fill="currentColor"/></svg>`}const ge=""+new URL("glassmere-cloister-D5xs5U0_.webp",import.meta.url).href,G=""+new URL("lantern-bindery-Cqp3VEIT.webp",import.meta.url).href;function v(e,t){return e.map((a,o)=>`<p${t&&o===0?' class="ng-drop"':""}>${n(a)}</p>`).join("")}function W(e){var t;return((t=x(e))==null?void 0:t.shortName)??e}function L(e){var t;return((t=O(e))==null?void 0:t.name)??e}function D(e){return e==="Open"?"ng-seat ng-seat--open":e==="Waitlist"?"ng-seat ng-seat--wait":"ng-seat ng-seat--closed"}function w(e,t){return`<button type="button" class="ng-chip" data-action="${e}">Clear ${n(t)}</button>`}function pe(e){const t=[],a=e.filters.search.trim();if(a.length>0&&t.push(w("clear-search",`search: ${a}`)),e.filters.faculty!=="All"&&t.push(w("clear-faculty",`faculty: ${W(e.filters.faculty)}`)),e.filters.term!=="All"&&t.push(w("clear-term",`term: ${L(e.filters.term)}`)),e.filters.format!=="All"&&t.push(w("clear-format",`format: ${e.filters.format}`)),e.filters.seats!=="All"&&t.push(w("clear-seats",`seats: ${e.filters.seats}`)),e.filters.sortBy!=="code-asc"){const o=B.find(r=>r.id===e.filters.sortBy);t.push(w("clear-sort",`sort: ${(o==null?void 0:o.label)??e.filters.sortBy}`))}return t.length===0?"":`<ul class="ng-chips" aria-label="Active index filters">${t.map(o=>`<li>${o}</li>`).join("")}</ul>`}function H(e,t){const a=U.map(o=>{const r=e.view===o.id?' aria-current="page"':"";return`<a href="${o.href}"${r}>${n(o.label)}</a>`}).join("");return`<nav class="ng-nav" aria-label="${n(t)}">${a}</nav>`}function fe(){return'<p class="ng-disclosure" role="note">Demo disclosure · Fabricated fixtures. Nothing on this page is billed.</p>'}function me(e){var s;const t=e.folio==="narrow"?"true":"false",a=e.folio==="narrow"?"Open the spread":"Narrow the folio",o=((s=e.dialog)==null?void 0:s.kind)==="slate"?"true":"false",r=e.slateNotice.length>0?`<p class="ng-notice" role="status">${n(e.slateNotice)}</p>`:"";return`
    <header class="ng-mast">
      <a class="ng-brand" href="#year">
        ${ue()}
        <span>
          <span class="ng-kicker">Glassmere Firth</span>
          <span class="ng-brand-name">Northglass Collegium</span>
        </span>
      </a>
      <div class="ng-mast-actions">
        <button type="button" id="ng-folio" class="ng-btn" data-action="toggle-folio" aria-pressed="${t}">
          ${a}
        </button>
        <button type="button" id="ng-open-slate" class="ng-btn ng-btn--tide" data-action="open-slate" aria-haspopup="dialog" aria-expanded="${o}">
          Tutorial slate (${e.slate.length})
        </button>
      </div>
      <p class="ng-issue"><span>The Glassmere Review</span><span>Vol. XIV</span><span>Bracken term</span></p>
      ${H(e,"Prospectus")}
      ${r}
    </header>
  `}function be(e){const t=O(e.termId)??b[0];if(!t)return"";const a=b.map(s=>{const i=s.id===t.id;return`<button type="button" class="ng-tab" role="tab" id="ng-tab-${s.id}" data-action="set-term" data-term="${s.id}" aria-selected="${i?"true":"false"}" aria-controls="ng-term-panel" tabindex="${i?"0":"-1"}">${n(s.name)}</button>`}).join(""),o=t.rhythm.map(s=>`<li><span>${n(s.when)}</span><span>${n(s.what)}</span></li>`).join(""),r=$.map(s=>`
      <li>
        <button type="button" class="ng-text-btn" data-action="open-faculty" data-faculty="${s.id}">
          ${n(s.name)}
        </button>
        <p>${n(s.charge)}</p>
      </li>`).join("");return`
    <section class="ng-hero" aria-labelledby="ng-hero-title">
      <p class="ng-watermark" aria-hidden="true">XIV</p>
      <div class="ng-hero-copy">
        <p class="ng-kicker">Volume XIV</p>
        <h1 id="ng-hero-title">A year arranged around the firth.</h1>
      </div>
      <div class="ng-hero-aside">
        <p class="ng-lede">Northglass Collegium is an imagined residential college on Glassmere Firth. Students keep sewn field notebooks, tend a tide clock kept deliberately slow, and study coastal parish records by the water.</p>
        <div class="ng-hero-actions">
          <a class="ng-btn ng-btn--tide" href="#seminars">Build a tutorial slate</a>
          <button type="button" id="ng-open-letter" class="ng-btn" data-action="open-letter" aria-haspopup="dialog">Read the rector's letter</button>
        </div>
        <p class="ng-meta">Volume XIV prospectus for the synthetic calendar.</p>
      </div>
    </section>

    <figure class="ng-spread-plate">
      <img
        src="${n(ge)}"
        alt="Stone-and-timber cloister courtyard and mullioned library windows of Northglass Collegium overlooking the misty sea-glass waters of Glassmere Firth."
        width="1280"
        height="714"
        fetchpriority="high"
        class="ng-spread-img"
      />
      <figcaption class="ng-spread-cap">
        <span class="ng-kicker">Fig. I — Lantern Library &amp; Firth Cloister</span>
        <span>Stone terrace, timber arcade, and bay 3 facing the northern water at low mist.</span>
      </figcaption>
    </figure>

    <dl class="ng-glance">
      <div>
        <dt>Faculties</dt>
        <dd>${$.length}</dd>
      </div>
      <div>
        <dt>Seminars</dt>
        <dd>${m.length}</dd>
      </div>
      <div>
        <dt>Open seats</dt>
        <dd>${m.filter(s=>s.seats==="Open").length}</dd>
      </div>
      <div>
        <dt>Terms</dt>
        <dd>${b.length}</dd>
      </div>
    </dl>
    <nav class="ng-doors" aria-label="Prospectus doors">
      <a class="ng-door" href="#faculties">
        <span class="ng-kicker">Faculties</span>
        <strong>Four charges</strong>
        <span>Read one appointment, then the other three on the rail.</span>
      </a>
      <a class="ng-door" href="#seminars">
        <span class="ng-kicker">Seminars</span>
        <strong>The index</strong>
        <span>Filter the prospectus and carry at most ${S} names.</span>
      </a>
      <a class="ng-door" href="#visit">
        <span class="ng-kicker">Visit</span>
        <strong>The long water</strong>
        <span>Choose a route. The porter's window does not take payment.</span>
      </a>
    </nav>
    <form id="ng-finder" class="ng-finder" action="#seminars">
      <label for="ng-finder-q">Search the seminar index</label>
      <div class="ng-finder-row">
        <input id="ng-finder-q" type="search" name="q" autocomplete="off" />
        <button type="submit" class="ng-btn ng-btn--tide">Search seminars</button>
      </div>
    </form>

    <section class="ng-section" aria-labelledby="ng-chapters-title">
      <div class="ng-section-head">
        <h2 id="ng-chapters-title">Three chapters</h2>
        <p>Arrow keys move across the terms. The synthetic calendar keeps 26 November 2026 inside Bracken.</p>
      </div>
      <div class="ng-tabs" role="tablist" aria-label="Academic terms">${a}</div>
      <div class="ng-chapter" role="tabpanel" id="ng-term-panel" aria-labelledby="ng-tab-${t.id}">
        <div>
          <p class="ng-kicker">${n(t.kicker)}</p>
          <p class="ng-meta">${n(t.dates)}</p>
          <h3>${n(t.name)}</h3>
          ${v(t.paragraphs,!0)}
          <button type="button" class="ng-btn" data-action="filter-term" data-term="${t.id}">
            Index ${n(t.name)} seminars
          </button>
        </div>
        <div>
          <h3 class="ng-side-title">Field rhythm</h3>
          <ol class="ng-rhythm">${o}</ol>
          <figure class="ng-folio-plate">
            <img
              src="${n(G)}"
              alt="Wooden college bindery and coastal study table beside a rain-misted window overlooking the firth, arranged with hand-stitched linen notebooks, bone folder, copper dividers, pebbles, and water sample jars."
              width="960"
              height="717"
              loading="lazy"
              decoding="async"
              class="ng-folio-img"
            />
            <figcaption class="ng-folio-cap">
              <span class="ng-kicker">Fig. II — Bindery &amp; Field Desk</span>
              <span>Hand-sewn linen field books, copper dividers, and shoreline jars in Lantern bay 3.</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <blockquote class="ng-pull">
      <p>A printed shoreline is a claim, not a fact.</p>
      <footer>Meltwater chapter, The Glassmere Review (fabricated)</footer>
    </blockquote>

    <section class="ng-section" aria-labelledby="ng-charges-title">
      <div class="ng-section-head">
        <h2 id="ng-charges-title">Four charges</h2>
        <p>Each faculty is a fictional appointment. Open one to read the longer note.</p>
      </div>
      <ul class="ng-charges">${r}</ul>
    </section>
  `}function ye(e){const t=x(e.featuredFaculty)??$[0];if(!t)return"";const a=m.filter(r=>r.faculty===t.id).length,o=$.filter(r=>r.id!==t.id).map(r=>`
        <li>
          <button type="button" class="ng-rail-btn" data-action="open-faculty" data-faculty="${r.id}">
            ${F(r.id,`${r.name} crest, fabricated`)}
            <span>
              <span class="ng-kicker">${n(r.shortName)}</span>
              <span class="ng-rail-title">${n(r.charge)}</span>
            </span>
          </button>
        </li>`).join("");return`
    <header class="ng-page-head">
      <p class="ng-kicker">Four fictional faculties</p>
      <h1>Four faculties, one shoreline.</h1>
      <p class="ng-lede">The stage holds one faculty at a time. The rail keeps the other three within reach. None of these deans can be written to.</p>
    </header>
    <div class="ng-faculty-stage">
      <article class="ng-feature">
        ${F(t.id,`${t.name} crest, fabricated`)}
        <p class="ng-kicker">${n(t.name)}</p>
        <h2>${n(t.charge)}</h2>
        <p class="ng-by">Dean ${n(t.dean)}, a fictional appointment</p>
        <p class="ng-meta">${a} seminars sit in this faculty. The index can filter to them. None of them reserves a chair.</p>
        ${v(t.paragraphs,!1)}
        <button type="button" class="ng-btn ng-btn--foam" data-action="filter-faculty" data-faculty="${t.id}">
          Seminars in this faculty
        </button>
      </article>
      <aside aria-label="Other faculties">
        <h2 class="ng-side-title">Also on the firth</h2>
        <ul class="ng-rail">${o}</ul>
      </aside>
    </div>
    <p class="ng-next"><a href="#seminars">Continue to the seminar index</a></p>
  `}function we(e){const t=ne(m,e.filters),a=[`<option value="All"${e.filters.faculty==="All"?" selected":""}>All faculties</option>`,...$.map(h=>{const g=e.filters.faculty===h.id?" selected":"";return`<option value="${h.id}"${g}>${n(h.name)}</option>`})].join(""),o=[`<option value="All"${e.filters.term==="All"?" selected":""}>All terms</option>`,...b.map(h=>{const g=e.filters.term===h.id?" selected":"";return`<option value="${h.id}"${g}>${n(h.name)}</option>`})].join(""),r=_.map(h=>{const g=e.filters.seats===h?" selected":"";return`<option value="${h}"${g}>${h==="All"?"All seat states":h}</option>`}).join(""),s=B.map(h=>{const g=e.filters.sortBy===h.id?" selected":"";return`<option value="${h.id}"${g}>${n(h.label)}</option>`}).join(""),i=X.map(h=>{const g=e.filters.format===h?"true":"false";return`<button type="button" class="ng-format" data-action="set-format" data-format="${n(h)}" aria-pressed="${g}">${n(h)}</button>`}).join(""),c=t.length===0?'<div class="ng-empty"><p>No seminar in this prospectus matches that combination.</p><button type="button" class="ng-btn" data-action="reset-filters">Clear the index</button></div>':t.map(h=>{const g=e.slate.includes(h.code),d=h.seats==="Closed"?'<button type="button" class="ng-btn" disabled>Closed to new names</button>':`<button type="button" class="ng-btn${g?" ng-btn--tide":""}" data-action="toggle-slate" data-code="${n(h.code)}">${g?"Remove from slate":"Add to slate"}</button>`;return`
              <article class="ng-seminar">
                <p class="ng-seminar-code">${n(h.code)}<span>${n(W(h.faculty))}</span></p>
                <div class="ng-seminar-copy">
                  <h2>${n(h.title)}</h2>
                  <p class="ng-meta">${n(h.tutor)}, ${n(h.room)}</p>
                  <p>${n(h.blurb)}</p>
                </div>
                <div class="ng-seminar-side">
                  <ul class="ng-seminar-facts">
                    <li>${n(h.format)}</li>
                    <li>${n(L(h.term))}</li>
                    <li>${h.hours} contact hours</li>
                  </ul>
                  <p class="${D(h.seats)}">${n(h.seats)}</p>
                  <button type="button" class="ng-btn" id="ng-dossier-${n(h.code)}" data-action="open-dossier" data-code="${n(h.code)}" aria-haspopup="dialog">Read the dossier</button>
                  ${d}
                </div>
              </article>`}).join(""),u=se(e.filters)?'<button type="button" class="ng-btn" data-action="reset-filters">Clear the index</button>':"";return`
    <header class="ng-page-head">
      <p class="ng-kicker">${m.length} fabricated meetings</p>
      <h1>The seminar index.</h1>
      <p class="ng-lede">Filter the prospectus, then carry at most ${S} names to the porter. Closed means the story has no chair left. A slate does not reserve one.</p>
    </header>
    <form id="ng-filters" class="ng-filters" role="search" action="#">
      <div class="ng-field ng-field--search">
        <label for="ng-search">Search the index</label>
        <input id="ng-search" type="search" name="search" value="${n(e.filters.search)}" data-filter="search" />
      </div>
      <div class="ng-field">
        <label for="ng-faculty">Faculty</label>
        <select id="ng-faculty" data-filter="faculty">${a}</select>
      </div>
      <div class="ng-field">
        <label for="ng-term">Term</label>
        <select id="ng-term" data-filter="term">${o}</select>
      </div>
      <div class="ng-field">
        <label for="ng-seats">Seat state</label>
        <select id="ng-seats" data-filter="seats">${r}</select>
      </div>
      <div class="ng-field">
        <label for="ng-sort">Sort</label>
        <select id="ng-sort" data-filter="sort">${s}</select>
      </div>
      ${u}
    </form>
    ${pe(e)}
    <div class="ng-format-row">
      <div role="group" aria-label="Filter by format">${i}</div>
      <p class="ng-count" aria-live="polite">Showing ${t.length} of ${m.length} seminars</p>
    </div>
    <div class="ng-seminar-list">${c}</div>
    <p class="ng-next"><a href="#review">Continue to the review</a></p>
  `}function ke(){const[e,...t]=R;if(!e)return"";const a=q(e.body),o=t.map(r=>{const s=q(r.body);return`
        <article class="ng-essay-card">
          <p class="ng-kicker">${n(r.kicker)}, ${s} min</p>
          <h2>${n(r.title)}</h2>
          <p>${n(r.dek)}</p>
          <p class="ng-by">${n(r.author)}</p>
          <button type="button" class="ng-btn" id="ng-essay-${n(r.id)}" data-action="open-essay" data-essay="${n(r.id)}" aria-haspopup="dialog">Read the essay</button>
        </article>`}).join("");return`
    <header class="ng-page-head">
      <p class="ng-kicker">Fabricated essays</p>
      <h1>The Glassmere Review.</h1>
      <p class="ng-lede">Three essays from tutors who do not exist. They are here so the prospectus has a magazine, not a brochure of claims.</p>
    </header>
    <div class="ng-review-grid">
      <article class="ng-essay-lead">
        <figure class="ng-folio-plate">
          <img
            src="${n(G)}"
            alt="Wooden college bindery and coastal reading desk beside a misty window overlooking the firth."
            width="960"
            height="717"
            loading="lazy"
            decoding="async"
            class="ng-folio-img"
          />
          <figcaption class="ng-folio-cap">
            <span class="ng-kicker">Review Plate — Lantern Bay</span>
            <span>Field notebooks, copper dividers, and firth water jars prepared for Bracken term.</span>
          </figcaption>
        </figure>
        <p class="ng-kicker">${n(e.kicker)}, ${a} min read</p>
        <h2>${n(e.title)}</h2>
        <p class="ng-dek">${n(e.dek)}</p>
        <p class="ng-by">${n(e.author)}</p>
        ${v(e.body.slice(0,1),!0)}
        <button type="button" class="ng-btn ng-btn--tide" id="ng-essay-${n(e.id)}" data-action="open-essay" data-essay="${n(e.id)}" aria-haspopup="dialog">Continue reading</button>
      </article>
      <div class="ng-essay-stack">${o}</div>
    </div>
    <nav class="ng-doors" aria-label="Also in this issue">
      <a class="ng-door" href="#year">
        <span class="ng-kicker">The year</span>
        <strong>Three chapters</strong>
        <span>Bracken, Frost, and Meltwater are the terms already named in the prospectus.</span>
      </a>
      <a class="ng-door" href="#visit">
        <span class="ng-kicker">Visit</span>
        <strong>Come by the long water</strong>
        <span>The route figures are illustrated. Nothing is billed.</span>
      </a>
    </nav>
    <p class="ng-quiet">The rector's letter sits outside the review. <button type="button" class="ng-text-btn" data-action="open-letter">Open “Arriving by the long water”</button></p>
  `}function ve(e){const t=e.inquiry.status==="sent",a=e.slate.length>0,o=t?["done","done","done","now"]:a?["done","done","now","later"]:["now","later","later","later"];return`<ol class="ng-steps">${["Read a term chapter so the year has a shape.",`Build a slate of at most ${S} seminars. Closed codes stay closed.`,"Send the slate through the simulated window and keep the NGC-REQ reference.","Expect no reserved chair, no receipt, and no charge."].map((s,i)=>{const c=o[i]??"later";return`<li${c==="now"?' aria-current="step"':""}><span class="ng-step-flag">${c==="now"?"Now":c==="done"?"Done":"Later"}</span>${n(s)}</li>`}).join("")}</ol>`}function $e(e){const t=j(e.visitRoute)??T[0],a=T.map(s=>{const i=s.id===e.visitRoute?" checked":"",c=s.includes.map(u=>`<li>${n(u)}</li>`).join("");return`
      <label class="ng-route${s.id===e.visitRoute?" is-selected":""}">
        <input type="radio" name="visit-route" value="${s.id}"${i} />
        <span class="ng-kicker">${n(s.label)}</span>
        <span class="ng-route-figure">${n(P(s.glassmarksPerTerm))}</span>
        <span class="ng-meta">per term, illustrated</span>
        <p>${n(s.summary)}</p>
        <ul>${c}</ul>
      </label>`}).join(""),o=[1,2,3].map(s=>{const i=e.visitTerms===s?"true":"false",c=s===1?"1 term":`${s} terms`;return`<button type="button" class="ng-format" data-action="visit-terms" data-terms="${s}" aria-pressed="${i}">${c}</button>`}).join(""),r=t?t.includes.map(s=>`<li>${n(s)}</li>`).join(""):"";return`
    <header class="ng-page-head">
      <p class="ng-kicker">Porter's window, no payment</p>
      <h1>Come by the long water.</h1>
      <p class="ng-lede">14 Lantern Walk, Glassmere Firth, is an invented address. Glassmarks are a unit we made up so the prospectus could show figures without pretending to bill anyone.</p>
    </header>
    ${ve(e)}
    <div class="ng-routes">${a}</div>
    <section class="ng-contribution" aria-labelledby="ng-contribution-title">
      <div>
        <h2 id="ng-contribution-title">Illustrated contribution</h2>
        <p>Choose a route and a span of one to three terms. The total is arithmetic on fabricated numbers.</p>
        <div class="ng-format-row">
          <div role="group" aria-label="Number of terms">${o}</div>
        </div>
        <p class="ng-statement" aria-live="polite">${n(de(e.visitRoute,e.visitTerms))}</p>
      </div>
      <div>
        <h3 class="ng-side-title">${n((t==null?void 0:t.label)??"Route")} includes</h3>
        <ul class="ng-includes">${r}</ul>
        <button type="button" id="ng-open-slate-visit" class="ng-btn ng-btn--tide" data-action="open-slate">Open the porter's window</button>
      </div>
    </section>
  `}function Te(e){switch(e.view){case"faculties":return ye(e);case"seminars":return we(e);case"review":return ke();case"visit":return $e(e);case"year":default:return be(e)}}function k(e,t){return`
    <div class="ng-dialog-head">
      <div>
        <p class="ng-kicker">${n(t)}</p>
        <h2 id="ng-dialog-title">${n(e)}</h2>
      </div>
      <button type="button" class="ng-btn" data-action="close-dialog">Close</button>
    </div>
  `}function Se(e){var i;if(!e.dialog)return"";if(e.dialog.kind==="letter"){const c=q(A.paragraphs);return`
      <dialog id="ng-dialog" class="ng-dialog" closedby="closerequest" aria-labelledby="ng-dialog-title">
        ${k(A.title,`Rector's letter, ${c} min, fabricated`)}
        <div class="ng-dialog-body">
          <p class="ng-by">${n(A.author)}</p>
          ${v(A.paragraphs,!0)}
        </div>
      </dialog>`}if(e.dialog.kind==="essay"){const c=e.dialog.id,u=R.find(g=>g.id===c);if(!u)return`
        <dialog id="ng-dialog" class="ng-dialog" closedby="closerequest" aria-labelledby="ng-dialog-title">
          ${k("Essay missing","Review")}
          <div class="ng-dialog-body"><p>That essay is not in this issue.</p></div>
        </dialog>`;const h=q(u.body);return`
      <dialog id="ng-dialog" class="ng-dialog ng-dialog--essay" closedby="closerequest" aria-labelledby="ng-dialog-title">
        ${k(u.title,`${u.kicker}, ${h} min, fabricated`)}
        <div class="ng-dialog-body">
          <p class="ng-dek">${n(u.dek)}</p>
          <p class="ng-by">${n(u.author)}</p>
          ${v(u.body,!0)}
        </div>
      </dialog>`}if(e.dialog.kind==="dossier"){const c=z(e.dialog.code);if(!c)return`
        <dialog id="ng-dialog" class="ng-dialog" closedby="closerequest" aria-labelledby="ng-dialog-title">
          ${k("Seminar missing","Index")}
          <div class="ng-dialog-body"><p>That code is not in the prospectus.</p></div>
        </dialog>`;const u=c.readings.map(d=>`<li>${n(d)}</li>`).join(""),h=e.slate.includes(c.code),g=c.seats==="Closed"?'<button type="button" class="ng-btn" disabled>Closed to new names</button>':`<button type="button" class="ng-btn ng-btn--tide" data-action="toggle-slate" data-code="${n(c.code)}">${h?"Remove from slate":"Add to slate"}</button>`;return`
      <dialog id="ng-dialog" class="ng-dialog" closedby="closerequest" aria-labelledby="ng-dialog-title">
        ${k(c.title,`${c.code}, ${L(c.term)}, fabricated`)}
        <div class="ng-dialog-body">
          <p class="ng-meta">${n(c.tutor)}, ${n(c.room)}, ${n(c.meeting)}</p>
          <p class="${D(c.seats)}">${n(c.seats)}, ${c.hours} contact hours</p>
          ${v(c.dossier,!1)}
          <h3 class="ng-side-title">Readings invented for this seminar</h3>
          <ul class="ng-readings">${u}</ul>
          ${g}
        </div>
      </dialog>`}const t=ie(e.slate,m),a=t.seminars.length===0?"<p>The slate is empty. You can still send a note, and the reference will say so.</p>":`<ul class="ng-slate-list">${t.seminars.map(c=>`
              <li>
                <div>
                  <strong>${n(c.code)} — ${n(c.title)}</strong>
                  <p class="ng-meta">${n(c.tutor)}, ${n(L(c.term))}, ${n(c.seats)}, ${c.hours}h</p>
                </div>
                <button type="button" class="ng-btn" data-action="toggle-slate" data-code="${n(c.code)}">Remove</button>
              </li>`).join("")}</ul>`,o=t.count===0?"No contact hours attached.":`${t.hours} contact hours a week across ${t.count} ${t.count===1?"seminar":"seminars"}.`,r=t.waitlisted>0?` ${t.waitlisted} ${t.waitlisted===1?"name is":"names are"} waitlisted in the story.`:"",s=e.inquiry.status==="sent"?`
        <div class="ng-sent">
          <p class="ng-kicker">Simulated filing, no charge</p>
          <p class="ng-reference">${n(e.inquiry.reference)}</p>
          <p>The porter's window filed this note for ${n(e.inquiry.name.trim())} on the ${n(((i=j(e.inquiry.route))==null?void 0:i.label.toLowerCase())??"day pupil")} route. ${t.count===0?"No seminar was attached.":`${t.count} ${t.count===1?"seminar was":"seminars were"} listed.`} Nothing was reserved and nothing was billed.</p>
          <button type="button" class="ng-btn" data-action="reset-inquiry">Write another note</button>
        </div>`:`
        <form id="ng-inquiry" class="ng-inquiry" action="#" novalidate>
          <p class="ng-meta">The window accepts a name, an email, and a route. It returns a reference. It does not take payment.</p>
          <div class="ng-field">
            <label for="ng-inquiry-name">Name</label>
            <input id="ng-inquiry-name" name="name" type="text" autocomplete="name" value="${n(e.inquiry.name)}" />
          </div>
          <div class="ng-field">
            <label for="ng-inquiry-email">Email</label>
            <input id="ng-inquiry-email" name="email" type="email" autocomplete="email" value="${n(e.inquiry.email)}" />
          </div>
          <div class="ng-field">
            <label for="ng-inquiry-route">Route in the story</label>
            <select id="ng-inquiry-route" name="route">
              ${T.map(c=>{const u=e.inquiry.route===c.id?" selected":"";return`<option value="${c.id}"${u}>${n(c.label)}</option>`}).join("")}
            </select>
          </div>
          <div class="ng-field">
            <label for="ng-inquiry-note">Note for the porter</label>
            <textarea id="ng-inquiry-note" name="note" rows="4">${n(e.inquiry.note)}</textarea>
          </div>
          ${e.inquiry.error?`<p class="ng-form-error" role="alert">${n(e.inquiry.error)}</p>`:""}
          <button type="submit" class="ng-btn ng-btn--tide">File the simulated slate</button>
        </form>`;return`
    <dialog id="ng-dialog" class="ng-dialog ng-dialog--slate" closedby="closerequest" aria-labelledby="ng-dialog-title">
      ${k("Porter's window",`Tutorial slate, ${e.slate.length} of ${S}`)}
      <div class="ng-dialog-body">
        <p class="ng-statement">${n(o+r)} A slate is a list, not a booking.</p>
        ${a}
        ${s}
      </div>
    </dialog>`}function Ce(e){return`
    <footer class="ng-footer">
      ${H(e,"Footer")}
      <p>Northglass Collegium (Demo Brand). Glassmere Firth is not a real place. 14 Lantern Walk is an invented address. Tutors named in the issue are characters.</p>
      <p>Set in bundled Libre Bodoni, Figtree, and Courier Prime, with Didot, Avenir, and Courier still named as fallbacks. Crests and the seal are drawn in the page. No remote font, image, or payment request.</p>
    </footer>
  `}function Ae(e){return`
    <div class="ng-stripe" aria-hidden="true"></div>
    ${fe()}
    <div class="ng-shell">
      ${me(e)}
      <main id="content" tabindex="-1" data-view="${e.view}">
        <div id="${e.view}">
          ${Te(e)}
        </div>
      
<div class="demo-disclosure-note"><strong>Fabricated demo.</strong> Northglass Collegium is not a real college. Glassmere Firth, the tutors, the seminars, and the glassmark figures are invented. Nothing here enrolls a student or takes payment.</div>
</main>
      ${Ce(e)}
    </div>
    ${Se(e)}
  `}const qe={year:"The Year",faculties:"Faculties",seminars:"Seminars",review:"The Glassmere Review",visit:"Visit"};function E(e){const t=e.replace(/^#/,"");return t==="year"||t==="faculties"||t==="seminars"||t==="review"||t==="visit"?t:"year"}class Le{constructor(t){y(this,"root");y(this,"state",ae());y(this,"forceScrollTop",!1);y(this,"focusSelector",null);y(this,"opener",null);y(this,"renderGeneration",0);this.root=t,this.state.view=E(location.hash),this.root.addEventListener("click",a=>{this.onClick(a)}),window.addEventListener("hashchange",()=>{const a=E(location.hash);a!==this.state.view&&(this.state.view=a,this.forceScrollTop=!0,this.render())}),this.render()}goTo(t){this.forceScrollTop=!0;const a=`#${t}`;if(location.hash!==a){location.hash=a;return}this.state.view=t,this.render()}render(){var s,i;this.renderGeneration+=1;const t=this.renderGeneration,a=window.scrollY;document.documentElement.dataset.folio=this.state.folio,document.title=`Northglass Collegium — ${qe[this.state.view]} (Demo)`,this.root.innerHTML=Ae(this.state),this.bind(),this.forceScrollTop?(window.scrollTo(0,0),(s=document.getElementById("content"))==null||s.focus({preventScroll:!0})):window.scrollTo(0,a);const o=this.root.querySelector("#ng-dialog");o instanceof HTMLDialogElement&&(K(o),o.addEventListener("close",()=>{var c,u;t===this.renderGeneration&&(this.state.dialog=null,(c=this.root.querySelector("#ng-open-slate"))==null||c.setAttribute("aria-expanded","false"),this.opener&&((u=document.getElementById(this.opener))==null||u.focus(),this.opener=null))}),o.open||o.showModal()),this.focusSelector&&((i=this.root.querySelector(this.focusSelector))==null||i.focus());const r=document.getElementById("ng-status");r&&(r.textContent=this.state.slateNotice),this.forceScrollTop=!1,this.focusSelector=null}rememberOpener(t){t.id&&(this.opener=t.id)}bind(){var t,a,o,r,s,i,c,u,h,g;(t=this.root.querySelector("#ng-filters"))==null||t.addEventListener("submit",d=>{d.preventDefault()}),(a=this.root.querySelector("#ng-finder"))==null||a.addEventListener("submit",d=>{d.preventDefault();const l=this.root.querySelector("#ng-finder-q");this.state.filters={search:(l==null?void 0:l.value)??"",faculty:"All",term:"All",format:"All",seats:"All",sortBy:"code-asc"},this.goTo("seminars")}),(o=this.root.querySelector("#ng-search"))==null||o.addEventListener("input",d=>{const l=d.currentTarget;if(!(l instanceof HTMLInputElement))return;const p=l.selectionStart??l.value.length;this.state.filters.search=l.value,this.render();const f=this.root.querySelector("#ng-search");f&&(f.focus(),f.setSelectionRange(p,p))}),(r=this.root.querySelector("#ng-faculty"))==null||r.addEventListener("change",d=>{const l=d.currentTarget.value;(l==="All"||M(l))&&(this.state.filters.faculty=l),this.focusSelector="#ng-faculty",this.render()}),(s=this.root.querySelector("#ng-term"))==null||s.addEventListener("change",d=>{const l=d.currentTarget.value;(l==="All"||N(l))&&(this.state.filters.term=l),this.focusSelector="#ng-term",this.render()}),(i=this.root.querySelector("#ng-seats"))==null||i.addEventListener("change",d=>{const l=d.currentTarget.value;ee(l)&&(this.state.filters.seats=l),this.focusSelector="#ng-seats",this.render()}),(c=this.root.querySelector("#ng-sort"))==null||c.addEventListener("change",d=>{const l=d.currentTarget.value;te(l)&&(this.state.filters.sortBy=l),this.focusSelector="#ng-sort",this.render()}),(u=this.root.querySelector(".ng-tabs"))==null||u.addEventListener("keydown",d=>{if(!(d instanceof KeyboardEvent))return;const l=b.findIndex(C=>C.id===this.state.termId),p=J(l,b.length,d.key);if(p===null)return;const f=b[p];f&&(d.preventDefault(),this.state.termId=f.id,this.focusSelector=`#ng-tab-${f.id}`,this.render())}),(h=this.root.querySelector("#ng-inquiry"))==null||h.addEventListener("input",d=>{const l=d.target;(l instanceof HTMLInputElement||l instanceof HTMLTextAreaElement||l instanceof HTMLSelectElement)&&(l.name==="name"&&(this.state.inquiry.name=l.value),l.name==="email"&&(this.state.inquiry.email=l.value),l.name==="note"&&(this.state.inquiry.note=l.value),l.name==="route"&&I(l.value)&&(this.state.inquiry.route=l.value))}),(g=this.root.querySelector("#ng-inquiry"))==null||g.addEventListener("submit",d=>{d.preventDefault();const l=oe(this.state.inquiry);if(this.state.dialog={kind:"slate"},l){this.state.inquiry.status="editing",this.state.inquiry.error=l,this.state.inquiry.reference="",this.focusSelector="#ng-inquiry-name",this.render();return}this.state.inquiry.error="",this.state.inquiry.status="sent",this.state.inquiry.reference=le(this.state.inquiry.name,this.state.inquiry.email,this.state.slate),this.render()}),this.root.querySelectorAll('input[name="visit-route"]').forEach(d=>{d.addEventListener("change",()=>{!d.checked||!I(d.value)||(this.state.visitRoute=d.value,this.focusSelector=`input[name="visit-route"][value="${d.value}"]`,this.render())})})}onClick(t){var r,s;const a=(r=t.target)==null?void 0:r.closest("button");if(!(a instanceof HTMLButtonElement)||a.disabled)return;const o=a.dataset.action;if(o)switch(o){case"toggle-folio":this.state.folio=this.state.folio==="spread"?"narrow":"spread",this.focusSelector="#ng-folio",this.render();break;case"open-letter":this.rememberOpener(a),this.state.dialog={kind:"letter"},this.render();break;case"open-slate":this.rememberOpener(a),this.state.dialog={kind:"slate"},this.render();break;case"open-dossier":{const i=a.dataset.code;if(!i)return;this.rememberOpener(a),this.state.dialog={kind:"dossier",code:i},this.render();break}case"open-essay":{const i=a.dataset.essay;if(!i)return;this.rememberOpener(a),this.state.dialog={kind:"essay",id:i},this.render();break}case"close-dialog":(s=this.root.querySelector("#ng-dialog"))==null||s.close();break;case"toggle-slate":{const i=a.dataset.code;if(!i)return;const c=re(this.state.slate,i,m);this.state.slate=c.slate,this.state.slateNotice=c.notice,this.render();break}case"set-term":{const i=a.dataset.term;if(!i||!N(i))return;this.state.termId=i,this.focusSelector=`#ng-tab-${i}`,this.render();break}case"set-format":{const i=a.dataset.format;if(!i||!Z(i))return;this.state.filters.format=i,this.focusSelector=`[data-format="${CSS.escape(i)}"]`,this.render();break}case"filter-term":{const i=a.dataset.term;if(!i||!N(i))return;this.state.filters.term=i,this.goTo("seminars");break}case"open-faculty":{const i=a.dataset.faculty;if(!i||!M(i))return;if(this.state.featuredFaculty=i,this.state.view==="faculties"){this.render();return}this.goTo("faculties");break}case"filter-faculty":{const i=a.dataset.faculty;if(!i||!M(i))return;this.state.filters.faculty=i,this.goTo("seminars");break}case"visit-terms":{const i=Number(a.dataset.terms);if(!Number.isInteger(i))return;this.state.visitTerms=i,this.focusSelector=`[data-terms="${i}"]`,this.render();break}case"clear-search":this.state.filters.search="",this.focusSelector="#ng-search",this.render();break;case"clear-faculty":this.state.filters.faculty="All",this.focusSelector="#ng-faculty",this.render();break;case"clear-term":this.state.filters.term="All",this.focusSelector="#ng-term",this.render();break;case"clear-format":this.state.filters.format="All",this.focusSelector='[data-format="All"]',this.render();break;case"clear-seats":this.state.filters.seats="All",this.focusSelector="#ng-seats",this.render();break;case"clear-sort":this.state.filters.sortBy="code-asc",this.focusSelector="#ng-sort",this.render();break;case"reset-filters":this.state.filters={search:"",faculty:"All",term:"All",format:"All",seats:"All",sortBy:"code-asc"},this.focusSelector="#ng-search",this.render();break;case"reset-inquiry":this.state.inquiry.status="editing",this.state.inquiry.error="",this.state.inquiry.reference="",this.state.inquiry.note="",this.state.dialog={kind:"slate"},this.focusSelector="#ng-inquiry-name",this.render();break}}}const V=document.querySelector("#app");if(!(V instanceof HTMLElement))throw new Error("Northglass Collegium mount node #app is missing.");new Le(V);
