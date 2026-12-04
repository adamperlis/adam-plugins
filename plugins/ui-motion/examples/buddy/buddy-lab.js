(()=>{var yg=Object.defineProperty;var bg=(n,t,e)=>t in n?yg(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var Ht=(n,t,e)=>bg(n,typeof t!="symbol"?t+"":t,e);function Sg(n,t=0,e=0){return Math.min(100,Math.max(...[n,t,e].map(i=>{let[r,s="0"]=String(i).toLowerCase().split("e");return Math.max(0,(r.split(".")[1]?.length??0)-Number(s))})))}function qs(n,t,e,i){let r=e??-1/0,s=i??1/0,a=Math.max(r,Math.min(s,n));if(a===r||a===s||!Number.isFinite(t)||t<=0)return a;let o=e??0,l=o+Math.round((a-o)/t)*t;return Math.max(r,Math.min(s,Number(l.toPrecision(14))))}var hi=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),Jc=n=>(n%360+360)%360,uo=(n,t)=>n.map(e=>e.reduce((i,r,s)=>i+r*t[s],0)),Mg=n=>Math.abs(n)<=.04045?n/12.92:Math.sign(n)*((Math.abs(n)+.055)/1.055)**2.4,wg=n=>Math.abs(n)<=.0031308?12.92*n:Math.sign(n)*(1.055*Math.abs(n)**(1/2.4)-.055),Eg=[[.4123907993,.3575843394,.1804807884],[.2126390059,.7151686788,.0721923154],[.0193308187,.1191947798,.9505321522]],Tg=[[.4865709486,.2656676932,.1982172852],[.2289745641,.6917385218,.0792869141],[0,.0451133819,1.0439443689]],Ag=[[3.2409699419,-1.5373831776,-.4986107603],[-.9692436363,1.8759675015,.0415550574],[.0556300797,-.2039769589,1.0569715142]],Cg=[[2.4934969119,-.9313836179,-.4027107845],[-.8294889696,1.7626640603,.0236246858],[.0358458302,-.0761723893,.956884524]];function Vc(n,t=1,e="srgb"){let i=uo(e==="p3"?Tg:Eg,n.map(Mg)),[r,s,a]=uo([[.819022438,.3619062601,-.1288737815],[.0329836539,.9292868616,.0361446664],[.0481771894,.2642395318,.6335478285]],i).map(Math.cbrt),o=.2104542553*r+.793617785*s-.0040720468*a,l=1.9779984951*r-2.428592205*s+.4505937099*a,c=.0259040371*r+.7827717662*s-.808675766*a,d=Math.hypot(l,c);return{l:hi(o),c:d<1e-7?0:d,h:d<1e-7?0:Jc(Math.atan2(c,l)*180/Math.PI),a:hi(t)}}function id(n,t="srgb"){let e=n.c*Math.cos(n.h*Math.PI/180),i=n.c*Math.sin(n.h*Math.PI/180),r=[(n.l+.3963377774*e+.2158037573*i)**3,(n.l-.1055613458*e-.0638541728*i)**3,(n.l-.0894841775*e-1.291485548*i)**3],s=uo([[1.2268798734,-.5578149966,.2813910502],[-.0405757626,1.1122868294,-.0717110667],[-.0763729497,-.421493324,1.5869240244]],r);return uo(t==="p3"?Cg:Ag,s).map(wg)}function Nh(n,t="srgb"){return id(n,t).every(e=>e>=-1e-5&&e<=1.00001)}function nd(n,t="srgb"){if(Nh(n,t))return n;let e=0,i=n.c;for(let r=0;r<20;r++){let s=(e+i)/2;Nh({...n,c:s},t)?e=s:i=s}return{...n,c:e}}function Gr(n,t,e="srgb"){return n<=0||n>=1?0:nd({l:n,c:.5,h:t,a:1},e).c}function Hc(n){return/^oklch\(/i.test(n.trim())?"oklch":/^color\(display-p3\s/i.test(n.trim())?"p3":"hex"}var zs=(n,t=4)=>Number(n.toFixed(t));function Wr(n,t){let e=n.a<1?` / ${zs(n.a)}`:"";if(t==="oklch")return`oklch(${zs(n.l)} ${zs(n.c)} ${zs(n.h,2)}${e})`;let i=id(nd(n,t==="p3"?"p3":"srgb"),t==="p3"?"p3":"srgb");if(t==="p3")return`color(display-p3 ${i.map(s=>zs(hi(s),5)).join(" ")}${e})`;let r=i.map(s=>Math.round(hi(s)*255));return n.a<1&&r.push(Math.round(n.a*255)),"#"+r.map(s=>s.toString(16).padStart(2,"0")).join("")}var Rg=/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?(%|deg|grad|rad|turn)?$/i;function Fn(n,t=1,e=!1){let i=n.match(Rg);if(!i)return null;let r=parseFloat(n);if(!Number.isFinite(r))return null;let s=i[1]?.toLowerCase();return e?s==="rad"?r*180/Math.PI:s==="turn"?r*360:s==="grad"?r*.9:!s||s==="deg"?r:null:s==="%"?r*t/100:s?null:r}function co(n){let t=n.trim().toLowerCase();if(t==="transparent")return{l:0,c:0,h:0,a:0};if(/^#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/.test(t)){let u=t.slice(1);u.length<=4&&(u=[...u].map(x=>x+x).join(""));let f=u.match(/../g).map(x=>parseInt(x,16)/255);return Vc(f.slice(0,3),f[3]??1)}let e=t.match(/^(oklch|rgb|rgba|hsl|hsla|color)\(([^()]*)\)$/);if(!e)return null;let i=e[1],r=e[2].trim(),s=i==="color";if(s){if(!r.startsWith("display-p3 "))return null;r=r.slice(11).trim()}let a=r.includes(",");if(a&&(s||i==="oklch"||r.includes("/")))return null;let o=a?r.split(",").map(u=>u.trim()):r.split(/\s*\/\s*/);if(!a&&o.length>2)return null;let l=a?o.slice(0,3):o[0].split(/\s+/);if(l.length!==3||a&&o.length!==3&&o.length!==4||a&&i.startsWith("rgb")&&l.some(u=>u.endsWith("%"))&&!l.every(u=>u.endsWith("%")))return null;let c=a?o[3]:o[1],d=c===void 0?1:Fn(c);if(d===null)return null;if(i==="oklch"){let u=Fn(l[0]),f=Fn(l[1],.4),x=Fn(l[2],1,!0);return u===null||f===null||x===null?null:{l:hi(u),c:Math.max(0,f),h:Jc(x),a:hi(d)}}if(i.startsWith("hsl")){let u=Fn(l[0],1,!0),f=Fn(l[1]),x=Fn(l[2]);if(u===null||f===null||x===null||!l[1].endsWith("%")||!l[2].endsWith("%"))return null;let _=hi(f),m=hi(x),p=_*Math.min(m,1-m),M=w=>{let v=(w+Jc(u)/30)%12;return m-p*Math.max(-1,Math.min(v-3,9-v,1))};return Vc([M(0),M(8),M(4)],d)}let h=l.map(u=>Fn(u,s?1:255));return h.some(u=>u===null)?null:Vc(h.map(u=>s?u:hi(u/255)),d,s?"p3":"srgb")}var yn=6;function Pg(n,t,e,i){if(e<=0||i<=0)return;let r=Math.round(n/e*yn),s=Math.round(t/i*yn);if(r<1||r>=yn||s<1||s>=yn)return;let a={x:r/yn*e,y:s/yn*i};return Math.abs(n-a.x)<=8&&Math.abs(t-a.y)<=8?a:void 0}function mr(n=[0,-1,1,.01]){let[t,e,i,r]=n,s=r??(i-e)/200;if(![t,e,i,s,i-e].every(Number.isFinite)||i<=e||s<=0)throw new RangeError("DialPad axes need finite [default, min, max, step?] values, min < max, and a positive step.");let a={default:t,min:e,max:i,step:s};return a.default=gr(t,a),a}function gr(n,t){if(!Number.isFinite(n))return t.default;let e=Math.max(t.min,Math.min(t.max,n));if(e===t.min||e===t.max)return e;let i=t.min+Math.round((e-t.min)/t.step)*t.step;return Math.max(t.min,Math.min(t.max,Number(i.toPrecision(12))))}function On(n,t={}){let e={x:mr(t.x),y:mr(t.y)},i=typeof n=="object"&&n!==null?n:{};return{x:typeof i.x=="number"?gr(i.x,e.x):e.x.default,y:typeof i.y=="number"?gr(i.y,e.y):e.y.default}}function Ig(n,t,e={}){let i=mr(e.x),r=mr(e.y);return{x:gr(i.min+n*(i.max-i.min),i),y:gr(r.max-t*(r.max-r.min),r)}}function kg(n,t,e,i={}){let r=t==="ArrowLeft"||t==="ArrowRight"?"x":t==="ArrowUp"||t==="ArrowDown"?"y":void 0;if(!r)return;let s=mr(i[r]),a=t==="ArrowRight"||t==="ArrowUp"?1:-1;return{...n,[r]:gr(n[r]+a*s.step*(e?10:1),s)}}var Lg=Object.freeze({});function Dg(n,t){return qh(n,t,"")}function Ug(n,t){let e={};return typeof t=="object"&&t!==null&&$h(n,t,"",e),e}function qh(n,t,e){let i={};for(let[r,s]of Object.entries(n)){if(r==="_collapsed")continue;let a=e?`${e}.${r}`:r;Yh(s)?i[r]=t[a]??Zh(s):typeof s=="object"&&s!==null&&(i[r]=qh(s,t,a))}return i}function $h(n,t,e,i){for(let[r,s]of Object.entries(n)){if(r==="_collapsed"||!(r in t))continue;let a=t[r];if(a===void 0)continue;let o=e?`${e}.${r}`:r;if(!rd(s)){if(Yh(s)){i[o]=a;continue}typeof s=="object"&&s!==null&&typeof a=="object"&&a!==null&&!Array.isArray(a)&&$h(s,a,o,i)}}}function Yh(n){return Array.isArray(n)&&n.length<=4&&typeof n[0]=="number"||typeof n=="number"||typeof n=="boolean"||typeof n=="string"||Gs(n)||Ws(n)||rd(n)||sd(n)||ad(n)||od(n)||ld(n)||cd(n)}function Zh(n){return Array.isArray(n)?n[0]:sd(n)?n.default??Oh(n.options):ad(n)?n.default??"#000000":od(n)?n.default??Oh(n.options??[]):ld(n)?n.default??"":cd(n)?On(void 0,n):n}function pr(n){return typeof n=="object"&&n!==null&&!Array.isArray(n)}function Fh(n,t,e){return Object.is(n,t)||e?.type==="pad"&&pr(n)&&pr(t)&&n.x===t.x&&n.y===t.y}function Bn(n,t){return typeof n=="object"&&n!==null&&"type"in n&&n.type===t}function Gs(n){return Bn(n,"spring")}function Ws(n){return Bn(n,"easing")}function Ng(n){return n.replace(/([A-Z])/g," $1").replace(/^./,t=>t.toUpperCase()).trim()}function Fg(n,t){let e=t-n;return e<=1?.01:e<=10?.1:e<=100?1:10}function rd(n){return Bn(n,"action")}function sd(n){return Bn(n,"select")&&"options"in n&&Array.isArray(n.options)}function ad(n){return Bn(n,"color")}function od(n){return Bn(n,"image")}function ld(n){return Bn(n,"text")}function cd(n){return Bn(n,"pad")}function Oh(n){let t=n[0];return t===void 0?"":typeof t=="string"?t:t.value}var Og=class{constructor(){this.panelOpenListeners=new Set,this.panelOpenStates=new Map,this.panels=new Map,this.controlsByPanel=new WeakMap,this.panelsSnapshot=[],this.standardPanelsSnapshot=[],this.timelinePanelsSnapshot=[],this.listeners=new Map,this.globalListeners=new Set,this.snapshots=new Map,this.actionListeners=new Map,this.presets=new Map,this.activePreset=new Map,this.baseValues=new Map,this.defaultValues=new Map,this.registrationCounts=new Map,this.retainedPanels=new Set,this.persistConfigs=new Map}registerPanel(n,t,e,i,r={}){let{controls:s,controlsByPath:a,defaultValues:o}=this.parseConfig(e,i);!this.panelOpenStates.has(n)&&r.defaultCollapsed!==void 0&&this.panelOpenStates.set(n,!r.defaultCollapsed);let l=this.panels.get(n);l&&l.kind!==r.kind&&console.warn(`[dialkit] Panel id "${n}" cannot be shared by a timeline and a standard panel; the most recent registration controls where it renders.`),this.configurePanelRetention(n,r),this.registrationCounts.set(n,(this.registrationCounts.get(n)??0)+1);let c=this.loadPersistedPanel(n),d=this.panels.get(n)?.values??this.snapshots.get(n)??c?.values??{},h=this.reconcileValues(o,d,a),u=this.baseValues.get(n)??c?.baseValues??c?.values??{},f=this.reconcileValues(o,u,a),x={id:n,name:t,controls:s,values:h,shortcuts:i??{},kind:r.kind};this.panels.set(n,x),this.controlsByPanel.set(x,a),this.snapshots.set(n,{...h}),this.baseValues.set(n,f),this.defaultValues.set(n,{...o});let _=this.presets.get(n)??c?.presets;_&&this.presets.set(n,this.reconcilePresets(_,o,a)),!this.activePreset.has(n)&&c?.activePresetId!==void 0&&this.activePreset.set(n,c.activePresetId),this.persistPanel(n),this.notify(n),this.notifyGlobal()}updatePanel(n,t,e,i,r={}){let s=this.panels.get(n);if(!s){this.registerPanel(n,t,e,i,r);return}let{controls:a,controlsByPath:o,defaultValues:l}=this.parseConfig(e,i??s.shortcuts);this.configurePanelRetention(n,r);let c=this.reconcileValues(l,s.values,o),d={id:n,name:t,controls:a,values:c,shortcuts:i??s.shortcuts,kind:r.kind??s.kind};this.panels.set(n,d),this.controlsByPanel.set(d,o),this.snapshots.set(n,{...c});let h=this.baseValues.get(n)??{},u=this.reconcileValues(l,h,o);for(let[f,x]of Object.entries(c))f.endsWith(".__mode")&&(u[f]=x);this.baseValues.set(n,u),this.defaultValues.set(n,{...l}),this.presets.set(n,this.reconcilePresets(this.presets.get(n)??[],l,o)),this.persistPanel(n),this.notify(n),this.notifyGlobal()}unregisterPanel(n){let t=(this.registrationCounts.get(n)??1)-1;if(t>0){this.registrationCounts.set(n,t);return}this.registrationCounts.delete(n),this.panels.delete(n),this.listeners.get(n)?.size===0&&this.listeners.delete(n),this.actionListeners.get(n)?.size===0&&this.actionListeners.delete(n),this.retainedPanels.has(n)||(this.panelOpenStates.delete(n),this.snapshots.delete(n),this.baseValues.delete(n),this.defaultValues.delete(n),this.presets.delete(n),this.activePreset.delete(n),this.persistConfigs.delete(n)),this.notifyGlobal()}getPanelOpen(n){return this.panelOpenStates.get(n)}isPanelOpen(n){return this.panelOpenStates.get(n)??!0}togglePanelOpen(n){this.setPanelOpen(n,!this.isPanelOpen(n))}initPanelOpen(n,t){this.panelOpenStates.has(n)||(this.panelOpenStates.set(n,t),this.notify(n))}subscribePanelOpen(n){return this.panelOpenListeners.add(n),()=>{this.panelOpenListeners.delete(n)}}setPanelOpen(n,t){this.panels.has(n)&&(this.panelOpenStates.get(n)!==t&&(this.panelOpenStates.set(n,t),this.notify(n)),this.panelOpenListeners.forEach(e=>e(n,t)))}updateValue(n,t,e){this.updateValues(n,{[t]:e})}updateValues(n,t){let e=this.panels.get(n);if(!e)return;let i={},r=this.activePreset.get(n),s=r?this.presets.get(n)?.find(a=>a.id===r)?.values:this.baseValues.get(n);for(let[a,o]of Object.entries(t)){if(!Object.prototype.hasOwnProperty.call(e.values,a))continue;let l=this.controlsByPanel.get(e)?.get(a);if(l?.type==="action")continue;let c=l?.type==="pad"?On(o,l.pad):o;Fh(e.values[a],c,l)&&(!s||Fh(s[a],c,l))||(e.values[a]=c,i[a]=c)}Object.keys(i).length!==0&&(s&&Object.assign(s,i),this.snapshots.set(n,{...e.values}),this.persistPanel(n),this.notify(n))}resetValues(n){let t=this.panels.get(n),e=this.defaultValues.get(n);!t||!e||(t.values={...e},this.snapshots.set(n,{...t.values}),this.baseValues.set(n,{...e}),this.activePreset.set(n,null),this.persistPanel(n),this.notify(n))}updateSpringMode(n,t,e){this.updateTransitionMode(n,t,e)}getSpringMode(n,t){let e=this.getTransitionMode(n,t);return e==="easing"?"simple":e}updateTransitionMode(n,t,e){let i=this.panels.get(n);i&&i.values[`${t}.__mode`]!==e&&(i.values[`${t}.__mode`]=e,this.snapshots.set(n,{...i.values}),this.persistPanel(n),this.notify(n))}getTransitionMode(n,t){let e=this.panels.get(n);return e&&e.values[`${t}.__mode`]||"simple"}getValue(n,t){return this.panels.get(n)?.values[t]}getValues(n){return this.snapshots.get(n)??Lg}getPanels(n){return n==="panel"?this.standardPanelsSnapshot:n==="timeline"?this.timelinePanelsSnapshot:this.panelsSnapshot}getPanel(n){return this.panels.get(n)}subscribe(n,t){return this.listeners.has(n)||this.listeners.set(n,new Set),this.listeners.get(n).add(t),()=>{let e=this.listeners.get(n);e?.delete(t),e?.size===0&&!this.panels.has(n)&&this.listeners.delete(n)}}subscribeGlobal(n){return this.globalListeners.add(n),()=>this.globalListeners.delete(n)}subscribeActions(n,t){return this.actionListeners.has(n)||this.actionListeners.set(n,new Set),this.actionListeners.get(n).add(t),()=>{let e=this.actionListeners.get(n);e?.delete(t),e?.size===0&&!this.panels.has(n)&&this.actionListeners.delete(n)}}triggerAction(n,t){this.actionListeners.get(n)?.forEach(e=>e(t))}saveNewPreset(n){let t=this.getPresets(n).reduce((e,i)=>{let r=/^Version (\d+)$/.exec(i.name);return r?Math.max(e,Number(r[1])):e},1);return this.savePreset(n,`Version ${t+1}`)}savePreset(n,t){let e=this.panels.get(n);if(!e)throw new Error(`Panel ${n} not found`);let i=`preset-${Date.now()}-${Math.random().toString(36).slice(2,9)}`,r={id:i,name:t,values:{...e.values}},s=this.presets.get(n)??[];return this.presets.set(n,[...s,r]),this.activePreset.set(n,i),this.snapshots.set(n,{...e.values}),this.persistPanel(n),this.notify(n),i}loadPreset(n,t){let e=this.panels.get(n);if(!e)return;let r=(this.presets.get(n)??[]).find(s=>s.id===t);r&&(e.values={...r.values},this.snapshots.set(n,{...e.values}),this.activePreset.set(n,t),this.persistPanel(n),this.notify(n))}deletePreset(n,t){let e=this.presets.get(n)??[];this.presets.set(n,e.filter(r=>r.id!==t)),this.activePreset.get(n)===t&&this.activePreset.set(n,null);let i=this.panels.get(n);i&&this.snapshots.set(n,{...i.values}),this.persistPanel(n),this.notify(n)}getPresets(n){return this.presets.get(n)??[]}getActivePresetId(n){return this.activePreset.get(n)??null}clearActivePreset(n){let t=this.panels.get(n),e=this.baseValues.get(n);t&&e&&(t.values={...e},this.snapshots.set(n,{...t.values})),this.activePreset.set(n,null),this.persistPanel(n),this.notify(n)}resolveShortcutTarget(n,t){for(let e of this.panels.values())for(let[i,r]of Object.entries(e.shortcuts)){if(!r.key||r.key.toLowerCase()!==n.toLowerCase()||(r.modifier??void 0)!==t)continue;let a=this.controlsByPanel.get(e)?.get(i);if(a)return{panelId:e.id,path:i,control:a}}return null}resolveScrollOnlyTargets(){let n=[];for(let t of this.panels.values())for(let[e,i]of Object.entries(t.shortcuts)){if((i.interaction??"scroll")!=="scroll-only")continue;let r=this.controlsByPanel.get(t)?.get(e);r&&n.push({panelId:t.id,path:e,control:r,shortcut:i})}return n}configurePanelRetention(n,t){t.retainOnUnmount&&this.retainedPanels.add(n);let e=this.normalizePersistConfig(n,t.persist);e?(this.persistConfigs.set(n,e),this.retainedPanels.add(n)):t.persist===!1&&this.persistConfigs.delete(n)}reconcileValues(n,t,e){let i={};for(let[r,s]of Object.entries(n)){if(r.endsWith(".__mode")){let a=r.slice(0,-7),o=e.get(a),l=t[r];i[r]=o?.type==="transition"&&(l==="easing"||l==="simple"||l==="advanced")?l:s;continue}i[r]=this.normalizePreservedValue(t[r],s,e.get(r))}return i}reconcilePresets(n,t,e){return n.map(i=>({...i,values:this.reconcileValues(t,i.values,e)}))}normalizePersistConfig(n,t){if(!t)return null;let e=typeof t=="object"?t:{};return{key:e.key??`dialkit:${n}`,storage:e.storage??"localStorage",presets:e.presets??!0}}loadPersistedPanel(n){let t=this.persistConfigs.get(n);if(!t)return null;let e=this.getStorage(t.storage);if(!e)return null;try{let i=e.getItem(t.key);if(!i)return null;let r=JSON.parse(i);if(!pr(r)||r.version!==1)return null;let s=pr(r.values)?r.values:void 0,a=t.presets&&Array.isArray(r.presets)?r.presets.filter(o=>pr(o)&&typeof o.id=="string"&&typeof o.name=="string"&&pr(o.values)):[];return{version:1,values:s,baseValues:t.presets&&pr(r.baseValues)?r.baseValues:s,presets:a,activePresetId:a.some(o=>o.id===r.activePresetId)?r.activePresetId:null}}catch{return null}}persistPanel(n){let t=this.persistConfigs.get(n);if(!t)return;let e=this.getStorage(t.storage);if(!e)return;let i=this.snapshots.get(n)??this.panels.get(n)?.values;if(!i)return;let r={version:1,values:i};t.presets&&(r.baseValues=this.baseValues.get(n)??i,r.presets=this.presets.get(n)??[],r.activePresetId=this.activePreset.get(n)??null);try{e.setItem(t.key,JSON.stringify(r))}catch{}}getStorage(n){if(typeof globalThis>"u"||!("window"in globalThis))return null;try{return n==="sessionStorage"?globalThis.window?.sessionStorage??null:globalThis.window?.localStorage??null}catch{return null}}notify(n){this.listeners.get(n)?.forEach(t=>t())}notifyGlobal(){this.panelsSnapshot=Array.from(this.panels.values()),this.standardPanelsSnapshot=this.panelsSnapshot.filter(n=>n.kind!=="timeline"),this.timelinePanelsSnapshot=this.panelsSnapshot.filter(n=>n.kind==="timeline"),this.globalListeners.forEach(n=>n())}parseConfig(n,t){let e={},i={},r=new Map,s=(o,l)=>{let c=[];for(let[d,h]of Object.entries(o)){if(d==="_collapsed")continue;let u=l?`${l}.${d}`:d,f=Ng(d),x=t?.[u],_;if(Array.isArray(h)&&h.length<=4&&typeof h[0]=="number")_={type:"slider",path:u,label:f,min:h[1],max:h[2],step:h[3]??Fg(h[1],h[2]),shortcut:x};else if(typeof h=="number"){let{min:m,max:p,step:M}=this.inferRange(h);_={type:"slider",path:u,label:f,min:m,max:p,step:M,shortcut:x}}else if(typeof h=="boolean")_={type:"toggle",path:u,label:f,shortcut:x};else if(Gs(h)||Ws(h))_={type:"transition",path:u,label:f};else if(rd(h))_={type:"action",path:u,label:h.label||f};else if(sd(h))_={type:"select",path:u,label:f,options:h.options};else if(ad(h))_={type:"color",path:u,label:f};else if(od(h))_={type:"image",path:u,label:f,options:h.options};else if(ld(h))_={type:"text",path:u,label:f,placeholder:h.placeholder};else if(cd(h))_={type:"pad",path:u,label:f,pad:h};else if(typeof h=="string")co(h)&&h!=="transparent"?_={type:"color",path:u,label:f}:_={type:"text",path:u,label:f};else if(typeof h=="object"&&h!==null){let m=h,p="_collapsed"in m?!m._collapsed:!0;_={type:"folder",path:u,label:f,defaultOpen:p,children:s(m,u)}}if(_&&(c.push(_),r.set(u,_),_.type!=="folder")){if(e[u]=Zh(h),Ws(h))i[`${u}.__mode`]="easing";else if(Gs(h)){let m=h.stiffness!==void 0||h.damping!==void 0||h.mass!==void 0,p=h.visualDuration!==void 0||h.bounce!==void 0;i[`${u}.__mode`]=m&&!p?"advanced":"simple"}}}return c},a=s(n,"");return Object.assign(e,i),{controls:a,defaultValues:e,controlsByPath:r}}inferRange(n){return n>=0&&n<=1?{min:0,max:1,step:.01}:n>=0&&n<=10?{min:0,max:n*3||10,step:.1}:n>=0&&n<=100?{min:0,max:n*3||100,step:1}:n>=0?{min:0,max:n*3||1e3,step:10}:{min:n*3,max:-n*3,step:1}}normalizePreservedValue(n,t,e){if(n===void 0||!e)return t;switch(e.type){case"slider":{if(typeof n!="number"||!Number.isFinite(n)||typeof t!="number")return t;let i=e.min??Number.NEGATIVE_INFINITY,r=e.max??Number.POSITIVE_INFINITY,s=Math.min(r,Math.max(i,n));return typeof e.step!="number"||e.step<=0?s:qs(s,e.step,i,r)}case"toggle":return typeof n=="boolean"?n:t;case"pad":return On(n,e.pad);case"select":{if(typeof n!="string")return t;let i=e.options??[];return new Set(i.map(s=>typeof s=="string"?s:s.value)).has(n)?n:t}case"color":case"image":case"text":return typeof n=="string"?n:t;case"transition":return Gs(t)?Gs(n)?n:t:Ws(t)&&Ws(n)?n:t;case"action":return t;default:return t}}},jt=new Og,Bg=0;function Kh(n,t,e={}){let i=e.id??`vanilla-${n}-${++Bg}`,r=t,s=!1,a=new Set,o={retainOnUnmount:e.id!==void 0,persist:e.persist,defaultCollapsed:e.defaultCollapsed},l=()=>Dg(r,jt.getValues(i));jt.registerPanel(i,n,r,e.shortcuts,o);let c=e.onAction?jt.subscribeActions(i,e.onAction):void 0;return{id:i,get values(){return l()},getValues:l,setValue(d,h){s||jt.updateValue(i,d,h)},setValues(d){s||jt.updateValues(i,Ug(r,d))},resetValues(){s||jt.resetValues(i)},setOpen(d){s||jt.setPanelOpen(i,d)},getOpen(){return jt.getPanelOpen(i)},subscribe(d,h=!0){if(s)return()=>{};let u=jt.subscribe(i,()=>d(l())),f=()=>{u(),a.delete(f)};return a.add(f),h&&d(l()),f},updateConfig(d){s||(r=d,jt.updatePanel(i,n,r,e.shortcuts,o))},destroy(){s||(s=!0,a.forEach(d=>d()),c?.(),jt.unregisterPanel(i))}}}function zg(n,t){if(!Number.isFinite(n)||n<=0)return 0;Number.isFinite(t)||(t=0);let e=Math.min(Math.max(0,t),n);return n-e>0?n-e:n}function Vg(n,t,e=0){if(!Number.isFinite(n)||!Number.isFinite(t)||t<=0)return{time:0,wraps:0};if(n<t)return{time:n,wraps:0};let i=zg(t,e),r=t-i,s=n-r;return{time:r+s%i,wraps:Math.floor(s/i)}}var Hg=Object.freeze({time:0,playing:!1,duration:0,wraps:0}),Gg=class{constructor(){this.timelines=new Map,this.transports=new Map,this.listeners=new Map,this.globalListeners=new Set,this.registrationCounts=new Map,this.listCache=null,this.rafId=null,this.lastTick=0,this.tick=n=>{let t=Math.max(0,(n-this.lastTick)/1e3);this.lastTick=n;let e=!1;for(let[i,r]of this.transports){if(!r.playing)continue;let s=this.timelines.get(i),a=s?.duration??r.duration;if(!Number.isFinite(a)||a<=0){this.transports.set(i,{time:0,playing:!1,duration:0,wraps:0}),this.notify(i);continue}let o=r.time+t,l=!0,c=r.wraps;if(o>=a)if(s?.loop){let d=Vg(o,a,s.loopStart);o=d.time,c+=d.wraps}else o=a,l=!1;this.transports.set(i,{time:o,playing:l,duration:a,wraps:c}),l&&(e=!0),this.notify(i)}this.rafId=e?window.requestAnimationFrame(this.tick):null}}register(n,t){let e=this.timelines.get(n.id);e&&e.name!==n.name&&console.warn(`[dialkit] Timeline id "${n.id}" is already registered by "${e.name}"; "${n.name}" will share and overwrite that transport.`),this.registrationCounts.set(n.id,(this.registrationCounts.get(n.id)??0)+1),this.applyMeta(n,t.autoplay)}update(n){this.timelines.has(n.id)&&this.applyMeta(n,!1)}unregister(n){let t=(this.registrationCounts.get(n)??1)-1;if(t>0){this.registrationCounts.set(n,t);return}this.registrationCounts.delete(n),this.timelines.delete(n),this.transports.delete(n),this.listeners.get(n)?.size===0&&this.listeners.delete(n),this.listCache=null,this.notifyGlobal()}play(n){let t=this.transports.get(n);if(!t||t.duration<=0||t.playing)return;let e=t.time>=t.duration;this.transports.set(n,{...t,time:e?0:t.time,wraps:e?0:t.wraps,playing:!0}),this.notify(n),this.ensureLoop()}pause(n){let t=this.transports.get(n);!t||!t.playing||(this.transports.set(n,{...t,playing:!1}),this.notify(n))}replay(n){let t=this.transports.get(n);!t||t.duration<=0||(this.transports.set(n,{...t,time:0,wraps:0,playing:!0}),this.notify(n),this.ensureLoop())}seek(n,t){let e=this.transports.get(n);if(!e||!Number.isFinite(t))return;let i=Math.min(e.duration,Math.max(0,t));this.transports.set(n,{...e,time:i,wraps:0}),this.notify(n)}getTransport(n){return this.transports.get(n)??Hg}getTimeline(n){return this.timelines.get(n)}getTimelines(){return this.listCache||(this.listCache=Array.from(this.timelines.values())),this.listCache}subscribe(n,t){return this.listeners.has(n)||this.listeners.set(n,new Set),this.listeners.get(n).add(t),()=>{let e=this.listeners.get(n);e?.delete(t),e?.size===0&&!this.timelines.has(n)&&this.listeners.delete(n)}}subscribeGlobal(n){return this.globalListeners.add(n),()=>{this.globalListeners.delete(n)}}applyMeta(n,t){let e=Number.isFinite(n.duration)?Math.max(0,n.duration):0,i=Number.isFinite(n.loopStart)?Math.min(e,Math.max(0,n.loopStart)):0,r={...n,duration:e,loopStart:i};this.timelines.set(n.id,r);let s=this.transports.get(n.id);if(s)this.transports.set(n.id,{time:Math.min(s.time,e),playing:e>0&&s.playing,duration:e,wraps:s.wraps});else{let a=e>0&&t;this.transports.set(n.id,{time:0,playing:a,duration:e,wraps:0}),a&&this.ensureLoop()}this.listCache=null,this.notify(n.id),this.notifyGlobal()}ensureLoop(){this.rafId!==null||typeof window>"u"||(this.lastTick=performance.now(),this.rafId=window.requestAnimationFrame(this.tick))}notify(n){this.listeners.get(n)?.forEach(t=>t())}notifyGlobal(){this.globalListeners.forEach(n=>n())}},Gc=new Gg,Wg=class{constructor(){this.visible=!0,this.initialized=!1,this.controllers=new Map,this.listeners=new Set}getVisible(){for(let n of this.controllers.values())if(n.visible!==void 0)return n.visible;return this.visible}registerController(n,t){let e=this.getVisible();return this.initialized||(this.visible=t.defaultVisible,this.initialized=!0),this.controllers.set(n,t),e!==this.getVisible()&&this.notify(),()=>{let i=this.getVisible();this.controllers.delete(n),this.controllers.size===0&&(this.initialized=!1),i!==this.getVisible()&&this.notify()}}updateController(n,t){if(!this.controllers.has(n))return;let e=this.getVisible();this.controllers.set(n,t),e!==this.getVisible()&&this.notify()}requestVisible(n){if(this.getVisible()===n)return;let e=Array.from(this.controllers.values()).filter(i=>i.visible!==void 0);if(e.length>0){e.forEach(i=>i.onVisibilityChange?.(n));return}this.visible=n,this.controllers.forEach(i=>i.onVisibilityChange?.(n)),this.notify()}toggle(){this.requestVisible(!this.getVisible())}subscribe(n){return this.listeners.add(n),()=>this.listeners.delete(n)}notify(){this.listeners.forEach(n=>n())}},Wc=new Wg,Xg=8,Jh=42,qg=[".dialkit-panel-icon",".dialkit-panel-toolbar","button","input","select","textarea","a",'[role="button"]','[contenteditable="true"]'].join(",");function $g(n,t){if(!(n instanceof Element)||!t)return null;let e=n.closest(".dialkit-panel-inner");if(!e||!t.contains(e))return null;if(e.getAttribute("data-collapsed")==="true")return e;let i=n.closest(".dialkit-panel-header");return!i||!e.contains(i)||n.closest(qg)?null:i}function Yg(n,t,e){let i=e.getBoundingClientRect();return{pointerX:n,pointerY:t,elX:i.left,elY:i.top}}function Zg(n,t,e){return{x:n.elX+t-n.pointerX,y:n.elY+e-n.pointerY}}function Kg(n,t,e){let i=t-n.pointerX,r=e-n.pointerY;return Math.hypot(i,r)>=Xg}function jh(n,t,e=typeof window<"u"?window.innerWidth:void 0){return t&&e?t.x+Jh/2<e/2?"left":"right":n.endsWith("left")?"left":"right"}function Qh(n,t,e=typeof window<"u"?window.innerHeight:void 0){return t&&e?t.y+Jh/2<e/2?"top":"bottom":n.startsWith("bottom")?"bottom":"top"}function Jg(n,t,e=typeof window<"u"?window.innerWidth:void 0,i=typeof window<"u"?window.innerHeight:void 0){return`${Qh(n,t,i)}-${jh(n,t,e)}`}function jg(n){let t=e=>{e.preventDefault(),e.stopImmediatePropagation(),e.stopPropagation()};n.addEventListener("click",t,{capture:!0,once:!0}),window.setTimeout(()=>{n.removeEventListener("click",t,!0)},0)}function Qg(n,t){try{n.setPointerCapture(t)}catch(e){if(!(e instanceof DOMException)||!["NotFoundError","InvalidStateError"].includes(e.name))throw e}}function t0(n,t){try{n.hasPointerCapture(t)&&n.releasePointerCapture(t)}catch(e){if(!(e instanceof DOMException)||!["NotFoundError","InvalidStateError"].includes(e.name))throw e}}function e0(n,t,e){let i=JSON.stringify(Object.fromEntries(Object.entries(e).filter(([r])=>!r.endsWith(".__mode"))),null,2);return n==="useDialTimeline"||n==="createDialTimeline"?`Update the ${n} configuration for "${t}" with these values:

\`\`\`json
${i}
\`\`\`

Apply these values as the new defaults in the ${n} call. Keep the existing \`clip.current\` bindings while this timeline is being authored; do not convert the animation or remove DialKit yet.

Add this comment immediately above the ${n} call as a production handoff note:

\`\`\`tsx
// TODO(production): DialKit's clip.current values are the scrubbable authoring preview.
// Replace them with equivalent real Motion animations using the tuned timeline
// timings and transitions, then remove ${n} and <DialTimeline />.
\`\`\``:`Update the ${n} configuration for "${t}" with these values:

\`\`\`json
${i}
\`\`\`

Apply these values as the new defaults in the ${n} call.`}var dd="M6 9.5L12 15.5L18 9.5",i0="M6 6L18 18M18 6L6 18",tf="M5 12.75L10 19L19 5";var n0={board:"M8 6C8 4.34315 9.34315 3 11 3H13C14.6569 3 16 4.34315 16 6V7H8V6Z",sparkle:"M19.2405 16.1852L18.5436 14.3733C18.4571 14.1484 18.241 14 18 14C17.759 14 17.5429 14.1484 17.4564 14.3733L16.7595 16.1852C16.658 16.4493 16.4493 16.658 16.1852 16.7595L14.3733 17.4564C14.1484 17.5429 14 17.759 14 18C14 18.241 14.1484 18.4571 14.3733 18.5436L16.1852 19.2405C16.4493 19.342 16.658 19.5507 16.7595 19.8148L17.4564 21.6267C17.5429 21.8516 17.759 22 18 22C18.241 22 18.4571 21.8516 18.5436 21.6267L19.2405 19.8148C19.342 19.5507 19.5507 19.342 19.8148 19.2405L21.6267 18.5436C21.8516 18.4571 22 18.241 22 18C22 17.759 21.8516 17.5429 21.6267 17.4564L19.8148 16.7595C19.5507 16.658 19.342 16.4493 19.2405 16.1852Z",body:"M16 5H17C18.6569 5 20 6.34315 20 8V11M8 5H7C5.34315 5 4 6.34315 4 8V18C4 19.6569 5.34315 21 7 21H12"},oo={board:n0.board,body:"M16 5H17C18.6569 5 20 6.34315 20 8V18C20 19.6569 18.6569 21 17 21H7C5.34315 21 4 19.6569 4 18V8C4 6.34315 5.34315 5 7 5H8"},r0=["M5 12H19M12 5V19"],s0=["M5 6.5L5.80734 18.2064C5.91582 19.7794 7.22348 21 8.80023 21H15.1998C16.7765 21 18.0842 19.7794 18.1927 18.2064L19 6.5","M10 11V16","M14 11V16","M3.5 6H20.5","M8.07092 5.74621C8.42348 3.89745 10.0485 2.5 12 2.5C13.9515 2.5 15.5765 3.89745 15.9291 5.74621"],Bh={path:"M6.84766 11.75C6.78583 11.9899 6.75 12.2408 6.75 12.5C6.75 12.7592 6.78583 13.0101 6.84766 13.25H2C1.58579 13.25 1.25 12.9142 1.25 12.5C1.25 12.0858 1.58579 11.75 2 11.75H6.84766ZM14 11.75C14.4142 11.75 14.75 12.0858 14.75 12.5C14.75 12.9142 14.4142 13.25 14 13.25H12.6523C12.7142 13.0101 12.75 12.7592 12.75 12.5C12.75 12.2408 12.7142 11.9899 12.6523 11.75H14ZM3.09766 7.25C3.03583 7.48994 3 7.74075 3 8C3 8.25925 3.03583 8.51006 3.09766 8.75H2C1.58579 8.75 1.25 8.41421 1.25 8C1.25 7.58579 1.58579 7.25 2 7.25H3.09766ZM14 7.25C14.4142 7.25 14.75 7.58579 14.75 8C14.75 8.41421 14.4142 8.75 14 8.75H8.90234C8.96417 8.51006 9 8.25925 9 8C9 7.74075 8.96417 7.48994 8.90234 7.25H14ZM7.59766 2.75C7.53583 2.98994 7.5 3.24075 7.5 3.5C7.5 3.75925 7.53583 4.01006 7.59766 4.25H2C1.58579 4.25 1.25 3.91421 1.25 3.5C1.25 3.08579 1.58579 2.75 2 2.75H7.59766ZM14 2.75C14.4142 2.75 14.75 3.08579 14.75 3.5C14.75 3.91421 14.4142 4.25 14 4.25H13.4023C13.4642 4.01006 13.5 3.75925 13.5 3.5C13.5 3.24075 13.4642 2.98994 13.4023 2.75H14Z",circles:[{cx:"6",cy:"8",r:"0.998596"},{cx:"10.4999",cy:"3.5",r:"0.998657"},{cx:"9.75015",cy:"12.5",r:"0.997986"}]};function po(n,t,e={}){let{dropdownHeight:i=0,gap:r=4,allowAbove:s=!0}=e,a=n.getBoundingClientRect(),o=t.getBoundingClientRect(),l=window.visualViewport,c=l?.offsetTop??0,d=l?.offsetLeft??0,h=l?.height??window.innerHeight,u=l?.width??window.innerWidth,f=8,x=Math.max(0,c+h-a.bottom-r-f),_=Math.max(0,a.top-c-r-f),m=s&&x<i&&_>x,p=Math.min(e.maxHeight??320,m?_:x),M=Math.min(i,p),w=Math.min(e.width??a.width,Math.max(0,u-f*2)),v=Math.max(d+f,Math.min(a.left,d+u-w-f)),b=Math.max(c+f,m?a.top-M-r:a.bottom+r);if(e.preferSide){let E=n.closest(".dialkit-panel-inner")?.getBoundingClientRect()??a,A=E.left-w-r,g=E.right+r;A>=d+f?v=A:g+w<=d+u-f&&(v=g),p=Math.min(e.maxHeight??480,h-f*2),b=Math.max(c+f,Math.min(a.top-32,c+h-Math.min(i,p)-f))}return{top:e.fixed?b:b-o.top+t.scrollTop-t.clientTop,left:e.fixed?v:v-o.left+t.scrollLeft-t.clientLeft,width:w,above:m,maxHeight:p}}function mo(n,t,e){let i=0,r=!1,s="",a=()=>{if(r)return;let o=e?.();o?.isConnected&&o.style.position==="fixed"&&typeof o.showPopover=="function"&&!o.matches(":popover-open")&&(o.setAttribute("popover","manual"),o.showPopover());let l=n.getBoundingClientRect(),c=$s(n)?.getBoundingClientRect(),d=window.visualViewport,h=[l.x,l.y,l.width,l.height,c?.x,c?.y,e?.()?.scrollHeight,window.innerWidth,window.innerHeight,d?.height,d?.offsetTop,d?.offsetLeft].join(",");h!==s&&(s=h,t()),r||(i=requestAnimationFrame(a))};return a(),window.addEventListener("scroll",t,!0),()=>{r=!0,cancelAnimationFrame(i),window.removeEventListener("scroll",t,!0)}}function $s(n){return n?.closest(".dialkit-root")??null}function a0(n,t,e,i,r,s=!1){if(n==="Home")return e;if(n==="End")return i;let a=["ArrowRight","ArrowUp","PageUp"].includes(n)?1:["ArrowLeft","ArrowDown","PageDown"].includes(n)?-1:0;if(!a)return;if(!(r>0)||i<=e)return e;let o=n.startsWith("Page")||s?10:1,l=(t-e)/r,c=a>0?Math.floor(l+1e-9)+o:Math.ceil(l-1e-9)-o,d=e+c*r;return Math.max(e,Math.min(i,Number(d.toPrecision(14))))}function o0(n,t,e,i,r,s,a){if(n.target!==n.currentTarget||n.altKey||n.metaKey||n.ctrlKey)return;let o=a0(n.key,t,e,i,r,n.shiftKey);o===void 0&&n.key!=="Enter"||(n.preventDefault(),n.stopPropagation(),o===void 0?a():s(o))}function l0(n,t){n.target!==n.currentTarget||!["Enter"," "].includes(n.key)||(n.preventDefault(),n.stopPropagation(),t())}function ef(n,t,e,i=!1){if(!e)return;if(n==="Home")return 0;if(n==="End")return e-1;let r=["ArrowRight","ArrowDown"].includes(n)?1:["ArrowLeft","ArrowUp"].includes(n)?-1:0;if(r)return i?(t+r+e)%e:Math.max(0,Math.min(e-1,t+r))}function nf(n){if(n.altKey||n.metaKey||n.ctrlKey)return;let t=n.currentTarget,e=Array.from(t.querySelectorAll(".dialkit-segmented-button:not(:disabled)")),i=ef(n.key,e.indexOf(n.target),e.length,!0);i!==void 0&&(n.preventDefault(),n.stopPropagation(),e[i].focus({preventScroll:!0}),e[i].click())}var c0=0;function d0(n){if(n.hasAttribute("aria-label")||n.hasAttribute("aria-labelledby"))return;let t=n.closest(".dialkit-labeled-control")?.querySelector(".dialkit-labeled-control-label");if(!t){n.setAttribute("aria-label","Options");return}t.id||(t.id=`dialkit-segment-label-${++c0}`),n.setAttribute("aria-labelledby",t.id)}function u0(n,t){!["ArrowDown","ArrowUp"].includes(n.key)||n.altKey||n.metaKey||n.ctrlKey||(n.preventDefault(),n.stopPropagation(),t())}function jc(n,t=!1){let i=Array.from(n.ownerDocument.querySelectorAll('a[href], button, input, select, textarea, [tabindex], [contenteditable="true"]')).filter(s=>s===n||s.tabIndex>=0&&!s.matches(":disabled")&&s.getClientRects().length>0&&getComputedStyle(s).visibility!=="hidden"&&!s.closest('[inert], [aria-hidden="true"], .dialkit-select-dropdown, .dialkit-preset-dropdown, .dialkit-shortcuts-dropdown, .dialkit-color-popover')),r=i.indexOf(n);return r<0?void 0:i[r+(t?-1:1)]}function Xe(n,t,e){let i=document.createElement(n);return i.className=t,e&&(i.textContent=e),i instanceof HTMLButtonElement&&(i.type="button"),i}function h0(n,t,e="popover"){let i=e==="inline",r=t,s=co(r.value)??{l:0,c:0,h:0,a:1},a=Hc(r.value),o,l,c,d=0,h=()=>{},u=Xe("div","dialkit-color-control"),f=Xe("span","dialkit-color-label"),x=Xe("div","dialkit-color-inputs"),_=Xe("input","dialkit-color-value");_.type="text",_.spellcheck=!1,_.autocomplete="off";let m=Xe("button","dialkit-color-swatch");m.setAttribute("aria-haspopup","dialog"),m.setAttribute("aria-expanded","false"),x.append(_,m),u.append(f,x),n.append(u),i&&(u.style.display="none");let p=()=>{f.textContent=r.label,_.setAttribute("aria-label",`${r.label} color value`),document.activeElement!==_&&(_.value=r.value),_.title=r.value,m.style.setProperty("--dial-color",r.value),m.setAttribute("aria-label",`Pick ${r.label.toLowerCase()} color`),h()},M=(g,y=a)=>{a=y,s=a==="oklch"?g:nd(g,a==="p3"?"p3":"srgb");let T=Wr(s,a);o=T,r={...r,value:T},p(),r.onChange(T)},w=g=>{let y=co(g.value);if(!y)return g.setAttribute("aria-invalid","true"),g.title="Enter a hex, RGB, HSL, OKLCH, or Display P3 color",!1;g.removeAttribute("aria-invalid"),s=y,a=Hc(g.value);let T=g.value.trim();return o=T,r={...r,value:T},p(),r.onChange(T),!0};_.addEventListener("change",()=>w(_)),_.addEventListener("blur",()=>{_.getAttribute("aria-invalid")&&(_.value=r.value,_.removeAttribute("aria-invalid"))}),_.addEventListener("keydown",g=>{g.key==="Enter"&&w(_)&&_.blur(),g.key==="Escape"&&(_.value=r.value,_.removeAttribute("aria-invalid"),_.blur()),g.stopPropagation()});let v=(g=!1)=>{c?.(),c=void 0,cancelAnimationFrame(d),l?.remove(),l=void 0,h=()=>{},delete u.dataset.open,m.setAttribute("aria-expanded","false"),document.removeEventListener("pointerdown",b),document.removeEventListener("focusin",E),g&&m.focus({preventScroll:!0})},b=g=>{!l?.contains(g.target)&&!u.contains(g.target)&&v()},E=g=>{!l?.contains(g.target)&&!u.contains(g.target)&&v()},A=()=>{if(l){i||v();return}let g=i?n:$s(n)??n;l=Xe("div","dialkit-color-popover"),l.dataset.presentation=e,l.style.position=i?"static":"fixed",l.setAttribute("role",i?"group":"dialog"),l.setAttribute("aria-label",`${r.label} color picker`);let y=Xe("div","dialkit-color-plane");y.setAttribute("role","group"),y.setAttribute("aria-label","Color field; use arrow keys to adjust saturation and lightness"),y.tabIndex=0;let T=Xe("canvas","dialkit-color-canvas");T.width=252,T.height=160,T.setAttribute("aria-hidden","true");let R=Xe("span","dialkit-color-marker");R.setAttribute("aria-hidden","true"),y.append(T,R);let I=Xe("div","dialkit-color-tracks");function L(rt,At,te,$t){let zt=Xe("label","dialkit-color-track-row"),Kt=Xe("span","",rt),Ft=Xe("input",`dialkit-color-track ${$t}`);return Ft.type="range",Ft.min="0",Ft.max=String(At),Ft.step=String(te),Ft.setAttribute("aria-label",rt),zt.append(Kt,Ft),I.append(zt),Ft}let P=L("Hue",360,.1,"dialkit-color-hue"),D=L("Opacity",100,1,"dialkit-color-opacity");P.addEventListener("input",()=>{let rt=Number(P.value);M({...s,h:rt,c:lt*Gr(s.l,rt,gt())})}),D.addEventListener("input",()=>M({...s,a:Number(D.value)/100}));let V=Xe("div","dialkit-labeled-control dialkit-color-format-row"),B=Xe("div","dialkit-segmented dialkit-color-formats");V.append(B),B.setAttribute("role","radiogroup"),B.addEventListener("keydown",nf),B.setAttribute("aria-label","Color format");let K=Xe("div","dialkit-segmented-pill");K.setAttribute("aria-hidden","true"),B.append(K);let G=["hex","oklch","p3"].map(rt=>{let At=Xe("button","dialkit-segmented-button dialkit-color-format",rt==="p3"?"Display P3":rt==="hex"?"Hex":"OKLCH");return At.type="button",At.setAttribute("role","radio"),At.addEventListener("click",()=>M(s,rt)),B.append(At),At}),Z=Xe("input","dialkit-color-css-input");Z.type="text",Z.spellcheck=!1,Z.setAttribute("aria-label","CSS color"),Z.addEventListener("change",()=>w(Z)),Z.addEventListener("keydown",rt=>{rt.key==="Enter"&&(rt.preventDefault(),w(Z))});let nt=-1,Mt="",wt="",lt=0,gt=()=>a==="hex"?"srgb":"p3",Rt=T.getContext("2d",{colorSpace:"display-p3"}),H=Rt?.getContextAttributes?.().colorSpace==="display-p3"?"p3":"srgb",et=()=>{if(!Rt)return;let rt=gt();if(nt===s.h&&Mt===rt)return;nt=s.h,Mt=rt;let At=Rt.createImageData(T.width,T.height);for(let te=0;te<T.height;te++){let $t=1-te/(T.height-1),zt=Gr($t,s.h,rt);for(let Kt=0;Kt<T.width;Kt++){let Ft={l:$t,c:Kt/(T.width-1)*zt,h:s.h,a:1},fe=id(Ft,H),Ee=(te*T.width+Kt)*4;fe.forEach((be,ae)=>{At.data[Ee+ae]=Math.round(hi(be)*255)}),At.data[Ee+3]=255}}Rt.putImageData(At,0,0)};h=()=>{l?.setAttribute("aria-label",`${r.label} color picker`);let rt=Gr(s.l,s.h,gt());rt>0&&(lt=hi(s.c/rt)),R.style.left=`${lt*100}%`,R.style.top=`${(1-s.l)*100}%`,R.style.background=Wr({...s,a:1},"oklch"),P.value=String(s.h),D.value=String(s.a*100),P.setAttribute("aria-valuetext",`${Math.round(s.h)} degrees`),D.setAttribute("aria-valuetext",`${Math.round(s.a*100)} percent`);let At=`${s.l.toFixed(5)}:${lt.toFixed(5)}:${gt()}`;if(At!==wt){wt=At;let te=Array.from({length:73},($t,zt)=>{let Kt=zt*5;return Wr({l:s.l,c:lt*Gr(s.l,Kt,gt()),h:Kt,a:1},"oklch")});P.style.setProperty("--dial-color-track-bg",`linear-gradient(to right in oklab, ${te.join(", ")})`)}P.style.setProperty("--dial-color-thumb",Wr({...s,a:1},"oklch")),D.style.setProperty("--dial-color-thumb",Wr(s,"oklch")),D.style.setProperty("--dial-color-opaque",Wr({...s,a:1},"oklch")),G.forEach((te,$t)=>{let zt=["hex","oklch","p3"][$t]===a;te.setAttribute("aria-checked",String(zt)),te.tabIndex=zt?0:-1,te.dataset.active=String(zt),zt&&(K.style.transform=`translateX(${$t*100}%)`)}),document.activeElement!==Z&&(Z.value=r.value,Z.removeAttribute("aria-invalid")),Z.title=r.value,cancelAnimationFrame(d),d=requestAnimationFrame(et)};let ft=rt=>{let At=y.getBoundingClientRect(),te=1-hi((rt.clientY-At.top)/At.height);lt=hi((rt.clientX-At.left)/At.width),M({...s,l:te,c:lt*Gr(te,s.h,gt())})};y.addEventListener("pointerdown",rt=>{rt.button===0&&(rt.preventDefault(),y.focus({preventScroll:!0}),y.setPointerCapture(rt.pointerId),ft(rt))}),y.addEventListener("keydown",rt=>{if(!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(rt.key))return;rt.preventDefault();let At=rt.shiftKey?.1:.01,te=hi(s.l+(rt.key==="ArrowUp"?At:rt.key==="ArrowDown"?-At:0));lt=hi(lt+(rt.key==="ArrowRight"?At:rt.key==="ArrowLeft"?-At:0)),M({...s,l:te,c:lt*Gr(te,s.h,gt())})}),y.addEventListener("pointermove",rt=>{y.hasPointerCapture(rt.pointerId)&&ft(rt)}),y.addEventListener("pointerup",rt=>{y.hasPointerCapture(rt.pointerId)&&y.releasePointerCapture(rt.pointerId)}),l.addEventListener("keydown",rt=>{if(!i){if(rt.key==="Escape"&&(rt.preventDefault(),v(!0)),rt.key==="Tab"){let At=G.find(te=>te.tabIndex===0);(rt.shiftKey&&document.activeElement===At||!rt.shiftKey&&document.activeElement===Z)&&(m.focus({preventScroll:!0}),v())}rt.stopPropagation()}}),l.append(V,y,I,Z),g.append(l);let qt=()=>{if(!l)return;if(!n.isConnected||u.getClientRects().length===0){v();return}let rt=po(u,g,{dropdownHeight:l.scrollHeight+2,width:280,maxHeight:480,preferSide:!0,fixed:!0,gap:8});Object.assign(l.style,{left:`${rt.left}px`,top:`${rt.top}px`,width:`${rt.width}px`,maxHeight:`${rt.maxHeight}px`,transformOrigin:rt.above?"bottom":"top"})};h(),!i&&(c=mo(u,qt,()=>l),u.dataset.open="true",m.setAttribute("aria-expanded","true"),document.addEventListener("pointerdown",b),document.addEventListener("focusin",E),G.find(rt=>rt.getAttribute("aria-checked")==="true")?.focus({preventScroll:!0}))};return m.addEventListener("click",A),p(),i&&A(),{update(g){let y=co(g.value);y&&g.value!==o&&g.value!==r.value&&(s={...y,h:y.c<1e-7?s.h:y.h},a=Hc(g.value)),r=g,p()},destroy(){v(),u.remove()}}}var f0=0,zh=10*1024*1024;function Ze(n,t,e){let i=document.createElement(n);return i.className=t,e&&(i.textContent=e),n==="button"&&(i.type="button"),i}function rf(n){let t=document.createElementNS("http://www.w3.org/2000/svg","svg");t.setAttribute("viewBox","0 0 24 24"),t.setAttribute("fill","none"),t.setAttribute("stroke","currentColor"),t.setAttribute("stroke-width","1.5"),t.setAttribute("stroke-linecap","round"),t.setAttribute("stroke-linejoin","round"),t.setAttribute("aria-hidden","true");let e=document.createElementNS(t.namespaceURI,"path");return e.setAttribute("d",n==="upload"?"M12 16V3m-4 4 4-4 4 4M4 15v5a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-5":"M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm-2 13 5-5 4 4 3-3 6 6M15 7h.01"),t.append(e),t}function Vh(n){if(!n)return"No image";if(n.startsWith("data:")||n.startsWith("blob:"))return"Uploaded image";let t=n.split(/[?#]/)[0].split("/").filter(Boolean).pop();try{return t?decodeURIComponent(t):"Image"}catch{return t||"Image"}}function p0(n=[],t=[],e=""){let i=new Map;for(let r of[...n,...t]){let s=typeof r=="string"?{value:r,label:Vh(r)}:r;s.value&&!i.has(s.value)&&i.set(s.value,s)}return e&&!i.has(e)&&i.set(e,{value:e,label:Vh(e)}),[...i.values()]}function Hh(n){let t=Ze("span",`dialkit-image-frame ${n}`),e=Ze("span","dialkit-image-fallback");e.append(rf("image"));let i=Ze("img","dialkit-image-img");i.alt="",i.draggable=!1,i.decoding="async",i.hidden=!0,t.append(e,i);let r;return i.addEventListener("load",()=>{i.hidden=!1,e.hidden=!0,t.removeAttribute("title")}),i.addEventListener("error",()=>{i.hidden=!0,e.hidden=!1,t.title="Image unavailable"}),{frame:t,update(s){s!==r&&(r=s,i.hidden=!0,e.hidden=!1,t.removeAttribute("title"),s?i.src=s:i.removeAttribute("src"))}}}function m0(n,t,e="popover"){let i=e==="inline",r=t,s=[],a,o,l=()=>{},c=()=>{},d,h=0,u=`dialkit-image-picker-${++f0}`,f=Ze("button","dialkit-image-control"),x=Ze("span","dialkit-image-label"),_=Ze("span","dialkit-image-value"),m=Hh("dialkit-image-thumbnail");f.setAttribute("aria-haspopup","dialog"),f.setAttribute("aria-expanded","false"),f.append(x,_,m.frame);let p=Ze("input","dialkit-image-file");p.type="file",p.accept="image/*",p.hidden=!0,n.append(f,p),i&&(f.style.display="none");let M=()=>p0(r.options,s,r.value),w=()=>{x.textContent=r.label,_.textContent=M().find(y=>y.value===r.value)?.label??"No image",f.setAttribute("aria-label",`Choose ${r.label.toLowerCase()} image: ${_.textContent}`),m.update(r.value),l()},v=y=>{r={...r,value:y},w(),r.onChange(y)},b=(y=!1)=>{h++,d?.abort(),d=void 0,p.onchange=null,o?.(),o=void 0,a?.remove(),a=void 0,l=()=>{},c=()=>{},delete f.dataset.open,f.setAttribute("aria-expanded","false"),f.removeAttribute("aria-controls"),document.removeEventListener("pointerdown",E),document.removeEventListener("focusin",A),y&&f.focus({preventScroll:!0})},E=y=>{!a?.contains(y.target)&&!n.contains(y.target)&&b()},A=y=>{!a?.contains(y.target)&&!n.contains(y.target)&&b()},g=()=>{if(a){i||b();return}let y=i?n:$s(n)??n;a=Ze("div","dialkit-image-popover"),a.dataset.presentation=e,a.style.position=i?"static":"fixed",a.id=u,a.setAttribute("role",i?"group":"dialog");let T=Ze("div","dialkit-image-heading"),R=Ze("span","dialkit-image-title"),I=Ze("button","dialkit-image-clear","Remove");I.addEventListener("click",()=>{v(""),i||b(!0)}),T.append(R,I);let L=Ze("div","dialkit-image-grid");L.setAttribute("role","group"),L.setAttribute("aria-label","Available images");let P=Ze("div","dialkit-image-empty","Choose an image to get started."),D=Ze("button","dialkit-button dialkit-image-upload"),V=Ze("span","","Upload image");D.append(rf("upload"),V);let B=Ze("div","dialkit-image-status");B.setAttribute("role","status"),B.hidden=!0,D.addEventListener("click",()=>{Z||p.click()});let K=[],G=[],Z=!1,nt=lt=>{Z=lt,D.setAttribute("aria-disabled",String(lt)),V.textContent=lt?"Loading image\u2026":"Upload image",L.setAttribute("aria-busy",String(lt))};c=()=>{h++,d?.abort(),d=void 0,nt(!1),B.hidden=!0};let Mt=lt=>{if(Z)return;if(B.hidden=!0,!lt.type.startsWith("image/")||lt.size>zh){B.textContent=lt.size>zh?"Choose an image smaller than 10 MB.":"Choose an image file, such as PNG, JPG, WebP, GIF, or SVG.",B.hidden=!1;return}let gt=++h;nt(!0);let Rt=()=>{gt===h&&(nt(!1),B.textContent="This image could not be opened. Try another file.",B.hidden=!1)};d=new FileReader,d.addEventListener("error",Rt),d.addEventListener("load",()=>{if(gt!==h)return;let H=d?.result;if(d=void 0,typeof H!="string"){Rt();return}let et=new Image;et.onerror=Rt,et.onload=()=>{gt===h&&(nt(!1),s.some(ft=>ft.value===H)||s.push({value:H,label:lt.name}),v(H),K.find(ft=>ft.getAttribute("aria-pressed")==="true")?.focus({preventScroll:!0}))},et.src=H}),d.readAsDataURL(lt)};p.onchange=()=>{let lt=p.files?.[0];p.value="",lt&&Mt(lt)},a.addEventListener("dragover",lt=>{lt.dataTransfer?.types.includes("Files")&&(lt.preventDefault(),lt.dataTransfer.dropEffect="copy",a.dataset.dragging="true")}),a.addEventListener("dragleave",lt=>{a?.contains(lt.relatedTarget)||delete a.dataset.dragging}),a.addEventListener("drop",lt=>{lt.preventDefault(),delete a.dataset.dragging;let gt=lt.dataTransfer?.files[0];gt&&Mt(gt)}),L.addEventListener("keydown",lt=>{if(lt.metaKey||lt.ctrlKey||lt.altKey)return;let gt=K.indexOf(document.activeElement);if(gt<0)return;let Rt=getComputedStyle(L).gridTemplateColumns.split(" ").length,H=lt.key==="ArrowRight"?gt+1:lt.key==="ArrowLeft"?gt-1:lt.key==="ArrowDown"?gt+Rt:lt.key==="ArrowUp"?gt-Rt:lt.key==="Home"?0:lt.key==="End"?K.length-1:void 0;if(H===void 0)return;lt.preventDefault();let et=K[Math.max(0,Math.min(K.length-1,H))];K.forEach(ft=>{ft.tabIndex=ft===et?0:-1}),et.focus({preventScroll:!0}),et.scrollIntoView({block:"nearest"})}),a.addEventListener("keydown",lt=>{if(!i&&(lt.stopPropagation(),lt.key==="Escape"&&(lt.preventDefault(),b(!0)),lt.key==="Tab")){let gt=I.hidden?K.find(Rt=>Rt.tabIndex===0)??D:I;if(lt.shiftKey&&document.activeElement===gt||!lt.shiftKey&&document.activeElement===D){let Rt=jc(f,lt.shiftKey);b(!0),Rt&&(lt.preventDefault(),Rt.focus())}}}),l=()=>{a?.setAttribute("aria-label",`${r.label} image picker`),R.textContent=r.label,I.hidden=!r.value,I.setAttribute("aria-label",`Remove ${r.label.toLowerCase()} image`);let lt=M();if(P.hidden=lt.length>0,L.hidden=lt.length===0,lt.length!==G.length||lt.some((Rt,H)=>Rt.value!==G[H].value||Rt.label!==G[H].label)){let Rt=K.indexOf(document.activeElement);G=lt,K=lt.map(H=>{let et=Ze("button","dialkit-image-option");et.setAttribute("aria-label",H.label),et.title=H.label;let ft=Hh("dialkit-image-option-preview");return ft.update(H.value),et.append(ft.frame),et.addEventListener("click",()=>{c(),v(H.value)}),et}),L.replaceChildren(...K),Rt>=0&&K[Math.min(Rt,K.length-1)]?.focus({preventScroll:!0})}let gt=lt.findIndex(Rt=>Rt.value===r.value);K.forEach((Rt,H)=>{Rt.setAttribute("aria-pressed",String(H===gt)),Rt.tabIndex=H===Math.max(0,gt)?0:-1})},a.append(T,L,P,D,B),y.append(a),w();let wt=()=>{if(!a)return;if(!n.isConnected||f.getClientRects().length===0){b();return}let lt=po(f,y,{dropdownHeight:a.scrollHeight+2,width:320,maxHeight:560,preferSide:!0,fixed:!0,gap:8});Object.assign(a.style,{left:`${lt.left}px`,top:`${lt.top}px`,width:`${lt.width}px`,maxHeight:`${lt.maxHeight}px`,transformOrigin:lt.above?"bottom":"top"})};i||(o=mo(f,wt,()=>a),f.dataset.open="true",f.setAttribute("aria-expanded","true"),f.setAttribute("aria-controls",u),document.addEventListener("pointerdown",E),document.addEventListener("focusin",A),(K.find(lt=>lt.tabIndex===0)??D).focus({preventScroll:!0}))};return f.addEventListener("click",g),f.addEventListener("keydown",y=>{y.stopPropagation(),y.key==="Escape"&&(y.preventDefault(),b()),y.key==="ArrowDown"&&!a&&(y.preventDefault(),g())}),w(),i&&g(),{update(y){y.value!==r.value&&c(),r=y,w()},destroy(){b(),p.onchange=null,f.remove(),p.remove()}}}var g0=0;function ui(n,t,e){let i=document.createElement(n);return i.className=t,e&&(i.textContent=e),i}function x0(n,t){let e=t,i=On(e.value,e),r,s=ui("div","dialkit-pad"),a=ui("div","dialkit-pad-fields"),o=ui("div","dialkit-pad-caption"),l=ui("span","dialkit-pad-label");o.append(l),a.append(o);let c=ui("div","dialkit-pad-surface");c.tabIndex=0,c.setAttribute("role","group");let d=ui("div","dialkit-pad-plane");d.setAttribute("aria-hidden","true");let h=ui("div","dialkit-pad-grid");h.setAttribute("aria-hidden","true");for(let v=1;v<yn;v++){let b=ui("span","dialkit-pad-grid-line dialkit-pad-grid-vertical"),E=ui("span","dialkit-pad-grid-line dialkit-pad-grid-horizontal");b.style.left=`${v/yn*100}%`,E.style.top=`${v/yn*100}%`,h.append(b,E)}let u=ui("span","dialkit-pad-center"),f=ui("span","dialkit-pad-point");d.append(u,f),c.append(h,d);let x=ui("span","dialkit-pad-instructions","Arrow keys adjust each axis. Shift adjusts by ten steps. Home resets both axes. Hold Shift while dragging to lock an axis.");x.id=`dialkit-pad-help-${++g0}`,c.setAttribute("aria-describedby",x.id);let _=["x","y"].map(v=>{let b=ui("label","dialkit-pad-field"),E=ui("span","dialkit-pad-axis"),A=ui("input","dialkit-pad-value");return A.type="text",A.inputMode="decimal",A.autocomplete="off",A.spellcheck=!1,A.setAttribute("role","spinbutton"),b.append(E,A),a.append(b),A.addEventListener("focus",()=>A.select()),A.addEventListener("blur",()=>{let g=A.value.trim()===""?NaN:Number(A.value);Number.isFinite(g)&&p({...i,[v]:g}),A.value=String(i[v])}),A.addEventListener("keydown",g=>{if(g.stopPropagation(),g.key==="Enter"||g.key==="Escape")g.preventDefault(),g.key==="Escape"&&(A.value=String(i[v])),A.blur(),c.focus({preventScroll:!0});else if(!g.altKey&&!g.metaKey&&!g.ctrlKey&&["ArrowUp","ArrowDown"].includes(g.key)){g.preventDefault();let y=mr(e[v]),T=A.value.trim()===""?NaN:Number(A.value),R=Number.isFinite(T)?T:i[v],I=g.key==="ArrowUp"?1:-1;p({...i,[v]:gr(R+I*y.step*(g.shiftKey?10:1),y)}),A.value=String(i[v])}}),{axis:v,name:E,input:A}});s.append(a,c,x),n.append(s);function m(){l.textContent=e.label,l.title=e.label;let v={x:e.labels?.x??"X",y:e.labels?.y??"Y"};c.setAttribute("aria-label",`${e.label}: ${v.x} ${i.x}, ${v.y} ${i.y}`),_.forEach(({axis:b,name:E,input:A})=>{let g=mr(e[b]);E.textContent=v[b],E.title=v[b],A.setAttribute("aria-label",`${e.label} ${v[b]}`),A.setAttribute("aria-valuemin",String(g.min)),A.setAttribute("aria-valuemax",String(g.max)),A.setAttribute("aria-valuenow",String(i[b])),document.activeElement!==A&&(A.value=String(i[b]));let y=(i[b]-g.min)/(g.max-g.min);f.style[b==="x"?"left":"top"]=`${(b==="x"?y:1-y)*100}%`})}function p(v){let b=On(v,e);b.x===i.x&&b.y===i.y||(i=b,m(),e.onChange({...i}))}function M(){let v=r?.id;r=void 0,delete c.dataset.dragging,v!==void 0&&c.hasPointerCapture(v)&&c.releasePointerCapture(v)}function w(v,b=!1){if(!r||v.pointerId!==r.id)return;Math.max(Math.abs(v.clientX-r.start.x),Math.abs(v.clientY-r.start.y))>=3&&(r.moved=!0,c.dataset.dragging="true");let E=d.getBoundingClientRect();if(!E.width||!E.height)return;let A=v.clientX-r.offset.x,g=v.clientY-r.offset.y;if(b&&!r.moved&&!v.shiftKey){let T=h.getBoundingClientRect(),R=Pg(v.clientX-T.left,v.clientY-T.top,T.width,T.height);R&&(A=T.left+R.x,g=T.top+R.y)}let y=Ig((A-E.left)/E.width,(g-E.top)/E.height,e);if(v.shiftKey){if(!r.lock){let R=Math.abs(v.clientX-r.start.x),I=Math.abs(v.clientY-r.start.y);if(Math.max(R,I)<3)return;r.lock=R>=I?"x":"y",r.lockValue={...i}}let T=r.lock==="x"?"y":"x";y[T]=r.lockValue[T]}else r.lock=void 0,r.lockValue=void 0;p(y)}return c.addEventListener("dblclick",()=>p(On(void 0,e))),c.addEventListener("pointerdown",v=>{if(v.button!==0||r)return;v.preventDefault(),c.focus({preventScroll:!0});let b=f.getBoundingClientRect(),E=v.target===f;r={id:v.pointerId,start:{x:v.clientX,y:v.clientY},value:{...i},offset:E?{x:v.clientX-b.left-b.width/2,y:v.clientY-b.top-b.height/2}:{x:0,y:0},moved:!1},c.setPointerCapture(v.pointerId),w(v)}),c.addEventListener("pointermove",w),c.addEventListener("pointerup",v=>{v.pointerId===r?.id&&(w(v,!0),M())}),c.addEventListener("pointercancel",v=>{v.pointerId===r?.id&&M()}),c.addEventListener("lostpointercapture",v=>{v.pointerId===r?.id&&M()}),c.addEventListener("keydown",v=>{if(v.altKey||v.metaKey||v.ctrlKey)return;let b=kg(i,v.key,v.shiftKey,e);if(b||v.key==="Home"||v.key==="Escape"&&r){if(v.preventDefault(),v.stopPropagation(),b)p(b);else if(v.key==="Home")M(),p(On(void 0,e));else if(r){let E=r.value;M(),p(E)}}}),m(),{update(v){e=v,i=On(v.value,e),m()},destroy(){M(),s.remove()}}}function Xc(n,t){let e=n.min??0,r=(n.max??1)-e,s=t.mode??"normal";return s==="fine"?r*.01:s==="coarse"?r*.1:n.step??1}function qc(n,t,e,i,r){let s=jt.getValue(n,t),a=e.min??0,o=e.max??1,l=Math.max(a,Math.min(o,s+r*i));jt.updateValue(n,t,qs(l,i,a,o))}function _0(n,t,e){let i=(n-t)/(e-t),r=Math.round(i*10)/10;return Math.abs(i-r)<=.03125?t+r*(e-t):n}function lo(){let n=document.activeElement;if(!n)return!1;let t=n.tagName;return!!(t==="INPUT"||t==="TEXTAREA"||n.closest('select, button, [role="slider"], [role="radio"], [role="listbox"], [role="menu"], [role="menuitem"], [role="menuitemradio"], [role="button"]')||n.contentEditable==="true")}function Vs(n){if(n.altKey)return"alt";if(n.shiftKey)return"shift";if(n.metaKey)return"meta"}var Gh=4;function v0(n){switch(n){case"drag":return"Drag";case"move":return"Move";case"scroll-only":return"Scroll";default:return"Scroll"}}function y0(n){let t=n.interaction??"scroll",e=v0(t);return n.key?`${sf(n.modifier)}${n.key.toUpperCase()}+${e}`:e}function b0(n){return n.key?`${sf(n.modifier)}${n.key.toUpperCase()}`:"Press"}function sf(n){return n==="alt"?"\u2325":n==="shift"?"\u21E7":n==="meta"?"\u2318":""}function S0(n){let t=n.parentElement,e=n.ownerDocument.createElement("textarea");e.className=n.className,e.rows=1,e.tabIndex=-1,e.readOnly=!0,e.inert=!0,e.setAttribute("aria-hidden","true"),Object.assign(e.style,{position:"absolute",visibility:"hidden",pointerEvents:"none",top:"0",left:"0",height:"0",minHeight:"0",maxHeight:"none",overflow:"hidden",transition:"none"}),t.append(e);let i=0,r=0,s=!1,a=()=>{if(s||!n.isConnected||!n.offsetWidth)return;let c=getComputedStyle(n),d=parseFloat(c.lineHeight),h=parseFloat(c.paddingTop)+parseFloat(c.paddingBottom),u=parseFloat(c.borderTopWidth)+parseFloat(c.borderBottomWidth),f=Math.max(0,n.offsetWidth-n.clientWidth-u);t.style.setProperty("--dial-text-gutter",`${f}px`),e.style.width=c.width,e.value=n.value||n.placeholder;let x=d+h+u,_=d*5+h+u,m=e.scrollHeight+u,p=Math.max(x,Math.min(_,m));n.style.height=`${p}px`,n.style.overflowY=m>_?"auto":"hidden",m<=_&&(n.scrollTop=0);let M=getComputedStyle(t),w=parseFloat(M.paddingTop)+parseFloat(M.paddingBottom)+parseFloat(M.borderTopWidth)+parseFloat(M.borderBottomWidth);t.style.height=`${p+w}px`,t.hasAttribute("data-autosized")||(t.offsetHeight,t.setAttribute("data-autosized","true"))},o=()=>{cancelAnimationFrame(i),i=requestAnimationFrame(a)},l=new ResizeObserver(()=>{n.offsetWidth!==r&&(r=n.offsetWidth,o())});return l.observe(n),n.addEventListener("input",a),n.ownerDocument.fonts?.addEventListener("loadingdone",o),a(),{update:a,destroy(){s=!0,cancelAnimationFrame(i),l.disconnect(),n.removeEventListener("input",a),n.ownerDocument.fonts?.removeEventListener("loadingdone",o),e.remove(),t.removeAttribute("data-autosized"),t.style.removeProperty("height"),t.style.removeProperty("--dial-text-gutter")}}}function M0(n){let t=n.parentElement;if(!t)return n.offsetHeight;let e=getComputedStyle(t),i=e.boxSizing==="border-box"?[e.paddingTop,e.paddingBottom,e.borderTopWidth,e.borderBottomWidth].reduce((r,s)=>r+(parseFloat(s)||0),0):0;return n.offsetHeight+i}function w0(n){let t=n.firstElementChild;if(!t)return()=>{};let e=()=>{n.style.setProperty("--dial-panel-header-height",`${t.offsetHeight}px`)},i=new ResizeObserver(e);return i.observe(t),e(),()=>{i.disconnect(),n.style.removeProperty("--dial-panel-header-height")}}var Hs=new WeakMap;function $c(n){for(let t of[n.content,n.toolbar])t.style.display=n.open?"":"none",t.style.removeProperty("height"),t.inert=!n.open}function E0(n,t){let e=n.querySelector(":scope > .dialkit-folder-content"),i=n.querySelector(":scope > .dialkit-folder-header > .dialkit-panel-section-toolbar-clip"),r=t,s=null;return $c({content:e,toolbar:i,open:r}),{setOpen(a){if(a===r)return;if(r=a,s=n.closest(".dialkit-panel-inner"),!s){$c({content:e,toolbar:i,open:r});return}let o=s.querySelector(":scope > .dialkit-folder-root"),l=s.closest(".dialkit-panel"),c=s.classList.contains("dialkit-panel-inline"),d=Hs.get(s);d||(d={sections:new Map,frame:0},Hs.set(s,d)),cancelAnimationFrame(d.frame);let h=parseFloat(getComputedStyle(s).height),u=s.scrollTop,f=d.sections.get(n)??{content:e,toolbar:i,open:r,fromContent:0,toContent:0,fromToolbar:0,toToolbar:0};f.open=r,d.sections.set(n,f);for(let g of d.sections.values()){g.fromContent=g.content.offsetHeight,g.fromToolbar=g.toolbar.offsetHeight;for(let[y,T]of[[g.content,g.fromContent],[g.toolbar,g.fromToolbar]])y.style.height=`${T}px`,y.style.display="",y.inert=!g.open;g.toContent=g.open?g.content.firstElementChild.offsetHeight:0,g.toToolbar=g.open?g.toolbar.firstElementChild.offsetHeight:0}let x=M0(o)+[...d.sections.values()].reduce((g,y)=>g+y.toContent-y.fromContent+y.toToolbar-y.fromToolbar,0),_=[window.innerHeight-32,parseFloat(getComputedStyle(s).maxHeight)];l&&_.push(parseFloat(getComputedStyle(l).maxHeight));let m=Math.min(x,..._.filter(Number.isFinite)),p=Math.min(u,Math.max(0,x-m)),M=window.matchMedia("(prefers-reduced-motion: reduce)").matches?0:260,w=performance.now(),v=s,b=d,E=v.parentElement;v.setAttribute("data-folding","true");let A=g=>{let y=M===0?1:Math.min(1,Math.max(0,(g-w)/M)),T=1-(1-y)**3;for(let R of b.sections.values())R.content.style.height=`${R.fromContent+(R.toContent-R.fromContent)*T}px`,R.toolbar.style.height=`${R.fromToolbar+(R.toToolbar-R.fromToolbar)*T}px`;if(c||(E.style.setProperty("--dial-panel-fold-height",`${h+(m-h)*T}px`),v.scrollTop=u+(p-u)*T),y<1){b.frame=requestAnimationFrame(A);return}for(let R of b.sections.values())$c(R);b.sections.clear(),b.frame=requestAnimationFrame(()=>{!c&&v.dataset.collapsed!=="true"&&(v.style.height=`${m}px`),v.removeAttribute("data-folding"),E.style.removeProperty("--dial-panel-fold-height"),Hs.delete(v)})};A(w)},destroy(){if(!s)return;let a=Hs.get(s);a?.sections.delete(n),a&&a.sections.size===0&&(cancelAnimationFrame(a.frame),s.removeAttribute("data-folding"),s.parentElement?.style.removeProperty("--dial-panel-fold-height"),Hs.delete(s))}}}function Bt(n,t="",e){let i=document.createElement(n);return i.className=t,e!==void 0&&(i.textContent=e),n==="button"&&(i.type="button"),i}function Ki(n,t={}){let e=document.createElementNS("http://www.w3.org/2000/svg",n);for(let[i,r]of Object.entries(t))e.setAttribute(i,String(r));return e}function bn(n,t="",e="0 0 24 24"){let i=Ki("svg",{class:t,viewBox:e,fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"});for(let r of typeof n=="string"?[n]:n)i.append(Ki("path",{d:r}));return i}function af(n,t,e){let i=Bt("button","dialkit-toolbar-add");return i.title=n,i.setAttribute("aria-label",n),i.append(bn(t)),i.addEventListener("click",e),i}function T0(n){return Math.round(n*100)/100}function A0(n,t,e){return Math.min(e,Math.max(t,n))}function C0(n){return n.type==="spring"&&(n.stiffness!==void 0||n.damping!==void 0||n.mass!==void 0)}function of(n){if(C0(n))return{stiffness:n.stiffness??200,damping:n.damping??25,mass:n.mass??1};let t=Math.max(.05,n.visualDuration??.3),e=n.bounce??.3,i=2*Math.PI/(t*1.2),r=i*i,s=2*Math.min(1,Math.max(.05,1-e))*Math.sqrt(r);return{stiffness:r,damping:s,mass:1}}function lf(n,{stiffness:t,damping:e,mass:i}){if(n<=0)return 0;let r=Math.sqrt(t/i),s=e/(2*Math.sqrt(t*i));if(s<.9999){let c=r*Math.sqrt(1-s*s);return 1-Math.exp(-s*r*n)*(Math.cos(c*n)+s*r/c*Math.sin(c*n))}if(s<1.0001)return 1-Math.exp(-r*n)*(1+r*n);let a=r*Math.sqrt(s*s-1),o=-s*r+a,l=-s*r-a;return 1+(l*Math.exp(o*n)-o*Math.exp(l*n))/(o-l)}function R0(n){let t=Math.sqrt(n.stiffness/n.mass),e=n.damping/(2*Math.sqrt(n.stiffness*n.mass)),i=e>=1?e*t-t*Math.sqrt(Math.max(0,e*e-1)):e*t,r=Math.log(200)/Math.max(i,1e-6);return T0(A0(r,.05,10))}function ho(n,t,e=.35,i=.1){if(typeof n.animate!="function"||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let r=of({type:"spring",visualDuration:e,bounce:i}),s=R0(r),a=Math.max(2,Math.ceil(s*60)),o=Array.from({length:a+1},(l,c)=>t(c===a?1:lf(c/a*s,r)));return n.animate(o,{duration:s*1e3,easing:"linear"})}function fo(n,t){let e=t,i=e.open??e.defaultOpen??!0,r=Bt("div",`dialkit-folder${e.isRoot?" dialkit-folder-root":e.isSection?" dialkit-folder-section":""}`),s=Bt("div",`dialkit-folder-header${e.isRoot?" dialkit-panel-header":""}`),a=Bt("div","dialkit-folder-header-top"),o=Bt("div","dialkit-folder-title-row"),l=Bt("span",`dialkit-folder-title${e.isRoot?" dialkit-folder-title-root":""}`);o.append(l),a.append(o);let c=e.isRoot?Ki("svg",{class:"dialkit-panel-icon",viewBox:"0 0 16 16",fill:"none","aria-hidden":"true"}):bn(dd,"dialkit-folder-icon");(!e.inline||!e.isRoot)&&a.append(c);let d=Bt("div",e.isRoot?"dialkit-panel-toolbar":"dialkit-panel-section-toolbar");if(d.addEventListener("click",v=>v.stopPropagation()),s.append(a),e.isSection){let v=Bt("div","dialkit-panel-section-toolbar-clip");v.append(d),s.append(v)}else e.isRoot&&s.append(d);let h=Bt("div","dialkit-folder-content"),u=Bt("div","dialkit-folder-inner");h.append(u),r.append(s,h);let f=e.isRoot?Bt("div",`dialkit-panel-inner${e.inline?" dialkit-panel-inline":""}`):r;e.isRoot&&(f.tabIndex=-1,f.append(r)),n.append(f);let x=i,_,m,p=()=>{let v=x!==i,b=(e.isRoot?f:h).getBoundingClientRect();v&&_?.cancel();let E=x;if(x=i,r.dataset.open=String(i),l.textContent=e.title,a.setAttribute("aria-label",e.title),a.setAttribute("aria-expanded",String(i)),e.inline&&e.isRoot||(a.setAttribute("role","button"),a.tabIndex=0),e.isSection||(h.style.display=i?"":"none",h.inert=!i,d.style.display=i?"":"none"),e.isRoot?(c.setAttribute("viewBox",i?"0 0 24 24":"0 0 16 16"),c.replaceChildren(),i?c.append(Ki("path",{d:i0,stroke:"currentColor","stroke-width":2,"stroke-linecap":"round"})):(c.append(Ki("path",{d:Bh.path,fill:"currentColor",opacity:.5})),Bh.circles.forEach(A=>c.append(Ki("circle",{...A,fill:"currentColor",stroke:"currentColor","stroke-width":1.25})))),o.style.display=i?"":"none",f.dataset.collapsed=String(!i),e.inline||Object.assign(f.style,i?{width:"280px",height:"auto",maxHeight:"calc(100dvh - 32px)",borderRadius:"14px",boxShadow:"var(--dial-shadow)",overflowX:"hidden",overflowY:"auto",cursor:""}:{width:"42px",height:"42px",maxHeight:"42px",borderRadius:"50%",boxShadow:"var(--dial-shadow-collapsed)",overflow:"hidden",cursor:"pointer"})):(c.style.transform=i?"rotate(180deg)":"",c.style.transition="transform 250ms ease"),v&&b.width>0){if(e.isRoot&&!e.inline){let A=f.getBoundingClientRect();f.style.maxHeight="calc(100dvh - 32px)",_=ho(f,g=>({width:`${b.width+(A.width-b.width)*g}px`,height:`${b.height+(A.height-b.height)*g}px`,borderRadius:`${(E?14:21)+(i?-7:7)*g}px`}))}else if(!e.isRoot&&!e.isSection){h.style.display="";let A=i?h.scrollHeight:0;_=ho(h,g=>({height:`${b.height+(A-b.height)*g}px`})),i||(_?_.onfinish=()=>{i||(h.style.display="none")}:h.style.display="none")}}m?.setOpen(i)},M=()=>{e.inline&&e.isRoot||(i=!i,p(),e.onOpenChange?.(i))};s.addEventListener("click",v=>{v.stopPropagation(),M()}),a.addEventListener("keydown",v=>l0(v,M)),e.isRoot&&f.addEventListener("click",()=>{i||M()}),p(),e.isSection&&(m=E0(r,i));let w=e.isRoot?w0(r):void 0;return{element:f,body:u,toolbar:d,update(v){e=v,i=v.open??i,p()},destroy(){_?.cancel(),w?.(),m?.destroy(),f.remove()}}}function cf(n,t){let e=t,i=Bt("div","dialkit-segmented");i.setAttribute("role","radiogroup"),i.addEventListener("keydown",nf);let r=Bt("div","dialkit-segmented-pill");r.style.transition="left 200ms ease, width 200ms ease",r.setAttribute("aria-hidden","true"),i.append(r),n.append(i),d0(i);let s=[],a="";function o(){let c=JSON.stringify(e.options);a!==c&&(a=c,s.forEach(d=>d.remove()),s=e.options.map(d=>{let h=Bt("button","dialkit-segmented-button",d.label);return h.setAttribute("role","radio"),h.addEventListener("click",()=>e.onChange(d.value)),i.append(h),h})),s.forEach((d,h)=>{let u=e.options[h].value===e.value;d.dataset.active=String(u),d.setAttribute("aria-checked",String(u)),d.tabIndex=u?0:-1,u&&(r.style.left=`${d.offsetLeft}px`,r.style.width=`${d.offsetWidth}px`)})}let l=new ResizeObserver(o);return l.observe(i),o(),{update(c){e=c,o()},destroy(){l.disconnect(),i.remove()}}}function P0(n,t){let e=t,i=Bt("div","dialkit-labeled-control"),r=Bt("span","dialkit-labeled-control-label");i.append(r),n.append(i);let s=()=>({options:[{value:"off",label:"Off"},{value:"on",label:"On"}],value:e.checked?"on":"off",onChange:l=>e.onChange(l==="on")}),a=cf(i,s());function o(){r.textContent=e.label,df(r,e.shortcut,e.shortcutActive,!0),a.update(s())}return o(),{update(l){e=l,o()},destroy(){a.destroy(),i.remove()}}}function df(n,t,e=!1,i=!1){t&&n.append(Bt("span",`dialkit-shortcut-pill${e?" dialkit-shortcut-pill-active":""}`,i?b0(t):y0(t)))}function uf(n,t){let e=t,i=Bt("div","dialkit-slider-wrapper"),r=Bt("div","dialkit-slider");r.tabIndex=0,r.setAttribute("role","slider");let s=Bt("div","dialkit-slider-hashmarks"),a=Bt("div","dialkit-slider-fill"),o=Bt("div","dialkit-slider-handle"),l=Bt("span","dialkit-slider-label"),c=Bt("span","dialkit-slider-value"),d=Bt("input","dialkit-slider-input");d.type="text",d.inputMode="decimal",d.style.display="none",r.append(s,a,o,l,c,d),i.append(r),n.append(i);let h,u=!1,f=!1,x=!1,_,m="",p=[],M=()=>{p.forEach(R=>R?.cancel()),p=[]},w=()=>({min:e.min??0,max:e.max??1,step:e.step??.01}),v=()=>{let{min:R,max:I,step:L}=w();return e.value.toFixed(Sg(L,R,I))};function b(){let{min:R,max:I,step:L}=w(),P=I>R?Math.max(0,Math.min(100,(e.value-R)/(I-R)*100)):0;a.style.width=`${P}%`,o.style.left=`max(5px, calc(${P}% - 9px))`;let D=f||!!h,V=i.offsetWidth,B=V>0&&(P<(18+l.offsetWidth)/V*100||P>(V-20-c.offsetWidth)/V*100);o.style.opacity=D?String(B?.1:h?.moved?.9:.5):"0",o.style.transform=`translateY(-50%) scale(${D?1:.25}, ${D&&B?.75:1})`,o.style.transition="opacity 150ms, transform 200ms",r.classList.toggle("dialkit-slider-active",D),r.setAttribute("aria-label",e.label),r.setAttribute("aria-valuemin",String(R)),r.setAttribute("aria-valuemax",String(I)),r.setAttribute("aria-valuenow",String(e.value)),r.setAttribute("aria-valuetext",`${v()}${e.unit?` ${e.unit}`:""}`),l.textContent=e.label,df(l,e.shortcut,e.shortcutActive),c.textContent=v(),d.setAttribute("aria-label",`${e.label} value`);let K=`${R}:${I}:${L}`;if(K!==m){m=K,s.replaceChildren();let G=(I-R)/L;for(let Z=1;Z<(G<=10?G:10);Z++){let nt=Bt("div","dialkit-slider-hashmark");nt.style.left=`${G<=10?Z/G*100:Z*10}%`,s.append(nt)}}}let E=R=>{e={...e,value:R},b(),e.onChange(R)},A=R=>{let{min:I,max:L}=w(),P=h?.rect??i.getBoundingClientRect();return I+Math.max(0,Math.min(1,(R-P.left)/(P.width||1)))*(L-I)};function g(){let R=h?.id;h=void 0,r.style.width="",r.style.transform="",R!==void 0&&r.hasPointerCapture(R)&&r.releasePointerCapture(R),b()}function y(){g(),u=!0,d.value=v(),d.style.display="",c.style.display="none",r.tabIndex=-1,d.focus(),d.select()}function T(R=!1){if(!u)return;u=!1;let I=d.value.trim()?Number(d.value):NaN;if(!R&&Number.isFinite(I)){let{min:L,max:P,step:D}=w();E(qs(Math.max(L,Math.min(P,I)),D,L,P))}d.style.display="none",c.style.display="",r.tabIndex=0,x=!1,c.classList.remove("dialkit-slider-value-editable")}return r.addEventListener("keydown",R=>{let{min:I,max:L,step:P}=w();o0(R,e.value,I,L,P,E,y)}),r.addEventListener("pointerdown",R=>{u||R.button!==0||(R.preventDefault(),M(),r.focus({preventScroll:!0}),r.setPointerCapture(R.pointerId),h={id:R.pointerId,x:R.clientX,y:R.clientY,rect:i.getBoundingClientRect(),moved:!1},b())}),r.addEventListener("pointermove",R=>{if(!h||h.id!==R.pointerId||(h.moved||(h.moved=Math.hypot(R.clientX-h.x,R.clientY-h.y)>3),!h.moved))return;let{min:I,max:L,step:P}=w(),D=R.clientX<h.rect.left?R.clientX-h.rect.left:R.clientX>h.rect.right?R.clientX-h.rect.right:0,V=Math.sign(D)*8*Math.sqrt(Math.min(Math.max(0,Math.abs(D)-32)/200,1));r.style.width=`calc(100% + ${Math.abs(V)}px)`,r.style.transform=`translateX(${Math.min(0,V)}px)`,E(qs(A(R.clientX),P,I,L))}),r.addEventListener("pointerup",R=>{if(!(!h||h.id!==R.pointerId)){if(!h.moved){let{min:I,max:L,step:P}=w(),D=A(R.clientX),V=(L-I)/P<=10?I+Math.round((D-I)/P)*P:_0(D,I,L),B=e.value;E(qs(V,P,I,L));let K=(B-I)/(L-I)*100,G=(e.value-I)/(L-I)*100;L>I&&(p=[ho(a,Z=>({width:`${K+(G-K)*Z}%`}),.25),ho(o,Z=>({left:`max(5px, calc(${K+(G-K)*Z}% - 9px))`}),.25)])}g()}}),r.addEventListener("pointercancel",g),r.addEventListener("lostpointercapture",g),r.addEventListener("mouseenter",()=>{f=!0,b()}),r.addEventListener("mouseleave",()=>{f=!1,b()}),c.addEventListener("mouseenter",()=>{_=setTimeout(()=>{x=!0,c.classList.add("dialkit-slider-value-editable")},800)}),c.addEventListener("mouseleave",()=>{clearTimeout(_),x=!1,c.classList.remove("dialkit-slider-value-editable")}),c.addEventListener("pointerdown",R=>{x&&R.stopPropagation()}),c.addEventListener("click",R=>{x&&(R.stopPropagation(),y())}),d.addEventListener("pointerdown",R=>R.stopPropagation()),d.addEventListener("keydown",R=>{R.stopPropagation(),(R.key==="Enter"||R.key==="Escape")&&(R.preventDefault(),T(R.key==="Escape"),r.focus({preventScroll:!0}))}),d.addEventListener("blur",()=>T()),b(),{update(R){e=R,b()},destroy(){clearTimeout(_),M(),g(),i.remove()}}}function I0(n,t){let e=t,i=Bt("label","dialkit-text-control"),r=Bt("span","dialkit-text-label"),s=Bt("textarea","dialkit-text-input");s.rows=1,i.append(r,s),n.append(i);let a=S0(s);function o(){r.textContent=e.label,s.value!==e.value&&(s.value=e.value),s.placeholder=e.placeholder??"",a.update()}return s.addEventListener("input",()=>{e={...e,value:s.value},a.update(),e.onChange(s.value)}),o(),{update(l){e=l,o()},destroy(){a.destroy(),i.remove()}}}var k0=0;function L0(n,t,e,i="select"){let r=0,s,a=!1,o=()=>{if(a)return;let l=t();if(!l?.isConnected){r=requestAnimationFrame(o);return}l.inert=!1,l.removeAttribute("aria-hidden"),l.id||(l.id=`dialkit-dropdown-${++k0}`),l.setAttribute("role",i==="select"?"listbox":i==="presets"?"menu":"dialog"),l.setAttribute("aria-label",n.getAttribute("aria-label")||n.querySelector(".dialkit-select-label")?.textContent?.trim()||n.getAttribute("title")||n.textContent?.trim()||"Options"),l.tabIndex=-1,n.setAttribute("aria-controls",l.id);let c=i==="select"?".dialkit-select-option":".dialkit-preset-name, .dialkit-preset-delete, .dialkit-preset-create",d,h=0,u="",f=0,x=!1,_=()=>Array.from(l.querySelectorAll(c)).filter(y=>!y.hasAttribute("disabled")),m=y=>{let T=_();h=Math.max(0,Math.min(T.length-1,y)),d=T[h],(d??l).focus({preventScroll:!0}),d?.scrollIntoView({block:"nearest",inline:"nearest"})},p=()=>{if(n.matches(":disabled")){x=!0;let T=jc(n,!0);e(),queueMicrotask(()=>T?.focus());return}_().forEach(T=>{T.tabIndex=-1,T.setAttribute("role",i==="select"?"option":T.classList.contains("dialkit-preset-name")?"menuitemradio":"menuitem"),i==="select"?T.setAttribute("aria-selected",T.dataset.selected??"false"):T.classList.contains("dialkit-preset-name")&&T.setAttribute("aria-checked",T.parentElement?.dataset.active??"false")}),d&&!d.isConnected&&!x&&m(h)};p();let M=new MutationObserver(p);M.observe(l,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["data-active","data-selected"]});let w=()=>{x=!0,n.focus({preventScroll:!0})},v=y=>{if(y.altKey||y.metaKey||y.ctrlKey||y.isComposing)return;if(y.key==="Tab"){let L=jc(n,y.shiftKey);w(),e(),L&&(y.preventDefault(),y.stopPropagation(),queueMicrotask(()=>L.focus()));return}if(y.key==="Escape"){y.preventDefault(),y.stopPropagation(),w(),e();return}let T=_(),R=T.indexOf(document.activeElement),I=ef(y.key,Math.max(0,R),T.length);if(I!==void 0){y.preventDefault(),y.stopPropagation(),m(I);return}if(["Enter"," "].includes(y.key)&&R>=0){y.preventDefault(),y.stopPropagation(),T[R].click();return}if(y.key.length===1&&y.key!==" "){let L=Date.now();u=L-f<700?u+y.key.toLocaleLowerCase():y.key.toLocaleLowerCase(),f=L;let P=[...u].every(D=>D===u[0])?u[0]:u;for(let D=P.length>1?0:1;D<=T.length;D++){let V=(Math.max(0,R)+D)%T.length;if(T[V]?.textContent?.trim().toLocaleLowerCase().startsWith(P)){m(V);break}}y.preventDefault(),y.stopPropagation()}},b=y=>{let T=y.target.closest(c);T&&!T.classList.contains("dialkit-preset-delete")&&w()},E=y=>{let T=y.target;!x&&!l.contains(T)&&!n.contains(T)&&(x=!0,e())};l.addEventListener("keydown",v),l.addEventListener("click",b,!0),document.addEventListener("focusin",E);let A;if(i!=="select"){let y=$s(n);if(y){l.dataset.theme=y.dataset.theme??"dark";let R=getComputedStyle(y);for(let I of Array.from(R))I.startsWith("--dial-")&&l.style.setProperty(I,R.getPropertyValue(I))}A=mo(n,()=>{let R=po(n,y??document.body,{fixed:!0,dropdownHeight:l.scrollHeight+2,width:i==="help"?280:n.getBoundingClientRect().width});Object.assign(l.style,{position:"fixed",top:`${R.top}px`,left:`${R.left}px`,right:"auto",width:`${R.width}px`,minWidth:"0",maxHeight:`${R.maxHeight}px`})},()=>l)}let g=_().findIndex(y=>y.dataset.selected==="true"||y.classList.contains("dialkit-preset-name")&&y.parentElement?.dataset.active==="true");m(Math.max(0,g)),s=()=>{x=!0,l.contains(document.activeElement)&&n.focus({preventScroll:!0}),l.inert=!0,l.setAttribute("aria-hidden","true"),M.disconnect(),A?.(),l.removeEventListener("keydown",v),l.removeEventListener("click",b,!0),document.removeEventListener("focusin",E),n.removeAttribute("aria-controls")}};return r=requestAnimationFrame(o),()=>{a=!0,cancelAnimationFrame(r),s?.()}}function hf(n,t,e,i){let r,s,a,o=u=>{!n.contains(u.target)&&!r?.contains(u.target)&&l()};function l(){s?.(),a?.(),s=a=void 0,r?.remove(),r=void 0,n.dataset.open="false",n.setAttribute("aria-expanded","false"),document.removeEventListener("pointerdown",o)}function c(){if(r||n.disabled)return;let u=$s(n)??document.body;r=Bt("div",t),r.style.position="fixed",u.append(r),i(r),n.dataset.open="true",n.setAttribute("aria-expanded","true"),a=mo(n,()=>{if(!r)return;if(!n.isConnected||!n.getClientRects().length){l();return}let f=po(n,u,{fixed:!0,dropdownHeight:r.scrollHeight+2,...e==="help"?{width:280}:{}});Object.assign(r.style,{top:`${f.top}px`,left:`${f.left}px`,width:`${f.width}px`,maxHeight:`${f.maxHeight}px`})},()=>r),s=L0(n,()=>r,l,e),document.addEventListener("pointerdown",o)}let d=()=>{r?l():c()},h=u=>u0(u,c);return n.setAttribute("aria-haspopup",e==="select"?"listbox":e==="presets"?"menu":"dialog"),n.setAttribute("aria-expanded","false"),n.addEventListener("click",d),n.addEventListener("keydown",h),{close:l,refresh(){r&&i(r)},destroy(){l(),n.removeEventListener("click",d),n.removeEventListener("keydown",h)}}}function D0(n,t){let e=t,i=Bt("div","dialkit-select-row"),r=Bt("button","dialkit-select-trigger"),s=Bt("span","dialkit-select-label"),a=Bt("div","dialkit-select-right"),o=Bt("span","dialkit-select-value");a.append(o,bn(dd,"dialkit-select-chevron")),r.append(s,a),i.append(r),n.append(i);let l=()=>e.options.map(h=>typeof h=="string"?{value:h,label:h.replace(/\b\w/g,u=>u.toUpperCase())}:h),c=hf(r,"dialkit-select-dropdown","select",h=>{h.replaceChildren(...l().map(u=>{let f=Bt("button","dialkit-select-option",u.label);return f.dataset.selected=String(u.value===e.value),f.addEventListener("click",()=>{e.onChange(u.value),c.close()}),f}))});function d(){s.textContent=e.label,o.textContent=l().find(h=>h.value===e.value)?.label??e.value,r.disabled=!e.options.length,c.refresh()}return d(),{update(h){e=h,d()},destroy(){c.destroy(),i.remove()}}}function U0(n,t){let e=t,i=Bt("div","dialkit-preset-manager"),r=Bt("button","dialkit-preset-trigger"),s=Bt("span","dialkit-preset-label");r.setAttribute("aria-label","Versions"),r.append(s,bn(dd,"dialkit-select-chevron")),i.append(r),n.append(i);let a=hf(r,"dialkit-preset-dropdown","presets",l=>{let c=[{id:null,name:"Version 1"},...e.presets];l.replaceChildren(...c.map(u=>{let f=Bt("div","dialkit-preset-item");f.dataset.active=String(u.id===e.activePresetId);let x=Bt("button","dialkit-preset-name",u.name);if(f.addEventListener("click",()=>{u.id?jt.loadPreset(e.panelId,u.id):jt.clearActivePreset(e.panelId),a.close()}),f.append(bn(u.id===e.activePresetId?tf:[],"dialkit-preset-check"),x),u.id){let _=Bt("button","dialkit-preset-delete");_.title=`Delete ${u.name}`,_.setAttribute("aria-label",_.title),_.append(bn(s0)),_.addEventListener("click",m=>{m.stopPropagation(),jt.deletePreset(e.panelId,u.id)}),f.append(_)}return f}));let d=Bt("div","dialkit-preset-divider");d.setAttribute("role","separator");let h=Bt("button","dialkit-preset-create");h.append(bn(r0,"dialkit-preset-check"),document.createTextNode("New version")),h.addEventListener("click",()=>{e.onAdd?e.onAdd():jt.saveNewPreset(e.panelId),a.close(),r.focus()}),l.append(d,h)});function o(){let l=e.presets.find(c=>c.id===e.activePresetId);s.textContent=l?.name??"Version 1",r.dataset.hasPreset=String(!!l),a.refresh()}return o(),{update(l){e=l,o()},destroy(){a.destroy(),i.remove()}}}var Qc=n=>Math.max(-1,Math.min(2,n));function Yc(n){return n.join(", ")}function N0(n){let t=n.split(",").map(i=>i.trim());if(t.length!==4||t.some(i=>!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(i)))return null;let e=t.map(Number);return!e.every(Number.isFinite)||e[0]<0||e[0]>1||e[2]<0||e[2]>1?null:(e[1]=Qc(e[1]),e[3]=Qc(e[3]),e)}function td(n){return n.map((t,e)=>{let i=Number.isFinite(t)?t:e<2?0:1;return e%2===0?Math.max(0,Math.min(1,i)):i})}function Wh(n,t,e){let i=td(n),r=Math.min(12,t/4,e/4),s=Math.max(.5,Math.abs(i[1]-.5),Math.abs(i[3]-.5)),a=Math.min(t-r*2,(e/2-r)/s),o={x:a,y:a},l=(c,d)=>({x:t/2+(c-.5)*o.x,y:e/2-(d-.5)*o.y});return{scale:o,start:l(0,0),end:l(1,1),handles:[l(i[0],i[1]),l(i[2],i[3])]}}function Xs(n,t,e,i,r){let s=[...n];if(!Number.isFinite(r.x)||!Number.isFinite(r.y)||r.x<=0||r.y<=0)return s;let a=t*2,o=n[a]+e/r.x,l=n[a+1]-i/r.y;return e!==0&&(s[a]=Number(Math.max(0,Math.min(1,o)).toFixed(2))),i!==0&&Number.isFinite(l)&&(s[a+1]=Number(Qc(l).toFixed(2))),s}function F0(n,t,e,i){let r=i?.1:.01,s={x:1,y:1};if(e==="ArrowLeft")return Xs(n,t,-r,0,s);if(e==="ArrowRight")return Xs(n,t,r,0,s);if(e==="ArrowUp")return Xs(n,t,0,-r,s);if(e==="ArrowDown")return Xs(n,t,0,r,s)}function O0(n,t,e=5){let i=t.x-n.x,r=t.y-n.y,s=Math.hypot(i,r);return s<=e?{...n}:{x:t.x-i/s*e,y:t.y-r/s*e}}var B0=0;function z0(n,t){let e=t,i=td(e.easing.ease),r=256,s=180,a,o=document.createElement("div");o.className="dialkit-easing-viz",o.setAttribute("aria-label","B\xE9zier easing curve");let l=document.createElementNS("http://www.w3.org/2000/svg","svg");l.setAttribute("aria-hidden","true");let c=(g,y)=>{let T=document.createElementNS("http://www.w3.org/2000/svg",g);return T.setAttribute("class",y),l.append(T),T},d=c("line","dialkit-easing-reference"),h=[c("line","dialkit-easing-tangent"),c("line","dialkit-easing-tangent")],u=c("path","dialkit-easing-curve"),f=[c("circle","dialkit-easing-endpoint"),c("circle","dialkit-easing-endpoint")],x=document.createElement("span");x.className="dialkit-easing-instructions",x.id=`dialkit-easing-help-${++B0}`,x.textContent="Drag to adjust X from 0 to 1 and Y from -1 to 2. Arrow keys adjust by 0.01. Shift adjusts by 0.1. Escape cancels a drag.",o.append(l,x);let _=[0,1].map(g=>{let y=document.createElement("button");return y.type="button",y.className="dialkit-easing-handle",y.setAttribute("aria-describedby",x.id),y.addEventListener("pointerdown",T=>{if(!e.onChange||T.button!==0||a)return;T.preventDefault(),T.stopPropagation(),y.focus({preventScroll:!0}),M();let R=o.getBoundingClientRect();!R.width||!R.height||(a={id:T.pointerId,handle:g,x:T.clientX,y:T.clientY,scale:Wh(i,r,s).scale,ratioX:r/R.width,ratioY:s/R.height,value:[...i]},y.setPointerCapture(T.pointerId),y.dataset.dragging="true")}),y.addEventListener("pointermove",v),y.addEventListener("pointerup",T=>{T.pointerId===a?.id&&(v(T),b())}),y.addEventListener("pointercancel",T=>{T.pointerId===a?.id&&E()}),y.addEventListener("lostpointercapture",T=>{T.pointerId===a?.id&&b()}),y.addEventListener("keydown",T=>{if(!e.onChange||T.altKey||T.metaKey||T.ctrlKey)return;if(T.key==="Escape"&&a){T.preventDefault(),T.stopPropagation(),E();return}let R=F0(i,g,T.key,T.shiftKey);R&&(T.preventDefault(),T.stopPropagation(),b(),w(R))}),o.append(y),y});n.append(o);function m(g,y,T){g.setAttribute("x1",String(y.x)),g.setAttribute("y1",String(y.y)),g.setAttribute("x2",String(T.x)),g.setAttribute("y2",String(T.y))}function p(){let g=Wh(i,r,s);l.setAttribute("viewBox",`0 0 ${r} ${s}`),m(d,g.start,g.end),[g.start,g.end].forEach((L,P)=>{m(h[P],L,O0(L,g.handles[P])),f[P].setAttribute("cx",String(L.x)),f[P].setAttribute("cy",String(L.y)),f[P].setAttribute("r","2.5");let D=_[P];D.style.left=`${g.handles[P].x/r*100}%`,D.style.top=`${g.handles[P].y/s*100}%`,D.disabled=!e.onChange,D.setAttribute("aria-label",`B\xE9zier handle ${P+1}: X ${i[P*2]}, Y ${i[P*2+1]}`)}),o.setAttribute("role",e.onChange?"group":"img");let{start:y,end:T,handles:[R,I]}=g;u.setAttribute("d",`M ${y.x} ${y.y} C ${R.x} ${R.y}, ${I.x} ${I.y}, ${T.x} ${T.y}`)}function M(){r=o.clientWidth||r,s=o.clientHeight||s,p()}function w(g){g.every((y,T)=>y===i[T])||(i=g,p(),e.onChange?.([...i]))}function v(g){!a||g.pointerId!==a.id||w(Xs(a.value,a.handle,(g.clientX-a.x)*a.ratioX,(g.clientY-a.y)*a.ratioY,a.scale))}function b(){if(!a)return;let{id:g,handle:y}=a;a=void 0,delete _[y].dataset.dragging,_[y].hasPointerCapture(g)&&_[y].releasePointerCapture(g)}function E(){if(!a)return;let g=a.value;b(),w(g)}let A=new ResizeObserver(M);return A.observe(o),M(),{update(g){let y=td(g.easing.ease);(!g.onChange||y.some((T,R)=>T!==i[R]))&&b(),e=g,i=y,p()},destroy(){b(),A.disconnect(),o.remove()}}}function V0(n,t){let e=Ki("svg",{viewBox:"0 0 256 140",class:"dialkit-spring-viz",role:"img","aria-label":"Spring response curve"});for(let s=1;s<4;s++)e.append(Ki("line",{x1:s*64,y1:0,x2:s*64,y2:140,stroke:"var(--dial-surface-active)"}),Ki("line",{x1:0,y1:s*35,x2:256,y2:s*35,stroke:"var(--dial-surface-active)"}));e.append(Ki("line",{x1:0,y1:70,x2:256,y2:70,stroke:"var(--dial-border-hover)","stroke-dasharray":"4,4"}));let i=Ki("path",{fill:"none",stroke:"var(--dial-text-label)","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"});e.append(i),n.append(e);function r({spring:s,isSimpleMode:a}){let o=of(a?{type:"spring",visualDuration:s.visualDuration??.3,bounce:s.bounce??.2}:{type:"spring",stiffness:s.stiffness??400,damping:s.damping??17,mass:s.mass??1}),l=Array.from({length:101},(h,u)=>lf(u/50,o)),c=Math.min(...l),d=Math.max(...l)-c||1;i.setAttribute("d",l.map((h,u)=>`${u?"L":"M"} ${u*2.56} ${140-((h-c)/d*84+28)}`).join(" "))}return r(t),{update:r,destroy(){e.remove()}}}function ff(n,t,e=!1){let i=t,r=fo(n,{title:i.label}),s=Bt("div");Object.assign(s.style,{display:"flex",flexDirection:"column",gap:"6px"}),r.body.append(s);let a,o=[],l=()=>{},c={easing:i.value.type==="easing"?i.value:{type:"easing",duration:.3,ease:[1,-.4,.5,1]},simple:i.value.type==="spring"&&i.value.visualDuration!==void 0?i.value:{type:"spring",visualDuration:.3,bounce:.2},advanced:i.value.type==="spring"&&i.value.stiffness!==void 0?i.value:{type:"spring",stiffness:200,damping:25,mass:1}},d=()=>e?jt.getSpringMode(i.panelId,i.path):jt.getTransitionMode(i.panelId,i.path);function h(){let f=d();f==="easing"&&i.value.type==="easing"&&(c.easing=i.value),f!=="easing"&&i.value.type==="spring"&&(c[f]=i.value),a!==f&&(a=f,u()),r.update({title:i.label}),l()}function u(){o.forEach(M=>M.destroy()),o=[],s.replaceChildren();let f=[],x=M=>i.onChange(M);if(a==="easing"){let M=()=>({easing:c.easing,onChange:v=>x({...c.easing,ease:v})}),w=z0(s,M());o.push(w),f.push(()=>w.update(M()))}else{let M=()=>({spring:c[a],isSimpleMode:a==="simple"}),w=V0(s,M());o.push(w),f.push(()=>w.update(M()))}let _=Bt("div","dialkit-labeled-control");_.append(Bt("span","dialkit-labeled-control-label","Type")),s.append(_);let m=cf(_,{options:[...e?[]:[{value:"easing",label:"Easing"}],{value:"simple",label:"Time"},{value:"advanced",label:"Physics"}],value:a,onChange(M){let w={...c[M]};e?jt.updateSpringMode(i.panelId,i.path,M):jt.updateTransitionMode(i.panelId,i.path,M),i.onChange(w)}});o.push(m);function p(M,w,v,b,E,A,g=!1){let y=()=>{let R=c[a],I=g?i.durationControl:void 0;return{label:M,value:I?.value??R[w]??v,min:I?.min??b,max:I?.max??E,step:I?.step??A,unit:g?"s":void 0,onChange:I?.onChange??(L=>{let P={...c[a],[w]:L};a==="simple"?(delete P.stiffness,delete P.damping,delete P.mass):a==="advanced"&&(delete P.visualDuration,delete P.bounce),x(P)})}},T=uf(s,y());o.push(T),f.push(()=>T.update(y()))}if(a==="easing"){let M=Bt("div","dialkit-labeled-control");M.append(Bt("span","dialkit-labeled-control-label","Ease"));let w=Bt("input","dialkit-text-input");w.setAttribute("aria-label","B\xE9zier coordinates"),w.spellcheck=!1,M.append(w),s.append(M);let v=()=>{let b=N0(w.value);b&&x({...c.easing,ease:b}),w.value=Yc(c.easing.ease)};w.addEventListener("blur",v),w.addEventListener("keydown",b=>{b.key==="Escape"&&(w.value=Yc(c.easing.ease)),(b.key==="Escape"||b.key==="Enter")&&(b.preventDefault(),w.blur()),b.stopPropagation()}),f.push(()=>{document.activeElement!==w&&(w.value=Yc(c.easing.ease))})}else a==="simple"?(e&&!i.hideDuration&&p("Duration","visualDuration",.3,.1,1,.05,!0),p("Bounce","bounce",.2,0,1,.05)):(p("Stiffness","stiffness",400,1,1e3,10),p("Damping","damping",17,1,100,1),p("Mass","mass",1,.1,10,.1));!e&&!i.hideDuration&&a!=="advanced"&&p("Duration",a==="easing"?"duration":"visualDuration",.3,.1,a==="easing"?2:1,.05,!0),l=()=>f.forEach(M=>M())}return h(),{update(f){i=f,h()},destroy(){o.forEach(f=>f.destroy()),r.destroy()}}}function H0(n,t){let e=r=>({...r,value:r.spring,onChange:s=>r.onChange(s)}),i=ff(n,e(t),!0);return{update(r){i.update(e(r))},destroy:i.destroy}}var Xh=0,Zc,pf=null,ed=new Set;function G0(n){return ed.add(n),n(pf),()=>{ed.delete(n)}}function Kc(n){pf=n,ed.forEach(t=>t(n))}function W0(){Xh++===0&&(Zc=X0());let n=!1;return{destroy(){n||(n=!0,--Xh===0&&(Zc?.(),Zc=void 0))}}}function X0(){let n=new Set,t,e=!1,i,r=0,s=(...f)=>{for(let x of n){let _=jt.resolveShortcutTarget(x,t);if(_?.control.type==="slider"&&f.includes(_.control.shortcut?.interaction??"scroll"))return _}return null},a=()=>{e=!1,i=void 0,r=0},o=f=>{if(lo())return;if(t=Vs(f),f.key.startsWith("Arrow")&&n.size){let p=s("scroll","drag","move");if(p){f.preventDefault(),qc(p.panelId,p.path,p.control,Xc(p.control,p.control.shortcut),["ArrowRight","ArrowUp"].includes(f.key)?1:-1);return}}let x=f.key.toLowerCase(),_=n.has(x);n.add(x);let m=jt.resolveShortcutTarget(x,t);m&&(Kc(m),!_&&m.control.type==="toggle"&&jt.updateValue(m.panelId,m.path,!jt.getValue(m.panelId,m.path))),_||(i=void 0,r=0)},l=f=>{n.delete(f.key.toLowerCase()),t=Vs(f),a(),Kc([...n].map(x=>jt.resolveShortcutTarget(x,t)).find(Boolean)??null)},c=f=>{if(lo())return;t=Vs(f);let x=s("scroll")??jt.resolveScrollOnlyTargets().find(_=>_.control.type==="slider");x&&(f.preventDefault(),qc(x.panelId,x.path,x.control,Xc(x.control,x.control.shortcut),f.deltaY>0?-1:1))},d=f=>{f.button!==0||lo()||(t=Vs(f),s("drag")&&(e=!0,i=f.clientX,r=0,f.preventDefault()))},h=f=>{if(lo())return;t=Vs(f);let x=s(e?"drag":"move");if(!x)return;if(i===void 0){i=f.clientX;return}r+=f.clientX-i,i=f.clientX;let _=Math.trunc(r/Gh);_&&(r-=_*Gh,qc(x.panelId,x.path,x.control,Xc(x.control,x.control.shortcut),_))},u=()=>{n.clear(),a(),Kc(null)};return window.addEventListener("keydown",o),window.addEventListener("keyup",l),window.addEventListener("wheel",c,{passive:!1}),window.addEventListener("mousedown",d),window.addEventListener("mousemove",h),window.addEventListener("mouseup",a),window.addEventListener("blur",u),()=>{window.removeEventListener("keydown",o),window.removeEventListener("keyup",l),window.removeEventListener("wheel",c),window.removeEventListener("mousedown",d),window.removeEventListener("mousemove",h),window.removeEventListener("mouseup",a),window.removeEventListener("blur",u),u()}}function q0(n,t){let e=t,i=null,r="",s=[];function a(c,d){for(let u of c){let f=function(p,M){let w=p(d,M());s.push({update:()=>w.update(M()),destroy:w.destroy})};var h=f;let x=()=>e.values[u.path],_=p=>jt.updateValue(e.panelId,u.path,p),m=()=>({shortcut:u.shortcut,shortcutActive:i?.panelId===e.panelId&&i?.path===u.path});switch(u.type){case"folder":{let p=fo(d,{title:u.label,defaultOpen:u.defaultOpen});s.push({update(){},destroy:p.destroy}),a(u.children??[],p.body);break}case"slider":f(uf,()=>({label:u.label,value:x(),min:u.min,max:u.max,step:u.step,onChange:_,...m()}));break;case"toggle":f(P0,()=>({label:u.label,checked:x(),onChange:_,...m()}));break;case"text":f(I0,()=>({label:u.label,value:x(),placeholder:u.placeholder,onChange:_}));break;case"select":f(D0,()=>({label:u.label,value:x(),options:u.options??[],onChange:_}));break;case"color":f(h0,()=>({label:u.label,value:x(),onChange:_}));break;case"image":f(m0,()=>({label:u.label,value:x(),options:u.options,onChange:_}));break;case"pad":f(x0,()=>({...u.pad,label:u.label,value:x(),onChange:_}));break;case"spring":f(H0,()=>({panelId:e.panelId,path:u.path,label:u.label,spring:x(),onChange:_}));break;case"transition":f(ff,()=>({panelId:e.panelId,path:u.path,label:u.label,value:x(),durationControl:e.transitionDuration,onChange:_}));break;case"action":{let p=Bt("button","dialkit-button",u.label);p.addEventListener("click",()=>jt.triggerAction(e.panelId,u.path)),d.append(p),s.push({update(){},destroy(){p.remove()}});break}}}}function o(){let c=JSON.stringify([e.panelId,e.controls]);r!==c?(s.forEach(d=>d.destroy()),s=[],r=c,a(e.controls,n)):s.forEach(d=>d.update())}let l=G0(c=>{i=c,s.forEach(d=>d.update())});return o(),{update(c){e=c,o()},destroy(){l(),s.forEach(c=>c.destroy()),s=[]}}}function $0(n,t,e="createDialKit"){let i,r=!1,s=()=>({panelId:t,presets:jt.getPresets(t),activePresetId:jt.getActivePresetId(t)}),a=U0(n,s()),o=af("Copy parameters",[oo.board,oo.body],async()=>{try{await navigator.clipboard.writeText(e0(e,jt.getPanel(t)?.name??"",jt.getValues(t)))}catch{return}r||(o.replaceChildren(bn(tf)),clearTimeout(i),i=setTimeout(()=>o.replaceChildren(bn([oo.board,oo.body])),1500))});o.classList.add("dialkit-toolbar-primary"),n.append(o);let l=jt.subscribe(t,()=>a.update(s()));return{destroy(){r=!0,clearTimeout(i),l(),a.destroy(),o.remove()}}}function mf(n={}){let t=Bt("div","dialkit-root"),e=Bt("div","dialkit-panel");t.append(e);let i=n.mode==="inline";t.dataset.mode=e.dataset.mode=i?"inline":"popover",t.dataset.theme=n.theme??"system";let r=n.position??"top-right";e.dataset.position=r;let s=null,a,o=()=>{e.dataset.originX=jh(r,s),e.dataset.originY=Qh(r,s)};o();let l=i||(n.defaultOpen??!0),c=l,d="",h=[],u,f=!1,x=g=>{c!==g&&(c=g,n.onOpenChange?.(g))};function _(g){l=g,u?.update({title:"DialKit",open:g,isRoot:!0,inline:i,onOpenChange:_}),x(g)}function m(g){if(!Gc.getTimelines().length)return;let y=af("Toggle timeline",["M3 5h18v14H3z","M7 9h10M7 13h6"],()=>Wc.toggle());g.append(y);let T=()=>y.setAttribute("aria-pressed",String(Wc.getVisible())),R=Wc.subscribe(T);T(),h.push({destroy(){R(),y.remove()}})}function p(g,y,T){jt.initPanelOpen(g.id,T?i||(n.defaultOpen??!0):!0);let R=()=>({title:jt.getPanel(g.id)?.name??g.name,open:jt.getPanelOpen(g.id),isRoot:T,isSection:!T,inline:T&&i,onOpenChange:G=>{jt.setPanelOpen(g.id,G),T&&x(G)}}),I=fo(y,R()),L=I.toolbar,P=$0(L,g.id);T&&m(L);let D=()=>({panelId:g.id,controls:jt.getPanel(g.id)?.controls??[],values:jt.getValues(g.id)}),V=q0(I.body,D()),B=()=>{I.update(R()),V.update(D())},K=jt.subscribe(g.id,B);h.push({destroy(){K(),P.destroy(),V.destroy(),I.destroy()}})}function M(){if(f)return;let g=jt.getPanels("panel"),y=Gc.getTimelines();t.style.display=g.length||y.length?"":"none";let T=JSON.stringify([g.map(I=>[I.id,I.name,I.controls]),y.length>0]);if(T===d||(d=T,h.forEach(I=>I.destroy()),h=[],e.replaceChildren(),u=void 0,!g.length&&!y.length))return;let R=Bt("div","dialkit-panel-wrapper");e.append(R),e.dataset.multiple=String(g.length>1),g.length===1?p(g[0],R,!0):(u=fo(R,{title:"DialKit",open:l,isRoot:!0,inline:i,onOpenChange:_}),h.push(u),m(u.toolbar),g.forEach(I=>p(I,u.body,!1)),g.length||u.body.append(Bt("div","dialkit-timeline-toolkit-only","Timeline")))}let w=()=>{if(!a)return;let g=a;a=void 0,t0(g.handle,g.id),g.moved&&jg(g.handle)};i||(e.addEventListener("pointerdown",g=>{if(g.button!==0)return;let y=$g(g.target,e);y&&(g.preventDefault(),a={start:Yg(g.clientX,g.clientY,e),handle:y,id:g.pointerId,moved:!1},Qg(y,g.pointerId))}),e.addEventListener("pointermove",g=>{!a||a.id!==g.pointerId||!a.moved&&!Kg(a.start,g.clientX,g.clientY)||(a.moved=!0,s=Zg(a.start,g.clientX,g.clientY),delete e.dataset.position,Object.assign(e.style,{left:`${s.x}px`,top:`${s.y}px`,right:"auto",bottom:"auto"}),o())}),e.addEventListener("pointerup",w),e.addEventListener("pointercancel",w),e.addEventListener("lostpointercapture",w)),n.productionEnabled!==!1&&(n.target??document.body).append(t);let v=n.productionEnabled!==!1?W0():void 0,b=n.productionEnabled!==!1?jt.subscribeGlobal(M):()=>{},E=n.productionEnabled!==!1?Gc.subscribeGlobal(M):()=>{},A=jt.subscribePanelOpen((g,y)=>{if(f)return;let T=jt.getPanels("panel");T.some(R=>R.id===g)&&(T.length>1&&y?_(!0):T.length===1&&x(y),!y&&!i&&s&&(r=Jg(r,s),s=null,e.style.cssText="",e.dataset.position=r,o()))});return n.productionEnabled!==!1&&M(),{element:t,destroy(){f||(f=!0,w(),b(),E(),A(),v?.destroy(),h.forEach(g=>g.destroy()),t.remove())}}}var Bf=0,zd=1,zf=2;var Ma=1,Vf=2,fs=3,Qn=0,xi=1,Li=2,fn=0,ps=1,Vd=2,Hd=3,Gd=4,Hf=5;var Er=100,Gf=101,Wf=102,Xf=103,qf=104,$f=200,Yf=201,Zf=202,Kf=203,Wd=204,Xd=205,Jf=206,jf=207,Qf=208,tp=209,ep=210,ip=211,np=212,rp=213,sp=214,Fo=0,Oo=1,Bo=2,as=3,zo=4,Vo=5,Ho=6,Go=7,qd=0,ap=1,op=2,nn=0,$d=1,Yd=2,Zd=3,Kd=4,Jd=5,jd=6,Qd=7;var tu=300,tr=301,Tr=302,Sl=303,Ml=304,wa=306,Wo=1e3,cn=1001,Xo=1002,$e=1003,lp=1004;var Ea=1005;var Ve=1006,wl=1007;var er=1008;var Di=1009,eu=1010,iu=1011,ms=1012,El=1013,rn=1014,sn=1015,an=1016,Tl=1017,Al=1018,gs=1020,nu=35902,ru=35899,su=1021,au=1022,Xi=1023,dn=1026,ir=1027,ou=1028,Cl=1029,nr=1030,Rl=1031;var Pl=1033,Ta=33776,Aa=33777,Ca=33778,Ra=33779,Il=35840,kl=35841,Ll=35842,Dl=35843,Ul=36196,Nl=37492,Fl=37496,Ol=37488,Bl=37489,Pa=37490,zl=37491,Vl=37808,Hl=37809,Gl=37810,Wl=37811,Xl=37812,ql=37813,$l=37814,Yl=37815,Zl=37816,Kl=37817,Jl=37818,jl=37819,Ql=37820,tc=37821,ec=36492,ic=36494,nc=36495,rc=36283,sc=36284,Ia=36285,ac=36286;var ia=2300,qo=2301,Uo=2302,Dd=2303,Ud=2400,Nd=2401,Fd=2402;var cp=3200;var lu=0,dp=1,Rn="",pi="srgb",na="srgb-linear",ra="linear",ge="srgb";var No=7680;var up=519,hp=512,fp=513,pp=514,oc=515,mp=516,gp=517,lc=518,xp=519,_p=35044;var cu="300 es",tn=2e3,sa=2001;function Y0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Z0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function aa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function vp(){let n=aa("canvas");return n.style.display="block",n}var gf={},os=null;function du(...n){let t="THREE."+n.shift();os?os("log",t,...n):console.log(t,...n)}function yp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Xt(...n){n=yp(n);let t="THREE."+n.shift();if(os)os("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Yt(...n){n=yp(n);let t="THREE."+n.shift();if(os)os("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function br(...n){let t=n.join(" ");t in gf||(gf[t]=!0,Xt(...n))}function bp(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var Sp={[Fo]:Oo,[Bo]:Ho,[zo]:Go,[as]:Vo,[Oo]:Fo,[Ho]:Bo,[Go]:zo,[Vo]:as},un=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},ii=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xf=1234567,js=Math.PI/180,ls=180/Math.PI;function xs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ii[n&255]+ii[n>>8&255]+ii[n>>16&255]+ii[n>>24&255]+"-"+ii[t&255]+ii[t>>8&255]+"-"+ii[t>>16&15|64]+ii[t>>24&255]+"-"+ii[e&63|128]+ii[e>>8&255]+"-"+ii[e>>16&255]+ii[e>>24&255]+ii[i&255]+ii[i>>8&255]+ii[i>>16&255]+ii[i>>24&255]).toLowerCase()}function se(n,t,e){return Math.max(t,Math.min(e,n))}function uu(n,t){return(n%t+t)%t}function K0(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function J0(n,t,e){return n!==t?(e-n)/(t-n):0}function Qs(n,t,e){return(1-e)*n+e*t}function j0(n,t,e,i){return Qs(n,t,1-Math.exp(-e*i))}function Q0(n,t=1){return t-Math.abs(uu(n,t*2)-t)}function tx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function ex(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function ix(n,t){return n+Math.floor(Math.random()*(t-n+1))}function nx(n,t){return n+Math.random()*(t-n)}function rx(n){return n*(.5-Math.random())}function sx(n){n!==void 0&&(xf=n);let t=xf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ax(n){return n*js}function ox(n){return n*ls}function lx(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function cx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function dx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ux(n,t,e,i,r){let s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+i)/2),d=a((t+i)/2),h=s((t-i)/2),u=a((t-i)/2),f=s((i-t)/2),x=a((i-t)/2);switch(r){case"XYX":n.set(o*d,l*h,l*u,o*c);break;case"YZY":n.set(l*u,o*d,l*h,o*c);break;case"ZXZ":n.set(l*h,l*u,o*d,o*c);break;case"XZX":n.set(o*d,l*x,l*f,o*c);break;case"YXY":n.set(l*f,o*d,l*x,o*c);break;case"ZYZ":n.set(l*x,l*f,o*d,o*c);break;default:Xt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function rs(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function fi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var on={DEG2RAD:js,RAD2DEG:ls,generateUUID:xs,clamp:se,euclideanModulo:uu,mapLinear:K0,inverseLerp:J0,lerp:Qs,damp:j0,pingpong:Q0,smoothstep:tx,smootherstep:ex,randInt:ix,randFloat:nx,randFloatSpread:rx,seededRandom:sx,degToRad:ax,radToDeg:ox,isPowerOfTwo:lx,ceilPowerOfTwo:cx,floorPowerOfTwo:dx,setQuaternionFromProperEuler:ux,normalize:fi,denormalize:rs},xu=class xu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*r+t.x,this.y=s*r+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xu.prototype.isVector2=!0;var Wt=xu,hn=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,a,o){let l=i[r+0],c=i[r+1],d=i[r+2],h=i[r+3],u=s[a+0],f=s[a+1],x=s[a+2],_=s[a+3];if(h!==_||l!==u||c!==f||d!==x){let m=l*u+c*f+d*x+h*_;m<0&&(u=-u,f=-f,x=-x,_=-_,m=-m);let p=1-o;if(m<.9995){let M=Math.acos(m),w=Math.sin(M);p=Math.sin(p*M)/w,o=Math.sin(o*M)/w,l=l*p+u*o,c=c*p+f*o,d=d*p+x*o,h=h*p+_*o}else{l=l*p+u*o,c=c*p+f*o,d=d*p+x*o,h=h*p+_*o;let M=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=M,c*=M,d*=M,h*=M}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],d=i[r+3],h=s[a],u=s[a+1],f=s[a+2],x=s[a+3];return t[e]=o*x+d*h+l*f-c*u,t[e+1]=l*x+d*u+c*h-o*f,t[e+2]=c*x+d*f+o*u-l*h,t[e+3]=d*x-o*h-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(r/2),h=o(s/2),u=l(i/2),f=l(r/2),x=l(s/2);switch(a){case"XYZ":this._x=u*d*h+c*f*x,this._y=c*f*h-u*d*x,this._z=c*d*x+u*f*h,this._w=c*d*h-u*f*x;break;case"YXZ":this._x=u*d*h+c*f*x,this._y=c*f*h-u*d*x,this._z=c*d*x-u*f*h,this._w=c*d*h+u*f*x;break;case"ZXY":this._x=u*d*h-c*f*x,this._y=c*f*h+u*d*x,this._z=c*d*x+u*f*h,this._w=c*d*h-u*f*x;break;case"ZYX":this._x=u*d*h-c*f*x,this._y=c*f*h+u*d*x,this._z=c*d*x-u*f*h,this._w=c*d*h+u*f*x;break;case"YZX":this._x=u*d*h+c*f*x,this._y=c*f*h+u*d*x,this._z=c*d*x-u*f*h,this._w=c*d*h-u*f*x;break;case"XZY":this._x=u*d*h-c*f*x,this._y=c*f*h-u*d*x,this._z=c*d*x+u*f*h,this._w=c*d*h+u*f*x;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],d=e[6],h=e[10],u=i+o+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(i>o&&i>h){let f=2*Math.sqrt(1+i-o-h);this._w=(d-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-i-h);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+d)/f}else{let f=2*Math.sqrt(1+h-i-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=i*d+a*o+r*c-s*l,this._y=r*d+a*l+s*o-i*c,this._z=s*d+a*c+i*l-r*o,this._w=a*d-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_u=class _u{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_f.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_f.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*i),d=2*(o*e-s*r),h=2*(s*i-a*e);return this.x=e+l*c+a*h-o*d,this.y=i+l*d+o*c-s*h,this.z=r+l*h+s*d-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ud.copy(this).projectOnVector(t),this.sub(ud)}reflect(t){return this.sub(ud.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};_u.prototype.isVector3=!0;var O=_u,ud=new O,_f=new hn,vu=class vu{constructor(t,e,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,l,c)}set(t,e,i,r,s,a,o,l,c){let d=this.elements;return d[0]=t,d[1]=r,d[2]=o,d[3]=e,d[4]=s,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],h=i[7],u=i[2],f=i[5],x=i[8],_=r[0],m=r[3],p=r[6],M=r[1],w=r[4],v=r[7],b=r[2],E=r[5],A=r[8];return s[0]=a*_+o*M+l*b,s[3]=a*m+o*w+l*E,s[6]=a*p+o*v+l*A,s[1]=c*_+d*M+h*b,s[4]=c*m+d*w+h*E,s[7]=c*p+d*v+h*A,s[2]=u*_+f*M+x*b,s[5]=u*m+f*w+x*E,s[8]=u*p+f*v+x*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*a*d-e*o*c-i*s*d+i*o*l+r*s*c-r*a*l}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],h=d*a-o*c,u=o*l-d*s,f=c*s-a*l,x=e*h+i*u+r*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=h*_,t[1]=(r*c-d*i)*_,t[2]=(o*i-r*a)*_,t[3]=u*_,t[4]=(d*e-r*l)*_,t[5]=(r*s-o*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return br("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hd.makeScale(t,e)),this}rotate(t){return br("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hd.makeRotation(-t)),this}translate(t,e){return br("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};vu.prototype.isMatrix3=!0;var Qt=vu,hd=new Qt,vf=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yf=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hx(){let n={enabled:!0,workingColorSpace:na,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ge&&(r.r=An(r.r),r.g=An(r.g),r.b=An(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ge&&(r.r=ss(r.r),r.g=ss(r.g),r.b=ss(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Rn?ra:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return br("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return br("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[na]:{primaries:t,whitePoint:i,transfer:ra,toXYZ:vf,fromXYZ:yf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pi},outputColorSpaceConfig:{drawingBufferColorSpace:pi}},[pi]:{primaries:t,whitePoint:i,transfer:ge,toXYZ:vf,fromXYZ:yf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pi}}}),n}var oe=hx();function An(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ss(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Xr,$o=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Xr===void 0&&(Xr=aa("canvas")),Xr.width=t.width,Xr.height=t.height;let r=Xr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Xr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=aa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=An(s[a]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(An(e[i]/255)*255):e[i]=An(e[i]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},fx=0,cs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=xs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(fd(r[a].image)):s.push(fd(r[a]))}else s=fd(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function fd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?$o.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var px=0,pd=new O,mi=class n extends un{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=cn,r=cn,s=Ve,a=er,o=Xi,l=Di,c=n.DEFAULT_ANISOTROPY,d=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=xs(),this.name="",this.source=new cs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(pd).x}get height(){return this.source.getSize(pd).y}get depth(){return this.source.getSize(pd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wo:t.x=t.x-Math.floor(t.x);break;case cn:t.x=t.x<0?0:1;break;case Xo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wo:t.y=t.y-Math.floor(t.y);break;case cn:t.y=t.y<0?0:1;break;case Xo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mi.DEFAULT_IMAGE=null;mi.DEFAULT_MAPPING=tu;mi.DEFAULT_ANISOTROPY=1;var yu=class yu{constructor(t=0,e=0,i=0,r=1){this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,l=t.elements,c=l[0],d=l[4],h=l[8],u=l[1],f=l[5],x=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+_)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,v=(f+1)/2,b=(p+1)/2,E=(d+u)/4,A=(h+_)/4,g=(x+m)/4;return w>v&&w>b?w<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(w),r=E/i,s=A/i):v>b?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=E/r,s=g/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=A/s,r=g/s),this.set(i,r,s,e),this}let M=Math.sqrt((m-x)*(m-x)+(h-_)*(h-_)+(u-d)*(u-d));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(h-_)/M,this.z=(u-d)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};yu.prototype.isVector4=!0;var Ie=yu,Yo=class extends un{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];let r={width:t,height:e,depth:i.depth},s=new mi(r),a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ve,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new cs(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Si=class extends Yo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},oa=class extends mi{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=$e,this.minFilter=$e,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zo=class extends mi{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=$e,this.minFilter=$e,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var bl=class bl{constructor(t,e,i,r,s,a,o,l,c,d,h,u,f,x,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,l,c,d,h,u,f,x,_,m)}set(t,e,i,r,s,a,o,l,c,d,h,u,f,x,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=d,p[10]=h,p[14]=u,p[3]=f,p[7]=x,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,r=1/qr.setFromMatrixColumn(t,0).length(),s=1/qr.setFromMatrixColumn(t,1).length(),a=1/qr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),d=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let u=a*d,f=a*h,x=o*d,_=o*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=f+x*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=x+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*d,f=l*h,x=c*d,_=c*h;e[0]=u+_*o,e[4]=x*o-f,e[8]=a*c,e[1]=a*h,e[5]=a*d,e[9]=-o,e[2]=f*o-x,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*d,f=l*h,x=c*d,_=c*h;e[0]=u-_*o,e[4]=-a*h,e[8]=x+f*o,e[1]=f+x*o,e[5]=a*d,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*d,f=a*h,x=o*d,_=o*h;e[0]=l*d,e[4]=x*c-f,e[8]=u*c+_,e[1]=l*h,e[5]=_*c+u,e[9]=f*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,x=o*l,_=o*c;e[0]=l*d,e[4]=_-u*h,e[8]=x*h+f,e[1]=h,e[5]=a*d,e[9]=-o*d,e[2]=-c*d,e[6]=f*h+x,e[10]=u-_*h}else if(t.order==="XZY"){let u=a*l,f=a*c,x=o*l,_=o*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=u*h+_,e[5]=a*d,e[9]=f*h-x,e[2]=x*h-f,e[6]=o*d,e[10]=_*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mx,t,gx)}lookAt(t,e,i){let r=this.elements;return Pi.subVectors(t,e),Pi.lengthSq()===0&&(Pi.z=1),Pi.normalize(),zn.crossVectors(i,Pi),zn.lengthSq()===0&&(Math.abs(i.z)===1?Pi.x+=1e-4:Pi.z+=1e-4,Pi.normalize(),zn.crossVectors(i,Pi)),zn.normalize(),go.crossVectors(Pi,zn),r[0]=zn.x,r[4]=go.x,r[8]=Pi.x,r[1]=zn.y,r[5]=go.y,r[9]=Pi.y,r[2]=zn.z,r[6]=go.z,r[10]=Pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],h=i[5],u=i[9],f=i[13],x=i[2],_=i[6],m=i[10],p=i[14],M=i[3],w=i[7],v=i[11],b=i[15],E=r[0],A=r[4],g=r[8],y=r[12],T=r[1],R=r[5],I=r[9],L=r[13],P=r[2],D=r[6],V=r[10],B=r[14],K=r[3],G=r[7],Z=r[11],nt=r[15];return s[0]=a*E+o*T+l*P+c*K,s[4]=a*A+o*R+l*D+c*G,s[8]=a*g+o*I+l*V+c*Z,s[12]=a*y+o*L+l*B+c*nt,s[1]=d*E+h*T+u*P+f*K,s[5]=d*A+h*R+u*D+f*G,s[9]=d*g+h*I+u*V+f*Z,s[13]=d*y+h*L+u*B+f*nt,s[2]=x*E+_*T+m*P+p*K,s[6]=x*A+_*R+m*D+p*G,s[10]=x*g+_*I+m*V+p*Z,s[14]=x*y+_*L+m*B+p*nt,s[3]=M*E+w*T+v*P+b*K,s[7]=M*A+w*R+v*D+b*G,s[11]=M*g+w*I+v*V+b*Z,s[15]=M*y+w*L+v*B+b*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],d=t[2],h=t[6],u=t[10],f=t[14],x=t[3],_=t[7],m=t[11],p=t[15],M=l*f-c*u,w=o*f-c*h,v=o*u-l*h,b=a*f-c*d,E=a*u-l*d,A=a*h-o*d;return e*(_*M-m*w+p*v)-i*(x*M-m*b+p*E)+r*(x*w-_*b+p*A)-s*(x*v-_*E+m*A)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],d=t[10];return e*(a*d-o*c)-i*(s*d-o*l)+r*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],h=t[9],u=t[10],f=t[11],x=t[12],_=t[13],m=t[14],p=t[15],M=e*o-i*a,w=e*l-r*a,v=e*c-s*a,b=i*l-r*o,E=i*c-s*o,A=r*c-s*l,g=d*_-h*x,y=d*m-u*x,T=d*p-f*x,R=h*m-u*_,I=h*p-f*_,L=u*p-f*m,P=M*L-w*I+v*R+b*T-E*y+A*g;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/P;return t[0]=(o*L-l*I+c*R)*D,t[1]=(r*I-i*L-s*R)*D,t[2]=(_*A-m*E+p*b)*D,t[3]=(u*E-h*A-f*b)*D,t[4]=(l*T-a*L-c*y)*D,t[5]=(e*L-r*T+s*y)*D,t[6]=(m*v-x*A-p*w)*D,t[7]=(d*A-u*v+f*w)*D,t[8]=(a*I-o*T+c*g)*D,t[9]=(i*T-e*I-s*g)*D,t[10]=(x*E-_*v+p*M)*D,t[11]=(h*v-d*E-f*M)*D,t[12]=(o*y-a*R-l*g)*D,t[13]=(e*R-i*y+r*g)*D,t[14]=(_*w-x*b-m*M)*D,t[15]=(d*b-h*w+u*M)*D,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,c=s*a,d=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,d*o+i,d*l-r*a,0,c*l-r*o,d*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,a){return this.set(1,i,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,d=a+a,h=o+o,u=s*c,f=s*d,x=s*h,_=a*d,m=a*h,p=o*h,M=l*c,w=l*d,v=l*h,b=i.x,E=i.y,A=i.z;return r[0]=(1-(_+p))*b,r[1]=(f+v)*b,r[2]=(x-w)*b,r[3]=0,r[4]=(f-v)*E,r[5]=(1-(u+p))*E,r[6]=(m+M)*E,r[7]=0,r[8]=(x+w)*A,r[9]=(m-M)*A,r[10]=(1-(u+_))*A,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let a=qr.set(r[0],r[1],r[2]).length(),o=qr.set(r[4],r[5],r[6]).length(),l=qr.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Ji.copy(this);let c=1/a,d=1/o,h=1/l;return Ji.elements[0]*=c,Ji.elements[1]*=c,Ji.elements[2]*=c,Ji.elements[4]*=d,Ji.elements[5]*=d,Ji.elements[6]*=d,Ji.elements[8]*=h,Ji.elements[9]*=h,Ji.elements[10]*=h,e.setFromRotationMatrix(Ji),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,r,s,a,o=tn,l=!1){let c=this.elements,d=2*s/(e-t),h=2*s/(i-r),u=(e+t)/(e-t),f=(i+r)/(i-r),x,_;if(l)x=s/(a-s),_=a*s/(a-s);else if(o===tn)x=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===sa)x=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,a,o=tn,l=!1){let c=this.elements,d=2/(e-t),h=2/(i-r),u=-(e+t)/(e-t),f=-(i+r)/(i-r),x,_;if(l)x=1/(a-s),_=a/(a-s);else if(o===tn)x=-2/(a-s),_=-(a+s)/(a-s);else if(o===sa)x=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};bl.prototype.isMatrix4=!0;var Ue=bl,qr=new O,Ji=new Ue,mx=new O(0,0,0),gx=new O(1,1,1),zn=new O,go=new O,Pi=new O,bf=new Ue,Sf=new hn,qn=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],d=r[9],h=r[2],u=r[6],f=r[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,f),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return bf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sf.setFromEuler(this),this.setFromQuaternion(Sf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var la=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xx=0,Mf=new O,$r=new hn,Sn=new Ue,xo=new O,Ys=new O,_x=new O,vx=new hn,wf=new O(1,0,0),Ef=new O(0,1,0),Tf=new O(0,0,1),Af={type:"added"},yx={type:"removed"},Yr={type:"childadded",child:null},md={type:"childremoved",child:null},Vi=class n extends un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new O,e=new qn,i=new hn,r=new O(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Qt}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $r.setFromAxisAngle(t,e),this.quaternion.multiply($r),this}rotateOnWorldAxis(t,e){return $r.setFromAxisAngle(t,e),this.quaternion.premultiply($r),this}rotateX(t){return this.rotateOnAxis(wf,t)}rotateY(t){return this.rotateOnAxis(Ef,t)}rotateZ(t){return this.rotateOnAxis(Tf,t)}translateOnAxis(t,e){return Mf.copy(t).applyQuaternion(this.quaternion),this.position.add(Mf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wf,t)}translateY(t){return this.translateOnAxis(Ef,t)}translateZ(t){return this.translateOnAxis(Tf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?xo.copy(t):xo.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(Ys,xo,this.up):Sn.lookAt(xo,Ys,this.up),this.quaternion.setFromRotationMatrix(Sn),r&&(Sn.extractRotation(r.matrixWorld),$r.setFromRotationMatrix(Sn),this.quaternion.premultiply($r.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Af),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yx),md.child=t,this.dispatchEvent(md),md.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Sn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Af),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,t,_x),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,vx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*r,s[13]+=i-s[1]*e-s[5]*i-s[9]*r,s[14]+=r-s[2]*e-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),d=a(t.images),h=a(t.shapes),u=a(t.skeletons),f=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=r,i;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Vi.DEFAULT_UP=new O(0,1,0);Vi.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ae=class extends Vi{constructor(){super(),this.isGroup=!0,this.type="Group"}},bx={type:"move"},ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,x=.005;c.inputState.pinching&&u>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bx)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ae;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Mp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},_o={h:0,s:0,l:0};function gd(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var le=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=oe.workingColorSpace){if(t=uu(t,1),e=se(e,0,1),i=se(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=gd(a,s,t+1/3),this.g=gd(a,s,t),this.b=gd(a,s,t-1/3)}return oe.colorSpaceToWorking(this,r),this}setStyle(t,e=pi){function i(s){s!==void 0&&parseFloat(s)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pi){let i=Mp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=An(t.r),this.g=An(t.g),this.b=An(t.b),this}copyLinearToSRGB(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pi){return oe.workingToColorSpace(ni.copy(this),t),Math.round(se(ni.r*255,0,255))*65536+Math.round(se(ni.g*255,0,255))*256+Math.round(se(ni.b*255,0,255))}getHexString(t=pi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(ni.copy(this),e);let i=ni.r,r=ni.g,s=ni.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=d<=.5?h/(a+o):h/(2-a-o),a){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(ni.copy(this),e),t.r=ni.r,t.g=ni.g,t.b=ni.b,t}getStyle(t=pi){oe.workingToColorSpace(ni.copy(this),t);let e=ni.r,i=ni.g,r=ni.b;return t!==pi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Vn),this.setHSL(Vn.h+t,Vn.s+e,Vn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Vn),t.getHSL(_o);let i=Qs(Vn.h,_o.h,e),r=Qs(Vn.s,_o.s,e),s=Qs(Vn.l,_o.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ni=new le;le.NAMES=Mp;var ca=class extends Vi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ji=new O,Mn=new O,xd=new O,wn=new O,Zr=new O,Kr=new O,Cf=new O,_d=new O,vd=new O,yd=new O,bd=new Ie,Sd=new Ie,Md=new Ie,Xn=class n{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),ji.subVectors(t,e),r.cross(ji);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){ji.subVectors(r,e),Mn.subVectors(i,e),xd.subVectors(t,e);let a=ji.dot(ji),o=ji.dot(Mn),l=ji.dot(xd),c=Mn.dot(Mn),d=Mn.dot(xd),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;let u=1/h,f=(c*l-o*d)*u,x=(a*d-o*l)*u;return s.set(1-f-x,x,f)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,wn)===null?!1:wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(t,e,i,r,s,a,o,l){return this.getBarycoord(t,e,i,r,wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,wn.x),l.addScaledVector(a,wn.y),l.addScaledVector(o,wn.z),l)}static getInterpolatedAttribute(t,e,i,r,s,a){return bd.setScalar(0),Sd.setScalar(0),Md.setScalar(0),bd.fromBufferAttribute(t,e),Sd.fromBufferAttribute(t,i),Md.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(bd,s.x),a.addScaledVector(Sd,s.y),a.addScaledVector(Md,s.z),a}static isFrontFacing(t,e,i,r){return ji.subVectors(i,e),Mn.subVectors(t,e),ji.cross(Mn).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ji.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),ji.cross(Mn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,a,o;Zr.subVectors(r,i),Kr.subVectors(s,i),_d.subVectors(t,i);let l=Zr.dot(_d),c=Kr.dot(_d);if(l<=0&&c<=0)return e.copy(i);vd.subVectors(t,r);let d=Zr.dot(vd),h=Kr.dot(vd);if(d>=0&&h<=d)return e.copy(r);let u=l*h-d*c;if(u<=0&&l>=0&&d<=0)return a=l/(l-d),e.copy(i).addScaledVector(Zr,a);yd.subVectors(t,s);let f=Zr.dot(yd),x=Kr.dot(yd);if(x>=0&&f<=x)return e.copy(s);let _=f*c-l*x;if(_<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(i).addScaledVector(Kr,o);let m=d*x-f*h;if(m<=0&&h-d>=0&&f-x>=0)return Cf.subVectors(s,r),o=(h-d)/(h-d+(f-x)),e.copy(r).addScaledVector(Cf,o);let p=1/(m+_+u);return a=_*p,o=u*p,e.copy(i).addScaledVector(Zr,a).addScaledVector(Kr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$n=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Qi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Qi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Qi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Qi):Qi.fromBufferAttribute(s,a),Qi.applyMatrix4(t.matrixWorld),this.expandByPoint(Qi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),vo.copy(i.boundingBox)),vo.applyMatrix4(t.matrixWorld),this.union(vo)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qi),Qi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zs),yo.subVectors(this.max,Zs),Jr.subVectors(t.a,Zs),jr.subVectors(t.b,Zs),Qr.subVectors(t.c,Zs),Hn.subVectors(jr,Jr),Gn.subVectors(Qr,jr),xr.subVectors(Jr,Qr);let e=[0,-Hn.z,Hn.y,0,-Gn.z,Gn.y,0,-xr.z,xr.y,Hn.z,0,-Hn.x,Gn.z,0,-Gn.x,xr.z,0,-xr.x,-Hn.y,Hn.x,0,-Gn.y,Gn.x,0,-xr.y,xr.x,0];return!wd(e,Jr,jr,Qr,yo)||(e=[1,0,0,0,1,0,0,0,1],!wd(e,Jr,jr,Qr,yo))?!1:(bo.crossVectors(Hn,Gn),e=[bo.x,bo.y,bo.z],wd(e,Jr,jr,Qr,yo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},En=[new O,new O,new O,new O,new O,new O,new O,new O],Qi=new O,vo=new $n,Jr=new O,jr=new O,Qr=new O,Hn=new O,Gn=new O,xr=new O,Zs=new O,yo=new O,bo=new O,_r=new O;function wd(n,t,e,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){_r.fromArray(n,s);let o=r.x*Math.abs(_r.x)+r.y*Math.abs(_r.y)+r.z*Math.abs(_r.z),l=t.dot(_r),c=e.dot(_r),d=i.dot(_r);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var ze=new O,So=new Wt,Sx=0,zi=class extends un{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=_p,this.updateRanges=[],this.gpuType=sn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)So.fromBufferAttribute(this,e),So.applyMatrix3(t),this.setXY(e,So.x,So.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=rs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=fi(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=rs(e,this.array)),e}setX(t,e){return this.normalized&&(e=fi(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=rs(e,this.array)),e}setY(t,e){return this.normalized&&(e=fi(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=rs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fi(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=rs(e,this.array)),e}setW(t,e){return this.normalized&&(e=fi(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=fi(e,this.array),i=fi(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=fi(e,this.array),i=fi(i,this.array),r=fi(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=fi(e,this.array),i=fi(i,this.array),r=fi(r,this.array),s=fi(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var da=class extends zi{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ua=class extends zi{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ve=class extends zi{constructor(t,e,i){super(new Float32Array(t),e,i)}},Mx=new $n,Ks=new O,Ed=new O,us=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Mx.setFromPoints(t).getCenter(i);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ks.subVectors(t,this.center);let e=Ks.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Ks,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ed.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ks.copy(t.center).add(Ed)),this.expandByPoint(Ks.copy(t.center).sub(Ed))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},wx=0,Bi=new Ue,Td=new Vi,ts=new O,Ii=new $n,Js=new $n,qe=new O,Ke=class n extends un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wx++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Y0(t)?ua:da)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Qt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Bi.makeRotationFromQuaternion(t),this.applyMatrix4(Bi),this}rotateX(t){return Bi.makeRotationX(t),this.applyMatrix4(Bi),this}rotateY(t){return Bi.makeRotationY(t),this.applyMatrix4(Bi),this}rotateZ(t){return Bi.makeRotationZ(t),this.applyMatrix4(Bi),this}translate(t,e,i){return Bi.makeTranslation(t,e,i),this.applyMatrix4(Bi),this}scale(t,e,i){return Bi.makeScale(t,e,i),this.applyMatrix4(Bi),this}lookAt(t){return Td.lookAt(t),Td.updateMatrix(),this.applyMatrix4(Td.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ve(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];Ii.setFromBufferAttribute(s),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,Ii.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(Ii.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];Js.setFromBufferAttribute(o),this.morphTargetsRelative?(qe.addVectors(Ii.min,Js.min),Ii.expandByPoint(qe),qe.addVectors(Ii.max,Js.max),Ii.expandByPoint(qe)):(Ii.expandByPoint(Js.min),Ii.expandByPoint(Js.max))}Ii.getCenter(i);let r=0;for(let s=0,a=t.count;s<a;s++)qe.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(qe));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)qe.fromBufferAttribute(o,c),l&&(ts.fromBufferAttribute(t,c),qe.add(ts)),r=Math.max(r,i.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new zi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let g=0;g<i.count;g++)o[g]=new O,l[g]=new O;let c=new O,d=new O,h=new O,u=new Wt,f=new Wt,x=new Wt,_=new O,m=new O;function p(g,y,T){c.fromBufferAttribute(i,g),d.fromBufferAttribute(i,y),h.fromBufferAttribute(i,T),u.fromBufferAttribute(s,g),f.fromBufferAttribute(s,y),x.fromBufferAttribute(s,T),d.sub(c),h.sub(c),f.sub(u),x.sub(u);let R=1/(f.x*x.y-x.x*f.y);isFinite(R)&&(_.copy(d).multiplyScalar(x.y).addScaledVector(h,-f.y).multiplyScalar(R),m.copy(h).multiplyScalar(f.x).addScaledVector(d,-x.x).multiplyScalar(R),o[g].add(_),o[y].add(_),o[T].add(_),l[g].add(m),l[y].add(m),l[T].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let g=0,y=M.length;g<y;++g){let T=M[g],R=T.start,I=T.count;for(let L=R,P=R+I;L<P;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let w=new O,v=new O,b=new O,E=new O;function A(g){b.fromBufferAttribute(r,g),E.copy(b);let y=o[g];w.copy(y),w.sub(b.multiplyScalar(b.dot(y))).normalize(),v.crossVectors(E,y);let R=v.dot(l[g])<0?-1:1;a.setXYZW(g,w.x,w.y,w.z,R)}for(let g=0,y=M.length;g<y;++g){let T=M[g],R=T.start,I=T.count;for(let L=R,P=R+I;L<P;L+=3)A(t.getX(L+0)),A(t.getX(L+1)),A(t.getX(L+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new zi(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let r=new O,s=new O,a=new O,o=new O,l=new O,c=new O,d=new O,h=new O;if(t)for(let u=0,f=t.count;u<f;u+=3){let x=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);r.fromBufferAttribute(e,x),s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),d.subVectors(a,s),h.subVectors(r,s),d.cross(h),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(d),l.add(d),c.add(d),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)r.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),d.subVectors(a,s),h.subVectors(r,s),d.cross(h),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(o,l){let c=o.array,d=o.itemSize,h=o.normalized,u=new c.constructor(l.length*d),f=0,x=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*d;for(let p=0;p<d;p++)u[x++]=c[f++]}return new zi(u,d,h)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=t(l,i);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let d=0,h=c.length;d<h;d++){let u=c[d],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){let f=c[h];d.push(f.toJSON(t.data))}d.length>0&&(r[l]=d,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let c in r){let d=r[c];this.setAttribute(c,d.clone(e))}let s=t.morphAttributes;for(let c in s){let d=[],h=s[c];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,d=a.length;c<d;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ad=new O,Ex=new O,Tx=new Qt,bi=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=Ad.subVectors(i,e).cross(Ex.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let r=t.delta(Ad),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Tx.getNormalMatrix(t),r=this.coplanarPoint(Ad).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ax=0,Sr=class extends un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=ps,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wd,this.blendDst=Xd,this.blendEquation=Er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=up,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=No,this.stencilZFail=No,this.stencilZPass=No,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=r(t.textures),a=r(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new le().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new bi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Wt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Wt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Tn=new O,Cd=new O,Mo=new O,wo=new O,Ko=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Tn.copy(this.origin).addScaledVector(this.direction,e),Tn.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Cd.copy(t).add(e).multiplyScalar(.5),Mo.copy(e).sub(t).normalize(),wo.copy(this.origin).sub(Cd);let s=t.distanceTo(e)*.5,a=-this.direction.dot(Mo),o=wo.dot(this.direction),l=-wo.dot(Mo),c=wo.lengthSq(),d=Math.abs(1-a*a),h,u,f,x;if(d>0)if(h=a*l-o,u=a*o-l,x=s*d,h>=0)if(u>=-x)if(u<=x){let _=1/d;h*=_,u*=_,f=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=s,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+c;else u=-s,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+c;else u<=-x?(h=Math.max(0,-(-a*s+o)),u=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+u*(u+2*l)+c):u<=x?(h=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(h=Math.max(0,-(a*s+o)),u=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+u*(u+2*l)+c);else u=a>0?-s:s,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Cd).addScaledVector(Mo,u),f}intersectSphere(t,e){if(t.radius<0)return null;Tn.subVectors(t.center,this.origin);let i=Tn.dot(this.direction),r=Tn.dot(Tn)-i*i,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,a,o,l,c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,r=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,r=(t.min.x-u.x)*c),d>=0?(s=(t.min.y-u.y)*d,a=(t.max.y-u.y)*d):(s=(t.max.y-u.y)*d,a=(t.min.y-u.y)*d),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Tn)!==null}intersectTriangle(t,e,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,h=t.x-a.x,u=t.y-a.y,f=t.z-a.z,x=e.x-a.x,_=e.y-a.y,m=e.z-a.z,p=i.x-a.x,M=i.y-a.y,w=i.z-a.z,v=Math.abs(l),b=Math.abs(c),E=Math.abs(d),A,g,y,T,R,I,L,P,D,V,B,K;if(v>=b&&v>=E?(y=l,I=h,D=x,K=p,l>=0?(A=c,g=d,T=u,R=f,L=_,P=m,V=M,B=w):(A=d,g=c,T=f,R=u,L=m,P=_,V=w,B=M)):b>=E?(y=c,I=u,D=_,K=M,c>=0?(A=d,g=l,T=f,R=h,L=m,P=x,V=w,B=p):(A=l,g=d,T=h,R=f,L=x,P=m,V=p,B=w)):(y=d,I=f,D=m,K=w,d>=0?(A=l,g=c,T=h,R=u,L=x,P=_,V=p,B=M):(A=c,g=l,T=u,R=h,L=_,P=x,V=M,B=p)),y===0)return null;let G=A/y,Z=g/y,nt=1/y,Mt=T-G*I,wt=R-Z*I,lt=L-G*D,gt=P-Z*D,Rt=V-G*K,H=B-Z*K,et=Rt*gt-H*lt,ft=Mt*H-wt*Rt,qt=lt*wt-gt*Mt;if(r){if(et<0||ft<0||qt<0)return null}else if((et<0||ft<0||qt<0)&&(et>0||ft>0||qt>0))return null;let rt=et+ft+qt;if(rt===0)return null;let At=nt*(et*I+ft*D+qt*K);return(rt>0?At<0:At>0)?null:this.at(At/rt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oe=class extends Sr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=qd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Rf=new Ue,vr=new Ko,Eo=new us,Pf=new O,To=new O,Ao=new O,Co=new O,Rd=new O,Ro=new O,If=new O,Po=new O,Zt=class extends Vi{constructor(t=new Ke,e=new Oe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){Ro.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let d=o[l],h=s[l];d!==0&&(Rd.fromBufferAttribute(h,t),a?Ro.addScaledVector(Rd,d):Ro.addScaledVector(Rd.sub(e),d))}e.add(Ro)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Eo.copy(i.boundingSphere),Eo.applyMatrix4(s),vr.copy(t.ray).recast(t.near),!(Eo.containsPoint(vr.origin)===!1&&(vr.intersectSphere(Eo,Pf)===null||vr.origin.distanceToSquared(Pf)>(t.far-t.near)**2))&&(Rf.copy(s).invert(),vr.copy(t.ray).applyMatrix4(Rf),!(i.boundingBox!==null&&vr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,vr)))}_computeIntersections(t,e,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=u.length;x<_;x++){let m=u[x],p=a[m.materialIndex],M=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,b=w;v<b;v+=3){let E=o.getX(v),A=o.getX(v+1),g=o.getX(v+2);r=Io(this,p,t,i,c,d,h,E,A,g),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let x=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=x,p=_;m<p;m+=3){let M=o.getX(m),w=o.getX(m+1),v=o.getX(m+2);r=Io(this,a,t,i,c,d,h,M,w,v),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,_=u.length;x<_;x++){let m=u[x],p=a[m.materialIndex],M=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,b=w;v<b;v+=3){let E=v,A=v+1,g=v+2;r=Io(this,p,t,i,c,d,h,E,A,g),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let x=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=x,p=_;m<p;m+=3){let M=m,w=m+1,v=m+2;r=Io(this,a,t,i,c,d,h,M,w,v),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function Cx(n,t,e,i,r,s,a,o){let l;if(t.side===xi?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,t.side===Qn,o),l===null)return null;Po.copy(o),Po.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Po);return c<e.near||c>e.far?null:{distance:c,point:Po.clone(),object:n}}function Io(n,t,e,i,r,s,a,o,l,c){n.getVertexPosition(o,To),n.getVertexPosition(l,Ao),n.getVertexPosition(c,Co);let d=Cx(n,t,e,i,To,Ao,Co,If);if(d){let h=new O;Xn.getBarycoord(If,To,Ao,Co,h),r&&(d.uv=Xn.getInterpolatedAttribute(r,o,l,c,h,new Wt)),s&&(d.uv1=Xn.getInterpolatedAttribute(s,o,l,c,h,new Wt)),a&&(d.normal=Xn.getInterpolatedAttribute(a,o,l,c,h,new O),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new O,materialIndex:0};Xn.getNormal(To,Ao,Co,u.normal),d.face=u,d.barycoord=h}return d}var Jo=class extends mi{constructor(t=null,e=1,i=1,r,s,a,o,l,c=$e,d=$e,h,u){super(null,a,o,l,c,d,r,s,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yr=new us,Rx=new Wt(.5,.5),ko=new O,ha=class{constructor(t=new bi,e=new bi,i=new bi,r=new bi,s=new bi,a=new bi){this.planes=[t,e,i,r,s,a]}set(t,e,i,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=tn,i=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],d=s[4],h=s[5],u=s[6],f=s[7],x=s[8],_=s[9],m=s[10],p=s[11],M=s[12],w=s[13],v=s[14],b=s[15];if(r[0].setComponents(c-a,f-d,p-x,b-M).normalize(),r[1].setComponents(c+a,f+d,p+x,b+M).normalize(),r[2].setComponents(c+o,f+h,p+_,b+w).normalize(),r[3].setComponents(c-o,f-h,p-_,b-w).normalize(),i)r[4].setComponents(l,u,m,v).normalize(),r[5].setComponents(c-l,f-u,p-m,b-v).normalize();else if(r[4].setComponents(c-l,f-u,p-m,b-v).normalize(),e===tn)r[5].setComponents(c+l,f+u,p+m,b+v).normalize();else if(e===sa)r[5].setComponents(l,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yr)}intersectsSprite(t){yr.center.set(0,0,0);let e=Rx.distanceTo(t.center);return yr.radius=.7071067811865476+e,yr.applyMatrix4(t.matrixWorld),this.intersectsSphere(yr)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(ko.x=r.normal.x>0?t.max.x:t.min.x,ko.y=r.normal.y>0?t.max.y:t.min.y,ko.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(ko)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var fa=class extends mi{constructor(t=[],e=tr,i,r,s,a,o,l,c,d){super(t,e,i,r,s,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Mr=class extends mi{constructor(t,e,i,r,s,a,o,l,c){super(t,e,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yn=class extends mi{constructor(t,e,i=rn,r,s,a,o=$e,l=$e,c,d=dn,h=1){if(d!==dn&&d!==ir)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,r,s,a,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},jo=class extends Yn{constructor(t,e=rn,i=tr,r,s,a=$e,o=$e,l,c=dn){let d={width:t,height:t,depth:1},h=[d,d,d,d,d,d];super(t,t,e,i,r,s,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},pa=class extends mi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},en=class n extends Ke{constructor(t=1,e=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],d=[],h=[],u=0,f=0;x("z","y","x",-1,-1,i,e,t,a,s,0),x("z","y","x",1,-1,i,e,-t,a,s,1),x("x","z","y",1,1,t,i,e,r,a,2),x("x","z","y",1,-1,t,i,-e,r,a,3),x("x","y","z",1,-1,t,e,i,r,s,4),x("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(d,3)),this.setAttribute("uv",new ve(h,2));function x(_,m,p,M,w,v,b,E,A,g,y){let T=v/A,R=b/g,I=v/2,L=b/2,P=E/2,D=A+1,V=g+1,B=0,K=0,G=new O;for(let Z=0;Z<V;Z++){let nt=Z*R-L;for(let Mt=0;Mt<D;Mt++){let wt=Mt*T-I;G[_]=wt*M,G[m]=nt*w,G[p]=P,c.push(G.x,G.y,G.z),G[_]=0,G[m]=0,G[p]=E>0?1:-1,d.push(G.x,G.y,G.z),h.push(Mt/A),h.push(1-Z/g),B+=1}}for(let Z=0;Z<g;Z++)for(let nt=0;nt<A;nt++){let Mt=u+nt+D*Z,wt=u+nt+D*(Z+1),lt=u+(nt+1)+D*(Z+1),gt=u+(nt+1)+D*Z;l.push(Mt,wt,gt),l.push(wt,lt,gt),K+=6}o.addGroup(f,K,y),f+=K,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Zn=class n extends Ke{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let s=[],a=[],o=[],l=[],c=new O,d=new Wt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){let f=i+h/e*r;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[u]/t+1)/2,d.y=(a[u+1]/t+1)/2,l.push(d.x,d.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ve(a,3)),this.setAttribute("normal",new ve(o,3)),this.setAttribute("uv",new ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Hi=class n extends Ke{constructor(t=1,e=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let d=[],h=[],u=[],f=[],x=0,_=[],m=i/2,p=0;M(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(d),this.setAttribute("position",new ve(h,3)),this.setAttribute("normal",new ve(u,3)),this.setAttribute("uv",new ve(f,2));function M(){let v=new O,b=new O,E=0,A=(e-t)/i;for(let g=0;g<=s;g++){let y=[],T=g/s,R=T*(e-t)+t;for(let I=0;I<=r;I++){let L=I/r,P=L*l+o,D=Math.sin(P),V=Math.cos(P);b.x=R*D,b.y=-T*i+m,b.z=R*V,h.push(b.x,b.y,b.z),v.set(D,A,V).normalize(),u.push(v.x,v.y,v.z),f.push(L,1-T),y.push(x++)}_.push(y)}for(let g=0;g<r;g++)for(let y=0;y<s;y++){let T=_[y][g],R=_[y+1][g],I=_[y+1][g+1],L=_[y][g+1];(t>0||y!==0)&&(d.push(T,R,L),E+=3),(e>0||y!==s-1)&&(d.push(R,I,L),E+=3)}c.addGroup(p,E,0),p+=E}function w(v){let b=x,E=new Wt,A=new O,g=0,y=v===!0?t:e,T=v===!0?1:-1;for(let I=1;I<=r;I++)h.push(0,m*T,0),u.push(0,T,0),f.push(.5,.5),x++;let R=x;for(let I=0;I<=r;I++){let P=I/r*l+o,D=Math.cos(P),V=Math.sin(P);A.x=y*V,A.y=m*T,A.z=y*D,h.push(A.x,A.y,A.z),u.push(0,T,0),E.x=D*.5+.5,E.y=V*.5*T+.5,f.push(E.x,E.y),x++}for(let I=0;I<r;I++){let L=b+I,P=R+I;v===!0?d.push(P,P+1,L):d.push(P+1,P,L),g+=3}c.addGroup(p,g,v===!0?1:2),p+=g}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ma=class n extends Hi{constructor(t=1,e=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Gi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,s=i.length,a;e?a=e:a=t*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let d=i[r],u=i[r+1]-d,f=(a-d)/u;return(r+f)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new Wt:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new O,r=[],s=[],a=[],o=new O,l=new Ue;for(let f=0;f<=t;f++){let x=f/t;r[f]=this.getTangentAt(x,new O)}s[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,d=Math.abs(r[0].x),h=Math.abs(r[0].y),u=Math.abs(r[0].z);d<=c&&(c=d,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(se(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,x))}a[f].crossVectors(r[f],s[f])}if(e===!0){let f=Math.acos(se(s[0].dot(s[t]),-1,1));f/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(f=-f);for(let x=1;x<=t;x++)s[x].applyMatrix4(l.makeRotationAxis(r[x],f*x)),a[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ga=class extends Gi{constructor(t=0,e=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Wt){let i=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*d-f*h+this.aX,c=u*h+f*d+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Qo=class extends ga{constructor(t,e,i,r,s,a){super(t,e,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function hu(){let n=0,t=0,e=0,i=0;function r(s,a,o,l){n=s,t=o,e=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,d,h){let u=(a-s)/c-(o-s)/(c+d)+(o-a)/d,f=(o-a)/d-(l-a)/(d+h)+(l-o)/h;u*=d,f*=d,r(a,o,u,f)},calc:function(s){let a=s*s,o=a*s;return n+t*s+e*a+i*o}}}var kf=new O,Lf=new O,Pd=new hu,Id=new hu,kd=new hu,hs=class extends Gi{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new O){let i=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,d;this.closed||o>0?c=r[(o-1)%s]:(Lf.subVectors(r[0],r[1]).add(r[0]),c=Lf);let h=r[o%s],u=r[(o+1)%s];if(this.closed||o+2<s?d=r[(o+2)%s]:(kf.subVectors(r[s-1],r[s-2]).add(r[s-1]),d=kf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(d),f);_<1e-4&&(_=1),x<1e-4&&(x=_),m<1e-4&&(m=_),Pd.initNonuniformCatmullRom(c.x,h.x,u.x,d.x,x,_,m),Id.initNonuniformCatmullRom(c.y,h.y,u.y,d.y,x,_,m),kd.initNonuniformCatmullRom(c.z,h.z,u.z,d.z,x,_,m)}else this.curveType==="catmullrom"&&(Pd.initCatmullRom(c.x,h.x,u.x,d.x,this.tension),Id.initCatmullRom(c.y,h.y,u.y,d.y,this.tension),kd.initCatmullRom(c.z,h.z,u.z,d.z,this.tension));return i.set(Pd.calc(l),Id.calc(l),kd.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new O().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Df(n,t,e,i,r){let s=(i-t)*.5,a=(r-e)*.5,o=n*n,l=n*o;return(2*e-2*i+s+a)*l+(-3*e+3*i-2*s-a)*o+s*n+e}function Px(n,t){let e=1-n;return e*e*t}function Ix(n,t){return 2*(1-n)*n*t}function kx(n,t){return n*n*t}function ta(n,t,e,i){return Px(n,t)+Ix(n,e)+kx(n,i)}function Lx(n,t){let e=1-n;return e*e*e*t}function Dx(n,t){let e=1-n;return 3*e*e*n*t}function Ux(n,t){return 3*(1-n)*n*n*t}function Nx(n,t){return n*n*n*t}function ea(n,t,e,i,r){return Lx(n,t)+Dx(n,e)+Ux(n,i)+Nx(n,r)}var tl=class extends Gi{constructor(t=new Wt,e=new Wt,i=new Wt,r=new Wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new Wt){let i=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(ea(t,r.x,s.x,a.x,o.x),ea(t,r.y,s.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},el=class extends Gi{constructor(t=new O,e=new O,i=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new O){let i=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(ea(t,r.x,s.x,a.x,o.x),ea(t,r.y,s.y,a.y,o.y),ea(t,r.z,s.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},il=class extends Gi{constructor(t=new Wt,e=new Wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Wt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nl=class extends Gi{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rl=class extends Gi{constructor(t=new Wt,e=new Wt,i=new Wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Wt){let i=e,r=this.v0,s=this.v1,a=this.v2;return i.set(ta(t,r.x,s.x,a.x),ta(t,r.y,s.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xa=class extends Gi{constructor(t=new O,e=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new O){let i=e,r=this.v0,s=this.v1,a=this.v2;return i.set(ta(t,r.x,s.x,a.x),ta(t,r.y,s.y,a.y),ta(t,r.z,s.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sl=class extends Gi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Wt){let i=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],d=r[a>r.length-2?r.length-1:a+1],h=r[a>r.length-3?r.length-1:a+2];return i.set(Df(o,l.x,c.x,d.x,h.x),Df(o,l.y,c.y,d.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new Wt().fromArray(r))}return this}},Fx=Object.freeze({__proto__:null,ArcCurve:Qo,CatmullRomCurve3:hs,CubicBezierCurve:tl,CubicBezierCurve3:el,EllipseCurve:ga,LineCurve:il,LineCurve3:nl,QuadraticBezierCurve:rl,QuadraticBezierCurve3:xa,SplineCurve:sl});var Cn=class n extends Ke{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(r),c=o+1,d=l+1,h=t/o,u=e/l,f=[],x=[],_=[],m=[];for(let p=0;p<d;p++){let M=p*u-a;for(let w=0;w<c;w++){let v=w*h-s;x.push(v,-M,0),_.push(0,0,1),m.push(w/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let w=M+c*p,v=M+c*(p+1),b=M+1+c*(p+1),E=M+1+c*p;f.push(w,v,E),f.push(v,b,E)}this.setIndex(f),this.setAttribute("position",new ve(x,3)),this.setAttribute("normal",new ve(_,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Wi=class n extends Ke{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,d=[],h=new O,u=new O,f=[],x=[],_=[],m=[];for(let p=0;p<=i;p++){let M=[],w=p/i,v=a+w*o,b=t*Math.cos(v),E=Math.sqrt(t*t-b*b),A=0;p===0&&a===0?A=.5/e:p===i&&l===Math.PI&&(A=-.5/e);for(let g=0;g<=e;g++){let y=g/e,T=r+y*s;h.x=-E*Math.cos(T),h.y=b,h.z=E*Math.sin(T),x.push(h.x,h.y,h.z),u.copy(h).normalize(),_.push(u.x,u.y,u.z),m.push(y+A,1-w),M.push(c++)}d.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){let w=d[p][M+1],v=d[p][M],b=d[p+1][M],E=d[p+1][M+1];(p!==0||a>0)&&f.push(w,v,E),(p!==i-1||l<Math.PI)&&f.push(v,b,E)}this.setIndex(f),this.setAttribute("position",new ve(x,3)),this.setAttribute("normal",new ve(_,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var wr=class n extends Ke{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],d=[],h=[],u=new O,f=new O,x=new O;for(let _=0;_<=i;_++){let m=a+_/i*o;for(let p=0;p<=r;p++){let M=p/r*s;f.x=(t+e*Math.cos(m))*Math.cos(M),f.y=(t+e*Math.cos(m))*Math.sin(M),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),x.subVectors(f,u).normalize(),d.push(x.x,x.y,x.z),h.push(p/r),h.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=r;m++){let p=(r+1)*_+m-1,M=(r+1)*(_-1)+m-1,w=(r+1)*(_-1)+m,v=(r+1)*_+m;l.push(p,M,v),l.push(M,w,v)}this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(d,3)),this.setAttribute("uv",new ve(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var _a=class n extends Ke{constructor(t=new xa(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:r,closed:s};let a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,l=new O,c=new Wt,d=new O,h=[],u=[],f=[],x=[];_(),this.setIndex(x),this.setAttribute("position",new ve(h,3)),this.setAttribute("normal",new ve(u,3)),this.setAttribute("uv",new ve(f,2));function _(){for(let w=0;w<e;w++)m(w);m(s===!1?e:0),M(),p()}function m(w){d=t.getPointAt(w/e,d);let v=a.normals[w],b=a.binormals[w];for(let E=0;E<=r;E++){let A=E/r*Math.PI*2,g=Math.sin(A),y=-Math.cos(A);l.x=y*v.x+g*b.x,l.y=y*v.y+g*b.y,l.z=y*v.z+g*b.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=d.x+i*l.x,o.y=d.y+i*l.y,o.z=d.z+i*l.z,h.push(o.x,o.y,o.z)}}function p(){for(let w=1;w<=e;w++)for(let v=1;v<=r;v++){let b=(r+1)*(w-1)+(v-1),E=(r+1)*w+(v-1),A=(r+1)*w+v,g=(r+1)*(w-1)+v;x.push(b,E,g),x.push(E,A,g)}}function M(){for(let w=0;w<=e;w++)for(let v=0;v<=r;v++)c.x=w/e,c.y=v/r,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Fx[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ar(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];if(Uf(r))r.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone();else if(Array.isArray(r))if(Uf(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();t[e][i]=s}else t[e][i]=r.slice();else t[e][i]=r}}return t}function si(n){let t={};for(let e=0;e<n.length;e++){let i=Ar(n[e]);for(let r in i)t[r]=i[r]}return t}function Uf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ox(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function fu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var wp={clone:Ar,merge:si},Bx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gi=class extends Sr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bx,this.fragmentShader=zx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ar(t.uniforms),this.uniformsGroups=Ox(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let r=t.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=e[r.value]||null;break;case"c":this.uniforms[i].value=new le().setHex(r.value);break;case"v2":this.uniforms[i].value=new Wt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new O().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ie().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Qt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ue().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},al=class extends gi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ol=class extends Sr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ll=class extends Sr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function es(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ld(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Kn=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];i:{t:{let a;e:{n:if(!(t<r)){for(let o=i+2;;){if(r===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=e[++i],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cl=class extends Kn{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ud,endingEnd:Ud}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nd:s=t,o=2*e-i;break;case Fd:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Nd:a=t,l=2*i-e;break;case Fd:a=1,l=i+r[1]-r[0];break;default:a=t-1,l=e}let c=(i-e)*.5,d=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=s*d,this._offsetNext=a*d}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,x=(i-e)/(r-e),_=x*x,m=_*x,p=-u*m+2*u*_-u*x,M=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*x+1,w=(-1-f)*m+(1.5+f)*_+.5*x,v=f*m-f*_;for(let b=0;b!==o;++b)s[b]=p*a[d+b]+M*a[c+b]+w*a[l+b]+v*a[h+b];return s}},dl=class extends Kn{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=(i-e)/(r-e),h=1-d;for(let u=0;u!==o;++u)s[u]=a[c+u]*h+a[l+u]*d;return s}},ul=class extends Kn{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},hl=class extends Kn{interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this.inTangents,h=this.outTangents;if(!d||!h){let x=(i-e)/(r-e),_=1-x;for(let m=0;m!==o;++m)s[m]=a[c+m]*_+a[l+m]*x;return s}let u=o*2,f=t-1;for(let x=0;x!==o;++x){let _=a[c+x],m=a[l+x],p=f*u+x*2,M=h[p],w=h[p+1],v=t*u+x*2,b=d[v],E=d[v+1],A=Hx(i,e,M,b,r);s[x]=Ep(A,_,w,E,m)}return s}};function Ep(n,t,e,i,r){let s=1-n;return s*s*s*t+3*s*s*n*e+3*s*n*n*i+n*n*n*r}function Vx(n,t,e,i,r){let s=1-n;return 3*s*s*(e-t)+6*s*n*(i-e)+3*n*n*(r-i)}function Hx(n,t,e,i,r){let s=(n-t)/(r-t);for(let a=0;a<8;a++){let o=Ep(s,t,e,i,r)-n;if(Math.abs(o)<1e-10)break;let l=Vx(s,t,e,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var ki=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=es(e,this.TimeBufferType),this.values=es(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:es(t.times,Array),values:es(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r),Ld(t.settings)&&(i.settings={inTangents:es(t.settings.inTangents,Array),outTangents:es(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new hl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ia:e=this.InterpolantFactoryMethodDiscrete;break;case qo:e=this.InterpolantFactoryMethodLinear;break;case Uo:e=this.InterpolantFactoryMethodSmooth;break;case Dd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Xt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ia;case this.InterpolantFactoryMethodLinear:return qo;case this.InterpolantFactoryMethodSmooth:return Uo;case this.InterpolantFactoryMethodBezier:return Dd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t;Ld(this.settings)&&(Nf(this.settings.inTangents,t),Nf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Yt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&Z0(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Uo,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],d=t[o+1];if(c!==d&&(o!==1||c!==t[0]))if(r)l=!0;else{let h=o*i,u=h-i,f=h+i;for(let x=0;x!==i;++x){let _=e[h+x];if(_!==e[u+x]||_!==e[f+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[h+f]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,Ld(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Nf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ki.prototype.ValueTypeName="";ki.prototype.TimeBufferType=Float32Array;ki.prototype.ValueBufferType=Float32Array;ki.prototype.DefaultInterpolation=qo;var Jn=class extends ki{constructor(t,e,i){super(t,e,i)}};Jn.prototype.ValueTypeName="bool";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=ia;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends ki{constructor(t,e,i,r){super(t,e,i,r)}};fl.prototype.ValueTypeName="color";var pl=class extends ki{constructor(t,e,i,r){super(t,e,i,r)}};pl.prototype.ValueTypeName="number";var ml=class extends Kn{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(r-e),c=t*o;for(let d=c+o;c!==d;c+=4)hn.slerpFlat(s,0,a,c-o,a,c,l);return s}},va=class extends ki{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new ml(this.times,this.values,this.getValueSize(),t)}};va.prototype.ValueTypeName="quaternion";va.prototype.InterpolantFactoryMethodSmooth=void 0;var jn=class extends ki{constructor(t,e,i){super(t,e,i)}};jn.prototype.ValueTypeName="string";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=ia;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;var gl=class extends ki{constructor(t,e,i,r){super(t,e,i,r)}};gl.prototype.ValueTypeName="vector";var xl=class{constructor(t,e,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,s===!1&&r.onStart!==void 0&&r.onStart(d,a,o),s=!0},this.itemEnd=function(d){a++,r.onProgress!==void 0&&r.onProgress(d,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){let h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=c.length;h<u;h+=2){let f=c[h],x=c[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tp=new xl,_l=class{constructor(t){this.manager=t!==void 0?t:Tp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};_l.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lo=new O,Do=new hn,ln=new O,ya=class extends Vi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Lo,Do,ln),ln.x===1&&ln.y===1&&ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lo,Do,ln.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Lo,Do,ln),ln.x===1&&ln.y===1&&ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lo,Do,ln.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Wn=new O,Ff=new Wt,Of=new Wt,ri=class extends ya{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ls*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ls*2*Math.atan(Math.tan(js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z),Wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z)}getViewSize(t,e){return this.getViewBounds(t,Ff,Of),e.subVectors(Of,Ff)}setViewOffset(t,e,i,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(js*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ba=class extends ya{constructor(t=-1,e=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,a=i+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var is=-90,ns=1,vl=class extends Vi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ri(is,ns,t,e);r.layers=this.layers,this.add(r);let s=new ri(is,ns,t,e);s.layers=this.layers,this.add(s);let a=new ri(is,ns,t,e);a.layers=this.layers,this.add(a);let o=new ri(is,ns,t,e);o.layers=this.layers,this.add(o);let l=new ri(is,ns,t,e);l.layers=this.layers,this.add(l);let c=new ri(is,ns,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===tn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===sa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(h,u,f),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},yl=class extends ri{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},Sa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Gx.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Gx(){this._document.hidden===!1&&this.reset()}var pu="\\[\\]\\.:\\/",Wx=new RegExp("["+pu+"]","g"),mu="[^"+pu+"]",Xx="[^"+pu.replace("\\.","")+"]",qx=/((?:WC+[\/:])*)/.source.replace("WC",mu),$x=/(WCOD+)?/.source.replace("WCOD",Xx),Yx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mu),Zx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mu),Kx=new RegExp("^"+qx+$x+Yx+Zx+"$"),Jx=["material","materials","bones","map"],Od=class{constructor(t,e,i){let r=i||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Te=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wx,"")}static parseTrackName(t){let e=Kx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Jx.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===c){c=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[r];if(a===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=Od;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var YM=new Float32Array(1);var bu=class bu{constructor(t,e,i,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=r,this}};bu.prototype.isMatrix2=!0;var Bd=bu;function gu(n,t,e,i){let r=jx(i);switch(e){case su:return n*t;case ou:return n*t/r.components*r.byteLength;case Cl:return n*t/r.components*r.byteLength;case nr:return n*t*2/r.components*r.byteLength;case Rl:return n*t*2/r.components*r.byteLength;case au:return n*t*3/r.components*r.byteLength;case Xi:return n*t*4/r.components*r.byteLength;case Pl:return n*t*4/r.components*r.byteLength;case Ta:case Aa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ca:case Ra:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case kl:case Dl:return Math.max(n,16)*Math.max(t,8)/4;case Il:case Ll:return Math.max(n,8)*Math.max(t,8)/2;case Ul:case Nl:case Ol:case Bl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Fl:case Pa:case zl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ql:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case $l:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Zl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case jl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ql:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case tc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ec:case ic:case nc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case rc:case sc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ia:case ac:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jx(n){switch(n){case Di:case eu:return{byteLength:1,components:1};case ms:case iu:case an:return{byteLength:2,components:1};case Tl:case Al:return{byteLength:2,components:4};case rn:case El:case sn:return{byteLength:4,components:1};case nu:case ru:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Yp(){let n=null,t=!1,e=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),e(s,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function t_(n){let t=new WeakMap;function e(o,l){let c=o.array,d=o.usage,h=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,d),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let d=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,d);else{h.sort((f,x)=>f.start-x.start);let u=0;for(let f=1;f<h.length;f++){let x=h[u],_=h[f];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++u,h[u]=_)}h.length=u+1;for(let f=0,x=h.length;f<x;f++){let _=h[f];n.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var e_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,n_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,l_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,c_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,d_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,u_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,f_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,p_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,m_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,g_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,x_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,__=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,y_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,b_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,S_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,M_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,w_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,E_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,T_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,A_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,R_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,I_="gl_FragColor = linearToOutputTexel( gl_FragColor );",k_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,L_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,D_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,U_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,N_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,F_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,O_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,B_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,H_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,G_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,X_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,q_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,$_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Y_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Z_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,J_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Q_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,tv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ev=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,iv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nv=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,rv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,av=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ov=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,uv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,_v=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,yv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Ev=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Av=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Iv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Uv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ov=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Bv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,zv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Vv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Gv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Xv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$v=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Kv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ty=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ey=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ry=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ay=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ly=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,cy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,dy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,py=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,my=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,gy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_y=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,yy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,by=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Sy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,My=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ey=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ty=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ay=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ry=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Py=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Iy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ky=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ly=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Dy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ne={alphahash_fragment:e_,alphahash_pars_fragment:i_,alphamap_fragment:n_,alphamap_pars_fragment:r_,alphatest_fragment:s_,alphatest_pars_fragment:a_,aomap_fragment:o_,aomap_pars_fragment:l_,batching_pars_vertex:c_,batching_vertex:d_,begin_vertex:u_,beginnormal_vertex:h_,bsdfs:f_,iridescence_fragment:p_,bumpmap_pars_fragment:m_,clipping_planes_fragment:g_,clipping_planes_pars_fragment:x_,clipping_planes_pars_vertex:__,clipping_planes_vertex:v_,color_fragment:y_,color_pars_fragment:b_,color_pars_vertex:S_,color_vertex:M_,common:w_,cube_uv_reflection_fragment:E_,defaultnormal_vertex:T_,displacementmap_pars_vertex:A_,displacementmap_vertex:C_,emissivemap_fragment:R_,emissivemap_pars_fragment:P_,colorspace_fragment:I_,colorspace_pars_fragment:k_,envmap_fragment:L_,envmap_common_pars_fragment:D_,envmap_pars_fragment:U_,envmap_pars_vertex:N_,envmap_physical_pars_fragment:$_,envmap_vertex:F_,fog_vertex:O_,fog_pars_vertex:B_,fog_fragment:z_,fog_pars_fragment:V_,gradientmap_pars_fragment:H_,lightmap_pars_fragment:G_,lights_lambert_fragment:W_,lights_lambert_pars_fragment:X_,lights_pars_begin:q_,lights_toon_fragment:Y_,lights_toon_pars_fragment:Z_,lights_phong_fragment:K_,lights_phong_pars_fragment:J_,lights_physical_fragment:j_,lights_physical_pars_fragment:Q_,lights_fragment_begin:tv,lights_fragment_maps:ev,lights_fragment_end:iv,lightprobes_pars_fragment:nv,logdepthbuf_fragment:rv,logdepthbuf_pars_fragment:sv,logdepthbuf_pars_vertex:av,logdepthbuf_vertex:ov,map_fragment:lv,map_pars_fragment:cv,map_particle_fragment:dv,map_particle_pars_fragment:uv,metalnessmap_fragment:hv,metalnessmap_pars_fragment:fv,morphinstance_vertex:pv,morphcolor_vertex:mv,morphnormal_vertex:gv,morphtarget_pars_vertex:xv,morphtarget_vertex:_v,normal_fragment_begin:vv,normal_fragment_maps:yv,normal_pars_fragment:bv,normal_pars_vertex:Sv,normal_vertex:Mv,normalmap_pars_fragment:wv,clearcoat_normal_fragment_begin:Ev,clearcoat_normal_fragment_maps:Tv,clearcoat_pars_fragment:Av,iridescence_pars_fragment:Cv,opaque_fragment:Rv,packing:Pv,premultiplied_alpha_fragment:Iv,project_vertex:kv,dithering_fragment:Lv,dithering_pars_fragment:Dv,roughnessmap_fragment:Uv,roughnessmap_pars_fragment:Nv,shadowmap_pars_fragment:Fv,shadowmap_pars_vertex:Ov,shadowmap_vertex:Bv,shadowmask_pars_fragment:zv,skinbase_vertex:Vv,skinning_pars_vertex:Hv,skinning_vertex:Gv,skinnormal_vertex:Wv,specularmap_fragment:Xv,specularmap_pars_fragment:qv,tonemapping_fragment:$v,tonemapping_pars_fragment:Yv,transmission_fragment:Zv,transmission_pars_fragment:Kv,uv_pars_fragment:Jv,uv_pars_vertex:jv,uv_vertex:Qv,worldpos_vertex:ty,background_vert:ey,background_frag:iy,backgroundCube_vert:ny,backgroundCube_frag:ry,cube_vert:sy,cube_frag:ay,depth_vert:oy,depth_frag:ly,distance_vert:cy,distance_frag:dy,equirect_vert:uy,equirect_frag:hy,linedashed_vert:fy,linedashed_frag:py,meshbasic_vert:my,meshbasic_frag:gy,meshlambert_vert:xy,meshlambert_frag:_y,meshmatcap_vert:vy,meshmatcap_frag:yy,meshnormal_vert:by,meshnormal_frag:Sy,meshphong_vert:My,meshphong_frag:wy,meshphysical_vert:Ey,meshphysical_frag:Ty,meshtoon_vert:Ay,meshtoon_frag:Cy,points_vert:Ry,points_frag:Py,shadow_vert:Iy,shadow_frag:ky,sprite_vert:Ly,sprite_frag:Dy},St={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new O},probesMax:{value:new O},probesResolution:{value:new O}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},mn={basic:{uniforms:si([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:si([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new le(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:si([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:si([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:si([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new le(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:si([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:si([St.points,St.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:si([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:si([St.common,St.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:si([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:si([St.sprite,St.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:si([St.common,St.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:si([St.lights,St.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};mn.physical={uniforms:si([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var cc={r:0,b:0,g:0},Uy=new Ue,Zp=new Qt;Zp.set(-1,0,0,0,1,0,0,0,1);function Ny(n,t,e,i,r,s){let a=new le(0),o=r===!0?0:1,l,c,d=null,h=0,u=null;function f(M){let w=M.isScene===!0?M.background:null;if(w&&w.isTexture){let v=M.backgroundBlurriness>0;w=t.get(w,v)}return w}function x(M){let w=!1,v=f(M);v===null?m(a,o):v&&v.isColor&&(m(v,1),w=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(M,w){let v=f(w);v&&(v.isCubeTexture||v.mapping===wa)?(c===void 0&&(c=new Zt(new en(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:Ar(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Uy.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zp),c.material.toneMapped=oe.getTransfer(v.colorSpace)!==ge,(d!==v||h!==v.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,d=v,h=v.version,u=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Zt(new Cn(2,2),new gi({name:"BackgroundMaterial",uniforms:Ar(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=oe.getTransfer(v.colorSpace)!==ge,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||h!==v.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,d=v,h=v.version,u=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,w){M.getRGB(cc,fu(n)),e.buffers.color.setClear(cc.r,cc.g,cc.b,w,s)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,w=1){a.set(M),o=w,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:x,addToRenderList:_,dispose:p}}function Fy(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null),s=r,a=!1;function o(R,I,L,P,D){let V=!1,B=h(R,P,L,I);s!==B&&(s=B,c(s.object)),V=f(R,P,L,D),V&&x(R,P,L,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,v(R,I,L,P),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return n.createVertexArray()}function c(R){return n.bindVertexArray(R)}function d(R){return n.deleteVertexArray(R)}function h(R,I,L,P){let D=P.wireframe===!0,V=i[I.id];V===void 0&&(V={},i[I.id]=V);let B=R.isInstancedMesh===!0?R.id:0,K=V[B];K===void 0&&(K={},V[B]=K);let G=K[L.id];G===void 0&&(G={},K[L.id]=G);let Z=G[D];return Z===void 0&&(Z=u(l()),G[D]=Z),Z}function u(R){let I=[],L=[],P=[];for(let D=0;D<e;D++)I[D]=0,L[D]=0,P[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:P,object:R,attributes:{},index:null}}function f(R,I,L,P){let D=s.attributes,V=I.attributes,B=0,K=L.getAttributes();for(let G in K)if(K[G].location>=0){let nt=D[G],Mt=V[G];if(Mt===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(Mt=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(Mt=R.instanceColor)),nt===void 0||nt.attribute!==Mt||Mt&&nt.data!==Mt.data)return!0;B++}return s.attributesNum!==B||s.index!==P}function x(R,I,L,P){let D={},V=I.attributes,B=0,K=L.getAttributes();for(let G in K)if(K[G].location>=0){let nt=V[G];nt===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(nt=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(nt=R.instanceColor));let Mt={};Mt.attribute=nt,nt&&nt.data&&(Mt.data=nt.data),D[G]=Mt,B++}s.attributes=D,s.attributesNum=B,s.index=P}function _(){let R=s.newAttributes;for(let I=0,L=R.length;I<L;I++)R[I]=0}function m(R){p(R,0)}function p(R,I){let L=s.newAttributes,P=s.enabledAttributes,D=s.attributeDivisors;L[R]=1,P[R]===0&&(n.enableVertexAttribArray(R),P[R]=1),D[R]!==I&&(n.vertexAttribDivisor(R,I),D[R]=I)}function M(){let R=s.newAttributes,I=s.enabledAttributes;for(let L=0,P=I.length;L<P;L++)I[L]!==R[L]&&(n.disableVertexAttribArray(L),I[L]=0)}function w(R,I,L,P,D,V,B){B===!0?n.vertexAttribIPointer(R,I,L,D,V):n.vertexAttribPointer(R,I,L,P,D,V)}function v(R,I,L,P){_();let D=P.attributes,V=L.getAttributes(),B=I.defaultAttributeValues;for(let K in V){let G=V[K];if(G.location>=0){let Z=D[K];if(Z===void 0&&(K==="instanceMatrix"&&R.instanceMatrix&&(Z=R.instanceMatrix),K==="instanceColor"&&R.instanceColor&&(Z=R.instanceColor)),Z!==void 0){let nt=Z.normalized,Mt=Z.itemSize,wt=t.get(Z);if(wt===void 0)continue;let lt=wt.buffer,gt=wt.type,Rt=wt.bytesPerElement,H=gt===n.INT||gt===n.UNSIGNED_INT||Z.gpuType===El;if(Z.isInterleavedBufferAttribute){let et=Z.data,ft=et.stride,qt=Z.offset;if(et.isInstancedInterleavedBuffer){for(let rt=0;rt<G.locationSize;rt++)p(G.location+rt,et.meshPerAttribute);R.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let rt=0;rt<G.locationSize;rt++)m(G.location+rt);n.bindBuffer(n.ARRAY_BUFFER,lt);for(let rt=0;rt<G.locationSize;rt++)w(G.location+rt,Mt/G.locationSize,gt,nt,ft*Rt,(qt+Mt/G.locationSize*rt)*Rt,H)}else{if(Z.isInstancedBufferAttribute){for(let et=0;et<G.locationSize;et++)p(G.location+et,Z.meshPerAttribute);R.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let et=0;et<G.locationSize;et++)m(G.location+et);n.bindBuffer(n.ARRAY_BUFFER,lt);for(let et=0;et<G.locationSize;et++)w(G.location+et,Mt/G.locationSize,gt,nt,Mt*Rt,Mt/G.locationSize*et*Rt,H)}}else if(B!==void 0){let nt=B[K];if(nt!==void 0)switch(nt.length){case 2:n.vertexAttrib2fv(G.location,nt);break;case 3:n.vertexAttrib3fv(G.location,nt);break;case 4:n.vertexAttrib4fv(G.location,nt);break;default:n.vertexAttrib1fv(G.location,nt)}}}}M()}function b(){y();for(let R in i){let I=i[R];for(let L in I){let P=I[L];for(let D in P){let V=P[D];for(let B in V)d(V[B].object),delete V[B];delete P[D]}}delete i[R]}}function E(R){if(i[R.id]===void 0)return;let I=i[R.id];for(let L in I){let P=I[L];for(let D in P){let V=P[D];for(let B in V)d(V[B].object),delete V[B];delete P[D]}}delete i[R.id]}function A(R){for(let I in i){let L=i[I];for(let P in L){let D=L[P];if(D[R.id]===void 0)continue;let V=D[R.id];for(let B in V)d(V[B].object),delete V[B];delete D[R.id]}}}function g(R){for(let I in i){let L=i[I],P=R.isInstancedMesh===!0?R.id:0,D=L[P];if(D!==void 0){for(let V in D){let B=D[V];for(let K in B)d(B[K].object),delete B[K];delete D[V]}delete L[P],Object.keys(L).length===0&&delete i[I]}}}function y(){T(),a=!0,s!==r&&(s=r,c(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:y,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:g,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function Oy(n,t,e){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,d){d!==0&&(n.drawArraysInstanced(i,l,c,d),e.update(c,i,d))}function o(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let u=0;for(let f=0;f<d;f++)u+=c[f];e.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function By(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==Xi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let g=A===an&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Di&&A!==sn&&!g&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",d=l(c);d!==c&&(Xt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let h=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:v,maxSamples:b,samples:E}}function zy(n){let t=this,e=null,i=0,r=!1,s=!1,a=new bi,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||i!==0||r;return r=u,i=h.length,f},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,f){let x=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!r||x===null||x.length===0||s&&!m)s?d(null):c();else{let M=s?0:i,w=M*4,v=p.clippingState||null;l.value=v,v=d(x,u,w,f);for(let b=0;b!==w;++b)v[b]=e[b];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(h,u,f,x){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=l.value,x!==!0||m===null){let p=f+_*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,v=f;w!==_;++w,v+=4)a.copy(h[w]).applyMatrix4(M,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var vs=4,Vy=6,Hy=20,Gy=256,ka=new ba,Ap=new le,Su=null,Mu=0,wu=0,Eu=!1,Wy=new O,Cr=new O,uc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,r=100,s={}){let{size:a=256,position:o=Wy}=s;Su=this._renderer.getRenderTarget(),Mu=this._renderer.getActiveCubeFace(),wu=this._renderer.getActiveMipmapLevel(),Eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,r,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Su,Mu,wu),this._renderer.xr.enabled=Eu,t.scissorTest=!1,_s(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===tr||t.mapping===Tr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Su=this._renderer.getRenderTarget(),Mu=this._renderer.getActiveCubeFace(),wu=this._renderer.getActiveMipmapLevel(),Eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ve,minFilter:Ve,generateMipmaps:!1,type:an,format:Xi,colorSpace:na,depthBuffer:!1},r=Cp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cp(t,e,i);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Xy(s)),this._blurMaterial=$y(s,t,e),this._ggxMaterial=qy(s,t,e)}return r}_compileMaterial(t){let e=new Zt(new Ke,t);this._renderer.compile(e,ka)}_sceneToCubeUV(t,e,i,r,s){let l=new ri(90,1,e,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Ap),h.toneMapping=nn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Zt(new en,new Oe({name:"PMREM.Background",side:xi,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,m=_.material,p=!1,M=t.background;M?M.isColor&&(m.color.copy(M),t.background=null,p=!0):(m.color.copy(Ap),p=!0);for(let w=0;w<6;w++){let v=w%3;v===0?(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+d[w],s.y,s.z)):v===1?(l.up.set(0,0,c[w]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+d[w],s.z)):(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+d[w]));let b=this._cubeSize;_s(r,v*b,w>2?b:0,b,b),h.setRenderTarget(r),p&&h.render(_,l),h.render(t,l)}h.toneMapping=f,h.autoClear=u,t.background=M}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===tr||t.mapping===Tr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rp());let s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;let o=s.uniforms;o.envMap.value=t;let l=this._cubeSize;_s(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,ka)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=i}_applyGGXFilter(t,e,i){let r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let l=a.uniforms,c=i/(this._lodMeshes.length-1),d=e/(this._lodMeshes.length-1),h=Math.sqrt(c*c-d*d),u=c*1.25,f=h*u,{_lodMax:x}=this,_=this._sizeLods[i],m=3*_*(i>x-vs?i-x+vs:0),p=4*(this._cubeSize-_);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=x-e,_s(s,m,p,3*_,2*_),r.setRenderTarget(s),r.render(o,ka),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=x-i,_s(t,m,p,3*_,2*_),r.setRenderTarget(t),r.render(o,ka)}_blur(t,e,i,r){let s=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(t,s,e,i,a),this._blurPass(s,t,i,i,a)}_blurPass(t,e,i,r,s){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[r];l.material=o;let c=o.uniforms;c.envMap.value=t.texture,c.sigma.value=s,c.mipInt.value=this._lodMax-i;let d=this._sizeLods[r],h=3*d*(r>this._lodMax-vs?r-this._lodMax+vs:0),u=4*(this._cubeSize-d);_s(e,h,u,3*d,2*d),a.setRenderTarget(e),a.render(l,ka)}};function Xy(n){let t=[],e=[],i=n,r=n-vs+1+Vy;for(let s=0;s<r;s++){let a=Math.pow(2,i);t.push(a);let o=1/(a-2),l=-o,c=1+o,d=[l,l,c,l,c,c,l,l,c,c,l,c],h=6,u=6,f=3,x=new Float32Array(f*u*h),_=new Float32Array(f*u*h);for(let p=0;p<h;p++){let M=p%3*2/3-1,w=p>2?0:-1,v=[M,w,0,M+2/3,w,0,M+2/3,w+1,0,M,w,0,M+2/3,w+1,0,M,w+1,0];x.set(v,f*u*p);for(let b=0;b<u;b++){let E=d[b*2]*2-1,A=d[b*2+1]*2-1;p===0?Cr.set(1,A,E):p===1?Cr.set(-E,1,-A):p===2?Cr.set(-E,A,1):p===3?Cr.set(-1,A,-E):p===4?Cr.set(-E,-1,A):Cr.set(E,A,-1),Cr.toArray(_,(p*u+b)*f)}}let m=new Ke;m.setAttribute("position",new zi(x,f)),m.setAttribute("outputDirection",new zi(_,f)),e.push(new Zt(m,null)),i>vs&&i--}return{lodMeshes:e,sizeLods:t}}function Cp(n,t,e){let i=new Si(n,t,e);return i.texture.mapping=wa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function _s(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function qy(n,t,e){return new gi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Gy,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:pc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:fn,depthTest:!1,depthWrite:!1})}function $y(n,t,e){return new gi({name:"SphericalGaussianBlur",defines:{SAMPLES:Hy,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:pc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:fn,depthTest:!1,depthWrite:!1})}function Rp(){return new gi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:fn,depthTest:!1,depthWrite:!1})}function Pp(){return new gi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fn,depthTest:!1,depthWrite:!1})}function pc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var hc=class extends Si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new fa(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new en(5,5,5),s=new gi({name:"CubemapFromEquirect",uniforms:Ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xi,blending:fn});s.uniforms.tEquirect.value=e;let a=new Zt(r,s),o=e.minFilter;return e.minFilter===er&&(e.minFilter=Ve),new vl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,r);t.setRenderTarget(s)}};function Yy(n){let t=new WeakMap,e=new WeakMap,i=null;function r(u,f=!1){return u==null?null:f?a(u):s(u)}function s(u){if(u&&u.isTexture){let f=u.mapping;if(f===Sl||f===Ml)if(t.has(u)){let x=t.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let _=new hc(x.height);return _.fromEquirectangularTexture(n,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let f=u.mapping,x=f===Sl||f===Ml,_=f===tr||f===Tr;if(x||_){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new uc(n)),m=x?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return x&&M&&M.height>0||_&&M&&l(M)?(i===null&&(i=new uc(n)),m=x?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",d),m.texture):null}}}return u}function o(u,f){return f===Sl?u.mapping=tr:f===Ml&&(u.mapping=Tr),u}function l(u){let f=0,x=6;for(let _=0;_<x;_++)u[_]!==void 0&&f++;return f===x}function c(u){let f=u.target;f.removeEventListener("dispose",c);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function d(u){let f=u.target;f.removeEventListener("dispose",d);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function Zy(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r=n.getExtension(i);return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&br("WebGLRenderer: "+i+" extension not supported."),r}}}function Ky(n,t,e,i){let r={},s=new WeakMap;function a(h){let u=h.target;u.index!==null&&t.remove(u.index);for(let x in u.attributes)t.remove(u.attributes[x]);u.removeEventListener("dispose",a),delete r[u.id];let f=s.get(u);f&&(t.remove(f),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(h,u){return r[u.id]===!0||(u.addEventListener("dispose",a),r[u.id]=!0,e.memory.geometries++),u}function l(h){let u=h.attributes;for(let f in u)t.update(u[f],n.ARRAY_BUFFER)}function c(h){let u=[],f=h.index,x=h.attributes.position,_=0;if(x===void 0)return;if(f!==null){let M=f.array;_=f.version;for(let w=0,v=M.length;w<v;w+=3){let b=M[w+0],E=M[w+1],A=M[w+2];u.push(b,E,E,A,A,b)}}else{let M=x.array;_=x.version;for(let w=0,v=M.length/3-1;w<v;w+=3){let b=w+0,E=w+1,A=w+2;u.push(b,E,E,A,A,b)}}let m=new(x.count>=65535?ua:da)(u,1);m.version=_;let p=s.get(h);p&&t.remove(p),s.set(h,m)}function d(h){let u=s.get(h);if(u){let f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:d}}function Jy(n,t,e){let i;function r(h){i=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,u){n.drawElements(i,u,s,h*a),e.update(u,i,1)}function c(h,u,f){f!==0&&(n.drawElementsInstanced(i,u,s,h*a,f),e.update(u,i,f))}function d(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,h,0,f);let _=0;for(let m=0;m<f;m++)_+=u[m];e.update(_,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function jy(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(s/3);break;case n.LINES:e.lines+=o*(s/2);break;case n.LINE_STRIP:e.lines+=o*(s-1);break;case n.LINE_LOOP:e.lines+=o*s;break;case n.POINTS:e.points+=o*s;break;default:Yt("WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function Qy(n,t,e){let i=new WeakMap,r=new Ie;function s(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0,u=i.get(o);if(u===void 0||u.count!==h){let y=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",y)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],w=0;f===!0&&(w=1),x===!0&&(w=2),_===!0&&(w=3);let v=o.attributes.position.count*w,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*b*4*h),A=new oa(E,v,b,h);A.type=sn,A.needsUpdate=!0;let g=w*4;for(let T=0;T<h;T++){let R=m[T],I=p[T],L=M[T],P=v*b*4*T;for(let D=0;D<R.count;D++){let V=D*g;f===!0&&(r.fromBufferAttribute(R,D),E[P+V+0]=r.x,E[P+V+1]=r.y,E[P+V+2]=r.z,E[P+V+3]=0),x===!0&&(r.fromBufferAttribute(I,D),E[P+V+4]=r.x,E[P+V+5]=r.y,E[P+V+6]=r.z,E[P+V+7]=0),_===!0&&(r.fromBufferAttribute(L,D),E[P+V+8]=r.x,E[P+V+9]=r.y,E[P+V+10]=r.z,E[P+V+11]=L.itemSize===4?r.w:1)}}u={count:h,texture:A,size:new Wt(v,b)},i.set(o,u),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function tb(n,t,e,i,r){let s=new WeakMap;function a(c){let d=r.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==d&&(t.update(u),s.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==d&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,d))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==d&&(f.update(),s.set(f,d))}return u}function o(){s=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:o}}var eb={[$d]:"LINEAR_TONE_MAPPING",[Yd]:"REINHARD_TONE_MAPPING",[Zd]:"CINEON_TONE_MAPPING",[Kd]:"ACES_FILMIC_TONE_MAPPING",[jd]:"AGX_TONE_MAPPING",[Qd]:"NEUTRAL_TONE_MAPPING",[Jd]:"CUSTOM_TONE_MAPPING"};function ib(n,t,e,i,r,s){let a=new Si(t,e,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new Ke;c.setAttribute("position",new ve([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ve([0,2,0,0,2,0],2));let d=new al({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new Zt(c,d),u=new ba(-1,1,1,-1,0,1),f=null,x=null,_=!1,m,p=null,M=[],w=!1;this.setSize=function(v,b){a.setSize(v,b),o!==null&&o.setSize(v,b),l!==null&&l.setSize(v,b);for(let E=0;E<M.length;E++){let A=M[E];A.setSize&&A.setSize(v,b)}},this.setEffects=function(v){M=v,w=M.length>0&&M[0].isRenderPass===!0;let b=a.width,E=a.height;M.length>0&&o===null&&(o=new Si(b,E,{type:an,depthBuffer:!1,stencilBuffer:!1}),l=new Si(b,E,{type:an,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<M.length;A++){let g=M[A];g.setSize&&g.setSize(b,E)}},this.begin=function(v,b){if(_||v.toneMapping===nn&&M.length===0)return!1;if(p=b,b!==null){let E=b.width,A=b.height;(a.width!==E||a.height!==A)&&this.setSize(E,A)}return w===!1&&v.setRenderTarget(a),m=v.toneMapping,v.toneMapping=nn,!0},this.hasRenderPass=function(){return w},this.end=function(v,b){v.toneMapping=m,_=!0;let E=a,A=o;for(let g=0;g<M.length;g++){let y=M[g];y.enabled!==!1&&(y.render(v,A,E,b),y.needsSwap!==!1&&(E=A,A=A===o?l:o))}if(f!==v.outputColorSpace||x!==v.toneMapping){f=v.outputColorSpace,x=v.toneMapping,d.defines={},oe.getTransfer(f)===ge&&(d.defines.SRGB_TRANSFER="");let g=eb[x];g&&(d.defines[g]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=E.texture,v.setRenderTarget(p),v.render(h,u),p=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}var Kp=new mi,Cu=new Yn(1,1),Jp=new oa,jp=new Zo,Qp=new fa,Ip=[],kp=[],Lp=new Float32Array(16),Dp=new Float32Array(9),Up=new Float32Array(4);function bs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=Ip[r];if(s===void 0&&(s=new Float32Array(r),Ip[r]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(s,o)}return s}function He(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ge(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function mc(n,t){let e=kp[t];e===void 0&&(e=new Int32Array(t),kp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function nb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function rb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2fv(this.addr,t),Ge(e,t)}}function sb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;n.uniform3fv(this.addr,t),Ge(e,t)}}function ab(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4fv(this.addr,t),Ge(e,t)}}function ob(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,i))return;Up.set(i),n.uniformMatrix2fv(this.addr,!1,Up),Ge(e,i)}}function lb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,i))return;Dp.set(i),n.uniformMatrix3fv(this.addr,!1,Dp),Ge(e,i)}}function cb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,i))return;Lp.set(i),n.uniformMatrix4fv(this.addr,!1,Lp),Ge(e,i)}}function db(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ub(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2iv(this.addr,t),Ge(e,t)}}function hb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3iv(this.addr,t),Ge(e,t)}}function fb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4iv(this.addr,t),Ge(e,t)}}function pb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function mb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2uiv(this.addr,t),Ge(e,t)}}function gb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3uiv(this.addr,t),Ge(e,t)}}function xb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4uiv(this.addr,t),Ge(e,t)}}function _b(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Cu.compareFunction=e.isReversedDepthBuffer()?lc:oc,s=Cu):s=Kp,e.setTexture2D(t||s,r)}function vb(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||jp,r)}function yb(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||Qp,r)}function bb(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Jp,r)}function Sb(n){switch(n){case 5126:return nb;case 35664:return rb;case 35665:return sb;case 35666:return ab;case 35674:return ob;case 35675:return lb;case 35676:return cb;case 5124:case 35670:return db;case 35667:case 35671:return ub;case 35668:case 35672:return hb;case 35669:case 35673:return fb;case 5125:return pb;case 36294:return mb;case 36295:return gb;case 36296:return xb;case 35678:case 36198:case 36298:case 36306:case 35682:return _b;case 35679:case 36299:case 36307:return vb;case 35680:case 36300:case 36308:case 36293:return yb;case 36289:case 36303:case 36311:case 36292:return bb}}function Mb(n,t){n.uniform1fv(this.addr,t)}function wb(n,t){let e=bs(t,this.size,2);n.uniform2fv(this.addr,e)}function Eb(n,t){let e=bs(t,this.size,3);n.uniform3fv(this.addr,e)}function Tb(n,t){let e=bs(t,this.size,4);n.uniform4fv(this.addr,e)}function Ab(n,t){let e=bs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Cb(n,t){let e=bs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Rb(n,t){let e=bs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Pb(n,t){n.uniform1iv(this.addr,t)}function Ib(n,t){n.uniform2iv(this.addr,t)}function kb(n,t){n.uniform3iv(this.addr,t)}function Lb(n,t){n.uniform4iv(this.addr,t)}function Db(n,t){n.uniform1uiv(this.addr,t)}function Ub(n,t){n.uniform2uiv(this.addr,t)}function Nb(n,t){n.uniform3uiv(this.addr,t)}function Fb(n,t){n.uniform4uiv(this.addr,t)}function Ob(n,t,e){let i=this.cache,r=t.length,s=mc(e,r);He(i,s)||(n.uniform1iv(this.addr,s),Ge(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=Cu:a=Kp;for(let o=0;o!==r;++o)e.setTexture2D(t[o]||a,s[o])}function Bb(n,t,e){let i=this.cache,r=t.length,s=mc(e,r);He(i,s)||(n.uniform1iv(this.addr,s),Ge(i,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||jp,s[a])}function zb(n,t,e){let i=this.cache,r=t.length,s=mc(e,r);He(i,s)||(n.uniform1iv(this.addr,s),Ge(i,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||Qp,s[a])}function Vb(n,t,e){let i=this.cache,r=t.length,s=mc(e,r);He(i,s)||(n.uniform1iv(this.addr,s),Ge(i,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||Jp,s[a])}function Hb(n){switch(n){case 5126:return Mb;case 35664:return wb;case 35665:return Eb;case 35666:return Tb;case 35674:return Ab;case 35675:return Cb;case 35676:return Rb;case 5124:case 35670:return Pb;case 35667:case 35671:return Ib;case 35668:case 35672:return kb;case 35669:case 35673:return Lb;case 5125:return Db;case 36294:return Ub;case 36295:return Nb;case 36296:return Fb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ob;case 35679:case 36299:case 36307:return Bb;case 35680:case 36300:case 36308:case 36293:return zb;case 36289:case 36303:case 36311:case 36292:return Vb}}var Ru=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Sb(e.type)}},Pu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Hb(e.type)}},Iu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],i)}}},Tu=/(\w+)(\])?(\[|\.)?/g;function Np(n,t){n.seq.push(t),n.map[t.id]=t}function Gb(n,t,e){let i=n.name,r=i.length;for(Tu.lastIndex=0;;){let s=Tu.exec(i),a=Tu.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Np(e,c===void 0?new Ru(o,n,t):new Pu(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new Iu(o),Np(e,h)),e=h}}}var ys=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Gb(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&i.push(a)}return i}};function Fp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Wb=37297,Xb=0;function qb(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Op=new Qt;function $b(n){oe._getMatrix(Op,oe.workingColorSpace,n);let t=`mat3( ${Op.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(n)){case ra:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Bp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+qb(n.getShaderSource(t),o)}else return s}function Yb(n,t){let e=$b(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var Zb={[$d]:"Linear",[Yd]:"Reinhard",[Zd]:"Cineon",[Kd]:"ACESFilmic",[jd]:"AgX",[Qd]:"Neutral",[Jd]:"Custom"};function Kb(n,t){let e=Zb[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var dc=new O;function Jb(){oe.getLuminanceCoefficients(dc);let n=dc.x.toFixed(4),t=dc.y.toFixed(4),e=dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function Qb(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function t1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Da(n){return n!==""}function zp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var e1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ku(n){return n.replace(e1,n1)}var i1=new Map;function n1(n,t){let e=ne[t];if(e===void 0){let i=i1.get(t);if(i!==void 0)e=ne[i],Xt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return ku(e)}var r1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hp(n){return n.replace(r1,s1)}function s1(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Gp(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var a1={[Ma]:"SHADOWMAP_TYPE_PCF",[fs]:"SHADOWMAP_TYPE_VSM"};function o1(n){return a1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var l1={[tr]:"ENVMAP_TYPE_CUBE",[Tr]:"ENVMAP_TYPE_CUBE",[wa]:"ENVMAP_TYPE_CUBE_UV"};function c1(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":l1[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var d1={[Tr]:"ENVMAP_MODE_REFRACTION"};function u1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":d1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var h1={[qd]:"ENVMAP_BLENDING_MULTIPLY",[ap]:"ENVMAP_BLENDING_MIX",[op]:"ENVMAP_BLENDING_ADD"};function f1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":h1[n.combine]||"ENVMAP_BLENDING_NONE"}function p1(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function m1(n,t,e,i){let r=n.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=o1(e),c=c1(e),d=u1(e),h=f1(e),u=p1(e),f=jb(e),x=Qb(s),_=r.createProgram(),m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Da).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Da).join(`
`),p.length>0&&(p+=`
`)):(m=[Gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),p=[Gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==nn?"#define TONE_MAPPING":"",e.toneMapping!==nn?ne.tonemapping_pars_fragment:"",e.toneMapping!==nn?Kb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,Yb("linearToOutputTexel",e.outputColorSpace),Jb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Da).join(`
`)),a=ku(a),a=zp(a,e),a=Vp(a,e),o=ku(o),o=zp(o,e),o=Vp(o,e),a=Hp(a),o=Hp(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=M+m+a,v=M+p+o,b=Fp(r,r.VERTEX_SHADER,w),E=Fp(r,r.FRAGMENT_SHADER,v);r.attachShader(_,b),r.attachShader(_,E),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function A(R){if(n.debug.checkShaderErrors){let I=r.getProgramInfoLog(_)||"",L=r.getShaderInfoLog(b)||"",P=r.getShaderInfoLog(E)||"",D=I.trim(),V=L.trim(),B=P.trim(),K=!0,G=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,b,E);else{let Z=Bp(r,b,"vertex"),nt=Bp(r,E,"fragment");Yt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+Z+`
`+nt)}else D!==""?Xt("WebGLProgram: Program Info Log:",D):(V===""||B==="")&&(G=!1);G&&(R.diagnostics={runnable:K,programLog:D,vertexShader:{log:V,prefix:m},fragmentShader:{log:B,prefix:p}})}r.deleteShader(b),r.deleteShader(E),g=new ys(r,_),y=t1(r,_)}let g;this.getUniforms=function(){return g===void 0&&A(this),g};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=r.getProgramParameter(_,Wb)),T},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Xb++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=E,this}var g1=0,Lu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Du(t),e.set(t,i)),i}},Du=class{constructor(t){this.id=g1++,this.code=t,this.usedTimes=0}};function x1(n){return n===nr||n===Pa||n===Ia}function _1(n,t,e,i,r,s){let a=new la,o=new Lu,l=new Set,c=[],d=new Map,h=i.logarithmicDepthBuffer,u=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,y,T,R,I,L){let P=R.fog,D=I.geometry,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,B=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,K=t.get(g.envMap||V,B),G=K&&K.mapping===wa?K.image.height:null,Z=f[g.type];g.precision!==null&&(u=i.getMaxPrecision(g.precision),u!==g.precision&&Xt("WebGLProgram.getParameters:",g.precision,"not supported, using",u,"instead."));let nt=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Mt=nt!==void 0?nt.length:0,wt=0;D.morphAttributes.position!==void 0&&(wt=1),D.morphAttributes.normal!==void 0&&(wt=2),D.morphAttributes.color!==void 0&&(wt=3);let lt,gt,Rt,H;if(Z){let ye=mn[Z];lt=ye.vertexShader,gt=ye.fragmentShader}else{lt=g.vertexShader,gt=g.fragmentShader;let ye=o.getVertexShaderStage(g),he=o.getFragmentShaderStage(g);o.update(g,ye,he),Rt=ye.id,H=he.id}let et=n.getRenderTarget(),ft=n.state.buffers.depth.getReversed(),qt=I.isInstancedMesh===!0,rt=I.isBatchedMesh===!0,At=!!g.map,te=!!g.matcap,$t=!!K,zt=!!g.aoMap,Kt=!!g.lightMap,Ft=!!g.bumpMap&&g.wireframe===!1,fe=!!g.normalMap,Ee=!!g.displacementMap,be=!!g.emissiveMap,ae=!!g.metalnessMap,Se=!!g.roughnessMap,F=g.anisotropy>0,Ce=g.clearcoat>0,de=g.dispersion>0,k=g.retroreflectivity>0,S=g.iridescence>0,z=g.sheen>0,q=g.transmission>0,j=F&&!!g.anisotropyMap,dt=Ce&&!!g.clearcoatMap,Q=Ce&&!!g.clearcoatNormalMap,it=Ce&&!!g.clearcoatRoughnessMap,st=S&&!!g.iridescenceMap,mt=S&&!!g.iridescenceThicknessMap,Lt=z&&!!g.sheenColorMap,yt=z&&!!g.sheenRoughnessMap,vt=!!g.specularMap,Dt=!!g.specularColorMap,Ot=!!g.specularIntensityMap,Nt=q&&!!g.transmissionMap,N=q&&!!g.thicknessMap,ct=!!g.gradientMap,tt=!!g.alphaMap,ht=g.alphaTest>0,xt=!!g.alphaHash,ot=!!g.extensions,It=nn;g.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(It=n.toneMapping);let Pt={shaderID:Z,shaderType:g.type,shaderName:g.name,vertexShader:lt,fragmentShader:gt,defines:g.defines,customVertexShaderID:Rt,customFragmentShaderID:H,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:u,batching:rt,batchingColor:rt&&I._colorsTexture!==null,instancing:qt,instancingColor:qt&&I.instanceColor!==null,instancingMorph:qt&&I.morphTexture!==null,outputColorSpace:et===null?n.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:At,matcap:te,envMap:$t,envMapMode:$t&&K.mapping,envMapCubeUVHeight:G,aoMap:zt,lightMap:Kt,bumpMap:Ft,normalMap:fe,displacementMap:Ee,emissiveMap:be,normalMapObjectSpace:fe&&g.normalMapType===dp,normalMapTangentSpace:fe&&g.normalMapType===lu,packedNormalMap:fe&&g.normalMapType===lu&&x1(g.normalMap.format),metalnessMap:ae,roughnessMap:Se,anisotropy:F,anisotropyMap:j,clearcoat:Ce,clearcoatMap:dt,clearcoatNormalMap:Q,clearcoatRoughnessMap:it,dispersion:de,retroreflection:k,iridescence:S,iridescenceMap:st,iridescenceThicknessMap:mt,sheen:z,sheenColorMap:Lt,sheenRoughnessMap:yt,specularMap:vt,specularColorMap:Dt,specularIntensityMap:Ot,transmission:q,transmissionMap:Nt,thicknessMap:N,gradientMap:ct,opaque:g.transparent===!1&&g.blending===ps&&g.alphaToCoverage===!1,alphaMap:tt,alphaTest:ht,alphaHash:xt,combine:g.combine,mapUv:At&&x(g.map.channel),aoMapUv:zt&&x(g.aoMap.channel),lightMapUv:Kt&&x(g.lightMap.channel),bumpMapUv:Ft&&x(g.bumpMap.channel),normalMapUv:fe&&x(g.normalMap.channel),displacementMapUv:Ee&&x(g.displacementMap.channel),emissiveMapUv:be&&x(g.emissiveMap.channel),metalnessMapUv:ae&&x(g.metalnessMap.channel),roughnessMapUv:Se&&x(g.roughnessMap.channel),anisotropyMapUv:j&&x(g.anisotropyMap.channel),clearcoatMapUv:dt&&x(g.clearcoatMap.channel),clearcoatNormalMapUv:Q&&x(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&x(g.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&x(g.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&x(g.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&x(g.sheenColorMap.channel),sheenRoughnessMapUv:yt&&x(g.sheenRoughnessMap.channel),specularMapUv:vt&&x(g.specularMap.channel),specularColorMapUv:Dt&&x(g.specularColorMap.channel),specularIntensityMapUv:Ot&&x(g.specularIntensityMap.channel),transmissionMapUv:Nt&&x(g.transmissionMap.channel),thicknessMapUv:N&&x(g.thicknessMap.channel),alphaMapUv:tt&&x(g.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(fe||F),vertexNormals:!!D.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(At||tt),fog:!!P,useFog:g.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||D.attributes.normal===void 0&&fe===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ft,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:wt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:L.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:It,decodeVideoTexture:At&&g.map.isVideoTexture===!0&&oe.getTransfer(g.map.colorSpace)===ge,decodeVideoTextureEmissive:be&&g.emissiveMap.isVideoTexture===!0&&oe.getTransfer(g.emissiveMap.colorSpace)===ge,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Li,flipSided:g.side===xi,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ot&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&g.extensions.multiDraw===!0||rt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt}function m(g){let y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(let T in g.defines)y.push(T),y.push(g.defines[T]);return g.isRawShaderMaterial===!1&&(p(y,g),M(y,g),y.push(n.outputColorSpace)),y.push(g.customProgramCacheKey),y.join()}function p(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapCubeUVHeight),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.morphAttributeCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbes),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function M(g,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function w(g){let y=f[g.type],T;if(y){let R=mn[y];T=wp.clone(R.uniforms)}else T=g.uniforms;return T}function v(g,y){let T=d.get(y);return T!==void 0?++T.usedTimes:(T=new m1(n,y,g,r),c.push(T),d.set(y,T)),T}function b(g){if(--g.usedTimes===0){let y=c.indexOf(g);c[y]=c[c.length-1],c.pop(),d.delete(g.cacheKey),g.destroy()}}function E(g){o.remove(g)}function A(){o.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:w,acquireProgram:v,releaseProgram:b,releaseShaderCache:E,programs:c,dispose:A}}function v1(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function y1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Wp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Xp(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,x,_,m,p){let M=n[t];return M===void 0?(M={id:u.id,object:u,geometry:f,material:x,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:p},n[t]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=x,M.materialVariant=a(u),M.groupOrder=_,M.renderOrder=u.renderOrder,M.z=m,M.group=p),t++,M}function l(u,f,x,_,m,p,M){M.reversedDepth===!0&&(m=-m);let w=o(u,f,x,_,m,p);x.transmission>0?i.push(w):x.transparent===!0?r.push(w):e.push(w)}function c(u,f,x,_,m,p){let M=o(u,f,x,_,m,p);x.transmission>0?i.unshift(M):x.transparent===!0?r.unshift(M):e.unshift(M)}function d(u,f){e.length>1&&e.sort(u||y1),i.length>1&&i.sort(f||Wp),r.length>1&&r.sort(f||Wp)}function h(){for(let u=t,f=n.length;u<f;u++){let x=n[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:h,sort:d}}function b1(){let n=new WeakMap;function t(i,r){let s=n.get(i),a;return s===void 0?(a=new Xp,n.set(i,[a])):r>=s.length?(a=new Xp,s.push(a)):a=s[r],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function S1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new le};break;case"SpotLight":e={position:new O,direction:new O,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new le,groundColor:new le};break;case"RectAreaLight":e={color:new le,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function M1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var w1=0;function E1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function T1(n){let t=new S1,e=M1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);let r=new O,s=new Ue,a=new Ue;function o(c){let d=0,h=0,u=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let f=0,x=0,_=0,m=0,p=0,M=0,w=0,v=0,b=0,E=0,A=0,g=0,y=0,T=0;c.sort(E1);for(let I=0,L=c.length;I<L;I++){let P=c[I],D=P.color,V=P.intensity,B=P.distance,K=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===nr?K=P.shadow.map.texture:K=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)d+=D.r*V,h+=D.g*V,u+=D.b*V;else if(P.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(P.sh.coefficients[G],V);T++}else if(P.isSunLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Z=P.shadow,nt=e.get(P);nt.shadowIntensity=Z.intensity,nt.shadowBias=Z.bias,nt.shadowNormalBias=Z.normalBias,nt.shadowRadius=Z.radius,nt.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[x]=nt,i.sunShadowMap[x]=K;let Mt=Z.getViewportCount();for(let wt=0;wt<Mt;wt++)i.sunShadowMatrix[_+wt]=Z.getMatrix(wt),i.sunShadowCascade[_+wt]=Z._cascadeData[wt];_+=Mt,x++}i.sun[f]=G,f++}else if(P.isDirectionalLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Z=P.shadow,nt=e.get(P);nt.shadowIntensity=Z.intensity,nt.shadowBias=Z.bias,nt.shadowNormalBias=Z.normalBias,nt.shadowRadius=Z.radius,nt.shadowMapSize=Z.mapSize,i.directionalShadow[m]=nt,i.directionalShadowMap[m]=K,i.directionalShadowMatrix[m]=P.shadow.matrix,b++}i.directional[m]=G,m++}else if(P.isSpotLight){let G=t.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(D).multiplyScalar(V),G.distance=B,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,i.spot[M]=G;let Z=P.shadow;if(P.map&&(i.spotLightMap[g]=P.map,g++,Z.updateMatrices(P),P.castShadow&&y++),i.spotLightMatrix[M]=Z.matrix,P.castShadow){let nt=e.get(P);nt.shadowIntensity=Z.intensity,nt.shadowBias=Z.bias,nt.shadowNormalBias=Z.normalBias,nt.shadowRadius=Z.radius,nt.shadowMapSize=Z.mapSize,i.spotShadow[M]=nt,i.spotShadowMap[M]=K,A++}M++}else if(P.isRectAreaLight){let G=t.get(P);G.color.copy(D).multiplyScalar(V),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),i.rectArea[w]=G,w++}else if(P.isPointLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let Z=P.shadow,nt=e.get(P);nt.shadowIntensity=Z.intensity,nt.shadowBias=Z.bias,nt.shadowNormalBias=Z.normalBias,nt.shadowRadius=Z.radius,nt.shadowMapSize=Z.mapSize,nt.shadowCameraNear=Z.camera.near,nt.shadowCameraFar=Z.camera.far,i.pointShadow[p]=nt,i.pointShadowMap[p]=K,i.pointShadowMatrix[p]=P.shadow.matrix,E++}i.point[p]=G,p++}else if(P.isHemisphereLight){let G=t.get(P);G.skyColor.copy(P.color).multiplyScalar(V),G.groundColor.copy(P.groundColor).multiplyScalar(V),i.hemi[v]=G,v++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=u;let R=i.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==p||R.spotLength!==M||R.rectAreaLength!==w||R.hemiLength!==v||R.numSunShadows!==x||R.numDirectionalShadows!==b||R.numPointShadows!==E||R.numSpotShadows!==A||R.numSpotMaps!==g||R.numLightProbes!==T)&&(i.sun.length=f,i.directional.length=m,i.spot.length=M,i.rectArea.length=w,i.point.length=p,i.hemi.length=v,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=A,i.spotShadowMap.length=A,i.spotLightMatrix.length=A+g-y,i.spotLightMap.length=g,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=T,R.sunLength=f,R.directionalLength=m,R.pointLength=p,R.spotLength=M,R.rectAreaLength=w,R.hemiLength=v,R.numSunShadows=x,R.numDirectionalShadows=b,R.numPointShadows=E,R.numSpotShadows=A,R.numSpotMaps=g,R.numLightProbes=T,i.version=w1++)}function l(c,d){let h=0,u=0,f=0,x=0,_=0,m=0,p=d.matrixWorldInverse;for(let M=0,w=c.length;M<w;M++){let v=c[M];if(v.isSunLight){let b=i.sun[h];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(p),h++}else if(v.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(p),u++}else if(v.isSpotLight){let b=i.spot[x];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(p),x++}else if(v.isRectAreaLight){let b=i.rectArea[_];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),a.identity(),s.copy(v.matrixWorld),s.premultiply(p),a.extractRotation(s),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let b=i.point[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let b=i.hemi[m];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function qp(n){let t=new T1(n),e=[],i=[],r=[];function s(u){h.camera=u,e.length=0,i.length=0,r.length=0}function a(u){e.push(u)}function o(u){i.push(u)}function l(u){r.push(u)}function c(){t.setup(e)}function d(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:c,setupLightsView:d,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function A1(n){let t=new WeakMap;function e(r,s=0){let a=t.get(r),o;return a===void 0?(o=new qp(n),t.set(r,[o])):s>=a.length?(o=new qp(n),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var C1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,P1=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],I1=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],$p=new Ue,La=new O,Au=new O;function k1(n,t,e){let i=new ha,r=new Wt,s=new Wt,a=new Ie,o=new ol,l=new ll,c={},d=e.maxTextureSize,h={[Qn]:xi,[xi]:Qn,[Li]:Li},u=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:C1,fragmentShader:R1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let x=new Ke;x.setAttribute("position",new zi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Zt(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ma;let p=this.type;this.render=function(E,A,g){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Vf&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ma);let y=n.getRenderTarget(),T=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),I=n.state;I.setBlending(fn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let L=p!==this.type;L&&A.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(D=>D.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,D=E.length;P<D;P++){let V=E[P],B=V.shadow;if(B===void 0){Xt("WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let K=B.getFrameExtents();r.multiply(K),s.copy(B.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/K.x),r.x=s.x*K.x,B.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/K.y),r.y=s.y*K.y,B.mapSize.y=s.y));let G=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=G,B.map===null||L===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===fs){if(V.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Si(r.x,r.y,{format:nr,type:an,minFilter:Ve,magFilter:Ve,generateMipmaps:!1}),B.map.texture.name=V.name+".shadowMap",B.map.depthTexture=new Yn(r.x,r.y,sn),B.map.depthTexture.name=V.name+".shadowMapDepth",B.map.depthTexture.format=dn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=$e,B.map.depthTexture.magFilter=$e}else V.isPointLight?(B.map=new hc(r.x),B.map.depthTexture=new jo(r.x,rn)):(B.map=new Si(r.x,r.y),B.map.depthTexture=new Yn(r.x,r.y,rn)),B.map.depthTexture.name=V.name+".shadowMap",B.map.depthTexture.format=dn,this.type===Ma?(B.map.depthTexture.compareFunction=G?lc:oc,B.map.depthTexture.minFilter=Ve,B.map.depthTexture.magFilter=Ve):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=$e,B.map.depthTexture.magFilter=$e);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==r.x||B.map.height!==r.y)&&B.map.setSize(r.x,r.y);let Z=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();V.isPointLight!==!0&&B.updateMatrices(V,g);for(let nt=0;nt<Z;nt++){let Mt=B.getCamera(nt);if(V.isPointLight){let wt=B.camera,lt=B.matrix,gt=V.distance||wt.far;gt!==wt.far&&(wt.far=gt,wt.updateProjectionMatrix()),La.setFromMatrixPosition(V.matrixWorld),wt.position.copy(La),Au.copy(wt.position),Au.add(P1[nt]),wt.up.copy(I1[nt]),wt.lookAt(Au),wt.updateMatrixWorld(),lt.makeTranslation(-La.x,-La.y,-La.z),$p.multiplyMatrices(wt.projectionMatrix,wt.matrixWorldInverse),B._frustum.setFromProjectionMatrix($p,wt.coordinateSystem,wt.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,nt),n.clear();else{nt===0&&(n.setRenderTarget(B.map),n.clear());let wt=B.getViewport(nt);a.set(s.x*wt.x,s.y*wt.y,s.x*wt.z,s.y*wt.w),I.viewport(a)}i=B.getFrustum(nt),v(A,g,Mt,V,this.type)}B.isPointLightShadow!==!0&&this.type===fs&&M(B,g),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(y,T,R)};function M(E,A){let g=t.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Si(r.x,r.y,{format:nr,type:an}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(A,null,g,u,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(A,null,g,f,_,null)}function w(E,A,g,y){let T=null,R=g.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)T=R;else if(T=g.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let I=T.uuid,L=A.uuid,P=c[I];P===void 0&&(P={},c[I]=P);let D=P[L];D===void 0&&(D=T.clone(),P[L]=D,A.addEventListener("dispose",b)),T=D}if(T.visible=A.visible,T.wireframe=A.wireframe,y===fs?T.side=A.shadowSide!==null?A.shadowSide:A.side:T.side=A.shadowSide!==null?A.shadowSide:h[A.side],T.alphaMap=A.alphaMap,T.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,T.map=A.map,T.clipShadows=A.clipShadows,T.clippingPlanes=A.clippingPlanes,T.clipIntersection=A.clipIntersection,T.displacementMap=A.displacementMap,T.displacementScale=A.displacementScale,T.displacementBias=A.displacementBias,T.wireframeLinewidth=A.wireframeLinewidth,T.linewidth=A.linewidth,g.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let I=n.properties.get(T);I.light=g}return T}function v(E,A,g,y,T){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&T===fs)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,E.matrixWorld);let L=t.update(E),P=E.material;if(Array.isArray(P)){let D=L.groups;for(let V=0,B=D.length;V<B;V++){let K=D[V],G=P[K.materialIndex];if(G&&G.visible){let Z=w(E,G,y,T);E.onBeforeShadow(n,E,A,g,L,Z,K),n.renderBufferDirect(g,null,L,Z,E,K),E.onAfterShadow(n,E,A,g,L,Z,K)}}}else if(P.visible){let D=w(E,P,y,T);E.onBeforeShadow(n,E,A,g,L,D,null),n.renderBufferDirect(g,null,L,D,E,null),E.onAfterShadow(n,E,A,g,L,D,null)}}let I=E.children;for(let L=0,P=I.length;L<P;L++)v(I[L],A,g,y,T)}function b(E){E.target.removeEventListener("dispose",b);for(let g in c){let y=c[g],T=E.target.uuid;T in y&&(y[T].dispose(),delete y[T])}}}function L1(n,t){function e(){let N=!1,ct=new Ie,tt=null,ht=new Ie(0,0,0,0);return{setMask:function(xt){tt!==xt&&!N&&(n.colorMask(xt,xt,xt,xt),tt=xt)},setLocked:function(xt){N=xt},setClear:function(xt,ot,It,Pt,ye){ye===!0&&(xt*=Pt,ot*=Pt,It*=Pt),ct.set(xt,ot,It,Pt),ht.equals(ct)===!1&&(n.clearColor(xt,ot,It,Pt),ht.copy(ct))},reset:function(){N=!1,tt=null,ht.set(-1,0,0,0)}}}function i(){let N=!1,ct=!1,tt=null,ht=null,xt=null;return{setReversed:function(ot){if(ct!==ot){let It=t.get("EXT_clip_control");ot?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),ct=ot;let Pt=xt;xt=null,this.setClear(Pt)}},getReversed:function(){return ct},setTest:function(ot){ot?et(n.DEPTH_TEST):ft(n.DEPTH_TEST)},setMask:function(ot){tt!==ot&&!N&&(n.depthMask(ot),tt=ot)},setFunc:function(ot){if(ct&&(ot=Sp[ot]),ht!==ot){switch(ot){case Fo:n.depthFunc(n.NEVER);break;case Oo:n.depthFunc(n.ALWAYS);break;case Bo:n.depthFunc(n.LESS);break;case as:n.depthFunc(n.LEQUAL);break;case zo:n.depthFunc(n.EQUAL);break;case Vo:n.depthFunc(n.GEQUAL);break;case Ho:n.depthFunc(n.GREATER);break;case Go:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=ot}},setLocked:function(ot){N=ot},setClear:function(ot){xt!==ot&&(xt=ot,ct&&(ot=1-ot),n.clearDepth(ot))},reset:function(){N=!1,tt=null,ht=null,xt=null,ct=!1}}}function r(){let N=!1,ct=null,tt=null,ht=null,xt=null,ot=null,It=null,Pt=null,ye=null;return{setTest:function(he){N||(he?et(n.STENCIL_TEST):ft(n.STENCIL_TEST))},setMask:function(he){ct!==he&&!N&&(n.stencilMask(he),ct=he)},setFunc:function(he,ti,ci){(tt!==he||ht!==ti||xt!==ci)&&(n.stencilFunc(he,ti,ci),tt=he,ht=ti,xt=ci)},setOp:function(he,ti,ci){(ot!==he||It!==ti||Pt!==ci)&&(n.stencilOp(he,ti,ci),ot=he,It=ti,Pt=ci)},setLocked:function(he){N=he},setClear:function(he){ye!==he&&(n.clearStencil(he),ye=he)},reset:function(){N=!1,ct=null,tt=null,ht=null,xt=null,ot=null,It=null,Pt=null,ye=null}}}let s=new e,a=new i,o=new r,l=new WeakMap,c=new WeakMap,d={},h={},u={},f=new WeakMap,x=[],_=null,m=!1,p=null,M=null,w=null,v=null,b=null,E=null,A=null,g=new le(0,0,0),y=0,T=!1,R=null,I=null,L=null,P=null,D=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,K=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(G)[1]),B=K>=1):G.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),B=K>=2);let Z=null,nt={},Mt=n.getParameter(n.SCISSOR_BOX),wt=n.getParameter(n.VIEWPORT),lt=new Ie().fromArray(Mt),gt=new Ie().fromArray(wt);function Rt(N,ct,tt,ht){let xt=new Uint8Array(4),ot=n.createTexture();n.bindTexture(N,ot),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let It=0;It<tt;It++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ct,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,xt):n.texImage2D(ct+It,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xt);return ot}let H={};H[n.TEXTURE_2D]=Rt(n.TEXTURE_2D,n.TEXTURE_2D,1),H[n.TEXTURE_CUBE_MAP]=Rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[n.TEXTURE_2D_ARRAY]=Rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),H[n.TEXTURE_3D]=Rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),et(n.DEPTH_TEST),a.setFunc(as),Ft(!1),fe(zd),et(n.CULL_FACE),zt(fn);function et(N){d[N]!==!0&&(n.enable(N),d[N]=!0)}function ft(N){d[N]!==!1&&(n.disable(N),d[N]=!1)}function qt(N,ct){return u[N]!==ct?(n.bindFramebuffer(N,ct),u[N]=ct,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ct),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ct),!0):!1}function rt(N,ct){let tt=x,ht=!1;if(N){tt=f.get(ct),tt===void 0&&(tt=[],f.set(ct,tt));let xt=N.textures;if(tt.length!==xt.length||tt[0]!==n.COLOR_ATTACHMENT0){for(let ot=0,It=xt.length;ot<It;ot++)tt[ot]=n.COLOR_ATTACHMENT0+ot;tt.length=xt.length,ht=!0}}else tt[0]!==n.BACK&&(tt[0]=n.BACK,ht=!0);ht&&n.drawBuffers(tt)}function At(N){return _!==N?(n.useProgram(N),_=N,!0):!1}let te={[Er]:n.FUNC_ADD,[Gf]:n.FUNC_SUBTRACT,[Wf]:n.FUNC_REVERSE_SUBTRACT};te[Xf]=n.MIN,te[qf]=n.MAX;let $t={[$f]:n.ZERO,[Yf]:n.ONE,[Zf]:n.SRC_COLOR,[Wd]:n.SRC_ALPHA,[ep]:n.SRC_ALPHA_SATURATE,[Qf]:n.DST_COLOR,[Jf]:n.DST_ALPHA,[Kf]:n.ONE_MINUS_SRC_COLOR,[Xd]:n.ONE_MINUS_SRC_ALPHA,[tp]:n.ONE_MINUS_DST_COLOR,[jf]:n.ONE_MINUS_DST_ALPHA,[ip]:n.CONSTANT_COLOR,[np]:n.ONE_MINUS_CONSTANT_COLOR,[rp]:n.CONSTANT_ALPHA,[sp]:n.ONE_MINUS_CONSTANT_ALPHA};function zt(N,ct,tt,ht,xt,ot,It,Pt,ye,he){if(N===fn){m===!0&&(ft(n.BLEND),m=!1);return}if(m===!1&&(et(n.BLEND),m=!0),N!==Hf){if(N!==p||he!==T){if((M!==Er||b!==Er)&&(n.blendEquation(n.FUNC_ADD),M=Er,b=Er),he)switch(N){case ps:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vd:n.blendFunc(n.ONE,n.ONE);break;case Hd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Yt("WebGLState: Invalid blending: ",N);break}else switch(N){case ps:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vd:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Hd:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gd:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",N);break}w=null,v=null,E=null,A=null,g.set(0,0,0),y=0,p=N,T=he}return}xt=xt||ct,ot=ot||tt,It=It||ht,(ct!==M||xt!==b)&&(n.blendEquationSeparate(te[ct],te[xt]),M=ct,b=xt),(tt!==w||ht!==v||ot!==E||It!==A)&&(n.blendFuncSeparate($t[tt],$t[ht],$t[ot],$t[It]),w=tt,v=ht,E=ot,A=It),(Pt.equals(g)===!1||ye!==y)&&(n.blendColor(Pt.r,Pt.g,Pt.b,ye),g.copy(Pt),y=ye),p=N,T=!1}function Kt(N,ct){N.side===Li?ft(n.CULL_FACE):et(n.CULL_FACE);let tt=N.side===xi;ct&&(tt=!tt),Ft(tt),N.blending===ps&&N.transparent===!1?zt(fn):zt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);let ht=N.stencilWrite;o.setTest(ht),ht&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),be(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?et(n.SAMPLE_ALPHA_TO_COVERAGE):ft(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(N){R!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),R=N)}function fe(N){N!==Bf?(et(n.CULL_FACE),N!==I&&(N===zd?n.cullFace(n.BACK):N===zf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ft(n.CULL_FACE),I=N}function Ee(N){N!==L&&(B&&n.lineWidth(N),L=N)}function be(N,ct,tt){N?(et(n.POLYGON_OFFSET_FILL),(P!==ct||D!==tt)&&(P=ct,D=tt,a.getReversed()&&(ct=-ct),n.polygonOffset(ct,tt))):ft(n.POLYGON_OFFSET_FILL)}function ae(N){N?et(n.SCISSOR_TEST):ft(n.SCISSOR_TEST)}function Se(N){N===void 0&&(N=n.TEXTURE0+V-1),Z!==N&&(n.activeTexture(N),Z=N)}function F(N,ct,tt){tt===void 0&&(Z===null?tt=n.TEXTURE0+V-1:tt=Z);let ht=nt[tt];ht===void 0&&(ht={type:void 0,texture:void 0},nt[tt]=ht),(ht.type!==N||ht.texture!==ct)&&(Z!==tt&&(n.activeTexture(tt),Z=tt),n.bindTexture(N,ct||H[N]),ht.type=N,ht.texture=ct)}function Ce(){let N=nt[Z];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function de(){try{n.compressedTexImage2D(...arguments)}catch(N){Yt("WebGLState:",N)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(N){Yt("WebGLState:",N)}}function S(){try{n.texSubImage2D(...arguments)}catch(N){Yt("WebGLState:",N)}}function z(){try{n.texSubImage3D(...arguments)}catch(N){Yt("WebGLState:",N)}}function q(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Yt("WebGLState:",N)}}function j(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Yt("WebGLState:",N)}}function dt(){try{n.texStorage2D(...arguments)}catch(N){Yt("WebGLState:",N)}}function Q(){try{n.texStorage3D(...arguments)}catch(N){Yt("WebGLState:",N)}}function it(){try{n.texImage2D(...arguments)}catch(N){Yt("WebGLState:",N)}}function st(){try{n.texImage3D(...arguments)}catch(N){Yt("WebGLState:",N)}}function mt(N){return h[N]!==void 0?h[N]:n.getParameter(N)}function Lt(N,ct){h[N]!==ct&&(n.pixelStorei(N,ct),h[N]=ct)}function yt(N){lt.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),lt.copy(N))}function vt(N){gt.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),gt.copy(N))}function Dt(N,ct){let tt=c.get(ct);tt===void 0&&(tt=new WeakMap,c.set(ct,tt));let ht=tt.get(N);ht===void 0&&(ht=n.getUniformBlockIndex(ct,N.name),tt.set(N,ht))}function Ot(N,ct){let ht=c.get(ct).get(N);l.get(ct)!==ht&&(n.uniformBlockBinding(ct,ht,N.__bindingPointIndex),l.set(ct,ht))}function Nt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},h={},Z=null,nt={},u={},f=new WeakMap,x=[],_=null,m=!1,p=null,M=null,w=null,v=null,b=null,E=null,A=null,g=new le(0,0,0),y=0,T=!1,R=null,I=null,L=null,P=null,D=null,lt.set(0,0,n.canvas.width,n.canvas.height),gt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:et,disable:ft,bindFramebuffer:qt,drawBuffers:rt,useProgram:At,setBlending:zt,setMaterial:Kt,setFlipSided:Ft,setCullFace:fe,setLineWidth:Ee,setPolygonOffset:be,setScissorTest:ae,activeTexture:Se,bindTexture:F,unbindTexture:Ce,compressedTexImage2D:de,compressedTexImage3D:k,texImage2D:it,texImage3D:st,pixelStorei:Lt,getParameter:mt,updateUBOMapping:Dt,uniformBlockBinding:Ot,texStorage2D:dt,texStorage3D:Q,texSubImage2D:S,texSubImage3D:z,compressedTexSubImage2D:q,compressedTexSubImage3D:j,scissor:yt,viewport:vt,reset:Nt}}function D1(n,t,e,i,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Wt,d=new WeakMap,h=new Set,u,f=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(k,S){return x?new OffscreenCanvas(k,S):aa("canvas")}function m(k,S,z){let q=1,j=de(k);if((j.width>z||j.height>z)&&(q=z/Math.max(j.width,j.height)),q<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let dt=Math.floor(q*j.width),Q=Math.floor(q*j.height);u===void 0&&(u=_(dt,Q));let it=S?_(dt,Q):u;return it.width=dt,it.height=Q,it.getContext("2d").drawImage(k,0,0,dt,Q),Xt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+dt+"x"+Q+")."),it}else return"data"in k&&Xt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),k;return k}function p(k){return k.generateMipmaps}function M(k){n.generateMipmap(k)}function w(k){return k.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?n.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(k,S,z,q,j,dt=!1){if(k!==null){if(n[k]!==void 0)return n[k];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Q;q&&(Q=t.get("EXT_texture_norm16"),Q||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=S;if(S===n.RED&&(z===n.FLOAT&&(it=n.R32F),z===n.HALF_FLOAT&&(it=n.R16F),z===n.UNSIGNED_BYTE&&(it=n.R8),z===n.UNSIGNED_SHORT&&Q&&(it=Q.R16_EXT),z===n.SHORT&&Q&&(it=Q.R16_SNORM_EXT)),S===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(it=n.R8UI),z===n.UNSIGNED_SHORT&&(it=n.R16UI),z===n.UNSIGNED_INT&&(it=n.R32UI),z===n.BYTE&&(it=n.R8I),z===n.SHORT&&(it=n.R16I),z===n.INT&&(it=n.R32I)),S===n.RG&&(z===n.FLOAT&&(it=n.RG32F),z===n.HALF_FLOAT&&(it=n.RG16F),z===n.UNSIGNED_BYTE&&(it=n.RG8),z===n.UNSIGNED_SHORT&&Q&&(it=Q.RG16_EXT),z===n.SHORT&&Q&&(it=Q.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(it=n.RG8UI),z===n.UNSIGNED_SHORT&&(it=n.RG16UI),z===n.UNSIGNED_INT&&(it=n.RG32UI),z===n.BYTE&&(it=n.RG8I),z===n.SHORT&&(it=n.RG16I),z===n.INT&&(it=n.RG32I)),S===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(it=n.RGB8UI),z===n.UNSIGNED_SHORT&&(it=n.RGB16UI),z===n.UNSIGNED_INT&&(it=n.RGB32UI),z===n.BYTE&&(it=n.RGB8I),z===n.SHORT&&(it=n.RGB16I),z===n.INT&&(it=n.RGB32I)),S===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(it=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(it=n.RGBA16UI),z===n.UNSIGNED_INT&&(it=n.RGBA32UI),z===n.BYTE&&(it=n.RGBA8I),z===n.SHORT&&(it=n.RGBA16I),z===n.INT&&(it=n.RGBA32I)),S===n.RGB&&(z===n.UNSIGNED_SHORT&&Q&&(it=Q.RGB16_EXT),z===n.SHORT&&Q&&(it=Q.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(it=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(it=n.R11F_G11F_B10F)),S===n.RGBA){let st=dt?ra:oe.getTransfer(j);z===n.FLOAT&&(it=n.RGBA32F),z===n.HALF_FLOAT&&(it=n.RGBA16F),z===n.UNSIGNED_BYTE&&(it=st===ge?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&Q&&(it=Q.RGBA16_EXT),z===n.SHORT&&Q&&(it=Q.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(it=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(it=n.RGB5_A1)}return(it===n.R16F||it===n.R32F||it===n.RG16F||it===n.RG32F||it===n.RGBA16F||it===n.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function b(k,S){let z;return k?S===null||S===rn||S===gs?z=n.DEPTH24_STENCIL8:S===sn?z=n.DEPTH32F_STENCIL8:S===ms&&(z=n.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===rn||S===gs?z=n.DEPTH_COMPONENT24:S===sn?z=n.DEPTH_COMPONENT32F:S===ms&&(z=n.DEPTH_COMPONENT16),z}function E(k,S){return p(k)===!0||k.isFramebufferTexture&&k.minFilter!==$e&&k.minFilter!==Ve?Math.log2(Math.max(S.width,S.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?S.mipmaps.length:1}function A(k){let S=k.target;S.removeEventListener("dispose",A),y(S),S.isVideoTexture&&d.delete(S),S.isHTMLTexture&&h.delete(S)}function g(k){let S=k.target;S.removeEventListener("dispose",g),R(S)}function y(k){let S=i.get(k);if(S.__webglInit===void 0)return;let z=k.source,q=f.get(z);if(q){let j=q[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&T(k),Object.keys(q).length===0&&f.delete(z)}i.remove(k)}function T(k){let S=i.get(k);n.deleteTexture(S.__webglTexture);let z=k.source,q=f.get(z);delete q[S.__cacheKey],a.memory.textures--}function R(k){let S=i.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),i.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(S.__webglFramebuffer[q]))for(let j=0;j<S.__webglFramebuffer[q].length;j++)n.deleteFramebuffer(S.__webglFramebuffer[q][j]);else n.deleteFramebuffer(S.__webglFramebuffer[q]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[q])}else{if(Array.isArray(S.__webglFramebuffer))for(let q=0;q<S.__webglFramebuffer.length;q++)n.deleteFramebuffer(S.__webglFramebuffer[q]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let q=0;q<S.__webglColorRenderbuffer.length;q++)S.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[q]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let z=k.textures;for(let q=0,j=z.length;q<j;q++){let dt=i.get(z[q]);dt.__webglTexture&&(n.deleteTexture(dt.__webglTexture),a.memory.textures--),i.remove(z[q])}i.remove(k)}let I=0;function L(){I=0}function P(){return I}function D(k){I=k}function V(){let k=I;return k>=r.maxTextures&&Xt("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+r.maxTextures),I+=1,k}function B(k){let S=[];return S.push(k.wrapS),S.push(k.wrapT),S.push(k.wrapR||0),S.push(k.magFilter),S.push(k.minFilter),S.push(k.anisotropy),S.push(k.internalFormat),S.push(k.format),S.push(k.type),S.push(k.generateMipmaps),S.push(k.premultiplyAlpha),S.push(k.flipY),S.push(k.unpackAlignment),S.push(k.colorSpace),S.join()}function K(k,S){let z=i.get(k);if(k.isVideoTexture&&F(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&z.__version!==k.version){let q=k.image;if(q===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(z,k,S);return}}else k.isExternalTexture&&(z.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+S)}function G(k,S){let z=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&z.__version!==k.version){ft(z,k,S);return}else k.isExternalTexture&&(z.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+S)}function Z(k,S){let z=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&z.__version!==k.version){ft(z,k,S);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+S)}function nt(k,S){let z=i.get(k);if(k.isCubeDepthTexture!==!0&&k.version>0&&z.__version!==k.version){qt(z,k,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+S)}let Mt={[Wo]:n.REPEAT,[cn]:n.CLAMP_TO_EDGE,[Xo]:n.MIRRORED_REPEAT},wt={[$e]:n.NEAREST,[lp]:n.NEAREST_MIPMAP_NEAREST,[Ea]:n.NEAREST_MIPMAP_LINEAR,[Ve]:n.LINEAR,[wl]:n.LINEAR_MIPMAP_NEAREST,[er]:n.LINEAR_MIPMAP_LINEAR},lt={[hp]:n.NEVER,[xp]:n.ALWAYS,[fp]:n.LESS,[oc]:n.LEQUAL,[pp]:n.EQUAL,[lc]:n.GEQUAL,[mp]:n.GREATER,[gp]:n.NOTEQUAL};function gt(k,S){if(S.type===sn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Ve||S.magFilter===wl||S.magFilter===Ea||S.magFilter===er||S.minFilter===Ve||S.minFilter===wl||S.minFilter===Ea||S.minFilter===er)&&Xt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(k,n.TEXTURE_WRAP_S,Mt[S.wrapS]),n.texParameteri(k,n.TEXTURE_WRAP_T,Mt[S.wrapT]),(k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY)&&n.texParameteri(k,n.TEXTURE_WRAP_R,Mt[S.wrapR]),n.texParameteri(k,n.TEXTURE_MAG_FILTER,wt[S.magFilter]),n.texParameteri(k,n.TEXTURE_MIN_FILTER,wt[S.minFilter]),S.compareFunction&&(n.texParameteri(k,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(k,n.TEXTURE_COMPARE_FUNC,lt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===$e||S.minFilter!==Ea&&S.minFilter!==er||S.type===sn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(k,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Rt(k,S){let z=!1;k.__webglInit===void 0&&(k.__webglInit=!0,S.addEventListener("dispose",A));let q=S.source,j=f.get(q);j===void 0&&(j={},f.set(q,j));let dt=B(S);if(dt!==k.__cacheKey){j[dt]===void 0&&(j[dt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),j[dt].usedTimes++;let Q=j[k.__cacheKey];Q!==void 0&&(j[k.__cacheKey].usedTimes--,Q.usedTimes===0&&T(S)),k.__cacheKey=dt,k.__webglTexture=j[dt].texture}return z}function H(k,S,z){return Math.floor(Math.floor(k/z)/S)}function et(k,S,z,q){let dt=k.updateRanges;if(dt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,z,q,S.data);else{dt.sort((Lt,yt)=>Lt.start-yt.start);let Q=0;for(let Lt=1;Lt<dt.length;Lt++){let yt=dt[Q],vt=dt[Lt],Dt=yt.start+yt.count,Ot=H(vt.start,S.width,4),Nt=H(yt.start,S.width,4);vt.start<=Dt+1&&Ot===Nt&&H(vt.start+vt.count-1,S.width,4)===Ot?yt.count=Math.max(yt.count,vt.start+vt.count-yt.start):(++Q,dt[Q]=vt)}dt.length=Q+1;let it=e.getParameter(n.UNPACK_ROW_LENGTH),st=e.getParameter(n.UNPACK_SKIP_PIXELS),mt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let Lt=0,yt=dt.length;Lt<yt;Lt++){let vt=dt[Lt],Dt=Math.floor(vt.start/4),Ot=Math.ceil(vt.count/4),Nt=Dt%S.width,N=Math.floor(Dt/S.width),ct=Ot,tt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Nt),e.pixelStorei(n.UNPACK_SKIP_ROWS,N),e.texSubImage2D(n.TEXTURE_2D,0,Nt,N,ct,tt,z,q,S.data)}k.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,it),e.pixelStorei(n.UNPACK_SKIP_PIXELS,st),e.pixelStorei(n.UNPACK_SKIP_ROWS,mt)}}function ft(k,S,z){let q=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(q=n.TEXTURE_3D);let j=Rt(k,S),dt=S.source;e.bindTexture(q,k.__webglTexture,n.TEXTURE0+z);let Q=i.get(dt);if(dt.version!==Q.__version||j===!0){if(e.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let tt=oe.getPrimaries(oe.workingColorSpace),ht=S.colorSpace===Rn?null:oe.getPrimaries(S.colorSpace),xt=S.colorSpace===Rn||tt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let st=m(S.image,!1,r.maxTextureSize);st=Ce(S,st);let mt=s.convert(S.format,S.colorSpace),Lt=s.convert(S.type),yt=v(S.internalFormat,mt,Lt,S.normalized,S.colorSpace,S.isVideoTexture);gt(q,S);let vt,Dt=S.mipmaps,Ot=S.isVideoTexture!==!0,Nt=Q.__version===void 0||j===!0,N=dt.dataReady,ct=E(S,st);if(S.isDepthTexture)yt=b(S.format===ir,S.type),Nt&&(Ot?e.texStorage2D(n.TEXTURE_2D,1,yt,st.width,st.height):e.texImage2D(n.TEXTURE_2D,0,yt,st.width,st.height,0,mt,Lt,null));else if(S.isDataTexture)if(Dt.length>0){Ot&&Nt&&e.texStorage2D(n.TEXTURE_2D,ct,yt,Dt[0].width,Dt[0].height);for(let tt=0,ht=Dt.length;tt<ht;tt++)vt=Dt[tt],Ot?N&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,vt.width,vt.height,mt,Lt,vt.data):e.texImage2D(n.TEXTURE_2D,tt,yt,vt.width,vt.height,0,mt,Lt,vt.data);S.generateMipmaps=!1}else Ot?(Nt&&e.texStorage2D(n.TEXTURE_2D,ct,yt,st.width,st.height),N&&et(S,st,mt,Lt)):e.texImage2D(n.TEXTURE_2D,0,yt,st.width,st.height,0,mt,Lt,st.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ot&&Nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ct,yt,Dt[0].width,Dt[0].height,st.depth);for(let tt=0,ht=Dt.length;tt<ht;tt++)if(vt=Dt[tt],S.format!==Xi)if(mt!==null)if(Ot){if(N)if(S.layerUpdates.size>0){let xt=gu(vt.width,vt.height,S.format,S.type);for(let ot of S.layerUpdates){let It=vt.data.subarray(ot*xt/vt.data.BYTES_PER_ELEMENT,(ot+1)*xt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,ot,vt.width,vt.height,1,mt,It)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,vt.width,vt.height,st.depth,mt,vt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,tt,yt,vt.width,vt.height,st.depth,0,vt.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?N&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,vt.width,vt.height,st.depth,mt,Lt,vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,tt,yt,vt.width,vt.height,st.depth,0,mt,Lt,vt.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Ot&&Nt&&e.texStorage2D(n.TEXTURE_2D,ct,yt,Dt[0].width,Dt[0].height);for(let tt=0,ht=Dt.length;tt<ht;tt++)vt=Dt[tt],S.format!==Xi?mt!==null?Ot?N&&e.compressedTexSubImage2D(n.TEXTURE_2D,tt,0,0,vt.width,vt.height,mt,vt.data):e.compressedTexImage2D(n.TEXTURE_2D,tt,yt,vt.width,vt.height,0,vt.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?N&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,vt.width,vt.height,mt,Lt,vt.data):e.texImage2D(n.TEXTURE_2D,tt,yt,vt.width,vt.height,0,mt,Lt,vt.data)}else if(S.isDataArrayTexture)if(Ot){if(Nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ct,yt,st.width,st.height,st.depth),N)if(S.layerUpdates.size>0){let tt=gu(st.width,st.height,S.format,S.type);for(let ht of S.layerUpdates){let xt=st.data.subarray(ht*tt/st.data.BYTES_PER_ELEMENT,(ht+1)*tt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ht,st.width,st.height,1,mt,Lt,xt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,mt,Lt,st.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,yt,st.width,st.height,st.depth,0,mt,Lt,st.data);else if(S.isData3DTexture)Ot?(Nt&&e.texStorage3D(n.TEXTURE_3D,ct,yt,st.width,st.height,st.depth),N&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,mt,Lt,st.data)):e.texImage3D(n.TEXTURE_3D,0,yt,st.width,st.height,st.depth,0,mt,Lt,st.data);else if(S.isFramebufferTexture){if(Nt)if(Ot)e.texStorage2D(n.TEXTURE_2D,ct,yt,st.width,st.height);else{let tt=st.width,ht=st.height;for(let xt=0;xt<ct;xt++)e.texImage2D(n.TEXTURE_2D,xt,yt,tt,ht,0,mt,Lt,null),tt>>=1,ht>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let tt=n.canvas;if(tt.hasAttribute("layoutsubtree")||tt.setAttribute("layoutsubtree","true"),st.parentNode!==tt){tt.appendChild(st),h.add(S),tt.onpaint=ht=>{let xt=ht.changedElements;for(let ot of h)xt.includes(ot.image)&&(ot.needsUpdate=!0)},tt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,st);else{let xt=n.RGBA,ot=n.RGBA,It=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,xt,ot,It,st)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Dt.length>0){if(Ot&&Nt){let tt=de(Dt[0]);e.texStorage2D(n.TEXTURE_2D,ct,yt,tt.width,tt.height)}for(let tt=0,ht=Dt.length;tt<ht;tt++)vt=Dt[tt],Ot?N&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,mt,Lt,vt):e.texImage2D(n.TEXTURE_2D,tt,yt,mt,Lt,vt);S.generateMipmaps=!1}else if(Ot){if(Nt){let tt=de(st);e.texStorage2D(n.TEXTURE_2D,ct,yt,tt.width,tt.height)}N&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,Lt,st)}else e.texImage2D(n.TEXTURE_2D,0,yt,mt,Lt,st);p(S)&&M(q),Q.__version=dt.version,S.onUpdate&&S.onUpdate(S)}k.__version=S.version}function qt(k,S,z){if(S.image.length!==6)return;let q=Rt(k,S),j=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+z);let dt=i.get(j);if(j.version!==dt.__version||q===!0){e.activeTexture(n.TEXTURE0+z);let Q=oe.getPrimaries(oe.workingColorSpace),it=S.colorSpace===Rn?null:oe.getPrimaries(S.colorSpace),st=S.colorSpace===Rn||Q===it?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let mt=S.isCompressedTexture||S.image[0].isCompressedTexture,Lt=S.image[0]&&S.image[0].isDataTexture,yt=[];for(let ot=0;ot<6;ot++)!mt&&!Lt?yt[ot]=m(S.image[ot],!0,r.maxCubemapSize):yt[ot]=Lt?S.image[ot].image:S.image[ot],yt[ot]=Ce(S,yt[ot]);let vt=yt[0],Dt=s.convert(S.format,S.colorSpace),Ot=s.convert(S.type),Nt=v(S.internalFormat,Dt,Ot,S.normalized,S.colorSpace),N=S.isVideoTexture!==!0,ct=dt.__version===void 0||q===!0,tt=j.dataReady,ht=E(S,vt);gt(n.TEXTURE_CUBE_MAP,S);let xt;if(mt){N&&ct&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ht,Nt,vt.width,vt.height);for(let ot=0;ot<6;ot++){xt=yt[ot].mipmaps;for(let It=0;It<xt.length;It++){let Pt=xt[It];S.format!==Xi?Dt!==null?N?tt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,It,0,0,Pt.width,Pt.height,Dt,Pt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,It,Nt,Pt.width,Pt.height,0,Pt.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,It,0,0,Pt.width,Pt.height,Dt,Ot,Pt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,It,Nt,Pt.width,Pt.height,0,Dt,Ot,Pt.data)}}}else{if(xt=S.mipmaps,N&&ct){xt.length>0&&ht++;let ot=de(yt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ht,Nt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(Lt){N?tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,yt[ot].width,yt[ot].height,Dt,Ot,yt[ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Nt,yt[ot].width,yt[ot].height,0,Dt,Ot,yt[ot].data);for(let It=0;It<xt.length;It++){let ye=xt[It].image[ot].image;N?tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,It+1,0,0,ye.width,ye.height,Dt,Ot,ye.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,It+1,Nt,ye.width,ye.height,0,Dt,Ot,ye.data)}}else{N?tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Dt,Ot,yt[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Nt,Dt,Ot,yt[ot]);for(let It=0;It<xt.length;It++){let Pt=xt[It];N?tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,It+1,0,0,Dt,Ot,Pt.image[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,It+1,Nt,Dt,Ot,Pt.image[ot])}}}p(S)&&M(n.TEXTURE_CUBE_MAP),dt.__version=j.version,S.onUpdate&&S.onUpdate(S)}k.__version=S.version}function rt(k,S,z,q,j,dt){let Q=s.convert(z.format,z.colorSpace),it=s.convert(z.type),st=v(z.internalFormat,Q,it,z.normalized,z.colorSpace),mt=i.get(S),Lt=i.get(z);if(Lt.__renderTarget=S,!mt.__hasExternalTextures){let yt=Math.max(1,S.width>>dt),vt=Math.max(1,S.height>>dt);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,dt,st,yt,vt,S.depth,0,Q,it,null):e.texImage2D(j,dt,st,yt,vt,0,Q,it,null)}e.bindFramebuffer(n.FRAMEBUFFER,k),Se(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,j,Lt.__webglTexture,0,ae(S)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,j,Lt.__webglTexture,dt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function At(k,S,z){if(n.bindRenderbuffer(n.RENDERBUFFER,k),S.depthBuffer){let q=S.depthTexture,j=q&&q.isDepthTexture?q.type:null,dt=b(S.stencilBuffer,j),Q=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Se(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae(S),dt,S.width,S.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae(S),dt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,dt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,k)}else{let q=S.textures;for(let j=0;j<q.length;j++){let dt=q[j],Q=s.convert(dt.format,dt.colorSpace),it=s.convert(dt.type),st=v(dt.internalFormat,Q,it,dt.normalized,dt.colorSpace);Se(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae(S),st,S.width,S.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae(S),st,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,st,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function te(k,S,z){let q=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,k),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(S.depthTexture);if(j.__renderTarget=S,(!j.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),q){if(j.__webglInit===void 0&&(j.__webglInit=!0,S.depthTexture.addEventListener("dispose",A)),j.__webglTexture===void 0){j.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),gt(n.TEXTURE_CUBE_MAP,S.depthTexture);let mt=s.convert(S.depthTexture.format),Lt=s.convert(S.depthTexture.type),yt;S.depthTexture.format===dn?yt=n.DEPTH_COMPONENT24:S.depthTexture.format===ir&&(yt=n.DEPTH24_STENCIL8);for(let vt=0;vt<6;vt++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,yt,S.width,S.height,0,mt,Lt,null)}}else K(S.depthTexture,0);let dt=j.__webglTexture,Q=ae(S),it=q?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,st=S.depthTexture.format===ir?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===dn)Se(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,it,dt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,st,it,dt,0);else if(S.depthTexture.format===ir)Se(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,it,dt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,st,it,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $t(k){let S=i.get(k),z=k.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==k.depthTexture){let q=k.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),q){let j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,q.removeEventListener("dispose",j)};q.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=q}if(k.depthTexture&&!S.__autoAllocateDepthBuffer)if(z)for(let q=0;q<6;q++)te(S.__webglFramebuffer[q],k,q);else{let q=k.texture.mipmaps;q&&q.length>0?te(S.__webglFramebuffer[0],k,0):te(S.__webglFramebuffer,k,0)}else if(z){S.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[q]),S.__webglDepthbuffer[q]===void 0)S.__webglDepthbuffer[q]=n.createRenderbuffer(),At(S.__webglDepthbuffer[q],k,!1);else{let j=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=S.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,dt)}}else{let q=k.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),At(S.__webglDepthbuffer,k,!1);else{let j=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,dt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function zt(k,S,z){let q=i.get(k);S!==void 0&&rt(q.__webglFramebuffer,k,k.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&$t(k)}function Kt(k){let S=k.texture,z=i.get(k),q=i.get(S);k.addEventListener("dispose",g);let j=k.textures,dt=k.isWebGLCubeRenderTarget===!0,Q=j.length>1;if(Q||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=S.version,a.memory.textures++),dt){z.__webglFramebuffer=[];for(let it=0;it<6;it++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[it]=[];for(let st=0;st<S.mipmaps.length;st++)z.__webglFramebuffer[it][st]=n.createFramebuffer()}else z.__webglFramebuffer[it]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let it=0;it<S.mipmaps.length;it++)z.__webglFramebuffer[it]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(Q)for(let it=0,st=j.length;it<st;it++){let mt=i.get(j[it]);mt.__webglTexture===void 0&&(mt.__webglTexture=n.createTexture(),a.memory.textures++)}if(k.samples>0&&Se(k)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let it=0;it<j.length;it++){let st=j[it];z.__webglColorRenderbuffer[it]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[it]);let mt=s.convert(st.format,st.colorSpace),Lt=s.convert(st.type),yt=v(st.internalFormat,mt,Lt,st.normalized,st.colorSpace,k.isXRRenderTarget===!0),vt=ae(k);n.renderbufferStorageMultisample(n.RENDERBUFFER,vt,yt,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.RENDERBUFFER,z.__webglColorRenderbuffer[it])}n.bindRenderbuffer(n.RENDERBUFFER,null),k.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),At(z.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(dt){e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),gt(n.TEXTURE_CUBE_MAP,S);for(let it=0;it<6;it++)if(S.mipmaps&&S.mipmaps.length>0)for(let st=0;st<S.mipmaps.length;st++)rt(z.__webglFramebuffer[it][st],k,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,st);else rt(z.__webglFramebuffer[it],k,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);p(S)&&M(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Q){for(let it=0,st=j.length;it<st;it++){let mt=j[it],Lt=i.get(mt),yt=n.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(yt=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(yt,Lt.__webglTexture),gt(yt,mt),rt(z.__webglFramebuffer,k,mt,n.COLOR_ATTACHMENT0+it,yt,0),p(mt)&&M(yt)}e.unbindTexture()}else{let it=n.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(it=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(it,q.__webglTexture),gt(it,S),S.mipmaps&&S.mipmaps.length>0)for(let st=0;st<S.mipmaps.length;st++)rt(z.__webglFramebuffer[st],k,S,n.COLOR_ATTACHMENT0,it,st);else rt(z.__webglFramebuffer,k,S,n.COLOR_ATTACHMENT0,it,0);p(S)&&M(it),e.unbindTexture()}k.depthBuffer&&$t(k)}function Ft(k){let S=k.textures;for(let z=0,q=S.length;z<q;z++){let j=S[z];if(p(j)){let dt=w(k),Q=i.get(j).__webglTexture;e.bindTexture(dt,Q),M(dt),e.unbindTexture()}}}let fe=[],Ee=[];function be(k){if(k.samples>0){if(Se(k)===!1){let S=k.textures,z=k.width,q=k.height,j=n.COLOR_BUFFER_BIT,dt=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=i.get(k),it=S.length>1;if(it)for(let mt=0;mt<S.length;mt++)e.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Q.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Q.__webglMultisampledFramebuffer);let st=k.texture.mipmaps;st&&st.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Q.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Q.__webglFramebuffer);for(let mt=0;mt<S.length;mt++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),it){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Q.__webglColorRenderbuffer[mt]);let Lt=i.get(S[mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Lt,0)}n.blitFramebuffer(0,0,z,q,0,0,z,q,j,n.NEAREST),l===!0&&(fe.length=0,Ee.length=0,fe.push(n.COLOR_ATTACHMENT0+mt),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&(fe.push(dt),Ee.push(dt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ee)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,fe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),it)for(let mt=0;mt<S.length;mt++){e.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,Q.__webglColorRenderbuffer[mt]);let Lt=i.get(S[mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Q.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,Lt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Q.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&l){let S=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function ae(k){return Math.min(r.maxSamples,k.samples)}function Se(k){let S=i.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function F(k){let S=a.render.frame;d.get(k)!==S&&(d.set(k,S),k.update())}function Ce(k,S){let z=k.colorSpace,q=k.format,j=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||z!==na&&z!==Rn&&(oe.getTransfer(z)===ge?(q!==Xi||j!==Di)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",z)),S}function de(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=L,this.getTextureUnits=P,this.setTextureUnits=D,this.setTexture2D=K,this.setTexture2DArray=G,this.setTexture3D=Z,this.setTextureCube=nt,this.rebindTextures=zt,this.setupRenderTarget=Kt,this.updateRenderTargetMipmap=Ft,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=Se,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function U1(n,t){function e(i,r=Rn){let s,a=oe.getTransfer(r);if(i===Di)return n.UNSIGNED_BYTE;if(i===Tl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Al)return n.UNSIGNED_SHORT_5_5_5_1;if(i===nu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ru)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===eu)return n.BYTE;if(i===iu)return n.SHORT;if(i===ms)return n.UNSIGNED_SHORT;if(i===El)return n.INT;if(i===rn)return n.UNSIGNED_INT;if(i===sn)return n.FLOAT;if(i===an)return n.HALF_FLOAT;if(i===su)return n.ALPHA;if(i===au)return n.RGB;if(i===Xi)return n.RGBA;if(i===dn)return n.DEPTH_COMPONENT;if(i===ir)return n.DEPTH_STENCIL;if(i===ou)return n.RED;if(i===Cl)return n.RED_INTEGER;if(i===nr)return n.RG;if(i===Rl)return n.RG_INTEGER;if(i===Pl)return n.RGBA_INTEGER;if(i===Ta||i===Aa||i===Ca||i===Ra)if(a===ge)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ta)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ca)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ta)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Aa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ca)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ra)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Il||i===kl||i===Ll||i===Dl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Il)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===kl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ll)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Dl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ul||i===Nl||i===Fl||i===Ol||i===Bl||i===Pa||i===zl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ul||i===Nl)return a===ge?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Fl)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ol)return s.COMPRESSED_R11_EAC;if(i===Bl)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Pa)return s.COMPRESSED_RG11_EAC;if(i===zl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Vl||i===Hl||i===Gl||i===Wl||i===Xl||i===ql||i===$l||i===Yl||i===Zl||i===Kl||i===Jl||i===jl||i===Ql||i===tc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Vl)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hl)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gl)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wl)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xl)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ql)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$l)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yl)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zl)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Kl)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jl)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jl)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ql)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===tc)return a===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ec||i===ic||i===nc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===ec)return a===ge?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ic)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===rc||i===sc||i===Ia||i===ac)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===rc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===sc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ia)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ac)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===gs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var N1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new pa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new gi({vertexShader:N1,fragmentShader:F1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new Cn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nu=class extends un{constructor(t,e){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,d=null,h=null,u=null,f=null,x=null,_=typeof XRWebGLBinding<"u",m=new Uu,p={},M=e.getContextAttributes(),w=null,v=null,b=[],E=[],A=new Wt,g=null,y=null,T=new ri;T.viewport=new Ie;let R=new ri;R.viewport=new Ie;let I=[T,R],L=new yl,P=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let et=b[H];return et===void 0&&(et=new ds,b[H]=et),et.getTargetRaySpace()},this.getControllerGrip=function(H){let et=b[H];return et===void 0&&(et=new ds,b[H]=et),et.getGripSpace()},this.getHand=function(H){let et=b[H];return et===void 0&&(et=new ds,b[H]=et),et.getHandSpace()};function V(H){let et=E.indexOf(H.inputSource);if(et===-1)return;let ft=b[et];ft!==void 0&&(ft.update(H.inputSource,H.frame,c||a),ft.dispatchEvent({type:H.type,data:H.inputSource}))}function B(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",K);for(let H=0;H<b.length;H++){let et=E[H];et!==null&&(E[H]=null,b[H].disconnect(et))}P=null,D=null,m.reset();for(let H in p)delete p[H];if(t.setRenderTarget(w),f=null,u=null,h=null,r=null,v=null,Rt.stop(),i.isPresenting=!1,t.setPixelRatio(g),t.setSize(A.width,A.height,!1),y!==null){let H=y.camera;H.fov=y.fov,H.zoom=y.zoom,H.updateProjectionMatrix(),y=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){s=H,i.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,i.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(r,e)),h},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(w=t.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",B),r.addEventListener("inputsourceschange",K),M.xrCompatible!==!0&&await e.makeXRCompatible(),g=t.getPixelRatio(),t.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,qt=null,rt=null;M.depth&&(rt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=M.stencil?ir:dn,qt=M.stencil?gs:rn);let At={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(At),r.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Si(u.textureWidth,u.textureHeight,{format:Xi,type:Di,depthTexture:new Yn(u.textureWidth,u.textureHeight,qt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ft={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,e,ft),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Si(f.framebufferWidth,f.framebufferHeight,{format:Xi,type:Di,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Rt.setContext(r),Rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(H){for(let et=0;et<H.removed.length;et++){let ft=H.removed[et],qt=E.indexOf(ft);qt>=0&&(E[qt]=null,b[qt].disconnect(ft))}for(let et=0;et<H.added.length;et++){let ft=H.added[et],qt=E.indexOf(ft);if(qt===-1){for(let At=0;At<b.length;At++)if(At>=E.length){E.push(ft),qt=At;break}else if(E[At]===null){E[At]=ft,qt=At;break}if(qt===-1)break}let rt=b[qt];rt&&rt.connect(ft)}}let G=new O,Z=new O;function nt(H,et,ft){G.setFromMatrixPosition(et.matrixWorld),Z.setFromMatrixPosition(ft.matrixWorld);let qt=G.distanceTo(Z),rt=et.projectionMatrix.elements,At=ft.projectionMatrix.elements,te=rt[14]/(rt[10]-1),$t=rt[14]/(rt[10]+1),zt=(rt[9]+1)/rt[5],Kt=(rt[9]-1)/rt[5],Ft=(rt[8]-1)/rt[0],fe=(At[8]+1)/At[0],Ee=te*Ft,be=te*fe,ae=qt/(-Ft+fe),Se=ae*-Ft;if(et.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Se),H.translateZ(ae),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),rt[10]===-1)H.projectionMatrix.copy(et.projectionMatrix),H.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let F=te+ae,Ce=$t+ae,de=Ee-Se,k=be+(qt-Se),S=zt*$t/Ce*F,z=Kt*$t/Ce*F;H.projectionMatrix.makePerspective(de,k,S,z,F,Ce),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function Mt(H,et){et===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(et.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;let et=H.near,ft=H.far;m.texture!==null&&(m.depthNear>0&&(et=m.depthNear),m.depthFar>0&&(ft=m.depthFar)),L.near=R.near=T.near=et,L.far=R.far=T.far=ft,(P!==L.near||D!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),P=L.near,D=L.far),L.layers.mask=H.layers.mask|6,T.layers.mask=L.layers.mask&-5,R.layers.mask=L.layers.mask&-3;let qt=H.parent,rt=L.cameras;Mt(L,qt);for(let At=0;At<rt.length;At++)Mt(rt[At],qt);rt.length===2?nt(L,T,R):L.projectionMatrix.copy(T.projectionMatrix),y===null&&H.isPerspectiveCamera&&(y={camera:H,fov:H.fov,zoom:H.zoom}),wt(H,L,qt)};function wt(H,et,ft){ft===null?H.matrix.copy(et.matrixWorld):(H.matrix.copy(ft.matrixWorld),H.matrix.invert(),H.matrix.multiply(et.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(et.projectionMatrix),H.projectionMatrixInverse.copy(et.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=ls*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(H){l=H,u!==null&&(u.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(H){return p[H]};let lt=null;function gt(H,et){if(d=et.getViewerPose(c||a),x=et,d!==null){let ft=d.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let qt=!1;ft.length!==L.cameras.length&&(L.cameras.length=0,qt=!0);for(let $t=0;$t<ft.length;$t++){let zt=ft[$t],Kt=null;if(f!==null)Kt=f.getViewport(zt);else{let fe=h.getViewSubImage(u,zt);Kt=fe.viewport,$t===0&&(t.setRenderTargetTextures(v,fe.colorTexture,fe.depthStencilTexture),t.setRenderTarget(v))}let Ft=I[$t];Ft===void 0&&(Ft=new ri,Ft.layers.enable($t),Ft.viewport=new Ie,I[$t]=Ft),Ft.matrix.fromArray(zt.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(zt.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),$t===0&&(L.matrix.copy(Ft.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),qt===!0&&L.cameras.push(Ft)}let rt=r.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){h=i.getBinding();let $t=h.getDepthInformation(ft[0]);$t&&$t.isValid&&$t.texture&&m.init($t,r.renderState)}if(rt&&rt.includes("camera-access")&&_){t.state.unbindTexture(),h=i.getBinding();for(let $t=0;$t<ft.length;$t++){let zt=ft[$t].camera;if(zt){let Kt=p[zt];Kt||(Kt=new pa,p[zt]=Kt);let Ft=h.getCameraImage(zt);Kt.sourceTexture=Ft}}}}for(let ft=0;ft<b.length;ft++){let qt=E[ft],rt=b[ft];qt!==null&&rt!==void 0&&rt.update(qt,et,c||a)}lt&&lt(H,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),x=null}let Rt=new Yp;Rt.setAnimationLoop(gt),this.setAnimationLoop=function(H){lt=H},this.dispose=function(){}}},O1=new Ue,tm=new Qt;tm.set(-1,0,0,0,1,0,0,0,1);function B1(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,fu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,M,w,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(m,p):p.isMeshLambertMaterial?(s(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),d(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),x(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===xi&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===xi&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),w=M.envMap,v=M.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(O1.makeRotationFromEuler(v)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(tm),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===xi&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function z1(n,t,e,i){let r={},s={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,b){let E=b.program;i.uniformBlockBinding(v,E)}function c(v,b){let E=r[v.id];E===void 0&&(m(v),E=d(v),r[v.id]=E,v.addEventListener("dispose",M));let A=b.program;i.updateUBOMapping(v,A);let g=t.render.frame;s[v.id]!==g&&(u(v),s[v.id]=g)}function d(v){let b=h();v.__bindingPointIndex=b;let E=n.createBuffer(),A=v.__size,g=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,A,g),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,E),E}function h(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return Yt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let b=r[v.id],E=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let g=0,y=E.length;g<y;g++){let T=E[g];if(Array.isArray(T))for(let R=0,I=T.length;R<I;R++)f(T[R],g,R,A);else f(T,g,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,b,E,A){if(_(v,b,E,A)===!0){let g=v.__offset,y=v.value;if(Array.isArray(y)){let T=0;for(let R=0;R<y.length;R++){let I=y[R],L=p(I);x(I,v.__data,T),typeof I!="number"&&typeof I!="boolean"&&!I.isMatrix3&&!ArrayBuffer.isView(I)&&(T+=L.storage/Float32Array.BYTES_PER_ELEMENT)}}else x(y,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,g,v.__data)}}function x(v,b,E){typeof v=="number"||typeof v=="boolean"?b[0]=v:v.isMatrix3?(b[0]=v.elements[0],b[1]=v.elements[1],b[2]=v.elements[2],b[3]=0,b[4]=v.elements[3],b[5]=v.elements[4],b[6]=v.elements[5],b[7]=0,b[8]=v.elements[6],b[9]=v.elements[7],b[10]=v.elements[8],b[11]=0):ArrayBuffer.isView(v)?b.set(new v.constructor(v.buffer,v.byteOffset,b.length)):v.toArray(b,E)}function _(v,b,E,A){let g=v.value,y=b+"_"+E;if(A[y]===void 0)return typeof g=="number"||typeof g=="boolean"?A[y]=g:ArrayBuffer.isView(g)?A[y]=g.slice():A[y]=g.clone(),!0;{let T=A[y];if(typeof g=="number"||typeof g=="boolean"){if(T!==g)return A[y]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(T.equals(g)===!1)return T.copy(g),!0}}return!1}function m(v){let b=v.uniforms,E=0,A=16;for(let y=0,T=b.length;y<T;y++){let R=Array.isArray(b[y])?b[y]:[b[y]];for(let I=0,L=R.length;I<L;I++){let P=R[I],D=Array.isArray(P.value)?P.value:[P.value];for(let V=0,B=D.length;V<B;V++){let K=D[V],G=p(K),Z=E%A,nt=Z%G.boundary,Mt=Z+nt;E+=nt,Mt!==0&&A-Mt<G.storage&&(E+=A-Mt),P.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=E,E+=G.storage}}}let g=E%A;return g>0&&(E+=A-g),v.__size=E,v.__cache={},this}function p(v){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",v),b}function M(v){let b=v.target;b.removeEventListener("dispose",M);let E=a.indexOf(b.__bindingPointIndex);a.splice(E,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function w(){for(let v in r)n.deleteBuffer(r[v]);a=[],r={},s={}}return{bind:l,update:c,dispose:w}}var V1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pn=null;function H1(){return pn===null&&(pn=new Jo(V1,16,16,nr,an),pn.name="DFG_LUT",pn.minFilter=Ve,pn.magFilter=Ve,pn.wrapS=cn,pn.wrapT=cn,pn.generateMipmaps=!1,pn.needsUpdate=!0),pn}var fc=class{constructor(t={}){let{canvas:e=vp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Di}=t;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let _=f,m=new Set([Pl,Rl,Cl]),p=new Set([Di,rn,ms,gs,Tl,Al]),M=new Uint32Array(4),w=new Int32Array(4),v=new O,b=null,E=null,A=[],g=[],y=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,R=!1,I=null,L=null,P=null,D=null;this._outputColorSpace=pi;let V=0,B=0,K=null,G=-1,Z=null,nt=new Ie,Mt=new Ie,wt=null,lt=new le(0),gt=0,Rt=e.width,H=e.height,et=1,ft=null,qt=null,rt=new Ie(0,0,Rt,H),At=new Ie(0,0,Rt,H),te=!1,$t=new ha,zt=!1,Kt=!1,Ft=new Ue,fe=new O,Ee=new Ie,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function Se(){return K===null?et:1}let F=i;function Ce(C,U){return e.getContext(C,U)}let de,k,S,z,q,j,dt,Q,it,st,mt,Lt,yt,vt,Dt,Ot,Nt,N,ct,tt,ht,xt,ot;try{let C={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",ye,!1),e.addEventListener("webglcontextrestored",he,!1),e.addEventListener("webglcontextcreationerror",ti,!1),F===null){let U="webgl2";if(F=Ce(U,C),F===null)throw Ce(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}It()}catch(C){throw e.removeEventListener("webglcontextlost",ye,!1),e.removeEventListener("webglcontextrestored",he,!1),e.removeEventListener("webglcontextcreationerror",ti,!1),Yt("WebGLRenderer: "+C.message),C}function It(){de=new Zy(F),de.init(),ht=new U1(F,de),k=new By(F,de,t,ht),S=new L1(F,de),k.reversedDepthBuffer&&u&&S.buffers.depth.setReversed(!0),L=F.createFramebuffer(),P=F.createFramebuffer(),D=F.createFramebuffer(),z=new jy(F),q=new v1,j=new D1(F,de,S,q,k,ht,z),dt=new Yy(T),Q=new t_(F),xt=new Fy(F,Q),it=new Ky(F,Q,z,xt),st=new tb(F,it,Q,xt,z),N=new Qy(F,k,j),Dt=new zy(q),mt=new _1(T,dt,de,k,xt,Dt),Lt=new B1(T,q),yt=new b1,vt=new A1(de),Nt=new Ny(T,dt,S,st,x,l),Ot=new k1(T,st,k),ot=new z1(F,z,k,S),ct=new Oy(F,de,z),tt=new Jy(F,de,z),z.programs=mt.programs,T.capabilities=k,T.extensions=de,T.properties=q,T.renderLists=yt,T.shadowMap=Ot,T.state=S,T.info=z}_!==Di&&(y=new ib(_,e.width,e.height,o,r,s));let Pt=new Nu(T,F);this.xr=Pt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let C=de.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=de.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(C){C!==void 0&&(et=C,this.setSize(Rt,H,!1))},this.getSize=function(C){return C.set(Rt,H)},this.setSize=function(C,U,Y=!0){if(Pt.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=C,H=U,e.width=Math.floor(C*et),e.height=Math.floor(U*et),Y===!0&&(e.style.width=C+"px",e.style.height=U+"px"),y!==null&&y.setSize(e.width,e.height),this.setViewport(0,0,C,U)},this.getDrawingBufferSize=function(C){return C.set(Rt*et,H*et).floor()},this.setDrawingBufferSize=function(C,U,Y){Rt=C,H=U,et=Y,e.width=Math.floor(C*Y),e.height=Math.floor(U*Y),this.setViewport(0,0,C,U)},this.setEffects=function(C){if(_===Di){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let U=0;U<C.length;U++)if(C[U].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(nt)},this.getViewport=function(C){return C.copy(rt)},this.setViewport=function(C,U,Y,W){C.isVector4?rt.set(C.x,C.y,C.z,C.w):rt.set(C,U,Y,W),S.viewport(nt.copy(rt).multiplyScalar(et).round())},this.getScissor=function(C){return C.copy(At)},this.setScissor=function(C,U,Y,W){C.isVector4?At.set(C.x,C.y,C.z,C.w):At.set(C,U,Y,W),S.scissor(Mt.copy(At).multiplyScalar(et).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(C){S.setScissorTest(te=C)},this.setOpaqueSort=function(C){ft=C},this.setTransparentSort=function(C){qt=C},this.getClearColor=function(C){return C.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(C=!0,U=!0,Y=!0){let W=0;if(C){let X=!1;if(K!==null){let bt=K.texture.format;X=m.has(bt)}if(X){let bt=K.texture.type,Et=p.has(bt),_t=Nt.getClearColor(),Ct=Nt.getClearAlpha(),kt=_t.r,Jt=_t.g,ie=_t.b;Et?(M[0]=kt,M[1]=Jt,M[2]=ie,M[3]=Ct,F.clearBufferuiv(F.COLOR,0,M)):(w[0]=kt,w[1]=Jt,w[2]=ie,w[3]=Ct,F.clearBufferiv(F.COLOR,0,w))}else W|=F.COLOR_BUFFER_BIT}U&&(W|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),I=C},this.dispose=function(){e.removeEventListener("webglcontextlost",ye,!1),e.removeEventListener("webglcontextrestored",he,!1),e.removeEventListener("webglcontextcreationerror",ti,!1),Nt.dispose(),yt.dispose(),vt.dispose(),q.dispose(),dt.dispose(),st.dispose(),xt.dispose(),ot.dispose(),mt.dispose(),Pt.dispose(),Pt.removeEventListener("sessionstart",Ds),Pt.removeEventListener("sessionend",ja),Zi.stop()};function ye(C){C.preventDefault(),du("WebGLRenderer: Context Lost."),R=!0}function he(){du("WebGLRenderer: Context Restored."),R=!1;let C=z.autoReset,U=Ot.enabled,Y=Ot.autoUpdate,W=Ot.needsUpdate,X=Ot.type;It(),z.autoReset=C,Ot.enabled=U,Ot.autoUpdate=Y,Ot.needsUpdate=W,Ot.type=X}function ti(C){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ci(C){let U=C.target;U.removeEventListener("dispose",ci),Ci(U)}function Ci(C){Br(C),q.remove(C)}function Br(C){let U=q.get(C).programs;U!==void 0&&(U.forEach(function(Y){mt.releaseProgram(Y)}),C.isShaderMaterial&&mt.releaseShaderCache(C))}this.renderBufferDirect=function(C,U,Y,W,X,bt){U===null&&(U=be);let Et=X.isMesh&&X.matrixWorld.determinantAffine()<0,_t=Oc(C,U,Y,W,X);S.setMaterial(W,Et);let Ct=Y.index,kt=1;if(W.wireframe===!0){if(Ct=it.getWireframeAttribute(Y),Ct===void 0)return;kt=2}let Jt=Y.drawRange,ie=Y.attributes.position,Tt=Jt.start*kt,re=(Jt.start+Jt.count)*kt;bt!==null&&(Tt=Math.max(Tt,bt.start*kt),re=Math.min(re,(bt.start+bt.count)*kt)),Ct!==null?(Tt=Math.max(Tt,0),re=Math.min(re,Ct.count)):ie!=null&&(Tt=Math.max(Tt,0),re=Math.min(re,ie.count));let Pe=re-Tt;if(Pe<0||Pe===1/0)return;xt.setup(X,W,_t,Y,Ct);let xe,$=ct;if(Ct!==null&&(xe=Q.get(Ct),$=tt,$.setIndex(xe)),X.isMesh)W.wireframe===!0?(S.setLineWidth(W.wireframeLinewidth*Se()),$.setMode(F.LINES)):$.setMode(F.TRIANGLES);else if(X.isLine){let J=W.linewidth;J===void 0&&(J=1),S.setLineWidth(J*Se()),X.isLineSegments?$.setMode(F.LINES):X.isLineLoop?$.setMode(F.LINE_LOOP):$.setMode(F.LINE_STRIP)}else X.isPoints?$.setMode(F.POINTS):X.isSprite&&$.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(de.get("WEBGL_multi_draw"))$.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let J=X._multiDrawStarts,at=X._multiDrawCounts,ut=X._multiDrawCount,pt=Ct?Q.get(Ct).bytesPerElement:1,Vt=q.get(W).currentProgram.getUniforms();for(let ue=0;ue<ut;ue++)Vt.setValue(F,"_gl_DrawID",ue),$.render(J[ue]/pt,at[ue])}else if(X.isInstancedMesh)$.renderInstances(Tt,Pe,X.count);else if(Y.isInstancedBufferGeometry){let J=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,at=Math.min(Y.instanceCount,J);$.renderInstances(Tt,Pe,at)}else $.render(Tt,Pe)};function Ja(C,U,Y,W){I!==null&&C.isNodeMaterial&&I.setObject(W,C),zt===!0&&Dt.setState(C,Y,!1),C.transparent===!0&&C.side===Li&&C.forceSinglePass===!1?(C.side=xi,C.needsUpdate=!0,Un(C,U,W),C.side=Qn,C.needsUpdate=!0,Un(C,U,W),C.side=Li):Un(C,U,W)}this.compile=function(C,U,Y=null){Y===null&&(Y=C),I!==null&&I.renderStart(C,U,Y),E=vt.get(Y),E.init(U),g.push(E),Y.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),C!==Y&&C.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),E.setupLights(),I!==null&&I.updateLights(E.state.lightsArray),Kt=this.localClippingEnabled,zt=Dt.init(this.clippingPlanes,Kt),zt===!0&&Dt.setGlobalState(this.clippingPlanes,U),I!==null&&Ot.render(E.state.shadowsArray,Y,U);let W=new Set;return C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let bt=X.material;if(bt)if(Array.isArray(bt))for(let Et=0;Et<bt.length;Et++){let _t=bt[Et];Ja(_t,Y,U,X),W.add(_t)}else Ja(bt,Y,U,X),W.add(bt)}),E=g.pop(),I!==null&&I.renderEnd(),W},this.compileAsync=function(C,U,Y=null){let W=this.compile(C,U,Y);return new Promise(X=>{function bt(){if(W.forEach(function(Et){let Ct=q.get(Et).currentProgram;(Ct===void 0||Ct.isReady())&&W.delete(Et)}),W.size===0){X(C);return}setTimeout(bt,10)}de.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Ls=null;function Fc(C){Ls&&Ls(C)}function Ds(){Zi.stop()}function ja(){Zi.start()}let Zi=new Yp;Zi.setAnimationLoop(Fc),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(C){Ls=C,Pt.setAnimationLoop(C),C===null?Zi.stop():Zi.start()},Pt.addEventListener("sessionstart",Ds),Pt.addEventListener("sessionend",ja),this.render=function(C,U){if(U!==void 0&&U.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;I!==null&&I.renderStart(C,U);let Y=Pt.enabled===!0&&Pt.isPresenting===!0,W=y!==null&&(K===null||Y)&&y.begin(T,K);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Pt.enabled===!0&&Pt.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(Pt.cameraAutoUpdate===!0&&Pt.updateCamera(U),U=Pt.getCamera()),C.isScene===!0&&C.onBeforeRender(T,C,U,K),E=vt.get(C,g.length),E.init(U),E.state.textureUnits=j.getTextureUnits(),g.push(E),Ft.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),$t.setFromProjectionMatrix(Ft,tn,U.reversedDepth),Kt=this.localClippingEnabled,zt=Dt.init(this.clippingPlanes,Kt),b=yt.get(C,A.length),b.init(),A.push(b),Pt.enabled===!0&&Pt.isPresenting===!0){let Et=T.xr.getDepthSensingMesh();Et!==null&&Us(Et,U,-1/0,T.sortObjects)}Us(C,U,0,T.sortObjects),b.finish(),I!==null&&I.updateLights(E.state.lightsArray),T.sortObjects===!0&&b.sort(ft,qt),ae=Pt.enabled===!1||Pt.isPresenting===!1||Pt.hasDepthSensing()===!1,ae&&Nt.addToRenderList(b,C),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),zt===!0&&Dt.beginShadows();let X=E.state.shadowsArray;if(Ot.render(X,C,U),zt===!0&&Dt.endShadows(),(W&&y.hasRenderPass())===!1){let Et=b.opaque,_t=b.transmissive;if(E.setupLights(),U.isArrayCamera){let Ct=U.cameras;if(_t.length>0)for(let kt=0,Jt=Ct.length;kt<Jt;kt++){let ie=Ct[kt];Ns(Et,_t,C,ie)}ae&&Nt.render(C);for(let kt=0,Jt=Ct.length;kt<Jt;kt++){let ie=Ct[kt];Qa(b,C,ie,ie.viewport)}}else _t.length>0&&Ns(Et,_t,C,U),ae&&Nt.render(C),Qa(b,C,U)}K!==null&&B===0&&(j.updateMultisampleRenderTarget(K),j.updateRenderTargetMipmap(K)),W&&y.end(T),C.isScene===!0&&C.onAfterRender(T,C,U),xt.resetDefaultState(),G=-1,Z=null,g.pop(),g.length>0?(E=g[g.length-1],j.setTextureUnits(E.state.textureUnits),zt===!0&&Dt.setGlobalState(T.clippingPlanes,E.state.camera)):E=null,A.pop(),A.length>0?b=A[A.length-1]:b=null,I!==null&&I.renderEnd()};function Us(C,U,Y,W){if(C.visible===!1)return;if(C.layers.test(U.layers)){if(C.isGroup)Y=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(U);else if(C.isLightProbeGrid)E.pushLightProbeGrid(C);else if(C.isLight)E.pushLight(C),C.castShadow&&E.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||C.intersectsFrustum($t)){W&&Ee.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ft);let Et=st.update(C),_t=C.material;_t.visible&&b.push(C,Et,_t,Y,Ee.z,null,U)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||C.intersectsFrustum($t))){let Et=st.update(C),_t=C.material;if(W&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ee.copy(C.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Ee.copy(Et.boundingSphere.center)),Ee.applyMatrix4(C.matrixWorld).applyMatrix4(Ft)),Array.isArray(_t)){let Ct=Et.groups;for(let kt=0,Jt=Ct.length;kt<Jt;kt++){let ie=Ct[kt],Tt=_t[ie.materialIndex];Tt&&Tt.visible&&b.push(C,Et,Tt,Y,Ee.z,ie,U)}}else _t.visible&&b.push(C,Et,_t,Y,Ee.z,null,U)}}let bt=C.children;for(let Et=0,_t=bt.length;Et<_t;Et++)Us(bt[Et],U,Y,W)}function Qa(C,U,Y,W){let{opaque:X,transmissive:bt,transparent:Et}=C;E.setupLightsView(Y),zt===!0&&Dt.setGlobalState(T.clippingPlanes,Y),W&&S.viewport(nt.copy(W)),X.length>0&&zr(X,U,Y),bt.length>0&&zr(bt,U,Y),Et.length>0&&zr(Et,U,Y),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function Ns(C,U,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[W.id]===void 0){let Tt=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[W.id]=new Si(1,1,{generateMipmaps:!0,type:Tt?an:Di,minFilter:er,samples:Math.max(4,k.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let bt=E.state.transmissionRenderTarget[W.id],Et=W.viewport||nt;bt.setSize(Et.z*T.transmissionResolutionScale,Et.w*T.transmissionResolutionScale);let _t=T.getRenderTarget(),Ct=T.getActiveCubeFace(),kt=T.getActiveMipmapLevel();T.setRenderTarget(bt),T.getClearColor(lt),gt=T.getClearAlpha(),gt<1&&T.setClearColor(16777215,.5),T.clear(),ae&&Nt.render(Y);let Jt=T.toneMapping;T.toneMapping=nn;let ie=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),E.setupLightsView(W),zt===!0&&Dt.setGlobalState(T.clippingPlanes,W),zr(C,Y,W),j.updateMultisampleRenderTarget(bt),j.updateRenderTargetMipmap(bt),de.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let re=0,Pe=U.length;re<Pe;re++){let xe=U[re],{object:$,geometry:J,material:at,group:ut}=xe;if(at.side===Li&&$.layers.test(W.layers)){let pt=at.side;at.side=xi,at.needsUpdate=!0,to($,Y,W,J,at,ut),at.side=pt,at.needsUpdate=!0,Tt=!0}}Tt===!0&&(j.updateMultisampleRenderTarget(bt),j.updateRenderTargetMipmap(bt))}T.setRenderTarget(_t,Ct,kt),T.setClearColor(lt,gt),ie!==void 0&&(W.viewport=ie),T.toneMapping=Jt}function zr(C,U,Y){let W=U.isScene===!0?U.overrideMaterial:null;for(let X=0,bt=C.length;X<bt;X++){let Et=C[X],{object:_t,geometry:Ct,group:kt}=Et,Jt=Et.material;Jt.allowOverride===!0&&W!==null&&(Jt=W),_t.layers.test(Y.layers)&&to(_t,U,Y,Ct,Jt,kt)}}function to(C,U,Y,W,X,bt){I!==null&&X.isNodeMaterial&&I.setObject(C,X),C.onBeforeRender(T,U,Y,W,X,bt),C.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(T,U,Y,W,C,bt),X.transparent===!0&&X.side===Li&&X.forceSinglePass===!1?(X.side=xi,X.needsUpdate=!0,T.renderBufferDirect(Y,U,W,X,C,bt),X.side=Qn,X.needsUpdate=!0,T.renderBufferDirect(Y,U,W,X,C,bt),X.side=Li):T.renderBufferDirect(Y,U,W,X,C,bt),C.onAfterRender(T,U,Y,W,X,bt)}function Un(C,U,Y){U.isScene!==!0&&(U=be);let W=q.get(C),X=E.state.lights,bt=E.state.shadowsArray,Et=X.state.version,_t=mt.getParameters(C,X.state,bt,U,Y,E.state.lightProbeGridArray),Ct=mt.getProgramCacheKey(_t),kt=W.programs;W.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?U.environment:null,W.fog=U.fog;let Jt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;W.envMap=dt.get(C.envMap||W.environment,Jt),W.envMapRotation=W.environment!==null&&C.envMap===null?U.environmentRotation:C.envMapRotation,kt===void 0&&(C.addEventListener("dispose",ci),kt=new Map,W.programs=kt);let ie=kt.get(Ct);if(ie!==void 0){if(W.currentProgram===ie&&W.lightsStateVersion===Et)return io(C,_t),ie}else _t.uniforms=mt.getUniforms(C),I!==null&&C.isNodeMaterial&&I.build(C,Y,_t),C.onBeforeCompile(_t,T),ie=mt.acquireProgram(_t,Ct),kt.set(Ct,ie),W.uniforms=_t.uniforms;let Tt=W.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Tt.clippingPlanes=Dt.uniform),io(C,_t),W.needsLights=Vr(C),W.lightsStateVersion=Et,W.needsLights&&(Tt.ambientLightColor.value=X.state.ambient,Tt.lightProbe.value=X.state.probe,Tt.sunLights.value=X.state.sun,Tt.sunLightShadows.value=X.state.sunShadow,Tt.directionalLights.value=X.state.directional,Tt.directionalLightShadows.value=X.state.directionalShadow,Tt.spotLights.value=X.state.spot,Tt.spotLightShadows.value=X.state.spotShadow,Tt.rectAreaLights.value=X.state.rectArea,Tt.ltc_1.value=X.state.rectAreaLTC1,Tt.ltc_2.value=X.state.rectAreaLTC2,Tt.pointLights.value=X.state.point,Tt.pointLightShadows.value=X.state.pointShadow,Tt.hemisphereLights.value=X.state.hemi,Tt.sunShadowMatrix.value=X.state.sunShadowMatrix,Tt.sunShadowCascade.value=X.state.sunShadowCascade,Tt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Tt.spotLightMatrix.value=X.state.spotLightMatrix,Tt.spotLightMap.value=X.state.spotLightMap,Tt.pointShadowMatrix.value=X.state.pointShadowMatrix),W.lightProbeGrid=E.state.lightProbeGridArray.length>0,W.currentProgram=ie,W.uniformsList=null,ie}function eo(C){if(C.uniformsList===null){let U=C.currentProgram.getUniforms();C.uniformsList=ys.seqWithValue(U.seq,C.uniforms)}return C.uniformsList}function io(C,U){let Y=q.get(C);Y.outputColorSpace=U.outputColorSpace,Y.batching=U.batching,Y.batchingColor=U.batchingColor,Y.instancing=U.instancing,Y.instancingColor=U.instancingColor,Y.instancingMorph=U.instancingMorph,Y.skinning=U.skinning,Y.morphTargets=U.morphTargets,Y.morphNormals=U.morphNormals,Y.morphColors=U.morphColors,Y.morphTargetsCount=U.morphTargetsCount,Y.numClippingPlanes=U.numClippingPlanes,Y.numIntersection=U.numClipIntersection,Y.vertexAlphas=U.vertexAlphas,Y.vertexTangents=U.vertexTangents,Y.toneMapping=U.toneMapping}function no(C,U){if(C.length===0)return null;if(C.length===1)return C[0].texture!==null?C[0]:null;v.setFromMatrixPosition(U.matrixWorld);for(let Y=0,W=C.length;Y<W;Y++){let X=C[Y];if(X.texture!==null&&X.boundingBox.containsPoint(v))return X}return null}function Oc(C,U,Y,W,X){U.isScene!==!0&&(U=be),j.resetTextureUnits();let bt=U.fog,Et=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?U.environment:null,_t=K===null?T.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:oe.workingColorSpace,Ct=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,kt=dt.get(W.envMap||Et,Ct),Jt=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ie=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Tt=!!Y.morphAttributes.position,re=!!Y.morphAttributes.normal,Pe=!!Y.morphAttributes.color,xe=nn;W.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(xe=T.toneMapping);let $=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,J=$!==void 0?$.length:0,at=q.get(W),ut=E.state.lights;if(zt===!0&&(Kt===!0||C!==Z)){let Ut=C===Z&&W.id===G;Dt.setState(W,C,Ut)}let pt=!1;W.version===at.__version?(at.needsLights&&at.lightsStateVersion!==ut.state.version||at.outputColorSpace!==_t||X.isBatchedMesh&&at.batching===!1||!X.isBatchedMesh&&at.batching===!0||X.isBatchedMesh&&at.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&at.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&at.instancing===!1||!X.isInstancedMesh&&at.instancing===!0||X.isSkinnedMesh&&at.skinning===!1||!X.isSkinnedMesh&&at.skinning===!0||X.isInstancedMesh&&at.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&at.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&at.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&at.instancingMorph===!1&&X.morphTexture!==null||at.envMap!==kt||W.fog===!0&&at.fog!==bt||at.numClippingPlanes!==void 0&&(at.numClippingPlanes!==Dt.numPlanes||at.numIntersection!==Dt.numIntersection)||at.vertexAlphas!==Jt||at.vertexTangents!==ie||at.morphTargets!==Tt||at.morphNormals!==re||at.morphColors!==Pe||at.toneMapping!==xe||at.morphTargetsCount!==J||!!at.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(pt=!0):(pt=!0,at.__version=W.version);let Vt=at.currentProgram;pt===!0&&(Vt=Un(W,U,X),I&&W.isNodeMaterial&&I.onUpdateProgram(W,Vt,at));let ue=!1,pe=!1,me=!1,ee=Vt.getUniforms(),_e=at.uniforms;if(S.useProgram(Vt.program)&&(ue=!0,pe=!0,me=!0),W.id!==G&&(G=W.id,pe=!0),at.needsLights){let Ut=no(E.state.lightProbeGridArray,X);at.lightProbeGrid!==Ut&&(at.lightProbeGrid=Ut,pe=!0)}if(ue||Z!==C){S.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ee.setValue(F,"projectionMatrix",C.projectionMatrix),ee.setValue(F,"viewMatrix",C.matrixWorldInverse);let Ye=ee.map.cameraPosition;Ye!==void 0&&Ye.setValue(F,fe.setFromMatrixPosition(C.matrixWorld)),k.logarithmicDepthBuffer&&ee.setValue(F,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ee.setValue(F,"isOrthographic",C.isOrthographicCamera===!0),Z!==C&&(Z=C,pe=!0,me=!0)}if(at.needsLights&&(ut.state.sunShadowMap.length>0&&ee.setValue(F,"sunShadowMap",ut.state.sunShadowMap,j),ut.state.directionalShadowMap.length>0&&ee.setValue(F,"directionalShadowMap",ut.state.directionalShadowMap,j),ut.state.spotShadowMap.length>0&&ee.setValue(F,"spotShadowMap",ut.state.spotShadowMap,j),ut.state.pointShadowMap.length>0&&ee.setValue(F,"pointShadowMap",ut.state.pointShadowMap,j)),X.isSkinnedMesh){ee.setOptional(F,X,"bindMatrix"),ee.setOptional(F,X,"bindMatrixInverse");let Ut=X.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),ee.setValue(F,"boneTexture",Ut.boneTexture,j))}X.isBatchedMesh&&(ee.setOptional(F,X,"batchingTexture"),ee.setValue(F,"batchingTexture",X._matricesTexture,j),ee.setOptional(F,X,"batchingIdTexture"),ee.setValue(F,"batchingIdTexture",X._indirectTexture,j),ee.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&ee.setValue(F,"batchingColorTexture",X._colorsTexture,j));let Gt=Y.morphAttributes;if((Gt.position!==void 0||Gt.normal!==void 0||Gt.color!==void 0)&&N.update(X,Y,Vt),(pe||at.receiveShadow!==X.receiveShadow)&&(at.receiveShadow=X.receiveShadow,ee.setValue(F,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&U.environment!==null&&(_e.envMapIntensity.value=U.environmentIntensity),_e.dfgLUT!==void 0&&(_e.dfgLUT.value=H1()),pe){if(ee.setValue(F,"toneMappingExposure",T.toneMappingExposure),at.needsLights&&ro(_e,me),bt&&W.fog===!0&&Lt.refreshFogUniforms(_e,bt),Lt.refreshMaterialUniforms(_e,W,et,H,E.state.transmissionRenderTarget[C.id]),at.needsLights&&at.lightProbeGrid){let Ut=at.lightProbeGrid;_e.probesSH.value=Ut.texture,_e.probesMin.value.copy(Ut.boundingBox.min),_e.probesMax.value.copy(Ut.boundingBox.max),_e.probesResolution.value.copy(Ut.resolution)}ys.upload(F,eo(at),_e,j)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ys.upload(F,eo(at),_e,j),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ee.setValue(F,"center",X.center),ee.setValue(F,"modelViewMatrix",X.modelViewMatrix),ee.setValue(F,"normalMatrix",X.normalMatrix),ee.setValue(F,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Ut=W.uniformsGroups;for(let Ye=0,ei=Ut.length;Ye<ei;Ye++){let Nn=Ut[Ye];ot.update(Nn,Vt),ot.bind(Nn,Vt)}}return Vt}function ro(C,U){C.ambientLightColor.needsUpdate=U,C.lightProbe.needsUpdate=U,C.sunLights.needsUpdate=U,C.sunLightShadows.needsUpdate=U,C.directionalLights.needsUpdate=U,C.directionalLightShadows.needsUpdate=U,C.pointLights.needsUpdate=U,C.pointLightShadows.needsUpdate=U,C.spotLights.needsUpdate=U,C.spotLightShadows.needsUpdate=U,C.rectAreaLights.needsUpdate=U,C.hemisphereLights.needsUpdate=U}function Vr(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(C,U,Y){let W=q.get(C);W.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),q.get(C.texture).__webglTexture=U,q.get(C.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,U){let Y=q.get(C);Y.__webglFramebuffer=U,Y.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(C,U=0,Y=0){K=C,V=U,B=Y;let W=null,X=!1,bt=!1;if(C){let _t=q.get(C);if(_t.__useDefaultFramebuffer!==void 0){S.bindFramebuffer(F.FRAMEBUFFER,_t.__webglFramebuffer),nt.copy(C.viewport),Mt.copy(C.scissor),wt=C.scissorTest,S.viewport(nt),S.scissor(Mt),S.setScissorTest(wt),G=-1;return}else if(_t.__webglFramebuffer===void 0)j.setupRenderTarget(C);else if(_t.__hasExternalTextures)j.rebindTextures(C,q.get(C.texture).__webglTexture,q.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Jt=C.depthTexture;if(_t.__boundDepthTexture!==Jt){if(Jt!==null&&q.has(Jt)&&(C.width!==Jt.image.width||C.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(C)}}let Ct=C.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(bt=!0);let kt=q.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(kt[U])?W=kt[U][Y]:W=kt[U],X=!0):C.samples>0&&j.useMultisampledRTT(C)===!1?W=q.get(C).__webglMultisampledFramebuffer:Array.isArray(kt)?W=kt[Y]:W=kt,nt.copy(C.viewport),Mt.copy(C.scissor),wt=C.scissorTest}else nt.copy(rt).multiplyScalar(et).floor(),Mt.copy(At).multiplyScalar(et).floor(),wt=te;if(Y!==0&&(W=L),S.bindFramebuffer(F.FRAMEBUFFER,W)&&S.drawBuffers(C,W),S.viewport(nt),S.scissor(Mt),S.setScissorTest(wt),X){let _t=q.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,_t.__webglTexture,Y)}else if(bt){let _t=U;for(let Ct=0;Ct<C.textures.length;Ct++){let kt=q.get(C.textures[Ct]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ct,kt.__webglTexture,Y,_t)}}else if(C!==null&&Y!==0){let _t=q.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_t.__webglTexture,Y)}G=-1};function di(C){let U=q.get(C);return(U.__readFormat!==C.format||U.__readType!==C.type)&&(U.__readFormat=C.format,U.__readType=C.type,U.__formatReadable=k.textureFormatReadable(C.format),U.__typeReadable=k.textureTypeReadable(C.type)),U}this.readRenderTargetPixels=function(C,U,Y,W,X,bt,Et,_t=0){if(!(C&&C.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=q.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Et!==void 0&&(Ct=Ct[Et]),Ct){S.bindFramebuffer(F.FRAMEBUFFER,Ct);try{let kt=C.textures[_t],Jt=kt.format,ie=kt.type;C.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_t);let Tt=di(kt);if(Tt.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Tt.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=C.width-W&&Y>=0&&Y<=C.height-X&&F.readPixels(U,Y,W,X,ht.convert(Jt),ht.convert(ie),bt)}finally{let kt=K!==null?q.get(K).__webglFramebuffer:null;S.bindFramebuffer(F.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(C,U,Y,W,X,bt,Et,_t=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=q.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Et!==void 0&&(Ct=Ct[Et]),Ct)if(U>=0&&U<=C.width-W&&Y>=0&&Y<=C.height-X){S.bindFramebuffer(F.FRAMEBUFFER,Ct);let kt=C.textures[_t],Jt=kt.format,ie=kt.type;C.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_t);let Tt=di(kt);if(Tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let re=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,re),F.bufferData(F.PIXEL_PACK_BUFFER,bt.byteLength,F.STREAM_READ),F.readPixels(U,Y,W,X,ht.convert(Jt),ht.convert(ie),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Pe=K!==null?q.get(K).__webglFramebuffer:null;S.bindFramebuffer(F.FRAMEBUFFER,Pe);let xe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await bp(F,xe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,re),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,bt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(re),F.deleteSync(xe),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,U=null,Y=0){let W=Math.pow(2,-Y),X=Math.floor(C.image.width*W),bt=Math.floor(C.image.height*W),Et=U!==null?U.x:0,_t=U!==null?U.y:0;j.setTexture2D(C,0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,Et,_t,X,bt),S.unbindTexture()},this.copyTextureToTexture=function(C,U,Y=null,W=null,X=0,bt=0){let Et,_t,Ct,kt,Jt,ie,Tt,re,Pe,xe=C.isCompressedTexture?C.mipmaps[bt]:C.image;if(Y!==null)Et=Y.max.x-Y.min.x,_t=Y.max.y-Y.min.y,Ct=Y.isBox3?Y.max.z-Y.min.z:1,kt=Y.min.x,Jt=Y.min.y,ie=Y.isBox3?Y.min.z:0;else{let _e=Math.pow(2,-X);Et=Math.floor(xe.width*_e),_t=Math.floor(xe.height*_e),C.isDataArrayTexture?Ct=xe.depth:C.isData3DTexture?Ct=Math.floor(xe.depth*_e):Ct=1,kt=0,Jt=0,ie=0}W!==null?(Tt=W.x,re=W.y,Pe=W.z):(Tt=0,re=0,Pe=0);let $=ht.convert(U.format),J=ht.convert(U.type),at;U.isData3DTexture?(j.setTexture3D(U,0),at=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(j.setTexture2DArray(U,0),at=F.TEXTURE_2D_ARRAY):(j.setTexture2D(U,0),at=F.TEXTURE_2D),S.activeTexture(F.TEXTURE0),S.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),S.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),S.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let ut=S.getParameter(F.UNPACK_ROW_LENGTH),pt=S.getParameter(F.UNPACK_IMAGE_HEIGHT),Vt=S.getParameter(F.UNPACK_SKIP_PIXELS),ue=S.getParameter(F.UNPACK_SKIP_ROWS),pe=S.getParameter(F.UNPACK_SKIP_IMAGES);S.pixelStorei(F.UNPACK_ROW_LENGTH,xe.width),S.pixelStorei(F.UNPACK_IMAGE_HEIGHT,xe.height),S.pixelStorei(F.UNPACK_SKIP_PIXELS,kt),S.pixelStorei(F.UNPACK_SKIP_ROWS,Jt),S.pixelStorei(F.UNPACK_SKIP_IMAGES,ie);let me=C.isDataArrayTexture||C.isData3DTexture,ee=U.isDataArrayTexture||U.isData3DTexture;if(C.isDepthTexture){let _e=q.get(C),Gt=q.get(U),Ut=q.get(_e.__renderTarget),Ye=q.get(Gt.__renderTarget);S.bindFramebuffer(F.READ_FRAMEBUFFER,Ut.__webglFramebuffer),S.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let ei=0;ei<Ct;ei++)me&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,q.get(C).__webglTexture,X,ie+ei),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,q.get(U).__webglTexture,bt,Pe+ei)),F.blitFramebuffer(kt,Jt,Et,_t,Tt,re,Et,_t,F.DEPTH_BUFFER_BIT,F.NEAREST);S.bindFramebuffer(F.READ_FRAMEBUFFER,null),S.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||C.isRenderTargetTexture||q.has(C)){let _e=q.get(C),Gt=q.get(U);S.bindFramebuffer(F.READ_FRAMEBUFFER,P),S.bindFramebuffer(F.DRAW_FRAMEBUFFER,D);for(let Ut=0;Ut<Ct;Ut++)me?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,_e.__webglTexture,X,ie+Ut):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_e.__webglTexture,X),ee?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Gt.__webglTexture,bt,Pe+Ut):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Gt.__webglTexture,bt),X!==0?F.blitFramebuffer(kt,Jt,Et,_t,Tt,re,Et,_t,F.COLOR_BUFFER_BIT,F.NEAREST):ee?F.copyTexSubImage3D(at,bt,Tt,re,Pe+Ut,kt,Jt,Et,_t):F.copyTexSubImage2D(at,bt,Tt,re,kt,Jt,Et,_t);S.bindFramebuffer(F.READ_FRAMEBUFFER,null),S.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ee?C.isDataTexture||C.isData3DTexture?F.texSubImage3D(at,bt,Tt,re,Pe,Et,_t,Ct,$,J,xe.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(at,bt,Tt,re,Pe,Et,_t,Ct,$,xe.data):F.texSubImage3D(at,bt,Tt,re,Pe,Et,_t,Ct,$,J,xe):C.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,bt,Tt,re,Et,_t,$,J,xe.data):C.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,bt,Tt,re,xe.width,xe.height,$,xe.data):F.texSubImage2D(F.TEXTURE_2D,bt,Tt,re,Et,_t,$,J,xe);S.pixelStorei(F.UNPACK_ROW_LENGTH,ut),S.pixelStorei(F.UNPACK_IMAGE_HEIGHT,pt),S.pixelStorei(F.UNPACK_SKIP_PIXELS,Vt),S.pixelStorei(F.UNPACK_SKIP_ROWS,ue),S.pixelStorei(F.UNPACK_SKIP_IMAGES,pe),bt===0&&U.generateMipmaps&&F.generateMipmap(at),S.unbindTexture()},this.initRenderTarget=function(C){q.get(C).__webglFramebuffer===void 0&&j.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?j.setTextureCube(C,0):C.isData3DTexture?j.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?j.setTexture2DArray(C,0):j.setTexture2D(C,0),S.unbindTexture()},this.resetState=function(){V=0,B=0,K=null,S.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};function Pn(n){if(n===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return n}function cm(n,t){n.prototype=Object.create(t.prototype),n.prototype.constructor=n,n.__proto__=t}var Ti={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},za={duration:.5,overwrite:!1,delay:0},th,Je,Re,$i=1e8,we=1/$i,Wu=Math.PI*2,W1=Wu/4,X1=0,dm=Math.sqrt,q1=Math.cos,$1=Math.sin,We=function(t){return typeof t=="string"},Ne=function(t){return typeof t=="function"},kn=function(t){return typeof t=="number"},Ec=function(t){return typeof t>"u"},_n=function(t){return typeof t=="object"},Ei=function(t){return t!==!1},eh=function(){return typeof window<"u"},gc=function(t){return Ne(t)||We(t)},um=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},oi=Array.isArray,Y1=/random\([^)]+\)/g,Z1=/,\s*/g,em=/(?:-?\.?\d|\.)+/gi,ih=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,kr=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Fu=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,nh=/[+-]=-?[.\d]+/,K1=/[^,'"\[\]\s]+/gi,J1=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Le,gn,Xu,rh,Ni={},yc={},hm,fm=function(t){return(yc=Ms(t,Ni))&&li},Tc=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},Va=function(t,e){return!e&&console.warn(t)},pm=function(t,e){return t&&(Ni[t]=e)&&yc&&(yc[t]=e)||Ni},Ha=function(){return 0},j1={suppressEvents:!0,isStart:!0,kill:!1},xc={suppressEvents:!0,kill:!1},Q1={suppressEvents:!0},sh={},sr=[],qu={},mm,Mi={},Ou={},im=30,_c=[],ah="",oh=function(t){var e=t[0],i,r;if(_n(e)||Ne(e)||(t=[t]),!(i=(e._gsap||{}).harness)){for(r=_c.length;r--&&!_c[r].targetTest(e););i=_c[r]}for(r=t.length;r--;)t[r]&&(t[r]._gsap||(t[r]._gsap=new uh(t[r],i)))||t.splice(r,1);return t},ar=function(t){return t._gsap||oh(Yi(t))[0]._gsap},lh=function(t,e,i){return(i=t[e])&&Ne(i)?t[e]():Ec(i)&&t.getAttribute&&t.getAttribute(e)||i},_i=function(t,e){return(t=t.split(",")).forEach(e)||t},Fe=function(t){return Math.round(t*1e5)/1e5||0},ke=function(t){return Math.round(t*1e7)/1e7||0},Lr=function(t,e){var i=e.charAt(0),r=parseFloat(e.substr(2));return t=parseFloat(t),i==="+"?t+r:i==="-"?t-r:i==="*"?t*r:t/r},tS=function(t,e){for(var i=e.length,r=0;t.indexOf(e[r])<0&&++r<i;);return r<i},bc=function(){var t=sr.length,e=sr.slice(0),i,r;for(qu={},sr.length=0,i=0;i<t;i++)r=e[i],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},ch=function(t){return!!(t._initted||t._startAt||t.add)},gm=function(t,e,i,r){sr.length&&!Je&&bc(),t.render(e,i,r||!!(Je&&e<0&&ch(t))),sr.length&&!Je&&bc()},xm=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(K1).length<2?e:We(t)?t.trim():t},_m=function(t){return t},Fi=function(t,e){for(var i in e)i in t||(t[i]=e[i]);return t},eS=function(t){return function(e,i){for(var r in i)r in e||r==="duration"&&t||r==="ease"||(e[r]=i[r])}},Ms=function(t,e){for(var i in e)t[i]=e[i];return t},nm=function n(t,e){for(var i in e)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(t[i]=_n(e[i])?n(t[i]||(t[i]={}),e[i]):e[i]);return t},Sc=function(t,e){var i={},r;for(r in t)r in e||(i[r]=t[r]);return i},Fa=function(t){var e=t.parent||Le,i=t.keyframes?eS(oi(t.keyframes)):Fi;if(Ei(t.inherit))for(;e;)i(t,e.vars.defaults),e=e.parent||e._dp;return t},iS=function(t,e){for(var i=t.length,r=i===e.length;r&&i--&&t[i]===e[i];);return i<0},vm=function(t,e,i,r,s){i===void 0&&(i="_first"),r===void 0&&(r="_last");var a=t[r],o;if(s)for(o=e[s];a&&a[s]>o;)a=a._prev;return a?(e._next=a._next,a._next=e):(e._next=t[i],t[i]=e),e._next?e._next._prev=e:t[r]=e,e._prev=a,e.parent=e._dp=t,e},Ac=function(t,e,i,r){i===void 0&&(i="_first"),r===void 0&&(r="_last");var s=e._prev,a=e._next;s?s._next=a:t[i]===e&&(t[i]=a),a?a._prev=s:t[r]===e&&(t[r]=s),e._next=e._prev=e.parent=null},or=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Rr=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var i=t;i;)i._dirty=1,i=i.parent;return t},nS=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},$u=function(t,e,i,r){return t._startAt&&(Je?t._startAt.revert(xc):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,r))},rS=function n(t){return!t||t._ts&&n(t.parent)},rm=function(t){return t._repeat?ws(t._tTime,t=t.duration()+t._rDelay)*t:0},ws=function(t,e){var i=Math.floor(t=ke(t/e));return t&&i===t?i-1:i},Mc=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},Cc=function(t){return t._end=ke(t._start+(t._tDur/Math.abs(t._ts||t._rts||we)||0))},Rc=function(t,e){var i=t._dp;return i&&i.smoothChildTiming&&t._ts&&(t._start=ke(i._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Cc(t),i._dirty||Rr(i,t)),t},ym=function(t,e){var i;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(i=Mc(t.rawTime(),e),(!e._dur||Xa(0,e.totalDuration(),i)-e._tTime>we)&&e.render(i,!0)),Rr(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(i=t;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;t._zTime=-we}},xn=function(t,e,i,r){return e.parent&&or(e),e._start=ke((kn(i)?i:i||t!==Le?qi(t,i,e):t._time)+e._delay),e._end=ke(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),vm(t,e,"_first","_last",t._sort?"_start":0),Yu(e)||(t._recent=e),r||ym(t,e),t._ts<0&&Rc(t,t._tTime),t},bm=function(t,e){return(Ni.ScrollTrigger||Tc("scrollTrigger",e))&&Ni.ScrollTrigger.create(e,t)},Sm=function(t,e,i,r,s){if(ph(t,e,s),!t._initted)return 1;if(!i&&t._pt&&!Je&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&mm!==wi.frame)return sr.push(t),t._lazy=[s,r],1},sS=function n(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||n(e))},Yu=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},aS=function(t,e,i,r){var s=t.ratio,a=e<0||!e&&(!t._start&&sS(t)&&!(!t._initted&&Yu(t))||(t._ts<0||t._dp._ts<0)&&!Yu(t))?0:1,o=t._rDelay,l=0,c,d,h;if(o&&t._repeat&&(l=Xa(0,t._tDur,e),d=ws(l,o),t._yoyo&&d&1&&(a=1-a),d!==ws(t._tTime,o)&&(s=1-a,t.vars.repeatRefresh&&t._initted&&t.invalidate())),a!==s||Je||r||t._zTime===we||!e&&t._zTime){if(!t._initted&&Sm(t,e,r,i,l))return;for(h=t._zTime,t._zTime=e||(i?we:0),i||(i=e&&!h),t.ratio=a,t._from&&(a=1-a),t._time=0,t._tTime=l,c=t._pt;c;)c.r(a,c.d),c=c._next;e<0&&$u(t,e,i,!0),t._onUpdate&&!i&&Ui(t,"onUpdate"),l&&t._repeat&&!i&&t.parent&&Ui(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===a&&(a&&or(t,1),!i&&!Je&&(Ui(t,a?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},oS=function(t,e,i){var r;if(i>e)for(r=t._first;r&&r._start<=i;){if(r.data==="isPause"&&r._start>e)return r;r=r._next}else for(r=t._last;r&&r._start>=i;){if(r.data==="isPause"&&r._start<e)return r;r=r._prev}},Es=function(t,e,i,r){var s=t._repeat,a=ke(e)||0,o=t._tTime/t._tDur;return o&&!r&&(t._time*=a/t._dur),t._dur=a,t._tDur=s?s<0?1e10:ke(a*(s+1)+t._rDelay*s):a,o>0&&!r&&Rc(t,t._tTime=t._tDur*o),t.parent&&Cc(t),i||Rr(t.parent,t),t},sm=function(t){return t instanceof ai?Rr(t):Es(t,t._dur)},lS={_start:0,endTime:Ha,totalDuration:Ha},qi=function n(t,e,i){var r=t.labels,s=t._recent||lS,a=t.duration()>=$i?s.endTime(!1):t._dur,o,l,c;return We(e)&&(isNaN(e)||e in r)?(l=e.charAt(0),c=e.substr(-1)==="%",o=e.indexOf("="),l==="<"||l===">"?(o>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(o<0?s:i).totalDuration()/100:1)):o<0?(e in r||(r[e]=a),r[e]):(l=parseFloat(e.charAt(o-1)+e.substr(o+1)),c&&i&&(l=l/100*(oi(i)?i[0]:i).totalDuration()),o>1?n(t,e.substr(0,o-1),i)+l:a+l)):e==null?a:+e},Oa=function(t,e,i){var r=kn(e[1]),s=(r?2:1)+(t<2?0:1),a=e[s],o,l;if(r&&(a.duration=e[1]),a.parent=i,t){for(o=a,l=i;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=Ei(l.vars.inherit)&&l.parent;a.immediateRender=Ei(o.immediateRender),t<2?a.runBackwards=1:a.startAt=e[s-1]}return new Be(e[0],a,e[s+1])},lr=function(t,e){return t||t===0?e(t):e},Xa=function(t,e,i){return i<t?t:i>e?e:i},je=function(t,e){return!We(t)||!(e=J1.exec(t))?"":e[1]},cS=function(t,e,i){return lr(i,function(r){return Xa(t,e,r)})},Zu=[].slice,Mm=function(t,e){return t&&_n(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&_n(t[0]))&&!t.nodeType&&t!==gn},dS=function(t,e,i){return i===void 0&&(i=[]),t.forEach(function(r){var s;return We(r)&&!e||Mm(r,1)?(s=i).push.apply(s,Yi(r)):i.push(r)})||i},Yi=function(t,e,i){return Re&&!e&&Re.selector?Re.selector(t):We(t)&&!i&&(Xu||!Ts())?Zu.call((e||rh).querySelectorAll(t),0):oi(t)?dS(t,i):Mm(t)?Zu.call(t,0):t?[t]:[]},Ku=function(t){return t=Yi(t)[0]||Va("Invalid scope")||{},function(e){var i=t.current||t.nativeElement||t;return Yi(e,i.querySelectorAll?i:i===t?Va("Invalid scope")||rh.createElement("div"):t)}},wm=function(t){return t.sort(function(){return .5-Math.random()})},Em=function(t){if(Ne(t))return t;var e=_n(t)?t:{each:t},i=Pr(e.ease),r=e.from||0,s=parseFloat(e.base)||0,a={},o=r>0&&r<1,l=isNaN(r)||o,c=e.axis,d=r,h=r;return We(r)?d=h={center:.5,edges:.5,end:1}[r]||0:!o&&l&&(d=r[0],h=r[1]),function(u,f,x){var _=(x||e).length,m=a[_],p,M,w,v,b,E,A,g,y;if(!m){if(y=e.grid==="auto"?0:(e.grid||[1,$i])[1],!y){for(A=-$i;A<(A=x[y++].getBoundingClientRect().left)&&y<_;);y<_&&y--}for(m=a[_]=[],p=l?Math.min(y,_)*d-.5:r%y,M=y===$i?0:l?_*h/y-.5:r/y|0,A=0,g=$i,E=0;E<_;E++)w=E%y-p,v=M-(E/y|0),m[E]=b=c?Math.abs(c==="y"?v:w):dm(w*w+v*v),b>A&&(A=b),b<g&&(g=b);r==="random"&&wm(m),m.max=A-g,m.min=g,m.v=_=(parseFloat(e.amount)||parseFloat(e.each)*(y>_?_-1:c?c==="y"?_/y:y:Math.max(y,_/y))||0)*(r==="edges"?-1:1),m.b=_<0?s-_:s,m.u=je(e.amount||e.each)||0,i=i&&_<0?MS(i):i}return _=(m[u]-m.min)/m.max||0,ke(m.b+(i?i(_):_)*m.v)+m.u}},Ju=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(i){var r=ke(Math.round(parseFloat(i)/t)*t*e);return(r-r%1)/e+(kn(i)?0:je(i))}},Tm=function(t,e){var i=oi(t),r,s;return!i&&_n(t)&&(r=i=t.radius||$i,t.values?(t=Yi(t.values),(s=!kn(t[0]))&&(r*=r)):t=Ju(t.increment)),lr(e,i?Ne(t)?function(a){return s=t(a),Math.abs(s-a)<=r?s:a}:function(a){for(var o=parseFloat(s?a.x:a),l=parseFloat(s?a.y:0),c=$i,d=0,h=t.length,u,f;h--;)s?(u=t[h].x-o,f=t[h].y-l,u=u*u+f*f):u=Math.abs(t[h]-o),u<c&&(c=u,d=h);return d=!r||c<=r?t[d]:a,s||d===a||kn(a)?d:d+je(a)}:Ju(t))},Am=function(t,e,i,r){return lr(oi(t)?!e:i===!0?!!(i=0):!r,function(){return oi(t)?t[~~(Math.random()*t.length)]:(i=i||1e-5)&&(r=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((t-i/2+Math.random()*(e-t+i*.99))/i)*i*r)/r})},uS=function(){for(var t=arguments.length,e=new Array(t),i=0;i<t;i++)e[i]=arguments[i];return function(r){return e.reduce(function(s,a){return a(s)},r)}},hS=function(t,e){return function(i){return t(parseFloat(i))+(e||je(i))}},fS=function(t,e,i){return Rm(t,e,0,1,i)},Cm=function(t,e,i){return lr(i,function(r){return t[~~e(r)]})},pS=function n(t,e,i){var r=e-t;return oi(t)?Cm(t,n(0,t.length),e):lr(i,function(s){return(r+(s-t)%r)%r+t})},mS=function n(t,e,i){var r=e-t,s=r*2;return oi(t)?Cm(t,n(0,t.length-1),e):lr(i,function(a){return a=(s+(a-t)%s)%s||0,t+(a>r?s-a:a)})},As=function(t){return t.replace(Y1,function(e){var i=e.indexOf("[")+1,r=e.substring(i||7,i?e.indexOf("]"):e.length-1).split(Z1);return Am(i?r:+r[0],i?0:+r[1],+r[2]||1e-5)})},Rm=function(t,e,i,r,s){var a=e-t,o=r-i;return lr(s,function(l){return i+((l-t)/a*o||0)})},gS=function n(t,e,i,r){var s=isNaN(t+e)?0:function(f){return(1-f)*t+f*e};if(!s){var a=We(t),o={},l,c,d,h,u;if(i===!0&&(r=1)&&(i=null),a)t={p:t},e={p:e};else if(oi(t)&&!oi(e)){for(d=[],h=t.length,u=h-2,c=1;c<h;c++)d.push(n(t[c-1],t[c]));h--,s=function(x){x*=h;var _=Math.min(u,~~x);return d[_](x-_)},i=e}else r||(t=Ms(oi(t)?[]:{},t));if(!d){for(l in e)hh.call(o,t,l,"get",e[l]);s=function(x){return xh(x,o)||(a?t.p:t)}}}return lr(i,s)},am=function(t,e,i){var r=t.labels,s=$i,a,o,l;for(a in r)o=r[a]-e,o<0==!!i&&o&&s>(o=Math.abs(o))&&(l=a,s=o);return l},Ui=function(t,e,i){var r=t.vars,s=r[e],a=Re,o=t._ctx,l,c,d;if(s)return l=r[e+"Params"],c=r.callbackScope||t,i&&sr.length&&bc(),o&&(Re=o),d=l?s.apply(c,l):s.call(c),Re=a,d},Ua=function(t){return or(t),t.scrollTrigger&&t.scrollTrigger.kill(!!Je),t.progress()<1&&Ui(t,"onInterrupt"),t},Ss,Pm=[],Im=function(t){if(t)if(t=!t.name&&t.default||t,eh()||t.headless){var e=t.name,i=Ne(t),r=e&&!i&&t.init?function(){this._props=[]}:t,s={init:Ha,render:xh,add:hh,kill:LS,modifier:kS,rawVars:0},a={targetTest:0,get:0,getSetter:Pc,aliases:{},register:0};if(Ts(),t!==r){if(Mi[e])return;Fi(r,Fi(Sc(t,s),a)),Ms(r.prototype,Ms(s,Sc(t,a))),Mi[r.prop=e]=r,t.targetTest&&(_c.push(r),sh[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}pm(e,r),t.register&&t.register(li,r,vi)}else Pm.push(t)},Me=255,Na={aqua:[0,Me,Me],lime:[0,Me,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Me],navy:[0,0,128],white:[Me,Me,Me],olive:[128,128,0],yellow:[Me,Me,0],orange:[Me,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Me,0,0],pink:[Me,192,203],cyan:[0,Me,Me],transparent:[Me,Me,Me,0]},Bu=function(t,e,i){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(i-e)*t*6:t<.5?i:t*3<2?e+(i-e)*(2/3-t)*6:e)*Me+.5|0},km=function(t,e,i){var r=t?kn(t)?[t>>16,t>>8&Me,t&Me]:0:Na.black,s,a,o,l,c,d,h,u,f,x;if(!r){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Na[t])r=Na[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),a=t.charAt(2),o=t.charAt(3),t="#"+s+s+a+a+o+o+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return r=parseInt(t.substr(1,6),16),[r>>16,r>>8&Me,r&Me,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),r=[t>>16,t>>8&Me,t&Me]}else if(t.substr(0,3)==="hsl"){if(r=x=t.match(em),!e)l=+r[0]%360/360,c=+r[1]/100,d=+r[2]/100,a=d<=.5?d*(c+1):d+c-d*c,s=d*2-a,r.length>3&&(r[3]*=1),r[0]=Bu(l+1/3,s,a),r[1]=Bu(l,s,a),r[2]=Bu(l-1/3,s,a);else if(~t.indexOf("="))return r=t.match(ih),i&&r.length<4&&(r[3]=1),r}else r=t.match(em)||Na.transparent;r=r.map(Number)}return e&&!x&&(s=r[0]/Me,a=r[1]/Me,o=r[2]/Me,h=Math.max(s,a,o),u=Math.min(s,a,o),d=(h+u)/2,h===u?l=c=0:(f=h-u,c=d>.5?f/(2-h-u):f/(h+u),l=h===s?(a-o)/f+(a<o?6:0):h===a?(o-s)/f+2:(s-a)/f+4,l*=60),r[0]=~~(l+.5),r[1]=~~(c*100+.5),r[2]=~~(d*100+.5)),i&&r.length<4&&(r[3]=1),r},Lm=function(t){var e=[],i=[],r=-1;return t.split(In).forEach(function(s){var a=s.match(kr)||[];e.push.apply(e,a),i.push(r+=a.length+1)}),e.c=i,e},om=function(t,e,i){var r="",s=(t+r).match(In),a=e?"hsla(":"rgba(",o=0,l,c,d,h;if(!s)return t;if(s=s.map(function(u){return(u=km(u,e,1))&&a+(e?u[0]+","+u[1]+"%,"+u[2]+"%,"+u[3]:u.join(","))+")"}),i&&(d=Lm(t),l=i.c,l.join(r)!==d.c.join(r)))for(c=t.replace(In,"1").split(kr),h=c.length-1;o<h;o++)r+=c[o]+(~l.indexOf(o)?s.shift()||a+"0,0,0,0)":(d.length?d:s.length?s:i).shift());if(!c)for(c=t.split(In),h=c.length-1;o<h;o++)r+=c[o]+s[o];return r+c[h]},In=(function(){var n="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Na)n+="|"+t+"\\b";return new RegExp(n+")","gi")})(),xS=/hsl[a]?\(/,dh=function(t){var e=t.join(" "),i;if(In.lastIndex=0,In.test(e))return i=xS.test(e),t[1]=om(t[1],i),t[0]=om(t[0],i,Lm(t[1])),!0},Ga,wi=(function(){var n=Date.now,t=500,e=33,i=n(),r=i,s=1e3/240,a=s,o=[],l,c,d,h,u,f,x=function _(m){var p=n()-r,M=m===!0,w,v,b,E;if((p>t||p<0)&&(i+=p-e),r+=p,b=r-i,w=b-a,(w>0||M)&&(E=++h.frame,u=b-h.time*1e3,h.time=b=b/1e3,a+=w+(w>=s?4:s-w),v=1),M||(l=c(_)),v)for(f=0;f<o.length;f++)o[f](b,u,E,m)};return h={time:0,frame:0,tick:function(){x(!0)},deltaRatio:function(m){return u/(1e3/(m||60))},wake:function(){hm&&(!Xu&&eh()&&(gn=Xu=window,rh=gn.document||{},Ni.gsap=li,(gn.gsapVersions||(gn.gsapVersions=[])).push(li.version),fm(yc||gn.GreenSockGlobals||!gn.gsap&&gn||{}),Pm.forEach(Im)),d=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),c=d||function(m){return setTimeout(m,a-h.time*1e3+1|0)},Ga=1,x(2))},sleep:function(){(d?cancelAnimationFrame:clearTimeout)(l),Ga=0,c=Ha},lagSmoothing:function(m,p){t=m||1/0,e=Math.min(p||33,t)},fps:function(m){s=1e3/(m||240),a=h.time*1e3+s},add:function(m,p,M){var w=p?function(v,b,E,A){m(v,b,E,A),h.remove(w)}:m;return h.remove(m),o[M?"unshift":"push"](w),Ts(),w},remove:function(m,p){~(p=o.indexOf(m))&&o.splice(p,1)&&f>=p&&f--},_listeners:o},h})(),Ts=function(){return!Ga&&wi.wake()},ce={},_S=/^[\d.\-M][\d.\-,\s]/,vS=/["']/g,yS=function(t){for(var e={},i=t.substr(1,t.length-3).split(":"),r=i[0],s=1,a=i.length,o,l,c;s<a;s++)l=i[s],o=s!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),e[r]=isNaN(c)?c.replace(vS,"").trim():+c,r=l.substr(o+1).trim();return e},bS=function(t){var e=t.indexOf("(")+1,i=t.indexOf(")"),r=t.indexOf("(",e);return t.substring(e,~r&&r<i?t.indexOf(")",i+1):i)},SS=function(t){var e=(t+"").split("("),i=ce[e[0]];return i&&e.length>1&&i.config?i.config.apply(null,~t.indexOf("{")?[yS(e[1])]:bS(t).split(",").map(xm)):ce._CE&&_S.test(t)?ce._CE("",t):i},MS=function(t){return function(e){return 1-t(1-e)}},Pr=function(t,e){return t&&(Ne(t)?t:ce[t]||SS(t))||e},Dr=function(t,e,i,r){i===void 0&&(i=function(l){return 1-e(1-l)}),r===void 0&&(r=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:i,easeInOut:r},a;return _i(t,function(o){ce[o]=Ni[o]=s,ce[a=o.toLowerCase()]=i;for(var l in s)ce[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=ce[o+"."+l]=s[l]}),s},Dm=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},zu=function n(t,e,i){var r=e>=1?e:1,s=(i||(t?.3:.45))/(e<1?e:1),a=s/Wu*(Math.asin(1/r)||0),o=function(d){return d===1?1:r*Math.pow(2,-10*d)*$1((d-a)*s)+1},l=t==="out"?o:t==="in"?function(c){return 1-o(1-c)}:Dm(o);return s=Wu/s,l.config=function(c,d){return n(t,c,d)},l},Vu=function n(t,e){e===void 0&&(e=1.70158);var i=function(a){return a?--a*a*((e+1)*a+e)+1:0},r=t==="out"?i:t==="in"?function(s){return 1-i(1-s)}:Dm(i);return r.config=function(s){return n(t,s)},r};_i("Linear,Quad,Cubic,Quart,Quint,Strong",function(n,t){var e=t<5?t+1:t;Dr(n+",Power"+(e-1),t?function(i){return Math.pow(i,e)}:function(i){return i},function(i){return 1-Math.pow(1-i,e)},function(i){return i<.5?Math.pow(i*2,e)/2:1-Math.pow((1-i)*2,e)/2})});ce.Linear.easeNone=ce.none=ce.Linear.easeIn;Dr("Elastic",zu("in"),zu("out"),zu());(function(n,t){var e=1/t,i=2*e,r=2.5*e,s=function(o){return o<e?n*o*o:o<i?n*Math.pow(o-1.5/t,2)+.75:o<r?n*(o-=2.25/t)*o+.9375:n*Math.pow(o-2.625/t,2)+.984375};Dr("Bounce",function(a){return 1-s(1-a)},s)})(7.5625,2.75);Dr("Expo",function(n){return Math.pow(2,10*(n-1))*n+n*n*n*n*n*n*(1-n)});Dr("Circ",function(n){return-(dm(1-n*n)-1)});Dr("Sine",function(n){return n===1?1:-q1(n*W1)+1});Dr("Back",Vu("in"),Vu("out"),Vu());ce.SteppedEase=ce.steps=Ni.SteppedEase={config:function(t,e){t===void 0&&(t=1);var i=1/t,r=t+(e?0:1),s=e?1:0,a=1-we;return function(o){return((r*Xa(0,a,o)|0)+s)*i}}};za.ease=ce["quad.out"];_i("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(n){return ah+=n+","+n+"Params,"});var uh=function(t,e){this.id=X1++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:lh,this.set=e?e.getSetter:Pc},Wa=(function(){function n(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Es(this,+e.duration,1,1),this.data=e.data,Re&&(this._ctx=Re,Re.data.push(this)),Ga||wi.wake()}var t=n.prototype;return t.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},t.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},t.totalDuration=function(i){return arguments.length?(this._dirty=0,Es(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(i,r){if(Ts(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Rc(this,i),!s._dp||s.parent||ym(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&xn(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===we||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),gm(this,i,r)),this},t.time=function(i,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+rm(this))%(this._dur+this._rDelay)||(i?this._dur:0),r):this._time},t.totalProgress=function(i,r){return arguments.length?this.totalTime(this.totalDuration()*i,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(i,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+rm(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(i,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*s,r):this._repeat?ws(this._tTime,s)+1:1},t.timeScale=function(i,r){if(!arguments.length)return this._rts===-we?0:this._rts;if(this._rts===i)return this;var s=this.parent&&this._ts?Mc(this.parent._time,this):this._tTime;return this._rts=+i||0,this._ts=this._ps||i===-we?0:this._rts,this.totalTime(Xa(-Math.abs(this._delay),this.totalDuration(),s),r!==!1),Cc(this),nS(this)},t.paused=function(i){return arguments.length?(this._ps!==i&&(this._ps=i,i?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Ts(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==we&&(this._tTime-=we)))),this):this._ps},t.startTime=function(i){if(arguments.length){this._start=ke(i);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&xn(r,this,this._start-this._delay),this}return this._start},t.endTime=function(i){return this._start+(Ei(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(i){var r=this.parent||this._dp;return r?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Mc(r.rawTime(i),this):this._tTime:this._tTime},t.revert=function(i){i===void 0&&(i=Q1);var r=Je;return Je=i,ch(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),Je=r,this},t.globalTime=function(i){for(var r=this,s=arguments.length?i:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(i):s},t.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,sm(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(i){if(arguments.length){var r=this._time;return this._rDelay=i,sm(this),r?this.time(r):this}return this._rDelay},t.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},t.seek=function(i,r){return this.totalTime(qi(this,i),Ei(r))},t.restart=function(i,r){return this.play().totalTime(i?-this._delay:0,Ei(r)),this._dur||(this._zTime=-we),this},t.play=function(i,r){return i!=null&&this.seek(i,r),this.reversed(!1).paused(!1)},t.reverse=function(i,r){return i!=null&&this.seek(i||this.totalDuration(),r),this.reversed(!0).paused(!1)},t.pause=function(i,r){return i!=null&&this.seek(i,r),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-we:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-we,this},t.isActive=function(){var i=this.parent||this._dp,r=this._start,s;return!!(!i||this._ts&&this._initted&&i.isActive()&&(s=i.rawTime(!0))>=r&&s<this.endTime(!0)-we)},t.eventCallback=function(i,r,s){var a=this.vars;return arguments.length>1?(r?(a[i]=r,s&&(a[i+"Params"]=s),i==="onUpdate"&&(this._onUpdate=r)):delete a[i],this):a[i]},t.then=function(i){var r=this,s=r._prom;return new Promise(function(a){var o=Ne(i)?i:_m,l=function(){var d=r.then;r.then=null,s&&s(),Ne(o)&&(o=o(r))&&(o.then||o===r)&&(r.then=d),a(o),r.then=d};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?l():r._prom=l})},t.kill=function(){Ua(this)},n})();Fi(Wa.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-we,_prom:0,_ps:!1,_rts:1});var ai=(function(n){cm(t,n);function t(i,r){var s;return i===void 0&&(i={}),s=n.call(this,i)||this,s.labels={},s.smoothChildTiming=!!i.smoothChildTiming,s.autoRemoveChildren=!!i.autoRemoveChildren,s._sort=Ei(i.sortChildren),Le&&xn(i.parent||Le,Pn(s),r),i.reversed&&s.reverse(),i.paused&&s.paused(!0),i.scrollTrigger&&bm(Pn(s),i.scrollTrigger),s}var e=t.prototype;return e.to=function(r,s,a){return Oa(0,arguments,this),this},e.from=function(r,s,a){return Oa(1,arguments,this),this},e.fromTo=function(r,s,a,o){return Oa(2,arguments,this),this},e.set=function(r,s,a){return s.duration=0,s.parent=this,Fa(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Be(r,s,qi(this,a),1),this},e.call=function(r,s,a){return xn(this,Be.delayedCall(0,r,s),a)},e.staggerTo=function(r,s,a,o,l,c,d){return a.duration=s,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=d,a.parent=this,new Be(r,a,qi(this,l)),this},e.staggerFrom=function(r,s,a,o,l,c,d){return a.runBackwards=1,Fa(a).immediateRender=Ei(a.immediateRender),this.staggerTo(r,s,a,o,l,c,d)},e.staggerFromTo=function(r,s,a,o,l,c,d,h){return o.startAt=a,Fa(o).immediateRender=Ei(o.immediateRender),this.staggerTo(r,s,o,l,c,d,h)},e.render=function(r,s,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,d=r<=0?0:ke(r),h=this._zTime<0!=r<0&&(this._initted||!c),u,f,x,_,m,p,M,w,v,b,E,A;if(this!==Le&&d>l&&r>=0&&(d=l),d!==this._tTime||a||h){if(o!==this._time&&c&&(d+=this._time-o,r+=this._time-o),u=d,v=this._start,w=this._ts,p=!w,h&&(c||(o=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(E=this._yoyo,m=c+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(m*100+r,s,a);if(u=ke(d%m),d===l?(_=this._repeat,u=c):(b=ke(d/m),_=~~b,_&&_===b&&(u=c,_--),u>c&&(u=c)),b=ws(this._tTime,m),!o&&this._tTime&&b!==_&&this._tTime-b*m-this._dur<=0&&(b=_),E&&_&1&&(u=c-u,A=1),_!==b&&!this._lock){var g=E&&b&1,y=g===(E&&_&1);if(_<b&&(g=!g),o=g?0:d%c?c:d,this._lock=1,this.render(o||(A?0:ke(_*m)),s,!c)._lock=0,this._tTime=d,!s&&this.parent&&Ui(this,"onRepeat"),this.vars.repeatRefresh&&!A&&(this.invalidate()._lock=1,b=_),o&&o!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,y&&(this._lock=2,o=g?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!A&&this.invalidate()),this._lock=0,!this._ts&&!p)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(M=oS(this,ke(o),ke(u)),M&&(d-=u-(u=M._start))),this._tTime=d,this._time=u,this._act=!!w,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,o=0),!o&&d&&c&&!s&&!b&&(Ui(this,"onStart"),this._tTime!==d))return this;if(u>=o&&r>=0)for(f=this._first;f;){if(x=f._next,(f._act||u>=f._start)&&f._ts&&M!==f){if(f.parent!==this)return this.render(r,s,a);if(f.render(f._ts>0?(u-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(u-f._start)*f._ts,s,a),u!==this._time||!this._ts&&!p){M=0,x&&(d+=this._zTime=-we);break}}f=x}else{f=this._last;for(var T=r<0?r:u;f;){if(x=f._prev,(f._act||T<=f._end)&&f._ts&&M!==f){if(f.parent!==this)return this.render(r,s,a);if(f.render(f._ts>0?(T-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(T-f._start)*f._ts,s,a||Je&&ch(f)),u!==this._time||!this._ts&&!p){M=0,x&&(d+=this._zTime=T?-we:we);break}}f=x}}if(M&&!s&&(this.pause(),M.render(u>=o?0:-we)._zTime=u>=o?1:-1,this._ts))return this._start=v,Cc(this),this.render(r,s,a);this._onUpdate&&!s&&Ui(this,"onUpdate",!0),(d===l&&this._tTime>=this.totalDuration()||!d&&o)&&(v===this._start||Math.abs(w)!==Math.abs(this._ts))&&(this._lock||((r||!c)&&(d===l&&this._ts>0||!d&&this._ts<0)&&or(this,1),!s&&!(r<0&&!o)&&(d||o||!l)&&(Ui(this,d===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(r,s){var a=this;if(kn(s)||(s=qi(this,s,r)),!(r instanceof Wa)){if(oi(r))return r.forEach(function(o){return a.add(o,s)}),this;if(We(r))return this.addLabel(r,s);if(Ne(r))r=Be.delayedCall(0,r);else return this}return this!==r?xn(this,r,s):this},e.getChildren=function(r,s,a,o){r===void 0&&(r=!0),s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=-$i);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof Be?s&&l.push(c):(a&&l.push(c),r&&l.push.apply(l,c.getChildren(!0,s,a)))),c=c._next;return l},e.getById=function(r){for(var s=this.getChildren(1,1,1),a=s.length;a--;)if(s[a].vars.id===r)return s[a]},e.remove=function(r){return We(r)?this.removeLabel(r):Ne(r)?this.killTweensOf(r):(r.parent===this&&Ac(this,r),r===this._recent&&(this._recent=this._last),Rr(this))},e.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=ke(wi.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),n.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},e.addLabel=function(r,s){return this.labels[r]=qi(this,s),this},e.removeLabel=function(r){return delete this.labels[r],this},e.addPause=function(r,s,a){var o=Be.delayedCall(0,s||Ha,a);return o.data="isPause",this._hasPause=1,xn(this,o,qi(this,r))},e.removePause=function(r){var s=this._first;for(r=qi(this,r);s;)s._start===r&&s.data==="isPause"&&or(s),s=s._next},e.killTweensOf=function(r,s,a){for(var o=this.getTweensOf(r,a),l=o.length;l--;)rr!==o[l]&&o[l].kill(r,s);return this},e.getTweensOf=function(r,s){for(var a=[],o=Yi(r),l=this._first,c=kn(s),d;l;)l instanceof Be?tS(l._targets,o)&&(c?(!rr||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&a.push(l):(d=l.getTweensOf(o,s)).length&&a.push.apply(a,d),l=l._next;return a},e.tweenTo=function(r,s){s=s||{};var a=this,o=qi(a,r),l=s,c=l.startAt,d=l.onStart,h=l.onStartParams,u=l.immediateRender,f,x=Be.to(a,Fi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||we,onStart:function(){if(a.pause(),!f){var m=s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());x._dur!==m&&Es(x,m,0,1).render(x._time,!0,!0),f=1}d&&d.apply(x,h||[])}},s));return u?x.render(0):x},e.tweenFromTo=function(r,s,a){return this.tweenTo(s,Fi({startAt:{time:qi(this,r)}},a))},e.recent=function(){return this._recent},e.nextLabel=function(r){return r===void 0&&(r=this._time),am(this,qi(this,r))},e.previousLabel=function(r){return r===void 0&&(r=this._time),am(this,qi(this,r),1)},e.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+we)},e.shiftChildren=function(r,s,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(r=ke(r);o;)o._start>=a&&(o._start+=r,o._end+=r),o=o._next;if(s)for(c in l)l[c]>=a&&(l[c]+=r);return Rr(this)},e.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return n.prototype.invalidate.call(this,r)},e.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,a;s;)a=s._next,this.remove(s),s=a;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),Rr(this)},e.totalDuration=function(r){var s=0,a=this,o=a._last,l=$i,c,d,h;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-r:r));if(a._dirty){for(h=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),d=o._start,d>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,xn(a,o,d-o._delay,1)._lock=0):l=d,d<0&&o._ts&&(s-=d,(!h&&!a._dp||h&&h.smoothChildTiming)&&(a._start+=ke(d/a._ts),a._time-=d,a._tTime-=d),a.shiftChildren(-d,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=c;Es(a,a===Le&&a._time>s?a._time:s,1,1),a._dirty=0}return a._tDur},t.updateRoot=function(r){if(Le._ts&&(gm(Le,Mc(r,Le)),mm=wi.frame),wi.frame>=im){im+=Ti.autoSleep||120;var s=Le._first;if((!s||!s._ts)&&Ti.autoSleep&&wi._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||wi.sleep()}}},t})(Wa);Fi(ai.prototype,{_lock:0,_hasPause:0,_forcing:0});var wS=function(t,e,i,r,s,a,o){var l=new vi(this._pt,t,e,0,1,gh,null,s),c=0,d=0,h,u,f,x,_,m,p,M;for(l.b=i,l.e=r,i+="",r+="",(p=~r.indexOf("random("))&&(r=As(r)),a&&(M=[i,r],a(M,t,e),i=M[0],r=M[1]),u=i.match(Fu)||[];h=Fu.exec(r);)x=h[0],_=r.substring(c,h.index),f?f=(f+1)%5:_.substr(-5)==="rgba("&&(f=1),x!==u[d++]&&(m=parseFloat(u[d-1])||0,l._pt={_next:l._pt,p:_||d===1?_:",",s:m,c:x.charAt(1)==="="?Lr(m,x)-m:parseFloat(x)-m,m:f&&f<4?Math.round:0},c=Fu.lastIndex);return l.c=c<r.length?r.substring(c,r.length):"",l.fp=o,(nh.test(r)||p)&&(l.e=0),this._pt=l,l},hh=function(t,e,i,r,s,a,o,l,c,d){Ne(r)&&(r=r(s||0,t,a));var h=t[e],u=i!=="get"?i:Ne(h)?c?t[e.indexOf("set")||!Ne(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():h,f=Ne(h)?c?RS:Fm:mh,x;if(We(r)&&(~r.indexOf("random(")&&(r=As(r)),r.charAt(1)==="="&&(x=Lr(u,r)+(je(u)||0),(x||x===0)&&(r=x))),!d||u!==r||ju)return!isNaN(u*r)&&r!==""?(x=new vi(this._pt,t,e,+u||0,r-(u||0),typeof h=="boolean"?IS:Om,0,f),c&&(x.fp=c),o&&x.modifier(o,this,t),this._pt=x):(!h&&!(e in t)&&Tc(e,r),wS.call(this,t,e,u,r,f,l||Ti.stringFilter,c))},ES=function(t,e,i,r,s){if(Ne(t)&&(t=Ba(t,s,e,i,r)),!_n(t)||t.style&&t.nodeType||oi(t)||um(t))return We(t)?Ba(t,s,e,i,r):t;var a={},o;for(o in t)a[o]=Ba(t[o],s,e,i,r);return a},fh=function(t,e,i,r,s,a){var o,l,c,d;if(Mi[t]&&(o=new Mi[t]).init(s,o.rawVars?e[t]:ES(e[t],r,s,a,i),i,r,a)!==!1&&(i._pt=l=new vi(i._pt,s,t,0,1,o.render,o,0,o.priority),i!==Ss))for(c=i._ptLookup[i._targets.indexOf(s)],d=o._props.length;d--;)c[o._props[d]]=l;return o},rr,ju,ph=function n(t,e,i){var r=t.vars,s=r.ease,a=r.startAt,o=r.immediateRender,l=r.lazy,c=r.onUpdate,d=r.runBackwards,h=r.yoyoEase,u=r.keyframes,f=r.autoRevert,x=t._dur,_=t._startAt,m=t._targets,p=t.parent,M=p&&p.data==="nested"?p.vars.targets:m,w=t._overwrite==="auto"&&!th,v=t.timeline,b=r.easeReverse||h,E,A,g,y,T,R,I,L,P,D,V,B,K;if(v&&(!u||!s)&&(s="none"),t._ease=Pr(s,za.ease),t._rEase=b&&(Pr(b)||t._ease),t._from=!v&&!!r.runBackwards,t._from&&(t.ratio=1),!v||u&&!r.stagger){if(L=m[0]?ar(m[0]).harness:0,B=L&&r[L.prop],E=Sc(r,sh),_&&(_._zTime<0&&_.progress(1),e<0&&d&&o&&!f?_.render(-1,!0):_.revert(d&&x?xc:j1),_._lazy=0),a){if(or(t._startAt=Be.set(m,Fi({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!_&&Ei(l),startAt:null,delay:0,onUpdate:c&&function(){return Ui(t,"onUpdate")},stagger:0},a))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Je||!o&&!f)&&t._startAt.revert(xc),o&&x&&e<=0&&i<=0){e&&(t._zTime=e);return}}else if(d&&x&&!_){if(e&&(o=!1),g=Fi({overwrite:!1,data:"isFromStart",lazy:o&&!_&&Ei(l),immediateRender:o,stagger:0,parent:p},E),B&&(g[L.prop]=B),or(t._startAt=Be.set(m,g)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Je?t._startAt.revert(xc):t._startAt.render(-1,!0)),t._zTime=e,!o)n(t._startAt,we,we);else if(!e)return}for(t._pt=t._ptCache=0,l=x&&Ei(l)||l&&!x,A=0;A<m.length;A++){if(T=m[A],I=T._gsap||oh(m)[A]._gsap,t._ptLookup[A]=D={},qu[I.id]&&sr.length&&bc(),V=M===m?A:M.indexOf(T),L&&(P=new L).init(T,B||E,t,V,M)!==!1&&(t._pt=y=new vi(t._pt,T,P.name,0,1,P.render,P,0,P.priority),P._props.forEach(function(G){D[G]=y}),P.priority&&(R=1)),!L||B)for(g in E)Mi[g]&&(P=fh(g,E,t,V,T,M))?P.priority&&(R=1):D[g]=y=hh.call(t,T,g,"get",E[g],V,M,0,r.stringFilter);t._op&&t._op[A]&&t.kill(T,t._op[A]),w&&t._pt&&(rr=t,Le.killTweensOf(T,D,t.globalTime(e)),K=!t.parent,rr=0),t._pt&&l&&(qu[I.id]=1)}R&&_h(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!K,u&&e<=0&&v.render($i,!0,!0)},TS=function(t,e,i,r,s,a,o,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],d,h,u,f;if(!c)for(c=t._ptCache[e]=[],u=t._ptLookup,f=t._targets.length;f--;){if(d=u[f][e],d&&d.d&&d.d._pt)for(d=d.d._pt;d&&d.p!==e&&d.fp!==e;)d=d._next;if(!d)return ju=1,t.vars[e]="+=0",ph(t,o),ju=0,l?Va(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(d)}for(f=c.length;f--;)h=c[f],d=h._pt||h,d.s=(r||r===0)&&!s?r:d.s+(r||0)+a*d.c,d.c=i-d.s,h.e&&(h.e=Fe(i)+je(h.e)),h.b&&(h.b=d.s+je(h.b))},AS=function(t,e){var i=t[0]?ar(t[0]).harness:0,r=i&&i.aliases,s,a,o,l;if(!r)return e;s=Ms({},e);for(a in r)if(a in s)for(l=r[a].split(","),o=l.length;o--;)s[l[o]]=s[a];return s},CS=function(t,e,i,r){var s=e.ease||r||"power1.inOut",a,o;if(oi(e))o=i[t]||(i[t]=[]),e.forEach(function(l,c){return o.push({t:c/(e.length-1)*100,v:l,e:s})});else for(a in e)o=i[a]||(i[a]=[]),a==="ease"||o.push({t:parseFloat(t),v:e[a],e:s})},Ba=function(t,e,i,r,s){return Ne(t)?t.call(e,i,r,s):We(t)&&~t.indexOf("random(")?As(t):t},Um=ah+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Nm={};_i(Um+",id,stagger,delay,duration,paused,scrollTrigger",function(n){return Nm[n]=1});var Be=(function(n){cm(t,n);function t(i,r,s,a){var o;typeof r=="number"&&(s.duration=r,r=s,s=null),o=n.call(this,a?r:Fa(r))||this;var l=o.vars,c=l.duration,d=l.delay,h=l.immediateRender,u=l.stagger,f=l.overwrite,x=l.keyframes,_=l.defaults,m=l.scrollTrigger,p=r.parent||Le,M=(oi(i)||um(i)?kn(i[0]):"length"in r)?[i]:Yi(i),w,v,b,E,A,g,y,T;if(o._targets=M.length?oh(M):Va("GSAP target "+i+" not found. https://gsap.com",!Ti.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=f,x||u||gc(c)||gc(d)){r=o.vars;var R=r.easeReverse||r.yoyoEase;if(w=o.timeline=new ai({data:"nested",defaults:_||{},targets:p&&p.data==="nested"?p.vars.targets:M}),w.kill(),w.parent=w._dp=Pn(o),w._start=0,u||gc(c)||gc(d)){if(E=M.length,y=u&&Em(u),_n(u))for(A in u)~Um.indexOf(A)&&(T||(T={}),T[A]=u[A]);for(v=0;v<E;v++)b=Sc(r,Nm),b.stagger=0,R&&(b.easeReverse=R),T&&Ms(b,T),g=M[v],b.duration=+Ba(c,Pn(o),v,g,M),b.delay=(+Ba(d,Pn(o),v,g,M)||0)-o._delay,!u&&E===1&&b.delay&&(o._delay=d=b.delay,o._start+=d,b.delay=0),w.to(g,b,y?y(v,g,M):0),w._ease=ce.none;w.duration()?c=d=0:o.timeline=0}else if(x){Fa(Fi(w.vars.defaults,{ease:"none"})),w._ease=Pr(x.ease||r.ease||"none");var I=0,L,P,D;if(oi(x))x.forEach(function(V){return w.to(M,V,">")}),w.duration();else{b={};for(A in x)A==="ease"||A==="easeEach"||CS(A,x[A],b,x.easeEach);for(A in b)for(L=b[A].sort(function(V,B){return V.t-B.t}),I=0,v=0;v<L.length;v++)P=L[v],D={ease:P.e,duration:(P.t-(v?L[v-1].t:0))/100*c},D[A]=P.v,w.to(M,D,I),I+=D.duration;w.duration()<c&&w.to({},{duration:c-w.duration()})}}c||o.duration(c=w.duration())}else o.timeline=0;return f===!0&&!th&&(rr=Pn(o),Le.killTweensOf(M),rr=0),xn(p,Pn(o),s),r.reversed&&o.reverse(),r.paused&&o.paused(!0),(h||!c&&!x&&o._start===ke(p._time)&&Ei(h)&&rS(Pn(o))&&p.data!=="nested")&&(o._tTime=-we,o.render(Math.max(0,-d)||0)),m&&bm(Pn(o),m),o}var e=t.prototype;return e.render=function(r,s,a){var o=this._time,l=this._tDur,c=this._dur,d=r<0,h=r>l-we&&!d?l:r<we?0:r,u,f,x,_,m,p,M,w;if(!c)aS(this,r,s,a);else if(h!==this._tTime||!r||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==d||this._lazy){if(u=h,w=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&d)return this.totalTime(_*100+r,s,a);if(u=ke(h%_),h===l?(x=this._repeat,u=c):(m=ke(h/_),x=~~m,x&&x===m?(u=c,x--):u>c&&(u=c)),p=this._yoyo&&x&1,p&&(u=c-u),m=ws(this._tTime,_),u===o&&!a&&this._initted&&x===m)return this._tTime=h,this;x!==m&&this.vars.repeatRefresh&&!p&&!this._lock&&u!==_&&this._initted&&(this._lock=a=1,this.render(ke(_*x),!0).invalidate()._lock=0)}if(!this._initted){if(Sm(this,d?r:u,a,s,h))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&x!==m))return this;if(c!==this._dur)return this.render(r,s,a)}if(this._rEase){var v=u<o;if(v!==this._inv){var b=v?o:c-o;this._inv=v,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=b?(v?-1:1)/b:0,this._invScale=v?-this.ratio:1-this.ratio,this._invEase=v?this._rEase:this._ease}this.ratio=M=this._invRatio+this._invScale*this._invEase((u-this._invTime)*this._invRecip)}else this.ratio=M=this._ease(u/c);if(this._from&&(this.ratio=M=1-M),this._tTime=h,this._time=u,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&h&&!s&&!m&&(Ui(this,"onStart"),this._tTime!==h))return this;for(f=this._pt;f;)f.r(M,f.d),f=f._next;w&&w.render(r<0?r:w._dur*w._ease(u/this._dur),s,a)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(d&&$u(this,r,s,a),Ui(this,"onUpdate")),this._repeat&&x!==m&&this.vars.onRepeat&&!s&&this.parent&&Ui(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(d&&!this._onUpdate&&$u(this,r,!0,!0),(r||!c)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&or(this,1),!s&&!(d&&!o)&&(h||o||p)&&(Ui(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),n.prototype.invalidate.call(this,r)},e.resetTo=function(r,s,a,o,l){Ga||wi.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),d;return this._initted||ph(this,c),d=this._ease(c/this._dur),TS(this,r,s,a,o,d,c,l)?this.resetTo(r,s,a,o,1):(Rc(this,0),this.parent||vm(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Ua(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Je),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,rr&&rr.vars.overwrite!==!0)._first||Ua(this),this.parent&&a!==this.timeline.totalDuration()&&Es(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=r?Yi(r):o,c=this._ptLookup,d=this._pt,h,u,f,x,_,m,p;if((!s||s==="all")&&iS(o,l))return s==="all"&&(this._pt=0),Ua(this);for(h=this._op=this._op||[],s!=="all"&&(We(s)&&(_={},_i(s,function(M){return _[M]=1}),s=_),s=AS(o,s)),p=o.length;p--;)if(~l.indexOf(o[p])){u=c[p],s==="all"?(h[p]=s,x=u,f={}):(f=h[p]=h[p]||{},x=s);for(_ in x)m=u&&u[_],m&&((!("kill"in m.d)||m.d.kill(_)===!0)&&Ac(this,m,"_pt"),delete u[_]),f!=="all"&&(f[_]=1)}return this._initted&&!this._pt&&d&&Ua(this),this},t.to=function(r,s){return new t(r,s,arguments[2])},t.from=function(r,s){return Oa(1,arguments)},t.delayedCall=function(r,s,a,o){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},t.fromTo=function(r,s,a){return Oa(2,arguments)},t.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(r,s)},t.killTweensOf=function(r,s,a){return Le.killTweensOf(r,s,a)},t})(Wa);Fi(Be.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});_i("staggerTo,staggerFrom,staggerFromTo",function(n){Be[n]=function(){var t=new ai,e=Zu.call(arguments,0);return e.splice(n==="staggerFromTo"?5:4,0,0),t[n].apply(t,e)}});var mh=function(t,e,i){return t[e]=i},Fm=function(t,e,i){return t[e](i)},RS=function(t,e,i,r){return t[e](r.fp,i)},PS=function(t,e,i){return t.setAttribute(e,i)},Pc=function(t,e){return Ne(t[e])?Fm:Ec(t[e])&&t.setAttribute?PS:mh},Om=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},IS=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},gh=function(t,e){var i=e._pt,r="";if(!t&&e.b)r=e.b;else if(t===1&&e.e)r=e.e;else{for(;i;)r=i.p+(i.m?i.m(i.s+i.c*t):Math.round((i.s+i.c*t)*1e4)/1e4)+r,i=i._next;r+=e.c}e.set(e.t,e.p,r,e)},xh=function(t,e){for(var i=e._pt;i;)i.r(t,i.d),i=i._next},kS=function(t,e,i,r){for(var s=this._pt,a;s;)a=s._next,s.p===r&&s.modifier(t,e,i),s=a},LS=function(t){for(var e=this._pt,i,r;e;)r=e._next,e.p===t&&!e.op||e.op===t?Ac(this,e,"_pt"):e.dep||(i=1),e=r;return!i},DS=function(t,e,i,r){r.mSet(t,e,r.m.call(r.tween,i,r.mt),r)},_h=function(t){for(var e=t._pt,i,r,s,a;e;){for(i=e._next,r=s;r&&r.pr>e.pr;)r=r._next;(e._prev=r?r._prev:a)?e._prev._next=e:s=e,(e._next=r)?r._prev=e:a=e,e=i}t._pt=s},vi=(function(){function n(e,i,r,s,a,o,l,c,d){this.t=i,this.s=s,this.c=a,this.p=r,this.r=o||Om,this.d=l||this,this.set=c||mh,this.pr=d||0,this._next=e,e&&(e._prev=this)}var t=n.prototype;return t.modifier=function(i,r,s){this.mSet=this.mSet||this.set,this.set=DS,this.m=i,this.mt=s,this.tween=r},n})();_i(ah+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(n){return sh[n]=1});Ni.TweenMax=Ni.TweenLite=Be;Ni.TimelineLite=Ni.TimelineMax=ai;Le=new ai({sortChildren:!1,defaults:za,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Ti.stringFilter=dh;var Ir=[],vc={},US=[],lm=0,NS=0,Hu=function(t){return(vc[t]||US).map(function(e){return e()})},Qu=function(){var t=Date.now(),e=[];t-lm>2&&(Hu("matchMediaInit"),Ir.forEach(function(i){var r=i.queries,s=i.conditions,a,o,l,c;for(o in r)a=gn.matchMedia(r[o]).matches,a&&(l=1),a!==s[o]&&(s[o]=a,c=1);c&&(i.revert(),l&&e.push(i))}),Hu("matchMediaRevert"),e.forEach(function(i){return i.onMatch(i,function(r){return i.add(null,r)})}),lm=t,Hu("matchMedia"))},Bm=(function(){function n(e,i){this.selector=i&&Ku(i),this.data=[],this._r=[],this.isReverted=!1,this.id=NS++,e&&this.add(e)}var t=n.prototype;return t.add=function(i,r,s){Ne(i)&&(s=r,r=i,i=Ne);var a=this,o=function(){var c=Re,d=a.selector,h;return c&&c!==a&&c.data.push(a),s&&(a.selector=Ku(s)),Re=a,h=r.apply(a,arguments),Ne(h)&&a._r.push(h),Re=c,a.selector=d,a.isReverted=!1,h};return a.last=o,i===Ne?o(a,function(l){return a.add(null,l)}):i?a[i]=o:o},t.ignore=function(i){var r=Re;Re=null,i(this),Re=r},t.getTweens=function(){var i=[];return this.data.forEach(function(r){return r instanceof n?i.push.apply(i,r.getTweens()):r instanceof Be&&!(r.parent&&r.parent.data==="nested")&&i.push(r)}),i},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(i,r){var s=this;if(i?(function(){for(var o=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(d){return o.splice(o.indexOf(d),1)}));for(o.map(function(d){return{g:d._dur||d._delay||d._sat&&!d._sat.vars.immediateRender?d.globalTime(0):-1/0,t:d}}).sort(function(d,h){return h.g-d.g||-1/0}).forEach(function(d){return d.t.revert(i)}),l=s.data.length;l--;)c=s.data[l],c instanceof ai?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Be)&&c.revert&&c.revert(i);s._r.forEach(function(d){return d(i,s)}),s.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),r)for(var a=Ir.length;a--;)Ir[a].id===this.id&&Ir.splice(a,1)},t.revert=function(i){this.kill(i||{})},n})(),FS=(function(){function n(e){this.contexts=[],this.scope=e,Re&&Re.data.push(this)}var t=n.prototype;return t.add=function(i,r,s){_n(i)||(i={matches:i});var a=new Bm(0,s||this.scope),o=a.conditions={},l,c,d;Re&&!a.selector&&(a.selector=Re.selector),this.contexts.push(a),r=a.add("onMatch",r),a.queries=i;for(c in i)c==="all"?d=1:(l=gn.matchMedia(i[c]),l&&(Ir.indexOf(a)<0&&Ir.push(a),(o[c]=l.matches)&&(d=1),l.addListener?l.addListener(Qu):l.addEventListener("change",Qu)));return d&&r(a,function(h){return a.add(null,h)}),this},t.revert=function(i){this.kill(i||{})},t.kill=function(i){this.contexts.forEach(function(r){return r.kill(i,!0)})},n})(),wc={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),i=0;i<t;i++)e[i]=arguments[i];e.forEach(function(r){return Im(r)})},timeline:function(t){return new ai(t)},getTweensOf:function(t,e){return Le.getTweensOf(t,e)},getProperty:function(t,e,i,r){We(t)&&(t=Yi(t)[0]);var s=ar(t||{}).get,a=i?_m:xm;return i==="native"&&(i=""),t&&(e?a((Mi[e]&&Mi[e].get||s)(t,e,i,r)):function(o,l,c){return a((Mi[o]&&Mi[o].get||s)(t,o,l,c))})},quickSetter:function(t,e,i){if(t=Yi(t),t.length>1){var r=t.map(function(d){return li.quickSetter(d,e,i)}),s=r.length;return function(d){for(var h=s;h--;)r[h](d)}}t=t[0]||{};var a=Mi[e],o=ar(t),l=o.harness&&(o.harness.aliases||{})[e]||e,c=a?function(d){var h=new a;Ss._pt=0,h.init(t,i?d+i:d,Ss,0,[t]),h.render(1,h),Ss._pt&&xh(1,Ss)}:o.set(t,l);return a?c:function(d){return c(t,l,i?d+i:d,o,1)}},quickTo:function(t,e,i){var r,s=li.to(t,Fi((r={},r[e]="+=0.1",r.paused=!0,r.stagger=0,r),i||{})),a=function(l,c,d){return s.resetTo(e,l,c,d)};return a.tween=s,a},isTweening:function(t){return Le.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Pr(t.ease,za.ease)),nm(za,t||{})},config:function(t){return nm(Ti,t||{})},registerEffect:function(t){var e=t.name,i=t.effect,r=t.plugins,s=t.defaults,a=t.extendTimeline;(r||"").split(",").forEach(function(o){return o&&!Mi[o]&&!Ni[o]&&Va(e+" effect requires "+o+" plugin.")}),Ou[e]=function(o,l,c){return i(Yi(o),Fi(l||{},s),c)},a&&(ai.prototype[e]=function(o,l,c){return this.add(Ou[e](o,_n(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){ce[t]=Pr(e)},parseEase:function(t,e){return arguments.length?Pr(t,e):ce},getById:function(t){return Le.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var i=new ai(t),r,s;for(i.smoothChildTiming=Ei(t.smoothChildTiming),Le.remove(i),i._dp=0,i._time=i._tTime=Le._time,r=Le._first;r;)s=r._next,(e||!(!r._dur&&r instanceof Be&&r.vars.onComplete===r._targets[0]))&&xn(i,r,r._start-r._delay),r=s;return xn(Le,i,0),i},context:function(t,e){return t?new Bm(t,e):Re},matchMedia:function(t){return new FS(t)},matchMediaRefresh:function(){return Ir.forEach(function(t){var e=t.conditions,i,r;for(r in e)e[r]&&(e[r]=!1,i=1);i&&t.revert()})||Qu()},addEventListener:function(t,e){var i=vc[t]||(vc[t]=[]);~i.indexOf(e)||i.push(e)},removeEventListener:function(t,e){var i=vc[t],r=i&&i.indexOf(e);r>=0&&i.splice(r,1)},utils:{wrap:pS,wrapYoyo:mS,distribute:Em,random:Am,snap:Tm,normalize:fS,getUnit:je,clamp:cS,splitColor:km,toArray:Yi,selector:Ku,mapRange:Rm,pipe:uS,unitize:hS,interpolate:gS,shuffle:wm},install:fm,effects:Ou,ticker:wi,updateRoot:ai.updateRoot,plugins:Mi,globalTimeline:Le,core:{PropTween:vi,globals:pm,Tween:Be,Timeline:ai,Animation:Wa,getCache:ar,_removeLinkedListItem:Ac,reverting:function(){return Je},context:function(t){return t&&Re&&(Re.data.push(t),t._ctx=Re),Re},suppressOverwrites:function(t){return th=t}}};_i("to,from,fromTo,delayedCall,set,killTweensOf",function(n){return wc[n]=Be[n]});wi.add(ai.updateRoot);Ss=wc.to({},{duration:0});var OS=function(t,e){for(var i=t._pt;i&&i.p!==e&&i.op!==e&&i.fp!==e;)i=i._next;return i},BS=function(t,e){var i=t._targets,r,s,a;for(r in e)for(s=i.length;s--;)a=t._ptLookup[s][r],a&&(a=a.d)&&(a._pt&&(a=OS(a,r)),a&&a.modifier&&a.modifier(e[r],t,i[s],r))},Gu=function(t,e){return{name:t,headless:1,rawVars:1,init:function(r,s,a){a._onInit=function(o){var l,c;if(We(s)&&(l={},_i(s,function(d){return l[d]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}BS(o,s)}}}},li=wc.registerPlugin({name:"attr",init:function(t,e,i,r,s){var a,o,l;this.tween=i;for(a in e)l=t.getAttribute(a)||"",o=this.add(t,"setAttribute",(l||0)+"",e[a],r,s,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(t,e){for(var i=e._pt;i;)Je?i.set(i.t,i.p,i.b,i):i.r(t,i.d),i=i._next}},{name:"endArray",headless:1,init:function(t,e){for(var i=e.length;i--;)this.add(t,i,t[i]||0,e[i],0,0,0,0,0,1)}},Gu("roundProps",Ju),Gu("modifiers"),Gu("snap",Tm))||wc;Be.version=ai.version=li.version="3.15.0";hm=1;eh()&&Ts();var zS=ce.Power0,VS=ce.Power1,HS=ce.Power2,GS=ce.Power3,WS=ce.Power4,XS=ce.Linear,qS=ce.Quad,$S=ce.Cubic,YS=ce.Quart,ZS=ce.Quint,KS=ce.Strong,JS=ce.Elastic,jS=ce.Back,QS=ce.SteppedEase,tM=ce.Bounce,eM=ce.Sine,iM=ce.Expo,nM=ce.Circ;var zm,cr,Rs,wh,Or,rM,Vm,Eh,sM=function(){return typeof window<"u"},Dn={},Fr=180/Math.PI,Ps=Math.PI/180,Cs=Math.atan2,Hm=1e8,Th=/([A-Z])/g,aM=/(left|right|width|margin|padding|x)/i,oM=/[\s,\(]\S/,vn={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},yh=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},lM=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},cM=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},dM=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},uM=function(t,e){var i=e.s+e.c*t;e.set(e.t,e.p,~~(i+(i<0?-.5:.5))+e.u,e)},Km=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},Jm=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},hM=function(t,e,i){return t.style[e]=i},fM=function(t,e,i){return t.style.setProperty(e,i)},pM=function(t,e,i){return t._gsap[e]=i},mM=function(t,e,i){return t._gsap.scaleX=t._gsap.scaleY=i},gM=function(t,e,i,r,s){var a=t._gsap;a.scaleX=a.scaleY=i,a.renderTransform(s,a)},xM=function(t,e,i,r,s){var a=t._gsap;a[e]=i,a.renderTransform(s,a)},De="transform",Ai=De+"Origin",_M=function n(t,e){var i=this,r=this.target,s=r.style,a=r._gsap;if(t in Dn&&s){if(this.tfm=this.tfm||{},t!=="transform")t=vn[t]||t,~t.indexOf(",")?t.split(",").forEach(function(o){return i.tfm[o]=Ln(r,o)}):this.tfm[t]=a.x?a[t]:Ln(r,t),t===Ai&&(this.tfm.zOrigin=a.zOrigin);else return vn.transform.split(",").forEach(function(o){return n.call(i,o,e)});if(this.props.indexOf(De)>=0)return;a.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(Ai,e,"")),t=De}(s||e)&&this.props.push(t,e,s[t])},jm=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},vM=function(){var t=this.props,e=this.target,i=e.style,r=e._gsap,s,a;for(s=0;s<t.length;s+=3)t[s+1]?t[s+1]===2?e[t[s]](t[s+2]):e[t[s]]=t[s+2]:t[s+2]?i[t[s]]=t[s+2]:i.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(Th,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=Eh(),(!s||!s.isStart)&&!i[De]&&(jm(i),r.zOrigin&&i[Ai]&&(i[Ai]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},Qm=function(t,e){var i={target:t,props:[],revert:vM,save:_M};return t._gsap||li.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(r){return i.save(r)}),i},tg,bh=function(t,e){var i=cr.createElementNS?cr.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):cr.createElement(t);return i&&i.style?i:cr.createElement(t)},Oi=function n(t,e,i){var r=getComputedStyle(t);return r[e]||r.getPropertyValue(e.replace(Th,"-$1").toLowerCase())||r.getPropertyValue(e)||!i&&n(t,Is(e)||e,1)||""},Gm="O,Moz,ms,Ms,Webkit".split(","),Is=function(t,e,i){var r=e||Or,s=r.style,a=5;if(t in s&&!i)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);a--&&!(Gm[a]+t in s););return a<0?null:(a===3?"ms":a>=0?Gm[a]:"")+t},Sh=function(){sM()&&window.document&&(zm=window,cr=zm.document,Rs=cr.documentElement,Or=bh("div")||{style:{}},rM=bh("div"),De=Is(De),Ai=De+"Origin",Or.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",tg=!!Is("perspective"),Eh=li.core.reverting,wh=1)},Wm=function(t){var e=t.ownerSVGElement,i=bh("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=t.cloneNode(!0),s;r.style.display="block",i.appendChild(r),Rs.appendChild(i);try{s=r.getBBox()}catch{}return i.removeChild(r),Rs.removeChild(i),s},Xm=function(t,e){for(var i=e.length;i--;)if(t.hasAttribute(e[i]))return t.getAttribute(e[i])},eg=function(t){var e,i;try{e=t.getBBox()}catch{e=Wm(t),i=1}return e&&(e.width||e.height)||i||(e=Wm(t)),e&&!e.width&&!e.x&&!e.y?{x:+Xm(t,["x","cx","x1"])||0,y:+Xm(t,["y","cy","y1"])||0,width:0,height:0}:e},ig=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&eg(t))},ur=function(t,e){if(e){var i=t.style,r;e in Dn&&e!==Ai&&(e=De),i.removeProperty?(r=e.substr(0,2),(r==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),i.removeProperty(r==="--"?e:e.replace(Th,"-$1").toLowerCase())):i.removeAttribute(e)}},dr=function(t,e,i,r,s,a){var o=new vi(t._pt,e,i,0,1,a?Jm:Km);return t._pt=o,o.b=r,o.e=s,t._props.push(i),o},qm={deg:1,rad:1,turn:1},yM={grid:1,flex:1},hr=function n(t,e,i,r){var s=parseFloat(i)||0,a=(i+"").trim().substr((s+"").length)||"px",o=Or.style,l=aM.test(e),c=t.tagName.toLowerCase()==="svg",d=(c?"client":"offset")+(l?"Width":"Height"),h=100,u=r==="px",f=r==="%",x,_,m,p;if(r===a||!s||qm[r]||qm[a])return s;if(a!=="px"&&!u&&(s=n(t,e,i,"px")),p=t.getCTM&&ig(t),(f||a==="%")&&(Dn[e]||~e.indexOf("adius")))return x=p?t.getBBox()[l?"width":"height"]:t[d],Fe(f?s/x*h:s/100*x);if(o[l?"width":"height"]=h+(u?a:r),_=r!=="rem"&&~e.indexOf("adius")||r==="em"&&t.appendChild&&!c?t:t.parentNode,p&&(_=(t.ownerSVGElement||{}).parentNode),(!_||_===cr||!_.appendChild)&&(_=cr.body),m=_._gsap,m&&f&&m.width&&l&&m.time===wi.time&&!m.uncache)return Fe(s/m.width*h);if(f&&(e==="height"||e==="width")){var M=t.style[e];t.style[e]=h+r,x=t[d],M?t.style[e]=M:ur(t,e)}else(f||a==="%")&&!yM[Oi(_,"display")]&&(o.position=Oi(t,"position")),_===t&&(o.position="static"),_.appendChild(Or),x=Or[d],_.removeChild(Or),o.position="absolute";return l&&f&&(m=ar(_),m.time=wi.time,m.width=_[d]),Fe(u?x*s/h:x&&s?h/x*s:0)},Ln=function(t,e,i,r){var s;return wh||Sh(),e in vn&&e!=="transform"&&(e=vn[e],~e.indexOf(",")&&(e=e.split(",")[0])),Dn[e]&&e!=="transform"?(s=Ya(t,r),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:kc(Oi(t,Ai))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=Ic[e]&&Ic[e](t,e,i)||Oi(t,e)||lh(t,e)||(e==="opacity"?1:0))),i&&!~(s+"").trim().indexOf(" ")?hr(t,e,s,i)+i:s},bM=function(t,e,i,r){if(!i||i==="none"){var s=Is(e,t,1),a=s&&Oi(t,s,1);a&&a!==i?(e=s,i=a):e==="borderColor"&&(i=Oi(t,"borderTopColor"))}var o=new vi(this._pt,t.style,e,0,1,gh),l=0,c=0,d,h,u,f,x,_,m,p,M,w,v,b;if(o.b=i,o.e=r,i+="",r+="",r.substring(0,6)==="var(--"&&(r=Oi(t,r.substring(4,r.indexOf(")")))),r==="auto"&&(_=t.style[e],t.style[e]=r,r=Oi(t,e)||r,_?t.style[e]=_:ur(t,e)),d=[i,r],dh(d),i=d[0],r=d[1],u=i.match(kr)||[],b=r.match(kr)||[],b.length){for(;h=kr.exec(r);)m=h[0],M=r.substring(l,h.index),x?x=(x+1)%5:(M.substr(-5)==="rgba("||M.substr(-5)==="hsla(")&&(x=1),m!==(_=u[c++]||"")&&(f=parseFloat(_)||0,v=_.substr((f+"").length),m.charAt(1)==="="&&(m=Lr(f,m)+v),p=parseFloat(m),w=m.substr((p+"").length),l=kr.lastIndex-w.length,w||(w=w||Ti.units[e]||v,l===r.length&&(r+=w,o.e+=w)),v!==w&&(f=hr(t,e,_,w)||0),o._pt={_next:o._pt,p:M||c===1?M:",",s:f,c:p-f,m:x&&x<4||e==="zIndex"?Math.round:0});o.c=l<r.length?r.substring(l,r.length):""}else o.r=e==="display"&&r==="none"?Jm:Km;return nh.test(r)&&(o.e=0),this._pt=o,o},$m={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},SM=function(t){var e=t.split(" "),i=e[0],r=e[1]||"50%";return(i==="top"||i==="bottom"||r==="left"||r==="right")&&(t=i,i=r,r=t),e[0]=$m[i]||i,e[1]=$m[r]||r,e.join(" ")},MM=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var i=e.t,r=i.style,s=e.u,a=i._gsap,o,l,c;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)o=s[c],Dn[o]&&(l=1,o=o==="transformOrigin"?Ai:De),ur(i,o);l&&(ur(i,De),a&&(a.svg&&i.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",Ya(i,1),a.uncache=1,jm(r)))}},Ic={clearProps:function(t,e,i,r,s){if(s.data!=="isFromStart"){var a=t._pt=new vi(t._pt,e,i,0,0,MM);return a.u=r,a.pr=-10,a.tween=s,t._props.push(i),1}}},$a=[1,0,0,1,0,0],ng={},rg=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Ym=function(t){var e=Oi(t,De);return rg(e)?$a:e.substr(7).match(ih).map(Fe)},Ah=function(t,e){var i=t._gsap||ar(t),r=t.style,s=Ym(t),a,o,l,c;return i.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?$a:s):(s===$a&&!t.offsetParent&&t!==Rs&&!i.svg&&(l=r.display,r.display="block",a=t.parentNode,(!a||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,o=t.nextElementSibling,Rs.appendChild(t)),s=Ym(t),l?r.display=l:ur(t,"display"),c&&(o?a.insertBefore(t,o):a?a.appendChild(t):Rs.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Mh=function(t,e,i,r,s,a){var o=t._gsap,l=s||Ah(t,!0),c=o.xOrigin||0,d=o.yOrigin||0,h=o.xOffset||0,u=o.yOffset||0,f=l[0],x=l[1],_=l[2],m=l[3],p=l[4],M=l[5],w=e.split(" "),v=parseFloat(w[0])||0,b=parseFloat(w[1])||0,E,A,g,y;i?l!==$a&&(A=f*m-x*_)&&(g=v*(m/A)+b*(-_/A)+(_*M-m*p)/A,y=v*(-x/A)+b*(f/A)-(f*M-x*p)/A,v=g,b=y):(E=eg(t),v=E.x+(~w[0].indexOf("%")?v/100*E.width:v),b=E.y+(~(w[1]||w[0]).indexOf("%")?b/100*E.height:b)),r||r!==!1&&o.smooth?(p=v-c,M=b-d,o.xOffset=h+(p*f+M*_)-p,o.yOffset=u+(p*x+M*m)-M):o.xOffset=o.yOffset=0,o.xOrigin=v,o.yOrigin=b,o.smooth=!!r,o.origin=e,o.originIsAbsolute=!!i,t.style[Ai]="0px 0px",a&&(dr(a,o,"xOrigin",c,v),dr(a,o,"yOrigin",d,b),dr(a,o,"xOffset",h,o.xOffset),dr(a,o,"yOffset",u,o.yOffset)),t.setAttribute("data-svg-origin",v+" "+b)},Ya=function(t,e){var i=t._gsap||new uh(t);if("x"in i&&!e&&!i.uncache)return i;var r=t.style,s=i.scaleX<0,a="px",o="deg",l=getComputedStyle(t),c=Oi(t,Ai)||"0",d,h,u,f,x,_,m,p,M,w,v,b,E,A,g,y,T,R,I,L,P,D,V,B,K,G,Z,nt,Mt,wt,lt,gt;return d=h=u=_=m=p=M=w=v=0,f=x=1,i.svg=!!(t.getCTM&&ig(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[De]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[De]!=="none"?l[De]:"")),r.scale=r.rotate=r.translate="none"),A=Ah(t,i.svg),i.svg&&(i.uncache?(K=t.getBBox(),c=i.xOrigin-K.x+"px "+(i.yOrigin-K.y)+"px",B=""):B=!e&&t.getAttribute("data-svg-origin"),Mh(t,B||c,!!B||i.originIsAbsolute,i.smooth!==!1,A)),b=i.xOrigin||0,E=i.yOrigin||0,A!==$a&&(R=A[0],I=A[1],L=A[2],P=A[3],d=D=A[4],h=V=A[5],A.length===6?(f=Math.sqrt(R*R+I*I),x=Math.sqrt(P*P+L*L),_=R||I?Cs(I,R)*Fr:0,M=L||P?Cs(L,P)*Fr+_:0,M&&(x*=Math.abs(Math.cos(M*Ps))),i.svg&&(d-=b-(b*R+E*L),h-=E-(b*I+E*P))):(gt=A[6],wt=A[7],Z=A[8],nt=A[9],Mt=A[10],lt=A[11],d=A[12],h=A[13],u=A[14],g=Cs(gt,Mt),m=g*Fr,g&&(y=Math.cos(-g),T=Math.sin(-g),B=D*y+Z*T,K=V*y+nt*T,G=gt*y+Mt*T,Z=D*-T+Z*y,nt=V*-T+nt*y,Mt=gt*-T+Mt*y,lt=wt*-T+lt*y,D=B,V=K,gt=G),g=Cs(-L,Mt),p=g*Fr,g&&(y=Math.cos(-g),T=Math.sin(-g),B=R*y-Z*T,K=I*y-nt*T,G=L*y-Mt*T,lt=P*T+lt*y,R=B,I=K,L=G),g=Cs(I,R),_=g*Fr,g&&(y=Math.cos(g),T=Math.sin(g),B=R*y+I*T,K=D*y+V*T,I=I*y-R*T,V=V*y-D*T,R=B,D=K),m&&Math.abs(m)+Math.abs(_)>359.9&&(m=_=0,p=180-p),f=Fe(Math.sqrt(R*R+I*I+L*L)),x=Fe(Math.sqrt(V*V+gt*gt)),g=Cs(D,V),M=Math.abs(g)>2e-4?g*Fr:0,v=lt?1/(lt<0?-lt:lt):0),i.svg&&(B=t.getAttribute("transform"),i.forceCSS=t.setAttribute("transform","")||!rg(Oi(t,De)),B&&t.setAttribute("transform",B))),Math.abs(M)>90&&Math.abs(M)<270&&(s?(f*=-1,M+=_<=0?180:-180,_+=_<=0?180:-180):(x*=-1,M+=M<=0?180:-180)),e=e||i.uncache,i.x=d-((i.xPercent=d&&(!e&&i.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-d)?-50:0)))?t.offsetWidth*i.xPercent/100:0)+a,i.y=h-((i.yPercent=h&&(!e&&i.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-h)?-50:0)))?t.offsetHeight*i.yPercent/100:0)+a,i.z=u+a,i.scaleX=Fe(f),i.scaleY=Fe(x),i.rotation=Fe(_)+o,i.rotationX=Fe(m)+o,i.rotationY=Fe(p)+o,i.skewX=M+o,i.skewY=w+o,i.transformPerspective=v+a,(i.zOrigin=parseFloat(c.split(" ")[2])||!e&&i.zOrigin||0)&&(r[Ai]=kc(c)),i.xOffset=i.yOffset=0,i.force3D=Ti.force3D,i.renderTransform=i.svg?EM:tg?sg:wM,i.uncache=0,i},kc=function(t){return(t=t.split(" "))[0]+" "+t[1]},vh=function(t,e,i){var r=je(e);return Fe(parseFloat(e)+parseFloat(hr(t,"x",i+"px",r)))+r},wM=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,sg(t,e)},Ur="0deg",qa="0px",Nr=") ",sg=function(t,e){var i=e||this,r=i.xPercent,s=i.yPercent,a=i.x,o=i.y,l=i.z,c=i.rotation,d=i.rotationY,h=i.rotationX,u=i.skewX,f=i.skewY,x=i.scaleX,_=i.scaleY,m=i.transformPerspective,p=i.force3D,M=i.target,w=i.zOrigin,v="",b=p==="auto"&&t&&t!==1||p===!0;if(w&&(h!==Ur||d!==Ur)){var E=parseFloat(d)*Ps,A=Math.sin(E),g=Math.cos(E),y;E=parseFloat(h)*Ps,y=Math.cos(E),a=vh(M,a,A*y*-w),o=vh(M,o,-Math.sin(E)*-w),l=vh(M,l,g*y*-w+w)}m!==qa&&(v+="perspective("+m+Nr),(r||s)&&(v+="translate("+r+"%, "+s+"%) "),(b||a!==qa||o!==qa||l!==qa)&&(v+=l!==qa||b?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+Nr),c!==Ur&&(v+="rotate("+c+Nr),d!==Ur&&(v+="rotateY("+d+Nr),h!==Ur&&(v+="rotateX("+h+Nr),(u!==Ur||f!==Ur)&&(v+="skew("+u+", "+f+Nr),(x!==1||_!==1)&&(v+="scale("+x+", "+_+Nr),M.style[De]=v||"translate(0, 0)"},EM=function(t,e){var i=e||this,r=i.xPercent,s=i.yPercent,a=i.x,o=i.y,l=i.rotation,c=i.skewX,d=i.skewY,h=i.scaleX,u=i.scaleY,f=i.target,x=i.xOrigin,_=i.yOrigin,m=i.xOffset,p=i.yOffset,M=i.forceCSS,w=parseFloat(a),v=parseFloat(o),b,E,A,g,y;l=parseFloat(l),c=parseFloat(c),d=parseFloat(d),d&&(d=parseFloat(d),c+=d,l+=d),l||c?(l*=Ps,c*=Ps,b=Math.cos(l)*h,E=Math.sin(l)*h,A=Math.sin(l-c)*-u,g=Math.cos(l-c)*u,c&&(d*=Ps,y=Math.tan(c-d),y=Math.sqrt(1+y*y),A*=y,g*=y,d&&(y=Math.tan(d),y=Math.sqrt(1+y*y),b*=y,E*=y)),b=Fe(b),E=Fe(E),A=Fe(A),g=Fe(g)):(b=h,g=u,E=A=0),(w&&!~(a+"").indexOf("px")||v&&!~(o+"").indexOf("px"))&&(w=hr(f,"x",a,"px"),v=hr(f,"y",o,"px")),(x||_||m||p)&&(w=Fe(w+x-(x*b+_*A)+m),v=Fe(v+_-(x*E+_*g)+p)),(r||s)&&(y=f.getBBox(),w=Fe(w+r/100*y.width),v=Fe(v+s/100*y.height)),y="matrix("+b+","+E+","+A+","+g+","+w+","+v+")",f.setAttribute("transform",y),M&&(f.style[De]=y)},TM=function(t,e,i,r,s){var a=360,o=We(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?Fr:1),c=l-r,d=r+c+"deg",h,u;return o&&(h=s.split("_")[1],h==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),h==="cw"&&c<0?c=(c+a*Hm)%a-~~(c/a)*a:h==="ccw"&&c>0&&(c=(c-a*Hm)%a-~~(c/a)*a)),t._pt=u=new vi(t._pt,e,i,r,c,lM),u.e=d,u.u="deg",t._props.push(i),u},Zm=function(t,e){for(var i in e)t[i]=e[i];return t},AM=function(t,e,i){var r=Zm({},i._gsap),s="perspective,force3D,transformOrigin,svgOrigin",a=i.style,o,l,c,d,h,u,f,x;r.svg?(c=i.getAttribute("transform"),i.setAttribute("transform",""),a[De]=e,o=Ya(i,1),ur(i,De),i.setAttribute("transform",c)):(c=getComputedStyle(i)[De],a[De]=e,o=Ya(i,1),a[De]=c);for(l in Dn)c=r[l],d=o[l],c!==d&&s.indexOf(l)<0&&(f=je(c),x=je(d),h=f!==x?hr(i,l,c,x):parseFloat(c),u=parseFloat(d),t._pt=new vi(t._pt,o,l,h,u-h,yh),t._pt.u=x||0,t._props.push(l));Zm(o,r)};_i("padding,margin,Width,Radius",function(n,t){var e="Top",i="Right",r="Bottom",s="Left",a=(t<3?[e,i,r,s]:[e+s,e+i,r+i,r+s]).map(function(o){return t<2?n+o:"border"+o+n});Ic[t>1?"border"+n:n]=function(o,l,c,d,h){var u,f;if(arguments.length<4)return u=a.map(function(x){return Ln(o,x,c)}),f=u.join(" "),f.split(u[0]).length===5?u[0]:f;u=(d+"").split(" "),f={},a.forEach(function(x,_){return f[x]=u[_]=u[_]||u[(_-1)/2|0]}),o.init(l,f,h)}});var Ch={name:"css",register:Sh,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,i,r,s){var a=this._props,o=t.style,l=i.vars.startAt,c,d,h,u,f,x,_,m,p,M,w,v,b,E,A,g,y;wh||Sh(),this.styles=this.styles||Qm(t),g=this.styles.props,this.tween=i;for(_ in e)if(_!=="autoRound"&&(d=e[_],!(Mi[_]&&fh(_,e,i,r,t,s)))){if(f=typeof d,x=Ic[_],f==="function"&&(d=d.call(i,r,t,s),f=typeof d),f==="string"&&~d.indexOf("random(")&&(d=As(d)),x)x(this,t,_,d,i)&&(A=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(_)+"").trim(),d+="",In.lastIndex=0,In.test(c)||(m=je(c),p=je(d),p?m!==p&&(c=hr(t,_,c,p)+p):m&&(d+=m)),this.add(o,"setProperty",c,d,r,s,0,0,_),a.push(_),g.push(_,0,o[_]);else if(f!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(i,r,t,s):l[_],We(c)&&~c.indexOf("random(")&&(c=As(c)),je(c+"")||c==="auto"||(c+=Ti.units[_]||je(Ln(t,_))||""),(c+"").charAt(1)==="="&&(c=Ln(t,_))):c=Ln(t,_),u=parseFloat(c),M=f==="string"&&d.charAt(1)==="="&&d.substr(0,2),M&&(d=d.substr(2)),h=parseFloat(d),_ in vn&&(_==="autoAlpha"&&(u===1&&Ln(t,"visibility")==="hidden"&&h&&(u=0),g.push("visibility",0,o.visibility),dr(this,o,"visibility",u?"inherit":"hidden",h?"inherit":"hidden",!h)),_!=="scale"&&_!=="transform"&&(_=vn[_],~_.indexOf(",")&&(_=_.split(",")[0]))),w=_ in Dn,w){if(this.styles.save(_),y=d,f==="string"&&d.substring(0,6)==="var(--"){if(d=Oi(t,d.substring(4,d.indexOf(")"))),d.substring(0,5)==="calc("){var T=t.style.perspective;t.style.perspective=d,d=Oi(t,"perspective"),T?t.style.perspective=T:ur(t,"perspective")}h=parseFloat(d)}if(v||(b=t._gsap,b.renderTransform&&!e.parseTransform||Ya(t,e.parseTransform),E=e.smoothOrigin!==!1&&b.smooth,v=this._pt=new vi(this._pt,o,De,0,1,b.renderTransform,b,0,-1),v.dep=1),_==="scale")this._pt=new vi(this._pt,b,"scaleY",b.scaleY,(M?Lr(b.scaleY,M+h):h)-b.scaleY||0,yh),this._pt.u=0,a.push("scaleY",_),_+="X";else if(_==="transformOrigin"){g.push(Ai,0,o[Ai]),d=SM(d),b.svg?Mh(t,d,0,E,0,this):(p=parseFloat(d.split(" ")[2])||0,p!==b.zOrigin&&dr(this,b,"zOrigin",b.zOrigin,p),dr(this,o,_,kc(c),kc(d)));continue}else if(_==="svgOrigin"){Mh(t,d,1,E,0,this);continue}else if(_ in ng){TM(this,b,_,u,M?Lr(u,M+d):d);continue}else if(_==="smoothOrigin"){dr(this,b,"smooth",b.smooth,d);continue}else if(_==="force3D"){b[_]=d;continue}else if(_==="transform"){AM(this,d,t);continue}}else _ in o||(_=Is(_)||_);if(w||(h||h===0)&&(u||u===0)&&!oM.test(d)&&_ in o)m=(c+"").substr((u+"").length),h||(h=0),p=je(d)||(_ in Ti.units?Ti.units[_]:m),m!==p&&(u=hr(t,_,c,p)),this._pt=new vi(this._pt,w?b:o,_,u,(M?Lr(u,M+h):h)-u,!w&&(p==="px"||_==="zIndex")&&e.autoRound!==!1?uM:yh),this._pt.u=p||0,w&&y!==d?(this._pt.b=c,this._pt.e=y,this._pt.r=dM):m!==p&&p!=="%"&&(this._pt.b=c,this._pt.r=cM);else if(_ in o)bM.call(this,t,_,c,M?M+d:d);else if(_ in t)this.add(t,_,c||t[_],M?M+d:d,r,s);else if(_!=="parseTransform"){Tc(_,d);continue}w||(_ in o?g.push(_,0,o[_]):typeof t[_]=="function"?g.push(_,2,t[_]()):g.push(_,1,c||t[_])),a.push(_)}}A&&_h(this)},render:function(t,e){if(e.tween._time||!Eh())for(var i=e._pt;i;)i.r(t,i.d),i=i._next;else e.styles.revert()},get:Ln,aliases:vn,getSetter:function(t,e,i){var r=vn[e];return r&&r.indexOf(",")<0&&(e=r),e in Dn&&e!==Ai&&(t._gsap.x||Ln(t,"x"))?i&&Vm===i?e==="scale"?mM:pM:(Vm=i||{})&&(e==="scale"?gM:xM):t.style&&!Ec(t.style[e])?hM:~e.indexOf("-")?fM:Pc(t,e)},core:{_removeProperty:ur,_getMatrix:Ah}};li.utils.checkPrefix=Is;li.core.getStyleSaver=Qm;(function(n,t,e,i){var r=_i(n+","+t+","+e,function(s){Dn[s]=1});_i(t,function(s){Ti.units[s]="deg",ng[s]=1}),vn[r[13]]=n+","+t,_i(i,function(s){var a=s.split(":");vn[a[1]]=r[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");_i("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(n){Ti.units[n]="px"});li.registerPlugin(Ch);var fr=li.registerPlugin(Ch)||li,TA=fr.core.Tween;var ag=`#version 300 es
precision mediump float;

layout(location = 0) in vec4 a_position;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_imageAspectRatio;
uniform float u_originX;
uniform float u_originY;
uniform float u_worldWidth;
uniform float u_worldHeight;
uniform float u_fit;
uniform float u_scale;
uniform float u_rotation;
uniform float u_offsetX;
uniform float u_offsetY;

out vec2 v_objectUV;
out vec2 v_objectBoxSize;
out vec2 v_responsiveUV;
out vec2 v_responsiveBoxGivenSize;
out vec2 v_patternUV;
out vec2 v_patternBoxSize;
out vec2 v_imageUV;

vec3 getBoxSize(float boxRatio, vec2 givenBoxSize) {
  vec2 box = vec2(0.);
  // fit = none
  box.x = boxRatio * min(givenBoxSize.x / boxRatio, givenBoxSize.y);
  float noFitBoxWidth = box.x;
  if (u_fit == 1.) { // fit = contain
    box.x = boxRatio * min(u_resolution.x / boxRatio, u_resolution.y);
  } else if (u_fit == 2.) { // fit = cover
    box.x = boxRatio * max(u_resolution.x / boxRatio, u_resolution.y);
  }
  box.y = box.x / boxRatio;
  return vec3(box, noFitBoxWidth);
}

void main() {
  gl_Position = a_position;

  vec2 uv = gl_Position.xy * .5;
  vec2 boxOrigin = vec2(.5 - u_originX, u_originY - .5);
  vec2 givenBoxSize = vec2(u_worldWidth, u_worldHeight);
  givenBoxSize = max(givenBoxSize, vec2(1.)) * u_pixelRatio;
  float r = u_rotation * 3.14159265358979323846 / 180.;
  mat2 graphicRotation = mat2(cos(r), sin(r), -sin(r), cos(r));
  vec2 graphicOffset = vec2(-u_offsetX, u_offsetY);


  // ===================================================

  float fixedRatio = 1.;
  vec2 fixedRatioBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );

  v_objectBoxSize = getBoxSize(fixedRatio, fixedRatioBoxGivenSize).xy;
  vec2 objectWorldScale = u_resolution.xy / v_objectBoxSize;

  v_objectUV = uv;
  v_objectUV *= objectWorldScale;
  v_objectUV += boxOrigin * (objectWorldScale - 1.);
  v_objectUV += graphicOffset;
  v_objectUV /= u_scale;
  v_objectUV = graphicRotation * v_objectUV;

  // ===================================================

  v_responsiveBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  float responsiveRatio = v_responsiveBoxGivenSize.x / v_responsiveBoxGivenSize.y;
  vec2 responsiveBoxSize = getBoxSize(responsiveRatio, v_responsiveBoxGivenSize).xy;
  vec2 responsiveBoxScale = u_resolution.xy / responsiveBoxSize;

  #ifdef ADD_HELPERS
  v_responsiveHelperBox = uv;
  v_responsiveHelperBox *= responsiveBoxScale;
  v_responsiveHelperBox += boxOrigin * (responsiveBoxScale - 1.);
  #endif

  v_responsiveUV = uv;
  v_responsiveUV *= responsiveBoxScale;
  v_responsiveUV += boxOrigin * (responsiveBoxScale - 1.);
  v_responsiveUV += graphicOffset;
  v_responsiveUV /= u_scale;
  v_responsiveUV.x *= responsiveRatio;
  v_responsiveUV = graphicRotation * v_responsiveUV;
  v_responsiveUV.x /= responsiveRatio;

  // ===================================================

  float patternBoxRatio = givenBoxSize.x / givenBoxSize.y;
  vec2 patternBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  patternBoxRatio = patternBoxGivenSize.x / patternBoxGivenSize.y;

  vec3 boxSizeData = getBoxSize(patternBoxRatio, patternBoxGivenSize);
  v_patternBoxSize = boxSizeData.xy;
  float patternBoxNoFitBoxWidth = boxSizeData.z;
  vec2 patternBoxScale = u_resolution.xy / v_patternBoxSize;

  v_patternUV = uv;
  v_patternUV += graphicOffset / patternBoxScale;
  v_patternUV += boxOrigin;
  v_patternUV -= boxOrigin / patternBoxScale;
  v_patternUV *= u_resolution.xy;
  v_patternUV /= u_pixelRatio;
  if (u_fit > 0.) {
    v_patternUV *= (patternBoxNoFitBoxWidth / v_patternBoxSize.x);
  }
  v_patternUV /= u_scale;
  v_patternUV = graphicRotation * v_patternUV;
  v_patternUV += boxOrigin / patternBoxScale;
  v_patternUV -= boxOrigin;
  // x100 is a default multiplier between vertex and fragmant shaders
  // we use it to avoid UV presision issues
  v_patternUV *= .01;

  // ===================================================

  vec2 imageBoxSize;
  if (u_fit == 1.) { // contain
    imageBoxSize.x = min(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else if (u_fit == 2.) { // cover
    imageBoxSize.x = max(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else {
    imageBoxSize.x = min(10.0, 10.0 / u_imageAspectRatio * u_imageAspectRatio);
  }
  imageBoxSize.y = imageBoxSize.x / u_imageAspectRatio;
  vec2 imageBoxScale = u_resolution.xy / imageBoxSize;

  v_imageUV = uv;
  v_imageUV *= imageBoxScale;
  v_imageUV += boxOrigin * (imageBoxScale - 1.);
  v_imageUV += graphicOffset;
  v_imageUV /= u_scale;
  v_imageUV.x *= u_imageAspectRatio;
  v_imageUV = graphicRotation * v_imageUV;
  v_imageUV.x /= u_imageAspectRatio;

  v_imageUV += .5;
  v_imageUV.y = 1. - v_imageUV.y;
}`;var og=1920*1080*4,Za=class{constructor(t,e,i,r,s=0,a=0,o=2,l=og,c=[]){Ht(this,"parentElement");Ht(this,"canvasElement");Ht(this,"gl");Ht(this,"program",null);Ht(this,"uniformLocations",{});Ht(this,"fragmentShader");Ht(this,"rafId",null);Ht(this,"lastRenderTime",0);Ht(this,"currentFrame",0);Ht(this,"speed",0);Ht(this,"currentSpeed",0);Ht(this,"providedUniforms");Ht(this,"mipmaps",[]);Ht(this,"hasBeenDisposed",!1);Ht(this,"resolutionChanged",!0);Ht(this,"textures",new Map);Ht(this,"minPixelRatio");Ht(this,"maxPixelCount");Ht(this,"isSafari",PM());Ht(this,"uniformCache",{});Ht(this,"textureUnitMap",new Map);Ht(this,"ownerDocument");Ht(this,"initProgram",()=>{let t=CM(this.gl,ag,this.fragmentShader);t&&(this.program=t)});Ht(this,"setupPositionAttribute",()=>{let t=this.gl.getAttribLocation(this.program,"a_position"),e=this.gl.createBuffer();this.gl.bindBuffer(this.gl.ARRAY_BUFFER,e);let i=[-1,-1,1,-1,-1,1,-1,1,1,-1,1,1];this.gl.bufferData(this.gl.ARRAY_BUFFER,new Float32Array(i),this.gl.STATIC_DRAW),this.gl.enableVertexAttribArray(t),this.gl.vertexAttribPointer(t,2,this.gl.FLOAT,!1,0,0)});Ht(this,"setupUniforms",()=>{let t={u_time:this.gl.getUniformLocation(this.program,"u_time"),u_pixelRatio:this.gl.getUniformLocation(this.program,"u_pixelRatio"),u_resolution:this.gl.getUniformLocation(this.program,"u_resolution")};Object.entries(this.providedUniforms).forEach(([e,i])=>{if(t[e]=this.gl.getUniformLocation(this.program,e),i instanceof HTMLImageElement){let r=`${e}AspectRatio`;t[r]=this.gl.getUniformLocation(this.program,r)}}),this.uniformLocations=t});Ht(this,"renderScale",1);Ht(this,"parentWidth",0);Ht(this,"parentHeight",0);Ht(this,"parentDevicePixelWidth",0);Ht(this,"parentDevicePixelHeight",0);Ht(this,"devicePixelsSupported",!1);Ht(this,"intersectionObserver",null);Ht(this,"isInViewport",!0);Ht(this,"resizeObserver",null);Ht(this,"setupResizeObserver",()=>{this.resizeObserver=new ResizeObserver(([t])=>{if(t?.borderBoxSize[0]){let e=t.devicePixelContentBoxSize?.[0];e!==void 0&&(this.devicePixelsSupported=!0,this.parentDevicePixelWidth=e.inlineSize,this.parentDevicePixelHeight=e.blockSize),this.parentWidth=t.borderBoxSize[0].inlineSize,this.parentHeight=t.borderBoxSize[0].blockSize}this.handleResize()}),this.resizeObserver.observe(this.parentElement)});Ht(this,"setupIntersectionObserver",()=>{let t=this.ownerDocument.defaultView;t?.IntersectionObserver&&(this.intersectionObserver=new t.IntersectionObserver(([e])=>{this.isInViewport=e?.isIntersecting??!0,this.updateCurrentSpeed()}),this.intersectionObserver.observe(this.parentElement))});Ht(this,"handleVisualViewportChange",()=>{this.resizeObserver?.disconnect(),this.setupResizeObserver()});Ht(this,"handleResize",()=>{let t=0,e=0,i=Math.max(1,window.devicePixelRatio),r=visualViewport?.scale??1;if(this.devicePixelsSupported){let d=Math.max(1,this.minPixelRatio/i);t=this.parentDevicePixelWidth*d*r,e=this.parentDevicePixelHeight*d*r}else{let d=Math.max(i,this.minPixelRatio)*r;if(this.isSafari){let h=IM(this.ownerDocument);d*=Math.max(1,h)}t=Math.round(this.parentWidth)*d,e=Math.round(this.parentHeight)*d}let s=Math.sqrt(this.maxPixelCount)/Math.sqrt(t*e),a=Math.min(1,s),o=Math.round(t*a),l=Math.round(e*a),c=o/Math.round(this.parentWidth);(this.canvasElement.width!==o||this.canvasElement.height!==l||this.renderScale!==c)&&(this.renderScale=c,this.canvasElement.width=o,this.canvasElement.height=l,this.resolutionChanged=!0,this.gl.viewport(0,0,this.gl.canvas.width,this.gl.canvas.height),this.render(performance.now()))});Ht(this,"render",t=>{if(this.hasBeenDisposed)return;if(this.program===null){console.warn("Tried to render before program or gl was initialized");return}let e=t-this.lastRenderTime;this.lastRenderTime=t,this.currentSpeed!==0&&(this.currentFrame+=e*this.currentSpeed),this.gl.clear(this.gl.COLOR_BUFFER_BIT),this.gl.useProgram(this.program),this.gl.uniform1f(this.uniformLocations.u_time,this.currentFrame*.001),this.resolutionChanged&&(this.gl.uniform2f(this.uniformLocations.u_resolution,this.gl.canvas.width,this.gl.canvas.height),this.gl.uniform1f(this.uniformLocations.u_pixelRatio,this.renderScale),this.resolutionChanged=!1),this.gl.drawArrays(this.gl.TRIANGLES,0,6),this.currentSpeed!==0?this.requestRender():this.rafId=null});Ht(this,"requestRender",()=>{this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=requestAnimationFrame(this.render)});Ht(this,"setTextureUniform",(t,e)=>{if(!e.complete||e.naturalWidth===0)throw new Error(`Paper Shaders: image for uniform ${t} must be fully loaded`);let i=this.textures.get(t);i&&this.gl.deleteTexture(i),this.textureUnitMap.has(t)||this.textureUnitMap.set(t,this.textureUnitMap.size);let r=this.textureUnitMap.get(t);this.gl.activeTexture(this.gl.TEXTURE0+r);let s=this.gl.createTexture();this.gl.bindTexture(this.gl.TEXTURE_2D,s),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_S,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_T,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MAG_FILTER,this.gl.LINEAR),this.gl.texImage2D(this.gl.TEXTURE_2D,0,this.gl.RGBA,this.gl.RGBA,this.gl.UNSIGNED_BYTE,e),this.mipmaps.includes(t)&&(this.gl.generateMipmap(this.gl.TEXTURE_2D),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR_MIPMAP_LINEAR));let a=this.gl.getError();if(a!==this.gl.NO_ERROR||s===null){console.error("Paper Shaders: WebGL error when uploading texture:",a);return}this.textures.set(t,s);let o=this.uniformLocations[t];if(o){this.gl.uniform1i(o,r);let l=`${t}AspectRatio`,c=this.uniformLocations[l];if(c){let d=e.naturalWidth/e.naturalHeight;this.gl.uniform1f(c,d)}}});Ht(this,"areUniformValuesEqual",(t,e)=>t===e?!0:Array.isArray(t)&&Array.isArray(e)&&t.length===e.length?t.every((i,r)=>this.areUniformValuesEqual(i,e[r])):!1);Ht(this,"setUniformValues",t=>{this.gl.useProgram(this.program),Object.entries(t).forEach(([e,i])=>{let r=i;if(i instanceof HTMLImageElement&&(r=`${i.src.slice(0,200)}|${i.naturalWidth}x${i.naturalHeight}`),this.areUniformValuesEqual(this.uniformCache[e],r))return;this.uniformCache[e]=r;let s=this.uniformLocations[e];if(!s){console.warn(`Uniform location for ${e} not found`);return}if(i instanceof HTMLImageElement)this.setTextureUniform(e,i);else if(Array.isArray(i)){let a=null,o=null;if(i[0]!==void 0&&Array.isArray(i[0])){let l=i[0].length;if(i.every(c=>c.length===l))a=i.flat(),o=l;else{console.warn(`All child arrays must be the same length for ${e}`);return}}else a=i,o=a.length;switch(o){case 2:this.gl.uniform2fv(s,a);break;case 3:this.gl.uniform3fv(s,a);break;case 4:this.gl.uniform4fv(s,a);break;case 9:this.gl.uniformMatrix3fv(s,!1,a);break;case 16:this.gl.uniformMatrix4fv(s,!1,a);break;default:console.warn(`Unsupported uniform array length: ${o}`)}}else typeof i=="number"?this.gl.uniform1f(s,i):typeof i=="boolean"?this.gl.uniform1i(s,i?1:0):console.warn(`Unsupported uniform type for ${e}: ${typeof i}`)})});Ht(this,"getCurrentFrame",()=>this.currentFrame);Ht(this,"setFrame",t=>{this.currentFrame=t,this.lastRenderTime=performance.now(),this.render(performance.now())});Ht(this,"setSpeed",(t=1)=>{this.speed=t,this.updateCurrentSpeed()});Ht(this,"updateCurrentSpeed",()=>{this.setCurrentSpeed(this.ownerDocument.hidden||!this.isInViewport?0:this.speed)});Ht(this,"setCurrentSpeed",t=>{this.currentSpeed=t,this.rafId===null&&t!==0&&(this.lastRenderTime=performance.now(),this.rafId=requestAnimationFrame(this.render)),this.rafId!==null&&t===0&&(cancelAnimationFrame(this.rafId),this.rafId=null)});Ht(this,"setMaxPixelCount",(t=og)=>{this.maxPixelCount=t,this.handleResize()});Ht(this,"setMinPixelRatio",(t=2)=>{this.minPixelRatio=t,this.handleResize()});Ht(this,"setUniforms",t=>{this.setUniformValues(t),this.providedUniforms={...this.providedUniforms,...t},this.render(performance.now())});Ht(this,"handleDocumentVisibilityChange",()=>{this.updateCurrentSpeed()});Ht(this,"dispose",()=>{this.hasBeenDisposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.gl&&this.program&&(this.textures.forEach(t=>{this.gl.deleteTexture(t)}),this.textures.clear(),this.gl.deleteProgram(this.program),this.program=null,this.gl.bindBuffer(this.gl.ARRAY_BUFFER,null),this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,null),this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,null),this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,null),this.gl.getError()),this.resizeObserver&&(this.resizeObserver.disconnect(),this.resizeObserver=null),this.intersectionObserver&&(this.intersectionObserver.disconnect(),this.intersectionObserver=null),visualViewport?.removeEventListener("resize",this.handleVisualViewportChange),this.ownerDocument.removeEventListener("visibilitychange",this.handleDocumentVisibilityChange),this.uniformLocations={},this.canvasElement.remove(),delete this.parentElement.paperShaderMount});if(t?.nodeType===1)this.parentElement=t;else throw new Error("Paper Shaders: parent element must be an HTMLElement");if(this.ownerDocument=t.ownerDocument,!this.ownerDocument.querySelector("style[data-paper-shader]")){let u=this.ownerDocument.createElement("style");u.innerHTML=RM,u.setAttribute("data-paper-shader",""),this.ownerDocument.head.prepend(u)}let d=this.ownerDocument.createElement("canvas");this.canvasElement=d,this.parentElement.prepend(d),this.fragmentShader=e,this.providedUniforms=i,this.mipmaps=c,this.currentFrame=a,this.minPixelRatio=o,this.maxPixelCount=l;let h=d.getContext("webgl2",r);if(!h)throw new Error("Paper Shaders: WebGL is not supported in this browser");this.gl=h,this.initProgram(),this.setupPositionAttribute(),this.setupUniforms(),this.setUniformValues(this.providedUniforms),this.setupResizeObserver(),visualViewport?.addEventListener("resize",this.handleVisualViewportChange),this.setupIntersectionObserver(),this.setSpeed(s),this.parentElement.setAttribute("data-paper-shader",""),this.parentElement.paperShaderMount=this,this.ownerDocument.addEventListener("visibilitychange",this.handleDocumentVisibilityChange)}};function lg(n,t,e){let i=n.createShader(t);return i?(n.shaderSource(i,e),n.compileShader(i),n.getShaderParameter(i,n.COMPILE_STATUS)?i:(console.error("An error occurred compiling the shaders: "+n.getShaderInfoLog(i)),n.deleteShader(i),null)):null}function CM(n,t,e){let i=n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT),r=i?i.precision:null;r&&r<23&&(t=t.replace(/precision\s+(lowp|mediump)\s+float;/g,"precision highp float;"),e=e.replace(/precision\s+(lowp|mediump)\s+float/g,"precision highp float").replace(/\b(uniform|varying|attribute)\s+(lowp|mediump)\s+(\w+)/g,"$1 highp $3"));let s=lg(n,n.VERTEX_SHADER,t),a=lg(n,n.FRAGMENT_SHADER,e);if(!s||!a)return null;let o=n.createProgram();return o?(n.attachShader(o,s),n.attachShader(o,a),n.linkProgram(o),n.getProgramParameter(o,n.LINK_STATUS)?(n.detachShader(o,s),n.detachShader(o,a),n.deleteShader(s),n.deleteShader(a),o):(console.error("Unable to initialize the shader program: "+n.getProgramInfoLog(o)),n.deleteProgram(o),n.deleteShader(s),n.deleteShader(a),null)):null}var RM=`@layer paper-shaders {
  :where([data-paper-shader]) {
    isolation: isolate;
    position: relative;

    & canvas {
      contain: strict;
      display: block;
      position: absolute;
      inset: 0;
      z-index: -1;
      width: 100%;
      height: 100%;
      border-radius: inherit;
      corner-shape: inherit;
    }
  }
}`;function PM(){let n=navigator.userAgent.toLowerCase();return n.includes("safari")&&!n.includes("chrome")&&!n.includes("android")}function IM(n){let t=visualViewport?.scale??1,e=visualViewport?.width??window.innerWidth,i=window.innerWidth-n.documentElement.clientWidth,r=t*e+i,s=outerWidth/r,a=Math.round(100*s);return a%5===0?a/100:a===33?1/3:a===67?2/3:a===133?4/3:s}var Rh={none:0,contain:1,cover:2};var cg=`
#define TWO_PI 6.28318530718
#define PI 3.14159265358979323846
`,dg=`
vec2 rotate(vec2 uv, float th) {
  return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
}
`;var ug=`
  color += 1. / 256. * (fract(sin(dot(.014 * gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453123) - .5);
`,hg=`
vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
    -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
    + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy),
      dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
`;var Ka=`#version 300 es
precision mediump float;

uniform sampler2D u_image;

uniform vec2 u_resolution;
uniform float u_time;

uniform vec4 u_colorBack;
uniform vec4 u_colorTint;

uniform float u_softness;
uniform float u_repetition;
uniform float u_shiftRed;
uniform float u_shiftBlue;
uniform float u_distortion;
uniform float u_contour;
uniform float u_angle;

uniform float u_shape;
uniform bool u_isImage;

in vec2 v_objectUV;
in vec2 v_responsiveUV;
in vec2 v_responsiveBoxGivenSize;
in vec2 v_imageUV;

out vec4 fragColor;

${cg}
${dg}
${hg}

float getColorChanges(float c1, float c2, float stripe_p, vec3 w, float blur, float bump, float tint) {

  float ch = mix(c2, c1, smoothstep(.0, 2. * blur, stripe_p));

  float border = w[0];
  ch = mix(ch, c2, smoothstep(border, border + 2. * blur, stripe_p));

  if (u_isImage == true) {
    bump = smoothstep(.2, .8, bump);
  }
  border = w[0] + .4 * (1. - bump) * w[1];
  ch = mix(ch, c1, smoothstep(border, border + 2. * blur, stripe_p));

  border = w[0] + .5 * (1. - bump) * w[1];
  ch = mix(ch, c2, smoothstep(border, border + 2. * blur, stripe_p));

  border = w[0] + w[1];
  ch = mix(ch, c1, smoothstep(border, border + 2. * blur, stripe_p));

  float gradient_t = (stripe_p - w[0] - w[1]) / w[2];
  float gradient = mix(c1, c2, smoothstep(0., 1., gradient_t));
  ch = mix(ch, gradient, smoothstep(border, border + .5 * blur, stripe_p));

  // Tint color is applied with color burn blending
  ch = mix(ch, 1. - min(1., (1. - ch) / max(tint, 0.0001)), u_colorTint.a);
  return ch;
}

float getImgFrame(vec2 uv, float th) {
  float frame = 1.;
  frame *= smoothstep(0., th, uv.y);
  frame *= 1.0 - smoothstep(1. - th, 1., uv.y);
  frame *= smoothstep(0., th, uv.x);
  frame *= 1.0 - smoothstep(1. - th, 1., uv.x);
  return frame;
}

float blurEdge3x3(sampler2D tex, vec2 uv, vec2 dudx, vec2 dudy, float radius, float centerSample) {
  vec2 texel = 1.0 / vec2(textureSize(tex, 0));
  vec2 r = radius * texel;

  float w1 = 1.0, w2 = 2.0, w4 = 4.0;
  float norm = 16.0;
  float sum = w4 * centerSample;

  sum += w2 * textureGrad(tex, uv + vec2(0.0, -r.y), dudx, dudy).r;
  sum += w2 * textureGrad(tex, uv + vec2(0.0, r.y), dudx, dudy).r;
  sum += w2 * textureGrad(tex, uv + vec2(-r.x, 0.0), dudx, dudy).r;
  sum += w2 * textureGrad(tex, uv + vec2(r.x, 0.0), dudx, dudy).r;

  sum += w1 * textureGrad(tex, uv + vec2(-r.x, -r.y), dudx, dudy).r;
  sum += w1 * textureGrad(tex, uv + vec2(r.x, -r.y), dudx, dudy).r;
  sum += w1 * textureGrad(tex, uv + vec2(-r.x, r.y), dudx, dudy).r;
  sum += w1 * textureGrad(tex, uv + vec2(r.x, r.y), dudx, dudy).r;

  return sum / norm;
}

float lst(float edge0, float edge1, float x) {
  return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
}

void main() {

  const float firstFrameOffset = 2.8;
  float t = .3 * (u_time + firstFrameOffset);

  vec2 uv = v_imageUV;
  vec2 dudx = dFdx(v_imageUV);
  vec2 dudy = dFdy(v_imageUV);
  vec4 img = textureGrad(u_image, uv, dudx, dudy);

  if (u_isImage == false) {
    uv = v_objectUV + .5;
    uv.y = 1. - uv.y;
  }

  float cycleWidth = u_repetition;
  float edge = 0.;
  float contOffset = 1.;

  vec2 rotatedUV = uv - vec2(.5);
  float angle = (-u_angle + 70.) * PI / 180.;
  float cosA = cos(angle);
  float sinA = sin(angle);
  rotatedUV = vec2(
  rotatedUV.x * cosA - rotatedUV.y * sinA,
  rotatedUV.x * sinA + rotatedUV.y * cosA
  ) + vec2(.5);

  // u_contour is applied in 2 separate ranges:
  // - 0 to .4 sets the edge hardness, saturated above .4 (both branches below)
  // - .5 to 1 warps the stripes direction along the edges, inactive below .5 (see u_contour range 2)
  if (u_isImage == true) {
    float edgeRaw = img.r;
    edge = blurEdge3x3(u_image, uv, dudx, dudy, 6., edgeRaw);
    edge = pow(edge, 1.6);
    edge *= mix(0.0, 1.0, smoothstep(0.0, 0.4, u_contour));
  } else {
    if (u_shape < 1.) {
      // full-fill on canvas
      vec2 borderUV = v_responsiveUV + .5;
      float ratio = v_responsiveBoxGivenSize.x / v_responsiveBoxGivenSize.y;
      vec2 mask = min(borderUV, 1. - borderUV);
      vec2 pixel_thickness = min(250. / v_responsiveBoxGivenSize, vec2(.5));
      float maskX = smoothstep(0.0, pixel_thickness.x, mask.x);
      float maskY = smoothstep(0.0, pixel_thickness.y, mask.y);
      maskX = pow(maskX, .25);
      maskY = pow(maskY, .25);
      edge = clamp(1. - maskX * maskY, 0., 1.);

      uv = v_responsiveUV;
      if (ratio > 1.) {
        uv.y /= ratio;
      } else {
        uv.x *= ratio;
      }
      uv += .5;
      uv.y = 1. - uv.y;

      cycleWidth *= 2.;
      contOffset = 1.5;

    } else if (u_shape < 2.) {
      // circle
      vec2 shapeUV = uv - .5;
      shapeUV *= .67;
      edge = pow(clamp(3. * length(shapeUV), 0., 1.), 18.);
    } else if (u_shape < 3.) {
      // daisy
      vec2 shapeUV = uv - .5;
      shapeUV *= 1.68;

      float r = length(shapeUV) * 2.;
      float a = atan(shapeUV.y, shapeUV.x) + .2;
      r *= (1. + .05 * sin(3. * a + 2. * t));
      float f = abs(cos(a * 3.));
      edge = smoothstep(f, f + .7, r);
      edge *= edge;

      uv *= .8;
      cycleWidth *= 1.6;

    } else if (u_shape < 4.) {
      // diamond
      vec2 shapeUV = uv - .5;
      shapeUV = rotate(shapeUV, .25 * PI);
      shapeUV *= 1.42;
      shapeUV += .5;
      vec2 mask = min(shapeUV, 1. - shapeUV);
      vec2 pixel_thickness = vec2(.15);
      float maskX = smoothstep(0.0, pixel_thickness.x, mask.x);
      float maskY = smoothstep(0.0, pixel_thickness.y, mask.y);
      maskX = pow(maskX, .25);
      maskY = pow(maskY, .25);
      edge = clamp(1. - maskX * maskY, 0., 1.);
    } else if (u_shape < 5.) {
      // metaballs
      vec2 shapeUV = uv - .5;
      shapeUV *= 1.3;
      edge = 0.;
      for (int i = 0; i < 5; i++) {
        float fi = float(i);
        float speed = 1.5 + 2./3. * sin(fi * 12.345);
        float angle = -fi * 1.5;
        vec2 dir1 = vec2(cos(angle), sin(angle));
        vec2 dir2 = vec2(cos(angle + 1.57), sin(angle + 1.));
        vec2 traj = .4 * (dir1 * sin(t * speed + fi * 1.23) + dir2 * cos(t * (speed * 0.7) + fi * 2.17));
        float d = length(shapeUV + traj);
        edge += pow(1.0 - clamp(d, 0.0, 1.0), 4.0);
      }
      edge = 1. - smoothstep(.65, .9, edge);
      edge = pow(edge, 4.);
    }

    edge = mix(smoothstep(.9 - 2. * fwidth(edge), .9, edge), edge, smoothstep(0.0, 0.4, u_contour));

  }

  float opacity = 0.;
  if (u_isImage == true) {
    opacity = img.g;
    float frame = getImgFrame(v_imageUV, 0.);
    opacity *= frame;
  } else {
    opacity = 1. - smoothstep(.9 - 2. * fwidth(edge), .9, edge);
    if (u_shape < 2.) {
      edge = 1.2 * edge;
    } else if (u_shape < 5.) {
      edge = 1.8 * pow(edge, 1.5);
    }
  }

  float diagBLtoTR = rotatedUV.x - rotatedUV.y;
  float diagTLtoBR = rotatedUV.x + rotatedUV.y;

  vec3 color = vec3(0.);
  vec3 color1 = vec3(.98, 0.98, 1.);
  vec3 color2 = vec3(.1, .1, .1 + .1 * smoothstep(.7, 1.3, diagTLtoBR));

  vec2 grad_uv = uv - .5;

  float dist = length(grad_uv + vec2(0., .2 * diagBLtoTR));
  grad_uv = rotate(grad_uv, (.25 - .2 * diagBLtoTR) * PI);
  float direction = grad_uv.x;

  float bump = pow(1.8 * dist, 1.2);
  bump = 1. - bump;
  bump *= pow(uv.y, .3);


  float thin_strip_1_ratio = .12 / cycleWidth * (1. - .4 * bump);
  float thin_strip_2_ratio = .07 / cycleWidth * (1. + .4 * bump);
  float wide_strip_ratio = (1. - thin_strip_1_ratio - thin_strip_2_ratio);

  float thin_strip_1_width = cycleWidth * thin_strip_1_ratio;
  float thin_strip_2_width = cycleWidth * thin_strip_2_ratio;

  float noise = snoise(uv - t);

  edge += (1. - edge) * u_distortion * noise;

  direction += diagBLtoTR;
  float contour = 0.;
  direction -= 2. * noise * diagBLtoTR * (smoothstep(0., 1., edge) * (1.0 - smoothstep(0., 1., edge)));
  // u_contour range 2
  direction *= mix(1., 1. - edge, smoothstep(.5, 1., u_contour));
  direction -= 1.7 * edge * smoothstep(.5, 1., u_contour);
  direction += .2 * pow(u_contour, 4.) * (1.0 - smoothstep(0., 1., edge));

  bump *= clamp(pow(uv.y, .1), .3, 1.);
  direction *= (.1 + (1.1 - edge) * bump);

  direction *= (.4 + .6 * (1.0 - smoothstep(.5, 1., edge)));
  direction += .18 * (smoothstep(.1, .2, uv.y) * (1.0 - smoothstep(.2, .4, uv.y)));
  direction += .03 * (smoothstep(.1, .2, 1. - uv.y) * (1.0 - smoothstep(.2, .4, 1. - uv.y)));

  direction *= (.5 + .5 * pow(uv.y, 2.));
  direction *= cycleWidth;
  direction -= t;


  float colorDispersion = (1. - bump);
  colorDispersion = clamp(colorDispersion, 0., 1.);
  float dispersionRed = colorDispersion;
  dispersionRed += .03 * bump * noise;
  dispersionRed += 5. * (smoothstep(-.1, .2, uv.y) * (1.0 - smoothstep(.1, .5, uv.y))) * (smoothstep(.4, .6, bump) * (1.0 - smoothstep(.4, 1., bump)));
  dispersionRed -= diagBLtoTR;

  float dispersionBlue = colorDispersion;
  dispersionBlue *= 1.3;
  dispersionBlue += (smoothstep(0., .4, uv.y) * (1.0 - smoothstep(.1, .8, uv.y))) * (smoothstep(.4, .6, bump) * (1.0 - smoothstep(.4, .8, bump)));
  dispersionBlue -= .2 * edge;

  dispersionRed *= (u_shiftRed / 20.);
  dispersionBlue *= (u_shiftBlue / 20.);

  float blur = 0.;
  float rExtraBlur = 0.;
  float gExtraBlur = 0.;
  if (u_isImage == true) {
    float softness = 0.05 * u_softness;
    blur = softness + .5 * smoothstep(1., 10., u_repetition) * smoothstep(.0, 1., edge);
    float smallCanvasT = 1.0 - smoothstep(100., 500., min(u_resolution.x, u_resolution.y));
    blur += smallCanvasT * smoothstep(.0, 1., edge);
    rExtraBlur = softness * (0.05 + .1 * (u_shiftRed / 20.) * bump);
    gExtraBlur = softness * 0.05 / max(0.001, abs(1. - diagBLtoTR));
  } else {
    blur = u_softness / 15. + .3 * contour;
  }

  vec3 w = vec3(thin_strip_1_width, thin_strip_2_width, wide_strip_ratio);
  w[1] -= .02 * smoothstep(.0, 1., edge + bump);
  float stripe_r = fract(direction + dispersionRed);
  float r = getColorChanges(color1.r, color2.r, stripe_r, w, blur + fwidth(stripe_r) + rExtraBlur, bump, u_colorTint.r);
  float stripe_g = fract(direction);
  float g = getColorChanges(color1.g, color2.g, stripe_g, w, blur + fwidth(stripe_g) + gExtraBlur, bump, u_colorTint.g);
  float stripe_b = fract(direction - dispersionBlue);
  float b = getColorChanges(color1.b, color2.b, stripe_b, w, blur + fwidth(stripe_b), bump, u_colorTint.b);

  color = vec3(r, g, b);
  color *= opacity;

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  color = color + bgColor * (1. - opacity);
  opacity = opacity + u_colorBack.a * (1. - opacity);

  ${ug}

  fragColor = vec4(color, opacity);
}
`;var Ph={none:0,circle:1,daisy:2,diamond:3,metaballs:4};function Dc(n){if(Array.isArray(n))return n.length===4?n:n.length===3?[...n,1]:ks;if(typeof n!="string")return ks;let t,e,i,r=1;if(n.startsWith("#"))[t,e,i,r]=kM(n);else if(n.startsWith("rgb")){let s=LM(n);if(s===null)return ks;[t,e,i,r]=s}else if(n.startsWith("hsl")){let s=DM(n);if(s===null)return ks;[t,e,i,r]=UM(s)}else return console.error("Unsupported color format",n),ks;return[Lc(t,0,1),Lc(e,0,1),Lc(i,0,1),Lc(r,0,1)]}function kM(n){if(n=n.replace(/^#/,""),(n.length===3||n.length===4)&&(n=n.split("").map(s=>s+s).join("")),n.length===6&&(n=n+"ff"),!/^[0-9a-f]{8}$/i.test(n))return console.warn("Invalid hex color"),ks;let t=parseInt(n.slice(0,2),16)/255,e=parseInt(n.slice(2,4),16)/255,i=parseInt(n.slice(4,6),16)/255,r=parseInt(n.slice(6,8),16)/255;return[t,e,i,r]}function LM(n){let t=n.match(/^rgba?\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([0-9.]+))?\s*\)$/i);return t?[parseInt(t[1]??"0")/255,parseInt(t[2]??"0")/255,parseInt(t[3]??"0")/255,t[4]===void 0?1:parseFloat(t[4])]:null}function DM(n){let t=n.match(/^hsla?\s*\(\s*(\d+)\s*,\s*(\d+)%\s*,\s*(\d+)%\s*(?:,\s*([0-9.]+))?\s*\)$/i);return t?[parseInt(t[1]??"0"),parseInt(t[2]??"0"),parseInt(t[3]??"0"),t[4]===void 0?1:parseFloat(t[4])]:null}function UM(n){let[t,e,i,r]=n,s=t/360,a=e/100,o=i/100,l,c,d;if(e===0)l=c=d=o;else{let h=(x,_,m)=>(m<0&&(m+=1),m>1&&(m-=1),m<.16666666666666666?x+(_-x)*6*m:m<.5?_:m<.6666666666666666?x+(_-x)*(.6666666666666666-m)*6:x),u=o<.5?o*(1+a):o+a-o*a,f=2*o-u;l=h(f,u,s+1/3),c=h(f,u,s),d=h(f,u,s-1/3)}return[l,c,d,r]}var Lc=(n,t,e)=>Math.min(Math.max(n,t),e),ks=[.5,.5,.5,1];var Ih="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";function NM(n){let t="      edge = clamp(1. - maskX * maskY, 0., 1.);";if(n.indexOf(t)===-1||!n.includes("uniform float u_shape;"))return null;let i=`${t}
      vec2 floodP = (borderUV - vec2(u_floodX, u_floodY)) * vec2(ratio, 1.);
      float floodA = atan(floodP.y, floodP.x);
      float floodWob = 1. + .07 * sin(3. * floodA + u_time * 1.7) + .05 * sin(5. * floodA - u_time * 2.3) + .05 * snoise(floodP * 2.5 + u_time * .35);
      float floodIn = (u_floodR * floodWob - length(floodP)) / .16;
      edge = max(edge, 1. - clamp(floodIn, 0., 1.));`;return n.replace("uniform float u_shape;",`uniform float u_shape;
uniform float u_floodX;
uniform float u_floodY;
uniform float u_floodR;`).replace(t,i)}function FM(n){let t=[["uniform sampler2D u_image;",`uniform sampler2D u_image;
uniform sampler2D u_image2;
uniform float u_morph;
uniform float u_melt;`],["vec4 img = textureGrad(u_image, uv, dudx, dudy);",`float mt = u_morph;
  float swell = sin(3.14159265 * mt);
  // Flow: the metal's surface drifts like liquid (a slow domain warp of the
  // shapes), a touch at rest and strongly while it changes shape.
  float warpAmp = 0.006 + 0.028 * swell;
  vec2 fuv = uv + warpAmp * vec2(
    sin(uv.y * 6.0 + u_time * 1.3) + 0.5 * sin(uv.y * 11.0 - u_time * 1.7),
    cos(uv.x * 5.5 - u_time * 1.1) + 0.5 * cos(uv.x * 9.0 + u_time * 1.5));
  vec4 imgA = textureGrad(u_image, fuv, dudx, dudy);
  vec4 imgB = textureGrad(u_image2, fuv, dudx, dudy);
  // a fine wobble: a hair of life at rest, and what breaks the shape into
  // blobs as the hero scrolls away
  float wob = sin(uv.x * 8.0 + u_time * 1.3) * sin(uv.y * 6.5 - u_time * 1.05)
            + 0.6 * sin((uv.x - uv.y) * 11.0 + u_time * 1.7)
            + 0.35 * sin(length(uv - 0.5) * 18.0 - u_time * 2.1);
  // the morph's own undulation: slow and large, so mid-transit the metal
  // breathes like a blob instead of rippling
  float wobSlow = sin(uv.x * 4.5 + u_time * 1.1) * sin(uv.y * 3.8 - u_time * 0.9)
                + 0.5 * sin((uv.x + uv.y) * 6.0 + u_time * 1.25);
  // The blue channel is each shape's signed distance field: 0.5 on the
  // outline, more inside, less outside (scripts/liquid-sdf.mjs). Blending two
  // distance fields makes one outline flow continuously into the other.
  float ease = mt * mt * (3.0 - 2.0 * mt);
  float lin = mix(imgA.b, imgB.b, ease);
  // Shapes that barely overlap thin out mid-way in a plain blend, so lean on
  // a smooth union while the metal travels: the goo that bridges them. At
  // rest (a morph of 0 or 1) it's exactly one shape.
  float gooK = 0.08 + 0.06 * swell; // fatter bridges mid-flow, like metaballs
  float gooH = clamp(0.5 + 0.5 * (imgB.b - imgA.b) / gooK, 0.0, 1.0);
  float goo = mix(imgA.b, imgB.b, gooH) + gooK * gooH * (1.0 - gooH);
  float blend = mix(lin, mix(goo, lin, ease), 0.5 * swell);
  // Metaballs: while the metal changes, droplets bud off it, orbit and fold
  // back in (a smooth union with the shape). At rest they vanish entirely.
  float drops = 0.0;
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float a = u_time * (0.9 + 0.35 * fi) + fi * 2.1;
    float orbit = 0.2 + 0.07 * sin(u_time * 0.7 + fi * 1.7);
    vec2 c = vec2(0.5) + orbit * vec2(cos(a), sin(a * 1.3));
    float r = (0.045 + 0.015 * sin(u_time * 1.9 + fi)) * swell;
    drops = max(drops, 0.48 + (r - length(uv - c)) * 2.67);
  }
  float dk = 0.001 + 0.12 * swell;
  float dh = clamp(0.5 + 0.5 * (drops - blend) / dk, 0.0, 1.0);
  blend = mix(blend, drops, dh) + dk * dh * (1.0 - dh);
  // a slow undulation mid-travel; u_melt erodes the shape into wobbling
  // blobs as the hero scrolls away
  // The metal breathes: a slow undulation that never stops (so even at rest
  // it reads as liquid, not a sticker), swelling while it flows between
  // shapes. u_melt erodes it into wobbling blobs as the hero scrolls away.
  float field = blend + wob * (0.004 + 0.08 * u_melt) + wobSlow * (0.018 + 0.03 * swell) - u_melt * 0.12;
  float aa = max(fwidth(field), 0.002) * 1.2;
  float flowing = smoothstep(0.5 - aa, 0.5 + aa, field);
  // Mid-morph the rim comes from the live outline, so the chrome follows the
  // moving shape instead of painting old edges onto new metal (the pale
  // patches). At rest it's Paper's own rim, so each shape looks as designed.
  float liveRim = clamp(1.0 - (field - 0.5) * 4.0, 0.0, 1.0);
  float rimMix = smoothstep(0.0, 0.35, swell);
  vec4 img = vec4(mix(mix(imgA.r, imgB.r, mt), liveRim, rimMix), flowing, 0.0, 1.0);`],["edge = blurEdge3x3(u_image, uv, dudx, dudy, 6., edgeRaw);","edge = mix(mix(blurEdge3x3(u_image, fuv, dudx, dudy, 6., edgeRaw), blurEdge3x3(u_image2, fuv, dudx, dudy, 6., edgeRaw), u_morph), liveRim, rimMix);"]],e=n;for(let[i,r]of t){if(!e.includes(i))return null;e=e.replace(i,r)}return e}function kh(n){let t=new Image;return t.crossOrigin="anonymous",t.src=n,t.decode().then(()=>t)}async function fg(n,t={}){let e=window.matchMedia("(prefers-reduced-motion: reduce)").matches,i=t.image&&t.image2?FM(Ka):null,r=t.flood&&!t.image?NM(Ka):null,[s,a]=await Promise.all([kh(t.image??Ih),i?kh(t.image2):null]),o={u_colorBack:Dc(t.colorBack??"#ffffff"),u_colorTint:Dc(t.colorTint??"#ffffff"),u_image:s,u_isImage:!!t.image,u_shape:Ph[t.shape??"metaballs"],u_repetition:t.repetition??2,u_softness:t.softness??.1,u_shiftRed:t.shiftRed??.3,u_shiftBlue:t.shiftBlue??.3,u_distortion:t.distortion??.07,u_contour:t.contour??.4,u_angle:t.angle??70,u_fit:Rh.contain,u_scale:t.scale??.6,u_rotation:0,u_offsetX:0,u_offsetY:0,u_originX:.5,u_originY:.5,u_worldWidth:0,u_worldHeight:0};r&&Object.assign(o,{u_floodX:.5,u_floodY:.5,u_floodR:0}),i&&a&&(o.u_image2=a,o.u_morph=t.initialMorph??0,o.u_melt=0);let l=new Za(n,i??r??Ka,o,void 0,e?0:t.speed??1,2400,1,1280*1280),c={v:t.initialMorph??0},d=()=>l.setUniforms({u_morph:c.v}),h=(v,b)=>fr.to(c,{v,duration:b,ease:"power3.inOut",onUpdate:d,overwrite:!0}),u=new Map,f=v=>(u.has(v)||u.set(v,kh(v).catch(b=>(u.delete(v),Promise.reject(b)))),u.get(v)),x=null,_=!1,m=()=>{_=!1,x?.kill(),x=null},p=t.sequence??[t.image,t.image2].filter(v=>!!v),M=(v=0)=>{if(!i||e||_||p.length<2)return;_=!0;let b=t.morph?.holdA??1,E=t.morph?.holdB??.6,A=t.morph?.travel??.75,g=v,y=()=>{let T=(g+1)%p.length,R=f(p[T]);x=fr.delayedCall(g===0?b:E,async()=>{let I=await R.catch(()=>null);if(!_)return;if(!I)return g=T,y();let L=c.v<.5;l.setUniforms(L?{u_image2:I}:{u_image:I}),x=h(L?1:0,A).eventCallback("onComplete",()=>(g=T,y()))})};y()};t.autoMorph!==!1&&M();let w={};return{mount:l,startLoop:M,morphTo(v,b=2,E="sine.inOut"){return m(),fr.to(c,{v,duration:b,ease:E,onUpdate:d,overwrite:!0})},async formInto(v,b=.6,E="power3.inOut"){m();let A=await f(v).catch(()=>null);if(!A||!i)return;let g=c.v<.5;return l.setUniforms(g?{u_image2:A}:{u_image:A}),fr.to(c,{v:g?1:0,duration:b,ease:E,onUpdate:d,overwrite:!0})},setMorph(v){m(),fr.killTweensOf(c),c.v=v,d()},indexOf:v=>p.indexOf(v),tweenLook(v,b=2,E="sine.inOut"){let A={repetition:t.repetition??2,softness:t.softness??.1,distortion:t.distortion??.07,scale:t.scale??.6,...w};return Object.assign(w,A),fr.to(w,{...v,duration:b,ease:E,onUpdate:()=>l.setUniforms({u_repetition:w.repetition,u_softness:w.softness,u_distortion:w.distortion,u_scale:w.scale})})},setLook(v){Object.assign(w,v),l.setUniforms({...v.repetition!=null&&{u_repetition:v.repetition},...v.softness!=null&&{u_softness:v.softness},...v.distortion!=null&&{u_distortion:v.distortion},...v.scale!=null&&{u_scale:v.scale}})},setFlood(v,b,E){r&&l.setUniforms({u_floodX:v,u_floodY:b,u_floodR:E})},setMelt(v){i&&l.setUniforms({u_melt:v})},dispose(){m(),l.dispose()}}}var Lh=Math.PI*2,Uc=723725;function Nc(n,t,e){let[i,r,s]=n,a=s*Math.sqrt(Math.max(0,1-(t/i)**2-(e/r)**2)),o=new O(t,e,a),l=new O(t/(i*i),e/(r*r),a/(s*s)).normalize();return{p:o,n:l}}function Qe(n=0,t=120,e=14){return{value:n,velocity:0,target:n,stiffness:t,damping:e}}function yi(n,t){let e=(n.target-n.value)*n.stiffness-n.velocity*n.damping;return n.velocity+=e*t,n.value+=n.velocity*t,n.value}function pg(n){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),i=e.createRadialGradient(64,64,0,64,64,64);return n.forEach(([r,s])=>i.addColorStop(r,s)),e.fillStyle=i,e.fillRect(0,0,128,128),new Mr(t)}function mg(n,{shadow:t=!0,cue:e=()=>{},clock:i=null,metal:r=null}={}){let s=!i&&matchMedia("(prefers-reduced-motion: reduce)").matches,a=i?i.now:()=>performance.now(),o=i?i.random:Math.random,l=i?i.after:($,J)=>setTimeout($,J),c=new fc({antialias:!0,alpha:!0});c.setPixelRatio(Math.min(devicePixelRatio,2)),c.localClippingEnabled=!0,n.appendChild(c.domElement);let d=new ca,h=new ri(28,1,.1,50);h.position.set(0,0,6.2),h.lookAt(0,0,0);let u=document.createElement("div");Object.assign(u.style,{position:"absolute",left:"0",top:"0",width:"256px",height:"256px",opacity:"0",pointerEvents:"none"}),getComputedStyle(n).position==="static"&&(n.style.position="relative"),n.appendChild(u);let f=document.createElement("canvas");f.width=1024,f.height=512;let x=f.getContext("2d"),_=x.createLinearGradient(0,0,0,512);_.addColorStop(0,"#ffffff"),_.addColorStop(.5,"#9aa0aa"),_.addColorStop(1,"#f2f3f6"),x.fillStyle=_,x.fillRect(0,0,1024,512);let m=new Mr(f);m.colorSpace=pi,m.generateMipmaps=!1,m.minFilter=Ve;let p=new gi({uniforms:{world:{value:m},tint:{value:new le(1,1,1)},lift:{value:.2}},vertexShader:`
			varying vec3 vNormal;
			varying vec3 vPos;
			void main() {
				vec4 wp = modelMatrix * vec4(position, 1.0);
				vPos = wp.xyz;
				vNormal = normalize(mat3(transpose(inverse(modelMatrix))) * normal); // the head is scaled unevenly
				gl_Position = projectionMatrix * viewMatrix * wp;
			}`,fragmentShader:`
			uniform sampler2D world;
			uniform vec3 tint;
			uniform float lift;
			varying vec3 vNormal;
			varying vec3 vPos;
			void main() {
				vec3 n = normalize(vNormal);
				vec3 v = normalize(vPos - cameraPosition);
				vec3 r = reflect(v, n);
				// the world is a 2:1 panorama: longitude across, latitude up
				vec2 uv = vec2(atan(r.z, r.x) * 0.15915494 + 0.5, asin(clamp(r.y, -1.0, 1.0)) * 0.31830989 + 0.5);
				vec3 col = texture2D(world, uv).rgb;
				// a little shade toward the rim, so the form reads
				col *= 0.9 + 0.1 * pow(max(dot(n, -v), 0.0), 0.6);
				col = (col * (1.0 - lift) + lift) * tint; // the darks lifted: bright chrome, not gunmetal
				gl_FragColor = vec4(col, 1.0);
				#include <colorspace_fragment>
			}`}),M=null,w=null,v=1,b=null,E=new Promise($=>b=$),A=!1;(r?Promise.resolve(r):fg(u,{shape:"none",colorBack:"#ffffff",colorTint:"#ffffff",scale:1.3,repetition:2.2,softness:.14,shiftRed:.35,shiftBlue:.35,distortion:.09,contour:.6,angle:70,speed:0,autoMorph:!1})).then($=>{M=$,w=r?r.canvas:u.querySelector("canvas"),s&&re()}).catch($=>(console.warn("liquid metal:",$),b?.()));let g=[1.2,1,1.05],y=new Ae;d.add(y);let T=new Ae;y.add(T);let R=new Zt(new Wi(1,128,96),p);R.scale.set(...g),T.add(R);let I=new Ae;T.add(I);let L=new Oe({color:Uc}),P=.175,D=new Wi(P,32,24),V=[-.36,.36].map($=>{let{p:J,n:at}=Nc(g,$,-.28),ut=new Ae;ut.position.copy(J.multiplyScalar(.985)),ut.lookAt(ut.position.clone().add(at)),ut.scale.set(1,1.36,.5);let pt=new bi,Vt=new Ae,ue=new Zt(D,new Oe({color:Uc,clippingPlanes:[pt]})),pe=new Oe({color:16777215,clippingPlanes:[pt]}),me=new Zt(new Wi(P*.34,16,12),pe);me.position.set(P*.3,P*.34,P*.86);let ee=new Zt(new Wi(P*.14,12,8),pe);return ee.position.set(-P*.3,-P*.36,P*.9),Vt.add(ue,me,ee),ut.add(Vt),I.add(ut),{socket:ut,ball:Vt,plane:pt,glint:me,sparkle:ee}}),B=new bi(new O(0,-1,0),0),K=Nc(g,0,-.56),G=new Ae;G.position.copy(K.p.multiplyScalar(1.004)),G.lookAt(G.position.clone().add(K.n)),I.add(G);let Z=Math.PI*.8,nt=new Zt(new wr(.17,.036,12,32,Z),L);nt.rotation.z=3*Math.PI/2-Z/2,nt.position.y=.1,G.add(nt);let Mt=.12,wt=new Zt(new Wi(Mt,32,20),L);wt.visible=!1,G.add(wt);let lt=new Zt(new Wi(Mt,24,16),new Oe({color:12865631}));lt.visible=!1,G.add(lt);let gt=new Oe({color:Uc}),Rt=p,H=new Ae;{let $=new Zt(new Hi(.36,.4,.38,40),gt);$.position.y=.21;let J=new Zt(new Hi(.407,.407,.09,40),Rt);J.position.y=.08;let at=new Zt(new Hi(.66,.66,.045,48),gt);H.add($,J,at)}H.visible=!1,T.add(H);let et=(()=>{let $=document.createElement("canvas");$.width=128,$.height=160;let J=$.getContext("2d");J.fillStyle="#ffffff",J.fillRect(0,0,128,160),J.fillStyle="#b9b9b3";for(let at=24,ut=0;at<146;at+=15,ut++)J.fillRect(16,at,96-ut%3*18,5);return new Mr($)})(),ft=new Ae,qt=new Cn(.44,.56);qt.translate(.22,0,0);let rt=new Oe({map:et,side:Li}),At=new Zt(qt,rt),te=new Zt(qt,rt),$t=new Zt(new en(.04,.58,.04),gt);ft.add(At,te,$t),ft.position.set(0,-.72,1.32),ft.rotation.x=-.45,ft.visible=!1,y.add(ft);let zt=new Ae;{let $=new Zt(new en(.36,.7,.05),gt),J=new Zt(new Zn(.05,24),new Oe({color:5987168}));J.position.set(-.09,.25,.026),zt.add($,J)}let Kt=new Zt(new Cn(1,1),new Oe({map:pg([[0,"rgba(255,255,255,1)"],[.35,"rgba(255,255,255,0.8)"],[1,"rgba(255,255,255,0)"]]),transparent:!0,depthWrite:!1}));Kt.position.set(-.09,.25,.05),Kt.visible=!1,zt.add(Kt),zt.position.set(.86,.2,1.18),zt.rotation.y=.85,zt.visible=!1,y.add(zt);let Ft=new Ae,fe=new Ae;{let $=new Zt(new Hi(.27,.22,.035,40),Rt),J=new Zt(new Hi(.15,.105,.2,32),gt);J.position.y=.1;let at=new Zt(new Zn(.135,32),new Oe({color:9067059}));at.rotation.x=-Math.PI/2,at.position.y=.19;let ut=new Zt(new wr(.06,.02,10,20,Math.PI*1.3),gt);ut.position.set(.15,.11,0),ut.rotation.z=-Math.PI*.65,fe.add(J,at,ut),Ft.add($,fe)}Ft.position.set(.62,-.86,1.2),Ft.rotation.x=.28,Ft.visible=!1,y.add(Ft);let Ee=new Ae;{let $=H.clone();$.visible=!0,$.position.y=.93,$.rotation.z=-.1;let J=new Ae,at=new ma(.15,.3,4),ut=new Zt(at,gt);ut.rotation.z=-Math.PI/2,ut.position.x=-.15;let pt=new Zt(at,gt);pt.rotation.z=Math.PI/2,pt.position.x=.15;let Vt=new Zt(new Wi(.07,16,12),gt);J.add(ut,pt,Vt),J.position.set(0,-1.06,.38),Ee.add($,J)}let be=new Ae,ae=new Ae;{let $=new Oe({color:1315862}),J=new Oe({color:5592414});for(let pt of[-.37,.37]){let{p:Vt,n:ue}=Nc(g,pt,-.27),pe=new Zt(new Zn(.27,40),$);pe.position.copy(Vt).add(ue.clone().multiplyScalar(.1)),pe.lookAt(pe.position.clone().add(ue));let me=new Zt(new Zn(.065,20),J);me.position.set(.09,.1,.005),pe.add(me),be.add(pe)}let at=new Zt(new en(.24,.04,.04),$);at.position.copy(Nc(g,0,-.2).p).add(new O(0,0,.1));let ut=new Zt(new wr(1,.055,12,64,Math.PI),gt);ut.scale.set(1.3,1.12,1),be.add(at),ae.add(ut);for(let pt of[-1,1]){let Vt=new Zt(new Hi(.3,.3,.22,36),Rt);Vt.rotation.z=Math.PI/2,Vt.position.x=pt*1.27,ae.add(Vt)}}let Se=new Ae;{let $=new Oe({color:15909424}),J=new Zt(new Wi(.95,40,20,0,Math.PI*2,0,Math.PI/2),$);J.scale.set(1.04,.78,.98);let at=new Zt(new Hi(1.12,1.12,.045,48),$),ut=new Zt(new en(.16,.12,1.5),new Oe({color:14724636}));ut.position.y=.72,Se.add(J,at,ut),Se.position.y=.45,Se.rotation.z=.06}let F=new Ae;{let[$,J,at]=g,ut=(Gt,Ut,Ye=1.012)=>{let ei=-at*Math.sqrt(Math.max(0,1-(Gt/$)**2-(Ut/J)**2));return new O(Gt,Ut,ei).multiplyScalar(Ye)},pt=(Gt,Ut,Ye=1.012)=>{let ei=Math.sqrt(1-(Ut/J)**2);return new O($*ei*Math.sin(Gt),Ut,-at*ei*Math.cos(Gt)).multiplyScalar(Ye)},Vt=(Gt,Ut)=>new Zt(new _a(new hs(Gt),64,Ut,8,!1),gt),ue=[];for(let Gt=0;Gt<=24;Gt++){let Ut=-Math.PI/2+Gt/24*Math.PI;ue.push(pt(Ut,-.45+.2*Math.sin(Ut)**2))}let pe=[0,.25,.5,.75,1].map(Gt=>ut(0,-.78-Gt*.2)),me=8,ee=[];for(let Gt=0;Gt<me;Gt++){let[Ut,Ye]=[-.45-Gt/me*.33,-.45-(Gt+1)/me*.33],[ei,Nn]=[.2*(1-Gt/me),.2*(1-(Gt+1)/me)],[Bc,so,Fs,Os]=[ut(-ei,Ut,1.008),ut(ei,Ut,1.008),ut(-Nn,Ye,1.008),ut(Nn,Ye,1.008)];ee.push(...Bc.toArray(),...Fs.toArray(),...so.toArray(),...so.toArray(),...Fs.toArray(),...Os.toArray())}let _e=new Ke;_e.setAttribute("position",new ve(ee,3)),F.add(Vt(ue,.026),Vt(pe,.017),new Zt(_e,new Oe({color:Uc,side:Li})))}Ee.visible=be.visible=Se.visible=ae.visible=F.visible=!1,T.add(Ee,be,Se,ae,F);let Ce="none",de=$=>{Ce=$,Ee.visible=$==="dapper",be.visible=ae.visible=$==="cool",Se.visible=$==="build"},k=950,S={t0:-1,to:"none",swapped:!1},z=$=>s?(de($),0):(Object.assign(S,{t0:a(),to:$,swapped:!1}),k),q=new Zt(new Cn(1.9,.55),new Oe({map:pg([[0,"rgba(0,0,0,0.3)"],[1,"rgba(0,0,0,0)"]]),transparent:!0,depthWrite:!1}));q.rotation.x=-Math.PI/2,q.position.y=-1.55,t&&d.add(q);let j={idle:{lid:1,tilt:.05,pitch:-.18,look:[0,.3],pace:1.25},listening:{lid:1,tilt:.16,pitch:-.14,look:[0,.4],pace:1.15},thinking:{lid:.6,tilt:-.08,pitch:-.22,look:[-.35,.6],pace:1.6},talking:{lid:1,tilt:.03,pitch:-.16,look:[0,.3],pace:1.35},sleepy:{lid:-.45,tilt:-.12,pitch:.18,look:[0,0],pace:.55}},dt=j.idle,Q={lid:Qe(dt.lid,120,15),blink:Qe(1,420,26),eyeX:Qe(0,260,24),eyeY:Qe(0,260,24),yaw:Qe(0,46,11),pitch:Qe(0,46,11),tilt:Qe(0,34,6),squash:Qe(0,320,16),lift:Qe(0,120,10),mouth:Qe(0,420,26),lidE:[Qe(.55,160,18),Qe(.55,160,18)],openE:[Qe(1,420,26),Qe(1,420,26)],big:Qe(1,220,14),glint:Qe(1,220,16),smileK:Qe(1,220,15)},it=.06,st={x:0,y:0,active:!1};i||addEventListener("pointermove",$=>{let J=n.getBoundingClientRect();st.x=on.clamp(($.clientX-(J.left+J.width/2))/innerWidth*2,-1,1),st.y=on.clamp(($.clientY-(J.top+J.height*.45))/innerHeight*2,-1,1),st.active=!0});let mt=0,Lt=()=>{Q.squash.velocity-=2.2,mt=a()+650};n.addEventListener("pointerdown",Lt);let yt=()=>{Q.squash.velocity-=1.6,l(()=>{Q.lift.velocity+=2.4,Q.squash.velocity+=2.6},110)},vt={wink:{closed:[!1,!0],smile:1.18,tilt:.1},smug:{lids:[.15,.15],smile:1.28,pitch:-.14,tilt:-.07},skeptic:{lids:[1,.02],smile:.72,tilt:-.17},starry:{big:1.2,glint:1.75,pitch:-.1},surprised:{big:1.24,mouth:.34,pitch:-.12},happy:{closed:[!0,!0],smile:1.3,tilt:.09},shy:{lids:[.45,.45],look:[-.55,.6],smile:1.1,tilt:.15},dizzy:{dizzy:!0,tilt:.12,smile:.85}},Dt=null,Ot=0,Nt=($,J=1500)=>{Dt=vt[$]??null,Ot=a()+J},N={hat:4400,dance:3900,read:5e3,selfie:4e3,espresso:3300,peek:4400},ct={name:null,t0:0,beat:-1,half:-1,phrase:-1,flags:{},beatAt:null},tt=0,ht=0,xt=0,ot=0,It=0,Pt=()=>{H.visible=ft.visible=zt.visible=Kt.visible=Ft.visible=!1,tt=ht=xt=ot=It=0,ae.visible=Ce==="cool",F.visible=!1,ae.scale.setScalar(1),ae.rotation.x=0,be.position.set(0,0,0),be.rotation.x=0,ja()},ye=($,J=null)=>($==="hat"&&Ce!=="none"&&($="dance"),s||!N[$]?0:(Pt(),Object.assign(ct,{name:$,t0:a(),beat:-1,half:-1,phrase:-1,flags:{},beatAt:J}),J?1/0:N[$])),he=()=>{ct.name&&(ct.name=null,Pt())},ti=$=>1+2.4*($-1)**3+1.4*($-1)**2,ci=$=>$*$*(3-2*$),Ci=($,J)=>!ct.flags[$]&&(ct.flags[$]=!0,J()),Br=["bounce","dougie","woah","floss","twerk","takeTheL","headbang"],Ja={bounce:"happy",dougie:"smug",woah:"smug",floss:"starry",twerk:"smug",takeTheL:"smug",headbang:"happy"},Ls={yaw:[46,11],pitch:[46,11],tilt:[34,6]},Fc={yaw:[220,22],pitch:[220,22],tilt:[160,16]},Ds=$=>Object.entries($).forEach(([J,[at,ut]])=>Object.assign(Q[J],{stiffness:at,damping:ut})),ja=()=>Ds(Ls),Zi=$=>1-4*Math.abs(($%1+1)%1-.5);function Us($,J,at){Ds(Fc),ae.visible=!0,ae.scale.setScalar(J<.35?Math.max(.001,ti(J/.35)):1),ae.rotation.x=Ce==="dapper"||Ce==="build"?-.7:0;let ut=Math.floor($/8),pt=Br[(ut%Br.length+Br.length)%Br.length],Vt=$-ut*8,ue=Math.floor(Vt/4)?-1:1,pe=Math.floor($),me=pe!==ct.beat,ee=Math.floor($*2),_e=ee!==ct.half;if(ct.beat=pe,ct.half=ee,ut!==ct.phrase&&(ct.phrase=ut,at>=Ot&&Nt(Ja[pt],1800)),F.visible=!1,pt==="bounce"){me&&(Q.lift.velocity+=1.15,Q.squash.velocity-=.7);let Gt=Math.sin($*Math.PI);tt=Gt*.24,ht=Gt*.16}else if(pt==="dougie"){let Gt=Math.sin($*Math.PI);xt=-.2,ot=Gt*.07,tt=-Gt*.2,ht=Math.sin($*Math.PI+1)*.32,me&&(Q.squash.velocity-=.5)}else if(pt==="woah"){let Gt=Vt%4,Ut=Gt<.12?Gt/.12:Gt<2?1:Math.max(0,1-(Gt-2)/1.2);It=-.1*Ut,tt=.24*Ut*ue,ht=.22*Ut*ue,xt=.12*Ut,me&&Gt<.5&&(Q.squash.velocity-=1.6)}else if(pt==="floss")ot=Zi($/2)*.08,tt=Zi($/2)*.14,ht=-Zi($)*.3,me&&(Q.lift.velocity+=.5);else if(pt==="twerk"){let Gt=Vt<7.25;F.visible=Vt<7.75,It=-.08,ht=Gt?Math.PI:0,xt=Gt?-.16:0,tt=Math.sin($*Math.PI*4)*.08,ot=Math.sin($*Math.PI*2)*.03,_e&&(Q.squash.velocity+=ee%2?1.7:-1.7,Q.lift.velocity+=.35),Gt||Ci(`face-${ut}`,()=>Nt("smug",1500))}else if(pt==="takeTheL"){let Gt=Math.cos($*Math.PI);ot=Gt*.07,tt=Gt*.2,ht=-Gt*.12,me&&(Q.lift.velocity+=1.3,Q.squash.velocity-=.6)}else xt=.3*Math.exp(-($%1)*6)-.14,tt=Math.sin($*Math.PI*.5)*.06,me&&(Q.squash.velocity-=.6)}function Qa($){if(tt=ht=xt=ot=It=0,!ct.name)return;let J=($-ct.t0)/1e3,at=N[ct.name]/1e3;if(J>=at&&!ct.beatAt)return he();if(ct.name==="hat")if(H.visible=!0,J<.42){let ut=(J/.42)**2;H.position.y=1.9+(.93-1.9)*ut,H.rotation.z=.5-.62*ut,H.scale.setScalar(1)}else if(J<at-.55)Ci("land",()=>(Q.squash.velocity-=1.9,Nt("smug",(at-1)*1e3))),H.position.y=.93,H.rotation.z=-.12+Math.sin((J-.42)*9)*Math.exp(-(J-.42)*5)*.12,tt=-.12;else{let ut=(J-(at-.55))/.55;Ci("off",()=>Q.lift.velocity+=1.1),H.position.y=.93+ut*ut*1.6,H.rotation.z=-.12+ut*2.6,H.scale.setScalar(1-ut*.5)}else if(ct.name==="dance"&&ct.beatAt)Us(ct.beatAt(),J,$);else if(ct.name==="dance"){Ci("start",()=>Nt("happy",N.dance-300));let ut=J/.48,pt=Math.floor(ut);pt!==ct.beat&&(ct.beat=pt,Q.lift.velocity+=1.15,Q.squash.velocity-=.7);let Vt=Math.sin(ut*Math.PI);tt=Vt*.24,ht=Vt*.16}else if(ct.name==="read"){ft.visible=!0;let ut=J<.35?ti(J/.35):1,pt=J>at-.85?Math.min(1,(J-(at-.85))/.2):0,Vt=J>at-.4?(J-(at-.4))/.4:0;ft.scale.setScalar(Math.max(.001,ut*(1-Vt)));let ue=.42+pt*(Math.PI/2-.42);te.rotation.y=ue,At.rotation.y=Math.PI-ue,J<at-1.5?di(-.42+J*.85%1*.84,.95,200):(di(0,-.08,200),Ci("huh",()=>Nt("skeptic",1100)))}else if(ct.name==="selfie"){zt.visible=!0;let ut=J<.3?ti(J/.3):1,pt=J>at-.4?(J-(at-.4))/.4:0;zt.scale.setScalar(Math.max(.001,ut*(1-pt))),J>.3&&J<2.6?di(.9,-.3,200):J>=2.6&&di(0,0,200),J>.95&&Ci("pose",()=>Nt("wink",900));let Vt=J-1.6;Kt.visible=Vt>0&&Vt<.32,Kt.visible&&(Kt.scale.setScalar(.3+Vt*7),Kt.material.opacity=1-Vt/.32),J>1.95&&Ci("grin",()=>(Nt("happy",1300),Q.squash.velocity+=.8))}else if(ct.name==="espresso"){Ft.visible=!0;let ut=J<.3?ti(J/.3):1,pt=J>at-.4?(J-(at-.4))/.4:0;Ft.scale.setScalar(Math.max(.001,ut*(1-pt)));let Vt=J<.35?0:J<.8?ci((J-.35)/.45):J<1.65?1:J<2.05?1-ci((J-1.65)/.4):0,ue=J>.8&&J<1.65;J>1.98&&Ci("clink",()=>e("clink")),fe.position.set(-.52*Vt,.34*Vt,.12*Vt),fe.rotation.x=-Vt*(.75+(ue?Math.sin((J-.8)*6)*.08:0)),fe.rotation.z=Vt*.25,J<.35?di(.5,.75,200):J<.8?di(.1,.25,200):ue?(Ci("sip",()=>(Nt("happy",850),e("sip"))),di(.05,.1,200)):J<2.05?di(.4,.6,200):(di(0,-.05,200),Ci("kick",()=>(Nt("starry",1100),Q.lift.velocity+=1.7,Q.squash.velocity+=1.1)))}else if(ct.name==="peek"){Ce!=="cool"&&de("cool");let ut=J<.2?0:J<.62?ci((J-.2)/.42):J<at-.5?1:1-ci((J-(at-.5))/.5);be.position.y=-.17*ut,be.position.z=.04*ut,be.rotation.x=.12*ut,xt=.08*ut,J>.5&&di(0,-.6,200),J>.9&&Ci("wink",()=>(Nt("wink",1400),Q.squash.velocity+=.9))}}let Ns=!1,zr=$=>Ns=$,to=()=>Q.squash.velocity-=1.5,Un=0,eo=()=>{Q.squash.velocity+=.9,Un=a()+260},io=()=>Q.mouth.velocity+=15+o()*5,no=0,Oc=$=>no=Math.max(0,Math.min(1,$)),ro=0,Vr={x:0,y:0},di=($,J,at=1200)=>{Vr.x=$,Vr.y=J,ro=a()+at},C=a()+5e3,U=0,Y=0,W=0,X=$=>{let J=o();J<.35?di((o()-.5)*1.4,(o()-.4)*.6,900+o()*700):J<.6?(Y=(o()<.5?-1:1)*.13,U=$+1400):J<.75?(Jt=$+120,l(()=>Jt=a()+120,260)):J<.84?W=$+700:J<.93?Nt("wink",650):Nt("skeptic",1100)},bt=scrollY,Et=0,_t=null,Ct=($,J)=>_t={x:$,y:J},kt=a()+2500,Jt=0,ie=new Sa,Tt=0;function re($,J,at=!0){let ut=0;J!=null?ut=J:i||(ie.update($),ut=Math.min(ie.getDelta(),1/30)),Tt+=ut*dt.pace;let pt=a();at&&M&&w?.width&&(M.mount.setFrame(Tt*1e3*v),x.drawImage(w,0,0,512,512),x.save(),x.translate(1024,0),x.scale(-1,1),x.drawImage(w,0,0,512,512),x.restore(),m.needsUpdate=!0,A=!0);let Vt=scrollY-bt;bt=scrollY,Et+=(Vt/Math.max(ut,1/120)-Et)*.18;let ue=_t?on.clamp(_t.x/1400,-1,1):0,pe=_t?on.clamp(_t.y/1400,-1,1):on.clamp(Et/2400,-1,1),me=Math.hypot(ue,pe)>.06,ee=pt<ro,_e=ee?Vr.x:me?ue*1.6:st.active?st.x:0,Gt=ee?Vr.y:me?pe*.9:st.active?st.y*.6:0;dt===j.idle&&!ee&&!me&&Math.abs(pe)<.05&&pt>C&&(C=pt+4e3+o()*5e3,X(pt)),Qa(pt);let Ut=pt<Ot?Dt:null,Ye=(Ut?.look?.[0]??0)*.12+(Ut?.dizzy?Math.cos(Tt*7.5)*.1:0),ei=(Ut?.look?.[1]??0)*.06+(Ut?.dizzy?Math.sin(Tt*7.5)*.07:0);Q.eyeX.target=on.clamp(_e*.09+dt.look[0]*.12+Ye,-.12,.12),Q.eyeY.target=on.clamp(-Gt*.06+dt.look[1]*.06+Math.abs(pe)*.02+(pt<Un?.03:0)+ei,-.09,.09),I.position.x=yi(Q.eyeX,ut),I.position.y=yi(Q.eyeY,ut),Q.yaw.target=_e*.42*(ct.beatAt?.4:1)+dt.look[0]+ht,Q.pitch.target=Gt*.22*(ct.beatAt?.4:1)+dt.pitch-Math.abs(pe)*.1+(Ut?.pitch??0)+xt,Q.tilt.target=dt.tilt+(Ut?.tilt??0)+tt+(pt<U?Y:0)+Math.sin(Tt*Lh/6.8-.5)*.03-Q.yaw.velocity*.05-ue*.22;let Nn=0;if(S.t0>=0){let Ri=Math.min(1,(pt-S.t0)/k);Nn=(Ri<.5?4*Ri*Ri*Ri:1-(-2*Ri+2)**3/2)*Lh,Ri>=.5&&!S.swapped&&(S.swapped=!0,de(S.to)),Ri>=1&&(S.t0=-1)}T.rotation.set(yi(Q.pitch,ut),yi(Q.yaw,ut)+Nn,yi(Q.tilt,ut)),y.position.y=Math.sin(Tt*Lh/4.6)*.022+yi(Q.lift,ut)*.35-Math.abs(pe)*.06+It,y.position.x=ot,pt>kt&&dt!==j.sleepy&&(Jt=pt+140,kt=pt+3200+o()*2600);let Bc=Ns||pt<Jt||pt<mt;Q.blink.target=Bc?.08:1;let so=yi(Q.blink,ut);Q.lid.target=pt<Un?Math.max(dt.lid,.9):pt<W?Math.min(dt.lid,.15):dt.lid;let Fs=yi(Q.lid,ut);y.updateMatrixWorld(!0),Q.big.target=Ut?.big??1,Q.glint.target=Ut?.glint??1;let Os=yi(Q.big,ut),Dh=yi(Q.glint,ut);V.forEach((Ri,Hr)=>{Q.lidE[Hr].target=Ut?.lids?Math.min(Fs,Ut.lids[Hr]):Fs,Q.openE[Hr].target=Ut?.closed?.[Hr]?.08:1;let vg=Math.min(so,yi(Q.openE[Hr],ut));Ri.ball.scale.set(Os,Os*Math.max(.05,vg),Os),Ri.glint.scale.setScalar(Dh),Ri.sparkle.scale.setScalar(Dh),B.constant=yi(Q.lidE[Hr],ut)*P,Ri.plane.copy(B).applyMatrix4(Ri.socket.matrixWorld)}),Q.mouth.target=Math.max(no,Ut?.mouth??0);let Bs=on.clamp(yi(Q.mouth,ut),0,1);nt.visible=Bs<.08,wt.visible=!nt.visible;let Uh=1+Bs*1,ao=.25+Bs*2.2;wt.scale.set(Uh,ao,.45),wt.position.y=.02-Mt*ao*.55,lt.visible=Bs>.35,lt.scale.set(Uh*.6,ao*.4,.5),lt.position.y=wt.position.y-Mt*ao*.5,Q.smileK.target=Ut?.smile??1,nt.scale.setScalar((pt<mt?1.18:1)*yi(Q.smileK,ut)),Q.squash.target=Math.hypot(ue,pe)*.04+Bs*.035;let zc=on.clamp(yi(Q.squash,ut),-it,it);y.scale.set(1-zc*.5,1+zc,1-zc*.5),q.scale.setScalar(1-y.position.y*.9),q.material.opacity=1-y.position.y*2,at&&(c.render(d,h),A&&b&&(b(),b=null))}function Pe(){let $=n.clientWidth,J=n.clientHeight;!$||!J||(c.setSize($,J,!1),c.domElement.style.width="100%",c.domElement.style.height="100%",c.domElement.style.position="relative",h.aspect=$/J,h.updateProjectionMatrix(),re())}new ResizeObserver(Pe).observe(n),Pe();let xe=!s&&!i;return xe&&c.setAnimationLoop(re),{setMood($){dt=j[$]??j.idle,s&&re()},poke:Lt,hop:yt,land:to,shutEyes:zr,express:Nt,perform:ye,stopBit:he,get dancing(){return ct.name==="dance"&&!!ct.beatAt},spin:z,get outfit(){return Ce},ready:E,inhale:eo,word:io,setMouth:Oc,setTravel:Ct,lookToward:($,J,at)=>!ct.name&&di($,J,at),setShape($=1,J=1){T.scale.set($,J,($+J)/2),s&&re()},setChrome({tint:$,lift:J,flow:at,...ut}={}){$&&p.uniforms.tint.value.set($),J!=null&&(p.uniforms.lift.value=J),at!=null&&(v=at);let pt=Object.fromEntries(Object.entries(ut).filter(([,Vt])=>Vt!=null).map(([Vt,ue])=>[`u_${Vt}`,ue]));M&&Object.keys(pt).length&&M.mount.setUniforms(pt),s&&re()},setActive($){xe=$&&!s&&!i,c.setAnimationLoop(xe?re:null)},advance:($,J=!0)=>re(void 0,$,J),dress:$=>de($),dispose(){c.setAnimationLoop(null),c.dispose(),c.forceContextLoss(),c.domElement.remove(),r||M?.mount?.dispose?.(),u.remove()}}}var gg={Hello:"Oh! Hi! I\u2019m Buddy.","Built with":"He built me with Claude Code, Codex and a little bit of love. Mostly the first two.",Taller:"That\u2019s Adam. He made me. I\u2019d have gone taller.","Request denied":"His AI asks before it acts. I asked to be taller. Request denied.",Naked:"Naked again. Don\u2019t look. It\u2019s all head, all the way down."},OM=240,xg=document.querySelector("[data-lab-stage]"),_g=document.querySelector("[data-lab-panel]");xg&&_g&&BM(xg,_g);function BM(n,t){let e=n.querySelector("[data-lab-head]"),i=n.querySelector("[data-lab-line]"),r=mg(e,{shadow:!0}),s=fetch("buddy/voice/manifest.json").then(w=>w.json()).catch(()=>({})),a=new Audio;a.preload="auto";let o=null,l,c,d,h,u=new Float32Array(1024),f=()=>{if(o)return o;o=new AudioContext;let w=o.createMediaElementSource(a);l=o.createAnalyser(),l.fftSize=u.length,c=o.createGain(),d=o.createGain();let v=o.createGain();return v.gain.value=0,h=o.createOscillator(),h.frequency.value=60,h.connect(v.gain),h.start(),w.connect(c).connect(l),w.connect(v).connect(d).connect(l),l.connect(o.destination),o},x=()=>{if(a.paused||!o)return void r.setMouth(0);l.getFloatTimeDomainData(u);let w=0;for(let v of u)w+=v*v;r.setMouth(Math.min(1,Math.sqrt(w/u.length)*7)),requestAnimationFrame(x)};a.addEventListener("play",()=>requestAnimationFrame(x)),a.addEventListener("ended",()=>i.classList.remove("is-on")),mf({mode:"inline",target:t,theme:"light"});let _=Kh("Buddy",{size:[1,.5,1.5,.01],shape:{across:[1,.75,1.35,.01],up:[1,.75,1.35,.01]},chrome:{tint:"#ffffff",brightness:[.2,0,.6,.01],stripes:[2.2,.5,6,.1],warp:[.09,0,.4,.01],softness:[.14,0,1,.01],rainbow:[.35,0,1,.01],angle:[70,0,360,1],flow:[1,0,4,.1]},face:{mood:{type:"select",options:["happy","wink","smug","skeptic","starry","surprised","shy","dizzy"]},outfit:{type:"select",options:["none","dapper","cool","build"]}},voice:{line:{type:"select",options:Object.keys(gg)},speed:[1,.5,2,.05],pitch:[0,-12,12,1],robot:!1},say:{type:"action"},hop:{type:"action"}},{onAction:w=>w==="say"?M():w==="hop"?r.hop():void 0}),m=null;_.subscribe(w=>{e.style.width=e.style.height=`${Math.round(OM*w.size)}px`,r.setShape(w.shape.across,w.shape.up),r.setChrome({tint:zM(w.chrome.tint),lift:w.chrome.brightness,flow:w.chrome.flow,repetition:w.chrome.stripes,distortion:w.chrome.warp,softness:w.chrome.softness,shiftRed:w.chrome.rainbow,shiftBlue:w.chrome.rainbow,angle:w.chrome.angle}),m&&w.face.mood!==m.face.mood&&r.express(w.face.mood,2400),m&&w.face.outfit!==m.face.outfit&&w.face.outfit!==r.outfit&&r.spin(w.face.outfit),p(w),m&&w.voice.line!==m.voice.line&&M(),m=w});function p(w){a.playbackRate=w.voice.speed*2**(w.voice.pitch/12),a.preservesPitch=w.voice.pitch===0,o&&(c.gain.value=w.voice.robot?0:1,d.gain.value=w.voice.robot?1.6:0)}async function M(){let w=_.values,v=gg[w.voice.line],b=(await s)[v];i.textContent=v,i.classList.add("is-on"),b&&(f(),await o.resume(),a.src=b.src,p(w),r.inhale(),a.play().then(()=>p(w),()=>{}))}}function zM(n){let t=document.createElement("canvas").getContext("2d");return t.fillStyle="#ffffff",t.fillStyle=n,t.fillStyle}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.0
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.15.0
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)
*/
