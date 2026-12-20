(()=>{"use strict";
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),s=new WeakMap;class n{constructor(t,e,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const i=this.t;if(e&&void 0===t){const e=void 0!==i&&1===i.length;e&&(t=s.get(i)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&s.set(i,t))}return t}toString(){return this.cssText}}const r=(t,...e)=>{const s=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new n(s,t,i)},o=(i,s)=>{if(e)i.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of s){const s=document.createElement("style"),n=t.litNonce;void 0!==n&&s.setAttribute("nonce",n),s.textContent=e.cssText,i.appendChild(s)}},a=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new n("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:l,defineProperty:h,getOwnPropertyDescriptor:c,getOwnPropertyNames:d,getOwnPropertySymbols:p,getPrototypeOf:u}=Object,g=globalThis,_=g.trustedTypes,m=_?_.emptyScript:"",f=g.reactiveElementPolyfillSupport,b=(t,e)=>t,w={toAttribute(t,e){switch(e){case Boolean:t=t?m:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},y=(t,e)=>!l(t,e),v={attribute:!0,type:String,converter:w,reflect:!1,useDefault:!1,hasChanged:y};Symbol.metadata??=Symbol("metadata"),g.litPropertyMetadata??=new WeakMap;class x extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=v){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&h(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:n}=c(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const r=s?.call(this);n?.call(this,e),this.requestUpdate(t,r,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??v}static _$Ei(){if(this.hasOwnProperty(b("elementProperties")))return;const t=u(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(b("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(b("properties"))){const t=this.properties,e=[...d(t),...p(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(a(t))}else void 0!==t&&e.push(a(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return o(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const n=(void 0!==i.converter?.toAttribute?i.converter:w).toAttribute(e,i.type);this._$Em=t,null==n?this.removeAttribute(s):this.setAttribute(s,n),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),n="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:w;this._$Em=s;const r=n.fromAttribute(e,t.type);this[s]=r??this._$Ej?.get(s)??r,this._$Em=null}}requestUpdate(t,e,i,s=!1,n){if(void 0!==t){const r=this.constructor;if(!1===s&&(n=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??y)(n,e)||i.useDefault&&i.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:n},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),!0!==n||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}}x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[b("elementProperties")]=new Map,x[b("finalized")]=new Map,f?.({ReactiveElement:x}),(g.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const $=globalThis,k=t=>t,A=$.trustedTypes,M=A?A.createPolicy("lit-html",{createHTML:t=>t}):void 0,E="$lit$",S=`lit$${Math.random().toFixed(9).slice(2)}$`,C="?"+S,O=`<${C}>`,P=document,T=()=>P.createComment(""),z=t=>null===t||"object"!=typeof t&&"function"!=typeof t,U=Array.isArray,j=t=>U(t)||"function"==typeof t?.[Symbol.iterator],H="[ \t\n\f\r]",N=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,R=/-->/g,L=/>/g,V=RegExp(`>|${H}(?:([^\\s"'>=/]+)(${H}*=${H}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),W=/'/g,F=/"/g,q=/^(?:script|style|textarea|title)$/i,B=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),I=B(1),D=B(2),K=(B(3),Symbol.for("lit-noChange")),Z=Symbol.for("lit-nothing"),G=new WeakMap,X=P.createTreeWalker(P,129);function Y(t,e){if(!U(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==M?M.createHTML(e):e}const J=(t,e)=>{const i=t.length-1,s=[];let n,r=2===e?"<svg>":3===e?"<math>":"",o=N;for(let e=0;e<i;e++){const i=t[e];let a,l,h=-1,c=0;for(;c<i.length&&(o.lastIndex=c,l=o.exec(i),null!==l);)c=o.lastIndex,o===N?"!--"===l[1]?o=R:void 0!==l[1]?o=L:void 0!==l[2]?(q.test(l[2])&&(n=RegExp("</"+l[2],"g")),o=V):void 0!==l[3]&&(o=V):o===V?">"===l[0]?(o=n??N,h=-1):void 0===l[1]?h=-2:(h=o.lastIndex-l[2].length,a=l[1],o=void 0===l[3]?V:'"'===l[3]?F:W):o===F||o===W?o=V:o===R||o===L?o=N:(o=V,n=void 0);const d=o===V&&t[e+1].startsWith("/>")?" ":"";r+=o===N?i+O:h>=0?(s.push(a),i.slice(0,h)+E+i.slice(h)+S+d):i+S+(-2===h?e:d)}return[Y(t,r+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class Q{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let n=0,r=0;const o=t.length-1,a=this.parts,[l,h]=J(t,e);if(this.el=Q.createElement(l,i),X.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=X.nextNode())&&a.length<o;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(E)){const e=h[r++],i=s.getAttribute(t).split(S),o=/([.?@])?(.*)/.exec(e);a.push({type:1,index:n,name:o[2],strings:i,ctor:"."===o[1]?nt:"?"===o[1]?rt:"@"===o[1]?ot:st}),s.removeAttribute(t)}else t.startsWith(S)&&(a.push({type:6,index:n}),s.removeAttribute(t));if(q.test(s.tagName)){const t=s.textContent.split(S),e=t.length-1;if(e>0){s.textContent=A?A.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],T()),X.nextNode(),a.push({type:2,index:++n});s.append(t[e],T())}}}else if(8===s.nodeType)if(s.data===C)a.push({type:2,index:n});else{let t=-1;for(;-1!==(t=s.data.indexOf(S,t+1));)a.push({type:7,index:n}),t+=S.length-1}n++}}static createElement(t,e){const i=P.createElement("template");return i.innerHTML=t,i}}function tt(t,e,i=t,s){if(e===K)return e;let n=void 0!==s?i._$Co?.[s]:i._$Cl;const r=z(e)?void 0:e._$litDirective$;return n?.constructor!==r&&(n?._$AO?.(!1),void 0===r?n=void 0:(n=new r(t),n._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=n:i._$Cl=n),void 0!==n&&(e=tt(t,n._$AS(t,e.values),n,s)),e}class et{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??P).importNode(e,!0);X.currentNode=s;let n=X.nextNode(),r=0,o=0,a=i[0];for(;void 0!==a;){if(r===a.index){let e;2===a.type?e=new it(n,n.nextSibling,this,t):1===a.type?e=new a.ctor(n,a.name,a.strings,this,t):6===a.type&&(e=new at(n,this,t)),this._$AV.push(e),a=i[++o]}r!==a?.index&&(n=X.nextNode(),r++)}return X.currentNode=P,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class it{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=Z,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=tt(this,t,e),z(t)?t===Z||null==t||""===t?(this._$AH!==Z&&this._$AR(),this._$AH=Z):t!==this._$AH&&t!==K&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):j(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==Z&&z(this._$AH)?this._$AA.nextSibling.data=t:this.T(P.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=Q.createElement(Y(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new et(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=G.get(t.strings);return void 0===e&&G.set(t.strings,e=new Q(t)),e}k(t){U(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const n of t)s===e.length?e.push(i=new it(this.O(T()),this.O(T()),this,this.options)):i=e[s],i._$AI(n),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=k(t).nextSibling;k(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class st{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,n){this.type=1,this._$AH=Z,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=n,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=Z}_$AI(t,e=this,i,s){const n=this.strings;let r=!1;if(void 0===n)t=tt(this,t,e,0),r=!z(t)||t!==this._$AH&&t!==K,r&&(this._$AH=t);else{const s=t;let o,a;for(t=n[0],o=0;o<n.length-1;o++)a=tt(this,s[i+o],e,o),a===K&&(a=this._$AH[o]),r||=!z(a)||a!==this._$AH[o],a===Z?t=Z:t!==Z&&(t+=(a??"")+n[o+1]),this._$AH[o]=a}r&&!s&&this.j(t)}j(t){t===Z?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class nt extends st{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===Z?void 0:t}}class rt extends st{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==Z)}}class ot extends st{constructor(t,e,i,s,n){super(t,e,i,s,n),this.type=5}_$AI(t,e=this){if((t=tt(this,t,e,0)??Z)===K)return;const i=this._$AH,s=t===Z&&i!==Z||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,n=t!==Z&&(i===Z||s);s&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class at{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){tt(this,t)}}const lt={M:E,P:S,A:C,C:1,L:J,R:et,D:j,V:tt,I:it,H:st,N:rt,U:ot,B:nt,F:at},ht=$.litHtmlPolyfillSupport;ht?.(Q,it),($.litHtmlVersions??=[]).push("3.3.2");const ct=globalThis;class dt extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let n=s._$litPart$;if(void 0===n){const t=i?.renderBefore??null;s._$litPart$=n=new it(e.insertBefore(T(),t),t,void 0,i??{})}return n._$AI(t),n})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return K}}dt._$litElement$=!0,dt.finalized=!0,ct.litElementHydrateSupport?.({LitElement:dt});const pt=ct.litElementPolyfillSupport;pt?.({LitElement:dt});(ct.litElementVersions??=[]).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ut=1,gt=2,_t=t=>(...e)=>({_$litDirective$:t,values:e});class mt{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}}
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const{I:ft}=lt,bt=t=>t,wt=()=>document.createComment(""),yt=(t,e,i)=>{const s=t._$AA.parentNode,n=void 0===e?t._$AB:e._$AA;if(void 0===i){const e=s.insertBefore(wt(),n),r=s.insertBefore(wt(),n);i=new ft(e,r,t,t.options)}else{const e=i._$AB.nextSibling,r=i._$AM,o=r!==t;if(o){let e;i._$AQ?.(t),i._$AM=t,void 0!==i._$AP&&(e=t._$AU)!==r._$AU&&i._$AP(e)}if(e!==n||o){let t=i._$AA;for(;t!==e;){const e=bt(t).nextSibling;bt(s).insertBefore(t,n),t=e}}}return i},vt=(t,e,i=t)=>(t._$AI(e,i),t),xt={},$t=(t,e=xt)=>t._$AH=e,kt=t=>{t._$AR(),t._$AA.remove()},At=_t(class extends mt{constructor(){super(...arguments),this.key=Z}render(t,e){return this.key=t,e}update(t,[e,i]){return e!==this.key&&($t(t),this.key=e),i}}),Mt=(t,e,i)=>{const s=new Map;for(let n=e;n<=i;n++)s.set(t[n],n);return s},Et=_t(class extends mt{constructor(t){if(super(t),t.type!==gt)throw Error("repeat() can only be used in text expressions")}dt(t,e,i){let s;void 0===i?i=e:void 0!==e&&(s=e);const n=[],r=[];let o=0;for(const e of t)n[o]=s?s(e,o):o,r[o]=i(e,o),o++;return{values:r,keys:n}}render(t,e,i){return this.dt(t,e,i).values}update(t,[e,i,s]){const n=(t=>t._$AH)(t),{values:r,keys:o}=this.dt(e,i,s);if(!Array.isArray(n))return this.ut=o,r;const a=this.ut??=[],l=[];let h,c,d=0,p=n.length-1,u=0,g=r.length-1;for(;d<=p&&u<=g;)if(null===n[d])d++;else if(null===n[p])p--;else if(a[d]===o[u])l[u]=vt(n[d],r[u]),d++,u++;else if(a[p]===o[g])l[g]=vt(n[p],r[g]),p--,g--;else if(a[d]===o[g])l[g]=vt(n[d],r[g]),yt(t,l[g+1],n[d]),d++,g--;else if(a[p]===o[u])l[u]=vt(n[p],r[u]),yt(t,n[d],n[p]),p--,u++;else if(void 0===h&&(h=Mt(o,u,g),c=Mt(a,d,p)),h.has(a[d]))if(h.has(a[p])){const e=c.get(o[u]),i=void 0!==e?n[e]:null;if(null===i){const e=yt(t,n[d]);vt(e,r[u]),l[u]=e}else l[u]=vt(i,r[u]),yt(t,n[d],i),n[e]=null;u++}else kt(n[p]),p--;else kt(n[d]),d++;for(;u<=g;){const e=yt(t,l[g+1]);vt(e,r[u]),l[u++]=e}for(;d<=p;){const t=n[d++];null!==t&&kt(t)}return this.ut=o,$t(t,l),K}}),St="important",Ct=" !"+St,Ot=_t(class extends mt{constructor(t){if(super(t),t.type!==ut||"style"!==t.name||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,i)=>{const s=t[i];return null==s?e:e+`${i=i.includes("-")?i:i.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${s};`},"")}update(t,[e]){const{style:i}=t.element;if(void 0===this.ft)return this.ft=new Set(Object.keys(e)),this.render(e);for(const t of this.ft)null==e[t]&&(this.ft.delete(t),t.includes("-")?i.removeProperty(t):i[t]=null);for(const t in e){const s=e[t];if(null!=s){this.ft.add(t);const e="string"==typeof s&&s.endsWith(Ct);t.includes("-")||e?i.setProperty(t,e?s.slice(0,-11):s,e?St:""):i[t]=s}}return K}}),Pt=["hidden","icon","switch"],Tt=[...Pt,"label"],zt=["standard","compact","icons"];function Ut(t){const e=t.tile_layout??(t.shorten_cards?"compact":"standard");if(!zt.includes(e))throw Error("tile_layout must be standard, compact or icons.");return{layout:e,showNames:t.show_names??"icons"!==e}}function jt(t,e){return t.header_power??(e?"switch":"icon")}const Ht=t=>"string"==typeof t&&/^(light|switch|input_boolean|group)\.\w+$/.test(t);function Nt(t){if(null!=t.header_power_entity&&!Ht(t.header_power_entity))throw Error("header_power_entity must be a light, switch, input_boolean or group entity ID.");if(null!=t.header_power&&!Tt.includes(t.header_power))throw Error("header_power must be hidden, icon, switch or label.");if(null!=t.tile_power&&!Pt.includes(t.tile_power))throw Error("tile_power must be hidden, icon or switch.");const e=t.entities??(t.entity?[t.entity]:[]);if(!Array.isArray(e))throw Error("entities must be a list.");const i=new Map;for(const t of e){const e="string"==typeof t?{entity:t}:t;if(!/^(light|switch|group)\.[\w]+$/.test(e?.entity))throw Error("Expected a light, switch or group entity ID.");if(null!=e.tile_power&&!Pt.includes(e.tile_power))throw Error("tile_power must be hidden, icon or switch.");i.has(e.entity)||i.set(e.entity,e)}return[...i.values()]}function Rt(t,e){let i=Nt(t);if(!t.entities&&!t.consolidate_entities){const s=e[t.entity]?.attributes.entity_id;if(Array.isArray(s)){const t=s.filter(t=>/^(light|switch|group)\./.test(t));t.length&&(i=Nt({entities:t}))}}return i.map(({entity:s,name:n,tile_power:r})=>{const o=e[s]??{entity_id:s,state:"unavailable",attributes:{}},a=1===i.length?jt(t,!0):r??t.tile_power??"hidden";return{state:o,title:n||Lt(s,o),power:a}})}function Lt(t,e){return e?.attributes.friendly_name||t.split(".").pop().split("_").filter(Boolean).map(t=>t.charAt(0).toUpperCase()+t.slice(1)).join(" ")}function Vt(t,e){const i=Math.min(e.maxK,Math.max(t,e.minK));return e.usesKelvin?{color_temp_kelvin:i}:{color_temp:Math.round(1e6/i)}}const Wt=t=>null!=t.brightness&&Object.keys(t).length>1,Ft=(t,e,i)=>Number.isFinite(t)&&Math.abs(t-e)<=i;function qt(t,e){if(!t||!e||!Ft(t[1],e[1],.5))return!1;const i=Math.abs(t[0]-e[0])%360;return Math.min(i,360-i)<=.5||0===t[1]&&0===e[1]}function Bt(t,e){if("on"!==t?.state)return!1;const i=t.attributes;return(!Wt(e)||i.brightness===e.brightness)&&(e.hs_color?!["white","color_temp"].includes(i.color_mode)&&qt(i.hs_color,e.hs_color):e.color_temp_kelvin||e.color_temp?(!i.color_mode||"color_temp"===i.color_mode)&&(e.color_temp_kelvin?Ft(i.color_temp_kelvin,e.color_temp_kelvin,5):Ft(i.color_temp,e.color_temp,1)):Object.entries(e).every(([t,e])=>"white"===t?"white"===i.color_mode&&Ft(i.brightness,e,1):Array.isArray(e)?e.every((e,s)=>Ft(i[t]?.[s],e,1)):Ft(i[t],e,"brightness"===t?1:0)))}class It{constructor(t){this.byLamp=new Map,this.update=t}cancel(t,e,i){const s=this.byLamp.get(t);if(s){for(const[n,r]of s)e&&e!==n||i&&i!==r||(r.ids.delete(t),r.ids.size||clearTimeout(r.timer),s.delete(n));s.size||this.byLamp.delete(t)}}reconcile(t,e){const i=this.byLamp.get(t);if(i){for(const[s,n]of i)n.sent&&(Bt(e,n.payload)?n.awaitChange.has(t)||this.cancel(t,s):n.awaitChange.delete(t));return this.byLamp.get(t)}}queue(t,e,i,s,n,r){const o=Wt(e)?"color":["brightness","speed","intensity"].find(t=>t in e)||"color",a={payload:e,ids:new Set(t),sent:!1,awaitChange:new Set};for(const i of t){r&&this.byLamp.get(i)?.get(o)?.sent&&Bt(r(i),e)&&a.awaitChange.add(i),Wt(e)&&this.cancel(i,"brightness"),this.cancel(i,o);const t=this.byLamp.get(i)||new Map;t.set(o,a),this.byLamp.set(i,t)}const l=()=>{if(a.ids.size){for(const t of a.ids)this.cancel(t,o,a);this.update()}};a.timer=setTimeout(async()=>{a.sent=!0,a.timer=setTimeout(l,s),await n([...a.ids])||l()},i),this.update()}}const Dt=["hs","rgb","rgbw","rgbww","xy"],Kt=["color_temp","white"],Zt=(t,e)=>Number.isFinite(t)&&t>=0&&t<=e,Gt=t=>Array.isArray(t)&&2===t.length&&Zt(t[0],360)&&Zt(t[1],100);function Xt(t){const e=t.color_mode;if(Kt.includes(e))return"white";const i="rgbww"===e?t.rgbww_color:"rgbw"===e?t.rgbw_color:null;return i&&i.slice(0,3).every(t=>0===t)&&i.slice(3).some(t=>t>0)?"white":Dt.includes(e)?"rgb":e||!t.color_temp_kelvin&&!t.color_temp?!e&&Gt(t.hs_color)?"rgb":void 0:"white"}class Yt{remember(t){if("on"!==t.state)return;const e=t.attributes,i=Xt(e);if(i)if(this.mode=i,"rgb"===i&&Gt(e.hs_color))this.hs=[...e.hs_color];else if("white"===i){const t=e.color_temp_kelvin||e.color_temp&&Math.round(1e6/e.color_temp);(t=>Number.isFinite(t)&&t>0)(t)&&(this.kelvin=t)}}restore(t,e,i,s=!1){const n=this.modeValues(t,e,i,s),r=e.brightness;return!n||n.white||!Number.isInteger(r)||r<1||r>255?n:{...n,brightness:r}}modeValues(t,e,i,s){if("rgb"===t)return{hs_color:this.hs||[0,100]};if("white"!==t)return;const n=e.supported_color_modes||[];return i&&!s?Vt(Math.round(this.kelvin||(i.minK+i.maxK)/2),i):n.includes("white")?{white:e.brightness||255}:n.includes("rgbw")?{rgbw_color:[0,0,0,255]}:n.includes("rgbww")?{rgbww_color:[0,0,0,255,255]}:i?Vt(4e3,i):n.includes("color_temp")?{color_temp_kelvin:4e3}:void 0}}function Jt(t,e,i,s){const n=Math.ceil((t-e)*s/i),r=e+Math.ceil(n*i/s);return Math.min(e+i,r)}const Qt=864e5;const te={warm:"M2 17h20M5 21h14M6 17a6 6 0 0 1 12 0M12 4v3M4 8l2 2M20 8l-2 2",studio:"M12 2a10 10 0 1 1 0 20 10 10 0 1 1 0-20M14 8H3m13 4L10 2M9 16l7-13m-6 13h11M8 12l6 10m1-14L8 21",daylight:"M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2M12 6a6 6 0 1 0 0 12 6 6 0 1 0 0-12",dusk:"M10 3A9.5 9.5 0 1 0 21 15 9 9 0 0 1 10 3ZM17 3v6m-3-3h6",history:"M3 11a9 9 0 1 1 2.5 7M3 5v6h6m3-4v5l3 2",standard:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",compact:"M4 5h16a1 1 0 0 1 1 1v3H3V6a1 1 0 0 1 1-1ZM4 15h16a1 1 0 0 1 1 1v3H3v-3a1 1 0 0 1 1-1Z",code:"m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16",power:"M12 2v10 M6.5 5.4A9 9 0 1 0 17.5 5.4",down:"m6 9 6 6 6-6",up:"m6 15 6-6 6 6",close:"M6 6l12 12M6 18 18 6",plus:"M5 12h14M12 5v14",bulb:"M9 18h6M10 21h4M9 15.2C9 13 5.8 12.2 5.8 8a6.2 6.2 0 1 1 12.4 0c0 4.2-3.2 5-3.2 7.2Z",switch:"M8 5a7 7 0 0 0 0 14h8a7 7 0 0 0 0-14ZM16 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6",offline:"M2 2l20 20M9 18h6M10 21h4M9 15c0-2-3-3-3-7M9 3a6.1 6.1 0 0 1 8 9",unknown:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2.2c-1.4 1-2 1.3-2 2.8M12 17h.01",alert:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 7v6M12 17h.01",sun:"M12 1v2m0 18v2M1 12h2m18 0h2M4.2 4.2l1.5 1.5m12.6 12.6 1.5 1.5M4.2 19.8l1.5-1.5M18.3 5.7l1.5-1.5M12 6.8a5.2 5.2 0 1 0 0 10.4 5.2 5.2 0 1 0 0-10.4",colors:"M12 3a9 9 0 1 0 0 18c1.9 0 2.4-1.4 2-2.6-.7-2-.4-3.4 2.1-3.4H18c2 0 3-1.3 3-3.4C21 6.7 16.8 3 12 3ZM7 12h.2M9 8h.2M13.5 7h.2M17 10h.2",wheel:"M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M12 3v6m0 6v6M4.2 7.5l5.2 3m5.2 3 5.2 3M4.2 16.5l5.2-3m5.2-3 5.2-3M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6",check:"m5 12 4 4L19 6",settings:"M4 7h4m5 0h7M4 17h7m5 0h4M10.5 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM13.5 14.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z"},ee=t=>D`
  <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none"
    stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d=${te[t]}></path>
  </svg>`,ie={lights:["Lights","Освещение"],on:["On","Вкл."],off:["Off","Выкл."],unknown:["Unknown","Неизвестно"],unavailable:["Unavailable","Недоступно"],commandFailed:["Command failed","Ошибка команды"],dismiss:["Dismiss","Закрыть сообщение"],allOff:["All off","Выключить все"],turnOff:["Turn off","Выключить"],turnOn:["Turn on","Включить"],allOn:["All on","Включить все"],allLights:["All lights","Все лампы"],willTurnOn:["Changes turn on the affected lights.","При настройке погашенные лампы включатся."],noControls:["Only power control is available.","Доступно только управление питанием."],setWhite:["Set white","Включить белый свет"],close:["Collapse","Свернуть"],white:["White","Белый"],colors:["Colors","Цвета"],wheel:["Wheel","Круг"],brightness:["Brightness","Яркость"],color_temp:["Temperature","Температура"],intensity:["Intensity","Интенсивность"],speed:["Speed","Скорость"],saturation:["Saturation","Насыщенность"],white_value:["White channel","Канал белого"],warm_white_value:["Warm white","Тёплый белый"],effects_list:["Effect","Эффект"],hue:["Hue","Оттенок"],Red:["Red","Красный"],Orange:["Orange","Оранжевый"],Yellow:["Yellow","Жёлтый"],Green:["Green","Зелёный"],Cyan:["Cyan","Бирюзовый"],Blue:["Blue","Синий"],Purple:["Purple","Фиолетовый"],Pink:["Pink","Розовый"],header:["Card title","Заголовок карточки"],add:["Add a light or switch","Добавить лампу или выключатель"],name:["Display name","Название"],device:["Device","Устройство"],remove:["Remove","Убрать"],up:["Move up","Выше"],down:["Move down","Ниже"],layout:["Layout","Внешний вид"],controls:["Controls","Регуляторы"],advanced:["Advanced","Дополнительно"],columns:["Columns","Столбцы"],header_power:["Header power","Питание в заголовке"],header_power_entity:["Power button controls","Чем управляет кнопка питания"],card_devices:["Devices on this card","Устройства этой карточки"],header_power_hint:["This changes only the header button. Tile controls stay the same.","Настройка меняет только кнопку в заголовке. Плитки работают как прежде."],group_power:["Group power","Общее питание"],tile_power:["Power on tiles","Питание на плитках"],tile_overrides:["Power on individual tiles","Питание на отдельных плитках"],power_default:["Card default","Как на карточке"],power_hidden:["Hidden","Скрыть"],power_icon:["Icon","Значок"],power_switch:["Switch","Тумблер"],power_label:["Icon and text","С подписью"],expanded:["Open controls on load","Сразу раскрывать настройки"],onLoad:["Open on load","При открытии"],closed:["Tiles only","Только плитки"],first:["First device","Первое устройство"],quick_presets:["Quick light presets","Быстрый выбор света"],warm:["Warm","Тёплый"],studio:["Studio","Студия"],daylight:["Daylight","Дневной"],dusk:["Dusk","Сумерки"],service_debounce_ms:["Command delay (ms)","Задержка команды (мс)"],show_power_history:["Power history when offline","История питания при потере связи"],connection:["Connected lights","Подключено ламп"],relayOff:["Power is off","Питание выключено"],relayOn:["Power is on","Питание включено"],relayOffHint:["Use the switch above to restore power.","Подайте питание выключателем вверху."],relayOnHint:["Waiting for the lights to reconnect.","Ожидание подключения ламп."],powerHistory:["Power · last 24 hours","Питание за 24 часа"],now:["Now","Сейчас"],recent:["Recent sessions","Последние включения"],noHistory:["No history available","История недоступна"],tile_layout:["Tile layout","Вид плиток"],layout_standard:["Standard","Обычный"],layout_compact:["Compact","Компактный"],layout_icons:["Bulbs","Лампочки"],show_names:["Show names","Показывать названия"],hide_header:["Hide header","Скрыть заголовок"],show_header_icon:["Show entity icon","Значок устройства"],child_card:["Nested card","Вложенная карточка"],show_slider_percent:["Slider percentages","Значения в процентах"],show_brightness_percent:["Brightness percentage","Яркость в процентах"],full_width_sliders:["Full-width sliders","Регуляторы во всю ширину"],consolidate_entities:["Control the group as one","Управлять группой целиком"],persist_features:["Show controls when off","Регуляторы при выключенном свете"],force_features:["Ignore device capabilities","Показать все возможности"],fixed_white:["Fixed white","Фиксированный белый"],color_picker:["Color wheel","Цветовой круг"],min_color_temp_kelvin:["Minimum K","Минимум K"],max_color_temp_kelvin:["Maximum K","Максимум K"],transition:["Transition (s)","Переход (с)"],icons:["Icons","Значки"]},se=t=>(t?.language||t?.locale?.language||"").startsWith("ru");function ne(t,e){return ie[e]?.[se(t)?1:0]??e}const re=(t,e,i={},s={})=>{const n=new Event(e,{bubbles:void 0===s.bubbles||s.bubbles,cancelable:Boolean(s.cancelable),composed:void 0===s.composed||s.composed});return n.detail=i,t.dispatchEvent(n),n};function oe(t,e,i){const{id:s,disabled:n,on:r}=e,o=e=>ne(t,e),a=t.states[s],l=Date.now(),h=new Intl.DateTimeFormat(t.language||"en",{hour:"2-digit",minute:"2-digit",hourCycle:"h23",timeZone:"local"===t.locale?.time_zone?void 0:t.config?.time_zone}),c=t=>h.format(t),d=e=>{const i=Math.floor(e/6e4),s=se(t)?"ч":"h",n=se(t)?"мин":"min";return e&&!i?`< 1 ${n}`:`${i>=60?Math.floor(i/60)+" "+s+" ":""}${i%60} ${n}`},p=i?.length?function(t,e){const i=e-Qt,s=[];let n;for(const r of t){const t=Date.parse(r.last_changed);!Number.isFinite(t)||t>e||("on"===r.state?n??=t:null!=n&&(t>Math.max(i,n)&&s.push({from:Math.max(i,n),to:t}),n=void 0))}return null!=n&&n<e&&s.push({from:Math.max(i,n),to:e}),s}([...i,a],l):[],u=p.reduce((t,{from:e,to:i})=>t+i-e,0);return I`
    <div class="supply">
      ${ee(n?"unknown":"power")}
      <div>
        <strong>${o(n?"unavailable":r?"relayOn":"relayOff")}</strong>
        <span class="status">${n?e.name:o(r?"relayOnHint":"relayOffHint")}</span>
      </div>
    </div>
    <button class="history" @click=${t=>re(t.currentTarget,"hass-more-info",{entityId:s})}>
      <span class="history-title">${ee("history")}${o("powerHistory")}
        <strong>${i?.length?d(u):o("noHistory")}</strong>
      </span>
      ${i?.length?I`
        <span class="timeline" aria-hidden="true">
          ${p.map(({from:t,to:e})=>I`
            <span style="left: ${100*(1-(l-t)/Qt)}%; width: ${100*(e-t)/Qt}%"></span>`)}
        </span>
        <span class="ticks" dir="ltr">
          ${[1,.75,.5,.25].map(t=>I`<span>${c(l-t*Qt)}</span>`)}
          <span>${o("now")}</span>
        </span>
        ${p.length?I`<span class="recent">${o("recent")}</span>`:Z}
        ${p.slice(-3).reverse().map(({from:t,to:e})=>I`
          <span class="session">
            <span dir="ltr">${c(t)} – ${e===l?o("now"):c(e)}</span>
            <span>${d(e-t)}</span>
          </span>`)}
      `:Z}
    </button>`}const ae=r`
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
  .presets {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(80px, 100%), 1fr));
    gap: 6px;
    margin-bottom: 6px;
  }
  @container (min-width: 361px) and (max-width: 380px) {
    .presets { grid-template-columns: repeat(auto-fit, minmax(74px, 1fr)); }
  }
  .preset {
    flex-direction: column;
    gap: 1px;
    min-height: 76px;
    background: radial-gradient(ellipse at 50% 0%, color-mix(in srgb, var(--tint) 28%, transparent), transparent 88%),
      var(--soft);
    font-size: 13px;
    font-weight: 600;
    overflow-wrap: anywhere;
    border-radius: 13px;
  }
  .preset svg { margin-bottom: 4px; color: color-mix(in srgb, var(--tint) 68%, var(--ink)); }
  .preset small { color: var(--muted); font-size: 11px; font-weight: 500; }
  .preset[aria-pressed=true] { box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--tint) 70%, var(--ink)); }
  @container (max-width: 360px) {
    .presets:has(> :nth-child(4)) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .preset { min-height: 72px; }
  }
  .supply {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 14px;
    border-radius: 13px;
    background: var(--soft);
  }
  .supply svg { color: var(--muted); }
  .history {
    display: grid;
    gap: 0;
    justify-content: stretch;
    text-align: start;
    padding: 10px 6px 2px;
    font-size: 13px;
  }
  .history-title, .ticks, .session {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
  }
  .history-title { font-weight: 500; flex-wrap: wrap; }
  .history-title strong { margin-inline-start: auto; }
  .history-title svg, .session span + span, .ticks, .recent { color: var(--muted); }
  .recent { margin-block: 18px 3px; font-weight: 500; font-size: 12px; }
  .ticks { font-size: 11px; margin-top: 5px; }
  .timeline {
    display: block;
    position: relative;
    height: 16px;
    overflow: hidden;
    margin-top: 12px;
    border-radius: 5px;
    background: repeating-linear-gradient(90deg, var(--line) 0 calc(100% / 48 - 1px), transparent 0 calc(100% / 48));
  }
  .timeline span { position: absolute; background: var(--focus); height: 100%; min-width: 2px; }
  .session { padding: 9px 0; }
  .session + .session { border-top: 1px solid var(--line); }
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
  .range:not(.wide) .value { min-width: 4.2ch; white-space: nowrap; }
  .range.color_temp:not(.wide) .value { min-width: 6.5ch; }
  .collective .range:not(.wide) .value { min-width: 8.5ch; }
  .collective .color_temp:not(.wide) .value { min-width: 12ch; }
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
    .preset:hover, .history:hover { background-color: color-mix(in srgb, var(--ink) 9%, var(--surface)); }
    .power:hover:not(:disabled), .group-select:hover, .fixed-white:hover, .close:hover, .dismiss:hover, .modes [aria-pressed=false]:hover,
    .tiles button.summary:hover { background-color: color-mix(in srgb, var(--ink) 6%, transparent); }
    .single button.summary:hover { color: var(--focus); }
    .swatches button:hover span { transform: scale(1.09); }
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, #controls { transition: none; animation: none; }
  }
