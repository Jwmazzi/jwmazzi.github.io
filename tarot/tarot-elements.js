/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const N = globalThis, F = N.ShadowRoot && (N.ShadyCSS === void 0 || N.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, W = Symbol(), Z = /* @__PURE__ */ new WeakMap();
let he = class {
  constructor(e, t, s) {
    if (this._$cssResult$ = !0, s !== W) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (F && e === void 0) {
      const s = t !== void 0 && t.length === 1;
      s && (e = Z.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), s && Z.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const fe = (n) => new he(typeof n == "string" ? n : n + "", void 0, W), $e = (n, ...e) => {
  const t = n.length === 1 ? n[0] : e.reduce((s, i, o) => s + ((r) => {
    if (r._$cssResult$ === !0) return r.cssText;
    if (typeof r == "number") return r;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + r + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(i) + n[o + 1], n[0]);
  return new he(t, n, W);
}, me = (n, e) => {
  if (F) n.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const s = document.createElement("style"), i = N.litNonce;
    i !== void 0 && s.setAttribute("nonce", i), s.textContent = t.cssText, n.appendChild(s);
  }
}, Q = F ? (n) => n : (n) => n instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const s of e.cssRules) t += s.cssText;
  return fe(t);
})(n) : n;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: ge, defineProperty: _e, getOwnPropertyDescriptor: ye, getOwnPropertyNames: ve, getOwnPropertySymbols: Ae, getPrototypeOf: be } = Object, m = globalThis, Y = m.trustedTypes, we = Y ? Y.emptyScript : "", L = m.reactiveElementPolyfillSupport, T = (n, e) => n, k = { toAttribute(n, e) {
  switch (e) {
    case Boolean:
      n = n ? we : null;
      break;
    case Object:
    case Array:
      n = n == null ? n : JSON.stringify(n);
  }
  return n;
}, fromAttribute(n, e) {
  let t = n;
  switch (e) {
    case Boolean:
      t = n !== null;
      break;
    case Number:
      t = n === null ? null : Number(n);
      break;
    case Object:
    case Array:
      try {
        t = JSON.parse(n);
      } catch {
        t = null;
      }
  }
  return t;
} }, q = (n, e) => !ge(n, e), G = { attribute: !0, type: String, converter: k, reflect: !1, useDefault: !1, hasChanged: q };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), m.litPropertyMetadata ?? (m.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let b = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = G) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const s = Symbol(), i = this.getPropertyDescriptor(e, s, t);
      i !== void 0 && _e(this.prototype, e, i);
    }
  }
  static getPropertyDescriptor(e, t, s) {
    const { get: i, set: o } = ye(this.prototype, e) ?? { get() {
      return this[t];
    }, set(r) {
      this[t] = r;
    } };
    return { get: i, set(r) {
      const l = i == null ? void 0 : i.call(this);
      o == null || o.call(this, r), this.requestUpdate(e, l, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? G;
  }
  static _$Ei() {
    if (this.hasOwnProperty(T("elementProperties"))) return;
    const e = be(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(T("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(T("properties"))) {
      const t = this.properties, s = [...ve(t), ...Ae(t)];
      for (const i of s) this.createProperty(i, t[i]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [s, i] of t) this.elementProperties.set(s, i);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, s] of this.elementProperties) {
      const i = this._$Eu(t, s);
      i !== void 0 && this._$Eh.set(i, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const s = new Set(e.flat(1 / 0).reverse());
      for (const i of s) t.unshift(Q(i));
    } else e !== void 0 && t.push(Q(e));
    return t;
  }
  static _$Eu(e, t) {
    const s = t.attribute;
    return s === !1 ? void 0 : typeof s == "string" ? s : typeof e == "string" ? e.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    var e;
    this._$ES = new Promise((t) => this.enableUpdating = t), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), (e = this.constructor.l) == null || e.forEach((t) => t(this));
  }
  addController(e) {
    var t;
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(e), this.renderRoot !== void 0 && this.isConnected && ((t = e.hostConnected) == null || t.call(e));
  }
  removeController(e) {
    var t;
    (t = this._$EO) == null || t.delete(e);
  }
  _$E_() {
    const e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
    for (const s of t.keys()) this.hasOwnProperty(s) && (e.set(s, this[s]), delete this[s]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return me(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    var e;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), (e = this._$EO) == null || e.forEach((t) => {
      var s;
      return (s = t.hostConnected) == null ? void 0 : s.call(t);
    });
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    var e;
    (e = this._$EO) == null || e.forEach((t) => {
      var s;
      return (s = t.hostDisconnected) == null ? void 0 : s.call(t);
    });
  }
  attributeChangedCallback(e, t, s) {
    this._$AK(e, s);
  }
  _$ET(e, t) {
    var o;
    const s = this.constructor.elementProperties.get(e), i = this.constructor._$Eu(e, s);
    if (i !== void 0 && s.reflect === !0) {
      const r = (((o = s.converter) == null ? void 0 : o.toAttribute) !== void 0 ? s.converter : k).toAttribute(t, s.type);
      this._$Em = e, r == null ? this.removeAttribute(i) : this.setAttribute(i, r), this._$Em = null;
    }
  }
  _$AK(e, t) {
    var o, r;
    const s = this.constructor, i = s._$Eh.get(e);
    if (i !== void 0 && this._$Em !== i) {
      const l = s.getPropertyOptions(i), a = typeof l.converter == "function" ? { fromAttribute: l.converter } : ((o = l.converter) == null ? void 0 : o.fromAttribute) !== void 0 ? l.converter : k;
      this._$Em = i;
      const c = a.fromAttribute(t, l.type);
      this[i] = c ?? ((r = this._$Ej) == null ? void 0 : r.get(i)) ?? c, this._$Em = null;
    }
  }
  requestUpdate(e, t, s, i = !1, o) {
    var r;
    if (e !== void 0) {
      const l = this.constructor;
      if (i === !1 && (o = this[e]), s ?? (s = l.getPropertyOptions(e)), !((s.hasChanged ?? q)(o, t) || s.useDefault && s.reflect && o === ((r = this._$Ej) == null ? void 0 : r.get(e)) && !this.hasAttribute(l._$Eu(e, s)))) return;
      this.C(e, t, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: s, reflect: i, wrapped: o }, r) {
    s && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(e) && (this._$Ej.set(e, r ?? t ?? this[e]), o !== !0 || r !== void 0) || (this._$AL.has(e) || (this.hasUpdated || s || (t = void 0), this._$AL.set(e, t)), i === !0 && this._$Em !== e && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(e));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (t) {
      Promise.reject(t);
    }
    const e = this.scheduleUpdate();
    return e != null && await e, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    var s;
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [o, r] of this._$Ep) this[o] = r;
        this._$Ep = void 0;
      }
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [o, r] of i) {
        const { wrapped: l } = r, a = this[o];
        l !== !0 || this._$AL.has(o) || a === void 0 || this.C(o, void 0, r, a);
      }
    }
    let e = !1;
    const t = this._$AL;
    try {
      e = this.shouldUpdate(t), e ? (this.willUpdate(t), (s = this._$EO) == null || s.forEach((i) => {
        var o;
        return (o = i.hostUpdate) == null ? void 0 : o.call(i);
      }), this.update(t)) : this._$EM();
    } catch (i) {
      throw e = !1, this._$EM(), i;
    }
    e && this._$AE(t);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    var t;
    (t = this._$EO) == null || t.forEach((s) => {
      var i;
      return (i = s.hostUpdated) == null ? void 0 : i.call(s);
    }), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(e) {
    return !0;
  }
  update(e) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((t) => this._$ET(t, this[t]))), this._$EM();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
};
b.elementStyles = [], b.shadowRootOptions = { mode: "open" }, b[T("elementProperties")] = /* @__PURE__ */ new Map(), b[T("finalized")] = /* @__PURE__ */ new Map(), L == null || L({ ReactiveElement: b }), (m.reactiveElementVersions ?? (m.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const x = globalThis, ee = (n) => n, j = x.trustedTypes, te = j ? j.createPolicy("lit-html", { createHTML: (n) => n }) : void 0, ce = "$lit$", $ = `lit$${Math.random().toFixed(9).slice(2)}$`, de = "?" + $, Ee = `<${de}>`, v = document, U = () => v.createComment(""), O = (n) => n === null || typeof n != "object" && typeof n != "function", J = Array.isArray, Se = (n) => J(n) || typeof (n == null ? void 0 : n[Symbol.iterator]) == "function", V = `[ 	
\f\r]`, S = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, se = /-->/g, ie = />/g, g = RegExp(`>|${V}(?:([^\\s"'>=/]+)(${V}*=${V}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), ne = /'/g, re = /"/g, pe = /^(?:script|style|textarea|title)$/i, Ce = (n) => (e, ...t) => ({ _$litType$: n, strings: e, values: t }), C = Ce(1), w = Symbol.for("lit-noChange"), d = Symbol.for("lit-nothing"), oe = /* @__PURE__ */ new WeakMap(), _ = v.createTreeWalker(v, 129);
function ue(n, e) {
  if (!J(n) || !n.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return te !== void 0 ? te.createHTML(e) : e;
}
const Te = (n, e) => {
  const t = n.length - 1, s = [];
  let i, o = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", r = S;
  for (let l = 0; l < t; l++) {
    const a = n[l];
    let c, p, h = -1, u = 0;
    for (; u < a.length && (r.lastIndex = u, p = r.exec(a), p !== null); ) u = r.lastIndex, r === S ? p[1] === "!--" ? r = se : p[1] !== void 0 ? r = ie : p[2] !== void 0 ? (pe.test(p[2]) && (i = RegExp("</" + p[2], "g")), r = g) : p[3] !== void 0 && (r = g) : r === g ? p[0] === ">" ? (r = i ?? S, h = -1) : p[1] === void 0 ? h = -2 : (h = r.lastIndex - p[2].length, c = p[1], r = p[3] === void 0 ? g : p[3] === '"' ? re : ne) : r === re || r === ne ? r = g : r === se || r === ie ? r = S : (r = g, i = void 0);
    const f = r === g && n[l + 1].startsWith("/>") ? " " : "";
    o += r === S ? a + Ee : h >= 0 ? (s.push(c), a.slice(0, h) + ce + a.slice(h) + $ + f) : a + $ + (h === -2 ? l : f);
  }
  return [ue(n, o + (n[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), s];
};
class I {
  constructor({ strings: e, _$litType$: t }, s) {
    let i;
    this.parts = [];
    let o = 0, r = 0;
    const l = e.length - 1, a = this.parts, [c, p] = Te(e, t);
    if (this.el = I.createElement(c, s), _.currentNode = this.el.content, t === 2 || t === 3) {
      const h = this.el.content.firstChild;
      h.replaceWith(...h.childNodes);
    }
    for (; (i = _.nextNode()) !== null && a.length < l; ) {
      if (i.nodeType === 1) {
        if (i.hasAttributes()) for (const h of i.getAttributeNames()) if (h.endsWith(ce)) {
          const u = p[r++], f = i.getAttribute(h).split($), R = /([.?@])?(.*)/.exec(u);
          a.push({ type: 1, index: o, name: R[2], strings: f, ctor: R[1] === "." ? Pe : R[1] === "?" ? Ue : R[1] === "@" ? Oe : z }), i.removeAttribute(h);
        } else h.startsWith($) && (a.push({ type: 6, index: o }), i.removeAttribute(h));
        if (pe.test(i.tagName)) {
          const h = i.textContent.split($), u = h.length - 1;
          if (u > 0) {
            i.textContent = j ? j.emptyScript : "";
            for (let f = 0; f < u; f++) i.append(h[f], U()), _.nextNode(), a.push({ type: 2, index: ++o });
            i.append(h[u], U());
          }
        }
      } else if (i.nodeType === 8) if (i.data === de) a.push({ type: 2, index: o });
      else {
        let h = -1;
        for (; (h = i.data.indexOf($, h + 1)) !== -1; ) a.push({ type: 7, index: o }), h += $.length - 1;
      }
      o++;
    }
  }
  static createElement(e, t) {
    const s = v.createElement("template");
    return s.innerHTML = e, s;
  }
}
function E(n, e, t = n, s) {
  var r, l;
  if (e === w) return e;
  let i = s !== void 0 ? (r = t._$Co) == null ? void 0 : r[s] : t._$Cl;
  const o = O(e) ? void 0 : e._$litDirective$;
  return (i == null ? void 0 : i.constructor) !== o && ((l = i == null ? void 0 : i._$AO) == null || l.call(i, !1), o === void 0 ? i = void 0 : (i = new o(n), i._$AT(n, t, s)), s !== void 0 ? (t._$Co ?? (t._$Co = []))[s] = i : t._$Cl = i), i !== void 0 && (e = E(n, i._$AS(n, e.values), i, s)), e;
}
class xe {
  constructor(e, t) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: t }, parts: s } = this._$AD, i = ((e == null ? void 0 : e.creationScope) ?? v).importNode(t, !0);
    _.currentNode = i;
    let o = _.nextNode(), r = 0, l = 0, a = s[0];
    for (; a !== void 0; ) {
      if (r === a.index) {
        let c;
        a.type === 2 ? c = new M(o, o.nextSibling, this, e) : a.type === 1 ? c = new a.ctor(o, a.name, a.strings, this, e) : a.type === 6 && (c = new Ie(o, this, e)), this._$AV.push(c), a = s[++l];
      }
      r !== (a == null ? void 0 : a.index) && (o = _.nextNode(), r++);
    }
    return _.currentNode = v, i;
  }
  p(e) {
    let t = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(e, s, t), t += s.strings.length - 2) : s._$AI(e[t])), t++;
  }
}
class M {
  get _$AU() {
    var e;
    return ((e = this._$AM) == null ? void 0 : e._$AU) ?? this._$Cv;
  }
  constructor(e, t, s, i) {
    this.type = 2, this._$AH = d, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = s, this.options = i, this._$Cv = (i == null ? void 0 : i.isConnected) ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const t = this._$AM;
    return t !== void 0 && (e == null ? void 0 : e.nodeType) === 11 && (e = t.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, t = this) {
    e = E(this, e, t), O(e) ? e === d || e == null || e === "" ? (this._$AH !== d && this._$AR(), this._$AH = d) : e !== this._$AH && e !== w && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Se(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== d && O(this._$AH) ? this._$AA.nextSibling.data = e : this.T(v.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    var o;
    const { values: t, _$litType$: s } = e, i = typeof s == "number" ? this._$AC(e) : (s.el === void 0 && (s.el = I.createElement(ue(s.h, s.h[0]), this.options)), s);
    if (((o = this._$AH) == null ? void 0 : o._$AD) === i) this._$AH.p(t);
    else {
      const r = new xe(i, this), l = r.u(this.options);
      r.p(t), this.T(l), this._$AH = r;
    }
  }
  _$AC(e) {
    let t = oe.get(e.strings);
    return t === void 0 && oe.set(e.strings, t = new I(e)), t;
  }
  k(e) {
    J(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let s, i = 0;
    for (const o of e) i === t.length ? t.push(s = new M(this.O(U()), this.O(U()), this, this.options)) : s = t[i], s._$AI(o), i++;
    i < t.length && (this._$AR(s && s._$AB.nextSibling, i), t.length = i);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    var s;
    for ((s = this._$AP) == null ? void 0 : s.call(this, !1, !0, t); e !== this._$AB; ) {
      const i = ee(e).nextSibling;
      ee(e).remove(), e = i;
    }
  }
  setConnected(e) {
    var t;
    this._$AM === void 0 && (this._$Cv = e, (t = this._$AP) == null || t.call(this, e));
  }
}
class z {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, s, i, o) {
    this.type = 1, this._$AH = d, this._$AN = void 0, this.element = e, this.name = t, this._$AM = i, this.options = o, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = d;
  }
  _$AI(e, t = this, s, i) {
    const o = this.strings;
    let r = !1;
    if (o === void 0) e = E(this, e, t, 0), r = !O(e) || e !== this._$AH && e !== w, r && (this._$AH = e);
    else {
      const l = e;
      let a, c;
      for (e = o[0], a = 0; a < o.length - 1; a++) c = E(this, l[s + a], t, a), c === w && (c = this._$AH[a]), r || (r = !O(c) || c !== this._$AH[a]), c === d ? e = d : e !== d && (e += (c ?? "") + o[a + 1]), this._$AH[a] = c;
    }
    r && !i && this.j(e);
  }
  j(e) {
    e === d ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Pe extends z {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === d ? void 0 : e;
  }
}
class Ue extends z {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== d);
  }
}
class Oe extends z {
  constructor(e, t, s, i, o) {
    super(e, t, s, i, o), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = E(this, e, t, 0) ?? d) === w) return;
    const s = this._$AH, i = e === d && s !== d || e.capture !== s.capture || e.once !== s.once || e.passive !== s.passive, o = e !== d && (s === d || i);
    i && this.element.removeEventListener(this.name, this, s), o && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    var t;
    typeof this._$AH == "function" ? this._$AH.call(((t = this.options) == null ? void 0 : t.host) ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Ie {
  constructor(e, t, s) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    E(this, e);
  }
}
const X = x.litHtmlPolyfillSupport;
X == null || X(I, M), (x.litHtmlVersions ?? (x.litHtmlVersions = [])).push("3.3.3");
const Me = (n, e, t) => {
  const s = (t == null ? void 0 : t.renderBefore) ?? e;
  let i = s._$litPart$;
  if (i === void 0) {
    const o = (t == null ? void 0 : t.renderBefore) ?? null;
    s._$litPart$ = i = new M(e.insertBefore(U(), o), o, void 0, t ?? {});
  }
  return i._$AI(n), i;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const y = globalThis;
class P extends b {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var t;
    const e = super.createRenderRoot();
    return (t = this.renderOptions).renderBefore ?? (t.renderBefore = e.firstChild), e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Me(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    var e;
    super.connectedCallback(), (e = this._$Do) == null || e.setConnected(!0);
  }
  disconnectedCallback() {
    var e;
    super.disconnectedCallback(), (e = this._$Do) == null || e.setConnected(!1);
  }
  render() {
    return w;
  }
}
var le;
P._$litElement$ = !0, P.finalized = !0, (le = y.litElementHydrateSupport) == null || le.call(y, { LitElement: P });
const B = y.litElementPolyfillSupport;
B == null || B({ LitElement: P });
(y.litElementVersions ?? (y.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const He = (n) => (e, t) => {
  t !== void 0 ? t.addInitializer(() => {
    customElements.define(n, e);
  }) : customElements.define(n, e);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Re = { attribute: !0, type: String, converter: k, reflect: !1, hasChanged: q }, Ne = (n = Re, e, t) => {
  const { kind: s, metadata: i } = t;
  let o = globalThis.litPropertyMetadata.get(i);
  if (o === void 0 && globalThis.litPropertyMetadata.set(i, o = /* @__PURE__ */ new Map()), s === "setter" && ((n = Object.create(n)).wrapped = !0), o.set(t.name, n), s === "accessor") {
    const { name: r } = t;
    return { set(l) {
      const a = e.get.call(this);
      e.set.call(this, l), this.requestUpdate(r, a, n, !0, l);
    }, init(l) {
      return l !== void 0 && this.C(r, void 0, n, l), l;
    } };
  }
  if (s === "setter") {
    const { name: r } = t;
    return function(l) {
      const a = this[r];
      e.call(this, l), this.requestUpdate(r, a, n, !0, l);
    };
  }
  throw Error("Unsupported decorator location: " + s);
};
function D(n) {
  return (e, t) => typeof t == "object" ? Ne(n, e, t) : ((s, i, o) => {
    const r = i.hasOwnProperty(o);
    return i.constructor.createProperty(o, s), r ? Object.getOwnPropertyDescriptor(i, o) : void 0;
  })(n, e, t);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function ke(n) {
  return D({ ...n, state: !0, attribute: !1 });
}
const K = (n) => n.toLowerCase().replace(/\s+/g, "-"), je = [
  "0",
  "I",
  "II",
  "III",
  "IV",
  "V",
  "VI",
  "VII",
  "VIII",
  "IX",
  "X",
  "XI",
  "XII",
  "XIII",
  "XIV",
  "XV",
  "XVI",
  "XVII",
  "XVIII",
  "XIX",
  "XX",
  "XXI"
], ze = [
  ["The Fool", "beginnings, spontaneity, leap of faith", "recklessness, hesitation, naivety"],
  ["The Magician", "willpower, skill, manifestation", "manipulation, untapped talent"],
  ["The High Priestess", "intuition, mystery, inner knowing", "secrets, disconnected from intuition"],
  ["The Empress", "abundance, nurturing, creativity", "dependence, creative block"],
  ["The Emperor", "structure, authority, stability", "rigidity, domination"],
  ["The Hierophant", "tradition, guidance, convention", "rebellion, unconventional paths"],
  ["The Lovers", "union, values, choices", "disharmony, misalignment"],
  ["The Chariot", "determination, control, victory", "lack of direction, aggression"],
  ["Strength", "courage, patience, compassion", "self-doubt, raw emotion"],
  ["The Hermit", "solitude, reflection, seeking", "isolation, withdrawal"],
  ["Wheel of Fortune", "cycles, change, destiny", "bad luck, resisting change"],
  ["Justice", "fairness, truth, accountability", "unfairness, avoidance"],
  ["The Hanged Man", "surrender, new perspective, pause", "stalling, needless sacrifice"],
  ["Death", "endings, transformation, release", "resistance to change, stagnation"],
  ["Temperance", "balance, moderation, patience", "excess, imbalance"],
  ["The Devil", "attachment, shadow, temptation", "release, reclaiming power"],
  ["The Tower", "upheaval, revelation, sudden change", "avoiding disaster, fear of change"],
  ["The Star", "hope, renewal, serenity", "discouragement, lost faith"],
  ["The Moon", "illusion, intuition, the unconscious", "clarity emerging, confusion lifting"],
  ["The Sun", "joy, vitality, success", "temporary sadness, dimmed optimism"],
  ["Judgement", "reckoning, calling, absolution", "self-doubt, ignoring the call"],
  ["The World", "completion, wholeness, achievement", "unfinished business, delays"]
], De = [
  ["Ace", "new opportunity, potential", "missed chance, delay"],
  ["Two", "balance, partnership, choice", "imbalance, indecision"],
  ["Three", "growth, collaboration, expression", "obstacles, poor teamwork"],
  ["Four", "stability, rest, foundations", "stagnation, restlessness"],
  ["Five", "conflict, challenge, loss", "recovery, resolving conflict"],
  ["Six", "harmony, progress, generosity", "stalled progress, imbalance"],
  ["Seven", "assessment, perseverance, reflection", "impatience, giving up"],
  ["Eight", "movement, mastery, change", "burnout, blocked effort"],
  ["Nine", "near completion, resilience, solitude", "exhaustion, anxiety"],
  ["Ten", "culmination, completion, burden", "overload, release"],
  ["Page", "curiosity, messages, learning", "immaturity, hesitation"],
  ["Knight", "action, pursuit, momentum", "impulsiveness, stalling"],
  ["Queen", "nurturing mastery, maturity", "insecurity, smothering"],
  ["King", "authority, command, experience", "misuse of power, rigidity"]
], ae = {
  wands: "passion, drive, creativity",
  cups: "emotion, relationships, intuition",
  swords: "intellect, truth, conflict",
  pentacles: "work, money, the material world"
}, Le = ze.map(([n, e, t], s) => ({
  slug: K(n),
  name: n,
  suit: "major",
  label: je[s],
  upright: e,
  reversed: t
})), Ve = Object.keys(ae).flatMap(
  (n) => De.map(([e, t, s]) => ({
    slug: K(`${e} of ${n}`),
    name: `${e} of ${n[0].toUpperCase()}${n.slice(1)}`,
    suit: n,
    label: e,
    upright: `${t} (${ae[n]})`,
    reversed: s
  }))
), Xe = [...Le, ...Ve], Be = new Map(Xe.map((n) => [n.slug, n]));
function Fe(n) {
  return Be.get(K(n.trim().replace(/_/g, " ")));
}
var We = Object.defineProperty, qe = Object.getOwnPropertyDescriptor, H = (n, e, t, s) => {
  for (var i = s > 1 ? void 0 : s ? qe(e, t) : e, o = n.length - 1, r; o >= 0; o--)
    (r = n[o]) && (i = (s ? r(e, t, i) : r(i)) || i);
  return s && i && We(e, t, i), i;
};
const Je = {
  major: "✦",
  wands: "𓋹",
  cups: "♥",
  swords: "⚔",
  pentacles: "⬟"
}, Ke = {
  major: "#6b4fa0",
  wands: "#c2561d",
  cups: "#2b6cb0",
  swords: "#5a6b7b",
  pentacles: "#2f855a"
}, Ze = "Pamela Colman Smith, 1910";
let A = class extends P {
  constructor() {
    super(...arguments), this.name = "", this.reversed = !1, this.position = "", this._artFailed = !1;
  }
  willUpdate(n) {
    n.has("name") && (this._artFailed = !1);
  }
  /**
   * Images ship next to this module in ./cards/, so the URL resolves wherever
   * it is hosted. The path is built in a variable on purpose: a literal
   * `new URL("./...", import.meta.url)` makes the bundler inline every image
   * into the JavaScript (see vite.config.ts).
   */
  _artUrl(n) {
    const e = `./cards/${n}.webp`;
    return new URL(e, import.meta.url).href;
  }
  render() {
    const n = Fe(this.name);
    if (!n)
      return C`<p class="error">Unknown card: “${this.name}”</p>`;
    const e = `${n.name}${this.reversed ? ", reversed" : ""}`;
    return C`
      <figure
        style="--accent: var(--tarot-card-accent, ${Ke[n.suit]})"
      >
        ${this.position ? C`<div class="position">${this.position}</div>` : null}
        ${this._artFailed ? C`<div class="card" part="card" role="img" aria-label=${e}>
              <span class="label">${n.label}</span>
              <span class="symbol">${Je[n.suit]}</span>
              <span class="title">${n.name}</span>
            </div>` : C`<div class="card art" part="card">
              <img
                src=${this._artUrl(n.slug)}
                alt=${e}
                title="${n.name} — ${Ze}"
                loading="lazy"
                decoding="async"
                @error=${() => this._artFailed = !0}
              />
            </div>`}
        <figcaption part="notes"><slot></slot></figcaption>
      </figure>
    `;
  }
};
A.styles = $e`
    :host {
      display: inline-block;
      vertical-align: top;
      margin: 0.5rem;
      text-align: center;
      font-family: inherit;
    }
    figure {
      margin: 0;
      width: var(--tarot-card-width, 140px);
    }
    .position {
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      opacity: 0.7;
      margin-bottom: 0.35rem;
    }
    .card {
      aspect-ratio: 111 / 192;
      border-radius: 8px;
      border: 2px solid var(--accent);
      background: color-mix(in srgb, var(--accent) 12%, #fdf8ee);
      color: #2a2438;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      padding: 0.6rem 0.4rem;
      box-sizing: border-box;
      transition: transform 0.4s ease;
    }
    .card.art {
      display: block;
      padding: 0;
      border: none;
      overflow: hidden;
      box-shadow: 0 1px 4px rgb(0 0 0 / 0.3);
    }
    .card.art img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    :host([reversed]) .card {
      transform: rotate(180deg);
    }
    .label {
      font-size: 1.1rem;
      font-weight: 600;
    }
    .symbol {
      font-size: 2.6rem;
      line-height: 1;
      color: var(--accent);
    }
    .title {
      font-size: 0.85rem;
      font-weight: 600;
      line-height: 1.2;
    }
    figcaption {
      margin-top: 0.8rem;
      font-size: 0.8rem;
      opacity: 0.8;
      font-style: italic;
    }
    .error {
      color: #b00020;
      font-size: 0.85rem;
    }
  `;
H([
  D({ type: String })
], A.prototype, "name", 2);
H([
  D({ type: Boolean, reflect: !0 })
], A.prototype, "reversed", 2);
H([
  D({ type: String })
], A.prototype, "position", 2);
H([
  ke()
], A.prototype, "_artFailed", 2);
A = H([
  He("tarot-card")
], A);
export {
  Xe as CARDS,
  A as TarotCard,
  Fe as findCard
};
