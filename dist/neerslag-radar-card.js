const L = globalThis, W = L.ShadowRoot && (L.ShadyCSS === void 0 || L.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, V = /* @__PURE__ */ Symbol(), Y = /* @__PURE__ */ new WeakMap();
let ct = class {
  constructor(t, e, i) {
    if (this._$cssResult$ = !0, i !== V) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (W && t === void 0) {
      const i = e !== void 0 && e.length === 1;
      i && (t = Y.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), i && Y.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const xt = (s) => new ct(typeof s == "string" ? s : s + "", void 0, V), dt = (s, ...t) => {
  const e = s.length === 1 ? s[0] : t.reduce((i, r, n) => i + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(r) + s[n + 1], s[0]);
  return new ct(e, s, V);
}, wt = (s, t) => {
  if (W) s.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const i = document.createElement("style"), r = L.litNonce;
    r !== void 0 && i.setAttribute("nonce", r), i.textContent = e.cssText, s.appendChild(i);
  }
}, J = W ? (s) => s : (s) => s instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const i of t.cssRules) e += i.cssText;
  return xt(e);
})(s) : s;
const { is: Et, defineProperty: Ct, getOwnPropertyDescriptor: St, getOwnPropertyNames: kt, getOwnPropertySymbols: Mt, getPrototypeOf: Pt } = Object, z = globalThis, Q = z.trustedTypes, Nt = Q ? Q.emptyScript : "", Tt = z.reactiveElementPolyfillSupport, k = (s, t) => s, F = { toAttribute(s, t) {
  switch (t) {
    case Boolean:
      s = s ? Nt : null;
      break;
    case Object:
    case Array:
      s = s == null ? s : JSON.stringify(s);
  }
  return s;
}, fromAttribute(s, t) {
  let e = s;
  switch (t) {
    case Boolean:
      e = s !== null;
      break;
    case Number:
      e = s === null ? null : Number(s);
      break;
    case Object:
    case Array:
      try {
        e = JSON.parse(s);
      } catch {
        e = null;
      }
  }
  return e;
} }, ut = (s, t) => !Et(s, t), tt = { attribute: !0, type: String, converter: F, reflect: !1, useDefault: !1, hasChanged: ut };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), z.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let w = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = tt) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const i = /* @__PURE__ */ Symbol(), r = this.getPropertyDescriptor(t, i, e);
      r !== void 0 && Ct(this.prototype, t, r);
    }
  }
  static getPropertyDescriptor(t, e, i) {
    const { get: r, set: n } = St(this.prototype, t) ?? { get() {
      return this[e];
    }, set(o) {
      this[e] = o;
    } };
    return { get: r, set(o) {
      const a = r?.call(this);
      n?.call(this, o), this.requestUpdate(t, a, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? tt;
  }
  static _$Ei() {
    if (this.hasOwnProperty(k("elementProperties"))) return;
    const t = Pt(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(k("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(k("properties"))) {
      const e = this.properties, i = [...kt(e), ...Mt(e)];
      for (const r of i) this.createProperty(r, e[r]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const e = litPropertyMetadata.get(t);
      if (e !== void 0) for (const [i, r] of e) this.elementProperties.set(i, r);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [e, i] of this.elementProperties) {
      const r = this._$Eu(e, i);
      r !== void 0 && this._$Eh.set(r, e);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const e = [];
    if (Array.isArray(t)) {
      const i = new Set(t.flat(1 / 0).reverse());
      for (const r of i) e.unshift(J(r));
    } else t !== void 0 && e.push(J(t));
    return e;
  }
  static _$Eu(t, e) {
    const i = e.attribute;
    return i === !1 ? void 0 : typeof i == "string" ? i : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t) => this.enableUpdating = t), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t) => t(this));
  }
  addController(t) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(t), this.renderRoot !== void 0 && this.isConnected && t.hostConnected?.();
  }
  removeController(t) {
    this._$EO?.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), e = this.constructor.elementProperties;
    for (const i of e.keys()) this.hasOwnProperty(i) && (t.set(i, this[i]), delete this[i]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return wt(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((t) => t.hostConnected?.());
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t) => t.hostDisconnected?.());
  }
  attributeChangedCallback(t, e, i) {
    this._$AK(t, i);
  }
  _$ET(t, e) {
    const i = this.constructor.elementProperties.get(t), r = this.constructor._$Eu(t, i);
    if (r !== void 0 && i.reflect === !0) {
      const n = (i.converter?.toAttribute !== void 0 ? i.converter : F).toAttribute(e, i.type);
      this._$Em = t, n == null ? this.removeAttribute(r) : this.setAttribute(r, n), this._$Em = null;
    }
  }
  _$AK(t, e) {
    const i = this.constructor, r = i._$Eh.get(t);
    if (r !== void 0 && this._$Em !== r) {
      const n = i.getPropertyOptions(r), o = typeof n.converter == "function" ? { fromAttribute: n.converter } : n.converter?.fromAttribute !== void 0 ? n.converter : F;
      this._$Em = r;
      const a = o.fromAttribute(e, n.type);
      this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
    }
  }
  requestUpdate(t, e, i, r = !1, n) {
    if (t !== void 0) {
      const o = this.constructor;
      if (r === !1 && (n = this[t]), i ??= o.getPropertyOptions(t), !((i.hasChanged ?? ut)(n, e) || i.useDefault && i.reflect && n === this._$Ej?.get(t) && !this.hasAttribute(o._$Eu(t, i)))) return;
      this.C(t, e, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: i, reflect: r, wrapped: n }, o) {
    i && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, o ?? e ?? this[t]), n !== !0 || o !== void 0) || (this._$AL.has(t) || (this.hasUpdated || i || (e = void 0), this._$AL.set(t, e)), r === !0 && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (e) {
      Promise.reject(e);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [r, n] of this._$Ep) this[r] = n;
        this._$Ep = void 0;
      }
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [r, n] of i) {
        const { wrapped: o } = n, a = this[r];
        o !== !0 || this._$AL.has(r) || a === void 0 || this.C(r, void 0, n, a);
      }
    }
    let t = !1;
    const e = this._$AL;
    try {
      t = this.shouldUpdate(e), t ? (this.willUpdate(e), this._$EO?.forEach((i) => i.hostUpdate?.()), this.update(e)) : this._$EM();
    } catch (i) {
      throw t = !1, this._$EM(), i;
    }
    t && this._$AE(e);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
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
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
w.elementStyles = [], w.shadowRootOptions = { mode: "open" }, w[k("elementProperties")] = /* @__PURE__ */ new Map(), w[k("finalized")] = /* @__PURE__ */ new Map(), Tt?.({ ReactiveElement: w }), (z.reactiveElementVersions ??= []).push("2.1.2");
const K = globalThis, et = (s) => s, H = K.trustedTypes, it = H ? H.createPolicy("lit-html", { createHTML: (s) => s }) : void 0, pt = "$lit$", v = `lit$${Math.random().toFixed(9).slice(2)}$`, ft = "?" + v, Ut = `<${ft}>`, x = document, P = () => x.createComment(""), N = (s) => s === null || typeof s != "object" && typeof s != "function", Z = Array.isArray, Ot = (s) => Z(s) || typeof s?.[Symbol.iterator] == "function", j = `[ 	
\f\r]`, S = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, st = /-->/g, rt = />/g, y = RegExp(`>|${j}(?:([^\\s"'>=/]+)(${j}*=${j}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), nt = /'/g, ot = /"/g, mt = /^(?:script|style|textarea|title)$/i, $t = (s) => (t, ...e) => ({ _$litType$: s, strings: t, values: e }), $ = $t(1), b = $t(2), _ = /* @__PURE__ */ Symbol.for("lit-noChange"), p = /* @__PURE__ */ Symbol.for("lit-nothing"), at = /* @__PURE__ */ new WeakMap(), A = x.createTreeWalker(x, 129);
function gt(s, t) {
  if (!Z(s) || !s.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return it !== void 0 ? it.createHTML(t) : t;
}
const Rt = (s, t) => {
  const e = s.length - 1, i = [];
  let r, n = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = S;
  for (let a = 0; a < e; a++) {
    const h = s[a];
    let c, u, l = -1, m = 0;
    for (; m < h.length && (o.lastIndex = m, u = o.exec(h), u !== null); ) m = o.lastIndex, o === S ? u[1] === "!--" ? o = st : u[1] !== void 0 ? o = rt : u[2] !== void 0 ? (mt.test(u[2]) && (r = RegExp("</" + u[2], "g")), o = y) : u[3] !== void 0 && (o = y) : o === y ? u[0] === ">" ? (o = r ?? S, l = -1) : u[1] === void 0 ? l = -2 : (l = o.lastIndex - u[2].length, c = u[1], o = u[3] === void 0 ? y : u[3] === '"' ? ot : nt) : o === ot || o === nt ? o = y : o === st || o === rt ? o = S : (o = y, r = void 0);
    const g = o === y && s[a + 1].startsWith("/>") ? " " : "";
    n += o === S ? h + Ut : l >= 0 ? (i.push(c), h.slice(0, l) + pt + h.slice(l) + v + g) : h + v + (l === -2 ? a : g);
  }
  return [gt(s, n + (s[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), i];
};
class T {
  constructor({ strings: t, _$litType$: e }, i) {
    let r;
    this.parts = [];
    let n = 0, o = 0;
    const a = t.length - 1, h = this.parts, [c, u] = Rt(t, e);
    if (this.el = T.createElement(c, i), A.currentNode = this.el.content, e === 2 || e === 3) {
      const l = this.el.content.firstChild;
      l.replaceWith(...l.childNodes);
    }
    for (; (r = A.nextNode()) !== null && h.length < a; ) {
      if (r.nodeType === 1) {
        if (r.hasAttributes()) for (const l of r.getAttributeNames()) if (l.endsWith(pt)) {
          const m = u[o++], g = r.getAttribute(l).split(v), R = /([.?@])?(.*)/.exec(m);
          h.push({ type: 1, index: n, name: R[2], strings: g, ctor: R[1] === "." ? Ht : R[1] === "?" ? It : R[1] === "@" ? zt : D }), r.removeAttribute(l);
        } else l.startsWith(v) && (h.push({ type: 6, index: n }), r.removeAttribute(l));
        if (mt.test(r.tagName)) {
          const l = r.textContent.split(v), m = l.length - 1;
          if (m > 0) {
            r.textContent = H ? H.emptyScript : "";
            for (let g = 0; g < m; g++) r.append(l[g], P()), A.nextNode(), h.push({ type: 2, index: ++n });
            r.append(l[m], P());
          }
        }
      } else if (r.nodeType === 8) if (r.data === ft) h.push({ type: 2, index: n });
      else {
        let l = -1;
        for (; (l = r.data.indexOf(v, l + 1)) !== -1; ) h.push({ type: 7, index: n }), l += v.length - 1;
      }
      n++;
    }
  }
  static createElement(t, e) {
    const i = x.createElement("template");
    return i.innerHTML = t, i;
  }
}
function C(s, t, e = s, i) {
  if (t === _) return t;
  let r = i !== void 0 ? e._$Co?.[i] : e._$Cl;
  const n = N(t) ? void 0 : t._$litDirective$;
  return r?.constructor !== n && (r?._$AO?.(!1), n === void 0 ? r = void 0 : (r = new n(s), r._$AT(s, e, i)), i !== void 0 ? (e._$Co ??= [])[i] = r : e._$Cl = r), r !== void 0 && (t = C(s, r._$AS(s, t.values), r, i)), t;
}
class Lt {
  constructor(t, e) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = e;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: e }, parts: i } = this._$AD, r = (t?.creationScope ?? x).importNode(e, !0);
    A.currentNode = r;
    let n = A.nextNode(), o = 0, a = 0, h = i[0];
    for (; h !== void 0; ) {
      if (o === h.index) {
        let c;
        h.type === 2 ? c = new O(n, n.nextSibling, this, t) : h.type === 1 ? c = new h.ctor(n, h.name, h.strings, this, t) : h.type === 6 && (c = new Dt(n, this, t)), this._$AV.push(c), h = i[++a];
      }
      o !== h?.index && (n = A.nextNode(), o++);
    }
    return A.currentNode = x, r;
  }
  p(t) {
    let e = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(t, i, e), e += i.strings.length - 2) : i._$AI(t[e])), e++;
  }
}
class O {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, e, i, r) {
    this.type = 2, this._$AH = p, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = i, this.options = r, this._$Cv = r?.isConnected ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const e = this._$AM;
    return e !== void 0 && t?.nodeType === 11 && (t = e.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, e = this) {
    t = C(this, t, e), N(t) ? t === p || t == null || t === "" ? (this._$AH !== p && this._$AR(), this._$AH = p) : t !== this._$AH && t !== _ && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : Ot(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== p && N(this._$AH) ? this._$AA.nextSibling.data = t : this.T(x.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    const { values: e, _$litType$: i } = t, r = typeof i == "number" ? this._$AC(t) : (i.el === void 0 && (i.el = T.createElement(gt(i.h, i.h[0]), this.options)), i);
    if (this._$AH?._$AD === r) this._$AH.p(e);
    else {
      const n = new Lt(r, this), o = n.u(this.options);
      n.p(e), this.T(o), this._$AH = n;
    }
  }
  _$AC(t) {
    let e = at.get(t.strings);
    return e === void 0 && at.set(t.strings, e = new T(t)), e;
  }
  k(t) {
    Z(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let i, r = 0;
    for (const n of t) r === e.length ? e.push(i = new O(this.O(P()), this.O(P()), this, this.options)) : i = e[r], i._$AI(n), r++;
    r < e.length && (this._$AR(i && i._$AB.nextSibling, r), e.length = r);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    for (this._$AP?.(!1, !0, e); t !== this._$AB; ) {
      const i = et(t).nextSibling;
      et(t).remove(), t = i;
    }
  }
  setConnected(t) {
    this._$AM === void 0 && (this._$Cv = t, this._$AP?.(t));
  }
}
class D {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, i, r, n) {
    this.type = 1, this._$AH = p, this._$AN = void 0, this.element = t, this.name = e, this._$AM = r, this.options = n, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = p;
  }
  _$AI(t, e = this, i, r) {
    const n = this.strings;
    let o = !1;
    if (n === void 0) t = C(this, t, e, 0), o = !N(t) || t !== this._$AH && t !== _, o && (this._$AH = t);
    else {
      const a = t;
      let h, c;
      for (t = n[0], h = 0; h < n.length - 1; h++) c = C(this, a[i + h], e, h), c === _ && (c = this._$AH[h]), o ||= !N(c) || c !== this._$AH[h], c === p ? t = p : t !== p && (t += (c ?? "") + n[h + 1]), this._$AH[h] = c;
    }
    o && !r && this.j(t);
  }
  j(t) {
    t === p ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class Ht extends D {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === p ? void 0 : t;
  }
}
class It extends D {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== p);
  }
}
class zt extends D {
  constructor(t, e, i, r, n) {
    super(t, e, i, r, n), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = C(this, t, e, 0) ?? p) === _) return;
    const i = this._$AH, r = t === p && i !== p || t.capture !== i.capture || t.once !== i.once || t.passive !== i.passive, n = t !== p && (i === p || r);
    r && this.element.removeEventListener(this.name, this, i), n && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class Dt {
  constructor(t, e, i) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    C(this, t);
  }
}
const jt = K.litHtmlPolyfillSupport;
jt?.(T, O), (K.litHtmlVersions ??= []).push("3.3.3");
const Bt = (s, t, e) => {
  const i = e?.renderBefore ?? t;
  let r = i._$litPart$;
  if (r === void 0) {
    const n = e?.renderBefore ?? null;
    i._$litPart$ = r = new O(t.insertBefore(P(), n), n, void 0, e ?? {});
  }
  return r._$AI(s), r;
};
const X = globalThis;
let E = class extends w {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t.firstChild, t;
  }
  update(t) {
    const e = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = Bt(e, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return _;
  }
};
E._$litElement$ = !0, E.finalized = !0, X.litElementHydrateSupport?.({ LitElement: E });
const Ft = X.litElementPolyfillSupport;
Ft?.({ LitElement: E });
(X.litElementVersions ??= []).push("4.2.2");
const qt = { CHILD: 2 }, vt = (s) => (...t) => ({ _$litDirective$: s, values: t });
let _t = class {
  constructor(t) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(t, e, i) {
    this._$Ct = t, this._$AM = e, this._$Ci = i;
  }
  _$AS(t, e) {
    return this.update(t, e);
  }
  update(t, e) {
    return this.render(...e);
  }
};
const Gt = {}, Wt = vt(class extends _t {
  constructor() {
    super(...arguments), this.ot = Gt;
  }
  render(s, t) {
    return t();
  }
  update(s, [t, e]) {
    if (Array.isArray(t)) {
      if (Array.isArray(this.ot) && this.ot.length === t.length && t.every((i, r) => i === this.ot[r])) return _;
    } else if (this.ot === t) return _;
    return this.ot = Array.isArray(t) ? Array.from(t) : t, this.render(t, e);
  }
});
const Vt = (s) => s.strings === void 0;
const M = (s, t) => {
  const e = s._$AN;
  if (e === void 0) return !1;
  for (const i of e) i._$AO?.(t, !1), M(i, t);
  return !0;
}, I = (s) => {
  let t, e;
  do {
    if ((t = s._$AM) === void 0) break;
    e = t._$AN, e.delete(s), s = t;
  } while (e?.size === 0);
}, yt = (s) => {
  for (let t; t = s._$AM; s = t) {
    let e = t._$AN;
    if (e === void 0) t._$AN = e = /* @__PURE__ */ new Set();
    else if (e.has(s)) break;
    e.add(s), Xt(t);
  }
};
function Kt(s) {
  this._$AN !== void 0 ? (I(this), this._$AM = s, yt(this)) : this._$AM = s;
}
function Zt(s, t = !1, e = 0) {
  const i = this._$AH, r = this._$AN;
  if (r !== void 0 && r.size !== 0) if (t) if (Array.isArray(i)) for (let n = e; n < i.length; n++) M(i[n], !1), I(i[n]);
  else i != null && (M(i, !1), I(i));
  else M(this, s);
}
const Xt = (s) => {
  s.type == qt.CHILD && (s._$AP ??= Zt, s._$AQ ??= Kt);
};
class Yt extends _t {
  constructor() {
    super(...arguments), this._$AN = void 0;
  }
  _$AT(t, e, i) {
    super._$AT(t, e, i), yt(this), this.isConnected = t._$AU;
  }
  _$AO(t, e = !0) {
    t !== this.isConnected && (this.isConnected = t, t ? this.reconnected?.() : this.disconnected?.()), e && (M(this, t), I(this));
  }
  setValue(t) {
    if (Vt(this._$Ct)) this._$Ct._$AI(t, this);
    else {
      const e = [...this._$Ct._$AH];
      e[this._$Ci] = t, this._$Ct._$AI(e, this, 0);
    }
  }
  disconnected() {
  }
  reconnected() {
  }
}
const B = /* @__PURE__ */ new WeakMap(), Jt = vt(class extends Yt {
  render(s) {
    return p;
  }
  update(s, [t]) {
    const e = t !== this.G;
    return e && this.rt(void 0), (e || this.lt !== this.ct) && (this.G = t, this.ht = s.options?.host, this.rt(this.ct = s.element)), p;
  }
  rt(s) {
    if (this.G !== void 0) if (this.isConnected || (s = void 0), typeof this.G == "function") {
      const t = this.ht ?? globalThis;
      let e = B.get(t);
      e === void 0 && (e = /* @__PURE__ */ new WeakMap(), B.set(t, e)), e.get(this.G) !== void 0 && this.G.call(this.ht, void 0), e.set(this.G, s), s !== void 0 && this.G.call(this.ht, s);
    } else this.G.value = s;
  }
  get lt() {
    return typeof this.G == "function" ? B.get(this.ht ?? globalThis)?.get(this.G) : this.G?.value;
  }
  disconnected() {
    this.lt === this.ct && this.rt(void 0);
  }
  reconnected() {
    this.rt(this.ct);
  }
}), q = ["auto", "12h", "24h"], U = [5, 10, 15, 30, 60];
function Qt(s) {
  if (s.length === 0) return "";
  if (s.length === 1) return `M ${s[0].x} ${s[0].y}`;
  const t = s.slice(1).map((r, n) => (r.y - s[n].y) / (r.x - s[n].x)), e = s.map((r, n) => {
    if (n === 0) return t[0];
    if (n === s.length - 1) return t[t.length - 1];
    if (t[n - 1] * t[n] <= 0) return 0;
    const o = s[n].x - s[n - 1].x, a = s[n + 1].x - s[n].x;
    return 3 * (o + a) / ((2 * a + o) / t[n - 1] + (a + 2 * o) / t[n]);
  });
  let i = `M ${s[0].x.toFixed(2)} ${s[0].y.toFixed(2)}`;
  for (let r = 0; r < s.length - 1; r += 1) {
    const n = s[r], o = s[r + 1], a = (o.x - n.x) / 3;
    i += ` C ${(n.x + a).toFixed(2)} ${(n.y + a * e[r]).toFixed(2)}`, i += ` ${(o.x - a).toFixed(2)} ${(o.y - a * e[r + 1]).toFixed(2)}`, i += ` ${o.x.toFixed(2)} ${o.y.toFixed(2)}`;
  }
  return i;
}
const d = { width: 600, height: 220, left: 46, right: 12, top: 18, bottom: 34 };
function te(s, t, e) {
  const i = { hour: "2-digit", minute: "2-digit", timeZone: t };
  return e === "24h" && (i.hourCycle = "h23"), e === "12h" && (i.hourCycle = "h12"), new Intl.DateTimeFormat(s, i);
}
function ee(s, t, e) {
  const { start: i, end: r } = s;
  if (!t) return [i, i + (r - i) / 2, r];
  const n = 6e4, o = new Intl.DateTimeFormat("en", { timeZone: e, minute: "numeric" });
  let a = Math.ceil(i / n) * n;
  const h = [];
  for (; a <= r; ) {
    const c = Number(o.format(a));
    c % t === 0 && h.push(a), a += (5 - c % 5) * n;
  }
  return h.length ? h : [i, r];
}
function ie(s, t) {
  if (!s.length) return [];
  const e = 5, i = s.length > 1 ? (s.at(-1).x - s[0].x) / (s.length - 1) : 1 / 0, r = Math.max(...s.map((c) => c.width)) + e, n = U.find((c) => c % t === 0 && i * c / t >= r) ?? 60, o = s.map(({ x: c, width: u }) => {
    const l = Math.max(1, Math.min(c - u / 2, d.width - 1 - u));
    return { left: l, right: l + u, dx: l + u / 2 - c };
  }), a = o.length - 1;
  let h = -1 / 0;
  return o.map((c, u) => {
    const l = s[u].minute % n === 0 && c.right + e <= o[a].left, m = (u === 0 || u === a || l) && h + e <= c.left;
    return m && (h = c.right), { dx: c.dx, visible: m };
  });
}
function se(s, t, e, i = 12) {
  const r = e / 2, n = i + r, o = t - i - r;
  return Math.max(n, Math.min(o, s));
}
function re(s, t) {
  const e = d.width - d.left - d.right, i = d.height - d.top - d.bottom, n = s.points.filter((o) => o.middle >= t.start && o.middle <= t.end).map((o) => ({
    x: d.left + (o.middle - t.start) / (t.end - t.start) * e,
    y: d.top + i - Math.max(0, Math.min(t.maxY, o.precipitation_intensity)) / t.maxY * i
  }));
  return Qt(n);
}
const ne = 10800 * 1e3;
function bt(s) {
  return typeof s == "object" && s !== null;
}
function oe(s) {
  if (!bt(s)) return;
  const t = s.datetime, e = s.interval_minutes, i = s.precipitation, r = s.precipitation_intensity;
  if (typeof t != "string") return;
  const n = Date.parse(t);
  if (!Number.isFinite(n) || typeof e != "number" || e <= 0 || typeof i != "number" || !Number.isFinite(i) || typeof r != "number" || !Number.isFinite(r)) return;
  const o = (c) => s[c], a = { datetime: t, interval_minutes: e, precipitation: i, precipitation_intensity: r };
  typeof o("probability") == "number" && (a.probability = o("probability")), typeof o("uncertainty") == "number" && (a.uncertainty = o("uncertainty")), typeof o("source") == "string" && (a.source = o("source"));
  const h = n + e * 6e4;
  return { ...a, start: n, end: h, middle: n + (h - n) / 2 };
}
function ae(s) {
  if (!s.entity_id.startsWith("sensor.")) return;
  const t = s.attributes;
  if (t.forecast_schema_version !== 1 || typeof t.location_id != "string" || typeof t.location_name != "string" || typeof t.provider != "string" || t.provider.toLowerCase() === "global" || !Array.isArray(t.forecast)) return;
  const e = t.forecast.map(oe).filter((i) => i !== void 0).sort((i, r) => i.start - r.start);
  if (e.length !== 0)
    return {
      entityId: s.entity_id,
      provider: t.provider,
      locationId: t.location_id,
      locationName: t.location_name,
      points: e,
      unavailable: s.state === "unavailable" || s.state === "unknown"
    };
}
function G(s) {
  const t = /* @__PURE__ */ new Map();
  return Object.values(s.states).forEach((e) => {
    const i = ae(e);
    if (!i) return;
    const r = t.get(i.locationId) ?? {
      id: i.locationId,
      name: i.locationName,
      providers: []
    };
    r.providers.push(i), t.set(r.id, r);
  }), [...t.values()].sort((e, i) => e.name.localeCompare(i.name));
}
function le(s, t = Date.now()) {
  return s.providers.map((e) => ({
    ...e,
    points: e.points.filter((i) => i.end > t)
  })).filter((e) => e.points.length > 0);
}
function he(s, t = Date.now()) {
  const e = s.flatMap((a) => a.points.filter((h) => h.end > t));
  if (!e.length) return;
  const i = Math.min(...e.map((a) => a.start)), r = Math.max(...e.map((a) => a.end)), n = Math.min(r, i + ne), o = Math.max(0, ...e.filter((a) => a.middle <= n).map((a) => a.precipitation_intensity));
  return { start: i, end: n, maxY: ce(o) };
}
function ce(s) {
  if (!Number.isFinite(s) || s <= 0) return 1;
  const t = 10 ** Math.floor(Math.log10(s)), e = s / t;
  return (e <= 1 ? 1 : e <= 2 ? 2 : e <= 5 ? 5 : 10) * t;
}
function de(s, t) {
  return s.flatMap((e) => {
    const i = e.points.find((r) => r.start <= t && t < r.end);
    return i ? [{ provider: e.provider, point: i, unavailable: e.unavailable }] : [];
  });
}
function ue(s) {
  if (!bt(s) || s.type !== "custom:neerslag-radar-card" || s.location_id !== void 0 && typeof s.location_id != "string" || s.title !== void 0 && typeof s.title != "string")
    throw new Error("Invalid configuration for custom:neerslag-radar-card");
  if (s.time_format !== void 0 && !q.some((t) => t === s.time_format))
    throw new Error(`Invalid time_format: choose ${q.join(", ")}`);
  if (s.time_label_interval !== void 0 && !U.some((t) => t === s.time_label_interval))
    throw new Error(`Invalid time_label_interval: choose a number in minutes (${U.join(", ")})`);
  if (s.show_vertical_grid !== void 0 && typeof s.show_vertical_grid != "boolean")
    throw new Error("Invalid show_vertical_grid: expected true or false");
}
const pe = {
  nl: {
    unavailable: "Een of meer bronnen zijn niet beschikbaar; de verwachting kan verouderd zijn.",
    noData: "Geen actuele neerslagverwachting beschikbaar.",
    chooseLocation: "Kies een locatie",
    location: "Locatie",
    title: "Titel",
    titlePlaceholder: "Neerslagverwachting",
    timeFormat: "Tijdnotatie",
    auto: "Automatisch (taalinstelling)",
    "12h": "12 uur (AM/PM)",
    "24h": "24 uur",
    timeLabelInterval: "Interval tussen tijdlabels",
    defaultTimeLabels: "Begin, midden en einde",
    minutes: "minuten",
    showVerticalGrid: "Verticale rasterlijnen tonen",
    intensity: "Neerslagintensiteit (mm/u)",
    amount: "Neerslag",
    interval: "Interval",
    configuration: "Kaartconfiguratie",
    intensityUnit: "mm/u",
    staleProvider: "Deze provider is tijdelijk niet beschikbaar; laatst bekende verwachting"
  },
  en: {
    unavailable: "One or more sources are unavailable; this forecast may be stale.",
    noData: "No current precipitation forecast available.",
    chooseLocation: "Choose a location",
    location: "Location",
    title: "Title",
    titlePlaceholder: "Precipitation forecast",
    timeFormat: "Time format",
    auto: "Automatic (language setting)",
    "12h": "12-hour (AM/PM)",
    "24h": "24-hour",
    timeLabelInterval: "Time label interval",
    defaultTimeLabels: "Start, middle and end",
    minutes: "minutes",
    showVerticalGrid: "Show vertical grid lines",
    intensity: "Precipitation intensity (mm/h)",
    amount: "Precipitation",
    interval: "Interval",
    configuration: "Card configuration",
    intensityUnit: "mm/h",
    staleProvider: "This provider is temporarily unavailable; last known forecast"
  }
};
function fe(s) {
  return s?.toLowerCase().startsWith("nl") ? "nl" : "en";
}
function f(s, t) {
  return pe[fe(s)][t];
}
class me extends E {
  static properties = { hass: { attribute: !1 }, _config: { state: !0 } };
  static styles = dt`
    :host { display: block; padding: 16px; }
    .field { display: grid; gap: 6px; margin: 0 0 16px; }
    label { font-weight: 500; }
    select, input { font: inherit; border: 1px solid var(--divider-color); border-radius: 4px; padding: 9px; color: var(--primary-text-color); background: var(--card-background-color); }
    .checkbox { display: flex; align-items: center; gap: 8px; }
  `;
  setConfig(t) {
    this._config = { ...t };
  }
  changed(t, e) {
    const i = { ...this._config, type: "custom:neerslag-radar-card" };
    e === void 0 ? delete i[t] : i[t] = e, this._config = i, this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: i }, bubbles: !0, composed: !0 }));
  }
  render() {
    const t = this.hass?.locale?.language ?? this.hass?.config.language, e = this.hass ? G(this.hass) : [], i = this._config?.location_id ?? (e.length === 1 ? e[0].id : "");
    return $`
      <div class="field">
        <label for="location">${f(t, "location")}</label>
        <select id="location" @change=${(r) => this.changed("location_id", r.target.value)}>
          ${e.length !== 1 ? $`<option value="" disabled .selected=${!i}>${f(t, "chooseLocation")}</option>` : null}
          ${e.map((r) => $`<option value=${r.id} .selected=${r.id === i}>${r.name}</option>`)}
        </select>
      </div>
      <div class="field">
        <label for="title">${f(t, "title")}</label>
        <input id="title" .value=${this._config?.title ?? ""} placeholder=${f(t, "titlePlaceholder")}
          @input=${(r) => this.changed("title", r.target.value)}>
      </div>
      <div class="field">
        <label for="time_format">${f(t, "timeFormat")}</label>
        <select id="time_format" @change=${(r) => this.changed("time_format", r.target.value)}>
          ${q.map((r) => $`<option value=${r} .selected=${r === (this._config?.time_format ?? "auto")}>${f(t, r)}</option>`)}
        </select>
      </div>
      <div class="field">
        <label for="time_label_interval">${f(t, "timeLabelInterval")}</label>
        <select id="time_label_interval" @change=${(r) => {
      const n = Number(r.target.value);
      this.changed("time_label_interval", U.find((o) => o === n));
    }}>
          <option value="" .selected=${this._config?.time_label_interval === void 0}>${f(t, "defaultTimeLabels")}</option>
          ${U.map((r) => $`<option value=${r} .selected=${r === this._config?.time_label_interval}>${r} ${f(t, "minutes")}</option>`)}
        </select>
      </div>
      <label class="checkbox" for="show_vertical_grid">
        <input type="checkbox" id="show_vertical_grid" .checked=${this._config?.show_vertical_grid ?? !1}
          @change=${(r) => this.changed("show_vertical_grid", r.target.checked)}>
        ${f(t, "showVerticalGrid")}
      </label>`;
  }
}
customElements.get("neerslag-radar-card-editor") || customElements.define("neerslag-radar-card-editor", me);
const At = ["#0d47a1", "#1565c0", "#1976d2", "#1e88e5", "#42a5f5", "#64b5f6"];
function $e(s) {
  return [...s].reduce((t, e) => t * 31 + e.charCodeAt(0) >>> 0, 0) % At.length;
}
function lt(s) {
  const t = s.toLowerCase(), e = {
    buienradar: "var(--neerslag-radar-buienradar, #0d47a1)",
    buienalarm: "var(--neerslag-radar-buienalarm, #1565c0)",
    knmi: "var(--neerslag-radar-knmi, #1e88e5)",
    open_meteo: "var(--neerslag-radar-open-meteo, #42a5f5)"
  }, i = $e(t);
  return e[t] ?? `var(--neerslag-radar-provider-${i + 1}, ${At[i]})`;
}
function ht(s) {
  return {
    buienradar: "Buienradar",
    buienalarm: "Buienalarm",
    knmi: "KNMI",
    open_meteo: "Open-Meteo"
  }[s.toLowerCase()] ?? s.replaceAll("_", " ");
}
class ge extends E {
  static properties = { hass: { attribute: !1 } };
  config;
  hiddenProviders = /* @__PURE__ */ new Set();
  hover;
  labelsNeedLayout = !1;
  labelObserver;
  static styles = dt`
    :host { display: block; }
    ha-card { overflow: hidden; }
    .content { padding: 14px 16px 12px; }
    h2 { font-size: 1rem; margin: 0 0 10px; font-weight: 500; color: var(--primary-text-color); }
    .legend { display: flex; flex-wrap: wrap; gap: 5px 12px; margin-bottom: 6px; }
    .legend button { display: inline-flex; align-items: center; gap: 5px; color: var(--primary-text-color); border: 0; background: transparent; padding: 2px; cursor: pointer; font: inherit; font-size: .8rem; }
    .legend button[aria-pressed="false"] { opacity: .45; text-decoration: line-through; }
    .swatch { width: 13px; height: 3px; background: var(--series-color); border-radius: 3px; }
    .chart-wrap { position: relative; }
    .chart { width: 100%; display: block; outline: none; touch-action: pan-y; }
    .grid { stroke: var(--divider-color, #d0d0d0); stroke-opacity: .65; stroke-width: 1; }
    .axis, .tick { fill: var(--secondary-text-color); }
    .tick { font-size: var(--neerslag-radar-tick-font-size, 10px); }
    .axis { font-size: var(--neerslag-radar-axis-font-size, 9px); }
    path.series { fill: none; stroke: var(--series-color); stroke-width: 2.5; vector-effect: non-scaling-stroke; stroke-linecap: round; stroke-linejoin: round; }
    path.unavailable { stroke-dasharray: 5 4; opacity: .56; }
    .cursor { stroke: var(--secondary-text-color); stroke-width: 1; stroke-dasharray: 3 3; }
    .tooltip {
      position: absolute;
      z-index: 1;
      top: 24px;
      left: 0;
      width: max-content;
      max-width: min(360px, calc(100% - 24px));
      padding: 7px 9px;
      border: 1px solid var(--divider-color, rgba(127,127,127,.3));
      border-radius: 6px;
      background: var(--card-background-color, var(--ha-card-background, #fff));
      box-shadow: 0 2px 8px rgba(0, 0, 0, .22);
      color: var(--primary-text-color);
      font-size: .78rem;
      line-height: 1.35;
      pointer-events: none;
      transform: translateX(-50%);
      visibility: hidden;
    }
    .tooltip div + div { margin-top: 3px; }
    .warning { color: var(--warning-color, #f57c00); font-size: .78rem; margin: 4px 0 0; }
    .empty { color: var(--secondary-text-color); padding: 16px 0; }
    @media (max-width: 400px) { .content { padding-inline: 10px; } }
  `;
  setConfig(t) {
    ue(t), this.config = { ...t }, this.requestUpdate();
  }
  getCardSize() {
    return 4;
  }
  getGridOptions() {
    return { columns: 12, min_columns: 6, max_columns: 12, min_rows: 3 };
  }
  static getConfigElement() {
    return document.createElement("neerslag-radar-card-editor");
  }
  static getStubConfig(t) {
    return { type: "custom:neerslag-radar-card", location_id: (t ? G(t)[0] : void 0)?.id ?? "" };
  }
  static getEntitySuggestion() {
  }
  updated() {
    this.labelsNeedLayout && (this.observeChartLabels(), this.fitAxisUnit(), this.fitAxisLabels(), this.labelsNeedLayout = !1);
    const t = this.renderRoot.querySelector(".chart-wrap"), e = this.renderRoot.querySelector(".tooltip");
    if (!t || !e) return;
    const i = Number(e.dataset.anchorRatio);
    if (!Number.isFinite(i)) return;
    const r = se(
      i * t.clientWidth,
      t.clientWidth,
      e.offsetWidth
    );
    e.style.left = `${r}px`, e.style.visibility = "visible";
  }
  locale() {
    return this.hass?.locale?.language ?? this.hass?.config.language ?? "en";
  }
  formatNumber(t) {
    return new Intl.NumberFormat(this.locale(), { maximumFractionDigits: 2 }).format(t);
  }
  providerKey(t) {
    return `${t.provider}|${t.entityId}`;
  }
  toggle(t) {
    const e = this.providerKey(t);
    this.hiddenProviders.has(e) ? this.hiddenProviders.delete(e) : this.hiddenProviders.add(e), this.hiddenProviders = new Set(this.hiddenProviders), this.requestUpdate();
  }
  setHover(t, e, i) {
    let r;
    if (t instanceof PointerEvent) {
      const o = t.currentTarget.getBoundingClientRect(), a = (t.clientX - o.left) / o.width * d.width;
      r = Math.max(0, Math.min(1, (a - d.left) / (d.width - d.left - d.right)));
    } else {
      const o = this.hover?.timestamp ?? e.start, a = t.key === "ArrowLeft" ? -1 : t.key === "ArrowRight" ? 1 : 0, h = t.key === "Home" ? e.start : t.key === "End" ? e.end : o + a * 6e4;
      r = Math.max(0, Math.min(1, (h - e.start) / (e.end - e.start)));
    }
    const n = e.start + r * (e.end - e.start);
    this.hover = { timestamp: n, items: de(i, n) }, this.requestUpdate();
  }
  // Lit also clears the ref on disconnect. Font changes from card_mod can
  // arrive after the first render without triggering a Home Assistant update.
  chartRef(t) {
    t ? this.hasUpdated && this.observeChartLabels() : this.labelObserver?.disconnect();
  }
  observeChartLabels() {
    if (!(typeof ResizeObserver > "u")) {
      this.labelObserver ??= new ResizeObserver(() => {
        this.fitAxisUnit(), this.fitAxisLabels();
      }), this.labelObserver.disconnect();
      for (const t of [".axis", ".highest-tick", ".time-tick"]) {
        const e = this.renderRoot.querySelector(t);
        e && this.labelObserver.observe(e);
      }
    }
  }
  fitAxisLabels() {
    const t = this.config?.time_label_interval;
    if (!t) return;
    const e = Array.from(this.renderRoot.querySelectorAll(".time-tick[data-time]")), i = new Intl.DateTimeFormat("en", { minute: "numeric", timeZone: this.hass?.config.time_zone }), r = ie(e.map((n) => ({
      x: Number(n.getAttribute("x")),
      width: n.getComputedTextLength?.() || (n.textContent?.length ?? 0) * 7,
      minute: Number(i.format(Number(n.dataset.time)))
    })), t);
    e.forEach((n, o) => {
      n.setAttribute("dx", String(r[o].dx)), n.setAttribute("visibility", r[o].visible ? "visible" : "hidden");
    });
  }
  renderTimeAxis(t, e) {
    const i = this.config?.time_label_interval, r = this.config?.show_vertical_grid, n = this.hass?.config.time_zone;
    return Wt([t.start, t.end, this.locale(), n, this.config?.time_format, i, r], () => {
      this.labelsNeedLayout = !0;
      const o = d.width - d.left - d.right;
      return ee(t, i, n).map((a, h) => {
        const c = d.left + (a - t.start) / (t.end - t.start) * o, u = e.format(a);
        return b`
          ${r ? b`<line class="grid vertical-grid" x1=${c} x2=${c} y1=${d.top} y2=${d.height - d.bottom} />` : p}
          ${i ? b`<text class="tick time-tick" x=${c} y=${d.height - 10} text-anchor="middle"
                data-time=${a}>${u}</text>` : b`<text class="tick time-tick" x=${c} y=${d.height - 10}
                text-anchor=${h === 0 ? "start" : h === 2 ? "end" : "middle"}>${u}</text>`}`;
      });
    });
  }
  fitAxisUnit() {
    const t = this.renderRoot.querySelector(".chart"), e = t?.querySelector(".axis"), i = t?.querySelector(".highest-tick");
    if (!t || !e?.getBBox || !i) return;
    const r = e.getBBox(), n = i.getBBox(), o = r.x + r.width + 2 > n.x ? Math.min(0, n.y - 2 - (r.y + r.height)) : 0;
    o ? e.setAttribute("transform", `translate(0 ${o})`) : e.removeAttribute("transform");
    const a = Math.min(0, Math.floor(r.y + o - 1), Math.floor(n.y - 1));
    t.setAttribute("viewBox", `0 ${a} ${d.width} ${d.height - a}`);
  }
  renderChart(t, e) {
    const i = this.locale(), r = d.height - d.top - d.bottom, n = d.width - d.left - d.right, o = [0, 0.5, 1], a = this.hass?.config.time_zone, h = te(i, a, this.config?.time_format), c = t.filter((l) => !this.hiddenProviders.has(this.providerKey(l))), u = this.hover ? d.left + (this.hover.timestamp - e.start) / (e.end - e.start) * n : void 0;
    return $`
      <div class="legend" aria-label=${f(i, "intensity")}>
        ${t.map((l) => {
      const m = !this.hiddenProviders.has(this.providerKey(l));
      return $`<button aria-pressed=${String(m)} @click=${() => this.toggle(l)} style=${`--series-color:${lt(l.provider)}`}>
            <span class="swatch"></span>${ht(l.provider)}
            ${l.unavailable ? $`<span class="warning-icon" title=${f(i, "staleProvider")} aria-label=${f(i, "staleProvider")}>⚠</span>` : null}
          </button>`;
    })}
      </div>
      <div class="chart-wrap">
      <svg ${Jt(this.chartRef)} class="chart" viewBox="0 0 ${d.width} ${d.height}" role="img" tabindex="0"
        aria-label=${f(i, "intensity")}
        @pointermove=${(l) => this.setHover(l, e, c)}
        @pointerleave=${() => {
      this.hover = void 0, this.requestUpdate();
    }}
        @keydown=${(l) => {
      ["ArrowLeft", "ArrowRight", "Home", "End"].includes(l.key) && (l.preventDefault(), this.setHover(l, e, c));
    }}>
        ${o.map((l) => b`<g><line class="grid" x1=${d.left} x2=${d.width - d.right} y1=${d.top + r * (1 - l)} y2=${d.top + r * (1 - l)} />
          <text class=${l === 1 ? "tick highest-tick" : "tick"} x=${d.left - 5} y=${d.top + r * (1 - l) + 3} text-anchor="end">${this.formatNumber(e.maxY * l)}</text></g>`)}
        <text class="axis" x="5" y="12">${f(i, "intensityUnit")}</text>
        ${this.renderTimeAxis(e, h)}
        ${c.map((l) => b`<path class="series ${l.unavailable ? "unavailable" : ""}" style=${`--series-color:${lt(l.provider)}`} d=${re(l, e)} />`)}
        ${u !== void 0 ? b`<line class="cursor" x1=${u} x2=${u} y1=${d.top} y2=${d.top + r} />` : null}
      </svg>
      ${this.hover?.items.length && u !== void 0 ? $`<div
        class="tooltip"
        data-anchor-ratio=${u / d.width}
        role="status">
        ${this.hover.items.map((l) => $`<div><strong>${ht(l.provider)}</strong>: ${h.format(l.point.start)}–${h.format(l.point.end)} · ${this.formatNumber(l.point.precipitation_intensity)} ${f(i, "intensityUnit")} · ${this.formatNumber(l.point.precipitation)} mm</div>`)}</div>` : null}
      </div>`;
  }
  render() {
    const t = this.locale(), e = this.hass ? G(this.hass) : [], i = this.config?.location_id || (e.length === 1 ? e[0].id : void 0), r = e.find((h) => h.id === i), n = r ? le(r) : [], o = he(n), a = this.config?.title || f(t, "titlePlaceholder");
    return $`<ha-card><div class="content"><h2>${a}</h2>
      ${o ? this.renderChart(n, o) : $`<div class="empty">${f(t, "noData")}</div>`}
      ${n.some((h) => h.unavailable) ? $`<p class="warning" role="alert">${f(t, "unavailable")}</p>` : null}
    </div></ha-card>`;
  }
}
customElements.get("neerslag-radar-card") || customElements.define("neerslag-radar-card", ge);
window.customCards ??= [];
window.customCards.some((s) => s.type === "neerslag-radar-card") || window.customCards.push({
  type: "neerslag-radar-card",
  name: "Neerslag Radar Card",
  description: "Compare local precipitation forecasts from multiple providers.",
  documentationURL: "https://github.com/timminaters/neerslag-radar-card",
  preview: !0
});
export {
  ge as NeerslagRadarCard
};