`,le={columns:2,tile_power:"hidden",shorten_cards:!1,consolidate_entities:!1,child_card:!1,hide_header:!1,show_header_icon:!1,header:"",persist_features:!1,brightness:!0,color_temp:!0,white_value:!0,warm_white_value:!0,color_picker:!0,effects_list:!1,speed:!0,intensity:!0,fixed_white:!1,force_features:!1,show_slider_percent:!1,full_width_sliders:!1,min_color_temp_kelvin:null,max_color_temp_kelvin:null,transition:0,service_debounce_ms:80,brightness_icon:"weather-sunny",white_icon:"file-word-box",warm_white_icon:"weather-sunset",temperature_icon:"thermometer",speed_icon:"speedometer",intensity_icon:"transit-connection-horizontal"},he=r`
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
`,ce=["brightness","color_temp","white_value","warm_white_value","color_picker","effects_list","speed","intensity","persist_features","fixed_white"],de={brightness_icon:"brightness",temperature_icon:"color_temp",white_icon:"white_value",warm_white_icon:"warm_white_value",speed_icon:"speed",intensity_icon:"intensity"};const pe=(t,e)=>t.reduce((t,i)=>(i.defineId?t[i.defineId]=i:i.promise.then(t=>{void 0===e.registry.get(i.name)&&e.registry.define(i.name,t)}),t),{}),ue=t=>({name:t,promise:customElements.whenDefined(t).then(()=>customElements.get(t))}),ge=1e6,_e=[255,255,255],me=[{key:"warm",kelvin:2700,tone:"#ffad59"},{key:"studio",kelvin:4e3,tone:"#ffe2b3"},{key:"daylight",kelvin:5600,tone:"#9ccfff"},{key:"dusk",hs:[275,65],tone:"#cb94ff"}],fe=[{name:"Red",hs:[0,100],color:"#ff625f"},{name:"Orange",hs:[30,100],color:"#ff9b48"},{name:"Yellow",hs:[60,100],color:"#ffda54"},{name:"Green",hs:[120,100],color:"#54d47c"},{name:"Cyan",hs:[180,100],color:"#37d1da"},{name:"Blue",hs:[240,100],color:"#5186ff"},{name:"Purple",hs:[270,100],color:"#a173fa"},{name:"Pink",hs:[320,100],color:"#f560ae"}],be=["hs","rgb","rgbw","rgbww","white","brightness","color_temp","xy"],we="turn_on",ye="turn_off",ve="all",xe="rgb-light-controller-editor";customElements.define(xe,class extends dt{static get styles(){return he}static get properties(){return{hass:{},_config:{state:!0}}}setConfig(t){this._config=t}_label(t){return ne(this.hass,t)}_change(t){const e={...this._config,...t};for(const i of Object.keys(t))void 0!==e[i]&&""!==e[i]||delete e[i];this._config=e,re(this,"config-changed",{config:e})}_setEntries(t){1!==t.length||t[0].name||t[0].tile_power?this._change({entity:void 0,entities:t.map(t=>t.name||t.tile_power?t:t.entity)}):this._change({entity:t[0].entity,entities:void 0})}_move(t,e,i){const s=[...t];[s[e],s[i]]=[s[i],s[e]],this._setEntries(s)}_entry(t,e,i,s){const{entity:n,name:r}=e,o=this.hass.states[n],a=Lt(n,o),l=this._config.entity&&Array.isArray(o?.attributes.entity_id),h=(t,e,i)=>I`
      <button type="button" aria-label="${this._label(t)} · ${r||a}"
        title=${this._label(t)} ?disabled=${e} @click=${i}>
        ${ee("remove"===t?"close":t)}
      </button>`;return I`
      <div class="entry">
        <span class="entry-icon">${ee(n.startsWith("switch.")?"switch":"bulb")}</span>
        <div class="identity">
          <input type="text" aria-label="${this._label("name")} · ${n}" placeholder=${a}
            .value=${(l?this._config.header:r)||""} @change=${i=>{const s=i.target.value.trim();l?this._change({header:s}):this._setEntries(t.map(t=>t===e?{...t,name:s}:t))}}>
          <select aria-label="${this._label("device")} · ${n}" title=${n}
            @change=${i=>this._setEntries(t.map(t=>t===e?{...t,entity:i.target.value}:t))}>
            <option value=${n} selected>${n}</option>
            ${s.map(t=>I`<option value=${t}>${t}</option>`)}
          </select>
        </div>
        ${h("up",!i,()=>this._move(t,i,i-1))}
        ${h("down",i===t.length-1,()=>this._move(t,i,i+1))}
        ${h("remove",1===t.length,()=>this._setEntries(t.filter(t=>t!==e)))}
      </div>
    `}_checkbox(t,e){const i=this._config[t]??e??le[t];return I`
      <label class="option">
        <span>${this._label(t)}</span>
        <input type="checkbox" name=${t} .checked=${Boolean(i)}
          @change=${e=>this._change({[t]:e.target.checked})}>
      </label>
    `}_powerOption(t,e,i,s,n){return I`
      <label class="option power-option">
        <span>${e}</span>
        <select name=${t} @change=${t=>n(t.target.value)}>
          ${i.map(t=>I`
            <option value=${t} .selected=${t===s}>${this._label(`power_${t}`)}</option>`)}
        </select>
      </label>`}_tileOverrides(t){return I`
      <h3>${this._label("tile_overrides")}</h3>
      ${t.map(e=>this._powerOption(`tile_power_${e.entity}`,e.name||Lt(e.entity,this.hass.states[e.entity]),["default",...Pt],e.tile_power??"default",i=>{const s={...e,tile_power:i};"default"===i&&delete s.tile_power,this._setEntries(t.map(t=>t===e?s:t))}))}
    `}_powerTarget(){const t=this._config.header_power_entity||"",e=this.hass.states,i=Object.keys(e).filter(Ht).sort();return t&&!e[t]&&i.unshift(t),I`
      <label class="power-target field">
        <span>${this._label("header_power_entity")}</span>
        <select name="header_power_entity" @change=${t=>this._change({header_power_entity:t.target.value})}>
          <option value="" .selected=${!t}>${this._label("card_devices")}</option>
          ${i.map(i=>I`
            <option value=${i} .selected=${t===i}>
              ${e[i]?Lt(i,e[i]):this._label("unavailable")} · ${i}
            </option>`)}
        </select>
        ${t?I`<small>${this._label("header_power_hint")}</small>`:Z}
      </label>`}_field(t,e=t,i=!1){return I`
      <label class="field">
        <span>${this._label(e)}</span>
        <input type=${i?"number":"text"} name=${t} min="0" step="any"
          .value=${String(this._config[t]??"")} placeholder=${le[t]??""}
          @input=${e=>this._change({[t]:i&&e.target.value?e.target.valueAsNumber:e.target.value})}>
      </label>
    `}render(){if(!this.hass||!this._config)return Z;const t=Nt(this._config),e=Object.keys(this.hass.states).filter(e=>/^(light|switch|group)\./.test(e)&&!t.some(t=>t.entity===e)).sort(),i=Rt(this._config,this.hass.states),s=i.length,n=i.filter(({state:t})=>t.entity_id.startsWith("light.")).length>1,r=1===s,{layout:o,showNames:a}=Ut(this._config),l=Array.isArray(this.hass.states[this._config.entity]?.attributes.entity_id);return I`
      ${this._field("header")}
      <section>
        <h3>${this._label("lights")}</h3>
        ${Et(t,t=>t.entity,(i,s)=>this._entry(t,i,s,e))}
        ${e.length?I`
          <label class="add">
            ${ee("plus")}${this._label("add")}
            <select aria-label=${this._label("add")} @change=${e=>{this._setEntries([...t,{entity:e.target.value}]),e.target.value=""}}>
              <option value="" disabled selected>${this._label("add")}</option>
              ${e.map(t=>I`<option value=${t}>${Lt(t,this.hass.states[t])} · ${t}</option>`)}
            </select>
          </label>`:Z}
      </section>
      <details open>
        <summary>${this._label("layout")}${ee("down")}</summary>
        ${l?this._checkbox("consolidate_entities"):Z}
        <div class="layouts" role="group" aria-label=${this._label("tile_layout")}>
          ${zt.map(t=>I`
            <button type="button" value=${t} aria-pressed=${o===t}
              @click=${()=>this._change({tile_layout:t,shorten_cards:void 0})}>
              ${ee("icons"===t?"bulb":t)}${this._label(`layout_${t}`)}
            </button>`)}
        </div>
        ${this._checkbox("show_names",a)}
        ${r?Z:I`
          <div class="option">
            <span>${this._label("columns")}</span>
            <div class="columns" role="group" aria-label=${this._label("columns")}>
              ${[1,2,3,4].map(t=>I`
                <button type="button" ?disabled=${t>s} aria-pressed=${t===Math.min(s,this._config.columns??le.columns)}
                  @click=${()=>this._change({columns:t})}>${t}</button>`)}
            </div>
          </div>`}
        ${this._config.hide_header?Z:this._powerOption("header_power",this._label(r?"header_power":"group_power"),Tt,jt(this._config,r),t=>this._change({header_power:t}))}
        ${this._config.hide_header||"hidden"===this._config.header_power?Z:this._powerTarget()}
        ${r?Z:this._powerOption("tile_power",this._label("tile_power"),Pt,this._config.tile_power??le.tile_power,t=>this._change({tile_power:t}))}
        ${n?I`
          <label class="option power-option">
            <span>${this._label("onLoad")}</span>
            <select name="expanded" @change=${t=>{const e=t.target.value;this._change({expanded:"all"===e?"all":"first"===e})}}>
              <option value="closed" .selected=${!this._config.expanded}>${this._label("closed")}</option>
              <option value="first" .selected=${!0===this._config.expanded}>${this._label("first")}</option>
              <option value="all" .selected=${"all"===this._config.expanded}>${this._label("allLights")}</option>
            </select>
          </label>
          ${this._checkbox("quick_presets")}
          ${this._config.header_power_entity&&!this._config.hide_header&&"hidden"!==this._config.header_power?this._checkbox("show_power_history"):Z}`:this._checkbox("expanded",r)}
        ${this._checkbox("show_slider_percent")}
        ${this._checkbox("full_width_sliders")}
      </details>
      <details>
        <summary>${this._label("controls")}${ee("down")}</summary>
        ${ce.map(t=>this._checkbox(t))}
        ${this._checkbox("show_brightness_percent",this._config.show_slider_percent)}
      </details>
      <details>
        <summary>${this._label("advanced")}${ee("down")}</summary>
        ${["show_header_icon","hide_header","child_card","force_features"].map(t=>this._checkbox(t))}
        ${t.length>1?this._tileOverrides(t):Z}
        <div class="fields">
          ${["min_color_temp_kelvin","max_color_temp_kelvin","transition","service_debounce_ms"].map(t=>this._field(t,t,!0))}
        </div>
        <h3>${this._label("icons")}</h3>
        <div class="fields">
          ${Object.entries(de).map(([t,e])=>this._field(t,e))}
        </div>
      </details>
    `}});class $e extends(
/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function(t){return class extends t{createRenderRoot(){const t=this.constructor,{registry:e,elementDefinitions:i,shadowRootOptions:s}=t;i&&!e&&(t.registry=new CustomElementRegistry,Object.entries(i).forEach(([e,i])=>t.registry.define(e,i)));const n=this.renderOptions.creationScope=this.attachShadow({...s,customElements:t.registry});return o(n,this.constructor.elementStyles),n}}}(dt)){static get elementDefinitions(){return pe([ue("ha-card"),ue("ha-icon")],$e)}static get properties(){return{hass:{},config:{},_selected:{state:!0},_groupView:{state:!0},_drag:{state:!0},_commandError:{state:!0}}}static get styles(){return ae}constructor(){super(),this._preferences=new Map,this._adjustments=new It(()=>this.requestUpdate()),this._requests=new Map}setConfig(t){if(!Nt(t).length)throw Error("Provide entity or a non-empty entities list.");if(null!=t.columns&&![1,2,3,4].includes(t.columns))throw Error("columns must be a number from 1 to 4.");const e={...le,...t};this._appearance=Ut(e),e.entity===this.config?.entity&&e.expanded===this.config?.expanded&&e.consolidate_entities===this.config?.consolidate_entities||(this._selected=void 0),this.config=e}static async getConfigElement(){return document.createElement(xe)}static getStubConfig(t){return{entity:Object.keys(t.states).find(t=>t.startsWith("light."))||Object.keys(t.states).find(t=>t.startsWith("switch."))}}willUpdate(){if(!this.config||!this.hass)return;this._lights=Rt(this.config,this.hass.states),this._headerTarget=function(t,e){const i=t.header_power_entity;if(null==i||t.hide_header||"hidden"===t.header_power)return null;const s=e[i];return{id:i,name:Lt(i,s),on:"on"===s?.state,disabled:"on"!==s?.state&&"off"!==s?.state}}(this.config,this.hass.states);const t=new Set(this._lights.map(({state:t})=>t.entity_id));!this._drag||this._drag.id===ve||t.has(this._drag.id)&&!this._isUnavailable(this.hass.states[this._drag.id])||(this._drag=null);for(const e of this._preferences.keys())t.has(e)||this._preferences.delete(e);for(const e of this._adjustments.byLamp.keys())t.has(e)&&!this._isUnavailable(this.hass.states[e])||this._adjustments.cancel(e);const e=e=>(t.has(e)||e===this._headerTarget?.id)&&!this._isUnavailable(this.hass.states[e]);for(const t of this._requests.keys())e(t)||this._requests.delete(t);this._commandError&&!this._commandError.ids.some(e)&&this.clearError();for(const t of this._lights){const{state:e}=t,i=e.entity_id,s=this._preferences.get(i)||{view:"colors",colors:new Yt};this._preferences.set(i,s);const n=this._adjustments.reconcile(i,e);if(this.isEntityOn(e)&&(s.offMode=void 0,n?.has("color")||this._inEffectMode(e)||s.lastReport===e||(s.colors.remember(e),s.lastReport=e)),n){const i={...e.attributes};for(const{payload:t}of n.values())Object.assign(i,t);const s=n.get("color")?.payload;s?.hs_color&&(i.color_mode="hs"),(s?.color_temp_kelvin||s?.color_temp)&&(i.color_mode="color_temp"),s?.white&&(i.color_mode="white"),s?.rgbw_color&&(i.color_mode="rgbw"),s?.rgbww_color&&(i.color_mode="rgbww"),t.state={...e,attributes:i}}}if(this._lamps=this._lights.map(({state:t})=>t).filter(t=>t.entity_id.startsWith("light.")),this._selected===ve?this._lamps.length<2&&this._select(null):this._selected&&!t.has(this._selected)&&(this._selected=void 0),void 0===this._selected){const t=this.config.expanded??1===this._lights.length;this._selected=t===ve&&this._lamps.length>=2?ve:t?this._lights[0].state.entity_id:null}this._syncHistory()}_syncHistory(){const t=this.config.show_power_history&&this._selected===ve&&this._lamps.every(t=>this._isUnavailable(t))&&this._headerTarget?.id,e=t&&this.hass.states[t],i=e?`${t}/${e.last_changed}`:null;if(this._history?.key===i)return;clearTimeout(this._refreshHistory);const s={key:i,id:t,events:t&&this._history?.id===t?this._history.events:null};if(this._history=s,!i||!this.hass.callApi||!this.isConnected)return;const n=`history/period?filter_entity_id=${encodeURIComponent(t)}&minimal_response&no_attributes`;this.hass.callApi("GET",n).then(([t])=>{this._history===s&&(s.events=t,this.requestUpdate())}).catch(()=>{}),this._refreshHistory=setTimeout(()=>{s.key=void 0,this._syncHistory()},3e5)}connectedCallback(){super.connectedCallback(),this.requestUpdate()}disconnectedCallback(){clearTimeout(this._refreshHistory),this._history=null;for(const t of this._adjustments.byLamp.keys())this._adjustments.cancel(t);this._requests.clear(),super.disconnectedCallback()}getCardSize(){if(!this.config||!this.hass)return 1;const t=Rt(this.config,this.hass.states),e=t.length;if(1===e&&(this._isUnavailable(t[0].state)||!this._canAdjust(t[0].state)))return 1;const i=e>1?Math.ceil(e/this.config.columns):0,s=1===e&&this.config.hide_header||(void 0===this._selected?this.config.expanded??1===e:this._selected);return 1+i*("standard"===this._appearance.layout?2:1)+(s?4:0)}_label(t){return ne(this.hass,t)}isEntityOn(t){return"on"===t.state}_isUnavailable(t){return!t||("unavailable"===t.state||"unknown"===t.state)}_colorModes(t){return t.attributes.supported_color_modes||[]}_supportsWhite(t){return this._colorModes(t).some(t=>Kt.includes(t))}_isFixedWhite(){return!0===this.config.fixed_white}_inEffectMode(t){const e=t.attributes.effect;if(!e)return!1;const i=String(e).toLowerCase();return"none"!==i&&"off"!==i}shouldShowFeature(t,e,i=!1){if(this.config.force_features&&!i)return!0;if("speed"===t&&"speed"in e.attributes)return!0;if("intensity"===t&&"intensity"in e.attributes)return!0;if(!i&&this._inEffectMode(e)&&["brightness","colorTemp","color","whiteValue","warmWhiteValue"].includes(t))return!1;const s=this._colorModes(e),n=e.attributes.supported_features||0;let r;switch(t){case"brightness":r=!!(1&n)||"brightness"in e.attributes||s.some(t=>be.includes(t));break;case"colorTemp":r=!!(2&n)||s.includes("color_temp");break;case"effectList":r=!!(4&n)||e.attributes.effect_list&&e.attributes.effect_list.length>0;break;case"color":r=!!(16&n)||s.some(t=>Dt.includes(t));break;case"whiteValue":r=!!(128&n)||"white_value"in e.attributes||s.some(t=>["rgbw","rgbww"].includes(t));break;case"warmWhiteValue":r=s.includes("rgbww");break;default:return!1}return!!r&&!!(i||this.config.persist_features||this.isEntityOn(e))}render(){if(!this.hass||!this.config)return Z;const t=this._lights,e=1===t.length,i=e&&this.config.hide_header?t[0]:t.find(({state:t})=>t.entity_id===this._selected);return I`
      <ha-card class="controller ${this._appearance.layout} ${this.config.child_card?"nested":""}">
        ${e?Z:this._groupHeader(t)}
        ${e?this.config.hide_header&&!this._isUnavailable(t[0].state)?Z:this._tile(t[0],!0):I`<div class="tiles" style="--columns: ${Math.min(this.config.columns,t.length)}">
              ${Et(t,t=>t.state.entity_id,t=>this._tile(t,!1))}
            </div>`}
        ${this._commandError?this._errorMessage():Z}
        ${this._selected===ve?this._groupPanel():Z}
        ${i?At(i.state.entity_id,this._details(i,e)):Z}
      </ha-card>
    `}clearError(){this._commandError=null}_errorMessage(){const{ids:t,message:e}=this._commandError,i=this._lights.filter(({state:e})=>t.includes(e.entity_id)).map(({title:t})=>t);return!i.length&&this._headerTarget&&i.push(this._headerTarget.name),I`
      <div class="command-error" role="alert">
        ${ee("alert")}
        <div>
          <strong>${this._label("commandFailed")} · ${i.join(", ")}</strong>
          ${e?I`<div>${e}</div>`:Z}
        </div>
        <button class="dismiss" aria-label=${this._label("dismiss")} @click=${this.clearError}>${ee("close")}</button>
      </div>
    `}_groupHeader(t){const e=this._selected===ve,i=this._lamps.length>=2?I`
      <button class="group-select" aria-expanded=${e} aria-controls=${e?"controls":Z}
        @click=${()=>this._select(e?null:ve)}>
        ${ee("settings")}${this._label("allLights")}
      </button>`:Z;if(this.config.hide_header)return i;const s=t.filter(({state:t})=>this.isEntityOn(t)).length,n=this.config.header||this.hass.states[this.config.entity]?.attributes.friendly_name||this._label("lights"),r=t.every(({state:t})=>this._isUnavailable(t)),o=se(this.hass)?r?`Недоступно ${t.length} из ${t.length}`:`Включено ${s} из ${t.length}`:r?`${t.length} unavailable`:`${s} of ${t.length} on`;return I`
      <header class="group-header">
        <div class="group-title">
          <h2>${n}</h2>
          <span class="status">${o}</span>
        </div>
        ${i}
        ${this._headerTarget?this._externalPower(jt(this.config,!1)):this._powerControl(jt(this.config,!1),{on:s>0,disabled:r,toggle:()=>this._toggleAll(t,!s)})}
      </header>
    `}_externalPower(t){const{id:e,name:i,on:s,disabled:n}=this._headerTarget;return this._powerControl(t,{name:i,on:s,disabled:n,external:!0,toggle:()=>{s&&this._lights.forEach(({state:t})=>this._adjustments.cancel(t.entity_id)),this._queueCommand([e],{},s?ye:we)}})}_toggleAll(t,e){const i=new Map;for(const{state:s}of t)if(this._adjustments.cancel(s.entity_id),!this._isUnavailable(s)&&this.isEntityOn(s)!==e){const t=s.entity_id.split(".")[0];i.has(t)||i.set(t,[]),i.get(t).push(s.entity_id)}for(const t of i.values())this._queueCommand(t,{},e?we:ye)}_statusParts(t){if(!this.isEntityOn(t))return[this.hass.formatEntityState?.(t)||this._label(t.state)];const e=t.attributes;if(this._inEffectMode(t))return[e.effect];const i=[];if(null!=e.brightness){const s=this._dragValue(t,"brightness",e.brightness);i.push(`${Math.round(100*s/255)}%`)}const s=e.color_temp_kelvin||e.color_temp&&Math.round(ge/e.color_temp);return!s||e.color_mode&&"color_temp"!==e.color_mode?Dt.includes(e.color_mode)&&i.push("RGB"):i.push(`${this._dragValue(t,"color_temp",s)} K`),i.length?i:[this.hass.formatEntityState?.(t)||this._label("on")]}_tone(t){const e=t.attributes,[i,s]=this._dragValue(t,"wheel",e.hs_color||[]),n=this._dragValue(t,"wheel",null)||null!=this._dragValue(t,"saturation",null),r=this._dragValue(t,"color_temp",null);return function(t){const e=t.color_temp_kelvin||t.color_temp&&1e6/t.color_temp;if(e&&(!t.color_mode||"color_temp"===t.color_mode)){const t=Math.max(0,Math.min(1,(e-2200)/4300));return`color-mix(in srgb, #ffae46, #9ecfff ${Math.round(100*t)}%)`}if(t.hs_color){const[e,i]=t.hs_color;return`hsl(${e} ${i}% ${94-.32*i}%)`}return t.rgb_color?`rgb(${t.rgb_color.join(",")})`:"#ffbf63"}({...e,color_mode:n?"hs":r?"color_temp":e.color_mode,hs_color:null==i?null:[i,this._dragValue(t,"saturation",s)],color_temp_kelvin:r??e.color_temp_kelvin})}_powerControl(t,{on:e,disabled:i,toggle:s,name:n,external:r=!1}){if("hidden"===t)return Z;const o=n?this._label(e?"turnOff":"turnOn"):this._label(e?"allOff":"allOn"),a=n?`${i?this._label("unavailable"):o} · ${n}`:o,l="switch"===t;return I`
      <button class="power ${r?"external":n?"individual":"all"} ${l?"toggle":t}"
        role=${l?"switch":Z} aria-checked=${l?e:Z}
        aria-pressed=${l||i||n&&!r?Z:e}
        aria-label=${l?n||this._label("group_power"):a}
        title=${a} ?disabled=${i} @click=${s}>
        ${l&&r?I`<span class="relay-state">${i?"—":this._label(e?"on":"off")}</span>`:Z}
        ${l?I`<span class="track"></span>`:ee("power")}
        ${"label"===t?I`<span>${o}</span>`:Z}
      </button>
    `}_lampPower(t,e,i){return this._powerControl(t,{name:i,on:this.isEntityOn(e),disabled:this._isUnavailable(e),toggle:()=>this._setToggle(e)})}_tile({state:t,title:e,power:i},s){const n=t.entity_id,r=s&&this.config.header||e,o=this._isUnavailable(t),a=this._appearance.showNames||s&&o,l="icons"!==this._appearance.layout||s&&o,h=this._statusParts(t),c=[r,...h].join(" · "),d=this.isEntityOn(t),p=!s||!o&&(Boolean(this._headerTarget)||"hidden"===i||this._canAdjust(t)),u=this._selected===n,g=o?"unknown"===t.state?"unknown":"offline":n.startsWith("switch.")?"switch":"bulb",_=!o&&this.config.show_header_icon&&t.attributes.icon,m=I`
      ${s&&!o&&a&&l&&!this.config.show_header_icon?Z:I`
        <span class="symbol" aria-hidden="true">
          ${_?I`<ha-icon icon=${_}></ha-icon>`:ee(g)}
        </span>`}
      ${a||l?I`
        <span class="caption">
          ${a?I`<span class="name">${r}</span>`:Z}
          ${l?I`
            <span class="status">${h[0]}${h[1]?I`<span> · ${h[1]}</span>`:Z}</span>
          `:Z}
        </span>`:Z}
    `;return I`
      <div class="tile ${s?"single":""} ${d?"on":o?"offline":""} ${u&&p?"active":""}"
        style=${Ot({"--tone":this._tone(t)})}>
        ${p?I`<button class="summary" aria-label=${c} title=${c}
              aria-expanded=${u} aria-controls=${u?"controls":Z}
              @click=${()=>this._select(u?null:n)}>
              ${m}${s?ee(u?"up":"down"):Z}
            </button>`:I`<div class="summary" role="img" aria-label=${c} title=${c}>${m}</div>`}
        ${s&&this.config.hide_header?Z:s&&this._headerTarget?this._externalPower(i):this._lampPower(i,t,r)}
      </div>
    `}_select(t){this._drag=null,this._selected=t}_canAdjust(t){return!t.entity_id.startsWith("switch.")&&(!!(this.isEntityOn(t)||this.config.persist_features||this.config.force_features)&&(!(!this.config.effects_list||!0===this.config.effects_list&&!t.attributes.effect_list?.length)||([["brightness","brightness"],["speed","speed"],["intensity","intensity"],["color_temp","colorTemp"],["white_value","whiteValue"],["warm_white_value","warmWhiteValue"]].some(([e,i])=>this.config[e]&&this.shouldShowFeature(i,t))||this.shouldShowFeature("color",t))))}_details({state:t,title:e,power:i},s){const n=this._isUnavailable(t);if(n&&s)return Z;const r=!n&&this._canAdjust(t),o=!n&&(!s||Boolean(this._headerTarget)||"hidden"===i&&!this.config.hide_header);if(!n&&!o&&!r)return Z;const a=!s||!this.config.hide_header&&!this._appearance.showNames,l=n||"icons"===this._appearance.layout||s&&o,h=s&&this.config.header||e,[c]=this._dragValue(t,"wheel",t.attributes.hs_color||[0]);return I`
      <section id="controls" class="${s?"inline":"panel"}"
        style=${Ot({"--tone":this._tone(t),"--saturated":`hsl(${c} 100% 62%)`})}>
        ${o||a?I`
          <div class="panel-heading">
            <div class="panel-info">
              ${a?I`<h3>${h}</h3>`:Z}
              ${l?I`<span class="status">${this._statusParts(t).join(" · ")}${n?` · ${t.entity_id}`:""}</span>`:Z}
            </div>
            ${o?this._lampPower("label",t,h):Z}
            ${s?Z:I`
              <button class="close" aria-label=${this._label("close")}
                @click=${()=>this._closePanel()}>${ee("up")}</button>`}
          </div>`:Z}
        ${r?this._controls(t):Z}
      </section>
    `}_closePanel(){this.renderRoot.querySelector(".active button.summary, .group-select[aria-expanded=true]")?.focus({preventScroll:!0}),this._select(null)}_groupPanel(){const t=this._lamps.filter(t=>!this._isUnavailable(t)),e=e=>t.filter(t=>this.shouldShowFeature(e,t,!0)),i=e("color"),s=new Map;if(this.config.color_temp&&!this._isFixedWhite())for(const t of e("colorTemp")){const e=this._getColorTempRange(t);e&&s.set(t,e)}const n=this.config.white_value?e("whiteValue"):[],r=this.config.warm_white_value&&!this._isFixedWhite()?e("warmWhiteValue"):[],o=t.filter(t=>this._colorModes(t).includes("white")||this._isFixedWhite()&&this.shouldShowFeature("colorTemp",t,!0)),a=[];(s.size||n.length||r.length||o.length)&&a.push("white"),i.length&&(a.push("colors"),this.config.color_picker&&a.push("wheel"));const l=new Set([...s.keys(),...n,...r,...o]),h=i.filter(t=>l.has(t)&&this.isEntityOn(t)&&!this._inEffectMode(t)),c=i.filter(t=>this.isEntityOn(t)),d=h.length?Xt(h[0].attributes):null,p=d&&h.every(t=>Xt(t.attributes)===d);let u=a.includes(this._groupView)?this._groupView:this.config.quick_presets&&i.length?"colors":a[0];p&&"white"===d&&(u="white"),p&&"rgb"===d&&"white"===u&&(u="colors");const g=c[0]?.attributes.hs_color,_=g&&c.every(({attributes:t})=>!Kt.includes(t.color_mode)&&qt(t.hs_color,g)),m={entity_id:ve,attributes:{hs_color:_?g:null}},[f]=this._dragValue(m,"wheel",m.attributes.hs_color||[]),b="white"===u?"#ffbf63":null!=f?this._tone(m):"var(--focus)",w=t=>this.config[t]?this._groupRange(m,t,e(t),this.config[`${t}_icon`],e=>e.attributes[t],(e,i)=>({[t]:i})):Z,y=(t,e)=>this._groupRange(m,3===e?"white_value":"warm_white_value",t,3===e?this.config.white_icon:this.config.warm_white_icon,t=>this._getWhiteValue(t,e),(t,i)=>this._whitePayload(t,e,i)),v=this._groupEffects(e("effectList")),x=w("brightness"),$=w("speed"),k=w("intensity"),A=a.length||[x,$,k,v].some(t=>t!==Z),M=this.config.quick_presets?this._quickPresets(i,s):Z,E=!t.length&&this._history?.key?"connection":M!==Z?"quick_presets":"allLights";return I`
      <section id="controls" class="panel collective"
        style=${Ot({"--tone":b,"--saturated":null==f?"var(--focus)":`hsl(${f} 100% 62%)`})}>
        <div class="panel-heading">
          <h3>${this._label(E)} ${this._targetCount(t)}</h3>
          <button class="close" aria-label=${this._label("close")} @click=${this._closePanel}>${ee("up")}</button>
        </div>
        ${!t.length&&this._history?.key?oe(this.hass,this._headerTarget,this._history.events):A?t.some(t=>!this.isEntityOn(t))?I`<span class="status notice">${this._label("willTurnOn")}</span>`:Z:I`<span class="status">${this._label(t.length?"noControls":"unavailable")}</span>`}
        ${M}
        ${x}
        ${this._modeButtons(a,u,t=>{this._groupView=t,this._applyToLights(h,e=>this._switchPayload(e,t),0)})}
        ${"white"===u?I`
          ${s.size?this._groupRange(m,"color_temp",[...s.keys()],this.config.temperature_icon,t=>s.get(t).kelvin,(t,e)=>Vt(e,s.get(t)),function(t){const e=t.map(t=>t.minK),i=t.map(t=>t.maxK),s=Math.max(...e),n=Math.min(...i);return s<n?[s,n]:[Math.min(...e),Math.max(...i)]}([...s.values()])):Z}
          ${o.length?I`
            <button class="fixed-white" @click=${()=>this._applyToLights(o,t=>{if(this._colorModes(t).includes("white"))return{white:t.attributes.brightness||255};const e=this._getColorTempRange(t);return e?Vt(4e3,e):{color_temp_kelvin:4e3}})}>${ee("sun")}${this._label("setWhite")}${this._targetCount(o)}</button>`:Z}
          ${y(n,3)}
          ${y(r,4)}
        `:i.length?I`
          ${this._palette(m,u,t=>this._applyToLights(i,()=>({hs_color:t})))}
          ${this._groupRange(m,"saturation",i,"palette",t=>this._dragValue(m,"wheel",t.attributes.hs_color)?.[1],(t,e)=>({hs_color:[t.attributes.hs_color?.[0]??0,e]}),[0,100])}
        `:Z}
        ${v}
        ${$}
        ${k}
      </section>`}_quickPresets(t,e){const i=[...e.keys()],s=me.filter(({hs:s,kelvin:n})=>s?t.length:i.some(t=>n>=e.get(t).minK&&n<=e.get(t).maxK));return s.length?I`
      <div class="presets" role="group" aria-label=${this._label("quick_presets")}>
        ${s.map(({key:s,kelvin:n,hs:r,tone:o})=>{const a=r?t:i,l=t=>r?{hs_color:r}:Vt(n,e.get(t)),h=a.every(t=>Bt(t,l(t)));return I`
            <button class="preset" style=${Ot({"--tint":o})} aria-pressed=${h}
              @click=${()=>{this._groupView=r?"colors":"white",this._applyToLights(a,l)}}>
              ${ee(s)}
              <span>${this._label(s)} ${this._targetCount(a)}</span>
              <small>${r?"RGB":`${n} K`}</small>
            </button>`})}
      </div>`:Z}_targetCount(t){if(t.length===this._lamps.length)return Z;const e=new Set(t.map(t=>t.entity_id)),i=this._lights.filter(({state:t})=>e.has(t.entity_id)).map(({title:t})=>t);return I`<small class="targets" title=${i.join(", ")}>${t.length}/${this._lamps.length}</small>`}_groupRange(t,e,i,s,n,r,o=["brightness"===e?1:0,255]){if(!i.length)return Z;const[a,l]=o,h=i.filter(t=>this.isEntityOn(t)),c=function(t,e=0){const i=t.filter(Number.isFinite);return i.length?{value:Math.round(i.reduce((t,e)=>t+e,0)/i.length),min:Math.min(...i),max:Math.max(...i)}:{value:e,min:null,max:null}}((h.length?h:i).map(n),Math.round((a+l)/2)),d=Math.max(a,Math.min(l,c.value));return this._range(t,e,s,a,l,d,t=>this._applyToLights(i,e=>r(e,t.target.valueAsNumber)),{...c,targets:i})}_groupEffects(t){if(!this.config.effects_list||!t.length)return Z;const e=new Map;for(const i of t)for(const t of this._effectsFor(i)){const s=i.attributes.effect_list;s?.length&&!s.includes(t)||(e.has(t)||e.set(t,[]),e.get(t).push(i))}if(!e.size)return Z;const i=t[0].attributes.effect,s=t.every(t=>t.attributes.effect===i)?i:null;return I`
      <label class="effects">
        ${this._label("effects_list")}
        <select @change=${t=>{const i=t.target.value;this._applyToLights(e.get(i),()=>({effect:i}))}}>
          ${e.has(s)?Z:I`<option value="" selected disabled>—</option>`}
          ${[...e].map(([t,e])=>I`
            <option value=${t} .selected=${s===t}>
              ${t}${e.length<this._lamps.length?` (${e.length}/${this._lamps.length})`:""}
            </option>`)}
        </select>
      </label>`}_controls(t){const e=this._preferences.get(t.entity_id),i=this.shouldShowFeature("color",t),s=this._supportsWhite(t)||this.shouldShowFeature("colorTemp",t)||this.shouldShowFeature("whiteValue",t),n=this.isEntityOn(t)||this._adjustments.byLamp.get(t.entity_id)?.has("color"),r=n?Xt(t.attributes):e.offMode||Xt(t.attributes)||e.colors.mode,o="white"===(!i||s&&"white"===r?"white":"rgb")?"white":this.config.color_picker?e.view:"colors",a=[];return s&&a.push("white"),i&&(a.push("colors"),this.config.color_picker&&a.push("wheel")),I`
      ${this._createSlider(t,"brightness")}
      ${this._modeButtons(a,o,i=>{"white"!==i&&(e.view=i),n||(e.offMode="white"===i?"white":"rgb");const s=this._switchPayload(t,i);s&&this._queueCommand([t.entity_id],s,void 0,0),this.requestUpdate()})}
      ${"white"===o?I`
        ${this._isFixedWhite()?Z:this._createColorTemperature(t)}
        ${this._createWhiteSlider(t,"white_value")}
        ${this._isFixedWhite()?Z:this._createWhiteSlider(t,"warm_white_value")}
      `:I`
        ${this._palette(t,o,e=>this._callService({hs_color:e},t))}
        ${this._createSaturationSlider(t)}
      `}
      ${this._createEffectList(t)}
      ${this._createSlider(t,"speed")}
      ${this._createSlider(t,"intensity")}
    `}_modeButtons(t,e,i){return t.length<2?Z:I`
      <div class="modes">
        ${t.map(t=>I`
          <button aria-pressed=${e===t} @click=${()=>i(t)}>
            ${ee("white"===t?"sun":t)}${this._label(t)}
          </button>`)}
      </div>`}_switchPayload(t,e){const i="white"===e?"white":"rgb";if(!function(t,e){return"on"===t.state&&Xt(t.attributes)!==e}(t,i))return;const{colors:s}=this._preferences.get(t.entity_id);s.remember(t);const n=this.shouldShowFeature("colorTemp",t,!0)?this._getColorTempRange(t):null;return s.restore(i,t.attributes,n,this._isFixedWhite())}_palette(t,e,i){if("wheel"===e)return this._createColorPicker(t,i);const s=t.attributes.hs_color||[0,0],n=this.config.preset_colors||fe;return I`
      <div class="swatches">
        ${n.map(t=>{const e=Math.abs(s[0]-t.hs[0])%360,n=Math.min(e,360-e)<15&&s[1]>50;return I`
            <button style=${Ot({"--swatch":t.color})} aria-pressed=${n}
              title=${this._label(t.name)} aria-label=${this._label(t.name)}
              @click=${()=>i(t.hs)}>
              <span>${n?ee("check"):Z}</span>
            </button>
          `})}
      </div>
    `}_createColorPicker(t,e){const[i,s]=this._dragValue(t,"wheel",t.attributes.hs_color||[0,0]),n=t.attributes.hs_color||"wheel"===this._drag?.key?this._dragValue(t,"saturation",s):s,r=(i-90)*Math.PI/180,o=50+Math.cos(r)*n/2,a=50+Math.sin(r)*n/2;return I`
      <div class="wheel" tabindex="0" role="slider" aria-label=${this._label("hue")}
        aria-valuemin="0" aria-valuemax="359" aria-valuenow=${Math.round(i)%360}
        @pointerdown=${e=>{0===e.button&&e.isPrimary&&(e.currentTarget.setPointerCapture(e.pointerId),this._wheelMove(e,t))}}
        @pointermove=${e=>{e.currentTarget.hasPointerCapture(e.pointerId)&&this._wheelMove(e,t)}}
        @pointerup=${i=>{i.currentTarget.hasPointerCapture(i.pointerId)&&(this._wheelMove(i,t),e(this._drag.value),this._drag=null)}}
        @pointercancel=${()=>{this._drag=null}}
        @keydown=${t=>{const s={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1};if(!s[t.key])return;t.preventDefault();const r=(i+360+s[t.key]*(t.shiftKey?10:1))%360;e([r,n])}}>
        <span style="left: ${o}%; top: ${a}%"></span>
      </div>
    `}_wheelMove(t,e){const i=t.currentTarget.getBoundingClientRect(),s=(t.clientX-i.left)/i.width-.5,n=(t.clientY-i.top)/i.height-.5,r=Math.round(180*Math.atan2(n,s)/Math.PI+450)%360,o=Math.min(100,Math.round(200*Math.hypot(s,n)));this._drag={id:e.entity_id,key:"wheel",value:[r,o]}}_dragValue(t,e,i){const s=this._drag;if(s?.key!==e)return i;if(s.id===t.entity_id)return s.value;if(s.id!==ve||!t.entity_id.startsWith("light.")||!this.isEntityOn(t))return i;const n={wheel:"color",saturation:"color",brightness:"brightness",color_temp:"colorTemp"}[e];return n&&this.shouldShowFeature(n,t,!0)?s.value:i}_range(t,e,i,s,n,r,o,a){const l=this._dragValue(t,e,r),h=n>s?100*(l-s)/(n-s):0,c="brightness"===e?this.config.show_brightness_percent??this.config.show_slider_percent:this.config.show_slider_percent,d=t=>"color_temp"===e?t:Math.round(100*t/n),p="color_temp"===e?" K":"%",u=a&&d(a.min)!==d(a.max),g=a&&this._drag?.key!==e,_=g&&null===a.min?"—":g&&u?`${d(a.min)}–${d(a.max)}${p}`:`${d(l)}${p}`,m=this._label(e);return I`
      <label class="range ${this.config.full_width_sliders?"wide":""} ${e}">
        <span class="range-title" title=${m}>
          <ha-icon icon="hass:${i}"></ha-icon><span>${m}</span>
          ${a?this._targetCount(a.targets):Z}
        </span>
        <input type="range" min=${s} max=${n} .value=${String(l)}
          aria-label=${m} aria-valuetext=${_} style="--fill: ${h}%"
          @input=${i=>{this._drag={id:t.entity_id,key:e,value:i.target.valueAsNumber}}}
          @pointercancel=${()=>{this._drag=null}}
          @change=${t=>{o(t),this._drag=null}}>
        ${c||u||"color_temp"===e?I`<span class="value">${_}</span>`:Z}
      </label>
    `}_createSlider(t,e){if(!this.config[e]||!this.shouldShowFeature(e,t))return Z;const i=t.attributes[e]??0;return this._range(t,e,this.config[`${e}_icon`],"brightness"===e?1:0,255,i,i=>this._setAttrValue(i,t,e))}_createSaturationSlider(t){const e=this._dragValue(t,"wheel",t.attributes.hs_color||[0,0]);return this._range(t,"saturation","palette",0,100,Math.round(e[1]),e=>this._setSaturation(e,t))}_setSaturation(t,e){const i=parseInt(t.target.value,10);if(isNaN(i))return;const s=e.attributes.hs_color||[0,0];Math.round(s[1])!==i&&this._callService({hs_color:[s[0],i]},e)}_getColorTempRange(t){const e=t.attributes,i=void 0!==e.min_color_temp_kelvin;let s,n,r;if(i){if(s=e.color_temp_kelvin,n=e.min_color_temp_kelvin,r=e.max_color_temp_kelvin,!n||!r)return null}else{const t=e.min_mireds,i=e.max_mireds;if(!t||!i)return null;s=e.color_temp?Math.round(ge/e.color_temp):null,n=Math.round(ge/i),r=Math.round(ge/t)}const o="number"==typeof s&&Number.isFinite(s)&&s>0?s:null,a=this._parseKelvinConfig(this.config.min_color_temp_kelvin)??n,l=this._parseKelvinConfig(this.config.max_color_temp_kelvin)??r,h=this._clampKelvin(Math.min(a,l),n,r),c=this._clampKelvin(Math.max(a,l),n,r),d=null===o?null:this._clampKelvin(o,h,c);return h>c?null:(n=h,r=c,{usesKelvin:i,kelvin:d,minK:n,maxK:r})}_parseKelvinConfig(t){if(null==t||""===t)return null;const e=Number.parseInt(t,10);return Number.isFinite(e)&&e>0?e:null}_clampKelvin(t,e,i){return Math.min(Math.max(t,e),i)}_createColorTemperature(t){if(!1===this.config.color_temp)return I``;if(!this.shouldShowFeature("colorTemp",t))return I``;const e=this._getColorTempRange(t);if(!e)return I``;const{kelvin:i,minK:s,maxK:n}=e;return this._range(t,"color_temp",this.config.temperature_icon,s,n,i??Math.round((s+n)/2),i=>{const s=i.target.valueAsNumber;this._callService(Vt(s,e),t)})}_getWhiteValue(t,e=3){const{rgbw_color:i,rgbww_color:s,white_value:n}=t.attributes;return i&&3===e?i[3]??0:s&&e<s.length?s[e]??0:3===e&&void 0!==n?n??0:0}_createWhiteSlider(t,e){const i="warm_white_value"===e;if(!this.config[e]||!this.shouldShowFeature(i?"warmWhiteValue":"whiteValue",t))return Z;const s=i?4:3;return this._range(t,e,i?this.config.warm_white_icon:this.config.white_icon,0,255,this._getWhiteValue(t,s),e=>this._callService(this._whitePayload(t,s,e.target.valueAsNumber),t))}_effectsFor(t){const e=this.config.effects_list;return Array.isArray(e)?e:"string"==typeof e&&this.hass.states[e]?this.hass.states[e].attributes.options||[]:t.attributes.effect_list||[]}_createEffectList(t){if(!this.config.effects_list||!this.config.persist_features&&!this.isEntityOn(t))return Z;const e=this._effectsFor(t);return e.length?I`
      <label class="effects">
        ${this._label("effects_list")}
        <select @change=${e=>this._setEffect(e,t)}>
          ${e.includes(t.attributes.effect)?Z:I`<option value="" selected disabled>${t.attributes.effect||"—"}</option>`}
          ${e.map(e=>I`
            <option value=${e} .selected=${e===t.attributes.effect}>${e}</option>
          `)}
        </select>
      </label>
    `:Z}_setAttrValue(t,e,i){const s=parseInt(t.target.value,10);isNaN(s)||parseInt(e.attributes[i],10)===s||this._callService({[i]:s},e)}_whitePayload(t,e,i){const s=this._colorModes(t),{rgbw_color:n,rgbww_color:r,rgb_color:o}=t.attributes;if(s.includes("rgbw")&&3===e){const t=n?n.slice(0,3):o||_e;return{rgbw_color:[t[0],t[1],t[2],i]}}if(s.includes("rgbww")){let t;if(r)t=r;else if(n)t=[n[0],n[1],n[2],n[3],0];else{const e=o||_e;t=[e[0],e[1],e[2],0,0]}const s=[...t];return s[e]=i,{rgbww_color:s}}return{white_value:i}}_setToggle(t){const e=this.isEntityOn(t)?ye:we;this._callService({},t,e)}_setEffect(t,e){t.target.value&&this._callService({effect:t.target.value},e)}_callService(t,e,i){this._isUnavailable(e)||this._queueCommand([e.entity_id],t,i)}_applyToLights(t,e,i){for(const{ids:s,payload:n}of function(t,e){const i=new Map;for(const s of t){if(!s.entity_id.startsWith("light.")||!["on","off"].includes(s.state))continue;const t=e(s);if(!t)continue;const n=JSON.stringify(t);i.has(n)||i.set(n,{payload:t,ids:[]}),i.get(n).ids.push(s.entity_id)}return[...i.values()]}(t,e))this._queueCommand(s,n,void 0,i)}_queueCommand(t,e,i,s=this.config.service_debounce_ms){if(i||e.effect)return t.forEach(t=>this._adjustments.cancel(t)),this._executeService(e,t,i),void this.requestUpdate();const n=Math.max(0,parseFloat(this.config.transition)||0);this._adjustments.queue(t,e,Number.isFinite(s)&&s>=0?s:le.service_debounce_ms,2500+1e3*n,t=>this._sendAdjustment(e,t),t=>this.hass.states[t])}async _sendAdjustment(t,e){if(!t.brightness||!t.hs_color&&!t.color_temp_kelvin)return this._executeService(t,e);const i=t=>"ha_ledvance_lights"===this.hass.entities?.[t]?.platform||Array.isArray(this.config.ledvance_entities)&&this.config.ledvance_entities.includes(t),s=[e.filter(t=>!i(t)),e.filter(i)],n=await Promise.all(s.map(async(e,i)=>{for(const s of function(t,e){if(!e||!t.brightness)return[t];if(t.hs_color)return[{hs_color:t.hs_color}];if(!t.color_temp_kelvin)return[t];const i=t.color_temp_kelvin;return[{color_temp_kelvin:i>=2700&&i<=6500?Jt(i,2700,3800,1e3):i},{brightness:Jt(t.brightness,0,255,990)}]}(t,1===i)){if(!(e=e.filter(e=>this._adjustments.byLamp.get(e)?.get("color")?.payload===t&&!(s.brightness&&this._adjustments.byLamp.get(e)?.has("brightness"))&&"on"===this.hass.states[e]?.state)).length)break;if(!await this._executeService(s,e))return!1}return!0}));return n.every(Boolean)}async _executeService(t,e,i){const s=e.filter(t=>!this._isUnavailable(this.hass.states[t]));if(!s.length)return!1;let n=s[0].split(".")[0];"group"===n&&(n="homeassistant");const r=parseFloat(this.config.transition)||0;r>0&&"light"===n&&(t={...t,transition:r});const o=Symbol();s.forEach(t=>this._requests.set(t,o));const a=t=>this._requests.get(t)===o;try{return await this.hass.callService(n,i||we,{entity_id:1===s.length?s[0]:s,...t}),this._commandError?.ids.some(a)&&this.clearError(),!0}catch(t){const e=s.filter(a),i="string"==typeof t?t:t?.message;return e.length&&(this._commandError={ids:e,message:i}),!1}finally{s.filter(a).forEach(t=>this._requests.delete(t))}}}customElements.define("rgb-light-controller",$e),window.customCards=window.customCards||[],window.customCards.push({type:"rgb-light-controller",name:"RGB Light Controller",description:"Control lights and switches"})})();