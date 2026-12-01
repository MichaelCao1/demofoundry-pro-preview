(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function a(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(s){if(s.ep)return;s.ep=!0;const i=a(s);fetch(s.href,i)}})();const k=[{id:"HF-11",day:"mon",start:"06:10",end:"07:00",title:"Bar Path A",modality:"strength",zone:4,thermal:"none",minutes:50,room:"Gauge Hall",lead:"I. Maren",places:12,note:"Five sets of three at an even bar speed with two-minute rests."},{id:"HF-12",day:"mon",start:"07:15",end:"08:05",title:"Quay Tempo",modality:"aerobic",zone:2,thermal:"none",minutes:50,room:"Erg Rail",lead:"S. Quill",places:16,note:"Continuous row and bike held at conversational pace."},{id:"HF-13",day:"mon",start:"12:10",end:"12:40",title:"Hip Lattice",modality:"mobility",zone:1,thermal:"none",minutes:30,room:"Mobility Grid",lead:"A. Voss",places:10,note:"Slow hip mobility positions at self-selected range on the floor grid."},{id:"HF-14",day:"mon",start:"18:00",end:"18:45",title:"Contrast Pair",modality:"thermal",zone:2,thermal:"contrast",minutes:45,room:"Thermal Hall",lead:"N. Pell",places:8,note:"Sauna followed by a short cold plunge, repeated twice."},{id:"HF-21",day:"tue",start:"06:30",end:"07:15",title:"Split Squat Grid",modality:"strength",zone:3,thermal:"none",minutes:45,room:"Gauge Hall",lead:"A. Voss",places:12,note:"Rear-foot elevated split squats at moderate load on numbered lanes."},{id:"HF-22",day:"tue",start:"12:00",end:"12:50",title:"Aerobic Rail",modality:"aerobic",zone:2,thermal:"none",minutes:50,room:"Erg Rail",lead:"S. Quill",places:16,note:"Unbroken steady aerobic work with a three-minute warm-up."},{id:"HF-23",day:"tue",start:"18:30",end:"19:15",title:"Hinge Density",modality:"strength",zone:5,thermal:"none",minutes:45,room:"Gauge Hall",lead:"I. Maren",places:10,note:"Heavy hinge sets with full rest intervals."},{id:"HF-24",day:"tue",start:"20:00",end:"20:25",title:"Plunge Interval",modality:"thermal",zone:1,thermal:"cold",minutes:25,room:"Thermal Hall",lead:"N. Pell",places:6,note:"Three self-timed cold plunges separated by warm-air recovery."},{id:"HF-31",day:"wed",start:"06:20",end:"07:05",title:"Posterior Chain",modality:"strength",zone:4,thermal:"none",minutes:45,room:"Gauge Hall",lead:"A. Voss",places:12,note:"Hinge, bridge, and loaded carry sequence."},{id:"HF-32",day:"wed",start:"12:15",end:"12:55",title:"Shoulder Compass",modality:"mobility",zone:1,thermal:"none",minutes:40,room:"Mobility Grid",lead:"A. Voss",places:10,note:"Four-direction overhead and wall-reach shoulder mobility drills."},{id:"HF-33",day:"wed",start:"18:10",end:"18:55",title:"Heat Then Cold",modality:"thermal",zone:2,thermal:"contrast",minutes:45,room:"Thermal Hall",lead:"N. Pell",places:8,note:"Single extended sauna bout followed by one cold plunge."},{id:"HF-41",day:"thu",start:"06:40",end:"07:20",title:"Threshold Repeats",modality:"aerobic",zone:4,thermal:"none",minutes:40,room:"Erg Rail",lead:"S. Quill",places:14,note:"Four threshold intervals with equal easy-spin recoveries."},{id:"HF-42",day:"thu",start:"12:05",end:"12:35",title:"Nasal Five",modality:"breath",zone:1,thermal:"none",minutes:30,room:"Quiet Room",lead:"I. Maren",places:8,note:"Seated five-count nasal breathing rounds at self-paced comfort."},{id:"HF-43",day:"thu",start:"18:20",end:"19:05",title:"Upper Grid",modality:"strength",zone:3,thermal:"none",minutes:45,room:"Gauge Hall",lead:"A. Voss",places:12,note:"Alternating press and row sets on timed lanes."},{id:"HF-51",day:"fri",start:"06:15",end:"07:00",title:"Mixed Density",modality:"strength",zone:4,thermal:"none",minutes:45,room:"Gauge Hall",lead:"I. Maren",places:12,note:"Squat, loaded carry, and short erg conditioning circuit."},{id:"HF-52",day:"fri",start:"12:10",end:"12:40",title:"Ankle Ledger",modality:"mobility",zone:1,thermal:"none",minutes:30,room:"Mobility Grid",lead:"A. Voss",places:10,note:"Timed calf, ankle, and foot mobility holds."},{id:"HF-53",day:"fri",start:"17:40",end:"18:25",title:"Sauna Block",modality:"thermal",zone:1,thermal:"sauna",minutes:45,room:"Thermal Hall",lead:"N. Pell",places:8,note:"Dry sauna session with adjacent cool rinse shower."},{id:"HF-54",day:"fri",start:"18:40",end:"19:20",title:"Easy Spin",modality:"aerobic",zone:2,thermal:"none",minutes:40,room:"Erg Rail",lead:"S. Quill",places:16,note:"Easy aerobic bike spin with optional cadence cues."},{id:"HF-61",day:"sat",start:"08:00",end:"08:50",title:"Long Base",modality:"aerobic",zone:2,thermal:"none",minutes:50,room:"Erg Rail",lead:"S. Quill",places:18,note:"Longest continuous Zone 2 endurance session of the week."},{id:"HF-62",day:"sat",start:"09:05",end:"09:45",title:"Floor Flow",modality:"mobility",zone:1,thermal:"none",minutes:40,room:"Mobility Grid",lead:"A. Voss",places:14,note:"Continuous floor mobility sequence with accessible regressions."},{id:"HF-63",day:"sat",start:"10:00",end:"10:40",title:"Saturday Contrast",modality:"thermal",zone:2,thermal:"contrast",minutes:40,room:"Thermal Hall",lead:"N. Pell",places:8,note:"Timed alternating sauna and cold-plunge rounds."},{id:"HF-71",day:"sun",start:"09:00",end:"09:30",title:"Quiet Breath",modality:"breath",zone:1,thermal:"none",minutes:30,room:"Quiet Room",lead:"I. Maren",places:8,note:"Seated quiet down-regulation session."},{id:"HF-72",day:"sun",start:"09:45",end:"10:20",title:"Warm Room",modality:"thermal",zone:1,thermal:"sauna",minutes:35,room:"Thermal Hall",lead:"N. Pell",places:8,note:"Gentle Sunday sauna with hydration stations in the hall."},{id:"HF-73",day:"sun",start:"10:30",end:"11:00",title:"Easy Walk",modality:"aerobic",zone:1,thermal:"none",minutes:30,room:"Erg Rail",lead:"S. Quill",places:12,note:"Zone 1 incline treadmill walk at an easy conversational pace."}];function me(e){return k.find(t=>t.id===e)}function X(e,t){let a=!1;const n=d=>{const b=e.firstElementChild instanceof HTMLElement?e.firstElementChild:e,v=d.target;if(b!==e&&v instanceof Node&&b.contains(v))return!1;const p=b.getBoundingClientRect();return d.clientX<p.left||d.clientX>p.right||d.clientY<p.top||d.clientY>p.bottom||b!==e&&v===e},s=()=>{window.setTimeout(()=>{e.isConnected&&e.open&&e.close()},0)},i=d=>{if(d.button!==0){a=!1;return}a=d.target===e},o=()=>{a=!1},r=d=>{if(d.detail===0||!n(d))return;const b=a;a=!1,!(!b||d.target!==e)&&s()},u=d=>{d.key==="Escape"&&e.open&&e.close()};return(!e.hasAttribute("closedby")||e.getAttribute("closedby")==="any")&&(e.setAttribute("closedby","closerequest"),"closedBy"in e&&(e.closedBy="closerequest")),e.addEventListener("pointerdown",i),e.addEventListener("pointercancel",o),e.addEventListener("click",r),e.addEventListener("keydown",u),()=>{e.removeEventListener("pointerdown",i),e.removeEventListener("pointercancel",o),e.removeEventListener("click",r),e.removeEventListener("keydown",u)}}function J(e){if(!e.open)try{e.showModal(),delete e.dataset.fallback}catch{e.dataset.fallback="true",e.setAttribute("open","")}}const m=[1,2,3,4,5],he={1:1,2:2,3:3,4:5,5:8},pe={1:"Recovery",2:"Aerobic",3:"Tempo",4:"Threshold",5:"Hard"},fe="Weights: Z1 ×1, Z2 ×2, Z3 ×3, Z4 ×5, Z5 ×8.";function ee(e){return m.reduce((t,a)=>t+e[a],0)}function be(e){const t=Math.round(e*10)/10;return Number.isInteger(t)?String(t):t.toFixed(1)}function ye(e){const t=ee(e.shares);if(!(Number.isInteger(e.sessions)&&e.sessions>=1&&e.sessions<=8&&Number.isInteger(e.minutes)&&e.minutes>=20&&e.minutes<=90&&m.every(v=>{const p=e.shares[v];return Number.isInteger(p)&&p>=0&&p<=100})))return{ok:!1,sum:t,gap:100-t,reason:"inputs"};if(t!==100)return{ok:!1,sum:t,gap:100-t,reason:"shares"};const n=e.sessions*e.minutes,s={1:0,2:0,3:0,4:0,5:0};let i=0;for(const v of m){const p=n*e.shares[v]/100;s[v]=p,i+=p*he[v]}const o=e.shares[4]+e.shares[5],r=e.shares[1]+e.shares[2];let u=10,d="Short contrast after main session.";o>=40?(u=14,d="Contrast pair after peak session."):r>=70&&(u=20,d="Extended warmth without cold finish.");let b=1;return(e.sessions<=2||e.sessions>=7)&&(b=2),Math.round(i)>=500&&e.sessions>=5&&(b=2),{ok:!0,weeklyMinutes:n,zoneMinutes:s,index:Math.round(i),thermalMinutes:u,thermalLabel:d,restDays:b}}function ve(e){const t={1:e[1],2:e[2],3:e[3],4:e[4],5:e[5]},a=ee(t);if(a===100)return t;if(a<100)return t[2]=Math.min(100,t[2]+(100-a)),t;let n=a-100;const s=[2,5,4,3,1];for(const i of s){const o=Math.min(t[i],n);if(t[i]-=o,n-=o,n===0)break}return t}const D={base:{label:"Base week",sessions:4,minutes:45,shares:{1:15,2:50,3:20,4:10,5:5}},threshold:{label:"Threshold week",sessions:5,minutes:40,shares:{1:10,2:25,3:25,4:25,5:15}},recovery:{label:"Recovery week",sessions:3,minutes:40,shares:{1:40,2:45,3:15,4:0,5:0}}},te=["base","threshold","recovery"],ge=[{id:"none",label:"No thermal add-on"},{id:"contrast",label:"Contrast pair"},{id:"sauna",label:"Sauna only"},{id:"cold",label:"Cold only"}],we="Alex Maren",Ee="HF-14",Se="contrast",ke="haldenfeld-circuit-demo-v1",Le=/^[\p{L}\p{M}][\p{L}\p{M} .'-]{0,39}$/u;function Ae(e){return ge.some(t=>t.id===e)}function Ce(e){const t=e.trim().replace(/\s+/g," ");return t.length<2||!Le.test(t)?null:t.toLocaleLowerCase("en-US")}function xe(e,t,a){return`${e}|${t}|${a}|${ke}`}function He(e){let t=2166136261;for(let a=0;a<e.length;a+=1)t^=e.charCodeAt(a),t=Math.imul(t,16777619);return t>>>0}function $e(e,t,a){const n=He(xe(e,t,a)).toString(16).toUpperCase().padStart(8,"0");return`HF-${n.slice(0,4)}-${n.slice(4)}`}const x=[{id:"mon",label:"Monday",short:"Mon"},{id:"tue",label:"Tuesday",short:"Tue"},{id:"wed",label:"Wednesday",short:"Wed"},{id:"thu",label:"Thursday",short:"Thu"},{id:"fri",label:"Friday",short:"Fri"},{id:"sat",label:"Saturday",short:"Sat"},{id:"sun",label:"Sunday",short:"Sun"}],ae=[{id:"strength",label:"Strength"},{id:"aerobic",label:"Aerobic"},{id:"mobility",label:"Mobility"},{id:"breath",label:"Breath"},{id:"thermal",label:"Thermal"}],M=360,Q=900;function F(e){const t=x.find(a=>a.id===e);return t||{id:e,label:e,short:e}}function R(e){var t;return((t=ae.find(a=>a.id===e))==null?void 0:t.label)??e}function O(e){switch(e){case"none":return"No thermal";case"contrast":return"Contrast";case"sauna":return"Sauna";case"cold":return"Cold"}}function V(e){const t=x.findIndex(a=>a.id===e);return t<0?0:t}function ne(e,t){return e.filter(a=>!(t.day!=="all"&&a.day!==t.day||t.modality!=="all"&&a.modality!==t.modality||a.zone>t.maxZone||t.thermalOnly&&a.thermal==="none")).slice().sort((a,n)=>{const s=V(a.day)-V(n.day);return s!==0?s:a.start.localeCompare(n.start)})}function U(e){const[t,a]=e.split(":"),n=Number(t),s=Number(a);return!Number.isInteger(n)||!Number.isInteger(s)?M:n*60+s}function Y(e){return e<0?0:e>100?100:e}function ze(e,t){const a=Y((U(e)-M)/Q*100),n=Y((U(t)-M)/Q*100);return{left:a,width:Math.max(0,n-a)}}function Fe(e,t){const a=ne(e,{...t,day:"all"});return x.map(n=>{const s=a.filter(i=>i.day===n.id);return{id:n.id,label:n.label,short:n.short,count:s.length,blocks:s.map(i=>({...ze(i.start,i.end),zone:i.zone}))}})}function Ie(e,t){const a=t.day==="all"?"all days":F(t.day).label,n=t.modality==="all"?"all formats":R(t.modality),s=t.thermalOnly?"thermal circuits only":"thermal and dry circuits";return`${e} ${e===1?"circuit":"circuits"} · ${a} · ${n} · up to zone ${t.maxZone} · ${s}.`}k.length;const Me=""+new URL("hero-floor-CZKcc4Hy.webp",import.meta.url).href,Ne=""+new URL("thermal-suite-DlAmaRNL.webp",import.meta.url).href;function Te(){return`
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
              <p class="hf-kicker"><span>Conditioning &amp; thermal</span><span>Week 12</span></p>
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
            <h1 class="hf-display" id="studio-heading">Conditioning &amp;<br />thermal schedule</h1>
            <p class="hf-lead">
              24 weekly conditioning and thermal recovery circuits, a zone-load calculator, and a local trial pass.
            </p>
          </section>

          <aside class="hf-tile hf-invert hf-invert-band" aria-labelledby="week-heading">
            <div class="hf-invert-head">
              <p class="hf-index hf-index-invert">03</p>
              <h2 id="week-heading">Weekly circuits</h2>
            </div>
            <div class="hf-invert-row">
              <p class="hf-stat"><span id="session-total">24</span></p>
              <p class="hf-invert-copy">Weekly circuits across five rooms.</p>
            </div>
          </aside>
        </div>

        <figure class="hf-tile span-7 hf-media-tile">
          <img
            src="${Me}"
            alt="Conditioning hall with board-formed concrete walls, squat rigs, iron plates, and overhead daylight"
            width="1280"
            height="714"
            fetchpriority="high"
          />
          <figcaption class="hf-media-caption">
            <span class="hf-index">Floor 01</span>
            <span>Conditioning rig bay and track lane</span>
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
          <p class="hf-fine">Filter by day, format, max zone, or thermal access.</p>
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
          <p class="hf-fine">Select any circuit for room, capacity, and session details.</p>
          <div class="hf-list-head" aria-hidden="true">
            <span>When</span><span>Circuit</span><span>Format</span><span>Zone</span>
          </div>
          <div class="hf-list" id="schedule-list"></div>
          <p class="hf-empty" id="schedule-empty" hidden>No circuits match these filters.</p>
        </section>

        <section class="hf-tile span-5" id="pass" aria-labelledby="pass-heading">
          <p class="hf-index">07</p>
          <h2 id="pass-heading">Trial pass</h2>
          <p class="hf-fine">Local preview only — no reservation or payment is made.</p>
          <figure class="hf-suite-plate">
            <img
              src="${Ne}"
              alt="Concrete thermal recovery chamber with cold-plunge trough, brushed copper shower valve, and glass-fronted ash-wood sauna"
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
                <span>I understand this is a local demo pass, not a real booking or medical advice.</span>
              </label>
              <p class="hf-error" id="pass-error" role="alert"></p>
              <div class="hf-actions">
                <button type="submit" class="hf-primary" id="issue-pass">Generate trial pass</button>
                <button type="button" class="hf-chip" id="fill-sample">Fill sample guest</button>
              </div>
            </div>
          </form>
        </section>
      </div>
      </main>
      <footer class="hf-bento">
        <div class="hf-tile span-12 hf-footer">
          <p>Sample studio demo — classes, load calculations, and trial passes are illustrative only, not medical advice or live bookings.</p>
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
          <button type="button" class="hf-primary" id="detail-use">Use this circuit on the trial pass</button>
        </div>
      </div>
    </dialog>

    <dialog id="pass-dialog" class="hf-dialog" aria-labelledby="pass-title" aria-describedby="pass-disclaimer">
      <div class="hf-panel">
        <div class="hf-panel-head">
          <h2 id="pass-title">Local trial pass</h2>
          <button type="button" class="hf-chip" id="pass-close">Close</button>
        </div>
        <div class="hf-panel-body">
          <p class="hf-code" id="pass-code"></p>
          <p id="pass-summary"></p>
          <p id="pass-disclaimer">Local preview only — nothing was booked or billed, and this is not medical advice.</p>
          <button type="button" class="hf-chip" id="pass-copy">Copy code</button>
          <p class="hf-fine" id="pass-copy-status" aria-live="polite"></p>
        </div>
      </div>
    </dialog>
  `}const se=document.querySelector("#app");if(!(se instanceof HTMLElement))throw new Error("Haldenfeld Circuit mount node #app is missing.");se.innerHTML=Te();const c={day:"all",modality:"all",maxZone:5,thermalOnly:!1};let A=null,N=!1,T="",L=null;const H=ue("session-dialog"),I=ue("pass-dialog"),f=S("guest-name"),y=ce("pass-session"),E=ce("pass-addon"),w=S("pass-ack"),G=S("sessions-count"),q=S("session-minutes"),B=S("max-zone"),P=S("thermal-only"),Be=h("issue-pass");X(H);X(I);H.addEventListener("close",de);I.addEventListener("close",de);Ye($("day-chips"));je($("modality-chips"));Ke($("preset-row"));Je(y);l("session-total",String(k.length));l("load-formula",fe);h("theme-day").addEventListener("click",()=>W("daylight"));h("theme-eve").addEventListener("click",()=>W("evening"));h("reset-filters").addEventListener("click",Ze);h("balance-shares").addEventListener("click",qe);h("detail-close").addEventListener("click",()=>H.close());h("pass-close").addEventListener("click",()=>I.close());h("detail-use").addEventListener("click",Ge);h("fill-sample").addEventListener("click",_e);f.addEventListener("input",()=>f.removeAttribute("aria-invalid"));w.addEventListener("change",()=>w.removeAttribute("aria-invalid"));y.addEventListener("change",()=>{y.removeAttribute("aria-invalid"),E.removeAttribute("aria-invalid")});E.addEventListener("change",()=>{y.removeAttribute("aria-invalid"),E.removeAttribute("aria-invalid")});h("pass-copy").addEventListener("click",()=>{var t;const e=((t=document.getElementById("pass-code"))==null?void 0:t.textContent)??"";Qe(e)});B.addEventListener("input",()=>{const e=Number(B.value);et(e)&&(c.maxZone=e,g())});P.addEventListener("change",()=>{c.thermalOnly=P.checked,g()});for(const e of[G,q,...m.map(t=>_(t))])e.addEventListener("input",C);const ie=document.getElementById("pass-form");if(!(ie instanceof HTMLFormElement))throw new Error("Haldenfeld Circuit is missing #pass-form.");ie.addEventListener("submit",We);W("daylight");Pe();g();C();function Pe(){const e=[...document.querySelectorAll(".hf-key a")],t=["circuit","load","card","pass"];let a=null;const n=i=>{for(const o of e)o.getAttribute("href")===`#${i}`?o.setAttribute("aria-current","true"):o.removeAttribute("aria-current")},s=()=>{if(a){const o=document.getElementById(a),r=o==null?void 0:o.getBoundingClientRect();if(r&&r.top>=-48&&r.bottom>96){n(a);return}a=null}let i=t[0]??"circuit";for(const o of t){const r=document.getElementById(o);if(!r)continue;const u=r.getBoundingClientRect();if(u.top<=128&&u.bottom>160){i=o;break}}n(i)};for(const i of e)i.addEventListener("click",o=>{var d;o.preventDefault();const r=(i.getAttribute("href")??"").replace("#","");if(!r)return;a=r,n(r);const u=window.matchMedia("(prefers-reduced-motion: reduce)").matches;(d=document.getElementById(r))==null||d.scrollIntoView({block:"start",behavior:u?"auto":"smooth"})});s(),window.addEventListener("scroll",s,{passive:!0}),window.addEventListener("resize",s)}function W(e){var t;document.documentElement.dataset.theme=e,h("theme-day").setAttribute("aria-pressed",String(e==="daylight")),h("theme-eve").setAttribute("aria-pressed",String(e==="evening")),(t=document.querySelector('meta[name="theme-color"]'))==null||t.setAttribute("content",e==="evening"?"#101210":"#F3F0E6")}function Ze(){c.day="all",c.modality="all",c.maxZone=5,c.thermalOnly=!1,B.value="5",P.checked=!1,g()}function g(){const e=ne(k,c);l("schedule-count",Ie(e.length,c));const t=document.getElementById("schedule-empty");if(t&&(t.hidden=e.length>0),De(e),Re(),K("[data-day]","day",c.day),K("[data-modality]","modality",c.modality),l("max-zone-readout",`Z${c.maxZone}`),L){const a=L==="all"?document.querySelector('[data-day="all"]'):document.querySelector(`[data-ruler="${L}"]`);L=null,a==null||a.focus()}}function De(e){const t=$("schedule-list");t.replaceChildren();for(const a of e){const n=document.createElement("button");n.type="button",n.className="hf-row",n.dataset.session=a.id,n.setAttribute("aria-haspopup","dialog"),n.addEventListener("click",()=>Oe(a,n));const s=document.createElement("span");s.className="hf-when",s.textContent=`${F(a.day).short} ${a.start}`;const i=document.createElement("span");i.className="hf-row-title",i.textContent=a.title;const o=document.createElement("span");o.className="hf-row-meta";for(const u of[R(a.modality),O(a.thermal),a.room]){const d=document.createElement("span");d.textContent=u,o.append(d)}const r=document.createElement("span");r.className="hf-zone-badge",r.textContent=`Z${a.zone}`,n.append(s,i,o,r),t.append(n)}}function Re(){const e=$("ruler");e.replaceChildren();for(const t of Fe(k,c)){const a=document.createElement("button");a.type="button",a.className="hf-ruler",a.dataset.ruler=t.id,a.setAttribute("aria-pressed",String(c.day===t.id)),a.setAttribute("aria-label",`Show ${t.label}, ${t.count} ${t.count===1?"circuit":"circuits"} in the current filter`);const n=document.createElement("span");n.textContent=t.short;const s=document.createElement("span");s.className="hf-track",s.setAttribute("aria-hidden","true");for(const o of t.blocks){const r=document.createElement("span");r.className="hf-block",r.dataset.zone=String(o.zone),r.style.left=`${o.left}%`,r.style.width=`${o.width}%`,s.append(r)}const i=document.createElement("span");i.className="hf-ruler-count",i.textContent=String(t.count),a.append(n,s,i),a.addEventListener("click",()=>{c.day=c.day===t.id?"all":t.id,L=c.day,g()}),e.append(a)}}function oe(){document.querySelectorAll(".hf-row.is-open").forEach(e=>{e.classList.remove("is-open"),e.removeAttribute("aria-expanded")})}function Oe(e,t){T=e.id,oe(),t.classList.add("is-open"),t.setAttribute("aria-expanded","true"),l("detail-title",e.title),l("detail-when",`${F(e.day).label} ${e.start}–${e.end}`),l("detail-format",R(e.modality)),l("detail-zone",`Zone ${e.zone} ${pe[e.zone]}`),l("detail-heat",O(e.thermal)),l("detail-room",e.room),l("detail-lead",e.lead),l("detail-note",e.note),l("detail-places",`Capacity: ${e.places} ${e.places===1?"spot":"spots"} (not a live hold).`),A=t,J(H)}function Ge(){var e;T&&(y.value=T),N=!0,H.close(),(e=document.getElementById("pass-heading"))==null||e.scrollIntoView({block:"start",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}),f.focus()}function C(){const e=Ve();if(Ue(e),!e){l("load-value","—"),l("load-caption","Enter whole numbers inside the posted ranges."),l("load-legend",""),l("load-meta",""),j({1:0,2:0,3:0,4:0,5:0},!1);return}const t=ye(e);if(j(e.shares,t.ok),!t.ok){if(l("load-value","—"),t.reason==="shares"){const n=t.gap>0?`Add ${t.gap}`:`Remove ${Math.abs(t.gap)}`;l("load-caption",`Shares total ${t.sum}%. ${n}% to reach 100%.`)}else l("load-caption","Sessions: 1–8. Minutes: 20–90. Each share: 0–100%.");l("load-legend","Adjust shares to total 100%."),l("load-meta","");return}l("load-value",String(t.index)),l("load-caption","Weekly zone-load index."),l("load-legend",m.map(n=>`Z${n} ${be(t.zoneMinutes[n])} min`).join(" · "));const a=t.restDays===1?"1 easier day":`${t.restDays} easier days`;l("load-meta",`${t.thermalMinutes} min thermal: ${t.thermalLabel} Suggested rest: ${a}.`)}function j(e,t){const a=document.getElementById("load-bar");if(!a)return;a.replaceChildren();const n=m.reduce((i,o)=>i+e[o],0),s=m.map(i=>`Z${i} ${e[i]} percent`).join(", ");if(a.setAttribute("aria-label",n<=0?"Zone share bar is empty.":`${t?"Committed":"Draft"} shares. ${s}.`),!(n<=0))for(const i of m){if(e[i]<=0)continue;const o=document.createElement("span");o.dataset.zone=String(i),o.style.flex=`${e[i]} 0 0`,a.append(o)}}function qe(){const e=le();if(!e){C();return}re(ve(e)),C()}function We(e){e.preventDefault();const t=Ce(f.value),a=me(y.value),n=E.value;if(!t){f.setAttribute("aria-invalid","true"),l("pass-error","Enter a guest name of 2 to 40 letters. Spaces, apostrophes, and hyphens are allowed."),f.focus();return}if(f.removeAttribute("aria-invalid"),!a||!Ae(n)){y.setAttribute("aria-invalid","true"),E.setAttribute("aria-invalid","true"),l("pass-error","Choose a circuit and a thermal add-on."),y.focus();return}if(y.removeAttribute("aria-invalid"),E.removeAttribute("aria-invalid"),!w.checked){w.setAttribute("aria-invalid","true"),l("pass-error","Confirm that this is a local demo pass, not a booking, payment, or medical advice."),w.focus();return}w.removeAttribute("aria-invalid"),l("pass-error","");const s=$e(t,a.id,n);l("pass-code",s),l("pass-summary",`${a.title} · ${F(a.day).label} ${a.start}–${a.end} · ${O(n)} · ${f.value.trim()}`),l("pass-copy-status",""),A=Be,J(I)}function _e(){f.value=we,y.value=Ee,E.value=Se,w.checked=!0,f.removeAttribute("aria-invalid"),w.removeAttribute("aria-invalid"),l("pass-error",""),f.focus()}async function Qe(e){var t;try{if(!((t=navigator.clipboard)!=null&&t.writeText))throw new Error("Clipboard unavailable");await navigator.clipboard.writeText(e),l("pass-copy-status","Copied to clipboard.")}catch{l("pass-copy-status","Clipboard unavailable in this preview.")}}function Ve(){const e=Z(G),t=Z(q),a=le();return e===null||t===null||!a?null:{sessions:e,minutes:t,shares:a}}function le(){const e={1:0,2:0,3:0,4:0,5:0};for(const t of m){const a=Z(_(t));if(a===null)return null;e[t]=a}return e}function re(e){for(const t of m)_(t).value=String(e[t])}function Z(e){if(e.value.trim()==="")return null;const t=Number(e.value);return!Number.isInteger(t)||t<Number(e.min)||t>Number(e.max)?null:t}function Ue(e){for(const t of te){const a=document.querySelector(`[data-preset="${t}"]`);if(!a)continue;const n=D[t],s=e!==null&&e.sessions===n.sessions&&e.minutes===n.minutes&&m.every(i=>e.shares[i]===n.shares[i]);a.setAttribute("aria-pressed",String(s))}}function Ye(e){e.append(z("All days","day","all",()=>{c.day="all",g()}));for(const t of x)e.append(z(t.short,"day",t.id,()=>{c.day=t.id,g()}))}function je(e){e.append(z("All formats","modality","all",()=>{c.modality="all",g()}));for(const t of ae)e.append(z(t.label,"modality",t.id,()=>{c.modality=t.id,g()}))}function z(e,t,a,n){const s=document.createElement("button");return s.type="button",s.className="hf-chip",s.textContent=e,s.dataset[t]=a,s.setAttribute("aria-pressed","false"),s.addEventListener("click",n),s}function Ke(e){for(const t of te){const a=document.createElement("button");a.type="button",a.className="hf-chip",a.dataset.preset=t,a.textContent=D[t].label,a.setAttribute("aria-pressed","false"),a.addEventListener("click",()=>Xe(t)),e.append(a)}}function Xe(e){const t=D[e];G.value=String(t.sessions),q.value=String(t.minutes),re(t.shares),C()}function Je(e){e.replaceChildren();for(const t of x){const a=document.createElement("optgroup");a.label=t.label;for(const n of k){if(n.day!==t.id)continue;const s=document.createElement("option");s.value=n.id,s.textContent=`${n.start} ${n.title}`,a.append(s)}e.append(a)}}function K(e,t,a){document.querySelectorAll(e).forEach(n=>{n.setAttribute("aria-pressed",String(n.dataset[t]===a))})}function de(){if(oe(),N){N=!1;return}A==null||A.focus()}function et(e){return m.some(t=>t===e)}function _(e){return S(`share-${e}`)}function l(e,t){const a=document.getElementById(e);a&&(a.textContent=t)}function h(e){const t=document.getElementById(e);if(!(t instanceof HTMLButtonElement))throw new Error(`Haldenfeld Circuit is missing button #${e}.`);return t}function S(e){const t=document.getElementById(e);if(!(t instanceof HTMLInputElement))throw new Error(`Haldenfeld Circuit is missing input #${e}.`);return t}function ce(e){const t=document.getElementById(e);if(!(t instanceof HTMLSelectElement))throw new Error(`Haldenfeld Circuit is missing select #${e}.`);return t}function ue(e){const t=document.getElementById(e);if(!(t instanceof HTMLDialogElement))throw new Error(`Haldenfeld Circuit is missing dialog #${e}.`);return t}function $(e){const t=document.getElementById(e);if(!(t instanceof HTMLElement))throw new Error(`Haldenfeld Circuit is missing #${e}.`);return t}
