(()=>{"use strict";
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const e=globalThis,t=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),s=new WeakMap;class n{constructor(e,t,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const i=this.t;if(t&&void 0===e){const t=void 0!==i&&1===i.length;t&&(e=s.get(i)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),t&&s.set(i,e))}return e}toString(){return this.cssText}}const r=(e,...t)=>{const s=1===e.length?e[0]:t.reduce((t,i,s)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[s+1],e[0]);return new n(s,e,i)},o=(i,s)=>{if(t)i.adoptedStyleSheets=s.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const t of s){const s=document.createElement("style"),n=e.litNonce;void 0!==n&&s.setAttribute("nonce",n),s.textContent=t.cssText,i.appendChild(s)}},a=t?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return(e=>new n("string"==typeof e?e:e+"",void 0,i))(t)})(e):e,{is:l,defineProperty:h,getOwnPropertyDescriptor:c,getOwnPropertyNames:d,getOwnPropertySymbols:p,getPrototypeOf:u}=Object,g=globalThis,_=g.trustedTypes,m=_?_.emptyScript:"",f=g.reactiveElementPolyfillSupport,b=(e,t)=>e,w={toAttribute(e,t){switch(t){case Boolean:e=e?m:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},x=(e,t)=>!l(e,t),v={attribute:!0,type:String,converter:w,reflect:!1,useDefault:!1,hasChanged:x};Symbol.metadata??=Symbol("metadata"),g.litPropertyMetadata??=new WeakMap;class $ extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=v){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(e,i,t);void 0!==s&&h(this.prototype,e,s)}}static getPropertyDescriptor(e,t,i){const{get:s,set:n}=c(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:s,set(t){const r=s?.call(this);n?.call(this,t),this.requestUpdate(e,r,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??v}static _$Ei(){if(this.hasOwnProperty(b("elementProperties")))return;const e=u(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(b("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(b("properties"))){const e=this.properties,t=[...d(e),...p(e)];for(const i of t)this.createProperty(i,e[i])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const i=this._$Eu(e,t);void 0!==i&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(a(e))}else void 0!==e&&t.push(a(e));return t}static _$Eu(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return o(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),s=this.constructor._$Eu(e,i);if(void 0!==s&&!0===i.reflect){const n=(void 0!==i.converter?.toAttribute?i.converter:w).toAttribute(t,i.type);this._$Em=e,null==n?this.removeAttribute(s):this.setAttribute(s,n),this._$Em=null}}_$AK(e,t){const i=this.constructor,s=i._$Eh.get(e);if(void 0!==s&&this._$Em!==s){const e=i.getPropertyOptions(s),n="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:w;this._$Em=s;const r=n.fromAttribute(t,e.type);this[s]=r??this._$Ej?.get(s)??r,this._$Em=null}}requestUpdate(e,t,i,s=!1,n){if(void 0!==e){const r=this.constructor;if(!1===s&&(n=this[e]),i??=r.getPropertyOptions(e),!((i.hasChanged??x)(n,t)||i.useDefault&&i.reflect&&n===this._$Ej?.get(e)&&!this.hasAttribute(r._$Eu(e,i))))return;this.C(e,t,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:s,wrapped:n},r){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,r??t??this[e]),!0!==n||void 0!==r)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),!0===s&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,i]of e){const{wrapped:e}=i,s=this[t];!0!==e||this._$AL.has(t)||void 0===s||this.C(t,void 0,i,s)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}}$.elementStyles=[],$.shadowRootOptions={mode:"open"},$[b("elementProperties")]=new Map,$[b("finalized")]=new Map,f?.({ReactiveElement:$}),(g.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const y=globalThis,k=e=>e,A=y.trustedTypes,M=A?A.createPolicy("lit-html",{createHTML:e=>e}):void 0,E="$lit$",S=`lit$${Math.random().toFixed(9).slice(2)}$`,C="?"+S,P=`<${C}>`,O=document,T=()=>O.createComment(""),z=e=>null===e||"object"!=typeof e&&"function"!=typeof e,U=Array.isArray,R=e=>U(e)||"function"==typeof e?.[Symbol.iterator],N="[ \t\n\f\r]",W=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,H=/-->/g,j=/>/g,V=RegExp(`>|${N}(?:([^\\s"'>=/]+)(${N}*=${N}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),B=/'/g,L=/"/g,I=/^(?:script|style|textarea|title)$/i,F=e=>(t,...i)=>({_$litType$:e,strings:t,values:i}),K=F(1),D=F(2),q=(F(3),Symbol.for("lit-noChange")),Z=Symbol.for("lit-nothing"),G=new WeakMap,X=O.createTreeWalker(O,129);function Y(e,t){if(!U(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==M?M.createHTML(t):t}const J=(e,t)=>{const i=e.length-1,s=[];let n,r=2===t?"<svg>":3===t?"<math>":"",o=W;for(let t=0;t<i;t++){const i=e[t];let a,l,h=-1,c=0;for(;c<i.length&&(o.lastIndex=c,l=o.exec(i),null!==l);)c=o.lastIndex,o===W?"!--"===l[1]?o=H:void 0!==l[1]?o=j:void 0!==l[2]?(I.test(l[2])&&(n=RegExp("</"+l[2],"g")),o=V):void 0!==l[3]&&(o=V):o===V?">"===l[0]?(o=n??W,h=-1):void 0===l[1]?h=-2:(h=o.lastIndex-l[2].length,a=l[1],o=void 0===l[3]?V:'"'===l[3]?L:B):o===L||o===B?o=V:o===H||o===j?o=W:(o=V,n=void 0);const d=o===V&&e[t+1].startsWith("/>")?" ":"";r+=o===W?i+P:h>=0?(s.push(a),i.slice(0,h)+E+i.slice(h)+S+d):i+S+(-2===h?t:d)}return[Y(e,r+(e[i]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),s]};class Q{constructor({strings:e,_$litType$:t},i){let s;this.parts=[];let n=0,r=0;const o=e.length-1,a=this.parts,[l,h]=J(e,t);if(this.el=Q.createElement(l,i),X.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(s=X.nextNode())&&a.length<o;){if(1===s.nodeType){if(s.hasAttributes())for(const e of s.getAttributeNames())if(e.endsWith(E)){const t=h[r++],i=s.getAttribute(e).split(S),o=/([.?@])?(.*)/.exec(t);a.push({type:1,index:n,name:o[2],strings:i,ctor:"."===o[1]?ne:"?"===o[1]?re:"@"===o[1]?oe:se}),s.removeAttribute(e)}else e.startsWith(S)&&(a.push({type:6,index:n}),s.removeAttribute(e));if(I.test(s.tagName)){const e=s.textContent.split(S),t=e.length-1;if(t>0){s.textContent=A?A.emptyScript:"";for(let i=0;i<t;i++)s.append(e[i],T()),X.nextNode(),a.push({type:2,index:++n});s.append(e[t],T())}}}else if(8===s.nodeType)if(s.data===C)a.push({type:2,index:n});else{let e=-1;for(;-1!==(e=s.data.indexOf(S,e+1));)a.push({type:7,index:n}),e+=S.length-1}n++}}static createElement(e,t){const i=O.createElement("template");return i.innerHTML=e,i}}function ee(e,t,i=e,s){if(t===q)return t;let n=void 0!==s?i._$Co?.[s]:i._$Cl;const r=z(t)?void 0:t._$litDirective$;return n?.constructor!==r&&(n?._$AO?.(!1),void 0===r?n=void 0:(n=new r(e),n._$AT(e,i,s)),void 0!==s?(i._$Co??=[])[s]=n:i._$Cl=n),void 0!==n&&(t=ee(e,n._$AS(e,t.values),n,s)),t}class te{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,s=(e?.creationScope??O).importNode(t,!0);X.currentNode=s;let n=X.nextNode(),r=0,o=0,a=i[0];for(;void 0!==a;){if(r===a.index){let t;2===a.type?t=new ie(n,n.nextSibling,this,e):1===a.type?t=new a.ctor(n,a.name,a.strings,this,e):6===a.type&&(t=new ae(n,this,e)),this._$AV.push(t),a=i[++o]}r!==a?.index&&(n=X.nextNode(),r++)}return X.currentNode=O,s}p(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class ie{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,s){this.type=2,this._$AH=Z,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=ee(this,e,t),z(e)?e===Z||null==e||""===e?(this._$AH!==Z&&this._$AR(),this._$AH=Z):e!==this._$AH&&e!==q&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):R(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==Z&&z(this._$AH)?this._$AA.nextSibling.data=e:this.T(O.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,s="number"==typeof i?this._$AC(e):(void 0===i.el&&(i.el=Q.createElement(Y(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(t);else{const e=new te(s,this),i=e.u(this.options);e.p(t),this.T(i),this._$AH=e}}_$AC(e){let t=G.get(e.strings);return void 0===t&&G.set(e.strings,t=new Q(e)),t}k(e){U(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,s=0;for(const n of e)s===t.length?t.push(i=new ie(this.O(T()),this.O(T()),this,this.options)):i=t[s],i._$AI(n),s++;s<t.length&&(this._$AR(i&&i._$AB.nextSibling,s),t.length=s)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=k(e).nextSibling;k(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class se{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,s,n){this.type=1,this._$AH=Z,this._$AN=void 0,this.element=e,this.name=t,this._$AM=s,this.options=n,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=Z}_$AI(e,t=this,i,s){const n=this.strings;let r=!1;if(void 0===n)e=ee(this,e,t,0),r=!z(e)||e!==this._$AH&&e!==q,r&&(this._$AH=e);else{const s=e;let o,a;for(e=n[0],o=0;o<n.length-1;o++)a=ee(this,s[i+o],t,o),a===q&&(a=this._$AH[o]),r||=!z(a)||a!==this._$AH[o],a===Z?e=Z:e!==Z&&(e+=(a??"")+n[o+1]),this._$AH[o]=a}r&&!s&&this.j(e)}j(e){e===Z?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class ne extends se{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===Z?void 0:e}}class re extends se{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==Z)}}class oe extends se{constructor(e,t,i,s,n){super(e,t,i,s,n),this.type=5}_$AI(e,t=this){if((e=ee(this,e,t,0)??Z)===q)return;const i=this._$AH,s=e===Z&&i!==Z||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,n=e!==Z&&(i===Z||s);s&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class ae{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){ee(this,e)}}const le={M:E,P:S,A:C,C:1,L:J,R:te,D:R,V:ee,I:ie,H:se,N:re,U:oe,B:ne,F:ae},he=y.litHtmlPolyfillSupport;he?.(Q,ie),(y.litHtmlVersions??=[]).push("3.3.2");const ce=globalThis;class de extends ${constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,i)=>{const s=i?.renderBefore??t;let n=s._$litPart$;if(void 0===n){const e=i?.renderBefore??null;s._$litPart$=n=new ie(t.insertBefore(T(),e),e,void 0,i??{})}return n._$AI(e),n})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return q}}de._$litElement$=!0,de.finalized=!0,ce.litElementHydrateSupport?.({LitElement:de});const pe=ce.litElementPolyfillSupport;pe?.({LitElement:de});(ce.litElementVersions??=[]).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ue=1,ge=2,_e=e=>(...t)=>({_$litDirective$:e,values:t});class me{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}}
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const{I:fe}=le,be=e=>e,we=()=>document.createComment(""),xe=(e,t,i)=>{const s=e._$AA.parentNode,n=void 0===t?e._$AB:t._$AA;if(void 0===i){const t=s.insertBefore(we(),n),r=s.insertBefore(we(),n);i=new fe(t,r,e,e.options)}else{const t=i._$AB.nextSibling,r=i._$AM,o=r!==e;if(o){let t;i._$AQ?.(e),i._$AM=e,void 0!==i._$AP&&(t=e._$AU)!==r._$AU&&i._$AP(t)}if(t!==n||o){let e=i._$AA;for(;e!==t;){const t=be(e).nextSibling;be(s).insertBefore(e,n),e=t}}}return i},ve=(e,t,i=e)=>(e._$AI(t,i),e),$e={},ye=(e,t=$e)=>e._$AH=t,ke=e=>{e._$AR(),e._$AA.remove()},Ae=_e(class extends me{constructor(){super(...arguments),this.key=Z}render(e,t){return this.key=e,t}update(e,[t,i]){return t!==this.key&&(ye(e),this.key=t),i}}),Me=(e,t,i)=>{const s=new Map;for(let n=t;n<=i;n++)s.set(e[n],n);return s},Ee=_e(class extends me{constructor(e){if(super(e),e.type!==ge)throw Error("repeat() can only be used in text expressions")}dt(e,t,i){let s;void 0===i?i=t:void 0!==t&&(s=t);const n=[],r=[];let o=0;for(const t of e)n[o]=s?s(t,o):o,r[o]=i(t,o),o++;return{values:r,keys:n}}render(e,t,i){return this.dt(e,t,i).values}update(e,[t,i,s]){const n=(e=>e._$AH)(e),{values:r,keys:o}=this.dt(t,i,s);if(!Array.isArray(n))return this.ut=o,r;const a=this.ut??=[],l=[];let h,c,d=0,p=n.length-1,u=0,g=r.length-1;for(;d<=p&&u<=g;)if(null===n[d])d++;else if(null===n[p])p--;else if(a[d]===o[u])l[u]=ve(n[d],r[u]),d++,u++;else if(a[p]===o[g])l[g]=ve(n[p],r[g]),p--,g--;else if(a[d]===o[g])l[g]=ve(n[d],r[g]),xe(e,l[g+1],n[d]),d++,g--;else if(a[p]===o[u])l[u]=ve(n[p],r[u]),xe(e,n[d],n[p]),p--,u++;else if(void 0===h&&(h=Me(o,u,g),c=Me(a,d,p)),h.has(a[d]))if(h.has(a[p])){const t=c.get(o[u]),i=void 0!==t?n[t]:null;if(null===i){const t=xe(e,n[d]);ve(t,r[u]),l[u]=t}else l[u]=ve(i,r[u]),xe(e,n[d],i),n[t]=null;u++}else ke(n[p]),p--;else ke(n[d]),d++;for(;u<=g;){const t=xe(e,l[g+1]);ve(t,r[u]),l[u++]=t}for(;d<=p;){const e=n[d++];null!==e&&ke(e)}return this.ut=o,ye(e,l),q}}),Se="important",Ce=" !"+Se,Pe=_e(class extends me{constructor(e){if(super(e),e.type!==ue||"style"!==e.name||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,i)=>{const s=e[i];return null==s?t:t+`${i=i.includes("-")?i:i.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${s};`},"")}update(e,[t]){const{style:i}=e.element;if(void 0===this.ft)return this.ft=new Set(Object.keys(t)),this.render(t);for(const e of this.ft)null==t[e]&&(this.ft.delete(e),e.includes("-")?i.removeProperty(e):i[e]=null);for(const e in t){const s=t[e];if(null!=s){this.ft.add(e);const t="string"==typeof s&&s.endsWith(Ce);e.includes("-")||t?i.setProperty(e,t?s.slice(0,-11):s,t?Se:""):i[e]=s}}return q}}),Oe=["hidden","icon","switch"],Te=[...Oe,"label"],ze=["standard","compact","icons"];function Ue(e){const t=e.tile_layout??(e.shorten_cards?"compact":"standard");if(!ze.includes(t))throw Error("tile_layout must be standard, compact or icons.");return{layout:t,showNames:e.show_names??"icons"!==t}}function Re(e,t){return e.header_power??(t?"switch":"icon")}const Ne=e=>"string"==typeof e&&/^(light|switch|input_boolean|group)\.\w+$/.test(e);function We(e){if(null!=e.header_power_entity&&!Ne(e.header_power_entity))throw Error("header_power_entity must be a light, switch, input_boolean or group entity ID.");if(null!=e.header_power&&!Te.includes(e.header_power))throw Error("header_power must be hidden, icon, switch or label.");if(null!=e.tile_power&&!Oe.includes(e.tile_power))throw Error("tile_power must be hidden, icon or switch.");const t=e.entities??(e.entity?[e.entity]:[]);if(!Array.isArray(t))throw Error("entities must be a list.");const i=new Map;for(const e of t){const t="string"==typeof e?{entity:e}:e;if(!/^(light|switch|group)\.[\w]+$/.test(t?.entity))throw Error("Expected a light, switch or group entity ID.");if(null!=t.tile_power&&!Oe.includes(t.tile_power))throw Error("tile_power must be hidden, icon or switch.");i.has(t.entity)||i.set(t.entity,t)}return[...i.values()]}function He(e,t){let i=We(e);if(!e.entities&&!e.consolidate_entities){const s=t[e.entity]?.attributes.entity_id;if(Array.isArray(s)){const e=s.filter(e=>/^(light|switch|group)\./.test(e));e.length&&(i=We({entities:e}))}}return i.map(({entity:s,name:n,tile_power:r})=>{const o=t[s]??{entity_id:s,state:"unavailable",attributes:{}},a=1===i.length?Re(e,!0):r??e.tile_power??"hidden";return{state:o,title:n||je(s,o),power:a}})}function je(e,t){return t?.attributes.friendly_name||e.split(".").pop().split("_").filter(Boolean).map(e=>e.charAt(0).toUpperCase()+e.slice(1)).join(" ")}function Ve(e,t){const i=Math.min(t.maxK,Math.max(e,t.minK));return t.usesKelvin?{color_temp_kelvin:i}:{color_temp:Math.round(1e6/i)}}const Be={lights:["Lights","Освещение"],on:["On","Вкл."],off:["Off","Выкл."],unknown:["Unknown","Неизвестно"],unavailable:["Unavailable","Недоступно"],commandFailed:["Command failed","Ошибка команды"],dismiss:["Dismiss","Закрыть сообщение"],allOff:["All off","Выключить все"],turnOff:["Turn off","Выключить"],turnOn:["Turn on","Включить"],allOn:["All on","Включить все"],allLights:["All lights","Все лампы"],willTurnOn:["Changes turn on the affected lights.","При настройке погашенные лампы включатся."],noControls:["Only power control is available.","Доступно только управление питанием."],setWhite:["Set white","Включить белый свет"],close:["Collapse","Свернуть"],white:["White","Белый"],colors:["Colors","Цвета"],wheel:["Wheel","Круг"],brightness:["Brightness","Яркость"],color_temp:["Temperature","Температура"],intensity:["Intensity","Интенсивность"],speed:["Speed","Скорость"],saturation:["Saturation","Насыщенность"],white_value:["White channel","Канал белого"],warm_white_value:["Warm white","Тёплый белый"],effects_list:["Effect","Эффект"],hue:["Hue","Оттенок"],Red:["Red","Красный"],Orange:["Orange","Оранжевый"],Yellow:["Yellow","Жёлтый"],Green:["Green","Зелёный"],Cyan:["Cyan","Бирюзовый"],Blue:["Blue","Синий"],Purple:["Purple","Фиолетовый"],Pink:["Pink","Розовый"],header:["Card title","Заголовок карточки"],add:["Add a light or switch","Добавить лампу или выключатель"],name:["Display name","Название"],device:["Device","Устройство"],remove:["Remove","Убрать"],up:["Move up","Выше"],down:["Move down","Ниже"],layout:["Layout","Внешний вид"],controls:["Controls","Регуляторы"],advanced:["Advanced","Дополнительно"],columns:["Columns","Столбцы"],header_power:["Header power","Питание в заголовке"],header_power_entity:["Power button controls","Чем управляет кнопка питания"],card_devices:["Devices on this card","Устройства этой карточки"],header_power_hint:["This changes only the header button. Tile controls stay the same.","Настройка меняет только кнопку в заголовке. Плитки работают как прежде."],group_power:["Group power","Общее питание"],tile_power:["Power on tiles","Питание на плитках"],tile_overrides:["Power on individual tiles","Питание на отдельных плитках"],power_default:["Card default","Как на карточке"],power_hidden:["Hidden","Скрыть"],power_icon:["Icon","Значок"],power_switch:["Switch","Тумблер"],power_label:["Icon and text","С подписью"],expanded:["Open controls on load","Сразу раскрывать настройки"],tile_layout:["Tile layout","Вид плиток"],layout_standard:["Standard","Обычный"],layout_compact:["Compact","Компактный"],layout_icons:["Bulbs","Лампочки"],show_names:["Show names","Показывать названия"],hide_header:["Hide header","Скрыть заголовок"],show_header_icon:["Show entity icon","Значок устройства"],child_card:["Nested card","Вложенная карточка"],show_slider_percent:["Slider percentages","Значения в процентах"],show_brightness_percent:["Brightness percentage","Яркость в процентах"],full_width_sliders:["Full-width sliders","Регуляторы во всю ширину"],consolidate_entities:["Control the group as one","Управлять группой целиком"],persist_features:["Show controls when off","Регуляторы при выключенном свете"],force_features:["Ignore device capabilities","Показать все возможности"],fixed_white:["Fixed white","Фиксированный белый"],color_picker:["Color wheel","Цветовой круг"],min_color_temp_kelvin:["Minimum K","Минимум K"],max_color_temp_kelvin:["Maximum K","Максимум K"],transition:["Transition (s)","Переход (с)"],icons:["Icons","Значки"]},Le=e=>(e?.language||e?.locale?.language||"").startsWith("ru");function Ie(e,t){return Be[t]?.[Le(e)?1:0]??t}const Fe={standard:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",compact:"M4 5h16a1 1 0 0 1 1 1v3H3V6a1 1 0 0 1 1-1ZM4 15h16a1 1 0 0 1 1 1v3H3v-3a1 1 0 0 1 1-1Z",code:"m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16",power:"M12 2v10 M6.5 5.4A9 9 0 1 0 17.5 5.4",down:"m6 9 6 6 6-6",up:"m6 15 6-6 6 6",close:"M6 6l12 12M6 18 18 6",plus:"M5 12h14M12 5v14",bulb:"M9 18h6M10 21h4M9 15.2C9 13 5.8 12.2 5.8 8a6.2 6.2 0 1 1 12.4 0c0 4.2-3.2 5-3.2 7.2Z",switch:"M8 5a7 7 0 0 0 0 14h8a7 7 0 0 0 0-14ZM16 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6",offline:"M2 2l20 20M9 18h6M10 21h4M9 15c0-2-3-3-3-7M9 3a6.1 6.1 0 0 1 8 9",unknown:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2.2c-1.4 1-2 1.3-2 2.8M12 17h.01",alert:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 7v6M12 17h.01",sun:"M12 1v2m0 18v2M1 12h2m18 0h2M4.2 4.2l1.5 1.5m12.6 12.6 1.5 1.5M4.2 19.8l1.5-1.5M18.3 5.7l1.5-1.5M12 6.8a5.2 5.2 0 1 0 0 10.4 5.2 5.2 0 1 0 0-10.4",colors:"M12 3a9 9 0 1 0 0 18c1.9 0 2.4-1.4 2-2.6-.7-2-.4-3.4 2.1-3.4H18c2 0 3-1.3 3-3.4C21 6.7 16.8 3 12 3ZM7 12h.2M9 8h.2M13.5 7h.2M17 10h.2",wheel:"M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M12 3v6m0 6v6M4.2 7.5l5.2 3m5.2 3 5.2 3M4.2 16.5l5.2-3m5.2-3 5.2-3M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6",check:"m5 12 4 4L19 6",settings:"M4 7h4m5 0h7M4 17h7m5 0h4M10.5 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM13.5 14.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z"},Ke=e=>D`
  <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none"
    stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d=${Fe[e]}></path>
  </svg>`;const De=r`
  :host {
    display: block;
    container-type: inline-size;
    font-family: var(--ha-font-family-body, inherit);
    font-variant-numeric: tabular-nums;
    --ink: var(--primary-text-color, #252731);
    --muted: var(--secondary-text-color, #676972);
    --surface: var(--ha-card-background, var(--card-background-color, white));
    --soft: color-mix(in srgb, var(--ink) 5%, var(--surface));
    --line: color-mix(in srgb, var(--ink) 11%, transparent);
    --focus: var(--primary-color, #1784ce);
  }
  *, *::before, *::after { box-sizing: border-box; }
  .controller {
    display: block;
    color: var(--ink);
    padding: clamp(12px, 4cqi, 20px);
    font-size: 14px;
    line-height: 1.35;
    --gap: 10px;
  }
  .compact, .icons { padding: 10px; --gap: 6px; }
  .nested { background: transparent; padding: 0; border: 0; box-shadow: none; }
  button, input, select {
    color: inherit;
    font: inherit;
    font-variant-numeric: tabular-nums;
    background: none;
    border: 0;
    padding: 0;
    margin: 0;
    min-width: 0;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  button {
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 10px;
    gap: 7px;
    transition: background-color 160ms, color 160ms, transform 140ms;
  }
  button:disabled { opacity: .46; cursor: default; }
  button:active:not(:disabled) { transform: scale(.97); }
  :focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }
  svg { flex: none; }
  .group-header, .panel-heading, .effects {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
  }
  .group-header { margin: 0 2px 16px; gap: 16px; }
  .group-title { flex: 1; min-width: 0; }
  .group-header .power, .single .external { min-height: 48px; border-radius: 24px; }
  .group-header .power.icon, .single .external.icon { width: 48px; height: 48px; }
  .group-header .power svg, .single .external svg { width: 23px; height: 23px; }
  .group-header .power[aria-pressed=true], .single .external[aria-pressed=true] {
    color: var(--focus);
    background: color-mix(in srgb, var(--focus) 17%, var(--surface));
  }
  h2, h3 { margin: 0; font-weight: 600; letter-spacing: -.02em; overflow-wrap: anywhere; }
  h2 { font-size: 20px; }
  h3 { font-size: 16px; }
  .status {
    display: block;
    color: var(--muted);
    font-size: 13px;
    margin-top: 2px;
    font-weight: 400;
  }
  .power, .group-select, .fixed-white {
    flex-shrink: 0;
    background: var(--soft);
    font-weight: 500;
    padding: 0 12px;
    min-height: 36px;
    max-width: 54%;
    font-size: 13px;
    border-radius: 20px;
  }
  .power svg, .group-select svg { width: 16px; }
  .power.icon { width: 38px; height: 38px; padding: 0; }
  .power.icon svg { width: 19px; }
  .panel-info { flex: 1; min-width: 0; overflow-wrap: anywhere; }
  .panel-heading .power { margin-inline-start: auto; }
  .group-select { color: var(--focus); background: color-mix(in srgb, var(--focus) 10%, transparent); min-height: 44px; border-radius: 22px; }
  .group-select[aria-expanded=true] { box-shadow: inset 0 0 0 1.5px currentColor; }
  .group-select:has(+ .power) {
    position: relative;
    margin-inline-end: 16px;
  }
  .group-select:has(+ .power)::after {
    content: "";
    position: absolute;
    inset-inline-end: -17px;
    width: 1px;
    height: 26px;
    background: var(--line);
    pointer-events: none;
  }
  .controller > .group-select { margin-bottom: var(--gap); }
  .fixed-white { max-width: 100%; }
  .targets { color: var(--muted); font-size: 12px; font-weight: 500; }
  .notice { margin-top: -6px; font-size: 12px; }
  @container (max-width: 480px) {
    .group-header:has(.group-select + .label) { flex-wrap: wrap; }
    .group-header .group-select:has(+ .label) { order: 1; flex-basis: 100%; max-width: none; margin: 0; }
    .group-header .group-select:has(+ .label)::after { display: none; }
  }
  @container (max-width: 380px) {
    .group-header:has(.group-select) { flex-wrap: wrap; row-gap: 10px; }
    .group-header .group-select { order: 1; flex-basis: 100%; max-width: none; margin: 0; }
    .group-header .group-select::after { display: none; }
  }
  @container (max-width: 320px) {
    .panel-heading { gap: 5px; }
    .panel-heading .power { padding-inline: 8px; }
    .panel-heading h3 { font-size: 14px; }
  }
  .tiles {
    display: grid;
    gap: var(--gap);
    grid-template-columns: repeat(min(var(--columns), var(--fit, 4)), minmax(0, 1fr));
  }
  /* Keep a tappable target even for a card nested inside a narrow column. */
  @container (max-width: 248px) { .tiles { --fit: 3; } }
  @container (max-width: 186px) { .tiles { --fit: 2; } }
  @container (max-width: 126px) { .tiles { --fit: 1; } }
  .tiles .tile {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    container-type: inline-size;
  }
  .tile {
    position: relative;
    min-width: 0;
    display: flex;
    border-radius: 15px;
    background: var(--soft);
    --accent: color-mix(in srgb, var(--tone) 76%, var(--ink));
    transition: background-color 180ms, box-shadow 180ms;
  }
  .tile.on {
    background: radial-gradient(ellipse at 6% 0%, color-mix(in srgb, var(--tone) 13%, transparent), transparent 82%),
      color-mix(in srgb, var(--tone) 6%, var(--soft));
  }
  .tiles .active {
    box-shadow: inset 0 0 0 1.5px var(--accent);
  }
  .tiles .active:not(.on) { --accent: var(--muted); }
  .offline .symbol, .offline .status {
    color: color-mix(in srgb, var(--warning-color, #e99425) 70%, var(--ink));
  }
  .command-error {
    display: flex;
    align-items: center;
    gap: 9px;
    margin-top: 12px;
    border-radius: 12px;
    padding: 9px 5px 9px 12px;
    background: color-mix(in srgb, var(--error-color, #e34242) 10%, transparent);
    font-size: 13px;
    overflow-wrap: anywhere;
  }
  .command-error > svg { color: color-mix(in srgb, var(--error-color, #e34242) 68%, var(--ink)); }
  .command-error strong { font-weight: 600; }
  .dismiss { margin-inline-start: auto; flex: none; width: 36px; height: 36px; }
  .summary {
    min-width: 0;
    width: 100%;
    padding: 12px 14px;
    text-align: start;
    overflow-wrap: anywhere;
    border-radius: inherit;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: 9px;
  }
  .summary:active:not(:disabled) { transform: none; }
  .symbol {
    width: 30px;
    height: 30px;
    display: grid;
    place-items: center;
    color: var(--muted);
    --mdc-icon-size: 25px;
  }
  .symbol svg { width: 27px; height: 27px; stroke-width: 1.65; }
  .on .symbol {
    color: var(--accent);
    filter: drop-shadow(0 0 8px color-mix(in srgb, var(--tone) 52%, transparent));
  }
  .on .symbol svg { fill: var(--tone); }
  .caption { min-width: 0; max-width: 100%; }
  .name { font-weight: 600; font-size: 15px; }
  .tile .power {
    position: absolute;
    top: 5px;
    inset-inline-end: 6px;
  }
  .tiles .power { max-width: 100%; }
  .tiles .power.icon { top: 8px; inset-inline-end: 9px; }
  .toggle {
    padding: 0;
    background: transparent;
    width: 49px;
    min-height: 44px;
    flex: none;
  }
  .track {
    display: block;
    width: 35px;
    height: 21px;
    background: color-mix(in srgb, var(--ink) 24%, transparent);
    border-radius: 12px;
    padding: 3px;
    transition: background-color 180ms;
  }
  .track::before {
    content: "";
    display: block;
    background: white;
    width: 15px;
    height: 15px;
    box-shadow: 0 1px 3px #14233430;
    border-radius: 50%;
    transition: transform 200ms ease;
  }
  [aria-checked=true] .track { background: var(--accent, var(--focus)); }
  [aria-checked=true] .track::before { transform: translateX(var(--travel, 14px)); }
  [aria-checked=true]:dir(rtl) .track::before { transform: translateX(calc(-1 * var(--travel, 14px))); }
  .group-header .toggle, .single .external.toggle { width: 60px; }
  .relay-state { display: none; }
  @container (min-width: 410px) {
    .group-header .external.toggle { width: auto; padding: 0 4px; gap: 9px; }
    .group-header .relay-state { display: block; color: var(--muted); }
    .group-header [aria-checked=true] .relay-state { color: var(--focus); }
  }
  .group-header .track, .single .external .track {
    width: 52px;
    height: 30px;
    border-radius: 16px;
    --travel: 22px;
  }
  .group-header .track::before, .single .external .track::before { width: 24px; height: 24px; }
  .tile.single { background: none; }
  .single .summary, .compact .summary {
    flex-direction: row;
    align-items: center;
    gap: 8px;
    flex: 1;
    padding: 9px 0 9px 9px;
  }
  .single .summary { padding: 0; }
  .single .name { font-size: 16px; }
  .single .summary > svg { margin-inline-start: auto; color: var(--muted); }
  .single .power, :is(.compact, .icons) .tile .power { position: static; align-self: center; }
  :is(.compact, .icons) .tiles .power.icon { margin-inline-end: 6px; width: 34px; min-height: 34px; height: 34px; }
  .compact .tiles .summary:only-child { padding-inline-end: 9px; }
  :is(.compact, .icons) .group-header { margin-bottom: 10px; }
  .compact .symbol { width: 22px; }
  .compact .symbol svg { width: 22px; }
  .compact .name { font-size: 14px; }
  .compact .status { font-size: 12px; }
  .icons .tiles .summary {
    align-items: center;
    justify-content: center;
    text-align: center;
    min-height: 56px;
    padding: 10px 6px;
    gap: 5px;
  }
  .icons .symbol { width: 34px; height: 34px; --mdc-icon-size: 30px; }
  .icons .symbol svg { width: 32px; height: 32px; }
  .icons .tiles .name { font-size: 13px; }
  .tiles .name { display: block; text-wrap: balance; }
  .tiles .summary:only-child:has(.status:only-child) { align-items: center; justify-content: center; }
  .tiles .status:only-child { margin: 0; }
  @container (max-width: 380px) {
    .compact .tiles .status { font-size: 11px; }
    .tiles .toggle { width: 44px; }
  }
  @container (max-width: 204px) {
    .compact .tiles .summary:not(:only-child):has(.name) .symbol { display: none; }
    .compact .tiles .name { font-size: 13px; }
  }
  @container (max-width: 144px) {
    .tiles .tile .summary {
      flex-direction: column;
      align-items: center;
      text-align: center;
      padding-inline: 5px;
      gap: 4px;
    }
    .compact .tiles .summary { padding-block: 7px; }
    .compact .tiles .summary:only-child { padding-inline-end: 5px; }
    .compact .tiles .symbol { height: 22px; }
    .compact .tiles .summary:not(:only-child):has(.name) .symbol { display: grid; }
    .tiles .tile .power {
      position: static;
      grid-area: 2 / 1;
      justify-self: center;
      margin: 0 0 4px;
    }
    .tiles .tile .power.icon { margin-inline-end: 0; }
    .tiles .tile .name {
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      overflow: hidden;
      margin-inline: auto;
      max-width: 10ch;
      font-size: 13px;
      line-height: 1.25;
    }
    .tiles .status { font-size: 11px; }
  }
  @container (max-width: 100px) {
    .tiles .tile .summary { padding-inline: 3px; }
    .compact .tiles .summary:only-child { padding-inline-end: 3px; }
    .tiles .tile .name { font-size: clamp(11px, 18cqi, 12px); letter-spacing: -.025em; }
  }
  @container (max-width: 90px) {
    .tiles .status span { display: none; }
  }
  @container (max-width: 74px) {
    .tiles .offline .status {
      font-size: clamp(10px, 16cqi, 11px);
      letter-spacing: -.035em;
      margin-inline: -2px;
    }
  }

  /* At most one control panel is mounted in a card. */
  #controls {
    display: grid;
    gap: 12px;
    --accent: color-mix(in srgb, var(--tone) 88%, var(--ink));
    animation: reveal 170ms ease-out;
  }
  @keyframes reveal {
    from { opacity: .35; transform: translateY(-3px); }
  }
  #controls:not(:has(> *)) { display: none; }
  .panel { margin-top: 16px; border-top: 1px solid var(--line); padding-top: 12px; }
  .panel-heading { min-height: 32px; }
  .close { width: 36px; height: 36px; margin-block: -2px; color: var(--muted); flex: none; }
  .single + .inline, .command-error + .inline { margin-top: 12px; }
  :is(.compact, .icons) #controls { gap: 8px; }
  .range {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-items: center;
    column-gap: 10px;
    font-size: 13px;
    font-weight: 500;
  }
  .range-title { display: inline-flex; gap: 7px; align-items: center; }
  ha-icon { --mdc-icon-size: 18px; }
  .range-title ha-icon { color: var(--muted); }
  .value { text-align: end; }
  .wide { grid-template-columns: minmax(0, 1fr) auto; }
  .wide input { grid-column: 1 / -1; grid-row: 2; }
  .wide .value { grid-row: 1; grid-column: 2; }
  input[type=range] {
    appearance: none;
    width: 100%;
    height: 32px;
    --rail: linear-gradient(to right, var(--accent) var(--fill), var(--line) var(--fill));
  }
  .color_temp input { --rail: var(--ha-slider-background, linear-gradient(to right, #ffae46, #ffe7c0, #e1edff, #88b9ff)); }
  .saturation input { --rail: linear-gradient(to right, #e7e8ee, var(--saturated)); }
  input[type=range]:dir(rtl) { transform: scaleX(-1); direction: ltr; }
  input[type=range]::-webkit-slider-runnable-track {
    height: 8px;
    background: var(--rail);
    border-radius: 4px;
  }
  input[type=range]::-moz-range-track {
    height: 8px;
    background: var(--rail);
    border-radius: 4px;
  }
  input[type=range]::-webkit-slider-thumb {
    appearance: none;
    margin-top: -6px;
    width: 20px;
    height: 20px;
    background: white;
    border: 1px solid #18253b20;
    border-radius: 50%;
    box-shadow: 0 1px 5px #0e192c40;
  }
  input[type=range]::-moz-range-thumb {
    width: 19px;
    height: 19px;
    background: white;
    border: 1px solid #18253b20;
    border-radius: 50%;
    box-shadow: 0 1px 5px #0e192c40;
  }
  .modes {
    display: flex;
    padding: 4px;
    border-radius: 13px;
    background: var(--soft);
    gap: 3px;
  }
  .modes button {
    flex: 1;
    font-size: 13px;
    font-weight: 500;
    min-height: 34px;
    color: var(--muted);
  }
  .modes svg { width: 17px; }
  .modes [aria-pressed=true] {
    background: var(--surface);
    box-shadow: 0 1px 4px #18253b1f;
    color: var(--ink);
  }
  .swatches { display: flex; flex-wrap: wrap; justify-content: space-around; }
  .swatches button { flex: 1 1 12.5%; min-width: 32px; height: 40px; }
  .swatches span {
    display: grid;
    place-items: center;
    width: clamp(23px, 7cqi, 32px);
    aspect-ratio: 1;
    border-radius: 50%;
    background: var(--swatch);
    box-shadow: inset 0 0 0 1px #38435718;
    transition: transform 140ms;
  }
  .swatches [aria-pressed=true] span {
    outline: 2px solid var(--swatch);
    outline-offset: 2px;
  }
  .swatches svg { color: white; stroke-width: 2.5; filter: drop-shadow(0 1px 2px #122138aa); }
  .wheel {
    position: relative;
    margin: 8px auto;
    width: min(80%, 200px);
    aspect-ratio: 1;
    border-radius: 50%;
    background: radial-gradient(circle closest-side, white, transparent),
      conic-gradient(red, yellow, lime, cyan, blue, magenta, red);
    cursor: crosshair;
    touch-action: none;
  }
  .wheel span {
    position: absolute;
    transform: translate(-50%, -50%);
    width: 20px;
    height: 20px;
    border: 3px solid white;
    border-radius: 50%;
    box-shadow: 0 1px 5px #0e192c60, inset 0 0 2px #0e192c60;
    pointer-events: none;
  }
  .effects select {
    background: var(--soft);
    border-radius: 9px;
    padding: 8px;
    max-width: 65%;
  }
  @container (max-width: 325px) {
    .range:not(.wide) .range-title span, .modes svg { display: none; }
    .name { font-size: 14px; }
    .status { font-size: 12px; }
  }
  @container (max-width: 290px) {
    .swatches button { flex-basis: 25%; }
    .modes button { font-size: 12px; }
    .group-header { align-items: start; flex-wrap: wrap; }
    .all { max-width: 100%; }
  }
  @container (max-width: 250px) {
    .single .summary { flex-direction: column; align-items: flex-start; gap: 5px; }
    .single .summary > svg { position: absolute; inset-inline-end: 2px; bottom: 0; width: 16px; }
    .single .caption { width: 100%; padding-inline-end: 16px; }
    .single .summary:not(:only-child):not(:has(.symbol)) { padding-top: 40px; }
    .single.tile .power { position: absolute; top: -7px; inset-inline-end: -4px; }
    .single.tile .power.label { width: 38px; padding: 0; }
    .single .power.label span, .panel-heading .power.label span { display: none; }
    .single .name { font-size: 14px; }
    .range { column-gap: 6px; }
  }
  @media (hover: hover) {
    .power:hover:not(:disabled), .group-select:hover, .fixed-white:hover, .close:hover, .dismiss:hover, .modes [aria-pressed=false]:hover,
    .tiles button.summary:hover { background-color: color-mix(in srgb, var(--ink) 6%, transparent); }
    .single button.summary:hover { color: var(--focus); }
    .swatches button:hover span { transform: scale(1.09); }
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, #controls { transition: none; animation: none; }
  }
`,qe={columns:2,tile_power:"hidden",shorten_cards:!1,consolidate_entities:!1,child_card:!1,hide_header:!1,show_header_icon:!1,header:"",persist_features:!1,brightness:!0,color_temp:!0,white_value:!0,warm_white_value:!0,color_picker:!0,effects_list:!1,speed:!0,intensity:!0,fixed_white:!1,force_features:!1,show_slider_percent:!1,full_width_sliders:!1,min_color_temp_kelvin:null,max_color_temp_kelvin:null,transition:0,service_debounce_ms:250,brightness_icon:"weather-sunny",white_icon:"file-word-box",warm_white_icon:"weather-sunset",temperature_icon:"thermometer",speed_icon:"speedometer",intensity_icon:"transit-connection-horizontal"},Ze=r`
  :host {
    display: block;
    container-type: inline-size;
    font-size: 14px;
    color: var(--primary-text-color, #212327);
    --muted: var(--secondary-text-color, #636875);
    --accent: var(--primary-color, #0879ce);
    --line: color-mix(in srgb, currentColor 11%, transparent);
    --soft: color-mix(in srgb, var(--primary-text-color, #212327) 5%, transparent);
  }
  * { box-sizing: border-box; }
  button, input, select {
    color: inherit;
    font: inherit;
    cursor: pointer;
    background: transparent;
    border: 0;
    margin: 0;
    min-width: 0;
    padding: 0;
    border-radius: 8px;
  }
  input:not([type=checkbox]) { cursor: text; width: 100%; }
  input::placeholder { color: var(--muted); }
  :focus-visible, .add:focus-within { outline: 2px solid var(--accent); outline-offset: 2px; }
  h3, summary { font-size: 15px; font-weight: 600; }
  h3 { margin: 18px 0 6px; }
  section { padding-bottom: 16px; }
  .field { font-weight: 500; font-size: 13px; }
  .field input {
    border: 1px solid var(--line);
    padding: 10px 12px;
    margin-top: 6px;
    font-size: 14px;
    font-weight: 400;
  }
  .fields {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(144px, 100%), 1fr));
    gap: 10px;
    padding: 8px 0 12px;
  }
  .entry, .add, .columns, .option, summary { display: flex; align-items: center; }
  .entry { padding: 8px 0; }
  .entry + .entry { border-top: 1px solid var(--line); }
  .entry-icon { display: flex; color: var(--muted); margin-inline-end: 10px; }
  .identity { flex: 1; min-width: 0; margin-inline-end: 5px; }
  .entry input { font-weight: 500; padding: 2px 0; border-radius: 2px; }
  .entry input::placeholder { color: inherit; opacity: 1; }
  .entry input:hover { background: var(--soft); }
  .identity select {
    max-width: 100%;
    color: var(--muted);
    display: block;
    font-size: 12px;
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: nowrap;
  }
  button { display: grid; place-items: center; width: 32px; height: 32px; color: var(--muted); }
  button:disabled { opacity: .24; cursor: default; }
  button:hover:not(:disabled) { background: var(--soft); color: inherit; }
  .add {
    position: relative;
    justify-content: center;
    font-weight: 500;
    color: var(--accent);
    background: color-mix(in srgb, var(--accent) 10%, transparent);
    border-radius: 9px;
    gap: 6px;
    padding: 9px;
    margin-top: 8px;
  }
  .add:hover { background: color-mix(in srgb, var(--accent) 16%, transparent); }
  .add select { position: absolute; inset: 0; opacity: 0; width: 100%; height: 100%; }
  details { border-top: 1px solid var(--line); }
  details[open] { padding-bottom: 10px; }
  summary { list-style: none; padding: 15px 0; cursor: pointer; justify-content: space-between; }
  summary::-webkit-details-marker { display: none; }
  details[open] summary svg { transform: rotate(180deg); }
  .option { justify-content: space-between; min-height: 36px; gap: 8px; cursor: pointer; }
  .power-option { min-height: 42px; }
  .power-option span { overflow-wrap: anywhere; min-width: 0; }
  .power-option select {
    flex: none;
    background: var(--soft);
    width: 140px;
    max-width: 48%;
    padding: 7px 9px;
    font-size: 13px;
    font-weight: 500;
  }
  .power-target { display: grid; gap: 6px; padding: 5px 0 10px; }
  .power-target select {
    width: 100%;
    background: var(--soft);
    text-overflow: ellipsis;
    padding: 10px;
  }
  .power-target small { font-size: 12px; font-weight: 400; color: var(--muted); }
  .columns, .layouts { background: var(--soft); padding: 3px; border-radius: 10px; }
  .columns button { height: 26px; font-weight: 500; }
  .layouts {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 3px;
    margin-bottom: 8px;
  }
  .layouts button {
    width: 100%;
    height: auto;
    gap: 5px;
    padding: 9px 0;
    font-size: 13px;
    font-weight: 500;
    overflow-wrap: anywhere;
  }
  .layouts button[aria-pressed=true] svg { color: var(--accent); }
  @container (max-width: 295px) {
    .layouts button { font-size: 12px; }
    .layouts { grid-template-columns: 1fr 1.2fr 1fr; }
  }
  .columns [aria-pressed=true], .layouts [aria-pressed=true] {
    background: var(--ha-card-background, var(--card-background-color, white));
    color: inherit;
    box-shadow: 0 1px 3px #14233422;
  }
  input[type=checkbox] {
    appearance: none;
    background: color-mix(in srgb, currentColor 25%, transparent);
    border-radius: 12px;
    padding: 3px;
    width: 34px;
    flex: none;
  }
  input[type=checkbox]::before {
    content: "";
    display: block;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: white;
    box-shadow: 0 1px 3px #14233422;
  }
  input[type=checkbox]:checked { background: var(--accent); }
  input[type=checkbox]:checked::before { transform: translateX(14px); }
  @media (prefers-reduced-motion: no-preference) {
    input, button, .add { transition: background-color 160ms; }
    input::before, summary svg { transition: transform 160ms; }
  }
`,Ge=["brightness","color_temp","white_value","warm_white_value","color_picker","effects_list","speed","intensity","persist_features","fixed_white"],Xe={brightness_icon:"brightness",temperature_icon:"color_temp",white_icon:"white_value",warm_white_icon:"warm_white_value",speed_icon:"speed",intensity_icon:"intensity"};const Ye=(e,t)=>e.reduce((e,i)=>(i.defineId?e[i.defineId]=i:i.promise.then(e=>{void 0===t.registry.get(i.name)&&t.registry.define(i.name,e)}),e),{}),Je=e=>({name:e,promise:customElements.whenDefined(e).then(()=>customElements.get(e))}),Qe=1e6,et=[255,255,255],tt=[{name:"Red",hs:[0,100],color:"#ff625f"},{name:"Orange",hs:[30,100],color:"#ff9b48"},{name:"Yellow",hs:[60,100],color:"#ffda54"},{name:"Green",hs:[120,100],color:"#54d47c"},{name:"Cyan",hs:[180,100],color:"#37d1da"},{name:"Blue",hs:[240,100],color:"#5186ff"},{name:"Purple",hs:[270,100],color:"#a173fa"},{name:"Pink",hs:[320,100],color:"#f560ae"}],it=["hs","rgb","rgbw","rgbww","xy"],st=["color_temp","white"],nt=["hs","rgb","rgbw","rgbww","white","brightness","color_temp","xy"],rt="turn_on",ot="turn_off",at="all",lt="rgb-light-controller-editor";customElements.define(lt,class extends de{static get styles(){return Ze}static get properties(){return{hass:{},_config:{state:!0}}}setConfig(e){this._config=e}_label(e){return Ie(this.hass,e)}_change(e){const t={...this._config,...e};for(const i of Object.keys(e))void 0!==t[i]&&""!==t[i]||delete t[i];this._config=t,((e,t,i={},s={})=>{const n=new Event(t,{bubbles:void 0===s.bubbles||s.bubbles,cancelable:Boolean(s.cancelable),composed:void 0===s.composed||s.composed});n.detail=i,e.dispatchEvent(n)})(this,"config-changed",{config:t})}_setEntries(e){1!==e.length||e[0].name||e[0].tile_power?this._change({entity:void 0,entities:e.map(e=>e.name||e.tile_power?e:e.entity)}):this._change({entity:e[0].entity,entities:void 0})}_move(e,t,i){const s=[...e];[s[t],s[i]]=[s[i],s[t]],this._setEntries(s)}_entry(e,t,i,s){const{entity:n,name:r}=t,o=this.hass.states[n],a=je(n,o),l=this._config.entity&&Array.isArray(o?.attributes.entity_id),h=(e,t,i)=>K`
      <button type="button" aria-label="${this._label(e)} · ${r||a}"
        title=${this._label(e)} ?disabled=${t} @click=${i}>
        ${Ke("remove"===e?"close":e)}
      </button>`;return K`
      <div class="entry">
        <span class="entry-icon">${Ke(n.startsWith("switch.")?"switch":"bulb")}</span>
        <div class="identity">
          <input type="text" aria-label="${this._label("name")} · ${n}" placeholder=${a}
            .value=${(l?this._config.header:r)||""} @change=${i=>{const s=i.target.value.trim();l?this._change({header:s}):this._setEntries(e.map(e=>e===t?{...e,name:s}:e))}}>
          <select aria-label="${this._label("device")} · ${n}" title=${n}
            @change=${i=>this._setEntries(e.map(e=>e===t?{...e,entity:i.target.value}:e))}>
            <option value=${n} selected>${n}</option>
            ${s.map(e=>K`<option value=${e}>${e}</option>`)}
          </select>
        </div>
        ${h("up",!i,()=>this._move(e,i,i-1))}
        ${h("down",i===e.length-1,()=>this._move(e,i,i+1))}
        ${h("remove",1===e.length,()=>this._setEntries(e.filter(e=>e!==t)))}
      </div>
    `}_checkbox(e,t){const i=this._config[e]??t??qe[e];return K`
      <label class="option">
        <span>${this._label(e)}</span>
        <input type="checkbox" name=${e} .checked=${Boolean(i)}
          @change=${t=>this._change({[e]:t.target.checked})}>
      </label>
    `}_powerOption(e,t,i,s,n){return K`
      <label class="option power-option">
        <span>${t}</span>
        <select name=${e} @change=${e=>n(e.target.value)}>
          ${i.map(e=>K`
            <option value=${e} .selected=${e===s}>${this._label(`power_${e}`)}</option>`)}
        </select>
      </label>`}_tileOverrides(e){return K`
      <h3>${this._label("tile_overrides")}</h3>
      ${e.map(t=>this._powerOption(`tile_power_${t.entity}`,t.name||je(t.entity,this.hass.states[t.entity]),["default",...Oe],t.tile_power??"default",i=>{const s={...t,tile_power:i};"default"===i&&delete s.tile_power,this._setEntries(e.map(e=>e===t?s:e))}))}
    `}_powerTarget(){const e=this._config.header_power_entity||"",t=this.hass.states,i=Object.keys(t).filter(Ne).sort();return e&&!t[e]&&i.unshift(e),K`
      <label class="power-target field">
        <span>${this._label("header_power_entity")}</span>
        <select name="header_power_entity" @change=${e=>this._change({header_power_entity:e.target.value})}>
          <option value="" .selected=${!e}>${this._label("card_devices")}</option>
          ${i.map(i=>K`
            <option value=${i} .selected=${e===i}>
              ${t[i]?je(i,t[i]):this._label("unavailable")} · ${i}
            </option>`)}
        </select>
        ${e?K`<small>${this._label("header_power_hint")}</small>`:Z}
      </label>`}_field(e,t=e,i=!1){return K`
      <label class="field">
        <span>${this._label(t)}</span>
        <input type=${i?"number":"text"} name=${e} min="0" step="any"
          .value=${String(this._config[e]??"")} placeholder=${qe[e]??""}
          @input=${t=>this._change({[e]:i&&t.target.value?t.target.valueAsNumber:t.target.value})}>
      </label>
    `}render(){if(!this.hass||!this._config)return Z;const e=We(this._config),t=Object.keys(this.hass.states).filter(t=>/^(light|switch|group)\./.test(t)&&!e.some(e=>e.entity===t)).sort(),i=He(this._config,this.hass.states).length,s=1===i,{layout:n,showNames:r}=Ue(this._config),o=Array.isArray(this.hass.states[this._config.entity]?.attributes.entity_id);return K`
      ${this._field("header")}
      <section>
        <h3>${this._label("lights")}</h3>
        ${Ee(e,e=>e.entity,(i,s)=>this._entry(e,i,s,t))}
        ${t.length?K`
          <label class="add">
            ${Ke("plus")}${this._label("add")}
            <select aria-label=${this._label("add")} @change=${t=>{this._setEntries([...e,{entity:t.target.value}]),t.target.value=""}}>
              <option value="" disabled selected>${this._label("add")}</option>
              ${t.map(e=>K`<option value=${e}>${je(e,this.hass.states[e])} · ${e}</option>`)}
            </select>
          </label>`:Z}
      </section>
      <details open>
        <summary>${this._label("layout")}${Ke("down")}</summary>
        ${o?this._checkbox("consolidate_entities"):Z}
        <div class="layouts" role="group" aria-label=${this._label("tile_layout")}>
          ${ze.map(e=>K`
            <button type="button" value=${e} aria-pressed=${n===e}
              @click=${()=>this._change({tile_layout:e,shorten_cards:void 0})}>
              ${Ke("icons"===e?"bulb":e)}${this._label(`layout_${e}`)}
            </button>`)}
        </div>
        ${this._checkbox("show_names",r)}
        ${s?Z:K`
          <div class="option">
            <span>${this._label("columns")}</span>
            <div class="columns" role="group" aria-label=${this._label("columns")}>
              ${[1,2,3,4].map(e=>K`
                <button type="button" ?disabled=${e>i} aria-pressed=${e===Math.min(i,this._config.columns??qe.columns)}
                  @click=${()=>this._change({columns:e})}>${e}</button>`)}
            </div>
          </div>`}
        ${this._config.hide_header?Z:this._powerOption("header_power",this._label(s?"header_power":"group_power"),Te,Re(this._config,s),e=>this._change({header_power:e}))}
        ${this._config.hide_header||"hidden"===this._config.header_power?Z:this._powerTarget()}
        ${s?Z:this._powerOption("tile_power",this._label("tile_power"),Oe,this._config.tile_power??qe.tile_power,e=>this._change({tile_power:e}))}
        ${this._checkbox("expanded",s)}
        ${this._checkbox("show_slider_percent")}
        ${this._checkbox("full_width_sliders")}
      </details>
      <details>
        <summary>${this._label("controls")}${Ke("down")}</summary>
        ${Ge.map(e=>this._checkbox(e))}
        ${this._checkbox("show_brightness_percent",this._config.show_slider_percent)}
      </details>
      <details>
        <summary>${this._label("advanced")}${Ke("down")}</summary>
        ${["show_header_icon","hide_header","child_card","force_features"].map(e=>this._checkbox(e))}
        ${e.length>1?this._tileOverrides(e):Z}
        <div class="fields">
          ${["min_color_temp_kelvin","max_color_temp_kelvin","transition"].map(e=>this._field(e,e,!0))}
        </div>
        <h3>${this._label("icons")}</h3>
        <div class="fields">
          ${Object.entries(Xe).map(([e,t])=>this._field(e,t))}
        </div>
      </details>
    `}});class ht extends(
/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function(e){return class extends e{createRenderRoot(){const e=this.constructor,{registry:t,elementDefinitions:i,shadowRootOptions:s}=e;i&&!t&&(e.registry=new CustomElementRegistry,Object.entries(i).forEach(([t,i])=>e.registry.define(t,i)));const n=this.renderOptions.creationScope=this.attachShadow({...s,customElements:e.registry});return o(n,this.constructor.elementStyles),n}}}(de)){static get elementDefinitions(){return Ye([Je("ha-card"),Je("ha-icon")],ht)}static get properties(){return{hass:{},config:{},_selected:{state:!0},_groupView:{state:!0},_drag:{state:!0},_commandError:{state:!0}}}static get styles(){return De}constructor(){super(),this._preferences=new Map,this._pending=new Map,this._requests=new Map}setConfig(e){if(!We(e).length)throw Error("Provide entity or a non-empty entities list.");if(null!=e.columns&&![1,2,3,4].includes(e.columns))throw Error("columns must be a number from 1 to 4.");const t={...qe,...e};this._appearance=Ue(t),t.entity===this.config?.entity&&t.expanded===this.config?.expanded&&t.consolidate_entities===this.config?.consolidate_entities||(this._selected=void 0),this.config=t}static async getConfigElement(){return document.createElement(lt)}static getStubConfig(e){return{entity:Object.keys(e.states).find(e=>e.startsWith("light."))||Object.keys(e.states).find(e=>e.startsWith("switch."))}}willUpdate(){if(!this.config||!this.hass)return;this._lights=He(this.config,this.hass.states),this._headerTarget=function(e,t){const i=e.header_power_entity;if(null==i||e.hide_header||"hidden"===e.header_power)return null;const s=t[i];return{id:i,name:je(i,s),on:"on"===s?.state,disabled:"on"!==s?.state&&"off"!==s?.state}}(this.config,this.hass.states);const e=new Set(this._lights.map(({state:e})=>e.entity_id));!this._drag||this._drag.id===at||e.has(this._drag.id)&&!this._isUnavailable(this.hass.states[this._drag.id])||(this._drag=null);for(const t of this._preferences.keys())e.has(t)||this._preferences.delete(t);for(const t of this._pending.keys())e.has(t)&&!this._isUnavailable(this.hass.states[t])||this._cancelPending(t);const t=t=>(e.has(t)||t===this._headerTarget?.id)&&!this._isUnavailable(this.hass.states[t]);for(const e of this._requests.keys())t(e)||this._requests.delete(e);this._commandError&&!this._commandError.ids.some(t)&&this.clearError();for(const e of this._lights){const{state:t}=e,i=t.entity_id,s=t.attributes.color_mode,n=this._preferences.get(i)||{view:"colors"};s&&s!==n.reportedMode&&(n.mode=this._detectColorMode(t)),n.reportedMode=s,this._preferences.set(i,n);const r=this._pending.get(i);if(r){const i={...t.attributes};for(const{payload:e}of r.values())Object.assign(i,e);const s=r.get("color")?.payload;s?.hs_color&&(i.color_mode="hs"),(s?.color_temp_kelvin||s?.color_temp)&&(i.color_mode="color_temp"),e.state={...t,attributes:i}}}if(this._lamps=this._lights.map(({state:e})=>e).filter(e=>e.entity_id.startsWith("light.")),this._selected===at?this._lamps.length<2&&this._select(null):this._selected&&!e.has(this._selected)&&(this._selected=void 0),void 0===this._selected){const e=this.config.expanded??1===this._lights.length;this._selected=e?this._lights[0].state.entity_id:null}}disconnectedCallback(){for(const e of this._pending.keys())this._cancelPending(e);this._requests.clear(),super.disconnectedCallback()}_cancelPending(e,t){const i=this._pending.get(e);if(i){for(const[s,n]of i)t&&t!==s||(n.ids.delete(e),n.ids.size||clearTimeout(n.timer),i.delete(s));i.size||this._pending.delete(e)}}getCardSize(){if(!this.config||!this.hass)return 1;const e=He(this.config,this.hass.states),t=e.length;if(1===t&&(this._isUnavailable(e[0].state)||!this._canAdjust(e[0].state)))return 1;const i=t>1?Math.ceil(t/this.config.columns):0,s=1===t&&this.config.hide_header||(void 0===this._selected?this.config.expanded??1===t:this._selected);return 1+i*("standard"===this._appearance.layout?2:1)+(s?4:0)}_label(e){return Ie(this.hass,e)}isEntityOn(e){return"on"===e.state}_isUnavailable(e){return!e||("unavailable"===e.state||"unknown"===e.state)}_colorModes(e){return e.attributes.supported_color_modes||[]}_supportsWhite(e){return this._colorModes(e).some(e=>st.includes(e))}_isFixedWhite(){return!0===this.config.fixed_white}_detectColorMode(e){const t=e.attributes.color_mode;return st.includes(t)?"white":"rgb"}_inEffectMode(e){const t=e.attributes.effect;if(!t)return!1;const i=String(t).toLowerCase();return"none"!==i&&"off"!==i}shouldShowFeature(e,t,i=!1){if(this.config.force_features&&!i)return!0;if("speed"===e&&"speed"in t.attributes)return!0;if("intensity"===e&&"intensity"in t.attributes)return!0;if(!i&&this._inEffectMode(t)&&["brightness","colorTemp","color","whiteValue","warmWhiteValue"].includes(e))return!1;const s=this._colorModes(t),n=t.attributes.supported_features||0;let r;switch(e){case"brightness":r=!!(1&n)||"brightness"in t.attributes||s.some(e=>nt.includes(e));break;case"colorTemp":r=!!(2&n)||s.includes("color_temp");break;case"effectList":r=!!(4&n)||t.attributes.effect_list&&t.attributes.effect_list.length>0;break;case"color":r=!!(16&n)||s.some(e=>it.includes(e));break;case"whiteValue":r=!!(128&n)||"white_value"in t.attributes||s.some(e=>["rgbw","rgbww"].includes(e));break;case"warmWhiteValue":r=s.includes("rgbww");break;default:return!1}return!!r&&!!(i||this.config.persist_features||this.isEntityOn(t))}render(){if(!this.hass||!this.config)return Z;const e=this._lights,t=1===e.length,i=t&&this.config.hide_header?e[0]:e.find(({state:e})=>e.entity_id===this._selected);return K`
      <ha-card class="controller ${this._appearance.layout} ${this.config.child_card?"nested":""}">
        ${t?Z:this._groupHeader(e)}
        ${t?this.config.hide_header&&!this._isUnavailable(e[0].state)?Z:this._tile(e[0],!0):K`<div class="tiles" style="--columns: ${Math.min(this.config.columns,e.length)}">
              ${Ee(e,e=>e.state.entity_id,e=>this._tile(e,!1))}
            </div>`}
        ${this._commandError?this._errorMessage():Z}
        ${this._selected===at?this._groupPanel():Z}
        ${i?Ae(i.state.entity_id,this._details(i,t)):Z}
      </ha-card>
    `}clearError(){this._commandError=null}_errorMessage(){const{ids:e,message:t}=this._commandError,i=this._lights.filter(({state:t})=>e.includes(t.entity_id)).map(({title:e})=>e);return!i.length&&this._headerTarget&&i.push(this._headerTarget.name),K`
      <div class="command-error" role="alert">
        ${Ke("alert")}
        <div>
          <strong>${this._label("commandFailed")} · ${i.join(", ")}</strong>
          ${t?K`<div>${t}</div>`:Z}
        </div>
        <button class="dismiss" aria-label=${this._label("dismiss")} @click=${this.clearError}>${Ke("close")}</button>
      </div>
    `}_groupHeader(e){const t=this._selected===at,i=this._lamps.length>=2?K`
      <button class="group-select" aria-expanded=${t} aria-controls=${t?"controls":Z}
        @click=${()=>this._select(t?null:at)}>
        ${Ke("settings")}${this._label("allLights")}
      </button>`:Z;if(this.config.hide_header)return i;const s=e.filter(({state:e})=>this.isEntityOn(e)).length,n=this.config.header||this.hass.states[this.config.entity]?.attributes.friendly_name||this._label("lights"),r=e.every(({state:e})=>this._isUnavailable(e)),o=Le(this.hass)?r?`Недоступно ${e.length} из ${e.length}`:`Включено ${s} из ${e.length}`:r?`${e.length} unavailable`:`${s} of ${e.length} on`;return K`
      <header class="group-header">
        <div class="group-title">
          <h2>${n}</h2>
          <span class="status">${o}</span>
        </div>
        ${i}
        ${this._headerTarget?this._externalPower(Re(this.config,!1)):this._powerControl(Re(this.config,!1),{on:s>0,disabled:r,toggle:()=>this._toggleAll(e,!s)})}
      </header>
    `}_externalPower(e){const{id:t,name:i,on:s,disabled:n}=this._headerTarget;return this._powerControl(e,{name:i,on:s,disabled:n,external:!0,toggle:()=>{s&&this._lights.forEach(({state:e})=>this._cancelPending(e.entity_id)),this._queueCommand([t],{},s?ot:rt)}})}_toggleAll(e,t){const i=new Map;for(const{state:s}of e)if(this._cancelPending(s.entity_id),!this._isUnavailable(s)&&this.isEntityOn(s)!==t){const e=s.entity_id.split(".")[0];i.has(e)||i.set(e,[]),i.get(e).push(s.entity_id)}for(const e of i.values())this._queueCommand(e,{},t?rt:ot)}_statusParts(e){if(!this.isEntityOn(e))return[this.hass.formatEntityState?.(e)||this._label(e.state)];const t=e.attributes;if(this._inEffectMode(e))return[t.effect];const i=[];if(null!=t.brightness){const s=this._dragValue(e,"brightness",t.brightness);i.push(`${Math.round(100*s/255)}%`)}const s=t.color_temp_kelvin||t.color_temp&&Math.round(Qe/t.color_temp);return!s||t.color_mode&&"color_temp"!==t.color_mode?it.includes(t.color_mode)&&i.push("RGB"):i.push(`${this._dragValue(e,"color_temp",s)} K`),i.length?i:[this.hass.formatEntityState?.(e)||this._label("on")]}_tone(e){const t=e.attributes,[i,s]=this._dragValue(e,"wheel",t.hs_color||[]);return function(e){const t=e.color_temp_kelvin||e.color_temp&&1e6/e.color_temp;if(t&&(!e.color_mode||"color_temp"===e.color_mode)){const e=Math.max(0,Math.min(1,(t-2200)/4300));return`color-mix(in srgb, #ffae46, #9ecfff ${Math.round(100*e)}%)`}if(e.hs_color){const[t,i]=e.hs_color;return`hsl(${t} ${i}% ${94-.32*i}%)`}return e.rgb_color?`rgb(${e.rgb_color.join(",")})`:"#ffbf63"}({...t,hs_color:null==i?null:[i,this._dragValue(e,"saturation",s)],color_temp_kelvin:this._dragValue(e,"color_temp",t.color_temp_kelvin)})}_powerControl(e,{on:t,disabled:i,toggle:s,name:n,external:r=!1}){if("hidden"===e)return Z;const o=n?this._label(t?"turnOff":"turnOn"):this._label(t?"allOff":"allOn"),a=n?`${i?this._label("unavailable"):o} · ${n}`:o,l="switch"===e;return K`
      <button class="power ${r?"external":n?"individual":"all"} ${l?"toggle":e}"
        role=${l?"switch":Z} aria-checked=${l?t:Z}
        aria-pressed=${l||i||n&&!r?Z:t}
        aria-label=${l?n||this._label("group_power"):a}
        title=${a} ?disabled=${i} @click=${s}>
        ${l&&r?K`<span class="relay-state">${i?"—":this._label(t?"on":"off")}</span>`:Z}
        ${l?K`<span class="track"></span>`:Ke("power")}
        ${"label"===e?K`<span>${o}</span>`:Z}
      </button>
    `}_lampPower(e,t,i){return this._powerControl(e,{name:i,on:this.isEntityOn(t),disabled:this._isUnavailable(t),toggle:()=>this._setToggle(t)})}_tile({state:e,title:t,power:i},s){const n=e.entity_id,r=s&&this.config.header||t,o=this._isUnavailable(e),a=this._appearance.showNames||s&&o,l="icons"!==this._appearance.layout||s&&o,h=this._statusParts(e),c=[r,...h].join(" · "),d=this.isEntityOn(e),p=!s||!o&&(Boolean(this._headerTarget)||"hidden"===i||this._canAdjust(e)),u=this._selected===n,g=o?"unknown"===e.state?"unknown":"offline":n.startsWith("switch.")?"switch":"bulb",_=!o&&this.config.show_header_icon&&e.attributes.icon,m=K`
      ${s&&!o&&a&&l&&!this.config.show_header_icon?Z:K`
        <span class="symbol" aria-hidden="true">
          ${_?K`<ha-icon icon=${_}></ha-icon>`:Ke(g)}
        </span>`}
      ${a||l?K`
        <span class="caption">
          ${a?K`<span class="name">${r}</span>`:Z}
          ${l?K`
            <span class="status">${h[0]}${h[1]?K`<span> · ${h[1]}</span>`:Z}</span>
          `:Z}
        </span>`:Z}
    `;return K`
      <div class="tile ${s?"single":""} ${d?"on":o?"offline":""} ${u&&p?"active":""}"
        style=${Pe({"--tone":this._tone(e)})}>
        ${p?K`<button class="summary" aria-label=${c} title=${c}
              aria-expanded=${u} aria-controls=${u?"controls":Z}
              @click=${()=>this._select(u?null:n)}>
              ${m}${s?Ke(u?"up":"down"):Z}
            </button>`:K`<div class="summary" role="img" aria-label=${c} title=${c}>${m}</div>`}
        ${s&&this.config.hide_header?Z:s&&this._headerTarget?this._externalPower(i):this._lampPower(i,e,r)}
      </div>
    `}_select(e){this._drag=null,this._selected=e}_canAdjust(e){return!e.entity_id.startsWith("switch.")&&(!!(this.isEntityOn(e)||this.config.persist_features||this.config.force_features)&&(!(!this.config.effects_list||!0===this.config.effects_list&&!e.attributes.effect_list?.length)||([["brightness","brightness"],["speed","speed"],["intensity","intensity"],["color_temp","colorTemp"],["white_value","whiteValue"],["warm_white_value","warmWhiteValue"]].some(([t,i])=>this.config[t]&&this.shouldShowFeature(i,e))||this.shouldShowFeature("color",e))))}_details({state:e,title:t,power:i},s){const n=this._isUnavailable(e);if(n&&s)return Z;const r=!n&&this._canAdjust(e),o=!n&&(!s||Boolean(this._headerTarget)||"hidden"===i&&!this.config.hide_header);if(!n&&!o&&!r)return Z;const a=!s||!this.config.hide_header&&!this._appearance.showNames,l=n||"icons"===this._appearance.layout||s&&o,h=s&&this.config.header||t,[c]=this._dragValue(e,"wheel",e.attributes.hs_color||[0]);return K`
      <section id="controls" class="${s?"inline":"panel"}"
        style=${Pe({"--tone":this._tone(e),"--saturated":`hsl(${c} 100% 62%)`})}>
        ${o||a?K`
          <div class="panel-heading">
            <div class="panel-info">
              ${a?K`<h3>${h}</h3>`:Z}
              ${l?K`<span class="status">${this._statusParts(e).join(" · ")}${n?` · ${e.entity_id}`:""}</span>`:Z}
            </div>
            ${o?this._lampPower("label",e,h):Z}
            ${s?Z:K`
              <button class="close" aria-label=${this._label("close")}
                @click=${()=>this._closePanel()}>${Ke("up")}</button>`}
          </div>`:Z}
        ${r?this._controls(e):Z}
      </section>
    `}_closePanel(){this.renderRoot.querySelector(".active button.summary, .group-select[aria-expanded=true]")?.focus({preventScroll:!0}),this._select(null)}_groupPanel(){const e=this._lamps.filter(e=>!this._isUnavailable(e)),t=t=>e.filter(e=>this.shouldShowFeature(t,e,!0)),i=t("color"),s=new Map;if(this.config.color_temp&&!this._isFixedWhite())for(const e of t("colorTemp")){const t=this._getColorTempRange(e);t&&s.set(e,t)}const n=this.config.white_value?t("whiteValue"):[],r=this.config.warm_white_value&&!this._isFixedWhite()?t("warmWhiteValue"):[],o=e.filter(e=>this._colorModes(e).includes("white")||this._isFixedWhite()&&this.shouldShowFeature("colorTemp",e,!0)),a=[];(s.size||n.length||r.length||o.length)&&a.push("white"),i.length&&(a.push("colors"),this.config.color_picker&&a.push("wheel"));const l=a.includes(this._groupView)?this._groupView:a[0],h=i.filter(e=>this.isEntityOn(e)),c=h[0]?.attributes.hs_color,d=c&&h.every(({attributes:e})=>!st.includes(e.color_mode)&&e.hs_color?.[0]===c[0]&&e.hs_color?.[1]===c[1]),p={entity_id:at,attributes:{hs_color:d?c:null}},[u]=this._dragValue(p,"wheel",p.attributes.hs_color||[]),g="white"===l?"#ffbf63":null!=u?this._tone(p):"var(--focus)",_=e=>this.config[e]?this._groupRange(p,e,t(e),this.config[`${e}_icon`],t=>t.attributes[e],(t,i)=>({[e]:i})):Z,m=(e,t)=>this._groupRange(p,3===t?"white_value":"warm_white_value",e,3===t?this.config.white_icon:this.config.warm_white_icon,e=>this._getWhiteValue(e,t),(e,i)=>this._whitePayload(e,t,i)),f=this._groupEffects(t("effectList")),b=_("brightness"),w=_("speed"),x=_("intensity"),v=a.length||[b,w,x,f].some(e=>e!==Z);return K`
      <section id="controls" class="panel collective"
        style=${Pe({"--tone":g,"--saturated":null==u?"var(--focus)":`hsl(${u} 100% 62%)`})}>
        <div class="panel-heading">
          <h3>${this._label("allLights")} ${this._targetCount(e)}</h3>
          <button class="close" aria-label=${this._label("close")} @click=${this._closePanel}>${Ke("up")}</button>
        </div>
        ${v?e.some(e=>!this.isEntityOn(e))?K`<span class="status notice">${this._label("willTurnOn")}</span>`:Z:K`<span class="status">${this._label(e.length?"noControls":"unavailable")}</span>`}
        ${b}
        ${this._modeButtons(a,l,e=>{this._groupView=e})}
        ${"white"===l?K`
          ${s.size?this._groupRange(p,"color_temp",[...s.keys()],this.config.temperature_icon,e=>s.get(e).kelvin,(e,t)=>Ve(t,s.get(e)),function(e){const t=e.map(e=>e.minK),i=e.map(e=>e.maxK),s=Math.max(...t),n=Math.min(...i);return s<n?[s,n]:[Math.min(...t),Math.max(...i)]}([...s.values()])):Z}
          ${o.length?K`
            <button class="fixed-white" @click=${()=>this._applyToLights(o,e=>{if(this._colorModes(e).includes("white"))return{white:e.attributes.brightness||255};const t=this._getColorTempRange(e);return t?Ve(4e3,t):{color_temp_kelvin:4e3}})}>${Ke("sun")}${this._label("setWhite")}${this._targetCount(o)}</button>`:Z}
          ${m(n,3)}
          ${m(r,4)}
        `:i.length?K`
          ${this._palette(p,l,e=>this._applyToLights(i,()=>({hs_color:e})))}
          ${this._groupRange(p,"saturation",i,"palette",e=>this._dragValue(p,"wheel",e.attributes.hs_color)?.[1],(e,t)=>({hs_color:[e.attributes.hs_color?.[0]??0,t]}),[0,100])}
        `:Z}
        ${f}
        ${w}
        ${x}
      </section>`}_targetCount(e){if(e.length===this._lamps.length)return Z;const t=new Set(e.map(e=>e.entity_id)),i=this._lights.filter(({state:e})=>t.has(e.entity_id)).map(({title:e})=>e);return K`<small class="targets" title=${i.join(", ")}>${e.length}/${this._lamps.length}</small>`}_groupRange(e,t,i,s,n,r,o=["brightness"===t?1:0,255]){if(!i.length)return Z;const[a,l]=o,h=i.filter(e=>this.isEntityOn(e)),c=function(e,t=0){const i=e.filter(Number.isFinite);return i.length?{value:Math.round(i.reduce((e,t)=>e+t,0)/i.length),min:Math.min(...i),max:Math.max(...i)}:{value:t,min:null,max:null}}((h.length?h:i).map(n),Math.round((a+l)/2)),d=Math.max(a,Math.min(l,c.value));return this._range(e,t,s,a,l,d,e=>this._applyToLights(i,t=>r(t,e.target.valueAsNumber)),{...c,targets:i})}_groupEffects(e){if(!this.config.effects_list||!e.length)return Z;const t=new Map;for(const i of e)for(const e of this._effectsFor(i)){const s=i.attributes.effect_list;s?.length&&!s.includes(e)||(t.has(e)||t.set(e,[]),t.get(e).push(i))}if(!t.size)return Z;const i=e[0].attributes.effect,s=e.every(e=>e.attributes.effect===i)?i:null;return K`
      <label class="effects">
        ${this._label("effects_list")}
        <select @change=${e=>{const i=e.target.value;this._applyToLights(t.get(i),()=>({effect:i}))}}>
          ${t.has(s)?Z:K`<option value="" selected disabled>—</option>`}
          ${[...t].map(([e,t])=>K`
            <option value=${e} .selected=${s===e}>
              ${e}${t.length<this._lamps.length?` (${t.length}/${this._lamps.length})`:""}
            </option>`)}
        </select>
      </label>`}_controls(e){const t=this._preferences.get(e.entity_id),i=this.shouldShowFeature("color",e),s=this._supportsWhite(e)||this.shouldShowFeature("colorTemp",e)||this.shouldShowFeature("whiteValue",e),n=this._pending.get(e.entity_id)?.get("color")?.payload,r=n?.hs_color?"rgb":n?.color_temp_kelvin||n?.color_temp||n?.white?"white":t.mode,o=!i||s&&"white"===r?"white":"rgb",a="white"===o?"white":this.config.color_picker?t.view:"colors",l=[];return s&&l.push("white"),i&&(l.push("colors"),this.config.color_picker&&l.push("wheel")),K`
      ${this._createSlider(e,"brightness")}
      ${this._modeButtons(l,a,t=>this._switchView(t,o,e))}
      ${"white"===a?K`
        ${this._isFixedWhite()?Z:this._createColorTemperature(e)}
        ${this._createWhiteSlider(e,"white_value")}
        ${this._isFixedWhite()?Z:this._createWhiteSlider(e,"warm_white_value")}
      `:K`
        ${this._palette(e,a,t=>this._callService({hs_color:t},e))}
        ${this._createSaturationSlider(e)}
      `}
      ${this._createEffectList(e)}
      ${this._createSlider(e,"speed")}
      ${this._createSlider(e,"intensity")}
    `}_modeButtons(e,t,i){return e.length<2?Z:K`
      <div class="modes">
        ${e.map(e=>K`
          <button aria-pressed=${t===e} @click=${()=>i(e)}>
            ${Ke("white"===e?"sun":e)}${this._label(e)}
          </button>`)}
      </div>`}_switchView(e,t,i){const s=this._preferences.get(i.entity_id),n="white"===e?"white":"rgb";if("rgb"===n&&(s.view=e),s.mode=n,this.requestUpdate(),t===n||!this.isEntityOn(i))return;if("rgb"===t?s.savedRgb=i.attributes.hs_color?[...i.attributes.hs_color]:null:"white"===t&&(s.savedWhite={kelvin:i.attributes.color_temp_kelvin||null,mired:i.attributes.color_temp||null,white:this._getWhiteValue(i,3)}),"rgb"===n){const e=s.savedRgb||[0,100];return void this._callService({hs_color:e},i)}const r=this._getColorTempRange(i);if(this._isFixedWhite()||!r){const e=s.savedWhite&&s.savedWhite.white||255,t=this._colorModes(i);return void(t.includes("white")?this._callService({white:e},i):t.includes("rgbw")?this._callService({rgbw_color:[255,255,255,e]},i):t.includes("rgbww")?this._callService({rgbww_color:[0,0,0,e,e]},i):this._callService({color_temp_kelvin:4e3},i))}const o=s.savedWhite?.kelvin||s.savedWhite?.mired&&Qe/s.savedWhite.mired,a=Math.round(this._clampKelvin(o||r.kelvin||(r.minK+r.maxK)/2,r.minK,r.maxK));this._callService(Ve(a,r),i)}_palette(e,t,i){if("wheel"===t)return this._createColorPicker(e,i);const s=e.attributes.hs_color||[0,0],n=this.config.preset_colors||tt;return K`
      <div class="swatches">
        ${n.map(e=>{const t=Math.abs(s[0]-e.hs[0])%360,n=Math.min(t,360-t)<15&&s[1]>50;return K`
            <button style=${Pe({"--swatch":e.color})} aria-pressed=${n}
              title=${this._label(e.name)} aria-label=${this._label(e.name)}
              @click=${()=>i(e.hs)}>
              <span>${n?Ke("check"):Z}</span>
            </button>
          `})}
      </div>
    `}_createColorPicker(e,t){const[i,s]=this._dragValue(e,"wheel",e.attributes.hs_color||[0,0]),n=(i-90)*Math.PI/180,r=50+Math.cos(n)*s/2,o=50+Math.sin(n)*s/2;return K`
      <div class="wheel" tabindex="0" role="slider" aria-label=${this._label("hue")}
        aria-valuemin="0" aria-valuemax="359" aria-valuenow=${Math.round(i)%360}
        @pointerdown=${t=>{0===t.button&&t.isPrimary&&(t.currentTarget.setPointerCapture(t.pointerId),this._wheelMove(t,e))}}
        @pointermove=${t=>{t.currentTarget.hasPointerCapture(t.pointerId)&&this._wheelMove(t,e)}}
        @pointerup=${i=>{i.currentTarget.hasPointerCapture(i.pointerId)&&(this._wheelMove(i,e),t(this._drag.value),this._drag=null)}}
        @pointercancel=${()=>{this._drag=null}}
        @keydown=${e=>{const n={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1};if(!n[e.key])return;e.preventDefault();const r=(i+360+n[e.key]*(e.shiftKey?10:1))%360;t([r,s])}}>
        <span style="left: ${r}%; top: ${o}%"></span>
      </div>
    `}_wheelMove(e,t){const i=e.currentTarget.getBoundingClientRect(),s=(e.clientX-i.left)/i.width-.5,n=(e.clientY-i.top)/i.height-.5,r=Math.round(180*Math.atan2(n,s)/Math.PI+450)%360,o=Math.min(100,Math.round(200*Math.hypot(s,n)));this._drag={id:t.entity_id,key:"wheel",value:[r,o]}}_dragValue(e,t,i){return this._drag?.id===e.entity_id&&this._drag.key===t?this._drag.value:i}_range(e,t,i,s,n,r,o,a){const l=this._dragValue(e,t,r),h=n>s?100*(l-s)/(n-s):0,c="brightness"===t?this.config.show_brightness_percent??this.config.show_slider_percent:this.config.show_slider_percent,d=e=>"color_temp"===t?e:Math.round(100*e/n),p="color_temp"===t?" K":"%",u=a&&d(a.min)!==d(a.max),g=a&&this._drag?.key!==t,_=g&&null===a.min?"—":g&&u?`${d(a.min)}–${d(a.max)}${p}`:`${d(l)}${p}`,m=this._label(t);return K`
      <label class="range ${this.config.full_width_sliders?"wide":""} ${t}">
        <span class="range-title" title=${m}>
          <ha-icon icon="hass:${i}"></ha-icon><span>${m}</span>
          ${a?this._targetCount(a.targets):Z}
        </span>
        <input type="range" min=${s} max=${n} .value=${String(l)}
          aria-label=${m} aria-valuetext=${_} style="--fill: ${h}%"
          @input=${i=>{this._drag={id:e.entity_id,key:t,value:i.target.valueAsNumber}}}
          @change=${e=>{o(e),this._drag=null}}>
        ${c||u||"color_temp"===t?K`<span class="value">${_}</span>`:Z}
      </label>
    `}_createSlider(e,t){if(!this.config[t]||!this.shouldShowFeature(t,e))return Z;const i=e.attributes[t]??0;return this._range(e,t,this.config[`${t}_icon`],"brightness"===t?1:0,255,i,i=>this._setAttrValue(i,e,t))}_createSaturationSlider(e){const t=this._dragValue(e,"wheel",e.attributes.hs_color||[0,0]);return this._range(e,"saturation","palette",0,100,Math.round(t[1]),t=>this._setSaturation(t,e))}_setSaturation(e,t){const i=parseInt(e.target.value,10);if(isNaN(i))return;const s=t.attributes.hs_color||[0,0];Math.round(s[1])!==i&&this._callService({hs_color:[s[0],i]},t)}_getColorTempRange(e){const t=e.attributes,i=void 0!==t.min_color_temp_kelvin;let s,n,r;if(i){if(s=t.color_temp_kelvin,n=t.min_color_temp_kelvin,r=t.max_color_temp_kelvin,!n||!r)return null}else{const e=t.min_mireds,i=t.max_mireds;if(!e||!i)return null;s=t.color_temp?Math.round(Qe/t.color_temp):null,n=Math.round(Qe/i),r=Math.round(Qe/e)}const o="number"==typeof s&&Number.isFinite(s)&&s>0?s:null,a=this._parseKelvinConfig(this.config.min_color_temp_kelvin)??n,l=this._parseKelvinConfig(this.config.max_color_temp_kelvin)??r,h=this._clampKelvin(Math.min(a,l),n,r),c=this._clampKelvin(Math.max(a,l),n,r),d=null===o?null:this._clampKelvin(o,h,c);return h>c?null:(n=h,r=c,{usesKelvin:i,kelvin:d,minK:n,maxK:r})}_parseKelvinConfig(e){if(null==e||""===e)return null;const t=Number.parseInt(e,10);return Number.isFinite(t)&&t>0?t:null}_clampKelvin(e,t,i){return Math.min(Math.max(e,t),i)}_createColorTemperature(e){if(!1===this.config.color_temp)return K``;if(!this.shouldShowFeature("colorTemp",e))return K``;const t=this._getColorTempRange(e);if(!t)return K``;const{kelvin:i,minK:s,maxK:n}=t;return this._range(e,"color_temp",this.config.temperature_icon,s,n,i??Math.round((s+n)/2),i=>{const s=i.target.valueAsNumber;this._callService(Ve(s,t),e)})}_getWhiteValue(e,t=3){const{rgbw_color:i,rgbww_color:s,white_value:n}=e.attributes;return i&&3===t?i[3]??0:s&&t<s.length?s[t]??0:3===t&&void 0!==n?n??0:0}_createWhiteSlider(e,t){const i="warm_white_value"===t;if(!this.config[t]||!this.shouldShowFeature(i?"warmWhiteValue":"whiteValue",e))return Z;const s=i?4:3;return this._range(e,t,i?this.config.warm_white_icon:this.config.white_icon,0,255,this._getWhiteValue(e,s),t=>this._callService(this._whitePayload(e,s,t.target.valueAsNumber),e))}_effectsFor(e){const t=this.config.effects_list;return Array.isArray(t)?t:"string"==typeof t&&this.hass.states[t]?this.hass.states[t].attributes.options||[]:e.attributes.effect_list||[]}_createEffectList(e){if(!this.config.effects_list||!this.config.persist_features&&!this.isEntityOn(e))return Z;const t=this._effectsFor(e);return t.length?K`
      <label class="effects">
        ${this._label("effects_list")}
        <select @change=${t=>this._setEffect(t,e)}>
          ${t.includes(e.attributes.effect)?Z:K`<option value="" selected disabled>${e.attributes.effect||"—"}</option>`}
          ${t.map(t=>K`
            <option value=${t} .selected=${t===e.attributes.effect}>${t}</option>
          `)}
        </select>
      </label>
    `:Z}_setAttrValue(e,t,i){const s=parseInt(e.target.value,10);isNaN(s)||parseInt(t.attributes[i],10)===s||this._callService({[i]:s},t)}_whitePayload(e,t,i){const s=this._colorModes(e),{rgbw_color:n,rgbww_color:r,rgb_color:o}=e.attributes;if(s.includes("rgbw")&&3===t){const e=n?n.slice(0,3):o||et;return{rgbw_color:[e[0],e[1],e[2],i]}}if(s.includes("rgbww")){let e;if(r)e=r;else if(n)e=[n[0],n[1],n[2],n[3],0];else{const t=o||et;e=[t[0],t[1],t[2],0,0]}const s=[...e];return s[t]=i,{rgbww_color:s}}return{white_value:i}}_setToggle(e){const t=this.isEntityOn(e)?ot:rt;this._callService({},e,t)}_setEffect(e,t){e.target.value&&this._callService({effect:e.target.value},t)}_callService(e,t,i){this._isUnavailable(t)||this._queueCommand([t.entity_id],e,i)}_applyToLights(e,t){for(const{ids:i,payload:s}of function(e,t){const i=new Map;for(const s of e){if(!s.entity_id.startsWith("light.")||!["on","off"].includes(s.state))continue;const e=t(s);if(!e)continue;const n=JSON.stringify(e);i.has(n)||i.set(n,{payload:e,ids:[]}),i.get(n).ids.push(s.entity_id)}return[...i.values()]}(e,t))this._queueCommand(i,s)}_queueCommand(e,t,i){if(i||t.effect)return e.forEach(e=>this._cancelPending(e)),this._executeService(t,e,i),void this.requestUpdate();const s=["brightness","speed","intensity"].find(e=>e in t)||"color",n={payload:t,ids:new Set(e)};for(const t of e){this._cancelPending(t,s);const e=this._pending.get(t)||new Map;e.set(s,n),this._pending.set(t,e)}const r=Number.isFinite(this.config.service_debounce_ms)&&this.config.service_debounce_ms>=0?this.config.service_debounce_ms:250;n.timer=setTimeout(()=>{const e=[...n.ids];e.forEach(e=>this._cancelPending(e,s)),this._executeService(t,e,i),this.requestUpdate()},r),this.requestUpdate()}async _executeService(e,t,i){const s=t.filter(e=>!this._isUnavailable(this.hass.states[e]));if(!s.length)return;let n=s[0].split(".")[0];"group"===n&&(n="homeassistant");const r=parseFloat(this.config.transition)||0;r>0&&"light"===n&&(e={...e,transition:r});const o=Symbol();s.forEach(e=>this._requests.set(e,o));const a=e=>this._requests.get(e)===o;try{await this.hass.callService(n,i||rt,{entity_id:1===s.length?s[0]:s,...e}),this._commandError?.ids.some(a)&&this.clearError()}catch(e){const t=s.filter(a),i="string"==typeof e?e:e?.message;t.length&&(this._commandError={ids:t,message:i})}finally{s.filter(a).forEach(e=>this._requests.delete(e))}}}customElements.define("rgb-light-controller",ht),window.customCards=window.customCards||[],window.customCards.push({type:"rgb-light-controller",name:"RGB Light Controller",description:"Control lights and switches"})})();