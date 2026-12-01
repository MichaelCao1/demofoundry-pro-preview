(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const c of r.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&a(c)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function a(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();const me=/^#([0-9a-f]{6})$/i;function z(e){const t=me.exec(e.trim()),n=t==null?void 0:t[1];return n?`#${n.toLowerCase()}`:null}function P(e){const t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4}function ne(e){const t=z(e);return t?{r:Number.parseInt(t.slice(1,3),16),g:Number.parseInt(t.slice(3,5),16),b:Number.parseInt(t.slice(5,7),16)}:null}function Z(e,t){const n=ne(e),a=ne(t);if(!n||!a)return null;const s=.2126*P(n.r)+.7152*P(n.g)+.0722*P(n.b),r=.2126*P(a.r)+.7152*P(a.g)+.0722*P(a.b),c=Math.max(s,r),h=Math.min(s,r);return(c+.05)/(h+.05)}function Q(e){return e>=7?"AAA":e>=4.5?"AA":"Fail"}function be(e){return e>=4.5?"AAA":e>=3?"AA":"Fail"}function ae(e){return`${e.toFixed(2)}:1`}const Y="Foundry Sync (Demo Brand)",ce="Synthetic fixture. Foundry Sync is a fabricated demo brand. No network request is sent from this sheet.",te="https://ci.foundry-sync.invalid/v1/dry-run",ge=[{id:"paper",cssName:"paper",hex:"#f8f8f6",role:"Press sheet ground"},{id:"ink",cssName:"ink",hex:"#111111",role:"Primary text and rules"},{id:"lime",cssName:"lime",hex:"#c8ff2e",role:"Acid fill for marks and actions"},{id:"mute",cssName:"mute",hex:"#3a3a36",role:"Secondary index text"},{id:"rule",cssName:"rule",hex:"#d5d5d0",role:"Hairline on the sheet, not for text"},{id:"card",cssName:"card",hex:"#ffffff",role:"Raised tile surface"}],de=[{id:"1.125",label:"1.125",name:"Major second"},{id:"1.200",label:"1.200",name:"Minor third"},{id:"1.250",label:"1.250",name:"Major third"},{id:"1.333",label:"1.333",name:"Perfect fourth"}],ve=[0,2,4,8,16],xe=[{id:4,label:"4px base"},{id:8,label:"8px base"}],H=[{id:"helvetica",label:"Source Sans 3",stack:'"Source Sans 3", "Helvetica Neue", Arial, sans-serif'},{id:"system",label:"System UI",stack:"system-ui, sans-serif"}],G=[{id:"ui",label:"IBM Plex Mono",stack:'"IBM Plex Mono", ui-monospace, "SFMono-Regular", Menlo, monospace'},{id:"courier",label:"Courier",stack:'"Courier New", Courier, monospace'}],ue=[{id:"ink-paper",fg:"ink",bg:"paper",label:"Ink on paper",use:"Body copy",textIntent:!0},{id:"mute-paper",fg:"mute",bg:"paper",label:"Mute on paper",use:"Index labels",textIntent:!0},{id:"ink-lime",fg:"ink",bg:"lime",label:"Ink on lime",use:"Action fill",textIntent:!0},{id:"paper-ink",fg:"paper",bg:"ink",label:"Paper on ink",use:"Inverse tile",textIntent:!0},{id:"rule-paper",fg:"rule",bg:"paper",label:"Rule on paper",use:"Hairline, not text",textIntent:!1}],j=[{id:"FS-1842",target:"CSS variables",result:"pass",seconds:41,note:"Sheet FS-1842 matched the CSS target. The clock time is a fixture, not a live build."},{id:"FS-1841",target:"JSON tokens",result:"pass",seconds:38,note:"Sheet FS-1841 wrote the JSON token file. The clock time is a fixture, not a live build."},{id:"FS-1840",target:"Tailwind v4 theme",result:"hold",seconds:62,note:"Sheet FS-1840 waited for a human to proof the lime fill. This hold is a fixture, not a live incident."}],R=[{id:"css",label:"CSS variables",tabId:"tab-css",panelId:"panel-css",outId:"out-css"},{id:"json",label:"JSON tokens",tabId:"tab-json",panelId:"panel-json",outId:"out-json"},{id:"tw",label:"Tailwind v4",tabId:"tab-tw",panelId:"panel-tw",outId:"out-tw"}];function pe(){return{colors:ge.map(e=>({...e})),radiusPx:0,spaceBase:4,scaleRatio:"1.250",displayFontId:"helvetica",bodyFontId:"helvetica",monoFontId:"ui"}}function _(e,t){return e.colors.find(n=>n.id===t)}function $e(e){return e==="1.125"||e==="1.200"||e==="1.250"||e==="1.333"}function Se(e){return e===0||e===2||e===4||e===8||e===16}function ke(e){return e===4||e===8}function ie(e){return e==="helvetica"||e==="system"}function Ie(e){return e==="ui"||e==="courier"}function fe(e){var t;return((t=de.find(n=>n.id===e))==null?void 0:t.name)??"Major third"}const Ee={"1.125":1.125,"1.200":1.2,"1.250":1.25,"1.333":1.333},X=[1,2,3,4,6,8],we=/^[a-z][a-z0-9-]*$/;function K(e){const t=Ee[e],n=a=>Math.round(16*t**a);return{body:16,title:n(1),display:n(2),poster:n(3)}}function V(e){return X.map(t=>e*t)}function C(e,t){var a,s,r,c;if(t==="mono")return((a=G.find(h=>h.id===e.monoFontId))==null?void 0:a.stack)??((s=G[0])==null?void 0:s.stack)??"monospace";const n=t==="display"?e.displayFontId:e.bodyFontId;return((r=H.find(h=>h.id===n))==null?void 0:r.stack)??((c=H[0])==null?void 0:c.stack)??"sans-serif"}function Ae(e){return z(e)??"#111111"}function Ne(e){return e.replace(/\*\//g,"").replace(/[\r\n]+/g," ").trim().slice(0,72)}function W(e){return e.colors.filter(t=>we.test(t.cssName)).map(t=>({cssName:t.cssName,hex:Ae(t.hex),role:t.role.replace(/\s+/g," ").trim().slice(0,80)}))}function he(e){const t={};for(const s of W(e)){const r={$type:"color",$value:s.hex};s.role&&(r.$description=s.role),t[s.cssName]=r}const n={};V(e.spaceBase).forEach((s,r)=>{const c=X[r];c!==void 0&&(n[String(c)]={$type:"dimension",$value:`${s}px`})});const a=K(e.scaleRatio);return{brand:Y,disclosure:ce,color:t,radius:{studio:{$type:"dimension",$value:`${e.radiusPx}px`}},space:n,font:{display:{$type:"fontFamily",$value:C(e,"display")},body:{$type:"fontFamily",$value:C(e,"body")},mono:{$type:"fontFamily",$value:C(e,"mono")}},type:{ratio:{$type:"number",$value:e.scaleRatio},body:{$type:"dimension",$value:`${a.body}px`},title:{$type:"dimension",$value:`${a.title}px`},display:{$type:"dimension",$value:`${a.display}px`},poster:{$type:"dimension",$value:`${a.poster}px`}}}}function Fe(e){return JSON.stringify(he(e),null,2)}function ye(e){const t=["/**",` * ${Y}`," * Synthetic token sheet. Not a live design system."," */",":root {"];for(const a of W(e)){const s=Ne(a.role);s&&t.push(`  /* ${s} */`),t.push(`  --color-${a.cssName}: ${a.hex};`)}t.push(`  --radius-studio: ${e.radiusPx}px;`),V(e.spaceBase).forEach((a,s)=>{const r=X[s];r!==void 0&&t.push(`  --space-${r}: ${a}px;`)});const n=K(e.scaleRatio);return t.push(`  --font-display: ${C(e,"display")};`),t.push(`  --font-body: ${C(e,"body")};`),t.push(`  --font-mono: ${C(e,"mono")};`),t.push(`  --type-ratio: ${e.scaleRatio};`),t.push(`  --type-body: ${n.body}px;`),t.push(`  --type-title: ${n.title}px;`),t.push(`  --type-display: ${n.display}px;`),t.push(`  --type-poster: ${n.poster}px;`),t.push("}"),t.join(`
`)}function Be(e){const t=["/**",` * ${Y}`," * Tailwind v4 @theme fixture. Not affiliated with Tailwind Labs."," */","@theme {"];for(const a of W(e))t.push(`  --color-${a.cssName}: ${a.hex};`);const n=K(e.scaleRatio);return t.push(`  --radius-studio: ${e.radiusPx}px;`),V(e.spaceBase).forEach((a,s)=>{const r=X[s];r!==void 0&&t.push(`  --space-${r}: ${a}px;`)}),t.push(`  --text-body: ${n.body}px;`),t.push(`  --text-title: ${n.title}px;`),t.push(`  --text-display: ${n.display}px;`),t.push(`  --font-display: ${C(e,"display")};`),t.push(`  --font-body: ${C(e,"body")};`),t.push(`  --font-mono: ${C(e,"mono")};`),t.push("}"),t.join(`
`)}function ee(e,t){return t==="css"?ye(e):t==="json"?Fe(e):Be(e)}function Ce(e){let t=5381;for(let n=0;n<e.length;n+=1)t=Math.imul(t,33)^e.charCodeAt(n),t>>>=0;return t.toString(16).padStart(8,"0")}function Le(e){var n,a;const t=ye(e);return JSON.stringify({schema:"foundry-sync.dry-run.v1",brand:Y,disclosure:ce,endpoint:te,fixtureChecksum:Ce(t),checksumNote:"Non-cryptographic fixture checksum of the CSS target. Not a signature.",colorCount:W(e).length,scaleRatio:e.scaleRatio,radiusPx:e.radiusPx,spaceBase:e.spaceBase,inkOnPaper:Z(((n=e.colors.find(s=>s.id==="ink"))==null?void 0:n.hex)??"",((a=e.colors.find(s=>s.id==="paper"))==null?void 0:a.hex)??""),targets:["css-variables","json-tokens","tailwind-v4-theme"],tokens:he(e)},null,2)}function oe(e,t){var n,a;return e==="mono"?((n=G.find(s=>s.id===t))==null?void 0:n.label)??"UI monospace":((a=H.find(s=>s.id===t))==null?void 0:a.label)??"Source Sans 3"}function Re(e,t){let n=!1;const a=p=>{const $=e.getBoundingClientRect();return p.clientX<$.left||p.clientX>$.right||p.clientY<$.top||p.clientY>$.bottom};let s=!1,r=!1;const c=p=>{const $=e;if(!($ instanceof HTMLElement))return!1;const v=p.target;if(v instanceof Node&&$.contains(v)&&v!==$)return!1;const F=$.getBoundingClientRect(),O=p.clientX<F.left||p.clientX>F.right||p.clientY<F.top||p.clientY>F.bottom;return v===$?O:O||v===e||v instanceof Node&&e.contains(v)&&!$.contains(v)},h=()=>{window.setTimeout(()=>{e.isConnected&&e.open&&e.close()},0)},k=p=>{n=a(p),s=!0,r=c(p)},N=p=>{n&&a(p)&&h()},w=p=>{if(p.detail===0){s=!1,r=!1;return}const $=c(p),v=s,F=s&&!r;s=!1,r=!1,!F&&(!$||v||h())};return(!e.hasAttribute("closedby")||e.getAttribute("closedby")==="any")&&(e.setAttribute("closedby","closerequest"),"closedBy"in e&&(e.closedBy="closerequest")),e.addEventListener("pointerdown",k),e.addEventListener("pointerup",N),e.addEventListener("click",w),()=>{e.removeEventListener("pointerdown",k),e.removeEventListener("pointerup",N),e.removeEventListener("click",w)}}function m(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function Te(e){return e.colors.map(t=>{const n=m(t.id),a=m(t.cssName);return`<div class="fs-token">
        <span class="fs-swatch" id="swatch-${n}" style="background:${m(t.hex)}"></span>
        <span class="fs-token-name">${a}</span>
        <span class="fs-mini fs-mini-role">Role</span>
        <input id="role-${n}" data-role-for="${n}" type="text" maxlength="80" autocomplete="off" spellcheck="false" aria-label="Role for ${a}" value="${m(t.role)}" />
        <span class="fs-mini fs-mini-hex">Hex</span>
        <input id="hex-${n}" data-hex-for="${n}" type="text" maxlength="7" autocomplete="off" spellcheck="false" autocapitalize="off" aria-label="Hex for ${a}" aria-describedby="hint-${n}" value="${m(t.hex)}" />
        <input id="picker-${n}" data-picker-for="${n}" type="color" aria-label="Color picker for ${a}" value="${m(t.hex)}" />
        <p class="fs-hint" id="hint-${n}" hidden>Enter a 6-digit hex color such as #111111.</p>
      </div>`}).join("")}function Oe(e){return de.map(t=>{const n=t.id===e.scaleRatio?" checked":"";return`<label class="fs-ratio">
      <input type="radio" name="ratio" value="${t.id}"${n} />
      <span>${t.label}</span>
    </label>`}).join("")}function D(e,t){return e.map(n=>{const a=n.value===t?" selected":"";return`<option value="${m(n.value)}"${a}>${m(n.label)}</option>`}).join("")}function Pe(e){const t=j[0],n=R.map((s,r)=>{const c=r===0;return`<button type="button" class="fs-tab" role="tab" id="${s.tabId}" aria-controls="${s.panelId}" aria-selected="${c?"true":"false"}" tabindex="${c?"0":"-1"}">${m(s.label)}</button>`}).join(""),a=R.map((s,r)=>{const c=r===0?"":" hidden";return`<div role="tabpanel" class="fs-panel" id="${s.panelId}" aria-labelledby="${s.tabId}"${c}>
      <pre id="${s.outId}" class="fs-pre" tabindex="0" aria-label="${m(s.label)} output"></pre>
    </div>`}).join("");return`<p class="fs-disclosure" role="note">Demo disclosure · Fabricated fixtures. Nothing on this page is billed.</p>
<div class="fs-shell">
  <header class="fs-mast">
    <div class="fs-brand">
      <svg class="fs-mark" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
        <rect x="1" y="1" width="12" height="30" fill="currentColor"></rect>
        <rect x="17" y="1" width="14" height="14" fill="currentColor"></rect>
        <rect x="17" y="17" width="14" height="14" fill="#C8FF2E"></rect>
      </svg>
      <div>
        <p class="fs-word">Foundry Sync</p>
        <p class="fs-sub">Token compiler · Sheet FS-01 · Light</p>
      </div>
    </div>
    <div class="fs-mast-actions">
      <button type="button" class="fs-button fs-button--ghost" id="grid-toggle" aria-pressed="false">Alignment marks</button>
      <button type="button" class="fs-button fs-button--ghost" id="reset-sheet">Reset sheet</button>
    </div>
  </header>
  <nav class="fs-index-nav" aria-label="Sheet sections">
    <a href="#studio" aria-current="location"><span>01</span> Studio</a>
    <a href="#proof"><span>02</span> Live proof</a>
    <a href="#color"><span>03</span> Color</a>
    <a href="#measure"><span>04</span> Measure</a>
    <a href="#pairs"><span>05</span> Contrast</a>
    <a href="#compiler"><span>06</span> Compilers</a>
    <a href="#dispatch"><span>07</span> Dispatch</a>
    <a href="#runs"><span>08</span> Run tape</a>
    <a href="#targets"><span>09</span> Targets</a>
  </nav>
  <main>
    <div class="fs-bento" id="bento">
      <section class="fs-tile span-8" id="studio">
        <p class="fs-kicker"><span class="fs-index">01</span> Studio</p>
        <h1 id="studio-heading" tabindex="-1">One grid. Three compilers.</h1>
        <p class="fs-lede">Foundry Sync keeps a single sheet for color, type, radius, and space, then prints CSS custom properties, a JSON token file, and a Tailwind v4 @theme block. Edit the sheet. The compilers follow.</p>
        <dl class="fs-facts">
          <div><dt>Assets</dt><dd>Inline SVG. Source Sans 3 and IBM Plex Mono are self-hosted.</dd></div>
          <div><dt>Checkout</dt><dd>None. This sheet does not bill.</dd></div>
          <div><dt>Network</dt><dd>The dry-run stays in the browser.</dd></div>
        </dl>
      </section>
      <section class="fs-tile fs-tile--lime span-4" id="proof" aria-labelledby="proof-heading">
        <h2 id="proof-heading" class="fs-kicker"><span class="fs-index">02</span> Live proof</h2>
        <p class="fs-stat-label">Ink on paper</p>
        <p id="stat-ratio" class="fs-stat">17.76</p>
        <p id="stat-grade" class="fs-stat-grade">AAA normal</p>
        <dl class="fs-stat-list">
          <div><dt>Scale</dt><dd id="stat-scale">${m(e.scaleRatio)}</dd></div>
          <div><dt>Radius</dt><dd id="stat-radius">${e.radiusPx}px</dd></div>
          <div><dt>Space</dt><dd id="stat-space">${e.spaceBase}px base</dd></div>
        </dl>
      </section>
      <section class="fs-tile span-7" id="color" aria-labelledby="color-heading">
        <h2 id="color-heading" class="fs-kicker"><span class="fs-index">03</span> Color sheet</h2>
        <p class="fs-copy">Six colors define the press sheet. Hex values must be six digits. Roles travel into the JSON file as descriptions. The workbench chrome stays on the press defaults so an edit cannot make this studio unreadable.</p>
        <div class="fs-token fs-token-head" aria-hidden="true">
          <span class="fs-swatch fs-swatch--blank"></span>
          <span class="fs-token-name">Token</span>
          <span>Role</span>
          <span>Hex</span>
          <span>Pick</span>
        </div>
        ${Te(e)}
      </section>
      <section class="fs-tile span-5" id="measure" aria-labelledby="measure-heading">
        <h2 id="measure-heading" class="fs-kicker"><span class="fs-index">04</span> Measure</h2>
        <fieldset>
          <legend>Type scale ratio</legend>
          <div class="fs-ratios">${Oe(e)}</div>
          <p id="ratio-name" class="fs-caption">${m(fe(e.scaleRatio))}. Body stays at 16px.</p>
        </fieldset>
        <div class="fs-field-row">
          <label class="fs-field" for="radius-select">Radius
            <select id="radius-select">${D(ve.map(s=>({value:String(s),label:`${s}px`})),String(e.radiusPx))}</select>
          </label>
          <label class="fs-field" for="space-select">Space base
            <select id="space-select">${D(xe.map(s=>({value:String(s.id),label:s.label})),String(e.spaceBase))}</select>
          </label>
        </div>
        <label class="fs-field" for="display-font">Display font
          <select id="display-font">${D(H.map(s=>({value:s.id,label:s.label})),e.displayFontId)}</select>
        </label>
        <label class="fs-field" for="body-font">Body font
          <select id="body-font">${D(H.map(s=>({value:s.id,label:s.label})),e.bodyFontId)}</select>
        </label>
        <label class="fs-field" for="mono-font">Mono font
          <select id="mono-font">${D(G.map(s=>({value:s.id,label:s.label})),e.monoFontId)}</select>
        </label>
        <div class="fs-specimen" aria-label="Type specimen">
          <p id="specimen-poster" class="fs-specimen-poster">Grids hold the argument.</p>
          <p id="specimen-display">Foundry Sync press sheet</p>
          <p id="specimen-title">Color, type, radius, space</p>
          <p id="specimen-body">Body copy stays at 16 pixels. The ratio changes the steps above it.</p>
        </div>
        <p id="specimen-caption" class="fs-caption"></p>
        <div id="radius-specimen" class="fs-radius">Radius ${e.radiusPx}px</div>
        <div id="space-scale" class="fs-spaces"></div>
      </section>
      <section class="fs-tile span-4" id="pairs" aria-labelledby="pairs-heading">
        <h2 id="pairs-heading" class="fs-kicker"><span class="fs-index">05</span> Contrast pairs</h2>
        <p class="fs-copy">Grades use the WCAG relative luminance formula. A hairline may fail on purpose.</p>
        <p id="pair-count" class="fs-caption"></p>
        <button type="button" class="fs-button fs-button--ghost" id="failing-only" aria-pressed="false">Failing text pairs only</button>
        <div id="pair-list">
          ${ue.map(s=>`<article class="fs-pair" id="pair-${m(s.id)}" data-text-intent="${s.textIntent?"true":"false"}">
              <span class="fs-pair-chips" aria-hidden="true"><i id="pair-${m(s.id)}-fg"></i><i id="pair-${m(s.id)}-bg"></i></span>
              <div class="fs-pair-copy">
                <h3>${m(s.label)}</h3>
                <p id="pair-${m(s.id)}-meta">${m(s.use)}</p>
              </div>
            </article>`).join("")}
        </div>
        <div id="proof-empty" class="fs-empty" hidden>
          <p class="fs-caption">No text pair is under AA for normal text.</p>
          <button type="button" class="fs-button fs-button--ghost" id="show-all-pairs">Show all pairs</button>
        </div>
      </section>
      <section class="fs-tile span-8" id="compiler" aria-labelledby="compiler-heading">
        <h2 id="compiler-heading" class="fs-kicker"><span class="fs-index">06</span> Compilers</h2>
        <p class="fs-copy">Tailwind v4 is a format target in this fixture. Foundry Sync is not affiliated with Tailwind Labs. Arrow keys move the target when a tab is focused.</p>
        <p class="fs-keys"><kbd>Left</kbd> <kbd>Right</kbd> <kbd>Home</kbd> <kbd>End</kbd> move the compiler while a tab is focused.</p>
        <div class="fs-tabs" id="compiler-tabs" role="tablist" aria-label="Compiler target">${n}</div>
        ${a}
        <div class="fs-compiler-bar">
          <button type="button" class="fs-button" id="copy-output">Copy output</button>
          <p id="compiler-meta" class="fs-caption"></p>
          <p id="studio-status" class="fs-status" role="status"></p>
        </div>
      </section>
      <section class="fs-tile fs-tile--ink span-4" id="dispatch" aria-labelledby="dispatch-heading">
        <h2 id="dispatch-heading" class="fs-kicker"><span class="fs-index">07</span> Dispatch</h2>
        <p class="fs-copy">Open a dry-run of the token payload. The address uses the reserved .invalid host. Foundry Sync does not open a socket.</p>
        <button type="button" class="fs-button" id="open-dry-run">Open dry-run</button>
      </section>
      <section class="fs-tile span-8" id="runs" aria-labelledby="runs-heading">
        <h2 id="runs-heading" class="fs-kicker"><span class="fs-index">08</span> Run tape</h2>
        <p class="fs-copy">Three fabricated compiler runs. Selecting a row shows its fixture note. Nothing here is a live incident or a service level. Up and down move the selected run.</p>
        <div class="fs-runs">
          ${j.map(s=>{const r=s.id===(t==null?void 0:t.id);return`<button type="button" class="fs-run" data-run="${m(s.id)}" aria-pressed="${r?"true":"false"}">
              <span class="fs-run-id">${m(s.id)}</span>
              <span class="fs-run-target">${m(s.target)}</span>
              <span class="fs-run-result" data-result="${s.result}">${s.result}</span>
              <span class="fs-run-time">${s.seconds}s</span>
            </button>`}).join("")}
        </div>
        <p id="run-note" class="fs-caption">${m((t==null?void 0:t.note)??"")}</p>
      </section>
      <section class="fs-tile span-12" id="targets" aria-labelledby="targets-heading">
        <h2 id="targets-heading" class="fs-kicker"><span class="fs-index">09</span> Targets</h2>
        <div class="fs-matrix">
          <button type="button" class="fs-matrix-card" data-open-target="css">
            <span class="fs-kicker">Stylesheet</span>
            <strong>CSS variables</strong>
            <span>Custom properties for a static site that does not import a framework.</span>
          </button>
          <button type="button" class="fs-matrix-card" data-open-target="json">
            <span class="fs-kicker">Token file</span>
            <strong>JSON tokens</strong>
            <span>A documented handoff for native and docs. Descriptions come from the role fields.</span>
          </button>
          <button type="button" class="fs-matrix-card" data-open-target="tw">
            <span class="fs-kicker">Theme block</span>
            <strong>Tailwind v4</strong>
            <span>An @theme fixture. It is a format, not a claim of affiliation.</span>
          </button>
        </div>
      </section>
    </div>
  
<div class="demo-disclosure-note">Foundry Sync is a fabricated demo brand. Token values, pipeline runs, and the webhook address are synthetic fixtures. This page does not send a request and does not take payment.</div>
</main>
  <footer class="fs-footer">
    <p>Foundry Sync (Demo Brand). Synthetic fixtures. Archetype D, Swiss bento, vite-ts.</p>
    <p>No payment is collected here. Catalog licensing for this template is simulated outside the sheet.</p>
    <p><a href="#studio">Back to the studio</a></p>
  </footer>
</div>
<dialog id="dry-run-dialog" class="fs-dialog" closedby="closerequest" aria-labelledby="dry-run-title">
  <div class="fs-dialog-head">
    <h2 id="dry-run-title" tabindex="-1">Webhook dry-run</h2>
    <button type="button" class="fs-button fs-button--ghost" id="dry-run-close">Close</button>
  </div>
  <div class="fs-dialog-body">
    <p>This payload is addressed to a reserved .invalid host. Simulate dispatch writes a status line and does not call fetch.</p>
    <p class="fs-endpoint"><span>Endpoint</span> ${m(te)}</p>
    <pre id="dry-run-payload" class="fs-pre" tabindex="0" aria-label="Dry-run payload"></pre>
    <div class="fs-compiler-bar">
      <button type="button" class="fs-button" id="dry-run-simulate">Simulate dispatch</button>
      <button type="button" class="fs-button fs-button--ghost" id="dry-run-copy">Copy payload</button>
    </div>
    <p id="dry-run-status" class="fs-status" role="status"></p>
  </div>
</dialog>`}function Me(e,t,n){if(t<=0)return null;switch(n){case"ArrowRight":return(e+1)%t;case"ArrowLeft":return(e-1+t)%t;case"Home":return 0;case"End":return t-1;default:return null}}const se=document.querySelector("#app");if(!se)throw new Error("Foundry Sync mount node #app is missing.");const l=pe();var le;const y={target:"css",failingOnly:!1,grid:!1,activeRun:((le=j[0])==null?void 0:le.id)??"FS-1842"};let U=null;se.innerHTML=Pe(l);qe(se);x();function qe(e){var c,h,k,N,w,p,$,v,F,O,d,S,I,E,M,q;for(const i of l.colors){const o=i.id,f=e.querySelector(`[data-hex-for="${o}"]`),u=e.querySelector(`[data-picker-for="${o}"]`),b=e.querySelector(`[data-role-for="${o}"]`),A=()=>l.colors.find(B=>B.id===o);f==null||f.addEventListener("input",()=>{const B=A();if(!B)return;const L=z(f.value),T=document.getElementById(`hint-${o}`);if(!L){f.setAttribute("aria-invalid","true"),T==null||T.removeAttribute("hidden");return}f.removeAttribute("aria-invalid"),T==null||T.setAttribute("hidden",""),B.hex=L,f.value!==L&&(f.value=L),u&&u.value!==L&&(u.value=L),x()}),u==null||u.addEventListener("input",()=>{var T;const B=A(),L=z(u.value);!B||!L||(B.hex=L,f&&(f.value=L,f.removeAttribute("aria-invalid")),(T=document.getElementById(`hint-${o}`))==null||T.setAttribute("hidden",""),x())}),b==null||b.addEventListener("input",()=>{const B=A();B&&(B.role=b.value.slice(0,80),x())})}e.querySelectorAll('input[name="ratio"]').forEach(i=>{i.addEventListener("change",()=>{i.checked&&$e(i.value)&&(l.scaleRatio=i.value,x())})}),(c=e.querySelector("#radius-select"))==null||c.addEventListener("change",i=>{const o=Number(i.target.value);Se(o)&&(l.radiusPx=o,x())}),(h=e.querySelector("#space-select"))==null||h.addEventListener("change",i=>{const o=Number(i.target.value);ke(o)&&(l.spaceBase=o,x())}),(k=e.querySelector("#display-font"))==null||k.addEventListener("change",i=>{const o=i.target.value;ie(o)&&(l.displayFontId=o,x())}),(N=e.querySelector("#body-font"))==null||N.addEventListener("change",i=>{const o=i.target.value;ie(o)&&(l.bodyFontId=o,x())}),(w=e.querySelector("#mono-font"))==null||w.addEventListener("change",i=>{const o=i.target.value;Ie(o)&&(l.monoFontId=o,x())}),(p=e.querySelector("#grid-toggle"))==null||p.addEventListener("click",()=>{y.grid=!y.grid,x()}),($=e.querySelector("#reset-sheet"))==null||$.addEventListener("click",()=>{const i=pe();l.colors.splice(0,l.colors.length,...i.colors),l.radiusPx=i.radiusPx,l.spaceBase=i.spaceBase,l.scaleRatio=i.scaleRatio,l.displayFontId=i.displayFontId,l.bodyFontId=i.bodyFontId,l.monoFontId=i.monoFontId,De(e),x(),g("studio-status","Press sheet restored to the Foundry Sync defaults. Nothing was uploaded.")}),(v=e.querySelector("#failing-only"))==null||v.addEventListener("click",()=>{y.failingOnly=!y.failingOnly,x()}),(F=e.querySelector("#show-all-pairs"))==null||F.addEventListener("click",()=>{y.failingOnly=!1,x()}),(O=e.querySelector("#copy-output"))==null||O.addEventListener("click",()=>{var o;const i=((o=R.find(f=>f.id===y.target))==null?void 0:o.label)??"compiler output";re(ee(l,y.target),"studio-status",`Copied the ${i}. Nothing was uploaded.`)});const t=e.querySelector("#compiler-tabs");t==null||t.addEventListener("keydown",i=>{var b;if(!(i instanceof KeyboardEvent))return;const o=R.findIndex(A=>A.id===y.target),f=Me(o<0?0:o,R.length,i.key);if(f===null)return;const u=R[f];u&&(i.preventDefault(),y.target=u.id,x(),(b=document.getElementById(u.tabId))==null||b.focus())});for(const i of R)(d=document.getElementById(i.tabId))==null||d.addEventListener("click",()=>{y.target=i.id,x()});e.querySelectorAll("[data-open-target]").forEach(i=>{i.addEventListener("click",()=>{var u,b;const o=i.dataset.openTarget;if(o!=="css"&&o!=="json"&&o!=="tw")return;y.target=o,x(),(u=document.getElementById("compiler"))==null||u.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});const f=R.find(A=>A.id===o);f&&((b=document.getElementById(f.tabId))==null||b.focus())})}),e.querySelectorAll("[data-run]").forEach(i=>{i.addEventListener("click",()=>{const o=i.dataset.run;o&&(y.activeRun=o,x())})}),(S=e.querySelector(".fs-runs"))==null||S.addEventListener("keydown",i=>{if(!(i instanceof KeyboardEvent))return;const o=[...e.querySelectorAll("[data-run]")],f=o.findIndex(B=>B.dataset.run===y.activeRun),u=o.length-1;let b=f<0?0:f;if(i.key==="ArrowDown")b=Math.min(u,b+1);else if(i.key==="ArrowUp")b=Math.max(0,b-1);else if(i.key==="Home")b=0;else if(i.key==="End")b=u;else return;const A=o[b];A!=null&&A.dataset.run&&(i.preventDefault(),y.activeRun=A.dataset.run,x(),A.focus())});const n=document.getElementById("dry-run-dialog");if(!(n instanceof HTMLDialogElement))throw new Error("Foundry Sync dry-run dialog is missing.");Re(n),(I=e.querySelector("#open-dry-run"))==null||I.addEventListener("click",()=>{var o;U=document.getElementById("open-dry-run"),g("dry-run-status",""),n.showModal(),(o=document.getElementById("dry-run-title"))==null||o.focus()}),(E=document.getElementById("dry-run-close"))==null||E.addEventListener("click",()=>{window.setTimeout(()=>{n.isConnected&&n.open&&n.close()},0)}),n.addEventListener("close",()=>{U==null||U.focus()}),(M=document.getElementById("dry-run-simulate"))==null||M.addEventListener("click",()=>{g("dry-run-status",`Simulated dispatch to ${te}. No request left this browser.`)}),(q=document.getElementById("dry-run-copy"))==null||q.addEventListener("click",()=>{var o;const i=((o=document.getElementById("dry-run-payload"))==null?void 0:o.textContent)??"";re(i,"dry-run-status","Copied the dry-run payload. Nothing was uploaded.")});const a=["studio","proof","color","measure","pairs","compiler","dispatch","runs","targets"],s=new Map,r=new IntersectionObserver(i=>{for(const u of i)s.set(u.target.id,u.isIntersecting?u.intersectionRatio:0);let o=a[0]??"studio",f=0;for(const u of a){const b=s.get(u)??0;b>f&&(o=u,f=b)}f<=0||e.querySelectorAll(".fs-index-nav a").forEach(u=>{u.getAttribute("href")===`#${o}`?u.setAttribute("aria-current","location"):u.removeAttribute("aria-current")})},{rootMargin:"-8% 0px -55% 0px",threshold:[0,.15,.35,.6]});for(const i of a){const o=document.getElementById(i);o&&r.observe(o)}}function De(e){var h;for(const k of l.colors){const N=e.querySelector(`[data-role-for="${k.id}"]`),w=e.querySelector(`[data-hex-for="${k.id}"]`),p=e.querySelector(`[data-picker-for="${k.id}"]`);N&&(N.value=k.role),w&&(w.value=k.hex,w.removeAttribute("aria-invalid")),p&&(p.value=k.hex),(h=document.getElementById(`hint-${k.id}`))==null||h.setAttribute("hidden","")}const t=e.querySelector(`input[name="ratio"][value="${l.scaleRatio}"]`);t&&(t.checked=!0);const n=e.querySelector("#radius-select");n&&(n.value=String(l.radiusPx));const a=e.querySelector("#space-select");a&&(a.value=String(l.spaceBase));const s=e.querySelector("#display-font");s&&(s.value=l.displayFontId);const r=e.querySelector("#body-font");r&&(r.value=l.bodyFontId);const c=e.querySelector("#mono-font");c&&(c.value=l.monoFontId)}function x(){var F,O;for(const d of R){g(d.outId,ee(l,d.id));const S=d.id===y.target,I=document.getElementById(d.tabId),E=document.getElementById(d.panelId);I==null||I.setAttribute("aria-selected",S?"true":"false"),I==null||I.setAttribute("tabindex",S?"0":"-1"),E==null||E.toggleAttribute("hidden",!S)}g("dry-run-payload",Le(l));for(const d of l.colors){const S=document.getElementById(`swatch-${d.id}`);S instanceof HTMLElement&&(S.style.backgroundColor=d.hex)}const e=K(l.scaleRatio),t=C(l,"display"),n=C(l,"body");J("specimen-poster",e.poster,t),J("specimen-display",e.display,t),J("specimen-title",e.title,n),J("specimen-body",e.body,n),g("specimen-caption",`${e.poster} / ${e.display} / ${e.title} / ${e.body}px · ${oe("display",l.displayFontId)} · ${oe("mono",l.monoFontId)}`),g("ratio-name",`${fe(l.scaleRatio)}. Body stays at 16px.`);const a=document.getElementById("radius-specimen");a instanceof HTMLElement&&(a.style.borderRadius=`${l.radiusPx}px`,a.textContent=`Radius ${l.radiusPx}px`),He();const s=_(l,"ink"),r=_(l,"paper"),c=s&&r?Z(s.hex,r.hex):null;g("stat-ratio",c===null?"—":c.toFixed(2)),g("stat-grade",c===null?"Unreadable pair":`${Q(c)} normal`),g("stat-scale",l.scaleRatio),g("stat-radius",`${l.radiusPx}px`),g("stat-space",`${l.spaceBase}px base`);let h=0;for(const d of ue){const S=_(l,d.fg),I=_(l,d.bg),E=S&&I?Z(S.hex,I.hex):null,M=document.getElementById(`pair-${d.id}-fg`),q=document.getElementById(`pair-${d.id}-bg`);M instanceof HTMLElement&&S&&(M.style.backgroundColor=S.hex),q instanceof HTMLElement&&I&&(q.style.backgroundColor=I.hex);const i=d.textIntent&&(E===null||Q(E)==="Fail");i&&(h+=1);const o=document.getElementById(`pair-${d.id}`);o&&(o.hidden=y.failingOnly&&!i),E===null?g(`pair-${d.id}-meta`,`${d.use}. Enter a 6-digit hex on both colors.`):d.textIntent?g(`pair-${d.id}-meta`,`${ae(E)} · ${Q(E)} normal · ${be(E)} large · ${d.use}`):g(`pair-${d.id}-meta`,`${ae(E)} · Not used for text · ${d.use}`)}const k=document.getElementById("proof-empty");k&&(k.hidden=!(y.failingOnly&&h===0)),g("pair-count",h===0?"No text pair fails AA for normal text.":`${h} text ${h===1?"pair fails":"pairs fail"} AA for normal text.`);const N=document.getElementById("grid-toggle");N&&(N.setAttribute("aria-pressed",y.grid?"true":"false"),N.textContent=y.grid?"Hide marks":"Alignment marks"),(F=document.getElementById("bento"))==null||F.classList.toggle("is-grid",y.grid);const w=document.getElementById("failing-only");w&&(w.setAttribute("aria-pressed",y.failingOnly?"true":"false"),w.textContent=y.failingOnly?"Show all pairs":`Failing text pairs only (${h})`);const p=ee(l,y.target),$=((O=R.find(d=>d.id===y.target))==null?void 0:O.label)??"Output";g("compiler-meta",`${$} · ${p.split(`
`).length} lines`);const v=j.find(d=>d.id===y.activeRun)??j[0];document.querySelectorAll("[data-run]").forEach(d=>{const S=d.dataset.run===(v==null?void 0:v.id);d.setAttribute("aria-pressed",S?"true":"false"),d.tabIndex=S?0:-1}),v&&g("run-note",v.note)}function He(){const e=document.getElementById("space-scale");if(!e)return;const t=V(l.spaceBase),n=t[t.length-1]??1;e.replaceChildren(...t.map(a=>{const s=document.createElement("div");s.className="fs-space-row";const r=document.createElement("span");r.textContent=`${a}px`;const c=document.createElement("span");c.className="fs-space-track";const h=document.createElement("span");return h.className="fs-space-bar",h.style.width=`${Math.max(8,a/n*100)}%`,c.append(h),s.append(r,c),s}))}function J(e,t,n){const a=document.getElementById(e);a instanceof HTMLElement&&(a.style.fontSize=`${t}px`,a.style.fontFamily=n)}function g(e,t){const n=document.getElementById(e);n&&(n.textContent=t)}async function re(e,t,n){var a;try{if(!((a=navigator.clipboard)!=null&&a.writeText))throw new Error("Clipboard API unavailable");await navigator.clipboard.writeText(e),g(t,n)}catch{g(t,"Clipboard access was blocked. Select the text and copy it manually.")}}
