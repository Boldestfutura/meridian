// www/lit-all.min.js
var t = globalThis;
var s = t.ShadowRoot && (void 0 === t.ShadyCSS || t.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype;
var i = Symbol();
var e = /* @__PURE__ */ new WeakMap();
var n = class {
  constructor(t3, s2, e2) {
    if (this._$cssResult$ = true, e2 !== i) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t3, this.t = s2;
  }
  get styleSheet() {
    let t3 = this.i;
    const i2 = this.t;
    if (s && void 0 === t3) {
      const s2 = void 0 !== i2 && 1 === i2.length;
      s2 && (t3 = e.get(i2)), void 0 === t3 && ((this.i = t3 = new CSSStyleSheet()).replaceSync(this.cssText), s2 && e.set(i2, t3));
    }
    return t3;
  }
  toString() {
    return this.cssText;
  }
};
var r = (t3) => new n("string" == typeof t3 ? t3 : t3 + "", void 0, i);
var o = (t3, ...s2) => {
  const e2 = 1 === t3.length ? t3[0] : s2.reduce((s3, i2, e3) => s3 + ((t4) => {
    if (true === t4._$cssResult$) return t4.cssText;
    if ("number" == typeof t4) return t4;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + t4 + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(i2) + t3[e3 + 1], t3[0]);
  return new n(e2, t3, i);
};
var h = (i2, e2) => {
  if (s) i2.adoptedStyleSheets = e2.map((t3) => t3 instanceof CSSStyleSheet ? t3 : t3.styleSheet);
  else for (const s2 of e2) {
    const e3 = document.createElement("style"), n2 = t.litNonce;
    void 0 !== n2 && e3.setAttribute("nonce", n2), e3.textContent = s2.cssText, i2.appendChild(e3);
  }
};
var c = s ? (t3) => t3 : (t3) => t3 instanceof CSSStyleSheet ? ((t4) => {
  let s2 = "";
  for (const i2 of t4.cssRules) s2 += i2.cssText;
  return r(s2);
})(t3) : t3;
var { is: l, defineProperty: a, getOwnPropertyDescriptor: u, getOwnPropertyNames: d, getOwnPropertySymbols: f, getPrototypeOf: p } = Object;
var v = globalThis;
var y = v.trustedTypes;
var m = y ? y.emptyScript : "";
var b = v.reactiveElementPolyfillSupport;
var g = (t3, s2) => t3;
var w = { toAttribute(t3, s2) {
  switch (s2) {
    case Boolean:
      t3 = t3 ? m : null;
      break;
    case Object:
    case Array:
      t3 = null == t3 ? t3 : JSON.stringify(t3);
  }
  return t3;
}, fromAttribute(t3, s2) {
  let i2 = t3;
  switch (s2) {
    case Boolean:
      i2 = null !== t3;
      break;
    case Number:
      i2 = null === t3 ? null : Number(t3);
      break;
    case Object:
    case Array:
      try {
        i2 = JSON.parse(t3);
      } catch (t4) {
        i2 = null;
      }
  }
  return i2;
} };
var _ = (t3, s2) => !l(t3, s2);
var S = { attribute: true, type: String, converter: w, reflect: false, hasChanged: _ };
Symbol.metadata ??= Symbol("metadata"), v.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var $ = class extends HTMLElement {
  static addInitializer(t3) {
    this.o(), (this.l ??= []).push(t3);
  }
  static get observedAttributes() {
    return this.finalize(), this.u && [...this.u.keys()];
  }
  static createProperty(t3, s2 = S) {
    if (s2.state && (s2.attribute = false), this.o(), this.elementProperties.set(t3, s2), !s2.noAccessor) {
      const i2 = Symbol(), e2 = this.getPropertyDescriptor(t3, i2, s2);
      void 0 !== e2 && a(this.prototype, t3, e2);
    }
  }
  static getPropertyDescriptor(t3, s2, i2) {
    const { get: e2, set: n2 } = u(this.prototype, t3) ?? { get() {
      return this[s2];
    }, set(t4) {
      this[s2] = t4;
    } };
    return { get() {
      return e2?.call(this);
    }, set(s3) {
      const r2 = e2?.call(this);
      n2.call(this, s3), this.requestUpdate(t3, r2, i2);
    }, configurable: true, enumerable: true };
  }
  static getPropertyOptions(t3) {
    return this.elementProperties.get(t3) ?? S;
  }
  static o() {
    if (this.hasOwnProperty(g("elementProperties"))) return;
    const t3 = p(this);
    t3.finalize(), void 0 !== t3.l && (this.l = [...t3.l]), this.elementProperties = new Map(t3.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(g("finalized"))) return;
    if (this.finalized = true, this.o(), this.hasOwnProperty(g("properties"))) {
      const t4 = this.properties, s2 = [...d(t4), ...f(t4)];
      for (const i2 of s2) this.createProperty(i2, t4[i2]);
    }
    const t3 = this[Symbol.metadata];
    if (null !== t3) {
      const s2 = litPropertyMetadata.get(t3);
      if (void 0 !== s2) for (const [t4, i2] of s2) this.elementProperties.set(t4, i2);
    }
    this.u = /* @__PURE__ */ new Map();
    for (const [t4, s2] of this.elementProperties) {
      const i2 = this.p(t4, s2);
      void 0 !== i2 && this.u.set(i2, t4);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t3) {
    const s2 = [];
    if (Array.isArray(t3)) {
      const i2 = new Set(t3.flat(1 / 0).reverse());
      for (const t4 of i2) s2.unshift(c(t4));
    } else void 0 !== t3 && s2.push(c(t3));
    return s2;
  }
  static p(t3, s2) {
    const i2 = s2.attribute;
    return false === i2 ? void 0 : "string" == typeof i2 ? i2 : "string" == typeof t3 ? t3.toLowerCase() : void 0;
  }
  constructor() {
    super(), this.v = void 0, this.isUpdatePending = false, this.hasUpdated = false, this.m = null, this._();
  }
  _() {
    this.S = new Promise((t3) => this.enableUpdating = t3), this._$AL = /* @__PURE__ */ new Map(), this.$(), this.requestUpdate(), this.constructor.l?.forEach((t3) => t3(this));
  }
  addController(t3) {
    (this.P ??= /* @__PURE__ */ new Set()).add(t3), void 0 !== this.renderRoot && this.isConnected && t3.hostConnected?.();
  }
  removeController(t3) {
    this.P?.delete(t3);
  }
  $() {
    const t3 = /* @__PURE__ */ new Map(), s2 = this.constructor.elementProperties;
    for (const i2 of s2.keys()) this.hasOwnProperty(i2) && (t3.set(i2, this[i2]), delete this[i2]);
    t3.size > 0 && (this.v = t3);
  }
  createRenderRoot() {
    const t3 = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return h(t3, this.constructor.elementStyles), t3;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(true), this.P?.forEach((t3) => t3.hostConnected?.());
  }
  enableUpdating(t3) {
  }
  disconnectedCallback() {
    this.P?.forEach((t3) => t3.hostDisconnected?.());
  }
  attributeChangedCallback(t3, s2, i2) {
    this._$AK(t3, i2);
  }
  C(t3, s2) {
    const i2 = this.constructor.elementProperties.get(t3), e2 = this.constructor.p(t3, i2);
    if (void 0 !== e2 && true === i2.reflect) {
      const n2 = (void 0 !== i2.converter?.toAttribute ? i2.converter : w).toAttribute(s2, i2.type);
      this.m = t3, null == n2 ? this.removeAttribute(e2) : this.setAttribute(e2, n2), this.m = null;
    }
  }
  _$AK(t3, s2) {
    const i2 = this.constructor, e2 = i2.u.get(t3);
    if (void 0 !== e2 && this.m !== e2) {
      const t4 = i2.getPropertyOptions(e2), n2 = "function" == typeof t4.converter ? { fromAttribute: t4.converter } : void 0 !== t4.converter?.fromAttribute ? t4.converter : w;
      this.m = e2, this[e2] = n2.fromAttribute(s2, t4.type), this.m = null;
    }
  }
  requestUpdate(t3, s2, i2) {
    if (void 0 !== t3) {
      if (i2 ??= this.constructor.getPropertyOptions(t3), !(i2.hasChanged ?? _)(this[t3], s2)) return;
      this.T(t3, s2, i2);
    }
    false === this.isUpdatePending && (this.S = this.M());
  }
  T(t3, s2, i2) {
    this._$AL.has(t3) || this._$AL.set(t3, s2), true === i2.reflect && this.m !== t3 && (this.k ??= /* @__PURE__ */ new Set()).add(t3);
  }
  async M() {
    this.isUpdatePending = true;
    try {
      await this.S;
    } catch (t4) {
      Promise.reject(t4);
    }
    const t3 = this.scheduleUpdate();
    return null != t3 && await t3, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this.v) {
        for (const [t5, s3] of this.v) this[t5] = s3;
        this.v = void 0;
      }
      const t4 = this.constructor.elementProperties;
      if (t4.size > 0) for (const [s3, i2] of t4) true !== i2.wrapped || this._$AL.has(s3) || void 0 === this[s3] || this.T(s3, this[s3], i2);
    }
    let t3 = false;
    const s2 = this._$AL;
    try {
      t3 = this.shouldUpdate(s2), t3 ? (this.willUpdate(s2), this.P?.forEach((t4) => t4.hostUpdate?.()), this.update(s2)) : this.A();
    } catch (s3) {
      throw t3 = false, this.A(), s3;
    }
    t3 && this._$AE(s2);
  }
  willUpdate(t3) {
  }
  _$AE(t3) {
    this.P?.forEach((t4) => t4.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = true, this.firstUpdated(t3)), this.updated(t3);
  }
  A() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = false;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this.S;
  }
  shouldUpdate(t3) {
    return true;
  }
  update(t3) {
    this.k &&= this.k.forEach((t4) => this.C(t4, this[t4])), this.A();
  }
  updated(t3) {
  }
  firstUpdated(t3) {
  }
};
$.elementStyles = [], $.shadowRootOptions = { mode: "open" }, $[g("elementProperties")] = /* @__PURE__ */ new Map(), $[g("finalized")] = /* @__PURE__ */ new Map(), b?.({ ReactiveElement: $ }), (v.reactiveElementVersions ??= []).push("2.0.4");
var T = globalThis;
var x = T.trustedTypes;
var E = x ? x.createPolicy("lit-html", { createHTML: (t3) => t3 }) : void 0;
var C = "$lit$";
var P = `lit$${Math.random().toFixed(9).slice(2)}$`;
var A = "?" + P;
var M = `<${A}>`;
var k = document;
var U = () => k.createComment("");
var V = (t3) => null === t3 || "object" != typeof t3 && "function" != typeof t3;
var O = Array.isArray;
var R = (t3) => O(t3) || "function" == typeof t3?.[Symbol.iterator];
var N = "[ 	\n\f\r]";
var L = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g;
var z = /-->/g;
var j = />/g;
var H = RegExp(`>|${N}(?:([^\\s"'>=/]+)(${N}*=${N}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g");
var I = /'/g;
var D = /"/g;
var B = /^(?:script|style|textarea|title)$/i;
var W = (t3) => (s2, ...i2) => ({ _$litType$: t3, strings: s2, values: i2 });
var Z = W(1);
var q = W(2);
var F = W(3);
var G = Symbol.for("lit-noChange");
var J = Symbol.for("lit-nothing");
var K = /* @__PURE__ */ new WeakMap();
var Y = k.createTreeWalker(k, 129);
function Q(t3, s2) {
  if (!O(t3) || !t3.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return void 0 !== E ? E.createHTML(s2) : s2;
}
var X = (t3, s2) => {
  const i2 = t3.length - 1, e2 = [];
  let n2, r2 = 2 === s2 ? "<svg>" : 3 === s2 ? "<math>" : "", o2 = L;
  for (let s3 = 0; s3 < i2; s3++) {
    const i3 = t3[s3];
    let h2, c2, l2 = -1, a2 = 0;
    for (; a2 < i3.length && (o2.lastIndex = a2, c2 = o2.exec(i3), null !== c2); ) a2 = o2.lastIndex, o2 === L ? "!--" === c2[1] ? o2 = z : void 0 !== c2[1] ? o2 = j : void 0 !== c2[2] ? (B.test(c2[2]) && (n2 = RegExp("</" + c2[2], "g")), o2 = H) : void 0 !== c2[3] && (o2 = H) : o2 === H ? ">" === c2[0] ? (o2 = n2 ?? L, l2 = -1) : void 0 === c2[1] ? l2 = -2 : (l2 = o2.lastIndex - c2[2].length, h2 = c2[1], o2 = void 0 === c2[3] ? H : '"' === c2[3] ? D : I) : o2 === D || o2 === I ? o2 = H : o2 === z || o2 === j ? o2 = L : (o2 = H, n2 = void 0);
    const u2 = o2 === H && t3[s3 + 1].startsWith("/>") ? " " : "";
    r2 += o2 === L ? i3 + M : l2 >= 0 ? (e2.push(h2), i3.slice(0, l2) + C + i3.slice(l2) + P + u2) : i3 + P + (-2 === l2 ? s3 : u2);
  }
  return [Q(t3, r2 + (t3[i2] || "<?>") + (2 === s2 ? "</svg>" : 3 === s2 ? "</math>" : "")), e2];
};
var tt = class _tt {
  constructor({ strings: t3, _$litType$: s2 }, i2) {
    let e2;
    this.parts = [];
    let n2 = 0, r2 = 0;
    const o2 = t3.length - 1, h2 = this.parts, [c2, l2] = X(t3, s2);
    if (this.el = _tt.createElement(c2, i2), Y.currentNode = this.el.content, 2 === s2 || 3 === s2) {
      const t4 = this.el.content.firstChild;
      t4.replaceWith(...t4.childNodes);
    }
    for (; null !== (e2 = Y.nextNode()) && h2.length < o2; ) {
      if (1 === e2.nodeType) {
        if (e2.hasAttributes()) for (const t4 of e2.getAttributeNames()) if (t4.endsWith(C)) {
          const s3 = l2[r2++], i3 = e2.getAttribute(t4).split(P), o3 = /([.?@])?(.*)/.exec(s3);
          h2.push({ type: 1, index: n2, name: o3[2], strings: i3, ctor: "." === o3[1] ? rt : "?" === o3[1] ? ot : "@" === o3[1] ? ht : nt }), e2.removeAttribute(t4);
        } else t4.startsWith(P) && (h2.push({ type: 6, index: n2 }), e2.removeAttribute(t4));
        if (B.test(e2.tagName)) {
          const t4 = e2.textContent.split(P), s3 = t4.length - 1;
          if (s3 > 0) {
            e2.textContent = x ? x.emptyScript : "";
            for (let i3 = 0; i3 < s3; i3++) e2.append(t4[i3], U()), Y.nextNode(), h2.push({ type: 2, index: ++n2 });
            e2.append(t4[s3], U());
          }
        }
      } else if (8 === e2.nodeType) if (e2.data === A) h2.push({ type: 2, index: n2 });
      else {
        let t4 = -1;
        for (; -1 !== (t4 = e2.data.indexOf(P, t4 + 1)); ) h2.push({ type: 7, index: n2 }), t4 += P.length - 1;
      }
      n2++;
    }
  }
  static createElement(t3, s2) {
    const i2 = k.createElement("template");
    return i2.innerHTML = t3, i2;
  }
};
function st(t3, s2, i2 = t3, e2) {
  if (s2 === G) return s2;
  let n2 = void 0 !== e2 ? i2.U?.[e2] : i2.N;
  const r2 = V(s2) ? void 0 : s2._$litDirective$;
  return n2?.constructor !== r2 && (n2?._$AO?.(false), void 0 === r2 ? n2 = void 0 : (n2 = new r2(t3), n2._$AT(t3, i2, e2)), void 0 !== e2 ? (i2.U ??= [])[e2] = n2 : i2.N = n2), void 0 !== n2 && (s2 = st(t3, n2._$AS(t3, s2.values), n2, e2)), s2;
}
var it = class {
  constructor(t3, s2) {
    this._$AV = [], this._$AN = void 0, this._$AD = t3, this._$AM = s2;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  O(t3) {
    const { el: { content: s2 }, parts: i2 } = this._$AD, e2 = (t3?.creationScope ?? k).importNode(s2, true);
    Y.currentNode = e2;
    let n2 = Y.nextNode(), r2 = 0, o2 = 0, h2 = i2[0];
    for (; void 0 !== h2; ) {
      if (r2 === h2.index) {
        let s3;
        2 === h2.type ? s3 = new et(n2, n2.nextSibling, this, t3) : 1 === h2.type ? s3 = new h2.ctor(n2, h2.name, h2.strings, this, t3) : 6 === h2.type && (s3 = new ct(n2, this, t3)), this._$AV.push(s3), h2 = i2[++o2];
      }
      r2 !== h2?.index && (n2 = Y.nextNode(), r2++);
    }
    return Y.currentNode = k, e2;
  }
  R(t3) {
    let s2 = 0;
    for (const i2 of this._$AV) void 0 !== i2 && (void 0 !== i2.strings ? (i2._$AI(t3, i2, s2), s2 += i2.strings.length - 2) : i2._$AI(t3[s2])), s2++;
  }
};
var et = class t2 {
  get _$AU() {
    return this._$AM?._$AU ?? this.V;
  }
  constructor(t3, s2, i2, e2) {
    this.type = 2, this._$AH = J, this._$AN = void 0, this._$AA = t3, this._$AB = s2, this._$AM = i2, this.options = e2, this.V = e2?.isConnected ?? true;
  }
  get parentNode() {
    let t3 = this._$AA.parentNode;
    const s2 = this._$AM;
    return void 0 !== s2 && 11 === t3?.nodeType && (t3 = s2.parentNode), t3;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t3, s2 = this) {
    t3 = st(this, t3, s2), V(t3) ? t3 === J || null == t3 || "" === t3 ? (this._$AH !== J && this._$AR(), this._$AH = J) : t3 !== this._$AH && t3 !== G && this.L(t3) : void 0 !== t3._$litType$ ? this.I(t3) : void 0 !== t3.nodeType ? this.j(t3) : R(t3) ? this.D(t3) : this.L(t3);
  }
  H(t3) {
    return this._$AA.parentNode.insertBefore(t3, this._$AB);
  }
  j(t3) {
    this._$AH !== t3 && (this._$AR(), this._$AH = this.H(t3));
  }
  L(t3) {
    this._$AH !== J && V(this._$AH) ? this._$AA.nextSibling.data = t3 : this.j(k.createTextNode(t3)), this._$AH = t3;
  }
  I(t3) {
    const { values: s2, _$litType$: i2 } = t3, e2 = "number" == typeof i2 ? this._$AC(t3) : (void 0 === i2.el && (i2.el = tt.createElement(Q(i2.h, i2.h[0]), this.options)), i2);
    if (this._$AH?._$AD === e2) this._$AH.R(s2);
    else {
      const t4 = new it(e2, this), i3 = t4.O(this.options);
      t4.R(s2), this.j(i3), this._$AH = t4;
    }
  }
  _$AC(t3) {
    let s2 = K.get(t3.strings);
    return void 0 === s2 && K.set(t3.strings, s2 = new tt(t3)), s2;
  }
  D(s2) {
    O(this._$AH) || (this._$AH = [], this._$AR());
    const i2 = this._$AH;
    let e2, n2 = 0;
    for (const r2 of s2) n2 === i2.length ? i2.push(e2 = new t2(this.H(U()), this.H(U()), this, this.options)) : e2 = i2[n2], e2._$AI(r2), n2++;
    n2 < i2.length && (this._$AR(e2 && e2._$AB.nextSibling, n2), i2.length = n2);
  }
  _$AR(t3 = this._$AA.nextSibling, s2) {
    for (this._$AP?.(false, true, s2); t3 && t3 !== this._$AB; ) {
      const s3 = t3.nextSibling;
      t3.remove(), t3 = s3;
    }
  }
  setConnected(t3) {
    void 0 === this._$AM && (this.V = t3, this._$AP?.(t3));
  }
};
var nt = class {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t3, s2, i2, e2, n2) {
    this.type = 1, this._$AH = J, this._$AN = void 0, this.element = t3, this.name = s2, this._$AM = e2, this.options = n2, i2.length > 2 || "" !== i2[0] || "" !== i2[1] ? (this._$AH = Array(i2.length - 1).fill(new String()), this.strings = i2) : this._$AH = J;
  }
  _$AI(t3, s2 = this, i2, e2) {
    const n2 = this.strings;
    let r2 = false;
    if (void 0 === n2) t3 = st(this, t3, s2, 0), r2 = !V(t3) || t3 !== this._$AH && t3 !== G, r2 && (this._$AH = t3);
    else {
      const e3 = t3;
      let o2, h2;
      for (t3 = n2[0], o2 = 0; o2 < n2.length - 1; o2++) h2 = st(this, e3[i2 + o2], s2, o2), h2 === G && (h2 = this._$AH[o2]), r2 ||= !V(h2) || h2 !== this._$AH[o2], h2 === J ? t3 = J : t3 !== J && (t3 += (h2 ?? "") + n2[o2 + 1]), this._$AH[o2] = h2;
    }
    r2 && !e2 && this.B(t3);
  }
  B(t3) {
    t3 === J ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t3 ?? "");
  }
};
var rt = class extends nt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  B(t3) {
    this.element[this.name] = t3 === J ? void 0 : t3;
  }
};
var ot = class extends nt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  B(t3) {
    this.element.toggleAttribute(this.name, !!t3 && t3 !== J);
  }
};
var ht = class extends nt {
  constructor(t3, s2, i2, e2, n2) {
    super(t3, s2, i2, e2, n2), this.type = 5;
  }
  _$AI(t3, s2 = this) {
    if ((t3 = st(this, t3, s2, 0) ?? J) === G) return;
    const i2 = this._$AH, e2 = t3 === J && i2 !== J || t3.capture !== i2.capture || t3.once !== i2.once || t3.passive !== i2.passive, n2 = t3 !== J && (i2 === J || e2);
    e2 && this.element.removeEventListener(this.name, this, i2), n2 && this.element.addEventListener(this.name, this, t3), this._$AH = t3;
  }
  handleEvent(t3) {
    "function" == typeof this._$AH ? this._$AH.call(this.options?.host ?? this.element, t3) : this._$AH.handleEvent(t3);
  }
};
var ct = class {
  constructor(t3, s2, i2) {
    this.element = t3, this.type = 6, this._$AN = void 0, this._$AM = s2, this.options = i2;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t3) {
    st(this, t3);
  }
};
var lt = { W: C, q: P, J: A, Z: 1, F: X, G: it, K: R, X: st, Y: et, tt: nt, st: ot, it: ht, et: rt, ht: ct };
var at = T.litHtmlPolyfillSupport;
at?.(tt, et), (T.litHtmlVersions ??= []).push("3.2.1");
var ut = (t3, s2, i2) => {
  const e2 = i2?.renderBefore ?? s2;
  let n2 = e2._$litPart$;
  if (void 0 === n2) {
    const t4 = i2?.renderBefore ?? null;
    e2._$litPart$ = n2 = new et(s2.insertBefore(U(), t4), t4, void 0, i2 ?? {});
  }
  return n2._$AI(t3), n2;
};
var dt = class extends $ {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this.ot = void 0;
  }
  createRenderRoot() {
    const t3 = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t3.firstChild, t3;
  }
  update(t3) {
    const s2 = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t3), this.ot = ut(s2, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this.ot?.setConnected(true);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.ot?.setConnected(false);
  }
  render() {
    return G;
  }
};
dt._$litElement$ = true, dt["finalized"] = true, globalThis.litElementHydrateSupport?.({ LitElement: dt });
var ft = globalThis.litElementPolyfillSupport;
ft?.({ LitElement: dt });
(globalThis.litElementVersions ??= []).push("4.1.1");
var { Y: yt } = lt;
var mt = (t3) => null === t3 || "object" != typeof t3 && "function" != typeof t3;
var gt = (t3, s2) => void 0 === s2 ? void 0 !== t3?._$litType$ : t3?._$litType$ === s2;
var wt = (t3) => null != t3?._$litType$?.h;
var $t = (t3) => void 0 === t3.strings;
var Tt = () => document.createComment("");
var xt = (t3, s2, i2) => {
  const e2 = t3._$AA.parentNode, n2 = void 0 === s2 ? t3._$AB : s2._$AA;
  if (void 0 === i2) {
    const s3 = e2.insertBefore(Tt(), n2), r2 = e2.insertBefore(Tt(), n2);
    i2 = new yt(s3, r2, t3, t3.options);
  } else {
    const s3 = i2._$AB.nextSibling, r2 = i2._$AM, o2 = r2 !== t3;
    if (o2) {
      let s4;
      i2._$AQ?.(t3), i2._$AM = t3, void 0 !== i2._$AP && (s4 = t3._$AU) !== r2._$AU && i2._$AP(s4);
    }
    if (s3 !== n2 || o2) {
      let t4 = i2._$AA;
      for (; t4 !== s3; ) {
        const s4 = t4.nextSibling;
        e2.insertBefore(t4, n2), t4 = s4;
      }
    }
  }
  return i2;
};
var Et = (t3, s2, i2 = t3) => (t3._$AI(s2, i2), t3);
var Ct = {};
var Pt = (t3, s2 = Ct) => t3._$AH = s2;
var At = (t3) => t3._$AH;
var Mt = (t3) => {
  t3._$AP?.(false, true);
  let s2 = t3._$AA;
  const i2 = t3._$AB.nextSibling;
  for (; s2 !== i2; ) {
    const t4 = s2.nextSibling;
    s2.remove(), s2 = t4;
  }
};
var kt = (t3) => {
  t3._$AR();
};
var Vt = (t3) => (...s2) => ({ _$litDirective$: t3, values: s2 });
var Ot = class {
  constructor(t3) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(t3, s2, i2) {
    this.nt = t3, this._$AM = s2, this.rt = i2;
  }
  _$AS(t3, s2) {
    return this.update(t3, s2);
  }
  update(t3, s2) {
    return this.render(...s2);
  }
};
var Rt = (t3, s2) => {
  const i2 = t3._$AN;
  if (void 0 === i2) return false;
  for (const t4 of i2) t4._$AO?.(s2, false), Rt(t4, s2);
  return true;
};
var Nt = (t3) => {
  let s2, i2;
  do {
    if (void 0 === (s2 = t3._$AM)) break;
    i2 = s2._$AN, i2.delete(t3), t3 = s2;
  } while (0 === i2?.size);
};
var Lt = (t3) => {
  for (let s2; s2 = t3._$AM; t3 = s2) {
    let i2 = s2._$AN;
    if (void 0 === i2) s2._$AN = i2 = /* @__PURE__ */ new Set();
    else if (i2.has(t3)) break;
    i2.add(t3), Ht(s2);
  }
};
function zt(t3) {
  void 0 !== this._$AN ? (Nt(this), this._$AM = t3, Lt(this)) : this._$AM = t3;
}
function jt(t3, s2 = false, i2 = 0) {
  const e2 = this._$AH, n2 = this._$AN;
  if (void 0 !== n2 && 0 !== n2.size) if (s2) if (Array.isArray(e2)) for (let t4 = i2; t4 < e2.length; t4++) Rt(e2[t4], false), Nt(e2[t4]);
  else null != e2 && (Rt(e2, false), Nt(e2));
  else Rt(this, t3);
}
var Ht = (t3) => {
  2 == t3.type && (t3._$AP ??= jt, t3._$AQ ??= zt);
};
var It = class extends Ot {
  constructor() {
    super(...arguments), this._$AN = void 0;
  }
  _$AT(t3, s2, i2) {
    super._$AT(t3, s2, i2), Lt(this), this.isConnected = t3._$AU;
  }
  _$AO(t3, s2 = true) {
    t3 !== this.isConnected && (this.isConnected = t3, t3 ? this.reconnected?.() : this.disconnected?.()), s2 && (Rt(this, t3), Nt(this));
  }
  setValue(t3) {
    if ($t(this.nt)) this.nt._$AI(t3, this);
    else {
      const s2 = [...this.nt._$AH];
      s2[this.rt] = t3, this.nt._$AI(s2, this, 0);
    }
  }
  disconnected() {
  }
  reconnected() {
  }
};
var Dt = class {
  constructor(t3) {
    this.ct = t3;
  }
  disconnect() {
    this.ct = void 0;
  }
  reconnect(t3) {
    this.ct = t3;
  }
  deref() {
    return this.ct;
  }
};
var Bt = class {
  constructor() {
    this.lt = void 0, this.ut = void 0;
  }
  get() {
    return this.lt;
  }
  pause() {
    this.lt ??= new Promise((t3) => this.ut = t3);
  }
  resume() {
    this.ut?.(), this.lt = this.ut = void 0;
  }
};
var Wt = class extends It {
  constructor() {
    super(...arguments), this.dt = new Dt(this), this.ft = new Bt();
  }
  render(t3, s2) {
    return G;
  }
  update(t3, [s2, i2]) {
    if (this.isConnected || this.disconnected(), s2 === this.vt) return G;
    this.vt = s2;
    let e2 = 0;
    const { dt: n2, ft: r2 } = this;
    return (async (t4, s3) => {
      for await (const i3 of t4) if (false === await s3(i3)) return;
    })(s2, async (t4) => {
      for (; r2.get(); ) await r2.get();
      const o2 = n2.deref();
      if (void 0 !== o2) {
        if (o2.vt !== s2) return false;
        void 0 !== i2 && (t4 = i2(t4, e2)), o2.commitValue(t4, e2), e2++;
      }
      return true;
    }), G;
  }
  commitValue(t3, s2) {
    this.setValue(t3);
  }
  disconnected() {
    this.dt.disconnect(), this.ft.pause();
  }
  reconnected() {
    this.dt.reconnect(this), this.ft.resume();
  }
};
var Zt = Vt(Wt);
var qt = Vt(
  /**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   */
  class extends Wt {
    constructor(t3) {
      if (super(t3), 2 !== t3.type) throw Error("asyncAppend can only be used in child expressions");
    }
    update(t3, s2) {
      return this.ot = t3, super.update(t3, s2);
    }
    commitValue(t3, s2) {
      0 === s2 && kt(this.ot);
      const i2 = xt(this.ot);
      Et(i2, t3);
    }
  }
);
var Ft = (t3) => wt(t3) ? t3._$litType$.h : t3.strings;
var Gt = Vt(class extends Ot {
  constructor(t3) {
    super(t3), this.yt = /* @__PURE__ */ new WeakMap();
  }
  render(t3) {
    return [t3];
  }
  update(t3, [s2]) {
    const i2 = gt(this.bt) ? Ft(this.bt) : null, e2 = gt(s2) ? Ft(s2) : null;
    if (null !== i2 && (null === e2 || i2 !== e2)) {
      const s3 = At(t3).pop();
      let e3 = this.yt.get(i2);
      if (void 0 === e3) {
        const t4 = document.createDocumentFragment();
        e3 = ut(J, t4), e3.setConnected(false), this.yt.set(i2, e3);
      }
      Pt(e3, [s3]), xt(e3, void 0, s3);
    }
    if (null !== e2) {
      if (null === i2 || i2 !== e2) {
        const s3 = this.yt.get(e2);
        if (void 0 !== s3) {
          const i3 = At(s3).pop();
          kt(t3), xt(t3, void 0, i3), Pt(t3, [i3]);
        }
      }
      this.bt = s2;
    } else this.bt = void 0;
    return this.render(s2);
  }
});
var Kt = Vt(
  /**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   */
  class extends Ot {
    constructor(t3) {
      if (super(t3), 1 !== t3.type || "class" !== t3.name || t3.strings?.length > 2) throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.");
    }
    render(t3) {
      return " " + Object.keys(t3).filter((s2) => t3[s2]).join(" ") + " ";
    }
    update(t3, [s2]) {
      if (void 0 === this.gt) {
        this.gt = /* @__PURE__ */ new Set(), void 0 !== t3.strings && (this.wt = new Set(t3.strings.join(" ").split(/\s/).filter((t4) => "" !== t4)));
        for (const t4 in s2) s2[t4] && !this.wt?.has(t4) && this.gt.add(t4);
        return this.render(s2);
      }
      const i2 = t3.element.classList;
      for (const t4 of this.gt) t4 in s2 || (i2.remove(t4), this.gt.delete(t4));
      for (const t4 in s2) {
        const e2 = !!s2[t4];
        e2 === this.gt.has(t4) || this.wt?.has(t4) || (e2 ? (i2.add(t4), this.gt.add(t4)) : (i2.remove(t4), this.gt.delete(t4)));
      }
      return G;
    }
  }
);
var Yt = {};
var Qt = Vt(class extends Ot {
  constructor() {
    super(...arguments), this._t = Yt;
  }
  render(t3, s2) {
    return s2();
  }
  update(t3, [s2, i2]) {
    if (Array.isArray(s2)) {
      if (Array.isArray(this._t) && this._t.length === s2.length && s2.every((t4, s3) => t4 === this._t[s3])) return G;
    } else if (this._t === s2) return G;
    return this._t = Array.isArray(s2) ? Array.from(s2) : s2, this.render(s2, i2);
  }
});
var ss = Vt(class extends Ot {
  constructor() {
    super(...arguments), this.key = J;
  }
  render(t3, s2) {
    return this.key = t3, s2;
  }
  update(t3, [s2, i2]) {
    return s2 !== this.key && (Pt(t3), this.key = s2), i2;
  }
});
var is = Vt(
  /**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   */
  class extends Ot {
    constructor(t3) {
      if (super(t3), 3 !== t3.type && 1 !== t3.type && 4 !== t3.type) throw Error("The `live` directive is not allowed on child or event bindings");
      if (!$t(t3)) throw Error("`live` bindings can only contain a single expression");
    }
    render(t3) {
      return t3;
    }
    update(t3, [s2]) {
      if (s2 === G || s2 === J) return s2;
      const i2 = t3.element, e2 = t3.name;
      if (3 === t3.type) {
        if (s2 === i2[e2]) return G;
      } else if (4 === t3.type) {
        if (!!s2 === i2.hasAttribute(e2)) return G;
      } else if (1 === t3.type && i2.getAttribute(e2) === s2 + "") return G;
      return Pt(t3), s2;
    }
  }
);
var hs = /* @__PURE__ */ new WeakMap();
var cs = Vt(class extends It {
  render(t3) {
    return J;
  }
  update(t3, [s2]) {
    const i2 = s2 !== this.ct;
    return i2 && void 0 !== this.ct && this.St(void 0), (i2 || this.$t !== this.Tt) && (this.ct = s2, this.xt = t3.options?.host, this.St(this.Tt = t3.element)), J;
  }
  St(t3) {
    if (this.isConnected || (t3 = void 0), "function" == typeof this.ct) {
      const s2 = this.xt ?? globalThis;
      let i2 = hs.get(s2);
      void 0 === i2 && (i2 = /* @__PURE__ */ new WeakMap(), hs.set(s2, i2)), void 0 !== i2.get(this.ct) && this.ct.call(this.xt, void 0), i2.set(this.ct, t3), void 0 !== t3 && this.ct.call(this.xt, t3);
    } else this.ct.value = t3;
  }
  get $t() {
    return "function" == typeof this.ct ? hs.get(this.xt ?? globalThis)?.get(this.ct) : this.ct?.value;
  }
  disconnected() {
    this.$t === this.Tt && this.St(void 0);
  }
  reconnected() {
    this.St(this.Tt);
  }
});
var ls = (t3, s2, i2) => {
  const e2 = /* @__PURE__ */ new Map();
  for (let n2 = s2; n2 <= i2; n2++) e2.set(t3[n2], n2);
  return e2;
};
var as = Vt(class extends Ot {
  constructor(t3) {
    if (super(t3), 2 !== t3.type) throw Error("repeat() can only be used in text expressions");
  }
  Et(t3, s2, i2) {
    let e2;
    void 0 === i2 ? i2 = s2 : void 0 !== s2 && (e2 = s2);
    const n2 = [], r2 = [];
    let o2 = 0;
    for (const s3 of t3) n2[o2] = e2 ? e2(s3, o2) : o2, r2[o2] = i2(s3, o2), o2++;
    return { values: r2, keys: n2 };
  }
  render(t3, s2, i2) {
    return this.Et(t3, s2, i2).values;
  }
  update(t3, [s2, i2, e2]) {
    const n2 = At(t3), { values: r2, keys: o2 } = this.Et(s2, i2, e2);
    if (!Array.isArray(n2)) return this.Ct = o2, r2;
    const h2 = this.Ct ??= [], c2 = [];
    let l2, a2, u2 = 0, d2 = n2.length - 1, f2 = 0, p2 = r2.length - 1;
    for (; u2 <= d2 && f2 <= p2; ) if (null === n2[u2]) u2++;
    else if (null === n2[d2]) d2--;
    else if (h2[u2] === o2[f2]) c2[f2] = Et(n2[u2], r2[f2]), u2++, f2++;
    else if (h2[d2] === o2[p2]) c2[p2] = Et(n2[d2], r2[p2]), d2--, p2--;
    else if (h2[u2] === o2[p2]) c2[p2] = Et(n2[u2], r2[p2]), xt(t3, c2[p2 + 1], n2[u2]), u2++, p2--;
    else if (h2[d2] === o2[f2]) c2[f2] = Et(n2[d2], r2[f2]), xt(t3, n2[u2], n2[d2]), d2--, f2++;
    else if (void 0 === l2 && (l2 = ls(o2, f2, p2), a2 = ls(h2, u2, d2)), l2.has(h2[u2])) if (l2.has(h2[d2])) {
      const s3 = a2.get(o2[f2]), i3 = void 0 !== s3 ? n2[s3] : null;
      if (null === i3) {
        const s4 = xt(t3, n2[u2]);
        Et(s4, r2[f2]), c2[f2] = s4;
      } else c2[f2] = Et(i3, r2[f2]), xt(t3, n2[u2], i3), n2[s3] = null;
      f2++;
    } else Mt(n2[d2]), d2--;
    else Mt(n2[u2]), u2++;
    for (; f2 <= p2; ) {
      const s3 = xt(t3, c2[p2 + 1]);
      Et(s3, r2[f2]), c2[f2++] = s3;
    }
    for (; u2 <= d2; ) {
      const t4 = n2[u2++];
      null !== t4 && Mt(t4);
    }
    return this.Ct = o2, Pt(t3, c2), G;
  }
});
var us = "important";
var ds = " !" + us;
var fs = Vt(class extends Ot {
  constructor(t3) {
    if (super(t3), 1 !== t3.type || "style" !== t3.name || t3.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
  }
  render(t3) {
    return Object.keys(t3).reduce((s2, i2) => {
      const e2 = t3[i2];
      return null == e2 ? s2 : s2 + `${i2 = i2.includes("-") ? i2 : i2.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, "-$&").toLowerCase()}:${e2};`;
    }, "");
  }
  update(t3, [s2]) {
    const { style: i2 } = t3.element;
    if (void 0 === this.Pt) return this.Pt = new Set(Object.keys(s2)), this.render(s2);
    for (const t4 of this.Pt) null == s2[t4] && (this.Pt.delete(t4), t4.includes("-") ? i2.removeProperty(t4) : i2[t4] = null);
    for (const t4 in s2) {
      const e2 = s2[t4];
      if (null != e2) {
        this.Pt.add(t4);
        const s3 = "string" == typeof e2 && e2.endsWith(ds);
        t4.includes("-") || s3 ? i2.setProperty(t4, s3 ? e2.slice(0, -11) : e2, s3 ? us : "") : i2[t4] = e2;
      }
    }
    return G;
  }
});
var ps = Vt(
  /**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   */
  class extends Ot {
    constructor(t3) {
      if (super(t3), 2 !== t3.type) throw Error("templateContent can only be used in child bindings");
    }
    render(t3) {
      return this.At === t3 ? G : (this.At = t3, document.importNode(t3.content, true));
    }
  }
);
var vs = class extends Ot {
  constructor(t3) {
    if (super(t3), this.bt = J, 2 !== t3.type) throw Error(this.constructor.directiveName + "() can only be used in child bindings");
  }
  render(t3) {
    if (t3 === J || null == t3) return this.Mt = void 0, this.bt = t3;
    if (t3 === G) return t3;
    if ("string" != typeof t3) throw Error(this.constructor.directiveName + "() called with a non-string value");
    if (t3 === this.bt) return this.Mt;
    this.bt = t3;
    const s2 = [t3];
    return s2.raw = s2, this.Mt = { _$litType$: this.constructor.resultType, strings: s2, values: [] };
  }
};
vs.directiveName = "unsafeHTML", vs.resultType = 1;
var ys = Vt(vs);
var ms = class extends vs {
};
ms.directiveName = "unsafeSVG", ms.resultType = 2;
var bs = Vt(ms);
var gs = (t3) => !mt(t3) && "function" == typeof t3.then;
var ws = 1073741823;
var _s = class extends It {
  constructor() {
    super(...arguments), this.kt = ws, this.Ut = [], this.dt = new Dt(this), this.ft = new Bt();
  }
  render(...t3) {
    return t3.find((t4) => !gs(t4)) ?? G;
  }
  update(t3, s2) {
    const i2 = this.Ut;
    let e2 = i2.length;
    this.Ut = s2;
    const n2 = this.dt, r2 = this.ft;
    this.isConnected || this.disconnected();
    for (let t4 = 0; t4 < s2.length && !(t4 > this.kt); t4++) {
      const o2 = s2[t4];
      if (!gs(o2)) return this.kt = t4, o2;
      t4 < e2 && o2 === i2[t4] || (this.kt = ws, e2 = 0, Promise.resolve(o2).then(async (t5) => {
        for (; r2.get(); ) await r2.get();
        const s3 = n2.deref();
        if (void 0 !== s3) {
          const i3 = s3.Ut.indexOf(o2);
          i3 > -1 && i3 < s3.kt && (s3.kt = i3, s3.setValue(t5));
        }
      }));
    }
    return G;
  }
  disconnected() {
    this.dt.disconnect(), this.ft.pause();
  }
  reconnected() {
    this.dt.reconnect(this), this.ft.resume();
  }
};
var Ss = Vt(_s);
var Ts = Symbol.for("");
var xs = (t3) => {
  if (t3?.r === Ts) return t3?._$litStatic$;
};
var Ps = /* @__PURE__ */ new Map();
var As = (t3) => (s2, ...i2) => {
  const e2 = i2.length;
  let n2, r2;
  const o2 = [], h2 = [];
  let c2, l2 = 0, a2 = false;
  for (; l2 < e2; ) {
    for (c2 = s2[l2]; l2 < e2 && void 0 !== (r2 = i2[l2], n2 = xs(r2)); ) c2 += n2 + s2[++l2], a2 = true;
    l2 !== e2 && h2.push(r2), o2.push(c2), l2++;
  }
  if (l2 === e2 && o2.push(s2[e2]), a2) {
    const t4 = o2.join("$$lit$$");
    void 0 === (s2 = Ps.get(t4)) && (o2.raw = o2, Ps.set(t4, s2 = o2)), i2 = h2;
  }
  return t3(s2, ...i2);
};
var Ms = As(Z);
var ks = As(q);
window.litDisableBundleWarning || console.warn("Lit has been loaded from a bundle that combines all core features into a single file. To reduce transfer size and parsing cost, consider using the `lit` npm package directly in your project.");

// www/tablet.js
function wave(frac, playing, cls = "") {
  const pct = Math.max(0, Math.min(1, frac || 0)) * 100;
  return Z`<div class="wv ${playing ? "on" : ""} ${cls}" style="--f:${pct}%"><meridian-wave .on=${playing}></meridian-wave><s></s><b></b></div>`;
}
var WAVES = /* @__PURE__ */ new Set();
var waveRaf = 0;
var waveLoop = (t3) => {
  waveRaf = 0;
  let any = false;
  for (const w2 of WAVES) if (w2._on) {
    w2._draw(t3);
    any = true;
  }
  if (any) waveRaf = requestAnimationFrame(waveLoop);
};
var MeridianWave = class extends HTMLElement {
  connectedCallback() {
    if (!this._path) {
      const NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg");
      svg.setAttribute("aria-hidden", "true");
      this._path = svg.appendChild(document.createElementNS(NS, "path"));
      this.appendChild(svg);
      this._ph = 0;
    }
    this._ro = new ResizeObserver(() => {
      this._lw = 0;
      this._draw();
    });
    this._ro.observe(this);
    WAVES.add(this);
    this._kick();
  }
  disconnectedCallback() {
    WAVES.delete(this);
    if (this._ro) this._ro.disconnect();
  }
  set on(v2) {
    const on = !!v2 && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (on !== this._on) {
      this._on = on;
      this._last = null;
    }
    this._kick();
  }
  get on() {
    return !!this._on;
  }
  _kick() {
    if (!this.isConnected) return;
    this._draw();
    if (this._on && !waveRaf) waveRaf = requestAnimationFrame(waveLoop);
  }
  _draw(t3) {
    const w2 = this.clientWidth, h2 = this.clientHeight;
    if (!h2 || !this._path) return;
    if (this._on && t3 != null) {
      if (this._last != null) this._ph += (t3 - this._last) / 2e3 * Math.PI * 2;
      this._last = t3;
    }
    if (!this._lw) this._lw = parseFloat(getComputedStyle(this._path).strokeWidth) || 4;
    const lw = this._lw, len = h2 * 2.5, A2 = h2 * 0.183, mid = h2 / 2;
    const x0 = lw / 2, x1 = Math.max(x0, w2 - lw / 2), ease = len / 2;
    const sm = (v2) => {
      const k2 = Math.max(0, Math.min(1, v2 / ease));
      return k2 * k2 * (3 - 2 * k2);
    };
    let d2 = `M${x0.toFixed(1)} ${mid.toFixed(1)}`;
    for (let x3 = x0 + 2; x3 < x1 + 2; x3 += 2) {
      const xx = Math.min(x3, x1);
      const y2 = mid + A2 * sm(xx - x0) * sm(x1 - xx) * Math.sin((xx - x0) / len * Math.PI * 2 - this._ph);
      d2 += ` L${xx.toFixed(1)} ${y2.toFixed(1)}`;
    }
    if (x1 === x0) d2 += ` L${x0.toFixed(1)} ${mid.toFixed(1)}`;
    this._path.setAttribute("d", d2);
  }
};
if (!customElements.get("meridian-wave")) customElements.define("meridian-wave", MeridianWave);
var MeridianNum = class extends HTMLElement {
  set value(v2) {
    const to = Number(v2), from = this._shown;
    cancelAnimationFrame(this._raf);
    if (from == null || !isFinite(from) || !isFinite(to) || from === to || !this.isConnected || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      this._put(to);
      return;
    }
    const t0 = performance.now(), D2 = 500;
    const tick = (t3) => {
      const k2 = Math.min(1, (t3 - t0) / D2), e2 = 1 - Math.pow(1 - k2, 3);
      this._put(k2 < 1 ? from + (to - from) * e2 : to);
      if (k2 < 1) this._raf = requestAnimationFrame(tick);
    };
    this._raf = requestAnimationFrame(tick);
  }
  _put(v2) {
    this._shown = v2;
    const p2 = 10 ** (this.dp || 0);
    this.textContent = isFinite(v2) ? String(Math.round(v2 * p2) / p2) : "\u2013";
  }
};
if (!customElements.get("meridian-num")) customElements.define("meridian-num", MeridianNum);
var count = (v2, dp = 0, unit = "") => v2 == null || !isFinite(Number(v2)) ? "\u2013" : Z`<span class="cnt"><meridian-num .dp=${dp} .value=${Number(v2)}></meridian-num>${unit}</span>`;
var TABLET_PAGES = [
  ["home", "Home", "mdi:home-variant-outline"],
  ["rooms", "Rooms", "mdi:sofa-outline"],
  ["climate", "Climate", "mdi:thermometer"],
  ["media", "Media", "mdi:music"],
  ["recipes", "Recipes", "mdi:silverware-fork-knife"]
];
var AIRC = {
  temperature: ["Temperature", "#e0a63c", "mdi:thermometer", "\xB0", (v2) => v2 < 17 ? "Cool" : v2 > 25 ? "Warm" : "Comfortable"],
  humidity: ["Humidity", "#5a7ea8", "mdi:water-percent", "%", (v2) => v2 < 35 ? "Dry" : v2 > 60 ? "Humid" : "Comfortable"],
  pm2_5: ["PM2.5", "#3f8f63", "mdi:blur", "", (v2) => v2 <= 12 ? "Good" : v2 <= 35 ? "Moderate" : "Poor"],
  voc: ["VOC", "#3f8f8a", "mdi:air-filter", "", (v2) => v2 <= 150 ? "Good" : v2 <= 250 ? "Moderate" : "Poor"]
};
var EV_COLOURS = ["#9bd54a", "#2bb5e8", "#f08a3c", "#8e6cf0", "#e5484d"];
var TIMER_MINUTES = [1, 5, 10, 30, 45, 60];
var TIMER_MAX = 180;
var cap = (s2) => s2 ? s2[0].toUpperCase() + s2.slice(1) : "";
var ymd = (d2) => `${d2.getFullYear()}-${String(d2.getMonth() + 1).padStart(2, "0")}-${String(d2.getDate()).padStart(2, "0")}`;
var norm = (s2) => (s2 || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
var redraw = (c2, patch) => {
  Object.assign(c2, patch);
  c2.requestUpdate();
};
var shut = (c2, patch) => c2._closeSheet(() => Object.assign(c2, patch));
var num = (c2, id, attr) => {
  const e2 = c2._st(id);
  if (!e2) return null;
  const v2 = Number(attr ? e2.attributes[attr] : e2.state);
  return isNaN(v2) || !attr && e2.state === "" ? null : v2;
};
function ensureFeeds(c2) {
  if (c2._tFeeds) return;
  c2._tFeeds = true;
  c2._tPlan = {};
  c2._tArt = {};
  const get = (path, key) => fetch(`${path}?t=${Date.now()}`).then((r2) => r2.ok ? r2.json() : null).then((j2) => {
    if (j2) redraw(c2, { [key]: j2 });
  }).catch(() => {
  });
  c2._tLoadPlan = () => get("/local/norish/plan.json", "_tPlan");
  const all = () => {
    c2._tLoadPlan();
    get("/local/nowplaying/index.json", "_tArt");
  };
  all();
  setInterval(all, 60 * 1e3);
}
function setDinner(c2, day, id) {
  const p2 = Object.assign({}, c2._tPlan);
  if (id) p2[day] = id;
  else delete p2[day];
  redraw(c2, { _tPlan: p2 });
  c2.hass.callService("shell_command", "norish_plan", { date: day, recipe: id || "clear" }).then(c2._tLoadPlan, c2._tLoadPlan);
}
function airTile(c2, x3) {
  const key = Object.keys(AIRC).find((k2) => (x3.attr || x3.entity).includes(k2)) || "temperature";
  const [name, colour, icon2, unit, verdict] = AIRC[key];
  const v2 = num(c2, x3.entity, x3.attr);
  return Z`
    <button class="card air-tile" style="--c:${colour}" @click=${() => c2._open(x3.entity)}>
      <span class="air-ico"><ha-icon icon=${icon2}></ha-icon></span>
      <span class="air-val">${count(v2, key === "temperature" ? 1 : 0)}<small>${unit}</small></span>
      <span class="air-name">${name}<span class="air-q">${v2 == null ? "No reading" : verdict(v2)}</span></span>
    </button>`;
}
function roomAir(r2) {
  if (r2.sensors && r2.sensors.length) return r2.sensors.map((s2) => ({ entity: s2.entity }));
  if (r2.climate) return [{ entity: r2.climate, attr: "current_temperature" }, { entity: r2.climate, attr: "current_humidity" }];
  return [];
}
var realRooms = (c2) => (c2._config.rooms || []).filter((r2) => !r2.music);
function players(c2) {
  return (c2._config.tablet_players || []).filter((p2) => c2._st(p2.entity));
}
var volEntity = (c2, id) => (players(c2).find((p2) => p2.entity === id) || {}).volume || id;
function live(c2, id) {
  const e2 = c2._st(id);
  if (!e2 || e2.state !== "playing") return false;
  const p2 = players(c2).find((x3) => x3.entity === id) || {};
  if (p2.follows && /tv/i.test(e2.attributes.source || e2.attributes.media_title || "")) return live(c2, p2.follows);
  return !!(e2.attributes.media_title || e2.attributes.media_artist);
}
var bars = () => Z`<span class="eqb"><i></i><i></i><i></i></span>`;
function video(c2, a2) {
  const t3 = a2.media_title || "";
  const m2 = t3.match(/^(.+?)\s+-\s+(?:S(\d+)\s*\W\s*)?E(\d+)\s+-\s+(.+)$/);
  const hit = (c2._tArt || {})[norm(m2 ? m2[1] : a2.media_series_title || t3)];
  return hit ? Object.assign({ ep: m2 ? { s: m2[2] ? +m2[2] : null, e: +m2[3], t: m2[4] } : null }, hit) : null;
}
function popPlayer(c2) {
  if (!c2._tPop) return J;
  return Z`
    <div class="scrim" @click=${() => shut(c2, { _tPop: null })}>
      <div class="sheet card t-pop" @click=${(ev) => ev.stopPropagation()}>${c2._popPlayer(c2._tPop)}</div>
    </div>`;
}
var OFF = ["off", "standby", "idle", "unknown", "unavailable", "none", "None", ""];
function game(c2) {
  for (const g2 of c2._config.tablet_games || []) {
    const e2 = c2._st(g2.entity);
    if (!e2 || OFF.includes(e2.state)) continue;
    const title = e2.entity_id.startsWith("media_player.") ? e2.attributes.media_title : e2.state;
    if (!title) continue;
    const pic = (id) => {
      const i2 = id && c2._st(id);
      return i2 && !OFF.includes(i2.state) ? i2.attributes.entity_picture : null;
    };
    return { name: g2.name, title, bg: pic(g2.bg) || e2.attributes.entity_picture || null, logo: pic(g2.logo) };
  }
  return null;
}
function shoppingTile(c2) {
  const items = c2._todo || [];
  return Z`
    <div class="card rm-card shop2"><div class="card-title sh2-head">Shopping list
        ${items.length ? Z`<span class="rm-count">${items.length}</span>` : J}
        ${c2._adding ? J : Z`<button class="sh2-plus" title="Add an item" @click=${() => c2._startAdd()}><ha-icon icon="mdi:plus"></ha-icon></button>`}</div>
      ${items.length ? Z`<div class="sh2-list">${items.map((i2) => c2._tEdit === i2.uid ? editRow(c2, i2) : Z`
          <div class="sh2-i">
            <button class="box" title="Tick off" @click=${() => c2._call("todo", "update_item", { entity_id: c2._config.todo, item: i2.uid, status: "completed" })}></button>
            <button class="sh2-name" @click=${() => editItem(c2, i2)}>${i2.summary}</button></div>`)}</div>` : Z`<div class="sh2-empty"><ha-icon icon="mdi:check-circle-outline"></ha-icon>All done</div>`}
      ${c2._adding ? Z`
        <form class="sh2-form" @submit=${(ev) => c2._addItem(ev)}>
          <input id="add-item" placeholder="Add an item" autocomplete="off" enterkeyhint="done"
                 @blur=${(ev) => {
    if (!ev.target.value.trim()) c2._adding = false;
  }}>
          <button class="add-go" type="submit">Add</button></form>` : J}
    </div>`;
}
async function editItem(c2, i2) {
  redraw(c2, { _tEdit: i2.uid, _adding: false });
  await c2.updateComplete;
  const f2 = c2.shadowRoot.getElementById("edit-item");
  if (f2) {
    f2.focus();
    f2.select();
  }
}
function editRow(c2, i2) {
  const todo = c2._config.todo, done = () => redraw(c2, { _tEdit: null });
  const save = (ev) => {
    ev.preventDefault();
    const v2 = c2.shadowRoot.getElementById("edit-item").value.trim();
    if (!v2) c2._call("todo", "remove_item", { entity_id: todo, item: i2.uid });
    else if (v2 !== i2.summary) c2._call("todo", "update_item", { entity_id: todo, item: i2.uid, rename: v2 });
    done();
  };
  return Z`
    <form class="sh2-edit" @submit=${save}>
      <input id="edit-item" .value=${i2.summary} autocomplete="off" enterkeyhint="done">
      <button type="submit" class="add-go" title="Save"><ha-icon icon="mdi:check"></ha-icon></button>
      <button type="button" class="sh2-del" title="Delete" @click=${() => {
    c2._call("todo", "remove_item", { entity_id: todo, item: i2.uid });
    done();
  }}>
        <ha-icon icon="mdi:trash-can-outline"></ha-icon></button>
      <button type="button" class="sh2-x" title="Cancel" @click=${done}><ha-icon icon="mdi:close"></ha-icon></button>
    </form>`;
}
function sceneTiles(c2) {
  return (c2._config.tablet_quick || []).filter((q2) => q2.entity && /^(scene|script)\./.test(q2.entity) && c2._st(q2.entity)).map((q2) => x2(c2._sceneBtn(q2, true)));
}
function startTimer(c2, m2) {
  const ks2 = c2._config.ks_timers;
  if (ks2) return c2._call("esphome", `${ks2}_vs_start_timer`, { name: "", hours: Math.floor(m2 / 60), minutes: m2 % 60, seconds: 0 });
  c2._call("input_number", "set_value", { entity_id: `input_number.${c2._config.clock}_timer_length`, value: m2 * 60 });
  c2._call("timer", "start", {
    entity_id: `timer.${c2._config.clock}_timer`,
    duration: `${String(Math.floor(m2 / 60)).padStart(2, "0")}:${String(m2 % 60).padStart(2, "0")}:00`
  });
}
function timerCard(c2) {
  const id = c2._config.clock && `timer.${c2._config.clock}_timer`;
  if (!c2._config.ks_timers && (!id || !c2._st(id))) return J;
  return Z`
    <div class="card rm-card hm-timer"><div class="card-title">Timer</div>
      <div class="tm-grid">${TIMER_MINUTES.map((m2) => Z`
        <button class="tm-btn" @click=${() => startTimer(c2, m2)}><b>${m2 < 60 ? m2 : 1}</b><span>${m2 < 60 ? "min" : "hour"}</span></button>`)}
        <button class="tm-btn tm-own" @click=${() => redraw(c2, { _tTimerPick: c2._tTimerLast || 20 })}>
          <ha-icon icon="mdi:timer-cog-outline"></ha-icon><b>Choose</b></button></div>
    </div>`;
}
var tmLabel = (m2) => m2 < 60 ? [m2, m2 === 1 ? "minute" : "minutes"] : m2 % 60 ? [`${Math.floor(m2 / 60)}:${String(m2 % 60).padStart(2, "0")}`, "hours"] : [m2 / 60, m2 === 60 ? "hour" : "hours"];
function timerPick(c2) {
  const m2 = c2._tTimerPick;
  if (!m2) return J;
  const step = (v2) => v2 < 60 ? 1 : 5;
  const set = (v2) => redraw(c2, { _tTimerPick: Math.max(1, Math.min(TIMER_MAX, v2)) });
  const close = () => shut(c2, { _tTimerPick: null });
  const [n2, u2] = tmLabel(m2);
  return Z`
    <div class="scrim" @click=${close}>
      <div class="sheet card tm-pick" @click=${(ev) => ev.stopPropagation()}>
        <div class="card-title">Timer</div>
        <div class="tm-read"><b>${n2}</b><span>${u2}</span></div>
        <div class="tm-slide">
          <button class="tm-step" aria-label="Less" @click=${() => set(m2 - step(m2 - 1))}><ha-icon icon="mdi:minus"></ha-icon></button>
          <input type="range" min="1" max=${TIMER_MAX} step="1" .value=${String(m2)}
            style="--p:${(m2 - 1) / (TIMER_MAX - 1) * 100}%"
            @input=${(ev) => {
    const v2 = +ev.target.value;
    set(v2 < 60 ? v2 : Math.round(v2 / 5) * 5);
  }}>
          <button class="tm-step" aria-label="More" @click=${() => set(m2 + step(m2))}><ha-icon icon="mdi:plus"></ha-icon></button>
        </div>
        <div class="tm-ticks"><span>1 min</span><span>1 h</span><span>2 h</span><span>3 h</span></div>
        <div class="tm-acts">
          <button class="tm-cancel" @click=${close}>Cancel</button>
          <button class="tm-go" @click=${() => {
    startTimer(c2, m2);
    shut(c2, { _tTimerPick: null, _tTimerLast: m2 });
  }}>
            <ha-icon icon="mdi:play"></ha-icon>Start</button>
        </div>
      </div>
    </div>`;
}
var SECURITY = { cameras: ["camera.kitchen_display", "camera.bedroom_echo"], mode: "input_boolean.inspection_mode" };
var securityOf = (x3) => Object.assign({}, SECURITY, x3.security === true ? {} : x3.security);
var secOpen = (c2, entity) => (((c2._st(entity) || {}).attributes || {}).entity_id || []).filter((id) => (c2._st(id) || {}).state === "on");
var securityPopup = (x3) => ({
  title: x3.name || "Security",
  icon: x3.icon || "mdi:shield-home",
  sections: [{ type: "security", entity: x3.entity, security: securityOf(x3) }]
});
function secPill(c2, x3) {
  const n2 = secOpen(c2, x3.entity).length, insp = (c2._st(securityOf(x3).mode) || {}).state === "on";
  return Z`<button class="tab st sec ${n2 || insp ? "warn" : "ok"}" @click=${() => c2._open(x3.entity)}>
    <ha-icon icon=${x3.icon || "mdi:shield-home"}></ha-icon><span>${x3.name || "Security"}</span>${n2 ? Z`<small>${n2} open</small>` : insp ? Z`<small>Inspection</small>` : J}</button>`;
}
function secCam(c2, id, insp, tap) {
  const e2 = c2._st(id);
  const name = e2 ? e2.attributes.friendly_name || id : id;
  const tok = e2 && e2.attributes.access_token;
  const live2 = tok && !insp && !["unavailable", "unknown"].includes(e2.state);
  return Z`<div class="sec-cam ${tap ? "tap" : ""}" data-cam=${id} @click=${tap || J}>${live2 ? Z`<img src=${`/api/camera_proxy_stream/${id}?token=${tok}`} alt=${name}>` : Z`<div class="sec-off"><ha-icon icon="mdi:cctv-off"></ha-icon>${insp ? "Off for the inspection" : "Camera offline"}</div>`}
    <span class="sec-name">${name}</span></div>`;
}
var secName = (c2, id) => (((c2._st(id) || {}).attributes || {}).friendly_name || id).replace(/ sensor$/i, "").replace(/^master bedroom /i, "Bedroom ").replace(/^guest bedroom /i, "Guest ");
function secSection(c2, s2) {
  const sec2 = s2.security, insp = (c2._st(sec2.mode) || {}).state === "on";
  const open = secOpen(c2, s2.entity);
  const nice = (id) => secName(c2, id);
  const cam = (id) => secCam(c2, id, insp, (ev) => openCam(c2, id, ev.currentTarget));
  return Z`
    <div class="pop-sub">${open.length ? `Open now (${open.length})` : "Doors & windows"}</div>
    ${open.length ? Z`<div class="pop-grid">${open.map((id) => c2._popTile({
    entity: id,
    name: nice(id),
    icon: /door/i.test(id) ? "mdi:door-open" : "mdi:window-open-variant"
  }))}</div>` : Z`<div class="sec-none"><ha-icon icon="mdi:check-circle-outline"></ha-icon>All shut</div>`}
    ${insp ? Z`<div class="pop-grid">${c2._popTile({ entity: sec2.mode, name: "Inspection mode", icon: "mdi:shield-lock" })}</div>` : J}
    <div class="pop-sub">Cameras</div>
    <div class="sec-cams">${sec2.cameras.map(cam)}</div>`;
}
function homeBubbles(c2) {
  const st2 = c2._config.status || [];
  const people = st2.filter((x3) => x3.person).map((x3) => {
    const e2 = c2._st(x3.entity);
    if (!e2) return J;
    const home = e2.state === "home", where2 = e2.state === "not_home" ? "Away" : e2.state;
    return Z`<button class="tab st ${home ? "st-home" : "st-away"}" @click=${() => c2._open(x3.entity)}>
      <ha-icon icon=${home ? "mdi:home-account" : "mdi:account-arrow-right-outline"}></ha-icon>
      <span>${x3.name}</span><small>${home ? "Home" : where2}</small></button>`;
  });
  const washer = c2._washer();
  const low = st2.find((x3) => /battery/.test(x3.entity));
  const lowOn = low && (c2._st(low.entity) || {}).state === (low.when || "on");
  const bats = lowOn ? (((c2._config.popups || {}).battery || {}).sections || []).flatMap((s2) => s2.items || []).map((t3) => ({ name: t3.name, v: num(c2, t3.entity) })).filter((t3) => t3.v != null).sort((a2, b2) => a2.v - b2.v) : [];
  const battery2 = !lowOn ? J : Z`<button class="tab st bad" @click=${() => c2._open(low.entity)}>
      <ha-icon icon=${low.icon}></ha-icon>${bats.length ? Z`<span>${Math.round(bats[0].v)}%</span><small>${bats[0].name}</small>` : Z`<span>${low.name}</span>`}</button>`;
  const alerts = st2.filter((x3) => !x3.person && !x3.weather && x3 !== low).map((x3) => {
    if (x3.security) return secPill(c2, x3);
    const e2 = c2._st(x3.entity);
    if (!e2 || e2.state !== (x3.when || "on")) return J;
    const tap = x3.toggle ? () => c2._call("homeassistant", "toggle", { entity_id: x3.entity }) : () => c2._open(x3.entity);
    return Z`<button class="tab st ${x3.tone || "warn"}" @click=${tap}><ha-icon icon=${x3.icon}></ha-icon><span>${x3.name}</span></button>`;
  });
  return Z`<div class="status hm-bub">${people}${washer}${battery2}${alerts}</div>`;
}
function agendaItems(c2) {
  const n2 = /* @__PURE__ */ new Date();
  const tom = new Date(n2);
  tom.setDate(n2.getDate() + 1);
  const dayName = (d2) => {
    const full = d2.toLocaleDateString("en-AU", { weekday: "long", day: "numeric", month: "short" });
    return d2.toDateString() === n2.toDateString() ? `Today \xB7 ${full}` : d2.toDateString() === tom.toDateString() ? `Tomorrow \xB7 ${full}` : full;
  };
  const out = [];
  let last = null, k2 = 0;
  for (const e2 of (c2._events || []).filter((x3) => c2._d(x3.end) > n2).slice(0, 9)) {
    const s2 = c2._d(e2.start), dn = dayName(s2 < n2 ? n2 : s2);
    if (dn !== last) {
      out.push(Z`<div class="cl-day">${dn}</div>`);
      last = dn;
    }
    const time = e2.start.dateTime ? `${c2._ampm(s2)} \u2013 ${c2._ampm(c2._d(e2.end))}` : "All day";
    out.push(Z`<div class="td-ev" style="--c:${e2.colour || EV_COLOURS[k2++ % EV_COLOURS.length]}"><small>${time}</small><b>${e2.summary}</b></div>`);
  }
  return out.length ? out : Z`<div class="muted">Nothing in the next week.</div>`;
}
function calendar(c2) {
  const n2 = /* @__PURE__ */ new Date(), DAYS2 = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  const MON = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  const out = agendaItems(c2);
  return Z`
    <div class="card rm-card hm-cal">
      <div class="td-date"><div class="td-dm">${DAYS2[n2.getDay()]} <span>${MON[n2.getMonth()]}</span></div><div class="td-n">${n2.getDate()}</div></div>
      <div class="cl-list">${out}</div>
    </div>`;
}
function hpPills(c2, hp) {
  const rooms = realRooms(c2), has = (r2) => r2.sensors && r2.sensors.length;
  const room = rooms.find((r2) => r2.climate === hp && has(r2)) || rooms.find(has);
  const by = (dc) => room && (room.sensors.find((s2) => ((c2._st(s2.entity) || {}).attributes || {}).device_class === dc) || {}).entity;
  const out = num(c2, c2._config.weather, "temperature"), hum = num(c2, by("humidity")), pm = num(c2, by("pm25"));
  const pill = (icon2, label, value) => Z`<span class="hp-pill"><ha-icon icon=${icon2}></ha-icon>${label ? Z`<em>${label}</em>` : J}${value}</span>`;
  return Z`<div class="hp-pills">
    ${out != null ? pill("mdi:white-balance-sunny", "Outside", `${out.toFixed(1)}\xB0`) : J}
    ${hum != null ? pill("mdi:water-outline", "", `${Math.round(hum)}%`) : J}
    ${pm != null ? pill("mdi:weather-windy", "Air", AIRC.pm2_5[4](pm)) : J}</div>`;
}
function hpTrend(c2, hp) {
  const e2 = c2._st(hp);
  if (!e2) return J;
  const d0 = /* @__PURE__ */ new Date();
  d0.setHours(0, 0, 0, 0);
  const h2 = c2._hpHist;
  if (!c2._hpBusy && (!h2 || h2.day !== +d0 || Date.now() - h2.at > 6e5)) {
    c2._hpBusy = true;
    c2.hass.callWS({
      type: "history/history_during_period",
      start_time: d0.toISOString(),
      entity_ids: [hp],
      minimal_response: false,
      no_attributes: false,
      significant_changes_only: false
    }).then((r2) => {
      const pts2 = (r2[hp] || []).map((x3) => [(x3.lu || x3.lc) * 1e3, (x3.a || {}).current_temperature]).filter(([t3, v2]) => typeof v2 === "number" && t3 >= +d0);
      c2._hpHist = { day: +d0, at: Date.now(), pts: pts2 };
    }).catch(() => {
      c2._hpHist = { day: +d0, at: Date.now(), pts: [] };
    }).finally(() => {
      c2._hpBusy = false;
      c2.requestUpdate();
    });
  }
  const now = Date.now(), cur = e2.attributes.current_temperature, set = e2.attributes.temperature;
  const pts = (h2 && h2.day === +d0 && h2.pts || []).concat(typeof cur === "number" ? [[now, cur]] : []);
  if (pts.length < 2) return Z`<div class="hp-trend"></div>`;
  const vals = pts.map((p2) => p2[1]).concat(typeof set === "number" ? [set] : []);
  const lo = Math.min(...vals) - 0.4, hi = Math.max(...vals) + 0.4;
  const X2 = (t3) => ((t3 - +d0) / (now - +d0) * 1e3).toFixed(1), Y2 = (v2) => ((hi - v2) / (hi - lo) * 100).toFixed(1);
  const line = "M" + pts.map(([t3, v2]) => `${X2(t3)},${Y2(v2)}`).join(" L");
  return Z`<div class="hp-trend">
    <svg viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
      <path class="ar" d="${line} L1000,100 L${X2(pts[0][0])},100 Z"></path>
      ${typeof set === "number" ? q`<line x1="0" x2="1000" y1=${Y2(set)} y2=${Y2(set)}></line>` : J}
      <path class="ln" d=${line}></path></svg>
    <i class="dot" style="top:${Y2(pts[pts.length - 1][1])}%"></i></div>`;
}
function homePage(c2) {
  const n2 = /* @__PURE__ */ new Date(), h2 = n2.getHours();
  const greet = h2 < 5 ? "Good night" : h2 < 12 ? "Good morning" : h2 < 17 ? "Good afternoon" : "Good evening";
  const groups = realRooms(c2).map((r2) => {
    const one = (r2.lights || []).length === 1 ? r2.lights[0].entity : null;
    return r2.group || one ? { entity: r2.group || one, name: r2.name, icon: r2.icon } : null;
  }).filter(Boolean);
  const on = groups.filter((l2) => (c2._st(l2.entity) || {}).state === "on").length;
  const hp = c2._config.climate;
  return Z`
    <div class="m-rooms m-home">
      <div class="rm-chips hm-top"><div class="pg-hi">${greet}</div>${homeBubbles(c2)}</div>
      <div class="rm-body">
        <div class="rm-side">${calendar(c2)}<div class="hm-pair">${shoppingTile(c2)}${timerCard(c2)}</div></div>
        <div class="rm-main">
          ${hp && c2._st(hp) ? Z`<div class="card ph-hp hm-hp">${c2._thermostat(hp, { head: hpPills(c2, hp), mid: hpTrend(c2, hp) })}</div>` : J}
          <div class="hm-tiles">
            ${sec("Scenes", J, sceneTiles(c2), "sm")}
            ${sec(
    "Lights",
    Z`<span class="rm-count">${on} on</span>
                <button class="rm-off" @click=${() => c2._call("light", "turn_off", { entity_id: groups.map((l2) => l2.entity) })}>All off</button>`,
    groups.map((l2) => x2(c2._lightTile(l2)))
  )}</div>
        </div>
      </div>
    </div>
    ${c2._config.swipe ? J : popPlayer(c2)}`;
}
var x2 = (t3) => Z`<div class="piece rt"><div class="ph-grid one x2">${t3}</div></div>`;
var sec = (title, extra, tiles, kind = "") => tiles.length ? Z`
  <div class="rm-sec"><div class="rm-h">${title}${extra}</div><div class="rm-grid ${kind}">${tiles}</div></div>` : J;
function roomHeatPump(c2, id) {
  const e2 = c2._st(id);
  if (!e2) return J;
  const a2 = e2.attributes;
  const setT = (d2) => c2._call("climate", "set_temperature", {
    entity_id: id,
    temperature: Math.min(a2.max_temp || 30, Math.max(a2.min_temp || 16, (Number(a2.temperature) || 21) + d2))
  });
  return Z`
    <div class="rm-hp"><div><b>Heat pump</b><span>${cap(e2.state)} · ${a2.current_temperature}° now</span></div>
      <button class="round small" @click=${() => setT(-0.5)}><ha-icon icon="mdi:minus"></ha-icon></button>
      <b class="rm-hp-t">${a2.temperature}°</b>
      <button class="round small" @click=${() => setT(0.5)}><ha-icon icon="mdi:plus"></ha-icon></button></div>`;
}
var castSelf = (e2) => e2.attributes.app_name === "Home Assistant Lovelace" || /^Kitchen Show/.test(e2.attributes.media_title || "");
var quiet = (e2) => castSelf(e2) ? { ...e2, state: "idle", attributes: { ...e2.attributes, media_title: null, entity_picture: null } } : e2;
function npRow(c2, m2, e2, opts = {}) {
  const a2 = e2.attributes, pic = a2.entity_picture, playing = e2.state === "playing";
  const ep = (a2.media_title || "").match(/^(.+?)\s+-\s+(?:S\d+\s*\W\s*)?E\d+\s+-\s+(.+)$/);
  const title = ep ? ep[1] : c2._title(a2), sub = ep ? ep[2] : "";
  const off = ["off", "standby", "unavailable"].includes(e2.state);
  return Z`
    <div class="rm-np ${playing ? "on" : ""} ${opts.sel ? "sel" : ""}" @click=${opts.pick || null}>
      ${pic ? Z`<span class="rm-np-art" style="background-image:url('${pic}')"></span>` : Z`<span class="rm-np-art ico"><ha-icon icon=${m2.icon || "mdi:speaker"}></ha-icon></span>`}
      <span class="rm-np-t"><b>${opts.name ? m2.name : title || "Nothing playing"}</b>
        <span>${(opts.name ? [title || (off ? "Off" : "Nothing playing"), sub] : [m2.name, sub]).concat(title && !playing ? ["Paused"] : []).filter(Boolean).join(" \xB7 ")}</span></span>
      ${opts.name && playing ? bars() : J}
      <button class="round small" @click=${(ev) => {
    ev.stopPropagation();
    c2._call("media_player", "media_play_pause", { entity_id: m2.entity });
  }}>
        <ha-icon icon=${playing ? "mdi:pause" : "mdi:play"}></ha-icon></button>
    </div>`;
}
function roomNow(c2, media) {
  const ps2 = media.map((m2) => ({ m: m2, e: c2._st(m2.entity) })).filter((x3) => x3.e).map((x3) => ({ m: x3.m, e: quiet(x3.e) }));
  const p2 = ps2.find((x3) => x3.e.state === "playing") || ps2.find((x3) => c2._title(x3.e.attributes)) || ps2[0];
  return p2 ? npRow(c2, p2.m, p2.e) : J;
}
function securityRoom(c2, x3) {
  const cfg = securityOf(x3), insp = (c2._st(cfg.mode) || {}).state === "on";
  const all = ((c2._st(x3.entity) || {}).attributes || {}).entity_id || [];
  const open = all.filter((id) => (c2._st(id) || {}).state === "on").length;
  const dw = (id) => {
    const on = (c2._st(id) || {}).state === "on", door = /door/i.test(id);
    const icon2 = door ? on ? "mdi:door-open" : "mdi:door-closed" : on ? "mdi:window-open-variant" : "mdi:window-closed-variant";
    return x2(Z`<button class="card tile sec-dw ${on ? "open" : ""}" @click=${(ev) => c2._openDetail({ entity: id, name: secName(c2, id), icon: icon2 }, ev.currentTarget)}>
      <span class="tile-ico"><ha-icon icon=${icon2}></ha-icon></span>
      <span class="tile-text"><span class="tile-name">${secName(c2, id)}</span><span class="muted">${on ? "Open" : "Shut"}</span></span></button>`);
  };
  const cam = (id) => x2(Z`<button class="card tile sec-camtile" @click=${() => openCam(c2, id)}>${secCam(c2, id, insp)}</button>`);
  return Z`
    <div class="rm-body sec-room">
      <div class="rm-main">
        ${sec("Doors & windows", Z`<span class="rm-count ${open ? "warn" : ""}">${open ? `${open} open` : "All shut"}</span>`, all.map(dw), "sm")}
        ${sec("Cameras", insp ? Z`<span class="rm-count warn">Inspection mode</span>` : J, cfg.cameras.map(cam))}
      </div>
    </div>`;
}
function openCam(c2, id, from) {
  const e2 = c2._st(id);
  c2._popBack = c2._pop && c2._pop !== "__camera" ? c2._pop : null;
  c2._popReturn = `.sec-cam.tap[data-cam="${id}"]`;
  const show = () => {
    c2._config = Object.assign({}, c2._config, { popups: Object.assign({}, c2._config.popups, {
      __camera: { title: e2 && e2.attributes.friendly_name || id, icon: "mdi:cctv", sections: [{ type: "camera", entity: id }] }
    }) });
    c2._pop = "__camera";
  };
  if (from && c2._morph) c2._morph(from, show, ".sec-cams.one .sec-cam");
  else {
    show();
    c2.requestUpdate();
  }
}
var camSection = (c2, s2) => {
  const insp = (c2._st(SECURITY.mode) || {}).state === "on";
  return Z`<div class="sec-cams one">${secCam(c2, s2.entity, insp)}</div>`;
};
function pickRoom(c2, name, order) {
  const cur = c2._tRoom || order[0];
  if (name === cur) return;
  const dir = order.indexOf(name) > order.indexOf(cur) ? 1 : -1;
  redraw(c2, { _tRoom: name });
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  c2.updateComplete.then(() => {
    const el = c2.renderRoot.querySelector(".m-rooms .rm-body");
    if (el && el.animate) el.animate(
      [{ transform: `translateX(${dir * 56}px)`, opacity: 0 }, { transform: "none", opacity: 1 }],
      { duration: 380, easing: "cubic-bezier(0.32, 0.72, 0, 1)" }
    );
  });
}
function roomsPage(c2) {
  const rooms = realRooms(c2);
  const secX = (c2._config.status || []).find((x3) => x3.security);
  const order = [...rooms.map((x3) => x3.name), "__security"];
  const chips = Z`<div class="rm-chips">${rooms.map((x3) => Z`
        <button class="tab ${x3.name === c2._tRoom || !c2._tRoom && x3 === rooms[0] ? "on" : ""}" @click=${() => pickRoom(c2, x3.name, order)}>
          <ha-icon icon=${x3.icon}></ha-icon><span>${x3.name}</span></button>`)}${secX ? Z`
        <button class="tab ${c2._tRoom === "__security" ? "on" : ""}" @click=${() => pickRoom(c2, "__security", order)}>
          <ha-icon icon=${secX.icon || "mdi:shield-home"}></ha-icon><span>${secX.name || "Security"}</span></button>` : J}</div>`;
  if (secX && c2._tRoom === "__security") return Z`<div class="m-rooms">${chips}${securityRoom(c2, secX)}</div>`;
  const r2 = rooms.find((x3) => x3.name === c2._tRoom) || rooms[0];
  if (!r2) return J;
  const lights = (r2.group ? [{ entity: r2.group, name: `All ${r2.name}`, icon: "mdi:lightbulb-group" }] : []).concat(r2.lights || []);
  const on = (r2.lights || []).filter((l2) => (c2._st(l2.entity) || {}).state === "on").length;
  const air = roomAir(r2);
  const row = (t3) => Z`<div class="piece rw"><div class="ph-grid one">${t3}</div></div>`;
  const plugs = [...(r2.switches || []).map((s2) => row(c2._switchTile(s2))), ...(r2.plants || []).map((p2) => row(c2._plantTile(p2)))];
  return Z`
    <div class="m-rooms">
      ${chips}
      <div class="rm-body">
        <div class="rm-main">
          ${sec("Scenes", J, (r2.scenes || []).map((s2) => x2(c2._sceneBtn(s2, true))), "sm")}
          ${sec(
    "Lights",
    Z`<span class="rm-count">${on} on</span>
              <button class="rm-off" @click=${() => c2._call("light", "turn_off", { entity_id: lights.map((l2) => l2.entity) })}>All off</button>`,
    lights.map((l2) => x2(c2._lightTile(l2)))
  )}
        </div>
        <div class="rm-side">
          ${(r2.media || []).length ? roomNow(c2, r2.media) : J}
          ${r2.climate || air.length ? Z`<div class="card rm-card rm-clim"><div class="card-title">Climate</div>
            ${r2.climate ? roomHeatPump(c2, r2.climate) : J}
            <div class="rm-air n${air.length}">${air.map((x3) => airTile(c2, x3))}</div></div>` : J}
          ${plugs.length ? Z`<div class="card rm-card"><div class="card-title">Plugs & plants</div>
            <div class="rm-plugs">${plugs}</div></div>` : J}
        </div>
      </div>
    </div>`;
}
function outside(c2) {
  const w2 = c2._st(c2._config.weather);
  if (!w2) return J;
  const a2 = w2.attributes, cond = c2._cond(w2), f2 = c2._forecast;
  const inside = (attr) => {
    const vals = realRooms(c2).flatMap((r2) => roomAir(r2)).filter((x3) => (x3.attr || x3.entity).includes(attr)).map((x3) => num(c2, x3.entity, x3.attr)).filter((v2) => v2 != null);
    return vals.length ? `${Math.round(Math.min(...vals))}\u2013${Math.round(Math.max(...vals))}` : "\u2013";
  };
  return Z`
    <div class="card out2" @click=${() => c2._open(c2._config.weather)}>
      <div class="out2-top"><div class="out2-ico">${c2._wxIcon(w2.state)}</div>
        <div><div class="out2-t">${c2._deg(a2.temperature)}</div><div class="out2-c">${cond[1]}</div></div></div>
      <div class="out2-chips">
        ${f2 ? Z`<span><ha-icon icon="mdi:arrow-up"></ha-icon>${Math.round(f2.temperature)}°</span>
          <span><ha-icon icon="mdi:arrow-down"></ha-icon>${Math.round(f2.templow)}°</span>` : J}
        ${a2.humidity != null ? Z`<span><ha-icon icon="mdi:water-percent"></ha-icon>${a2.humidity}%</span>` : J}
        ${a2.wind_speed != null ? Z`<span><ha-icon icon="mdi:weather-windy"></ha-icon>${Math.round(a2.wind_speed)} km/h</span>` : J}
      </div>
      <div class="out2-fc">${(c2._daily || []).slice(1, 6).map((d2) => Z`
        <div><span>${new Date(d2.datetime).toLocaleDateString("en-AU", { weekday: "short" })}</span>
          <div class="fc-ico">${c2._wxIcon(d2.condition)}</div><b>${Math.round(d2.temperature)}°</b><small>${Math.round(d2.templow)}°</small></div>`)}</div>
      <div class="out2-in"><span>Inside</span><b>${inside("temperature")}°</b><span>Humidity</span><b>${inside("humidity")}%</b></div>
    </div>`;
}
function heatPump(c2) {
  const id = c2._config.climate, e2 = id && c2._st(id);
  if (!e2) return J;
  const a2 = e2.attributes;
  const setT = (d2) => c2._call("climate", "set_temperature", {
    entity_id: id,
    temperature: Math.min(a2.max_temp || 30, Math.max(a2.min_temp || 16, (Number(a2.temperature) || 21) + d2))
  });
  const room = (realRooms(c2).find((r2) => r2.climate === id) || {}).name || "";
  const modes = [["heat", "mdi:fire", "Heat"], ["cool", "mdi:snowflake", "Cool"], ["off", "mdi:power", "Off"]];
  return Z`
    <div class="card hp2">
      <div class="hp2-top"><div><div class="hp2-lbl">Heat pump</div>
          <div class="hp2-sub">${room ? `${room} \xB7 ` : ""}Target <b class="hp2-tgt">${a2.temperature}°</b></div></div>
        <span class="hp2-now">${a2.current_temperature}°</span></div>
      <div class="hp2-set">
        <button class="sq" @click=${() => setT(-0.5)}><ha-icon icon="mdi:minus"></ha-icon></button>
        <button class="sq" @click=${() => setT(0.5)}><ha-icon icon="mdi:plus"></ha-icon></button></div>
      <div class="hp2-modes">${modes.map(([m2, i2, n2]) => Z`
        <button class="chip ${e2.state === m2 ? "on" : ""}" @click=${() => c2._call("climate", "set_hvac_mode", { entity_id: id, hvac_mode: m2 })}>
          <ha-icon icon=${i2}></ha-icon>${n2}</button>`)}</div>
    </div>`;
}
function climatePage(c2) {
  return Z`
    <div class="m-cl2">
      <div class="m-col">${outside(c2)}${heatPump(c2)}</div>
      <div class="rooms2">${realRooms(c2).slice(0, 4).map((r2) => {
    const air = roomAir(r2);
    return Z`<div class="card rc2"><div class="rc2-head"><ha-icon icon=${r2.icon}></ha-icon><span>${r2.name}</span></div>
          <div class="rc2-grid n${air.length}">${air.map((x3) => airTile(c2, x3))}</div></div>`;
  })}</div>
    </div>`;
}
function nowCard(c2, p2) {
  const e2 = c2._st(p2.entity), a2 = e2.attributes, vid = volEntity(c2, p2.entity), va = (c2._st(vid) || e2).attributes;
  const v2 = p2.entity === c2._config.tablet_tv ? video(c2, a2) : null;
  const pic = v2 && v2.bg || a2.entity_picture, app = a2.app_name || a2.source || "";
  const mp = (svc) => c2._call("media_player", svc, { entity_id: p2.entity });
  const skip = (svc) => c2._call("media_player", svc, {
    entity_id: p2.native && a2.source !== "Music Assistant Queue" && c2._st(p2.native) ? p2.native : p2.entity
  });
  const step = (d2) => c2._call("media_player", "volume_set", {
    entity_id: vid,
    volume_level: Math.min(1, Math.max(0, Math.round(((va.volume_level || 0) + d2) * 100) / 100))
  });
  const dur2 = a2.media_duration || 0;
  let pos = a2.media_position || 0;
  if (e2.state === "playing" && a2.media_position_updated_at) pos += (Date.now() - new Date(a2.media_position_updated_at).getTime()) / 1e3;
  pos = Math.max(0, dur2 ? Math.min(dur2, pos) : pos);
  const t3 = (s2) => `${Math.floor(s2 / 60)}:${String(Math.floor(s2 % 60)).padStart(2, "0")}`;
  const title = v2 ? v2.ep ? v2.ep.t : v2.name : c2._title(a2) || (["off", "standby"].includes(e2.state) ? "Off" : "Nothing playing");
  const sub = v2 ? v2.ep ? `${v2.name} \xB7 ${v2.ep.s ? `Season ${v2.ep.s}, ` : ""}Episode ${v2.ep.e}` : "" : c2._artist(a2) || "";
  return Z`
    <div class="card md-now ${v2 ? "vid" : ""}">
      <span class="md-art ${pic ? "" : "none"}" style=${pic ? `background-image:url('${pic}')` : ""}>
        ${v2 && v2.logo ? Z`<img class="md-logo" src=${v2.logo} alt="">` : pic ? J : Z`<ha-icon icon=${p2.icon}></ha-icon>`}</span>
      <div class="md-info">
        <div class="md-tag"><ha-icon icon=${p2.icon}></ha-icon>${p2.name}${app ? ` \xB7 ${app}` : ""}${e2.state === "playing" ? Z`<span class="md-on">${bars()}Playing</span>` : J}</div>
        <div class="md-title">${title}</div>
        ${sub ? Z`<div class="md-sub">${sub}</div>` : J}
        ${dur2 ? Z`<div class="ctl2-prog"><span>${t3(pos)}</span>${wave(pos / dur2, e2.state === "playing", "ctl2-track")}<span>${t3(dur2)}</span></div>` : J}
        <div class="md-row">
          <div class="pp-ctrl ctl2-mid">
            <button class="round small" @click=${() => skip("media_previous_track")}><ha-icon icon="mdi:skip-previous"></ha-icon></button>
            <button class="round play" @click=${() => mp("media_play_pause")}><ha-icon icon=${e2.state === "playing" ? "mdi:pause" : "mdi:play"}></ha-icon></button>
            <button class="round small" @click=${() => skip("media_next_track")}><ha-icon icon="mdi:skip-next"></ha-icon></button></div>
          ${va.volume_level != null ? Z`<div class="ctl2-vol">
            <button class="round small" @click=${() => step(-0.02)}><ha-icon icon="mdi:minus"></ha-icon></button>
            <b>${Math.round(va.volume_level * 100)}%</b>
            <button class="round small" @click=${() => step(0.02)}><ha-icon icon="mdi:plus"></ha-icon></button></div>` : J}
        </div>
      </div>
    </div>`;
}
var PLAY_ON = ["playing", "paused"];
function mpos(e2) {
  const a2 = e2.attributes, dur2 = a2.media_duration || 0;
  let pos = a2.media_position || 0;
  if (e2.state === "playing" && a2.media_position_updated_at) pos += (Date.now() - new Date(a2.media_position_updated_at).getTime()) / 1e3;
  return { pos: Math.max(0, dur2 ? Math.min(dur2, pos) : pos), dur: dur2 };
}
var mmss = (s2) => {
  s2 = Math.max(0, Math.floor(s2));
  const h2 = Math.floor(s2 / 3600), m2 = Math.floor(s2 % 3600 / 60), x3 = String(s2 % 60).padStart(2, "0");
  return h2 ? `${h2}:${String(m2).padStart(2, "0")}:${x3}` : `${m2}:${x3}`;
};
function volCtl(c2, p2, cls = "") {
  const vid = volEntity(c2, p2.entity), va = (c2._st(vid) || c2._st(p2.entity) || {}).attributes || {};
  if (va.volume_level == null) return J;
  const step = (d2) => c2._call("media_player", "volume_set", {
    entity_id: vid,
    volume_level: Math.min(1, Math.max(0, Math.round((va.volume_level + d2) * 100) / 100))
  });
  return Z`<div class="mb-vol ${cls}">
    <button class="round small" title="Quieter" @click=${() => step(-0.02)}><ha-icon icon="mdi:minus"></ha-icon></button>
    <b>${Math.round(va.volume_level * 100)}%</b>
    <button class="round small" title="Louder" @click=${() => step(0.02)}><ha-icon icon="mdi:plus"></ha-icon></button></div>`;
}
var skipOn = (c2, p2, e2) => p2.native && e2.attributes.source !== "Music Assistant Queue" && c2._st(p2.native) ? p2.native : p2.entity;
var tvSound = (p2, e2) => !!p2.follows && /tv/i.test(e2.attributes.source || e2.attributes.media_title || "");
var ppIcon = (e2) => e2.state === "playing" ? "mdi:pause" : "mdi:play";
function tvCard(c2, p2) {
  const e2 = quiet(c2._st(p2.entity)), a2 = e2.attributes, on = PLAY_ON.includes(e2.state);
  const v2 = video(c2, a2), pic = v2 && v2.bg || a2.entity_picture, app = a2.app_name || a2.source || "";
  const { pos, dur: dur2 } = mpos(e2);
  const title = v2 ? v2.ep ? v2.name : v2.name : c2._title(a2) || (["off", "standby"].includes(e2.state) ? "Off" : "Nothing playing");
  const sub = [app, v2 && v2.ep ? `${v2.ep.s ? `S${v2.ep.s} ` : ""}E${v2.ep.e} \xB7 ${v2.ep.t}` : c2._artist(a2)].filter(Boolean).join(" \xB7 ");
  const mp = (svc) => c2._call("media_player", svc, { entity_id: p2.entity });
  return Z`
    <div class="mb-tv ${pic ? "" : "none"} ${on ? "" : "idle"}" style=${pic ? `--art:url('${pic}')` : ""}>
      <button class="mb-hit" aria-label="Plex On Deck" @click=${() => openDeck(c2)}></button>
      <div class="mb-tv-in">
        <div class="mb-tv-top"><span class="mb-chip"><ha-icon icon=${p2.icon}></ha-icon>${p2.name}</span>
          ${c2._config.plex_deck ? Z`<span class="mb-chip soft">Tap for On Deck</span>` : J}</div>
        <div class="mb-tv-foot">
          ${sub ? Z`<div class="mb-kick">${sub}</div>` : J}
          <div class="mb-tv-title">${title}</div>
          ${dur2 ? Z`<div class="ctl2-prog"><span>${mmss(pos)}</span>${wave(pos / dur2, e2.state === "playing", "ctl2-track")}<span>−${mmss(dur2 - pos)}</span></div>` : J}
          ${on ? Z`<div class="mb-row">
            <button class="round" title="Previous" @click=${() => mp("media_previous_track")}><ha-icon icon="mdi:skip-previous"></ha-icon></button>
            <button class="round play" @click=${() => mp("media_play_pause")}><ha-icon icon=${ppIcon(e2)}></ha-icon></button>
            <button class="round" title="Next" @click=${() => mp("media_next_track")}><ha-icon icon="mdi:skip-next"></ha-icon></button>
            <span class="mb-gap"></span>${volCtl(c2, p2)}</div>` : J}
        </div>
      </div>
    </div>`;
}
function spkCard(c2, p2) {
  const e2 = quiet(c2._st(p2.entity)), a2 = e2.attributes, tv = tvSound(p2, e2), pic = !tv && a2.entity_picture;
  return Z`
    <div class="card mb-spk ${e2.state === "playing" ? "on" : "paused"}">
      <button class="mb-hit" aria-label=${p2.name} @click=${() => tv ? openDeck(c2) : openMusic(c2, p2.entity)}></button>
      <div class="mb-spk-in">
        <div class="mb-spk-top">
          <span class="mb-art" style=${pic ? `background-image:url('${pic}')` : ""}>${pic ? J : Z`<ha-icon icon=${p2.icon}></ha-icon>`}</span>
          <span class="mb-spk-t"><small>${p2.name}</small><b>${tv ? "TV sound" : c2._title(a2)}</b><span>${tv ? "With the Apple TV" : c2._artist(a2)}</span></span>
        </div>
        <div class="mb-row">
          <button class="round" @click=${() => c2._call("media_player", "media_play_pause", { entity_id: p2.entity })}><ha-icon icon=${ppIcon(e2)}></ha-icon></button>
          <span class="mb-gap"></span>${volCtl(c2, p2, "sm")}</div>
      </div>
    </div>`;
}
function gameCard(g2) {
  return Z`<div class="card mb-spk on game"><div class="mb-spk-in"><div class="mb-spk-top">
    <span class="mb-art" style=${g2.bg ? `background-image:url('${g2.bg}')` : ""}>${g2.bg ? J : Z`<ha-icon icon="mdi:controller"></ha-icon>`}</span>
    <span class="mb-spk-t"><small>${g2.name}</small><b>${g2.title}</b><span>Gaming</span></span></div></div></div>`;
}
function mediaPage(c2) {
  const ps2 = players(c2);
  if (!ps2.length) return J;
  const tvp = ps2.find((p2) => p2.entity === c2._config.tablet_tv);
  const others = ps2.filter((p2) => p2 !== tvp);
  const has = (p2) => {
    const e2 = quiet(c2._st(p2.entity));
    return PLAY_ON.includes(e2.state) && (c2._title(e2.attributes) || tvSound(p2, e2));
  };
  const act = others.filter(has).sort((x3, y2) => (c2._st(y2.entity).state === "playing") - (c2._st(x3.entity).state === "playing"));
  const idle = others.filter((p2) => !act.includes(p2));
  const g2 = game(c2), n2 = ps2.filter((p2) => live(c2, p2.entity)).length;
  const pauseAll = () => c2._call("media_player", "media_pause", { entity_id: ps2.filter((p2) => c2._st(p2.entity).state === "playing").map((p2) => p2.entity) });
  return Z`
    <div class="m-rooms m-media mb">
      <div class="rm-chips"><div class="pg-hi">Media${n2 ? Z`<span class="rm-count">${n2} playing</span>` : J}</div>
        ${n2 ? Z`<button class="rm-off mb-all" @click=${pauseAll}>Pause all</button>` : J}</div>
      <div class="mb-grid">
        ${tvp ? tvCard(c2, tvp) : J}
        ${g2 ? gameCard(g2) : J}
        ${act.map((p2) => spkCard(c2, p2))}
        ${idle.length ? Z`<div class="mb-idle"><small>Idle</small>
          <div class="mb-idle-l">${idle.map((p2) => Z`<button class="chip" @click=${() => openMusic(c2, p2.entity)}><ha-icon icon=${p2.icon}></ha-icon>${p2.name}</button>`)}</div>
          <span class="mb-gap"></span><span class="mb-hint">Tap a speaker to start a playlist on it</span></div>` : J}
      </div>
    </div>`;
}
function openMusic(c2, id) {
  redraw(c2, { _tMusic: id, _tNext: null });
  c2.hass.callWS({ type: "execute_script", sequence: [{ action: "music_assistant.get_queue", target: { entity_id: id }, response_variable: "q" }, { stop: "", response_variable: "q" }] }).then((r2) => {
    const q2 = (r2.response || {})[id] || {};
    const it2 = q2.next_item || {};
    const m2 = it2.media_item || it2;
    if (c2._tMusic === id) redraw(c2, { _tNext: m2.name ? { name: m2.name, sub: (m2.artists || []).map((x3) => x3.name).join(", ") || it2.name } : null });
  }).catch(() => {
  });
}
function musicSheet(c2) {
  const id = c2._tMusic, p2 = id && players(c2).find((x3) => x3.entity === id);
  if (!p2) return J;
  const e2 = quiet(c2._st(id)), a2 = e2.attributes, title = c2._title(a2), on = PLAY_ON.includes(e2.state) && title;
  const { pos, dur: dur2 } = mpos(e2), pic = a2.entity_picture;
  const lists = ((c2._st(c2._config.playlists) || {}).attributes || {}).items || [];
  const members = a2.group_members || [];
  const mates = players(c2).filter((x3) => x3.entity !== id && x3.entity !== c2._config.tablet_tv && !x3.follows);
  const call = (svc, extra = {}) => c2._call("media_player", svc, { entity_id: id, ...extra });
  return Z`
    <div class="scrim" @click=${() => shut(c2, { _tMusic: null })}>
      <div class="sheet card mb-sheet" @click=${(ev) => ev.stopPropagation()}>
        <div class="mb-sh-main">
          <div class="mb-sh-head"><small>${p2.name}</small><button class="round small" @click=${() => shut(c2, { _tMusic: null })}><ha-icon icon="mdi:close"></ha-icon></button></div>
          ${on ? Z`
            <div class="mb-sh-now"><span class="mb-art big" style=${pic ? `background-image:url('${pic}')` : ""}>${pic ? J : Z`<ha-icon icon=${p2.icon}></ha-icon>`}</span>
              <div class="mb-sh-t"><b>${title}</b><span>${[c2._artist(a2), a2.media_album_name].filter(Boolean).join(" \xB7 ")}</span>
                ${dur2 ? Z`<div class="ctl2-prog"><span>${mmss(pos)}</span>${wave(pos / dur2, e2.state === "playing", "ctl2-track")}<span>${mmss(dur2)}</span></div>` : J}</div></div>
            <div class="mb-row">
              <button class="round" @click=${() => c2._call("media_player", "media_previous_track", { entity_id: skipOn(c2, p2, e2) })}><ha-icon icon="mdi:skip-previous"></ha-icon></button>
              <button class="round play" @click=${() => call("media_play_pause")}><ha-icon icon=${ppIcon(e2)}></ha-icon></button>
              <button class="round" @click=${() => c2._call("media_player", "media_next_track", { entity_id: skipOn(c2, p2, e2) })}><ha-icon icon="mdi:skip-next"></ha-icon></button>
              <span class="mb-gap"></span>${volCtl(c2, p2)}</div>
            ${c2._tNext ? Z`<div class="mb-next"><small>Up next</small><b>${c2._tNext.name}</b><span>${c2._tNext.sub}</span></div>` : J}` : Z`<div class="mb-sh-empty"><b>Nothing playing on ${p2.name}</b><span>Pick a playlist to start it here.</span></div>`}
        </div>
        <div class="mb-sh-side">
          <small>Play here</small>
          <div class="mb-pl">${lists.map((l2) => Z`
            <button class="mb-pl-i" @click=${() => {
    c2._call("music_assistant", "play_media", { entity_id: id, media_id: l2.uri, media_type: "playlist", enqueue: "replace" });
  }}>
              <span class="mb-art sm" style=${l2.image ? `background-image:url('${c2._u(l2.image)}')` : ""}></span><span>${l2.name}</span><ha-icon icon="mdi:play"></ha-icon></button>`)}</div>
          ${on ? Z`<small>Play the same on</small>
            <div class="mb-grp">${mates.map((x3) => {
    const inn = members.includes(x3.entity);
    return Z`<button class="chip ${inn ? "on" : ""}" @click=${() => inn ? c2._call("media_player", "unjoin", { entity_id: x3.entity }) : call("join", { group_members: [x3.entity] })}>${x3.name}</button>`;
  })}</div>` : J}
        </div>
      </div>
    </div>`;
}
function openDeck(c2) {
  if (!c2._config.plex_deck) return;
  redraw(c2, { _tDeck: true, _tDeckMsg: "" });
  c2._call("homeassistant", "update_entity", { entity_id: c2._config.plex_deck });
}
function plexClient(c2) {
  const ok = (id) => {
    const e2 = c2._st(id);
    return e2 && !["unavailable", "unknown"].includes(e2.state);
  };
  if (c2._config.plex_client && ok(c2._config.plex_client)) return c2._config.plex_client;
  return Object.keys(c2.hass.states).find((id) => id.startsWith("media_player.plex_") && ok(id) && /apple tv|living/i.test(c2.hass.states[id].attributes.friendly_name || id));
}
function deckSheet(c2) {
  if (!c2._tDeck) return J;
  const a2 = (c2._st(c2._config.plex_deck) || {}).attributes || {};
  const play = (x3) => {
    const cl = plexClient(c2);
    if (cl) {
      c2._call("media_player", "play_media", { entity_id: cl, media_content_type: "video", media_content_id: `plex://${a2.server}/${x3.key}?resume=1` });
      shut(c2, { _tDeck: null });
    } else {
      c2._call("media_player", "select_source", { entity_id: c2._config.tablet_tv, source: "Plex" });
      redraw(c2, { _tDeckMsg: `Opening Plex on the Apple TV. Tap ${x3.show} again once it's open.` });
    }
  };
  const left = (x3) => x3.pct ? `${x3.ep} \xB7 ${mmss(x3.left).replace(/:\d\d$/, "")} left` : x3.ep;
  return Z`
    <div class="scrim" @click=${() => shut(c2, { _tDeck: null })}>
      <div class="sheet card mb-deck" @click=${(ev) => ev.stopPropagation()}>
        <div class="mb-sh-head"><b>On Deck</b><span class="mb-plex">Plex</span><span class="mb-hint">${c2._tDeckMsg || "Tap to resume on the Apple TV"}</span>
          <span class="mb-gap"></span><button class="round small" @click=${() => shut(c2, { _tDeck: null })}><ha-icon icon="mdi:close"></ha-icon></button></div>
        <div class="mb-posters">${(a2.deck || []).map((x3) => Z`
          <button class="mb-poster" @click=${() => play(x3)}>
            <span class="mb-pimg" style=${x3.poster ? `background-image:url('${x3.poster}')` : ""}>${x3.pct ? Z`<i style="--p:${x3.pct}%"></i>` : J}</span>
            <b>${x3.show}</b><span>${left(x3)}</span></button>`)}</div>
        ${(a2.recent || []).length ? Z`<small>Recently added</small>
          <div class="mb-recent">${a2.recent.map((x3) => Z`
            <button class="mb-rec" @click=${() => play(x3)}><span class="mb-pimg sm" style=${x3.poster ? `background-image:url('${x3.poster}')` : ""}></span>
              <span class="mb-rec-t"><b>${x3.show}</b><span>${x3.ep}</span></span></button>`)}</div>` : J}
      </div>
    </div>`;
}
var myRoom = (c2) => (c2._config.rooms || []).find((r2) => r2.name === c2._config.room) || {};
function hpTile(c2) {
  const id = c2._config.climate, e2 = id && c2._st(id);
  if (!e2) return J;
  const a2 = e2.attributes, on = !["off", "unavailable"].includes(e2.state);
  return Z`
    <button class="card tile ${on ? "on" : ""}" @click=${() => redraw(c2, { _tHp: true })}>
      <span class="tile-ico"><ha-icon icon="mdi:air-conditioner"></ha-icon></span>
      <span class="tile-text"><span class="tile-name">Heat pump</span>
        <span class="muted">${cap(e2.state === "heat_cool" ? "auto" : e2.state)}${a2.temperature != null ? ` \xB7 ${a2.temperature}\xB0` : ""}</span></span>
    </button>`;
}
function roomTile(c2, x3) {
  const d2 = x3.entity.split(".")[0];
  if (d2 === "climate") return hpTile(c2);
  if (d2 === "light") return c2._lightTile(x3);
  if (d2 === "switch") return c2._switchTile(x3);
  return c2._sceneBtn(x3, true);
}
function bedMain(c2) {
  const r2 = myRoom(c2), n2 = /* @__PURE__ */ new Date(), h2 = n2.getHours();
  const greet = h2 < 5 ? "Good night" : h2 < 12 ? "Good morning" : h2 < 17 ? "Good afternoon" : "Good evening";
  const DAYS2 = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"], MON = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  const lights = (r2.group ? [{ entity: r2.group, name: `All ${r2.name}`, icon: "mdi:lightbulb-group" }] : []).concat(r2.lights || []);
  const on = (r2.lights || []).filter((l2) => (c2._st(l2.entity) || {}).state === "on").length;
  const scenes = (c2._config.room_scenes || []).filter((x3) => c2._st(x3.entity));
  return Z`
    <div class="m-rooms m-bed m-bmain">
      <div class="rm-chips"><div class="pg-hi">${greet}</div></div>
      <div class="rm-body">
        <button class="card rm-card bd-date" @click=${() => redraw(c2, { _tAgenda: true })}>
          <span class="td-dm">${DAYS2[n2.getDay()]} <span>${MON[n2.getMonth()]}</span></span><span class="td-n">${n2.getDate()}</span></button>
        <div class="rm-main">
          ${sec("Lights", Z`<span class="rm-count">${on} on</span>`, lights.map((l2) => x2(c2._lightTile(l2))))}
          ${sec("Scenes", J, scenes.map((x3) => x2(roomTile(c2, x3))))}
        </div>
      </div>
    </div>`;
}
function bedClimate(c2) {
  const r2 = myRoom(c2), air = roomAir(r2);
  const row = (t3) => Z`<div class="piece rw"><div class="ph-grid one">${t3}</div></div>`;
  const rows2 = [...(r2.switches || []).map((s2) => row(c2._switchTile(s2))), row(hpTile(c2))];
  return Z`
    <div class="m-rooms m-bed m-bclim">
      <div class="rm-chips"><div class="pg-hi">Climate</div></div>
      <div class="rm-body">
        <div class="rm-main">
          <div class="card rm-card rm-clim"><div class="rm-air n${air.length}">${air.map((x3) => airTile(c2, x3))}</div></div>
          <div class="bd-rows">${rows2}</div>
        </div>
      </div>
    </div>`;
}
function bedMedia(c2) {
  const id = c2._config.room_player, p2 = players(c2).find((x3) => x3.entity === id) || players(c2)[0];
  const pl = c2._playlists();
  return Z`
    <div class="m-rooms m-bed m-bmedia">
      <div class="rm-chips"><div class="pg-hi">${c2._config.room} media</div></div>
      <div class="rm-body">
        <div class="rm-main">${p2 ? nowCard(c2, p2) : J}</div>
        <div class="rm-side">${pl === J ? J : Z`<div class="rm-sec md-pl">${pl}</div>`}</div>
      </div>
    </div>`;
}
function bedSheets(c2) {
  if (!c2._config.room) return J;
  const hp = c2._config.climate;
  return Z`
    ${c2._tHp && c2._st(hp) ? Z`
      <div class="scrim" @click=${() => shut(c2, { _tHp: null })}>
        <div class="sheet card bd-hp" @click=${(ev) => {
    ev.stopPropagation();
    if (ev.target.closest && ev.target.closest(".hp-now.linked")) Object.assign(c2, { _tHp: null });
  }}>
          <div class="card ph-hp hm-hp">${c2._thermostat(hp)}</div></div>
      </div>` : J}
    ${c2._tAgenda ? Z`
      <div class="scrim" @click=${() => shut(c2, { _tAgenda: null })}>
        <div class="sheet card bd-agenda" @click=${(ev) => ev.stopPropagation()}>
          <div class="card-title">What's on<button class="round small" aria-label="Close" @click=${() => shut(c2, { _tAgenda: null })}>
            <ha-icon icon="mdi:close"></ha-icon></button></div>
          <div class="cl-list">${agendaItems(c2)}</div>
        </div>
      </div>` : J}`;
}
var cleanStep = (s2) => {
  const m2 = String(s2).match(/^\*\*(.+?):?\*\*\s*(.*)$/s);
  if (!m2) return s2;
  const head = m2[1].replace(/[:.]+$/, "").trim(), rest = m2[2].trim();
  return rest.toLowerCase().startsWith(head.toLowerCase()) ? rest : `${head}. ${rest}`;
};
function recipeSheet(c2) {
  const d2 = c2._recipe, L2 = c2._lib, id = d2.id, plan = c2._tPlan || {}, r2 = L2.recipes[id] || {};
  const meta = [];
  if (d2.total || d2.prep || d2.cook) meta.push(`${d2.total || (d2.prep || 0) + (d2.cook || 0)} min`);
  if (d2.servings) meta.push(`Serves ${d2.servings}`);
  const today = ymd(/* @__PURE__ */ new Date());
  const planned = Object.keys(plan).filter((k2) => plan[k2] === id && k2 >= today).sort();
  const t0 = /* @__PURE__ */ new Date();
  t0.setHours(12, 0, 0, 0);
  const days = [];
  for (let i2 = 0; i2 < 14; i2++) {
    const x3 = new Date(t0);
    x3.setDate(t0.getDate() + i2);
    days.push(x3);
  }
  const sunday = (7 - t0.getDay()) % 7;
  const row = (x3, i2) => {
    const k2 = ymd(x3), cur = plan[k2] && L2.recipes[plan[k2]], mine = plan[k2] === id;
    return Z`<button class="sheet-row ${mine ? "on" : ""}" @click=${() => {
      setDinner(c2, k2, mine ? null : id);
      shut(c2, { _tAddDay: false });
    }}>
      <ha-icon icon=${mine ? "mdi:check-circle" : cur ? "mdi:swap-horizontal" : "mdi:plus-circle-outline"}></ha-icon>
      <div class="sheet-text"><div class="sheet-name">${i2 === 0 ? "Tonight" : i2 === 1 ? "Tomorrow" : x3.toLocaleDateString("en-AU", { weekday: "long", day: "numeric", month: "short" })}</div>
        <div class="muted">${mine ? "Planned \xB7 tap to remove" : cur ? `Replaces ${cur.n}` : "Nothing planned"}</div></div></button>`;
  };
  return Z`
    <div class="recipe">
      <div class="recipe-side">
        <button class="back" @click=${() => redraw(c2, { _recipe: null, _tAddDay: false })}><ha-icon icon="mdi:close"></ha-icon></button>
        <button class="heart plan-btn ${planned.length ? "on" : ""}" title="Add to a day" @click=${() => redraw(c2, { _tAddDay: true })}>
          <ha-icon icon=${planned.length ? "mdi:calendar-check" : "mdi:plus"}></ha-icon></button>
        <button class="heart ${c2._isFav(id) ? "on" : ""}" title="Favourite" @click=${() => c2._toggleFav(id)}>
          <ha-icon icon=${c2._isFav(id) ? "mdi:heart" : "mdi:heart-outline"}></ha-icon></button>
        <div class="recipe-photo" style=${r2.img ? `background-image:url('${c2._img(id)}')` : ""}></div>
        <h2>${d2.name || r2.n}</h2>
        ${meta.length || planned.length ? Z`<div class="muted">${[...meta, ...planned.map((k2) => `Planned ${(/* @__PURE__ */ new Date(`${k2}T12:00`)).toLocaleDateString("en-AU", { weekday: "short" })}`)].join(" \xB7 ")}</div>` : J}
        ${d2.ingredients ? Z`<div class="card-title">Ingredients</div><ul class="ings">${d2.ingredients.map((i2) => Z`<li>${i2}</li>`)}</ul>` : J}
      </div>
      <div class="recipe-main">
        ${d2.loading ? Z`<div class="muted">Loading…</div>` : d2.error ? Z`<div class="muted">Couldn't load this recipe.</div>` : Z`
          <div class="card-title">Method</div><ol class="steps">${d2.steps.map((s2) => Z`<li><span>${cleanStep(s2)}</span></li>`)}</ol>`}
      </div>
    </div>
    ${c2._tAddDay ? Z`
      <div class="scrim" @click=${() => shut(c2, { _tAddDay: false })}>
        <div class="sheet card addday" @click=${(ev) => ev.stopPropagation()}>
          <div class="card-title">Add to dinner</div>
          <div class="addday-body"><div class="pk-h">This week</div>${days.slice(0, sunday + 1).map((x3, i2) => row(x3, i2))}
            <div class="pk-h">Next week</div>${days.slice(sunday + 1, sunday + 8).map((x3, i2) => row(x3, i2 + sunday + 1))}</div>
        </div>
      </div>` : J}`;
}
function dayPicker(c2, L2) {
  const k2 = c2._tDay, d2 = /* @__PURE__ */ new Date(`${k2}T12:00`), q2 = (c2._tQ || "").toLowerCase(), plan = c2._tPlan || {};
  const close = () => shut(c2, { _tDay: null, _tQ: "" });
  const choose = (id) => {
    setDinner(c2, k2, id);
    close();
  };
  const all = Object.keys(L2.recipes).filter((id) => !L2.favorites.includes(id)).sort((a2, b2) => L2.recipes[a2].n.localeCompare(L2.recipes[b2].n));
  const card = (id) => {
    const r2 = L2.recipes[id];
    return r2 && (!q2 || r2.n.toLowerCase().includes(q2)) ? Z`<button class="pk-card ${plan[k2] === id ? "on" : ""}" @click=${() => choose(id)}>
      <span class="pk-img" style="background-image:url('${c2._img(id)}')"></span><b>${r2.n}</b><small>${r2.t ? `${r2.t} min` : ""}</small></button>` : J;
  };
  return Z`
    <div class="scrim" @click=${close}>
      <div class="sheet card pk" @click=${(ev) => ev.stopPropagation()}>
        <div class="pk-head"><div class="card-title">Dinner · ${d2.toLocaleDateString("en-AU", { weekday: "long", day: "numeric", month: "long" })}</div>
          <input class="pk-q" placeholder="Search recipes" .value=${c2._tQ || ""} @input=${(ev) => redraw(c2, { _tQ: ev.target.value })}>
          ${plan[k2] ? Z`<button class="pk-clear" @click=${() => {
    setDinner(c2, k2, null);
    close();
  }}>Clear</button>` : J}</div>
        <div class="pk-body">${q2 ? J : Z`<div class="pk-h">Favourites</div>`}<div class="pk-grid">${L2.favorites.map(card)}</div>
          ${q2 ? J : Z`<div class="pk-h">All recipes</div>`}<div class="pk-grid">${all.map(card)}</div></div>
      </div>
    </div>`;
}
function recipesPage(c2) {
  c2._loadLib();
  const L2 = c2._lib;
  if (!L2) return Z`<div class="soon card"><div class="muted">Loading recipes…</div></div>`;
  if (L2.error) return Z`<div class="soon card"><ha-icon icon="mdi:cloud-off-outline"></ha-icon><div class="muted">Recipes haven't synced to Home Assistant yet.</div></div>`;
  if (c2._recipe) return recipeSheet(c2);
  const book = c2._book && L2.cookbooks.find((b2) => b2.id === c2._book);
  if (book) {
    return Z`<div class="m-rec"><div class="lib-head">
        <button class="back" @click=${() => {
      c2._book = null;
    }}><ha-icon icon="mdi:chevron-left"></ha-icon></button>
        <h1>${book.title}</h1><span class="muted">${book.members.length} recipes</span></div>
      <div class="book-grid">${book.members.map((id) => c2._recipeCard(id))}</div></div>`;
  }
  const plan = c2._tPlan || {}, t0 = /* @__PURE__ */ new Date(), today = ymd(t0);
  const mon = new Date(t0);
  mon.setDate(t0.getDate() - (t0.getDay() + 6) % 7);
  const days = [];
  for (let i2 = 0; i2 < 7; i2++) {
    const d2 = new Date(mon);
    d2.setDate(mon.getDate() + i2);
    days.push(d2);
  }
  const day = (d2) => {
    const k2 = ymd(d2), id = plan[k2], r2 = id && L2.recipes[id], isT = k2 === today;
    return Z`<button class="mp-day ${isT ? "today" : ""} ${c2._tDay === k2 ? "sel" : ""} ${k2 < today ? "past" : ""}" @click=${() => redraw(c2, { _tDay: k2 })}>
      <span class="mp-d">${isT ? "Tonight" : d2.toLocaleDateString("en-AU", { weekday: "short" })}<small>${d2.getDate()}</small></span>
      ${r2 ? Z`<span class="mp-img" style="background-image:url('${c2._img(id)}')"></span><span class="mp-n">${r2.n}</span><span class="mp-m">Dinner${r2.t ? ` \xB7 ${r2.t} min` : ""}</span>` : Z`<span class="mp-empty"><ha-icon icon="mdi:plus"></ha-icon><span>${isT ? "Pick dinner" : "Nothing planned"}</span></span>`}
    </button>`;
  };
  const tab = c2._tShelf || "fav";
  const tabs = [
    ["fav", "Favourites", "mdi:heart-outline", L2.favorites.length],
    ["new", "Recently added", "mdi:clock-outline", L2.recent.length],
    ["books", "Cookbooks", "mdi:book-open-variant", L2.cookbooks.length]
  ];
  const items = tab === "books" ? L2.cookbooks.map((b2) => c2._bookCard(b2)) : (tab === "new" ? L2.recent : L2.favorites).map((id) => c2._recipeCard(id));
  const setTab = (id) => {
    redraw(c2, { _tShelf: id });
    const row = c2.shadowRoot.querySelector(".rec-tabs .shelf-row");
    if (row) row.scrollLeft = 0;
  };
  return Z`
    <div class="m-rec">
      <div class="lib-head"><h1>Recipes</h1></div>
      <section class="shelf"><div class="card-title">This week's dinners <span class="muted mp-src">synced with Norish</span></div>
        <div class="mp-row">${days.map(day)}</div></section>
      <section class="shelf rec-tabs">
        <div class="rt-chips">${tabs.map(([id, name, icon2, n2]) => Z`
          <button class="tab ${tab === id ? "on" : ""}" @click=${() => setTab(id)}><ha-icon icon=${icon2}></ha-icon><span>${name}</span><small>${n2}</small></button>`)}</div>
        <div class="shelf-row">${items}</div>
      </section>
      ${c2._tDay && !c2._config.swipe ? dayPicker(c2, L2) : J}
    </div>`;
}
function tabletPage(c2, page = c2._page) {
  ensureFeeds(c2);
  if (c2._config.room) return page === "climate" ? bedClimate(c2) : page === "media" ? bedMedia(c2) : bedMain(c2);
  switch (page) {
    case "rooms":
      return roomsPage(c2);
    case "climate":
      return climatePage(c2);
    case "media":
      return mediaPage(c2);
    case "recipes":
      return recipesPage(c2);
    default:
      return homePage(c2);
  }
}
function tabletSheets(c2) {
  return Z`${popPlayer(c2)}${timerPick(c2)}${bedSheets(c2)}${musicSheet(c2)}${deckSheet(c2)}${c2._tDay && c2._lib && !c2._lib.error ? dayPicker(c2, c2._lib) : J}`;
}
var TABLET_CSS = o`
  /* main: built from the rooms pieces below */
  .tablet .m-col { display:flex; flex-direction:column; gap:18px; min-height:0; min-width:0; }
  .tablet .pg-hi { display:flex; align-items:baseline; gap:12px; font-family:var(--display); font-weight:700; font-size:30px; letter-spacing:-0.02em; height:46px; }
  .tablet .pg-hi > span:not(.rm-count) { font-family:inherit; font-size:17px; font-weight:600; color:var(--muted); letter-spacing:0; }
  .tablet .pg-hi .rm-count { font-family:var(--font, inherit); align-self:center; letter-spacing:0; }
  .tablet .rm-grid.row { grid-template-columns:none; grid-auto-flow:column; grid-auto-columns:calc((100% - 48px) / 5); overflow-x:auto; scrollbar-width:none;
    overscroll-behavior-x:contain; scroll-snap-type:x mandatory; scroll-padding:0 8px; padding:12px 8px 36px; margin:-12px -8px -36px; }
  .tablet .rm-grid.row::-webkit-scrollbar { display:none; } .tablet .rm-grid.row > .rt { scroll-snap-align:start; }
  .tablet .rm-card.shop2 { flex:0 1 auto; min-height:150px; max-height:360px; overflow:hidden; gap:6px; }
  .tablet .sh2-list { flex:1; min-height:0; overflow-y:auto; scrollbar-width:none; display:flex; flex-direction:column; }
  /* a soft fade at the bottom while items are hidden below; none when the list fits or is scrolled to the end
     (a scroll timeline is inactive when nothing overflows, so the animation doesn't apply) */
  .tablet .sh2-list { animation:sh2-fade linear both; animation-timeline:scroll(self); }
  @keyframes sh2-fade { 0%, 96% { -webkit-mask-image:linear-gradient(#000 calc(100% - 44px), transparent); mask-image:linear-gradient(#000 calc(100% - 44px), transparent); }
    100% { -webkit-mask-image:none; mask-image:none; } }
  .tablet .sh2-i { display:flex; align-items:center; gap:4px; font-size:17px; }
  .tablet .sh2-i .box { width:22px; height:22px; border-radius:7px; border:2px solid var(--muted); background:none; flex:none; padding:0; margin:3px 8px 3px 0; }
  .tablet .sh2-name { flex:1; min-width:0; border:0; background:none; font:inherit; color:var(--ink); text-align:left; padding:2px 0; line-height:1.25;
    white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .tablet .sh2-edit { display:flex; gap:6px; padding:3px 0; }
  .tablet .sh2-edit input { flex:1; min-width:0; height:40px; border-radius:12px; border:2px solid var(--accent); background:var(--inset); color:var(--ink); font:inherit; padding:0 10px; }
  .tablet .sh2-edit button { border:0; border-radius:12px; width:40px; height:40px; display:grid; place-items:center; flex:none; padding:0; }
  .tablet .sh2-edit .add-go { color:#fff; background:var(--accent); } .tablet .sh2-del { color:#e5484d; background:var(--inset); }
  .tablet .sh2-x { color:var(--muted); background:var(--inset); }
  .tablet .sh2-empty { flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:6px; color:var(--muted); font-weight:700; }
  .tablet .sh2-empty ha-icon { --mdc-icon-size:34px; color:#3f8f63; }
  .tablet .sh2-head { display:flex; align-items:center; gap:8px; }
  .tablet .sh2-plus { margin-left:auto; border:0; padding:0; width:36px; height:36px; border-radius:50%; display:grid; place-items:center; flex:none;
    color:var(--accent); background:var(--inset); --mdc-icon-size:22px; }
  .tablet .sh2-form { display:flex; gap:8px; flex:none; }
  .tablet .sh2-form input { flex:1; min-width:0; height:40px; border-radius:12px; border:0; background:var(--inset); color:var(--ink); font:inherit; padding:0 12px; }
  .tablet .sh2-form .add-go { border:0; border-radius:12px; padding:0 14px; font:inherit; font-weight:700; color:#fff; background:var(--accent); }
  .tablet .hm-top { align-items:center; gap:18px; margin-right:250px; min-width:0; }
  .tablet .hm-top .pg-hi { flex:none; }
  .tablet .hm-bub { flex:1; min-width:0; padding:8px 8px 14px; margin:-8px -8px -14px; }
  .tablet .hm-bub .tab small { font-weight:600; font-size:13px; color:var(--muted); }
  .tablet .hm-bub .wm { margin:0; height:46px; box-sizing:border-box; flex:none; }
  .tablet .rm-card.hm-cal { flex:1 1 0; min-height:150px; overflow:hidden; display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:18px; align-items:stretch; }
  .tablet .td-date { align-self:center; text-align:center; }
  .tablet .td-dm { font-weight:800; font-size:32px; letter-spacing:0.04em; }
  .tablet .td-n { font-family:var(--display); font-weight:800; font-size:150px; line-height:0.95; letter-spacing:-0.04em; color:var(--accent); }
  .tablet .hm-cal .cl-list { padding:4px 0 24px; -webkit-mask-image:linear-gradient(to bottom, #000 calc(100% - 40px), transparent); mask-image:linear-gradient(to bottom, #000 calc(100% - 40px), transparent); }
  .tablet .m-home .rm-body { grid-template-columns:minmax(0,1fr) minmax(0,1fr); }
  .tablet .m-home .rm-grid { grid-template-columns:repeat(4, minmax(0,1fr)); }
  /* scene tiles, a size down from the lights: the same ~113px squares on Main and Rooms */
  .tablet .rm-grid.sm { grid-template-columns:repeat(7, minmax(0,1fr)); gap:10px; }
  .tablet .rm-body.sec-room { grid-template-columns:minmax(0,1fr); }
  .tablet .sec-dw.open { background:color-mix(in srgb, var(--warm) 18%, var(--card)); }
  .tablet .sec-dw.open .tile-ico { color:color-mix(in srgb, var(--warm) 80%, var(--ink)); }
  .tablet .rm-count.warn { background:color-mix(in srgb, var(--warm) 18%, var(--card)); color:color-mix(in srgb, var(--warm) 75%, var(--ink)); }
  .tablet .sec-camtile { padding:0; overflow:hidden; position:relative; }
  .tablet .sec-camtile .sec-cam { position:absolute; inset:0; aspect-ratio:auto; border-radius:0; }
  .tablet .sec-camtile .sec-cam img { object-fit:cover; }
  .tablet .m-home .rm-grid.sm { grid-template-columns:repeat(5, minmax(0,1fr)); }
  .tablet .rm-grid.sm .tile .tile-name { font-size:14px; line-height:1.2; white-space:normal; overflow:hidden; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; }
  .tablet .rm-grid.sm .tile .muted { display:none; }
  .tablet .hm-hp { flex:none; padding:18px 20px; }
  .tablet .hm-hp .thermo { gap:14px 12px; }
  .tablet .hm-hp .pill-head { display:block; grid-area:head; } .tablet .hm-hp .thermo { grid-template-areas:"head head" "now target" "modes modes"; }
  .tablet .hm-hp .pill-name { font-weight:700; font-size:17px; }
  .tablet .hm-hp .hp-temp { font-size:52px; } .tablet .hm-hp .hp-mode { font-size:17px; }
  .tablet .hm-hp .hp-step { width:56px; height:56px; border-radius:18px; } .tablet .hm-hp .hp-set { font-size:28px; min-width:72px; }
  .tablet .hm-hp .modes { height:56px; } .tablet .hm-hp .mode { font-size:15px; border-radius:16px; }
  .tablet .cl-list { display:flex; flex-direction:column; gap:8px; min-height:0; min-width:0; overflow-y:auto; scrollbar-width:none; }
  .tablet .cl-day { font-size:13px; font-weight:800; color:var(--muted); text-transform:uppercase; letter-spacing:0.06em; margin-top:4px; }
  .tablet .td-ev { border-left:4px solid var(--c); padding-left:12px; min-width:0; }
  .tablet .td-ev small { display:block; font-size:12px; color:var(--c); font-weight:700; }
  .tablet .td-ev b { display:block; font-size:16px; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .tablet .sheet.t-pop { width:min(560px, 90vw); }
  .tablet .hm-pair { flex:none; height:350px; display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:14px; }
  .tablet .hm-pair > .rm-card { min-height:0; max-height:none; }
  .tablet .m-home .rm-main > .hm-hp { flex:1 1 0; min-height:0; display:flex; flex-direction:column; }
  /* head, then the reading and setpoint centred in what's left, then the day's line over the modes */
  .tablet .m-home .rm-main > .hm-hp .thermo { flex:1; grid-template-rows:auto 1fr auto auto; gap:12px;
    grid-template-areas:"head head" "now target" "trend trend" "modes modes"; }
  .tablet .m-home .hm-hp .hp-now, .tablet .m-home .hm-hp .hp-target { align-self:center; margin-top:0; }
  .tablet .hm-hp .pill-head { display:flex; align-items:center; gap:8px; }
  .tablet .hm-hp .pill-head .pill-name { flex:1; }
  .tablet .hp-pills { display:flex; gap:6px; }
  .tablet .hp-pill { display:flex; align-items:center; gap:6px; height:32px; padding:0 12px; border-radius:999px; background:var(--inset);
    font-size:14px; font-weight:600; white-space:nowrap; --mdc-icon-size:17px; }
  .tablet .hp-pill em { font-style:normal; font-weight:500; color:var(--muted); }
  .tablet .hp-pill:nth-child(1) ha-icon { color:#e0862f; } .tablet .hp-pill:nth-child(2) ha-icon { color:#3f86f2; }
  .tablet .hp-pill:nth-child(3) ha-icon { color:#3f8f63; }
  .tablet .hp-trend { grid-area:trend; position:relative; height:38px; }
  .tablet .hp-trend svg { display:block; width:100%; height:100%; overflow:visible; }
  .tablet .hp-trend .ar { fill:var(--accent); opacity:0.09; }
  .tablet .hp-trend .ln { fill:none; stroke:var(--accent); stroke-width:2.5; stroke-linejoin:round; stroke-linecap:round; vector-effect:non-scaling-stroke; }
  .tablet .hp-trend line { stroke:var(--muted); stroke-width:1.5; stroke-dasharray:4 5; opacity:0.7; vector-effect:non-scaling-stroke; }
  .tablet .hp-trend .dot { position:absolute; right:-6px; width:9px; height:9px; border-radius:50%; background:var(--accent);
    border:2px solid #fff; transform:translateY(-50%); }
  .tablet .hm-tiles { flex:none; height:350px; display:flex; flex-direction:column; justify-content:space-between; }
  .tablet .hm-timer { overflow:hidden; }
  .tablet .tm-grid { flex:1; display:grid; grid-template-columns:repeat(3, 1fr); grid-auto-rows:1fr; gap:8px; min-height:0; }
  .tablet .tm-grid > .tm-own { grid-column:1 / -1; flex-direction:row; gap:10px; }
  .tablet .hm-timer .tm-own b { font-size:18px; } .tablet .tm-own ha-icon { --mdc-icon-size:24px; color:var(--accent); }
  .tablet .sheet.tm-pick { width:min(560px, 90vw); gap:14px; padding:24px 26px; }
  .tablet .tm-read { display:flex; align-items:baseline; justify-content:center; gap:12px; }
  .tablet .tm-read b { font-family:var(--display); font-size:84px; font-weight:800; line-height:1; letter-spacing:-0.03em; font-variant-numeric:tabular-nums; }
  .tablet .tm-read span { font-size:22px; font-weight:700; color:var(--muted); }
  .tablet .tm-slide { display:flex; align-items:center; gap:14px; }
  .tablet .tm-step { flex:none; width:56px; height:56px; border-radius:50%; border:0; background:var(--inset); color:var(--ink); display:grid; place-items:center; }
  .tablet .tm-step ha-icon { --mdc-icon-size:28px; }
  .tablet .tm-slide input { flex:1; min-width:0; height:56px; margin:0; background:none; -webkit-appearance:none; appearance:none; touch-action:none; }
  .tablet .tm-slide input::-webkit-slider-runnable-track { height:14px; border-radius:7px;
    background:linear-gradient(90deg, var(--accent) var(--p), var(--inset) var(--p)); }
  .tablet .tm-slide input::-webkit-slider-thumb { -webkit-appearance:none; width:40px; height:40px; margin-top:-13px; border-radius:50%;
    background:#fff; box-shadow:0 2px 8px rgba(8, 14, 28, 0.3); border:3px solid var(--accent); }
  .tablet .tm-ticks { display:flex; justify-content:space-between; padding:0 70px; margin-top:-8px; font-size:13px; font-weight:700; color:var(--muted); }
  .tablet .tm-acts { display:grid; grid-template-columns:1fr 2fr; gap:12px; margin-top:4px; }
  .tablet .tm-acts button { height:64px; border:0; border-radius:20px; font:inherit; font-size:20px; font-weight:700; display:flex; align-items:center; justify-content:center; gap:8px; }
  .tablet .tm-cancel { background:var(--inset); color:var(--ink); }
  .tablet .tm-go { background:var(--accent); color:#fff; } .tablet .tm-go ha-icon { --mdc-icon-size:26px; }
  .tablet .hm-timer .tm-btn { height:auto; border-radius:14px; }
  .tablet .hm-timer .tm-btn b { font-size:22px; } .tablet .hm-timer .tm-btn span { font-size:11px; }
  .tablet .tm-btn { border:0; font:inherit; color:var(--ink); background:var(--inset); border-radius:20px; height:84px; display:flex; flex-direction:column; align-items:center; justify-content:center; }
  .tablet .tm-btn b { font-family:var(--display); font-size:30px; line-height:1; } .tablet .tm-btn span { color:var(--muted); font-size:13px; font-weight:700; }

  /* rooms: the chips sit up beside the clock */
  .tablet .m-rooms { height:100%; display:flex; flex-direction:column; gap:16px; min-height:0; margin-top:-58px; }
  .tablet .rm-chips { display:flex; gap:10px; }
  .tablet .rm-body { flex:1; min-height:0; display:grid; grid-template-columns:minmax(0,1fr) 350px; gap:18px; }
  /* the columns scroll, and a scroller clips its children's shadows at its edge: pad each column out
     into the gap (half each), the page margin and the space below, and pull the box back by the same */
  .tablet .rm-body > .rm-main, .tablet .rm-body > .rm-side { padding:9px 9px 36px; margin:-9px -9px -36px; }
  .tablet .rm-body > :first-child { padding-left:24px; margin-left:-24px; }
  .tablet .rm-body > :last-child { padding-right:24px; margin-right:-24px; }
  .tablet .rm-main { min-height:0; overflow-y:auto; scrollbar-width:none; display:flex; flex-direction:column; gap:14px; }
  .tablet .rm-h { display:flex; align-items:center; gap:10px; font-weight:700; font-size:17px; margin:0 2px 8px; }
  .tablet .rm-count { background:color-mix(in srgb, var(--accent) 14%, transparent); color:var(--accent); font-size:13px; padding:3px 9px; border-radius:999px; }
  .tablet .rm-off { margin-left:auto; border:0; font:inherit; font-weight:700; font-size:14px; color:var(--ink); background:var(--card); box-shadow:var(--shadow); padding:8px 16px; border-radius:999px; }
  .tablet .rm-grid { display:grid; grid-template-columns:repeat(5, minmax(0,1fr)); gap:12px; }
  .tablet .rt { aspect-ratio:1; min-width:0; } .tablet .rt .ph-grid { height:100%; } .tablet .rt .ph-grid > .tile { height:100%; box-sizing:border-box; }
  .tablet .rm-side { display:flex; flex-direction:column; gap:14px; min-height:0; overflow-y:auto; scrollbar-width:none; }
  .tablet .rm-card { padding:16px 18px; display:flex; flex-direction:column; gap:10px; flex:none; }
  .tablet .rm-clim { flex:1 0 auto; }
  .tablet .rm-plugs { display:flex; flex-direction:column; gap:8px; } .tablet .rm-plugs .rw { height:58px; }
  .tablet .rm-plugs .tile { box-shadow:none; background:var(--inset); border-radius:16px; }
  /* the room chips' look (card, shadow, accent when playing), with squircle corners */
  .tablet .rm-np { flex:none; display:flex; align-items:center; gap:12px; padding:10px 12px 10px 10px; border-radius:22px;
    background:var(--card); box-shadow:var(--shadow); color:var(--ink); }
  .tablet .rm-np.on { background:color-mix(in srgb, var(--accent) 14%, var(--card)); }
  .tablet .rm-np.sel { outline:3px solid var(--accent); outline-offset:-3px; }
  .tablet .rm-np .eqb { flex:none; }
  .tablet .rm-np-art { width:52px; height:52px; flex:none; border-radius:14px; background:var(--inset) center/cover; display:grid; place-items:center; color:var(--muted); }
  .tablet .rm-np-art.ico ha-icon { --mdc-icon-size:24px; }
  .tablet .rm-np.on .rm-np-art.ico { color:var(--accent); }
  .tablet .rm-np-t { flex:1; min-width:0; display:flex; flex-direction:column; gap:2px; }
  .tablet .rm-np-t b, .tablet .rm-np-t span { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .tablet .rm-np-t b { font-size:16px; } .tablet .rm-np-t span { font-size:13px; color:var(--muted); font-weight:600; }
  .tablet .rm-np .round.small { width:44px; height:44px; flex:none; }
  .tablet .rm-air { flex:1; display:grid; grid-template-columns:1fr 1fr; gap:10px; min-height:0; }
  .tablet .rm-air.n4 { grid-template-rows:1fr 1fr; }
  .tablet .rm-air .air-tile { padding:12px 14px; border-radius:18px; box-shadow:none; }
  .tablet .rm-air .air-ico { width:34px; height:34px; } .tablet .rm-air .air-ico ha-icon { --mdc-icon-size:18px; }
  .tablet .rm-air .air-val { font-size:32px; } .tablet .rm-air .air-name { font-size:14px; } .tablet .rm-air .air-q { font-size:13px; }
  .tablet .rm-hp { display:grid; grid-template-columns:1fr auto auto auto; align-items:center; gap:10px; background:var(--inset); border-radius:18px; padding:10px 12px; }
  .tablet .rm-hp div b { display:block; } .tablet .rm-hp div span { font-size:13px; color:var(--muted); }
  .tablet .rm-hp-t { font-size:22px; min-width:40px; text-align:center; }

  /* climate */
  .tablet .m-cl2 { display:grid; grid-template-columns:340px minmax(0,1fr); gap:18px; height:100%; min-height:0; }
  .tablet .rooms2 { display:grid; grid-template-columns:1fr 1fr; grid-template-rows:1fr 1fr; gap:18px; min-height:0; }
  .tablet .rc2 { padding:16px; display:flex; flex-direction:column; gap:12px; min-height:0; }
  .tablet .rc2-head { display:flex; align-items:center; gap:10px; font-weight:700; font-size:18px; } .tablet .rc2-head ha-icon { color:var(--muted); --mdc-icon-size:22px; }
  .tablet .rc2-grid { flex:1; display:grid; grid-template-columns:1fr 1fr; gap:10px; min-height:0; }
  .tablet .rc2-grid.n4 { grid-template-rows:1fr 1fr; } .tablet .rc2-grid.n2 { grid-template-rows:1fr; }
  .tablet .rc2 .air-tile { padding:12px 14px; border-radius:18px; box-shadow:none; }
  .tablet .rc2 .air-ico { width:34px; height:34px; } .tablet .rc2 .air-ico ha-icon { --mdc-icon-size:18px; }
  .tablet .rc2 .air-val { font-size:34px; } .tablet .rc2 .air-val small { font-size:13px; }
  .tablet .rc2 .air-name { font-size:14px; } .tablet .rc2 .air-q { font-size:13px; }
  .tablet .rc2-grid.n2 .air-val { font-size:40px; align-self:start; } .tablet .rc2-grid.n2 .air-ico { width:44px; height:44px; }
  .tablet .rc2-grid.n2 .air-name { font-size:17px; } .tablet .rc2-grid.n2 .air-q { font-size:15px; }
  .tablet .out2 { padding:20px 22px; display:flex; flex-direction:column; gap:14px; flex:1; min-height:0; }
  .tablet .out2-top { display:flex; align-items:center; gap:16px; } .tablet .out2-ico { width:72px; height:72px; }
  .tablet .out2-ico *, .tablet .fc-ico * { width:100% !important; height:100% !important; }
  .tablet .out2-t { font-family:var(--display); font-weight:700; font-size:56px; line-height:1; letter-spacing:-0.03em; }
  .tablet .out2-c { font-weight:700; color:var(--muted); margin-top:4px; }
  .tablet .out2-chips { display:flex; flex-wrap:wrap; gap:8px; }
  .tablet .out2-chips span { display:flex; align-items:center; gap:4px; background:var(--inset); border-radius:12px; padding:6px 10px; font-weight:700; font-size:14px; }
  .tablet .out2-chips ha-icon { --mdc-icon-size:16px; color:var(--muted); }
  .tablet .out2-fc { display:grid; grid-template-columns:repeat(5,1fr); gap:6px; text-align:center; font-size:13px; }
  .tablet .out2-fc span { color:var(--muted); font-weight:700; } .tablet .fc-ico { width:36px; height:36px; margin:6px auto; }
  .tablet .out2-fc b { display:block; font-size:16px; } .tablet .out2-fc small { color:var(--muted); }
  .tablet .out2-in { margin-top:auto; display:grid; grid-template-columns:auto 1fr; gap:4px 12px; padding-top:12px; border-top:1px solid var(--track); font-size:15px; }
  .tablet .out2-in span { color:var(--muted); } .tablet .out2-in b { text-align:right; }
  .tablet .hp2 { padding:18px 20px; display:flex; flex-direction:column; gap:14px; }
  .tablet .hp2-top { display:flex; align-items:flex-start; justify-content:space-between; } .tablet .hp2-lbl { font-weight:700; font-size:17px; }
  .tablet .hp2-sub { color:var(--muted); font-size:17px; margin-top:4px; } .tablet .hp2-tgt { color:var(--ink); }
  .tablet .hp2-now { font-family:var(--display); font-weight:700; font-size:40px; line-height:1; letter-spacing:-0.02em; }
  .tablet .hp2-set { display:flex; gap:12px; }
  .tablet .hp2-set .sq { flex:1; height:60px; border:0; border-radius:20px; background:var(--inset); color:var(--ink); display:grid; place-items:center; font:inherit; }
  .tablet .hp2-set .sq ha-icon { --mdc-icon-size:28px; } .tablet .hp2-set .sq:active { background:var(--track); }
  .tablet .hp2-modes { display:grid; grid-template-columns:repeat(3, 1fr); gap:8px; }
  .tablet .chip { border:0; font:inherit; font-weight:700; font-size:13px; display:flex; align-items:center; justify-content:center; gap:6px; padding:0 6px; height:48px;
    border-radius:14px; background:var(--inset); color:var(--ink); } .tablet .chip ha-icon { --mdc-icon-size:18px; }
  .tablet .chip.on { background:var(--accent); color:#fff; }
  /* pop-ups open in the middle of the screen, not as a bottom sheet */
  .tablet .pop-scrim { display:grid !important; place-items:center !important; }
  .tablet .pop-scrim .sheet.pop { position:relative !important; inset:auto !important; width:760px !important; max-width:none !important;
    max-height:620px; border-radius:30px !important; margin:0 !important; }
  .tablet .pop-scrim .grabber { display:none; }

  /* media: one now-playing card, then the playlists; the speakers are rooms-style rows */
  .tablet .m-media .rm-side > .rm-h { margin:4px 2px 0; }
  /* Media: every speaker is a card (mediaPage) */
  .tablet .mb .rm-chips { margin-right:250px; display:flex; align-items:center; gap:12px; min-width:0; }
  .tablet .mb-all { margin-left:auto; }
  .tablet .mb-grid { flex:1; min-height:0; display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); grid-auto-rows:calc((100% - 16px) / 2);
    gap:16px; overflow-y:auto; scrollbar-width:none; padding:9px 24px 36px; margin:-9px -24px -36px; }
  .tablet .mb-hit { position:absolute; inset:0; border:0; padding:0; margin:0; background:none; border-radius:inherit; z-index:0; }
  .tablet .mb-tv-in, .tablet .mb-spk-in { position:absolute; inset:0; z-index:1; pointer-events:none; display:flex; flex-direction:column; }
  .tablet .mb-tv-in button, .tablet .mb-spk-in button { pointer-events:auto; }
  .tablet .mb-gap { flex:1; }
  .tablet .mb-row { display:flex; align-items:center; gap:12px; }
  .tablet .mb-vol { display:flex; align-items:center; gap:8px; }
  .tablet .mb-vol b { min-width:44px; text-align:center; font-size:16px; font-variant-numeric:tabular-nums; }
  .tablet .mb-vol.sm b { min-width:38px; font-size:14px; color:var(--accent); }
  .tablet .mb-vol .round.small { width:48px; height:48px; } .tablet .mb-vol.sm .round.small { width:44px; height:44px; }
  .tablet .mb-tv { grid-column:span 2; grid-row:span 2; position:relative; border-radius:28px; overflow:hidden; color:#fff;
    background:var(--art) center/cover no-repeat, linear-gradient(160deg, #2a3a5c, #111827); border:2px solid var(--accent); box-shadow:var(--shadow); }
  .tablet .mb-tv.idle { border-color:transparent; }
  .tablet .mb-tv-in { padding:22px 26px 24px; background:linear-gradient(180deg, rgba(8,12,20,0.4) 0%, rgba(8,12,20,0) 22%, rgba(8,12,20,0) 36%, rgba(8,12,20,0.92) 80%); }
  .tablet .mb-tv-top { display:flex; justify-content:space-between; gap:10px; }
  .tablet .mb-chip { display:flex; align-items:center; gap:8px; height:34px; padding:0 12px; border-radius:999px; background:rgba(8,12,20,0.55);
    font-size:14px; font-weight:700; --mdc-icon-size:17px; white-space:nowrap; }
  .tablet .mb-chip.soft { font-weight:600; color:#d2dae9; }
  .tablet .mb-tv-foot { margin-top:auto; display:flex; flex-direction:column; gap:8px; min-width:0; }
  .tablet .mb-kick { font-size:13px; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; color:#b9cdfa; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .tablet .mb-tv-title { font-family:var(--display); font-size:42px; font-weight:800; line-height:1.05; letter-spacing:-0.02em;
    display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
  .tablet .mb-tv .ctl2-prog { color:#c9d3e6; margin-top:4px; }
  .tablet .mb-tv .round { background:rgba(255,255,255,0.14); color:#fff; } .tablet .mb-tv .mb-row > .round:not(.play) { width:56px; height:56px; }
  .tablet .mb-tv .round.play, .tablet .mb-sheet .round.play { background:var(--accent); color:#fff; width:72px; height:72px; }
  .tablet .mb-tv .round.play ha-icon, .tablet .mb-sheet .round.play ha-icon { --mdc-icon-size:32px; }
  .tablet .mb-spk { position:relative; border-radius:26px; padding:0; min-width:0; }
  .tablet .mb-spk.paused .mb-spk-top { opacity:0.6; }
  .tablet .mb-spk-in { padding:14px; gap:10px; }
  .tablet .mb-spk-in .mb-row { margin-top:auto; }
  .tablet .mb-spk-top { display:flex; gap:12px; align-items:center; min-width:0; }
  .tablet .mb-art { width:64px; height:64px; flex:none; border-radius:16px; background:var(--inset) center/cover no-repeat; display:grid; place-items:center;
    color:var(--muted); --mdc-icon-size:28px; }
  .tablet .mb-art.big { width:132px; height:132px; border-radius:20px; --mdc-icon-size:44px; } .tablet .mb-art.sm { width:44px; height:44px; border-radius:12px; }
  .tablet .mb-spk-t, .tablet .mb-rec-t, .tablet .mb-next { display:flex; flex-direction:column; min-width:0; }
  .tablet .mb small { font-size:12px; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; color:var(--muted); }
  .tablet .mb-sheet small, .tablet .mb-deck small { font-size:12px; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; color:var(--muted); }
  .tablet .mb-spk-t b, .tablet .mb-spk-t span, .tablet .mb-rec-t b, .tablet .mb-rec-t span, .tablet .mb-poster b, .tablet .mb-poster span,
  .tablet .mb-next b, .tablet .mb-next span { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .tablet .mb-spk-t b { font-size:16px; } .tablet .mb-spk-t span, .tablet .mb-next span { font-size:13px; color:var(--muted); }
  .tablet .mb-spk .round { background:var(--inset); color:var(--ink); }
  .tablet .mb-spk-in > .mb-row > .round { width:52px; height:52px; }
  .tablet .mb-spk.game { pointer-events:none; }
  .tablet .mb-idle { border-radius:26px; border:1px dashed color-mix(in srgb, var(--muted) 40%, transparent); padding:14px; display:flex; flex-direction:column; gap:10px; min-width:0; }
  .tablet .mb-idle-l { display:flex; flex-wrap:wrap; gap:8px; } .tablet .mb-idle-l .chip { height:44px; padding:0 12px; border-radius:999px; }
  .tablet .mb-hint { font-size:13px; color:var(--muted); }
  .tablet .sheet.mb-sheet { width:min(1000px, 92vw); height:min(640px, 86vh); padding:0; display:grid; grid-template-columns:minmax(0,1fr) 340px; overflow:hidden; gap:0; }
  .tablet .mb-sh-main { padding:24px 26px; display:flex; flex-direction:column; gap:18px; min-width:0; }
  .tablet .mb-sh-head { display:flex; align-items:center; gap:10px; } .tablet .mb-sheet .mb-sh-head small { flex:1; }
  .tablet .mb-sh-head .round.small { width:44px; height:44px; background:var(--inset); }
  .tablet .mb-sh-now { display:flex; gap:20px; align-items:center; min-width:0; }
  .tablet .mb-sh-t { display:flex; flex-direction:column; gap:4px; min-width:0; flex:1; }
  .tablet .mb-sh-t b { font-family:var(--display); font-size:28px; font-weight:800; letter-spacing:-0.02em; }
  .tablet .mb-sh-t > span { color:var(--muted); font-size:15px; } .tablet .mb-sh-t .ctl2-prog { margin-top:10px; }
  .tablet .mb-sheet .mb-row .round:not(.play) { background:var(--inset); }
  .tablet .mb-next { border-top:1px solid color-mix(in srgb, var(--muted) 22%, transparent); padding-top:16px; gap:2px; } .tablet .mb-next b { font-size:17px; }
  .tablet .mb-sh-empty { flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; gap:6px; color:var(--muted); }
  .tablet .mb-sh-empty b { font-size:22px; color:var(--ink); }
  .tablet .mb-sh-side { background:var(--inset); padding:24px 18px; display:flex; flex-direction:column; gap:10px; min-height:0; }
  .tablet .mb-pl { display:flex; flex-direction:column; gap:8px; overflow-y:auto; min-height:0; flex:1; scrollbar-width:none; }
  .tablet .mb-pl-i { display:flex; align-items:center; gap:12px; height:58px; flex:none; border:0; border-radius:16px; background:var(--card); color:var(--ink);
    font:inherit; font-weight:600; font-size:15px; padding:0 12px 0 8px; text-align:left; }
  .tablet .mb-pl-i > span:not(.mb-art) { flex:1; min-width:0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; } .tablet .mb-pl-i ha-icon { color:var(--muted); --mdc-icon-size:20px; }
  .tablet .mb-grp { display:flex; flex-wrap:wrap; gap:6px; } .tablet .mb-grp .chip { height:40px; padding:0 12px; border-radius:999px; background:var(--card); }
  .tablet .mb-grp .chip.on { background:var(--accent); color:#fff; }
  .tablet .sheet.mb-deck { width:min(1100px, 94vw); max-height:88vh; padding:24px 28px; gap:14px; }
  .tablet .mb-deck .mb-sh-head b { font-size:24px; font-weight:800; }
  .tablet .mb-plex { font-size:13px; font-weight:700; color:#c98a00; background:rgba(229,160,13,0.16); padding:4px 10px; border-radius:999px; }
  .tablet .mb-posters { display:grid; grid-auto-flow:column; grid-auto-columns:calc((100% - 64px) / 5); gap:16px; overflow-x:auto; scrollbar-width:none;
    scroll-snap-type:x mandatory; overscroll-behavior-x:contain; }
  .tablet .mb-poster { border:0; padding:0; background:none; color:var(--ink); font:inherit; text-align:left; display:flex; flex-direction:column; gap:4px; scroll-snap-align:start; min-width:0; }
  .tablet .mb-poster b { font-size:15px; margin-top:4px; } .tablet .mb-poster span { font-size:13px; color:var(--muted); }
  .tablet .mb-pimg { display:block; aspect-ratio:2 / 3; border-radius:16px; background:var(--inset) center/cover no-repeat; position:relative; overflow:hidden; }
  .tablet .mb-pimg i { position:absolute; left:10px; right:10px; bottom:10px; height:5px; border-radius:3px; background:rgba(255,255,255,0.35); }
  .tablet .mb-pimg i::after { content:""; display:block; height:100%; width:var(--p); border-radius:3px; background:#e5a00d; }
  .tablet .mb-pimg.sm { width:36px; flex:none; border-radius:8px; }
  .tablet .mb-recent { display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:10px; }
  .tablet .mb-rec { display:flex; align-items:center; gap:10px; height:66px; border:0; border-radius:16px; background:var(--inset); color:var(--ink); font:inherit;
    padding:0 10px; text-align:left; min-width:0; }
  .tablet .mb-rec-t b { font-size:14px; } .tablet .mb-rec-t span { font-size:12px; color:var(--muted); }
  .tablet .m-media .rm-np { cursor:pointer; }
  .tablet .md-now { flex:none; display:grid; grid-template-columns:260px minmax(0,1fr); gap:24px; padding:18px; align-items:stretch; }
  .tablet .md-now.vid { grid-template-columns:400px minmax(0,1fr); }
  .tablet .md-art { position:relative; aspect-ratio:1; border-radius:22px; background:var(--inset) center/cover; display:flex; align-items:flex-end; overflow:hidden; color:var(--muted); }
  .tablet .md-now.vid .md-art { aspect-ratio:16 / 10; align-self:center; background-position:center top; }
  .tablet .md-art.none { justify-content:center; align-items:center; } .tablet .md-art.none ha-icon { --mdc-icon-size:72px; }
  .tablet .md-logo { max-width:60%; max-height:40%; object-fit:contain; object-position:left bottom; margin:0 0 14px 16px; filter:drop-shadow(0 2px 10px rgba(0,0,0,0.55)); }
  .tablet .md-info { min-width:0; display:flex; flex-direction:column; justify-content:center; gap:10px; }
  .tablet .md-tag { display:flex; align-items:center; gap:6px; font-weight:700; font-size:14px; color:var(--muted); } .tablet .md-tag ha-icon { --mdc-icon-size:18px; }
  .tablet .md-on { margin-left:auto; display:flex; align-items:center; gap:8px; color:var(--accent); }
  .tablet .md-title { font-family:var(--display); font-weight:700; font-size:34px; line-height:1.1; letter-spacing:-0.02em;
    display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
  .tablet .md-sub { font-size:17px; color:var(--muted); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; margin-top:-4px; }
  .tablet .ctl2-prog { display:flex; align-items:center; gap:12px; font-size:13px; color:var(--muted); font-variant-numeric:tabular-nums; }
  .tablet .ctl2-track { flex:1; }
  .tablet .md-row { display:flex; align-items:center; justify-content:space-between; gap:14px; }
  .tablet .ctl2-mid { gap:16px !important; } .tablet .ctl2-mid .round.play { width:68px; height:68px; }
  .tablet .ctl2-mid .round.play ha-icon { --mdc-icon-size:32px; } .tablet .ctl2-mid .round.small { width:52px; height:52px; }
  .tablet .ctl2-vol { display:flex; align-items:center; gap:10px; }
  .tablet .ctl2-vol b { min-width:44px; text-align:center; color:var(--accent); } .tablet .ctl2-vol .round.small { width:52px; height:52px; }
  .tablet .md-pl { flex:1; min-height:0; display:flex; flex-direction:column; }
  .tablet .md-pl .pl-title { font-weight:700; font-size:17px; margin:0 2px 8px; }
  .tablet .md-pl .pl-row { height:auto; display:grid; grid-auto-flow:column; grid-auto-columns:calc((100% - 48px) / 5); gap:12px;
    margin:-12px -8px; padding:12px 8px; scroll-padding:0 8px; scroll-snap-type:x mandatory; }
  .tablet .md-pl .pl { height:auto; aspect-ratio:1; scroll-snap-align:start; border-radius:22px; }
  .tablet .md-pl .pl-name { font-size:17px; left:14px; top:12px; }
  .tablet .eqb { display:flex; align-items:flex-end; gap:3px; height:18px; }
  .tablet .eqb i { width:4px; border-radius:2px; background:var(--accent); height:100%; transform-origin:50% 100%; transform:scaleY(0.4); animation:eqb 1.6s ease-in-out infinite alternate; }
  .tablet .eqb i:nth-child(1) { animation-duration:1.5s; } .tablet .eqb i:nth-child(2) { animation-duration:1.15s; animation-delay:-0.6s; }
  .tablet .eqb i:nth-child(3) { animation-duration:1.8s; animation-delay:-1.1s; }
  @keyframes eqb { 0% { transform:scaleY(0.2); } 35% { transform:scaleY(0.9); } 60% { transform:scaleY(0.45); } 100% { transform:scaleY(0.75); } }   /* transform, not height: no layout per frame */

  /* recipes: one screen, no page scroll; the shelf below the planner swipes sideways */
  .tablet .m-rec { width:calc(100vw - 134px); min-width:0; height:100%; overflow:hidden; display:flex; flex-direction:column; gap:6px; padding-right:4px; }
  .tablet .m-rec > .shelf, .tablet .m-rec > .lib-head { flex:none; min-width:0; }
  .tablet .m-rec .lib-head h1 { margin:0 0 6px; }
  .tablet .mp-src { font-weight:400; font-size:13px; margin-left:8px; }
  .tablet .mp-row { width:100%; display:grid; grid-template-columns:repeat(7, minmax(0,1fr)); gap:12px; margin-top:10px; }
  .tablet .mp-day { border:0; font:inherit; color:var(--ink); background:var(--card); box-shadow:var(--shadow); border-radius:20px; padding:10px; text-align:left;
    display:flex; flex-direction:column; gap:6px; height:200px; min-width:0; cursor:pointer; }
  .tablet .mp-day.past { opacity:0.55; } .tablet .mp-day:focus { outline:none; } .tablet .mp-day.sel, .tablet .mp-day.sel:focus { outline:3px solid var(--accent); }
  .tablet .mp-d { font-weight:700; font-size:14px; display:flex; justify-content:space-between; padding:2px 4px 0; } .tablet .mp-d small { color:var(--muted); font-size:13px; }
  .tablet .mp-day.today .mp-d { color:var(--accent); }
  .tablet .mp-img { height:80px; border-radius:14px; background-size:cover; background-position:center; flex:none; }
  .tablet .mp-n { font-weight:700; font-size:13px; line-height:1.25; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; padding:0 4px; }
  .tablet .mp-m { color:var(--muted); font-size:12px; padding:0 4px; }
  .tablet .mp-empty { flex:1; border:2px dashed var(--track); border-radius:14px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:6px;
    color:var(--muted); font-size:13px; text-align:center; }
  .tablet .mp-day.today .mp-empty { border-color:var(--accent); color:var(--accent); font-weight:700; }
  .tablet .m-rec > .shelf.rec-tabs { flex:1; min-height:0; display:flex; flex-direction:column; gap:12px; margin-top:8px; }
  .tablet .rec-tabs .shelf-row { flex:1; height:auto; min-height:0; padding-bottom:4px; }
  .tablet .rt-chips { display:flex; gap:10px; } .tablet .rt-chips .tab small { color:var(--muted); font-weight:700; margin-left:2px; }
  .tablet .rt-chips .tab.on small { color:inherit; opacity:0.7; }
  .tablet .heart.plan-btn { right:84px; } .tablet .heart.plan-btn.on { color:var(--accent); }
  .tablet .sheet.addday { width:min(560px, 90vw); max-height:86vh; display:flex; flex-direction:column; }
  .tablet .addday-body { min-height:0; overflow-y:auto; scrollbar-width:none; overscroll-behavior:contain; }
  .tablet .addday .sheet-row.on ha-icon { color:var(--accent); }
  .tablet .sheet.pk { width:min(1000px, 92vw); height:min(680px, 86vh); display:flex; flex-direction:column; gap:12px; }
  .tablet .pk-head { display:flex; align-items:center; gap:12px; } .tablet .pk-head .card-title { margin:0; flex:1; }
  .tablet .pk-q { width:280px; height:44px; border:0; border-radius:14px; background:var(--inset); color:var(--ink); font:inherit; padding:0 14px; }
  .tablet .pk-clear { border:0; height:44px; border-radius:14px; padding:0 16px; font:inherit; font-weight:700; color:var(--accent); background:var(--inset); }
  .tablet .pk-body { flex:1; min-height:0; overflow-y:auto; scrollbar-width:none; overscroll-behavior:contain; }
  .tablet .pk-h { font-size:13px; font-weight:800; color:var(--muted); text-transform:uppercase; letter-spacing:0.06em; margin:8px 0; }
  .tablet .pk-grid { display:grid; grid-template-columns:repeat(5, minmax(0,1fr)); gap:12px; }
  .tablet .pk-card { border:0; font:inherit; color:var(--ink); background:var(--inset); border-radius:18px; padding:8px; text-align:left; display:flex; flex-direction:column; gap:6px; min-width:0; }
  .tablet .pk-card.on { outline:3px solid var(--accent); }
  .tablet .pk-img { height:100px; border-radius:12px; background-size:cover; background-position:center; }
  .tablet .pk-card b { font-size:13px; line-height:1.25; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
  .tablet .pk-card small { color:var(--muted); font-size:12px; }

  /* the Nest Hub (1024x600, cast): the same pages, tighter */
  @media (max-height: 680px) {
    .tablet .m-cl2, .tablet .m-col, .tablet .rooms2 { gap:12px; }
    .tablet .sh2-i { font-size:15px; padding:4px 0; } .tablet .td-ev small { font-size:11px; } .tablet .td-ev b { font-size:14px; }
    .tablet .md-now { grid-template-columns:180px minmax(0,1fr); gap:16px; padding:12px; } .tablet .md-title { font-size:26px; }
    .tablet .m-rooms { gap:10px; } .tablet .rm-body { grid-template-columns:minmax(0,1fr) 300px; gap:12px; }
    .tablet .rm-grid { grid-template-columns:repeat(4, minmax(0,1fr)); gap:10px; }
    .tablet .out2 { padding:14px 16px; gap:8px; } .tablet .out2-ico { width:52px; height:52px; } .tablet .out2-t { font-size:40px; }
    .tablet .out2-chips span { padding:4px 8px; font-size:12px; } .tablet .fc-ico { width:26px; height:26px; margin:3px auto; }
    .tablet .out2-fc b { font-size:14px; } .tablet .out2-in { padding-top:8px; font-size:13px; }
    .tablet .hp2 { padding:12px 14px; gap:10px; } .tablet .hp2-sub { font-size:15px; } .tablet .hp2-now { font-size:32px; }
    .tablet .hp2-set .sq { height:48px; } .tablet .chip { height:40px; }
    .tablet .rc2 { padding:12px; gap:8px; } .tablet .rc2-head { font-size:16px; }
    .tablet .rc2 .air-tile, .tablet .rm-air .air-tile { padding:8px 10px; border-radius:14px; }
    .tablet .rc2 .air-ico, .tablet .rm-air .air-ico, .tablet .rc2-grid.n2 .air-ico { width:26px; height:26px; }
    .tablet .rc2 .air-val, .tablet .rm-air .air-val { font-size:24px; } .tablet .rc2-grid.n2 .air-val { font-size:30px; }
    .tablet .rc2 .air-name, .tablet .rm-air .air-name, .tablet .rc2-grid.n2 .air-name { font-size:12px; }
    .tablet .rc2 .air-q, .tablet .rm-air .air-q, .tablet .rc2-grid.n2 .air-q { font-size:11px; }
  }
  /* one room's screen (room: ...): the Echo's 788x394 */
  .tablet .m-bed { gap:10px; height:calc(100% + 58px); }
  .tablet .m-bed .pg-hi { height:40px; }
  .tablet .m-bmain .rm-body { grid-template-columns:240px minmax(0,1fr); }
  .tablet .bd-date { border:0; font:inherit; color:var(--ink); cursor:pointer; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:4px; min-height:0; }
  .tablet .bd-date .td-dm { font-size:28px; white-space:nowrap; } .tablet .bd-date .td-n { font-size:118px; }
  .tablet .m-bmain .rm-main { overflow:hidden; gap:10px; }
  .tablet .m-bmain .rm-sec { flex:1; min-height:0; display:flex; flex-direction:column; }
  .tablet .m-bmain .rm-h { min-height:27px; }
  .tablet .m-bmain .rm-grid { flex:1; min-height:0; grid-template-columns:repeat(4, minmax(0,1fr)); grid-auto-rows:1fr; }
  .tablet .m-bmain .rt { aspect-ratio:auto; height:100%; }
  .tablet .m-bed .tile-name { white-space:normal; line-height:1.15; }
  .tablet .m-bmain .piece .ph-grid.x2 .tile-name { font-size:14px; letter-spacing:-0.01em; }
  .tablet .m-bmain .piece .ph-grid.x2 > .tile { padding-left:12px; padding-right:12px; }
  .tablet .m-bclim .rm-body { grid-template-columns:minmax(0,1fr); }
  .tablet .m-bclim .rm-main { overflow:hidden; gap:10px; }
  .tablet .m-bclim .rm-clim { flex:1; min-height:0; }
  .tablet .m-bclim .rm-air { grid-template-columns:repeat(4, minmax(0,1fr)); grid-template-rows:1fr; }
  .tablet .m-bclim .air-val { font-size:40px; } .tablet .m-bclim .air-name { font-size:15px; } .tablet .m-bclim .air-q { font-size:14px; }
  .tablet .bd-rows { display:grid; grid-template-columns:1fr 1fr; gap:10px; } .tablet .bd-rows .rw { height:58px; }
  .tablet .m-bmedia .rm-body { grid-template-columns:minmax(0,1fr) 214px; }
  .tablet .m-bmedia .rm-main { overflow:hidden; }
  .tablet .m-bmedia .md-now { flex:1; min-height:0; grid-template-columns:108px minmax(0,1fr); gap:12px; padding:12px; align-items:center; }
  .tablet .m-bmedia .md-art { width:108px; height:108px; }
  .tablet .m-bmedia .md-title { font-size:26px; }
  .tablet .m-bmedia .md-row .round { border-radius:16px; } .tablet .m-bmedia .md-row .round:not(.play) { background:var(--inset); }
  .tablet .m-bmedia .md-row .round.play { border-radius:22px; }
  .tablet .m-bmedia .md-pl { flex:1; display:flex; flex-direction:column; gap:6px; min-height:0; }
  .tablet .m-bmedia .pl-row { flex:1; min-height:0; display:grid; grid-template-columns:1fr 1fr; grid-template-rows:1fr 1fr; gap:10px; overflow:hidden; }
  .tablet .m-bmedia .pl { width:100%; height:auto; aspect-ratio:auto; min-height:0; }
  .tablet .m-bmedia .pl:nth-child(n+5) { display:none; }
  .tablet .sheet.bd-hp { width:min(560px, 92vw); padding:0; background:none; box-shadow:none; }
  .tablet .sheet.bd-agenda { width:min(560px, 92vw); max-height:86vh; display:flex; flex-direction:column; gap:8px; }
  .tablet .bd-agenda .card-title { display:flex; align-items:center; justify-content:space-between; }
  .tablet .bd-agenda .cl-list { overflow-y:auto; scrollbar-width:none; min-height:0; }

`;

// www/pip.js
function createPip() {
  const STATES = {
    idle: { name: "Idle", group: "voice", hue: "#8fdc8a", what: "Blinks, breathes, leaves sway, pollen drifts up. Hands float beside it, bobbing out of step.", src: "Nothing else going on.", status: "" },
    listening: { name: "Listening", group: "voice", hue: "#5aa0ff", what: "Wide eyes, leaves perk up, sound rings pulse in from both sides. One hand cupped to its ear.", src: "Wake word heard (voice assistant: listening).", status: "LISTENING" },
    thinking: { name: "Thinking", group: "voice", hue: "#b48cff", what: "Leaves spin like a propeller, eyes glance up, three motes orbit its head. One hand taps its chin.", src: "Speech sent, Claude is working on the reply.", status: "THINKING" },
    speaking: { name: "Speaking", group: "voice", hue: "#ffc861", what: "Mouth moves with the reply, glow pulses with it. Hands gesture as it talks.", src: "Kokoro reply playing on the speaker.", status: "" },
    happy: { name: "Happy", group: "mood", hue: "#ff8fb8", what: "Bounces with squash and stretch, petals and sparkles fly. Both hands up, wiggling.", src: "You pet it, you got home, or every stat is above 70%.", status: "YAY" },
    hungry: { name: "Hungry", group: "mood", hue: "#f0a35a", what: "Tummy rumbles and shakes it, mouth open, eyes fixed on a bobbing apple. Rubs its tummy.", src: "Food below 30%. Just for fun: it drains over a day. Tap the apple, or tick things off the shopping list.", status: "HUNGRY" },
    thirsty: { name: "Thirsty", group: "mood", hue: "#52d1d9", what: "Leaves droop, heavy eyelids, a water drop bobs over its head. Hands hang limp.", src: "A real plant is dry: soil moisture sensor 1 or 2 under 25%. Water the plant and Pip perks up.", status: "THIRSTY" },
    sleepy: { name: "Sleepy", group: "mood", hue: "#6a6ff0", what: "Eyes shut, slow breathing, Zs drift up, the screen dims. Hands hang low and cover a yawn now and then.", src: "Late evening, from 9:30 pm until you go to bed, or whenever its rest stat runs low.", status: "SLEEPY" },
    asleep: { name: "Asleep", group: "mood", hue: "#4b4fc4", what: "Tucked up on its side: head on a pillow, a quilt over it that rises and falls with its breathing, a nightcap with a pom-pom. Zs drift up and the screen dims further.", src: "You've gone to bed: Sleep Sounds on, or the bedroom dark after 10 pm. It stays in bed until morning or the lights come on.", status: "ZZZ" },
    sad: { name: "Sad", group: "mood", hue: "#6f9bd8", what: "Big wet eyes and worried brows, a tear rolls down, one hand rubs its eye, leaves droop. Every tap sends up a heart, and three quick taps cheer it up.", src: "Nobody has petted it for 12 hours. Three quick taps on the screen (or Pet on your phone) bring it back.", status: "SAD" },
    angry: { name: "Angry", group: "mood", hue: "#ff4d3a", what: "Arms crossed, brows down, cheeks puffed red, steam puffs out of its head and it stamps its feet. An anger mark throbs above it.", src: "Neglected: its fun stat under 15%, or nobody has talked to it or petted it for 2 days. A pet or a chat calms it down.", status: "GRR" },
    dizzy: { name: "Dizzy", group: "mood", hue: "#d9e35a", what: "Spiral eyes spinning, wobbles round in circles, stars orbit its head, a queasy wavy mouth. Hands flail for balance. The wobble fades as it comes round.", src: "Someone shook it: the board's QMI8658 motion sensor, or your phone on Pip's full screen. Wears off about 6 seconds after the shaking stops.", status: "WOAH" },
    hot: { name: "Hot", group: "home", hue: "#ff5a3c", what: "Flushed red, panting with its tongue out, sweat drop, heat shimmer above. Fans its face.", src: "Kitchen over 28 \xB0C (Air Quality Monitor temperature).", status: "TOO HOT" },
    cold: { name: "Cold", group: "home", hue: "#bfeaff", what: "Tinted blue, shivers in bursts, teeth chatter, wears a scarf, snow falls. Hugs itself.", src: "Kitchen under 17 \xB0C.", status: "BRRR" },
    stuffy: { name: "Stuffy air", group: "home", hue: "#b5c26a", what: "Murky haze drifts past, squinting eyes, little coughs. Waves the air away and covers its coughs.", src: "Kitchen VOC index over 250 or PM2.5 over 35, usually cooking. Open a window.", status: "STUFFY" },
    rain: { name: "Raining", group: "home", hue: "#7aa3c9", what: "Shelters under a tiny umbrella while rain falls round it. Holds the umbrella.", src: "The home forecast says rainy or pouring.", status: "RAINING" },
    music: { name: "Music", group: "home", hue: "#ff6fd8", what: "Dances on the beat: hops from foot to foot, sways, punches its hands up in turn, eyes closed, notes float up.", src: "Music is playing on any of the speakers (not the TV's own sound through the amp).", status: "DANCING" },
    tv: { name: "Watching TV", group: "home", hue: "#7fb6ff", what: "Sits back with a striped tub of popcorn, lit by the flicker of the screen. Every few seconds a piece goes in and it munches; now and then a kernel pops out of the tub.", src: "The Apple TV is playing a show or a movie.", status: "SHOWTIME" },
    guests: { name: "Guests", group: "home", hue: "#ffe680", what: "Waves a leaf, big eyes, grin, confetti. Waves a hand and a leaf.", src: "Guest mode is on.", status: "HI!" },
    error: { name: "Can't connect", group: "home", hue: "#ff6b6b", what: "Greyed out and wilted under a little rain cloud. Hands flopped on the floor.", src: "Home Assistant or the Claude pipeline can't be reached.", status: "NO SIGNAL" }
  };
  const STAGES = ["Seed", "Sprout", "Sapling", "Bloom"];
  const STATS = {
    // water, food, fun, rest
    idle: [0.72, 0.8, 0.7, 0.75],
    listening: [0.72, 0.8, 0.78, 0.75],
    thinking: [0.72, 0.8, 0.78, 0.75],
    speaking: [0.72, 0.8, 0.82, 0.75],
    happy: [0.9, 0.9, 1, 0.85],
    thirsty: [0.15, 0.62, 0.45, 0.6],
    sleepy: [0.66, 0.7, 0.64, 0.18],
    error: [0.6, 0.6, 0.5, 0.6],
    hungry: [0.7, 0.12, 0.5, 0.6],
    asleep: [0.66, 0.7, 0.64, 0.4],
    sad: [0.7, 0.75, 0.25, 0.6],
    angry: [0.5, 0.45, 0.06, 0.5],
    dizzy: [0.72, 0.8, 0.7, 0.75],
    hot: [0.4, 0.7, 0.5, 0.5],
    cold: [0.7, 0.7, 0.5, 0.6],
    stuffy: [0.7, 0.7, 0.45, 0.6],
    rain: [0.75, 0.8, 0.7, 0.75],
    music: [0.72, 0.8, 1, 0.7],
    guests: [0.72, 0.8, 0.95, 0.7],
    tv: [0.72, 0.85, 0.95, 0.7]
  };
  const STAT_COL = ["#59b8ff", "#ffb547", "#ff7fb0", "#9a8cff"];
  const OCCASIONS = {
    birthday: { name: "Birthday", what: "A striped party hat, and a cake on the floor beside it with three flickering candles. Confetti drifts down.", src: "Cameron's birthday (11 July) or Paget's (4 November).", status: "HAPPY BIRTHDAY" },
    christmas: { name: "Christmas", what: "A Santa hat with a bobbing pom-pom, a little tree with blinking lights, and light snow.", src: "1 to 26 December.", status: "MERRY XMAS" },
    newyear: { name: "New Year", what: "A gold party hat, fireworks bursting overhead.", src: "31 December and 1 January.", status: "HAPPY NEW YEAR" },
    halloween: { name: "Halloween", what: "A witch's hat, a jack-o'-lantern with a flickering face, bats flapping past.", src: "25 to 31 October.", status: "BOO!" },
    valentines: { name: "Valentine's", what: "Hearts float up round it.", src: "14 February.", status: "\u2665" },
    easter: { name: "Easter", what: "Bunny ears and a painted egg on the floor.", src: "Good Friday to Easter Monday.", status: "HAPPY EASTER" }
  };
  let state = "idle", stage = 2, petUntil = -1, dizzyUntil = -1, hearts = [], occasion = "";
  const SPEED = 0.6;
  const I2 = {
    BG: 0,
    OUT: 1,
    BD: 2,
    BM: 3,
    BL: 4,
    BH: 5,
    BEL: 6,
    BELD: 7,
    RIM: 8,
    EYE: 9,
    SHINE: 10,
    BLUSH: 11,
    MOUTH: 12,
    TONGUE: 13,
    STEM: 14,
    LD: 15,
    LM: 16,
    LL: 17,
    PET: 18,
    PETC: 19,
    G0: 20,
    G1: 21,
    G2: 22,
    G3: 23,
    SPK: 24,
    SHADOW: 25,
    DROP: 26,
    DROPL: 27,
    CLOUD: 28,
    ZZ: 29,
    SCARF: 30,
    SCARF2: 31,
    SNOW: 32,
    SWEAT: 33,
    HAZE: 34,
    FOOD: 35,
    FOODL: 36,
    UMB: 37,
    UMB2: 38,
    CONF: 39,
    PIL: 40,
    PILD: 41,
    BLK1: 42,
    BLK2: 43,
    BLKL: 44,
    CAP: 45,
    CAP2: 46,
    POM: 47,
    HAT1: 48,
    HAT2: 49,
    SANTA: 50,
    SANTAW: 51,
    WITCH: 52,
    WITCH2: 53,
    PUMP: 54,
    PUMPD: 55,
    FLAME: 56,
    FLAME2: 57,
    CAKE: 58,
    CAKED: 59,
    ICING: 60,
    PLATE: 61,
    TREE: 62,
    TREED: 63,
    BAT: 64,
    EGG1: 65,
    EGG2: 66,
    EGG3: 67,
    EAR: 68,
    EARIN: 69,
    POP: 70,
    POPD: 71,
    TUB: 72,
    TUBW: 73,
    GOLD: 74
  };
  const BASE = {
    BG: "#000000",
    OUT: "#16241a",
    BD: "#4c7a3a",
    BM: "#6b9c4a",
    BL: "#90bf5e",
    BH: "#bfe085",
    BEL: "#eef3c9",
    BELD: "#cfdd9c",
    EYE: "#132018",
    SHINE: "#ffffff",
    BLUSH: "#f28b86",
    MOUTH: "#3b1d1f",
    TONGUE: "#e7686d",
    STEM: "#58883a",
    LD: "#2f6a33",
    LM: "#4f9c45",
    LL: "#86cf63",
    PET: "#f7b9d6",
    PETC: "#f8d462",
    SHADOW: "#141c15",
    DROP: "#4aa5ff",
    DROPL: "#bfe3ff",
    CLOUD: "#7d8590",
    ZZ: "#b9bcff",
    SCARF: "#d6453d",
    SCARF2: "#f3e7cf",
    SNOW: "#eef8ff",
    SWEAT: "#9fd8ff",
    HAZE: "#5d6640",
    FOOD: "#e2453c",
    FOODL: "#7ccf5a",
    UMB: "#e8554e",
    UMB2: "#f7c948",
    CONF: "#7fe0ff",
    PIL: "#ece8f4",
    PILD: "#b4adc9",
    BLK1: "#4a5fc4",
    BLK2: "#6f86e2",
    BLKL: "#e6eafb",
    CAP: "#7a58d4",
    CAP2: "#a88df2",
    POM: "#f6f3ff",
    HAT1: "#ff5fa2",
    HAT2: "#ffd84a",
    SANTA: "#d8262e",
    SANTAW: "#f4f4f4",
    WITCH: "#3b2457",
    WITCH2: "#5c3d86",
    PUMP: "#f08a24",
    PUMPD: "#b85a12",
    FLAME: "#ffe066",
    FLAME2: "#ff8a2a",
    CAKE: "#e9c58a",
    CAKED: "#b98a52",
    ICING: "#ff9ccf",
    PLATE: "#dfe6f2",
    TREE: "#2f9a4e",
    TREED: "#1d6634",
    BAT: "#8a6bb8",
    EGG1: "#8fd3ff",
    EGG2: "#ffe07a",
    EGG3: "#ff9ccf",
    EAR: "#f4f1f8",
    EARIN: "#f7a8c4",
    POP: "#fff4d6",
    POPD: "#f3d27a",
    TUB: "#e23b3b",
    TUBW: "#fafafa",
    GOLD: "#f5c542"
  };
  const hex = (h2) => [1, 3, 5].map((i2) => parseInt(h2.slice(i2, i2 + 2), 16));
  const mix = (a2, b2, t3) => a2.map((v2, i2) => v2 + (b2[i2] - v2) * t3);
  function palette(st2) {
    const hue = hex(STATES[st2].hue), black = [0, 0, 0];
    const p2 = new Array(Object.keys(I2).length);
    for (const [k2, v2] of Object.entries(BASE)) p2[I2[k2]] = hex(v2);
    p2[I2.RIM] = mix(hex(BASE.BL), hue, 0.7);
    p2[I2.G0] = hue;
    p2[I2.G1] = mix(hue, black, 0.5);
    p2[I2.G2] = mix(hue, black, 0.72);
    p2[I2.G3] = mix(hue, black, 0.86);
    p2[I2.SPK] = mix(hue, [255, 255, 255], 0.45);
    if (st2 === "error") for (const k2 of ["BD", "BM", "BL", "BH", "BEL", "BELD", "STEM", "LD", "LM", "LL", "BLUSH", "RIM"]) {
      const c2 = p2[I2[k2]], g2 = c2[0] * 0.3 + c2[1] * 0.59 + c2[2] * 0.11;
      p2[I2[k2]] = mix(c2, [g2, g2, g2], 0.7);
    }
    const tint = { cold: [[150, 205, 255], 0.3], hot: [[255, 110, 70], 0.24], angry: [[255, 80, 55], 0.2], sad: [[110, 140, 230], 0.16], dizzy: [[205, 230, 120], 0.14], stuffy: [[140, 150, 80], 0.22] }[st2];
    if (tint) for (const k2 of ["BD", "BM", "BL", "BH", "BEL", "BELD", "STEM", "LD", "LM", "LL", "RIM"]) p2[I2[k2]] = mix(p2[I2[k2]], tint[0], tint[1]);
    const dim = st2 === "asleep" ? 0.45 : st2 === "sleepy" ? 0.6 : 1;
    return p2.map((c2) => c2.map((v2) => Math.round(v2 * dim)));
  }
  const N2 = 64, pix = new Uint8Array(N2 * N2), solid = new Uint8Array(N2 * N2);
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v2) => (v2 + 0.5) / 16);
  const bay = (x3, y2) => BAYER[(y2 & 3) * 4 + (x3 & 3)];
  const inb = (x3, y2) => x3 >= 0 && y2 >= 0 && x3 < N2 && y2 < N2;
  function put(x3, y2, c2) {
    x3 = Math.floor(x3);
    y2 = Math.floor(y2);
    if (inb(x3, y2)) pix[y2 * N2 + x3] = c2;
  }
  function putS(x3, y2, c2) {
    x3 = Math.floor(x3);
    y2 = Math.floor(y2);
    if (inb(x3, y2)) {
      pix[y2 * N2 + x3] = c2;
      solid[y2 * N2 + x3] = 1;
    }
  }
  function putBg(x3, y2, c2) {
    x3 = Math.floor(x3);
    y2 = Math.floor(y2);
    if (inb(x3, y2) && !solid[y2 * N2 + x3]) pix[y2 * N2 + x3] = c2;
  }
  const clamp2 = (v2, a2, b2) => Math.max(a2, Math.min(b2, v2));
  function leaf(ax, ay, dx, dy, len, wid, light) {
    if (len < 0.6) return;
    const px = -dy, py = dx;
    const x0 = Math.floor(Math.min(ax, ax + dx * len) - wid - 1), x1 = Math.ceil(Math.max(ax, ax + dx * len) + wid + 1);
    const y0 = Math.floor(Math.min(ay, ay + dy * len) - wid - 1), y1 = Math.ceil(Math.max(ay, ay + dy * len) + wid + 1);
    for (let y2 = y0; y2 <= y1; y2++) for (let x3 = x0; x3 <= x1; x3++) {
      const rx = x3 + 0.5 - ax, ry = y2 + 0.5 - ay;
      const u2 = (rx * dx + ry * dy) / len, v2 = rx * px + ry * py;
      if (u2 < 0 || u2 > 1) continue;
      const hw = wid * Math.pow(Math.sin(Math.PI * Math.min(1, u2 * 1.08)), 0.75);
      if (Math.abs(v2) > hw) continue;
      let c2 = Math.abs(v2) < 0.55 && u2 < 0.85 ? I2.LD : v2 * light > 0 ? I2.LL : I2.LM;
      putS(x3, y2, c2);
    }
  }
  function sprite(px) {
    const key = new Set(px.map(([x3, y2]) => Math.floor(x3) + "," + Math.floor(y2)));
    for (const [x3, y2] of px) for (const [ox, oy] of [[1, 0], [-1, 0], [0, 1], [0, -1]])
      if (!key.has(Math.floor(x3) + ox + "," + (Math.floor(y2) + oy))) putS(x3 + ox, y2 + oy, I2.OUT);
    for (const [x3, y2, c2] of px) putS(x3, y2, c2);
  }
  function art(rows2, x0, y0, col) {
    const px = [];
    rows2.forEach((row, j2) => [...row].forEach((ch, i2) => {
      if (ch !== ".") {
        const c2 = col(ch, i2, j2);
        if (c2 != null) px.push([x0 + i2, y0 + j2, c2]);
      }
    }));
    return px;
  }
  function zGlyph(x3, y2, s2) {
    for (let i2 = 0; i2 < s2; i2++) {
      put(x3 + i2, y2, I2.ZZ);
      put(x3 + i2, y2 + s2 - 1, I2.ZZ);
      put(x3 + s2 - 1 - i2, y2 + i2, I2.ZZ);
    }
  }
  function drawSleep(t3) {
    const breathe = Math.sin(t3 * 1.2);
    const ground = 49, cx = 36, rx = 11.5, ry = 9.2 * (1 + breathe * 0.035), cy = ground - ry;
    const topAt = (x3) => {
      const u2 = (x3 + 0.5 - cx) / rx;
      return Math.abs(u2) < 1 ? cy - ry * Math.sqrt(1 - u2 * u2) : ground;
    };
    const A2 = 0.3 + 0.05 * breathe;
    for (let y2 = 0; y2 < N2; y2++) for (let x3 = 0; x3 < N2; x3++) {
      const d2 = Math.hypot((x3 + 0.5 - (cx - 3)) / (rx + 8), (y2 + 0.5 - (cy - 1)) / (ry + 6));
      if (d2 < 1) continue;
      const g2 = A2 * Math.exp(-(d2 - 1) * 2.6), b2 = bay(x3, y2);
      if (g2 > 0.34 + b2 * 0.25) put(x3, y2, I2.G2);
      else if (g2 > 0.13 + b2 * 0.15) put(x3, y2, I2.G3);
    }
    for (let x3 = cx - rx - 6; x3 <= cx + rx + 2; x3++) {
      put(x3, ground + 1, I2.SHADOW);
      if (x3 > cx - rx - 4 && x3 < cx + rx) put(x3, ground + 2, I2.SHADOW);
    }
    const p0 = cx - rx - 6, p1 = cx - rx + 7, q0 = ground - 6;
    for (let y2 = q0; y2 <= ground; y2++) for (let x3 = p0; x3 <= p1; x3++) {
      const cxn = Math.min(x3 - p0, p1 - x3), cyn = Math.min(y2 - q0, ground - y2);
      if (cxn + cyn < 2) continue;
      putS(x3, y2, y2 > ground - 2 || x3 < p0 + 2 || (y2 - q0 + x3) % 7 === 0 ? I2.PILD : I2.PIL);
    }
    for (let y2 = Math.floor(cy - ry - 1); y2 <= ground; y2++) for (let x3 = cx - rx - 1; x3 <= cx + rx + 1; x3++) {
      const nx0 = (x3 + 0.5 - cx) / rx, ny = (y2 + 0.5 - cy) / ry;
      const nx = nx0 < 0 ? nx0 * 0.97 : nx0 * 1.05;
      const d2 = nx * nx + ny * ny;
      if (d2 > 1) continue;
      const nz = Math.sqrt(1 - d2), L2 = clamp2(-0.42 * nx - 0.55 * ny + 0.72 * nz, 0, 1);
      putS(x3, y2, [I2.BD, I2.BM, I2.BL, I2.BH][clamp2(Math.round(L2 * 3.2 + (bay(x3, y2) - 0.5) * 0.95), 0, 3)]);
    }
    const hem = cx + 2;
    for (let y2 = Math.floor(cy - ry - 2); y2 <= ground; y2++) for (let x3 = hem - 3; x3 <= cx + rx + 4; x3++) {
      const nx = (x3 + 0.5 - cx) / (rx + 1.6), ny = (y2 + 0.5 - cy) / (ry + 1.6);
      const inBody = nx * nx + Math.min(0, ny) ** 2 <= 1 || y2 > cy && x3 < cx + rx + 3;
      const edge = hem + Math.round((y2 - cy) * 0.35);
      if (!inBody || x3 < edge) continue;
      if (x3 > cx + rx + 1 && y2 < cy + (x3 - cx - rx) * 2.4) continue;
      let c2;
      if (x3 <= edge + 1) c2 = I2.BLKL;
      else c2 = x3 + y2 >> 2 & 1 ? I2.BLK1 : I2.BLK2;
      if (c2 !== I2.BLKL && y2 > ground - 3 && bay(x3, y2) < 0.5) c2 = I2.BLK1;
      putS(x3, y2, c2);
    }
    const hx = Math.round(cx - rx + 6.5);
    for (let x3 = hx - 6; x3 <= hx + 4; x3++) {
      const yt2 = Math.round(topAt(x3));
      putS(x3, yt2, I2.POM);
      putS(x3, yt2 + 1, I2.POM);
    }
    const sw = Math.sin(t3 * 1.2) * 0.6;
    let tipX = 0, tipY = 0;
    for (let k2 = 0; k2 <= 30; k2++) {
      const u2 = k2 / 30;
      const x3 = hx - 1 - u2 * 7 - u2 * u2 * 3, y2 = topAt(hx - 1) - 1 - u2 * 7 + u2 * u2 * 6 + sw * u2 * u2;
      const r2 = 3.2 * (1 - u2) + 0.6;
      for (let dy = -r2; dy <= r2; dy += 0.5) for (let dx = -r2; dx <= r2; dx += 0.5)
        if (dx * dx + dy * dy <= r2 * r2 && y2 + dy < topAt(x3 + dx) - 0.5) putS(x3 + dx, y2 + dy, Math.floor(u2 * 6) % 2 ? I2.CAP2 : I2.CAP);
      tipX = x3;
      tipY = y2;
    }
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (dx * dx + dy * dy <= 2) putS(tipX + dx - 1, tipY + dy + 1, I2.POM);
    leaf(hx + 4, topAt(hx + 4) - 0.5, 0.75, -0.66, 4.5, 1.7, 1);
    for (let y2 = 0; y2 < N2; y2++) for (let x3 = 0; x3 < N2; x3++) {
      if (solid[y2 * N2 + x3]) continue;
      if (x3 > 0 && solid[y2 * N2 + x3 - 1] || x3 < N2 - 1 && solid[y2 * N2 + x3 + 1] || y2 > 0 && solid[(y2 - 1) * N2 + x3] || y2 < N2 - 1 && solid[(y2 + 1) * N2 + x3])
        pix[y2 * N2 + x3] = I2.OUT;
    }
    const ey = Math.round(cy - 1);
    for (const ex of [hx - 5, hx]) {
      put(ex - 1, ey, I2.EYE);
      put(ex, ey + 1, I2.EYE);
      put(ex + 1, ey + 1, I2.EYE);
      put(ex + 2, ey, I2.EYE);
    }
    for (const bx of [hx - 7, hx + 2]) {
      put(bx, ey + 3, I2.BLUSH);
      put(bx + 1, ey + 3, I2.BLUSH);
    }
    put(hx - 3, ey + 3, I2.MOUTH);
    put(hx - 2, ey + 3, I2.MOUTH);
    if (breathe > 0.2) {
      put(hx - 3, ey + 4, I2.MOUTH);
      put(hx - 2, ey + 4, I2.MOUTH);
    }
    for (let i2 = 0; i2 < 3; i2++) {
      const ph = (t3 * 0.28 + i2 / 3) % 1;
      if (ph > 0.8 && bay(i2, Math.floor(ph * 40)) > 0.5) continue;
      zGlyph(Math.floor(hx + 6 + ph * 12), Math.floor(cy - ry - 5 - ph * 16), i2 % 2 ? 4 : 5);
    }
  }
  function draw(t3) {
    pix.fill(0);
    solid.fill(0);
    const pet = t3 < petUntil;
    const st2 = t3 < dizzyUntil ? "dizzy" : pet ? "happy" : state;
    if (st2 === "asleep") return drawSleep(t3);
    const breathe = Math.sin(t3 * (st2 === "sleepy" ? 1.2 : 2.2));
    const talk = st2 === "speaking" ? Math.abs(Math.sin(t3 * 9.3) * 0.6 + Math.sin(t3 * 5.1) * 0.4) : 0;
    let cx = 32;
    const rx0 = [12.5, 14, 14.5, 14.5][stage], ry0 = rx0 - 1.2;
    if (st2 === "cold" && t3 % 2.4 < 1.3) cx += Math.floor(t3 * 16) & 1;
    const rumble = st2 === "hungry" && t3 % 3.2 < 0.5;
    if (rumble) cx += Math.floor(t3 * 14) & 1 ? 1 : -1;
    if (st2 === "music") cx += Math.round(Math.sin(t3 * Math.PI * 1.8) * 3);
    const stomp = st2 === "angry" ? t3 % 2.2 : 9;
    if (stomp < 0.5) cx += Math.floor(t3 * 18) & 1 ? 1 : -1;
    const wob = t3 < dizzyUntil ? Math.min(1, (dizzyUntil - t3) / 3) : 1;
    if (st2 === "dizzy") cx += Math.round(Math.sin(t3 * 4.2) * (1 + 2.5 * wob));
    const ground = 52;
    let rx = rx0, ry = ry0, lift = 0;
    if (st2 === "happy") {
      const ph = t3 * 2.2 % 1, h2 = Math.sin(ph * Math.PI);
      lift = h2 * 5;
      const sq = ph < 0.1 || ph > 0.92 ? 0.14 : -0.05 * h2;
      rx *= 1 + sq;
      ry *= 1 - sq;
    } else if (st2 === "music") {
      const ph = t3 * 1.8 % 1, b2 = Math.max(0, 1 - ph * 4);
      rx *= 1 + b2 * 0.1;
      ry *= 1 - b2 * 0.1;
      lift = Math.sin(ph * Math.PI) * 2.5;
    } else {
      const s2 = breathe * (st2 === "sleepy" ? 0.035 : 0.02) + talk * 0.03;
      rx *= 1 - s2 * 0.5;
      ry *= 1 + s2;
    }
    if (st2 === "thirsty" || st2 === "error") {
      ry *= 0.96;
      rx *= 1.02;
    }
    if (st2 === "tv") {
      ry *= 0.9;
      rx *= 1.04;
    }
    if (stomp < 0.5) lift = Math.sin(stomp / 0.5 * Math.PI) * 2.5;
    if (st2 === "angry") {
      rx *= 1.04 + Math.sin(t3 * 9) * 0.01;
      ry *= 0.97;
    }
    if (st2 === "dizzy") {
      const q2 = Math.sin(t3 * 8.4) * 0.05 * (0.3 + 0.7 * wob);
      rx *= 1 + q2;
      ry *= 1 - q2;
      lift = Math.abs(Math.cos(t3 * 4.2)) * 1.5 * wob;
    }
    const cy = ground - ry - lift;
    const A2 = {
      idle: 0.5 + 0.08 * breathe,
      listening: 0.8 + 0.15 * Math.sin(t3 * 6),
      thinking: 0.65 + 0.1 * Math.sin(t3 * 3),
      speaking: 0.5 + 0.45 * talk,
      happy: 0.8,
      thirsty: 0.45,
      sleepy: 0.3 + 0.05 * breathe,
      error: 0.4,
      hungry: 0.5 + (rumble ? 0.25 : 0),
      hot: 0.75 + 0.1 * Math.sin(t3 * 4),
      cold: 0.55,
      stuffy: 0.4,
      rain: 0.45,
      tv: 0.42 + 0.22 * Math.sin(t3 * 13) * Math.sin(t3 * 3.7),
      music: 0.55 + 0.4 * Math.max(0, 1 - t3 * 1.8 % 1 * 3),
      guests: 0.75,
      sad: 0.35,
      angry: 0.7 + 0.2 * Math.abs(Math.sin(t3 * 4)),
      dizzy: 0.5 + 0.12 * Math.sin(t3 * 5)
    }[st2];
    for (let y2 = 0; y2 < N2; y2++) for (let x3 = 0; x3 < N2; x3++) {
      const dx = (x3 + 0.5 - cx) / (rx + 2), dy = (y2 + 0.5 - (cy - 3)) / (ry + 5);
      const d2 = Math.hypot(dx, dy);
      if (d2 < 1) continue;
      const g2 = A2 * Math.exp(-(d2 - 1) * 2.6), b2 = bay(x3, y2);
      if (g2 > 0.62 + b2 * 0.3) put(x3, y2, I2.G1);
      else if (g2 > 0.34 + b2 * 0.25) put(x3, y2, I2.G2);
      else if (g2 > 0.13 + b2 * 0.15) put(x3, y2, I2.G3);
    }
    const sr = rx0 * 0.85 * (1 - lift / 14);
    for (let x3 = Math.floor(cx - sr); x3 <= Math.ceil(cx + sr); x3++) {
      const u2 = (x3 + 0.5 - cx) / sr;
      if (Math.abs(u2) > 1) continue;
      put(x3, ground + 1, I2.SHADOW);
      if (Math.abs(u2) < 0.7) put(x3, ground + 2, I2.SHADOW);
    }
    for (const f2 of [-1, 1]) {
      const hop = st2 === "music" ? Math.round(Math.max(0, Math.sin(t3 * Math.PI * 1.8 + (f2 > 0 ? Math.PI : 0))) * 2) : 0;
      const fx = st2 === "tv" ? 8 : 6;
      for (let y2 = 0; y2 < 2; y2++) for (let x3 = 0; x3 < 3; x3++)
        if (!(y2 === 1 && (x3 === 0 && f2 < 0 || x3 === 2 && f2 > 0))) putS(cx + f2 * fx - 1.5 + x3, ground - 2 + y2 - lift - hop, I2.BD);
    }
    const rimOn = !["idle", "sleepy", "rain"].includes(st2);
    for (let y2 = Math.floor(cy - ry - 1); y2 <= Math.ceil(cy + ry + 1); y2++) for (let x3 = Math.floor(cx - rx - 1); x3 <= Math.ceil(cx + rx + 1); x3++) {
      const nx = (x3 + 0.5 - cx) / rx, ny0 = (y2 + 0.5 - cy) / ry;
      const ny = ny0 < 0 ? ny0 * 1.06 : ny0;
      const d2 = nx * nx + ny * ny;
      if (d2 > 1) continue;
      const nz = Math.sqrt(1 - d2);
      const L3 = clamp2(-0.42 * nx - 0.55 * ny + 0.72 * nz, 0, 1);
      const v2 = L3 * 3.2 + (bay(x3, y2) - 0.5) * 0.95;
      const bx = (x3 + 0.5 - cx) / (rx * 0.5), by = (y2 + 0.5 - (cy + ry * 0.62)) / (ry * 0.36);
      let c2;
      if (bx * bx + by * by <= 1) c2 = v2 > 1.7 ? I2.BEL : I2.BELD;
      else c2 = [I2.BD, I2.BM, I2.BL, I2.BH][clamp2(Math.round(v2), 0, 3)];
      if (rimOn && d2 > 0.84 && nx > 0.62 && ny > -0.45 && ny < 0.7) c2 = I2.RIM;
      putS(x3, y2, c2);
    }
    const top = cy - ry + 0.8;
    const droop = { thirsty: 0.78, error: 1, sleepy: 0.45, listening: -0.25, happy: -0.1, hot: 0.55, hungry: 0.3, cold: 0.15, stuffy: 0.3, guests: -0.15, angry: -0.2, sad: 0.6, dizzy: 0.35 }[st2] || 0;
    const L2 = [1.5, 5, 8, 10][stage];
    const sway = Math.sin(t3 * 1.4) * 0.1 + (st2 === "happy" ? Math.sin(t3 * 13.8) * 0.12 : 0) + (st2 === "music" ? Math.sin(t3 * Math.PI * 1.8) * 0.2 : 0) + (st2 === "dizzy" ? Math.sin(t3 * 4.2 + 1) * 0.35 : 0);
    const tipAt = (f2) => [cx + Math.sin(sway) * L2 * f2, top - Math.cos(sway) * L2 * f2];
    for (let k2 = 0; k2 <= L2 * 2; k2++) {
      const [sx, sy] = tipAt(k2 / (L2 * 2));
      putS(sx - 0.5, sy, I2.STEM);
      putS(sx + 0.5, sy, I2.STEM);
    }
    const pair = (f2, len, wid, ang, topPair) => {
      const [ax, ay] = tipAt(f2);
      if (st2 === "thinking") {
        for (const ph of [0, Math.PI]) {
          const c2 = Math.cos(t3 * 7 + ph);
          leaf(ax, ay - 0.5, Math.sign(c2) || 1, -0.22, len * (0.35 + 0.65 * Math.abs(c2)), wid * (0.7 + 0.3 * Math.abs(c2)), Math.sin(t3 * 7 + ph) > 0 ? 1 : -1);
        }
        return;
      }
      for (const s2 of [-1, 1]) {
        let a2 = clamp2(ang + droop * (1.95 - ang), 0.2, 2.3) + sway * s2 * -1;
        if (st2 === "guests" && topPair && s2 === 1) a2 = 0.2 + (Math.sin(t3 * 7) * 0.5 + 0.5) * 0.95;
        leaf(ax, ay, s2 * Math.sin(a2), -Math.cos(a2), len, wid, -s2);
      }
    };
    if (stage === 0) {
      putS(cx, top - 2, I2.LM);
      putS(cx + 1, top - 3, I2.LL);
    }
    if (stage === 1) pair(1, 8.5, 3, 0.95, true);
    if (stage >= 2) {
      pair(stage === 3 ? 0.8 : 1, 10.5, 3.6, 1, true);
      pair(0.4, 6, 2.4, 1.3);
    }
    if (stage === 3) {
      const [fx, fy] = tipAt(1);
      const wilt = st2 === "error" || st2 === "thirsty" ? 1.2 : 0;
      for (let i2 = 0; i2 < 5; i2++) {
        const a2 = t3 * 0.5 + i2 * Math.PI * 2 / 5;
        const px = fx + Math.cos(a2) * 2.7, py = fy - 1 + Math.sin(a2) * 2.4 + wilt;
        for (let y2 = -1; y2 <= 1; y2++) for (let x3 = -1; x3 <= 1; x3++) if (x3 * x3 + y2 * y2 <= 1.5) putS(px + x3, py + y2, I2.PET);
      }
      for (let y2 = -1; y2 <= 0; y2++) for (let x3 = -1; x3 <= 0; x3++) putS(fx + x3 + 0.5, fy - 1 + y2 + 0.5, I2.PETC);
    }
    const umbY = Math.round(top - L2 - 4), umbR = 12;
    if (st2 === "rain") {
      for (let dx = -umbR; dx <= umbR; dx++) {
        const h2 = Math.round(Math.sqrt(umbR * umbR - dx * dx) * 0.42);
        for (let dy = 0; dy <= h2; dy++) putS(cx + dx - 0.5, umbY - dy, Math.floor((dx + umbR) / 6) % 2 ? I2.UMB2 : I2.UMB);
      }
      putS(cx - 0.5, umbY - 6, I2.UMB);
      putS(cx - 0.5, umbY + 1, I2.STEM);
      putS(cx - 0.5, umbY + 2, I2.STEM);
    }
    const eyY = Math.round(cy - ry * 0.12), mY = eyY + 5, side = rx + 5;
    const rest = (s2, ph = 0) => [cx + s2 * side, cy + 2 + Math.sin(t3 * 2.2 + ph) * 0.8, 0];
    let H2;
    if (st2 === "listening") H2 = [rest(-1), [cx + rx + 2, eyY - 2 + Math.sin(t3 * 6) * 0.5, 1]];
    else if (st2 === "thinking") H2 = [rest(-1), [cx + 5, mY + 3 - (Math.floor(t3 * 2.5) & 1 ? 0.6 : 0), 1]];
    else if (st2 === "speaking") H2 = [[cx - side, cy + 1 - talk * 3, 0], [cx + side, cy + 2 - Math.max(0, Math.sin(t3 * 3.1)) * 4, 0]];
    else if (st2 === "happy") H2 = [-1, 1].map((s2) => [cx + s2 * (rx + 3), cy - ry + 1 + Math.sin(t3 * 14 + s2) * 1.2, 0]);
    else if (st2 === "hungry") H2 = [-1, 1].map((s2) => [cx + s2 * 5 + Math.cos(t3 * 5) * 1.5, cy + ry * 0.55 + Math.sin(t3 * 5) * s2, 1]);
    else if (st2 === "thirsty") H2 = [-1, 1].map((s2) => [cx + s2 * (rx + 3), cy + ry - 3 + Math.sin(t3 * 1.4 + s2) * 0.4, 0]);
    else if (st2 === "sleepy") H2 = [[cx - side + 1, cy + ry - 3, 0], t3 % 6.5 < 1.6 ? [cx + 1, mY + 1, 1] : [cx + side - 1, cy + ry - 3, 0]];
    else if (st2 === "hot") H2 = [rest(-1), [cx + rx + 3, eyY + 1 + Math.sin(t3 * 14) * 2.5, 0]];
    else if (st2 === "cold") {
      const j2 = t3 % 2.4 < 1.3 ? Math.floor(t3 * 16) & 1 : 0;
      H2 = [-1, 1].map((s2) => [cx + s2 * (rx - 1) + j2, cy + ry * 0.3, 1]);
    } else if (st2 === "stuffy") H2 = [[cx - side - 1 + Math.sin(t3 * 8) * 1.5, eyY, 0], t3 % 2.6 / 2.6 < 0.45 ? [cx + 1, mY + 1, 1] : rest(1)];
    else if (st2 === "rain") H2 = [rest(-1), [cx - 0.5, Math.round(top - L2 - 4) + 3, 1]];
    else if (st2 === "music") H2 = [-1, 1].map((s2) => {
      const up = Math.max(0, Math.sin(t3 * Math.PI * 1.8 + (s2 > 0 ? Math.PI : 0)));
      return [cx + s2 * (side + up * 1.5), cy - 1 - up * 7, 0];
    });
    else if (st2 === "tv") {
      const ph = t3 % 3.4 / 3.4, k2 = ph < 0.4 ? Math.sin(ph / 0.4 * Math.PI) : 0, tubY = Math.round(cy + ry * 0.45) + 1;
      H2 = [[cx - 9, tubY + 3, 1], [cx + 8 + (cx + 1 - (cx + 8)) * k2, tubY + 2 + (mY + 1 - (tubY + 2)) * k2, 1]];
    } else if (st2 === "guests") H2 = [rest(-1), [cx + rx + 4 + Math.sin(t3 * 7) * 1.5, cy - ry + 1, 0]];
    else if (st2 === "error") H2 = [-1, 1].map((s2) => [cx + s2 * (rx + 2), ground - 3, 0]);
    else if (st2 === "sad") H2 = [[cx - side + 1, cy + ry - 3, 0], t3 % 4 < 1.8 ? [cx + 6 + Math.sin(t3 * 9) * 0.7, eyY + 1, 1] : [cx + side - 1, cy + ry - 3, 0]];
    else if (st2 === "angry") H2 = [[cx - 3, cy + ry * 0.8, 1], [cx + 3, cy + ry * 0.8 + 1, 1]];
    else if (st2 === "dizzy") H2 = [-1, 1].map((s2) => [cx + s2 * (side + Math.cos(t3 * 4.2 + s2) * 1.5), cy - 1 + Math.sin(t3 * 4.2 + s2 * 1.7) * 2.5, 0]);
    else H2 = [rest(-1), rest(1, 1.3)];
    const HAND = [".###.", "#####", "#####", "#####", ".###."];
    const handPx = ([hx, hy]) => {
      const out = [];
      HAND.forEach((row, j2) => [...row].forEach((ch, i2) => {
        if (ch === "#") out.push([Math.round(hx) - 2 + i2, Math.round(hy) - 2 + j2, j2 === 0 || j2 === 1 && i2 <= 1 ? I2.BH : j2 === 4 || j2 === 3 && i2 === 4 ? I2.BM : I2.BL]);
      }));
      return out;
    };
    for (const h2 of H2) if (!h2[2]) for (const [x3, y2, c2] of handPx(h2)) putS(x3, y2, c2);
    for (let y2 = 0; y2 < N2; y2++) for (let x3 = 0; x3 < N2; x3++) {
      if (solid[y2 * N2 + x3]) continue;
      if (x3 > 0 && solid[y2 * N2 + x3 - 1] || x3 < N2 - 1 && solid[y2 * N2 + x3 + 1] || y2 > 0 && solid[(y2 - 1) * N2 + x3] || y2 < N2 - 1 && solid[(y2 + 1) * N2 + x3])
        pix[y2 * N2 + x3] = I2.OUT;
    }
    const ey = Math.round(cy - ry * 0.12);
    let gx = 0, gy = 0;
    if (st2 === "thinking") {
      gx = Math.round(Math.sin(t3 * 1.7));
      gy = -1;
    }
    if (st2 === "listening") gy = -1;
    if (st2 === "thirsty") gy = -1;
    if (st2 === "hungry") {
      gx = 1;
      gy = -1;
    }
    if (st2 === "tv") gx = 1;
    const blink = t3 % 4.1 < 0.12 || t3 % 9.7 > 9.45 && t3 % 9.7 < 9.57;
    const eyes = (fn) => {
      fn(cx - 7 + gx, ey + gy, -1);
      fn(cx + 5 + gx, ey + gy, 1);
    };
    const blush = () => {
      for (const [x3, s2] of [[cx - 9, 0], [cx + 6, 0]]) {
        put(x3, ey + 3, I2.BLUSH);
        put(x3 + 1, ey + 3, I2.BLUSH);
        put(x3 + 2, ey + 3, I2.BLUSH);
      }
    };
    const my2 = ey + 5;
    if (st2 === "happy" || st2 === "music") {
      eyes((x3, y2) => {
        put(x3 - 1, y2 + 1, I2.EYE);
        put(x3, y2, I2.EYE);
        put(x3 + 1, y2, I2.EYE);
        put(x3 + 2, y2 + 1, I2.EYE);
      });
      blush();
      for (let x3 = -3; x3 <= 2; x3++) put(cx + x3, my2, I2.MOUTH);
      for (let x3 = -2; x3 <= 1; x3++) put(cx + x3, my2 + 1, x3 === -1 || x3 === 0 ? I2.TONGUE : I2.MOUTH);
      put(cx - 1, my2 + 2, I2.MOUTH);
      put(cx, my2 + 2, I2.MOUTH);
    } else if (st2 === "sleepy") {
      eyes((x3, y2) => {
        put(x3 - 1, y2 + 1, I2.EYE);
        put(x3, y2 + 2, I2.EYE);
        put(x3 + 1, y2 + 2, I2.EYE);
        put(x3 + 2, y2 + 1, I2.EYE);
      });
      const o2 = breathe > 0 ? 1 : 0;
      put(cx - 1, my2, I2.MOUTH);
      put(cx, my2, I2.MOUTH);
      if (o2) {
        put(cx - 1, my2 + 1, I2.MOUTH);
        put(cx, my2 + 1, I2.MOUTH);
      }
    } else if (st2 === "stuffy") {
      eyes((x3, y2, s2) => {
        const a2 = s2 < 0 ? 0 : 1, b2 = 1 - a2;
        put(x3 + a2, y2, I2.EYE);
        put(x3 + b2, y2 + 1, I2.EYE);
        put(x3 + a2, y2 + 2, I2.EYE);
      });
      for (let x3 = -2; x3 <= 1; x3++) put(cx + x3, my2 + (x3 & 1), I2.MOUTH);
    } else if (st2 === "sad") {
      eyes((x3, y2, s2) => {
        for (let j2 = 0; j2 < 3; j2++) for (let i2 = 0; i2 < 2; i2++) put(x3 + i2, y2 + j2, I2.EYE);
        put(x3, y2, I2.SHINE);
        put(x3 + 1, y2 + 2, I2.DROPL);
        const B2 = s2 < 0 ? [[-1, -1], [0, -1], [1, -2], [2, -2]] : [[-1, -2], [0, -2], [1, -1], [2, -1]];
        for (const [a2, b2] of B2) put(x3 + a2, y2 + b2, I2.EYE);
      });
      const ph = t3 % 2.6 / 2.6;
      if (ph < 0.75) {
        put(cx - 7, ey + 3 + ph * 7, I2.DROP);
        put(cx - 7, ey + 2 + ph * 7, I2.DROPL);
      }
      const w2 = t3 % 1.3 < 0.65 ? 0 : 1;
      put(cx - 2, my2 + 1, I2.MOUTH);
      put(cx - 1, my2 + w2 * 0, I2.MOUTH);
      put(cx, my2, I2.MOUTH);
      put(cx + 1, my2 + 1, I2.MOUTH);
      if (w2) {
        put(cx - 3, my2 + 2, I2.MOUTH);
        put(cx + 2, my2 + 2, I2.MOUTH);
      }
    } else if (st2 === "angry") {
      eyes((x3, y2, s2) => {
        for (let j2 = 0; j2 < 2; j2++) for (let i2 = 0; i2 < 2; i2++) put(x3 + i2, y2 + 1 + j2, I2.EYE);
        const B2 = s2 < 0 ? [[-1, -2], [0, -2], [1, -1], [2, 0]] : [[-1, 0], [0, -1], [1, -2], [2, -2]];
        for (const [a2, b2] of B2) {
          put(x3 + a2, y2 + b2, I2.EYE);
          put(x3 + a2, y2 + b2 - 1, I2.OUT);
        }
      });
      for (const x0 of [cx - 10, cx + 6]) for (let i2 = 0; i2 < 4; i2++) {
        put(x0 + i2, ey + 3, I2.BLUSH);
        if (i2 && i2 < 3) put(x0 + i2, ey + 4, I2.BLUSH);
      }
      const w2 = Math.floor(t3 * 8) & 1;
      put(cx - 3, my2 + 2, I2.MOUTH);
      put(cx - 2, my2 + 1, I2.MOUTH);
      put(cx - 1, my2 + w2, I2.MOUTH);
      put(cx, my2 + 1 - w2, I2.MOUTH);
      put(cx + 1, my2 + 1, I2.MOUTH);
      put(cx + 2, my2 + 2, I2.MOUTH);
    } else if (st2 === "dizzy") {
      const R3 = [[2, 0], [2, 1], [1, 2], [0, 2], [-1, 2], [-2, 1], [-2, 0], [-2, -1], [-1, -2], [0, -2], [1, -2], [2, -1]];
      eyes((x3, y2, s2) => {
        const turn = Math.floor(t3 * 7) * s2, ox = x3 + 1, oy = y2 + 1;
        R3.forEach(([a3, b3], i2) => {
          if (((i2 - turn) % 12 + 12) % 12 < 9) put(ox + a3, oy + b3, I2.EYE);
        });
        const [a2, b2] = R3[((turn + 9) % 12 + 12) % 12];
        put(ox + Math.round(a2 / 2), oy + Math.round(b2 / 2), I2.EYE);
        put(ox, oy, I2.EYE);
      });
      for (let x3 = -3; x3 <= 2; x3++) put(cx + x3, my2 + 1 + Math.round(Math.sin(x3 * 1.4 + t3 * 6) * 0.8), I2.MOUTH);
    } else if (st2 === "error") {
      eyes((x3, y2) => {
        put(x3 - 1, y2, I2.EYE);
        put(x3 + 1, y2 + 2, I2.EYE);
        put(x3, y2 + 1, I2.EYE);
        put(x3 + 1, y2, I2.EYE);
        put(x3 - 1, y2 + 2, I2.EYE);
      });
      for (let x3 = -3; x3 <= 2; x3++) put(cx + x3, my2 + (x3 & 1), I2.MOUTH);
    } else {
      const big = st2 === "listening" || st2 === "guests";
      eyes((x3, y2) => {
        if (blink && st2 !== "listening") {
          put(x3, y2 + 2, I2.EYE);
          put(x3 + 1, y2 + 2, I2.EYE);
          return;
        }
        const h2 = big ? 4 : 3, w2 = big ? 3 : 2, ox = big ? -1 + (x3 > cx ? 1 : 0) : 0;
        for (let j2 = 0; j2 < h2; j2++) for (let i2 = 0; i2 < w2; i2++) put(x3 + ox + i2, y2 + j2 - (big ? 1 : 0), I2.EYE);
        put(x3 + ox, y2 - (big ? 1 : 0), I2.SHINE);
        if (big) put(x3 + ox + 1, y2 + 1, I2.SHINE);
        if (st2 === "thirsty" || st2 === "hot") for (let i2 = -1; i2 <= w2; i2++) {
          put(x3 + ox + i2, y2, I2.BD);
          put(x3 + ox + i2, y2 + 1, I2.OUT);
        }
      });
      if (st2 !== "thirsty") blush();
      if (st2 === "cold") for (const x3 of [cx - 9, cx + 7]) put(x3, ey + 3, I2.SCARF);
      if (st2 === "speaking") {
        const h2 = Math.round(talk * 3);
        if (h2 === 0) for (let x3 = -2; x3 <= 1; x3++) put(cx + x3, my2 + 1, I2.MOUTH);
        else for (let j2 = 0; j2 <= h2; j2++) for (let x3 = -2; x3 <= 1; x3++) {
          if ((j2 === 0 || j2 === h2) && (x3 === -2 || x3 === 1)) continue;
          put(cx + x3, my2 + j2, j2 === h2 && h2 >= 2 && (x3 === -1 || x3 === 0) ? I2.TONGUE : I2.MOUTH);
        }
      } else if (st2 === "listening") {
        put(cx - 1, my2, I2.MOUTH);
        put(cx, my2, I2.MOUTH);
        put(cx - 1, my2 + 1, I2.MOUTH);
        put(cx, my2 + 1, I2.MOUTH);
      } else if (st2 === "thinking") {
        put(cx, my2, I2.MOUTH);
        put(cx + 1, my2, I2.MOUTH);
        put(cx + 2, my2 - 1, I2.MOUTH);
      } else if (st2 === "hot") {
        const pant = Math.sin(t3 * 10) > 0 ? 1 : 0;
        for (let x3 = -2; x3 <= 1; x3++) put(cx + x3, my2, I2.MOUTH);
        put(cx - 2, my2 + 1, I2.MOUTH);
        put(cx + 1, my2 + 1, I2.MOUTH);
        put(cx - 1, my2 + 1, I2.TONGUE);
        put(cx, my2 + 1, I2.TONGUE);
        put(cx - 1, my2 + 2, I2.TONGUE);
        put(cx, my2 + 2, I2.TONGUE);
        if (pant) {
          put(cx - 1, my2 + 3, I2.TONGUE);
          put(cx, my2 + 3, I2.TONGUE);
        }
      } else if (st2 === "cold") {
        const ph = Math.floor(t3 * 12) & 1;
        for (let x3 = -3; x3 <= 2; x3++) put(cx + x3, my2 + (x3 + ph & 1), I2.MOUTH);
      } else if (st2 === "hungry") {
        for (let j2 = 0; j2 <= 2; j2++) for (let x3 = -1; x3 <= 0; x3++) put(cx + x3, my2 + j2, I2.MOUTH);
        put(cx - 2, my2 + 1, I2.MOUTH);
        put(cx + 1, my2 + 1, I2.MOUTH);
        if (t3 % 2 < 1.3) put(cx + 1, my2 + 3, I2.DROPL);
      } else if (st2 === "guests") {
        for (let x3 = -3; x3 <= 2; x3++) put(cx + x3, my2, I2.MOUTH);
        for (let x3 = -2; x3 <= 1; x3++) put(cx + x3, my2 + 1, x3 === -1 || x3 === 0 ? I2.TONGUE : I2.MOUTH);
      } else if (st2 === "thirsty") {
        put(cx - 2, my2 + 1, I2.MOUTH);
        put(cx - 1, my2, I2.MOUTH);
        put(cx, my2, I2.MOUTH);
        put(cx + 1, my2 + 1, I2.MOUTH);
      } else if (st2 === "tv") {
        const ph = t3 % 3.4 / 3.4, chew = ph > 0.3 && ph < 0.75;
        if (chew && Math.floor(t3 * 7) & 1) {
          put(cx - 1, my2, I2.MOUTH);
          put(cx, my2, I2.MOUTH);
          put(cx - 1, my2 + 1, I2.MOUTH);
          put(cx, my2 + 1, I2.MOUTH);
        } else if (chew) {
          put(cx - 2, my2 + 1, I2.MOUTH);
          put(cx - 1, my2 + 1, I2.MOUTH);
          put(cx, my2 + 1, I2.MOUTH);
          put(cx + 1, my2 + 1, I2.MOUTH);
        } else {
          put(cx - 2, my2, I2.MOUTH);
          put(cx - 1, my2 + 1, I2.MOUTH);
          put(cx, my2 + 1, I2.MOUTH);
          put(cx + 1, my2, I2.MOUTH);
        }
      } else {
        put(cx - 2, my2, I2.MOUTH);
        put(cx - 1, my2 + 1, I2.MOUTH);
        put(cx, my2 + 1, I2.MOUTH);
        put(cx + 1, my2, I2.MOUTH);
      }
    }
    if (st2 === "cold") {
      const y0 = Math.round(cy + ry * 0.5);
      for (let y2 = y0; y2 <= y0 + 2; y2++) for (let x3 = 0; x3 < N2; x3++)
        if (solid[y2 * N2 + x3]) put(x3, y2, Math.floor((x3 + (y2 - y0)) / 3) % 2 ? I2.SCARF2 : I2.SCARF);
      for (let y2 = y0 + 3; y2 <= y0 + 7; y2++) for (let x3 = cx + 3; x3 <= cx + 5; x3++) put(x3, y2, (y2 + x3) % 3 ? I2.SCARF : I2.SCARF2);
    }
    if (st2 === "tv") {
      const top2 = Math.round(cy + ry * 0.45) + 1, x0 = Math.round(cx) - 7, W2 = 14, px = [];
      for (let j2 = 0; top2 + j2 <= ground; j2++) {
        const inset = Math.floor(j2 / 4);
        for (let i2 = inset; i2 < W2 - inset; i2++) px.push([x0 + i2, top2 + j2, j2 === 0 ? I2.TUBW : Math.floor((i2 - inset + 1) / 2) & 1 ? I2.TUBW : I2.TUB]);
      }
      const HEAP = ["....##..##....", "..##.####.##..", ".############.", "##############"];
      HEAP.forEach((row, j2) => [...row].forEach((ch, i2) => {
        if (ch === "#") px.push([x0 + i2, top2 - 4 + j2, (i2 * 5 + j2 * 3) % 7 < 2 ? I2.POPD : I2.POP]);
      }));
      sprite(px);
      const k2 = t3 % 2.7 / 2.7;
      if (k2 < 0.3) {
        const kx = x0 + 10, ky = top2 - 6 - Math.sin(k2 / 0.3 * Math.PI) * 6;
        putS(kx, ky, I2.POP);
        putS(kx + 1, ky, I2.POPD);
        putS(kx, ky - 1, I2.POP);
      }
    }
    for (const h2 of H2) if (h2[2]) {
      const px = handPx(h2), key = new Set(px.map(([x3, y2]) => x3 + "," + y2));
      for (const [x3, y2] of px) for (const [ox, oy] of [[1, 0], [-1, 0], [0, 1], [0, -1]])
        if (!key.has(x3 + ox + "," + (y2 + oy))) putS(x3 + ox, y2 + oy, I2.OUT);
      for (const [x3, y2, c2] of px) putS(x3, y2, c2);
    }
    for (const h2 of hearts) {
      const age = t3 - h2.t;
      if (age < 0 || age > 1.3) continue;
      const hx = cx + h2.dx + Math.sin(age * 6 + h2.dx) * 1.5, hy = cy - ry - 2 - age * 16;
      [".#.#.", "#####", "#####", ".###.", "..#.."].forEach((row, j2) => [...row].forEach((ch, i2) => {
        if (ch === "#") put(hx - 2 + i2, hy + j2, age > 1 && bay(i2, j2) > (1.3 - age) * 3 ? I2.G2 : I2.PET);
      }));
    }
    const tipY = top - L2 - 3;
    if (st2 === "idle" || st2 === "speaking") {
      for (let i2 = 0; i2 < 4; i2++) {
        const life = (t3 * 0.16 + i2 / 4) % 1;
        const x3 = cx + Math.sin(i2 * 2.3 + t3 * 0.6) * (17 + i2 * 2), y2 = ground - 4 - life * 44;
        if (life > 0.85 && bay(i2, Math.floor(t3 * 8)) > 0.5) continue;
        putBg(x3, y2, I2.SPK);
        if ((t3 * 2 + i2) % 2 < 0.35) {
          putBg(x3 - 1, y2, I2.G1);
          putBg(x3 + 1, y2, I2.G1);
          putBg(x3, y2 - 1, I2.G1);
          putBg(x3, y2 + 1, I2.G1);
        }
      }
    }
    if (st2 === "listening") {
      for (let k2 = 0; k2 < 3; k2++) {
        const r2 = 30 - (t3 * 13 + k2 * 6) % 18, fade = (30 - r2) / 18;
        for (let a2 = -0.55; a2 <= 0.55; a2 += 0.05) for (const s2 of [-1, 1]) {
          const x3 = cx + s2 * Math.cos(a2) * r2, y2 = cy - 2 + Math.sin(a2) * r2 * 0.9;
          putBg(x3, y2, fade > bay(Math.floor(x3), Math.floor(y2)) ? I2.G0 : I2.G2);
        }
      }
    }
    if (st2 === "thinking") {
      for (let i2 = 0; i2 < 3; i2++) {
        const a2 = t3 * 2.6 + i2 * Math.PI * 2 / 3, x3 = cx + Math.cos(a2) * 13, y2 = tipY + Math.sin(a2) * 3.2;
        if (Math.sin(a2) > 0) {
          putBg(x3, y2, I2.SPK);
          putBg(x3 + 1, y2, I2.SPK);
          putBg(x3, y2 + 1, I2.SPK);
          putBg(x3 + 1, y2 + 1, I2.SPK);
        } else putBg(x3, y2, I2.G1);
      }
    }
    if (st2 === "happy") {
      for (let i2 = 0; i2 < 8; i2++) {
        const ph = (t3 * 0.7 + i2 / 8) % 1, a2 = i2 * 2.4 + 1;
        const x3 = cx + Math.cos(a2) * (12 + ph * 18), y2 = cy - 8 - ph * 22 + Math.sin(a2) * 4;
        if (ph > 0.75 && bay(i2, i2 * 3) > (1 - ph) * 4) continue;
        const c2 = i2 % 3 === 0 ? I2.SPK : I2.PET;
        putBg(x3, y2, c2);
        putBg(x3 + 1, y2, c2);
        if (i2 % 3) {
          putBg(x3, y2 + 1, c2);
          putBg(x3 + 1, y2 + 1, c2);
        }
      }
    }
    if (st2 === "thirsty") {
      const dx = cx + 13, dy = tipY - 1 + Math.round(Math.sin(t3 * 2.5) * 1.2);
      const D2 = ["..#..", ".###.", "#####", "#####", ".###."];
      if (t3 % 1.6 < 1.25) D2.forEach((row, j2) => [...row].forEach((ch, i2) => {
        if (ch === "#") putBg(dx + i2, dy + j2, I2.DROP);
      }));
      if (t3 % 1.6 < 1.25) putBg(dx + 1, dy + 2, I2.DROPL);
    }
    if (st2 === "sleepy") {
      for (let i2 = 0; i2 < 3; i2++) {
        const ph = (t3 * 0.28 + i2 / 3) % 1;
        if (ph > 0.8 && bay(i2, Math.floor(ph * 40)) > 0.5) continue;
        zGlyph(Math.floor(cx + 8 + ph * 14), Math.floor(tipY + 6 - ph * 16), i2 % 2 ? 4 : 5);
      }
    }
    if (st2 === "hungry") {
      const ax = cx + 13, ay = tipY + 1 + Math.round(Math.sin(t3 * 2.2) * 1.3);
      const A3 = ["..g..", ".rrr.", "rrrrr", "rrrrr", ".rrr."];
      A3.forEach((row, j2) => [...row].forEach((ch, i2) => {
        if (ch !== ".") putBg(ax + i2, ay + j2, ch === "g" ? I2.FOODL : I2.FOOD);
      }));
      putBg(ax + 1, ay + 2, I2.SNOW);
      if (rumble) for (const s2 of [-1, 1]) {
        putBg(cx + s2 * (rx + 3), cy + 3, I2.G0);
        putBg(cx + s2 * (rx + 4), cy + 4, I2.G0);
        putBg(cx + s2 * (rx + 3), cy + 5, I2.G0);
      }
    }
    if (st2 === "cold") {
      for (let i2 = 0; i2 < 9; i2++) {
        const x3 = (i2 * 7.3 + Math.sin(t3 * 0.9 + i2) * 2.5 + 64) % 64, y2 = (t3 * 7 + i2 * 11.7) % 64;
        putBg(x3, y2, I2.SNOW);
        if (i2 % 3 === 0) {
          putBg(x3 - 1, y2, I2.G1);
          putBg(x3 + 1, y2, I2.G1);
          putBg(x3, y2 - 1, I2.G1);
          putBg(x3, y2 + 1, I2.G1);
        }
      }
    }
    if (st2 === "hot") {
      const sy = Math.round(cy - 5 + t3 * 4 % 6);
      putBg(cx - rx + 1, sy, I2.SWEAT);
      put(cx - Math.round(rx) + 3, sy, I2.SWEAT);
      put(cx - Math.round(rx) + 3, sy + 1, I2.SWEAT);
      put(cx - Math.round(rx) + 2, sy + 1, I2.SWEAT);
      for (let i2 = 0; i2 < 3; i2++) for (let k2 = 0; k2 < 9; k2++) {
        const y2 = tipY + 2 - k2 - t3 * 6 % 3, x3 = cx - 12 + i2 * 12 + Math.sin(y2 * 0.6 + t3 * 5 + i2) * 1.2;
        if (k2 / 9 < bay(Math.floor(x3), Math.floor(y2)) + 0.3) putBg(x3, y2, k2 < 4 ? I2.G1 : I2.G2);
      }
    }
    if (st2 === "stuffy") {
      for (let y2 = 0; y2 < N2; y2++) for (let x3 = 0; x3 < N2; x3++) {
        const band = Math.sin(y2 * 0.55 + Math.sin(x3 * 0.12 - t3 * 0.9) * 2.2 + t3 * 0.3);
        const gap = Math.sin(x3 * 0.09 + t3 * 1.3 + y2 * 0.3);
        if (band > 0.86 && gap > -0.2 && bay(x3, y2) < 0.55) putBg(x3, y2, I2.HAZE);
      }
      const c2 = t3 % 2.6 / 2.6;
      if (c2 < 0.4) {
        const px = cx - 4 - c2 * 22, py = my2 + 1 - c2 * 6;
        for (const [a2, b2] of [[0, 0], [1, 0], [0, 1], [1, 1], [2, 0], [-1, 1]]) putBg(px + a2, py + b2, I2.CLOUD);
      }
    }
    if (st2 === "music") {
      const NOTE = [".##", ".#.", ".#.", "##.", "##."];
      for (let i2 = 0; i2 < 3; i2++) {
        const ph = (t3 * 0.35 + i2 / 3) % 1;
        if (ph > 0.8 && bay(i2, Math.floor(ph * 30)) > 0.5) continue;
        const nx = cx + (i2 - 1) * 15 + Math.sin(t3 * 2 + i2) * 3, ny = tipY + 6 - ph * 18;
        NOTE.forEach((row, j2) => [...row].forEach((ch, k2) => {
          if (ch === "#") putBg(nx + k2, ny + j2, i2 === 1 ? I2.G0 : I2.SPK);
        }));
      }
    }
    if (st2 === "rain") {
      for (let i2 = 0; i2 < 16; i2++) {
        const x3 = (i2 * 4.1 + 2) % 64, y2 = (t3 * 34 + i2 * 17.3) % 70 - 6;
        if (Math.abs(x3 - cx) < umbR + 1 && y2 > umbY - 7) continue;
        putBg(x3, y2, I2.DROP);
        putBg(x3, y2 + 1, I2.DROPL);
      }
    }
    if (st2 === "guests") {
      const cols = [I2.PET, I2.CONF, I2.UMB2, I2.FOODL, I2.SPK];
      for (let i2 = 0; i2 < 12; i2++) {
        const x3 = (i2 * 5.7 + Math.sin(t3 * 1.5 + i2) * 3 + 64) % 64, y2 = (t3 * 9 + i2 * 9.1) % 64;
        putBg(x3, y2, cols[i2 % 5]);
        if (i2 % 2) putBg(x3 + 1, y2, cols[i2 % 5]);
      }
    }
    if (st2 === "angry") {
      for (const s2 of [-1, 1]) {
        const ph = (t3 * 0.9 + (s2 > 0 ? 0.5 : 0)) % 1;
        if (ph < 0.7) {
          const r2 = 1.6 + ph * 2.4, px = cx + s2 * (rx - 1 + ph * 9), py = cy - ry + 2 - ph * 9;
          for (const [ox, oy, k2] of [[0, 0, 1], [s2 * r2 * 0.9, -r2 * 0.5, 0.7], [-s2 * r2 * 0.7, -r2 * 0.6, 0.6]]) {
            const rr = r2 * k2;
            for (let dy = -rr; dy <= rr; dy++) for (let dx = -rr; dx <= rr; dx++) {
              const q2 = (dx * dx + dy * dy) / (rr * rr), x3 = px + ox + dx, y2 = py + oy + dy;
              if (q2 <= 1 && (ph < 0.45 || bay(Math.floor(x3), Math.floor(y2)) > (ph - 0.45) * 3)) putBg(x3, y2, q2 < 0.4 ? I2.SNOW : I2.CLOUD);
            }
          }
        }
      }
      const big = t3 % 0.8 < 0.4;
      const V2 = big ? ["..#.#..", "..#.#..", "###.###", ".......", "###.###", "..#.#..", "..#.#.."] : [".#.#.", "##.##", ".....", "##.##", ".#.#."];
      const vx = cx + 9 + (big ? 0 : 1), vy = tipY - 3 + (big ? 0 : 1);
      V2.forEach((row, j2) => [...row].forEach((ch, i2) => {
        if (ch === "#") putBg(vx + i2, vy + j2, I2.FOOD);
      }));
    }
    if (st2 === "dizzy") {
      for (let i2 = 0; i2 < 3; i2++) {
        const a2 = t3 * 3.4 + i2 * Math.PI * 2 / 3, x3 = cx + Math.cos(a2) * 13, y2 = cy - ry - 1 + Math.sin(a2) * 2.6;
        const front = Math.sin(a2) > 0, c2 = i2 === 1 ? I2.SPK : I2.UMB2;
        for (const [ox, oy] of [[0, 0], [-1, 0], [1, 0], [0, -1], [0, 1]]) (front ? put : putBg)(x3 + ox, y2 + oy, front ? c2 : I2.G1);
      }
    }
    if (st2 === "error") {
      const C2 = [".####......", "######.###.", "###########", ".#########."];
      const ox = cx - 5 + Math.round(Math.sin(t3 * 0.8) * 1.5), oy = tipY - 4;
      C2.forEach((row, j2) => [...row].forEach((ch, i2) => {
        if (ch === "#") putBg(ox + i2, oy + j2, I2.CLOUD);
      }));
      const r2 = t3 * 1.6 % 1;
      putBg(ox + 3, oy + 5 + r2 * 9, I2.DROP);
      putBg(ox + 7, oy + 5 + (r2 + 0.5) % 1 * 9, I2.DROP);
    }
    if (occasion) drawOccasion(t3, st2, cx, cy, rx, ry, ground, tipY);
  }
  const PARTY = ["...oo...", "...oo...", "...hh...", "...hh...", "..hhhh..", "..hhhh..", ".hhhhhh.", ".hhhhhh.", "hhhhhhhh"];
  const SANTA = [".........ww", ".......RRww", ".....RRRR..", "....RRRRR..", "...RRRRRR..", "..RRRRRRR..", ".RRRRRRRRR.", "WWWWWWWWWWW", "WWWWWWWWWWW"];
  const WITCH = ["......k.....", ".....kk.....", "....kkk.....", "....kkkk....", "...kkkkk....", "...kkkkkk...", "...oooooo...", "..kkkkkkkk..", "kkkkkkkkkkkk"];
  const EAR = [".ww.", "wppw", "wppw", "wppw", "wppw", "wppw", ".ww."];
  const CAKE = ["..F.F.F..", "..c.c.c..", ".IIIIIII.", ".IiIIiII.", ".CCCCCCC.", ".CYYYYYC.", ".CCCCCCC.", "PPPPPPPPP"];
  const TREE = ["....S....", "....T....", "...TTT...", "..TTLTT..", "...TTT...", "..TTTTT..", ".TLTTTLT.", "..TTTTT..", ".TTTTTTT.", "TTLTTTTLT", "....B...."];
  const PUMPKIN = ["....g....", "..OOgOO..", ".OOOOOOO.", ".OeOOOeO.", ".OOOOOOO.", ".OmmmmmO.", "..OOOOO.."];
  const EGG = [".EEE.", "EEEEE", "QQQQQ", "EEEEE", "RRRRR", "EEEEE", ".EEE."];
  const HEART = [".#.#.", "#####", "#####", ".###.", "..#.."];
  function drawOccasion(t3, st2, cx, cy, rx, ry, ground, tipY) {
    const o2 = occasion;
    if (o2 === "christmas") for (let i2 = 0; i2 < 6; i2++) {
      const x3 = (i2 * 11.3 + Math.sin(t3 * 0.7 + i2) * 2 + 64) % 64, y2 = (t3 * 4 + i2 * 13.1) % 64;
      putBg(x3, y2, I2.SNOW);
    }
    if (o2 === "birthday") {
      const cols = [I2.HAT1, I2.HAT2, I2.CONF, I2.FOODL];
      for (let i2 = 0; i2 < 7; i2++) {
        const x3 = (i2 * 9.1 + Math.sin(t3 + i2) * 2 + 64) % 64, y2 = (t3 * 6 + i2 * 9.7) % 64;
        putBg(x3, y2, cols[i2 % 4]);
      }
    }
    if (o2 === "newyear") for (let b2 = 0; b2 < 2; b2++) {
      const ph = (t3 * 0.45 + b2 * 0.5) % 1, seed = Math.floor(t3 * 0.45 + b2 * 0.5) * 7 + b2 * 13;
      const fx = 10 + seed * 17 % 44, fy = 6 + seed * 11 % 12, r2 = ph * 8, c2 = [I2.GOLD, I2.HAT1, I2.CONF, I2.SPK][seed % 4];
      if (ph < 0.15) {
        putBg(fx, ground - (ground - fy) * ph / 0.15, I2.GOLD);
        continue;
      }
      if (ph > 0.8 && bay(b2, seed) > (1 - ph) * 5) continue;
      for (let a2 = 0; a2 < 10; a2++) {
        const ang = a2 * Math.PI / 5;
        putBg(fx + Math.cos(ang) * r2, fy + Math.sin(ang) * r2, c2);
        if (r2 > 3) putBg(fx + Math.cos(ang) * (r2 - 2), fy + Math.sin(ang) * (r2 - 2), I2.G1);
      }
    }
    if (o2 === "halloween") for (let b2 = 0; b2 < 2; b2++) {
      const x3 = (t3 * (5 + b2 * 2) + b2 * 30) % 80 - 8, y2 = 7 + b2 * 6 + Math.sin(t3 * 2 + b2) * 2, up = Math.floor(t3 * 6 + b2) & 1;
      (up ? ["#...#", "##.##", ".###."] : [".###.", "##.##", "#...#"]).forEach((row, j2) => [...row].forEach((ch, i2) => {
        if (ch === "#") putBg(x3 + i2, y2 + j2, I2.BAT);
      }));
    }
    if (o2 === "valentines") for (let i2 = 0; i2 < 4; i2++) {
      const ph = (t3 * 0.3 + i2 / 4) % 1, x3 = cx + (i2 % 2 ? 1 : -1) * (14 + i2 * 2) + Math.sin(t3 * 2 + i2) * 2, y2 = ground - 6 - ph * 40;
      if (ph > 0.8 && bay(i2, Math.floor(ph * 30)) > 0.5) continue;
      HEART.forEach((row, j2) => [...row].forEach((ch, k2) => {
        if (ch === "#") putBg(x3 - 2 + k2, y2 + j2, i2 % 2 ? I2.FOOD : I2.PET);
      }));
    }
    const px0 = Math.round(cx + rx - 2);
    const flick = Math.floor(t3 * 8) & 1;
    if (o2 === "birthday") sprite(art(CAKE, px0, ground + 1 - CAKE.length, (ch, i2) => ({ F: flick + i2 & 1 ? I2.FLAME : I2.FLAME2, c: I2.EGG1, I: I2.ICING, i: I2.SNOW, C: I2.CAKE, Y: I2.HAT2, P: I2.PLATE })[ch]));
    if (o2 === "christmas") sprite(art(TREE, px0, ground + 1 - TREE.length, (ch, i2, j2) => ({
      S: I2.GOLD,
      T: (i2 + j2) % 3 ? I2.TREE : I2.TREED,
      B: I2.CAKED,
      L: [I2.HAT1, I2.GOLD, I2.CONF][(Math.floor(t3 * 2) + i2 + j2) % 3]
    })[ch]));
    if (o2 === "halloween") sprite(art(PUMPKIN, px0, ground + 1 - PUMPKIN.length, (ch, i2) => ({ g: I2.TREED, O: i2 % 2 ? I2.PUMP : I2.PUMPD, e: flick ? I2.FLAME : I2.FLAME2, m: flick ? I2.FLAME2 : I2.FLAME })[ch]));
    if (o2 === "easter") sprite(art(EGG, px0 + 2, ground + 1 - EGG.length, (ch) => ({ E: I2.EGG1, Q: I2.EGG2, R: I2.EGG3 })[ch]));
    if (st2 === "rain") return;
    const headY = (x3) => {
      const u2 = (x3 + 0.5 - cx) / rx;
      return Math.round(cy - ry / 1.06 * Math.sqrt(Math.max(0, 1 - u2 * u2)));
    };
    if (o2 === "birthday" || o2 === "newyear") {
      const hx = Math.round(cx - 11);
      sprite(art(PARTY, hx, headY(hx + 4) + 2 - PARTY.length, (ch, i2, j2) => ch === "o" ? o2 === "newyear" ? I2.SNOW : I2.HAT2 : i2 + j2 >> 1 & 1 ? o2 === "newyear" ? I2.GOLD : I2.HAT1 : o2 === "newyear" ? I2.SANTAW : I2.HAT2));
    }
    if (o2 === "christmas") {
      const hx = Math.round(cx - 12), bob = Math.round(Math.sin(t3 * 2.4));
      sprite(art(SANTA, hx, headY(hx + 5) + 2 - SANTA.length, (ch, i2, j2) => ch === "w" ? j2 + bob >= 0 ? I2.SANTAW : null : ch === "R" ? I2.SANTA : I2.SANTAW));
    }
    if (o2 === "halloween") {
      const hx = Math.round(cx - 13);
      sprite(art(WITCH, hx, headY(hx + 6) + 2 - WITCH.length, (ch, i2) => ch === "o" ? I2.PUMP : i2 % 3 ? I2.WITCH : I2.WITCH2));
    }
    if (o2 === "easter") for (const [ex, ph] of [[cx - 8, 0], [cx + 4, 1.3]]) {
      const tilt = Math.round(Math.sin(t3 * 1.6 + ph));
      sprite(art(EAR, Math.round(ex) + tilt, headY(ex + 2) + 2 - EAR.length, (ch) => ch === "w" ? I2.EAR : I2.EARIN));
    }
  }
  const small = document.createElement("canvas");
  small.width = small.height = N2;
  const sctx = small.getContext("2d"), img = sctx.createImageData(N2, N2);
  function frame(ctx, x3, y2, size, t3, { ring = false, stats = null } = {}) {
    t3 *= SPEED;
    draw(t3);
    const st2 = t3 < dizzyUntil ? "dizzy" : t3 < petUntil ? "happy" : state;
    const pal = palette(st2);
    for (let i2 = 0; i2 < N2 * N2; i2++) {
      const c2 = pal[pix[i2]];
      img.data[i2 * 4] = c2[0];
      img.data[i2 * 4 + 1] = c2[1];
      img.data[i2 * 4 + 2] = c2[2];
      img.data[i2 * 4 + 3] = 255;
    }
    sctx.putImageData(img, 0, 0);
    ctx.imageSmoothingEnabled = false;
    if (!ring) {
      ctx.drawImage(small, x3, y2, size, size);
      return;
    }
    const k2 = size / 466;
    ctx.fillStyle = "#000";
    ctx.beginPath();
    ctx.arc(x3 + size / 2, y2 + size / 2, size / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.drawImage(small, x3 + 9 * k2, y2 + 9 * k2, 448 * k2, 448 * k2);
    const dim = st2 === "asleep" ? 0.45 : st2 === "sleepy" ? 0.6 : 1, vals = stats || STATS[st2];
    const R3 = 219 * k2, cxp = x3 + 233 * k2, cyp = y2 + 233 * k2;
    [225, 315, 45, 135].forEach((mid, si) => {
      for (let s2 = 0; s2 < 10; s2++) {
        const a0 = (mid - 30 + s2 * 6 + 0.9) * Math.PI / 180, a1 = (mid - 30 + (s2 + 1) * 6 - 0.9) * Math.PI / 180;
        const filled = mid === 45 || mid === 135 ? 9 - s2 < Math.round(vals[si] * 10) : s2 < Math.round(vals[si] * 10);
        ctx.beginPath();
        ctx.arc(cxp, cyp, R3, a0, a1);
        ctx.strokeStyle = STAT_COL[si];
        ctx.globalAlpha = (filled ? 1 : 0.16) * dim;
        ctx.lineWidth = 7 * k2;
        ctx.stroke();
      }
    });
    ctx.globalAlpha = dim;
    ctx.fillStyle = "#cfe6c2";
    ctx.textAlign = "center";
    ctx.font = `${20 * k2}px Silkscreen, ui-monospace, monospace`;
    const now = /* @__PURE__ */ new Date();
    ctx.fillText(`${now.getHours() % 12 || 12}:${String(now.getMinutes()).padStart(2, "0")}`, cxp, y2 + 48 * k2);
    const label = st2 === "dizzy" ? STATES.dizzy.status : t3 < petUntil ? "\u2665" : STATES[state].status || (occasion && st2 !== "asleep" ? OCCASIONS[occasion].status : "");
    if (label) {
      ctx.font = `${13 * k2}px Silkscreen, ui-monospace, monospace`;
      ctx.fillStyle = STATES[st2].hue;
      ctx.fillText(label, cxp, y2 + 436 * k2);
    }
    ctx.globalAlpha = 1;
  }
  return {
    STATES,
    STAT_COL,
    OCCASIONS,
    frame,
    get state() {
      return state;
    },
    set state(v2) {
      if (STATES[v2] && v2 !== state) {
        state = v2;
        petUntil = -1;
      }
    },
    set stage(v2) {
      stage = Math.max(0, Math.min(3, v2 | 0));
    },
    get occasion() {
      return occasion;
    },
    set occasion(v2) {
      occasion = OCCASIONS[v2] ? v2 : "";
    },
    // a tap: a heart floats up; `pet` also shows the happy face for a moment
    heart(t3) {
      t3 *= SPEED;
      hearts = hearts.filter((h2) => t3 - h2.t < 1.5);
      hearts.push({ t: t3, dx: Math.round((Math.random() - 0.5) * 16) });
    },
    pet(t3) {
      petUntil = t3 * SPEED + 2.4;
    },
    // shaken: dizzy for 4 engine seconds after the last shake (about 6.5 s real)
    shake(t3) {
      dizzyUntil = t3 * SPEED + 4;
      petUntil = -1;
    }
  };
}
function shakeDetector(onShake) {
  let hits = [];
  return (e2) => {
    let m2;
    const a2 = e2.acceleration;
    if (a2 && a2.x != null) m2 = Math.hypot(a2.x, a2.y, a2.z);
    else {
      const g2 = e2.accelerationIncludingGravity;
      if (!g2 || g2.x == null) return;
      m2 = Math.abs(Math.hypot(g2.x, g2.y, g2.z) - 9.81);
    }
    if (m2 < 12) return;
    const now = performance.now();
    hits = hits.filter((h2) => now - h2 < 1e3);
    hits.push(now);
    if (hits.length >= 4 && now - hits[0] > 250) {
      hits = [];
      onShake();
    }
  };
}

// www/sky.js
var SKY = {
  // [day, night] colours top and bottom, then cloud cover and the effects
  sunny: { top: [[0.16, 0.45, 0.9], [0.03, 0.06, 0.16]], bot: [[0.66, 0.84, 0.99], [0.1, 0.14, 0.28]], cover: 0.2, dark: 0, speed: 0.03, sun: 1 },
  partly: { top: [[0.3, 0.56, 0.9], [0.03, 0.06, 0.16]], bot: [[0.78, 0.87, 0.96], [0.1, 0.14, 0.28]], cover: 0.45, dark: 0.05, speed: 0.01, sun: 0.75 },
  cloudy: { top: [[0.3, 0.48, 0.78], [0.05, 0.07, 0.13]], bot: [[0.74, 0.83, 0.94], [0.12, 0.14, 0.2]], cover: 0.74, dark: 0.12, speed: 8e-3, sun: 0.15 },
  rain: { top: [[0.22, 0.3, 0.42], [0.04, 0.05, 0.1]], bot: [[0.45, 0.53, 0.64], [0.09, 0.11, 0.16]], cover: 0.9, dark: 0.4, speed: 0.014, fog: 0.1, rain: 1, wind: 0.25 },
  storm: { top: [[0.07, 0.08, 0.13], [0.02, 0.03, 0.07]], bot: [[0.2, 0.22, 0.3], [0.06, 0.07, 0.11]], cover: 0.97, dark: 0.75, speed: 0.02, rain: 1.5, storm: 1, wind: 0.35 },
  fog: { top: [[0.78, 0.81, 0.85], [0.1, 0.11, 0.15]], bot: [[0.9, 0.91, 0.92], [0.16, 0.17, 0.21]], cover: 0.35, dark: 0, speed: 4e-3, sun: 0.35, fog: 1 },
  windy: { top: [[0.28, 0.52, 0.86], [0.03, 0.06, 0.16]], bot: [[0.74, 0.84, 0.95], [0.1, 0.14, 0.28]], cover: 0.5, dark: 0.06, speed: 0.05, sun: 0.6, wind: 1 },
  cold: { top: [[0.5, 0.64, 0.84], [0.03, 0.06, 0.14]], bot: [[0.84, 0.89, 0.95], [0.1, 0.13, 0.24]], cover: 0.4, dark: 0.08, speed: 0.01, sun: 0.45, cold: 1 },
  frost: { top: [[0.4, 0.6, 0.88], [0.03, 0.06, 0.14]], bot: [[0.86, 0.92, 0.98], [0.1, 0.13, 0.24]], cover: 0.08, dark: 0, speed: 0.01, sun: 0.7, fog: 0.15, cold: 0.6, frost: 1 },
  heat: { top: [[0.3, 0.52, 0.86], [0.05, 0.06, 0.16]], bot: [[1, 0.84, 0.62], [0.3, 0.18, 0.16]], cover: 0.06, dark: 0, speed: 0.012, sun: 1, wind: 0.2, heat: 1 },
  smoke: { top: [[0.5, 0.4, 0.32], [0.08, 0.05, 0.04]], bot: [[0.88, 0.62, 0.38], [0.22, 0.12, 0.07]], cover: 0.3, dark: 0.15, speed: 8e-3, smoke: 1 }
};
var KEYS = ["cover", "dark", "speed", "sun", "fog", "rain", "storm", "wind", "cold", "frost", "heat", "smoke"];
var skyIsDark = (mode, night) => !!night || ["rain", "storm", "smoke"].includes(mode);
var VS = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
var FS = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 R;uniform float t,cover,dark,speed,sun,fog,night,flash,wind,heat,smoke;uniform vec3 top,bot;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<6;i++){v+=a*n(p);p=m*p;a*=.5;}return v;}
void main(){vec2 uv=gl_FragCoord.xy/R;uv.x+=heat*sin(uv.y*38.+t*3.2)*.005*smoothstep(.55,0.,uv.y);float A=R.x/R.y;vec2 q=vec2(uv.x*A,uv.y);
 vec3 col=mix(bot,top,smoothstep(0.,1.,uv.y));
 vec2 sp=vec2(A*.64,.86);float sd=length(q-sp);
 if(night>.5){vec2 g=floor(q*140.);float s=h(g);float tw=.6+.4*sin(t*2.+s*40.);col+=vec3(1.)*step(.996,s)*tw*(1.-cover*.9);
  col+=vec3(.95,.93,.85)*smoothstep(.075,.07,sd)*(1.-cover*.7)+vec3(.25,.28,.4)*exp(-sd*7.)*(1.-cover*.6);}
 float pulse=1.+.1*sin(t*1.1)+.05*sin(t*2.7);
 if(night<.5)col+=sun*(vec3(1.,.95,.8)*smoothstep(.07,.05,sd)*.9+vec3(1.,.86,.6)*exp(-sd*4.5)*.4*pulse);
 float dr=t*speed*(1.+wind*2.);
 vec2 cp=q*vec2(1.05,1.6)+vec2(dr,0.);vec2 wp=cp+fbm(cp*.5+t*.01)*.6;float c1=fbm(wp);
 float cl=fbm(wp+vec2(.04,.09));float hl=clamp((c1-cl)*10.,-1.,1.);
 float c2=fbm(q*vec2(2.2,3.)+vec2(dr*1.7,.3));
 float th=1.-cover;float d1=smoothstep(th-.06,th+.2,c1);float d2=smoothstep(th,th+.3,c2)*.6;
 float dens=clamp(d1+d2*(1.-d1),0.,1.);
 vec3 lit=night>.5?vec3(.24,.27,.36):vec3(1.,1.,.99);vec3 shade=night>.5?vec3(.07,.08,.12):vec3(.46,.5,.6);
 float L=clamp(.58-dark*.9+hl*1.05*(1.-dark*.85)-(c1-th)*.6,0.,1.);
 vec3 cc=mix(shade,lit,L);
 cc+=lit*smoothstep(.25,.9,hl)*.22*(1.-dark);
 if(night<.5)cc+=sun*vec3(1.,.9,.7)*exp(-sd*2.5)*.3*(1.-dark);
 col=mix(col,cc,dens*.95);
 if(night<.5)col+=sun*vec3(1.,.9,.7)*exp(-sd*2.2)*.12*(1.-dens*.7)*(.8+.2*sin(t*.6));
 col+=heat*(vec3(1.,.82,.55)*exp(-sd*1.8)*.28+vec3(1.,.75,.45)*smoothstep(.45,0.,uv.y)*.12);
 float sh=fbm(vec2(q.x*.9+t*.015,q.y*2.2-t*.006));
 col=mix(col,night>.5?vec3(.2,.11,.06):vec3(.80,.55,.33),smoke*clamp(.45+sh*.55,0.,1.));
 col+=smoke*(1.-night)*vec3(1.,.32,.08)*smoothstep(.06,.045,sd)*.85;
 float fb=fbm(vec2(q.x*1.2+t*.02,q.y*5.));col=mix(col,night>.5?vec3(.2,.21,.26):vec3(.93,.93,.94),fog*clamp(.35+fb*.7-uv.y*.35,0.,1.));
 col+=flash*vec3(.55,.6,.75)*(.4+dens);
 gl_FragColor=vec4(col,1.);}`;
var lerp = (a2, b2, k2) => a2 + (b2 - a2) * k2;
var R2 = Math.random;
function makeBolt() {
  const out = [];
  function seg(x3, y2, len, ang, depth, w2) {
    const pts = [[x3, y2]];
    let cx = x3, cy = y2;
    const steps = 10 + Math.floor(R2() * 6);
    for (let i2 = 0; i2 < steps; i2++) {
      ang += (R2() - 0.5) * 0.9;
      cx += Math.sin(ang) * len / steps * 0.6;
      cy += Math.cos(ang) * len / steps;
      pts.push([cx, cy]);
      if (depth < 2 && R2() < 0.18) out.push(...seg(cx, cy, len * 0.45, ang + (R2() < 0.5 ? -0.7 : 0.7), depth + 1, w2 * 0.55));
    }
    return [{ pts, w: w2 }];
  }
  out.unshift(...seg(0.15 + R2() * 0.7, -0.02, 0.62 + R2() * 0.25, (R2() - 0.5) * 0.4, 0, 1));
  return { paths: out, a: 1 };
}
var MeridianSky = class extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = `<style>:host{position:absolute;inset:0;display:block;overflow:hidden;z-index:-1;pointer-events:none}
      canvas{position:absolute;inset:0;width:100%;height:100%;display:block}.sky{filter:blur(2px);transform:scale(1.02)}
      .flash{position:absolute;inset:0;background:#eef3ff;opacity:0}</style>
      <canvas class="sky"></canvas><canvas class="fx"></canvas><div class="flash"></div>`;
    this._sky = root.querySelector(".sky");
    this._fx = root.querySelector(".fx");
    this._flash = root.querySelector(".flash");
    this._mode = "cloudy";
    this._night = false;
    this._cur = null;
    this._flashV = 0;
    this._nextBolt = 2;
    this._bolt = null;
    this.hit = ".mf-tile, .mf-hours";
    this._rects = [];
    this._rectsAt = -1;
    this._spl = [];
    this._drips = [];
  }
  set mode(m2) {
    this._mode = SKY[m2] ? m2 : "cloudy";
  }
  get mode() {
    return this._mode;
  }
  set night(v2) {
    this._night = !!v2;
  }
  get night() {
    return this._night;
  }
  connectedCallback() {
    this._ro = new ResizeObserver(() => this._size());
    this._ro.observe(this);
    this._vis = () => {
      if (!document.hidden) this._loop();
    };
    document.addEventListener("visibilitychange", this._vis);
    this._t0 = performance.now();
    this._last = this._t0;
    this._loop();
  }
  disconnectedCallback() {
    cancelAnimationFrame(this._raf);
    this._raf = null;
    if (this._ro) this._ro.disconnect();
    document.removeEventListener("visibilitychange", this._vis);
  }
  _size() {
    const W2 = Math.round(this.clientWidth), H2 = Math.round(this.clientHeight);
    if (!W2 || !H2 || W2 === this._W && H2 === this._H) return;
    this._W = W2;
    this._H = H2;
    this._s = W2 / 1280;
    if (!this._gl) this._initGL();
    if (this._gl) {
      this._sky.width = Math.max(1, W2 / 3 | 0);
      this._sky.height = Math.max(1, H2 / 3 | 0);
      this._gl.viewport(0, 0, this._sky.width, this._sky.height);
    }
    this._fx.width = W2;
    this._fx.height = H2;
    this._g = this._fx.getContext("2d");
    this._particles();
  }
  _initGL() {
    const gl = this._sky.getContext("webgl", { antialias: false });
    if (!gl) return;
    const sh = (t3, s2) => {
      const o2 = gl.createShader(t3);
      gl.shaderSource(o2, s2);
      gl.compileShader(o2);
      return o2;
    };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    this._U = {};
    for (const k2 of ["R", "t", "night", "flash", "top", "bot", ...KEYS]) this._U[k2] = gl.getUniformLocation(pr, k2);
    this._gl = gl;
  }
  // everything on the 2D canvas, sized to the screen; the mist and frost are painted once
  _particles() {
    const W2 = this._W, H2 = this._H, s2 = this._s;
    this._streaks = [...Array(Math.round(300 * s2))].map(() => ({ x: R2() * W2 * 1.15, y: R2() * H2, l: (28 + R2() * 34) * s2, v: (900 + R2() * 700) * s2, a: 0.32 + R2() * 0.4, h: R2() < 0.4 }));
    this._beads = [...Array(Math.round(150 * s2))].map(() => ({ x: R2() * W2, y: R2() * H2, r: (1.5 + R2() * R2() * 5) * s2, v: 0 }));
    this._gusts = [...Array(24)].map(() => ({ x: R2() * W2, y: R2() * H2, l: (120 + R2() * 260) * s2, v: (500 + R2() * 500) * s2, a: 0.1 + R2() * 0.18 }));
    this._ash = [...Array(Math.round(70 * s2 + 10))].map(() => ({ x: R2() * W2, y: R2() * H2, r: (0.8 + R2() * 1.8) * s2, vx: (8 + R2() * 14) * s2, vy: (4 + R2() * 8) * s2, p: R2() * 6 }));
    this._mist = null;
    this._frost = null;
    this._spl = [];
    this._drips = [];
    this._rectsAt = -1;
  }
  // where the tiles are, relative to the sky, measured every half second (they move with the layout)
  _tiles(t3) {
    if (t3 - this._rectsAt < 0.5) return this._rects;
    this._rectsAt = t3;
    const host = this.getBoundingClientRect(), par = this.parentNode;
    this._rects = !par || !this.hit ? [] : [...par.querySelectorAll(this.hit)].map((el) => {
      const r2 = el.getBoundingClientRect(), rad = Math.min(r2.height / 2, parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0);
      return { l: r2.left - host.left, t: r2.top - host.top, r: r2.right - host.left, b: r2.bottom - host.top, rad, next: R2() * 1.5 };
    }).filter((r2) => r2.r - r2.l > 20 && r2.b - r2.t > 10);
    return this._rects;
  }
  // a drop landing: a little crown and a few droplets thrown up and out
  _splash(x3, y2, big) {
    if (this._spl.length > 120) return;
    const s2 = this._s, n2 = big ? 4 : 2 + (R2() < 0.4 ? 1 : 0);
    this._spl.push({ crown: 1, x: x3, y: y2, w: (big ? 14 : 9) * s2, life: 0, max: 0.28 });
    for (let i2 = 0; i2 < n2; i2++) {
      const dir = R2() < 0.5 ? -1 : 1;
      this._spl.push({ x: x3, y: y2 - 1, vx: dir * (40 + R2() * 120) * s2, vy: -(110 + R2() * (big ? 220 : 150)) * s2, r: (1.1 + R2() * 1.3) * s2, life: 0, max: 0.45 + R2() * 0.25 });
    }
  }
  _paintMist() {
    const W2 = this._W, H2 = this._H, s2 = this._s, c2 = document.createElement("canvas");
    c2.width = W2;
    c2.height = H2;
    const m2 = c2.getContext("2d");
    const gr = m2.createRadialGradient(W2 / 2, H2 / 2, Math.min(W2, H2) * 0.32, W2 / 2, H2 / 2, Math.hypot(W2, H2) * 0.55);
    gr.addColorStop(0, "rgba(235,242,250,0)");
    gr.addColorStop(1, "rgba(235,242,250,.62)");
    m2.fillStyle = gr;
    m2.fillRect(0, 0, W2, H2);
    for (let i2 = 0; i2 < 260; i2++) {
      const x3 = R2() * W2, y2 = R2() * H2, e2 = Math.min(x3, W2 - x3, y2, H2 - y2) / Math.min(W2, H2);
      if (e2 > 0.22) continue;
      const r2 = (6 + R2() * 26) * s2, g2 = m2.createRadialGradient(x3, y2, 0, x3, y2, r2);
      g2.addColorStop(0, `rgba(245,249,255,${0.25 * (1 - e2 / 0.22)})`);
      g2.addColorStop(1, "rgba(245,249,255,0)");
      m2.fillStyle = g2;
      m2.beginPath();
      m2.arc(x3, y2, r2, 0, 7);
      m2.fill();
    }
    return c2;
  }
  _paintFrost() {
    const W2 = this._W, H2 = this._H, s2 = this._s, c2 = document.createElement("canvas");
    c2.width = W2;
    c2.height = H2;
    const f2 = c2.getContext("2d");
    f2.lineCap = "round";
    const sparks = [], B2 = [[], [], [], []];
    const fg = f2.createRadialGradient(W2 / 2, H2 / 2, Math.min(W2, H2) * 0.38, W2 / 2, H2 / 2, Math.hypot(W2, H2) * 0.55);
    fg.addColorStop(0, "rgba(240,247,255,0)");
    fg.addColorStop(1, "rgba(240,247,255,.5)");
    f2.fillStyle = fg;
    f2.fillRect(0, 0, W2, H2);
    function arm(x3, y2, a2, len, w2, d2) {
      const n2 = 8 + Math.floor(R2() * 6);
      for (let i2 = 0; i2 < n2; i2++) {
        const nx = x3 + Math.cos(a2) * len / n2, ny = y2 + Math.sin(a2) * len / n2;
        B2[d2].push(x3, y2, nx, ny);
        if (d2 < 2) {
          for (const sgn of [-1, 1]) if (R2() < 0.5) {
            const bl = len * (0.2 + R2() * 0.18) * (1 - i2 / n2);
            if (bl > 4 * s2) arm(nx, ny, a2 + sgn * (1 + R2() * 0.25), bl, w2 * 0.7, d2 + 1);
          }
        }
        if (d2 < 2 && R2() < 0.05) sparks.push([nx, ny, R2() * 6]);
        x3 = nx;
        y2 = ny;
        a2 += (R2() - 0.5) * 0.25;
      }
    }
    for (const [cx, cy, ca] of [[0, 0, 0.8], [W2, 0, Math.PI - 0.8], [0, H2, -0.8], [W2, H2, Math.PI + 0.8]])
      for (let i2 = 0; i2 < 9; i2++) arm(cx + (R2() - 0.5) * 60 * s2, cy + (R2() - 0.5) * 60 * s2, ca + (R2() - 0.5) * 1.4, (120 + R2() * 170) * s2, 1, 0);
    for (let i2 = 0; i2 < 26; i2++) {
      const side = i2 % 4, u2 = R2();
      const [x3, y2, a2] = side === 0 ? [u2 * W2, 0, Math.PI / 2] : side === 1 ? [u2 * W2, H2, -Math.PI / 2] : side === 2 ? [0, u2 * H2, 0] : [W2, u2 * H2, Math.PI];
      arm(x3, y2, a2 + (R2() - 0.5) * 0.9, (40 + R2() * 90) * s2, 0.8, 1);
    }
    B2.forEach((L2, d2) => {
      f2.strokeStyle = `rgba(250,253,255,${[0.6, 0.45, 0.32, 0.25][d2]})`;
      f2.lineWidth = Math.max(0.6, [1.8, 1.2, 0.8, 0.6][d2] * s2);
      f2.beginPath();
      for (let i2 = 0; i2 < L2.length; i2 += 4) {
        f2.moveTo(L2[i2], L2[i2 + 1]);
        f2.lineTo(L2[i2 + 2], L2[i2 + 3]);
      }
      f2.stroke();
    });
    this._sparks = sparks;
    return c2;
  }
  _target() {
    const p2 = SKY[this._mode], n2 = this._night ? 1 : 0, o2 = { top: p2.top[n2], bot: p2.bot[n2], night: n2 };
    for (const k2 of KEYS) o2[k2] = p2[k2] || 0;
    if (n2) {
      o2.sun = 0;
      o2.heat = 0;
    }
    return o2;
  }
  _loop() {
    if (this._raf || !this.isConnected) return;
    const step = (now) => {
      this._raf = null;
      if (!this.isConnected || document.hidden) return;
      this._raf = requestAnimationFrame(step);
      if (now - this._last < 30) return;
      const dt2 = Math.min(0.1, (now - this._last) / 1e3);
      this._last = now;
      this._draw((now - this._t0) / 1e3, dt2);
    };
    this._raf = requestAnimationFrame(step);
  }
  _draw(t3, dt2) {
    if (!this._W) this._size();
    if (!this._W) return;
    const tg = this._target();
    if (!this._cur) this._cur = JSON.parse(JSON.stringify(tg));
    const cur = this._cur, k2 = 1 - Math.pow(0.02, dt2);
    for (const key of KEYS) cur[key] = lerp(cur[key], tg[key], k2);
    for (const key of ["top", "bot"]) cur[key] = cur[key].map((v2, i2) => lerp(v2, tg[key][i2], k2));
    cur.night = tg.night;
    if (cur.storm > 0.5) {
      this._nextBolt -= dt2;
      if (this._nextBolt <= 0) {
        this._bolt = makeBolt();
        this._flashV = 1;
        this._nextBolt = 3.5 + R2() * 6;
        setTimeout(() => {
          if (this._bolt) this._bolt.a = 0.25;
        }, 90);
        setTimeout(() => {
          if (this._bolt) this._bolt.a = 1;
          this._flashV = 0.8;
        }, 170);
      }
    }
    this._flashV *= Math.pow(4e-3, dt2);
    if (this._bolt) {
      this._bolt.a *= Math.pow(0.02, dt2);
      if (this._bolt.a < 0.02) this._bolt = null;
    }
    const gl = this._gl, U2 = this._U;
    if (gl) {
      gl.uniform2f(U2.R, this._sky.width, this._sky.height);
      gl.uniform1f(U2.t, t3);
      for (const key of KEYS) if (U2[key]) gl.uniform1f(U2[key], cur[key]);
      gl.uniform1f(U2.night, cur.night);
      gl.uniform1f(U2.flash, this._flashV);
      gl.uniform3fv(U2.top, cur.top);
      gl.uniform3fv(U2.bot, cur.bot);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    this._flash.style.opacity = (this._flashV * 0.35).toFixed(3);
    this._fx2d(cur, t3, dt2);
  }
  _fx2d(cur, t3, dt2) {
    const g2 = this._g, W2 = this._W, H2 = this._H, s2 = this._s;
    g2.clearRect(0, 0, W2, H2);
    if (cur.cold > 0.02) {
      this._mist = this._mist || this._paintMist();
      g2.globalAlpha = Math.min(1, cur.cold) * (0.8 + 0.2 * Math.sin(t3 * 0.5));
      g2.drawImage(this._mist, 0, 0);
      g2.globalAlpha = 1;
    }
    if (cur.frost > 0.02) {
      this._frost = this._frost || this._paintFrost();
      g2.globalAlpha = Math.min(1, cur.frost);
      g2.drawImage(this._frost, 0, 0);
      g2.globalAlpha = 1;
      if (!cur.night) for (const [x3, y2, p2] of this._sparks) {
        const a2 = Math.max(0, Math.sin(t3 * 1.7 + p2 * 5)) ** 8 * cur.frost;
        if (a2 < 0.05) continue;
        g2.fillStyle = `rgba(255,255,255,${a2.toFixed(3)})`;
        g2.beginPath();
        g2.arc(x3, y2, 2.2 * s2, 0, 7);
        g2.fill();
        g2.fillRect(x3 - 7 * s2 * a2, y2 - 0.5, 14 * s2 * a2, 1);
        g2.fillRect(x3 - 0.5, y2 - 7 * s2 * a2, 1, 14 * s2 * a2);
      }
    }
    if (cur.smoke > 0.2) for (const m2 of this._ash) {
      m2.x += m2.vx * dt2;
      m2.y += m2.vy * dt2 + Math.sin(t3 + m2.p) * 3 * dt2 * s2;
      if (m2.x > W2 + 5) {
        m2.x = -5;
        m2.y = R2() * H2;
      }
      if (m2.y > H2 + 5) m2.y = -5;
      g2.fillStyle = `rgba(70,55,45,${(0.35 * cur.smoke).toFixed(3)})`;
      g2.beginPath();
      g2.arc(m2.x, m2.y, m2.r, 0, 7);
      g2.fill();
    }
    if (cur.rain > 0.02) {
      const n2 = Math.floor(this._streaks.length * Math.min(1, cur.rain / 1.5)), sl = 0.18 + cur.wind * 0.3;
      const rects = this._tiles(t3), ra = Math.min(1, cur.rain), col = cur.night ? "190,205,235" : "236,242,252";
      g2.lineCap = "round";
      for (let i2 = 0; i2 < n2; i2++) {
        const d2 = this._streaks[i2], py = d2.y;
        d2.y += d2.v * dt2;
        d2.x -= d2.v * dt2 * sl;
        if (d2.h) for (const r2 of rects) {
          if (py <= r2.t && d2.y > r2.t && d2.x > r2.l + r2.rad * 0.5 && d2.x < r2.r - r2.rad * 0.5) {
            this._splash(d2.x, r2.t, d2.l > 50 * s2);
            d2.y = -30 - R2() * 40;
            d2.x = R2() * W2 * 1.15;
            break;
          }
        }
        if (d2.y > H2 + 20) {
          d2.y = -30;
          d2.x = R2() * W2 * 1.15;
        }
        if (d2.x < -40) d2.x += W2 * 1.15;
        const x22 = d2.x + d2.l * sl, y2 = d2.y - d2.l, a2 = d2.a * ra;
        g2.lineWidth = 2.6 * s2 + 1.4;
        g2.strokeStyle = `rgba(20,32,55,${(a2 * 0.22).toFixed(3)})`;
        g2.beginPath();
        g2.moveTo(d2.x, d2.y);
        g2.lineTo(x22, y2);
        g2.stroke();
        g2.lineWidth = 2.2 * s2 + 0.6;
        g2.strokeStyle = `rgba(${col},${a2.toFixed(3)})`;
        g2.beginPath();
        g2.moveTo(d2.x, d2.y);
        g2.lineTo(x22, y2);
        g2.stroke();
      }
      for (const r2 of rects) {
        r2.next -= dt2 * ra;
        if (r2.next <= 0 && this._drips.length < 24) {
          r2.next = (0.5 + R2() * 1.4) / Math.max(0.6, cur.rain);
          this._drips.push({ x: r2.l + r2.rad + R2() * (r2.r - r2.l - 2 * r2.rad), y: r2.b, from: r2, hang: 0.45 + R2() * 0.6, vy: 0, r: (3 + R2() * 2) * s2 });
        }
      }
      for (let i2 = this._drips.length - 1; i2 >= 0; i2--) {
        const q2 = this._drips[i2];
        if (q2.hang > 0) {
          q2.hang -= dt2;
        } else {
          const py = q2.y;
          q2.vy += 1400 * s2 * dt2;
          q2.y += q2.vy * dt2;
          let gone = q2.y > H2 + 10;
          for (const r2 of rects) if (r2 !== q2.from && py <= r2.t && q2.y > r2.t && q2.x > r2.l && q2.x < r2.r) {
            this._splash(q2.x, r2.t, false);
            gone = true;
            break;
          }
          if (gone) {
            this._drips.splice(i2, 1);
            continue;
          }
        }
        const grow = q2.hang > 0 ? Math.min(1, 1.2 - q2.hang) : 1, rr = q2.r * (0.55 + 0.45 * grow), stretch = q2.hang > 0 ? 1.25 : 1 + Math.min(1.6, q2.vy / (600 * s2));
        g2.fillStyle = `rgba(20,32,55,${(0.3 * ra).toFixed(3)})`;
        g2.beginPath();
        g2.ellipse(q2.x, q2.y + rr * 0.2, rr + 1, (rr + 1) * stretch, 0, 0, 7);
        g2.fill();
        g2.fillStyle = `rgba(${col},${(0.9 * ra).toFixed(3)})`;
        g2.beginPath();
        g2.ellipse(q2.x, q2.y, rr, rr * stretch, 0, 0, 7);
        g2.fill();
      }
      const al = Math.min(1, cur.rain), nb = Math.floor(this._beads.length * al);
      for (let i2 = 0; i2 < nb; i2++) {
        const b2 = this._beads[i2];
        if (b2.v === 0 && b2.r > 4 * s2 && R2() < dt2 * 0.08) b2.v = (60 + R2() * 120) * s2;
        if (b2.v > 0) {
          b2.y += b2.v * dt2;
          g2.strokeStyle = "rgba(220,230,245,.12)";
          g2.lineWidth = b2.r * 0.8;
          g2.beginPath();
          g2.moveTo(b2.x, b2.y - b2.r * 6);
          g2.lineTo(b2.x, b2.y);
          g2.stroke();
        }
        if (b2.y > H2 + 10) {
          b2.y = R2() * H2 * 0.6;
          b2.x = R2() * W2;
          b2.v = 0;
          b2.r = (1.5 + R2() * R2() * 5) * s2;
        }
        const gr = g2.createRadialGradient(b2.x - b2.r * 0.3, b2.y - b2.r * 0.3, 0, b2.x, b2.y, b2.r);
        gr.addColorStop(0, `rgba(255,255,255,${0.75 * al})`);
        gr.addColorStop(0.45, `rgba(200,215,235,${0.25 * al})`);
        gr.addColorStop(1, `rgba(20,30,50,${0.35 * al})`);
        g2.fillStyle = gr;
        g2.beginPath();
        g2.arc(b2.x, b2.y, b2.r, 0, 7);
        g2.fill();
      }
    }
    if (this._spl.length) {
      const col = cur.night ? "200,212,238" : "240,245,255";
      for (let i2 = this._spl.length - 1; i2 >= 0; i2--) {
        const p2 = this._spl[i2];
        p2.life += dt2;
        if (p2.life >= p2.max) {
          this._spl.splice(i2, 1);
          continue;
        }
        const f2 = 1 - p2.life / p2.max;
        if (p2.crown) {
          const w2 = p2.w * (0.4 + 0.9 * (1 - f2));
          g2.lineWidth = 1.6 * s2 + 0.4;
          g2.strokeStyle = `rgba(${col},${(0.85 * f2).toFixed(3)})`;
          g2.beginPath();
          g2.ellipse(p2.x, p2.y, w2, w2 * 0.32, 0, Math.PI, 2 * Math.PI);
          g2.stroke();
          continue;
        }
        p2.vy += 900 * s2 * dt2;
        p2.x += p2.vx * dt2;
        p2.y += p2.vy * dt2;
        g2.fillStyle = `rgba(20,32,55,${(0.25 * f2).toFixed(3)})`;
        g2.beginPath();
        g2.arc(p2.x, p2.y, p2.r + 0.9, 0, 7);
        g2.fill();
        g2.fillStyle = `rgba(${col},${(0.95 * f2).toFixed(3)})`;
        g2.beginPath();
        g2.arc(p2.x, p2.y, p2.r, 0, 7);
        g2.fill();
      }
    }
    if (cur.wind > 0.4) {
      g2.lineWidth = 2 * s2;
      for (const w2 of this._gusts) {
        w2.x += w2.v * dt2 * cur.wind;
        if (w2.x > W2 + 200) {
          w2.x = -w2.l;
          w2.y = R2() * H2;
        }
        const gr = g2.createLinearGradient(w2.x, 0, w2.x + w2.l, 0);
        gr.addColorStop(0, "rgba(255,255,255,0)");
        gr.addColorStop(0.5, `rgba(255,255,255,${(w2.a * (cur.wind - 0.4)).toFixed(3)})`);
        gr.addColorStop(1, "rgba(255,255,255,0)");
        g2.strokeStyle = gr;
        g2.beginPath();
        g2.moveTo(w2.x, w2.y);
        g2.quadraticCurveTo(w2.x + w2.l / 2, w2.y - 10 * s2, w2.x + w2.l, w2.y);
        g2.stroke();
      }
    }
    const bolt = this._bolt;
    if (bolt && bolt.a > 0) {
      g2.save();
      g2.lineCap = "round";
      g2.lineJoin = "round";
      for (const [blur, lw, col] of [[28, 9, "rgba(170,185,255,"], [10, 4, "rgba(220,228,255,"], [0, 1.8, "rgba(255,255,255,"]]) {
        g2.shadowBlur = blur * s2;
        g2.shadowColor = "rgba(180,195,255,.9)";
        for (const br of bolt.paths) {
          g2.lineWidth = lw * s2 * br.w;
          g2.strokeStyle = col + (bolt.a * br.w).toFixed(3) + ")";
          g2.beginPath();
          br.pts.forEach(([x3, y2], i2) => i2 ? g2.lineTo(x3 * W2, y2 * H2) : g2.moveTo(x3 * W2, y2 * H2));
          g2.stroke();
        }
      }
      g2.restore();
    }
  }
};
if (!customElements.get("meridian-sky")) customElements.define("meridian-sky", MeridianSky);

// www/wx-openmeteo.js
var WMO = (c2) => c2 === 0 ? "sunny" : c2 <= 2 ? "partlycloudy" : c2 === 3 ? "cloudy" : c2 <= 48 ? "fog" : [65, 82].includes(c2) ? "pouring" : [66, 67].includes(c2) ? "snowy-rainy" : c2 >= 71 && c2 <= 77 || c2 === 85 || c2 === 86 ? "snowy" : c2 >= 95 ? "lightning-rainy" : c2 >= 51 ? "rainy" : "cloudy";
var DESC = {
  sunny: "sunny",
  partlycloudy: "partly_cloudy",
  cloudy: "cloudy",
  fog: "fog",
  rainy: "shower",
  pouring: "rain",
  "lightning-rainy": "storm",
  snowy: "snow",
  "snowy-rainy": "snow"
};
var SHORT = {
  sunny: "Sunny",
  partlycloudy: "Partly cloudy",
  cloudy: "Cloudy",
  fog: "Fog",
  rainy: "Showers",
  pouring: "Rain",
  "lightning-rainy": "Storms",
  snowy: "Snow",
  "snowy-rainy": "Sleet"
};
var uvWord = (u2) => u2 == null ? "" : u2 < 3 ? "Low" : u2 < 6 ? "Moderate" : u2 < 8 ? "High" : u2 < 11 ? "Very High" : "Extreme";
var POINTS16 = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
async function openMeteo(lat, lon, cfg) {
  const q2 = new URLSearchParams({
    latitude: (+lat).toFixed(3),
    longitude: (+lon).toFixed(3),
    timezone: "auto",
    forecast_days: 8,
    wind_speed_unit: "kmh",
    current: "uv_index,temperature_2m,apparent_temperature,relative_humidity_2m,dew_point_2m,weather_code,wind_speed_10m,wind_gusts_10m,wind_direction_10m,surface_pressure,precipitation",
    hourly: "temperature_2m,weather_code,precipitation_probability,precipitation,wind_speed_10m,wind_gusts_10m,wind_direction_10m,uv_index",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum,sunrise,sunset,uv_index_max"
  });
  const res = await fetch("https://api.open-meteo.com/v1/forecast?" + q2);
  if (!res.ok) throw new Error(`Open-Meteo ${res.status}`);
  const r2 = await res.json();
  const c2 = r2.current, H2 = r2.hourly, D2 = r2.daily;
  const off = (r2.utc_offset_seconds || 0) * 1e3;
  const iso = (t3) => new Date(Date.parse(t3 + "Z") - off).toISOString();
  const st2 = (state, attributes = {}) => ({ state: state == null ? "unknown" : String(state), attributes });
  const obs = (k2, v2) => [`sensor.${cfg.observations}_${k2}`, st2(v2)];
  const fc = (k2, v2) => [`sensor.${cfg.forecast}_${k2}_0`, st2(v2)];
  const dry = (cond, p2) => ["rainy", "pouring"].includes(cond) && p2 != null && p2 < 20 ? "cloudy" : cond;
  const cond0 = dry(WMO(D2.weather_code[0]), D2.precipitation_probability_max[0]), uv = D2.uv_index_max[0];
  const today = D2.time[0], uvHours = H2.time.map((t3, i2) => [t3, H2.uv_index[i2]]).filter(([t3, u2]) => t3.startsWith(today) && u2 >= 3);
  const uvS = uvHours.length ? iso(uvHours[0][0]) : null;
  const uvE = uvHours.length ? new Date(Date.parse(iso(uvHours[uvHours.length - 1][0])) + 36e5).toISOString() : null;
  const mm = D2.precipitation_sum[0];
  const states = Object.fromEntries([
    [cfg.weather, st2(WMO(c2.weather_code), { temperature: c2.temperature_2m })],
    cfg.hourly ? [cfg.hourly, st2(WMO(c2.weather_code), { temperature: c2.temperature_2m })] : null,
    cfg.detail ? [cfg.detail, st2("", { pressure: c2.surface_pressure })] : null,
    obs("temp", c2.temperature_2m),
    obs("temp_feels_like", c2.apparent_temperature),
    obs("humidity", c2.relative_humidity_2m),
    obs("dew_point", c2.dew_point_2m),
    obs("wind_speed_kilometre", c2.wind_speed_10m),
    obs("gust_speed_kilometre", c2.wind_gusts_10m),
    [`sensor.${cfg.observations}_wind_direction`, st2(POINTS16[Math.round(c2.wind_direction_10m / 22.5) % 16])],
    fc("astronomical_sunrise_time", iso(D2.sunrise[0])),
    fc("astronomical_sunset_time", iso(D2.sunset[0])),
    fc("temp_max", D2.temperature_2m_max[0]),
    fc("temp_min", D2.temperature_2m_min[0]),
    fc("icon_descriptor", DESC[cond0] || "cloudy"),
    fc("short_text", SHORT[cond0] || "Cloudy"),
    fc("uv_max_index", uv == null ? null : Math.round(uv)),
    fc("uv_category", uvWord(uv)),
    fc("uv_start_time", uvS),
    fc("uv_end_time", uvE),
    fc("uv_now", c2.uv_index == null ? null : Math.round(c2.uv_index)),
    // not a BoM sensor: BoM has no live UV
    fc("rain_chance", D2.precipitation_probability_max[0]),
    fc("rain_amount_range", mm == null ? null : mm < 0.5 ? "0" : String(Math.round(mm))),
    obs("rain_since_9am", mm)
  ].filter(Boolean));
  return {
    states,
    hourly: H2.time.map((t3, i2) => ({
      datetime: iso(t3),
      condition: WMO(H2.weather_code[i2]),
      temperature: H2.temperature_2m[i2],
      precipitation_probability: H2.precipitation_probability[i2],
      precipitation: H2.precipitation[i2],
      wind_speed: H2.wind_speed_10m[i2],
      wind_gust_speed: H2.wind_gusts_10m[i2],
      wind_bearing: H2.wind_direction_10m[i2]
    })),
    daily: D2.time.map((t3, i2) => ({
      datetime: iso(t3 + "T00:00"),
      condition: WMO(D2.weather_code[i2]),
      temperature: D2.temperature_2m_max[i2],
      templow: D2.temperature_2m_min[i2],
      precipitation_probability: D2.precipitation_probability_max[i2],
      precipitation: D2.precipitation_sum[i2]
    }))
  };
}
var bomDown = (hass, entity) => {
  const w2 = hass && hass.states[entity];
  return !w2 || w2.state === "unavailable";
};

// www/weather.js
var WX = {
  weather: "weather.outdoor_south_melbourne",
  hourly: "weather.outdoor_south_melbourne_hourly",
  forecast: "bom_south_melbourne",
  // sensor.<forecast>_<kind>_0
  observations: "bom_olympic_park",
  // sensor.<observations>_<kind>
  warnings: "sensor.bom_south_melbourne_warnings",
  rain: "sensor.rain_next_hour"
};
var HOME_OM = { at: 0, busy: false, data: null };
function omHome(c2) {
  const h2 = c2.hass;
  if (!h2 || !bomDown(h2, WX.weather)) return null;
  if (!HOME_OM.busy && Date.now() - HOME_OM.at > 15 * 6e4) {
    HOME_OM.busy = true;
    const z2 = (h2.states["zone.home"] || {}).attributes || h2.config;
    openMeteo(z2.latitude, z2.longitude, WX).then((d2) => {
      HOME_OM.data = d2;
      HOME_OM.at = Date.now();
      if (c2.requestUpdate) c2.requestUpdate();
    }).catch(() => {
      HOME_OM.at = Date.now() - 13 * 6e4;
    }).finally(() => {
      HOME_OM.busy = false;
    });
  }
  return HOME_OM.data;
}
var wxState = (c2) => {
  const om = omHome(c2);
  return (id) => om && om.states[id] || c2.hass && c2.hass.states[id];
};
var wxLists = (c2, feed) => {
  const om = omHome(c2);
  return om ? { daily: om.daily, hourly: om.hourly } : { daily: feed.daily, hourly: feed.hourly };
};
var weatherPopup = () => ({
  title: "Weather",
  icon: "mdi:weather-partly-cloudy",
  weather: true,
  sections: ["now", "warnings", "rain", "hours", "week", "details"].map((k2) => ({ type: `wx-${k2}` }))
});
var LABEL = {
  "sunny": "Sunny",
  "clear-night": "Clear",
  "partlycloudy": "Partly cloudy",
  "cloudy": "Cloudy",
  "fog": "Fog",
  "rainy": "Showers",
  "pouring": "Heavy rain",
  "lightning": "Thunderstorms",
  "lightning-rainy": "Storms",
  "snowy": "Snow",
  "snowy-rainy": "Sleet",
  "hail": "Hail",
  "windy": "Windy",
  "windy-variant": "Windy",
  "exceptional": "Severe weather"
};
var wxLabel = (cond) => LABEL[cond] || "";
var DAY = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
var hourLabel = (d2) => `${d2.getHours() % 12 || 12}${d2.getHours() < 12 ? "am" : "pm"}`;
var clock = (d2) => `${d2.getHours() % 12 || 12}:${String(d2.getMinutes()).padStart(2, "0")}${d2.getHours() < 12 ? "am" : "pm"}`;
var hm = (d2) => `${d2.getHours() % 12 || 12}${d2.getMinutes() ? ":" + String(d2.getMinutes()).padStart(2, "0") : ""}${d2.getHours() < 12 ? "am" : "pm"}`;
var uvPos = (v2) => Math.min(100, Math.max(0, num2(v2) || 0) / 11 * 100);
var uvBar = (uv, now) => {
  const a2 = now == null ? null : uvPos(Math.min(num2(now), num2(uv) || 0)), b2 = uvPos(uv);
  return Z`<div class="uvbar ${a2 == null ? "" : "ranged"}">${a2 == null ? J : Z`<i style="left:${a2}%;width:${Math.max(0, b2 - a2)}%;background-size:${b2 > a2 ? 100 * 100 / (b2 - a2) : 100}% 100%;background-position:${b2 - a2 < 100 ? a2 / (100 - (b2 - a2)) * 100 : 0}% 0"></i><s style="left:${a2}%"></s>`}<u style="left:${b2}%"></u></div>`;
};
var num2 = (v2) => {
  const n2 = parseFloat(v2);
  return isFinite(n2) ? n2 : null;
};
var round = (v2) => v2 == null || !isFinite(v2) ? "\u2013" : Math.round(v2);
var icon = (cond, night) => {
  let c2 = LABEL[cond] ? cond : "cloudy";
  if (night && c2 === "sunny") c2 = "clear-night";
  return `/local/weather/${c2}.svg`;
};
var WeatherFeed = class {
  constructor(host) {
    this.host = host;
    this.daily = null;
    this.hourly = null;
  }
  touch(hass) {
    this.seen = Date.now();
    if (this.subs || !hass) return;
    const sub = (type, entity, key) => hass.connection.subscribeMessage(
      (m2) => {
        this[key] = m2.forecast || [];
        this.host.requestUpdate();
      },
      { type: "weather/subscribe_forecast", forecast_type: type, entity_id: entity }
    ).catch(() => null);
    this.subs = [sub("daily", WX.weather, "daily"), sub("hourly", WX.hourly, "hourly")];
    this.watch = setInterval(() => {
      if (Date.now() - this.seen < 12e4) return;
      for (const s2 of this.subs) s2.then((f2) => f2 && f2()).catch(() => {
      });
      this.subs = null;
      clearInterval(this.watch);
    }, 3e4);
  }
};
var WARN = { alert: "input_boolean.weather_warning_alert", entity: WX.warnings };
var liveWarnings = (hass, entity = WX.warnings) => ((hass && hass.states[entity] || { attributes: {} }).attributes.warnings || []).filter((w2) => w2.type !== "sheep_graziers_warning" && (!w2.expiry_time || new Date(w2.expiry_time) > /* @__PURE__ */ new Date())).sort((a2, b2) => (b2.warning_group_type === "major") - (a2.warning_group_type === "major"));
var WARN_ICON = [
  ["thunderstorm", "mdi:weather-lightning-rainy"],
  ["wind", "mdi:weather-windy"],
  ["gale", "mdi:weather-windy"],
  ["flood", "mdi:home-flood"],
  ["fire", "mdi:fire-alert"],
  ["heat", "mdi:thermometer-alert"],
  ["frost", "mdi:snowflake-alert"],
  ["snow", "mdi:snowflake-alert"],
  ["surf", "mdi:waves"],
  ["marine", "mdi:waves"],
  ["rain", "mdi:weather-pouring"]
];
var warnIcon = (type) => (WARN_ICON.find(([k2]) => String(type).includes(k2)) || [0, "mdi:alert"])[1];
function wxAlert(c2, opt) {
  if (!opt || !c2.hass) return J;
  const o2 = Object.assign({}, WARN, typeof opt === "object" ? opt : {});
  const a2 = c2.hass.states[o2.alert];
  if (!a2 || a2.state !== "on" || c2._night()) return J;
  const list = liveWarnings(c2.hass, o2.entity);
  if (!list.length) return J;
  const w2 = list[0], major = w2.warning_group_type === "major";
  const until = w2.expiry_time ? new Date(w2.expiry_time) : null;
  const sub = [until ? `Until ${DAY[until.getDay()]} ${clock(until)}` : "", list.length > 1 ? `+ ${list.length - 1} more` : ""].filter(Boolean).join(" \xB7 ");
  const dismiss = (ev) => {
    ev.stopPropagation();
    c2._call("input_boolean", "turn_off", { entity_id: o2.alert });
  };
  return Z`
    <div class="screen ww ${major ? "ww-major" : ""}" @pointerdown=${(ev) => ev.stopPropagation()}>
      <div class="ww-top">
        <div class="ww-label"><ha-icon icon="mdi:alert"></ha-icon>${major ? "Severe weather" : "Weather warning"}</div>
        <ha-icon class="ww-ico ${String(w2.type).includes("thunderstorm") ? "ww-flash" : ""}" icon=${warnIcon(w2.type)}></ha-icon>
      </div>
      <div class="ww-text">
        <div class="ww-title">${(w2.short_title || w2.title || "").replace(/ Warning$/, "")}</div>
        ${sub ? Z`<div class="ww-sub">${sub}</div>` : J}
      </div>
      <button class="ww-btn" @click=${dismiss}><ha-icon icon="mdi:check"></ha-icon>Got it</button>
    </div>`;
}
var MORNING = { alert: "input_boolean.morning_forecast" };
var COND_OF = {
  sunny: "sunny",
  clear: "sunny",
  mostly_sunny: "partlycloudy",
  partly_cloudy: "partlycloudy",
  cloudy: "cloudy",
  hazy: "fog",
  haze: "fog",
  fog: "fog",
  light_rain: "rainy",
  rain: "pouring",
  shower: "rainy",
  light_shower: "rainy",
  heavy_shower: "pouring",
  storm: "lightning-rainy",
  windy: "windy",
  dusty: "windy",
  frost: "snowy",
  snow: "snowy",
  cyclone: "exceptional",
  // BoM integration v2 names (day/night partly cloudy, plurals, long forms)
  "partly-cloudy-day": "partlycloudy",
  "partly-cloudy-night": "partlycloudy",
  storms: "lightning-rainy",
  showers: "rainy",
  light_showers: "rainy",
  heavy_showers: "pouring",
  dust: "windy",
  wind: "windy",
  tropical_cyclone: "exceptional"
};
function wxMorning(c2, opt) {
  if (!opt || !c2.hass) return J;
  const o2 = Object.assign({}, MORNING, typeof opt === "object" ? opt : {});
  const a2 = c2.hass.states[o2.alert];
  if (!o2.always && (!a2 || a2.state !== "on") || c2._night()) return J;
  const feed = c2.__wxFeed || (c2.__wxFeed = new WeatherFeed(c2));
  feed.touch(c2.hass);
  const st2 = wxState(c2), lists = wxLists(c2, feed);
  const obs = (k2) => {
    const e2 = st2(`sensor.${WX.observations}_${k2}`);
    return e2 ? num2(e2.state) : null;
  };
  const fc = (k2) => {
    const e2 = st2(`sensor.${WX.forecast}_${k2}_0`);
    return e2 && !["unknown", "unavailable"].includes(e2.state) ? e2.state : null;
  };
  const today = (lists.daily || [])[0];
  const hi = num2(fc("temp_max")) ?? (today && today.temperature);
  const lo = num2(fc("temp_min")) ?? obs("min_temp") ?? (today && today.templow);
  const cond = COND_OF[fc("icon_descriptor")] || today && today.condition || (st2(WX.weather) || {}).state || "cloudy";
  const short = (fc("short_text") || wxLabel(cond) || "").replace(/\.$/, "");
  const rain = num2(fc("rain_chance")), mm = fc("rain_amount_range");
  const uv = fc("uv_max_index"), uvS = fc("uv_start_time"), uvE = fc("uv_end_time");
  const dir = (st2(`sensor.${WX.observations}_wind_direction`) || {}).state || "", gust = obs("gust_speed_kilometre");
  const now = /* @__PURE__ */ new Date();
  const slots = (lists.hourly || []).filter((f2) => {
    const d2 = new Date(f2.datetime);
    return d2 > now && d2.getDate() === now.getDate() && [9, 12, 15, 18, 21].includes(d2.getHours());
  }).slice(0, 5);
  const desc = fc("icon_descriptor") || "", nowT = obs("temp");
  const sky = o2.sky ? skyMode(desc, cond, nowT, hi) : null;
  const night = (st2("sun.sun") || {}).state === "below_horizon";
  const dismiss = (ev) => {
    ev.stopPropagation();
    c2._call("input_boolean", "turn_off", { entity_id: o2.alert });
  };
  const tile = (ic, label, big, note) => Z`<div class="mf-tile"><span class="mf-k"><ha-icon icon=${ic}></ha-icon>${label}</span><b>${big}</b><small>${note}</small></div>`;
  return Z`
    <div class="screen mf ${sky ? "sky" : ""} ${sky && skyIsDark(sky, night) ? "ink-light" : ""}" @pointerdown=${(ev) => ev.stopPropagation()}>
      ${sky ? Z`<meridian-sky .mode=${sky} .night=${night}></meridian-sky>` : J}
      <div class="mf-top">
        <div class="mf-label">Today's forecast</div>
        <div class="mf-side">
          <div class="mf-time">${now.getHours() % 12 || 12}:${String(now.getMinutes()).padStart(2, "0")}</div>
          ${o2.always ? J : Z`<button class="mf-btn" @click=${dismiss}>Close</button>`}
        </div>
      </div>
      <div class="mf-main">
        <img src=${icon(cond, false)} alt="">
        <!-- the temperature now (BoM's observation; today's high if there is none), then the day's range -->
        <div class="mf-temps"><b>${round(nowT ?? hi)}°</b><span>${[hi != null ? `High ${round(hi)}\xB0` : "", lo != null ? `low ${round(lo)}\xB0` : ""].filter(Boolean).join(" \xB7 ")}</span></div>
        <div class="mf-what">${short}</div>
      </div>
      <div class="mf-tiles">
        ${tile("mdi:umbrella", "Rain", rain != null ? `${rain}%` : "\u2013", mm && mm !== "0" ? `${mm} mm` : rain != null && rain < 20 ? "Unlikely" : "")}
        <div class="mf-tile"><span class="mf-k"><ha-icon icon="mdi:weather-sunny-alert"></ha-icon>UV</span>
          <b>${uv ?? "\u2013"}<span class="mf-cat">${fc("uv_category") || ""}</span></b>${uvBar(uv, num2(fc("uv_now")))}
          <small>${[num2(fc("uv_now")) != null ? `Now ${fc("uv_now")}` : "", uvS && uvE ? `protect ${hm(new Date(uvS))}\u2013${hm(new Date(uvE))}` : ""].filter(Boolean).join(" \xB7 ").replace(/^p/, "P") || "Today's peak"}</small></div>
        ${tile("mdi:weather-windy", "Wind", `${round(obs("wind_speed_kilometre"))} km/h`, [dir && `From the ${dir}`, gust != null && `gusts ${round(gust)}`].filter(Boolean).join(", "))}
      </div>
      ${slots.length ? Z`<div class="mf-hours">${slots.map((f2) => {
    const d2 = new Date(f2.datetime), p2 = f2.precipitation_probability || 0;
    return Z`<div><span>${hourLabel(d2)}</span><img src=${icon(f2.condition, d2.getHours() >= 20)} alt=""><b>${round(f2.temperature)}°</b><small>${p2 >= 20 ? `${p2}%` : ""}</small></div>`;
  })}</div>` : J}
    </div>`;
}
function wxBrief(c2) {
  const st2 = wxState(c2);
  const obs = (k2) => {
    const e2 = st2(`sensor.${WX.observations}_${k2}`);
    return e2 ? num2(e2.state) : null;
  };
  const fc = (k2) => {
    const e2 = st2(`sensor.${WX.forecast}_${k2}_0`);
    return e2 && !["unknown", "unavailable"].includes(e2.state) ? e2.state : null;
  };
  const w2 = st2(WX.weather);
  const cond = COND_OF[fc("icon_descriptor")] || (w2 && LABEL[w2.state] ? w2.state : "cloudy");
  const night = (st2("sun.sun") || {}).state === "below_horizon";
  const hi = num2(fc("temp_max")), lo = num2(fc("temp_min")) ?? obs("min_temp");
  const now = obs("temp") ?? (w2 ? num2(w2.attributes.temperature) : null);
  return {
    now: round(now),
    hi: hi == null ? null : round(hi),
    lo: lo == null ? null : round(lo),
    rain: num2(fc("rain_chance")),
    text: wxLabel(cond),
    icon: icon(cond, night)
  };
}
var SKY_OF = {
  sunny: "sunny",
  clear: "sunny",
  mostly_sunny: "partly",
  partly_cloudy: "partly",
  cloudy: "cloudy",
  light_rain: "rain",
  rain: "rain",
  shower: "rain",
  light_shower: "rain",
  heavy_shower: "rain",
  storm: "storm",
  cyclone: "storm",
  fog: "fog",
  windy: "windy",
  hazy: "smoke",
  haze: "smoke",
  dusty: "smoke",
  frost: "frost",
  snow: "frost",
  "partly-cloudy-day": "partly",
  "partly-cloudy-night": "partly",
  storms: "storm",
  showers: "rain",
  light_showers: "rain",
  heavy_showers: "rain",
  dust: "smoke",
  wind: "windy",
  tropical_cyclone: "storm"
};
var SKY_OF_COND = {
  sunny: "sunny",
  "clear-night": "sunny",
  partlycloudy: "partly",
  cloudy: "cloudy",
  rainy: "rain",
  pouring: "rain",
  lightning: "storm",
  "lightning-rainy": "storm",
  fog: "fog",
  windy: "windy",
  "windy-variant": "windy",
  snowy: "frost",
  hail: "storm"
};
function skyMode(desc, cond, nowT, hi) {
  const base = SKY_OF[desc] || SKY_OF_COND[cond] || "cloudy";
  if (["storm", "rain", "smoke"].includes(base)) return base;
  if (base === "frost" || nowT != null && nowT <= 2) return "frost";
  if (nowT != null && nowT <= 5) return "cold";
  if (hi != null && hi >= 35) return "heat";
  return base;
}
function wxSection(c2, s2) {
  const feed = c2.__wxFeed || (c2.__wxFeed = new WeatherFeed(c2));
  feed.touch(c2.hass);
  const st2 = wxState(c2), lists = wxLists(c2, feed);
  const obs = (k2) => {
    const e2 = st2(`sensor.${WX.observations}_${k2}`);
    return e2 ? num2(e2.state) : null;
  };
  const fc = (k2) => {
    const e2 = st2(`sensor.${WX.forecast}_${k2}_0`);
    return e2 && !["unknown", "unavailable"].includes(e2.state) ? e2.state : null;
  };
  const sunT = (k2) => {
    const x3 = fc(`astronomical_${k2}_time`);
    return x3 ? new Date(x3) : null;
  };
  const rise = sunT("sunrise"), set = sunT("sunset");
  const night = (d2 = /* @__PURE__ */ new Date()) => {
    if (!rise || !set) return (st2("sun.sun") || {}).state === "below_horizon";
    const m2 = d2.getHours() * 60 + d2.getMinutes();
    return m2 < rise.getHours() * 60 + rise.getMinutes() || m2 > set.getHours() * 60 + set.getMinutes();
  };
  const today = (lists.daily || [])[0];
  const todayLo = Math.min(...[today && (today.templow ?? today.temperature), obs("min_temp")].filter((x3) => x3 != null));
  const todayHi = Math.max(...[today && today.temperature, obs("max_temp")].filter((x3) => x3 != null));
  switch (s2.type) {
    case "wx-now": {
      const w2 = st2(WX.weather), short = fc("short_text");
      return Z`<div class="wp-now">
        <img src=${icon(w2 ? w2.state : "cloudy", night())} alt="">
        <div class="wp-big">${round(obs("temp") ?? (w2 && w2.attributes.temperature))}°</div>
        <div class="wp-what"><b>${short ? short.replace(/\.$/, "") : wxLabel(w2 && w2.state)}</b>
          <span class="muted">H ${round(todayHi)}° · L ${round(todayLo)}° · Feels ${round(obs("temp_feels_like"))}°</span></div></div>`;
    }
    case "wx-warnings":
      return ((st2(WX.warnings) || { attributes: {} }).attributes.warnings || []).map((w2) => {
        const until = w2.expiry_time ? new Date(w2.expiry_time) : null;
        return Z`<a class="wp-row wp-warn ${w2.warning_group_type === "major" ? "major" : ""}" target="_blank" rel="noreferrer"
            href="https://www.bom.gov.au/products/${String(w2.id || "").split("_").pop()}.shtml">
          <ha-icon icon="mdi:alert"></ha-icon><span><b>${w2.short_title || w2.title}</b>
            <span class="muted">${until ? `Until ${DAY[until.getDay()]} ${clock(until)}` : "Bureau of Meteorology"}</span></span></a>`;
      });
    case "wx-rain": {
      const e2 = st2(WX.rain), pts = (e2 && e2.attributes.data || []).slice(0, 60);
      if (!pts.some((p2) => p2.precipProbability >= 0.15 && p2.precipIntensity >= 0.05)) return J;
      return Z`<div class="wp-row"><ha-icon icon="mdi:umbrella"></ha-icon><span><b>${(e2.state || "Rain soon").replace(/\.$/, "")}</b>
        <span class="muted">Next hour, up to ${Math.round(Math.max(...pts.map((p2) => p2.precipProbability)) * 100)}% chance</span></span></div>`;
    }
    case "wx-hours": {
      const now = Date.now(), list = (lists.hourly || []).filter((f2) => Date.parse(f2.datetime) > now - 36e5).slice(0, 8);
      if (!list.length) return J;
      return Z`<div class="wp-hours">${list.map((f2, i2) => {
        const d2 = new Date(f2.datetime), p2 = f2.precipitation_probability || 0;
        return Z`<div><span class="muted">${i2 ? hourLabel(d2) : "Now"}</span><img src=${icon(f2.condition, night(d2))} alt="">
          <b>${round(i2 === 0 && obs("temp") != null ? obs("temp") : f2.temperature)}°</b><small>${p2 >= 20 ? `${p2}%` : ""}</small></div>`;
      })}</div>`;
    }
    case "wx-week": {
      const list = (lists.daily || []).slice(0, 7);
      if (!list.length) return J;
      return Z`<div class="wp-week">${list.map((f2, i2) => {
        const p2 = f2.precipitation_probability || 0;
        return Z`<div><span>${i2 ? DAY[new Date(f2.datetime).getDay()] : "Today"}</span><img src=${icon(f2.condition, false)} alt="">
          <small>${p2 >= 20 ? `${p2}%` : ""}</small>
          <span class="muted wp-n">${round(i2 ? f2.templow ?? f2.temperature : todayLo)}°</span><b class="wp-n">${round(i2 ? f2.temperature : todayHi)}°</b></div>`;
      })}</div>`;
    }
    case "wx-details": {
      const dir = (st2(`sensor.${WX.observations}_wind_direction`) || {}).state || "", gust = obs("gust_speed_kilometre");
      const uv = fc("uv_max_index"), uvS = fc("uv_start_time"), uvE = fc("uv_end_time"), dew = obs("dew_point");
      const now = /* @__PURE__ */ new Date(), setNext = set && set > now, next = setNext ? set : rise ? new Date(rise.getTime() + (rise < now ? 864e5 : 0)) : null;
      const tile = (ic, label, big, note) => Z`<div class="wp-tile"><span class="muted"><ha-icon icon=${ic}></ha-icon>${label}</span><b>${big}</b><small class="muted">${note}</small></div>`;
      return Z`<div class="wp-tiles">
        ${tile("mdi:weather-windy", "Wind", `${round(obs("wind_speed_kilometre"))} km/h`, [dir && `From the ${dir}`, gust != null && `gusts ${round(gust)}`].filter(Boolean).join(", "))}
        <div class="wp-tile"><span class="muted"><ha-icon icon="mdi:weather-sunny-alert"></ha-icon>UV today</span>
          <b>${uv ? `${uv} ${fc("uv_category") || ""}` : "\u2013"}</b>${uvBar(uv)}
          <small class="muted">${uvS && uvE ? `Protect ${hm(new Date(uvS))}\u2013${hm(new Date(uvE))}` : ""}</small></div>
        ${tile("mdi:water-percent", "Humidity", `${round(obs("humidity"))}%`, dew != null ? `Dew point ${round(dew)}\xB0` : "")}
        ${tile(
        setNext ? "mdi:weather-sunset-down" : "mdi:weather-sunset-up",
        setNext ? "Sunset" : "Sunrise",
        next ? clock(next) : "\u2013",
        setNext ? rise ? `Sunrise ${clock(rise)}` : "" : set ? `Sunset ${clock(set)}` : ""
      )}
      </div>`;
    }
  }
  return J;
}
function wxPill(c2, x3) {
  const st2 = wxState(c2), w2 = c2.hass && st2(x3.entity || WX.weather);
  if (!w2) return J;
  const o2 = st2(`sensor.${WX.observations}_temp`), t3 = o2 && isFinite(parseFloat(o2.state)) ? parseFloat(o2.state) : w2.attributes.temperature;
  const warns = ((st2(WX.warnings) || { attributes: {} }).attributes.warnings || []).filter((v2) => v2.type !== "sheep_graziers_warning");
  const ic = {
    "sunny": "mdi:weather-sunny",
    "clear-night": "mdi:weather-night",
    "partlycloudy": "mdi:weather-partly-cloudy",
    "rainy": "mdi:weather-rainy",
    "pouring": "mdi:weather-pouring",
    "lightning": "mdi:weather-lightning",
    "lightning-rainy": "mdi:weather-lightning-rainy",
    "fog": "mdi:weather-fog",
    "windy": "mdi:weather-windy"
  }[w2.state] || "mdi:weather-cloudy";
  return Z`<button class="tab st reading wp-pill ${warns.length ? "warned" : ""}" @click=${() => c2._open(x3.entity || WX.weather)}>
    <ha-icon icon=${warns.length ? "mdi:alert" : ic}></ha-icon><span>${round(t3)}°</span>
    <small>${warns.length ? warns[0].short_title : wxLabel(w2.state) || x3.name || "Weather"}</small></button>`;
}
var WX_CSS = o`
  .wp-now { display: grid; grid-template-columns: 56px auto 1fr; align-items: center; gap: 12px; padding: 0 4px 4px; }
  .wp-now img { width: 56px; height: 56px; }
  .wp-big { font-family: var(--display); font-size: 44px; font-weight: 400; line-height: 1; letter-spacing: -0.03em; }
  .wp-what { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
  .wp-what b { font-size: 16px; }
  .wp-what .muted, .wp-row .muted { font-size: 13px; }
  .wp-row { display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 18px; background: var(--inset);
            color: inherit; text-decoration: none; }
  .wp-row > span { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
  .wp-row ha-icon { --mdc-icon-size: 22px; color: var(--cool); flex: none; }
  .wp-warn ha-icon { color: var(--warm); }
  .wp-warn.major ha-icon { color: #e5484d; }
  .wp-hours { flex: none; display: grid; grid-template-columns: repeat(8, minmax(40px, 1fr)); gap: 2px; padding: 10px 6px; border-radius: 18px;
              background: var(--inset); overflow-x: auto; scrollbar-width: none; }
  .wp-hours > div { display: flex; flex-direction: column; align-items: center; gap: 2px; }
  .wp-hours span { font-size: 12px; font-weight: 700; white-space: nowrap; }
  .wp-hours img { width: 28px; height: 28px; }
  .wp-hours b { font-size: 15px; }
  .wp-hours small, .wp-week small { font-size: 11px; font-weight: 700; color: var(--cool); min-height: 13px; }
  .wp-week { padding: 4px 14px; border-radius: 18px; background: var(--inset); }
  .wp-week > div { display: grid; grid-template-columns: 1fr 30px 40px 36px 36px; align-items: center; gap: 6px; padding: 6px 0;
                   font-size: 15px; font-weight: 700; border-top: 1px solid var(--grid-line); }
  .wp-week > div:first-child { border-top: 0; }
  .wp-week img { width: 26px; height: 26px; }
  .wp-n { text-align: right; }
  .wp-tiles { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .wp-tile { display: flex; flex-direction: column; gap: 3px; padding: 12px 14px; border-radius: 18px; background: var(--inset); min-width: 0; }
  .wp-tile > span { display: flex; align-items: center; gap: 5px; font-size: 12px; font-weight: 700; }
  .wp-tile ha-icon { --mdc-icon-size: 15px; }
  .wp-tile b { font-family: var(--display); font-size: 20px; font-weight: 700; }
  .wp-tile small { font-size: 12px; }
  /* UV: the scale from low (green) to extreme (violet), today's peak as a ringed dot */
  .uvbar { position: relative; height: 6px; border-radius: 3px; margin: 6px 6px 4px;
           background: linear-gradient(90deg, #5ad06a, #f2d14a, #f39a43, #ef5a4a, #b05ad6); }
  /* ranged: the whole scale faded, now-to-peak at full colour, now as a small dot */
  .uvbar.ranged::before { content: ""; position: absolute; inset: 0; border-radius: inherit; background: rgba(255, 255, 255, 0.6); }
  .uvbar i { position: absolute; top: 0; bottom: 0; border-radius: inherit; overflow: hidden;
             background-image: linear-gradient(90deg, #5ad06a, #f2d14a, #f39a43, #ef5a4a, #b05ad6); }
  .uvbar s { position: absolute; top: 50%; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; background: rgba(0, 0, 0, 0.55); }
  .uvbar u { position: absolute; top: 50%; width: 12px; height: 12px; margin: -6px 0 0 -6px; border-radius: 50%;
             background: #fff; box-shadow: 0 0 0 2.5px rgba(0, 0, 0, 0.55); }
  .wp-pill ha-icon { color: var(--warm); }
  .wp-pill.warned ha-icon { color: #e5484d; }
  /* the weather warning alert: a storm-dark screen with an amber edge breathing in (red when major) */
  .screen.ww { z-index: 885; grid-template-columns: minmax(0, 1fr); grid-template-rows: 1fr auto auto; gap: 3.5vh;
        padding: 6vh 5.5vw 6vh; color: #f3efe6; background: #0e1424; isolation: isolate; --ww-edge: 232, 150, 40; }
  .screen.ww.ww-major { --ww-edge: 222, 40, 40; }
  .ww::before { content: ""; position: absolute; inset: -20%; z-index: -1;
        background: radial-gradient(ellipse at 70% 30%, #2c3a5c 0%, #172038 45%, #0b0f1c 100%); animation: ww-drift 7s ease-in-out infinite; }
  .ww::after { content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none;
        box-shadow: inset 0 0 6vh 1vh rgba(var(--ww-edge), 0.7); animation: ww-edge 2.6s ease-in-out infinite; }
  @keyframes ww-drift { 0%, 100% { transform: translate(0, 0) scale(1); } 50% { transform: translate(-4%, 3%) scale(1.06); } }
  @keyframes ww-edge { 0%, 100% { box-shadow: inset 0 0 4vh 0.5vh rgba(var(--ww-edge), 0.45); }
        50% { box-shadow: inset 0 0 14vh 4vh rgba(var(--ww-edge), 0.9); } }
  .ww-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 3vw; min-height: 0; }
  .ww-label { display: flex; align-items: center; gap: 1.4vw; font-family: var(--display); font-weight: 700;
        font-size: 6.5vh; white-space: nowrap; padding-top: 1vh; color: rgb(var(--ww-edge)); }
  .ww-label ha-icon { --mdc-icon-size: 7.5vh; }
  .ww-ico { --mdc-icon-size: 34vh; flex: none; color: #dfe6f5; }
  .ww-flash { animation: ww-flash 5s linear infinite; }
  @keyframes ww-flash { 0%, 80%, 86%, 100% { color: #dfe6f5; filter: none; } 82%, 88% { color: #fff6c8; filter: drop-shadow(0 0 4vh #ffe27a); } }
  .ww-text { min-width: 0; }
  .ww-title { font-family: var(--display); font-weight: 800; font-size: min(15vh, 8.2vw); line-height: 0.95;
        letter-spacing: -0.02em; text-wrap: balance; }
  .ww-sub { margin-top: 1.6vh; font-family: var(--display); font-weight: 700; font-size: 6vh; opacity: 0.75; }
  .ww-btn { height: 20vh; border: 0; border-radius: 7vh; background: rgb(var(--ww-edge)); color: #10131c;
        display: flex; align-items: center; justify-content: center; gap: 1.6vw; font-family: var(--display);
        font-weight: 700; font-size: 7vh; transition: transform 0.12s; }
  .ww-btn ha-icon { --mdc-icon-size: 8vh; }
  .ww-btn:active { transform: scale(0.97); }
  @media (prefers-reduced-motion: reduce) { .ww::before, .ww::after, .ww-flash { animation: none; } }
  /* the morning forecast: a pale dawn sky, calm (no pulsing), dark ink */
  .screen.mf { z-index: 870; grid-template-columns: minmax(0, 1fr); grid-template-rows: auto 1fr auto auto; gap: 2.6vh;
        padding: 4.5vh 4.5vw 5vh; color: #14213a; isolation: isolate;
        background: linear-gradient(165deg, #bcd8f2 0%, #dfe9f1 45%, #f7ecdc 80%, #fbdcb8 100%); }
  .mf-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 3vw; }
  .mf-label { font-family: var(--display); font-weight: 800; font-size: 6.4vh; letter-spacing: -0.01em; white-space: nowrap; }
  .mf-time { font-family: var(--display); font-weight: 800; font-size: 9vh; line-height: 1; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; flex: none; }
  /* top right: the time, Close under it, as wide as the time */
  .mf-side { display: flex; flex-direction: column; align-items: stretch; gap: 1.6vh; flex: none; }
  .mf-side .mf-btn { justify-content: center; padding: 0 2.4vh; }
  .mf-btn { height: 9.5vh; padding: 0 3.4vh; border: 0; border-radius: 5vh; background: #14213a; color: #f7ecdc;
        display: flex; align-items: center; gap: 1.2vh; font-family: var(--display); font-weight: 700; font-size: 4.2vh; flex: none; }
  .mf-btn ha-icon { --mdc-icon-size: 4.6vh; }
  .mf-btn:active { transform: scale(0.96); }
  .mf-main { display: grid; grid-template-columns: auto auto minmax(0, 1fr); align-items: center; gap: 3vw; min-height: 0; }
  .mf-main img { height: min(30vh, 22vw); width: auto; filter: drop-shadow(0 1vh 2vh rgba(20, 33, 58, 0.18)); }
  .mf-temps { display: flex; flex-direction: column; line-height: 0.9; }
  .mf-temps b { font-family: var(--display); font-weight: 800; font-size: min(24vh, 15vw); letter-spacing: -0.04em; }
  .mf-temps span { font-family: var(--display); font-weight: 700; font-size: 5.4vh; opacity: 0.6; margin-top: 1vh; }
  .mf-what { font-family: var(--display); font-weight: 700; font-size: min(8vh, 4.6vw); line-height: 1.05; text-wrap: balance; min-width: 0; }
  .mf-tiles { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 2vw; }
  .mf-tile { display: flex; flex-direction: column; gap: 0.4vh; padding: 2vh 2.2vw; border-radius: 3.6vh; background: rgba(255, 255, 255, 0.55); min-width: 0; }
  .mf-k { display: flex; align-items: center; gap: 1vh; font-weight: 700; font-size: min(3.4vh, 1.7vw); opacity: 0.65; }
  .mf-k ha-icon { --mdc-icon-size: 3.8vh; }
  .mf-tile b { font-family: var(--display); font-weight: 800; font-size: 7.6vh; line-height: 1; }
  .mf-cat { font-size: 3.6vh; font-weight: 700; opacity: 0.7; margin-left: 1.2vw; }
  .mf-tile .uvbar { height: 1.2vh; border-radius: 0.6vh; margin: 1.4vh 1.2vh 0.8vh; }
  .mf-tile .uvbar u { width: 2.4vh; height: 2.4vh; margin: -1.2vh 0 0 -1.2vh; }
  .mf-tile .uvbar s { width: 1.4vh; height: 1.4vh; margin: -0.7vh 0 0 -0.7vh; }
  .mf-tile small { font-weight: 600; font-size: min(3.2vh, 1.6vw); opacity: 0.7; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .mf-hours { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 1vw; padding: 1.4vh 1.6vw;
        border-radius: 3.6vh; background: rgba(255, 255, 255, 0.4); }
  .mf-hours > div { display: grid; grid-template-columns: auto auto auto auto; justify-content: center; align-items: center; gap: min(1vh, 0.5vw); min-width: 0; }
  .mf-hours span { font-weight: 700; font-size: min(3.4vh, 1.7vw); opacity: 0.65; }
  .mf-hours img { height: min(5.4vh, 2.7vw); width: auto; }
  .mf-hours b { font-family: var(--display); font-weight: 800; font-size: min(4.4vh, 2.2vw); }
  .mf-hours small { font-weight: 700; font-size: min(3vh, 1.5vw); color: #2f6fd0; min-width: 0; }
  /* over the animated sky: frosted-glass tiles, and white text when the sky is dark */
  .screen.mf.sky .mf-tile, .screen.mf.sky .mf-hours { background: rgba(255, 255, 255, 0.42); border: 1px solid rgba(255, 255, 255, 0.45);
        -webkit-backdrop-filter: blur(14px) saturate(1.2); backdrop-filter: blur(14px) saturate(1.2); }
  .screen.mf.ink-light { color: #f6f8fc; text-shadow: 0 0.3vh 2.4vh rgba(0, 10, 30, 0.35); }
  .screen.mf.ink-light .mf-tile, .screen.mf.ink-light .mf-hours { background: rgba(12, 22, 44, 0.28); border-color: rgba(255, 255, 255, 0.14); }
  .screen.mf.ink-light .mf-hours small { color: #9cc4ff; }
  /* wide, short screens (the Echo, 2:1): a bigger time and hourly strip, a smaller hero to make room */
  @media (min-aspect-ratio: 17/10) {
    .screen.mf { gap: 2.2vh; padding: 4vh 4vw 4.5vh; }
    .mf-time { font-size: 16vh; }
    .mf-main img { height: 24vh; }
    .mf-temps b { font-size: 21vh; }
    .mf-hours { gap: 0.4vw; padding: 1.6vh 1vw; }
    .mf-hours > div { gap: 0.5vh; }
    .mf-hours span { font-size: 4.2vh; letter-spacing: -0.02em; }
    .mf-hours img { height: 6.6vh; }
    .mf-hours b { font-size: 6.2vh; letter-spacing: -0.02em; }
    .mf-hours small { font-size: 3.3vh; }
  }
`;

// www/locationmap.js
var GL_JS = "https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js";
var TILES = "https://tiles.openfreemap.org";
var glLoad = null;
function loadGL() {
  if (window.maplibregl) return Promise.resolve(window.maplibregl);
  return glLoad || (glLoad = new Promise((ok, no) => {
    const s2 = document.createElement("script");
    s2.src = GL_JS;
    s2.onload = () => window.maplibregl ? ok(window.maplibregl) : no(new Error("no maplibregl"));
    s2.onerror = (e2) => {
      glLoad = null;
      s2.remove();
      no(e2);
    };
    document.head.appendChild(s2);
  }));
}
function meridianStyle(dark) {
  const P2 = dark ? {
    bg: "#131a29",
    res: "#151d2d",
    park: "#16271f",
    wood: "#172a22",
    water: "#1b2c52",
    building: "#1a2335",
    minor: "#222c40",
    major: "#2b3750",
    motor: "#34477a",
    rail: "#2a3346",
    label: "#8e99b0",
    halo: "#131a29",
    wlabel: "#6b9bff"
  } : {
    bg: "#eaf0f9",
    res: "#e4ebf6",
    park: "#d8ebdf",
    wood: "#d3e7da",
    water: "#b9cff5",
    building: "#dbe3f0",
    minor: "#ffffff",
    major: "#ffffff",
    motor: "#c9d8f8",
    rail: "#cfd8e8",
    label: "#6c7891",
    halo: "#eaf0f9",
    wlabel: "#1d5cf0"
  };
  const w2 = (a2, b2) => ["interpolate", ["exponential", 1.5], ["zoom"], 10, a2, 18, b2];
  const road = (id, classes, color, width, minz) => ({
    id,
    type: "line",
    source: "omt",
    "source-layer": "transportation",
    minzoom: minz || 0,
    filter: ["in", ["get", "class"], ["literal", classes]],
    layout: { "line-cap": "round", "line-join": "round" },
    paint: { "line-color": color, "line-width": width }
  });
  return {
    version: 8,
    glyphs: TILES + "/fonts/{fontstack}/{range}.pbf",
    sources: { omt: { type: "vector", url: TILES + "/planet" } },
    layers: [
      { id: "bg", type: "background", paint: { "background-color": P2.bg } },
      { id: "res", type: "fill", source: "omt", "source-layer": "landuse", filter: ["==", ["get", "class"], "residential"], paint: { "fill-color": P2.res } },
      { id: "wood", type: "fill", source: "omt", "source-layer": "landcover", filter: ["in", ["get", "class"], ["literal", ["wood", "grass"]]], paint: { "fill-color": P2.wood } },
      { id: "park", type: "fill", source: "omt", "source-layer": "park", paint: { "fill-color": P2.park } },
      { id: "water", type: "fill", source: "omt", "source-layer": "water", paint: { "fill-color": P2.water } },
      { id: "waterway", type: "line", source: "omt", "source-layer": "waterway", paint: { "line-color": P2.water, "line-width": w2(0.5, 4) } },
      { id: "building", type: "fill", source: "omt", "source-layer": "building", minzoom: 14, paint: { "fill-color": P2.building } },
      { id: "rail", type: "line", source: "omt", "source-layer": "transportation", filter: ["==", ["get", "class"], "rail"], paint: { "line-color": P2.rail, "line-width": w2(0.5, 2) } },
      road("minor", ["minor", "service"], P2.minor, w2(0.4, 8), 12),
      road("major", ["secondary", "tertiary"], P2.major, w2(0.8, 12)),
      road("trunk", ["primary", "trunk"], P2.major, w2(1.2, 15)),
      road("motorway", ["motorway"], P2.motor, w2(1.5, 16)),
      {
        id: "water-name",
        type: "symbol",
        source: "omt",
        "source-layer": "water_name",
        layout: { "text-field": ["get", "name:latin"], "text-font": ["Noto Sans Italic"], "text-size": 11 },
        paint: { "text-color": P2.wlabel, "text-halo-color": P2.halo, "text-halo-width": 1.2, "text-opacity": 0.8 }
      },
      {
        id: "road-name",
        type: "symbol",
        source: "omt",
        "source-layer": "transportation_name",
        minzoom: 13,
        filter: ["in", ["get", "class"], ["literal", ["primary", "secondary", "trunk", "tertiary"]]],
        layout: { "symbol-placement": "line", "text-field": ["get", "name:latin"], "text-font": ["Noto Sans Regular"], "text-size": 10 },
        paint: { "text-color": P2.label, "text-halo-color": P2.halo, "text-halo-width": 1.2 }
      },
      {
        id: "place",
        type: "symbol",
        source: "omt",
        "source-layer": "place",
        filter: ["in", ["get", "class"], ["literal", ["suburb", "neighbourhood", "town", "village", "city"]]],
        layout: { "text-field": ["upcase", ["get", "name:latin"]], "text-font": ["Noto Sans Bold"], "text-size": 10, "text-letter-spacing": 0.08 },
        paint: { "text-color": P2.label, "text-halo-color": P2.halo, "text-halo-width": 1.5 }
      }
    ]
  };
}
var CSS2 = `
  :host { display: block; position: relative; overflow: hidden; background: #eaf0f9; }
  :host([dark]) { background: #131a29; }
  #gl { position: absolute; inset: 0; z-index: 2; opacity: 0; transition: opacity 0.35s ease; }
  :host([ready]) #gl { opacity: 1; }
  /* the grey raster map inside is only the fallback: hidden unless the vector map can't draw */
  slot { visibility: hidden; }
  :host([fallback]) slot { visibility: visible; }
  :host([fallback]) #gl { display: none; }
  .maplibregl-canvas { position: absolute; left: 0; top: 0; }
  .maplibregl-marker { position: absolute; left: 0; top: 0; will-change: transform; }
  .acc { border-radius: 50%; background: color-mix(in srgb, var(--accent) 18%, transparent);
         border: 1px solid color-mix(in srgb, var(--accent) 45%, transparent); box-sizing: border-box; }
  .dot { width: 16px; height: 16px; border-radius: 50%; background: var(--accent); border: 3px solid #fff;
         box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35); box-sizing: border-box; }
  .home { width: 26px; height: 26px; border-radius: 50%; display: grid; place-items: center; background: #fff; color: #3f8f63;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3); --mdc-icon-size: 16px; }
  .credit { position: absolute; right: 8px; bottom: 5px; font: 9px/1.4 var(--body, system-ui); color: var(--muted); opacity: 0.8; }
`;
var MeridianLocationMap = class extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML = `<style>${CSS2}</style><slot></slot><div id="gl"></div>`;
  }
  set data(d2) {
    this._d = d2;
    this.toggleAttribute("dark", !!d2.dark);
    this._draw();
  }
  connectedCallback() {
    this._draw();
    clearTimeout(this._late);
    this._late = setTimeout(() => {
      if (!this.hasAttribute("ready")) this.setAttribute("fallback", "");
    }, 8e3);
  }
  disconnectedCallback() {
    clearTimeout(this._late);
    if (this._map) {
      this._map.remove();
      this._map = null;
      this._key = null;
      this.removeAttribute("ready");
    }
  }
  async _draw() {
    if (!this._d || !this.isConnected) return;
    if (!this._map) {
      if (this._loading) return;
      this._loading = true;
      try {
        const gl2 = await loadGL();
        if (!this.isConnected || this._map) return;
        const box = this.shadowRoot.getElementById("gl");
        this._dark = this._d.dark;
        this._map = new gl2.Map({
          container: box,
          style: meridianStyle(this._dark),
          interactive: false,
          attributionControl: false,
          fadeDuration: 0,
          center: [this._d.lon, this._d.lat],
          zoom: 14
        });
        this._map.once("idle", () => {
          this.removeAttribute("fallback");
          this.setAttribute("ready", "");
        });
        this._map.on("error", (e2) => console.debug("meridian map:", e2 && e2.error && e2.error.message));
        const cr = document.createElement("small");
        cr.className = "credit";
        cr.textContent = "OpenFreeMap \xA9 OpenMapTiles \xA9 OpenStreetMap";
        box.appendChild(cr);
      } catch (e2) {
        console.warn("meridian map: no vector map, showing the raster one", e2);
        this.setAttribute("fallback", "");
        return;
      } finally {
        this._loading = false;
      }
    }
    const d2 = this._d, m2 = this._map, gl = window.maplibregl;
    const key = JSON.stringify(d2);
    if (key === this._key) return;
    this._key = key;
    if (d2.dark !== this._dark) {
      this._dark = d2.dark;
      m2.setStyle(meridianStyle(d2.dark));
    }
    m2.resize();
    m2.jumpTo({ center: [d2.lon, d2.lat], zoom: 14 });
    (this._marks || []).forEach((x3) => x3.remove());
    const mark = (cls, ll, size) => {
      const el = document.createElement("span");
      el.className = cls;
      if (size) {
        el.style.width = el.style.height = `${size}px`;
      }
      if (cls === "home") el.innerHTML = `<ha-icon icon="mdi:home"></ha-icon>`;
      return new gl.Marker({ element: el }).setLngLat(ll).addTo(m2);
    };
    const mpp = 40075016686e-3 * Math.cos(d2.lat * Math.PI / 180) / (512 * 2 ** 14);
    this._marks = [];
    if (d2.home) {
      const a2 = m2.project([d2.lon, d2.lat]), b2 = m2.project([d2.home[1], d2.home[0]]);
      if (Math.hypot(a2.x - b2.x, a2.y - b2.y) > 18) this._marks.push(mark("home", [d2.home[1], d2.home[0]]));
    }
    this._marks.push(mark("acc", [d2.lon, d2.lat], 2 * Math.max(10, d2.acc / mpp)), mark("dot", [d2.lon, d2.lat]));
  }
};
if (!customElements.get("meridian-location-map")) customElements.define("meridian-location-map", MeridianLocationMap);

// www/detail.js
var AIR = {
  temperature: (v2) => v2 < 17 ? "Cool" : v2 > 25 ? "Warm" : "Comfortable",
  humidity: (v2) => v2 < 35 ? "Dry" : v2 > 60 ? "Humid" : "Comfortable",
  pm25: (v2) => v2 <= 12 ? "Good" : v2 <= 35 ? "Moderate" : "Poor",
  voc: (v2) => v2 <= 150 ? "Good" : v2 <= 250 ? "Moderate" : "Poor",
  moisture: (v2) => v2 < 30 ? "Needs water" : v2 > 75 ? "Very wet" : "Good"
};
var kindOf = (e2, x3) => {
  const dom = e2.entity_id.split(".")[0], dc = e2.attributes.device_class || "";
  if (dom === "person" || dom === "device_tracker") return "where";
  if (dom === "update") return "update";
  if (dom === "climate") return "climate";
  if (dom === "switch" || dom === "input_boolean") return "switch";
  if (dom === "binary_sensor" && ["door", "window", "opening", "garage_door"].includes(dc)) return "contact";
  if (dc === "battery" && !x3.attr) return "battery";
  if (!isNaN(Number(x3.attr ? e2.attributes[x3.attr] : e2.state))) return "number";
  return "plain";
};
function detailPopup(c2, x3) {
  const e2 = c2._st(x3.entity);
  const name = x3.name || e2 && e2.attributes.friendly_name || x3.entity;
  return {
    title: name,
    icon: x3.icon || e2 && e2.attributes.icon || "mdi:information-outline",
    sections: [{ type: "detail", entity: x3.entity, attr: x3.attr, name, icon: x3.icon }]
  };
}
var ago = (t3) => {
  const s2 = Math.max(0, (Date.now() - t3) / 1e3);
  if (s2 < 60) return "just now";
  if (s2 < 3600) return `${Math.round(s2 / 60)} min ago`;
  if (s2 < 86400) return `${Math.round(s2 / 3600)} h ago`;
  const d2 = Math.round(s2 / 86400);
  return d2 === 1 ? "yesterday" : `${d2} days ago`;
};
var clock2 = (c2, t3) => {
  const d2 = new Date(t3), today = /* @__PURE__ */ new Date();
  today.setHours(0, 0, 0, 0);
  const days = Math.round((today - new Date(t3).setHours(0, 0, 0, 0)) / 864e5);
  const day = days === 0 ? "" : days === 1 ? "Yesterday " : `${d2.toLocaleDateString(void 0, { weekday: "short", day: "numeric", month: "short" })}, `;
  return day + c2._ampm(d2);
};
var since = (c2, t3) => {
  const m2 = Math.max(0, Math.round((Date.now() - t3) / 6e4));
  const dur2 = m2 < 60 ? `${m2} min` : m2 < 1440 ? `${Math.floor(m2 / 60)} h${m2 % 60 ? ` ${m2 % 60} min` : ""}` : `${Math.round(m2 / 1440)} days`;
  return `since ${clock2(c2, t3)} \xB7 ${dur2}`;
};
var km = (a2, b2) => {
  const R3 = 6371, r2 = Math.PI / 180;
  const dLat = (b2.latitude - a2.latitude) * r2, dLon = (b2.longitude - a2.longitude) * r2;
  const h2 = Math.sin(dLat / 2) ** 2 + Math.cos(a2.latitude * r2) * Math.cos(b2.latitude * r2) * Math.sin(dLon / 2) ** 2;
  return 2 * R3 * Math.asin(Math.sqrt(h2));
};
var sameDevice = (c2, id) => {
  const reg = c2.hass.entities || {}, dev = reg[id] && reg[id].device_id;
  return dev ? Object.keys(reg).filter((k2) => k2 !== id && reg[k2].device_id === dev && c2._st(k2)) : [];
};
var batteryOf = (c2, id) => sameDevice(c2, id).find((k2) => {
  const e2 = c2._st(k2);
  return e2.attributes.device_class === "battery" && e2.attributes.unit_of_measurement === "%";
});
var chargingOf = (c2, id) => sameDevice(c2, id).find((k2) => /_battery_state$/.test(k2));
var geocodeOf = (c2, id) => sameDevice(c2, id).find((k2) => /_geocoded_location$/.test(k2));
function hist(c2, id, hours, attr) {
  const key = `${id}|${hours}|${attr || ""}`;
  c2._dhist = c2._dhist || {};
  c2._dreq = c2._dreq || {};
  if (!c2._dreq[key]) {
    c2._dreq[key] = true;
    const start = new Date(Date.now() - hours * 36e5).toISOString();
    const q2 = `history/period/${start}?filter_entity_id=${id}&end_time=${(/* @__PURE__ */ new Date()).toISOString()}` + (attr ? "&significant_changes_only=0" : "&minimal_response&no_attributes");
    c2.hass.callApi("GET", q2).then((r2) => {
      const list = (r2[0] || []).map((h2) => ({
        t: new Date(h2.last_updated || h2.last_changed).getTime(),
        s: attr ? (h2.attributes || {})[attr] : h2.state
      }));
      c2._dhist = Object.assign({}, c2._dhist, { [key]: list });
      c2.requestUpdate();
    }).catch(() => {
      c2._dhist = Object.assign({}, c2._dhist, { [key]: [] });
      c2.requestUpdate();
    });
  }
  return c2._dhist[key];
}
var range = (c2) => c2._dRange || 24;
var rangeTabs = (c2) => Z`
  <div class="dt-tabs">${[[24, "24 hours"], [168, "7 days"]].map(([h2, t3]) => Z`
    <button class=${range(c2) === h2 ? "on" : ""} @click=${() => {
  if (range(c2) !== h2) c2._dZoom = { from: range(c2), to: h2 };
  c2._dRange = h2;
  c2.requestUpdate();
}}>${t3}</button>`)}</div>`;
function graph(c2, id, attr, unit, color, hours = range(c2)) {
  const e2 = c2._st(id);
  const list = hist(c2, id, hours, attr);
  if (!list) return Z`<div class="dt-graph dt-empty">Loading…</div>`;
  const now = Number(attr ? e2.attributes[attr] : e2.state);
  let pts = list.map((p2) => [p2.t, Number(p2.s)]).filter((p2) => isFinite(p2[1]));
  if (isFinite(now)) pts.push([Date.now(), now]);
  if (pts.length < 2) return Z`<div class="dt-graph dt-empty">Not enough history yet</div>`;
  const W2 = 340, H2 = 120, t0 = Date.now() - hours * 36e5, t1 = Date.now();
  const vals = pts.map((p2) => p2[1]);
  let lo = Math.min(...vals), hi = Math.max(...vals);
  const avg = vals.reduce((a2, b2) => a2 + b2, 0) / vals.length;
  const pad = Math.max((hi - lo) * 0.15, unit === "%" ? 2 : 0.5);
  const yl = lo - pad, yh = hi + pad;
  const X2 = (t3) => (Math.max(t3, t0) - t0) / (t1 - t0) * W2, Y2 = (v2) => H2 - (v2 - yl) / (yh - yl) * H2;
  let d2 = `M${X2(pts[0][0]).toFixed(1)} ${Y2(pts[0][1]).toFixed(1)}`;
  pts.forEach((p2, i2) => {
    if (i2) d2 += ` L${X2(p2[0]).toFixed(1)} ${Y2(pts[i2 - 1][1]).toFixed(1)} L${X2(p2[0]).toFixed(1)} ${Y2(p2[1]).toFixed(1)}`;
  });
  const f2 = (v2) => `${Math.round(v2 * 10) / 10}${unit}`;
  const ticks = hours <= 24 ? [0, 6, 12, 18, 24].map((h2) => [t1 - h2 * 36e5, h2 === 0 ? "Now" : `${h2}h`]) : [0, 2, 4, 6].map((dd) => [t1 - dd * 864e5, dd === 0 ? "Today" : new Date(t1 - dd * 864e5).toLocaleDateString(void 0, { weekday: "short" })]);
  return Z`
    <div class="dt-graph" style="--dc:${color || "var(--accent)"}">
      <svg viewBox="0 0 ${W2} ${H2}" preserveAspectRatio="none" data-h=${hours}>${q`
        <path d="${d2} L${W2} ${H2} L${X2(pts[0][0]).toFixed(1)} ${H2} Z" fill="var(--dc)" opacity="0.13"></path>
        <path d=${d2} fill="none" stroke="var(--dc)" stroke-width="2.2" vector-effect="non-scaling-stroke" stroke-linejoin="round"></path>`}</svg>
      <div class="dt-ticks">${ticks.reverse().map(([t3, l2]) => Z`<span style="left:${X2(t3) / W2 * 100}%">${l2}</span>`)}</div>
    </div>
    <div class="dt-stats">
      <div><small>Low</small><b>${f2(lo)}</b></div><div><small>Average</small><b>${f2(avg)}</b></div><div><small>High</small><b>${f2(hi)}</b></div>
    </div>`;
}
var moreLink = (c2, id) => Z`
  <button class="dt-more" @click=${() => {
  c2._popBack = c2._popReturn = null;
  c2._closeSheet(() => {
    c2._pop = null;
  });
  c2._moreInfo(id);
}}><ha-icon icon="mdi:tune-variant"></ha-icon><span>More in Home Assistant</span>
    <ha-icon icon="mdi:chevron-right"></ha-icon></button>`;
var rows = (list) => Z`<div class="dt-rows">${list.filter(Boolean).map(([icon2, k2, v2]) => Z`
  <div class="dt-row"><ha-icon icon=${icon2}></ha-icon><span>${k2}</span><b>${v2}</b></div>`)}</div>`;
var ESRI = "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas";
var mx = (lon, n2) => (lon + 180) / 360 * n2;
var my = (lat, n2) => {
  const r2 = lat * Math.PI / 180;
  return (1 - Math.log(Math.tan(r2) + 1 / Math.cos(r2)) / Math.PI) / 2 * n2;
};
function locMap(c2, lat, lon, acc) {
  const z2 = 15, H2 = 210, W2 = 900, T2 = 256, n2 = 2 ** z2, cx = mx(lon, n2), cy = my(lat, n2);
  const tiles = [];
  for (let i2 = Math.floor(cx - W2 / 2 / T2); i2 <= Math.floor(cx + W2 / 2 / T2); i2++)
    for (let j2 = Math.floor(cy - H2 / 2 / T2); j2 <= Math.floor(cy + H2 / 2 / T2); j2++)
      tiles.push([i2, j2, (i2 - cx) * T2, (j2 - cy) * T2]);
  const mpp = 156543.03 * Math.cos(lat * Math.PI / 180) / n2;
  const r2 = Math.max(10, (acc || 0) / mpp);
  const home = c2._st("zone.home"), ha = home && home.attributes;
  const hm2 = ha && ha.latitude != null ? [(mx(ha.longitude, n2) - cx) * T2, (my(ha.latitude, n2) - cy) * T2] : null;
  const showHome = hm2 && Math.abs(hm2[1]) < H2 / 2 - 12 && Math.hypot(hm2[0], hm2[1]) > 18;
  const sch = c2.getAttribute("scheme");
  const dark = sch ? sch === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  const base = dark ? "World_Dark_Gray_Base" : "World_Light_Gray_Base";
  const pos = ([x3, y2]) => `left:calc(50% + ${x3}px);top:calc(50% + ${y2}px)`;
  const data = { dark, lat, lon, acc: acc || 0, home: ha && ha.latitude != null ? [ha.latitude, ha.longitude] : null };
  return Z`<meridian-location-map style="height:${H2}px" .data=${data}>
    <div class="dt-map" style="height:${H2}px">
      <div class="dt-tiles">${tiles.map(([i2, j2, l2, t3]) => Z`<img style="${pos([l2, t3])}"
        src="${ESRI}/${base}/MapServer/tile/${z2}/${j2}/${(i2 % n2 + n2) % n2}" alt="" draggable="false">`)}</div>
      <i class="dt-acc" style="width:${r2 * 2}px;height:${r2 * 2}px"></i><i class="dt-pin"></i>
      ${showHome ? Z`<span class="dt-home" style="${pos(hm2)}"><ha-icon icon="mdi:home"></ha-icon></span>` : J}
      <small class="dt-osm">Esri, OpenStreetMap</small>
    </div></meridian-location-map>`;
}
function where(c2, e2) {
  const a2 = e2.attributes, dom = e2.entity_id.split(".")[0];
  const dev = dom === "person" ? a2.source : e2.entity_id;
  const de = c2._st(dev) || e2;
  const lat = a2.latitude ?? de.attributes.latitude, lon = a2.longitude ?? de.attributes.longitude;
  const home = c2._st("zone.home");
  const st2 = e2.state;
  const geo = dev && geocodeOf(c2, dev) && c2._st(geocodeOf(c2, dev));
  const addr = geo && !["unknown", "unavailable"].includes(geo.state) ? geo.state.split(",").slice(0, 2).join(",") : null;
  const place = st2 === "home" ? "Home" : st2 === "not_home" ? addr || "Away" : st2 === "unknown" ? "Unknown" : st2;
  const dist = lat != null && home && st2 !== "home" ? km({ latitude: lat, longitude: lon }, home.attributes) : null;
  const bat = dev && batteryOf(c2, dev), batE = bat && c2._st(bat), chg = dev && chargingOf(c2, dev) && c2._st(chargingOf(c2, dev));
  const lvl = batE ? Number(batE.state) : de.attributes.battery_level;
  return Z`
    <div class="dt-hero dt-where">
      ${lat != null ? locMap(c2, lat, lon, a2.gps_accuracy ?? de.attributes.gps_accuracy) : Z`<div class="dt-nomap"><ha-icon icon="mdi:map-marker-off-outline"></ha-icon>No location reported</div>`}
      <div class="dt-place"><b>${place}</b><span>${since(c2, new Date(e2.last_changed).getTime())}</span></div>
    </div>
    ${rows([
    dist != null && ["mdi:home-import-outline", "From home", dist < 1 ? `${Math.round(dist * 1e3)} m` : `${dist.toFixed(1)} km`],
    addr && st2 !== "not_home" && ["mdi:map-marker-outline", "Address", addr],
    lvl != null && isFinite(lvl) && ["mdi:battery-outline", "Battery", `${Math.round(lvl)}%${chg && chg.state !== "unknown" ? ` \xB7 ${chg.state.replace("Not Charging", "not charging").toLowerCase()}` : ""}`],
    (a2.gps_accuracy ?? de.attributes.gps_accuracy) != null && ["mdi:crosshairs-gps", "Accuracy", `\xB1${Math.round(a2.gps_accuracy ?? de.attributes.gps_accuracy)} m`],
    ["mdi:update", "Last update", ago(new Date(de.last_updated).getTime())]
  ])}`;
}
function update(c2, e2) {
  const a2 = e2.attributes, avail = e2.state === "on", busy = a2.in_progress;
  const holding = c2._dHold === e2.entity_id;
  const start = (ev) => {
    ev.preventDefault();
    c2._dHold = e2.entity_id;
    c2.requestUpdate();
    clearTimeout(c2._dHoldT);
    c2._dHoldT = setTimeout(() => {
      if (c2._dHold !== e2.entity_id) return;
      c2._dHold = null;
      c2._call("update", "install", { entity_id: e2.entity_id });
      c2.requestUpdate();
    }, 1200);
  };
  const stop = () => {
    if (c2._dHold) {
      c2._dHold = null;
      clearTimeout(c2._dHoldT);
      c2.requestUpdate();
    }
  };
  const summary = (a2.release_summary || "").replace(/<[^>]+>/g, "").trim();
  return Z`
    <div class="dt-hero dt-upd ${avail ? "avail" : ""}">
      <span class="dt-chip">${busy ? "Installing\u2026" : avail ? "Update available" : "Up to date"}</span>
      <div class="dt-vers"><span>${a2.installed_version || "\u2013"}</span>${avail ? Z`<ha-icon icon="mdi:arrow-right"></ha-icon><b>${a2.latest_version}</b>` : J}</div>
      <small>${a2.title || ""}</small>
      ${busy && a2.update_percentage != null ? Z`<div class="dt-bar"><i style="width:${a2.update_percentage}%"></i></div>` : J}
    </div>
    ${summary ? Z`<div class="pop-sub">What's new</div><div class="dt-notes">${summary}</div>` : J}
    ${a2.release_url ? Z`<a class="dt-more" href=${a2.release_url} target="_blank" rel="noreferrer"><ha-icon icon="mdi:text-box-outline"></ha-icon>
      <span>Release notes</span><ha-icon icon="mdi:open-in-new"></ha-icon></a>` : J}
    ${avail && !busy ? Z`
      <button class="dt-install ${holding ? "holding" : ""}" @pointerdown=${start} @pointerup=${stop} @pointerleave=${stop} @pointercancel=${stop}
        @contextmenu=${(ev) => ev.preventDefault()}>
        <i></i><span>${holding ? "Keep holding\u2026" : `Hold to install ${a2.latest_version}`}</span></button>
      <div class="dt-hint">Home Assistant restarts while it installs.</div>` : J}`;
}
function onOff(c2, e2) {
  const list = hist(c2, e2.entity_id, 24);
  const t1 = Date.now(), t0 = t1 - 24 * 36e5;
  const segs = [];
  let count2 = 0;
  if (list) {
    const ch = [...list, { t: t1, s: e2.state }];
    ch.forEach((p2, i2) => {
      if (p2.s === "on" && i2 < ch.length - 1) segs.push([Math.max(p2.t, t0), ch[i2 + 1].t]);
      if (p2.s === "on" && i2 > 0 && ch[i2 - 1].s !== "on") count2++;
    });
  }
  const recent = (list || []).filter((p2, i2, a2) => i2 > 0 && p2.s !== a2[i2 - 1].s && ["on", "off"].includes(p2.s)).slice(-5).reverse();
  return {
    list,
    segs,
    count: count2,
    recent,
    total: segs.reduce((n2, [a2, b2]) => n2 + (b2 - a2), 0),
    line: Z`
      <div class="dt-line">${segs.map(([a2, b2]) => Z`<i style="left:${(a2 - t0) / (t1 - t0) * 100}%;width:${Math.max(0.8, (b2 - a2) / (t1 - t0) * 100)}%"></i>`)}</div>
      <div class="dt-ticks static"><span>24h ago</span><span>12h</span><span>Now</span></div>`
  };
}
var dur = (ms2) => {
  const m2 = Math.round(ms2 / 6e4);
  return m2 < 60 ? `${m2} min` : `${Math.floor(m2 / 60)} h${m2 % 60 ? ` ${m2 % 60} min` : ""}`;
};
function contact(c2, e2) {
  const open = e2.state === "on", dc = e2.attributes.device_class;
  const door = dc === "door" || dc === "garage_door";
  const { list, count: opens, recent, line } = onOff(c2, e2);
  const bat = batteryOf(c2, e2.entity_id), batE = bat && c2._st(bat);
  return Z`
    <div class="dt-hero dt-contact ${open ? "open" : ""}">
      <ha-icon icon=${door ? open ? "mdi:door-open" : "mdi:door-closed" : open ? "mdi:window-open-variant" : "mdi:window-closed-variant"}></ha-icon>
      <div><b>${open ? "Open" : "Shut"}</b><span>${since(c2, new Date(e2.last_changed).getTime())}</span></div>
    </div>
    <div class="pop-sub">Last 24 hours${list ? ` \xB7 opened ${opens} time${opens === 1 ? "" : "s"}` : ""}</div>
    ${line}
    ${recent.length ? rows(recent.map((p2) => [p2.s === "on" ? "mdi:arrow-up-bold-outline" : "mdi:arrow-down-bold-outline", p2.s === "on" ? "Opened" : "Shut", clock2(c2, p2.t)])) : J}
    ${batE ? rows([["mdi:battery-outline", "Sensor battery", `${Math.round(Number(batE.state))}%`]]) : J}`;
}
function toggle(c2, e2, s2) {
  const on = e2.state === "on", dead = ["unavailable", "unknown"].includes(e2.state);
  const { list, count: count2, recent, total, line } = onOff(c2, e2);
  const sib = sameDevice(c2, e2.entity_id).map((k2) => c2._st(k2));
  const pw = sib.find((x3) => x3.attributes.device_class === "power");
  const en = sib.find((x3) => x3.attributes.device_class === "energy");
  const icon2 = s2.icon || e2.attributes.icon || "mdi:power-plug";
  return Z`
    <button class="dt-hero dt-switch ${on ? "on" : ""}" ?disabled=${dead}
            @click=${() => c2._call("homeassistant", "toggle", { entity_id: e2.entity_id })}>
      <span class="dt-knob"><ha-icon icon=${icon2}></ha-icon></span>
      <div><b>${dead ? "Unavailable" : on ? "On" : "Off"}</b><span>${since(c2, new Date(e2.last_changed).getTime())}</span></div>
      <i class="dt-sw"><u></u></i>
    </button>
    <div class="pop-sub">Last 24 hours${list ? ` \xB7 on for ${dur(total)}${count2 ? `, switched on ${count2} time${count2 === 1 ? "" : "s"}` : ""}` : ""}</div>
    ${line}
    ${pw || en ? rows([
    pw && ["mdi:flash-outline", "Using now", c2._fmt(pw)],
    en && ["mdi:lightning-bolt-outline", "Energy", c2._fmt(en)]
  ]) : J}
    ${pw ? graph(c2, pw.entity_id, null, " W", "#f39a43", 24) : J}
    ${recent.length ? rows(recent.map((p2) => [p2.s === "on" ? "mdi:power" : "mdi:power-off", p2.s === "on" ? "Turned on" : "Turned off", clock2(c2, p2.t)])) : J}`;
}
function battery(c2, e2) {
  const v2 = Number(e2.state), a2 = e2.attributes;
  const chg = chargingOf(c2, e2.entity_id) && c2._st(chargingOf(c2, e2.entity_id));
  const col = v2 < 10 ? "#e5484d" : v2 <= 25 ? "#f39a43" : "#3f8f63";
  const week = !chg ? hist(c2, e2.entity_id, 168) : null;
  let left = null;
  if (week && week.length > 1) {
    const first = week.find((p2) => isFinite(Number(p2.s)));
    if (first) {
      const days = (Date.now() - first.t) / 864e5, drop = Number(first.s) - v2;
      if (days > 2 && drop > 0.5) left = v2 / (drop / days);
    }
  }
  const leftTxt = left == null ? null : left > 120 ? "Months" : left > 21 ? `About ${Math.round(left / 7)} weeks` : `About ${Math.round(left)} days`;
  return Z`
    <div class="dt-hero dt-bat" style="--bc:${col}">
      <div class="dt-cell"><i style="width:${Math.max(3, Math.min(100, v2))}%"></i></div>
      <div><b>${isFinite(v2) ? `${Math.round(v2)}%` : "\u2013"}</b><span>${chg && !["unknown", "unavailable"].includes(chg.state) ? chg.state : v2 < 10 ? "Low, replace soon" : "Battery"}</span></div>
    </div>
    ${rangeTabs(c2)}
    ${graph(c2, e2.entity_id, null, "%", col)}
    ${rows([
    leftTxt && ["mdi:timer-sand", "Lasts", `${leftTxt} at this rate`],
    a2.battery_size && ["mdi:battery-unknown", "Takes", `${a2.battery_quantity ? `${a2.battery_quantity} \xD7 ` : ""}${a2.battery_size}`],
    ["mdi:update", "Last report", ago(new Date(e2.last_updated).getTime())]
  ])}`;
}
function number(c2, e2, s2) {
  const a2 = e2.attributes, attr = s2.attr;
  const v2 = Number(attr ? a2[attr] : e2.state);
  const unit = attr ? /temp/.test(attr) ? "\xB0" : /humid/.test(attr) ? "%" : "" : a2.unit_of_measurement === "\xB0C" ? "\xB0" : a2.unit_of_measurement === "%" ? "%" : a2.unit_of_measurement ? ` ${a2.unit_of_measurement}` : "";
  const id = e2.entity_id, dc = a2.device_class || "";
  const which = /pm2_5|pm25/.test(id) ? "pm25" : /voc/.test(id) ? "voc" : /moisture|soil.*humid/.test(id) || dc === "moisture" ? "moisture" : dc === "temperature" || attr === "current_temperature" ? "temperature" : dc === "humidity" || attr === "current_humidity" ? "humidity" : null;
  const verdict = which && isFinite(v2) ? AIR[which](v2) : null;
  const col = which === "temperature" ? "#f39a43" : which === "humidity" || which === "moisture" ? "#3f86f2" : which === "pm25" ? "#3f8f63" : which === "voc" ? "#1fb39b" : "var(--accent)";
  return Z`
    <div class="dt-hero dt-num" style="--dc:${col}">
      <b>${count(v2, 1)}<em>${unit.trim()}</em></b>
      <span>${verdict || ""}</span><small>Updated ${ago(new Date(e2.last_updated).getTime())}</small>
    </div>
    ${rangeTabs(c2)}
    ${graph(c2, id, attr, unit.trim() === "%" ? "%" : unit.trim() === "\xB0" ? "\xB0" : "", col)}`;
}
function climate(c2, e2, s2) {
  const a2 = e2.attributes;
  return Z`
    <div class="dt-hero dt-thermo">${c2._thermostat(e2.entity_id)}</div>
    ${a2.current_humidity != null ? rows([["mdi:water-percent", "Humidity", `${Math.round(a2.current_humidity)}%`]]) : J}
    ${rangeTabs(c2)}
    ${graph(c2, e2.entity_id, s2.attr || "current_temperature", s2.attr === "current_humidity" ? "%" : "\xB0", s2.attr === "current_humidity" ? "#3f86f2" : "#f39a43")}`;
}
function plain(c2, e2) {
  return Z`
    <div class="dt-hero dt-num"><b class="txt">${c2._fmt(e2)}</b><small>Changed ${ago(new Date(e2.last_changed).getTime())}</small></div>`;
}
function detailSection(c2, s2) {
  const e2 = c2._st(s2.entity);
  if (!e2) return Z`<div class="dt-hero dt-num"><b class="txt">Not available</b></div>`;
  const k2 = kindOf(e2, s2);
  const body = k2 === "where" ? where(c2, e2) : k2 === "update" ? update(c2, e2) : k2 === "climate" ? climate(c2, e2, s2) : k2 === "contact" ? contact(c2, e2) : k2 === "switch" ? toggle(c2, e2, s2) : k2 === "battery" ? battery(c2, e2) : k2 === "number" ? number(c2, e2, s2) : plain(c2, e2);
  return Z`<div class="dt">${body}${moreLink(c2, s2.entity)}</div>`;
}
var DETAIL_CSS = o`
  .dt { display: flex; flex-direction: column; gap: 12px; padding-bottom: 4px; }
  .dt-hero { border-radius: 22px; background: var(--card); overflow: hidden; }
  .dt-where { display: flex; flex-direction: column; }
  .dt-map { position: relative; height: 190px; overflow: hidden; background: #dde3ea; }
  .dt-tiles { position: absolute; inset: 0; }
  .dt-acc { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); border-radius: 50%;
            background: color-mix(in srgb, var(--accent) 18%, transparent); border: 1px solid color-mix(in srgb, var(--accent) 45%, transparent); }
  .dt-pin { position: absolute; left: 50%; top: 50%; width: 16px; height: 16px; transform: translate(-50%, -50%); border-radius: 50%;
            background: var(--accent); border: 3px solid #fff; box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35); }
  .dt-tiles img { position: absolute; display: block; width: 256px; height: 256px; max-width: none; user-select: none; }
  .dt-home { position: absolute; z-index: 1; transform: translate(-50%, -50%); width: 26px; height: 26px; border-radius: 50%; display: grid; place-items: center;
             background: #fff; color: #3f8f63; box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3); --mdc-icon-size: 16px; }
  .dt-osm { position: absolute; right: 6px; bottom: 4px; font-size: 9px; color: #333; background: rgba(255, 255, 255, 0.7); padding: 1px 4px; border-radius: 4px; }
  .dt-nomap { height: 110px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; color: var(--muted); font-weight: 600; }
  .dt-place { display: flex; flex-direction: column; padding: 12px 16px 14px; }
  .dt-place b { font-size: 22px; font-weight: 700; line-height: 1.2; }
  .dt-place span, .dt-contact span, .dt-bat span { font-size: 13px; color: var(--muted); margin-top: 2px; }
  .dt-rows { display: flex; flex-direction: column; border-radius: 18px; background: var(--card); padding: 4px 14px; }
  .dt-row { display: grid; grid-template-columns: 22px 1fr auto; gap: 10px; align-items: center; padding: 10px 0; font-size: 15px; }
  .dt-row + .dt-row { border-top: 1px solid var(--track); }
  .dt-row ha-icon { --mdc-icon-size: 20px; color: var(--muted); }
  .dt-row b { font-weight: 600; text-align: right; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 190px; }
  .dt-more { display: grid; grid-template-columns: 22px 1fr auto; gap: 10px; align-items: center; padding: 12px 14px; border-radius: 18px;
             background: var(--card); color: var(--ink); font: inherit; font-size: 15px; font-weight: 600; text-decoration: none; text-align: left; }
  .dt-more ha-icon { --mdc-icon-size: 20px; color: var(--muted); }
  .dt-upd { padding: 16px; display: flex; flex-direction: column; gap: 6px; }
  .dt-upd.avail { background: color-mix(in srgb, #e5484d 12%, var(--card)); }
  .dt-chip { align-self: flex-start; font-size: 12px; font-weight: 700; padding: 4px 10px; border-radius: 999px; background: var(--accent-soft); color: var(--accent); }
  .dt-upd.avail .dt-chip { background: color-mix(in srgb, #e5484d 18%, var(--card)); color: #e5484d; }
  .dt-vers { display: flex; align-items: center; gap: 8px; font-size: 26px; font-weight: 700; }
  .dt-vers span { color: var(--muted); font-weight: 600; } .dt-vers ha-icon { color: var(--muted); }
  .dt-upd small { font-size: 13px; color: var(--muted); }
  .dt-bar, .dt-cell { height: 10px; border-radius: 999px; background: var(--track); overflow: hidden; }
  .dt-bar i { display: block; height: 100%; background: var(--accent); }
  .dt-notes { font-size: 14px; line-height: 1.45; padding: 12px 14px; border-radius: 18px; background: var(--card); white-space: pre-line;
              max-height: 180px; overflow: auto; }
  .dt-install { position: relative; overflow: hidden; height: 54px; border-radius: 18px; border: 0; font: inherit; font-size: 16px; font-weight: 700;
                color: #fff; background: #e5484d; touch-action: none; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; }
  .dt-install i { position: absolute; inset: 0; width: 0; background: rgba(255, 255, 255, 0.28); }
  .dt-install.holding i { width: 100%; transition: width 1.2s linear; }
  .dt-install span { position: relative; }
  .dt-hint { font-size: 12px; color: var(--muted); text-align: center; margin-top: -4px; }
  .dt-contact { display: flex; align-items: center; gap: 14px; padding: 16px; }
  .dt-contact ha-icon { --mdc-icon-size: 40px; color: #3f8f63; }
  .dt-contact.open { background: color-mix(in srgb, var(--warm) 16%, var(--card)); }
  .dt-contact.open ha-icon, .dt-contact.open b { color: color-mix(in srgb, var(--warm) 85%, var(--ink)); }
  .dt-contact div, .dt-bat > div:last-child { display: flex; flex-direction: column; }
  .dt-contact b, .dt-bat b { font-size: 28px; font-weight: 700; line-height: 1.1; }
  .dt-switch { display: flex; align-items: center; gap: 14px; padding: 16px; border: 0; width: 100%; text-align: left;
    font: inherit; color: var(--ink); cursor: pointer; transition: background 0.25s; }
  .dt-switch:disabled { cursor: default; opacity: 0.6; }
  .dt-switch > div { display: flex; flex-direction: column; flex: 1; min-width: 0; }
  .dt-switch b { font-size: 28px; font-weight: 700; line-height: 1.1; }
  .dt-switch span { font-size: 13px; color: var(--muted); margin-top: 2px; }
  .dt-knob { display: grid; place-items: center; width: 52px; height: 52px; border-radius: 50%; margin: 0 !important;
    background: color-mix(in srgb, var(--muted) 14%, transparent); transition: background 0.25s, color 0.25s; }
  .dt-knob ha-icon { --mdc-icon-size: 28px; color: var(--muted); }
  .dt-switch.on { background: color-mix(in srgb, var(--warm) 16%, var(--card)); }
  .dt-switch.on .dt-knob { background: var(--warm); }
  .dt-switch.on .dt-knob ha-icon { color: #fff; }
  .dt-sw { position: relative; flex: none; width: 52px; height: 30px; border-radius: 15px;
    background: color-mix(in srgb, var(--muted) 30%, transparent); transition: background 0.25s; }
  .dt-sw u { position: absolute; top: 3px; left: 3px; width: 24px; height: 24px; border-radius: 50%; background: #fff;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25); transition: transform 0.25s cubic-bezier(0.32, 0.72, 0, 1); }
  .dt-switch.on .dt-sw { background: var(--warm); }
  .dt-switch.on .dt-sw u { transform: translateX(22px); }
  .dt-line { position: relative; height: 26px; border-radius: 10px; background: var(--card); overflow: hidden; }
  .dt-line i { position: absolute; top: 4px; bottom: 4px; border-radius: 6px; background: var(--warm); }
  .dt-bat { display: flex; align-items: center; gap: 16px; padding: 16px; }
  .dt-cell { width: 92px; height: 40px; border-radius: 10px; padding: 4px; position: relative; flex: none; background: var(--track); overflow: visible; }
  .dt-cell::after { content: ""; position: absolute; right: -6px; top: 13px; width: 4px; height: 14px; border-radius: 0 3px 3px 0; background: var(--track); }
  .dt-cell i { display: block; height: 100%; border-radius: 6px; background: var(--bc); }
  .dt-num { display: flex; flex-direction: column; padding: 16px; }
  .dt-num b { font-size: 46px; font-weight: 700; line-height: 1; color: color-mix(in srgb, var(--dc, var(--accent)) 80%, var(--ink)); }
  .dt-num b.txt { font-size: 28px; color: var(--ink); }
  .dt-num em { font-style: normal; font-size: 24px; margin-left: 2px; }
  .dt-num span { font-size: 16px; font-weight: 600; margin-top: 6px; }
  .dt-num small { font-size: 13px; color: var(--muted); margin-top: 2px; }
  .dt-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; padding: 4px; border-radius: 14px; background: var(--card); }
  .dt-tabs button { border: 0; font: inherit; font-size: 14px; font-weight: 600; padding: 8px; border-radius: 10px; background: none; color: var(--muted); }
  .dt-tabs button.on { background: var(--accent-soft); color: var(--accent); }
  .dt-graph { position: relative; padding: 12px 12px 22px; border-radius: 18px; background: var(--card); overflow: hidden; }
  .dt-graph svg { display: block; width: 100%; height: 120px; }
  .dt-empty { height: 120px; display: grid; place-items: center; color: var(--muted); font-size: 14px; padding: 12px; }
  .dt-ticks { position: absolute; left: 12px; right: 12px; bottom: 4px; height: 14px; }
  .dt-ticks span { position: absolute; transform: translateX(-50%); font-size: 11px; color: var(--muted); white-space: nowrap; }
  .dt-ticks span:first-child { transform: none; } .dt-ticks span:last-child { transform: translateX(-100%); }
  .dt-ticks.static { position: static; display: flex; justify-content: space-between; height: auto; margin-top: -6px; }
  .dt-ticks.static span { position: static; transform: none; }
  .dt-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
  .dt-stats div { display: flex; flex-direction: column; padding: 10px 12px; border-radius: 16px; background: var(--card); }
  .dt-stats small { font-size: 11px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: var(--muted); }
  .dt-stats b { font-size: 18px; font-weight: 700; }
  .dt-thermo { padding: 14px; }
  .dt-thermo .thermo { padding: 0; background: none; box-shadow: none; }
`;

// www/weather-page.js
var DEFAULTS = {
  name: "South Melbourne",
  weather: "weather.outdoor_south_melbourne",
  // daily forecast + current condition
  hourly: "weather.outdoor_south_melbourne_hourly",
  detail: "weather.forecast_home",
  // pressure (met.no)
  forecast: "bom_south_melbourne",
  // sensor.<forecast>_<kind>_0
  observations: "bom_olympic_park",
  // sensor.<observations>_<kind>
  warnings: "sensor.bom_south_melbourne_warnings",
  rain: "sensor.rain_next_hour",
  latitude: -37.83,
  longitude: 144.953
};
var AWAY_KM = 50;
var kmBetween = (a2, b2, c2, d2) => {
  const r2 = Math.PI / 180, x3 = Math.sin((c2 - a2) * r2 / 2) ** 2 + Math.cos(a2 * r2) * Math.cos(c2 * r2) * Math.sin((d2 - b2) * r2 / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(x3));
};
var LABEL2 = {
  "sunny": "Sunny",
  "clear-night": "Clear",
  "partlycloudy": "Partly cloudy",
  "cloudy": "Cloudy",
  "fog": "Fog",
  "rainy": "Showers",
  "pouring": "Heavy rain",
  "lightning": "Thunderstorms",
  "lightning-rainy": "Storms",
  "snowy": "Snow",
  "snowy-rainy": "Sleet",
  "hail": "Hail",
  "windy": "Windy",
  "windy-variant": "Windy",
  "exceptional": "Severe weather"
};
var ICONS = new Set(Object.keys(LABEL2));
var POINTS = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
var bearing = (b2) => typeof b2 === "number" ? b2 : POINTS.indexOf(String(b2 || "").toUpperCase()) * 22.5;
var DAY2 = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
var hourLabel2 = (d2) => `${d2.getHours() % 12 || 12}${d2.getHours() < 12 ? "am" : "pm"}`;
var clock3 = (d2) => `${d2.getHours() % 12 || 12}:${String(d2.getMinutes()).padStart(2, "0")} ${d2.getHours() < 12 ? "am" : "pm"}`;
var num3 = (v2) => {
  const n2 = parseFloat(v2);
  return isFinite(n2) ? n2 : null;
};
var round2 = (v2) => v2 == null ? "\u2013" : Math.round(v2);
function tempColour(t3) {
  const stops = [[0, [94, 148, 255]], [10, [92, 200, 235]], [17, [120, 214, 160]], [23, [250, 210, 90]], [30, [255, 150, 60]], [38, [240, 70, 60]]];
  if (t3 <= stops[0][0]) return `rgb(${stops[0][1]})`;
  for (let i2 = 1; i2 < stops.length; i2++) {
    if (t3 <= stops[i2][0]) {
      const [a2, ca] = stops[i2 - 1], [b2, cb] = stops[i2], k2 = (t3 - a2) / (b2 - a2);
      return `rgb(${ca.map((c2, j2) => Math.round(c2 + (cb[j2] - c2) * k2))})`;
    }
  }
  return `rgb(${stops[stops.length - 1][1]})`;
}
function moon(d2 = /* @__PURE__ */ new Date()) {
  const p2 = ((d2.getTime() / 864e5 + 24405875e-1 - 24515501e-1) / 29.530588853 % 1 + 1) % 1;
  const name = p2 < 0.034 || p2 > 0.966 ? "New moon" : p2 < 0.216 ? "Waxing crescent" : p2 < 0.284 ? "First quarter" : p2 < 0.466 ? "Waxing gibbous" : p2 < 0.534 ? "Full moon" : p2 < 0.716 ? "Waning gibbous" : p2 < 0.784 ? "Last quarter" : "Waning crescent";
  return { phase: p2, name, lit: Math.round((1 - Math.cos(p2 * 2 * Math.PI)) / 2 * 100) };
}
var worldPx = (lat, lon, z2) => {
  const n2 = 256 * 2 ** z2, s2 = Math.sin(lat * Math.PI / 180);
  return [(lon + 180) / 360 * n2, (0.5 - Math.log((1 + s2) / (1 - s2)) / (4 * Math.PI)) * n2];
};
var MeridianWeather = class extends dt {
  static get properties() {
    return {
      hass: { attribute: false },
      _homeD: { state: true },
      _homeH: { state: true },
      _tab: { state: true },
      _frames: { state: true },
      _frame: { state: true },
      _away: { state: true }
    };
  }
  static getStubConfig() {
    return {};
  }
  setConfig(c2) {
    this._config = Object.assign({}, DEFAULTS, c2 || {});
    this._tab = this._tab || "conditions";
  }
  getCardSize() {
    return 30;
  }
  getGridOptions() {
    return { columns: "full", rows: "auto" };
  }
  connectedCallback() {
    super.connectedCallback();
    this._radar();
    this._radarTimer = setInterval(() => this._radar(), 10 * 6e4);
    this._tick = setInterval(() => this.requestUpdate(), 6e4);
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    for (const u2 of [this._unsubD, this._unsubH]) if (u2) u2.then((f2) => f2()).catch(() => {
    });
    this._unsubD = this._unsubH = null;
    clearInterval(this._radarTimer);
    clearInterval(this._tick);
    clearInterval(this._anim);
  }
  updated() {
    if (!this.hass || this._unsubD) return;
    const sub = (type, entity, set) => this.hass.connection.subscribeMessage(
      (m2) => set(m2.forecast || []),
      { type: "weather/subscribe_forecast", forecast_type: type, entity_id: entity }
    );
    this._unsubD = sub("daily", this._config.weather, (f2) => {
      this._homeD = f2;
    });
    this._unsubH = sub("hourly", this._config.hourly, (f2) => {
      this._homeH = f2;
    });
  }
  // ---- away from home: Open-Meteo for wherever the viewer's phone is --------------------------
  willUpdate(changed) {
    if (changed.has("hass") && this.hass) this._where();
  }
  _where() {
    const h2 = this.hass, me = h2.user && Object.values(h2.states).find((s2) => s2.entity_id.startsWith("person.") && s2.attributes.user_id === h2.user.id);
    const home = h2.states["zone.home"], a2 = me && me.attributes, z2 = home && home.attributes;
    const far = a2 && z2 && a2.latitude != null && z2.latitude != null && kmBetween(a2.latitude, a2.longitude, z2.latitude, z2.longitude) > AWAY_KM;
    if (!far) {
      if (bomDown(h2, this._config.weather)) {
        const last2 = this._awayAt;
        if (last2 && last2.home && Date.now() - last2.t < 15 * 6e4) return;
        this._awayAt = { t: Date.now(), home: true };
        this._openMeteo(this._config.latitude, this._config.longitude, this._config.name, true).catch(() => {
          this._awayAt = null;
        });
        return;
      }
      if (this._away) this._away = null;
      this._awayAt = null;
      return;
    }
    const last = this._awayAt;
    if (last && Date.now() - last.t < 15 * 6e4 && kmBetween(last.lat, last.lon, a2.latitude, a2.longitude) < 10) return;
    this._awayAt = { t: Date.now(), lat: a2.latitude, lon: a2.longitude };
    const geo = a2.source && h2.states[`sensor.${a2.source.split(".")[1]}_geocoded_location`];
    const ga = geo ? geo.attributes : {};
    const name = ga.Locality || ga["Sub Administrative Area"] || ga["Administrative Area"] || ga.Country || "Current location";
    this._openMeteo(a2.latitude, a2.longitude, name).catch(() => {
      this._awayAt = null;
    });
  }
  async _openMeteo(lat, lon, name, home = false) {
    const r2 = await openMeteo(lat, lon, this._config);
    this._away = { name, lat, lon, home, ...r2 };
  }
  get _daily() {
    return this._away ? this._away.daily : this._homeD;
  }
  get _hourly() {
    return this._away ? this._away.hourly : this._homeH;
  }
  _lat() {
    return this._away ? this._away.lat : this._config.latitude;
  }
  _lon() {
    return this._away ? this._away.lon : this._config.longitude;
  }
  // away, only Open-Meteo's made-up states count: nothing of home's leaks in
  // at home with BoM down, everything Open-Meteo doesn't cover (sun, Pirate Weather) is still home's
  _st(id) {
    if (!this._away) return this.hass && this.hass.states[id];
    return this._away.states[id] || (this._away.home && this.hass ? this.hass.states[id] : void 0);
  }
  _v(id) {
    const s2 = this._st(id);
    return s2 ? num3(s2.state) : null;
  }
  _obs(k2) {
    return this._v(`sensor.${this._config.observations}_${k2}`);
  }
  _fc(k2) {
    const s2 = this._st(`sensor.${this._config.forecast}_${k2}_0`);
    return s2 && !["unknown", "unavailable"].includes(s2.state) ? s2.state : null;
  }
  _sun() {
    const t3 = (k2) => {
      const v2 = this._fc(`astronomical_${k2}_time`);
      return v2 ? new Date(v2) : null;
    };
    return { rise: t3("sunrise"), set: t3("sunset") };
  }
  _night(d2 = /* @__PURE__ */ new Date()) {
    const { rise, set } = this._sun();
    if (!rise || !set) return (this._st("sun.sun") || {}).state === "below_horizon";
    const m2 = d2.getHours() * 60 + d2.getMinutes();
    return m2 < rise.getHours() * 60 + rise.getMinutes() || m2 > set.getHours() * 60 + set.getMinutes();
  }
  _icon(cond, night) {
    let c2 = ICONS.has(cond) ? cond : "cloudy";
    if (night && c2 === "sunny") c2 = "clear-night";
    return `/local/weather/${c2}.svg`;
  }
  // ---- radar ---------------------------------------------------------------------------------
  async _radar() {
    try {
      const r2 = await (await fetch("https://api.rainviewer.com/public/weather-maps.json")).json();
      this._host = r2.host;
      this._frames = (r2.radar && r2.radar.past || []).slice(-10);
      this._frame = this._frames.length - 1;
      clearInterval(this._anim);
      let hold = 0;
      this._anim = setInterval(() => {
        if (!this._frames || !this._frames.length) return;
        if (this._frame === this._frames.length - 1 && hold++ < 3) return;
        hold = 0;
        this._frame = (this._frame + 1) % this._frames.length;
      }, 600);
    } catch (e2) {
      this._frames = [];
    }
  }
  // RainViewer's free tiles draw the faintest returns in beige; repaint those as Apple's pale blue.
  // Tiles come back as data URLs once recoloured (the original is shown until then).
  _tint(url) {
    this._tints = this._tints || /* @__PURE__ */ new Map();
    const done = this._tints.get(url);
    if (done) return done === true ? url : done;
    this._tints.set(url, true);
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const cv = document.createElement("canvas");
        cv.width = img.width;
        cv.height = img.height;
        const cx = cv.getContext("2d");
        cx.drawImage(img, 0, 0);
        const d2 = cx.getImageData(0, 0, cv.width, cv.height), px = d2.data;
        for (let i2 = 0; i2 < px.length; i2 += 4) {
          const [r2, g2, b2] = [px[i2], px[i2 + 1], px[i2 + 2]];
          if (px[i2 + 3] && r2 > b2 + 20 && g2 > b2 + 8 && Math.abs(r2 - g2) < 40) {
            px[i2] = 150;
            px[i2 + 1] = 200;
            px[i2 + 2] = 255;
            px[i2 + 3] = Math.round(px[i2 + 3] * 0.55);
          }
        }
        cx.putImageData(d2, 0, 0);
        this._tints.set(url, cv.toDataURL());
        if (this._tints.size > 400) this._tints.delete(this._tints.keys().next().value);
        this.requestUpdate();
      } catch (e2) {
      }
    };
    img.src = url;
    return url;
  }
  _dark() {
    const a2 = this.getAttribute("scheme");
    return a2 ? a2 === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  _map() {
    const Z2 = 8;
    const [px, py] = worldPx(this._lat(), this._lon(), Z2);
    const tx = Math.floor(px / 256), ty = Math.floor(py / 256), x0 = tx - 2, y0 = ty - 1;
    const base = [], labels = [], esri = `https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_${this._dark() ? "Dark" : "Light"}_Gray_`;
    for (let x3 = x0; x3 <= tx + 2; x3++) for (let y2 = y0; y2 <= ty + 1; y2++) {
      const at2 = `left:${(x3 - x0) * 256}px;top:${(y2 - y0) * 256}px`;
      base.push(Z`<img src="${esri}Base/MapServer/tile/${Z2}/${y2}/${x3}" style=${at2} alt="">`);
      labels.push(Z`<img class="lbl" src="${esri}Reference/MapServer/tile/${Z2}/${y2}/${x3}" style=${at2} alt="">`);
    }
    const radar = [];
    if (this._frames && this._host) {
      const X0 = Math.floor(x0 / 2), Y0 = Math.floor(y0 / 2);
      this._frames.forEach((f3, i2) => {
        for (let X2 = X0; X2 <= Math.floor((tx + 2) / 2); X2++) for (let Y2 = Y0; Y2 <= Math.floor((ty + 1) / 2); Y2++)
          radar.push(Z`<img class="rad ${i2 === this._frame ? "on" : ""}" src="${this._tint(`${this._host}${f3.path}/256/7/${X2}/${Y2}/2/1_1.png`)}"
            style="left:${X2 * 512 - x0 * 256}px;top:${Y2 * 512 - y0 * 256}px" alt="">`);
      });
    }
    const f2 = this._frames && this._frames[this._frame];
    return Z`${this._sec("mdi:radar", "Rain radar")}
      <div class="card map"><div class="mapbox">
        <div class="tiles" style="transform:translate(${-(px - x0 * 256)}px, ${-(py - y0 * 256)}px)">${base}${radar}${labels}</div>
        <div class="home"></div>
        ${f2 ? Z`<div class="stamp">${clock3(new Date(f2.time * 1e3))}</div>` : J}
        <div class="credit">Esri, HERE, Garmin · RainViewer</div>
      </div></div>`;
  }
  // a section heading, as on the phone dashboard: icon, name, and anything on the right
  _sec(icon2, title, right = J) {
    return Z`<div class="sec"><ha-icon icon=${icon2}></ha-icon><span>${title}</span>${right}</div>`;
  }
  // ---- sections ------------------------------------------------------------------------------
  _hero(cond, night) {
    const temp = this._obs("temp") ?? (this._st(this._config.weather) || { attributes: {} }).attributes.temperature;
    const today = (this._daily || [])[0] || {};
    const hi = Math.max(...[today.temperature, this._obs("max_temp")].filter((v2) => v2 != null));
    const lo = Math.min(...[today.templow, this._obs("min_temp")].filter((v2) => v2 != null));
    const short = this._fc("short_text"), feels = this._obs("temp_feels_like");
    return Z`<div class="card hero">
      <div class="here"><ha-icon icon=${this._away && !this._away.home ? "mdi:navigation-variant" : "mdi:home-outline"}></ha-icon>
        ${this._away && !this._away.home ? Z`${this._away.name}<span class="tag">My location</span>` : this._config.name}</div>
      <div class="hero-main">
        <div class="big" style="--t:${tempColour(temp ?? 18)}">${round2(temp)}<span>°</span></div>
        <img class="hero-ico" src=${this._icon(cond, night)} alt=""></div>
      <div class="cond">${short ? short.replace(/\.$/, "") : LABEL2[cond] || ""}</div>
      <div class="chips">
        <span class="chip"><ha-icon icon="mdi:arrow-up"></ha-icon>${isFinite(hi) ? round2(hi) : "\u2013"}°</span>
        <span class="chip"><ha-icon icon="mdi:arrow-down"></ha-icon>${isFinite(lo) ? round2(lo) : "\u2013"}°</span>
        ${feels != null ? Z`<span class="chip"><ha-icon icon="mdi:thermometer"></ha-icon>Feels ${round2(feels)}°</span>` : J}
      </div>
    </div>`;
  }
  _warnings() {
    const s2 = this._st(this._config.warnings), list = s2 && s2.attributes.warnings || [];
    return list.map((w2) => {
      const prod = String(w2.id || "").split("_").pop();
      const until = w2.expiry_time ? new Date(w2.expiry_time) : null;
      const major = w2.warning_group_type === "major";
      return Z`<a class="card row warn ${major ? "major" : ""}" href="https://www.bom.gov.au/products/${prod}.shtml" target="_blank" rel="noreferrer">
        <span class="ico"><ha-icon icon="mdi:alert"></ha-icon></span>
        <span class="txt"><b>${w2.short_title || w2.title}</b>
          <small>${w2.title}${until ? Z` Until ${DAY2[until.getDay()]} ${clock3(until)}.` : J}</small></span>
        <ha-icon class="go" icon="mdi:chevron-right"></ha-icon></a>`;
    });
  }
  _nextHour() {
    const s2 = this._st(this._config.rain);
    const pts = (s2 && s2.attributes.data || []).slice(0, 60);
    if (!pts.length) return J;
    const wet = pts.some((p2) => p2.precipProbability >= 0.15 && p2.precipIntensity >= 0.05);
    if (!wet) return Z`<div class="card row"><span class="ico"><ha-icon icon="mdi:umbrella-closed-variant"></ha-icon></span>
      <span class="txt"><b>No rain in the next hour</b><small>Pirate Weather, minute by minute</small></span></div>`;
    const h2 = (i2) => i2 <= 0 ? 0 : i2 <= 0.5 ? i2 / 0.5 / 3 : i2 <= 4 ? 1 / 3 + (i2 - 0.5) / 3.5 / 3 : 2 / 3 + Math.min(1, (i2 - 4) / 12) / 3;
    const top = Math.max(...pts.map((p2) => p2.precipProbability));
    return Z`<div class="card pad">
      <div class="row flat"><span class="ico on"><ha-icon icon="mdi:weather-pouring"></ha-icon></span>
        <span class="txt"><b>${(s2.state || "Rain").replace(/\.$/, "")}</b><small>Up to ${Math.round(top * 100)}% chance in the next hour</small></span></div>
      <div class="nh">
        <i class="g" style="bottom:33.3%"></i><i class="g" style="bottom:66.6%"></i>
        ${pts.map((p2) => Z`<b style="height:${Math.max(3, h2(p2.precipIntensity) * 100)}%;opacity:${0.3 + 0.7 * p2.precipProbability}"></b>`)}
      </div>
      <div class="ticks">${["Now", "10m", "20m", "30m", "40m", "50m"].map((t3) => Z`<span>${t3}</span>`)}</div>
    </div>`;
  }
  _hours() {
    const now = Date.now(), list = (this._hourly || []).filter((f2) => Date.parse(f2.datetime) > now - 36e5).slice(0, 24);
    if (!list.length) return J;
    const { rise, set } = this._sun(), items = [];
    list.forEach((f2, i2) => {
      const d2 = new Date(f2.datetime);
      items.push({ kind: "h", f: f2, d: d2, label: i2 === 0 ? "Now" : hourLabel2(d2) });
      for (const [t3, what] of [[rise, "Sunrise"], [set, "Sunset"]])
        for (const x3 of t3 ? [t3, new Date(t3.getTime() + 864e5)] : [])
          if (x3 > d2 && x3 <= new Date(d2.getTime() + 36e5) && x3 > now) items.push({ kind: "s", d: x3, what });
    });
    const tab = this._tab, nowT = this._obs("temp");
    const tabs = [["conditions", "mdi:thermometer", "Temperature"], ["rain", "mdi:water", "Rain"], ["wind", "mdi:weather-windy", "Wind"]];
    const seg = Z`<div class="seg">${tabs.map(([k2, ic, name]) => Z`<button class=${tab === k2 ? "on" : ""} aria-label=${name}
      @click=${() => {
      this._tab = k2;
    }}><ha-icon icon=${ic}></ha-icon></button>`)}</div>`;
    return Z`${this._sec("mdi:clock-outline", "Next 24 hours", seg)}
      <div class="card hours-card">
      <div class="hint">${tab === "rain" ? "Chance and amount" : tab === "wind" ? "Speed and gusts, km/h" : "Temperature, \xB0C"}</div>
      <div class="hours">${items.map((it2, i2) => {
      if (it2.kind === "s") return Z`<div class="hr sun"><span>${clock3(it2.d).replace(" ", "")}</span>
          <ha-icon class="sunico" icon=${it2.what === "Sunset" ? "mdi:weather-sunset-down" : "mdi:weather-sunset-up"}></ha-icon><b>${it2.what}</b></div>`;
      const f2 = it2.f, p2 = f2.precipitation_probability || 0, cls = i2 === 0 ? "hr now" : "hr";
      if (tab === "rain") return Z`<div class=${cls}><span>${it2.label}</span>
          <div class="rbar"><i style="height:${p2}%"></i></div><b class="acc">${p2}%</b><small>${f2.precipitation || 0} mm</small></div>`;
      if (tab === "wind") return Z`<div class=${cls}><span>${it2.label}</span>
          <ha-icon class="arrow" icon="mdi:navigation" style="transform:rotate(${bearing(f2.wind_bearing) + 180}deg)"></ha-icon>
          <b>${round2(f2.wind_speed)}</b><small>${f2.wind_gust_speed ? `gust ${round2(f2.wind_gust_speed)}` : ""}</small></div>`;
      return Z`<div class=${cls}><span>${it2.label}</span>
          <img src=${this._icon(f2.condition, this._night(it2.d))} alt="">
          <b>${round2(i2 === 0 && nowT != null ? nowT : f2.temperature)}°</b><small class="acc">${p2 >= 20 ? `${p2}%` : ""}</small></div>`;
    })}</div></div>`;
  }
  _days() {
    const list = (this._daily || []).slice(0, 8);
    if (!list.length) return J;
    const obs = [this._obs("min_temp"), this._obs("max_temp")].filter((v2) => v2 != null);
    const lo = Math.min(...list.map((f2) => f2.templow ?? f2.temperature), ...obs), hi = Math.max(...list.map((f2) => f2.temperature), ...obs);
    const span = Math.max(1, hi - lo), nowT = this._obs("temp");
    return Z`${this._sec("mdi:calendar-month-outline", "This week")}
      <div class="card days">
      ${list.map((f2, i2) => {
      const d2 = new Date(f2.datetime);
      const a2 = i2 === 0 ? Math.min(...[f2.templow ?? f2.temperature, this._obs("min_temp")].filter((v2) => v2 != null)) : f2.templow ?? f2.temperature;
      const b2 = i2 === 0 ? Math.max(...[f2.temperature, this._obs("max_temp")].filter((v2) => v2 != null)) : f2.temperature;
      const l2 = (a2 - lo) / span * 100, w2 = Math.max(4, (b2 - a2) / span * 100), p2 = f2.precipitation_probability || 0;
      const dot = i2 === 0 && nowT != null ? Math.min(100, Math.max(0, (nowT - lo) / span * 100)) : null;
      return Z`<div class="day">
          <span class="dn">${i2 === 0 ? "Today" : DAY2[d2.getDay()]}</span>
          <span class="di"><img src=${this._icon(f2.condition, false)} alt=""></span>
          <span class="dp">${p2 >= 20 ? Z`<ha-icon icon="mdi:water"></ha-icon>${p2}%` : J}</span>
          <span class="lo">${round2(a2)}°</span>
          <span class="range"><i style="left:${l2}%;width:${w2}%;background:linear-gradient(90deg, ${tempColour(a2)}, ${tempColour(b2)})"></i>
            ${dot != null ? Z`<u style="left:${dot}%"></u>` : J}</span>
          <span class="hi">${round2(b2)}°</span></div>`;
    })}</div>`;
  }
  _tiles() {
    const uv = num3(this._fc("uv_max_index")), uvCat = this._fc("uv_category");
    const uvS = this._fc("uv_start_time"), uvE = this._fc("uv_end_time");
    const { rise, set } = this._sun(), now = /* @__PURE__ */ new Date();
    const nextSet = set && set > now, next = nextSet ? set : rise ? new Date(rise.getTime() + (rise < now ? 864e5 : 0)) : null;
    const feels = this._obs("temp_feels_like"), temp = this._obs("temp");
    const wind = this._obs("wind_speed_kilometre"), gust = this._obs("gust_speed_kilometre");
    const dirS = this._st(`sensor.${this._config.observations}_wind_direction`), dir = dirS ? dirS.state : "";
    const hum = this._obs("humidity"), dew = this._obs("dew_point");
    const det = (this._st(this._config.detail) || { attributes: {} }).attributes, pres = num3(det.pressure);
    const rain9 = this._obs("rain_since_9am"), range2 = this._fc("rain_amount_range"), chance = this._fc("rain_chance");
    const m2 = moon(), fire = this._fc("fire_danger");
    const dayFrac = (d2) => (d2.getHours() * 60 + d2.getMinutes()) / 1440;
    const r0 = rise ? dayFrac(rise) : 0.25, s0 = set ? dayFrac(set) : 0.83, nf = dayFrac(now);
    const curve = (x3) => 30 - 22 * Math.sin(Math.PI * (x3 - r0) / (s0 - r0));
    const path = Array.from({ length: 49 }, (_2, i2) => {
      const x3 = i2 / 48;
      return `${i2 ? "L" : "M"}${x3 * 100},${x3 < r0 || x3 > s0 ? 30 + 6 * Math.sin(Math.PI * ((x3 < r0 ? x3 + 1 : x3) - s0) / (1 + r0 - s0)) : curve(x3)}`;
    }).join(" ");
    const sunY = nf < r0 || nf > s0 ? 30 + 6 * Math.sin(Math.PI * ((nf < r0 ? nf + 1 : nf) - s0) / (1 + r0 - s0)) : curve(nf);
    const tile = (icon2, label, body, cls = "") => Z`<div class="card tile ${cls}"><div class="th"><span class="ico sm"><ha-icon icon=${icon2}></ha-icon></span>${label}</div>${body}</div>`;
    return Z`${this._sec("mdi:view-grid-outline", "Details")}
      <div class="grid">
      ${tile("mdi:weather-sunny-alert", "UV index", Z`
        <div class="tv">${uv ?? "\u2013"}<small>${uvCat || ""}</small></div>
        <div class="uvbar"><u style="left:${Math.min(100, (uv || 0) / 11 * 100)}%"></u></div>
        <div class="tn">${uvS && uvE ? `Sun protection ${clock3(new Date(uvS))} to ${clock3(new Date(uvE))}.` : "Today's peak."}</div>`)}
      ${tile(nextSet ? "mdi:weather-sunset-down" : "mdi:weather-sunset-up", nextSet ? "Sunset" : "Sunrise", Z`
        <div class="tv">${next ? clock3(next) : "\u2013"}</div>
        <div class="arc"><svg class="sunarc" viewBox="0 0 100 40" preserveAspectRatio="none">
          <path d=${path} fill="none" stroke="var(--track-strong)" stroke-width="1.4" vector-effect="non-scaling-stroke"></path>
          <line x1="0" x2="100" y1="30" y2="30" stroke="var(--track)" stroke-width="1" vector-effect="non-scaling-stroke"></line></svg>
        <i class="sundot" style="left:${nf * 100}%;top:${sunY / 40 * 100}%"></i></div>
        <div class="tn">${nextSet ? rise ? `Sunrise ${clock3(rise)}` : "" : set ? `Sunset ${clock3(set)}` : ""}</div>`, "sun")}
      ${tile("mdi:thermometer", "Feels like", Z`
        <div class="tv">${round2(feels)}°<small>Actual ${round2(temp)}°</small></div>
        <div class="tn">${feels != null && temp != null ? temp - feels >= 2 ? "Wind is making it feel cooler." : feels - temp >= 2 ? "Humidity is making it feel warmer." : "Close to the actual temperature." : ""}</div>`)}
      ${tile("mdi:weather-windy", "Wind", Z`
        <div class="wind">
          <div class="wnum"><div class="tv">${round2(wind)}<small>km/h</small></div>
            <div class="tn">${gust != null ? `Gusts ${round2(gust)}` : ""}${dir ? Z`<br>From the ${dir}` : ""}</div></div>
          <svg class="compass" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="46" fill="var(--inset)"></circle>
            ${Array.from({ length: 36 }, (_2, i2) => q`<line x1="50" y1="8" x2="50" y2=${i2 % 9 ? 11 : 15} stroke="var(--track-strong)" stroke-width=${i2 % 9 ? 1 : 1.6} transform="rotate(${i2 * 10} 50 50)"></line>`)}
            ${["N", "E", "S", "W"].map((p2, i2) => q`<text x=${50 + 30 * Math.sin(i2 * Math.PI / 2)} y=${53.5 - 30 * Math.cos(i2 * Math.PI / 2)} text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">${p2}</text>`)}
            <g transform="rotate(${bearing(dir) + 180} 50 50)">
              <line x1="50" y1="76" x2="50" y2="28" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"></line>
              <path d="M50 18 L57 31 L43 31 Z" fill="var(--accent)"></path><circle cx="50" cy="78" r="3.5" fill="var(--card-solid)" stroke="var(--accent)" stroke-width="2"></circle></g>
          </svg></div>`)}
      ${tile("mdi:water", "Rain", Z`
        <div class="tv">${rain9 ?? "\u2013"}<small>mm ${this._away ? "expected today" : "since 9 am"}</small></div>
        <div class="tn">${range2 ? `${range2} mm expected today${chance ? `, ${chance}% chance` : ""}.` : chance ? `${chance}% chance today.` : ""}</div>`)}
      ${tile("mdi:water-percent", "Humidity", Z`
        <div class="tv">${round2(hum)}%</div>
        <div class="meter"><i style="width:${Math.min(100, hum || 0)}%"></i></div>
        <div class="tn">${dew != null ? `Dew point ${round2(dew)}\xB0.` : ""}</div>`)}
      ${tile("mdi:gauge", "Pressure", Z`
        <svg class="gauge" viewBox="0 0 100 62">
          ${Array.from({ length: 41 }, (_2, i2) => {
      const a2 = -120 + i2 * 6;
      return q`<line x1="50" y1="8" x2="50" y2=${i2 % 5 ? 13 : 15} stroke="var(--track-strong)" stroke-width="1.3" transform="rotate(${a2} 50 54)"></line>`;
    })}
          ${pres != null ? q`<line x1="50" y1="4" x2="50" y2="18" stroke="var(--accent)" stroke-width="3.2" stroke-linecap="round" transform="rotate(${Math.max(-120, Math.min(120, (pres - 1013) * 4))} 50 54)"></line>` : J}
          <text x="50" y="49" text-anchor="middle" font-size="16" font-weight="700" fill="var(--ink)">${pres != null ? Math.round(pres) : "\u2013"}</text>
          <text x="50" y="60" text-anchor="middle" font-size="8" fill="var(--muted)">hPa</text></svg>`)}
      ${tile("mdi:moon-waxing-crescent", "Moon", Z`
        <div class="moonrow"><svg class="moon" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" fill="var(--moon-dark)"></circle>
          <path d=${(() => {
      const k2 = Math.cos(m2.phase * 2 * Math.PI) * 40, waxing = m2.phase < 0.5;
      return `M50 10 A40 40 0 0 ${waxing ? 1 : 0} 50 90 A${Math.abs(k2)} 40 0 0 ${k2 > 0 === waxing ? 0 : 1} 50 10 Z`;
    })()} fill="var(--moon-lit)"></path></svg>
          <div><div class="tw">${m2.name}</div><div class="tn flat">${m2.lit}% lit</div></div></div>`)}
      ${fire ? tile("mdi:fire", "Fire danger", Z`<div class="tv mid">${fire}</div><div class="tn">CFA rating for the district.</div>`) : J}
    </div>`;
  }
  // the phone build puts its sidebar button here
  _menu() {
    return J;
  }
  render() {
    if (!this.hass || !this._config) return J;
    const w2 = this._st(this._config.weather), cond = w2 ? w2.state : "cloudy", night = this._night(), now = /* @__PURE__ */ new Date();
    return Z`<div class="page">
      <div class="top">${this._menu()}<div><h1>Weather</h1>
        <div class="date">${now.toLocaleDateString(void 0, { weekday: "long", day: "numeric", month: "long" })}</div></div></div>
      ${this._hero(cond, night)}
      ${this._warnings()}
      ${this._nextHour()}
      ${this._hours()}
      ${this._days()}
      ${this._map()}
      ${this._tiles()}
      <div class="foot">${this._away ? this._away.home ? "Open-Meteo \xB7 Pirate Weather (the Bureau is unavailable)" : "Open-Meteo" : "Bureau of Meteorology \xB7 Pirate Weather \xB7 met.no"}</div>
    </div>`;
  }
  static styles = o`
    :host { display: block; background: #e4ecf9;
      --bg: linear-gradient(165deg, #f4f7fd, #e4ecf9); --card: rgba(255, 255, 255, 0.78); --card-solid: #fff; --card-edge: rgba(255, 255, 255, 0.95);
      --inset: #eef3fb; --ink: #142038; --muted: #6c7891; --accent: #1d5cf0; --accent-soft: rgba(29, 92, 240, 0.12);
      --warm: #f39a43; --danger: #e5484d; --track: #dbe5f5; --track-strong: #b9c6db;
      --moon-dark: #c9d4e6; --moon-lit: #fdf6e3;
      --shadow: 0 1px 2px rgba(22, 42, 84, 0.04), 0 10px 30px rgba(22, 42, 84, 0.07);
      --display: "Amazon Ember Display", "Amazon Ember", system-ui, sans-serif; --body: "Amazon Ember", system-ui, sans-serif; }
    @media (prefers-color-scheme: dark) {
      :host(:not([scheme="light"])) { background: #121827;
        --bg: linear-gradient(165deg, #0b0f18, #121827); --card: rgba(29, 35, 50, 0.82); --card-solid: #1d2332; --card-edge: rgba(255, 255, 255, 0.05);
        --inset: rgba(255, 255, 255, 0.05); --ink: #eef2fb; --muted: #8e99b0; --accent: #6b9bff; --accent-soft: rgba(107, 155, 255, 0.16);
        --track: rgba(255, 255, 255, 0.1); --track-strong: rgba(255, 255, 255, 0.22);
        --moon-dark: #2b3346; --moon-lit: #e9ecf4; --shadow: 0 10px 30px rgba(0, 0, 0, 0.25); }
    }
    :host([scheme="dark"]) { background: #121827;
      --bg: linear-gradient(165deg, #0b0f18, #121827); --card: rgba(29, 35, 50, 0.82); --card-solid: #1d2332; --card-edge: rgba(255, 255, 255, 0.05);
      --inset: rgba(255, 255, 255, 0.05); --ink: #eef2fb; --muted: #8e99b0; --accent: #6b9bff; --accent-soft: rgba(107, 155, 255, 0.16);
      --track: rgba(255, 255, 255, 0.1); --track-strong: rgba(255, 255, 255, 0.22);
      --moon-dark: #2b3346; --moon-lit: #e9ecf4; --shadow: 0 10px 30px rgba(0, 0, 0, 0.25); }
    * { box-sizing: border-box; }
    button { font: inherit; color: inherit; border: 0; background: none; padding: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
    .page { min-height: 100vh; background: var(--bg); color: var(--ink); font-family: var(--body);
            padding: calc(env(safe-area-inset-top, 0px) + 14px) 16px calc(env(safe-area-inset-bottom, 0px) + 40px);
            display: flex; flex-direction: column; gap: 12px; }
    .page > * { width: 100%; max-width: 640px; margin-left: auto; margin-right: auto; }
    .top { display: flex; align-items: center; gap: 12px; padding: 0 4px 2px; }
    h1 { margin: 0; font-family: var(--display); font-size: 28px; font-weight: 700; letter-spacing: -0.02em; line-height: 1.1; }
    .date { font-size: 14px; color: var(--muted); margin-top: 1px; }

    .card { display: block; background: var(--card); border: 1px solid var(--card-edge); border-radius: 26px; box-shadow: var(--shadow);
            backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); color: inherit; text-decoration: none; }
    .pad { padding: 14px 16px; }
    .sec { display: flex; align-items: center; gap: 9px; padding: 0 4px; min-height: 40px; margin-top: 8px;
           font-size: 17px; font-weight: 700; letter-spacing: -0.01em; }
    .sec > ha-icon { --mdc-icon-size: 20px; color: var(--muted); }
    .sec + .card, .sec + .grid { margin-top: -4px; }

    /* round icon wells, as on the dashboard's tiles */
    .ico { flex: 0 0 auto; width: 44px; height: 44px; border-radius: 50%; background: var(--inset); color: var(--muted); display: grid; place-items: center; }
    .ico ha-icon { --mdc-icon-size: 22px; }
    .ico.on { background: var(--accent); color: #fff; }
    .ico.sm { width: 30px; height: 30px; }
    .ico.sm ha-icon { --mdc-icon-size: 17px; }
    .row { display: flex; align-items: center; gap: 12px; padding: 12px 16px; }
    .row.flat { padding: 0; }
    .txt { display: flex; flex-direction: column; min-width: 0; flex: 1; }
    .txt b { font-size: 15px; font-weight: 600; }
    .txt small { font-size: 13px; color: var(--muted); margin-top: 2px; line-height: 1.3; }
    .go { --mdc-icon-size: 20px; color: var(--muted); }
    .warn { background: color-mix(in srgb, var(--warm) 14%, var(--card)); }
    .warn .ico { background: var(--warm); color: #fff; }
    .warn.major { background: color-mix(in srgb, var(--danger) 14%, var(--card)); }
    .warn.major .ico { background: var(--danger); }

    .hero { padding: 16px 18px 18px; }
    .here { display: flex; align-items: center; gap: 6px; font-size: 15px; font-weight: 600; }
    .here ha-icon { --mdc-icon-size: 18px; color: var(--muted); }
    .tag { margin-left: 4px; padding: 2px 9px; border-radius: 999px; background: var(--accent-soft); color: var(--accent); font-size: 12px; font-weight: 700; }
    .hero-main { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .big { font-family: var(--display); font-size: 92px; font-weight: 300; line-height: 1; letter-spacing: -0.05em; margin: 8px 0 4px -4px; }
    .big span { font-weight: 200; color: var(--t); }
    .hero-ico { width: 104px; height: 104px; margin-right: -8px; }
    .cond { font-size: 19px; font-weight: 600; letter-spacing: -0.01em; }
    .chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
    .chip { display: inline-flex; align-items: center; gap: 5px; height: 34px; padding: 0 13px 0 10px; border-radius: 999px;
            background: var(--inset); font-size: 14px; font-weight: 600; }
    .chip ha-icon { --mdc-icon-size: 16px; color: var(--muted); }

    .nh { position: relative; height: 70px; margin-top: 14px; display: flex; align-items: flex-end; gap: 1.5px; }
    .nh .g { position: absolute; left: 0; right: 0; border-top: 1px dashed var(--track); }
    .nh b { flex: 1; background: var(--accent); border-radius: 3px 3px 0 0; min-width: 0; }
    .ticks { display: flex; justify-content: space-between; margin-top: 6px; font-size: 12px; color: var(--muted); }
    .ticks span:first-child { color: var(--ink); font-weight: 700; }

    .seg { margin-left: auto; display: flex; gap: 6px; }
    .seg button { width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; color: var(--muted);
                  background: var(--card); box-shadow: var(--shadow); transition: transform 0.12s; }
    .seg button.on { background: var(--accent); color: #fff; }
    .seg button:active { transform: scale(0.92); }
    .seg ha-icon { --mdc-icon-size: 19px; }
    .hours-card { padding: 12px 0 10px; }
    .hint { font-size: 12px; font-weight: 600; color: var(--muted); padding: 0 18px; }
    .hours { display: flex; overflow-x: auto; gap: 2px; margin-top: 8px; padding: 0 10px 2px; scrollbar-width: none; overscroll-behavior-x: contain; }
    .hours::-webkit-scrollbar { display: none; }
    .hr { flex: 0 0 auto; min-width: 54px; display: flex; flex-direction: column; align-items: center; gap: 5px; padding: 10px 4px; border-radius: 18px; }
    .hr.now { background: var(--accent-soft); }
    .hr.now span { color: var(--accent); }
    .hr span { font-size: 13px; font-weight: 600; color: var(--muted); white-space: nowrap; }
    .hr img { width: 30px; height: 30px; }
    .hr b { font-size: 17px; font-weight: 700; }
    .hr small { font-size: 11px; font-weight: 700; min-height: 13px; color: var(--muted); white-space: nowrap; }
    .hr.sun b { font-size: 12px; font-weight: 600; color: var(--muted); }
    .sunico { --mdc-icon-size: 26px; color: var(--warm); height: 30px; display: grid; place-items: center; }
    .acc { color: var(--accent) !important; }
    .rbar { width: 18px; height: 44px; border-radius: 9px; background: var(--track); display: flex; align-items: flex-end; overflow: hidden; }
    .rbar i { display: block; width: 100%; background: var(--accent); border-radius: 9px; }
    .arrow { --mdc-icon-size: 24px; height: 30px; display: grid; place-items: center; color: var(--accent); }

    .days { padding: 4px 16px; }
    .day { display: grid; grid-template-columns: 50px 30px 42px 30px 1fr 30px; align-items: center; gap: 6px; padding: 10px 0;
           border-top: 1px solid var(--track); font-size: 16px; font-weight: 600; }
    .day:first-child { border-top: 0; }
    .di img { width: 30px; height: 30px; display: block; }
    .dp { display: flex; align-items: center; font-size: 12px; font-weight: 700; color: var(--accent); }
    .dp ha-icon { --mdc-icon-size: 13px; }
    .lo { color: var(--muted); text-align: right; }
    .hi { text-align: right; }
    .range { position: relative; height: 6px; border-radius: 3px; background: var(--track); }
    .range i { position: absolute; top: 0; bottom: 0; border-radius: 3px; }
    .range u { position: absolute; top: 50%; width: 10px; height: 10px; margin: -5px 0 0 -5px; border-radius: 50%; background: var(--card-solid);
               box-shadow: 0 0 0 2.5px var(--ink); }

    .map { padding: 6px; }
    .mapbox { position: relative; height: 300px; border-radius: 20px; overflow: hidden; background: var(--inset); }
    .tiles { position: absolute; left: 50%; top: 50%; width: 0; height: 0; }
    .tiles img { position: absolute; width: 256px; height: 256px; max-width: none; user-select: none; pointer-events: none; }
    .tiles img.rad { width: 512px; height: 512px; opacity: 0; transition: opacity 0.25s; image-rendering: auto; }
    .tiles img.rad.on { opacity: 0.85; }
    .tiles img.lbl { opacity: 0.9; }
    .home { position: absolute; left: 50%; top: 50%; width: 16px; height: 16px; margin: -8px 0 0 -8px; border-radius: 50%;
            background: var(--accent); border: 3px solid #fff; box-shadow: 0 0 0 6px var(--accent-soft), 0 1px 6px rgba(0, 0, 0, 0.3); }
    .stamp { position: absolute; left: 10px; top: 10px; padding: 5px 11px; border-radius: 999px; font-size: 12px; font-weight: 700;
             background: var(--card); color: var(--ink); box-shadow: var(--shadow); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); }
    .credit { position: absolute; right: 10px; bottom: 7px; font-size: 9px; color: var(--muted); }

    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .tile { position: relative; min-height: 156px; display: flex; flex-direction: column; min-width: 0; padding: 12px 14px 14px; border-radius: 22px; }
    .th { display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 600; color: var(--muted); }
    .tv { font-family: var(--display); font-size: 32px; font-weight: 600; margin-top: 10px; line-height: 1.05; letter-spacing: -0.02em;
          display: flex; align-items: baseline; flex-wrap: wrap; column-gap: 6px; }
    .tv small { font-family: var(--body); font-size: 14px; font-weight: 600; color: var(--muted); letter-spacing: 0; }
    .tv.mid { font-size: 24px; }
    .tw { font-size: 16px; font-weight: 600; }
    .tn { font-size: 13px; margin-top: auto; padding-top: 8px; line-height: 1.3; color: var(--muted); }
    .tn.flat { margin-top: 2px; padding-top: 0; }
    .uvbar { position: relative; height: 6px; border-radius: 3px; margin-top: 12px;
             background: linear-gradient(90deg, #5ad06a, #f2d14a, #f39a43, #ef5a4a, #b05ad6); }
    .uvbar u, .sundot { position: absolute; top: 50%; width: 12px; height: 12px; margin: -6px 0 0 -6px; border-radius: 50%; background: var(--card-solid);
               box-shadow: 0 0 0 2.5px var(--ink); }
    .meter { height: 6px; border-radius: 3px; margin-top: 12px; background: var(--track); overflow: hidden; }
    .meter i { display: block; height: 100%; background: var(--accent); border-radius: 3px; }
    .arc { position: relative; height: 44px; margin-top: 8px; }
    .sunarc { width: 100%; height: 100%; display: block; overflow: visible; }
    .sundot { background: var(--warm); box-shadow: 0 0 0 3px var(--card-solid), 0 0 12px var(--warm); }
    .wind { display: flex; align-items: flex-start; justify-content: space-between; gap: 4px; flex: 1; }
    .wnum { display: flex; flex-direction: column; align-self: stretch; }
    .wnum .tv { flex-direction: column; align-items: flex-start; }
    .compass { width: 80px; height: 80px; flex: 0 0 auto; margin-top: 10px; }
    .gauge { width: 100%; max-width: 150px; margin: 10px auto 0; display: block; }
    .moonrow { display: flex; align-items: center; gap: 12px; margin-top: auto; padding-top: 10px; }
    .moon { width: 60px; height: 60px; flex: 0 0 auto; }
    .foot { text-align: center; font-size: 11px; color: var(--muted); padding-top: 6px; }
  `;
};

// www/overlook-show.js
var VERSION = "0.52.0";
var BUILD = false ? "all" : "phone";
var ALIASES = typeof MERIDIAN_ALIASES === "undefined" ? true : MERIDIAN_ALIASES;
var define = (tag, cls) => {
  if (!customElements.get(tag)) customElements.define(tag, cls);
};
var definePhone = (name, cls) => {
  if (BUILD === "show") return;
  define(`meridian-${name}`, cls);
  if (ALIASES) define(`overlook-${name}`, class extends cls {
  });
};
var GM_PICK = (() => {
  try {
    return JSON.parse(localStorage.getItem("meridian-gm-pt") || "{}");
  } catch (e2) {
    return {};
  }
})();
var gmKeys = (s2) => ["", ...(s2.playthroughs || []).map((p2) => p2.start).sort((a2, b2) => new Date(a2) - new Date(b2))];
function gmPick(s2) {
  const keys = gmKeys(s2), i2 = keys.indexOf(GM_PICK[s2.entity]);
  return i2 < 0 ? keys.length - 1 : i2;
}
function gmSetPick(s2, i2) {
  GM_PICK[s2.entity] = gmKeys(s2)[i2];
  try {
    localStorage.setItem("meridian-gm-pt", JSON.stringify(GM_PICK));
  } catch (e2) {
  }
  window.dispatchEvent(new CustomEvent("meridian-gm"));
}
function gmColor(s2) {
  const pts = (s2.playthroughs || []).slice().sort((a2, b2) => new Date(a2.start) - new Date(b2.start));
  const p2 = [{ color: s2.color }, ...pts][gmPick(s2)];
  return p2 && p2.color || s2.color;
}
function rgbToHsl(r2, g2, b2) {
  r2 /= 255;
  g2 /= 255;
  b2 /= 255;
  const max = Math.max(r2, g2, b2), min = Math.min(r2, g2, b2), l2 = (max + min) / 2, c2 = max - min;
  if (!c2) return [0, 0, l2];
  const s2 = c2 / (1 - Math.abs(2 * l2 - 1));
  const h2 = max === r2 ? ((g2 - b2) / c2 + 6) % 6 : max === g2 ? (b2 - r2) / c2 + 2 : (r2 - g2) / c2 + 4;
  return [h2 * 60, s2, l2];
}
var TRACK_ART = { "Stream Sounds": "/local/sounds/stream.svg?v=2" };
var INPUTS = {
  "TV": { icon: "mdi:television", title: "TV", sub: "TV audio" },
  "Line-in": { icon: "mdi:record-player", title: "Phono", sub: "Turntable" }
};
var POWER_TILES = ["media_player.living_room"];
var DAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
var DAYS_LONG = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
var MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
var LONG_MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];
var WEATHER = {
  "sunny": ["mdi:weather-sunny", "Sunny", "#f2a93b"],
  "clear-night": ["mdi:weather-night", "Clear", "#7c83d6"],
  "partlycloudy": ["mdi:weather-partly-cloudy", "Partly cloudy", "#f2a93b"],
  "cloudy": ["mdi:weather-cloudy", "Cloudy", "#8a97ad"],
  "fog": ["mdi:weather-fog", "Fog", "#8a97ad"],
  "rainy": ["mdi:weather-rainy", "Rain", "#4d8df0"],
  "pouring": ["mdi:weather-pouring", "Heavy rain", "#3a73d6"],
  "lightning": ["mdi:weather-lightning", "Storms", "#8f6ad8"],
  "lightning-rainy": ["mdi:weather-lightning-rainy", "Storms", "#8f6ad8"],
  "windy": ["mdi:weather-windy", "Windy", "#5aa7a0"],
  "windy-variant": ["mdi:weather-windy-variant", "Windy", "#5aa7a0"],
  "snowy": ["mdi:weather-snowy", "Snow", "#8fb6e8"],
  "snowy-rainy": ["mdi:weather-snowy-rainy", "Sleet", "#8fb6e8"],
  "hail": ["mdi:weather-hail", "Hail", "#8fb6e8"],
  "exceptional": ["mdi:alert-circle-outline", "Warning", "#e2574c"]
};
var AIR2 = {
  temperature: ["Temperature", "#e0a63c", (v2) => v2 < 17 ? "Cool" : v2 > 25 ? "Warm" : "Comfortable"],
  humidity: ["Humidity", "#5a7ea8", (v2) => v2 < 35 ? "Dry" : v2 > 60 ? "Humid" : "Comfortable"],
  pm2_5: ["Fine dust (PM2.5)", "#3f8f63", (v2) => v2 <= 12 ? "Good" : v2 <= 35 ? "Moderate" : "Poor"],
  voc: ["Air quality (VOC)", "#3f8f8a", (v2) => v2 <= 150 ? "Good" : v2 <= 250 ? "Moderate" : "Poor"]
};
var clamp = (v2, a2, b2) => Math.min(b2, Math.max(a2, v2));
var VOL_STEP = 0.03;
var SWATCHES = [
  [0, 90, "Red"],
  [25, 95, "Orange"],
  [45, 90, "Yellow"],
  [120, 70, "Green"],
  [180, 70, "Cyan"],
  [220, 85, "Blue"],
  [270, 75, "Purple"],
  [320, 70, "Pink"]
];
var DOMAIN_TYPE = {
  light: "light",
  media_player: "media",
  climate: "climate",
  switch: "switch",
  input_boolean: "switch",
  fan: "switch",
  cover: "switch",
  sensor: "sensor",
  binary_sensor: "sensor",
  lock: "sensor",
  scene: "scene",
  script: "scene"
};
var DOMAIN_ICON = {
  light: "mdi:lightbulb",
  media_player: "mdi:speaker",
  climate: "mdi:thermostat",
  switch: "mdi:toggle-switch-outline",
  input_boolean: "mdi:toggle-switch-outline",
  fan: "mdi:fan",
  cover: "mdi:window-shutter",
  sensor: "mdi:eye-outline",
  binary_sensor: "mdi:checkbox-blank-circle-outline",
  lock: "mdi:lock",
  scene: "mdi:palette",
  script: "mdi:script-text-outline"
};
var CLASS_ICON = {
  temperature: "mdi:thermometer",
  humidity: "mdi:water-percent",
  moisture: "mdi:water",
  battery: "mdi:battery",
  power: "mdi:flash",
  energy: "mdi:lightning-bolt",
  illuminance: "mdi:brightness-5",
  pm25: "mdi:blur",
  door: "mdi:door",
  window: "mdi:window-closed-variant",
  motion: "mdi:motion-sensor",
  occupancy: "mdi:home-account",
  carbon_dioxide: "mdi:molecule-co2",
  volatile_organic_compounds_parts: "mdi:air-filter",
  aqi: "mdi:air-filter"
};
var TYPE_ICON = {
  light: "mdi:lightbulb",
  media: "mdi:speaker",
  climate: "mdi:thermostat",
  plant: "mdi:sprout",
  switch: "mdi:toggle-switch-outline",
  sensor: "mdi:eye-outline",
  scene: "mdi:palette"
};
var FONT_DIR = "/local/fonts/amazon-ember/";
var FONT_FACES = [
  ["Amazon Ember", "AmazonEmber_W_Rg.woff2", 400],
  ["Amazon Ember", "AmazonEmber_Md.ttf", 500],
  ["Amazon Ember", "AmazonEmber_W_SBd.woff2", 600],
  ["Amazon Ember", "AmazonEmber_W_Bd.woff2", 700],
  ["Amazon Ember", "AmazonEmber_W_He.woff2", 800],
  ["Amazon Ember Display", "AmazonEmberDisplay_W_Rg.woff2", 400],
  ["Amazon Ember Display", "AmazonEmberDisplay_W_Md.woff2", 500],
  ["Amazon Ember Display", "AmazonEmberDisplay_W_Bd.woff2", 700],
  ["Amazon Ember Display", "AmazonEmberDisplay_W_He.woff2", 800]
];
var loadFonts = (hass) => {
  if (document.getElementById("overlook-show-fonts")) return;
  const base = hass && hass.hassUrl ? hass.hassUrl(FONT_DIR) : FONT_DIR;
  const st2 = document.createElement("style");
  st2.id = "overlook-show-fonts";
  st2.textContent = FONT_FACES.map(([fam, file, w2]) => `@font-face { font-family: "${fam}"; src: url("${base}${file}"); font-weight: ${w2}; font-display: swap; }`).join("\n");
  document.head.appendChild(st2);
};
var fireHaptic = (type = "light") => {
  window.dispatchEvent(new CustomEvent("haptic", { detail: type, bubbles: true, composed: true }));
};
var PillSound = class extends EventTarget {
  playing(x3) {
    return this.src === x3.sound && !this._el.paused;
  }
  toggle(x3, url) {
    const was = this.playing(x3);
    this.stop();
    if (was) return;
    try {
      if (navigator.audioSession) navigator.audioSession.type = "playback";
    } catch (_2) {
    }
    const el = this._el = new Audio(), run = this._run = {};
    this.src = x3.sound;
    el.loop = true;
    for (const t3 of ["play", "pause"]) el.addEventListener(t3, () => this._changed());
    if (navigator.mediaSession) {
      if (window.MediaMetadata) navigator.mediaSession.metadata = new MediaMetadata({ title: x3.name, artist: "Home Assistant" });
      navigator.mediaSession.setActionHandler("play", () => el.play().catch(() => {
      }));
      navigator.mediaSession.setActionHandler("pause", () => el.pause());
    }
    el.src = url;
    el.play().then(() => this._keep(el, url, run)).catch(() => {
      if (this._run === run) this.stop();
    });
  }
  async _keep(el, url, run) {
    let blob;
    try {
      const res = await fetch(url);
      if (!res.ok) return;
      blob = await res.blob();
    } catch (_2) {
      return;
    }
    if (this._run !== run || el.paused) return;
    const at2 = el.currentTime;
    this._blob = URL.createObjectURL(blob);
    try {
      el.src = this._blob;
      el.currentTime = at2;
      await el.play();
    } catch (_2) {
      if (this._run !== run) return;
      el.src = url;
      el.play().catch(() => {
        if (this._run === run) this.stop();
      });
    }
  }
  stop() {
    this._run = this.src = null;
    if (this._el) {
      this._el.pause();
      this._el.removeAttribute("src");
      this._el.load();
    }
    if (this._blob) {
      URL.revokeObjectURL(this._blob);
      this._blob = null;
    }
    if (navigator.mediaSession) navigator.mediaSession.metadata = null;
    this._changed();
  }
  _changed() {
    this.dispatchEvent(new Event("change"));
  }
};
var pillSound = new PillSound();
var WASHER = {
  entity: "input_select.washing_machine",
  started: "input_datetime.washing_machine_started",
  alert: "input_boolean.washing_machine_alert",
  power: "sensor.washing_machine_power",
  hung_out: "script.washing_hung_out"
};
var washerOf = (c2) => Object.assign({}, WASHER, c2 && c2.washer || {});
var washerPopup = (w2) => ({
  title: "Washing machine",
  icon: "mdi:washing-machine",
  washer: true,
  sections: [{ type: "washer", washer: w2 }, { type: "graph", entity: w2.power, name: "Power", hours: 3 }]
});
var LAST_TAP = null;
window.addEventListener("pointerdown", (ev) => {
  LAST_TAP = { x: ev.clientX, y: ev.clientY, t: performance.now() };
}, true);
var REDUCED = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
var SCHEME_FOLLOWERS = /* @__PURE__ */ new Set();
function fadeScheme(apply) {
  if (!document.startViewTransition || REDUCED()) {
    apply();
    return;
  }
  if (!document.getElementById("meridian-scheme-fade")) {
    const st2 = document.createElement("style");
    st2.id = "meridian-scheme-fade";
    st2.textContent = "html.meridian-scheme-fade::view-transition-old(root), html.meridian-scheme-fade::view-transition-new(root) { animation-duration: 1.6s; animation-timing-function: ease-in-out; }";
    document.head.appendChild(st2);
  }
  const root = document.documentElement, mine = fadeScheme.n = (fadeScheme.n || 0) + 1;
  root.classList.add("meridian-scheme-fade");
  try {
    const vt = document.startViewTransition(async () => {
      apply();
      const live2 = [...SCHEME_FOLLOWERS].filter((f2) => f2.isConnected);
      live2.forEach((f2) => f2.requestUpdate());
      await Promise.all(live2.map((f2) => f2.updateComplete));
    });
    vt.finished.finally(() => {
      if (fadeScheme.n === mine) root.classList.remove("meridian-scheme-fade");
    });
  } catch (e2) {
    root.classList.remove("meridian-scheme-fade");
    apply();
  }
}
var OverlookShow = class extends dt {
  static properties = {
    hass: { attribute: false },
    _page: { state: true },
    _drag: { state: true },
    _picker: { state: true },
    _scenes: { state: true },
    _todo: { state: true },
    _events: { state: true },
    _cal: { state: true },
    _month: { state: true },
    _sel: { state: true },
    _dayOpen: { state: true },
    _fit: { state: true },
    _room: { state: true },
    _forecast: { state: true },
    _now: { state: true },
    _uncovered: { state: true },
    _adding: { state: true },
    _speaker: { state: true },
    _lib: { state: true },
    _book: { state: true },
    _recipe: { state: true },
    _pop: { state: true },
    _light: { state: true },
    _ct: { state: true },
    _hist: { state: true },
    _wx: { state: true },
    _daily: { state: true },
    _hourly: { state: true },
    _chance: { state: true },
    _ckNow: { state: true },
    _ckShow: { state: true },
    _npHidden: { state: true },
    _npNow: { state: true }
  };
  setConfig(config) {
    this._config = Object.assign({
      idle: 300,
      photos: null,
      weather: "weather.forecast_home",
      lights: [],
      climate: null,
      speakers: [],
      calendars: [],
      todo: null,
      sensors: [],
      rooms: [],
      scenes: [],
      phone: false,
      status: [],
      status_air: [],
      phone_rooms: [],
      popups: {},
      links: {}
    }, config);
    if (this._config.phone) this._config.photos = null;
    this._page = this._config.page || (this._config.photos ? "photos" : "home");
    if (this._page === "calendar") {
      this._page = null;
      this._go("calendar");
    }
    this._drag = null;
    this._picker = false;
    this._todo = [];
    this._events = null;
    this._forecast = null;
    this._now = /* @__PURE__ */ new Date();
    this._uncovered = false;
    try {
      this._speaker = localStorage.getItem(this._spKey());
    } catch (e2) {
    }
  }
  getCardSize() {
    return 12;
  }
  // the picked speaker is remembered per screen kind, so the bedside doesn't inherit the kitchen's
  _spKey() {
    return this._config && this._config.bedside ? "overlook-show-speaker-bed" : "overlook-show-speaker";
  }
  connectedCallback() {
    super.connectedCallback();
    this._clock = setInterval(() => {
      this._now = /* @__PURE__ */ new Date();
    }, 15e3);
    this._touch = () => {
      this._touchedAt = Date.now();
      this._poke();
    };
    window.addEventListener("pointerdown", this._touch, true);
    window.addEventListener("keydown", this._touch, true);
    this._poke();
    if (this.hass) loadFonts(this.hass);
  }
  disconnectedCallback() {
    SCHEME_FOLLOWERS.delete(this);
    super.disconnectedCallback();
    clearInterval(this._clock);
    clearTimeout(this._idleTimer);
    clearTimeout(this._wxTimer);
    clearInterval(this._ckTick);
    this._ckTick = null;
    clearTimeout(this._ckShowTimer);
    clearInterval(this._npTick);
    this._npTick = null;
    clearTimeout(this._npPause);
    window.removeEventListener("pointerdown", this._touch, true);
    window.removeEventListener("keydown", this._touch, true);
    this._unsub();
  }
  // bedside night mode: `night` is an input_boolean the bedroom automation turns on 9pm-7:30am
  _night() {
    const e2 = this._st(this._config && this._config.night);
    return !!e2 && e2.state === "on";
  }
  _poke() {
    clearTimeout(this._idleTimer);
    if (!this._config || !this._config.photos) return;
    const e2 = this._npEnt(), npBack = this._npHidden && e2 && e2.state === "playing";
    const wait = this._night() ? 30 : npBack && this._config.nowplaying_return || this._config.idle;
    this._idleTimer = setTimeout(() => {
      if (this._recipe) {
        if (this._swipePages() && this._page !== "recipes") this._page = "recipes";
        this._poke();
        return;
      }
      this._picker = false;
      this._scenes = false;
      this._pop = null;
      this._light = null;
      this._page = "photos";
      this._npHidden = false;
    }, wait * 1e3);
  }
  // HA sends a new hass for every sensor tick, and a full redraw of the strip costs the tablet a
  // few frames. While a finger is down, the strip is settling or a list is scrolling, hold those
  // back and catch up once it's still. Anything else (a page change, a sheet) draws at once.
  shouldUpdate(changed) {
    if (changed.size === 1 && changed.has("hass") && this._busy()) {
      if (!this._held) {
        this._held = true;
        this._heldOld = changed.get("hass");
        this._catchUp();
      }
      return false;
    }
    return true;
  }
  _busy() {
    return !!this._pg || performance.now() < (this._busyUntil || 0);
  }
  _catchUp() {
    const tick = () => {
      if (this._busy()) {
        setTimeout(tick, 120);
        return;
      }
      this._held = false;
      this.requestUpdate("hass", this._heldOld);
    };
    setTimeout(tick, 120);
  }
  firstUpdated() {
    this.shadowRoot.addEventListener("scroll", () => {
      this._busyUntil = performance.now() + 250;
    }, { capture: true, passive: true });
  }
  // --- subscriptions: shopping list, forecast, calendar --------------------
  updated(changed) {
    this._growSheets();
    this._zoomGraph();
    if (changed.has("hass") && this._drag) this._settle();
    if (changed.has("hass") && this._config.night) {
      const n2 = this._night();
      if (n2 && this._wasNight === false && !this._recipe) {
        this._go("photos");
        this._poke();
      }
      this._wasNight = n2;
    }
    if (changed.has("hass") && this._config.voice) {
      const v2 = this._st("input_text.overlook_voice");
      if (v2 && v2.last_changed !== this._voiceSeen) {
        const first = this._voiceSeen === void 0;
        this._voiceSeen = v2.last_changed;
        if (!first) {
          try {
            this._onVoice(JSON.parse(v2.state));
          } catch (e2) {
          }
        }
      }
    }
    if (changed.has("hass") && this._config.scheme) {
      const e2 = this._st(this._config.scheme);
      const dark = e2 ? ["below_horizon", "on", "dark"].includes(e2.state) : null;
      const want = dark === null ? null : dark ? "dark" : "light";
      const apply = () => {
        if (want === null) this.removeAttribute("scheme");
        else this.setAttribute("scheme", want);
      };
      if (want !== this.getAttribute("scheme")) {
        if (this._schemeSeen) fadeScheme(apply);
        else apply();
      }
      this._schemeSeen = true;
    }
    if (changed.has("hass") && this._config.clock) this._ckWatch();
    if (changed.has("hass") && this._config.nowplaying) this._npWatch();
    if (this._config.nowplaying) this._marquee();
    if (changed.has("hass") && this.hass && !this._subscribed) {
      this._subscribed = true;
      loadFonts(this.hass);
      this._subscribe();
    }
    if (this._page === "calendar" && !this._config.phone) this._fitChips();
  }
  // how many event chips fit in a day cell at this screen size
  _fitChips() {
    const d2 = this.shadowRoot.querySelector(".day");
    if (!d2) return;
    const cs2 = getComputedStyle(d2);
    const room = d2.clientHeight - parseFloat(cs2.paddingTop) - parseFloat(cs2.paddingBottom) - d2.querySelector(".dnum").offsetHeight;
    const chip = d2.querySelector(".chip");
    const each = (chip ? chip.offsetHeight : 19) + 3;
    const n2 = Math.max(1, Math.floor(room / each));
    if (n2 !== this._fit) this._fit = n2;
  }
  async _subscribe() {
    const c2 = this._config;
    this._subs = [];
    const conn = this.hass.connection;
    if (c2.todo) {
      try {
        this._subs.push(await conn.subscribeMessage(
          (m2) => {
            this._todo = (m2.items || []).filter((i2) => i2.status === "needs_action");
          },
          { type: "todo/item/subscribe", entity_id: c2.todo }
        ));
      } catch (e2) {
        console.warn("overlook-show: todo", e2);
      }
    }
    if (c2.weather) {
      try {
        this._subs.push(await conn.subscribeMessage(
          (m2) => {
            this._daily = m2.forecast || [];
            this._forecast = this._daily[0] || null;
          },
          { type: "weather/subscribe_forecast", entity_id: c2.weather, forecast_type: "daily" }
        ));
      } catch (e2) {
        console.warn("overlook-show: forecast", e2);
      }
    }
    if (c2.voice) {
      if (c2.weather) {
        try {
          this._subs.push(await conn.subscribeMessage(
            (m2) => {
              this._hourly = m2.forecast || [];
            },
            { type: "weather/subscribe_forecast", entity_id: c2.weather, forecast_type: "hourly" }
          ));
        } catch (e2) {
          console.warn("overlook-show: hourly", e2);
        }
      }
    }
    this._loadEvents();
    this._eventTimer = setInterval(() => this._loadEvents(), 10 * 60 * 1e3);
  }
  _unsub() {
    (this._subs || []).forEach((u2) => {
      try {
        u2();
      } catch (e2) {
      }
    });
    this._subs = [];
    clearInterval(this._eventTimer);
    this._subscribed = false;
  }
  async _fetchEvents(start, end) {
    const all = [];
    for (const cal of this._config.calendars || []) {
      const id = typeof cal === "string" ? cal : cal.entity;
      const colour = typeof cal === "object" && cal.color || "var(--accent)";
      try {
        const r2 = await this.hass.callApi(
          "GET",
          `calendars/${id}?start=${start.toISOString()}&end=${end.toISOString()}`
        );
        r2.forEach((e2) => all.push(Object.assign(e2, { colour })));
      } catch (e2) {
        console.warn("overlook-show: calendar", id, e2);
      }
    }
    return all.sort((a2, b2) => this._d(a2.start) - this._d(b2.start));
  }
  async _loadEvents() {
    if (!(this._config.calendars || []).length) {
      this._events = null;
      return;
    }
    const start = /* @__PURE__ */ new Date();
    start.setHours(0, 0, 0, 0);
    const end = new Date(start);
    end.setDate(end.getDate() + (this._config.tablet ? 8 : 2));
    this._events = await this._fetchEvents(start, end);
    if (this._page === "calendar") this._loadMonth();
  }
  // the month grid plus the 8 days from the selected one, in one fetch
  async _loadMonth() {
    if (!(this._config.calendars || []).length) return;
    const gs2 = this._gridStart(this._month);
    const ge = new Date(gs2);
    ge.setDate(ge.getDate() + 42);
    const sel = this._day(this._sel);
    const le = new Date(sel);
    le.setDate(le.getDate() + 8);
    const start = sel < gs2 ? sel : gs2, end = le > ge ? le : ge;
    const key = this._ymd(start) + this._ymd(end);
    this._calKey = key;
    const ev = await this._fetchEvents(start, end);
    if (this._calKey === key) this._cal = ev;
  }
  _onVoice(d2) {
    if (d2.area !== this._config.voice) return;
    clearTimeout(this._wxTimer);
    if (d2.action === "climate") {
      this._wx = null;
      const at2 = Date.now();
      this._go("climate");
      this._poke();
      this._wxTimer = setTimeout(() => {
        if (this._page === "climate" && !(this._touchedAt > at2)) this._go("photos");
      }, 60 * 1e3);
      return;
    }
    if (d2.action === "page" && d2.page) {
      this._wx = null;
      const at2 = Date.now(), page = d2.page;
      this._go(page);
      this._poke();
      if (page !== "photos") {
        this._wxTimer = setTimeout(() => {
          if (this._page === page && !(this._touchedAt > at2)) this._go("photos");
        }, 60 * 1e3);
      }
      return;
    }
    if (d2.action !== "weather") {
      this._wx = null;
      return;
    }
    const week = d2.range === "week";
    this._wx = { week, dates: d2.dates || [] };
    this._loadChance();
    this._poke();
    this._wxTimer = setTimeout(() => {
      this._wx = null;
    }, (week ? 60 : 40) * 1e3);
  }
  // chance of rain: met.no gives millimetres only, so ask Open-Meteo (free, no key, CORS)
  // for the percentages at HA's home location; kept for 30 minutes
  async _loadChance() {
    if (this._chance && Date.now() - this._chance.at < 30 * 60 * 1e3) return;
    const { latitude, longitude } = this.hass.config;
    try {
      const r2 = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=precipitation_probability_max&hourly=precipitation_probability&timezone=auto&forecast_days=7`);
      const j2 = await r2.json(), daily = {}, hourly = {};
      j2.daily.time.forEach((t3, i2) => {
        daily[t3] = j2.daily.precipitation_probability_max[i2];
      });
      j2.hourly.time.forEach((t3, i2) => {
        hourly[t3.slice(0, 13)] = j2.hourly.precipitation_probability[i2];
      });
      this._chance = { at: Date.now(), daily, hourly };
    } catch (e2) {
      console.warn("overlook-show: rain chance", e2);
    }
  }
  // --- helpers --------------------------------------------------------------
  _st(id) {
    return id && this.hass ? this.hass.states[id] : void 0;
  }
  // weather: met.no goes unavailable for hours at a time; say so instead of "NaN°" and a guessed "Cloudy"
  _cond(w2) {
    if (!w2 || w2.state === "unavailable" || w2.state === "unknown") return ["mdi:cloud-off-outline", "No forecast", "var(--muted)"];
    return WEATHER[w2.state] || WEATHER.cloudy;
  }
  // weather icon: our own artwork (www/weather, drawn by tools/weather_icons.py); the plain glyph
  // when there is no forecast, or in one colour (the red night page)
  _wxIcon(state, cls = "", mono = "") {
    const off = !state || state === "unavailable" || state === "unknown";
    const key = off ? null : WEATHER[state] ? state : "cloudy";
    if (!key || mono) {
      const c2 = key ? WEATHER[key] : ["mdi:cloud-off-outline", "", "var(--muted)"];
      return Z`<ha-icon class=${cls} icon=${c2[0]} style="color:${mono || c2[2]}"></ha-icon>`;
    }
    return Z`<img class="wxi ${cls}" src=${this._u(`/local/weather/${key}.svg?v=1`)} alt="" draggable="false">`;
  }
  _deg(t3) {
    return typeof t3 === "number" && isFinite(t3) ? `${Math.round(t3)}\xB0` : "\u2013";
  }
  _links() {
    return this._config.links || {};
  }
  _call(domain, service, data) {
    fireHaptic();
    return this.hass.callService(domain, service, data);
  }
  _go(page) {
    clearTimeout(this._goT);
    this._goNext = null;
    const sw = this._swipePages();
    if (sw && page !== "photos" && !sw.includes(page)) {
      page = { climate: "rooms", controls: "rooms", music: "media" }[page] || "home";
      if (!sw.includes(page)) page = sw.includes("home") ? "home" : sw[0];
    }
    this._picker = false;
    this._scenes = false;
    this._pop = null;
    this._light = null;
    if (!sw) this._recipe = null;
    if (page !== this._page) this._book = null;
    if (page === "calendar" && page !== this._page) this._toToday();
    this._page = page;
  }
  // an event's start/end -> Date; all-day dates are local midnight, not UTC
  _d(x3) {
    if (x3.dateTime) return new Date(x3.dateTime);
    return this._day(x3.date);
  }
  _day(ymd2) {
    const [y2, m2, d2] = ymd2.split("-").map(Number);
    return new Date(y2, m2 - 1, d2);
  }
  _ymd(d2) {
    return `${d2.getFullYear()}-${String(d2.getMonth() + 1).padStart(2, "0")}-${String(d2.getDate()).padStart(2, "0")}`;
  }
  _ampm(d2) {
    const m2 = d2.getMinutes();
    return `${d2.getHours() % 12 || 12}${m2 ? ":" + String(m2).padStart(2, "0") : ""}${d2.getHours() < 12 ? "am" : "pm"}`;
  }
  _time(d2) {
    const h2 = d2.getHours() % 12 || 12;
    return `${h2}:${String(d2.getMinutes()).padStart(2, "0")}`;
  }
  // --- swiping between the tablet's pages ------------------------------------
  // `swipe: true` (or a list of page ids) drops the dock: the pages sit side by side on a strip,
  // a sideways drag moves it with the finger and settles on a page, and dots along the bottom show
  // where you are. A drag that starts on a row that scrolls sideways (the recipe shelf, the quick
  // actions) scrolls that row; an up-and-down drag is left to the page.
  _swipePages() {
    const s2 = this._config && this._config.swipe;
    if (!s2 || this._config.phone || this._config.bedside) return null;
    return Array.isArray(s2) ? s2 : ["media", "home", "rooms", "recipes"];
  }
  _pgPos(dx = 0, page = this._page) {
    const pages = this._swipePages(), i2 = Math.max(0, pages.indexOf(page));
    return `translateX(calc(${(-i2 * 100 / pages.length).toFixed(4)}% + ${dx}px))`;
  }
  _pgDown(e2) {
    if (e2.button > 0) return;
    if (this._goNext) this._go(this._goNext);
    const row = e2.composedPath().find((n2) => n2 instanceof HTMLElement && n2.scrollWidth > n2.clientWidth + 1 && /(auto|scroll)/.test(getComputedStyle(n2).overflowX));
    this._pg = {
      x: e2.clientX,
      y: e2.clientY,
      dx: 0,
      on: false,
      dead: false,
      row,
      left: row ? row.scrollLeft : 0,
      w: e2.currentTarget.parentElement.clientWidth,
      track: e2.currentTarget
    };
  }
  _pgMove(e2) {
    const s2 = this._pg;
    if (!s2) return;
    let dx = e2.clientX - s2.x;
    const dy = e2.clientY - s2.y;
    if (s2.dead) {
      if (!s2.col) return;
      const t3 = performance.now();
      s2.vy = (e2.clientY - s2.ly) / Math.max(1, t3 - s2.lt);
      s2.ly = e2.clientY;
      s2.lt = t3;
      s2.col.scrollTop = s2.top - dy;
      s2.moved = true;
      return;
    }
    if (!s2.on) {
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
        s2.dead = true;
        s2.col = e2.composedPath().find((n2) => n2 instanceof HTMLElement && n2.scrollHeight > n2.clientHeight + 1 && /(auto|scroll)/.test(getComputedStyle(n2).overflowY));
        if (s2.col) {
          s2.top = s2.col.scrollTop + dy;
          s2.ly = e2.clientY;
          s2.lt = performance.now();
          s2.vy = 0;
        }
        return;
      }
      if (Math.abs(dx) < 10) return;
      s2.on = true;
      s2.track.classList.add("dragging");
      if (s2.row) s2.row.style.scrollSnapType = "none";
    }
    s2.dx = dx;
    if (s2.row) {
      const max = s2.row.scrollWidth - s2.row.clientWidth, want = s2.left - dx, t3 = performance.now();
      s2.vx = (e2.clientX - (s2.lx ?? s2.x)) / Math.max(1, t3 - (s2.ltx ?? t3 - 16));
      s2.lx = e2.clientX;
      s2.ltx = t3;
      s2.row.scrollLeft = Math.max(0, Math.min(max, want));
      const over = want < 0 ? -want : want > max ? max - want : 0;
      if (!over) {
        if (s2.pdx) {
          s2.pdx = 0;
          s2.track.style.transform = this._pgPos(0);
        }
        return;
      }
      s2.pdx = dx = over;
    }
    const pages = this._swipePages(), i2 = pages.indexOf(this._page);
    const edge = i2 === 0 && dx > 0 || i2 === pages.length - 1 && dx < 0;
    s2.track.style.transform = this._pgPos(edge ? dx / 3 : dx);
  }
  _pgUp(cancel) {
    const s2 = this._pg;
    this._pg = null;
    if (!s2) return;
    const scrolled = s2.moved;
    if (!s2.on && !scrolled) return;
    const swallow = (ev) => {
      ev.stopPropagation();
      ev.preventDefault();
    };
    this.shadowRoot.addEventListener("click", swallow, { capture: true, once: true });
    setTimeout(() => this.shadowRoot.removeEventListener("click", swallow, true), 60);
    if (scrolled) {
      if (cancel || performance.now() - s2.lt > 80) return;
      let v2 = -s2.vy * 16, col = s2.col;
      const step = () => {
        if (Math.abs(v2) < 0.5 || this._pg) return;
        col.scrollTop += v2;
        v2 *= 0.95;
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      return;
    }
    s2.track.classList.remove("dragging");
    if (s2.row) {
      s2.row.style.scrollSnapType = "";
      if (!s2.pdx) {
        if (!cancel && performance.now() - s2.ltx < 80) s2.row.scrollBy({ left: -s2.vx * 220, behavior: "smooth" });
        else s2.row.scrollBy({ left: 0, behavior: "smooth" });
        return;
      }
    }
    const dx = s2.row ? s2.pdx : s2.dx;
    const pages = this._swipePages(), i2 = pages.indexOf(this._page);
    const to = dx < -Math.min(70, s2.w / 8) ? i2 + 1 : dx > Math.min(70, s2.w / 8) ? i2 - 1 : i2;
    const next = pages[Math.max(0, Math.min(pages.length - 1, to))];
    s2.track.style.transform = this._pgPos(0, next);
    this._busyUntil = performance.now() + 380;
    if (next !== this._page) {
      fireHaptic("light");
      this._goNext = next;
      clearTimeout(this._goT);
      this._goT = setTimeout(() => {
        if (this._goNext === next) this._go(next);
      }, 340);
    }
  }
  _pgStrip(pages) {
    return Z`
      <div class="sw-track" style="width:${pages.length * 100}%;transform:${this._pgPos()}"
           @pointerdown=${(e2) => this._pgDown(e2)} @pointermove=${(e2) => this._pgMove(e2)}
           @pointerup=${() => this._pgUp()} @pointercancel=${() => {
      if (this._pg && this._pg.on) this._pg.dx = this._pg.pdx = 0;
      this._pgUp(true);
    }}
           @dragstart=${(e2) => e2.preventDefault()}>
        ${pages.map((p2) => Z`<main class="page sw-page" style="width:${(100 / pages.length).toFixed(4)}%"
          aria-hidden=${p2 === this._page ? "false" : "true"}>${tabletPage(this, p2)}</main>`)}
      </div>
      <div class="sw-dots">${pages.map((p2) => {
      const t3 = TABLET_PAGES.find(([id]) => id === p2);
      return Z`<button class="sw-dot ${p2 === this._page ? "on" : ""}" title=${t3 ? t3[1] : p2}
          aria-label=${`${t3 ? t3[1] : p2} page`} @click=${() => this._go(p2)}></button>`;
    })}</div>
      ${tabletSheets(this)}`;
  }
  // --- the photo clock ------------------------------------------------------
  // `photo_clock: true`: when the screen goes idle it shows the slideshow at full brightness with
  // the weather and time in the top right corner, the day and date under them, then what's next.
  // Each new photo fades in over the last and drifts slowly. A tap goes back to the pages.
  _photoClock() {
    const cam = this._st(this._config.photos);
    const pic = cam && cam.attributes.entity_picture;
    const key = pic ? pic.replace(/token=[^&]*&?/, "") : "";
    if (key !== this._pcKey) {
      this._pcPrev = this._pcPic;
      this._pcKey = key;
    }
    this._pcPic = pic;
    const n2 = this._now, [h2, mm] = this._time(n2).split(":");
    const w2 = this._st(this._config.weather), cond = w2 ? this._cond(w2) : null;
    const next = (this._events || []).find((e2) => this._d(e2.end) > n2);
    let when = "";
    if (next) {
      const s2 = this._d(next.start), t3 = new Date(n2);
      t3.setDate(t3.getDate() + 1);
      const day = s2.toDateString() === n2.toDateString() ? "Today" : s2.toDateString() === t3.toDateString() ? "Tomorrow" : DAYS_LONG[s2.getDay()];
      when = next.start.dateTime ? `${day} ${this._ampm(s2)}` : day;
    }
    const [down, up] = this._holdToUncover();
    return Z`
      <div class="pclock" @click=${() => this._go("home")}>
        <div class="pc-photos">
          ${this._pcPrev ? Z`<img class="pc-ph prev" src=${this._u(this._pcPrev)} alt="">` : J}
          ${pic ? ss(key, Z`<img class="pc-ph" src=${this._u(pic)} alt="">`) : J}
        </div>
        <div class="pc-scrim"></div>
        <div class="pc-face">
          <div class="pc-top">
            ${this._washer()}
            ${cond ? Z`${this._wxIcon(w2.state, "pc-ico")}<span class="pc-temp">${this._deg(w2.attributes.temperature)}</span>` : J}
            <span class="pc-time" @pointerdown=${down} @pointerup=${up} @pointerleave=${up}>${h2}:${mm}</span>
          </div>
          <div class="pc-date">${DAYS_LONG[n2.getDay()]} ${n2.getDate()}</div>
          ${next ? Z`<div class="pc-ev"><ha-icon icon="mdi:calendar-blank-outline"></ha-icon>${when} · ${next.summary}</div>` : J}
          ${this._npLine()}
        </div>
      </div>`;
  }
  // --- the photo screen -----------------------------------------------------
  // `photo_screen: true`: the Echo's daytime screensaver (hidden dashboard echo-clock). The album
  // fills the screen; a big clock sits in the middle with the date and today's next event under
  // it, then a weather pill. `inspection: true` drops the event, for the realtor's visit. Shares
  // the photo clock's cross-fade (`photos`: an album_slideshow camera).
  _photoScreen() {
    const cam = this._st(this._config.photos);
    const pic = cam && cam.attributes.entity_picture;
    const key = pic ? pic.replace(/token=[^&]*&?/, "") + "#" + (cam.attributes.current_index ?? "") : "";
    if (key !== this._pcKey) {
      this._pcPrev = this._pcPic;
      this._pcKey = key;
    }
    this._pcPic = pic;
    const n2 = this._now;
    const day = `${n2.toLocaleDateString("en-AU", { weekday: "short" })} ${n2.getDate()} ${n2.toLocaleDateString("en-AU", { month: "short" })} ${n2.getFullYear()}`;
    const next = this._config.inspection ? null : (this._events || []).find((e2) => {
      const s2 = this._d(e2.start);
      return this._d(e2.end) > n2 && s2.toDateString() === n2.toDateString() || !e2.start.dateTime && s2 <= n2 && this._d(e2.end) > n2;
    });
    const ev = next ? `${next.summary}${next.start.dateTime ? " " + this._ampm(this._d(next.start)) : ""}` : "";
    const w2 = wxBrief(this);
    const src = (p2) => this._u(p2) + (p2.includes("?") ? "&" : "?") + "i=" + encodeURIComponent(key.split("#")[1] || "");
    return Z`
      <div class="pclock pscreen">
        <div class="pc-photos">
          ${this._pcPrev ? Z`<img class="pc-ph prev" src=${src(this._pcPrev)} alt="">` : J}
          ${pic ? ss(key, Z`<img class="pc-ph" src=${src(pic)} alt="">`) : J}
        </div>
        <div class="ps-scrim"></div>
        <div class="ps-face">
          <div class="ps-time">${this._time(n2)}</div>
          <div class="ps-date">${day}${ev ? Z`<span class="ps-ev">${ev}</span>` : J}</div>
          <div class="ps-wx">
            <img src=${this._u(w2.icon)} alt="">
            <b>${w2.now}°</b><span>${w2.text}</span>
            ${w2.hi != null || w2.lo != null || w2.rain != null ? Z`<i></i>` : J}
            ${w2.hi != null && w2.lo != null ? Z`<span>H ${w2.hi}° · L ${w2.lo}°</span>` : J}
            ${w2.rain != null ? Z`<span class="ps-rain"><ha-icon icon="mdi:water"></ha-icon>${w2.rain}%</span>` : J}
          </div>
        </div>
      </div>`;
  }
  // --- render -------------------------------------------------------------
  // the voice glow sits over whatever screen is showing
  render() {
    return Z`${this._screen()}${this._npLayer()}${wxMorning(this, this._config && this._config.morning)}${this._washLayer()}${wxAlert(this, this._config && this._config.warnings)}${this._clockLayer()}${this._glow()}`;
  }
  // --- voice clock: timer and alarm screens --------------------------------
  // option `clock`: an area id whose helpers the "Voice Timers and Alarms" automations drive:
  // timer.<a>_timer, input_number.<a>_timer_length (seconds, for Reset), input_datetime.<a>_alarm_time,
  // input_boolean.<a>_alarm (set) and input_select.<a>_ringing (Off / Timer / Alarm).
  // A running or ringing timer and a ringing alarm take the whole screen until they're done;
  // a newly set alarm shows for 8 seconds and goes.
  _ck() {
    const a2 = this._config && this._config.clock;
    if (!a2) return null;
    const s2 = (d2, n2) => this._st(`${d2}.${a2}_${n2}`);
    const ring = s2("input_select", "ringing");
    return {
      a: a2,
      timer: s2("timer", "timer"),
      len: s2("input_number", "timer_length"),
      at: s2("input_datetime", "alarm_time"),
      armed: s2("input_boolean", "alarm"),
      ring: ring ? ring.state : "Off"
    };
  }
  _ckWatch() {
    const c2 = this._ck();
    if (!c2) return;
    const t3 = c2.timer && c2.timer.state;
    const live2 = t3 === "active" || c2.ring !== "Off";
    if (live2 && !this._ckTick) {
      this._ckNow = Date.now();
      this._ckTick = setInterval(() => {
        this._ckNow = Date.now();
      }, 1e3);
    }
    if (!live2 && this._ckTick) {
      clearInterval(this._ckTick);
      this._ckTick = null;
    }
    if (c2.ring === "Alarm") this._ckRangAt = Date.now();
    const key = c2.armed && c2.armed.state === "on" && c2.at ? `${c2.at.state}|${c2.armed.last_changed}` : null;
    if (key !== this._ckSeen) {
      const first = this._ckSeen === void 0;
      this._ckSeen = key;
      if (!first && key && c2.ring === "Off") {
        this._ckShow = { snoozed: Date.now() - (this._ckRangAt || 0) < 5e3 };
        clearTimeout(this._ckShowTimer);
        this._ckShowTimer = setTimeout(() => {
          this._ckShow = null;
        }, 8e3);
      } else if (!key) {
        this._ckShow = null;
      }
    }
  }
  _ckDur(s2) {
    s2 = Math.max(0, Math.round(s2));
    const h2 = Math.floor(s2 / 3600), m2 = Math.floor(s2 % 3600 / 60), x3 = s2 % 60;
    return h2 ? `${h2}:${String(m2).padStart(2, "0")}:${String(x3).padStart(2, "0")}` : `${m2}:${String(x3).padStart(2, "0")}`;
  }
  // digits as big as the screen allows: Amazon Ember Display 800 digits are 0.6em wide, colons 0.31em
  _ckFit(text, extra = 0) {
    const s2 = String(text);
    const em = [...s2].reduce((w2, ch) => w2 + (ch === ":" ? 0.34 : 0.62), 0) + extra;
    return `font-size:min(44vh, ${(58 / em).toFixed(2)}vw)`;
  }
  _ckSecs(hms) {
    const p2 = String(hms || "0:0:0").split(":").map(Number);
    return (p2[0] || 0) * 3600 + (p2[1] || 0) * 60 + (p2[2] || 0);
  }
  _clockLayer() {
    const c2 = this._ck();
    if (!c2 || !this.hass) return J;
    const tm = c2.timer, ts = tm ? tm.state : "idle";
    const length = c2.len ? Number(c2.len.state) || 0 : 0;
    const own = tm && (tm.state === "active" || tm.state === "paused") ? this._ckSecs(tm.attributes.duration) : 0;
    const total = own || length;
    const ringing = c2.ring !== "Off";
    const dark = this._night() && !ringing;
    const cls = `screen ck ${dark ? "ck-night" : ""}`;
    const now = this._ckNow || Date.now();
    const stop = (e2) => {
      e2.stopPropagation();
      if (ringing) this._call("input_select", "select_option", { entity_id: `input_select.${c2.a}_ringing`, option: "Off" });
      else this._call("timer", "cancel", { entity_id: `timer.${c2.a}_timer` });
    };
    const reset = (e2) => {
      e2.stopPropagation();
      if (!total) return;
      if (ringing) this._call("input_select", "select_option", { entity_id: `input_select.${c2.a}_ringing`, option: "Off" });
      this._call("timer", "start", { entity_id: `timer.${c2.a}_timer`, duration: total });
    };
    const btn = (label, icon2, fn, main) => Z`
      <button class="ck-btn ${main ? "main" : ""}" @click=${fn}><ha-icon icon=${icon2}></ha-icon>${label}</button>`;
    if (c2.ring === "Alarm") {
      const d2 = new Date(now);
      const [h2, mm] = this._time(d2).split(":");
      return Z`
        <div class=${cls}>
          <div class="ck-top">
            <div class="ck-label"><ha-icon icon="mdi:alarm"></ha-icon>Alarm</div>
            <div class="ck-digits ring" style=${this._ckFit(h2 + ":" + mm)}>${h2}<span class="ck-colon">:</span>${mm}</div>
          </div>
          <div class="ck-btns">
            ${btn("Stop", "mdi:stop", stop)}
            ${btn("Snooze", "mdi:alarm-snooze", (e2) => {
        e2.stopPropagation();
        this._call("script", "voice_clock_snooze", { area: c2.a });
      }, true)}
          </div>
        </div>`;
    }
    if (c2.ring === "Timer" || ts === "active" || ts === "paused") {
      const left = c2.ring === "Timer" ? 0 : ts === "paused" ? this._ckSecs(tm.attributes.remaining) : (new Date(tm.attributes.finishes_at).getTime() - now) / 1e3;
      const txt = this._ckDur(Math.ceil(left - 0.05));
      const pct = total ? Math.max(0, Math.min(100, left / total * 100)) : 0;
      const label = c2.ring === "Timer" ? "Time's up" : ts === "paused" ? "Paused" : "Timer";
      const toggle2 = (e2) => {
        e2.stopPropagation();
        if (ts === "active") this._call("timer", "pause", { entity_id: `timer.${c2.a}_timer` });
        else if (ts === "paused") this._call("timer", "start", { entity_id: `timer.${c2.a}_timer` });
      };
      return Z`
        <div class="${cls} ck-fillmode">
          <div class="ck-fill" style="width:${pct}%"></div>
          <div class="ck-top">
            <div class="ck-label"><ha-icon icon=${c2.ring === "Timer" ? "mdi:bell-ring" : "mdi:timer-outline"}></ha-icon>${label}
              ${total && c2.ring !== "Timer" ? Z`<span class="ck-of">of ${this._ckDur(total)}</span>` : J}</div>
            <div class="ck-digits ${c2.ring === "Timer" ? "ring" : ""} ${ts === "paused" ? "paused" : ""}"
                 style=${this._ckFit(txt)} @click=${toggle2}>${txt}</div>
          </div>
          <div class="ck-btns">
            ${btn("Reset", "mdi:restore", reset)}
            ${btn("Stop", "mdi:stop", stop, true)}
          </div>
        </div>`;
    }
    if (this._ckShow && c2.at && c2.armed && c2.armed.state === "on") {
      const at2 = new Date(c2.at.state.replace(" ", "T"));
      const [h2, mm] = this._time(at2).split(":");
      const today = /* @__PURE__ */ new Date();
      today.setHours(0, 0, 0, 0);
      const days = Math.round((new Date(at2.getFullYear(), at2.getMonth(), at2.getDate()) - today) / 864e5);
      const day = days === 0 ? "Today" : days === 1 ? "Tomorrow" : at2.toLocaleDateString("en-AU", { weekday: "long" });
      const mins = Math.max(0, Math.round((at2 - Date.now()) / 6e4));
      const inTxt = mins < 60 ? `in ${mins} min` : `in ${Math.floor(mins / 60)} h${mins % 60 ? ` ${mins % 60} min` : ""}`;
      return Z`
        <div class=${cls} @click=${() => {
        clearTimeout(this._ckShowTimer);
        this._ckShow = null;
      }}>
          <div class="ck-top">
            <div class="ck-label"><ha-icon icon=${this._ckShow.snoozed ? "mdi:alarm-snooze" : "mdi:alarm-check"}></ha-icon>
              ${this._ckShow.snoozed ? "Snoozed" : "Alarm set"}</div>
            <div class="ck-digits" style=${this._ckFit(h2 + ":" + mm, 0.5)}>${h2}<span class="ck-colon">:</span>${mm}<span class="ck-ampm">${at2.getHours() < 12 ? "am" : "pm"}</span></div>
          </div>
          <div class="ck-when">${day}<span>${inTxt}</span></div>
        </div>`;
    }
    return J;
  }
  // option `nowplaying`: the screen's own speaker. Music on it (cast from Spotify or started
  // anywhere) takes the whole screen like the timer, and stays until it stops or is closed
  // with the chevron; the idle return (`nowplaying_return` s, else `idle`) brings it back while it's still playing, and a pause
  // lets it go after `idle`. Sleep Sounds and a dark room never show it.
  _npEnt() {
    const id = this._config && this._config.nowplaying;
    const e2 = id && this._st(id);
    if (!e2 || !["playing", "paused"].includes(e2.state)) return null;
    const a2 = e2.attributes;
    if (!a2.media_title || TRACK_ART[a2.media_title] || String(a2.media_content_id || "").includes("/local/sounds/")) return null;
    return e2;
  }
  _npWatch() {
    const e2 = this._npEnt(), st2 = e2 ? e2.state : "off";
    if (st2 === "playing" && this._npWas !== "playing") this._npHidden = false;
    if (st2 === "paused" && this._npWas === "playing") {
      clearTimeout(this._npPause);
      this._npPause = setTimeout(() => {
        const x3 = this._npEnt();
        if (!x3 || x3.state !== "playing") this._npHidden = true;
      }, this._config.idle * 1e3);
    }
    this._npWas = st2;
    const live2 = st2 === "playing" && !this._npHidden;
    if (live2 && !this._npTick) {
      this._npNow = Date.now();
      this._npTick = setInterval(() => {
        this._npNow = Date.now();
      }, 1e3);
    }
    if (!live2 && this._npTick) {
      clearInterval(this._npTick);
      this._npTick = null;
    }
  }
  // .mq text wider than its box scrolls to the end and back, at about 40px a second
  _marquee() {
    const els = this.renderRoot && this.renderRoot.querySelectorAll(".mq");
    if (!els || !els.length) return;
    requestAnimationFrame(() => els.forEach((el) => {
      const dx = Math.max(0, el.firstElementChild.scrollWidth - el.clientWidth);
      const key = dx > 2 ? String(Math.round(dx)) : "";
      if (el.dataset.dx === key) return;
      el.dataset.dx = key;
      el.classList.toggle("run", !!key);
      el.style.setProperty("--dx", `-${Math.round(dx)}px`);
      el.style.setProperty("--t", `${Math.max(6, dx / 40 / 0.64 + 2).toFixed(1)}s`);
    }));
  }
  // the music screen's accent: the album art's strongest colour, lifted to read on the dark
  // ground (orange until it loads, and for grey or unreadable art)
  _npAccent(pic) {
    if (!pic) return null;
    if (this._npPic === pic) return this._npCol;
    this._npPic = pic;
    this._npCol = null;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (this._npPic !== pic) return;
      try {
        const n2 = 64, cv = document.createElement("canvas");
        cv.width = cv.height = n2;
        const cx = cv.getContext("2d");
        cx.imageSmoothingEnabled = false;
        cx.drawImage(img, 0, 0, n2, n2);
        const d2 = cx.getImageData(0, 0, n2, n2).data, bins = {};
        for (let i2 = 0; i2 < d2.length; i2 += 4) {
          const [h3, sat2, l2] = rgbToHsl(d2[i2], d2[i2 + 1], d2[i2 + 2]);
          if (l2 < 0.12 || l2 > 0.92 || sat2 < 0.25) continue;
          const k2 = Math.round(h3 / 20) % 18, w2 = sat2 * sat2 * (1 - Math.abs(l2 - 0.5));
          const b2 = bins[k2] || (bins[k2] = { w: 0, x: 0, y: 0, s: 0 });
          const rad = h3 * Math.PI / 180;
          b2.w += w2;
          b2.x += Math.cos(rad) * w2;
          b2.y += Math.sin(rad) * w2;
          b2.s += sat2 * w2;
        }
        const best = Object.values(bins).sort((x3, y2) => y2.w - x3.w)[0];
        if (!best || best.w < n2 * n2 * 0.01) return;
        const h2 = (Math.atan2(best.y, best.x) * 180 / Math.PI + 360) % 360, sat = Math.max(0.55, best.s / best.w);
        this._npCol = { hot: `hsl(${h2.toFixed(0)} ${(sat * 100).toFixed(0)}% 64%)`, on: "#120d08" };
        this.requestUpdate();
      } catch (e2) {
      }
    };
    img.src = pic;
    return null;
  }
  _npLayer() {
    if (this._npHidden || this._wx || !this.hass || this._night()) return J;
    const e2 = this._npEnt();
    if (!e2) return J;
    const a2 = e2.attributes, id = e2.entity_id, playing = e2.state === "playing";
    const pic = this._pic(a2);
    const col = this._npAccent(pic);
    const dur2 = a2.media_duration || 0;
    let pos = a2.media_position || 0;
    if (playing && a2.media_position_updated_at) pos += ((this._npNow || Date.now()) - new Date(a2.media_position_updated_at).getTime()) / 1e3;
    pos = Math.max(0, dur2 ? Math.min(dur2, pos) : pos);
    const src = String(a2.app_name || a2.source || "").replace(/\s*\(.*\)$/, "").replace(/ Connect$/, "");
    const call = (svc, d2 = {}) => (ev) => {
      ev.stopPropagation();
      this._call("media_player", svc, Object.assign({ entity_id: id }, d2));
    };
    const b2 = (icon2, fn, cls = "") => Z`<button class="np-btn ${cls}" @click=${fn}><ha-icon icon=${icon2}></ha-icon></button>`;
    return Z`
      <div class="screen np" style=${col ? `--np-hot:${col.hot};--np-on:${col.on}` : ""}>
        ${pic ? Z`<div class="np-blur" style="background-image:url('${pic}')"></div>` : J}
        <div class="np-art" style=${pic ? `background-image:url('${pic}')` : ""}>
          ${pic ? J : Z`<ha-icon icon="mdi:music-note"></ha-icon>`}</div>
        <div class="np-side">
          <div class="np-head">
            <div class="np-src"><ha-icon icon=${playing ? "mdi:music" : "mdi:pause"}></ha-icon>${playing ? src || "Now playing" : "Paused"}</div>
            ${b2("mdi:chevron-down", (ev) => {
      ev.stopPropagation();
      this._npHidden = true;
      this._poke();
    }, "x")}
          </div>
          <div class="np-title mq"><span>${a2.media_title}</span></div>
          <div class="np-artist mq"><span>${a2.media_artist || ""}</span></div>
          ${dur2 ? Z`
            ${wave(pos / dur2, playing, "np-track")}
            <div class="np-times"><span>${this._ckDur(pos)}</span><span>-${this._ckDur(dur2 - pos)}</span></div>` : J}
          <div class="np-ctl">
            ${b2("mdi:skip-previous", call("media_previous_track"))}
            ${b2(playing ? "mdi:pause" : "mdi:play", call("media_play_pause"), "main")}
            ${b2("mdi:skip-next", call("media_next_track"))}
          </div>
        </div>
      </div>`;
  }
  // voice: a blue glow round the screen edge while the Assist satellite (`voice_satellite`)
  // is listening, processing or answering, like the light ring on an Echo
  _glow() {
    const id = this._config && this._config.voice_satellite;
    if (!id || /CrKey/.test(navigator.userAgent)) return J;
    const e2 = this._st(id);
    const st2 = e2 && ["listening", "processing", "responding"].includes(e2.state) ? e2.state : null;
    return st2 ? Z`<div class="va-glow ${st2}"></div>` : J;
  }
  _screen() {
    if (!this.hass || !this._config) return J;
    if (this._uncovered) {
      return Z`<button class="restore" @click=${() => {
        this._uncovered = false;
      }}>
        <ha-icon icon="mdi:fullscreen"></ha-icon></button>`;
    }
    if (this._wx) return this._wxPage();
    if (this._config.photo_screen) return Z`<div class="screen tablet on-photo">${this._photoScreen()}</div>`;
    const photos = this._page === "photos";
    if (photos && this._night()) return this._nightClock();
    if (photos && this._config.photo_clock && this._config.photos) {
      return Z`<div class="screen tablet on-photo">${this._photoClock()}</div>`;
    }
    const sw = this._swipePages();
    if (sw) {
      return Z`
        <div class="screen tablet swipe">
          ${this._pgStrip(sw)}
          ${this._topRight(false)}
          ${this._pop ? this._popSheet() : J}
          ${this._light ? this._lightSheet() : J}
        </div>`;
    }
    return Z`
      <div class="screen tablet ${photos ? "on-photo" : ""}">
        ${photos ? this._photos() : J}
        ${this._dock()}
        ${photos ? J : Z`<main class="page">${tabletPage(this)}</main>`}
        ${this._topRight(photos)}
        ${this._pop ? this._popSheet() : J}
        ${this._light ? this._lightSheet() : J}
      </div>`;
  }
  // the bedside at night: a big red clock on black, nothing else; a tap wakes the dock on Lights.
  // It drifts a few pixels each minute so nothing sits on the same pixels all night.
  _nightClock() {
    const d2 = this._now, m2 = d2.getMinutes();
    const [h2, mm] = this._time(d2).split(":");
    const date = d2.toLocaleDateString("en-AU", { weekday: "short", day: "numeric", month: "short" }).replace(",", "");
    return Z`
      <div class="screen night" @click=${() => this._go(this._swipePages() ? "home" : "controls")}>
        <div class="night-face" style="transform:translate(${m2 * 7 % 25 - 12}px, ${m2 * 5 % 17 - 8}px)">
          <div class="night-time">${h2}<span class="night-colon">:</span>${mm}</div>
          <div class="night-date">${date}</div>
        </div>
      </div>`;
  }
  // the full-screen forecast a voice question opens: one day (with its hours when the
  // hourly forecast reaches it) or the days asked for side by side. A tap closes it.
  _wxPage() {
    const ymd2 = (x3) => this._ymd(new Date(x3.datetime));
    const today = this._ymd(/* @__PURE__ */ new Date()), tmrw = this._ymd(new Date(Date.now() + 864e5));
    const daily = this._daily || [];
    const want = this._wx.dates.length ? this._wx.dates : [today];
    const days = daily.filter((f2) => want.includes(ymd2(f2)));
    const label = (f2, short) => {
      const k2 = ymd2(f2), d2 = new Date(f2.datetime);
      if (k2 === today) return "Today";
      if (k2 === tmrw && !short) return "Tomorrow";
      return d2.toLocaleDateString("en-AU", short ? { weekday: "short" } : { weekday: "long", day: "numeric", month: "short" });
    };
    const icon2 = (c2) => WEATHER[c2] || WEATHER.cloudy;
    const night = this._night() ? "#a8231b" : "";
    const rain = (f2) => f2.precipitation >= 0.2 ? `${f2.precipitation < 1 ? "<1" : Math.round(f2.precipitation)} mm` : "";
    const close = () => {
      clearTimeout(this._wxTimer);
      this._wx = null;
    };
    let body;
    if (!days.length) {
      body = Z`<div class="wx-none">No forecast</div>`;
    } else if (!this._wx.week || days.length === 1) {
      const f2 = days[0], k2 = ymd2(f2), [ic, name, col] = icon2(f2.condition);
      const now = Date.now() - 36e5;
      const hours = (this._hourly || []).filter((h2) => ymd2(h2) === k2 && new Date(h2.datetime) >= now).filter((h2, i2) => i2 % 3 === 0).slice(0, 6);
      const ch = this._chance, pct = ch && ch.daily[k2];
      const hpct = (h2) => {
        const d2 = new Date(h2.datetime);
        return ch && ch.hourly[`${this._ymd(d2)}T${String(d2.getHours()).padStart(2, "0")}`];
      };
      body = Z`
        <div class="wx-day">
          <div class="wx-main">
            <div class="wx-label">${label(f2)}</div>
            ${this._wxIcon(f2.condition, "wx-big", night)}
            <div class="wx-name">${name}</div>
          </div>
          <div class="wx-side">
            <div class="wx-temps"><span class="wx-hi">${this._deg(f2.temperature)}</span>
              <span class="wx-lo">${this._deg(f2.templow)}</span></div>
            <div class="wx-facts">
              ${typeof pct === "number" ? Z`<span><ha-icon icon="mdi:umbrella"></ha-icon>${pct}% chance</span>` : J}
              ${rain(f2) ? Z`<span><ha-icon icon="mdi:water"></ha-icon>${rain(f2)}</span>` : Z`<span><ha-icon icon="mdi:water-off"></ha-icon>Dry</span>`}
              ${typeof f2.wind_speed === "number" ? Z`<span><ha-icon icon="mdi:weather-windy"></ha-icon>${Math.round(f2.wind_speed)} km/h</span>` : J}
              ${typeof f2.uv_index === "number" ? Z`<span><ha-icon icon="mdi:sun-wireless"></ha-icon>UV ${Math.round(f2.uv_index)}</span>` : J}
            </div>
            ${hours.length > 1 ? Z`
              <div class="wx-hours">${hours.map((h2) => Z`
                <div class="wx-hour">
                  <span>${this._ampm(new Date(h2.datetime))}</span>
                  ${this._wxIcon(h2.condition, "", night)}
                  <b>${this._deg(h2.temperature)}</b>
                  ${typeof hpct(h2) === "number" ? Z`<i class="wx-pct">${hpct(h2)}%</i>` : J}
                </div>`)}</div>` : J}
          </div>
        </div>`;
    } else {
      body = Z`
        <div class="wx-week" style="grid-template-columns:repeat(${days.length}, minmax(0, 1fr))">
          ${days.map((f2) => {
        const [ic, name, col] = icon2(f2.condition);
        return Z`
            <div class="wx-col">
              <span class="wx-dow">${label(f2, true)}</span>
              ${this._wxIcon(f2.condition, "", night)}
              <span class="wx-cname">${name}</span>
              <b class="wx-chi">${this._deg(f2.temperature)}</b>
              <span class="wx-clo">${this._deg(f2.templow)}</span>
              <span class="wx-crain">${rain(f2) || "\xA0"}</span>
            </div>`;
      })}
        </div>`;
    }
    return Z`<div class="screen wx-screen ${this._night() ? "wx-night" : ""}" @click=${close}>${body}</div>`;
  }
  _topRight(onPhoto) {
    const w2 = this._st(this._config.weather);
    const cond = w2 ? this._cond(w2) : null;
    const t3 = w2 && w2.attributes.temperature;
    const [down, up] = this._holdToUncover();
    return Z`
      <div class="topright ${onPhoto ? "on-photo" : ""}"
           @pointerdown=${down} @pointerup=${up} @pointerleave=${up}>
        ${this._page === "home" && this._swipePages() ? J : this._washer()}
        ${cond ? Z`${this._wxIcon(w2.state, "wx")}
          <span class="temp">${this._deg(t3)}</span>` : J}
        <span class="clock">${this._time(this._now)}</span>
      </div>
      ${onPhoto ? this._npLine() : J}`;
  }
  // the washing machine bubble, beside the clock: `washer: {entity, started}`. The entity is an
  // input_select (idle/running/done) kept by the washing machine automation; the bubble shows
  // only while it's running (drum turning, minutes since `started`) or done (pulsing until the door opens).
  _washer() {
    const w2 = this._config.washer;
    const e2 = w2 && this._st(w2.entity);
    if (!e2 || !["running", "done"].includes(e2.state)) return J;
    const run = e2.state === "running";
    let label = "Washing done";
    if (run) {
      const s2 = w2.started && this._st(w2.started);
      const t0 = s2 ? new Date(s2.state.replace(" ", "T")) : null;
      const min = t0 && !isNaN(t0) ? Math.max(0, Math.floor((this._now - t0) / 6e4)) : null;
      label = min == null ? "Washing" : min < 60 ? `Washing \xB7 ${min} min` : `Washing \xB7 ${Math.floor(min / 60)} h ${min % 60} min`;
    }
    const icon2 = q`<svg class="wm-ico" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="2" width="18" height="20" rx="3.5" fill="none" stroke="currentColor" stroke-width="1.7"></rect>
        <line x1="3" y1="7" x2="21" y2="7" stroke="currentColor" stroke-width="1.4"></line>
        <circle cx="6.6" cy="4.6" r="0.9" fill="currentColor"></circle><circle cx="9.4" cy="4.6" r="0.9" fill="currentColor"></circle>
        <circle cx="12" cy="14.5" r="5.4" fill="none" stroke="currentColor" stroke-width="1.6"></circle>
        <g class="wm-drum">
          <path d="M8.2 15.4 Q10 13.4 12 15.2 T15.8 15.1 L15.6 16.6 Q13.6 18.6 10.8 18.1 Q8.9 17.6 8.2 15.4 Z" fill="currentColor" opacity="0.55"></path>
          <circle cx="10.4" cy="12.4" r="0.9" fill="currentColor" opacity="0.8"></circle>
          <circle cx="14.2" cy="12.9" r="0.7" fill="currentColor" opacity="0.8"></circle>
        </g>
        ${run ? J : q`<path d="M9.6 14.6 l1.7 1.7 l3.3 -3.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path>`}
      </svg>`;
    return Z`<button class="wm ${run ? "wm-run" : "wm-done"}" @pointerdown=${(ev) => ev.stopPropagation()}
        @click=${(ev) => {
      ev.stopPropagation();
      this._open(w2.entity);
    }}>${icon2}<span>${label}</span></button>`;
  }
  // the forgotten-washing alert: `washer.alert` (an input_boolean the automation switches on at
  // each reminder, and off when the door opens or a new cycle starts) takes the whole screen in a
  // pulsing orange-to-red glow until someone taps Got it. Over music; under a timer or alarm.
  // Never in a dark room (the night clock stays).
  _washLayer() {
    const w2 = this._config && this._config.washer;
    const a2 = w2 && w2.alert && this._st(w2.alert);
    if (!a2 || a2.state !== "on" || !this.hass || this._night()) return J;
    const e2 = this._st(w2.entity);
    const since2 = e2 && e2.state === "done" ? new Date(e2.last_changed) : null;
    const min = since2 ? Math.max(0, Math.floor((this._now - since2) / 6e4)) : null;
    const ago2 = min == null ? "" : min < 60 ? `Finished ${min} min ago` : `Finished ${Math.floor(min / 60)} h${min % 60 ? ` ${min % 60} min` : ""} ago`;
    const dismiss = (ev) => {
      ev.stopPropagation();
      this._call("input_boolean", "turn_off", { entity_id: w2.alert });
    };
    const icon2 = q`<svg class="wa-ico" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="2" width="18" height="20" rx="3.5" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
        <line x1="3" y1="7" x2="21" y2="7" stroke="currentColor" stroke-width="1.2"></line>
        <circle cx="6.6" cy="4.6" r="0.85" fill="currentColor"></circle><circle cx="9.4" cy="4.6" r="0.85" fill="currentColor"></circle>
        <circle cx="12" cy="14.5" r="5.4" fill="none" stroke="currentColor" stroke-width="1.4"></circle>
        <g class="wa-drum">
          <path d="M8.2 15.4 Q10 13.4 12 15.2 T15.8 15.1 L15.6 16.6 Q13.6 18.6 10.8 18.1 Q8.9 17.6 8.2 15.4 Z" fill="currentColor" opacity="0.6"></path>
          <circle cx="10.4" cy="12.4" r="0.8" fill="currentColor" opacity="0.85"></circle>
          <circle cx="14.2" cy="12.9" r="0.65" fill="currentColor" opacity="0.85"></circle>
        </g>
      </svg>`;
    return Z`
      <div class="screen wa" @pointerdown=${(ev) => ev.stopPropagation()}>
        <div class="wa-top">
          <div class="wa-label"><ha-icon icon="mdi:washing-machine-alert"></ha-icon>Washing machine</div>
          ${icon2}
        </div>
        <div class="wa-text">
          <div class="wa-title">The washing's still in there</div>
          ${ago2 ? Z`<div class="wa-sub">${ago2}</div>` : J}
        </div>
        <button class="wa-btn" @click=${dismiss}><ha-icon icon="mdi:check"></ha-icon>Got it</button>
      </div>`;
  }
  // under the clock on photos: what the `nowplaying` speaker is playing; a tap opens it full screen
  _npLine() {
    const e2 = this._npEnt();
    if (!e2) return J;
    const a2 = e2.attributes;
    return Z`
      <button class="np-line" @click=${(ev) => {
      ev.stopPropagation();
      this._npHidden = false;
    }}>
        <ha-icon icon=${e2.state === "playing" ? "mdi:music" : "mdi:pause"}></ha-icon>
        <span class="np-line-text"><b class="mq"><span>${a2.media_title}</span></b>${a2.media_artist ? Z`<span class="mq"><span>${a2.media_artist}</span></span>` : J}</span>
      </button>`;
  }
  // holding for 1.5s uncovers HA underneath, for edit mode
  _holdToUncover() {
    let hold;
    return [() => {
      hold = setTimeout(() => {
        fireHaptic("medium");
        this._uncovered = true;
      }, 1500);
    }, () => clearTimeout(hold)];
  }
  // --- status pills: who's home, then anything that needs a look ---------------
  // People are always shown; the rest appear only while their entity is in `when` (default "on").
  _status() {
    const pills = (this._config.status || []).map((x3) => {
      if (x3.sound) return J;
      if (x3.weather) return wxPill(this, x3);
      const e2 = this._st(x3.entity);
      if (!e2) return J;
      if (x3.person) {
        const home = e2.state === "home";
        return Z`
          <button class="tab st ${home ? "st-home" : "st-away"}" @click=${() => this._open(x3.entity)}>
            <ha-icon icon=${home ? "mdi:home-account" : "mdi:account-arrow-right-outline"}></ha-icon>
            <span>${home ? x3.name : `${x3.name} away`}</span></button>`;
      }
      if (x3.security) return secPill(this, x3);
      if (x3.count) return J;
      if (e2.state !== (x3.when || "on")) return J;
      const tap = x3.toggle ? () => this._call("homeassistant", "toggle", { entity_id: x3.entity }) : () => this._open(x3.entity);
      return Z`
        <button class="tab st ${x3.tone || "warn"}" @click=${tap}>
          <ha-icon icon=${x3.icon}></ha-icon><span>${x3.name}</span></button>`;
    });
    const air = (this._config.status_air || []).map((x3) => {
      const e2 = this._st(x3.entity);
      if (!e2) return J;
      const vals = (x3.sources || [{ entity: x3.entity }]).map((src) => {
        const s2 = this._st(src.entity);
        return s2 ? Number(src.attr ? s2.attributes[src.attr] : s2.state) : NaN;
      }).filter((v2) => isFinite(v2)).map((v2) => Math.round(v2));
      if (!vals.length) return J;
      const lo = Math.min(...vals), hi = Math.max(...vals);
      return Z`
        <button class="tab st reading" @click=${() => this._open(x3.entity)}>
          <ha-icon icon=${x3.icon} style="color:${x3.color || "var(--accent)"}"></ha-icon>
          <span>${lo === hi ? lo : `${lo}\u2013${hi}`}${x3.unit != null ? x3.unit : e2.attributes.unit_of_measurement || ""}</span>
          <small>${x3.name}</small></button>`;
    });
    const pillColor = (x3) => {
      const g2 = (x3.popup && x3.popup.sections || []).find((s2) => s2.type === "game" && s2.playthroughs);
      return g2 && gmColor(g2) || x3.color || "var(--accent)";
    };
    const counts = (this._config.status || []).filter((x3) => x3.count).map((x3) => {
      const e2 = this._st(x3.entity);
      const v2 = e2 ? Number(e2.state) + this._gameLive(x3, e2).h : NaN;
      if (!isFinite(v2)) return J;
      const text = e2.attributes.unit_of_measurement === "h" ? `${Math.floor(v2)}h${Math.round(v2 % 1 * 60) ? ` ${Math.round(v2 % 1 * 60)}m` : ""}` : `${Math.round(v2)}`;
      return Z`
        <button class="tab st count" style="--pill:${pillColor(x3)}" @click=${() => this._open(x3.entity)}>
          <ha-icon icon=${x3.icon || e2.attributes.icon}></ha-icon><span>${text}</span><small>${x3.name}</small></button>`;
    });
    const sounds = (this._config.status || []).filter((x3) => x3.sound).map((x3) => {
      const on = pillSound.playing(x3);
      return Z`
        <button class="tab st sound ${on ? "accent" : ""}" aria-pressed=${on ? "true" : "false"} @click=${() => pillSound.toggle(x3, this._u(x3.sound))}>
          <ha-icon icon=${on ? "mdi:stop" : x3.icon || "mdi:volume-high"}></ha-icon><span>${x3.name}</span></button>`;
    });
    return Z`<div class="status">${pills}${air}${sounds}${counts}</div>`;
  }
  // tap does onTap, a still 500ms hold does onHold (see _lightTile for why it's this careful)
  _tapHold(key, onTap, onHold) {
    const P2 = () => this._press || {};
    const up = () => clearTimeout(P2().timer);
    const down = (ev) => {
      up();
      const scrolling = performance.now() - (this._scrolledAt || 0) < 250;
      const p2 = this._press = { id: key, held: scrolling, x0: ev.clientX, y0: ev.clientY };
      if (scrolling) return;
      p2.timer = setTimeout(() => {
        if (performance.now() - (this._scrolledAt || 0) < 500) return;
        p2.held = true;
        fireHaptic("medium");
        onHold();
      }, 500);
    };
    const move = (ev) => {
      const p2 = P2();
      if (Math.abs(ev.clientX - p2.x0) > 8 || Math.abs(ev.clientY - p2.y0) > 8) up();
    };
    const click = () => {
      const p2 = P2();
      if (p2.id === key && p2.held) return;
      onTap();
    };
    return { down, move, up, click };
  }
  // a small light tile: tap toggles, hold for the full controls
  _lightTile(l2) {
    const e2 = this._st(l2.entity);
    if (!e2) return J;
    const on = e2.state === "on";
    const pct = on ? Math.round((e2.attributes.brightness || 255) / 2.55) : 0;
    const toggle2 = () => this._call("light", "toggle", { entity_id: l2.entity });
    const label = Z`<span class="tile-text"><span class="tile-name">${l2.name || e2.attributes.friendly_name}</span>
          <span class="muted">${on ? pct >= 100 ? "On" : `On \xB7 ${pct}%` : e2.state === "unavailable" ? "Unavailable" : "Off"}</span></span>`;
    if (this._iconToggles) {
      return Z`
        <button class="card tile light-tile ${on ? "on" : ""}" @click=${() => this._openLight(l2.entity)}>
          <span class="tile-ico tap" role="button" title=${on ? "Turn off" : "Turn on"}
                @click=${(ev) => {
        ev.stopPropagation();
        fireHaptic("light");
        toggle2();
      }}><ha-icon icon=${l2.icon || "mdi:lightbulb"}></ha-icon></span>
          ${label}
        </button>`;
    }
    const { down, move, up, click } = this._tapHold(l2.entity, toggle2, () => this._openLight(l2.entity));
    return Z`
      <button class="card tile light-tile ${on ? "on" : ""}" @pointerdown=${down} @pointermove=${move}
              @pointerup=${up} @pointerleave=${up} @pointercancel=${up}
              @click=${click}>
        <span class="tile-ico"><ha-icon icon=${l2.icon || "mdi:lightbulb"}></ha-icon></span>
        ${label}
      </button>`;
  }
  // --- pop-ups: ha-phone's Bubble Card pop-ups as sheets in this look ------------
  // config.popups[id] = {title, icon, sections}; config.links[entity] = id says which
  // tap opens which sheet. Anything without a link falls back to HA's more-info.
  _open(entityId) {
    const w2 = washerOf(this._config);
    if (entityId === w2.entity) {
      fireHaptic("light");
      this._config = Object.assign({}, this._config, { popups: Object.assign({}, this._config.popups, { __washer: washerPopup(w2) }) });
      this._pop = "__washer";
      this._loadHistory(this._config.popups.__washer);
      return;
    }
    const sec2 = (this._config.status || []).find((x3) => x3.security && x3.entity === entityId);
    if (sec2) {
      fireHaptic("light");
      this._config = Object.assign({}, this._config, { popups: Object.assign({}, this._config.popups, { __security: securityPopup(sec2) }) });
      this._pop = "__security";
      return;
    }
    const id = this._links()[entityId];
    if (String(entityId).startsWith("weather.") && !(id && this._config.popups[id])) {
      fireHaptic("light");
      this._config = Object.assign({}, this._config, { popups: Object.assign({}, this._config.popups, { __weather: weatherPopup() }) });
      this._pop = "__weather";
      return;
    }
    if (!id || !this._config.popups[id]) {
      this._fallbackOpen({ entity: entityId });
      return;
    }
    fireHaptic("light");
    this._pop = id;
    this._loadHistory(this._config.popups[id]);
  }
  async _loadHistory(p2) {
    p2.sections.filter((s2) => s2.type === "game").forEach((s2) => this._loadGame(s2.entity));
    const graphs = p2.sections.filter((s2) => s2.type === "graph" || s2.type === "multigraph");
    if (!graphs.length) return;
    const series = graphs.flatMap((s2) => s2.series || [{ entity: s2.entity }]);
    const plain2 = [...new Set(series.filter((x3) => !x3.attr).map((x3) => x3.entity))];
    const withAttr = [...new Set(series.filter((x3) => x3.attr).map((x3) => x3.entity))];
    const hours = Math.max(...graphs.map((s2) => s2.hours || 168));
    const start = new Date(Date.now() - hours * 3600 * 1e3).toISOString();
    const q2 = (ids, extra) => this.hass.callApi("GET", `history/period/${start}?filter_entity_id=${ids.join(",")}&end_time=${(/* @__PURE__ */ new Date()).toISOString()}${extra}`);
    try {
      const [r1, r2] = await Promise.all([
        plain2.length ? q2(plain2, "&minimal_response&no_attributes") : [],
        withAttr.length ? q2(withAttr, "&significant_changes_only=0") : []
      ]);
      const hist2 = Object.assign({}, this._hist);
      r1.forEach((list) => {
        if (!list.length) return;
        hist2[list[0].entity_id] = list.map((x3) => [new Date(x3.last_changed).getTime(), Number(x3.state)]).filter((x3) => !isNaN(x3[1]));
      });
      r2.forEach((list) => {
        if (!list.length) return;
        const id = list[0].entity_id;
        series.filter((x3) => x3.entity === id && x3.attr).forEach((x3) => {
          hist2[`${id}|${x3.attr}`] = list.map((h2) => [
            new Date(h2.last_updated || h2.last_changed).getTime(),
            Number((h2.attributes || {})[x3.attr])
          ]).filter((h2) => !isNaN(h2[1]));
        });
      });
      this._hist = hist2;
    } catch (e2) {
      console.warn("overlook-show: history", e2);
    }
  }
  _popSheet() {
    const p2 = this._config.popups[this._pop];
    if (!p2) return J;
    const close = (now) => {
      const sub = this._pop === "__camera" || this._pop === "__detail";
      const back = sub && this._popBack, ret = this._popReturn;
      this._popBack = this._popReturn = null;
      if (!back) {
        this._closeSheet(() => {
          this._pop = null;
        }, now);
        return;
      }
      const sheet = this.renderRoot.querySelector(".pop");
      if (now && sheet) {
        sheet.style.transition = sheet.style.transform = "";
        if (sheet.parentElement) sheet.parentElement.style.opacity = "";
        this._pop = back;
        this.updateComplete.then(() => this._sheetIn(sheet));
        return;
      }
      this._morph(sheet && sheet.querySelector(".sec-cams.one .sec-cam, .dt-hero"), () => {
        this._pop = back;
      }, ret, true);
    };
    return Z`
      <div class="scrim pop-scrim ${this._closing ? "closing" : ""}" @click=${() => close()} @touchmove=${(ev) => {
      if (ev.target === ev.currentTarget) ev.preventDefault();
    }}>
        <div class="sheet pop" @click=${(ev) => ev.stopPropagation()}
             @touchstart=${(ev) => this._swStart(ev, close)} @touchmove=${(ev) => this._swMove(ev)} @touchend=${() => this._swEnd()} @touchcancel=${() => this._swEnd(true)}>
          <div class="grabber"></div>
          <div class="pop-head">
            <span class="pop-ico" style=${(() => {
      const g2 = p2.sections.find((s2) => s2.type === "game");
      const c2 = g2 && (gmColor(g2) || g2.color);
      return c2 ? `background:color-mix(in srgb, ${c2} 18%, transparent);color:${c2}` : "";
    })()}><ha-icon icon=${p2.icon}></ha-icon></span>
            <span class="pop-title">${p2.title}</span>
            <button class="round small" title="Close" @click=${() => close()}><ha-icon icon="mdi:close"></ha-icon></button>
          </div>
          <div class="pop-body">${p2.sections.map((s2) => this._popSection(s2))}</div>
        </div>
      </div>`;
  }
  // --- swipe a sheet down to close it ----------------------------------------
  // Any vertical drag on a sheet that isn't on a control moves the sheet with the finger;
  // let go past 90px (or flick) and it slides away. preventDefault on touchmove is what
  // stops the HA app's pull-to-refresh, which used to reload the dashboard behind the sheet.
  // The scrolling body still scrolls: a drag only becomes a dismiss when it starts with
  // the body at the top and moves down.
  _swStart(ev, close) {
    const t3 = ev.touches[0];
    if (ev.touches.length > 1 || ev.target.closest && ev.target.closest(".split, .ctbar, .pl-row, input")) {
      this._sw = null;
      return;
    }
    const sheet = ev.currentTarget;
    const body = ev.target.closest && ev.target.closest(".pop-body");
    this._sw = { sheet, close, body, y0: t3.clientY, x0: t3.clientX, y: t3.clientY, t: performance.now(), v: 0, mode: null };
  }
  _swMove(ev) {
    const w2 = this._sw;
    if (!w2) return;
    const t3 = ev.touches[0], dy = t3.clientY - w2.y0;
    if (!w2.mode) {
      if (Math.abs(dy) < 6 && Math.abs(t3.clientX - w2.x0) < 6) return;
      w2.mode = dy > 0 && Math.abs(dy) > Math.abs(t3.clientX - w2.x0) && (!w2.body || w2.body.scrollTop <= 0) ? "drag" : "pass";
      if (w2.mode === "drag") w2.sheet.style.transition = "none";
    }
    if (w2.mode !== "drag") return;
    ev.preventDefault();
    const now = performance.now();
    w2.v = (t3.clientY - w2.y) / Math.max(1, now - w2.t);
    w2.y = t3.clientY;
    w2.t = now;
    w2.sheet.style.transform = `translateY(${Math.max(0, dy)}px)`;
  }
  _swEnd(cancel = false) {
    const w2 = this._sw;
    this._sw = null;
    if (!w2 || w2.mode !== "drag") return;
    const dy = w2.y - w2.y0;
    w2.sheet.style.transition = "transform 0.22s ease-out";
    if (!cancel && (dy > 90 || dy > 30 && w2.v > 0.6)) {
      w2.sheet.style.transform = "translateY(110%)";
      const scrim = w2.sheet.parentElement;
      if (scrim) {
        scrim.style.transition = "opacity 0.22s";
        scrim.style.opacity = "0";
      }
      setTimeout(() => w2.close(true), 200);
    } else {
      w2.sheet.style.transform = "";
    }
  }
  // Phone sheets slide down off the screen before they go (.closing on the scrim, 260 ms);
  // elsewhere, with reduced motion, or after a swipe (now), they go at once.
  _closeSheet(apply, now) {
    if (!this._config.phone && !now && !REDUCED()) {
      this._shrinkSheet(apply);
      return;
    }
    const still = !this._config.phone || now || REDUCED();
    if (still) {
      this._closing = false;
      apply();
      this.requestUpdate();
      return;
    }
    if (this._closing) return;
    this._closing = true;
    this.requestUpdate();
    setTimeout(() => {
      this._closing = false;
      apply();
      this.requestUpdate();
    }, 260);
  }
  // Kitchen display and Echo: a new sheet grows out of the spot that was tapped (the tile) and
  // the scrim's shade fades in; closing shrinks it back into the same spot. Runs from updated(),
  // once per sheet element (a sheet that stays up and changes content is left alone).
  _growSheets() {
    if (!this._config || this._config.phone || !this.renderRoot || REDUCED()) return;
    for (const sh of this.renderRoot.querySelectorAll(".scrim > .sheet")) {
      if (sh._grown || !sh.animate) continue;
      sh._grown = true;
      const r2 = sh.getBoundingClientRect();
      const tap = LAST_TAP && performance.now() - LAST_TAP.t < 1500 ? LAST_TAP : null;
      const o2 = sh._origin = tap ? { x: tap.x - (r2.left + r2.width / 2), y: tap.y - (r2.top + r2.height / 2) } : { x: 0, y: 40 };
      sh.animate(
        [{ transform: `translate(${o2.x}px, ${o2.y}px) scale(0.2)`, opacity: 0 }, { opacity: 1, offset: 0.3 }, { transform: "none", opacity: 1 }],
        { duration: 440, easing: "cubic-bezier(0.32, 0.72, 0, 1)" }
      );
      sh.parentElement.animate([{ backgroundColor: "transparent" }, {}], { duration: 300, easing: "ease-out" });
    }
  }
  // detail pop-ups' 24 hours / 7 days tabs: the new graph starts stretched or squeezed so its last
  // 24 hours sit where the old graph drew them (the right edge), then eases to its own scale
  _zoomGraph() {
    const z2 = this._dZoom;
    if (!z2 || !this.renderRoot) return;
    const g2 = this.renderRoot.querySelector(".dt-graph svg");
    if (!g2 || Number(g2.dataset.h) !== z2.to) return;
    this._dZoom = null;
    if (REDUCED() || !g2.animate) return;
    g2.style.transformOrigin = "100% 50%";
    g2.animate(
      [{ transform: `scaleX(${z2.to / z2.from})`, opacity: 0.4 }, { transform: "none", opacity: 1 }],
      { duration: 520, easing: "cubic-bezier(0.32, 0.72, 0, 1)" }
    );
  }
  _shrinkSheet(apply) {
    const all = this.renderRoot ? this.renderRoot.querySelectorAll(".scrim > .sheet") : [];
    const sh = all[all.length - 1];
    const done = () => {
      this._closing = false;
      apply();
      this.requestUpdate();
    };
    if (!sh || !sh.animate) {
      done();
      return;
    }
    if (this._closing) return;
    this._closing = true;
    const o2 = sh._origin || { x: 0, y: 40 }, scrim = sh.parentElement;
    scrim.style.pointerEvents = "none";
    const a2 = [
      sh.animate(
        [{ transform: "none", opacity: 1 }, { opacity: 1, offset: 0.55 }, { transform: `translate(${o2.x}px, ${o2.y}px) scale(0.2)`, opacity: 0 }],
        { duration: 260, easing: "cubic-bezier(0.4, 0, 0.8, 0.5)", fill: "forwards" }
      ),
      scrim.animate([{}, { backgroundColor: "transparent" }], { duration: 260, easing: "ease-in", fill: "forwards" })
    ];
    setTimeout(() => {
      done();
      this.updateComplete.then(() => {
        a2.forEach((x3) => x3.cancel());
        scrim.style.pointerEvents = "";
      });
    }, 250);
  }
  // nothing set up for this entity: still a Meridian pop-up (a light's sheet, a player, or the
  // detail pop-up with its "More in Home Assistant" link), never HA's own more-info dialog
  _fallbackOpen(x3) {
    const id = x3.entity, dom = id.split(".")[0];
    if (dom === "light") {
      this._openLight(id);
      return;
    }
    if (dom === "media_player") {
      const e2 = this._st(id);
      fireHaptic("light");
      const p2 = {
        title: x3.name || e2 && e2.attributes.friendly_name || id,
        icon: x3.icon || "mdi:speaker",
        sections: [{ type: "player", entity: id }]
      };
      this._config = Object.assign({}, this._config, { popups: Object.assign({}, this._config.popups, { __player: p2 }) });
      this._light = null;
      this._pop = "__player";
      return;
    }
    this._openDetail(x3);
  }
  // a tile's own pop-up (www/detail.js), morphing out of the tile; closing goes back into it
  _openDetail(x3, from) {
    fireHaptic("light");
    this._popBack = this._pop && this._pop !== "__detail" ? this._pop : null;
    this._popReturn = `.ptile[data-ent="${x3.entity}"]`;
    this._dRange = 24;
    this._dreq = {};
    const show = () => {
      this._config = Object.assign({}, this._config, { popups: Object.assign({}, this._config.popups, { __detail: detailPopup(this, x3) }) });
      this._pop = "__detail";
    };
    if (from && from.closest(".pop")) this._morph(from, show, ".dt-hero");
    else {
      show();
      this.requestUpdate();
    }
  }
  // slide a sheet up from below the screen again (the CSS animation only runs when it's created)
  _sheetIn(sheet) {
    if (!sheet || !sheet.animate || REDUCED()) return;
    if (!this._config.phone) {
      const o2 = sheet._origin || { x: 0, y: 40 };
      sheet.animate(
        [{ transform: `translate(${o2.x}px, ${o2.y}px) scale(0.2)`, opacity: 0 }, { opacity: 1, offset: 0.3 }, { transform: "none", opacity: 1 }],
        { duration: 440, easing: "cubic-bezier(0.32, 0.72, 0, 1)" }
      );
      return;
    }
    sheet.animate(
      [{ transform: "translateY(calc(100% + 40px))" }, { transform: "none" }],
      { duration: 420, easing: "cubic-bezier(0.32, 0.72, 0, 1)" }
    );
  }
  // The pop-up morphs into its next shape: apply() swaps what it shows, the sheet's height eases
  // from the old size to the new, and the picture grows out of (or back into) the tile that was
  // tapped (FLIP: laid out at the end, transformed back to the start, then let go). back = the
  // reverse trip, where the rest of the old view fades in around the tile.
  async _morph(fromEl, apply, toSel, back = false) {
    const sheet = fromEl && fromEl.closest(".pop");
    if (!sheet || !sheet.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      apply();
      this.requestUpdate();
      return;
    }
    const s0 = sheet.getBoundingClientRect(), f0 = fromEl.getBoundingClientRect();
    let still = null;
    try {
      const img = fromEl.querySelector("img");
      if (img && img.naturalWidth) {
        const cv = document.createElement("canvas");
        cv.width = img.naturalWidth;
        cv.height = img.naturalHeight;
        cv.getContext("2d").drawImage(img, 0, 0);
        still = cv.toDataURL("image/jpeg", 0.8);
      }
    } catch (e2) {
    }
    apply();
    this.requestUpdate();
    await this.updateComplete;
    const to = sheet.querySelector(toSel);
    const s1 = sheet.getBoundingClientRect();
    const opt = { duration: 440, easing: "cubic-bezier(0.32, 0.72, 0, 1)" };
    sheet.style.overflow = "hidden";
    const grow = sheet.animate([{ height: `${s0.height}px` }, { height: `${s1.height}px` }], opt);
    grow.finished.then(() => {
      sheet.style.overflow = "";
    }, () => {
      sheet.style.overflow = "";
    });
    if (!to) return;
    const t1 = to.getBoundingClientRect();
    const toImg = to.querySelector("img");
    if (still && toImg) {
      toImg.style.background = `#000 url(${still}) center / contain no-repeat`;
      toImg.addEventListener("load", () => {
        toImg.style.background = "";
      }, { once: true });
      setTimeout(() => {
        toImg.style.background = "";
      }, 3e3);
    }
    const dx = f0.left - t1.left, dy = f0.top - s0.top - (t1.top - s1.top);
    to.style.zIndex = "2";
    if (!to.classList.contains("sec-cam"))
      [...to.children].forEach((el) => el.animate(
        [{ opacity: 0 }, { opacity: 1 }],
        { duration: 220, delay: 200, easing: "ease-out", fill: "backwards" }
      ));
    to.animate([
      { transformOrigin: "0 0", transform: `translate(${dx}px, ${dy}px) scale(${f0.width / t1.width}, ${f0.height / t1.height})` },
      { transformOrigin: "0 0", transform: "none" }
    ], opt).finished.then(() => {
      to.style.zIndex = "";
    }, () => {
    });
    const fade = (el, delay) => el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay, easing: "ease-out", fill: "backwards" });
    sheet.querySelectorAll(".pop-head").forEach((el) => fade(el, 80));
    sheet.querySelectorAll(".pop-body > *, .dt > *, .sec-cams > *, .pop-grid > *").forEach((el) => {
      if (el !== to && !el.contains(to) && !to.contains(el)) fade(el, back ? 140 : 160);
    });
  }
  _popSection(s2) {
    if (s2.when) {
      const w2 = this._st(s2.when.entity);
      if (!w2 || w2.state !== s2.when.state) return J;
    }
    if (String(s2.type).startsWith("wx-")) return wxSection(this, s2);
    const head = s2.title ? Z`<div class="pop-sub">${s2.title}</div>` : J;
    switch (s2.type) {
      case "player":
        return Z`${head}${this._popPlayer(s2.entity)}`;
      case "washer":
        return this._popWasher(s2.washer);
      case "security":
        return secSection(this, s2);
      case "camera":
        return camSection(this, s2);
      case "game":
        return this._popGame(s2);
      case "detail":
        return detailSection(this, s2);
      case "graph":
        return Z`${head}${this._popGraph(s2)}`;
      case "multigraph":
        return Z`${head}${this._popMultiGraph(s2)}`;
      case "choices":
        return Z`${head}${this._popChoices(s2)}`;
      case "thermostat":
        return Z`${head}<div class="card ph-hp">${this._thermostat(s2.entity)}</div>`;
      default:
        return Z`${head}<div class="pop-grid">${(s2.items || []).map((x3) => this._popTile(x3))}</div>`;
    }
  }
  // play time per day for the last seven days, from the recorder's long-term statistics (the
  // sensor is total_increasing, so a day's "change" is the hours played that day)
  // Sony's played time only moves after a session ends. While the console plays this game, add
  // the session so far (session_start, stamped by the "GTA VI session times" automation); after it
  // ends, keep adding it until Sony's figure changes, so the total never dips in between.
  // Returns { h: hours to add, playing }.
  _gameLive(cfg, e2) {
    const none = { h: 0, playing: false };
    if (!cfg || !e2 || !cfg.console || !cfg.session_start) return none;
    const ts = (id) => {
      const s2 = this._st(id);
      return s2 && s2.attributes.timestamp ? s2.attributes.timestamp * 1e3 : null;
    };
    const start = ts(cfg.session_start), end = cfg.session_end ? ts(cfg.session_end) : null;
    if (!start) return none;
    const ps2 = this._st(cfg.console), now = (this._now || /* @__PURE__ */ new Date()).getTime();
    const playing = !!ps2 && ps2.state === "playing" && ps2.attributes.media_title === e2.attributes.title;
    if (playing) return { h: Math.max(0, now - start) / 36e5, playing };
    const synced = new Date(e2.last_changed).getTime();
    if (end && end > start && synced < end) return { h: (end - start) / 36e5, playing };
    return none;
  }
  // hourly, so a playthrough that starts part way through a day splits that day
  async _loadGame(id) {
    const d0 = /* @__PURE__ */ new Date();
    d0.setHours(0, 0, 0, 0);
    d0.setDate(d0.getDate() - 6);
    try {
      const r2 = await this.hass.callWS({
        type: "recorder/statistics_during_period",
        start_time: d0.toISOString(),
        statistic_ids: [id],
        period: "hour",
        types: ["change", "state"]
      });
      const rows2 = r2[id] || [];
      const hours = rows2.map((x3) => ({ t: new Date(x3.start), h: Math.max(0, x3.change || 0) }));
      const last = rows2.length ? rows2[rows2.length - 1].state : null;
      this._game = Object.assign({}, this._game, { [id]: { d0, hours, last } });
      this.requestUpdate();
    } catch (e2) {
      console.warn("overlook-show: game stats", e2);
    }
  }
  // A game's playthroughs, oldest first. `playthroughs` on the section lists the later ones as
  // { name, start (ISO time), at (total hours when it started), color }; the first runs from the
  // beginning in the section's own colour. Each gets its hours and its last-7-days bars.
  _gamePts(s2, total, live2) {
    const extra = (s2.playthroughs || []).map((p2) => ({ ...p2, from: new Date(p2.start) })).sort((a2, b2) => a2.from - b2.from);
    const pts = [{ name: "Playthrough 1", from: null, at: 0, color: s2.color }, ...extra];
    const g2 = (this._game || {})[s2.entity];
    return pts.map((p2, i2) => {
      const next = pts[i2 + 1], cur = !next;
      const hours = Math.max(0, (next ? next.at : total) - (p2.at || 0));
      const mine = (t3) => {
        const end = t3.getTime() + 36e5;
        return (!p2.from || end > p2.from) && (!next || end <= next.from);
      };
      const days = g2 ? Array.from({ length: 7 }, (_2, k2) => {
        const d2 = new Date(g2.d0);
        d2.setDate(g2.d0.getDate() + k2);
        const h2 = g2.hours.filter((x3) => x3.t.toDateString() === d2.toDateString() && mine(x3.t)).reduce((n2, x3) => n2 + x3.h, 0);
        const pending = g2.last != null ? Math.max(0, total - live2.h - g2.last) : 0;
        return { d: d2, h: h2 + (cur && k2 === 6 ? pending + live2.h : 0) };
      }) : [];
      return { ...p2, name: p2.name || `Playthrough ${i2 + 1}`, color: p2.color || s2.color || "var(--accent)", hours, days, cur };
    });
  }
  // swipe the hero left or right to change playthrough
  _gmSwipe(s2, n2, ev) {
    if (ev.type === "pointerdown") {
      this._gmX = ev.clientX;
      return;
    }
    if (this._gmX == null) return;
    const dx = ev.clientX - this._gmX;
    this._gmX = null;
    if (Math.abs(dx) < 40) return;
    const cur = gmPick(s2), to = Math.max(0, Math.min(n2 - 1, cur + (dx < 0 ? 1 : -1)));
    if (to !== cur) this._gmShow(s2, to);
  }
  _gmShow(s2, i2) {
    fireHaptic("light");
    gmSetPick(s2, i2);
    this.requestUpdate();
  }
  // A game's pop-up (the GTA VI pill): cover art and total played, this week against the total,
  // when it was last played, a bar per day for the last week, and the game's trophies
  _popGame(s2) {
    const e2 = this._st(s2.entity);
    if (!e2) return J;
    const a2 = e2.attributes;
    const hm2 = (h2) => {
      const m2 = Math.round(h2 * 60);
      return m2 < 60 ? `${m2}m` : `${Math.floor(m2 / 60)}h${m2 % 60 ? ` ${m2 % 60}m` : ""}`;
    };
    const live2 = this._gameLive(s2, e2);
    const total = (Number(e2.state) || 0) + live2.h;
    const pts = this._gamePts(s2, total, live2), many = pts.length > 1;
    const pt = pts[Math.min(pts.length - 1, gmPick(s2))];
    const col = pt.color, days = pt.days, played = pt.hours;
    const mon = /* @__PURE__ */ new Date();
    mon.setHours(0, 0, 0, 0);
    mon.setDate(mon.getDate() - (mon.getDay() + 6) % 7);
    const week = days.filter((x3) => x3.d >= mon).reduce((n2, x3) => n2 + x3.h, 0);
    const last = a2.last_played ? new Date(a2.last_played) : null;
    const lastTxt = (() => {
      if (live2.playing) return "now";
      if (!last || isNaN(last)) return "Not played yet";
      const today = /* @__PURE__ */ new Date();
      today.setHours(0, 0, 0, 0);
      const ago2 = Math.round((today - new Date(last).setHours(0, 0, 0, 0)) / 864e5);
      const day = ago2 === 0 ? "Today" : ago2 === 1 ? "Yesterday" : ago2 < 7 ? last.toLocaleDateString(void 0, { weekday: "long" }) : last.toLocaleDateString(void 0, { day: "numeric", month: "short" });
      return `${day}, ${this._ampm(last)}`;
    })();
    const max = Math.max(1, ...days.map((x3) => x3.h));
    const tr = a2.trophies, grades = [["platinum", "#8fa8c8"], ["gold", "#d9a521"], ["silver", "#a7adb7"], ["bronze", "#c27a4a"]];
    const got = tr ? grades.reduce((n2, [g2]) => n2 + ((tr.earned || {})[g2] || 0), 0) : 0;
    const all = tr ? grades.reduce((n2, [g2]) => n2 + ((tr.defined || {})[g2] || 0), 0) : 0;
    return Z`
      <div class="gm" style="--gm:${col}">
        <div class="gm-hero ${many ? "swipe" : ""}" @pointerdown=${(ev) => many && this._gmSwipe(s2, pts.length, ev)}
             @pointerup=${(ev) => many && this._gmSwipe(s2, pts.length, ev)} @pointercancel=${() => {
      this._gmX = null;
    }}>
          ${a2.image ? Z`<img class="gm-art" src=${a2.image} alt="" draggable="false">` : J}
          <div class="gm-total"><b>${hm2(played)}</b>
            <span>${many ? `${pt.name}${pt.from ? ` \xB7 from ${pt.from.toLocaleDateString(void 0, { day: "numeric", month: "short" })}` : ""}` : "played in total"}</span>
            <small>${many ? `${hm2(total)} in total \xB7 ` : ""}${pt.cur ? live2.playing ? "Playing now" : `Last played ${lastTxt}` : "Finished"}</small></div>
        </div>
        ${many ? Z`<div class="gm-dots">${pts.map((p2, i2) => Z`<button aria-label=${p2.name} style="--gm:${p2.color}"
            class=${p2 === pt ? "on" : ""} @click=${() => this._gmShow(s2, i2)}></button>`)}</div>` : J}
        <div class="gm-stats">
          <div><small>This week</small><b>${hm2(week)}</b><span>of ${hm2(played)}</span></div>
          ${tr ? Z`<div><small>Trophies</small><b>${got}<i> of ${all}</i></b><span>${tr.progress ?? 0}% complete</span></div>` : J}
        </div>
        ${days.length ? Z`
          <div class="pop-sub">Last 7 days</div>
          <div class="gm-bars">${days.map((x3) => Z`
            <div class="gm-day"><em>${x3.h ? hm2(x3.h) : ""}</em><span><i style="height:${x3.h / max * 100}%"></i></span>
              <small>${x3.d.toLocaleDateString(void 0, { weekday: "narrow" })}</small></div>`)}</div>` : J}
        ${tr ? Z`
          <div class="pop-sub">Trophies</div>
          <div class="gm-prog"><i style="width:${tr.progress || 0}%"></i></div>
          <div class="gm-trophies">${grades.map(([g2, c2]) => Z`
            <div><p><ha-icon icon="mdi:trophy" style="color:${c2}"></ha-icon><b>${(tr.earned || {})[g2] || 0}</b><span>/${(tr.defined || {})[g2] || 0}</span></p>
              <small>${g2[0].toUpperCase() + g2.slice(1)}</small></div>`)}</div>` : J}
      </div>`;
  }
  // the washer pop-up: what it's doing now, how long, and Hung it out once it's done
  _popWasher(w2) {
    const e2 = this._st(w2.entity);
    if (!e2) return J;
    const now = this._now || /* @__PURE__ */ new Date(), st2 = e2.state;
    const dur2 = (m2) => m2 < 60 ? `${m2} min` : `${Math.floor(m2 / 60)} h${m2 % 60 ? ` ${m2 % 60} min` : ""}`;
    const mins = (a2, b2) => Math.max(0, Math.round((b2 - a2) / 6e4));
    const s2 = this._st(w2.started), t0 = s2 ? new Date(s2.state.replace(" ", "T")) : null;
    const hasT0 = t0 && !isNaN(t0);
    const p2 = this._st(w2.power), watts = p2 ? Number(p2.state) : NaN;
    const phase = isNaN(watts) ? "" : watts > 1e3 ? "Heating the water" : watts > 300 ? "Spinning" : watts > 40 ? "Washing" : watts > 5 ? "Filling or resting" : "Quiet";
    const fin = new Date(new Date(e2.last_changed).getTime() - 2 * 6e4);
    let chip, big, sub;
    if (st2 === "running") {
      chip = "Running";
      big = hasT0 ? dur2(mins(t0, now)) : "Running";
      sub = [hasT0 ? `Started ${this._ampm(t0)}` : "", phase].filter(Boolean).join(" \xB7 ");
    } else if (st2 === "done") {
      chip = "Ready to hang out";
      big = `Finished ${dur2(mins(fin, now))} ago`;
      sub = [`Done at ${this._ampm(fin)}`, hasT0 ? `${dur2(mins(t0, fin))} cycle` : ""].filter(Boolean).join(" \xB7 ");
    } else {
      chip = "Empty";
      big = "Nothing in the wash";
      sub = hasT0 ? `Last wash started ${this._ampm(t0)}${t0.toDateString() === now.toDateString() ? " today" : ""}` : "";
    }
    const hung = (ev) => {
      ev.stopPropagation();
      fireHaptic("success");
      this._call("script", "turn_on", { entity_id: w2.hung_out });
    };
    return Z`
      <div class="wpop wpop-${st2}">
        <span class="wpop-chip">${chip}</span>
        <div class="wpop-big">${big}</div>
        ${sub ? Z`<div class="wpop-sub muted">${sub}</div>` : J}
        ${st2 === "running" && !isNaN(watts) ? Z`<div class="wpop-watts"><ha-icon icon="mdi:flash"></ha-icon>${Math.round(watts).toLocaleString()} W now</div>` : J}
        ${st2 === "done" ? Z`<button class="wpop-btn" @click=${hung}><ha-icon icon="mdi:tshirt-crew"></ha-icon>Hung it out</button>` : J}
      </div>`;
  }
  // a value the way ha-phone words it: Open/Closed, Home/Away, Low/OK, 90%, 4:30pm
  _fmt(e2, x3 = {}) {
    if (!e2) return "\u2013";
    const a2 = e2.attributes, dc = a2.device_class || "", dom = e2.entity_id.split(".")[0];
    if (x3.attr) {
      const v2 = a2[x3.attr];
      return v2 == null ? "\u2013" : `${typeof v2 === "number" ? Math.round(v2 * 10) / 10 : v2}${x3.unit || ""}`;
    }
    const s2 = e2.state;
    if (s2 === "unavailable") return "Unavailable";
    if (dom === "button") return "Press";
    if (s2 === "unknown") return "\u2013";
    if (dom === "person" || dom === "device_tracker") return s2 === "home" ? "Home" : s2 === "not_home" ? "Away" : s2;
    if (dom === "update") return s2 === "on" ? `${a2.latest_version} available` : `Up to date \xB7 ${a2.installed_version}`;
    if (dom === "binary_sensor") {
      if (["opening", "door", "window", "garage_door"].includes(dc)) return s2 === "on" ? "Open" : "Closed";
      if (dc === "battery") return s2 === "on" ? "Low" : "OK";
      if (dc === "problem") return s2 === "on" ? "Needs attention" : "OK";
      if (dc === "moisture") return s2 === "on" ? "Wet" : "Dry";
      return s2 === "on" ? "Yes" : "No";
    }
    if (dc === "timestamp") {
      const d2 = new Date(s2);
      if (isNaN(d2)) return s2;
      const day = d2.toDateString() === (/* @__PURE__ */ new Date()).toDateString() ? "" : `${DAYS[d2.getDay()][0]}${DAYS[d2.getDay()].slice(1).toLowerCase()} `;
      return day + this._ampm(d2);
    }
    if (dom === "climate") return s2 === "off" ? "Off" : s2;
    if (["switch", "automation", "input_boolean", "light", "fan"].includes(dom)) return s2 === "on" ? "On" : "Off";
    const n2 = Number(s2), u2 = a2.unit_of_measurement;
    if (!isNaN(n2) && s2 !== "") {
      const v2 = Math.round(n2 * 10) / 10;
      return u2 ? `${v2}${u2 === "%" || u2 === "\xB0C" ? u2 === "\xB0C" ? "\xB0" : "%" : " " + u2}` : `${v2}`;
    }
    return s2[0].toUpperCase() + s2.slice(1);
  }
  // one tile in a sheet: switches toggle, buttons press, numbers step, the rest open more-info
  _popTile(x3) {
    if (!x3.name) {
      const e0 = this._st(x3.entity);
      x3 = { ...x3, name: e0 && e0.attributes.friendly_name || x3.entity };
    }
    if (x3.when) {
      const w2 = this._st(x3.when.entity);
      if (!w2 || w2.state !== x3.when.state) return J;
    }
    const e2 = this._st(x3.entity);
    if (!e2) return J;
    const dom = x3.entity.split(".")[0];
    const val = this._fmt(e2, x3);
    if (dom === "number" && !x3.attr) {
      const a2 = e2.attributes, v2 = Number(e2.state), step = a2.step || 1;
      const set = (d2) => this._call("number", "set_value", { entity_id: x3.entity, value: clamp(v2 + d2, a2.min, a2.max) });
      return Z`
        <div class="ptile stepper">
          <span class="tile-ico"><ha-icon icon=${x3.icon}></ha-icon></span>
          <span class="tile-text"><span class="tile-name">${x3.name}</span><span class="muted">${val}</span></span>
          <span class="steps-btns">
            <button class="round small" @click=${() => set(-step)}><ha-icon icon="mdi:minus"></ha-icon></button>
            <button class="round small" @click=${() => set(step)}><ha-icon icon="mdi:plus"></ha-icon></button>
          </span>
        </div>`;
    }
    const toggles = ["switch", "automation", "input_boolean", "light", "fan"].includes(dom) && !x3.attr;
    const on = toggles && e2.state === "on";
    const alert = dom === "binary_sensor" && e2.state === "on" && !x3.attr || dom === "update" && e2.state === "on" || e2.attributes.device_class === "battery" && Number(e2.state) < 10;
    const tap = toggles ? () => this._call("homeassistant", "toggle", { entity_id: x3.entity }) : dom === "button" ? () => this._call("button", "press", { entity_id: x3.entity }) : (ev) => this._openDetail(x3, ev.currentTarget);
    return Z`
      <button class="ptile ${on ? "on" : ""} ${alert ? "alert" : ""} ${x3.wide ? "wide" : ""}" data-ent=${x3.entity} @click=${tap}>
        <span class="tile-ico"><ha-icon icon=${x3.icon || e2.attributes.icon || "mdi:information-outline"}></ha-icon></span>
        <span class="tile-text"><span class="tile-name">${x3.name}</span><span class="muted">${val}</span></span>
      </button>`;
  }
  // a row of options for one attribute: fan speed, swing, a source, an Apple TV app
  _popChoices(s2) {
    const e2 = this._st(s2.entity);
    if (!e2) return J;
    const now = e2.attributes[s2.attr];
    const [dom, svc] = s2.service.split(".");
    return Z`
      <div class="choices ${s2.compact ? "compact" : ""}">
        ${(s2.options || []).map((o2) => Array.isArray(o2) ? o2 : [o2.value, o2.name || o2.value, o2.icon || "mdi:circle-medium"]).map(([v2, name, icon2]) => Z`
          <button class="choice ${now === v2 ? "on" : ""}"
                  @click=${() => this._call(dom, svc, { entity_id: s2.entity, [s2.field]: v2 })}>
            <ha-icon icon=${icon2}></ha-icon><span>${name}</span></button>`)}
      </div>`;
  }
  _popPlayer(id, card = false) {
    const e2 = this._st(id);
    if (!e2) return J;
    const a2 = e2.attributes, playing = e2.state === "playing", off = ["off", "standby"].includes(e2.state);
    const vol = a2.volume_level, muted = a2.is_volume_muted;
    const mp = (svc, data = {}) => this._call("media_player", svc, Object.assign({ entity_id: id }, data));
    const step = (d2) => () => mp("volume_set", { volume_level: clamp(Math.round((vol + d2) * 100) / 100, 0, 1) });
    const dur2 = a2.media_duration || 0;
    let pos = a2.media_position || 0;
    if (playing && a2.media_position_updated_at) pos += ((this._npNow || Date.now()) - new Date(a2.media_position_updated_at).getTime()) / 1e3;
    pos = Math.max(0, dur2 ? Math.min(dur2, pos) : pos);
    if (playing && dur2 && !this._ppTick) {
      this._ppTick = setInterval(() => {
        if (!this._pop) {
          clearInterval(this._ppTick);
          this._ppTick = null;
          return;
        }
        this._npNow = Date.now();
        this.requestUpdate();
      }, 1e3);
    }
    return Z`
      <div class="pplayer ${muted ? "muted-vol" : ""}">
        <div class="pp-top">
          ${this._art(a2)}
          <div class="media-text">
            ${this._src(a2) ? Z`<div class="media-src">${this._src(a2)}</div>` : J}
            <div class="media-title">${this._title(a2) || (off ? "Off" : "Nothing playing")}</div>
            ${this._artist(a2) ? Z`<div class="media-artist">${this._artist(a2)}</div>` : J}
          </div>
          ${card ? vol != null ? Z`<span class="where-vol">${Math.round(vol * 100)}%</span>` : J : e2.attributes.supported_features & 128 ? Z`
            <button class="round small ${off ? "" : "power-on"}" title="Power" @click=${() => mp(off ? "turn_on" : "turn_off")}>
              <ha-icon icon="mdi:power"></ha-icon></button>` : J}
        </div>
        <div class="pp-ctrl">
          <button class="round small" @click=${() => mp("media_previous_track")}><ha-icon icon="mdi:skip-previous"></ha-icon></button>
          <button class="round play" @click=${() => mp("media_play_pause")}>
            <ha-icon icon=${playing ? "mdi:pause" : "mdi:play"}></ha-icon></button>
          <button class="round small" @click=${() => mp("media_next_track")}><ha-icon icon="mdi:skip-next"></ha-icon></button>
        </div>
        ${dur2 ? Z`
          <div class="pp-prog">
            ${wave(pos / dur2, playing, "pp-track")}
            <div class="pp-times"><span>${this._ckDur(pos)}</span><span>-${this._ckDur(dur2 - pos)}</span></div>
          </div>` : J}
        ${vol != null ? Z`
          <div class="pp-vol">
            <button class="round small" title="Volume down" @click=${step(-VOL_STEP)}><ha-icon icon="mdi:minus"></ha-icon></button>
            <button class="round small" title="Volume up" @click=${step(VOL_STEP)}><ha-icon icon="mdi:plus"></ha-icon></button>
            <button class="round small ${muted ? "is-muted" : ""}" title="Mute" @click=${() => mp("volume_mute", { is_volume_muted: !muted })}>
              <ha-icon icon=${muted ? "mdi:volume-off" : "mdi:volume-high"}></ha-icon></button>
          </div>` : J}
      </div>`;
  }
  // a week of one sensor as a filled line, like the mini-graph-card on ha-phone
  _popGraph(s2) {
    const e2 = this._st(s2.entity);
    let pts = (this._hist || {})[s2.entity];
    if (pts && e2 && !isNaN(Number(e2.state))) pts = [...pts, [Date.now(), Number(e2.state)]];
    const now = e2 ? this._fmt(e2) : "\u2013";
    if (!pts || pts.length < 2) {
      return Z`<div class="graph"><div class="graph-head"><span>${s2.name}</span><b>${now}</b></div>
        <div class="graph-empty muted">${pts ? "Not enough history yet" : "Loading\u2026"}</div></div>`;
    }
    const W2 = 320, H2 = 90;
    const t0 = pts[0][0], t1 = Date.now();
    let lo = Math.min(...pts.map((p2) => p2[1])), hi = Math.max(...pts.map((p2) => p2[1]));
    if (hi - lo < 1) {
      hi += 0.5;
      lo -= 0.5;
    }
    const X2 = (t3) => (t3 - t0) / (t1 - t0) * W2, Y2 = (v2) => H2 - 6 - (v2 - lo) / (hi - lo) * (H2 - 12);
    let d2 = `M0 ${Y2(pts[0][1]).toFixed(1)}`;
    pts.forEach((p2, i2) => {
      if (i2) d2 += ` L${X2(p2[0]).toFixed(1)} ${Y2(pts[i2 - 1][1]).toFixed(1)}`;
      d2 += ` L${X2(p2[0]).toFixed(1)} ${Y2(p2[1]).toFixed(1)}`;
    });
    const c2 = s2.color || "var(--accent)";
    return Z`
      <div class="graph">
        <div class="graph-head"><span>${s2.name}</span><b>${now}</b></div>
        <svg viewBox="0 0 ${W2} ${H2}" preserveAspectRatio="none">
          ${q`<path d="${d2} L${W2} ${H2} L0 ${H2} Z" fill=${c2} opacity="0.14"></path>
                <path d=${d2} fill="none" stroke=${c2} stroke-width="2" vector-effect="non-scaling-stroke"
                      stroke-linejoin="round" stroke-linecap="round"></path>`}
        </svg>
        <div class="graph-foot muted"><span>${Math.round(lo)}–${Math.round(hi)}${/* @__PURE__ */ ((u2) => u2 === "%" ? "%" : u2 === "W" ? " W" : "\xB0")(e2 && e2.attributes.unit_of_measurement)} ${(s2.hours || 168) >= 168 ? "this week" : (s2.hours || 168) <= 6 ? "lately" : "today"}</span>
          <span>${(s2.hours || 168) >= 48 ? `${(s2.hours || 168) / 24} days` : `${s2.hours} hours`}</span></div>
      </div>`;
  }
  // one reading per room, each its own colour (or, with average: true, one line for their mean)
  _popMultiGraph(s2) {
    const hours = s2.hours || 24, t1 = Date.now(), t0 = t1 - hours * 3600 * 1e3;
    const cur = (x3) => {
      const e2 = this._st(x3.entity);
      const v2 = e2 ? Number(x3.attr ? e2.attributes[x3.attr] : e2.state) : NaN;
      return isNaN(v2) ? null : v2;
    };
    const lines = s2.series.map((x3) => {
      const ok = (v2) => !s2.valid || v2 >= s2.valid[0] && v2 <= s2.valid[1];
      let pts = ((this._hist || {})[x3.attr ? `${x3.entity}|${x3.attr}` : x3.entity] || []).filter((p2) => ok(p2[1]));
      let c2 = cur(x3);
      if (c2 !== null && !ok(c2)) c2 = null;
      if (c2 !== null) pts.push([t1, c2]);
      return { ...x3, pts, now: c2 };
    });
    const unit = s2.unit != null ? s2.unit : "\xB0";
    const fmtv = (v2) => v2 === null || v2 === void 0 ? "\u2013" : unit === "%" ? `${Math.round(v2)}%` : unit === "\xB0" ? `${v2.toFixed(1)}\xB0` : `${Math.round(v2)}${unit}`;
    const at2 = (pts, t3) => {
      let v2 = null;
      for (const p2 of pts) {
        if (p2[0] <= t3) v2 = p2[1];
        else break;
      }
      return v2;
    };
    const N2 = Math.round(hours * 4), grid = [];
    for (let i2 = 0; i2 <= N2; i2++) grid.push(t0 + (t1 - t0) * i2 / N2);
    const smooth = (vals) => vals.map((v2, i2) => {
      if (v2 === null) return null;
      const w2 = vals.slice(Math.max(0, i2 - 2), i2 + 3).filter((x3) => x3 !== null);
      return w2.reduce((a2, b2) => a2 + b2, 0) / w2.length;
    });
    const onGrid = (vals) => smooth(vals).map((v2, i2) => [grid[i2], v2]).filter((p2) => p2[1] !== null);
    let plot = lines.map((l2) => ({ ...l2, pts: onGrid(grid.map((t3) => at2(l2.pts, t3))) }));
    if (s2.average) {
      const mean = grid.map((t3) => {
        const vals = lines.map((l2) => at2(l2.pts, t3)).filter((v2) => v2 !== null);
        return vals.length ? vals.reduce((a2, b2) => a2 + b2, 0) / vals.length : null;
      });
      const nows = lines.map((l2) => l2.now).filter((v2) => v2 !== null);
      plot = [{
        name: s2.name,
        color: s2.color || "var(--accent)",
        pts: onGrid(mean),
        now: nows.length ? nows.reduce((a2, b2) => a2 + b2, 0) / nows.length : null
      }];
    }
    const all = plot.flatMap((l2) => l2.pts.filter((p2) => p2[0] >= t0).map((p2) => p2[1]));
    if (all.length < 2) {
      return Z`<div class="graph"><div class="graph-head"><span>${s2.name}</span></div>
        <div class="graph-empty muted">${this._hist ? "Not enough history yet" : "Loading\u2026"}</div></div>`;
    }
    let lo = Math.min(...all), hi = Math.max(...all);
    if (hi - lo < 2) {
      const m2 = (hi + lo) / 2;
      lo = m2 - 1;
      hi = m2 + 1;
    }
    const W2 = 320, H2 = 110;
    const X2 = (t3) => (Math.max(t3, t0) - t0) / (t1 - t0) * W2, Y2 = (v2) => H2 - 6 - (v2 - lo) / (hi - lo) * (H2 - 12);
    const path = (pts) => {
      const q2 = pts.map((p2) => [X2(p2[0]), Y2(p2[1])]);
      if (!q2.length) return "";
      const f2 = (n2) => n2.toFixed(1);
      let d2 = `M${f2(q2[0][0])} ${f2(q2[0][1])}`;
      for (let i2 = 1; i2 < q2.length - 1; i2++) {
        d2 += ` Q${f2(q2[i2][0])} ${f2(q2[i2][1])} ${f2((q2[i2][0] + q2[i2 + 1][0]) / 2)} ${f2((q2[i2][1] + q2[i2 + 1][1]) / 2)}`;
      }
      if (q2.length > 1) d2 += ` L${f2(q2[q2.length - 1][0])} ${f2(q2[q2.length - 1][1])}`;
      return d2;
    };
    const one = plot.length === 1;
    return Z`
      <div class="graph mgraph">
        <div class="graph-head"><span>${s2.name}</span>${one ? Z`<b>${fmtv(plot[0].now)}</b>` : J}</div>
        <svg viewBox="0 0 ${W2} ${H2}" preserveAspectRatio="none">
          ${plot.map((l2) => {
      const d2 = path(l2.pts);
      return q`${one ? q`<path d="${d2} L${W2} ${H2} L0 ${H2} Z" fill=${l2.color} opacity="0.14"></path>` : J}
              <path d=${d2} fill="none" stroke=${l2.color} stroke-width=${one ? 2.5 : 2} vector-effect="non-scaling-stroke"
                    stroke-linejoin="round" stroke-linecap="round"></path>`;
    })}
        </svg>
        ${one ? J : Z`<div class="mg-legend">${plot.map((l2) => Z`
          <span><i style="background:${l2.color}"></i>${l2.name}<b>${fmtv(l2.now)}</b></span>`)}</div>`}
        <div class="graph-foot muted"><span>${fmtv(lo)}–${fmtv(hi)}</span>
          <span>${hours >= 48 ? `${hours / 24} days` : `${hours} hours`}</span></div>
      </div>`;
  }
  _dock() {
    return Z`
      <nav class="dock">
        <div class="dock-pill">
          ${TABLET_PAGES.map(([id, name, icon2]) => Z`
            <button class="dock-btn ${this._page === id ? "on" : ""}" title=${name}
                    @click=${() => this._go(id)}>
              <ha-icon icon=${icon2}></ha-icon>
            </button>`)}
        </div>
        ${this._config.photos ? Z`
          <button class="dock-btn photo-btn" title="Photos" @click=${() => this._go("photos")}>
            <ha-icon icon="mdi:image-multiple-outline"></ha-icon>
          </button>` : J}
      </nav>`;
  }
  // a room's lights on the desk: its name and All on/off, then its pills
  _deskLights(r2) {
    const lights = r2.lights;
    const lit = lights.filter((l2) => {
      const e2 = this._st(l2.entity);
      return e2 && e2.state === "on";
    }).length;
    return Z`
      <div class="card desk-card">
        <div class="card-title"><ha-icon class="desk-ico" icon=${r2.icon}></ha-icon>${r2.name}
          ${lit ? Z`<span class="count">${lit} on</span>` : J}
          ${r2.group && this._st(r2.group) ? Z`
            <button class="all-btn" @click=${() => this._call("light", lit ? "turn_off" : "turn_on", { entity_id: r2.group })}>
              ${lit ? "All off" : "All on"}</button>` : J}
        </div>
        <div class="desk-favs" style="--n:${Math.max(3, lights.length)}">${lights.map((l2) => this._pill(l2))}</div>
      </div>`;
  }
  _player(m2) {
    const id = m2.entity;
    const e2 = this._st(id);
    if (!e2) return J;
    const a2 = e2.attributes;
    const active = ["playing", "paused"].includes(e2.state) && a2.media_title;
    const state = e2.state === "playing" ? "Playing" : e2.state === "paused" ? "Paused" : e2.state === "unavailable" ? "Unavailable" : e2.state[0].toUpperCase() + e2.state.slice(1);
    const vol = a2.volume_level;
    const phone = this._config.phone;
    const pic = active ? this._pic(a2) : null;
    const powerTile = phone && POWER_TILES.includes(id);
    const showVol = !powerTile && vol != null && e2.state !== "off";
    const pct = showVol ? Math.round(vol * 100) : null;
    const step = (d2) => () => this._call("media_player", "volume_set", { entity_id: id, volume_level: clamp(Math.round((vol + d2) * 100) / 100, 0, 1) });
    return Z`
      <div class="card player ${phone && pic ? "has-art" : ""} ${phone && showVol ? "has-vol" : ""}" style=${phone && pic ? `--art:url('${pic}')` : ""}>
        ${phone && showVol ? Z`<span class="ph-vol">${pct}%</span>` : J}
        <div class="player-row" @click=${() => {
      if (this._links()[id]) this._open(id);
    }}>
          ${!phone && active && this._input(a2) ? this._art(a2, "small") : Z`
          <div class="art small" style=${!phone && pic ? `background-image:url('${pic}')` : ""}>
            ${!phone && pic ? J : Z`<ha-icon icon=${m2.icon || "mdi:speaker"}></ha-icon>`}
          </div>`}
          <div class="media-text">
            <div class="media-src">${m2.name || a2.friendly_name}</div>
            <div class="player-title">${active ? this._title(a2) : state}</div>
            ${active && (this._artist(a2) || a2.app_name) ? Z`<div class="media-artist">${this._artist(a2) || a2.app_name}</div>` : J}
          </div>
          ${active ? Z`
            <button class="round play" @click=${() => this._call("media_player", "media_play_pause", { entity_id: id })}>
              <ha-icon icon=${e2.state === "playing" ? "mdi:pause" : "mdi:play"}></ha-icon></button>` : J}
        </div>
        ${showVol && phone ? Z`
          <div class="transport power-pair">
            <button class="round small" title="Volume down" @click=${step(-VOL_STEP)}><ha-icon icon="mdi:minus"></ha-icon></button>
            <button class="round small" title="Volume up" @click=${step(VOL_STEP)}><ha-icon icon="mdi:plus"></ha-icon></button>
          </div>` : J}
        ${showVol && !phone ? Z`
          <div class="vol vol-pair vol-pct">
            <button class="round small" @click=${step(-VOL_STEP)}><ha-icon icon="mdi:minus"></ha-icon></button>
            <span class="where-vol">${pct}%</span>
            <button class="round small" @click=${step(VOL_STEP)}><ha-icon icon="mdi:plus"></ha-icon></button>
          </div>` : J}
        ${powerTile ? Z`
          <div class="transport power-pair">
            <button class="round small" title="Play/pause" @click=${() => this._call("media_player", "media_play_pause", { entity_id: id })}>
              <ha-icon icon=${e2.state === "playing" ? "mdi:pause" : "mdi:play"}></ha-icon></button>
            <button class="round small" title="Power" @click=${() => this._call("media_player", e2.state === "off" ? "turn_on" : "turn_off", { entity_id: id })}>
              <ha-icon icon="mdi:power"></ha-icon></button>
          </div>` : J}
        ${phone && !powerTile && vol == null && ["playing", "paused"].includes(e2.state) ? Z`
          <div class="transport">
            <button class="round small" @click=${() => this._call("media_player", "media_play_pause", { entity_id: id })}>
              <ha-icon icon=${e2.state === "playing" ? "mdi:pause" : "mdi:play"}></ha-icon></button>
          </div>` : J}
      </div>`;
  }
  // a plug or switch: like a light tile, the toggle is the quick control and its own pop-up
  // (www/detail.js) is the rest (phone: the icon toggles, the tile opens; elsewhere tap and hold)
  _switchTile(x3) {
    const e2 = this._st(x3.entity);
    if (!e2) return J;
    const on = e2.state === "on";
    const toggle2 = () => this._call("homeassistant", "toggle", { entity_id: x3.entity });
    const label = Z`<span class="tile-text"><span class="tile-name">${x3.name}</span>
          <span class="muted">${on ? "On" : e2.state === "unavailable" ? "Unavailable" : "Off"}</span></span>`;
    if (this._iconToggles) {
      return Z`
        <button class="card tile ${on ? "on" : ""}" @click=${() => this._open(x3.entity)}>
          <span class="tile-ico tap" role="button" title=${on ? "Turn off" : "Turn on"}
                @click=${(ev) => {
        ev.stopPropagation();
        fireHaptic("light");
        toggle2();
      }}><ha-icon icon=${x3.icon}></ha-icon></span>
          ${label}
        </button>`;
    }
    const { down, move, up, click } = this._tapHold(x3.entity, toggle2, () => this._open(x3.entity));
    return Z`
      <button class="card tile ${on ? "on" : ""}" @pointerdown=${down} @pointermove=${move}
              @pointerup=${up} @pointerleave=${up} @pointercancel=${up} @click=${click}>
        <span class="tile-ico"><ha-icon icon=${x3.icon}></ha-icon></span>
        ${label}
      </button>`;
  }
  // any other reading: its state as HA formats it; tap for the pop-up or HA's dialog
  _sensorTile(x3, big = false) {
    const e2 = this._st(x3.entity);
    if (!e2) return J;
    const n2 = Number(e2.state);
    if (big && e2.state !== "" && !isNaN(n2)) {
      const dc = e2.attributes.device_class, unit = e2.attributes.unit_of_measurement || "";
      const shown = this.hass.formatEntityState ? this.hass.formatEntityState(e2).replace(unit, "").trim() : String(Math.round(n2 * 10) / 10);
      return Z`
        <button class="card tile" @click=${() => this._open(x3.entity)}>
          <span class="tile-ico"><ha-icon icon=${x3.icon || e2.attributes.icon || "mdi:eye-outline"}></ha-icon></span>
          <span class="tile-text"><span class="tile-name">${x3.name || e2.attributes.friendly_name}</span>
            <span class="muted">${dc ? dc[0].toUpperCase() + dc.slice(1).replace(/_/g, " ") : "Reading"}</span></span>
          <span class="tile-val">${shown}<small>${unit}</small></span>
        </button>`;
    }
    const val = this.hass.formatEntityState ? this.hass.formatEntityState(e2) : `${e2.state}${e2.attributes.unit_of_measurement ? " " + e2.attributes.unit_of_measurement : ""}`;
    return Z`
      <button class="card tile" @click=${() => this._open(x3.entity)}>
        <span class="tile-ico"><ha-icon icon=${x3.icon || e2.attributes.icon || "mdi:eye-outline"}></ha-icon></span>
        <span class="tile-text"><span class="tile-name">${x3.name || e2.attributes.friendly_name}</span>
          <span class="muted">${val}</span></span>
      </button>`;
  }
  _plantTile(x3) {
    const e2 = this._st(x3.entity);
    if (!e2) return J;
    const v2 = Number(e2.state);
    return Z`
      <button class="card tile plant" @click=${() => this._open(x3.entity)}>
        <span class="tile-ico"><ha-icon icon="mdi:sprout"></ha-icon></span>
        <span class="tile-text"><span class="tile-name">${x3.name}</span>
          <span class="muted">Soil moisture</span></span>
        <span class="tile-val">${isNaN(v2) ? "\u2013" : Math.round(v2)}<small>%</small></span>
      </button>`;
  }
  _sceneBtn(x3, tile = false) {
    const [domain] = x3.entity.split(".");
    const e2 = this._st(x3.entity);
    const on = domain === "input_boolean" && e2 && e2.state === "on";
    const go = () => domain === "input_boolean" ? this._call("input_boolean", "toggle", { entity_id: x3.entity }) : this._call(domain, "turn_on", { entity_id: x3.entity });
    if (tile) {
      return Z`
        <button class="card tile ${on ? "on" : ""}" @click=${go}>
          <span class="tile-ico"><ha-icon icon=${x3.icon}></ha-icon></span>
          <span class="tile-text"><span class="tile-name">${x3.name}</span>
            <span class="muted">${domain === "input_boolean" ? on ? "On" : "Off" : "Tap to run"}</span></span>
        </button>`;
    }
    return Z`
      <button class="card scene ${on ? "on" : ""}" @click=${go}>
        <ha-icon icon=${x3.icon}></ha-icon><span>${x3.name}</span></button>`;
  }
  _miniScene(x3) {
    const [domain] = x3.entity.split(".");
    const e2 = this._st(x3.entity);
    const on = domain === "input_boolean" && e2 && e2.state === "on";
    const go = () => domain === "input_boolean" ? this._call("input_boolean", "toggle", { entity_id: x3.entity }) : this._call(domain, "turn_on", { entity_id: x3.entity });
    return Z`
      <button class="mini-scene ${on ? "on" : ""}" @click=${go}>
        <ha-icon icon=${x3.icon}></ha-icon>
        <span class="ms-name">${x3.name}</span></button>`;
  }
  // --- calendar: month grid + what's on --------------------------------------
  _gridStart(first) {
    const d2 = new Date(first);
    d2.setDate(d2.getDate() - (d2.getDay() + 6) % 7);
    return d2;
  }
  _toToday() {
    const t3 = /* @__PURE__ */ new Date();
    this._month = new Date(t3.getFullYear(), t3.getMonth(), 1);
    this._sel = this._ymd(t3);
    this._loadMonth();
  }
  _shiftMonth(n2) {
    const m2 = new Date(this._month.getFullYear(), this._month.getMonth() + n2, 1);
    this._month = m2;
    this._sel = this._ymd(m2.getMonth() === (/* @__PURE__ */ new Date()).getMonth() && m2.getFullYear() === (/* @__PURE__ */ new Date()).getFullYear() ? /* @__PURE__ */ new Date() : m2);
    this._loadMonth();
  }
  _pick(ymd2) {
    this._sel = ymd2;
    if (!this._config.phone) this._dayOpen = ymd2;
    const d2 = this._day(ymd2);
    if (d2.getMonth() !== this._month.getMonth()) this._month = new Date(d2.getFullYear(), d2.getMonth(), 1);
    this._loadMonth();
  }
  // each event listed under every day it covers (all-day ends are exclusive)
  _byDay(events) {
    const out = {};
    for (const e2 of events) {
      const s2 = this._d(e2.start), end = this._d(e2.end);
      const d2 = new Date(s2);
      d2.setHours(0, 0, 0, 0);
      for (let i2 = 0; i2 < 62 && (i2 === 0 || d2 < end); i2++) {
        (out[this._ymd(d2)] = out[this._ymd(d2)] || []).push(e2);
        d2.setDate(d2.getDate() + 1);
      }
    }
    return out;
  }
  _calendar() {
    if (!(this._config.calendars || []).length) {
      return Z`<div class="soon card"><ha-icon icon="mdi:calendar-month-outline"></ha-icon>
        <div class="soon-title">Calendar</div><div class="muted">No calendars set up.</div></div>`;
    }
    const m2 = this._month, today = this._ymd(/* @__PURE__ */ new Date());
    const gs2 = this._gridStart(m2);
    const days = new Date(m2.getFullYear(), m2.getMonth() + 1, 0).getDate();
    const weeks = Math.ceil(((m2.getDay() + 6) % 7 + days) / 7);
    const byDay = this._byDay(this._cal || []);
    const cells = Array.from({ length: weeks * 7 }, (_2, i2) => {
      const d2 = new Date(gs2);
      d2.setDate(d2.getDate() + i2);
      return d2;
    });
    const thisMonth = m2.getMonth() === (/* @__PURE__ */ new Date()).getMonth() && m2.getFullYear() === (/* @__PURE__ */ new Date()).getFullYear();
    if (this._config.bedside) {
      return Z`<div class="bed-two bed-cal">${this._dateCard(false)}${this._whatsOn(byDay, today)}</div>`;
    }
    if (!this._config.phone) {
      return Z`
        <div class="calendar big">
          <div class="month">
            <div class="month-head">
              <button class="nav-btn" title="Previous month" @click=${() => this._shiftMonth(-1)}>
                <ha-icon icon="mdi:chevron-left"></ha-icon></button>
              <button class="nav-btn" title="Next month" @click=${() => this._shiftMonth(1)}>
                <ha-icon icon="mdi:chevron-right"></ha-icon></button>
              <h1><span class="mon">${MONTHS[m2.getMonth()]}</span> <span class="yr">${m2.getFullYear()}</span></h1>
              <button class="today-btn" ?disabled=${thisMonth} @click=${() => this._toToday()}>Today</button>
            </div>
            <div class="dow">${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d2) => Z`<span>${d2}</span>`)}</div>
            <div class="mgrid" style="--weeks:${weeks}">
              ${cells.map((d2) => {
        const k2 = this._ymd(d2), ev = byDay[k2] || [];
        const fit = this._fit || 2;
        const shown = ev.length <= fit ? ev : ev.slice(0, fit - 1);
        return Z`
                  <button class="day ${d2.getMonth() !== m2.getMonth() ? "out" : ""} ${k2 === today ? "today" : ""}"
                          @click=${() => this._pick(k2)}>
                    <span class="dnum">${d2.getDate()}</span>
                    ${shown.map((e2) => Z`<span class="chip" style="--c:${e2.colour}"><i></i>
                      <b>${this._when(e2, d2) === "Ongoing" ? "" : this._when(e2, d2)}</b><span>${e2.summary}</span></span>`)}
                    ${ev.length > shown.length ? Z`<span class="more">+${ev.length - shown.length} more</span>` : J}
                  </button>`;
      })}
            </div>
          </div>
        </div>`;
    }
    return Z`
      <div class="calendar">
        <div class="card month">
          <div class="month-head">
            <h1>${LONG_MONTHS[m2.getMonth()]} <span class="muted">${m2.getFullYear()}</span></h1>
            ${thisMonth && this._sel === today ? J : Z`<button class="today-btn" @click=${() => this._toToday()}>Today</button>`}
            <button class="nav-btn" title="Previous month" @click=${() => this._shiftMonth(-1)}>
              <ha-icon icon="mdi:chevron-left"></ha-icon></button>
            <button class="nav-btn" title="Next month" @click=${() => this._shiftMonth(1)}>
              <ha-icon icon="mdi:chevron-right"></ha-icon></button>
          </div>
          <div class="dow">${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d2) => Z`<span>${d2}</span>`)}</div>
          <div class="mgrid" style="--weeks:${weeks}">
            ${cells.map((d2) => {
      const k2 = this._ymd(d2), ev = byDay[k2] || [];
      const fit = this._fit || 2;
      const shown = ev.length <= fit ? ev : ev.slice(0, fit - 1);
      return Z`
                <button class="day ${d2.getMonth() !== m2.getMonth() ? "out" : ""} ${k2 === today ? "today" : ""} ${k2 === this._sel ? "sel" : ""}"
                        @click=${() => this._pick(k2)}>
                  <span class="dnum">${d2.getDate()}</span>
                  ${this._config.phone ? Z`<span class="ev-dots">${ev.slice(0, 3).map((e2) => Z`<i style="background:${e2.colour}"></i>`)}</span>` : Z`
                    ${shown.map((e2) => Z`<span class="chip" style="--c:${e2.colour}">${e2.summary}</span>`)}
                    ${ev.length > shown.length ? Z`<span class="more">+${ev.length - shown.length} more</span>` : J}`}
                </button>`;
    })}
          </div>
        </div>
        ${this._whatsOn(byDay, today)}
      </div>`;
  }
  _when(e2, d2) {
    if (!e2.start.dateTime) return "All day";
    const s2 = this._d(e2.start);
    return s2.toDateString() === d2.toDateString() ? this._ampm(s2) : "Ongoing";
  }
  _whatsOn(byDay, today) {
    const sel = this._day(this._sel);
    const tomorrow = /* @__PURE__ */ new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const groups = [];
    for (let i2 = 0; i2 < 8; i2++) {
      const d2 = new Date(sel);
      d2.setDate(d2.getDate() + i2);
      const k2 = this._ymd(d2), ev = byDay[k2] || [];
      if (!ev.length && i2 > 0) continue;
      const label = k2 === today ? "Today" : k2 === this._ymd(tomorrow) ? "Tomorrow" : `${["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][d2.getDay()]} ${d2.getDate()} ${LONG_MONTHS[d2.getMonth()]}`;
      groups.push({ k: k2, d: d2, label, ev });
    }
    const when = (e2, d2) => this._when(e2, d2);
    return Z`
      <div class="card whatson">
        <div class="card-title">What's on</div>
        <div class="wo-list">
          ${this._cal == null ? Z`<div class="empty muted">Loading…</div>` : groups.map((g2) => Z`
            <div class="wo-day ${g2.k === today ? "is-today" : ""}">${g2.label}</div>
            ${g2.ev.length ? g2.ev.map((e2) => Z`
              <div class="wo-ev">
                <span class="wo-time">${when(e2, g2.d)}</span>
                <span class="bar" style="background:${e2.colour}"></span>
                <div class="wo-text">
                  <div class="ev-name">${e2.summary}</div>
                  ${e2.location ? Z`<div class="wo-loc muted">${e2.location.split(",")[0]}</div>` : J}
                </div>
              </div>`) : Z`<div class="empty muted">Nothing on.</div>`}`)}
          ${this._cal != null && groups.length === 1 && !groups[0].ev.length ? Z`<div class="empty muted">Nothing in the week after, either.</div>` : J}
        </div>
      </div>`;
  }
  // --- recipes: a static copy of Norish, synced to /local/norish ---------------
  async _loadLib() {
    if (this._lib && Date.now() - this._libAt < 10 * 60 * 1e3) return;
    try {
      const r2 = await fetch(this._u(`${this._config.recipes}/index.json?t=${Date.now()}`), { cache: "no-store" });
      if (!r2.ok) throw new Error(r2.status);
      this._lib = await r2.json();
      this._libAt = Date.now();
    } catch (e2) {
      console.warn("overlook-show: recipes", e2);
      if (!this._lib) this._lib = { error: true };
    }
  }
  _img(id) {
    return this._u(`${this._config.recipes}/img/${id}.jpg?v=${(this._lib.recipes[id] || {}).v || 0}`);
  }
  // A cast runs the dashboard from cast.home-assistant.io, so a bare "/local/..." or
  // "/api/..." path would point at Google's server. hassUrl() makes it absolute.
  _input(a2) {
    return INPUTS[a2.source] || null;
  }
  _pic(a2) {
    return this._input(a2) ? null : this._u(a2.entity_picture || TRACK_ART[a2.media_title]);
  }
  // the square beside a title: the artwork, or the input's icon on a tint, or a music note
  _art(a2, cls = "") {
    const pic = this._pic(a2), i2 = this._input(a2);
    return Z`<div class="art ${cls} ${i2 ? "input-art" : ""}" style=${pic ? `background-image:url('${pic}')` : ""}>
      ${pic ? J : Z`<ha-icon icon=${i2 && i2.icon || "mdi:music-note"}></ha-icon>`}</div>`;
  }
  _title(a2) {
    const i2 = this._input(a2);
    return i2 ? i2.title : a2.media_title;
  }
  _artist(a2) {
    const i2 = this._input(a2);
    return i2 ? i2.sub : a2.media_artist || "";
  }
  _src(a2) {
    return this._input(a2) ? "Input" : a2.app_name || a2.source;
  }
  _u(p2) {
    return p2 && p2[0] === "/" && p2[1] !== "/" && this.hass && this.hass.hassUrl ? this.hass.hassUrl(p2) : p2;
  }
  _recipeCard(id) {
    const r2 = this._lib.recipes[id];
    if (!r2) return J;
    return Z`
      <button class="rc" @click=${() => this._openRecipe(id)}>
        <span class="rc-img" style=${r2.img ? `background-image:url('${this._img(id)}')` : ""}>
          ${r2.img ? J : Z`<ha-icon icon="mdi:silverware-fork-knife"></ha-icon>`}</span>
        <span class="rc-name">${r2.n}</span>
        ${r2.t ? Z`<span class="rc-meta muted">${r2.t} min</span>` : J}
      </button>`;
  }
  _bookCard(b2) {
    const covers = b2.members.filter((id) => (this._lib.recipes[id] || {}).img).slice(0, 4);
    return Z`
      <button class="bk" @click=${() => {
      this._book = b2.id;
    }}>
        <span class="bk-cover n${covers.length}">
          ${covers.map((id) => Z`<span style="background-image:url('${this._img(id)}')"></span>`)}
        </span>
        <span class="rc-name">${b2.title}</span>
        <span class="rc-meta muted">${b2.members.length} recipes</span>
      </button>`;
  }
  _recipes() {
    this._loadLib();
    const L2 = this._lib;
    if (!L2) return Z`<div class="soon card"><div class="muted">Loading recipes…</div></div>`;
    if (L2.error) return Z`<div class="soon card"><ha-icon icon="mdi:cloud-off-outline"></ha-icon>
      <div class="muted">Recipes haven't synced to Home Assistant yet.</div></div>`;
    const book = this._book && L2.cookbooks.find((b2) => b2.id === this._book);
    return Z`
      ${this._recipe ? this._recipeSheet() : Z`
      <div class="recipes">
        ${book ? Z`
          <div class="lib-head">
            <button class="back" @click=${() => {
      this._book = null;
    }}><ha-icon icon="mdi:chevron-left"></ha-icon></button>
            <h1>${book.title}</h1><span class="muted">${book.members.length} recipes</span>
          </div>
          <div class="book-grid">${book.members.map((id) => this._recipeCard(id))}</div>` : Z`
          <div class="lib-head"><h1>Recipes</h1></div>
          <section class="shelf">
            <div class="card-title">Favourites</div>
            <div class="shelf-row">
              ${L2.favorites.length ? L2.favorites.map((id) => this._recipeCard(id)) : Z`<div class="empty muted">Heart a recipe in Norish and it shows here.</div>`}
            </div>
          </section>
          <section class="shelf">
            <div class="card-title">Recently added</div>
            <div class="shelf-row">${L2.recent.map((id) => this._recipeCard(id))}</div>
          </section>
          <section class="shelf">
            <div class="card-title">Cookbooks</div>
            <div class="shelf-row">${L2.cookbooks.map((b2) => this._bookCard(b2))}</div>
          </section>`}
      </div>`}`;
  }
  _isFav(id) {
    return !!(this._lib && this._lib.favorites && this._lib.favorites.includes(id));
  }
  // HA signs in to Norish and toggles it (shell_command.norish_favourite); the heart
  // changes at once and the index is re-read once HA is done
  async _toggleFav(id) {
    const want = !this._isFav(id);
    const before = this._lib.favorites;
    this._lib = Object.assign({}, this._lib, {
      favorites: want ? [id, ...before] : before.filter((x3) => x3 !== id)
    });
    try {
      await this._call("shell_command", "norish_favourite", { recipe: id, favourite: want ? "true" : "false" });
      this._libAt = 0;
      this._loadLib();
    } catch (e2) {
      console.warn("overlook-show: favourite", e2);
      this._lib = Object.assign({}, this._lib, { favorites: before });
    }
  }
  async _openRecipe(id) {
    this._recipe = { id, loading: true };
    try {
      const r2 = await fetch(this._u(`${this._config.recipes}/r/${id}.json?v=${(this._lib.recipes[id] || {}).v || 0}`));
      const d2 = await r2.json();
      if (this._recipe && this._recipe.id === id) this._recipe = d2;
    } catch (e2) {
      this._recipe = { id, error: true };
    }
  }
  _recipeSheet() {
    const d2 = this._recipe;
    const meta = [];
    if (d2.total || d2.prep || d2.cook) meta.push(`${d2.total || (d2.prep || 0) + (d2.cook || 0)} min`);
    if (d2.servings) meta.push(`Serves ${d2.servings}`);
    return Z`
      <div class="recipe">
        <div class="recipe-side">
          <button class="back" @click=${() => {
      this._recipe = null;
    }}><ha-icon icon="mdi:close"></ha-icon></button>
          <button class="heart ${this._isFav(d2.id) ? "on" : ""}" title="Favourite" @click=${() => this._toggleFav(d2.id)}>
            <ha-icon icon=${this._isFav(d2.id) ? "mdi:heart" : "mdi:heart-outline"}></ha-icon></button>
          <div class="recipe-photo" style=${(this._lib.recipes[d2.id] || {}).img ? `background-image:url('${this._img(d2.id)}')` : ""}></div>
          <h2>${d2.name || (this._lib.recipes[d2.id] || {}).n}</h2>
          ${meta.length ? Z`<div class="muted">${meta.join(" \xB7 ")}</div>` : J}
          ${d2.ingredients ? Z`
            <div class="card-title">Ingredients</div>
            <ul class="ings">${d2.ingredients.map((i2) => Z`<li>${i2}</li>`)}</ul>` : J}
        </div>
        <div class="recipe-main">
          ${d2.loading ? Z`<div class="muted">Loading…</div>` : d2.error ? Z`<div class="muted">Couldn't load this recipe.</div>` : Z`
            <div class="card-title">Method</div>
            <ol class="steps">${d2.steps.map((s2) => Z`<li><span>${s2}</span></li>`)}</ol>`}
        </div>
      </div>`;
  }
  // --- photos -------------------------------------------------------------
  // a tap on the slideshow: the kitchen goes Home; the old bedside layout kept its dock over the photos
  _photoTap() {
    if (!this._config.bedside) this._go("home");
  }
  _photos() {
    const cam = this._st(this._config.photos);
    const pic = cam && cam.attributes.entity_picture;
    const when = cam && cam.attributes.captured_at_primary;
    const d2 = when ? new Date(when) : null;
    const album = cam && cam.attributes.album_title;
    return Z`
      <div class="photo" @click=${() => this._photoTap()}>
        ${pic ? Z`<img src=${this._u(pic)} alt="">` : J}
        <div class="photo-shade"></div>
        <div class="photo-cap">
          ${album ? Z`<div class="cap-small">${album}</div>` : J}
          ${d2 ? Z`<div class="cap-big">${d2.getDate()} ${LONG_MONTHS[d2.getMonth()]} ${d2.getFullYear()}</div>` : J}
        </div>
      </div>`;
  }
  _dateCard(weather = true) {
    const n2 = this._now;
    const w2 = weather && this._st(this._config.weather);
    const cond = w2 ? this._cond(w2) : null;
    const f2 = this._forecast;
    return Z`
      <div class="card date-card">
        <div class="date-top">${DAYS[n2.getDay()]} ${MONTHS[n2.getMonth()]}</div>
        <div class="date-num">${n2.getDate()}</div>
        ${w2 ? Z`
          <div class="wx-card">
            ${this._wxIcon(w2.state)}
            <span class="wx-temp">${this._deg(w2.attributes.temperature)}</span>
            <div class="wx-side">
              <div class="wx-cond">${cond[1]}</div>
              ${f2 && w2.state !== "unavailable" ? Z`<div class="wx-hl">H ${Math.round(f2.temperature)}°&nbsp;&nbsp;L ${Math.round(f2.templow)}°</div>` : J}
            </div>
          </div>` : J}
      </div>`;
  }
  // the speaker whose card is showing: whatever is playing, else the last one picked
  _speakers() {
    return this._config.speakers.map((s2) => {
      const ents = s2.entities.map((e2) => this._st(e2)).filter(Boolean);
      const playing = ents.find((e2) => e2.state === "playing");
      const paused = ents.find((e2) => e2.state === "paused" && e2.attributes.media_title);
      const shown = playing || paused || ents.find((e2) => e2.attributes.media_title) || ents[0];
      return Object.assign({}, s2, { shown, playing: !!playing });
    });
  }
  _activeSpeaker() {
    const all = this._speakers();
    return all.find((s2) => s2.name === this._speaker && s2.playing) || all.find((s2) => s2.playing && s2.auto !== false) || all.find((s2) => s2.name === this._speaker) || all[0];
  }
  _mediaCard() {
    const sp = this._activeSpeaker();
    if (!sp || !sp.shown) return J;
    const e2 = sp.shown, a2 = e2.attributes;
    const playing = e2.state === "playing";
    const vol = a2.volume_level != null ? a2.volume_level : null;
    const title = this._title(a2) || "Nothing playing";
    const sub = this._artist(a2) || (a2.media_title ? "" : "Pick a speaker or start something in Spotify");
    const pair = !this._config.phone;
    return Z`
      <div class="card media-card">
        <div class="card-title">Active Media</div>
        <div class="media-row">
          ${this._art(a2)}
          <div class="media-text">
            ${this._src(a2) ? Z`<div class="media-src">${this._src(a2)}</div>` : J}
            <div class="media-title">${title}</div>
            <div class="media-artist">${sub}</div>
          </div>
          ${a2.media_title ? Z`
            <button class="round play" @click=${() => this._call("media_player", "media_play_pause", { entity_id: e2.entity_id })}>
              <ha-icon icon=${playing ? "mdi:pause" : "mdi:play"}></ha-icon>
            </button>` : J}
        </div>
        <div class="where-row">
          <button class="where" @click=${() => {
      this._picker = true;
    }}>
            <ha-icon icon=${sp.icon || "mdi:speaker"}></ha-icon>
            <span>${sp.name}</span>
            <ha-icon class="chev" icon="mdi:chevron-down"></ha-icon>
          </button>
          ${vol != null ? Z`<span class="where-vol">${Math.round(vol * 100)}%</span>` : J}
        </div>
        ${vol != null ? Z`
          <div class="vol ${pair ? "vol-pair" : ""}">
            <button class="round small" @click=${() => this._call("media_player", "volume_set", { entity_id: e2.entity_id, volume_level: clamp(Math.round((vol - VOL_STEP) * 100) / 100, 0, 1) })}>
              <ha-icon icon="mdi:minus"></ha-icon></button>
            ${pair ? J : Z`<div class="vol-bar"><div style="width:${Math.round(vol * 100)}%"></div></div>`}
            <button class="round small" @click=${() => this._call("media_player", "volume_set", { entity_id: e2.entity_id, volume_level: clamp(Math.round((vol + VOL_STEP) * 100) / 100, 0, 1) })}>
              <ha-icon icon="mdi:plus"></ha-icon></button>
          </div>` : J}
      </div>`;
  }
  _speakerSheet() {
    const active = this._activeSpeaker();
    return Z`
      <div class="scrim ${this._closing ? "closing" : ""}" @click=${() => this._closeSheet(() => {
      this._picker = false;
    })} @touchmove=${(ev) => {
      if (ev.target === ev.currentTarget) ev.preventDefault();
    }}>
        <div class="sheet card" @click=${(ev) => ev.stopPropagation()}
             @touchstart=${(ev) => this._swStart(ev, (now) => this._closeSheet(() => {
      this._picker = false;
    }, now))} @touchmove=${(ev) => this._swMove(ev)} @touchend=${() => this._swEnd()} @touchcancel=${() => this._swEnd(true)}>
          <div class="card-title">Play on</div>
          ${this._speakers().map((s2) => {
      const a2 = s2.shown ? s2.shown.attributes : {};
      const on = active && s2.name === active.name;
      return Z`
              <button class="sheet-row ${on ? "on" : ""}" @click=${() => this._pickSpeaker(s2, active)}>
                <ha-icon icon=${s2.icon || "mdi:speaker"}></ha-icon>
                <div class="sheet-text">
                  <div class="sheet-name">${s2.name}</div>
                  <div class="muted">${s2.playing ? `Playing ${a2.media_title || ""}` : s2.shown ? s2.shown.state.replace("_", " ") : "unavailable"}</div>
                </div>
                ${on ? Z`<ha-icon class="tick" icon="mdi:check"></ha-icon>` : J}
              </button>`;
    })}
          <div class="sheet-hint muted">Moving music works for Music Assistant playback. Spotify started from your phone stays where it is.</div>
        </div>
      </div>`;
  }
  async _pickSpeaker(target, active) {
    this._picker = false;
    this._speaker = target.name;
    try {
      localStorage.setItem(this._spKey(), target.name);
    } catch (e2) {
    }
    if (!active || active.name === target.name || !active.playing) return;
    if (!active.ma || !target.ma) return;
    const src = this._st(active.ma);
    if (!src || src.state !== "playing") return;
    try {
      await this._call(
        "music_assistant",
        "transfer_queue",
        { entity_id: target.ma, source_player: active.ma, auto_play: true }
      );
    } catch (e2) {
      console.warn("overlook-show: transfer", e2);
    }
  }
  // --- light pill: tap toggles, drag sets brightness -----------------------
  _pill(l2) {
    const e2 = this._st(l2.entity);
    if (!e2) return J;
    const on = e2.state === "on";
    const real = on ? Math.round((e2.attributes.brightness || 255) / 2.55) : 0;
    const drag = this._dragPct(l2.entity);
    this._last = this._last || {};
    if (on) this._last[l2.entity] = real;
    const pct = drag != null ? drag : real;
    const lit = drag != null ? drag > 0 : on;
    const at2 = clamp(lit ? pct : this._last[l2.entity] || 50, 22, 88);
    const rgb = e2.attributes.rgb_color;
    return Z`
      <div class="pill-wrap">
        <div class="pill-head">
          <div>
            <div class="pill-name">${l2.name || e2.attributes.friendly_name}</div>
            <div class="pill-state ${lit ? "lit" : ""}"><span class="txt">${lit ? pct >= 100 ? "On" : `On \xB7 ${pct}%` : "Off"}</span><span class="livetxt"></span></div>
          </div>
          <button class="dots" @click=${() => this._openLight(l2.entity)}>
            <ha-icon icon="mdi:dots-vertical"></ha-icon></button>
        </div>
        ${this._split(l2.entity, l2.icon, lit, pct, at2)}
        ${lit && rgb ? Z`<button class="swatch" style="background:rgb(${rgb.join(",")})"
            @click=${() => this._openLight(l2.entity)}></button>` : J}
      </div>`;
  }
  _moreInfo(entityId) {
    this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
  }
  // the split pill itself: drag to dim, tap = that brightness, tap the bulb = on/off
  _split(id, icon2, lit, pct, at2, cls = "", style = "") {
    return Z`
      <div class="split ${lit ? "lit" : ""} ${cls} ${this._press && this._press.id === id && this._press.moved ? "dragging" : ""}"
           style="--ov-at:${at2};${style}" data-lo=${cls === "big" ? 8 : 22} data-hi=${cls === "big" ? 96 : 88}
           @pointerdown=${(ev) => this._pillDown(ev, id, pct)}
           @pointermove=${(ev) => this._pillMove(ev)}
           @pointerup=${(ev) => this._pillUp(ev)}
           @pointercancel=${() => this._pillCancel()}
           @touchmove=${(ev) => ev.preventDefault()}>
        <div class="seg seg-top"></div>
        <div class="seg seg-bot">
          <span class="seg-ico"><ha-icon icon=${icon2 || "mdi:lightbulb-outline"}></ha-icon></span>
        </div>
      </div>`;
  }
  // --- light sheet: HA's light dialog laid out the same way, in this look --------
  // brightness pill, power, warm/cool white, colour swatches, then the group's bulbs.
  // The corner button still opens HA's own dialog for settings, history and effects.
  _openLight(id) {
    if (!this._st(id)) return;
    fireHaptic("light");
    this._pop = null;
    this._light = id;
    this._lightAt = performance.now();
  }
  _lightSheet() {
    const id = this._light, e2 = this._st(id);
    if (!e2) return J;
    const a2 = e2.attributes, on = e2.state === "on";
    const modes = a2.supported_color_modes || [];
    const dims = modes.some((m2) => m2 !== "onoff");
    const hasCt = modes.includes("color_temp");
    const hasCol = modes.some((m2) => ["hs", "xy", "rgb", "rgbw", "rgbww"].includes(m2));
    const real = on ? Math.round((a2.brightness || 255) / 2.55) : 0;
    const drag = this._dragPct(id);
    const pct = drag != null ? drag : real;
    const lit = drag != null ? drag > 0 : on;
    this._last = this._last || {};
    if (on) this._last[id] = real;
    const at2 = clamp(lit ? pct : this._last[id] || 50, 8, 96);
    const rgb = a2.rgb_color;
    const members = Array.isArray(a2.entity_id) ? a2.entity_id.filter((m2) => this._st(m2)) : [];
    const close = (now) => this._closeSheet(() => {
      this._light = null;
    }, now);
    const scrimClose = () => {
      if (performance.now() - (this._lightAt || 0) > 700) close();
    };
    const full = () => {
      close();
      this._moreInfo(id);
    };
    const room = !!this._lightRoom;
    const state = e2.state === "unavailable" ? "Unavailable" : lit ? dims ? `${pct}%` : "On" : "Off";
    return Z`
      <div class="scrim pop-scrim ${this._closing ? "closing" : ""}" @click=${scrimClose} @touchmove=${(ev) => {
      if (ev.target === ev.currentTarget) ev.preventDefault();
    }}>
        <div class="sheet pop lsheet ${this._config.phone || room ? "" : "two"} ${room ? "room" : ""}" @click=${(ev) => ev.stopPropagation()}
             @touchstart=${(ev) => this._swStart(ev, close)} @touchmove=${(ev) => this._swMove(ev)} @touchend=${() => this._swEnd()} @touchcancel=${() => this._swEnd(true)}>
          <div class="grabber"></div>
          <div class="pop-head">
            <span class="pop-ico ${lit ? "lit" : ""}"><ha-icon icon=${a2.icon || "mdi:lightbulb"}></ha-icon></span>
            <span class="pop-title">${this._lightName(id)}<span class="lsheet-state ${lit ? "lit" : ""}"><span class="txt">${state}</span><span class="livetxt"></span></span></span>
            ${room ? J : Z`<button class="round small" title="More settings" @click=${full}><ha-icon icon="mdi:dots-horizontal"></ha-icon></button>`}
            <button class="round small" title="Close" @click=${() => close()}><ha-icon icon="mdi:close"></ha-icon></button>
          </div>
          <div class="pop-body lsheet-body">
            <div class="lsheet-main">
              ${dims ? this._split(id, a2.icon, lit, pct, at2, "big", rgb && lit ? `--lit-c:rgb(${rgb.join(",")})` : "") : Z`<button class="lsheet-onoff ${lit ? "lit" : ""}" @click=${() => this._call("light", "toggle", { entity_id: id })}>
                    <ha-icon icon=${a2.icon || "mdi:lightbulb"}></ha-icon></button>`}
              <button class="lsheet-power ${on ? "on" : ""}" title=${on ? "Turn off" : "Turn on"}
                      @click=${() => this._call("light", "toggle", { entity_id: id })}>
                <ha-icon icon="mdi:power"></ha-icon></button>
            </div>
            ${room ? J : Z`<div class="lsheet-side">
              ${hasCt ? this._ctBar(id, a2) : J}
              ${hasCol ? this._swatches(id, a2) : J}
              ${members.length ? Z`
                <div class="pop-sub">Lights in this group</div>
                <div class="pop-grid">${members.map((m2) => this._memberTile(m2))}</div>` : J}
            </div>`}
          </div>
        </div>
      </div>`;
  }
  _lightName(id) {
    const l2 = [...this._config.lights || [], ...(this._config.phone_rooms || []).flatMap((r2) => r2.items || [])].find((x3) => x3.entity === id && x3.name) || { name: (this._names || {})[id] };
    const e2 = this._st(id);
    return l2 && l2.name || e2 && e2.attributes.friendly_name || id;
  }
  // warm on the left, cool on the right, like HA's own slider
  _ctBar(id, a2) {
    const lo = a2.min_color_temp_kelvin || 2e3, hi = a2.max_color_temp_kelvin || 6500;
    const pend = this._ct && this._ct.id === id ? this._ct.k : null;
    const cur = pend != null ? pend : a2.color_mode === "color_temp" && a2.color_temp_kelvin || null;
    const pos = cur != null ? clamp((cur - lo) / (hi - lo) * 100, 0, 100) : null;
    const k2 = (ev, r2) => Math.round(lo + clamp((ev.clientX - r2.left) / r2.width, 0, 1) * (hi - lo));
    const down = (ev) => {
      ev.currentTarget.setPointerCapture(ev.pointerId);
      const r2 = ev.currentTarget.getBoundingClientRect();
      this._ctPress = r2;
      this._ct = { id, k: k2(ev, r2) };
    };
    const move = (ev) => {
      if (this._ctPress) this._ct = { id, k: k2(ev, this._ctPress) };
    };
    const up = () => {
      if (!this._ctPress || !this._ct) return;
      this._ctPress = null;
      const val = this._ct.k;
      this._call("light", "turn_on", { entity_id: id, color_temp_kelvin: val });
      setTimeout(() => {
        if (this._ct && this._ct.k === val) this._ct = null;
      }, 1500);
    };
    return Z`
      <div class="pop-sub">White</div>
      <div class="ctbar" @pointerdown=${down} @pointermove=${move} @pointerup=${up} @touchmove=${(ev) => ev.preventDefault()}
           @pointercancel=${() => {
      this._ctPress = null;
      this._ct = null;
    }}>
        <span class="ct-end"><ha-icon icon="mdi:weather-sunset"></ha-icon></span>
        <span class="ct-end cool"><ha-icon icon="mdi:snowflake-variant"></ha-icon></span>
        ${pos != null ? Z`<span class="ct-thumb" style="left:${pos}%"></span>` : J}
      </div>`;
  }
  _swatches(id, a2) {
    const hs2 = a2.color_mode !== "color_temp" && a2.hs_color;
    return Z`
      <div class="pop-sub">Colour</div>
      <div class="swatches">
        ${SWATCHES.map(([h2, sat, label]) => {
      const near = hs2 && hs2[1] > 40 && Math.min(Math.abs(hs2[0] - h2), 360 - Math.abs(hs2[0] - h2)) < 16;
      return Z`<button class="sw ${near ? "on" : ""}" title=${label} style="--c:hsl(${h2} ${sat}% 58%)"
            @click=${() => this._call("light", "turn_on", { entity_id: id, hs_color: [h2, sat] })}></button>`;
    })}
      </div>`;
  }
  _memberTile(m2) {
    const e2 = this._st(m2), on = e2.state === "on";
    const pct = on && e2.attributes.brightness ? Math.round(e2.attributes.brightness / 2.55) : null;
    return Z`
      <button class="ptile ${on ? "on" : ""}" @click=${() => this._call("light", "toggle", { entity_id: m2 })}>
        <span class="tile-ico"><ha-icon icon=${e2.attributes.icon || "mdi:lightbulb"}></ha-icon></span>
        <span class="tile-text"><span class="tile-name">${this._lightName(m2)}</span>
          <span class="muted">${e2.state === "unavailable" ? "Unavailable" : on ? pct != null && pct < 100 ? `On \xB7 ${pct}%` : "On" : "Off"}</span></span>
      </button>`;
  }
  // --- playlists: cover tiles, tap plays on the Active Media speaker ---------
  _playlists() {
    const e2 = this._st(this._config.playlists);
    const items = e2 && e2.attributes.items || [];
    if (!items.length) return J;
    return Z`
      <div class="card-title pl-title">Playlists</div>
      <div class="pl-row">
        ${items.map((p2) => Z`
          <button class="pl" style=${p2.image ? `background-image:url('${this._u(p2.image)}')` : ""}
                  @click=${() => this._playList(p2)}>
            <span class="pl-shade"></span>
            <span class="pl-name">${p2.name}</span>
          </button>`)}
      </div>`;
  }
  _playList(p2) {
    const sp = this._activeSpeaker();
    if (!sp || !sp.ma) return;
    this._speaker = sp.name;
    try {
      localStorage.setItem(this._spKey(), sp.name);
    } catch (e2) {
    }
    this._call(
      "music_assistant",
      "play_media",
      { entity_id: sp.ma, media_id: p2.uri, media_type: "playlist", enqueue: "replace" }
    );
  }
  _pillDown(ev, id, pct) {
    const el = ev.currentTarget;
    el.setPointerCapture(ev.pointerId);
    const box = el.closest(".pill-wrap, .lsheet");
    this._press = {
      id,
      el,
      box,
      labels: box ? [...box.querySelectorAll(".pill-state, .lsheet-state")] : [],
      y: ev.clientY,
      rect: el.getBoundingClientRect(),
      moved: false,
      start: pct,
      pct,
      lo: Number(el.dataset.lo) || 22,
      hi: Number(el.dataset.hi) || 88,
      icon: !!(ev.target.closest && ev.target.closest(".seg-ico"))
    };
  }
  // While a finger is down nothing re-renders. Once per animation frame the pill gets one
  // CSS variable (--ov-at, read by the two clip-paths) and the label's plain-text twin is
  // rewritten. Clip-path changes repaint the pill only: no layout, no Lit, so it keeps up
  // with the display (60/120 Hz) even on the Nest Hub.
  _pillMove(ev) {
    const p2 = this._press;
    if (!p2) return;
    if (!p2.moved && Math.abs(ev.clientY - p2.y) < 4) return;
    if (!p2.moved) {
      p2.moved = true;
      p2.el.classList.add("dragging");
      if (p2.box) p2.box.classList.add("live");
    }
    p2.pct = clamp(Math.round((p2.rect.bottom - ev.clientY) / p2.rect.height * 100), 0, 100);
    if (!p2.raf) p2.raf = requestAnimationFrame(() => this._paint(p2));
  }
  _paint(p2) {
    p2.raf = 0;
    p2.el.style.setProperty("--ov-at", clamp(p2.pct, p2.lo, p2.hi));
    p2.el.classList.toggle("lit", p2.pct > 0);
    const now = performance.now();
    if (now - (p2.textAt || 0) >= 50 || p2.pct === 0) {
      p2.textAt = now;
      for (const l2 of p2.labels) {
        l2.lastElementChild.textContent = p2.pct === 0 ? "Off" : l2.classList.contains("pill-state") ? `On \xB7 ${p2.pct}%` : `${p2.pct}%`;
        l2.classList.toggle("zero", p2.pct === 0);
      }
    }
  }
  _endLive(p2) {
    if (p2.raf) cancelAnimationFrame(p2.raf);
    p2.el.classList.remove("dragging");
    if (p2.box) this.updateComplete.then(() => {
      p2.box.classList.remove("live");
      for (const l2 of p2.labels) l2.classList.remove("zero");
    });
  }
  _pillCancel() {
    if (this._press) this._endLive(this._press);
    this._press = null;
    this._drag = null;
  }
  // the value to draw for a light: the finger while dragging, then what was sent until HA agrees
  _dragPct(id) {
    const p2 = this._press;
    if (p2 && p2.id === id && p2.moved) return p2.pct;
    return this._drag && this._drag.id === id && "pct" in this._drag ? this._drag.pct : null;
  }
  _pillUp() {
    const p2 = this._press;
    this._press = null;
    if (!p2) return;
    this._endLive(p2);
    if (!p2.moved && p2.icon) {
      this._call("light", "toggle", { entity_id: p2.id });
      return;
    }
    const pct = p2.moved ? p2.pct : clamp(Math.round((p2.rect.bottom - p2.y) / p2.rect.height * 100), 1, 100);
    this._drag = { id: p2.id, pct, until: Date.now() + 6e3 };
    setTimeout(() => this._settle(true), 6100);
    if (pct <= 1) this._call("light", "turn_off", { entity_id: p2.id });
    else this._call("light", "turn_on", { entity_id: p2.id, brightness_pct: pct });
  }
  // drop the held brightness once HA's state matches it (or after 6 s, whatever HA says)
  _settle(timeout = false) {
    const d2 = this._drag;
    if (!d2 || !("pct" in d2)) return;
    const e2 = this._st(d2.id);
    const real = e2 && e2.state === "on" ? Math.round((e2.attributes.brightness || 255) / 2.55) : 0;
    const done = d2.pct <= 1 ? real === 0 : Math.abs(real - d2.pct) <= 2;
    if (done || timeout && Date.now() >= d2.until) this._drag = null;
  }
  // --- heat pump: actual temperature, -/+ for the target, a button per mode ----
  // `extra.head` sits beside the name, `extra.mid` above the mode buttons (the kitchen's Main page)
  _thermostat(id = this._config.climate, extra = {}) {
    const e2 = this._st(id);
    if (!e2) return J;
    const a2 = e2.attributes, mode = e2.state, step = a2.target_temp_step || 0.5;
    const pending = this._drag && this._drag.id === e2.entity_id ? this._drag.temp : null;
    const target = pending != null ? pending : a2.temperature;
    const label = mode === "off" ? "Off" : mode === "heat_cool" ? "Auto" : mode[0].toUpperCase() + mode.slice(1).replace("_", " ");
    const modes = [["heat", "Heat", "mdi:fire"], ["cool", "Cool", "mdi:snowflake"], ["off", "Off", "mdi:power"]].filter(([m2]) => (a2.hvac_modes || []).includes(m2));
    return Z`
      <div class="thermo">
        <div class="pill-head"><div class="pill-name">Heat pump</div>${extra.head || J}</div>
        <div class="hp-now ${this._links()[id] ? "linked" : ""}" @click=${() => {
      if (this._links()[id]) this._open(id);
    }}>
          <span class="hp-temp">${count(a2.current_temperature, 1, "\xB0")}</span>
          <span class="hp-mode ${mode}">${label}</span>
          ${this._links()[id] ? Z`<ha-icon class="hp-more" icon="mdi:chevron-right"></ha-icon>` : J}
        </div>
        <div class="hp-target">
          <button class="hp-step" title="Cooler" @click=${() => this._nudge(e2, -step)}>
            <ha-icon icon="mdi:minus"></ha-icon></button>
          <div class="hp-set">${target == null ? "\u2013" : count(Math.round(target / step) * step, step < 1 ? 1 : 0, "\xB0")}</div>
          <button class="hp-step" title="Warmer" @click=${() => this._nudge(e2, step)}>
            <ha-icon icon="mdi:plus"></ha-icon></button>
        </div>
        ${extra.mid || J}
        <div class="modes">
          ${modes.map(([m2, name, icon2]) => Z`
            <button class="mode ${mode === m2 ? "on " + m2 : ""}"
                    @click=${() => this._call("climate", "set_hvac_mode", { entity_id: e2.entity_id, hvac_mode: m2 })}>
              <ha-icon icon=${icon2}></ha-icon><span>${name}</span></button>`)}
        </div>
      </div>`;
  }
  // taps add up locally and go to HA once they stop, so three quick taps are one call
  _nudge(e2, delta) {
    const a2 = e2.attributes;
    const from = this._drag && this._drag.id === e2.entity_id ? this._drag.temp : a2.temperature;
    const temp = clamp(from + delta, a2.min_temp, a2.max_temp);
    this._drag = { id: e2.entity_id, temp };
    fireHaptic();
    clearTimeout(this._nudgeTimer);
    this._nudgeTimer = setTimeout(() => {
      this._call("climate", "set_temperature", { entity_id: e2.entity_id, temperature: temp });
      setTimeout(() => {
        if (this._drag && this._drag.id === e2.entity_id && this._drag.temp === temp) this._drag = null;
      }, 2500);
    }, 700);
  }
  _shopping() {
    if (!this._config.todo) return J;
    const items = this._todo || [];
    return Z`
      <div class="card shopping">
        <div class="card-title">Shopping list <span class="count">${items.length || ""}</span>
          <button class="add" title="Add an item" @click=${() => this._startAdd()}>
            <ha-icon icon="mdi:plus"></ha-icon></button></div>
        ${this._adding ? Z`
          <form class="add-row" @submit=${(ev) => this._addItem(ev)}>
            <input id="add-item" placeholder="Add an item" autocomplete="off" enterkeyhint="done"
                   @blur=${(ev) => {
      if (!ev.target.value.trim()) this._adding = false;
    }}>
            <button class="add-go" type="submit">Add</button>
          </form>` : J}
        <div class="items">
          ${items.length ? items.map((i2) => Z`
            <button class="item" @click=${() => this._call(
      "todo",
      "update_item",
      { entity_id: this._config.todo, item: i2.uid, status: "completed" }
    )}>
              <span class="box"></span><span>${i2.summary}</span>
            </button>`) : Z`<div class="empty muted">All done.</div>`}
        </div>
      </div>`;
  }
  async _startAdd() {
    this._adding = true;
    await this.updateComplete;
    const i2 = this.shadowRoot.getElementById("add-item");
    if (i2) i2.focus();
  }
  _addItem(ev) {
    ev.preventDefault();
    const input = this.shadowRoot.getElementById("add-item");
    const text = input.value.trim();
    if (!text) {
      this._adding = false;
      return;
    }
    this._call("todo", "add_item", { entity_id: this._config.todo, item: text });
    input.value = "";
    input.focus();
  }
  static styles = [WX_CSS, DETAIL_CSS, o`
    :host {
      --bg: linear-gradient(165deg, #f4f7fd 0%, #e4ecf9 100%);
      --card: rgba(255, 255, 255, 0.78);
      --bar: rgba(255, 255, 255, 0.55);
      --card-edge: rgba(255, 255, 255, 0.95);
      --inset: #eef3fb;
      --sheet: rgba(255, 255, 255, 0.96);
      --pop: rgba(255, 255, 255, 0.94);
      --grid-line: rgba(22, 42, 84, 0.08);
      --ink: #142038;
      --muted: #6c7891;
      --accent: #1d5cf0;
      --accent-soft: rgba(29, 92, 240, 0.12);
      --warm: #f39a43;
      --cool: #3f86f2;
      --track: #dbe5f5;
      --track-strong: #b9c6db;
      --shadow: 0 1px 2px rgba(22, 42, 84, 0.04), 0 10px 30px rgba(22, 42, 84, 0.07);
      --display: "Amazon Ember Display", "Amazon Ember", system-ui, sans-serif;
      --body: "Amazon Ember", system-ui, sans-serif;
      display: block;
    }
    @media (prefers-color-scheme: dark) {
      :host(:not([scheme="light"])) {
        --bg: linear-gradient(165deg, #0b0f18 0%, #121827 100%);
        --card: rgba(29, 35, 50, 0.82);
        --bar: rgba(29, 35, 50, 0.55);
        --card-edge: rgba(255, 255, 255, 0.05);
        --inset: rgba(255, 255, 255, 0.05);
        --sheet: rgba(29, 35, 50, 0.82);
        --pop: rgba(29, 35, 50, 0.82);
        --grid-line: rgba(255, 255, 255, 0.07);
        --ink: #eef2fb;
        --muted: #8e99b0;
        --accent: #6b9bff;
        --accent-soft: rgba(107, 155, 255, 0.16);
        --track: rgba(255, 255, 255, 0.1);
        --track-strong: rgba(255, 255, 255, 0.22);
        --shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
      }
    }
    /* option scheme: an entity that picks the look instead of the device (sun.sun: dark below the horizon) */
    :host([scheme="dark"]) {
        --bg: linear-gradient(165deg, #0b0f18 0%, #121827 100%);
        --card: rgba(29, 35, 50, 0.82);
        --bar: rgba(29, 35, 50, 0.55);
        --card-edge: rgba(255, 255, 255, 0.05);
        --inset: rgba(255, 255, 255, 0.05);
        --sheet: rgba(29, 35, 50, 0.82);
        --pop: rgba(29, 35, 50, 0.82);
        --grid-line: rgba(255, 255, 255, 0.07);
        --ink: #eef2fb;
        --muted: #8e99b0;
        --accent: #6b9bff;
        --accent-soft: rgba(107, 155, 255, 0.16);
        --track: rgba(255, 255, 255, 0.1);
        --track-strong: rgba(255, 255, 255, 0.22);
        --shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
      }
    * { box-sizing: border-box; }
    button { font: inherit; color: inherit; border: 0; background: none; padding: 0; cursor: pointer;
             -webkit-tap-highlight-color: transparent; }
    .screen {
      position: fixed; inset: 0; z-index: 10; overflow: hidden;
      background: var(--bg); color: var(--ink); font-family: var(--body);
      display: grid; grid-template-columns: 88px 1fr;
      padding-top: env(safe-area-inset-top, 0px);
      user-select: none; -webkit-user-select: none;
    }

    .restore { position: fixed; right: 16px; bottom: 16px; z-index: 10; width: 48px; height: 48px;
               border-radius: 50%; background: #1d5cf0; color: #fff; display: grid; place-items: center; }
    .muted { color: var(--muted); }
    .card {
      background: var(--card); border: 1px solid var(--card-edge); border-radius: 30px;
      box-shadow: var(--shadow); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
    }
    .card-title { font-size: 17px; font-weight: 600; letter-spacing: -0.01em; color: var(--ink);
                  display: flex; align-items: center; gap: 8px; }
    .count { font-size: 13px; font-weight: 700; color: var(--accent); background: var(--accent-soft);
             border-radius: 999px; padding: 1px 8px; }
    .count:empty { display: none; }

    /* top right: weather and clock, as on the Show */
    .topright { position: absolute; top: calc(env(safe-area-inset-top, 0px) + 18px); right: 30px;
                display: flex; align-items: center; gap: 10px; z-index: 3;
                font-family: var(--body); font-weight: 500; }
    .topright .wx { --mdc-icon-size: 26px; }
    .topright .temp { font-size: 26px; }
    .topright .clock { font-size: 34px; font-weight: 500; letter-spacing: -0.01em; margin-left: 8px;
                       font-variant-numeric: tabular-nums; }
    .topright.on-photo { color: #fff; text-shadow: 0 1px 12px rgba(0, 0, 0, 0.45); }
    .topright.on-photo .clock { font-size: 62px; }
    .topright.on-photo .temp { font-size: 40px; font-weight: 600; }
    .topright.on-photo .wx { --mdc-icon-size: 38px; }
    /* the washing machine bubble */
    .wm { border: 0; font: inherit; font-size: 16px; font-weight: 700; display: flex; align-items: center; gap: 8px;
          padding: 7px 14px 7px 9px; margin-right: 6px; border-radius: 999px; text-shadow: none;
          color: var(--accent); background: color-mix(in srgb, var(--accent) 14%, var(--card)); }
    .wm .wm-ico { width: 26px; height: 26px; flex: none; }
    .wm-run .wm-drum { transform-box: view-box; transform-origin: 12px 14.5px; animation: wm-spin 1.6s linear infinite; }
    .wm-done { color: #fff; background: var(--accent); animation: wm-pulse 2.4s ease-in-out infinite; }
    .on-photo .wm { background: rgba(0, 0, 0, 0.32); color: #fff; backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); }
    .on-photo .wm-done { background: var(--accent); }
    @keyframes wm-spin { 0% { transform: rotate(0deg); } 45% { transform: rotate(200deg); } 55% { transform: rotate(160deg); } 100% { transform: rotate(360deg); } }
    @keyframes wm-pulse { 0%, 100% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--accent) 45%, transparent); }
                          50% { box-shadow: 0 0 0 8px color-mix(in srgb, var(--accent) 0%, transparent); } }
    @media (prefers-reduced-motion: reduce) { .wm-run .wm-drum, .wm-done { animation: none; } }
    /* the forgotten-washing alert: the whole screen glowing light orange to red and back */
    .screen.wa { z-index: 880; grid-template-columns: minmax(0, 1fr); grid-template-rows: 1fr auto auto; gap: 3.5vh;
          padding: 6vh 5.5vw 6vh; color: #2a0a03; background: #ff8a3d; isolation: isolate; }
    .wa::before { content: ""; position: absolute; inset: -20%; z-index: -1;
                  background: radial-gradient(ellipse at 50% 55%, #ffc27a 0%, #ff8a3d 38%, #e8432c 72%, #b81e1e 100%);
                  animation: wa-breathe 2.6s ease-in-out infinite; }
    .wa::after { content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none;
                 box-shadow: inset 0 0 6vh 1vh rgba(190, 20, 20, 0.85); animation: wa-edge 2.6s ease-in-out infinite; }
    @keyframes wa-breathe { 0%, 100% { filter: hue-rotate(0deg) saturate(1); transform: scale(1); }
                            50% { filter: hue-rotate(-18deg) saturate(1.25) brightness(0.92); transform: scale(1.08); } }
    @keyframes wa-edge { 0%, 100% { box-shadow: inset 0 0 4vh 0.5vh rgba(200, 30, 20, 0.55); }
                         50% { box-shadow: inset 0 0 14vh 4vh rgba(180, 10, 10, 0.95); } }
    .wa-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 3vw; min-height: 0; }
    .wa-label { display: flex; align-items: center; gap: 1.4vw; font-family: var(--display); font-weight: 700;
                font-size: 6.5vh; white-space: nowrap; padding-top: 1vh; }
    .wa-label ha-icon { --mdc-icon-size: 7.5vh; }
    .wa-ico { height: 34vh; width: auto; flex: none; }
    .wa-drum { transform-box: view-box; transform-origin: 12px 14.5px; animation: wa-rock 2.6s ease-in-out infinite; }
    @keyframes wa-rock { 0%, 100% { transform: rotate(-14deg); } 50% { transform: rotate(14deg); } }
    .wa-text { min-width: 0; }
    .wa-title { font-family: var(--display); font-weight: 800; font-size: min(15vh, 8.2vw); line-height: 0.95;
                letter-spacing: -0.02em; text-wrap: balance; }
    .wa-sub { margin-top: 1.6vh; font-family: var(--display); font-weight: 700; font-size: 6vh; opacity: 0.75; }
    .wa-btn { height: 20vh; border: 0; border-radius: 7vh; background: rgba(42, 10, 3, 0.86); color: #ffd9b0;
              display: flex; align-items: center; justify-content: center; gap: 1.6vw; font-family: var(--display);
              font-weight: 700; font-size: 7vh; transition: transform 0.12s; }
    .wa-btn ha-icon { --mdc-icon-size: 8vh; }
    .wa-btn:active { transform: scale(0.97); }
    @media (prefers-reduced-motion: reduce) { .wa::before, .wa::after, .wa-drum { animation: none; } }
    .np-line { position: absolute; top: calc(env(safe-area-inset-top, 0px) + 112px); right: 30px; z-index: 3;
               max-width: 46%; display: flex; align-items: center; gap: 10px; padding: 8px 16px 8px 12px;
               border-radius: 999px; background: rgba(0, 0, 0, 0.32); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
               color: #fff; font-family: var(--body); text-align: left; }
    .np-line ha-icon { --mdc-icon-size: 22px; color: var(--warm); flex: none; }
    .np-line-text { display: flex; flex-direction: column; min-width: 0; line-height: 1.2; }
    .np-line-text b { font-size: 18px; font-weight: 700; }
    .np-line-text > span { font-size: 15px; font-weight: 500; opacity: 0.8; }

    /* dock */
    .dock { display: flex; flex-direction: column; align-items: center; justify-content: center;
            gap: 14px; padding: 76px 0 24px 16px; }
    .dock-pill { display: flex; flex-direction: column; gap: 6px; padding: 8px; border-radius: 28px;
                 background: var(--card); border: 1px solid var(--card-edge); box-shadow: var(--shadow); }
    .dock-btn { width: 52px; height: 52px; border-radius: 18px; display: grid; place-items: center;
                color: var(--muted); transition: background 0.2s, color 0.2s, transform 0.1s; }
    .dock-btn ha-icon { --mdc-icon-size: 26px; }
    .dock-btn.on { background: var(--accent-soft); color: var(--accent); }
    .dock-btn:active { transform: scale(0.94); }
    .photo-btn { background: var(--card); border: 1px solid var(--card-edge); box-shadow: var(--shadow);
                 border-radius: 20px; }

    .page { padding: 76px 28px 24px 18px; min-height: 0; height: 100%; }

    /* kitchen: three columns */

    
    .desk-card { padding: 18px 18px 18px; flex: none; }
    .desk-card .card-title { display: flex; align-items: center; gap: 8px; }
    .desk-ico { --mdc-icon-size: 20px; color: var(--muted); }
    .desk-card .wx-card { margin-top: 10px; padding: 0; background: none; border-radius: 0; cursor: pointer; }
    .desk-card .wx-card ha-icon, .desk-card .wx-card .wxi { --mdc-icon-size: 40px; }
    .desk-card .wx-temp { font-family: var(--display); font-size: 40px; font-weight: 700; letter-spacing: -0.02em; }
    .desk-favs { display: grid; grid-template-columns: repeat(var(--n, 1), minmax(0, 1fr)); gap: 10px;
                 height: 250px; margin-top: 12px; }

    

    /* narrow pills (a laptop with the sidebar open): the dots go above the name, which
       then gets the pill's whole width and only breaks a word with a hyphen */
    .desk-favs { container: favs / inline-size; }

    .date-card { flex: 1.15; padding: 22px 22px 18px; display: flex; flex-direction: column;
                 align-items: center; min-height: 0; }
    .date-top { font-family: var(--display); font-weight: 700; font-size: 22px; letter-spacing: 0.02em;
                color: var(--accent); opacity: 0.75; margin-top: 4px; }
    .date-num { font-family: var(--display); font-weight: 800; font-size: clamp(90px, 19vh, 160px);
                line-height: 1; color: var(--accent); letter-spacing: -0.02em; margin: 2px 0 14px; flex: 1; display: flex; align-items: center; }
    .wx-card { margin-top: auto; width: 100%; background: var(--inset); border-radius: 22px;
               padding: 14px 16px; display: grid; grid-template-columns: auto auto 1fr; align-items: center; gap: 10px; }
    .wx-card ha-icon, .wx-card .wxi { --mdc-icon-size: 30px; }
    .wx-temp { font-size: 30px; font-weight: 600; }
    .wx-side { text-align: right; }
    .wx-cond { font-size: 14px; font-weight: 600; }
    .wx-hl { font-size: 13px; color: var(--muted); margin-top: 2px; white-space: nowrap; }

    .media-card { flex: 1; padding: 18px 20px; display: flex; flex-direction: column; gap: 12px; justify-content: space-between; min-height: 0; }
    .media-row { display: grid; grid-template-columns: 76px 1fr auto; gap: 12px; align-items: center; }
    .art { width: 76px; height: 76px; border-radius: 16px; background: var(--inset) center / cover;
           display: grid; place-items: center; color: var(--muted); }
    .art.input-art { background: color-mix(in srgb, var(--accent) 16%, var(--card)); color: var(--accent); }
    .art.input-art ha-icon { --mdc-icon-size: 38px; }
    .art.small.input-art ha-icon { --mdc-icon-size: 26px; }
    .media-text { min-width: 0; }
    .media-src { font-size: 11px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: var(--muted); }
    .media-title { font-size: 17px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .media-artist { font-size: 14px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .round { width: 46px; height: 46px; border-radius: 50%; background: var(--accent-soft); color: var(--accent);
             display: grid; place-items: center; transition: transform 0.1s; }
    .round:active { transform: scale(0.92); }
    .round.small { width: 38px; height: 38px; background: var(--inset); color: var(--ink); }
    .round.small ha-icon { --mdc-icon-size: 20px; }
    .where { display: flex; align-items: center; justify-content: center; gap: 8px; height: 44px; border-radius: 999px;
             background: var(--accent-soft); color: var(--accent); font-weight: 600; font-size: 15px; }
    .where ha-icon { --mdc-icon-size: 20px; }
    .where-row { display: flex; gap: 6px; }
    .where-row .where { flex: 1; min-width: 0; }
    .where-row .where span { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .where-vol { flex: none; min-width: 66px; height: 44px; padding: 0 14px; border-radius: 999px; display: grid; place-items: center;
                 background: var(--accent-soft); color: var(--accent); font-weight: 600; font-size: 15px; font-variant-numeric: tabular-nums; }
    .where .chev { --mdc-icon-size: 18px; opacity: 0.7; }
    .vol { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 12px; }
    .vol-bar { height: 8px; border-radius: 999px; background: var(--track); overflow: hidden; }
    .vol-bar div { height: 100%; background: var(--accent); border-radius: 999px; transition: width 0.25s; }

    .fav-scenes { flex: none; display: flex; gap: 10px; margin-top: 12px; }
    .mini-scene { flex: 1 1 0; min-width: 0; height: 96px; padding: 10px 6px; border-radius: 18px; background: var(--inset);
                  display: flex; flex-direction: column; justify-content: flex-start; align-items: center; gap: 6px;
                  text-align: center; }
    .mini-scene ha-icon { flex: none; width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center;
                          background: var(--card); }
    .mini-scene.on { background: var(--accent); color: #fff; }
    .mini-scene.on ha-icon { background: rgba(255, 255, 255, 0.2); color: #fff; }
    .ms-name { font-weight: 600; font-size: 12px; line-height: 1.15; text-wrap: balance; max-width: 100%; }
    .mini-scene ha-icon { color: var(--accent); }
    .mini-scene:active { transform: scale(0.97); }
    .pill-wrap, .thermo { background: var(--inset); border-radius: 24px; padding: 14px; display: flex;
                          flex-direction: column; min-height: 0; }
    .pill-head { min-height: 40px; display: flex; justify-content: space-between; align-items: flex-start; gap: 6px; }
    .dots { width: 30px; height: 30px; margin: -4px -6px 0 0; border-radius: 50%; display: grid; place-items: center;
            color: var(--muted); }
    .dots ha-icon { --mdc-icon-size: 20px; }
    /* two full-size layers, each cut by a clip-path at --ov-at (0-100), 3px apart. Moving the split
       is a repaint of this one element: no layout. --ov-at is registered (see the bottom of the
       file) so it can transition when HA changes the light; the transition is off while dragging. */
    .split { --w: 72px; --r: calc(var(--w) / 2); flex: 1; min-height: 0; width: var(--w); margin: 12px auto 4px;
             position: relative; touch-action: none; cursor: pointer; contain: strict; will-change: transform;
             transition: --ov-at 0.18s ease-out; }
    .split.dragging { transition: none; }
    .seg { position: absolute; inset: 0; background: var(--track); transition: background 0.2s; }
    .seg-top { clip-path: inset(0 0 calc(var(--ov-at) * 1% + 1.5px) 0 round var(--r) var(--r) 6px 6px); }
    .seg-bot { clip-path: inset(calc((100 - var(--ov-at)) * 1% + 1.5px) 0 0 0 round 6px 6px var(--r) var(--r));
               display: flex; align-items: flex-end; justify-content: center; padding-bottom: 6px; color: var(--muted); }
    .livetxt, .live .txt { display: none; }
    .live .livetxt { display: inline; }
    .live .pill-state, .live .lsheet-state { color: var(--warm); }
    /* fixed height + strict containment: a changing % re-lays out the label only, not the page */
    .pill-state, .lsheet-state { height: 18px; line-height: 18px; contain: strict; white-space: nowrap; }
    .live .pill-state { font-weight: 600; }
    .live .pill-state.zero, .live .lsheet-state.zero { color: var(--muted); }
    .seg-ico { display: grid; place-items: center; width: 52px; height: 52px; border-radius: 50%; }
    .seg-bot ha-icon { --mdc-icon-size: 30px; opacity: 0.7; }
    .split.lit .seg-bot { background: var(--warm); color: #fff; }
    .split.lit .seg-bot ha-icon { opacity: 1; }
    .swatch { position: absolute; right: 14px; bottom: 14px; width: 20px; height: 20px; border-radius: 50%;
              box-shadow: 0 0 0 3px var(--card), 0 1px 4px rgba(0, 0, 0, 0.25); }
    .pill-wrap { position: relative; }
    .pl-title { margin-top: 14px; }
    .pl-row { flex: none; height: clamp(100px, 13.5vh, 120px); margin: 12px -22px -22px; padding: 0 22px 22px; display: flex; gap: 12px;
              overflow-x: auto; scroll-snap-type: x mandatory; scroll-padding: 0 22px; scrollbar-width: none; }
    .pl-row::-webkit-scrollbar { display: none; }
    .pl { position: relative; flex: none; height: 100%; aspect-ratio: 1; border-radius: 20px; overflow: hidden;
          background: var(--inset) center / cover; scroll-snap-align: start; text-align: left; }
    .pl:active { transform: scale(0.97); }
    .pl-shade { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,.55) 0%, rgba(0,0,0,0) 55%); }
    .pl-name { position: absolute; left: 12px; right: 12px; top: 10px; color: #fff; font-weight: 600; font-size: 15px;
               line-height: 1.2; text-shadow: 0 1px 6px rgba(0,0,0,.35); display: -webkit-box; -webkit-line-clamp: 2;
               -webkit-box-orient: vertical; overflow: hidden; }
    .pill-name { font-size: 15px; font-weight: 600; line-height: 1.15; }
    .pill-state { font-size: 13px; color: var(--muted); margin-top: 2px; }
    .pill-state.lit { color: var(--warm); font-weight: 600; }

    /* heat pump: rows spread down the tile, the mode buttons take what is left */
    .thermo { gap: 12px; }
    .hp-now { display: flex; align-items: baseline; gap: 10px; }
    .hp-temp { font-family: var(--display); font-weight: 700; font-size: clamp(30px, 6vh, 48px); line-height: 1;
               letter-spacing: -0.02em; }
    .hp-mode { font-size: 16px; font-weight: 600; color: var(--muted); }
    .hp-mode.heat { color: var(--warm); }
    .hp-mode.cool { color: var(--cool); }
    .hp-target { margin-top: 32px; display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 8px; }
    .hp-step { width: 60px; height: 60px; border-radius: 18px; background: var(--card); display: grid; place-items: center; }
    .hp-step:active { transform: scale(0.94); }
    .hp-step ha-icon { --mdc-icon-size: 28px; }
    .hp-set { display: flex; flex-direction: column; align-items: center; font-size: 26px; font-weight: 700; line-height: 1.1; }
    /* short buttons sat at the foot of the tile, the free space opens above them */
    .modes { flex: none; height: 64px; margin-top: auto; display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
    .mode { border-radius: 18px; background: var(--card); display: flex; align-items: center;
            justify-content: center; gap: 6px; font-weight: 600; font-size: 14px; color: var(--ink); }
    .mode ha-icon { --mdc-icon-size: 24px; color: var(--muted); }
    .mode:active { transform: scale(0.96); }
    .mode.on.heat { background: var(--warm); color: #fff; }
    .mode.on.cool { background: var(--cool); color: #fff; }
    .mode.on.off { background: var(--ink); color: var(--card); }
    .mode.on ha-icon { color: inherit; }

    /* right column */
    .shopping { padding: 18px 20px; display: flex; flex-direction: column; gap: 10px; min-height: 0; }

    .shopping { flex: 1.1; }
    .empty { font-size: 14px; line-height: 1.4; }

    
    .ev-name { font-size: 15px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .add { margin-left: auto; width: 34px; height: 34px; border-radius: 50%; background: var(--accent-soft);
           color: var(--accent); display: grid; place-items: center; }
    .add ha-icon { --mdc-icon-size: 20px; }
    .add-row { display: flex; gap: 8px; }
    .add-row input { flex: 1; min-width: 0; height: 40px; border-radius: 12px; border: 1.5px solid var(--track-strong);
                     background: var(--inset); color: var(--ink); font: inherit; font-size: 16px; padding: 0 12px;
                     outline: none; user-select: text; -webkit-user-select: text; }
    .add-row input:focus { border-color: var(--accent); }
    .add-go { height: 40px; padding: 0 16px; border-radius: 12px; background: var(--accent); color: #fff; font-weight: 600; }
    .items { display: flex; flex-direction: column; gap: 2px; overflow: auto; min-height: 0; }
    .item { display: flex; align-items: center; gap: 12px; text-align: left; font-size: 16px; padding: 7px 0; }
    .box { width: 22px; height: 22px; border-radius: 7px; border: 2px solid var(--track-strong); flex: none; }
    .item:active .box { background: var(--accent); border-color: var(--accent); }

    

    /* recipes */
    .recipes { height: 100%; display: flex; flex-direction: column; gap: 14px; min-height: 0; }
    .lib-head { display: flex; align-items: center; gap: 12px; min-height: 44px; }
    .lib-head h1 { font-family: var(--display); font-weight: 700; font-size: 28px; margin: 0; letter-spacing: -0.01em; }
    .back { width: 44px; height: 44px; border-radius: 50%; background: var(--card); box-shadow: var(--shadow);
            display: grid; place-items: center; flex: none; }
    .shelf { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 8px; }
    .shelf-row { flex: 1; min-height: 0; display: flex; gap: 14px; overflow-x: auto; scrollbar-width: none;
                 margin: 0 -28px 0 -4px; padding: 2px 28px 6px 4px; scroll-snap-type: x proximity; }
    .shelf-row::-webkit-scrollbar { display: none; }
    .shelf-row .empty { align-self: center; }
    .rc, .bk { flex: none; height: 100%; aspect-ratio: 0.92; display: flex; flex-direction: column; gap: 6px;
               padding: 8px 8px 10px; border-radius: 22px; background: var(--card); border: 1px solid var(--card-edge);
               box-shadow: var(--shadow); text-align: left; scroll-snap-align: start; min-height: 0; }
    .rc:active, .bk:active { transform: scale(0.97); }
    .rc-img, .bk-cover { flex: 1; min-height: 0; border-radius: 15px; background: var(--inset) center / cover;
                         display: grid; place-items: center; color: var(--muted); overflow: hidden; }
    .bk-cover { display: grid; gap: 2px; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; place-items: stretch; }
    .bk-cover span { background: var(--inset) center / cover; }
    .bk-cover.n1 span, .bk-cover.n2 span, .bk-cover.n3 span:first-child { grid-row: span 2; }
    .bk-cover.n1 span { grid-column: span 2; }
    .rc-name { font-size: 14px; font-weight: 600; line-height: 1.2; display: -webkit-box; -webkit-line-clamp: 2;
               -webkit-box-orient: vertical; overflow: hidden; flex: none; padding: 0 2px; }
    .rc-meta { font-size: 12px; flex: none; padding: 0 2px; margin-top: -3px; }
    .book-grid { flex: 1; min-height: 0; overflow-y: auto; display: grid; gap: 14px; align-content: start;
                 grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); padding: 2px 4px 20px; }
    .book-grid { grid-auto-rows: max-content; }
    .book-grid .rc { height: auto; aspect-ratio: auto; min-height: auto; }
    .book-grid .rc-img { flex: none; aspect-ratio: 4 / 3; }
    .book-grid .rc-name { min-height: 2.4em; }

    .recipe { height: 100%; min-height: 0;
              display: grid; grid-template-columns: minmax(260px, 0.8fr) 1.2fr; gap: 18px; }
    .recipe-side, .recipe-main { background: var(--card); border: 1px solid var(--card-edge); border-radius: 30px;
                                 box-shadow: var(--shadow); padding: 18px 20px; overflow-y: auto; min-height: 0;
                                 backdrop-filter: blur(30px); -webkit-backdrop-filter: blur(30px); }
    .recipe-side { position: relative; display: flex; flex-direction: column; gap: 8px; }
    .recipe-side .back { position: absolute; top: 26px; left: 28px; z-index: 1; }
    .heart { position: absolute; top: 26px; right: 28px; z-index: 1; width: 44px; height: 44px; border-radius: 50%;
             background: var(--card); box-shadow: var(--shadow); display: grid; place-items: center; color: var(--muted); }
    .heart.on { color: #e5484d; }
    .heart:active { transform: scale(0.9); }
    .recipe-photo { flex: none; aspect-ratio: 4 / 3; border-radius: 20px; background: var(--inset) center / cover; }
    .recipe h2 { font-size: 20px; line-height: 1.2; margin: 6px 0 0; }
    .recipe .card-title { margin-top: 10px; }
    .ings { margin: 0; padding: 0; list-style: none; font-size: 15px; line-height: 1.35; }
    .ings li { padding: 7px 0; border-bottom: 1px solid var(--track); }
    .steps { margin: 10px 0 0; padding: 0; list-style: none; counter-reset: s; display: flex; flex-direction: column; gap: 14px; }
    .steps li { counter-increment: s; display: grid; grid-template-columns: 34px 1fr; gap: 12px; font-size: 17px; line-height: 1.45; }
    .steps li::before { content: counter(s); width: 30px; height: 30px; border-radius: 50%; background: var(--accent-soft);
                        color: var(--accent); font-weight: 700; font-size: 14px; display: grid; place-items: center; margin-top: 1px; }

    /* placeholder pages */
    /* home: room tabs */

    

    .tab { display: flex; align-items: center; gap: 8px; height: 46px; padding: 0 18px; border-radius: 999px; flex: none;
           background: var(--card); box-shadow: var(--shadow); font-weight: 600; font-size: 15px; color: var(--muted); }
    .tab ha-icon { --mdc-icon-size: 20px; }
    .tab.on { background: var(--accent); color: #fff; }
    /* status pills: the room-tab shape; people always, alerts only while on */
    .status { display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; }
    .status::-webkit-scrollbar { display: none; }
    .screen > .status { position: absolute; z-index: 2; top: calc(env(safe-area-inset-top, 0px) + 10px); left: 98px;
                        right: 250px; padding: 8px 8px 24px; pointer-events: none; }
    .screen > .status .tab { pointer-events: auto; }
    .st { color: var(--ink); }
    .st-home ha-icon { color: #3f8f63; }
    .st-away { color: var(--muted); }
    .st-away ha-icon { color: #7b63b8; }
    .st.warn { background: color-mix(in srgb, var(--warm) 18%, var(--card)); color: color-mix(in srgb, var(--warm) 75%, var(--ink)); }
    .st.bad { background: color-mix(in srgb, #e5484d 16%, var(--card)); color: color-mix(in srgb, #e5484d 80%, var(--ink)); }
    .st.cool { background: color-mix(in srgb, var(--cool) 16%, var(--card)); color: color-mix(in srgb, var(--cool) 80%, var(--ink)); }
    .st.accent { background: var(--accent-soft); color: var(--accent); }
    .st.ok { background: color-mix(in srgb, #3f8f63 16%, var(--card)); color: color-mix(in srgb, #3f8f63 80%, var(--ink)); }
    .st.sec small { font-size: 12px; font-weight: 600; opacity: 0.8; }
    .st.count { background: color-mix(in srgb, var(--pill) 18%, var(--card)); color: color-mix(in srgb, var(--pill) 80%, var(--ink)); }
    .st.count small { font-size: 12px; font-weight: 600; opacity: 0.8; }
    .sec-cams { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .sec-cams.one { grid-template-columns: 1fr; }
    .sec-cams.one .sec-cam { aspect-ratio: 16 / 9; }
    .sec-cams.one .sec-name { display: none; }
    .sec-cam { position: relative; aspect-ratio: 4 / 3; max-width: 100%; border-radius: 18px; overflow: hidden;
               background: #000; }
    .sec-cam.tap { cursor: pointer; }
    .sec-cam img { width: 100%; height: 100%; object-fit: contain; display: block; }
    .sec-off { height: 100%; background: color-mix(in srgb, var(--ink) 8%, var(--card)); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px;
               color: var(--muted); font-size: 13px; font-weight: 600; }
    .sec-name { position: absolute; left: 10px; bottom: 10px; padding: 4px 10px; border-radius: 999px; font-size: 12px;
                font-weight: 700; color: #fff; background: rgba(0, 0, 0, 0.45); }
    .sec-none { display: flex; align-items: center; gap: 8px; padding: 12px 14px; border-radius: 16px; font-weight: 600;
                color: #3f8f63; background: color-mix(in srgb, #3f8f63 12%, var(--card)); }
    .st.reading small { font-size: 12px; font-weight: 500; color: var(--muted); }
    /* the Nest Hub and the tablet: people, alerts and the four readings fit beside the clock without labels */
    .room { flex: 1; min-height: 0; display: grid; grid-template-columns: auto minmax(340px, 1fr); grid-template-rows: 1fr auto; gap: 16px; }
    .all-btn { margin-left: auto; height: 36px; padding: 0 16px; border-radius: 999px; background: var(--inset);
               font-size: 14px; font-weight: 600; }
    .player { padding: 14px 16px; display: flex; flex-direction: column; gap: 10px; flex: none; }
    .player-row { display: grid; grid-template-columns: 52px 1fr auto; gap: 12px; align-items: center; }
    .art.small { width: 52px; height: 52px; border-radius: 12px; }
    .player-title { font-size: 16px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tile { display: grid; grid-template-columns: 44px 1fr auto; gap: 12px; align-items: center; padding: 12px 16px;
            text-align: left; flex: none; }
    .tile-ico { width: 44px; height: 44px; border-radius: 50%; background: var(--inset); display: grid; place-items: center; color: var(--muted); }
    .tile.on .tile-ico { background: var(--warm); color: #fff; }
    .tile.on:not(.light-tile) .tile-ico { background: var(--accent); }
    .plant .tile-ico { background: rgba(63, 143, 99, 0.14); color: #3f8f63; }
    /* ha-icon is a line box (22.4px tall for a 20px glyph), which drops the glyph 1.4px below centre */
    .tile-ico ha-icon { display: flex; }
    /* mdi:air-humidifier is drawn 1px low (y 4-22 of 24) with its weight on the left */
    ha-icon[icon="mdi:air-humidifier"] { translate: 0.5px -0.8px; }
    .tile-text { display: flex; flex-direction: column; min-width: 0; }
    .tile-name { font-weight: 600; font-size: 15px; }
    .tile-text .muted { font-size: 13px; }
    .tile-val { font-size: 24px; font-weight: 600; font-variant-numeric: tabular-nums; }
    .tile-val small { font-size: 14px; color: var(--muted); margin-left: 1px; }

    
    .scene { display: flex; flex-direction: column; justify-content: space-between; align-items: flex-start;
             height: 120px; min-width: 150px; padding: 16px 18px; border-radius: 24px; text-align: left;
             font-weight: 600; font-size: 16px; flex: none; }
    .scene ha-icon { width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center;
                     background: var(--accent-soft); color: var(--accent); }
    .scene.on { background: var(--accent); color: #fff; }
    .scene.on ha-icon { background: rgba(255, 255, 255, 0.2); color: #fff; }
    .scene:active, .tile:active { transform: scale(0.98); }
    /* on/off: colours fade over a quarter second instead of flipping (the press shrink stays quick) */
    .tile, .mini-scene, .ph-group, .air-tile.control-tile {
      transition: background-color 0.25s ease, border-color 0.25s ease, color 0.25s ease, transform 0.12s; }
    .tile-ico, .mini-scene ha-icon, .air-tile.control-tile .air-ico, .control-tile .air-q, .tile .muted {
      transition: background-color 0.25s ease, color 0.25s ease; }

    

    

    

    /* calendar */
    .calendar { display: grid; grid-template-columns: 2.7fr 1fr; gap: 18px; height: 100%; min-height: 0; }
    .month { padding: 20px 20px 16px; display: flex; flex-direction: column; min-height: 0; }
    .month-head { display: flex; align-items: center; gap: 10px; padding: 0 4px 12px; }
    .month-head h1 { font-family: var(--display); font-weight: 700; font-size: 28px; margin: 0 auto 0 0;
                     letter-spacing: -0.01em; }
    .month-head h1 .muted { font-weight: 500; }
    .nav-btn { width: 44px; height: 44px; border-radius: 50%; background: var(--inset); display: grid; place-items: center; }
    .today-btn { height: 44px; padding: 0 18px; border-radius: 999px; background: var(--accent-soft);
                 color: var(--accent); font-weight: 600; font-size: 15px; }
    .dow { display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; padding: 0 0 6px; }
    .dow span { font-size: 12px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase;
                color: var(--muted); padding-left: 10px; }
    .mgrid { flex: 1; min-height: 0; display: grid; grid-template-columns: repeat(7, 1fr);
             grid-template-rows: repeat(var(--weeks), 1fr); gap: 6px; }
    .day { min-width: 0; min-height: 0; overflow: hidden; border-radius: 16px; background: var(--inset);
           padding: 6px 6px 6px; display: flex; flex-direction: column; align-items: stretch; gap: 3px; text-align: left; }
    .day.out { background: transparent; }
    .day.out .dnum { color: var(--muted); opacity: 0.6; }
    .day.sel { box-shadow: inset 0 0 0 2px var(--accent); }
    .dnum { width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; flex: none;
            font-size: 15px; font-weight: 600; font-variant-numeric: tabular-nums; }
    .day.today .dnum { background: var(--accent); color: #fff; }
    .chip { font-size: 12px; font-weight: 600; line-height: 1.25; padding: 2px 6px; border-radius: 6px;
            background: color-mix(in srgb, var(--c) 16%, transparent); border-left: 3px solid var(--c);
            white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex: none; }
    .more { font-size: 11px; font-weight: 600; line-height: 16px; color: var(--muted); padding-left: 6px; flex: none; }
    /* the big screen's month: a full-width grid of lines, chips with a colour bar and the time */
    .calendar.big { display: flex; flex-direction: column; }
    .big .month { flex: 1; padding: 0; background: none; box-shadow: none; border: 0; }
    .big .month-head { gap: 8px; padding: 2px 0 16px; }
    .big .month-head h1 { font-size: 30px; margin: 0 auto 0 8px; }
    .big .month-head .mon { color: var(--accent); font-weight: 800; text-transform: uppercase; }
    .big .month-head .yr { color: var(--accent); opacity: 0.55; font-weight: 500; }
    .big .nav-btn { width: 40px; height: 40px; background: var(--card); box-shadow: var(--shadow); }
    .big .today-btn { height: 40px; background: var(--card); color: var(--ink); box-shadow: var(--shadow); font-size: 14px; }
    .big .today-btn:disabled { opacity: 0.45; box-shadow: none; }
    .big .dow { gap: 0; padding: 0 0 8px; }
    .big .dow span { text-align: center; padding: 0; font-size: 15px; font-weight: 700; color: var(--ink);
                     text-transform: none; letter-spacing: 0; }
    .big .mgrid { gap: 0; border-top: 1px solid var(--grid-line); border-left: 1px solid var(--grid-line); }
    .big .day { border-radius: 0; background: none; border-right: 1px solid var(--grid-line);
                border-bottom: 1px solid var(--grid-line); padding: 6px 6px 6px; gap: 4px; }
    .big .day.out > * { opacity: 0.4; }
    .big .day.today { box-shadow: inset 0 0 0 2px var(--accent); border-radius: 14px; }
    .big .dnum { align-self: center; width: auto; height: 22px; font-size: 14px; font-weight: 600; }
    .big .day.today .dnum { background: none; color: var(--accent); font-weight: 800; }
    .big .chip { display: flex; align-items: center; gap: 5px; border: 0; border-radius: 7px; padding: 3px 6px;
                 background: var(--card); box-shadow: 0 1px 2px rgba(22, 42, 84, 0.06); font-weight: 500; }
    .big .chip i { flex: none; width: 4px; height: 13px; border-radius: 2px; background: var(--c); }
    .big .chip b { flex: none; font-weight: 700; }
    .big .chip b:empty { display: none; }
    .big .chip span { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
    .big .more { align-self: stretch; text-align: center; padding: 2px 0; border-radius: 7px; background: var(--card); }
    .whatson { padding: 20px 20px 8px; display: flex; flex-direction: column; min-height: 0; }
    .wo-list { flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: none; margin-top: 4px; padding-bottom: 12px; }
    .wo-list::-webkit-scrollbar { display: none; }
    .wo-day { font-size: 13px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase;
              color: var(--muted); margin: 14px 0 8px; }
    .wo-day.is-today { color: var(--accent); }
    .wo-ev { display: grid; grid-template-columns: 56px 4px 1fr; gap: 10px; align-items: stretch;
             padding: 8px 0; }
    .wo-time { font-size: 14px; font-weight: 600; font-variant-numeric: tabular-nums; padding-top: 1px; }
    .wo-ev .bar { border-radius: 4px; }
    .wo-text { min-width: 0; }
    .wo-text .ev-name { font-size: 16px; white-space: normal; }
    .wo-loc { font-size: 13px; margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .soon { height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; }
    .soon ha-icon { --mdc-icon-size: 48px; color: var(--accent); }
    .soon-title { font-family: var(--display); font-size: 28px; font-weight: 700; }

    /* speaker sheet */
    .scrim { position: absolute; inset: 0; background: rgba(8, 14, 28, 0.35); display: grid; place-items: center; z-index: 5; }
    .sheet { width: min(440px, 90vw); padding: 20px; display: flex; flex-direction: column; gap: 6px; background: var(--sheet);
             backdrop-filter: blur(30px); }
    .sheet .card-title { margin-bottom: 6px; }
    .sheet-row { display: grid; grid-template-columns: 28px 1fr auto; align-items: center; gap: 12px; text-align: left;
                 padding: 12px 14px; border-radius: 18px; }
    .sheet-row.on { background: var(--accent-soft); }
    .sheet-row .tick { color: var(--accent); }
    .sheet-name { font-weight: 600; font-size: 16px; }
    .sheet-row .muted { font-size: 13px; text-transform: none; }
    .sheet-hint { font-size: 12px; margin-top: 6px; line-height: 1.4; }

    /* photos */
    .photo { position: absolute; inset: 0; }
    .photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .photo-shade { position: absolute; inset: 0; pointer-events: none;
                   background: linear-gradient(180deg, rgba(0,0,0,.35) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 62%, rgba(0,0,0,.5) 100%); }
    .photo-cap { position: absolute; left: 40px; bottom: 36px; color: #fff; text-shadow: 0 1px 10px rgba(0,0,0,.4); }
    .cap-small { font-size: 14px; font-weight: 500; opacity: 0.85; }
    .cap-big { font-size: 20px; font-weight: 600; letter-spacing: -0.01em; margin-top: 2px; }

    /* compact: an 8-inch tablet may only be ~600px tall in CSS pixels */
    @media (max-height: 680px) {
      .screen { grid-template-columns: 76px 1fr; }
      .dock { padding: 60px 0 16px 12px; }
      .dock-btn { width: 46px; height: 46px; border-radius: 15px; }
      .dock-btn ha-icon { --mdc-icon-size: 23px; }
      .page { padding: 62px 18px 14px 12px; }
      .topright { top: calc(env(safe-area-inset-top, 0px) + 12px); right: 22px; }
      .topright .clock { font-size: 28px; }
      .topright .temp { font-size: 22px; }
      .calendar { gap: 12px; }
      .month { padding: 14px 14px 12px; }
      .month-head { padding-bottom: 8px; }
      .month-head h1 { font-size: 22px; }
      .nav-btn, .today-btn { height: 38px; }
      .nav-btn { width: 38px; }
      .mgrid, .dow { gap: 4px; }
      .day { border-radius: 12px; padding: 4px; }
      .dnum { width: 24px; height: 24px; font-size: 13px; }
      .chip { font-size: 11px; }
      .whatson { padding: 14px 14px 6px; }
      .card { border-radius: 24px; }
      .card-title { font-size: 15px; }
      .date-card { padding: 14px 14px 12px; }
      .date-top { font-size: 17px; }
      .date-num { margin: 0 0 8px; }
      .wx-card { padding: 8px 12px; border-radius: 16px; gap: 6px; }
      .wx-card ha-icon, .wx-card .wxi { --mdc-icon-size: 24px; }
      .wx-temp { font-size: 22px; }
      .wx-cond { font-size: 12px; }
      .wx-hl { font-size: 11px; }
      .media-card { padding: 12px 14px; gap: 8px; }
      .media-row { grid-template-columns: 52px 1fr auto; gap: 10px; }
      .art { width: 52px; height: 52px; border-radius: 12px; }
      .media-title { font-size: 15px; }
      .media-artist { font-size: 13px; }
      .round { width: 40px; height: 40px; }
      .round.small { width: 32px; height: 32px; }
      .where, .where-vol { height: 36px; font-size: 14px; }

      .pill-wrap, .thermo { padding: 10px 12px; border-radius: 18px; }
      .pill-head { min-height: 34px; }
      .pill-name { font-size: 14px; }
      .pill-state { font-size: 12px; }
      .split { --w: 56px; margin-top: 8px; }
      .seg-bot { padding-bottom: 4px; }
      .seg-ico { width: 44px; height: 44px; }
      .seg-bot ha-icon { --mdc-icon-size: 24px; }
      .swatch { right: 10px; bottom: 10px; width: 16px; height: 16px; }
      .thermo { gap: 5px; }
      .hp-step { width: 42px; height: 40px; border-radius: 13px; }
      .hp-set { font-size: 21px; }
      .modes { height: 42px; gap: 6px; grid-template-columns: repeat(3, minmax(0, 1fr)); }
      .fav-scenes { margin-top: 8px; gap: 8px; }
      .mini-scene { height: 68px; padding: 7px 4px; gap: 4px; border-radius: 14px; }
      .mini-scene ha-icon { width: 28px; height: 28px; --mdc-icon-size: 18px; }
      .ms-name { font-size: 11px; }
      .hp-target { margin-top: 14px; }
      .hp-now { gap: 6px; }
      .hp-temp { font-size: 32px; }
      .mode { border-radius: 14px; font-size: 12px; gap: 3px; padding: 0 4px; min-width: 0; }
      .mode ha-icon { --mdc-icon-size: 20px; }
      .pl-title { margin-top: 12px; }
      .pl-row { height: 96px; margin: 8px -16px -16px; padding: 0 16px 16px; gap: 10px; scroll-padding: 0 16px; }
      .pl { border-radius: 16px; }
      .pl-name { font-size: 13px; left: 9px; top: 8px; }
      .shopping { padding: 12px 14px; gap: 6px; }
      .item { font-size: 15px; padding: 5px 0; }
      .add { width: 30px; height: 30px; }

      
      .recipe { gap: 12px; }
      .lib-head h1 { font-size: 22px; }
      .rc-name { font-size: 13px; }
    }

    /* phone: one scrolling column, a floating tab bar, every card at its natural height */
    .screen.phone { display: block; padding-top: 0; }
    .phone .page { height: 100%; overflow-y: auto; overscroll-behavior: contain; -webkit-overflow-scrolling: touch;
                   padding: calc(env(safe-area-inset-top, 0px) + 14px) 16px calc(env(safe-area-inset-bottom, 0px) + 104px); }
    .phone .card { border-radius: 26px; }
    .screen.phone::after { content: ""; position: absolute; z-index: 3; left: 0; right: 0; bottom: 0; pointer-events: none;
                           height: calc(env(safe-area-inset-bottom, 0px) + 120px);
                           backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
                           -webkit-mask-image: linear-gradient(to bottom, transparent, #000 55%);
                           mask-image: linear-gradient(to bottom, transparent, #000 55%); }
    .ph-sec { display: flex; align-items: center; gap: 9px; padding: 0 4px; min-height: 40px; font-size: 17px; font-weight: 700;
              letter-spacing: -0.01em; }
    .ph-sec ha-icon { --mdc-icon-size: 20px; color: var(--muted); }
    .ph-group { margin-left: auto; width: 40px; height: 40px; border-radius: 50%; background: var(--card);
                box-shadow: var(--shadow); display: grid; place-items: center; color: var(--muted); }
    .ph-group ha-icon { --mdc-icon-size: 20px; color: inherit; }
    .ph-group.on { background: var(--warm); color: #fff; }
    /* players take two rows with the small tiles stacked beside them, as on ha-phone */
    .ph-grid { display: grid; grid-template-columns: 1fr 1fr; grid-auto-rows: minmax(62px, auto); grid-auto-flow: dense; gap: 10px; }
    .ph-grid .player { grid-row: span 2; justify-content: space-between; }
    .ph-grid .plant .tile-text .muted { display: none; }
    .ph-grid .player, .ph-grid .tile { min-width: 0; }
    .ph-grid .tile { grid-template-columns: 38px 1fr auto; gap: 10px; padding: 10px 12px; border-radius: 20px; min-height: 62px; }
    .ph-grid .tile-ico { width: 38px; height: 38px; }
    .ph-grid .tile-ico ha-icon { --mdc-icon-size: 20px; }
    .ph-grid .tile-name { font-size: 14px; line-height: 1.2; display: -webkit-box; -webkit-line-clamp: 2;
                          -webkit-box-orient: vertical; overflow: hidden; }
    .ph-grid .tile-text .muted { font-size: 12px; }
    .ph-grid .tile-val { font-size: 18px; }
    .tile-ico.tap { cursor: pointer; transition: transform 0.12s, background-color 0.25s ease, color 0.25s ease; }
    .tile-ico.tap:active { transform: scale(0.9); }
    .light-tile.on { background: color-mix(in srgb, var(--warm) 14%, var(--card)); }
    /* plugs, switches and toggles fill like a lit light, in their own accent */
    .tile.on:not(.light-tile) { background: color-mix(in srgb, var(--accent) 14%, var(--card)); }
    .ph-grid .player { padding: 12px; gap: 10px; border-radius: 20px; }
    .ph-grid .player-row { grid-template-columns: 40px 1fr; gap: 10px; }
    .ph-grid .player-row .round.play { position: absolute; width: 0; height: 0; overflow: hidden; }
    .ph-grid .art.small { width: 40px; height: 40px; border-radius: 10px; }
    .ph-grid .player-title { font-size: 14px; }
    .ph-grid .media-artist { font-size: 12px; }
    .ph-grid .vol { gap: 6px; }
    .ph-grid .player .round.small { border-radius: 13px; }
    .ph-grid .transport { display: flex; justify-content: center; }
    .ph-grid .transport.power-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
    .ph-grid .power-pair .round.small { width: 100%; }
    .ph-grid .player { position: relative; }
    .ph-vol { position: absolute; top: 12px; right: 12px; font-size: 13px; font-weight: 700;
              font-variant-numeric: tabular-nums; color: var(--muted); }
    .ph-grid .has-vol .media-text { padding-right: 34px; }
    .ph-grid .has-art .ph-vol { color: rgba(255, 255, 255, 0.85); }
    .ph-grid .player.has-art { color: #fff; position: relative; isolation: isolate; overflow: hidden; background: #171b27; }
    .ph-grid .player.has-art::before { content: ""; position: absolute; inset: 0; z-index: -1;
      background: linear-gradient(rgba(14, 18, 30, 0.55), rgba(14, 18, 30, 0.72)), var(--art) center / cover;
      filter: saturate(0.5); }
    .ph-grid .has-art .media-src, .ph-grid .has-art .media-artist { color: rgba(255, 255, 255, 0.82); }
    .ph-grid .has-art .art.small { background: rgba(255, 255, 255, 0.2); color: #fff; }
    .ph-grid .has-art .round.small { background: rgba(255, 255, 255, 0.22); color: #fff; }
    .ph-grid .has-art .vol-bar { background: rgba(255, 255, 255, 0.28); }
    .ph-grid .has-art .vol-bar div { background: #fff; }
    .ph-hp { grid-column: 1 / -1; padding: 14px; border-radius: 22px; }
    .ph-hp .thermo { background: none; padding: 0; display: grid; gap: 12px 10px; grid-template-columns: 1fr auto;
                     grid-template-areas: "now target" "modes modes"; }
    .ph-hp .pill-head { display: none; }
    .ph-hp .hp-now { grid-area: now; align-self: center; }
    .ph-hp .hp-temp { font-size: 30px; }
    .ph-hp .hp-mode { font-size: 14px; }
    .ph-hp .hp-target { grid-area: target; margin: 0; }
    .ph-hp .hp-step { width: 42px; height: 42px; border-radius: 14px; background: var(--inset); }
    .ph-hp .hp-set { font-size: 20px; min-width: 52px; }
    .ph-hp .modes { grid-area: modes; height: 46px; margin: 0; gap: 8px; }
    .ph-hp .mode { background: var(--inset); border-radius: 14px; font-size: 13px; }
    .ph-hp .mode ha-icon { --mdc-icon-size: 19px; }
    /* a sideways scroller clips at its padding box, so it reserves the card shadow's full reach
       (0 10px 30px: 20px up, 40px down) or the shadow ends in a hard line */
    .phone .fav-scenes { margin: -20px -16px -38px; padding: 20px 16px 42px; overflow-x: auto; scrollbar-width: none;
                         scroll-snap-type: x proximity; scroll-padding: 0 16px; }
    .phone .fav-scenes::-webkit-scrollbar { display: none; }
    .phone .mini-scene { flex: none; width: 84px; height: 84px; padding: 9px 4px; scroll-snap-align: start;
                         background: var(--card); box-shadow: var(--shadow); }
    .phone .mini-scene ha-icon { background: var(--accent-soft); }
    .phone .mini-scene.on { background: var(--accent); }
    .phone .mini-scene.on ha-icon { background: rgba(255, 255, 255, 0.2); }
    /* favourites: on is the tiles' warm orange, not the scenes' blue */
    .phone .fav-sq.lit { background: color-mix(in srgb, var(--warm) 14%, var(--card)); }
    .phone .fav-sq.lit ha-icon { background: var(--warm); color: #fff; }
    .phone .fav-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; padding-bottom: 6px; }
    .phone .fav-grid .fav-sq { width: auto; height: auto; aspect-ratio: 1; min-width: 0; }
    .phone .status { margin: -20px -16px -40px; padding: 20px 16px 42px; }
    .phone .tab { height: 40px; padding: 0 14px; font-size: 14px; gap: 6px; }

    /* phone calendar: dots in the grid, the list underneath does the talking */
    .phone .calendar { display: flex; flex-direction: column; gap: 14px; height: auto; }
    .phone .month { padding: 16px 12px 12px; }
    .phone .month-head { padding: 0 4px 10px; gap: 8px; }
    .phone .month-head h1 { font-size: 22px; }
    .phone .nav-btn { width: 40px; height: 40px; }
    .phone .today-btn { height: 40px; padding: 0 14px; font-size: 14px; }
    .phone .dow, .phone .mgrid { gap: 4px; }
    .phone .dow span { padding: 0; text-align: center; font-size: 11px; letter-spacing: 0.02em; }
    .phone .mgrid { flex: none; grid-template-rows: repeat(var(--weeks), 50px); }
    .phone .day { border-radius: 12px; padding: 4px 2px; align-items: center; gap: 4px; }
    .phone .dnum { width: 26px; height: 26px; font-size: 14px; }
    .ev-dots { display: flex; gap: 3px; }
    .ev-dots i { width: 6px; height: 6px; border-radius: 50%; }
    .phone .whatson { padding: 18px 18px 6px; }
    .phone .wo-list { overflow: visible; }

    /* phone recipes */
    .phone .recipes { height: auto; gap: 16px; }
    .phone .lib-head h1 { font-size: 24px; }
    .phone .shelf { flex: none; }
    .phone .shelf-row { flex: none; height: 200px; margin: 0 -16px; padding: 2px 16px 8px; scroll-padding: 0 16px; }
    .phone .book-grid { overflow: visible; grid-template-columns: repeat(2, 1fr); gap: 12px; padding: 2px 0 0; }
    .phone .recipe { display: flex; flex-direction: column; gap: 14px; height: auto; }
    .phone .recipe-side, .phone .recipe-main { overflow: visible; border-radius: 26px; padding: 14px 16px 18px; }
    .phone .recipe-side .back { top: 22px; left: 24px; }
    .phone .heart { top: 22px; right: 24px; }
    .phone .steps li { font-size: 16px; }

    /* phone speaker picker: a sheet from the bottom */
    .phone .scrim { position: fixed; place-items: end stretch; padding: 0 10px calc(env(safe-area-inset-bottom, 0px) + 10px); }
    .phone .sheet { width: 100%; border-radius: 28px; }
    /* pop-up sheets */
    .pop-scrim { position: fixed; z-index: 6; display: flex; align-items: flex-end; justify-content: center;
                 padding: 0 8px calc(env(safe-area-inset-bottom, 0px) + 8px); }
    .pop { width: min(560px, 100%); max-height: 86vh; display: flex; flex-direction: column; gap: 0; padding: 8px 16px 16px;
           border-radius: 30px; background: var(--pop); backdrop-filter: blur(30px) saturate(1.4);
           -webkit-backdrop-filter: blur(30px) saturate(1.4); }
    /* phone: every sheet rises from below the screen, solid the whole way, and sinks back down
       when it closes (_closeSheet puts .closing on the scrim); the scrim's shade fades in and out */
    .phone .scrim { animation: scrim-in 0.3s ease-out; }
    .phone .scrim > .sheet { animation: sheet-up 0.42s cubic-bezier(0.32, 0.72, 0, 1); }
    .phone .scrim.closing { animation: scrim-out 0.26s ease-in forwards; pointer-events: none; }
    .phone .scrim.closing > .sheet { animation: sheet-down 0.26s cubic-bezier(0.55, 0, 0.9, 0.4) forwards; }
    @keyframes sheet-up { from { transform: translateY(calc(100% + 40px)); } }
    @keyframes sheet-down { to { transform: translateY(calc(100% + 40px)); } }
    @keyframes scrim-in { from { background-color: transparent; } }
    @keyframes scrim-out { to { background-color: transparent; } }
    @media (prefers-reduced-motion: reduce) { .phone .scrim, .phone .scrim > .sheet { animation: none; } }
    /* bedside night clock: fixed dark red on black in either theme, dim enough for a dark room */
    /* now playing: the speaker's music over the whole screen, same dark ground as the timer */
    .np { --np-hot: var(--warm); --np-on: #1d1206; z-index: 800; background: linear-gradient(165deg, #0b0f18 0%, #121827 100%); color: #f4f6fb;
          display: grid; grid-template-columns: auto minmax(0, 1fr); grid-template-rows: minmax(0, 1fr);
          align-items: center; gap: 4vw; padding: 6vh 5vw; overflow: hidden; }
    .np-blur { position: absolute; inset: -15%; background: center / cover; filter: blur(60px) saturate(1.4) brightness(0.5); opacity: 0.45; }
    .np-art { position: relative; height: 84vh; aspect-ratio: 1; max-width: 44vw; border-radius: 5vh;
              background: rgba(255, 255, 255, 0.08) center / cover; box-shadow: 0 2vh 6vh rgba(0, 0, 0, 0.45);
              display: grid; place-items: center; }
    .np-art ha-icon { --mdc-icon-size: 20vh; color: #8e99b0; }
    .np-side { position: relative; height: 84vh; min-width: 0; display: flex; flex-direction: column; }
    .np-head { display: flex; justify-content: space-between; align-items: center; gap: 2vw; }
    .np-src { display: flex; align-items: center; gap: 1.2vw; font-family: var(--display); font-weight: 700;
              font-size: 5vh; color: var(--np-hot); white-space: nowrap; overflow: hidden; transition: color 0.6s; }
    .np-src ha-icon { --mdc-icon-size: 6vh; flex: none; }
    .np-title { margin-top: auto; font-family: var(--display); font-weight: 700; font-size: 11vh; line-height: 1.2; }
    .np-artist { margin-top: 1.5vh; font-family: var(--body); font-weight: 600; font-size: 7.5vh; color: #b4bdd0; }
    .wv.np-track { margin-top: 3.5vh; flex: none; --wv-h: 3.2vh; --wv-line: max(6px, 1.6vh); --wv-c: var(--np-hot); --wv-t: rgba(255, 255, 255, 0.14); }
    .np-times { display: flex; justify-content: space-between; margin-top: 1.4vh; font-family: var(--body); font-weight: 600;
                font-size: 5.5vh; color: #8e99b0; font-variant-numeric: tabular-nums; }
    /* the timer's squircle buttons: three across, play/pause in the warm accent */
    .np-ctl { margin-top: auto; flex: none; display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 2vw; }
    .np-btn { height: 22vh; border-radius: 7vh; background: rgba(255, 255, 255, 0.1); color: #f4f6fb;
              display: grid; place-items: center; transition: transform 0.12s; }
    .np-btn ha-icon { --mdc-icon-size: 11vh; }
    .np-btn.main { background: var(--np-hot); color: var(--np-on); transition: transform 0.12s, background 0.6s; }
    .np-btn.x { width: 11vh; height: 11vh; border-radius: 50%; }
    .np-btn.x ha-icon { --mdc-icon-size: 6.5vh; }
    .np-btn:active { transform: scale(0.97); }
    /* text that doesn't fit scrolls to its end and back (_marquee sets --dx and --t) */
    .mq { display: block; white-space: nowrap; overflow: hidden; min-width: 0; }
    .mq > span { display: inline-block; width: max-content; }
    .mq.run > span { animation: mq var(--t, 8s) ease-in-out infinite alternate; }
    @keyframes mq { 0%, 18% { transform: translateX(0); } 82%, 100% { transform: translateX(var(--dx)); } }
    /* voice clock: timer and alarm screens, always dark like the night clock (StandBy-style) */
    .ck { --ck-bg: linear-gradient(165deg, #0b0f18 0%, #121827 100%); --ck-ink: #f4f6fb; --ck-dim: #8e99b0;
          --ck-hot: var(--warm); --ck-on-hot: #1d1206; --ck-btn: rgba(255, 255, 255, 0.1);
          z-index: 900; background: var(--ck-bg); color: var(--ck-ink); grid-template-columns: minmax(0, 1fr);
          grid-template-rows: 1fr auto auto; padding: 6vh 5.5vw 6vh; gap: 4.5vh; }
    .ck-night { --ck-bg: #000; --ck-ink: #a8231b; --ck-dim: #6e1812; --ck-hot: #a8231b; --ck-on-hot: #000; --ck-btn: #160403; }
    .ck-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 3vw; min-height: 0; min-width: 0; }
    .ck-label { display: flex; align-items: center; gap: 1.4vw; font-family: var(--display); font-weight: 700;
                font-size: 7.5vh; color: var(--ck-hot); white-space: nowrap; padding-top: 2vh; }
    .ck-label ha-icon { --mdc-icon-size: 8.5vh; }
    .ck-of { font-family: var(--body); font-weight: 600; font-size: 5vh; color: var(--ck-dim); margin-left: 0.6vw; }
    .ck-digits { font-family: var(--display); font-weight: 800; font-size: min(44vh, 21vw); line-height: 0.86;
                 letter-spacing: -0.03em; font-variant-numeric: tabular-nums; text-align: right; cursor: pointer; }
    .ck-digits.paused { opacity: 0.45; }
    .ck-digits.ring { animation: ck-blink 1s steps(1) infinite; }
    @keyframes ck-blink { 50% { opacity: 0.35; } }
    .ck-colon { opacity: 0.5; margin: 0 0.02em; position: relative; top: -0.05em; }
    .ck-ampm { font-size: 0.24em; font-weight: 700; margin-left: 0.12em; color: var(--ck-dim); letter-spacing: 0; }
    .ck-btns { display: grid; grid-template-columns: 1fr 1fr; gap: 2.4vw; }
    .ck-btn { height: 24vh; border-radius: 7vh; background: var(--ck-btn); color: var(--ck-ink); display: flex;
              align-items: center; justify-content: center; gap: 1.6vw; font-family: var(--display); font-weight: 700;
              font-size: 7.5vh; transition: transform 0.12s; }
    .ck-btn ha-icon { --mdc-icon-size: 8.5vh; }
    .ck-btn.main { background: var(--ck-hot); color: var(--ck-on-hot); }
    .ck-btn:active { transform: scale(0.97); }
    /* timer: the time left as a panel filling the screen from the left; the content sits over it */
    .ck-fillmode { grid-template-rows: 1fr auto; }
    .ck-fillmode > :not(.ck-fill) { position: relative; z-index: 1; }
    .ck-fill { position: absolute; left: 0; top: 0; bottom: 0; background: var(--ck-hot); }
    .ck-fillmode .ck-label { color: var(--ck-ink); }
    .ck-fillmode .ck-of { color: inherit; opacity: 0.7; }
    /* smoked glass: dark, blurred, readable over the orange and over the black */
    .ck-fillmode .ck-btn { background: rgba(0, 0, 0, 0.42); color: var(--ck-ink);
                           backdrop-filter: blur(18px) brightness(0.75); -webkit-backdrop-filter: blur(18px) brightness(0.75); }
    .ck-fillmode .ck-btn.main { background: rgba(0, 0, 0, 0.62); color: var(--ck-hot); }
    .ck-night.ck-fillmode { --ck-hot: #2b0705; }
    .ck-night.ck-fillmode .ck-btn { background: rgba(168, 35, 27, 0.16); }
    .ck-night.ck-fillmode .ck-btn.main { background: rgba(0, 0, 0, 0.62); color: #a8231b; }
    .ck-when { display: flex; align-items: baseline; gap: 2vw; font-family: var(--display); font-weight: 700;
               font-size: 9vh; grid-row: 3; }
    .ck-when span { font-family: var(--body); font-weight: 600; font-size: 6vh; color: var(--ck-dim); }
    .va-glow { position: fixed; inset: 0; z-index: 1000; pointer-events: none; border-radius: 0;
               box-shadow: inset 0 0 0 6px rgba(110, 190, 255, 1), inset 0 0 26px 14px rgba(30, 140, 255, 0.95),
                           inset 0 0 80px 34px rgba(30, 140, 255, 0.5);
               animation: va-in 0.25s ease-out, va-pulse 1.6s ease-in-out 0.25s infinite; }
    .va-glow.processing { animation: va-in 0.25s ease-out, va-pulse 0.7s ease-in-out infinite; }
    .va-glow.responding { opacity: 0.7; animation: va-pulse-soft 2.4s ease-in-out infinite; }
    @keyframes va-in { from { opacity: 0; } to { opacity: 1; } }
    @keyframes va-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.6; } }
    @keyframes va-pulse-soft { 0%, 100% { opacity: 0.75; } 50% { opacity: 0.45; } }
    .wx-screen { grid-template-columns: 1fr; place-items: center; padding: 4vh 5vw; cursor: pointer; }
    .wx-none { font-family: var(--display); font-size: 6vh; color: var(--muted); }
    .wx-day { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); gap: 5vw; align-items: center; width: 100%; }
    .wx-main { display: grid; justify-items: center; gap: 1vh; text-align: center; }
    .wx-label { font-family: var(--display); font-weight: 700; font-size: 6.5vh; }
    .wx-big { --mdc-icon-size: 27vh; width: 27vh; height: 27vh; }
    /* the artwork fills less of its box than an mdi glyph, so it draws a little larger */
    img.wxi { width: calc(var(--mdc-icon-size, 24px) * 1.2); height: calc(var(--mdc-icon-size, 24px) * 1.2);
              margin: calc(var(--mdc-icon-size, 24px) * -0.1); flex: none; display: block; object-fit: contain;
              -webkit-user-drag: none; user-select: none; pointer-events: none; }
    .wx-name { font-weight: 600; font-size: 6vh; color: var(--ink); opacity: 0.8; }
    .wx-side { display: grid; gap: 3vh; }
    .wx-temps { display: flex; align-items: baseline; gap: 2vw; font-family: var(--display); }
    .wx-hi { font-weight: 800; font-size: 17vh; line-height: 0.9; }
    .wx-lo { font-weight: 600; font-size: 9vh; color: var(--ink); opacity: 0.7; }
    .wx-facts { display: grid; grid-template-columns: auto auto; justify-content: start; gap: 1.4vh 3vw;
                font-weight: 600; font-size: 5vh; }
    .wx-facts span { display: inline-flex; align-items: center; gap: 0.8vw; white-space: nowrap; }
    .wx-facts ha-icon { --mdc-icon-size: 5.4vh; color: var(--ink); opacity: 0.75; }
    .wx-hours { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 1vw;
                background: var(--card); border-radius: 3vh; padding: 2vh 1vw; }
    .wx-hour { display: grid; justify-items: center; gap: 0.6vh; font-size: 4.6vh; font-weight: 600; color: var(--ink); }
    .wx-hour > span { opacity: 0.75; }
    .wx-hour ha-icon, .wx-hour .wxi { --mdc-icon-size: 6.5vh; }
    .wx-hour b { font-size: 5.4vh; }
    .wx-pct { font-style: normal; font-weight: 700; font-size: 4.4vh; color: var(--cool); }
    .wx-week { display: grid; gap: 1.4vw; width: 100%; }
    .wx-col { display: grid; justify-items: center; gap: 1.2vh; background: var(--card); border-radius: 3vh;
              padding: 3.5vh 0.6vw; text-align: center; min-width: 0; }
    .wx-dow { font-family: var(--display); font-weight: 700; font-size: 5.4vh; }
    .wx-col ha-icon { --mdc-icon-size: 12vh; width: 12vh; height: 12vh; }
    .wx-col .wxi { --mdc-icon-size: 12vh; }
    .wx-cname { font-size: 4.2vh; font-weight: 600; line-height: 1.1; color: var(--ink); opacity: 0.8; min-height: 2.2em;
                display: flex; align-items: center; }
    .wx-chi { font-family: var(--display); font-weight: 800; font-size: 8.5vh; line-height: 1; }
    .wx-clo { font-family: var(--display); font-weight: 600; font-size: 6vh; color: var(--ink); opacity: 0.7; }
    .wx-crain { font-weight: 700; font-size: 4.6vh; color: var(--cool); }
    .wx-night { background: #000; color: #a8231b; --muted: #8a1d16; --ink: #a8231b; --card: #0d0303; --cool: #a8231b; }
    .wx-night ha-icon { color: #a8231b !important; }
    .night { background: #000; color: #a8231b; grid-template-columns: 1fr; place-items: center; cursor: pointer; }
    .night-face { display: flex; flex-direction: column; align-items: center; gap: 2vh; transition: transform 1s ease; }
    .night-time { font-family: var(--display); font-weight: 800; font-size: min(54vh, 26vw); line-height: 0.9;
                  letter-spacing: -0.03em; font-variant-numeric: tabular-nums; opacity: 0.8; }
    .night-colon { opacity: 0.45; margin: 0 0.02em; position: relative; top: -0.06em; }
    .night-date { font-family: var(--body); font-weight: 600; font-size: min(5.5vh, 26px); letter-spacing: 0.14em;
                  text-transform: uppercase; opacity: 0.5; }
    /* bedside (Echo Show 5, 960x480): the kitchen's dock on the left; photos are home, with the dock over them */
    .bedside .dock { position: relative; padding: 12px 0 12px 12px; gap: 10px; z-index: 1; }
    .bedside .dock-pill { gap: 4px; padding: 6px; border-radius: 24px; }
    .bedside .dock-btn { width: min(58px, 14.5vh); height: min(58px, 14.5vh); border-radius: 18px; }
    .bedside .dock-btn ha-icon { --mdc-icon-size: 30px; }
    .bedside .page { padding: 14px; min-width: 0; }
    .on-photo .dock-pill, .on-photo .photo-btn { background: rgba(14, 18, 28, 0.5); border-color: rgba(255, 255, 255, 0.08);
                                                 backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); }
    .on-photo .dock-btn { color: rgba(255, 255, 255, 0.78); }
    .on-photo .dock-btn.on { background: rgba(255, 255, 255, 0.18); color: #fff; }
    /* photos keep the dock over them on every screen; the caption sits bottom right */
    .on-photo .dock { position: relative; z-index: 1; }
    .on-photo .photo-cap { left: auto; right: 40px; text-align: right; }
    .bedside .photo-cap { left: auto; right: 22px; bottom: 20px; text-align: right; }
    .bedside .cap-big { font-size: 17px; }
    .bedside .topright { right: 22px; }
    /* the Hub is read from across the kitchen: clock and weather bigger again over photos */

    

    

    
    .bedside .topright.on-photo .clock { font-size: 76px; }
    .bedside .topright.on-photo .temp { font-size: 42px; }
    .bedside .topright.on-photo .wx { --mdc-icon-size: 40px; }
    .bed-card { padding: 16px 18px; min-height: 0; }
    .bed-card .card-title { display: flex; align-items: center; gap: 8px; }
    .bed-two { height: 100%; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; min-height: 0; }
    .bedside .media-card { flex: none; height: 100%; }
    /* the bedside and Hub media card: no bar, just - and + sharing the row as squircles,
       and a bigger speaker pill and % so they read from across the room */
    .vol.vol-pair { grid-template-columns: 1fr 1fr; gap: 12px; }
    .screen:not(.phone) .where-row .where { height: 52px; font-size: 18px; gap: 10px; }
    .screen:not(.phone) .where-row .where ha-icon { --mdc-icon-size: 24px; }
    .screen:not(.phone) .where-row .where .chev { --mdc-icon-size: 22px; }
    .screen:not(.phone) .where-vol { height: 52px; min-width: 84px; font-size: 19px; }
    .screen:not(.phone) .where-row { gap: 8px; }
    /* speaker tiles on the big screens: - [ % ] + */
    .vol.vol-pair.vol-pct { grid-template-columns: 1fr auto 1fr; gap: 8px; }
    .player .vol-pair .round.small { height: 46px; border-radius: 15px; }
    .player .vol-pair .round.small ha-icon { --mdc-icon-size: 24px; }
    .screen:not(.phone) .player .vol-pct .where-vol { height: 46px; min-width: 76px; font-size: 18px; }
    .vol-pair .round.small { width: 100%; height: 56px; border-radius: 18px; }
    .vol-pair .round.small ha-icon { --mdc-icon-size: 28px; }
    /* the Hub's dock: bigger targets than the tablet's compact one */

    

    
    .hub-out { display: flex; flex-direction: column; justify-content: space-between; padding: 18px 20px; text-align: left; color: var(--ink); }
    .hub-out-row { display: flex; align-items: center; gap: 16px; }
    .hub-out-row ha-icon, .hub-out-row .wxi { --mdc-icon-size: 52px; }
    .hub-out-temp { font-family: var(--display); font-weight: 700; font-size: 58px; line-height: 1; letter-spacing: -0.02em; }

    

    .bed-pl { display: flex; flex-direction: column; overflow: hidden; }
    .bed-pl .pl-title { margin: 0; }
    .bed-pl .pl-row { flex: 1; height: auto; margin: 10px 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr);
                      grid-auto-rows: min-content; gap: 10px; overflow-y: auto; }
    .bed-pl .pl { width: 100%; height: auto; border-radius: 16px; }
    .air-tile.control-tile { grid-template-columns: auto; background: var(--card); border-color: var(--card-edge); }
    .air-tile.control-tile.on { background: color-mix(in srgb, var(--c) 14%, var(--card)); border-color: transparent; }
    .air-tile.control-tile .air-ico { width: 76px; height: 76px; background: var(--inset); color: var(--muted); }
    .control-tile .air-ico ha-icon { --mdc-icon-size: 36px; }
    .air-tile.control-tile.on .air-ico { background: color-mix(in srgb, var(--c) 22%, transparent); color: var(--c); }
    .control-tile .air-q { color: var(--muted); }
    .control-tile.on .air-q { color: var(--c); }
    .air-tile { min-width: 0; min-height: 0; padding: 16px 18px; display: grid; grid-template-columns: auto 1fr;
                grid-template-rows: 1fr auto; text-align: left; color: var(--ink);
                background: color-mix(in srgb, var(--c) 14%, var(--card)); border-color: transparent; }
    .air-ico { width: 46px; height: 46px; border-radius: 50%; display: grid; place-items: center;
               background: color-mix(in srgb, var(--c) 22%, transparent); color: var(--c); }
    .air-ico ha-icon { --mdc-icon-size: 22px; }
    .air-val { justify-self: end; font-family: var(--display); font-weight: 700; font-size: min(58px, 12vh); line-height: 1;
               letter-spacing: -0.03em; }
    meridian-num { font-variant-numeric: tabular-nums; }
    .cnt { white-space: nowrap; }
    .air-val small { font-family: var(--body); font-size: 16px; font-weight: 600; color: var(--muted); margin-left: 2px; }
    .air-name { grid-column: 1 / -1; align-self: end; display: flex; flex-direction: column; gap: 2px; font-size: 20px; font-weight: 600; }
    .air-q { font-size: 18px; font-weight: 500; color: var(--c); }
    .bed-cal .date-card { padding: 22px; justify-content: center; }
    .bed-cal .date-top { font-size: 26px; }
    .bed-cal .date-num { flex: none; font-size: min(190px, 36vh); margin: 6px 0 0; }
    .bedside .whatson { padding: 14px 16px 4px; }
    .bedside .whatson .card-title { font-size: 20px; }
    .bedside .wo-day { font-size: 16px; }
    .bedside .wo-ev { grid-template-columns: 66px 4px 1fr; }
    .bedside .wo-time { font-size: 17px; }
    .bedside .wo-text .ev-name { font-size: 20px; }
    .bedside .wo-loc { font-size: 16px; }
    /* on the kitchen display and the computer a pop-up is a centred dialog, not a sheet from the bottom */
    .screen:not(.phone) .pop-scrim { align-items: center; padding: 24px; }
    /* it grows out of the tapped tile instead of fading up (_growSheets) */
    .screen:not(.phone) .pop { padding-top: 18px; animation: none; }
    .screen:not(.phone) .grabber { display: none; }
    .grabber { width: 40px; height: 5px; border-radius: 3px; background: var(--track-strong); margin: 0 auto 8px; flex: none; }
    .pop-head { display: flex; align-items: center; gap: 12px; padding: 2px 2px 12px; flex: none; }
    .pop-ico { width: 40px; height: 40px; border-radius: 50%; background: var(--accent-soft); color: var(--accent);
               display: grid; place-items: center; }
    .pop-ico ha-icon { --mdc-icon-size: 22px; }
    .pop-title { flex: 1; min-width: 0; font-family: var(--display); font-weight: 700; font-size: 18px; letter-spacing: -0.01em;
                 white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .pop-body { overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 10px;
                margin: 0 -16px; padding: 0 16px 4px; }
    .pop-sub { font-size: 13px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: var(--muted);
               margin: 8px 4px 0; }
    .pop-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    /* a game's pop-up (_popGame): --gm is the pill's colour */
    .gm { display: flex; flex-direction: column; gap: 12px; }
    .gm-hero { display: flex; gap: 14px; align-items: center; padding: 12px; border-radius: 22px;
               background: color-mix(in srgb, var(--gm) 14%, var(--card)); }
    .gm-art { width: 92px; height: 92px; border-radius: 18px; object-fit: cover; flex: none; }
    .gm-hero.swipe { touch-action: pan-y; user-select: none; -webkit-user-select: none; cursor: grab; }
    .gm-hero, .gm-total b { transition: background 0.25s, color 0.25s; }
    .gm-dots { display: flex; justify-content: center; gap: 8px; margin-top: -4px; }
    .gm-dots button { width: 8px; height: 8px; padding: 0; border: 0; border-radius: 4px; cursor: pointer;
                      background: color-mix(in srgb, var(--muted) 45%, transparent); transition: width 0.2s, background 0.2s; }
    .gm-dots button.on { width: 22px; background: var(--gm); }
    .gm-total { display: flex; flex-direction: column; min-width: 0; }
    .gm-total b { font-size: 34px; line-height: 1.05; font-weight: 700; color: color-mix(in srgb, var(--gm) 85%, var(--ink)); }
    .gm-total span { font-size: 14px; font-weight: 600; color: var(--muted); }
    .gm-total small { margin-top: 6px; font-size: 13px; color: var(--muted); }
    .gm-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .gm-stats > div { display: flex; flex-direction: column; padding: 12px 14px; border-radius: 18px; background: var(--card); }
    .gm-stats small { font-size: 12px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: var(--muted); }
    .gm-stats b { font-size: 24px; font-weight: 700; margin-top: 2px; }
    .gm-stats b i { font-style: normal; font-size: 15px; font-weight: 600; color: var(--muted); }
    .gm-stats span { font-size: 13px; color: var(--muted); }
    .gm-bars { display: grid; grid-template-columns: repeat(7, 1fr); gap: 8px; padding: 12px; border-radius: 18px; background: var(--card); }
    .gm-day { display: flex; flex-direction: column; align-items: center; gap: 4px; min-width: 0; }
    .gm-day em { font-style: normal; font-size: 10px; font-weight: 600; color: var(--muted); height: 13px; white-space: nowrap; }
    .gm-day span { width: 100%; max-width: 26px; height: 80px; border-radius: 8px; background: var(--track);
                   display: flex; align-items: flex-end; overflow: hidden; }
    .gm-day span i { width: 100%; border-radius: 8px; background: var(--gm); min-height: 0; }
    .gm-day small { font-size: 12px; font-weight: 600; color: var(--muted); }
    .gm-prog { height: 10px; border-radius: 999px; background: var(--track); overflow: hidden; }
    .gm-prog i { display: block; height: 100%; border-radius: 999px; background: var(--gm); }
    .gm-trophies { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
    .gm-trophies > div { display: flex; flex-direction: column; gap: 4px; padding: 10px; border-radius: 16px; background: var(--card); min-width: 0; }
    .gm-trophies p { margin: 0; display: flex; align-items: center; gap: 3px; white-space: nowrap; }
    .gm-trophies ha-icon { --mdc-icon-size: 18px; flex: none; }
    .gm-trophies b { font-size: 18px; margin-left: 2px; } .gm-trophies span { font-size: 12px; font-weight: 600; color: var(--muted); }
    .gm-trophies small { font-size: 11px; font-weight: 600; color: var(--muted); }
    .wpop { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; padding: 14px 16px 16px;
            border-radius: 22px; background: var(--inset); }
    .wpop-chip { font-size: 12px; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase; padding: 4px 10px;
                 border-radius: 999px; color: var(--accent); background: var(--accent-soft); }
    .wpop-done .wpop-chip { color: #fff; background: var(--accent); }
    .wpop-big { font-family: var(--display); font-weight: 800; font-size: 30px; line-height: 1.1; letter-spacing: -0.01em; }
    .wpop-sub { font-size: 14px; font-weight: 600; }
    .wpop-watts { display: flex; align-items: center; gap: 4px; font-size: 14px; font-weight: 700; color: var(--accent); }
    .wpop-watts ha-icon { --mdc-icon-size: 18px; }
    .wpop-btn { align-self: stretch; margin-top: 8px; height: 56px; border: 0; border-radius: 18px; display: flex;
                align-items: center; justify-content: center; gap: 8px; font: inherit; font-size: 17px; font-weight: 700;
                color: #fff; background: var(--accent); cursor: pointer; }
    .wpop-btn ha-icon { --mdc-icon-size: 22px; }
    .wpop-btn:active { transform: scale(0.98); }
    .ptile { display: grid; grid-template-columns: 38px 1fr; gap: 10px; align-items: center; padding: 10px 12px; min-height: 62px;
             border-radius: 20px; background: var(--inset); text-align: left; min-width: 0; }
    .ptile.wide { grid-column: 1 / -1; }
    .ptile .tile-ico { width: 38px; height: 38px; background: var(--card); }
    .ptile .tile-ico ha-icon { --mdc-icon-size: 20px; }
    .ptile .tile-name { font-size: 14px; line-height: 1.2; }
    .ptile .muted { font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .ptile.on .tile-ico { background: var(--warm); color: #fff; }
    .ptile.on { background: color-mix(in srgb, var(--warm) 14%, var(--inset)); }
    .ptile.alert { background: color-mix(in srgb, var(--warm) 16%, var(--inset)); }
    .ptile.alert .tile-ico { color: var(--warm); }
    .ptile:active { transform: scale(0.98); }
    /* half width: name and value on top, - and + squircles sharing the row underneath */
    .ptile.stepper { grid-column: auto; grid-template-columns: 38px 1fr; }
    .ptile.stepper .steps-btns { grid-column: 1 / -1; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .ptile.stepper .steps-btns .round.small { width: 100%; height: 40px; border-radius: 13px; }
    /* light sheet */
    .lsheet-state { display: block; font-family: var(--body); font-size: 13px; font-weight: 600; color: var(--muted); letter-spacing: 0; }
    .lsheet-state.lit { color: var(--warm); }
    .pop-ico.lit { background: color-mix(in srgb, var(--warm) 20%, transparent); color: var(--warm); }
    .lsheet-body { gap: 4px; }
    .lsheet-main { display: flex; flex-direction: column; align-items: center; gap: 14px; padding: 4px 0 6px; }
    .split.big { --w: 104px; flex: none; height: min(250px, 31vh); margin: 0 auto; }
    .split.big .seg-ico { width: 64px; height: 64px; }
    .split.big .seg-bot ha-icon { --mdc-icon-size: 34px; }
    .split.big.lit .seg-bot { background: var(--lit-c, var(--warm)); }
    .lsheet-onoff { width: 112px; height: min(220px, 30vh); border-radius: 56px; background: var(--track); display: grid; place-items: center; }
    .lsheet-onoff ha-icon { --mdc-icon-size: 40px; opacity: 0.7; }
    .lsheet-onoff.lit { background: var(--warm); color: #fff; }
    .lsheet-onoff.lit ha-icon { opacity: 1; }
    .lsheet-power { width: 56px; height: 56px; border-radius: 50%; background: var(--inset); display: grid; place-items: center; flex: none; }
    .lsheet-power ha-icon { --mdc-icon-size: 26px; }
    .lsheet-power.on { background: var(--ink); color: var(--card); }
    .lsheet-power:active, .sw:active { transform: scale(0.94); }
    .ctbar { position: relative; height: 52px; border-radius: 18px; touch-action: none; cursor: pointer; flex: none;
             background: linear-gradient(90deg, #ffa95a, #ffd9a8 35%, #f4f1ea 60%, #cfe2ff); }
    .ct-end { position: absolute; top: 0; bottom: 0; left: 14px; display: grid; place-items: center; color: rgba(60, 40, 10, 0.55); pointer-events: none; }
    .ct-end.cool { left: auto; right: 14px; color: rgba(20, 50, 100, 0.5); }
    .ct-end ha-icon { --mdc-icon-size: 20px; }
    .ct-thumb { position: absolute; top: 6px; bottom: 6px; width: 8px; margin-left: -4px; border-radius: 4px; background: #fff;
                box-shadow: 0 0 0 2px rgba(16, 25, 46, 0.55), 0 2px 6px rgba(0, 0, 0, 0.2); pointer-events: none; }
    .swatches { display: grid; grid-template-columns: repeat(8, 1fr); gap: 8px; }
    .sw { aspect-ratio: 1; width: 100%; max-width: 52px; justify-self: center; border-radius: 50%; background: var(--c);
          box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.08); }
    .sw.on { box-shadow: 0 0 0 3px var(--card), 0 0 0 5px var(--c); }
    .lsheet-side { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
    /* tablet: the pill on the left, everything else beside it */
    .lsheet.two { width: min(760px, 100%); }
    .lsheet.two .lsheet-body { display: grid; grid-template-columns: 200px 1fr; gap: 20px; align-items: start; }
    .lsheet.two .split.big { height: min(340px, 52vh); }
    .lsheet.two .lsheet-side .pop-sub:first-child { margin-top: 0; }
    .steps-btns { display: flex; gap: 8px; }
    .steps-btns .round.small { background: var(--card); }
    .choices { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
    .choices.compact { grid-template-columns: repeat(4, 1fr); }
    .choice { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; min-height: 66px;
              padding: 8px 4px; border-radius: 18px; background: var(--inset); font-size: 12px; font-weight: 600; text-align: center;
              line-height: 1.15; min-width: 0; }
    .choice ha-icon { --mdc-icon-size: 22px; color: var(--accent); }
    .choice.on { background: var(--accent); color: #fff; }
    .choice.on ha-icon { color: #fff; }
    .choice:active { transform: scale(0.96); }
    .pplayer { display: flex; flex-direction: column; gap: 14px; padding: 14px; border-radius: 22px; background: var(--inset); }
    .pplayer.muted-vol { background: color-mix(in srgb, #e5484d 12%, var(--inset)); }
    .pp-top { display: grid; grid-template-columns: 64px 1fr auto; gap: 12px; align-items: center; }
    .pp-top .art { width: 64px; height: 64px; background-color: var(--card); }
    .pp-top .art.input-art { background-color: color-mix(in srgb, var(--accent) 16%, var(--card)); }
    .pp-top .art.input-art ha-icon { --mdc-icon-size: 32px; }
    .pp-ctrl { display: flex; justify-content: center; align-items: center; gap: 22px; }
    .pp-ctrl .round.play { width: 56px; height: 56px; background: var(--accent); color: #fff; }
    .pp-ctrl .round.small, .pp-top .round.small { background: var(--card); }
    /* volume: - and + share 80% of the row as squircles, mute takes the other 20% */
    .pp-vol { display: grid; grid-template-columns: 2fr 2fr 1fr; gap: 10px; }
    .pp-vol .round.small { width: 100%; height: 52px; border-radius: 16px; background: var(--card); }
    .pp-vol .round.small ha-icon { --mdc-icon-size: 24px; }
    .pp-prog { display: flex; flex-direction: column; gap: 6px; }
    /* the wavy playback bar (wave() in tablet.js). The played part is always a wave, drawn by
       <meridian-wave> as an SVG line: it drifts while playing, holds still when paused, and eases
       flat at both ends so its round start never moves and it meets the playhead mid-height. */
    .wv { --wv-h: 14px; --wv-line: 5px;
          position: relative; display: flex; align-items: center; height: var(--wv-h); }
    .wv meridian-wave { flex: none; display: block; width: max(0px, var(--f)); height: 100%; }
    .wv meridian-wave svg { display: block; width: 100%; height: 100%; overflow: visible; }
    .wv meridian-wave path { fill: none; stroke: var(--wv-c, var(--accent)); stroke-width: var(--wv-line);
                             stroke-linecap: round; stroke-linejoin: round; }
    /* the playhead: an upright line where the wave meets the track, a little taller than the wave */
    .wv s { flex: none; width: 4px; height: calc(var(--wv-h) + 6px); margin: -3px 5px -3px 0; border-radius: 999px;
            background: var(--wv-c, var(--accent)); }
    .wv b { flex: 1; min-width: 0; height: var(--wv-line); border-radius: 999px; background: var(--wv-t, var(--track)); }
    .pp-times { display: flex; justify-content: space-between; font-size: 12px; font-weight: 600;
                font-variant-numeric: tabular-nums; color: var(--muted); }
    .round.small.power-on { color: var(--accent); }
    .round.small.is-muted { color: #e5484d; }
    .graph { padding: 14px 14px 10px; border-radius: 22px; background: var(--inset); }
    .graph-head { display: flex; justify-content: space-between; font-size: 14px; font-weight: 600; }
    .graph-head b { font-size: 18px; }
    .graph svg { display: block; width: 100%; height: 90px; margin-top: 8px; }
    .graph-foot { display: flex; justify-content: space-between; font-size: 12px; margin-top: 6px; }
    .graph-empty { height: 90px; display: grid; place-items: center; font-size: 13px; }
    .mgraph svg { height: 110px; }
    .mg-legend { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 12px; margin-top: 8px; font-size: 13px; }
    .mg-legend span { display: flex; align-items: center; gap: 6px; min-width: 0; }
    .mg-legend i { width: 10px; height: 10px; border-radius: 50%; flex: none; }
    .mg-legend b { margin-left: auto; font-weight: 600; }
    .hp-now.linked { cursor: pointer; }
    .hp-more { --mdc-icon-size: 20px; color: var(--muted); align-self: center; }
    .player-row { cursor: pointer; }

    /* native cards: each one draws a piece of the phone home in the same CSS as .ph */
    .piece { height: 100%; color: var(--ink); font-family: var(--body); user-select: none; -webkit-user-select: none; }
    .piece .ph-grid.one { display: block; height: 100%; }
    .piece .ph-grid.one > * { height: 100%; width: 100%; }
    .piece .ph-sec { height: 100%; }
    /* a card is exactly its grid cell: text stays on one line and fades out at the edge */
    .piece .tile { min-height: 0; overflow: hidden; }
    /* 2x: the same tile two rows high; the icon up top, name and state at the foot, a value in the corner */
    .piece .ph-grid.x2 > .tile { grid-template-columns: 1fr auto; grid-template-rows: auto 1fr; align-items: start;
                                 row-gap: 0; padding: 12px 14px; }
    .piece .ph-grid.x2 .tile-ico { grid-column: 1; grid-row: 1; width: 44px; height: 44px; }
    .piece .ph-grid.x2 .tile-ico ha-icon { --mdc-icon-size: 23px; }
    .piece .ph-grid.x2 .tile-text { grid-column: 1 / -1; grid-row: 2; align-self: end; }
    .piece .ph-grid.x2 .tile-name { font-size: 15px; }
    .piece .ph-grid.x2 .tile-val { grid-column: 2; grid-row: 1; font-size: 26px; line-height: 1; margin-top: 4px; }
    .piece .ph-grid.x2 .plant .tile-text .muted { display: block; }
    .piece .player { overflow: hidden; }
    .piece .tile-name, .piece .tile-text .muted, .piece .media-src, .piece .player-title, .piece .media-artist {
      display: block; white-space: nowrap; overflow: hidden; text-overflow: clip; }
    .piece .cut { -webkit-mask-image: linear-gradient(to right, #000 calc(100% - 18px), transparent);
                  mask-image: linear-gradient(to right, #000 calc(100% - 18px), transparent); }
    .piece .missing { display: flex; align-items: center; gap: 8px; height: 100%; min-height: 62px; padding: 0 14px;
                      font-size: 13px; color: var(--muted); }
    .screen.overlay { background: none; pointer-events: none; z-index: 20; }
    .screen.overlay::after { display: none; }
    .screen.overlay > * { pointer-events: auto; }
  `, TABLET_CSS, o`
    /* swipe: no dock, the pages side by side on a strip, dots along the bottom */
    .screen.swipe { grid-template-columns: minmax(0, 1fr); }
    /* touch-action only reaches down to the nearest scroll container. Rooms' lights column scrolls,
       so a sideways drag that starts on it went to the browser, which cancelled the swipe: only the
       chips and the corners turned the page. pan-y all the way down. :where() keeps it below any element's own touch-action */
    :where(.sw-page, .sw-page *) { touch-action: pan-y; }
    /* the rows that scroll sideways (quick actions, the recipe shelf) are pan-y too: the swipe code
       scrolls them itself, and hands the drag on to the page once a row reaches its end */
    .sw-track { display: flex; height: 100%; min-height: 0; touch-action: pan-y; will-change: transform;
                transition: transform 0.34s cubic-bezier(0.32, 0.72, 0, 1); }   /* the sheets' curve */
    .sw-track.dragging { transition: none; }
    .sw-page { flex: none; min-width: 0; padding: 76px 28px 34px; box-sizing: border-box; }
    /* no frosted glass on the sliding pages: the cards sit on a plain gradient, so the blur shows
       nothing, but re-blurring 20-odd cards every frame of a slide held the tablet to 60 fps */
    .sw-page, .sw-page * { backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }
    .tablet.swipe .m-rec { width: 100%; }
    .sw-dots { position: absolute; left: 0; right: 0; bottom: 6px; z-index: 2; display: flex; justify-content: center;
               gap: 2px; pointer-events: none; }
    .sw-dot { pointer-events: auto; width: 26px; height: 22px; display: grid; place-items: center; border: 0; padding: 0; background: none; }
    .sw-dot::after { content: ""; width: 8px; height: 8px; border-radius: 50%; background: var(--muted); opacity: 0.45;
                     transition: opacity 0.2s, transform 0.2s; }
    .sw-dot.on::after { background: var(--ink); opacity: 1; transform: scale(1.1); }
    @media (max-height: 680px) { .sw-page { padding: 62px 18px 22px; } .sw-dots { bottom: 1px; } }

    /* the photo clock: the slideshow behind a big clock, darkened so the time reads first */
    .pclock { position: absolute; inset: 0; overflow: hidden; background: #06080d; color: #fff; }
    .pc-photos, .pc-scrim { position: absolute; inset: 0; pointer-events: none; }
    .pc-ph { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;
             animation: pc-in 1.6s ease both, pc-drift 30s linear both; }
    .pc-ph.prev { animation: none; transform: scale(1.06); }
    @keyframes pc-in { from { opacity: 0; } to { opacity: 1; } }
    @keyframes pc-drift { from { transform: scale(1); } to { transform: scale(1.06); } }
    @media (prefers-reduced-motion: reduce) { .pc-ph { animation: pc-in 1.6s ease both; } .pc-ph.prev { transform: none; } }
    /* no dimming: only a soft shade in the top right corner, behind the clock */
    .pc-scrim { background: radial-gradient(55% 60% at 100% 0%, rgba(5, 7, 12, 0.32) 0%, rgba(5, 7, 12, 0) 100%); }
    /* top right, right-aligned: weather and time, the day and date, then what's next */
    .pc-face { position: absolute; top: calc(env(safe-area-inset-top, 0px) + 22px); right: 34px; max-width: 60%;
               display: flex; flex-direction: column; align-items: flex-end; gap: 6px; text-align: right;
               text-shadow: 0 1px 3px rgba(0, 0, 0, 0.5), 0 2px 18px rgba(0, 0, 0, 0.45); }
    .pc-top { display: flex; align-items: center; gap: 14px; }
    .pc-top .pc-ico { --mdc-icon-size: min(7vh, 52px); filter: drop-shadow(0 1px 6px rgba(0, 0, 0, 0.5)); }
    .pc-temp { font-size: min(6vh, 46px); font-weight: 600; }
    .pc-time { font-family: var(--display); font-weight: 700; font-size: min(14vh, 108px); line-height: 0.95; margin-left: 10px;
               letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
    .pc-date { font-weight: 700; font-size: min(4.6vh, 34px); }
    .pc-ev { display: flex; align-items: center; gap: 8px; max-width: 100%; font-size: min(3.8vh, 28px); font-weight: 700;
             white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: #fff; }
    .pc-ev ha-icon { --mdc-icon-size: min(4vh, 30px); flex: none; filter: drop-shadow(0 1px 4px rgba(0, 0, 0, 0.5)); }
    .pc-face .np-line { position: static; max-width: 100%; margin-top: 6px; }

    /* the photo screen (Echo daytime screensaver): centred clock, date + next event, weather pill */
    .ps-scrim { position: absolute; inset: 0; pointer-events: none; background:
      radial-gradient(ellipse 62% 70% at 50% 52%, rgba(0,0,0,.42), rgba(0,0,0,.12) 70%, rgba(0,0,0,0)),
      linear-gradient(to bottom, rgba(0,0,0,.08), rgba(0,0,0,.3)); }
    .ps-face { position: absolute; inset: 0; display: grid; place-content: center; justify-items: center; text-align: center;
               padding: 0 4vw; text-shadow: 0 .3vw 1.6vw rgba(0,0,0,.45); }
    .ps-time { font-family: var(--display); font-weight: 700; font-size: min(19.5vw, 39vh); line-height: .9;
               letter-spacing: -.04em; font-variant-numeric: tabular-nums; }
    .ps-date { font-weight: 500; font-size: min(3.3vw, 6.6vh); margin-top: min(1.1vw, 2.2vh); max-width: 92vw;
               white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .ps-ev { opacity: .85; }
    .ps-ev::before { content: " – "; opacity: .7; }
    .ps-wx { margin-top: min(2.6vw, 5.2vh); display: flex; align-items: center; gap: min(1.6vw, 3.2vh);
             padding: min(1.1vw, 2.2vh) min(2.4vw, 4.8vh) min(1.1vw, 2.2vh) min(1.6vw, 3.2vh); border-radius: 999px;
             background: rgba(120,128,138,.38); box-shadow: inset 0 0 0 1px rgba(255,255,255,.14);
             text-shadow: 0 .2vw .8vw rgba(0,0,0,.3); font-size: min(2.6vw, 5.2vh); font-weight: 500; white-space: nowrap; }
    .ps-wx img { width: min(4.6vw, 9.2vh); height: min(4.6vw, 9.2vh); }
    .ps-wx b { font-size: min(4.2vw, 8.4vh); font-weight: 700; }
    .ps-wx i { width: 1px; align-self: stretch; background: rgba(255,255,255,.35); margin: min(.4vw, .8vh) 0; }
    .ps-rain { display: inline-flex; align-items: center; gap: min(.5vw, 1vh); }
    .ps-rain ha-icon { --mdc-icon-size: min(2.4vw, 4.8vh); color: #9fd3ff; }
  `];
};
try {
  CSS.registerProperty({ name: "--ov-at", syntax: "<number>", inherits: true, initialValue: "50" });
} catch (e2) {
}
if (BUILD === "show" || BUILD === "all") define("overlook-show", OverlookShow);
var LAST_SCROLL = 0;
var PIECES = 0;
var SCROLL_HOOKED = false;
function findHuiRoot() {
  const walk = (root, depth) => {
    if (!root || depth > 12) return null;
    const hit = root.querySelector("hui-root");
    if (hit) return hit;
    for (const el of root.querySelectorAll("*")) {
      if (el.shadowRoot) {
        const r2 = walk(el.shadowRoot, depth + 1);
        if (r2) return r2;
      }
    }
    return null;
  };
  const ha = document.querySelector("home-assistant");
  return ha ? walk(ha.shadowRoot, 0) : null;
}
var OVERLAY = null;
var overlay = (hass) => {
  if (!OVERLAY) {
    OVERLAY = document.createElement("meridian-overlay");
    document.body.appendChild(OVERLAY);
  }
  if (hass && OVERLAY.hass !== hass) OVERLAY.hass = hass;
  return OVERLAY;
};
var OverlookPiece = class extends OverlookShow {
  setConfig(config) {
    if (!config) throw new Error("No configuration");
    this._config = Object.assign({
      phone: true,
      lights: [],
      popups: {},
      links: {},
      status: [],
      status_air: [],
      calendars: [],
      speakers: [],
      scenes: [],
      phone_rooms: []
    }, config);
    this._drag = null;
  }
  get _scrolledAt() {
    return LAST_SCROLL;
  }
  get _iconToggles() {
    return true;
  }
  // light tiles: icon toggles, body opens the sheet (HA's tile card)
  set _scrolledAt(v2) {
    LAST_SCROLL = v2;
  }
  connectedCallback() {
    dt.prototype.connectedCallback.call(this);
    loadFonts();
    this.style.height = "100%";
    PIECES++;
    this._gmRedraw = this._gmRedraw || (() => this.requestUpdate());
    window.addEventListener("meridian-gm", this._gmRedraw);
    if (!SCROLL_HOOKED) {
      SCROLL_HOOKED = true;
      window.addEventListener("scroll", () => {
        LAST_SCROLL = performance.now();
      }, { capture: true, passive: true });
    }
  }
  disconnectedCallback() {
    SCHEME_FOLLOWERS.delete(this);
    window.removeEventListener("meridian-gm", this._gmRedraw);
    dt.prototype.disconnectedCallback.call(this);
    PIECES--;
  }
  updated(changed) {
    this._markCut();
    SCHEME_FOLLOWERS.add(this);
    const sh = ECHO_SHELL, sch = sh && sh.isConnected && sh.getAttribute("scheme");
    if (sch) {
      if (this.getAttribute("scheme") !== sch) this.setAttribute("scheme", sch);
    } else if (this.hasAttribute("scheme")) this.removeAttribute("scheme");
    if (!changed.has("hass") || !this.hass) return;
    if (this._drag) this._settle();
    overlay(this.hass);
  }
  // fade only the text that is actually cut off by the edge of its cell
  _markCut() {
    const r2 = this.shadowRoot;
    if (!r2) return;
    for (const el of r2.querySelectorAll(".tile-name, .tile-text .muted, .media-src, .player-title, .media-artist")) {
      el.classList.toggle("cut", el.scrollWidth > el.clientWidth + 1);
    }
  }
  firstUpdated() {
    this._ro = new ResizeObserver(() => this._markCut());
    this._ro.observe(this);
  }
  _openLight(id) {
    overlay(this.hass).openLight(id, this._config.name);
  }
  // the pop-ups this card carries: its own, or each pill's and reading's (status card)
  _ownPopups() {
    const c2 = this._config, m2 = {};
    const ok = (p2) => p2 && Array.isArray(p2.sections) && p2.sections.length;
    if (ok(c2.popup) && c2.entity) m2[c2.entity] = c2.popup;
    for (const x3 of [...c2.status || [], ...c2.status_air || []]) if (ok(x3.popup) && x3.entity) m2[x3.entity] = x3.popup;
    return m2;
  }
  _links() {
    return Object.fromEntries(Object.keys(this._ownPopups()).map((k2) => [k2, k2]));
  }
  _open(id) {
    const w2 = washerOf(this._config);
    if (id === w2.entity) {
      overlay(this.hass).openPopup(washerPopup(w2));
      return;
    }
    const sec2 = (this._config.status || []).find((x3) => x3.security && x3.entity === id);
    if (sec2) {
      overlay(this.hass).openPopup(securityPopup(sec2));
      return;
    }
    const p2 = this._ownPopups()[id] || (String(id).startsWith("weather.") ? weatherPopup() : null);
    if (p2) {
      overlay(this.hass).openPopup(p2);
      return;
    }
    const c2 = this._config.entity === id ? this._config : {};
    overlay(this.hass)._fallbackOpen({ entity: id, name: c2.name, icon: c2.icon });
  }
  getCardSize() {
    return 1;
  }
};
var OverlookOverlay = class extends OverlookShow {
  constructor() {
    super();
    this.setConfig({ phone: true, weather: null });
    this._names = {};
  }
  // a card's own pop-up, handed over whole
  openPopup(p2) {
    if (!p2 || !(p2.sections || []).length) return;
    fireHaptic("light");
    this._config = Object.assign({}, this._config, { popups: { card: p2 } });
    this._pop = null;
    this._pop = "card";
    this._loadHistory(p2);
  }
  connectedCallback() {
    dt.prototype.connectedCallback.call(this);
    loadFonts();
  }
  updated(changed) {
    this._zoomGraph();
    if (changed.has("hass") && this._drag) this._settle();
    this._lockPage(!!(this._pop || this._light));
  }
  // While a sheet is up the page behind it must not move. iOS hands any swipe the sheet
  // doesn't use to the document, so the dashboard scrolled under it. Pin the body where
  // it is (position: fixed at -scrollY) and put the scroll back when the sheet closes.
  _lockPage(on) {
    if (on === !!this._locked) return;
    const de = document.documentElement, b2 = document.body;
    if (on) {
      this._locked = { y: window.scrollY };
      de.style.overflow = "hidden";
      Object.assign(b2.style, { position: "fixed", top: `-${this._locked.y}px`, left: "0", right: "0" });
    } else {
      const y2 = this._locked.y;
      this._locked = null;
      de.style.overflow = "";
      Object.assign(b2.style, { position: "", top: "", left: "", right: "" });
      window.scrollTo(0, y2);
    }
  }
  disconnectedCallback() {
    this._lockPage(false);
    dt.prototype.disconnectedCallback.call(this);
  }
  openLight(id, name, room = false) {
    if (name) this._names[id] = name;
    OverlookShow.prototype._openLight.call(this, id);
    this._lightRoom = room;
  }
  // HA listens for more-info on its own root, which this layer sits outside of
  _moreInfo(entityId) {
    const ha = document.querySelector("home-assistant");
    if (ha) ha.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
  }
  render() {
    if (!this.hass || !(this._pop || this._light)) return J;
    return Z`
      <div class="screen phone overlay">
        ${this._pop ? this._popSheet() : J}
        ${this._light ? this._lightSheet() : J}
      </div>`;
  }
};
definePhone("overlay", OverlookOverlay);
var NATIVE_GRID = `
  :host {
    --ha-section-grid-row-height: 62px;
    --ha-section-grid-row-gap: 10px;
    --ha-section-grid-column-gap: 10px;
    --ha-view-sections-row-gap: 18px;
    --ha-view-sections-narrow-column-gap: 16px;
    --lovelace-background: linear-gradient(165deg, #f4f7fd 0%, #e4ecf9 100%);
  }
  @media (prefers-color-scheme: dark) {
    :host { --lovelace-background: linear-gradient(165deg, #0b0f18 0%, #121827 100%); }
  }`;
var PAGE_GROUND = `
  html { --primary-background-color: #e4ecf9 !important; background-color: #e4ecf9 !important; }
  @media (prefers-color-scheme: dark) {
    html { --primary-background-color: #121827 !important; background-color: #121827 !important; }
  }`;
function stylePage(css) {
  let s2 = document.getElementById("overlook-native-page");
  if (!css && !s2) return;
  if (s2 && s2.textContent === css) return;
  if (!css) s2.remove();
  else {
    if (!s2) {
      s2 = document.createElement("style");
      s2.id = "overlook-native-page";
      document.head.appendChild(s2);
    }
    s2.textContent = css;
  }
  const ha = document.querySelector("home-assistant");
  const ext = ha && ha.hass && ha.hass.auth && ha.hass.auth.external;
  if (ext) ext.fireMessage({ type: "theme-update" });
}
var HIDE_HEADER = `
  .header { display: none !important; }
  hui-view-container { padding-top: var(--safe-area-inset-top, 0px) !important; }`;
function styleHuiRoot(r2, css) {
  if (!r2 || !r2.shadowRoot) return;
  let s2 = r2.shadowRoot.getElementById("overlook-native");
  if (!css) {
    if (s2) s2.remove();
    return;
  }
  if (!s2) {
    s2 = document.createElement("style");
    s2.id = "overlook-native";
    r2.shadowRoot.appendChild(s2);
  }
  if (s2.textContent !== css) s2.textContent = css;
}
var OverlookEditButton = class extends dt {
  static get properties() {
    return { hass: { attribute: false }, editMode: { type: Boolean } };
  }
  static getConfigForm() {
    return { schema: [] };
  }
  static getStubConfig() {
    return {};
  }
  setConfig() {
  }
  getCardSize() {
    return 1;
  }
  getGridOptions() {
    return { columns: "full", rows: "auto" };
  }
  connectedCallback() {
    super.connectedCallback();
    this._tick = setInterval(() => this._sync(), 400);
    this._sync();
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this._tick);
    styleHuiRoot(this._root, "");
    stylePage("");
  }
  _sync() {
    const r2 = this._root && this._root.isConnected ? this._root : findHuiRoot();
    if (r2 !== this._root) {
      styleHuiRoot(this._root, "");
      this._root = r2;
    }
    const edit = !!(r2 && r2.lovelace && r2.lovelace.editMode);
    styleHuiRoot(r2, (PIECES ? NATIVE_GRID : "") + (edit ? "" : HIDE_HEADER));
    stylePage(PIECES ? PAGE_GROUND : "");
  }
  _edit() {
    const lv = this._root && this._root.lovelace;
    if (!lv || !lv.setEditMode) return;
    fireHaptic("medium");
    lv.setEditMode(true);
  }
  render() {
    if (this.editMode) {
      return Z`<div class="note"><ha-icon icon="mdi:pencil-off-outline"></ha-icon>
        Edit button: hides HA's header on this dashboard</div>`;
    }
    return Z`<button @click=${() => this._edit()}><ha-icon icon="mdi:pencil-outline"></ha-icon>Edit dashboard</button>`;
  }
  static styles = o`
    :host { display: flex; justify-content: center; padding: 4px 0 calc(env(safe-area-inset-bottom, 0px) + 8px); }
    button { display: inline-flex; align-items: center; gap: 8px; padding: 10px 18px; border: 0; border-radius: 999px;
             font: inherit; font-size: 14px; font-weight: 500; cursor: pointer; color: var(--secondary-text-color);
             background: var(--ha-card-background, var(--card-background-color));
             box-shadow: var(--ha-card-box-shadow, none); -webkit-tap-highlight-color: transparent; }
    button:active { transform: scale(0.97); }
    ha-icon { --mdc-icon-size: 18px; }
    .note { display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--secondary-text-color); padding: 10px; }
  `;
};
definePhone("edit-button", OverlookEditButton);
var RAIL_ITEMS = [
  { name: "Home", icon: "mdi:home-outline", path: "" },
  { section: "Manage" },
  { name: "Devices", icon: "mdi:devices", path: "/config/devices/dashboard" },
  { name: "Integrations", icon: "mdi:puzzle-outline", path: "/config/integrations/dashboard" },
  { name: "Settings", icon: "mdi:cog-outline", path: "/config/dashboard", badge: "updates" }
];
var RAIL_W = 236;
var RAIL_SLIM = 76;
var RAIL_MIN_SCREEN = 600;
function haMain() {
  const ha = document.querySelector("home-assistant");
  return ha && ha.shadowRoot && ha.shadowRoot.querySelector("home-assistant-main");
}
function shadowStyle(root, css) {
  if (!root) return;
  let s2 = root.getElementById("meridian-rail");
  if (!css) {
    if (s2) s2.remove();
    return;
  }
  if (!s2) {
    s2 = document.createElement("style");
    s2.id = "meridian-rail";
    root.appendChild(s2);
  }
  if (s2.textContent !== css) s2.textContent = css;
}
function styleDrawer(w2) {
  const main = haMain(), drawer = main && main.shadowRoot && main.shadowRoot.querySelector("ha-drawer");
  shadowStyle(drawer && drawer.shadowRoot, w2 ? `.sidebar-shell { display: none !important; }
    .app-content { padding-inline-start: 0 !important; }` : "");
  shadowStyle(main && main.shadowRoot, w2 ? `partial-panel-resolver { display: block; box-sizing: border-box;
    padding-inline-start: ${w2}px !important; transition: padding-inline-start var(--ha-animation-duration-normal, 0.25s) ease; }` : "");
}
var MeridianRailNav = class extends dt {
  static get properties() {
    return { hass: { attribute: false }, items: { attribute: false }, slim: { type: Boolean, reflect: true } };
  }
  _go(path) {
    fireHaptic("light");
    const here = location.pathname.split("/").slice(0, 2).join("/");
    const to = path || here;
    if (to === location.pathname && !path) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    history.pushState(null, "", to);
    window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
  }
  _badge(it2) {
    if (it2.badge !== "updates" || !this.hass) return 0;
    return Object.values(this.hass.states).filter((s2) => s2.entity_id.startsWith("update.") && s2.state === "on").length;
  }
  _toggle() {
    this.slim = !this.slim;
    try {
      localStorage.setItem("meridian-rail-slim", this.slim ? "1" : "");
    } catch (e2) {
    }
    this.dispatchEvent(new CustomEvent("rail-width"));
  }
  render() {
    const h2 = this.hass, user = h2 && h2.user ? h2.user.name : "";
    return Z`<nav aria-label="Main">
        ${(this.items || RAIL_ITEMS).map((it2) => {
      if ("section" in it2) return Z`<div class="sep"></div>${it2.section ? Z`<div class="lbl">${it2.section}</div>` : J}`;
      const n2 = this._badge(it2), on = !it2.path;
      return Z`<button class="nv ${on ? "on" : ""}" title=${it2.name} @click=${() => this._go(it2.path)}>
            <ha-icon icon=${it2.icon}></ha-icon><span class="txt">${it2.name}</span>
            ${n2 ? Z`<span class="badge" title="${n2} update${n2 === 1 ? "" : "s"} available">${n2}</span>` : J}</button>`;
    })}
      </nav>
      <div class="foot">
        ${h2 && h2.config ? Z`<div class="ver txt">Home Assistant ${h2.config.version}</div>` : J}
        <button class="user" title="Profile" @click=${() => this._go("/profile")}>
          <span class="av">${(user || "?").slice(0, 1).toUpperCase()}</span><span class="txt">${user}</span>
          <ha-icon class="chev txt" icon="mdi:chevron-right"></ha-icon></button>
        <button class="coll" @click=${() => this._toggle()}>
          <ha-icon icon="mdi:dock-left"></ha-icon><span class="txt">${this.slim ? "Expand" : "Collapse"}</span></button>
      </div>`;
  }
  static styles = o`
    :host { position: fixed; inset: 0 auto 0 0; z-index: 1; width: ${RAIL_W}px; box-sizing: border-box;
            display: flex; flex-direction: column; gap: 18px; padding: 20px 14px calc(16px + env(safe-area-inset-bottom, 0px));
            background: var(--sidebar-background-color, var(--primary-background-color));
            border-inline-end: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
            color: var(--primary-text-color); font-family: "Amazon Ember", system-ui, sans-serif; font-size: 14px;
            overflow: hidden auto; transition: width var(--ha-animation-duration-normal, 0.25s) ease; }
    :host([slim]) { width: ${RAIL_SLIM}px; }
    :host([slim]) .txt, :host([slim]) .lbl { display: none; }
    :host([slim]) .nv, :host([slim]) .user, :host([slim]) .coll { justify-content: center; padding-inline: 0; }
    :host([slim]) .badge { position: absolute; top: 2px; right: 6px; min-width: 16px; height: 16px; font-size: 10px; padding: 0 4px; }
    :host([slim]) .coll ha-icon { transform: scaleX(-1); }
    button { font: inherit; color: inherit; background: none; border: 0; cursor: pointer; text-align: start;
             -webkit-tap-highlight-color: transparent; }
    button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    ha-icon { --mdc-icon-size: 20px; flex: none; }
    nav { display: flex; flex-direction: column; gap: 4px; }
    .sep { height: 1px; background: var(--divider-color, rgba(0, 0, 0, 0.12)); margin: 8px; }
    nav > .sep:first-child { display: none; }
    .lbl { font-size: 11px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase;
           color: var(--secondary-text-color); padding: 6px 12px 2px; white-space: nowrap; }
    .nv { position: relative; display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 12px;
          font-weight: 500; white-space: nowrap; }
    .nv:hover, .user:hover, .coll:hover { background: var(--secondary-background-color, rgba(127, 127, 127, 0.12)); }
    .nv.on, .nv.on:hover { background: var(--primary-text-color); color: var(--primary-background-color); }
    .badge { margin-inline-start: auto; min-width: 20px; height: 20px; border-radius: 10px; padding: 0 6px; box-sizing: border-box;
             display: grid; place-items: center; font-size: 11px; font-weight: 700; color: #fff; background: var(--primary-color); }
    .foot { margin-top: auto; display: flex; flex-direction: column; gap: 6px; }
    .ver { font-size: 11px; color: var(--secondary-text-color); padding: 0 12px; white-space: nowrap; }
    .user { display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 12px; font-weight: 600; white-space: nowrap; }
    .av { width: 30px; height: 30px; border-radius: 50%; flex: none; display: grid; place-items: center; font-size: 13px; font-weight: 700;
          color: #fff; background: linear-gradient(135deg, #7c9bff, #a87cff); }
    .chev { margin-inline-start: auto; --mdc-icon-size: 18px; color: var(--secondary-text-color); }
    .coll { display: flex; align-items: center; gap: 10px; padding: 8px 12px; border-radius: 10px; font-size: 13px;
            color: var(--secondary-text-color); white-space: nowrap; }
    @media (prefers-reduced-motion: reduce) { :host { transition: none; } }
  `;
};
if (BUILD !== "show") define("meridian-rail-nav", MeridianRailNav);
var MeridianSidebar = class extends dt {
  static get properties() {
    return { hass: { attribute: false }, editMode: { type: Boolean } };
  }
  static getStubConfig() {
    return {};
  }
  setConfig(c2) {
    this._config = c2 || {};
    if (this._rail) this._rail.items = this._config.items;
  }
  getCardSize() {
    return 0;
  }
  getGridOptions() {
    return { columns: "full", rows: "auto" };
  }
  connectedCallback() {
    super.connectedCallback();
    this._tick = setInterval(() => this._sync(), 400);
    this._sync();
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this._tick);
    this._show(false);
  }
  updated(ch) {
    if (ch.has("hass") && this._rail) this._rail.hass = this.hass;
  }
  _sync() {
    const r2 = findHuiRoot();
    const edit = !!(r2 && r2.lovelace && r2.lovelace.editMode);
    this._show(!edit && innerWidth >= RAIL_MIN_SCREEN);
  }
  _show(on) {
    if (!on) {
      if (this._rail) {
        this._rail.remove();
        this._rail = null;
      }
      styleDrawer(0);
      return;
    }
    if (!this._rail) {
      const rail = document.createElement("meridian-rail-nav");
      try {
        rail.slim = localStorage.getItem("meridian-rail-slim") === "1";
      } catch (e2) {
      }
      rail.items = this._config && this._config.items;
      rail.hass = this.hass;
      rail.addEventListener("rail-width", () => this._width());
      document.body.appendChild(rail);
      this._rail = rail;
      loadFonts(this.hass);
    }
    this._width();
  }
  _width() {
    const w2 = this._rail && this._rail.slim ? RAIL_SLIM : RAIL_W;
    styleDrawer(w2);
  }
  render() {
    if (!this.editMode) return J;
    return Z`<div class="note"><ha-icon icon="mdi:dock-left"></ha-icon>
      Sidebar: replaces HA's sidebar on this dashboard (HA's comes back while editing)</div>`;
  }
  static styles = o`
    :host { display: block; }
    .note { display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--secondary-text-color); padding: 10px; }
    ha-icon { --mdc-icon-size: 18px; }
  `;
};
definePhone("sidebar", MeridianSidebar);
var TILE_KINDS = [
  ["light", "Light"],
  ["switch", "Switch"],
  ["media", "Speaker / TV"],
  ["climate", "Heat pump"],
  ["plant", "Plant"],
  ["sensor", "Reading"],
  ["scene", "Scene / script"]
];
var OverlookTile = class extends OverlookPiece {
  static getConfigForm() {
    return {
      schema: [
        { name: "entity", required: true, selector: { entity: {} } },
        { type: "grid", name: "", schema: [
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} }, context: { icon_entity: "entity" } }
        ] },
        { name: "kind", selector: { select: { mode: "dropdown", options: TILE_KINDS.map(([value, label]) => ({ value, label })) } } },
        { name: "size", selector: { select: { mode: "dropdown", options: [{ value: "1x", label: "1x (one row)" }, { value: "2x", label: "2x (two rows high)" }] } } }
      ],
      computeLabel: (s2) => ({ entity: "Entity", name: "Name", icon: "Icon", kind: "Show as (blank = from the entity)", size: "Size" })[s2.name],
      computeHelper: (s2) => s2.name === "size" ? "Lights, switches, plants, readings and scenes. Speakers and the heat pump keep their own size." : void 0
    };
  }
  static getStubConfig(hass) {
    const id = Object.keys(hass.states).find((e2) => e2.startsWith("light.")) || Object.keys(hass.states)[0];
    return { entity: id };
  }
  _kind() {
    const c2 = this._config, e2 = this._st(c2.entity);
    if (c2.kind) return c2.kind;
    const dom = (c2.entity || "").split(".")[0];
    if (dom === "sensor" && e2 && e2.attributes.device_class === "moisture") return "plant";
    return DOMAIN_TYPE[dom] || "sensor";
  }
  _item() {
    const c2 = this._config, e2 = this._st(c2.entity);
    return {
      entity: c2.entity,
      name: c2.name || e2 && e2.attributes.friendly_name || c2.entity,
      icon: c2.icon || e2 && (e2.attributes.icon || CLASS_ICON[e2.attributes.device_class]) || TYPE_ICON[this._kind()]
    };
  }
  // the design's sizes: a tile is one 62px row, a player two, the heat pump the full width
  getGridOptions() {
    switch (this._kind()) {
      case "climate":
        return this._config.size === "2x" ? { columns: 6, rows: 2, min_columns: 3, min_rows: 2 } : { columns: 12, rows: "auto", min_columns: 12 };
      case "media":
        return { columns: 6, rows: 2, min_columns: 6, min_rows: 2 };
      default:
        return this._config.size === "2x" ? { columns: 6, rows: 2, min_columns: 3, min_rows: 2 } : { columns: 6, rows: 1, min_columns: 3, min_rows: 1 };
    }
  }
  // the heat pump as a square tile like a light's: tap opens the controls (and the pop-up's
  // own sections below them), the icon turns it on and off
  _climateTile(x3) {
    const e2 = this._st(x3.entity), a2 = e2.attributes, on = !["off", "unavailable", "unknown"].includes(e2.state);
    const cap2 = (s2) => String(s2 || "").replace(/_/g, " ").replace(/^./, (m2) => m2.toUpperCase());
    const now = a2.current_temperature != null ? `${Number(a2.current_temperature).toFixed(1)}\xB0 now` : "";
    const sub = on ? [
      cap2(a2.hvac_action && a2.hvac_action !== "idle" ? a2.hvac_action : e2.state),
      a2.temperature != null ? `${a2.temperature}\xB0` : "",
      now
    ].filter(Boolean).join(" \xB7 ") : [e2.state === "unavailable" ? "Unavailable" : "Off", now].filter(Boolean).join(" \xB7 ");
    const own = this._config.popup || {};
    const open = () => overlay(this.hass).openPopup({
      title: own.title || x3.name,
      icon: own.icon || x3.icon,
      ...own,
      sections: [{ type: "thermostat", entity: x3.entity }, ...own.sections || []]
    });
    const toggle2 = () => this._call("climate", on ? "turn_off" : "turn_on", { entity_id: x3.entity });
    return Z`
      <button class="card tile ${on ? "on" : ""}" @click=${open}>
        <span class="tile-ico tap" role="button" title=${on ? "Turn off" : "Turn on"}
              @click=${(ev) => {
      ev.stopPropagation();
      fireHaptic("light");
      toggle2();
    }}><ha-icon icon=${x3.icon}></ha-icon></span>
        <span class="tile-text"><span class="tile-name">${x3.name}</span><span class="muted">${sub}</span></span>
      </button>`;
  }
  render() {
    if (!this.hass || !this._config) return J;
    const x3 = this._item();
    if (!this._st(x3.entity)) {
      return Z`<div class="phone piece"><div class="card missing"><ha-icon icon="mdi:help-circle-outline"></ha-icon>
        ${x3.entity || "Pick an entity"} isn't there</div></div>`;
    }
    let body;
    switch (this._kind()) {
      case "climate":
        body = this._config.size === "2x" ? this._climateTile(x3) : Z`<div class="card ph-hp">${this._thermostat(x3.entity)}</div>`;
        break;
      case "media":
        body = this._player(x3);
        break;
      case "plant":
        body = this._plantTile(x3);
        break;
      case "switch":
        body = this._switchTile(x3);
        break;
      case "sensor":
        body = this._sensorTile(x3, this._config.size === "2x");
        break;
      case "scene":
        body = this._sceneBtn(x3, true);
        break;
      default:
        body = this._lightTile(x3);
    }
    const x22 = this._config.size === "2x" && this._kind() !== "media";
    return Z`<div class="phone piece"><div class="ph-grid one ${x22 ? "x2" : ""}">${body}</div></div>`;
  }
};
definePhone("tile", OverlookTile);
var OverlookHeading = class extends OverlookPiece {
  static getConfigForm() {
    return {
      schema: [
        { type: "grid", name: "", schema: [
          { name: "name", required: true, selector: { text: {} } },
          { name: "icon", selector: { icon: {} } }
        ] },
        { name: "group", selector: { entity: { domain: "light" } } }
      ],
      computeLabel: (s2) => ({ name: "Name", icon: "Icon", group: "All-lights button (a light group)" })[s2.name]
    };
  }
  static getStubConfig() {
    return { name: "Room", icon: "mdi:sofa" };
  }
  getGridOptions() {
    return { columns: "full", rows: "auto" };
  }
  render() {
    if (!this.hass || !this._config) return J;
    const c2 = this._config, g2 = this._st(c2.group), lit = g2 && g2.state === "on";
    const h2 = this._tapHold(
      `room:${c2.group}`,
      () => this._call("light", lit ? "turn_off" : "turn_on", { entity_id: c2.group }),
      () => overlay(this.hass).openLight(c2.group, c2.name, true)
    );
    return Z`
      <div class="phone piece"><div class="ph-sec">
        <ha-icon icon=${c2.icon || "mdi:door"}></ha-icon><span>${c2.name}</span>
        ${g2 ? Z`<button class="ph-group ${lit ? "on" : ""}" title="All lights"
            @pointerdown=${h2.down} @pointermove=${h2.move} @pointerup=${h2.up} @pointerleave=${h2.up} @pointercancel=${h2.up}
            @click=${h2.click}>
            <ha-icon icon="mdi:lightbulb-group"></ha-icon></button>` : J}
      </div></div>`;
  }
};
definePhone("heading", OverlookHeading);
var OverlookScenes = class extends OverlookPiece {
  static getConfigForm() {
    return {
      schema: [{ name: "scenes", selector: { object: { multiple: true, label_field: "name", description_field: "entity", fields: {
        entity: { label: "Scene, script or switch", required: true, selector: { entity: {} } },
        name: { label: "Name", selector: { text: {} } },
        icon: { label: "Icon", selector: { icon: {} } }
      } } } }],
      computeLabel: () => "Scenes"
    };
  }
  static getStubConfig(hass) {
    return { scenes: Object.keys(hass.states).filter((e2) => e2.startsWith("scene.")).slice(0, 4).map((entity) => ({ entity })) };
  }
  getGridOptions() {
    return { columns: "full", rows: "auto" };
  }
  render() {
    if (!this.hass || !this._config) return J;
    const items = (this._config.scenes || []).map((x3) => {
      const c2 = typeof x3 === "string" ? { entity: x3 } : x3, e2 = this._st(c2.entity);
      return {
        ...c2,
        name: c2.name || e2 && e2.attributes.friendly_name || c2.entity,
        icon: c2.icon || e2 && e2.attributes.icon || DOMAIN_ICON[(c2.entity || "").split(".")[0]] || "mdi:palette"
      };
    });
    return Z`<div class="phone piece"><div class="fav-scenes">${items.map((x3) => this._miniScene(x3))}</div></div>`;
  }
};
definePhone("scenes", OverlookScenes);
var OverlookStatus = class extends OverlookPiece {
  static getConfigForm() {
    return {
      schema: [
        { name: "status", selector: { object: {} } },
        { name: "status_air", selector: { object: {} } }
      ],
      computeLabel: (s2) => ({
        status: "Pills (people always; the rest only while on)",
        status_air: "Readings (each with its sources)"
      })[s2.name]
    };
  }
  static getStubConfig() {
    return { status: [], status_air: [] };
  }
  getGridOptions() {
    return { columns: "full", rows: "auto" };
  }
  connectedCallback() {
    super.connectedCallback();
    this._soundChanged = () => this.requestUpdate("_config");
    pillSound.addEventListener("change", this._soundChanged);
  }
  disconnectedCallback() {
    pillSound.removeEventListener("change", this._soundChanged);
    super.disconnectedCallback();
  }
  render() {
    if (!this.hass || !this._config) return J;
    return Z`<div class="phone piece">${this._status()}</div>`;
  }
};
definePhone("status", OverlookStatus);
var FAV_DOMAINS = /* @__PURE__ */ new Set(["light", "switch", "fan", "input_boolean", "script", "scene", "media_player", "climate"]);
var FAV_EVERY = 10 * 60 * 1e3;
var OverlookFavourites = class extends OverlookPiece {
  static getConfigForm() {
    return {
      schema: [
        { name: "count", selector: { number: { min: 4, max: 16, step: 4, mode: "box" } } },
        { name: "pinned", selector: { entity: { multiple: true, filter: [...FAV_DOMAINS].map((domain) => ({ domain })) } } },
        { name: "hidden", selector: { entity: { multiple: true } } }
      ],
      computeLabel: (s2) => ({ count: "How many tiles", pinned: "Always show", hidden: "Never show" })[s2.name],
      computeHelper: (s2) => s2.name === "count" ? "Home Assistant picks them from what you use most at this time of day. Things that are on go first." : void 0
    };
  }
  static getStubConfig() {
    return { count: 8 };
  }
  getGridOptions() {
    return { columns: "full", rows: "auto" };
  }
  setConfig(config) {
    super.setConfig(config);
    if (this._predicted) this._order = this._rank();
  }
  connectedCallback() {
    super.connectedCallback();
    this._timer = setInterval(() => this._fetch(), FAV_EVERY);
    if (this.hass) this._fetch();
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this._timer);
  }
  updated(changed) {
    super.updated(changed);
    if (changed.has("hass") && this.hass && !this._asked) this._fetch();
  }
  async _fetch() {
    if (!this.hass) return;
    this._asked = true;
    try {
      const r2 = await this.hass.callWS({ type: "usage_prediction/common_control" });
      this._predicted = r2 && r2.entities || [];
      this._err = null;
    } catch (e2) {
      this._predicted = this._predicted || [];
      this._err = e2 && e2.code === "unknown_command" ? "old" : "fail";
    }
    this._order = this._rank();
    this.requestUpdate();
  }
  _isOn(id) {
    const e2 = this._st(id);
    if (!e2) return false;
    const dom = id.split(".")[0];
    if (dom === "media_player") return e2.state === "playing";
    if (dom === "climate") return !["off", "unavailable", "unknown"].includes(e2.state);
    return e2.state === "on";
  }
  _rank() {
    const c2 = this._config, hide = new Set(c2.hidden || []), seen = /* @__PURE__ */ new Set();
    const reg = this.hass.entities || {};
    const plain2 = (id) => !(reg[id] && (reg[id].hidden || reg[id].entity_category));
    const ok = (id) => id && !hide.has(id) && !seen.has(id) && FAV_DOMAINS.has(id.split(".")[0]) && this._st(id) && plain2(id);
    const pinned = (c2.pinned || []).filter((id) => ok(id) && seen.add(id));
    const rest = (this._predicted || []).filter((id) => ok(id) && seen.add(id));
    const list = [...pinned, ...rest].slice(0, Math.max(pinned.length, c2.count || 8));
    const lit = Object.keys(this.hass.states).filter((id) => ["light", "climate"].includes(id.split(".")[0]) && ok(id) && this._isOn(id));
    while (list.length % 4 && lit.length) {
      const id = lit.shift();
      seen.add(id);
      list.push(id);
    }
    return [...list.filter((id) => this._isOn(id)), ...list.filter((id) => !this._isOn(id))];
  }
  // a favourite's pop-up is the one its own tile carries elsewhere on this dashboard
  _ownPopups() {
    const m2 = {};
    const root = findHuiRoot();
    const walk = (o2) => {
      if (Array.isArray(o2)) {
        o2.forEach(walk);
        return;
      }
      if (!o2 || typeof o2 !== "object") return;
      if (o2.entity && o2.popup && Array.isArray(o2.popup.sections) && o2.popup.sections.length && !m2[o2.entity]) m2[o2.entity] = o2.popup;
      for (const k2 of ["views", "sections", "cards", "status", "status_air"]) if (o2[k2]) walk(o2[k2]);
    };
    walk(root && root.lovelace && root.lovelace.config);
    return m2;
  }
  // the Scenes row's square: tap is the quick control, hold opens it (light sheet, pop-up, or HA's dialog)
  _favSquare(id) {
    const e2 = this._st(id);
    if (!e2) return J;
    const dom = id.split(".")[0], type = DOMAIN_TYPE[dom];
    const name = e2.attributes.friendly_name || id;
    const icon2 = e2.attributes.icon || CLASS_ICON[e2.attributes.device_class] || DOMAIN_ICON[dom];
    const tap = () => {
      if (type === "media") return this._call("media_player", e2.state === "off" ? "turn_on" : "media_play_pause", { entity_id: id });
      if (type === "climate") return this._call("climate", this._isOn(id) ? "turn_off" : "turn_on", { entity_id: id });
      if (dom === "script" || dom === "scene") return this._call(dom, "turn_on", { entity_id: id });
      return this._call("homeassistant", "toggle", { entity_id: id });
    };
    const hold = () => type === "light" ? this._openLight(id) : this._open(id);
    const { down, move, up, click } = this._tapHold(id, tap, hold);
    return Z`
      <button class="mini-scene fav-sq ${this._isOn(id) ? "lit" : ""}" title=${name}
              @pointerdown=${down} @pointermove=${move} @pointerup=${up} @pointerleave=${up} @pointercancel=${up}
              @click=${click}>
        <ha-icon icon=${icon2}></ha-icon>
        <span class="ms-name">${name}</span></button>`;
  }
  render() {
    if (!this.hass || !this._config) return J;
    if (!this._order) return Z`<div class="phone piece"><div class="fav-grid"></div></div>`;
    if (!this._order.length) {
      const why = this._err === "old" ? "Favourites need Home Assistant 2025.10 or later." : this._err ? "Couldn't ask Home Assistant for your favourites." : "Nothing yet. Home Assistant learns your favourites as you use your dashboards.";
      return Z`<div class="phone piece"><div class="card missing"><ha-icon icon="mdi:star-outline"></ha-icon>${why}</div></div>`;
    }
    return Z`<div class="phone piece"><div class="fav-grid">${this._order.map((id) => this._favSquare(id))}</div></div>`;
  }
};
definePhone("favourites", OverlookFavourites);
var edFire = (el, type, detail) => el.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));
async function loadHaForm() {
  if (customElements.get("ha-form") && customElements.get("ha-expansion-panel")) return;
  try {
    const helpers = await window.loadCardHelpers();
    const card = await helpers.createCardElement({ type: "tile", entity: "sun.sun" });
    if (card.constructor.getConfigElement) await card.constructor.getConfigElement();
  } catch (e2) {
    console.warn("overlook: editor parts", e2);
  }
  await customElements.whenDefined("ha-form");
}
var toRgb = (h2) => {
  const m2 = /^#?([0-9a-f]{6})$/i.exec(h2 || "");
  if (!m2) return h2;
  const n2 = parseInt(m2[1], 16);
  return [n2 >> 16, n2 >> 8 & 255, n2 & 255];
};
var toHex = (a2) => Array.isArray(a2) ? "#" + a2.map((v2) => Number(v2).toString(16).padStart(2, "0")).join("") : a2;
var recolour = (v2, f2) => Array.isArray(v2) ? v2.map((x3) => recolour(x3, f2)) : v2 && typeof v2 === "object" ? Object.fromEntries(Object.entries(v2).map(([k2, x3]) => [k2, k2 === "color" ? f2(x3) : recolour(x3, f2)])) : v2;
var tidy = (o2) => Object.fromEntries(Object.entries(o2).filter(([, v2]) => v2 !== void 0 && v2 !== "" && v2 !== null && !(Array.isArray(v2) && !v2.length)));
var ED_LABELS = {
  entity: "Entity",
  name: "Name",
  icon: "Icon",
  title: "Heading",
  items: "Tiles",
  wide: "Full width",
  attr: "Show an attribute instead (e.g. current_temperature)",
  unit: "Unit",
  when: "Only while",
  state: "State",
  color: "Colour",
  hours: "Hours shown",
  series: "Lines",
  average: "One line: the average of all",
  valid_min: "Ignore readings below",
  valid_max: "Ignore readings above",
  options: "Options",
  value: "Value",
  compact: "Small buttons",
  choose: "What to choose",
  sources: "Sensors it covers (low\u2013high)",
  tone: "Colour",
  person: "Person (always shown, home or away)",
  toggle: "Tap toggles it (no pop-up)",
  show_when: "Shown while the state is (blank = on)"
};
var edLabel = (s2) => ED_LABELS[s2.name] || s2.name;
var TILE_FIELDS = {
  entity: { label: "Entity", required: true, selector: { entity: {} } },
  name: { label: "Name", selector: { text: {} } },
  icon: { label: "Icon", selector: { icon: {} } },
  wide: { label: "Full width", selector: { boolean: {} } },
  attr: { label: "Attribute instead of state", selector: { text: {} } },
  unit: { label: "Unit (with an attribute)", selector: { text: {} } },
  when: { label: "Only while", selector: { object: { fields: {
    entity: { label: "Entity", selector: { entity: {} } },
    state: { label: "is", selector: { text: {} } }
  } } } }
};
var SERIES_FIELDS = {
  entity: { label: "Entity", required: true, selector: { entity: {} } },
  name: { label: "Name", selector: { text: {} } },
  color: { label: "Colour", selector: { color_rgb: {} } },
  attr: { label: "Attribute instead of state", selector: { text: {} } }
};
var CHOOSE = [
  ["source", "Source / app"],
  ["sound_mode", "Sound mode"],
  ["fan_mode", "Fan speed"],
  ["swing_mode", "Swing"],
  ["preset_mode", "Preset"]
];
var chooseList = (attr) => ({ source: "source_list", sound_mode: "sound_mode_list" })[attr] || `${attr}s`;
var chooseService = (entity, attr) => {
  const dom = (entity || "").split(".")[0] || "media_player";
  return attr === "source" || attr === "sound_mode" ? `${dom}.select_${attr}` : `${dom}.set_${attr}`;
};
var SECTION_KINDS = [
  ["player", "Player", "mdi:play-circle-outline"],
  ["tiles", "Tiles", "mdi:view-grid-outline"],
  ["choices", "Choices", "mdi:format-list-bulleted-square"],
  ["graph", "Graph", "mdi:chart-line"],
  ["multigraph", "Graph of several", "mdi:chart-multiline"]
];
var SECTION_SCHEMA = {
  player: [{ name: "entity", required: true, selector: { entity: { domain: "media_player" } } }],
  tiles: [
    { name: "title", selector: { text: {} } },
    { name: "items", selector: { object: { multiple: true, label_field: "name", description_field: "entity", fields: TILE_FIELDS } } }
  ],
  choices: [
    { name: "title", selector: { text: {} } },
    { type: "grid", name: "", schema: [
      { name: "entity", required: true, selector: { entity: {} } },
      { name: "choose", required: true, selector: { select: {
        mode: "dropdown",
        options: CHOOSE.map(([value, label]) => ({ value, label }))
      } } }
    ] },
    { name: "compact", selector: { boolean: {} } },
    { name: "options", selector: { object: { multiple: true, label_field: "name", description_field: "value", fields: {
      value: { label: "Value (as the entity names it)", required: true, selector: { text: {} } },
      name: { label: "Name", selector: { text: {} } },
      icon: { label: "Icon", selector: { icon: {} } }
    } } } }
  ],
  graph: [
    { name: "title", selector: { text: {} } },
    { name: "entity", required: true, selector: { entity: {} } },
    { type: "grid", name: "", schema: [{ name: "name", selector: { text: {} } }, { name: "color", selector: { color_rgb: {} } }] },
    { name: "hours", selector: { number: { min: 1, max: 720, mode: "box", unit_of_measurement: "h" } } }
  ],
  multigraph: [
    { name: "title", selector: { text: {} } },
    { type: "grid", name: "", schema: [
      { name: "name", selector: { text: {} } },
      { name: "hours", selector: { number: { min: 1, max: 720, mode: "box", unit_of_measurement: "h" } } },
      { name: "unit", selector: { text: {} } },
      { name: "color", selector: { color_rgb: {} } },
      { name: "valid_min", selector: { number: { mode: "box" } } },
      { name: "valid_max", selector: { number: { mode: "box" } } }
    ] },
    { name: "average", selector: { boolean: {} } },
    { name: "series", selector: { object: { multiple: true, label_field: "name", description_field: "entity", fields: SERIES_FIELDS } } }
  ]
};
function sectionToForm(s2) {
  const d2 = recolour({ ...s2 }, toRgb);
  if (s2.type === "choices") {
    d2.choose = s2.attr;
    d2.options = (s2.options || []).map((o2) => Array.isArray(o2) ? tidy({ value: o2[0], name: o2[1], icon: o2[2] }) : o2);
  }
  if (s2.valid) {
    d2.valid_min = s2.valid[0];
    d2.valid_max = s2.valid[1];
  }
  delete d2.valid;
  delete d2.attr;
  delete d2.service;
  delete d2.field;
  delete d2.type;
  if (s2.type !== "choices") {
    if (s2.attr) d2.attr = s2.attr;
  }
  return d2;
}
function sectionFromForm(type, d2) {
  const s2 = recolour({ type, ...d2 }, toHex);
  if (type === "choices") {
    const attr = d2.choose || "source";
    Object.assign(s2, { attr, field: attr, service: chooseService(d2.entity, attr) });
    delete s2.choose;
  }
  if (d2.valid_min != null || d2.valid_max != null) s2.valid = [d2.valid_min ?? -1e9, d2.valid_max ?? 1e9];
  delete s2.valid_min;
  delete s2.valid_max;
  return tidy(s2);
}
var sectionHeader = (s2, hass) => {
  const kind = SECTION_KINDS.find((k2) => k2[0] === s2.type) || SECTION_KINDS[1];
  const e2 = s2.entity && hass && hass.states[s2.entity];
  const what = s2.title || s2.name || e2 && e2.attributes.friendly_name || s2.entity || (s2.items ? `${s2.items.length} tile${s2.items.length === 1 ? "" : "s"}` : "");
  return { label: kind[1], icon: kind[2], what };
};
var edList = (get, head, body, onChange) => {
  const items = get();
  const move = (i2, d2) => {
    const a2 = [...get()], j2 = i2 + d2;
    if (j2 < 0 || j2 >= a2.length) return;
    [a2[i2], a2[j2]] = [a2[j2], a2[i2]];
    onChange(a2);
  };
  const stop = (f2) => (ev) => {
    ev.stopPropagation();
    ev.preventDefault();
    f2();
  };
  return Z`<div class="ed-list">${items.map((x3, i2) => {
    const h2 = head(x3);
    return Z`
      <ha-expansion-panel outlined .header=${h2.label} .secondary=${h2.what || ""}>
        <ha-icon slot="leading-icon" icon=${h2.icon}></ha-icon>
        <div slot="icons" class="ed-icons">
          <button class="ed-ib" title="Move up" ?disabled=${i2 === 0} @click=${stop(() => move(i2, -1))}><ha-icon icon="mdi:arrow-up"></ha-icon></button>
          <button class="ed-ib" title="Move down" ?disabled=${i2 === items.length - 1} @click=${stop(() => move(i2, 1))}><ha-icon icon="mdi:arrow-down"></ha-icon></button>
          <button class="ed-ib" title="Remove" @click=${stop(() => onChange(get().filter((_2, k2) => k2 !== i2)))}><ha-icon icon="mdi:delete-outline"></ha-icon></button>
        </div>
        <div class="ed-body">${body(x3, (y2) => onChange(get().map((z2, k2) => k2 === i2 ? y2 : z2)))}</div>
      </ha-expansion-panel>`;
  })}</div>`;
};
var ED_STYLES = o`
  :host { display: block; }
  .ed-group { margin-top: 24px; }
  .ed-group > h3 { display: flex; align-items: center; gap: 8px; margin: 0 0 4px; font-size: 16px; font-weight: 500; }
  .ed-group > p { margin: 0 0 12px; color: var(--secondary-text-color); font-size: 13px; line-height: 1.4; }
  .ed-list { display: flex; flex-direction: column; gap: 8px; }
  ha-expansion-panel { --expansion-panel-summary-padding: 0 8px; --expansion-panel-content-padding: 0; }
  ha-expansion-panel ha-icon[slot="leading-icon"] { color: var(--secondary-text-color); margin-inline-end: 8px; }
  .ed-icons { display: flex; }
  .ed-ib { display: grid; place-items: center; width: 36px; height: 36px; padding: 0; border: 0; border-radius: 50%;
           background: none; color: var(--secondary-text-color); cursor: pointer; }
  .ed-ib:hover { background: var(--secondary-background-color); }
  .ed-ib[disabled] { opacity: 0.3; cursor: default; background: none; }
  .ed-ib ha-icon { --mdc-icon-size: 20px; }
  .ed-body { padding: 12px; display: flex; flex-direction: column; gap: 12px; }
  .ed-add { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
  .ed-chip { display: inline-flex; align-items: center; gap: 6px; padding: 0 14px; height: 36px; border-radius: 18px;
             border: 1px solid var(--divider-color); background: none; color: var(--primary-color); font: inherit;
             font-size: 14px; font-weight: 500; cursor: pointer; }
  .ed-chip:hover { background: var(--secondary-background-color); }
  .ed-chip ha-icon { --mdc-icon-size: 18px; }
  .ed-chip.quiet { color: var(--secondary-text-color); }
  .ed-row { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
`;
var OverlookPopupEditor = class extends dt {
  static get properties() {
    return { hass: { attribute: false }, value: { attribute: false }, label: {} };
  }
  static styles = ED_STYLES;
  // its own event name: HA's forms inside fire value-changed too, and those bubble out of
  // this element's shadow root looking just like it (a section's fields once replaced a pop-up)
  _set(v2) {
    this.value = v2;
    edFire(this, "popup-changed", { value: v2 });
  }
  constructor() {
    super();
    this.addEventListener("value-changed", (ev) => ev.stopPropagation());
  }
  _fill(s2, put) {
    const e2 = this.hass.states[s2.entity], attr = s2.attr || "source";
    const list = e2 && e2.attributes[chooseList(attr)];
    if (!Array.isArray(list)) return;
    const old = Object.fromEntries((s2.options || []).map((o2) => Array.isArray(o2) ? [o2[0], { value: o2[0], name: o2[1], icon: o2[2] }] : [o2.value, o2]));
    put({ ...s2, options: list.map((v2) => old[v2] || { value: v2 }) });
  }
  render() {
    const p2 = this.value;
    if (!p2) {
      return Z`<div class="ed-group"><h3><ha-icon icon="mdi:card-text-outline"></ha-icon>Pop-up</h3>
        <p>${this.label || "Without one, a tap opens HA's own details for the entity."}</p>
        <div class="ed-add"><button class="ed-chip" @click=${() => this._set({ title: "", icon: "", sections: [] })}>
          <ha-icon icon="mdi:plus"></ha-icon>Add a pop-up</button></div></div>`;
    }
    const sections = p2.sections || [];
    const putSections = (a2) => this._set({ ...this.value, sections: a2 });
    return Z`
      <div class="ed-group">
        <div class="ed-row"><h3><ha-icon icon="mdi:card-text-outline"></ha-icon>Pop-up</h3>
          <button class="ed-chip quiet" @click=${() => this._set(void 0)}><ha-icon icon="mdi:close"></ha-icon>Remove pop-up</button></div>
        <ha-form .hass=${this.hass} .data=${{ title: p2.title, icon: p2.icon }} .computeLabel=${(s2) => ({ title: "Pop-up title", icon: "Pop-up icon" })[s2.name]}
          .schema=${[{ type: "grid", name: "", schema: [{ name: "title", selector: { text: {} } }, { name: "icon", selector: { icon: {} } }] }]}
          @value-changed=${(ev) => this._set(tidy({ ...this.value, title: ev.detail.value.title, icon: ev.detail.value.icon }))}></ha-form>
        <p style="margin-top:16px">Sections, top to bottom</p>
        ${edList(() => this.value && this.value.sections || [], (s2) => sectionHeader(s2, this.hass), (s2, put) => Z`
          <ha-form .hass=${this.hass} .data=${sectionToForm(s2)} .schema=${SECTION_SCHEMA[s2.type] || SECTION_SCHEMA.tiles}
            .computeLabel=${edLabel} @value-changed=${(ev) => put(sectionFromForm(s2.type || "tiles", ev.detail.value))}></ha-form>
          ${s2.type === "choices" ? Z`<div><button class="ed-chip" @click=${() => this._fill(s2, put)}>
            <ha-icon icon="mdi:auto-fix"></ha-icon>Fill options from the entity</button></div>` : J}`, putSections)}
        <div class="ed-add">${SECTION_KINDS.map(([type, label, icon2]) => Z`
          <button class="ed-chip" @click=${() => putSections([...sections, type === "tiles" ? { type, items: [] } : { type }])}>
            <ha-icon icon=${icon2}></ha-icon>${label}</button>`)}</div>
      </div>`;
  }
};
definePhone("popup-editor", OverlookPopupEditor);
var OverlookEditorBase = class extends dt {
  static get properties() {
    return { hass: { attribute: false }, _config: { state: true }, _ready: { state: true } };
  }
  static styles = ED_STYLES;
  setConfig(c2) {
    this._config = c2;
  }
  connectedCallback() {
    super.connectedCallback();
    loadHaForm().then(() => {
      this._ready = true;
    });
  }
  _patch(p2) {
    const c2 = { ...this._config };
    for (const [k2, v2] of Object.entries(p2)) {
      if (v2 === void 0 || v2 === "" || v2 === null) delete c2[k2];
      else c2[k2] = v2;
    }
    this._config = c2;
    edFire(this, "config-changed", { config: c2 });
  }
};
var OverlookTileEditor = class extends OverlookEditorBase {
  render() {
    if (!this._ready || !this.hass || !this._config) return J;
    const form = OverlookTile.getConfigForm();
    const { popup, ...rest } = this._config;
    return Z`
      <ha-form .hass=${this.hass} .data=${rest} .schema=${form.schema} .computeLabel=${form.computeLabel}
        @value-changed=${(ev) => this._patch({ ...ev.detail.value, type: this._config.type })}></ha-form>
      <meridian-popup-editor .hass=${this.hass} .value=${popup}
        @popup-changed=${(ev) => this._patch({ popup: ev.detail.value })}></meridian-popup-editor>`;
  }
};
definePhone("tile-editor", OverlookTileEditor);
var PILL_SCHEMA = [
  { name: "entity", required: true, selector: { entity: {} } },
  { type: "grid", name: "", schema: [{ name: "name", selector: { text: {} } }, { name: "icon", selector: { icon: {} } }] },
  { name: "tone", selector: { select: { mode: "dropdown", options: [
    { value: "warn", label: "Amber (warning)" },
    { value: "bad", label: "Red (problem)" },
    { value: "cool", label: "Blue" },
    { value: "accent", label: "Accent" }
  ] } } },
  { name: "show_when", selector: { text: {} } },
  { name: "person", selector: { boolean: {} } },
  { name: "toggle", selector: { boolean: {} } }
];
var READING_SCHEMA = [
  { name: "entity", required: true, selector: { entity: { domain: "sensor" } } },
  { type: "grid", name: "", schema: [
    { name: "name", selector: { text: {} } },
    { name: "icon", selector: { icon: {} } },
    { name: "unit", selector: { text: {} } },
    { name: "color", selector: { color_rgb: {} } }
  ] },
  { name: "sources", selector: { object: { multiple: true, label_field: "entity", fields: {
    entity: { label: "Entity", required: true, selector: { entity: {} } },
    attr: { label: "Attribute instead of state", selector: { text: {} } }
  } } } }
];
var OverlookStatusEditor = class extends OverlookEditorBase {
  _items(key, schema, blank, toForm, fromForm, help) {
    return edList(
      () => this._config[key] || [],
      (x3) => {
        const e2 = this.hass.states[x3.entity];
        return {
          label: x3.name || e2 && e2.attributes.friendly_name || x3.entity || "New",
          what: x3.entity,
          icon: x3.icon || (x3.person ? "mdi:account" : key === "status_air" ? "mdi:thermometer" : "mdi:alert-circle-outline")
        };
      },
      (x3, put) => Z`
      <ha-form .hass=${this.hass} .data=${toForm(x3)} .schema=${schema} .computeLabel=${edLabel}
        @value-changed=${(ev) => put(tidy({ ...fromForm(ev.detail.value), popup: x3.popup }))}></ha-form>
      <meridian-popup-editor .hass=${this.hass} .value=${x3.popup} .label=${help}
        @popup-changed=${(ev) => put(tidy({ ...x3, popup: ev.detail.value }))}></meridian-popup-editor>`,
      (a2) => this._patch({ [key]: a2.length ? a2 : void 0 })
    );
  }
  render() {
    if (!this._ready || !this.hass || !this._config) return J;
    const pillTo = (x3) => {
      const { popup, when, ...d2 } = x3;
      return { ...d2, show_when: when };
    };
    const pillFrom = (d2) => {
      const { show_when, ...x3 } = d2;
      return tidy({ ...x3, when: show_when });
    };
    const readTo = (x3) => {
      const { popup, ...d2 } = x3;
      return recolour(d2, toRgb);
    };
    const readFrom = (d2) => tidy(recolour(d2, toHex));
    return Z`
      <div class="ed-group" style="margin-top:0"><h3><ha-icon icon="mdi:account-multiple"></ha-icon>People and alerts</h3>
        <p>People always show. Anything else shows only while it's on.</p>
        ${this._items("status", PILL_SCHEMA, {}, pillTo, pillFrom)}
        <div class="ed-add"><button class="ed-chip" @click=${() => this._patch({ status: [...this._config.status || [], { entity: "" }] })}>
          <ha-icon icon="mdi:plus"></ha-icon>Add a pill</button></div></div>
      <div class="ed-group"><h3><ha-icon icon="mdi:thermometer"></ha-icon>Readings</h3>
        <p>Each shows the lowest and highest of its sensors.</p>
        ${this._items("status_air", READING_SCHEMA, {}, readTo, readFrom)}
        <div class="ed-add"><button class="ed-chip" @click=${() => this._patch({ status_air: [...this._config.status_air || [], { entity: "" }] })}>
          <ha-icon icon="mdi:plus"></ha-icon>Add a reading</button></div></div>`;
  }
};
definePhone("status-editor", OverlookStatusEditor);
OverlookTile.getConfigElement = () => document.createElement("meridian-tile-editor");
OverlookStatus.getConfigElement = () => document.createElement("meridian-status-editor");
var defineEcho = (name, cls) => {
  if (BUILD !== "show") define(`meridian-${name}`, cls);
};
function lovelaceConfig() {
  const r2 = findHuiRoot();
  return r2 && r2.lovelace && r2.lovelace.config;
}
function allCards(cfg) {
  const out = [];
  for (const v2 of cfg && cfg.views || []) {
    for (const c2 of v2.cards || []) out.push(c2);
    for (const s2 of v2.sections || []) for (const c2 of s2.cards || []) out.push(c2);
  }
  return out;
}
var ownKeys = (c2) => Object.keys(c2 || {}).filter((k2) => !["type", "grid_options", "visibility", "layout_options"].includes(k2));
var SWATCH = { amber: "#e0a63c", blue: "#5a7ea8", green: "#3f8f63", teal: "#3f8f8a", red: "#c8553d", purple: "#7c6bb0", grey: "#7a8394" };
var ECHO_VIEW = (bg, n2 = 6) => `
  :host {
    --ha-section-grid-row-height: calc((100vh - ${28 + ECHO_DOTS + (n2 - 1) * 14}px) / ${n2});
    --ha-section-grid-row-gap: 14px;
    --ha-section-grid-column-gap: 14px;
    --ha-view-sections-row-gap: 14px;
    --ha-view-sections-column-gap: 14px;
    --ha-view-sections-column-min-width: 200px;
    --ha-view-sections-column-max-width: 2000px;
    --lovelace-background: ${bg};
  }
  .header { display: none !important; }
  hui-view-container { padding-top: 0 !important; padding-left: 0 !important; touch-action: pan-y; }`;
var ECHO_DOTS = 14;
var ECHO_BG = { light: "linear-gradient(165deg, #f4f7fd 0%, #e4ecf9 100%)", dark: "linear-gradient(165deg, #0b0f18 0%, #121827 100%)" };
var ECHO_SHELL = null;
var ECHO_DOCKS = 0;
var ECHO_DROP = null;
var echoShell = () => {
  if (!ECHO_SHELL) {
    ECHO_SHELL = document.createElement("meridian-echo-shell");
    document.body.appendChild(ECHO_SHELL);
  }
  return ECHO_SHELL;
};
var MeridianEchoShell = class extends OverlookShow {
  static properties = { _editing: { state: true } };
  // config from a dock card; applied only when it changes
  useConfig(c2) {
    const j2 = JSON.stringify(c2);
    if (j2 === this._cj) return;
    this._cj = j2;
    this.setConfig(Object.assign({}, c2, { bedside: true, phone: false, windowed: false }));
    this._page = this._viewNow() || (this._views()[0] || [])[0] || "photos";
    this._poke();
  }
  connectedCallback() {
    super.connectedCallback();
    this._loc = () => {
      const v2 = this._viewNow();
      if (v2 && this._page !== "photos") this._page = v2;
    };
    window.addEventListener("location-changed", this._loc);
    window.addEventListener("popstate", this._loc);
    this._esDown = this._esDown.bind(this);
    this._esMove = this._esMove.bind(this);
    this._esUp = this._esUp.bind(this);
    window.addEventListener("pointerdown", this._esDown, true);
    window.addEventListener("pointermove", this._esMove, true);
    window.addEventListener("pointerup", this._esUp, true);
    window.addEventListener("pointercancel", this._esUp, true);
    this._tick = setInterval(() => this._sync(), 400);
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener("location-changed", this._loc);
    window.removeEventListener("popstate", this._loc);
    window.removeEventListener("pointerdown", this._esDown, true);
    window.removeEventListener("pointermove", this._esMove, true);
    window.removeEventListener("pointerup", this._esUp, true);
    window.removeEventListener("pointercancel", this._esUp, true);
    clearInterval(this._tick);
    styleHuiRoot(this._root, "");
    stylePage("");
  }
  // --- swiping between views, as on the kitchen display ---------------------------------
  // A sideways drag anywhere on a view moves HA's view with the finger; let go past an eighth of
  // the screen and it slides off and the next view slides in, otherwise it springs back. Drags
  // that start on a slider, an open sheet or a row that scrolls sideways are left alone.
  _esView() {
    const r2 = this._root && this._root.isConnected ? this._root : findHuiRoot();
    return r2 && r2.shadowRoot && r2.shadowRoot.querySelector("hui-view-container");
  }
  _esDown(e2) {
    this._es = null;
    if (this._editing || this._page === "photos" || e2.button > 0 || e2.isPrimary === false) return;
    if (this._pop || this._picker || this._light || this._ct || this._wx) return;
    if (e2.composedPath().some((n2) => n2 instanceof HTMLElement && (n2.matches("input,textarea,select,[role=slider],ha-control-slider,.vol,.sw-dots") || n2.scrollWidth > n2.clientWidth + 1 && /(auto|scroll)/.test(getComputedStyle(n2).overflowX)))) return;
    this._es = { x: e2.clientX, y: e2.clientY, dx: 0, on: false, el: this._esView() };
  }
  _esMove(e2) {
    const s2 = this._es;
    if (!s2 || !s2.el) return;
    const dx = e2.clientX - s2.x, dy = e2.clientY - s2.y;
    if (!s2.on) {
      if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) {
        this._es = null;
        return;
      }
      if (Math.abs(dx) < 12) return;
      s2.on = true;
      s2.el.style.transition = "none";
    }
    const views = this._views(), i2 = views.findIndex(([p2]) => p2 === this._page);
    const edge = i2 <= 0 && dx > 0 || i2 === views.length - 1 && dx < 0;
    s2.dx = dx;
    s2.el.style.transform = `translateX(${edge ? dx / 3 : dx}px)`;
  }
  _esUp(e2) {
    const s2 = this._es;
    this._es = null;
    if (!s2 || !s2.on) return;
    const swallow = (ev) => {
      ev.stopPropagation();
      ev.preventDefault();
    };
    window.addEventListener("click", swallow, true);
    setTimeout(() => window.removeEventListener("click", swallow, true), 250);
    const el = s2.el, w2 = window.innerWidth;
    const views = this._views(), i2 = views.findIndex(([p2]) => p2 === this._page);
    const far = Math.min(70, w2 / 8);
    const dir = e2.type === "pointercancel" ? 0 : s2.dx < -far ? 1 : s2.dx > far ? -1 : 0;
    const next = dir ? views[i2 + dir] : null;
    if (!next) {
      el.style.transition = "transform 0.25s cubic-bezier(.2,.8,.2,1)";
      el.style.transform = "";
      return;
    }
    fireHaptic("light");
    el.style.transition = "transform 0.16s ease-in";
    el.style.transform = `translateX(${-dir * w2}px)`;
    setTimeout(() => {
      this._go(next[0]);
      requestAnimationFrame(() => {
        const v2 = this._esView() || el;
        v2.style.transition = "none";
        v2.style.transform = `translateX(${dir * w2 * 0.35}px)`;
        v2.style.opacity = "0";
        requestAnimationFrame(() => requestAnimationFrame(() => {
          v2.style.transition = "transform 0.28s cubic-bezier(.2,.8,.2,1), opacity 0.2s ease-out";
          v2.style.transform = "";
          v2.style.opacity = "";
        }));
      });
    }, 160);
  }
  // HA's view: header hidden and the Echo grid while showing; HA's own while editing
  _sync() {
    const r2 = this._root && this._root.isConnected ? this._root : findHuiRoot();
    if (r2 !== this._root) {
      styleHuiRoot(this._root, "");
      this._root = r2;
    }
    const edit = !!(r2 && r2.lovelace && r2.lovelace.editMode);
    if (edit !== this._editing) this._editing = edit;
    const dark = this.getAttribute("scheme") ? this.getAttribute("scheme") === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    const bg = ECHO_BG[dark ? "dark" : "light"];
    if (!edit) this._rows = Math.max(6, this._rowsUsed(r2, this._rows || 6));
    styleHuiRoot(r2, edit ? "" : ECHO_VIEW(bg, this._rows));
    stylePage(edit ? "" : `html, body { background: ${dark ? "#121827" : "#e4ecf9"} !important; overflow: hidden !important; }`);
  }
  // rows in the view's tallest column, measured at the current row height (n rows per screen),
  // so a bigger screen with more rows per column still fits without scrolling
  _rowsUsed(r2, n2) {
    const secs = [];
    const walk = (root, depth) => {
      if (!root || depth > 8) return;
      for (const el of root.querySelectorAll("*")) {
        if (el.tagName === "HUI-GRID-SECTION") secs.push(el);
        else if (el.shadowRoot) walk(el.shadowRoot, depth + 1);
      }
    };
    walk(r2 && r2.shadowRoot, 0);
    const row = (window.innerHeight - 28 - ECHO_DOTS - (n2 - 1) * 14) / n2;
    let most = 0;
    for (const sec2 of secs) {
      const c2 = sec2.shadowRoot && sec2.shadowRoot.querySelector(".container") || sec2;
      const h2 = c2.getBoundingClientRect().height;
      if (h2 > 0) most = Math.max(most, Math.round((h2 + 14) / (row + 14)));
    }
    return most || n2;
  }
  // [path, title, icon] of the views the dock shows, in the dashboard's order
  _views() {
    const cfg = lovelaceConfig(), want = this._config && this._config.views;
    return (cfg && cfg.views || []).map((v2, i2) => [
      v2.path || String(i2),
      v2.title || v2.path || `View ${i2 + 1}`,
      v2.icon || "mdi:view-dashboard-outline"
    ]).filter(([p2]) => !want || !want.length || want.includes(p2));
  }
  _viewNow() {
    const seg = location.pathname.split("/").filter(Boolean);
    if (seg.length < 2) return null;
    const cfg = lovelaceConfig(), views = cfg && cfg.views || [];
    const v2 = views.find((x3) => x3.path === seg[1]) || views[Number(seg[1])];
    return v2 ? v2.path || String(views.indexOf(v2)) : null;
  }
  // the Echo has no dock over the photos: a tap goes back to the view under them (or the first)
  _photoTap() {
    this._go(this._viewNow() || (this._views()[0] || [])[0]);
  }
  // pages are views: "photos" is the full-screen layer, anything else navigates HA
  _go(page) {
    const views = this._views();
    if (page !== "photos" && !views.some(([p2]) => p2 === page)) page = (views[0] || [])[0] || "photos";
    super._go(page);
    if (page === "photos") return;
    const url = `/${location.pathname.split("/").filter(Boolean)[0]}/${page}`;
    if (location.pathname !== url) {
      history.pushState(null, "", url);
      window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
    }
  }
  // a card's own pop-up, handed over whole
  openPopup(p2) {
    if (!p2 || !(p2.sections || []).length) return;
    fireHaptic("light");
    this._config = Object.assign({}, this._config, { popups: { card: p2 } });
    this._light = null;
    this._pop = "card";
    this._loadHistory(p2);
  }
  openPicker(speakers) {
    this._config = Object.assign({}, this._config, { speakers });
    this._picker = true;
  }
  async _pickSpeaker(target, active) {
    const r2 = super._pickSpeaker(target, active);
    window.dispatchEvent(new CustomEvent("meridian-echo-speaker", { detail: target.name }));
    return r2;
  }
  // HA listens for more-info on its own root, which this layer sits outside of
  _moreInfo(entityId) {
    const ha = document.querySelector("home-assistant");
    if (ha) ha.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
  }
  // page dots along the bottom, as on the kitchen display; a dot also goes to its view
  _dock() {
    if (this._page === "photos") return J;
    return Z`
      <div class="sw-dots">${this._views().map(([id, name]) => Z`
        <button class="sw-dot ${this._page === id ? "on" : ""}" title=${name} @click=${() => this._go(id)}></button>`)}
      </div>`;
  }
  // the Show's screen, minus its pages: the HA view under it is the page
  _screen() {
    if (!this.hass || !this._config) return J;
    if (this._wx) return this._wxPage();
    const photos = this._page === "photos";
    if (photos && this._night()) return this._nightClock();
    return Z`
      <div class="screen bedside echo-shell ${photos ? "on-photo" : "shell-only"}">
        ${photos ? this._photos() : J}
        ${this._dock()}
        ${photos ? this._topRight(true) : J}
        ${this._picker ? this._speakerSheet() : J}
        ${this._pop ? this._popSheet() : J}
        ${this._light ? this._lightSheet() : J}
      </div>`;
  }
  render() {
    if (this._editing || !this._config) return J;
    return super.render();
  }
  static styles = [OverlookShow.styles, o`
    .echo-shell.shell-only { background: none; pointer-events: none; }
    .echo-shell.shell-only > * { pointer-events: auto; }
    .echo-shell > .sw-dots { pointer-events: none; bottom: 0; }
    .echo-shell .sw-dot { height: 14px; }
  `];
};
defineEcho("echo-shell", MeridianEchoShell);
var MeridianDock = class extends dt {
  static properties = { hass: { attribute: false }, editMode: { type: Boolean }, preview: { type: Boolean } };
  static getStubConfig() {
    return {};
  }
  static getConfigForm() {
    return {
      schema: [
        { name: "photos", selector: { entity: { domain: "camera" } } },
        { name: "idle", selector: { number: { min: 30, max: 3600, step: 30, unit_of_measurement: "s", mode: "box" } } },
        { name: "night", selector: { entity: { domain: ["binary_sensor", "input_boolean"] } } },
        { name: "clock", selector: { area: {} } },
        { name: "nowplaying", selector: { entity: { domain: "media_player" } } },
        { name: "voice", selector: { area: {} } },
        { name: "weather", selector: { entity: { domain: "weather" } } }
      ],
      computeLabel: (s2) => ({
        photos: "Photos when idle (slideshow camera)",
        idle: "Go to photos after",
        night: "Red night clock when this is on",
        clock: "Timers and alarms for this area",
        nowplaying: "Now playing: this screen's speaker",
        voice: "Weather and pages by voice in this area",
        weather: "Weather"
      })[s2.name],
      computeHelper: (s2) => s2.name === "photos" ? "Leave this dock empty on every other view: it copies the first one that is set up." : void 0
    };
  }
  setConfig(c2) {
    this._config = c2 || {};
  }
  getCardSize() {
    return 1;
  }
  getGridOptions() {
    return { columns: "full", rows: "auto" };
  }
  connectedCallback() {
    super.connectedCallback();
    ECHO_DOCKS++;
    clearTimeout(ECHO_DROP);
    this._push();
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    ECHO_DOCKS--;
    if (!ECHO_DOCKS) ECHO_DROP = setTimeout(() => {
      if (ECHO_DOCKS || !ECHO_SHELL) return;
      ECHO_SHELL.remove();
      ECHO_SHELL = null;
    }, 1500);
  }
  updated() {
    this._push();
  }
  _resolved() {
    if (ownKeys(this._config).length) return this._config;
    return allCards(lovelaceConfig()).find((c2) => c2.type === "custom:meridian-dock" && ownKeys(c2).length) || this._config;
  }
  _push() {
    if (!this.hass || this.preview || !this.isConnected) return;
    const s2 = echoShell();
    s2.hass = this.hass;
    s2.useConfig(this._resolved());
  }
  render() {
    if (!this.editMode && !this.preview) return J;
    return Z`<div class="note"><ha-icon icon="mdi:dock-left"></ha-icon>
      <span><b>Meridian dock</b><br>${ownKeys(this._config).length ? "Set up here" : "Copies the first dock on this dashboard"}</span></div>`;
  }
  static styles = o`
    :host { display: block; }
    .note { display: flex; align-items: center; gap: 10px; padding: 12px 14px; font-size: 13px; line-height: 1.3;
            border-radius: var(--ha-card-border-radius, 12px); background: var(--ha-card-background, var(--card-background-color));
            color: var(--secondary-text-color); }
    .note b { color: var(--primary-text-color); }
  `;
};
defineEcho("dock", MeridianDock);
var EchoPiece = class extends OverlookShow {
  setConfig(c2) {
    if (!c2) throw new Error("No configuration");
    super.setConfig(Object.assign(
      { weather: null },
      this._defaults(c2),
      c2,
      { bedside: true, phone: false, photos: null, windowed: false, idle: 300 }
    ));
    if (this._page !== "calendar") this._page = "piece";
  }
  _defaults() {
    return {};
  }
  getCardSize() {
    return 3;
  }
  getGridOptions() {
    return { columns: 12, rows: 3, min_rows: 2 };
  }
  connectedCallback() {
    super.connectedCallback();
    this._spSync = (e2) => {
      this._speaker = e2.detail;
    };
    window.addEventListener("meridian-echo-speaker", this._spSync);
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener("meridian-echo-speaker", this._spSync);
  }
  updated(changed) {
    super.updated(changed);
    SCHEME_FOLLOWERS.add(this);
    const s2 = ECHO_SHELL, sch = s2 && s2.getAttribute("scheme");
    if (sch) {
      if (this.getAttribute("scheme") !== sch) this.setAttribute("scheme", sch);
    } else this.removeAttribute("scheme");
    if (this._picker) {
      this._picker = false;
      if (s2) {
        s2.hass = this.hass;
        s2.openPicker(this._speakers().map(({ shown, playing, ...x3 }) => x3));
      }
    }
  }
  // a pop-up set on the card, else Meridian's fallback: in the shell on the Echo, in Meridian's
  // overlay anywhere else
  _open(id) {
    const own = this._config.popup, sh = ECHO_SHELL || overlay(this.hass);
    const p2 = own && (own.sections || []).length ? own : String(id).startsWith("weather.") ? weatherPopup() : null;
    sh.hass = this.hass;
    if (p2) {
      sh.openPopup(p2);
      return;
    }
    const c2 = this._config.entity === id ? this._config : {};
    sh._fallbackOpen({ entity: id, name: c2.name, icon: c2.icon });
  }
  _openLight(id) {
    const s2 = ECHO_SHELL;
    if (s2) {
      s2.hass = this.hass;
      s2._openLight(id);
    } else overlay(this.hass).openLight(id, this._config.name);
  }
  _missing(what) {
    return Z`<div class="card air-tile control-tile"><span class="air-name">${what}<span class="air-q">Not found</span></span></div>`;
  }
  render() {
    if (!this.hass || !this._config) return J;
    return Z`<div class="echo-cell screen bedside">${this._body()}</div>`;
  }
  static styles = [OverlookShow.styles, o`
    :host { display: block; height: 100%; }
    /* .screen so every big-screen rule (.screen:not(.phone) ...) applies, without its full-screen box */
    .echo-cell.screen { position: static; inset: auto; z-index: auto; display: block; height: 100%; padding: 0;
                        overflow: visible; background: none; }
    .echo-cell { height: 100%; font-family: var(--body); color: var(--ink); user-select: none; -webkit-user-select: none; }
    .echo-cell > * { height: 100%; width: 100%; }
    .echo-cell .air-tile { text-align: left; }
    .echo-one { display: grid; }
    .echo-recipes { height: 100%; min-height: 0; display: flex; flex-direction: column; }
    .echo-recipes > * { flex: 1; min-height: 0; }
    .echo-one > * { min-height: 0; }
  `];
};
var MeridianLargeButton = class extends EchoPiece {
  static getStubConfig() {
    return { entity: "" };
  }
  static getConfigForm() {
    return {
      schema: [
        { name: "entity", required: true, selector: { entity: {} } },
        { type: "grid", name: "", schema: [
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} }, context: { icon_entity: "entity" } }
        ] },
        { name: "popup_on_hold", selector: { boolean: {} } }
      ],
      computeLabel: (s2) => ({ entity: "Entity", name: "Name", icon: "Icon", popup_on_hold: "Pop-up on hold" })[s2.name],
      computeHelper: (s2) => s2.name === "popup_on_hold" ? "Lights open the light sheet. Anything else opens its pop-up, or HA's details." : void 0
    };
  }
  _body() {
    const c2 = this._config, id = c2.entity, e2 = id && this._st(id);
    if (!e2) return this._missing(c2.name || id || "Pick an entity");
    const dom = id.split(".")[0], on = e2.state === "on";
    const name = c2.name || e2.attributes.friendly_name || id;
    const icon2 = c2.icon || e2.attributes.icon || DOMAIN_ICON[dom] || "mdi:toggle-switch-outline";
    const colour = dom === "light" ? "var(--warm)" : "#3f86f2";
    const tap = () => {
      if (dom === "light") this._call("light", on ? "turn_off" : "turn_on", { entity_id: id });
      else if (dom === "script" || dom === "scene") this._call(dom, "turn_on", { entity_id: id });
      else this._call("homeassistant", "toggle", { entity_id: id });
    };
    const hold = () => {
      if (c2.popup_on_hold === false) return;
      if (dom === "light") this._openLight(id);
      else this._open(id);
    };
    const h2 = this._tapHold(id, tap, hold);
    return Z`
      <button class="card air-tile control-tile ${on ? "on" : ""}" style="--c:${colour}"
              @pointerdown=${h2.down} @pointermove=${h2.move} @pointerup=${h2.up} @pointercancel=${h2.up} @click=${h2.click}
              @contextmenu=${(ev) => ev.preventDefault()}>
        <span class="air-ico"><ha-icon icon=${icon2}></ha-icon></span>
        <span class="air-name">${name}<span class="air-q">${on ? "On" : e2.state === "unavailable" ? "Unavailable" : "Off"}</span></span>
      </button>`;
  }
};
defineEcho("large-button", MeridianLargeButton);
var MeridianLargeSensor = class extends EchoPiece {
  static getStubConfig() {
    return { entity: "" };
  }
  static getConfigElement() {
    return document.createElement("meridian-large-sensor-editor");
  }
  _body() {
    const x3 = this._config, e2 = x3.entity && this._st(x3.entity);
    if (!e2) return this._missing(x3.name || x3.entity || "Pick a sensor");
    const k2 = Object.keys(AIR2).find((n2) => x3.entity.includes(n2)), air = AIR2[k2];
    const label = x3.name || air && air[0] || e2.attributes.friendly_name || x3.entity;
    const colour = x3.color && x3.color !== "auto" ? SWATCH[x3.color] || x3.color : air ? air[1] : SWATCH.grey;
    const verdict = air ? air[2] : () => "";
    const icon2 = x3.icon || e2.attributes.icon || CLASS_ICON[e2.attributes.device_class] || "mdi:gauge";
    const raw = e2.attributes.unit_of_measurement || "";
    const unit = x3.unit != null ? x3.unit : /^°[CF]$/.test(raw) ? "\xB0" : raw;
    const v2 = Number(e2.state), ok = !isNaN(v2) && e2.state !== "";
    return Z`
      <button class="card air-tile" style="--c:${colour}" @click=${() => this._open(x3.entity)}>
        <span class="air-ico"><ha-icon icon=${icon2}></ha-icon></span>
        <span class="air-val">${ok ? count(v2) : "\u2013"}<small>${unit}</small></span>
        <span class="air-name">${label}<span class="air-q">${ok ? verdict(v2) : "No reading"}</span></span>
      </button>`;
  }
};
defineEcho("large-sensor", MeridianLargeSensor);
var MeridianLargeSensorEditor = class extends dt {
  static properties = { hass: { attribute: false }, _c: { state: true } };
  setConfig(c2) {
    this._c = c2;
  }
  _put(c2) {
    this._c = c2;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: c2 }, bubbles: true, composed: true }));
  }
  _colour(k2) {
    const c2 = Object.assign({}, this._c);
    if (k2 === "auto") delete c2.color;
    else c2.color = k2;
    this._put(c2);
  }
  render() {
    if (!this._c) return J;
    const schema = [
      { name: "entity", required: true, selector: { entity: { domain: "sensor" } } },
      { type: "grid", name: "", schema: [
        { name: "name", selector: { text: {} } },
        { name: "icon", selector: { icon: {} }, context: { icon_entity: "entity" } }
      ] }
    ];
    const now = this._c.color || "auto";
    const auto = `conic-gradient(${SWATCH.amber} 0 25%, ${SWATCH.blue} 0 50%, ${SWATCH.green} 0 75%, ${SWATCH.teal} 0)`;
    return Z`
      <ha-form .hass=${this.hass} .data=${this._c} .schema=${schema}
        .computeLabel=${(s2) => ({ entity: "Entity", name: "Name", icon: "Icon" })[s2.name]}
        @value-changed=${(ev) => this._put(ev.detail.value)}></ha-form>
      <div class="lbl">Colour</div>
      <div class="sws">
        ${[["auto", "Auto", auto], ...Object.entries(SWATCH).map(([k2, v2]) => [k2, k2[0].toUpperCase() + k2.slice(1), v2])].map(([k2, l2, bg]) => Z`
          <button class="swc ${now === k2 ? "on" : ""}" @click=${() => this._colour(k2)}>
            <i style="background:${bg}"></i>${l2}</button>`)}
      </div>
      <div class="help">Auto picks the colour from the sensor type: amber for temperature, blue for humidity, green for PM2.5, teal for VOC, grey for anything else.</div>`;
  }
  static styles = o`
    .lbl { margin: 16px 0 8px; }
    .sws { display: flex; flex-wrap: wrap; gap: 8px; }
    .swc { display: flex; flex-direction: column; align-items: center; gap: 4px; width: 48px; padding: 0; border: 0;
           background: none; font: inherit; font-size: 12px; color: var(--secondary-text-color); cursor: pointer; }
    .swc i { width: 34px; height: 34px; border-radius: 50%; display: block;
             box-shadow: 0 0 0 2px var(--card-background-color), 0 0 0 3px var(--divider-color); }
    .swc.on { color: var(--primary-text-color); font-weight: 600; }
    .swc.on i { box-shadow: 0 0 0 2px var(--card-background-color), 0 0 0 4px var(--primary-color); }
    .help { margin-top: 10px; font-size: 13px; color: var(--secondary-text-color); }
  `;
};
defineEcho("large-sensor-editor", MeridianLargeSensorEditor);
var LARGE_KINDS = [
  ["weather", "Weather"],
  ["climate", "Heat pump"],
  ["media", "Speaker / TV"],
  ["media_small", "Speaker / TV (one tile high)"],
  ["light", "Light (tall slider)"],
  ["room", "Room lights (a light group)"]
];
var MeridianLargeTile = class extends EchoPiece {
  static getStubConfig(hass) {
    const id = Object.keys(hass.states).find((e2) => e2.startsWith("climate.")) || "";
    return { entity: id };
  }
  static getConfigForm() {
    return {
      schema: [
        { name: "entity", required: true, selector: { entity: { domain: ["weather", "climate", "media_player", "light"] } } },
        { type: "grid", name: "", schema: [
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} }, context: { icon_entity: "entity" } }
        ] },
        { name: "kind", selector: { select: { mode: "dropdown", options: LARGE_KINDS.map(([value, label]) => ({ value, label })) } } }
      ],
      computeLabel: (s2) => ({ entity: "Entity", name: "Name", icon: "Icon", kind: "Show as (blank = from the entity)" })[s2.name],
      computeHelper: (s2) => s2.name === "kind" ? "A light group shows as its room; any other light as one tall slider." : void 0
    };
  }
  _defaults(c2) {
    return this._kindOf(c2) === "weather" ? { weather: c2.entity } : {};
  }
  _kindOf(c2 = this._config) {
    if (c2.kind) return c2.kind;
    const dom = (c2.entity || "").split(".")[0], e2 = this.hass && this._st(c2.entity);
    if (dom === "weather") return "weather";
    if (dom === "climate") return "climate";
    if (dom === "media_player") return "media";
    if (dom === "light" && e2 && Array.isArray(e2.attributes.entity_id) && e2.attributes.entity_id.length > 1) return "room";
    return "light";
  }
  // on the tile grid: weather one 2x tile high, a room three (its sliders need it), the rest two
  getCardSize() {
    return { weather: 2, media_small: 2, room: 6 }[this._kindOf()] || 4;
  }
  getGridOptions() {
    const rows2 = this.getCardSize();
    return { columns: 12, rows: rows2, min_columns: 6, min_rows: Math.min(rows2, 4) };
  }
  // a speaker's playback bar ticks once a second while it plays
  connectedCallback() {
    super.connectedCallback();
    this._lgTick = setInterval(() => {
      const c2 = this._config, e2 = c2 && this.hass && this._st(c2.entity);
      if (e2 && e2.state === "playing" && this._kindOf().startsWith("media")) {
        this._npNow = Date.now();
        this.requestUpdate();
      }
    }, 1e3);
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this._lgTick);
  }
  // on the Echo the shell has the light sheet and pop-ups; anywhere else, Meridian's overlay
  _openLight(id) {
    const s2 = ECHO_SHELL;
    if (s2) {
      s2.hass = this.hass;
      s2._openLight(id);
    } else overlay(this.hass).openLight(id, this._config.name);
  }
  _open(id) {
    const p2 = this._config.popup;
    if (ECHO_SHELL || !(p2 && (p2.sections || []).length)) {
      super._open(id);
      return;
    }
    overlay(this.hass).openPopup(p2);
  }
  _body() {
    const c2 = this._config, e2 = c2.entity && this._st(c2.entity);
    if (!e2) return this._missing(c2.name || c2.entity || "Pick an entity");
    const name = c2.name || e2.attributes.friendly_name || c2.entity;
    switch (this._kindOf()) {
      case "weather": {
        const cond = this._cond(e2), f2 = this._forecast;
        return Z`
          <button class="card hub-out lg-wx" @click=${() => this._open(c2.entity)}>
            <div class="card-title">${c2.name || "Outside"}</div>
            <div class="hub-out-row">
              ${this._wxIcon(e2.state)}
              <span class="hub-out-temp">${this._deg(e2.attributes.temperature)}</span>
              <div class="wx-side">
                <div class="wx-cond">${cond[1]}</div>
                ${f2 && e2.state !== "unavailable" ? Z`<div class="wx-hl">H ${Math.round(f2.temperature)}°&nbsp;&nbsp;L ${Math.round(f2.templow)}°</div>` : J}
              </div>
            </div>
          </button>`;
      }
      case "climate":
        return Z`<div class="card ph-hp lg-hp">${this._thermostat(c2.entity)}</div>`;
      case "media":
        return Z`<div class="lg-player">${this._popPlayer(c2.entity, true)}</div>`;
      case "media_small":
        return this._miniPlayer(c2.entity);
      case "room": {
        const ids = e2.attributes.entity_id || [];
        const lights = ids.filter((id) => this._st(id)).map((id) => ({
          entity: id,
          name: this._st(id).attributes.friendly_name,
          icon: this._st(id).attributes.icon || "mdi:lightbulb"
        }));
        return Z`<div class="lg-room">${this._deskLights({ name, icon: c2.icon || "mdi:lightbulb-group", group: c2.entity, lights })}</div>`;
      }
      default:
        return Z`<div class="lg-light">${this._pill({ entity: c2.entity, name, icon: c2.icon || e2.attributes.icon || "mdi:lightbulb" })}</div>`;
    }
  }
  // the speaker card one tile high: what's on and the volume level, then the transport and volume
  _miniPlayer(id) {
    const e2 = this._st(id), a2 = e2.attributes, playing = e2.state === "playing", off = ["off", "standby"].includes(e2.state);
    const vol = a2.volume_level, muted = a2.is_volume_muted;
    const mp = (svc, data = {}) => this._call("media_player", svc, Object.assign({ entity_id: id }, data));
    const step = (d2) => () => mp("volume_set", { volume_level: clamp(Math.round((vol + d2) * 100) / 100, 0, 1) });
    const dur2 = a2.media_duration || 0;
    let pos = a2.media_position || 0;
    if (playing && a2.media_position_updated_at) pos += ((this._npNow || Date.now()) - new Date(a2.media_position_updated_at).getTime()) / 1e3;
    pos = Math.max(0, dur2 ? Math.min(dur2, pos) : pos);
    return Z`
      <div class="pplayer lg-mini ${muted ? "muted-vol" : ""}">
        <div class="pp-top">
          ${this._art(a2)}
          <div class="media-text">
            <div class="media-title">${this._title(a2) || (off ? "Off" : "Nothing playing")}</div>
            ${this._artist(a2) || this._src(a2) ? Z`<div class="media-artist">${this._artist(a2) || this._src(a2)}</div>` : J}
          </div>
          ${vol != null ? Z`<span class="where-vol">${Math.round(vol * 100)}%</span>` : J}
        </div>
        ${dur2 ? wave(pos / dur2, playing, "mini-track") : Z`<div class="mini-track"></div>`}
        <div class="mini-row">
          <div class="pp-ctrl">
            <button class="round small" @click=${() => mp("media_previous_track")}><ha-icon icon="mdi:skip-previous"></ha-icon></button>
            <button class="round play" @click=${() => mp("media_play_pause")}>
              <ha-icon icon=${playing ? "mdi:pause" : "mdi:play"}></ha-icon></button>
            <button class="round small" @click=${() => mp("media_next_track")}><ha-icon icon="mdi:skip-next"></ha-icon></button>
          </div>
          ${vol != null ? Z`
            <div class="mini-vol">
              <button class="round small" title="Volume down" @click=${step(-VOL_STEP)}><ha-icon icon="mdi:minus"></ha-icon></button>
              <button class="round small" title="Volume up" @click=${step(VOL_STEP)}><ha-icon icon="mdi:plus"></ha-icon></button>
              <button class="round small ${muted ? "is-muted" : ""}" title="Mute" @click=${() => mp("volume_mute", { is_volume_muted: !muted })}>
                <ha-icon icon=${muted ? "mdi:volume-off" : "mdi:volume-high"}></ha-icon></button>
            </div>` : J}
        </div>
      </div>`;
  }
  static styles = [EchoPiece.styles, o`
    /* the speaker one tile high */
    .echo-cell.screen .lg-mini { box-sizing: border-box; height: 100%; justify-content: space-between; gap: 6px; padding: 10px 14px 12px;
                                 border-radius: 22px; background: var(--card); border: 1px solid var(--card-edge); box-shadow: var(--shadow, none); }
    .echo-cell.screen .lg-mini.muted-vol { background: color-mix(in srgb, #e5484d 8%, var(--card)); }
    .echo-cell.screen .lg-mini .round.small { background: var(--inset); width: 36px; height: 36px; }
    .echo-cell.screen .lg-mini .round.small ha-icon { --mdc-icon-size: 20px; }
    .echo-cell.screen .lg-mini .pp-top { grid-template-columns: 40px minmax(0, 1fr) auto; gap: 10px; }
    .echo-cell.screen .lg-mini .pp-top .art { width: 40px; height: 40px; border-radius: 11px; background-color: var(--inset); }
    .echo-cell.screen .lg-mini .media-title { font-size: 15px; }
    .echo-cell.screen .lg-mini .media-artist { font-size: 12px; }
    .echo-cell.screen .lg-mini .where-vol { height: 30px; min-width: 0; padding: 0 10px; font-size: 14px; }
    .echo-cell.screen .lg-mini .mini-track { --wv-h: 9px; --wv-line: 3px; }
    .echo-cell.screen .lg-mini .mini-track:empty { visibility: hidden; height: 9px; }
    .echo-cell.screen .lg-mini .mini-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
    .echo-cell.screen .lg-mini .pp-ctrl { gap: 8px; }
    .echo-cell.screen .lg-mini .pp-ctrl .round.play { width: 40px; height: 40px; }
    .echo-cell.screen .lg-mini .pp-ctrl .round.play ha-icon { --mdc-icon-size: 22px; }
    .echo-cell.screen .lg-mini .mini-vol { display: flex; gap: 6px; }
    .echo-cell.screen .lg-mini .mini-vol .round.small { width: 44px; border-radius: 12px; }

    /* sized on the tile grid: weather is one 2x tile high (2 rows), the rest two (4 rows);
       the pieces spread out when a cell is taller (the Echo's rows are) */
    /* weather: the Hub Show's Outside card */
    .echo-cell.screen .lg-wx { height: 100%; padding: 14px 18px; gap: 6px; }
    .echo-cell.screen .lg-wx .card-title { font-size: 15px; margin: 0; }
    .echo-cell.screen .lg-wx .hub-out-row { gap: 12px; }
    .echo-cell.screen .lg-wx .hub-out-row > :first-child { width: 44px; height: 44px; flex: none; --mdc-icon-size: 40px; }
    .echo-cell.screen .lg-wx .hub-out-temp { font-size: 44px; letter-spacing: -0.03em; }
    .echo-cell.screen .lg-wx .wx-side { margin-left: auto; text-align: right; display: block; }   /* not the Show's vh gap */
    .echo-cell.screen .lg-wx .wx-cond { font-weight: 700; font-size: 15px; }
    .echo-cell.screen .lg-wx .wx-hl { color: var(--muted); margin-top: 4px; font-size: 12px; }

    /* heat pump: the phone's, made tall; the steps and modes on the off-white */
    .echo-cell.screen .lg-hp { height: 100%; display: flex; flex-direction: column; padding: 16px 18px; border-radius: 22px; }
    .echo-cell.screen .lg-hp .thermo { flex: 1; display: flex; flex-direction: column; gap: 0; background: none; padding: 0; }
    .echo-cell.screen .lg-hp .pill-head { display: block; }
    .echo-cell.screen .lg-hp .pill-name { font-size: 14px; }
    .echo-cell.screen .lg-hp .hp-now { margin-top: 4px; }
    .echo-cell.screen .lg-hp .hp-temp { font-size: 48px; }
    .echo-cell.screen .lg-hp .hp-mode { font-size: 16px; }
    .echo-cell.screen .lg-hp .hp-target { margin: auto 0 10px; display: grid; grid-template-columns: auto 1fr auto; }
    .echo-cell.screen .lg-hp .hp-step { width: 46px; height: 46px; border-radius: 15px; }
    .echo-cell.screen .lg-hp .hp-step ha-icon { --mdc-icon-size: 22px; }
    .echo-cell.screen .lg-hp .hp-set { font-size: 26px; }
    .echo-cell.screen .lg-hp .modes { height: 44px; gap: 8px; margin: 0; }
    .echo-cell.screen .lg-hp .mode { border-radius: 14px; font-size: 14px; }
    .echo-cell.screen .lg-hp .mode ha-icon { --mdc-icon-size: 20px; }

    /* speaker: the phone's speaker pop-up is the card */
    .echo-cell.screen .lg-player > .pplayer { box-sizing: border-box; height: 100%; justify-content: space-between; gap: 6px; padding: 14px 16px;
                            border-radius: 22px; background: var(--card); border: 1px solid var(--card-edge); box-shadow: var(--shadow, none); }
    .echo-cell.screen .lg-player .pplayer.muted-vol { background: color-mix(in srgb, #e5484d 8%, var(--card)); }
    .echo-cell.screen .lg-player .round.small { background: var(--inset); }
    .echo-cell.screen .lg-player .pp-top { grid-template-columns: 52px minmax(0, 1fr) auto; gap: 12px; }
    .echo-cell.screen .lg-player .pp-top .art { width: 52px; height: 52px; border-radius: 14px; background-color: var(--inset); }
    .echo-cell.screen .lg-player .pp-top .media-src { font-size: 10px; }
    .echo-cell.screen .lg-player .pp-top .media-title { font-size: 16px; }
    .echo-cell.screen .lg-player .pp-top .media-artist { font-size: 13px; }
    .echo-cell.screen .lg-player .pp-ctrl { gap: 22px; }
    .echo-cell.screen .lg-player .pp-ctrl .round.play { width: 50px; height: 50px; }
    .echo-cell.screen .lg-player .pp-ctrl .round.play ha-icon { --mdc-icon-size: 26px; }
    .echo-cell.screen .lg-player .pp-ctrl .round.small { width: 42px; height: 42px; }
    .echo-cell.screen .lg-player .pp-prog { gap: 3px; }
    .echo-cell.screen .lg-player .pp-track { --wv-h: 12px; --wv-line: 4px; }
    .echo-cell.screen .lg-player .pp-times { font-size: 11px; }
    .echo-cell.screen .lg-player .pp-vol { grid-template-columns: 1fr 1fr 52px; gap: 8px; }
    .echo-cell.screen .lg-player .pp-vol .round.small { height: 42px; border-radius: 14px; }
    .echo-cell.screen .lg-player .pp-vol .round.small ha-icon { --mdc-icon-size: 22px; }
    .echo-cell.screen .lg-player .where-vol { height: 34px; min-width: 0; padding: 0 12px; font-size: 15px; }

    /* one light: nothing but the tall slider */
    .echo-cell.screen .lg-light > .pill-wrap { box-sizing: border-box; height: 100%; background: var(--card); border-radius: 22px;
                             padding: 14px 16px 16px; border: 1px solid var(--card-edge); box-shadow: var(--shadow, none); }
    .echo-cell.screen .lg-light .pill-name { font-size: 16px; }
    .echo-cell.screen .lg-light .pill-state { font-size: 14px; }
    .echo-cell.screen .lg-light .split { --w: 92px; margin: 10px auto 0; }
    .echo-cell.screen .lg-light .seg-ico { width: 56px; height: 56px; }
    .echo-cell.screen .lg-light .seg-bot ha-icon { --mdc-icon-size: 30px; }

    /* a room: the desk's room card, a slider per bulb on the off-white */
    .echo-cell.screen .lg-room > .desk-card { box-sizing: border-box; height: 100%; display: flex; flex-direction: column; padding: 14px 16px; border-radius: 22px; }
    .echo-cell.screen .lg-room .card-title { display: flex; align-items: center; gap: 10px; font-size: 16px; margin-bottom: 10px; }
    .echo-cell.screen .lg-room .desk-ico { --mdc-icon-size: 22px; }
    .echo-cell.screen .lg-room .desk-favs { flex: 1; min-height: 0; display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); gap: 12px; }
    .echo-cell.screen .lg-room .pill-wrap { height: 100%; box-sizing: border-box; min-width: 0; overflow: hidden; }
  `];
};
defineEcho("large-tile", MeridianLargeTile);
var CAL_VIEWS = [["date", "Date"], ["date_weather", "Date with weather"], ["whats_on", "What's on"], ["month", "Full calendar"]];
var MeridianCalendar = class extends EchoPiece {
  static getStubConfig() {
    return { view: "date", calendars: [] };
  }
  static getConfigForm() {
    return {
      schema: [
        { name: "view", selector: { select: { mode: "box", options: CAL_VIEWS.map(([value, label]) => ({ value, label })) } } },
        { name: "calendars", selector: { entity: { domain: "calendar", multiple: true } } },
        { name: "weather", selector: { entity: { domain: "weather" } } }
      ],
      computeLabel: (s2) => ({ view: "View", calendars: "Calendars", weather: "Weather (Date with weather)" })[s2.name]
    };
  }
  getGridOptions() {
    return { columns: 12, rows: 6, min_rows: 3 };
  }
  _defaults(c2) {
    return { page: "calendar", weather: c2.view === "date_weather" ? "weather.forecast_home" : null };
  }
  setConfig(c2) {
    super.setConfig(c2);
    if (this._config.view !== "date_weather") this._config.weather = null;
    this._page = null;
    this._go("calendar");
  }
  _body() {
    const v2 = this._config.view || "date";
    if (v2 === "date") return Z`<div class="bed-cal echo-one">${this._dateCard(false)}</div>`;
    if (v2 === "date_weather") return Z`<div class="echo-one">${this._dateCard(true)}</div>`;
    if (v2 === "whats_on") return Z`<div class="echo-one">${this._whatsOn(this._byDay(this._cal || []), this._ymd(/* @__PURE__ */ new Date()))}</div>`;
    this._config.bedside = false;
    const r2 = this._calendar();
    this._config.bedside = true;
    return r2;
  }
};
defineEcho("calendar", MeridianCalendar);
function echoSpeakers(list, hass) {
  return (list || []).map((s2, i2) => {
    if (typeof s2 !== "string") return s2;
    const e2 = hass && hass.states[s2];
    return {
      name: e2 && e2.attributes.friendly_name || s2,
      icon: e2 && e2.attributes.icon || "mdi:speaker",
      entities: [s2],
      ma: s2,
      auto: i2 === 0
    };
  });
}
var MeridianMedia = class extends EchoPiece {
  static getStubConfig() {
    return { speakers: [] };
  }
  static getConfigForm() {
    return {
      schema: [{ name: "speakers", selector: { entity: { domain: "media_player", multiple: true } } }],
      computeLabel: () => "Speakers to choose from",
      computeHelper: () => "The first one is where it starts. Volume steps 3%."
    };
  }
  getGridOptions() {
    return { columns: 12, rows: 6, min_rows: 4 };
  }
  setConfig(c2) {
    super.setConfig(c2);
    this._raw = c2.speakers;
  }
  updated(changed) {
    if (changed.has("hass") && this.hass) this._config.speakers = echoSpeakers(this._raw, this.hass);
    super.updated(changed);
  }
  _body() {
    this._config.speakers = echoSpeakers(this._raw, this.hass);
    const m2 = this._mediaCard();
    return m2 === J ? this._missing("Pick speakers") : m2;
  }
};
defineEcho("media", MeridianMedia);
var MeridianPlaylists = class extends EchoPiece {
  static getStubConfig() {
    return { playlists: "sensor.tablet_playlists" };
  }
  static getConfigForm() {
    return {
      schema: [{ name: "playlists", selector: { entity: { domain: "sensor" } } }],
      computeLabel: () => "Playlists sensor",
      computeHelper: () => "Plays on the speaker picked in the Meridian media card on this dashboard."
    };
  }
  getGridOptions() {
    return { columns: 12, rows: 6, min_rows: 3 };
  }
  _body() {
    if (!(this._config.speakers || []).length) {
      const m2 = allCards(lovelaceConfig()).find((c2) => c2.type === "custom:meridian-media");
      this._config.speakers = echoSpeakers(m2 && m2.speakers, this.hass);
    }
    const pl = this._playlists();
    return pl === J ? this._missing("Playlists") : Z`<div class="card bed-card bed-pl">${pl}</div>`;
  }
};
defineEcho("playlists", MeridianPlaylists);
var MeridianShoppingList = class extends EchoPiece {
  static getStubConfig(hass) {
    const t3 = hass && Object.keys(hass.states).find((id) => id.startsWith("todo."));
    return { todo: t3 || "todo.shopping_list" };
  }
  static getConfigForm() {
    return {
      schema: [{ name: "todo", selector: { entity: { domain: "todo" } } }],
      computeLabel: () => "To-do list",
      computeHelper: () => "Tap an item to tick it off. + adds one."
    };
  }
  getGridOptions() {
    return { columns: 12, rows: 6, min_rows: 3 };
  }
  _body() {
    if (!this._config.todo || !this._st(this._config.todo)) return this._missing("Pick a to-do list");
    return Z`<div class="echo-one">${this._shopping()}</div>`;
  }
};
defineEcho("shopping-list", MeridianShoppingList);
var MeridianRecipes = class extends EchoPiece {
  static getStubConfig() {
    return { recipes: "/local/norish" };
  }
  static getConfigForm() {
    return {
      schema: [{ name: "recipes", selector: { text: {} } }],
      computeLabel: () => "Recipe library folder",
      computeHelper: () => "Where tools/norish_sync.py writes the library. Best on a view of its own."
    };
  }
  _defaults() {
    return { recipes: "/local/norish" };
  }
  getGridOptions() {
    return { columns: 12, rows: 10, min_rows: 6 };
  }
  _body() {
    return Z`<div class="echo-recipes">${this._recipes()}</div>`;
  }
};
defineEcho("recipes", MeridianRecipes);
if (BUILD !== "show") {
  window.customCards = window.customCards || [];
  window.customCards.push(
    { type: "meridian-dock", name: "Meridian dock", description: "The Show's dock down the left, one button per view, plus photos, night clock, timers and now playing" },
    { type: "meridian-large-button", name: "Meridian large button", description: "A big square you tap to switch, with an optional pop-up", preview: true },
    { type: "meridian-large-sensor", name: "Meridian large sensor", description: "A big reading with its verdict, tinted in its colour", preview: true },
    { type: "meridian-large-tile", name: "Meridian large tile", description: "Weather, heat pump, speaker, a light's tall slider or a room's lights, at large size", preview: true },
    { type: "meridian-calendar", name: "Meridian calendar", description: "Date, date with weather, what's on, or the full month", preview: true },
    { type: "meridian-media", name: "Meridian media", description: "What's playing, the speaker it's on, and volume" },
    { type: "meridian-playlists", name: "Meridian playlists", description: "Your playlists, played on the media card's speaker" },
    { type: "meridian-recipes", name: "Meridian recipes", description: "Your Norish recipes: favourites, recently added and cookbooks", preview: false },
    { type: "meridian-shopping-list", name: "Meridian shopping list", description: "A to-do list's open items: tap to tick off, + to add", preview: true }
  );
}
var PIP_SAY = {
  idle: "Doing fine",
  happy: "Happy",
  hungry: "Hungry, feed me",
  thirsty: "A plant needs water",
  sleepy: "Getting sleepy",
  asleep: "Asleep",
  hot: "Too hot in here",
  cold: "Brr, it's cold",
  stuffy: "Stuffy air, open a window",
  rain: "Raining out",
  music: "Dancing",
  guests: "Guests!",
  tv: "Watching TV with you",
  sad: "Sad, give me a pet",
  angry: "Cross, nobody's been around",
  error: "Can't reach the house",
  listening: "Listening",
  thinking: "Thinking",
  speaking: "Talking"
};
var PIP_FONT = false;
var MeridianPip = class extends OverlookPiece {
  static getStubConfig() {
    return { prefix: "pip" };
  }
  getGridOptions() {
    return { columns: 12, rows: 2, min_columns: 6, min_rows: 2 };
  }
  getCardSize() {
    return 2;
  }
  connectedCallback() {
    super.connectedCallback();
    if (!PIP_FONT) {
      PIP_FONT = true;
      const l2 = document.createElement("link");
      l2.rel = "stylesheet";
      l2.href = "https://fonts.googleapis.com/css2?family=Silkscreen&display=swap";
      document.head.appendChild(l2);
    }
    this._pip = this._pip || createPip();
    this._t0 = this._t0 || performance.now();
    this._taps = [];
    const loop = (now) => {
      this._raf = requestAnimationFrame(loop);
      if (now - (this._last || 0) < (this._fullEl ? 50 : 100)) return;
      this._last = now;
      this._paint((now - this._t0) / 1e3);
    };
    this._raf = requestAnimationFrame(loop);
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    cancelAnimationFrame(this._raf);
    this._closeFull();
  }
  _ent(k2) {
    return this._st(`sensor.${this._config && this._config.prefix || "pip"}_${k2}`);
  }
  _mood() {
    const e2 = this._ent("mood");
    return !e2 || ["unavailable", "unknown"].includes(e2.state) || !PIP_SAY[e2.state] ? "error" : e2.state;
  }
  // ["birthday", "Happy birthday, Cameron!"] from sensor.pip_occasion (birthday_cameron, christmas, ...)
  _occasion() {
    const v2 = ((this._ent("occasion") || {}).state || "").toLowerCase();
    if (v2.startsWith("birthday")) {
      const who = v2.split("_")[1];
      return ["birthday", who ? `Happy birthday, ${who[0].toUpperCase()}${who.slice(1)}!` : "Happy birthday!"];
    }
    return [v2, {
      christmas: "Merry Christmas!",
      newyear: "Happy New Year!",
      halloween: "Happy Halloween!",
      valentines: "Happy Valentine's Day",
      easter: "Happy Easter!"
    }[v2] || ""];
  }
  _stats() {
    return ["water", "food", "fun", "rest"].map((k2) => {
      const v2 = Number((this._ent(k2) || {}).state);
      return isFinite(v2) ? Math.max(0, Math.min(1, v2 / 100)) : 0.5;
    });
  }
  _paint(t3) {
    if (!this.hass || !this._pip) return;
    const p2 = this._pip, stage = Number((this._ent("stage") || {}).state);
    p2.state = this._mood();
    p2.stage = isFinite(stage) ? stage : 2;
    p2.occasion = this._occasion()[0];
    const dpr = Math.min(2, window.devicePixelRatio || 1), stats = this._stats();
    for (const [cv, ring] of [
      [this.renderRoot && this.renderRoot.querySelector(".pip-tile canvas"), false],
      [this._fullEl && this._fullEl.querySelector("canvas"), true]
    ]) {
      if (!cv || !cv.clientWidth) continue;
      const W2 = Math.round(cv.clientWidth * dpr);
      if (cv.width !== W2) cv.width = cv.height = W2;
      const ctx = cv.getContext("2d");
      ctx.clearRect(0, 0, W2, W2);
      p2.frame(ctx, 0, 0, W2, t3, { ring, stats });
    }
  }
  _now() {
    return (performance.now() - this._t0) / 1e3;
  }
  _tap() {
    const t3 = this._now();
    this._pip.heart(t3);
    fireHaptic("light");
    this._taps = this._taps.filter((x3) => t3 - x3 < 3);
    this._taps.push(t3);
    if (this._taps.length >= 3) {
      this._taps = [];
      this._pet();
    }
  }
  _pet() {
    this._pip.pet(this._now());
    this.hass.callService("script", "turn_on", { entity_id: "script.pip_pet" });
  }
  _feed() {
    fireHaptic();
    this.hass.callService("script", "turn_on", { entity_id: "script.pip_feed" });
  }
  // the round screen, full size: built on <body> so no dashboard transform or overflow clips it
  _openFull() {
    if (this._fullEl) return;
    fireHaptic("light");
    const el = document.createElement("div");
    el.className = "meridian-pip-full";
    el.innerHTML = `<style>
      .meridian-pip-full { position: fixed; inset: 0; z-index: 9999; background: #000; color: #cfe6c2;
        display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 22px;
        padding: max(16px, env(safe-area-inset-top)) 16px max(16px, env(safe-area-inset-bottom));
        font-family: var(--paper-font-body1_-_font-family, system-ui, sans-serif); -webkit-tap-highlight-color: transparent; }
      .meridian-pip-full canvas { width: min(92vw, 62vh); aspect-ratio: 1; image-rendering: pixelated; touch-action: manipulation; cursor: pointer; }
      .meridian-pip-full .hint { font-size: 13px; opacity: .6; }
      .meridian-pip-full .acts { display: flex; gap: 12px; }
      .meridian-pip-full button { all: unset; display: flex; align-items: center; gap: 8px; padding: 12px 20px; border-radius: 999px;
        background: #1b2219; color: #cfe6c2; font-size: 16px; font-weight: 600; cursor: pointer; }
      .meridian-pip-full button:active { transform: scale(.97); }
      .meridian-pip-full ha-icon { --mdc-icon-size: 20px; }
    </style>
    <canvas aria-label="Pip. Tap three times to pet."></canvas>
    <div class="hint">Tap Pip three times to pet it. Shake your phone and it gets dizzy.</div>
    <div class="acts">
      <button data-a="pet"><ha-icon icon="mdi:hand-heart"></ha-icon>Pet</button>
      <button data-a="feed"><ha-icon icon="mdi:food-apple"></ha-icon>Feed</button>
      <button data-a="close"><ha-icon icon="mdi:close"></ha-icon>Close</button>
    </div>`;
    el.querySelector("canvas").addEventListener("click", (e2) => {
      e2.stopPropagation();
      this._tap();
    });
    el.querySelector(".acts").addEventListener("click", (e2) => {
      const a2 = e2.target.closest("button") && e2.target.closest("button").dataset.a;
      if (a2 === "pet") {
        fireHaptic();
        this._pet();
      }
      if (a2 === "feed") this._feed();
      if (a2 === "close") this._closeFull();
    });
    this._esc = (e2) => {
      if (e2.key === "Escape") this._closeFull();
    };
    window.addEventListener("keydown", this._esc);
    try {
      if (window.DeviceMotionEvent && DeviceMotionEvent.requestPermission) DeviceMotionEvent.requestPermission().catch(() => {
      });
    } catch (e2) {
    }
    this._motion = shakeDetector(() => {
      this._pip.shake(this._now());
      fireHaptic("heavy");
    });
    window.addEventListener("devicemotion", this._motion);
    document.body.appendChild(el);
    this._fullEl = el;
  }
  _closeFull() {
    if (!this._fullEl) return;
    this._fullEl.remove();
    this._fullEl = null;
    window.removeEventListener("keydown", this._esc);
    window.removeEventListener("devicemotion", this._motion);
  }
  render() {
    if (!this.hass || !this._config) return J;
    const m2 = this._mood(), S2 = this._pip && this._pip.STATES[m2], s2 = this._stats();
    const cols = this._pip ? this._pip.STAT_COL : [];
    return Z`<div class="phone piece">
      <button class="card pip-tile" @click=${() => this._openFull()}>
        <div class="pip-face"><canvas></canvas></div>
        <div class="pip-info">
          <div class="pip-name">Pip</div>
          <div class="pip-say" style="--hue:${S2 ? S2.hue : "var(--muted)"}">${["idle", "happy"].includes(m2) && this._occasion()[1] || PIP_SAY[m2]}</div>
          <div class="pip-bars">${["Water", "Food", "Fun", "Rest"].map((n2, i2) => Z`
            <div class="pip-bar" title="${n2} ${Math.round(s2[i2] * 100)}%"><i style="width:${Math.round(s2[i2] * 100)}%;background:${cols[i2]}"></i></div>`)}</div>
        </div>
      </button>
    </div>`;
  }
  static styles = [OverlookPiece.styles, o`
    .pip-tile { all: unset; box-sizing: border-box; display: flex; align-items: center; gap: 14px; width: 100%; height: 100%;
                padding: 10px 16px 10px 10px; cursor: pointer; background: var(--card); border: 1px solid var(--card-edge);
                border-radius: 30px; box-shadow: var(--shadow); color: var(--ink); -webkit-tap-highlight-color: transparent;
                backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); }
    .pip-tile:active { transform: scale(.985); }
    /* a fixed box: the canvas's pixel size follows its CSS size, so it must not size itself */
    .pip-face { position: relative; width: 104px; height: 104px; flex: none; border-radius: 22px; overflow: hidden; background: #000; }
    .pip-face canvas { position: absolute; inset: 0; width: 100%; height: 100%; image-rendering: pixelated; }
    .pip-info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 6px; }
    .pip-name { font-family: var(--display); font-weight: 700; font-size: 18px; letter-spacing: -0.01em; }
    .pip-say { font-size: 14px; font-weight: 600; color: color-mix(in srgb, var(--hue) 62%, var(--ink));
               white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .pip-bars { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-top: 2px; }
    .pip-bar { height: 6px; border-radius: 3px; overflow: hidden; background: color-mix(in srgb, var(--ink) 10%, transparent); }
    .pip-bar i { display: block; height: 100%; border-radius: 3px; }
  `];
};
definePhone("pip", MeridianPip);
var MeridianCountdown = class extends dt {
  static get properties() {
    return { hass: { attribute: false }, _now: { state: true } };
  }
  static getConfigForm() {
    return { schema: [
      { name: "target", required: true, selector: { text: {} } },
      { name: "image", selector: { text: {} } },
      { type: "grid", name: "", schema: [{ name: "when", selector: { text: {} } }, { name: "done", selector: { text: {} } }] }
    ], computeLabel: (s2) => ({ target: "Counts down to (ISO time, e.g. 2026-11-19T00:00:00+11:00)", image: "Artwork URL", when: "Caption", done: "Text once it's here" })[s2.name] };
  }
  static getStubConfig() {
    return { target: "2026-12-25T00:00:00+11:00", when: "Christmas Day" };
  }
  setConfig(c2) {
    if (!c2 || !c2.target) throw new Error("target is required");
    this._config = c2;
  }
  getCardSize() {
    return 5;
  }
  getGridOptions() {
    return { columns: "full", rows: "auto" };
  }
  connectedCallback() {
    super.connectedCallback();
    this._now = Date.now();
    this._t = setInterval(() => {
      this._now = Date.now();
    }, 1e3);
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this._t);
  }
  render() {
    if (!this._config) return J;
    const c2 = this._config, left = Math.max(0, Math.floor((Date.parse(c2.target) - (this._now || Date.now())) / 1e3));
    const two = (n2) => String(n2).padStart(2, "0");
    const units = [[Math.floor(left / 86400), "Days"], [Math.floor(left % 86400 / 3600), "Hours"], [Math.floor(left % 3600 / 60), "Mins"], [left % 60, "Secs"]];
    return Z`<ha-card>
      ${c2.image ? Z`<div class="art" style="background-image:url('${c2.image}')"></div>` : J}
      <div class="band">
        ${left > 0 ? Z`<div class="row">${units.map(([n2, l2], i2) => Z`${i2 ? Z`<i>:</i>` : J}<div class="u"><b>${two(n2)}</b><span>${l2}</span></div>`)}</div>` : Z`<div class="done">${c2.done || "It's here"}</div>`}
        ${c2.when ? Z`<div class="when">${c2.when}</div>` : J}
      </div></ha-card>`;
  }
  static styles = o`
    ha-card { overflow: hidden; border-radius: 26px; border: 0; background: #1b0f30; color: #fff; }
    .art { position: relative; aspect-ratio: 16 / 9; background: center top / cover no-repeat; }
    .art::after { content: ""; position: absolute; inset: auto 0 0 0; height: 45%; background: linear-gradient(to bottom, transparent, #2a1646); }
    .band { background: linear-gradient(to bottom, #2a1646, #1b0f30); padding: 2px 14px 16px; text-align: center; }
    .row { display: flex; justify-content: center; align-items: flex-start; gap: 4px; }
    .u { display: flex; flex-direction: column; align-items: center; min-width: 0; flex: 1; max-width: 92px; }
    b, i, .done { font-family: "Amazon Ember Display", "Amazon Ember", system-ui, sans-serif; font-weight: 800; font-style: normal;
      background: linear-gradient(to bottom, #ffd36b 0%, #ff8a3d 38%, #ff4f9a 72%, #b65cff 100%);
      -webkit-background-clip: text; background-clip: text; color: transparent; }
    b { font-size: clamp(36px, 13vw, 58px); line-height: 1; font-variant-numeric: tabular-nums; letter-spacing: -0.02em; }
    i { font-size: clamp(28px, 10vw, 44px); line-height: 1.1; opacity: 0.7; }
    .u span { margin-top: 6px; font-size: 11px; font-weight: 700; letter-spacing: 0.2em; text-transform: uppercase; color: rgba(255, 255, 255, 0.72); }
    .done { font-size: clamp(36px, 12vw, 56px); line-height: 1.1; padding: 6px 0; }
    .when { margin-top: 12px; font-size: 13px; font-weight: 600; letter-spacing: 0.06em; color: rgba(255, 255, 255, 0.8); }
  `;
};
definePhone("countdown", MeridianCountdown);
definePhone("weather", class extends MeridianWeather {
  connectedCallback() {
    super.connectedCallback();
    loadFonts(this.hass);
    this._hdr = setInterval(() => this._header(), 400);
    this._header();
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this._hdr);
    styleHuiRoot(this._root, "");
  }
  _header() {
    const r2 = this._root && this._root.isConnected ? this._root : findHuiRoot();
    if (r2 !== this._root) {
      styleHuiRoot(this._root, "");
      this._root = r2;
    }
    this._editing = !!(r2 && r2.lovelace && r2.lovelace.editMode);
    styleHuiRoot(r2, this._editing ? "" : HIDE_HEADER);
  }
  _menu() {
    if (this._editing) return J;
    return Z`<button class="menu" aria-label="Menu" @click=${() => {
      fireHaptic("light");
      this.dispatchEvent(new CustomEvent("hass-toggle-menu", { bubbles: true, composed: true }));
    }}><ha-icon icon="mdi:menu"></ha-icon></button>`;
  }
  static styles = [MeridianWeather.styles, o`
    .menu { flex: 0 0 auto; width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center;
            color: var(--muted); background: var(--card); box-shadow: var(--shadow); transition: transform 0.12s; }
    .menu ha-icon { --mdc-icon-size: 20px; }
    .menu:active { transform: scale(0.94); }`];
});
window.customCards = window.customCards || [];
if (BUILD === "phone" || BUILD === "all") window.customCards.push(
  { type: "meridian-tile", name: "Meridian tile", description: "A light, switch, speaker, heat pump, plant, sensor or scene, with its own pop-up", preview: true },
  { type: "meridian-heading", name: "Meridian room heading", description: "A room name with an all-lights button", preview: true },
  { type: "meridian-scenes", name: "Meridian scenes", description: "A row of scene buttons" },
  { type: "meridian-status", name: "Meridian status", description: "People, alerts and house readings as pills, each with a pop-up" },
  { type: "meridian-favourites", name: "Meridian favourites", description: "Your most-used controls for this time of day, picked by Home Assistant", preview: true },
  { type: "meridian-edit-button", name: "Meridian edit button", description: "Hides the dashboard header and puts an Edit dashboard button at the bottom" },
  { type: "meridian-sidebar", name: "Meridian sidebar", description: "A left nav rail with deep links into Home Assistant, in place of HA's own sidebar on this dashboard" },
  { type: "meridian-countdown", name: "Meridian countdown", description: "Counts down to a date and time, with artwork and big ticking digits" },
  { type: "meridian-weather", name: "Meridian weather", description: "A full weather page in the iOS Weather layout: warnings, next-hour rain, hourly, daily, radar and detail tiles" },
  { type: "meridian-pip", name: "Meridian Pip", description: "Pip the sprout: a tamagotchi pet that lives on the house's sensors. Tap to open, three taps to pet" }
);
if (BUILD === "show" || BUILD === "all") window.customCards.push({ type: "overlook-show", name: "Overlook Show", description: "Full-screen kitchen display" });
window.addEventListener("keydown", (e2) => {
  if (e2.code !== "Power") return;
  let a2 = document.activeElement;
  while (a2 && a2.shadowRoot && a2.shadowRoot.activeElement) a2 = a2.shadowRoot.activeElement;
  if (a2 && a2.blur) a2.blur();
}, true);
if (!document.getElementById("meridian-no-scrollbar")) {
  const st2 = document.createElement("style");
  st2.id = "meridian-no-scrollbar";
  st2.textContent = "@media (pointer: coarse) { html, body { scrollbar-width: none; } html::-webkit-scrollbar, body::-webkit-scrollbar { display: none; } }";
  document.head.appendChild(st2);
}
console.info(`%c ${BUILD === "phone" ? "meridian" : "overlook-show"} ${VERSION} `, "background:#1d5cf0;color:#fff;border-radius:4px");
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
