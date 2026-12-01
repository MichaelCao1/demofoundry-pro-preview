(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))o(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function n(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(a){if(a.ep)return;a.ep=!0;const s=n(a);fetch(a.href,s)}})();const ie=["kiln-ramps","glass-concourse","marrow-yard","silt-bridge","cinder-spire","night-orchard","hollow-split"],R=[{id:"kiln-ramps",name:"Kiln Ramps",note:"Close-range ramps"},{id:"glass-concourse",name:"Glass Concourse",note:"Open mid window"},{id:"marrow-yard",name:"Marrow Yard",note:"Tight rail angles"},{id:"silt-bridge",name:"Silt Bridge",note:"Long bridge sightline"},{id:"cinder-spire",name:"Cinder Spire",note:"Vertical three-tier site"},{id:"night-orchard",name:"Night Orchard",note:"Low-light lanes"},{id:"hollow-split",name:"Hollow Split",note:"Split retake site"}];function Q(e,t){const n={};for(const o of t)n[o.id]=o;for(const o of e)if(!n[o])throw new Error(`Missing fixture ${o}`);return n}const De=Q(ie,R);function re(e){return ie.some(t=>t===e)}function $(e){return De[e]}function z(e){return e==="push"?"Push":"Hold"}const le=["cinderline","glasswake","marrow-unit","hollow-relay","silt-saints","north-orchard","kiln-dock","ash-spire"],He={"kiln-ramps":"push","glass-concourse":"hold","marrow-yard":"hold","silt-bridge":"push","cinder-spire":"push","night-orchard":"hold","hollow-split":"hold"};function w(e){return{...He,...e}}const ce=[{id:"cinderline",name:"Cinderline",strength:90,banBook:["night-orchard","hollow-split","marrow-yard","silt-bridge"],pickBook:["kiln-ramps","cinder-spire","glass-concourse"],sideBook:w({"kiln-ramps":"push","cinder-spire":"push","glass-concourse":"hold"})},{id:"glasswake",name:"Glasswake",strength:86,banBook:["kiln-ramps","cinder-spire","marrow-yard"],pickBook:["glass-concourse","silt-bridge","hollow-split"],sideBook:w({"glass-concourse":"hold","silt-bridge":"hold","hollow-split":"hold"})},{id:"marrow-unit",name:"Marrow Unit",strength:81,banBook:["silt-bridge","glass-concourse","night-orchard"],pickBook:["marrow-yard","kiln-ramps","cinder-spire"],sideBook:w({"marrow-yard":"push","kiln-ramps":"hold"})},{id:"hollow-relay",name:"Hollow Relay",strength:78,banBook:["cinder-spire","kiln-ramps","marrow-yard"],pickBook:["hollow-split","night-orchard","glass-concourse"],sideBook:w({"hollow-split":"hold","night-orchard":"push"})},{id:"silt-saints",name:"Silt Saints",strength:75,banBook:["marrow-yard","hollow-split","kiln-ramps"],pickBook:["silt-bridge","glass-concourse","night-orchard"],sideBook:w({"silt-bridge":"push","glass-concourse":"push"})},{id:"north-orchard",name:"North Orchard",strength:73,banBook:["kiln-ramps","silt-bridge","cinder-spire"],pickBook:["night-orchard","hollow-split","marrow-yard"],sideBook:w({"night-orchard":"hold","hollow-split":"push"})},{id:"kiln-dock",name:"Kiln Dock",strength:70,banBook:["night-orchard","glass-concourse","hollow-split"],pickBook:["kiln-ramps","marrow-yard","cinder-spire"],sideBook:w({"kiln-ramps":"hold","marrow-yard":"push"})},{id:"ash-spire",name:"Ash Spire",strength:66,banBook:["glass-concourse","silt-bridge","hollow-split"],pickBook:["cinder-spire","kiln-ramps","night-orchard"],sideBook:w({"cinder-spire":"hold","night-orchard":"push"})}],Pe=Q(le,ce);function de(e){return le.some(t=>t===e)}function d(e){return Pe[e]}const Re=[{teamId:"cinderline",points:48,mapWins:31,mapLosses:14,seriesWins:11,seriesLosses:3},{teamId:"glasswake",points:44,mapWins:29,mapLosses:16,seriesWins:10,seriesLosses:4},{teamId:"marrow-unit",points:39,mapWins:26,mapLosses:18,seriesWins:9,seriesLosses:5},{teamId:"hollow-relay",points:36,mapWins:24,mapLosses:19,seriesWins:8,seriesLosses:5},{teamId:"silt-saints",points:33,mapWins:22,mapLosses:20,seriesWins:7,seriesLosses:6},{teamId:"north-orchard",points:30,mapWins:21,mapLosses:22,seriesWins:7,seriesLosses:7},{teamId:"kiln-dock",points:27,mapWins:19,mapLosses:23,seriesWins:6,seriesLosses:8},{teamId:"ash-spire",points:22,mapWins:16,mapLosses:27,seriesWins:5,seriesLosses:9}],ue=["vesper","kite","marrow","north","sera"],U=[{id:"vesper",name:"Vesper Quill",handle:"VESPER",role:"Caller",kit:"Lantern",loadout:{primary:"Glassbow rifle",sidearm:"Flare pistol",kit:["Ward line","Late smoke"]},scrim:{rating:1.12,presence:74,entry:42,utility:18,clutch:31,damage:138},lan:{rating:1.21,presence:78,entry:39,utility:22,clutch:36,damage:146}},{id:"kite",name:"Kite Morrow",handle:"KITE",role:"Entry",kit:"Cinder",loadout:{primary:"Short kiln rifle",sidearm:"Breach pistol",kit:["Smoke petal","Door charge"]},scrim:{rating:1.16,presence:71,entry:61,utility:14,clutch:22,damage:164},lan:{rating:1.24,presence:73,entry:64,utility:12,clutch:19,damage:171}},{id:"marrow",name:"Marrow Vale",handle:"MARROW",role:"Setup",kit:"Silt",loadout:{primary:"Burst rifle",sidearm:"Reed pistol",kit:["Silt drone","Flash reed"]},scrim:{rating:1.08,presence:76,entry:48,utility:27,clutch:28,damage:141},lan:{rating:1.14,presence:79,entry:46,utility:31,clutch:33,damage:149}},{id:"north",name:"North Adeyemi",handle:"NORTH",role:"Anchor",kit:"Glass",loadout:{primary:"Marksman rifle",sidearm:"Glass pistol",kit:["Smoke glass","Slow field"]},scrim:{rating:1.05,presence:77,entry:33,utility:24,clutch:41,damage:132},lan:{rating:1.11,presence:80,entry:30,utility:26,clutch:44,damage:136}},{id:"sera",name:"Sera Fen",handle:"SERA",role:"Lurk",kit:"Orchard",loadout:{primary:"Silenced rifle",sidearm:"Info knife",kit:["Trip orchard","Quiet step"]},scrim:{rating:1.09,presence:73,entry:37,utility:16,clutch:38,damage:140},lan:{rating:1.17,presence:76,entry:35,utility:15,clutch:42,damage:148}}],Oe=Q(ue,U);function Y(e){return ue.some(t=>t===e)}function D(e){return Oe[e]}function F(e,t){return t==="lan"?e.lan:e.scrim}const pe=[{id:"night-1",label:"Fri 4 Dec 2026 · Night 1 pits"},{id:"night-2",label:"Sat 5 Dec 2026 · Night 2 pits"},{id:"finals",label:"Sun 6 Dec 2026 · Finals afternoon"},{id:"review",label:"Mon 7 Dec 2026 · VOD review block"}],me=[{id:"pit-a",label:"Pit A · floor"},{id:"pit-b",label:"Pit B · floor"},{id:"mezzanine",label:"Mezzanine · broadcast"}],fe=[{id:"bo3-scrim",label:"BO3 scrim"},{id:"bo1-pace",label:"BO1 pace check"},{id:"vod-review",label:"VOD review · no server"}];function J(e){return pe.some(t=>t.id===e)}function Z(e){return me.some(t=>t.id===e)}function ee(e){return fe.some(t=>t.id===e)}const Fe=[{key:"rating",label:"Rating",max:1.5,digits:2,suffix:""},{key:"presence",label:"Presence",max:100,digits:0,suffix:"%"},{key:"entry",label:"Entry wins",max:100,digits:0,suffix:"%"},{key:"utility",label:"Utility",max:40,digits:0,suffix:""},{key:"clutch",label:"Clutch conversion",max:100,digits:0,suffix:"%"},{key:"damage",label:"Damage / round",max:200,digits:0,suffix:""}];function he(e){let t=2166136261;for(let n=0;n<e.length;n+=1)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function Ne(e){const t=e.toString(16).toUpperCase().padStart(8,"0");return`EL-S4-${t.slice(0,4)}-${t.slice(4,8)}`}const be=["qf1","qf2","qf3","qf4","sf1","sf2","final"];function N(e){return be.some(t=>t===e)}const x={qf1:{label:"Quarterfinal 1",column:"Quarterfinals"},qf2:{label:"Quarterfinal 2",column:"Quarterfinals"},qf3:{label:"Quarterfinal 3",column:"Quarterfinals"},qf4:{label:"Quarterfinal 4",column:"Quarterfinals"},sf1:{label:"Semifinal 1",column:"Semifinals"},sf2:{label:"Semifinal 2",column:"Semifinals"},final:{label:"Final",column:"Final"}};function b(e){let t=0,n=0,o=0;for(const s of e.maps)s!==null&&(o+=1,s===e.a?t+=1:s===e.b&&(n+=1));let a=null;return e.a&&t>=2?a=e.a:e.b&&n>=2&&(a=e.b),{a:t,b:n,winner:a,played:o}}function I(e,t,n){return{id:e,a:t,b:n,maps:[null,null,null]}}function ge(){return{qf1:I("qf1","cinderline","ash-spire"),qf2:I("qf2","hollow-relay","silt-saints"),qf3:I("qf3","glasswake","kiln-dock"),qf4:I("qf4","marrow-unit","north-orchard"),sf1:I("sf1",null,null),sf2:I("sf2",null,null),final:I("final",null,null)}}function We(e,t,n,o){const a=he(`${e}:${t}:${n}:${o}`),s=a%11-5,i=(a&256)===0,r=d(n).strength+(i?s:0),u=d(o).strength+(i?0:s);return r>=u?n:o}function ke(e){return e.maps[0]===null?0:e.maps[1]===null?1:e.maps[2]===null?2:null}function je(e){return e.maps[2]!==null?2:e.maps[1]!==null?1:e.maps[0]!==null?0:null}function ve(e){const t={qf1:e.qf1,qf2:e.qf2,qf3:e.qf3,qf4:e.qf4,sf1:e.sf1,sf2:e.sf2,final:e.final},n=(o,a,s)=>{const i=b(t[o]).winner,r=t[a];(s==="a"?r.a:r.b)!==i&&(t[a]={id:r.id,a:s==="a"?i:r.a,b:s==="b"?i:r.b,maps:[null,null,null]})};return n("qf1","sf1","a"),n("qf2","sf1","b"),n("qf3","sf2","a"),n("qf4","sf2","b"),n("sf1","final","a"),n("sf2","final","b"),t}function ye(e,t,n){const o=e[t];if(o.a===null||o.b===null||n!==o.a&&n!==o.b||b(o).winner)return e;const a=ke(o);if(a===null)return e;const s=[o.maps[0],o.maps[1],o.maps[2]];return s[a]=n,ve({...e,[t]:{...o,maps:s}})}function ze(e,t){const n=e[t],o=je(n);if(o===null)return e;const a=[n.maps[0],n.maps[1],n.maps[2]];return a[o]=null,ve({...e,[t]:{...n,maps:a}})}function Ve(e,t){let n=e;for(let o=0;o<3;o+=1){const a=n[t];if(a.a===null||a.b===null||b(a).winner)break;const s=ke(a);if(s===null)break;const i=We(t,s,a.a,a.b),r=ye(n,t,i);if(r===n)break;n=r}return n}function _e(e,t,n){const o=e[n],a=t[n];if(o===a&&e===t)return null;const s=b(a),i=s.played,r=a.maps[i-1];if(!r||i<1)return null;const u=x[n].label,m=d(r).name,v=a.a?d(a.a).name:"Open",C=a.b?d(a.b).name:"Open",y=`Map ${i} of ${u} awarded to ${m}. ${v} ${s.a}–${s.b} ${C}.`;return s.winner&&n==="final"?`${y} ${d(s.winner).name} takes the invitational on this desk.`:s.winner?`${y} ${d(s.winner).name} advances.`:y}function te(e,t){e.setAttribute("closedby","closerequest");let n=!1,o=!1;const a=i=>{const r=e.getBoundingClientRect();return i.clientX<r.left||i.clientX>r.right||i.clientY<r.top||i.clientY>r.bottom},s=()=>{n=!1,o=!1};e.addEventListener("pointerdown",i=>{i.button===0&&(n=a(i),o=!1)}),document.addEventListener("pointerup",i=>{if(i.button!==0||!e.open)return;const r=a(i);o=!0,n&&r&&window.setTimeout(()=>{e.isConnected&&e.open&&e.close()},0)}),e.addEventListener("click",i=>{if(i.detail===0)return;!o&&n&&i.target===e&&a(i)&&e.open&&window.setTimeout(()=>{e.isConnected&&e.open&&e.close()},0),s()}),e.addEventListener("pointercancel",s),e.addEventListener("close",s)}function we(e){const t=document.querySelectorAll("dialog[open]");for(const n of t)n!==e&&n instanceof HTMLDialogElement&&n.close();if(e.open)return!0;try{return e.showModal(),!0}catch{return!1}}function Qe(e){return e==="points"||e==="diff"||e==="name"}function A(e){return e.mapWins-e.mapLosses}function Ue(e){const t=[...Re];return t.sort((n,o)=>{const a=d(n.teamId).name,s=d(o.teamId).name;if(e==="name")return a.localeCompare(s);if(e==="diff"){const r=A(o)-A(n);if(r!==0)return r}if(o.points!==n.points)return o.points-n.points;const i=A(o)-A(n);return i!==0?i:a.localeCompare(s)}),t}function B(e){return e.trim().toLowerCase().replace(/\s+/g," ")}function Ke(e){return[B(e.organization),B(e.contact),B(e.email),B(e.windowId),B(e.boothId),B(e.formatId),B(e.note)].join("|")}const Ge=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;function Xe(e){const t=[],n=e.organization.trim(),o=e.contact.trim(),a=e.email.trim(),s=e.note.trim();if((n.length<2||n.length>64)&&t.push({id:"pass-org",message:"Organization needs between 2 and 64 characters."}),(o.length<2||o.length>64)&&t.push({id:"pass-contact",message:"Contact name needs between 2 and 64 characters."}),(!Ge.test(a)||a.length>80)&&t.push({id:"pass-email",message:"Email needs a name, an @ sign, and a domain."}),J(e.windowId)||t.push({id:"pass-window",message:"Choose a scrim window from the list."}),Z(e.boothId)||t.push({id:"pass-booth",message:"Choose a booth from the list."}),ee(e.formatId)||t.push({id:"pass-format",message:"Choose a format from the list."}),s.length>160&&t.push({id:"pass-note",message:"The note must stay within 160 characters."}),t.length>0||!J(e.windowId)||!Z(e.boothId)||!ee(e.formatId))return{ok:!1,errors:t};const i=Ke(e);return{ok:!0,result:{code:Ne(he(i)),canonical:i,windowId:e.windowId,boothId:e.boothId,formatId:e.formatId}}}const K=[{kind:"ban",actor:"a"},{kind:"ban",actor:"b"},{kind:"pick",actor:"a"},{kind:"side",actor:"b"},{kind:"pick",actor:"b"},{kind:"side",actor:"a"},{kind:"ban",actor:"a"},{kind:"ban",actor:"b"},{kind:"decider",actor:"a"}];function G(e,t){return{teamA:e,teamB:t,bans:[],picks:[],decider:null,log:[],cursor:0}}function M(e){return K[e.cursor]??null}function k(e,t){return t==="a"?e.teamA:e.teamB}function q(e,t){return!!(e.bans.some(n=>n.mapId===t)||e.picks.some(n=>n.mapId===t))}function O(e){var n;const t=R.filter(o=>!q(e,o.id));return t.length!==1?null:((n=t[0])==null?void 0:n.id)??null}function Ye(e){const t=M(e);if(!t)return"The veto is complete. The slip below is the series order.";const n=d(k(e,t.actor)).name;if(t.kind==="ban")return`${n} bans a map.`;if(t.kind==="pick")return`${n} picks a map.`;if(t.kind==="side"){const s=e.picks[e.picks.length-1],i=s?$(s.mapId).name:"the picked map";return`${n} chooses Push or Hold on ${i}.`}const o=O(e),a=o?$(o).name:"the last map";return`${n} chooses Push or Hold on the decider, ${a}.`}function ne(e,t){for(const n of t)if(!q(e,n))return n;for(const n of R)if(!q(e,n.id))return n.id;return null}function V(e,t){const n=M(e);if(!n||n.kind!=="ban"&&n.kind!=="pick"||!re(t)||q(e,t))return e;const o=d(k(e,n.actor)).name,a=$(t).name;return n.kind==="ban"?{...e,bans:[...e.bans,{mapId:t,by:n.actor}],log:[...e.log,`${o} banned ${a}.`],cursor:e.cursor+1}:{...e,picks:[...e.picks,{mapId:t,by:n.actor,side:null,sideBy:null}],log:[...e.log,`${o} picked ${a}.`],cursor:e.cursor+1}}function $e(e,t){const n=M(e);if(!n||n.kind!=="side"&&n.kind!=="decider")return e;const o=d(k(e,n.actor)).name,a=z(t);if(n.kind==="side"){const i=e.picks.length-1,r=e.picks[i];if(!r||r.side!==null)return e;const u=e.picks.map((m,v)=>v===i?{...m,side:t,sideBy:n.actor}:m);return{...e,picks:u,log:[...e.log,`${o} put ${a} on ${$(r.mapId).name}.`],cursor:e.cursor+1}}const s=O(e);return s?{...e,decider:{mapId:s,side:t,sideBy:n.actor},log:[...e.log,`${o} sends ${$(s).name} to ${a} as the decider.`],cursor:e.cursor+1}:e}function Se(e){var a;const t=M(e);if(!t)return e;const n=d(k(e,t.actor));if(t.kind==="ban"){const s=ne(e,n.banBook);return s?V(e,s):e}if(t.kind==="pick"){const s=ne(e,n.pickBook);return s?V(e,s):e}const o=t.kind==="decider"?O(e):(a=e.picks[e.picks.length-1])==null?void 0:a.mapId;return o?$e(e,n.sideBook[o]):e}function Je(e){let t=e;for(let n=0;n<K.length&&M(t);n+=1){const o=Se(t);if(o===t)break;t=o}return t}function l(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}const Ze=[{title:"Quarterfinals",ids:["qf1","qf2","qf3","qf4"]},{title:"Semifinals",ids:["sf1","sf2"]},{title:"Final",ids:["final"]}];function oe(e){return e?d(e).name:"Waiting"}function et(e){const t=x[e.id],n=b(e),o=e.a!==null&&e.b!==null,a=e.maps.map((i,r)=>{const u=i?d(i).name:"Open";return`<li><span class="pip${i?" is-set":""}" aria-hidden="true"></span> Map ${r+1} · ${l(u)}</li>`}).join("");let s='<p class="meta">Waiting on the previous series.</p>';return o&&n.winner?s=`<p class="winner-line">Series winner · ${l(d(n.winner).name)}</p>
      <button type="button" data-action="undo" data-series="${e.id}" data-focus="undo-${e.id}">Undo last map</button>`:o&&e.a&&e.b&&(s=`<div class="series-actions">
      <button type="button" data-action="award" data-series="${e.id}" data-team="${e.a}" data-focus="award-${e.id}-${e.a}">Award next map to ${l(d(e.a).name)}</button>
      <button type="button" data-action="award" data-series="${e.id}" data-team="${e.b}" data-focus="award-${e.id}-${e.b}">Award next map to ${l(d(e.b).name)}</button>
      <button type="button" data-action="auto" data-series="${e.id}" data-focus="auto-${e.id}">Auto-resolve</button>
      <button type="button" data-action="undo" data-series="${e.id}" data-focus="undo-${e.id}" ${n.played===0?"disabled":""}>Undo last map</button>
    </div>`),`<article class="series" aria-labelledby="series-${e.id}">
    <h4 id="series-${e.id}">${l(t.label)}</h4>
    <p class="scoreline"><span>${l(oe(e.a))}</span><span>${n.a}</span></p>
    <p class="scoreline"><span>${l(oe(e.b))}</span><span>${n.b}</span></p>
    <ol class="pips">${a}</ol>
    ${s}
  </article>`}function tt(e){const t=Ze.map(a=>{const s=a.ids.map(i=>et(e[i])).join("");return`<section class="round" aria-labelledby="round-${a.title}">
      <h3 id="round-${a.title}">${l(a.title)}</h3>
      ${s}
    </section>`}).join(""),n=b(e.final);return`<div class="panel-head">
      <div>
        <h2>Invitational bracket</h2>
        <p>Best-of-three single elimination. Award maps or auto-resolve.</p>
      </div>
      <button type="button" data-action="reset-bracket" data-focus="reset-bracket">Reset bracket</button>
    </div>
    ${n.winner?`<p class="champion">Champion · ${l(d(n.winner).name)}</p>`:""}
    <div class="bracket">${t}</div>`}const nt=[{id:"points",label:"Points"},{id:"diff",label:"Map diff"},{id:"name",label:"Name"}];function ot(e){const t=Ue(e),n=nt.map(a=>{const s=a.id===e?"true":"false";return`<button type="button" data-action="sort" data-sort="${a.id}" data-focus="sort-${a.id}" aria-pressed="${s}">${a.label}</button>`}).join(""),o=t.map((a,s)=>{const i=d(a.teamId),r=a.mapWins-a.mapLosses,u=r>0?`+${r}`:String(r),m=i.id==="cinderline"?'<span class="house-tag">House</span>':"",v=String(s+1).padStart(2,"0");return`<li class="standing${i.id==="cinderline"?" is-house":""}">
        <span class="rank">${v}</span>
        <div class="standing-id">
          <strong>${l(i.name)}</strong>
          ${m}
        </div>
        <div class="standing-stats">
          <span><b>${a.points}</b> pts</span>
          <span>Maps ${a.mapWins}–${a.mapLosses} (${u})</span>
          <span>Series ${a.seriesWins}–${a.seriesLosses}</span>
        </div>
      </li>`}).join("");return`<div class="panel-head">
      <div>
        <h2>Season ledger</h2>
        <p>Pre-tournament standings across all eight teams.</p>
      </div>
      <div class="segment" role="group" aria-label="Sort the season ledger">${n}</div>
    </div>
    <ol class="standings">${o}</ol>`}const at=""+new URL("pit-floor-CP30yv7G.webp",import.meta.url).href,st={vesper:'<svg viewBox="0 0 80 96" aria-hidden="true"><rect x="4" y="4" width="72" height="88" rx="8" fill="#211C18" stroke="#E8A45C" stroke-width="2"/><circle cx="40" cy="38" r="10" fill="none" stroke="#F7F1E8" stroke-width="2"/><path d="M24 72h32" stroke="#D4C4B0" stroke-width="2"/></svg>',kite:'<svg viewBox="0 0 80 96" aria-hidden="true"><rect x="4" y="4" width="72" height="88" rx="8" fill="#211C18" stroke="#9C8B78" stroke-width="2"/><path d="M40 18 L58 70 H22 Z" fill="none" stroke="#E8A45C" stroke-width="2"/><circle cx="40" cy="48" r="3" fill="#F7F1E8"/></svg>',marrow:'<svg viewBox="0 0 80 96" aria-hidden="true"><rect x="4" y="4" width="72" height="88" rx="8" fill="#211C18" stroke="#9C8B78" stroke-width="2"/><path d="M18 68c10-22 34-22 44 0" fill="none" stroke="#D5E6F5" stroke-width="2"/><path d="M28 40h24" stroke="#E8A45C" stroke-width="2"/></svg>',north:'<svg viewBox="0 0 80 96" aria-hidden="true"><rect x="4" y="4" width="72" height="88" rx="8" fill="#211C18" stroke="#9C8B78" stroke-width="2"/><rect x="22" y="24" width="36" height="22" fill="none" stroke="#D5E6F5" stroke-width="2"/><path d="M40 46v26" stroke="#E8A45C" stroke-width="2"/></svg>',sera:'<svg viewBox="0 0 80 96" aria-hidden="true"><rect x="4" y="4" width="72" height="88" rx="8" fill="#211C18" stroke="#9C8B78" stroke-width="2"/><path d="M22 28c12 8 24 8 36 0M22 68c12-8 24-8 36 0" fill="none" stroke="#E8A45C" stroke-width="2"/><circle cx="40" cy="48" r="6" fill="none" stroke="#F7F1E8" stroke-width="2"/></svg>'};function Ee(e){return st[e]}function it(e,t){return e[t]}function rt(e,t,n){return`${e.toFixed(t)}${n}`}function lt(e,t){return t<=0?0:Math.max(0,Math.min(100,Math.round(e/t*100)))}function _(e){const t=e.loadout.kit.map(n=>`<li>${l(n)}</li>`).join("");return`<div class="loadout">
    <h4>Loadout · kit ${l(e.kit)}</h4>
    <p><span>Primary</span> ${l(e.loadout.primary)}</p>
    <p><span>Sidearm</span> ${l(e.loadout.sidearm)}</p>
    <ul>${t}</ul>
  </div>`}function H(e,t,n){const o=Fe.map(a=>{const s=it(t,a.key),i=lt(s,a.max),r=rt(s,a.digits,a.suffix);return`<div class="meter-row">
      <div class="meter-label"><span>${l(a.label)}</span><span>${l(r)}</span></div>
      <div class="meter" aria-hidden="true"><span class="meter-fill meter-fill-${n}" style="width:${i}%"></span></div>
    </div>`}).join("");return`<div class="meter-set">
    <h4>${l(e.handle)}</h4>
    ${o}
  </div>`}function ct(e,t){const n=U.map((s,i)=>{const r=e.includes(s.id),u=F(s,t);return`<article class="player${i===0?" player-lead":""}">
      <div class="mark">${Ee(s.id)}</div>
      <div class="player-copy">
        <p class="handle">${l(s.handle)}</p>
        <h3>${l(s.name)}</h3>
        <p class="meta">${l(s.role)} · Kit ${l(s.kit)}</p>
        <p class="meta">Rating ${u.rating.toFixed(2)} · Entry wins ${u.entry}%</p>
        <div class="row-actions">
          <button type="button" data-action="dossier" data-player="${s.id}">Open dossier</button>
          <button type="button" data-action="compare" data-player="${s.id}" data-focus="compare-${s.id}" aria-pressed="${r?"true":"false"}">${r?"Selected":"Compare"}</button>
        </div>
      </div>
    </article>`}).join(""),o=["scrim","lan"].map(s=>`<button type="button" data-action="slice" data-slice="${s}" data-focus="slice-${s}" aria-pressed="${t===s?"true":"false"}">${s==="scrim"?"Scrim block":"LAN block"}</button>`).join("");let a="<p>Select two players to compare loadouts and stats.</p>";if(e.length===2){const s=e[0],i=e[1];if(s&&i){const r=D(s),u=D(i);a=`<div class="compare-grid">
        <div>${_(r)}${H(r,F(r,t),"ember")}</div>
        <div>${_(u)}${H(u,F(u,t),"ice")}</div>
      </div>`}}else if(e.length===1){const s=e[0],i=s?D(s).name:"That player";a=`<p>${l(i)} selected. Pick one more player to compare.</p>`}return`<div class="panel-head">
      <div>
        <h2>House roster</h2>
        <p>Compare loadouts and scrim vs. LAN telemetry.</p>
      </div>
      <div class="segment" role="group" aria-label="Telemetry block">${o}</div>
    </div>
    <figure class="pit-plate">
      <img src="${l(at)}" width="1280" height="720" alt="Empty pit floor with an amber beam, a coiled cable, an unlit chair, and a black monitor." decoding="async" loading="lazy" />
    </figure>
    <div class="roster">${n}</div>
    <section class="compare" aria-labelledby="compare-title">
      <h3 id="compare-title">Loadout and telemetry</h3>
      ${a}
    </section>`}function dt(e){const t=H(e,e.scrim,"ember"),n=H(e,e.lan,"ice");return`<div class="dossier">
    <div class="dossier-id">
      <div class="mark">${Ee(e.id)}</div>
      <div>
        <p class="handle">${l(e.handle)}</p>
        <p class="meta">${l(e.role)} · Kit ${l(e.kit)}</p>
      </div>
    </div>
    ${_(e)}
    <div class="compare-grid">
      <div><h3>Scrim block</h3>${t}</div>
      <div><h3>LAN block</h3>${n}</div>
    </div>
  </div>`}function ae(e,t){return ce.map(n=>{const o=n.id===e?" selected":"",a=n.id===t?" disabled":"";return`<option value="${n.id}"${o}${a}>${l(n.name)}</option>`}).join("")}function ut(e,t){const n=e.bans.find(o=>o.mapId===t);return n?d(k(e,n.by)).name:null}function pt(e,t){const n=e.picks.find(o=>o.mapId===t);return n?d(k(e,n.by)).name:null}function mt(e){var X;const t=M(e),n=(t==null?void 0:t.kind)==="side"||(t==null?void 0:t.kind)==="decider",o=(t==null?void 0:t.kind)==="ban"||(t==null?void 0:t.kind)==="pick",a=((X=e.decider)==null?void 0:X.mapId)??((t==null?void 0:t.kind)==="decider"?O(e):null),s=(t==null?void 0:t.kind)==="ban"?"Ban":"Pick",i=R.map(p=>{const g=ut(e,p.id),S=pt(e,p.id),E=a===p.id;let L="Open";g?L=`Banned by ${g}`:S?L=`Picked by ${S}`:E&&(L="Decider");const T=!o||q(e,p.id)||E;return`<button type="button" class="map-tile" data-action="veto-map" data-map="${p.id}" data-focus="veto-map-${p.id}" ${T?"disabled":""}>
      <span class="map-name">${l(p.name)}</span>
      <span class="meta">${l(p.note)}</span>
      <span class="map-status">${l(L)}</span>
      ${T?"":`<span class="map-verb">${s}</span>`}
    </button>`}).join(""),r=K.map((p,g)=>{const S=d(k(e,p.actor)).name,E=p.kind==="ban"?"ban":p.kind==="pick"?"pick":p.kind==="side"?"side":"decider side",L=g<e.cursor,T=g===e.cursor,Te=e.log[g],Ae=L?Te??`${S} completed ${E}`:`${S} · ${E}`;return`<li class="step${L?" is-done":T?" is-current":""}"><span>${g+1}</span> ${l(Ae)}</li>`}).join(""),u=n?`<div class="series-actions" role="group" aria-label="Side choice">
        <button type="button" data-action="veto-side" data-side="push" data-focus="veto-side-push">Push · executing side</button>
        <button type="button" data-action="veto-side" data-side="hold" data-focus="veto-side-hold">Hold · retaking side</button>
      </div>`:"",m=e.picks.map((p,g)=>{const S=p.side?z(p.side):"side open",E=d(k(e,p.by)).name;return`<li>Map ${g+1} · ${l($(p.mapId).name)} · picked by ${l(E)} · ${l(S)}</li>`}).join(""),v=e.decider?`<li>Decider · ${l($(e.decider.mapId).name)} · ${l(e.decider.side?z(e.decider.side):"side open")}</li>`:a?`<li>Decider · ${l($(a).name)} · side not chosen</li>`:"",C=t?d(k(e,t.actor)).name:"",y=t?`Play ${C}'s book`:"Veto complete",qe=t?"Run both books":"Books already run";return`<div class="panel-head">
      <div>
        <h2>Map veto</h2>
        <p>Seven-map pool. Ban, pick, and choose Push or Hold.</p>
      </div>
      <button type="button" data-action="reset-veto" data-focus="reset-veto">Reset veto</button>
    </div>
    <div class="veto-picks">
      <label for="veto-team-a">First org</label>
      <select id="veto-team-a" data-action="veto-team" data-slot="a" data-focus="veto-team-a">${ae(e.teamA,e.teamB)}</select>
      <label for="veto-team-b">Second org</label>
      <select id="veto-team-b" data-action="veto-team" data-slot="b" data-focus="veto-team-b">${ae(e.teamB,e.teamA)}</select>
    </div>
    <h3 class="prompt">${l(Ye(e))}</h3>
    ${u}
    <div class="row-actions">
      <button type="button" data-action="book-step" data-focus="book-step" ${t?"":"disabled"}>${l(y)}</button>
      <button type="button" data-action="book-run" data-focus="book-run" ${t?"":"disabled"}>${l(qe)}</button>
    </div>
    <div class="veto-layout">
      <ol class="steps">${r}</ol>
      <div class="map-grid">${i}</div>
    </div>
    <section class="slip" aria-labelledby="slip-title">
      <h3 id="slip-title">Series slip</h3>
      <ol>${m}${v}</ol>
    </section>`}function Le(e){return e==="roster"||e==="bracket"||e==="veto"||e==="ledger"}function ft(e){switch(e.stage){case"roster":return ct(e.compare,e.slice);case"bracket":return tt(e.bracket);case"veto":return mt(e.veto);case"ledger":return ot(e.ledgerSort)}}const ht=""+new URL("stage-night-BJQXqHGf.webp",import.meta.url).href;function W(e){return e.map(t=>`<option value="${t.id}">${l(t.label)}</option>`).join("")}function bt(e){const t=e==="on"?"true":"false",n=e==="on"?"Pause motion":"Play motion",o=U.map(a=>`<button type="button" data-action="dossier" data-player="${a.id}">${l(a.handle)}</button>`).join("");return`<a class="skip" href="#stage">Skip to the circuit desk</a>
  <header class="site-header">
    <div class="wrap header-bar">
      <div class="brand">
        <svg class="mark-logo" viewBox="0 0 32 32" aria-hidden="true">
          <rect x="1.5" y="1.5" width="29" height="29" fill="none" stroke="#E8A45C" stroke-width="2"></rect>
          <path d="M8 23 L16 9 L24 23" fill="none" stroke="#F7F1E8" stroke-width="2"></path>
        </svg>
        <div>
          <p class="brand-name">Cinderline</p>
          <p class="brand-sub">Emberlane · Season 04</p>
        </div>
      </div>
      <div class="header-actions">
        <button type="button" id="motion-toggle" data-action="motion" aria-pressed="${t}">${n}</button>
        <button type="button" class="btn-primary" data-action="open-pass">Request LAN pass</button>
      </div>
    </div>
  </header>
  <main id="main">
    <section class="hero" aria-labelledby="page-title">
      <div class="hero-stage">
        <div class="hero-copy">
          <p class="eyebrow">Relayline · Season 04</p>
          <h1 id="page-title">Emberlane <em>Invitational</em></h1>
          <p class="dek">Roster telemetry, eight-team bracket, and best-of-three map vetoes.</p>
          <ul class="bill-facts">
            <li>Eight orgs</li>
            <li>Best of three</li>
            <li>Seven-map pool</li>
            <li>Season 04</li>
          </ul>
          <div class="featured" aria-live="off">
            <p class="eyebrow" id="featured-kicker">Quarterfinal 1</p>
            <p class="featured-line" id="featured-line">Cinderline vs. Ash Spire</p>
            <p id="featured-detail">Maps 0–0.</p>
            <div class="row-actions">
              <button type="button" class="btn-primary" data-action="stage" data-stage="bracket">Open bracket</button>
              <button type="button" data-action="stage" data-stage="veto">Run veto</button>
            </div>
          </div>
        </div>
        <figure class="hero-figure">
          <img class="hero-photo" src="${l(ht)}" width="1280" height="720" alt="Empty night arena with one amber beam over three dark desks and a charcoal seating bowl." decoding="async" fetchpriority="high" />
        </figure>
      </div>
      <div class="wrap hero-follow">
        <div class="quick" role="group" aria-label="Open a house dossier">${o}</div>
        <p class="eyebrow rail-label">Opening card</p>
        <div class="card-rail" id="card-rail" role="group" aria-label="Opening quarterfinals"></div>
      </div>
    </section>
    <div class="wrap">
      <div class="stage-bar">
        <div class="tabs" role="tablist" aria-label="Circuit desk">
          <button type="button" role="tab" id="tab-roster" aria-controls="stage" aria-selected="true" tabindex="0" data-action="stage" data-stage="roster"><span class="tab-kicker">01</span>Roster</button>
          <button type="button" role="tab" id="tab-bracket" aria-controls="stage" aria-selected="false" tabindex="-1" data-action="stage" data-stage="bracket"><span class="tab-kicker">02</span>Bracket</button>
          <button type="button" role="tab" id="tab-veto" aria-controls="stage" aria-selected="false" tabindex="-1" data-action="stage" data-stage="veto"><span class="tab-kicker">03</span>Veto</button>
          <button type="button" role="tab" id="tab-ledger" aria-controls="stage" aria-selected="false" tabindex="-1" data-action="stage" data-stage="ledger"><span class="tab-kicker">04</span>Ledger</button>
        </div>
      </div>
      <p id="live-status" class="live" role="status"></p>
      <p class="page-kicker" id="stage-kicker">5-player roster</p>
      <div id="stage" role="tabpanel" aria-labelledby="tab-roster" tabindex="-1"></div>
      <footer class="site-footer">
        <p>Sample tournament data only; teams, stats, and LAN passes run locally with no booking or payment.</p>
      </footer>
    </div>
  </main>
  <dialog id="pass-dialog" class="sheet" aria-labelledby="pass-title" closedby="closerequest">
    <div class="sheet-head">
      <h2 id="pass-title">Request LAN pass</h2>
      <button type="button" class="sheet-close" data-action="close-dialog" data-dialog="pass-dialog">Close</button>
    </div>
    <div class="sheet-body">
      <form id="pass-form" novalidate>
        <p class="note" id="pass-disclaimer">Local demo only — generates a sample pass code in your browser with no booking or payment.</p>
        <div class="field">
          <label for="pass-org">Organization</label>
          <input id="pass-org" name="organization" type="text" required maxlength="64" autocomplete="organization" placeholder="Team or organization" />
        </div>
        <div class="field">
          <label for="pass-contact">Contact name</label>
          <input id="pass-contact" name="contact" type="text" required maxlength="64" autocomplete="name" placeholder="Team contact" />
        </div>
        <div class="field">
          <label for="pass-email">Email</label>
          <input id="pass-email" name="email" type="email" required maxlength="80" autocomplete="email" placeholder="name@domain.test" />
        </div>
        <div class="field">
          <label for="pass-window">Scrim window</label>
          <select id="pass-window" name="windowId" required>${W(pe)}</select>
        </div>
        <div class="field">
          <label for="pass-booth">Booth</label>
          <select id="pass-booth" name="boothId" required>${W(me)}</select>
        </div>
        <div class="field">
          <label for="pass-format">Format</label>
          <select id="pass-format" name="formatId" required>${W(fe)}</select>
        </div>
        <div class="field">
          <label for="pass-note">Note <span class="meta">(optional)</span></label>
          <textarea id="pass-note" name="note" maxlength="160" placeholder="Server preference, or leave blank"></textarea>
        </div>
        <p id="pass-error" class="form-error" role="alert" hidden></p>
        <button type="submit" class="btn-primary">Issue demo pass</button>
        <div id="pass-result" hidden>
          <label for="pass-code-field">Demo pass code</label>
          <input id="pass-code-field" readonly value="" />
          <div class="row-actions">
            <button type="button" id="pass-copy" data-action="copy-pass">Copy code</button>
          </div>
          <p class="note">Stored locally in this browser only. No booth is reserved and no payment is taken.</p>
        </div>
      </form>
    </div>
  </dialog>
  <dialog id="dossier-dialog" class="sheet" aria-labelledby="dossier-title" closedby="closerequest">
    <div class="sheet-head">
      <h2 id="dossier-title" tabindex="-1">Roster dossier</h2>
      <button type="button" class="sheet-close" data-action="close-dialog" data-dialog="dossier-dialog">Close</button>
    </div>
    <div class="sheet-body" id="dossier-body"></div>
  </dialog>`}const gt=["pass-org","pass-contact","pass-email","pass-window","pass-booth","pass-format","pass-note"],c={stage:"roster",compare:[],slice:"lan",bracket:ge(),veto:G("cinderline","glasswake"),ledgerSort:"points"};let se=0;function Ie(e){const t=document.querySelector(e);if(!(t instanceof HTMLElement))throw new Error(`Missing ${e}`);return t}function P(e){const t=document.getElementById(e);if(!(t instanceof HTMLDialogElement))throw new Error(`Missing dialog ${e}`);return t}function kt(e){return e==="scrim"||e==="lan"}function vt(e){return e==="push"||e==="hold"}function Be(){return document.documentElement.dataset.motion==="off"?"off":"on"}function xe(e,t){const n=document.documentElement;n.dataset.motion=e,n.dataset.motionSource=t;const o=document.querySelector("#motion-toggle");if(o instanceof HTMLButtonElement&&(o.setAttribute("aria-pressed",e==="on"?"true":"false"),o.textContent=e==="on"?"Pause motion":"Play motion"),t==="user")try{localStorage.setItem("cinderline-circuit-motion",e)}catch{}}function h(e){const t=document.querySelector("#live-status");t instanceof HTMLElement&&(window.clearTimeout(se),t.textContent="",se=window.setTimeout(()=>{t.textContent=e},30))}const yt={roster:"5-player roster",bracket:"8-team BO3 bracket",veto:"7-map BO3 veto",ledger:"Season 04 standings"},wt=["qf1","qf2","qf3","qf4"];function $t(e){const t=document.querySelectorAll('[role="tab"]');for(const a of t){const s=a.dataset.stage===e;a.setAttribute("aria-selected",s?"true":"false"),a.tabIndex=s?0:-1}Ie("#stage").setAttribute("aria-labelledby",`tab-${e}`);const o=document.querySelector("#stage-kicker");o&&(o.textContent=yt[e])}function St(){const e=document.querySelector("#card-rail");e instanceof HTMLElement&&(e.innerHTML=wt.map(t=>{const n=c.bracket[t],o=b(n),a=n.a?d(n.a).name:"Waiting",s=n.b?d(n.b).name:"Waiting",i=o.winner?`Closed ${o.a}–${o.b}`:`Maps ${o.a}–${o.b}`;return`<button type="button" data-action="stage" data-stage="bracket" data-scroll="stage">
      <span class="card-kicker">${l(x[t].label)}</span>
      <span class="card-names">${l(a)} · ${l(s)}</span>
      <span class="card-status">${l(i)}</span>
    </button>`}).join(""))}function Me(){const e=document.querySelector("#featured-kicker"),t=document.querySelector("#featured-line"),n=document.querySelector("#featured-detail");if(!(e instanceof HTMLElement)||!(t instanceof HTMLElement)||!(n instanceof HTMLElement))return;const o=b(c.bracket.final).winner;if(o){e.textContent="Champion",t.textContent=d(o).name,n.textContent="Bracket complete. Reset to run again.";return}for(const a of be){const s=c.bracket[a],i=b(s);if(s.a&&s.b&&!i.winner){e.textContent=x[a].label,t.textContent=`${d(s.a).name} vs. ${d(s.b).name}`,n.textContent=`Maps ${i.a}–${i.b}.`;return}}e.textContent="Between rounds",t.textContent="Waiting on a series",n.textContent="Finish the open series to fill the next round."}function f(e){const t=Ie("#stage"),n=document.activeElement,o=e??(n instanceof HTMLElement&&t.contains(n)?n.dataset.focus:void 0);if(t.innerHTML=ft(c),$t(c.stage),Me(),St(),!o)return;const a=t.querySelector(`[data-focus="${CSS.escape(o)}"]`);a&&!a.hasAttribute("disabled")&&a.focus()}function j(){const e=document.querySelector("#stage"),t=e==null?void 0:e.querySelector('button[data-action="veto-side"]:not([disabled]), button[data-action="veto-map"]:not([disabled]), button[data-focus="book-step"]:not([disabled])');t==null||t.focus()}function Et(e){if(c.compare.includes(e)){c.compare=c.compare.filter(n=>n!==e);return}const t=[...c.compare,e];c.compare=t.length>2?t.slice(t.length-2):t}function Lt(e){const t=D(e),n=document.querySelector("#dossier-title"),o=document.querySelector("#dossier-body");n&&(n.textContent=t.name),o&&(o.innerHTML=dt(t));const a=P("dossier-dialog");if(!we(a)){h("The dossier could not open.");return}n instanceof HTMLElement&&n.focus()}function Ce(e){const t=document.querySelector("#pass-error");if(!(t instanceof HTMLElement))return;for(const a of gt){const s=document.getElementById(a);if(s instanceof HTMLInputElement||s instanceof HTMLSelectElement||s instanceof HTMLTextAreaElement){const i=e.some(r=>r.id===a);s.setAttribute("aria-invalid",i?"true":"false")}}if(e.length===0){t.hidden=!0,t.textContent="";return}t.hidden=!1,t.textContent=e.map(a=>a.message).join(" ");const n=e[0];if(!n)return;const o=document.getElementById(n.id);o instanceof HTMLElement&&o.focus()}function It(e){const t=new FormData(e),n=o=>{const a=t.get(o);return typeof a=="string"?a:""};return{organization:n("organization"),contact:n("contact"),email:n("email"),windowId:n("windowId"),boothId:n("boothId"),formatId:n("formatId"),note:n("note")}}function Bt(e){Ce([]);const t=document.querySelector("#pass-result"),n=document.querySelector("#pass-code-field"),o=document.querySelector("#pass-copy");t instanceof HTMLElement&&(t.hidden=!1),n instanceof HTMLInputElement&&(n.value=e,n.focus()),o instanceof HTMLButtonElement&&(o.textContent="Copy code"),h(`Demo pass ${e} issued in this browser. No payment was taken.`)}async function xt(){const e=document.querySelector("#pass-code-field"),t=document.querySelector("#pass-copy");if(!(!(e instanceof HTMLInputElement)||!(t instanceof HTMLButtonElement))&&e.value){e.focus(),e.select();try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(e.value),t.textContent="Copied";return}}catch{}t.textContent="Code selected — copy it manually"}}function Mt(e){var a,s;const t=e.target;if(!(t instanceof Element))return;const n=t.closest("[data-action]");if(!(n instanceof HTMLButtonElement)||n.disabled)return;const o=n.dataset.action;if(o==="motion"){xe(Be()==="on"?"off":"on","user");return}if(o==="open-pass"){const i=P("pass-dialog");if(!we(i)){h("The pass desk could not open.");return}(a=document.getElementById("pass-org"))==null||a.focus();return}if(o==="close-dialog"){const i=n.dataset.dialog?document.getElementById(n.dataset.dialog):null;i instanceof HTMLDialogElement&&i.close();return}if(o==="copy-pass"){xt();return}if(o==="stage"&&Le(n.dataset.stage)){const i=n.dataset.scroll;if(c.stage=n.dataset.stage,f(),i==="stage"){const r=document.documentElement.dataset.motion==="off";(s=document.getElementById("stage"))==null||s.scrollIntoView({behavior:r?"auto":"smooth",block:"start"})}return}if(o==="dossier"&&Y(n.dataset.player)){Lt(n.dataset.player);return}if(o==="compare"&&Y(n.dataset.player)){Et(n.dataset.player),f();return}if(o==="slice"&&kt(n.dataset.slice)){c.slice=n.dataset.slice,f();return}if(o==="sort"&&Qe(n.dataset.sort)){c.ledgerSort=n.dataset.sort,f();return}if(o==="reset-bracket"){c.bracket=ge(),h("The bracket is back to the opening draw."),f();return}if(o==="award"&&N(n.dataset.series)&&de(n.dataset.team)){const i=n.dataset.series,r=n.dataset.team,u=c.bracket,m=ye(u,i,r);if(m===u)return;c.bracket=m;const C=b(m[i]).winner?`undo-${i}`:`award-${i}-${r}`;f(C);const y=_e(u,m,i);y&&h(y);return}if(o==="undo"&&N(n.dataset.series)){const i=n.dataset.series,r=ze(c.bracket,i);if(r===c.bracket)return;c.bracket=r,h(`Removed the last map from ${x[i].label}.`),f();return}if(o==="auto"&&N(n.dataset.series)){const i=n.dataset.series,r=Ve(c.bracket,i);if(r===c.bracket){h("That series is not ready to resolve.");return}c.bracket=r;const u=b(r[i]),m=u.winner?d(u.winner).name:"The series";h(`${x[i].label} auto-resolved. ${m} closes it ${u.a}–${u.b}.`),f(u.winner?`undo-${i}`:void 0);return}if(o==="reset-veto"){c.veto=G(c.veto.teamA,c.veto.teamB),h("The veto is reset. The first org bans first."),f();return}if(o==="veto-map"){const i=n.dataset.map;if(!re(i))return;const r=V(c.veto,i);if(r===c.veto)return;c.veto=r;const u=r.log[r.log.length-1];f(),j(),u&&h(u);return}if(o==="veto-side"&&vt(n.dataset.side)){const i=$e(c.veto,n.dataset.side);if(i===c.veto)return;c.veto=i;const r=i.log[i.log.length-1];f(),j(),r&&h(r);return}if(o==="book-step"){const i=Se(c.veto);if(i===c.veto)return;c.veto=i;const r=i.log[i.log.length-1];f(),j(),r&&h(r);return}if(o==="book-run"){const i=Je(c.veto);if(i===c.veto)return;c.veto=i;const r=i.log[i.log.length-1];f(),r&&h(r)}}function Ct(e){const t=e.target;if(!(t instanceof HTMLSelectElement)||t.dataset.action!=="veto-team")return;const n=t.dataset.slot;if(n!=="a"&&n!=="b"||!de(t.value))return;const o=n==="a"?c.veto.teamB:c.veto.teamA;if(t.value===o){h("Choose two different orgs."),f(t.dataset.focus);return}const a=n==="a"?t.value:c.veto.teamA,s=n==="b"?t.value:c.veto.teamB;c.veto=G(a,s),h(`Veto reset for ${d(a).name} against ${d(s).name}.`),f(t.dataset.focus)}function qt(e){const t=e.target;if(!(t instanceof HTMLFormElement)||t.id!=="pass-form")return;e.preventDefault();const n=Xe(It(t));if(!n.ok){Ce(n.errors);return}Bt(n.result.code)}function Tt(){const e=document.querySelector('[role="tablist"]');e instanceof HTMLElement&&e.addEventListener("keydown",t=>{const n=[...e.querySelectorAll('[role="tab"]')],o=n.findIndex(i=>i===document.activeElement);if(o<0)return;let a=o;if(t.key==="ArrowRight"||t.key==="ArrowDown")a=(o+1)%n.length;else if(t.key==="ArrowLeft"||t.key==="ArrowUp")a=(o-1+n.length)%n.length;else if(t.key==="Home")a=0;else if(t.key==="End")a=n.length-1;else return;t.preventDefault();const s=n[a];!s||!Le(s.dataset.stage)||(c.stage=s.dataset.stage,f(),s.focus())})}function At(){const e=window.matchMedia("(prefers-reduced-motion: reduce)"),t=()=>{document.documentElement.dataset.motionSource!=="user"&&xe(e.matches?"off":"on","system")};typeof e.addEventListener=="function"&&e.addEventListener("change",t)}function Dt(){const e=document.querySelector("#app");if(!(e instanceof HTMLElement))throw new Error("Missing #app");e.innerHTML=bt(Be()),te(P("pass-dialog")),te(P("dossier-dialog")),document.addEventListener("click",Mt),document.addEventListener("change",Ct),document.addEventListener("submit",qt),Tt(),At(),f(),Me()}Dt();
