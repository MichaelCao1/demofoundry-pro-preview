(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function a(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(o){if(o.ep)return;o.ep=!0;const i=a(o);fetch(o.href,i)}})();const ee="Marrowline Formal is a fabricated demo brand. Graywick, the protocols, the findings, and the engagement code are synthetic. This desk does not connect a wallet, does not open an engagement, and does not take payment.",D=[{id:"graywick-l2",label:"Graywick L2",note:"Fictional rollup. Chain id 7701 in this fixture only."},{id:"lampwell",label:"Lampwell",note:"Fictional app-chain. Chain id 7704 in this fixture only."},{id:"keel-mainnet",label:"Keel Mainnet",note:"Fictional base chain. Chain id 7707 in this fixture only."},{id:"hatch-test",label:"Hatch Test",note:"Fictional test net. Chain id 7711 in this fixture only."}],R=[{id:"critical",label:"Critical"},{id:"high",label:"High"},{id:"medium",label:"Medium"},{id:"low",label:"Low"},{id:"info",label:"Info"}],V=[{id:"open",label:"Open"},{id:"mitigated",label:"Mitigated"},{id:"disputed",label:"Disputed"},{id:"formalized",label:"Formalized"}],H=[{id:"gw-14",label:"GW-14",span:"2–6 Dec 2026",seats:"Two night seats"},{id:"gw-15",label:"GW-15",span:"9–13 Dec 2026",seats:"One night seat"},{id:"gw-16",label:"GW-16",span:"6–10 Jan 2027",seats:"Two night seats"},{id:"gw-17",label:"GW-17",span:"20–24 Jan 2027",seats:"Waitlist only"}],b={functions:16,roles:2,calls:4,valueBand:"treasury",proofMode:"bounded",invariants:{conservation:!0,access:!0,liveness:!0,oracle:!0}},M=[{id:"keelswap",name:"KeelSwap",chainId:"graywick-l2",summary:"Constant-product pool. The fixture charges a fee in the output token and keeps two reserve vaults.",preset:{functions:18,roles:2,calls:4,valueBand:"treasury",proofMode:"bounded",invariants:{conservation:!0,access:!0,liveness:!0,oracle:!1}}},{id:"lampwell",name:"Lampwell Vault",chainId:"lampwell",summary:"Share-price vault. Depositors mint shares against one accounting asset in the fixture.",preset:{functions:12,roles:3,calls:2,valueBand:"treasury",proofMode:"inductive",invariants:{conservation:!0,access:!0,liveness:!0,oracle:!1}}},{id:"brinerouter",name:"BrineRouter",chainId:"keel-mainnet",summary:"Route aggregator. It calls pools the fixture treats as untrusted.",preset:{functions:27,roles:1,calls:16,valueBand:"pocket",proofMode:"spot",invariants:{conservation:!0,access:!1,liveness:!1,oracle:!0}}},{id:"hatchoracle",name:"HatchOracle",chainId:"hatch-test",summary:"Three-reporter median. The fixture ignores a fourth reporter on purpose.",preset:{functions:9,roles:2,calls:3,valueBand:"governance",proofMode:"bounded",invariants:{conservation:!1,access:!0,liveness:!0,oracle:!0}}},{id:"drydock",name:"Drydock Governor",chainId:"graywick-l2",summary:"Timelocked governor. Proposals wait a delay the fixture names in blocks.",preset:{functions:14,roles:4,calls:2,valueBand:"governance",proofMode:"inductive",invariants:{conservation:!1,access:!0,liveness:!0,oracle:!1}}},{id:"wickbridge",name:"Wickbridge",chainId:"keel-mainnet",summary:"Lock-and-mint bridge between the Keel fixture and the Lampwell fixture.",preset:{functions:22,roles:3,calls:8,valueBand:"bridge",proofMode:"bounded",invariants:{conservation:!0,access:!0,liveness:!0,oracle:!1}}}],y=[{id:"ML-F-104",protocolId:"keelswap",chainId:"graywick-l2",severity:"critical",status:"open",invariant:"conservation",title:"Odd reserves round the skim toward the caller",summary:"When both reserves are odd, the fixture skim keeps a wei-sized remainder with the caller instead of the fee vault.",mitigation:"Name the fee vault as the only remainder sink and add that equality to the conservation pack.",surface:"swapExact"},{id:"ML-F-088",protocolId:"keelswap",chainId:"graywick-l2",severity:"high",status:"mitigated",invariant:"access",title:"Fee recipient could be replaced with no delay",summary:"The fee-setter role could point the recipient at any address in one call. The fixture now waits eight blocks.",mitigation:"Keep the delay, and keep the setter distinct from the pause guardian.",surface:"setFeeRecipient"},{id:"ML-F-091",protocolId:"keelswap",chainId:"graywick-l2",severity:"medium",status:"formalized",invariant:"liveness",title:"A pause does not freeze the view quote",summary:"The quote view still answers while swaps are paused. The desk recorded that as intended, then as an invariant.",mitigation:"State the exception in the liveness note so a later reader does not file it again.",surface:"quote"},{id:"ML-F-112",protocolId:"lampwell",chainId:"lampwell",severity:"high",status:"open",invariant:"conservation",title:"A donation lifts the share price before the next deposit",summary:"A direct transfer into the vault raises the share price. The next depositor mints fewer shares than the assets they sent.",mitigation:"Account donations in a separate balance, or mint shares against a virtual offset the fixture already names.",surface:"deposit"},{id:"ML-F-077",protocolId:"lampwell",chainId:"lampwell",severity:"low",status:"disputed",invariant:"liveness",title:"Harvest can be ordered around a depositor",summary:"The desk agrees the call order exists. It disputes the severity because the fixture harvest pays the vault, not the caller.",mitigation:"Leave the note open until the share-price invariant is inductive, then close or downgrade it in writing.",surface:"harvest"},{id:"ML-F-120",protocolId:"brinerouter",chainId:"keel-mainnet",severity:"critical",status:"open",invariant:"oracle",title:"A pool callback runs before the slippage check",summary:"The router asks an untrusted pool to move tokens before it compares the output with the caller’s minimum.",mitigation:"Check the minimum against the caller’s balance change before any external call returns into the router.",surface:"route"},{id:"ML-F-101",protocolId:"brinerouter",chainId:"keel-mainnet",severity:"high",status:"open",invariant:"conservation",title:"Positive slippage stays in the router",summary:"Output above the quoted amount remains on the router. The fixture has no named sweep sink.",mitigation:"Sweep the surplus to the caller or to a named fee sink in the same transaction as the route.",surface:"route"},{id:"ML-F-066",protocolId:"brinerouter",chainId:"keel-mainnet",severity:"info",status:"mitigated",invariant:"access",title:"The fixture admin is a single key",summary:"The spot reading recorded one administrator key. A later note moved that key behind the Drydock delay for this fixture only.",mitigation:"Keep the admin path inside the governor preset when the scope desk loads BrineRouter.",surface:"setAdmin"},{id:"ML-F-130",protocolId:"hatchoracle",chainId:"hatch-test",severity:"high",status:"formalized",invariant:"oracle",title:"A fourth reporter is ignored",summary:"The median uses reporters one through three. Reporter four can post, and the fixture discards that post. The ignore is now an invariant.",mitigation:"Write the reporter set into the oracle bound so a new feed cannot silently join the median.",surface:"pushReport"},{id:"ML-F-118",protocolId:"hatchoracle",chainId:"hatch-test",severity:"medium",status:"open",invariant:"liveness",title:"Staleness follows the block timestamp only",summary:"The freshness check uses the fixture timestamp. A stalled sequencer on Graywick L2 is outside the model.",mitigation:"Add a sequencer-uptime assumption to the liveness pack, or refuse quotes when the assumption is false.",surface:"latest"},{id:"ML-F-054",protocolId:"drydock",chainId:"graywick-l2",severity:"critical",status:"disputed",invariant:"access",title:"A canceled proposal id looked reusable",summary:"The first reading thought a canceled id could be proposed again. The fixture burns the id in a modifier that reading missed.",mitigation:"Keep the dispute on the board until the inductive pass cites the modifier by name.",surface:"cancel"},{id:"ML-F-061",protocolId:"drydock",chainId:"graywick-l2",severity:"medium",status:"mitigated",invariant:"liveness",title:"The delay could be set to zero by the proposer",summary:"The same role that proposed could also set the delay to zero. The fixture now requires a second role and a full delay before a delay change.",mitigation:"Leave the two-role split in the access pack for every governor preset.",surface:"setDelay"},{id:"ML-F-141",protocolId:"wickbridge",chainId:"keel-mainnet",severity:"critical",status:"open",invariant:"conservation",title:"A destination mint does not bind the source chain",summary:"The fixture message can be replayed from the Keel deployment into the Lampwell deployment because the source chain is not in the message body.",mitigation:"Bind the source chain id into the message the destination checks before it mints.",surface:"mintFromMessage"},{id:"ML-F-136",protocolId:"wickbridge",chainId:"keel-mainnet",severity:"high",status:"open",invariant:"access",title:"Pause guardian and relayer are the same key",summary:"In this fixture the key that can pause the bridge is the key that submits messages.",mitigation:"Split the roles, and require the guardian to sit behind the Drydock delay.",surface:"relay"},{id:"ML-F-099",protocolId:"wickbridge",chainId:"lampwell",severity:"low",status:"formalized",invariant:"liveness",title:"The outbound queue drains in nonce order",summary:"For a bound of 32 messages, the Lampwell side of the fixture drains nonces without a gap or a reorder.",mitigation:"Keep the bound in the liveness pack. A longer queue is a different claim.",surface:"drain"}];function ge(e){return D.find(t=>t.id===e)}function P(e){return M.find(t=>t.id===e)}function be(e){return y.find(t=>t.id===e)}function I(e){var t;return((t=ge(e))==null?void 0:t.label)??e}function Y(e){var t;return((t=P(e))==null?void 0:t.name)??e}function O(e){var t;return((t=R.find(a=>a.id===e))==null?void 0:t.label)??e}function z(e){var t;return((t=V.find(a=>a.id===e))==null?void 0:t.label)??e}function ye(e){return H.find(t=>t.id===e)}function re(e,t){let a=!1;const n=d=>{const p=e.getBoundingClientRect();return d.clientX<p.left||d.clientX>p.right||d.clientY<p.top||d.clientY>p.bottom};let o=!1,i=!1;const r=d=>{const p=e;if(!(p instanceof HTMLElement))return!1;const m=d.target;if(m instanceof Node&&p.contains(m)&&m!==p)return!1;const h=p.getBoundingClientRect(),S=d.clientX<h.left||d.clientX>h.right||d.clientY<h.top||d.clientY>h.bottom;return m===p?S:S||m===e||m instanceof Node&&e.contains(m)&&!p.contains(m)},c=()=>{window.setTimeout(()=>{e.isConnected&&e.open&&e.close()},0)},u=d=>{a=n(d),o=!0,i=r(d)},l=d=>{a&&n(d)&&c()},g=d=>{if(d.detail===0){o=!1,i=!1;return}const p=r(d),m=o,h=o&&!i;o=!1,i=!1,!h&&(!p||m||c())};return(!e.hasAttribute("closedby")||e.getAttribute("closedby")==="any")&&(e.setAttribute("closedby","closerequest"),"closedBy"in e&&(e.closedBy="closerequest")),e.addEventListener("pointerdown",u),e.addEventListener("pointerup",l),e.addEventListener("click",g),()=>{e.removeEventListener("pointerdown",u),e.removeEventListener("pointerup",l),e.removeEventListener("click",g)}}const we=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;function B(e){return e.trim().replace(/\s+/g," ")}function ke(e){const t=[B(e.protocol),e.chainId.trim(),e.windowId.trim(),B(e.contact),e.email.trim()].map(o=>o.toLowerCase()).join("|");let a=2166136261;for(let o=0;o<t.length;o+=1)a^=t.charCodeAt(o),a=Math.imul(a,16777619);const n=(a>>>0).toString(16).toUpperCase().padStart(8,"0");return`ML-${n.slice(0,4)}-${n.slice(4)}`}function ce(e,t,a){const n={},o=B(e.protocol),i=B(e.contact),r=e.email.trim();return(o.length<2||o.length>80)&&(n.protocol="Enter a protocol name between 2 and 80 characters."),t.includes(e.chainId)||(n.chainId="Choose one of the fabricated chains."),a.includes(e.windowId)||(n.windowId="Choose one of the fabricated night windows."),(i.length<2||i.length>80)&&(n.contact="Enter a contact name between 2 and 80 characters."),(!we.test(r)||r.length>120)&&(n.email="Enter an email address with a name, a domain, and a dot."),e.acknowledge||(n.acknowledge="Confirm that this request is a fabricated demo and books nothing."),n}function de(e){return Object.values(e).filter(t=>typeof t=="string")}function f(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}const te={critical:0,high:1,medium:2,low:3,info:4};function Ie(e,t,a){const n=t.search.trim().toLowerCase(),o=new Set(t.severities);return e.filter(i=>t.protocolId!=="all"&&i.protocolId!==t.protocolId||t.chainId!=="all"&&i.chainId!==t.chainId||t.status!=="all"&&i.status!==t.status||!o.has(i.severity)?!1:n.length===0?!0:`${i.id} ${i.title} ${i.summary} ${i.invariant} ${i.surface} ${a(i)}`.toLowerCase().includes(n)).slice().sort((i,r)=>{const c=te[i.severity]-te[r.severity];return c!==0?c:i.id.localeCompare(r.id)})}const xe=241.6,X=185e3,q=[{id:"pocket",label:"Pocket balance",weight:8},{id:"treasury",label:"Protocol treasury",weight:16},{id:"bridge",label:"Bridge float",weight:28},{id:"governance",label:"Governance kernel",weight:22}],E=[{id:"spot",label:"Spot reading",factorHundredths:45,factorLabel:"0.45",dayBias:0},{id:"bounded",label:"Bounded model check",factorHundredths:72,factorLabel:"0.72",dayBias:2},{id:"inductive",label:"Inductive invariant",factorHundredths:93,factorLabel:"0.93",dayBias:4}],C=[{id:"conservation",label:"Conservation",detail:"Value that enters a fixture leaves only through a named sink."},{id:"access",label:"Access control",detail:"Privileged calls are gated by the role the fixture names, with a delay where the desk asked for one."},{id:"liveness",label:"Liveness and pause",detail:"A pause stops state change, and a queue still drains in the order the fixture claims."},{id:"oracle",label:"Oracle bounds",detail:"A price or message is fresh, inside a deviation band, and bound to the chain that produced it."}];function G(e,t,a){return Number.isFinite(e)?Math.min(a,Math.max(t,Math.round(e))):t}function $e(e){const t=q.find(n=>n.id===e);if(t)return t;const a=q.find(n=>n.id==="treasury");if(!a)throw new Error("Treasury band is missing from the desk table.");return a}function Ce(e){const t=E.find(n=>n.id===e);if(t)return t;const a=E.find(n=>n.id==="bounded");if(!a)throw new Error("Bounded proof mode is missing from the desk table.");return a}function me(e){const t=G(e.functions,4,64),a=G(e.roles,0,8),n=G(e.calls,0,24),o=$e(e.valueBand),i=Ce(e.proofMode),r=C.filter(h=>e.invariants[h.id]).length,c=t*115+a*700+n*350+o.weight*100,u=Math.round(c*5/1208),l=r*25,g=400-r*i.factorHundredths,d=Math.round(u*g/400),p=r===0?2:0,m=Math.max(3,Math.round((u+(i.dayBias+p)*9)/9));return{functions:t,roles:a,calls:n,band:o,proof:i,selected:r,rawHundredths:c,attack:u,coverageHundredths:l,residual:d,days:m,illustrativeCents:m*X}}function ae(e){return(e/100).toFixed(2)}function N(e){return new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(e/100)}function Ee(e){return e.selected===0?"No invariant is checked. The index is unread surface, and the desk would not call this a proof.":e.residual>=55?"Most of the index is still open. A spot reading will not carry a bridge float or a governor.":e.residual>=30?"The checked pack holds part of the index. Anything unchecked stays on the open board.":"The checked pack holds most of the index. Residual is what the desk would still list as open."}function Le(e){return`${e.functions} × 1.15 + ${e.roles} × 7 + ${e.calls} × 3.5 + ${e.band.label.toLowerCase()} ${e.band.weight} = ${ae(e.rawHundredths)}. Index = round(${ae(e.rawHundredths)} / ${xe.toFixed(2)} × 100) = ${e.attack}. Residual = round(${e.attack} × (1 − ${e.selected}/4 × ${e.proof.factorLabel})) = ${e.residual}.`}const J=document.querySelector("#app");if(!J)throw new Error("Marrowline Formal mount node #app is missing.");const Se=y.filter(e=>e.severity==="critical"&&e.status==="open").length,Te=y.filter(e=>e.status==="formalized").length;J.innerHTML=Fe();const w=J,A=s("#ml-ledger-list"),ne=s("#ml-ledger-count"),oe=s("#ml-scope-plate"),Me=s("#ml-scope-live"),ue=s("#ml-slot-errors"),K=s("#ml-finding-dialog"),U=s("#ml-slot-dialog"),Ne=s("#ml-finding-kicker"),Ae=s("#ml-finding-title"),se=s("#ml-finding-body"),he=s("#ml-slot-code"),ie=s("#ml-slot-body"),F=s("#ml-slot-copy-status"),_=s("#ml-still"),pe=window.matchMedia("(prefers-reduced-motion: reduce)");let x=pe.matches,le=0;re(K);re(U);Z();k();$(!0);L();De();w.addEventListener("change",e=>{const t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLSelectElement){if(t.closest("#ml-slot-form")&&L(),t.name==="protocol"&&t instanceof HTMLInputElement){const a=P(t.value);a&&je(a.preset),k(),$(!0);return}if(t.name==="severity"||t.id==="ml-chain"||t.id==="ml-status"||t.id==="ml-search"){k();return}_e(t)&&$(!0)}});w.addEventListener("input",e=>{const t=e.target;if(t instanceof HTMLInputElement){if(t.closest("#ml-slot-form")){L();return}if(t.id==="ml-search"){k();return}t.type==="range"&&$(!1)}});s("#ml-reset-ledger").addEventListener("click",()=>{const e=s('input[name="protocol"][value="all"]');e.checked=!0,s("#ml-chain").value="all",s("#ml-status").value="all",s("#ml-search").value="";for(const t of w.querySelectorAll('input[name="severity"]'))t.checked=!0;k()});s("#ml-scope-form").addEventListener("submit",e=>{e.preventDefault(),$(!0);const t=s(".ml-scope-result");t.dataset.fresh="true",window.clearTimeout(le),le=window.setTimeout(()=>{delete t.dataset.fresh},900)});s("#ml-use-board").addEventListener("click",()=>{const e=Q(),t=P(e),a=s("#ml-slot-hint");if(!t){a.textContent="Select a single protocol on the board first. The entire board is not a request.";return}s("#ml-protocol-name").value=t.name,s("#ml-slot-chain").value=t.chainId,a.textContent=`${t.name} and ${I(t.chainId)} are in the request. Nothing has been sent.`,L()});s("#ml-fill-sample").addEventListener("click",()=>{s("#ml-protocol-name").value="KeelSwap",s("#ml-slot-chain").value="graywick-l2",s("#ml-slot-window").value="gw-14",s("#ml-contact").value="Ivo Marrow",s("#ml-email").value="night.desk@marrowline.invalid",s("#ml-slot-hint").textContent="Filled a fictional requester. The address uses the reserved .invalid domain. Check the confirmation, then ask for a demo code.",L()});s("#ml-slot-form").addEventListener("submit",e=>{e.preventDefault(),He()});s("#ml-copy-code").addEventListener("click",()=>{const e=he.textContent??"";if(e.length===0)return;const t=navigator.clipboard;if(!t){F.textContent="Clipboard is unavailable. Select the code and copy it. Nothing was sent.";return}t.writeText(e).then(()=>{F.textContent="Copied the demo code. It is not a booking reference, and nothing was sent."},()=>{F.textContent="Clipboard is unavailable. Select the code and copy it. Nothing was sent."})});w.addEventListener("click",e=>{const t=e.target;if(!(t instanceof HTMLElement))return;if(t.closest("[data-reset-ledger]")){s("#ml-reset-ledger").click();return}const a=t.closest("[data-clear-cut]");if(a!=null&&a.dataset.clearCut){qe(a.dataset.clearCut);return}const n=t.closest("[data-finding]");if(n){const r=be(n.dataset.finding??"");r&&Ge(r);return}const o=t.closest("[data-close]");if(!o)return;const i=o.closest("dialog");i instanceof HTMLDialogElement&&window.setTimeout(()=>{i.isConnected&&i.open&&i.close()},0)});_.addEventListener("click",()=>{x=!x,Z()});pe.addEventListener("change",e=>{x=e.matches,Z()});s("#ml-search").addEventListener("keydown",e=>{e.key==="Enter"&&(e.preventDefault(),A.focus())});function Fe(){const e=M.map(l=>{const g=me(l.preset),d=y.filter(h=>h.protocolId===l.id&&h.status==="open").length,p=f(l.name),m=f(I(l.chainId));return`<label class="ml-row">
      <input type="radio" name="protocol" value="${f(l.id)}" aria-label="${p} on ${m}, attack index ${g.attack}, ${d} open" />
      <span class="ml-row-copy">
        <span class="ml-row-top">
          <span class="ml-row-name">${p}</span>
          <span class="ml-row-meta">${m}</span>
          <span class="ml-row-meta">${d} open</span>
          <span class="ml-row-index">${g.attack}</span>
        </span>
        <span class="ml-bar" style="--ml-index: ${g.attack}"><span></span></span>
        <span class="ml-row-note">${f(l.summary)}</span>
      </span>
    </label>`}).join(""),t=R.map(l=>`<label class="ml-check">
      <input type="checkbox" name="severity" value="${l.id}" checked />
      <span>${l.label}</span>
    </label>`).join(""),a=D.map(l=>`<option value="${l.id}">${f(l.label)}</option>`).join(""),n=V.map(l=>`<option value="${l.id}">${l.label}</option>`).join(""),o=H.map(l=>`<option value="${l.id}">${f(l.label)} · ${f(l.span)} · ${f(l.seats)}</option>`).join(""),i=q.map(l=>`<option value="${l.id}" ${l.id===b.valueBand?"selected":""}>${f(l.label)} · weight ${l.weight}</option>`).join(""),r=E.map(l=>`<label class="ml-check">
      <input type="radio" name="proof" value="${l.id}" ${l.id===b.proofMode?"checked":""} />
      <span>${f(l.label)} · factor ${l.factorLabel}</span>
    </label>`).join(""),c=C.map(l=>`<label class="ml-check">
      <input type="checkbox" name="invariant" value="${l.id}" ${b.invariants[l.id]?"checked":""} />
      <span>${f(l.label)}</span>
    </label>`).join(""),u=C.map((l,g)=>`<article class="ml-method">
      <p class="ml-index">0${g+1}</p>
      <h3>${f(l.label)}</h3>
      <p>${f(l.detail)}</p>
    </article>`).join("");return`<a class="ml-skip" href="#desk-heading">Skip to the desk</a>
  <p class="ml-disclosure" role="note">${f(ee)}</p>
  <div class="ml-shell">
    <header class="ml-mast">
      <div class="ml-brand">
        <svg class="ml-mark" viewBox="0 0 36 36" width="36" height="36" aria-hidden="true">
          <rect width="36" height="36" fill="#070B0C" />
          <rect x="4" y="4" width="2" height="28" fill="#D6F56E" />
          <rect x="10" y="10" width="16" height="2" fill="#E7F2EA" />
          <rect x="10" y="16" width="12" height="2" fill="#B7C6BE" />
          <rect x="10" y="22" width="8" height="2" fill="#D6F56E" />
        </svg>
        <div>
          <p class="ml-word">Marrowline Formal</p>
          <p class="ml-sub">Graywick night desk · <span class="ml-plate">Plate ML-NIGHT-04</span></p>
        </div>
      </div>
      <div class="ml-mast-side">
        <div class="ml-instrument" aria-hidden="true">
          <p class="ml-trace"></p>
        </div>
        <button type="button" class="ml-button ml-button-quiet" id="ml-still" aria-pressed="false">Still the trace</button>
      </div>
    </header>
    <main>
    <nav class="ml-nav" aria-label="Desk sections">
      <a href="#desk" data-section="desk">Board</a>
      <a href="#ledger" data-section="ledger">Ledger</a>
      <a href="#scope" data-section="scope">Scope</a>
      <a href="#slot" data-section="slot">Night slot</a>
      <a href="#method" data-section="method">Method</a>
    </nav>

    <section class="ml-hero" id="desk" tabindex="-1" aria-labelledby="desk-heading">
      <div>
        <p class="ml-kicker">Drydock 4 · Graywick harbor</p>
        <h1 id="desk-heading">Hold the invariant, or leave the finding open.</h1>
        <p class="ml-lede">
          A fabricated protocol-security desk above Drydock 4. ${y.length} findings across ${M.length} protocols stay on this page. Recalculate the scope, then ask for a night-slot code that never leaves the browser. Ivo Marrow and Sera Wick are fictional. No wallet connects from this page.
        </p>
        <dl class="ml-stats">
          <div><dt>Findings</dt><dd>${y.length}</dd></div>
          <div><dt>Open critical</dt><dd>${Se}</dd></div>
          <div><dt>Formalized</dt><dd>${Te}</dd></div>
        </dl>
        <ul class="ml-proof">
          <li><span>On this page</span>${y.length} findings across ${M.length} protocols. No wallet connector is loaded.</li>
          <li><span>In the plate</span>The scope formula is reprinted beside the controls. The band is not an invoice.</li>
          <li><span>In the slot</span>The engagement code is a local hash of the five fields. Nothing is stored.</li>
          <li><span>In the method</span>${C.length} packs use the same words as the scope desk.</li>
        </ul>
      </div>
      <div class="ml-board-wrap">
        <div class="ml-board-head">
          <h2>Protocol board</h2>
          <p>Bar length is the attack-surface index of that protocol’s preset.</p>
        </div>
        <div class="ml-board" role="radiogroup" aria-label="Protocol on the board">
          <label class="ml-row">
            <input type="radio" name="protocol" value="all" checked aria-label="Entire board. Scope stays where you left it." />
            <span class="ml-row-copy">
              <span class="ml-row-top">
                <span class="ml-row-name">Entire board</span>
                <span class="ml-row-meta">${y.length} findings</span>
              </span>
              <span class="ml-row-note">Cuts nothing. The scope desk keeps the numbers you already set.</span>
            </span>
          </label>
          ${e}
        </div>
      </div>
    </section>

    <section class="ml-section" id="ledger" aria-labelledby="ledger-heading">
      <div class="ml-section-head">
        <p class="ml-index">01</p>
        <h2 id="ledger-heading">Audit ledger</h2>
      </div>
      <p class="ml-section-lede">Filter by severity, chain, and status. Search matches the finding id, the title, the protocol, and the surface. The list sorts by severity, then id.</p>
      <div class="ml-filters">
        <div class="ml-field">
          <label for="ml-search">Search the board</label>
          <input id="ml-search" type="search" name="q" placeholder="ML-F-104 or skim" autocomplete="off" />
        </div>
        <div class="ml-field">
          <label for="ml-chain">Chain</label>
          <select id="ml-chain">
            <option value="all">All fabricated chains</option>
            ${a}
          </select>
        </div>
        <div class="ml-field">
          <label for="ml-status">Status</label>
          <select id="ml-status">
            <option value="all">All statuses</option>
            ${n}
          </select>
        </div>
        <fieldset class="ml-field">
          <legend>Severity</legend>
          <div class="ml-checks">${t}</div>
        </fieldset>
        <button type="button" class="ml-button ml-button-quiet" id="ml-reset-ledger">Reset ledger cut</button>
      </div>
      <p id="ml-ledger-count" class="ml-count" role="status"></p>
      <div id="ml-cuts" class="ml-cuts"></div>
      <div id="ml-ledger-list" class="ml-ledger" tabindex="-1" aria-label="Filtered findings"></div>
    </section>

    <section class="ml-section" id="scope" aria-labelledby="scope-heading">
      <div class="ml-section-head">
        <p class="ml-index">02</p>
        <h2 id="scope-heading">Invariant scope</h2>
      </div>
      <p class="ml-section-lede">The index is a weighted surface, not a certificate. Coverage is how many of the four packs you check, scaled by the proof factor. The dollar figure is an illustrative desk band at ${f(N(X))} a night. It is not an invoice.</p>
      <form id="ml-scope-form" class="ml-scope">
        <div class="ml-scope-controls">
          ${W("ml-functions","External functions",4,64,b.functions)}
          ${W("ml-roles","Privileged roles",0,8,b.roles)}
          ${W("ml-calls","Untrusted external calls",0,24,b.calls)}
          <div class="ml-field">
            <label for="ml-value">Value at risk</label>
            <select id="ml-value">${i}</select>
          </div>
          <fieldset class="ml-field">
            <legend>Proof depth</legend>
            <div class="ml-checks">${r}</div>
          </fieldset>
          <fieldset class="ml-field">
            <legend>Invariant pack</legend>
            <div class="ml-checks">${c}</div>
          </fieldset>
          <button type="submit" class="ml-button">Update the reading</button>
        </div>
        <div class="ml-scope-result">
          <div id="ml-scope-plate"></div>
          <p id="ml-scope-live" class="ml-reading" aria-live="polite"></p>
        </div>
      </form>
    </section>

    <section class="ml-section" id="slot" aria-labelledby="slot-heading">
      <div class="ml-section-head">
        <p class="ml-index">03</p>
        <h2 id="slot-heading">Request a night slot</h2>
      </div>
      <p class="ml-section-lede">The desk hashes the fields you type into a demo engagement code. The same letters, ignoring case and extra spaces, always return the same code. The browser does not send the form anywhere.</p>
      <p id="ml-slot-ready" class="ml-hint"></p>
      <form id="ml-slot-form" class="ml-slot" novalidate>
        <div class="ml-field">
          <label for="ml-protocol-name">Protocol</label>
          <input id="ml-protocol-name" name="protocol" type="text" maxlength="80" placeholder="For example, KeelSwap" autocomplete="off" />
          <p id="ml-err-protocol" class="ml-field-error"></p>
        </div>
        <div class="ml-field">
          <label for="ml-slot-chain">Chain</label>
          <select id="ml-slot-chain" name="chain">${a}</select>
          <p id="ml-err-chain" class="ml-field-error"></p>
        </div>
        <div class="ml-field">
          <label for="ml-slot-window">Night window</label>
          <select id="ml-slot-window" name="window">${o}</select>
          <p id="ml-err-window" class="ml-field-error"></p>
        </div>
        <div class="ml-field">
          <label for="ml-contact">Contact name</label>
          <input id="ml-contact" name="contact" type="text" maxlength="80" placeholder="For example, Sera Wick" autocomplete="name" />
          <p id="ml-err-contact" class="ml-field-error"></p>
        </div>
        <div class="ml-field">
          <label for="ml-email">Email</label>
          <input id="ml-email" name="email" type="email" maxlength="120" placeholder="name@marrowline.invalid" autocomplete="email" inputmode="email" autocapitalize="off" spellcheck="false" />
          <p id="ml-err-email" class="ml-field-error"></p>
        </div>
        <label class="ml-check ml-ack">
          <input id="ml-ack" type="checkbox" name="acknowledge" />
          <span>I understand this is a fabricated demo. It does not connect a wallet, open an engagement, or charge a fee.</span>
        </label>
        <p id="ml-err-ack" class="ml-field-error"></p>
        <div id="ml-slot-errors" class="ml-alert" role="alert"></div>
        <p id="ml-slot-hint" class="ml-hint" role="status"></p>
        <div class="ml-slot-actions">
          <button type="submit" class="ml-button">Issue a demo code</button>
          <button type="button" class="ml-button ml-button-quiet" id="ml-use-board">Use the board selection</button>
          <button type="button" class="ml-button ml-button-quiet" id="ml-fill-sample">Fill a fictional request</button>
        </div>
      </form>
    </section>

    <section class="ml-section" id="method" aria-labelledby="method-heading">
      <div class="ml-section-head">
        <p class="ml-index">04</p>
        <h2 id="method-heading">How the desk reads a protocol</h2>
      </div>
      <p class="ml-section-lede">The packs below are the same four switches on the scope desk. Checking a pack there changes the reading. Reading it here does not.</p>
      <div class="ml-methods">${u}</div>
    </section>
    </main>

    <footer class="ml-footer">
      <p>Marrowline Formal (Demo Brand). Fixture dated 26 Nov 2026. Catalog prices are template prices for this source package. The scope band is arithmetic over a synthetic night rate.</p>
      <p>No Stripe, Lemon Squeezy, Alipay, WeChat Pay, or Paddle charge exists on this page. No wallet connector is loaded.</p>
    </footer>
  </div>

  <dialog id="ml-finding-dialog" class="ml-dialog" closedby="closerequest" aria-labelledby="ml-finding-title">
    <div class="ml-dialog-head">
      <div>
        <p id="ml-finding-kicker" class="ml-kicker"></p>
        <h2 id="ml-finding-title"></h2>
      </div>
      <button type="button" class="ml-button ml-button-quiet" data-close>Close</button>
    </div>
    <div id="ml-finding-body" class="ml-dialog-body"></div>
  </dialog>

  <dialog id="ml-slot-dialog" class="ml-dialog" closedby="closerequest" aria-labelledby="ml-slot-dialog-title">
    <div class="ml-dialog-head">
      <h2 id="ml-slot-dialog-title">Demo engagement code</h2>
      <button type="button" class="ml-button ml-button-quiet" data-close>Close</button>
    </div>
    <div class="ml-dialog-body">
      <p id="ml-slot-code" class="ml-code"></p>
      <div id="ml-slot-body"></div>
      <p class="ml-hint">${f(ee)}</p>
      <div class="ml-slot-actions">
        <button type="button" class="ml-button" id="ml-copy-code">Copy demo code</button>
      </div>
      <p id="ml-slot-copy-status" class="ml-hint" role="status"></p>
    </div>
  </dialog>`}function W(e,t,a,n,o){return`<div class="ml-field">
    <label for="${e}">${t} <output id="${e}-out" for="${e}">${o}</output></label>
    <input id="${e}" type="range" min="${a}" max="${n}" step="1" value="${o}" />
  </div>`}function Be(){const e=document.getElementById("ml-cuts");if(!e)return;e.replaceChildren();const t=[],a=Q();if(a!=="all"){const u=P(a);t.push({key:"protocol",label:u?u.name:a})}const n=s("#ml-chain").value;n!=="all"&&t.push({key:"chain",label:I(n)});const o=ve();o!=="all"&&t.push({key:"status",label:z(o)});const i=s("#ml-search").value.trim();i&&t.push({key:"search",label:i});const r=fe();if(r.length!==R.length){const u=r.length===0?"No severity":r.map(l=>O(l)).join(", ");t.push({key:"severity",label:u})}if(t.length===0)return;const c=document.createElement("p");c.className="ml-cuts-label",c.textContent="Active cut",e.append(c);for(const u of t){const l=document.createElement("button");l.type="button",l.className="ml-button ml-button-quiet",l.dataset.clearCut=u.key,l.textContent=`Clear ${u.label}`,e.append(l)}}function qe(e){if(e==="protocol"){s('input[name="protocol"][value="all"]').checked=!0,k(),$(!0);return}if(e==="chain"&&(s("#ml-chain").value="all"),e==="status"&&(s("#ml-status").value="all"),e==="search"&&(s("#ml-search").value=""),e==="severity")for(const t of w.querySelectorAll('input[name="severity"]'))t.checked=!0;k()}function L(){const e=document.getElementById("ml-slot-ready");if(!e)return;const t=ce({protocol:s("#ml-protocol-name").value,chainId:s("#ml-slot-chain").value,windowId:s("#ml-slot-window").value,contact:s("#ml-contact").value,email:s("#ml-email").value,acknowledge:s("#ml-ack").checked},D.map(o=>o.id),H.map(o=>o.id)),n=["protocol","chainId","windowId","contact","email","acknowledge"].filter(o=>!t[o]).length;e.textContent=`${n} of 6 fields are ready. A demo code is issued only when all six pass. Nothing is sent.`}function De(){const e=["desk","ledger","scope","slot","method"],t=[...w.querySelectorAll(".ml-nav a")];let a=0;const n=r=>{for(const c of t)c.dataset.section===r?c.setAttribute("aria-current","location"):c.removeAttribute("aria-current")},o=()=>{a=0;const r=document.documentElement,c=r.scrollHeight>window.innerHeight+8,u=c&&window.scrollY+window.innerHeight>=r.scrollHeight-4,l=c?Math.max(73,Math.min(window.innerHeight*.25,220)):73,g=new Map;for(const m of e){const h=document.getElementById(m);h&&g.set(m,h.getBoundingClientRect().top)}let d=e[0]??"desk",p=Number.NEGATIVE_INFINITY;for(const m of e){const h=g.get(m);h!==void 0&&h<=l&&h>p&&(p=h,d=m)}if(u){const m=[...e].reverse().find(S=>g.has(S)),h=m===void 0?void 0:g.get(m);m!==void 0&&h!==void 0&&h>l&&(d=m)}n(d)},i=()=>{a===0&&(a=window.requestAnimationFrame(o))};o(),window.addEventListener("scroll",i,{passive:!0}),window.addEventListener("resize",i),window.addEventListener("hashchange",i)}function k(){const e=fe(),t={protocolId:Q(),chainId:s("#ml-chain").value,status:ve(),severities:e,search:s("#ml-search").value},a=Ie(y,t,n=>`${Y(n.protocolId)} ${I(n.chainId)} ${O(n.severity)} ${z(n.status)}`);if(e.length===0?ne.textContent=`Showing 0 of ${y.length} findings. Every severity is off.`:ne.textContent=`Showing ${a.length} of ${y.length} findings.`,Be(),A.replaceChildren(),a.length===0){const n=document.createElement("div");n.className="ml-empty";const o=document.createElement("p");o.textContent=e.length===0?"Every severity is off. Turn at least one back on, or reset the cut, to see the board.":"Nothing on the board matches this cut. Widen the chain, the status, or the search.";const i=document.createElement("button");i.type="button",i.className="ml-button ml-button-quiet",i.dataset.resetLedger="true",i.textContent="Reset ledger cut",n.append(o,i),A.append(n);return}for(const n of a)A.append(Re(n))}function Re(e){const t=document.createElement("article");t.className="ml-finding";const a=document.createElement("div");a.className="ml-finding-top";const n=document.createElement("p");n.className="ml-finding-id",n.textContent=e.id;const o=document.createElement("p");o.className=`ml-badge ml-badge-${e.severity}`,o.textContent=O(e.severity);const i=document.createElement("p");i.className="ml-status",i.textContent=z(e.status),a.append(n,o,i);const r=document.createElement("h3");r.textContent=e.title;const c=document.createElement("p");c.textContent=e.summary;const u=document.createElement("p");u.className="ml-finding-meta",u.textContent=`${Y(e.protocolId)} · ${I(e.chainId)} · ${e.invariant} · ${e.surface}`;const l=document.createElement("button");return l.type="button",l.className="ml-button ml-button-quiet",l.dataset.finding=e.id,l.textContent=`Read note ${e.id}`,t.append(a,r,c,u,l),t}function $(e){const t=me(We());s("#ml-functions-out").textContent=String(t.functions),s("#ml-roles-out").textContent=String(t.roles),s("#ml-calls-out").textContent=String(t.calls);const a=`${t.selected}/4`;oe.replaceChildren();const n=document.createElement("dl");n.className="ml-metrics",n.append(v("Attack index",String(t.attack)),v("Coverage",a),v("Residual",String(t.residual)),v("Night slots",String(t.days)),v("Illustrative band",N(t.illustrativeCents)),v("Proof factor",t.proof.factorLabel));const o=document.createElement("p");o.className="ml-formula",o.textContent=Le(t);const i=document.createElement("p");i.className="ml-hint",i.textContent=`${N(t.illustrativeCents)} is ${t.days} nights at ${N(X)}. Not an invoice. Not a payment.`,oe.append(n,o,i),e&&(Me.textContent=Ee(t))}function v(e,t){const a=document.createElement("div"),n=document.createElement("dt");n.textContent=e;const o=document.createElement("dd");return o.textContent=t,a.append(n,o),a}function He(){Oe();const e={protocol:s("#ml-protocol-name").value,chainId:s("#ml-slot-chain").value,windowId:s("#ml-slot-window").value,contact:s("#ml-contact").value,email:s("#ml-email").value,acknowledge:s("#ml-ack").checked},t=ce(e,D.map(u=>u.id),H.map(u=>u.id));if(de(t).length>0){Pe(t),ze(t);return}const n=ke(e),o=ye(e.windowId);he.textContent=n,F.textContent="",ie.replaceChildren();const i=document.createElement("p");i.textContent="This code is computed in the browser from the protocol, chain, window, contact, and email. Letter case and repeated spaces do not change it. Nothing was stored and nothing was charged.";const r=document.createElement("dl");r.className="ml-receipt",r.append(v("Protocol",e.protocol.trim().replace(/\s+/g," ")),v("Chain",I(e.chainId)),v("Window",o?`${o.label} · ${o.span}`:e.windowId),v("Contact",e.contact.trim().replace(/\s+/g," ")),v("Email",e.email.trim()));const c=document.createElement("p");c.className="ml-hint",c.textContent="Submit the same five fields again and the code matches. Change one letter and it does not.",ie.append(i,r,c),U.open||U.showModal()}function Pe(e){const t=[["protocol","ml-err-protocol"],["chainId","ml-err-chain"],["windowId","ml-err-window"],["contact","ml-err-contact"],["email","ml-err-email"],["acknowledge","ml-err-ack"]],a={protocol:"ml-protocol-name",chainId:"ml-slot-chain",windowId:"ml-slot-window",contact:"ml-contact",email:"ml-email",acknowledge:"ml-ack"};for(const[n,o]of t){const i=e[n],r=s(`#${o}`),c=s(`#${a[n]}`);i&&(r.textContent=i,c.setAttribute("aria-invalid","true"),c.setAttribute("aria-describedby",o))}ue.textContent=de(e).join(" ")}function Oe(){for(const e of["ml-err-protocol","ml-err-chain","ml-err-window","ml-err-contact","ml-err-email","ml-err-ack"])s(`#${e}`).textContent="";for(const e of["ml-protocol-name","ml-slot-chain","ml-slot-window","ml-contact","ml-email","ml-ack"]){const t=s(`#${e}`);t.removeAttribute("aria-invalid"),t.removeAttribute("aria-describedby")}ue.textContent=""}function ze(e){const t=[["protocol","ml-protocol-name"],["chainId","ml-slot-chain"],["windowId","ml-slot-window"],["contact","ml-contact"],["email","ml-email"],["acknowledge","ml-ack"]];for(const[a,n]of t)if(e[a]){s(`#${n}`).focus();return}}function Ge(e){Ne.textContent=`${e.id} · ${O(e.severity)} · ${z(e.status)}`,Ae.textContent=e.title,se.replaceChildren();const t=document.createElement("p");t.textContent=e.summary;const a=document.createElement("dl");a.className="ml-receipt",a.append(v("Protocol",Y(e.protocolId)),v("Chain",I(e.chainId)),v("Invariant",e.invariant),v("Surface",e.surface),v("Desk note",e.mitigation));const n=document.createElement("p");n.className="ml-hint",n.textContent="This note describes a fictional fixture. It is not a finding against a deployed protocol, and it is not a procedure for attacking one.",se.append(t,a,n),K.open||K.showModal()}function We(){return{functions:j("#ml-functions",b.functions),roles:j("#ml-roles",b.roles),calls:j("#ml-calls",b.calls),valueBand:Ke(),proofMode:Ue(),invariants:{conservation:T("conservation"),access:T("access"),liveness:T("liveness"),oracle:T("oracle")}}}function je(e){s("#ml-functions").value=String(e.functions),s("#ml-roles").value=String(e.roles),s("#ml-calls").value=String(e.calls),s("#ml-value").value=e.valueBand;for(const t of E){const a=s(`input[name="proof"][value="${t.id}"]`);a.checked=a.value===e.proofMode}for(const t of C){const a=s(`input[name="invariant"][value="${t.id}"]`);a.checked=e.invariants[t.id]}}function fe(){const e=[];for(const t of w.querySelectorAll('input[name="severity"]:checked')){const a=R.find(n=>n.id===t.value);a&&e.push(a.id)}return e}function ve(){const e=s("#ml-status").value,t=V.find(a=>a.id===e);return t?t.id:"all"}function Ke(){const e=s("#ml-value").value,t=q.find(a=>a.id===e);return t?t.id:b.valueBand}function Ue(){const e=w.querySelector('input[name="proof"]:checked'),t=E.find(a=>a.id===(e==null?void 0:e.value));return t?t.id:b.proofMode}function T(e){const t=w.querySelector(`input[name="invariant"][value="${e}"]`);return(t==null?void 0:t.checked)??!1}function j(e,t){const a=Number(s(e).value);return Number.isFinite(a)?a:t}function Q(){const e=w.querySelector('input[name="protocol"]:checked');return(e==null?void 0:e.value)||"all"}function _e(e){return e.id==="ml-functions"||e.id==="ml-roles"||e.id==="ml-calls"||e.id==="ml-value"||e.name==="proof"||e.name==="invariant"}function Z(){document.documentElement.dataset.motion=x?"still":"run",_.setAttribute("aria-pressed",x?"true":"false"),_.textContent=x?"Run the trace":"Still the trace"}function s(e){const t=w.querySelector(e);if(!t)throw new Error(`Marrowline Formal is missing ${e}.`);return t}
