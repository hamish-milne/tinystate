const A = /* @__PURE__ */ Symbol("atom"), g = /* @__PURE__ */ Symbol("Store"), {
  freeze: u,
  preventExtensions: E,
  entries: N,
  fromEntries: F,
  keys: R,
  assign: B
} = Object, { isArray: K, from: C } = Array, h = /* @__PURE__ */ new WeakMap();
function v(e, n) {
  return e && typeof e == "object" ? e[n] : void 0;
}
function j(e) {
  return String(e).match(/[^.]+/g) || [];
}
function q(e, n) {
  let s = e;
  for (const t of j(n))
    s = v(s, t);
  return s;
}
function x(e, n) {
  return e === "" ? n : n === "" ? e : `${e}.${n}`;
}
function b(e) {
  const n = h.get(e.root || e);
  if (!n)
    throw new Error("Invalid store");
  return n;
}
function z(e) {
  if ($(e))
    return e;
  if (typeof e == "function")
    return e();
  const n = u({
    [g]: u([!0, null]),
    root: null,
    prefix: ""
  }), s = E({
    n: P(null, "", e, null, null),
    r: /* @__PURE__ */ new Map(),
    o: /* @__PURE__ */ new Map(),
    t: []
  });
  return h.set(n, s), n;
}
function Q(e) {
  h.delete(e.root || e);
}
function $(e) {
  return h.has(e);
}
function O(e, n = "") {
  return q(b(e).n, x(e.prefix, n));
}
function U(e, n, s, t = !1) {
  const r = b(e), o = x(e.prefix, n);
  let a = r.r.get(o);
  return a || (a = /* @__PURE__ */ new Set(), r.r.set(o, a)), a.add(s), t && s(O(e, n), n), () => a.delete(s);
}
function D(e, n, s = !1) {
  const { o: t } = b(e);
  return t.set(n, s), () => t.delete(n);
}
function G(e) {
  const n = b(e), s = /* @__PURE__ */ new Map();
  return P(void 0, "", n.n, s, null), C(s.entries()).filter(([, t]) => y(t));
}
function J(e, n) {
  return n === "" ? e : u({
    [g]: e[g],
    root: e.root || e,
    prefix: x(e.prefix, n)
  });
}
function X(e, n, s) {
  const t = z(void 0);
  return U(e, n, (r) => I(t, s(r)), !0), t;
}
function _(e, n, s) {
  const [t, r, o] = e[e.length - 1], a = v(t, n), i = v(r, n);
  e.push([
    a,
    typeof i == "function" ? i(a) : i,
    x(o, n),
    n,
    s,
    []
  ]);
}
function P(e, n, s, t, r) {
  const o = [[e, void 0, "", "", [], []]];
  for (const c of j(n))
    _(o, c, []);
  const a = o[o.length - 1];
  a[1] = typeof s == "function" ? s(a[0]) : s, a[4] = null;
  const i = /* @__PURE__ */ new WeakSet();
  for (; ; ) {
    const [c, l, f, W, k, w] = o[o.length - 1];
    let p;
    if (k) {
      const d = k.pop();
      if (d) {
        _(o, d, null);
        continue;
      }
      if (w.length > 0) {
        const M = c && typeof c == "object" ? N(c) : [];
        K(c) && M.push(["length", c.length]);
        const S = new Map(M);
        for (const [V, m] of w)
          m === null ? S.delete(V) : m !== void 0 && S.set(V, m);
        const T = F(S);
        p = u(typeof T.length == "number" ? B([], T) : T);
      }
    } else if (!(c === l || Number.isNaN(c) && Number.isNaN(l) || l === null && c === void 0 && !y(o[o.length - 2]?.[0])))
      if (y(l))
        p = l, typeof c == "object" && c && r && r.add(f);
      else {
        if (i.has(l))
          throw new Error(`Circular reference detected at path "${f}"`);
        const d = R(l).reverse();
        if (K(l) && d.push("length"), d.length === 0 && y(c))
          p = u({});
        else {
          i.add(l), o[o.length - 1][4] = d;
          continue;
        }
      }
    if (i.delete(l), o.pop(), p !== void 0)
      if (t?.set(f, p ?? void 0), o.length)
        o[o.length - 1][5].push([W, p]);
      else
        return p;
    if (!o.length)
      return e;
  }
}
function H(e) {
  try {
    L(e);
  } catch (n) {
    throw e.t.length = 0, n;
  }
}
function L(e) {
  for (; e.t.length > 0; ) {
    const n = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set(), t = e.t.length;
    for (let r = 0; r < t; r++) {
      const [o, a] = e.t[r];
      e.n = P(e.n, o, a, n, s);
    }
    for (const [r, o] of n) {
      const a = e.r.get(r);
      if (a)
        for (const i of a)
          i(o, r);
      if (s.has(r)) {
        const i = `${r}.`;
        for (const [c, l] of e.r)
          if (!n.has(c) && typeof c == "string" && c.startsWith(i))
            for (const f of l)
              f(void 0, c);
      }
    }
    if (e.o.size > 0) {
      const r = u(
        C(n.entries()).map(([a, i]) => u([a, i ?? null]))
      ), o = u(r.filter(([, a]) => y(a)));
      for (const [a, i] of e.o)
        a(i ? r : o);
    }
    e.t.splice(0, t);
  }
}
function Y(e, ...n) {
  const s = b(e), t = s.t.length > 0;
  for (const [r, o] of n)
    s.t.push([x(e.prefix, r), o]);
  t || H(s);
}
function I(e, n) {
  const s = b(e), t = s.t.length > 0;
  s.t.push([e.prefix, n]), t || H(s);
}
function Z(e, n, s) {
  return I(e, n()), U(e, "", () => {
    s(O(e, ""));
  });
}
function ee(e) {
  return B(e, { [A]: !0 });
}
function y(e) {
  return typeof e != "object" || e === null || e[A] === !0;
}
/* v8 ignore start -- @preserve */
export {
  X as computed,
  z as createStore,
  Q as destroyStore,
  J as focus,
  G as getPrimitiveEntries,
  y as isAtomic,
  $ as isStore,
  U as listen,
  D as listenAll,
  I as patch,
  O as peek,
  ee as setAtom,
  Z as sync,
  Y as update
};
//# sourceMappingURL=core.js.map
