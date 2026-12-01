var Y=Object.defineProperty;var X=(e,t,s)=>t in e?Y(e,t,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[t]=s;var b=(e,t,s)=>X(e,typeof t!="symbol"?t+"":t,s);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const d of a)if(d.type==="childList")for(const o of d.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function s(a){const d={};return a.integrity&&(d.integrity=a.integrity),a.referrerPolicy&&(d.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?d.credentials="include":a.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function i(a){if(a.ep)return;a.ep=!0;const d=s(a);fetch(a.href,d)}})();const q={hearth:"Hearth",orchard:"Orchard",cellar:"Cellar",tide:"Tide"},v={brand:"Orchard Kiln House",place:"Saltmere Reach, Isle of Calden",director:"Nesta Calder",editor:"Bram Ellet",addressLines:["14 Kiln Lane","Saltmere Reach","Isle of Calden"]},S=[{id:"spring",label:"Spring Forage",issueNo:"19",dateline:"Issue 19 · Sample services from 6 May 2027",headline:"Nettles, new oil, and a quieter fire",lede:"After the kiln rests through late winter, the house lights only the bread oven. The menu follows what the orchard floor gives up before the trees flower: wild garlic, new peas, and the last citrus in the cellar.",produce:["Wild garlic","Nettles","New peas","Forced rhubarb","Green garlic"],chefNote:"We light only the bread oven this month. The kiln can wait. The nettles along the wall will not, and the mussels from the fictional Reach Beds are sweet for a short week in this story. Come for bread, a green bowl, and lamb that rests while the oven falls.",firing:"Bread oven only",supperPriceUsd:96,lunchPriceUsd:64,lunchCourses:"01, 02, and 05",courses:[{id:"spring-rye",number:"01",name:"Smoke butter and rye",summary:"Warm rye from the morning bake, butter held at the oven mouth, and a pinch of flaky salt.",technique:"The butter sits in a crock at the bread-oven mouth for twenty minutes, then is beaten with a spoon of whey so it stays soft on hot bread.",ingredients:["Rye flour","Water","Salt","Cultured butter","Whey"],allergenNote:"Gluten from rye, and dairy. This is a fictional pantry note, not a medical declaration.",pairing:"Saltmere Bittersweet cider",heat:"Bread oven, low"},{id:"spring-nettle",number:"02",name:"Nettle broth, mussel, lemon thyme",summary:"A green broth from the orchard edge, one mussel from the fictional Reach Beds, and thyme that overwintered by the wall.",technique:"Nettles are blanched, shocked, and blended with the mussel liquor. The shell is warmed, not boiled, so the meat stays sweet.",ingredients:["Nettles","Mussel","Lemon thyme","Onion","Salt"],allergenNote:"Shellfish. The broth is poured at the table in this menu story.",pairing:"Calden White, tank sample",heat:"Stock pot"},{id:"spring-lamb",number:"03",name:"Lamb saddle, green garlic, charred onion",summary:"A short saddle, roasted pink, with green garlic and an onion halved on the grate.",technique:"The saddle is tied, salted overnight, and roasted in the bread oven after the loaves come out. It rests, then is sliced across the grain.",ingredients:["Lamb saddle","Green garlic","Onion","Olive oil","Black pepper"],allergenNote:"None of the major allergens are written into this fictional recipe. The oven is shared with bread.",pairing:"Reach Field Red",heat:"Bread oven, falling"},{id:"spring-goat",number:"04",name:"Goat cheese, honey, young rosemary",summary:"A fresh goat cheese from a fictional hill dairy, last year’s honey, and the first rosemary tips.",technique:"The cheese is brought to the temperature of the room. Honey is warmed only until it moves.",ingredients:["Goat cheese","Honey","Rosemary"],allergenNote:"Dairy. Honey in this story is not offered to infants.",pairing:"Verjus and chilled soda",heat:"No fire"},{id:"spring-rhubarb",number:"05",name:"Rhubarb, brown butter, oat",summary:"Forced rhubarb under a lid, a brown-butter crumb, and cold cream.",technique:"Rhubarb roasts covered so it softens without browning, then sits on a crumb of browned butter and toasted oats.",ingredients:["Rhubarb","Butter","Oats","Cream","Sugar"],allergenNote:"Dairy, and oats stored beside wheat in this fictional pantry.",pairing:"Unaged pomace",heat:"Bread oven, covered pan"}],pours:[{id:"spring-cider",name:"Saltmere Bittersweet",vessel:"House cider",note:"A sharp orchard cider pressed for the demo. It stands up to smoked butter."},{id:"spring-white",name:"Calden White",vessel:"Tank sample",note:"A fictional coastal white with green apple and salt. Not a bottle from a real cellar."},{id:"spring-pomace",name:"House pomace",vessel:"Unaged",note:"A small glass with the rhubarb. Clear, warm, and short."}]},{id:"summer",label:"Summer Tide",issueNo:"20",dateline:"Issue 20 · Sample services from 14 July 2027",headline:"Tomatoes on the salt counter",lede:"The pass moves to the counter and the grill. Fruit is served at the heat of the afternoon, and the fictional Calden Line day boat sets the fish course the morning it lands.",produce:["Tomato","Cucumber","Fennel","Green strawberry","Peach"],chefNote:"If the tomato is cold, send it back to the counter. Heat is a seasoning, not a performance. Summer at this house is cucumbers, a raw fish course, and chicken pressed under a brick until the skin speaks.",firing:"Grill and a short kiln",supperPriceUsd:104,lunchPriceUsd:70,lunchCourses:"01, 02, and 05",courses:[{id:"summer-cucumber",number:"01",name:"Chilled cucumber, dill oil, rye crumb",summary:"Cucumbers dressed while they are still cold, dill oil, and a spoon of toasted rye.",technique:"Cucumbers are salted for fifteen minutes, rinsed, and folded with dill oil. The crumb is dried in the oven that morning.",ingredients:["Cucumber","Dill","Olive oil","Rye crumb","Salt"],allergenNote:"Gluten in the rye crumb.",pairing:"Calden White, served cold",heat:"No fire on the cucumbers"},{id:"summer-pollock",number:"02",name:"Pollock, green strawberry, fennel",summary:"A raw slice of pollock from the fictional Calden Line, with green strawberries and shaved fennel.",technique:"The fish is trimmed, kept on ice, and cut to order. Acid comes from the strawberries, not a long cure.",ingredients:["Pollock","Green strawberry","Fennel","Olive oil","Salt"],allergenNote:"Fish. This is a story about a fictional boat, not a certified fishery.",pairing:"Calden White",heat:"None"},{id:"summer-squash",number:"03",name:"Grilled squash, chili, whey",summary:"Summer squash marked on the grill, a warm chili oil, and a cold spoon of whey.",technique:"Squash is cut lengthwise, oiled, and grilled until the edges slump. Whey is added at the pass.",ingredients:["Summer squash","Chili","Whey","Olive oil","Salt"],allergenNote:"Dairy from the whey.",pairing:"Verjus and soda",heat:"Grill"},{id:"summer-chicken",number:"04",name:"Chicken under a brick, charred lemon, oregano",summary:"A spatchcocked bird pressed flat, lemon blackened on the cut side, and oregano from the court.",technique:"The bird is salted the day before, pressed under a foil-wrapped brick, and turned once. Lemon is charred separately so it does not steam the skin.",ingredients:["Chicken","Lemon","Oregano","Olive oil","Salt"],allergenNote:"No major allergen is written into this fictional recipe. The grill also sees bread.",pairing:"Reach Field Red, lightly chilled",heat:"Grill, then a short rest"},{id:"summer-peach",number:"05",name:"Peach, olive-oil cake, cream",summary:"Ripe peaches, a thin olive-oil cake, and cream barely sweetened.",technique:"Peaches are halved and warmed on the grill for a minute. The cake is baked in the morning and split while it is still tender.",ingredients:["Peach","Wheat flour","Olive oil","Egg","Cream","Sugar"],allergenNote:"Gluten, egg, and dairy.",pairing:"Unaged pomace, over ice",heat:"Morning oven, then a warm grill"}],pours:[{id:"summer-white",name:"Calden White",vessel:"Cold pour",note:"The summer pour of the fictional house white. Citrus peel and fennel."},{id:"summer-verjus",name:"Orchard verjus",vessel:"With soda",note:"Unfermented juice from underripe apples, lengthened with soda. No alcohol in this glass."},{id:"summer-red",name:"Reach Field Red",vessel:"Lightly chilled",note:"A fictional field red, cooled for the chicken and the tomatoes."}]},{id:"autumn",label:"Autumn Kiln",issueNo:"21",dateline:"Issue 21 · Sample services from 7 October 2027",headline:"The oven stays lit past supper",lede:"This is the issue the house is named for. The brick arch stays hot between seatings, quince comes off the court trees, and the menu stops pretending it is still summer.",produce:["Quince","Beet","Plum","Celery root","Wild mushroom"],chefNote:"Leave the oven door ajar between seatings. The room should smell like quince skin and wet leaves, not like smoke for its own sake. Duck, beets, and a tart are enough plot for October.",firing:"Full kiln",supperPriceUsd:112,lunchPriceUsd:76,lunchCourses:"01, 02, and 05",courses:[{id:"autumn-beet",number:"01",name:"Roasted beet, walnut, smoked cream",summary:"Beets roasted in the ash bed, cracked walnuts, and cream that took a minute of smoke.",technique:"Beets roast in their skins until a knife finds no resistance. Cream is held at the kiln mouth, then salted.",ingredients:["Beet","Walnut","Cream","Salt","Thyme"],allergenNote:"Tree nuts and dairy.",pairing:"Saltmere Bittersweet",heat:"Ash bed of the kiln"},{id:"autumn-mushroom",number:"02",name:"Mushroom toast, aged cheddar, thyme",summary:"A thick slice of the day’s loaf, mushrooms cooked down with thyme, and a band of aged cheddar.",technique:"Mushrooms are cooked until they stop steaming, then finished with a little stock. Cheese is grated at the pass so it melts on the way to the room.",ingredients:["Mushroom","Bread","Aged cheddar","Thyme","Stock"],allergenNote:"Gluten and dairy.",pairing:"Reach Field Red",heat:"Stove, then the kiln edge"},{id:"autumn-duck",number:"03",name:"Duck breast, plum, bitter leaves",summary:"Duck breast with crackled skin, a plum cooked in the fat, and a handful of bitter leaves.",technique:"The breast starts skin-side down in a cold pan. Rendered fat cooks the plum. The breast rests while the leaves are dressed.",ingredients:["Duck breast","Plum","Bitter leaves","Salt","Vinegar"],allergenNote:"No major allergen is written into this fictional recipe.",pairing:"Reach Field Red",heat:"Pan, then a rest by the kiln"},{id:"autumn-celery",number:"04",name:"Celery root, brown butter, hazelnut",summary:"A celery-root steak, browned butter, and toasted hazelnuts.",technique:"The root is cut into thick slabs, steamed until tender, then seared in browned butter. Nuts are added off the heat.",ingredients:["Celery root","Butter","Hazelnut","Salt"],allergenNote:"Dairy and tree nuts.",pairing:"Calden White",heat:"Pan"},{id:"autumn-quince",number:"05",name:"Quince tart, bay, clotted cream",summary:"Quince from the court, a bay leaf in the syrup, and clotted cream.",technique:"Quince is poached with bay until it blushes, sliced, and laid on a short crust baked that afternoon.",ingredients:["Quince","Bay","Wheat flour","Butter","Clotted cream","Sugar"],allergenNote:"Gluten and dairy.",pairing:"House pomace",heat:"Stove, then the bread side of the kiln"}],pours:[{id:"autumn-red",name:"Reach Field Red",vessel:"Cask sample",note:"The autumn pour. A fictional red with plum skin and a dry finish for the duck."},{id:"autumn-cider",name:"Saltmere Bittersweet",vessel:"House cider",note:"Served with the beet and the walnuts, where wine would shout."},{id:"autumn-pomace",name:"House pomace",vessel:"Unaged",note:"A short glass beside the quince tart. Warm, not sweet."}]},{id:"winter",label:"Winter Cellar",issueNo:"22",dateline:"Issue 22 · Sample services from 12 January 2028",headline:"Citrus, stock, and the last apples",lede:"The kiln runs low. The menu is stock, citrus from the fictional cellar, and the apples that were wrapped in paper in November. Nothing on this issue is trying to look like June.",produce:["Blood orange","Parsnip","Apple","Savoy cabbage","Horseradish"],chefNote:"Citrus and stock. That is the whole plot. We are not trying to invent a brighter month. Beef cheek, a green bowl with anchovy, and blood orange at the end are the winter argument.",firing:"Stock pot and a low fire",supperPriceUsd:108,lunchPriceUsd:72,lunchCourses:"01, 02, and 05",courses:[{id:"winter-oyster",number:"01",name:"Oyster, apple granite, chive",summary:"One oyster from the fictional Reach Beds, a spoon of frozen apple, and chive.",technique:"Apple juice is frozen and scraped. The oyster is opened to order and left cold. Chive is cut, not blended.",ingredients:["Oyster","Apple","Chive","Salt"],allergenNote:"Shellfish.",pairing:"Calden White",heat:"None"},{id:"winter-parsnip",number:"02",name:"Parsnip soup, brown butter, rye",summary:"A smooth parsnip soup, browned butter, and a rye cracker.",technique:"Parsnips are roasted, then blended with a light stock until the soup can coat a spoon. Butter is browned separately.",ingredients:["Parsnip","Stock","Butter","Rye cracker","Salt"],allergenNote:"Dairy and gluten.",pairing:"Saltmere Bittersweet",heat:"Oven, then a blender"},{id:"winter-beef",number:"03",name:"Beef cheek, carrot, horseradish",summary:"Beef cheek braised until it yields, glazed carrots, and freshly grated horseradish.",technique:"The cheek is seared, then braised in stock for the afternoon. Carrots cook in the same pot for the last hour. Horseradish is grated at the pass.",ingredients:["Beef cheek","Carrot","Horseradish","Stock","Salt"],allergenNote:"No major allergen is written into this fictional recipe.",pairing:"Reach Field Red",heat:"Low oven, long braise"},{id:"winter-greens",number:"04",name:"Bitter greens, anchovy, crumbs",summary:"A warm bowl of bitter greens, one anchovy melted into the dressing, and toasted crumbs.",technique:"Greens are wilted in a wide pan. Anchovy dissolves in olive oil before the leaves go in. Crumbs are dried rye.",ingredients:["Bitter greens","Anchovy","Olive oil","Rye crumbs","Lemon"],allergenNote:"Fish and gluten.",pairing:"Calden White",heat:"Stove"},{id:"winter-orange",number:"05",name:"Blood orange, olive oil, dark chocolate",summary:"Chilled blood orange, a thread of olive oil, and a shard of dark chocolate.",technique:"Oranges are cut and kept cold. Chocolate is snapped, not melted. Oil is the bitter one from the first pressing in this story.",ingredients:["Blood orange","Olive oil","Dark chocolate","Salt"],allergenNote:"The fictional chocolate may include soy lecithin.",pairing:"House pomace",heat:"None"}],pours:[{id:"winter-red",name:"Reach Field Red",vessel:"Cellar temperature",note:"Poured for the beef cheek. A fictional red, not a classified bottle."},{id:"winter-white",name:"Calden White",vessel:"Cool, not iced",note:"With the oyster and the greens. Salt and citrus peel."},{id:"winter-pomace",name:"House pomace",vessel:"Unaged",note:"The last glass, beside the blood orange. Short and warm."}]}],_=[{id:"spring-thu-6-supper",seasonId:"spring",service:"supper",label:"Thu 6 May 2027 · Supper · 18:30"},{id:"spring-fri-7-lunch",seasonId:"spring",service:"lunch",label:"Fri 7 May 2027 · Lunch · 12:30"},{id:"spring-sat-8-supper",seasonId:"spring",service:"supper",label:"Sat 8 May 2027 · Supper · 21:00"},{id:"spring-sun-9-lunch",seasonId:"spring",service:"lunch",label:"Sun 9 May 2027 · Lunch · 12:30"},{id:"summer-wed-14-supper",seasonId:"summer",service:"supper",label:"Wed 14 Jul 2027 · Supper · 18:30"},{id:"summer-fri-16-lunch",seasonId:"summer",service:"lunch",label:"Fri 16 Jul 2027 · Lunch · 12:30"},{id:"summer-sat-17-supper",seasonId:"summer",service:"supper",label:"Sat 17 Jul 2027 · Supper · 21:00"},{id:"summer-sun-18-lunch",seasonId:"summer",service:"lunch",label:"Sun 18 Jul 2027 · Lunch · 12:30"},{id:"autumn-thu-7-supper",seasonId:"autumn",service:"supper",label:"Thu 7 Oct 2027 · Supper · 18:30"},{id:"autumn-fri-8-lunch",seasonId:"autumn",service:"lunch",label:"Fri 8 Oct 2027 · Lunch · 12:30"},{id:"autumn-sat-9-supper",seasonId:"autumn",service:"supper",label:"Sat 9 Oct 2027 · Supper · 18:30"},{id:"autumn-sun-10-lunch",seasonId:"autumn",service:"lunch",label:"Sun 10 Oct 2027 · Lunch · 12:30"},{id:"winter-wed-12-supper",seasonId:"winter",service:"supper",label:"Wed 12 Jan 2028 · Supper · 18:30"},{id:"winter-fri-14-lunch",seasonId:"winter",service:"lunch",label:"Fri 14 Jan 2028 · Lunch · 12:30"},{id:"winter-sat-15-supper",seasonId:"winter",service:"supper",label:"Sat 15 Jan 2028 · Supper · 18:30"},{id:"winter-sun-16-lunch",seasonId:"winter",service:"lunch",label:"Sun 16 Jan 2028 · Lunch · 12:30"}],I=[{id:"kiln-hall",name:"Kiln Hall",seats:28,partyLimit:8,summary:"The brick arch is in the room. Tables are long, the floor is stone, and talk sits under the low sound of the fire.",detail:"The sample plan shows 28 seats. A table note on this demo can name a party of up to 8. Larger buyouts are not offered here.",bestFor:"Supper, when the fire is falling"},{id:"orchard-gallery",name:"Orchard Gallery",seats:18,partyLimit:6,summary:"A narrower room with glass toward the planted court. Quieter than the hall, and brighter at lunch.",detail:"Eighteen seats in the sample plan. The demo slip accepts parties up to 6.",bestFor:"Lunch, and guests who want the trees in view"},{id:"salt-counter",name:"Salt Counter",seats:9,partyLimit:4,summary:"Nine stools facing the pass. Plates leave the board in order, and the cooks are close enough to talk.",detail:"The counter is the shortest room. Parties on this demo are capped at 4.",bestFor:"Two people who want to watch the pass"}],R=[{id:"firing-log",theme:"hearth",title:"How the kiln is fed",standfirst:"Three fires a day, written down, and none of them lit for spectacle.",paragraphs:["The kiln is a brick arch at the back of Kiln Hall, wide enough for two sheet trays and a kettle. It is not a pizza oven borrowed for a photograph. Nesta Calder’s firing log, the notebook this fictional house is named for, lists three feeds: a morning bread fire, an afternoon lull, and a supper fire that is allowed to fall while the meat rests.","The house does not chase a hotter oven for its own sake. Ash is saved for the onion bed behind the court. This essay is a kitchen story for the demo, not a construction manual, and the arch itself is invented."],readMinutes:3,byline:"Bram Ellet, house editor"},{id:"orchard-floor",theme:"orchard",title:"The orchard is not a garnish",standfirst:"The trees behind the gallery set the menu. They are not a view you eat around.",paragraphs:["Quince, a sharp apple, and a row of rhubarb under the wall give the year its shape. Fruit is served when it is ready, which means the printed issue changes more often than the chairs do. If the peaches are late, the summer issue waits.","Isle of Calden and these trees are invented for the demo. The rule is still a useful one: write the menu from the court, not from a picture of a court."],readMinutes:3,byline:"Bram Ellet, house editor"},{id:"cellar-rules",theme:"cellar",title:"A cellar with four rules",standfirst:"The cellar is a locked cupboard. Four sentences are painted on the inside of the door.",paragraphs:["First, a pour has to survive a warm plate. Second, the house labels — Calden White, Reach Field Red, Saltmere Bittersweet, and the unaged pomace — are fictional cuvées for this demo, not bottles you can buy from a real producer. Third, nobody is poured a glass they did not ask for. Fourth, water is always on the table.","Pairing lines on the menu are suggestions from the pass. They are not a club, an allocation list, or a claim about a vintage you could look up."],readMinutes:2,byline:"Bram Ellet, house editor"},{id:"harbor-list",theme:"tide",title:"What the harbor sends",standfirst:"The menu is written after the crate arrives, not before.",paragraphs:["Twice a week a fictional day boat, the Calden Line, leaves a crate at the lane. The house cooks what is in it: pollock when the water is warm in this story, mussels in the spring, oysters when the Reach Beds are open. There is no certificate badge, because this is not a real fishery.","The discipline is narrower than a sourcing claim. Decide the fish course in the morning. Do not print a species the boat did not bring."],readMinutes:3,byline:"Bram Ellet, house editor"}];function E(e){const t=S.find(s=>s.id===e);if(!t)throw new Error(`Unknown season: ${e}`);return t}function x(e){return I.find(t=>t.id===e)}function T(e,t){return _.filter(s=>!(s.seasonId!==e||t&&s.service!==t))}function A(e,t){let s=!1;const i=c=>{const n=e.getBoundingClientRect();return c.clientX<n.left||c.clientX>n.right||c.clientY<n.top||c.clientY>n.bottom};let a=!1,d=!1;const o=c=>{const n=e;if(!(n instanceof HTMLElement))return!1;const h=c.target;if(h instanceof Node&&n.contains(h)&&h!==n)return!1;const f=n.getBoundingClientRect(),y=c.clientX<f.left||c.clientX>f.right||c.clientY<f.top||c.clientY>f.bottom;return h===n?y:y||h===e||h instanceof Node&&e.contains(h)&&!n.contains(h)},u=()=>{window.setTimeout(()=>{e.isConnected&&e.open&&e.close()},0)},p=c=>{s=i(c),a=!0,d=o(c)},g=c=>{const n=s&&i(c);s=!1,n&&e.open&&u()},m=c=>{if(c.detail===0){a=!1,d=!1;return}const n=o(c),h=a,f=a&&!d;a=!1,d=!1,!f&&(!n||h||u())};return(!e.hasAttribute("closedby")||e.getAttribute("closedby")==="any")&&(e.setAttribute("closedby","closerequest"),"closedBy"in e&&(e.closedBy="closerequest")),e.addEventListener("pointerdown",p),e.addEventListener("pointerup",g),e.addEventListener("click",m),()=>{e.removeEventListener("pointerdown",p),e.removeEventListener("pointerup",g),e.removeEventListener("click",m)}}function Z(e,t,s){const i=t.trim().toLowerCase();return e.filter(a=>s!=="all"&&a.theme!==s?!1:i?`${a.title} ${a.standfirst} ${a.paragraphs.join(" ")} ${a.theme}`.toLowerCase().includes(i):!0)}const ee=/^[\p{L}][\p{L}\s.'’-]*$/u;function te(e){let t=2166136261;const s=e.join("|");for(let a=0;a<s.length;a+=1)t^=s.charCodeAt(a),t=Math.imul(t,16777619);return`OKH-DEMO-${(t>>>0).toString(36).toUpperCase().padStart(7,"0").slice(-7)}`}function se(e){var s;const t=e.find(i=>i.service==="supper");return{guestName:"Rowan Hale",partySize:"2",service:"supper",roomId:"orchard-gallery",eveningId:(t==null?void 0:t.id)??((s=e[0])==null?void 0:s.id)??"",note:"Work anniversary. One guest does not eat shellfish."}}function re(e,t){const s=[],i=e.guestName.trim().replace(/\s+/g," ");(i.length<2||i.length>60||!ee.test(i))&&s.push({field:"guestName",message:"Write the name the house should speak at the door: letters, spaces, apostrophes, or hyphens, 2 to 60 characters."});const a=e.partySize.trim(),d=/^[1-8]$/.test(a)?Number(a):Number.NaN,o=t.rooms.find(m=>m.id===e.roomId);o||s.push({field:"roomId",message:"Choose Kiln Hall, the Orchard Gallery, or the Salt Counter."}),Number.isInteger(d)?o&&d>o.partyLimit&&s.push({field:"partySize",message:`${o.name} takes parties up to ${o.partyLimit} on this demo slip. Lower the number or choose another room.`}):s.push({field:"partySize",message:"Enter a whole party size from 1 to 8."});const u=e.service==="lunch"||e.service==="supper"?e.service:null;u||s.push({field:"service",message:"Choose lunch or supper."});const p=t.evenings.find(m=>m.id===e.eveningId);(!p||u&&p.service!==u)&&s.push({field:"eveningId",message:"Choose an evening from this issue's sample calendar."});const g=e.note.trim();return g.length>280&&s.push({field:"note",message:"Keep the note to 280 characters. The pass reads it once."}),s.length>0||!o||!p||!u||!Number.isInteger(d)?{ok:!1,errors:s}:{ok:!0,value:{guestName:i,partySize:d,service:u,roomId:o.id,roomName:o.name,eveningId:p.id,eveningLabel:p.label,seasonLabel:t.seasonLabel,note:g,demoReference:te([t.seasonLabel,i,String(d),u,o.id,p.id,g])}}}function ae(e,t,s){if(t<=0)return null;switch(s){case"ArrowRight":return(e+1)%t;case"ArrowLeft":return(e-1+t)%t;case"Home":return 0;case"End":return t-1;default:return null}}const oe=""+new URL("hero-orchard-dining-HaaOmQkL.webp",import.meta.url).href,O=""+new URL("kiln-brick-hearth-t7ow2yYj.webp",import.meta.url).href,H=""+new URL("seasonal-tasting-plate-DKnz1Nri.webp",import.meta.url).href;function r(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function B(e){return new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(e)}const ne=[{id:"kiln-hall",label:"Kiln Hall",x:16,y:16,width:360,height:368,textX:36,textY:52},{id:"orchard-gallery",label:"Gallery",x:392,y:16,width:232,height:176,textX:408,textY:48},{id:"salt-counter",label:"Counter",x:392,y:208,width:232,height:176,textX:408,textY:240}];function ie(e){return`<svg class="ok-plan" viewBox="0 0 700 400" role="img" aria-label="Sample plan of Orchard Kiln House showing Kiln Hall, the Orchard Gallery, and the Salt Counter">
    ${ne.map(s=>`<g>
      <rect class="ok-room-shape${s.id===e?" is-on":""}" x="${s.x}" y="${s.y}" width="${s.width}" height="${s.height}"></rect>
      <text x="${s.textX}" y="${s.textY}" fill="var(--ok-ink)" font-size="18">${r(s.label)}</text>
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
</svg>`;function w(e,t){return e.find(s=>s.field===t)}function N(e){return e?' aria-invalid="true"':""}function $(e){return e.length===0?"":` aria-describedby="${e.join(" ")}"`}function C(e,t){return e?`<p class="ok-field-error" id="${t}">${r(e.message)}</p>`:""}function F(e,t){const s=r(e),i=t.trim();if(i.length<2)return s;const a=r(i).replace(/[.*+?^${}()|[\]\\]/g,"\\$&");return s.replace(new RegExp(a,"gi"),d=>`<mark class="ok-hit">${d}</mark>`)}function he(e){const{season:t,draft:s}=e,i=w(e.errors,"guestName"),a=w(e.errors,"partySize"),d=w(e.errors,"service"),o=w(e.errors,"eveningId"),u=w(e.errors,"note"),p=w(e.errors,"roomId"),g=e.filteredEssays.length,m=g===1?"1 essay":`${g} essays`,c=S.map(l=>{const k=l.id===t.id;return`<button type="button" class="ok-tab" role="tab" id="ok-tab-${l.id}" data-action="select-season" data-season="${l.id}" aria-selected="${k?"true":"false"}" aria-controls="ok-season-panel" tabindex="${k?"0":"-1"}">${r(l.label)}</button>`}).join(""),n=t.produce.map(l=>`<li>${r(l)}</li>`).join(""),h=t.courses.map(l=>`<article class="ok-course">
        <div class="ok-course-index" aria-hidden="true">${r(l.number)}</div>
        <div>
          <p class="ok-kicker">Course ${r(l.number)} · ${r(l.heat)}</p>
          <h3>${r(l.name)}</h3>
          <p>${r(l.summary)}</p>
          <p class="ok-meta">Suggested pour · ${r(l.pairing)}</p>
          <button type="button" class="ok-btn ok-btn-quiet" id="ok-course-${r(l.id)}" data-action="open-course" data-course="${r(l.id)}" aria-haspopup="dialog" aria-label="Pass note for ${r(l.name)}">Pass note</button>
        </div>
      </article>`).join(""),f=t.pours.map(l=>`<article class="ok-pour">
        <p class="ok-kicker">${r(l.vessel)}</p>
        <h3>${r(l.name)}</h3>
        <p>${r(l.note)}</p>
      </article>`).join(""),y=I.map(l=>{const k=l.id===e.selectedRoom.id;return`<button type="button" class="ok-room${k?" is-on":""}" id="ok-room-${r(l.id)}" data-action="select-room" data-room="${r(l.id)}" aria-pressed="${k?"true":"false"}">
      <span class="ok-room-name">${r(l.name)}</span>
      ${k?'<span class="ok-room-flag">On this note</span>':""}
      <span class="ok-meta">${l.seats} seats · table notes up to ${l.partyLimit}</span>
    </button>`}).join(""),L=[`<button type="button" class="ok-chip" data-action="filter-theme" data-theme="all" aria-pressed="${e.essayTheme==="all"?"true":"false"}">All</button>`,...le.map(l=>`<button type="button" class="ok-chip" data-action="filter-theme" data-theme="${l}" aria-pressed="${e.essayTheme===l?"true":"false"}">${r(q[l])}</button>`)].join(""),j=e.filteredEssays.map(l=>{const k=l.id===e.expandedEssayId,J=l.paragraphs.map(V=>`<p>${r(V)}</p>`).join("");return`<article class="ok-essay">
        <p class="ok-kicker">${r(q[l.theme])} · ${l.readMinutes} min read</p>
        <h3>${F(l.title,e.essayQuery)}</h3>
        <p>${F(l.standfirst,e.essayQuery)}</p>
        <button type="button" class="ok-btn ok-btn-quiet" data-action="toggle-essay" data-essay="${r(l.id)}" aria-expanded="${k?"true":"false"}" aria-controls="ok-essay-${r(l.id)}">${k?"Close essay":"Read essay"}</button>
        <div class="ok-essay-body" id="ok-essay-${r(l.id)}" ${k?"":"hidden"}>
          ${J}
          <p class="ok-meta">${r(l.byline)} · fictional masthead</p>
        </div>
      </article>`}).join(""),D=g===0?`<p class="ok-empty">No essay matches that search. The house journal still holds ${e.essayTotal} pieces.</p>
         <button type="button" class="ok-btn" data-action="clear-journal">Clear journal filter</button>`:"",z=e.evenings.map(l=>{const k=l.id===s.eveningId?" selected":"";return`<option value="${r(l.id)}"${k}>${r(l.label)}</option>`}).join(""),W=e.errors.length>0?`<div class="ok-alert" id="ok-errors" role="alert" tabindex="-1">
          <p>The table note needs a few fixes before it can be composed.</p>
          <ul>
            ${e.errors.map(l=>`<li><a href="${de[l.field]}">${r(l.message)}</a></li>`).join("")}
          </ul>
        </div>`:"",K=e.noteResult?`<div class="ok-status">
        <p>Last demo reference <strong>${r(e.noteResult.demoReference)}</strong>. Nothing was booked and nothing was charged.</p>
        <button type="button" class="ok-btn ok-btn-quiet" id="ok-open-slip" data-action="open-slip">Open the slip again</button>
      </div>`:"",U=e.openCourse?/kiln|oven|grill|ember|ash/i.test(e.openCourse.heat)?`<figure class="ok-dialog-figure"><img src="${r(O)}" alt="Arched terracotta brick wood-fired culinary kiln with glowing hardwood embers, crusty rye loaf, and cast-iron roasting pan on limestone sill" width="960" height="717" loading="lazy" fetchpriority="low" decoding="async" class="ok-editorial-img" /></figure>`:`<figure class="ok-dialog-figure"><img src="${r(H)}" alt="Seasonal tasting course of kiln-roasted ruby beets, poached golden orchard quince, smoked clotted cream, and toasted walnuts on speckled stoneware" width="960" height="717" loading="lazy" fetchpriority="low" decoding="async" class="ok-editorial-img" /></figure>`:"",G=e.openCourse?`<dialog id="course-dialog" class="ok-dialog" closedby="closerequest" aria-labelledby="course-dialog-title">
        <div class="ok-dialog-head">
          <h2 id="course-dialog-title" tabindex="-1">${r(e.openCourse.name)}</h2>
          <form method="dialog"><button type="submit" class="ok-btn">Close</button></form>
        </div>
        <div class="ok-dialog-body">
          ${U}
          <p class="ok-kicker">Course ${r(e.openCourse.number)} · ${r(e.openCourse.heat)}</p>
          <p>${r(e.openCourse.technique)}</p>
          <h3>In the bowl</h3>
          <ul>${e.openCourse.ingredients.map(l=>`<li>${r(l)}</li>`).join("")}</ul>
          <p><strong>Allergen note.</strong> ${r(e.openCourse.allergenNote)}</p>
          <p><strong>Suggested pour.</strong> ${r(e.openCourse.pairing)}. House labels are fictional.</p>
          <p class="ok-meta">Pass notes describe this demo menu. They are not a medical or legal allergen declaration.</p>
        </div>
      </dialog>`:"",Q=e.noteResult?`<dialog id="slip-dialog" class="ok-dialog" closedby="closerequest" aria-labelledby="slip-dialog-title">
        <div class="ok-dialog-head">
          <h2 id="slip-dialog-title" tabindex="-1">Table slip</h2>
          <form method="dialog"><button type="submit" class="ok-btn">Close</button></form>
        </div>
        <div class="ok-dialog-body">
          <p class="ok-kicker">${r(e.noteResult.demoReference)}</p>
          <p>This slip stays in the browser. It does not hold a seat, contact the house, or take payment.</p>
          <dl class="ok-slip">
            <div><dt>Issue</dt><dd>${r(e.noteResult.seasonLabel)}</dd></div>
            <div><dt>Name</dt><dd>${r(e.noteResult.guestName)}</dd></div>
            <div><dt>Party</dt><dd>${e.noteResult.partySize}</dd></div>
            <div><dt>Service</dt><dd>${r(e.noteResult.service)}</dd></div>
            <div><dt>Room</dt><dd>${r(e.noteResult.roomName)}</dd></div>
            <div><dt>Evening</dt><dd>${r(e.noteResult.eveningLabel)}</dd></div>
            <div><dt>Note</dt><dd>${e.noteResult.note?r(e.noteResult.note):"None"}</dd></div>
          </dl>
        </div>
      </dialog>`:"";return`<div class="ok-page">
    <p class="ok-disclosure" role="note">Demo disclosure · Fabricated fixtures. Nothing on this page is billed.</p>
    <header class="ok-mast">
      <div class="ok-wrap ok-mast-row">
        <div class="ok-brand">
          ${ce}
          <div>
            <p class="ok-brand-kicker">Culinary house · ${r(v.place)}</p>
            <p class="ok-brand-name">Orchard Kiln</p>
            <p class="ok-brand-sub">House journal</p>
          </div>
        </div>
        <nav class="ok-nav" aria-label="House sections">
          <a href="#menu">Menu</a>
          <a href="#cellar">Cellar</a>
          <a href="#rooms">Rooms</a>
          <a href="#journal">Journal</a>
          <a href="#table-note">Table note</a>
          <a href="#visit">Visit</a>
          <button type="button" class="ok-btn" id="ok-theme" data-action="toggle-theme" aria-pressed="${e.theme==="night"?"true":"false"}">${e.theme==="night"?"Day paper":"Night kiln"}</button>
        </nav>
      </div>
    </header>
    <main>
      <div class="ok-wrap ok-tab-block">
        <div class="ok-tab-intro">
          <p class="ok-kicker" id="ok-tab-hint">Four seasonal firings · Select an issue</p>
          <div class="ok-tabs" role="tablist" aria-label="Season issues" aria-describedby="ok-tab-hint">
            ${c}
          </div>
        </div>
      </div>
      <div role="tabpanel" id="ok-season-panel" aria-labelledby="ok-tab-${t.id}">
        <section class="ok-hero">
          <div class="ok-hero-watermark" aria-hidden="true"><span>${r(t.issueNo)}</span></div>
          <div class="ok-wrap ok-hero-grid">
            <div class="ok-hero-copy">
              <p class="ok-kicker">${r(t.dateline)} · ${r(t.firing)}</p>
              <h1 id="ok-headline">${r(t.headline)}</h1>
              <div class="ok-hero-aside">
                <p>${r(t.lede)}</p>
                <p class="ok-hero-links">
                  <a href="#menu">Read this firing</a>
                  <a href="#table-note">Write a table note</a>
                </p>
                <ul class="ok-produce">${n}</ul>
              </div>
            </div>
            <figure class="ok-hero-figure">
              <img src="${r(oe)}" alt="Sunlit wood-fired orchard dining hall with long pale oak tables, linen napkins, speckled stoneware, mullioned windows onto autumn fruit trees, and an arched brick kiln glowing at the far wall" width="1280" height="714" fetchpriority="high" class="ok-hero-img" />
              <figcaption>Kiln Hall and the orchard court at ${r(v.place)} · Issue ${r(t.issueNo)}.</figcaption>
            </figure>
          </div>
        </section>
        <div class="ok-wrap">
          <section id="menu" aria-labelledby="ok-menu-heading">
            <div class="ok-section-head">
              <p class="ok-kicker ok-section-kicker">${r(t.label)}</p>
              <h2 id="ok-menu-heading">Five courses, one firing</h2>
              <p class="ok-price">Sample supper price ${B(t.supperPriceUsd)} for five courses. Lunch on the sample calendar is courses ${r(t.lunchCourses)} at ${B(t.lunchPriceUsd)}. Neither price can be paid on this page.</p>
            </div>
            <div class="ok-editorial-plates" aria-label="Kitchen and firing plates">
              <figure class="ok-editorial-plate">
                <img src="${r(H)}" alt="Kiln-roasted ruby beets and poached orchard quince with smoked clotted cream, cracked walnuts, and thyme on handmade speckled stoneware" width="960" height="717" loading="lazy" decoding="async" class="ok-editorial-img" />
                <figcaption>
                  <span class="ok-plate-tag">Seasonal plate</span>
                  <span>Kiln-roasted root, poached orchard quince, walnuts, and smoked cream on stoneware.</span>
                </figcaption>
              </figure>
              <figure class="ok-editorial-plate">
                <img src="${r(O)}" alt="Arched terracotta-brick wood-fired culinary kiln with glowing embers, crusty dark rye sourdough loaf, and roasting pan on the stone hearth sill" width="960" height="717" loading="lazy" decoding="async" class="ok-editorial-img" />
                <figcaption>
                  <span class="ok-plate-tag">Kiln Hall hearth</span>
                  <span>Morning rye loaf and cast-iron pan resting at the mouth of the brick arch.</span>
                </figcaption>
              </figure>
            </div>
            <div class="ok-courses">${h}</div>
          </section>
          <section class="ok-letter" aria-labelledby="ok-letter-heading">
            <h2 id="ok-letter-heading">Letter from the kitchen</h2>
            <blockquote>
              <p>${r(t.chefNote)}</p>
              <footer>${r(v.director)}, culinary director · fictional</footer>
            </blockquote>
            <p class="ok-hero-links"><a href="#journal">Read the house journal</a></p>
          </section>
          <section id="cellar" aria-labelledby="ok-cellar-heading">
            <p class="ok-kicker ok-section-kicker">Cellar cupboard</p>
            <h2 id="ok-cellar-heading">Pours for this issue</h2>
            <p class="ok-prose">Calden White, Reach Field Red, Saltmere Bittersweet, and the house pomace are fictional labels. Ask, or drink water. The pass does not pour a glass you did not request.</p>
            <div class="ok-pours">${f}</div>
          </section>
        </div>
      </div>
      <div class="ok-wrap">
        <section id="rooms" aria-labelledby="ok-rooms-heading">
          <p class="ok-kicker ok-section-kicker">The house</p>
          <h2 id="ok-rooms-heading">Three rooms</h2>
          <p class="ok-prose">A sample plan, not a measured survey. Choose a room to set the table note. ${r(e.selectedRoom.name)}: ${r(e.selectedRoom.summary)}</p>
          <div class="ok-room-layout">
            ${ie(e.selectedRoom.id)}
            <div class="ok-room-list" role="group" aria-label="Dining rooms">${y}</div>
          </div>
          <p>${r(e.selectedRoom.detail)} Best for ${r(e.selectedRoom.bestFor)}.</p>
          ${p?`<p class="ok-field-error" id="ok-error-room">${r(p.message)}</p>`:""}
        </section>
        <section id="journal" aria-labelledby="ok-journal-heading">
          <p class="ok-kicker ok-section-kicker">House journal</p>
          <h2 id="ok-journal-heading">Notes from ${r(v.editor)}</h2>
          <p class="ok-prose">Four short essays. They explain how this fictional kitchen decides, and they do not cite a real review, award, or guest.</p>
          <div class="ok-journal-bar">
            <label class="ok-label" for="ok-journal-search">Search the journal</label>
            <input id="ok-journal-search" type="search" value="${r(e.essayQuery)}" placeholder="Try kiln, quince, or boat" />
            <div class="ok-themes" role="group" aria-label="Essay themes">${L}</div>
            <p id="ok-journal-count" class="ok-meta">${m}</p>
          </div>
          ${D}
          <div class="ok-essays">${j}</div>
        </section>
        <section id="table-note" aria-labelledby="ok-note-heading">
          <p class="ok-kicker ok-section-kicker">Slip 04 · the note after the firing</p>
          <h2 id="ok-note-heading">Table note</h2>
          <p class="ok-prose" id="ok-note-disclaimer">Compose a note for ${r(t.label)}. It remains on this page. Orchard Kiln House will not receive it, hold a chair, or charge a card.</p>
          <p class="ok-room-echo">Room on this note: <strong>${r(e.selectedRoom.name)}</strong>. Change it under <a href="#rooms">Three rooms</a>. Parties here go up to ${e.selectedRoom.partyLimit}.</p>
          ${K}
          ${W}
          <form class="ok-form" id="ok-note-form" novalidate>
            <div class="ok-fields">
              <div class="ok-span">
                <label class="ok-label" for="ok-guest-name">Name at the door</label>
                <input id="ok-guest-name" name="guestName" type="text" autocomplete="name" maxlength="60" value="${r(s.guestName)}"${N(i)}${$(i?["ok-error-guest"]:[])} />
                ${C(i,"ok-error-guest")}
              </div>
              <div>
                <label class="ok-label" for="ok-party-size">Party size</label>
                <input id="ok-party-size" name="partySize" type="text" inputmode="numeric" maxlength="1" value="${r(s.partySize)}"${N(a)}${$(["ok-party-hint",...a?["ok-error-party"]:[]])} />
                <p class="ok-meta" id="ok-party-hint">${r(e.selectedRoom.name)} accepts up to ${e.selectedRoom.partyLimit} guests on this slip.</p>
                ${C(a,"ok-error-party")}
              </div>
              <fieldset id="ok-service"${d?' aria-invalid="true"':""}${$(d?["ok-error-service"]:[])}>
                <legend>Service</legend>
                <label class="ok-choice"><input id="ok-service-lunch" type="radio" name="service" value="lunch"${s.service==="lunch"?" checked":""} /> Lunch</label>
                <label class="ok-choice"><input id="ok-service-supper" type="radio" name="service" value="supper"${s.service==="supper"?" checked":""} /> Supper</label>
                ${C(d,"ok-error-service")}
              </fieldset>
              <div class="ok-span">
                <label class="ok-label" for="ok-evening">Sample evening</label>
                <select id="ok-evening" name="eveningId"${N(o)}${$(o?["ok-error-evening"]:[])}>
                  ${z}
                </select>
                ${C(o,"ok-error-evening")}
              </div>
              <div class="ok-span">
                <label class="ok-label" for="ok-note">Note for the pass</label>
                <textarea id="ok-note" name="note" maxlength="280"${N(u)}${$(["ok-note-count",...u?["ok-error-note"]:[]])}>${r(s.note)}</textarea>
                <p class="ok-meta" id="ok-note-count">${s.note.length} / 280</p>
                ${C(u,"ok-error-note")}
              </div>
            </div>
            <div class="ok-form-actions">
              <button type="submit" class="ok-btn ok-btn-primary">Compose table note</button>
              <button type="button" class="ok-btn" data-action="fill-sample">Use a sample party</button>
              <button type="button" class="ok-btn ok-btn-quiet" data-action="clear-note">Clear the slip</button>
            </div>
          </form>
        </section>
      </div>
    
<div class="demo-disclosure-note"><span>Fabricated demo · Orchard Kiln House is not a real restaurant</span>
      <span>No table is booked · No payment is taken</span></div>
</main>
    <footer class="ok-foot" id="visit">
      <div class="ok-wrap ok-foot-grid">
        <div>
          <p class="ok-kicker">Visit, in the story</p>
          <address>
            ${r(v.brand)}<br />
            ${v.addressLines.map(l=>r(l)).join("<br />")}
          </address>
          <p>Fictional address. It does not mark a real dining room. notes@orchard-kiln.example is not a monitored mailbox.</p>
        </div>
        <div>
          <p class="ok-kicker">Sample hours</p>
          <ul class="ok-hours">
            <li>Lunch, Friday to Sunday, one seating at 12:30</li>
            <li>Supper, Wednesday to Saturday, 18:30 and 21:00</li>
            <li>Dark Monday and Tuesday</li>
          </ul>
        </div>
        <div>
          <p class="ok-kicker">Colophon</p>
          <p>Headlines are Bodoni Moda, with Bodoni or Didot if that file is missing. Text is Karla, with Avenir Next or Gill Sans after it. Issue indexes use IBM Plex Mono. Fonts and house photographs ship locally inside the package; there is no remote media host or map tile.</p>
          <p>${r(v.director)} and ${r(v.editor)} are fictional. The menu, boat, beds, and cuvées are fixtures for DemoFoundry Pro.</p>
        </div>
      </div>
    </footer>
    ${G}
    ${Q}
  </div>`}const ue=new Set(S.map(e=>e.id)),pe=new Set(["all","hearth","orchard","cellar","tide"]);function M(){return{guestName:"",partySize:"2",service:"supper",roomId:"kiln-hall",eveningId:"",note:""}}class me{constructor(t){b(this,"root");b(this,"theme","day");b(this,"seasonId","autumn");b(this,"essayQuery","");b(this,"essayTheme","all");b(this,"expandedEssayId",null);b(this,"openCourseId",null);b(this,"draft",M());b(this,"errors",[]);b(this,"noteResult",null);b(this,"pendingSlip",!1);b(this,"pendingCourse",!1);b(this,"lastEssayCount",R.length);b(this,"sectionObserver",null);this.root=t,this.root.addEventListener("click",s=>{this.onClick(s)}),this.syncEvening(),this.render({restoreFocus:!1})}availableEvenings(){return this.draft.service==="lunch"||this.draft.service==="supper"?T(this.seasonId,this.draft.service):T(this.seasonId)}syncEvening(){var s;const t=this.availableEvenings();t.some(i=>i.id===this.draft.eveningId)||(this.draft.eveningId=((s=t[0])==null?void 0:s.id)??"")}selectedRoom(){return x(this.draft.roomId)??I[0]}announce(t){const s=document.querySelector("#ok-live");s&&(s.textContent=t)}render(t){const s=E(this.seasonId),i=this.selectedRoom();if(!i)return;this.theme==="night"?document.documentElement.dataset.kilnTheme="night":delete document.documentElement.dataset.kilnTheme,document.title=`${s.headline} — Orchard Kiln House (Demo)`;const a=document.activeElement,d=a instanceof HTMLElement?a.id:"",o=a instanceof HTMLInputElement||a instanceof HTMLTextAreaElement?a.selectionStart:null,u=Z(R,this.essayQuery,this.essayTheme),p=this.expandedEssayId&&u.some(c=>c.id===this.expandedEssayId)?this.expandedEssayId:null,g=this.openCourseId?s.courses.find(c=>c.id===this.openCourseId)??null:null;if(this.root.innerHTML=he({theme:this.theme,season:s,selectedRoom:i,filteredEssays:u,essayTotal:R.length,essayQuery:this.essayQuery,essayTheme:this.essayTheme,expandedEssayId:p,openCourse:g,draft:this.draft,errors:this.errors,noteResult:this.noteResult,evenings:this.availableEvenings()}),this.bindEvents(),u.length!==this.lastEssayCount){this.lastEssayCount=u.length;const c=u.length===1?"essay":"essays";this.announce(`${u.length} ${c} in the journal.`)}if(t!=null&&t.focus){const c=this.root.querySelector(t.focus);c==null||c.focus(),typeof t.selection=="number"&&(c instanceof HTMLInputElement||c instanceof HTMLTextAreaElement)&&c.setSelectionRange(t.selection,t.selection);return}if((t==null?void 0:t.restoreFocus)===!1||!d)return;const m=this.root.querySelector(`#${CSS.escape(d)}`);m&&(m.focus(),typeof o=="number"&&(m instanceof HTMLInputElement||m instanceof HTMLTextAreaElement)&&m.setSelectionRange(o,o))}watchSections(){var a;(a=this.sectionObserver)==null||a.disconnect();const t=[...this.root.querySelectorAll('.ok-nav a[href^="#"]')],s=t.map(d=>this.root.querySelector(d.getAttribute("href")??"")).filter(d=>d instanceof HTMLElement);if(s.length===0)return;const i=d=>{for(const o of t)o.getAttribute("href")===`#${d}`?o.setAttribute("aria-current","true"):o.removeAttribute("aria-current")};this.sectionObserver=new IntersectionObserver(d=>{const o=d.filter(u=>u.isIntersecting).sort((u,p)=>p.intersectionRatio-u.intersectionRatio)[0];o!=null&&o.target.id&&i(o.target.id)},{rootMargin:"-28% 0px -52% 0px",threshold:[0,.25,.6]});for(const d of s)this.sectionObserver.observe(d)}bindEvents(){var i,a,d,o,u,p,g,m,c;const t=this.root.querySelector("#course-dialog"),s=this.root.querySelector("#slip-dialog");if(t&&(A(t),t.addEventListener("close",()=>{const n=this.openCourseId;if(!n)return;this.openCourseId=null;const h=`#ok-course-${CSS.escape(n)}`;queueMicrotask(()=>{this.render({focus:h})})})),s&&(A(s),s.addEventListener("close",()=>{var n;(n=this.root.querySelector("#ok-open-slip"))==null||n.focus()})),this.watchSections(),(i=this.root.querySelector('[role="tablist"]'))==null||i.addEventListener("keydown",n=>{const h=S.findIndex(L=>L.id===this.seasonId),f=ae(h,S.length,n.key);if(f===null)return;const y=S[f];y&&(n.preventDefault(),this.setSeason(y.id,`#ok-tab-${y.id}`))}),(a=this.root.querySelector("#ok-journal-search"))==null||a.addEventListener("input",n=>{const h=n.currentTarget;if(!(h instanceof HTMLInputElement))return;const f=h.selectionStart??h.value.length;this.essayQuery=h.value,this.render({focus:"#ok-journal-search",selection:f})}),(d=this.root.querySelector("#ok-guest-name"))==null||d.addEventListener("input",n=>{const h=n.currentTarget;h instanceof HTMLInputElement&&(this.draft.guestName=h.value)}),(o=this.root.querySelector("#ok-party-size"))==null||o.addEventListener("input",n=>{const h=n.currentTarget;h instanceof HTMLInputElement&&(this.draft.partySize=h.value)}),(u=this.root.querySelector("#ok-note"))==null||u.addEventListener("input",n=>{const h=n.currentTarget;if(!(h instanceof HTMLTextAreaElement))return;this.draft.note=h.value;const f=this.root.querySelector("#ok-note-count");f&&(f.textContent=`${h.value.length} / 280`)}),this.root.querySelectorAll('input[name="service"]').forEach(n=>{n.addEventListener("change",()=>{n.checked&&(n.value==="lunch"||n.value==="supper")&&(this.draft.service=n.value,this.syncEvening(),this.render())})}),(p=this.root.querySelector("#ok-evening"))==null||p.addEventListener("change",n=>{const h=n.currentTarget;h instanceof HTMLSelectElement&&(this.draft.eveningId=h.value)}),(g=this.root.querySelector("#ok-note-form"))==null||g.addEventListener("submit",n=>{n.preventDefault(),this.composeNote()}),this.pendingCourse){this.pendingCourse=!1;const n=this.root.querySelector("#course-dialog");n==null||n.showModal(),(m=n==null?void 0:n.querySelector("#course-dialog-title"))==null||m.focus()}if(this.pendingSlip){this.pendingSlip=!1;const n=this.root.querySelector("#slip-dialog");n==null||n.showModal(),(c=n==null?void 0:n.querySelector("#slip-dialog-title"))==null||c.focus()}}onClick(t){var d;const s=t.target;if(!(s instanceof Element))return;const i=s.closest("button");if(!i||!this.root.contains(i))return;const a=i.dataset.action;if(a){if(a==="toggle-theme"){this.theme=this.theme==="day"?"night":"day",this.render(),this.announce(this.theme==="night"?"Night kiln theme.":"Day paper theme.");return}if(a==="select-season"){const o=i.dataset.season;o&&ue.has(o)&&this.setSeason(o);return}if(a==="select-room"){const o=i.dataset.room;if(!o||!x(o))return;this.draft.roomId=o,this.render();const u=x(o);u&&this.announce(`${u.name} selected. Parties on this demo slip go up to ${u.partyLimit}.`);return}if(a==="open-course"){const o=i.dataset.course;if(!o)return;this.openCourseId=o,this.pendingCourse=!0,this.render({restoreFocus:!1});return}if(a==="toggle-essay"){const o=i.dataset.essay;if(!o)return;this.expandedEssayId=this.expandedEssayId===o?null:o,this.render({focus:`[data-essay="${CSS.escape(o)}"]`});return}if(a==="filter-theme"){const o=i.dataset.theme;if(!o||!pe.has(o))return;this.essayTheme=o,this.render({focus:`[data-theme="${CSS.escape(o)}"]`});return}if(a==="clear-journal"){this.essayQuery="",this.essayTheme="all",this.render({focus:"#ok-journal-search"});return}if(a==="fill-sample"){this.draft=se(T(this.seasonId)),this.errors=[],this.render({focus:"#ok-guest-name"}),this.announce("Sample party filled in. Nothing has been sent.");return}if(a==="clear-note"){const o=this.draft.roomId,u=this.draft.service||"supper";this.draft={...M(),roomId:o,service:u},this.syncEvening(),this.errors=[],this.noteResult=null,this.render({focus:"#ok-guest-name"}),this.announce("Table note cleared.");return}a==="open-slip"&&((d=this.root.querySelector("#slip-dialog"))==null||d.showModal())}}setSeason(t,s){this.seasonId=t,this.openCourseId=null,this.syncEvening();const i=E(t);this.render({focus:s??`#ok-tab-${t}`}),this.announce(`${i.label}, issue ${i.issueNo}. Five supper courses.`)}composeNote(){const t=this.root.querySelector("#ok-note-form");if(t){const a=new FormData(t),d=String(a.get("service")??"");this.draft={...this.draft,guestName:String(a.get("guestName")??""),partySize:String(a.get("partySize")??""),service:d==="lunch"||d==="supper"?d:"",eveningId:String(a.get("eveningId")??""),note:String(a.get("note")??"")}}const s=E(this.seasonId),i=re(this.draft,{seasonLabel:`${s.label} · Issue ${s.issueNo}`,rooms:I.map(a=>({id:a.id,name:a.name,partyLimit:a.partyLimit})),evenings:T(this.seasonId)});if(!i.ok){this.errors=i.errors,this.render({focus:"#ok-errors"});return}this.errors=[],this.noteResult=i.value,this.pendingSlip=!0,this.draft={...this.draft,guestName:i.value.guestName,note:i.value.note,partySize:String(i.value.partySize)},this.render({restoreFocus:!1}),this.announce(`Demo reference ${i.value.demoReference}. No table was held and no payment was taken.`)}}const P=document.querySelector("#app");if(!P)throw new Error("Orchard Kiln House mount node #app is missing.");new me(P);
