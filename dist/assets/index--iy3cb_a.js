(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const i of a.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function s(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(o){if(o.ep)return;o.ep=!0;const a=s(o);fetch(o.href,a)}})();const r=document.querySelector("#app");function _(){var t,s,n;const e=(n=(s=(t=window.AFRAME)==null?void 0:t.components)==null?void 0:s["look-controls"])==null?void 0:n.Component;!e||e.prototype.__flightPlanFullTouch||(e.prototype.onTouchMove=function(o){var g;if(!this.data.enabled||!this.data.touchEnabled||!this.touchStarted||!((g=o.touches)!=null&&g.length))return;const a=o.touches[0],i=this.el.sceneEl.canvas;if(!i)return;const m=a.screenX-this.touchStart.x,h=a.screenY-this.touchStart.y,u=this.data.reverseTouchDrag?1:-1;this.yawObject.rotation.y+=m*2*Math.PI/Math.max(1,i.clientWidth)*u,this.pitchObject.rotation.x+=h*2*Math.PI/Math.max(1,i.clientHeight)*u,this.pitchObject.rotation.x=Math.max(-Math.PI/2,Math.min(Math.PI/2,this.pitchObject.rotation.x)),this.touchStart={x:a.screenX,y:a.screenY},o.preventDefault()},e.prototype.__flightPlanFullTouch=!0)}_();function C(e){const t=()=>{e.canvas&&(e.canvas.style.touchAction="none",e.canvas.style.webkitUserSelect="none",e.canvas.style.userSelect="none")};e.hasLoaded?t():e.addEventListener("loaded",t,{once:!0})}const y={panorama:"/assets/forest-360.png",meet:"/assets/woodpecker-meet.png",conservation:"/assets/conservation-clearing.png",ending:"/assets/woodpeckers-ending.png"},T=[{id:"ant",name:"Ant",file:"/assets/food/ant.png",correct:!0,position:"-5.0 0.38 -8.3",width:"2.75",height:"1.82",halo:"1.12"},{id:"beetle",name:"Beetle",file:"/assets/food/beetle.png",correct:!0,position:"-1.9 0.52 -10.1",width:"2.35",height:"2.25",halo:"1.12"},{id:"caterpillar",name:"Caterpillar",file:"/assets/food/caterpillar.png",correct:!0,position:"2.55 0.32 -7.6",width:"2.55",height:"1.33",halo:"0.96"},{id:"grasshopper",name:"Grasshopper",file:"/assets/food/grasshopper.png",correct:!0,position:"7.4 0.58 -10.5",width:"2.80",height:"2.24",halo:"1.15"},{id:"dragonfly",name:"Dragonfly",file:"/assets/food/dragonfly_decoy.png",correct:!1,position:"-3.55 4.05 -11.2",width:"1.55",height:"1.18",halo:"0.68"},{id:"mosquito",name:"Mosquito",file:"/assets/food/mosquito_decoy.png",correct:!1,position:"4.05 4.15 -8.7",width:"1.45",height:"1.18",halo:"0.66"}],P=[{id:"dead",name:"Standing dead tree with a cavity",file:"/assets/trees/01_correct_dead_tree_with_cavity.png",correct:!0},{id:"leafy",name:"Healthy leafy tree",file:"/assets/trees/02_healthy_leafy_tree.png",correct:!1},{id:"sapling",name:"Young sapling",file:"/assets/trees/03_young_sapling.png",correct:!1},{id:"log",name:"Fallen log",file:"/assets/trees/04_fallen_log.png",correct:!1}];let c="welcome",d=new Set,f=!1,p=new Set,b="",v="",k="",l=!1,E="";function S(e,t,s=!0){return`
    <header class="topbar">
      ${s?'<button class="round-back" data-action="back" aria-label="Go back">←</button>':'<span class="brand-mark">✳</span>'}
      <div class="top-progress">
        <div class="progress-meta"><span>RED-HEADED WOODPECKER</span><strong>${e}/4</strong></div>
        <div class="progress-track"><span style="width:${e*25}%"></span></div>
      </div>
      <span class="topbar-label">${t}</span>
    </header>`}function I(){return`
    <main class="welcome page">
      <nav class="nav"><div class="logo">FLIGHT PLAN</div><span class="nav-note">A NATURE EXPLORATION</span></nav>
      <section class="welcome-grid">
        <div class="welcome-copy">
          <span class="eyebrow">DISCOVER · EXPLORE · PROTECT</span>
          <h1>Every bird<br>has a <em>story.</em></h1>
          <p>Step into the world of Ontario's birds. Explore their habitats, discover what they need to survive, and learn how you can help protect them.</p>
          <button class="primary" data-action="begin">Start your flight plan <span>→</span></button>
          <small class="microcopy">An interactive nature experience</small>
        </div>
        <div class="welcome-art-wrap">
          <div class="welcome-visual">
            <img src="/assets/welcome-woodland-swift.png" alt="Watercolour woodland scene with a Red-headed Woodpecker and a Chimney Swift flying above a hollow log">
          </div>
          <div class="visual-note"><span>YOUR JOURNEY STARTS HERE</span><strong>Meet your next feathered friend.</strong></div>
        </div>
      </section>
      <footer class="footer"><span>FLIGHT PLAN © 2026</span><span>MADE FOR NATURE EXPLORERS</span></footer>
    </main>`}function R(){return`
    <main class="page selection">
      <div class="center-heading"><span class="eyebrow">CHOOSE YOUR ADVENTURE</span><h1>Who will you<br>fly with today?</h1><p>Every bird has a different story. Choose one to begin your journey.</p></div>
      <div class="bird-cards">
        <article class="bird-card">
          <div class="bird-card-image"><img src="${y.meet}" alt="Red-headed Woodpecker"></div>
          <div class="bird-card-body"><span class="status available">AVAILABLE NOW</span><h2>Red-headed<br>Woodpecker</h2><p>Explore the woodland home of this striking bird.</p><button class="primary full" data-action="choose-red">Choose this bird <span>→</span></button></div>
        </article>
        <article class="bird-card bird-coming">
          <div class="swift-placeholder"><span>🐦</span><small>ANOTHER JOURNEY IS ON ITS WAY</small></div>
          <div class="bird-card-body"><span class="status coming">COMING SOON</span><h2>Chimney Swift</h2><p>A second adventure is being prepared. Check back soon.</p><button class="secondary full" disabled>Coming soon</button></div>
        </article>
      </div>
      <button class="text-back" data-action="back-welcome">← Back to welcome</button>
    </main>`}function q(){return`
    <main class="page meet meet-immersive">
      ${S(1,"MEET YOUR BIRD")}
      <div class="meet-backdrop"><img src="${y.meet}" alt="Watercolour woodland illustration featuring the Red-headed Woodpecker"></div>
      <section class="meet-overlay">
        <span class="eyebrow">YOUR FEATHERED COMPANION</span>
        <div class="meet-title-row">
          <h1>Meet the<br><em>Red-headed Woodpecker.</em></h1>
          <img class="meet-bird-stamp" src="/assets/woodpecker-head-card.png" alt="Watercolour illustration of a Red-headed Woodpecker perched on a tree trunk">
        </div>
        <p>Recognizable by its bright red head and bold black-and-white body, this woodpecker depends on suitable woodland habitats for food and nesting. Let's explore what helps it thrive.</p>
        <div class="fact-list"><div><b>01</b><span>Woodland habitats</span></div><div><b>02</b><span>Insects and other foods</span></div><div><b>03</b><span>Tree cavities for nesting</span></div></div>
        <button class="primary" data-action="start-food">Let's explore! <span>→</span></button>
      </section>
    </main>`}function W(){const e=T.map((t,s)=>{const[n,o,a]=t.position.split(" ").map(Number),i=t.halo||"0.68";return`
      <a-entity class="food-marker" position="${t.position}" look-at="[camera]">
        <a-circle class="food-halo" position="0 0 -0.08" radius="${i}"
          material="shader: flat; color: #f6d66f; opacity: 0.24; transparent: true; side: double"
          animation__glow="property: material.opacity; from: 0.16; to: 0.38; dur: 1150; dir: alternate; loop: true; easing: easeInOutSine">
        </a-circle>
        <a-ring class="food-target-ring" position="0 0 -0.045" radius-inner="${Number(i)*.88}" radius-outer="${Number(i)*.98}"
          material="shader: flat; color: #f0c34e; opacity: 0.95; transparent: true; side: double"
          animation__ring="property: scale; from: 0.94 0.94 0.94; to: 1.08 1.08 1.08; dur: 1250; dir: alternate; loop: true; easing: easeInOutSine">
        </a-ring>
        <a-image class="food-object clickable" data-food="${t.id}" data-correct="${t.correct}"
          src="${t.file}" position="0 0 0.02" width="${t.width}" height="${t.height}"
          scale="1 1 1" animation__pop="property: scale; from: 0.01 0.01 0.01; to: 1 1 1; dur: ${620+s*90}; delay: ${s*110}; easing: easeOutBack"
          material="transparent: true; alphaTest: 0.05; side: double">
        </a-image>
      </a-entity>`}).join("");return`
    <div class="forest-world">
      <a-scene id="food-scene" embedded aria-hidden="true" vr-mode-ui="enabled: false" device-orientation-permission-ui="enabled: false" loading-screen="enabled: false"
        renderer="colorManagement: true; antialias: true"
>
        <a-assets>
          <img id="forestPanorama" src="${y.panorama}">
        </a-assets>
        <a-sky src="#forestPanorama" rotation="0 -90 0"></a-sky>
        ${e}
        <a-entity camera look-controls="enabled: true; magicWindowTrackingEnabled: true; touchEnabled: true; mouseEnabled: true" wasd-controls-enabled="false" position="0 1.6 0"></a-entity>
        <!-- Mouse/touch ray is separate from the camera so desktop clicks can target food. -->
        <a-entity cursor="rayOrigin: mouse; fuse: false"
          raycaster="objects: .food-object; far: 20; interval: 0"></a-entity>
      </a-scene>
    </div>`}function A(e){return`
    <div class="scene-preview-actions">
      <button class="primary scene-open-button" type="button" data-action="expand-world">Open ${e} full screen <span>↗</span></button>
      <p class="scene-device-note">Explore by dragging or swiping. Motion controls require a secure HTTPS connection.</p>
    </div>
    <div class="immersive-toolbar" aria-label="Immersive view controls">
      <button class="scene-exit-button" type="button" data-action="collapse-world">← Back to activity</button>
      <button class="scene-motion-button" type="button" data-action="enable-motion">Enable phone motion</button>
      <span class="scene-motion-message" role="status" aria-live="polite">${E}</span>
    </div>`}function M(){return`
    <main class="immersive">
      ${W()}
      <div class="immersive-ui">
        ${S(2,"GATHER FOOD")}
        ${A("woodland")}
        <section class="activity-panel">
          <div class="panel-meta"><span class="eyebrow">ACTIVITY 01</span><strong><b id="food-count">${d.size}</b>/4 FOUND</strong></div>
          <h2>What belongs on the menu?</h2>
          <p>Look for the glowing food markers! Tap an insect in the woodland or choose its name below. Some items are decoys!</p>
          <div class="mini-progress" role="progressbar" aria-label="Target foods collected" aria-valuemin="0" aria-valuemax="4" aria-valuenow="${d.size}"><span id="food-progress" style="width:${d.size/4*100}%"></span></div>
          <p id="food-feedback" class="feedback" role="status" aria-live="polite" aria-atomic="true">${b||"Find Ant, Beetle, Caterpillar, and Grasshopper."}</p>
          <div class="food-access-list" aria-label="Food choices">
            ${T.map(e=>`<button type="button" class="food-pick ${d.has(e.id)?"is-collected":""}" data-food-pick="${e.id}" ${d.has(e.id)?'disabled aria-pressed="true"':'aria-pressed="false"'}><span>${e.name}</span><span class="food-pick-status">${d.has(e.id)?"Found ✓":"Select"}</span></button>`).join("")}
          </div>
          <button id="food-next" class="primary full" data-action="food-next" ${d.size<4?"disabled":""}>Continue to habitat <span>→</span></button>
          <small class="hint">Tap a glowing insect to collect it · Or choose a food button below</small>
        </section>
      </div>
    </main>`}function z(){return`
    <main class="immersive">
      <div class="forest-world">
        <a-scene id="habitat-scene" embedded vr-mode-ui="enabled: false" device-orientation-permission-ui="enabled: false" loading-screen="enabled: false" renderer="colorManagement: true; antialias: true">
          <a-assets><img id="forestPanorama2" src="${y.panorama}"></a-assets>
          <a-sky src="#forestPanorama2" rotation="0 -90 0"></a-sky>
          <a-image class="habitat-tree-pop" animation__pop="property: scale; from: 0.01 0.01 0.01; to: 1 1 1; dur: 750; easing: easeOutBack" src="/assets/trees/01_correct_dead_tree_with_cavity.png" position="-4.8 2.0 -9.4" width="3.7" height="5.0" transparent="true" look-at="[camera]"></a-image>
          <a-image class="habitat-tree-pop" animation__pop="property: scale; from: 0.01 0.01 0.01; to: 1 1 1; dur: 750; easing: easeOutBack" src="/assets/trees/02_healthy_leafy_tree.png" position="-1.45 2.35 -7.7" width="4.0" height="4.9" transparent="true" look-at="[camera]"></a-image>
          <a-image class="habitat-tree-pop" animation__pop="property: scale; from: 0.01 0.01 0.01; to: 1 1 1; dur: 750; easing: easeOutBack" src="/assets/trees/03_young_sapling.png" position="2.35 1.75 -10.2" width="2.55" height="3.7" transparent="true" look-at="[camera]"></a-image>
          <a-image class="habitat-tree-pop" animation__pop="property: scale; from: 0.01 0.01 0.01; to: 1 1 1; dur: 750; easing: easeOutBack" src="/assets/trees/04_fallen_log.png" position="4.75 1.25 -8.5" width="3.85" height="2.15" transparent="true" look-at="[camera]"></a-image>
          <a-entity camera look-controls="enabled: true; magicWindowTrackingEnabled: true; touchEnabled: true; mouseEnabled: true" wasd-controls-enabled="false" position="0 1.6 0"></a-entity>
        </a-scene>
      </div>
      <div class="immersive-ui">
        ${S(3,"FIND THE HABITAT")}
        ${A("habitat")}
        <section class="activity-panel habitat-panel">
          <span class="eyebrow">ACTIVITY 02</span>
          <h2>Which tree makes a suitable home?</h2>
          <p>Choose the tree that offers a nesting cavity for the Red-headed Woodpecker.</p>
          <div class="tree-options">
            ${P.map(e=>`<button type="button" class="tree-choice ${f&&e.correct?"is-correct":""}" data-tree="${e.id}" aria-pressed="${f&&e.correct?"true":"false"}">
              <img src="${e.file}" alt="">
              <span>${e.name}</span><b aria-hidden="true">${f&&e.correct?"✓":"＋"}</b>
            </button>`).join("")}
          </div>
          <p id="habitat-feedback" class="feedback" role="status" aria-live="polite" aria-atomic="true">${v||"Look closely at each tree before choosing."}</p>
          <button class="primary full" data-action="habitat-next" id="habitat-next" ${f?"":"disabled"}>Continue to protection <span>→</span></button>
        </section>
      </div>
    </main>`}function N(){const e=[{id:"preserve",icon:"🌳",title:"Protect mature and cavity trees",desc:"Keep important nesting features in the landscape."},{id:"native",icon:"🌿",title:"Support native plants",desc:"Help maintain a healthy woodland food web."},{id:"respect",icon:"🤫",title:"Respect wildlife spaces",desc:"Observe birds without disturbing their habitat.",correct:!0},{id:"remove-cavities",icon:"🪓",title:"Remove old and hollow trees",desc:"A tempting but harmful choice — this removes important nesting spaces.",correct:!1}];return`
    <main class="page protect protect-immersive">
      ${S(4,"PROTECT THE BIRD")}
      <div class="protect-backdrop"><img src="${y.conservation}" alt="Watercolour woodland clearing with a person caring for the habitat"></div>
      <section class="protect-overlay">
        <span class="eyebrow">ACTIVITY 03</span><h1>Small actions.<br><em>Big impact.</em></h1>
        <p>Healthy habitats need our care. Choose at least two actions that can help protect woodland birds and the places they depend on.</p>
        <div class="protect-options">
          ${e.map(t=>`<button class="protect-choice ${p.has(t.id)?"selected":""} ${t.correct===!1?"protect-decoy":""}" data-protect="${t.id}" aria-pressed="${p.has(t.id)}"><span class="choice-icon" aria-hidden="true">${t.icon}</span><span class="choice-copy"><b>${t.title}</b><small>${t.desc}</small></span><span class="choice-check" aria-hidden="true">${p.has(t.id)?"✓":"+"}</span></button>`).join("")}
        </div>
        <p class="feedback protect-feedback" role="status" aria-live="polite">${k||"Choose at least two helpful actions. Watch out for one decoy!"}</p>
        <div class="protect-actions"><small id="protect-count" role="status" aria-live="polite">${p.size}/3 selected · Choose at least 2</small><button class="primary" data-action="finish" ${p.size<2?"disabled":""}>Complete mission <span>→</span></button></div>
      </section>
    </main>`}function F(){return`
    <main class="page ending ending-immersive">
      <div class="ending-backdrop"><img src="${y.ending}" alt="Watercolour illustration of Red-headed Woodpeckers around a hollow tree"></div>
      <div class="ending-content"><span class="eyebrow">MISSION COMPLETED</span>
        <h1>You did it!</h1>
        <p>You've explored a woodland, learned about food and nesting places, and chosen ways to help protect the habitat of the Red-headed Woodpecker.</p>
        <div class="ending-note"><span aria-hidden="true">🌱</span><b>Every small action can help nature thrive.</b></div>
        <button class="primary" data-action="restart">Explore again <span>→</span></button>
      </div>
    </main>`}function H(){const e=r.querySelector(".immersive");if(!e)return;const t=e.querySelector(".scene-open-button"),s=e.querySelector(".scene-exit-button"),n=a=>{a.preventDefault(),a.stopPropagation(),l=!0,e.classList.add("is-expanded"),document.body.classList.add("immersive-view-open"),document.documentElement.classList.add("immersive-view-open"),document.body.style.overflow="hidden",document.documentElement.style.overflow="hidden",Object.assign(e.style,{position:"fixed",inset:"0",zIndex:"2147483000",width:"100vw",height:"100vh",height:"100dvh",minHeight:"0",margin:"0",padding:"0",overflow:"hidden"});const i=e.querySelector("a-scene");i&&i.resize&&i.resize(),window.dispatchEvent(new Event("resize"))},o=a=>{a&&(a.preventDefault(),a.stopPropagation()),l=!1,e.classList.remove("is-expanded"),document.body.classList.remove("immersive-view-open"),document.documentElement.classList.remove("immersive-view-open"),document.body.style.overflow="",document.documentElement.style.overflow="",["position","inset","zIndex","width","height","minHeight","margin","padding","overflow"].forEach(i=>e.style[i]=""),window.dispatchEvent(new Event("resize"))};t&&t.addEventListener("click",n),s&&s.addEventListener("click",o),e._closeImmersiveView=o}function L(){const e={welcome:I,birds:R,meet:q,food:M,habitat:z,protect:N,ending:F};r.innerHTML=e[c]();const t=r.querySelector(".immersive");t&&l&&t.classList.add("is-expanded"),H(),c==="food"&&D(),c==="habitat"&&B()}function x(e,t=null){const s=T.find(u=>u.id===e);if(!s||d.has(e))return;const n=r.querySelector("#food-feedback");if(!s.correct){b=`${s.name} is a decoy. Look for Ant, Beetle, Caterpillar, and Grasshopper.`,n&&(n.textContent=b);return}d.add(e),t&&t.setAttribute("visible","false");const o=r.querySelector(`[data-food-pick="${e}"]`);if(o){o.disabled=!0,o.setAttribute("aria-pressed","true"),o.classList.add("is-collected");const u=o.querySelector(".food-pick-status");u&&(u.textContent="Found ✓")}const a=r.querySelector("#food-count"),i=r.querySelector("#food-progress"),m=r.querySelector("#food-next"),h=r.querySelector('[role="progressbar"]');a&&(a.textContent=d.size),i&&(i.style.width=`${d.size/4*100}%`),h&&h.setAttribute("aria-valuenow",String(d.size)),m&&(m.disabled=d.size<4),b=d.size===4?"You found all four target foods. Great exploring! You can continue to the habitat activity.":`Nice find! ${s.name} collected. ${d.size} of 4 target foods found.`,n&&(n.textContent=b)}function D(){const e=r.querySelector("a-scene");if(e&&C(e),r.querySelectorAll("[data-food-pick]").forEach(s=>{s.addEventListener("click",()=>x(s.dataset.foodPick))}),!e)return;const t=()=>{r.querySelectorAll(".food-object").forEach(s=>{s.addEventListener("click",()=>x(s.dataset.food,s))})};e.hasLoaded?t():e.addEventListener("loaded",t,{once:!0})}function B(){const e=r.querySelector("a-scene");e&&C(e),r.querySelectorAll("[data-tree]").forEach(t=>{t.addEventListener("click",()=>{const s=t.dataset.tree==="dead",n=document.querySelector("#habitat-feedback"),o=document.querySelector("#habitat-next");r.querySelectorAll("[data-tree]").forEach(a=>{a.classList.remove("selected","is-wrong"),a.setAttribute("aria-pressed","false")}),t.classList.add("selected"),t.setAttribute("aria-pressed","true"),s?(f=!0,v="That's right! The standing dead tree has a cavity that can provide a nesting place.",t.classList.add("is-correct"),o.disabled=!1):(v="Not quite. Look for the standing dead tree with a visible cavity.",t.classList.add("is-wrong"),o.disabled=!0),n.textContent=v})})}async function Y(){const e=r.querySelector(".scene-motion-message"),t=r.querySelector(".scene-motion-button"),s=o=>{e&&(e.textContent=o)};if(!window.isSecureContext){s("Phone movement needs an HTTPS address. Open the project using an HTTPS preview link. Swipe still works.");return}const n=window.DeviceOrientationEvent;if(!n){s("This browser does not provide phone-orientation sensors. Swipe to look around instead.");return}try{let o="granted";if(typeof n.requestPermission=="function"&&(o=await n.requestPermission()),o!=="granted"){s("Motion access was not granted. Check Safari's Motion & Orientation Access setting and try again.");return}const a=r.querySelector(".immersive.is-expanded a-scene")||r.querySelector(".immersive a-scene");if(!a){s("The woodland is still loading. Please wait and tap again.");return}a.hasLoaded||await new Promise(w=>a.addEventListener("loaded",w,{once:!0}));const i=a.components&&a.components["device-orientation-permission-ui"];i&&(i.permissionGranted=!0),a.emit("deviceorientationpermissiongranted",{},!1);const m=a.querySelector("[camera]"),h=m&&m.components&&m.components["look-controls"];h&&h.magicWindowControls&&(h.magicWindowControls.enabled=!0);let u=!1;const g=w=>{if(w.alpha==null&&w.beta==null&&w.gamma==null)return;u=!0;const $=a.querySelector("[camera]"),O=$&&$.components&&$.components["look-controls"];O&&O.magicWindowControls&&(O.magicWindowControls.enabled=!0),s("Phone movement is on. Turn or tilt your phone to look around the woodland."),t&&(t.textContent="Phone movement enabled ✓"),window.removeEventListener("deviceorientation",g)};window.addEventListener("deviceorientation",g),s("Permission granted. Waiting for the phone sensor…"),window.setTimeout(()=>{u||(s("No sensor readings yet. Check iPhone Settings > Safari > Motion & Orientation Access, reload the page, and try again. You can still swipe."),window.removeEventListener("deviceorientation",g))},3500)}catch{s("Safari could not enable motion sensors. Open this page directly in Safari over HTTPS and try again.")}}r.addEventListener("click",e=>{const t=e.target.closest(".scene-open-button");if(t){e.preventDefault(),e.stopPropagation();const a=t.closest(".immersive");if(a&&!a.classList.contains("is-expanded")){l=!0,a.classList.add("is-expanded"),document.body.classList.add("immersive-view-open"),document.documentElement.classList.add("immersive-view-open"),document.body.style.overflow="hidden",document.documentElement.style.overflow="hidden",Object.assign(a.style,{position:"fixed",inset:"0",zIndex:"2147483000",width:"100vw",height:"100vh",minHeight:"0",margin:"0",padding:"0",overflow:"hidden"});const i=a.querySelector("a-scene");i&&i.resize&&i.resize(),requestAnimationFrame(()=>window.dispatchEvent(new Event("resize")))}return}const s=e.target.closest(".scene-exit-button");if(s){e.preventDefault(),e.stopPropagation();const a=s.closest(".immersive");a&&(l=!1,a.classList.remove("is-expanded"),document.body.classList.remove("immersive-view-open"),document.documentElement.classList.remove("immersive-view-open"),document.body.style.overflow="",document.documentElement.style.overflow="",["position","inset","zIndex","width","height","minHeight","margin","padding","overflow"].forEach(i=>a.style[i]=""),window.dispatchEvent(new Event("resize")));return}const n=e.target.closest("[data-protect]");if(n){const a=n.dataset.protect;a==="remove-cavities"?k="That's a decoy! Removing old and hollow trees takes away important nesting cavities. Choose actions that protect the woodland instead.":(k="",p.has(a)?p.delete(a):p.add(a)),L();return}const o=e.target.closest("[data-action]");if(!(!o||o.disabled)){switch(o.dataset.action){case"expand-world":case"collapse-world":return;case"enable-motion":{Y();return}case"begin":c="birds";break;case"choose-red":c="meet";break;case"start-food":l=!1,E="",d=new Set,b="",c="food";break;case"food-next":d.size===4&&(l=!1,E="",c="habitat",f=!1,v="");break;case"habitat-next":f&&(l=!1,c="protect",p=new Set,k="");break;case"finish":p.size>=2&&(c="ending");break;case"restart":l=!1,E="",d=new Set,f=!1,p=new Set,b="",v="",k="",c="welcome";break;case"back":l=!1,c==="meet"?c="birds":c==="food"?c="meet":c==="habitat"?c="food":c==="protect"?c="habitat":c="welcome";break;case"back-welcome":c="welcome";break}L()}});L();window.addEventListener("keydown",e=>{if(e.key==="Escape"&&l){const t=r.querySelector(".immersive");t&&t._closeImmersiveView&&t._closeImmersiveView()}});
