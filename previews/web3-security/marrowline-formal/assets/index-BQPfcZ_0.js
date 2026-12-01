(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function a(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(o){if(o.ep)return;o.ep=!0;const i=a(o);fetch(o.href,i)}})();const ve="Sample audit findings, chains, and illustrative rates for demonstration only—no wallet connects, no live chain is queried, and no engagement is booked.",T=[{id:"graywick-l2",label:"Graywick L2",note:"L2 rollup (chain ID 7701)."},{id:"lampwell",label:"Lampwell",note:"App-chain (chain ID 7704)."},{id:"keel-mainnet",label:"Keel Mainnet",note:"Base settlement chain (chain ID 7707)."},{id:"hatch-test",label:"Hatch Test",note:"Testnet (chain ID 7711)."}],D=[{id:"critical",label:"Critical"},{id:"high",label:"High"},{id:"medium",label:"Medium"},{id:"low",label:"Low"},{id:"info",label:"Info"}],_=[{id:"open",label:"Open"},{id:"mitigated",label:"Mitigated"},{id:"disputed",label:"Disputed"},{id:"formalized",label:"Formalized"}],q=[{id:"gw-14",label:"GW-14",span:"2–6 Dec 2026",seats:"Two night seats"},{id:"gw-15",label:"GW-15",span:"9–13 Dec 2026",seats:"One night seat"},{id:"gw-16",label:"GW-16",span:"6–10 Jan 2027",seats:"Two night seats"},{id:"gw-17",label:"GW-17",span:"20–24 Jan 2027",seats:"Waitlist only"}],b={functions:16,roles:2,calls:4,valueBand:"treasury",proofMode:"bounded",invariants:{conservation:!0,access:!0,liveness:!0,oracle:!0}},K=[{id:"keelswap",name:"KeelSwap",chainId:"graywick-l2",summary:"Constant-product AMM charging output-token fees across two reserve vaults.",preset:{functions:18,roles:2,calls:4,valueBand:"treasury",proofMode:"bounded",invariants:{conservation:!0,access:!0,liveness:!0,oracle:!1}}},{id:"lampwell",name:"Lampwell Vault",chainId:"lampwell",summary:"Share-price vault minting shares against a single accounting asset.",preset:{functions:12,roles:3,calls:2,valueBand:"treasury",proofMode:"inductive",invariants:{conservation:!0,access:!0,liveness:!0,oracle:!1}}},{id:"brinerouter",name:"BrineRouter",chainId:"keel-mainnet",summary:"Multi-pool route aggregator calling external untrusted pools.",preset:{functions:27,roles:1,calls:16,valueBand:"pocket",proofMode:"spot",invariants:{conservation:!0,access:!1,liveness:!1,oracle:!0}}},{id:"hatchoracle",name:"HatchOracle",chainId:"hatch-test",summary:"Three-reporter median oracle discarding out-of-set submissions.",preset:{functions:9,roles:2,calls:3,valueBand:"governance",proofMode:"bounded",invariants:{conservation:!1,access:!0,liveness:!0,oracle:!0}}},{id:"drydock",name:"Drydock Governor",chainId:"graywick-l2",summary:"Timelocked governor enforcing a block-denominated proposal delay.",preset:{functions:14,roles:4,calls:2,valueBand:"governance",proofMode:"inductive",invariants:{conservation:!1,access:!0,liveness:!0,oracle:!1}}},{id:"wickbridge",name:"Wickbridge",chainId:"keel-mainnet",summary:"Lock-and-mint bridge linking Keel Mainnet and Lampwell.",preset:{functions:22,roles:3,calls:8,valueBand:"bridge",proofMode:"bounded",invariants:{conservation:!0,access:!0,liveness:!0,oracle:!1}}}],y=[{id:"ML-F-104",protocolId:"keelswap",chainId:"graywick-l2",severity:"critical",status:"open",invariant:"conservation",title:"Odd reserves round the skim toward the caller",summary:"When both reserves are odd, skim leaves a wei-sized remainder with the caller instead of the fee vault.",mitigation:"Direct all rounding dust to the fee vault and encode that equality in the conservation pack.",surface:"swapExact"},{id:"ML-F-088",protocolId:"keelswap",chainId:"graywick-l2",severity:"high",status:"mitigated",invariant:"access",title:"Fee recipient could be replaced with no delay",summary:"The fee-setter role could point the recipient to any address in one call; updated to wait eight blocks.",mitigation:"Keep the delay and keep the setter role separate from the pause guardian.",surface:"setFeeRecipient"},{id:"ML-F-091",protocolId:"keelswap",chainId:"graywick-l2",severity:"medium",status:"formalized",invariant:"liveness",title:"A pause does not freeze the view quote",summary:"The quote view remains callable while swaps are paused; recorded as intended behavior and formalized.",mitigation:"Document the view exception inside the liveness invariant spec.",surface:"quote"},{id:"ML-F-112",protocolId:"lampwell",chainId:"lampwell",severity:"high",status:"open",invariant:"conservation",title:"A donation lifts the share price before the next deposit",summary:"A direct transfer into the vault inflates share price, causing the next depositor to mint fewer shares.",mitigation:"Track donations separately or mint shares against a virtual offset.",surface:"deposit"},{id:"ML-F-077",protocolId:"lampwell",chainId:"lampwell",severity:"low",status:"disputed",invariant:"liveness",title:"Harvest can be ordered around a depositor",summary:"Call ordering is reachable, but severity is disputed because harvest credits the vault rather than the caller.",mitigation:"Keep open until the inductive share-price proof closes or downgrades it.",surface:"harvest"},{id:"ML-F-120",protocolId:"brinerouter",chainId:"keel-mainnet",severity:"critical",status:"open",invariant:"oracle",title:"A pool callback runs before the slippage check",summary:"The router invokes an untrusted pool before comparing output against the caller minimum.",mitigation:"Verify minimum output against caller balance delta before external callbacks return.",surface:"route"},{id:"ML-F-101",protocolId:"brinerouter",chainId:"keel-mainnet",severity:"high",status:"open",invariant:"conservation",title:"Positive slippage stays in the router",summary:"Output above the quoted minimum remains trapped in the router without a sweep sink.",mitigation:"Sweep surplus to the caller or a named fee sink in the same transaction.",surface:"route"},{id:"ML-F-066",protocolId:"brinerouter",chainId:"keel-mainnet",severity:"info",status:"mitigated",invariant:"access",title:"Router admin is a single key",summary:"Initial review flagged a single admin key; moved behind the Drydock timelock.",mitigation:"Keep the admin path routed through the governor delay.",surface:"setAdmin"},{id:"ML-F-130",protocolId:"hatchoracle",chainId:"hatch-test",severity:"high",status:"formalized",invariant:"oracle",title:"A fourth reporter is ignored",summary:"The median reads reporters one through three and discards posts from reporter four; formalized as an invariant.",mitigation:"Bind the active reporter set in the oracle spec so unauthorized feeds cannot enter the median.",surface:"pushReport"},{id:"ML-F-118",protocolId:"hatchoracle",chainId:"hatch-test",severity:"medium",status:"open",invariant:"liveness",title:"Staleness follows the block timestamp only",summary:"Freshness checks rely solely on block timestamps without modeling a stalled Graywick L2 sequencer.",mitigation:"Add a sequencer-uptime check to the liveness pack or reject quotes during stalls.",surface:"latest"},{id:"ML-F-054",protocolId:"drydock",chainId:"graywick-l2",severity:"critical",status:"disputed",invariant:"access",title:"A canceled proposal id looked reusable",summary:"Initial review flagged canceled ID reuse, but a missed modifier burns the ID on cancel.",mitigation:"Keep disputed until the inductive pass cites the burn modifier directly.",surface:"cancel"},{id:"ML-F-061",protocolId:"drydock",chainId:"graywick-l2",severity:"medium",status:"mitigated",invariant:"liveness",title:"The delay could be set to zero by the proposer",summary:"The proposer role could zero out the delay; updated to require a second role and a full delay window.",mitigation:"Maintain the two-role split in the access pack.",surface:"setDelay"},{id:"ML-F-141",protocolId:"wickbridge",chainId:"keel-mainnet",severity:"critical",status:"open",invariant:"conservation",title:"A destination mint does not bind the source chain",summary:"Cross-chain messages can be replayed from Keel to Lampwell because the payload omits the source chain ID.",mitigation:"Bind source chain ID into the signed message verified before minting.",surface:"mintFromMessage"},{id:"ML-F-136",protocolId:"wickbridge",chainId:"keel-mainnet",severity:"high",status:"open",invariant:"access",title:"Pause guardian and relayer are the same key",summary:"A single key controls both bridge pausing and message relay submission.",mitigation:"Separate guardian and relayer keys and gate guardian actions behind Drydock delay.",surface:"relay"},{id:"ML-F-099",protocolId:"wickbridge",chainId:"lampwell",severity:"low",status:"formalized",invariant:"liveness",title:"The outbound queue drains in nonce order",summary:"Up to a bound of 32 messages, the Lampwell outbound queue drains nonces sequentially without gaps.",mitigation:"Keep the 32-message bound explicit in the liveness spec.",surface:"drain"}];function ge(e){return T.find(t=>t.id===e)}function R(e){return K.find(t=>t.id===e)}function be(e){return y.find(t=>t.id===e)}function I(e){var t;return((t=ge(e))==null?void 0:t.label)??e}function Y(e){var t;return((t=R(e))==null?void 0:t.name)??e}function H(e){var t;return((t=D.find(a=>a.id===e))==null?void 0:t.label)??e}function O(e){var t;return((t=_.find(a=>a.id===e))==null?void 0:t.label)??e}function we(e){return q.find(t=>t.id===e)}function se(e,t){let a=!1;const n=d=>{const h=e.getBoundingClientRect();return d.clientX<h.left||d.clientX>h.right||d.clientY<h.top||d.clientY>h.bottom};let o=!1,i=!1;const r=d=>{const h=e;if(!(h instanceof HTMLElement))return!1;const m=d.target;if(m instanceof Node&&h.contains(m)&&m!==h)return!1;const p=h.getBoundingClientRect(),S=d.clientX<p.left||d.clientX>p.right||d.clientY<p.top||d.clientY>p.bottom;return m===h?S:S||m===e||m instanceof Node&&e.contains(m)&&!h.contains(m)},c=()=>{window.setTimeout(()=>{e.isConnected&&e.open&&e.close()},0)},u=d=>{a=n(d),o=!0,i=r(d)},s=d=>{a&&n(d)&&c()},v=d=>{if(d.detail===0){o=!1,i=!1;return}const h=r(d),m=o,p=o&&!i;o=!1,i=!1,!p&&(!h||m||c())};return(!e.hasAttribute("closedby")||e.getAttribute("closedby")==="any")&&(e.setAttribute("closedby","closerequest"),"closedBy"in e&&(e.closedBy="closerequest")),e.addEventListener("pointerdown",u),e.addEventListener("pointerup",s),e.addEventListener("click",v),()=>{e.removeEventListener("pointerdown",u),e.removeEventListener("pointerup",s),e.removeEventListener("click",v)}}const ye=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;function F(e){return e.trim().replace(/\s+/g," ")}function ke(e){const t=[F(e.protocol),e.chainId.trim(),e.windowId.trim(),F(e.contact),e.email.trim()].map(o=>o.toLowerCase()).join("|");let a=2166136261;for(let o=0;o<t.length;o+=1)a^=t.charCodeAt(o),a=Math.imul(a,16777619);const n=(a>>>0).toString(16).toUpperCase().padStart(8,"0");return`ML-${n.slice(0,4)}-${n.slice(4)}`}function re(e,t,a){const n={},o=F(e.protocol),i=F(e.contact),r=e.email.trim();return(o.length<2||o.length>80)&&(n.protocol="Enter a protocol name between 2 and 80 characters."),t.includes(e.chainId)||(n.chainId="Choose a valid chain."),a.includes(e.windowId)||(n.windowId="Choose a valid night window."),(i.length<2||i.length>80)&&(n.contact="Enter a contact name between 2 and 80 characters."),(!ye.test(r)||r.length>120)&&(n.email="Enter a valid email address."),e.acknowledge||(n.acknowledge="Confirm that this is a local preview and does not book an engagement."),n}function ce(e){return Object.values(e).filter(t=>typeof t=="string")}function g(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}const ee={critical:0,high:1,medium:2,low:3,info:4};function Ie(e,t,a){const n=t.search.trim().toLowerCase(),o=new Set(t.severities);return e.filter(i=>t.protocolId!=="all"&&i.protocolId!==t.protocolId||t.chainId!=="all"&&i.chainId!==t.chainId||t.status!=="all"&&i.status!==t.status||!o.has(i.severity)?!1:n.length===0?!0:`${i.id} ${i.title} ${i.summary} ${i.invariant} ${i.surface} ${a(i)}`.toLowerCase().includes(n)).slice().sort((i,r)=>{const c=ee[i.severity]-ee[r.severity];return c!==0?c:i.id.localeCompare(r.id)})}const $e=241.6,X=185e3,B=[{id:"pocket",label:"Pocket balance",weight:8},{id:"treasury",label:"Protocol treasury",weight:16},{id:"bridge",label:"Bridge float",weight:28},{id:"governance",label:"Governance kernel",weight:22}],x=[{id:"spot",label:"Spot reading",factorHundredths:45,factorLabel:"0.45",dayBias:0},{id:"bounded",label:"Bounded model check",factorHundredths:72,factorLabel:"0.72",dayBias:2},{id:"inductive",label:"Inductive invariant",factorHundredths:93,factorLabel:"0.93",dayBias:4}],N=[{id:"conservation",label:"Conservation",detail:"Value entering a contract leaves only through a named sink."},{id:"access",label:"Access control",detail:"Privileged calls are role-gated with required timelock delays."},{id:"liveness",label:"Liveness and pause",detail:"Pauses halt state transitions while outbound queues drain in nonce order."},{id:"oracle",label:"Oracle bounds",detail:"Prices and messages remain fresh, bounded, and tied to their source chain."}];function P(e,t,a){return Number.isFinite(e)?Math.min(a,Math.max(t,Math.round(e))):t}function Ce(e){const t=B.find(n=>n.id===e);if(t)return t;const a=B.find(n=>n.id==="treasury");if(!a)throw new Error("Treasury band is missing from the desk table.");return a}function xe(e){const t=x.find(n=>n.id===e);if(t)return t;const a=x.find(n=>n.id==="bounded");if(!a)throw new Error("Bounded proof mode is missing from the desk table.");return a}function de(e){const t=P(e.functions,4,64),a=P(e.roles,0,8),n=P(e.calls,0,24),o=Ce(e.valueBand),i=xe(e.proofMode),r=N.filter(p=>e.invariants[p.id]).length,c=t*115+a*700+n*350+o.weight*100,u=Math.round(c*5/1208),s=r*25,v=400-r*i.factorHundredths,d=Math.round(u*v/400),h=r===0?2:0,m=Math.max(3,Math.round((u+(i.dayBias+h)*9)/9));return{functions:t,roles:a,calls:n,band:o,proof:i,selected:r,rawHundredths:c,attack:u,coverageHundredths:s,residual:d,days:m,illustrativeCents:m*X}}function te(e){return(e/100).toFixed(2)}function j(e){return new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(e/100)}function Ee(e){return e.selected===0?"No invariant is checked. The index is unread surface, and the desk would not call this a proof.":e.residual>=55?"Most of the index is still open. A spot reading will not carry a bridge float or a governor.":e.residual>=30?"The checked pack holds part of the index. Anything unchecked stays on the open board.":"The checked pack holds most of the index. Residual is what the desk would still list as open."}function Se(e){return`${e.functions} × 1.15 + ${e.roles} × 7 + ${e.calls} × 3.5 + ${e.band.label.toLowerCase()} ${e.band.weight} = ${te(e.rawHundredths)}. Index = round(${te(e.rawHundredths)} / ${$e.toFixed(2)} × 100) = ${e.attack}. Residual = round(${e.attack} × (1 − ${e.selected}/4 × ${e.proof.factorLabel})) = ${e.residual}.`}const J=document.querySelector("#app");if(!J)throw new Error("Marrowline Formal mount node #app is missing.");const Le=y.filter(e=>e.severity==="critical"&&e.status==="open").length,Me=y.filter(e=>e.status==="formalized").length;J.innerHTML=Ne();const w=J,M=l("#ml-ledger-list"),ae=l("#ml-ledger-count"),ne=l("#ml-scope-plate"),Ae=l("#ml-scope-live"),me=l("#ml-slot-errors"),U=l("#ml-finding-dialog"),W=l("#ml-slot-dialog"),Fe=l("#ml-finding-kicker"),Be=l("#ml-finding-title"),oe=l("#ml-finding-body"),ue=l("#ml-slot-code"),le=l("#ml-slot-body"),A=l("#ml-slot-copy-status"),V=l("#ml-still"),pe=window.matchMedia("(prefers-reduced-motion: reduce)");let $=pe.matches,ie=0;se(U);se(W);Z();k();C(!0);E();qe();w.addEventListener("change",e=>{const t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLSelectElement){if(t.closest("#ml-slot-form")&&E(),t.name==="protocol"&&t instanceof HTMLInputElement){const a=R(t.value);a&&je(a.preset),k(),C(!0);return}if(t.name==="severity"||t.id==="ml-chain"||t.id==="ml-status"||t.id==="ml-search"){k();return}Ve(t)&&C(!0)}});w.addEventListener("input",e=>{const t=e.target;if(t instanceof HTMLInputElement){if(t.closest("#ml-slot-form")){E();return}if(t.id==="ml-search"){k();return}t.type==="range"&&C(!1)}});l("#ml-reset-ledger").addEventListener("click",()=>{const e=l('input[name="protocol"][value="all"]');e.checked=!0,l("#ml-chain").value="all",l("#ml-status").value="all",l("#ml-search").value="";for(const t of w.querySelectorAll('input[name="severity"]'))t.checked=!0;k()});l("#ml-scope-form").addEventListener("submit",e=>{e.preventDefault(),C(!0);const t=l(".ml-scope-result");t.dataset.fresh="true",window.clearTimeout(ie),ie=window.setTimeout(()=>{delete t.dataset.fresh},900)});l("#ml-use-board").addEventListener("click",()=>{const e=Q(),t=R(e),a=l("#ml-slot-hint");if(!t){a.textContent="Select a single protocol on the board first.";return}l("#ml-protocol-name").value=t.name,l("#ml-slot-chain").value=t.chainId,a.textContent=`Loaded ${t.name} (${I(t.chainId)}).`,E()});l("#ml-fill-sample").addEventListener("click",()=>{l("#ml-protocol-name").value="KeelSwap",l("#ml-slot-chain").value="graywick-l2",l("#ml-slot-window").value="gw-14",l("#ml-contact").value="Ivo Marrow",l("#ml-email").value="night.desk@marrowline.invalid",l("#ml-slot-hint").textContent="Sample request filled. Confirm the checkbox to generate a local code.",E()});l("#ml-slot-form").addEventListener("submit",e=>{e.preventDefault(),He()});l("#ml-copy-code").addEventListener("click",()=>{const e=ue.textContent??"";if(e.length===0)return;const t=navigator.clipboard;if(!t){A.textContent="Clipboard unavailable. Select and copy the code manually.";return}t.writeText(e).then(()=>{A.textContent="Copied local reference code."},()=>{A.textContent="Clipboard unavailable. Select and copy the code manually."})});w.addEventListener("click",e=>{const t=e.target;if(!(t instanceof HTMLElement))return;if(t.closest("[data-reset-ledger]")){l("#ml-reset-ledger").click();return}const a=t.closest("[data-clear-cut]");if(a!=null&&a.dataset.clearCut){De(a.dataset.clearCut);return}const n=t.closest("[data-finding]");if(n){const r=be(n.dataset.finding??"");r&&Ge(r);return}const o=t.closest("[data-close]");if(!o)return;const i=o.closest("dialog");i instanceof HTMLDialogElement&&window.setTimeout(()=>{i.isConnected&&i.open&&i.close()},0)});V.addEventListener("click",()=>{$=!$,Z()});pe.addEventListener("change",e=>{$=e.matches,Z()});l("#ml-search").addEventListener("keydown",e=>{e.key==="Enter"&&(e.preventDefault(),M.focus())});function Ne(){const e=K.map(s=>{const v=de(s.preset),d=y.filter(p=>p.protocolId===s.id&&p.status==="open").length,h=g(s.name),m=g(I(s.chainId));return`<label class="ml-row">
      <input type="radio" name="protocol" value="${g(s.id)}" aria-label="${h} on ${m}, attack index ${v.attack}, ${d} open" />
      <span class="ml-row-copy">
        <span class="ml-row-top">
          <span class="ml-row-name">${h}</span>
          <span class="ml-row-meta">${m}</span>
          <span class="ml-row-meta">${d} open</span>
          <span class="ml-row-index">${v.attack}</span>
        </span>
        <span class="ml-bar" style="--ml-index: ${v.attack}"><span></span></span>
        <span class="ml-row-note">${g(s.summary)}</span>
      </span>
    </label>`}).join(""),t=D.map(s=>`<label class="ml-check">
      <input type="checkbox" name="severity" value="${s.id}" checked />
      <span>${s.label}</span>
    </label>`).join(""),a=T.map(s=>`<option value="${s.id}">${g(s.label)}</option>`).join(""),n=_.map(s=>`<option value="${s.id}">${s.label}</option>`).join(""),o=q.map(s=>`<option value="${s.id}">${g(s.label)} · ${g(s.span)} · ${g(s.seats)}</option>`).join(""),i=B.map(s=>`<option value="${s.id}" ${s.id===b.valueBand?"selected":""}>${g(s.label)} · weight ${s.weight}</option>`).join(""),r=x.map(s=>`<label class="ml-check">
      <input type="radio" name="proof" value="${s.id}" ${s.id===b.proofMode?"checked":""} />
      <span>${g(s.label)} · factor ${s.factorLabel}</span>
    </label>`).join(""),c=N.map(s=>`<label class="ml-check">
      <input type="checkbox" name="invariant" value="${s.id}" ${b.invariants[s.id]?"checked":""} />
      <span>${g(s.label)}</span>
    </label>`).join(""),u=N.map((s,v)=>`<article class="ml-method">
      <p class="ml-index">0${v+1}</p>
      <h3>${g(s.label)}</h3>
      <p>${g(s.detail)}</p>
    </article>`).join("");return`<a class="ml-skip" href="#desk-heading">Skip to the desk</a>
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
          <p class="ml-sub">Audit &amp; invariant desk · <span class="ml-plate">ML-NIGHT-04</span></p>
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
        <p class="ml-kicker">Formal verification</p>
        <h1 id="desk-heading">Smart contract audit &amp; invariant desk</h1>
        <p class="ml-lede">
          Filter ${y.length} findings across ${K.length} protocols, score invariant coverage, and price audit scope.
        </p>
        <dl class="ml-stats">
          <div><dt>Findings</dt><dd>${y.length}</dd></div>
          <div><dt>Open critical</dt><dd>${Le}</dd></div>
          <div><dt>Formalized</dt><dd>${Me}</dd></div>
        </dl>
      </div>
      <div class="ml-board-wrap">
        <div class="ml-board-head">
          <h2>Protocol board</h2>
          <p>Select a protocol to filter findings and load its scope preset.</p>
        </div>
        <div class="ml-board" role="radiogroup" aria-label="Protocol on the board">
          <label class="ml-row">
            <input type="radio" name="protocol" value="all" checked aria-label="Entire board. Scope stays where you left it." />
            <span class="ml-row-copy">
              <span class="ml-row-top">
                <span class="ml-row-name">Entire board</span>
                <span class="ml-row-meta">${y.length} findings</span>
              </span>
              <span class="ml-row-note">Show all protocols without changing current scope inputs.</span>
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
      <p class="ml-section-lede">Filter by severity, chain, status, or keyword.</p>
      <div class="ml-filters">
        <div class="ml-field">
          <label for="ml-search">Search findings</label>
          <input id="ml-search" type="search" name="q" placeholder="ML-F-104 or skim" autocomplete="off" />
        </div>
        <div class="ml-field">
          <label for="ml-chain">Chain</label>
          <select id="ml-chain">
            <option value="all">All chains</option>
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
        <button type="button" class="ml-button ml-button-quiet" id="ml-reset-ledger">Reset filters</button>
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
      <p class="ml-section-lede">Score attack surface, residual risk, and estimated nights (${g(j(X))}/night).</p>
      <form id="ml-scope-form" class="ml-scope">
        <div class="ml-scope-controls">
          ${z("ml-functions","External functions",4,64,b.functions)}
          ${z("ml-roles","Privileged roles",0,8,b.roles)}
          ${z("ml-calls","Untrusted external calls",0,24,b.calls)}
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
          <button type="submit" class="ml-button">Update reading</button>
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
      <p class="ml-section-lede">Generate a local browser-only reference code from your scope inputs.</p>
      <p id="ml-slot-ready" class="ml-hint"></p>
      <form id="ml-slot-form" class="ml-slot" novalidate>
        <div class="ml-field">
          <label for="ml-protocol-name">Protocol</label>
          <input id="ml-protocol-name" name="protocol" type="text" maxlength="80" placeholder="e.g. KeelSwap" autocomplete="off" />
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
          <input id="ml-contact" name="contact" type="text" maxlength="80" placeholder="e.g. Sera Wick" autocomplete="name" />
          <p id="ml-err-contact" class="ml-field-error"></p>
        </div>
        <div class="ml-field">
          <label for="ml-email">Email</label>
          <input id="ml-email" name="email" type="email" maxlength="120" placeholder="name@marrowline.invalid" autocomplete="email" inputmode="email" autocapitalize="off" spellcheck="false" />
          <p id="ml-err-email" class="ml-field-error"></p>
        </div>
        <label class="ml-check ml-ack">
          <input id="ml-ack" type="checkbox" name="acknowledge" />
          <span>I understand this is a local preview and does not book an audit or charge a fee.</span>
        </label>
        <p id="ml-err-ack" class="ml-field-error"></p>
        <div id="ml-slot-errors" class="ml-alert" role="alert"></div>
        <p id="ml-slot-hint" class="ml-hint" role="status"></p>
        <div class="ml-slot-actions">
          <button type="submit" class="ml-button">Generate local code</button>
          <button type="button" class="ml-button ml-button-quiet" id="ml-use-board">Use selected protocol</button>
          <button type="button" class="ml-button ml-button-quiet" id="ml-fill-sample">Fill sample</button>
        </div>
      </form>
    </section>

    <section class="ml-section" id="method" aria-labelledby="method-heading">
      <div class="ml-section-head">
        <p class="ml-index">04</p>
        <h2 id="method-heading">Invariant packs</h2>
      </div>
      <div class="ml-methods">${u}</div>
    </section>
    </main>

    <footer class="ml-footer">
      <p>${g(ve)}</p>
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
      <h2 id="ml-slot-dialog-title">Local slot reference</h2>
      <button type="button" class="ml-button ml-button-quiet" data-close>Close</button>
    </div>
    <div class="ml-dialog-body">
      <p id="ml-slot-code" class="ml-code"></p>
      <div id="ml-slot-body"></div>
      <div class="ml-slot-actions">
        <button type="button" class="ml-button" id="ml-copy-code">Copy reference</button>
      </div>
      <p id="ml-slot-copy-status" class="ml-hint" role="status"></p>
    </div>
  </dialog>`}function z(e,t,a,n,o){return`<div class="ml-field">
    <label for="${e}">${t} <output id="${e}-out" for="${e}">${o}</output></label>
    <input id="${e}" type="range" min="${a}" max="${n}" step="1" value="${o}" />
  </div>`}function Te(){const e=document.getElementById("ml-cuts");if(!e)return;e.replaceChildren();const t=[],a=Q();if(a!=="all"){const u=R(a);t.push({key:"protocol",label:u?u.name:a})}const n=l("#ml-chain").value;n!=="all"&&t.push({key:"chain",label:I(n)});const o=fe();o!=="all"&&t.push({key:"status",label:O(o)});const i=l("#ml-search").value.trim();i&&t.push({key:"search",label:i});const r=he();if(r.length!==D.length){const u=r.length===0?"No severity":r.map(s=>H(s)).join(", ");t.push({key:"severity",label:u})}if(t.length===0)return;const c=document.createElement("p");c.className="ml-cuts-label",c.textContent="Active cut",e.append(c);for(const u of t){const s=document.createElement("button");s.type="button",s.className="ml-button ml-button-quiet",s.dataset.clearCut=u.key,s.textContent=`Clear ${u.label}`,e.append(s)}}function De(e){if(e==="protocol"){l('input[name="protocol"][value="all"]').checked=!0,k(),C(!0);return}if(e==="chain"&&(l("#ml-chain").value="all"),e==="status"&&(l("#ml-status").value="all"),e==="search"&&(l("#ml-search").value=""),e==="severity")for(const t of w.querySelectorAll('input[name="severity"]'))t.checked=!0;k()}function E(){const e=document.getElementById("ml-slot-ready");if(!e)return;const t=re({protocol:l("#ml-protocol-name").value,chainId:l("#ml-slot-chain").value,windowId:l("#ml-slot-window").value,contact:l("#ml-contact").value,email:l("#ml-email").value,acknowledge:l("#ml-ack").checked},T.map(o=>o.id),q.map(o=>o.id)),n=["protocol","chainId","windowId","contact","email","acknowledge"].filter(o=>!t[o]).length;e.textContent=`${n} of 6 fields ready.`}function qe(){const e=["desk","ledger","scope","slot","method"],t=[...w.querySelectorAll(".ml-nav a")];let a=0;const n=r=>{for(const c of t)c.dataset.section===r?c.setAttribute("aria-current","location"):c.removeAttribute("aria-current")},o=()=>{a=0;const r=document.documentElement,c=r.scrollHeight>window.innerHeight+8,u=c&&window.scrollY+window.innerHeight>=r.scrollHeight-4,s=c?Math.max(73,Math.min(window.innerHeight*.25,220)):73,v=new Map;for(const m of e){const p=document.getElementById(m);p&&v.set(m,p.getBoundingClientRect().top)}let d=e[0]??"desk",h=Number.NEGATIVE_INFINITY;for(const m of e){const p=v.get(m);p!==void 0&&p<=s&&p>h&&(h=p,d=m)}if(u){const m=[...e].reverse().find(S=>v.has(S)),p=m===void 0?void 0:v.get(m);m!==void 0&&p!==void 0&&p>s&&(d=m)}n(d)},i=()=>{a===0&&(a=window.requestAnimationFrame(o))};o(),window.addEventListener("scroll",i,{passive:!0}),window.addEventListener("resize",i),window.addEventListener("hashchange",i)}function k(){const e=he(),t={protocolId:Q(),chainId:l("#ml-chain").value,status:fe(),severities:e,search:l("#ml-search").value},a=Ie(y,t,n=>`${Y(n.protocolId)} ${I(n.chainId)} ${H(n.severity)} ${O(n.status)}`);if(e.length===0?ae.textContent=`Showing 0 of ${y.length} findings (no severity selected).`:ae.textContent=`Showing ${a.length} of ${y.length} findings.`,Te(),M.replaceChildren(),a.length===0){const n=document.createElement("div");n.className="ml-empty";const o=document.createElement("p");o.textContent=e.length===0?"No severity selected. Enable a severity or reset filters.":"No findings match the current filters.";const i=document.createElement("button");i.type="button",i.className="ml-button ml-button-quiet",i.dataset.resetLedger="true",i.textContent="Reset filters",n.append(o,i),M.append(n);return}for(const n of a)M.append(Re(n))}function Re(e){const t=document.createElement("article");t.className="ml-finding";const a=document.createElement("div");a.className="ml-finding-top";const n=document.createElement("p");n.className="ml-finding-id",n.textContent=e.id;const o=document.createElement("p");o.className=`ml-badge ml-badge-${e.severity}`,o.textContent=H(e.severity);const i=document.createElement("p");i.className="ml-status",i.textContent=O(e.status),a.append(n,o,i);const r=document.createElement("h3");r.textContent=e.title;const c=document.createElement("p");c.textContent=e.summary;const u=document.createElement("p");u.className="ml-finding-meta",u.textContent=`${Y(e.protocolId)} · ${I(e.chainId)} · ${e.invariant} · ${e.surface}`;const s=document.createElement("button");return s.type="button",s.className="ml-button ml-button-quiet",s.dataset.finding=e.id,s.textContent=`Read note ${e.id}`,t.append(a,r,c,u,s),t}function C(e){const t=de(Ke());l("#ml-functions-out").textContent=String(t.functions),l("#ml-roles-out").textContent=String(t.roles),l("#ml-calls-out").textContent=String(t.calls);const a=`${t.selected}/4`;ne.replaceChildren();const n=document.createElement("dl");n.className="ml-metrics",n.append(f("Attack index",String(t.attack)),f("Coverage",a),f("Residual",String(t.residual)),f("Night slots",String(t.days)),f("Illustrative band",j(t.illustrativeCents)),f("Proof factor",t.proof.factorLabel));const o=document.createElement("p");o.className="ml-formula",o.textContent=Se(t);const i=document.createElement("p");i.className="ml-hint",i.textContent=`${t.days} nights at ${j(X)}/night (illustrative estimate).`,ne.append(n,o,i),e&&(Ae.textContent=Ee(t))}function f(e,t){const a=document.createElement("div"),n=document.createElement("dt");n.textContent=e;const o=document.createElement("dd");return o.textContent=t,a.append(n,o),a}function He(){Pe();const e={protocol:l("#ml-protocol-name").value,chainId:l("#ml-slot-chain").value,windowId:l("#ml-slot-window").value,contact:l("#ml-contact").value,email:l("#ml-email").value,acknowledge:l("#ml-ack").checked},t=re(e,T.map(c=>c.id),q.map(c=>c.id));if(ce(t).length>0){Oe(t),ze(t);return}const n=ke(e),o=we(e.windowId);ue.textContent=n,A.textContent="",le.replaceChildren();const i=document.createElement("p");i.textContent="Generated locally in this browser—no engagement was booked or billed.";const r=document.createElement("dl");r.className="ml-receipt",r.append(f("Protocol",e.protocol.trim().replace(/\s+/g," ")),f("Chain",I(e.chainId)),f("Window",o?`${o.label} · ${o.span}`:e.windowId),f("Contact",e.contact.trim().replace(/\s+/g," ")),f("Email",e.email.trim())),le.append(i,r),W.open||W.showModal()}function Oe(e){const t=[["protocol","ml-err-protocol"],["chainId","ml-err-chain"],["windowId","ml-err-window"],["contact","ml-err-contact"],["email","ml-err-email"],["acknowledge","ml-err-ack"]],a={protocol:"ml-protocol-name",chainId:"ml-slot-chain",windowId:"ml-slot-window",contact:"ml-contact",email:"ml-email",acknowledge:"ml-ack"};for(const[n,o]of t){const i=e[n],r=l(`#${o}`),c=l(`#${a[n]}`);i&&(r.textContent=i,c.setAttribute("aria-invalid","true"),c.setAttribute("aria-describedby",o))}me.textContent=ce(e).join(" ")}function Pe(){for(const e of["ml-err-protocol","ml-err-chain","ml-err-window","ml-err-contact","ml-err-email","ml-err-ack"])l(`#${e}`).textContent="";for(const e of["ml-protocol-name","ml-slot-chain","ml-slot-window","ml-contact","ml-email","ml-ack"]){const t=l(`#${e}`);t.removeAttribute("aria-invalid"),t.removeAttribute("aria-describedby")}me.textContent=""}function ze(e){const t=[["protocol","ml-protocol-name"],["chainId","ml-slot-chain"],["windowId","ml-slot-window"],["contact","ml-contact"],["email","ml-email"],["acknowledge","ml-ack"]];for(const[a,n]of t)if(e[a]){l(`#${n}`).focus();return}}function Ge(e){Fe.textContent=`${e.id} · ${H(e.severity)} · ${O(e.status)}`,Be.textContent=e.title,oe.replaceChildren();const t=document.createElement("p");t.textContent=e.summary;const a=document.createElement("dl");a.className="ml-receipt",a.append(f("Protocol",Y(e.protocolId)),f("Chain",I(e.chainId)),f("Invariant",e.invariant),f("Surface",e.surface),f("Mitigation",e.mitigation));const n=document.createElement("p");n.className="ml-hint",n.textContent="Sample finding for demonstration only—not a live protocol disclosure.",oe.append(t,a,n),U.open||U.showModal()}function Ke(){return{functions:G("#ml-functions",b.functions),roles:G("#ml-roles",b.roles),calls:G("#ml-calls",b.calls),valueBand:Ue(),proofMode:We(),invariants:{conservation:L("conservation"),access:L("access"),liveness:L("liveness"),oracle:L("oracle")}}}function je(e){l("#ml-functions").value=String(e.functions),l("#ml-roles").value=String(e.roles),l("#ml-calls").value=String(e.calls),l("#ml-value").value=e.valueBand;for(const t of x){const a=l(`input[name="proof"][value="${t.id}"]`);a.checked=a.value===e.proofMode}for(const t of N){const a=l(`input[name="invariant"][value="${t.id}"]`);a.checked=e.invariants[t.id]}}function he(){const e=[];for(const t of w.querySelectorAll('input[name="severity"]:checked')){const a=D.find(n=>n.id===t.value);a&&e.push(a.id)}return e}function fe(){const e=l("#ml-status").value,t=_.find(a=>a.id===e);return t?t.id:"all"}function Ue(){const e=l("#ml-value").value,t=B.find(a=>a.id===e);return t?t.id:b.valueBand}function We(){const e=w.querySelector('input[name="proof"]:checked'),t=x.find(a=>a.id===(e==null?void 0:e.value));return t?t.id:b.proofMode}function L(e){const t=w.querySelector(`input[name="invariant"][value="${e}"]`);return(t==null?void 0:t.checked)??!1}function G(e,t){const a=Number(l(e).value);return Number.isFinite(a)?a:t}function Q(){const e=w.querySelector('input[name="protocol"]:checked');return(e==null?void 0:e.value)||"all"}function Ve(e){return e.id==="ml-functions"||e.id==="ml-roles"||e.id==="ml-calls"||e.id==="ml-value"||e.name==="proof"||e.name==="invariant"}function Z(){document.documentElement.dataset.motion=$?"still":"run",V.setAttribute("aria-pressed",$?"true":"false"),V.textContent=$?"Run the trace":"Still the trace"}function l(e){const t=w.querySelector(e);if(!t)throw new Error(`Marrowline Formal is missing ${e}.`);return t}
