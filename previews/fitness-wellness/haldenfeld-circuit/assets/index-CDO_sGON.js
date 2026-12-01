(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function a(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(s){if(s.ep)return;s.ep=!0;const i=a(s);fetch(s.href,i)}})();const S=[{id:"HF-11",day:"mon",start:"06:10",end:"07:00",title:"Bar Path A",modality:"strength",zone:4,thermal:"none",minutes:50,room:"Gauge Hall",lead:"I. Maren",places:12,note:"Five sets of three at an even bar speed. The rest clock is two minutes. This card is a studio format, not a personal plan."},{id:"HF-12",day:"mon",start:"07:15",end:"08:05",title:"Quay Tempo",modality:"aerobic",zone:2,thermal:"none",minutes:50,room:"Erg Rail",lead:"S. Quill",places:16,note:"Continuous row and bike, held to a conversational pace. Splits are posted on the rail for the sample week only."},{id:"HF-13",day:"mon",start:"12:10",end:"12:40",title:"Hip Lattice",modality:"mobility",zone:1,thermal:"none",minutes:30,room:"Mobility Grid",lead:"A. Voss",places:10,note:"Slow positions on a marked floor grid. Range is self-selected. The card does not assess joints."},{id:"HF-14",day:"mon",start:"18:00",end:"18:45",title:"Contrast Pair",modality:"thermal",zone:2,thermal:"contrast",minutes:45,room:"Thermal Hall",lead:"N. Pell",places:8,note:"Heat room, then a short cold plunge, repeated twice. Times are on the hall clock. This is not a treatment."},{id:"HF-21",day:"tue",start:"06:30",end:"07:15",title:"Split Squat Grid",modality:"strength",zone:3,thermal:"none",minutes:45,room:"Gauge Hall",lead:"A. Voss",places:12,note:"Rear-foot elevated work on numbered lanes. Load stays moderate so the grid can stay even."},{id:"HF-22",day:"tue",start:"12:00",end:"12:50",title:"Aerobic Rail",modality:"aerobic",zone:2,thermal:"none",minutes:50,room:"Erg Rail",lead:"S. Quill",places:16,note:"Unbroken easy minutes with a three-minute settle at the start. Heart-rate numbers are not collected."},{id:"HF-23",day:"tue",start:"18:30",end:"19:15",title:"Hinge Density",modality:"strength",zone:5,thermal:"none",minutes:45,room:"Gauge Hall",lead:"I. Maren",places:10,note:"Short hinge sets with long rests. The card marks this as the hard lift of the sample week."},{id:"HF-24",day:"tue",start:"20:00",end:"20:25",title:"Plunge Interval",modality:"thermal",zone:1,thermal:"cold",minutes:25,room:"Thermal Hall",lead:"N. Pell",places:6,note:"Three cold entries with warm air between them. Exit is self-timed. No endurance claim is attached."},{id:"HF-31",day:"wed",start:"06:20",end:"07:05",title:"Posterior Chain",modality:"strength",zone:4,thermal:"none",minutes:45,room:"Gauge Hall",lead:"A. Voss",places:12,note:"Hinge, bridge, and carry in a fixed order. The hall posts the order, not a personal load."},{id:"HF-32",day:"wed",start:"12:15",end:"12:55",title:"Shoulder Compass",modality:"mobility",zone:1,thermal:"none",minutes:40,room:"Mobility Grid",lead:"A. Voss",places:10,note:"Four reaching directions on the wall marks. Stop at comfort. The format is a class, not an assessment."},{id:"HF-33",day:"wed",start:"18:10",end:"18:55",title:"Heat Then Cold",modality:"thermal",zone:2,thermal:"contrast",minutes:45,room:"Thermal Hall",lead:"N. Pell",places:8,note:"One long heat bout, then one cold bout. The hall clock is the only timer. Not a therapy protocol."},{id:"HF-41",day:"thu",start:"06:40",end:"07:20",title:"Threshold Repeats",modality:"aerobic",zone:4,thermal:"none",minutes:40,room:"Erg Rail",lead:"S. Quill",places:14,note:"Four hard repeats with equal easy spinning. Pace is described, not prescribed from a test."},{id:"HF-42",day:"thu",start:"12:05",end:"12:35",title:"Nasal Five",modality:"breath",zone:1,thermal:"none",minutes:30,room:"Quiet Room",lead:"I. Maren",places:8,note:"Five-count breathing while seated. Anyone may shorten a round. This is a quiet class, not breath therapy."},{id:"HF-43",day:"thu",start:"18:20",end:"19:05",title:"Upper Grid",modality:"strength",zone:3,thermal:"none",minutes:45,room:"Gauge Hall",lead:"A. Voss",places:12,note:"Press and row on alternating lanes. Sets stop at the posted count."},{id:"HF-51",day:"fri",start:"06:15",end:"07:00",title:"Mixed Density",modality:"strength",zone:4,thermal:"none",minutes:45,room:"Gauge Hall",lead:"I. Maren",places:12,note:"A squat pattern, a carry, and a short engine piece. The order is printed on the lane card."},{id:"HF-52",day:"fri",start:"12:10",end:"12:40",title:"Ankle Ledger",modality:"mobility",zone:1,thermal:"none",minutes:30,room:"Mobility Grid",lead:"A. Voss",places:10,note:"Calf, ankle, and foot positions held for posted seconds. No screening is performed."},{id:"HF-53",day:"fri",start:"17:40",end:"18:25",title:"Sauna Block",modality:"thermal",zone:1,thermal:"sauna",minutes:45,room:"Thermal Hall",lead:"N. Pell",places:8,note:"Seated heat with a cool shower available outside the room. Exit whenever you want. Not a detox claim."},{id:"HF-54",day:"fri",start:"18:40",end:"19:20",title:"Easy Spin",modality:"aerobic",zone:2,thermal:"none",minutes:40,room:"Erg Rail",lead:"S. Quill",places:16,note:"Easy bike after the sauna block, or on its own. Cadence is suggested, not enforced."},{id:"HF-61",day:"sat",start:"08:00",end:"08:50",title:"Long Base",modality:"aerobic",zone:2,thermal:"none",minutes:50,room:"Erg Rail",lead:"S. Quill",places:18,note:"The longest easy bout of the sample week. Conversation pace. No finish sprint is written in."},{id:"HF-62",day:"sat",start:"09:05",end:"09:45",title:"Floor Flow",modality:"mobility",zone:1,thermal:"none",minutes:40,room:"Mobility Grid",lead:"A. Voss",places:14,note:"A continuous sequence on the grid marks. Modify any shape. The class does not rank mobility."},{id:"HF-63",day:"sat",start:"10:00",end:"10:40",title:"Saturday Contrast",modality:"thermal",zone:2,thermal:"contrast",minutes:40,room:"Thermal Hall",lead:"N. Pell",places:8,note:"Alternating heat and cold with the Saturday clock card. Places are a sample count, not a live hold."},{id:"HF-71",day:"sun",start:"09:00",end:"09:30",title:"Quiet Breath",modality:"breath",zone:1,thermal:"none",minutes:30,room:"Quiet Room",lead:"I. Maren",places:8,note:"Seated and still. The room stays silent after the first minute. Not a clinical breath test."},{id:"HF-72",day:"sun",start:"09:45",end:"10:20",title:"Warm Room",modality:"thermal",zone:1,thermal:"sauna",minutes:35,room:"Thermal Hall",lead:"N. Pell",places:8,note:"Gentle heat to close the sample week. Water is in the hall. No wellness outcome is promised."},{id:"HF-73",day:"sun",start:"10:30",end:"11:00",title:"Easy Walk",modality:"aerobic",zone:1,thermal:"none",minutes:30,room:"Erg Rail",lead:"S. Quill",places:12,note:"Tread walk at an easy incline. The rail shows the incline number. Effort stays in zone 1 on this card."}];function me(e){return S.find(t=>t.id===e)}function X(e,t){let a=!1;const n=d=>{const f=e.firstElementChild instanceof HTMLElement?e.firstElementChild:e,v=d.target;if(f!==e&&v instanceof Node&&f.contains(v))return!1;const p=f.getBoundingClientRect();return d.clientX<p.left||d.clientX>p.right||d.clientY<p.top||d.clientY>p.bottom||f!==e&&v===e},s=()=>{window.setTimeout(()=>{e.isConnected&&e.open&&e.close()},0)},i=d=>{if(d.button!==0){a=!1;return}a=d.target===e},o=()=>{a=!1},l=d=>{if(d.detail===0||!n(d))return;const f=a;a=!1,!(!f||d.target!==e)&&s()},u=d=>{d.key==="Escape"&&e.open&&e.close()};return(!e.hasAttribute("closedby")||e.getAttribute("closedby")==="any")&&(e.setAttribute("closedby","closerequest"),"closedBy"in e&&(e.closedBy="closerequest")),e.addEventListener("pointerdown",i),e.addEventListener("pointercancel",o),e.addEventListener("click",l),e.addEventListener("keydown",u),()=>{e.removeEventListener("pointerdown",i),e.removeEventListener("pointercancel",o),e.removeEventListener("click",l),e.removeEventListener("keydown",u)}}function J(e){if(!e.open)try{e.showModal(),delete e.dataset.fallback}catch{e.dataset.fallback="true",e.setAttribute("open","")}}const h=[1,2,3,4,5],pe={1:1,2:2,3:3,4:5,5:8},fe={1:"Recovery",2:"Aerobic",3:"Tempo",4:"Threshold",5:"Hard"},be="Index = sum of zone minutes times weight. Weights are Z1 1, Z2 2, Z3 3, Z4 5, Z5 8. This is demo arithmetic, not a medical load.";function ee(e){return h.reduce((t,a)=>t+e[a],0)}function ye(e){const t=Math.round(e*10)/10;return Number.isInteger(t)?String(t):t.toFixed(1)}function ve(e){const t=ee(e.shares);if(!(Number.isInteger(e.sessions)&&e.sessions>=1&&e.sessions<=8&&Number.isInteger(e.minutes)&&e.minutes>=20&&e.minutes<=90&&h.every(v=>{const p=e.shares[v];return Number.isInteger(p)&&p>=0&&p<=100})))return{ok:!1,sum:t,gap:100-t,reason:"inputs"};if(t!==100)return{ok:!1,sum:t,gap:100-t,reason:"shares"};const n=e.sessions*e.minutes,s={1:0,2:0,3:0,4:0,5:0};let i=0;for(const v of h){const p=n*e.shares[v]/100;s[v]=p,i+=p*pe[v]}const o=e.shares[4]+e.shares[5],l=e.shares[1]+e.shares[2];let u=10,d="Short contrast after the main session. Equal heat and cold on the sample card.";o>=40?(u=14,d="Contrast pair after the hardest session on the sample card."):l>=70&&(u=20,d="Longer warmth and no cold finish on the sample card.");let f=1;return(e.sessions<=2||e.sessions>=7)&&(f=2),Math.round(i)>=500&&e.sessions>=5&&(f=2),{ok:!0,weeklyMinutes:n,zoneMinutes:s,index:Math.round(i),thermalMinutes:u,thermalLabel:d,restDays:f}}function ge(e){const t={1:e[1],2:e[2],3:e[3],4:e[4],5:e[5]},a=ee(t);if(a===100)return t;if(a<100)return t[2]=Math.min(100,t[2]+(100-a)),t;let n=a-100;const s=[2,5,4,3,1];for(const i of s){const o=Math.min(t[i],n);if(t[i]-=o,n-=o,n===0)break}return t}const Z={base:{label:"Base week",sessions:4,minutes:45,shares:{1:15,2:50,3:20,4:10,5:5}},threshold:{label:"Threshold week",sessions:5,minutes:40,shares:{1:10,2:25,3:25,4:25,5:15}},recovery:{label:"Recovery week",sessions:3,minutes:40,shares:{1:40,2:45,3:15,4:0,5:0}}},te=["base","threshold","recovery"],we=[{id:"none",label:"No thermal add-on"},{id:"contrast",label:"Contrast pair"},{id:"sauna",label:"Sauna only"},{id:"cold",label:"Cold only"}],ke="Alex Maren",Ee="HF-14",Se="contrast",Ae="haldenfeld-circuit-demo-v1",xe=/^[\p{L}\p{M}][\p{L}\p{M} .'-]{0,39}$/u;function Ce(e){return we.some(t=>t.id===e)}function Te(e){const t=e.trim().replace(/\s+/g," ");return t.length<2||!xe.test(t)?null:t.toLocaleLowerCase("en-US")}function ae(e,t,a){return`${e}|${t}|${a}|${Ae}`}function Le(e){let t=2166136261;for(let a=0;a<e.length;a+=1)t^=e.charCodeAt(a),t=Math.imul(t,16777619);return t>>>0}function He(e,t,a){const n=Le(ae(e,t,a)).toString(16).toUpperCase().padStart(8,"0");return`HF-${n.slice(0,4)}-${n.slice(4)}`}const T=[{id:"mon",label:"Monday",short:"Mon"},{id:"tue",label:"Tuesday",short:"Tue"},{id:"wed",label:"Wednesday",short:"Wed"},{id:"thu",label:"Thursday",short:"Thu"},{id:"fri",label:"Friday",short:"Fri"},{id:"sat",label:"Saturday",short:"Sat"},{id:"sun",label:"Sunday",short:"Sun"}],ne=[{id:"strength",label:"Strength"},{id:"aerobic",label:"Aerobic"},{id:"mobility",label:"Mobility"},{id:"breath",label:"Breath"},{id:"thermal",label:"Thermal"}],I=360,Q=900;function $(e){const t=T.find(a=>a.id===e);return t||{id:e,label:e,short:e}}function R(e){var t;return((t=ne.find(a=>a.id===e))==null?void 0:t.label)??e}function O(e){switch(e){case"none":return"No thermal";case"contrast":return"Contrast";case"sauna":return"Sauna";case"cold":return"Cold"}}function V(e){const t=T.findIndex(a=>a.id===e);return t<0?0:t}function se(e,t){return e.filter(a=>!(t.day!=="all"&&a.day!==t.day||t.modality!=="all"&&a.modality!==t.modality||a.zone>t.maxZone||t.thermalOnly&&a.thermal==="none")).slice().sort((a,n)=>{const s=V(a.day)-V(n.day);return s!==0?s:a.start.localeCompare(n.start)})}function U(e){const[t,a]=e.split(":"),n=Number(t),s=Number(a);return!Number.isInteger(n)||!Number.isInteger(s)?I:n*60+s}function Y(e){return e<0?0:e>100?100:e}function Ne(e,t){const a=Y((U(e)-I)/Q*100),n=Y((U(t)-I)/Q*100);return{left:a,width:Math.max(0,n-a)}}function $e(e,t){const a=se(e,{...t,day:"all"});return T.map(n=>{const s=a.filter(i=>i.day===n.id);return{id:n.id,label:n.label,short:n.short,count:s.length,blocks:s.map(i=>({...Ne(i.start,i.end),zone:i.zone}))}})}function Fe(e,t){const a=t.day==="all"?"all days":$(t.day).label,n=t.modality==="all"?"all formats":R(t.modality),s=t.thermalOnly?"thermal circuits only":"thermal and dry circuits";return`${e} ${e===1?"circuit":"circuits"} · ${a} · ${n} · up to zone ${t.maxZone} · ${s}.`}S.length;const Ie=""+new URL("hero-floor-CZKcc4Hy.webp",import.meta.url).href,Me=""+new URL("thermal-suite-DlAmaRNL.webp",import.meta.url).href;function ze(){return`
    <div class="hf-frame">
      <header class="hf-bento">
        <div class="hf-tile span-12 hf-mast">
          <div class="hf-brand">
            <svg class="hf-mark" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
              <rect x="1.5" y="1.5" width="29" height="29" fill="none" stroke="currentColor" stroke-width="1"></rect>
              <rect x="7" y="7" width="4" height="18" fill="currentColor"></rect>
              <rect x="7" y="14" width="18" height="4" fill="currentColor"></rect>
              <rect x="21" y="7" width="4" height="4" fill="currentColor"></rect>
            </svg>
            <div class="hf-brand-copy">
              <p class="hf-index">01</p>
              <p class="hf-name">Haldenfeld Circuit</p>
              <p class="hf-kicker"><span>Fabricated studio</span><span>Sample week 12</span></p>
            </div>
          </div>
          <div class="hf-theme" role="group" aria-label="Palette">
            <button type="button" class="hf-chip" id="theme-day" aria-pressed="true">Daylight</button>
            <button type="button" class="hf-chip" id="theme-eve" aria-pressed="false">Evening</button>
          </div>
        </div>
      </header>
      <main>
      <div class="hf-bento hf-hero-bento">
        <div class="span-5 hf-hero-stack">
          <section class="hf-tile hf-hero-copy" aria-labelledby="studio-heading">
            <p class="hf-index">02</p>
            <h1 class="hf-display" id="studio-heading">Measured work.<br />Timed heat.</h1>
            <p class="hf-lead">
              A precision floor for athletic conditioning and thermal circuits.
              The grid is the week. Daylight is the paper sheet. Evening is the same sheet after dusk.
              The floor key names four rooms: the circuit, the load, the card, and the trial pass.
            </p>
            <p class="hf-fine">
              Haldenfeld Circuit is a fabricated demo brand. Zone labels and heat times are studio formats.
              They are not medical advice, a diagnosis, or a clearance to train.
            </p>
          </section>

          <aside class="hf-tile hf-invert hf-invert-band" aria-labelledby="week-heading">
            <div class="hf-invert-head">
              <p class="hf-index hf-index-invert">03</p>
              <h2 id="week-heading">Sample week</h2>
            </div>
            <div class="hf-invert-row">
              <p class="hf-stat"><span id="session-total">24</span></p>
              <p class="hf-invert-copy">Circuits on the card. Five rooms. Zero charges. Not a live roster.</p>
            </div>
          </aside>
        </div>

        <figure class="hf-tile span-7 hf-media-tile">
          <img
            src="${Ie}"
            alt="Haldenfeld Circuit conditioning hall at 14 Gauge Walk showing board-formed concrete walls, aligned matte black squat rigs, calibrated iron plates, and overhead daylight shafts"
            width="1280"
            height="714"
            fetchpriority="high"
          />
          <figcaption class="hf-media-caption">
            <span class="hf-index">Floor 01</span>
            <span>14 Gauge Walk · Conditioning rig bay and slate track lane</span>
          </figcaption>
        </figure>
      </div>
      <nav class="hf-key" aria-label="Floor">
        <a href="#circuit">Circuit</a>
        <a href="#load">Load</a>
        <a href="#card">Card</a>
        <a href="#pass">Pass</a>
      </nav>
      <div class="hf-bento">
        <section class="hf-tile span-7" id="circuit" aria-labelledby="schedule-heading">
          <p class="hf-index">04</p>
          <h2 id="schedule-heading">Weekly circuit</h2>
          <p class="hf-fine">Filter the sample week. The ruler ignores the day chip so you can jump.</p>
          <div class="hf-filter-grid">
            <div>
              <p class="hf-label" id="day-filter-label">Day</p>
              <div class="hf-chips" id="day-chips" role="group" aria-labelledby="day-filter-label"></div>
            </div>
            <div>
              <p class="hf-label" id="modality-filter-label">Format</p>
              <div class="hf-chips" id="modality-chips" role="group" aria-labelledby="modality-filter-label"></div>
            </div>
            <div class="hf-range-field">
              <label class="hf-label" for="max-zone">Highest zone <span id="max-zone-readout">Z5</span></label>
              <input id="max-zone" type="range" min="1" max="5" step="1" value="5" />
            </div>
            <div class="hf-filter-actions">
              <label class="hf-check" for="thermal-only">
                <input id="thermal-only" type="checkbox" />
                <span>Thermal circuits only</span>
              </label>
              <button type="button" class="hf-chip" id="reset-filters">Reset filters</button>
            </div>
          </div>
          <p class="hf-count" id="schedule-count" aria-live="polite"></p>
          <div class="hf-scale" aria-hidden="true">
            <span></span>
            <span class="hf-scale-track"><span>06</span><span>12</span><span>18</span><span>21</span></span>
            <span></span>
          </div>
          <div id="ruler"></div>
        </section>

        <section class="hf-tile span-5" id="load" aria-labelledby="load-heading">
          <p class="hf-index">05</p>
          <h2 id="load-heading">Zone load</h2>
          <div id="load-live" aria-live="polite">
            <p class="hf-load-figure" id="load-value">—</p>
            <p class="hf-fine" id="load-caption"></p>
          </div>
          <div class="hf-bar" id="load-bar" role="img" aria-label="Zone share bar"></div>
          <p class="hf-fine" id="load-legend"></p>
          <p class="hf-fine" id="load-meta"></p>
          <p class="hf-fine" id="load-formula"></p>
          <div class="hf-pair">
            <label class="hf-field" for="sessions-count">
              <span>Sessions</span>
              <input id="sessions-count" type="number" min="1" max="8" step="1" value="4" inputmode="numeric" />
            </label>
            <label class="hf-field" for="session-minutes">
              <span>Minutes</span>
              <input id="session-minutes" type="number" min="20" max="90" step="5" value="45" inputmode="numeric" />
            </label>
          </div>
          <fieldset class="hf-share-set">
            <legend class="hf-label">Zone shares, percent</legend>
            <div class="hf-shares">
              <label class="hf-field" for="share-1"><span>Z1</span><input id="share-1" type="number" min="0" max="100" step="1" value="15" inputmode="numeric" /></label>
              <label class="hf-field" for="share-2"><span>Z2</span><input id="share-2" type="number" min="0" max="100" step="1" value="50" inputmode="numeric" /></label>
              <label class="hf-field" for="share-3"><span>Z3</span><input id="share-3" type="number" min="0" max="100" step="1" value="20" inputmode="numeric" /></label>
              <label class="hf-field" for="share-4"><span>Z4</span><input id="share-4" type="number" min="0" max="100" step="1" value="10" inputmode="numeric" /></label>
              <label class="hf-field" for="share-5"><span>Z5</span><input id="share-5" type="number" min="0" max="100" step="1" value="5" inputmode="numeric" /></label>
            </div>
          </fieldset>
          <div class="hf-chips" id="preset-row"></div>
          <button type="button" class="hf-chip" id="balance-shares">Balance remainder into Z2</button>
        </section>

        <section class="hf-tile span-7" id="card" aria-labelledby="list-heading">
          <p class="hf-index">06</p>
          <h2 id="list-heading">Floor card</h2>
          <p class="hf-fine">Activate a row for the circuit note. The note lists when, format, zone, heat, room, and the fictional floor lead. Escape, Close, or the dimmed page dismisses it.</p>
          <div class="hf-list-head" aria-hidden="true">
            <span>When</span><span>Circuit</span><span>Format</span><span>Zone</span>
          </div>
          <div class="hf-list" id="schedule-list"></div>
          <p class="hf-empty" id="schedule-empty" hidden>No circuit matches this filter. Reset a constraint to see the week.</p>
        </section>

        <section class="hf-tile span-5" id="pass" aria-labelledby="pass-heading">
          <p class="hf-index">07</p>
          <h2 id="pass-heading">Trial pass</h2>
          <p class="hf-fine">A simulated pass code, computed in this browser. No payment. No reservation. Not medical advice.</p>
          <figure class="hf-suite-plate">
            <img
              src="${Me}"
              alt="Minimalist Swiss concrete thermal recovery chamber with a monolithic cold-plunge trough, brushed copper shower valve, and glass-fronted ash-wood sauna"
              width="960"
              height="717"
              loading="lazy"
              decoding="async"
            />
            <figcaption class="hf-media-caption">
              <span class="hf-index">Thermal suite</span>
              <span>Concrete plunge trough and ash-wood sauna</span>
            </figcaption>
          </figure>
          <form id="pass-form" novalidate>
            <div class="hf-fields">
              <label class="hf-field" for="guest-name">
                <span>Guest name</span>
                <input id="guest-name" name="guest" type="text" maxlength="40" autocomplete="off" spellcheck="false" placeholder="Alex Maren" aria-describedby="pass-error" />
              </label>
              <label class="hf-field" for="pass-session">
                <span>Circuit</span>
                <select id="pass-session" name="session" aria-describedby="pass-error"></select>
              </label>
              <label class="hf-field" for="pass-addon">
                <span>Thermal add-on</span>
                <select id="pass-addon" name="addon" aria-describedby="pass-error">
                  <option value="none">No thermal add-on</option>
                  <option value="contrast">Contrast pair</option>
                  <option value="sauna">Sauna only</option>
                  <option value="cold">Cold only</option>
                </select>
              </label>
              <label class="hf-check" for="pass-ack">
                <input id="pass-ack" type="checkbox" name="ack" aria-describedby="pass-error" />
                <span>I understand this pass is a fabricated demonstration. It is not a booking, not a payment, and not medical advice or a medical clearance.</span>
              </label>
              <p class="hf-error" id="pass-error" role="alert"></p>
              <div class="hf-actions">
                <button type="submit" class="hf-primary" id="issue-pass">Issue simulated pass</button>
                <button type="button" class="hf-chip" id="fill-sample">Fill sample guest</button>
              </div>
            </div>
          </form>
        </section>

        <section class="hf-tile span-12 hf-notice" aria-labelledby="notice-heading">
          <p class="hf-index">08</p>
          <h2 id="notice-heading">Not medical advice</h2>
          <p>
            Haldenfeld Circuit is a fabricated demonstration. The load index, zone shares, thermal minutes,
            and trial pass are arithmetic and copy for this demo. They are not a diagnosis, a training
            prescription, a physiotherapy plan, or a clearance to use heat or cold. Staff names, the
            address 14 Gauge Walk, and the 24-circuit week are fictional. No payment is taken.
          </p>
        </section>
      </div>
      </main>
      <footer class="hf-bento">
        <div class="hf-tile span-12 hf-footer">
          <p>Haldenfeld Circuit (Demo Brand). Daylight and evening palettes. Stack: vite-ts. No network calls.</p>
          <p>Floor leads I. Maren, S. Quill, A. Voss, and N. Pell are fictional. Sample places are not held.</p>
        </div>
      </footer>
    </div>

    <dialog id="session-dialog" class="hf-dialog" aria-labelledby="detail-title">
      <div class="hf-panel">
        <div class="hf-panel-head">
          <h2 id="detail-title"></h2>
          <button type="button" class="hf-chip" id="detail-close">Close</button>
        </div>
        <div class="hf-panel-body">
          <dl class="hf-facts">
            <div><dt>When</dt><dd id="detail-when"></dd></div>
            <div><dt>Format</dt><dd id="detail-format"></dd></div>
            <div><dt>Zone</dt><dd id="detail-zone"></dd></div>
            <div><dt>Heat</dt><dd id="detail-heat"></dd></div>
            <div><dt>Room</dt><dd id="detail-room"></dd></div>
            <div><dt>Floor lead</dt><dd id="detail-lead"></dd></div>
          </dl>
          <p id="detail-note"></p>
          <p class="hf-fine" id="detail-places"></p>
          <p class="hf-fine">Not medical advice. This note describes a fabricated class card.</p>
          <button type="button" class="hf-primary" id="detail-use">Use this circuit on the trial pass</button>
        </div>
      </div>
    </dialog>

    <dialog id="pass-dialog" class="hf-dialog" aria-labelledby="pass-title" aria-describedby="pass-disclaimer">
      <div class="hf-panel">
        <div class="hf-panel-head">
          <h2 id="pass-title">Simulated trial pass</h2>
          <button type="button" class="hf-chip" id="pass-close">Close</button>
        </div>
        <div class="hf-panel-body">
          <p class="hf-code" id="pass-code"></p>
          <p id="pass-summary"></p>
          <p class="hf-fine">Payload used for the code</p>
          <p class="hf-payload" id="pass-payload"></p>
          <p class="hf-fine">FNV-1a 32-bit of the payload, printed as HF- and eight uppercase hex digits. The same name, circuit, and add-on always reprint this code.</p>
          <p id="pass-disclaimer"><strong>Not medical advice.</strong> This code is a fabricated demo artifact. It is not a booking, not a payment, and not a medical clearance.</p>
          <button type="button" class="hf-chip" id="pass-copy">Copy code</button>
          <p class="hf-fine" id="pass-copy-status" aria-live="polite"></p>
        </div>
      </div>
    </dialog>
  `}const ie=document.querySelector("#app");if(!(ie instanceof HTMLElement))throw new Error("Haldenfeld Circuit mount node #app is missing.");ie.innerHTML=ze();const c={day:"all",modality:"all",maxZone:5,thermalOnly:!1};let x=null,M=!1,z="",A=null;const L=he("session-dialog"),F=he("pass-dialog"),b=E("guest-name"),y=ue("pass-session"),k=ue("pass-addon"),w=E("pass-ack"),G=E("sessions-count"),W=E("session-minutes"),P=E("max-zone"),B=E("thermal-only"),Pe=m("issue-pass");X(L);X(F);L.addEventListener("close",ce);F.addEventListener("close",ce);Ye(H("day-chips"));je(H("modality-chips"));Ke(H("preset-row"));Je(y);r("session-total",String(S.length));r("load-formula",be);m("theme-day").addEventListener("click",()=>q("daylight"));m("theme-eve").addEventListener("click",()=>q("evening"));m("reset-filters").addEventListener("click",De);m("balance-shares").addEventListener("click",We);m("detail-close").addEventListener("click",()=>L.close());m("pass-close").addEventListener("click",()=>F.close());m("detail-use").addEventListener("click",Ge);m("fill-sample").addEventListener("click",_e);b.addEventListener("input",()=>b.removeAttribute("aria-invalid"));w.addEventListener("change",()=>w.removeAttribute("aria-invalid"));y.addEventListener("change",()=>{y.removeAttribute("aria-invalid"),k.removeAttribute("aria-invalid")});k.addEventListener("change",()=>{y.removeAttribute("aria-invalid"),k.removeAttribute("aria-invalid")});m("pass-copy").addEventListener("click",()=>{var t;const e=((t=document.getElementById("pass-code"))==null?void 0:t.textContent)??"";Qe(e)});P.addEventListener("input",()=>{const e=Number(P.value);et(e)&&(c.maxZone=e,g())});B.addEventListener("change",()=>{c.thermalOnly=B.checked,g()});for(const e of[G,W,...h.map(t=>_(t))])e.addEventListener("input",C);const oe=document.getElementById("pass-form");if(!(oe instanceof HTMLFormElement))throw new Error("Haldenfeld Circuit is missing #pass-form.");oe.addEventListener("submit",qe);q("daylight");Be();g();C();function Be(){const e=[...document.querySelectorAll(".hf-key a")],t=["circuit","load","card","pass"];let a=null;const n=i=>{for(const o of e)o.getAttribute("href")===`#${i}`?o.setAttribute("aria-current","true"):o.removeAttribute("aria-current")},s=()=>{if(a){const o=document.getElementById(a),l=o==null?void 0:o.getBoundingClientRect();if(l&&l.top>=-48&&l.bottom>96){n(a);return}a=null}let i=t[0]??"circuit";for(const o of t){const l=document.getElementById(o);if(!l)continue;const u=l.getBoundingClientRect();if(u.top<=128&&u.bottom>160){i=o;break}}n(i)};for(const i of e)i.addEventListener("click",o=>{var d;o.preventDefault();const l=(i.getAttribute("href")??"").replace("#","");if(!l)return;a=l,n(l);const u=window.matchMedia("(prefers-reduced-motion: reduce)").matches;(d=document.getElementById(l))==null||d.scrollIntoView({block:"start",behavior:u?"auto":"smooth"})});s(),window.addEventListener("scroll",s,{passive:!0}),window.addEventListener("resize",s)}function q(e){var t;document.documentElement.dataset.theme=e,m("theme-day").setAttribute("aria-pressed",String(e==="daylight")),m("theme-eve").setAttribute("aria-pressed",String(e==="evening")),(t=document.querySelector('meta[name="theme-color"]'))==null||t.setAttribute("content",e==="evening"?"#101210":"#F3F0E6")}function De(){c.day="all",c.modality="all",c.maxZone=5,c.thermalOnly=!1,P.value="5",B.checked=!1,g()}function g(){const e=se(S,c);r("schedule-count",Fe(e.length,c));const t=document.getElementById("schedule-empty");if(t&&(t.hidden=e.length>0),Ze(e),Re(),K("[data-day]","day",c.day),K("[data-modality]","modality",c.modality),r("max-zone-readout",`Z${c.maxZone}`),A){const a=A==="all"?document.querySelector('[data-day="all"]'):document.querySelector(`[data-ruler="${A}"]`);A=null,a==null||a.focus()}}function Ze(e){const t=H("schedule-list");t.replaceChildren();for(const a of e){const n=document.createElement("button");n.type="button",n.className="hf-row",n.dataset.session=a.id,n.setAttribute("aria-haspopup","dialog"),n.addEventListener("click",()=>Oe(a,n));const s=document.createElement("span");s.className="hf-when",s.textContent=`${$(a.day).short} ${a.start}`;const i=document.createElement("span");i.className="hf-row-title",i.textContent=a.title;const o=document.createElement("span");o.className="hf-row-meta";for(const u of[R(a.modality),O(a.thermal),a.room]){const d=document.createElement("span");d.textContent=u,o.append(d)}const l=document.createElement("span");l.className="hf-zone-badge",l.textContent=`Z${a.zone}`,n.append(s,i,o,l),t.append(n)}}function Re(){const e=H("ruler");e.replaceChildren();for(const t of $e(S,c)){const a=document.createElement("button");a.type="button",a.className="hf-ruler",a.dataset.ruler=t.id,a.setAttribute("aria-pressed",String(c.day===t.id)),a.setAttribute("aria-label",`Show ${t.label}, ${t.count} ${t.count===1?"circuit":"circuits"} in the current filter`);const n=document.createElement("span");n.textContent=t.short;const s=document.createElement("span");s.className="hf-track",s.setAttribute("aria-hidden","true");for(const o of t.blocks){const l=document.createElement("span");l.className="hf-block",l.dataset.zone=String(o.zone),l.style.left=`${o.left}%`,l.style.width=`${o.width}%`,s.append(l)}const i=document.createElement("span");i.className="hf-ruler-count",i.textContent=String(t.count),a.append(n,s,i),a.addEventListener("click",()=>{c.day=c.day===t.id?"all":t.id,A=c.day,g()}),e.append(a)}}function re(){document.querySelectorAll(".hf-row.is-open").forEach(e=>{e.classList.remove("is-open"),e.removeAttribute("aria-expanded")})}function Oe(e,t){z=e.id,re(),t.classList.add("is-open"),t.setAttribute("aria-expanded","true"),r("detail-title",e.title),r("detail-when",`${$(e.day).label} ${e.start}–${e.end}`),r("detail-format",R(e.modality)),r("detail-zone",`Zone ${e.zone} ${fe[e.zone]}`),r("detail-heat",O(e.thermal)),r("detail-room",e.room),r("detail-lead",`${e.lead} (fictional)`),r("detail-note",e.note),r("detail-places",`Sample card lists ${e.places} ${e.places===1?"place":"places"}. The pass does not hold one.`),x=t,J(L)}function Ge(){var e;z&&(y.value=z),M=!0,L.close(),(e=document.getElementById("pass-heading"))==null||e.scrollIntoView({block:"start",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}),b.focus()}function C(){const e=Ve();if(Ue(e),!e){r("load-value","—"),r("load-caption","Enter whole numbers inside the posted ranges."),r("load-legend",""),r("load-meta",""),j({1:0,2:0,3:0,4:0,5:0},!1);return}const t=ve(e);if(j(e.shares,t.ok),!t.ok){if(r("load-value","—"),t.reason==="shares"){const n=t.gap>0?`Add ${t.gap}`:`Remove ${Math.abs(t.gap)}`;r("load-caption",`Shares total ${t.sum}. ${n} before an index is drawn.`)}else r("load-caption","Sessions are 1 to 8. Minutes are 20 to 90. Each share is 0 to 100.");r("load-legend","Draft shares only. The index stays blank until the total is 100."),r("load-meta","");return}r("load-value",String(t.index)),r("load-caption","Haldenfeld load index for this draft week. Not a medical load."),r("load-legend",h.map(n=>`Z${n} ${ye(t.zoneMinutes[n])} min`).join(" · "));const a=t.restDays===1?"1 easier day":`${t.restDays} easier days`;r("load-meta",`${t.thermalMinutes} min suggestion: ${t.thermalLabel} Studio hint: ${a} on the card. Not a prescription.`)}function j(e,t){const a=document.getElementById("load-bar");if(!a)return;a.replaceChildren();const n=h.reduce((i,o)=>i+e[o],0),s=h.map(i=>`Z${i} ${e[i]} percent`).join(", ");if(a.setAttribute("aria-label",n<=0?"Zone share bar is empty.":`${t?"Committed":"Draft"} shares. ${s}.`),!(n<=0))for(const i of h){if(e[i]<=0)continue;const o=document.createElement("span");o.dataset.zone=String(i),o.style.flex=`${e[i]} 0 0`,a.append(o)}}function We(){const e=le();if(!e){C();return}de(ge(e)),C()}function qe(e){e.preventDefault();const t=Te(b.value),a=me(y.value),n=k.value;if(!t){b.setAttribute("aria-invalid","true"),r("pass-error","Enter a guest name of 2 to 40 letters. Spaces, apostrophes, and hyphens are allowed."),b.focus();return}if(b.removeAttribute("aria-invalid"),!a||!Ce(n)){y.setAttribute("aria-invalid","true"),k.setAttribute("aria-invalid","true"),r("pass-error","Choose a circuit and a thermal add-on from the sample week."),y.focus();return}if(y.removeAttribute("aria-invalid"),k.removeAttribute("aria-invalid"),!w.checked){w.setAttribute("aria-invalid","true"),r("pass-error","Confirm that this pass is a fabricated demo, not a booking, a payment, or medical advice."),w.focus();return}w.removeAttribute("aria-invalid"),r("pass-error","");const s=He(t,a.id,n);r("pass-code",s),r("pass-summary",`${a.title} · ${$(a.day).label} ${a.start}–${a.end} · ${O(n)} add-on · key ${t}`),r("pass-payload",ae(t,a.id,n)),r("pass-copy-status",""),x=Pe,J(F)}function _e(){b.value=ke,y.value=Ee,k.value=Se,w.checked=!0,b.removeAttribute("aria-invalid"),w.removeAttribute("aria-invalid"),r("pass-error",""),b.focus()}async function Qe(e){var t;try{if(!((t=navigator.clipboard)!=null&&t.writeText))throw new Error("Clipboard unavailable");await navigator.clipboard.writeText(e),r("pass-copy-status","Copied the demo code in this browser. Nothing was uploaded.")}catch{r("pass-copy-status","Clipboard is blocked in this preview. The code stays on screen to read.")}}function Ve(){const e=D(G),t=D(W),a=le();return e===null||t===null||!a?null:{sessions:e,minutes:t,shares:a}}function le(){const e={1:0,2:0,3:0,4:0,5:0};for(const t of h){const a=D(_(t));if(a===null)return null;e[t]=a}return e}function de(e){for(const t of h)_(t).value=String(e[t])}function D(e){if(e.value.trim()==="")return null;const t=Number(e.value);return!Number.isInteger(t)||t<Number(e.min)||t>Number(e.max)?null:t}function Ue(e){for(const t of te){const a=document.querySelector(`[data-preset="${t}"]`);if(!a)continue;const n=Z[t],s=e!==null&&e.sessions===n.sessions&&e.minutes===n.minutes&&h.every(i=>e.shares[i]===n.shares[i]);a.setAttribute("aria-pressed",String(s))}}function Ye(e){e.append(N("All days","day","all",()=>{c.day="all",g()}));for(const t of T)e.append(N(t.short,"day",t.id,()=>{c.day=t.id,g()}))}function je(e){e.append(N("All formats","modality","all",()=>{c.modality="all",g()}));for(const t of ne)e.append(N(t.label,"modality",t.id,()=>{c.modality=t.id,g()}))}function N(e,t,a,n){const s=document.createElement("button");return s.type="button",s.className="hf-chip",s.textContent=e,s.dataset[t]=a,s.setAttribute("aria-pressed","false"),s.addEventListener("click",n),s}function Ke(e){for(const t of te){const a=document.createElement("button");a.type="button",a.className="hf-chip",a.dataset.preset=t,a.textContent=Z[t].label,a.setAttribute("aria-pressed","false"),a.addEventListener("click",()=>Xe(t)),e.append(a)}}function Xe(e){const t=Z[e];G.value=String(t.sessions),W.value=String(t.minutes),de(t.shares),C()}function Je(e){e.replaceChildren();for(const t of T){const a=document.createElement("optgroup");a.label=t.label;for(const n of S){if(n.day!==t.id)continue;const s=document.createElement("option");s.value=n.id,s.textContent=`${n.start} ${n.title}`,a.append(s)}e.append(a)}}function K(e,t,a){document.querySelectorAll(e).forEach(n=>{n.setAttribute("aria-pressed",String(n.dataset[t]===a))})}function ce(){if(re(),M){M=!1;return}x==null||x.focus()}function et(e){return h.some(t=>t===e)}function _(e){return E(`share-${e}`)}function r(e,t){const a=document.getElementById(e);a&&(a.textContent=t)}function m(e){const t=document.getElementById(e);if(!(t instanceof HTMLButtonElement))throw new Error(`Haldenfeld Circuit is missing button #${e}.`);return t}function E(e){const t=document.getElementById(e);if(!(t instanceof HTMLInputElement))throw new Error(`Haldenfeld Circuit is missing input #${e}.`);return t}function ue(e){const t=document.getElementById(e);if(!(t instanceof HTMLSelectElement))throw new Error(`Haldenfeld Circuit is missing select #${e}.`);return t}function he(e){const t=document.getElementById(e);if(!(t instanceof HTMLDialogElement))throw new Error(`Haldenfeld Circuit is missing dialog #${e}.`);return t}function H(e){const t=document.getElementById(e);if(!(t instanceof HTMLElement))throw new Error(`Haldenfeld Circuit is missing #${e}.`);return t}
