(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const i of a.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function l(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=l(s);fetch(s.href,a)}})();const I=[{id:"delayed",label:"Delayed tape",latency:"15-minute synthetic delay",monthlyPerSeat:40,monthlyPerSeatCents:4e3},{id:"consolidated",label:"Consolidated tape",latency:"Fabricated consolidated print",monthlyPerSeat:90,monthlyPerSeatCents:9e3},{id:"depth",label:"Depth notebook",latency:"Synthetic book, five levels",monthlyPerSeat:160,monthlyPerSeatCents:16e3}],W=22e3,S=1,F=24;function O(e){const t=Number.isFinite(e.seats)?Math.floor(e.seats):S,l=Math.min(F,Math.max(S,t)),n=I.find(a=>a.id===e.feedId)??I[0],s=l*n.monthlyPerSeatCents+(e.researchAnnex?W:0);if(s%100!==0)throw new Error("Ledger Quill seat quote produced a fractional dollar.");return{seats:l,feed:n,researchAnnex:e.researchAnnex,monthlyTotal:s/100,monthlyTotalCents:s}}function y(e){const t=e<0,l=Math.abs(Math.trunc(e)),n=Math.floor(l/100),s=l%100,a=`${n.toLocaleString("en-US")}.${String(s).padStart(2,"0")}`;return`${t?"-":""}$${a}`}const Le="ledger-quill-cfg-v1";function ue(e){let t=2166136261;for(let l=0;l<e.length;l+=1)t^=e.charCodeAt(l),t=Math.imul(t,16777619);return(t>>>0).toString(16).toUpperCase().padStart(8,"0")}function he(e){const t=e.researchAnnex?"annex":"no-annex",l=`${Le}|${e.seats}|${e.feed.id}|${t}`;return`LQ-CFG-${ue(l)}`}const B={readingRoom:"LQ-CFG-598339FB",desk:"LQ-CFG-A912BEDE",floor:"LQ-CFG-88FDE2BD"};for(const e of I)if(e.monthlyPerSeatCents!==e.monthlyPerSeat*100)throw new Error(`Feed ${e.id} cent rate drifted from the dollar rate.`);const Ne=[[{seats:4,feedId:"delayed",researchAnnex:!1},B.readingRoom],[{seats:6,feedId:"consolidated",researchAnnex:!0},B.desk],[{seats:16,feedId:"depth",researchAnnex:!0},B.floor]];for(const[e,t]of Ne){const l=he(O(e));if(l!==t)throw new Error(`Published configuration code drifted to ${l}; expected ${t}.`)}const L=48,w=18,P=4218,fe=6,te=1240,Ae=P-fe,Te=10,Ie=16,Pe=[{id:"syn",symbol:"LQ-SYN",title:"Sample print",priorCents:Ae,note:"Published fixture. The board opens on this print."},{id:"nib",symbol:"LQ-NIB",title:"Nib rule",priorCents:1874,note:"A thinner name on the same clock."},{id:"vel",symbol:"LQ-VEL",title:"Vellum cross",priorCents:6404,note:"Its own walk, same timestamps."},{id:"ink",symbol:"LQ-INK",title:"Ink well",priorCents:11230,note:"The tall print in this rotation."},{id:"ann",symbol:"LQ-ANN",title:"Annex note",priorCents:890,note:"The low print in this rotation."},{id:"rul",symbol:"LQ-RUL",title:"Rule line",priorCents:2560,note:"A mid print. Same session clock."},{id:"gal",symbol:"LQ-GAL",title:"Gall blend",priorCents:7345,note:"A mid print with its own sizes."},{id:"fol",symbol:"LQ-FOL",title:"Folio cut",priorCents:15110,note:"The high print. It stays on this page."}];function R(e){return Number.parseInt(ue(e),16)}function ne(e,t){const l=R(`${e}|step|${t}`),n=(l&1)===0?-1:1,s=1+(l>>>1)%5;return n*s}function Fe(e,t,l){return l>0?"buy":l<0?"sell":(R(`${e}|side|${t}`)&1)===0?"buy":"sell"}function Me(e){const t=34200+e*20,l=Math.floor(t/3600),n=Math.floor(t%3600/60),s=t%60;return[l,n,s].map(a=>String(a).padStart(2,"0")).join(":")}function me(e,t){return 20+R(`${e}|sz|${t}`)%16*5}function ze(e,t){const l=Math.max(50,Math.round(t*.85)),n=Math.round(t*1.15),s=[t];for(let a=1;a<L;a+=1){let o=(s[a-1]??t)+ne(e,a);o<l&&(o=l),o>n&&(o=n),s.push(o)}return s}function Oe(){const e=new Array(L).fill(P),t=3600,l=4900;for(let n=w+1;n<L;n+=1){let a=(e[n-1]??P)+ne("LQ-SYN",n);a<t&&(a=t),a>l&&(a=l),e[n]=a}for(let n=w-1;n>=0;n-=1){let a=(e[n+1]??P)-ne("LQ-SYN",n+1);a<t&&(a=t),a>l&&(a=l),e[n]=a}return e[w]=P,e}function Be(){const e=Array.from({length:L},(n,s)=>me("LQ-SYN",s)),t=e.slice(0,w).reduce((n,s)=>n+s,0),l=te-t;if(l<20||l>400)throw new Error(`Ledger Quill fixture print size ${l} is outside the thin-tape band.`);return e[w]=l,e}function _(e,t,l){const n=e[t];if(!n)throw new Error(`Ledger Quill is missing ${l} print ${t}.`);return n}function ie(e,t,l){const n=[];let s=0,a=0;for(let i=0;i<L;i+=1){const o=t[i],c=l[i];if(o===void 0||c===void 0)throw new Error(`Ledger Quill is missing a ${e.symbol} step at ${i}.`);const h=i===0?o:t[i-1]??o,r=o-h;s+=c,a+=o*c,n.push({index:i,timeLabel:Me(i),priceCents:o,size:c,side:Fe(e.symbol,i,r),tickCents:r,volume:s,vwapCents:Math.round(a/s)})}return{...e,prints:n}}function Re(){return Pe.map(e=>{if(e.id==="syn")return ie(e,Oe(),Be());const t=ze(e.symbol,e.priorCents),l=t.map((n,s)=>me(e.symbol,s));return ie(e,t,l)})}const Y=Re();function be(e){return Y.find(t=>t.id===e)??Y[0]}function oe(e,t,l){const n=Math.max(0,t-l+1),s=[];for(let a=t;a>=n;a-=1){const i=_(e.prints,a,e.symbol);s.push({index:i.index,timeLabel:i.timeLabel,priceCents:i.priceCents,size:i.size,side:i.side,tickCents:i.tickCents})}return s}function Qe(e,t,l,n){if(n<=0)return{bids:[],asks:[]};const s=1+R(`${e}|spr|${l}`)%3,a=t-1,i=a+Math.max(2,s+1),o=[],c=[];for(let r=0;r<n;r+=1)o.push({priceCents:a-r,size:100+R(`${e}|bs|${l}|${r}`)%40*25,barPercent:0}),c.push({priceCents:i+r,size:100+R(`${e}|as|${l}|${r}`)%40*25,barPercent:0});const h=Math.max(1,...o.map(r=>r.size),...c.map(r=>r.size));for(const r of[...o,...c])r.barPercent=Math.round(r.size/h*100);return{bids:o,asks:c}}function Ue(e){return e==="depth"?5:e==="consolidated"?1:0}function qe(e){if(!Number.isFinite(e))return w;const t=Math.floor(e);return t<0?0:t>=L?L-1:t}function ye(e){const t=qe(e)+1;return t>=L?0:t}function _e(){return Y.map(e=>({id:e.id,symbol:e.symbol,title:e.title}))}function De(e,t,l){const n=t==="delayed"?w:qe(l),s=be(e),a=_(s.prints,n,s.symbol),i=Ue(t),o=Qe(s.symbol,a.priceCents,n,i),c=o.bids[0]??null,h=o.asks[0]??null,r={id:s.id,symbol:s.symbol,title:s.title,note:s.note,priorCents:s.priorCents,index:a.index,timeLabel:a.timeLabel,priceCents:a.priceCents,changeCents:a.priceCents-s.priorCents,tickCents:a.tickCents,size:a.size,side:a.side,volume:a.volume,vwapCents:a.vwapCents,spreadCents:c&&h?h.priceCents-c.priceCents:null,bid:c,ask:h},b=_(s.prints,0,s.symbol);return{feedId:t,visibleIndex:n,printNumber:n+1,printCount:L,held:t==="delayed",active:r,bids:o.bids,asks:o.asks,rows:oe(s,n,Te),blotterRows:oe(s,n,Ie),pathPrices:s.prints.slice(0,n+1).map(f=>f.priceCents),pathStart:b.timeLabel,pathEnd:a.timeLabel,watch:Y.map(f=>{const q=_(f.prints,n,f.symbol);return{id:f.id,symbol:f.symbol,title:f.title,priceCents:q.priceCents,changeCents:q.priceCents-f.priorCents}})}}function ve(e){return e==="delayed"?{note:"Held on the fixture print. Bid, ask, and the notebook stay off.",bookTitle:"Notebook off"}:e==="depth"?{note:"Five levels around the latest print. The list is fixed.",bookTitle:"Depth notebook"}:{note:"Top of book beside the latest print. The list is fixed.",bookTitle:"Top of book"}}function m(e){const t=e<0,l=Math.abs(Math.trunc(e)),n=Math.floor(l/100),s=l%100,a=`${n.toLocaleString("en-US")}.${String(s).padStart(2,"0")}`;return t?`-${a}`:a}function E(e){return Math.trunc(e).toLocaleString("en-US")}function We(e){return e>0?"Up":e<0?"Down":"Unchanged"}function Z(e){return e===0?"Unchanged":`${We(e)} ${m(Math.abs(e))}`}function ge(e,t){const l=e===0?"Unchanged vs prior":`${Z(e)} vs prior`,n=t===0?"unchanged on the tick":`${t>0?"uptick":"downtick"} ${m(Math.abs(t))}`;return`${l}, ${n}`}function V(e){return e>0?"up":e<0?"down":"flat"}function Ye(e,t){if(e.length===0)return{line:"160,48 160,48",baselineY:48,dotX:160,dotY:48};const l=320,n=96,s=8,a=Math.min(t,...e),i=Math.max(t,...e),o=Math.max(1,i-a),c=v=>s+(1-(v-a)/o)*(n-s*2),h=v=>e.length<=1?l/2:s+v/(e.length-1)*(l-s*2),r=e.map((v,M)=>`${h(M).toFixed(2)},${c(v).toFixed(2)}`),b=r[0];r.length===1&&b&&r.push(b);const f=e.length-1,q=e[f]??t;return{line:r.join(" "),baselineY:Number(c(t).toFixed(2)),dotX:Number(h(f).toFixed(2)),dotY:Number(c(q).toFixed(2))}}function H(e){const t=e.active,l=t.bid&&t.ask?` Bid ${m(t.bid.priceCents)}, ask ${m(t.ask.priceCents)}.`:" Book off.";return`${t.symbol} ${m(t.priceCents)}, ${ge(t.changeCents,t.tickCents)}. Volume ${E(t.volume)}.${l}`}const se=be("syn"),Q=_(se.prints,w,se.symbol);if(Q.priceCents!==P||Q.priceCents-se.priorCents!==fe||Q.volume!==te)throw new Error(`Ledger Quill fixture drifted to ${Q.priceCents} / ${Q.volume}; expected ${P} and volume ${te}.`);for(const e of Y)for(const t of e.prints)if(!Number.isInteger(t.priceCents)||t.priceCents<=0||!Number.isInteger(t.size)||t.size<=0)throw new Error(`Ledger Quill print ${e.symbol} #${t.index} is not a positive integer cent quote.`);function C(e,t){const l=e.querySelector(t);if(!l)throw new Error(`Ledger Quill is missing ${t}.`);return l}function Ce(e,t,l){e.replaceChildren(),t.forEach((n,s)=>{const a=document.createElement("tr");a.className=n.side==="buy"?"is-buy":"is-sell",s===0&&l&&a.classList.add("is-fresh"),X(a,n.timeLabel,"lq-mono"),X(a,n.side==="buy"?"Buy":"Sell",""),X(a,m(n.priceCents),"lq-num"),X(a,E(n.size),"lq-num"),e.append(a)})}function X(e,t,l){const n=document.createElement("td");l&&(n.className=l),n.textContent=t,e.append(n)}function $e(e,t){const l=V(t.active.changeCents);e.classList.remove("is-up","is-down","is-flat"),e.classList.add(l==="up"?"is-up":l==="down"?"is-down":"is-flat");const n=Ye(t.pathPrices,t.active.priorCents),s=e.querySelector(".lq-path-line");s&&s.setAttribute("points",n.line);const a=e.querySelector(".lq-path-base");a&&(a.setAttribute("x1","8"),a.setAttribute("x2","312"),a.setAttribute("y1",String(n.baselineY)),a.setAttribute("y2",String(n.baselineY)));const i=e.querySelector(".lq-path-dot");i&&(i.setAttribute("cx",String(n.dotX)),i.setAttribute("cy",String(n.dotY)),i.setAttribute("r","3"));const o=e.querySelector("title");o&&(o.textContent=`${t.active.symbol} path, last ${m(t.active.priceCents)}, ${Z(t.active.changeCents)} from prior ${m(t.active.priorCents)}.`)}function xe(e){return`${e.pathStart} to ${e.pathEnd}. Dashed line is the prior close, ${m(e.active.priorCents)}.`}function u(e,t,l){C(e,t).textContent=l}function ke(e,t,l,n){if(e.replaceChildren(),t.length===0||l.length===0){const r=document.createElement("p");r.className="lq-book-empty",r.textContent=n,e.append(r);return}const s=document.createElement("table");s.className="lq-ladder";const a=document.createElement("caption");a.textContent="Best bid and ask on the first row.";const i=document.createElement("thead"),o=document.createElement("tr");for(const r of["Bid size","Bid","Ask","Ask size"]){const b=document.createElement("th");b.scope="col",b.textContent=r,o.append(b)}i.append(o);const c=document.createElement("tbody"),h=Math.min(t.length,l.length);for(let r=0;r<h;r+=1){const b=t[r],f=l[r];if(!b||!f)continue;const q=document.createElement("tr");q.append(de(b,"lq-bid-size"),re(b.priceCents),re(f.priceCents),de(f,"lq-ask-size")),c.append(q)}s.append(a,i,c),e.append(s)}function re(e){const t=document.createElement("td");return t.className="lq-num",t.textContent=m(e),t}function de(e,t){const l=document.createElement("td");return l.className=`lq-num ${t}`,l.style.setProperty("--lq-bar",`${e.barPercent}%`),l.textContent=E(e.size),l}function je(e,t,l){const n=ve(t.feedId),s=t.active,a=V(s.changeCents),i=C(e,"#lq-quotehead");i.classList.remove("is-up","is-down","is-flat"),i.classList.add(a==="up"?"is-up":a==="down"?"is-down":"is-flat"),u(e,"#lq-symbol",s.symbol),u(e,"#lq-symbol-title",s.title),u(e,"#lq-last",m(s.priceCents)),u(e,"#lq-direction",ge(s.changeCents,s.tickCents));const o=I.find(r=>r.id===t.feedId);u(e,"#lq-feed-chip",(o==null?void 0:o.label)??"Tape"),u(e,"#lq-feed-note",n.note),u(e,"#lq-clock",s.timeLabel),u(e,"#lq-print-count",`Print ${t.printNumber} of ${t.printCount}`),u(e,"#lq-book-heading",n.bookTitle),u(e,"#lq-path-caption",xe(t));const c=C(e,"#lq-held");c.hidden=!t.held,s.bid&&s.ask&&s.spreadCents!==null?(u(e,"#lq-bid",m(s.bid.priceCents)),u(e,"#lq-bid-size",E(s.bid.size)),u(e,"#lq-ask",m(s.ask.priceCents)),u(e,"#lq-ask-size",E(s.ask.size)),u(e,"#lq-spread",m(s.spreadCents))):(u(e,"#lq-bid","Off"),u(e,"#lq-bid-size",""),u(e,"#lq-ask","Off"),u(e,"#lq-ask-size",""),u(e,"#lq-spread","Off")),u(e,"#lq-volume",E(s.volume)),u(e,"#lq-vwap",m(s.vwapCents)),u(e,"#lq-tick",s.tickCents===0?"Unchanged":`${s.tickCents>0?"Uptick":"Downtick"} ${m(Math.abs(s.tickCents))}`);const h=C(e,"#lq-track-bar");h.style.width=`${t.printNumber/t.printCount*100}%`;for(const r of t.watch){const b=e.querySelector(`[data-symbol="${r.id}"]`);if(!b)continue;b.setAttribute("aria-pressed",r.id===s.id?"true":"false");const f=b.querySelector("[data-watch-last]"),q=b.querySelector("[data-watch-change]");f&&(f.textContent=m(r.priceCents)),q&&(q.textContent=Z(r.changeCents),q.classList.remove("is-up","is-down","is-flat"),q.classList.add(V(r.changeCents)==="up"?"is-up":V(r.changeCents)==="down"?"is-down":"is-flat"))}Ce(C(e,"#lq-prints-body"),t.rows,l),$e(C(e,"#lq-path"),t),ke(C(e,"#lq-book-body"),t.bids,t.asks,"The delayed tape does not show a bid, an ask, or the notebook.")}function N(e,t,l){const n=document.createElement("div"),s=document.createElement("dt");s.textContent=t;const a=document.createElement("dd");a.className="lq-num",a.textContent=l,n.append(s,a),e.append(n)}function Xe(e,t){const l=t.active,n=ve(t.feedId);u(e,"#lq-blotter-kicker",l.title),u(e,"#lq-blotter-title",l.symbol),u(e,"#lq-blotter-note",`${l.note} Fabricated. Not a live market.`),u(e,"#lq-blotter-caption",xe(t)),u(e,"#lq-blotter-book-heading",n.bookTitle);const s=e.querySelector("#lq-blotter-path-title");s&&(s.textContent=`${l.symbol} path`),$e(C(e,"#lq-blotter-svg"),t);const a=C(e,"#lq-blotter-metrics");a.replaceChildren(),N(a,"Last",m(l.priceCents)),N(a,"Vs prior",Z(l.changeCents)),N(a,"Volume",E(l.volume)),N(a,"VWAP",m(l.vwapCents)),l.bid&&l.ask&&l.spreadCents!==null?(N(a,"Bid",`${m(l.bid.priceCents)} x ${E(l.bid.size)}`),N(a,"Ask",`${m(l.ask.priceCents)} x ${E(l.ask.size)}`),N(a,"Spread",m(l.spreadCents))):N(a,"Book","Off on this feed"),ke(C(e,"#lq-blotter-book"),t.bids,t.asks,n.note),Ce(C(e,"#lq-blotter-prints"),t.blotterRows,!1)}function ce(e){let t=!1,l=!1,n=null;const s=i=>{const o=e.getBoundingClientRect();return i.clientX<o.left||i.clientX>o.right||i.clientY<o.top||i.clientY>o.bottom},a=i=>{if(!e.open)return;const o=n;n=null,e.close(),!(!i||!o)&&requestAnimationFrame(()=>{e.open||document.contains(o)&&o.focus()})};return e.addEventListener("cancel",i=>{i.preventDefault(),a(!0)}),e.addEventListener("pointerdown",i=>{t=s(i),l=!t}),e.addEventListener("pointerup",i=>{t&&s(i)&&e.open&&a(!0),t=!1}),e.addEventListener("pointercancel",()=>{t=!1,l=!1}),e.addEventListener("click",i=>{const o=i.target===e&&s(i);if(l){l=!1,o&&i.stopPropagation();return}o&&e.open&&a(!0)},!0),{open(i,o){n=i,e.open||e.showModal();const c=e.querySelector(o);c?c.focus():e.focus()},close(i){a((i==null?void 0:i.restore)!==!1)},isOpen:()=>e.open}}const we=document.querySelector("#app");if(!we)throw new Error("Ledger Quill mount node #app is missing.");const k=we,Se=[{id:"board",label:"Board"},{id:"book",label:"Book"},{id:"bundles",label:"Bundles"},{id:"compare",label:"Comparison"},{id:"feeds",label:"Feeds"},{id:"configure",label:"Price a desk"}],Ge=800,g=[{id:"reading-room",name:"Reading room",summary:"A small room for a delayed tape, without the annex.",seats:4,feedId:"delayed",researchAnnex:!1,recommended:!1},{id:"desk",name:"Desk",summary:"The opening quote: a consolidated tape and the research annex.",seats:6,feedId:"consolidated",researchAnnex:!0,recommended:!0},{id:"floor",name:"Floor",summary:"A larger room with the depth notebook and the annex.",seats:16,feedId:"depth",researchAnnex:!0,recommended:!1}],ae=window.matchMedia("(prefers-reduced-motion: reduce)"),d={seats:6,feedId:"consolidated",researchAnnex:!0,savedCode:"",symbolId:"syn",playhead:w,playing:!ae.matches};let ee=0,$=null,x=null;function pe(e){return`<nav class="lq-nav" aria-label="${e}">
    ${Se.map(t=>`<a href="#${t.id}" data-section="${t.id}">${t.label}</a>`).join("")}
  </nav>`}function p(e){const t=k.querySelector(e);if(!t)throw new Error(`Ledger Quill is missing ${e}.`);return t}function G(e){return I.find(t=>t.id===e)??I[0]}function Ve(){return O(d)}function D(e,t){return e.seats===t.seats&&e.feedId===t.feed.id&&e.researchAnnex===t.researchAnnex}function He(e,t){const l=e.trim();if(!/^\d+(\.\d+)?$/.test(l))return`Enter a whole number from ${S} to ${F}. The quote is using ${t.seats} ${t.seats===1?"seat":"seats"} until you do.`;const n=Number(l);return Number.isInteger(n)?n<S?`The desk quotes at least ${S} seat. This total uses ${t.seats}.`:n>F?`The desk quotes at most ${F} seats. This total uses ${t.seats}.`:"":`Partial seats are not sold. This total uses ${t.seats}.`}function j(){return ae.matches}function le(){return De(d.symbolId,d.feedId,d.playhead)}function Ee(){return document.activeElement instanceof HTMLElement?document.activeElement:null}function K(e){const t=p("#lq-live");t.textContent="",window.setTimeout(()=>{t.textContent=e},40)}function T(e){const t=le();return je(k,t,e&&!j()),t}function A(){const e=p("#lq-play"),t=p("#lq-step"),l=p("#lq-pulse"),n=d.feedId==="delayed";e.disabled=n,t.disabled=n,e.textContent=n?"Tape held":d.playing?"Pause tape":"Play tape",e.setAttribute("aria-pressed",!n&&d.playing?"true":"false"),l.classList.toggle("is-on",!n&&d.playing&&!j())}function U(){window.clearInterval(ee),ee=0,!(!d.playing||d.feedId==="delayed"||j())&&(ee=window.setInterval(()=>{d.playhead=ye(d.playhead),T(!0),A()},Ge))}function Ke(){const e=Ve();k.innerHTML=`
    <div class="lq-page">
      <p class="lq-disclosure" role="note">Demo disclosure · Not investment advice. Nothing here is an order or a bill.</p>
      <header class="lq-bar">
        <a class="lq-brand" href="#board">
          <svg class="lq-mark" viewBox="0 0 32 32" aria-hidden="true">
            <rect width="32" height="32" rx="4" fill="currentColor"/>
            <path d="M9 23.5c5.2-.6 9.2-5.2 11.4-12.2" fill="none" stroke="#F4F7F8" stroke-width="2" stroke-linecap="round"/>
            <path d="M20.2 11.2l4.2-1.6-1.4 4.1z" fill="#F4F7F8"/>
          </svg>
          <span>Ledger Quill</span>
        </a>
        ${pe("Launch")}
      </header>
      <main>
        <section class="lq-terminal" id="board" aria-labelledby="launch-heading">
          <div class="lq-term-top">
            <div>
              <p class="lq-kicker">Opening rotation</p>
              <p class="lq-term-lead">Eight names, one clock, a fixed list of prints.</p>
            </div>
            <div class="lq-term-tools">
              <p class="lq-play-state">
                <span id="lq-pulse" class="lq-pulse" aria-hidden="true"></span>
                <span id="lq-clock" class="lq-mono">09:36:00</span>
                <span id="lq-print-count">Print 19 of 48</span>
              </p>
              <div class="lq-tool-row">
                <button type="button" class="lq-primary" id="lq-play" aria-pressed="false">Play tape</button>
                <button type="button" id="lq-step">Step print</button>
                <button type="button" id="lq-fixture">Fixture print</button>
                <button type="button" id="lq-open-blotter">Open blotter</button>
              </div>
            </div>
          </div>
          <div class="lq-quotehead" id="lq-quotehead">
            <div class="lq-quote-id">
              <h1 id="launch-heading">
                <span class="lq-symbol" id="lq-symbol">LQ-SYN</span>
                <span class="lq-last lq-num" id="lq-last">42.18</span>
              </h1>
              <p class="lq-symbol-title" id="lq-symbol-title">Sample print</p>
            </div>
            <div class="lq-quote-side">
              <p class="lq-chip" id="lq-feed-chip">Consolidated tape</p>
              <p class="lq-direction" id="lq-direction"></p>
              <p class="lq-feed-note" id="lq-feed-note"></p>
            </div>
          </div>
          <dl class="lq-metrics">
            <div>
              <dt>Bid</dt>
              <dd><span id="lq-bid" class="lq-num">Off</span><span id="lq-bid-size" class="lq-metric-sub"></span></dd>
            </div>
            <div>
              <dt>Ask</dt>
              <dd><span id="lq-ask" class="lq-num">Off</span><span id="lq-ask-size" class="lq-metric-sub"></span></dd>
            </div>
            <div>
              <dt>Spread</dt>
              <dd id="lq-spread" class="lq-num">Off</dd>
            </div>
            <div>
              <dt><span>Volume</span><span class="lq-dt-sub">Through print</span></dt>
              <dd id="lq-volume" class="lq-num">0</dd>
            </div>
            <div>
              <dt>VWAP</dt>
              <dd id="lq-vwap" class="lq-num">0.00</dd>
            </div>
            <div>
              <dt>Tick</dt>
              <dd id="lq-tick" class="lq-num">Unchanged</dd>
            </div>
          </dl>
          <p id="lq-held" class="lq-held" hidden>Delayed tape. Held on the fixture print. Play and step stay off, and the notebook stays off.</p>
          <div class="lq-track" aria-hidden="true"><span id="lq-track-bar"></span></div>
          <div class="lq-watch" id="lq-watch" role="group" aria-label="Names on this rotation"></div>
          <div class="lq-split">
            <div class="lq-tape-panel">
              <div class="lq-panel-head">
                <h2 id="lq-tape-heading">Prints</h2>
              </div>
              <table class="lq-prints">
                <caption class="lq-sr">Latest prints, newest first. Buy and sell are written in the side column.</caption>
                <thead>
                  <tr>
                    <th scope="col">Time</th>
                    <th scope="col">Side</th>
                    <th scope="col">Price</th>
                    <th scope="col">Size</th>
                  </tr>
                </thead>
                <tbody id="lq-prints-body"></tbody>
              </table>
            </div>
            <div id="book" role="region" aria-labelledby="lq-book-heading">
              <div class="lq-panel-head">
                <h2 id="lq-book-heading">Top of book</h2>
              </div>
              <figure class="lq-path">
                <svg id="lq-path" viewBox="0 0 320 96" role="img" aria-labelledby="lq-path-title">
                  <title id="lq-path-title">Session path</title>
                  <line class="lq-path-base" x1="8" x2="312" y1="48" y2="48"></line>
                  <polyline class="lq-path-line" fill="none" points=""></polyline>
                  <circle class="lq-path-dot" cx="160" cy="48" r="3"></circle>
                </svg>
                <figcaption id="lq-path-caption"></figcaption>
              </figure>
              <div id="lq-book-body"></div>
            </div>
          </div>
          <p class="lq-term-foot">Fabricated rotation. Not a live market.</p>
        </section>
        <div class="lq-grid">
          <div class="lq-main">
            <section id="bundles" aria-labelledby="bundles-heading">
              <h2 id="bundles-heading">Published bundles</h2>
              <p class="lq-intro">Each bundle is a fixed example. Choosing one writes those seats, that feed, and the annex into the quote. The monthly price is the same function as the configurator.</p>
              <div class="lq-bundles">
                ${g.map(n=>{const s=O(n),a=D(n,e);return`<button type="button" class="lq-bundle${n.recommended?" is-recommended":""}${a?" is-selected":""}" data-bundle="${n.id}" aria-pressed="${a?"true":"false"}">
                    <span class="lq-bundle-flags">
                      ${n.recommended?"<span>Recommended</span>":"<span>Published example</span>"}
                      <span class="lq-showing" ${a?"":"hidden"}>Showing in the quote</span>
                    </span>
                    <span class="lq-bundle-name">${n.name}</span>
                    <span class="lq-bundle-summary">${n.summary}</span>
                    <span class="lq-spec">${n.seats} seats</span>
                    <span class="lq-spec">${G(n.feedId).label}</span>
                    <span class="lq-spec">${n.researchAnnex?"Research annex":"No annex"}</span>
                    <span class="lq-price">${y(s.monthlyTotalCents)}<span>/mo</span></span>
                  </button>`}).join("")}
              </div>
            </section>
            <section id="compare" aria-labelledby="compare-heading">
              <h2 id="compare-heading">What each bundle includes</h2>
              <p class="lq-intro">The monthly totals use the same seats, feed, and annex as the cards above. Choosing a column writes that bundle into the quote.</p>
              <div class="lq-table-wrap">
                <table class="lq-compare">
                  <caption>Published bundle comparison. Prices are the same function as the quote.</caption>
                  <thead>
                    <tr>
                      <th scope="col">Included</th>
                      ${g.map(n=>{const s=D(n,e);return`<th scope="col" data-bundle-col="${n.id}"${s?' class="is-current"':""}>${n.name}<span class="lq-showing"${s?"":" hidden"}>Showing in the quote</span></th>`}).join("")}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">Seats</th>
                      ${g.map(n=>`<td data-bundle-col="${n.id}">${n.seats}</td>`).join("")}
                    </tr>
                    <tr>
                      <th scope="row">Feed</th>
                      ${g.map(n=>`<td data-bundle-col="${n.id}">${G(n.feedId).label}</td>`).join("")}
                    </tr>
                    <tr>
                      <th scope="row">Latency label</th>
                      ${g.map(n=>`<td data-bundle-col="${n.id}">${G(n.feedId).latency}</td>`).join("")}
                    </tr>
                    <tr>
                      <th scope="row">Per seat</th>
                      ${g.map(n=>`<td class="lq-money" data-bundle-col="${n.id}">${y(G(n.feedId).monthlyPerSeatCents)}</td>`).join("")}
                    </tr>
                    <tr>
                      <th scope="row">Research annex</th>
                      ${g.map(n=>`<td data-bundle-col="${n.id}">${n.researchAnnex?y(W):"Not included"}</td>`).join("")}
                    </tr>
                    <tr>
                      <th scope="row">Monthly total</th>
                      ${g.map(n=>`<td class="lq-money" data-bundle-col="${n.id}">${y(O(n).monthlyTotalCents)}</td>`).join("")}
                    </tr>
                    <tr>
                      <th scope="row">Use this bundle</th>
                      ${g.map(n=>`<td data-bundle-col="${n.id}"><button type="button" class="lq-choose" data-bundle="${n.id}" aria-pressed="${D(n,e)?"true":"false"}">Price ${n.name}</button></td>`).join("")}
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
            <section id="feeds" aria-labelledby="feeds-heading">
              <h2 id="feeds-heading">What changes between feeds</h2>
              <p class="lq-intro">The same rotation is on the board. Delayed holds the fixture print. Consolidated shows the top of book. Depth shows five levels.</p>
              <div class="lq-table-wrap">
                <table>
                  <caption>Synthetic feed comparison. None of these rows is a live market.</caption>
                  <thead>
                    <tr><th scope="col">Feed</th><th scope="col">Latency label</th><th scope="col">Per seat</th></tr>
                  </thead>
                  <tbody>
                    ${I.map(n=>`<tr><th scope="row">${n.label}</th><td>${n.latency}</td><td class="lq-money">${y(n.monthlyPerSeatCents)}</td></tr>`).join("")}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
          <form class="lq-config" id="configure" aria-labelledby="config-heading" novalidate>
            <h2 id="config-heading">Price a desk</h2>
            <p class="lq-intro">The quote stays in this browser. Saving writes a local reference and does not send an order.</p>
            <ol class="lq-steps">
              <li>Set the seat count. The desk quotes whole seats from ${S} to ${F}.</li>
              <li>Choose the feed, and whether the research annex is on.</li>
              <li>Save the configuration. The page stamps a reference and does not bill a seat.</li>
            </ol>
            <div class="lq-field">
              <label for="lq-seats">Seats (${S}-${F})</label>
              <input id="lq-seats" name="seats" type="number" inputmode="numeric" min="${S}" max="${F}" step="1" value="${e.seats}" aria-describedby="lq-seat-note" />
              <p id="lq-seat-note" class="lq-note"></p>
            </div>
            <fieldset>
              <legend>Feed</legend>
              ${I.map(n=>`<label class="lq-choice"><input type="radio" name="feed" value="${n.id}" ${n.id===e.feed.id?"checked":""} /> <span>${n.label}<span class="lq-choice-meta">${y(n.monthlyPerSeatCents)} per seat, ${n.latency}</span></span></label>`).join("")}
            </fieldset>
            <label class="lq-choice"><input id="lq-annex" type="checkbox" ${e.researchAnnex?"checked":""} /> <span>Research annex<span class="lq-choice-meta">${y(W)} per month, flat, for the whole desk</span></span></label>
            <dl class="lq-lines" id="lq-lines"></dl>
            <p id="lq-total" class="lq-total" aria-live="polite"></p>
            <button type="submit">Save this configuration</button>
            <p class="lq-hint">The Desk bundle, which this page opens on, saves as <span class="lq-code">${B.desk}</span>. Reading room saves as ${B.readingRoom}. Floor saves as ${B.floor}.</p>
            <div id="lq-status" class="lq-receipt" hidden></div>
          </form>
        </div>
      
<div class="demo-disclosure-note">Ledger Quill is a fabricated demo brand. Prices, feeds, and the sample tape are synthetic. This page is not a broker, an exchange, or investment advice.</div>
</main>
      <footer class="lq-footer">
        ${pe("On this page")}
        <p>Ledger Quill is a demo brand. The opening rotation is a fixed list. Not a broker, not an exchange, and not investment advice.</p>
        <p>No order is sent. No seat is billed. The reference code is computed on this page from the quote.</p>
      </footer>
      <dialog id="lq-blotter" class="lq-dialog lq-dialog-dark" aria-labelledby="lq-blotter-title" aria-describedby="lq-blotter-note">
        <div class="lq-dialog-head">
          <div class="lq-dialog-titles">
            <p class="lq-kicker" id="lq-blotter-kicker">Blotter</p>
            <h2 id="lq-blotter-title">LQ-SYN</h2>
          </div>
          <button type="button" class="lq-close" id="lq-blotter-close">Close</button>
        </div>
        <div class="lq-dialog-body">
          <p id="lq-blotter-note"></p>
          <dl class="lq-metrics lq-metrics-dialog" id="lq-blotter-metrics"></dl>
          <figure class="lq-path">
            <svg id="lq-blotter-svg" viewBox="0 0 320 96" role="img" aria-labelledby="lq-blotter-path-title">
              <title id="lq-blotter-path-title">Session path</title>
              <line class="lq-path-base" x1="8" x2="312" y1="48" y2="48"></line>
              <polyline class="lq-path-line" fill="none" points=""></polyline>
              <circle class="lq-path-dot" cx="160" cy="48" r="3"></circle>
            </svg>
            <figcaption id="lq-blotter-caption"></figcaption>
          </figure>
          <h3 id="lq-blotter-book-heading">Top of book</h3>
          <div id="lq-blotter-book"></div>
          <div class="lq-table-scroll">
            <table class="lq-prints">
              <caption>Prints through this moment, newest first.</caption>
              <thead>
                <tr>
                  <th scope="col">Time</th>
                  <th scope="col">Side</th>
                  <th scope="col">Price</th>
                  <th scope="col">Size</th>
                </tr>
              </thead>
              <tbody id="lq-blotter-prints"></tbody>
            </table>
          </div>
        </div>
      </dialog>
      <dialog id="lq-slip" class="lq-dialog" aria-labelledby="lq-slip-title" aria-describedby="lq-slip-detail lq-slip-code lq-slip-caveat">
        <div class="lq-dialog-head">
          <h2 id="lq-slip-title">Configuration slip</h2>
          <button type="button" class="lq-close" id="lq-slip-close">Close</button>
        </div>
        <div class="lq-dialog-body">
          <p id="lq-slip-detail"></p>
          <dl class="lq-lines" id="lq-slip-lines"></dl>
          <p id="lq-slip-total" class="lq-total"></p>
          <p id="lq-slip-code" class="lq-code"></p>
          <p id="lq-slip-caveat">No order was sent. Nothing was billed. The same seats, feed, and annex always stamp this code.</p>
        </div>
      </dialog>
      <p id="lq-live" class="lq-sr" aria-live="polite"></p>
    </div>
  `,Je();const t=p("#lq-blotter"),l=p("#lq-slip");$=ce(t),x=ce(l),p("#lq-blotter-close").addEventListener("click",()=>{$==null||$.close()}),p("#lq-slip-close").addEventListener("click",()=>{x==null||x.close()}),p("#lq-open-blotter").addEventListener("click",()=>{Ze()}),p("#lq-play").addEventListener("click",()=>{d.feedId!=="delayed"&&(d.playing=!d.playing,U(),A(),K(d.playing?"Playing the rotation.":H(le())))}),p("#lq-step").addEventListener("click",()=>{if(d.feedId==="delayed")return;d.playhead=ye(d.playhead);const n=T(!0);A(),K(H(n))}),p("#lq-fixture").addEventListener("click",()=>{d.symbolId="syn",d.playhead=w;const n=T(!1);A(),K(H(n))}),p("#lq-seats").addEventListener("input",n=>{const s=n.target.value,a=Number(s);d.seats=Number.isFinite(a)?a:S,d.savedCode="",z()}),k.querySelectorAll('input[name="feed"]').forEach(n=>{n.addEventListener("change",()=>{n.checked&&(d.feedId=n.value,d.savedCode="",z(),T(!1),U(),A())})}),p("#lq-annex").addEventListener("change",n=>{d.researchAnnex=n.target.checked,d.savedCode="",z()}),k.querySelectorAll("[data-bundle]").forEach(n=>{n.addEventListener("click",()=>{var o;const s=g.find(c=>c.id===n.dataset.bundle);if(!s)return;d.seats=s.seats,d.feedId=s.feedId,d.researchAnnex=s.researchAnnex,d.savedCode="";const a=p("#lq-seats");a.value=String(s.seats),k.querySelectorAll('input[name="feed"]').forEach(c=>{c.checked=c.value===s.feedId}),p("#lq-annex").checked=s.researchAnnex,z(),T(!1),U(),A();const i=j();(o=document.getElementById("configure"))==null||o.scrollIntoView({behavior:i?"auto":"smooth",block:"start"}),a.focus()})}),p("form").addEventListener("submit",n=>{n.preventDefault();const s=p("#lq-seats"),a=O({seats:Number(s.value),feedId:d.feedId,researchAnnex:d.researchAnnex});d.seats=a.seats,d.researchAnnex=a.researchAnnex,d.feedId=a.feed.id,s.value=String(a.seats),d.savedCode=he(a),z(),et(a)}),ae.addEventListener("change",()=>{j()&&(d.playing=!1),U(),T(!1),A()}),tt(),T(!1),z(),A(),U()}function Je(){const e=p("#lq-watch");for(const t of _e()){const l=document.createElement("button");l.type="button",l.className="lq-watch-btn",l.dataset.symbol=t.id;const n=document.createElement("span");n.className="lq-watch-symbol",n.textContent=t.symbol;const s=document.createElement("span");s.className="lq-watch-title",s.textContent=t.title;const a=document.createElement("span");a.className="lq-num lq-watch-last",a.dataset.watchLast="true";const i=document.createElement("span");i.className="lq-num lq-watch-change",i.dataset.watchChange="true",l.append(n,s,a,i),l.addEventListener("click",()=>{d.symbolId=t.id;const o=T(!1);K(H(o))}),e.append(l)}}function Ze(){const e=Ee();x!=null&&x.isOpen()&&x.close({restore:!1}),Xe(k,le());const t=p("#lq-blotter");t.scrollTop=0,$==null||$.open(e,"#lq-blotter-close")}function et(e){const t=Ee();$!=null&&$.isOpen()&&$.close({restore:!1});const l=g.find(h=>D(h,e)),n=e.seats===1?"seat":"seats",s=e.researchAnnex?"research annex on":"research annex off",a=p("#lq-slip-detail");a.textContent=l?`${e.seats} ${n}, ${e.feed.label}, ${s}. This is the ${l.name} bundle.`:`${e.seats} ${n}, ${e.feed.label}, ${s}. This is not one of the three published bundles.`;const i=p("#lq-slip-lines");i.replaceChildren();const o=e.seats*e.feed.monthlyPerSeatCents;J(i,"Seats",`${e.seats} x ${y(e.feed.monthlyPerSeatCents)}`,y(o)),J(i,"Research annex",e.researchAnnex?"Flat fee for the desk":"Not included",e.researchAnnex?y(W):"Off"),p("#lq-slip-total").textContent=`${y(e.monthlyTotalCents)} per month.`,p("#lq-slip-code").textContent=d.savedCode;const c=p("#lq-slip");c.scrollTop=0,x==null||x.open(t,"#lq-slip-close")}function tt(){const e=Se.map(a=>a.id),t=new Map,l=a=>{k.querySelectorAll("[data-section]").forEach(i=>{i.dataset.section===a?i.setAttribute("aria-current","location"):i.removeAttribute("aria-current")})},n=e.map(a=>document.getElementById(a)).filter(a=>a!==null),s=new IntersectionObserver(a=>{for(const c of a)t.set(c.target.id,c.isIntersecting?c.intersectionRatio:0);let i="",o=0;for(const c of e){const h=t.get(c)??0;h>o&&(i=c,o=h)}i&&l(i)},{rootMargin:"-12% 0px -50% 0px",threshold:[0,.2,.45,.7]});n.forEach(a=>s.observe(a)),l(e[0]??"board")}function z(){const e=p("#lq-seats"),t=O({seats:Number.isFinite(Number(e.value))?Number(e.value):d.seats,feedId:d.feedId,researchAnnex:d.researchAnnex});d.seats=t.seats;const l=He(e.value,t),n=p("#lq-seat-note");n.textContent=l,e.setAttribute("aria-invalid",l?"true":"false");const s=p("#lq-lines"),a=t.seats*t.feed.monthlyPerSeatCents;s.replaceChildren(),J(s,"Seats",`${t.seats} x ${y(t.feed.monthlyPerSeatCents)}`,y(a)),J(s,"Research annex",t.researchAnnex?"Flat fee for the desk":"Not included",t.researchAnnex?y(W):"Off");const i=t.seats===1?"seat":"seats";p("#lq-total").textContent=`${y(t.monthlyTotalCents)} per month. ${t.seats} ${i}, ${t.feed.label}.`;for(const f of g){const q=D(f,t);k.querySelectorAll(`[data-bundle="${f.id}"]`).forEach(v=>{v.classList.toggle("is-selected",q),v.setAttribute("aria-pressed",q?"true":"false");const M=v.querySelector(".lq-showing");M&&(M.hidden=!q)}),k.querySelectorAll(`[data-bundle-col="${f.id}"]`).forEach(v=>{v.classList.toggle("is-current",q),v.querySelectorAll(".lq-showing").forEach(M=>{M.hidden=!q})})}const o=p("#lq-status");if(!d.savedCode){o.hidden=!0,o.replaceChildren();return}o.hidden=!1,o.replaceChildren();const c=document.createElement("p");c.className="lq-receipt-title",c.textContent="Saved on this page";const h=document.createElement("p");h.textContent=`${t.seats} ${t.seats===1?"seat":"seats"}, ${t.feed.label}, ${t.researchAnnex?"research annex on":"research annex off"}, ${y(t.monthlyTotalCents)} per month.`;const r=document.createElement("p");r.className="lq-code",r.textContent=d.savedCode;const b=document.createElement("p");b.textContent="No order was sent. Nothing was billed. The same seats, feed, and annex always stamp this code.",o.append(c,h,r,b)}function J(e,t,l,n){const s=document.createElement("div"),a=document.createElement("dt");a.textContent=t;const i=document.createElement("dd");i.textContent=l;const o=document.createElement("dd");n.startsWith("$")&&(o.className="lq-money"),o.textContent=n,s.append(a,i,o),e.append(s)}Ke();
