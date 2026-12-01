var V=Object.defineProperty;var Y=(e,t,r)=>t in e?V(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var b=(e,t,r)=>Y(e,typeof t!="symbol"?t+"":t,r);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const l of s)if(l.type==="childList")for(const n of l.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&i(n)}).observe(document,{childList:!0,subtree:!0});function r(s){const l={};return s.integrity&&(l.integrity=s.integrity),s.referrerPolicy&&(l.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?l.credentials="include":s.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function i(s){if(s.ep)return;s.ep=!0;const l=r(s);fetch(s.href,l)}})();const x={hearth:"Hearth",orchard:"Orchard",cellar:"Cellar",tide:"Tide"},X={brand:"Orchard Kiln House"},w=[{id:"spring",label:"Spring Forage",issueNo:"19",dateline:"Issue 19 · From 6 May 2027",headline:"Spring hearth menu",lede:"Wild garlic, nettles, new peas, and forced rhubarb from the morning bread oven.",produce:["Wild garlic","Nettles","New peas","Forced rhubarb","Green garlic"],chefNote:"Bread oven service featuring wild nettles, mussels, roasted lamb saddle, and forced rhubarb.",firing:"Bread oven only",supperPriceUsd:96,lunchPriceUsd:64,lunchCourses:"01, 02, and 05",courses:[{id:"spring-rye",number:"01",name:"Smoke butter and rye",summary:"Warm rye from the morning bake, butter held at the oven mouth, and flaky salt.",technique:"The butter sits in a crock at the bread-oven mouth for twenty minutes, then is beaten with a spoon of whey so it stays soft on hot bread.",ingredients:["Rye flour","Water","Salt","Cultured butter","Whey"],allergenNote:"Gluten (rye) and dairy.",pairing:"Saltmere Bittersweet cider",heat:"Bread oven, low"},{id:"spring-nettle",number:"02",name:"Nettle broth, mussel, lemon thyme",summary:"Green nettle broth, warm coastal mussel, and fresh lemon thyme.",technique:"Nettles are blanched, shocked, and blended with the mussel liquor. The shell is warmed, not boiled, so the meat stays sweet.",ingredients:["Nettles","Mussel","Lemon thyme","Onion","Salt"],allergenNote:"Shellfish.",pairing:"Calden White, tank sample",heat:"Stock pot"},{id:"spring-lamb",number:"03",name:"Lamb saddle, green garlic, charred onion",summary:"Short lamb saddle roasted pink with green garlic and grate-charred onion.",technique:"The saddle is tied, salted overnight, and roasted in the bread oven after the loaves come out. It rests, then is sliced across the grain.",ingredients:["Lamb saddle","Green garlic","Onion","Olive oil","Black pepper"],allergenNote:"No major allergens listed; prepared in an oven shared with bread.",pairing:"Reach Field Red",heat:"Bread oven, falling"},{id:"spring-goat",number:"04",name:"Goat cheese, honey, young rosemary",summary:"Fresh hill-dairy goat cheese, warm blossom honey, and young rosemary tips.",technique:"The cheese is brought to room temperature. Honey is warmed lightly before pouring.",ingredients:["Goat cheese","Honey","Rosemary"],allergenNote:"Dairy.",pairing:"Verjus and chilled soda",heat:"No fire"},{id:"spring-rhubarb",number:"05",name:"Rhubarb, brown butter, oat",summary:"Covered roasted forced rhubarb, brown-butter oat crumb, and cold cream.",technique:"Rhubarb roasts covered so it softens without browning, then sits on a crumb of browned butter and toasted oats.",ingredients:["Rhubarb","Butter","Oats","Cream","Sugar"],allergenNote:"Dairy; oats stored alongside wheat.",pairing:"Unaged pomace",heat:"Bread oven, covered pan"}],pours:[{id:"spring-cider",name:"Saltmere Bittersweet",vessel:"House cider",note:"Crisp orchard cider that balances smoked butter."},{id:"spring-white",name:"Calden White",vessel:"Tank sample",note:"Coastal white with green apple and saline finish."},{id:"spring-pomace",name:"House pomace",vessel:"Unaged",note:"Clear, warming digestif served alongside rhubarb."}]},{id:"summer",label:"Summer Tide",issueNo:"20",dateline:"Issue 20 · From 14 July 2027",headline:"Summer grill menu",lede:"Chilled cucumbers, day-boat pollock, grilled squash, and brick-pressed chicken.",produce:["Tomato","Cucumber","Fennel","Green strawberry","Peach"],chefNote:"Warm-weather grill service with day-boat fish, summer squash, and stone fruit.",firing:"Grill and a short kiln",supperPriceUsd:104,lunchPriceUsd:70,lunchCourses:"01, 02, and 05",courses:[{id:"summer-cucumber",number:"01",name:"Chilled cucumber, dill oil, rye crumb",summary:"Cold salted cucumbers dressed in dill oil with toasted rye crumb.",technique:"Cucumbers are salted for fifteen minutes, rinsed, and folded with dill oil. The crumb is dried in the oven that morning.",ingredients:["Cucumber","Dill","Olive oil","Rye crumb","Salt"],allergenNote:"Gluten (rye crumb).",pairing:"Calden White, served cold",heat:"No fire on the cucumbers"},{id:"summer-pollock",number:"02",name:"Pollock, green strawberry, fennel",summary:"Raw sliced day-boat pollock with green strawberries and shaved fennel.",technique:"The fish is trimmed, kept on ice, and cut to order. Acid comes from the strawberries, not a long cure.",ingredients:["Pollock","Green strawberry","Fennel","Olive oil","Salt"],allergenNote:"Fish.",pairing:"Calden White",heat:"None"},{id:"summer-squash",number:"03",name:"Grilled squash, chili, whey",summary:"Char-marked summer squash, warm chili oil, and cold cultured whey.",technique:"Squash is cut lengthwise, oiled, and grilled until tender. Whey is spooned on at the pass.",ingredients:["Summer squash","Chili","Whey","Olive oil","Salt"],allergenNote:"Dairy (whey).",pairing:"Verjus and soda",heat:"Grill"},{id:"summer-chicken",number:"04",name:"Chicken under a brick, charred lemon, oregano",summary:"Spatchcocked chicken pressed crisp under brick with blackened lemon and oregano.",technique:"The bird is salted the day before, pressed under a foil-wrapped brick, and turned once. Lemon is charred separately so it does not steam the skin.",ingredients:["Chicken","Lemon","Oregano","Olive oil","Salt"],allergenNote:"No major allergens listed; cooked on a grill shared with bread.",pairing:"Reach Field Red, lightly chilled",heat:"Grill, then a short rest"},{id:"summer-peach",number:"05",name:"Peach, olive-oil cake, cream",summary:"Warm grilled peaches over tender olive-oil cake and lightly sweetened cream.",technique:"Peaches are halved and warmed on the grill for a minute. The cake is baked in the morning and split while it is still tender.",ingredients:["Peach","Wheat flour","Olive oil","Egg","Cream","Sugar"],allergenNote:"Gluten, egg, and dairy.",pairing:"Unaged pomace, over ice",heat:"Morning oven, then a warm grill"}],pours:[{id:"summer-white",name:"Calden White",vessel:"Cold pour",note:"Crisp citrus peel and fennel notes, served cold."},{id:"summer-verjus",name:"Orchard verjus",vessel:"With soda",note:"Unfermented green apple juice lengthened with soda; zero-proof."},{id:"summer-red",name:"Reach Field Red",vessel:"Lightly chilled",note:"Light red served chilled for chicken and grilled vegetables."}]},{id:"autumn",label:"Autumn Kiln",issueNo:"21",dateline:"Issue 21 · From 7 October 2027",headline:"Autumn kiln menu",lede:"Ash-roasted beets, wild mushrooms, crisp duck breast with plum, and orchard quince.",produce:["Quince","Beet","Plum","Celery root","Wild mushroom"],chefNote:"Full brick-kiln service with root vegetables, duck breast, and orchard quince.",firing:"Full kiln",supperPriceUsd:112,lunchPriceUsd:76,lunchCourses:"01, 02, and 05",courses:[{id:"autumn-beet",number:"01",name:"Roasted beet, walnut, smoked cream",summary:"Ash-roasted beets, cracked walnuts, and lightly smoked clotted cream.",technique:"Beets roast in their skins until a knife finds no resistance. Cream is held at the kiln mouth, then salted.",ingredients:["Beet","Walnut","Cream","Salt","Thyme"],allergenNote:"Tree nuts and dairy.",pairing:"Saltmere Bittersweet",heat:"Ash bed of the kiln"},{id:"autumn-mushroom",number:"02",name:"Mushroom toast, aged cheddar, thyme",summary:"Thick house-loaf toast, thyme-braised mushrooms, and freshly grated aged cheddar.",technique:"Mushrooms are cooked until dry, then finished with stock. Cheddar is grated at the pass so it melts on arrival.",ingredients:["Mushroom","Bread","Aged cheddar","Thyme","Stock"],allergenNote:"Gluten and dairy.",pairing:"Reach Field Red",heat:"Stove, then the kiln edge"},{id:"autumn-duck",number:"03",name:"Duck breast, plum, bitter leaves",summary:"Crisp-skinned duck breast, fat-roasted plum, and dressed bitter leaves.",technique:"The breast starts skin-side down in a cold pan. Rendered fat cooks the plum while the breast rests.",ingredients:["Duck breast","Plum","Bitter leaves","Salt","Vinegar"],allergenNote:"No major allergens listed.",pairing:"Reach Field Red",heat:"Pan, then a rest by the kiln"},{id:"autumn-celery",number:"04",name:"Celery root, brown butter, hazelnut",summary:"Seared celery-root slab in browned butter with toasted hazelnuts.",technique:"The root is steamed until tender, then seared in browned butter with toasted hazelnuts added off the heat.",ingredients:["Celery root","Butter","Hazelnut","Salt"],allergenNote:"Dairy and tree nuts.",pairing:"Calden White",heat:"Pan"},{id:"autumn-quince",number:"05",name:"Quince tart, bay, clotted cream",summary:"Bay-poached orchard quince on short crust with clotted cream.",technique:"Quince is poached with bay until rosy, sliced, and laid on short pastry baked that afternoon.",ingredients:["Quince","Bay","Wheat flour","Butter","Clotted cream","Sugar"],allergenNote:"Gluten and dairy.",pairing:"House pomace",heat:"Stove, then the bread side of the kiln"}],pours:[{id:"autumn-red",name:"Reach Field Red",vessel:"Cask sample",note:"Plum skin and a dry finish paired for duck."},{id:"autumn-cider",name:"Saltmere Bittersweet",vessel:"House cider",note:"Dry orchard cider served alongside roasted beets and walnuts."},{id:"autumn-pomace",name:"House pomace",vessel:"Unaged",note:"Warm, unsweetened pour alongside quince tart."}]},{id:"winter",label:"Winter Cellar",issueNo:"22",dateline:"Issue 22 · From 12 January 2028",headline:"Winter cellar menu",lede:"Cold oysters, parsnip soup, braised beef cheek, bitter greens, and blood orange.",produce:["Blood orange","Parsnip","Apple","Savoy cabbage","Horseradish"],chefNote:"Slow braises, root stocks, and winter citrus from the cellar.",firing:"Stock pot and a low fire",supperPriceUsd:108,lunchPriceUsd:72,lunchCourses:"01, 02, and 05",courses:[{id:"winter-oyster",number:"01",name:"Oyster, apple granite, chive",summary:"Shucked cold oyster, scraped apple granite, and cut chive.",technique:"Apple juice is frozen and scraped. The oyster is opened to order and served cold with cut chives.",ingredients:["Oyster","Apple","Chive","Salt"],allergenNote:"Shellfish.",pairing:"Calden White",heat:"None"},{id:"winter-parsnip",number:"02",name:"Parsnip soup, brown butter, rye",summary:"Velvety roasted parsnip soup, browned butter, and a rye cracker.",technique:"Parsnips are roasted and blended with light stock, finished with separately browned butter.",ingredients:["Parsnip","Stock","Butter","Rye cracker","Salt"],allergenNote:"Dairy and gluten.",pairing:"Saltmere Bittersweet",heat:"Oven, then a blender"},{id:"winter-beef",number:"03",name:"Beef cheek, carrot, horseradish",summary:"Slow-braised beef cheek, glazed carrots, and freshly grated horseradish.",technique:"The cheek is seared and braised in stock through the afternoon, with carrots added for the final hour.",ingredients:["Beef cheek","Carrot","Horseradish","Stock","Salt"],allergenNote:"No major allergens listed.",pairing:"Reach Field Red",heat:"Low oven, long braise"},{id:"winter-greens",number:"04",name:"Bitter greens, anchovy, crumbs",summary:"Warm wilted bitter greens, melted anchovy dressing, and toasted rye crumbs.",technique:"Anchovy dissolves into olive oil in a wide pan before bitter greens wilt and finish with dried rye crumbs.",ingredients:["Bitter greens","Anchovy","Olive oil","Rye crumbs","Lemon"],allergenNote:"Fish and gluten.",pairing:"Calden White",heat:"Stove"},{id:"winter-orange",number:"05",name:"Blood orange, olive oil, dark chocolate",summary:"Chilled blood orange segments, bitter olive oil, and snapped dark chocolate.",technique:"Oranges are segmented cold and plated with snapped dark chocolate and first-press olive oil.",ingredients:["Blood orange","Olive oil","Dark chocolate","Salt"],allergenNote:"Dark chocolate may contain soy lecithin.",pairing:"House pomace",heat:"None"}],pours:[{id:"winter-red",name:"Reach Field Red",vessel:"Cellar temperature",note:"Structured red poured at cellar temperature for braised beef cheek."},{id:"winter-white",name:"Calden White",vessel:"Cool, not iced",note:"Saline citrus notes paired with oysters and bitter greens."},{id:"winter-pomace",name:"House pomace",vessel:"Unaged",note:"Short warming pour served beside blood orange and dark chocolate."}]}],_=[{id:"spring-thu-6-supper",seasonId:"spring",service:"supper",label:"Thu 6 May 2027 · Supper · 18:30"},{id:"spring-fri-7-lunch",seasonId:"spring",service:"lunch",label:"Fri 7 May 2027 · Lunch · 12:30"},{id:"spring-sat-8-supper",seasonId:"spring",service:"supper",label:"Sat 8 May 2027 · Supper · 21:00"},{id:"spring-sun-9-lunch",seasonId:"spring",service:"lunch",label:"Sun 9 May 2027 · Lunch · 12:30"},{id:"summer-wed-14-supper",seasonId:"summer",service:"supper",label:"Wed 14 Jul 2027 · Supper · 18:30"},{id:"summer-fri-16-lunch",seasonId:"summer",service:"lunch",label:"Fri 16 Jul 2027 · Lunch · 12:30"},{id:"summer-sat-17-supper",seasonId:"summer",service:"supper",label:"Sat 17 Jul 2027 · Supper · 21:00"},{id:"summer-sun-18-lunch",seasonId:"summer",service:"lunch",label:"Sun 18 Jul 2027 · Lunch · 12:30"},{id:"autumn-thu-7-supper",seasonId:"autumn",service:"supper",label:"Thu 7 Oct 2027 · Supper · 18:30"},{id:"autumn-fri-8-lunch",seasonId:"autumn",service:"lunch",label:"Fri 8 Oct 2027 · Lunch · 12:30"},{id:"autumn-sat-9-supper",seasonId:"autumn",service:"supper",label:"Sat 9 Oct 2027 · Supper · 18:30"},{id:"autumn-sun-10-lunch",seasonId:"autumn",service:"lunch",label:"Sun 10 Oct 2027 · Lunch · 12:30"},{id:"winter-wed-12-supper",seasonId:"winter",service:"supper",label:"Wed 12 Jan 2028 · Supper · 18:30"},{id:"winter-fri-14-lunch",seasonId:"winter",service:"lunch",label:"Fri 14 Jan 2028 · Lunch · 12:30"},{id:"winter-sat-15-supper",seasonId:"winter",service:"supper",label:"Sat 15 Jan 2028 · Supper · 18:30"},{id:"winter-sun-16-lunch",seasonId:"winter",service:"lunch",label:"Sun 16 Jan 2028 · Lunch · 12:30"}],N=[{id:"kiln-hall",name:"Kiln Hall",seats:28,partyLimit:8,summary:"Long tables beside the brick kiln arch; 28 seats, parties up to 8.",detail:"28 total seats; table inquiries up to 8 guests.",bestFor:"evening supper"},{id:"orchard-gallery",name:"Orchard Gallery",seats:18,partyLimit:6,summary:"Brighter glass-walled room overlooking the courtyard; 18 seats, parties up to 6.",detail:"18 total seats; table inquiries up to 6 guests.",bestFor:"daylight lunch"},{id:"salt-counter",name:"Salt Counter",seats:9,partyLimit:4,summary:"Nine stools facing the open kitchen pass; parties up to 4.",detail:"9 counter seats; table inquiries up to 4 guests.",bestFor:"watching the pass"}],E=[{id:"firing-log",theme:"hearth",title:"How the kiln is fed",standfirst:"Three daily firings timed for bread, roasting, and slow resting.",paragraphs:["The brick arch at the back of Kiln Hall is fed three times a day: a morning bread fire, an afternoon lull, and a supper fire that falls gradually while roasts rest.","Temperatures are matched to each course rather than kept at peak flame, and clean wood ash is swept out for the kitchen garden beds."],readMinutes:3,byline:"Kitchen notes"},{id:"orchard-floor",theme:"orchard",title:"Cooking from the orchard",standfirst:"Seasonal menus shift with quince, sharp apples, rhubarb, and stone fruit.",paragraphs:["Quince, tart apples, and rhubarb anchor the tasting menu through the year. Dishes change when fruit ripens rather than on fixed calendar dates.","If peaches arrive late or frost comes early, the five-course firing adapts to what comes off the trees that week."],readMinutes:3,byline:"Kitchen notes"},{id:"cellar-rules",theme:"cellar",title:"Cellar pairing principles",standfirst:"Four guidelines behind the wines, cider, and zero-proof pours.",paragraphs:["Pours are chosen to hold up beside warm hearth plates—pairing crisp orchard cider with roots, chilled coastal whites with shellfish, and dry reds with duck or braised beef.","Pairings are optional by the glass, with zero-proof verjus and cold water always available."],readMinutes:2,byline:"Kitchen notes"},{id:"harbor-list",theme:"tide",title:"Morning harbor catch",standfirst:"Fish and shellfish courses are finalized after the day boat lands.",paragraphs:["Twice weekly the day boat delivers what came off the line: pollock in summer, sweet mussels in spring, and cold oysters through winter.","The kitchen writes the tide course each morning based solely on the catch in the crate."],readMinutes:3,byline:"Kitchen notes"}];function R(e){const t=w.find(r=>r.id===e);if(!t)throw new Error(`Unknown season: ${e}`);return t}function q(e){return N.find(t=>t.id===e)}function C(e,t){return _.filter(r=>!(r.seasonId!==e||t&&r.service!==t))}function T(e,t){let r=!1;const i=c=>{const o=e.getBoundingClientRect();return c.clientX<o.left||c.clientX>o.right||c.clientY<o.top||c.clientY>o.bottom};let s=!1,l=!1;const n=c=>{const o=e;if(!(o instanceof HTMLElement))return!1;const u=c.target;if(u instanceof Node&&o.contains(u)&&u!==o)return!1;const g=o.getBoundingClientRect(),y=c.clientX<g.left||c.clientX>g.right||c.clientY<g.top||c.clientY>g.bottom;return u===o?y:y||u===e||u instanceof Node&&e.contains(u)&&!o.contains(u)},h=()=>{window.setTimeout(()=>{e.isConnected&&e.open&&e.close()},0)},p=c=>{r=i(c),s=!0,l=n(c)},f=c=>{const o=r&&i(c);r=!1,o&&e.open&&h()},m=c=>{if(c.detail===0){s=!1,l=!1;return}const o=n(c),u=s,g=s&&!l;s=!1,l=!1,!g&&(!o||u||h())};return(!e.hasAttribute("closedby")||e.getAttribute("closedby")==="any")&&(e.setAttribute("closedby","closerequest"),"closedBy"in e&&(e.closedBy="closerequest")),e.addEventListener("pointerdown",p),e.addEventListener("pointerup",f),e.addEventListener("click",m),()=>{e.removeEventListener("pointerdown",p),e.removeEventListener("pointerup",f),e.removeEventListener("click",m)}}function Z(e,t,r){const i=t.trim().toLowerCase();return e.filter(s=>r!=="all"&&s.theme!==r?!1:i?`${s.title} ${s.standfirst} ${s.paragraphs.join(" ")} ${s.theme}`.toLowerCase().includes(i):!0)}const ee=/^[\p{L}][\p{L}\s.'’-]*$/u;function te(e){let t=2166136261;const r=e.join("|");for(let s=0;s<r.length;s+=1)t^=r.charCodeAt(s),t=Math.imul(t,16777619);return`OKH-DEMO-${(t>>>0).toString(36).toUpperCase().padStart(7,"0").slice(-7)}`}function re(e){var r;const t=e.find(i=>i.service==="supper");return{guestName:"Rowan Hale",partySize:"2",service:"supper",roomId:"orchard-gallery",eveningId:(t==null?void 0:t.id)??((r=e[0])==null?void 0:r.id)??"",note:"Work anniversary. One guest does not eat shellfish."}}function se(e,t){const r=[],i=e.guestName.trim().replace(/\s+/g," ");(i.length<2||i.length>60||!ee.test(i))&&r.push({field:"guestName",message:"Write the name the house should speak at the door: letters, spaces, apostrophes, or hyphens, 2 to 60 characters."});const s=e.partySize.trim(),l=/^[1-8]$/.test(s)?Number(s):Number.NaN,n=t.rooms.find(m=>m.id===e.roomId);n||r.push({field:"roomId",message:"Choose Kiln Hall, the Orchard Gallery, or the Salt Counter."}),Number.isInteger(l)?n&&l>n.partyLimit&&r.push({field:"partySize",message:`${n.name} takes parties up to ${n.partyLimit} on this demo slip. Lower the number or choose another room.`}):r.push({field:"partySize",message:"Enter a whole party size from 1 to 8."});const h=e.service==="lunch"||e.service==="supper"?e.service:null;h||r.push({field:"service",message:"Choose lunch or supper."});const p=t.evenings.find(m=>m.id===e.eveningId);(!p||h&&p.service!==h)&&r.push({field:"eveningId",message:"Choose an evening from this issue's sample calendar."});const f=e.note.trim();return f.length>280&&r.push({field:"note",message:"Keep the note to 280 characters. The pass reads it once."}),r.length>0||!n||!p||!h||!Number.isInteger(l)?{ok:!1,errors:r}:{ok:!0,value:{guestName:i,partySize:l,service:h,roomId:n.id,roomName:n.name,eveningId:p.id,eveningLabel:p.label,seasonLabel:t.seasonLabel,note:f,demoReference:te([t.seasonLabel,i,String(l),h,n.id,p.id,f])}}}function ae(e,t,r){if(t<=0)return null;switch(r){case"ArrowRight":return(e+1)%t;case"ArrowLeft":return(e-1+t)%t;case"Home":return 0;case"End":return t-1;default:return null}}const ne=""+new URL("hero-orchard-dining-HaaOmQkL.webp",import.meta.url).href,O=""+new URL("kiln-brick-hearth-t7ow2yYj.webp",import.meta.url).href,H=""+new URL("seasonal-tasting-plate-DKnz1Nri.webp",import.meta.url).href;function a(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function F(e){return new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(e)}const oe=[{id:"kiln-hall",label:"Kiln Hall",x:16,y:16,width:360,height:368,textX:36,textY:52},{id:"orchard-gallery",label:"Gallery",x:392,y:16,width:232,height:176,textX:408,textY:48},{id:"salt-counter",label:"Counter",x:392,y:208,width:232,height:176,textX:408,textY:240}];function ie(e){return`<svg class="ok-plan" viewBox="0 0 700 400" role="img" aria-label="Sample plan of Orchard Kiln House showing Kiln Hall, the Orchard Gallery, and the Salt Counter">
    ${oe.map(r=>`<g>
      <rect class="ok-room-shape${r.id===e?" is-on":""}" x="${r.x}" y="${r.y}" width="${r.width}" height="${r.height}"></rect>
      <text x="${r.textX}" y="${r.textY}" fill="var(--ok-ink)" font-size="18">${a(r.label)}</text>
    </g>`).join("")}
    <g fill="none" stroke="var(--ok-muted)" stroke-width="1.25">
      <rect x="44" y="96" width="96" height="22"></rect>
      <rect x="44" y="132" width="96" height="22"></rect>
      <rect x="250" y="96" width="96" height="22"></rect>
      <rect x="250" y="300" width="96" height="22"></rect>
      <rect x="416" y="78" width="78" height="18"></rect>
      <rect x="510" y="78" width="78" height="18"></rect>
      <rect x="420" y="292" width="176" height="16"></rect>
    </g>
    <circle cx="190" cy="210" r="42" fill="none" stroke="var(--ok-kiln)" stroke-width="2"></circle>
    <text x="190" y="214" text-anchor="middle" fill="var(--ok-kiln)" font-size="13">Kiln</text>
    <g fill="var(--ok-pine)">
      <circle cx="656" cy="48" r="7"></circle>
      <circle cx="674" cy="78" r="5"></circle>
      <circle cx="648" cy="96" r="6"></circle>
      <circle cx="670" cy="124" r="4"></circle>
    </g>
    <text x="644" y="156" fill="var(--ok-muted)" font-size="12">Court</text>
  </svg>`}const le=["hearth","orchard","cellar","tide"],de={guestName:"#ok-guest-name",partySize:"#ok-party-size",service:"#ok-service",roomId:"#rooms",eveningId:"#ok-evening",note:"#ok-note"},ce=`<svg class="ok-mark" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
  <rect x="1.5" y="1.5" width="45" height="45" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
  <path d="M12 34 V18 Q24 8 36 18 V34" fill="none" stroke="currentColor" stroke-width="1.5"></path>
  <circle cx="24" cy="15.5" r="2" fill="currentColor"></circle>
</svg>`;function v(e,t){return e.find(r=>r.field===t)}function I(e){return e?' aria-invalid="true"':""}function S(e){return e.length===0?"":` aria-describedby="${e.join(" ")}"`}function $(e,t){return e?`<p class="ok-field-error" id="${t}">${a(e.message)}</p>`:""}function M(e,t){const r=a(e),i=t.trim();if(i.length<2)return r;const s=a(i).replace(/[.*+?^${}()|[\]\\]/g,"\\$&");return r.replace(new RegExp(s,"gi"),l=>`<mark class="ok-hit">${l}</mark>`)}function ue(e){const{season:t,draft:r}=e,i=v(e.errors,"guestName"),s=v(e.errors,"partySize"),l=v(e.errors,"service"),n=v(e.errors,"eveningId"),h=v(e.errors,"note"),p=v(e.errors,"roomId"),f=e.filteredEssays.length,m=f===1?"1 essay":`${f} essays`,c=w.map(d=>{const k=d.id===t.id;return`<button type="button" class="ok-tab" role="tab" id="ok-tab-${d.id}" data-action="select-season" data-season="${d.id}" aria-selected="${k?"true":"false"}" aria-controls="ok-season-panel" tabindex="${k?"0":"-1"}">${a(d.label)}</button>`}).join(""),o=t.produce.map(d=>`<li>${a(d)}</li>`).join(""),u=t.courses.map(d=>`<article class="ok-course">
        <div class="ok-course-index" aria-hidden="true">${a(d.number)}</div>
        <div>
          <p class="ok-kicker">Course ${a(d.number)} · ${a(d.heat)}</p>
          <h3>${a(d.name)}</h3>
          <p>${a(d.summary)}</p>
          <p class="ok-meta">Suggested pour · ${a(d.pairing)}</p>
          <button type="button" class="ok-btn ok-btn-quiet" id="ok-course-${a(d.id)}" data-action="open-course" data-course="${a(d.id)}" aria-haspopup="dialog" aria-label="Pass note for ${a(d.name)}">Pass note</button>
        </div>
      </article>`).join(""),g=t.pours.map(d=>`<article class="ok-pour">
        <p class="ok-kicker">${a(d.vessel)}</p>
        <h3>${a(d.name)}</h3>
        <p>${a(d.note)}</p>
      </article>`).join(""),y=N.map(d=>{const k=d.id===e.selectedRoom.id;return`<button type="button" class="ok-room${k?" is-on":""}" id="ok-room-${a(d.id)}" data-action="select-room" data-room="${a(d.id)}" aria-pressed="${k?"true":"false"}">
      <span class="ok-room-name">${a(d.name)}</span>
      ${k?'<span class="ok-room-flag">On this note</span>':""}
      <span class="ok-meta">${d.seats} seats · table notes up to ${d.partyLimit}</span>
    </button>`}).join(""),L=[`<button type="button" class="ok-chip" data-action="filter-theme" data-theme="all" aria-pressed="${e.essayTheme==="all"?"true":"false"}">All</button>`,...le.map(d=>`<button type="button" class="ok-chip" data-action="filter-theme" data-theme="${d}" aria-pressed="${e.essayTheme===d?"true":"false"}">${a(x[d])}</button>`)].join(""),j=e.filteredEssays.map(d=>{const k=d.id===e.expandedEssayId,Q=d.paragraphs.map(J=>`<p>${a(J)}</p>`).join("");return`<article class="ok-essay">
        <p class="ok-kicker">${a(x[d.theme])} · ${d.readMinutes} min read</p>
        <h3>${M(d.title,e.essayQuery)}</h3>
        <p>${M(d.standfirst,e.essayQuery)}</p>
        <button type="button" class="ok-btn ok-btn-quiet" data-action="toggle-essay" data-essay="${a(d.id)}" aria-expanded="${k?"true":"false"}" aria-controls="ok-essay-${a(d.id)}">${k?"Close note":"Read note"}</button>
        <div class="ok-essay-body" id="ok-essay-${a(d.id)}" ${k?"":"hidden"}>
          ${Q}
        </div>
      </article>`}).join(""),B=f===0?`<p class="ok-empty">No kitchen notes match that search.</p>
         <button type="button" class="ok-btn" data-action="clear-journal">Clear filter</button>`:"",z=e.evenings.map(d=>{const k=d.id===r.eveningId?" selected":"";return`<option value="${a(d.id)}"${k}>${a(d.label)}</option>`}).join(""),D=e.errors.length>0?`<div class="ok-alert" id="ok-errors" role="alert" tabindex="-1">
          <p>The table note needs a few fixes before it can be composed.</p>
          <ul>
            ${e.errors.map(d=>`<li><a href="${de[d.field]}">${a(d.message)}</a></li>`).join("")}
          </ul>
        </div>`:"",W=e.noteResult?`<div class="ok-status">
        <p>Preview reference <strong>${a(e.noteResult.demoReference)}</strong> — local only; nothing booked or charged.</p>
        <button type="button" class="ok-btn ok-btn-quiet" id="ok-open-slip" data-action="open-slip">Open slip</button>
      </div>`:"",K=e.openCourse?/kiln|oven|grill|ember|ash/i.test(e.openCourse.heat)?`<figure class="ok-dialog-figure"><img src="${a(O)}" alt="Arched terracotta brick wood-fired culinary kiln with glowing hardwood embers, crusty rye loaf, and cast-iron roasting pan on limestone sill" width="960" height="717" loading="lazy" fetchpriority="low" decoding="async" class="ok-editorial-img" /></figure>`:`<figure class="ok-dialog-figure"><img src="${a(H)}" alt="Seasonal tasting course of kiln-roasted ruby beets, poached golden orchard quince, smoked clotted cream, and toasted walnuts on speckled stoneware" width="960" height="717" loading="lazy" fetchpriority="low" decoding="async" class="ok-editorial-img" /></figure>`:"",U=e.openCourse?`<dialog id="course-dialog" class="ok-dialog" closedby="closerequest" aria-labelledby="course-dialog-title">
        <div class="ok-dialog-head">
          <h2 id="course-dialog-title" tabindex="-1">${a(e.openCourse.name)}</h2>
          <form method="dialog"><button type="submit" class="ok-btn">Close</button></form>
        </div>
        <div class="ok-dialog-body">
          ${K}
          <p class="ok-kicker">Course ${a(e.openCourse.number)} · ${a(e.openCourse.heat)}</p>
          <p>${a(e.openCourse.technique)}</p>
          <h3>In the bowl</h3>
          <ul>${e.openCourse.ingredients.map(d=>`<li>${a(d)}</li>`).join("")}</ul>
          <p><strong>Allergens:</strong> ${a(e.openCourse.allergenNote)}</p>
          <p><strong>Suggested pour:</strong> ${a(e.openCourse.pairing)}.</p>
          <p class="ok-meta">Sample menu notes for illustration only.</p>
        </div>
      </dialog>`:"",G=e.noteResult?`<dialog id="slip-dialog" class="ok-dialog" closedby="closerequest" aria-labelledby="slip-dialog-title">
        <div class="ok-dialog-head">
          <h2 id="slip-dialog-title" tabindex="-1">Table slip</h2>
          <form method="dialog"><button type="submit" class="ok-btn">Close</button></form>
        </div>
        <div class="ok-dialog-body">
          <p class="ok-kicker">${a(e.noteResult.demoReference)}</p>
          <p>Local browser preview only—no seat is held and no payment is taken.</p>
          <dl class="ok-slip">
            <div><dt>Issue</dt><dd>${a(e.noteResult.seasonLabel)}</dd></div>
            <div><dt>Name</dt><dd>${a(e.noteResult.guestName)}</dd></div>
            <div><dt>Party</dt><dd>${e.noteResult.partySize}</dd></div>
            <div><dt>Service</dt><dd>${a(e.noteResult.service)}</dd></div>
            <div><dt>Room</dt><dd>${a(e.noteResult.roomName)}</dd></div>
            <div><dt>Evening</dt><dd>${a(e.noteResult.eveningLabel)}</dd></div>
            <div><dt>Note</dt><dd>${e.noteResult.note?a(e.noteResult.note):"None"}</dd></div>
          </dl>
        </div>
      </dialog>`:"";return`<div class="ok-page">
    <header class="ok-mast">
      <div class="ok-wrap ok-mast-row">
        <div class="ok-brand">
          ${ce}
          <div>
            <p class="ok-brand-kicker">Seasonal dining</p>
            <p class="ok-brand-name">Orchard Kiln</p>
            <p class="ok-brand-sub">Seasonal menu</p>
          </div>
        </div>
        <nav class="ok-nav" aria-label="House sections">
          <a href="#menu">Menu</a>
          <a href="#cellar">Cellar</a>
          <a href="#rooms">Rooms</a>
          <a href="#journal">Journal</a>
          <a href="#table-note">Table note</a>
          <a href="#visit">Hours</a>
          <button type="button" class="ok-btn" id="ok-theme" data-action="toggle-theme" aria-pressed="${e.theme==="night"?"true":"false"}">${e.theme==="night"?"Day paper":"Night kiln"}</button>
        </nav>
      </div>
    </header>
    <main>
      <div class="ok-wrap ok-tab-block">
        <div class="ok-tab-intro">
          <p class="ok-kicker" id="ok-tab-hint">Select a season</p>
          <div class="ok-tabs" role="tablist" aria-label="Season issues" aria-describedby="ok-tab-hint">
            ${c}
          </div>
        </div>
      </div>
      <div role="tabpanel" id="ok-season-panel" aria-labelledby="ok-tab-${t.id}">
        <section class="ok-hero">
          <div class="ok-hero-watermark" aria-hidden="true"><span>${a(t.issueNo)}</span></div>
          <div class="ok-wrap ok-hero-grid">
            <div class="ok-hero-copy">
              <p class="ok-kicker">${a(t.dateline)} · ${a(t.firing)}</p>
              <h1 id="ok-headline">${a(t.headline)}</h1>
              <div class="ok-hero-aside">
                <p>${a(t.lede)}</p>
                <p class="ok-hero-links">
                  <a href="#menu">View courses</a>
                  <a href="#table-note">Table inquiry</a>
                </p>
                <ul class="ok-produce">${o}</ul>
              </div>
            </div>
            <figure class="ok-hero-figure">
              <img src="${a(ne)}" alt="Sunlit wood-fired orchard dining hall with long pale oak tables, linen napkins, speckled stoneware, mullioned windows onto autumn fruit trees, and an arched brick kiln glowing at the far wall" width="1280" height="714" fetchpriority="high" class="ok-hero-img" />
              <figcaption>Kiln Hall dining room.</figcaption>
            </figure>
          </div>
        </section>
        <div class="ok-wrap">
          <section id="menu" aria-labelledby="ok-menu-heading">
            <div class="ok-section-head">
              <p class="ok-kicker ok-section-kicker">${a(t.label)}</p>
              <h2 id="ok-menu-heading">Five-course tasting menu</h2>
              <p class="ok-price">Supper (5 courses): ${F(t.supperPriceUsd)} · Lunch (courses ${a(t.lunchCourses)}): ${F(t.lunchPriceUsd)}.</p>
            </div>
            <div class="ok-editorial-plates" aria-label="Kitchen and firing plates">
              <figure class="ok-editorial-plate">
                <img src="${a(H)}" alt="Kiln-roasted ruby beets and poached orchard quince with smoked clotted cream, cracked walnuts, and thyme on handmade speckled stoneware" width="960" height="717" loading="lazy" decoding="async" class="ok-editorial-img" />
                <figcaption>
                  <span class="ok-plate-tag">Seasonal plate</span>
                  <span>Roasted beets, quince, walnuts, and smoked cream.</span>
                </figcaption>
              </figure>
              <figure class="ok-editorial-plate">
                <img src="${a(O)}" alt="Arched terracotta-brick wood-fired culinary kiln with glowing embers, crusty dark rye sourdough loaf, and roasting pan on the stone hearth sill" width="960" height="717" loading="lazy" decoding="async" class="ok-editorial-img" />
                <figcaption>
                  <span class="ok-plate-tag">Kiln Hall hearth</span>
                  <span>Morning rye loaf at the brick kiln.</span>
                </figcaption>
              </figure>
            </div>
            <div class="ok-courses">${u}</div>
          </section>
          <section id="cellar" aria-labelledby="ok-cellar-heading">
            <p class="ok-kicker ok-section-kicker">Cellar cupboard</p>
            <h2 id="ok-cellar-heading">Cellar pairings</h2>
            <p class="ok-prose">Seasonal wines, orchard cider, and zero-proof pairings.</p>
            <div class="ok-pours">${g}</div>
          </section>
        </div>
      </div>
      <div class="ok-wrap">
        <section id="rooms" aria-labelledby="ok-rooms-heading">
          <p class="ok-kicker ok-section-kicker">Seating</p>
          <h2 id="ok-rooms-heading">Dining rooms</h2>
          <p class="ok-prose">Select a room to set party limits for your table inquiry.</p>
          <div class="ok-room-layout">
            ${ie(e.selectedRoom.id)}
            <div class="ok-room-list" role="group" aria-label="Dining rooms">${y}</div>
          </div>
          <p><strong>${a(e.selectedRoom.name)}:</strong> ${a(e.selectedRoom.summary)} Best for ${a(e.selectedRoom.bestFor)}.</p>
          ${p?`<p class="ok-field-error" id="ok-error-room">${a(p.message)}</p>`:""}
        </section>
        <section id="journal" aria-labelledby="ok-journal-heading">
          <p class="ok-kicker ok-section-kicker">House journal</p>
          <h2 id="ok-journal-heading">Kitchen notes</h2>
          <p class="ok-prose">Short notes on firing, orchard produce, cellar rules, and seafood.</p>
          <div class="ok-journal-bar">
            <label class="ok-label" for="ok-journal-search">Search notes</label>
            <input id="ok-journal-search" type="search" value="${a(e.essayQuery)}" placeholder="Try kiln, quince, or boat" />
            <div class="ok-themes" role="group" aria-label="Essay themes">${L}</div>
            <p id="ok-journal-count" class="ok-meta">${m}</p>
          </div>
          ${B}
          <div class="ok-essays">${j}</div>
        </section>
        <section id="table-note" aria-labelledby="ok-note-heading">
          <p class="ok-kicker ok-section-kicker">Table inquiry</p>
          <h2 id="ok-note-heading">Table note</h2>
          <p class="ok-prose" id="ok-note-disclaimer">Local preview for ${a(t.label)}. Nothing is submitted, held, or charged.</p>
          <p class="ok-room-echo">Room: <strong>${a(e.selectedRoom.name)}</strong> (up to ${e.selectedRoom.partyLimit} guests) · <a href="#rooms">Change room</a></p>
          ${W}
          ${D}
          <form class="ok-form" id="ok-note-form" novalidate>
            <div class="ok-fields">
              <div class="ok-span">
                <label class="ok-label" for="ok-guest-name">Guest name</label>
                <input id="ok-guest-name" name="guestName" type="text" autocomplete="name" maxlength="60" value="${a(r.guestName)}"${I(i)}${S(i?["ok-error-guest"]:[])} />
                ${$(i,"ok-error-guest")}
              </div>
              <div>
                <label class="ok-label" for="ok-party-size">Party size</label>
                <input id="ok-party-size" name="partySize" type="text" inputmode="numeric" maxlength="1" value="${a(r.partySize)}"${I(s)}${S(["ok-party-hint",...s?["ok-error-party"]:[]])} />
                <p class="ok-meta" id="ok-party-hint">${a(e.selectedRoom.name)} seats up to ${e.selectedRoom.partyLimit} guests.</p>
                ${$(s,"ok-error-party")}
              </div>
              <fieldset id="ok-service"${l?' aria-invalid="true"':""}${S(l?["ok-error-service"]:[])}>
                <legend>Service</legend>
                <label class="ok-choice"><input id="ok-service-lunch" type="radio" name="service" value="lunch"${r.service==="lunch"?" checked":""} /> Lunch</label>
                <label class="ok-choice"><input id="ok-service-supper" type="radio" name="service" value="supper"${r.service==="supper"?" checked":""} /> Supper</label>
                ${$(l,"ok-error-service")}
              </fieldset>
              <div class="ok-span">
                <label class="ok-label" for="ok-evening">Seating date</label>
                <select id="ok-evening" name="eveningId"${I(n)}${S(n?["ok-error-evening"]:[])}>
                  ${z}
                </select>
                ${$(n,"ok-error-evening")}
              </div>
              <div class="ok-span">
                <label class="ok-label" for="ok-note">Dietary or seating note</label>
                <textarea id="ok-note" name="note" maxlength="280"${I(h)}${S(["ok-note-count",...h?["ok-error-note"]:[]])}>${a(r.note)}</textarea>
                <p class="ok-meta" id="ok-note-count">${r.note.length} / 280</p>
                ${$(h,"ok-error-note")}
              </div>
            </div>
            <div class="ok-form-actions">
              <button type="submit" class="ok-btn ok-btn-primary">Preview table note</button>
              <button type="button" class="ok-btn" data-action="fill-sample">Fill sample party</button>
              <button type="button" class="ok-btn ok-btn-quiet" data-action="clear-note">Clear slip</button>
            </div>
          </form>
        </section>
      </div>
    </main>
    <footer class="ok-foot" id="visit">
      <div class="ok-wrap ok-foot-grid">
        <div>
          <p class="ok-kicker">${a(X.brand)}</p>
          <p>Four seasonal menus and three wood-fired dining rooms.</p>
        </div>
        <div>
          <p class="ok-kicker">Service hours</p>
          <ul class="ok-hours">
            <li>Lunch: Friday–Sunday, 12:30</li>
            <li>Supper: Wednesday–Saturday, 18:30 &amp; 21:00</li>
            <li>Closed Monday and Tuesday</li>
          </ul>
        </div>
        <div>
          <p class="ok-kicker">Notice</p>
          <p>All seasonal menus, pairings, rooms, prices, and schedules are sample data for demonstration only; no tables are booked or charged.</p>
        </div>
      </div>
    </footer>
    ${U}
    ${G}
  </div>`}const he=new Set(w.map(e=>e.id)),pe=new Set(["all","hearth","orchard","cellar","tide"]);function A(){return{guestName:"",partySize:"2",service:"supper",roomId:"kiln-hall",eveningId:"",note:""}}class me{constructor(t){b(this,"root");b(this,"theme","day");b(this,"seasonId","autumn");b(this,"essayQuery","");b(this,"essayTheme","all");b(this,"expandedEssayId",null);b(this,"openCourseId",null);b(this,"draft",A());b(this,"errors",[]);b(this,"noteResult",null);b(this,"pendingSlip",!1);b(this,"pendingCourse",!1);b(this,"lastEssayCount",E.length);b(this,"sectionObserver",null);this.root=t,this.root.addEventListener("click",r=>{this.onClick(r)}),this.syncEvening(),this.render({restoreFocus:!1})}availableEvenings(){return this.draft.service==="lunch"||this.draft.service==="supper"?C(this.seasonId,this.draft.service):C(this.seasonId)}syncEvening(){var r;const t=this.availableEvenings();t.some(i=>i.id===this.draft.eveningId)||(this.draft.eveningId=((r=t[0])==null?void 0:r.id)??"")}selectedRoom(){return q(this.draft.roomId)??N[0]}announce(t){const r=document.querySelector("#ok-live");r&&(r.textContent=t)}render(t){const r=R(this.seasonId),i=this.selectedRoom();if(!i)return;this.theme==="night"?document.documentElement.dataset.kilnTheme="night":delete document.documentElement.dataset.kilnTheme,document.title=`${r.label} — Orchard Kiln House`;const s=document.activeElement,l=s instanceof HTMLElement?s.id:"",n=s instanceof HTMLInputElement||s instanceof HTMLTextAreaElement?s.selectionStart:null,h=Z(E,this.essayQuery,this.essayTheme),p=this.expandedEssayId&&h.some(c=>c.id===this.expandedEssayId)?this.expandedEssayId:null,f=this.openCourseId?r.courses.find(c=>c.id===this.openCourseId)??null:null;if(this.root.innerHTML=ue({theme:this.theme,season:r,selectedRoom:i,filteredEssays:h,essayTotal:E.length,essayQuery:this.essayQuery,essayTheme:this.essayTheme,expandedEssayId:p,openCourse:f,draft:this.draft,errors:this.errors,noteResult:this.noteResult,evenings:this.availableEvenings()}),this.bindEvents(),h.length!==this.lastEssayCount){this.lastEssayCount=h.length;const c=h.length===1?"essay":"essays";this.announce(`${h.length} ${c} in the journal.`)}if(t!=null&&t.focus){const c=this.root.querySelector(t.focus);c==null||c.focus(),typeof t.selection=="number"&&(c instanceof HTMLInputElement||c instanceof HTMLTextAreaElement)&&c.setSelectionRange(t.selection,t.selection);return}if((t==null?void 0:t.restoreFocus)===!1||!l)return;const m=this.root.querySelector(`#${CSS.escape(l)}`);m&&(m.focus(),typeof n=="number"&&(m instanceof HTMLInputElement||m instanceof HTMLTextAreaElement)&&m.setSelectionRange(n,n))}watchSections(){var s;(s=this.sectionObserver)==null||s.disconnect();const t=[...this.root.querySelectorAll('.ok-nav a[href^="#"]')],r=t.map(l=>this.root.querySelector(l.getAttribute("href")??"")).filter(l=>l instanceof HTMLElement);if(r.length===0)return;const i=l=>{for(const n of t)n.getAttribute("href")===`#${l}`?n.setAttribute("aria-current","true"):n.removeAttribute("aria-current")};this.sectionObserver=new IntersectionObserver(l=>{const n=l.filter(h=>h.isIntersecting).sort((h,p)=>p.intersectionRatio-h.intersectionRatio)[0];n!=null&&n.target.id&&i(n.target.id)},{rootMargin:"-28% 0px -52% 0px",threshold:[0,.25,.6]});for(const l of r)this.sectionObserver.observe(l)}bindEvents(){var i,s,l,n,h,p,f,m,c;const t=this.root.querySelector("#course-dialog"),r=this.root.querySelector("#slip-dialog");if(t&&(T(t),t.addEventListener("close",()=>{const o=this.openCourseId;if(!o)return;this.openCourseId=null;const u=`#ok-course-${CSS.escape(o)}`;queueMicrotask(()=>{this.render({focus:u})})})),r&&(T(r),r.addEventListener("close",()=>{var o;(o=this.root.querySelector("#ok-open-slip"))==null||o.focus()})),this.watchSections(),(i=this.root.querySelector('[role="tablist"]'))==null||i.addEventListener("keydown",o=>{const u=w.findIndex(L=>L.id===this.seasonId),g=ae(u,w.length,o.key);if(g===null)return;const y=w[g];y&&(o.preventDefault(),this.setSeason(y.id,`#ok-tab-${y.id}`))}),(s=this.root.querySelector("#ok-journal-search"))==null||s.addEventListener("input",o=>{const u=o.currentTarget;if(!(u instanceof HTMLInputElement))return;const g=u.selectionStart??u.value.length;this.essayQuery=u.value,this.render({focus:"#ok-journal-search",selection:g})}),(l=this.root.querySelector("#ok-guest-name"))==null||l.addEventListener("input",o=>{const u=o.currentTarget;u instanceof HTMLInputElement&&(this.draft.guestName=u.value)}),(n=this.root.querySelector("#ok-party-size"))==null||n.addEventListener("input",o=>{const u=o.currentTarget;u instanceof HTMLInputElement&&(this.draft.partySize=u.value)}),(h=this.root.querySelector("#ok-note"))==null||h.addEventListener("input",o=>{const u=o.currentTarget;if(!(u instanceof HTMLTextAreaElement))return;this.draft.note=u.value;const g=this.root.querySelector("#ok-note-count");g&&(g.textContent=`${u.value.length} / 280`)}),this.root.querySelectorAll('input[name="service"]').forEach(o=>{o.addEventListener("change",()=>{o.checked&&(o.value==="lunch"||o.value==="supper")&&(this.draft.service=o.value,this.syncEvening(),this.render())})}),(p=this.root.querySelector("#ok-evening"))==null||p.addEventListener("change",o=>{const u=o.currentTarget;u instanceof HTMLSelectElement&&(this.draft.eveningId=u.value)}),(f=this.root.querySelector("#ok-note-form"))==null||f.addEventListener("submit",o=>{o.preventDefault(),this.composeNote()}),this.pendingCourse){this.pendingCourse=!1;const o=this.root.querySelector("#course-dialog");o==null||o.showModal(),(m=o==null?void 0:o.querySelector("#course-dialog-title"))==null||m.focus()}if(this.pendingSlip){this.pendingSlip=!1;const o=this.root.querySelector("#slip-dialog");o==null||o.showModal(),(c=o==null?void 0:o.querySelector("#slip-dialog-title"))==null||c.focus()}}onClick(t){var l;const r=t.target;if(!(r instanceof Element))return;const i=r.closest("button");if(!i||!this.root.contains(i))return;const s=i.dataset.action;if(s){if(s==="toggle-theme"){this.theme=this.theme==="day"?"night":"day",this.render(),this.announce(this.theme==="night"?"Night kiln theme.":"Day paper theme.");return}if(s==="select-season"){const n=i.dataset.season;n&&he.has(n)&&this.setSeason(n);return}if(s==="select-room"){const n=i.dataset.room;if(!n||!q(n))return;this.draft.roomId=n,this.render();const h=q(n);h&&this.announce(`${h.name} selected. Parties on this demo slip go up to ${h.partyLimit}.`);return}if(s==="open-course"){const n=i.dataset.course;if(!n)return;this.openCourseId=n,this.pendingCourse=!0,this.render({restoreFocus:!1});return}if(s==="toggle-essay"){const n=i.dataset.essay;if(!n)return;this.expandedEssayId=this.expandedEssayId===n?null:n,this.render({focus:`[data-essay="${CSS.escape(n)}"]`});return}if(s==="filter-theme"){const n=i.dataset.theme;if(!n||!pe.has(n))return;this.essayTheme=n,this.render({focus:`[data-theme="${CSS.escape(n)}"]`});return}if(s==="clear-journal"){this.essayQuery="",this.essayTheme="all",this.render({focus:"#ok-journal-search"});return}if(s==="fill-sample"){this.draft=re(C(this.seasonId)),this.errors=[],this.render({focus:"#ok-guest-name"}),this.announce("Sample party filled in. Nothing has been sent.");return}if(s==="clear-note"){const n=this.draft.roomId,h=this.draft.service||"supper";this.draft={...A(),roomId:n,service:h},this.syncEvening(),this.errors=[],this.noteResult=null,this.render({focus:"#ok-guest-name"}),this.announce("Table note cleared.");return}s==="open-slip"&&((l=this.root.querySelector("#slip-dialog"))==null||l.showModal())}}setSeason(t,r){this.seasonId=t,this.openCourseId=null,this.syncEvening();const i=R(t);this.render({focus:r??`#ok-tab-${t}`}),this.announce(`${i.label}, issue ${i.issueNo}. Five supper courses.`)}composeNote(){const t=this.root.querySelector("#ok-note-form");if(t){const s=new FormData(t),l=String(s.get("service")??"");this.draft={...this.draft,guestName:String(s.get("guestName")??""),partySize:String(s.get("partySize")??""),service:l==="lunch"||l==="supper"?l:"",eveningId:String(s.get("eveningId")??""),note:String(s.get("note")??"")}}const r=R(this.seasonId),i=se(this.draft,{seasonLabel:`${r.label} · Issue ${r.issueNo}`,rooms:N.map(s=>({id:s.id,name:s.name,partyLimit:s.partyLimit})),evenings:C(this.seasonId)});if(!i.ok){this.errors=i.errors,this.render({focus:"#ok-errors"});return}this.errors=[],this.noteResult=i.value,this.pendingSlip=!0,this.draft={...this.draft,guestName:i.value.guestName,note:i.value.note,partySize:String(i.value.partySize)},this.render({restoreFocus:!1}),this.announce(`Demo reference ${i.value.demoReference}. No table was held and no payment was taken.`)}}const P=document.querySelector("#app");if(!P)throw new Error("Orchard Kiln House mount node #app is missing.");new me(P);
