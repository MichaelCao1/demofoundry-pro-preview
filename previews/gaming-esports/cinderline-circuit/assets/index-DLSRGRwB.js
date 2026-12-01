(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&a(i)}).observe(document,{childList:!0,subtree:!0});function n(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function a(o){if(o.ep)return;o.ep=!0;const s=n(o);fetch(o.href,s)}})();const ie=["kiln-ramps","glass-concourse","marrow-yard","silt-bridge","cinder-spire","night-orchard","hollow-split"],D=[{id:"kiln-ramps",name:"Kiln Ramps",note:"Freight ramps and a loud execute door."},{id:"glass-concourse",name:"Glass Concourse",note:"Flooded mid window. The retake is the round."},{id:"marrow-yard",name:"Marrow Yard",note:"Rail cut, short utility, close angles."},{id:"silt-bridge",name:"Silt Bridge",note:"One long sightline and a smoke-critical choke."},{id:"cinder-spire",name:"Cinder Spire",note:"Three landings. Vertical before the site."},{id:"night-orchard",name:"Night Orchard",note:"Dark lanes. Information before contact."},{id:"hollow-split",name:"Hollow Split",note:"Split site. The retake crew owns the clock."}];function Q(e,t){const n={};for(const a of t)n[a.id]=a;for(const a of e)if(!n[a])throw new Error(`Missing fixture ${a}`);return n}const Pe=Q(ie,D);function re(e){return ie.some(t=>t===e)}function $(e){return Pe[e]}function z(e){return e==="push"?"Push":"Hold"}const le=["cinderline","glasswake","marrow-unit","hollow-relay","silt-saints","north-orchard","kiln-dock","ash-spire"],He={"kiln-ramps":"push","glass-concourse":"hold","marrow-yard":"hold","silt-bridge":"push","cinder-spire":"push","night-orchard":"hold","hollow-split":"hold"};function w(e){return{...He,...e}}const ce=[{id:"cinderline",name:"Cinderline",place:"Pit home",strength:90,banBook:["night-orchard","hollow-split","marrow-yard","silt-bridge"],pickBook:["kiln-ramps","cinder-spire","glass-concourse"],sideBook:w({"kiln-ramps":"push","cinder-spire":"push","glass-concourse":"hold"})},{id:"glasswake",name:"Glasswake",place:"Harbor glass",strength:86,banBook:["kiln-ramps","cinder-spire","marrow-yard"],pickBook:["glass-concourse","silt-bridge","hollow-split"],sideBook:w({"glass-concourse":"hold","silt-bridge":"hold","hollow-split":"hold"})},{id:"marrow-unit",name:"Marrow Unit",place:"Rail cut",strength:81,banBook:["silt-bridge","glass-concourse","night-orchard"],pickBook:["marrow-yard","kiln-ramps","cinder-spire"],sideBook:w({"marrow-yard":"push","kiln-ramps":"hold"})},{id:"hollow-relay",name:"Hollow Relay",place:"Split server",strength:78,banBook:["cinder-spire","kiln-ramps","marrow-yard"],pickBook:["hollow-split","night-orchard","glass-concourse"],sideBook:w({"hollow-split":"hold","night-orchard":"push"})},{id:"silt-saints",name:"Silt Saints",place:"Bridge parish",strength:75,banBook:["marrow-yard","hollow-split","kiln-ramps"],pickBook:["silt-bridge","glass-concourse","night-orchard"],sideBook:w({"silt-bridge":"push","glass-concourse":"push"})},{id:"north-orchard",name:"North Orchard",place:"Dark lanes",strength:73,banBook:["kiln-ramps","silt-bridge","cinder-spire"],pickBook:["night-orchard","hollow-split","marrow-yard"],sideBook:w({"night-orchard":"hold","hollow-split":"push"})},{id:"kiln-dock",name:"Kiln Dock",place:"Freight quarter",strength:70,banBook:["night-orchard","glass-concourse","hollow-split"],pickBook:["kiln-ramps","marrow-yard","cinder-spire"],sideBook:w({"kiln-ramps":"hold","marrow-yard":"push"})},{id:"ash-spire",name:"Ash Spire",place:"High landings",strength:66,banBook:["glass-concourse","silt-bridge","hollow-split"],pickBook:["cinder-spire","kiln-ramps","night-orchard"],sideBook:w({"cinder-spire":"hold","night-orchard":"push"})}],Re=Q(le,ce);function de(e){return le.some(t=>t===e)}function d(e){return Re[e]}const De=[{teamId:"cinderline",points:48,mapWins:31,mapLosses:14,seriesWins:11,seriesLosses:3},{teamId:"glasswake",points:44,mapWins:29,mapLosses:16,seriesWins:10,seriesLosses:4},{teamId:"marrow-unit",points:39,mapWins:26,mapLosses:18,seriesWins:9,seriesLosses:5},{teamId:"hollow-relay",points:36,mapWins:24,mapLosses:19,seriesWins:8,seriesLosses:5},{teamId:"silt-saints",points:33,mapWins:22,mapLosses:20,seriesWins:7,seriesLosses:6},{teamId:"north-orchard",points:30,mapWins:21,mapLosses:22,seriesWins:7,seriesLosses:7},{teamId:"kiln-dock",points:27,mapWins:19,mapLosses:23,seriesWins:6,seriesLosses:8},{teamId:"ash-spire",points:22,mapWins:16,mapLosses:27,seriesWins:5,seriesLosses:9}],ue=["vesper","kite","marrow","north","sera"],K=[{id:"vesper",name:"Vesper Quill",handle:"VESPER",role:"Caller",kit:"Lantern",bio:"Calls the late round from the mezzanine feed. She will not take a duel she did not schedule.",loadout:{primary:"Glassbow rifle",sidearm:"Flare pistol",kit:["Ward line","Late smoke"]},scrim:{rating:1.12,presence:74,entry:42,utility:18,clutch:31,damage:138},lan:{rating:1.21,presence:78,entry:39,utility:22,clutch:36,damage:146}},{id:"kite",name:"Kite Morrow",handle:"KITE",role:"Entry",kit:"Cinder",bio:"First body through the dock door. The trade is a two-step count, not a hope.",loadout:{primary:"Short kiln rifle",sidearm:"Breach pistol",kit:["Smoke petal","Door charge"]},scrim:{rating:1.16,presence:71,entry:61,utility:14,clutch:22,damage:164},lan:{rating:1.24,presence:73,entry:64,utility:12,clutch:19,damage:171}},{id:"marrow",name:"Marrow Vale",handle:"MARROW",role:"Setup",kit:"Silt",bio:"Clears the vertical before Kite commits. The drone is the first name on the round.",loadout:{primary:"Burst rifle",sidearm:"Reed pistol",kit:["Silt drone","Flash reed"]},scrim:{rating:1.08,presence:76,entry:48,utility:27,clutch:28,damage:141},lan:{rating:1.14,presence:79,entry:46,utility:31,clutch:33,damage:149}},{id:"north",name:"North Adeyemi",handle:"NORTH",role:"Anchor",kit:"Glass",bio:"Owns the long angle on Glass Concourse and will not dry-peek it.",loadout:{primary:"Marksman rifle",sidearm:"Glass pistol",kit:["Smoke glass","Slow field"]},scrim:{rating:1.05,presence:77,entry:33,utility:24,clutch:41,damage:132},lan:{rating:1.11,presence:80,entry:30,utility:26,clutch:44,damage:136}},{id:"sera",name:"Sera Fen",handle:"SERA",role:"Lurk",kit:"Orchard",bio:"Comes up the service stair after the execute. Rarely first on the feed.",loadout:{primary:"Silenced rifle",sidearm:"Info knife",kit:["Trip orchard","Quiet step"]},scrim:{rating:1.09,presence:73,entry:37,utility:16,clutch:38,damage:140},lan:{rating:1.17,presence:76,entry:35,utility:15,clutch:42,damage:148}}],Fe=Q(ue,K);function Y(e){return ue.some(t=>t===e)}function P(e){return Fe[e]}function O(e,t){return t==="lan"?e.lan:e.scrim}const pe=[{id:"night-1",label:"Fri 4 Dec 2026 · Night 1 pits"},{id:"night-2",label:"Sat 5 Dec 2026 · Night 2 pits"},{id:"finals",label:"Sun 6 Dec 2026 · Finals afternoon"},{id:"review",label:"Mon 7 Dec 2026 · VOD review block"}],me=[{id:"pit-a",label:"Pit A · floor"},{id:"pit-b",label:"Pit B · floor"},{id:"mezzanine",label:"Mezzanine · broadcast"}],fe=[{id:"bo3-scrim",label:"BO3 scrim"},{id:"bo1-pace",label:"BO1 pace check"},{id:"vod-review",label:"VOD review · no server"}];function J(e){return pe.some(t=>t.id===e)}function Z(e){return me.some(t=>t.id===e)}function ee(e){return fe.some(t=>t.id===e)}const Oe=[{key:"rating",label:"Rating",max:1.5,digits:2,suffix:""},{key:"presence",label:"Presence",max:100,digits:0,suffix:"%"},{key:"entry",label:"Entry wins",max:100,digits:0,suffix:"%"},{key:"utility",label:"Utility",max:40,digits:0,suffix:""},{key:"clutch",label:"Clutch conversion",max:100,digits:0,suffix:"%"},{key:"damage",label:"Damage / round",max:200,digits:0,suffix:""}];function he(e){let t=2166136261;for(let n=0;n<e.length;n+=1)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function Ne(e){const t=e.toString(16).toUpperCase().padStart(8,"0");return`EL-S4-${t.slice(0,4)}-${t.slice(4,8)}`}const be=["qf1","qf2","qf3","qf4","sf1","sf2","final"];function N(e){return be.some(t=>t===e)}const T={qf1:{label:"Quarterfinal 1",column:"Quarterfinals"},qf2:{label:"Quarterfinal 2",column:"Quarterfinals"},qf3:{label:"Quarterfinal 3",column:"Quarterfinals"},qf4:{label:"Quarterfinal 4",column:"Quarterfinals"},sf1:{label:"Semifinal 1",column:"Semifinals"},sf2:{label:"Semifinal 2",column:"Semifinals"},final:{label:"Final",column:"Final"}};function b(e){let t=0,n=0,a=0;for(const s of e.maps)s!==null&&(a+=1,s===e.a?t+=1:s===e.b&&(n+=1));let o=null;return e.a&&t>=2?o=e.a:e.b&&n>=2&&(o=e.b),{a:t,b:n,winner:o,played:a}}function L(e,t,n){return{id:e,a:t,b:n,maps:[null,null,null]}}function ge(){return{qf1:L("qf1","cinderline","ash-spire"),qf2:L("qf2","hollow-relay","silt-saints"),qf3:L("qf3","glasswake","kiln-dock"),qf4:L("qf4","marrow-unit","north-orchard"),sf1:L("sf1",null,null),sf2:L("sf2",null,null),final:L("final",null,null)}}function We(e,t,n,a){const o=he(`${e}:${t}:${n}:${a}`),s=o%11-5,i=(o&256)===0,r=d(n).strength+(i?s:0),u=d(a).strength+(i?0:s);return r>=u?n:a}function ke(e){return e.maps[0]===null?0:e.maps[1]===null?1:e.maps[2]===null?2:null}function je(e){return e.maps[2]!==null?2:e.maps[1]!==null?1:e.maps[0]!==null?0:null}function ve(e){const t={qf1:e.qf1,qf2:e.qf2,qf3:e.qf3,qf4:e.qf4,sf1:e.sf1,sf2:e.sf2,final:e.final},n=(a,o,s)=>{const i=b(t[a]).winner,r=t[o];(s==="a"?r.a:r.b)!==i&&(t[o]={id:r.id,a:s==="a"?i:r.a,b:s==="b"?i:r.b,maps:[null,null,null]})};return n("qf1","sf1","a"),n("qf2","sf1","b"),n("qf3","sf2","a"),n("qf4","sf2","b"),n("sf1","final","a"),n("sf2","final","b"),t}function ye(e,t,n){const a=e[t];if(a.a===null||a.b===null||n!==a.a&&n!==a.b||b(a).winner)return e;const o=ke(a);if(o===null)return e;const s=[a.maps[0],a.maps[1],a.maps[2]];return s[o]=n,ve({...e,[t]:{...a,maps:s}})}function ze(e,t){const n=e[t],a=je(n);if(a===null)return e;const o=[n.maps[0],n.maps[1],n.maps[2]];return o[a]=null,ve({...e,[t]:{...n,maps:o}})}function Ve(e,t){let n=e;for(let a=0;a<3;a+=1){const o=n[t];if(o.a===null||o.b===null||b(o).winner)break;const s=ke(o);if(s===null)break;const i=We(t,s,o.a,o.b),r=ye(n,t,i);if(r===n)break;n=r}return n}function _e(e,t,n){const a=e[n],o=t[n];if(a===o&&e===t)return null;const s=b(o),i=s.played,r=o.maps[i-1];if(!r||i<1)return null;const u=T[n].label,m=d(r).name,v=o.a?d(o.a).name:"Open",B=o.b?d(o.b).name:"Open",y=`Map ${i} of ${u} awarded to ${m}. ${v} ${s.a}–${s.b} ${B}.`;return s.winner&&n==="final"?`${y} ${d(s.winner).name} takes the invitational on this desk.`:s.winner?`${y} ${d(s.winner).name} advances.`:y}function te(e,t){e.setAttribute("closedby","closerequest");let n=!1,a=!1;const o=i=>{const r=e.getBoundingClientRect();return i.clientX<r.left||i.clientX>r.right||i.clientY<r.top||i.clientY>r.bottom},s=()=>{n=!1,a=!1};e.addEventListener("pointerdown",i=>{i.button===0&&(n=o(i),a=!1)}),document.addEventListener("pointerup",i=>{if(i.button!==0||!e.open)return;const r=o(i);a=!0,n&&r&&window.setTimeout(()=>{e.isConnected&&e.open&&e.close()},0)}),e.addEventListener("click",i=>{if(i.detail===0)return;!a&&n&&i.target===e&&o(i)&&e.open&&window.setTimeout(()=>{e.isConnected&&e.open&&e.close()},0),s()}),e.addEventListener("pointercancel",s),e.addEventListener("close",s)}function we(e){const t=document.querySelectorAll("dialog[open]");for(const n of t)n!==e&&n instanceof HTMLDialogElement&&n.close();if(e.open)return!0;try{return e.showModal(),!0}catch{return!1}}function Qe(e){return e==="points"||e==="diff"||e==="name"}function A(e){return e.mapWins-e.mapLosses}function Ke(e){const t=[...De];return t.sort((n,a)=>{const o=d(n.teamId).name,s=d(a.teamId).name;if(e==="name")return o.localeCompare(s);if(e==="diff"){const r=A(a)-A(n);if(r!==0)return r}if(a.points!==n.points)return a.points-n.points;const i=A(a)-A(n);return i!==0?i:o.localeCompare(s)}),t}function x(e){return e.trim().toLowerCase().replace(/\s+/g," ")}function Ue(e){return[x(e.organization),x(e.contact),x(e.email),x(e.windowId),x(e.boothId),x(e.formatId),x(e.note)].join("|")}const Ge=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;function Xe(e){const t=[],n=e.organization.trim(),a=e.contact.trim(),o=e.email.trim(),s=e.note.trim();if((n.length<2||n.length>64)&&t.push({id:"pass-org",message:"Organization needs between 2 and 64 characters."}),(a.length<2||a.length>64)&&t.push({id:"pass-contact",message:"Contact name needs between 2 and 64 characters."}),(!Ge.test(o)||o.length>80)&&t.push({id:"pass-email",message:"Email needs a name, an @ sign, and a domain."}),J(e.windowId)||t.push({id:"pass-window",message:"Choose a scrim window from the list."}),Z(e.boothId)||t.push({id:"pass-booth",message:"Choose a booth from the list."}),ee(e.formatId)||t.push({id:"pass-format",message:"Choose a format from the list."}),s.length>160&&t.push({id:"pass-note",message:"The note must stay within 160 characters."}),t.length>0||!J(e.windowId)||!Z(e.boothId)||!ee(e.formatId))return{ok:!1,errors:t};const i=Ue(e);return{ok:!0,result:{code:Ne(he(i)),canonical:i,windowId:e.windowId,boothId:e.boothId,formatId:e.formatId}}}const U=[{kind:"ban",actor:"a"},{kind:"ban",actor:"b"},{kind:"pick",actor:"a"},{kind:"side",actor:"b"},{kind:"pick",actor:"b"},{kind:"side",actor:"a"},{kind:"ban",actor:"a"},{kind:"ban",actor:"b"},{kind:"decider",actor:"a"}];function G(e,t){return{teamA:e,teamB:t,bans:[],picks:[],decider:null,log:[],cursor:0}}function C(e){return U[e.cursor]??null}function k(e,t){return t==="a"?e.teamA:e.teamB}function M(e,t){return!!(e.bans.some(n=>n.mapId===t)||e.picks.some(n=>n.mapId===t))}function F(e){var n;const t=D.filter(a=>!M(e,a.id));return t.length!==1?null:((n=t[0])==null?void 0:n.id)??null}function Ye(e){const t=C(e);if(!t)return"The veto is complete. The slip below is the series order.";const n=d(k(e,t.actor)).name;if(t.kind==="ban")return`${n} bans a map.`;if(t.kind==="pick")return`${n} picks a map.`;if(t.kind==="side"){const s=e.picks[e.picks.length-1],i=s?$(s.mapId).name:"the picked map";return`${n} chooses Push or Hold on ${i}.`}const a=F(e),o=a?$(a).name:"the last map";return`${n} chooses Push or Hold on the decider, ${o}.`}function ne(e,t){for(const n of t)if(!M(e,n))return n;for(const n of D)if(!M(e,n.id))return n.id;return null}function V(e,t){const n=C(e);if(!n||n.kind!=="ban"&&n.kind!=="pick"||!re(t)||M(e,t))return e;const a=d(k(e,n.actor)).name,o=$(t).name;return n.kind==="ban"?{...e,bans:[...e.bans,{mapId:t,by:n.actor}],log:[...e.log,`${a} banned ${o}.`],cursor:e.cursor+1}:{...e,picks:[...e.picks,{mapId:t,by:n.actor,side:null,sideBy:null}],log:[...e.log,`${a} picked ${o}.`],cursor:e.cursor+1}}function $e(e,t){const n=C(e);if(!n||n.kind!=="side"&&n.kind!=="decider")return e;const a=d(k(e,n.actor)).name,o=z(t);if(n.kind==="side"){const i=e.picks.length-1,r=e.picks[i];if(!r||r.side!==null)return e;const u=e.picks.map((m,v)=>v===i?{...m,side:t,sideBy:n.actor}:m);return{...e,picks:u,log:[...e.log,`${a} put ${o} on ${$(r.mapId).name}.`],cursor:e.cursor+1}}const s=F(e);return s?{...e,decider:{mapId:s,side:t,sideBy:n.actor},log:[...e.log,`${a} sends ${$(s).name} to ${o} as the decider.`],cursor:e.cursor+1}:e}function Se(e){var o;const t=C(e);if(!t)return e;const n=d(k(e,t.actor));if(t.kind==="ban"){const s=ne(e,n.banBook);return s?V(e,s):e}if(t.kind==="pick"){const s=ne(e,n.pickBook);return s?V(e,s):e}const a=t.kind==="decider"?F(e):(o=e.picks[e.picks.length-1])==null?void 0:o.mapId;return a?$e(e,n.sideBook[a]):e}function Je(e){let t=e;for(let n=0;n<U.length&&C(t);n+=1){const a=Se(t);if(a===t)break;t=a}return t}function l(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}const Ze=[{title:"Quarterfinals",ids:["qf1","qf2","qf3","qf4"]},{title:"Semifinals",ids:["sf1","sf2"]},{title:"Final",ids:["final"]}];function oe(e){return e?d(e).name:"Waiting"}function et(e){const t=T[e.id],n=b(e),a=e.a!==null&&e.b!==null,o=e.maps.map((i,r)=>{const u=i?d(i).name:"Open";return`<li><span class="pip${i?" is-set":""}" aria-hidden="true"></span> Map ${r+1} · ${l(u)}</li>`}).join("");let s='<p class="meta">Waiting on the previous series.</p>';return a&&n.winner?s=`<p class="winner-line">Series winner · ${l(d(n.winner).name)}</p>
      <button type="button" data-action="undo" data-series="${e.id}" data-focus="undo-${e.id}">Undo last map</button>`:a&&e.a&&e.b&&(s=`<div class="series-actions">
      <button type="button" data-action="award" data-series="${e.id}" data-team="${e.a}" data-focus="award-${e.id}-${e.a}">Award next map to ${l(d(e.a).name)}</button>
      <button type="button" data-action="award" data-series="${e.id}" data-team="${e.b}" data-focus="award-${e.id}-${e.b}">Award next map to ${l(d(e.b).name)}</button>
      <button type="button" data-action="auto" data-series="${e.id}" data-focus="auto-${e.id}">Auto-resolve</button>
      <button type="button" data-action="undo" data-series="${e.id}" data-focus="undo-${e.id}" ${n.played===0?"disabled":""}>Undo last map</button>
    </div>`),`<article class="series" aria-labelledby="series-${e.id}">
    <h4 id="series-${e.id}">${l(t.label)}</h4>
    <p class="scoreline"><span>${l(oe(e.a))}</span><span>${n.a}</span></p>
    <p class="scoreline"><span>${l(oe(e.b))}</span><span>${n.b}</span></p>
    <ol class="pips">${o}</ol>
    ${s}
  </article>`}function tt(e){const t=Ze.map(o=>{const s=o.ids.map(i=>et(e[i])).join("");return`<section class="round" aria-labelledby="round-${o.title}">
      <h3 id="round-${o.title}">${l(o.title)}</h3>
      ${s}
    </section>`}).join(""),n=b(e.final);return`<div class="panel-head">
      <div>
        <h2>Invitational bracket</h2>
        <p>Single elimination, best of three. First org to two maps advances. Award the next map, undo it, or let the desk close a ready series from the published strength index.</p>
      </div>
      <button type="button" data-action="reset-bracket" data-focus="reset-bracket">Reset bracket</button>
    </div>
    ${n.winner?`<p class="champion">Champion on this desk · ${l(d(n.winner).name)}</p>`:""}
    <details class="rule">
      <summary>How auto-resolve picks a map</summary>
      <p>Each org has a strength index from 66 to 90. For a map, the desk hashes the series id, the map index, and both org ids with FNV-1a. The swing is hash modulo 11, minus 5, so it lands between -5 and 5. If bit 8 of the hash is clear, the swing is added to the first org. Otherwise it is added to the second. The higher total takes the map, and a tie goes to the first org. The same series always resolves the same way.</p>
    </details>
    <div class="bracket">${t}</div>`}const nt=[{id:"points",label:"Points"},{id:"diff",label:"Map diff"},{id:"name",label:"Name"}];function ot(e){const t=Ke(e),n=nt.map(o=>{const s=o.id===e?"true":"false";return`<button type="button" data-action="sort" data-sort="${o.id}" data-focus="sort-${o.id}" aria-pressed="${s}">${o.label}</button>`}).join(""),a=t.map((o,s)=>{const i=d(o.teamId),r=o.mapWins-o.mapLosses,u=r>0?`+${r}`:String(r),m=i.id==="cinderline"?'<span class="house-tag">House</span>':"",v=String(s+1).padStart(2,"0");return`<li class="standing${i.id==="cinderline"?" is-house":""}">
        <span class="rank">${v}</span>
        <div class="standing-id">
          <strong>${l(i.name)}</strong>
          ${m}
          <span class="meta">${l(i.place)}</span>
        </div>
        <div class="standing-stats">
          <span><b>${o.points}</b> pts</span>
          <span>Maps ${o.mapWins}–${o.mapLosses} (${u})</span>
          <span>Series ${o.seriesWins}–${o.seriesLosses}</span>
        </div>
      </li>`}).join("");return`<div class="panel-head">
      <div>
        <h2>Season ledger</h2>
        <p>The season book, before Night 1. Awarding maps on the bracket does not rewrite these points.</p>
      </div>
      <div class="segment" role="group" aria-label="Sort the season ledger">${n}</div>
    </div>
    <ol class="standings">${a}</ol>`}const at=""+new URL("pit-floor-CP30yv7G.webp",import.meta.url).href,st={vesper:'<svg viewBox="0 0 80 96" aria-hidden="true"><rect x="4" y="4" width="72" height="88" rx="8" fill="#211C18" stroke="#E8A45C" stroke-width="2"/><circle cx="40" cy="38" r="10" fill="none" stroke="#F7F1E8" stroke-width="2"/><path d="M24 72h32" stroke="#D4C4B0" stroke-width="2"/></svg>',kite:'<svg viewBox="0 0 80 96" aria-hidden="true"><rect x="4" y="4" width="72" height="88" rx="8" fill="#211C18" stroke="#9C8B78" stroke-width="2"/><path d="M40 18 L58 70 H22 Z" fill="none" stroke="#E8A45C" stroke-width="2"/><circle cx="40" cy="48" r="3" fill="#F7F1E8"/></svg>',marrow:'<svg viewBox="0 0 80 96" aria-hidden="true"><rect x="4" y="4" width="72" height="88" rx="8" fill="#211C18" stroke="#9C8B78" stroke-width="2"/><path d="M18 68c10-22 34-22 44 0" fill="none" stroke="#D5E6F5" stroke-width="2"/><path d="M28 40h24" stroke="#E8A45C" stroke-width="2"/></svg>',north:'<svg viewBox="0 0 80 96" aria-hidden="true"><rect x="4" y="4" width="72" height="88" rx="8" fill="#211C18" stroke="#9C8B78" stroke-width="2"/><rect x="22" y="24" width="36" height="22" fill="none" stroke="#D5E6F5" stroke-width="2"/><path d="M40 46v26" stroke="#E8A45C" stroke-width="2"/></svg>',sera:'<svg viewBox="0 0 80 96" aria-hidden="true"><rect x="4" y="4" width="72" height="88" rx="8" fill="#211C18" stroke="#9C8B78" stroke-width="2"/><path d="M22 28c12 8 24 8 36 0M22 68c12-8 24-8 36 0" fill="none" stroke="#E8A45C" stroke-width="2"/><circle cx="40" cy="48" r="6" fill="none" stroke="#F7F1E8" stroke-width="2"/></svg>'};function Ee(e){return st[e]}function it(e,t){return e[t]}function rt(e,t,n){return`${e.toFixed(t)}${n}`}function lt(e,t){return t<=0?0:Math.max(0,Math.min(100,Math.round(e/t*100)))}function _(e){const t=e.loadout.kit.map(n=>`<li>${l(n)}</li>`).join("");return`<div class="loadout">
    <h4>Loadout · kit ${l(e.kit)}</h4>
    <p><span>Primary</span> ${l(e.loadout.primary)}</p>
    <p><span>Sidearm</span> ${l(e.loadout.sidearm)}</p>
    <ul>${t}</ul>
  </div>`}function H(e,t,n){const a=Oe.map(o=>{const s=it(t,o.key),i=lt(s,o.max),r=rt(s,o.digits,o.suffix);return`<div class="meter-row">
      <div class="meter-label"><span>${l(o.label)}</span><span>${l(r)}</span></div>
      <div class="meter" aria-hidden="true"><span class="meter-fill meter-fill-${n}" style="width:${i}%"></span></div>
    </div>`}).join("");return`<div class="meter-set">
    <h4>${l(e.handle)}</h4>
    ${a}
  </div>`}function ct(e,t){const n=K.map((s,i)=>{const r=e.includes(s.id),u=O(s,t);return`<article class="player${i===0?" player-lead":""}">
      <div class="mark">${Ee(s.id)}</div>
      <div class="player-copy">
        <p class="handle">${l(s.handle)}</p>
        <h3>${l(s.name)}</h3>
        <p class="meta">${l(s.role)} · Kit ${l(s.kit)}</p>
        <p>${l(s.bio)}</p>
        <p class="meta">Rating ${u.rating.toFixed(2)} in this block · entry wins ${u.entry}%</p>
        <div class="row-actions">
          <button type="button" data-action="dossier" data-player="${s.id}">Open dossier</button>
          <button type="button" data-action="compare" data-player="${s.id}" data-focus="compare-${s.id}" aria-pressed="${r?"true":"false"}">${r?"Selected":"Compare"}</button>
        </div>
      </div>
    </article>`}).join(""),a=["scrim","lan"].map(s=>`<button type="button" data-action="slice" data-slice="${s}" data-focus="slice-${s}" aria-pressed="${t===s?"true":"false"}">${s==="scrim"?"Scrim block":"LAN block"}</button>`).join("");let o="<p>Select two players. The desk compares loadout and the block you choose. Kite leads entry wins. North leads clutch conversion.</p>";if(e.length===2){const s=e[0],i=e[1];if(s&&i){const r=P(s),u=P(i);o=`<div class="compare-grid">
        <div>${_(r)}${H(r,O(r,t),"ember")}</div>
        <div>${_(u)}${H(u,O(u,t),"ice")}</div>
      </div>`}}else if(e.length===1){const s=e[0],i=s?P(s).name:"That player";o=`<p>${l(i)} is on the desk. Select one more player to compare loadouts and telemetry.</p>`}return`<div class="panel-head">
      <div>
        <h2>House roster</h2>
        <p>Five handles, five kits, two blocks of numbers. Compare any two, then open a dossier. The LAN block is a second set, not a promotion of the scrim block.</p>
      </div>
      <div class="segment" role="group" aria-label="Telemetry block">${a}</div>
    </div>
    <figure class="pit-plate">
      <img src="${l(at)}" width="1280" height="720" alt="Empty pit floor with an amber beam, a coiled cable, an unlit chair, and a black monitor." decoding="async" loading="lazy" />
      <figcaption class="pit-caption">House pit, lamps down</figcaption>
    </figure>
    <div class="roster">${n}</div>
    <section class="compare" aria-labelledby="compare-title">
      <h3 id="compare-title">Loadout and telemetry</h3>
      ${o}
    </section>`}function dt(e){const t=H(e,e.scrim,"ember"),n=H(e,e.lan,"ice");return`<div class="dossier">
    <div class="dossier-id">
      <div class="mark">${Ee(e.id)}</div>
      <div>
        <p class="handle">${l(e.handle)}</p>
        <p class="meta">${l(e.role)} · Kit ${l(e.kit)}</p>
        <p>${l(e.bio)}</p>
      </div>
    </div>
    ${_(e)}
    <div class="compare-grid">
      <div><h3>Scrim block</h3>${t}</div>
      <div><h3>LAN block</h3>${n}</div>
    </div>
    <p class="note">These figures are fabricated Relayline averages for this demo. They are not a public rating from a live title.</p>
  </div>`}function ae(e,t){return ce.map(n=>{const a=n.id===e?" selected":"",o=n.id===t?" disabled":"";return`<option value="${n.id}"${a}${o}>${l(n.name)}</option>`}).join("")}function ut(e,t){const n=e.bans.find(a=>a.mapId===t);return n?d(k(e,n.by)).name:null}function pt(e,t){const n=e.picks.find(a=>a.mapId===t);return n?d(k(e,n.by)).name:null}function mt(e){var X;const t=C(e),n=(t==null?void 0:t.kind)==="side"||(t==null?void 0:t.kind)==="decider",a=(t==null?void 0:t.kind)==="ban"||(t==null?void 0:t.kind)==="pick",o=((X=e.decider)==null?void 0:X.mapId)??((t==null?void 0:t.kind)==="decider"?F(e):null),s=(t==null?void 0:t.kind)==="ban"?"Ban":"Pick",i=D.map(p=>{const g=ut(e,p.id),S=pt(e,p.id),E=o===p.id;let I="Open";g?I=`Banned by ${g}`:S?I=`Picked by ${S}`:E&&(I="Decider");const q=!a||M(e,p.id)||E;return`<button type="button" class="map-tile" data-action="veto-map" data-map="${p.id}" data-focus="veto-map-${p.id}" ${q?"disabled":""}>
      <span class="map-name">${l(p.name)}</span>
      <span class="meta">${l(p.note)}</span>
      <span class="map-status">${l(I)}</span>
      ${q?"":`<span class="map-verb">${s}</span>`}
    </button>`}).join(""),r=U.map((p,g)=>{const S=d(k(e,p.actor)).name,E=p.kind==="ban"?"ban":p.kind==="pick"?"pick":p.kind==="side"?"side":"decider side",I=g<e.cursor,q=g===e.cursor,qe=e.log[g],Ae=I?qe??`${S} completed ${E}`:`${S} · ${E}`;return`<li class="step${I?" is-done":q?" is-current":""}"><span>${g+1}</span> ${l(Ae)}</li>`}).join(""),u=n?`<div class="series-actions" role="group" aria-label="Side choice">
        <button type="button" data-action="veto-side" data-side="push" data-focus="veto-side-push">Push · executing side</button>
        <button type="button" data-action="veto-side" data-side="hold" data-focus="veto-side-hold">Hold · retaking side</button>
      </div>`:"",m=e.picks.map((p,g)=>{const S=p.side?z(p.side):"side open",E=d(k(e,p.by)).name;return`<li>Map ${g+1} · ${l($(p.mapId).name)} · picked by ${l(E)} · ${l(S)}</li>`}).join(""),v=e.decider?`<li>Decider · ${l($(e.decider.mapId).name)} · ${l(e.decider.side?z(e.decider.side):"side open")}</li>`:o?`<li>Decider · ${l($(o).name)} · side not chosen</li>`:"",B=t?d(k(e,t.actor)).name:"",y=t?`Play ${B}'s book`:"Veto complete",Me=t?"Run both books":"Books already run";return`<div class="panel-head">
      <div>
        <h2>Map veto desk</h2>
        <p>The seven-map pool, one action at a time. The first org bans first and chooses the decider side. Push executes. Hold retakes. This slip does not write the bracket.</p>
      </div>
      <button type="button" data-action="reset-veto" data-focus="reset-veto">Reset veto</button>
    </div>
    <div class="veto-picks">
      <label for="veto-team-a">First org</label>
      <select id="veto-team-a" data-action="veto-team" data-slot="a" data-focus="veto-team-a">${ae(e.teamA,e.teamB)}</select>
      <label for="veto-team-b">Second org</label>
      <select id="veto-team-b" data-action="veto-team" data-slot="b" data-focus="veto-team-b">${ae(e.teamB,e.teamA)}</select>
    </div>
    <p class="meta">${l(d(e.teamA).place)} against ${l(d(e.teamB).place)}.</p>
    <h3 class="prompt">${l(Ye(e))}</h3>
    ${u}
    <div class="row-actions">
      <button type="button" data-action="book-step" data-focus="book-step" ${t?"":"disabled"}>${l(y)}</button>
      <button type="button" data-action="book-run" data-focus="book-run" ${t?"":"disabled"}>${l(Me)}</button>
    </div>
    <div class="veto-layout">
      <ol class="steps">${r}</ol>
      <div class="map-grid">${i}</div>
    </div>
    <section class="slip" aria-labelledby="slip-title">
      <h3 id="slip-title">Series slip</h3>
      <ol>${m}${v}</ol>
    </section>`}function Ie(e){return e==="roster"||e==="bracket"||e==="veto"||e==="ledger"}function ft(e){switch(e.stage){case"roster":return ct(e.compare,e.slice);case"bracket":return tt(e.bracket);case"veto":return mt(e.veto);case"ledger":return ot(e.ledgerSort)}}const ht=""+new URL("stage-night-BJQXqHGf.webp",import.meta.url).href;function W(e){return e.map(t=>`<option value="${t.id}">${l(t.label)}</option>`).join("")}function bt(e){const t=e==="on"?"true":"false",n=e==="on"?"Pause motion":"Play motion",a=K.map(o=>`<button type="button" data-action="dossier" data-player="${o.id}">${l(o.handle)}</button>`).join("");return`<a class="skip" href="#stage">Skip to the circuit desk</a>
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
  <div class="disclosure"><p>Demo disclosure · Fabricated fixtures. Nothing on this page is billed.</p></div>
  <main id="main">
    <section class="hero" aria-labelledby="page-title">
      <div class="hero-stage">
        <div class="hero-copy">
          <p class="eyebrow">Relayline · night bill · eight orgs</p>
          <h1 id="page-title">Emberlane <em>Invitational</em></h1>
          <p class="dek">One pit, one weekend. Compare the house, award a map, walk the veto, and stamp a LAN pass that never leaves this browser.</p>
          <ul class="bill-facts">
            <li>Eight orgs</li>
            <li>Best of three</li>
            <li>Seven-map pool</li>
            <li>Season 04</li>
          </ul>
          <div class="featured" aria-live="off">
            <p class="eyebrow" id="featured-kicker">Quarterfinal 1</p>
            <p class="featured-line" id="featured-line">Cinderline against Ash Spire</p>
            <p id="featured-detail">Maps 0–0. Award the next map on the bracket.</p>
            <div class="row-actions">
              <button type="button" class="btn-primary" data-action="stage" data-stage="bracket">Open the bracket</button>
              <button type="button" data-action="stage" data-stage="veto">Run a veto</button>
            </div>
          </div>
        </div>
        <figure class="hero-figure">
          <img class="hero-photo" src="${l(ht)}" width="1280" height="720" alt="Empty night arena with one amber beam over three dark desks and a charcoal seating bowl." decoding="async" fetchpriority="high" />
          <figcaption class="hero-caption">Pit lights before Night 1</figcaption>
        </figure>
      </div>
      <div class="wrap hero-follow">
        <div class="quick" role="group" aria-label="Open a house dossier">${a}</div>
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
      <p class="page-kicker" id="stage-kicker">Page · Roster. Eight handles, before the pit goes dark.</p>
      <div id="stage" role="tabpanel" aria-labelledby="tab-roster" tabindex="-1"></div>
      <footer class="site-footer">
        <p>Cinderline Circuit is a DemoFoundry demo brand. Relayline is not a released game. Emberlane Invitational does not sell tickets, seats, or broadcast rights.</p>
      </footer>
    </div>
  
<div class="demo-disclosure-note"><div class="wrap">
      <p>Fabricated demo. Cinderline Circuit, Emberlane, and Relayline are invented. The LAN pass is a checksum. No booth is reserved and no payment is taken.</p></div>
</main>
  <dialog id="pass-dialog" class="sheet" aria-labelledby="pass-title" closedby="closerequest">
    <div class="sheet-head">
      <h2 id="pass-title">Simulated LAN pass</h2>
      <button type="button" class="sheet-close" data-action="close-dialog" data-dialog="pass-dialog">Close</button>
    </div>
    <div class="sheet-body">
      <form id="pass-form" novalidate>
        <p class="note" id="pass-disclaimer">Fabricated demo. This pass is a deterministic sample code for Cinderline Circuit. It does not book a booth, admit a player, or charge a payment. The form stays in this browser.</p>
        <div class="field">
          <label for="pass-org">Organization</label>
          <input id="pass-org" name="organization" type="text" required maxlength="64" autocomplete="organization" placeholder="House name" />
        </div>
        <div class="field">
          <label for="pass-contact">Contact name</label>
          <input id="pass-contact" name="contact" type="text" required maxlength="64" autocomplete="name" placeholder="Who holds the desk" />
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
          <p class="note">The same fields always reproduce this code. Issue it again after you edit. Nothing was charged. Stripe, Lemon Squeezy, Alipay, WeChat Pay, and Paddle are not connected.</p>
          <details>
            <summary>How this code is derived</summary>
            <p>Text fields are trimmed, lowercased, and collapsed to single spaces. They are joined with vertical bars in this order: organization, contact, email, window, booth, format, note. FNV-1a 32-bit (offset 2166136261, prime 16777619) becomes eight uppercase hex digits, grouped as EL-S4.</p>
            <p id="pass-canonical" class="canonical"></p>
          </details>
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
  </dialog>`}const gt=["pass-org","pass-contact","pass-email","pass-window","pass-booth","pass-format","pass-note"],c={stage:"roster",compare:[],slice:"lan",bracket:ge(),veto:G("cinderline","glasswake"),ledgerSort:"points"};let se=0;function Le(e){const t=document.querySelector(e);if(!(t instanceof HTMLElement))throw new Error(`Missing ${e}`);return t}function R(e){const t=document.getElementById(e);if(!(t instanceof HTMLDialogElement))throw new Error(`Missing dialog ${e}`);return t}function kt(e){return e==="scrim"||e==="lan"}function vt(e){return e==="push"||e==="hold"}function xe(){return document.documentElement.dataset.motion==="off"?"off":"on"}function Te(e,t){const n=document.documentElement;n.dataset.motion=e,n.dataset.motionSource=t;const a=document.querySelector("#motion-toggle");if(a instanceof HTMLButtonElement&&(a.setAttribute("aria-pressed",e==="on"?"true":"false"),a.textContent=e==="on"?"Pause motion":"Play motion"),t==="user")try{localStorage.setItem("cinderline-circuit-motion",e)}catch{}}function h(e){const t=document.querySelector("#live-status");t instanceof HTMLElement&&(window.clearTimeout(se),t.textContent="",se=window.setTimeout(()=>{t.textContent=e},30))}const yt={roster:"Page · Roster. Eight handles, before the pit goes dark.",bracket:"Page · Bracket. The card you can award.",veto:"Page · Veto. The map pool, one ban at a time.",ledger:"Page · Ledger. The season book, unchanged by tonight."},wt=["qf1","qf2","qf3","qf4"];function $t(e){const t=document.querySelectorAll('[role="tab"]');for(const o of t){const s=o.dataset.stage===e;o.setAttribute("aria-selected",s?"true":"false"),o.tabIndex=s?0:-1}Le("#stage").setAttribute("aria-labelledby",`tab-${e}`);const a=document.querySelector("#stage-kicker");a&&(a.textContent=yt[e])}function St(){const e=document.querySelector("#card-rail");e instanceof HTMLElement&&(e.innerHTML=wt.map(t=>{const n=c.bracket[t],a=b(n),o=n.a?d(n.a).name:"Waiting",s=n.b?d(n.b).name:"Waiting",i=a.winner?`Closed ${a.a}–${a.b}`:`Maps ${a.a}–${a.b}`;return`<button type="button" data-action="stage" data-stage="bracket" data-scroll="stage">
      <span class="card-kicker">${l(T[t].label)}</span>
      <span class="card-names">${l(o)} · ${l(s)}</span>
      <span class="card-status">${l(i)}</span>
    </button>`}).join(""))}function Ce(){const e=document.querySelector("#featured-kicker"),t=document.querySelector("#featured-line"),n=document.querySelector("#featured-detail");if(!(e instanceof HTMLElement)||!(t instanceof HTMLElement)||!(n instanceof HTMLElement))return;const a=b(c.bracket.final).winner;if(a){e.textContent="Champion",t.textContent=d(a).name,n.textContent="The final is closed on this desk. Reset the bracket to run the weekend again.";return}for(const o of be){const s=c.bracket[o],i=b(s);if(s.a&&s.b&&!i.winner){e.textContent=T[o].label,t.textContent=`${d(s.a).name} against ${d(s.b).name}`,n.textContent=`Maps ${i.a}–${i.b}. Award the next map on the bracket.`;return}}e.textContent="Between rounds",t.textContent="Waiting on a series",n.textContent="Finish the open series to fill the next round."}function f(e){const t=Le("#stage"),n=document.activeElement,a=e??(n instanceof HTMLElement&&t.contains(n)?n.dataset.focus:void 0);if(t.innerHTML=ft(c),$t(c.stage),Ce(),St(),!a)return;const o=t.querySelector(`[data-focus="${CSS.escape(a)}"]`);o&&!o.hasAttribute("disabled")&&o.focus()}function j(){const e=document.querySelector("#stage"),t=e==null?void 0:e.querySelector('button[data-action="veto-side"]:not([disabled]), button[data-action="veto-map"]:not([disabled]), button[data-focus="book-step"]:not([disabled])');t==null||t.focus()}function Et(e){if(c.compare.includes(e)){c.compare=c.compare.filter(n=>n!==e);return}const t=[...c.compare,e];c.compare=t.length>2?t.slice(t.length-2):t}function It(e){const t=P(e),n=document.querySelector("#dossier-title"),a=document.querySelector("#dossier-body");n&&(n.textContent=t.name),a&&(a.innerHTML=dt(t));const o=R("dossier-dialog");if(!we(o)){h("The dossier could not open.");return}n instanceof HTMLElement&&n.focus()}function Be(e){const t=document.querySelector("#pass-error");if(!(t instanceof HTMLElement))return;for(const o of gt){const s=document.getElementById(o);if(s instanceof HTMLInputElement||s instanceof HTMLSelectElement||s instanceof HTMLTextAreaElement){const i=e.some(r=>r.id===o);s.setAttribute("aria-invalid",i?"true":"false")}}if(e.length===0){t.hidden=!0,t.textContent="";return}t.hidden=!1,t.textContent=e.map(o=>o.message).join(" ");const n=e[0];if(!n)return;const a=document.getElementById(n.id);a instanceof HTMLElement&&a.focus()}function Lt(e){const t=new FormData(e),n=a=>{const o=t.get(a);return typeof o=="string"?o:""};return{organization:n("organization"),contact:n("contact"),email:n("email"),windowId:n("windowId"),boothId:n("boothId"),formatId:n("formatId"),note:n("note")}}function xt(e,t){Be([]);const n=document.querySelector("#pass-result"),a=document.querySelector("#pass-code-field"),o=document.querySelector("#pass-canonical"),s=document.querySelector("#pass-copy");n instanceof HTMLElement&&(n.hidden=!1),a instanceof HTMLInputElement&&(a.value=e,a.focus()),o&&(o.textContent=t),s instanceof HTMLButtonElement&&(s.textContent="Copy code"),h(`Demo pass ${e} issued in this browser. No payment was taken.`)}async function Tt(){const e=document.querySelector("#pass-code-field"),t=document.querySelector("#pass-copy");if(!(!(e instanceof HTMLInputElement)||!(t instanceof HTMLButtonElement))&&e.value){e.focus(),e.select();try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(e.value),t.textContent="Copied";return}}catch{}t.textContent="Code selected — copy it manually"}}function Ct(e){var o,s;const t=e.target;if(!(t instanceof Element))return;const n=t.closest("[data-action]");if(!(n instanceof HTMLButtonElement)||n.disabled)return;const a=n.dataset.action;if(a==="motion"){Te(xe()==="on"?"off":"on","user");return}if(a==="open-pass"){const i=R("pass-dialog");if(!we(i)){h("The pass desk could not open.");return}(o=document.getElementById("pass-org"))==null||o.focus();return}if(a==="close-dialog"){const i=n.dataset.dialog?document.getElementById(n.dataset.dialog):null;i instanceof HTMLDialogElement&&i.close();return}if(a==="copy-pass"){Tt();return}if(a==="stage"&&Ie(n.dataset.stage)){const i=n.dataset.scroll;if(c.stage=n.dataset.stage,f(),i==="stage"){const r=document.documentElement.dataset.motion==="off";(s=document.getElementById("stage"))==null||s.scrollIntoView({behavior:r?"auto":"smooth",block:"start"})}return}if(a==="dossier"&&Y(n.dataset.player)){It(n.dataset.player);return}if(a==="compare"&&Y(n.dataset.player)){Et(n.dataset.player),f();return}if(a==="slice"&&kt(n.dataset.slice)){c.slice=n.dataset.slice,f();return}if(a==="sort"&&Qe(n.dataset.sort)){c.ledgerSort=n.dataset.sort,f();return}if(a==="reset-bracket"){c.bracket=ge(),h("The bracket is back to the opening draw."),f();return}if(a==="award"&&N(n.dataset.series)&&de(n.dataset.team)){const i=n.dataset.series,r=n.dataset.team,u=c.bracket,m=ye(u,i,r);if(m===u)return;c.bracket=m;const B=b(m[i]).winner?`undo-${i}`:`award-${i}-${r}`;f(B);const y=_e(u,m,i);y&&h(y);return}if(a==="undo"&&N(n.dataset.series)){const i=n.dataset.series,r=ze(c.bracket,i);if(r===c.bracket)return;c.bracket=r,h(`Removed the last map from ${T[i].label}.`),f();return}if(a==="auto"&&N(n.dataset.series)){const i=n.dataset.series,r=Ve(c.bracket,i);if(r===c.bracket){h("That series is not ready to resolve.");return}c.bracket=r;const u=b(r[i]),m=u.winner?d(u.winner).name:"The series";h(`${T[i].label} auto-resolved. ${m} closes it ${u.a}–${u.b}.`),f(u.winner?`undo-${i}`:void 0);return}if(a==="reset-veto"){c.veto=G(c.veto.teamA,c.veto.teamB),h("The veto is reset. The first org bans first."),f();return}if(a==="veto-map"){const i=n.dataset.map;if(!re(i))return;const r=V(c.veto,i);if(r===c.veto)return;c.veto=r;const u=r.log[r.log.length-1];f(),j(),u&&h(u);return}if(a==="veto-side"&&vt(n.dataset.side)){const i=$e(c.veto,n.dataset.side);if(i===c.veto)return;c.veto=i;const r=i.log[i.log.length-1];f(),j(),r&&h(r);return}if(a==="book-step"){const i=Se(c.veto);if(i===c.veto)return;c.veto=i;const r=i.log[i.log.length-1];f(),j(),r&&h(r);return}if(a==="book-run"){const i=Je(c.veto);if(i===c.veto)return;c.veto=i;const r=i.log[i.log.length-1];f(),r&&h(r)}}function Bt(e){const t=e.target;if(!(t instanceof HTMLSelectElement)||t.dataset.action!=="veto-team")return;const n=t.dataset.slot;if(n!=="a"&&n!=="b"||!de(t.value))return;const a=n==="a"?c.veto.teamB:c.veto.teamA;if(t.value===a){h("Choose two different orgs."),f(t.dataset.focus);return}const o=n==="a"?t.value:c.veto.teamA,s=n==="b"?t.value:c.veto.teamB;c.veto=G(o,s),h(`Veto reset for ${d(o).name} against ${d(s).name}.`),f(t.dataset.focus)}function Mt(e){const t=e.target;if(!(t instanceof HTMLFormElement)||t.id!=="pass-form")return;e.preventDefault();const n=Xe(Lt(t));if(!n.ok){Be(n.errors);return}xt(n.result.code,n.result.canonical)}function qt(){const e=document.querySelector('[role="tablist"]');e instanceof HTMLElement&&e.addEventListener("keydown",t=>{const n=[...e.querySelectorAll('[role="tab"]')],a=n.findIndex(i=>i===document.activeElement);if(a<0)return;let o=a;if(t.key==="ArrowRight"||t.key==="ArrowDown")o=(a+1)%n.length;else if(t.key==="ArrowLeft"||t.key==="ArrowUp")o=(a-1+n.length)%n.length;else if(t.key==="Home")o=0;else if(t.key==="End")o=n.length-1;else return;t.preventDefault();const s=n[o];!s||!Ie(s.dataset.stage)||(c.stage=s.dataset.stage,f(),s.focus())})}function At(){const e=window.matchMedia("(prefers-reduced-motion: reduce)"),t=()=>{document.documentElement.dataset.motionSource!=="user"&&Te(e.matches?"off":"on","system")};typeof e.addEventListener=="function"&&e.addEventListener("change",t)}function Pt(){const e=document.querySelector("#app");if(!(e instanceof HTMLElement))throw new Error("Missing #app");e.innerHTML=bt(xe()),te(R("pass-dialog")),te(R("dossier-dialog")),document.addEventListener("click",Ct),document.addEventListener("change",Bt),document.addEventListener("submit",Mt),qt(),At(),f(),Ce()}Pt();
